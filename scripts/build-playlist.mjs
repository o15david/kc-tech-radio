// ============================================================================
// KC Tech Radio playlist precompute (Nov 28, 2026)
//
// The playlist route's live build fetches 150+ feeds and replays the
// timeline: measured at ~58 seconds on a cold production instance,
// during which the player sits on "loading" and the station looks
// broken. David's standing requirement: the station should always be
// ready to play; a listener should not have to wait for it to load.
//
// The queue for a bucket is fixed once the bucket starts (one global
// broadcast), so this script builds the CURRENT bucket's playlist
// ahead of the listeners, on the same 15-minute cadence as the
// played-store sync, and writes it to data/playlist.json. The route
// serves that file (raw GitHub URL first, deployed copy as fallback)
// whenever it names the current bucket, re-timing only the timeline
// against the live clock. A live build remains as the route's
// fallback for a stale or missing file.
//
// The played map comes from the local store file, which the
// played-store sync (run immediately before this script in the same
// pipeline) has just brought current: the same union the route would
// compute, without a network round trip.
//
// Run: node scripts/build-playlist.mjs
// ============================================================================

import { register } from 'node:module';
register('./extensionless-loader.mjs', import.meta.url);

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { getNewsPool } = await import('../lib/ingest.js');
const { getKansasCityWeather } = await import('../lib/weather.js');
const { buildPlaylist, BUCKET_MS, TIME_ZONE } = await import('../lib/format.js');
const { parsePlayedStoreDoc } = await import('../lib/played.js');

const repoRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const storePath = path.join(repoRoot, 'data', 'played-stories.json');
const outPath = path.join(repoRoot, 'data', 'playlist.json');
const nextOutPath = path.join(repoRoot, 'data', 'playlist-next.json');

let playedStore = { map: new Map(), lastSyncBucket: null, lastSyncCarryInSeconds: null };
try {
  playedStore = parsePlayedStoreDoc(JSON.parse(await readFile(storePath, 'utf8')));
} catch {
  // No local store: the timeline replay inside buildPlaylist still
  // protects the queue; the build proceeds with an empty record.
}

const [pool, weather] = await Promise.all([getNewsPool(), getKansasCityWeather()]);

function toPayload(built, forBucket) {
  return {
    station: 'KC Tech Radio',
    timeZone: TIME_ZONE,
    bucket: forBucket,
    generatedAt: built.generatedAt,
    queueSeconds: built.queueSeconds,
    bufferSeconds: built.bufferSeconds,
    bufferMinutes: Math.round((built.bufferSeconds / 60) * 10) / 10,
    callerCount: built.callerCount,
    topicGuardSkipped: built.topicGuardSkipped,
    entityBudgetSkipped: built.entityBudgetSkipped,
    expiredStories: built.expiredStories,
    expiredPerformances: built.expiredPerformances,
    ageCappedStories: built.ageCappedStories,
    neverAiredStories: built.neverAiredStories,
    recycledStories: built.recycledStories,
    poolNeverAired: built.poolNeverAired,
    poolRecycled: built.poolRecycled,
    playedExcludedStories: built.playedExcludedStories,
    playedStoreSize: built.playedStoreSize,
    servicePadSeconds: built.servicePadSeconds,
    timeline: built.timeline,
    mix: built.mix,
    mixShortfalls: built.mixShortfalls,
    mixBackfill: built.mixBackfill,
    segments: built.segments,
  };
}

// Every build reports its achieved mix (Dec 2, 2026): per band the
// achieved airtime against target, any shortfall with its missing
// seconds named, and any backfill seconds an over-target band aired
// while another band was short. Nothing about the mix is silent.
function printMix(label, payload) {
  console.log(`mix (${label}):`);
  for (const [band, m] of Object.entries(payload.mix || {})) {
    console.log(
      `  ${band}: ${m.airtimePct}% of target ${m.targetPct}% | ${m.stories} stories | pool ${m.poolCandidates}` +
        (m.shortfall
          ? ` | SHORTFALL ${m.shortfallSeconds}s (${m.shortfallPctPoints} pts under target)`
          : '') +
        (m.backfillSeconds ? ` | backfill +${m.backfillSeconds}s` : '')
    );
  }
  if (payload.mixShortfalls && payload.mixShortfalls.length) {
    console.log(
      `  shortfalls: ${payload.mixShortfalls
        .map((s) => `${s.band} short ${s.shortfallSeconds}s`)
        .join(', ')}`
    );
  }
}

const now = Date.now();
const bucket = Math.floor(now / BUCKET_MS);
const built = buildPlaylist(pool, weather, now, [], playedStore);
const payload = toPayload(built, bucket);

await writeFile(outPath, JSON.stringify(payload, null, 2) + '\n', 'utf8');
console.log(
  `playlist built: bucket=${bucket} segments=${payload.segments.length} ` +
    `queueSeconds=${payload.queueSeconds} neverAired=${payload.neverAiredStories} ` +
    `poolNeverAired=${payload.poolNeverAired} servicePadSeconds=${payload.servicePadSeconds}`
);
printMix('current bucket', payload);

// NEXT BUCKET PREBUILD (Nov 28, 2026, stage two): at a bucket
// rollover, every server instance used to live-build its own queue
// from its own pool snapshot for the first minutes of the bucket, so
// listeners briefly heard divergent broadcasts and the displayed
// up-next could differ from what played. Building the next bucket
// during the current one removes that window: the exclusion walk
// models the current bucket's consumption, so the next queue starts
// where this one ends. The pool snapshot is from build time; stories
// published later in the current bucket land in later queues.
try {
  const nextBucket = bucket + 1;
  const nextBuilt = buildPlaylist(pool, weather, nextBucket * BUCKET_MS, [], playedStore);
  const nextPayload = toPayload(nextBuilt, nextBucket);
  await writeFile(nextOutPath, JSON.stringify(nextPayload, null, 2) + '\n', 'utf8');
  console.log(
    `playlist-next built: bucket=${nextBucket} segments=${nextPayload.segments.length} ` +
      `queueSeconds=${nextPayload.queueSeconds} neverAired=${nextPayload.neverAiredStories} ` +
      `poolNeverAired=${nextPayload.poolNeverAired} servicePadSeconds=${nextPayload.servicePadSeconds}`
  );
  printMix('next bucket', nextPayload);
} catch (err) {
  console.log(`playlist-next build failed (current bucket unaffected): ${err && err.message ? err.message : err}`);
}

// PLAYING IMMEDIATELY (David, Nov 28, 2026): a fast playlist is only
// half of "audio starts right away when a listener clicks play". The
// player joins at the on-air segment, so that segment's MP3 (and the
// run of segments behind it) must already exist before anyone
// clicks. /api/audio answers with year-long immutable cache headers,
// so rendering a segment once here puts it in the Vercel CDN for
// every listener. Warm the window around the live position: the
// on-air segment, the one before it, and the next dozen. Static-file
// segments (jingles, Jukebox tracks) need no render and are skipped.
const SITE_ORIGIN = 'https://kc-tech-radio.vercel.app';
const onAirIndex =
  built.timeline && built.timeline.onAir ? built.timeline.onAir.index : 0;
const warmFrom = Math.max(0, onAirIndex - 1);
const warmTo = Math.min(payload.segments.length, onAirIndex + 13);
const warmUrls = payload.segments
  .slice(warmFrom, warmTo)
  .map((s) => s.audioUrl)
  .filter((u) => typeof u === 'string' && u.startsWith('/api/audio'))
  .map((u) => SITE_ORIGIN + u);
let warmed = 0;
let warmFailed = 0;
for (let i = 0; i < warmUrls.length; i += 4) {
  const wave = warmUrls.slice(i, i + 4);
  const results = await Promise.allSettled(
    wave.map((u) =>
      fetch(u, { signal: AbortSignal.timeout(45000) }).then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
    )
  );
  for (const r of results) {
    if (r.status === 'fulfilled') warmed += 1;
    else warmFailed += 1;
  }
}
console.log(
  `audio warmed: ${warmed} segments around live position (index ${onAirIndex}), ${warmFailed} failed`
);

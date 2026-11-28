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
const { parsePlayedStore } = await import('../lib/played.js');

const repoRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const storePath = path.join(repoRoot, 'data', 'played-stories.json');
const outPath = path.join(repoRoot, 'data', 'playlist.json');

const now = Date.now();
const bucket = Math.floor(now / BUCKET_MS);

let playedMap = new Map();
try {
  playedMap = parsePlayedStore(JSON.parse(await readFile(storePath, 'utf8')));
} catch {
  // No local store: the timeline replay inside buildPlaylist still
  // protects the queue; the build proceeds with an empty map.
}

const [pool, weather] = await Promise.all([getNewsPool(), getKansasCityWeather()]);
const built = buildPlaylist(pool, weather, now, [], playedMap);

const payload = {
  station: 'KC Tech Radio',
  timeZone: TIME_ZONE,
  bucket,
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
  segments: built.segments,
};

await writeFile(outPath, JSON.stringify(payload, null, 2) + '\n', 'utf8');
console.log(
  `playlist built: bucket=${bucket} segments=${payload.segments.length} ` +
    `queueSeconds=${payload.queueSeconds} neverAired=${payload.neverAiredStories} ` +
    `poolNeverAired=${payload.poolNeverAired} servicePadSeconds=${payload.servicePadSeconds}`
);

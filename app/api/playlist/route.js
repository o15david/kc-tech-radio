import { NextResponse, after } from 'next/server';
import { readFile } from 'node:fs/promises';
import { getNewsPool, kickBodyEnrichment } from '../../../lib/ingest';
import { getKansasCityWeather } from '../../../lib/weather';
import { getPlayedStore } from '../../../lib/played';
import { buildPlaylist, computeTimeline, BUCKET_MS, TIME_ZONE } from '../../../lib/format';
import { warmSegmentAudio } from '../../../lib/tts';

// Always compute fresh from the (cached) pool: the pool itself is cached for
// 5 minutes inside ingest, so this stays cheap while the queue's rotation
// bucket rolls every 30 minutes.
export const dynamic = 'force-dynamic';
// Pre-render warming continues after the response via after(); give the
// invocation room to finish a pass.
export const maxDuration = 60;

// ============================================================================
// ALWAYS READY TO PLAY (Nov 28, 2026). A cold live build of this route
// fetches 150+ feeds and replays the timeline: measured at ~58 seconds
// on production, during which the player sits on "loading" and the
// station looks broken. The queue for a bucket is fixed once the
// bucket starts (one global broadcast), so it is precomputed instead:
// scripts/build-playlist.mjs builds the current bucket's playlist on
// the station's 15-minute data cadence and commits it to
// data/playlist.json, the same GitHub JSON pattern as the played
// store and the music/newsletter feeds. This route serves that file
// (raw GitHub first, deployed local copy as fallback) whenever it
// names the current bucket, re-timing only the timeline against the
// live clock, which is arithmetic. A live build remains as the
// fallback for a stale or missing file, and a per-bucket memory
// cache keeps repeat requests on one instance instant.
// ============================================================================

const PLAYLIST_BASE_URL =
  'https://raw.githubusercontent.com/o15david/kc-tech-radio/main/data/';
const PLAYLIST_FETCH_TIMEOUT_MS = 8000;
// playlist.json holds the current bucket's build; playlist-next.json
// holds the NEXT bucket's build, made during the current bucket
// (stage two, Nov 28, 2026) so a rollover never waits on a live
// build or diverges per instance.
const PLAYLIST_FILES = ['playlist.json', 'playlist-next.json'];

const playlistFileCaches =
  globalThis.__kctrPlaylistFileCaches ||
  (globalThis.__kctrPlaylistFileCaches = new Map());

function fileCacheFor(name) {
  let cache = playlistFileCaches.get(name);
  if (!cache) {
    cache = { fetchedAt: 0, doc: null, inFlight: null };
    playlistFileCaches.set(name, cache);
  }
  return cache;
}

async function readLocalPlaylist(name) {
  try {
    const raw = await readFile(new URL(`../../../data/${name}`, import.meta.url), 'utf8');
    const doc = JSON.parse(raw);
    return doc && Array.isArray(doc.segments) ? doc : null;
  } catch {
    return null;
  }
}

async function fetchRemotePlaylist(name) {
  try {
    const res = await fetch(PLAYLIST_BASE_URL + name, {
      headers: { 'User-Agent': 'KC Tech Radio playlist (https://kc-tech-radio.vercel.app)', Accept: 'application/json, */*' },
      signal: AbortSignal.timeout(PLAYLIST_FETCH_TIMEOUT_MS),
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const doc = await res.json();
    return doc && Array.isArray(doc.segments) ? doc : null;
  } catch {
    return null;
  }
}

async function getPlaylistFile(name) {
  const cache = fileCacheFor(name);
  const now = Date.now();
  if (cache.fetchedAt && now - cache.fetchedAt < 60 * 1000) {
    return cache.doc;
  }
  if (!cache.inFlight) {
    cache.inFlight = (async () => {
      const [remote, local] = await Promise.all([fetchRemotePlaylist(name), readLocalPlaylist(name)]);
      // Prefer whichever copy names the newer bucket; on a tie the
      // remote copy wins (it is the one the pipeline just pushed).
      const pick =
        remote && local
          ? (local.bucket || 0) > (remote.bucket || 0)
            ? local
            : remote
          : remote || local;
      cache.doc = pick;
      cache.fetchedAt = Date.now();
      return pick;
    })().finally(() => {
      cache.inFlight = null;
    });
  }
  if (cache.fetchedAt) return cache.doc; // serve stale
  return cache.inFlight;
}

// Returns the precomputed doc naming the requested bucket when any
// file has it; otherwise the freshest doc available (the caller's
// bucket check then falls through to the live build, as before).
async function getPrecomputedPlaylist(wantBucket) {
  const docs = [];
  for (const name of PLAYLIST_FILES) {
    const doc = await getPlaylistFile(name);
    if (doc) docs.push(doc);
  }
  if (!docs.length) return null;
  const match = docs.find((d) => d.bucket === wantBucket);
  if (match) return match;
  return docs.reduce((a, b) => ((b.bucket || 0) > (a.bucket || 0) ? b : a));
}

const buildCache =
  globalThis.__kctrPlaylistBuildCache ||
  (globalThis.__kctrPlaylistBuildCache = { bucket: -1, payload: null });

function respond(payload, segments) {
  const warming = warmSegmentAudio(segments);
  try {
    after(() => warming);
  } catch {
    // Not a request context that supports after(): the renders are
    // already running; nothing else to do.
  }
  return NextResponse.json(payload);
}

export async function GET() {
  const now = Date.now();
  const bucket = Math.floor(now / BUCKET_MS);

  // Fast path: the precomputed queue for this exact bucket (the
  // current bucket's file, or last bucket's next-bucket prebuild).
  const precomputed = await getPrecomputedPlaylist(bucket);
  if (precomputed && precomputed.bucket === bucket && precomputed.segments.length) {
    return respond(
      { ...precomputed, timeline: computeTimeline(precomputed.segments, now) },
      precomputed.segments
    );
  }

  // Second layer: this instance already built this bucket live.
  if (buildCache.payload && buildCache.bucket === bucket) {
    return respond(
      { ...buildCache.payload, timeline: computeTimeline(buildCache.payload.segments, now) },
      buildCache.payload.segments
    );
  }

  // Fallback: the full live build (cold pool fetch + timeline
  // replay). Correct, but slow on a cold instance; the two layers
  // above exist so a listener almost never waits on it.
  const [pool, weather, playedStore] = await Promise.all([
    getNewsPool(),
    getKansasCityWeather(),
    getPlayedStore(),
  ]);
  // Social callers removed (David, Nov 24, 2026): the station no
  // longer airs caller segments, so the playlist is built with an
  // empty caller list and the queue is exactly the just-news queue.
  const socialItems = [];
  const built = buildPlaylist(pool, weather, Date.now(), socialItems, playedStore);
  const {
    generatedAt,
    segments,
    queueSeconds,
    bufferSeconds,
    callerCount,
    topicGuardSkipped,
    entityBudgetSkipped,
    expiredStories,
    expiredPerformances,
    ageCappedStories,
    neverAiredStories,
    recycledStories,
    poolNeverAired,
    poolRecycled,
    playedExcludedStories,
    playedStoreSize,
    servicePadSeconds,
    timeline,
    mix,
  } = built;
  const payload = {
    station: 'KC Tech Radio',
    timeZone: TIME_ZONE,
    // The bucket this queue belongs to, matching the precomputed
    // payload's field: consumers (the watchdog's currency check,
    // the sync's served-snapshot recorder) key on it, and a live
    // build must not look bucketless next to a precomputed one.
    bucket,
    generatedAt,
    queueSeconds,
    bufferSeconds,
    // The same buffer in MINUTES (queueSeconds / 60, one decimal):
    // consumers reading a minutes field here previously found only
    // the seconds value (~14411) where ~240.2 belonged.
    bufferMinutes: Math.round((bufferSeconds / 60) * 10) / 10,
    callerCount,
    // Guard observability: stories this build held out of the queue
    // as same-event repeats (topic guard) and as over-budget repeats
    // of one dominant entity (entity budget). Both were previously
    // invisible in the response.
    topicGuardSkipped,
    entityBudgetSkipped,
    // Time-bound expiry observability: stories this build dropped
    // because their date had passed (voter guides for a past election,
    // "Election Day is here" items, stale tonight claims). The drop is
    // never silent; the count rides every response.
    expiredStories,
    // Marquee date-gate observability (David, Nov 24, 2026):
    // performance listings this build dropped because their run had
    // already ended. The drop is never silent; the count rides every
    // response, and a nonzero count here means the feed went stale.
    expiredPerformances,
    // Age-cap observability: recycled stories this build dropped for
    // being older than 72 hours (David's Nov 20, 2026 ruling).
    ageCappedStories,
    // No-repeats observability (David, Nov 21, 2026): every story
    // in this queue is never-played (neverAiredStories), recycling
    // no longer exists (recycledStories is structurally 0 and is
    // reported so its absence is measured, not asserted), and
    // playedExcludedStories counts the pool stories this build
    // held out because the shared timeline already aired them.
    // poolRecycled keeps its slot as that same exclusion count for
    // older consumers. playedStoreSize is the persisted played
    // store's entry count; timeline is the shared broadcast
    // position the thin-client player joins at.
    neverAiredStories,
    recycledStories,
    poolNeverAired,
    poolRecycled,
    playedExcludedStories,
    playedStoreSize,
    // Service padding (Nov 28, 2026): seconds of this queue that are
    // exempt service material filling a starved bucket, so the size
    // of a thin hour is visible rather than silent.
    servicePadSeconds,
    timeline,
    // Programming mix observability (David, Nov 20, 2026): the
    // achieved mix for this queue per band (target, story count and
    // airtime shares, candidate pool, shortfall flag), the same
    // never-silent pattern as the counts above.
    mix,
    segments,
  };
  buildCache.bucket = bucket;
  buildCache.payload = payload;
  // Article-body enrichment gets the same protected window as the
  // warming pass: the fetch pass (lib/ingest.js) runs under after()
  // so a serverless freeze after the response cannot strand it
  // mid-pass. (The precomputed path skips it: the pipeline's own
  // builds keep the pool enriched on the same cadence.)
  const enriching = kickBodyEnrichment(pool.items);
  try {
    after(() => enriching);
  } catch {
    // Not a request context that supports after(): the pass is
    // already running; nothing else to do.
  }
  return respond(payload, segments);
}

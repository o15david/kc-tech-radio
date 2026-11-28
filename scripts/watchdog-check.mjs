// ============================================================================
// KC Tech Radio watchdog check (Nov 28, 2026).
//
// David's requirement: the station is live and fresh 24x7x365, and
// problems surface BEFORE he is the one who notices. This script is
// the deterministic half of the watchdog cron: it probes the live
// site exactly the way a listener experiences it and prints one
// line per check plus a verdict. The cron agent stays silent on
// WATCHDOG PASS, and on FAIL runs the self-heal (a fresh playlist
// build and upload) and reports to the KC Tech Radio side chat.
//
// Checks (thresholds in parentheses):
//   playlist responds 200 (total time <= 10s)
//   playlist is for the current bucket
//   queue depth (queueSeconds >= 1800, one full bucket minimum)
//   fresh supply (poolNeverAired >= 300)
//   on-air position is inside its segment
//   on-air segment audio answers fast (ttfb <= 5s, duration header)
//   health responds 200 (total time <= 20s)
//
// Run: node scripts/watchdog-check.mjs
// Exit code 0 on PASS, 1 on FAIL.
// ============================================================================

const SITE = 'https://kc-tech-radio.vercel.app';
const BUCKET_MS = 1800000;

async function timed(url, timeoutMs) {
  const started = Date.now();
  const res = await fetch(url, {
    signal: AbortSignal.timeout(timeoutMs),
    headers: { 'User-Agent': 'kctr-watchdog/1.0' },
  });
  const ttfb = Date.now() - started;
  return { res, ttfb };
}

const problems = [];
const notes = [];

// --- Playlist -------------------------------------------------------------
let playlist = null;
try {
  const { res, ttfb } = await timed(`${SITE}/api/playlist`, 25000);
  const total = ttfb; // fetch resolves at first byte; body read below adds a little
  if (res.status !== 200) {
    problems.push(`playlist HTTP ${res.status}`);
  } else {
    playlist = await res.json();
    notes.push(`playlist ${total}ms`);
    if (total > 10000) problems.push(`playlist slow: ${total}ms (>10s)`);
  }
} catch (err) {
  problems.push(`playlist fetch failed: ${err.message}`);
}

if (playlist) {
  const currentBucket = Math.floor(Date.now() / BUCKET_MS);
  if (playlist.timeline && playlist.timeline.bucketStartMs !== undefined) {
    const servedBucket = Math.floor(playlist.timeline.bucketStartMs / BUCKET_MS);
    if (servedBucket !== currentBucket) {
      problems.push(`playlist bucket ${servedBucket} is not the current bucket ${currentBucket}`);
    }
  }
  if (!(playlist.queueSeconds >= 1800)) {
    problems.push(`queue depth ${Math.round(playlist.queueSeconds || 0)}s (<1800s)`);
  } else {
    notes.push(`queue ${Math.round(playlist.queueSeconds)}s`);
  }
  if (!(playlist.poolNeverAired >= 300)) {
    problems.push(`never-aired pool ${playlist.poolNeverAired} (<300)`);
  } else {
    notes.push(`poolNeverAired ${playlist.poolNeverAired}`);
  }
  const oa = playlist.timeline && playlist.timeline.onAir;
  const seg = oa && playlist.segments[oa.index];
  if (!oa || !seg) {
    problems.push('no on-air segment in playlist');
  } else if (!(oa.offsetSeconds < seg.estSeconds)) {
    problems.push(`on-air offset ${oa.offsetSeconds}s outside segment of ${seg.estSeconds}s`);
  } else {
    notes.push(`onAir index ${oa.index}, offset ${oa.offsetSeconds}s of ${seg.estSeconds}s`);
    // --- On-air audio -----------------------------------------------------
    if (typeof seg.audioUrl === 'string' && seg.audioUrl.startsWith('/api/audio')) {
      try {
        const { res, ttfb } = await timed(SITE + seg.audioUrl, 20000);
        if (res.status !== 200) {
          problems.push(`on-air audio HTTP ${res.status}`);
        } else if (!res.headers.get('x-audio-duration-seconds')) {
          problems.push('on-air audio missing duration header');
        } else {
          notes.push(`on-air audio ttfb ${ttfb}ms`);
          if (ttfb > 5000) problems.push(`on-air audio slow: ttfb ${ttfb}ms (>5s)`);
        }
        await res.arrayBuffer(); // drain so the connection closes cleanly
      } catch (err) {
        problems.push(`on-air audio fetch failed: ${err.message}`);
      }
    }
  }
}

// --- Health ---------------------------------------------------------------
try {
  const { res, ttfb } = await timed(`${SITE}/api/health`, 30000);
  if (res.status !== 200) {
    problems.push(`health HTTP ${res.status}`);
  } else {
    notes.push(`health ${ttfb}ms`);
    if (ttfb > 20000) problems.push(`health slow: ${ttfb}ms (>20s)`);
    await res.arrayBuffer();
  }
} catch (err) {
  problems.push(`health fetch failed: ${err.message}`);
}

for (const n of notes) console.log(`ok: ${n}`);
for (const p of problems) console.log(`FAIL: ${p}`);
if (problems.length === 0) {
  console.log('WATCHDOG: PASS');
  process.exit(0);
} else {
  console.log(`WATCHDOG: FAIL (${problems.length} problem${problems.length === 1 ? '' : 's'})`);
  process.exit(1);
}

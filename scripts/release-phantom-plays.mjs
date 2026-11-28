// ============================================================================
// KC Tech Radio one-time correction: release phantom story plays
// (Nov 28, 2026).
//
// The audit (Nov 28, 2026): the played-store recording walk priced
// every bucket at a full 1,800 seconds of story audio at estimated
// story lengths, while real buckets spend part of their time on
// service segments and real rendered audio runs longer than the
// estimates. Recorded stories per day ran past the airtime ceiling
// (a day holds 86,400 seconds; at real story lengths plus the
// service share, roughly 1,300 to 1,400 stories a day can air):
// Nov 23: 1,564; Nov 24: 1,829; Nov 25: 1,730; Nov 26: 1,543.
// The surplus stories were marked played but never aired. Under
// David's ruling (Nov 21/22, 2026), played means actually aired,
// so surplus entries are not repeats and their eligibility is
// restored here, the same class of correction as Nov 22, 2026.
//
// Method: for each UTC day, cap = floor(dayAirSeconds * storyShare
// / avgRealStorySeconds), where dayAirSeconds is 86,400 (18 hours
// for the epoch day, Nov 22). Surplus = recorded - cap (floor 0).
// Release that many of the day's story entries, latest-marked
// first (the surplus sits at the frontier the fast-running model
// reached early), restricted to stories still in the current pool
// (an entry for a story no longer in the pool cannot affect any
// queue, so it is left untouched and the shortfall is reported).
// Track and desk entries are never touched. The sync watermark
// and carry are preserved exactly, so the frozen buckets are never
// re-walked and released stories stay released until they air for
// real.
//
// Usage:
//   node scripts/release-phantom-plays.mjs --avg-real-seconds 62 \
//     [--story-share 0.944] [--dry-run]
// ============================================================================

import { register } from 'node:module';
register('./extensionless-loader.mjs', import.meta.url);

import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { getNewsPool } = await import('../lib/ingest.js');
const { STATION_EPOCH_MS } = await import('../lib/format.js');

const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(name);
  return i >= 0 ? Number(args[i + 1]) : dflt;
};
const avgRealSeconds = opt('--avg-real-seconds', NaN);
const storyShare = opt('--story-share', 0.944);
const dryRun = args.includes('--dry-run');
if (!Number.isFinite(avgRealSeconds) || avgRealSeconds <= 0) {
  console.error('required: --avg-real-seconds <measured mean real story duration>');
  process.exit(1);
}

const repoRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const storePath = path.join(repoRoot, 'data', 'played-stories.json');
const doc = JSON.parse(await readFile(storePath, 'utf8'));
const entries = Array.isArray(doc.entries) ? doc.entries : [];

const pool = await getNewsPool();
const inPool = new Set(
  pool.items.filter((i) => i.category !== 'music').map((i) => i.id)
);

const dayKey = (ms) => new Date(ms).toISOString().slice(0, 10);
const epochDay = dayKey(STATION_EPOCH_MS);
const byDay = new Map();
for (const e of entries) {
  if (e.key.startsWith('track:') || e.key.startsWith('desk:')) continue;
  const d = dayKey(e.playedAtMs ?? e.playedAt);
  if (!byDay.has(d)) byDay.set(d, []);
  byDay.get(d).push(e);
}

const released = new Set();
const report = [];
for (const [day, dayEntries] of [...byDay.entries()].sort()) {
  const daySeconds = day === epochDay ? 18 * 3600 : 86400;
  const cap = Math.floor((daySeconds * storyShare) / avgRealSeconds);
  const surplus = Math.max(0, dayEntries.length - cap);
  if (surplus === 0) {
    report.push(`${day}: recorded ${dayEntries.length}, cap ${cap}, surplus 0`);
    continue;
  }
  const releasable = dayEntries
    .filter((e) => inPool.has(e.key))
    .sort((a, b) => (b.playedAtMs ?? b.playedAt) - (a.playedAtMs ?? a.playedAt));
  const take = releasable.slice(0, surplus);
  for (const e of take) released.add(e.key);
  report.push(
    `${day}: recorded ${dayEntries.length}, cap ${cap}, surplus ${surplus}, ` +
      `released ${take.length} (in-pool candidates ${releasable.length})`
  );
}

console.log(report.join('\n'));
console.log(`total released: ${released.size}`);

if (dryRun) {
  console.log('dry run: store not modified');
  process.exit(0);
}

const kept = entries.filter((e) => !released.has(e.key));
const out = {
  ...doc,
  updatedAt: new Date().toISOString(),
  entries: kept,
};
await writeFile(storePath, JSON.stringify(out, null, 2) + '\n', 'utf8');
console.log(
  `store rewritten: ${entries.length} -> ${kept.length} entries; ` +
    `watermark ${doc.lastSyncBucket} and carry ${doc.lastSyncCarryInSeconds} preserved`
);

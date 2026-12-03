// ============================================================================
// KC Tech Radio weekly freshness report (Nov 28, 2026, stage two)
//
// David's acceptance spec is "24x7x365 live and fresh." The watchdog
// catches breakage in minutes; this report makes slower drift
// visible once a week: how much aired (recorded) per day against the
// airtime ceiling, how deep the never-aired pool sits, whether the
// mix bands hit their targets, and which feeds are failing. Read
// only: it fetches the production health and playlist endpoints and
// reads the local played store. Printed output is the report.
//
// Run: node scripts/freshness-report.mjs
// ============================================================================

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE = 'https://kc-tech-radio.vercel.app';
const repoRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const storePath = path.join(repoRoot, 'data', 'played-stories.json');

// Same ceiling as the sync's rate guard: a day of airtime holds at
// most ~1,757 average stories (86,400s x 0.944 story share / 46.4s).
const DAILY_CEILING = 1757;

async function fetchJson(url, timeoutMs) {
  const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const lines = [];
lines.push('KC TECH RADIO WEEKLY FRESHNESS REPORT');
lines.push(new Date().toLocaleString('en-US', { timeZone: 'America/Chicago' }) + ' CT');
lines.push('');

// --- Recorded airings per day (the burn side) ----------------------
try {
  const doc = JSON.parse(await readFile(storePath, 'utf8'));
  const entries = Array.isArray(doc && doc.entries) ? doc.entries : [];
  const byDay = new Map();
  for (const e of entries) {
    if (!e || typeof e.playedAtMs !== 'number') continue;
    if (typeof e.key === 'string' && (e.key.startsWith('track:') || e.key.startsWith('desk:'))) continue;
    const day = new Date(e.playedAtMs).toISOString().slice(0, 10);
    byDay.set(day, (byDay.get(day) || 0) + 1);
  }
  const days = [...byDay.keys()].sort().slice(-8);
  lines.push('Stories recorded as aired per day (UTC), ceiling ' + DAILY_CEILING + ':');
  for (const d of days) {
    const n = byDay.get(d);
    lines.push(`  ${d}: ${n}${n > DAILY_CEILING ? '  OVER CEILING' : ''}`);
  }
  lines.push(`  Played store total: ${entries.length} entries`);
} catch (err) {
  lines.push(`Played store read failed: ${err && err.message ? err.message : err}`);
}
lines.push('');

// --- Live playlist state (the freshness side) ----------------------
try {
  const p = await fetchJson(`${SITE}/api/playlist`, 30000);
  const storyCount = (p.segments || []).filter((s) => s.kind === 'story').length;
  lines.push(
    `Queue now: ${(p.queueSeconds / 3600).toFixed(1)} hours, ${storyCount} stories, ` +
      `never-aired pool ${p.poolNeverAired}, service padding ${Math.round(p.servicePadSeconds || 0)}s`
  );
  if (p.mix) {
    lines.push('Mix by airtime (target in parentheses):');
    for (const [band, m] of Object.entries(p.mix)) {
      lines.push(
        `  ${band}: ${m.airtimePct}% (target ${m.targetPct}%), ${m.stories} stories` +
          `${m.shortfall ? `  SHORTFALL ${m.shortfallSeconds || 0}s (${m.shortfallPctPoints || 0} pts)` : ''}` +
          `${m.backfillSeconds ? `  backfill +${m.backfillSeconds}s` : ''}`
      );
    }
  }
} catch (err) {
  lines.push(`Playlist fetch failed: ${err && err.message ? err.message : err}`);
}
lines.push('');

// --- Feed health ----------------------------------------------------
try {
  const h = await fetchJson(`${SITE}/api/health`, 30000);
  const feeds = Array.isArray(h.feeds) ? h.feeds : [];
  const failing = feeds.filter((f) => !f.ok);
  lines.push(`Pool: ${h.totalItems} items across ${feeds.length} feeds; ${failing.length} feeds failing`);
  for (const f of failing.slice(0, 15)) {
    lines.push(`  FAIL ${f.name}: ${f.error || 'unknown error'}`);
  }
  if (h.languageFilter) lines.push(`Spanish filter drops this cycle: ${h.languageFilter.dropped}`);
  if (h.cartoonFilter) lines.push(`Cartoon filter drops this cycle: ${h.cartoonFilter.dropped}`);
} catch (err) {
  lines.push(`Health fetch failed: ${err && err.message ? err.message : err}`);
}

console.log(lines.join('\n'));

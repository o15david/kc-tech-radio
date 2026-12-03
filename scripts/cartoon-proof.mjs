#!/usr/bin/env node
// NO-CARTOONS PROOF (local only): David's Dec 2, 2026 ruling.
// Cartoons and comic strips never air on KC Tech Radio, ever: a
// cartoon's substance is the image, so read aloud it collapses to
// its caption. The deterministic gate in lib/cartoons.js, applied
// at the ingest chokepoint in lib/ingest.js beside the Spanish
// gate, drops cartoon/comic items by source identity, known
// cartoon features, and form signals, while substantive text
// coverage that merely mentions comics passes. This proof checks
// the gate at unit level against the real items that leaked (New
// Scientist's Twisteddoodles and Tom Gauld weekly cartoons, FOSS
// Comics strips via aggregators), checks the controls that must
// survive, and scans the built playlist files for any cartoon
// segment still standing in a queue.
import { register } from 'node:module';

register('./extensionless-loader.mjs', import.meta.url);

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

let failures = 0;
const check = (label, cond) => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}`);
  if (!cond) failures += 1;
};

const { isCartoonItem, cartoonSignal } = await import('../lib/cartoons.js');

// ---------------------------------------------------------------------------
// 1. The leaks: items that reached the air or the built queue
// ---------------------------------------------------------------------------
// New Scientist weekly cartoons, verbatim from the built queue of
// Dec 2, 2026 (data/playlist.json before this gate existed).
const NS_TWISTEDDOODLES = {
  title: 'Twisteddoodles on an unfortunate misunderstanding',
  summary: "This week's cartoon from Twisteddoodles.",
  source: 'New Scientist',
  category: 'science',
  link: 'https://www.newscientist.com/article/2601776-twisteddoodles-on-an-unfortunate-misunderstanding/',
};
const NS_TOM_GAULD = {
  title: 'Tom Gauld on a winter migration',
  summary: "Tom Gauld's weekly cartoon.",
  source: 'New Scientist',
  category: 'science',
  link: 'https://www.newscientist.com/article/2601762-tom-gauld-on-a-winter-migration/',
};
// FOSS Comics strips aired Nov 23 and Nov 26, 2026 through
// aggregator links (played-stories.json keys).
const FOSS_COMICS = {
  title: 'BSD Unix Part 6 - The Struggle for Freedom',
  summary: 'A comic about the history of BSD Unix.',
  source: 'Lobsters',
  category: 'tech',
  link: 'https://fosscomics.com/posts/16.%20BSD%20Unix%20Part%206%20-%20The%20Struggle%20for%20Freedom/',
};
check('New Scientist Twisteddoodles cartoon is dropped', isCartoonItem(NS_TWISTEDDOODLES));
check('New Scientist Tom Gauld cartoon is dropped', isCartoonItem(NS_TOM_GAULD));
check('FOSS Comics strip is dropped', isCartoonItem(FOSS_COMICS));
check(
  'FOSS Comics trips the domain layer',
  cartoonSignal(FOSS_COMICS) === 'cartoon-domain'
);

// ---------------------------------------------------------------------------
// 2. Form signals and cartoon-primary sources
// ---------------------------------------------------------------------------
check(
  'xkcd item is dropped by domain',
  isCartoonItem({
    title: 'Standards',
    summary: 'A webcomic about competing standards.',
    source: 'Hacker News',
    category: 'tech',
    link: 'https://xkcd.com/927/',
  })
);
check(
  '"comic of the day" item is dropped',
  isCartoonItem({
    title: 'Comic of the day: office life',
    summary: 'The comic of the day takes on office life.',
    source: 'Example Wire',
    category: 'national',
    link: 'https://example.com/comic-of-the-day',
  })
);
check(
  'editorial cartoon item is dropped',
  isCartoonItem({
    title: 'Editorial cartoon: the budget fight',
    summary: "Today's editorial cartoon on the budget fight in Washington.",
    source: 'Example Wire',
    category: 'national',
    link: 'https://example.com/cartoon/budget',
  })
);
check(
  'cartoon-primary feed is dropped by source name',
  isCartoonItem({
    title: 'Episode 412',
    summary: 'The latest episode of the strip.',
    source: 'Daily Webcomics',
    category: 'tech',
    link: 'https://example.org/episode-412',
  })
);

// ---------------------------------------------------------------------------
// 3. Controls: substantive text that must survive
// ---------------------------------------------------------------------------
check(
  'manga-comics buying guide passes (text substance, no form signal)',
  !isCartoonItem({
    title: 'Amazon Kindle models good for reading manga comics',
    summary:
      'The Kindle Paperwhite and the color Scribe are the two readers worth buying for manga: the Paperwhite is cheaper and lighter for long sessions, while the Scribe shows color pages the way they were drawn. We tested both with large libraries, compared storage, battery life, and page-turn speed, and explain which one suits a commuter and which suits a collector.',
    source: 'Engadget',
    category: 'tech',
    link: 'https://www.engadget.com/2326387/amazon-kindle-models-good-for-reading-magna-comics/',
  })
);
check(
  'media story about an animated cartoon series passes (long summary)',
  !isCartoonItem({
    title: 'Streaming service orders two more seasons of its hit cartoon series',
    summary:
      'The streaming service announced on Tuesday that its animated series will return for two more seasons, after the show became its most-watched premiere of the year. Executives credited the writing staff and an international dubbing push, and analysts said the renewal signals a broader bet on animation as subscriber growth slows in the United States and Europe.',
    source: 'Example Wire',
    category: 'business',
    link: 'https://example.com/streaming-animation-renewal',
  })
);
check(
  'ordinary science story from New Scientist passes',
  !isCartoonItem({
    title: 'A bumper year for tech films, but which ones should you watch?',
    summary:
      'From biopics to thrillers, 2026 was a bumper year for technology on screen. Our critics pick the releases that get the science right and the ones that play fast and loose with the facts.',
    source: 'New Scientist',
    category: 'science',
    link: 'https://www.newscientist.com/article/2601223-2026-was-a-bumper-year-for-tech-films/',
  })
);
check(
  'music listing is exempt even with a cartoonish artist name',
  !isCartoonItem({
    title: 'Cartoon Network Cover Band at recordBar',
    summary: '',
    source: 'KC Music Feed',
    category: 'music',
    link: 'https://example.com/show',
  })
);

// ---------------------------------------------------------------------------
// 4. The built queues carry no cartoon segment
// ---------------------------------------------------------------------------
const repoRoot = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
for (const name of ['playlist.json', 'playlist-next.json']) {
  try {
    const doc = JSON.parse(
      await readFile(path.join(repoRoot, 'data', name), 'utf8')
    );
    const offenders = (doc.segments || []).filter((s) =>
      isCartoonItem({
        title: s.title,
        summary: s.script || '',
        source: s.source,
        link: s.link,
      })
    );
    check(
      `${name}: no cartoon segment in ${doc.segments?.length ?? 0} segments`,
      offenders.length === 0
    );
    for (const o of offenders) {
      console.log(`  offender: ${o.source} ${o.link}`);
    }
  } catch (err) {
    check(`${name}: readable (${err.message})`, false);
  }
}

console.log(failures ? `\n${failures} FAILURE(S)` : '\nALL CHECKS PASSED');
process.exit(failures ? 1 : 0);

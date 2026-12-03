// No-cartoons gate (David, Dec 2, 2026): cartoons and comic strips
// never air on KC Tech Radio, ever. David's ruling came after a
// cartoon story reached the queue and was read aloud: a cartoon's
// substance is the image, so on the radio it collapses to its
// caption ("This week's cartoon from Twisteddoodles. From New
// Scientist.") and there is nothing to listen to. The rule covers
// cartoon and comic strip items, visual-only stories whose substance
// is an image, and any feed that is primarily cartoons or comics.
//
// Detection is deterministic, in three layers, mirroring the
// language gate (lib/language.js) that sits beside it at the same
// ingest chokepoint in lib/ingest.js:
//
//   1. SOURCE IDENTITY. A feed whose own name says cartoons/comics,
//      or an item whose link host is a cartoon-primary domain
//      (xkcd, GoComics, FOSS Comics, ...), is dropped outright.
//      The roster audit of Dec 2, 2026 found NO roster feed that is
//      primarily cartoons/comics, so this layer is aimed at items
//      that arrive through aggregators (Hacker News, Lobsters):
//      two FOSS Comics strips aired that way on Nov 23 and Nov 26,
//      2026, before this gate existed.
//   2. KNOWN CARTOON FEATURES. Named cartoon features carried
//      inside general feeds: New Scientist's weekly cartoons are
//      the standing example (Twisteddoodles and Tom Gauld are its
//      cartoonists; their items were sitting in the built queue on
//      Dec 2, 2026, which is what David heard). The Guardian's
//      First Dog on the Moon is the same shape.
//   3. FORM SIGNALS in title + summary: phrases that say the item
//      IS a cartoon or comic strip ("this week's cartoon",
//      "comic strip", "webcomic", "cartoon of the day", "editorial
//      cartoon", a /cartoon/ or /comics/ link path, ...). A bare
//      mention of the word "cartoon" also drops the item when the
//      summary is caption-length (<= 220 chars): a real article
//      ABOUT cartoons carries a substantive summary, while the
//      cartoon item itself has nothing but its caption.
//
// The deliberate tradeoffs, stated plainly: a short wire brief that
// merely mentions a cartoon (a one-line Cartoon Network item) can
// be dropped by layer 3's caption-length rule, and an article whose
// summary happens to say "comic strip" is dropped by the form
// signals. David's rule is absolute and the pool carries thousands
// of items, so the gate errs toward dropping. What must NOT drop:
// substantive text coverage that happens to be about comics, like
// a buying guide for reading manga on a Kindle (long summary, no
// form signal), which passes.
//
// Music and performance listings are exempt: they are listings,
// not stories, and are keyed by artist/venue/when.

// Layer 1: cartoon-primary link domains. An item linking to one of
// these hosts is a cartoon/comic item whatever its headline says.
const CARTOON_DOMAINS = [
  'xkcd.com',
  'smbc-comics.com',
  'saturdaymorningbreakfastcereal.com',
  'phdcomics.com',
  'theoatmeal.com',
  'gocomics.com',
  'comicskingdom.com',
  'dilbert.com',
  'fosscomics.com', // aired Nov 23 + Nov 26, 2026 via aggregators
  'commitstrip.com',
  'geek-and-poke.com',
  'explosm.net', // Cyanide & Happiness
  'penny-arcade.com',
  'questionablecontent.net',
  'girlgeniusonline.com',
];

// A feed whose own name announces cartoons/comics is cartoon-primary
// by identity. (No roster feed matches today; the Dec 2, 2026 audit
// is recorded in this file's header.)
const CARTOON_SOURCE_NAME = /cartoon|comic|webcomic/i;

// Layer 2: named cartoon features inside general feeds (lowercase
// substrings matched against title + summary).
const CARTOON_FEATURES = [
  'twisteddoodles', // New Scientist weekly cartoon
  'tom gauld', // New Scientist weekly cartoon
  'first dog on the moon', // The Guardian cartoon
];

// Layer 3: form signals. Strong signals drop on their own; the bare
// word "cartoon" needs the caption-length summary alongside it.
const STRONG_FORM_SIGNALS = [
  /\bcomic strip\b/,
  /\bcartoon strip\b/,
  /\bwebcomics?\b/,
  /\b(cartoon|comic) of the day\b/,
  /\bthis week'?s (cartoon|comic)\b/,
  /\b(weekly|daily) cartoon\b/,
  /\btoday'?s cartoon\b/,
  /\bcartoon (from|by)\b/,
  /\beditorial cartoon\b/,
  /\bfunny pages\b/,
];
const CARTOON_WORD = /\bcartoons?\b/;
const CAPTION_MAX_CHARS = 220;
const CARTOON_LINK_PATH = /\/(cartoons?|comics?|webcomics?)\//i;

function linkHost(link) {
  try {
    return new URL(String(link || '')).hostname.toLowerCase();
  } catch {
    return '';
  }
}

/**
 * Which cartoon-gate signal an item trips, or null when it passes.
 * Exported for proofs and health reporting, mirroring
 * languageScores in lib/language.js.
 */
export function cartoonSignal(item) {
  if (!item) return null;
  // Listings are not stories (see header).
  if (item.category === 'music' || item.category === 'performance') return null;

  // Layer 1: source identity.
  if (CARTOON_SOURCE_NAME.test(String(item.source || ''))) return 'source-name';
  const host = linkHost(item.link);
  if (
    host &&
    CARTOON_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`))
  ) {
    return 'cartoon-domain';
  }
  if (CARTOON_LINK_PATH.test(String(item.link || ''))) return 'cartoon-link';

  const text = `${item.title || ''} ${item.summary || ''}`.toLowerCase();

  // Layer 2: known cartoon features.
  for (const feature of CARTOON_FEATURES) {
    if (text.includes(feature)) return `feature:${feature}`;
  }

  // Layer 3: form signals.
  for (const signal of STRONG_FORM_SIGNALS) {
    if (signal.test(text)) return 'form-signal';
  }
  if (
    CARTOON_WORD.test(text) &&
    String(item.summary || '').length <= CAPTION_MAX_CHARS
  ) {
    return 'caption-length';
  }
  return null;
}

/** True when a pool item is a cartoon/comic item under the rule above. */
export function isCartoonItem(item) {
  return cartoonSignal(item) !== null;
}

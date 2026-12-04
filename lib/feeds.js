// Feed roster for KC Tech Radio.
//
// Coverage runs INSIDE-OUT (David's model): Kansas City and its suburbs
// first, then Missouri/Kansas state news, then the regional Midwest, then
// national wires, with world news as the outermost ring. Categories carry
// the rings: local (metro), state (MO/KS), regional (Midwest), national,
// global (world). The tech/business/AI wires cut across the rings as
// subject pools for their own shows.
//
// Every URL below was verified live during the build or the Nov 19, 2026
// expansion (HTTP 200 + valid RSS/Atom parsed by lib/rss.js + current
// items). Dropped after verification, with reasons, are listed at the
// bottom of this file and in README.md.

export const FEEDS = [
  // ---- Ring 1: Kansas City metro (local) ----------------------------------
  {
    name: 'Startland News',
    url: 'https://www.startlandnews.com/feed/',
    category: 'local',
  },
  {
    name: 'Silicon Prairie News',
    url: 'https://siliconprairienews.com/feed/',
    category: 'local',
  },
  {
    name: 'KCUR',
    url: 'https://www.kcur.org/news.rss',
    category: 'local',
  },
  {
    name: 'Flatland KC',
    url: 'https://www.flatlandkc.org/feed/',
    category: 'local',
  },
  {
    // Repaired Dec 2, 2026: the Nov 30 report showed HTTP 403 (an
    // intermittent Cloudflare challenge, the failure class the ingest
    // UA note already warns about). Re-verified live with the
    // station's own fetch path: HTTP 200, valid RSS, 10 items, newest
    // same-day. No URL or UA change needed; the wall had lifted.
    name: 'Johnson County Post',
    url: 'https://johnsoncountypost.com/feed/',
    category: 'local',
  },
  {
    name: 'Kansas City Magazine',
    url: 'https://www.kansascitymag.com/feed/',
    category: 'local',
  },
  {
    name: 'The Pitch KC',
    url: 'https://www.thepitchkc.com/feed/',
    category: 'local',
  },
  // Local TV news wires (verified Nov 19, 2026, evening expansion). Their
  // top-stories feeds mix metro reporting with some national wire copy;
  // that is the nature of a local station's wire, and topic dedupe plus
  // the entity budget keep it from piling up.
  {
    name: 'KSHB 41',
    url: 'https://www.kshb.com/news.rss',
    category: 'local',
  },
  {
    name: 'KMBC 9',
    url: 'https://www.kmbc.com/topstories-rss',
    category: 'local',
  },
  {
    name: 'KCTV5',
    url: 'https://www.kctv5.com/arc/outboundfeeds/rss/',
    category: 'local',
  },
  {
    name: 'FOX 4 KC',
    url: 'https://fox4kc.com/feed/',
    category: 'local',
  },
  {
    name: 'Kansas City Defender',
    url: 'https://kansascitydefender.com/feed/',
    category: 'local',
  },
  {
    name: 'KC Studio',
    url: 'https://kcstudio.org/feed/',
    category: 'local',
  },
  {
    name: 'Martin City Telegraph',
    url: 'https://martincitytelegraph.com/feed/',
    category: 'local',
  },
  {
    name: 'Downtown KC',
    url: 'https://www.downtownkc.org/feed/',
    category: 'local',
  },
  {
    name: 'Dos Mundos',
    url: 'https://dosmundos.com/feed/',
    category: 'local',
  },
  // Kansas City sports: team wires plus the SB Nation community sites.
  // The Royals' MLB feed carries headlines with almost no summaries;
  // its items lean on the full-depth body extraction like every other
  // local story.
  {
    name: 'Kansas City Chiefs',
    url: 'https://www.chiefs.com/news/rss',
    category: 'local',
  },
  {
    name: 'Kansas City Royals',
    url: 'https://www.mlb.com/royals/feeds/news/rss.xml',
    category: 'local',
  },
  {
    name: 'Arrowhead Pride',
    url: 'https://www.arrowheadpride.com/rss/index.xml',
    category: 'local',
  },
  {
    name: 'Royals Review',
    url: 'https://www.royalsreview.com/rss/index.xml',
    category: 'local',
  },
  {
    name: 'KC Soccer Journal',
    url: 'https://kcsoccerjournal.com/feed/',
    category: 'local',
  },
  // Kansas City crossover tech wires (added Dec 2, 2026, to lift the
  // Kansas City share from the Nov 30 report's 2.7%): KC-area tech
  // companies' own wires and the ecosystem press that covers them.
  // Filed in the local ring, so they are full depth, they count
  // toward the Kansas City band unless a story's own text marks it
  // startup or science (then it counts in the 65% band, where the
  // local-out lens ranks it crossover-first). Each verified live at
  // addition with the station's fetch path: HTTP 200, valid RSS,
  // current items (newest item noted).
  {
    // KC dealer-software company (the VINCUE wire itself). Newest
    // item Dec 1, 2026 at verification.
    name: 'VINCUE',
    url: 'https://vincue.com/feed/',
    category: 'local',
  },
  {
    // KC govtech company (payments and digital services for
    // government). Newest item Nov 12, 2026 at verification.
    name: 'PayIt',
    url: 'https://payitgov.com/feed/',
    category: 'local',
  },
  {
    // The KC tech ecosystem's own council: summits, sector news, and
    // member company coverage. Newest item Nov 19, 2026 at
    // verification.
    name: 'KC Tech Council',
    url: 'https://www.kctechcouncil.com/feed/',
    category: 'local',
  },
  {
    // KC digital-equity and civic-tech nonprofit: digital inclusion
    // reporting from inside the metro. Newest item Nov 9, 2026 at
    // verification.
    name: 'KC Digital Drive',
    url: 'https://www.kcdigitaldrive.org/feed/',
    category: 'local',
  },

  // ---- Ring 2: Missouri & Kansas state news (state) ------------------------
  {
    name: 'Missouri Independent',
    url: 'https://missouriindependent.com/feed/',
    category: 'state',
  },
  {
    name: 'Kansas Reflector',
    url: 'https://kansasreflector.com/feed/',
    category: 'state',
  },
  {
    name: 'Missourinet',
    url: 'https://www.missourinet.com/feed/',
    category: 'state',
  },
  {
    name: 'KY3 Springfield',
    url: 'https://www.ky3.com/arc/outboundfeeds/rss/',
    category: 'state',
  },
  // Missouri and Kansas college sports (SB Nation community sites).
  {
    name: 'Rock M Nation',
    url: 'https://www.rockmnation.com/rss/index.xml',
    category: 'state',
  },
  {
    name: 'Rock Chalk Talk',
    url: 'https://www.rockchalktalk.com/rss/index.xml',
    category: 'state',
  },

  // ---- Ring 3: Regional Midwest (regional) ---------------------------------
  {
    name: 'Iowa Capital Dispatch',
    url: 'https://iowacapitaldispatch.com/feed/',
    category: 'regional',
  },
  {
    name: 'Nebraska Examiner',
    url: 'https://nebraskaexaminer.com/feed/',
    category: 'regional',
  },
  {
    name: 'Minnesota Reformer',
    url: 'https://minnesotareformer.com/feed/',
    category: 'regional',
  },
  {
    name: 'Oklahoma Voice',
    url: 'https://oklahomavoice.com/feed/',
    category: 'regional',
  },
  {
    name: 'Arkansas Advocate',
    url: 'https://arkansasadvocate.com/feed/',
    category: 'regional',
  },
  {
    name: 'Indiana Capital Chronicle',
    url: 'https://indianacapitalchronicle.com/feed/',
    category: 'regional',
  },
  {
    name: 'Capitol News Illinois',
    url: 'https://capitolnewsillinois.com/feed/',
    category: 'regional',
  },
  // Added Nov 19, 2026 (evening): regional sits in the station's
  // expanded-depth tier, so the upper Midwest gets real depth: the
  // Great Lakes States Newsroom wires, Michigan's nonprofit wire, and
  // a Chicago neighborhood newsroom (Chicago previously had no voice
  // in this ring at all).
  {
    name: 'Wisconsin Examiner',
    url: 'https://wisconsinexaminer.com/feed/',
    category: 'regional',
  },
  {
    name: 'Ohio Capital Journal',
    url: 'https://ohiocapitaljournal.com/feed/',
    category: 'regional',
  },
  {
    name: 'Michigan Advance',
    url: 'https://michiganadvance.com/feed/',
    category: 'regional',
  },
  {
    name: 'Bridge Michigan',
    url: 'https://www.bridgemi.com/feed/',
    category: 'regional',
  },
  {
    name: 'Block Club Chicago',
    url: 'https://blockclubchicago.org/feed/',
    category: 'regional',
  },

  // ---- Artificial intelligence (subject pool) -------------------------------
  {
    name: 'TechCrunch AI',
    url: 'https://techcrunch.com/category/artificial-intelligence/feed/',
    category: 'ai',
  },
  {
    name: 'MIT Technology Review',
    url: 'https://www.technologyreview.com/feed/',
    category: 'ai',
  },
  {
    name: 'OpenAI Blog',
    url: 'https://openai.com/blog/rss.xml',
    category: 'ai',
  },
  {
    name: 'Google DeepMind',
    url: 'https://deepmind.google/blog/rss.xml',
    category: 'ai',
  },
  {
    name: 'Google AI Blog',
    url: 'https://blog.google/technology/ai/rss/',
    category: 'ai',
  },
  {
    name: 'NVIDIA Blog',
    url: 'https://blogs.nvidia.com/feed/',
    category: 'ai',
  },
  {
    name: 'AWS Machine Learning Blog',
    url: 'https://aws.amazon.com/blogs/machine-learning/feed/',
    category: 'ai',
  },
  {
    name: 'The Decoder',
    url: 'https://the-decoder.com/feed/',
    category: 'ai',
  },
  {
    name: 'MarkTechPost',
    url: 'https://www.marktechpost.com/feed/',
    category: 'ai',
  },
  // Added Dec 4, 2026 (David's request: stories about people running
  // local models, for the local-LLM laptop hunt). Verified live with
  // the station's own parser: HTTP 200, valid RSS, 64 items, newest
  // same-day (Dec 4, 2026). Ollama's own wire: model releases and
  // local-inference notes. Probed the same day and left out:
  // r/LocalLLaMA RSS returns HTTP 429 from this network (bot wall);
  // LM Studio exposes no public RSS (404 on /blog/rss.xml and
  // /blog/feed.xml, no alternate link on the blog page).
  {
    name: 'Ollama Blog',
    url: 'https://ollama.com/blog/rss.xml',
    category: 'ai',
  },

  // ---- General tech (subject pool) -------------------------------------------
  {
    name: 'TechCrunch',
    url: 'https://techcrunch.com/feed/',
    category: 'tech',
  },
  {
    name: 'The Verge',
    url: 'https://www.theverge.com/rss/index.xml',
    category: 'tech',
  },
  {
    name: 'Ars Technica',
    url: 'https://feeds.arstechnica.com/arstechnica/index',
    category: 'tech',
  },
  {
    name: 'Hacker News',
    url: 'https://news.ycombinator.com/rss',
    category: 'tech',
  },
  {
    name: 'Wired',
    url: 'https://www.wired.com/feed/rss',
    category: 'tech',
  },
  {
    name: 'Engadget',
    url: 'https://www.engadget.com/rss.xml',
    category: 'tech',
  },
  {
    name: 'NYT Technology',
    url: 'https://rss.nytimes.com/services/xml/rss/nyt/Technology.xml',
    category: 'tech',
  },
  {
    name: 'Fast Company',
    url: 'https://www.fastcompany.com/rss',
    category: 'tech',
  },
  {
    name: 'CNBC Technology',
    url: 'https://www.cnbc.com/id/19854910/device/rss/rss.html',
    category: 'tech',
  },

  // ---- Business (subject pool) -------------------------------------------------
  {
    name: 'CNBC',
    url: 'https://www.cnbc.com/id/100003114/device/rss/rss.html',
    category: 'business',
  },
  {
    name: 'MarketWatch',
    url: 'https://feeds.content.dowjones.io/public/rss/mw_topstories',
    category: 'business',
  },
  {
    name: 'Fortune',
    url: 'https://fortune.com/feed/',
    category: 'business',
  },
  {
    name: 'Bloomberg Technology',
    url: 'https://feeds.bloomberg.com/technology/news.rss',
    category: 'business',
  },

  // ---- Ring 4: National (national) ----------------------------------------------
  {
    name: 'NPR News',
    url: 'https://feeds.npr.org/1001/rss.xml',
    category: 'national',
  },
  {
    name: 'The Hill',
    url: 'https://thehill.com/feed/',
    category: 'national',
  },
  {
    name: 'PBS NewsHour',
    url: 'https://www.pbs.org/newshour/feeds/rss/headlines',
    category: 'national',
  },
  {
    name: 'CBS News',
    url: 'https://www.cbsnews.com/latest/rss/main',
    category: 'national',
  },
  {
    name: 'NBC News',
    url: 'https://feeds.nbcnews.com/nbcnews/public/news',
    category: 'national',
  },
  {
    name: 'ABC News',
    url: 'https://abcnews.go.com/abcnews/topstories',
    category: 'national',
  },
  {
    name: 'NYT Home Page',
    url: 'https://rss.nytimes.com/services/xml/rss/nyt/HomePage.xml',
    category: 'national',
  },
  {
    name: 'Axios',
    url: 'https://www.axios.com/feeds/feed.rss',
    category: 'national',
  },

  // ---- Ring 5: World (global) ------------------------------------------------------
  {
    name: 'BBC World',
    url: 'https://feeds.bbci.co.uk/news/world/rss.xml',
    category: 'global',
  },
  {
    name: 'Al Jazeera',
    url: 'https://www.aljazeera.com/xml/rss/all.xml',
    category: 'global',
  },
  {
    name: 'The Guardian World',
    url: 'https://www.theguardian.com/world/rss',
    category: 'global',
  },
  {
    name: 'DW News',
    url: 'https://rss.dw.com/rdf/rss-en-all',
    category: 'global',
  },
  {
    name: 'France 24',
    url: 'https://www.france24.com/en/rss',
    category: 'global',
  },
  {
    name: 'CBC World',
    url: 'https://www.cbc.ca/webfeed/rss/rss-world',
    category: 'global',
  },
  {
    name: 'Sky News World',
    url: 'https://feeds.skynews.com/feeds/rss/world.xml',
    category: 'global',
  },
  {
    name: 'UN News',
    url: 'https://news.un.org/feed/subscribe/en/news/all/rss.xml',
    category: 'global',
  },
  {
    name: 'SCMP World',
    url: 'https://www.scmp.com/rss/91/feed',
    category: 'global',
  },

  // ---- Science (subject pool; counts inside the 65% band, David, Nov 21, 2026) --
  // Verified live Nov 21, 2026 (HTTP 200 + valid RSS/Atom). Science,
  // research, and discoveries sit in the tech band for the mix and in
  // the full-depth tier (lib/article.js science classifier).
  {
    name: 'ScienceDaily',
    url: 'https://www.sciencedaily.com/rss/all.xml',
    category: 'science',
  },
  {
    name: 'Phys.org',
    url: 'https://phys.org/rss-feed/',
    category: 'science',
  },
  {
    name: 'NASA',
    url: 'https://www.nasa.gov/news-release/feed/',
    category: 'science',
  },
  {
    name: 'Live Science',
    url: 'https://www.livescience.com/feeds/all',
    category: 'science',
  },
  {
    name: 'Quanta Magazine',
    url: 'https://api.quantamagazine.org/feed/',
    category: 'science',
  },
  {
    name: 'Science News',
    url: 'https://www.sciencenews.org/feed',
    category: 'science',
  },

  // ---- Harvest expansion (Nov 21, 2026, no-repeats ruling: harvest more) ------
  // Developer and security wires, verified live Nov 21, 2026 the same
  // way. Import AI is Jack Clark's research newsletter as a feed; it
  // files under ai.
  {
    name: 'GitHub Blog',
    url: 'https://github.blog/feed/',
    category: 'tech',
  },
  {
    name: 'Cloudflare Blog',
    url: 'https://blog.cloudflare.com/rss/',
    category: 'tech',
  },
  {
    name: 'InfoQ',
    url: 'https://feed.infoq.com/',
    category: 'tech',
  },
  {
    name: 'Changelog',
    url: 'https://changelog.com/feed',
    category: 'tech',
  },
  {
    name: 'Lobsters',
    url: 'https://lobste.rs/rss',
    category: 'tech',
  },
  {
    name: 'Krebs on Security',
    url: 'https://krebsonsecurity.com/feed/',
    category: 'tech',
  },
  {
    name: 'Schneier on Security',
    url: 'https://www.schneier.com/feed/',
    category: 'tech',
  },
  {
    name: 'Import AI',
    url: 'https://importai.substack.com/feed',
    category: 'ai',
  },
  // Source expansion, Nov 21, 2026: 65 feeds verified live by the expansion
  // pass and staged in data/source-expansion-2026-11-21.json, merged here
  // deduped by URL. Science counts inside the 65% band (David's ruling).
  { name: 'STAT', url: 'https://www.statnews.com/feed/', category: 'science' },
  { name: 'Nature', url: 'https://www.nature.com/nature.rss', category: 'science' },
  { name: 'ZME Science', url: 'https://www.zmescience.com/feed', category: 'science' },
  { name: 'Futurity', url: 'https://www.futurity.org/feed', category: 'science' },
  { name: 'Sci.News', url: 'https://www.sci.news/feed', category: 'science' },
  { name: 'Retraction Watch', url: 'https://retractionwatch.com/feed', category: 'science' },
  { name: 'Space.com', url: 'https://www.space.com/feeds.xml', category: 'science' },
  { name: 'EarthSky', url: 'https://earthsky.org/feed', category: 'science' },
  { name: 'Nautilus', url: 'https://nautil.us/feed', category: 'science' },
  // Repaired Dec 2, 2026: the slash-less URL's redirect is what the
  // bot wall challenged (HTTP 403 / dropped connection with the
  // station UA); the canonical trailing-slash URL serves the feed
  // directly. Verified: HTTP 200, 10 items.
  { name: 'Undark', url: 'https://undark.org/feed/', category: 'science' },
  { name: 'Physics World', url: 'https://physicsworld.com/feed', category: 'science' },
  { name: 'ScienceAlert', url: 'https://www.sciencealert.com/feed', category: 'science' },
  { name: 'Daily Galaxy', url: 'https://dailygalaxy.com/feed', category: 'science' },
  { name: 'Eos', url: 'https://eos.org/feed', category: 'science' },
  { name: 'Knowable Magazine', url: 'https://knowablemagazine.org/rss', category: 'science' },
  { name: 'NSF News', url: 'https://www.nsf.gov/rss/rss_www_news.xml', category: 'science' },
  { name: 'Columbia Climate School', url: 'https://news.climate.columbia.edu/feed', category: 'science' },
  { name: 'Lake Scientist', url: 'https://www.lakescientist.com/feed', category: 'science' },
  { name: 'CNRS News', url: 'https://news.cnrs.fr/rss', category: 'science' },
  { name: 'Society for Science', url: 'https://www.societyforscience.org/blog/feed', category: 'science' },
  { name: 'Science News Explores', url: 'https://www.snexplores.org/feed', category: 'science' },
  { name: 'MIT News', url: 'https://news.mit.edu/rss/feed', category: 'science' },
  { name: 'Yale Climate Connections', url: 'https://yaleclimateconnections.org/feed/', category: 'science' },
  { name: 'Grist', url: 'https://grist.org/feed/', category: 'science' },
  { name: 'Inside Climate News', url: 'https://insideclimatenews.org/feed/', category: 'science' },
  { name: 'Mizzou News', url: 'https://news.missouri.edu/feed/', category: 'science' },
  { name: 'WashU Source', url: 'https://source.washu.edu/feed/', category: 'science' },
  { name: 'Fermilab News', url: 'https://news.fnal.gov/feed/', category: 'science' },
  { name: 'Universe Today', url: 'https://www.universetoday.com/feed', category: 'science' },
  { name: 'Sifted', url: 'https://sifted.eu/feed', category: 'tech' },
  { name: 'Rest of World', url: 'https://restofworld.org/feed/latest/', category: 'tech' },
  { name: 'Spaceflight Now', url: 'https://spaceflightnow.com/feed/', category: 'tech' },
  { name: 'BleepingComputer', url: 'https://www.bleepingcomputer.com/feed/', category: 'tech' },
  { name: 'Techdirt', url: 'https://www.techdirt.com/feed', category: 'tech' },
  { name: 'The Register', url: 'https://www.theregister.com/headlines.atom', category: 'tech' },
  { name: 'Hackaday', url: 'https://hackaday.com/blog/feed/', category: 'tech' },
  { name: 'Dark Reading', url: 'https://www.darkreading.com/rss.xml', category: 'tech' },
  // Repaired Dec 2, 2026: The New Stack's wall rejects the station's
  // browser-style UA from datacenter IPs (HTTP 403) but serves feed
  // readers; the per-feed userAgent override (see fetchOneFeed in
  // lib/ingest.js) fetches it as the station itself. Verified:
  // HTTP 200, 26 items, newest same-day.
  {
    name: 'The New Stack',
    url: 'https://thenewstack.io/feed/',
    category: 'tech',
    userAgent: 'KC-Tech-Radio/1.0',
  },
  { name: '404 Media', url: 'https://www.404media.co/rss/', category: 'tech' },
  { name: 'Platformer', url: 'https://www.platformer.news/feed', category: 'tech' },
  { name: 'Stratechery', url: 'https://stratechery.com/feed/', category: 'tech' },
  { name: 'Daring Fireball', url: 'https://daringfireball.net/feeds/main', category: 'tech' },
  { name: 'EE Times', url: 'https://www.eetimes.com/feed/', category: 'tech' },
  { name: 'Semiconductor Engineering', url: 'https://semiengineering.com/feed/', category: 'tech' },
  { name: 'Electrek', url: 'https://electrek.co/feed/', category: 'tech' },
  { name: 'CleanTechnica', url: 'https://cleantechnica.com/feed/', category: 'tech' },
  { name: 'Canary Media', url: 'https://www.canarymedia.com/feed/', category: 'tech' },
  { name: 'PV Magazine', url: 'https://www.pv-magazine.com/feed/', category: 'tech' },
  { name: 'Simon Willison', url: 'https://simonwillison.net/atom/everything/', category: 'ai' },
  { name: 'Interconnects', url: 'https://www.interconnects.ai/feed', category: 'ai' },
  { name: 'Crunchbase News', url: 'https://news.crunchbase.com/feed/', category: 'business' },
  { name: 'SpaceNews', url: 'https://spacenews.com/feed/', category: 'business' },
  { name: 'PYMNTS', url: 'https://www.pymnts.com/feed/', category: 'business' },
  { name: 'Inc.', url: 'https://www.inc.com/rss', category: 'business' },
  { name: 'The Beacon (KC)', url: 'https://thebeaconnews.org/feed/', category: 'local' },
  { name: 'KC Digital Drive', url: 'https://www.kcdigitaldrive.org/feed/', category: 'local' },
  { name: 'Wichita Beacon', url: 'https://wichitabeacon.org/feed/', category: 'state' },
  { name: 'South Dakota Searchlight', url: 'https://southdakotasearchlight.com/feed/', category: 'regional' },
  { name: 'North Dakota Monitor', url: 'https://northdakotamonitor.com/feed/', category: 'regional' },
  { name: 'MinnPost', url: 'https://minnpost.com/feed', category: 'regional' },
  { name: 'Sahan Journal', url: 'https://sahanjournal.com/feed', category: 'regional' },
  { name: 'Flatwater Free Press', url: 'https://flatwaterfreepress.org/feed/', category: 'regional' },
  { name: 'Wisconsin Watch', url: 'https://wisconsinwatch.org/feed/', category: 'regional' },
  { name: 'Great Lakes Echo', url: 'https://greatlakesecho.org/feed/', category: 'regional' },
  { name: 'Oklahoma Watch', url: 'https://oklahomawatch.org/feed/', category: 'regional' },
  // Source expansion pass 2, Nov 28, 2026 (no-repeats pool deficit:
  // harvest more, never recycle). 78 feeds verified live with the
  // station's own parser (HTTP 200, current items, usable title/link/
  // date, English-dominant) and documented in
  // data/source-expansion-2026-11-28.json. The big unlock was the
  // public-radio /news.rss pattern (the KCUR pattern) for Missouri,
  // Kansas, and regional NPR stations that 404 on /rss.xml, plus the
  // Nexstar and Hearst TV wires for the state and regional rings.
  // Six adds were measured on the Saturday of Thanksgiving week with
  // newest items 4 to 5 days old (Route Fifty, ChinaTalk, Missouri
  // Times, Missouri S&T News, Berkeley News, Iowa State News):
  // weekday and university publishers dark over the holiday, flagged
  // in the expansion file and watched on the health endpoint like
  // the Nov 19 flagged adds. No new Kansas City metro feed verified:
  // every remaining metro outlet probed has no working public RSS,
  // the same result as both Nov 19 passes.
  { name: 'KSN Wichita', url: 'https://www.ksn.com/feed/', category: 'state' },
  { name: 'Four States Homepage', url: 'https://www.fourstateshomepage.com/feed/', category: 'state' },
  { name: 'KSNT Topeka', url: 'https://www.ksnt.com/feed/', category: 'state' },
  { name: 'The Lawrence Times', url: 'https://lawrencekstimes.com/feed/', category: 'state' },
  { name: 'St. Louis Magazine', url: 'https://www.stlmag.com/feed/', category: 'state' },
  { name: 'OzarksFirst', url: 'https://www.ozarksfirst.com/feed/', category: 'state' },
  { name: 'KSMU Springfield', url: 'https://www.ksmu.org/news.rss', category: 'state' },
  { name: 'St. Louis Public Radio', url: 'https://www.stlpr.org/news.rss', category: 'state' },
  { name: 'Sunflower State Journal', url: 'https://sunflowerstatejournal.com/feed/', category: 'state' },
  { name: 'KMUW Wichita', url: 'https://www.kmuw.org/news.rss', category: 'state' },
  { name: 'Missouri Times', url: 'https://themissouritimes.com/feed/', category: 'state' },
  { name: 'THV11 Little Rock', url: 'https://www.thv11.com/feeds/syndication/rss/news', category: 'regional' },
  { name: 'KETV Omaha', url: 'https://www.ketv.com/topstories-rss', category: 'regional' },
  { name: 'KOCO Oklahoma City', url: 'https://www.koco.com/topstories-rss', category: 'regional' },
  { name: 'KCCI Des Moines', url: 'https://www.kcci.com/topstories-rss', category: 'regional' },
  { name: 'KMTV Omaha', url: 'https://www.3newsnow.com/news.rss', category: 'regional' },
  { name: 'KJRH Tulsa', url: 'https://www.kjrh.com/news.rss', category: 'regional' },
  { name: 'KOSU Oklahoma', url: 'https://www.kosu.org/news.rss', category: 'regional' },
  { name: 'KARK Little Rock', url: 'https://www.kark.com/feed/', category: 'regional' },
  { name: 'WHO 13 Des Moines', url: 'https://who13.com/feed/', category: 'regional' },
  { name: 'KNWA Northwest Arkansas', url: 'https://www.nwahomepage.com/feed/', category: 'regional' },
  { name: 'KFOR Oklahoma City', url: 'https://kfor.com/feed/', category: 'regional' },
  { name: 'Michigan Public', url: 'https://www.michiganpublic.org/news.rss', category: 'regional' },
  { name: 'Arkansas Times', url: 'https://arktimes.com/feed/', category: 'regional' },
  { name: 'Wisconsin Public Radio', url: 'https://www.wpr.org/rss', category: 'regional' },
  { name: 'Talk Business & Politics', url: 'https://talkbusiness.net/feed/', category: 'regional' },
  { name: 'Iowa Public Radio', url: 'https://www.iowapublicradio.org/news.rss', category: 'regional' },
  { name: 'NonDoc', url: 'https://nondoc.com/feed/', category: 'regional' },
  // Repaired Dec 2, 2026: the www host now redirects to the bare
  // domain; pointing the roster at the canonical URL removes the
  // redirect hop that was failing. Verified: HTTP 200, 15 items.
  { name: 'Oklahoma City Free Press', url: 'https://freepressokc.com/feed/', category: 'regional' },
  { name: 'Popular Science', url: 'https://www.popsci.com/feed/', category: 'science' },
  { name: 'The Conversation US', url: 'https://theconversation.com/us/articles.atom', category: 'science' },
  { name: 'Astronomy Magazine', url: 'https://www.astronomy.com/feed/', category: 'science' },
  { name: 'New Scientist', url: 'https://www.newscientist.com/feed/home/', category: 'science' },
  { name: 'KFF Health News', url: 'https://kffhealthnews.org/feed/', category: 'science' },
  { name: 'Nebraska Today', url: 'https://news.unl.edu/feed/', category: 'science' },
  { name: 'Missouri S&T News', url: 'https://news.mst.edu/feed/', category: 'science' },
  { name: 'Berkeley News', url: 'https://news.berkeley.edu/feed/', category: 'science' },
  { name: 'Harvard Gazette', url: 'https://news.harvard.edu/gazette/feed/', category: 'science' },
  { name: 'NOAA News', url: 'https://www.noaa.gov/news/rss.xml', category: 'science' },
  { name: 'Iowa State News', url: 'https://www.news.iastate.edu/rss.xml', category: 'science' },
  { name: 'Techmeme', url: 'https://www.techmeme.com/feed.xml', category: 'tech' },
  { name: 'CyberScoop', url: 'https://cyberscoop.com/feed/', category: 'tech' },
  { name: 'Breaking Defense', url: 'https://breakingdefense.com/feed/', category: 'tech' },
  { name: 'Defense News', url: 'https://www.defensenews.com/arc/outboundfeeds/rss/', category: 'tech' },
  { name: 'Nextgov', url: 'https://www.nextgov.com/rss/all/', category: 'tech' },
  { name: 'Route Fifty', url: 'https://www.route-fifty.com/rss/all/', category: 'tech' },
  { name: 'ZDNet', url: 'https://www.zdnet.com/news/rss.xml', category: 'tech' },
  { name: 'Computerworld', url: 'https://www.computerworld.com/feed/', category: 'tech' },
  { name: 'InfoWorld', url: 'https://www.infoworld.com/feed/', category: 'tech' },
  { name: 'FedScoop', url: 'https://fedscoop.com/feed/', category: 'tech' },
  { name: 'The Robot Report', url: 'https://www.therobotreport.com/feed/', category: 'tech' },
  { name: 'StateScoop', url: 'https://statescoop.com/feed/', category: 'tech' },
  { name: 'IEEE Spectrum', url: 'https://spectrum.ieee.org/feeds/feed.rss', category: 'tech' },
  { name: 'The Pragmatic Engineer', url: 'https://newsletter.pragmaticengineer.com/feed', category: 'tech' },
  { name: 'Chips and Cheese', url: 'https://chipsandcheese.com/feed/', category: 'tech' },
  { name: 'Latent Space', url: 'https://www.latent.space/feed', category: 'ai' },
  { name: 'ChinaTalk', url: 'https://www.chinatalk.media/feed', category: 'ai' },
  { name: 'Exponential View', url: 'https://www.exponentialview.co/feed', category: 'ai' },
  { name: 'Understanding AI', url: 'https://www.understandingai.org/feed', category: 'ai' },
  { name: 'GEN News', url: 'https://www.genengnews.com/feed/', category: 'business' },
  { name: 'Utility Dive', url: 'https://www.utilitydive.com/feeds/news/', category: 'business' },
  { name: 'Via Satellite', url: 'https://www.satellitetoday.com/feed/', category: 'business' },
  { name: 'National Hog Farmer', url: 'https://www.nationalhogfarmer.com/rss.xml', category: 'business' },
  { name: 'Feedstuffs', url: 'https://www.feedstuffs.com/rss.xml', category: 'business' },
  { name: 'Payload Space', url: 'https://payloadspace.com/feed/', category: 'business' },
  { name: 'Newcomer', url: 'https://www.newcomer.co/feed', category: 'business' },
  { name: 'Not Boring', url: 'https://www.notboring.co/feed', category: 'business' },
  { name: 'Semafor', url: 'https://www.semafor.com/rss.xml', category: 'national' },
  { name: 'Reason', url: 'https://reason.com/feed/', category: 'national' },
  { name: 'The Atlantic', url: 'https://www.theatlantic.com/feed/all/', category: 'national' },
  { name: 'The Free Press', url: 'https://www.thefp.com/feed', category: 'national' },
  { name: 'The Dispatch', url: 'https://thedispatch.com/feed/', category: 'national' },
  { name: 'ProPublica', url: 'https://www.propublica.org/feeds/propublica/main', category: 'national' },
  { name: 'Politico', url: 'https://rss.politico.com/politics-news.xml', category: 'national' },
  { name: 'Government Executive', url: 'https://www.govexec.com/rss/all/', category: 'national' },
  { name: 'Japan Times', url: 'https://www.japantimes.co.jp/feed/', category: 'global' },
  { name: 'RNZ News', url: 'https://www.rnz.co.nz/rss/news.xml', category: 'global' },
  { name: 'ABC News Australia', url: 'https://www.abc.net.au/news/feed/51120/rss.xml', category: 'global' },
  // Source expansion pass 3, Nov 28, 2026 (David's authorization to
  // expand sources to keep the parameters and keep the news rolling
  // in). 88 feeds verified live with the station's own parser (HTTP
  // 200, current items, usable title/link/date, English-dominant)
  // and documented in data/source-expansion-pass3-2026-11-28.json.
  // The pass found two real Kansas City metro wires the earlier
  // passes missed (Courier-Tribune in Liberty, The Examiner in
  // Independence), the Tegna syndication pattern (KSDK in St. Louis,
  // KARE 11 in Minneapolis), more public-radio /news.rss stations
  // across Missouri, Kansas, and the Midwest, sixteen Industry Dive
  // trade wires (weekday publishers, measured on the Saturday of
  // Thanksgiving week, so their rates here are conservative), and a
  // run of Midwest nonprofit newsrooms, alt-weeklies, student
  // papers, and university research wires. Flagged adds, watched on
  // the health endpoint like the earlier passes: KUAF, WOSU, WKAR,
  // Iowa Starting Line, Purdue Newsroom, and Illinois News Bureau
  // (weekday/university publishers dark over the holiday, newest
  // items about 3 to 4 days old at measure), KRCU (thin at
  // 0.9/day but the only Cape Girardeau voice in the state ring),
  // Kansas State Collegian (sports-heavy sample on a rivalry
  // weekend), and QSR Magazine (posts in batches). No AI-desk add
  // verified this pass: the candidates were how-to class (KDnuggets,
  // Hugging Face Blog, Android Police went the same way in tech),
  // stale, or bot-walled; the rejects are documented in the
  // expansion file. No national adds, and one global add (Global
  // Voices, independent citizen media, not a mainstream wire).
  { name: 'Courier-Tribune', url: 'https://www.mycouriertribune.com/feed/', category: 'local' },
  { name: 'The Examiner', url: 'https://www.examiner.net/feed/', category: 'local' },
  { name: 'KSDK St. Louis', url: 'https://www.ksdk.com/feeds/syndication/rss/news', category: 'state' },
  { name: 'High Plains Public Radio', url: 'https://www.hppr.org/news.rss', category: 'state' },
  { name: 'KRCU Cape Girardeau', url: 'https://www.krcu.org/news.rss', category: 'state' },
  { name: 'The Maneater', url: 'https://themaneater.com/feed/', category: 'state' },
  { name: 'Kansas State Collegian', url: 'https://kstatecollegian.com/feed/', category: 'state' },
  { name: 'KARE 11 Minneapolis', url: 'https://www.kare11.com/feeds/syndication/rss/news', category: 'regional' },
  { name: 'WCPO Cincinnati', url: 'https://www.wcpo.com/news.rss', category: 'regional' },
  { name: 'WREG Memphis', url: 'https://wreg.com/feed/', category: 'regional' },
  { name: 'KCAU Sioux City', url: 'https://www.kcau9.com/feed/', category: 'regional' },
  { name: 'KELO Sioux Falls', url: 'https://www.keloland.com/feed/', category: 'regional' },
  { name: 'WISN Milwaukee', url: 'https://www.wisn.com/topstories-rss', category: 'regional' },
  { name: 'KUAF Fayetteville', url: 'https://www.kuaf.com/news.rss', category: 'regional' },
  { name: 'WGLT Bloomington', url: 'https://www.wglt.org/news.rss', category: 'regional' },
  { name: 'WNIJ Northern Illinois', url: 'https://www.wnij.org/news.rss', category: 'regional' },
  { name: 'WVIK Quad Cities', url: 'https://www.wvik.org/news.rss', category: 'regional' },
  { name: 'WOSU Columbus', url: 'https://www.wosu.org/news.rss', category: 'regional' },
  { name: 'WKAR East Lansing', url: 'https://www.wkar.org/news.rss', category: 'regional' },
  { name: 'Louisville Public Media', url: 'https://www.lpm.org/news.rss', category: 'regional' },
  { name: 'WDET Detroit', url: 'https://www.wdet.org/feed/', category: 'regional' },
  { name: 'WCMU Public Radio', url: 'https://www.wcmu.org/news.rss', category: 'regional' },
  { name: 'WVPE South Bend', url: 'https://www.wvpe.org/news.rss', category: 'regional' },
  { name: 'WYSO Yellow Springs', url: 'https://www.wyso.org/news.rss', category: 'regional' },
  { name: 'Kentucky Lantern', url: 'https://kentuckylantern.com/feed/', category: 'regional' },
  { name: 'Tennessee Lookout', url: 'https://tennesseelookout.com/feed/', category: 'regional' },
  { name: 'Iowa Starting Line', url: 'https://iowastartingline.com/feed/', category: 'regional' },
  { name: 'Urban Milwaukee', url: 'https://urbanmilwaukee.com/feed/', category: 'regional' },
  { name: 'Mirror Indy', url: 'https://mirrorindy.org/feed/', category: 'regional' },
  { name: 'Signal Cleveland', url: 'https://signalcleveland.org/feed/', category: 'regional' },
  { name: 'Chicago Reader', url: 'https://www.chicagoreader.com/feed/', category: 'regional' },
  { name: 'Daily Memphian', url: 'https://dailymemphian.com/feed/', category: 'regional' },
  { name: 'Memphis Flyer', url: 'https://www.memphisflyer.com/feed/', category: 'regional' },
  { name: 'Little Village', url: 'https://littlevillagemag.com/feed/', category: 'regional' },
  { name: 'Star Tribune', url: 'https://www.startribune.com/rss/', category: 'regional' },
  { name: 'Minnesota Daily', url: 'https://mndaily.com/feed/', category: 'regional' },
  { name: 'Badger Herald', url: 'https://badgerherald.com/feed/', category: 'regional' },
  { name: 'Illinois Times', url: 'https://www.illinoistimes.com/feed/', category: 'regional' },
  { name: 'Indiana Citizen', url: 'https://indianacitizen.org/feed/', category: 'regional' },
  { name: 'Cincinnati CityBeat', url: 'https://www.citybeat.com/feed/', category: 'regional' },
  { name: 'The Reader Omaha', url: 'https://thereader.com/feed/', category: 'regional' },
  { name: 'Corridor Business Journal', url: 'https://corridorbusiness.com/feed/', category: 'regional' },
  { name: 'Illinois News Bureau', url: 'https://news.illinois.edu/feed/', category: 'science' },
  { name: 'Ohio State News', url: 'https://news.osu.edu/feed/', category: 'science' },
  { name: 'Purdue Newsroom', url: 'https://www.purdue.edu/newsroom/feed/', category: 'science' },
  { name: 'UT Austin News', url: 'https://news.utexas.edu/feed/', category: 'science' },
  { name: 'Northeastern News', url: 'https://news.northeastern.edu/feed/', category: 'science' },
  { name: 'NASA Science', url: 'https://science.nasa.gov/feed/', category: 'science' },
  { name: 'Mongabay', url: 'https://news.mongabay.com/feed/', category: 'science' },
  { name: 'Earth.com', url: 'https://www.earth.com/feed/', category: 'science' },
  { name: 'ScienceBlog', url: 'https://scienceblog.com/feed/', category: 'science' },
  { name: 'Big Think', url: 'https://bigthink.com/feed/', category: 'science' },
  { name: 'CIO Dive', url: 'https://www.ciodive.com/feeds/news/', category: 'tech' },
  { name: 'Cybersecurity Dive', url: 'https://www.cybersecuritydive.com/feeds/news/', category: 'tech' },
  { name: 'Smart Cities Dive', url: 'https://www.smartcitiesdive.com/feeds/news/', category: 'tech' },
  { name: '9to5Mac', url: 'https://9to5mac.com/feed/', category: 'tech' },
  { name: 'MacRumors', url: 'https://feeds.macrumors.com/MacRumors-All', category: 'tech' },
  { name: '9to5Google', url: 'https://9to5google.com/feed/', category: 'tech' },
  { name: 'AppleInsider', url: 'https://appleinsider.com/rss/news/', category: 'tech' },
  { name: "Tom's Hardware", url: 'https://www.tomshardware.com/feeds/all', category: 'tech' },
  { name: 'The Next Web', url: 'https://thenextweb.com/feed', category: 'tech' },
  { name: 'Interesting Engineering', url: 'https://interestingengineering.com/feed', category: 'tech' },
  { name: 'Defense One', url: 'https://www.defenseone.com/rss/all/', category: 'tech' },
  { name: 'Federal News Network', url: 'https://federalnewsnetwork.com/feed/', category: 'tech' },
  { name: 'The War Zone', url: 'https://www.twz.com/feed', category: 'tech' },
  { name: 'The Drive', url: 'https://www.thedrive.com/feed', category: 'tech' },
  { name: 'Jalopnik', url: 'https://jalopnik.com/rss', category: 'tech' },
  { name: 'Light Reading', url: 'https://www.lightreading.com/rss.xml', category: 'tech' },
  { name: 'NPR Technology', url: 'https://feeds.npr.org/1019/rss.xml', category: 'tech' },
  { name: 'InsideEVs', url: 'https://insideevs.com/rss/news/all/', category: 'tech' },
  { name: 'C4ISRNET', url: 'https://www.c4isrnet.com/arc/outboundfeeds/rss/', category: 'tech' },
  { name: 'Air & Space Forces Magazine', url: 'https://www.airandspaceforces.com/feed/', category: 'tech' },
  { name: 'Supply Chain Dive', url: 'https://www.supplychaindive.com/feeds/news/', category: 'business' },
  { name: 'Manufacturing Dive', url: 'https://www.manufacturingdive.com/feeds/news/', category: 'business' },
  { name: 'Healthcare Dive', url: 'https://www.healthcaredive.com/feeds/news/', category: 'business' },
  { name: 'Retail Dive', url: 'https://www.retaildive.com/feeds/news/', category: 'business' },
  { name: 'Food Dive', url: 'https://www.fooddive.com/feeds/news/', category: 'business' },
  { name: 'Construction Dive', url: 'https://www.constructiondive.com/feeds/news/', category: 'business' },
  { name: 'Higher Ed Dive', url: 'https://www.highereddive.com/feeds/news/', category: 'business' },
  { name: 'Banking Dive', url: 'https://www.bankingdive.com/feeds/news/', category: 'business' },
  { name: 'Payments Dive', url: 'https://www.paymentsdive.com/feeds/news/', category: 'business' },
  { name: 'Transport Dive', url: 'https://www.transportdive.com/feeds/news/', category: 'business' },
  { name: 'HR Dive', url: 'https://www.hrdive.com/feeds/news/', category: 'business' },
  { name: 'Restaurant Dive', url: 'https://www.restaurantdive.com/feeds/news/', category: 'business' },
  { name: 'Grocery Dive', url: 'https://www.grocerydive.com/feeds/news/', category: 'business' },
  { name: 'QSR Magazine', url: 'https://www.qsrmagazine.com/feed', category: 'business' },
  { name: 'AgFunder News', url: 'https://agfundernews.com/feed/', category: 'business' },
  { name: 'Global Voices', url: 'https://globalvoices.org/feed/', category: 'global' },
];

export const CATEGORIES = [
  'local',
  'state',
  'regional',
  'ai',
  'tech',
  'business',
  'science',
  'national',
  'global',
  'newsletter',
  'music',
];

// ---------------------------------------------------------------------------
// Removed Nov 23, 2026 (David's ruling): how-to / tutorial class sources
// are not news wires and do not belong on the station.
//   - dev.to (https://dev.to/feed): open developer blogging platform,
//     dominated by tutorials and how-to guides. Named by David.
//   - Stack Overflow Blog (https://stackoverflow.blog/feed/): the
//     developer Q&A community's blog; its feed leans heavily on
//     how-to guides and learn-to-code tutorials, the same class.
// The rest of the roster was audited for the same class and kept:
// InfoQ, Changelog, Lobsters, and Hacker News are news/analysis and
// link aggregation, not tutorial sites; GitHub Blog and Cloudflare
// Blog are vendor engineering news; Hackaday is project news, not
// coding tutorials. Items these two removed feeds contributed in the
// past stay in the played store (append-only history is not rewritten).
//
// Attempted but dropped during verification (Nov 19, 2026 expansion):
//   - Kansas City Business Journal: RSS endpoint returns 403 (bot wall).
//   - AP News: no public RSS feed; apnews.com/rss returns 403.
//   - KC Star (kansascity.com /news/ and /news/local/ ?output=1): requests
//     time out; no working public RSS.
//   - Shawnee Mission Post: feed fetch fails (connection error, retried).
//   - Northeast News KC: /feed/ and /rss/ both 404.
//   - Kansas City Beacon: feed fetch fails (connection error).
//   - KCUR politics feed (kcur.org/politics.rss): 404; KCUR's main news
//     feed (above) already carries its statehouse coverage.
//   - St. Louis Post-Dispatch (stltoday.com/rss): 200 but 0 items parsed.
//   - St. Louis Public Radio (stlpr.org/rss.xml): 404.
//   - USA Today top stories RSS: requests time out.
//   - Washington Post National: parsed with current items in an isolated
//     probe, but consistently exceeds the station's 9s fetch timeout in
//     situ (two consecutive refreshes), so it is not a reliable wire.
//   - WSJ via Dow Jones (feeds.a.dj.com/rss/RSSWSJD.xml): parses, but the
//     newest item is ~22 months old; a frozen snapshot, not a live wire.
//   - Anthropic: no RSS (anthropic.com/rss.xml is 404).
//   - Meta AI blog: ai.meta.com/blog/rss/ returns HTTP 400; no feed.
//   - VentureBeat AI: HTTP 429 (rate/bot wall).
//   - AI News (artificialintelligence-news.com/feed/): 0 items parsed.
//   - Hugging Face blog: parses, but carries no usable summaries and is
//     dominated by community model-upload posts, not editorial coverage.
//   - Google Research blog: parses, but only ~4% of items carry a summary
//     and the cadence is sparse; DeepMind + Google AI blogs cover Google.
//   - arXiv cs.AI: parses, but it is a daily firehose of academic paper
//     abstracts (360+ items/day) that would flood the AI pool and crowd
//     out industry coverage. Not headline radio.
//   - Reuters top news (feeds.reuters.com): connection fails; Reuters
//     discontinued its public RSS years ago.
// Second expansion pass (Nov 19, 2026, evening; local-first, regional in
// the expanded tier). Added above: KSHB 41, KMBC 9, KCTV5, FOX 4 KC,
// Kansas City Defender, KC Studio, Martin City Telegraph, Downtown KC,
// Dos Mundos, Kansas City Chiefs, Kansas City Royals, Arrowhead Pride,
// Royals Review, KC Soccer Journal (local); KY3 Springfield, Rock M
// Nation, Rock Chalk Talk (state); Wisconsin Examiner, Ohio Capital
// Journal, Michigan Advance, Bridge Michigan, Block Club Chicago
// (regional). Probed and NOT added, with reasons:
//   - The Kansas City Beacon (kansascitybeacon.org, www and bare):
//     connection fails from this network, repeatedly (same as the
//     first pass). Shawnee Mission Post, Thinking Bigger, Lee's Summit
//     Tribune, and the Independence Examiner fail the same way:
//     connection errors or stalls past the fetch timeout, every try.
//   - CityScene KC: the domain now redirects to Flatland KC's homepage
//     (the two merged); its coverage already arrives via Flatland KC.
//   - Ingram's Magazine: /feed/ returns 403. Riverfront Times: 403.
//   - Northeast News KC and KC Hispanic News: /feed/ 404 on bare and
//     www hosts; no public RSS found.
//   - Visit KC: /rss parses with current dates, but it is a
//     destination-marketing blog (evergreen seasonal listicles), not a
//     news wire. Not added on editorial grounds.
//   - KC Current and Sporting KC official sites: 404 on /rss, /rss.xml,
//     and /feed/ patterns; neither club exposes a public RSS feed.
//     KC Soccer Journal (added) covers both clubs.
//   - Chiefs Wire (USA Today): /feed/ 404. The Blue Testament:
//     connection fails; its writers now publish as KC Soccer Journal.
//   - KSHB /rss.xml and /rss: 404 (the working path is /news.rss).
//     KMBC /rss: returns an HTML page, 0 items (working path is
//     /topstories-rss). KCTV5 /rss/: 404 (working path is the Arc
//     outbound feed above).
//   - St. Louis Public Radio: 404 on stlpr.org/rss.xml (first pass),
//     stlpublicradio.org/rss.xml, /feeds, and the news. subdomain.
//     No working public RSS found.
//   - Columbia Missourian and St. Louis Post-Dispatch (TownNews BLOX):
//     /rss/ 404 or HTML shell, ?output=rss returns the HTML site or a
//     429, on every pattern tried. No parseable feed.
//   - Springfield News-Leader, Columbia Daily Tribune, Topeka
//     Capital-Journal (Gannett): 404 on /rss and /feed/; Gannett
//     exposes no public RSS for these papers.
//   - KSMU, KBIA, Kansas Public Radio: 404 on /rss.xml and /feed;
//     no working public RSS found.
//   - Missouri Business Alert: /feed/ 404 on www and bare hosts.
//   - Wichita Eagle (kansas.com, McClatchy ?output=1): exceeds even a
//     12s probe timeout, same failure class as the KC Star.
//   - Joplin Globe: /rss/ 404, /feed/ 429. Southeast Missourian: 404
//     on both patterns. Omaha World-Herald ?output=rss: 429.
//     Harvest Public Media: 404 on /feed/ and /rss.xml. WBEZ: 404.
//   - Kansas City Defender (added, flagged): a real feed and a real
//     KC newsroom, but a slow cadence: its 10 items span Sep 23 to
//     Nov 10, 2026. Downtown KC (added, flagged): 6 items, newest
//     3.6 days old at verification. Both are watched on the health
//     endpoint like every other source.
// Verified live but held back for scope: South Dakota Searchlight and
// North Dakota Monitor parse with current items (re-verified Nov 19
// evening), but they are the far edge of the Midwest ring and their
// wires lean heavily on the same States Newsroom national copy the
// other state wires already carry; Wisconsin Examiner, Ohio Capital
// Journal, and Bridge Michigan were promoted out of this held-back
// list in the evening pass, once regional joined the expanded tier.
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Assistant-generated JSON feeds.
//
// Two sources do not exist as public RSS: David's newsletter inbox and his
// KC show watches. Both are prepared OUTSIDE Vercel by the assistant and
// published as small JSON documents; the station fetches them exactly like
// RSS feeds (same cache, same forgiving failure handling: unreachable or
// empty means zero items, never an error).
//
// Contracts are documented in README.md ("Newsletter pipeline" and
// "Music feed"). The defaults point at the copies in this repo's data/
// folder on GitHub; override with env vars to point anywhere else.
// ---------------------------------------------------------------------------

export const NEWSLETTER_FEED = {
  name: 'Newsletters',
  category: 'newsletter',
  url:
    process.env.NEWSLETTER_FEED_URL ||
    'https://raw.githubusercontent.com/o15david/kc-tech-radio/main/data/newsletter-feed.json',
};

export const MUSIC_FEED = {
  name: 'KC Music Feed',
  category: 'music',
  url:
    process.env.MUSIC_FEED_URL ||
    'https://raw.githubusercontent.com/o15david/kc-tech-radio/main/data/music-feed.json',
};

// Performances feed (David, Nov 24, 2026): theatre and comedy listings
// harvested from the KC Performances Space, aired as The Marquee
// rundown, analogous to the music feed. David's rule for this feed is
// stricter than music: a listing without verified dates never enters
// the pool at all (see the performance branch of fetchJsonFeed in
// lib/ingest.js), and the queue builder drops anything past its run.
export const PERFORMANCE_FEED = {
  name: 'KC Performances Feed',
  category: 'performance',
  url:
    process.env.PERFORMANCE_FEED_URL ||
    'https://raw.githubusercontent.com/o15david/kc-tech-radio/main/data/performances-feed.json',
};

// Social callers are NOT a story feed: their items are reactions keyed
// to stories already in the pool, so they do not join JSON_FEEDS (which
// ingestion turns into pool items). lib/social.js fetches and validates
// this feed separately; lib/format.js splices the callers into the
// queue after their stories.
export const SOCIAL_FEED = {
  name: 'Social Callers',
  url:
    process.env.SOCIAL_FEED_URL ||
    'https://raw.githubusercontent.com/o15david/kc-tech-radio/main/data/social-feed.json',
};

export const JSON_FEEDS = [NEWSLETTER_FEED, MUSIC_FEED, PERFORMANCE_FEED, SOCIAL_FEED];


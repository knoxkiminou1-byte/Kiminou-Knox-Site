import fs from "node:fs";
import path from "node:path";

const repoRoot = process.cwd();
const authorProfilePath = path.join(repoRoot, "artifacts", "kiminou", "src", "content", "author-profile.json");
const authorProfile = JSON.parse(fs.readFileSync(authorProfilePath, "utf8"));
const canonicalBookTitles = authorProfile.canonicalBooks.map(({ title }) => title);

const publications = (authorProfile.publications || []).filter(pub => !/accepted|forthcoming/i.test(pub.type || ""));

function publicationWork(pub) {
  return {
    "@type": pub.type === "Poem" ? "Poem" : "CreativeWork",
    name: pub.title,
    author: { "@id": `${SITE_URL}/#person` },
    datePublished: pub.date,
    publisher: { "@type": "Organization", name: pub.publisher || pub.venue },
    ...(pub.url ? { url: pub.url } : {}),
  };
}

const SITE_URL = "https://www.kiminouknox.com";
const SITE_NAME = "Kiminou Knox";
const SITE_DESCRIPTION = authorProfile.searchDescription;
// Owner-approved headshot letterboxed to 1200x630 (scripts/generate-photo-variants.mjs).
const SITE_IMAGE = `${SITE_URL}/photos/kiminou-knox/social/kiminou-knox-official-author-headshot-2026-1200x630.jpg`;
// Same asset, relative. On-page <img> fallbacks must not hardcode the
// production origin: it costs a cross-origin fetch for a file we already
// serve, and it breaks on preview deployments.
const SITE_IMAGE_PATH = "/og-image.png";
const MEDIUM_FEED_URL = "https://medium.com/feed/@knoxkiminou1";

const publicationsItemList = {
  "@type": "ItemList",
  name: "Published and featured work by Kiminou Knox",
  itemListElement: publications.map((pub, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: publicationWork(pub),
  })),
};

const publicationFeatures = publications
  .filter((pub) => pub.type === "Author Spotlight" || pub.type === "Press Release")
  .map((pub) => ({
    "@type": pub.type === "Press Release" ? "Article" : "WebPage",
    name: pub.title,
    url: pub.url,
    datePublished: pub.date,
    publisher: { "@type": "Organization", name: pub.venue },
    about: { "@id": `${SITE_URL}/#person` },
  }));

const pulseMembership = publications.find((pub) => pub.type === "Membership");

const siteRoot = path.join(repoRoot, "artifacts", "kiminou");
const publicRoot = path.join(siteRoot, "public");
const booksPath = path.join(publicRoot, "books.json");
const blogDataPath = path.join(siteRoot, "src", "content", "blogData.json");
const kiminouImagesPath = path.join(siteRoot, "src", "content", "kiminouImages.json");

const sitemapPath = path.join(publicRoot, "sitemap.xml");
const imageSitemapPath = path.join(publicRoot, "image-sitemap.xml");
const rssPath = path.join(publicRoot, "rss.xml");
const atomPath = path.join(publicRoot, "feed.xml");
const mediumCachePath = path.join(publicRoot, "medium-posts.json");
const entityProfilePath = path.join(publicRoot, "kiminou-knox-search-profile.json");
const routeManifestPath = path.join(publicRoot, "seo-routes.json");
const robotsPath = path.join(publicRoot, "robots.txt");
const podcastCachePath = path.join(publicRoot, "podcast-episodes.json");
const PODCAST_FEED_URL = "https://api.riverside.fm/hosting/Qs2CJYe0.rss";
// Operation Clean Slate: only the ten protected episodes may ever be published from the feed or the cache.
const PROTECTED_PODCAST_GUIDS = new Set([
  "31a12d90-98af-4705-bbae-b77989bc5728",
  "dc166440-c781-4628-a776-a3e373c84674",
  "b1c9714e-97fe-4bf8-96da-27358bc8dd57",
  "a12619d5-7765-43c8-a070-2232319a2380",
  "dd23bf4e-8df5-48a4-bfe4-f7e23fd242ae",
  "65c06a17-70ac-4595-b1e6-d0dacdbb78e7",
  "3093aad7-0856-4869-886f-00696d71afea",
  "1e55a57b-8213-4418-887f-13f23a1faba6",
  "def5e6e2-91e2-47c0-814c-642fb9284542",
  "542d77af-3a78-4fa2-a766-7a16cc841f66",
]);
const onlyProtectedEpisodes = (episodes) => episodes.filter((episode) => PROTECTED_PODCAST_GUIDS.has(episode.guid));
const PODCAST_DESCRIPTION =
  "KimYaps is where I explore literature, psychology, philosophy and faith.";
const PODCAST_LISTEN_LINKS = [
  "https://podcasts.apple.com/us/podcast/kimyaps/id1850364308",
  "https://open.spotify.com/show/4TB8QKI52yaGIFDOCCkrYg",
  "https://music.amazon.com/podcasts/3db7d37c-3071-4eba-9fea-cadc50f5c543/kimyaps",
  "https://www.youtube.com/@KiminouKnoxOfficial",
];

const now = new Date();
const today = now.toISOString().slice(0, 10);
const books = JSON.parse(fs.readFileSync(booksPath, "utf8"));
const blogData = JSON.parse(fs.readFileSync(blogDataPath, "utf8"));
const kiminouImageData = JSON.parse(fs.readFileSync(kiminouImagesPath, "utf8"));
const KIMINOU_IMAGE_ITEMS = kiminouImageData.images.map((image) => ({
  ...image,
  loc: image.src,
}));
const KIMINOU_PHOTOS = Object.fromEntries(KIMINOU_IMAGE_ITEMS.map((image) => [image.id, image]));
const KIMINOU_PERSON_IMAGE = `${SITE_URL}${KIMINOU_PHOTOS.officialHeadshot.loc}`;
const KIMINOU_PHOTOS_BY_LOC = new Map(KIMINOU_IMAGE_ITEMS.map((image) => [image.loc, image]));

// Keep in sync with socialCardPath in scripts/generate-photo-variants.mjs.
function socialCardPath(src) {
  return src.replace(/\/([^/]+)\.jpg$/, "/social/$1-1200x630.jpg");
}

// Drawn by scripts/generate-social-cards.mjs and committed.
const cardPath = (loc) => `/cards/${loc.slice(1).replaceAll("/", "-")}.jpg`;

const externalProfiles = [
  "https://medium.com/@knoxkiminou1",
  "https://www.goodreads.com/author/show/55621683.Kiminou_Knox",
  "https://www.amazon.com/author/kiminou",
  "https://www.pyrrhicpress.org/author-spotlight/3446146_kiminou-knox",
  "https://podcasts.apple.com/us/podcast/kimyaps/id1850364308",
  "https://open.spotify.com/show/4TB8QKI52yaGIFDOCCkrYg",
  "https://music.amazon.com/podcasts/3db7d37c-3071-4eba-9fea-cadc50f5c543/kimyaps",
  "https://www.linkedin.com/in/kiminou-knox-50691a394/",
  "https://x.com/KnoxKiminou",
  "https://www.youtube.com/@KiminouKnoxOfficial",
  "https://www.tiktok.com/@kiminou.knox",
  "https://about.me/kiminou",
  "https://www.maxpreps.com/ca/concord/ygnacio-valley-wolves/athletes/kiminou-knox/?careerid=3flsq42m4bpcc",
  "https://www.ncsasports.org/mens-basketball-recruiting/california/concord/ygnacio-valley-high-school/kiminou-knox",
  "https://prephoops.com/player/kiminou-knox/",
];

const discoveredMediumPosts = [
  {
    title: "It\u2019s Always the Same Writing in a Different Font",
    link: "https://medium.com/@knoxkiminou1/i-look-at-history-and-see-the-pattern-in-the-ink-i-watch-the-way-they-manufacture-how-the-people-bf880a960919",
    guid: "https://medium.com/p/bf880a960919",
    pubDate: "Sun, 11 Jan 2026 00:00:00 GMT",
    updatedAt: "2026-01-11T00:00:00.000Z",
    author: SITE_NAME,
    categories: ["history", "poetry", "poems-on-medium", "kiminou-knox"],
    thumbnail: SITE_IMAGE_PATH,
    excerpt:
      "A political and spiritual poem tracing systems of control through history, media, religion, algorithms, housing, and private prisons.",
    source: "public-search",
  },
  {
    title: "Why I Yearn for Love",
    link: "https://medium.com/@knoxkiminou1/why-i-yearn-for-love-efaf7c2129fa",
    guid: "https://medium.com/p/efaf7c2129fa",
    pubDate: "Fri, 09 Jan 2026 00:00:00 GMT",
    updatedAt: "2026-01-09T00:00:00.000Z",
    author: SITE_NAME,
    categories: ["love", "poetry", "poetry-on-medium", "kiminou-knox"],
    thumbnail: SITE_IMAGE_PATH,
    excerpt:
      "A poem about longing for love, fearing real intimacy, and wanting something honest enough to change a life.",
    source: "public-search",
  },
];

// Owner-confirmed (2026-10-20): Kiminou Knox holds the rights to the photos under /photos/.
// Google reads these fields for image license metadata. /media states the reuse terms.
function photoRights(url) {
  if (!String(url).includes("/photos/")) return {};
  return {
    creator: { "@id": `${SITE_URL}/#person` },
    creditText: SITE_NAME,
    copyrightNotice: `© ${SITE_NAME}`,
    license: `${SITE_URL}/media`,
    acquireLicensePage: `${SITE_URL}/contact`,
  };
}

function absoluteUrl(route) {
  return new URL(route, SITE_URL).toString();
}

function xmlEscape(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function decodeEntities(value) {
  return String(value ?? "")
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCharCode(Number.parseInt(code, 16)))
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">")
    .replaceAll("&quot;", '"')
    .replaceAll("&apos;", "'")
    .replaceAll("&nbsp;", " ");
}

function stripHtml(value) {
  return decodeEntities(String(value ?? "").replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function excerpt(value, length = 220) {
  const text = stripHtml(value);
  return text.length > length ? `${text.slice(0, length - 3).trim()}...` : text;
}

function compactText(value, length = 360) {
  const text = stripHtml(Array.isArray(value) ? value.join(" ") : value);
  return text.length > length ? `${text.slice(0, length - 1).replace(/[,;:]?\s+\S*$/, "")}…` : text;
}

function dateOnly(value, fallback = today) {
  if (!value) return fallback;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed.toISOString().slice(0, 10);
}

function tagValue(xml, tagName) {
  const match = xml.match(new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "i"));
  if (!match) return "";
  const raw = match[1].trim();
  const cdata = raw.match(/^<!\[CDATA\[([\s\S]*)\]\]>$/);
  return decodeEntities(cdata ? cdata[1] : raw);
}

function tagValues(xml, tagName) {
  return [...xml.matchAll(new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "gi"))].map(
    (match) => {
      const raw = match[1].trim();
      const cdata = raw.match(/^<!\[CDATA\[([\s\S]*)\]\]>$/);
      return decodeEntities(cdata ? cdata[1] : raw);
    },
  );
}

function firstContentImage(html) {
  for (const match of html.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi)) {
    const src = decodeEntities(match[1]);
    if (!src.includes("medium.com/_/stat")) return src;
  }
  return "";
}

function parseMediumFeed(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)]
    .map((match) => {
      const itemXml = match[1];
      const content = tagValue(itemXml, "content:encoded");
      return {
        title: tagValue(itemXml, "title"),
        link: tagValue(itemXml, "link").replace(/\?source=.*$/, ""),
        guid: tagValue(itemXml, "guid"),
        pubDate: tagValue(itemXml, "pubDate"),
        updatedAt: tagValue(itemXml, "atom:updated"),
        author: tagValue(itemXml, "dc:creator") || SITE_NAME,
        categories: tagValues(itemXml, "category"),
        thumbnail: firstContentImage(content) || SITE_IMAGE_PATH,
        excerpt: excerpt(content),
      };
    })
    .filter((item) => item.title && item.link);
}

// Thumbnails render as on-page <img> tags, so any that point back at our own
// origin become a needless cross-origin request (and break on preview URLs).
// Rewrite them to a path — this also heals entries already baked into the
// committed cache from earlier runs.
function relativizeOwnOrigin(url) {
  if (typeof url !== "string") return SITE_IMAGE_PATH;
  try {
    const parsed = new URL(url, SITE_URL);
    return parsed.origin === new URL(SITE_URL).origin ? `${parsed.pathname}${parsed.search}` : url;
  } catch {
    return url;
  }
}

function mergeMediumPosts(items) {
  const byLink = new Map();
  for (const item of [...items, ...discoveredMediumPosts]) {
    byLink.set(item.link, { ...item, thumbnail: relativizeOwnOrigin(item.thumbnail) });
  }

  return [...byLink.values()].sort(
    (a, b) => new Date(b.pubDate || b.updatedAt || 0).getTime() - new Date(a.pubDate || a.updatedAt || 0).getTime(),
  );
}

function readMediumCache() {
  if (!fs.existsSync(mediumCachePath)) {
    return [];
  }

  try {
    const cached = JSON.parse(fs.readFileSync(mediumCachePath, "utf8"));
    return Array.isArray(cached.items) ? cached.items : [];
  } catch {
    return [];
  }
}

async function fetchMediumPosts() {
  if (process.env.MEDIUM_RSS_PATH && fs.existsSync(process.env.MEDIUM_RSS_PATH)) {
    const xml = fs.readFileSync(process.env.MEDIUM_RSS_PATH, "utf8");
    const items = parseMediumFeed(xml);
    if (items.length > 0) return mergeMediumPosts(items);
  }

  try {
    const response = await fetch(MEDIUM_FEED_URL, {
      headers: {
        "user-agent": "KiminouKnoxSEOGenerator/1.0 (+https://www.kiminouknox.com)",
      },
    });

    if (!response.ok) {
      throw new Error(`Medium RSS returned ${response.status}`);
    }

    const xml = await response.text();
    const items = parseMediumFeed(xml);
    if (items.length === 0) {
      throw new Error("Medium RSS returned no items");
    }

    return mergeMediumPosts(items);
  } catch (error) {
    const cached = readMediumCache();
    if (cached.length > 0) return mergeMediumPosts(cached);
    console.warn(`[seo] Medium RSS unavailable: ${error.message}`);
    return mergeMediumPosts([]);
  }
}

function tagAttr(xml, tagName, attr) {
  const tag = xml.match(new RegExp(`<${tagName}\\s[^>]*>`, "i"));
  const value = tag?.[0].match(new RegExp(`\\s${attr}=["']([^"']*)["']`, "i"));
  return value ? decodeEntities(value[1]) : "";
}

// "00:41:43" or "2503" (seconds) -> "PT41M43S"
function isoDuration(value) {
  const parts = String(value || "").split(":").map(Number);
  if (!parts.length || parts.some(Number.isNaN)) return "";
  const seconds = parts.reduce((total, part) => total * 60 + part, 0);
  if (!seconds) return "";
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const sec = seconds % 60;
  return `PT${h ? `${h}H` : ""}${m ? `${m}M` : ""}${sec ? `${sec}S` : ""}`;
}

function parsePodcastFeed(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)]
    .map((match) => {
      const itemXml = match[1];
      return {
        title: tagValue(itemXml, "title"),
        guid: tagValue(itemXml, "guid"),
        link: tagValue(itemXml, "link"),
        datePublished: dateOnly(tagValue(itemXml, "pubDate"), ""),
        duration: isoDuration(tagValue(itemXml, "itunes:duration")),
        description: excerpt(tagValue(itemXml, "description") || tagValue(itemXml, "itunes:summary"), 420),
        audioUrl: tagAttr(itemXml, "enclosure", "url"),
        audioType: tagAttr(itemXml, "enclosure", "type") || "audio/mpeg",
        // Only transcripts the host actually publishes in the feed; nothing is generated here.
        transcriptUrl: tagAttr(itemXml, "podcast:transcript", "url"),
        transcriptType: tagAttr(itemXml, "podcast:transcript", "type"),
      };
    })
    .filter((episode) => episode.title && episode.audioUrl)
    .sort((a, b) => (b.datePublished || "").localeCompare(a.datePublished || ""));
}

function readPodcastCache() {
  try {
    const cached = JSON.parse(fs.readFileSync(podcastCachePath, "utf8"));
    return Array.isArray(cached.episodes) ? cached.episodes : [];
  } catch {
    return [];
  }
}

async function fetchPodcastEpisodes() {
  try {
    const response = await fetch(PODCAST_FEED_URL, {
      headers: { "user-agent": "KiminouKnoxSEOGenerator/1.0 (+https://www.kiminouknox.com)" },
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) throw new Error(`Podcast RSS returned ${response.status}`);
    const episodes = onlyProtectedEpisodes(parsePodcastFeed(await response.text()));
    if (episodes.length === 0) throw new Error("Podcast RSS returned no episodes");
    return episodes;
  } catch (error) {
    console.warn(`[seo] Podcast RSS unavailable, using cache: ${error.message}`);
    return onlyProtectedEpisodes(readPodcastCache());
  }
}

// Show notes end in links and boilerplate, and the feed text is cut to length. Keep
// the part that describes the episode, up to its last whole sentence.
function episodeBlurb(text) {
  const own = text.split(/\s*(?:KimYaps is hosted by|Start here:|Takeaways\b|Podcast home:|https?:)/)[0].trim();
  if (!/(\.\.\.|…)$/.test(own) && /[.!?]["”]?$/.test(own)) return own;
  const whole = own.replace(/(\.\.\.|…)$/, "").match(/^[\s\S]*[.!?]["”]?(?=\s)/)?.[0];
  return whole || `${own.slice(0, own.lastIndexOf(","))}.`;
}
const podcastEpisodes = (await fetchPodcastEpisodes()).map((episode) => ({ ...episode, description: episodeBlurb(episode.description) }));
const latestEpisodeDate = podcastEpisodes[0]?.datePublished || today;

const publishedPosts = blogData.posts
  .filter((post) => post.isPublished)
  .sort((a, b) => new Date(b.publishedAt ?? 0).getTime() - new Date(a.publishedAt ?? 0).getTime());

const routes = [
  { loc: "/", changefreq: "weekly", priority: "1.0" },
  { loc: "/about", changefreq: "monthly", priority: "0.9" },
  { loc: "/works", changefreq: "monthly", priority: "0.9" },
  { loc: "/podcast", changefreq: "weekly", priority: "0.85", lastmod: latestEpisodeDate === today ? undefined : latestEpisodeDate },
  { loc: "/author", changefreq: "monthly", priority: "0.9" },
  { loc: "/legacy", changefreq: "monthly", priority: "0.7" },
  { loc: "/books", changefreq: "weekly", priority: "0.95" },
  { loc: "/books/universe", changefreq: "monthly", priority: "0.7" },
  { loc: "/speaking", changefreq: "monthly", priority: "0.85" },
  { loc: "/contact", changefreq: "monthly", priority: "0.8" },
  { loc: "/now", changefreq: "weekly", priority: "0.6" },
  { loc: "/press", changefreq: "monthly", priority: "0.8" },
  { loc: "/media", changefreq: "monthly", priority: "0.65" },
  { loc: "/sports", changefreq: "monthly", priority: "0.8" },
  { loc: "/sports/recruiting", changefreq: "monthly", priority: "0.75" },
  { loc: "/blog", changefreq: "weekly", priority: "0.9" },
  { loc: "/reading-list", changefreq: "monthly", priority: "0.75" },
  { loc: "/start-here", changefreq: "monthly", priority: "0.9" },
  { loc: "/poetry", changefreq: "monthly", priority: "0.85" },
  { loc: "/poetry/faith", changefreq: "monthly", priority: "0.8" },
  { loc: "/poetry/discipline", changefreq: "monthly", priority: "0.8" },
  { loc: "/poetry/healing", changefreq: "monthly", priority: "0.8" },
  { loc: "/poetry/love", changefreq: "monthly", priority: "0.8" },
  { loc: "/quotes", changefreq: "monthly", priority: "0.85" },
  { loc: "/quotes/faith-and-purpose", changefreq: "monthly", priority: "0.8" },
  { loc: "/quotes/discipline-and-excellence", changefreq: "monthly", priority: "0.8" },
];

for (const book of books) {
  routes.push({
    loc: `/books/${book.id}`,
    changefreq: "monthly",
    priority: book.featured ? "0.85" : "0.8",
    lastmod: book.datePublished || undefined,
  });
}

for (const post of publishedPosts) {
  routes.push({
    loc: `/blog/${post.slug}`,
    changefreq: "monthly",
    priority: "0.82",
    lastmod: (post.updatedAt || post.publishedAt || "").slice(0, 10) || undefined,
  });
}

// The one place page titles and descriptions are written. "name" is the short label
// used in breadcrumbs; "photo" puts an approved photo in the image sitemap.
const library = JSON.parse(fs.readFileSync(path.join(siteRoot, "src", "content", "seoLibrary.json"), "utf8"));
const HEADSHOT = KIMINOU_PHOTOS.officialHeadshot.loc;
const COURT = KIMINOU_PHOTOS.basketballMediaPortrait.loc;
const bookList = (id) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": `${absoluteUrl(id)}#books`,
  name: "Books by Kiminou Knox",
  numberOfItems: books.length,
  itemListElement: books.map((book, index) => ({ "@type": "ListItem", position: index + 1, name: book.title, url: absoluteUrl(`/books/${book.id}`) })),
});

const baseRouteMeta = [
  {
    loc: "/", name: "Home", photo: HEADSHOT, schemaType: "WebPage",
    title: "Kiminou Knox | Author, Poet and Athlete",
    description: "Kiminou Knox is a Bay Area author, poet and athlete with ten published books. Read the poems, hear the KimYaps podcast, or get in touch.",
  },
  {
    loc: "/about", name: "About", photo: HEADSHOT, schemaType: "AboutPage",
    title: "About Kiminou Knox | Born in Hayward, Raised in East Palo Alto",
    description: "Kiminou Knox was born in Hayward and raised in East Palo Alto. He writes about faith, family and Black boys growing into men.",
  },
  {
    loc: "/author", name: "Bio", photo: HEADSHOT, schemaType: "ProfilePage", mainEntity: `${SITE_URL}/#person`,
    title: "Who Is Kiminou Knox? | Biography and Family History",
    description: "The biography of Kiminou Knox: ten books, the KimYaps podcast, high school basketball, and four generations of the Knox and McNair family.",
  },
  {
    loc: "/books", name: "Books", schemaType: "CollectionPage", schema: bookList("/books"),
    title: "Books by Kiminou Knox | Poetry and Children's Books",
    description: "All ten books by Kiminou Knox: eight poetry collections, including The Spirit of Solomon and Our Father?, and two children's books.",
  },
  {
    loc: "/books/universe", name: "Books by theme", schemaType: "CollectionPage",
    title: "Kiminou Knox Books by Theme | Faith, Love, Family, Boyhood",
    description: "Pick a Kiminou Knox book by subject: faith, wisdom, Black boyhood, love, family, or imagination for kids.",
  },
  {
    loc: "/works", name: "Bibliography", schemaType: "CollectionPage", schema: bookList("/works"),
    title: "Kiminou Knox Bibliography | Dates, ISBNs and Editions",
    description: "Every Kiminou Knox book with its publication date, ISBN, edition notes and links to buy it.",
  },
  {
    loc: "/speaking", name: "Speaking", photo: KIMINOU_PHOTOS.taunHallEvent.loc, schemaType: "WebPage",
    title: "Book Kiminou Knox to Speak | Schools, Teams and Youth Programs",
    description: "Kiminou Knox speaks to schools, teams and youth programs about discipline, faith, writing, and what silence costs Black boys.",
  },
  {
    loc: "/podcast", name: "KimYaps", schemaType: "CollectionPage",
    title: "KimYaps Podcast by Kiminou Knox | All Episodes",
    description: "Every KimYaps episode, with audio and transcripts. Kiminou Knox talks about literature, psychology, philosophy, faith and relationships.",
    schema: {
      "@context": "https://schema.org",
      "@type": "PodcastSeries",
      "@id": `${SITE_URL}/#podcast`,
      name: "KimYaps",
      description: PODCAST_DESCRIPTION,
      url: absoluteUrl("/podcast"),
      webFeed: PODCAST_FEED_URL,
      author: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
      sameAs: PODCAST_LISTEN_LINKS,
      episode: podcastEpisodes.map((episode) => ({
        "@type": "PodcastEpisode",
        name: episode.title,
        ...(episode.datePublished ? { datePublished: episode.datePublished } : {}),
        ...(episode.duration ? { timeRequired: episode.duration } : {}),
        description: episode.description,
        ...(episode.link ? { url: episode.link } : {}),
        associatedMedia: { "@type": "MediaObject", contentUrl: episode.audioUrl, encodingFormat: episode.audioType },
        partOfSeries: { "@id": `${SITE_URL}/#podcast` },
      })),
    },
  },
  {
    loc: "/contact", name: "Contact", schemaType: "ContactPage",
    title: "Contact Kiminou Knox",
    description: "Write to Kiminou Knox about talks, interviews, books or basketball. Messages usually get a reply within 3 to 5 business days.",
  },
  {
    loc: "/now", name: "Now", schemaType: "WebPage",
    title: "What Kiminou Knox Is Doing Now",
    description: "New poems, two new books, the latest KimYaps episode and what else Kiminou Knox is working on.",
  },
  {
    loc: "/press", name: "Press", photo: HEADSHOT, schemaType: "WebPage",
    title: "Kiminou Knox Press Kit | Bio, Photos and Published Poems",
    description: "Bio, downloadable photos, published poems and forthcoming work by Kiminou Knox, for journalists, editors and event programs.",
    schema: { "@context": "https://schema.org", "@id": `${SITE_URL}/press#publications`, ...publicationsItemList },
  },
  {
    loc: "/media", name: "Photos", photo: HEADSHOT, schemaType: "CollectionPage",
    title: "Photos of Kiminou Knox | Headshots, Basketball and Events",
    description: "Headshots, basketball and football photos, event photos and book covers of Kiminou Knox, free to download for press use.",
  },
  {
    loc: "/sports", name: "Athletics", photo: COURT, schemaType: "ProfilePage", mainEntity: `${SITE_URL}/#person`,
    title: "Kiminou Knox Basketball | 6'7\" Forward and Center",
    description: "Kiminou Knox is a 6'7\" forward and center from Ygnacio Valley High School, class of 2025. See his high school career, honors and photos.",
  },
  {
    loc: "/sports/recruiting", name: "For coaches", photo: COURT, schemaType: "ProfilePage", mainEntity: `${SITE_URL}/#person`,
    title: "Recruit Kiminou Knox | Measurements, Film and Profiles",
    description: "For coaches: Kiminou Knox's height, weight and position, his NCSA, MaxPreps and Prep Hoops profiles, and how to ask for game film.",
  },
  {
    loc: "/blog", name: "Essays", schemaType: "Blog",
    title: "Essays by Kiminou Knox | Faith, Love, Basketball and Boyhood",
    description: "Essays by Kiminou Knox on faith, love, basketball and growing up Black, here and on Medium.",
  },
  {
    loc: "/reading-list", name: "Reading list", schemaType: "CollectionPage",
    title: "Kiminou Knox's Reading List | Books He Recommends",
    description: "Books Kiminou Knox recommends on wisdom, discipline, Black literature and writing, with a note on why each one matters to him.",
  },
  {
    loc: "/legacy", name: "Timeline", schemaType: "WebPage",
    title: "Kiminou Knox Timeline | Books, Basketball and Milestones",
    description: "A dated timeline of Kiminou Knox's books, basketball honors, high school graduation and published poems, from 2022 to now.",
  },
  {
    loc: "/start-here", name: "Start here", schemaType: "WebPage",
    title: "New to Kiminou Knox? Start Here",
    description: "Came for the poems, the podcast, the basketball or a talk? Here is where to go first on Kiminou Knox's site.",
  },
  ...library.pages.map((page) => ({ loc: page.loc, name: page.h1, title: page.title, description: page.description, schemaType: "CollectionPage" })),
];

const isChildrensBook = (book) => book.genre === "Children's literature";

// Subtitles are left out here: they repeat the title in search results.
const bookDescription = (book) =>
  compactText(`${book.title}, a ${isChildrensBook(book) ? "children's book" : "poetry book"} by Kiminou Knox (${book.year}). ${book.description}`, 200);

const bookRouteMeta = books.map((book) => ({
  loc: `/books/${book.id}`,
  name: book.title,
  title: book.title.length > 40 ? `${book.title} | Kiminou Knox` : `${book.title} by Kiminou Knox | ${isChildrensBook(book) ? "Children's Book" : "Poetry Book"}`,
  description: bookDescription(book),
  photo: book.cover.endsWith(".svg") ? undefined : book.cover,
  ...(book.edition ? { imageWidth: 1600, imageHeight: 2560, imageType: "image/jpeg" } : {}),
  schemaType: "WebPage",
  schema: {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": `${absoluteUrl(`/books/${book.id}`)}#book`,
    name: book.title,
    ...(book.subtitle ? { alternateName: book.subtitle } : {}),
    url: absoluteUrl(`/books/${book.id}`),
    image: absoluteUrl(book.cover),
    author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: SITE_NAME, url: `${SITE_URL}/author` },
    ...(book.contributors?.length
      ? { contributor: book.contributors.map(({ name }) => ({ "@type": "Person", name })) }
      : {}),
    datePublished: book.datePublished || String(book.year),
    ...(book.isbn ? { isbn: book.isbn } : {}),
    ...(book.edition ? { bookEdition: book.edition } : {}),
    ...(book.numberOfPages ? { numberOfPages: book.numberOfPages } : {}),
    description: book.description,
    genre: book.genre || "Poetry",
    inLanguage: "en-US",
    sameAs: Object.values(book.buyLinks || {}).filter(Boolean),
  },
}));

const blogRouteMeta = publishedPosts.map((post) => ({
  loc: `/blog/${post.slug}`,
  name: post.title,
  title: `${post.title} | Kiminou Knox`,
  description: post.excerpt || compactText(post.content, 200),
  schemaType: "WebPage",
  schema: {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(`/blog/${post.slug}`)}#blogposting`,
    headline: post.title,
    description: post.excerpt || compactText(post.content, 250),
    url: absoluteUrl(`/blog/${post.slug}`),
    image: absoluteUrl(cardPath(`/blog/${post.slug}`)),
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    inLanguage: "en-US",
    keywords: post.tags || [],
    author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: SITE_NAME, url: `${SITE_URL}/author` },
    publisher: { "@id": `${SITE_URL}/#person` },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${absoluteUrl(`/blog/${post.slug}`)}#webpage` },
  },
}));

const routeManifestRoutes = [...baseRouteMeta, ...bookRouteMeta, ...blogRouteMeta].map(({ photo, mainEntity, schemaType, schema, ...route }) => {
  const lastmod = routes.find((entry) => entry.loc === route.loc)?.lastmod;
  const photoItem = KIMINOU_PHOTOS_BY_LOC.get(photo);
  // The approved headshot is its own social card. Everything else gets a clay card
  // drawn by scripts/generate-social-cards.mjs.
  const card = photo === HEADSHOT ? socialCardPath(HEADSHOT) : cardPath(route.loc);
  const primaryImage = absoluteUrl(photoItem ? photoItem.loc : photo || card);
  const mainEntityId = mainEntity || schema?.["@id"];
  const webpageSchema = {
    "@context": "https://schema.org",
    "@type": schemaType,
    "@id": `${absoluteUrl(route.loc)}#webpage`,
    url: absoluteUrl(route.loc),
    name: route.title,
    description: route.description,
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: primaryImage,
      contentUrl: primaryImage,
      ...(photoItem ? { caption: photoItem.caption, width: photoItem.width, height: photoItem.height } : {}),
      ...photoRights(primaryImage),
    },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#person` },
    ...(mainEntityId ? { mainEntity: { "@id": mainEntityId } } : {}),
    inLanguage: "en-US",
    ...(lastmod ? { dateModified: lastmod } : {}),
  };
  return {
    ...route,
    url: absoluteUrl(route.loc),
    lastmod,
    image: primaryImage,
    ogImage: absoluteUrl(card),
    imageAlt: photo === HEADSHOT ? photoItem.alt : `${route.name}, on the website of Kiminou Knox`,
    schemas: [webpageSchema, ...(schema ? [schema] : [])],
  };
});

function imageForSitemap(image) {
  return {
    loc: image.loc || image.src,
    title: image.title,
    caption: image.caption || image.alt || image.title,
    geoLocation: image.geoLocation,
    license: image.license || (String(image.loc).includes("/photos/") ? "/media" : undefined),
  };
}

const routeImageMap = new Map();

function addRouteImage(routeLoc, image) {
  if (!routeLoc || !image?.loc) return;
  if (!routeImageMap.has(routeLoc)) routeImageMap.set(routeLoc, new Map());
  routeImageMap.get(routeLoc).set(image.loc, imageForSitemap(image));
}

function addRouteImages(routeLoc, images) {
  for (const image of images) addRouteImage(routeLoc, image);
}

// Only owner-approved photos (and brand art) are promoted in the image sitemap;
// older photos stay on /media but are no longer submitted for discovery.
for (const image of KIMINOU_IMAGE_ITEMS.filter((item) => item.approved || item.category === "Brand")) {
  for (const routeLoc of image.pages || []) {
    addRouteImage(routeLoc, image);
  }
}

for (const { loc, photo } of baseRouteMeta) {
  if (photo) addRouteImage(loc, KIMINOU_PHOTOS_BY_LOC.get(photo));
}

for (const book of books) {
  addRouteImage(`/books/${book.id}`, {
    loc: book.cover,
    title: `${book.title} by Kiminou Knox`,
    caption: `${book.title} book cover by Kiminou Knox.`,
  });
  addRouteImage("/media", {
    loc: book.cover,
    title: `${book.title} by Kiminou Knox`,
    caption: `${book.title} book cover by Kiminou Knox.`,
  });
}

const imageEntries = [...routeImageMap.entries()].map(([loc, images]) => ({
  loc,
  images: [...images.values()],
}));

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    ({ loc, lastmod }) => `  <url>
    <loc>${xmlEscape(absoluteUrl(loc))}</loc>${lastmod ? `\n    <lastmod>${xmlEscape(lastmod)}</lastmod>` : ""}
  </url>`,
  )
  .join("\n")}
</urlset>
`;

const imageSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${imageEntries
  .filter((entry) => entry.images.length > 0)
  .map(
    (entry) => `  <url>
    <loc>${xmlEscape(absoluteUrl(entry.loc))}</loc>
${entry.images
  .map(
    (image) => `    <image:image>\n      <image:loc>${xmlEscape(absoluteUrl(image.loc))}</image:loc>\n    </image:image>`, 
  )
  .join("\n")}
  </url>`,
  )
  .join("\n")}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
Sitemap: ${SITE_URL}/image-sitemap.xml
`;

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(`Essays by ${SITE_NAME}`)}</title>
    <link>${SITE_URL}/blog</link>
    <description>${xmlEscape("Essays by Kiminou Knox on faith, love, basketball and growing up Black.")}</description>
    <language>en-us</language>
    <lastBuildDate>${now.toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${publishedPosts
  .map(
    (post) => `    <item>
      <title>${xmlEscape(post.title)}</title>
      <link>${xmlEscape(absoluteUrl(`/blog/${post.slug}`))}</link>
      <guid isPermaLink="true">${xmlEscape(absoluteUrl(`/blog/${post.slug}`))}</guid>
      <description>${xmlEscape(post.excerpt || excerpt(post.content))}</description>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      ${(post.tags || []).map((tag) => `<category>${xmlEscape(tag)}</category>`).join("\n      ")}
    </item>`,
  )
  .join("\n")}
  </channel>
</rss>
`;

const atomXml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${xmlEscape(`Essays by ${SITE_NAME}`)}</title>
  <id>${SITE_URL}/blog</id>
  <link href="${SITE_URL}/blog" />
  <link href="${SITE_URL}/feed.xml" rel="self" type="application/atom+xml" />
  <updated>${now.toISOString()}</updated>
  <author><name>${SITE_NAME}</name></author>
${publishedPosts
  .map(
    (post) => `  <entry>
    <title>${xmlEscape(post.title)}</title>
    <id>${xmlEscape(absoluteUrl(`/blog/${post.slug}`))}</id>
    <link href="${xmlEscape(absoluteUrl(`/blog/${post.slug}`))}" />
    <updated>${new Date(post.updatedAt || post.publishedAt).toISOString()}</updated>
    <published>${new Date(post.publishedAt).toISOString()}</published>
    <summary>${xmlEscape(post.excerpt || excerpt(post.content))}</summary>
  </entry>`,
  )
  .join("\n")}
</feed>
`;

const mediumPosts = await fetchMediumPosts();
const mediumJson = {
  source: MEDIUM_FEED_URL,
  profile: "https://medium.com/@knoxkiminou1",
  generatedAt: now.toISOString(),
  items: mediumPosts,
};

const entityProfile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  dateModified: now.toISOString(),
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_NAME,
    alternateName: "Kiminou",
    url: SITE_URL,
    image: {
      "@type": "ImageObject",
      "@id": `${KIMINOU_PERSON_IMAGE}#image`,
      url: KIMINOU_PERSON_IMAGE,
      contentUrl: KIMINOU_PERSON_IMAGE,
      name: KIMINOU_PHOTOS.officialHeadshot.title,
      caption: KIMINOU_PHOTOS.officialHeadshot.caption,
      width: KIMINOU_PHOTOS.officialHeadshot.width,
      height: KIMINOU_PHOTOS.officialHeadshot.height,
      ...photoRights(KIMINOU_PERSON_IMAGE),
    },
    description: SITE_DESCRIPTION,
    birthPlace: "Hayward, California",
    knowsAbout: [
      "Poetry",
      "Basketball",
      "Creative writing",
      "Faith",
      "Black boyhood",
      "Youth leadership",
      "Publishing",
    ],
    sameAs: externalProfiles,
    subjectOf: publicationFeatures,
    ...(pulseMembership
      ? {
          memberOf: [
            {
              "@type": "Organization",
              name: `${pulseMembership.title} (${pulseMembership.venue})`,
              url: pulseMembership.url,
              parentOrganization: { "@type": "Organization", name: pulseMembership.publisher },
            },
          ],
        }
      : {}),
  },
  publications: publicationsItemList,
  officialFeeds: [`${SITE_URL}/rss.xml`, `${SITE_URL}/feed.xml`, MEDIUM_FEED_URL],
};

fs.writeFileSync(sitemapPath, sitemapXml, "utf8");
fs.writeFileSync(imageSitemapPath, imageSitemapXml, "utf8");
fs.writeFileSync(rssPath, rssXml, "utf8");
fs.writeFileSync(atomPath, atomXml, "utf8");
fs.writeFileSync(mediumCachePath, `${JSON.stringify(mediumJson, null, 2)}\n`, "utf8");
fs.writeFileSync(
  podcastCachePath,
  `${JSON.stringify({ source: PODCAST_FEED_URL, generatedAt: now.toISOString(), episodes: podcastEpisodes }, null, 2)}\n`,
  "utf8",
);
fs.writeFileSync(entityProfilePath, `${JSON.stringify(entityProfile, null, 2)}\n`, "utf8");
fs.writeFileSync(
  routeManifestPath,
  `${JSON.stringify(
    {
      generatedAt: now.toISOString(),
      site: {
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        image: SITE_IMAGE,
        personImage: KIMINOU_PERSON_IMAGE,
        personImageObject: {
          "@type": "ImageObject",
          url: KIMINOU_PERSON_IMAGE,
          contentUrl: KIMINOU_PERSON_IMAGE,
          width: KIMINOU_PHOTOS.officialHeadshot.width,
          height: KIMINOU_PHOTOS.officialHeadshot.height,
          ...photoRights(KIMINOU_PERSON_IMAGE),
        },
        sameAs: externalProfiles,
      },
      routes: routeManifestRoutes,
    },
    null,
    2,
  )}\n`,
  "utf8",
);
fs.writeFileSync(robotsPath, robotsTxt, "utf8");
fs.writeFileSync(
  path.join(siteRoot, "src", "content", "routeMeta.json"),
  `${JSON.stringify(Object.fromEntries(routeManifestRoutes.map(({ loc, title, description }) => [loc, { title, description }])), null, 2)}\n`,
);

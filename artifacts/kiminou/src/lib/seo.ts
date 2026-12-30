import { AUTHOR_SEARCH_DESCRIPTION, AUTHOR_SHORT_BIO } from "@/content/authorProfile";

export const SITE_NAME = "Kiminou Knox";
export const SITE_URL = "https://www.kiminouknox.com";
export const SITE_DESCRIPTION = AUTHOR_SEARCH_DESCRIPTION;
// Owner-approved headshot (photo #6), letterboxed to 1200x630 by scripts/generate-photo-variants.mjs.
export const SITE_IMAGE =
  "https://www.kiminouknox.com/photos/kiminou-knox/social/kiminou-knox-official-author-headshot-2026-1200x630.jpg";
export const SITE_IMAGE_WIDTH = 1200;
export const SITE_IMAGE_HEIGHT = 630;
export const SITE_IMAGE_ALT = "Kiminou Knox smiling in a brown blazer, green shirt, and cross necklace";
export const SITE_PERSON_IMAGE =
  "https://www.kiminouknox.com/photos/kiminou-knox/kiminou-knox-official-author-headshot-2026.jpg";
export const SITE_PERSON_IMAGE_WIDTH = 1152;
export const SITE_PERSON_IMAGE_HEIGHT = 1536;
export const SITE_TWITTER = "@KnoxKiminou";
export const SITE_FEED = "https://www.kiminouknox.com/rss.xml";
export const SITE_MEDIUM_PROFILE = "https://medium.com/@knoxkiminou1";
export const SITE_GOODREADS_PROFILE =
  "https://www.goodreads.com/author/show/55621683.Kiminou_Knox";
export const SITE_PODCAST_APPLE = "https://podcasts.apple.com/us/podcast/kimyaps/id1850364308";
export const SITE_PODCAST_SPOTIFY = "https://open.spotify.com/show/4TB8QKI52yaGIFDOCCkrYg";
export const SITE_PODCAST_AMAZON =
  "https://music.amazon.com/podcasts/3db7d37c-3071-4eba-9fea-cadc50f5c543/kimyaps";
export const SITE_PODCAST_RSS = "https://api.riverside.fm/hosting/Qs2CJYe0.rss";
export const SITE_YOUTUBE = "https://www.youtube.com/@KiminouKnoxOfficial";
export const SITE_TIKTOK = "https://www.tiktok.com/@kiminou.knox";
export const SITE_X = "https://x.com/KnoxKiminou";
export const SITE_LINKEDIN = "https://www.linkedin.com/in/kiminou-knox-50691a394/";
export const SITE_AMAZON_AUTHOR = "https://www.amazon.com/author/kiminou";
export const SITE_ABOUT_ME = "https://about.me/kiminou";
export const SITE_AUTHOR_SPOTLIGHT =
  "https://www.pyrrhicpress.org/author-spotlight/3446146_kiminou-knox";

export const SITE_SOCIAL_LINKS = [
  { label: "Twitter / X", href: SITE_X },
  { label: "YouTube", href: SITE_YOUTUBE },
  { label: "TikTok", href: SITE_TIKTOK },
  { label: "LinkedIn", href: SITE_LINKEDIN },
  { label: "Medium", href: SITE_MEDIUM_PROFILE },
  { label: "Goodreads", href: SITE_GOODREADS_PROFILE },
  { label: "Amazon Author Store", href: SITE_AMAZON_AUTHOR },
  { label: "KimYaps on Apple Podcasts", href: SITE_PODCAST_APPLE },
  { label: "KimYaps on Spotify", href: SITE_PODCAST_SPOTIFY },
  { label: "KimYaps on Amazon Music", href: SITE_PODCAST_AMAZON },
  { label: "About.me", href: SITE_ABOUT_ME },
] as const;

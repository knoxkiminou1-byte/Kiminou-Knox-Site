import meta from "@/content/routeMeta.json";
import { SITE_URL } from "@/lib/seo";

// routeMeta.json is written by scripts/generate-seo.mjs, the one place titles and
// descriptions are defined. The first page load already has them in its HTML.
type Meta = { title: string; description: string };
const pages = meta as Record<string, Meta>;
const UNLISTED: Record<string, string> = {
  "/search": "Search | Kiminou Knox",
  "/press/print": "Print press kit | Kiminou Knox",
  "/admin/owner": "Owner portal | Kiminou Knox",
};

export function applyRouteMeta(path: string) {
  const page = pages[path];
  document.title = page?.title ?? UNLISTED[path] ?? "Page not found | Kiminou Knox";
  const set = (selector: string, attribute: string, value: string) => document.head.querySelector(selector)?.setAttribute(attribute, value);
  set('meta[name="robots"]', "content", page ? "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1" : "noindex,follow");
  if (!page) return;
  const url = `${SITE_URL}${path}`;
  set('link[rel="canonical"]', "href", url);
  set('meta[property="og:url"]', "content", url);
  for (const key of ['meta[property="og:title"]', 'meta[name="twitter:title"]']) set(key, "content", page.title);
  for (const key of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) set(key, "content", page.description);
  // Structured data describes the page it was delivered with.
  document.head.querySelectorAll('script[type="application/ld+json"]').forEach((node) => node.remove());
}

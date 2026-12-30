import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

const repoRoot = process.cwd();
const distRoot = path.join(repoRoot, "artifacts", "kiminou", "dist", "public");
const templatePath = path.join(distRoot, "index.html");
const routeManifestPath = path.join(distRoot, "seo-routes.json");

if (!fs.existsSync(templatePath)) {
  throw new Error(`[prerender] Missing build output: ${templatePath}`);
}

if (!fs.existsSync(routeManifestPath)) {
  throw new Error(`[prerender] Missing route manifest: ${routeManifestPath}`);
}

const template = fs.readFileSync(templatePath, "utf8");
const manifest = JSON.parse(fs.readFileSync(routeManifestPath, "utf8"));
const { render } = await import(pathToFileURL(path.join(repoRoot, "artifacts/kiminou/dist/server/entry-server.js")).href);
// Which script and font files each page needs, so the browser can fetch them at once.
const viteManifestPath = path.join(distRoot, ".vite/manifest.json");
const viteManifest = JSON.parse(fs.readFileSync(viteManifestPath, "utf8"));
const routeMap = new Map(manifest.routes.map(r => [r.loc, r]));
assert.equal(routeMap.size, manifest.routes.length, "Duplicate SEO routes");
function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll('"', "&quot;");
}

function safeJson(value) {
  return JSON.stringify(value).replace(/<\/script/gi, "<\\/script");
}

function routePathname(route) {
  return route === "/" ? "" : route.replace(/^\/+/, "").replace(/\/+$/, "");
}

function stripManagedHead(head) {
  const managed = [
    /<title[\s>]/i,
    /<meta\s+name=["']description["']/i,
    /<meta\s+name=["']robots["']/i,
    /<meta\s+(?:property|name)=["']og:/i,
    /<meta\s+property=["']article:/i,
    /<meta\s+(?:property|name)=["']twitter:/i,
    /<link\s+rel=["']canonical["']/i,
  ];

  return head
    .split("\n")
    .filter((line) => !managed.some((pattern) => pattern.test(line)))
    .join("\n")
    .trimEnd();
}

const PERSON_ID = `${manifest.site.url}/#person`;

function pageSchemas(route) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: manifest.site.name,
    url: `${manifest.site.url}/`,
    image: manifest.site.personImageObject,
    description: manifest.site.description,
    jobTitle: ["Author", "Poet", "Podcast host"],
    birthPlace: { "@type": "Place", name: "Hayward, California" },
    alumniOf: { "@type": "HighSchool", name: "Ygnacio Valley High School" },
    affiliation: { "@type": "Organization", "@id": "https://www.aafcbuilders.org/#organization", name: "Artists and Athletes for Change", url: "https://www.aafcbuilders.org/" },
    sameAs: manifest.site.sameAs,
  };
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${manifest.site.url}/#website`,
    url: `${manifest.site.url}/`,
    name: manifest.site.name,
    description: manifest.site.description,
    inLanguage: "en-US",
    publisher: { "@id": PERSON_ID },
  };
  const parent = routeMap.get(route.loc.slice(0, route.loc.lastIndexOf("/")));
  const trail = [routeMap.get("/"), parent, route].filter(Boolean);
  const crumbs = route.loc === "/" ? [] : [{
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.name, item: r.url })),
  }];
  return [personSchema, websiteSchema, ...route.schemas, ...crumbs];
}

const PAGE_FILES = [
  [/^\/$/, "home"], [/^\/about$/, "About"], [/^\/works$/, "Works"], [/^\/speaking$/, "Speaking"], [/^\/contact$/, "Contact"], [/^\/now$/, "Now"],
  [/^\/search$/, "SiteSearch"], [/^\/press\/print$/, "PrintPressKit"], [/^\/press$/, "Press"], [/^\/media$/, "MediaGallery"], [/^\/sports$/, "Sports"],
  [/^\/sports\/recruiting$/, "Recruiting"], [/^\/books$/, "Books"], [/^\/books\/universe$/, "BookUniverse"], [/^\/books\//, "BookDetail"], [/^\/author$/, "Author"],
  [/^\/legacy$/, "LegacyTimeline"], [/^\/blog$/, "Blog"], [/^\/blog\//, "BlogPost"], [/^\/reading-list$/, "ReadingList"], [/^\/podcast$/, "Podcast"],
  [/^\/start-here$/, "StartHere"], [/^\/(poetry|quotes)/, "SeoLibraryPage"],
];

function preloads(loc) {
  const page = PAGE_FILES.find(([pattern]) => pattern.test(loc))?.[1];
  const scripts = new Set();
  const visit = (key) => {
    const entry = viteManifest[key];
    if (!entry || entry.isEntry || scripts.has(entry.file)) return;
    scripts.add(entry.file);
    (entry.imports || []).forEach(visit);
  };
  if (page) visit(`src/pages/${page}.tsx`);
  const fonts = Object.values(viteManifest).map((entry) => entry.file).concat(fs.readdirSync(path.join(distRoot, "assets")).map((file) => `assets/${file}`))
    .filter((file, i, all) => /(caprasimo-latin-400-normal|schibsted-grotesk-latin-wght-normal).*\.woff2$/.test(file) && all.indexOf(file) === i);
  assert(!page || scripts.size, `No page chunk found for ${loc}`);
  const lettering = loc === "/" ? ["name-640.webp\" media=\"(max-width: 639px)", "name.webp\" media=\"(min-width: 640px)", "k-wave.webp", "set-street-1100.webp\" media=\"(max-width: 1023px)", "set-street.webp\" media=\"(min-width: 1024px)"] : [];
  lettering.push("letters.webp");
  return [
    ...lettering.map((file) => `    <link rel="preload" as="image" href="/clay/${file}" fetchpriority="high">`),
    ...fonts.map((file) => `    <link rel="preload" as="font" type="font/woff2" href="/${file}" crossorigin>`),
    ...[...scripts].map((file) => `    <link rel="modulepreload" href="/${file}">`),
  ].join("\n");
}

function renderHead(route) {
  const ogType = route.loc.startsWith("/blog/") ? "article" : route.loc.startsWith("/books/") && route.loc !== "/books/universe" ? "book" : ["/", "/author"].includes(route.loc) ? "profile" : "website";
  const article = route.schemas.find((schema) => schema["@type"] === "BlogPosting");
  const meta = (attribute, name, content) => (content ? `    <meta ${attribute}="${name}" content="${escapeAttr(content)}">` : "");
  return [
    `    <title>${escapeHtml(route.title)}</title>`,
    meta("name", "description", route.description),
    meta("name", "robots", "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1"),
    `    <link rel="canonical" href="${escapeAttr(route.url)}">`,
    meta("property", "og:site_name", manifest.site.name),
    meta("property", "og:locale", "en_US"),
    meta("property", "og:type", ogType),
    meta("property", "article:published_time", article?.datePublished),
    meta("property", "article:modified_time", article?.dateModified),
    meta("property", "article:author", article && `${manifest.site.url}/author`),
    meta("property", "og:url", route.url),
    meta("property", "og:title", route.title),
    meta("property", "og:description", route.description),
    meta("property", "og:image", route.ogImage),
    meta("property", "og:image:type", "image/jpeg"),
    meta("property", "og:image:width", "1200"),
    meta("property", "og:image:height", "630"),
    meta("property", "og:image:alt", route.imageAlt),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:site", "@KnoxKiminou"),
    meta("name", "twitter:creator", "@KnoxKiminou"),
    meta("name", "twitter:title", route.title),
    meta("name", "twitter:description", route.description),
    meta("name", "twitter:image", route.ogImage),
    meta("name", "twitter:image:alt", route.imageAlt),
    preloads(route.loc),
    ...pageSchemas(route).map((schema) => `    <script type="application/ld+json">${safeJson(schema)}</script>`),
  ].filter(Boolean).join("\n");
}

async function buildHtml(loc, head) {
  const body = await render(loc);
  return template
    .replace(/<head>([\s\S]*?)<\/head>/i, (_match, original) => `<head>\n${stripManagedHead(original)}\n${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-page="${escapeAttr(loc)}">${body}</div>`);
}

const renderHtml = (route) => buildHtml(route.loc, renderHead(route));

let written = 0;

for (const route of manifest.routes) {
  const pathname = routePathname(route.loc);
  const outputPath = pathname ? path.join(distRoot, pathname, "index.html") : templatePath;
  const cleanUrlOutputPath = pathname ? path.join(distRoot, `${pathname}.html`) : "";
  const html = await renderHtml(route);
  assert.equal((html.match(/<link\b[^>]*rel="canonical"/gi) || []).length, 1, `Expected one canonical: ${route.loc}`);
  assert(html.includes(`href="${escapeAttr(route.url)}"`), `Canonical mismatch: ${route.loc}`);
  assert(route.title && route.description, `Missing metadata: ${route.loc}`);

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html, "utf8");
  written += 1;

  if (cleanUrlOutputPath) {
    fs.mkdirSync(path.dirname(cleanUrlOutputPath), { recursive: true });
    fs.writeFileSync(cleanUrlOutputPath, html, "utf8");
    written += 1;
  }
}

// Pages that exist for people but not for search engines, plus the page the host
// serves with a 404 status for any address that isn't here.
const utility = [
  ["/search", "Search | Kiminou Knox", "noindex,follow"],
  ["/press/print", "Print press kit | Kiminou Knox", "noindex,follow"],
  ["/admin/owner", "Owner portal | Kiminou Knox", "noindex,nofollow"],
  ["/404", "Page not found | Kiminou Knox", "noindex,follow"],
];
for (const [loc, title, robots] of utility) {
  const html = await buildHtml(loc, `    <title>${title}</title>\n    <meta name="robots" content="${robots}">\n${preloads(loc)}`);
  const file = path.join(distRoot, `${loc.slice(1)}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, "utf8");
  if (loc !== "/404") {
    fs.mkdirSync(path.join(distRoot, loc), { recursive: true });
    fs.writeFileSync(path.join(distRoot, loc, "index.html"), html, "utf8");
  }
}
fs.rmSync(path.join(distRoot, ".vite"), { recursive: true });
console.log(`[prerender] Wrote ${written} static HTML files for ${manifest.routes.length} routes and ${utility.length} utility pages.`);

 // Guard against orphaned sitemap entries and indexing regressions.
 const urls = [...fs.readFileSync(path.join(distRoot,"sitemap.xml"),"utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
 assert.equal(new Set(urls).size,urls.length,"Duplicate sitemap URLs");
 const reachable = new Set();
 const pending = ["/"];
 while(pending.length){
   const loc=pending.pop();
   if(reachable.has(loc)||!routeMap.has(loc))continue;
   reachable.add(loc);
   const filename=loc==="/" ? "index.html" : loc.slice(1)+".html";
   const html=fs.readFileSync(path.join(distRoot,filename),"utf8");
   for(const m of html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)"/g)){
     const target=m[1].replace(/\/+$/,"")||"/";
     if(routeMap.has(target)&&!reachable.has(target))pending.push(target);
   }
 }
 for(const url of urls){
   assert(routeMap.has(url),"Sitemap points to non-prerendered route: "+url);
   assert(reachable.has(url),"Orphaned sitemap route: "+url);
 }
 console.log("[seo-audit] "+urls.length+" unique sitemap routes reachable by HTML anchors from home");

 // Validate the actual generated assets, not only the source manifest.
 const imageXml = fs.readFileSync(path.join(distRoot,"image-sitemap.xml"),"utf8");
 const sitemapImages = [...imageXml.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(m=>new URL(m[1].replaceAll("&amp;","&")));
 assert(sitemapImages.length>0,"Empty image sitemap");
 for(const image of sitemapImages){
   assert.equal(image.origin,new URL(manifest.site.url).origin,"Unexpected image origin");
   assert(fs.existsSync(path.join(distRoot,decodeURIComponent(image.pathname.slice(1)))),"Missing indexed image: "+image.pathname);
 }
 assert(!/<image:(caption|geo_location|title|license)>/.test(imageXml),"Deprecated image sitemap tags");
 const titles=new Set(), descriptions=new Set();
 for(const loc of urls){
   const html=fs.readFileSync(path.join(distRoot,loc==="/"?"index.html":loc.slice(1)+".html"),"utf8");
   const title=[...html.matchAll(/<title\b[^>]*>([^<]+)<\/title>/gi)];
   const description=[...html.matchAll(/<meta\b[^>]*name="description"[^>]*content="([^"]+)"/gi)];
   const canonical=[...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/gi)];
   assert.equal(title.length,1,"Duplicate or missing title: "+loc);
   assert.equal(description.length,1,"Duplicate or missing description: "+loc);
   assert.equal(canonical.length,1,"Duplicate or missing canonical: "+loc);
   assert.equal(canonical[0][1],routeMap.get(loc).url,"Canonical differs from manifest: "+loc);
   assert(!/<meta\b[^>]*name="robots"[^>]*content="noindex/i.test(html),"Unexpected noindex: "+loc);
   assert.equal((html.match(/<h1[\s>]/g)||[]).length,1,"Expected one h1: "+loc);
   assert(title[0][1].length<=80,"Title too long: "+loc);
   assert(description[0][1].length<=230,"Description too long: "+loc);
   assert(!/<img(?![^>]*\balt=)/.test(html),"Image without alt text: "+loc);
   for(const block of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi))JSON.parse(block[1]);
   if(titles.has(title[0][1]))console.warn("[seo-audit] Repeated title: "+loc);
   if(descriptions.has(description[0][1]))console.warn("[seo-audit] Repeated description: "+loc);
   titles.add(title[0][1]);descriptions.add(description[0][1]);
 }
 console.log("[seo-audit] "+urls.length+" routes checked for metadata and JSON-LD; "+sitemapImages.length+" image references verified on disk");

 // Social-card URLs must resolve to actual published assets, with accurate MIME metadata.
 let socialChecked=0;
 for(const route of manifest.routes){
   const html=fs.readFileSync(path.join(distRoot,route.loc==="/"?"index.html":route.loc.slice(1)+".html"),"utf8");
   const image=html.match(/<meta\b[^>]*property="og:image"[^>]*content="([^"]+)"/i)?.[1];
   assert(image,"Missing social image: "+route.loc);
   const uri=new URL(image.replaceAll("&amp;","&"));
   if(uri.origin===new URL(manifest.site.url).origin){
     const file=path.join(distRoot,decodeURIComponent(uri.pathname.slice(1)));
     assert(fs.existsSync(file)&&fs.statSync(file).size>0,"Missing social asset: "+uri.pathname);
     socialChecked++;
   }
   assert.equal((html.match(/<meta\b[^>]*property="og:url"[^>]*>/gi)||[]).length,1,"Missing/duplicate og:url: "+route.loc);
 }
 console.log("[seo-audit] "+socialChecked+" first-party social image references verified across "+manifest.routes.length+" routes");

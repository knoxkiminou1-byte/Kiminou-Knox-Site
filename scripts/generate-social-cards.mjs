// Draws the 1200x630 picture that shows when a page is shared. Run it after a page
// title, cover or clay prop changes, then commit public/cards:
//   node scripts/generate-seo.mjs && node scripts/generate-social-cards.mjs
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const site = path.resolve("artifacts/kiminou");
const pub = path.join(site, "public");
const require = createRequire(path.join(site, "package.json"));
const json = (file) => JSON.parse(fs.readFileSync(path.join(site, file), "utf8"));
const uri = (file, type) => `data:${type};base64,${fs.readFileSync(file).toString("base64")}`;
const font = (name, spec) => `@font-face{font-family:"${name}";font-weight:100 900;src:url(${uri(require.resolve(spec), "font/woff2")})}`;
const escape = (text) => text.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

const books = json("src/content/books.json");
const props = Object.fromEntries(json("src/content/seoLibrary.json").pages.map((page) => [page.loc, page.prop]));
Object.assign(props, {
  "/books": "books", "/books/universe": "books", "/works": "pencil", "/speaking": "mic", "/podcast": "mic", "/contact": "envelope", "/now": "clock",
  "/legacy": "clock", "/reading-list": "books", "/start-here": "books", "/blog": "pencil", "/sports": "ball", "/sports/recruiting": "ball",
});
const heading = { "/books": "Ten books", "/speaking": "Bring me to your school or team", "/sports": "6'7\" forward and center", "/start-here": "New here? Start here", "/now": "What I'm doing now" };

const out = path.join(pub, "cards");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
let total = 0;
for (const route of json("public/seo-routes.json").routes.filter((r) => r.ogImage.includes("/cards/"))) {
  const book = books.find((b) => route.loc === `/books/${b.id}`);
  const text = heading[route.loc] ?? route.name;
  const size = text.length > 45 ? 66 : text.length > 26 ? 80 : text.length > 14 ? 98 : 124;
  const art = book
    ? `<img class="cover" src="${uri(path.join(pub, book.cover), book.cover.endsWith(".svg") ? "image/svg+xml" : /png$/.test(book.cover) ? "image/png" : "image/jpeg")}">`
    : `<div class="prop" style="background-image:url(${uri(path.join(pub, `clay/${props[route.loc] ?? "pencil"}.webp`), "image/webp")})"></div>`;
  await page.setContent(`<style>${font("Capr", "@fontsource/caprasimo/files/caprasimo-latin-400-normal.woff2")}${font("Schib", "@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2")}
    *{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#c9dde6;color:#2a1730;display:grid;grid-template-columns:1fr 440px;align-items:center;gap:30px;padding:0 50px 0 80px;overflow:hidden}
    h1{font:400 ${size}px/1.04 Capr;letter-spacing:-.015em;text-wrap:balance}p{font:650 36px/1.3 Schib;margin-top:28px}
    .prop{width:440px;height:440px;background-size:100% 400%}.cover{max-width:380px;max-height:510px;justify-self:center;border-radius:4px 9px 9px 4px;box-shadow:0 24px 30px -10px #2a173080}</style>
    <div><h1>${escape(text)}</h1><p>Kiminou Knox</p></div>${art}`);
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((img) => img.decode())]));
  const file = path.join(out, path.basename(route.ogImage));
  const { size: bytes } = await sharp(await page.screenshot()).jpeg({ quality: 82, mozjpeg: true }).toFile(file);
  total += bytes;
}
await browser.close();
console.log(`[cards] ${fs.readdirSync(out).length} cards, ${Math.round(total / 1024)} KB`);

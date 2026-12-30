// Lays every letter the headings use out on one sheet, so clay.c can sculpt them all at once.
//   node scripts/clay/alphabet.mjs <display font.woff2> <out.pgm> <out.json>
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import sharp from "sharp";
const [, , fontFile, out, map] = process.argv;
const font = readFileSync(fontFile).toString("base64");
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789&?!.,:'’-/()";
const SIZE = 170, W = 1700, ROW = 236, PAD = 12;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: 2400 } });
await page.setContent(`<style>@font-face{font-family:C;src:url(data:font/woff2;base64,${font})}body{margin:0;background:#000}canvas{display:block}</style><canvas></canvas>`);
const { glyphs, H } = await page.evaluate(async ({ CHARS, SIZE, W, ROW, PAD }) => {
  await document.fonts.load(`${SIZE}px C`);
  const c = document.querySelector("canvas"), g = c.getContext("2d");
  const place = () => {
    let x = PAD, y = 0; const glyphs = {};
    for (const ch of CHARS) {
      g.font = `${SIZE}px C`; const m = g.measureText(ch);
      const l = Math.ceil(m.actualBoundingBoxLeft) + PAD, w = l + Math.ceil(m.actualBoundingBoxRight) + PAD;
      if (x + w > W) { x = PAD; y += ROW; }
      glyphs[ch] = { x, y, w, l, a: +m.width.toFixed(1) }; x += w + 4;
    }
    return { glyphs, H: y + ROW };
  };
  const p = place(); c.width = W; c.height = p.H; g.fillStyle = "#000"; g.fillRect(0, 0, W, p.H); g.font = `${SIZE}px C`; g.fillStyle = "#fff";
  for (const [ch, o] of Object.entries(p.glyphs)) g.fillText(ch, o.x + o.l, o.y + 170);
  return p;
}, { CHARS, SIZE, W, ROW, PAD });
const { data, info } = await sharp(await page.locator("canvas").screenshot()).greyscale().raw().toBuffer({ resolveWithObject: true });
await browser.close();
const grey = Buffer.from(data.filter((_, k) => k % info.channels === 0));
writeFileSync(out, Buffer.concat([Buffer.from(`P5 ${info.width} ${info.height} 255\n`), grey]));
writeFileSync(map, JSON.stringify({ size: SIZE, width: W, height: H, row: ROW, baseline: 170, glyphs }));
console.log(info.width, info.height, Object.keys(glyphs).length);

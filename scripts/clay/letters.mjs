// Rasterises the wordmark so clay.c can thicken it into clay letters.
import { readFileSync, writeFileSync } from "node:fs";
import { chromium } from "@playwright/test";
import sharp from "sharp";
const [, , fontFile, out] = process.argv;
const font = readFileSync(fontFile).toString("base64");
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 2000, height: 900 } });
await page.setContent(`<style>@font-face{font-family:C;src:url(data:font/woff2;base64,${font})}
body{margin:0;background:#000;color:#fff;font:400 330px/0.92 C;letter-spacing:.012em}
div{position:absolute;white-space:nowrap}span{display:inline-block}</style><div id="w" style="left:40px;top:30px"></div>`);
await page.evaluate(async () => {
  await document.fonts.load("330px C");
  const turn = [-3, 2, -1.5, 2.5, -2, 1, -2.5, 2, -2, 1.5, -3];
  let i = 0;
  document.getElementById("w").innerHTML = ["Kiminou", "Knox"]
    .map((word) => [...word].map((ch) => `<span style="transform:rotate(${turn[i]}deg) translateY(${(i++ % 2 ? 5 : -5)}px)">${ch}</span>`).join(""))
    .join("<br>");
});
const shot = await page.screenshot();
await browser.close();
const { data, info } = await sharp(shot).trim({ background: "#000" }).extend({ top: 34, bottom: 34, left: 34, right: 34, background: "#000" })
  .flatten().greyscale().raw().toBuffer({ resolveWithObject: true });
const grey = info.channels === 1 ? data : Buffer.from(data.filter((_, k) => k % info.channels === 0));
writeFileSync(out, Buffer.concat([Buffer.from(`P5 ${info.width} ${info.height} 255\n`), grey]));
console.log(info.width, info.height);

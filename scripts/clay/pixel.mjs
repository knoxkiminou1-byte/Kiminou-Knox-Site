// Packs the figure and the alphabet, and makes the pixel version of every clay piece.
//   node scripts/clay/pixel.mjs <folder of k-*.rgba and abc.rgba>
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const input = process.argv[2], out = path.resolve("artifacts/kiminou/public/clay"), px = path.join(out, "px");
fs.mkdirSync(px, { recursive: true });
const png = (data, width) => sharp(data, { raw: { width, height: data.length / 4 / width, channels: 4 } }).png().toBuffer();
const kb = (f) => `${Math.round(fs.statSync(f).size / 1024)} KB`;

/** Hard-edged pixels, few colours, and an ink outline where asked. */
async function pixels(image, width, height, file, outline) {
  const { data } = await sharp(await sharp(image).resize({ width: width * 2, height: height * 2, fit: "fill", kernel: "mitchell" }).modulate({ saturation: 1.15 }).png().toBuffer()).resize({ width, height, fit: "fill", kernel: "nearest" }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const solid = (x, y) => x >= 0 && y >= 0 && x < width && y < height && data[(y * width + x) * 4 + 3] > 150;
  const next = Buffer.from(data);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const i = (y * width + x) * 4;
    if (solid(x, y)) { for (let c = 0; c < 3; c++) next[i + c] = Math.min(255, Math.round(data[i + c] / 28) * 28); next[i + 3] = 255; }
    else if (outline && (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1))) { next.set([42, 23, 48, 255], i); }
    else next.fill(0, i, i + 4);
  }
  await sharp(next, { raw: { width, height, channels: 4 } }).webp({ lossless: true, effort: 6 }).toFile(file);
}

const acts = {};
for (const f of fs.readdirSync(input)) { const m = f.match(/^k-(\w+)-(\d)\.rgba$/); if (m) (acts[m[1]] ??= [])[m[2]] = path.join(input, f); }
for (const [act, files] of Object.entries(acts)) {
  if (files.filter(Boolean).length !== 8) { console.log("waiting on", act); continue; }
  const raw = files.map((f) => fs.readFileSync(f)), width = Math.round(Math.sqrt(raw[0].length / 4 / 1.3)), height = raw[0].length / 4 / width;
  for (const r of raw) for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) { // let the floor shadow fade out before the edge
    const a = (y * width + x) * 4 + 3, d = Math.min(x, width - 1 - x, height - 1 - y);
    if (r[a] < 60) r[a] = Math.max(0, (r[a] - 14) * 1.3);
    if (r[a] < 200 && d < width / 4) r[a] *= (d / (width / 4)) ** 1.5;
    else if (d < 6) r[a] *= d / 6;
  }
  const image = await png(Buffer.concat(raw), width), file = path.join(out, `k-${act}.webp`);
  await sharp(image).webp({ quality: 78, alphaQuality: 80, effort: 6 }).toFile(file);
  await pixels(image, 72, 94 * 8, path.join(px, `k-${act}.webp`), true);
  console.log(act, `${width}x${height}`, kb(file), kb(path.join(px, `k-${act}.webp`)));
}

if (fs.existsSync(path.join(input, "abc.rgba"))) {
  const abc = fs.readFileSync(path.join(input, "abc.rgba")), W = 1700;
  for (let i = 0; i < abc.length; i += 4) { // pale, with the dents pushed darker, so any tint keeps its shape
    const l = Math.pow((abc[i] * 0.3 + abc[i + 1] * 0.5 + abc[i + 2] * 0.2) / 255, 1.45) * 268;
    abc[i] = abc[i + 1] = abc[i + 2] = Math.min(255, l);
  }
  const image = await png(abc, W), file = path.join(out, "letters.webp");
  await sharp(image).webp({ quality: 74, alphaQuality: 85, effort: 6 }).toFile(file);
  await pixels(image, 340, 283, path.join(px, "letters.webp"), false);
  console.log("letters", kb(file), kb(path.join(px, "letters.webp")));
}

const PIECES = { mic: 48, ball: 48, books: 56, pencil: 48, envelope: 48, paper: 48, tree: 56, camera: 48, clock: 48, heart: 44, candle: 44, name: 210, bounce: 28, "hero-rest": 110, "hero-press": 110 };
for (const [name, width] of Object.entries(PIECES)) {
  const file = path.join(out, `${name}.webp`), m = await sharp(file).metadata(), frames = Math.round(m.height / m.width) || 1;
  await pixels(await sharp(file).png().toBuffer(), width, Math.round((m.height / m.width) * width), path.join(px, `${name}.webp`), !name.startsWith("name"));
}
console.log("pixel pieces", Object.keys(PIECES).length);

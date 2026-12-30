// Packs the raw renders from clay.c into the WebP files the site serves.
//
//   node scripts/clay/render.mjs <folder of .rgba files>
//
// name-<frame>.rgba files with the same name become one vertical strip, which the
// browser flips through with CSS steps(). Files named hero-*.rgba stay separate, and
// the four hero ball poses (ball layer, any order of heights) are cut out and lined up
// by their lowest point in bounce.webp, so CSS alone decides how high the ball is.
// A few pinholes in the first and third name frames were filled by hand before packing.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const input = process.argv[2];
if (!input) throw new Error("Usage: node scripts/clay/render.mjs <folder>");
const out = path.resolve("artifacts/kiminou/public/clay");
fs.mkdirSync(out, { recursive: true });

// Width each piece was rendered at, and the widths to publish.
const WIDTHS = { hero: [760, [760, 480]], sprite: [760, [190]], name: [1200, [1200, 640]], btn: [560, [560]], slab: [800, [800]] };
const PROP = [420, [420, 210]];
const kind = (name) => (name.startsWith("hero") ? "hero" : name === "bounce" ? "sprite" : WIDTHS[name.split("-")[0]] ? name.split("-")[0] : "prop");

const groups = new Map();
for (const file of fs.readdirSync(input).filter((f) => f.endsWith(".rgba"))) {
  const [, base, frame] = file.match(/^(.*)-(\w+)\.rgba$/);
  const name = base === "hero" ? `hero-${frame}` : base;
  if (!groups.has(name)) groups.set(name, []);
  groups.get(name).push({ frame, file: path.join(input, file) });
}

/** Fades the last few pixels so a soft shadow never ends in a straight line. */
function feather(raw, width, height, edge) {
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const a = (y * width + x) * 4 + 3;
    if (raw[a] < 48) raw[a] = Math.max(0, (raw[a] - 14) * 1.41); // drop the last trace of floor
    const d = Math.min(x, width - 1 - x, y, height - 1 - y);
    if (d < edge) raw[a] *= d / edge;
  }
}

/** Cuts a 190px square whose bottom edge is the lowest visible pixel of the ball. */
function cutBall(raw, width) {
  let bottom = raw.length / 4 / width - 1;
  const visible = (y) => { for (let x = 0; x < width; x++) if (raw[(y * width + x) * 4 + 3] > 40) return true; return false; };
  while (!visible(bottom)) bottom--;
  const cell = Buffer.alloc(190 * 190 * 4);
  for (let row = 0; row < 190; row++) {
    const y = bottom - 189 + row;
    if (y >= 0) raw.copy(cell, row * 190 * 4, (y * width + 277) * 4, (y * width + 277 + 190) * 4);
  }
  return cell;
}

for (const [name, frames] of groups) {
  frames.sort((a, b) => a.frame.localeCompare(b.frame, "en", { numeric: true }));
  let [width, targets] = WIDTHS[kind(name)] ?? PROP;
  let raw = frames.map(({ file }) => fs.readFileSync(file));
  if (name === "bounce") { raw = raw.map((r) => cutBall(r, width)); width = 190; }
  const height = raw[0].length / 4 / width;
  if (["hero", "prop"].includes(kind(name))) raw.forEach((r) => feather(r, width, height, Math.round(width / 11)));
  const strip = Buffer.concat(raw);
  const image = await sharp(strip, { raw: { width, height: height * raw.length, channels: 4 } }).png().toBuffer();
  for (const target of targets) {
    const h = Math.round((height * target) / width);
    await sharp(image)
      .resize({ width: target, height: h * raw.length, fit: "fill" })
      .webp({ quality: 80, alphaQuality: 80, effort: 6 })
      .toFile(path.join(out, `${name}${target === targets[0] ? "" : `-${target}`}.webp`));
  }
  const bytes = targets.map((t, i) => fs.statSync(path.join(out, `${name}${i ? `-${t}` : ""}.webp`)).size);
  console.log(name, `${width}x${height}, ${raw.length} poses,`, bytes.map((b) => `${Math.round(b / 1024)} KB`).join(", "));
}

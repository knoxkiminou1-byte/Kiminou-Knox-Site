// Packs the film sets, the radio and the flat pieces, each with a pixel version.
//   node scripts/clay/sets.mjs <folder of .rgba files>
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const input = process.argv[2], out = path.resolve("artifacts/kiminou/public/clay"), px = path.join(out, "px");
fs.mkdirSync(px, { recursive: true });
const ASPECT = { set: 0.44, radio: 0.64, knob: 1, vinyl: 1, moon: 1, cloud: 0.5, drape: 1.1 };
const WIDTH = { set: 1500, radio: 900, knob: 300, vinyl: 560, moon: 300, cloud: 460, drape: 640 };
const PIXELS = { set: 352, radio: 148, knob: 28, vinyl: 80, moon: 40, cloud: 58, drape: 88 };

const pieces = new Map();
for (const f of fs.readdirSync(input).sort()) {
  const m = f.match(/^(s-)?(\w+)-(\d)\.rgba$/);
  if (!m || m[2] === "ground") continue;
  const name = m[1] ? `set-${m[2]}` : m[2];
  pieces.set(name, [...(pieces.get(name) ?? []), path.join(input, f)]);
}
for (const [name, files] of pieces) {
  const kind = name.startsWith("set-") ? "set" : name, raw = files.map((f) => fs.readFileSync(f));
  const width = Math.round(Math.sqrt(raw[0].length / 4 / ASPECT[kind])), height = raw[0].length / 4 / width, w = WIDTH[kind], h = Math.round((w * height) / width) * raw.length;
  const image = await sharp(Buffer.concat(raw), { raw: { width, height: height * raw.length, channels: 4 } }).median(3).png().toBuffer();
  const save = async (to, file, quality) => { await sharp(image).resize({ width: to, height: Math.round((h * to) / w), fit: "fill" }).webp({ quality, alphaQuality: 80, effort: 6 }).toFile(path.join(out, file)); return `${Math.round(fs.statSync(path.join(out, file)).size / 1024)} KB`; };
  const sizes = [await save(w, `${name}.webp`, kind === "set" ? 72 : 80)];
  if (kind === "set") sizes.push(await save(1100, `${name}-1100.webp`, 72));
  const pw = PIXELS[kind], ph = Math.round((h * pw) / w), { data } = await sharp(image).resize({ width: pw, height: ph, fit: "fill" }).modulate({ saturation: 1.15 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) { for (let c = 0; c < 3; c++) data[i + c] = Math.min(255, Math.round(data[i + c] / 28) * 28); data[i + 3] = data[i + 3] > 130 ? 255 : 0; }
  await sharp(data, { raw: { width: pw, height: ph, channels: 4 } }).webp({ lossless: true, effort: 6 }).toFile(path.join(px, `${name}.webp`));
  console.log(name, `${width}x${height}`, files.length, sizes.join(", "));
}

// The table everything sits on: one lit patch, evened out and mirrored so it tiles.
const patch = path.join(input, "ground-0.rgba");
if (fs.existsSync(patch)) {
  const raw = fs.readFileSync(patch), side = Math.sqrt(raw.length / 4), grey = await sharp(raw, { raw: { width: side, height: side, channels: 4 } }).removeAlpha().toColourspace("b-w").png().toBuffer();
  const blur = await sharp(grey).blur(side / 7).toColourspace("b-w").raw().toBuffer(), fine = await sharp(grey).blur(1.2).toColourspace("b-w").raw().toBuffer(), tile = Buffer.alloc(side * side * 4);
  if (fine.length !== side * side) throw new Error(`ground has ${fine.length / side / side} channels`);
  for (let y = 0; y < side * 2; y++) for (let x = 0; x < side * 2; x++) {
    const i = Math.min(y, side * 2 - 1 - y) * side + Math.min(x, side * 2 - 1 - x);
    tile[y * side * 2 + x] = Math.max(0, Math.min(255, 238 + (fine[i] - blur[i]) * 0.55));
  }
  await sharp(tile, { raw: { width: side * 2, height: side * 2, channels: 1 } }).webp({ quality: 78, effort: 6 }).toFile(path.join(out, "ground.webp"));
  console.log("ground", side * 2, `${Math.round(fs.statSync(path.join(out, "ground.webp")).size / 1024)} KB`);
}

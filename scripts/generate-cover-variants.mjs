// Small WebP copies of the book covers for on-page use. Run after a cover changes:
//   node scripts/generate-cover-variants.mjs
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const pub = path.join(process.cwd(), "artifacts/kiminou/public");
const books = JSON.parse(fs.readFileSync(path.join(pub, "../src/content/books.json"), "utf8"));
const out = path.join(pub, "covers/web");
fs.mkdirSync(out, { recursive: true });
for (const book of books) {
  if (book.cover.endsWith(".svg")) continue;
  for (const width of [320, 640]) {
    const info = await sharp(path.join(pub, book.cover)).resize({ width }).webp({ quality: 80 }).toFile(path.join(out, `${book.id}-${width}.webp`));
    console.log(book.id, info.width, info.height, info.size);
  }
}

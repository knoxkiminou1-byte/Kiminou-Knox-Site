import type { CSSProperties } from "react";
import letters from "@/content/clayLetters.json";

const GLYPHS = letters as unknown as Record<string, [x: number, y: number, w: number, left: number, advance: number]>;
export type Tint = "tomato" | "court" | "plum" | "sky" | "paper";
const TINTS: Tint[] = ["tomato", "court", "plum", "sky"];

/** Words set in sculpted letters. The real text stays in the page for readers, search and copying. */
export default function ClayText({ text, tint }: { text: string; tint?: Tint }) {
  const color = tint ?? TINTS[[...text].reduce((n, ch) => n + ch.charCodeAt(0), 0) % TINTS.length];
  let n = 0;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" data-anim className={`clay clay-${color}`}>
        {text.split(/\s+/).map((word, w) => (
          <span key={w}>{w > 0 && " "}<span className="clay-word">
            {[...word].map((ch) => {
              const glyph = GLYPHS[ch], i = n++;
              if (!glyph) return <span key={i}>{ch}</span>;
              const [x, y, width, left, advance] = glyph;
              return <i key={i} style={{ "--x": x, "--y": y, "--w": width, "--l": left, "--a": advance, "--i": i, "--r": `${((i * 37) % 7) - 3}deg` } as CSSProperties} />;
            })}
          </span></span>
        ))}
      </span>
    </>
  );
}

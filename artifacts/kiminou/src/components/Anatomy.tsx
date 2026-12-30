import { useState } from "react";
import Kiminou from "@/components/clay/Kiminou";
import { H2, Slab } from "@/components/clay/kit";
import { EPISODES } from "@/lib/episodes";

const PARTS = [
  { name: "Vision and voice", x: 49, y: 11, text: `I speak, I back young people, and I host KimYaps, ${EPISODES.length} episodes and counting. The voice carries the work.` },
  { name: "Faith and spirit", x: 51, y: 42, text: "The Spirit of Solomon. Our Father? I wrestle with God in both of them, and I count the wrestling as devotion." },
  { name: "Literary foundation", x: 47, y: 52, text: "Ten published books. I came to poetry as a way to survive." },
  { name: "The written works", x: 72, y: 53, text: "From Poems from a Black Boy to Kiminou's World of Imagination, each book is a chapter of a life I'm still living." },
  { name: "Athletic career", x: 45, y: 76, text: "6'7\", multi-sport, with time at Cristo Rey De La Salle. The discipline that fills a page fills a gym." },
];

/** Tap a part of the clay figure to read what it stands for. */
export default function Anatomy() {
  const [open, setOpen] = useState(0);
  return (
    <section className="wrap section grid items-center gap-x-14 gap-y-8 md:grid-cols-[.8fr_1fr]" aria-labelledby="anatomy">
      <div className="relative mx-auto w-72 md:w-full md:max-w-md">
        <Kiminou act="wave" decorative />
        {PARTS.map((p, i) => <button key={p.name} type="button" className="pin" style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-label={p.name} aria-pressed={i === open} onClick={() => setOpen(i)} />)}
      </div>
      <div>
        <H2 id="anatomy">The anatomy of Kiminou Knox</H2>
        <div role="group" aria-label="Parts" className="moves mt-6 flex flex-wrap gap-x-6">
          {PARTS.map((p, i) => <button key={p.name} type="button" className="nav-link min-h-11" aria-pressed={i === open} onClick={() => setOpen(i)}>{p.name}</button>)}
        </div>
        <Slab className="mt-6 max-w-xl"><div aria-live="polite" className="min-h-28"><h3>{PARTS[open].name}</h3><p className="mt-2">{PARTS[open].text}</p></div></Slab>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { H2, Out, Slab } from "@/components/clay/kit";
import { POEMS } from "@/content/readAloud";

/** Puts a poem on the turntable: your device reads it and each line lights up as it's spoken. */
export default function RecordPlayer() {
  const [index, setIndex] = useState(0);
  const [line, setLine] = useState(-1);
  const run = useRef(0);
  const poem = POEMS[index], playing = line >= 0;
  const stop = () => { run.current++; window.speechSynthesis?.cancel(); setLine(-1); };
  useEffect(() => () => { run.current++; window.speechSynthesis?.cancel(); }, []);

  const start = () => {
    stop();
    const mine = run.current, voice = window.speechSynthesis;
    const read = (i: number) => {
      if (mine !== run.current) return;
      if (i >= poem.lines.length) { setLine(-1); return; }
      if (!poem.lines[i]) { setTimeout(() => read(i + 1), 450); return; }
      setLine(i);
      if (!voice) { setTimeout(() => read(i + 1), 1500); return; }
      const words = new SpeechSynthesisUtterance(poem.lines[i]);
      words.rate = 0.88; words.pitch = 0.92; words.onend = () => read(i + 1); words.onerror = () => mine === run.current && setLine(-1);
      voice.speak(words);
    };
    read(0);
  };
  return (
    <Slab tone="plum">
      <div className="grid items-start gap-x-12 gap-y-8 md:grid-cols-[.8fr_1fr]">
        <div>
          <H2>Hear the poems</H2>
          <p className="mt-3">Three from <Link href="/books/poems-black-boy" className="link hover:!text-marigold">Poems from a Black Boy</Link>. Your device reads them, and each line lights up as it's spoken.</p>
          <button type="button" className={`record ${playing ? "spin" : ""}`} data-anim onClick={playing ? stop : start} aria-label={playing ? `Stop ${poem.title}` : `Play ${poem.title}`} />
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-4 pl-2">
            <button type="button" className="btn" onClick={playing ? stop : start}>{playing ? "Stop" : "Play it"}</button>
            <span className="self-center"><Out href="https://www.amazon.com/Poems-Black-Boy-Kiminou-Knox/dp/B0FK8WPQR2">Get the book</Out></span>
          </div>
          <div role="group" aria-label="Poems" className="moves mt-4 flex flex-wrap gap-x-6">
            {POEMS.map((p, i) => <button key={p.title} type="button" className="nav-link min-h-11" aria-pressed={i === index} onClick={() => { stop(); setIndex(i); }}>{p.title}</button>)}
          </div>
        </div>
        <div>
          <h3 className="!text-3xl">{poem.title}</h3>
          <p className="lyrics mt-5">{poem.lines.map((text, i) => <span key={i} className={i === line ? "now" : ""}>{text || "\u00a0"}</span>)}</p>
        </div>
      </div>
    </Slab>
  );
}

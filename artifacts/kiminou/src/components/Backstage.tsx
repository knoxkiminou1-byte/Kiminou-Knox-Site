import { useState } from "react";
import ClayText from "@/components/clay/ClayText";
import Kiminou from "@/components/clay/Kiminou";
import Scene from "@/components/clay/Scene";

const NOTES = ["Remember the opening. Slow down.", "Eye contact first 30 seconds.", "They're here for you.", "Breathe. The room can wait."];
const crowd = (n: number) => (n >= 100 ? "Encore" : n >= 76 ? "Standing ovation" : n >= 51 ? "Sustained applause" : n >= 26 ? "Scattered applause" : "Polite silence");

/** The minute before a talk: notes taped to the curtain, then the walk out. */
export default function Backstage() {
  const [out, setOut] = useState(false);
  const [claps, setClaps] = useState(0);
  return (
    <div id="backstage" className={`backstage ${out ? "is-out" : ""}`}>
      <Scene set="stage" figure={<Kiminou act={!out ? "read" : claps >= 76 ? "wave" : "talk"} decorative />}>
        {out && <>
          <p className="font-display text-4xl" aria-live="polite">{crowd(claps)}</p>
          <div className="meter mt-4" aria-hidden="true"><i style={{ width: `${Math.max(4, claps)}%` }} /></div>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4 pl-2">
            <button type="button" className="btn" onClick={() => setClaps((n) => Math.min(100, n + 9))}>Clap</button>
            <button type="button" className="link min-h-11" onClick={() => { setOut(false); setClaps(0); }}>Back behind the curtain</button>
          </div>
        </>}
      </Scene>
      <div className="drape drape-l" aria-hidden="true" /><div className="drape drape-r" aria-hidden="true" />
      {!out && (
        <div className="notes wrap">
          <h2><ClayText text="Backstage" tint="paper" /></h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">{NOTES.map((n) => <li key={n} className="slab note">{n}</li>)}</ul>
          <p className="mt-6 text-2xl font-semibold">The room is full.</p>
          <button type="button" className="btn ml-2 mt-4" onClick={() => setOut(true)}>Go on</button>
        </div>
      )}
    </div>
  );
}

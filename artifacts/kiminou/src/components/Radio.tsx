import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { usePodcastPlayer } from "@/components/PodcastPlayer";
import Kiminou from "@/components/clay/Kiminou";
import { H2, Out, Slab } from "@/components/clay/kit";
import { EPISODES } from "@/lib/episodes";

type Station = { freq: number; name: string; plays: string; stream?: string; site?: string };
const STREAMTHEWORLD = "https://playerservices.streamtheworld.com/api/livestream-redirect";
const STATIONS: Station[] = [
  { freq: 88.5, name: "KQED", plays: "public radio", stream: "https://streams.kqed.org/kqedradio", site: "https://www.kqed.org/radio" },
  { freq: 94.9, name: "Wild", plays: "hip-hop and R&B", stream: "https://stream.revma.ihrhls.com/zc305", site: "https://wild949.iheart.com/" },
  { freq: 97.3, name: "KimYaps", plays: "my podcast" },
  { freq: 102.9, name: "KBLX", plays: "R&B and soul", stream: `${STREAMTHEWORLD}/KBLXFM.mp3`, site: "https://www.kblx.com/" },
  { freq: 107.7, name: "The Bone", plays: "rock", stream: `${STREAMTHEWORLD}/KSANFM.mp3`, site: "https://www.1077thebone.com/" },
];
const near = (f: number) => STATIONS.reduce((a, b) => (Math.abs(b.freq - f) < Math.abs(a.freq - f) ? b : a));
const at = (f: number) => { const s = near(f); return Math.abs(s.freq - f) < 0.25 ? s : undefined; };

/** Radio static: a loop of filtered noise that thins out near a station. */
function makeStatic() {
  const ctx = new AudioContext(), size = ctx.sampleRate * 2, buffer = ctx.createBuffer(1, size, ctx.sampleRate), data = buffer.getChannelData(0);
  for (let i = 0; i < size; i++) data[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource(), band = ctx.createBiquadFilter(), gain = ctx.createGain();
  noise.buffer = buffer; noise.loop = true; band.type = "bandpass"; band.Q.value = 0.8; gain.gain.value = 0;
  noise.connect(band).connect(gain).connect(ctx.destination); noise.start();
  return {
    to(freq: number, on: boolean) {
      const away = Math.min(1, Math.abs(near(freq).freq - freq) / 2);
      void ctx.resume();
      band.frequency.setTargetAtTime(3000 - away * 2000, ctx.currentTime, 0.1);
      gain.gain.setTargetAtTime(on && !at(freq) ? 0.03 + away * 0.09 : 0, ctx.currentTime, 0.08);
    },
    close: () => void ctx.close(),
  };
}

export default function Radio() {
  const { play } = usePodcastPlayer();
  const [freq, setFreq] = useState(91.5);
  const [on, setOn] = useState(false);
  const [trouble, setTrouble] = useState(false);
  const live = useRef<HTMLAudioElement>(null);
  const hiss = useRef<ReturnType<typeof makeStatic> | null>(null);
  const dial = useRef<HTMLInputElement>(null);
  const grab = useRef<{ angle: number; freq: number } | null>(null);
  const station = at(freq), latest = EPISODES[0];
  useEffect(() => () => hiss.current?.close(), []);

  /** Everything audible happens here, straight from a tap, so browsers allow the sound. */
  const tune = (to: number, power = on) => {
    const next = Math.round(Math.min(108, Math.max(88, to)) * 10) / 10, found = at(next), changed = found !== station || power !== on;
    setFreq(next); setOn(power);
    if (power && !hiss.current) { try { hiss.current = makeStatic(); } catch { /* no Web Audio: the stations still play */ } }
    hiss.current?.to(next, power);
    if (!changed) return;
    setTrouble(false);
    document.querySelectorAll("audio").forEach((a) => a.pause());
    const el = live.current;
    if (!el) return;
    if (power && found?.stream) { el.src = found.stream; el.volume = 0.8; void el.play().catch((e: Error) => { if (e.name !== "AbortError") setTrouble(true); }); }
    else el.removeAttribute("src");
    if (power && found && !found.stream) play(latest);
  };
  // Someone can turn the dial before this code has loaded: start from wherever they left it.
  useEffect(() => { const left = Number(dial.current?.value); if (left && left !== freq) tune(left, true); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const angle = (e: PointerEvent<HTMLElement>) => { const r = e.currentTarget.getBoundingClientRect(); return (Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) * 180) / Math.PI; };
  const turn = (e: PointerEvent<HTMLElement>) => {
    if (!grab.current) return;
    const a = angle(e), d = ((a - grab.current.angle + 540) % 360) - 180, to = grab.current.freq + (d / 264) * 20;
    grab.current = { angle: a, freq: Math.min(108, Math.max(88, to)) };
    tune(to, true);
  };
  const off = Math.abs(freq - 97.3);

  return (
    <div id="radio">
    <Slab tone="lilac">
      <H2 tint="plum">Tune in to KimYaps FM</H2>
      <p className="mt-3 max-w-xl">Turn the dial. I'm at 97.3, and the other stations are real Bay Area radio, live.</p>
      <div className="mt-6 grid items-end gap-x-6 gap-y-4 md:grid-cols-[1fr_15rem] lg:grid-cols-[1fr_19rem]">
        <div data-anim className={`radio ${on && station ? "radio-on" : ""}`}>
          <div className="band">
            {STATIONS.map((s) => <i key={s.freq} style={{ left: `${((s.freq - 88) / 20) * 100}%` }} className={s === station ? "lit" : ""} />)}
            <input ref={dial} type="range" min={88} max={108} step={0.1} value={freq} onChange={(e) => tune(Number(e.target.value), true)} aria-label="Radio dial" aria-valuetext={`${freq.toFixed(1)} FM${station ? `, ${station.name}` : ""}`} />
          </div>
          <span
            className="knob" aria-hidden="true" style={{ "--turn": `${((freq - 88) / 20) * 264 - 132}deg` } as CSSProperties}
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); grab.current = { angle: angle(e), freq }; }}
            onPointerMove={turn} onPointerUp={() => (grab.current = null)} onPointerCancel={() => (grab.current = null)}
          />
        </div>
        <Kiminou act={on && station ? "dj" : on ? "shrug" : "wave"} className="mx-auto w-52 md:w-full" decorative />
      </div>
      <div className="mt-5 grid items-center gap-x-8 gap-y-4 sm:grid-cols-[auto_1fr]">
        <p className="font-display text-6xl tabular-nums" aria-hidden="true">{freq.toFixed(1)}</p>
        <p aria-live="polite" className="min-h-14 max-w-lg">
          {station
            ? trouble ? <>{station.name} won't come in right now. {station.site && <Out href={station.site}>Try their site</Out>}</>
            : <><strong>{on ? "On air:" : "Tuned to:"}</strong> {station.stream ? <>{station.name} {station.freq}, {station.plays}. {station.site && <Out href={station.site}>Station site</Out>}</> : <>KimYaps, "{latest.title}"</>}</>
            : off < 1.5 ? "I can almost hear somebody." : "Nothing but static."}
        </p>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-4 pl-2">
        <button type="button" className="btn btn-court" aria-pressed={on} onClick={() => tune(freq, !on)}>{on ? "Turn it off" : "Turn it on"}</button>
        {STATIONS.map((s) => <button key={s.freq} type="button" className="btn btn-key" aria-pressed={on && s === station} onClick={() => tune(s.freq, true)}>{s.freq.toFixed(1)}<span>{s.name}</span></button>)}
      </div>
      <audio ref={live} preload="none" onError={(e) => e.currentTarget.getAttribute("src") && setTrouble(true)} />
    </Slab>
    </div>
  );
}

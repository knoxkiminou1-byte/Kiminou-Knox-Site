import { Out } from "@/components/clay/kit";
import { HIGHLIGHTS, MEASUREMENTS, PROFILES } from "@/content/athletics";

export function Measurements() {
  return (
    <dl className="grid grid-cols-2 gap-5 lg:grid-cols-4">
      {MEASUREMENTS.map((m) => (
        <div key={m.label} className="slab !border-[20px]">
          <dt className="soft">{m.label}</dt>
          <dd className="font-display text-2xl leading-tight sm:text-3xl">{m.value}</dd>
          {m.note && <dd className="small soft">{m.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

export function Highlights() {
  return (
    <ol className="space-y-6">
      {HIGHLIGHTS.map((h) => (
        <li key={h.title} className="grid grid-cols-[4.5rem_1fr] gap-4">
          <span className="font-display text-xl">{h.year}</span>
          <div><h3>{h.title}</h3><p className="mt-1">{h.text}</p></div>
        </li>
      ))}
    </ol>
  );
}

export function ScoutingLinks() {
  return <ul className="space-y-4">{PROFILES.map((p) => <li key={p.name}><Out href={p.href}>{p.name}</Out><p>{p.text}</p></li>)}</ul>;
}

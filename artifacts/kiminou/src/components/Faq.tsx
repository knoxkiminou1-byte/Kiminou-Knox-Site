import type { ReactNode } from "react";

export default function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="faq mt-7 max-w-3xl">
      {items.map(({ q, a }) => <details key={q}><summary className="font-display text-xl">{q}</summary><p className="pb-5 pr-8">{a}</p></details>)}
    </div>
  );
}

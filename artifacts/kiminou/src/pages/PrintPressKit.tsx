import { AUTHOR_SHORT_BIO, CANONICAL_BOOK_TITLES, CATALOG_EDITION_NOTE, FORTHCOMING_PUBLICATIONS, PUBLISHED_PUBLICATIONS, RECENT_ACCEPTANCES } from "@/content/authorProfile";
import { MEASUREMENTS } from "@/content/athletics";
import { formatDate } from "@/lib/format";
import { KIMINOU_IMAGES } from "@/lib/kiminouMedia";

export default function PrintPressKit() {
  return (
    <main id="main-content" className="mx-auto min-h-screen max-w-4xl bg-white p-6 sm:p-12 [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:!text-2xl">
      <div className="no-print mb-10 flex flex-wrap items-center gap-8 pl-2">
        <button type="button" className="btn" onClick={() => window.print()}>Print / Save as PDF</button>
        <a href="/press" className="link">Back to press</a>
      </div>
      <header className="flex items-start gap-6">
        <div className="flex-1"><h1 className="!text-5xl">Kiminou Knox</h1><p className="mt-3">Author, athlete and host of KimYaps</p><p>www.kiminouknox.com</p></div>
        <img src={KIMINOU_IMAGES.officialHeadshot.src} alt={KIMINOU_IMAGES.officialHeadshot.alt} width={1152} height={1536} className="w-28 sm:w-40" />
      </header>
      <section><h2>Biography</h2><p>{AUTHOR_SHORT_BIO}</p></section>
      <section><h2>Books</h2><ol className="list-decimal pl-6">{CANONICAL_BOOK_TITLES.map((t) => <li key={t}>{t}</li>)}</ol><p className="small mt-3">{CATALOG_EDITION_NOTE}</p></section>
      <section><h2>Published &amp; Featured</h2><ul className="space-y-2">{PUBLISHED_PUBLICATIONS.map((p) => <li key={p.title + p.venue}><strong>{p.title}</strong>, {p.venue}, {formatDate(p.date)}{p.url && <a className="small block break-all underline" href={p.url}>{p.url}</a>}</li>)}</ul></section>
      <section><h2>Accepted &amp; Forthcoming</h2>
        <ul className="space-y-2">
          {FORTHCOMING_PUBLICATIONS.map((p) => <li key={p.title}><strong>{p.title}</strong>, {p.venue}, scheduled for {formatDate(p.date)}</li>)}
          {RECENT_ACCEPTANCES.flatMap((g) => g.titles.map((t) => <li key={g.venue + t}><strong>{t}</strong>, {g.venue}, accepted {g.acceptedOn}, no publication date yet</li>))}
        </ul>
      </section>
      <section><h2>Athletics</h2><p>{MEASUREMENTS.map((m) => `${m.label}: ${m.value}${m.note ? ` (${m.note})` : ""}`).join(". ")}. College not announced.</p></section>
      <section><h2>Contact</h2><p>www.kiminouknox.com/contact</p></section>
    </main>
  );
}

import { useState } from "react";
import { Link } from "wouter";
import { FAMILY_PEOPLE } from "@/components/FamilyDirectory";
import { Page, PageHead } from "@/components/clay/kit";
import { FORTHCOMING_PUBLICATIONS, PUBLISHED_PUBLICATIONS, RECENT_ACCEPTANCES } from "@/content/authorProfile";
import { publishedBlogPosts } from "@/content/blogContent";
import { SAMPLE_POEMS } from "@/content/samples";
import { BOOKS, bookById } from "@/lib/books";
import { EPISODES } from "@/lib/episodes";
import { formatDate } from "@/lib/format";
import { useQueryParam } from "@/lib/useQueryParam";

type Item = { title: string; kind: string; detail: string; href: string };
const q = encodeURIComponent;
const ITEMS: Item[] = [
  ...[
    ["Bio", "Who I am, plus a short bio to reprint", "/author"], ["Recruiting", "Measurements, career and contact for coaches", "/sports/recruiting"],
    ["Family archive", "Knox and McNair family history", "/author#lineage"], ["KimYaps", "Podcast episodes and transcripts", "/podcast"],
    ["Press", "Bio, photos, published and forthcoming work", "/press"], ["Speaking", "Talks for schools and teams", "/speaking"],
    ["Contact", "Write to me", "/contact"], ["Reading list", "Books I recommend", "/reading-list"], ["Now", "What I'm doing these days", "/now"],
  ].map(([title, detail, href]) => ({ title, detail, href, kind: "Pages" })),
  ...BOOKS.map((b) => ({ title: b.title, kind: "Books", detail: `${b.description} ${b.themes.join(", ")}`, href: `/books/${b.id}` })),
  ...Object.entries(SAMPLE_POEMS).flatMap(([id, poems]) => poems.map((p) => ({ title: p.title, kind: "Poems", detail: `From ${bookById(id)?.title}`, href: `/books/${id}#poems` }))),
  ...PUBLISHED_PUBLICATIONS.map((p) => ({ title: p.title, kind: "Publications", detail: `${p.type}, ${p.venue}, ${formatDate(p.date)}`, href: `/press?q=${q(p.title)}#literary-archive` })),
  ...FORTHCOMING_PUBLICATIONS.map((p) => ({ title: p.title, kind: "Publications", detail: `Forthcoming in ${p.venue}`, href: `/press?q=${q(p.title)}#forthcoming` })),
  ...RECENT_ACCEPTANCES.flatMap((g) => g.titles.map((t) => ({ title: t, kind: "Publications", detail: `Forthcoming in ${g.venue}, accepted ${g.acceptedOn}`, href: `/press?q=${q(t)}#forthcoming` }))),
  ...publishedBlogPosts.map((p) => ({ title: p.title, kind: "Essays", detail: p.excerpt ?? "", href: `/blog/${p.slug}` })),
  ...EPISODES.map((e) => ({ title: e.title, kind: "Episodes", detail: e.description, href: `/podcast?q=${q(e.title)}#episodes-heading` })),
  ...FAMILY_PEOPLE.map((p) => ({ title: p.name, kind: "Family", detail: `${p.relation}. ${p.note}`, href: `/author?relative=${q(p.name)}#family-directory` })),
];
const KINDS = ["Everything", ...new Set(ITEMS.map((item) => item.kind))];

export default function SiteSearch() {
  const [query, setQuery] = useQueryParam("q");
  const [kind, setKind] = useState("Everything");
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = ITEMS.filter((p) => (kind === "Everything" || p.kind === kind) && words.every((w) => `${p.title} ${p.detail}`.toLowerCase().includes(w)));
  return (
    <Page>
      <PageHead title="Search" />
      <div className="wrap max-w-4xl pb-20">
        <div className="flex flex-wrap items-end gap-5">
          <label className="field grow">Find a book, poem, person, essay or episode<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
          <label className="field">In<select value={kind} onChange={(e) => setKind(e.target.value)}>{KINDS.map((k) => <option key={k}>{k}</option>)}</select></label>
        </div>
        <p aria-live="polite" className="soft mt-5">{results.length} {results.length === 1 ? "result" : "results"}</p>
        <ul className="mt-6 space-y-6">
          {results.map((p) => (
            <li key={p.kind + p.title + p.href}>
              <h2 className="!text-xl"><Link href={p.href} className="underline">{p.title}</Link></h2>
              <p className="line-clamp-2">{p.detail}</p>
            </li>
          ))}
        </ul>
        {!results.length && <p>Nothing found. Try one word, or search everything.</p>}
      </div>
    </Page>
  );
}

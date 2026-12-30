import { useState } from "react";
import { Link } from "wouter";
import { H2, Btn, Out, Page, PageHead, Photo, Slab } from "@/components/clay/kit";
import { AUTHOR_SHORT_BIO, FORTHCOMING_PUBLICATIONS, PUBLISHED_PUBLICATIONS, RECENT_ACCEPTANCES } from "@/content/authorProfile";
import { PROFILES } from "@/content/athletics";
import { pressKitText } from "@/content/pressKit";
import { downloadText, formatDate } from "@/lib/format";
import { pickImages } from "@/lib/kiminouMedia";
import { SITE_SOCIAL_LINKS } from "@/lib/seo";
import { useQueryParam } from "@/lib/useQueryParam";

const PHOTOS = pickImages("officialHeadshot", "closePortraitBlackShirt", "outdoorDocuments", "taunHallEvent", "chessStrategy", "basketballMediaPortrait");

export default function Press() {
  const [query, setQuery] = useQueryParam("q");
  const [kind, setKind] = useState("all");
  const has = (...values: string[]) => values.join(" ").toLowerCase().includes(query.trim().toLowerCase());
  const published = PUBLISHED_PUBLICATIONS.filter((p) => has(p.title, p.venue, p.type, formatDate(p.date)) && (kind === "all" || (p.type === "Poem") === (kind === "poems")));
  const upcoming = kind === "other" ? [] : [
    ...FORTHCOMING_PUBLICATIONS.map((p) => ({ title: p.title, venue: p.venue, when: `Scheduled for ${formatDate(p.date)}` })),
    ...RECENT_ACCEPTANCES.flatMap((g) => g.titles.map((title) => ({ title, venue: g.venue, when: `Accepted ${g.acceptedOn}, no publication date yet` }))),
  ].filter((p) => has(p.title, p.venue, p.when));
  return (
    <Page>
      <PageHead title="Press" set="stage" act="talk" testId="press-heading">
        <p>A bio, photos and links you can use, plus everything I've published outside the books.</p>
      </PageHead>
      <div className="wrap flex flex-wrap gap-x-8 gap-y-5 pb-14 pl-2">
        <button type="button" className="btn" onClick={() => downloadText("kiminou-knox-press-kit.txt", pressKitText())}>Download press kit</button>
        <Btn href="/press/print" tone="court">Printable version</Btn>
      </div>

      <section className="wrap grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <div><H2>Short bio</H2><p className="mt-4 max-w-xl">{AUTHOR_SHORT_BIO}</p></div>
        <div>
          <H2>Recognition</H2>
          <p className="mt-4">Top Essay Finalist at the 2025 Miles Hall Foundation Youth Summit, for an essay on youth advocacy and mental health. It was picked as the top essay from the Breaking Barriers Youth Summit in February 2025.</p>
          <p className="mt-2"><Out href="https://www.themileshallfoundation.org/post/youth-summit-essay-finalist">Read the announcement</Out></p>
        </div>
      </section>

      <section id="literary-archive" className="wrap section" aria-labelledby="published">
        <Slab>
          <H2 id="published">Published &amp; Featured</H2>
          <div className="mt-6 flex flex-wrap items-end gap-5">
            <label className="field grow sm:max-w-sm">Search literary records<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Title or magazine" /></label>
            <label className="field">Show<select value={kind} onChange={(e) => setKind(e.target.value)}><option value="all">Everything</option><option value="poems">Poems</option><option value="other">Features and memberships</option></select></label>
          </div>
          <ul className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2">
            {published.map((p) => (
              <li key={p.venue + p.title}>
                <h3>{p.url ? <Out href={p.url} className="underline">{p.title}</Out> : p.title}</h3>
                <p>{p.type}, {p.venue}{p.publisher ? ` (${p.publisher})` : ""}</p>
                <p className="soft">{formatDate(p.date)}</p>
              </li>
            ))}
          </ul>
          {!published.length && <p>Nothing published matches that. Check the upcoming list below.</p>}
          <div id="forthcoming" className="mt-14">
            <H2>Accepted &amp; Forthcoming</H2>
            <ul className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
              {upcoming.map((p) => <li key={p.venue + p.title}><h3>{p.title}</h3><p>{p.venue}</p><p className="soft">{p.when}</p></li>)}
            </ul>
            {!upcoming.length && <p className="mt-4">Nothing upcoming matches that.</p>}
          </div>
        </Slab>
      </section>

      <section className="wrap" aria-labelledby="photos">
        <H2 id="photos">Photos you can use</H2>
        <ul className="mt-7 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3">
          {PHOTOS.map((image) => (
            <li key={image.id}>
              <Photo image={image} sizes="(min-width: 768px) 360px, 46vw" className="aspect-[4/5] w-full object-cover object-top" />
              <p className="mt-2"><a href={image.src} download className="link" aria-label={`Download ${image.title}`}>Download, {image.width} × {image.height}</a></p>
            </li>
          ))}
        </ul>
        <p className="mt-6"><Link href="/media" className="link">More photos</Link></p>
      </section>

      <section className="wrap section" aria-labelledby="profiles">
        <H2 id="profiles">Official profiles</H2>
        <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2">
          {[...SITE_SOCIAL_LINKS, ...PROFILES.map((p) => ({ label: p.name, href: p.href })), { label: "AAFC", href: "https://www.aafcbuilders.org/" }].map((l) => <li key={l.href}><Out href={l.href}>{l.label}</Out></li>)}
        </ul>
        <p className="mt-8">Need something else? <Link href="/contact?type=press" className="link">Write to me</Link></p>
      </section>
    </Page>
  );
}

import { Link } from "wouter";
import { Out, Page, PageHead } from "@/components/clay/kit";
import { BOOKS } from "@/lib/books";
import { formatDate } from "@/lib/format";

type Entry = { sort: string; date: string; title: string; text: string; href?: string; link?: string };

const EVENTS: Entry[] = [
  { sort: "2022", date: "2022", title: "Two sports", text: "Basketball and football." },
  { sort: "2023", date: "2023", title: "Tournament MVP, twice", text: "Most Valuable Player at the Pine Valley and Redwood Christian tournaments." },
  { sort: "2024", date: "2024", title: "Varsity captain", text: "Captained Cristo Rey De La Salle and was picked for a CaliHoop Top Team.", href: "/sports", link: "Athletic profile" },
  { sort: "2025-02", date: "February 2025", title: "Top Essay Finalist", text: "Miles Hall Foundation Youth Summit, for an essay on youth advocacy and mental health.", href: "https://www.themileshallfoundation.org/post/youth-summit-essay-finalist", link: "Read the announcement" },
  { sort: "2025-06", date: "2025", title: "Graduated from Ygnacio Valley High School", text: "Varsity basketball and football along the way." },
  { sort: "2026-11-11", date: "November 11, 2026", title: "Three poems in Ink & Echo", text: "Published by Pyrrhic Press, along with an author spotlight.", href: "/press", link: "Read them" },
  { sort: "2026-11-30", date: "November 30, 2026", title: "LogoSophia Magazine takes three poems", text: "\"My Father.\", \"Why Can't I Hear You When I Need You Most?\" and \"The First Prayer Back.\"", href: "/press#forthcoming", link: "What's coming" },
  { sort: "2026-12-01", date: "December 1, 2026", title: "Spirit Fire Review takes a poem", text: "\"Father in the Airport.\"", href: "/press#forthcoming", link: "What's coming" },
];
const ENTRIES = [
  ...EVENTS,
  ...BOOKS.map((b): Entry => ({ sort: b.datePublished, date: formatDate(b.datePublished), title: b.title, text: b.description, href: `/books/${b.id}`, link: "See the book" })),
].sort((a, b) => a.sort.localeCompare(b.sort));

export default function LegacyTimeline() {
  return (
    <Page>
      <PageHead title="Timeline" prop="clock"><p>Books, basketball and everything in between, in the order it happened.</p></PageHead>
      <div className="wrap pb-20 pt-4">
        <ol className="max-w-3xl space-y-9">
          {ENTRIES.map((e) => (
            <li key={e.sort + e.title} className="grid gap-x-10 gap-y-1 sm:grid-cols-[12rem_1fr]">
              <p className="soft sm:pt-1">{e.date}</p>
              <div>
                <h2 className="!text-2xl">{e.title}</h2>
                <p className="mt-1">{e.text}</p>
                {e.href && <p className="mt-1">{e.href.startsWith("/") ? <Link href={e.href} className="link">{e.link}</Link> : <Out href={e.href}>{e.link}</Out>}</p>}
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-14 max-w-2xl">Still going: I host <Link href="/podcast" className="link">KimYaps</Link> and serve as a director at <Out href="https://www.aafcbuilders.org/">Artists and Athletes for Change</Out>. <Link href="/now" className="link">See what I'm doing now</Link></p>
      </div>
    </Page>
  );
}

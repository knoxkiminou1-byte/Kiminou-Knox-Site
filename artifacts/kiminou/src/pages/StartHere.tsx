import { Link } from "wouter";
import { H2, Page, PageHead, Prop, type PropName } from "@/components/clay/kit";

const PATHS: { prop: PropName; title: string; href: string; text: string }[] = [
  { prop: "books", title: "You came for the poems", href: "/books", text: "Ten books, eight of them poetry. The Spirit of Solomon has three poems you can read right now." },
  { prop: "mic", title: "You'd rather listen", href: "/podcast", text: "KimYaps episodes run from about 14 to 40 minutes, on faith, relationships and the stuff we inherit." },
  { prop: "ball", title: "You're a coach", href: "/sports/recruiting", text: "Measurements, high school career and scouting profiles, on one page." },
  { prop: "envelope", title: "You have an event", href: "/speaking", text: "Three talks for schools, teams, youth programs and faith groups." },
  { prop: "paper", title: "You're writing about me", href: "/press", text: "Bio, photos, publication record and a press kit you can print." },
  { prop: "tree", title: "You knew my grandmother", href: "/author#lineage", text: "The Knox and McNair family archive, four generations back." },
];

export default function StartHere() {
  return (
    <Page>
      <PageHead title="Start here" set="street" morning act="wave"><p>I'm Kiminou Knox. I write poetry, play basketball and host a podcast. Pick whichever one brought you.</p></PageHead>
      <ul className="wrap grid gap-x-10 gap-y-14 pb-20 pt-6 sm:grid-cols-2 lg:grid-cols-3">
        {PATHS.map((path) => (
          <li key={path.href} className="prop-host">
            <Prop name={path.prop} className="-ml-4 w-40" />
            <h2 className="mt-2 !text-2xl"><Link href={path.href} className="underline">{path.title}</Link></h2>
            <p className="mt-2 max-w-sm">{path.text}</p>
          </li>
        ))}
      </ul>
      <section className="wrap pb-16" aria-labelledby="short">
        <H2 id="short">The short version</H2>
        <ul className="mt-6 max-w-2xl list-disc space-y-2 pl-6">
          <li>Ten published books</li>
          <li>Host of <Link href="/podcast" className="link">KimYaps</Link></li>
          <li>Director at Artists and Athletes for Change</li>
          <li>Miles Hall Foundation Youth Summit Top Essay Finalist, 2025</li>
          <li>Poems coming in FEED THE HOLY and North of Oxford in 2027</li>
          <li>Raised in the Bay Area</li>
        </ul>
      </section>
    </Page>
  );
}

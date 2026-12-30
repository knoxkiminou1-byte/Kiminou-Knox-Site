import { Link } from "wouter";
import Backstage from "@/components/Backstage";
import ContactForm from "@/components/ContactForm";
import Faq from "@/components/Faq";
import Radio from "@/components/Radio";
import { H2, Out, Page, PageHead, Photo, Slab } from "@/components/clay/kit";
import { KIMINOU_IMAGES } from "@/lib/kiminouMedia";
import { SITE_YOUTUBE } from "@/lib/seo";

const TALKS = [
  { title: "Discipline and Faith in Daily Practice", text: "How to build habits that hold up when things get hard. I pull from basketball, writing and prayer.", quote: "Show up. Do the work. Leave every space better than you found it.", who: "For schools, teams and faith groups" },
  { title: "Black Boy Voice and the Cost of Silence", text: "An honest conversation about identity, pressure and tenderness, and the words a lot of young men never get handed.", quote: "The most dangerous thing you can do is stay silent when you have something real to say.", who: "For youth programs, schools and community groups" },
  { title: "Building Creative Work That Lasts", text: "For young people who make things: how to practice, finish a project, share it, and keep your integrity online.", quote: "Prepare seriously. Stay close to the people you serve. Finish what you start.", who: "For youth programs, schools and community groups" },
];

export default function Speaking() {
  return (
    <Page>
      <PageHead title="Speaking" set="stage" act="talk">
        <p>I talk with schools, teams and communities about writing, discipline and faith.</p>
      </PageHead>
      <section className="wrap grid items-start gap-12 pt-4 md:grid-cols-[1fr_.6fr]" aria-labelledby="talks">
        <div>
          <H2 id="talks">Three talks</H2>
          <div className="mt-6 space-y-9">
            {TALKS.map((talk) => <article key={talk.title}><h3>{talk.title}</h3><p className="mt-2 max-w-xl">{talk.text}</p><blockquote className="mt-3 max-w-xl font-display text-xl">"{talk.quote}"</blockquote><p className="soft mt-2">{talk.who}</p></article>)}
          </div>
        </div>
        <figure>
          <Photo image={KIMINOU_IMAGES.taunHallEvent} sizes="(min-width: 768px) 380px, 80vw" className="w-full max-w-sm" />
          <figcaption className="soft small mt-3">With Taun Hall at a youth summit, 2025. <Out href={SITE_YOUTUBE}>More on YouTube</Out></figcaption>
        </figure>
      </section>
      <section className="wrap section" aria-labelledby="book">
        <Slab className="mx-auto max-w-3xl">
          <H2 id="book">Book a talk</H2>
          <p className="mb-7 mt-3">Tell me about the event, the audience, and what you want people to leave with.</p>
          <ContactForm initial="speaking" fixed />
        </Slab>
      </section>
      <Backstage />
      <section className="wrap pt-16" aria-label="KimYaps radio">
        <p className="mb-5">Want to hear how I sound first? Try the radio, or <Link href="/podcast" className="link">see every KimYaps episode</Link>.</p>
        <Radio />
      </section>
      <section className="wrap section" aria-labelledby="faq">
        <H2 id="faq">Before you book</H2>
        <Faq items={[
          { q: "What kinds of events do you do?", a: "School assemblies, team events, youth programs, community gatherings, and conversations at churches and faith groups." },
          { q: "What does a talk cover?", a: "Usually some mix of discipline, identity, faith, writing and grief, and finding a voice that's actually yours." },
          { q: "How do I book you?", a: "Fill out the form on this page. Tell me who the audience is, the dates you're looking at, and what you want the room to leave with." },
        ]} />
      </section>
    </Page>
  );
}

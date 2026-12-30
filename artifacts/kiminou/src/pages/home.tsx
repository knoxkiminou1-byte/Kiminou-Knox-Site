import { Link } from "wouter";
import Faq from "@/components/Faq";
import Hero from "@/components/clay/Hero";
import HeroKiminou from "@/components/clay/HeroKiminou";
import { H2, Btn, Cover, Page, Photo, Prop, Slab } from "@/components/clay/kit";
import Radio from "@/components/Radio";
import { usePodcastPlayer } from "@/components/PodcastPlayer";
import { AUTHOR_SEARCH_DESCRIPTION, CATALOG_EDITION_NOTE } from "@/content/authorProfile";
import { SAMPLE_POEMS } from "@/content/samples";
import { BOOKS } from "@/lib/books";
import { EPISODES } from "@/lib/episodes";
import { formatDate, formatDuration } from "@/lib/format";
import { KIMINOU_IMAGES } from "@/lib/kiminouMedia";

export default function Home() {
  const { play } = usePodcastPlayer();
  const latest = EPISODES[0];
  const poem = SAMPLE_POEMS["spirit-solomon"][0];
  return (
    <Page>
      <HeroKiminou>
          <h1 className="-ml-2">
            <span className="sr-only">Kiminou Knox</span>
            <span aria-hidden="true" data-anim className="name" />
          </h1>
          <p className="lede set-lede mt-4">{AUTHOR_SEARCH_DESCRIPTION}</p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-5 pl-2">
            <Btn href="/books">Read the books</Btn>
            <Btn href="/podcast" tone="court">Listen to KimYaps</Btn>
          </div>
      </HeroKiminou>

      <section className="wrap section !pt-12" aria-labelledby="new">
        <H2 id="new">What's new</H2>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          <Slab className="lg:row-span-2">
            <div className="prop-host grid items-center gap-6 sm:grid-cols-[10rem_1fr]">
              <Prop name="mic" className="w-32 sm:w-40" />
              <div>
                <p className="soft">Newest KimYaps episode, {formatDate(latest.datePublished)}</p>
                <h3 className="mt-2 !text-3xl">{latest.title}</h3>
                <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4 pl-2">
                  <button type="button" className="btn" onClick={() => play(latest)}>Play, {formatDuration(latest.duration)}</button>
                  <Link href="/podcast" className="link">All episodes</Link>
                </div>
              </div>
            </div>
          </Slab>
          <div>
            <h3>Three poems in Ink &amp; Echo</h3>
            <p className="mt-2">Pyrrhic Press published them on November 11, 2026, along with an author spotlight. <Link href="/press#literary-archive">Read the poems</Link></p>
          </div>
          <div>
            <h3>Eight more poems on the way</h3>
            <p className="mt-2">FEED THE HOLY and North of Oxford have four scheduled for spring 2027. LogoSophia Magazine and Spirit Fire Review took the other four. <Link href="/press#forthcoming">See what's coming</Link></p>
          </div>
        </div>
      </section>

      <section className="bg-mist section" aria-labelledby="books">
        <div className="wrap">
          <div className="grid items-end gap-x-10 gap-y-4 sm:grid-cols-[1fr_auto]">
            <div>
              <H2 id="books">Ten books</H2>
              <p className="mt-4 max-w-md">Eight are poetry and two are for kids. Tap the ball if you want it to bounce again.</p>
              <p className="mt-3"><Link href="/books" className="link">Find one to read</Link></p>
            </div>
            <div className="mx-auto w-64 lg:w-80"><Hero /></div>
          </div>
          <ul data-anim className="covers mt-10 grid grid-cols-2 items-end gap-x-6 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
            {BOOKS.map((book) => (
              <li key={book.id}>
                <Link href={`/books/${book.id}`} className="lift block"><Cover book={book} sizes="(min-width: 1024px) 200px, (min-width: 640px) 30vw, 44vw" /></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section grid items-center gap-10 md:grid-cols-[.8fr_1fr] md:gap-16" aria-labelledby="about">
        <Photo image={KIMINOU_IMAGES.officialHeadshot} sizes="(min-width: 768px) 430px, 90vw" className="w-full max-w-md" />
        <div className="prose">
          <H2 id="about" className="!mt-0">About me</H2>
          <p>I was born in Hayward and raised in East Palo Alto. I write poetry and fiction, and much of my work deals with faith, family and the experiences of Black boys growing into men.</p>
          <p>The same discipline behind the books shows up on the court and in youth work.</p>
          <p>I work with <a href="https://www.aafcbuilders.org/">Artists and Athletes for Change</a>, and KimYaps is where I explore literature, psychology, philosophy and faith.</p>
          <p><Link href="/author">Read my bio</Link></p>
        </div>
      </section>

      <section className="wrap" aria-labelledby="poem">
        <Slab tone="plum" className="mx-auto max-w-3xl">
          <div className="grid gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <H2 id="poem">{poem.title}</H2>
              <p className="mt-6 whitespace-pre-line text-xl leading-relaxed">{poem.text}</p>
              <p className="mt-6">From <Link href="/books/spirit-solomon" className="link hover:!text-marigold">The Spirit of Solomon</Link></p>
            </div>
            <Prop name="candle" className="hidden w-44 self-end md:block" />
          </div>
        </Slab>
      </section>

      <section className="wrap pt-20" aria-label="KimYaps radio"><Radio /></section>

      <section className="wrap section grid gap-12 md:grid-cols-2">
        <div>
          <Photo image={KIMINOU_IMAGES.basketballMediaPortrait} sizes="(min-width: 768px) 540px, 92vw" className="aspect-[5/4] w-full object-cover object-[50%_20%]" />
          <H2 className="mt-6">Athletics</H2>
          <p className="mt-3 max-w-md">Alongside writing, I'm continuing my development as a basketball player. I'm 6'7" and play forward and center.</p>
          <p className="mt-4 flex flex-wrap gap-x-6"><Link href="/sports" className="link py-1">Athletic profile</Link><Link href="/sports/recruiting" className="link py-1">For coaches</Link></p>
        </div>
        <div>
          <Photo image={KIMINOU_IMAGES.taunHallEvent} sizes="(min-width: 768px) 540px, 92vw" className="aspect-[5/4] w-full object-cover object-[50%_25%]" />
          <H2 className="mt-6">Speaking</H2>
          <p className="mt-3 max-w-md">I talk with schools, teams and youth programs about discipline, faith, writing, and what staying quiet costs Black boys.</p>
          <p className="mt-4"><Link href="/speaking" className="link py-1">See the talks</Link></p>
        </div>
      </section>

      <section className="wrap pb-20" aria-labelledby="mural">
        <H2 id="mural">The mural</H2>
        <p className="mt-3 max-w-xl">Reader, hooper, speaker. This painting opened the site for a long time, so it keeps its own wall.</p>
        <Photo image={KIMINOU_IMAGES.authorAthleteHero} sizes="(min-width: 1200px) 1150px, 92vw" className="mt-7 w-full" />
      </section>

      <section className="wrap pb-16" aria-labelledby="faq">
        <H2 id="faq">Things people ask me</H2>
        <Faq items={[
          { q: "What do you do?", a: <>I write poetry and fiction, play basketball, host KimYaps, speak to young people, and serve as a director at Artists and Athletes for Change.</> },
          { q: "How many books have you published?", a: <>Ten. {CATALOG_EDITION_NOTE} <Link href="/works">Dates, ISBNs and stores for all of them</Link></> },
          { q: "What do you speak about?", a: <>Discipline, faith, identity, creativity, writing, and growing up as a Black boy. <Link href="/speaking">See the talks</Link></> },
          { q: "How do I book you?", a: <>Use the <Link href="/contact">contact form</Link>. It works for speaking, press, books, basketball, or anything else.</> },
          { q: "Where should I start?", a: <>That depends on what brought you. <Link href="/start-here">This page sorts it out</Link></> },
        ]} />
      </section>
    </Page>
  );
}

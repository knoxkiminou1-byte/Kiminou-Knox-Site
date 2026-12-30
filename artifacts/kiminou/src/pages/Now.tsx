import { Link } from "wouter";
import { H2, Out, Page, PageHead } from "@/components/clay/kit";
import { LAST_PROFILE_UPDATE } from "@/content/authorProfile";
import { EPISODES } from "@/lib/episodes";
import { formatDate } from "@/lib/format";
import medium from "../../public/medium-posts.json";

export default function Now() {
  const essay = medium.items[0];
  const episode = EPISODES[0];
  return (
    <Page>
      <PageHead title="What I'm doing now" set="street" morning act="wave"><p className="!text-lg">Last updated · {LAST_PROFILE_UPDATE}</p></PageHead>
      <div className="wrap grid gap-x-16 gap-y-12 pb-20 pt-4 md:grid-cols-2">
        <section><H2 className="!text-3xl">Placing poems</H2><p className="mt-3">Three came out in Ink &amp; Echo in November. Four more are scheduled for spring 2027. LogoSophia Magazine and Spirit Fire Review have accepted another four, and I'm waiting on their dates. <Link href="/press#forthcoming" className="link">What's coming</Link></p></section>
        <section><H2 className="!text-3xl">Sharing two new books</H2><p className="mt-3"><Link href="/books/my-father" className="link">My Father</Link> came out on July 20, 2026. <Link href="/books/7-16-74-an-ode-to-rashida" className="link">7.16.74: An Ode to Rashida</Link>, the book I wrote for my mother, came out four days before it.</p></section>
        <section><H2 className="!text-3xl">Talking on KimYaps</H2><p className="mt-3">The newest episode is "{episode.title}", from {formatDate(episode.datePublished)}. <Link href="/podcast" className="link">Listen</Link></p></section>
        <section><H2 className="!text-3xl">Writing essays</H2><p className="mt-3">The latest is <Out href={essay.link}>{essay.title}</Out>, on Medium. I also wrote <Out href="https://medium.com/@knoxkiminou1/learning-to-drive-from-the-passenger-seat-580a4a699a10">Learning To Drive From The Passenger Seat</Out>, about what you pick up from watching somebody else figure things out.</p></section>
        <section><H2 className="!text-3xl">Training</H2><p className="mt-3">Alongside writing, I'm continuing my development as a basketball player. <Link href="/sports" className="link">Athletic profile</Link></p></section>
        <section><H2 className="!text-3xl">Working with young people</H2><p className="mt-3">I'm a director at <Out href="https://www.aafcbuilders.org/">Artists and Athletes for Change</Out>, and I'm booking talks for schools, teams and youth programs. <Link href="/speaking" className="link">See the talks</Link></p></section>
        <section><H2 className="!text-3xl">Tracing the family</H2><p className="mt-3">The Knox and McNair archive now goes back four generations. <Link href="/author#lineage" className="link">Look through it</Link></p></section>
      </div>
    </Page>
  );
}

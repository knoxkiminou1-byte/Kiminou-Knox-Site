import { useState } from "react";
import { Link } from "wouter";
import { usePodcastPlayer } from "@/components/PodcastPlayer";
import Radio from "@/components/Radio";
import { H2, Out, Page, PageHead, Slab } from "@/components/clay/kit";
import { EPISODES } from "@/lib/episodes";
import { formatDate, formatDuration } from "@/lib/format";
import { SITE_PODCAST_AMAZON, SITE_PODCAST_APPLE, SITE_PODCAST_RSS, SITE_PODCAST_SPOTIFY, SITE_YOUTUBE } from "@/lib/seo";
import { useQueryParam } from "@/lib/useQueryParam";

const APPS = [["Apple Podcasts", SITE_PODCAST_APPLE], ["Spotify", SITE_PODCAST_SPOTIFY], ["Amazon Music", SITE_PODCAST_AMAZON], ["YouTube", SITE_YOUTUBE], ["RSS", SITE_PODCAST_RSS]];

export default function Podcast() {
  const { play } = usePodcastPlayer();
  const [query, setQuery] = useQueryParam("q");
  const [oldest, setOldest] = useState(false);
  const [written, setWritten] = useState(false);
  const words = query.trim().toLowerCase();
  const shown = EPISODES.filter((e) => (!written || e.transcriptUrl) && `${e.title} ${e.description}`.toLowerCase().includes(words));
  if (oldest) shown.reverse();
  return (
    <Page>
      <PageHead title="KimYaps" set="studio" act="dj">
        <p>KimYaps is where I explore literature, psychology, philosophy and faith.</p>
        <p className="!text-lg">{APPS.map(([label, href]) => <span key={label} className="mr-5 inline-block"><Out href={href}>{label}</Out></span>)}</p>
      </PageHead>
      <section className="wrap pb-10 pt-12" aria-label="KimYaps radio"><Radio /></section>
      <section className="wrap pb-16 pt-4" aria-labelledby="episodes-heading">
        <H2 id="episodes-heading">Episodes</H2>
        <div className="mt-5 flex flex-wrap items-end gap-5">
          <label className="field grow sm:max-w-sm">Search episodes<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
          <label className="field">Order<select value={oldest ? "old" : "new"} onChange={(e) => setOldest(e.target.value === "old")}><option value="new">Newest first</option><option value="old">Oldest first</option></select></label>
          <label className="tick"><input type="checkbox" checked={written} onChange={(e) => setWritten(e.target.checked)} />With a transcript</label>
        </div>
        <p aria-live="polite" className="soft mt-4">{shown.length} episodes, {oldest ? "oldest" : "newest"} first.</p>
        {!shown.length && <p className="mt-6">{query ? `No episode mentions "${query}".` : "None yet."} <button type="button" className="link" onClick={() => { setQuery(""); setWritten(false); }}>Show them all</button></p>}
        <ol className="mt-8 grid gap-7">
          {shown.map((episode) => (
            <Slab as="li" key={episode.guid}>
             <div className="grid gap-x-12 gap-y-5 lg:grid-cols-[1fr_20rem]">
              <div>
                <h3 className="!text-2xl">{episode.title}</h3>
                <p className="soft mt-1">{formatDate(episode.datePublished)}, {formatDuration(episode.duration)}</p>
                <p className="mt-3">{episode.description}</p>
              </div>
              <div className="flex flex-wrap content-center items-center gap-x-6 gap-y-2">
                <audio controls preload="none" className="h-12 w-full" aria-label={episode.title}><source src={episode.audioUrl} type={episode.audioType} /></audio>
                <button type="button" className="link min-h-11" onClick={() => play(episode)}>Play while I browse</button>
                {episode.transcriptUrl && <Out href={episode.transcriptUrl}>Transcript</Out>}
              </div>
             </div>
            </Slab>
          ))}
        </ol>
        <p className="mt-10">I write too. <Link href="/blog" className="link">Read the essays</Link> or <Link href="/contact" className="link">suggest a topic</Link>.</p>
      </section>
    </Page>
  );
}

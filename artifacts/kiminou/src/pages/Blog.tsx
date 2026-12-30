import { useState } from "react";
import { Link } from "wouter";
import { H2, Out, Page, PageHead } from "@/components/clay/kit";
import { publishedBlogPosts } from "@/content/blogContent";
import { formatDate } from "@/lib/format";
import { SITE_GOODREADS_PROFILE, SITE_MEDIUM_PROFILE } from "@/lib/seo";
import medium from "../../public/medium-posts.json";

const tidy = (text: string) => text.replace(/\s*\.\.\.$/, "…");

export default function Blog() {
  const [query, setQuery] = useState("");
  const has = (...text: (string | null)[]) => text.join(" ").toLowerCase().includes(query.trim().toLowerCase());
  const essays = medium.items.filter((p) => has(p.title, p.excerpt));
  const posts = publishedBlogPosts.filter((p) => has(p.title, p.excerpt, p.content));
  return (
    <Page>
      <PageHead title="Essays" set="library" act="read"><p>On faith, love, basketball, and growing up Black and quiet. New ones go up on Medium first.</p></PageHead>
      <div className="wrap pb-20 pt-2">
        <label className="field max-w-sm">Search essays<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
        {!essays.length && !posts.length && <p className="mt-8">No essay mentions "{query}". <button type="button" className="link" onClick={() => setQuery("")}>Show them all</button></p>}
        {posts.length > 0 && (
          <section className="mt-14" aria-labelledby="here">
            <H2 id="here">Read here</H2>
            <ul className="mt-7 grid gap-x-14 gap-y-9 md:grid-cols-2">
              {posts.map((p) => <li key={p.id}><h3><Link href={`/blog/${p.slug}`} className="underline">{p.title}</Link></h3><p className="mt-2">{p.excerpt}</p><p className="soft small mt-1">{formatDate(p.publishedAt)}</p></li>)}
            </ul>
          </section>
        )}
        {essays.length > 0 && (
          <section className="mt-16" aria-labelledby="medium">
            <H2 id="medium">On Medium</H2>
            <ul className="mt-7 grid gap-x-14 gap-y-9 md:grid-cols-2">
              {essays.map((p) => <li key={p.guid}><h3><Out href={p.link} className="underline">{p.title}</Out></h3><p className="mt-2">{tidy(p.excerpt)}</p><p className="soft small mt-1">{formatDate(new Date(p.pubDate))}</p></li>)}
            </ul>
            <p className="mt-10"><Out href={SITE_MEDIUM_PROFILE}>Follow on Medium</Out> or <Out href={`${SITE_GOODREADS_PROFILE}/blog`}>on Goodreads</Out></p>
          </section>
        )}
      </div>
    </Page>
  );
}

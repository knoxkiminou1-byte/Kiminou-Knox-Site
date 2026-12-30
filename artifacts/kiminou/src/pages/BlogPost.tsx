import { Link, useParams } from "wouter";
import NotFound from "@/pages/not-found";
import { H2, Out, Page, PageHead } from "@/components/clay/kit";
import { findPublishedBlogPost, publishedBlogPosts, relatedPublishedBlogPosts } from "@/content/blogContent";
import { formatDate } from "@/lib/format";

const SHARE: [string, (url: string, title: string) => string][] = [
  ["X", (url, title) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`],
  ["Facebook", (url) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`],
  ["LinkedIn", (url) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`],
];

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = findPublishedBlogPost(slug);
  if (!post) return <NotFound />;
  const more = [...relatedPublishedBlogPosts(post), ...publishedBlogPosts.filter((p) => p.id !== post.id)].filter((p, i, all) => all.findIndex((x) => x.id === p.id) === i).slice(0, 3);
  return (
    <Page>
      <article>
        <PageHead title={post.title} back={{ href: "/blog", label: "essays" }}>
          <p className="!text-lg">By <Link href="/author">Kiminou Knox</Link>, <time dateTime={post.publishedAt?.toISOString()}>{formatDate(post.publishedAt)}</time></p>
        </PageHead>
        <div className="wrap"><div className="prose text-xl leading-relaxed">{post.content.split(/\n{2,}/).map((p, i) => <p key={i}>{p}</p>)}</div></div>
        <div className="wrap mt-10">
          <p className="flex flex-wrap gap-x-6 gap-y-2"><span>Share this:</span>{SHARE.map(([label, to]) => <Out key={label} href={to(`https://www.kiminouknox.com/blog/${post.slug}`, post.title)}>{label}</Out>)}</p>
          <p className="mt-6 max-w-xl">I'm Kiminou Knox, a poet and author raised in the Bay Area, with ten published books. <Link href="/author" className="link">More about me</Link></p>
        </div>
      </article>
      <section className="wrap section" aria-labelledby="more">
        <H2 id="more">Read another</H2>
        <ul className="mt-6 grid gap-x-12 gap-y-7 md:grid-cols-3">{more.map((p) => <li key={p.id}><h3><Link href={`/blog/${p.slug}`} className="underline">{p.title}</Link></h3><p className="mt-2">{p.excerpt}</p></li>)}</ul>
      </section>
    </Page>
  );
}

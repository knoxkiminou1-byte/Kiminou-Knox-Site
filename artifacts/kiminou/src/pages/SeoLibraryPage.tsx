import { Link, useLocation } from "wouter";
import NotFound from "@/pages/not-found";
import PoemList from "@/components/PoemList";
import { H2, Page, PageHead, Slab, type PropName } from "@/components/clay/kit";
import library from "@/content/seoLibrary.json";
import poems from "../../public/poems.json";

export default function SeoLibraryPage() {
  const [location] = useLocation();
  const page = library.pages.find((p) => p.loc === location.replace(/\/$/, ""));
  if (!page) return <NotFound />;
  const parent = page.loc.startsWith("/poetry/") ? { href: "/poetry", label: "poetry" } : page.loc.startsWith("/quotes/") ? { href: "/quotes", label: "quotes" } : undefined;
  return (
    <Page>
      <PageHead title={page.h1} back={parent} prop={page.prop as PropName}><p>{page.intro}</p></PageHead>
      <div className="wrap grid gap-8 pb-6 pt-4 md:grid-cols-2">
        {page.excerpts.map((excerpt) => (
          <Slab key={excerpt.title + excerpt.source} as="article">
            <blockquote className="font-display text-2xl leading-snug">{excerpt.text}</blockquote>
            <p className="mt-4">{excerpt.title}, from <Link href={excerpt.href} className="link">{excerpt.source}</Link></p>
          </Slab>
        ))}
      </div>
      {page.loc === "/poetry" && (
        <section className="wrap section" aria-labelledby="poems">
          <H2 id="poems" className="mb-9">Poems to read here</H2>
          <PoemList poems={poems.map((p) => ({ title: p.title, text: p.text }))} />
        </section>
      )}
      <section className="wrap pb-20 pt-8" aria-labelledby="next">
        <h2 id="next" className="!text-2xl">Keep reading</h2>
        <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2">{page.links.map((l) => <li key={l.href}><Link href={l.href} className="link">{l.label}</Link></li>)}</ul>
      </section>
    </Page>
  );
}

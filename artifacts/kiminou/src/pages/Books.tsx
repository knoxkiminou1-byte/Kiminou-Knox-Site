import { useState } from "react";
import { Link } from "wouter";
import RecordPlayer from "@/components/RecordPlayer";
import { H2, Btn, Cover, Out, Page, PageHead, Slab } from "@/components/clay/kit";
import { SAMPLE_PDFS } from "@/content/samples";
import { BOOKS, isChildrens, storesFor } from "@/lib/books";

export default function BooksPage() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("catalog");
  const [samples, setSamples] = useState(false);
  const words = query.trim().toLowerCase();
  const shown = BOOKS.filter((b) => (!samples || SAMPLE_PDFS[b.id]) && [b.title, b.subtitle, b.description, b.isbn, ...b.themes].join(" ").toLowerCase().includes(words));
  if (sort === "title") shown.sort((a, b) => a.title.replace(/^The /, "").localeCompare(b.title.replace(/^The /, "")));
  if (sort === "newest") shown.sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  return (
    <Page>
      <PageHead title="Books" set="library" act="read">
        <p>I've published ten: eight poetry collections and two children's books. Not sure where to begin? If you've ever been ghosted, you already know which one.</p>
      </PageHead>
      <section id="browse-books" className="wrap pb-10 pt-12" aria-label="All books">
        <div className="flex flex-wrap items-end gap-5">
          <label className="field grow sm:max-w-sm">Search books<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Title or theme" /></label>
          <label className="field">Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="catalog">My order</option><option value="title">Title</option><option value="newest">Newest first</option>
            </select>
          </label>
          <label className="tick"><input type="checkbox" checked={samples} onChange={(e) => setSamples(e.target.checked)} />With a free sample</label>
          <p aria-live="polite" className="soft pb-3">{shown.length} of {BOOKS.length}</p>
        </div>
        {!shown.length && <p className="mt-10">{query ? `Nothing matches "${query}".` : "Nothing here."} <button type="button" className="link" onClick={() => { setQuery(""); setSamples(false); }}>Show all ten</button></p>}
        <ul className="mt-12 grid gap-x-14 gap-y-16 md:grid-cols-2">
          {shown.map((book, i) => {
            const store = storesFor(book)[0];
            return (
              <li key={book.id} className="grid grid-cols-[7.5rem_1fr] items-center gap-5 sm:grid-cols-[11rem_1fr] sm:gap-7">
                <Link href={`/books/${book.id}`} className="lift shelved isolate block" aria-hidden="true" tabIndex={-1}>
                  <Cover book={book} sizes="(min-width: 640px) 176px, 120px" eager={i < 4} alt="" />
                </Link>
                <div>
                  <h2 className="!text-2xl"><Link href={`/books/${book.id}`} className="hover:underline">{book.title}</Link></h2>
                  <p className="mt-1 font-semibold">{book.subtitle}</p>
                  <p className="soft small mt-1">{isChildrens(book) ? "Children's book" : "Poetry"}, {book.year}{book.isbn && `, ISBN ${book.isbn}`}</p>
                  <p className="mt-3">{book.description}</p>
                  {store && <p className="mt-3"><Out href={store.url}>Buy on {store.name}</Out>{SAMPLE_PDFS[book.id] && <span className="ml-5"><Out href={SAMPLE_PDFS[book.id]}>Free sample</Out></span>}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="wrap" aria-label="Hear the poems"><RecordPlayer /></section>
      <section className="wrap section !pb-0 grid items-center gap-x-12 gap-y-6 md:grid-cols-[1fr_auto]" aria-labelledby="free">
        <div>
          <blockquote className="font-display text-[clamp(1.8rem,1.3rem+2.4vw,3.2rem)] leading-tight">"They called me wise before I learned what wisdom cost."</blockquote>
          <H2 id="free" className="mt-9">Read a free chapter</H2>
          <p className="mt-3 max-w-xl">Three poems from The Spirit of Solomon: Rise, The Weight of Choosing, and What Remains. You don't have to give me your email.</p>
        </div>
        <a className="btn justify-self-start ml-2" href="/downloads/spirit-of-solomon-three-poems.txt" download>Download the poems</a>
      </section>
      <section className="wrap section">
        <Slab tone="lilac">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="max-w-xl"><H2>Pick by subject</H2><p className="mt-2">Faith, love, boyhood, family: see which books go together.</p></div>
            <div className="pl-2"><Btn href="/books/universe">Sort by theme</Btn></div>
          </div>
        </Slab>
      </section>
    </Page>
  );
}

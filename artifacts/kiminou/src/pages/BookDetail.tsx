import { Link, useParams } from "wouter";
import NotFound from "@/pages/not-found";
import PoemList from "@/components/PoemList";
import { H2, Cover, Out, Page } from "@/components/clay/kit";
import { SAMPLE_PDFS, SAMPLE_POEMS } from "@/content/samples";
import library from "@/content/seoLibrary.json";
import { BOOKS, bookById, isChildrens, storesFor } from "@/lib/books";
import { formatDate } from "@/lib/format";

export default function BookDetail() {
  const { id } = useParams<{ id: string }>();
  const book = bookById(id);
  if (!book) return <NotFound />;
  const stores = storesFor(book);
  const poems = SAMPLE_POEMS[book.id];
  const lines = poems ? [] : [...new Set(library.pages.flatMap((p) => p.excerpts).filter((e) => e.href === `/books/${book.id}`).map((e) => e.text))].slice(0, 3);
  const related = BOOKS.filter((b) => b.id !== book.id)
    .map((b) => ({ b, shared: b.themes.filter((t) => book.themes.includes(t)).length + (isChildrens(b) === isChildrens(book) ? 0.5 : 0) }))
    .sort((x, y) => y.shared - x.shared).slice(0, 4).map(({ b }) => b);
  const facts = [
    ["Published", formatDate(book.datePublished)],
    ["Kind", isChildrens(book) ? "Children's book" : "Poetry"],
    ...(book.numberOfPages ? [["Pages", String(book.numberOfPages)]] : []),
    ...(book.isbn ? [["ISBN", book.isbn]] : []),
    ["Themes", book.themes.join(", ")],
  ];
  return (
    <Page>
      <div className="wrap pt-6">
        <p><Link href="/books" className="link" data-testid="link-back-to-books">Back to all books</Link></p>
        <div className="mt-8 grid items-start gap-10 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-16">
          <Cover book={book} sizes="(min-width: 768px) 352px, 70vw" eager className="mx-auto w-[70vw] max-w-[22rem] md:w-full" />
          <div>
            <h1 className="!text-[clamp(2.25rem,1.6rem+3vw,4rem)]" data-testid="text-book-title">{book.title}</h1>
            {book.subtitle && <p className="soft mt-3 text-xl">{book.subtitle}</p>}
            <p className="mt-3">By <Link href="/author" className="link">Kiminou Knox</Link>{book.contributors?.map((c) => ` with ${c.name}`).join("")}</p>
            <p className="lede mt-6">{book.description}</p>
            <div className="mt-8 flex flex-wrap gap-x-7 gap-y-5 pl-2">
              {stores.map((store, i) => (
                <a key={store.key} href={store.url} target="_blank" rel="noopener noreferrer" className={i ? "link self-center" : "btn"} data-testid={`link-buy-${store.key}`}>
                  {i ? store.name : `Buy on ${store.name}`}
                </a>
              ))}
            </div>
            <dl className="mt-10 grid grid-cols-[6.5rem_1fr] gap-y-2">
              {facts.map(([name, value]) => <div key={name} className="contents"><dt className="soft">{name}</dt><dd>{value}</dd></div>)}
            </dl>
            {SAMPLE_PDFS[book.id] && <p className="mt-6"><Out href={SAMPLE_PDFS[book.id]}>Read the sample (PDF)</Out></p>}
          </div>
        </div>
      </div>
      {poems && <section className="wrap section !pb-0" aria-labelledby="poems"><H2 id="poems" className="mb-8">Three poems from the book</H2><PoemList poems={poems} /></section>}
      {lines.length > 0 && (
        <section className="wrap section !pb-0" aria-labelledby="lines">
          <H2 id="lines">From the book</H2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">{lines.map((line) => <blockquote key={line} className="font-display text-2xl leading-snug">{line}</blockquote>)}</div>
        </section>
      )}
      <section className="wrap section" aria-labelledby="related">
        <H2 id="related">You might also like</H2>
        <ul className="mt-8 grid grid-cols-2 items-end gap-6 sm:grid-cols-4">
          {related.map((b) => <li key={b.id}><Link href={`/books/${b.id}`} className="lift block"><Cover book={b} sizes="(min-width: 640px) 240px, 44vw" /></Link></li>)}
        </ul>
      </section>
    </Page>
  );
}

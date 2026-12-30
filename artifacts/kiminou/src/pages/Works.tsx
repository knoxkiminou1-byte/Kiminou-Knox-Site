import { Link } from "wouter";
import { Out, Page, PageHead } from "@/components/clay/kit";
import { CATALOG_EDITION_NOTE } from "@/content/authorProfile";
import { BOOKS, isChildrens, storesFor } from "@/lib/books";
import { formatDate } from "@/lib/format";

export default function Works() {
  return (
    <Page>
      <PageHead title="Full bibliography" prop="pencil">
        <p>Every book with its publication date, ISBN and where to buy it. For covers and descriptions, go to <Link href="/books">Books</Link>.</p>
      </PageHead>
      <div className="wrap pb-16">
        <ol className="space-y-8">
          {BOOKS.map((book) => (
            <li key={book.id} data-testid={`book-card-${book.id}`} className="grid gap-x-10 gap-y-1 md:grid-cols-[1.4fr_1fr]">
              <div>
                <h2 className="!text-2xl"><Link href={`/books/${book.id}`} className="hover:underline">{book.title}</Link></h2>
                {book.subtitle && <p className="soft">{book.subtitle}</p>}
              </div>
              <div>
                <p>{isChildrens(book) ? "Children's book" : "Poetry"}. {formatDate(book.datePublished)}.{book.isbn && ` ISBN ${book.isbn}.`}</p>
                <p className="flex flex-wrap gap-x-5">{storesFor(book).map((s) => <Out key={s.key} href={s.url}>{s.name}</Out>)}</p>
              </div>
            </li>
          ))}
        </ol>
        <h2 className="mt-16 !text-2xl">About editions</h2>
        <p className="mt-3 max-w-2xl">{CATALOG_EDITION_NOTE}</p>
      </div>
    </Page>
  );
}

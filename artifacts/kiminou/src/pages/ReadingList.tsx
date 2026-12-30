import { Btn, H2, Out, Page, PageHead } from "@/components/clay/kit";
import { READING_LISTS } from "@/content/readingList";

export default function ReadingList() {
  return (
    <Page>
      <PageHead title="Reading list" set="library" act="read"><p>Books that shaped how I think, write and compete. Here's why each one made it.</p></PageHead>
      <div className="wrap space-y-20 pb-20 pt-4">
        {READING_LISTS.map((list) => (
          <section key={list.heading}>
            <H2>{list.heading}</H2>
            <p className="soft mt-2">{list.subheading}</p>
            <ul className="mt-8 grid gap-x-14 gap-y-10 md:grid-cols-2">
              {list.books.map((book) => (
                <li key={book.title}>
                  <h3>{book.link ? <Out href={book.link} className="hover:underline">{book.title}</Out> : book.title}</h3>
                  <p className="soft">{book.author}{book.year ? `, ${book.year}` : ""}</p>
                  <p className="mt-2">{book.why}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section>
          <H2>Now read mine</H2>
          <p className="mb-7 mt-3 max-w-xl">Everything on this list got into my own books somehow.</p>
          <div className="pl-2"><Btn href="/books">Browse my books</Btn></div>
        </section>
      </div>
    </Page>
  );
}

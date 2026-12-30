import { Link } from "wouter";
import { H2, Cover, Page, PageHead } from "@/components/clay/kit";
import { bookById } from "@/lib/books";

const THEMES = [
  { name: "Faith", note: "Praying, doubting, and what's left when you aren't certain anymore.", ids: ["our-father", "my-father"] },
  { name: "Wisdom", note: "Having it all, and what that costs.", ids: ["spirit-solomon"] },
  { name: "Black boyhood", note: "Who you are, where you come from, and the weight you carry before you understand it.", ids: ["poems-black-boy", "boys-raised-in-silence"] },
  { name: "Love", note: "Longing, getting ghosted, and staying tender anyway.", ids: ["hopeless-romantic", "why-did-you-ghost-me"] },
  { name: "Family", note: "A book for my mother.", ids: ["7-16-74-an-ode-to-rashida"] },
  { name: "Imagination", note: "Two for kids, about play and friendship.", ids: ["adventures-kiminou-chua", "world-of-imagination"] },
];

export default function BookUniverse() {
  return (
    <Page>
      <PageHead title="Books by theme" back={{ href: "/books", label: "all books" }} prop="books">
        <p>All ten books, grouped by what they're about.</p>
      </PageHead>
      <div className="wrap grid gap-x-16 gap-y-16 pb-20 pt-6 md:grid-cols-2">
        {THEMES.map((theme) => (
          <section key={theme.name}>
            <H2>{theme.name}</H2>
            <p className="mt-2 max-w-md">{theme.note}</p>
            <ul className="mt-6 grid grid-cols-2 items-end gap-6 sm:max-w-md">
              {theme.ids.map((id) => {
                const book = bookById(id);
                return book && <li key={id}><Link href={`/books/${id}`} className="lift block"><Cover book={book} sizes="(min-width: 640px) 210px, 44vw" /></Link></li>;
              })}
            </ul>
          </section>
        ))}
      </div>
    </Page>
  );
}

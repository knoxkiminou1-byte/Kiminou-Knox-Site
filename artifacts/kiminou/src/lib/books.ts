import data from "@/content/books.json";

export type Book = {
  id: string; title: string; subtitle: string; year: number; datePublished: string; isbn: string;
  cover: string; themes: string[]; description: string; genre: string; numberOfPages?: number;
  contributors?: { name: string; role: string }[];
  buyLinks: Record<string, string | null>;
};
export const BOOKS = data as unknown as Book[];
export const bookById = (id: string | undefined) => BOOKS.find((book) => book.id === id);

const STORES: Record<string, string> = { amazon: "Amazon", googleBooks: "Google Play", bookshop: "Bookshop.org", bn: "Barnes & Noble" };
export const storesFor = (book: Book) =>
  Object.entries(book.buyLinks).flatMap(([key, url]) => (url ? [{ key, url, name: STORES[key] ?? key }] : []));
export const isChildrens = (book: Book) => book.genre === "Children's literature";

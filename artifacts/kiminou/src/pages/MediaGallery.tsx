import { useState } from "react";
import { Link } from "wouter";
import { Page, PageHead, Photo } from "@/components/clay/kit";
import { BOOKS } from "@/lib/books";
import { KIMINOU_FEATURED_IMAGES, KIMINOU_MEDIA_IMAGES } from "@/lib/kiminouMedia";

const FILTERS = ["Best photos", "Author", "Athlete", "Speaker", "Book covers", "Everything"] as const;

export default function MediaGallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Best photos");
  const photos = filter === "Best photos" ? KIMINOU_FEATURED_IMAGES
    : filter === "Book covers" ? []
    : filter === "Everything" ? KIMINOU_MEDIA_IMAGES
    : KIMINOU_MEDIA_IMAGES.filter((image) => image.category === filter);
  const covers = filter === "Book covers" || filter === "Everything" ? BOOKS : [];
  return (
    <Page>
      <PageHead title="Photos" prop="camera"><p>Headshots, games, events and book covers. Use them for press, event programs and articles.</p></PageHead>
      <section className="wrap pb-20 pt-2" aria-label="Gallery">
        <label className="field max-w-xs">Show<select value={filter} onChange={(e) => setFilter(e.target.value as typeof filter)}>{FILTERS.map((f) => <option key={f}>{f}</option>)}</select></label>
        <ul className="mt-9 columns-2 gap-5 md:columns-3">
          {photos.map((image, i) => (
            <li key={image.id} className="mb-8 break-inside-avoid">
              <Photo image={image} sizes="(min-width: 768px) 360px, 46vw" eager={i === 0} className="w-full" />
              <p className="small mt-2"><a href={image.src} download className="link" aria-label={`Download ${image.title}`}>Download</a></p>
            </li>
          ))}
          {covers.map((book) => (
            <li key={book.id} className="mb-8 break-inside-avoid">
              <img src={book.cover} alt={`Cover of ${book.title}`} loading="lazy" className="cover w-full" />
              <p className="small mt-2"><a href={book.cover} download className="link" aria-label={`Download the cover of ${book.title}`}>Download</a></p>
            </li>
          ))}
        </ul>
        <p>Need a bio to go with it? <Link href="/press" className="link">Get the press kit</Link></p>
      </section>
    </Page>
  );
}

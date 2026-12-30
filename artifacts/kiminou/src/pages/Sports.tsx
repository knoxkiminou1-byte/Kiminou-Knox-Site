import { Highlights, Measurements, ScoutingLinks } from "@/components/AthleteFacts";
import { H2, Btn, Page, PageHead, Photo } from "@/components/clay/kit";
import { KIMINOU_SPORTS_IMAGES } from "@/lib/kiminouMedia";

export default function Sports() {
  return (
    <Page>
      <PageHead title="Athletics" set="court" act="dribble" testId="sports-heading">
        <p>Alongside writing, I'm continuing my development as a basketball player.</p>
      </PageHead>
      <section className="wrap pt-12" aria-label="Measurements"><Measurements /></section>
      <section className="wrap section grid gap-14 md:grid-cols-[1.4fr_1fr]">
        <div><H2 className="mb-7">High school career</H2><Highlights /></div>
        <div>
          <H2 className="mb-7">Scouting profiles</H2>
          <ScoutingLinks />
          <div className="mt-9 pl-2"><Btn href="/sports/recruiting">For coaches</Btn></div>
        </div>
      </section>
      <section className="wrap pb-16" aria-labelledby="locker">
        <H2 id="locker">In the locker room</H2>
        <p className="mt-3">Number 1 on the jersey, and three notes taped inside the door.</p>
        <ul className="mt-7 grid gap-6 sm:grid-cols-3">
          {["Stay focused.", "6'7\" is enough.", "The work is the prayer."].map((note) => <li key={note} className="slab note font-display !text-2xl">{note}</li>)}
        </ul>
      </section>
      <section className="wrap pb-10" aria-labelledby="photos">
        <H2 id="photos">Photos</H2>
        <ul className="mt-7 columns-2 gap-5 md:columns-3">
          {KIMINOU_SPORTS_IMAGES.map((image) => <li key={image.id} className="mb-5 break-inside-avoid"><Photo image={image} sizes="(min-width: 768px) 360px, 46vw" className="w-full" /></li>)}
        </ul>
      </section>
    </Page>
  );
}

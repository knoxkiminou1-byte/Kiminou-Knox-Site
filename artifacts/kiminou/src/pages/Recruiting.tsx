import { Highlights, Measurements, ScoutingLinks } from "@/components/AthleteFacts";
import { H2, Btn, Out, Page, PageHead, Photo } from "@/components/clay/kit";
import { HIGHLIGHTS, MEASUREMENTS, PROFILES } from "@/content/athletics";
import { downloadText } from "@/lib/format";
import { KIMINOU_IMAGES } from "@/lib/kiminouMedia";
import { SITE_YOUTUBE } from "@/lib/seo";

const sheet = () => downloadText("kiminou-knox-recruiting.txt", [
  "Kiminou Knox: recruiting sheet", "",
  ...MEASUREMENTS.map((m) => `${m.label}: ${m.value}${m.note ? ` (${m.note})` : ""}`), "College: not announced", "",
  ...HIGHLIGHTS.map((h) => `${h.year}: ${h.title}. ${h.text}`), "",
  ...PROFILES.map((p) => `${p.name}: ${p.href}`), "", "Contact: https://www.kiminouknox.com/contact?type=basketball",
].join("\n"));

export default function Recruiting() {
  return (
    <Page>
      <PageHead title="For coaches" set="court" back={{ href: "/sports", label: "athletics" }} act="dribble">
        <p>I'm a 6'7" forward and center from Ygnacio Valley, class of 2025. I haven't announced a college.</p>
      </PageHead>
      <div className="wrap flex flex-wrap gap-x-8 gap-y-5 pb-12 pl-2">
        <Btn href="/contact?type=basketball">Message me</Btn>
        <button type="button" className="btn btn-court" onClick={sheet}>Download the sheet</button>
      </div>
      <section className="wrap" aria-label="Measurements"><Measurements /></section>
      <section className="wrap section grid gap-14 md:grid-cols-[1.4fr_1fr]">
        <div><H2 className="mb-7">Highlights</H2><Highlights /></div>
        <div>
          <H2 className="mb-7">Film and profiles</H2>
          <p className="mb-6">Game film and cut-ups are available if you ask. Tell me your program and what you're looking for. My <Out href={SITE_YOUTUBE}>YouTube channel</Out> is here.</p>
          <ScoutingLinks />
          <Photo image={KIMINOU_IMAGES.basketballJumpShot} sizes="(min-width: 768px) 420px, 90vw" className="mt-9 w-full" />
        </div>
      </section>
    </Page>
  );
}

import { Link } from "wouter";
import OfficialBiography from "@/components/OfficialBiography";
import { Btn, Page, PageHead, Photo } from "@/components/clay/kit";
import { KIMINOU_IMAGES } from "@/lib/kiminouMedia";

export default function About() {
  return (
    <Page>
      <PageHead title="About me" set="street" morning act="wave" testId="about-heading">
        <p>The same discipline behind the books shows up on the court and in youth work.</p>
      </PageHead>
      <div className="wrap grid items-start gap-12 pb-20 pt-6 md:grid-cols-[1fr_.7fr]">
        <OfficialBiography />
        <div>
          <Photo image={KIMINOU_IMAGES.officialHeadshot} sizes="(min-width: 768px) 440px, 90vw" className="w-full max-w-md" />
          <p className="mt-6">My family has its own page of history: preachers, teachers, dancers and scholars. <Link href="/author#lineage" className="link">Meet the Knoxes and McNairs</Link></p>
          <div className="mt-8 pl-2"><Btn href="/books">See the ten books</Btn></div>
        </div>
      </div>
    </Page>
  );
}

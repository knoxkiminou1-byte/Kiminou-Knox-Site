import { Link } from "wouter";
import ContactForm from "@/components/ContactForm";
import { H2, Out, Page, PageHead, Slab } from "@/components/clay/kit";
import { SITE_LINKEDIN, SITE_X } from "@/lib/seo";

export default function Contact() {
  return (
    <Page>
      <PageHead title="Write to me" set="stage" act="wave" testId="contact-heading">
        <p>Talks, interviews, books, basketball, or just to say a poem landed. I read every message myself and usually reply within 3 to 5 business days.</p>
      </PageHead>
      <div className="wrap grid items-start gap-12 pb-20 pt-4 lg:grid-cols-[1.4fr_1fr]">
        <Slab><ContactForm /></Slab>
        <div className="prose">
          <H2 className="!mt-2">Other ways to reach me</H2>
          <p>Email <a href="mailto:knoxkiminou1@gmail.com">knoxkiminou1@gmail.com</a> for anything formal. I'm also <Out href={SITE_X}>@KnoxKiminou on X</Out> and <Out href={SITE_LINKEDIN}>on LinkedIn</Out>.</p>
          <p>Coaches will find measurements and links on the <Link href="/sports/recruiting">recruiting page</Link>. Writers and editors can pull a bio and photos from the <Link href="/press">press page</Link>.</p>
          <H2>What happens next</H2>
          <ol className="list-decimal space-y-2 pl-6">
            <li>You tell me what it is, who it's for, and what you're hoping for.</li>
            <li>I read it and write back, usually within 3 to 5 business days.</li>
            <li>We get on a call, agree on the details, and make a plan.</li>
          </ol>
          <blockquote className="font-display text-xl">"Artists and Athletes For Change. Uniting creatives and athletes to make meaningful community impact."</blockquote>
        </div>
      </div>
    </Page>
  );
}

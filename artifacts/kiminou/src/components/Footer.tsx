import { Link } from "wouter";
import { SITE_SOCIAL_LINKS } from "@/lib/seo";

const GROUPS = [
  { title: "Read", links: [["/books", "Books"], ["/works", "Full bibliography"], ["/poetry", "Poetry"], ["/quotes", "Quotes"], ["/blog", "Essays"], ["/reading-list", "Reading list"]] },
  { title: "About", links: [["/start-here", "Start here"], ["/about", "About me"], ["/author", "Bio"], ["/author#lineage", "Family archive"], ["/legacy", "Timeline"], ["/now", "Now"], ["/search", "Search"]] },
  { title: "Work", links: [["/podcast", "KimYaps podcast"], ["/speaking", "Speaking"], ["/press", "Press"], ["/media", "Photos"], ["/sports", "Athletics"], ["/sports/recruiting", "Recruiting"], ["/contact", "Contact"]] },
];

export default function Footer() {
  return (
    <footer data-testid="footer" className="no-print mt-10 bg-ink text-paper">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl">Kiminou Knox</p>
          <p className="mt-3 max-w-xs">Kiminou Knox — Author and athlete.</p>
          <p className="mt-3"><a className="link" href="https://www.aafcbuilders.org/">Artists and Athletes for Change (AAFC)</a></p>
        </div>
        {GROUPS.map((group) => (
          <div key={group.title}>
            <h2 className="!text-xl">{group.title}</h2>
            <ul className="mt-3">
              {group.links.map(([href, label]) => <li key={href}><Link href={href} className="inline-block py-1 underline-offset-4 hover:underline">{label}</Link></li>)}
            </ul>
          </div>
        ))}
        <div className="md:col-span-4">
          <h2 className="!text-xl">Elsewhere</h2>
          <ul className="mt-3 flex flex-wrap gap-x-6">
            {SITE_SOCIAL_LINKS.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 underline-offset-4 hover:underline">{s.label}</a></li>)}
          </ul>
          <p className="mt-8" data-testid="footer-copyright">© 2026 Kiminou Knox. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

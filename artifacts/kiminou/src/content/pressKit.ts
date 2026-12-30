import { AUTHOR_SHORT_BIO, CANONICAL_BOOK_TITLES, CATALOG_EDITION_NOTE, FORTHCOMING_PUBLICATIONS, PUBLISHED_PUBLICATIONS, RECENT_ACCEPTANCES } from "@/content/authorProfile";
import { MEASUREMENTS, PROFILES } from "@/content/athletics";
import { formatDate } from "@/lib/format";
import { SITE_SOCIAL_LINKS } from "@/lib/seo";

const section = (title: string, lines: string[]) => `${title.toUpperCase()}\n${lines.join("\n")}`;

export const pressKitText = () => [
  "KIMINOU KNOX: PRESS KIT",
  section("Bio", [AUTHOR_SHORT_BIO, "", "Son of RaShida Knox, grandson of Dr. Faye McNair-Knox and Ronald Knox, and great-grandson of Sarah Lee Williams McNair and Rev. Elisha Bonaparte McNair."]),
  section("Books", [...CANONICAL_BOOK_TITLES.map((title, i) => `${i + 1}. ${title}`), "", CATALOG_EDITION_NOTE]),
  section("Remastered editions, 2026", [
    "The Spirit of Solomon: Remastered Edition", "  https://www.amazon.com/dp/B0H9K2VXMS", "  https://play.google.com/store/books/details?id=7UP2EQAAQBAJ",
    "Our Father? Remastered Edition", "  https://play.google.com/store/books/details?id=DUT2EQAAQBAJ",
    "Hopeless Romantic: Remastered Edition", "Poems From A Black Boy: Remastered Edition", "Boys Raised by Silence: Remastered Edition", "Why Did You Ghost Me? Remastered Edition",
  ]),
  section("Published and featured", PUBLISHED_PUBLICATIONS.map((p) => `${p.title}. ${p.type}, ${p.venue}, ${formatDate(p.date)}.${p.url ? `\n  ${p.url}` : ""}`)),
  section("Accepted and forthcoming", [
    ...FORTHCOMING_PUBLICATIONS.map((p) => `${p.title}. ${p.venue}, scheduled ${formatDate(p.date)}.`),
    ...RECENT_ACCEPTANCES.flatMap((g) => g.titles.map((title) => `${title}. ${g.venue}, accepted ${g.acceptedOn}. Date pending.`)),
  ]),
  section("Recognition", ["Miles Hall Foundation Youth Summit, Top Essay Finalist, 2025", "  https://www.themileshallfoundation.org/post/youth-summit-essay-finalist"]),
  section("Talks", ["Discipline and Faith in Daily Practice", "Black Boy Voice and the Cost of Silence", "Building Creative Work That Lasts"]),
  section("Athletics", [...MEASUREMENTS.map((m) => `${m.label}: ${m.value}${m.note ? ` (${m.note})` : ""}`), "College: not announced", ...PROFILES.map((p) => `${p.name}: ${p.href}`)]),
  section("Links", ["Website: https://www.kiminouknox.com", ...SITE_SOCIAL_LINKS.map((l) => `${l.label}: ${l.href}`)]),
  section("Contact", ["knoxkiminou1@gmail.com", "https://www.kiminouknox.com/contact"]),
].join("\n\n");

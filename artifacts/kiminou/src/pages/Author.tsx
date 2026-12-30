import { Link } from "wouter";
import Anatomy from "@/components/Anatomy";
import FamilyDirectory from "@/components/FamilyDirectory";
import OfficialBiography from "@/components/OfficialBiography";
import { H2, Out, Page, PageHead, Photo, Prop, Slab } from "@/components/clay/kit";
import { ATHLETIC_PROFILE } from "@/content/authorProfile";
import { KIMINOU_IMAGES } from "@/lib/kiminouMedia";
import { SITE_SOCIAL_LINKS } from "@/lib/seo";

function Person({ role, name }: { role: string; name: string }) {
  return <li className="slab !border-[18px] text-center"><p className="soft small">{role}</p><p className="font-display text-xl leading-tight">{name}</p></li>;
}

export default function Author() {
  return (
    <Page>
      <PageHead title="Who is Kiminou Knox?" set="street" morning act="wave">
        <p>A poet who hoops, hosts a podcast, and helps run a youth organization. The longer answer starts with family.</p>
      </PageHead>
      <section id="portrait" className="wrap grid items-start gap-12 pt-12 md:grid-cols-[1fr_.7fr]">
        <OfficialBiography />
        <Photo image={KIMINOU_IMAGES.officialHeadshot} sizes="(min-width: 768px) 440px, 90vw" className="w-full max-w-md" />
      </section>

      <section id="lineage" className="wrap section" aria-labelledby="family">
        <div className="prop-host grid items-center gap-8 md:grid-cols-[1fr_auto]">
          <div>
            <H2 id="family">My family</H2>
            <p className="mt-4 max-w-2xl">The Knox and McNair families include clergy, teachers, artists and community leaders. This chart follows my mother's side.</p>
          </div>
          <Prop name="tree" className="w-40 md:w-60" />
        </div>
        <div data-testid="maternal-family-tree" className="mt-8 space-y-6">
          <ul className="grid gap-5 sm:grid-cols-2 lg:max-w-3xl">
            <Person role="Great-grandfather" name="Rev. Elisha Bonaparte McNair" />
            <Person role="Great-grandmother" name="Sarah Lee Williams McNair" />
          </ul>
          <ul className="grid gap-5 sm:grid-cols-2 lg:max-w-3xl">
            <Person role="Maternal grandmother" name="Dr. Faye McNair-Knox" />
            <Person role="Maternal grandfather" name="Ronald Knox" />
          </ul>
          <ul className="grid gap-5 sm:grid-cols-2 lg:max-w-3xl">
            <Person role="Mother" name="RaShida Knox" />
            <Person role="Me" name="Kiminou Knox" />
          </ul>
          <p>Elisha and Sarah Lee were Faye's parents. Faye and Ronald are RaShida's parents.</p>
        </div>
        <div data-testid="family-archive-branches" className="mt-12 grid gap-12 md:grid-cols-2">
          <div className="space-y-4">
            <h3>McNair branch</h3>
            <p>Rev. Elisha Bonaparte McNair was a minister who served as an American military chaplain in postwar Germany. Sarah Lee was a teacher. The family archive cites Martha Stark's 1949 account, reprinted in <cite>Remapping Black Germany</cite>.</p>
            <p>Their daughter Faye was born in Munich in 1950. Dr. Faye McNair-Knox became a scholar and the executive director of One East Palo Alto.</p>
            <p>Her siblings named in family memorials are Joseph DeWitt McNair, Teirrah McNair, CorAnn Withers and Joyce Kolheim McNair.</p>
          </div>
          <div className="space-y-4">
            <h3>Knox and connected branches</h3>
            <p>Ronald Knox's sister was Estella Mavis Knox. Faye's daughters include RaShida Knox, Halili Knox and Muisi-Kongo Malonga. Matsoua Malonga and I are named among her grandsons.</p>
            <p>RaShida is my mother. Her recorded interviews became part of a long-running study of language in East Palo Alto, and <Link href="/books/7-16-74-an-ode-to-rashida" className="link">7.16.74: An Ode to Rashida</Link> is for her.</p>
            <p>Halili Knox is a performer and broadcaster. Muisi-Kongo Malonga works in dance and is the daughter of Faye and Malonga Casquelourd.</p>
            <p>We're still researching the earlier Knox line.</p>
          </div>
        </div>
        <FamilyDirectory />
      </section>

      <section id="literary" className="wrap" aria-labelledby="writing">
        <Slab tone="lilac">
          <H2 id="writing">What I write about</H2>
          <div className="mt-6 grid gap-8 md:grid-cols-3" id="faith">
            <div><h3>Faith</h3><p className="mt-2">I grew up in the Black church. The poems ask God hard questions and don't pretend to have the answers yet. Doubt, desire, discipline and grace all end up in the same book.</p></div>
            <div><h3>Being a man</h3><p className="mt-2">Boys get taught to be tough before anyone lets them be gentle. I write about unlearning that, and about men figuring out how to name what hurts.</p></div>
            <div><h3>Mental health</h3><p className="mt-2">Therapy, breakdowns, loneliness and getting better all belong in poems for Black boys. If a book is for them, it should take their minds seriously too.</p></div>
          </div>
          <p className="mt-8 max-w-3xl">I write children's books too. I call the world all of this belongs to the Black Boy Lie universe: poems, stories, essays, pictures and live performance.</p>
          <figure className="mt-8 max-w-3xl"><blockquote className="font-display text-2xl leading-snug">"Wear your skin like the crown it is. Speak your truth like the prophecy it is. Love yourself like the revolution it is."</blockquote><figcaption className="mt-2">From <Link href="/books/poems-black-boy" className="link">Poems from a Black Boy</Link></figcaption></figure>
          <figure className="mt-8 max-w-3xl"><blockquote className="font-display text-2xl leading-snug">"Not everything that is faced can be changed, but nothing can be changed until it is faced."</blockquote><figcaption className="mt-2">James Baldwin</figcaption></figure>
          <p className="mt-8 flex flex-wrap gap-x-6"><Link href="/books" className="link">See the books</Link><Link href="/press#literary-archive" className="link">Poems in journals</Link><Link href="/legacy" className="link">Timeline</Link></p>
        </Slab>
      </section>

      <Anatomy />

      <section className="wrap section grid gap-12 md:grid-cols-2">
        <div id="athletics">
          <H2>On the court</H2>
          <p className="mt-4">I played basketball and football in high school, with seasons at Cristo Rey De La Salle, Bishop O'Dowd and Ygnacio Valley, where I graduated in {ATHLETIC_PROFILE.graduationYear}. I'm {ATHLETIC_PROFILE.height} and play forward and center. I haven't announced a college.</p>
          <p className="mt-4"><Link href="/sports" className="link">Athletic profile</Link></p>
        </div>
        <div id="leadership">
          <H2>With young people</H2>
          <p className="mt-4">I'm a director at <Out href="https://www.aafcbuilders.org/">Artists and Athletes for Change</Out>, and I founded <Out href="https://instagram.com/theteeshirteenss">The TeeShirtTeens</Out>, where young people turn their ideas into finished work.</p>
          <p className="mt-4">Neither one treats young artists and athletes as content or spectacle. We show up for the whole person, with mentorship and accountability, so what they make lasts.</p>
          <p className="mt-4">Neither one treats young people as content. The point is to back them as whole people, with mentors, a path, and somebody holding them to it.</p>
          <p className="mt-4"><Link href="/speaking" className="link">Bring me to your school or team</Link></p>
        </div>
      </section>

      <section id="connect" className="wrap pb-12" aria-labelledby="online">
        <H2 id="online">Find me online</H2>
        <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-2">
          {SITE_SOCIAL_LINKS.map((l) => <li key={l.href}><Out href={l.href}>{l.label}</Out></li>)}
        </ul>
      </section>
    </Page>
  );
}

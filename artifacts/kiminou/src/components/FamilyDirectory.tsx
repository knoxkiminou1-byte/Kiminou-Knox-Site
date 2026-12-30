import { useState } from "react";
import { Out } from "@/components/clay/kit";
import { useQueryParam } from "@/lib/useQueryParam";

export const FAMILY_PEOPLE = [
  {name:"Rev. Elisha Bonaparte McNair",branch:"McNair",relation:"Great-grandfather",note:"Military chaplain in postwar Germany; named in Martha Stark's 1949 account.",source:"Remapping Black Germany; family interview"},
  {name:"Sarah Lee Williams McNair",branch:"McNair",relation:"Great-grandmother",note:"Teacher; mother of Faye.",source:"2023 Dancers’ Group family interview"},
  {name:"Dr. Faye McNair-Knox",branch:"McNair",relation:"Maternal grandmother",note:"Scholar and former executive director of One East Palo Alto.",source:"Published memorial"},
  {name:"Ronald Knox",branch:"Knox",relation:"Maternal grandfather",note:"Father of RaShida Knox.",source:"Family-confirmed relationship"},
  {name:"RaShida Knox",branch:"Knox",relation:"Mother",note:"Contributor to longitudinal East Palo Alto language research; subject of An Ode to Rashida.",source:"Girlz II Women (2013); family-confirmed relationship"},
  {name:"Estella Mavis Knox",branch:"Knox",relation:"Grandfather's sister",note:"Sister of Ronald Knox.",source:"Published obituary"},
  ...["Joseph DeWitt McNair","Teirrah McNair","CorAnn Withers","Joyce Kolheim McNair"].map(name=>({name,branch:"McNair",relation:"Grandmother's sibling",note:"Named among Faye's siblings.",source:"Published memorial"})),
  {name:"Halili Knox",branch:"Connected",relation:"Aunt",note:"Performer and broadcaster.",source:"Published memorial and professional biography"},
  {name:"Muisi-Kongo Malonga",branch:"Connected",relation:"Aunt",note:"Dance artist; daughter of Faye and Malonga Casquelourd.",source:"2023 Dancers’ Group family interview"},
  {name:"Matsoua Malonga",branch:"Connected",relation:"Grandson of Faye",note:"Named among Faye's grandsons.",source:"Published memorial"},
  {name:"Kiminou Knox",branch:"Knox",relation:"Next generation",note:"Son of RaShida Knox; author and poet.",source:"Family-confirmed relationship"}
];
const publicSources = [
 {title:"Memorial for Dr. Faye McNair-Knox",publisher:"One East Palo Alto",url:"https://web.archive.org/web/20260905135815/https://www.1epa.org/home/one-east-palo-alto-pays-homage-to-our-fearless-leader-dr-faye-mcnair-knox",detail:"Organizational history, public service, family memorial."},
 {title:"Warren Award: Dr. Faye McNair Knox",publisher:"County of San Mateo",url:"https://www.smcgov.org/district-4/news/warren-award-dr-faye-mcnair-knox",detail:"Public recognition of community leadership."},
 {title:"Dr. Faye McNair Knox",publisher:"East Palo Alto Today",url:"https://www.epatoday.org/post/dr-faye-mcnair-knox",detail:"Published memorial and family history."},
 {title:"Obituary for Estella Mavis Knox",publisher:"East Bay Times / Legacy",url:"https://www.legacy.com/us/obituaries/eastbaytimes/name/estella-knox-obituary?id=16678687",detail:"Published Knox family record."},
 {title:"Keepers of Home: Muisi-kongo & Kiazi Malonga",publisher:"Dancers’ Group, 2023",url:"https://dancersgroup.org/2023/04/keepers-of-home-muisi-kongo-kiazi-malonga/",detail:"Oral history and family photographs."},
 {title:"Fua Dia Congo",publisher:"Malonga Arts Collective",url:"https://malongaartscollective.org/fua-dia-congo-about/",detail:"Institutional history of the dance company."},
 {title:"Muisi-kongo Malonga",publisher:"Alliance for California Traditional Arts",url:"https://actaonline.org/profile/muisi-kongo-malonga/",detail:"Artist profile and cultural lineage."},
 {title:"Remapping Black Germany",publisher:"Project MUSE / University of Massachusetts Press",url:"https://muse.jhu.edu/book/56819",detail:"Scholarly collection containing Martha Stark’s 1949 account."}
];

export default function FamilyDirectory() {
  const [query, setQuery] = useQueryParam("relative");
  const [branch, setBranch] = useState("All");
  const results = FAMILY_PEOPLE.filter((p) => (branch === "All" || p.branch === branch) && [p.name, p.relation, p.note].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <>
      <section id="family-directory" className="mt-16" aria-labelledby="family-directory-heading">
        <h3 id="family-directory-heading" className="!text-3xl">Look someone up</h3>
        <div className="mt-5 flex flex-wrap items-end gap-5">
          <label className="field grow sm:max-w-sm">Search relatives<input type="search" value={query} onChange={(e) => setQuery(e.target.value)} /></label>
          <label className="field">Branch<select value={branch} onChange={(e) => setBranch(e.target.value)}>{["All", "McNair", "Knox", "Connected"].map((b) => <option key={b}>{b}</option>)}</select></label>
          <p aria-live="polite" className="soft pb-3">{results.length} {results.length === 1 ? "person" : "people"}</p>
        </div>
        <ul className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-2">
          {results.map((p) => (
            <li key={p.name}>
              <h4 className="font-display text-xl">{p.name}</h4>
              <p>{p.relation}. {p.note}</p>
              <p className="soft small">Source: {p.source}</p>
            </li>
          ))}
        </ul>
        {!results.length && <p className="mt-6">Nobody by that name yet. <button type="button" className="link" onClick={() => { setQuery(""); setBranch("All"); }}>Show everyone</button></p>}
      </section>
      <section className="mt-16" aria-labelledby="family-sources">
        <h3 id="family-sources" className="!text-3xl">Where this comes from</h3>
        <p className="mt-3 max-w-2xl">These are the published records. Private family papers aren't reproduced here.</p>
        <ul className="mt-6 grid gap-x-12 gap-y-6 md:grid-cols-2">
          {publicSources.map((s) => <li key={s.url}><Out href={s.url}>{s.title}</Out><p className="small">{s.publisher}. {s.detail}</p></li>)}
        </ul>
      </section>
    </>
  );
}

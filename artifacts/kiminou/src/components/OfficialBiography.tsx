import { Link } from "wouter";
import profile from "@/content/author-profile.json";

// The sentences are Kiminou's approved wording. First and third person are kept
// apart so the second half can be copied straight into a program or article.
export default function OfficialBiography() {
  return (
    <div data-testid="official-biography">
      <div className="prose">
        <p>I was born in Hayward and raised in East Palo Alto. I write poetry and fiction, and much of my work deals with faith, family and the experiences of Black boys growing into men.</p>
        <p>I write about people who are still trying to understand themselves. Faith, family and love often find their way into those stories.</p>
        <p>I work with Artists and Athletes for Change. KimYaps is where I explore literature, psychology, philosophy and faith.</p>
        <p>Thanks for taking the time to learn a little about me.</p>
        <h2 className="!mt-10 !text-2xl">Short bio, free to reprint</h2>
        <p>{profile.shortBio}</p>
        <p>His bibliography comprises eight poetry collections and two children's books.</p>
        <p>He graduated from Ygnacio Valley High School in 2025, with a background in varsity basketball and football.</p>
        <h2 className="!mt-10 !text-2xl">Recently accepted</h2>
        <ul className="space-y-3">
          {profile.recentAcceptances.map(({ venue, acceptedOn, titles }) => (
            <li key={venue}><strong>{venue}</strong> accepted {titles.length === 1 ? `"${titles[0]}"` : `${["zero", "one", "two", "three", "four", "five"][titles.length] ?? titles.length} poems`} on {acceptedOn}. No publication date yet.</li>
          ))}
        </ul>
        <p><Link href="/press">See everything published so far</Link></p>
      </div>
    </div>
  );
}

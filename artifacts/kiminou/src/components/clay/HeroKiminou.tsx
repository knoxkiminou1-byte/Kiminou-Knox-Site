import { useState, type ReactNode } from "react";
import { Link } from "wouter";
import Controls from "@/components/clay/Controls";
import Kiminou, { type Act } from "@/components/clay/Kiminou";
import Scene from "@/components/clay/Scene";

const SCENES: { act: Act; button: string; say: string; href?: string; link?: string }[] = [
  { act: "wave", button: "Wave", say: "Hey, I'm Kiminou. Tap me." },
  { act: "dribble", button: "Hoop", say: "Forward and center, 6'7\".", href: "/sports", link: "See my game" },
  { act: "talk", button: "Talk", say: "I host a podcast called KimYaps.", href: "/podcast", link: "Hear it" },
  { act: "read", button: "Read", say: "Ten books so far.", href: "/books", link: "Pick one" },
  { act: "dj", button: "Radio", say: "I've got a radio station too.", href: "/podcast#radio", link: "Tune in" },
];

/** The opening shot: tap Kiminou and he moves on to the next thing he does. */
export default function HeroKiminou({ children }: { children: ReactNode }) {
  const [scene, setScene] = useState(0);
  const { act, say, href, link } = SCENES[scene];
  return (
    <>
      <Scene set="street" tall data-testid="hero-section" figure={<>
        <button type="button" className="kim-button" aria-label="Next move" onClick={() => setScene((scene + 1) % SCENES.length)}><Kiminou act={act} eager={scene === 0} /></button>
        <p className="bubble slab" aria-live="polite" key={scene}><span>{say}</span>{href && <> <Link href={href} className="link">{link}</Link></>}</p>
      </>}>{children}</Scene>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-1 pt-4">
        <div role="group" aria-label="Pick a move" className="moves flex flex-wrap gap-x-5">
          {SCENES.map((s, i) => <button key={s.act} type="button" className="nav-link min-h-11" aria-pressed={i === scene} onClick={() => setScene(i)}>{s.button}</button>)}
        </div>
        <Controls />
      </div>
    </>
  );
}

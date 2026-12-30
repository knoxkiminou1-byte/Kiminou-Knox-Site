import type { CSSProperties, ReactNode } from "react";
import { Link } from "wouter";
import ClayText, { type Tint } from "@/components/clay/ClayText";
import Controls from "@/components/clay/Controls";
import Kiminou, { type Act } from "@/components/clay/Kiminou";
import Scene, { type SetName } from "@/components/clay/Scene";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { KiminouImage } from "@/lib/kiminouMedia";
import { imageSrcSet } from "@/lib/kiminouMedia";

export type PropName =
  | "mic" | "ball" | "books" | "pencil" | "envelope" | "paper"
  | "tree" | "camera" | "clock" | "heart" | "candle";

/** A small plasticine prop: four held poses that play for a few seconds, then rest. */
export function Prop({ name, className = "" }: { name: PropName; className?: string }) {
  return <span aria-hidden="true" data-anim className={`prop ${className}`} style={{ "--clay": `url(/clay/${name}.webp)`, "--px": `url(/clay/px/${name}.webp)` } as CSSProperties} />;
}

/** Section heading in clay letters. */
export function H2({ children, tint, className, id }: { children: string; tint?: Tint; className?: string; id?: string }) {
  return <h2 id={id} className={className}><ClayText text={children} tint={tint} /></h2>;
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="outline-none">{children}</main>
      <aside className="walkway no-print" aria-hidden="true">
        <img src="/clay/set-street-1100.webp" alt="" width={1100} height={484} loading="lazy" decoding="async" />
        <span data-anim className="walk"><Kiminou act="walk" decorative /></span>
      </aside>
      <div className="wrap no-print"><Controls className="justify-end pt-2" /></div>
      <Footer />
    </>
  );
}

export function PageHead({ title, prop, act, set, morning, back, children, testId }: {
  title: string; prop?: PropName; act?: Act; set?: SetName; morning?: boolean; back?: { href: string; label: string }; children?: ReactNode; testId?: string;
}) {
  if (set) return (
    <Scene set={set} act={act} morning={morning}>
      {back && <p className="mb-4"><Link href={back.href} className="link">Back to {back.label}</Link></p>}
      <h1 data-testid={testId}><ClayText text={title} /></h1>
      {children && <div className="lede set-lede mt-5 space-y-4">{children}</div>}
    </Scene>
  );
  return (
    <div className="wrap prop-host grid items-center gap-x-10 gap-y-2 pt-8 pb-6 md:grid-cols-[1fr_auto] md:pt-14">
      <div>
        {back && <p className="mb-4"><Link href={back.href} className="link">Back to {back.label}</Link></p>}
        <h1 data-testid={testId}><ClayText text={title} /></h1>
        {children && <div className="lede mt-5 space-y-4">{children}</div>}
      </div>
      {act && <Kiminou act={act} eager className="-order-1 w-44 md:order-none md:w-80" />}
      {prop && <Prop name={prop} className="-order-1 w-36 md:order-none md:w-72" />}
    </div>
  );
}

export function Slab({ children, tone, className = "", as: Tag = "div", ...rest }: {
  children: ReactNode; tone?: "lilac" | "plum"; className?: string; as?: "div" | "article" | "section" | "li"; id?: string; style?: CSSProperties;
}) {
  return (
    <Tag className={`slab ${tone ? `slab-${tone}` : ""} ${className}`} {...rest}>
      <div className="slab-in">{children}</div>
    </Tag>
  );
}

export function Btn({ href, children, tone = "", ...rest }: { href: string; children: ReactNode; tone?: "" | "court" } & Record<`data-${string}`, string>) {
  const cls = `btn ${tone ? `btn-${tone}` : ""}`;
  return /^https?:/.test(href)
    ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>{children}</a>
    : <Link href={href} className={cls} {...rest}>{children}</Link>;
}

/** Link that leaves the site. */
export function Out({ href, children, className = "link" }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}

export function Photo({ image, sizes, eager, className = "" }: { image: KiminouImage; sizes: string; eager?: boolean; className?: string }) {
  return (
    <img
      src={image.src} srcSet={imageSrcSet(image)} sizes={sizes} alt={image.alt} width={image.width} height={image.height}
      loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" className={`photo ${className}`}
    />
  );
}

export type BookCoverData = { id: string; title: string; cover: string };

/** Covers are served from small WebP copies made by scripts/generate-cover-variants.mjs. */
export function Cover({ book, sizes, eager, className = "", alt }: { book: BookCoverData; sizes: string; eager?: boolean; className?: string; alt?: string }) {
  const { width, height } = COVER_SIZE[book.id] ?? { width: 2, height: 3 };
  const svg = book.cover.endsWith(".svg");
  return (
    <img
      src={svg ? book.cover : `/covers/web/${book.id}-640.webp`}
      srcSet={svg ? undefined : `/covers/web/${book.id}-320.webp 320w, /covers/web/${book.id}-640.webp 640w`}
      sizes={sizes} alt={alt ?? `Cover of ${book.title} by Kiminou Knox`} width={width} height={height}
      loading={eager ? "eager" : "lazy"} decoding="async" className={`cover ${className}`}
    />
  );
}
const COVER_SIZE: Record<string, { width: number; height: number }> = {
  "my-father": { width: 640, height: 1024 },
  "boys-raised-in-silence": { width: 640, height: 960 },
  "adventures-kiminou-chua": { width: 640, height: 823 },
  "world-of-imagination": { width: 640, height: 640 },
  "why-did-you-ghost-me": { width: 640, height: 960 },
  "7-16-74-an-ode-to-rashida": { width: 640, height: 853 },
  "spirit-solomon": { width: 640, height: 914 },
  "our-father": { width: 640, height: 914 },
  "poems-black-boy": { width: 640, height: 914 },
  "hopeless-romantic": { width: 640, height: 914 },
};

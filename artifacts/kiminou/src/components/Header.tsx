import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/books", label: "Books" },
  { href: "/author", label: "Bio" },
  { href: "/sports", label: "Athletics" },
  { href: "/podcast", label: "KimYaps" },
  { href: "/press", label: "Press" },
  { href: "/blog", label: "Essays" },
  { href: "/contact", label: "Contact" },
  { href: "/search", label: "Search" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const toggle = useRef<HTMLButtonElement>(null);
  const current = (href: string) => (href === "/" ? location === "/" : location.startsWith(href)) ? "page" as const : undefined;

  useEffect(() => setOpen(false), [location]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="no-print relative z-50" data-testid="header-main">
      <div className="wrap flex min-h-20 items-center justify-between gap-6 py-3">
        <Link href="/" className="font-display text-2xl no-underline" data-testid="logo-button">Kiminou Knox</Link>
        <nav aria-label="Main navigation" className="hidden flex-wrap justify-end gap-x-5 lg:flex">
          {NAV.map(({ href, label }) => (
            <Link key={href} href={href} className="nav-link" aria-current={current(href)} data-testid={`nav-${label.toLowerCase()}`}>{label}</Link>
          ))}
        </nav>
        <button ref={toggle} type="button" className="btn !min-h-12 !px-5 !py-2 lg:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!open} className="absolute inset-x-0 top-full px-3 lg:hidden">
        <div className="slab">
          <ul className="grid grid-cols-2 gap-x-4">
            {NAV.map(({ href, label }) => (
              <li key={href}><Link href={href} className="nav-link inline-block !py-3 text-xl" aria-current={current(href)} onClick={() => setOpen(false)}>{label}</Link></li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}

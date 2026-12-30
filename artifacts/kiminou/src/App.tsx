import { lazy, Suspense, useEffect, useRef, type ComponentType } from "react";
import { Redirect, Route, Router as WouterRouter, Switch, useLocation } from "wouter";
import RouteErrorBoundary from "@/components/RouteErrorBoundary";
import { PodcastPlayerProvider } from "@/components/PodcastPlayer";
import { applyRouteMeta } from "@/lib/routeMeta";

type Loader = () => Promise<{ default: ComponentType }>;
const page = (path: string, load: Loader) => ({ path, load, Component: lazy(load) });

export const PAGES = [
  page("/", () => import("@/pages/home")),
  page("/about", () => import("@/pages/About")),
  page("/works", () => import("@/pages/Works")),
  page("/speaking", () => import("@/pages/Speaking")),
  page("/contact", () => import("@/pages/Contact")),
  page("/now", () => import("@/pages/Now")),
  page("/search", () => import("@/pages/SiteSearch")),
  page("/admin/owner", () => import("@/pages/OwnerPortal")),
  page("/press/print", () => import("@/pages/PrintPressKit")),
  page("/press", () => import("@/pages/Press")),
  page("/media", () => import("@/pages/MediaGallery")),
  page("/sports", () => import("@/pages/Sports")),
  page("/sports/recruiting", () => import("@/pages/Recruiting")),
  page("/books", () => import("@/pages/Books")),
  page("/books/universe", () => import("@/pages/BookUniverse")),
  page("/books/:id", () => import("@/pages/BookDetail")),
  page("/author", () => import("@/pages/Author")),
  page("/legacy", () => import("@/pages/LegacyTimeline")),
  page("/blog", () => import("@/pages/Blog")),
  page("/blog/:slug", () => import("@/pages/BlogPost")),
  page("/reading-list", () => import("@/pages/ReadingList")),
  page("/podcast", () => import("@/pages/Podcast")),
  page("/start-here", () => import("@/pages/StartHere")),
  page("/poetry", () => import("@/pages/SeoLibraryPage")),
  page("/poetry/:topic", () => import("@/pages/SeoLibraryPage")),
  page("/quotes", () => import("@/pages/SeoLibraryPage")),
  page("/quotes/:topic", () => import("@/pages/SeoLibraryPage")),
];
const NotFound = lazy(() => import("@/pages/not-found"));

const REDIRECTS: Record<string, string> = {
  "/home": "/", "/splash": "/", "/work": "/", "/portfolio": "/",
  "/press-kit": "/press", "/presskit": "/press", "/basketball": "/sports", "/kimyaps": "/podcast",
};

/** Keeps the tab title, description and canonical right after in-page navigation, and handles #anchors. */
function RouteEffects() {
  const [location] = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (!first.current) applyRouteMeta(location);
    const initial = first.current;
    first.current = false;
    const toHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id && document.getElementById(id);
      if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
      return !!target;
    };
    if (!window.location.hash) {
      if (!initial) window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    if (toHash()) return;
    // The page's own chunk may still be loading.
    const observer = new MutationObserver(() => toHash() && observer.disconnect());
    observer.observe(document.body, { childList: true, subtree: true });
    const stop = setTimeout(() => observer.disconnect(), 5000);
    return () => { observer.disconnect(); clearTimeout(stop); };
  }, [location]);
  return null;
}

function Routes() {
  const [location] = useLocation();
  return (
    // Keyed on location so one page that fails never traps the whole visit.
    <RouteErrorBoundary key={location}>
      <Suspense fallback={<div className="min-h-screen" />}>
        <Switch>
          {PAGES.map(({ path, Component }) => <Route key={path} path={path} component={Component} />)}
          {Object.entries(REDIRECTS).map(([from, to]) => <Route key={from} path={from}><Redirect to={to} replace /></Route>)}
          <Route component={NotFound} />
        </Switch>
      </Suspense>
    </RouteErrorBoundary>
  );
}

export default function App({ ssrPath }: { ssrPath?: string }) {
  return (
    <WouterRouter ssrPath={ssrPath}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[99] focus:bg-ink focus:px-5 focus:py-3 focus:text-paper">Skip to content</a>
      <PodcastPlayerProvider>
        <RouteEffects />
        <Routes />
      </PodcastPlayerProvider>
    </WouterRouter>
  );
}

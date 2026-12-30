import { createRoot, hydrateRoot } from "react-dom/client";
import App, { PAGES } from "./App";
import { restoreSwitches, watchAnimations } from "./lib/motion";
import "./index.css";

restoreSwitches();
const root = document.getElementById("root")!;
const path = window.location.pathname.replace(/\/+$/, "") || "/";
const matches = (pattern: string) => new RegExp(`^${pattern.replace(/:\w+/g, "[^/]+")}$`).test(path);
const current = PAGES.find((page) => matches(page.path));

// Every public page arrives as finished HTML. Fetch its code first, then attach
// React to what is already on screen, so nothing flashes or moves.
const start = () => (root.dataset.page === path ? hydrateRoot(root, <App />) : (root.replaceChildren(), createRoot(root).render(<App />)));
if (current) void current.load().then(start, start);
else start();
watchAnimations();

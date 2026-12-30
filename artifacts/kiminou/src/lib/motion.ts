import { useSyncExternalStore } from "react";

/** Two visitor switches, remembered between visits: the pixel version of the site, and holding still. */
type Switch = "pixel" | "still";
const listeners = new Set<() => void>();
const has = (name: Switch) => document.documentElement.classList.contains(name);

function set(name: Switch, on: boolean) {
  document.documentElement.classList.toggle(name, on);
  try { localStorage.setItem(`kk-${name}`, on ? "1" : ""); } catch { /* private window */ }
  listeners.forEach((l) => l());
}
export function restoreSwitches() {
  for (const name of ["pixel", "still"] as const) {
    try { if (localStorage.getItem(`kk-${name}`)) document.documentElement.classList.add(name); } catch { /* private window */ }
  }
}
export function useSwitch(name: Switch): [boolean, () => void] {
  const on = useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => has(name), () => false);
  return [on, () => set(name, !has(name))];
}

/** Rests every animation that is off screen, so scrolling to one starts it. */
export function watchAnimations() {
  const seen = new WeakSet<Element>();
  const eye = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) target.toggleAttribute("data-off", !isIntersecting);
  }, { rootMargin: "0px 0px -6% 0px" });
  let queued = false;
  const scan = () => {
    queued = false;
    document.querySelectorAll("[data-anim]").forEach((el) => { if (!seen.has(el)) { seen.add(el); eye.observe(el); } });
  };
  scan();
  new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(scan); } }).observe(document.body, { childList: true, subtree: true });
}

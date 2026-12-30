import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "wouter";

type Episode = { title: string; audioUrl: string };
const Context = createContext<{ episode: Episode | null; play: (episode: Episode) => void }>({ episode: null, play: () => {} });
export const usePodcastPlayer = () => useContext(Context);

/** Sits outside the routes, so an episode keeps playing while you move around the site. */
export function PodcastPlayerProvider({ children }: { children: ReactNode }) {
  const [episode, setEpisode] = useState<Episode | null>(null);
  const [error, setError] = useState("");
  const audio = useRef<HTMLAudioElement>(null);

  const play = (next: Episode) => {
    if (!/^https?:\/\//i.test(next.audioUrl)) return;
    setError("");
    setEpisode(next);
    const el = audio.current;
    if (!el) return;
    if (el.getAttribute("src") !== next.audioUrl) el.src = next.audioUrl;
    void el.play().catch(() => setError("Press play to start the episode."));
  };
  const close = () => {
    const el = audio.current;
    el?.pause();
    el?.removeAttribute("src");
    el?.load();
    setEpisode(null);
    setError("");
  };
  useEffect(() => { // one voice at a time: starting any audio pauses the rest
    const only = (e: Event) => document.querySelectorAll("audio").forEach((a) => a !== e.target && a.pause());
    document.addEventListener("play", only, true);
    return () => document.removeEventListener("play", only, true);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("podcast-playing", !!episode);
    return () => document.documentElement.classList.remove("podcast-playing");
  }, [episode]);

  return (
    <Context.Provider value={{ episode, play }}>
      {children}
      <aside hidden={!episode} aria-label="KimYaps audio player" className="no-print fixed inset-x-0 bottom-0 z-[60] bg-ink px-4 py-3 text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
          <p className="min-w-0 flex-1 truncate"><Link href="/podcast" className="link">KimYaps</Link>: {episode?.title}</p>
          <audio ref={audio} controls preload="none" className="h-11 w-full sm:w-80" aria-label="Episode playback" onError={() => episode && setError("That audio won't load right now. Try Apple Podcasts or Spotify.")} />
          <button type="button" onClick={close} className="link min-h-11 self-start sm:self-auto">Close player</button>
        </div>
        {error && <p role="status" className="mx-auto max-w-6xl">{error}</p>}
      </aside>
    </Context.Provider>
  );
}

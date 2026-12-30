import feed from "../../public/podcast-episodes.json";

export type Episode = {
  title: string; guid: string; datePublished: string; duration: string; description: string;
  audioUrl: string; audioType: string; transcriptUrl?: string;
};
// Pulled from the podcast host at build time by scripts/generate-seo.mjs.
export const EPISODES: Episode[] = (feed.episodes as Episode[]).map((episode) => ({
  ...episode,
  title: episode.title.replace(/\s*\|\s*KimYaps$/, "").replace(/\s*\|\s*/g, ": "),
}));

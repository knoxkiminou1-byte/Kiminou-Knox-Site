import type { CSSProperties } from "react";

/** Plasticine Kiminou. Each act is eight held poses in one strip (scripts/clay/kiminou.h). */
export const ACTS = {
  wave: "waving, with a red book under one arm",
  dribble: "dribbling a basketball in a red uniform",
  talk: "talking into a microphone",
  read: "reading a blue book",
  walk: "walking",
  shrug: "shrugging",
  dj: "in headphones, riding the beat",
} as const;
export type Act = keyof typeof ACTS;

export default function Kiminou({ act, className = "", eager, decorative }: { act: Act; className?: string; eager?: boolean; decorative?: boolean }) {
  return (
    <span data-anim className={`kim kim-${act} ${className}`}>
      <img
        key={act} src={`/clay/k-${act}.webp`} width={440} height={4576} style={{ "--px": `url(/clay/px/k-${act}.webp)` } as CSSProperties}
        alt={decorative ? "" : `Clay figure of Kiminou ${ACTS[act]}`} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async"
      />
    </span>
  );
}

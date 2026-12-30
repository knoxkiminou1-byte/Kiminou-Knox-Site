import type { ReactNode } from "react";
import Kiminou, { type Act } from "@/components/clay/Kiminou";

/** Clay film sets (scripts/clay/sets.h). Kiminou stands on the mark in each one. */
export type SetName = "street" | "court" | "studio" | "stage" | "library";

export default function Scene({ set, act, morning, tall, figure, children, className = "", ...rest }: {
  set: SetName; act?: Act; morning?: boolean; tall?: boolean; figure?: ReactNode; children?: ReactNode; className?: string;
} & Record<`data-${string}`, string | undefined>) {
  return (
    <section className={`set set-${set} ${morning ? "set-morning" : ""} ${tall ? "set-tall" : ""} ${className}`} {...rest}>
      <div className="set-sky" aria-hidden="true">
        {set === "street" && !morning && <><i data-anim className="stars" /><i className="moon" /></>}
        {(set === "court" || morning) && <><i data-anim className="cloud" /><i data-anim className="cloud cloud-2" /></>}
      </div>
      <div className="set-in">
        <img className="set-img" src={`/clay/set-${set}.webp`} srcSet={`/clay/set-${set}-1100.webp 1100w, /clay/set-${set}.webp 1500w`} sizes="(min-width: 1024px) 100vw, 62rem" width={1500} height={660} alt="" fetchPriority="high" decoding="async" />
        {set === "studio" && <span className="sign" aria-hidden="true">On air</span>}
        {figure ?? (act && <Kiminou act={act} eager />)}
      </div>
      <div className="wrap set-copy">{children}</div>
    </section>
  );
}

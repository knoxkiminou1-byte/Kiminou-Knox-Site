import { useRef } from "react";

/** The ball drops on the ten books, bounces and settles. Tap the stack to throw it again. */
export default function Hero() {
  const stack = useRef<HTMLButtonElement>(null);
  const again = () => {
    const el = stack.current;
    if (!el) return;
    el.classList.remove("play");
    void el.offsetWidth; // restart the poses from the first frame
    el.classList.add("play");
  };
  return (
    <button ref={stack} type="button" onClick={again} className="stack play" aria-label="Bounce the clay basketball on the stack of ten books">
      <img src="/clay/hero-rest.webp" srcSet="/clay/hero-rest-480.webp 480w, /clay/hero-rest.webp 760w" sizes="(min-width: 1024px) 560px, 92vw" alt="" width={760} height={851} fetchPriority="high" />
      <img className="pressed" src="/clay/hero-press.webp" srcSet="/clay/hero-press-480.webp 480w, /clay/hero-press.webp 760w" sizes="(min-width: 1024px) 560px, 92vw" alt="" width={760} height={851} />
      <span className="shade" />
      <span className="bounce" />
    </button>
  );
}

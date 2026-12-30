import { useSwitch } from "@/lib/motion";

/** Swap the clay for pixels, or stop everything moving. */
export default function Controls({ className = "" }: { className?: string }) {
  const [pixel, togglePixel] = useSwitch("pixel");
  const [still, toggleStill] = useSwitch("still");
  return (
    <p className={`flex flex-wrap gap-x-6 gap-y-1 ${className}`}>
      <button type="button" className="link min-h-11" aria-pressed={pixel} onClick={togglePixel}>{pixel ? "Back to clay" : "Pixel me"}</button>
      <button type="button" className="link min-h-11" aria-pressed={still} onClick={toggleStill}>{still ? "Start moving" : "Hold still"}</button>
    </p>
  );
}

import { useEffect, useState } from "react";

/** A text field that picks up ?name= from the address once the page is live. */
export function useQueryParam(name: string) {
  const [value, setValue] = useState("");
  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get(name);
    if (initial) setValue(initial);
  }, [name]);
  return [value, setValue] as const;
}

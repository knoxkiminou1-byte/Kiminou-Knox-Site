import { prerenderToNodeStream } from "react-dom/static";
import App from "./App";

/** Finished HTML for one page, with every lazy chunk resolved. Used at build time only. */
export async function render(path: string) {
  const { prelude } = await prerenderToNodeStream(<App ssrPath={path} />, {
    onError(error) { throw error; },
  });
  let html = "";
  for await (const chunk of prelude) html += chunk;
  return html;
}

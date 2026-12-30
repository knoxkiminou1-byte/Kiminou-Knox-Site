import { Btn, Page, PageHead } from "@/components/clay/kit";

export default function NotFound() {
  return (
    <Page>
      <PageHead title="That page isn't here" act="shrug"><p>The link may be old, or the page moved. Try the search, or start from home.</p></PageHead>
      <div className="wrap flex flex-wrap gap-x-8 gap-y-5 pb-24 pl-2"><Btn href="/">Go home</Btn><Btn href="/search" tone="court">Search the site</Btn></div>
    </Page>
  );
}

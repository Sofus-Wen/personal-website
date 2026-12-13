import List from "@/src/components/List";
import Page from "@/src/components/Page";
import { INTRO } from "@/src/content/inspiration";

export default function Inspiration() {
  return (
    <Page title="inspiration">
      <div className="stack">
        <List groups={[{ items: INTRO }]} />
      </div>
    </Page>
  );
}

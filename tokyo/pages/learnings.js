import List from "@/src/components/List";
import Page from "@/src/components/Page";
import { INTRO } from "@/src/content/learnings";

export default function Learnings() {
  return (
    <Page title="learnings">
      <div className="stack">
        <List groups={[{ items: INTRO }]} />
      </div>
    </Page>
  );
}

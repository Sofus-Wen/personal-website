import EssayList from "@/src/components/EssayList";
import Page from "@/src/components/Page";
import { INTRO, sortedEssays } from "@/src/content/learnings";

export default function Learnings() {
  return (
    <Page title="learnings">
      <p className="year-label">{INTRO}</p>
      <div className="stack">
        <EssayList essays={sortedEssays()} />
      </div>
    </Page>
  );
}

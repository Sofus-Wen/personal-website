import ContentList from "@/src/components/ContentList";
import Page from "@/src/components/Page";
import { INTRO, ITEMS } from "@/src/content/inspiration";

export default function Inspiration() {
  return (
    <Page title="inspiration">
      <div className="stack">
        <div className="intro">
          {INTRO.map((line) => (
            <p className="year-label" key={line}>
              {line}
            </p>
          ))}
        </div>
        <ContentList items={ITEMS} />
      </div>
    </Page>
  );
}

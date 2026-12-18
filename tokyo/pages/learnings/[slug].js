import EssayBody from "@/src/components/EssayBody";
import Page from "@/src/components/Page";
import { ESSAYS, fullDate } from "@/src/content/learnings";

export default function Essay({ essay }) {
  return (
    <Page title={essay.title}>
      <p className="year-label">{`by sofus wenøe, ${fullDate(essay.date)}`}</p>
      <div className="stack">
        <EssayBody body={essay.body} />
      </div>
    </Page>
  );
}

export function getStaticPaths() {
  return {
    paths: ESSAYS.map((essay) => ({ params: { slug: essay.slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  return { props: { essay: ESSAYS.find((e) => e.slug === params.slug) } };
}

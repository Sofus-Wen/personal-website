import Link from "./Link";
import { monthYear } from "../content/learnings";

/* The essays index: title on the left, month and year on the right, a hairline
   between rows. */
export default function EssayList({ essays }) {
  return (
    <div className="essay-list">
      {essays.map((essay) => (
        <div className="essay-row" key={essay.slug}>
          <Link href={`/learnings/${essay.slug}`}>{essay.title}</Link>
          <span className="essay-date">{monthYear(essay.date)}</span>
        </div>
      ))}
    </div>
  );
}

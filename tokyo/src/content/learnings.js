/* Essays. Add one object to ESSAYS and it gets a page at /learnings/<slug>
   and a row on the index, newest first.
     slug   the url
     title  shown as the heading and in the index
     date   "YYYY-MM-DD"
     body   an array of blocks, in order:
              { p: "a paragraph" }
              { h: "a small heading" }
              { ul: ["a bullet", { lead: "bold start.", text: "rest of it" }] }
   The essay below is a sample. Replace it with a real one. */
export const INTRO = "notes on things i figured out.";

export const ESSAYS = [
  {
    slug: "sample-essay",
    title: "sample essay",
    date: "2026-12-18",
    body: [
      { p: "a first line, written the way you would say it." },
      {
        ul: [
          "a rough thought, left rough",
          { lead: "do the work.", text: "the lead can be bold." },
          "another one",
        ],
      },
      { h: "a small heading" },
      { p: "and a closing paragraph." },
    ],
  },
];

const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

/* Parsed by hand so the date never shifts with the reader's timezone. */
function parts(date) {
  const [y, m, d] = date.split("-").map(Number);
  return { y, m: MONTHS[m - 1], d };
}

export function monthYear(date) {
  const { y, m } = parts(date);
  return `${m} ${y}`;
}

export function fullDate(date) {
  const { y, m, d } = parts(date);
  return `${m} ${d}, ${y}`;
}

export function sortedEssays() {
  return [...ESSAYS].sort((a, b) => (a.date < b.date ? 1 : -1));
}

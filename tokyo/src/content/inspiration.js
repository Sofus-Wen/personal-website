/* The inspiration list: things watched, read or listened to that left you
   better. One entry per piece.
     name    the title
     href    optional link (no href renders as plain text)
     length  optional, shown muted after the title, e.g. "1hr 30m"
     notes   optional lines under the entry
     loved   true for the ones you keep coming back to (shown in red)
   The three entries below are samples. Replace them with the real list. */
export const INTRO = [
  "things i watched, read or listened to, and came out better.",
  "not favorites. just the ones that changed something.",
  "the red ones i keep coming back to.",
];

export const ITEMS = [
  {
    key: "sample-1",
    name: "a sample entry",
    length: "1hr 30m",
    loved: true,
    notes: ["a line on why it stuck."],
  },
  { key: "sample-2", name: "another sample entry", length: "30m" },
  { key: "sample-3", name: "a third one", length: "2hr" },
];

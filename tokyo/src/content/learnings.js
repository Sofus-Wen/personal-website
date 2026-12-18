/* Essays. Add one object to ESSAYS and it gets a page at /learnings/<slug>
   and a row on the index, newest first.
     slug   the url
     title  shown as the heading and in the index
     date   "YYYY-MM-DD"
     body   an array of blocks, in order:
              { p: "a paragraph" }
              { h: "a small heading" }
              { q: "a pulled line" }
              { ul: ["a bullet", { lead: "bold start.", text: "rest of it" }] } */
export const INTRO = "notes on things i figured out.";

export const ESSAYS = [
  {
    slug: "the-stories-we-live-inside",
    title: "The Stories We Live Inside",
    date: "2026-12-18",
    body: [
      { p: "I\u2019ve been thinking a lot about why I was so happy during my high school exchange in Japan." },
      { p: "And as silly as it might sound, I think a big part of it was an anime called Toradora." },
      { p: "Before going to Japan, I had watched a lot of anime. It gave me a model of the world. A world where everyday life was beautiful, where seemingly insignificant moments were meaningful & where relationships developed through simply spending time together." },
      { p: "It was a generous story in which the characters eventually got what they deserved." },
      { p: "And when I went to Japan, I had this external story that I could apply to my own life." },
      { p: "I would notice things that resembled the story, find joy in them, and through experiencing them, continually reinforce my model of the world." },
      { p: "The more I experienced it, the more I believed it. And the more I believed it, the more I noticed it." },

      { h: "Our models of the world" },
      { p: "In October 2022, I attended a course with Joseph Riggio, and in March 2023, I had the opportunity to study with Richard Bandler, one of the co-founders of Neuro-Linguistic Programming (NLP)." },
      { p: "One of the most valuable ideas I\u2019ve taken away from studying NLP is that we don\u2019t necessarily respond to the world as it is. We respond to our internal representation of it." },
      { p: "In NLP, there\u2019s a saying:" },
      { q: "The map is not the territory." },
      { p: "Two people can experience the same external event, yet have completely different internal experiences of it." },
      { p: "What\u2019s particularly interesting to me is that we have some influence over how we construct those internal experiences." },
      { p: "In NLP, there\u2019s a concept called submodalities. Essentially, these are the qualities of our internal representations." },
      { p: "When you think of a memory:" },
      {
        ul: [
          "How big is the picture?",
          "Is it close to you or far away?",
          "Is it moving or still?",
          "Is it bright or dark?",
          "Are you experiencing it through your own eyes, or watching yourself from the outside?",
          "What sounds accompany it?",
        ],
      },
      { p: "Submodalities gave me a toolbox through which I could work with my self-image, experiment with anchoring & apply what I\u2019d learned from different forms of meditation and reading The Power of Now." },
      { p: "Something I\u2019ve found interesting through experimenting with my own submodalities is that I can sometimes change how I feel about an experience without changing what actually happened." },
      { p: "The content of the memory remains the same, but the way I experience it changes." },
      { p: "And I wonder whether something similar happens on a larger scale with the stories we tell ourselves about life." },

      { h: "The stories we reinforce" },
      { p: "When I went to Japan, I entered with almost zero judgment." },
      { p: "I was curious about everything. Things that might otherwise have been mundane were interesting to me. Going to school, eating lunch with my classmates, taking the train home." },
      { p: "I already had a model of the world in which these things were beautiful." },
      { p: "And because I noticed the beauty in them, I had more experiences that reinforced that model." },
      { p: "I think this can work in both directions." },
      { p: "If you continually look for reasons why the world is a disappointing place, you\u2019ll probably find them. And if those experiences reinforce your model of the world, you\u2019ll become increasingly good at finding them." },
      { p: "The same might be true for beauty." },
      { p: "This isn\u2019t to say that our external circumstances don\u2019t matter. They do, tremendously. Nor do I think we should deceive ourselves into believing something that isn\u2019t true." },
      { p: "But there are often multiple truths present within the same experience. And we have some influence over which ones we pay attention to." },

      { h: "Finding a new story" },
      { p: "One of the things I\u2019m currently struggling with is finding a model of the world beyond high school." },
      { p: "The story I had back then served me incredibly well. But that chapter of my life has ended, and I can\u2019t necessarily apply the same story to the next one." },
      { p: "Which makes me wonder:" },
      {
        ul: [
          "What stories should I expose myself to?",
          "What models of the world do I want to develop?",
          "And how can I develop a model that allows me to both see the world truthfully & experience the beauty within it?",
        ],
      },
      { p: "I don\u2019t have an answer yet." },
      { p: "But I increasingly think that the books we read, the films we watch, the people we surround ourselves with & the stories we repeatedly expose ourselves to deserve more consideration." },
      { p: "Not only because they entertain or educate us, but because they might influence the very way in which we experience being alive." },

      { h: "Further exploration" },
      { p: "If you\u2019re curious about how we construct our internal experiences, I\u2019d recommend exploring:" },
      {
        ul: [
          "Using Your Brain for a Change by Richard Bandler, particularly his work on submodalities.",
          "Joseph Riggio\u2019s work on personal narratives and models of the world.",
          "Toradora!, if you\u2019re curious about the story that influenced mine.",
        ],
      },
      { p: "I don\u2019t necessarily subscribe to every claim made within NLP, but I\u2019ve found experimenting with some of its ideas valuable in my own life." },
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

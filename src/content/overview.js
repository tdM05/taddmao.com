// Overview — personal fields, each with one or more items.
// Uniform shape: every field = { label, side, items: [...] }.
//   side: "right" = content on the left, label on the right (wires go leftward)
//         "left"  = label on the left, content on the right (Music-style)
// Each item: { title, desc, media?, href?, linkText? }
//   media: { type: "image", src, alt } | { type: "video", youtube } | null
// Add items freely — the connector wires are measured at runtime and just work.

export const fields = [
  {
    label: "RESEARCH",
    side: "right",
    intro:
      "My primary interest is AI verification research with a formal methods approach. Other than research, I play piano, violin, and like to do art.",
    items: [
      {
        title: "Does the Proof Prove It That Way? Faithful Formalization of Elements Proofs",
        desc:
          "Preprint. Developed a methodology to formalize mathematical proofs in Lean, focusing on Euclidean geometry. Advised by Ziyang Li (Johns Hopkins) & Xujie Si (Toronto).",
        media: null,
        href: "https://arxiv.org/abs/2608.15432",
        linkText: "read the preprint",
      },
      {
        title: "Aligning Faithfulness for Theory-Scale Autoformalization",
        desc:
          "Under review at ICLR 2027. We created a benchmark and method for judging whether an AI's formal translation of math actually says what the original words meant, and pinpointing where it goes wrong. Advised by Ziyang Li (Johns Hopkins) & Xujie Si (Toronto).",
        media: null,
        href: "https://arxiv.org/abs/2610.18498",
        linkText: "read the preprint",
      },
      {
        title: "Agent Interest and Capability: When Does Decentralized Value Learning Scale?",
        desc:
          "Under review at AAMAS 2027. We ask when many agents can each learn their own value function and still scale, and give conditions for when this works. Advised by Prof. Peter Marbach.",
        media: null,
        href: "https://taddmao.com/aamas2027.pdf",
        linkText: "read the preprint",
      },
      {
        title: "Merged a lemma into Mathlib",
        desc:
          "Contributed Int.closure_eq_zmultiples to Mathlib, the core formal-mathematics library for Lean 4.",
        media: null,
        href: "https://github.com/leanprover-community/mathlib4/pull/39435",
        linkText: "see the PR",
      },
      {
        title: "NSERC Undergraduate Student Research Award",
        desc:
          "A competitive national award funding a summer of full-time research (2026).",
        media: null,
        href: null,
        linkText: "with Prof. Xujie Si",
      },
      {
        title: "CRA Outstanding Undergraduate Researcher — Honorable Mention",
        desc:
          "A North America–wide award from the Computing Research Association; nominated by the University of Toronto's Department of Computer Science (2026–2027).",
        media: null,
        href: null,
        linkText: null,
      },
    ],
  },
  {
    label: "MUSIC",
    side: "left",
    items: [
      {
        title: "Rachmaninoff Piano Concerto No. 2",
        desc: "First movement, as piano soloist with orchestra.",
        media: { type: "video", youtube: "QQw3YbyWdOQ" },
        size: "lg",
        href: "https://www.youtube.com/watch?v=QQw3YbyWdOQ",
        linkText: "watch",
      },
      {
        title: "Vivaldi — Summer",
        desc:
          "With the Prince George Youth Symphony Orchestra: the advanced players each performed a movement from Vivaldi's Four Seasons as soloists. This was mine.",
        media: { type: "video", youtube: "X775PDQ1uRE" },
        size: "sm",
        href: "https://www.youtube.com/watch?v=X775PDQ1uRE",
        linkText: "watch",
      },
    ],
  },
  {
    label: "ART",
    side: "right",
    items: [
      {
        title: "Still life — charcoal",
        desc: "Traditional graphite & charcoal, from an intensive art program.",
        media: { type: "image", src: "/final-sketch.jpg", alt: "Charcoal still life of a clay pot, apple, and pear" },
        size: "lg",
        href: null,
        linkText: null,
      },
      {
        title: "Cave of Zalarus — digital painting",
        desc: "A digital environment study.",
        media: { type: "image", src: "/cave-of-zalarus.jpg", alt: "Digital painting looking out from inside a glowing cave" },
        size: "sm",
        href: null,
        linkText: null,
      },
      {
        title: "The Fourth Eye — 3D model",
        desc:
          "A character I designed and sculpted in Blender. Drag to look around.",
        media: { type: "model", model: "fourth_eye" },
        size: "sm",
        href: null,
        linkText: null,
      },
    ],
  },
];

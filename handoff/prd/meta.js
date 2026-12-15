/* Shared by build-prd.js (the Word file) and build-gdoc.js (the Google Doc): the version, the links, the rules every
   feature keeps and the shape of a PRD, so the two say the same. */
const REPO = "https://github.com/will3pmg/florin-app-mvp-v0";
module.exports = {
  VERSION: "1.0",
  DATE: "December 3, 2026",
  PROTO: "https://claude.ai/artifact/8Y7riZMHdzy5BqV4HXzeFB",
  FIGMA: "https://www.figma.com/design/6lE1EmYO0KMkP7YYyxKEfz",
  REPO,
  WORD: `${REPO}/blob/main/handoff/prd/out/florin-app-refresh-prd.docx`,

  /* [the bold lead, the rest] */
  RULES: [
    ["Read against the person's own usual", ", never anyone else's. Never \"healthy\", \"normal\", \"improving\" or \"worsening\"."],
    ["No diagnosis, prediction, treatment or cure.", " Signs that need a clinician (blood, black or tar-like stools, fever, vomiting that won't stop, weight loss, waking at night to go) go to primary care with a Teal note, never interpreted."],
    ["Colour carries meaning.", " Plum is the person's usual (Ray on dark), Gold is a shift, Teal is context. No red, no green."],
    ["A day with nothing logged is never a zero.", " It is drawn as nothing: the date alone."],
    ["Every number is computed", " from the person's logs, never typed into copy."],
    ["Our own words", " for consistency and the check-in. Licensed clinical scales are not named, quoted or adapted."],
    ["Copy:", " no em dashes, no exclamation points, no humour. Florin Health, then Florin; Ask Florin; FloraScore as one word."],
    ["Spacing, radius and colour", " come from the DESIGN.md scales and the six brand tokens."]
  ],

  /* the nine sections of a PRD, in order */
  SHAPE: [
    ["Why", "The problem, who it's for, and the decision behind it, with who made it and when. Three bullets at most."],
    ["What it is", "Two or three sentences a new teammate could repeat."],
    ["How it works", "One row per part of the screen: what it shows, what it does, the exact copy."],
    ["States", "What changes: new person, learning, no data, a sign for a clinician, Free, Dark."],
    ["Rules", "What must never break here, beyond the rules every feature keeps."],
    ["Done when", "Numbered acceptance criteria QA can test without asking."],
    ["Not in this version", "What we decided to leave out, so nobody builds it by accident."],
    ["Open questions", "At most two, each with who decides. \"Decide first\" marks the ten that hold up the build."],
    ["References", "The prototype screen, the Figma frame and the code to read."]
  ]
};

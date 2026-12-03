/* Florin app refresh: the PRD handoff for Adam, as a Florin-branded Word file.

   node handoff/prd/build-prd.js <out.docx>          (then python3 handoff/prd/embed-fonts.py <out.docx>)

   Draft 0.1, for Will's review of the structure: how to read it, the rules every feature keeps, the list of features
   with the why of each, the shape of one PRD, and one PRD written in that shape (Today). The rest follow once Will has
   read the shape. Type is DM Sans (body), DM Sans Light (titles), Lora (ledes and the why) and Space Mono (labels),
   embedded by embed-fonts.py; colours are the six brand tokens and the app's own ink and line values. */
const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType,
  Header, Footer, PageNumber, TabStopType, LevelFormat, ExternalHyperlink, VerticalAlign, PageBreak, TableLayoutType, LineRuleType
} = require("docx");

/* ---------- tokens ---------- */
const C = {
  forest: "00352B", cream: "F9F7F2", ray: "EEFFA3", plum: "4F2641", teal: "396E7C", gold: "D1BD7E",
  ink2: "36544C", ink3: "5D766F", line: "DCE1DE", card2: "F1EEE6", shiftInk: "695612", tint: "EFF4F5"
};
const F = { body: "DM Sans", light: "DM Sans Light", medium: "DM Sans Medium", serif: "Lora", mono: "Space Mono" };
const PAGE_W = 12240, MARGIN = 1224, CONTENT = PAGE_W - MARGIN * 2; // US Letter, 0.85in sides: 9792 DXA

/* ---------- small builders ---------- */
const run = (text, o = {}) => new TextRun({ text, font: o.font || F.body, size: o.size || 20, color: o.color || C.forest, bold: o.bold, italics: o.italics, allCaps: o.caps, characterSpacing: o.track });
const kicker = (text, o = {}) => new Paragraph({ spacing: { before: o.before || 0, after: o.after == null ? 120 : o.after }, keepNext: true, children: [run(text, { font: F.mono, size: o.size || 15, color: o.color || C.teal, caps: true, track: 30 })] });
const p = (children, o = {}) => new Paragraph({
  spacing: { before: o.before || 0, after: o.after == null ? 140 : o.after, line: o.line || 300, lineRule: LineRuleType.AUTO }, keepNext: o.keepNext, alignment: o.align,
  children: typeof children === "string" ? [run(children, o)] : children
});
const lede = (text, o = {}) => p([run(text, { font: F.serif, size: o.size || 24, color: o.color || C.ink2 })], { after: o.after == null ? 240 : o.after, line: 340, lineRule: LineRuleType.AUTO });
const h1 = (text, o = {}) => new Paragraph({ pageBreakBefore: o.pageBreak !== false, spacing: { before: 0, after: 160 }, keepNext: true, children: [run(text, { font: F.light, size: 44, color: C.forest })] });
const h2 = (num, text) => new Paragraph({
  spacing: { before: 320, after: 120 }, keepNext: true,
  border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: C.line, space: 6 } },
  children: [run(num ? `${num}   ` : "", { font: F.mono, size: 16, color: C.teal }), run(text, { font: F.medium, size: 26, color: C.forest })]
});
const bullet = (children, level = 0) => new Paragraph({ numbering: { reference: "dot", level }, spacing: { after: 80, line: 290, lineRule: LineRuleType.AUTO }, children: typeof children === "string" ? [run(children)] : children });
const numbered = (children, ref = "num") => new Paragraph({ numbering: { reference: ref, level: 0 }, spacing: { after: 90, line: 290, lineRule: LineRuleType.AUTO }, children: typeof children === "string" ? [run(children)] : children });
const link = (text, url) => new ExternalHyperlink({ link: url, children: [new TextRun({ text, font: F.body, size: 20, color: C.teal, underline: {} })] });
const spacer = (after = 120) => new Paragraph({ spacing: { after }, children: [] });

/* a table: a Forest header row in Space Mono, rows on white and Cream, hairline rules */
const cellBorders = { top: { style: BorderStyle.SINGLE, size: 4, color: C.line }, bottom: { style: BorderStyle.SINGLE, size: 4, color: C.line }, left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }, right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" } };
const cellPara = (v, o = {}) => {
  if (v instanceof Paragraph) return v;
  const parts = Array.isArray(v) ? v : [v];
  return new Paragraph({ spacing: { after: 40, line: 270, lineRule: LineRuleType.AUTO }, children: parts.map((x) => (x instanceof TextRun || x instanceof ExternalHyperlink ? x : run(String(x), { size: o.size || 18, bold: o.bold, font: o.font, color: o.color }))) });
};
function table(cols, rows, o = {}) {
  const total = cols.reduce((a, c) => a + c.w, 0);
  const widths = cols.map((c) => Math.round((c.w / total) * CONTENT));
  widths[widths.length - 1] += CONTENT - widths.reduce((a, b) => a + b, 0);
  const head = new TableRow({
    tableHeader: true, cantSplit: true,
    children: cols.map((c, i) => new TableCell({
      width: { size: widths[i], type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, color: "auto", fill: C.forest },
      margins: { top: 90, bottom: 90, left: 120, right: 120 }, borders: cellBorders, verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({ spacing: { after: 0 }, children: [run(c.h, { font: F.mono, size: 14, color: C.cream, caps: true, track: 20 })] })]
    }))
  });
  const body = rows.map((r, ri) => new TableRow({
    cantSplit: true,
    children: r.map((v, i) => {
      /* a cell of several lines is an array of arrays (each line its runs); anything else is one line */
      const lines = Array.isArray(v) && v.length && v.every((x) => Array.isArray(x)) ? v : [v];
      return new TableCell({
        width: { size: widths[i], type: WidthType.DXA },
        shading: { type: ShadingType.CLEAR, color: "auto", fill: o.zebra !== false && ri % 2 ? C.cream : "FFFFFF" },
        margins: { top: 90, bottom: 70, left: 120, right: 120 }, borders: cellBorders,
        children: lines.map((ln) => cellPara(ln, cols[i]))
      });
    })
  }));
  return new Table({ width: { size: CONTENT, type: WidthType.DXA }, columnWidths: widths, layout: TableLayoutType.FIXED, rows: [head, ...body] });
}
/* a callout: one cell on Cream with a Plum rule on its left (the why) */
function callout(label, paras, color = C.plum) {
  return new Table({
    width: { size: CONTENT, type: WidthType.DXA }, columnWidths: [CONTENT], layout: TableLayoutType.FIXED,
    rows: [new TableRow({ children: [new TableCell({
      width: { size: CONTENT, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, color: "auto", fill: C.cream },
      margins: { top: 180, bottom: 120, left: 280, right: 240 },
      borders: { left: { style: BorderStyle.SINGLE, size: 24, color }, top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }, bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }, right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" } },
      children: [kicker(label, { color, after: 100 }), ...paras]
    })] })]
  });
}
/* a metadata strip: label over value, in a row */
function meta(items) {
  const w = Math.floor(CONTENT / items.length), widths = items.map(() => w);
  widths[widths.length - 1] += CONTENT - w * items.length;
  return new Table({
    width: { size: CONTENT, type: WidthType.DXA }, columnWidths: widths, layout: TableLayoutType.FIXED,
    rows: [new TableRow({ children: items.map(([k, v], i) => new TableCell({
      width: { size: widths[i], type: WidthType.DXA }, margins: { top: 100, bottom: 100, left: i ? 160 : 0, right: 120 },
      borders: { top: { style: BorderStyle.SINGLE, size: 12, color: C.forest }, bottom: { style: BorderStyle.SINGLE, size: 4, color: C.line }, left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }, right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" } },
      children: [kicker(k, { size: 13, color: C.ink3, after: 40 }), new Paragraph({ spacing: { after: 0, line: 270, lineRule: LineRuleType.AUTO }, children: [run(v, { size: 18 })] })]
    })) })]
  });
}

/* ---------- links ---------- */
const PROTO = "https://claude.ai/artifact/8Y7riZMHdzy5BqV4HXzeFB";
const FIGMA = "https://www.figma.com/design/6lE1EmYO0KMkP7YYyxKEfz";
const FIGMA_HOME = "https://www.figma.com/design/6lE1EmYO0KMkP7YYyxKEfz?node-id=82-2";
const REPO = "https://github.com/will3pmg/florin-app-mvp-v0";

/* ---------- the features ---------- */
const FEATURES = [
  ["Logging", [
    ["F1", "Log a BM", "Seven tiles in our own words, then a short form for the details. After five BMs, a tile saves in one tap.", "Logging is the habit everything else reads. The old slider wasn't intuitive (Will, Oct 12). Decisions 1 and 2.", "Free", "P0"],
    ["F2", "No BM, and earlier days", "Log No BM for today or any past day, and add to an earlier day from the plus menu.", "An empty day is unknown; a No BM day is information. FloraScore needs a BM or No BM on 2 of the last 3 days.", "Free", "P0"],
    ["F3", "Log symptoms", "The symptom pills, then how strong and how long, and a note.", "Symptoms moved out of the BM log (Will, Oct 12). They make FloraScore's comfort part.", "Free", "P0"],
    ["F4", "Log a meal", "One box for the day, by voice or text. A photo of a meal for members.", "Foods can only be compared with ordinary days when meals are logged on most days. Decision 6.", "Free; photo Member", "P1"]
  ]],
  ["Today and the score", [
    ["F5", "Today (Home)", "A FloraScore strip, this week as a row of days, then the day picked with its logs.", "Getting around and logging first, as the current app does, with FloraScore always in view (Will's pick, Nov 5).", "Free", "P0"],
    ["F6", "Your usual", "Each person's own window, BM count and forms, learned from their logs and read from day 14.", "Florin never compares a person with anyone else. Every reading in the app is against their own usual.", "Free", "P0"],
    ["F7", "FloraScore", "One number a day from timing, how often, form and comfort, with the person's own usual range.", "One number to check, built only from what the person logs, never from meals.", "Free; why it moved Member", "P0"]
  ]],
  ["Looking back", [
    ["F8", "History", "A month of day marks; a tapped day shows its logs, as the list would.", "One screen a month replaces a long scroll. Decision 4.", "Free", "P1"],
    ["F9", "Weekly check-in", "Four questions, about a minute, on a day the person picks. Never blocks logging.", "The one weekly reason to come back, decoupled from Insights (Will, Oct 12). Decision 5.", "Free", "P1"],
    ["F10", "Insights", "Cards for FloraScore, Trend, Your days, Timing, Frequency, Form, Symptoms, Check-in and Patterns, over 7, 30 or 90 days.", "Data that's easy to read, with an obvious way to go deeper (the brief's second goal). Will's picks, Nov 7 and 8.", "7 days Free; 30 and 90 Member", "P1"],
    ["F11", "Insight details", "A page per card: a state word, what moved it, and a day by day chart to scrub.", "Oura's depth in Florin's own design (Will, Nov 7).", "Member", "P1"],
    ["F12", "Patterns and the food check", "Foods that tend to come before symptoms, held back until meals are logged on most days; a 14-day food check.", "Meals logged only on bad days make everyday foods look linked to symptoms.", "Member", "P2"]
  ]],
  ["Help", [
    ["F13", "Ask Florin", "A chat that answers from the person's own logs, inside clear guardrails.", "Add chat (Will, Oct 12). Free gets one answer a week; questions about seeing a doctor are always answered.", "Member; 1 a week Free", "P1"],
    ["F14", "Signs for a clinician", "A log with a sign shows a Teal note, When to see a clinician, and a report to bring.", "Safety: signs go to primary care and are never interpreted.", "Free; report Member", "P0"]
  ]],
  ["Account", [
    ["F15", "Onboarding", "Eight short steps. The rest is asked when the answer changes something.", "Short gets people logging sooner. Decision 9.", "Free", "P0"],
    ["F16", "Profile and settings", "Name, BM reminder, check-in day, connected apps, and deleting logs or the account.", "People own their data and can leave cleanly.", "Free", "P1"],
    ["F17", "Easy view", "Larger text and simpler screens, a setting anyone can turn on.", "For people who find the standard screens hard to read. Decision 8.", "Free", "P1"],
    ["F18", "Membership", "What Free keeps, what membership adds, and one paywall.", "The business model. Teasers blur the person's own counts and never show made-up content.", "n/a", "P0"]
  ]],
  ["Foundation", [
    ["F19", "Design system", "Tokens (App colour in Light and Dark, spacing, radius, type), components, and the Ask button.", "One source for both themes and every screen. It is in Figma as variables.", "n/a", "P0"]
  ]]
];

/* ---------- the document ---------- */
const children = [];

/* cover */
children.push(
  spacer(1800),
  kicker("Florin Health · Handoff for Adam", { size: 16 }),
  new Paragraph({ spacing: { after: 0, line: 240, lineRule: LineRuleType.AUTO }, children: [run("The Florin app refresh", { font: F.light, size: 72, color: C.forest })] }),
  new Paragraph({ spacing: { after: 480, line: 240, lineRule: LineRuleType.AUTO }, children: [run("Product requirements", { font: F.light, size: 72, color: C.teal })] }),
  lede("What we're building, feature by feature, and why each one exists. Written so a developer can build from it and a reviewer can check it against the prototype.", { size: 26, after: 600 }),
  meta([["Prepared for", "Adam"], ["Review", "Will"], ["Version", "0.1, draft for review"], ["Date", "December 3, 2026"]]),
  spacer(240),
  p([run("This draft holds the list of features and one PRD, Today, written in the shape every PRD will take. Once the shape is agreed, the rest follow it.", { size: 18, color: C.ink2 })])
);

/* how to read */
children.push(
  h1("How to read this"),
  lede("Each feature gets one short PRD in the same shape. Behaviour and copy come from the prototype; layout and tokens from Figma; code and the full rules from GitHub."),
  table([{ h: "Source", w: 1.1 }, { h: "What it holds", w: 2.6 }, { h: "Where", w: 2.3 }], [
    ["Prototype", "Every screen and state, live. The behaviour and the copy to build.", [link("Florin App Refresh", PROTO)]],
    ["Figma", "Every screen as editable layers, Light and Dark, bound to the design tokens.", [link("Florin app handoff", FIGMA)]],
    ["GitHub", "The prototype's code, the design system (DESIGN.md) and the rules (CLAUDE.md), on main.", [link("will3pmg/florin-app-mvp-v0", REPO)]]
  ]),
  spacer(200),
  h2("", "Rules every feature keeps"),
  bullet([run("Read against the person's own usual", { bold: true }), run(", never anyone else's. Never \"healthy\", \"normal\", \"improving\" or \"worsening\".")]),
  bullet([run("No diagnosis, prediction, treatment or cure.", { bold: true }), run(" Signs that need a clinician (blood, black or tar-like stools, fever, vomiting that won't stop, weight loss, waking at night to go) go to primary care with a Teal note, never interpreted.")]),
  bullet([run("Colour carries meaning.", { bold: true }), run(" Plum is the person's usual (Ray on dark), Gold is a shift, Teal is context. No red, no green.")]),
  bullet([run("A day with nothing logged is never a zero.", { bold: true }), run(" It is drawn as nothing: the date alone.")]),
  bullet([run("Every number is computed", { bold: true }), run(" from the person's logs, never typed into copy.")]),
  bullet([run("Our own words", { bold: true }), run(" for consistency and the check-in. Licensed clinical scales are not named, quoted or adapted.")]),
  bullet([run("Copy:", { bold: true }), run(" no em dashes, no exclamation points, no humour. Florin Health, then Florin; Ask Florin; FloraScore as one word.")]),
  bullet([run("Spacing, radius and colour", { bold: true }), run(" come from the DESIGN.md scales and the six brand tokens.")])
);

/* the features */
children.push(
  h1("The features"),
  lede("Nineteen features in six groups. Priority is proposed: P0 ships first, P1 next, P2 after. Plan says what Free keeps and what membership adds."),
);
FEATURES.forEach(([group, rows], gi) => {
  children.push(kicker(group, { before: gi ? 280 : 0, after: 100 }));
  children.push(table(
    [{ h: "ID", w: 0.42 }, { h: "Feature", w: 1.15 }, { h: "What it is", w: 2.2 }, { h: "Why", w: 2.2 }, { h: "Plan", w: 0.95 }, { h: "P", w: 0.38 }],
    rows.map(([id, name, what, why, plan, pr]) => [
      [run(id, { font: F.mono, size: 16, color: C.teal })],
      [run(name, { size: 18, font: F.medium })],
      what,
      [run(why, { font: F.serif, size: 17, color: C.ink2, italics: true })],
      [run(plan || "Both", { size: 16, color: C.ink2 })],
      [run(pr, { font: F.mono, size: 16, color: pr === "P0" ? C.plum : C.ink2, bold: pr === "P0" })]
    ])
  ));
});

/* the shape of a PRD */
children.push(
  h1("The shape of each PRD"),
  lede("Nine short sections, always in this order. Most PRDs fit on two or three pages. This is the part to review before the rest are written."),
  table([{ h: "#", w: 0.35 }, { h: "Section", w: 1.4 }, { h: "What goes in it", w: 4.3 }], [
    [[run("1", { font: F.mono, size: 16, color: C.teal })], [run("Why", { font: F.medium, size: 18 })], "The problem, who it's for, and the decision behind it, with who made it and when. Three bullets at most."],
    [[run("2", { font: F.mono, size: 16, color: C.teal })], [run("What it is", { font: F.medium, size: 18 })], "Two or three sentences a new teammate could repeat."],
    [[run("3", { font: F.mono, size: 16, color: C.teal })], [run("How it works", { font: F.medium, size: 18 })], "One row per part of the screen: what it shows, what it does, the exact copy."],
    [[run("4", { font: F.mono, size: 16, color: C.teal })], [run("States", { font: F.medium, size: 18 })], "What changes: new person, learning, no data, a sign for a clinician, Free, Dark."],
    [[run("5", { font: F.mono, size: 16, color: C.teal })], [run("Rules", { font: F.medium, size: 18 })], "What must never break here, beyond the rules every feature keeps."],
    [[run("6", { font: F.mono, size: 16, color: C.teal })], [run("Done when", { font: F.medium, size: 18 })], "Numbered acceptance criteria QA can test without asking."],
    [[run("7", { font: F.mono, size: 16, color: C.teal })], [run("Not in this version", { font: F.medium, size: 18 })], "What we decided to leave out, so nobody builds it by accident."],
    [[run("8", { font: F.mono, size: 16, color: C.teal })], [run("Open questions", { font: F.medium, size: 18 })], "At most two, each with who decides."],
    [[run("9", { font: F.mono, size: 16, color: C.teal })], [run("References", { font: F.medium, size: 18 })], "The prototype screen, the Figma frame and the code to read."]
  ])
);

/* ---------- F5: Today ---------- */
children.push(
  h1("F5   Today (Home)"),
  meta([["Priority", "P0"], ["Plan", "Free"], ["Status", "Decided"], ["Depends on", "F1, F2, F6, F7, F9"]]),
  spacer(240),
  callout("1   Why", [
    bullet([run("People open the app to log and to get around, as they do in the current app. Today keeps this week in view and any day one tap away. ", { font: F.serif, size: 21 }), run("Will's pick, Compact, Nov 5.", { font: F.serif, size: 21, italics: true, color: C.ink2 })]),
    bullet([run("FloraScore stays at the top, read against the person's own usual range, so the one number is always in view.", { font: F.serif, size: 21 })]),
    bullet([run("A quiet week shouldn't read as a list of things undone. Someone who goes once or twice a week sees dates, not five Add buttons. ", { font: F.serif, size: 21 }), run("Will, Nov 12 and 19.", { font: F.serif, size: 21, italics: true, color: C.ink2 })])
  ]),
  h2("2", "What it is"),
  p("Today opens on a short FloraScore strip, then this week as a row of seven days, then the day picked (today first) with its logs one line each. A due check-in is one row. Logging happens from the plus button in the tab bar, which logs for the day picked."),
  h2("3", "How it works"),
  table([{ h: "Part", w: 1.3 }, { h: "What it shows and does", w: 4.7 }], [
    [[run("Top", { font: F.medium, size: 18 })], "A greeting by time of day with the first name, \"Good evening, Sarah\". The avatar opens Profile."],
    [[run("FloraScore strip", { font: F.medium, size: 18 })], "Today's FloraScore as a button to its page. The week's change in one sentence, \"This week's average is 3 above last week's.\" A thin bar of the usual range with today's dot, labelled \"Your usual 74 to 82\". An Insights button. While another day is picked, the label reads \"FloraScore · Today\"."],
    [[run("This week", { font: F.medium, size: 18 })], "Monday to Sunday. The header: an arrow a week back, the month (\"Oct 2026\", opens History on that day), the legend's info button, \"Today\" when on another week, and an arrow a week on. The arrows stop at the first week and this week. A swipe steps a week."],
    [[run("Day marks", { font: F.medium, size: 18 })], [
      [run("Plum ring: ", { bold: true, size: 18 }), run("within the person's usual (Ray on dark).", { size: 18 })],
      [run("Gold, filled: ", { bold: true, size: 18 }), run("outside the usual.", { size: 18 })],
      [run("Ink 3 ring: ", { bold: true, size: 18 }), run("not counted, or logged before day 14.", { size: 18 })],
      [run("Teal ring: ", { bold: true, size: 18 }), run("a log noted for a clinician.", { size: 18 })],
      [run("Date alone: ", { bold: true, size: 18 }), run("nothing logged. No ring, nothing under it.", { size: 18 })],
      [run("Teal square under the day: ", { bold: true, size: 18 }), run("symptoms logged. Days still to come are faded and can't be tapped.", { size: 18 })]
    ]],
    [[run("Check-in row", { font: F.medium, size: 18 })], "Only when due: \"Weekly check-in\", \"Due tonight · about a minute\", Start and Skip."],
    [[run("The day picked", { font: F.medium, size: 18 })], "Today by default. Its name, one line on how it sat against the usual (\"Within your usual timing, BM count and forms.\"), its count, and its logs one line each: time, mark, word and details. A log opens to edit."],
    [[run("Logging", { font: F.medium, size: 18 })], "The plus button logs for the day picked (\"Log for Friday, Oct 9\" in place of \"Log for an earlier day\"). Today with nothing logged shows the BM tiles; from 5 PM, \"No BM today?\". A past day with nothing logged offers \"No BM on Friday, Oct 9?\" in one tap, with Undo."],
    [[run("Fine print", { font: F.medium, size: 18 })], "\"Florin Health shows patterns in your own data. It doesn't diagnose, treat or prevent any condition. If a symptom is new for you or keeps showing up, talk to a clinician.\""]
  ].map((r) => r), { zebra: true }),
  spacer(80),
  p([run("Example values are the demo's, for Sarah with 12 weeks of logs. Every one is computed from the person's own logs.", { size: 16, color: C.ink3, italics: true })]),
  h2("4", "States"),
  table([{ h: "State", w: 1.6 }, { h: "What changes", w: 4.4 }], [
    [[run("Learning, days 1 to 13", { font: F.medium, size: 18 })], "The strip shows \"Day 5 of 14\" with 14 steps. Logged days show as Logged (Ink 3), not read. The legend starts open."],
    [[run("No score today", { font: F.medium, size: 18 })], "\"No score\", then \"It needs a BM, or No BM, logged on 2 of your last 3 days.\" No bar and no week's change."],
    [[run("Sign for a clinician", { font: F.medium, size: 18 })], "A Teal note under the strip opens When to see a clinician. The number stays, with \"Not read against your usual today\" and no bar. Today's mark is Teal."],
    [[run("Free", { font: F.medium, size: 18 })], "The score opens the paywall. Days before the last 7 show only as logged, with \"Every day against your usual, with Florin membership\"."],
    [[run("Dark", { font: F.medium, size: 18 })], "The same layout. Every colour comes from the App colour token's Dark value."],
    [[run("Easy view on", { font: F.medium, size: 18 })], "Easy has its own Today (F17)."]
  ]),
  h2("5", "Rules"),
  bullet("A flagged today is read against nothing: no shift, no within, no count."),
  bullet("Gold means a shift and only a shift."),
  bullet("Tap targets are at least 44 by 44. The days are tabs: arrow keys move, Enter picks, and a screen reader hears each day's reading."),
  h2("6", "Done when"),
  numbered("Today opens with today picked, and the Today tab always comes back to today."),
  numbered("The week runs Monday to Sunday; the arrows stop at the first week and this week; a swipe steps one week."),
  numbered("Each day's mark matches its reading in the table above. A day with nothing logged shows its date only."),
  numbered("Tapping a day shows it below without a sheet; focus stays on it, and a screen reader hears its reading."),
  numbered("With a past day picked, plus logs to that day, and the new log shows under it after saving."),
  numbered("\"No BM on <day>?\" logs No BM in one tap, the day's mark updates, and Undo removes it."),
  numbered("With no score, the strip shows \"No score\" and the rule, and never a week's change."),
  numbered("With a sign for a clinician today, the Teal note shows and the bar is hidden."),
  numbered("On Free, the score opens the paywall and days before the last 7 show only as logged."),
  numbered("Light and Dark share one layout, and every colour is an App colour token."),
  h2("7", "Not in this version"),
  bullet("Score first and Day first layouts. They stay as alternatives on Figma's Reference page."),
  bullet("A sentence on what stood out today (Score first's)."),
  bullet("Streaks. Florin doesn't reward logging, and a broken streak reads as a failure."),
  h2("8", "Open questions"),
  bullet([run("Is a Gold ring, with the day's line a tap away, enough without a sentence on what stood out? ", {}), run("Will, after the focus test.", { italics: true, color: C.ink2 })]),
  bullet([run("For someone who goes once or twice a week, should onboarding ask how often they usually go, and offer a nightly No BM reminder? ", {}), run("Will.", { italics: true, color: C.ink2 })]),
  h2("9", "References"),
  bullet([run("Prototype: ", { bold: true }), link("Florin App Refresh", PROTO), run(", Screens, Home: Compact.")]),
  bullet([run("Figma: ", { bold: true }), link("Home, Screens, editable", FIGMA_HOME), run(", nine states, each in Light and Dark.")]),
  bullet([run("Code: ", { bold: true }), run("refresh-variants.js (Compact) and data viz.md, section 3.", { color: C.ink2 })])
);

/* ---------- header, footer, styles ---------- */
const header = new Header({ children: [new Paragraph({
  tabStops: [{ type: TabStopType.RIGHT, position: CONTENT }], spacing: { after: 0 },
  children: [run("FLORIN HEALTH", { font: F.mono, size: 13, color: C.ink3, track: 30 }), run("\tAPP REFRESH · PRODUCT REQUIREMENTS · DRAFT 0.1", { font: F.mono, size: 13, color: C.ink3, track: 20 })]
})] });
const footer = new Footer({ children: [new Paragraph({
  tabStops: [{ type: TabStopType.RIGHT, position: CONTENT }],
  border: { top: { style: BorderStyle.SINGLE, size: 4, color: C.line, space: 6 } },
  children: [run("For the Florin team. Not for patients.", { size: 14, color: C.ink3 }), new TextRun({ children: ["\t", PageNumber.CURRENT], font: F.mono, size: 14, color: C.ink3 })]
})] });

const doc = new Document({
  creator: "Florin Health", title: "The Florin app refresh: product requirements", description: "PRD handoff for Adam, draft 0.1",
  styles: {
    default: {
      document: { run: { font: F.body, size: 20, color: C.forest }, paragraph: { spacing: { line: 300, lineRule: LineRuleType.AUTO } } },
      heading1: { run: { font: F.light, size: 44, color: C.forest }, paragraph: { spacing: { before: 0, after: 160 }, keepNext: true } },
      heading2: { run: { font: F.medium, size: 26, color: C.forest }, paragraph: { spacing: { before: 320, after: 120 }, keepNext: true } }
    },
    characterStyles: [{ id: "Hyperlink", name: "Hyperlink", run: { color: C.teal, underline: {} } }]
  },
  numbering: { config: [
    { reference: "dot", levels: [{ level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { run: { color: C.gold, font: F.body }, paragraph: { indent: { left: 360, hanging: 260 } } } }] },
    { reference: "num", levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1", alignment: AlignmentType.LEFT, style: { run: { font: F.mono, size: 16, color: C.teal }, paragraph: { indent: { left: 400, hanging: 400 } } } }] }
  ] },
  sections: [{
    properties: { page: { size: { width: PAGE_W, height: 15840 }, margin: { top: 1296, bottom: 1152, left: MARGIN, right: MARGIN, header: 576, footer: 576 } }, titlePage: true },
    headers: { default: header, first: new Header({ children: [new Paragraph({ children: [] })] }) },
    footers: { default: footer, first: new Footer({ children: [new Paragraph({ children: [run("For the Florin team. Not for patients.", { size: 14, color: C.ink3 })] })] }) },
    children
  }]
});

Packer.toBuffer(doc).then((b) => { fs.writeFileSync(process.argv[2] || "florin-prd.docx", b); console.log("wrote", process.argv[2]); });

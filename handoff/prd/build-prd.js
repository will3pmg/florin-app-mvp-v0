/* Florin app refresh: the PRD handoff for Adam, as a Florin-branded Word file.

   node handoff/prd/build-prd.js <out.docx>          (then python3 handoff/prd/embed-fonts.py <out.docx>)

   Version 1.0: how to read it, the rules every feature keeps, the list of features with the why of each (each name
   links to its PRD), the shape of a PRD, then one PRD per feature, drawn from features/F1.js to F19.js (F5, Today, is
   the model; features/README.md says the shape). The short version for Will is build-brief.js, from the same files.
   Type is DM Sans (body), DM Sans Light (titles), Lora (ledes and the why) and Space Mono (labels), embedded by
   embed-fonts.py; colours are the six brand tokens and the app's own ink and line values. */
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, BorderStyle, AlignmentType,
  Header, Footer, PageNumber, TabStopType, LevelFormat, ExternalHyperlink, InternalHyperlink, Bookmark, VerticalAlign,
  TableLayoutType, LineRuleType
} = require("docx");

const FEATURES = require("./features/index.js");
const VERSION = "1.0", DATE = "December 3, 2026";

/* ---------- tokens ---------- */
const C = {
  forest: "00352B", cream: "F9F7F2", ray: "EEFFA3", plum: "4F2641", teal: "396E7C", gold: "D1BD7E",
  ink2: "36544C", ink3: "5D766F", line: "DCE1DE", card2: "F1EEE6", shiftInk: "695612", tint: "EFF4F5"
};
const F = { body: "DM Sans", light: "DM Sans Light", medium: "DM Sans Medium", serif: "Lora", mono: "Space Mono" };
const PAGE_W = 12240, MARGIN = 1224, CONTENT = PAGE_W - MARGIN * 2; // US Letter, 0.85in sides: 9792 DXA

/* straight quotes in the data become typographic ones on the page (not in Space Mono, where code names live) */
const curl = (s) => String(s).replace(/"([^"]*)"/g, "“$1”").replace(/(\w)'(\w)/g, "$1’$2").replace(/(\s|^)'/g, "$1‘").replace(/'/g, "’");

/* ---------- small builders ---------- */
const run = (text, o = {}) => new TextRun({ text: (o.font || F.body) === F.mono ? text : curl(text), font: o.font || F.body, size: o.size || 20, color: o.color || C.forest, bold: o.bold, italics: o.italics, allCaps: o.caps, characterSpacing: o.track });
const kicker = (text, o = {}) => new Paragraph({ spacing: { before: o.before || 0, after: o.after == null ? 120 : o.after }, keepNext: true, children: [run(text, { font: F.mono, size: o.size || 15, color: o.color || C.teal, caps: true, track: 30 })] });
const p = (children, o = {}) => new Paragraph({
  spacing: { before: o.before || 0, after: o.after == null ? 140 : o.after, line: o.line || 300, lineRule: LineRuleType.AUTO }, keepNext: o.keepNext, alignment: o.align,
  children: typeof children === "string" ? [run(children, o)] : children
});
const lede = (text, o = {}) => p([run(text, { font: F.serif, size: o.size || 24, color: o.color || C.ink2 })], { after: o.after == null ? 240 : o.after, line: 340 });
const h1 = (text, o = {}) => new Paragraph({
  pageBreakBefore: o.pageBreak !== false, spacing: { before: 0, after: 160 }, keepNext: true,
  children: o.anchor ? [new Bookmark({ id: o.anchor, children: [run(text, { font: F.light, size: 44, color: C.forest })] })] : [run(text, { font: F.light, size: 44, color: C.forest })]
});
const h2 = (num, text) => new Paragraph({
  spacing: { before: 300, after: 120 }, keepNext: true,
  border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: C.line, space: 6 } },
  children: [run(num ? `${num}   ` : "", { font: F.mono, size: 16, color: C.teal }), run(text, { font: F.medium, size: 26, color: C.forest })]
});
const bullet = (children, level = 0) => new Paragraph({ numbering: { reference: "dot", level }, spacing: { after: 80, line: 290, lineRule: LineRuleType.AUTO }, children: typeof children === "string" ? [run(children)] : children });
const numbered = (children, instance) => new Paragraph({ numbering: { reference: "num", level: 0, instance }, spacing: { after: 90, line: 290, lineRule: LineRuleType.AUTO }, children: typeof children === "string" ? [run(children)] : children });
const link = (text, url, o = {}) => new ExternalHyperlink({ link: url, children: [new TextRun({ text, font: F.body, size: o.size || 20, color: C.teal, underline: {} })] });
const jump = (text, anchor, o = {}) => new InternalHyperlink({ anchor, children: [new TextRun({ text, font: o.font || F.medium, size: o.size || 18, color: C.forest, underline: { color: C.line } })] });
const spacer = (after = 120) => new Paragraph({ spacing: { after }, children: [] });
const isRun = (x) => x instanceof TextRun || x instanceof ExternalHyperlink || x instanceof InternalHyperlink;

/* a table: a Forest header row in Space Mono, rows on white and Cream, hairline rules */
const cellBorders = { top: { style: BorderStyle.SINGLE, size: 4, color: C.line }, bottom: { style: BorderStyle.SINGLE, size: 4, color: C.line }, left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }, right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" } };
const cellPara = (v, o = {}) => {
  if (v instanceof Paragraph) return v;
  const parts = Array.isArray(v) ? v : [v];
  return new Paragraph({ spacing: { after: 40, line: 270, lineRule: LineRuleType.AUTO }, children: parts.map((x) => (isRun(x) ? x : run(String(x), { size: o.size || 18, bold: o.bold, font: o.font, color: o.color }))) });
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
    rows: [new TableRow({ cantSplit: true, children: [new TableCell({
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
const REPO = "https://github.com/will3pmg/florin-app-mvp-v0";
const figmaAt = (node) => (node ? `${FIGMA}?node-id=${node}` : FIGMA);

/* ---------- the PRDs, one file each ---------- */
const ids = FEATURES.flatMap(([, rows]) => rows.map((r) => r[0]));
const PRD = {};
ids.forEach((id) => {
  const file = path.join(__dirname, "features", `${id}.js`);
  if (fs.existsSync(file)) PRD[id] = require(file);
});
const missing = ids.filter((id) => !PRD[id]);
if (missing.length) console.warn("no PRD file yet for", missing.join(", "));
const anchor = (id) => `prd_${id}`;

/* ---------- the document ---------- */
const children = [];
const total = ids.length;

/* cover */
children.push(
  spacer(1800),
  kicker("Florin Health · Handoff for Adam", { size: 16 }),
  new Paragraph({ spacing: { after: 0, line: 240, lineRule: LineRuleType.AUTO }, children: [run("The Florin app refresh", { font: F.light, size: 72, color: C.forest })] }),
  new Paragraph({ spacing: { after: 480, line: 240, lineRule: LineRuleType.AUTO }, children: [run("Product requirements", { font: F.light, size: 72, color: C.teal })] }),
  lede("What we're building, feature by feature, and why each one exists. Written so a developer can build from it and a reviewer can check it against the prototype.", { size: 26, after: 600 }),
  meta([["Prepared for", "Adam"], ["Review", "Will"], ["Version", `${VERSION}, complete draft`], ["Date", DATE]]),
  spacer(240),
  p([run(`The list of ${total} features first, then one short PRD for each, all in the same shape. Every feature name in the list links to its PRD.`, { size: 18, color: C.ink2 })])
);

/* how to read */
children.push(
  h1("How to read this"),
  lede("Each feature gets one short PRD in the same shape. Behaviour and copy come from the prototype; layout and tokens from Figma; code and the full rules from GitHub."),
  table([{ h: "Source", w: 1.1 }, { h: "What it holds", w: 2.6 }, { h: "Where", w: 2.3 }], [
    ["Prototype", "Every screen and state, live. The behaviour and the copy to build.", [link("Florin App Refresh", PROTO, { size: 18 })]],
    ["Figma", "Every screen as editable layers, Light and Dark, bound to the design tokens.", [link("Florin app handoff", FIGMA, { size: 18 })]],
    ["GitHub", "The prototype's code, the design system (DESIGN.md) and the rules (CLAUDE.md), on main.", [link("will3pmg/florin-app-mvp-v0", REPO, { size: 18 })]]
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
  lede(`${total} features in ${FEATURES.length} groups. Priority is proposed: P0 ships first, P1 next, P2 after. Plan says what Free keeps and what membership adds. Each name links to its PRD.`)
);
FEATURES.forEach(([group, rows], gi) => {
  children.push(kicker(group, { before: gi ? 280 : 0, after: 100 }));
  children.push(table(
    [{ h: "ID", w: 0.42 }, { h: "Feature", w: 1.15 }, { h: "What it is", w: 2.2 }, { h: "Why", w: 2.2 }, { h: "Plan", w: 0.95 }, { h: "P", w: 0.38 }],
    rows.map(([id, name, what, why, plan, pr]) => [
      [run(id, { font: F.mono, size: 16, color: C.teal })],
      [PRD[id] ? jump(curl(name), anchor(id)) : run(name, { size: 18, font: F.medium })],
      what,
      [run(why, { font: F.serif, size: 17, color: C.ink2, italics: true })],
      [run(plan || "Both", { size: 16, color: C.ink2 })],
      [run(pr, { font: F.mono, size: 16, color: pr === "P0" ? C.plum : C.ink2, bold: pr === "P0" })]
    ])
  ));
});

/* the shape of a PRD */
const SHAPE = [
  ["Why", "The problem, who it's for, and the decision behind it, with who made it and when. Three bullets at most."],
  ["What it is", "Two or three sentences a new teammate could repeat."],
  ["How it works", "One row per part of the screen: what it shows, what it does, the exact copy."],
  ["States", "What changes: new person, learning, no data, a sign for a clinician, Free, Dark."],
  ["Rules", "What must never break here, beyond the rules every feature keeps."],
  ["Done when", "Numbered acceptance criteria QA can test without asking."],
  ["Not in this version", "What we decided to leave out, so nobody builds it by accident."],
  ["Open questions", "At most two, each with who decides. \"Decide first\" marks the ten that hold up the build."],
  ["References", "The prototype screen, the Figma frame and the code to read."]
];
children.push(
  h1("The shape of each PRD"),
  lede("Nine short sections, always in this order. Example values in quotes are the demo's; the build computes every one from the person's own logs."),
  table([{ h: "#", w: 0.35 }, { h: "Section", w: 1.4 }, { h: "What goes in it", w: 4.3 }],
    SHAPE.map(([s, t], i) => [[run(String(i + 1), { font: F.mono, size: 16, color: C.teal })], [run(s, { font: F.medium, size: 18 })], t]))
);

/* one PRD */
const label = (t) => [run(t, { font: F.medium, size: 18 })];
const noneLine = (t = "None.") => p([run(t, { color: C.ink3, italics: true })]);
function prd(f, n) {
  const out = [];
  out.push(
    h1(`${f.id}   ${f.name}`, { anchor: anchor(f.id) }),
    meta([["Priority", f.priority], ["Plan", f.plan], ["Status", f.status || "Decided"], ["Depends on", f.depends || "None"]]),
    spacer(240),
    callout("1   Why", f.why.map(([t, who]) => bullet([run(t + (who ? " " : ""), { font: F.serif, size: 21 }), ...(who ? [run(who, { font: F.serif, size: 21, italics: true, color: C.ink2 })] : [])]))),
    h2("2", "What it is"),
    p(f.what),
    h2("3", "How it works"),
    table([{ h: "Part", w: 1.3 }, { h: "What it shows and does", w: 4.7 }], f.how.map(([part, v]) => [
      label(part),
      Array.isArray(v) ? v.map(([k, t]) => [run(`${k}: `, { bold: true, size: 18 }), run(t, { size: 18 })]) : v
    ]))
  );
  if (f.howNote) out.push(spacer(80), p([run(f.howNote, { size: 16, color: C.ink3, italics: true })]));
  out.push(h2("4", "States"));
  out.push(f.states && f.states.length ? table([{ h: "State", w: 1.6 }, { h: "What changes", w: 4.4 }], f.states.map(([s, t]) => [label(s), t])) : noneLine());
  out.push(h2("5", "Rules"));
  (f.rules && f.rules.length ? f.rules.map((r) => bullet(r)) : [noneLine()]).forEach((x) => out.push(x));
  out.push(h2("6", "Done when"));
  f.done.forEach((d) => out.push(numbered(d, n)));
  out.push(h2("7", "Not in this version"));
  (f.notIn && f.notIn.length ? f.notIn.map((r) => bullet(r)) : [noneLine("Nothing set aside.")]).forEach((x) => out.push(x));
  out.push(h2("8", "Open questions"));
  (f.open && f.open.length ? f.open.map(([q, who, first]) => bullet([...(first ? [run("Decide first. ", { bold: true, color: C.plum })] : []), run(q + (who ? " " : "")), ...(who ? [run(who, { italics: true, color: C.ink2 })] : [])])) : [noneLine()]).forEach((x) => out.push(x));
  out.push(h2("9", "References"));
  const r = f.refs || {};
  if (r.proto) out.push(bullet([run("Prototype: ", { bold: true }), link("Florin App Refresh", PROTO), run(`, ${r.proto}`)]));
  if (r.figma) {
    const [page, node, what] = r.figma;
    out.push(bullet([run("Figma: ", { bold: true }), link(node ? `${page}, Screens, editable` : page, figmaAt(node)), run(what ? `, ${what}` : ".")]));
  }
  if (r.code) out.push(bullet([run("Code: ", { bold: true }), run(r.code, { color: C.ink2 })]));
  return out;
}
ids.forEach((id, i) => { if (PRD[id]) children.push(...prd(PRD[id], i + 1)); });

/* ---------- header, footer, styles ---------- */
const header = new Header({ children: [new Paragraph({
  tabStops: [{ type: TabStopType.RIGHT, position: CONTENT }], spacing: { after: 0 },
  children: [run("FLORIN HEALTH", { font: F.mono, size: 13, color: C.ink3, track: 30 }), run(`\tAPP REFRESH · PRODUCT REQUIREMENTS · VERSION ${VERSION}`, { font: F.mono, size: 13, color: C.ink3, track: 20 })]
})] });
const footer = new Footer({ children: [new Paragraph({
  tabStops: [{ type: TabStopType.RIGHT, position: CONTENT }],
  border: { top: { style: BorderStyle.SINGLE, size: 4, color: C.line, space: 6 } },
  children: [run("For the Florin team. Not for patients.", { size: 14, color: C.ink3 }), new TextRun({ children: ["\t", PageNumber.CURRENT], font: F.mono, size: 14, color: C.ink3 })]
})] });

const doc = new Document({
  creator: "Florin Health", title: "The Florin app refresh: product requirements", description: `PRD handoff for Adam, version ${VERSION}`,
  styles: {
    default: {
      document: { run: { font: F.body, size: 20, color: C.forest }, paragraph: { spacing: { line: 300, lineRule: LineRuleType.AUTO } } },
      heading1: { run: { font: F.light, size: 44, color: C.forest }, paragraph: { spacing: { before: 0, after: 160 }, keepNext: true } },
      heading2: { run: { font: F.medium, size: 26, color: C.forest }, paragraph: { spacing: { before: 300, after: 120 }, keepNext: true } }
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

Packer.toBuffer(doc).then((b) => { fs.writeFileSync(process.argv[2] || "florin-prd.docx", b); console.log("wrote", process.argv[2], "with", Object.keys(PRD).length, "PRDs"); });

/* Florin app refresh: the PRD as one Google Doc, a single running page, in two looks.

   node handoff/prd/build-gdoc.js <out.html>            the brand look: DM Sans, Lora and Space Mono, Florin's colours
   node handoff/prd/build-gdoc.js <out.html> --plain    the plain look (Will, Dec 15: "just regular fonts for simpler
                                                        reading ... tighter. standard read fonts for google"): Arial 11,
                                                        black text, blue links, grey-ruled tables, no boxes
   (then upload the HTML to Drive as a Google Doc, which converts it)

   In Will's order (Dec 10): the build order, then the high level (the ten questions to decide first, where the
   prototype stops short, and each feature in a line of what and a line of why with what's decided), then every PRD in
   full, in the Word file's nine sections. The same sources as build-prd.js: meta.js, features/index.js and
   features/F1.js to F19.js. The page is written once; each look is a set of small builders (H), so the two can't
   drift apart.

   What the Doc import keeps, and so what this writes: inline styles (a style sheet is dropped); Google fonts by name;
   a named anchor inside a heading, which a link to it turns into a link to that heading, so every feature name jumps
   to its PRD. A heading's rule comes in as a line that the next block takes in, so every heading is followed by a
   paragraph, never a list or a table, and the three big headings carry no rule. A table cell keeps a border it isn't
   told about, so the brand why's box draws its other three sides in Cream. There is no DM Sans Medium in a Doc (500
   falls back to regular), so labels are bold. Section labels inside a PRD are plain paragraphs, so the Doc's outline
   lists the three parts, their sections and the nineteen PRDs, nothing deeper. An import can now and then come in all
   in Arial (Dec 15); check the brand look's fonts after each import and import again if so. */
const fs = require("fs");
const path = require("path");
const FEATURES = require("./features/index.js");
const { VERSION, DATE, PROTO, FIGMA, REPO, WORD, RULES, SHAPE } = require("./meta.js");

const PLAIN = process.argv.includes("--plain");
const C = { forest: "#00352B", teal: "#396E7C", plum: "#4F2641", ink2: "#36544C", ink3: "#5D766F", line: "#DCE1DE", cream: "#F9F7F2", white: "#FFFFFF" };
const figmaAt = (node) => (node ? `${FIGMA}?node-id=${node}` : FIGMA);

/* what the PRDs ask for that the prototype doesn't show yet (from the drafting, Dec 3) */
const GAPS = [
  ["F13", "Ask Florin on Free: the rule is one answer a week, with questions about seeing a doctor always answered. The prototype still locks the tab."],
  ["F14", "The report for a clinician is offered in five places and not designed yet."],
  ["F12", "The 14-day food check goes as far as its Start button."],
  ["F18", "The paywall's line on what stays free leaves out History."]
];

/* ---------- text ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const curl = (s) => String(s).replace(/"([^"]*)"/g, "“$1”").replace(/(\w)'(\w)/g, "$1’$2").replace(/(\s|^)'/g, "$1‘").replace(/'/g, "’");
const t = (s) => esc(curl(s));
const span = (s, st) => `<span style="${st}">${s}</span>`;

/* ---------- the features and their PRDs ---------- */
const rows = FEATURES.flatMap(([group, rs]) => rs.map(([id, name, what, why, plan, pr]) => ({ group, id, name, what, why, plan, pr })));
const byId = Object.fromEntries(rows.map((r) => [r.id, r]));
const PRD = {};
rows.forEach((r) => { const f = path.join(__dirname, "features", `${r.id}.js`); if (fs.existsSync(f)) PRD[r.id] = require(f); });
const anchor = (id) => `prd_${id.toLowerCase()}`;

/* ---------- the brand look ---------- */
function brandLook() {
  const sans = "font-family:'DM Sans',Arial,sans-serif", serif = "font-family:'Lora',Georgia,serif", mono = "font-family:'Space Mono',monospace";
  const kicker = (s, m = "16pt 0 6pt 0") => `<p style="${mono};font-size:8pt;letter-spacing:1.5pt;color:${C.teal};margin:${m}">${esc(s.toUpperCase())}</p>`;
  const para = (s, st = "") => `<p style="${sans};font-size:10.5pt;line-height:1.45;color:${C.forest};margin:0 0 6pt 0;${st}">${s}</p>`;
  const quiet = (s, st = "") => para(s, `color:${C.ink3};font-size:9.5pt;${st}`);
  const list = (tag, items, st = "") => `<${tag} style="${sans};font-size:10.5pt;line-height:1.45;color:${C.forest};margin:0 0 6pt 0;padding-left:18pt;${st}">${items.map((x) => `<li style="margin:0 0 4pt 0">${x}</li>`).join("")}</${tag}>`;
  /* a table: a Forest header row in Space Mono, rows on white and Cream, hairline rules */
  const cellP = (s, st = "") => `<p style="${sans};font-size:9.5pt;line-height:1.4;color:${C.forest};margin:0 0 2pt 0;${st}">${s}</p>`;
  const table = (cols, body) => {
    const th = ([h, w]) => `<td style="width:${w};background:${C.forest};padding:5pt 7pt">${span(esc(h.toUpperCase()), `${mono};font-size:7.5pt;letter-spacing:1pt;color:${C.cream}`)}</td>`;
    const tr = (cells, i) => `<tr>${cells.map((c) => `<td style="vertical-align:top;padding:5pt 7pt;border-bottom:1px solid ${C.line};background:${i % 2 ? C.cream : C.white}">${c}</td>`).join("")}</tr>`;
    return `<table style="border-collapse:collapse;width:100%;margin:0 0 6pt 0"><tr>${cols.map(th).join("")}</tr>${body.map(tr).join("")}</table>`;
  };
  /* the why: one cell on Cream with a Plum rule on its left */
  const callout = (label, inner) => `<table style="border-collapse:collapse;width:100%;margin:6pt 0 4pt 0"><tr><td style="background:${C.cream};border-left:3pt solid ${C.plum};border-top:1px solid ${C.cream};border-right:1px solid ${C.cream};border-bottom:1px solid ${C.cream};padding:8pt 11pt">${kicker(label, "0 0 4pt 0")}${inner}</td></tr></table>`;
  return {
    body: `${sans};color:${C.forest}`,
    top: (lede, byline, links) => [
      kicker(`Florin Health · App refresh · Version ${VERSION}`, "0 0 6pt 0"),
      `<p style="${sans};font-size:28pt;font-weight:300;line-height:1.1;color:${C.forest};margin:0">The Florin app refresh</p>`,
      `<p style="${sans};font-size:28pt;font-weight:300;line-height:1.1;color:${C.teal};margin:0 0 12pt 0">Product requirements</p>`,
      `<p style="${serif};font-size:12pt;line-height:1.5;color:${C.ink2};margin:0 0 10pt 0">${t(lede)}</p>`,
      quiet(byline),
      quiet(links)
    ],
    h1: (n, s) => `<h1 style="${sans};font-size:22pt;font-weight:300;color:${C.forest};margin:34pt 0 6pt 0">${span(esc(n), `${mono};font-size:12pt;color:${C.teal}`)}&nbsp;&nbsp;${t(s)}</h1>`,
    h2: (s, a) => `<h2 style="${sans};font-size:15pt;font-weight:500;color:${C.forest};margin:22pt 0 4pt 0">${a ? `<a name="${a}"></a>` : ""}${s}</h2>`,
    prdHead: (id, name) => `${span(esc(id), `${mono};font-size:11pt;color:${C.teal}`)}&nbsp;&nbsp;${t(name)}`,
    group: (s) => kicker(s),
    sec: (n, s) => `<p style="${sans};font-size:11pt;font-weight:700;color:${C.forest};margin:14pt 0 5pt 0">${span(String(n), `${mono};font-size:9pt;color:${C.teal}`)}&nbsp;&nbsp;${t(s)}</p>`,
    para,
    lede: (s) => `<p style="${serif};font-size:12pt;line-height:1.5;color:${C.ink2};margin:0 0 10pt 0">${t(s)}</p>`,
    quiet,
    note: (s) => quiet(s, "font-style:italic;font-size:8.5pt"),
    none: (s = "None.") => quiet(t(s), "font-style:italic"),
    footer: (s) => quiet(s, "margin-top:24pt;font-size:8.5pt"),
    list,
    table,
    cell: (s) => cellP(s),
    cellLabel: (s) => cellP(s, "font-weight:500"),
    cellNum: (n) => cellP(span(String(n), `${mono};color:${C.teal}`)),
    cellName: (s) => cellP(s, "font-size:10pt;font-weight:500"),
    cellMeta: (s) => cellP(s, `${mono};font-size:7.5pt;color:${C.ink3}`),
    cellWhy: (s) => cellP(s, `${serif};font-style:italic;color:${C.ink2}`),
    cellSmall: (s) => cellP(s, `font-size:8.5pt;color:${C.ink3};margin-top:4pt`),
    why: (items) => callout("1   Why", list("ul", items.map(([s, who]) => `${span(t(s), `${serif}`)}${who ? " " + span(t(who), `${serif};font-style:italic;color:${C.ink2}`) : ""}`), "margin:0")),
    meta: (pairs) => quiet(pairs.map(([k, v]) => `${span(k, `color:${C.ink3}`)} ${v}`).join(" &nbsp;·&nbsp; "), `color:${C.forest};margin:0 0 4pt 0`),
    prLine: (pr, when, items) => para(`${span(pr, `${mono};font-size:9pt;font-weight:700;color:${pr === "P0" ? C.plum : C.ink2}`)}&nbsp;&nbsp;${span(esc(when) + ":", `color:${C.ink3}`)} ${items}`, "margin:0 0 8pt 0"),
    sep: ", &nbsp;",
    idTag: (id) => span(esc(id), `${mono};font-size:8.5pt;color:${C.teal}`),
    name: (s) => `<b style="font-weight:500">${s}</b>`,
    bold: (s) => `<b style="font-weight:700">${s}</b>`,
    flag: (s) => `<b style="font-weight:700;color:${C.plum}">${s}</b>`,
    whoDim: (s) => ` <i style="color:${C.ink3}">${s}</i>`,
    whoSoft: (s) => ` <i style="color:${C.ink2}">${s}</i>`,
    soft: (s) => span(s, `color:${C.ink2}`),
    ext: (label, url) => `<a href="${url}" style="color:${C.teal}">${esc(label)}</a>`,
    inLink: (href, html) => `<a href="#${href}" style="color:${C.forest}">${html}</a>`
  };
}

/* ---------- the plain look: Google's own defaults, tight ---------- */
function plainLook() {
  const f = "font-family:Arial,sans-serif", ink = "#000000", grey = "#595959", rule = "#CCCCCC", head = "#F3F3F3", link = "#1155CC";
  const para = (s, st = "") => `<p style="${f};font-size:11pt;line-height:1.15;color:${ink};margin:0 0 6pt 0;${st}">${s}</p>`;
  const quiet = (s, st = "") => para(s, `color:${grey};font-size:10pt;${st}`);
  const list = (tag, items, st = "") => `<${tag} style="${f};font-size:11pt;line-height:1.15;color:${ink};margin:0 0 6pt 0;padding-left:18pt;${st}">${items.map((x) => `<li style="margin:0 0 3pt 0">${x}</li>`).join("")}</${tag}>`;
  const cellP = (s, st = "") => `<p style="${f};font-size:10pt;line-height:1.15;color:${ink};margin:0 0 2pt 0;${st}">${s}</p>`;
  const td = `vertical-align:top;padding:4pt 6pt;border:1px solid ${rule}`;
  const table = (cols, body) => `<table style="border-collapse:collapse;width:100%;margin:0 0 6pt 0"><tr>${cols.map(([h, w]) => `<td style="width:${w};${td};background:${head}">${cellP(`<b>${esc(h)}</b>`)}</td>`).join("")}</tr>${body.map((cells) => `<tr>${cells.map((c) => `<td style="${td};background:#FFFFFF">${c}</td>`).join("")}</tr>`).join("")}</table>`;
  const sec = (n, s) => `<p style="${f};font-size:11pt;font-weight:700;color:${ink};margin:10pt 0 3pt 0">${t(s)}</p>`;
  const who = (s) => ` <i style="color:${grey}">${s}</i>`;
  return {
    body: `${f};color:${ink}`,
    top: (lede, byline, links) => [
      `<p style="${f};font-size:20pt;font-weight:700;line-height:1.15;color:${ink};margin:0 0 6pt 0">The Florin app refresh: product requirements</p>`,
      para(t(lede)),
      quiet(byline, "margin:0 0 2pt 0"),
      quiet(links)
    ],
    h1: (n, s) => `<h1 style="${f};font-size:16pt;font-weight:700;color:${ink};margin:20pt 0 6pt 0">${t(s)}</h1>`,
    h2: (s, a) => `<h2 style="${f};font-size:13pt;font-weight:700;color:${ink};margin:16pt 0 4pt 0">${a ? `<a name="${a}"></a>` : ""}${s}</h2>`,
    prdHead: (id, name) => `${esc(id)} ${t(name)}`,
    group: (s) => `<p style="${f};font-size:11pt;font-weight:700;color:${ink};margin:12pt 0 4pt 0">${t(s)}</p>`,
    sec,
    para,
    lede: (s) => para(t(s)),
    quiet,
    note: (s) => quiet(s, "font-style:italic;font-size:9pt"),
    none: (s = "None.") => quiet(t(s), "font-style:italic"),
    footer: (s) => quiet(s, "margin-top:18pt;font-size:9pt"),
    list,
    table,
    cell: (s) => cellP(s),
    cellLabel: (s) => cellP(`<b>${s}</b>`),
    cellNum: (n) => cellP(String(n)),
    cellName: (s) => cellP(`<b>${s}</b>`),
    cellMeta: (s) => cellP(s, `color:${grey};font-size:9pt`),
    cellWhy: (s) => cellP(s),
    cellSmall: (s) => cellP(s, `color:${grey};font-size:9pt;margin-top:3pt`),
    why: (items) => sec(1, "Why") + "\n" + list("ul", items.map(([s, w]) => `${t(s)}${w ? who(t(w)) : ""}`)),
    meta: (pairs) => quiet(pairs.map(([k, v]) => `${k} ${v}`).join(" &nbsp;·&nbsp; "), "margin:0 0 4pt 0"),
    prLine: (pr, when, items) => para(`<b>${pr}</b> ${esc(when)}: ${items}`),
    sep: ", ",
    idTag: (id) => esc(id),
    name: (s) => `<b>${s}</b>`,
    bold: (s) => `<b>${s}</b>`,
    flag: (s) => `<b>${s}</b>`,
    whoDim: who,
    whoSoft: who,
    soft: (s) => s,
    ext: (label, url) => `<a href="${url}" style="color:${link}">${esc(label)}</a>`,
    inLink: (href, html) => `<a href="#${href}" style="color:${link}">${html}</a>`
  };
}

const H = PLAIN ? plainLook() : brandLook();
/* a feature's name, linked to its PRD further down */
const jump = (id, label = byId[id] ? byId[id].name : id) => (PRD[id] ? H.inLink(anchor(id), t(label)) : t(label));

/* ---------- the page ---------- */
const out = [];
const decide = rows.flatMap((r) => ((PRD[r.id] && PRD[r.id].open) || []).map(([q, who, first]) => ({ r, q, who: who || "", first: first === "first" })));
const asks = decide.filter((x) => x.first), rest = decide.filter((x) => !x.first);

out.push(...H.top(
  `One running page: the build order, then the ${rows.length} features at a high level with the ten questions to decide first, then every PRD in full. Each feature name links to its PRD.`,
  `For Adam to build from and Will to review &nbsp;·&nbsp; Version ${VERSION}, complete draft &nbsp;·&nbsp; ${esc(DATE)}`,
  `${H.ext("Prototype", PROTO)} &nbsp;·&nbsp; ${H.ext("Figma", FIGMA)} &nbsp;·&nbsp; ${H.ext("GitHub", REPO)} &nbsp;·&nbsp; ${H.ext("The same PRDs as a Word file", WORD)}`
));

/* 1 build order */
out.push(H.h1("1", "Build order, proposed"), H.quiet("A proposal for Adam, who sets the order: P0 first, P1 next, P2 after."));
[["P0", "ships first"], ["P1", "next"], ["P2", "after"]].forEach(([pr, when]) => {
  const items = rows.filter((r) => r.pr === pr).map((r) => `${H.idTag(r.id)} ${jump(r.id)}`).join(H.sep);
  if (items) out.push(H.prLine(pr, when, items));
});

/* 2 high level */
out.push(H.h1("2", "High level"), H.lede("What each feature is, why it exists and what's decided, with the questions that hold up the build first."));
out.push(H.h2(`Decide first (${asks.length})`), H.quiet("These hold up the build. Each is in its PRD with the detail."));
out.push(H.list("ol", asks.map(({ r, q, who }) => `${H.idTag(r.id)} ${H.name(jump(r.id) + ".")} ${t(q)}${who && who !== "Will." ? H.whoDim(t(who.replace(/^Will,?\s*/, "").replace(/\.$/, "")) + ".") : ""}`)));
const byF = {}; rest.forEach((x) => { byF[x.r.id] = (byF[x.r.id] || 0) + 1; });
out.push(H.quiet(`${rest.length} smaller questions are open in the PRDs: ${Object.entries(byF).map(([id, n]) => `${id} (${n})`).join(", ")}.`, "margin-top:6pt"));

out.push(H.h2("Where the prototype stops short"), H.quiet("What the PRDs ask for that the prototype doesn't show yet."));
out.push(H.list("ul", GAPS.map(([id, s]) => `${H.idTag(id)} ${t(s)}`)));

out.push(H.h2("The features"), H.quiet(`${rows.length} features in ${FEATURES.length} groups. Each name links to its PRD.`));
FEATURES.forEach(([group]) => {
  out.push(H.group(group));
  out.push(H.table([["Feature", "24%"], ["What it is", "38%"], ["Why, and what's decided", "38%"]], rows.filter((r) => r.group === group).map((r) => {
    const decided = PRD[r.id] && PRD[r.id].brief && PRD[r.id].brief.decided;
    return [
      H.cellName(jump(r.id)) + H.cellMeta(`${esc(r.id)} · ${esc(r.pr)} · ${t(r.plan)}`),
      H.cell(t(r.what)),
      H.cellWhy(t(r.why)) + (decided ? H.cellSmall(t(decided)) : "")
    ];
  })));
});

/* 3 in detail */
out.push(H.h1("3", "In detail"), H.lede(`One PRD per feature, each in the same ${SHAPE.length} sections. Example values in quotes are the demo's; the build computes every one from the person's own logs.`));
out.push(H.h2("Rules every feature keeps"), H.quiet("Each PRD adds only its own."));
out.push(H.list("ul", RULES.map(([lead, more]) => `${H.bold(t(lead))}${t(more)}`)));
out.push(H.h2("How each PRD reads"), H.quiet("Always in this order."));
out.push(H.table([["#", "6%"], ["Section", "24%"], ["What goes in it", "70%"]], SHAPE.map(([s, d], i) => [H.cellNum(i + 1), H.cellLabel(t(s)), H.cell(t(d))])));

function prd(f) {
  const o = [];
  const dep = String(f.depends || "None").split(/,\s*/).map((d) => (/^F\d+$/.test(d) && PRD[d] ? H.inLink(anchor(d), d) : esc(d))).join(", ");
  o.push(
    H.h2(H.prdHead(f.id, f.name), anchor(f.id)),
    H.meta([["Priority", esc(f.priority)], ["Plan", t(f.plan)], ["Status", t(f.status || "Decided")], ["Depends on", dep]]),
    H.why(f.why)
  );
  o.push(H.sec(2, "What it is"), H.para(t(f.what)));
  o.push(H.sec(3, "How it works"));
  o.push(H.table([["Part", "24%"], ["What it shows and does", "76%"]], f.how.map(([part, v]) => [
    H.cellLabel(t(part)),
    Array.isArray(v) ? v.map(([k, s]) => H.cell(`${H.bold(t(k) + ":")} ${t(s)}`)).join("") : H.cell(t(v))
  ])));
  if (f.howNote) o.push(H.note(t(f.howNote)));
  o.push(H.sec(4, "States"));
  o.push(f.states && f.states.length ? H.table([["State", "28%"], ["What changes", "72%"]], f.states.map(([s, d]) => [H.cellLabel(t(s)), H.cell(t(d))])) : H.none());
  o.push(H.sec(5, "Rules"), f.rules && f.rules.length ? H.list("ul", f.rules.map(t)) : H.none());
  o.push(H.sec(6, "Done when"), H.list("ol", f.done.map(t)));
  o.push(H.sec(7, "Not in this version"), f.notIn && f.notIn.length ? H.list("ul", f.notIn.map(t)) : H.none("Nothing set aside."));
  o.push(H.sec(8, "Open questions"), f.open && f.open.length
    ? H.list("ul", f.open.map(([q, who, first]) => `${first ? H.flag("Decide first.") + " " : ""}${t(q)}${who ? H.whoSoft(t(who)) : ""}`))
    : H.none());
  const r = f.refs || {}, refs = [];
  if (r.proto) refs.push(`${H.bold("Prototype:")} ${H.ext("Florin App Refresh", PROTO)}, ${t(r.proto)}`);
  if (r.figma) { const [page, node, what] = r.figma; refs.push(`${H.bold("Figma:")} ${H.ext(node ? `${page}, Screens, editable` : page, figmaAt(node))}${what ? `, ${t(what)}` : "."}`); }
  if (r.code) refs.push(`${H.bold("Code:")} ${H.soft(t(r.code))}`);
  o.push(H.sec(9, "References"), refs.length ? H.list("ul", refs) : H.none());
  return o;
}
rows.forEach((r) => { if (PRD[r.id]) out.push(...prd(PRD[r.id])); });
out.push(H.footer("For the Florin team. Not for patients."));

const html = `<html><head><meta charset="utf-8"><title>The Florin app refresh, PRD</title></head><body style="${H.body}">${out.join("\n")}</body></html>`;
const file = process.argv.slice(2).find((a) => !a.startsWith("--")) || (PLAIN ? "florin-prd-gdoc-plain.html" : "florin-prd-gdoc.html");
fs.writeFileSync(file, html);
console.log("wrote", file, PLAIN ? "(plain)" : "(brand)", `${rows.length} features, ${Object.keys(PRD).length} PRDs, ${asks.length} to decide first, ${(html.length / 1024).toFixed(0)} KB`);

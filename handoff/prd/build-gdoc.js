/* Florin app refresh: the PRD as one Google Doc, a single running page.

   node handoff/prd/build-gdoc.js <out.html>      (then upload the HTML to Drive as a Google Doc, which converts it)

   In Will's order (Dec 10): the build order, then the high level (the ten questions to decide first, where the
   prototype stops short, and each feature in a line of what and a line of why with what's decided), then every PRD in
   full, in the Word file's nine sections. The same sources as build-prd.js: meta.js, features/index.js and
   features/F1.js to F19.js.

   What the Doc import keeps, and so what this writes: inline styles (a style sheet is dropped); Google fonts by name
   (DM Sans, Lora, Space Mono); a named anchor inside a heading, which a link to it turns into a link to that heading,
   so every feature name jumps to its PRD. A heading's rule comes in as a line that the next block takes in, so every
   heading is followed by a paragraph, never a list or a table, and the three big headings carry no rule. A table cell
   keeps a border it isn't told about, so the why's box draws its other three sides in Cream. There is no DM Sans
   Medium in a Doc (500 falls back to regular), so labels are bold. Section labels inside a PRD are plain paragraphs,
   so the Doc's outline lists the three parts, their sections and the nineteen PRDs, nothing deeper. */
const fs = require("fs");
const path = require("path");
const FEATURES = require("./features/index.js");
const { VERSION, DATE, PROTO, FIGMA, REPO, WORD, RULES, SHAPE } = require("./meta.js");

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
const sans = "font-family:'DM Sans',Arial,sans-serif", serif = "font-family:'Lora',Georgia,serif", mono = "font-family:'Space Mono',monospace";

/* ---------- the features and their PRDs ---------- */
const rows = FEATURES.flatMap(([group, rs]) => rs.map(([id, name, what, why, plan, pr]) => ({ group, id, name, what, why, plan, pr })));
const byId = Object.fromEntries(rows.map((r) => [r.id, r]));
const PRD = {};
rows.forEach((r) => { const f = path.join(__dirname, "features", `${r.id}.js`); if (fs.existsSync(f)) PRD[r.id] = require(f); });
const anchor = (id) => `prd_${id.toLowerCase()}`;

/* ---------- blocks ---------- */
const span = (s, st) => `<span style="${st}">${s}</span>`;
const idTag = (id) => span(esc(id), `${mono};font-size:8.5pt;color:${C.teal}`);
const ext = (label, url) => `<a href="${url}" style="color:${C.teal}">${esc(label)}</a>`;
/* a feature's name, linked to its PRD further down */
const jump = (id, label = byId[id] ? byId[id].name : id) => (PRD[id] ? `<a href="#${anchor(id)}" style="color:${C.forest}">${t(label)}</a>` : t(label));

const kicker = (s, m = "16pt 0 6pt 0") => `<p style="${mono};font-size:8pt;letter-spacing:1.5pt;color:${C.teal};margin:${m}">${esc(s.toUpperCase())}</p>`;
const h1 = (n, s) => `<h1 style="${sans};font-size:22pt;font-weight:300;color:${C.forest};margin:34pt 0 6pt 0">${span(esc(n), `${mono};font-size:12pt;color:${C.teal}`)}&nbsp;&nbsp;${t(s)}</h1>`;
const h2 = (s, a) => `<h2 style="${sans};font-size:15pt;font-weight:500;color:${C.forest};margin:22pt 0 4pt 0">${a ? `<a name="${a}"></a>` : ""}${s}</h2>`;
const para = (s, st = "") => `<p style="${sans};font-size:10.5pt;line-height:1.45;color:${C.forest};margin:0 0 6pt 0;${st}">${s}</p>`;
const lede = (s) => `<p style="${serif};font-size:12pt;line-height:1.5;color:${C.ink2};margin:0 0 10pt 0">${t(s)}</p>`;
const quiet = (s, st = "") => para(s, `color:${C.ink3};font-size:9.5pt;${st}`);
const none = (s = "None.") => quiet(t(s), "font-style:italic");
const list = (tag, items, st = "") => `<${tag} style="${sans};font-size:10.5pt;line-height:1.45;color:${C.forest};margin:0 0 6pt 0;padding-left:18pt;${st}">${items.map((x) => `<li style="margin:0 0 4pt 0">${x}</li>`).join("")}</${tag}>`;
/* a section of a PRD: its number and name, a plain paragraph (kept out of the outline) */
const sec = (n, s) => `<p style="${sans};font-size:11pt;font-weight:700;color:${C.forest};margin:14pt 0 5pt 0">${span(String(n), `${mono};font-size:9pt;color:${C.teal}`)}&nbsp;&nbsp;${t(s)}</p>`;

/* a table: a Forest header row in Space Mono, rows on white and Cream, hairline rules */
const cellP = (s, st = "") => `<p style="${sans};font-size:9.5pt;line-height:1.4;color:${C.forest};margin:0 0 2pt 0;${st}">${s}</p>`;
function table(cols, body) {
  const th = ([h, w]) => `<td style="width:${w};background:${C.forest};padding:5pt 7pt">${span(esc(h.toUpperCase()), `${mono};font-size:7.5pt;letter-spacing:1pt;color:${C.cream}`)}</td>`;
  const tr = (cells, i) => `<tr>${cells.map((c) => `<td style="vertical-align:top;padding:5pt 7pt;border-bottom:1px solid ${C.line};background:${i % 2 ? C.cream : C.white}">${c}</td>`).join("")}</tr>`;
  return `<table style="border-collapse:collapse;width:100%;margin:0 0 6pt 0"><tr>${cols.map(th).join("")}</tr>${body.map(tr).join("")}</table>`;
}
/* the why: one cell on Cream with a Plum rule on its left */
const callout = (label, inner) => `<table style="border-collapse:collapse;width:100%;margin:6pt 0 4pt 0"><tr><td style="background:${C.cream};border-left:3pt solid ${C.plum};border-top:1px solid ${C.cream};border-right:1px solid ${C.cream};border-bottom:1px solid ${C.cream};padding:8pt 11pt">${kicker(label, "0 0 4pt 0")}${inner}</td></tr></table>`;

/* ---------- the page ---------- */
const out = [];
const decide = rows.flatMap((r) => ((PRD[r.id] && PRD[r.id].open) || []).map(([q, who, first]) => ({ r, q, who: who || "", first: first === "first" })));
const asks = decide.filter((x) => x.first), rest = decide.filter((x) => !x.first);

out.push(
  kicker(`Florin Health · App refresh · Version ${VERSION}`, "0 0 6pt 0"),
  `<p style="${sans};font-size:28pt;font-weight:300;line-height:1.1;color:${C.forest};margin:0">The Florin app refresh</p>`,
  `<p style="${sans};font-size:28pt;font-weight:300;line-height:1.1;color:${C.teal};margin:0 0 12pt 0">Product requirements</p>`,
  lede(`One running page: the build order, then the ${rows.length} features at a high level with the ten questions to decide first, then every PRD in full. Each feature name links to its PRD.`),
  quiet(`For Adam to build from and Will to review &nbsp;·&nbsp; Version ${VERSION}, complete draft &nbsp;·&nbsp; ${esc(DATE)}`),
  quiet(`${ext("Prototype", PROTO)} &nbsp;·&nbsp; ${ext("Figma", FIGMA)} &nbsp;·&nbsp; ${ext("GitHub", REPO)} &nbsp;·&nbsp; ${ext("The same PRDs as a Word file", WORD)}`)
);

/* 1 build order */
out.push(h1("1", "Build order"), quiet("Priority is proposed: P0 ships first, P1 next, P2 after."));
[["P0", "ships first"], ["P1", "next"], ["P2", "after"]].forEach(([pr, when]) => {
  const list_ = rows.filter((r) => r.pr === pr).map((r) => `${idTag(r.id)} ${jump(r.id)}`).join(", &nbsp;");
  if (list_) out.push(para(`${span(pr, `${mono};font-size:9pt;font-weight:700;color:${pr === "P0" ? C.plum : C.ink2}`)}&nbsp;&nbsp;${span(esc(when) + ":", `color:${C.ink3}`)} ${list_}`, "margin:0 0 8pt 0"));
});

/* 2 high level */
out.push(h1("2", "High level"), lede("What each feature is, why it exists and what's decided, with the questions that hold up the build first."));
out.push(h2(`Decide first (${asks.length})`), quiet("These hold up the build. Each is in its PRD with the detail."));
out.push(list("ol", asks.map(({ r, q, who }) => `${idTag(r.id)} <b style="font-weight:500">${jump(r.id)}.</b> ${t(q)}${who && who !== "Will." ? ` <i style="color:${C.ink3}">${t(who.replace(/^Will,?\s*/, "").replace(/\.$/, ""))}.</i>` : ""}`)));
const byF = {}; rest.forEach((x) => { byF[x.r.id] = (byF[x.r.id] || 0) + 1; });
out.push(quiet(`${rest.length} smaller questions are open in the PRDs: ${Object.entries(byF).map(([id, n]) => `${id} (${n})`).join(", ")}.`, "margin-top:6pt"));

out.push(h2("Where the prototype stops short"), quiet("What the PRDs ask for that the prototype doesn't show yet."));
out.push(list("ul", GAPS.map(([id, s]) => `${idTag(id)} ${t(s)}`)));

out.push(h2("The features"), quiet(`${rows.length} features in ${FEATURES.length} groups. Each name links to its PRD.`));
FEATURES.forEach(([group]) => {
  out.push(kicker(group));
  out.push(table([["Feature", "24%"], ["What it is", "38%"], ["Why, and what's decided", "38%"]], rows.filter((r) => r.group === group).map((r) => {
    const decided = PRD[r.id] && PRD[r.id].brief && PRD[r.id].brief.decided;
    return [
      cellP(jump(r.id), "font-size:10pt;font-weight:500") + cellP(`${esc(r.id)} · ${esc(r.pr)} · ${t(r.plan)}`, `${mono};font-size:7.5pt;color:${C.ink3}`),
      cellP(t(r.what)),
      cellP(t(r.why), `${serif};font-style:italic;color:${C.ink2}`) + (decided ? cellP(t(decided), `font-size:8.5pt;color:${C.ink3};margin-top:4pt`) : "")
    ];
  })));
});

/* 3 in detail */
out.push(h1("3", "In detail"), lede(`One PRD per feature, each in the same ${SHAPE.length} sections. Example values in quotes are the demo's; the build computes every one from the person's own logs.`));
out.push(h2("Rules every feature keeps"), quiet("Each PRD adds only its own."));
out.push(list("ul", RULES.map(([lead, more]) => `<b style="font-weight:700">${t(lead)}</b>${t(more)}`)));
out.push(h2("How each PRD reads"), quiet("Always in this order."));
out.push(table([["#", "6%"], ["Section", "24%"], ["What goes in it", "70%"]], SHAPE.map(([s, d], i) => [cellP(span(String(i + 1), `${mono};color:${C.teal}`)), cellP(t(s), "font-weight:500"), cellP(t(d))])));

function prd(f) {
  const o = [];
  const dep = String(f.depends || "None").split(/,\s*/).map((d) => (/^F\d+$/.test(d) && PRD[d] ? `<a href="#${anchor(d)}" style="color:${C.forest}">${d}</a>` : esc(d))).join(", ");
  const m = (k, v) => `${span(k, `color:${C.ink3}`)} ${v}`;
  o.push(
    h2(`${span(esc(f.id), `${mono};font-size:11pt;color:${C.teal}`)}&nbsp;&nbsp;${t(f.name)}`, anchor(f.id)),
    quiet([m("Priority", esc(f.priority)), m("Plan", t(f.plan)), m("Status", t(f.status || "Decided")), m("Depends on", dep)].join(" &nbsp;·&nbsp; "), `color:${C.forest};margin:0 0 4pt 0`),
    callout("1   Why", list("ul", f.why.map(([s, who]) => `${span(t(s), `${serif}`)}${who ? " " + span(t(who), `${serif};font-style:italic;color:${C.ink2}`) : ""}`), "margin:0"))
  );
  o.push(sec(2, "What it is"), para(t(f.what)));
  o.push(sec(3, "How it works"));
  o.push(table([["Part", "24%"], ["What it shows and does", "76%"]], f.how.map(([part, v]) => [
    cellP(t(part), "font-weight:500"),
    Array.isArray(v) ? v.map(([k, s]) => cellP(`<b style="font-weight:700">${t(k)}:</b> ${t(s)}`)).join("") : cellP(t(v))
  ])));
  if (f.howNote) o.push(quiet(t(f.howNote), "font-style:italic;font-size:8.5pt"));
  o.push(sec(4, "States"));
  o.push(f.states && f.states.length ? table([["State", "28%"], ["What changes", "72%"]], f.states.map(([s, d]) => [cellP(t(s), "font-weight:500"), cellP(t(d))])) : none());
  o.push(sec(5, "Rules"), f.rules && f.rules.length ? list("ul", f.rules.map(t)) : none());
  o.push(sec(6, "Done when"), list("ol", f.done.map(t)));
  o.push(sec(7, "Not in this version"), f.notIn && f.notIn.length ? list("ul", f.notIn.map(t)) : none("Nothing set aside."));
  o.push(sec(8, "Open questions"), f.open && f.open.length
    ? list("ul", f.open.map(([q, who, first]) => `${first ? `<b style="font-weight:700;color:${C.plum}">Decide first.</b> ` : ""}${t(q)}${who ? ` <i style="color:${C.ink2}">${t(who)}</i>` : ""}`))
    : none());
  const r = f.refs || {}, refs = [];
  if (r.proto) refs.push(`<b style="font-weight:700">Prototype:</b> ${ext("Florin App Refresh", PROTO)}, ${t(r.proto)}`);
  if (r.figma) { const [page, node, what] = r.figma; refs.push(`<b style="font-weight:700">Figma:</b> ${ext(node ? `${page}, Screens, editable` : page, figmaAt(node))}${what ? `, ${t(what)}` : "."}`); }
  if (r.code) refs.push(`<b style="font-weight:700">Code:</b> ${span(t(r.code), `color:${C.ink2}`)}`);
  o.push(sec(9, "References"), refs.length ? list("ul", refs) : none());
  return o;
}
rows.forEach((r) => { if (PRD[r.id]) out.push(...prd(PRD[r.id])); });
out.push(quiet("For the Florin team. Not for patients.", "margin-top:24pt;font-size:8.5pt"));

const html = `<html><head><meta charset="utf-8"><title>The Florin app refresh, PRD</title></head><body style="${sans};color:${C.forest}">${out.join("\n")}</body></html>`;
const file = process.argv[2] || "florin-prd-gdoc.html";
fs.writeFileSync(file, html);
console.log("wrote", file, `${rows.length} features, ${Object.keys(PRD).length} PRDs, ${asks.length} to decide first, ${(html.length / 1024).toFixed(0)} KB`);

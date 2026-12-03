/* Florin app refresh: the short version of the PRD, for Will, as HTML a Google Doc is made from.

   node handoff/prd/build-brief.js <out.html>

   The same sources as build-prd.js (features/index.js and features/F1.js to F19.js), cut to what Will reads: the
   build order, the questions that are his to answer, and each feature in one line of what and one line of why with
   what was decided. Styles are inline, since a Google Doc keeps inline styles and drops a style sheet; the faces
   (DM Sans, Lora, Space Mono) are Google fonts, so the Doc shows them. */
const fs = require("fs");
const path = require("path");
const FEATURES = require("./features/index.js");

const C = { forest: "#00352B", teal: "#396E7C", plum: "#4F2641", ink2: "#36544C", ink3: "#5D766F", line: "#DCE1DE", cream: "#F9F7F2", gold: "#D1BD7E" };
const PROTO = "https://claude.ai/artifact/8Y7riZMHdzy5BqV4HXzeFB";
const FIGMA = "https://www.figma.com/design/6lE1EmYO0KMkP7YYyxKEfz";
const FULL = "https://github.com/will3pmg/florin-app-mvp-v0/blob/main/handoff/prd/out/florin-app-refresh-prd.docx";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const curl = (s) => String(s).replace(/"([^"]*)"/g, "“$1”").replace(/(\w)'(\w)/g, "$1’$2").replace(/(\s|^)'/g, "$1‘").replace(/'/g, "’");
const t = (s) => esc(curl(s));
const sans = "font-family:'DM Sans',Arial,sans-serif", serif = "font-family:'Lora',Georgia,serif", mono = "font-family:'Space Mono',monospace";

const rows = FEATURES.flatMap(([group, rs]) => rs.map(([id, name, what, why, plan, pr]) => ({ group, id, name, what, why, plan, pr })));
const PRD = {};
rows.forEach((r) => { const f = path.join(__dirname, "features", `${r.id}.js`); if (fs.existsSync(f)) PRD[r.id] = require(f); });

const kicker = (s, o = "") => `<p style="${mono};font-size:8pt;letter-spacing:1.5pt;text-transform:uppercase;color:${C.teal};margin:${o || "18pt 0 6pt 0"}">${esc(s)}</p>`;
const h2 = (s) => `<h2 style="${sans};font-size:15pt;font-weight:500;color:${C.forest};margin:20pt 0 6pt 0;padding-bottom:4pt;border-bottom:1px solid ${C.line}">${t(s)}</h2>`;
const para = (s, st = "") => `<p style="${sans};font-size:10.5pt;line-height:1.45;color:${C.forest};margin:0 0 6pt 0;${st}">${s}</p>`;
const a = (label, url) => `<a href="${url}" style="color:${C.teal}">${esc(label)}</a>`;

const out = [];
out.push(
  kicker("Florin Health · App refresh", "0 0 4pt 0"),
  `<h1 style="${sans};font-size:26pt;font-weight:300;color:${C.forest};margin:0 0 6pt 0">The Florin app refresh, in short</h1>`,
  `<p style="${serif};font-size:12pt;line-height:1.5;color:${C.ink2};margin:0 0 10pt 0">${t(`${rows.length} features: what each one is, why it exists, and what's decided. The questions that are yours to answer come first.`)}</p>`,
  para(`${a("Prototype", PROTO)} &nbsp;·&nbsp; ${a("Figma", FIGMA)} &nbsp;·&nbsp; ${a("Full PRDs for Adam (Word)", FULL)}`, `color:${C.ink3};font-size:9.5pt`)
);

/* build order */
out.push(h2("Build order"));
[["P0", "ships first"], ["P1", "next"], ["P2", "after"]].forEach(([pr, when]) => {
  const list = rows.filter((r) => r.pr === pr).map((r) => `${r.id} ${r.name}`).join(", ");
  if (list) out.push(para(`<span style="${mono};font-size:9pt;color:${pr === "P0" ? C.plum : C.ink2};font-weight:700">${pr}</span>&nbsp;&nbsp;<span style="color:${C.ink3}">${esc(when)}:</span> ${t(list)}`));
});

/* the questions that are Will's */
const asks = rows.flatMap((r) => ((PRD[r.id] && PRD[r.id].open) || []).filter(([, who]) => /^Will\b/.test(who || "")).map(([q, who]) => ({ r, q, who })));
out.push(h2(`Needs your call (${asks.length})`));
out.push(`<ol style="${sans};font-size:10.5pt;line-height:1.45;color:${C.forest};margin:0;padding-left:18pt">` +
  asks.map(({ r, q, who }) => `<li style="margin:0 0 5pt 0"><span style="${mono};font-size:8.5pt;color:${C.teal}">${r.id}</span> <b style="font-weight:500">${t(r.name)}.</b> ${t(q)}${who !== "Will." ? ` <i style="color:${C.ink3}">${t(who.replace(/^Will,?\s*/, "").replace(/\.$/, ""))}.</i>` : ""}</li>`).join("") + "</ol>");

/* the features, a table per group */
out.push(h2("The features"));
FEATURES.forEach(([group]) => {
  const rs = rows.filter((r) => r.group === group);
  out.push(kicker(group));
  const th = (s, w) => `<td style="width:${w};background:${C.forest};padding:5pt 7pt"><span style="${mono};font-size:7.5pt;letter-spacing:1pt;text-transform:uppercase;color:${C.cream}">${s}</span></td>`;
  out.push(`<table style="border-collapse:collapse;width:100%">` +
    `<tr>${th("Feature", "24%")}${th("What it is", "38%")}${th("Why, and what's decided", "38%")}</tr>` +
    rs.map((r, i) => {
      const bg = i % 2 ? C.cream : "#FFFFFF", cell = `vertical-align:top;padding:6pt 7pt;border-bottom:1px solid ${C.line};background:${bg}`;
      const decided = PRD[r.id] && PRD[r.id].brief && PRD[r.id].brief.decided;
      return `<tr>` +
        `<td style="${cell}"><p style="${sans};font-size:10pt;font-weight:500;color:${C.forest};margin:0">${t(r.name)}</p><p style="${mono};font-size:7.5pt;color:${C.ink3};margin:2pt 0 0 0">${r.id} · ${r.pr} · ${t(r.plan)}</p></td>` +
        `<td style="${cell}"><p style="${sans};font-size:9.5pt;line-height:1.4;color:${C.forest};margin:0">${t(r.what)}</p></td>` +
        `<td style="${cell}"><p style="${serif};font-size:9.5pt;line-height:1.4;font-style:italic;color:${C.ink2};margin:0">${t(r.why)}</p>` +
        (decided ? `<p style="${sans};font-size:8.5pt;line-height:1.4;color:${C.ink3};margin:4pt 0 0 0">${t(decided)}</p>` : "") + `</td></tr>`;
    }).join("") + `</table>`);
});
out.push(para("For the Florin team. Not for patients.", `color:${C.ink3};font-size:8.5pt;margin-top:18pt`));

const html = `<html><head><meta charset="utf-8"><title>The Florin app refresh, in short</title></head><body style="${sans};color:${C.forest}">${out.join("\n")}</body></html>`;
fs.writeFileSync(process.argv[2] || "florin-brief.html", html);
console.log("wrote", process.argv[2], `${asks.length} questions for Will, ${Object.keys(PRD).length} PRDs read`);

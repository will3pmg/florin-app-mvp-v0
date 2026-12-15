/* The simple PRD as a Google Doc: simple.js drawn in plain Google Docs type (Arial 11, black, blue links), in the shape
   of Adam's MVP App Project Plan. Each feature's heading links to its full PRD in the plain Doc (build-gdoc.js --plain).
   Usage: node build-simple.js <out.html>. Upload the html to Drive as a Google Doc (it converts on import). */
const fs = require("fs");
const { PROTO, FIGMA, REPO } = require("./meta.js");
const { FULL_DOC, FULL_IDS, OVERVIEW, RULES, ORDER, GROUPS } = require("./simple.js");

const DATE = "December 15, 2026";
const out = process.argv[2];
if (!out) { console.error("usage: node build-simple.js <out.html>"); process.exit(1); }

/* ---------- text ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const curl = (s) => String(s).replace(/"([^"]*)"/g, "“$1”").replace(/(\w)'(\w)/g, "$1’$2").replace(/(\s|^)'/g, "$1‘").replace(/'/g, "’");
const t = (s) => esc(curl(s));

/* ---------- the look: plain Google Docs ---------- */
const f = "font-family:Arial,sans-serif", ink = "#000000", grey = "#595959", link = "#1155CC";
const p = (s, st = "") => `<p style="${f};font-size:11pt;line-height:1.15;color:${ink};margin:0 0 6pt 0;${st}">${s}</p>`;
const quiet = (s, st = "") => p(s, `color:${grey};font-size:10pt;${st}`);
const ul = (items) => `<ul style="${f};font-size:11pt;line-height:1.15;color:${ink};margin:0 0 6pt 0;padding-left:18pt">${items.map((x) => `<li style="margin:0 0 3pt 0">${x}</li>`).join("")}</ul>`;
const h1 = (s) => `<h1 style="${f};font-size:16pt;font-weight:700;color:${ink};margin:20pt 0 6pt 0">${s}</h1>`;
const h2 = (s, a) => `<h2 style="${f};font-size:13pt;font-weight:700;color:${ink};margin:16pt 0 4pt 0">${a ? `<a name="${a}"></a>` : ""}${s}</h2>`;
const h3 = (s) => `<h3 style="${f};font-size:11pt;font-weight:700;color:${ink};margin:12pt 0 4pt 0">${s}</h3>`;
const a = (label, url) => `<a href="${url}" style="color:${link}">${esc(label)}</a>`;
const inLink = (id, html) => `<a href="#${id.toLowerCase()}" style="color:${link}">${html}</a>`;

/* ---------- the features ---------- */
const all = GROUPS.flatMap(([, items]) => items);
const byId = Object.fromEntries(all.map((x) => [x.id, x]));
const full = (id) => `${FULL_DOC}#heading=${FULL_IDS[id]}`;

/* ---------- the page ---------- */
const o = [];
o.push(
  `<p style="${f};font-size:20pt;font-weight:700;line-height:1.15;color:${ink};margin:0 0 6pt 0">The Florin app refresh: simple PRD</p>`,
  p(t("Each feature in the shape of Adam's MVP App Project Plan: its priority and plan, what it does in a few bullets, " +
    "then one paragraph on how it works and why, and the one question still open. Each feature links to its full PRD " +
    "for the screens, copy and acceptance criteria.")),
  quiet(t(`For Adam to build from and Will to review · ${DATE}`), "margin:0 0 2pt 0"),
  quiet([a("Prototype", PROTO), a("Figma", FIGMA), a("Full PRD", FULL_DOC), a("GitHub", REPO)].join(" &nbsp;·&nbsp; "))
);

o.push(h1("1. Overview"));
o.push(h3("1.1 Purpose"), p(t(OVERVIEW.purpose)));
o.push(h3("1.2 Goals"), ul(OVERVIEW.goals.map(t)));
o.push(h3("1.3 Scope"), p(`<b>In scope:</b> ${t(OVERVIEW.inScope)}`), p("<b>Out of scope for this version:</b>"), ul(OVERVIEW.outScope.map(t)));
o.push(h3("1.4 Rules every feature keeps"), ul(RULES.map(([lead, rest]) => `<b>${t(lead)}</b>${t(rest)}`)));

o.push(h1("2. Build order, proposed"), quiet(t("A proposal for Adam, who sets the order and the sprints.")));
ORDER.forEach(([pr, when, ids]) => o.push(p(`<b>${pr}</b> ${t(when)}: ${ids.map((id) => `${id} ${inLink(id, t(byId[id].name))}`).join(", ")}`)));

o.push(h1("3. Features"), quiet(t(`${all.length} features in ${GROUPS.length} groups.`)));
GROUPS.forEach(([group, items]) => {
  o.push(p(`<b>${t(group)}</b>`, `color:${grey};margin:14pt 0 0 0`));
  items.forEach((x) => {
    o.push(h2(`${x.id} ${t(x.name)}`, x.id.toLowerCase()));
    o.push(quiet([x.pr, x.plan, a("Full PRD", full(x.id))].filter(Boolean).map((s, i, arr) => (i === arr.length - 1 ? s : t(s))).join(" &nbsp;·&nbsp; "), "margin:0 0 4pt 0"));
    o.push(ul(x.bullets.map(t)), p(t(x.para)));
    if (x.open) o.push(p(`<b>Open:</b> ${t(x.open)}`));
  });
});

const html = `<html><head><meta charset="utf-8"><title>The Florin app refresh: simple PRD</title></head><body style="${f};color:${ink}">\n${o.join("\n")}\n</body></html>\n`;
fs.writeFileSync(out, html);

/* ---------- checks ---------- */
const text = html.replace(/<[^>]+>/g, " ");
const bad = [
  [/—|–/, "an em or en dash"], [/!/, "an exclamation point"], [/Bristol|IBS-SSS|Rome Foundation/i, "a licensed scale"],
  [/\bIBD\b/, "IBD"], [/\b(healthy|improving|worsening)\b/i, "a judgement word"]
].filter(([re]) => re.test(text));
const anchors = new Set([...html.matchAll(/<a name="([^"]+)"/g)].map((m) => m[1]));
const broken = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]).filter((id) => !anchors.has(id));
const missing = all.filter((x) => !FULL_IDS[x.id]).map((x) => x.id);
console.log(`${out}: ${all.length} features, ${anchors.size} anchors, ${broken.length} broken links, ${missing.length} without a full PRD link`);
if (bad.length || broken.length || missing.length) {
  bad.forEach(([, what]) => console.error(`copy has ${what}`));
  if (broken.length) console.error(`broken: ${broken.join(", ")}`);
  if (missing.length) console.error(`no full PRD id: ${missing.join(", ")}`);
  process.exit(1);
}

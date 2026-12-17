/* F10 Insights. Shape and limits: README.md; the model is F5.js. Written for Will's picks, the default view. */
module.exports = {
  id: "F10", name: "Insights",
  priority: "P1", plan: "7 days Free; 30 and 90 Member", status: "Decided", depends: "F6, F7, F9, F18",
  why: [
    ["Easy to read, with an obvious way to go deeper: one card per question, each opening a page with more.", "The brief's second goal."],
    ["Will picked each card's look: FloraScore as the big ring, Oura's cards for Timing, Form, Symptoms and the check-in, Bento's chart for Frequency.", "Will's picks, Nov 5 to 8."],
    ["One range at the top, plain card names, and a note of the days outside the usual on Timing and Frequency.", "Will, Nov 7 and 8."]
  ],
  what: "One card per question about the person's logs, over 7, 30 or 90 days picked at the top. FloraScore's big ring comes first, then Trend, Your days, Timing, Frequency, Form, Symptoms, Check-in and Patterns, each read against the person's own usual. Each card has Ask about this inside it and opens a page with more (F11).",
  how: [
    ["Top", "\"Sarah's logs\", the title Insights, and the range tabs 7D, 30D and 90D; a member opens on 30. The range is picked only here, and every card draws it. A card's head is its name alone; a screen reader also hears the range."],
    ["The cards, in order", [
      ["FloraScore", "the Rings look's big ring: today's number on its usual range. Never Gold."],
      ["Trend", "\"FloraScore averaged 80, in its usual range\", a line on the usual band, and what moved it most this week."],
      ["Your days", "\"18 of 29 days within your usual\", what that means, and what the days outside it had, a row each."],
      ["Timing", "Oura's card: the morning as a curved clock, a tick a morning, and \"Mornings in your window 21 of 28\"."],
      ["Frequency", "Bento's stacked chart, a capsule a BM: \"Within your usual 1 to 2 a day on 27 of 29 days.\""],
      ["Form", "Oura's card: \"41 of 43 in your usual forms\". Under it, a three-part strip in the reading colour, \"Harder 0 · Middle 34 · Looser 9\", with Watery named when there is any (\"Looser 6, 1 of them Watery\"). The usual is still read on the seven words (proposed Dec 17)."],
      ["Symptoms", "Oura's card: \"9 of 29 logged days with symptoms\", the usual in words, each symptom's strength in words. With Apple Health's cycle connected, period days are a Teal band under the days, and the detail page compares symptom days on them with other days, in counts, through the pattern gate (proposed Dec 17)."],
      ["Check-in", "Oura's card: \"4 of 4 like your first weeks\"."],
      ["Patterns", "Florin charts, always the last 90 days (F12)."]
    ]],
    ["A card's foot", "Inside each card: Ask about this, the Compact Ask button (a screen reader hears \"Ask about this: Timing\"), and the detail link, \"Timing in detail\". Ask opens Ask Florin (F13) with the card's numbers at the range picked. Trend and Patterns open from their head."],
    ["Outside the usual", "Timing and Frequency end on a note led by the Gold mark: \"7 of 28 mornings were outside your window: 5 later, 2 earlier. Mornings like these came about as often as usual.\" Frequency says the same of \"your usual count\". With none: \"No mornings outside your window in the last 7 days.\""],
    ["As often as usual", "Compared with the person's own share in days 28 to 83, fixed when the usual is set, so a new log never moves it. It says \"more often\" or \"less often\" only past one and a half binomial spreads, and the copy never names a statistic."],
    ["Counting a day", "Within the usual means all three: a first BM in the window, a usual count and the usual forms. No BM counts as zero; a day with nothing logged isn't counted. A form word that spans both sides counts neither way."],
    ["Charts", "Whatever the look, the usual is Plum (Ray on dark) and named in words, a reading outside it is Gold, and a day with nothing logged is drawn as nothing, never a zero. No dashed lines."],
    ["Fine print", "\"Florin Health shows patterns in your own data. It doesn't diagnose, treat or prevent any condition.\""]
  ],
  howNote: "Example values are the demo's, for Sarah with 12 weeks of logs at 30 days. Every one is computed from the person's own logs.",
  states: [
    ["Learning, days 1 to 13", "\"Day 5 of 14\" replaces the tabs and sits in the ring. The cards count what's logged so far and read nothing against a usual."],
    ["Sign for a clinician today", "FloraScore keeps its number, \"Not read against your usual today\". Every count leaves today out and says \"Today has a log noted for a clinician, so it isn't read against your usual.\" Today is a Teal ring."],
    ["Free", "7 days. 30D, 90D, every detail link and Ask open the paywall. What moved FloraScore and the patterns are the person's own counts, blurred."],
    ["Check-in off", "No Check-in card."],
    ["Dark", "The same layout. Oura's cards follow the phone's theme."],
    ["Easy view on", "Easy has its own, Your weeks (F17)."]
  ],
  rules: [
    "One count: every card, chart and sentence reads the same facts for a day, so cards, notes and detail pages agree.",
    "\"N of M days within your usual\" is Your days' alone. Trend says an average.",
    "Gold means a shift and only a shift. FloraScore is never Gold."
  ],
  done: [
    "A member opens on 30 days, Free on 7. A range picked redraws every card; Patterns says it reads 90 days.",
    "The cards come in this order and look: FloraScore (Rings), Trend, Your days, Timing (Oura), Frequency (Bento), Form (Oura), Symptoms (Oura), Check-in (Oura), Patterns.",
    "Each card's head is its name alone; a screen reader hears the range after it.",
    "Every card has Ask about this at its foot and opens its page; Ask loads that card's numbers at the range picked.",
    "Timing's and Frequency's notes give the same counts as their detail pages.",
    "Your days' rows count days; when a day has more than one, it says \"A day can have more than one.\"",
    "With a sign for a clinician today, no card counts today, and FloraScore keeps its number.",
    "On Free, 30D, 90D, every detail link and Ask open the paywall.",
    "Before day 14 there are no range tabs and nothing is read against a usual.",
    "Light and Dark share one layout, and every colour is an App colour token."
  ],
  notIn: [
    "The other data styles as whole screens. They stay in the data looks library.",
    "One card for the score and the days. Trend and Your days stay apart (Nov 7).",
    "The Rings morning dial for Timing (Will, Nov 8)."
  ],
  open: [
  ],
  refs: {
    proto: "Screens, Insights, and Insights, free.",
    figma: ["Insights", "90-2", "Insights for Member and Free, in Light and Dark, with the detail pages."],
    code: "refresh-insights.js (the cards), refresh-looks.js (WILL_PICKS, the ring, plain heads), library/js/look-oura.js and look-bento.js, L.windowOut and L.countOut in refresh-data.js."
  },
  brief: {
    line: "One card per question, over 7, 30 or 90 days picked at the top, each opening a page with more.",
    decided: "Will's picks, a style per card (Nov 7 and 8), not our recommendation of Florin charts throughout. Range at the top and plain heads (Nov 7); notes of the days outside the usual (Nov 8)."
  }
};

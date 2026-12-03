/* F10 Insights. Shape and limits: README.md; the model is F5.js. Written for Will's picks, the default view. */
module.exports = {
  id: "F10", name: "Insights",
  priority: "P1", plan: "7 days Free; 30 and 90 Member", status: "Decided", depends: "F6, F7, F9, F18",
  why: [
    ["Data that's easy to read, with an obvious way to go deeper: each card answers one question about the person's own logs and opens a page with more.", "The brief's second goal, Oct 12."],
    ["Will picked each card's look one by one: FloraScore as the big ring, Timing, Form, Symptoms and the check-in in Oura's cards, Frequency in Bento's stacked chart.", "Will's picks, Nov 5, 7 and 8."],
    ["The range is picked once at the top, every card is named in a word or two, and Timing and Frequency say how many days fell outside the usual.", "Will, Nov 7 and 8."]
  ],
  what: "Insights is one card per question about the person's logs, over the range picked at the top: 7, 30 or 90 days. FloraScore's big ring comes first, then Trend, Your days, Timing, Frequency, Form, Symptoms, Check-in and Patterns, each read against the person's own usual. Every card has Ask about this inside it and opens a page with more (F11).",
  how: [
    ["Top", "\"Sarah's logs\" over the title, Insights, with the range tabs 7D, 30D and 90D; a member opens on 30. The range is picked here only, and every card draws it. A card's head is its name alone: no range, date or pill. A screen reader hears the range with the name."],
    ["The cards, in order", [
      ["FloraScore", "the Rings look's big ring: \"83\", \"Your usual 74 to 82\", \"A little above its usual range\". Never Gold."],
      ["Trend", "\"FloraScore averaged 80, in its usual range\", a line on the usual band, and the part that moved it most this week."],
      ["Your days", "\"18 of 29 days within your usual\", one line on what that means, a bar of the days read, and \"What the 11 days outside your usual had\", a row each."],
      ["Timing", "Oura's card: today's first BM against the usual window, and \"Mornings in your window 21 of 28\"."],
      ["Frequency", "Bento's stacked chart: \"Within your usual 1 to 2 a day on 27 of 29 days.\", the average and a tally of the days."],
      ["Form", "Oura's card: today's form and \"41 of 43 in your usual forms\"."],
      ["Symptoms", "Oura's card: \"9 of 29 logged days with symptoms\", the usual in words, a bar a symptom with its strength in words."],
      ["Check-in", "Oura's card: this week's four answers against the first weeks, \"4 of 4 like your first weeks\"."],
      ["Patterns", "Florin charts: always the last 90 days (F12)."]
    ]],
    ["A card's foot", "Inside each card: Ask about this, as the Compact Ask button (the Ask token and \"Ask\"; a screen reader hears \"Ask about this: Timing\"), and the detail link, \"Timing in detail\". Ask opens Ask Florin (F13) with the card's numbers at the range picked. Trend and Patterns open their page from the card's head."],
    ["Outside the usual", "Timing and Frequency end on a note led by the chart's Gold mark (the usual's mark when nothing fell outside): \"7 of 28 mornings were outside your window: 5 later, 2 earlier. Mornings like these came about as often as usual.\" and \"2 of 29 days were outside your usual count: 1 with more BMs and 1 No BM day. Days like these came about as often as usual.\""],
    ["As often as usual", "The note compares the share outside with the person's own share in days 28 to 83, fixed when the usual is set, so a new log never moves it. Only past one and a half binomial spreads does it say \"more often\" or \"less often\". With none outside: \"No mornings outside your window in the last 7 days.\""],
    ["Counting a day", "Every card reads days one way. A day is within the usual when it has all three: a first BM in the window, a usual count and the usual forms. No BM is a count of zero. A day with nothing logged is no count, drawn as nothing. A form word that spans both sides counts neither way."],
    ["Charts", "Whatever the look, a mark means one thing: the usual is Plum (Ray on dark) and named in words, a reading outside it is Gold, and a day with nothing logged is drawn as nothing, never a zero. No dashed lines. Oura's Timing is a curved clock, a tick a morning; Bento's Frequency is a capsule a BM, a column a day."],
    ["Fine print", "\"Florin Health shows patterns in your own data. It doesn't diagnose, treat or prevent any condition.\""]
  ],
  howNote: "Example values are the demo's, for Sarah with 12 weeks of logs at 30 days. Every one is computed from the person's own logs.",
  states: [
    ["Learning, days 1 to 13", "\"Day 5 of 14\" in place of the tabs and in the ring. Your days reads \"Counts only for now. From day 14, each card shows your usual, and how each day sits next to it.\" The cards show counts so far, with nothing outside the usual."],
    ["Sign for a clinician today", "FloraScore keeps its number with \"Not read against your usual today\". Every count leaves today out and says \"Today has a log noted for a clinician, so it isn't read against your usual.\" Charts draw today as a Teal ring."],
    ["Free", "7 days. 30D and 90D carry a lock and open the paywall, as do every detail link and Ask about this. What moved FloraScore and the patterns show the person's own counts, blurred, with \"See what moved it\" and \"See your patterns\"."],
    ["Check-in off", "No Check-in card."],
    ["Dark", "The same layout. Oura's cards follow the phone's theme. Every colour comes from the App colour token's Dark value."],
    ["Easy view on", "Easy has its own Insights, Your weeks (F17)."]
  ],
  rules: [
    "One count: every card, chart and sentence reads the same facts for a day, so Your days, the notes and the detail pages always agree.",
    "\"N of M days within your usual\" is Your days' alone. Trend says an average, never a count of days.",
    "Gold means a shift and only a shift. FloraScore is never Gold."
  ],
  done: [
    "Insights opens on 30 days for a member and 7 on Free. A range picked in the tabs redraws every card at once; Patterns always reads 90 days and says so.",
    "The cards come in this order and look: FloraScore (Rings), Trend, Your days, Timing (Oura), Frequency (Bento), Form (Oura), Symptoms (Oura), Check-in (Oura), Patterns.",
    "Each card's head is its name alone, and a screen reader hears the range after it.",
    "Every card has Ask about this inside, at its foot, and opens its detail page; Ask opens Ask Florin with that card's numbers at the range picked.",
    "Timing's and Frequency's notes give the same counts as the Timing and Frequency pages for the same range.",
    "Your days' rows count days. When a day has more than one reason, the card says \"A day can have more than one.\"",
    "With a sign for a clinician today, every card leaves today out of its counts and says so, and FloraScore keeps its number.",
    "On Free, 30D, 90D, every detail link and Ask about this open the paywall.",
    "Before day 14 there are no range tabs and nothing is read against a usual.",
    "Light and Dark share one layout, and every colour is an App colour token."
  ],
  notIn: [
    "The other data styles as whole screens: Florin charts throughout, Rings, Field journal, Bento and Oura. They stay in the data looks library.",
    "One card for both counts. Trend is the score and Your days is the logs, kept apart (Nov 7).",
    "The Rings morning dial for Timing. Oura's card replaced it (Will, Nov 8)."
  ],
  open: [
    ["Ship a style per card, as picked, or Florin charts on every card, which we recommend so cards that answer the same kind of question look alike?", "Will."],
    ["A past day with a sign for a clinician is still read and counted. Leave it out of every count, as today is?", "Will."]
  ],
  refs: {
    proto: "Screens, Insights, and Insights, free.",
    figma: ["Insights", "90-2", "Insights for Member and Free, in Light and Dark, with the detail pages."],
    code: "refresh-insights.js (the cards), refresh-looks.js (WILL_PICKS, the ring, plain heads), library/js/look-oura.js and look-bento.js, L.windowOut and L.countOut in refresh-data.js."
  },
  brief: {
    line: "One card per question, over 7, 30 or 90 days picked at the top, each opening a page with more.",
    decided: "Will's picks, a style per card (Nov 7 and 8), not our recommendation of Florin charts throughout. Range at the top and plain heads (Nov 7); notes of what fell outside the usual (Nov 8)."
  }
};

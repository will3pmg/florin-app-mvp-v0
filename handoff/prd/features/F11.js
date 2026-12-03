/* F11 Insight details. Shape and limits: README.md; the model is F5.js. The Possible patterns pages are F12. */
module.exports = {
  id: "F11", name: "Insight details",
  priority: "P1", plan: "Member", status: "Decided", depends: "F6, F7, F10",
  why: [
    ["A card answers one question. Its page shows what the reading is made of, each day, and how this stretch compares with the one before.", "Will, Nov 7: Oura's depth behind each card, in Florin's own design, not fixed to dark."],
    ["Membership adds the explaining. The free card says what; the page says why.", "Membership (F18)."],
    ["Each reading gets a word for where it sits against the person's own usual, so the page can be read without working out the numbers."]
  ],
  what: "Behind each Insights card is a page that goes deeper, at the range picked on Insights. It opens on a state word and one sentence, then the parts that make the reading, a day by day chart to scrub, and how this stretch compares with the one before. It follows the phone's theme.",
  how: [
    ["Pages", "FloraScore, Your days, Timing, Frequency, Form, Symptoms and Weekly check-in, one per card, opened from the card's link (\"Timing in detail\") or its head. Back returns to the card; Next steps on in Insights' order. The range tabs, 7D, 30D and 90D, stay in step with Insights."],
    ["Headline", "The big reading, a state word, one sentence in Lora, then today's row. Timing: \"7:45 AM\", \"In your usual window\", \"21 of 28 mornings came in your usual window; 5 later and 2 earlier.\", then \"Today 7:42 AM, In your usual window\"."],
    ["State words", [
      ["Timing", "\"In your usual window\", \"Earlier than your window\" or \"Later than your window\", from the typical first BM."],
      ["Frequency", "\"Within your usual count\", \"Above your usual count\" or \"Below your usual count\", from the average."],
      ["Form", "\"In your usual forms\", \"Outside your usual forms\" or \"Could be either\", from the most common form."],
      ["FloraScore", "\"In its usual range\", \"A little above its usual range\", \"Above its usual range\", and the same below."],
      ["Colour", "Plum within (Ray on dark), Gold outside, Ink 2 for could be either. FloraScore's and Symptoms' words are never Gold."]
    ]],
    ["Contributors", "A row a part: name, word, reading, and a track with the usual as the band and a marker for now. Timing: mornings in the window (\"21 of 28\", \"Usually 7 in 10 mornings\"), the earliest, the latest. Frequency: the average, days with a usual count, the busiest day, No BM days. Form: BMs in the usual forms, the firmest, the loosest. FloraScore: its four parts, each opening its page."],
    ["Day by day", "One chart with a scrubber. A tap, a drag or the arrow keys pick a day, marked by a hairline; under the chart the day shows its reading, a word and its line, \"Within your usual timing, BM count and forms.\" A hint reads \"Tap or drag across the chart to pick a day.\""],
    ["Against before", "Two or three sentences in counts, headed by what they compare with: \"Against the 30 days before\". \"In the last 30 days, your first BM came in your window on 21 of 28 mornings, against 16 of 27 in the 30 days before.\" Never better or worse. On FloraScore, Timing, Frequency and Form; Symptoms says it in its headline."],
    ["Then", "The page's own figures (Every BM, day by day; the form mix; What came with them; FloraScore's What moved it this week, F7), What shaped this, folded, Ask about this, View as table, and Next."],
    ["Your days", "\"4 of 6 days within your usual\", what a day within the usual is in the person's own window, count and forms, a bar, then each day with its mark and its line. Seven days lists every day; 30 and 90 list the days outside the usual."]
  ],
  howNote: "Example values are the demo's, for Sarah with 12 weeks of logs at 30 days (Your days at 7). Every one is computed from the person's own logs.",
  states: [
    ["Learning, days 1 to 13", "No range tabs, no state word, no contributors: \"Learning your usual · day 5 of 14\". The chart draws every reading in Ink 3 with no band, and nothing is compared. FloraScore's page explains how FloraScore works."],
    ["90 days", "Timing, Frequency and Form chart a column a week, Symptoms a grid of weeks, and the scrubber picks a week. The comparison reads \"Against your first 30 days\": the last 30 days against the first 30."],
    ["Sign for a clinician today", "Today is a Teal ring in no count. Picked, it says \"Today has a log noted for a clinician, so it isn't read against your usual.\" FloraScore keeps its number with \"Not read against your usual today\"."],
    ["Free", "No page opens. A detail link carries a lock and opens the paywall."],
    ["Dark", "Follows the phone's theme, never forced dark. Every colour comes from the App colour token's Dark value."],
    ["Easy view on", "Easy draws its own pages (F17)."]
  ],
  rules: [
    "A page reads the same facts as its card, so the two give the same numbers for the same range.",
    "A state word says where a reading sits against the person's own usual, never good or bad.",
    "Scrubbing moves only the hairline and the words under the chart, never the chart. The scrubber is a slider a screen reader can use, and the hairline is never a ring."
  ],
  done: [
    "Each card's link or head opens its page at the range picked on Insights; a range changed on a page is the range on Insights too.",
    "The headline's counts match the card's for the same range.",
    "The state word is Plum (Ray on dark) within the usual, Gold outside and Ink 2 for could be either; FloraScore's and Symptoms' are never Gold.",
    "A tap, a drag or the arrow keys on the chart pick a day (a week at 90 days); Home and End go to the ends; the day's reading shows under the chart and a screen reader hears it.",
    "A day with nothing logged is drawn as nothing, and picked it says \"Nothing logged\".",
    "FloraScore's four contributor rows each open that part's page.",
    "The comparison is against the week before at 7 days, the 30 days before at 30, and the first 30 days at 90.",
    "Next steps through the pages in Insights' order; with the check-in off, Symptoms goes on to Possible patterns.",
    "On Free, a detail link opens the paywall and no page draws.",
    "Light and Dark share one layout, and every colour is an App colour token."
  ],
  notIn: [
    "A page per data style. Every page is drawn in Florin's own charts, whatever look its card has.",
    "Percentages nobody logged. A week's bar counts days, never a percent of mornings.",
    "A dark-only page, as Oura's are (Will, Nov 7)."
  ],
  open: [
    ["On the Symptoms page, should a picked day also show what was eaten the day before?", "Will."],
    ["On dark, the reading and the usual are both Ray, so within is only a position. Draw the reading in Cream?", "The brand studio."]
  ],
  refs: {
    proto: "Screens, the Insights rows from FloraScore to Check-in trend, and Data style's Your days, the detail.",
    figma: ["Insights", "90-2", "the seven pages, each in Light and Dark."],
    code: "refresh-detail.js (headline, contributors, scrubber, Against before), the pages in refresh-insights.js, Your days in refresh-looks.js; data viz.md, section 8."
  },
  brief: {
    line: "A page behind each card: a word against the usual, its parts, a day by day chart to scrub, and the stretch before.",
    decided: "Oura's depth in Florin's design, following the phone's theme (Will, Nov 7). Member only."
  }
};

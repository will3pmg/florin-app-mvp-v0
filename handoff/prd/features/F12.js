/* F12 Patterns and the food check. Shape and limits: README.md; the model is F5.js. */
module.exports = {
  id: "F12", name: "Patterns and the food check",
  priority: "P2", plan: "Member", status: "Decided; food check Proposed", depends: "F3, F4, F6, F10",
  why: [
    ["People want to know whether a food tends to come before a change. Florin answers from their own logs, comparing the days after a food with their other days."],
    ["Meals written down only on days with symptoms leave no ordinary days to compare with, so everyday foods look linked to symptoms. In testing, toast passed for Sarah on that alone.", "Will, Oct 14: meals get logged when people are having issues."],
    ["Florin runs twenty or more checks at once, so a loose bar names foods by chance. The bar is high on purpose."]
  ],
  what: "Patterns shows what tends to come the morning or the day after a food or a late dinner in the person's last 90 days: a looser first BM, bloating, or a later first BM. A pattern shows only when it holds most of the time and far more often than on other days, and it is always said as seen together, never cause. When meals are logged on fewer than 6 in 10 of the days a person logs, patterns are held back and a 14-day food check is offered instead.",
  how: [
    ["What's checked", "The last 90 days, whatever range Insights shows. Each food logged 5 or more times, against the next morning's first BM (\"Pizza, then a looser first BM\": Soft or looser) and bloating the next day. Dinners after 8 PM against earlier ones, for a first BM after the usual window (\"Later dinners, later first BMs\")."],
    ["The comparison", "Only a day whose day before was also logged counts. A food's other days are those after a day with a meal logged without that food. Foods are counted one way, whether typed, said or from a photo."],
    ["The bar", "A pattern shows when it held 5 or more times, on 6 in 10 or more of them, more often than on other days, and a one-sided binomial test against the other days' rate gives under 1 in 100. \"Consistent\" is 8 or more times at 7 in 10 or more; else \"Showing up often\"."],
    ["The gate", "Meals must be logged on 6 in 10 or more of the days the person logged anything in the 90 days. It's counted once, over days logged, so the card and the page agree: \"Meals are logged on 36 of the 85 days you logged in the last 90 days\". Below the line every meal pattern is held back, late dinners included."],
    ["The card", "On Insights, in Florin charts. \"Three possible patterns\", then a row each: \"Pizza, then a looser first BM\", \"Consistent · 20 of 22 times\". Then the foods checked, \"Needs more logs: tea (3 of 5)\", and \"Patterns show what tends to happen together. They don't prove cause.\""],
    ["Held back", "\"Not enough ordinary days yet\" and \"Meals are logged on 36 of the 85 days you logged in the last 90 days, all of them days with symptoms, so there are few ordinary days to compare with. A 14-day food check, ordinary days too, lets Florin look.\" A button: \"Start a 14-day food check\"."],
    ["The pages", "Possible patterns: \"What Florin read\", the days with a meal logged against the line at 6 in 10, then the patterns, the foods checked and waiting, and the three tiers. One pattern: two bars whose length is the share, \"The morning after pizza\" at \"20 of 22 times\" against \"Other mornings\" at \"26 of 52 times\", a sentence, \"Seen together, not proof\", What you could try and the days as a table."],
    ["The food check", "Offered only when patterns are held back for too few meal days: one line a day for 14 days, ordinary days too, then what tends to follow. In the prototype Start only describes it; the flow is still to design."]
  ],
  howNote: "Example values are the demo's, for Sarah with 12 weeks of logs: meals every day for the patterns, only with symptoms for the held-back card.",
  states: [
    ["Learning, days 1 to 13", "\"Not enough logs yet\" and \"Florin starts checking a food once you've logged it 5 times.\" with the foods on their way, \"pasta (2 of 5)\". Late dinners wait for the usual window."],
    ["Meals on too few days", "No patterns, the coverage sentence and \"Start a 14-day food check\"."],
    ["No meals logged", "\"No meals logged\" and \"Florin looks for what tends to follow a food once meals are logged on most days.\" No food check button."],
    ["Nothing stands out", "\"Nothing stands out yet\", with the foods checked."],
    ["Free", "\"Three possible patterns found\", the titles and tiers blurred, and \"See your patterns\". \"Start a 14-day food check\" opens the paywall, \"Run a 14-day food check\"."],
    ["Dark", "The same layout. Every colour comes from the App colour token's Dark value."]
  ],
  rules: [
    "Seen together, never cause: every card and page says so, and What you could try suggests a way to test, never avoiding a food.",
    "No meal pattern, late dinners included, when meals are logged on fewer than 6 in 10 of the days logged.",
    "FloraScore never uses meals, so holding patterns back changes nothing else."
  ],
  done: [
    "A food is checked once logged 5 or more times in the last 90 days; under 5 it is listed as \"tea (3 of 5)\".",
    "A pattern shows only when it clears every part of the bar; Sarah, in the demo with meals every day, shows three.",
    "\"Consistent\" needs 8 or more times at 7 in 10 or more; every other pattern shown is \"Showing up often\".",
    "The patterns read the last 90 days whatever range is picked, and the card says \"From your last 90 days of logs, whichever range is picked.\"",
    "With meals on fewer than 6 in 10 of the days logged, no pattern shows and the card gives the coverage counts and the food check; with no meals at all, no button.",
    "The coverage counts on the card and on the Possible patterns page are the same.",
    "One pattern's bars are drawn as shares, so 20 of 22 is longer than 26 of 52, with the counts written on.",
    "A food said, typed or read from a photo counts the same.",
    "On Free, the patterns are blurred and the food check opens the paywall."
  ],
  notIn: [
    "A pattern from a shorter range than 90 days, or from a food logged fewer than 5 times.",
    "Advice to avoid a food.",
    "Meals in FloraScore."
  ],
  open: [
    ["The food check is designed only as far as its Start button. What does each day ask, and what does day 14 show?", "Will."],
    ["Is the food check's start free, with its results in membership, as we suggest?", "Will."]
  ],
  refs: {
    proto: "Screens, Possible patterns and One pattern; Demo, Demo person's meals, Only with symptoms, for the held-back card.",
    figma: ["Insights", "90-2", "Possible patterns and One pattern, in Light and Dark."],
    code: "L.patterns, L.MEAL_COVER and L.FOOD_CHECK_DAYS in refresh-data.js; the card and pages in refresh-insights.js; What Florin read in refresh-detail.js."
  },
  brief: {
    line: "What tends to follow a food or a late dinner, held back until meals are logged on most days, with a 14-day food check instead.",
    decided: "The 6 in 10 gate and the bar are settled (after Will's note, Oct 14). The card stays Florin charts until Will picks a look. The food check's flow and plan are proposed."
  }
};

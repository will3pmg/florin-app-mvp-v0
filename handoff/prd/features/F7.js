/* F7 FloraScore. Shape and limits: README.md; the model is F5.js. Its page is one of the detail pages (F11). */
module.exports = {
  id: "F7", name: "FloraScore",
  priority: "P0", plan: "Free; why it moved Member", status: "Decided; parts and weights Proposed", depends: "F1, F2, F3, F6, F18",
  why: [
    ["One number to check, built only from what the person logs: when the first BM comes, how many, their form and any symptoms."],
    ["Read against the person's own usual range, so it says where today sits for them, never a grade."],
    ["Insights opens on it as the big ring.", "Will's pick, Nov 5."]
  ],
  what: "FloraScore is one number from 0 to 100, built from four parts the person logs: timing, how often, form and comfort. It blends the last 3 days that have a BM, or No BM, logged, and is read against the person's own usual range. It shows on Today's strip (F5), as the big ring on Insights and on its own page, where members see what moved it.",
  how: [
    ["The four parts", [
      ["Timing, 30", "100 at the middle of the usual window, 7 less an hour from it; outside, 88 less 32 an hour out, at least 40. No BM, 55."],
      ["How often, 25", "97 within the usual count, 76 at one more, 62 further out. No BM, 55."],
      ["Form, 25", "62 plus 36 times the share of BMs in the usual forms (could be either counts half). No BM, 60."],
      ["Comfort, 20", "the strongest symptom: none 97, mild or not said 82, moderate 67, strong 55."]
    ]],
    ["The blend", "Each day with a BM, or No BM, logged gets its four parts. FloraScore takes the mean of each part over the days among the last 3 that have one, and needs 2. Today counts as far as it has gone. A day with nothing logged, or only symptoms or meals, is left out, never a zero."],
    ["The number", "The weighted parts make a raw score, set on the 0 to 100 scale as 63 + (raw - 80) x 21 / 16, rounded. Meals never count."],
    ["Usual range", "The 15th to 85th percentile of the daily scores in the days that set the usual, from at least 7 scored days: \"Your usual 74 to 82\". Each part has its own usual range, found the same way."],
    ["Where it sits", "\"In its usual range\"; 1 to 5 points out, \"A little above its usual range\" or \"A little below its usual range\"; 6 or more, \"Above its usual range\" or \"Below its usual range\"."],
    ["What moved it", "This week's average of the daily scores against last week's, each rounded first, so the change matches the two numbers: \"3 points above last week, on average.\" Each part's share in whole points that add up to the change: \"Timing moved it most this week, adding 3 points.\""],
    ["On Insights", "The big ring: \"Today\", \"83\", \"Your usual 74 to 82\", \"A little above its usual range\", then \"FloraScore blends the days among your last 3 that have a BM, or No BM, logged, and compares you with you. It isn't a medical score, and a lower number isn't a diagnosis.\" Then Trend: \"FloraScore averaged 80, in its usual range\"."],
    ["Its page", "\"FloraScore in detail\" (F11, members): the four parts as contributors, each against its own usual and opening its page; a day by day chart; and What moved it this week: \"Timing added 3 points\", \"How often didn't move\", \"Form took off 1 point\", \"Comfort added 1 point\"."]
  ],
  howNote: "Example values are the demo's, for Sarah with 12 weeks of logs. Every one is computed from the person's own logs.",
  states: [
    ["Learning, days 1 to 13", "No number. The ring counts \"Day 5\" \"of 14\", with \"Your FloraScore starts on day 14, once Florin knows your usual.\""],
    ["No score today", "Fewer than 2 of the last 3 days logged: \"Not yet\" in the ring and \"No FloraScore today: it needs a BM, or No BM, logged on 2 of your last 3 days.\" No week's change."],
    ["Sign for a clinician today", "The number stays, from what was logged, with \"Not read against your usual today\" and no usual bar."],
    ["Free", "The number, its usual range, its words and the week's change. What moved it is blurred with \"See what moved it\"; its page opens the paywall, \"See what moves your FloraScore\"."],
    ["Dark", "The same layout. Every colour comes from the App colour token's Dark value."],
    ["Easy view on", "A big number with its words, \"A little above its usual range, 74 to 82.\" (F17)."]
  ],
  rules: [
    "FloraScore is never Gold and never a grade. It says where today sits against the person's own usual range, and \"a lower number isn't a diagnosis\".",
    "Only BM and symptom logs count. Meals never do, and a day with nothing logged is never scored as zero.",
    "Every figure agrees: the week's change is the difference of the two rounded averages, and the parts' points add up to it."
  ],
  done: [
    "Today's number is the weighted parts of the days among the last 3 with a BM, or No BM, logged, mapped as above.",
    "With fewer than 2 of those 3 days logged, no number shows and the copy gives the rule.",
    "Before day 14 no number shows on any screen; the ring counts the days to 14.",
    "Adding, editing or removing a meal never changes FloraScore.",
    "The usual range is the 15th to 85th percentile of daily scores in the days that set the usual, and needs 7 scored days.",
    "The words match the distance from the usual range: within, 1 to 5 points out, 6 or more.",
    "This week's and last week's averages are rounded before the change is taken, and the four parts' points add up to it exactly.",
    "With a sign for a clinician today, the number stays with \"Not read against your usual today\" and no bar.",
    "On Free, what moved it is blurred and its page opens the paywall.",
    "FloraScore is never Gold, on any screen, in Light or Dark."
  ],
  notIn: [
    "Meals, or any food, in the score.",
    "A score from sensor or gas data, or against anyone else's numbers.",
    "A score for a day with nothing about BMs logged."
  ],
  open: [
    ["Approve the four parts and their weights, timing 30, how often 25, form 25, comfort 20, and the name \"FloraScore, from your logs\"?", "Will.", "first"],
    ["The big ring fills toward 100, which can read as a grade. Keep it, or draw the usual range as Today's strip does?", "Will, after the focus test."]
  ],
  refs: {
    proto: "Screens, Insights and FloraScore.",
    figma: ["Insights", "90-2", "FloraScore's ring, Trend and its page, in Light and Dark."],
    code: "refresh-data.js (L.dayParts, L.score, L.scoreUsual, L.scoreMoved), refresh-ui.js (RU.scoreRel), library/js/look-rings.js (the ring), refresh-detail.js (its page)."
  },
  brief: {
    line: "One number from 0 to 100, from timing, how often, form and comfort, read against the person's own usual range.",
    decided: "The big ring on Insights, Will's pick (Nov 5). The parts and weights, 30, 25, 25 and 20, wait for Will's approval."
  }
};

/* F5 Today (Home). The model for every PRD file in this folder: see README.md for the shape and the limits. */
module.exports = {
  id: "F5", name: "Today (Home)",
  priority: "P0", plan: "Free", status: "Decided", depends: "F1, F2, F6, F7, F9",
  why: [
    ["People open the app to log and to get around, as they do in the current app. Today keeps this week in view and any day one tap away.", "Will's pick, Compact, Nov 5."],
    ["FloraScore stays at the top, read against the person's own usual range, so the one number is always in view."],
    ["A quiet week shouldn't read as a list of things undone. Someone who goes once or twice a week sees dates, not five Add buttons.", "Will, Nov 12 and 19."]
  ],
  what: "Today opens on a short FloraScore strip, then this week as a row of seven days, then the day picked (today first) with its logs one line each. A due check-in is one row. Logging happens from the plus button in the tab bar; with a past day picked, plus offers to log for that day.",
  how: [
    ["Top", "A greeting by time of day with the first name, \"Good evening, Sarah\". The avatar opens Profile."],
    ["FloraScore strip", "Today's FloraScore as a button to its page. The week's change in one sentence, \"This week's average is 3 above last week's.\" A thin bar of the usual range with today's dot, labelled \"Your usual 74 to 82\". An Insights button. While another day is picked, the label reads \"FloraScore · Today\"."],
    ["This week", "Monday to Sunday. The header: an arrow a week back, the month (\"Oct 2026\", opens History on that day), the legend's info button, \"Today\" when on another week, and an arrow a week on. The arrows stop at the first week and this week. A swipe steps a week."],
    ["Day marks", [
      ["Plum ring", "within the person's usual (Ray on dark)."],
      ["Gold, filled", "outside the usual."],
      ["Ink 3 ring", "not counted, or logged before day 14."],
      ["Teal ring", "a log noted for a clinician."],
      ["Date alone", "nothing logged. No ring, nothing under it."],
      ["Teal square under the day", "symptoms logged. Days still to come are faded and can't be tapped."]
    ]],
    ["Check-in row", "Only when due: \"Weekly check-in\", \"Due tonight · about a minute\", Start and Skip."],
    ["The day picked", "Today by default. Its name, one line on how it sat against the usual (\"Within your usual timing, BM count and forms.\"), its count, and its logs one line each: time, mark, word and details. A log opens to edit."],
    ["Logging", "Plus opens on today, so a BM that just happened is never filed on the wrong day. With a past day picked, its last row reads \"Log for Friday, Oct 9\" in place of \"Log for an earlier day\" (F2). Today with nothing logged shows the BM tiles and, from 5 PM, \"No BM today\". A past day with nothing logged offers \"No BM on Friday, Oct 9?\" in one tap, with Undo."],
    ["Fine print", "\"Florin Health shows patterns in your own data. It doesn't diagnose, treat or prevent any condition. If a symptom is new for you or keeps showing up, talk to a clinician.\""]
  ],
  howNote: "Example values are the demo's, for Sarah with 12 weeks of logs. Every one is computed from the person's own logs.",
  states: [
    ["Learning, days 1 to 13", "The strip shows \"Day 5 of 14\" with 14 steps. Logged days show as Logged (Ink 3), not read. The legend starts open."],
    ["No score today", "\"No score\", then \"It needs a BM, or No BM, logged on 2 of your last 3 days.\" No bar and no week's change."],
    ["Sign for a clinician", "A Teal note under the strip opens When to see a clinician. The number stays, with \"Not read against your usual today\" and no bar. Today's mark is Teal."],
    ["Free", "The score opens the paywall. Days before the last 7 show only as logged, with \"Every day against your usual, with Florin membership\"."],
    ["Dark", "The same layout. Every colour comes from the App colour token's Dark value."],
    ["Easy view on", "Easy has its own Today (F17)."]
  ],
  rules: [
    "A flagged today is read against nothing: no shift, no within, no count.",
    "Gold means a shift and only a shift.",
    "Tap targets are at least 44 by 44. The days are tabs: arrow keys move, Enter picks, and a screen reader hears each day's reading."
  ],
  done: [
    "Today opens with today picked, and the Today tab always comes back to today.",
    "The week runs Monday to Sunday; the arrows stop at the first week and this week; a swipe steps one week.",
    "Each day's mark matches its reading in the table above. A day with nothing logged shows its date only.",
    "Tapping a day shows it below without a sheet; focus stays on it, and a screen reader hears its reading.",
    "With a past day picked, plus still opens on today and offers \"Log for <that day>\"; a log saved there shows under that day.",
    "\"No BM on <day>?\" logs No BM in one tap, the day's mark updates, and Undo removes it.",
    "With no score, the strip shows \"No score\" and the rule, and never a week's change.",
    "With a sign for a clinician today, the Teal note shows and the bar is hidden.",
    "On Free, the score opens the paywall and days before the last 7 show only as logged.",
    "Light and Dark share one layout, and every colour is an App colour token."
  ],
  notIn: [
    "Score first and Day first layouts. They stay as alternatives on Figma's Reference page.",
    "A sentence on what stood out today (Score first's).",
    "Streaks. Florin doesn't reward logging, and a broken streak reads as a failure."
  ],
  open: [
    ["Is a Gold ring, with the day's line a tap away, enough without a sentence on what stood out?", "Will, after the focus test."]
  ],
  refs: {
    proto: "Screens, Home: Compact.",
    figma: ["Home", "82-2", "nine states, each in Light and Dark."],
    code: "refresh-variants.js (Compact) and data viz.md, section 3."
  },
  brief: {
    line: "This week as a row of days under a short FloraScore strip; tap a day to see its logs.",
    decided: "Compact, Will's pick (Nov 5). No Add on blank days (Nov 12), no Add pill on the day picked (Nov 19)."
  }
};

/* F8 History. Shape and limits: README.md; the model is F5.js. Written for Will's pick, Calendar (decision 4). */
module.exports = {
  id: "F8", name: "History",
  priority: "P1", plan: "Free", status: "Decided", depends: "F1, F2, F3, F4, F6, F14",
  why: [
    ["One screen a month replaces a long scroll, so gaps and days outside the usual show at a glance.", "Will's pick, Calendar, Nov 7. Decision 4."],
    ["People come here to find a day, fill in one they missed, or bring dates to a clinician without remembering them."],
    ["A day has one mark everywhere, so the month reads the way Today's week does."]
  ],
  what: "History is a month of day marks, Monday first, with the day picked shown under it as the list would show it: its reading, its logs and a way to add to it. Arrows step through the months from the first log to this one, and filters show one kind of log. A member can make a report for a clinician from the top.",
  how: [
    ["Top", "\"History\" and \"379 entries since Jul 13\". A report row, \"Make a report for your clinician\", \"Your logs, so you don't have to remember dates\" (F14). Filters: All, BMs, Symptoms, Meals and Notes; a filter fades the days without that kind of log."],
    ["Month", "An arrow back, \"October 2026\" and an arrow on; the arrows stop at the first log's month and this month. One line sums it: \"October so far: 7 days within your usual, 3 outside your usual, 1 with nothing logged.\" Weekday initials, Monday first."],
    ["Day marks", [
      ["Plum, filled", "within the person's usual, the date in Cream (Ray on dark)."],
      ["Gold, filled", "outside the usual, the date in Forest, with a Shift Ink edge in Light."],
      ["Ink 3, filled", "not counted, logged before day 14, or before the last 7 days on Free."],
      ["Teal ring with the info glyph", "a log noted for a clinician."],
      ["Date alone in Ink 3", "nothing logged. Never a hatch, a strike-through or a zero."],
      ["Teal square", "symptoms logged. Today has an Ink ring and the word Today."]
    ]],
    ["The day picked", "Today, or the month's last day. Drawn as the list draws a day: its mark, its name (\"Yesterday\", \"Thursday, Oct 8\"), one line (\"Within your usual timing, BM count and forms.\"), \"4 entries\" and its logs; a log opens to edit. Then \"Add to today\" or \"Add to this day\". A gap: \"Nothing logged this day.\""],
    ["Keys and screen reader", "Each day is a tab. Left and Right move a day, Up and Down a week, Home and End to the week's ends, Page Up and Page Down a month; Enter or Space picks. A day is heard in full: \"Wednesday, October 7: outside your usual, first BM later than usual, 1 BM, mild bloating, 2 meals\"."],
    ["Next step", "The latest day of the past week with nothing logged: \"Thursday, Oct 8 has nothing logged. If you remember it, add it now.\" with \"Add to Thursday\". With none: \"Nothing to catch up on this past week. Keep logging as you go.\""],
    ["From Today", "The month on Today's week, \"Oct 2026\", opens History on that day (F5). The History tab opens on this month with today picked."],
    ["Fine print", "\"Florin Health shows patterns in your own data. It doesn't diagnose, treat or prevent any condition. If a symptom is new for you or keeps showing up, talk to a clinician.\""]
  ],
  howNote: "Example values are the demo's, for Sarah with 12 weeks of logs, in October. Every one is computed from the person's own logs.",
  states: [
    ["New, nothing logged", "\"Started today. Nothing logged yet.\" The month reads \"Nothing logged yet. Each day you log gets its mark here.\" Next step: \"Log something\"."],
    ["Learning, days 1 to 13", "Logged days are Ink 3, not read: \"October so far: 3 days logged, 1 with nothing logged. Days show as logged until Florin knows your usual, on day 14.\" The day picked has no line."],
    ["Sign for a clinician", "That day is a Teal ring with the info glyph, and a screen reader hears what was noted, \"blood noted for a clinician\"."],
    ["Free", "Days before the last 7 are Ink 3: \"On Free, days are read against your usual for the last 7 days.\" with \"Every day against your usual, with Florin membership\". The report row reads \"With Florin membership\" with a lock and opens the paywall."],
    ["Dark", "The same layout. Within is Ray, and every colour comes from the App colour token's Dark value."],
    ["Easy view on", "The calendar stays, with larger marks (F17)."]
  ],
  rules: [
    "A day is drawn one way everywhere: the marks are Today's and Insights' (data viz.md, section 1).",
    "A day with nothing logged is never a zero, a hatch or a strike-through, and is in no count.",
    "Days before the first log and after today show their date only, can't be picked and are never named. Only one day is in the tab order."
  ],
  done: [
    "History opens on this month with today picked, and the month line's counts match the marks drawn.",
    "The arrows stop at the first log's month and this month, and say so to a screen reader.",
    "Each mark matches the day's reading on Today and Insights; a day with nothing logged shows its date only.",
    "Tapping a day shows it under the calendar without a sheet; focus stays on the day and a screen reader hears its reading.",
    "The keys move only between the first log and today; Enter or Space picks.",
    "A filter fades days without that kind of log; a day picked without it says \"No meals logged this day. All shows everything.\"",
    "\"Add to this day\" logs to that day, and the new log shows under it after saving.",
    "On Free, days before the last 7 are Ink 3 with the membership line, and the report row opens the paywall.",
    "The legend lists only the marks on show.",
    "Light and Dark share one layout, and every colour is an App colour token."
  ],
  notIn: [
    "History: List, every day newest first. It stays as an alternative in the prototype.",
    "An Add button on each blank day. A blank day shows its date; picked, it offers \"Add to this day\".",
    "The clinician report itself. The row is here; the report is F14's."
  ],
  open: [
    ["Keep a switch on History so a person can pick the list or the calendar?", "Will."],
    ["A past day with a sign is a Teal ring here, but under the calendar it still reads \"Within your usual\". Should every surface mark it, and should it leave the counts?", "Will.", "first"]
  ],
  refs: {
    proto: "Screens, History: Calendar.",
    figma: ["History", "83-2", "five states, each in Light and Dark."],
    code: "refresh-variants.js (the calendar), refresh-ui.js (RU.historyDay, RU.dayMark, RU.heldOnFree) and data viz.md, section 1."
  },
  brief: {
    line: "A month of day marks; tap a day to see its logs under the calendar.",
    decided: "Calendar, Will's pick (Nov 7), as we recommended. Decision 4."
  }
};

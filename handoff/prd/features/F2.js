/* F2 No BM, and earlier days. Shape and limits: README.md; model: F5.js. */
module.exports = {
  id: "F2", name: "No BM, and earlier days",
  priority: "P0", plan: "Free", status: "Decided", depends: "F1, F5, F7",
  why: [
    ["An empty day is unknown: no BM, or nothing logged. A No BM log tells them apart, so the day isn't read as a gap."],
    ["FloraScore needs a BM, or No BM, logged on 2 of the last 3 days. For someone who goes once or twice a week, most days are No BM days.", "Will, Nov 12."],
    ["People log late. Plus reaches back a week, so a missed day is filled in the way today is."]
  ],
  what: "No BM is a log of its own, one tap with Undo: on today from 5 PM, and on a past day at any hour. A BM logged later that day replaces it. Plus also logs for an earlier day: pick the day, then log as you would today.",
  how: [
    ["No BM today", "From 5 PM, with no BM or No BM logged today: plus shows \"Log no BM today\", and Today shows \"No BM today\" under the tiles, or \"No BM today?\" with \"Log it, so the day doesn't read as a gap\" when something else is logged. One tap logs it at the time tapped."],
    ["The message", "\"Logged: no BM today. The day won't read as a gap.\" with Undo. For a past day: \"Logged: no BM on Thursday, Oct 8. It won't read as a gap.\" (\"yesterday\" for yesterday)."],
    ["The No BM log", "A row, \"No BM today\" (\"No BM that day\" on a past day), \"Logged, so the day doesn't read as a gap\". Tapped, a sheet: \"Logged at 7:40 PM, so today reads as a day without one, not a day you didn't log. Logging a BM later replaces it.\", with \"Log a BM instead\" and \"Take it back\"."],
    ["A BM after No BM", "Saving a BM on that day removes the No BM log, and the BM's message adds \"It replaces No BM today.\" A day holds BMs or one No BM, never both."],
    ["A blank past day on Today", "Picked in the week row, a past day with nothing logged says \"Nothing logged this day.\" and offers \"No BM on Thursday, Oct 8?\" in one tap, logged at 9 PM (F5)."],
    ["Log for an earlier day", "Plus ends with \"Log for an earlier day\", which opens \"Which day?\": \"Pick the day, then log the way you would today. A day with nothing logged stays a gap until you add to it.\" Then the last 7 days, each with its count, or \"Nothing logged\" and a \"Gap\" chip. With a past day picked on Today, plus offers that day instead: \"Log for Thursday, Oct 8\". History offers the same on any gap (F8)."],
    ["Plus for that day", "\"Add to Thursday, Oct 8\", then \"Catching up. Everything here is logged for Thursday, Oct 8.\" Tiles open the form, never a one-tap save; \"Log no BM that day\" shows at any hour while the day has no BM; no check-in row; \"Back to today\" at the foot."],
    ["Times on an earlier day", "A BM starts at the middle of the person's usual window (8 AM before day 14), a symptom at noon, a meal at its usual time, the day's meals at 8:30 PM, No BM at 9 PM. Each form's When row reaches a week back."]
  ],
  howNote: "Example values are the demo's, for Sarah with 12 weeks of logs at 7:40 PM on Sunday, Oct 11.",
  states: [
    ["Day 1", "Log for an earlier day is hidden. Which day? says \"You started today, so there's no earlier day to add to yet. From tomorrow, the last week shows here.\""],
    ["Before 5 PM", "Today offers no No BM. A past day offers it at any hour."],
    ["Learning, days 1 to 13", "A No BM day counts as logged and its mark reads Logged (Ink 3), not read against a usual."],
    ["Free", "The same as Member. Logging is free."],
    ["Dark", "The same layout. Every colour comes from the App colour token's Dark value."],
    ["Easy view on", "Big buttons: \"No BM today\" with \"So the day doesn't read as a gap\", and \"Add to an earlier day\" with \"Up to a week back\" (F17)."]
  ],
  rules: [
    "No BM is a day logged with zero BMs and counts toward FloraScore and Insights. A day with nothing logged stays a gap, never a zero.",
    "One day holds BMs or one No BM, never both.",
    "Plus opens on today. An earlier day is always the person's choice, so a BM that just happened is never filed on the wrong day."
  ],
  done: [
    "Before 5 PM, today offers no No BM; from 5 PM, with no BM or No BM today, plus and Today offer it.",
    "No BM logs in one tap, shows as a row and changes the day's mark; Undo removes it.",
    "Saving a BM on a No BM day removes the No BM log, and the message says \"It replaces No BM today.\"",
    "Take it back removes the No BM log; Log a BM instead opens Log a BM for that day.",
    "On Today, a past day with nothing logged offers \"No BM on <day>?\" and logs it at 9 PM, with Undo.",
    "Which day? lists the last 7 days, newest first, each with its count, and marks a day with nothing logged as Gap.",
    "Plus for an earlier day says Catching up, saves every log to that day, never saves a BM in one tap, and offers Log no BM that day at any hour while that day has no BM.",
    "On day 1, Log for an earlier day is hidden.",
    "A No BM log counts toward FloraScore's rule: from day 14, once a BM, or No BM, is logged on 2 of the last 3 days, the score shows."
  ],
  notIn: [
    "No BM today before 5 PM. It's an end-of-day fact, and a BM may still come.",
    "What a No BM log did to FloraScore in points. Pricing an honest log reads as a cost for logging.",
    "More than a week back from plus. History reaches older gaps."
  ],
  open: [
    ["For someone who goes once or twice a week, should onboarding ask how often they usually go, and offer a nightly No BM reminder?", "Will."]
  ],
  refs: {
    proto: "Screens, Log for an earlier day; Home: Compact (pick a past day with nothing logged).",
    figma: ["Logging", "89-2", "No BM offered and its sheet, Which day? and plus for an earlier day, each in Light and Dark."],
    code: "refresh-ui.js (RU.plus, RU.earlier, RU.nobmSheet), refresh-app.js (nobm, plus-earlier, plus-day), refresh-variants.js (vr-cp-nobm), refresh-data.js (L.add, L.LATE)."
  },
  brief: {
    line: "No BM in one tap, for today from 5 PM or any past day, and plus reaches back a week.",
    decided: "No BM today since the first pass (Oct 13); No BM on a blank past day, Will (Nov 12)."
  }
};

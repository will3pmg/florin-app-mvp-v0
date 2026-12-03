/* F6 Your usual. Shape and limits: README.md; the model is F5.js. No screen of its own: every reading in the app uses it. */
module.exports = {
  id: "F6", name: "Your usual",
  priority: "P0", plan: "Free", status: "Decided", depends: "F1, F2, F3",
  why: [
    ["Florin never compares a person with anyone else. A first BM at 9 AM or two a day can be one person's usual, so every reading is against their own logs."],
    ["With no sensor, the logs are all Florin has. The usual turns them into three things a person recognises: a window, a count a day and a run of forms."],
    ["A day outside the usual should come with whether days like it come about as often as before, so one odd day doesn't read as a change.", "Will, Nov 8."]
  ],
  what: "From day 14, Florin knows each person's usual from their own logs: a window for their first BM, a count a day and a run of forms. Every day is then read as within the usual, outside it, or not counted. It has no screen of its own: it is the day marks on Today and History, the usual on every Insights card, FloraScore's parts and Ask Florin's answers.",
  how: [
    ["When it's learned", "Days 1 to 13 are logged, not read: \"Days show as logged until Florin knows your usual, on day 14.\" Once set, the usual is fixed, so logging or editing a recent day never moves it. The demo's usual comes from days 28 to 83 of its logs."],
    ["Usual window", "The time of each day's first BM, 10th to 75th percentile, the start rounded down and the end up to the quarter hour: \"Your usual window 7:15 to 8:45 AM\". A first BM is in the window at the minute shown."],
    ["Usual count", "BMs a day over the days with a BM, or No BM, logged: 10th to 90th percentile, rounded, the low end at least 1 and the high end at least 2: \"1 to 2 a day\". No BM is a count of zero, so it is always outside."],
    ["Usual forms", "The narrowest run of neighbouring form words that holds 8 in 10 of the BMs, the run with more BMs on a tie: \"Formed to Loose, in the weeks that set your usual\". A form word that spans both sides (today's five words) counts neither way."],
    ["A day's reading", [
      ["Within your usual", "all three: a first BM in the window, a usual count and the usual forms."],
      ["Outside your usual", "any one of them outside."],
      ["Not counted", "only symptoms or meals logged, or a form word that could be either."],
      ["Nothing logged", "a gap, never a zero, and in no count."],
      ["Noted for a clinician", "today, with a sign in its logs: read against nothing (F14)."]
    ]],
    ["Why a day sat outside", "One line a day, its reasons in the order count, form, timing: \"No BM, fewer than your usual 1 to 2 a day.\", \"One BM was Firm, firmer than your usual forms.\", \"Your first BM came later than usual, at 8:55 AM.\" A day within: \"Within your usual timing, BM count and forms.\""],
    ["Outside over a stretch", "\"7 of 28 mornings were outside your window: 5 later, 2 earlier. Mornings like these came about as often as usual.\" The share is compared with the person's own share in the days that set the usual. Only past one and a half binomial spreads does it say \"came more often than usual\" or \"came less often than usual\"."],
    ["Symptoms' usual", "The share of days logged with any symptom in the days that set the usual, said in words: \"Your usual: about 1 day in 3.\" A stretch's symptom days are compared with it the same way."]
  ],
  howNote: "Example values are the demo's, for Sarah with 12 weeks of logs. Every one is computed from the person's own logs.",
  states: [
    ["Learning, days 1 to 13", "No usual yet. Logged days show as Logged in Ink 3, nothing is read and nothing is outside. Insights: \"Counts only for now. From day 14, each card shows your usual, and how each day sits next to it.\""],
    ["Only symptoms or meals", "The day isn't counted, and says so: \"Today isn't counted yet: nothing about BMs is logged.\""],
    ["Sign for a clinician today", "Today is in no count: \"Today has a log noted for a clinician, so it isn't read against your usual.\" FloraScore keeps its reading (F7)."],
    ["Free", "Days are read against the usual for the last 7 days. Earlier days show only as logged, with \"Every day against your usual, with Florin membership\"."],
    ["Dark", "The usual is Ray in place of Plum. Every colour comes from the App colour token's Dark value."],
    ["Easy view on", "The same usual and the same readings, drawn larger (F17)."]
  ],
  rules: [
    "A reading says where a day sits against the person's own usual, never whether it is good or bad, and never against anyone else. App copy never names a statistic.",
    "The usual, and each share it is compared with, is fixed once set: no new or edited log moves it.",
    "One count: Today, History, Insights, FloraScore and Ask Florin read a day through the same facts, so they always agree."
  ],
  done: [
    "Before day 14 no day is read against a usual, and nothing says outside.",
    "The window is the 10th to 75th percentile of first BM times, the start rounded down and the end up to the quarter hour.",
    "The count is the 10th to 90th percentile of BMs a day, rounded, at least 1 at the low end and 2 at the high end; a No BM day is always outside.",
    "The forms are the narrowest run of neighbouring words holding at least 8 in 10 BMs.",
    "A day is within only with all three; a day with only symptoms or meals is not counted; a day with nothing logged is in no count.",
    "Each day's line names its reasons in the order count, form, timing, and agrees with its mark.",
    "Logging or editing a day after the usual is set changes no window, count, forms or share.",
    "The note says \"came more often than usual\" or \"came less often than usual\" only past one and a half binomial spreads of the person's own share; otherwise \"came about as often as usual\".",
    "A flagged today is in no count on any screen, and the screen says why.",
    "The same day reads the same on Today, History, Insights and Ask Florin."
  ],
  notIn: [
    "Ranges from other people. Every usual is the person's own.",
    "Meals in the usual. Meals are logged now and then and never set or move it.",
    "A usual from sensor or gas data. Today's app has no sensor."
  ],
  open: [
    ["Which days set the usual on day 14, and should it be learned again later, on a rolling window or when the person asks?", "Will.", "first"],
    ["Should a person see and adjust their own window, count and forms, say after a change of routine?", "Will."]
  ],
  refs: {
    proto: "Screens, Timing, How often and Your days, the detail.",
    figma: ["Insights", "90-2", "the usual on every card and detail page, in Light and Dark."],
    code: "data-app.js (the window and count), refresh-data.js (L.build's usual, L.facts, L.windowOut, L.countOut, L.shareCmp), refresh-ui.js (L.tally, L.dayWhy, L.outLine)."
  },
  brief: {
    line: "Each person's own window, BM count and forms, learned from their logs; from day 14 every day is read against it.",
    decided: "Settled: every reading against the person's own usual. Notes of what fell outside the window and count, Will (Nov 8)."
  }
};

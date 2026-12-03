/* F9 Weekly check-in. Shape and limits: README.md; the model is F5.js. Written for Will's pick, On, free on both plans (decision 5). */
module.exports = {
  id: "F9", name: "Weekly check-in",
  priority: "P1", plan: "Free", status: "Decided", depends: "F5, F10, F15, F16",
  why: [
    ["Today the weekly report is forced through symptom tracking, and again through Insights. The check-in stands on its own and never blocks either.", "Will, Oct 12: \"Decouple it.\""],
    ["It's the one place Florin asks how the week felt, not just what happened, and the app's one weekly reason to come back.", "Will's pick, On, free on both plans, Nov 7. Decision 5."],
    ["Our own four questions in plain words, each answer read against the person's own first weeks: no score and no severity labels."]
  ],
  what: "Once a week, on the day and time the person picks, Florin asks four one-tap questions about the last 7 days, in about a minute. Each answer is shown next to the person's first three check-ins, as about the same or moved and which way. It is free on both plans, can be skipped, and never blocks logging or Insights.",
  how: [
    ["The questions", [
      ["\"How much belly pain did you have this week?\"", "None, A little, Some, A lot."],
      ["\"On how many days did your gut get in the way of your plans?\"", "None, 1 or 2 days, 3 or 4 days, 5 or more days."],
      ["\"How much bloating did you have this week?\"", "None, A little, Some, A lot."],
      ["\"How settled did your bowel habits feel this week?\"", "Settled, Mostly settled, Up and down, Unsettled."]
    ]],
    ["Answering", "Full screen: \"Weekly check-in\", the week (\"Oct 5 to 11\") and \"Later\", which keeps the answers. One question at a time, \"1 of 4\", with \"Think about the last 7 days, Oct 5 to 11.\" A tap answers and moves on; Back after the first question."],
    ["Anything else", "A last, optional step: \"Anything else to note about this week?\" Tags (Travel, Stress, Short nights, Eating out, Feeling unwell, and Period for someone who tracks periods) and a note, then \"Finish\"."],
    ["The result", "\"This week, next to your first weeks\". Each answer with a chip, \"About the same\" in Plum or which way it moved in Gold (\"Less than at first\", \"More days than at first\"), over a trend of every week with the first three as a band. Then \"Your logs this week\": \"4 of 6 days within your usual\"."],
    ["Compared with", "The first three answered check-ins set each answer's range; inside it is about the same, outside it has moved. \"Compared only with your first three check-ins, Jul 13 to Aug 2.\" \"No score and no severity labels.\" The result ends with when to talk to a clinician."],
    ["On Today and plus", "When it's due, one row on Today: \"Weekly check-in\", \"Due tonight · about a minute\", Start and Skip. Half done: \"2 of 4 answered · pick up where you left off\". Skip: \"Skipped for this week. It's still in the plus menu if you change your mind.\" with Undo. Plus has it every week, with a dot when due."],
    ["When it's due", "Sunday evening to start. \"When should it be due?\": a day, Sun to Sat, and Morning or Evening, also set in Profile (F16) and onboarding (F15). \"One reminder when it's due. Skipping is fine; it never blocks logging or Insights.\" A change starts next week: \"Saved. From next week it's due Sunday evenings.\""],
    ["On Insights", "The Check-in card: \"4 of 4 like your first weeks\" with each answer's chip, opening the check-in trend (F11) for members. A skipped week is a gap."]
  ],
  howNote: "Example values are the demo's, for Sarah with 12 weeks of logs and 11 check-ins. Every one is computed from the person's own answers and logs.",
  states: [
    ["First three check-ins", "\"Your first check-in is saved\": \"This is your starting point. After three check-ins, each week is compared with these first ones. No score and no severity labels, only you next to you.\" No chips."],
    ["Done or skipped", "No row on Today, or \"Check-in saved\" once done. Plus reads \"Saved for Oct 5 to 11 · see how it compares\" or \"Skipped this week · you can still do it\"."],
    ["Learning, days 1 to 13", "The check-in works the same. \"Your logs this week\" shows once Florin knows the usual (F6)."],
    ["Free", "The same check-in and result. The trend page on Insights opens the paywall."],
    ["Dark", "The same layout. Every colour comes from the App colour token's Dark value."],
    ["Easy view on", "\"Weekly check-in. Due tonight.\" on Easy's Today, the same questions drawn larger (F17)."]
  ],
  rules: [
    "No score, no total and no severity labels: each answer is only about the same as the first weeks, or moved and which way.",
    "It never blocks logging or Insights, and Skip is one tap with Undo.",
    "Our own questions and answer words only: no licensed questionnaire, named, adapted or scored."
  ],
  done: [
    "It is due on the day and time set, Sunday evening by default, and covers the 7 days up to that day.",
    "A tap on an answer moves to the next question; Later keeps the answers, and Today then shows how many are answered.",
    "The last step is optional, and Finish saves without it.",
    "Until three check-ins are answered, the result is a starting point with no chips.",
    "From the fourth, each chip says \"About the same\" inside the first weeks' range, in Plum, and which way it moved outside it, in Gold.",
    "Skip takes the row off Today for that week, Undo brings it back, and plus still offers the check-in.",
    "A new day or time takes effect from next week, and the toast says so.",
    "A skipped week is a gap in the trend, never an answer.",
    "The result ends with the line on when to talk to a clinician.",
    "Light and Dark share one layout, and every colour is an App colour token."
  ],
  notIn: [
    "A score, a total or severity labels.",
    "A licensed questionnaire. The questions are our own.",
    "Closing an ignored check-in after Tuesday evening as a gap. Proposed, not built: it waits for Will's OK."
  ],
  open: [
    ["Should a person be able to turn it off themselves, in Profile?", "Will."],
    ["Is the first check-in due on the first Sunday evening, even on the day someone joins, or after their first full week?", "Will."]
  ],
  refs: {
    proto: "Screens, Weekly check-in: On Today, First question, Last question, Saved and When it's due.",
    figma: ["Check-in", "83-2533", "ten screens, each in Light and Dark."],
    code: "refresh-data.js (L.CHECKIN, L.CHECKIN_TAGS, L.baseline, L.compare), refresh-ui.js (RU.ck, RU.ckTrend, RU.ckDay), refresh-app.js (its acts)."
  },
  brief: {
    line: "Four one-tap questions once a week, about a minute, each answer next to the person's first weeks.",
    decided: "On, free on both plans, Will's pick (Nov 7), as we recommended. Decision 5."
  }
};

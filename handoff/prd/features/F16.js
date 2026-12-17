/* F16 Profile and settings. Shape and limits: README.md; F5.js is the model. Source: refresh-profile.js (profileHTML and the pf-* sheets). */
module.exports = {
  id: "F16", name: "Profile and settings",
  priority: "P1", plan: "Free", status: "Proposed", depends: "F6, F7, F9, F15, F17, F18",
  why: [
    ["People own their data: they can see what Florin has learned, change any answer, export their logs, or delete them and leave cleanly.", "Will, Oct 27: \"build out the profile and onboarding workflow\"."],
    ["The current app's profile has a red Delete Profile, a Demo Settings card and an Update Health Survey button. The refresh keeps what works, in Florin's voice and colours.", "Shipping app, Oct 27."],
    ["A few choices are the person's own: how they log a BM, the meal sheet, larger text and the theme."]
  ],
  what: "Profile opens from the avatar on Today. It shows the person's usual as Florin has learned it, their set-up answers, reminders, how they log, display, connected apps, membership, their data and help. Every row says what it holds, and every change is a tap and a Save.",
  how: [
    ["Top", "The initial, the first name and \"Logging since July 13\". Then Your usual: first BM window (\"7:15 AM to 8:45 AM\"), how often (\"1 to 2 BMs a day\"), usual forms (\"Formed to Loose\") and the FloraScore range (\"74 to 82\"), each \"Set from your logs, Aug 10 to Oct 4\"."],
    ["About you", "The set-up answers (First name, What brings you, Your gut history, What you'd like Florin to do, Periods). Signs: any sign the person has said a clinician looked at, each with \"Start prompting again\" (F14). Each row reopens its step with Save, \"Clear my answer\" and Cancel. Then: \"The rest is asked later, where it's used: what you eat when you log a meal, foods to watch with a food check, medicines with a clinician report.\""],
    ["Reminders", "BM reminder (\"Every day at 8:00 AM\") opens a sheet: \"One reminder a day to log a BM. A day you've already logged gets no reminder.\" Morning, midday or evening, No reminder, or a time picked, then Save. With the check-in on, Weekly check-in (\"Due Sunday evenings\") opens the check-in's day sheet (F9). Evening symptom check (\"Off\" or \"Every day at 8:00 PM\") opens the same kind of sheet (F3)."],
    ["Logging and Display", "The consistency words, with How to pick. Logging a BM: Quick tiles or Full form. BM details: Basic (folded, the default), Detailed (always open) or Choose your own (a switch for each detail); the flag row always shows (F1). Meal sheet: Quick or One meal at a time. \"Larger text and simpler screens\" opens Easy view (F17). Theme: Light or Dark. Each change applies at once."],
    ["Connected apps and Help", "Apple Health connects (proposed Dec 17): read only, each kind its own switch. Weight, used only to notice weight loss the person didn't mean (F14), never charted. Cycle, shown as context on Symptoms and in Ask. Workouts, shown as context, never scored. The sheet: \"Florin reads these. It never writes to Apple Health.\" Oura and A cycle app stay \"Not connected\". Help: Email and sign-in, Help and feedback, Terms of use, Privacy, About Florin, and Sign out, which asks first."],
    ["Membership", "A member sees \"Florin membership\", what it adds and an Active chip. Free shows \"Free plan\" with what it keeps, and opens the paywall (F18)."],
    ["Your data", "Make a report for your clinician (F14; locked on Free). \"Export your logs\" with its count (\"379 entries and 11 check-ins since Jul 13\"). \"Share anonymized logs for research\", off unless turned on. \"Delete my logs\" and \"Delete my account\", each \"Asks first.\""],
    ["Delete sheets", "\"Delete your logs?\" names what goes, by kind and count, says Florin starts learning the usual again, and that the answers stay: \"Delete my logs\" or \"Keep my logs\". \"Delete your account?\" adds the answers and sign-in: \"Delete my account\" or \"Keep my account\". Both say \"It can't be undone.\""]
  ],
  howNote: "Example values are the demo's, for Sarah with 12 weeks of logs. Every figure is computed from the person's own logs.",
  states: [
    ["Learning, days 1 to 13", "The top reads \"Day 1 of 14\". Your usual shows \"Learning your usual · day 1 of 14\" and when each row arrives: \"Day 14\", and for the FloraScore range \"After day 14\"."],
    ["Nothing logged", "Export reads \"Nothing logged yet\". Delete my logs opens \"Nothing to delete yet\" with OK."],
    ["Check-in off", "No Weekly check-in row, and the free plan's line leaves the check-in out."],
    ["Free", "Membership shows \"Free plan\" and opens the paywall. The clinician report row carries a lock."],
    ["Dark", "The same layout. Every colour comes from the App colour token's Dark value."],
    ["Easy view on", "Profile is drawn larger, and the Larger text row starts \"On.\""]
  ],
  rules: [
    "Delete always asks first, says what goes, and is never red. Keep is the focused button.",
    "Every figure on the page (the usual, the range, the counts) is computed from the logs.",
    "Research sharing stays off unless the person turns it on. Their name and email never go with shared logs."
  ],
  done: [
    "The avatar on Today opens Profile, and Back returns to Today.",
    "Your usual shows the same window, count, forms and range Insights shows for the same person, with the dates they were set from.",
    "Before day 14, Your usual shows the learning bar and when each row arrives, never a number.",
    "An About you row opens its step. Save returns to Profile with the new answer on that row and \"Saved to your profile.\"; Clear my answer leaves \"Skipped\".",
    "The BM reminder saves a preset, a time of the person's own or No reminder, and its row reads \"Every day at <time>\" or \"Off\".",
    "Weekly check-in shows only while the check-in is on, and saving its day updates the row.",
    "Logging a BM, Meal sheet and Theme apply at once, and the same choice elsewhere in the app follows.",
    "Export's count adds up every entry and check-in the person has logged.",
    "Delete my logs, confirmed, empties the logs and starts day 1 of 14 again; the answers in Profile stay.",
    "Delete my account, confirmed, removes the account, its logs and answers, and signs the person out."
  ],
  notIn: [
    "Connecting Oura or a cycle app; they show as \"Not connected\". Apple Health writing back, and any score from what it brings in.",
    "The export file's format. The row counts what it would hold; the prototype makes no file.",
    "The current app's Demo Settings card and Update Health Survey button."
  ],
  open: [
    ["Should a person pick how they log (Logging, here), or should Florin pick one way for everyone?", "Will."],
    ["Deleting the account may not cancel a store membership: should the delete sheet say so for a member?", "Will."]
  ],
  refs: {
    proto: "Screens, Profile and Profile on day 1.",
    figma: ["Profile and Easy view", "89-11479", "Profile, its four sheets (reminder, info, delete logs, delete account) and a reopened answer, each in Light and Dark."],
    code: "refresh-profile.js (profileHTML, and the pf-rem, pf-info and pf-del sheets)."
  },
  brief: {
    line: "One page from the Today avatar: the person's usual, their answers, reminders, settings and their data.",
    decided: "Proposed; Will asked for it on Oct 27. The Easy view page in it is in for v1 (Will, Nov 7)."
  }
};

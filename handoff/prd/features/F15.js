/* F15 Onboarding. Shape and limits: README.md; F5.js is the model. Source: refresh-profile.js (FLOWS.short, STEPS). */
module.exports = {
  id: "F15", name: "Onboarding",
  priority: "P0", plan: "Free", status: "Decided", depends: "F9, F14, F16, F17",
  why: [
    ["People should be logging within two minutes. Short asks only what changes the app on day 1; the rest is asked later, where it's used.", "Will's pick, Short, Nov 7. Decision 9."],
    ["The current app asks 14 questions before anyone logs, and some of its words break Florin's rules. The refresh asks in Florin's own words.", "Shipping survey, Oct 27."],
    ["Set-up is where a person first hears what Florin is and isn't, and that some signs go to primary care first."]
  ],
  what: "Eight short steps, under two minutes: welcome, first name, what brings you, what Florin should do, periods, reminders, what Florin is and isn't, and ready. Every step can be skipped, and every answer shows in Profile. Finishing lands on Today, day 1 of 14.",
  how: [
    ["The flow", "A header, \"Getting started\" and \"Step 1 of 8\", over an 8-part progress bar. Skip on every step but Ready. Continue waits for an answer, with a hint under it (\"Pick one, or skip this step\"). Back goes one step back with answers kept."],
    ["1 Welcome", "\"Gut days blur together. Florin keeps the record.\" Three points: \"8 short steps, under two minutes\", \"Change any answer later\" and \"Your logs are yours\". The \"Larger text and simpler screens\" switch (F17). \"Get started\"."],
    ["2 First name", "\"What should Florin call you?\" Prefilled from sign-up. Skipped or cleared, Florin uses the name the person signed up with. It sets Today's greeting and the avatar."],
    ["3 and 4 What brings you, goals", "Seven reasons in the person's own words (\"Some foods don't sit well with me\"); Florin decides nothing from them. Then up to 3 of six goals, each saying what Florin does (\"Know my own usual\"), with a count, \"0 of 3 picked\"."],
    ["5 Periods", "\"Do you have periods?\" Yes, No or Prefer not to say. Yes adds a Period tag to the weekly check-in, and later lets Florin show cycle days next to the logs as context."],
    ["6 Reminders", "One BM reminder a day: \"In the morning, 8:00 AM\", \"At midday, 12:30 PM\", \"In the evening, 8:00 PM\" or \"No reminder\". With the check-in on, its day (Sun to Sat) and Morning or Evening."],
    ["7 What Florin is, and isn't", "A wellness app, not a medical device; read against your own usual; your logs are yours. A Teal note, \"Some signs go to primary care first\", names the six signs and points to a GP or nurse practitioner. Then the disclaimer."],
    ["8 Ready", "\"You're set up, Sarah\" and \"Today is day 1 of 14.\" The Larger text switch again. \"Log your first BM\" opens Log a BM; \"Go to Today\" lands on Today with \"You're set up. Today is day 1 of 14.\""]
  ],
  howNote: "Example values are the demo's, for Sarah. The step count, the day count and the reminder times come from the app's own settings.",
  states: [
    ["Check-in off", "Step 6 asks only for the BM reminder."],
    ["A step skipped", "Profile shows \"Skipped\" for it. A skipped name falls back to the sign-up name."],
    ["Easy view on", "Every step is drawn larger, and the switch on Welcome and Ready shows on (F17)."],
    ["Reopened from Profile", "One step alone, titled \"Edit your answer\", with Save, \"Clear my answer\" and Cancel (F16)."],
    ["Dark", "The same layout. Every colour comes from the App colour token's Dark value."]
  ],
  rules: [
    "Every step can be skipped. Answers are the person's own words: Florin never labels or diagnoses from them.",
    "No step reads the person against a norm or promises an outcome. Goals say what Florin does.",
    "The signs note is Teal, names primary care first, and never interprets a sign."
  ],
  done: [
    "Short runs these 8 steps in this order, and the header counts them as \"Step n of 8\".",
    "Skip moves on from any step but Ready without an answer; Profile then shows \"Skipped\".",
    "Continue stays disabled, with its hint, until the step has an answer. Welcome and What Florin is need none.",
    "The first name comes prefilled from sign-up, and Today's greeting uses the name saved.",
    "Goals take at most 3. A fourth tap changes nothing and says \"Take one off to pick another.\"",
    "With the check-in on, step 6 also sets the check-in's day and Morning or Evening, and the check-in follows it.",
    "Step 7 shows the Teal note naming all six signs and primary care.",
    "\"Log your first BM\" opens Log a BM; \"Go to Today\" opens Today on day 1 of 14.",
    "The Larger text switch on Welcome or Ready turns Easy view on at once, and the step redraws larger.",
    "Back keeps every answer given so far."
  ],
  notIn: [
    "The full survey (14 steps: about you, usual form, symptoms, eating, stress and sleep, foods to watch, medicines, conditions, research). It stays in the prototype to compare.",
    "Weight and height. Weight loss is a sign for a clinician, so set-up doesn't ask for weight.",
    "Research consent as a step. It is a switch in Profile, off unless the person turns it on."
  ],
  open: [
    ["Is the BM reminder worth a step on day 1?", "Will."],
    ["Ask the rest where it's used: eating at the first meal log, foods to watch when a food check starts, medicines at the first clinician report? None of these asks is built yet.", "Will."]
  ],
  refs: {
    proto: "Screens, Onboarding (short).",
    figma: ["Onboarding", "87-2", "the eight Short steps and the sign note, each in Light and Dark."],
    code: "refresh-profile.js (FLOWS.short, STEPS) and reference/shipping-app/onboarding-and-profile.md."
  },
  brief: {
    line: "Eight short steps, each one skippable, under two minutes, then Today on day 1 of 14.",
    decided: "Short, Will's pick (Nov 7), the same as our recommendation."
  }
};

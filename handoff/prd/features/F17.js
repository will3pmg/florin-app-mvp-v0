/* F17 Easy view. Shape and limits: README.md; F5.js is the model. Source: refresh-easy.js and css/refresh-easy.css. */
module.exports = {
  id: "F17", name: "Easy view",
  priority: "P1", plan: "Free", status: "Decided", depends: "F1, F3, F4, F5, F10, F16",
  why: [
    ["Small type, many cards and charts are hard with reading glasses or a shaky hand.", "Will, Oct 27: \"a version that's the most Elderly user friendly\"."],
    ["One app underneath: a setting anyone can turn on or off, with the same logs and numbers, so switching loses nothing. Standard stays the default.", "Will's pick, Nov 7. Decision 8."],
    ["Its own settings page, so a person can tune it without leaving it.", "Will, Nov 7: \"Page for 'easy view' settings?\""]
  ],
  what: "Easy view is one setting, \"Larger text and simpler screens\", off by default. With it on, text is about a third larger, every control is 56px or more with its words on it, Today is one sentence, a big FloraScore and three big buttons, and a BM is logged in four short steps. Insights folds under Today as Your weeks.",
  how: [
    ["Turning it on", "The \"Larger text and simpler screens\" switch on onboarding's Welcome and Ready (F15), and Profile's Display row, which opens the Easy view page (F16). It applies at once and stays until turned off."],
    ["Everywhere", "Type about a third larger (body 18 to 20px, answers 28 to 32px), line height 1.5, controls 56px or more, text in Ink, never Ink 3, no capitals or mono for what a person reads, a word beside every icon. The tab bar is Today, Add, History and Ask, each with its word."],
    ["Today", "The greeting and a Profile button. One sentence (\"You've logged one BM today, at 7:42 AM, within your usual time.\"). FloraScore as a big number with its words (\"A little above its usual range, 74 to 82.\"). Three big buttons: \"I had a BM\", \"Something feels off\", \"What I ate\". The check-in when due, Your last 7 days, then Today's logs."],
    ["Your last 7 days", "Each day's mark at 32px, the answer (\"4 of 6 days within your usual\"), and a line for each day not within (\"Wednesday: your first BM came later than usual, at 8:55 AM.\"). Then \"More about your weeks\", to Your weeks."],
    ["Log a BM", "One question a screen, \"Step 1 of 4\": \"What did it look like?\", \"When was it?\" (Just now, Earlier today or Yesterday, then the hour), \"Anything else?\" (Sudden urge to go and the three flags), then \"Ready to save\" with Change beside each answer. A pick moves on after a moment; Back undoes it."],
    ["Plus and symptoms", "Plus, \"What would you like to add?\", is big labelled buttons in one column, \"I had a BM\" first and focused, so a stray tap never saves a BM. Symptoms: the six as big chips, Something else, and how strong as Mild, Moderate or Strong, on one screen."],
    ["Your weeks", "Insights, folded under Today: the Easy read cards for FloraScore, its parts, trend, month, timing, frequency, form, symptoms, the check-in and patterns, most with Ask about this. History and Ask Florin keep their content, drawn larger."],
    ["Easy view page", "A preview, then the switch. Text size: Large (Easy's own) or Larger. \"Fewer cards on Today\" moves the 7 days to Your weeks. \"Start listening when What I ate opens\". \"Less motion\", which the phone's own setting overrides. \"Your logs stay the same whichever you pick.\""]
  ],
  howNote: "Example values are the demo's, for Sarah on Sunday, October 11. Every figure is computed from the person's own logs.",
  states: [
    ["Learning, days 1 to 13", "The big line reads \"Day 5\" with \"of 14\" and \"Your FloraScore starts on day 14.\" The 7-day card waits until there are two days."],
    ["No score today", "\"No FloraScore today.\" and \"It needs a BM, or No BM, logged on 2 of your last 3 days.\""],
    ["Sign for a clinician", "The sentence becomes the Teal note, sign and primary care first. The number stays, with \"Not read against your usual today.\""],
    ["Free", "\"More weeks\" opens the paywall. Your weeks shows this week and the check-in, then \"The last 30 days, and what moved your score\"."],
    ["Fewer cards, Larger", "Fewer cards: Today keeps FloraScore, the buttons and today's logs, with a button to Your weeks. Larger: each screen's content a step bigger; the tab bar and Save keep their size."],
    ["Dark", "The same layout. Every colour comes from the App colour token's Dark value."]
  ],
  rules: [
    "Same logs, numbers and rules as Standard. The usual, FloraScore and the signs note are never simplified away.",
    "Every target is 56px or more, and every icon has its word.",
    "A word saves a BM in one tap only where Standard's quick tiles would (today, after 5 BMs); otherwise it opens the steps."
  ],
  done: [
    "The switch on Welcome, on Ready, in Profile and on the Easy view page is one setting, and each shows its state.",
    "With Easy on, the tab bar shows Today, Add, History and Ask with their words, and Insights opens from Today.",
    "Every control in Easy is at least 56px tall, and no text uses Ink 3.",
    "Today's sentence names the first BM's time and where it sat against the usual window, or says nothing is logged yet.",
    "Log a BM shows \"Step n of 4\"; Back after a pick returns to that answer; Save saves the same BM the standard form would.",
    "A flag on step 3 shows \"After you save, Florin shows when to talk to a clinician.\", and saving opens the same primary care note as Standard.",
    "Turning Easy off returns every screen to Standard with no log changed.",
    "Larger, Fewer cards, voice first and Less motion each do what their line says, and are kept until changed.",
    "With the phone's reduced motion on, Less motion shows on and can't be turned off."
  ],
  notIn: [
    "Easy as the default, or as a separate app. Standard is the default; Easy is a setting.",
    "Had to strain, Didn't feel finished, Burning, how long and a note, in Easy's BM steps.",
    "Bigger buttons on their own, and numbers written as words."
  ],
  open: [
    ["Offer Easy when the phone's own text is set large, as well as at set-up and in Profile?", "Will."],
    ["Move on after a pick, or always wait for Next? With a shaky hand, a mis-tap moves on.", "Will."]
  ],
  refs: {
    proto: "Screens, Easy version: Today, Easy version: log a BM, and Easy view settings.",
    figma: ["Profile and Easy view", "89-11479", "Easy's 11 screens and its settings page, off and on, each in Light and Dark."],
    code: "refresh-easy.js and css/refresh-easy.css; the Easy read cards, library/js/look-easy.js."
  },
  brief: {
    line: "A setting for larger text and simpler screens: a big FloraScore, three big buttons and a BM in four steps.",
    decided: "Standard by default, with Easy as a setting anyone turns on, Will's pick (Nov 7), with its own settings page."
  }
};

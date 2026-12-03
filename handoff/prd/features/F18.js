/* F18 Membership. Shape and limits: README.md; F5.js is the model. Source: RU.paywall (refresh-insights.js), its photo row (refresh-photo.js), RU.heldOnFree (refresh-ui.js). */
module.exports = {
  id: "F18", name: "Membership",
  priority: "P0", plan: "n/a", status: "Proposed", depends: "F4, F7, F8, F10, F11, F12, F13, F14",
  why: [
    ["Free keeps the daily habit whole. Membership adds the explaining: why, over longer stretches, and what tends to go together.", "Will, Oct 14: a free plan without the deeper insights and Ask Florin, behind a paywall."],
    ["People should see their own numbers before they're asked to pay, so a teaser blurs their own result and never shows made-up content."],
    ["One free Ask Florin answer a week shows what it does with a person's logs, and a question about seeing a doctor is answered on any plan.", "Will's pick, Nov 7."]
  ],
  what: "Free keeps logging, Today, FloraScore, the weekly check-in, History and 7 days of Insights. Membership adds why the score moved, 30 and 90 days, every detail page, possible patterns and the food check, Ask Florin, the clinician report and a photo of a meal. Every locked feature opens one paywall, titled for where the person tapped.",
  how: [
    ["Free keeps", "Logging a BM, No BM, symptoms and meals by voice or text; Today and FloraScore; the weekly check-in; History, with the last 7 days read against the usual and earlier days shown as logged; 7 days of Insights; export of the logs; one Ask Florin answer a week."],
    ["Membership adds", "Why FloraScore moved; 30 and 90 days on every card; every detail page; possible patterns and the 14-day food check; Ask Florin; the report for a clinician; a photo of a meal; and every day in History read against the usual."],
    ["The paywall", "A sheet with a Forest hero: the FloraScore glyph (no value), \"Florin membership\", the title, and \"Logging, Today, your FloraScore, the weekly check-in and 7 days of Insights stay free. Membership adds the explaining.\" Then six rows, \"Membership price set at launch\", \"Start membership\", \"Not now\" and the disclaimer."],
    ["The six rows", [
      ["Why your FloraScore moved", "\"The four parts, week by week, and what to try\""],
      ["30 and 90 days on every card", "\"And the detail page behind each one\""],
      ["Possible patterns", "\"From what you eat and when, with a 14-day food check\""],
      ["A photo of a meal", "\"Florin picks out the foods for you to check\""],
      ["Ask Florin", "\"With your own numbers loaded\""],
      ["A report for your clinician", "\"Your logs, so you don't have to remember dates\""]
    ]],
    ["Titles", "By where it opened: \"See what moves your FloraScore\", \"See 30 and 90 days\", \"See your possible patterns\", \"Ask Florin about your own numbers\", \"Bring your logs to a clinician\", \"Run a 14-day food check\", \"Log a meal from a photo\". Anywhere else, \"See the detail behind every card\"."],
    ["Locks", "A lock icon, and \", with Florin membership\" in the control's name: the 30D and 90D tabs, each card's detail link, Ask about this, the report rows, Add a photo and the food check. Today's FloraScore opens the paywall. History's older days: \"Every day against your usual, with Florin membership\"."],
    ["Teasers", "Where a member sees more, Free sees the person's own result blurred, with one button: \"See what moved it\", \"See what came with them\" or \"See your patterns\". The blurred part is hidden from screen readers. With nothing to show, there is no teaser."],
    ["Ask Florin on Free", "One answer a week from the person's own logs; a question about seeing a doctor is answered on any plan. The prototype still shows the lock: what Ask Florin does, \"What people ask\" as locked questions, and \"See Florin membership\", with no sample answer."]
  ],
  howNote: "Example values are the demo's. Every teaser is the person's own result, computed from their logs.",
  states: [
    ["Member", "No locks and no teasers. Profile shows \"Florin membership\" with an Active chip."],
    ["Check-in off", "The paywall's line and Profile's free plan line leave the check-in out."],
    ["Easy view on", "\"More weeks\" on Today opens the paywall. Your weeks ends on \"The last 30 days, and what moved your score\" and \"See Florin membership\"."],
    ["After Start membership", "The sheet closes and every lock opens on the screen the person is on."],
    ["Dark", "The same layout; the hero is Card 2. Every colour comes from the App colour token's Dark value."]
  ],
  rules: [
    "A teaser shows the person's own result, blurred: never made-up or sample content.",
    "The paywall opens only from a tap on something locked. No countdowns, no hype, no made-up price.",
    "Signs for a clinician are never locked: the Teal note and When to see a clinician show on every plan."
  ],
  done: [
    "On Free, logging, Today, FloraScore, the check-in, History and the 7-day Insights cards work with no lock.",
    "Every locked control shows a lock, says \", with Florin membership\" to a screen reader, and opens the paywall.",
    "The paywall's title matches where it opened, as listed above, else \"See the detail behind every card\".",
    "The paywall lists the six rows and says \"Membership price set at launch\" until a price is set. Not now closes it with nothing changed.",
    "A teaser shows only when the person has that result, and a screen reader hears its button, not the blurred text.",
    "On Free, History reads the last 7 days against the usual; earlier days show as logged, with the membership line.",
    "After Start membership completes, every lock opens without leaving the screen.",
    "On Free, Ask Florin answers one question a week, and still answers a question about seeing a doctor after that one is used.",
    "Profile's Membership row shows \"Free plan\" or \"Florin membership\" with Active, to match the plan."
  ],
  notIn: [
    "A price on the paywall. It says \"Membership price set at launch\" until one is set.",
    "The store's purchase, restore and cancel flows. The prototype's Start membership only switches the plan.",
    "Sample answers or made-up content anywhere on Free."
  ],
  open: [
    ["What does membership cost? The decisions sheet suggests under $10 a month.", "Will.", "first"],
    ["Should a basic clinician report (the last 30 days of logs) and the start of a food check be free?", "Will.", "first"]
  ],
  refs: {
    proto: "Screens, Membership: The paywall, Insights, free, Ask Florin, free, and A photo of a meal, free.",
    figma: ["Membership", "88-2", "the paywall, the paywall from the score, and membership started, each in Light and Dark."],
    code: "RU.paywall in refresh-insights.js, with the photo row from refresh-photo.js; RU.heldOnFree in refresh-ui.js."
  },
  brief: {
    line: "Free keeps the daily habit; membership adds the explaining, behind one paywall titled for where it opened.",
    decided: "The Free and member split is proposed (Oct 14). One free Ask Florin answer a week is Will's pick (Nov 7). The price isn't set."
  }
};

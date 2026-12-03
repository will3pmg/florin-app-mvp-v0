/* The nineteen features in six groups: [group, [[id, name, what, why, plan, priority], ...]]. Read by build-prd.js
   (the list and each PRD) and build-brief.js (the short version). */
module.exports = [
  ["Logging", [
    ["F1", "Log a BM", "Seven tiles in our own words, then a short form for the details. After five BMs, a tile saves in one tap.", "Logging is the habit everything else reads. The old slider wasn't intuitive (Will, Oct 12). Decisions 1 and 2.", "Free", "P0"],
    ["F2", "No BM, and earlier days", "Log No BM for today or any past day, and add to an earlier day from the plus menu.", "An empty day is unknown; a No BM day is information. FloraScore needs a BM or No BM on 2 of the last 3 days.", "Free", "P0"],
    ["F3", "Log symptoms", "The symptom pills, then how strong and how long, and a note.", "Symptoms moved out of the BM log (Will, Oct 12). They make FloraScore's comfort part.", "Free", "P0"],
    ["F4", "Log a meal", "One box for the day, by voice or text. A photo of a meal for members.", "Foods can only be compared with ordinary days when meals are logged on most days. Decision 6.", "Free; photo Member", "P1"]
  ]],
  ["Today and the score", [
    ["F5", "Today (Home)", "A FloraScore strip, this week as a row of days, then the day picked with its logs.", "Getting around and logging first, as the current app does, with FloraScore always in view (Will's pick, Nov 5).", "Free", "P0"],
    ["F6", "Your usual", "Each person's own window, BM count and forms, learned from their logs and read from day 14.", "Florin never compares a person with anyone else. Every reading in the app is against their own usual.", "Free", "P0"],
    ["F7", "FloraScore", "One number a day from timing, how often, form and comfort, with the person's own usual range.", "One number to check, built only from what the person logs, never from meals.", "Free; why it moved Member", "P0"]
  ]],
  ["Looking back", [
    ["F8", "History", "A month of day marks; a tapped day shows its logs, as the list would.", "One screen a month replaces a long scroll. Decision 4.", "Free", "P1"],
    ["F9", "Weekly check-in", "Four questions, about a minute, on a day the person picks. Never blocks logging.", "The one weekly reason to come back, decoupled from Insights (Will, Oct 12). Decision 5.", "Free", "P1"],
    ["F10", "Insights", "Cards for FloraScore, Trend, Your days, Timing, Frequency, Form, Symptoms, Check-in and Patterns, over 7, 30 or 90 days.", "Data that's easy to read, with an obvious way to go deeper (the brief's second goal). Will's picks, Nov 7 and 8.", "7 days Free; 30 and 90 Member", "P1"],
    ["F11", "Insight details", "A page per card: a state word, what moved it, and a day by day chart to scrub.", "Oura's depth in Florin's own design (Will, Nov 7).", "Member", "P1"],
    ["F12", "Patterns and the food check", "What tends to follow a food or a late dinner, held back until meals are logged on most days; a 14-day food check.", "Meals logged only on bad days make everyday foods look linked to symptoms.", "Member", "P2"]
  ]],
  ["Help", [
    ["F13", "Ask Florin", "A chat that answers from the person's own logs, inside clear guardrails.", "Add chat (Will, Oct 12). Free gets one answer a week; questions about seeing a doctor are always answered.", "Member; 1 a week Free", "P1"],
    ["F14", "Signs for a clinician", "A log with a sign shows a Teal note, When to see a clinician, and a report to bring.", "Safety: signs go to primary care and are never interpreted.", "Free; report Member", "P0"]
  ]],
  ["Account", [
    ["F15", "Onboarding", "Eight short steps. The rest is asked when the answer changes something.", "Short gets people logging sooner. Decision 9.", "Free", "P0"],
    ["F16", "Profile and settings", "Name, BM reminder, check-in day, connected apps, and deleting logs or the account.", "People own their data and can leave cleanly.", "Free", "P1"],
    ["F17", "Easy view", "Larger text and simpler screens, a setting anyone can turn on.", "For people who find the standard screens hard to read. Decision 8.", "Free", "P1"],
    ["F18", "Membership", "What Free keeps, what membership adds, and one paywall.", "The business model. Teasers blur the person's own counts and never show made-up content.", "n/a", "P0"]
  ]],
  ["Foundation", [
    ["F19", "Design system", "Tokens (App colour in Light and Dark, spacing, radius, type), components, and the Ask button.", "One source for both themes and every screen. It is in Figma as variables.", "n/a", "P0"]
  ]]
];

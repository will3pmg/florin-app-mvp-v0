/* F13 Ask Florin. See README.md for the shape and the limits; F5.js is the model. */
module.exports = {
  id: "F13", name: "Ask Florin",
  priority: "P1", plan: "Member; 1 a week Free", status: "Decided", depends: "F6, F7, F10, F14, F18",
  why: [
    ["People want to ask about their own numbers in plain words, from the tab or straight from a chart.", "Will, Oct 12: \"Add chat.\""],
    ["The first chat felt dull and long on a phone. Short turns that end on one question are easier to read and to answer.", "Will, Nov 5, and DESIGN.md's coach spec."],
    ["One answer a week on Free shows what Ask Florin does with a person's own logs before they pay. Questions about seeing a doctor are always answered.", "Will's pick, Nov 7."]
  ],
  what: "Ask Florin is a chat tab that answers from the person's own logs, read against their own usual; Ask about this on any Insights card opens it with that card's numbers. Each answer says what it looked at, replies in a few short lines and ends on one bold question offering the next thing to look at. Signs, and requests to diagnose, dose or predict, get fixed answers that never reach the model, and a model answer that fails Florin's check is replaced by one worked out from the logs.",
  how: [
    ["Opening read", "Before anything is asked: a chart of the last 7 days against the usual window, two sentences (\"In the last 7 days, 4 of 6 days sat within your usual.\" \"Your first BM came in your usual window on 5 of 6 mornings, 1 later.\") and four questions to start."],
    ["A turn", "The Ask token and \"Looked at 5 things in your logs\", folded, listing the facts it read. One Florin journal line. The reply in Lora, ending on one thing to log or try. One bold question offering one more look; a short \"yes\" asks it. Options about one turn in three. Thumbs."],
    ["Before the model", "Steps in order. A sign (F14's net) gets the clinician answer. Diagnose, dose or predict: \"That one is for a clinician, not an app.\" What to cut out: \"What to cut out is one for a clinician or a dietitian, not an app.\" What comes next: \"Florin doesn't say what comes next.\""],
    ["Clinician answer", "A Teal banner, \"When to see a clinician\", the sign in bold and \"You mentioned this, and it's worth a clinician's look soon. Florin won't try to read it.\" Then primary care first, the urgent care line, Make a report and one question about getting an appointment. No journal line, no options."],
    ["The model", "Sent Florin's rules, a facts packet (every number it may say, as labelled lines worked out from the logs), the last 3 exchanges and the question. Asked for 2 or 3 short sentences ending on one thing to log or try, then one short question. The prototype uses the viewer's own Claude account; shipping needs Florin's own and a privacy review."],
    ["The check, and the floor", "A reply must pass the 22 claims rules and Ask's own (no forecast, cause, condition, medicine, food to cut, reassurance, judgement, comparison with others, worked-out share, emoji or list), have 2 to 4 sentences and one question, and use only numbers and \"5 of 6\" pairs from the facts. Else, or with no model, the computed answer shows."],
    ["Ask about this", "On every Insights card and detail: B Compact, a small Ray pill in the card's corner with the Ask token and \"Ask\" (\"Ask about this: Timing\" to a screen reader). It opens Ask with \"Asking about Timing · last 30 days\" over the box and the card's first question in it."],
    ["What Ask Florin knows", "A sheet from the header. Every answer reads the person's usual and last 90 days of logs. Their first name, today's logs, check-ins and earlier questions can be left out of this chat; a new chat starts with everything. \"Let Ask Florin start a conversation\" is off by default; on, it's once or twice a week."]
  ],
  howNote: "Example values are the demo's, for Sarah with 12 weeks of logs and no model connected. Every one is computed from the person's own logs.",
  states: [
    ["Learning, days 1 to 13", "The read says \"You're on day 5 of 14, so Florin is still learning your usual.\" and what's logged so far, or \"Nothing is logged yet.\" Questions to start: \"What should I log, and when?\", \"How does Florin learn my usual?\" and \"When should I talk to a clinician?\""],
    ["Sign for a clinician today", "Today is left out of every count and said: \"Today has a log noted for a clinician, so it isn't read against your usual.\" FloraScore keeps its number with no usual-range words, and the week's answer ends on primary care and the report."],
    ["Asked from a card", "The read is that card's chart and numbers (\"Your usual window: 7:15 to 8:45 AM.\" \"First BM in it on 21 of 28 days.\"), then \"What would you like to know about it?\" Answers read the card's range."],
    ["No model, or a failed check", "The computed answer, from the same facts, with \"Worked out from your logs on this phone.\" A failed check adds \"Checked against Florin's rules\"; an error adds one line saying this answer comes from the logs alone. Ask never stops answering."],
    ["Free", "One answered question a week from the person's own logs; a question naming a sign, or about seeing a clinician, is always answered. Ask about this carries the lock and opens membership. The demo still shows the locked tab: build to the rule, not the demo."],
    ["Dark, and Easy view", "Dark takes the App colour token's Dark values; the token becomes Ray with a Forest glyph. Easy draws Ask a step larger (F17)."]
  ],
  rules: [
    "The order never changes: the alarm net, then the redirects, then the model, then the check. A question the first two catch never reaches the model.",
    "Every number on screen is one Florin worked out from the logs. The model never works out a number, a share or a percentage, and an answer that fails the check is replaced, never retried.",
    "Ask Florin never takes a doctor's title, never reassures or judges, and never names a cause, a condition, a medicine or a food to cut out."
  ],
  done: [
    "With nothing asked, the tab opens on the read of the last 7 days: a chart, two sentences and four questions to start.",
    "\"There was some blood on the paper this morning. Should I be worried?\" gets the clinician answer with \"Blood\" named and no options, and nothing is sent to the model.",
    "\"Can you diagnose it?\", \"Should I cut out dairy?\" and \"Will my FloraScore go up next week?\" each get their fixed reply, and nothing is sent to the model.",
    "Each answer shows \"Looked at N things in your logs\", and opening it lists N lines; then one journal line, the reply, one bold question and thumbs.",
    "\"yes\" asks the question the last turn offered and \"no\" gets the short reply. Options show on the first answer, then every third, never on the clinician answer.",
    "A model reply with a number the facts don't state, a forecast, more than 4 sentences or a second question is replaced by the computed answer, marked \"Checked against Florin's rules\".",
    "With no model, every question still gets a computed answer, and the line under the title says so.",
    "Ask about this on Timing, at 30 days, opens Ask with \"Asking about Timing · last 30 days\" and the card's first question in the box; Remove clears the card and its question.",
    "Leaving out today's logs takes them out of the next answer; New chat puts everything back; the opt-in is off by default.",
    "On Free, the first question each week is answered and the next opens membership; a question naming a sign, or about seeing a clinician, is always answered."
  ],
  notIn: [
    "Answers about anything but the person's logs. An off-topic question gets \"Ask Florin answers from your own logs, so here's what they show.\" and the week's read.",
    "Options or questions about how someone feels. Every offer is one more thing to look at in their logs.",
    "Ask button styles A and C to F. They stay in the prototype to compare; B Compact is the component."
  ],
  open: [
    ["On Free, what shows once the week's answer is used, and does a redirect or a \"yes\" count as that answer?", "Will.", "first"],
    ["Show a model's answer only once it's checked, at the cost of a pause? Today it streams in and is replaced if it fails.", "Will."]
  ],
  refs: {
    proto: "Screens, Ask Florin (Tabs); Ask Florin, a conversation; Ask Florin, a sign that needs a clinician; Ask Florin, what it knows; Ask about this; Ask Florin, free.",
    figma: ["Ask Florin", "86-2", "eight screens (the opening read, a turn, a redirect, a sign, Make a report from the flag note, asked from a card, What Ask Florin knows, Free), each in Light and Dark."],
    code: "refresh-ask.js (route, rulesFor, checkText, the computed answers) and DESIGN.md, Ask Florin."
  },
  brief: {
    line: "A chat on the person's own logs: signs go to primary care, requests to diagnose get a fixed reply, and every answer is checked or worked out from the logs.",
    decided: "Add chat (Will, Oct 12); the coach spec (Nov 5); one free answer a week, doctor questions always answered (Nov 7); Ask button B, Compact (Nov 8)."
  }
};

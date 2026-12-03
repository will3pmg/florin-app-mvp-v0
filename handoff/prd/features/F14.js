/* F14 Signs for a clinician. See README.md for the shape and the limits; F5.js is the model. */
module.exports = {
  id: "F14", name: "Signs for a clinician",
  priority: "P0", plan: "Free; report Member", status: "Decided", depends: "F1, F3, F5, F6",
  why: [
    ["Some signs need a person, not an app. Florin names the sign, sends the person to primary care first, and never reads it.", "The brief, Oct 12."],
    ["A reading next to a sign would look like an interpretation, so a day with one is read against nothing, everywhere.", "Decided with the alarm net, Oct 28."],
    ["People write a sign in their own words. One net hears a note, a symptom and a question the same way, so nothing slips past in one place.", "The alarm net, Oct 28."]
  ],
  what: "Blood, mucus or a black or tar-like stool picked on a BM, or a sign written in a note, opens When to see a clinician: the sign named, primary care first, and a report to bring. For the rest of that day, Today leads with a Teal note for it and today is read against nothing anywhere in the app; an Ask question that names a sign gets the same answer in the chat. Florin never interprets the sign, never shows it in red, and never sends it to the model.",
  how: [
    ["The BM flag", "In Log a BM's details: \"Noticed any of these?\" Blood, Mucus, Black or tar-like. Picking one shows \"After you save, we'll show when to talk to a clinician. Florin won't try to read this.\" Saving opens the sheet, and the log's row carries \"Noted: blood\"."],
    ["Signs in words", "One net, L.alarmsIn, reads a BM's note, a symptom log (its names and note) and every Ask question. It names six signs: Blood, A black or tar-like stool, A fever, Vomiting, Weight loss, Waking at night to go. The symptom sheet lists them in one line, ending \"start with primary care soon.\""],
    ["Matching rules", [
      ["Clause by clause", "a no before the word in its clause clears it (\"no blood\"); a hedge doesn't (\"Not sure if that was blood\")."],
      ["Wider phrasings", "a stool with black, very dark or tar across the sentence; red in the toilet or on the paper; a temperature had or run (\"running a temp\", never \"a temp job\") or read as 38 to 41 C or 100 to 104 F, not the weather; weight lost by the kilo, pound or stone; up most nights to go; being sick."],
      ["A BM's own note", "the BM is the stool, so a colour alone is a sign (\"It looked like tar\", \"some red in it\") unless a food follows it (\"After black coffee\")."]
    ]],
    ["When to see a clinician", "A sheet headed \"Saved, with a note\": a Teal banner with the kicker, the sign in bold (\"Blood in your stool\") and its line, then \"Primary care is the right first stop: your GP or a nurse practitioner. Your logs can go with you as a report, so you don't have to remember dates.\" Make a report, Done, Undo this log."],
    ["The line, by sign", [
      ["Blood", "\"Even a small amount is worth a clinician's look soon.\""],
      ["Black or tar-like", "\"A black or tar-like stool is worth a clinician's look soon.\""],
      ["Mucus", "\"If it's new for you, keeps showing up, or comes with pain or blood, check in with a clinician.\""],
      ["Written in a note", "\"You wrote this in your log. It's worth a clinician's look soon.\""],
      ["After each", "\"Florin won't try to read it.\" Blood or black adds \"If there's a lot of blood, or you feel faint or dizzy, get urgent care now.\" That line needs the regulatory pass."]
    ]],
    ["Teal note on Today", "Under the FloraScore strip for the rest of the day: \"Blood in your stool, noted in a log today: primary care is the right first stop.\" It opens the sheet, headed \"Noted for a clinician\". The score keeps its number, \"Not read against your usual today\", with no bar."],
    ["Read against nothing", "Today with a flag or a sign gets the state \"flag\": no within, no shift, no count on any card, chart, Ask answer or data style. Each says \"Today has a log noted for a clinician, so it isn't read against your usual.\" and draws today as a Teal ring. Earlier flagged days keep their reading, with a Teal mark on the calendar and the week."],
    ["Make a report", "On Free it opens membership, headed \"Bring your logs to a clinician\". With membership the prototype opens Ask Florin on the clinician path with the sign in the question (\"I logged blood today. How do I bring my logs to a clinician?\"). The report itself isn't designed yet; everywhere else it's a placeholder."]
  ],
  howNote: "Example copy is the prototype's, for Sarah with 12 weeks of logs and a BM with blood logged today.",
  states: [
    ["Learning, days 1 to 13", "The flag, the sheet and the Teal note work from day 1, and today's mark is the Teal ring, not Logged."],
    ["Mucus only", "Mucus is on the flag but isn't an alarm feature: its own line, no urgent care line, and the Teal note ends \"if it's new for you or keeps showing up, check in with a clinician.\" Today is still read against nothing."],
    ["Two signs", "Both are named, \"Blood and a fever\". A BM with blood and mucus reads \"Blood and mucus in your stool\"."],
    ["Undone", "Undo this log removes the log; the Teal note goes and today is read again."],
    ["Free", "All of it is free. Make a report opens membership."],
    ["Dark, and Easy view", "Teal takes the App colour token's Dark value; never red in either theme. Easy's Today leads with the sign and primary care (F17)."]
  ],
  rules: [
    "Florin names the sign and never reads past it: no cause, no meaning, no reading against the usual, and nothing sent to the model.",
    "One net for every place a person writes: a BM's note, a symptom log and an Ask question. Never a second copy of the rules.",
    "A flagged today is read against nothing anywhere, and its colour is Teal, never red."
  ],
  done: [
    "Saving a BM with Blood opens \"Saved, with a note\" with the blood line and the urgent care line; Undo this log removes the BM.",
    "Saving a BM with Mucus alone shows the mucus line and no urgent care line.",
    "A BM noted \"It looked like tar\" opens the sheet with \"A black or tar-like stool\"; one noted \"After black coffee\" opens nothing.",
    "A symptom log noted \"I've had a fever since last night\" opens the sheet with \"A fever\".",
    "In any note, \"No blood\" and \"a temp job\" open nothing; \"Not sure if that was blood\" and \"running a temp\" open the sheet.",
    "With a flag today, the Teal note shows under the strip and opens the sheet headed \"Noted for a clinician\".",
    "With a flag today, no count of days on Today, Insights or Ask includes today, and each says the flagged-today line.",
    "On Free, Make a report opens membership; with membership, it opens Ask Florin on the clinician path until the report is built.",
    "Nothing about a sign is drawn in red, in Light or Dark.",
    "Every phrase in work/behave.js's alarm lists matches, or stays quiet, as listed."
  ],
  notIn: [
    "Any reading of a sign: what it might mean, how serious it is, or what to do beyond seeing a clinician.",
    "Leaving earlier flagged days out of counts. Only today is read against nothing; earlier days keep their reading and a Teal mark.",
    "Red. Signs are Teal, as context, in both themes."
  ],
  open: [
    ["The report is a placeholder everywhere it's offered: what should it hold for a first visit, and when is it built?", "Will.", "first"],
    ["A one-tap BM saves with no flag: enough for the people who need the flag most?", "Will."]
  ],
  refs: {
    proto: "Screens, After a flagged BM; Ask Florin, a sign that needs a clinician. For the Teal note, log a BM with Blood on Home: Compact.",
    figma: ["Logging", "89-2", "the sheet after a flagged BM and after \"It looked like tar\" in a BM's note, and a sign typed in a symptom note, each in Light and Dark. Home (82-2) has the flagged Today and its sheet."],
    code: "refresh-data.js (L.ALARM, L.ALARM_WIDE, L.ALARM_BM, L.alarmsIn, L.alarmOf, L.flagToday, L.facts), refresh-ui.js (RU.flagNote) and work/behave.js (the phrases)."
  },
  brief: {
    line: "A sign in a log opens When to see a clinician: the sign named, primary care first, a report to bring, and today read against nothing.",
    decided: "Signs go to primary care and are never interpreted (the brief, Oct 12); one alarm net for notes, symptoms and Ask (Oct 28)."
  }
};

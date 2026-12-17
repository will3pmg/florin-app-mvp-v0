/* F14 Signs for a clinician. See README.md for the shape and the limits; F5.js is the model. */
module.exports = {
  id: "F14", name: "Signs for a clinician",
  priority: "P0", plan: "Free; report Member", status: "Decided", depends: "F1, F3, F5, F6",
  why: [
    ["Some signs need a person, not an app. Florin names the sign, sends the person to primary care first, and never reads it.", "The brief, Oct 12."],
    ["A reading next to a sign would look like an interpretation, so a day with one is read against nothing, everywhere.", "Decided with the alarm net, Oct 28."],
    ["Our GI advisor named the signs that need a prompt now: bright red blood in the stool (not only on the paper), a black or tar-like stool, loose BMs waking someone at night for more than a few nights, and weight loss they didn't intend, at any age. Others go in the report. A sign a clinician has looked at can be cleared, so it stops prompting.", "GI advisor review, Dec 13 (proposed Dec 17)."]
  ],
  what: "Red blood in the stool or a black or tar-like stool picked on a BM, loose BMs that woke the person on 3 of the last 7 nights, weight loss they didn't mean, or a sign written in a note, opens When to see a clinician: the sign named, primary care first, and a report to bring. Blood on the paper only and mucus are noted for the report without the sheet. A sign a clinician has looked at can be cleared by the person. For the rest of that day, Today leads with a Teal note for it and today is read against nothing anywhere in the app; an Ask question that names a sign gets the same answer in the chat. Florin never interprets the sign, never shows it in red, and never sends it to the model.",
  how: [
    ["The BM flag", "The flag row under the tiles (F1): \"Noticed any of these?\" Red blood in the stool, Blood on the paper only, Mucus, Black or tar-like. Red blood or black: \"After you save, we'll show when to talk to a clinician. Florin won't try to read this.\" and saving opens the sheet. Paper only or mucus: \"Noted for your clinician report.\" with no sheet. The log's row carries \"Noted: blood on the paper\"."],
    ["Signs in words", "One net, L.alarmsIn, reads a BM's note, a symptom log (its names and note) and every Ask question. It names the signs: Blood, A black or tar-like stool, A fever, Vomiting, Weight loss, Waking at night to go. The symptom sheet lists them in one line, ending \"start with primary care soon.\" Fever and vomiting that won't stop keep prompting until the GI advisor says otherwise."],
    ["Nights and weight, counted", "Add details on a BM has \"Woke me up to go\". A BM so marked, in the Looser group (F1), counts one night; on 3 or more of the last 7 nights it opens the sheet, \"Loose BMs waking you at night\". One or two nights go in the report. With Apple Health connected (F16), a drop of 5% or more in weight over 6 months asks once, \"Your weight in Apple Health is down 4 kg since June. Did you mean to lose it?\" Yes ends it; No opens the sheet, \"Weight loss you didn't mean\". The 3 nights and the 5% are proposals for the advisor to set. No sign has an age threshold."],
    ["Matching rules", [
      ["Clause by clause", "a no before the word in its clause clears it (\"no blood\"); a hedge doesn't (\"Not sure if that was blood\")."],
      ["Wider phrasings", "a stool with black, very dark or tar across the sentence; red in the toilet or on the paper; a temperature had or run (\"running a temp\", never \"a temp job\") or read as 38 to 41 C or 100 to 104 F, not the weather; weight lost by the kilo, pound or stone; up most nights to go; being sick."],
      ["A BM's own note", "the BM is the stool, so a colour alone is a sign (\"It looked like tar\", \"some red in it\") unless a food follows it (\"After black coffee\")."]
    ]],
    ["When to see a clinician", "A sheet headed \"Saved, with a note\": a Teal banner with the kicker, the sign in bold (\"Blood in your stool\") and its line, then \"Primary care is the right first stop: your GP or a nurse practitioner. Your logs can go with you as a report, so you don't have to remember dates.\" Make a report, Done, Undo this log. Make a report opens membership on Free and the one-page report with membership (see claude/Florin clinician report.md). Nothing in the sheet or the report suggests a screening test."],
    ["The line, by sign", [
      ["Blood", "\"Even a small amount is worth a clinician's look soon.\""],
      ["Black or tar-like", "\"A black or tar-like stool is worth a clinician's look soon.\""],
      ["Mucus", "\"If it's new for you, keeps showing up, or comes with pain or blood, check in with a clinician.\""],
      ["Written in a note", "\"You wrote this in your log. It's worth a clinician's look soon.\""],
      ["After each", "\"Florin won't try to read it.\" Blood or black adds \"If there's a lot of blood, or you feel faint or dizzy, get urgent care now.\" That line needs the regulatory pass."]
    ]],
    ["Teal note on Today, and read against nothing", "Under the FloraScore strip for the rest of the day: \"Blood in your stool, noted in a log today: primary care is the right first stop.\" It opens the sheet, headed \"Noted for a clinician\". The score keeps its number, \"Not read against your usual today\". Today gets the state \"flag\": no within, no shift, no count anywhere, and a Teal ring. Only a sign that prompts does this; paper only and mucus leave today read as usual."],
    ["Seen by a clinician", "On the sheet, on the Teal note and in Profile, Signs: \"A clinician has looked at this\". It asks, all optional, what they found (Hemorrhoids, A small tear, Something else, Prefer not to say) and when. Then that sign stops prompting: a later log of it saves with \"Noted. You told Florin a clinician has looked at this.\" and goes in the report as seen. Any other sign still prompts. Profile lists cleared signs, each with \"Start prompting again\". Proposed: blood signs can be cleared; black or tar-like and weight loss can't, until the advisor says."]
  ],
  howNote: "Example copy is the prototype's, for Sarah with 12 weeks of logs and a BM with blood logged today.",
  states: [
    ["Learning, days 1 to 13", "The flag, the sheet and the Teal note work from day 1, and today's mark is the Teal ring, not Logged."],
    ["Paper only, or mucus", "Noted for the report, no sheet and no Teal note: the message reads \"BM saved. Noted for your clinician report.\" Today stays read against the usual. A log of red blood or black later that day prompts as usual."],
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
    "Saving a BM with Mucus or Blood on the paper only opens no sheet; the message says it's noted for the report, and today stays read.",
    "A Looser BM marked Woke me up to go on a third night in 7 opens the sheet; on the first or second it doesn't. After \"A clinician has looked at this\" for blood, a later BM with Red blood in the stool saves with the seen line and no sheet; a black or tar-like stool still opens it.",
    "A BM noted \"It looked like tar\" opens the sheet with \"A black or tar-like stool\"; one noted \"After black coffee\" opens nothing; a symptom log noted \"I've had a fever since last night\" opens it with \"A fever\".",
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
    ["The advisor sets the thresholds: how many nights in 7, what weight drop over what time, which signs can be cleared, and do fever and vomiting stay as prompts?", "The GI advisor.", "first"]
  ],
  refs: {
    proto: "Screens, After a flagged BM; Ask Florin, a sign that needs a clinician. For the Teal note, log a BM with Blood on Home: Compact.",
    figma: ["Logging", "89-2", "the sheet after a flagged BM and after \"It looked like tar\" in a BM's note, and a sign typed in a symptom note, each in Light and Dark. Home (82-2) has the flagged Today and its sheet."],
    code: "refresh-data.js (L.ALARM, L.ALARM_WIDE, L.ALARM_BM, L.alarmsIn, L.alarmOf, L.flagToday, L.facts), refresh-ui.js (RU.flagNote) and work/behave.js (the phrases)."
  },
  brief: {
    line: "A sign that needs a clinician opens When to see a clinician: the sign named, primary care first, a report to bring; quieter signs go in the report, and a sign a clinician has seen can be cleared.",
    decided: "Signs go to primary care and are never interpreted (the brief, Oct 12); one alarm net for notes, symptoms and Ask (Oct 28)."
  }
};

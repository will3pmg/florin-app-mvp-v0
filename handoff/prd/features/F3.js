/* F3 Log symptoms. Shape and limits: README.md; model: F5.js. */
module.exports = {
  id: "F3", name: "Log symptoms",
  priority: "P0", plan: "Free", status: "Decided", depends: "F14",
  why: [
    ["Symptom pills on every BM log were too much. Symptoms move to their own sheet in plus, and the BM log keeps its note.", "Will, Oct 12."],
    ["Symptoms make FloraScore's comfort part, and Insights reads how often they come up against the person's own usual."],
    ["Bloating and a swollen belly are two things: one is felt, one is seen. An evening check catches the day's symptoms people forget to log in the moment.", "GI advisor review, Dec 13 (proposed Dec 17)."]
  ],
  what: "Plus, then Symptoms: pick any of seven symptoms or name your own, then, if the person wants, how strong at its worst and how long it lasted. The time is when it started, and a note is optional. An evening check, at a time the person picks, asks once about the day, and None today is a log of its own. A sign typed into a name or the note opens the clinician note, as a flagged BM does.",
  how: [
    ["Entry point", "Plus: \"Symptoms\", \"Bloating, pain, cramping and more\". It opens \"Log symptoms\" for the day plus is on (today, or the earlier day being caught up)."],
    ["What you're feeling", "\"Pick any\": Bloating, Swollen belly, Belly pain, Cramping, Gas, Nausea, Low energy, each a chip that toggles. An (i) says \"Bloating is how it feels: full or tight. Swollen belly is how it looks: bigger than usual.\" \"Something else\" opens a box, \"Name it\", with Add; the name joins the chips. The person's last three own symptoms show as chips on later logs. A name typed but not added still saves."],
    ["How strong at its worst", "Shown once a symptom is picked: Mild, Moderate, Strong. One strength for the whole entry, optional; tapping it again clears it."],
    ["How long it lasted, and when it started", "Shown once a symptom is picked: Under an hour, A few hours, Most of the day, Still going. Optional. Started: the day (a week back) and the time, now by default; noon on an earlier day."],
    ["Evening check", "Off, or a time the person picks (8:00 PM when turned on at set-up or in Profile). One notification and, from that time, one row on Today: \"Any symptoms today?\" with \"None today\" (one tap, \"Noted: no symptoms today.\" and Undo) and \"Log symptoms\". A day that already has a symptom log gets no notification. None today counts in FloraScore's comfort part as a day with nothing felt, and in Insights as a day read, not a gap."],
    ["Note and the safety line", "Note: \"Anything that came before it? Optional\". Under it, always: \"New for you, or getting stronger? Talk to a clinician. Red blood in your stool, a black stool, loose BMs waking you at night, weight loss you didn't mean, a fever or vomiting that won't stop: start with primary care soon.\""],
    ["Save", "Off until one is picked: \"Pick at least one to save\". \"Save symptoms\", then \"Symptoms saved. Bloating at 7:40 PM.\" with Undo. A sign in a name or the note (\"threw up twice\") opens \"Saved, with a note\" instead (F14)."],
    ["In the lists", "A row reads \"Bloating · Mild · A few hours\"; two or more, \"Bloating and gas\". Tapped: \"Edit symptoms\", \"Save changes\", \"Delete this entry\" (\"Deleted: bloating at 3:10 PM.\", with Undo). Closed half filled: \"Not saved yet. These symptoms will be here when you open it again.\""]
  ],
  howNote: "Example values are the demo's, for Sarah with 12 weeks of logs at 7:40 PM.",
  states: [
    ["Nothing picked", "How strong and How long are hidden, and Save is off with its hint."],
    ["None today", "A one-tap log from the evening check. It shows on Today and History as \"No symptoms\", and a symptom logged later that day replaces it."],
    ["No strength given", "The log saves; its row shows no strength, and Insights and Ask Florin say \"strength not said\", never mild."],
    ["A sign for a clinician", "The clinician note opens in place of the message, with Undo this log (F14)."],
    ["Free", "The same as Member. Logging is free."],
    ["Dark", "The same layout. Every colour comes from the App colour token's Dark value."],
    ["Easy view on", "Plus says \"Something feels off\"; the sheet has big chips, and strength as three big buttons (F17)."]
  ],
  rules: [
    "Symptoms are body symptoms only. Stool words live on the BM: its form, Sudden urge to go, Burning, and the flag for blood, mucus or a black stool.",
    "A symptom without a strength is never called mild.",
    "A sign is named and sent to primary care, never read or interpreted."
  ],
  done: [
    "Plus, Symptoms opens Log symptoms with nothing picked and Save off; tapping Save says \"Pick at least one to save\" and moves focus to the chips.",
    "Picking a symptom shows How strong at its worst and How long it lasted; a log saves with neither.",
    "Something else adds a named chip; a name already there, in any case, reuses it; a name typed and not added saves on Save.",
    "The person's own symptoms, the last three, show as chips on the next log.",
    "With the evening check on, the row shows on Today from its time on a day with no symptom log; None today saves in one tap with Undo, and a later symptom log that day replaces it.",
    "One strength is saved for the whole entry; tapping it again clears it.",
    "Saving shows \"Symptoms saved. <names> at <time>.\" with Undo, and the log shows on Today and History.",
    "A sign in a name or the note (\"threw up twice\", \"I've had a fever since last night\") opens Saved, with a note; \"No fever\" doesn't.",
    "Tapping a symptom log opens Edit symptoms with its values; Delete this entry removes it, with Undo.",
    "Closing a half-filled sheet keeps it for that day and says so."
  ],
  notIn: [
    "A strength for each symptom. One for the entry keeps it to one or two follow-ups.",
    "Stool words as symptoms (loose, hard, urgency, burning, blood, mucus), on the BM; and Greasy or oily, dropped for now.",
    "Weight loss, or tiredness from low iron, as symptoms to log. The GI advisor wasn't sure they belong, and weight loss you didn't intend is a sign for a clinician (F14), read from a note or Apple Health."
  ],
  open: [
    ["Are these the right seven, with Swollen belly next to Bloating?", "Will, with the GI advisor.", "first"],
    ["FloraScore's comfort part counts a symptom logged without a strength like the lightest one. Right?", "Will."]
  ],
  refs: {
    proto: "Screens, Log symptoms.",
    figma: ["Logging", "89-2", "Log symptoms open, with a sign in the note, and saved, each in Light and Dark."],
    code: "refresh-ui.js (RU.sym), refresh-app.js (sym, sym-add, save-sym), refresh-data.js (L.SYMPTOMS, L.STRENGTH, L.LASTED, L.alarmsIn)."
  },
  brief: {
    line: "Pick any of seven symptoms or your own, then how strong and how long, both optional; an evening check asks once about the day.",
    decided: "Symptoms out of the BM log and into plus, with one or two follow-ups (Will, Oct 12). One strength per entry (Oct 14)."
  }
};

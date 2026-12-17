/* F1 Log a BM. Shape and limits: README.md; model: F5.js. */
module.exports = {
  id: "F1", name: "Log a BM",
  priority: "P0", plan: "Free", status: "Decided", depends: "F14",
  why: [
    ["Logging is the habit everything else reads. The current app's slider wasn't intuitive, so a BM is one tap on the closest of seven tiles.", "Will, Oct 12."],
    ["A usual BM takes two taps, plus and a tile, so logging every day stays easy. The details fold behind Add details again: for this app the risk is people not logging, not thin data.", "Will's pick, Quick tiles and form, Nov 7. Details folded: GI advisor review, Dec 13 (proposed Dec 17)."],
    ["Seven plain words of our own, no numbers. Each stores a step from 1 to 7, so a clinician report can show the number once we have a licence.", "Will's pick, Consistency C, Nov 7."]
  ],
  what: "Plus opens on the BM, with seven tiles from Pellets to Watery. After the person's first five BMs, a tile saves at once, with Add details and Undo; before that, a tile opens Log a BM with it picked. The form holds when, the word, the flag row, a folded Add details and a note; a flag for blood, mucus or a black stool opens the clinician note. In Profile a person picks Basic (details folded, the default), Detailed (always open) or their own set.",
  how: [
    ["Plus menu", "BM comes first: \"Tap one to log it now. Add details after.\" Seven tiles, \"Harder\" to \"Looser\", with \"How to pick\". Under them, \"Last BM today: 7:42 AM\"."],
    ["How to pick, the seven words", [
      ["Pellets", "\"Very hard and dry\""],
      ["Hard", "\"One piece, hard and uneven\""],
      ["Firm", "\"One piece, firm\""],
      ["Formed", "\"One piece, soft, holds its shape\""],
      ["Soft", "\"Soft, breaks apart easily\""],
      ["Loose", "\"Very soft, barely holds a shape\""],
      ["Watery", "\"No shape at all\""]
    ]],
    ["One-tap save", "From the fifth BM logged, a tile on plus saves a BM at the current time and closes plus: \"BM saved. Formed at 7:40 PM.\" with Add details and Undo. Add details opens \"Edit BM\" at the details. Today only."],
    ["Log a BM (the form)", "When: the day (a week back) and the time, now by default. Consistency: the tiles, then the picked word's line, \"Loose · Very soft, barely holds a shape\". \"Save BM\" is off until a tile is picked; tapping it says \"Tap the closest one above to save\" and moves focus to the tiles."],
    ["Flag row, always shown", "Under the tiles, never folded, in every logging style: \"Noticed any of these?\" Red blood in the stool, Blood on the paper only, Mucus, Black or tar-like (F14). It is the one detail that changes what Florin does next, so it is never behind a tap."],
    ["Add details, folded", "One row under the flag row: \"Add details\", \"All optional\", a chevron. Picked details show as a count (\"Add details · 2 added\"). Opened in place: How it went: Sudden urge to go, Had to strain, Didn't feel finished, Burning, Woke me up to go (counted for F14's night sign). How long: Under 5 min, 5 to 10 min, Over 10 min. Then the note: \"Anything else? Optional\"."],
    ["Logging style (Profile, F16)", "Basic: as above, the default. Detailed: Add details starts open, as in the Oct 14 build. Choose your own: the person turns each detail on or off, and only those show, open. The tiles, the flag row and the note show in all three."],
    ["A flag or a sign", "Ticking a flag adds \"After you save, we'll show when to talk to a clinician. Florin won't try to read this.\" Saving with a flag, or a note that names a sign (\"It looked like tar\"), opens \"Saved, with a note\" in place of the message (F14)."],
    ["After saving", "The sheet closes, the log shows on Today and History with focus on it, and the message reads \"BM saved. Loose at 7:40 PM.\" with Undo. A BM on a No BM day replaces it: \"It replaces No BM today.\" A flag shows on the row as \"Noted: blood\"."],
    ["Edit and delete", "Tapping a log opens \"Edit BM\" with \"Save changes\" and \"Delete this BM\" (\"Deleted: BM at 7:42 AM.\", with Undo). Closing a half-filled form keeps it for that day: \"Not saved yet. This BM will be here when you open it again.\""]
  ],
  howNote: "Example values are the demo's, for Sarah with 12 weeks of logs at 7:40 PM. Every time and word comes from the person's own log.",
  states: [
    ["First five BMs", "A tile opens Log a BM with it picked, and plus says \"Tap the closest one, then Save. Details are optional.\""],
    ["An earlier day", "A tile always opens the form, for that day, its time set to the middle of the person's usual window (8 AM before day 14). See F2."],
    ["A sign for a clinician", "The clinician note opens in place of the message, with Undo this log (F14)."],
    ["Detailed, or a set of your own", "Add details is open from the start, or only the details turned on in Profile show, open. Free and Member are the same: logging is free."],
    ["Dark", "The same layout. Every colour comes from the App colour token's Dark value."],
    ["Easy view on", "Plus is big labelled buttons, \"I had a BM\" first, and the form is four steps, one question each (F17). After five BMs a word still saves in one tap."]
  ],
  rules: [
    "The tiles show words only. Each BM stores its step, 1 to 7; no number or scale name is ever on screen. Its group (Harder, steps 1 and 2; Middle, 3 to 5; Looser, 6 and 7) is worked out from the step for summaries and the clinician report, never stored or picked apart.",
    "A flag or a sign is named and sent to primary care, never read or interpreted, and never in red.",
    "A one-tap save happens only for today and only after five BMs; every other BM goes through Save."
  ],
  done: [
    "Plus opens with the BM first and seven tiles, Pellets to Watery, in that order.",
    "With fewer than five BMs logged in all, a tile opens Log a BM with that tile picked; from the fifth, a tile saves at once and plus closes.",
    "The one-tap message names the word and the time; Undo removes the BM, and Add details opens Edit BM at the details.",
    "Save BM stays off until a tile is picked, and then saves with nothing else filled in; tapped while off, it shows the hint and moves focus to the tiles.",
    "Saving with Blood, Mucus or Black or tar-like, or a note like \"It looked like tar\", opens Saved, with a note. \"After black coffee\" doesn't.",
    "A BM saved on a day with No BM replaces it, and the message says so.",
    "Tapping a log opens Edit BM with its values; changing the day moves it; Delete this BM removes it, with Undo.",
    "Closing a half-filled form keeps it for that day, says so, and opening Log a BM on that day again restores it.",
    "In Basic, Add details is folded and the flag row is open; opening Add details keeps the scroll on it, and picked details show as a count when it is folded again.",
    "Every tile is at least 44 by 44, and a screen reader hears its word and line (\"Formed: One piece, soft, holds its shape\")."
  ],
  notIn: [
    "Numbers 1 to 7 on the tiles (Consistency A): it needs a licence. Today's five words (B): Hard and Loose each cover two kinds, so a shift can be missed.",
    "Full form only, every BM through the form: more taps for every BM, and people who find logging slow log less.",
    "Odor, a field from the sensor era."
  ],
  open: [
    ["Add time buttons to the \"BM saved\" message (Just now, 30 min ago, 1 hr ago, Earlier), so a late one-tap log gets its time? Recommended, not built.", "Will."],
    ["Which logging style does a new person start on: Basic, as proposed, or asked once at set-up?", "Will.", "first"]
  ],
  refs: {
    proto: "Screens, Plus menu; Log a BM; Log a BM, details filled in; How to pick (i); After a flagged BM.",
    figma: ["Logging", "89-2", "plus, the one-tap save, Log a BM (five states) and the flag note, each in Light and Dark."],
    code: "refresh-ui.js (RU.plus, RU.formTiles, RU.bm, RU.guide), refresh-app.js (quick-bm, save-bm), refresh-data.js (L.TYPES, L.formName, L.alarmsIn)."
  },
  brief: {
    line: "Plus, then the closest of seven tiles; after five BMs, that one tap saves it.",
    decided: "Consistency C and Quick tiles and form, Will's picks (Nov 7). Details under the tiles (Will, Oct 14); proposed Dec 17 after the GI advisor review: details folded again, the flag row always open, and a logging style in Profile."
  }
};

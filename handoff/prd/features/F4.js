/* F4 Log a meal, with a photo of a meal for members. Shape and limits: README.md; model: F5.js. */
module.exports = {
  id: "F4", name: "Log a meal",
  priority: "P1", plan: "Free; photo Member", status: "Decided", depends: "F12, F18",
  why: [
    ["People tend to write meals down only on days with symptoms, which makes everyday foods look linked to them. Logging a meal has to be quick enough for ordinary days too.", "Will, Oct 14."],
    ["One box for the whole day, said or typed, is the least effort.", "Will's pick, Quick, voice or text, Nov 7."],
    ["A photo saves typing: Florin lists the foods it sees, and the person checks them.", "Will, Nov 7, membership only."]
  ],
  what: "The meal row in plus opens one box for the day with a big microphone: say or type what you ate, and Florin picks out the foods it counts. With membership, Add a photo lists the foods in a photo as chips to check before saving. Meals never move FloraScore; Insights looks at them for possible patterns once they're logged on most days (F12).",
  how: [
    ["Entry point", "Plus: \"What you ate\", \"Say it or type it\". The sheet, \"What you ate\": \"The whole day in one go is enough. Florin picks out the foods.\""],
    ["Voice", "A big microphone: \"Tap and say what you ate\", \"Listening\" while on (a tap stops it), then \"Got it. Change anything below.\" The words land in the box as they're said, after anything already there, and its label turns from \"Or type it\" to \"What you said\"."],
    ["The box", "Placeholder \"For example: oatmeal and coffee, a chicken salad, pizza for dinner\". Under it, Counted: each food Florin recognizes, with its count, \"Pizza · 26 in 90 days\". Florin knows a list of foods and their other names (porridge counts as oatmeal, a latte as coffee)."],
    ["What the count says", [
      ["No food yet", "\"Florin counts each food it recognizes. Once one comes up 5 times in 90 days, Insights can look for a possible pattern in what tends to follow it.\""],
      ["A food at 5", "\"Pizza has now come up 5 times in 90 days. Insights can look for a possible pattern in what tends to follow it.\""],
      ["Some under 5", "\"At 5 times in 90 days, Insights can look for a possible pattern.\""],
      ["All at 5 or more", "\"Insights already looks at these foods for possible patterns.\""],
      ["Meals on few days", "\"Florin counts these foods. Patterns need meals on most days, ordinary days too.\""]
    ]],
    ["Save", "When: the day (a week back) and the time, now by default (8:30 PM on an earlier day). Save is off until there's text: \"Say it or type it, then save\". \"Save what you ate\", then \"Saved what you ate today. 1 food counted.\" (or \"No foods counted from it.\"), with Undo."],
    ["A photo, members", "Above the box: \"Add a photo\", \"Florin picks out the foods for you to check\", opening the phone's camera or library. \"A photo of your meal\" shows it with \"Reading your photo\" and Stop, then \"Read from your photo. Check each one.\" and \"Florin sends the photo once to read it and doesn't keep it. Only the foods you confirm are saved.\""],
    ["Checking the foods", "\"Is this what you had?\": a chip per food, all kept, \"Tap one to take it out. Add anything Florin missed.\", and \"Something else\". \"Which meal\": Breakfast, Lunch, Dinner, Snack or drink, from the time until picked (\"From the time. Pick another if it was.\"). Then the time. Save names the meal: \"Save dinner\", then \"Dinner saved. 7:40 PM.\""],
    ["Reading the photo", "One call to the model, asking for plain food names only: no amounts, brands or health words, and nothing about good or bad. Anything it can't name is counted (\"Florin couldn't tell what one thing was. Add it if you know.\"), never guessed. The app checks each name again: a judgement word is taken out (\"healthy salmon\" is salmon), and a name with a number, an amount or a sign word is left out and counted."]
  ],
  howNote: "Example values are the demo's (Sarah, 12 weeks, 7:40 PM). The demo plays a sample for the microphone and with Use a sample photo; the app uses the real ones.",
  states: [
    ["Meals on few days", "With meals on under 6 in 10 of the days logged in the last 90, the count says patterns need meals on most days (F12)."],
    ["Photo not read", "\"Florin didn't find a food or drink in this photo. Add what you had.\", or \"This photo couldn't be read. Add what you had, or close this and pick another photo.\" The box to add a food opens."],
    ["Editing", "\"Edit what you ate\", \"Save changes\", \"Delete this entry\". No photo row."],
    ["Free", "Saying or typing stays free. Add a photo reads \"With Florin membership\" with a lock, and opens the paywall headed \"Log a meal from a photo\", which lists the photo."],
    ["Dark", "The same layout. Every colour comes from the App colour token's Dark value."],
    ["Easy view on", "Plus says \"What I ate\". With Easy view's voice first on, the sheet starts listening as it opens (F17)."]
  ],
  rules: [
    "One food matcher counts typed, said and photo meals alike, so a food counts the same however it was logged.",
    "Meals never move FloraScore, and nothing calls a food good or bad.",
    "Nothing from a photo is saved before Save, and only the foods the person kept."
  ],
  done: [
    "Plus, What you ate opens the sheet with the box empty and Save off.",
    "The microphone puts what's said into the box, after anything typed, and the label reads What you said.",
    "Typing \"pizza for dinner\" shows Counted: Pizza with its 90-day count before saving; \"porridge\" counts as oatmeal.",
    "Saving says how many foods were counted, or \"No foods counted from it.\", with Undo, and the log shows on Today and History.",
    "With meals on fewer than 6 in 10 logged days, the count says patterns need meals on most days.",
    "A member's Add a photo opens the phone's camera or library; on Free it shows the lock and opens the paywall.",
    "The photo sheet lists every food as a kept chip; a tap takes one out, Something else adds one, and Save is off with none kept.",
    "Which meal follows the time until picked, and Save saves a meal of that kind at that time.",
    "No chip shows a number, an amount or a judgement word: a reply of \"healthy salmon\" shows as Salmon.",
    "Closing the photo sheet lets the photo go and saves nothing."
  ],
  notIn: [
    "One meal at a time (pick the meal, type it, set its time) as the default: more steps for every meal, so fewer get logged.",
    "Amounts, calories or nutrition, from a photo or anywhere.",
    "A nudge for a missing meal. Meals aren't expected every day (Will, Oct 14)."
  ],
  open: [
    ["Keep the photo with the log, for the person's own record, or never keep it, as built?", "Will."],
    ["The day's box has no meal times. Add a one-tap \"Dinner after 8 PM?\" when the person mentions dinner? Recommended, not built.", "Will."]
  ],
  refs: {
    proto: "Screens, Log what you ate; What you ate, said; A photo of a meal; A photo of a meal, free.",
    figma: ["Logging", "89-2", "What you ate (open, typed, said) and the photo (member and Free), each in Light and Dark. The paywall is on Membership, 88-2."],
    code: "refresh-ui.js (RU.mealQuick, RU.mealCount), refresh-photo.js, refresh-data.js (L.matchFoods, L.MEAL_COVER)."
  },
  brief: {
    line: "One box for the day, said or typed; members can add a photo and check the foods it finds.",
    decided: "Quick, voice or text, and a photo of a meal for members: Will's picks (Nov 7)."
  }
};

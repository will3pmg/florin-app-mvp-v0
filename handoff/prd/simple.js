/* The simple PRD: each feature in the shape of Adam's MVP App Project Plan (Feb 2026), its priority and plan, a few
   bullets, then one paragraph on how it works and why, and the one question still open. Read by build-simple.js.
   The full PRDs (features/F1.js to F19.js) keep the screens, copy and acceptance criteria; each feature here links to
   its PRD in the plain Google Doc, by the heading ids that Doc was given on import (FULL_IDS). Copy follows CLAUDE.md. */

const FULL_DOC = "https://docs.google.com/document/d/14WtDNO-hlExvq42KG36-zXLiYvPq65Edwo5c38-HWf0/edit";
const FULL_IDS = {
  F1: "h.7juu6hedi22j", F2: "h.vx7581mjran3", F3: "h.bti38zxso1xy", F4: "h.wtfwru3wmzs9", F5: "h.wf3lxsj8vx2t",
  F6: "h.mioe2cfyly3g", F7: "h.9p9mx6tjbp9z", F8: "h.a35tisbyvt9m", F9: "h.koyhz9noaywf", F10: "h.e8q8omhdv4a9",
  F11: "h.d4okp1nc6b37", F12: "h.7x183mocmgnx", F13: "h.3q4apc4wwwy", F14: "h.22ra5ikbbnhp", F15: "h.1pozvbf44787",
  F16: "h.3gq4ljvnnwzx", F17: "h.h8aseiervagi", F18: "h.rgzl1zejmzkb", F19: "h.xa4dl1errzsf"
};

const OVERVIEW = {
  purpose: "The Florin app refresh is today's app, the one that ships without hardware. People log BMs, symptoms, " +
    "meals and a weekly check-in by hand, and FloraScore is built from those logs. There is no sensor and no gas data " +
    "in this version. Every reading is against the person's own usual, which Florin learns from their logs by day 14.",
  goals: [
    "Simplify logging: a usual BM in two taps, symptoms on their own sheet, no slider and no forced weekly report.",
    "Rethink the data: easy to read, with an obvious way to go deeper behind every card.",
    "One weekly reason to come back: a short check-in that never blocks anything."
  ],
  inScope: "The 19 features below, on iOS and Android, in Light and Dark, with Free and a membership.",
  outScope: [
    "Sensor or gas data, and any score built from it.",
    "Connecting Oura or a cycle app (shown as Not connected). Apple Health connects read only for weight, cycle and workouts, as context (proposed Dec 17).",
    "Building the clinician report's PDF. Its one-page design is proposed in claude/Florin clinician report.md (Dec 17).",
    "A price, and the stores' purchase, restore and cancel flows."
  ]
};

/* [lead, rest] */
const RULES = [
  ["Against the person's own usual,", " never anyone else's, and never good or bad."],
  ["No diagnosis, prediction or treatment.", " Signs that need a clinician go to primary care in a Teal note, never interpreted."],
  ["Plum is the usual, Gold a shift, Teal context.", " No red, no green."],
  ["A day with nothing logged is never a zero.", " It is its date alone."],
  ["Every number is worked out from the logs,", " never typed into copy."],
  ["Our own words", " for consistency and the check-in. No licensed clinical scale is named or adapted."]
];

const ORDER = [
  ["P0", "ships first", ["F1", "F2", "F3", "F5", "F6", "F7", "F14", "F15", "F18", "F19"]],
  ["P1", "next", ["F4", "F8", "F9", "F10", "F11", "F13", "F16", "F17"]],
  ["P2", "after", ["F12"]]
];

/* [group, [{ id, name, pr, plan, bullets, para, open }]] */
const GROUPS = [
  ["Logging", [
    {
      id: "F1", name: "Log a BM", pr: "P0", plan: "Free",
      bullets: [
        "Plus opens on seven tiles, Pellets to Watery, in our own words.",
        "After five BMs, a tile saves at once, with Add details and Undo.",
        "A short form: the time, the word, the flag row, Add details (folded) and a note.",
        "A flag for blood, mucus or a black stool opens the clinician note (F14).",
        "Profile sets the logging style: Basic (the default), Detailed or Choose your own."
      ],
      para: "Logging is the habit everything else reads, so a usual BM takes two taps: plus, then the closest of seven " +
        "tiles. The current app's slider wasn't intuitive (Will, Oct 12). Each tile is a plain word with a one-line " +
        "hint, and each BM stores a step from 1 to 7, so a clinician report can show the number later; no number or " +
        "scale name is ever on screen. Summaries and the clinician report read the steps in three groups (Harder, " +
        "Middle, Looser), as our GI advisor reads them in clinic; the person's usual stays read on all seven. Until the person has logged five BMs, a tile opens the form with that word " +
        "picked, so they learn the words first. The form holds the day and time (now by default, up to a week back), " +
        "the word, the flag row (always open), Add details (folded: how it went, how long) and a note. Our GI advisor's " +
        "read (Dec 13): the risk is people not logging, not thin data, so extra fields stay optional and out of the way. " +
        "Tapping a log opens it to edit or delete, with Undo.",
      open: "Does a new person start on Basic, or pick a logging style at set-up?"
    },
    {
      id: "F2", name: "No BM, and earlier days", pr: "P0", plan: "Free",
      bullets: [
        "No BM is a log of its own, one tap with Undo.",
        "On today from 5 PM, and on a past day at any hour.",
        "A BM logged later that day replaces it.",
        "Plus also logs for an earlier day, up to a week back."
      ],
      para: "A day with nothing logged is unknown: no BM, or nothing written down. A No BM log tells the two apart, " +
        "so the day counts as zero BMs instead of a gap. FloraScore needs a BM, or No BM, on 2 of the last 3 days, " +
        "and for someone who goes once or twice a week most days are No BM days (Will, Nov 12). A day holds BMs or " +
        "one No BM, never both. People also log late, so plus ends with Log for an earlier day: pick one of the last " +
        "7 days, then log as you would today. Plus always opens on today, so a BM that just happened is never filed " +
        "on the wrong day.",
      open: "For someone who goes once or twice a week, should onboarding ask how often they go and offer a nightly " +
        "No BM reminder?"
    },
    {
      id: "F3", name: "Log symptoms", pr: "P0", plan: "Free",
      bullets: [
        "Its own sheet in plus, apart from the BM log.",
        "Seven symptoms as chips, Bloating and Swollen belly apart, or the person names their own.",
        "Optional: how strong at its worst, how long it lasted, and a note.",
        "An evening check at a time the person picks: None today in one tap, or Log symptoms.",
        "A sign typed in a name or the note opens the clinician note (F14)."
      ],
      para: "Symptom pills on every BM log were too much (Will, Oct 12), so symptoms move to their own sheet. The " +
        "person picks any of Bloating, Swollen belly, Belly pain, Cramping, Gas, Nausea and Low energy, or adds their own, then, if " +
        "they want, one strength for the entry (Mild, Moderate or Strong) and how long it lasted. The time is when it " +
        "started. Symptoms make FloraScore's comfort part and Insights' Symptoms card. A symptom saved without a " +
        "strength is never called mild. Stool words (loose, urgency, blood) stay on the BM, not here. An evening check " +
        "(GI advisor review, Dec 13) catches what wasn't logged in the moment, and None today makes a day without " +
        "symptoms a reading instead of a gap.",
      open: "Are these the right seven symptoms?"
    },
    {
      id: "F4", name: "Log a meal", pr: "P1", plan: "Free; photo Member",
      bullets: [
        "One box for the whole day, said or typed.",
        "Florin picks out the foods it counts and shows each food's count.",
        "Members can add a photo: the foods it sees are chips to check before saving.",
        "Meals never move FloraScore."
      ],
      para: "People tend to write meals down only on days with symptoms, which makes everyday foods look linked to " +
        "them (Will, Oct 14). So logging a meal has to be quick enough for ordinary days: one box for the day with a " +
        "big microphone (\"oatmeal and coffee, a chicken salad, pizza for dinner\") and Save. Florin counts each food " +
        "it recognizes the same way, whether typed, said or from a photo. With membership, a photo is read for plain " +
        "food names only (no amounts, no good or bad), and nothing is saved until the person checks the list and taps " +
        "Save. Insights looks for possible patterns only once meals are logged on most days (F12).",
      open: "Keep the photo with the log, for the person's own record, or never keep it, as built?"
    }
  ]],
  ["Today and the score", [
    {
      id: "F5", name: "Today (Home)", pr: "P0", plan: "Free",
      bullets: [
        "A FloraScore strip at the top, read against the person's usual range.",
        "This week as a row of seven days, any day one tap away.",
        "The day picked, with its logs one line each.",
        "The check-in as one row when it's due."
      ],
      para: "People open the app to log and to get around, so Today keeps this week in view and the score always at " +
        "the top (Will's pick, Compact, Nov 5). The strip shows today's FloraScore, the week's change in one sentence " +
        "and a thin bar of the usual range, and opens FloraScore's page. Each day in the week carries its mark: Plum " +
        "within the usual, Gold outside it, Teal for a log noted for a clinician, and a day with nothing logged is " +
        "just its date (Will, Nov 12: no Add button on each blank day). Tapping a day shows its reading and logs, and " +
        "plus then offers to log for that day. No streaks.",
      open: "Is a Gold ring, with the day's line a tap away, enough without a sentence on what stood out?"
    },
    {
      id: "F6", name: "Your usual", pr: "P0", plan: "Free",
      bullets: [
        "Learned from the person's own logs on day 14.",
        "A window for the first BM, a count a day and a run of forms.",
        "Every day reads as within the usual, outside it, or not counted.",
        "No screen of its own: it is in every mark, card and answer."
      ],
      para: "Florin never compares a person with anyone else. A first BM at 9 AM, or two a day, can be one person's " +
        "usual, so every reading in the app is against their own logs. Days 1 to 13 are logged but not read. On day " +
        "14 Florin sets the usual window (the 10th to 75th percentile of first BM times, to the quarter hour), the " +
        "usual count (the 10th to 90th percentile of BMs a day) and the usual forms (the narrowest run of words that " +
        "holds 8 in 10 BMs). Once set, it doesn't move when a recent day is logged or edited. One set of facts feeds " +
        "Today, History, Insights, FloraScore and Ask Florin, so they always agree. App copy never names a statistic.",
      open: "Which days set the usual on day 14, and should it be learned again later?"
    },
    {
      id: "F7", name: "FloraScore", pr: "P0", plan: "Free; why it moved Member",
      bullets: [
        "One number, 0 to 100, from four logged parts: timing, how often, form and comfort.",
        "It blends the last 3 days that have a BM or No BM logged, and needs 2.",
        "Read against the person's own usual range, never a grade.",
        "Members see what moved it this week."
      ],
      para: "FloraScore is the one number to check, built only from what the person logs; meals never count. Each " +
        "logged day scores the four parts, weighted timing 30, how often 25, form 25 and comfort 20, and the score " +
        "is their mean over the days among the last 3 that have a BM or No BM. With fewer than 2 such days, or before " +
        "day 14, there is no score, and every screen says why in the same line. The usual range is the 15th to 85th " +
        "percentile of the person's daily scores when the usual is set, and the score is only ever in it, a little " +
        "above or below it, or above or below it. FloraScore is never Gold. It shows on Today's strip, as the big " +
        "ring on Insights and on its own page.",
      open: "Approve the four parts, their weights and the name \"FloraScore, from your logs\"?"
    }
  ]],
  ["Looking back", [
    {
      id: "F8", name: "History", pr: "P1", plan: "Free",
      bullets: [
        "A month of day marks, Monday first, with arrows between months.",
        "A tapped day shows its reading and logs, as a list would.",
        "Filters for one kind of log.",
        "Members can make a report for a clinician from the top."
      ],
      para: "One screen a month replaces a long scroll, so gaps and days outside the usual show at a glance (Will's " +
        "pick, Calendar, Nov 7). A day is drawn the same way here as on Today and Insights. The day picked shows its " +
        "one-line reading, its logs and a way to add to it; a blank day offers Add to this day only once it's picked. " +
        "A line under the month sums its days, and a next step points to the latest blank day of the past week. " +
        "Every day is a tab for the keyboard and screen readers. On Free, days before the last 7 are logged but not " +
        "read.",
      open: "A past day with a sign is a Teal ring here but still reads \"Within your usual\" under the calendar. " +
        "Should every surface mark it, and should it leave the counts?"
    },
    {
      id: "F9", name: "Weekly check-in", pr: "P1", plan: "Free",
      bullets: [
        "Four one-tap questions about the last 7 days, about a minute.",
        "Due on a day and time the person picks; Sunday evening to start.",
        "Each answer is shown against the person's first three check-ins.",
        "Free on both plans, can be skipped, and never blocks logging or Insights."
      ],
      para: "Today's app forces the weekly report through symptom tracking, and again through Insights. The check-in " +
        "stands on its own (Will, Oct 12: \"Decouple it.\") and is the one place Florin asks how the week felt. The " +
        "four questions are our own words, with answers such as None, A little, Some and A lot. There is no score, " +
        "total or severity label: each answer is about the same as the first weeks, in Plum, or has moved and which " +
        "way, in Gold. An optional last step takes tags such as Travel, Stress and Short nights. When it's due, it is " +
        "one row on Today with Start and Skip; half done, it picks up where the person left off.",
      open: "Should a person be able to turn it off themselves, in Profile?"
    },
    {
      id: "F10", name: "Insights", pr: "P1", plan: "7 days Free; 30 and 90 Member",
      bullets: [
        "One card per question, over 7, 30 or 90 days picked once at the top.",
        "FloraScore's big ring first, then Trend, Your days, Timing, Frequency, Form, Symptoms, Check-in and Patterns.",
        "Each card has Ask about this and a link to its detail page.",
        "Timing and Frequency end on a note of the days outside the usual.",
        "Form adds a strip of the three groups, Harder, Middle and Looser, under its bars."
      ],
      para: "The brief's second goal is data that's easy to read, with an obvious way to go deeper. Insights answers " +
        "one question per card, each against the person's own usual, and every card reads the same facts, so cards, " +
        "notes and detail pages agree. Will picked each card's look (Nov 5 to 8): FloraScore as the big ring, " +
        "Oura-style cards for Timing, Form, Symptoms and the check-in, a stacked chart for Frequency, and Florin " +
        "charts for the rest. Card names are a word or two, and the range is said only at the top. Timing ends on a " +
        "note such as \"7 of 28 mornings were outside your window: 5 later, 2 earlier. Mornings like these came about " +
        "as often as usual.\" In every chart the usual is Plum, a shift Gold, and a blank day is drawn as nothing.",
      open: null
    },
    {
      id: "F11", name: "Insight details", pr: "P1", plan: "Member",
      bullets: [
        "A page behind each card, at the range picked on Insights.",
        "A state word and one sentence, then the parts that make the reading.",
        "A day by day chart to scrub, and how this stretch compares with the one before.",
        "It follows the phone's theme."
      ],
      para: "A card says what; its page says why (Will, Nov 7: Oura's depth behind each card, in Florin's own design, " +
        "not fixed to dark). Each page opens on the reading, a state word (\"In your usual window\") and a sentence, " +
        "then the contributors: a row per part, with the usual as a band and a marker for now. A chart with a " +
        "scrubber picks any day by a tap, a drag or the arrow keys, and shows that day's reading and line. Against " +
        "the stretch before, it says what changed in counts. A page reads the same facts as its card, so the numbers " +
        "always match. FloraScore's page shows its four parts, each opening its own page.",
      open: "On the Symptoms page, should a picked day also show what was eaten the day before?"
    },
    {
      id: "F12", name: "Patterns and the food check", pr: "P2", plan: "Member",
      bullets: [
        "What tends to follow a food or a late dinner in the last 90 days.",
        "Only patterns that hold most of the time and far more often than on other days.",
        "Always said as seen together, never as cause.",
        "Held back when meals are logged on fewer than 6 in 10 logged days, with a 14-day food check offered instead."
      ],
      para: "People want to know whether a food tends to come before a change. Florin compares the mornings and days " +
        "after a food with the person's other days, for foods logged 5 or more times. The bar is high on purpose, " +
        "since twenty or more checks at once would name foods by chance: a pattern shows when it held 5 or more " +
        "times, on 6 in 10 or more of them, and passes a one-sided binomial test at 1 in 100. Meals written down only " +
        "on bad days leave nothing ordinary to compare with (Will, Oct 14), so below the meal logging line patterns " +
        "are held back and the card says why. What it suggests is a way to test, never to avoid a food.",
      open: "The food check is designed only as far as its Start button. What does each day ask, and what does day 14 " +
        "show?"
    }
  ]],
  ["Help", [
    {
      id: "F13", name: "Ask Florin", pr: "P1", plan: "Member; 1 answer a week Free",
      bullets: [
        "A chat that answers from the person's own logs, against their usual.",
        "Ask about this on any Insights card opens it with that card's numbers.",
        "Short turns: what it looked at, a few lines, then one bold question to go further.",
        "Signs, and requests to diagnose, dose or predict, get fixed answers."
      ],
      para: "People want to ask about their own numbers in plain words (Will, Oct 12: \"Add chat.\"). Every question " +
        "runs in a fixed order: the sign net first (F14), then fixed redirects for diagnose, dose or predict, then the " +
        "model, then a check. The model gets a packet of facts worked out from the logs and may only use those " +
        "numbers; a reply that fails the 22 claims rules, or Ask's own, is replaced by an answer worked out from the " +
        "logs. Turns are short and end on one question (Will, Nov 5). On Free, one answer a week, and a question " +
        "about seeing a doctor is always answered (Will, Nov 7). Ask Florin never takes a doctor's title, reassures, " +
        "judges or names a cause.",
      open: "On Free, what shows once the week's answer is used, and does a redirect count as that answer?"
    },
    {
      id: "F14", name: "Signs for a clinician", pr: "P0", plan: "Free; report Member",
      bullets: [
        "Red blood in the stool or a black stool, loose BMs waking someone 3 of 7 nights, or weight loss they didn't mean opens When to see a clinician.",
        "Blood on the paper only and mucus go in the report, with no sheet.",
        "A sign a clinician has looked at can be cleared, so it stops prompting.",
        "For the rest of that day, Today leads with a Teal note and today is read against nothing.",
        "Never interpreted, never red, never sent to the model."
      ],
      para: "Some signs need a person, not an app. One net reads every place a person writes (a BM's note, a symptom " +
        "log and an Ask question) and names six signs: blood, a black or tar-like stool, a fever, vomiting that won't " +
        "stop, weight loss, and waking at night to go. \"No blood\" clears it; \"Not sure if that was blood\" doesn't. " +
        "A reading next to a sign would look like an interpretation, so a flagged today has no within, no shift and " +
        "no count anywhere; FloraScore keeps its number and says \"Not read against your usual today\". Earlier " +
        "flagged days keep their reading and a Teal mark. Signs are never locked behind membership. Our GI advisor " +
        "(Dec 13) named which signs prompt now and which go in the report, asked for prompts at any age, and for a " +
        "way to clear a sign once a clinician has found its cause.",
      open: "The thresholds are the advisor's to set: how many nights, what weight drop, which signs can be cleared."
    }
  ]],
  ["Account", [
    {
      id: "F15", name: "Onboarding", pr: "P0", plan: "Free",
      bullets: [
        "Nine short steps, about two minutes, every one skippable.",
        "Name, what brings you, your gut history, goals, periods, reminders, and what Florin is and isn't.",
        "Gut history asks what a clinician has diagnosed, and what tests, for the report; IBS isn't asked on its own.",
        "It ends on Today, day 1 of 14.",
        "Every answer shows, and can be changed, in Profile."
      ],
      para: "People should be logging within two minutes, so set-up asks only what changes the app on day 1 (Will's " +
        "pick, Short, Nov 7). Today's app asks 14 questions before anyone logs, and some of its words break Florin's " +
        "rules. Our GI advisor (Dec 13) noted that asking about IBS by name can be fraught, so one optional step asks " +
        "what a clinician has diagnosed and which tests the person has had, for the report. " +
        "Answers are the person's own words: Florin never labels or diagnoses from them, and goals say what " +
        "Florin does, not an outcome. Step 7 says what Florin is (a wellness app read against your own usual, not a " +
        "medical device) and names the signs that go to primary care first, in a Teal note. Weight isn't asked. " +
        "Research sharing is a switch in Profile, off by default. The Larger text switch is on the first and last " +
        "steps.",
      open: "Is the BM reminder worth a step on day 1?"
    },
    {
      id: "F16", name: "Profile and settings", pr: "P1", plan: "Free",
      bullets: [
        "Opens from the avatar on Today.",
        "The person's usual, set-up answers, reminders, how they log, display, membership and their data.",
        "How they log includes BM details: Basic, Detailed or Choose your own; and the evening symptom check.",
        "Export the logs, or delete them or the account, with a clear sheet first.",
        "Apple Health connects read only: weight for the weight-loss sign, cycle and workouts as context."
      ],
      para: "People own their data: they can see what Florin has learned, change any answer, export their logs, or " +
        "delete them and leave cleanly. The top shows the person's usual as Florin knows it (window, count, forms and " +
        "FloraScore's range). Each set-up answer reopens its step. Reminders, the check-in day, how they log a BM, " +
        "the meal sheet, larger text and the theme are their own choices. Delete always asks first, names what goes " +
        "by kind and count, and is never red; Keep is the focused button. Research sharing stays off unless turned " +
        "on, and name and email never go with shared logs. This replaces the current profile's red Delete, Demo " +
        "Settings card and Update Health Survey button.",
      open: "Should a person pick how they log, or should Florin pick one way for everyone?"
    },
    {
      id: "F17", name: "Easy view", pr: "P1", plan: "Free",
      bullets: [
        "One setting, \"Larger text and simpler screens\", off by default.",
        "Text about a third larger, controls 56px or more, every icon with its word.",
        "Today is one sentence, a big FloraScore and three big buttons.",
        "A BM in four short steps; Insights folds under Today as Your weeks."
      ],
      para: "Small type, many cards and charts are hard with reading glasses or a shaky hand (Will, Oct 27). Easy " +
        "view is the same app underneath: the same logs, numbers and rules as Standard, so switching loses nothing, " +
        "and Standard stays the default (Will's pick, Nov 7). Plus becomes big labelled buttons in one column, \"I " +
        "had a BM\" first. A BM is one question a screen: what it looked like, when, anything else, then Save. The " +
        "usual, FloraScore and the signs note are never simplified away. Its own settings page, from Profile, sets " +
        "the text size, fewer cards on Today, voice first for meals and less motion.",
      open: "Offer Easy view when the phone's own text is set large, as well as at set-up and in Profile?"
    },
    {
      id: "F18", name: "Membership", pr: "P0", plan: null,
      bullets: [
        "Free keeps logging, Today, FloraScore, the check-in, History and 7 days of Insights.",
        "Membership adds why the score moved, 30 and 90 days, detail pages, patterns, Ask Florin, the clinician " +
          "report and a photo of a meal.",
        "One paywall, titled for where the person tapped.",
        "Teasers blur the person's own result and never show made-up content."
      ],
      para: "Free keeps the daily habit whole; membership adds the explaining: why, over longer stretches, and what " +
        "tends to go together (Will, Oct 14). Every locked control shows a lock and opens the same sheet, whose title " +
        "says what it unlocks (\"See 30 and 90 days\"). People see their own numbers before they're asked to pay: a " +
        "teaser is their own result, blurred, with one button. No countdowns, no hype and no made-up price; until a " +
        "price is set, it says \"Membership price set at launch\". Signs for a clinician are never locked. Purchase, " +
        "restore and cancel are the stores' own flows.",
      open: "What does membership cost? The decisions sheet suggests under $10 a month."
    }
  ]],
  ["Foundation", [
    {
      id: "F19", name: "Design system", pr: "P0", plan: null,
      bullets: [
        "Six brand colours and the tokens derived from them, in Light and Dark.",
        "One spacing scale and one radius scale, and fixed control heights.",
        "Three typefaces: DM Sans, Lora and Space Mono.",
        "DESIGN.md is the written source; Figma holds the same as variables."
      ],
      para: "One source for both themes and every screen, so a change to a colour or a step repaints the whole app. " +
        "Colour carries meaning: Plum is the person's usual (Ray on dark), Gold a shift and Teal context, with no red " +
        "or green, so a stray colour would say something about a person's data. No hex in code but the six brand " +
        "colours, and no spacing off the 4px scale. Charts draw the reading in Forest, the usual as a Plum band and a " +
        "shift in Gold, and never use dashed lines. The Ask button is one component, B Compact. Text meets 4.5:1 " +
        "contrast, focus rings are Teal, and colour is never the only cue.",
      open: "The week draws a day as a ring, and the calendar, History and Easy draw a filled circle. One mark for " +
        "every screen?"
    }
  ]]
];

module.exports = { FULL_DOC, FULL_IDS, OVERVIEW, RULES, ORDER, GROUPS };

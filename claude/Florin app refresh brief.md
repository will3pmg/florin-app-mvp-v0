# Florin app refresh: workshop brief

October 12, 2026. Handoff from the brand studio chat to a new chat for the app workshop. Read this first, then `claude/Florin app refresh research.md`, then `claude/Florin DESIGN.md`.

## What we're doing

Refresh today's app, the one that ships without hardware. People log manually. There is no gas or VOC data in this version, so no FloraScore built from sensor readings.

Two goals.

- **Simplify logging.** Fewer symptom pills, no forced weekly report, no slider for logging a BM.
- **Rethink the data visualization.** Modern, balanced between health and wellness and science, easy to read, and obvious how to dive deeper. Learn from Oura and Function Health.

## Will's notes (Oct 12)

- Logging defaults to a BM, with options for a weekly check-in, symptoms and meals.
- The extra symptom pills on every logging interaction are too much. Symptoms move out of the BM log; the BM log keeps notes.
- No tips or blog links for now.
- Weekly reporting is forced through the symptom-tracking flow today, and again every time you go through Insights. Decouple it.
- "Log a symptom" goes inside the plus button.
- The BM slider isn't intuitive. Rethink it.
- The plus button opens a submenu: BM, Symptoms, Meal.
  - Meal: free text, with options for breakfast, lunch, dinner and other.
  - Symptoms: the pills and their follow-up questions.
- "How do we do the surveys?" (answered below as a proposal)
- Add chat.

## Decided (Oct 12)

- **Workspace:** a new chat in the SNIFR project.
- **Weekly check-in:** a card on Today when it's due (one reminder), and an item in the plus menu. It never blocks logging or Insights.
- **Ask Florin:** its own tab, plus an "Ask about this" link on each chart that opens chat with that chart's data loaded.

## Proposed, to workshop

**Tabs.** Today · Insights · (+) · History · Ask.

**Plus menu.** BM (first and largest), Symptoms, Meal, and Check-in when it's due (with a dot).

**Log a BM:** one tap, then optional detail.

- Time defaults to now, editable.
- Stool form as tappable chips, not a slider. Two options to compare:
  - **A.** Bristol types 1 to 7 with abstract icons and plain one-line labels, and an (i) guide. Standard in GI apps and what clinicians expect. Confirm licensing first (see research).
  - **B.** Our own five words as chips: Hard, Firm, Formed, Loose, Watery. Today's scale without the slider. No licensing question, but it doesn't map cleanly to Bristol.
- "Add details", collapsed: urgency, didn't feel finished, straining, duration as three chips. Blood or mucus is a flag that routes to the clinician path in Ask Florin, never interpreted.
- A note field.
- Drop odor: it was a sensor-era field.
- A "No BM today" quick log, so empty days aren't read as missing data.

**Log symptoms.** The current pills, then one or two follow-ups as chips (how strong: mild, moderate, strong; how long), and a note.

**Log a meal.** Breakfast, Lunch, Dinner or Other, then free text.

**The weekly check-in (the survey).**

- Four or five questions in our own words, about 60 seconds, answered with chips, not sliders. A starting set: how much belly pain this week, how many days it got in the way, bloating, how settled your bowel habits felt, and anything else to note.
- Scored only against the person's own first weeks. Not named, banded or scored as IBS-SSS or any clinical scale.
- Due on a day the person picks (Sunday evening by default), with one reminder. It shows as a Today card and in the plus menu, and can be skipped.
- Results show on Insights as a weekly card with the trend.
- **Parallel track:** if the NSF pilot needs a validated outcome measure, license IBS-SSS from the Rome Foundation and use it word for word in the study arm. Don't adapt it without permission.

**Insights, borrowing from Oura and Function.**

- Each card leads with "your usual" in words, then the chart. For the first 14 days, a "learning your usual" state instead of a judgment.
- Summary counts in plain terms: "This week: 9 of 12 BMs in your usual window."
- Cards to start: timing (first BM of the day), frequency, stool form mix, symptom days, weekly check-in trend, meals (possible patterns only after a food shows up 5 or more times).
- Every card has an obvious way in: a chevron to the detail page, and "Ask about this".
- Detail page: your value against your range, the trend (week, month, 3 months), and "What shaped this" collapsed by default.
- One range only, the person's own. No red, no pass or fail. Patterns say "tends to follow", never "causes".

**Today.** One sentence from the person's own logs, today's entries as a short timeline, the check-in card when due, and "this week so far".

**Ask Florin.** Keep the coach test bench rules: answer first, one bold question per turn, options about one turn in three, an alarm feature gets a banner and routes to primary care. Add memories the person can see and delete, opt-in check-ins and small charts in answers.

## Rules that stay

- DESIGN.md v1.1: the 4px spacing scale, the radius scale, fixed control heights, app colours (Plum for your usual, Gold for a shift, Teal for context, no Ray Deep in the app).
- The claims guardrails: no diagnosis, prediction or treatment, never "healthy" or "normal", never IBD.
- No em dashes and no humor in any copy.
- Names: Florin Health, the Florin app, Ask Florin (never a doctor's title).

## Where things are

- **The brand studio:** published at https://claude.ai/artifact/AnK85Y5MHPX9MiDiUiY3Sj. The full source, including CLAUDE.md and the QA and Figma scripts, is `florin-brand-studio.zip` from the previous chat; attach it to the new chat.
- **Today's app as it stands in the studio:** `js/app-ui.js` (`UI.log`, `UI.history`, `UI.ask`), `css/app.css`, seeded data in `js/data-app.js`, the chart kit in `js/app-charts.js`, and the chart rules on `board-dataviz.html`.
- **Screenshots of the shipping app:** `work/figma/out-ref/` in the zip (Log a visit, top and bottom, and History), copied to `reference/shipping-app/` in this repo. Fresh screenshots of Insights and the weekly report flow would help.
- **Figma:** the connector is currently signed in to the UNDONE account (will@itsundone.com), which can't open the Florin files. Reconnect as will@snifr.ai before any push.

## Suggested first steps

1. Unzip the studio and read CLAUDE.md, this brief and the research.
2. Build the refresh as its own clickable phone prototype (a separate artifact, so the team can tap through it on a phone), reusing the studio's tokens, chart kit and seeded data. Fold the winning screens back into the studio later.
3. **First pass:** the plus menu, Log a BM with options A and B side by side, Symptoms, Meal, the weekly check-in card and flow, and the Today tab.
4. **Second pass:** Insights and the detail page, then Ask Florin as a tab with "Ask about this".

## Open questions

- Bristol (A) or our own five words (B)?
- Should a check-in that was skipped stay skipped, or move to the next day?
- Does History stay a tab, or move under Today?
- Is a weekly report (Oura style) worth having beyond the check-in card?

## First pass, built (Oct 13)

The prototype: https://claude.ai/artifact/8Y7riZMHdzy5BqV4HXzeFB (private until shared from its Share menu). Its own artifact, with the source published alongside it. The new files are `css/refresh.css`, `js/refresh-data.js` (manual logs derived from the studio's seeded days), `js/refresh-ui.js` (screens) and `js/refresh-app.js` (the prototype page). They use the studio's `ap-` classes, tokens and `data-app.js`, so screens can fold back into the studio. The chart kit comes in with Insights in the second pass.

**What's in it**

- **Tabs:** Today · Insights · (+) · History · Ask. Insights and Ask are placeholders; History is basic, not workshopped.
- **Plus menu:** BM first and largest, with the form tiles on the card (tap one and Log a BM opens with it picked), No BM today, Symptoms, Meal, and the weekly check-in with a dot when due.
- **Log a BM:** time defaults to now; A (types 1 to 7) or B (five words) as tiles with our own icons and lines, an (i) guide; Add details folded (had to rush, had to strain, didn't feel finished, how long, and a flag for blood, mucus or black or tar-like); a note. Saving with a flag shows a clinician note (Teal, primary care first).
- **Log symptoms:** six body symptoms plus your own, strength per symptom, how long, a note, the alarm list in one line.
- **Log a meal:** Breakfast, Lunch, Dinner or Other (defaults by time), free text, recent meals as chips.
- **Weekly check-in:** four chip questions plus a note, auto-advance, Later keeps answers, Skip with undo. The result compares each answer with the first three check-ins (Plum about the same, Gold moved either way) with a 13-week trend. No score, no bands.
- **Today:** one sentence from today's logs, the day on a 6 AM to midnight line, the check-in card, today's entries (tap to edit or delete), This week so far (a grid plus counts in plain words), one next step.
- **Demo controls:** Sarah, Marcus or Alex; 12 weeks of logs or New, day 5 (learning your usual); light and dark; A and B side by side; a live claims check on each screen.
- **Checked:** no console errors, no sideways scroll at 1440, 1100, 900 and 390 wide, every screen through the 22 claims rules (0 flags), spacing audit 0 off-scale.

**Calls made in the build, to confirm**

- Form tiles on the plus menu card, so a usual BM is plus, a tile, Save.
- The check-in sits in the plus menu every week, with the dot only when due (the brief had it there only when due).
- A skipped check-in stays skipped, still reachable from plus.
- Symptoms: Bloating, Belly pain, Cramping, Gas, Nausea, Burning. Urgency moved to the BM; Loose or watery and Hard or pellet-like are the form; Bloody and Mucus became the BM flag; Greasy or oily dropped for now.
- Black or tar-like added to the BM flag (it's on the alarm list with blood).
- Today has no FloraScore until the sensor ships.
- The check-in baseline is the first three answered check-ins.

**What the A/B build showed:** B's five words hide a step. In Sarah's seeded week, A puts 7 of 8 BMs within her usual (Types 4 to 6) and B puts 8 of 8 (Formed or Loose), because Friday's Type 3 reads as Formed.

**New open questions**

- BM or visit as the in-app word? The brief says BM; the studio's version of today's app said "Log a visit", and the claims checker flags "bowel movement" as a SNIFR-era term ("BM" itself passes).
- Does a FloraScore built from manual logs come back, or stay away until the sensor?

## First pass, workshopped (Oct 14)

Nine reviews of the Oct 13 build (one per first-pass screen, brand and claims, accessibility, and the open calls), a synthesis that verified and deduplicated them, and a four-way verification of the result (copy and claims, data, visual and dark mode, regressions), whose findings are fixed too. Everything below is in the prototype, at the same link. The page itself carries this as "What changed, and the calls" under the phone.

**The calls**

| Question | Recommendation | Status |
|---|---|---|
| Types 1 to 7 (A), five words (B), or seven words (C)? | **C.** Seven steps, one word each in our own words, no numbers or scale name in the app. The step (1 to 7) is stored, so a clinician report can add the number once licensed. One request to the Rome Foundation covering that export and IBS-SSS for the NSF study arm. Counsel reads C's words, lines and marks next to the scale before it ships: they're our own but describe the same seven forms. | Built as C; A and B kept to compare; counsel to read C |
| Tiles on the plus card? | Yes, and a tile logs the BM in one tap, with Add details and Undo in the toast. Catching up an earlier day, or a person's first few BMs, still open the form. | Built; needs Will's OK |
| Check-in in plus every week, or only when due? | Every week, last in the menu, dot only when due. | Built |
| A skipped check-in? | Stays skipped. One reminder. One that's ignored (not skipped) stays on Today through Tuesday evening, then the week closes as a gap. | Skip built; Tuesday rule needs Will's OK |
| The six symptoms? | Bloating, Belly pain, Cramping, Gas, Nausea, Low energy, plus the person's own (remembered). Burning moves to the BM; urgency is a BM detail. | Built; needs Will's OK |
| Which BM extras stay? | All of them show under the form now, as Will asked on Oct 14 (no Add details tap), so each costs height, not a tap. Keep the flag for safety and Sudden urge to go for IBS-D; Burning and Didn't feel finished go first if the form feels long. | Inline; needs Will's call on which stay |
| Black or tar-like on the flag? | Yes, with its own line. Plus "If there's a lot of blood, or you feel faint or dizzy, get urgent care now", which needs the regulatory pass. | Built; regulatory pass |
| Alarm words typed into a note? | Open the same primary care note, as Ask Florin's alarm banner does. Never read further. | Built |
| FloraScore from manual logs? | No. The Forest card on Today keeps the slot for Florin One. | Built |
| Check-in baseline? | The first three answered check-ins. The chip and the band now use one rule. Later: start fresh. | Built |
| BM or visit? | BM. Keep visit for what Florin One detects. The studio's claims rule should suggest BM. | Built here; studio rule to change |
| History a tab? | Yes for now: catching up, and the report for a clinician. Revisit after Insights. | Built |
| A weekly report beyond the check-in? | No. The saved check-in shows the week's logs above the answers. | Built |

**What changed, by screen**

- **Plus menu:** close button and drag-down; tiles 44px with How to pick on the card; one-tap tile log; Log for an earlier day (a week back) and Add to this day on History gaps; Log no BM today from 5 PM.
- **Log a BM:** option C; our own words and marks for the seven steps (the first pass paraphrased the scale's descriptors); B keeps its word and never a step nobody picked, and each B word sits on the step C gives the same word (Hard covers 1 and 2, Loose 5 and 6); every extra shown under the form, all optional (Will, Oct 14); blood, mucus and black named on the flag; the flag note offers a report, an urgent care line and Undo.
- **Log symptoms:** one strength for the entry, how long it lasted, when it started; Low energy back, Burning to the BM, own symptoms remembered; an unrated symptom never reads as mild; a typed name counts on Save.
- **Log a meal:** one food matcher (seed and typing, plurals, drinks); counted foods shown as you type; Same as yesterday and recent foods that add; time follows the meal; Other reads as Snack or drink; fields at 16px.
- **Weekly check-in:** one comparison rule for chip and band; taller trend with labelled steps, the first weeks in words and a table twin; recall window in words; Next, Change an answer, Later after a skip; the week's logs above the answers; clinician line and disclaimer.
- **Today:** one sentence against the usual; the day chart cut; the week as three counts over strips with hollow Gold rings for shifts; a next step from what today is missing; the clinician line when symptoms show.
- **Throughout:** focus held in sheets and returned after saving; half-filled logs kept; 44px targets; Ink 2 for anything to read; colours carry one meaning each in dark; no sideways scroll.

**Checks:** `work/qa.js` (four widths, A, B and C, every screen through the 22 claims rules, targets), `work/behave.js` (interaction and data checks, Insights included), `work/audit-spacing.js` (0 off-scale).

## Second pass, merged (Oct 14)

The second pass (Insights, its detail pages and the Ask Florin hand-off) was built the same day in another session and published to the same link, on the first pass as it stood on Oct 13. It's merged onto the workshopped first pass, so both are in the prototype now.

- **Insights:** a summary of days within the person's usual, then one card per question (timing, how often, form, symptoms, the weekly check-in, possible patterns), each with the usual in words, a count, a chart from the data vis board, and Ask about this. 7, 30 and 90 days. The learning state shows counts only until day 14.
- **Detail pages:** the typical value and today against the usual, a main and a second chart, What shaped this (folded), Ask about this, a table, and Next.
- **Possible patterns:** from logged meals and dinner times, over 90 days. A food needs 5 logs; a pattern has to hold 5 or more times, 6 in 10 or more, and clear a one-sided binomial test at 1 in 100 against other days. Each demo person has one dish their seeded logs follow (pizza, curry, burrito bowl), and Insights finds it without being told.
- **Ask Florin:** its own tab with three questions to start; Ask about this loads the card's numbers. Answers are the next pass.
- **What the merge changed in it:** Insights reads A, B and C (C's words on the axes; a word logged in B sits between its steps and reads as "could be either" when they straddle the usual, counted on neither side); a symptom without a strength reads as "strength not said", not mild; the check-in detail explains the band rule without colour names; focus lands on each Insights screen's title and back on the card you left; 44px targets on the range tabs and Ask's buttons; the picked range tab is Cream in dark.

**New questions from the merge**

- Marcus also gets "rice, then a looser first BM": rice mostly came with his curry. Hold back a food that clears the bar only alongside another found food, or show it with a note?
- The option moves the 30-day summary: B's five words absorb some forms A and C count as outside the usual. One more reason to settle A, B or C before Insights ships.
- The second pass's own questions sit in the notes beside each Insights screen (the "within your usual" definition, a usual for symptoms, Next or swipe, today in averages, dots or cells for symptoms, when to name a pattern).

## Will's notes (Oct 14) and what they changed

Will, after seeing the second pass: the app is a lot of text and simple graphs; take inspiration from Oura and give a few looks for the data, toward a component library. Keep FloraScore: it ties Florin to the score people know from Oura. Meal logging only happens when people are having issues, so look at a version with no meal logging, and make logging food as simple as saying what you ate that day, with a big voice button or one text box. Add animation. Add a toggle for a free plan without the deeper insights and Ask Florin, behind a paywall. And a report on every feature: how valuable, how well designed, how it fits the personas.

- **FloraScore is back,** built from the logs: timing, how often, form and comfort, weighted as the studio weights its four parts, blended over the last 3 logged days. A day with no BM logged is left out and has no score of its own (it would only repeat the days around it), never scored as zero; no score before day 14. On Today as the studio's Forest hero with the Ray ring and the usual range on it, first on Insights, and its own detail page. This reverses the Oct 14 workshop's "no FloraScore from manual logs" call.
- **Meals are occasional.** A demo control, Demo person's meals (Every day, Only with symptoms, Never), changes the demo person's history, not the app. Meals written down only with symptoms named toast for Sarah by selection alone, so under 60% of logged days with a meal, patterns are held back and a 14-day food check is offered instead. FloraScore doesn't depend on meals. Today no longer asks for a missing meal; a symptom today invites what you ate.
- **The quick meal log:** a big voice button and one box for the whole day; Florin picks out the foods as the words land. The prototype plays a sample transcript, since an artifact can't use the microphone.
- **Florin membership.** A Plan switch shows Free and Member. Free keeps logging, Today, FloraScore, the weekly check-in, History and 7 days of Insights; membership adds why the score moved, 30 and 90 days, every detail page, possible patterns and the food check, Ask Florin and the clinician report. The paywall says what membership adds and "Membership price set at launch", as the studio's membership page does. Teasers blur the person's own counts, never made-up content.
- **Motion:** the ring fills and the score counts up, Insights bars grow and dots land, the mic pulses while listening. All of it off under reduced motion.
- **Data looks** (library/, its own artifact): the same eleven data components drawn in three looks, Rings, Field journal and Bento, from the same numbers, as the start of a component library.

**Next:** pick a look and take it through Insights; Ask Florin's answers; the studio fold-back once the calls above are settled.

## Will's notes (Oct 27) and what they changed

Will, after the Oct 14 build: put the open decisions on the page as toggles instead of separate demos, then build out
what each decision needs. His asks, what was built for each, and the calls that are his. Everything below is in the
prototype at the same link.

**What was built, ask by ask**

- **Toggles on the left, above the screens.** The page is one live phone in the middle under a slim header. The left
  bar runs Decisions (nine toggles: Consistency, BM logging, Home, History, Weekly check-in, Meal sheet, Data style,
  Version, Onboarding), then Demo (Person, Logs, Demo person's meals, Plan, Theme, Reset, folded to one line), then
  Screens. Each decision is stored per viewer and has an info button for its note, in the decision sheet's shape: the
  question, what it decides, each option (what it is, why do it, why not), what we recommend (also in the note's top
  label), at most one open question, and where to try it. The notes for the screen sit on the right. On a phone the
  app is full screen, with Toggles and Notes as sheets; a decision changed in Toggles says so at the top of the sheet,
  with See it and Read the note.
- **The 3 demos become a toggle.** The A, B and C phones side by side are gone. Consistency is one toggle (A 1 to 7, B
  5 words, C 7 words) that redraws the whole app.
- **Quick BM or full.** BM logging: Quick tiles and form (the tiles on plus; once 5 BMs are logged a tile saves at
  once, with Add details and Undo) or Full form only (one Log a BM row, every BM through the form, no one-tap save).
- **History and home.** Home: Score first (the Forest FloraScore card) or Day first (the date with a small FloraScore
  chip, the glyph and the number, today's logs with the one that stood out marked, a row to log from, and one sentence
  on what stood out and what that log did to the score). History: List, or a Calendar of the month, each day drawn
  with the one day mark: a Plum circle within the usual, a Gold circle outside it, an Ink 3 circle for a day not
  counted, the date alone for a day with nothing logged, a Teal ring for a flag (never read) and a Teal square for
  symptoms; a tapped day is drawn as the list draws it.
- **Check-in with and without.** Weekly check-in On or Off. Off takes it out of the whole app: Today, plus, Insights
  (six cards), History and its report, the paywall's free list, the demo time line, and its screens in the list.
  FloraScore never used it, so nothing else moves.
- **Data style.** Six options: Florin charts and the five library looks (Rings, Field journal, Bento, Oura, Easy read).
  In a look, Insights is that look's cards in order, each opening its detail, and Today's FloraScore and week are its
  score and week cards, all drawn from the phone's live logs, so a BM logged on the phone redraws them. Detail pages
  draw Florin charts in every style, with one new page, Your days.
- **An Oura-like style, from his screenshots.** The Oura look, in the library and on the phone: dark first on a
  Forest atmosphere, FloraScore as an open arc with the usual on its track and the day's one big thing in Lora, the
  parts as shortcut rings and Contributors rows, Vitals-style range tracks, trends with a 30 and 90 day switch, and a
  curved clock for the morning. `reference/oura.md` says what each of his screens does and how it translates under
  Florin's rules (no state words that judge, the person's own usual on every track).
- **An elderly-friendly version.** Version: Standard or Easy, for a 70-year-old with reading glasses, a mild tremor
  and little patience for charts. Type about a third larger, every control 56px or more with its word on it, text in
  Ink, Today as a greeting, one sentence, FloraScore as a big number, three big buttons and the last 7 days as day
  circles, with a line for each day that wasn't within the usual; plus as labelled buttons; a BM in four short steps;
  symptoms as big chips; Insights folded into Today as Your weeks, in the Easy read look. History and Ask keep their
  content, bigger.
- **Profile and onboarding, from the shipping survey.** The shipping app's 14-question survey and profile are
  transcribed in `reference/shipping-app/onboarding-and-profile.md`. Onboarding: Short (8 steps, under two minutes,
  only what changes the app on day 1) or the Full survey (the shipping sections in 14 steps, reworded: no scale
  named, goals that say what Florin does rather than promise an outcome, weight left out, and blood or a black stool
  answered with the primary care note on the step). Profile opens from the Today avatar: the person's usual read from
  the model, every onboarding answer (each reopens its step), the BM reminder and check-in day, logging, Larger text
  and simpler screens, connected apps, membership, their data and help.
- **Ask Florin interactive.** A working chat on the person's own logs. Each question goes alarm words first (the Teal
  When to see a clinician answer, never sent anywhere), then a fixed redirect for diagnose, dose or predict, then
  Claude on the viewer's own account through the artifact's sample capability, with a facts packet from the model,
  then a check of the answer (the 22 claims rules, Ask's own rules and a numbers check). A failed check, or no
  Claude, gives the answer computed from the logs. Ask about this brings a card's numbers in, and every answer lists
  the numbers it used.

**Making the modules one app (Oct 28)**

The five modules were built in parallel, each in its own files, and checked alone. Together:

- A screen in the list that belongs to a decision now sets it, and it stays: Easy version: Today and log a BM set
  Version to Easy, as Home: Day first, History: Calendar and the onboarding screens already set theirs. Before, Easy
  turned itself back off when the list moved on, so a sweep of the list left the next check on a different version
  than the left bar showed (and the arrow keys left it on).
- Every option of every decision is drawn, so no note carries a badge, and no note says anything comes in the next
  pass.
- One alarm net. Ask Florin's wider net had moved into the core check; its own copy is gone, and the two phrasings
  only it heard (worried about my temperature, my temperature is high; up most nights, two nights in a row) are in the
  core, so a log's note hears them too.
- Make a report on the note after a flagged log opens Ask Florin on the clinician path, the sign in the question
  (Member), or the membership sheet (Free). It was a toast saying the chat was still to come.
- The Rings look said "Average null a day" to a screen reader on day 1 (fixed in `library/js/look-rings.js`, one
  line). In the Easy version, the back word on a detail page no longer wraps beside a long title.
- `work/sweep.js` sets every pair of decisions against each other (95 settings), for Sarah, in both themes, with 12
  weeks of logs and Just joined, and opens Today, Insights, FloraScore's detail, History, Ask, plus, Log a BM,
  symptoms, the meal sheet, Profile and onboarding in each: clean on Member, on Free and at 390 wide.

**The third review, in the core (Oct 28)**

Five reviewers read the third pass. What the core changed:

- *Score first's sentence leads with what stood out.* The core now ranks today's logs (`RU.standouts`) the way Day
  first does, and both Home options use it: a flag or an alarm feature first, as the Teal note on the score card that
  names the sign and reads nothing (the score's line says "Not read against your usual today"); then a shift from the
  person's own usual; then symptoms by strength, one without a strength said as "strength not said". With nothing
  notable it keeps the timing sentence. A Watery BM now leads ("Your 7:40 PM BM was Watery, outside your usual forms,
  Formed to Loose."), where it used to say the first BM was in the window.
- *The alarm net hears more.* A BM's own note treats the BM as the stool: "It looked like tar", "almost black", "some
  red in it", "maroon" now open the primary care note, and "after black coffee" or "red pepper soup" don't. Everywhere:
  "lost 4kg", "dropped 10lbs", "really dark, almost black", "like tar", "running a temp", "chills and a temperature"
  and a reading such as 39 degrees or 38.5C. "A temp job", "39 degrees outside" and "not black, normal colour" stay
  quiet.
- *One number for one thing.* This week's FloraScore change is the difference of the two averages as shown (Alex: 84
  and 76, so +8, where Insights said 7). Meal coverage is counted over the days logged in the 90 days, the way the data
  looks count it ("36 of the 85 days you logged", not "34 of your last 80 days"), and the 60% gate uses the same counts.
- *The page.* Read the note sits under the toggles, never over the phone's tab bar. A row picked from Screens always
  shows its note. The arrow keys walk every row once, in order. With Easy on, Home and Data style each say "Easy has
  its own Today. Turn Easy off to see this choice." (charts, for Data style). A changed decision whose option shows
  elsewhere offers Show it on the phone. Skip to the phone is the first Tab stop, and the header links the looks
  library.
- *Craft.* BM tiles keep Formed on one line at 360 wide. Mild symptom squares are 3.4:1 (were 1.5:1). The detail
  charts lost their dashed lines; a day not logged is its struck date. The faintest inks, in the app and on the page,
  clear 4.5:1 in light. These two token changes, and the chart kit's dashes, are for the studio to take back.

**Closing the hand-offs (Oct 28)**

The fixers worked in parallel, each in its own files, and left what belonged to another's. Closed in one pass:

- *One wording for no score.* The model holds the rule (`L.NO_SCORE`): "it needs a BM, or No BM, logged on 2 of your
  last 3 days". Score first's hero, Day first, Easy, Ask and every data style now say it that way.
- *One count for meals.* Ask says "36 of the 85 days you logged in the last 90 days", as Insights and the looks do.
  "Good days" is gone from every screen: ordinary days.
- *A flagged today reads nothing, anywhere on Today.* Every week card (As built, the five styles, Easy) leaves today
  out of its counts, marks it with the calendar's Teal ring and says why; the styles' score cards keep the number and
  say "Not read against your usual today", as the hero and Day first's chip do. Oura leads with the primary care note.
- *Score first says what the log did.* With membership its sentence goes on (Sarah's day with a Watery BM at 7:40 PM:
  "Without it, FloraScore would be 83."). Free stops at the lead, as Day first does. The Home note says what's built.
- *The page.* After Oura turns the phone dark and gives it back, the page follows the system theme again. Screens, then
  Ask Florin, opens a fresh chat. Strength not said is a hollow square on the week card, as on the calendar.
- *Craft.* Easy's Ask box keeps "Ask about your logs" whole at 360 wide. The library page gets the darker light ink.

**The last fixes (Oct 28)**

A fresh read of the pass found a flagged today still read in places, and a few smaller things. Fixed:

- *A flagged today reads nothing, anywhere.* The model now does it: today with a flag or an alarm feature has its own
  state, "flag", and reads on no side, so every count leaves it out. Easy's Today leads with the sign and primary care
  as the Teal note; FloraScore's detail says "Not read against your usual today" with the sign under it; Insights' score
  card, its day counts, timing, how often and form leave today out and say why, and the charts draw it as a Teal ring;
  every data style's trend, timing, often and form cards do the same; Ask Florin's week and score answers say why and
  point to primary care. The score keeps its number. On the week card the line now sits under the two BM rows it's
  about, and each symptom's label carries its own strength ("bloating, mild; gas, strength not said").
- *FloraScore's detail* gives the week's change in points ("3 points above last week, on average"), where it said
  "Steadier than last week".
- *Meals by voice* plays only the meals not logged yet that day ("Pizza for dinner."), so no food is counted twice.
  Ask's meals answer names the coverage the gate reads.
- *The page.* Read the note no longer covers the last toggle at 1000 wide: the toggles end above it. After the page
  follows the system theme, Oura is dark first again. The library's selector says Consistency.

*Since then,* the data visualisation pass of Oct 28 (next section) changed marks the logs above describe: the hero is a
range bar, with no Ray ring and no count-up; there are no struck dates; a symptom is one Teal square whatever its
strength, so there's no hollow square for strength not said; and the week card has no BM rows. The logs stay as they
were written.

## Will's notes (Oct 28) and what they changed

Will, after the Oct 27 build: Today's week card was confusing (his screenshot was Marcus at 12 weeks), and the
decisions were convoluted. "Make it simple." He asked for each decision laid out as its options, each with
why you'd do it and why you wouldn't, then what we recommend. He asked what "rough days only" meals means, and what we
recommend for the weekly check-in. And he asked for a pass on the app's data visualisation, to make sure it's the right
set.

- **One sheet for the decisions.** `claude/Florin decisions.md` is the one source. Each decision has the question, what
  it decides, each option (what it is, why do it, why not), what we recommend and why, at most one open question, and
  where to try it. The phone's decision notes and the demo controls' notes are rebuilt from it, word for word
  where they share a line.
- **"Rough days only" meals.** The demo control is now Demo person's meals: Every day, Only with symptoms, or Never.
  It changes the demo person's past, not the app. It shows a trap: meals written down only on days with symptoms leave
  no ordinary days to compare with, so everyday foods can look linked to symptoms. So Insights holds food patterns back
  until meals are logged on at least 6 in 10 of the days logged, and offers a 14-day food check instead.
- **The weekly check-in.** Our answer: keep it. Four one-tap questions a week, in our own words, not a licensed
  questionnaire. Free for everyone. Its note answers that first, then says what the check-in is.
- **The page on a phone.** The bar is at the top, so the app keeps its own tab bar at the bottom.
- **The data visualisation.** `claude/Florin data viz.md` is the spec: one set of marks on every screen (shape says
  what a thing is, colour how it reads against the usual, and a word says it again), the right set of charts, and the
  new week card. The week card answers one question, how many of the last 7 days sat within the usual, counted as
  Insights counts them, with one circle a day and a line for each day that wasn't. The FloraScore hero is a range bar
  with the usual range labelled. A day with nothing logged is its date alone, a symptom is one Teal square with its
  strength in words, and a ring means today. History's days open with the same day mark and a line, and Ask Florin
  draws the card's own chart.
- **Data style.** The pass found that the Oura style breaks the chart rules in four places, and that Field journal on
  detail pages was never built: detail pages draw Florin charts in every style. So the sheet now recommends one look
  everywhere, Florin charts, with Easy read only in the Easy version. The six options stay on the toggle to compare
  until Will decides.
- **The last read (Oct 29).** The Data style note leads with the two real options (Florin charts everywhere, or Oura on
  Today) and has no open question repeating them. History opens on Calendar, our recommendation, and its Screens row is
  History: List. There's no FloraScore before day 14 on any day, so the 90-day line starts there, and a short run of
  scored days between gaps keeps its dots. A Plum legend counts days ("Days in your window"), so it never reads as the
  Forest readings. Easy read draws FloraScore as a big number on its range bar, never a ring filling toward 100. On a
  phone, Toggles carries the header's links.

## Will's notes (Nov 4) and what they changed

Will, in two messages. On the Rings style's week card: "much better on the week card, i like this." And with a
screenshot of the current app's home (a compact FloraScore card, a tight week calendar, then Today's BMs): "a more
compressed data view, then the calendar (tighter too) then Today ... maybe make it an option? Little less analysis and
more navigation." For the week card: no dates over it, a day with nothing logged more obvious, and no name for
FloraScore.

- **The week card.** Today's week card is now the Rings week in every style that doesn't draw its own, with his three
  changes: "This week" with no dates, an empty ring with Add on a day with nothing logged (a tap opens plus for that
  day), and each day's FloraScore under its ring with no line naming it. The ring is now the day mark on Today, while
  the calendar, History and Easy still draw filled circles: the module-by-module review settles that (data viz.md,
  section 3).
- **Compact, Home's third option.** A short FloraScore strip, this week as a row of day buttons with arrows for earlier
  weeks, then the logs of the day picked. After a review the same day: the row draws the week card's own rings, with
  "+ Add" under a day with nothing logged and a legend; the strip's number opens FloraScore's page and its change reads
  "Week average 5 above last week"; "This week" comes back from an earlier week; a log saved to another day shows
  that day. The sheet keeps Score first as the recommendation, since its sentence says
  what stood out today, and asks whether Compact should replace it. The focus test now puts Score first against
  Compact, and shows the new week card. `reference/shipping-app/home.md` has the current app's home in words.

## Will's notes (Nov 5) and what they changed

Will: "Set the default to compact for home screen. So take a look and see if you want to change anything." And: "The
deck isn't needed. can kill that."

- **Compact is the default Home.** The demo opens on it, and the sheet and the Home note recommend it as his choice.
  A viewer who picked another Home keeps it. Score first is still an option, with its own row in Screens (Home: Score
  first), and the focus test now checks the choice: Score first against Compact.
- **Compact, tightened after two reviews.** The due check-in is one row under the week; the day picked has Add at its
  top and its logs one line each; the legend folds behind an info button (open before day 14); a swipe steps a week,
  and the month opens History's calendar; the strip drops the words its bar already says. Section 3 of
  `claude/Florin data viz.md` has the detail.
- **Compact keeps its strip** (Will, Nov 5). His note on "the large green big circle" was for Insights' FloraScore
  (below), so Compact's FloraScore stays the short strip, and the week row is in view on opening, on a 390 by 844 phone,
  in every state. The reviews' last craft point is in: under the day picked, "+ Add" sits inside the day's edge without
  an outline of its own, so it has room at 360. The focus test opens on Compact, the default, with Home split against
  Score first, and its walk-through passes on an iPhone and an Android size for both.
- **The deck is gone,** at his word: its folder, the page's link to it and every mention. The header keeps room for
  one more link.
- **Ask Florin** (Will, Nov 5: "The Ask buttons maybe should be yellow? They get washed out... Little token somehow...
  icon." and "The Ask experience is a little dull. Can you make it more compact, easy to read on phone?"). Every way
  into Ask is now a Ray pill with the Ask token (a round bubble holding the Flow wave, on a Forest disc), and the Ask
  tab carries the token. The chat is built to DESIGN.md's coach spec: an opening read (a chart of the last 7 days and
  two sentences), then compact turns, each with what it looked at folded away, one Florin journal line, the reply in
  Lora and one bold question that offers the next thing to look at (a yes asks it), options about one turn in three,
  and thumbs. What Ask Florin knows lists what it reads and what can be left out of a chat, with an opt-in to let it
  start a conversation.
- **Will's picks, a view** (Will, Nov 5: "Can you build an app refresh view that 'Will's picks' toggled to and a
  default? I want to see how they lay out one by one."). View, at the top of the left bar (and of Toggles on a phone),
  switches between Default and Will's picks, a new Data style option. Will's picks keeps Insights' order and range
  tabs and draws each card he picked on the data modules page in his style: Timing, Symptoms and the check-in in
  Oura's cards, and Form as a mix, Rings' count ("37 of 39 BMs in your usual forms") over Oura's bars, a bar for each
  stretch up to the range and one for the weeks that set the usual, at 7, 30 and 90 days. Oura's cards draw only 30
  days, so at 7 and 90 days (and on Free) those two are Florin charts' cards, and the note says so. Everything he
  hasn't picked yet stays Florin charts, as do the detail pages, Today and the theme. The picks are one table in
  `refresh-looks.js` (`WILL_PICKS`), to change as he picks more.
- **FloraScore on Insights is the Rings ring** (Will, Nov 5, on the default demo: "the large green big circle like in
  the Score first visual"). Insights' FloraScore card is now the Rings style's hero in the default and in Will's picks:
  the number inside a big ring with the usual range on it. The Florin charts card stays under it for the line over
  the range and what moved the score. Today's hero keeps its range bar. One change from the library's card: outside
  its usual range the ring's end stays the reading colour, since FloraScore is never Gold.

## Will's notes (Nov 7) and what they changed

- **Ask button, six styles** (Will, Nov 7: "I don't know if we need as big a bubble every time"). Ask about this can
  be drawn six ways, A Pill (today's), B Compact, C Link, D Token, E Question (the card's own first question) and F
  Bar, set by Ask button under View on the left bar, for every card, detail page and Easy at once. Every style keeps
  the token, a 44px target and the Free lock. `options/ask/` shows each on two real cards for Will to pick; we
  recommend B, Compact.
- **Insights: Florin charts' flow, plainer cards, the range at the top** (Will, Nov 7: "I think FLORIN CHARTS for
  insights tab has the best flow"). Insights keeps the core's order in the default and in Will's picks. Every card is
  named in a word or two (FloraScore, Trend, Your days, Timing, Frequency, Form, Symptoms, Check-in, Patterns; "All of
  them need to have the headings simplified"), with no range, date or pill in its head: the range is picked once, in
  the tabs at the top ("the date range is toggled at very top, not labeled within"), and every card draws it, Will's
  picked styles included (they used to fall back to Florin charts at 7 and 90 days). Ask about this and the detail link
  sit inside every card, at its foot ("I like the 'ask about this' inside rather than below a card").
- **The two "N of 27" cards** ("i'm having a hard time understanding the two cards (20 of 27; 12 of 27?) the data isn't
  clear"). The card under the big ring is now the Trend, its line FloraScore's average over the range against its
  usual range ("FloraScore averaged 80, in its usual range"; Nov 7 review: a count of days in range, "16 of 29 days",
  still read like Your days' "18 of 29", so the count moved to FloraScore's page); the next is Your days, about the logs: its count, what "within your usual" means in one line, and what
  the days outside it had as a small breakdown (first BM outside the window, more BMs than usual, No BM, a form outside
  the usual forms), in place of a paragraph. We kept two cards rather than merging them: one is a score, one is the logs.
- **Will's picks, Nov 7.** Frequency is Bento's stacked chart ("cleaner visually"), Form is Oura's ("our has the best
  FORM analysis visualizer"; the Rings and Oura mix is gone), and Symptoms and the check-in stay Oura. Timing ("torn
  between oura and rings"): the screenshot of the Timing card he likes was the Rings morning dial, so his picks drew
  it, at the range picked at the top. On Nov 8 he settled it: Oura's card ("TIMING: I Like OURA"), below.
- **A day with 5 BMs** ("We should show a day with 5 (maybe goes to red on 5?)"). Each demo person now has one, Monday
  Sep 21, in the last 30 days but not this week, an ordinary day with nothing flagged. It is Gold, not red: red is out of
  the app's palette, and a day over the usual count is a shift, which is always Gold. Nothing else the demo says changed
  with it: the usuals, FloraScore's usual range, today's score and this week against last are as they were.
- **Detail pages with Oura's depth** (Will, Nov 7: "When you click in you get more OURA ring style data behind each
  insight, but in the current florin design (not fixed to dark mode)"). `refresh-detail.js` adds to each detail page a
  state word and a Lora headline, contributors on tracks against the person's usual (FloraScore's four parts open their
  pages), a day by day chart with a scrubber whose picked day shows its reading and reasons, and what moved against the
  stretch before, in the phone's theme at 7, 30 and 90 days (data viz.md, section 8).
- **A photo of a meal, membership only** (Will, Nov 7: "add in an option to load an image for food analysis (only a
  paid feature)"). Both meal sheets have Add a photo; the foods it sees are chips to check, the meal follows the time
  until picked, and nothing is saved before Save, which saves it as any meal so its foods count the same way. Claude
  reads the photo where the page can send images (the next publish declares `{ sample: { images: true } }`), its reply
  kept to plain food names; otherwise the demo plays that day's meal. The photo is never kept. On Free the row carries
  the lock and opens the paywall, which now lists the photo.
- **Easy view settings** (Will, Nov 7: "Page for 'easy view' settings?"). Profile's Larger text and simpler screens row
  opens a page: the on and off switch first, then text size (Large or Larger), fewer cards on Today, What I ate
  listening as it opens and less motion, with a preview at the top. Left out: simpler screens on their own (a third
  version to check), bigger buttons on their own (Easy's are 56 to 64px, and Larger grows them) and numbers as words.

## Will's notes (Nov 8) and what they changed

- **Ask button: B, Compact** ("let's do B for the ask buttons"). Every Ask about this is the small Ray pill in the
  card's corner, the token and "Ask", with the card's name in what a screen reader hears. It is the default for every
  viewer (one who picked another style keeps theirs), and the other five stay under Ask button, on the left bar, to
  compare. DESIGN.md names B as the component; the handoff draws B alone, the others on the Reference page.
- **Timing in Will's picks is Oura's card again** ("TIMING: I Like OURA"). His Nov 7 screenshot was the Rings morning
  dial, which his picks drew for a day; it stays one table edit away (`WILL_PICKS.timing`).
- **A note of what fell outside the usual, on Insights itself** ("can we make sure on the main insights tab to flag a
  note about the number of poops OUTSIDE regular windows/cadence. outside standard devs. it's already on the
  clickthrough detail"). Timing (Oura's card in his picks, Florin charts' in the default) now says, set apart under its
  stats or legend with the Gold mark, how many first BMs fell outside the usual window over the range picked at the top,
  later and earlier, and how that compares with how often it usually happens: "7 of 28 mornings were outside your
  window: 5 later, 2 earlier. Mornings like these came about as often as usual." Frequency (Bento's in his picks,
  Florin charts' in the default) says the same for the count: "2 of 29 days were outside your usual count: 1 with more
  BMs and 1 No BM day. Days like these came about as often as usual." The cards
  and the detail pages count with the same two functions. On "standard devs": the usual window isn't a standard
  deviation; it is the middle of the person's own first BM times in their first weeks (the 10th to 75th percentile, to
  the quarter hour), and "as often as usual" is judged against how often their mornings fell outside it then, allowing
  for chance over a short stretch. The app says "your usual window", never a statistic.
- **Insights into the Figma file for handoff** ("we can build out insights into the figma too for handoff"): next,
  once the file's edit access is sorted (handoff.md, section 10).

## Will's notes (Nov 10) and what they changed

Will: "Can you update the florin app refresh to star or flag all the picks i made for my teammates and also set them
to the default seletions?"

- **His picks are the defaults.** Every decision opens on what he picked on Nov 7 and 8: Consistency C, Quick tiles and
  form, Home Compact, History Calendar, the check-in On, the Quick meal sheet, Data style Will's picks, Version Standard
  (with Easy as a setting) and Short onboarding, with the Ask button B, Compact. The one that changed is Data style,
  which used to open on Florin charts. One table in `refresh-app.js` (`WILL`) holds the picks, and the defaults, the
  phone's own fallbacks, the stars, the notes and the button below all read it.
- **A Gold star marks each pick** on the left bar (and in Toggles on a phone): on the corner of the picked option of
  every decision, the View and the Ask button, with a legend at the top, "Will's pick, Nov 7 and 8". It is the brand's
  Gold, its colour for awards, deepened on light grounds so it reads (4.8:1 on the panel); the pressed fill still says
  which option is on, so the two part when a teammate tries another option. A screen reader hears "Calendar, Will's
  pick".
- **View puts Will's picks first,** as the default; the other option, Florin charts, is what Default was, so a teammate
  can still compare.
- **Use Will's picks,** beside the legend, puts every control back to his picks and clears what the viewer's browser
  stored. A teammate who opened the demo before keeps their own choices until then, so the line under the legend says
  "Some choices differ from Will's picks", quietly; once everything matches it says "Showing Will's picks" and the
  button is off.
- **The notes name his pick first:** "Decision 1 of 9 · Consistency · Will's pick: C". Our recommendation stays in each
  note's body, since it is still the reason. Where the two differ, Data style (we recommend Florin charts everywhere),
  the label and a line under the question say both. Ask Florin on Free has no toggle: the Free Ask note says his pick,
  one answer a week and questions about seeing a doctor always answered, and that the demo still shows the lock.

## Will's notes (Nov 12) and what they changed

Will, with a post from r/ibs by someone with IBS-C who has a BM once or twice a week: "I'm imagining this user not
liking seeing 5 days with add button. Make sure it's not a jarring view and experience. I think the add on the days on
home is wrong and should be deleted. Need a more subtle way to show the blank days."

- **A blank day is its date alone.** On Compact's week and on Today's week card, a day with nothing logged has no ring
  and no "+ Add": only its date, in Ink 3, as the calendar has always drawn it. A week with two BMs reads as a calendar
  with two days circled, not as five things undone. The empty ring with "+ Add" (Nov 4) is gone, and the week card's
  legend no longer names Nothing logged. Tapping a blank day still works: on Compact it picks the day, on the week card
  it opens plus for it.
- **A blank past day offers No BM that day.** Picked on Compact, it says "Nothing logged this day." and offers one row,
  "No BM on Friday, Oct 9?", that logs it in one tap, with Undo. For someone who goes once or twice a week most blank
  days are just that, and FloraScore needs a BM, or No BM, on 2 of the last 3 days. Add stays at the top of the day.

## The calls for Will

One line each, from every note and every module's open questions. Where our recommendation and a note disagree, the
line says so.

*Home*
- For someone who goes once or twice a week and logs only BM days, FloraScore mostly says "No score" and the usual is
  built from BM days alone. Should onboarding ask how often they usually go, and offer a nightly No BM nudge, so their
  quiet days count as their usual rather than as gaps?
- Compact is the default now (Will, Nov 5). Is a Gold ring, with the day's line a tap away, enough without Score
  first's sentence on what stood out? The focus test checks the choice against Score first.
- On Compact a past day with a log noted for a clinician (Sarah's Wednesday, "some red in it") is Teal, as on the
  calendar, while Score first's week card reads and counts it: mark such a day on every surface, or only on today?
- On Compact the legend folds behind an info button from day 14: or keep it open, as on the week card?
- On Compact a day within the usual says "Within your usual timing, BM count and forms.": keep it, so Plum never reads
  as FloraScore's range in the strip above, or drop it on those days and keep the line for every other day?
- On a flag day the score keeps its number but isn't read against the usual, on both options: keep it, or hide it?
- Should a strong symptom outrank a shift in what stands out?
- On an ordinary day a mild symptom leads the sentence: should it, or only moderate and strong ones?
- Is the FloraScore glyph in Day first's chip enough to tie Florin to the score people know from Oura?
- "Without it, FloraScore would be N" is gone for a No BM log: keep it for other logs, or drop it, since it can read as
  a cost for logging?
- Day first puts the BM tiles on Today as well as on plus: keep both, or only Today's?
- Does the day's sentence say enough, or too much?
- One log moves the score by about a third of what it would alone (it blends 3 days): say so on the score's detail?
- The check-in card sits second on Score first on the evening it's due, then folds to one line; on Compact it's one row
  under the week: right place?

*History and the week*
- A flagged day is marked for a clinician and not read against the usual: right, or show both?
- Should every surface mark a flagged past day, as the calendar does? Today's own surfaces now leave today unread.
- On Free the calendar reads only the last 7 days against the usual: or should History, which is free, read every day?
- Keep a List and Calendar switch on History itself?
- Does History stay a tab, or move under Today?
- Start the calendar on today, or on the last day with a log?
- The week card leaves out how many BMs each day had, so it reads in five seconds: add it back (Bento's dot per BM
  inside the day)?
- The week card draws a day as a ring and the calendar, History and Easy as a filled circle: which one for every screen?
- The week card names the days outside the usual but not what was different: is a tap to Insights enough?

*Data style*
- One look everywhere (ours: Florin charts, with Easy read only in the Easy version, so Data style folds into Version),
  or a fixed Oura on Today's FloraScore and week?
- Should picking Oura make the whole app dark first, with light as a setting, or is that only a demo convenience?
- With Easy on, picking Oura leaves the theme alone: right, or should Easy read follow a dark preference?
- Keep the Oura week's tags going onto that week's check-in?
- Insights in a style shows 30 days without range tabs: enough?
- On Free, a style's cut (the score, the week, the check-in) is less than Florin charts' free plan: keep it, or match?
- Your days: list every day at 30 and 90 days, or only the days outside the usual?
- With only a symptom or meal today, the styles say today isn't counted and Insights says nothing: should both say it?
- Rings says "1 of 3 check-ins saved" before the first three: is that the way to put it?
- Bento's usual days now have a Plum edge on light, so a usual month looks busier: acceptable?
- Rings and Oura lead with a big 0 ("0 of 4 like your first weeks") when every answer moved: follow Easy read?
- Will's picks (Nov 7): every picked card now draws 7, 30 and 90 days. Timing is Oura's card again (answered Nov 8).
  The note of what fell outside the usual on Timing and Frequency: one line each, or only when something did? Frequency
  draws Bento's whole board (the stacked chart, then Average and Day by day tiles): keep the two small tiles, or the
  chart alone? And the Insights FloraScore ring fills toward 100, which data viz.md warned can read as a grade: keep it,
  with its end never Gold?

*Easy version*
- A setting in Profile (recommended), or a version of its own?
- Offer it once in onboarding, or turn it on when the phone's own text size is large?
- Larger text is offered on Welcome, on Ready and in Profile: enough, or offer it again after a few days?
- Keep the one-tap save in Easy, since a tremor brings mis-taps?
- Fold Insights into Today, or keep a tab? And which cards earn a place in Your weeks?
- History in Easy: the calendar (days about 49px wide at 390, 45px at 360), or the list, one big row a day?
- FloraScore on Easy's Today at all?
- "Something feels off" and "What I ate" as the words?
- Auto-advance after a pick, or a Next button? The nearest hour, or minutes?
- Easy view (Nov 7): offer Larger without the simpler screens, for someone who wants every chart but bigger? And Easy
  writes "two BMs" in its sentences but digits on its cards, where plain-language guides favour digits: switch the
  sentences to digits for everyone?
- Easy leaves out straining, didn't feel finished, burning, how long and the note: enough?
- Easy's Today drops the next step card, since its three buttons are the next step: right?

*Onboarding*
- Which questions earn a place on day 1? The short flow's 8 are the proposal.
- Research consent as a step, or only in Profile? Age range and sex at all, or only for a clinician report?
- Is a BM reminder worth a step on day 1? The full survey has none: add the short flow's?
- What should "what brings you" change on day 1?
- Ask the rest in context: eating with the first meal, foods to watch with the first food check, the rest with a report?
- Should foods to watch count from day 1, or wait for 5 logs?
- The sign note on onboarding: once on the step, or back on Today on day 1?
- Fever, vomiting that won't stop and weight loss aren't on the survey's list of signs: add them?
- Should a person be able to leave set-up at Welcome and finish it later?

*Profile*
- Turn the check-in off from Profile, as well as change its day?
- Logging repeats BM logging and the meal sheet as the person's own setting: theirs to pick, or one for everyone?
- Connected apps in this version (Apple Health first), or later?
- Export: a file for the person, the clinician report, or both?
- On day 1 the answers lead Profile until there's a usual: right order?
- A changed answer (periods, say): offer to change what it feeds right there?
- Deleting the account may not cancel an app store membership: should the delete sheet say so for a member?

*Ask Florin*
- On Free: locked, as built, or one answered question a week and the clinician question never locked, as the sheet
  recommends?
- Claude runs on the viewer's own account here; shipping needs Florin's own model account and a privacy review first.
- Show Claude's answer only once it's checked, at the cost of a pause?
- Thumbs are in, and What Ask Florin knows (what it reads, what can be left out of a chat). Will's Oct 12 note said no
  blog links for now, and the coach spec gives each turn one Florin journal line: keep the line, or drop it?
- A card's question: straight into the box, or waiting as a chip?
- Once the report is built, offer it in the clinician answer? And an urgent-care number for the person's country?
- A mucus question gets the flag note's line and primary care, but no Teal banner (it isn't an alarm): add the banner?
- "Can I still eat pizza?" gets the food redirect: should "still eat" questions get a line of their own?
- The check fails any Claude answer that says good or bad, even "a good time to log": strict enough to keep?
- A question naming a condition is redirected, even about the app ("What conditions does Florin cover?"): acceptable?

*Alarm words*
- On a BM's note "pink" and "very dark" count as signs, "dark green" and "dark brown" don't: is that the line?
- "It's 39 degrees" is read as weather and stays quiet: acceptable?

*Logging, consistency, meals, check-in, membership, FloraScore, integrations, messaging*
- BM logging: Quick tiles, with time buttons in the "BM saved" message: Just now, 30 min ago, 1 hr ago, Earlier?
  Recommended, not built.
- Consistency: ship C once counsel has read it, and drop B?
- Meals: one box and the mic, and a free 14-day food check?
- Weekly check-in: on, and free?
- Membership: the report and the food check's start free, under $10 a month?
- FloraScore: the four parts and their weights (timing 30, how often 25, form 25, comfort 20)?
- Integrations now or later? And how we describe the app before Florin One?
- The report for a clinician is still a placeholder everywhere it's offered: when does it get built, and what should it
  hold for a first visit?

*Logging a BM and symptoms*
- Which BM extras stay? All show under the form (Will, Oct 14); ours: keep the flag and Sudden urge to go, and drop
  Burning and Didn't feel finished first if the form feels long.
- Should a person's first two weeks always open the form, while Florin learns their usual, rather than the first 5 BMs?
- A one-tap log has no details (urgency, straining, how long, the flag): enough for the people who need them most?
- The tiles on the plus menu card, or only inside Log a BM? And the check-in in plus every week, with a dot only when due?
- Ask the Rome Foundation now for one licence covering the 1 to 7 numbers in clinician reports and a questionnaire for
  the pilot study?
- Is this the right six symptoms: Bloating, Belly pain, Cramping, Gas, Nausea and Low energy?

*Meals and the weekly check-in*
- Keep meal times at all, or drop them with the one-meal sheet?
- With the check-in off, nothing asks how the week felt: is the week card on Today enough?
- The first check-in is due on the first Sunday evening, even on the day someone joins: or after their first full week?
- A skipped check-in stays skipped, and stays in plus: or should it move to the next day?
- A weekly report, Oura style, beyond the check-in's own result?
- A photo of a meal (Nov 7): keep the photo with the log, for the person's own record, or never keep it, as the demo
  does? Take the meal's time from when the photo was taken? Read typed meal words through the alarm net too, as the
  photo's are (today a typed meal's words aren't)?

*Insights and FloraScore*
- A day is within your usual when the first BM landed in the window, the count was usual and every form was within the
  usual; a B word either side, or a day with only symptoms or meals, counts on neither. Right definition?
- Symptoms' usual is how often they came up (about 1 day in 3 for Sarah): enough, or no usual for symptoms at all?
- Score Form on steps only, so the consistency option can't change the score?
- Comfort counts a symptom logged without a strength like the lightest one: right?
- When gas readings join as a fifth part, keep the four weights, or rebalance then?
- Today counts as far as it has gone: or leave it out of averages until it ends?
- Form: the first BM of the day only, or every BM (built)?
- Name a food at Showing up often (5 or more), or wait for Consistent (8 or more)?
- What you could try never says avoid: the right tone for a food the person enjoys?
- A Next button through the detail pages, or swipe like Oura?
- A flagged today is now left out of every count, on Today, Insights, the styles and Ask, and said once on each card:
  keep that, or name it once per screen?

*Ask Florin*
- Ask button: answered Nov 8, B, Compact ("let's do B for the ask buttons"), the default everywhere, the other five
  kept to compare. Still open: should the FloraScore card alone carry E, its own question?

*For the studio (from `claude/Florin data viz.md`)*
- On dark, draw a reading in Cream, so Ray means only the usual?
- The FloraScore hero as a range bar with the glyph by its label, in place of the ring gauge?
- The check-in strips ring the latest week answered, last week on the evening this week's is due: or wait for this
  week's answers?

## GI advisor review (Dec 13), proposed Dec 17

Our GI advisor read the core features and research (sent Nov 19) and replied Dec 13. His overall read: keep logging
simple, with optional detail for the people who want it. The proposals are on the branch `review/gi-advisor-dec13`,
one commit per group, with before and after on `review/gi-advisor-dec13/index.html` and the detail in CHANGELOG.md:
lighter logging, consistency in three groups, signs for a clinician, onboarding and Apple Health, and the clinician
report.

**Confirmed, no change**
- **Short check-in items in our own words** over IBS-SSS or the FDA 0 to 10 pain item. His reason: adherence is the
  barrier, not data quality. IBS-SSS stays only for the NSF study arm, licensed and word for word.
- **No age threshold** on any sign.

**Parked**
- **Psychological screeners:** out of the pilot. Reporting duty and liability if someone reports red-flag mental
  health symptoms need a separate discussion.

**Questions back to the advisor**
1. **Food patterns, asked again more clearly:** when Florin sees a food tend to come before a looser BM or bloating
   (in the demo, pizza then a looser first BM the next morning, 20 of 22 times), is "tends to follow, within the next
   day" safe wording? And at what point should the app point someone to a registered dietitian rather than its own
   14-day food check?
2. **Form groups:** three (Harder, Middle, Looser) with Watery counted apart, or four?
3. **Sign thresholds:** nights in 7 for loose BMs at night (we propose 3), the weight drop (we propose 5% over 6
   months), which signs a person can clear, and whether fever and vomiting stay as prompts.
4. **A sample report** from the demo person, to mark up.

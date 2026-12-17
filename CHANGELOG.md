# Changelog

## Proposed, Dec 17, 2026: GI advisor review

Our GI advisor read the app's core features and research (sent Nov 19) and replied on Dec 13. This branch,
`review/gi-advisor-dec13`, turns each point into a proposed change to the PRD and the design docs. Nothing here is
merged. Each group below is one commit, so the team can take or leave a group on its own.

**How to review:** open `review/gi-advisor-dec13/index.html` (before and after for each change), read the group here,
then the commit's diff. A group is taken by cherry-picking its commit onto the main branch.

**Not in this branch:** the prototype's code (`prototype/js`). Screens are drawn as mockups on the review page. Once a
group is taken, the prototype is rebuilt to match, then the Figma file and the Word and Google Doc PRDs are rebuilt
(`handoff/prd/build-*.js`).

**The advisor's overall read:** err toward simple logging, with optional detail for the people who want it.

### Group 1: Lighter logging

Files: `handoff/prd/features/F1.js`, `F3.js`, `F16.js`, `handoff/prd/simple.js`, `claude/Florin decisions.md` (BM logging)

- **BM details fold behind Add details again.** The Oct 14 build showed every detail under the tiles. Now one row,
  "Add details", folded, with a count of what's picked. Advisor: too many fields per entry hurts how consistently
  people log.
- **The flag row stays open.** Blood, mucus, black or tar-like sits under the tiles in every style, never folded. It is
  the one detail that changes what Florin does next.
- **A logging style in Profile:** Basic (folded, the default), Detailed (always open, the Oct 14 build) or Choose your
  own (a switch per detail). The advisor offered all three; we propose all three, with Basic as the default.
- **Bloating and Swollen belly become two symptoms.** One is felt, one is seen. Seven symptoms, with an (i) line that
  tells them apart.
- **An evening symptom check.** Off by default, or a time the person picks (8:00 PM to start). One notification and one
  Today row: None today (one tap, with Undo) or Log symptoms. None today makes a day without symptoms a reading, not a
  gap. Advisor: he likes an end-of-day prompt alongside logging in the moment.
- **Not added:** weight loss or low-iron tiredness as symptoms to log. The advisor wasn't sure they belong. Weight loss
  you didn't intend stays a sign for a clinician (group 3).

**Decide:** does a new person start on Basic, or pick a style at set-up? Are the seven symptoms right?

### Group 2: Consistency in three groups, where a summary is wanted

Files: `handoff/prd/features/F1.js`, `F10.js`, `F11.js`, `handoff/prd/simple.js`, `claude/Florin decisions.md`
(Consistency), `claude/Florin data viz.md`

- **The groups:** Harder (Pellets, Hard: steps 1 and 2), Middle (Firm, Formed, Soft: 3 to 5), Looser (Loose, Watery:
  6 and 7). The advisor groups the seven into 3 or 4 bins in clinic and wants the clinician report to do the same.
  Watery is also counted on its own in the report, which gives the fourth bin without a fourth label.
- **Logging stays at seven tiles.** Same taps either way, and a step can always be grouped later; a group can never be
  split back into steps.
- **The person's usual stays on seven steps.** In the demo, Marcus has 7 Firm BMs in the last 30 days outside his
  usual (Formed to Loose). Read in groups, all 7 sit in Middle and the shift disappears. His 1 Watery BM would also be
  lumped in with 5 Loose ones.
- **Where the groups show:** a strip under the Form card's bars ("Harder 0 · Middle 34 · Looser 9" for Sarah, last 30
  days), a row on the Form page, and the clinician report (group 5).

**Decide:** three groups with Watery counted apart, or four named groups? Ask the advisor which he'd rather read.

### Group 3: Signs for a clinician

Files: `handoff/prd/features/F14.js`, `F1.js`, `F3.js`, `handoff/prd/simple.js`

- **Which signs prompt now.** The advisor's list: bright red blood in the stool (not only on the paper), a black or
  tar-like stool, loose BMs waking someone at night for more than a few nights, and weight loss they didn't intend.
- **The BM flag row gets four choices:** Red blood in the stool, Blood on the paper only, Mucus, Black or tar-like.
  Red blood and black open the sheet as today. Paper only and mucus are noted for the report, with no sheet and no
  Teal note, and today stays read against the usual.
- **Nights are counted.** A new detail, "Woke me up to go". A Looser BM marked so counts one night; 3 of the last 7
  nights opens the sheet. One or two nights go in the report. This separates a stomach bug from something that
  persists.
- **Weight from Apple Health.** With it connected, a drop of 5% or more over 6 months asks once whether it was meant.
  No opens the sheet. Weight is never charted or scored.
- **Any age.** No sign has an age threshold. (Colon cancer screening now starts at 45, not 50, but the app doesn't
  screen; the signs prompt at every age.)
- **Clear a sign once a clinician has looked at it.** "A clinician has looked at this", with what they found (optional:
  Hemorrhoids, A small tear, Something else, Prefer not to say). That sign then saves with a quiet line and goes in the
  report as seen; any other sign still prompts. Profile lists cleared signs with "Start prompting again". The
  advisor's example: someone with known hemorrhoids who bleeds now and then.
- **No screening suggestions.** The advisor was clear that a stool screening test is never a response to symptoms or
  flags, and only fits people at average risk. Nothing in the sheet or the report suggests one.
- **Kept until the advisor says otherwise:** fever and vomiting that won't stop still prompt.
- **When the prototype is rebuilt:** CLAUDE.md's alarm rule, `L.ALARM` and work/behave.js's phrase lists change with
  it.

**Decide (the advisor's call):** the number of nights, the weight drop and window, which signs can be cleared, and
whether fever and vomiting stay as prompts.

### Group 4: Onboarding and Apple Health

Files: `handoff/prd/features/F15.js`, `F16.js`, `F10.js`, `handoff/prd/simple.js`, `claude/Florin decisions.md`
(Onboarding), `claude/Florin sleep and integrations.md`

- **IBS isn't asked by name.** The advisor: asking about IBS can be fraught, since some people see it as a hand-wavy
  diagnosis. "I have IBS-D" and "I've been told I might have IBS" leave What brings you; "My BMs are often loose or
  urgent" joins it in plain words (our wording, so the IBS-D crowd still has a door).
- **A new optional step, Your gut history:** what a clinician has diagnosed (IBS, Celiac disease, Crohn's disease or
  ulcerative colitis, SIBO, Acid reflux, Diverticular disease, Hemorrhoids, Lactose intolerance, Something else, None,
  Prefer not to say) and tests they've had (Colonoscopy, Stool test, Breath test, Blood tests, A scan, None, Not
  sure). It feeds the clinician report. Florin reads the logs no differently for any answer. Short becomes 9 steps.
- **Apple Health connects, read only, for three things.** Weight, only to notice weight loss someone didn't mean
  (group 3), never charted or scored. Cycle, as Teal context on Symptoms: some people's symptoms change just before or
  during a period, and Florin can show whether symptom days fall more on period days, in counts, through the pattern
  gate. Workouts, as context: the advisor notes regular exercise often goes with fewer gut symptoms, worth seeing in a
  person's own logs. Periods in set-up offers the cycle connection.
- **None of it moves FloraScore.** Oura and a cycle app stay Not connected.

**Decide:** Crohn's disease or ulcerative colitis on the list. The rules say never mention IBD, and IBD is out of our
targeting. The report is more useful with it, and a person who has it shouldn't have to pick Something else. We lean
to listing it, with no claim or reading attached; counsel's call.

### Group 5: The clinician report, first design

Files: `claude/Florin clinician report.md` (new), `handoff/prd/simple.js` (out of scope line)

- **One page, a quick read.** Header and a one-line "a record, not a diagnosis"; Noted for a clinician first, when
  there is anything; stool form by week in the three groups; BMs a day and first BM time; symptom days and the top
  three; the check-in; context from Apple Health; gut history and tests at the foot.
- **Measures clinicians know.** Form in groups; Bristol numbers only if we license them. FloraScore stays off the
  page, since no clinician knows it.
- **Nothing suggests a test,** and no sign is read.
- **The advisor offered to review a sample.** Next step: build one from the demo person and send it.

**Decide:** license the Bristol numbers for the report? FloraScore off the page?

### Group 6: Confirmed, parked and questions back

Files: `claude/Florin app refresh brief.md` (a new section at the end)

- **Confirmed:** short check-in items in our own words, not IBS-SSS (adherence is the barrier, not data quality); no
  age threshold on signs.
- **Parked:** psychological screeners stay out of the pilot (reporting duty and liability).
- **Questions back:** the food pattern question asked again with an example, the form groups, the sign thresholds,
  and a sample report.

### The review page

Files: `review/gi-advisor-dec13/` (index.html, img/, fonts/)

Before and after for every change above. Before screens are the prototype as it stood on Dec 17 (Will's picks, light,
Sarah, 12 weeks); after screens are mockups in the app's colours. Numbers come from the demo model unless marked as
sample. Not part of any group: keep it or drop it with the branch.

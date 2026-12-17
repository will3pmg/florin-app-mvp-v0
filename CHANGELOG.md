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

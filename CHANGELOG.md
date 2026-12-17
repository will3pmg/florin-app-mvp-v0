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

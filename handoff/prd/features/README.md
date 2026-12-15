# One file per feature PRD

`build-prd.js` reads `F1.js` to `F19.js` here and draws each as a PRD in the Word file; `build-gdoc.js` reads the
same files for the Google Doc, a single running page. F5.js is the model: copy its shape.

| Field | What goes in it | Limit |
|---|---|---|
| id, name | "F1", "Log a BM" (as in build-prd.js's FEATURES) | |
| priority, plan, status, depends | "P0"; "Free", "Member" or "Free; why it moved Member"; "Decided" (Will picked or it's settled) or "Proposed"; the feature ids it needs | |
| why | `[[sentence, who and when?], ...]`: the problem, who it's for, the decision behind it | 3 items |
| what | Two or three sentences a new teammate could repeat | 3 sentences |
| how | `[[part, text], ...]`, or `[part, [[label, text], ...]]` for a short list. Exact copy in straight double quotes | 8 rows, about 50 words each |
| howNote | Optional: where example values come from | 1 line |
| states | `[[state, what changes], ...]`: new person, learning, no data, a sign for a clinician, Free, Dark, Easy | 6 rows |
| rules | What must never break here, beyond the rules every feature keeps | 3 |
| done | Acceptance criteria QA can test without asking | 6 to 10 |
| notIn | What we decided to leave out | 3 |
| open | `[[question, who decides, "first"?], ...]`; "first" marks a question that holds up the build (the Doc lists those under Decide first) | 2 |
| refs | `{ proto: "Screens, <row>.", figma: [page, node, what's there], code: "files" }` | |
| brief | `{ line: one sentence, decided: what was decided, by whom and when }` for the Doc's high level | 1 sentence each |

Copy follows CLAUDE.md: no em dashes, no exclamation points, no humour, no medical claims, our own words for form and
the check-in, every figure computed (an example figure is the demo's and says so in howNote).

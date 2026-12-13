# Product Backlog

Nov 28, 2026 · Kaitlin Mae Frani · Living copy: the **Product Backlog** doc in the PM practice folder on Claude.

## How this backlog works

The single ranked list of everything Split the Slip could do next: 25 stories pulled from the other PM docs and user feedback, with the top 4 planned as Sprint 1 (Nov 30 – Dec 6).

Where items come from: the Bug and Feedback Log (open bugs #19, #20), the Decision Log (deferred features #2, #10, #11, #32), the Product Roadmap (Tier 2 and 3), User Feedback, and unchecked items in the Launch Readiness Checklist and Retrospective.

The agile loop, once a week: **refine** (add and size stories) → **plan** (sprint goal, ~10–12 points) → **build and ship** (Definition of Done) → **review and retro** (show a tester, log what you learn).

Points measure size, not hours: 1 = an hour or two, 2 = half a day, 3 = a day, 5 = a few days, 8 = a week or more (split before a sprint).

## Epics

| Epic | Outcome | Stories |
| --- | --- | --- |
| E1 Trust the totals | Everyone believes the numbers are right before they send them | 4 |
| E2 Accurate scanning | Most receipts read right on the first try, on any phone | 4 |
| E3 Faster splitting | A big group, or a night with several receipts, can be split in under a minute | 5 |
| E4 Getting paid back | Friends pay the payer without extra steps | 2 |
| E5 Learn from users | Decisions come from real testers and usage, not guesses | 3 |
| E6 Quality and upkeep | It works for everyone, looks polished, and the scan server and key stay healthy | 4 |
| E7 Sharing the split | The message and link friends get are clear, specific and easy to act on | 3 |

## Product backlog

Re-ranked Dec 12 after adding B21–B26 (Kaitlin's ideas, Keslin's and Lillian's feedback); B14 and B15 moved up because testers asked for them.

| Rank | ID | User story | Epic | Source | Priority | Points | Status | Created |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | B01 | As the PM, I want 4 more people to test the app, so I know the P1–P3 fixes worked and can find new problems | E5 | User Feedback (3 of 5 testers) | Must | 3 | In sprint | Nov 28 |
| 2 | B02 | As a user with a hard receipt, I want the Claude double-check to actually run | E2 | Release 1.3.0; Console usage (Nov 29) | Must | 1 | In sprint | Nov 28 |
| 3 | B03 | As a payer, I want "Receipt says $X ✓ Matches" next to the bill total | E1 | Bugs #23–25 | Must | 5 | Done (v1.5.0) | Nov 28 |
| 4 | B04 | As an Android or Instagram user, I want the app to work when I open the link | E2 | Launch checklist, Retro | Must | 2 | In sprint | Nov 28 |
| 5 | B26 | As a payer, I want step 1 to ask "Who paid the bill?" separately from "Who's splitting it?", with my name remembered | E1 | User Feedback P3 (2 testers) | Must | 3 | Done (v1.6.0) | Dec 12 |
| 6 | B05 | As the owner, I want the Claude key replaced before Feb 28, 2027 | E6 | Decision #40 | Must | 1 | Ready | Nov 28 |
| 7 | B07 | As a screen reader user, I want clear labels and calm progress updates | E6 | Bug #19 | Should | 2 | Ready | Nov 28 |
| 8 | B06 | As a friend, I want each breakdown line to add up to my total to the cent | E1 | Bug #20 | Should | 2 | Ready | Nov 28 |
| 9 | B24 | As a user on the totals step, I want an arrow showing each person's breakdown expands | E6 | Keslin | Should | 1 | Ready | Dec 12 |
| 10 | B22 | As a payer, I want the message titled with the restaurant ("Lou Malnati's tab"), from the receipt or typed by me | E7 | Kaitlin | Should | 3 | Backlog | Dec 12 |
| 11 | B14 | As two people who shared one piece of a counted item, I want to split that one unit | E1 | Keslin (sushi), Decision #43 | Should | 3 | Backlog | Nov 28 |
| 12 | B08 | As the PM, I want 10 real receipt photos to run before every scanner change | E2 | Retrospective | Should | 3 | Ready | Nov 28 |
| 13 | B09 | As a user, I want the back gesture to return to the start screen | E3 | Nov 28 follow-up | Should | 2 | Ready | Nov 28 |
| 14 | B15 | As a payer, I want to save how I like to be paid (Venmo, Zelle, Cash App + handle) so it's in the message | E4 | Keslin, Decisions #2, #32 | Should | 5 | Backlog | Nov 28 |
| 15 | B23 | As a payer, I want to send just totals or the full breakdown | E7 | Keslin | Could | 3 | Backlog | Dec 12 |
| 16 | B10 | As the PM, I want an in-app "Did these totals look right?" prompt | E5 | Roadmap | Should | 3 | Backlog | Nov 28 |
| 17 | B11 | As the PM, I want to ask testers whether getting paid back is the bigger pain | E4 | PRD, Decision #2; Keslin's ask | Should | 2 | Backlog | Nov 28 |
| 18 | B12 | As a first-time user, I want the photo reader to preload | E2 | Roadmap | Should | 2 | Backlog | Nov 28 |
| 19 | B21 | As someone out with the same group at several places, I want to stack receipts into one split, each with its own tax and tip | E3 | Kaitlin | Should | 8 | Backlog | Dec 12 |
| 20 | B13 | As a big group, I want to tap a person and pick all their items | E3 | Roadmap | Should | 8 | Backlog | Nov 28 |
| 21 | B25 | As a friend in the group chat, I want the link preview to show the receipt overview | E7 | Lillian | Could | 8 | Backlog | Dec 12 |
| 22 | B16 | As the PM, I want privacy-friendly visit counts | E5 | Roadmap, Launch checklist | Could | 3 | Backlog | Nov 28 |
| 23 | B17 | As a payer, I want to send the split as an image | E1 | Decision #10 | Could | 5 | Backlog | Nov 28 |
| 24 | B18 | As a new user, I want one step at a time | E3 | Roadmap | Could | 8 | Backlog | Nov 28 |
| 25 | B19 | As a user, I want consistent icons and spacing | E6 | Roadmap | Could | 3 | Backlog | Nov 28 |
| 26 | B20 | As a returning user, I want a native iPhone app | E3 | Roadmap | Won't (for now) | — | Backlog | Nov 28 |

B21, B13, B25 and B18 are 8 points: split them before a sprint. B25 needs the scan server to draw a preview image per split.

## Sprint 1 plan

**Goal:** prove people trust the totals on real receipts and real phones. **Dates:** Nov 30 – Dec 6, 2026. **Planned:** 11 points.

- **B01 Run 4 more tester sessions (3):** 4 sessions logged; each tries the P1–P3 fixes; task 1 timed; new problems added with severity.
- **B02 Confirm the Claude double-check works live (1):** latest worker deployed; worker URL shows {"error":"method"}; a hard receipt shows "✓ Double-checked"; Console charge under $0.01.
- **B03 Receipt-total check (5):** "Receipt says $X ✓ Matches" when items + tax + tip equal the printed total; the difference in amber when not; typed bills can enter or skip a total; works on all 4 real receipts, tests added.
- **B04 Android and in-app browsers (2):** full split works on Android Chrome; link works inside Instagram and iMessage; problems logged.

**Stretch goal:** if all 4 are done early, pull in B06 (breakdown cents, 2 points), which serves the same goal. B07 (screen readers) goes to the top of Sprint 2.

**Sprint review (Dec 6):** demo the receipt-total check to a tester and log their reaction.

## Definition of Ready and Done

**Ready:** written as a user story; 3–5 acceptance criteria; 5 points or fewer; preview approved for layout or default changes.

**Done:** all acceptance criteria met; tests pass (and the real receipt photos for scanning changes); tested on the live link in a private tab, light and dark; pushed with the version bumped; logged in Release Notes (and the Bug or Decision Log if it applies).

## Agile rituals for a solo builder

| Ritual | When | Time | What you do |
| --- | --- | --- | --- |
| Sprint planning | Monday | 15 min | Set the goal; pull Ready stories that fit ~10–12 points |
| Daily check-in | Each work day | 2 min | Done, next, blocked |
| Backlog refinement | Wednesday | 15 min | Add items from User Feedback and the logs; size and re-rank |
| Sprint review | Friday or Saturday | 15 min | Show a tester what shipped; log their reaction |
| Retrospective | After the review | 10 min | Went well, didn't, one change; add to the Retrospective |

Record points finished each sprint (velocity); after 2–3 sprints, plan from the average.

# Product Backlog

Nov 28, 2026 · Kaitlin Mae Frani · Living copy: the **Product Backlog** doc in the PM practice folder on Claude.

## How this backlog works

The single ranked list of everything Split the Slip could do next: 40 stories from the PM docs, user feedback and two UI/UX reviews, with the top 4 planned as Sprint 1 (Nov 30 – Dec 6).

Where items come from: the Bug and Feedback Log (open bugs #19, #20), the Decision Log (deferred features #2, #10, #11, #32), the Product Roadmap (Tier 2 and 3), User Feedback, and unchecked items in the Launch Readiness Checklist and Retrospective.

The agile loop, once a week: **refine** (add and size stories) → **plan** (sprint goal, ~10–12 points) → **build and ship** (Definition of Done) → **review and retro** (show a tester, log what you learn).

Points measure size, not hours: 1 = an hour or two, 2 = half a day, 3 = a day, 5 = a few days, 8 = a week or more (split before a sprint).

## Epics

| Epic | Outcome | Stories |
| --- | --- | --- |
| E1 Trust the totals | Everyone believes the numbers are right before they send them | 6 |
| E2 Accurate scanning | Most receipts read right on the first try, on any phone | 5 |
| E3 Faster splitting | A big group, or a night with several receipts, can be split in under a minute | 6 |
| E4 Getting paid back | Friends pay the payer without extra steps, and the payer knows who's paid | 4 |
| E5 Learn from users | Decisions come from real testers and usage, not guesses | 3 |
| E6 Quality and upkeep | It looks intentional and polished, works for everyone, and the scan server and key stay healthy | 10 |
| E7 Sharing the split | Every message and link is clear, worth opening, and brings new people to the app | 6 |

## Product backlog

Re-ranked Dec 12 after the Sprint 1 review and two UI/UX reviews (Review 1: conversion-focused founder; Review 2: Gen Z consumer-social founder, whose takes you chose where they differed). B27–B40 come from those reviews; B16 and B17 moved up.

| Rank | ID | User story | Epic | Source | Priority | Points | Status | Created |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | B01 | As the PM, I want 4 more people to test the app | E5 | 5 sessions done (task 1 not timed) | Must | 3 | Done | Nov 28 |
| 2 | B02 | As a user with a hard receipt, I want the Claude double-check to run | E2 | Console usage (Nov 29) | Must | 1 | Done | Nov 28 |
| 3 | B03 | As a payer, I want "Receipt says $X ✓ Matches" next to the bill total | E1 | Bugs #23–25; v1.5.0 | Must | 5 | Done | Nov 28 |
| 4 | B26 | As a payer, I want "Who paid the bill?" separate from "Who's splitting it?" | E1 | Feedback P3; v1.6.0 | Must | 3 | Done | Dec 12 |
| 5 | B11 | As the PM, I want to know whether getting paid back is the bigger pain | E4 | Answered: all 5 testers | Should | 2 | Done | Nov 28 |
| 6 | B15 | As a payer, I want Venmo and/or Zelle in the message | E4 | All 5 testers; v1.7.0 | Must | 5 | Done | Nov 28 |
| 7 | B22 | As a payer, I want the message titled with the restaurant | E7 | Kaitlin; v1.7.0–1.7.1 | Should | 3 | Done | Dec 12 |
| 8 | B24 | As a user, I want an arrow showing step 4 rows expand | E6 | Keslin; v1.7.0 | Should | 1 | Done | Dec 12 |
| 9 | B32 | As a payer opening Send, I want Penny to stop covering "Back to start" | E6 | Review 1 (bug #31) | Must | 1 | Done (v1.8.0) | Dec 12 |
| 10 | B06 | As a friend, I want each breakdown line to add up to my total to the cent | E1 | Bug #20; Sprint 2 stretch | Should | 2 | Done (v1.8.0) | Nov 28 |
| 11 | B04 | As an Android or Instagram user, I want the app to work when I open the link | E2 | Sprint 2 stretch | Must | 2 | Ready | Nov 28 |
| 12 | B27 | As a friend in the group chat, I want my own "see what you had" link with my items and amount | E7 | Review 1 #1, Review 2, Lillian | Must | 5 | Backlog | Dec 12 |
| 13 | B28 | As a friend on my page, I want "Pay Kaitlin $26.20 on Venmo" with the amount filled in | E4 | Review 2; all 5 testers | Must | 2 | Backlog | Dec 12 |
| 14 | B16 | As the PM, I want privacy-friendly counts: visits, splits sent, link opens, friends who start their own split | E5 | Reviews 1 and 2 (moved up) | Must | 3 | Backlog | Nov 28 |
| 15 | B30 | As a visitor, I want one solid purple primary button per screen | E6 | Reviews 1 and 2 | Should | 1 | Done (v1.8.0) | Dec 12 |
| 16 | B29 | As a payer, I want Send to show the preview and Share right away, with pay-back setup as one line | E7 | Review 1 #2; keep the app-link switch (Review 2) | Should | 3 | Backlog | Dec 12 |
| 17 | B17 | As a payer, I want to share the split as a picture card | E1 | Decision #10; Review 2 (moved up) | Should | 5 | Backlog | Nov 28 |
| 18 | B37 | As a payer who just sent, I want a Penny celebration, "You'll get $X back", and an add-to-home-screen offer | E7 | Review 2 | Should | 2 | Backlog | Dec 12 |
| 19 | B38 | As a payer, I want to mark who's paid and nudge who hasn't | E4 | Review 2 | Should | 5 | Backlog | Dec 12 |
| 20 | B31 | As a first-time visitor, I want the main button in thumb reach and "See an example" as a real button, Penny still central | E6 | Review 1 #4, adjusted by Review 2 | Should | 2 | Backlog | Dec 12 |
| 21 | B33 | As a payer, I want Tax & tip collapsed to one line with settings behind an arrow | E3 | Review 1 #6 | Should | 3 | Backlog | Dec 12 |
| 22 | B35 | As a payer, I want the bottom bar to say "3 friends owe you $72.43" | E1 | Review 1 #10 | Should | 1 | Ready | Dec 12 |
| 23 | B14 | As two people who shared one piece of a counted item, I want to split that unit | E1 | Keslin, Decision #43 | Should | 3 | Backlog | Nov 28 |
| 24 | B07 | As a screen reader user, I want clear labels and calm progress updates | E6 | Bug #19 | Should | 2 | Ready | Nov 28 |
| 25 | B05 | As the owner, I want the Claude key replaced before Feb 28, 2027 | E6 | Decision #40; calendar Feb 20 | Must | 1 | Ready | Nov 28 |
| 26 | B08 | As the PM, I want 10 real receipt photos to run before every scanner change | E2 | Retrospective | Should | 3 | Ready | Nov 28 |
| 27 | B09 | As a user, I want the back gesture to return to the start screen | E3 | Nov 28 follow-up | Should | 2 | Ready | Nov 28 |
| 28 | B39 | As someone scanning, I want items to appear one by one while Penny reads | E2 | Review 2 | Could | 3 | Backlog | Dec 12 |
| 29 | B36 | As a user, I want each pastel colour to mean one thing (mint = settled) | E6 | Review 2 (instead of one-colour badges) | Could | 2 | Backlog | Dec 12 |
| 30 | B34 | As a user, I want the payer chip to hug the name and a slimmer app header | E6 | Review 1 #7, #9 | Could | 2 | Backlog | Dec 12 |
| 31 | B40 | As a user, I want one or two moments of playful copy | E6 | Review 2 | Could | 1 | Backlog | Dec 12 |
| 32 | B23 | As a payer, I want to send just totals or the full breakdown | E7 | Keslin | Could | 3 | Backlog | Dec 12 |
| 33 | B10 | As the PM, I want an in-app "Did these totals look right?" prompt | E5 | Roadmap | Should | 3 | Backlog | Nov 28 |
| 34 | B12 | As a first-time user, I want the photo reader to preload | E2 | Roadmap | Should | 2 | Backlog | Nov 28 |
| 35 | B21 | As someone out with the same group at several places, I want to stack receipts | E3 | Kaitlin | Should | 8 | Backlog | Dec 12 |
| 36 | B13 | As a big group, I want to tap a person and pick all their items | E3 | Roadmap | Should | 8 | Backlog | Nov 28 |
| 37 | B25 | As a friend, I want the link preview to show the split (server-drawn image) | E7 | Lillian; Review 2 | Could | 8 | Backlog | Dec 12 |
| 38 | B18 | As a new user, I want one step at a time | E3 | Roadmap | Could | 8 | Backlog | Nov 28 |
| 39 | B19 | As a user, I want consistent icons and spacing | E6 | Roadmap | Could | 3 | Backlog | Nov 28 |
| 40 | B20 | As a returning user, I want a native iPhone app | E3 | Roadmap | Won't (for now) | — | Backlog | Nov 28 |
| 41 | B41 | As a user, I want every button to be at least 44px to tap (− / + counts, × remove, Privacy link) | E6 | Visual regression pass (bug #38) | Should | 1 | Ready | Dec 12 |

**Proposed next sprints** (decided at each review): **Sprint 3, the loop:** B27 personal link, B28 prefilled Venmo button, B16 funnel counts (10 points), plus quick fixes B32 and B30. **Sprint 4, shareability:** B29 slim Send, B17 share card, B37 send celebration (10 points). **Then:** B38 mark paid and nudge, polish (B31, B33, B35, B36, B34, B40), B39. Split the 8-pointers (B21, B13, B25, B18) before any sprint. Test B28 on real iPhones and Androids.

## Sprint 1 plan

**Goal:** prove people trust the totals on real receipts and real phones. **Dates:** Nov 30 – Dec 6, 2026. **Planned:** 11 points.

- **B01 Run 4 more tester sessions (3):** 4 sessions logged; each tries the P1–P3 fixes; task 1 timed; new problems added with severity.
- **B02 Confirm the Claude double-check works live (1):** latest worker deployed; worker URL shows {"error":"method"}; a hard receipt shows "✓ Double-checked"; Console charge under $0.01.
- **B03 Receipt-total check (5):** "Receipt says $X ✓ Matches" when items + tax + tip equal the printed total; the difference in amber when not; typed bills can enter or skip a total; works on all 4 real receipts, tests added.
- **B04 Android and in-app browsers (2):** full split works on Android Chrome; link works inside Instagram and iMessage; problems logged.

**Stretch goal:** if all 4 are done early, pull in B06 (breakdown cents, 2 points), which serves the same goal. B07 (screen readers) goes to the top of Sprint 2.

**Sprint review (Dec 6):** demo the receipt-total check to a tester and log their reaction.

## Sprint 1 review

**Velocity: 9 of 11 planned points.** Ran Nov 30 – Dec 6, reviewed Dec 12.

| Story | Points | Result |
| --- | --- | --- |
| B01 Tester sessions | 3 | Done: 5 sessions; task 1 not timed |
| B02 Claude double-check live | 1 | Done (Console usage, Nov 29) |
| B03 Receipt-total check | 5 | Done (v1.5.0) |
| B04 Android and in-app browsers | 2 | Not started; Sprint 2 stretch |
| B26 Who paid / who's splitting (unplanned) | 3 | Done (v1.6.0) |

Learned: all 5 testers asked for a way to get paid back (answers B11, makes B15 top); 2 testers confused about who paid (fixed by B26); 9 problems logged (P1–P9).

**Retro:** sessions gave clear signals. Task 1 wasn't timed and B04 never started. Change: time task 1 in every session; line up an Android phone during planning.

## Sprint 2 plan

**Goal:** friends can pay the payer back straight from the message. **Dates:** Dec 14–20, 2026. **Planned:** 9 points (Sprint 1 velocity) + 4 stretch.

- **B15 How to pay me, in the message (5):** payer picks Venmo, Cash App or Zelle + handle once (remembered); message ends with a tappable Venmo/Cash App link or the Zelle email/phone (Zelle has no shareable links); can be turned off per message; tested with 2 testers paying back through it.
- **B22 Message titled with the restaurant (3):** name from the receipt when found; editable on the Send step; blank keeps today's message; "🧾 Lou Malnati's tab: Kaitlin paid $124.02".
- **B24 Expand arrow on the totals step (1):** arrow turns when a breakdown opens; screen readers hear expanded/collapsed.
- **Stretch:** B06 (2), then B04 (2).

**Success measure:** 2+ testers pay back using the message link; task 1 timed for every tester.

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

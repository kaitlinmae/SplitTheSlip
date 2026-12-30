# Product Backlog

Nov 28, 2026 · Kaitlin Mae Frani · Living copy: the **Product Backlog** doc in the PM practice folder on Claude.

## How this backlog works

The single ranked list of what Split the Slip builds next: 20 open stories from the PM docs, user feedback and three UI/UX reviews. Finished stories move to **Shipped and removed** below the list, so the top 5 rows are always the next week or two of work. Sprint 1 closed Dec 12 with 9 of 11 points done; Sprint 2 runs Dec 14–20.

**North star:** splits sent per week, plus friends who start their own split after opening one. Every story should move one of these two numbers; if it doesn't, it's a Could. Must is kept for the current and next sprint only.

Where items come from: the Bug and Feedback Log, the Decision Log, the Product Roadmap, User Feedback, the UI/UX reviews, and unchecked items in the Launch Readiness Checklist and Retrospective.

The agile loop, once a week: **refine** (add and size stories) → **plan** (sprint goal, ~10–12 points) → **build and ship** (Definition of Done) → **review and retro** (show a tester, log what you learn).

Points measure size, not hours: 1 = an hour or two, 2 = half a day, 3 = a day, 5 = a few days, 8 = a week or more (split before a sprint).

## Epics

Each story belongs to one of 8 epics. Upkeep with no change users can see sits in E8 and is labelled "Chore".

| Epic | Outcome | Stories |
| --- | --- | --- |
| E1 Trust the totals | Everyone believes the numbers are right before they send them | 1 |
| E2 Accurate scanning | Most receipts read right on the first try, on any phone | 2 |
| E3 Faster splitting | A big group, a regular crew, or a night with several receipts can be split in under a minute | 6 |
| E4 Getting paid back | Friends pay the payer without extra steps, and the payer knows who's paid | 3 |
| E5 Learn from users | Decisions come from real testers and usage, not guesses | 1 |
| E6 Design system | It looks designed as one system and works for everyone, on any thumb or screen reader | 1 |
| E7 Sharing the split | Every message and link is clear, worth opening, and brings new people to the app | 4 |
| E8 Ops (chores) | The scan server, the Claude key and the test receipts stay healthy | 2 |

## Product backlog

Ranked top to bottom; Priority uses MoSCoW. Re-ranked Dec 12 after the Sprint 1 review and three UI/UX reviews. Review 3 (a backlog review by the Gen Z founder) pulled the sticky Share fix out of B29, merged overlapping stories, removed four, split the 8-point stories and added B42–B47.

| Rank | ID | User story | Epic | Source | Priority | Points | Status | Created |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | B04 | As an Android or Instagram user, I want the app to work when I open the link | E2 | Carried from Sprint 1; v1.8.2 passes in emulators; real Android phone check left | Must | 2 | Ready | Nov 28 |
| 2 | B16 | As the PM, I want privacy-friendly counts of visits, splits sent, link opens and friends who start their own split | E5 | Reviews 1–3; Sprint 4 | Must | 3 | In sprint | Nov 28 |
| 3 | B27 | As a friend in the group chat, I want my own "see what you had" link with my items and amount | E7 | Review 1 #1, Review 2, Lillian; replaces B23; Sprint 4 | Must | 5 | In sprint | Dec 12 |
| 4 | B28 | As a friend on my page, I want "Pay Kaitlin $26.20 on Venmo" with the amount filled in | E4 | Review 2; all 5 testers; Sprint 4 | Must | 2 | In sprint | Dec 12 |
| 5 | B42 | As a payer who eats with the same friends, I want to add "the usual crew" in one tap | E3 | Review 3 (repeat use) | Should | 3 | Backlog | Dec 12 |
| 6 | B29 | As a payer, I want Send to show the preview and Share right away, and Tax & tip as one line with settings behind an arrow | E7 | Review 1 #2, #6; merges B33 | Should | 5 | Backlog | Dec 12 |
| 7 | B44 | As a payer, I want my recent splits saved on this phone, so I can reopen last Friday's bill | E4 | Review 3; needed before B38 | Should | 3 | Backlog | Dec 12 |
| 8 | B38 | As a payer, I want to mark who's paid and nudge who hasn't | E4 | Review 2; after B44 | Should | 5 | Backlog | Dec 12 |
| 9 | B43 | As a user, I want "Removed · Undo" for a few seconds after deleting a person or item | E3 | Review 3 | Should | 1 | Backlog | Dec 12 |
| 10 | B07 | As a screen reader user, I want clear labels and calm progress updates | E6 | Bug #19 | Should | 2 | Ready | Nov 28 |
| 11 | B05 | Chore: replace the Claude key before it expires on Feb 28, 2027 | E8 | Decision #40; due Feb 20 | Should | 1 | Ready | Nov 28 |
| 12 | B08 | Chore: a set of 10 real receipt photos that runs before every scanner change | E8 | Retrospective | Should | 3 | Ready | Nov 28 |
| 13 | B09 | As a user, I want the back gesture to return to the start screen | E3 | Nov 28 follow-up | Should | 2 | Ready | Nov 28 |
| 14 | B25 | As a friend, I want my personal link's preview to show the split (server-drawn image) | E7 | Lillian; Review 2; after B27 (cut from 8 to 5) | Could | 5 | Backlog | Dec 12 |
| 15 | B14 | As two people who shared one piece of a counted item, I want to split that unit | E1 | Keslin, Decision #43 | Could | 3 | Backlog | Nov 28 |
| 16 | B39 | As someone scanning, I want items to appear one by one while Penny reads | E2 | Review 2 | Could | 3 | Backlog | Dec 12 |
| 17 | B21 | As someone out with the same group at a second place, I want to add another receipt to the same people | E3 | Kaitlin (split from 8 points) | Could | 3 | Backlog | Dec 12 |
| 18 | B47 | As that same group, I want one combined total per person across all the receipts | E3 | Split from B21 | Could | 3 | Backlog | Dec 12 |
| 19 | B13 | As a big group, I want to tap a person and see and pick their items in one place | E3 | Roadmap (cut from 8 to 3) | Could | 3 | Backlog | Nov 28 |
| 20 | B17 | As a payer, I want to share the split as a picture card | E7 | Decision #10; Review 2; only if B16 shows links aren't opened | Could | 5 | Backlog | Nov 28 |

**Sprint 3, looks designed: shipped Dec 12 as v1.9.0** (B45, B31, B37, 10 points), built ahead of its dates without the rituals; its success test (3 new people tap the main button within 10 seconds, 2 call it polished) is still to run. **Sprint 4, one closed loop: re-planned for Dec 28 – Jan 3** (see Sprint 4 plan): B16 counts, B27 personal link, B28 prefilled Venmo button (10 points). Success: one friend opens their link, pays, and starts their own split. **Then:** B42 saved groups, B29 slim Send, B44 recent splits and B38 mark paid. B17 only if B16 shows people aren't opening links. Test B28 on real iPhones and Androids.

## Shipped and removed

**Shipped:** 21 stories, 49 points.

| ID | Story | Points | Shipped |
| --- | --- | --- | --- |
| B01 | Run tester sessions | 3 | Sprint 1 (5 sessions) |
| B02 | Claude double-check running live | 1 | Sprint 1 |
| B03 | Receipt-total check | 5 | v1.5.0 |
| B11 | Is getting paid back the bigger pain? (a question, answered by all 5 testers) | 2 | Sprint 1 |
| B26 | Who paid / who's splitting | 3 | v1.6.0 |
| B15 | Venmo and Zelle in the message | 5 | v1.7.0 |
| B22 | Message titled with the restaurant | 3 | v1.7.0–1.7.1 |
| B24 | Expand arrow on the totals step | 1 | v1.7.0 |
| B06 | Breakdown lines add up to the cent | 2 | v1.8.0 |
| B32 | Penny off the Back to start button | 1 | v1.8.0 |
| B30 | One solid purple button per screen | 1 | v1.8.0 |
| B46 | Share and Copy stay on screen | 1 | v1.8.3 |
| B35 | "5 friends owe you $75.00" bottom bar | 1 | v1.8.3 |
| B41 | 44px tap areas | 1 | v1.8.3 |
| B45 | Design polish pass (colour jobs, step ✓, slim header, playful lines) | 5 | v1.9.0 (Sprint 3) |
| B31 | First screen in thumb reach, example button, reader warms up early | 3 | v1.9.0 (Sprint 3) |
| B37 | Send celebration and add-to-home-screen offer | 2 | v1.9.0 (Sprint 3) |
| B48 | Copy pass from a UX writing audit (about 40 lines) | 2 | v1.10.0 |
| B49 | One group link with a name picker, instead of a link per friend | 3 | v1.12.0 (added to Sprint 4 on Dec 26) |
| B50 | Plain-language pass for older and second-language users | 2 | v1.13.0 |
| B51 | Share link shows as a "See your share and pay" card | 2 | v1.14.0 |

**Removed or merged on Dec 12 (Review 3):**

- **B23 removed** (send totals or the full breakdown): B27's personal link carries the detail.
- **B10 removed** ("Did these totals look right?" prompt): B03's receipt check and B16's counts answer it without an extra step.
- **B18 removed** (one step at a time): the app already runs in 4 steps.
- **B20 removed** (native iPhone app): the add-to-home-screen offer in B37 covers most of it (Decision #49).
- **Merged:** B33 into B29; B12 and bug #37 into B31; B19, B34, B36 and B40 into B45.
- **Split:** B21 into B21 and B47; B13 cut from 8 to 3 points; B25 cut from 8 to 5.
- **Pulled out:** the sticky Share button (bug #36) left B29 to become B46.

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

- **B15 How to pay me, in the message (5):** payer saves a Venmo handle and/or Zelle email or phone once (remembered; decision #46); message ends with a tappable Venmo link or the Zelle email/phone (Zelle has no shareable links); can be turned off per message; tested with 2 testers paying back through it.
- **B22 Message titled with the restaurant (3):** name from the receipt when found; editable on the Send step; blank keeps today's message; "🧾 Lou Malnati's tab: Kaitlin paid $124.02".
- **B24 Expand arrow on the totals step (1):** arrow turns when a breakdown opens; screen readers hear expanded/collapsed.
- **Stretch:** B06 (shipped early in v1.8.0), then B04 (2).

**Success measure:** 2+ testers pay back using the message link; task 1 timed for every tester.

## Sprint 4 plan

**Sprint goal:** one closed loop. A friend opens their own link, pays you back in one tap, and you can see it happen in the numbers. **Dates:** Mon Dec 28 – Sun Jan 3 (first planned for Dec 14–20, paused over the holidays with nothing started; re-planned Dec 25 with the same goal and scope). **Planned:** 10 points (B16, B27, B28), plus 2 carry-over tests with no points. **Planned on:** Sun Dec 13, the first sprint run with every ritual.

**Order of work:** B16 first, so link opens are counted from day one; then B27; then B28. Test the Venmo button on real phones by Wed Dec 30.

**B16 · Usage counts** (3 points, Must)

- [x] The app sends anonymous counts to the scan server: welcome views, splits started, splits sent, personal links opened, and splits started by someone who arrived from a shared link
- [x] Stored as daily totals only: no names, items, amounts, IP addresses or device IDs
- [x] The example bill is counted separately
- [x] A stats link only you can open (secret key) shows the last 7 and 30 days
- [x] The Privacy sheet says what's counted, in one plain line

**B27 · Each friend's own link** (5 points, Must)

- [x] Each friend's line in the message ends with their own link
- [x] The link holds only that friend's share (items, tax and tip, total), plus who paid and the tab name; nothing is stored on a server
- [x] Opening it shows a "Your share" page: Penny, tab name, who paid, their items and total, and "Split your own bill"
- [x] Under 500 characters for a 6-item share
- [ ] Opens correctly in Safari, Chrome and the Instagram in-app browser

**B28 · Pay in one tap** (2 points, Must)

- [x] With Venmo saved: "Pay Kaitlin $26.20 on Venmo" opens Venmo with the amount and a note filled in
- [x] With Zelle saved: the email or phone with a Copy button
- [ ] Tested on a real iPhone and a real Android phone with the Venmo app

**Built Dec 25 in v1.11.0** (ahead of the sprint start). 11 of 13 checks done. Left: paste the updated scan server into Cloudflare and add the `STATS_KEY` secret; then test a friend link and the Venmo button on a real iPhone and Android phone.

**Added Dec 26:** B49, one group link (3 points), pulled in by the product owner because per-friend links took too much space. Built in v1.12.0. Sprint 4 is now 13 points.

**Carried over** (no points):

- [ ] Sprint 2 review test: 2 testers pay you back through the message; time task 1 in each session
- [ ] Sprint 3 success test: 3 new people tap the main button within 10 seconds; at least 2 call it polished or ask what it's called

Not carried: B04's real-phone check (back to Ready), the home-screen offer check, and the Sprint 3 review write-up.

**Success measure:** by Jan 3, at least one friend opens their link and pays through the Venmo button, and the counts show the link open.

**Daily check-in** (2 minutes, in your notes): finished yesterday, doing today, what's in the way.

**Sprint review, Sun Jan 3:** demo the full loop with a tester, then show the week's counts. **Retro:** one thing to keep, one to change.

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

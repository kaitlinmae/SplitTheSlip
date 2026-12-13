# User Feedback

Living copy: the **User Feedback** doc in the PM practice folder on Claude. Fill in sessions there; this file is the template.

## Purpose

Watch 5 real people split a real bill with Split the Slip v1.3 and write down what they do and say. Five testers catch most usability problems; more mostly repeat them.

What we want to learn:

1. Can someone split a bill in under 30 seconds without help (the headline promise)?
2. Does scanning get the receipt right, and does the automatic double-check make it right when the first read is off?
3. Do people understand tapping names to assign items, the Everyone chip, and Even vs Proportional?
4. Would they send the split to their group chat, and would they use it again instead of Venmo's split or a calculator?

## How to run a session

Each session takes about 10 minutes, in person or on a video call with screen share.

1. **Set up:** the tester uses their own phone and a real receipt. Send them https://kaitlinmae.github.io/SplitTheSlip/?v=2
2. **Open with:** "I'm testing an app, not you. There are no wrong answers. Please think out loud as you go."
3. **Give the tasks** below one at a time, then stay quiet and watch. Time task 1.
4. **Write down** what they do, where they pause, and their exact words in quotes.
5. **End with** the wrap-up questions, then log the session the same day.

Rules so you don't lead them:

- Don't explain the app or point at buttons. If they ask "what do I do?", reply "What would you try?"
- Only help if they've been stuck for 30 seconds; note that you helped.
- Ask "why?" and "what did you expect?" instead of "did you like it?"
- Check **Privacy → version** at the bottom of the app so you know which version they tested.

## Tasks and questions

| # | Task to read out | What to watch for |
| --- | --- | --- |
| 1 | "You just ate with 2 friends and you paid. Use this to figure out what everyone owes you." | Time to finish; do they find Scan; do they add people and mark the payer (★) |
| 2 | "Check that the items match the receipt. Fix anything that's wrong." | Did the scan get it right; did "✓ Double-checked" appear; can they edit a name or price |
| 3 | "One dish was shared by everyone. Split it." | Do they find the Everyone chip or tap each name |
| 4 | "Your friend says tax should be split by what people ordered. Change that." | Do they understand Even vs Proportional |
| 5 | "Send everyone what they owe." | Do they find Send; what do they think of the message |

Wrap-up questions:

1. In one sentence, what does this app do?
2. What was confusing or slower than you expected?
3. How do you split bills today? Would you use this instead? Why or why not?
4. Would you send this link to a friend? What would you say about it?
5. If you could change one thing, what would it be?

## Session log

| # | Date | Tester | Phone | Task 1 time (sec) | Finished task 1 (on their own / with a hint / didn't finish) | What they said | Problems seen | Would use it (yes / maybe / no) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Nov 28 | Tester 1 | | | | "I thought taking it from the camera was the only option"; "I couldn't do 2 for Selina and 1 for Keslin" | P1, P2 | |
| 2 | | Keslin | | | | Sushi receipt: wanted to share one piece of a counted item; option for simple totals or breakdown; preferred payment method; arrow on step 4 rows | P4–P7 | |
| 3 | | Lillian | | | | "Make the link the overview of receipt when doing the share to group chat." | P8 | |
| 4 | | | | | | | | |
| 5 | | | | | | | | |

## Problems found

Each row is what got in a tester's way, why it happened, and the change it led to.

How feedback becomes a change:

1. **Session log:** write down what the tester did and said.
2. **Problems found:** name what got in their way and why it happens.
3. **Actions:** pick the fix, ship it, and log it in the Bug and Feedback Log, Decision Log and Release Notes.
4. **Retest:** check the fix with the next tester before marking it solved.

A problem seen by 2 or more testers is a pattern; fix those first. Severity: High = wrong money or can't finish, Medium = slows them down or confuses them, Low = cosmetic.

| # | Problem (what got in their way) | Evidence | Why it happens | Impact | Testers (of 5) | Severity | Fix | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P9 | No way to get paid back from the app | All 5 testers asked for a pay-back feature | The message lists amounts but not how to pay | Friends have to ask or switch apps | 5 | High | B15: Venmo and Zelle in the message (v1.7.0); waiting on testers to pay back through it | Shipped |
| P8 | The group-chat link preview doesn't show the split | Lillian: "Make the link the overview of receipt when doing the share to group chat." | Every split shares the same preview image | Friends must open the link to see what they owe | 1 | Low | Backlog B25 | To do |
| P7 | Didn't notice people on the totals step expand | Keslin: "In step 4, add a little accordion carat to indicate it can expand and collapse." | Nothing shows the rows open | Breakdowns go unseen | 1 | Medium | Backlog B24 | To do |
| P6 | No way to tell friends how to pay you | Keslin: "Add an option to add preferred method of payment such as Venmo or Zelle and their related info." | The message only lists amounts | Repayment is slower | 1 | Medium | Backlog B15 | To do |
| P5 | The message is one fixed format | Keslin: "Give the option of sending just the simple total or a breakdown shown in step 4." | One message style for every group | Some groups want short totals, others detail | 1 | Low | Backlog B23 | To do |
| P4 | Can't split one piece of a counted item | Keslin: "If we shared one item within the multiple amounts of that one item" (sushi receipt) | Counts are whole numbers per person | Shared pieces force a manual edit or a wrong total | 1 | High | Backlog B14 | To do |
| P3 | Unsure who paid the bill in the People step (2 testers) | Feedback: "can be a little misleading or unsure who paid the bill since the star is closely in transparency color" | The payer only had a faint outline and a purple star next to grey stars | People may mark the wrong payer, so the split says the wrong person is owed | 1 | Medium | v1.4.1–1.4.2 solid ★ chip (helped, not enough); v1.6.0 step 1 split into "Who paid the bill?" and "Who's splitting it?" (B26) | Shipped |
| P2 | Couldn't split an item with a quantity unevenly (3 tacos: 2 for Selina, 1 for Keslin) | Tester 1: "I couldn't do 2 for Selina and 1 for Keslin so the numbers for that was a bit off." | Shared items always split evenly between the people tapped | Wrong totals get sent to friends | 1 | High | Per-person counts (− / +) on items with a quantity (v1.4.0) | Shipped |
| P1 | Didn't know a photo already in the library would work | Tester 1: "When I first saw scan I thought taking it from the camera was the only option til I clicked on it." | "Scan" means camera; the button never mentioned the library | People who photographed the receipt earlier may not try the app | 1 | Medium | Renamed to "Add receipt photo" + "Take a photo or choose one from your library" (v1.3.4) | Shipped |

## Actions

Log problems in the Bug and Feedback Log, choices in the Decision Log, shipped changes in the Release Notes.

| Change | Problem | Logged as | Status |
| --- | --- | --- | --- |
| Renamed "Scan receipt photo" to "Add receipt photo" | P1 | Bug #26, release 1.3.4 | Shipped |
| Per-person counts (− / +) on items with a quantity | P2 | Bug #27, decision #43, release 1.4.0 | Shipped |
| Payer gets a solid chip with a filled ★; others show ☆ | P3 | Bug #28, release 1.4.1 | Shipped |

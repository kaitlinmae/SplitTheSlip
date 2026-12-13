# Release Notes: Split the Slip

Nov 26, 2026 · Kaitlin Mae Frani

Every release from the first build to v1.0, newest first. Testers should reload in a private tab to skip the copy their phone saved.

## Changelog

| Version | Date | What changed |
| --- | --- | --- |
| 1.8.3 | Dec 12 | **UI fixes from the visual regression pass.** Share and Copy now sit in a footer that stays on screen, so they're never cut off, and the Send screen always opens at the top, with a thin divider once you scroll (B46; bugs #36, #42, #43). "Add app link" moved above the preview, since it changes the message. With 3 or more friends, the bottom bar says "5 friends owe you $75.00" instead of cutting off names (B35, bug #39). The payer chip hugs the name instead of stretching across the screen (bug #40). The − / + count buttons, × remove buttons, the receipt check's Edit and the footer Privacy link all have 44px tap areas, with no change in how they look (B41, bug #38). In phone landscape, the welcome screen shrinks Penny and the title so the main button is on screen (bug #37) |
| 1.8.2 | Dec 12 | **Works inside Instagram and other in-app browsers (B04, Sprint 2).** Those browsers block normal copying, so Copy used to make you select the message yourself; it now tries a second, older copy method first, so one tap copies. If both are blocked, the message box opens already selected with "Press and hold the text below to copy it", styled like the rest of the app. Full split and receipt scan checked in emulated Android Chrome, Samsung Internet, Instagram (Android and iPhone) and Safari from iMessage |
| 1.8.1 | Dec 12 | **Fixes from a visual regression pass** (6 screen sizes, light and dark). "12,50" now means $12.50, not $1,250; duplicate names are blocked; names up to 40 characters (shortened with "…" only on chips); step 4 says "Owes" plus the first name on one line, with room before the arrow; money shows thousands separators ($1,250.00). Bugs #32–35 and #41 |
| 1.8.0 | Dec 12 | **Quick fixes.** Primary buttons are solid purple with white text, and the top "Add receipt photo" turns quiet once a bill has items so Send is the one primary button (B30). Penny sits inside the Send screen instead of covering the page behind it (B32, bug #31). Each person's breakdown lines now add up exactly to their Items total (B06, bug #20) |
| 1.7.1 | Dec 12 | Message keeps "The split is in!" and adds the tab name after it: "🧾 The split is in! Lou Malnati's tab: Kaitlin paid $124.02" |
| 1.7.0 | Dec 12 | **Get paid back (Sprint 2: B15, B22, B24).** The Send step asks how friends should pay you back (Venmo and/or Zelle, saved on this phone) and adds "Pay me back" with a tappable Venmo link or your Zelle email/phone, only when you paid; it can be switched off per message. The message is titled with the restaurant ("🧾 Lou Malnati's tab: Kaitlin paid $124.02"), read from the receipt or typed. Step 4 rows show an arrow that turns when a breakdown opens |
| 1.6.0 | Dec 12 | **Step 1 asks two questions.** "Who paid the bill?" (usually you; your name is remembered on this device and filled in on every new bill) and "Who's splitting it?". "Someone else paid" changes the payer for this bill only; tapping the payer's name edits it. No more stars on everyone (backlog B26, user feedback P3) |
| 1.5.2 | Nov 28 | Finds the tip on Amount / Tip / Payment rows even when the amount is garbled ("7.25 $16.77 $124.02"), so the deep-dish receipt now reads tax $11.31, tip $16.77, bill $124.02. A read that sees a Tip line but no tip, or a total bigger than items + tax + tip, now goes to the Claude double-check instead of passing |
| 1.5.1 | Nov 28 | Receipt check says "Receipt says $90.07 before tip · ✓ Matches" when the printed total doesn't include the tip, so it no longer looks like it disagrees with a Bill total that does |
| 1.5.0 | Nov 28 | **Receipt-total check (backlog B03, Sprint 1).** After a scan, a line under Bill total compares the app with the receipt's printed total: green "✓ Matches", or amber "$11.31 short. Check the tax or a missing item." / "$X over". Typed bills can add the printed total with "Check against the receipt total", or skip it |
| 1.4.2 | Nov 28 | Payer chip keeps the solid purple and a filled ★ but drops the word "Paid", which could be read as "already paid me back". The bottom bar still says "Alex paid $X" |
| 1.4.1 | Nov 28 | Clearer payer: the person who paid gets a solid purple chip with a "★ Paid" label; everyone else shows an outline ☆ to tap. Before, the payer only had a faint outline and a slightly darker star |
| 1.4.0 | Nov 28 | **Split by count.** Items that start with a quantity ("3 Al Pastor Tacos") let you tap a name and use − / + to set how many each person had (2 for Selina, 1 for Keslin). Shows "$5.00 each" and "1 of 3 left to assign"; Send waits until the counts add up. Everyone still shares it evenly. From Tester 1's feedback |
| 1.3.4 | Nov 28 | "Scan receipt photo" is now "Add receipt photo", with "Take a photo or choose one from your library" under it on the welcome screen (Tester 1 thought scanning was camera-only) |
| 1.3.3 | Nov 28 | Link-preview image updated to "Free · no sign-up · nothing to download" (the old image still said "your photo never leaves your phone"); renamed to og-v2.png so apps fetch the new one |
| 1.3.2 | Nov 28 | Bottom bar's second line is clearer: "Alex paid $133.29" instead of "Alex paid · updates as you tap", and "3 items left to assign" instead of "3 items not assigned yet" |
| 1.3.1 | Nov 28 | Version number moved from the footer into the Privacy sheet, so it's out of users' way but still easy for testers to check |
| 1.3.0 | Nov 28 | **Automatic double-check.** No more "Read it with Claude" button: if the first on-device pass doesn't add up, Claude reads the photo automatically and the app shows "✓ Double-checked" (faster than the old 6 on-device passes). If Claude isn't available, the app quietly falls back. New trust line "Free · No sign-up · Nothing to download", matching share preview, and a Privacy link in the footer |
| 1.2.1 | Nov 28 | Claude reads no longer show a "left today" countdown; people only hear about the limit if they reach it. The daily limit now resets at midnight Pacific instead of 4 pm (UTC midnight) |
| 1.2.0 | Nov 28 | **Hybrid scanning.** When the free on-device read doesn't add up (or finds nothing), the app offers "Read it with Claude". Only if tapped, the photo goes through a small Cloudflare server to Claude Haiku 5.5. 5 per person per day, $5/month spend cap. Privacy wording updated |
| 1.1.6 | Nov 27 | Catches a badly garbled "Subtotal" ("Sublotal", "5ubtota1", or unreadable) so it's never added as an item; shows the version number in the footer so testers can tell whether their phone has the latest copy |
| 1.1.5 | Nov 27 | Tax and tip come only from the receipt: new bills start at 0% tip (was 18%), a scan with no tax or tip sets both to $0 instead of keeping old values, and tax is no longer filled in from total − subtotal unless the receipt prints a tax line or that amount. If the total is higher than the items with no tax listed, the app says so |
| 1.1.4 | Nov 27 | Recognises the subtotal by its maths (a line equal to the items above it), catches garbled "Total" labels so the total is never added as an item, and skips $0.00 items such as all-you-can-eat lines; tuned on a third real receipt |
| 1.1.3 | Nov 27 | Reads receipts at any angle (tilted and sideways), finds the paper by colour so wooden tables aren't read, judges colour against the room's lighting, joins item names that wrap onto two lines, drops capital-letter scraps ("SER"), and works out tax from total minus subtotal when it's misread or missing; tuned on a second real receipt |
| 1.1.2 | Nov 27 | Example bill shows a pinned banner with Penny and a clear "← Back to start" button; tapping names, Everyone, ★ or tax and tip keeps it an example, adding or editing people or items makes it your own bill (owner feedback) |
| 1.1.1 | Nov 27 | "← Back to start" link returns to the first screen from the example or a blank bill (owner feedback) |
| 1.1 | Nov 27 | Tier 1 conversion release: first screen with Penny the mascot (sample dinner behind "See an example"), Everyone chip on each item, sticky who-owes-what bar with Send, send screen with Share to group chat, Copy text and an app-link switch, new message "🧾 The split is in!", Penny cheers when a scan matches the subtotal, link preview image and app icons |
| 1.0 | Nov 26 | Long item names wrap and the box grows; breakdown prices stay on screen |
| 0.15 | Nov 26 | Scanned tip keeps % or $ from the receipt; Even is the default and splits straight away; Proportional shows a note until items are assigned |
| 0.14 | Nov 26 | Reads sideways and cluttered photos: crops to the paper, turns receipts upright, checks items against the subtotal, keeps fee lines, asks for tax when unreadable |
| 0.13 | Nov 26 | Photo clean-up before reading (light, black and white, straightening); drops garbage lines; fixes misread digits |
| 0.12 | Nov 26 | Fixed blank white screen on older iPhones (iOS 17.4 and earlier) |
| 0.11 | Nov 26 | Published to GitHub Pages with README, LICENSE, NOTICE and tests; copyright footer |
| 0.10 | Nov 26 | Scan button moved to the top; People became step 1; add-or-replace prompt when scanning over typed items; photo reader version pinned |
| 0.9 | Nov 26 | Release-readiness fixes: receipt reader kept items like "Vegetable", clear selected names, no copying while items are unassigned, Undo for New bill, damaged-save recovery, higher contrast |
| 0.8 | Nov 26 | Free on-device receipt reader added to the single-file app so scanning works outside Claude |
| 0.7 | Nov 26 | Group-chat text stays in sync with edits and flashes on change |
| 0.6 | Nov 26 | Shorter group-chat message: "food tab, $105 total paid by Alex:" |
| 0.5 | Nov 26 | Pastel, minimal restyle |
| 0.4 | Nov 24 | Installable web app (PWA) zip, never published and later discarded: on-device OCR with the scanner bundled for offline use, share sheet, home-screen icon, offline cache; fixed off-centre scan button |
| 0.3 | Nov 24 | Fixed "New bill" button text wrapping onto two lines |
| 0.2 | Nov 24 | First build as a Claude artifact (thermal-receipt style): scan with Claude, tap to assign, shared items, tax and tip, per-person breakdown, copy summary; 20,000 random bills tested with 0 rounding mismatches |
| 0.1 | Nov 24 | MVP PRD written after the requirements session |

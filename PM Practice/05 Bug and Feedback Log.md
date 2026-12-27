# Bug and Feedback Log: Split the Slip

Nov 26, 2026 · Kaitlin Mae Frani

Every issue found through owner testing and the release review, with its root cause and fix, newest first.

## Issues

44 of 47 issues are fixed, 1 is open (#19, screen readers, backlog B07), and 2 reports turned out not to be bugs. Issues 1–2 come from the Nov 24 build, 3–20 from Nov 26 testing and review, 21–31 from real receipts and tester feedback (Nov 27 – Dec 12), 32–43 from a visual regression pass on Dec 12, 44 from in-app browser testing (B04), 45 from a question about splitting for a friend, and 46–47 from a real dinner at Chili's (Dec 26).

| # | Issue | Root cause | Fix | Severity | Status |
| --- | --- | --- | --- | --- | --- |
| 47 | The "$5.00 each" note under a counted item showed $0.00 until something else changed | The note wasn't redrawn when the price was typed | Note refreshes as you type the price (v1.13.1) | Low | Fixed |
| 46 | Chili's "3 For Me" was read as 3 items, so it needed three taps of counts | Any name starting with 2–20 counted as a quantity, with no way to say no | Menu-style names ("3 For Me", "2 for $25", "3 Cheese Pizza", "7 Layer Dip", "6 pc Wings") are one item; a "Not 3 items?" link turns counts off for any item (v1.13.1) | Medium | Fixed |
| 45 | Splitting for a friend: if the app didn't know who you were, it said "You'll get $X back" and added your Venmo to a bill someone else paid | When "you" wasn't set, the app assumed you paid | "You" and pay-back info only when the app knows you're the payer (v1.9.1) | Medium | Fixed |
| 44 | Inside Instagram, Copy made you select and copy the message by hand | In-app browsers block the modern clipboard and have no share sheet | Second copy method tried first; the hand-copy box only shows if both are blocked, pre-selected (v1.8.2) | Medium | Fixed |
| 43 | On iPhone SE, the tab-name box slides under the Send title when scrolling, with no divider | The scrolling area has no top edge | Divider appears under the title once the Send screen scrolls (v1.8.3) | Low | Fixed |
| 42 | In landscape, the Send screen opens scrolled down, leaving the "Saved on this phone" hint without its fields | Focus jumps to the Share/Copy button, scrolling past the fields | Send opens at the top; Share and Copy moved to a footer, so focus no longer scrolls (v1.8.3) | Low | Fixed |
| 41 | No thousands separator: "$1250.00" | Money formatting didn't group digits | Shows "$1,250.00" everywhere, in the app and the message (v1.8.1) | Low | Fixed |
| 40 | Payer chip stretches the full width with an empty purple pill | The chip fills its row | Cause was a shared style name with the Send screen; the chip now hugs the name (v1.8.3) | Low | Fixed |
| 39 | Bottom bar cuts off mid-name with big groups ("Kesli…") | It lists every person | 3+ friends: "5 friends owe you $75.00" (B35, v1.8.3) | Low | Fixed |
| 38 | Tap targets under 44px: − / + count buttons 30px, × remove 32px, footer Privacy link 19px tall | Sized for looks, not fingers | 44px tap areas on − / +, ×, Edit and Privacy, same look (B41, v1.8.3) | Low | Fixed |
| 37 | In phone landscape, the welcome screen's main button is entirely off-screen | Penny and the headline fill the short screen | Short screens shrink Penny and the title; button fits in landscape (v1.8.3) | Medium | Fixed |
| 36 | Share/Copy button cut off at the bottom of the Send screen on every phone, with no hint to scroll; on iPhone SE half the preview is hidden too | The setup fields push the button below the scrolling area's edge | Share and Copy in a footer that stays on screen (B46, v1.8.3) | Medium | Fixed |
| 35 | Step 4 cramped with long payer names: "Owes Maximiliana Rodríguez-" breaks at the hyphen; amount touches the arrow on small Androids | Long subtitle and tight spacing | "Owes" uses the first name on one line; more room before the arrow (v1.8.1) | Medium | Fixed |
| 34 | Names silently cut at 24 characters, mid-word ("Maximiliana Rodríguez-Fe") | Name fields had a 24-character limit | Limit 40; long names end with "…" on chips but stay whole in totals and the message (v1.8.1) | Medium | Fixed |
| 33 | Duplicate names accepted ("Sam", "Sam", "sam "), so the message lists two "Sam" lines | No check for repeats | Blocked, ignoring capitals and spaces, with "Sam is already here. Add a last initial…" (v1.8.1) | High | Fixed |
| 32 | A comma in a price makes it 100× too big: "12,50" became $1,250.00 | Commas were stripped as thousands separators | "12,50" now means $12.50; "1,250" still means $1,250 (v1.8.1) | High | Fixed |
| 31 | Penny covers the "Back to start" button when the Send screen opens (example bill) | Penny sits above the sheet at a fixed spot, over the banner behind it | Penny moved inside the Send screen's header (B32, v1.8.0) | Low | Fixed |
| 30 | Still confusing who paid vs who's splitting in step 1 (second tester) | One list mixed the payer with everyone else; the star had to be learned | Step 1 split into "Who paid the bill?" and "Who's splitting it?"; payer name remembered | Medium | Fixed |
| 29 | Tip and paid total ($124.02) not detected from the Amount / Tip / Payment row | The reader lost the "10" in $107.25, so tip + amount didn't add up; and since items matched the subtotal, the read counted as good and Claude never double-checked | Match tip + an already-found total to the payment; reads with a missed tip or an unexplained bigger total go to Claude | High | Fixed |
| 28 | Hard to tell who paid in the People step (user feedback) | Payer only had a faint lavender outline and a purple star next to grey stars | Solid purple chip with a filled ★; outline ☆ on everyone else ("Paid" label dropped in 1.4.2) | Medium | Fixed |
| 27 | Can't split a multi-quantity item unevenly (3 tacos: 2 for one person, 1 for another), so totals were off | Shared items always split evenly between the people tapped | Items with a quantity get per-person counts (− / +); Send waits until they add up | High | Fixed |
| 26 | "Scan receipt photo" read as camera-only; tester didn't know the photo library worked (user feedback) | "Scan" means camera to most people | Renamed to "Add receipt photo" + "Take a photo or choose one from your library" | Medium | Fixed |
| 25 | Same receipt showed $255.29 again on the phone | A garbled "Subtotal" on the phone's photo wasn't recognised, so $122 was added as an item; no way to tell which version the phone had | Labels close to "Subtotal" count; a line equal to the items above it, followed by a slightly larger total, becomes the subtotal; version shown in the Privacy sheet | High | Fixed |
| 24 | App filled in tax or tip that the receipt didn't list | New bills defaulted to an 18% tip, scans kept the old tax/tip, and tax was guessed from total − subtotal | Tax and tip only from the receipt; otherwise $0, with a note if the total is higher than the items | High | Fixed |
| 23 | Total added as an item; app showed $255.29 instead of $133.29 | "Subtotal" misread as "total" and a garbled "Total" label read as a food name | Subtotal recognised by its maths; fuzzy total labels; nothing below the subtotal becomes an item | High | Fixed |
| 22 | Second real receipt read as noise; "SER" shown as an item | Receipt tilted about 20° plus sideways; light wooden table treated as paper; fixed-width font lines up in columns too | Search every angle, try a quarter turn, find paper by colour against the lighting, drop capital scraps | High | Fixed |
| 21 | No way back to the first screen from the example | No link or button back | Pinned "Example bill" banner with "← Back to start" | Medium | Fixed |
| 20 | Breakdown lines can differ by a cent from a person's Items total | Each line rounds on its own; the total uses exact allocation | Show each person's exact cent share per line | Low | Fixed |
| 19 | Screen readers announce every 1% of scan progress; price fields all called "Price" | Live region updates too often; generic labels | Throttle updates; label "Price for &lt;item&gt;" | Low | Open |
| 18 | Long item names cut off | Item name was a single-line field | Wrapping text box that grows; breakdown keeps prices on screen | Medium | Fixed |
| 17 | Proportional vs Even showed no change after a scan | Tax and tip only shared for assigned items; all were unassigned | Even splits straight away; note for Proportional | Medium | Fixed |
| 16 | Scanned tip ignored whether the receipt used % or $ | Always set $ mode | Printed % sets % mode; $ tip sets $ mode | Low | Fixed |
| 15 | Real receipt photo read as nonsense ("y J a V2 18.77") | Receipt was sideways; glass, can and hand read as text | Detect sideways, crop to paper, blank background, retry passes | High | Fixed |
| 14 | "Restaurant Fee (3.00%)" skipped; false "items missing" warning | % lines skipped; total included a written-in tip | Keep fee lines; check items against the subtotal | Medium | Fixed |
| 13 | "Found 1 items" | Missing plural | Plural fix | Low | Fixed |
| 12 | Messy photos gave 4 of 7 items with names like "pura" | Raw colour photo sent to the reader | Clean up light, black and white, straighten; read as one block | High | Fixed |
| 11 | White screen on owner's iPhone | CSS light-dark() unsupported on iOS 17.4 and earlier | Plain colours with a dark-mode media query | Blocker | Fixed |
| 10 | Scan button did nothing | index.html opened as a file preview, where scripts don't run | Not a bug; tested from the GitHub Pages link instead | Low | Won't fix |
| 9 | Changes not showing in the Claude app | App kept a cached copy | Not a bug; reopen from the artifacts list or a browser | Low | Won't fix |
| 8 | Undo bar never hid | CSS display overrode the hidden attribute | Hidden rule added; caught in testing | Medium | Fixed |
| 7 | Group-chat text looked stale after edits | Fallback copy box kept the first copied text | Keep it in sync; flash on change; clear "Copied!" | Medium | Fixed |
| 6 | New bill erased everything with no undo | No confirmation or undo | 8-second Undo | High | Fixed |
| 5 | Group message wrong while items unassigned | Tax and tip on unassigned items charged to assigned people | Copy off until all assigned; tax only on assigned share | High | Fixed |
| 4 | Selected names indistinguishable (1.13:1 contrast) | Pastel selected state too close to unselected | Solid purple, white text and a check mark | High | Fixed |
| 3 | Receipt reader dropped "Vegetable Tempura", "Cashew Chicken" | Skip words matched inside item names | Match payment words only at line start, whole words | Blocker | Fixed |
| 2 | "Scan receipt photo" text off-centre in the PWA | Button layout | Centred; cache version bumped so phones pick up the fix | Low | Fixed |
| 1 | "New bill" button text wrapped onto two lines | Button too narrow for its label | Kept on one line | Low | Fixed |

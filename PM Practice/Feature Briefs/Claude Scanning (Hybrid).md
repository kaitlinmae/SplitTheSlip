# Feature Brief: Claude Scanning (Hybrid)

**Status:** Shipped as v1.2.0 (Nov 28, 2026) · **Owner:** Kaitlin Mae Frani

## Problem
The free on-device reader (Tesseract.js) struggles with curled, tilted or dim receipts. Real tests added the subtotal as an item ($255.29 instead of $133.29) and lost tax labels. Each fix helps one receipt shape but can't match a model that reads like a person.

## Goal
Get hard receipts right without giving up "free, no sign-up, private by default".

## Solution
1. The free reader tries first, as before.
2. If the read passes its checks (items match the subtotal, or the total adds up), nothing changes.
3. If it fails or finds nothing, the app offers **Read it with Claude**. Only if tapped, the photo goes through a small Cloudflare Worker to Claude Haiku 5.5, and the result replaces the free read (undo still works).

## Cost
| | Per scan | Per 1,000 scans |
| --- | --- | --- |
| Haiku 5.5 (~2,700 tokens in, ~350 out) | ~$0.0005 | ~$0.45 |

## Risks and protections
| Risk | Protection |
| --- | --- |
| Someone runs up the bill | $5 monthly Console spend limit, no auto-reload; 5 scans per person per day; 300 a day overall |
| Key leaks | Stored only as a Cloudflare secret; expires every 3 months |
| Endpoint used as a free Claude proxy | App sends only the photo; the instructions live on the server; only the app's site is accepted |
| Privacy promise | Ask first; wording changed to "Receipts are read on your phone", README explains when Claude is used |
| Server down or limit hit | Clear message; the free read's items stay so the person can fix them by hand |

## Success check
- Hard receipts (the four real test receipts) come out right after one Claude tap.
- Fewer than 1 in 3 scans need Claude.
- Spend stays under $5 a month.

## Upkeep
Replace the API key around Feb 20, 2027 (see `server/README.md`).

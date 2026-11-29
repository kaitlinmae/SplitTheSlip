# Feature Brief: Claude Scanning (Hybrid)

**Status:** Shipped as v1.2.0, made automatic in v1.3.0 (Nov 28, 2026) · **Owner:** Kaitlin Mae Frani

## Problem
The free on-device reader (Tesseract.js) struggles with curled, tilted or dim receipts. Real tests added the subtotal as an item ($255.29 instead of $133.29) and lost tax labels. Each fix helps one receipt shape but can't match a model that reads like a person.

## Goal
Get hard receipts right without giving up "free, no sign-up, private by default".

## Solution
1. The free reader tries first, as before.
2. If the read passes its checks (items match the subtotal, or the total adds up), nothing changes.
3. If the first pass fails or finds nothing, the photo goes automatically through a small Cloudflare Worker to Claude Haiku 5.5, and the app shows **✓ Double-checked** (undo still works). If Claude isn't available, the remaining on-device passes run instead.

*v1.2.0 asked first with a "Read it with Claude" button. Changed in v1.3.0 (decision #41): people didn't know what it meant, and automatic is faster.*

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
| Privacy promise | Trust line no longer claims photos stay on the phone ("Nothing to download"); footer Privacy sheet and README explain when Claude is used |
| Server down or limit hit | Clear message; the free read's items stay so the person can fix them by hand |

## Success check
- Hard receipts (the four real test receipts) come out right after one Claude tap.
- Fewer than 1 in 3 scans need Claude.
- Spend stays under $5 a month.

## Upkeep
Replace the API key around Feb 20, 2027 (see `server/README.md`).

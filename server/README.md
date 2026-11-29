# Scan server

`scan-worker.js` is the small server behind **Read it with Claude**. It runs on Cloudflare Workers at
`https://splittheslip-scan.kaitlinfrani.workers.dev` and is deployed by pasting this file into the
Cloudflare dashboard (Worker → **Edit code** → **Deploy**). It is not deployed from this repo.

## What it needs in Cloudflare

| Setting | Name | What it is |
| --- | --- | --- |
| Secret | `ANTHROPIC_API_KEY` | The Claude Console API key. Never put it in this repo. |
| KV binding | `SCANS` | Counts scans per person per day. |

## Protection

- Only accepts requests from `https://kaitlinmae.github.io`.
- 5 Claude scans per person (IP address) per day, 300 a day for everyone (`PER_DAY`, `DAILY_CAP`). Days reset at midnight Pacific.
- The Claude Console's monthly spend limit ($5) is the hard stop.
- The app sends only the photo; the instructions to Claude live here, so the server can't be used as a general Claude proxy.

## Replacing the API key (expires every 3 months)

1. Claude Console → API Keys → Create key (same settings).
2. Cloudflare → Worker → Settings → Variables and Secrets → edit `ANTHROPIC_API_KEY`.
3. Delete the old key in the Console.

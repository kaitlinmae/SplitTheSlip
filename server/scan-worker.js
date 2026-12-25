// Split the Slip — receipt scan server (Cloudflare Worker)
// Copyright (c) 2026 Kaitlin Mae Frani. All rights reserved. See LICENSE.
//
// The app calls this only when the free on-device reader fails its checks and the
// person taps "Read it again with Claude". It sends the photo to Claude and returns
// the items as JSON. The Claude API key lives in Cloudflare as the secret
// ANTHROPIC_API_KEY and is never sent to the app.
//
// Cloudflare setup: a secret named ANTHROPIC_API_KEY, a secret named STATS_KEY (any long
// password, for the /stats page), and a KV namespace bound as SCANS.
//
// Usage counts (B16): POST /count {"e":"welcome"} adds 1 to today's total for that event.
// Only daily totals are kept: no names, items, amounts, IP addresses or device IDs.
// GET /stats?key=STATS_KEY shows the last 7 and 30 days.
// Protection: only the app's own site may call it, each person gets PER_DAY scans a day,
// the whole app gets DAILY_CAP a day, and the Console's monthly spend limit caps the bill.

const ALLOWED_ORIGINS = ['https://kaitlinmae.github.io'];
const PER_DAY = 5;          // Claude scans per person (IP address) per day
const DAILY_CAP = 300;      // Claude scans for everyone combined per day
const MODEL = 'claude-haiku-5-5';
const MAX_IMAGE_BYTES = 4_500_000;
// Events the app may count. ex_* = the example bill, kept apart from real splits.
const EVENTS = {
  welcome: 'Opened the app',
  start: 'Started a split',
  sent: 'Sent a split',
  open: 'Opened a friend link',
  refstart: 'Started a split after a shared link',
  ex_start: 'Explored the example',
  ex_sent: 'Sent the example',
};
const COUNT_TTL = 60 * 60 * 24 * 400;   // keep daily totals about 13 months
const pacificDay = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(d);

const PROMPT = `You read restaurant receipts. Extract every ordered line item from the attached receipt photo.
Return ONLY JSON, no prose, in this shape:
{"place":"Restaurant name","items":[{"name":"string","price":12.50}],"subtotal":40.00,"tax":1.23,"tip":0,"tipPct":0,"total":45.67}
Rules: place is the restaurant or business name printed on the receipt, or "" if none. price is the line total in dollars (quantity x unit price). Keep one entry per printed line, with the quantity at the start of the name if printed (e.g. "2 Fish Tacos").
Skip lines priced $0.00. Discounts are items with negative prices. Do not include subtotal, tax, tip, gratuity, fees paid by card, or total lines as items, but do include service or restaurant fees that are part of the subtotal.
subtotal is the printed subtotal. tax is the printed tax. tip is the tip or gratuity actually charged; tipPct is its percentage only if the receipt prints one (ignore suggested-tip tables). total is the printed bill total before any tip written in by hand.
If subtotal, tax, tip, or total is not printed, use 0. Never estimate tax or tip. If the image is not a receipt, return {"items":[]}.`;

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = ALLOWED_ORIGINS.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': allowed ? origin : ALLOWED_ORIGINS[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin',
    };
    const reply = (status, body) => new Response(JSON.stringify(body), {
      status, headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });

    if (request.method === 'OPTIONS') return new Response(null, { status: allowed ? 204 : 403, headers: cors });
    const path = new URL(request.url).pathname;
    if (path === '/stats') return stats(request, env);
    if (path === '/count') {
      if (request.method !== 'POST') return reply(405, { error: 'method' });
      if (!allowed) return reply(403, { error: 'origin' });
      if (!env.SCANS) return reply(500, { error: 'setup' });
      let e;
      try { ({ e } = JSON.parse(await request.text())); } catch { return reply(400, { error: 'bad_request' }); }
      if (!Object.hasOwn(EVENTS, e)) return reply(400, { error: 'event' });
      const key = `c:${pacificDay()}:${e}`;
      const n = (+(await env.SCANS.get(key)) || 0) + 1;   // can be off by one under heavy traffic
      await env.SCANS.put(key, String(n), { expirationTtl: COUNT_TTL });
      return new Response(null, { status: 204, headers: cors });
    }
    if (request.method !== 'POST') return reply(405, { error: 'method' });
    if (!allowed) return reply(403, { error: 'origin' });
    if (!env.ANTHROPIC_API_KEY || !env.SCANS) return reply(500, { error: 'setup' });

    let image, mediaType;
    try {
      ({ image, mediaType } = await request.json());
    } catch { return reply(400, { error: 'bad_request' }); }
    if (typeof image !== 'string' || !/^[A-Za-z0-9+/=]+$/.test(image)) return reply(400, { error: 'bad_request' });
    if (image.length * 0.75 > MAX_IMAGE_BYTES) return reply(413, { error: 'too_big' });
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(mediaType)) mediaType = 'image/jpeg';

    // Daily limits (per person and for everyone). KV counts can be off by one under
    // heavy traffic; the Console spend limit is the hard stop.
    // The day rolls over at midnight Pacific time (en-CA formats as YYYY-MM-DD)
    const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const userKey = `u:${day}:${ip}`, allKey = `all:${day}`;
    const [used, usedAll] = (await Promise.all([env.SCANS.get(userKey), env.SCANS.get(allKey)])).map(v => +v || 0);
    if (used >= PER_DAY) return reply(429, { error: 'limit', left: 0 });
    if (usedAll >= DAILY_CAP) return reply(429, { error: 'busy', left: 0 });
    const ttl = { expirationTtl: 60 * 60 * 48 };
    await Promise.all([env.SCANS.put(userKey, String(used + 1), ttl), env.SCANS.put(allKey, String(usedAll + 1), ttl)]);

    let res;
    try {
      res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'x-api-key': env.ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json',
        },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 2048,
          messages: [{
            role: 'user',
            content: [
              { type: 'image', source: { type: 'base64', media_type: mediaType, data: image } },
              { type: 'text', text: PROMPT },
            ],
          }],
        }),
      });
    } catch { return reply(502, { error: 'upstream' }); }

    if (!res.ok) {
      // 400 with a billing message, 401 bad/expired key, 429 Anthropic rate limit, 529 overloaded
      const detail = await res.text().catch(() => '');
      const code = res.status === 401 ? 'key' : /credit|billing|spend/i.test(detail) ? 'credit' : 'upstream';
      console.log('claude error', res.status, detail.slice(0, 300));
      return reply(502, { error: code });
    }

    const out = await res.json();
    const text = (out.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
    const m = text.match(/\{[\s\S]*\}/);
    let data;
    try { data = JSON.parse(m ? m[0] : text); } catch { return reply(502, { error: 'unreadable' }); }
    return reply(200, { data, left: PER_DAY - used - 1 });
  },
};

// The stats page: only for whoever has STATS_KEY. Daily totals, nothing personal.
async function stats(request, env) {
  const url = new URL(request.url);
  const page = (status, html) => new Response(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Split the Slip · stats</title><style>body{font:15px/1.45 system-ui,sans-serif;max-width:640px;margin:24px auto;padding:0 16px;color:#2b2540}h1{font-size:20px}table{border-collapse:collapse;width:100%;margin:12px 0 24px}th,td{padding:6px 8px;border-bottom:1px solid #e6e1f2;text-align:right}th:first-child,td:first-child{text-align:left}th{font-size:13px;color:#6b6385;font-weight:600}.n{font-variant-numeric:tabular-nums}p{color:#6b6385}</style>${html}`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
  if (!env.STATS_KEY || url.searchParams.get('key') !== env.STATS_KEY) return page(403, '<h1>Not allowed</h1>');
  const days = [...Array(30)].map((_, i) => pacificDay(new Date(Date.now() - i * 864e5)));
  const ev = Object.keys(EVENTS);
  const vals = await Promise.all(days.flatMap(d => ev.map(e => env.SCANS.get(`c:${d}:${e}`))));
  const n = (di, ei) => +vals[di * ev.length + ei] || 0;
  const sum = (ei, upto) => days.slice(0, upto).reduce((a, _, di) => a + n(di, ei), 0);
  const rows = ev.map((e, ei) => `<tr><td>${EVENTS[e]}</td><td class="n">${n(0, ei)}</td><td class="n">${sum(ei, 7)}</td><td class="n">${sum(ei, 30)}</td></tr>`).join('');
  const s7 = sum(ev.indexOf('start'), 7), w7 = sum(ev.indexOf('welcome'), 7), d7 = sum(ev.indexOf('sent'), 7);
  const pct = (a, b) => b ? Math.round(a / b * 100) + '%' : '–';
  const daily = days.slice(0, 14).map((d, di) => `<tr><td>${d}</td>${ev.slice(0, 5).map((_, ei) => `<td class="n">${n(di, ei)}</td>`).join('')}</tr>`).join('');
  return page(200, `<h1>Split the Slip · usage</h1>
<p>Daily totals only, Pacific time. No names, items, amounts or IP addresses are kept.</p>
<table><tr><th>Event</th><th>Today</th><th>7 days</th><th>30 days</th></tr>${rows}</table>
<p><b>Last 7 days:</b> ${pct(s7, w7)} of visits started a split · ${pct(d7, s7)} of started splits were sent.</p>
<table><tr><th>Day</th><th>Opened</th><th>Started</th><th>Sent</th><th>Link opens</th><th>From a link</th></tr>${daily}</table>`);
}

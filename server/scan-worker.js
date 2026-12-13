// Split the Slip — receipt scan server (Cloudflare Worker)
// Copyright (c) 2026 Kaitlin Mae Frani. All rights reserved. See LICENSE.
//
// The app calls this only when the free on-device reader fails its checks and the
// person taps "Read it again with Claude". It sends the photo to Claude and returns
// the items as JSON. The Claude API key lives in Cloudflare as the secret
// ANTHROPIC_API_KEY and is never sent to the app.
//
// Cloudflare setup: a secret named ANTHROPIC_API_KEY, and a KV namespace bound as SCANS.
// Protection: only the app's own site may call it, each person gets PER_DAY scans a day,
// the whole app gets DAILY_CAP a day, and the Console's monthly spend limit caps the bill.

const ALLOWED_ORIGINS = ['https://kaitlinmae.github.io'];
const PER_DAY = 5;          // Claude scans per person (IP address) per day
const DAILY_CAP = 300;      // Claude scans for everyone combined per day
const MODEL = 'claude-haiku-5-5';
const MAX_IMAGE_BYTES = 4_500_000;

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

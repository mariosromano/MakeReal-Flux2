// The one place that talks to the picture service, on the server. The key is a setting of the Vercel project, FAL_API_KEY:
// never write it in this repo and never read it in src/, or it ends up in the public page.
import { LORA, promptFor } from '../src/prompts.js';

const APP = 'https://queue.fal.run/fal-ai/flux-2';
const PER_HOUR = { one: 12, all: 60 }; // each picture costs money and this page is public
const ID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const made = [];

export function mayMake(who, now = Date.now()) {
  while (made.length && now - made[0].at > 3600e3) made.shift();
  if (made.length >= PER_HOUR.all || made.filter((m) => m.who === who).length >= PER_HOUR.one) return false;
  made.push({ who, at: now });
  return true;
}

// Only our own page may ask.
export function fromHere(req) {
  const site = req.headers['sec-fetch-site'], origin = req.headers.origin;
  if (site && site !== 'same-origin') return false;
  if (origin) { try { return new URL(origin).host === req.headers.host; } catch { return false; } }
  return Boolean(site);
}

export default async function handler(req, res, { key = process.env.FAL_API_KEY, ask = fetch } = {}) {
  const say = (code, body) => { res.setHeader('Cache-Control', 'no-store'); res.status(code).json(body); };
  if (!fromHere(req)) return say(403, { error: 'Pictures are made from this page only.' });
  if (!key) return say(503, { error: 'Pictures are switched off for the moment.' });
  const headers = { Authorization: `Key ${key}`, 'Content-Type': 'application/json' };
  try {
    if (req.method === 'POST') {
      const made = promptFor(req.body || {});
      if (!made) return say(400, { error: 'Choose a room first, or describe one in a few words.' });
      if (!mayMake(String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown')) return say(429, { error: 'That is a lot of pictures. Try again in a while.' });
      const r = await ask(`${APP}/lora`, { method: 'POST', headers, body: JSON.stringify({
        prompt: made.prompt, loras: [{ path: LORA, scale: made.scale }], image_size: 'landscape_16_9', num_images: 1,
        output_format: 'jpeg', guidance_scale: 2.5, num_inference_steps: 28, enable_safety_checker: true,
      }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.request_id) return say(502, { error: 'The picture service did not answer. Try again.' });
      return say(200, { id: d.request_id, prompt: made.prompt });
    }
    if (req.method === 'GET') {
      const id = String((req.query || {}).id || '');
      if (!ID.test(id)) return say(400, { error: 'No such picture.' });
      const s = await (await ask(`${APP}/requests/${id}/status`, { headers })).json();
      if (s.status !== 'COMPLETED') return say(200, { status: s.status === 'IN_PROGRESS' || s.status === 'IN_QUEUE' ? s.status : 'FAILED' });
      const d = await (await ask(`${APP}/requests/${id}`, { headers })).json();
      const url = d.images && d.images[0] && d.images[0].url;
      return url ? say(200, { status: 'COMPLETED', url }) : say(200, { status: 'FAILED' });
    }
    return say(405, { error: 'Not here.' });
  } catch { return say(502, { error: 'The picture service did not answer. Try again.' }); }
}

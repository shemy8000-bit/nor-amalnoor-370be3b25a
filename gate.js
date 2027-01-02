// The lock for the Cloudflare copy of the site. Every request (page, picture, sound, model) passes here first.
// Each friend has a private link: https://<site>/enter/<key>. Opening it once leaves a cookie, so the site then opens normally.
// Keys are NEVER written in this repository. Each is a Worker secret named KEY_<friend>; deleting that secret closes that link only.
// With no keys set, nobody can enter.
const COOKIE = '__Host-noor', DAYS = 180, MIN = 20;
const enc = new TextEncoder();
const digest = async s => new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s)));

async function allowed(key, env) {
  if (!key || key.length < MIN) return false;
  const a = await digest(key);
  let ok = false;
  for (const [name, val] of Object.entries(env)) {
    if (!name.startsWith('KEY_') || typeof val !== 'string' || val.trim().length < MIN) continue;
    const b = await digest(val.trim());
    let d = 0;
    for (let i = 0; i < a.length; i++) d |= a[i] ^ b[i];
    if (d === 0) ok = true;
  }
  return ok;
}

const SAFE = { 'X-Robots-Tag': 'noindex, nofollow, noarchive', 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff' };
const CLOSED = `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>موقع مغلق</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#fdf8ef;color:#3b3226;font:20px/1.8 system-ui,sans-serif;text-align:center}main{padding:24px}h1{font-size:28px;margin:0 0 8px}p{margin:0}</style>
<main><h1>الموقع مغلق الآن</h1><p>افتحه من رابط الدخول الذي وصلك.</p></main></html>`;
const closed = () => new Response(CLOSED, { status: 403, headers: { ...SAFE, 'Content-Type': 'text/html; charset=utf-8' } });

function cookieKey(req) {
  for (const p of (req.headers.get('Cookie') || '').split(';')) {
    const i = p.indexOf('=');
    if (i > 0 && p.slice(0, i).trim() === COOKIE) return p.slice(i + 1).trim();
  }
  return '';
}

// iPhones ask for sounds in pieces (Range) and may not play them otherwise.
async function piece(req, res) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.get('Range') || '');
  if (req.method !== 'GET' || res.status !== 200 || !m || (!m[1] && !m[2])) return res;
  const buf = await res.arrayBuffer(), n = buf.byteLength, h = new Headers(res.headers);
  let a = m[1] ? +m[1] : Math.max(0, n - +m[2]), b = m[1] && m[2] ? Math.min(+m[2], n - 1) : n - 1;
  h.delete('Content-Length');
  if (a >= n || a > b) { h.set('Content-Range', `bytes */${n}`); return new Response(null, { status: 416, headers: h }); }
  h.set('Content-Range', `bytes ${a}-${b}/${n}`);
  return new Response(buf.slice(a, b + 1), { status: 206, headers: h });
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const m = /^\/enter\/([A-Za-z0-9_-]+)\/?$/.exec(url.pathname);
    if (m) {
      if (!await allowed(m[1], env)) return closed();
      return new Response(null, { status: 302, headers: { ...SAFE, Location: '/', 'Set-Cookie': `${COOKIE}=${m[1]}; Path=/; Max-Age=${DAYS * 86400}; Secure; HttpOnly; SameSite=Lax` } });
    }
    if (!await allowed(cookieKey(req), env)) return closed();
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, { status: 405, headers: SAFE });

    const res = await env.ASSETS.fetch(req);
    const out = new Response(res.body, res);
    // Bayan's pictures change several times a second, so they must come from the device, not from the server each time.
    out.headers.set('Cache-Control', /^\/(audio|owl|owl2|pics|ort|model|rawda\/p|rawda\/img)\//.test(url.pathname) && res.status < 400 ? 'private, max-age=3600' : 'private, no-cache');
    out.headers.set('Accept-Ranges', 'bytes');
    return piece(req, out);
  }
};

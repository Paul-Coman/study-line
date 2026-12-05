// Study Line API: auth, code runner proxy, AI coach proxy (streaming), and a tiny JSON state store.
// Zero dependencies: Node 22+.
import http from 'node:http';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const PORT = +(process.env.PORT || 3000);
const TOKEN = process.env.APP_TOKEN || '';
const ANTHROPIC_KEY = process.env.ANTHROPIC_API_KEY || '';
const ANTHROPIC_BASE = (process.env.ANTHROPIC_BASE_URL || 'https://api.anthropic.com').replace(/\/$/, '');
const MODEL = process.env.COACH_MODEL || '';
const MODEL_FAST = process.env.COACH_MODEL_FAST || MODEL;
const RUNNER = (process.env.RUNNER_URL || 'http://runner:8080').replace(/\/$/, '');
const DATA = process.env.DATA_DIR || '/data';
const SEED = process.env.SEED_DIR || new URL('./seed', import.meta.url).pathname;
const ORIGINS = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
const COACH_PER_HOUR = +(process.env.COACH_PER_HOUR || 120);

if (TOKEN.length < 16) { console.error('APP_TOKEN must be set (16+ characters).'); process.exit(1); }

const KEY_RE = /^[a-z0-9-]{1,100}$/;
const PROBLEM_RE = /^[a-z0-9]{1,32}$/;

function cors(req, res) {
  const o = req.headers.origin;
  if (o && ORIGINS.includes(o)) {
    res.setHeader('Access-Control-Allow-Origin', o);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Headers', 'authorization, content-type');
    res.setHeader('Access-Control-Allow-Methods', 'GET, PUT, POST, OPTIONS');
    res.setHeader('Access-Control-Max-Age', '86400');
  }
}
function send(res, code, obj) {
  const b = JSON.stringify(obj);
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(b);
}
function authed(req) {
  const h = req.headers.authorization || '';
  const got = Buffer.from(h.startsWith('Bearer ') ? h.slice(7) : '');
  const want = Buffer.from(TOKEN);
  return got.length === want.length && crypto.timingSafeEqual(got, want);
}
async function body(req, max) {
  const chunks = []; let n = 0;
  for await (const c of req) { n += c.length; if (n > max) throw Object.assign(new Error('too large'), { status: 413 }); chunks.push(c); }
  return Buffer.concat(chunks).toString('utf8');
}

/* ---------- state store: one JSON file per key ---------- */
async function seed() {
  await fs.mkdir(DATA, { recursive: true });
  let files = [];
  try { files = await fs.readdir(SEED); } catch { return; }
  for (const f of files) {
    if (!f.endsWith('.json')) continue;
    const dst = path.join(DATA, f);
    try { await fs.access(dst); } catch { await fs.copyFile(path.join(SEED, f), dst); console.log('seeded', f); }
  }
}
async function getState(key) {
  try { return await fs.readFile(path.join(DATA, key + '.json'), 'utf8'); } catch { return null; }
}
async function putState(key, text) {
  JSON.parse(text);
  const p = path.join(DATA, key + '.json'), tmp = p + '.' + process.pid + '.tmp';
  await fs.writeFile(tmp, text);
  await fs.rename(tmp, p);
}

/* ---------- coach rate limit ---------- */
let window0 = Date.now(), used = 0;
function allowCoach() {
  if (Date.now() - window0 > 3600_000) { window0 = Date.now(); used = 0; }
  return ++used <= COACH_PER_HOUR;
}

async function coach(req, res) {
  if (!ANTHROPIC_KEY || !MODEL) return send(res, 503, { error: 'The AI buddy is not configured on the server (API key and model)' });
  if (!allowCoach()) return send(res, 429, { error: 'Coach rate limit reached, try again later' });
  const j = JSON.parse(await body(req, 400_000));
  const msgs = Array.isArray(j.messages) ? j.messages : [];
  if (!msgs.length || msgs.length > 40 || msgs.some(m => !['user', 'assistant'].includes(m?.role) || typeof m.content !== 'string' || m.content.length > 60_000) || msgs[msgs.length - 1].role !== 'user')
    return send(res, 400, { error: 'Bad messages' });
  const model = j.tier === 'complex' ? MODEL : MODEL_FAST;
  const ac = new AbortController();
  res.on('close', () => { if (!res.writableEnded) ac.abort(); });
  let up;
  try {
    up = await fetch(ANTHROPIC_BASE + '/v1/messages', {
      method: 'POST', signal: ac.signal,
      headers: { 'x-api-key': ANTHROPIC_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model, max_tokens: 1200, stream: true, messages: msgs })
    });
  } catch (e) { return send(res, 502, { error: 'Could not reach Anthropic' }); }
  if (!up.ok) {
    const t = await up.text().catch(() => '');
    console.error('anthropic', up.status, t.slice(0, 300));
    return send(res, up.status === 429 ? 429 : 502, { error: up.status === 429 ? 'Anthropic rate limit' : 'Anthropic error ' + up.status });
  }
  res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store', 'x-accel-buffering': 'no' });
  const dec = new TextDecoder(); let buf = '';
  try {
    for await (const chunk of up.body) {
      buf += dec.decode(chunk, { stream: true });
      let i;
      while ((i = buf.indexOf('\n\n')) >= 0) {
        const ev = buf.slice(0, i); buf = buf.slice(i + 2);
        const data = ev.split('\n').filter(l => l.startsWith('data:')).map(l => l.slice(5).trim()).join('');
        if (!data) continue;
        let o; try { o = JSON.parse(data); } catch { continue; }
        if (o.type === 'content_block_delta' && o.delta?.type === 'text_delta') res.write(o.delta.text);
        if (o.type === 'error') res.write('\n[coach error: ' + (o.error?.message || 'unknown') + ']');
      }
    }
  } catch (e) { if (e.name !== 'AbortError') console.error('stream', e.message); }
  res.end();
}

async function run(req, res) {
  const j = JSON.parse(await body(req, 70_000));
  if (!PROBLEM_RE.test(j.problem || '') || typeof j.code !== 'string') return send(res, 400, { error: 'Bad request' });
  const mode = j.mode === 'submit' ? 'submit' : 'run';
  try {
    const r = await fetch(`${RUNNER}/run?problem=${j.problem}&mode=${mode}`, {
      method: 'POST', body: j.code, headers: { 'content-type': 'text/plain; charset=utf-8' }, signal: AbortSignal.timeout(180_000)
    });
    const t = await r.text();
    res.writeHead(r.status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
    res.end(t);
  } catch (e) {
    send(res, 502, { status: 'error', message: 'Runner unavailable: ' + (e.name === 'TimeoutError' ? 'timed out' : e.message) });
  }
}

const server = http.createServer(async (req, res) => {
  cors(req, res);
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  const url = new URL(req.url, 'http://x');
  const p = url.pathname.replace(/^\/api/, '') || '/';
  try {
    if (p === '/health') return send(res, 200, { ok: true, coach: !!(ANTHROPIC_KEY && MODEL), authed: authed(req) });
    if (!authed(req)) return send(res, 401, { error: 'Unauthorized' });
    if (p === '/run' && req.method === 'POST') return await run(req, res);
    if (p === '/coach' && req.method === 'POST') return await coach(req, res);
    const m = p.match(/^\/state\/([^/]+)$/);
    if (m) {
      const key = m[1];
      if (!KEY_RE.test(key)) return send(res, 400, { error: 'Bad key' });
      if (req.method === 'GET') {
        const t = await getState(key);
        if (t == null) return send(res, 404, { error: 'Not found' });
        res.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
        return res.end(t);
      }
      if (req.method === 'PUT') { await putState(key, await body(req, 600_000)); return send(res, 200, { ok: true }); }
    }
    send(res, 404, { error: 'Not found' });
  } catch (e) {
    if (!res.headersSent) send(res, e.status || (e instanceof SyntaxError ? 400 : 500), { error: e.status ? e.message : e instanceof SyntaxError ? 'Invalid JSON' : 'Server error' });
    else res.end();
    if (!e.status && !(e instanceof SyntaxError)) console.error(e);
  }
});

await seed();
server.listen(PORT, () => console.log('api on', PORT, 'origins:', ORIGINS.join(' ') || '(same origin only)'));

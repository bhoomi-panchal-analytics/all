/* The Global Strategist MBA — Cloudflare Worker.
   Serves the study site behind a password login, stores progress in D1,
   and builds an automatic market snapshot every weekday (cron). */
// The site's files are read from the GitHub repository (public) and cached at the edge for 5 minutes,
// so pushing to the repo updates the site. Set the GH_BASE variable to point elsewhere.
const DEFAULT_BASE = 'https://raw.githubusercontent.com/bhoomi-panchal-analytics/all/main/self-mba/';
const FILES = {
  '/app.js': 'app.js', '/cf.js': 'cloudflare/cf.js', '/data/courses1.js': 'data/courses1.js', '/data/courses2.js': 'data/courses2.js',
  '/data/models.js': 'data/models.js', '/data/legends1.js': 'data/legends1.js', '/data/legends2.js': 'data/legends2.js',
};
async function source(env, file) {
  const r = await fetch((env.GH_BASE || DEFAULT_BASE) + file, { cf: { cacheTtl: 300, cacheEverything: true } });
  if (!r.ok) throw new Error(`Could not load ${file} from GitHub (HTTP ${r.status})`);
  return r.text();
}
async function page(env) {
  return (await source(env, 'index.html')).replace('<script src="app.js"></script>', '<script src="/cf.js"></script><script src="/app.js"></script>');
}
const UID = 'me';
const SEED_NEWS = ['2026-12-17', '2026-12-21'];

/* Creates the tables and loads the two starting briefings, once per Worker instance. */
let ready = null;
function ensure(env) {
  return ready ??= (async () => {
    const seed = await Promise.all(SEED_NEWS.map(async d => [`news/${d}`, await source(env, `data/news-${d}.json`)]));
    await env.DB.batch([
      env.DB.prepare('CREATE TABLE IF NOT EXISTS docs (path TEXT PRIMARY KEY, parent TEXT NOT NULL, body TEXT NOT NULL, updated INTEGER NOT NULL)'),
      env.DB.prepare('CREATE INDEX IF NOT EXISTS docs_parent ON docs(parent)'),
      env.DB.prepare('CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT)'),
      ...seed.map(([p, b]) => env.DB.prepare('INSERT INTO docs(path,parent,body,updated) VALUES(?,?,?,?) ON CONFLICT(path) DO UPDATE SET body=excluded.body, updated=excluded.updated WHERE docs.body<>excluded.body').bind(p, 'news', JSON.stringify(JSON.parse(b)), Date.now())),
    ]);
  })().catch(e => { ready = null; throw e; });
}
const SESSION_DAYS = 30;
const PBKDF2_ITER = 20000;
const MAX_FAILS = 8, LOCK_MIN = 15;

const SEC = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'same-origin',
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'",
};
const resp = (body, type, status = 200, extra = {}) =>
  new Response(body, { status, headers: { 'Content-Type': type, 'Cache-Control': 'no-store', ...SEC, ...extra } });
const json = (o, status = 200) => resp(JSON.stringify(o), 'application/json; charset=utf-8', status);
const redirect = (to, extra = {}) => new Response(null, { status: 303, headers: { Location: to, ...SEC, ...extra } });

/* ---------- small crypto helpers ---------- */
const enc = new TextEncoder();
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
const unhex = h => new Uint8Array(h.match(/../g).map(x => parseInt(x, 16)));
function same(a, b) { if (a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }
async function pbkdf2(pw, salt, iter) {
  const k = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: unhex(salt), iterations: iter }, k, 256));
}
async function hmac(secret, msg) {
  const k = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(await crypto.subtle.sign('HMAC', k, enc.encode(msg)));
}

/* ---------- D1 helpers ---------- */
const meta = async (env, k) => (await env.DB.prepare('SELECT v FROM meta WHERE k=?').bind(k).first())?.v ?? null;
const setMeta = (env, k, v) => env.DB.prepare('INSERT INTO meta(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind(k, v).run();
async function sessionKey(env) {
  let sk = await meta(env, 'sk');
  if (!sk) { sk = hex(crypto.getRandomValues(new Uint8Array(32))); await setMeta(env, 'sk', sk); }
  return sk;
}

/* ---------- sessions ---------- */
function cookie(req, name) {
  const m = (req.headers.get('Cookie') || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? m[1] : null;
}
async function makeSession(env) {
  const pw = await meta(env, 'pw');
  const exp = Date.now() + SESSION_DAYS * 864e5;
  const ver = pw ? pw.slice(-12) : '';
  const body = `${exp}.${ver}`;
  return `${body}.${await hmac(await sessionKey(env), body)}`;
}
async function signedIn(req, env) {
  const c = cookie(req, '__Host-s');
  if (!c) return false;
  const [exp, ver, sig] = c.split('.');
  if (!exp || !sig || +exp < Date.now()) return false;
  const good = await hmac(await sessionKey(env), `${exp}.${ver}`);
  if (!same(sig, good)) return false;
  const pw = await meta(env, 'pw');
  return !!pw && same(ver, pw.slice(-12)); // changing the password signs out every old session
}
const setCookie = v => `__Host-s=${v}; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=${SESSION_DAYS * 86400}`;
const clearCookie = '__Host-s=; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=0';

async function checkPassword(env, pw) {
  const stored = await meta(env, 'pw'); // iter:salt:hash
  if (!stored || !pw) return false;
  const [iter, salt, h] = stored.split(':');
  return same(await pbkdf2(pw, salt, +iter), h);
}
async function hashPassword(pw) {
  const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
  return `${PBKDF2_ITER}:${salt}:${await pbkdf2(pw, salt, PBKDF2_ITER)}`;
}

/* ---------- pages ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shell = (title, inner) => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} — The Global Strategist MBA</title><meta name="robots" content="noindex">
<style>:root{color-scheme:light dark;--bg:light-dark(#fff,#141414);--soft:light-dark(#f3f3f3,#1f1f1f);--line:light-dark(#e2e2e2,#333);--ink:light-dark(#1a1a1a,#eee);--mut:light-dark(#666,#aaa);--tomt:light-dark(#c4391b,#ff8b74);--on:light-dark(#fff,#141414)}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--soft);color:var(--ink);font:16px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif;padding:20px}
main{background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:32px;width:min(420px,100%)}h1{font:600 24px/1.25 Georgia,serif;margin:0 0 4px}p{color:var(--mut);margin:0 0 20px;font-size:14px}
label{display:block;font-size:14px;font-weight:600;margin:14px 0 6px}input{width:100%;font:inherit;padding:10px 12px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink)}
input:focus{outline:2px solid var(--tomt);outline-offset:1px}button{margin-top:20px;width:100%;font:inherit;font-weight:600;padding:11px;border:0;border-radius:8px;background:var(--tomt);color:var(--on);cursor:pointer}
.ghost{background:transparent;color:var(--tomt);border:1px solid var(--line)}.msg{padding:10px 12px;border-radius:8px;background:var(--soft);font-size:14px;margin:0 0 12px;color:var(--ink)}a{color:var(--tomt)}hr{border:0;border-top:1px solid var(--line);margin:28px 0}</style></head>
<body><main>${inner}</main></body></html>`;
const html = (s, status = 200, extra) => resp(s, 'text/html; charset=utf-8', status, extra);
const safeNext = n => (n && /^\/(?!\/)[\w\-./#?=&%]*$/.test(n) ? n : '/');

function loginPage(msg, next) {
  return shell('Sign in', `<h1>The Global Strategist MBA</h1><p>Your private study space. Sign in to continue.</p>
${msg ? `<div class="msg" role="alert">${esc(msg)}</div>` : ''}
<form method="post" action="/login"><input type="hidden" name="next" value="${esc(next)}">
<label for="pw">Password</label><input id="pw" name="password" type="password" autocomplete="current-password" required autofocus>
<button>Sign in</button></form><script>{const n=document.querySelector('[name=next]');if(location.hash&&!n.value.includes('#'))n.value+=location.hash}</script>`);
}
async function accountPage(env, msg) {
  const last = await env.DB.prepare("SELECT path, updated FROM docs WHERE parent='news' AND path LIKE 'news/auto-%' ORDER BY path DESC LIMIT 1").first();
  return shell('Account', `<h1>Account</h1><p><a href="/">← Back to your study space</a></p>
${msg ? `<div class="msg" role="status">${esc(msg)}</div>` : ''}
<form method="post" action="/account"><input type="hidden" name="do" value="pw">
<label for="c">Current password</label><input id="c" name="current" type="password" autocomplete="current-password" required>
<label for="n">New password <span style="font-weight:400;color:var(--mut)">(at least 12 characters)</span></label><input id="n" name="new" type="password" autocomplete="new-password" minlength="12" required>
<button>Change password</button></form><hr>
<p style="margin-bottom:6px"><b style="color:var(--ink)">Automatic market snapshot</b></p>
<p>Runs every weekday at 4:17 PM IST. Last snapshot: ${last ? esc(last.path.slice(10)) + ' (saved ' + esc(new Date(last.updated).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })) + ' IST)' : 'none yet'}.</p>
<form method="post" action="/account"><input type="hidden" name="do" value="refresh"><button class="ghost">Take a snapshot now</button></form><hr>
<form method="post" action="/logout"><button class="ghost">Sign out</button></form>`);
}

/* ---------- API ---------- */
const OWN = /^data\/users\/me\/[\w\-.:/]{1,200}$/;
const READ_SHARED = /^news(\/[\w\-.]{1,80})?$/;
const parentOf = p => p.slice(0, p.lastIndexOf('/'));

async function api(req, env, url) {
  if (req.method !== 'GET' && req.headers.get('X-Req') !== '1') return json({ error: 'bad request' }, 400);
  const p = url.searchParams.get('p') || '';
  if (url.pathname === '/api/me') return json({ id: UID, name: null });
  if (url.pathname === '/api/doc') {
    if (req.method === 'GET') {
      if (!OWN.test(p) && !READ_SHARED.test(p)) return json({ error: 'path' }, 403);
      const r = await env.DB.prepare('SELECT body FROM docs WHERE path=?').bind(p).first();
      return json({ data: r ? JSON.parse(r.body) : null });
    }
    if (!OWN.test(p)) return json({ error: 'path' }, 403);
    if (req.method === 'PUT') {
      const body = await req.text();
      if (body.length > 1_500_000) return json({ error: 'too large' }, 413);
      JSON.parse(body);
      await env.DB.prepare('INSERT INTO docs(path,parent,body,updated) VALUES(?,?,?,?) ON CONFLICT(path) DO UPDATE SET body=excluded.body, updated=excluded.updated')
        .bind(p, parentOf(p), body, Date.now()).run();
      return json({ ok: true });
    }
    if (req.method === 'DELETE') { await env.DB.prepare('DELETE FROM docs WHERE path=?').bind(p).run(); return json({ ok: true }); }
  }
  if (url.pathname === '/api/col' && req.method === 'GET') {
    if (!OWN.test(p) && p !== 'news') return json({ error: 'path' }, 403);
    const { results } = await env.DB.prepare('SELECT path, body FROM docs WHERE parent=? ORDER BY path').bind(p).all();
    return json({ docs: results.map(r => ({ id: r.path.slice(p.length + 1), data: JSON.parse(r.body) })) });
  }
  return json({ error: 'not found' }, 404);
}

/* ---------- daily market snapshot ---------- */
const SYMBOLS = {
  india: [['^NSEI', 'Nifty 50'], ['^BSESN', 'Sensex'], ['^NSEBANK', 'Nifty Bank'], ['^CNXIT', 'Nifty IT'], ['^NSEMDCP50', 'Nifty Midcap 50'], ['^INDIAVIX', 'India VIX']],
  global: [['^GSPC', 'S&P 500'], ['^DJI', 'Dow Jones'], ['^IXIC', 'Nasdaq Composite'], ['^FTSE', 'FTSE 100'], ['^GDAXI', 'DAX'], ['^FCHI', 'CAC 40'], ['^STOXX50E', 'Euro Stoxx 50'], ['^N225', 'Nikkei 225'], ['^HSI', 'Hang Seng'], ['000001.SS', 'Shanghai Composite'], ['^KS11', 'KOSPI']],
  commodities: [['BZ=F', 'Brent crude', '$', '/bbl'], ['CL=F', 'WTI crude', '$', '/bbl'], ['GC=F', 'Gold', '$', '/oz'], ['SI=F', 'Silver', '$', '/oz'], ['HG=F', 'Copper', '$', '/lb'], ['NG=F', 'Natural gas (US)', '$', '/MMBtu']],
  currencies: [['INR=X', 'USD/INR'], ['EURINR=X', 'EUR/INR'], ['EURUSD=X', 'EUR/USD'], ['JPY=X', 'USD/JPY'], ['DX-Y.NYB', 'US Dollar Index'], ['^TNX', 'US 10-year yield', '', '%'], ['BTC-USD', 'Bitcoin', '$', '']],
};
const FEEDS = [
  // [category, Google News search, fallback publisher feed, optional filter for the fallback]
  ['finance', 'India business finance stocks banks when:1d', 'https://www.livemint.com/rss/companies'],
  ['geopolitics', 'geopolitics OR sanctions OR war OR diplomacy OR tariffs when:1d', 'https://feeds.bbci.co.uk/news/world/rss.xml'],
  ['ai_tech', 'artificial intelligence technology companies when:1d', 'https://www.livemint.com/rss/technology'],
  ['economics', 'economy inflation RBI Federal Reserve GDP when:1d', 'https://www.livemint.com/rss/economy'],
  ['markets', 'Sensex OR Nifty when:1d', 'https://www.livemint.com/rss/markets'],
  ['ipo', 'IPO India subscription listing when:1d', 'https://www.livemint.com/rss/markets', /\bIPO\b/i],
];
const LESSONS = [
  'A good investor studies what happened. A great investor studies why it happened, what was already priced in, and what could happen next.',
  'In finance, a model is only as good as its assumptions. Check the assumption before you trust the output.',
  'Prices move on surprises, not on news. Ask what the market expected before you judge a headline.',
  'Separate the signal from the story: write down the fact first, your interpretation second.',
  'Currencies, oil and bond yields explain more of India’s market moves than most single headlines.',
  'History rhymes in finance because human incentives do not change. Look for the incentive behind each move.',
  'A position you cannot explain in two sentences is a position you do not understand.',
];
const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; StudySnapshot/1.0)', Accept: '*/*' };
const fmtNum = (v, india) => v.toLocaleString(india ? 'en-IN' : 'en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const istDate = (d = new Date()) => new Date(d.getTime() + 330 * 60e3).toISOString().slice(0, 10);

async function quote([sym, name, pre = '', suf = ''], india) {
  try {
    const r = await fetch(`https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}?range=5d&interval=1d`, { headers: UA });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json(), res = j.chart.result[0], m = res.meta;
    const closes = (res.indicators.quote[0].close || []).filter(x => x != null);
    const last = m.regularMarketPrice ?? closes[closes.length - 1];
    const prev = closes.length >= 2 ? closes[closes.length - 2] : m.chartPreviousClose;
    const chg = prev ? ((last - prev) / prev) * 100 : null;
    const when = new Date(m.regularMarketTime * 1000).toLocaleString('en-GB', { timeZone: m.exchangeTimezoneName || 'UTC', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false });
    return { name, level: pre + fmtNum(last, india) + suf, chg: chg == null ? 'n/a' : (chg >= 0 ? '+' : '') + chg.toFixed(2) + '%', session: `${when} local time` };
  } catch (e) {
    return { name, level: 'unavailable', chg: 'n/a', session: 'fetch failed: ' + String(e.message || e).slice(0, 60) };
  }
}
const unent = s => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).trim();
const tag = (x, t) => { const m = x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`)); return m ? unent(m[1]) : ''; };
async function rss(url, seen, fallbackName, filter) {
  const r = await fetch(url, { headers: UA });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const xml = await r.text(), out = [];
  for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const it = m[1], src = tag(it, 'source') || fallbackName; let h = tag(it, 'title');
    if (src && h.endsWith(' - ' + src)) h = h.slice(0, -(src.length + 3));
    if (!h || (filter && !filter.test(h))) continue;
    const key = h.toLowerCase().replace(/\W+/g, ' ').slice(0, 70);
    if (seen.has(key)) continue; seen.add(key);
    const pub = new Date(tag(it, 'pubDate'));
    const link = tag(it, 'link');
    out.push({ h, s: `${src || 'News'}${isNaN(pub) ? '' : ' · ' + pub.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + ' IST'}`, src: { name: src || 'Read the article', url: /^https:\/\//.test(link) ? link : '' }, date: isNaN(pub) ? '' : istDate(pub) });
    if (out.length === 5) break;
  }
  return out;
}
async function feed([cat, q, fallback, filter], seen, errs) {
  let out = [];
  try { out = await rss(`https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=en-IN&gl=IN&ceid=IN:en`, seen); }
  catch (e) { errs.push(`${cat}: Google News ${e.message || e}`); }
  if (out.length < 3 && fallback) {
    try { out = out.concat(await rss(fallback, seen, new URL(fallback).hostname.replace(/^www\.|^feeds\./, ''), filter)).slice(0, 5); }
    catch (e) { errs.push(`${cat}: ${new URL(fallback).hostname} ${e.message || e}`); }
  }
  return out;
}

async function buildSnapshot(env) {
  const now = new Date(), date = istDate(now), seen = new Set(), errs = [];
  const [india, global, commodities, currencies, ...heads] = await Promise.all([
    Promise.all(SYMBOLS.india.map(s => quote(s, true))),
    Promise.all(SYMBOLS.global.map(s => quote(s))),
    Promise.all(SYMBOLS.commodities.map(s => quote(s))),
    Promise.all(SYMBOLS.currencies.map(s => quote(s, s[0].includes('INR')))),
    ...FEEDS.map(f => feed(f, seen, errs)),
  ]);
  const headlines = Object.fromEntries(FEEDS.map(([k], i) => [k, heads[i]]));
  const doy = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 864e5);
  const nH = heads.reduce((a, x) => a + x.length, 0);
  const ok = [...india, ...global, ...commodities, ...currencies].filter(x => x.level !== 'unavailable').length;
  const doc = {
    date, origin: 'auto',
    asof: `${now.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })} IST · automatic snapshot (${ok} prices, ${nH} headlines)`,
    lesson: LESSONS[doy % LESSONS.length],
    headlines,
    indices: { india, global }, commodities, currencies,
    questions: [
      'Which single headline today would you expect to move the Nifty most tomorrow, and through which channel (rates, currency, earnings, flows)?',
      'Compare Brent crude and USD/INR with yesterday: what does that pair imply for India’s import bill and inflation?',
      'Pick one IPO or company in the news. What would you need to know before valuing it?',
    ],
    caveats: 'Collected automatically by your Cloudflare Worker. Prices come from Yahoo Finance chart data and may be delayed, adjusted or missing; the time shown is the exchange’s local time of the last price. Headlines are the top Google News search results per category: titles only, not checked or summarised, so read the source before relying on one. There is no structured IPO table in automatic snapshots: check NSE, BSE or a tracker such as Chittorgarh for dates, price bands and subscription.',
    feedErrors: errs,
    sources: [{ name: 'Yahoo Finance (chart data)', url: 'https://finance.yahoo.com/' }, { name: 'Google News search', url: 'https://news.google.com/' }],
  };
  await env.DB.prepare('INSERT INTO docs(path,parent,body,updated) VALUES(?,?,?,?) ON CONFLICT(path) DO UPDATE SET body=excluded.body, updated=excluded.updated')
    .bind(`news/auto-${date}`, 'news', JSON.stringify(doc), Date.now()).run();
  return { date, prices: ok, headlines: nH };
}

/* ---------- entry ---------- */
export default {
  async fetch(req, env, ctx) {
    await ensure(env);
    const url = new URL(req.url), path = url.pathname;
    if (path === '/robots.txt') return resp('User-agent: *\nDisallow: /\n', 'text/plain');
    if (path === '/favicon.ico') return new Response(null, { status: 204 });

    if (path === '/login') {
      const next = safeNext(url.searchParams.get('next'));
      if (req.method === 'GET') return html(loginPage('', next));
      if (req.method !== 'POST') return resp('Method not allowed', 'text/plain', 405);
      const f = await req.formData();
      const lock = JSON.parse((await meta(env, 'fail')) || '{"n":0,"until":0}');
      if (lock.until > Date.now()) return html(loginPage(`Too many wrong attempts. Try again after ${new Date(lock.until).toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata' })} IST.`, safeNext(f.get('next'))), 429);
      if (await checkPassword(env, String(f.get('password') || ''))) {
        await setMeta(env, 'fail', '{"n":0,"until":0}');
        return redirect(safeNext(f.get('next')), { 'Set-Cookie': setCookie(await makeSession(env)) });
      }
      const n = lock.n + 1;
      await setMeta(env, 'fail', JSON.stringify(n >= MAX_FAILS ? { n: 0, until: Date.now() + LOCK_MIN * 60e3 } : { n, until: 0 }));
      return html(loginPage('That password is not right.', safeNext(f.get('next'))), 401);
    }
    if (path === '/logout' && req.method === 'POST') return redirect('/login', { 'Set-Cookie': clearCookie });

    const ok = await signedIn(req, env);
    if (!ok) {
      if (path.startsWith('/api/')) return json({ error: 'signed out' }, 401);
      return redirect('/login?next=' + encodeURIComponent(path));
    }

    if (path.startsWith('/api/')) return api(req, env, url);
    if (path === '/account') {
      if (req.method === 'GET') return html(await accountPage(env, ''));
      const f = await req.formData();
      if (f.get('do') === 'refresh') {
        try { const r = await buildSnapshot(env); return html(await accountPage(env, `Snapshot saved for ${r.date}: ${r.prices} prices and ${r.headlines} headlines.`)); }
        catch (e) { return html(await accountPage(env, 'The snapshot failed: ' + (e.message || e))); }
      }
      if (f.get('do') === 'pw') {
        const nw = String(f.get('new') || '');
        if (!(await checkPassword(env, String(f.get('current') || '')))) return html(await accountPage(env, 'Your current password is not right.'), 400);
        if (nw.length < 12) return html(await accountPage(env, 'The new password needs at least 12 characters.'), 400);
        await setMeta(env, 'pw', await hashPassword(nw));
        return html(await accountPage(env, 'Password changed. Other devices are now signed out.'), 200, { 'Set-Cookie': setCookie(await makeSession(env)) });
      }
      return redirect('/account');
    }
    try {
      if (path === '/' || path === '/index.html') return html(await page(env));
      if (FILES[path]) return resp(await source(env, FILES[path]), 'text/javascript; charset=utf-8', 200, { 'Cache-Control': 'private, max-age=300' });
    } catch (e) { return resp(String(e.message || e), 'text/plain; charset=utf-8', 502); }
    return resp('Not found', 'text/plain', 404);
  },
  async scheduled(event, env, ctx) {
    await ensure(env);
    ctx.waitUntil(buildSnapshot(env));
  },
};

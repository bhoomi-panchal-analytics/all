/* Storage adapter for the Cloudflare-hosted copy of the site.
   It gives app.js the same small interface it uses inside Claude (window.claude.use('db'|'user')),
   backed by this Worker's /api endpoints and its D1 database. */
(() => {
  if (window.claude && window.claude.use) return;
  const H = { 'Content-Type': 'application/json', 'X-Req': '1' };
  async function call(method, url, body) {
    const r = await fetch(url, { method, headers: H, credentials: 'same-origin', body: body === undefined ? undefined : JSON.stringify(body) });
    if (r.status === 401) { location.href = '/login?next=' + encodeURIComponent(location.pathname + location.hash); throw new Error('Signed out'); }
    if (!r.ok) throw new Error('Server error ' + r.status);
    return r.status === 204 ? null : r.json();
  }
  const q = p => '?p=' + encodeURIComponent(p);
  const snap = (id, data) => ({ id, exists: data !== null && data !== undefined, data: () => data });
  const db = {
    doc: p => ({
      get: async () => { const r = await call('GET', '/api/doc' + q(p)); return snap(p.split('/').pop(), r.data); },
      set: v => call('PUT', '/api/doc' + q(p), v),
      delete: () => call('DELETE', '/api/doc' + q(p)),
    }),
    collection: p => ({
      get: async () => { const r = await call('GET', '/api/col' + q(p)); return { docs: r.docs.map(d => snap(d.id, d.data)) }; },
    }),
  };
  let me = null;
  const user = {
    id: async () => (me = me || await call('GET', '/api/me')).id,
    me: async () => (me = me || await call('GET', '/api/me')),
  };
  window.claude = { use: async n => (n === 'db' ? db : n === 'user' ? user : null) };
  addEventListener('DOMContentLoaded', () => {
    const who = document.getElementById('who');
    if (!who) return;
    const a = document.createElement('a');
    a.href = '/account'; a.className = 'chip ghostc'; a.title = 'Account, password and sign out'; a.setAttribute('aria-label', 'Account');
    a.style.cssText = 'padding:6px 8px!important;display:grid;place-items:center';
    a.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>';
    who.after(a);
    const st = document.createElement('style');
    st.textContent = '@media(max-width:1400px){nav .in>a{padding-left:6px;padding-right:6px}}';
    document.head.append(st);
  });
})();

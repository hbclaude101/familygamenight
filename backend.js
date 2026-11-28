// Tiny realtime-database wrapper. Same interface for Firebase (real play) and a
// local same-browser backend (testing). Paths look like "rooms/ABCD/players".
import { firebaseConfig } from './config.js';

export async function getBackend() {
  const forceLocal = new URLSearchParams(location.search).get('backend') === 'local';
  if (!forceLocal && firebaseConfig && firebaseConfig.databaseURL) return createFirebase(firebaseConfig);
  return createLocal();
}

async function createFirebase(cfg) {
  const V = '10.12.2';
  const { initializeApp } = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-app.js`);
  const f = await import(`https://www.gstatic.com/firebasejs/${V}/firebase-database.js`);
  const d = f.getDatabase(initializeApp(cfg));
  const clean = (v) => (v === undefined ? null : JSON.parse(JSON.stringify(v)));
  const r = (p) => f.ref(d, p);
  return {
    isLocal: false,
    async get(p) { return (await f.get(r(p))).val(); },
    set(p, v) { return f.set(r(p), clean(v)); },
    update(p, obj) { return f.update(r(p), clean(obj)); },
    onValue(p, cb) { return f.onValue(r(p), (s) => cb(s.val())); },
    // Marks a flag true while this device is online and false when it drops.
    presence(p) {
      f.onValue(r('.info/connected'), (s) => {
        if (s.val() === true) {
          f.onDisconnect(r(p)).set(false);
          f.set(r(p), true);
        }
      });
    },
  };
}

function createLocal() {
  const KEY = 'fgn-local-db';
  let ch = null;
  try { ch = new BroadcastChannel('fgn-local'); } catch {}
  const subs = new Set();
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const parts = (p) => p.split('/').filter(Boolean);
  const getAt = (t, p) => parts(p).reduce((o, k) => (o == null ? null : o[k] ?? null), t);
  const setAt = (t, p, v) => {
    const ks = parts(p);
    if (!ks.length) return v ?? {};
    let o = t;
    for (const k of ks.slice(0, -1)) {
      if (typeof o[k] !== 'object' || o[k] === null) o[k] = {};
      o = o[k];
    }
    const last = ks[ks.length - 1];
    const c = fbClean(v);
    if (c === undefined) delete o[last];
    else o[last] = c;
    return t;
  };
  // Mimic Firebase: it never stores null, empty arrays or empty objects.
  function fbClean(v) {
    if (v === null || v === undefined) return undefined;
    if (Array.isArray(v)) { const a = v.map(fbClean); return a.some((x) => x !== undefined) ? a.map((x) => (x === undefined ? null : x)) : undefined; }
    if (typeof v === 'object') {
      const o = {};
      for (const [k, x] of Object.entries(v)) { const c = fbClean(x); if (c !== undefined) o[k] = c; }
      return Object.keys(o).length ? o : undefined;
    }
    return v;
  }
  const notify = () => { const t = read(); subs.forEach((s) => s.cb(getAt(t, s.path))); };
  const write = (t) => {
    try { localStorage.setItem(KEY, JSON.stringify(t)); } catch {}
    ch?.postMessage(1);
    setTimeout(notify, 0);
  };
  if (ch) ch.onmessage = notify;
  else addEventListener('storage', (e) => { if (e.key === KEY) notify(); });
  return {
    isLocal: true,
    async get(p) { return getAt(read(), p); },
    async set(p, v) { write(setAt(read(), p, v)); },
    async update(p, obj) {
      let t = read();
      for (const [k, v] of Object.entries(obj)) t = setAt(t, `${p}/${k}`, v);
      write(t);
    },
    onValue(p, cb) {
      const s = { path: p, cb };
      subs.add(s);
      setTimeout(() => cb(getAt(read(), p)), 0);
      return () => subs.delete(s);
    },
    presence() {},
  };
}

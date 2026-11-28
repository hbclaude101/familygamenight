// Shared state and helpers used by the app shell and every game.
export const S = { db: null, room: '', me: null, isHost: false, ui: {} };

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
export const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const rand = (a) => a[Math.floor(Math.random() * a.length)];
export const letter = (i) => String.fromCharCode(65 + i);
export const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
export const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\b(a|an|the)\b/g, '').replace(/\s+/g, ' ').trim();

export const rk = (n) => 'r' + n;
export const stateOf = (r) => r?.state || { phase: 'lobby' };
export const settingsOf = (r) => ({ game: 'fill', rounds: 5, custom: [], ...(r?.settings || {}) });
export const answersOf = (r) => r?.answers?.[rk(stateOf(r).round)] || {};
export const votesOf = (r) => r?.votes?.[rk(stateOf(r).round)] || {};
export const playersOf = (r) => Object.entries(r?.players || {})
  .filter(([, p]) => p && p.name)
  .map(([id, p]) => ({ id, ...p }))
  .sort((a, b) => (a.joinedAt || 0) - (b.joinedAt || 0));
export const online = (r) => playersOf(r).filter((p) => p.connected !== false);
export const nameOf = (r, id) => r?.players?.[id]?.name || 'Someone';
export const colorOf = (r, id) => r?.players?.[id]?.color || '#999';
export const mult = (s) => (s.double ? 2 : 1);
export const expired = (s) => !!s.deadline && Date.now() > s.deadline;
export const allIn = (ids, map) => ids.length > 0 && ids.every((id) => map[id] !== undefined && map[id] !== null && map[id] !== '');

export const roomPath = (p = '') => `rooms/${S.room}${p ? '/' + p : ''}`;
export const update = (obj) => S.db.update(roomPath(), obj);
export const setPath = (p, v) => S.db.set(roomPath(p), v);
// Timers: each game lists its timed stages; the host picks seconds per stage (0 = off). Snapshotted into state.times at start.
export const TIME_OPTIONS = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 240, 300];
export const timeLabel = (sec) => (!sec ? 'Off' : sec < 240 ? `${sec}s` : `${sec / 60} min`);
export const timeFor = (r, g, key) => {
  const t = settingsOf(r).times?.[g.id]?.[key];
  return t === undefined || t === null ? (g.timers || []).find((x) => x.key === key)?.def || 0 : +t;
};
export const deadline = (r, key) => { const sec = +(r?.state?.times?.[key] || 0); return sec ? Date.now() + sec * 1000 : 0; };

export const chip = (p, extra = '') =>
  `<span class="chip ${p.connected === false ? 'off' : ''}" style="--c:${p.color}">${esc(p.name)}${extra}</span>`;
export const nameTag = (r, id) => `<b class="ntag" style="--c:${colorOf(r, id)}">${esc(nameOf(r, id))}</b>`;
export const names = (r, ids) => (ids || []).map((id) => esc(nameOf(r, id))).join(', ');
export const boardTimer = (s) => (s.deadline ? `<div class="timer" data-deadline="${s.deadline}"></div>` : '');
export const phoneTimer = (s) => (s.deadline ? `<span class="ptimer" data-deadline="${s.deadline}"></span>` : '');
export const promptBox = (s, text = s.prompt) => `<div class="pprompt">${s.double ? '<b class="dbl">Double points</b>' : ''}<span>${esc(text)}</span></div>`;
export const progress = (players, map) => `<div class="chips">${players.map((p) => chip(p, map[p.id] !== undefined ? ' ✓' : '')).join('')}</div>`;

// Turns {pid: points} into db update paths on top of current scores.
export function scoreUpdates(r, pts) {
  const scores = r.scores || {};
  const o = {};
  for (const [pid, p] of Object.entries(pts)) if (p) o[`scores/${pid}`] = (scores[pid] || 0) + p;
  return o;
}

// Picks an unused item from a content bank. Returns { id, item }.
export function pickFrom(r, bank, prefix) {
  const used = r.used || {};
  const all = bank.map((item, i) => ({ item, id: prefix + i }));
  const fresh = all.filter((x) => !used[x.id]);
  return rand(fresh.length ? fresh : all);
}

// Replaces {player} / {player2} with random different player names.
export function fillNames(text, r, excludeId) {
  const n = shuffle(playersOf(r).filter((p) => p.id !== excludeId).map((p) => p.name));
  return String(text).replaceAll('{player}', n[0] || 'Grandpa').replaceAll('{player2}', n[1] || n[0] || 'Grandma');
}

// Standard phone message block.
export const msg = (title, body = '') => `<div class="pmsg">${title ? `<h2>${title}</h2>` : ''}${body ? `<p>${body}</p>` : ''}</div>`;

// ---------- content + family/adult mode ----------
// Content files are plain lines. "|" separates parts. Lines starting with # are comments.
export const lines = (s) => s.split('\n').map((x) => x.trim()).filter((x) => x && !x.startsWith('#'));
export const cols = (s) => lines(s).map((l) => l.split('|').map((x) => x.trim()));
export const modeOf = (r, gameId) => ((settingsOf(r).modes || {})[gameId] === 'adult' ? 'adult' : 'family');
export const modeNow = (r) => (r?.state?.mode === 'adult' ? 'adult' : 'family');
// Adult mode uses everything; family mode only the family list.
export const poolFor = (bank, mode) => (mode === 'adult' ? [...bank.family, ...(bank.adult || [])] : bank.family);

// Picks an unused item from a {family, adult} bank. In adult mode, adult items come up about 60% of the time.
export function pickMode(r, bank, prefix, mode) {
  const used = r.used || {};
  const tag = (arr, p) => (arr || []).map((item, i) => ({ item, id: prefix + p + i }));
  const fam = tag(bank.family, 'f');
  const fresh = (a) => a.filter((x) => !used[x.id]);
  const ff = fresh(fam);
  if (mode !== 'adult') return rand(ff.length ? ff : fam);
  const ad = tag(bank.adult, 'a');
  const fa = fresh(ad);
  if (fa.length && (Math.random() < 0.6 || !ff.length)) return rand(fa);
  return rand(ff.length ? ff : [...fam, ...ad]);
}

// Firebase deletes empty arrays/objects, so any list read back from the database may be missing.
export const list = (x) => (Array.isArray(x) ? x.filter((v) => v != null) : x && typeof x === 'object' ? Object.values(x) : []);

// Per-game options (e.g. quiz difficulty, speed bonus) and the "double points last round" switch.
// Hosts set them in the lobby; they're snapshotted into state.opts / state.doubleLast at game start.
export const optFor = (r, g, key) => {
  const v = settingsOf(r).opts?.[g.id]?.[key];
  return v === undefined || v === null ? (g.options || []).find((o) => o.key === key)?.def : v;
};
export const doubleFor = (r, g) => settingsOf(r).double?.[g.id] !== false;

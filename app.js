import { getBackend } from './backend.js';
import { GAMES, GAME_LIST } from './games/index.js';
import { S, esc, uid, rk, stateOf, settingsOf, playersOf, nameOf, chip, roomPath, update, setPath, modeOf, TIME_OPTIONS, timeLabel, timeFor, optFor, doubleFor } from './core.js';

// ---------- constants & helpers ----------
const COLORS = ['#ff5d73', '#ffb627', '#3ddc97', '#4cc9f0', '#b388ff', '#ff8fab', '#f9f871', '#7bdff2', '#f79d65', '#a3e635', '#e879f9', '#d4a373'];
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // no I or O
const MAX_PLAYERS = 12;

const params = new URLSearchParams(location.search);
const mode = params.get('mode'); // host | play | display | null (home)
S.room = (params.get('room') || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
const room = S.room;
const app = document.getElementById('app');

let roomData = null;
let advancing = '';
let uiKey = '';
const last = { board: '', controls: '', player: '', phost: '' };

const safe = (fn) => { try { return fn(); } catch { return null; } };
const local = { get: (k) => safe(() => localStorage.getItem(k)), set: (k, v) => safe(() => localStorage.setItem(k, v)) };
const session = { get: (k) => safe(() => sessionStorage.getItem(k)), set: (k, v) => safe(() => sessionStorage.setItem(k, v)), del: (k) => safe(() => sessionStorage.removeItem(k)) };
const gameOf = (r) => GAMES[stateOf(r).game] || GAMES[settingsOf(r).game] || GAME_LIST[0];

function url(m, code) {
  const p = new URLSearchParams();
  if (m) p.set('mode', m);
  if (code) p.set('room', code);
  if (params.get('backend')) p.set('backend', params.get('backend'));
  return location.pathname + '?' + p.toString();
}
function joinLink(code) {
  const p = new URLSearchParams({ room: code });
  if (params.get('backend')) p.set('backend', params.get('backend'));
  return `${location.origin}${location.pathname}?${p}`;
}
function roundsFor(g, r) {
  if (g.roundsFromPlayers) return Math.min(MAX_PLAYERS, Math.max(1, playersOf(r).length));
  const n = +settingsOf(r).rounds;
  return g.roundOptions.includes(n) ? n : g.defaultRounds;
}
function leaderboard(r) {
  const scores = r.scores || {};
  return playersOf(r).map((p) => ({ ...p, score: scores[p.id] || 0 })).sort((a, b) => b.score - a.score);
}
const ordinal = (n) => {
  const t = n % 100;
  if (t >= 11 && t <= 13) return n + 'th';
  return n + ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th');
};

// ---------- home ----------
function renderHome(err = '') {
  const pre = esc(room);
  app.innerHTML = `
  <main class="home">
    <header class="hero">
      <div class="logo">Family<br><span>Game Night</span></div>
      <p class="tag">One room code. Every home gets its own board. Phones are the controllers.</p>
    </header>
    ${err ? `<p class="error">${esc(err)}</p>` : ''}
    <section class="cards">
      <div class="card">
        <h2>Host a game</h2>
        <p>Creates the room and gives you the controls.</p>
        <button class="btn big" data-act="host">Host on this screen</button>
        <p class="muted small center">For a laptop or TV. Players join on their phones.</p>
        <div class="or"><span>or</span></div>
        <form data-act="hostPlay" class="hostplay">
          <input name="name" placeholder="Your name" maxlength="16" autocomplete="off" required>
          <button class="btn big alt">Host &amp; play from this phone</button>
        </form>
      </div>
      <form class="card" data-act="join">
        <h2>Join as a player</h2>
        <p>Turns your phone into a controller.</p>
        <input name="code" placeholder="Room code" maxlength="4" autocapitalize="characters" autocomplete="off" value="${pre}" required>
        <input name="name" placeholder="Your name" maxlength="16" autocomplete="off" required>
        <button class="btn big">Join</button>
      </form>
      <form class="card" data-act="display">
        <h2>Open a display</h2>
        <p>Shows the shared board on your TV or laptop. No controls.</p>
        <input name="code" placeholder="Room code" maxlength="4" autocapitalize="characters" autocomplete="off" value="${pre}" required>
        <button class="btn big alt">Open display</button>
      </form>
    </section>
    <section class="gamelist">
      <h3>${GAME_LIST.length} games</h3>
      <div class="gl">${GAME_LIST.map((g) => `<div><b>${esc(g.name)}</b><span>${esc(g.type)}</span></div>`).join('')}</div>
    </section>
    <section class="howto">
      <h3>Best setup for each home</h3>
      <ol>
        <li>Start a group FaceTime so everyone can hear each other.</li>
        <li>Open a display on a laptop or TV.</li>
        <li>Everyone joins as a player on their own phone.</li>
      </ol>
    </section>
  </main>`;
}

async function createRoom() {
  let code = '';
  for (let i = 0; i < 20; i++) {
    code = Array.from({ length: 4 }, () => CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]).join('');
    if (!(await S.db.get(`rooms/${code}/meta`))) break;
  }
  const token = uid();
  await S.db.set(`rooms/${code}`, { meta: { createdAt: Date.now(), hostToken: token }, state: { phase: 'lobby' } });
  local.set('fgn-host-' + code, token);
  return code;
}

async function joinRoom(code, rawName) {
  const name = rawName.trim().replace(/\s+/g, ' ').slice(0, 16);
  if (!name) throw new Error('Enter your name.');
  const r = await S.db.get(`rooms/${code}`);
  if (!r || !r.meta) throw new Error(`No room called ${code}. Check the code on the board.`);
  const players = playersOf(r);
  const existing = players.find((p) => p.name.toLowerCase() === name.toLowerCase());
  let pid;
  if (existing) {
    pid = existing.id; // same name = rejoin (lost tab, new device, etc.)
  } else {
    if (players.length >= MAX_PLAYERS) throw new Error('That room is full.');
    pid = uid();
    const used = new Set(players.map((p) => p.color));
    const color = COLORS.find((c) => !used.has(c)) || COLORS[players.length % COLORS.length];
    await S.db.set(`rooms/${code}/players/${pid}`, { name, color, joinedAt: Date.now(), connected: true });
  }
  session.set('fgn-pid-' + code, pid);
  return pid;
}

// ---------- board (host + display) ----------
function boardHTML(r) {
  const s = stateOf(r);
  const players = playersOf(r);
  const st = settingsOf(r);
  const g = gameOf(r);
  const word = g.roundWord || 'Round';
  const roundLabel = s.phase !== 'lobby' && s.round
    ? `<b>${esc(g.name)}</b>${s.mode === 'adult' ? ' <b class="adultpill">Adult</b>' : ''} · ${word} ${s.round} of ${s.rounds}${s.double ? ' <b class="dbl">Double points</b>' : ''}` : '';
  const top = `
    <div class="topbar">
      <div class="brand">Family Game Night</div>
      <div class="round">${roundLabel}</div>
      <div class="code">Room <b>${esc(room)}</b></div>
      <button class="icon" data-act="fullscreen" title="Full screen">⛶</button>
    </div>`;
  let body = '';

  if (s.phase === 'lobby') {
    const lg = GAMES[st.game] || GAME_LIST[0];
    body = `
      <div class="lobby">
        <p class="kicker">Join on your phone</p>
        <div class="bigcode">${esc(room)}</div>
        <p class="link">${esc(joinLink(room))}</p>
        <div class="chips">${players.map((p) => chip(p, S.isHost ? ` <button class="x" data-act="kick" data-id="${p.id}" title="Remove">×</button>` : '')).join('') || '<span class="muted">Nobody here yet…</span>'}</div>
        <div class="nextgame"><span class="kicker">Up next</span><b>${esc(lg.name)}${modeOf(r, lg.id) === 'adult' ? ' <span class="adultpill">Adult mode</span>' : ''}</b><p>${esc(lg.how)}</p></div>
        <p class="muted">${players.length < lg.minPlayers ? `${esc(lg.name)} needs at least ${lg.minPlayers} players.` : `${players.length} players ready.`} ${S.isHost ? '' : 'Waiting for the host to start.'}</p>
      </div>`;
  } else if (s.phase === 'scores' || s.phase === 'final') {
    const lb = leaderboard(r);
    const max = Math.max(1, ...lb.map((p) => p.score));
    const winners = lb.filter((p) => p.score === lb[0]?.score);
    body = `
      <div class="stage">
        ${s.phase === 'final'
          ? `<p class="kicker">${esc(g.name)} · Final scores</p><h1 class="prompt">${winners.map((w) => esc(w.name)).join(' & ')} win${winners.length > 1 ? '' : 's'}!</h1>`
          : `<p class="kicker">Scores after ${word.toLowerCase()} ${s.round}</p>`}
        <div class="board-scores">${lb.map((p, i) => `
          <div class="srow" style="--c:${p.color};--w:${(p.score / max) * 100}%">
            <span class="rank">${i + 1}</span><span class="sname">${esc(p.name)}</span>
            <span class="bar"><i></i></span><span class="snum">${p.score}</span>
          </div>`).join('')}
        </div>
      </div>`;
  } else {
    body = `<div class="stage game-${g.id} phase-${s.phase}">${g.board(r, s)}</div>`;
  }
  return top + body;
}

function controlsHTML(r) {
  const s = stateOf(r);
  const st = settingsOf(r);
  const g = gameOf(r);
  const end = `<button class="btn ghost" data-act="lobby">End game</button>`;
  if (s.phase === 'lobby') {
    const lg = GAMES[st.game] || GAME_LIST[0];
    const rounds = roundsFor(lg, r);
    return `
      <div class="controls lobby-controls">
        <div class="picker">${GAME_LIST.map((x) => `<button class="pick ${x.id === lg.id ? 'on' : ''}" data-act="pickGame" data-id="${x.id}"><b>${esc(x.name)}</b><span>${esc(x.type)}</span></button>`).join('')}</div>
        <div class="opts">
          ${lg.roundsFromPlayers
            ? `<span class="hint">Everyone presents once</span>`
            : `<label>${esc(lg.roundWord || 'Rounds')}${lg.roundWord ? 's' : ''} <select id="rounds">${lg.roundOptions.map((n) => `<option ${n === rounds ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`}
          <div class="seg" role="group" aria-label="Content mode">${['family', 'adult'].map((m) => `<button class="${modeOf(r, lg.id) === m ? 'on' : ''}" data-act="setMode" data-mode="${m}">${m === 'family' ? 'Family' : 'Adult'}</button>`).join('')}</div>
          ${(lg.timers || []).map((t) => `<label>${esc(t.label)} <select data-timer="${t.key}">${TIME_OPTIONS.map((sec) => `<option value="${sec}" ${sec === timeFor(r, lg, t.key) ? 'selected' : ''}>${timeLabel(sec)}</option>`).join('')}</select></label>`).join('')}
          ${(lg.options || []).map((o) => o.type === 'toggle'
            ? `<label class="check"><input type="checkbox" data-opt="${o.key}" ${optFor(r, lg, o.key) ? 'checked' : ''}> ${esc(o.label)}</label>`
            : `<label>${esc(o.label)} <select data-opt="${o.key}">${o.choices.map(([v, l]) => `<option value="${v}" ${v === optFor(r, lg, o.key) ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`).join('')}
          ${lg.roundsFromPlayers || rounds > 1 ? `<label class="check"><input type="checkbox" data-double="1" ${doubleFor(r, lg) ? 'checked' : ''}> Double points in the last ${esc((lg.roundWord || 'round').toLowerCase())}</label>` : ''}
          <button class="btn big" data-act="start">Start ${esc(lg.name)}</button>
        </div>
        ${lg.customPrompts ? `<details><summary>Add your own prompts</summary>
          <textarea id="custom" rows="4" placeholder="One per line. Use {player} for a random player's name.">${esc((st.custom || []).join('\n'))}</textarea></details>` : ''}
      </div>`;
  }
  if (s.phase === 'reveal') {
    const isLast = s.round >= s.rounds;
    const showScores = !isLast && s.round % (g.scoresEvery || 1) === 0;
    return `<div class="controls"><button class="btn big" data-act="next">${isLast ? 'Final scores →' : showScores ? 'Scores →' : `Next ${(g.roundWord || 'round').toLowerCase()} →`}</button>${end}</div>`;
  }
  if (s.phase === 'scores') return `<div class="controls"><button class="btn big" data-act="next">Next ${(g.roundWord || 'round').toLowerCase()} →</button>${end}</div>`;
  if (s.phase === 'final') return `<div class="controls"><button class="btn big" data-act="lobby">Pick another game</button></div>`;
  return `<div class="controls">${g.controls(r, s)}${end}</div>`;
}

function renderBoard(r) {
  if (!document.getElementById('board')) {
    app.innerHTML = `<div class="board-wrap">${S.isHost ? '<div class="hostbadge">You are the host</div>' : ''}<div id="board" class="board"></div>${S.isHost ? '<div id="controls"></div>' : ''}</div>`;
    last.board = last.controls = '';
  }
  const b = boardHTML(r);
  if (b !== last.board) { document.getElementById('board').innerHTML = b; last.board = b; tick(); }
  if (S.isHost) {
    const c = controlsHTML(r);
    if (c !== last.controls) { document.getElementById('controls').innerHTML = c; last.controls = c; }
    hostAuto(r);
  }
}

// ---------- host flow ----------
// Game-wide settings that ride along on every state write for the whole game.
const carry = (s) => ({ game: s.game, mode: s.mode || 'family', times: s.times || {}, opts: s.opts || {}, doubleLast: s.doubleLast !== false, rounds: s.rounds });
async function startRound(r, n) {
  const g = gameOf(r);
  const upd = await g.startRound(r, n);
  const rounds = r.state.rounds;
  upd.state = { ...upd.state, ...carry(r.state), game: g.id, round: n, double: r.state.doubleLast !== false && n === rounds && rounds > 1 };
  await update(upd);
}

async function startGame(r) {
  const st = settingsOf(r);
  const g = GAMES[st.game] || GAME_LIST[0];
  const rounds = roundsFor(g, r);
  const scores = Object.fromEntries(playersOf(r).map((p) => [p.id, 0]));
  await update({ scores, answers: null, votes: null, used: null, gdata: null, state: {
    phase: 'starting', game: g.id, rounds, mode: modeOf(r, g.id), doubleLast: doubleFor(r, g),
    times: Object.fromEntries((g.timers || []).map((t) => [t.key, timeFor(r, g, t.key)])),
    opts: Object.fromEntries((g.options || []).map((o) => [o.key, optFor(r, g, o.key)])),
  } });
  await startRound(await S.db.get(roomPath()), 1);
}

async function nextStep(r) {
  const s = stateOf(r);
  const g = gameOf(r);
  if (s.phase === 'reveal') {
    if (s.round >= s.rounds) return update({ state: { ...carry(s), phase: 'final', round: s.round } });
    if (s.round % (g.scoresEvery || 1) === 0) return update({ state: { ...carry(s), phase: 'scores', round: s.round } });
    return startRound(r, s.round + 1);
  }
  if (s.phase === 'scores') return startRound(r, s.round + 1);
}

function hostAuto(r) {
  const s = stateOf(r);
  const g = GAMES[s.game];
  if (!g?.auto || ['lobby', 'scores', 'final', 'starting'].includes(s.phase)) return;
  const key = `${s.phase}|${s.round}|${s.slide ?? ''}`;
  if (advancing === key) return;
  const act = g.auto(r, s);
  if (act && g.actions[act]) { advancing = key; g.actions[act](r); }
}

// ---------- phone host ----------
// The phone that created the room with "Host & play" is the host only for that player,
// so other tabs in the same browser (or a host screen) never become a second host.
const phoneHostPid = () => local.get('fgn-hostplay-' + room);
function phoneHostHTML(r) {
  const s = stateOf(r);
  const lobby = s.phase === 'lobby';
  const players = playersOf(r);
  const head = `<div class="phost-head"><b>Host controls</b><span>Room ${esc(room)} · ${players.length} player${players.length === 1 ? '' : 's'}</span></div>`;
  if (!lobby) return `<div class="phost docked">${head}${controlsHTML(r)}</div>`;
  return `<div class="phost open">${head}
    <p class="small muted">Others join at <b>${esc(joinLink(room))}</b></p>
    <div class="chips left">${players.map((p) => chip(p, p.id !== S.me ? ` <button class="x" data-act="kick" data-id="${p.id}" title="Remove">×</button>` : ' (you)')).join('')}</div>
    ${controlsHTML(r)}
    <p class="small muted">Keep this screen on during the game. If your phone locks, the game pauses until you come back.</p>
  </div>`;
}

// Swap innerHTML without losing what someone is typing or which field has focus.
function swap(el, html) {
  const a = document.activeElement;
  const keep = a && el.contains(a) && (a.id || a.name) ? { id: a.id, name: a.name, val: a.value } : null;
  el.innerHTML = html;
  if (keep) {
    const n = keep.id ? el.querySelector('#' + keep.id) : el.querySelector(`[name="${keep.name}"]`);
    if (n) { if (n.value !== keep.val && 'value' in n) n.value = keep.val; n.focus(); }
  }
}

// ---------- player ----------
function playerHTML(r) {
  const s = stateOf(r);
  const p = r.players[S.me];
  const score = r.scores?.[S.me] || 0;
  const g = gameOf(r);
  const head = `<div class="phead" style="--c:${p.color}"><span class="pname">${esc(p.name)}</span><span class="pscore">${score} pts</span><span class="pcode">${esc(room)}</span></div>`;
  let body = '';
  if (s.phase === 'lobby' || s.phase === 'starting') {
    const lg = GAMES[settingsOf(r).game] || GAME_LIST[0];
    body = `<div class="pmsg"><h2>${S.isHost ? "You're the host!" : "You're in!"}</h2><p>${S.isHost ? `Pick a game below and start when everyone's in. Others join with code <b>${esc(room)}</b>.` : 'Keep this page open. The game starts when the host is ready.'}</p></div>
      <div class="pgame"><span class="kicker">Up next</span><b>${esc(lg.name)}</b>${modeOf(r, lg.id) === 'adult' ? '<span class="adultpill">Adult mode</span>' : ''}<p>${esc(lg.how)}</p></div>`;
  } else if (s.phase === 'scores' || s.phase === 'final') {
    const lb = leaderboard(r);
    const rank = lb.findIndex((x) => x.id === S.me) + 1;
    body = `<div class="pmsg"><h2>${s.phase === 'final' ? 'Game over' : 'Scores'}</h2><p>You're in ${ordinal(rank)} place.</p></div>
      <ol class="plb">${lb.map((x) => `<li class="${x.id === S.me ? 'me' : ''}" style="--c:${x.color}"><span>${esc(x.name)}</span><b>${x.score}</b></li>`).join('')}</ol>`;
  } else {
    const word = g.roundWord || 'Round';
    body = `<p class="pround">${esc(g.name)}${s.mode === 'adult' ? ' · Adult' : ''} · ${word} ${s.round}/${s.rounds}</p>` + g.player(r, s);
  }
  return head + `<div class="pbody">${body}</div>`;
}

function playerJoinHTML(msgText = '') {
  return `<main class="home narrow">
    <div class="logo sm">Family <span>Game Night</span></div>
    <form class="card" data-act="joinHere">
      <h2>Join room ${esc(room)}</h2>
      ${msgText ? `<p class="error">${esc(msgText)}</p>` : ''}
      <input name="name" placeholder="Your name" maxlength="16" autocomplete="off" required autofocus>
      <button class="btn big">Join</button>
      <p class="muted small">Rejoining? Use the same name and you'll pick up where you left off.</p>
    </form></main>`;
}

let joinMsg = '';
function renderPlayer(r) {
  if (S.me && !r.players?.[S.me]?.name) { session.del('fgn-pid-' + room); S.me = null; joinMsg = 'You were removed from the room. Join again below.'; }
  const s = stateOf(r);
  const k = `${s.game}|${s.phase}|${s.round}`;
  if (k !== uiKey) { S.ui = {}; uiKey = k; }
  if (!S.me) {
    const html = playerJoinHTML(joinMsg);
    if (html !== last.player || document.getElementById('pmain')) { app.innerHTML = html; last.player = html; last.phost = ''; }
    return;
  }
  if (!document.getElementById('pmain')) { app.innerHTML = '<div id="pmain"></div><div id="phost"></div>'; last.player = last.phost = ''; }
  const html = playerHTML(r);
  if (html !== last.player) { swap(document.getElementById('pmain'), html); last.player = html; tick(); }
  const hostHtml = S.isHost ? phoneHostHTML(r) : '';
  if (hostHtml !== last.phost) { swap(document.getElementById('phost'), hostHtml); last.phost = hostHtml; }
  app.classList.toggle('hostbar', S.isHost && stateOf(r).phase !== 'lobby');
}

// ---------- render loop ----------
function notFoundHTML() {
  return `<main class="home narrow"><div class="logo sm">Family <span>Game Night</span></div>
    <div class="card"><h2>Room ${esc(room)} not found</h2><p>Double-check the code on the host's screen.</p>
    <a class="btn big" href="${url()}">Back</a></div></main>`;
}

function render() {
  const r = roomData;
  if (!r || !r.meta) { app.innerHTML = notFoundHTML(); last.board = last.player = ''; return; }
  const tokenOk = !!r.meta.hostToken && r.meta.hostToken === local.get('fgn-host-' + room);
  if (mode === 'play') {
    S.isHost = tokenOk && !!S.me && phoneHostPid() === S.me;
    renderPlayer(r);
    if (S.isHost) hostAuto(r);
    return;
  }
  S.isHost = mode === 'host' && tokenOk && !phoneHostPid();
  renderBoard(r);
}

function tick() {
  document.querySelectorAll('[data-deadline]').forEach((el) => {
    const left = Math.max(0, Math.ceil((+el.dataset.deadline - Date.now()) / 1000));
    el.textContent = left;
    el.classList.toggle('low', left <= 10);
  });
}
setInterval(() => { tick(); if (S.isHost && roomData?.meta) hostAuto(roomData); }, 250);

// ---------- events ----------
const actions = {
  async host() { const code = await createRoom(); location.href = url('host', code); },
  async hostPlay(f) {
    const name = f.name.value;
    if (!name.trim()) return;
    const code = await createRoom();
    const pid = await joinRoom(code, name);
    local.set('fgn-hostplay-' + code, pid);
    location.href = url('play', code);
  },
  async join(f) {
    const code = f.code.value.toUpperCase().replace(/[^A-Z]/g, '');
    try { await joinRoom(code, f.name.value); location.href = url('play', code); }
    catch (e) { renderHome(e.message); }
  },
  async display(f) {
    const code = f.code.value.toUpperCase().replace(/[^A-Z]/g, '');
    if (code.length === 4) location.href = url('display', code);
  },
  async joinHere(f) {
    try { S.me = await joinRoom(room, f.name.value); joinMsg = ''; S.db.presence(roomPath(`players/${S.me}/connected`)); last.player = ''; render(); }
    catch (e) { joinMsg = e.message; last.player = ''; render(); }
  },
  async pickGame(d) {
    const g = GAMES[d.id];
    if (g) await update({ 'settings/game': g.id, 'settings/rounds': g.defaultRounds || 5 });
  },
  async setMode(d) {
    const g = GAMES[settingsOf(roomData).game] || GAME_LIST[0];
    await update({ [`settings/modes/${g.id}`]: d.mode === 'adult' ? 'adult' : 'family' });
  },
  async start() {
    const g = GAMES[settingsOf(roomData).game] || GAME_LIST[0];
    const n = playersOf(roomData).length;
    if (n < g.minPlayers && !confirm(`${g.name} works best with ${g.minPlayers}+ players (you have ${n}). Start anyway?`)) return;
    advancing = '';
    await startGame(roomData);
  },
  async next() { await nextStep(roomData); },
  async lobby() {
    if (stateOf(roomData).phase !== 'final' && !confirm('End this game and go back to the lobby?')) return;
    await update({ state: { phase: 'lobby' }, answers: null, votes: null });
  },
  async kick(d) {
    if (confirm(`Remove ${nameOf(roomData, d.id)}?`)) await setPath(`players/${d.id}`, null);
  },
  fullscreen() {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  },
};

async function runAction(name, arg, fromHostPanel = false) {
  if (name.startsWith('g:')) {
    const g = gameOf(roomData);
    const fn = g?.actions?.[name.slice(2)];
    if (!fn) return;
    // A host button (skip / reveal now) replaces auto-advance for this step. The host's own answers as a player must not.
    if (S.isHost && fromHostPanel) { const s = stateOf(roomData); advancing = `${s.phase}|${s.round}|${s.slide ?? ''}`; }
    await fn.call(g.actions, roomData, arg);
    last.player = ''; // local UI state may have changed
    render();
    return;
  }
  await actions[name]?.(arg);
}

app.addEventListener('click', (e) => {
  keepAwake();
  const b = e.target.closest('[data-act]');
  if (!b || b.tagName === 'FORM') return;
  e.preventDefault();
  if (b.disabled) return;
  runAction(b.dataset.act, b.dataset, !!b.closest('#controls, #phost'));
});
app.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target.closest('form[data-act]');
  if (!f) return;
  f.querySelectorAll('button').forEach((x) => (x.disabled = true));
  Promise.resolve(runAction(f.dataset.act, f)).finally(() => f.querySelectorAll('button').forEach((x) => (x.disabled = false)));
});
app.addEventListener('change', (e) => {
  if (!S.isHost) return;
  const t = e.target;
  if (t.id === 'rounds') update({ 'settings/rounds': +t.value });
  if (t.dataset.timer) { const g = GAMES[settingsOf(roomData).game] || GAME_LIST[0]; update({ [`settings/times/${g.id}/${t.dataset.timer}`]: +t.value }); }
  if (t.dataset.opt) { const g = GAMES[settingsOf(roomData).game] || GAME_LIST[0]; update({ [`settings/opts/${g.id}/${t.dataset.opt}`]: t.type === 'checkbox' ? t.checked : t.value }); }
  if (t.dataset.double) { const g = GAMES[settingsOf(roomData).game] || GAME_LIST[0]; update({ [`settings/double/${g.id}`]: t.checked }); }
  if (t.id === 'custom') update({ 'settings/custom': t.value.split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 50) });
});

// Keep phones and laptops from sleeping mid-game, where supported.
let wakeLock = null;
async function keepAwake() {
  if (wakeLock || !('wakeLock' in navigator)) return;
  try { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => (wakeLock = null)); } catch {}
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { wakeLock = null; keepAwake(); } });

// ---------- boot ----------
async function main() {
  S.db = await getBackend();
  if (S.db.isLocal) {
    const bar = document.createElement('div');
    bar.className = 'localbar';
    bar.textContent = 'Local test mode: syncs only between tabs in this browser. Add your Firebase config for remote play.';
    document.body.prepend(bar);
  }
  if (!mode) return renderHome();
  if (!room) { location.href = url(); return; }
  document.body.classList.add('mode-' + mode);
  if (mode === 'play') {
    S.me = session.get('fgn-pid-' + room);
    if (S.me) S.db.presence(roomPath(`players/${S.me}/connected`));
  }
  S.db.onValue(roomPath(), (data) => { roomData = data; render(); });
}
main().catch((e) => { app.innerHTML = `<main class="home narrow"><div class="card"><h2>Couldn't connect</h2><p>${esc(e.message)}</p></div></main>`; });

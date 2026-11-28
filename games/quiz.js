import { S, esc, shuffle, letter, rk, answersOf, playersOf, online, names, mult, expired, allIn,
  update, setPath, deadline, boardTimer, phoneTimer, promptBox, progress, scoreUpdates, pickMode, modeNow, msg } from '../core.js';
import { TRIVIA } from '../content/trivia.js';

const COLORS = ['#ff5d73', '#4cc9f0', '#ffb627', '#3ddc97'];
// 100 for a correct answer, +50 for each extra question in a streak, capped at +150.
const pointsFor = (streak) => 100 + Math.min(150, (streak - 1) * 50);

export default {
  id: 'quiz',
  name: 'Quiz Showdown',
  type: 'Trivia',
  how: 'Multiple-choice trivia, 20 seconds a question. 100 points per correct answer, plus a bonus for answering several in a row.',
  timers: [{ key: 'answer', label: 'Time per question', def: 20 }],
  minPlayers: 1,
  roundOptions: [5, 10, 15, 20],
  defaultRounds: 10,
  scoresEvery: 5,
  roundWord: 'Question',

  startRound(r) {
    const { id, item } = pickMode(r, TRIVIA, 't', modeNow(r));
    const order = shuffle([0, 1, 2, 3]);
    const choices = order.map((i) => item.c[i]);
    return { [`used/${id}`]: true, state: { phase: 'answer', prompt: item.q, choices, answer: order.indexOf(0), deadline: deadline(r, 'answer') } };
  },

  board(r, s) {
    const ans = answersOf(r);
    if (s.phase === 'answer') return `${boardTimer(s)}<h1 class="prompt">${esc(s.prompt)}</h1>
      <div class="qgrid">${(s.choices || []).map((c, i) => `<div class="qopt" style="--c:${COLORS[i]}"><span class="letter">${letter(i)}</span>${esc(c)}</div>`).join('')}</div>
      ${progress(playersOf(r), ans)}`;
    if (s.phase === 'reveal') {
      const R = s.results || {};
      return `<h2 class="prompt sm">${esc(s.prompt)}</h2>
        <div class="qgrid">${(s.choices || []).map((c, i) => {
          const who = Object.keys(ans).filter((p) => ans[p] === i);
          return `<div class="qopt ${i === s.answer ? 'right' : 'wrong'}" style="--c:${COLORS[i]}"><span class="letter">${i === s.answer ? '✓' : letter(i)}</span>
            <span>${esc(c)}${who.length ? `<small>${names(r, who)}</small>` : ''}</span></div>`;
        }).join('')}</div>
        <div class="tally">${Object.entries(R.pointsBy || {}).sort((a, b) => b[1] - a[1]).map(([pid, p]) =>
          `<span class="chip" style="--c:${r.players?.[pid]?.color}">${esc(r.players?.[pid]?.name)} +${p}${(R.streaks?.[pid] || 0) >= 2 ? ` 🔥${R.streaks[pid]}` : ''}</span>`).join('') || '<span class="muted">Nobody got it!</span>'}</div>`;
    }
    return '';
  },

  player(r, s) {
    const me = S.me;
    if (s.phase === 'answer') {
      const mine = answersOf(r)[me];
      if (mine !== undefined) return `${promptBox(s)}<div class="pmsg"><p class="muted">Locked in ${phoneTimer(s)}</p><div class="mine">${letter(mine)}. ${esc(s.choices[mine])}</div></div>`;
      return `${promptBox(s)}<p class="center">${phoneTimer(s)}</p><div class="qgrid phone">${(s.choices || []).map((c, i) =>
        `<button class="qopt" style="--c:${COLORS[i]}" data-act="g:pick" data-i="${i}"><span class="letter">${letter(i)}</span>${esc(c)}</button>`).join('')}</div>`;
    }
    if (s.phase === 'reveal') {
      const got = s.results?.pointsBy?.[me];
      const st = s.results?.streaks?.[me] || 0;
      return promptBox(s) + (got ? msg(`Correct! +${got}`, st >= 2 ? `🔥 ${st} in a row` : '') : msg('Nope', `It was <b>${esc(s.choices[s.answer])}</b>`));
    }
    return '';
  },

  controls(r, s) {
    return s.phase === 'answer' ? `<button class="btn" data-act="g:toReveal">Reveal now →</button>` : '';
  },

  auto(r, s) {
    if (s.phase === 'answer' && (allIn(online(r).map((p) => p.id), answersOf(r)) || expired(s))) return 'toReveal';
    return null;
  },

  actions: {
    async pick(r, d) {
      const s = r.state;
      if (s.phase === 'answer' && answersOf(r)[S.me] === undefined) await setPath(`answers/${rk(s.round)}/${S.me}`, +d.i);
    },
    async toReveal(r) {
      const s = r.state, ans = answersOf(r), m = mult(s);
      const prev = r.gdata?.streaks || {};
      const streaks = {}, pointsBy = {};
      for (const p of playersOf(r)) {
        if (ans[p.id] === s.answer) { streaks[p.id] = (prev[p.id] || 0) + 1; pointsBy[p.id] = pointsFor(streaks[p.id]) * m; }
        else streaks[p.id] = 0;
      }
      await update({ state: { ...s, phase: 'reveal', results: { pointsBy, streaks }, deadline: 0 }, 'gdata/streaks': streaks, ...scoreUpdates(r, pointsBy) });
    },
  },
};

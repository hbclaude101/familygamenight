import { S, esc, shuffle, letter, rk, answersOf, playersOf, online, names, mult, expired, allIn,
  update, setPath, deadline, boardTimer, phoneTimer, promptBox, progress, scoreUpdates, pickMode, modeNow, msg } from '../core.js';
import { TRIVIA } from '../content/trivia.js';

const COLORS = ['#ff5d73', '#4cc9f0', '#ffb627', '#3ddc97'];
const LEVELS = ['easy', 'medium', 'hard'];
// 100 for a correct answer, +50 for each extra question in a streak, capped at +150.
const streakBonus = (streak) => Math.min(150, (streak - 1) * 50);
// Speed bonus: up to +100, shrinking in steps of 10 as the clock runs.
const speedBonus = (ms, windowSec) => Math.max(0, Math.round(10 * (1 - ms / (windowSec * 1000))) * 10);
// Answers are { c: choice index, ms: time to answer on that phone }. Older rounds stored a bare number.
const choiceOf = (a) => (a && typeof a === 'object' ? a.c : a);

export default {
  id: 'quiz',
  name: 'Quiz Showdown',
  type: 'Trivia',
  how: 'Multiple-choice trivia. 100 points per correct answer, plus a bonus for answering several in a row. Turn on Speed bonus to earn up to +100 more for answering fast.',
  timers: [{ key: 'answer', label: 'Time per question', def: 20 }],
  options: [
    { key: 'difficulty', label: 'Difficulty', choices: [['mixed', 'Mixed'], ['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']], def: 'mixed' },
    { key: 'speed', label: 'Speed bonus', type: 'toggle', def: false },
  ],
  minPlayers: 1,
  roundOptions: [5, 10, 15, 20],
  defaultRounds: 10,
  scoresEvery: 5,
  roundWord: 'Question',

  startRound(r) {
    const diff = r.state?.opts?.difficulty || 'mixed';
    const levels = LEVELS.includes(diff) ? [diff] : LEVELS;
    const bank = {
      family: levels.flatMap((l) => TRIVIA.family[l] || []),
      adult: levels.flatMap((l) => TRIVIA.adult[l] || []),
    };
    const { id, item } = pickMode(r, bank, 't' + (LEVELS.includes(diff) ? diff[0] : 'x'), modeNow(r));
    const order = shuffle([0, 1, 2, 3]);
    const choices = order.map((i) => item.c[i]);
    return { [`used/${id}`]: true, state: { phase: 'answer', prompt: item.q, choices, answer: order.indexOf(0), deadline: deadline(r, 'answer') } };
  },

  board(r, s) {
    const ans = answersOf(r);
    const speed = !!s.opts?.speed;
    if (s.phase === 'answer') return `${boardTimer(s)}${speed ? '<p class="kicker">⚡ Speed bonus: faster answers score more</p>' : ''}<h1 class="prompt">${esc(s.prompt)}</h1>
      <div class="qgrid">${(s.choices || []).map((c, i) => `<div class="qopt" style="--c:${COLORS[i]}"><span class="letter">${letter(i)}</span>${esc(c)}</div>`).join('')}</div>
      ${progress(playersOf(r), ans)}`;
    if (s.phase === 'reveal') {
      const R = s.results || {};
      return `<h2 class="prompt sm">${esc(s.prompt)}</h2>
        <div class="qgrid">${(s.choices || []).map((c, i) => {
          const who = Object.keys(ans).filter((p) => choiceOf(ans[p]) === i);
          return `<div class="qopt ${i === s.answer ? 'right' : 'wrong'}" style="--c:${COLORS[i]}"><span class="letter">${i === s.answer ? '✓' : letter(i)}</span>
            <span>${esc(c)}${who.length ? `<small>${names(r, who)}</small>` : ''}</span></div>`;
        }).join('')}</div>
        <div class="tally">${Object.entries(R.pointsBy || {}).sort((a, b) => b[1] - a[1]).map(([pid, p]) =>
          `<span class="chip" style="--c:${r.players?.[pid]?.color}">${esc(r.players?.[pid]?.name)} +${p}${R.speed?.[pid] ? ` ⚡${R.speed[pid]}` : ''}${(R.streaks?.[pid] || 0) >= 2 ? ` 🔥${R.streaks[pid]}` : ''}</span>`).join('') || '<span class="muted">Nobody got it!</span>'}</div>`;
    }
    return '';
  },

  player(r, s) {
    const me = S.me;
    if (s.phase === 'answer') {
      const mine = choiceOf(answersOf(r)[me]);
      if (mine !== undefined && mine !== null) return `${promptBox(s)}<div class="pmsg"><p class="muted">Locked in ${phoneTimer(s)}</p><div class="mine">${letter(mine)}. ${esc(s.choices[mine])}</div></div>`;
      if (!S.ui.shownAt) S.ui.shownAt = Date.now(); // speed is timed from when this phone first showed the question
      return `${promptBox(s)}<p class="center">${s.opts?.speed ? '⚡ Answer fast for bonus points ' : ''}${phoneTimer(s)}</p><div class="qgrid phone">${(s.choices || []).map((c, i) =>
        `<button class="qopt" style="--c:${COLORS[i]}" data-act="g:pick" data-i="${i}"><span class="letter">${letter(i)}</span>${esc(c)}</button>`).join('')}</div>`;
    }
    if (s.phase === 'reveal') {
      const R = s.results || {};
      const got = R.pointsBy?.[me];
      const st = R.streaks?.[me] || 0;
      const extras = [R.speed?.[me] ? `⚡ +${R.speed[me]} speed` : '', st >= 2 ? `🔥 ${st} in a row` : ''].filter(Boolean).join(' · ');
      return promptBox(s) + (got ? msg(`Correct! +${got}`, extras) : msg('Nope', `It was <b>${esc(s.choices[s.answer])}</b>`));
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
      const prev = answersOf(r)[S.me];
      if (s.phase !== 'answer' || (prev !== undefined && prev !== null)) return;
      const ms = Math.max(0, Date.now() - (S.ui.shownAt || Date.now()));
      await setPath(`answers/${rk(s.round)}/${S.me}`, { c: +d.i, ms });
    },
    async toReveal(r) {
      const s = r.state, ans = answersOf(r), m = mult(s);
      const prev = r.gdata?.streaks || {};
      const windowSec = s.times?.answer || 20;
      const streaks = {}, pointsBy = {}, speed = {};
      for (const p of playersOf(r)) {
        const a = ans[p.id];
        if (choiceOf(a) === s.answer) {
          streaks[p.id] = (prev[p.id] || 0) + 1;
          const fast = s.opts?.speed && a && typeof a === 'object' ? speedBonus(a.ms || 0, windowSec) : 0;
          if (fast) speed[p.id] = fast * m;
          pointsBy[p.id] = (100 + streakBonus(streaks[p.id]) + fast) * m;
        } else streaks[p.id] = 0;
      }
      await update({ state: { ...s, phase: 'reveal', results: { pointsBy, streaks, speed }, deadline: 0 }, 'gdata/streaks': streaks, ...scoreUpdates(r, pointsBy) });
    },
  },
};

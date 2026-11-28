import { S, esc, plural, rk, answersOf, playersOf, online, names, mult, expired, allIn,
  update, setPath, deadline, boardTimer, phoneTimer, promptBox, progress, scoreUpdates, pickMode, modeNow, fillNames, msg, list } from '../core.js';
import { POLLS } from '../content/polls.js';

const GUESS_PTS = 100, MAJ_PTS = 50;

export default {
  id: 'poll',
  name: 'Family Poll',
  type: 'Surveys',
  how: 'Vote privately, then guess what the rest of the family picked. +100 if your guess matches the top answer, +50 if your own vote does.',
  timers: [{ key: 'answer', label: 'Answer time', def: 40 }],
  minPlayers: 3,
  roundOptions: [5, 7, 10, 15],
  defaultRounds: 7,

  startRound(r) {
    const { id, item } = pickMode(r, POLLS, 'q', modeNow(r));
    const options = item.options
      ? item.options.map((label, i) => ({ id: 'o' + i, label, color: ['#4cc9f0', '#ff5d73', '#ffb627', '#3ddc97'][i % 4] }))
      : playersOf(r).map((p) => ({ id: p.id, label: p.name, color: p.color }));
    const prompt = item.options ? fillNames(item.q, r) : `Who's most likely to ${item.q}?`;
    return { [`used/${id}`]: true, state: { phase: 'answer', prompt, options, deadline: deadline(r, 'answer') } };
  },

  board(r, s) {
    if (s.phase === 'answer') return `${boardTimer(s)}<p class="kicker">Vote, then guess the family's pick</p>
      <h1 class="prompt">${esc(s.prompt)}</h1>
      <div class="chips">${list(s.options).map((o) => `<span class="chip opt" style="--c:${o.color}">${esc(o.label)}</span>`).join('')}</div>
      <p class="muted">Answered:</p>${progress(playersOf(r), answersOf(r))}`;
    if (s.phase === 'reveal') {
      const R0 = s.results || {};
      const R = { ...R0, tally: list(R0.tally).map((t) => ({ ...t, voters: list(t.voters) })), top: list(R0.top), guessedRight: list(R0.guessedRight) };
      const top = Math.max(1, ...R.tally.map((t) => t.votes));
      return `<p class="kicker">The family has spoken</p><h2 class="prompt sm">${esc(s.prompt)}</h2>
        <div class="board-scores poll${R.tally.length > 6 ? ' dense' : ''}">${R.tally.map((t, i) => `
          <div class="srow ${R.top.includes(t.id) ? 'crown' : ''}" style="--c:${t.color};--w:${(t.votes / top) * 100}%;--i:${i}">
            <span class="sname">${R.top.includes(t.id) ? '👑 ' : ''}${esc(t.label)}</span><span class="bar"><i></i></span><span class="snum">${t.votes}</span>
            ${t.voters.length ? `<span class="svoters">${names(r, t.voters)}</span>` : ''}
          </div>`).join('')}</div>
        <p class="calledit">${R.guessedRight.length ? `Called it: <b>${names(r, R.guessedRight)}</b>` : 'Nobody guessed it!'}</p>`;
    }
    return '';
  },

  player(r, s) {
    const me = S.me;
    if (s.phase === 'answer') {
      const mine = answersOf(r)[me];
      const opts = s.options || [];
      const label = (id) => esc(opts.find((o) => o.id === id)?.label);
      if (mine) return `${promptBox(s)}<div class="pmsg"><p class="muted">Locked in ${phoneTimer(s)}</p>
        <div class="mine">You picked <b>${label(mine.vote)}</b><br>You think the family picked <b>${label(mine.guess)}</b></div></div>`;
      const step = S.ui.vote ? 2 : 1;
      return `${promptBox(s)}<p class="step">${step === 1 ? 'Step 1 of 2: <b>Your vote</b> (secret)' : `Step 2 of 2: What did <b>most of the family</b> pick?`} ${phoneTimer(s)}</p>
        <div class="pvote">${opts.map((o) => `<button class="vbtn" style="border-color:${o.color}" data-act="g:${step === 1 ? 'pick' : 'guess'}" data-id="${o.id}">${esc(o.label)}</button>`).join('')}</div>
        ${step === 2 ? `<p class="muted small center">You voted ${label(S.ui.vote)}. <a href="#" data-act="g:undo">Change</a></p>` : ''}`;
    }
    if (s.phase === 'reveal') {
      const got = s.results?.pointsBy?.[me] || 0;
      const right = list(s.results?.guessedRight).includes(me);
      return promptBox(s) + msg(`+${got}`, right ? 'You read the room!' : 'The family surprised you.');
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
    pick(r, d) { S.ui.vote = d.id; },
    undo() { S.ui.vote = null; },
    async guess(r, d) {
      const s = r.state;
      if (s.phase !== 'answer' || !S.ui.vote) return;
      await setPath(`answers/${rk(s.round)}/${S.me}`, { vote: S.ui.vote, guess: d.id });
      S.ui.vote = null;
    },
    async toReveal(r) {
      const s = r.state, ans = answersOf(r), m = mult(s);
      const tally = list(s.options).map((o) => {
        const voters = Object.keys(ans).filter((p) => ans[p]?.vote === o.id);
        return { ...o, votes: voters.length, voters };
      }).sort((a, b) => b.votes - a.votes);
      const max = tally[0]?.votes || 0;
      const top = max ? tally.filter((t) => t.votes === max).map((t) => t.id) : [];
      const pointsBy = {};
      const guessedRight = [];
      for (const [pid, a] of Object.entries(ans)) {
        let p = 0;
        if (top.includes(a?.guess)) { p += GUESS_PTS; guessedRight.push(pid); }
        if (top.includes(a?.vote)) p += MAJ_PTS;
        if (p) pointsBy[pid] = p * m;
      }
      await update({ state: { ...s, phase: 'reveal', results: { tally, top, guessedRight, pointsBy }, deadline: 0 }, ...scoreUpdates(r, pointsBy) });
    },
  },
};

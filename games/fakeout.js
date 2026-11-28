import { S, esc, shuffle, letter, plural, norm, rk, answersOf, votesOf, playersOf, online, nameOf, names, mult, expired, allIn,
  update, setPath, deadline, boardTimer, phoneTimer, promptBox, progress, scoreUpdates, pickMode, modeNow, msg, list } from '../core.js';
import { FACTS } from '../content/facts.js';

const TRUTH_PTS = 200, FOOL_PTS = 100;
const blank = (q) => esc(q).replace('____', '<span class="blank">_____</span>');
const normResults = (R0 = {}) => ({
  ...R0,
  lies: list(R0.lies).map((l) => ({ ...l, authors: list(l.authors), fooled: list(l.fooled), pts: l.pts || 0 })),
  truth: { ...(R0.truth || {}), finders: list(R0.truth?.finders) },
});
const isTruth = (s, text) => [s.truth, ...(s.alts || [])].some((t) => norm(t) === norm(text));

export default {
  id: 'fakeout',
  name: 'Fake Out',
  type: 'Bluffing',
  how: 'Each prompt is a strange TRUE fact with a blank. Write a believable fake answer, then try to spot the real one. +200 for finding the truth, +100 for each person your fake fools.',
  timers: [{ key: 'answer', label: 'Writing time', def: 60 }, { key: 'vote', label: 'Guessing time', def: 30 }],
  minPlayers: 3,
  roundOptions: [3, 5, 7, 10],
  defaultRounds: 5,

  startRound(r) {
    const { id, item } = pickMode(r, FACTS, 'f', modeNow(r));
    return { [`used/${id}`]: true, state: { phase: 'answer', prompt: item.q, truth: item.a, alts: item.alts || [], deadline: deadline(r, 'answer') } };
  },

  board(r, s) {
    if (s.phase === 'answer') return `${boardTimer(s)}<p class="kicker">Write a believable FAKE answer</p>
      <h1 class="prompt">${blank(s.prompt)}</h1>${progress(playersOf(r), answersOf(r))}`;
    if (s.phase === 'vote') return `${boardTimer(s)}<p class="kicker">One of these is true. Find it!</p>
      <h2 class="prompt sm">${blank(s.prompt)}</h2>
      <div class="answers${list(s.options).length > 6 ? ' dense' : ''}">${list(s.options).map((o, i) => `<div class="answer"><span class="letter">${letter(i)}</span>${esc(o.text)}</div>`).join('')}</div>
      ${progress(online(r), votesOf(r))}`;
    if (s.phase === 'reveal') {
      const R = normResults(s.results);
      const lies = R.lies.map((l, i) => `
        <div class="result" style="--i:${i};--c:var(--accent2)">
          <div class="rtext">${esc(l.text)} <span class="tagpill lie">FAKE</span></div>
          <div class="rmeta"><span class="author">by ${names(r, l.authors)}</span>
            <span class="votes">${l.fooled.length ? `fooled ${names(r, l.fooled)}` : 'fooled nobody'}</span>
            ${l.pts ? `<span class="pts">+${l.pts} each</span>` : ''}</div>
        </div>`).join('');
      const t = R.truth;
      return `<h2 class="prompt sm">${blank(s.prompt)}</h2><div class="results${R.lies.length + 1 > 6 ? ' dense' : ''}">${lies}
        <div class="result win" style="--i:${R.lies.length};--c:var(--good)">
          <div class="rtext">${esc(t.text)} <span class="tagpill truth">THE TRUTH</span></div>
          <div class="rmeta"><span class="votes">${t.finders?.length ? `found by ${names(r, t.finders)}` : 'nobody found it!'}</span>
            ${t.finders?.length ? `<span class="pts">+${TRUTH_PTS * mult(s)} each</span>` : ''}</div>
        </div></div>`;
    }
    return '';
  },

  player(r, s) {
    const me = S.me;
    if (s.phase === 'answer') {
      const mine = answersOf(r)[me];
      if (mine && !S.ui.editing) return `${promptBox(s)}<div class="pmsg"><p class="muted">Fake locked in ${phoneTimer(s)}</p><div class="mine">${esc(mine)}</div><button class="btn ghost" data-act="g:edit">Change it</button></div>`;
      return `${promptBox(s)}${S.ui.err ? `<p class="error">${esc(S.ui.err)}</p>` : ''}
        <form data-act="g:answer" class="pform"><input name="text" maxlength="40" placeholder="Your fake answer" autocomplete="off" required value="${esc(S.ui.editing ? mine : '')}">
        <button class="btn big">Submit fake</button>${phoneTimer(s)}</form>
        <p class="muted small center">Make it sound real. If you accidentally type the true answer, we'll tell you.</p>`;
    }
    if (s.phase === 'vote') {
      const my = votesOf(r)[me];
      const opts = s.options || [];
      if (my !== undefined) return `${promptBox(s)}<div class="pmsg"><p class="muted">Locked in ${phoneTimer(s)}</p><div class="mine">${esc(opts[my]?.text)}</div></div>`;
      return `${promptBox(s)}<p class="muted center">Which one is TRUE? ${phoneTimer(s)}</p><div class="pvote">${opts.map((o, i) => list(o.authors).includes(me)
        ? `<button class="vbtn mine-opt" disabled><span class="letter">${letter(i)}</span>${esc(o.text)}<small>yours</small></button>`
        : `<button class="vbtn" data-act="g:vote" data-i="${i}"><span class="letter">${letter(i)}</span>${esc(o.text)}</button>`).join('')}</div>`;
    }
    if (s.phase === 'reveal') {
      const R = normResults(s.results);
      const got = R.pointsBy?.[me] || 0;
      const found = R.truth?.finders?.includes(me);
      const fooled = (R.lies || []).filter((l) => l.authors.includes(me)).reduce((n, l) => n + l.fooled.length, 0);
      return promptBox(s) + msg(`+${got}`, `${found ? 'You found the truth!' : 'You got fooled.'} Your fake fooled ${plural(fooled, 'person')}. The answer: <b>${esc(s.truth)}</b>`);
    }
    return '';
  },

  controls(r, s) {
    if (s.phase === 'answer') return `<button class="btn" data-act="g:toVote">Skip to voting →</button>`;
    if (s.phase === 'vote') return `<button class="btn" data-act="g:toReveal">Reveal now →</button>`;
    return '';
  },

  auto(r, s) {
    const ids = online(r).map((p) => p.id);
    if (s.phase === 'answer' && (allIn(ids, answersOf(r)) || expired(s))) return 'toVote';
    if (s.phase === 'vote' && (allIn(ids, votesOf(r)) || expired(s))) return 'toReveal';
    return null;
  },

  actions: {
    async answer(r, f) {
      const s = r.state, text = f.text.value.trim().slice(0, 40);
      if (!text || s.phase !== 'answer') return;
      if (isTruth(s, text)) { S.ui.err = "Whoa, that's actually the real answer! Write a fake one."; return; }
      S.ui.err = ''; S.ui.editing = false;
      await setPath(`answers/${rk(s.round)}/${S.me}`, text);
    },
    edit() { S.ui.editing = true; },
    async vote(r, d) {
      const s = r.state;
      const o = list(s.options)[+d.i];
      if (s.phase === 'vote' && o && !list(o.authors).includes(S.me)) await setPath(`votes/${rk(s.round)}/${S.me}`, +d.i);
    },
    async toVote(r) {
      const s = r.state, ans = answersOf(r);
      const groups = {};
      for (const [pid, text] of Object.entries(ans)) {
        if (!text || !r.players?.[pid]?.name || isTruth(s, text)) continue;
        const k = norm(text);
        (groups[k] ||= { text, authors: [] }).authors.push(pid);
      }
      const options = shuffle([...Object.values(groups), { text: s.truth, authors: [], truth: true }]);
      await update({ state: { ...s, phase: 'vote', options, deadline: deadline(r, 'vote') } });
    },
    async toReveal(r) {
      const s = r.state, votes = votesOf(r), m = mult(s);
      const opts = s.options || [];
      const pointsBy = {};
      const add = (pid, n) => { pointsBy[pid] = (pointsBy[pid] || 0) + n; };
      const voterOf = (i) => Object.keys(votes).filter((v) => votes[v] === i);
      const lies = [];
      let truth = { text: s.truth, finders: [] };
      opts.forEach((o, i) => {
        const vs = voterOf(i);
        if (o.truth) { truth.finders = vs; vs.forEach((v) => add(v, TRUTH_PTS * m)); }
        else { const pts = vs.length * FOOL_PTS * m; list(o.authors).forEach((a) => add(a, pts)); lies.push({ text: o.text, authors: list(o.authors), fooled: vs, pts }); }
      });
      lies.sort((a, b) => a.fooled.length - b.fooled.length);
      await update({ state: { ...s, phase: 'reveal', results: { lies, truth, pointsBy }, deadline: 0 }, ...scoreUpdates(r, pointsBy) });
    },
  },
};

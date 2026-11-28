import { S, esc, rand, plural, rk, answersOf, votesOf, playersOf, online, nameOf, colorOf, nameTag, names, mult, expired, allIn,
  update, setPath, deadline, boardTimer, phoneTimer, promptBox, progress, scoreUpdates, pickMode, modeNow, msg } from '../core.js';
import { ODD_PAIRS } from '../content/oddpairs.js';

const CATCH_PTS = 100, ESCAPE_PTS = 300;

export default {
  id: 'oddone',
  name: 'Odd One Out',
  type: 'Social deduction',
  how: "Everyone answers a question, but one player secretly got a different one. Argue it out on the call, then vote. +100 for catching them. If they get away with it, they get +300.",
  timers: [{ key: 'answer', label: 'Answer time', def: 60 }, { key: 'vote', label: 'Discussion time', def: 120 }],
  minPlayers: 3,
  roundOptions: [3, 5, 7, 10],
  defaultRounds: 5,

  startRound(r, n) {
    const { id, item } = pickMode(r, ODD_PAIRS, 'o', modeNow(r));
    const ps = online(r).length >= 3 ? online(r) : playersOf(r);
    const prev = r.state?.odd;
    const odd = rand(ps.length > 1 ? ps.filter((p) => p.id !== prev) : ps)?.id || null;
    return { [`used/${id}`]: true, state: { phase: 'answer', prompt: item[0], oddPrompt: item[1], odd, deadline: deadline(r, 'answer') } };
  },

  board(r, s) {
    const ans = answersOf(r);
    if (s.phase === 'answer') return `${boardTimer(s)}<p class="kicker">Answer the question on your phone</p>
      <h1 class="prompt">Everyone got the same question…<br><span class="accent">except one of you.</span></h1>${progress(playersOf(r), ans)}`;
    if (s.phase === 'vote') return `${boardTimer(s)}<p class="kicker">The real question was</p><h2 class="prompt sm">${esc(s.prompt)}</h2>
      <div class="answers${playersOf(r).filter((p) => ans[p.id]).length > 6 ? ' dense' : ''}">${playersOf(r).filter((p) => ans[p.id]).map((p) => `<div class="answer named" style="--c:${p.color}"><span class="who">${esc(p.name)}</span>${esc(ans[p.id])}</div>`).join('')}</div>
      <p class="muted">Talk it out, then vote on your phone. Who had a different question?</p>${progress(online(r), votesOf(r))}`;
    if (s.phase === 'reveal') {
      const R = s.results || {};
      return `<p class="kicker">The odd one out was…</p>
        <div class="bigname" style="--c:${colorOf(r, s.odd)}">${esc(nameOf(r, s.odd))}</div>
        <p class="verdict ${R.caught ? 'caught' : 'escaped'}">${R.caught ? 'Caught!' : `Got away with it! +${ESCAPE_PTS * mult(s)}`}</p>
        <div class="qcompare"><div><span class="muted">Everyone else got</span><b>${esc(s.prompt)}</b></div>
          <div><span class="muted">${esc(nameOf(r, s.odd))} got</span><b>${esc(s.oddPrompt)}</b></div></div>
        <div class="tally">${(R.tally || []).map((t) => `<span class="chip" style="--c:${colorOf(r, t.id)}">${esc(nameOf(r, t.id))} · ${plural(t.votes, 'vote')}</span>`).join('')}</div>
        ${R.right?.length ? `<p class="calledit">Spotted it: <b>${names(r, R.right)}</b></p>` : ''}`;
    }
    return '';
  },

  player(r, s) {
    const me = S.me;
    const myQ = me === s.odd ? s.oddPrompt : s.prompt;
    if (s.phase === 'answer') {
      const mine = answersOf(r)[me];
      if (mine && !S.ui.editing) return `${promptBox(s, myQ)}<div class="pmsg"><p class="muted">Locked in ${phoneTimer(s)}</p><div class="mine">${esc(mine)}</div><button class="btn ghost" data-act="g:edit">Change answer</button></div>`;
      return `${promptBox(s, myQ)}<form data-act="g:answer" class="pform"><input name="text" maxlength="40" placeholder="Short answer" autocomplete="off" required value="${esc(S.ui.editing ? mine : '')}">
        <button class="btn big">Submit</button>${phoneTimer(s)}</form><p class="muted small center">Keep it short. Answers show with your name.</p>`;
    }
    if (s.phase === 'vote') {
      const my = votesOf(r)[me];
      const odd = me === s.odd ? `<p class="secret">Psst… your question was different: “${esc(s.oddPrompt)}”. Blend in!</p>` : '';
      if (my) return `${odd}<div class="pmsg"><p class="muted">You voted for ${phoneTimer(s)}</p><div class="mine">${esc(nameOf(r, my))}</div></div>`;
      return `${odd}<p class="muted center">Who had a different question? ${phoneTimer(s)}</p>
        <div class="pvote">${playersOf(r).filter((p) => p.id !== me).map((p) => `<button class="vbtn" style="border-color:${p.color}" data-act="g:vote" data-id="${p.id}">${esc(p.name)}<small>${esc(answersOf(r)[p.id] || '—')}</small></button>`).join('')}</div>`;
    }
    if (s.phase === 'reveal') {
      const got = s.results?.pointsBy?.[me] || 0;
      if (me === s.odd) return msg(`+${got}`, s.results?.caught ? 'They caught you!' : 'You fooled them all!');
      return msg(`+${got}`, s.results?.right?.includes(me) ? 'Good eye!' : `It was ${esc(nameOf(r, s.odd))}.`);
    }
    return '';
  },

  controls(r, s) {
    if (s.phase === 'answer') return `<button class="btn" data-act="g:toVote">Show answers →</button>`;
    if (s.phase === 'vote') return `<span class="hint">Voting ends when everyone votes.</span><button class="btn" data-act="g:toReveal">Reveal now →</button>`;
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
      S.ui.editing = false;
      await setPath(`answers/${rk(s.round)}/${S.me}`, text);
    },
    edit() { S.ui.editing = true; },
    async vote(r, d) {
      const s = r.state;
      if (s.phase === 'vote' && d.id !== S.me) await setPath(`votes/${rk(s.round)}/${S.me}`, d.id);
    },
    async toVote(r) { await update({ state: { ...r.state, phase: 'vote', deadline: deadline(r, 'vote') } }); },
    async toReveal(r) {
      const s = r.state, votes = votesOf(r), m = mult(s);
      const counts = {};
      Object.values(votes).forEach((t) => (counts[t] = (counts[t] || 0) + 1));
      const tally = Object.entries(counts).map(([id, v]) => ({ id, votes: v })).sort((a, b) => b.votes - a.votes);
      const max = tally[0]?.votes || 0;
      const caught = max > 0 && (counts[s.odd] || 0) === max;
      const right = Object.keys(votes).filter((v) => votes[v] === s.odd);
      const pointsBy = {};
      right.forEach((v) => (pointsBy[v] = CATCH_PTS * m));
      if (!caught && s.odd) pointsBy[s.odd] = (pointsBy[s.odd] || 0) + ESCAPE_PTS * m;
      await update({ state: { ...s, phase: 'reveal', results: { tally, caught, right, pointsBy }, deadline: 0 }, ...scoreUpdates(r, pointsBy) });
    },
  },
};

import { S, esc, shuffle, letter, plural, rk, answersOf, votesOf, playersOf, online, nameOf, colorOf, mult, expired, allIn,
  update, setPath, deadline, boardTimer, phoneTimer, promptBox, progress, scoreUpdates, pickMode, modeNow, fillNames, settingsOf, msg } from '../core.js';
import { PROMPTS } from '../content/prompts.js';


function voters(r, s) {
  const order = s.order || [];
  return online(r).filter((p) => order.some((a) => a !== p.id)).map((p) => p.id);
}

export default {
  id: 'fill',
  name: 'Fill the Blank',
  type: 'Comedy writing',
  how: 'Everyone answers the same silly prompt. Then vote for the funniest one. 100 points per vote, +200 for a clean sweep.',
  timers: [{ key: 'answer', label: 'Answer time', def: 90 }, { key: 'vote', label: 'Vote time', def: 50 }],
  minPlayers: 3,
  roundOptions: [3, 5, 7, 10],
  defaultRounds: 5,
  customPrompts: true,

  startRound(r) {
    const custom = (settingsOf(r).custom || []);
    const usedC = custom.map((t, i) => ({ item: t, id: 'c' + i })).filter((x) => !(r.used || {})[x.id]);
    const pick = usedC.length && Math.random() < 0.5 ? usedC[Math.floor(Math.random() * usedC.length)] : pickMode(r, PROMPTS, 'p', modeNow(r));
    return { [`used/${pick.id}`]: true, state: { phase: 'answer', prompt: fillNames(pick.item, r), deadline: deadline(r, 'answer') } };
  },

  board(r, s) {
    const ans = answersOf(r);
    if (s.phase === 'answer') return `
      ${boardTimer(s)}<p class="kicker">Write your answer on your phone</p>
      <h1 class="prompt">${esc(s.prompt)}</h1>${progress(playersOf(r), ans)}`;
    if (s.phase === 'vote') {
      const v = voters(r, s);
      return `${boardTimer(s)}<p class="kicker">Vote for your favorite</p><h2 class="prompt sm">${esc(s.prompt)}</h2>
        <div class="answers${(s.order || []).length > 6 ? ' dense' : ''}">${(s.order || []).map((id, i) => `<div class="answer"><span class="letter">${letter(i)}</span>${esc(ans[id])}</div>`).join('')}</div>
        ${progress(playersOf(r).filter((p) => v.includes(p.id)), votesOf(r))}`;
    }
    if (s.phase === 'reveal') {
      const res = s.results || [];
      return `<h2 class="prompt sm">${esc(s.prompt)}</h2>${res.length ? '' : '<p class="muted big">Nobody answered this one!</p>'}
        <div class="results${res.length > 6 ? ' dense' : ''}">${res.map((x, i) => `
          <div class="result ${i === res.length - 1 && x.votes > 0 ? 'win' : ''}" style="--i:${i};--c:${colorOf(r, x.pid)}">
            <div class="rtext">${esc(x.text)}</div>
            <div class="rmeta"><span class="author">${esc(nameOf(r, x.pid))}</span><span class="votes">${plural(x.votes, 'vote')}</span>
              <span class="pts">+${x.points}</span>${x.sweep ? '<span class="sweep">Clean sweep!</span>' : ''}</div>
            ${x.voters?.length ? `<div class="voters">${x.voters.map((v) => esc(nameOf(r, v))).join(', ')}</div>` : ''}
          </div>`).join('')}</div>`;
    }
    return '';
  },

  player(r, s) {
    const me = S.me;
    if (s.phase === 'answer') {
      const mine = answersOf(r)[me];
      return mine && !S.ui.editing
        ? `${promptBox(s)}<div class="pmsg"><p class="muted">Locked in ${phoneTimer(s)}</p><div class="mine">${esc(mine)}</div><button class="btn ghost" data-act="g:edit">Change answer</button></div>`
        : `${promptBox(s)}<form data-act="g:answer" class="pform"><textarea name="text" maxlength="80" rows="3" placeholder="Be funny…" required>${esc(S.ui.editing ? mine : '')}</textarea>
           <button class="btn big">Submit</button>${phoneTimer(s)}</form>`;
    }
    if (s.phase === 'vote') {
      const ans = answersOf(r), order = s.order || [], my = votesOf(r)[me];
      if (!order.some((id) => id !== me)) return promptBox(s) + msg('', 'Sit tight, nothing for you to vote on.');
      if (my) return `${promptBox(s)}<div class="pmsg"><p class="muted">Vote locked in ${phoneTimer(s)}</p><div class="mine">${esc(ans[my])}</div></div>`;
      return `${promptBox(s)}<p class="muted center">Pick your favorite ${phoneTimer(s)}</p><div class="pvote">${order.map((id, i) => id === me
        ? `<button class="vbtn mine-opt" disabled><span class="letter">${letter(i)}</span>${esc(ans[id])}<small>yours</small></button>`
        : `<button class="vbtn" data-act="g:vote" data-id="${id}"><span class="letter">${letter(i)}</span>${esc(ans[id])}</button>`).join('')}</div>`;
    }
    if (s.phase === 'reveal') {
      const x = (s.results || []).find((y) => y.pid === me);
      return promptBox(s) + (x ? msg(`+${x.points}`, `${plural(x.votes, 'vote')} for your answer${x.sweep ? ', clean sweep!' : '.'}`) : msg('', 'Watch the board!'));
    }
    return '';
  },

  controls(r, s) {
    if (s.phase === 'answer') return `<span class="hint">Moves on when everyone answers.</span><button class="btn" data-act="g:toVote">Skip to voting →</button>`;
    if (s.phase === 'vote') return `<span class="hint">Reveals when everyone votes.</span><button class="btn" data-act="g:toReveal">Reveal now →</button>`;
    return '';
  },

  auto(r, s) {
    const ids = online(r).map((p) => p.id);
    if (s.phase === 'answer' && (allIn(ids, answersOf(r)) || expired(s))) return 'toVote';
    if (s.phase === 'vote' && (voters(r, s).every((v) => votesOf(r)[v]) || expired(s))) return 'toReveal';
    return null;
  },

  actions: {
    async answer(r, f) {
      const s = r.state, text = f.text.value.trim().slice(0, 80);
      if (!text || s.phase !== 'answer') return;
      S.ui.editing = false;
      await setPath(`answers/${rk(s.round)}/${S.me}`, text);
    },
    edit() { S.ui.editing = true; },
    async vote(r, d) {
      const s = r.state;
      if (s.phase === 'vote' && d.id !== S.me) await setPath(`votes/${rk(s.round)}/${S.me}`, d.id);
    },
    async toVote(r) {
      const s = r.state, ans = answersOf(r);
      const order = shuffle(Object.keys(ans).filter((id) => ans[id] && r.players?.[id]?.name));
      const next = { ...s, phase: 'vote', order, deadline: deadline(r, 'vote') };
      if (!order.length || !voters(r, next).length) return this.toReveal({ ...r, state: next });
      await update({ state: next });
    },
    async toReveal(r) {
      const s = r.state, ans = answersOf(r), votes = votesOf(r);
      const total = Object.values(votes).length;
      const results = (s.order || []).map((pid) => {
        const vs = Object.keys(votes).filter((v) => votes[v] === pid);
        const others = total - (votes[pid] ? 1 : 0);
        const sweep = vs.length >= 2 && vs.length === others;
        return { pid, text: ans[pid], votes: vs.length, voters: vs, sweep, points: (vs.length * 100 + (sweep ? 200 : 0)) * mult(s) };
      }).sort((a, b) => a.votes - b.votes);
      const pts = Object.fromEntries(results.map((x) => [x.pid, x.points]));
      await update({ state: { ...s, phase: 'reveal', results, deadline: 0 }, ...scoreUpdates(r, pts) });
    },
  },
};

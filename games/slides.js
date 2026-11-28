import { S, esc, shuffle, rand, rk, votesOf, playersOf, online, nameOf, colorOf, mult, expired, allIn,
  update, setPath, deadline, boardTimer, phoneTimer, progress, scoreUpdates, pickMode, modeNow, poolFor, fillNames, msg } from '../core.js';
import { TALKS, PICS, CAPTIONS, CHARTS, CHART_LABELS, QUOTES, QUOTE_BY, BULLET_TITLES, BULLETS, STATS } from '../content/slides.js';

const SLIDES = 5;

function makeDeck(r, presenter, mode) {
  const P = (bank) => poolFor(bank, mode);
  const [PICS_, CAPTIONS_, CHARTS_, LABELS_, QUOTES_, BY_, BTITLES_, BULLETS_, STATS_] = [PICS, CAPTIONS, CHARTS, CHART_LABELS, QUOTES, QUOTE_BY, BULLET_TITLES, BULLETS, STATS].map(P);
  const kinds = shuffle(['picture', 'chart', 'quote', 'bullets', 'stat', 'picture']).slice(0, SLIDES - 1);
  const others = playersOf(r).filter((p) => p.id !== presenter).map((p) => p.name);
  const deck = kinds.map((k) => {
    if (k === 'picture') return { k, pic: rand(PICS_), cap: rand(CAPTIONS_) };
    if (k === 'chart') return { k, title: rand(CHARTS_), bars: shuffle(LABELS_).slice(0, 4).map((l) => ({ l, v: 1 + Math.floor(Math.random() * 10) })) };
    if (k === 'quote') return { k, text: rand(QUOTES_), by: rand([...others, ...BY_]) };
    if (k === 'bullets') return { k, title: rand(BTITLES_), items: shuffle(BULLETS_).slice(0, 3) };
    const st = rand(STATS_);
    return { k, num: st[0], label: st[1] };
  });
  deck.push({ k: 'end' });
  return deck;
}

function slideHTML(sl, s, r) {
  if (!sl) return `<div class="slide title"><p class="kicker">${esc(nameOf(r, s.presenter))} presents</p><h1>${esc(s.title)}</h1></div>`;
  if (sl.k === 'picture') return `<div class="slide"><div class="pic">${esc(sl.pic)}</div><p class="cap">${esc(sl.cap)}</p></div>`;
  if (sl.k === 'chart') {
    const max = Math.max(...sl.bars.map((b) => b.v));
    return `<div class="slide"><h2>${esc(sl.title)}</h2><div class="chart">${sl.bars.map((b) =>
      `<div class="col"><div class="barv" style="height:${(b.v / max) * 100}%"></div><span>${esc(b.l)}</span></div>`).join('')}</div></div>`;
  }
  if (sl.k === 'quote') return `<div class="slide quote"><blockquote>“${esc(sl.text)}”</blockquote><p class="cap">— ${esc(sl.by)}</p></div>`;
  if (sl.k === 'bullets') return `<div class="slide"><h2>${esc(sl.title)}</h2><ul>${sl.items.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div>`;
  if (sl.k === 'stat') return `<div class="slide"><div class="stat">${esc(sl.num)}</div><p class="cap">${esc(sl.label)}</p></div>`;
  return `<div class="slide title"><h1>Any questions?</h1><p class="cap">Thank you, ${esc(nameOf(r, s.presenter))}!</p></div>`;
}

export default {
  id: 'slides',
  name: 'Slide Ambush',
  type: 'Improv',
  how: "Give a talk on a silly topic while someone else clicks through slides you've never seen. Everyone rates the talk 1 to 5 stars. Average rating × 100 = points.",
  timers: [{ key: 'rate', label: 'Rating time', def: 30 }],
  minPlayers: 3,
  roundsFromPlayers: true,
  roundWord: 'Talk',

  startRound(r, n) {
    const ps = playersOf(r);
    const presenter = ps[(n - 1) % ps.length]?.id;
    const others = online(r).filter((p) => p.id !== presenter);
    const controller = (others.length ? rand(others) : ps.find((p) => p.id !== presenter))?.id || presenter;
    const { id, item } = pickMode(r, TALKS, 's', modeNow(r));
    return { [`used/${id}`]: true, state: { phase: 'present', presenter, controller, title: fillNames(item, r, presenter), slides: makeDeck(r, presenter, modeNow(r)), slide: -1, deadline: 0 } };
  },

  board(r, s) {
    if (s.phase === 'present') {
      const sl = s.slide >= 0 ? s.slides[s.slide] : null;
      return `<div class="deck" style="--c:${colorOf(r, s.presenter)}">${slideHTML(sl, s, r)}</div>
        <p class="muted">${s.slide < 0 ? `${esc(nameOf(r, s.controller))} is clicking the slides. Take it away, ${esc(nameOf(r, s.presenter))}!` : `Slide ${s.slide + 1} of ${s.slides.length}`}</p>`;
    }
    if (s.phase === 'rate') {
      const aud = online(r).filter((p) => p.id !== s.presenter);
      return `${boardTimer(s)}<p class="kicker">Rate the talk on your phone</p><h1 class="prompt">${esc(nameOf(r, s.presenter))}: “${esc(s.title)}”</h1>${progress(aud, votesOf(r))}`;
    }
    if (s.phase === 'reveal') {
      const R = s.results || {};
      return `<p class="kicker">${esc(nameOf(r, s.presenter))}’s rating</p>
        <div class="stars big">${'★'.repeat(Math.round(R.avg || 0))}${'☆'.repeat(5 - Math.round(R.avg || 0))}</div>
        <div class="bigname" style="--c:${colorOf(r, s.presenter)}">${(R.avg || 0).toFixed(1)} <span class="muted">/ 5</span></div>
        <p class="pts big">+${R.points || 0} points</p>`;
    }
    return '';
  },

  player(r, s) {
    const me = S.me;
    if (s.phase === 'present') {
      const last = s.slide >= s.slides.length - 1;
      const ctrl = me === s.controller
        ? `<div class="pmsg"><h2>You're the clicker</h2><p>Advance whenever you like. Ambush them a little.</p>
           <button class="btn big" data-act="g:nextSlide">${s.slide < 0 ? 'Show first slide ▶' : last ? 'End the talk ■' : 'Next slide ▶'}</button>
           <p class="muted small">${s.slide < 0 ? 'Title card showing' : `Slide ${s.slide + 1} of ${s.slides.length}`}</p></div>` : '';
      if (me === s.presenter) return `<div class="pmsg"><h2>You're presenting!</h2><p class="talk">“${esc(s.title)}”</p>
        <p>Look at the board and run with whatever shows up. ${esc(nameOf(r, s.controller))} controls your slides.</p></div>${ctrl}`;
      return ctrl || msg('Watch the talk', `${esc(nameOf(r, s.presenter))} is presenting “${esc(s.title)}”. You'll rate it at the end.`);
    }
    if (s.phase === 'rate') {
      if (me === s.presenter) return msg('Nice work!', 'The family is rating your talk…');
      const my = votesOf(r)[me];
      if (my) return msg('Thanks!', `You gave ${'★'.repeat(my)} ${phoneTimer(s)}`);
      return `<div class="pmsg"><h2>Rate the talk</h2><p>${esc(nameOf(r, s.presenter))}: “${esc(s.title)}” ${phoneTimer(s)}</p></div>
        <div class="starbtns">${[1, 2, 3, 4, 5].map((n) => `<button class="vbtn star" data-act="g:rate" data-n="${n}">${'★'.repeat(n)}</button>`).join('')}</div>`;
    }
    if (s.phase === 'reveal') {
      const R = s.results || {};
      return me === s.presenter ? msg(`+${R.points || 0}`, `Average rating ${(R.avg || 0).toFixed(1)} / 5`) : msg(`${(R.avg || 0).toFixed(1)} ★`, `${esc(nameOf(r, s.presenter))} earned ${R.points || 0} points.`);
    }
    return '';
  },

  controls(r, s) {
    if (s.phase === 'present') return `<span class="hint">${esc(nameOf(r, s.controller))} has the clicker. You can advance too.</span><button class="btn" data-act="g:nextSlide">Next slide ▶</button><button class="btn" data-act="g:toRate">End talk →</button>`;
    if (s.phase === 'rate') return `<button class="btn" data-act="g:toReveal">Reveal now →</button>`;
    return '';
  },

  auto(r, s) {
    if (s.phase === 'rate') {
      const aud = online(r).filter((p) => p.id !== s.presenter).map((p) => p.id);
      if (allIn(aud, votesOf(r)) || !aud.length || expired(s)) return 'toReveal';
    }
    return null;
  },

  actions: {
    async nextSlide(r) {
      const s = r.state;
      if (s.phase !== 'present') return;
      if (s.slide >= s.slides.length - 1) return this.toRate(r);
      await setPath('state/slide', s.slide + 1);
    },
    async toRate(r) { if (r.state.phase === 'present') await update({ state: { ...r.state, phase: 'rate', deadline: deadline(r, 'rate') } }); },
    async rate(r, d) {
      const s = r.state;
      if (s.phase === 'rate' && S.me !== s.presenter) await setPath(`votes/${rk(s.round)}/${S.me}`, +d.n);
    },
    async toReveal(r) {
      const s = r.state;
      const vals = Object.entries(votesOf(r)).filter(([pid]) => pid !== s.presenter).map(([, v]) => +v);
      const avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
      const points = Math.round(avg * 100) * mult(s);
      await update({ state: { ...s, phase: 'reveal', results: { avg, points }, deadline: 0 }, ...scoreUpdates(r, { [s.presenter]: points }) });
    },
  },
};

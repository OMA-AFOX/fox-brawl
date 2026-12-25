// The screens, and the clock that runs a match.
import { makeBrain } from './brain.js';
import * as F from './fight.js';
import { HELP, listen, padStart, read, setTouch } from './input.js';
import { TINT, makeShow } from './play.js';
import { drawArena } from './arena.js';
import { cast, damage, makeScene } from './scene.js';
import { duck, follow, isQuiet, load, music, mute, pauseAll, sound, wake } from './sound.js';
import { FOOT, ORDER, outfit } from './sprites.js';
import { STAGES } from './stages.js';
import { frame } from './window.js';

const PEOPLE = {
  glider: { name: 'The Tailwind fox', short: 'Tailwind fox', line: 'Tiny, quick and light. Lots of small hits, then chase them out over the edge and hold jump to glide home.', home: 'island' },
  knight: { name: 'The Foxglove fox', short: 'Foxglove fox', line: 'Keep your distance: the tip of the sword hits far harder than the rest of it. Her tail is dipped in fire, then water, then static.', home: 'valley' },
  badger: { name: 'Mortimer', short: 'Mortimer', line: 'Slow, huge, and he brought his own mallet. He swings straight through a hit when he flashes, but he’s poor at getting back.', home: 'theatre' },
  singer: { name: 'Juno', short: 'Juno', line: 'Fill the stage with notes and speakers. The ring at her feet turns gold on the beat, and that’s when she hits hardest.', home: 'rooftops' },
  crow: { name: 'The Crow King', short: 'Crow King', line: 'Five jumps, and nothing special until he uses Finders Keepers. That steals your special move, and he’s better at it than you.', home: 'roost' },
};
const KINDS = { you: 'You', two: 'Player 2', easy: 'Easy', normal: 'Normal', hard: 'Hard', bag: 'Punchbag', off: 'Nobody' };
const $ = (id) => document.getElementById(id), root = document.body, canvas = $('stage');
const el = (tag, props = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(props)) k === 'class' ? (e.className = v) : k.includes('-') || k === 'role' ? e.setAttribute(k, v) : (e[k] = v); e.append(...kids); return e; };
const calm = matchMedia('(prefers-reduced-motion: reduce)'), thumbs = matchMedia('(pointer: coarse)');
const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(`fox-brawl-${k}`)); localStorage.setItem(`fox-brawl-${k}`, JSON.stringify(v)); } catch { return null; } };
const title = makeScene(canvas), show = makeShow(canvas, { onEvent }); let screen = 'title', px = 3, met = null, game = null;

// ---- Windows and sizes. Everything is drawn in whole art pixels, so it stays sharp
function dress(box) { const r = box.getBoundingClientRect(); if (!r.width) return; const w = Math.round(r.width / px), h = Math.round(r.height / px), key = `${w}x${h}x${px}`; if (box.dataset.key === key) return; box.dataset.key = key; box.style.backgroundImage = `url(${frame(w, h, 'Blue').toDataURL()})`; }
const watch = new ResizeObserver((all) => all.forEach((e) => dress(e.target))); ['title', 'select', 'note'].forEach((id) => watch.observe($(id)));
const STILL = 3.55;
function fit() {
  const dpr = devicePixelRatio || 1, W = innerWidth * dpr, H = innerHeight * dpr, tall = innerHeight >= innerWidth; let s;
  if (screen === 'title' || screen === 'select') {
    s = Math.max(1, Math.floor(Math.min(W / (tall ? 194 : 380), H / (tall ? 345 : 268)))); px = s / dpr;
    const w = Math.ceil(W / s), h = Math.ceil(H / s); title.size(w, h, Math.round((tall ? 0.36 : 0.42) * h) + (tall ? 10 : 0)); canvas.style.width = `${w * px}px`; canvas.style.height = `${h * px}px`;
    root.style.setProperty('--logo', tall ? `${Math.round(h * 0.09) * px}px` : `${5 * px}px`);
  } else { s = Math.max(1, Math.floor(Math.min(W / (tall ? 290 : 400), H / (tall ? 420 : 226)))); px = s / dpr; const w = Math.ceil(W / s), h = Math.ceil(H / s); show.size(w, h, tall ? 0.5 : 0.7); canvas.style.width = `${w * px}px`; canvas.style.height = `${h * px}px`; }
  root.style.setProperty('--px', `${px}px`); root.style.setProperty('--text', `${Math.max(16, Math.min(34, px * 9))}px`);
  const img = document.querySelector('h1 img'), size = () => { img.style.width = `${img.naturalWidth * px}px`; }; img.complete && img.naturalWidth ? size() : 0; img.onload = size;
  ['title', 'select', 'note'].forEach((id) => dress($(id)));
  if (screen === 'title' || screen === 'select') paintTitle(STILL); else show.draw();
}
addEventListener('resize', fit);
function go(to) { screen = to; root.dataset.screen = to; $('note').hidden = true; $('note').replaceChildren(); $('shout').textContent = ''; fit(); }

// ---- Pictures of fighters
const portrait = (id, coat = 0) => { const c = document.createElement('canvas'); c.width = 40; c.height = 37; c.getContext('2d').drawImage(outfit(id, coat).front, 17 - FOOT[0], 35 - FOOT[1]); return c; };
const HEAD = { glider: 20, knight: 30, badger: 28, singer: 31, crow: 32 }, face = (id, coat) => { const c = document.createElement('canvas'); c.width = 18; c.height = 16; c.getContext('2d').drawImage(outfit(id, coat).front, 9 - FOOT[0], HEAD[id] - FOOT[1]); return c; };

// ---- The title
const numbers = {};
const picks = ORDER.map((id) => { const n = (numbers[id] = el('span', { 'aria-hidden': 'true' })), b = el('button', { type: 'button', class: 'pick', 'aria-label': PEOPLE[id].name, 'aria-pressed': 'false', onclick: () => { wake(); sound('move'); meet(met === id ? null : id); } }, portrait(id), n); $('picks').append(b); return b; });
arrows($('picks'), () => picks);
function meet(id) {
  met = id; picks.forEach((b, i) => b.setAttribute('aria-pressed', String(ORDER[i] === id)));
  $('name').textContent = id ? PEOPLE[id].name : ''; $('line').textContent = id ? PEOPLE[id].line : 'Five fighters from five worlds, and one small stage to knock each other off.';
  if (calm.matches) paintTitle(STILL);
}
$('ways').append(
  el('button', { type: 'button', class: 'way', textContent: 'Fight', onclick: () => { wake(); sound('pick'); openSelect('fight'); } }),
  el('button', { type: 'button', class: 'way', textContent: 'The Gauntlet', onclick: () => { wake(); sound('pick'); openSelect('gauntlet'); } }),
  el('button', { type: 'button', class: 'way', textContent: 'How to play', onclick: () => { wake(); sound('pick'); openHelp(); } }));
arrows($('ways'), () => [...$('ways').children]);
function arrows(box, list) { box.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const all = list(), i = all.indexOf(document.activeElement); if (i < 0) return; e.preventDefault(); all[(i + d + all.length) % all.length].focus(); }); }
const paintTitle = (t) => { title.draw(calm.matches ? STILL : t, screen === 'title' ? met : null); if (screen === 'title') Object.entries(damage(calm.matches ? STILL : t)).forEach(([id, n]) => { const s = `${n}%`; if (numbers[id].textContent !== s) { numbers[id].textContent = s; numbers[id].style.color = heat(n); } }); };
const heat = (n) => (n < 30 ? '#fffaf0' : n < 60 ? '#ffe9a0' : n < 90 ? '#ffc53d' : n < 130 ? '#ff8a4a' : '#ff5a5a');

// ---- Choosing a match
const setup = Object.assign({ slots: [['you', 'glider'], ['normal', 'badger'], ['off', 'knight'], ['off', 'crow']], stage: 'island', tricks: true, lives: 3, runner: 'glider' }, store('setup') ?? {}); let mode = 'fight';
const thumbsOf = {};
function snapshot(stage) { // a small picture of a stage
  if (thumbsOf[stage]) return thumbsOf[stage]; const c = document.createElement('canvas'); c.width = 300; c.height = 170; const m = F.newMatch({ stage }); for (let i = 0; i < 330; i++) F.step(m, [0, 0]); const cam = { x: 0, y: 30 };
  drawArena(c.getContext('2d'), { w: 300, h: 170, t: 4, cam, x: (x, d = 1) => Math.round(150 + x - cam.x * d), y: (y, d = 1) => Math.round(110 - y + cam.y * d) }, m); return (thumbsOf[stage] = c.toDataURL());
}
/** Which coat each slot wears, so that two of the same fighter don't match */
const coatsFor = (ids) => ids.map((id, i) => ids.slice(0, i).filter((o) => o === id).length);
function cycle(list, now, d) { return list[(list.indexOf(now) + d + list.length) % list.length]; }
function openSelect(which) { mode = which; go('select'); drawSelect(); $('select').querySelector('.go').focus({ preventScroll: true }); $('select').scrollTop = 0; music('theme'); }
function drawSelect(keep) {
  const save = () => store('setup', setup), redo = (key) => { save(); sound('move'); drawSelect(key); }, k = (key, props) => ({ type: 'button', 'data-key': key, ...props }), box = $('select');
  const back = el('button', k('back', { class: 'quiet', textContent: '← Back', onclick: () => { sound('back'); go('title'); meet(met); $('ways').children[0].focus(); } }));
  if (mode === 'gauntlet') {
    const best = store('gauntlet') ?? {}, id = setup.runner;
    box.replaceChildren(el('header', {}, back, el('h2', { textContent: 'The Gauntlet' })), el('p', { textContent: 'Everyone else, one after another, each on their own ground. Then the Crow King, who has brought spare lives.' }),
      el('div', { class: 'runners', role: 'group', 'aria-label': 'Your fighter' }, ...ORDER.map((o) => el('button', k(o, { class: 'pick', 'aria-label': PEOPLE[o].name, 'aria-pressed': String(o === id), onclick: () => { setup.runner = o; redo(o); } }), portrait(o), best[o] ? el('span', { class: 'medal', textContent: '★' }) : ''))),
      el('div', {}, el('b', { textContent: PEOPLE[id].name }), el('p', { textContent: PEOPLE[id].line }), el('p', { class: 'dim', textContent: best[id] ? `Beaten in ${clock(best[id])}` : 'Not beaten yet' })),
      el('footer', {}, el('button', k('go', { class: 'go', textContent: 'Start', onclick: () => startGauntlet(id) }))));
  } else {
    const ids = setup.slots.map((s) => s[1]), playing = setup.slots.filter((s) => s[0] !== 'off'), coats = coatsFor(ids);
    const cards = setup.slots.map(([kind, id], i) => { const off = kind === 'off', name = `Fighter ${i + 1}`; return el('div', { class: `slot${off ? ' off' : ''}`, role: 'group', 'aria-label': name },
      el('div', { class: 'who' }, off ? '' : el('button', k(`l${i}`, { class: 'turn', 'aria-label': `${name}: previous`, textContent: '◂', onclick: () => { setup.slots[i][1] = cycle(ORDER, id, -1); redo(`l${i}`); } })), off ? el('div', { class: 'gap' }) : portrait(id, coats[i]), off ? '' : el('button', k(`r${i}`, { class: 'turn', 'aria-label': `${name}: next`, textContent: '▸', onclick: () => { setup.slots[i][1] = cycle(ORDER, id, 1); redo(`r${i}`); } }))),
      el('b', { textContent: off ? '–' : PEOPLE[id].short }),
      el('button', k(`k${i}`, { class: 'kind', 'aria-label': `${name} is played by: ${KINDS[kind]}. Change`, textContent: i && !['two', 'off', 'bag'].includes(kind) ? `Computer: ${KINDS[kind]}` : KINDS[kind], onclick: () => { const all = i === 0 ? ['you', 'easy', 'normal', 'hard'] : i === 1 ? ['easy', 'normal', 'hard', 'two', 'bag'] : ['off', 'easy', 'normal', 'hard']; setup.slots[i][0] = cycle(all, all.includes(kind) ? kind : all[0], 1); redo(`k${i}`); } }))); });
    box.replaceChildren(el('header', {}, back, el('h2', { textContent: 'Fight' })), el('div', { class: 'slots' }, ...cards),
      el('div', { class: 'stages', role: 'group', 'aria-label': 'Stage' }, ...Object.entries(STAGES).map(([id, s]) => el('button', k(id, { class: 'place', 'aria-label': s.name, 'aria-pressed': String(setup.stage === id), onclick: () => { setup.stage = id; redo(id); } }), el('img', { src: snapshot(id), alt: '' })))),
      el('p', { class: 'about' }, el('b', { textContent: STAGES[setup.stage].name }), ` ${setup.tricks ? STAGES[setup.stage].trick : 'Nothing up its sleeve.'}`),
      el('footer', {}, el('button', k('tricks', { class: 'opt', textContent: `Stage tricks: ${setup.tricks ? 'on' : 'off'}`, onclick: () => { setup.tricks = !setup.tricks; redo('tricks'); } })), el('button', k('lives', { class: 'opt', textContent: `Lives: ${setup.lives}`, onclick: () => { setup.lives = (setup.lives % 5) + 1; redo('lives'); } })),
        el('button', k('go', { class: 'go', textContent: 'Fight!', onclick: () => { const slots = playing.map(([kind, id]) => ({ kind, id })); startMatch({ slots, stage: setup.stage, tricks: setup.tricks, lives: setup.lives }); } }))));
  }
  if (keep) box.querySelector(`[data-key="${keep}"]`)?.focus({ preventScroll: true }); dress(box);
}
// Arrow keys go to the nearest button that way
$('select').addEventListener('keydown', (e) => {
  if (e.key === 'Escape') return $('select').querySelector('[data-key=back]').click(); const v = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!v) return; const at = document.activeElement.getBoundingClientRect(), mid = (r) => [r.x + r.width / 2, r.y + r.height / 2], [x, y] = mid(at); let best = null, near = 1e9;
  for (const b of $('select').querySelectorAll('button')) { if (b === document.activeElement) continue; const [bx, by] = mid(b.getBoundingClientRect()), along = (bx - x) * v[0] + (by - y) * v[1], across = Math.abs((bx - x) * v[1]) + Math.abs((by - y) * v[0]); if (along < 6) continue; const d = along + across * 2.2; if (d < near) { near = d; best = b; } } if (best) { e.preventDefault(); best.focus(); }
});

// ---- A match
function startMatch({ slots, stage, tricks = true, lives = 3, extra, run }) {
  wake(); sound('pick'); const who = slots.map((s) => s.id), people = slots.some((s) => s.kind === 'two') ? 2 : 1, practice = slots.some((s) => s.kind === 'bag') && slots.length === 2;
  const m = F.newMatch({ who, lives, stage, tricks, practice, seed: (Math.random() * 1e9) | 0 }); extra?.(m); const coats = coatsFor(who);
  const hands = slots.map((s) => (s.kind === 'you' ? () => read(0) : s.kind === 'two' ? () => read(1) : s.kind === 'bag' ? () => 0 : makeBrain(s.kind)));
  game = { m, slots, coats, hands, again: { slots, stage, tricks, lives, extra, run }, run, count: 150, paused: false, ended: 0, bank: 0, last: 0, stats: slots.map(() => ({ best: 0 })), practice };
  show.begin(m, coats); music(null); load(stage); listen(true, people); buildHud(); go('fight'); document.activeElement?.blur?.(); if (people === 1) $('touch').hidden = !thumbs.matches; else $('touch').hidden = true;
  if (practice) shoutFor('Practice', 60);
}
function buildHud() { $('hud').replaceChildren(...game.m.fighters.map((f, i) => { const n = el('strong', {}), lives = el('span', { class: 'lives' }), kind = game.slots[i].kind; const card = el('div', { class: 'card' }, portrait(f.id, game.coats[i]), el('div', {}, n, el('small', { textContent: kind === 'you' ? 'You' : kind === 'two' ? 'Player 2' : PEOPLE[f.id].short }), lives)); card.style.setProperty('--tint', TINT[f.id][2]); return card; })); game.hud = [...$('hud').children].map((c) => ({ card: c, n: c.querySelector('strong'), lives: c.querySelector('.lives'), was: -1, had: -1 })); }
function paintHud() {
  game.m.fighters.forEach((f, i) => { const h = game.hud[i], n = Math.floor(f.damage); if (n !== h.was) { h.n.textContent = `${n}%`; h.n.style.color = heat(n); if (n > h.was && h.was >= 0) { h.n.classList.remove('hit'); void h.n.offsetWidth; h.n.classList.add('hit'); } h.was = n; }
    if (f.lives !== h.had) { h.had = f.lives; h.lives.replaceChildren(...(game.practice ? [] : Array.from({ length: Math.min(6, f.lives) }, () => face(f.id, game.coats[i])))); h.card.classList.toggle('gone', f.lives <= 0); } });
}
let shoutTimer; function shoutFor(text, frames = 60) { $('shout').textContent = text; $('shout').classList.remove('pop'); void $('shout').offsetWidth; $('shout').classList.add('pop'); clearTimeout(shoutTimer); shoutTimer = setTimeout(() => { $('shout').textContent = ''; }, frames * 17); }
function onEvent(e, m) { if (!game || game.m !== m) return; if (e.type === 'hit' && e.by !== null) game.stats[e.by].best = Math.max(game.stats[e.by].best, e.combo); if (e.type === 'steal') { /* the coin over his head says it */ } }
const STEP = 1000 / 60;
function runMatch(now) {
  const gm = game; if (!gm || gm.paused) return; gm.bank += Math.min(100, now - (gm.last || now)); gm.last = now; let steps = 0;
  while (gm.bank >= STEP && steps < 5) {
    gm.bank -= STEP; steps++;
    if (gm.count) { gm.count--; if (gm.count % 40 === 30 && gm.count > 30) { shoutFor(String(Math.ceil((gm.count - 30) / 40)), 34); sound('count'); } if (gm.count === 0) { shoutFor(gm.practice ? 'Go on, then' : 'Brawl!', 46); sound('go'); follow(gm.m.stage, 0); } continue; }
    if (padStart()) { if (!gm.held) { gm.held = true; pause(); return; } } else gm.held = false;
    const was = gm.m.over; show.tick(gm.hands.map((h, i) => h(gm.m, i))); if (gm.m.over && !was) { shoutFor('Game!', 110); listen(false); } if (gm.m.over && ++gm.ended === 170) { finish(); return; }
  }
  if (gm.bank > STEP * 5) gm.bank = 0; if (!gm.count && !gm.m.over && gm.m.t % 30 === 0) follow(gm.m.stage, gm.m.t / 60); paintHud(); show.draw();
}
function pause() {
  if (!game || game.paused || game.count || game.m.over) return; game.paused = true; pauseAll(true); listen(false); const note = $('note'), two = game.slots.some((s) => s.kind === 'two');
  note.replaceChildren(el('h2', { textContent: 'Paused' }), controls(two), el('footer', {}, el('button', { type: 'button', class: 'opt', textContent: 'Leave', onclick: leave }), el('button', { type: 'button', class: 'opt', textContent: 'Start again', onclick: () => { pauseAll(false); startMatch(game.again); } }), el('button', { type: 'button', class: 'go', textContent: 'Carry on', onclick: resume })));
  note.hidden = false; dress(note); note.querySelector('.go').focus();
}
function resume() { if (!game?.paused) return; game.paused = false; game.last = 0; pauseAll(false); $('note').hidden = true; listen(true, game.slots.some((s) => s.kind === 'two') ? 2 : 1); document.activeElement?.blur?.(); }
function leave() { pauseAll(false); const run = game?.run; game = null; listen(false); sound('back'); openSelect(run ? 'gauntlet' : 'fight'); }
$('pause').onclick = pause; addEventListener('keydown', (e) => { if (e.key === 'Escape' && screen === 'fight') { e.preventDefault(); if (game?.paused) resume(); else pause(); } }); document.addEventListener('visibilitychange', () => { if (document.hidden && screen === 'fight') pause(); });
$('note').addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], all = [...$('note').querySelectorAll('button')], i = all.indexOf(document.activeElement); if (d && i >= 0) { e.preventDefault(); all[(i + d + all.length) % all.length].focus(); } });

function finish() {
  const gm = game, m = gm.m, won = gm.slots[m.over.winner].kind, note = $('note'), win = m.fighters[m.over.winner], people = gm.slots.filter((s) => s.kind === 'you' || s.kind === 'two').length; music(null); if (gm.run) return nextRound(won === 'you');
  if (won === 'you' || won === 'two' || !people) music('win'); const name = won === 'you' && people === 1 ? 'You win' : won === 'two' ? 'Player 2 wins' : people === 2 && won === 'you' ? 'Player 1 wins' : `${PEOPLE[win.id].name} wins`;
  note.replaceChildren(el('div', { class: 'winner' }, portrait(win.id, gm.coats[win.i]), el('div', {}, el('h2', { textContent: name }), el('p', { class: 'dim', textContent: `In ${clock(m.over.at / 60)}` }))),
    el('table', {}, el('tr', {}, ...['', 'Knockouts', 'Falls', 'Damage', 'Best run of hits'].map((t) => el('th', { textContent: t }))), ...m.places.map((i) => { const f = m.fighters[i]; return el('tr', {}, el('td', { textContent: gm.slots[i].kind === 'you' ? 'You' : gm.slots[i].kind === 'two' ? 'Player 2' : PEOPLE[f.id].short }), ...[f.outs, f.falls, `${Math.round(f.dealt)}%`, gm.stats[i].best].map((v) => el('td', { textContent: v }))); })),
    el('footer', {}, el('button', { type: 'button', class: 'opt', textContent: 'Change', onclick: leave }), el('button', { type: 'button', class: 'go', textContent: 'Again', onclick: () => startMatch(gm.again) })));
  note.hidden = false; dress(note); note.querySelector('.go').focus();
}
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

// ---- The Gauntlet: the other four, then the Crow King with more lives than is reasonable
function startGauntlet(id) {
  const rest = ORDER.filter((o) => o !== id && o !== 'crow').sort(() => Math.random() - 0.5); const rounds = [...rest, ...(id === 'crow' ? [] : ['crow'])].map((o, i) => ({ id: o, level: ['easy', 'normal', 'normal', 'hard'][i], stage: PEOPLE[o].home }));
  rounds.push({ id: 'crow', level: 'hard', stage: 'roost', boss: true, coat: id === 'crow' ? 1 : 0 }); fightRound({ id, rounds, n: 0, frames: 0, tries: 0 });
}
function fightRound(run) { const r = run.rounds[run.n]; startMatch({ slots: [{ kind: 'you', id: run.id }, { kind: r.level, id: r.id }], stage: r.stage, lives: r.boss ? 3 : 2, run, extra: r.boss ? (m) => { m.fighters[1].lives = 5; } : undefined }); shoutFor(r.boss ? 'He’s brought spares' : `Round ${run.n + 1}`, 40); }
function nextRound(won) {
  const run = game.run, note = $('note'), r = run.rounds[run.n]; run.frames += game.m.t; const more = won && run.n + 1 < run.rounds.length, next = more ? run.rounds[run.n + 1] : r; if (won) music('win');
  const leaveIt = el('button', { type: 'button', class: 'opt', textContent: 'Leave', onclick: leave });
  if (won && !more) {
    const best = store('gauntlet') ?? {}, time = run.frames / 60, first = !best[run.id]; if (first || time < best[run.id]) best[run.id] = time; store('gauntlet', best);
    note.replaceChildren(el('div', { class: 'winner' }, portrait(run.id), el('div', {}, el('h2', { textContent: 'The Gauntlet is yours' }), el('p', { textContent: `${clock(time)}, with ${run.tries === 0 ? 'no second tries' : run.tries === 1 ? 'one second try' : `${run.tries} second tries`}. The Crow King says it doesn’t count.` }))), el('footer', {}, el('button', { type: 'button', class: 'go', textContent: 'Lovely', onclick: leave })));
  } else {
    if (won) run.n++; else run.tries++;
    note.replaceChildren(el('div', { class: 'winner' }, portrait(next.id), el('div', {}, el('h2', { textContent: won ? `Next: ${PEOPLE[next.id].name}` : `${PEOPLE[r.id].name} wins` }), el('p', { textContent: won ? (next.boss ? 'He’s asked for a rematch. He’s asked for five lives as well, and nobody stopped him.' : STAGES[next.stage].trick) : 'Have another go. It only costs you time.' }))), el('footer', {}, leaveIt, el('button', { type: 'button', class: 'go', textContent: won ? 'Fight!' : 'Try again', onclick: () => fightRound(run) })));
  }
  note.hidden = false; dress(note); note.querySelector('.go').focus();
}

// ---- Help
const controls = (two) => (two ? el('table', { class: 'keys' }, ...HELP.two.map((r, i) => el('tr', {}, ...r.map((c) => el(i ? 'td' : 'th', { textContent: c }))))) : thumbs.matches ? el('p', { textContent: 'The stick on the left moves you. The buttons on the right do the rest, and holding a direction changes each move.' }) : el('table', { class: 'keys' }, ...HELP.one.map((r) => el('tr', {}, ...r.map((c, i) => el(i ? 'td' : 'th', { textContent: c }))))));
function openHelp() {
  go('help'); $('select').hidden = true; const note = $('note');
  note.replaceChildren(el('h2', { textContent: 'How to play' }), el('p', { textContent: 'Knock the others off the stage. The more hurt someone is, the further they fly.' }), controls(false),
    el('ul', {}, ...['Every move changes with the direction you hold.', 'Hold attack on the ground to charge a stronger hit.', 'Falling? Jump again, then up and special. Catch the edge if you can reach it.', 'Send them sideways, then jump out and stop them getting back. A hit makes them miss the edge for a moment.', 'Shield and a direction rolls. Shield in the air dodges.', 'A controller works too, and is better.'].map((t) => el('li', { textContent: t }))),
    el('footer', {}, el('button', { type: 'button', class: 'go', textContent: 'Right then', onclick: () => { sound('back'); go('title'); meet(met); $('ways').children[0].focus(); } })));
  note.hidden = false; dress(note); note.querySelector('.go').focus();
}

// ---- Thumbs
{
  const stick = $('stick'), knob = stick.firstElementChild, bits = { JUMP: F.JUMP, ATTACK: F.ATTACK, SPECIAL: F.SPECIAL, SHIELD: F.SHIELD }; let way = 0, down = 0, id = null; const send = () => setTouch(way | down);
  const steer = (e) => { const r = stick.getBoundingClientRect(), x = (e.clientX - r.x) / r.width - 0.5, y = (e.clientY - r.y) / r.height - 0.5, d = Math.hypot(x, y), k = Math.min(1, 0.36 / (d || 1)); knob.style.translate = `${x * Math.min(1, k) * r.width}px ${y * Math.min(1, k) * r.height}px`; way = d < 0.12 ? 0 : (x < -0.13 && Math.abs(x) > Math.abs(y) * 0.45 ? F.LEFT : 0) | (x > 0.13 && Math.abs(x) > Math.abs(y) * 0.45 ? F.RIGHT : 0) | (y < -0.16 && Math.abs(y) > Math.abs(x) * 0.6 ? F.UP : 0) | (y > 0.16 && Math.abs(y) > Math.abs(x) * 0.6 ? F.DOWN : 0); send(); };
  stick.onpointerdown = (e) => { e.preventDefault(); id = e.pointerId; stick.setPointerCapture(id); steer(e); }; stick.onpointermove = (e) => { if (e.pointerId === id) steer(e); }; stick.onpointerup = stick.onpointercancel = () => { id = null; way = 0; knob.style.translate = '0 0'; send(); };
  for (const b of $('pads').children) { const bit = bits[b.dataset.b]; b.onpointerdown = (e) => { e.preventDefault(); b.setPointerCapture(e.pointerId); down |= bit; b.classList.add('on'); send(); }; b.onpointerup = b.onpointercancel = () => { down &= ~bit; b.classList.remove('on'); send(); }; b.oncontextmenu = (e) => e.preventDefault(); b.tabIndex = -1; }
}
const paintSound = () => { $('sound').textContent = isQuiet() ? 'Sound off' : 'Sound on'; $('sound').setAttribute('aria-pressed', String(!isQuiet())); };
$('sound').onclick = () => { wake(); mute(!isQuiet()); paintSound(); if (!isQuiet() && screen !== 'fight') music('theme'); }; paintSound();
addEventListener('pointerdown', () => { wake(); if (screen === 'title') music('theme'); }, { once: true }); addEventListener('keydown', (e) => { if (e.key === 'Tab') return; wake(); if (screen === 'title') music('theme'); }, { once: true });

meet(null); go('title');
document.fonts?.ready.then(() => ['title'].forEach((id) => { $(id).dataset.key = ''; dress($(id)); }));
let last = 0; requestAnimationFrame(function tick(now) { requestAnimationFrame(tick); if (screen === 'fight') runMatch(now); else if (!calm.matches && now - last > 31) { last = now; paintTitle(now / 1000); } });
// For checking the game by hand in the browser's console
window.foxBrawl = { get game() { return game; }, startMatch, show, F, finish, duck };

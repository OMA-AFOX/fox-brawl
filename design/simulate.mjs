// Plays lots of matches with nobody watching, to check that the fight is fair. node design/simulate.mjs [matches a pair] [level]
import { makeBrain } from '../brain.js'; import { newMatch, step } from '../fight.js'; import { FIGHTERS } from '../moves.js'; import { STAGES } from '../stages.js';
const N = +(process.argv[2] ?? 40), LEVEL = process.argv[3] ?? 'hard', IDS = Object.keys(FIGHTERS), avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0), stages = Object.keys(STAGES);
export function play(opts, levels) {
  const m = newMatch(opts), brains = levels.map((l) => makeBrain(l)), log = { m, outs: [], self: m.fighters.map(() => 0), used: m.fighters.map(() => ({})), ko: m.fighters.map(() => ({})), grabs: 0, blocks: 0, best: 0 }, last = [];
  while (!m.over && m.t < 60 * 60 * 8) {
    step(m, brains.map((b, i) => b(m, i)));
    for (const f of m.fighters) if (![f.x, f.y, f.vx, f.vy, f.kx, f.ky, f.damage].every(Number.isFinite)) throw new Error(`Broken numbers at ${m.t}: ${JSON.stringify(f)}`);
    for (const e of m.events) {
      if (e.type === 'hit') { const n = e.by === null ? 'stage' : e.shot ? e.kind : m.fighters[e.by].move ?? 'downSp'; last[e.who] = n; if (e.by !== null) { log.used[e.by][n] = (log.used[e.by][n] ?? 0) + 1; log.best = Math.max(log.best, e.combo); } }
      if (e.type === 'grab') log.grabs++; if (e.type === 'block') log.blocks++;
      if (e.type === 'out') { log.outs.push([e.who, e.damage]); if (e.by === null) log.self[e.who]++; else log.ko[e.by][last[e.who]] = (log.ko[e.by][last[e.who]] ?? 0) + 1; }
    }
  }
  return log;
}
const add = (to, from) => { for (const [k, v] of Object.entries(from)) to[k] = (to[k] ?? 0) + v; }, top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${(v / n).toFixed(1)}`).join(', ');
const stats = Object.fromEntries(IDS.map((id) => [id, { games: 0, wins: 0, outs: [], self: 0, used: {}, ko: {} }])), table = {}; let unfinished = 0, times = [], grabs = 0, blocks = 0, games = 0;
for (const a of IDS) for (const b of IDS) if (a < b) for (let n = 0; n < N; n++) {
  const who = n % 2 ? [a, b] : [b, a], r = play({ who, seed: n * 7919 + 3, stage: stages[n % stages.length] }, [LEVEL, LEVEL]); games++; times.push(r.m.t / 60); grabs += r.grabs; blocks += r.blocks; if (!r.m.over) unfinished++;
  who.forEach((id, i) => { const s = stats[id]; s.games++; if (r.m.over?.winner === i) { s.wins++; table[`${id}>${who[1 - i]}`] = (table[`${id}>${who[1 - i]}`] ?? 0) + 1; } s.outs.push(...r.outs.filter((o) => o[0] === i).map((o) => o[1])); s.self += r.self[i]; add(s.used, r.used[i]); add(s.ko, r.ko[i]); });
}
console.log(`${games} matches (${LEVEL}), ${unfinished} unfinished, ${avg(times).toFixed(0)}s each, ${(grabs / games).toFixed(1)} ledges and ${(blocks / games).toFixed(1)} blocks a match`);
for (const id of IDS) { const s = stats[id]; console.log(`\n${id}: wins ${Math.round(s.wins / s.games * 100)}% (${IDS.filter((o) => o !== id).map((o) => `${o} ${Math.round((table[`${id}>${o}`] ?? 0) / N * 100)}`).join(', ')}), knocked out at ${avg(s.outs).toFixed(0)}%, falls off alone ${(s.self / s.games).toFixed(2)}\n  hits: ${top(s.used, s.games)}\n  knockouts: ${top(s.ko, s.games)}`); }
const four = Array.from({ length: 10 }, (_, n) => play({ who: ['glider', 'knight', 'badger', 'crow'], seed: n + 1, stage: stages[n % 5] }, Array(4).fill('normal'))); console.log(`\nFour at once: ${four.filter((r) => r.m.over).length} of 10 finish, ${avg(four.map((r) => r.m.t / 60)).toFixed(0)}s each`);
for (const [x, y] of [['hard', 'normal'], ['normal', 'easy']]) { let w = 0; for (let n = 0; n < 40; n++) { const id = IDS[n % 5]; w += play({ who: [id, IDS[(n + 1 + (n / 5 | 0)) % 5]], seed: n + 9, stage: stages[n % 5] }, [x, y]).m.over?.winner === 0; } console.log(`${x} beats ${y} ${Math.round(w / 40 * 100)}%`); }

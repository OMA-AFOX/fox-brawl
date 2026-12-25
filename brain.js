// The computer opponent. It sees what a person sees and presses the same buttons, only a little late.
import { ATTACK, DOWN, JUMP, LEFT, RIGHT, SHIELD, SPECIAL, UP, random } from './fight.js';
import { FIGHTERS } from './moves.js';
/** late: how old its view of you is. think: frames between decisions. guard: how often it blocks. nerve: how often it attacks when it could */
export const LEVELS = { easy: { chase: 0.04, late: 22, think: 30, guard: 0.08, nerve: 0.3, dither: 0.45 }, normal: { chase: 0.3, late: 13, think: 16, guard: 0.3, nerve: 0.6, dither: 0.2 }, hard: { chase: 0.6, late: 7, think: 8, guard: 0.6, nerve: 0.85, dither: 0.06 } };
const seen = (f) => ({ x: f.x, y: f.y, vx: f.vx, vy: f.vy, state: f.state, move: f.move, mt: f.mt, face: f.face, floor: f.floor, damage: f.damage, id: f.id });

export function makeBrain(level = 'normal') {
  const L = LEVELS[level], past = []; let target = null, look = 0; let hold = 0, until = 0, tap = 0, nextThink = 0;
  /** Press `keys` for `n` frames */
  const press = (m, keys, n = 3) => { tap = keys; hold = keys; until = m.t + n; };
  const think = (m, i) => {
    const f = m.fighters[i], me = FIGHTERS[f.id];
    // With several to choose from, go for whoever's nearest, and look again now and then
    if (!target || target.state === 'out' || m.t > look) { const all = m.fighters.filter((o) => o !== f && o.state !== 'out'), next = all.sort((a, b) => Math.hypot(a.x - f.x, a.y - f.y) - Math.hypot(b.x - f.x, b.y - f.y))[0]; if (!next) return 0; if (next !== target) past.length = 0; target = next; look = m.t + 150; }
    const foe = target; past.push(seen(foe)); if (past.length > L.late + 1) past.shift();
    const o = past[0], dx = o.x + o.vx * L.late * 0.5 - f.x, toward = dx > 0 ? RIGHT : LEFT, away = dx > 0 ? LEFT : RIGHT, dist = Math.abs(dx), dy = o.y - f.y, chance = (p) => random(m) < p;
    const { x0, x1 } = m.floors[0], home = f.x < (x0 + x1) / 2 ? RIGHT : LEFT, off = f.x < x0 - 2 || f.x > x1 + 2, moves = me.moves;
    if (f.state === 'hurt') { hold = 0; until = 0; return home | UP; } // lean back towards the stage
    if (f.state === 'hang') return f.t > 14 + (1 - L.nerve) * 40 ? (f.was ? 0 : dist < 40 && chance(0.4) ? JUMP : UP) : 0;
    if (f.state === 'cloud') return f.t > 60 ? toward : 0;
    // Getting back comes before everything else
    if (off && f.floor === null) {
      until = 0; const gap = Math.max(x0 - f.x, f.x - x1);
      if (f.state === 'move' || f.state === 'helpless') return home;
      // Out here on purpose, after someone: hit them if they're close, then get home
      if (f.jumps && f.y > -25 && gap < 90 && o.floor === null && f.state === 'air' && Math.abs(o.x - f.x) < 34 && Math.abs(dy) < 30 && chance(L.chase)) return toward | (f.was & ATTACK ? 0 : ATTACK);
      const low = f.y < -14, sink = f.vy < 0.3;
      if (f.jumps && sink && (low || (gap > 60 && f.y < 50))) return home | (f.was & JUMP ? 0 : JUMP);
      if (!(f.used & 1) && gap > 75 && f.y > -30 && sink && !f.jumps) return home | (f.was & SPECIAL ? 0 : SPECIAL);
      if (!(f.used & 2) && !f.jumps && sink && f.y < 12 - me.rise * 0.72 + Math.max(0, gap - 30) * 0.5) return home | UP | (f.was & SPECIAL ? 0 : SPECIAL);
      if (me.glide && f.glide && !f.jumps && f.y > -70) return home | JUMP;
      return home;
    }
    if (m.t < until) return hold;
    if (hold & (ATTACK | SPECIAL | JUMP) && tap) { tap = 0; hold &= LEFT | RIGHT; until = m.t + 1; return hold; }
    // Block or dodge what's coming
    const mv = o.move && FIGHTERS[o.id].moves[o.move], danger = mv?.hits?.some((h) => o.mt < h.to && o.mt > h.from - 16 && dist < Math.abs(h.x) + h.w + 14 && Math.abs(dy) < 34) || m.shots.some((s) => s.owner !== i && Math.abs(s.x + s.vx * 8 - f.x) < 20 && Math.abs(s.y - f.y - 12) < 20);
    if (f.state === 'shield') { if (danger || f.t < 8) return SHIELD; return chance(0.2) ? SHIELD | away : 0; }
    if (danger && me.heavy && f.floor !== null && dist < 38 && f.state !== 'move' && m.t >= nextThink - L.think * 0.5 && chance(L.guard * 0.35)) { press(m, toward | ATTACK, 3); nextThink = m.t + L.think; return hold; } // swing straight through it
    if (danger && f.floor !== null && m.t >= nextThink - L.think * 0.5 && f.shield > 15 && chance(L.guard * 0.35)) { press(m, SHIELD, 10); return hold; }
    if (m.t < nextThink) return hold & (LEFT | RIGHT | (me.glide ? JUMP : 0));
    nextThink = m.t + L.think + Math.floor(random(m) * 6);
    if (f.state === 'move' || o.state === 'out') { hold = 0; return 0; }
    if (chance(L.dither)) { hold = chance(0.5) ? 0 : away; if ((hold & LEFT && f.x < x0 + 30) || (hold & RIGHT && f.x > x1 - 30)) hold = 0; return hold; }
    const outOf = o.x < x0 || o.x > x1, ko = o.damage > 85;
    if (f.floor !== null) {
      const edge = Math.min(f.x - x0, x1 - f.x);
      if (outOf && (o.state === 'hurt' || o.state === 'air' || o.state === 'move' || o.state === 'helpless')) {
        // Someone's trying to get back. Go out after them, throw something, or wait at the edge
        if (edge < 40 && o.y > -80 && o.y < 80 && dist < 120 && dist > 16 && f.damage < 130 && chance(L.chase * me.chase)) { press(m, toward | JUMP, 10); return hold; }
        if (dist > 40 && dist < 150 && Math.abs(dy) < 34 && f.face === (dx > 0 ? 1 : -1) && chance(L.chase * 0.5)) { press(m, SPECIAL); return hold; }
        if (dist > 40) { hold = edge < 26 ? 0 : toward; return hold; }
      }
      if (o.state === 'cloud') { hold = dist < 60 ? away : 0; if ((hold & LEFT && f.x < x0 + 40) || (hold & RIGHT && f.x > x1 - 40)) hold = 0; return hold; }
      const reach = moves.side.hits[0].x + moves.side.hits[0].w;
      if (me.thief && Math.abs(dy) < 18) { if (f.loot && dist > 18 && dist < 130 && chance(L.nerve * 0.85)) { press(m, f.face === (dx > 0 ? 1 : -1) ? SPECIAL : toward, 2); return hold; } if (!f.loot && dist < 28 && o.id !== 'crow' && chance(0.5)) { press(m, DOWN | SPECIAL); return hold; } }
      if (me.far) { // Juno would rather you stayed over there
        if (dist > 52 && !m.shots.some((s) => s.owner === i && s.kind === 'speaker') && chance(0.2)) { press(m, DOWN | SPECIAL); return hold; }
        if (dist > 46 && Math.abs(dy) < 22 && chance(L.nerve * 0.55)) { press(m, f.face === (dx > 0 ? 1 : -1) ? SPECIAL : toward, 2); return hold; }
        if (dist < 34 && edge > 50 && chance(0.35)) { press(m, away | JUMP, 8); return hold; }
      }
      if (chance(L.nerve)) {
        if (dy > 16 && dy < 46 && dist < 20) { press(m, UP | ATTACK, ko ? 6 : 3); return hold; }
        if (Math.abs(dy) < 16) {
          if (dist < 15) { press(m, chance(0.45) ? ATTACK : chance(0.5) ? DOWN | ATTACK : UP | ATTACK); return hold; }
          if (dist < reach + 2 + me.run) { press(m, toward | ATTACK, ko && chance(0.6) ? 14 : 3); return hold; }
          if (dist < 62 && chance(0.18)) { press(m, toward | SPECIAL); return hold; }
          if (dist > 75 && chance(0.28)) { if (f.face === (dx > 0 ? 1 : -1)) press(m, SPECIAL); else press(m, toward, 2); return hold; }
        }
      }
      if (dy > 26 || (dist < 80 && dist > 24 && chance(me.hopper))) { press(m, toward | JUMP, dy > 40 ? 12 : chance(0.5) ? 2 : 10); return hold; }
      if (f.floor > 0 && dy < -20) { press(m, DOWN, 2); return hold; }
      hold = dist > 14 ? toward : 0; return hold;
    }
    // In the air
    if (f.loot && dist > 22 && dist < 110 && Math.abs(dy) < 20 && f.face === (dx > 0 ? 1 : -1) && chance(L.nerve * 0.6)) { press(m, SPECIAL); return hold; }
    if (chance(L.nerve)) {
      const ahead = (dx > 0 ? 1 : -1) === f.face;
      if (dist < 28 && Math.abs(dy) < 22) { press(m, dist < 12 ? ATTACK : toward | ATTACK); return hold; }
      if (dist < 20 && dy >= 18 && dy < 46) { press(m, UP | ATTACK); return hold; }
      if (dist < 14 && dy <= -14 && dy > -50) { press(m, DOWN | (chance(0.75) ? ATTACK : SPECIAL)); return hold; }
      if (ahead && dist < 60 && f.vy < 0 && dy < 0 && chance(0.12)) { press(m, DOWN | SPECIAL); return hold; }
    }
    if (dy > 30 && f.jumps && f.vy < 0.5 && chance(0.5)) { press(m, toward | JUMP, 4); return hold; }
    hold = dist > 8 ? toward : 0; if ((hold & LEFT && f.x < x0 + 14) || (hold & RIGHT && f.x > x1 - 14)) hold = outOf && f.y > 0 && f.jumps && chance(L.chase * me.chase) ? hold : 0;
    return hold;
  };
  return (m, i) => {
    let keys = think(m, i); const f = m.fighters[i], fl = m.floors[0];
    // Don't stroll off the edge
    if (f.floor === 0 && (f.state === 'stand' || f.state === 'run') && !(keys & (JUMP | ATTACK | SPECIAL | SHIELD))) { if (f.x < fl.x0 + 16) keys &= ~LEFT; if (f.x > fl.x1 - 16) keys &= ~RIGHT; }
    return keys;
  };
}

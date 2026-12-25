// The rules of a match. Nothing here knows about pictures, sound or real time: the same buttons and the same seed
// always give the same fight, which is what lets the computer test the balance (and would let people play online later).
// x is sideways, y is UP. The stage floor is y = 0. One step is a sixtieth of a second.
import { FIGHTERS, WAVE } from './moves.js';
import { EDGE, STAGES } from './stages.js';
export const LEFT = 1, RIGHT = 2, UP = 4, DOWN = 8, JUMP = 16, ATTACK = 32, SPECIAL = 64, SHIELD = 128;
export const BUFFER = 7, SHIELD_MAX = 50, LEDGE_LOCK = 50; // being hit stops you catching a ledge for a moment
const RAD = Math.PI / 180;
const approach = (v, to, by) => (v < to ? Math.min(to, v + by) : Math.max(to, v - by));

/** `who` is two to four fighters. `tricks` turns on what makes each stage different */
export function newMatch({ who = ['glider', 'badger'], lives = 3, seed = 1, practice = false, stage = 'island', tricks = true } = {}) {
  const plan = STAGES[stage], floors = plan.floors.map((fl) => ({ on: true, dx: 0, dy: 0, ...fl })), half = floors[0].x1;
  const starts = who.map((_, i) => (who.length === 2 ? [-70, 70] : who.length === 3 ? [-92, 92, 0] : [-100, 100, -34, 34])[i]);
  return {
    t: 0, seed, practice, stage, tricks, floors, starts, wind: 0, beat: plan.beat, half, over: null, places: [], shots: [], events: [], fighters: who.map((id, i) => ({
      id, i, x: starts[i], y: 0, vx: 0, vy: 0, kx: 0, ky: 0, face: starts[i] > 0 ? -1 : 1, floor: 0, state: 'stand', t: 0, move: null, mt: 0, struck: 0, charge: 0,
      damage: 0, lives, jumps: FIGHTERS[id].flaps ?? 1, glide: FIGHTERS[id].glide, used: 0, dodged: false, shield: SHIELD_MAX, stun: 0, freeze: 0, safe: 0, drop: 0, grabs: 0, side: 0, fast: false,
      was: 0, buffer: [0, 0, 0], combo: 0, last: -999, dealt: 0, outs: 0, falls: 0, by: null, el: 0, slip: 0, loot: null, loots: 0,
    })),
  };
}
export const random = (m) => { m.seed = (Math.imul(m.seed, 1664525) + 1013904223) >>> 0; return m.seed / 4294967296; };
const say = (m, type, f, more) => m.events.push({ type, who: f.i, x: f.x, y: f.y, ...more });
const set = (f, state) => { f.state = state; f.t = 0; };
export const moveOf = (f) => (f.move ? FIGHTERS[f.id].moves[f.move] : null);
const free = (f) => f.state === 'stand' || f.state === 'run' || f.state === 'crouch' || f.state === 'air';

function start(m, f, name) {
  const move = FIGHTERS[f.id].moves[name];
  f.move = name; f.mt = 0; f.struck = 0; f.charge = 0; f.fast = false; set(f, 'move');
  if (move.once) f.used |= name === 'upSp' ? 2 : 1;
  say(m, move.name ? 'special' : 'swing', f, { move: name });
}
/** Which move a press means, from the stick, the way they face and whether they're standing on something */
function choose(m, f, keys, special) {
  const x = (keys & RIGHT ? 1 : 0) - (keys & LEFT ? 1 : 0), up = keys & UP, down = keys & DOWN, land = f.floor !== null;
  if (special) {
    const name = up ? 'upSp' : down ? 'downSp' : x ? 'sideSp' : 'sp';
    if ((name === 'upSp' && f.used & 2) || (name === 'sideSp' && f.used & 1)) return false;
    if (x) f.face = x;
    start(m, f, name); return true;
  }
  if (land) {
    if (x && !up && !down) { const fast = f.state === 'run' && f.t > 9 && Math.sign(f.vx) === x; f.face = x; start(m, f, fast ? 'dash' : 'side'); } else start(m, f, up ? 'up' : down ? 'down' : 'jab');
  } else start(m, f, up ? 'uair' : down ? 'dair' : x ? (x === f.face ? 'fair' : 'bair') : 'air');
  return true;
}
const refill = (f) => { f.jumps = FIGHTERS[f.id].flaps ?? 1; f.glide = FIGHTERS[f.id].glide; };
/** Juno hits harder if she's within four frames of the beat */
export const onBeat = (m) => { const b = m.t % m.beat; return b <= 4 || b >= m.beat - 4; };
function leave(f) { f.floor = null; }
function land(m, f, floor) {
  const fell = f.vy; f.floor = floor; f.y = m.floors[floor].y; f.vy = 0; f.fast = false; refill(f); f.used = 0; f.dodged = false; f.grabs = 0;
  if (f.state === 'move') {
    const mv = moveOf(f);
    if (mv.quake && f.mt >= mv.dive[0]) for (const d of [-1, 1]) m.shots.push({ ...WAVE, x: f.x + d * WAVE.x, y: f.y + WAVE.y, vx: WAVE.vx * d, face: d, owner: f.i, struck: 0, floor });
    if (mv.quake && f.mt >= mv.dive[0]) say(m, 'quake', f);
    f.lag = mv.land ?? 6; f.move = null; set(f, 'lag');
  } else if (f.state === 'hurt') {
    if (Math.hypot(f.kx, f.ky) > 3.6 && f.ky < 0) { f.ky *= -0.7; f.kx *= 0.8; f.floor = null; f.y += 1; say(m, 'bounce', f); return; }
    f.kx *= 0.5; f.ky = 0; if (f.stun > 0) { f.lag = 20; f.safe = Math.max(f.safe, 14); f.stun = 0; set(f, 'down'); } else set(f, 'stand');
  } else if (f.state === 'helpless') { f.lag = 16; set(f, 'lag'); } else if (f.state === 'dodge') { f.lag = 10; set(f, 'lag'); } else set(f, 'stand');
  say(m, 'land', f, { hard: fell < -3.4 });
}

function control(m, f, keys) {
  const me = FIGHTERS[f.id], x = (keys & RIGHT ? 1 : 0) - (keys & LEFT ? 1 : 0), pressed = keys & ~f.was, onFloor = f.floor !== null;
  const ask = (i) => { if (f.buffer[i] > 0) { f.buffer[i] = 0; return true; } return false; };
  const jumpNow = () => {
    if (onFloor && ask(0)) { set(f, 'squat'); return true; }
    if (!onFloor && f.jumps > 0 && ask(0)) { f.jumps--; f.vy = me.double - (me.flaps ? (me.flaps - 1 - f.jumps) * 0.42 : 0); f.vx = x * me.air * 0.9 || f.vx * 0.5; f.fast = false; set(f, 'air'); say(m, 'double', f); return true; }
    return false;
  };
  const act = () => (f.buffer[2] > 0 && choose(m, f, keys, true) ? ((f.buffer[2] = 0), true) : f.buffer[1] > 0 ? (choose(m, f, keys, false), (f.buffer[1] = 0), true) : false);
  switch (f.state) {
    case 'stand': case 'run': case 'crouch':
      if (keys & SHIELD && f.shield > 6) { set(f, 'shield'); f.vx *= 0.5; break; }
      if (jumpNow() || act()) break;
      if (keys & DOWN && m.floors[f.floor].soft && pressed & DOWN) { f.drop = 12; leave(f); f.y -= 1; f.vy = -1; set(f, 'air'); break; }
      if (keys & DOWN && !x) { if (f.state !== 'crouch') set(f, 'crouch'); f.vx = approach(f.vx, 0, me.ground); break; }
      if (x) { if (f.state !== 'run' || f.face !== x) { set(f, 'run'); if (f.face !== x && Math.abs(f.vx) > 1) say(m, 'skid', f); f.face = x; } f.vx = approach(f.vx, x * me.run, me.ground); } else { if (f.state !== 'stand') set(f, 'stand'); f.vx = approach(f.vx, 0, me.ground * 0.8); }
      break;
    case 'squat': // a moment's crouch before leaving the ground. Attacking upwards now cancels the jump
      if (keys & UP && (f.buffer[1] || f.buffer[2]) && act()) break;
      if (f.t >= 3) { leave(f); f.vy = keys & JUMP ? me.jump : me.hop; f.vx = Math.max(-me.air, Math.min(me.air, f.vx + x * 0.5)); set(f, 'air'); say(m, 'jump', f); }
      break;
    case 'air':
      if (keys & SHIELD && pressed & SHIELD && !f.dodged) { f.dodged = true; f.safe = Math.max(f.safe, 20); f.vx = x * 2.6; f.vy = keys & UP ? 2.6 : keys & DOWN ? -2.6 : x ? 0.4 : 0.8; set(f, 'dodge'); say(m, 'dodge', f); break; }
      if (jumpNow() || act()) break;
      if (pressed & DOWN && f.vy < 1.2) { f.fast = true; f.vy = -me.fast; }
      break;
    case 'move': {
      const mv = moveOf(f);
      if (mv.charge && f.mt === mv.charge && keys & ATTACK && f.charge < 60) { f.charge++; if (f.charge === 60) say(m, 'charged', f); }
      if (mv.next && f.mt > mv.hits[0].to + 1 && f.struck && f.buffer[1]) { f.buffer[1] = 0; start(m, f, mv.next); }
      break;
    }
    case 'shield':
      if (jumpNow()) break;
      if (x && pressed & (LEFT | RIGHT)) { f.face = -x; f.side = x; f.safe = Math.max(f.safe, 17); set(f, 'roll'); say(m, 'dodge', f); break; }
      if (pressed & DOWN) { f.side = 0; f.safe = Math.max(f.safe, 18); set(f, 'roll'); say(m, 'dodge', f); break; }
      if (!(keys & SHIELD) && f.t > 5) { f.lag = 5; set(f, 'lag'); }
      break;
    case 'hang':
      if (f.t < 10) break;
      if (jumpNow() || pressed & JUMP) { f.buffer[0] = 0; f.vy = me.jump; refill(f); f.vx = f.face * 0.8; f.x = m.floors[0][f.face > 0 ? 'x0' : 'x1'] - f.face * 8; f.y = -6; set(f, 'air'); say(m, 'jump', f); break; }
      if (pressed & UP || x === f.face || f.buffer[1]) { f.buffer[1] = 0; f.safe = Math.max(f.safe, 18); set(f, 'climb'); break; }
      if (pressed & DOWN || x === -f.face || f.t > 240) { f.drop = 24; f.vy = -1; f.x -= f.face * 3; set(f, 'air'); }
      break;
    case 'cloud': // back from a knockout, on a little cloud
      if (f.t > 24 && (keys || f.t > 150)) { f.safe = 80; f.vy = 0; refill(f); set(f, 'air'); }
      break;
  }
}
function motion(m, f, keys) {
  const me = FIGHTERS[f.id], x = (keys & RIGHT ? 1 : 0) - (keys & LEFT ? 1 : 0), mv = f.state === 'move' ? moveOf(f) : null;
  if (f.state === 'hang') { f.x = m.floors[0][f.face > 0 ? 'x0' : 'x1'] - f.face * 6; return; }
  if (f.state === 'cloud' || f.state === 'out') return;
  if (f.state === 'climb') { if (f.t >= 14) { f.x += f.face * 14; f.y = 0; f.vx = 0; land(m, f, 0); } return; }
  if (f.state === 'roll') f.vx = f.t < 17 ? f.side * 3 : 0;
  if (mv) {
    if (mv.push && f.mt === mv.push[0] && !(mv.charge && f.charge && f.mt === mv.charge)) f.vx = f.face * mv.push[1];
    if (mv.lift && f.mt === mv.lift[0]) { leave(f); f.vy = mv.lift[1]; f.vx = x * me.air * 0.8; if (x) f.face = x; }
    if (mv.dive) {
      if (f.mt === 1) { if (f.floor !== null) { leave(f); f.vy = 2.6; f.y += 1; } else f.vy = 1.4; f.vx = 0; }
      if (f.mt === mv.dive[0]) { f.vx = f.face * mv.dive[1]; f.vy = -mv.dive[2]; }
    }
  }
  if (f.state === 'hurt') {
    const speed = Math.hypot(f.kx, f.ky), next = Math.max(0, speed - 0.1); if (speed) { f.kx *= next / speed; f.ky *= next / speed; }
    f.vy = Math.max(-me.fall, f.vy - me.gravity * 0.85); f.vx = approach(f.vx, x * me.air * 0.5, f.stun ? 0 : me.airAccel);
    f.x += f.kx + f.vx; f.y += f.ky + f.vy;
  } else if (f.floor === null) {
    const floats = mv?.float && f.mt >= mv.float[0] && f.mt < mv.float[1], diving = mv?.dive && f.mt >= mv.dive[0];
    if (floats) f.vy = approach(f.vy, 0.2, 0.6);
    else if (!diving) {
      // Holding jump on the way down opens the tail
      const gliding = me.glide && f.glide > 0 && f.vy <= 0 && keys & JUMP && !f.fast && (f.state === 'air');
      if (gliding) { f.glide--; f.vy = approach(f.vy, -0.55, 0.35); }
      if (gliding !== !!f.gliding) { f.gliding = !!gliding; if (gliding) say(m, 'glide', f); }
      if (!gliding) f.vy = f.fast ? -me.fast : Math.max(-me.fall, f.vy - me.gravity);
      if (mv?.fallSlow) f.vy = Math.max(-0.9, f.vy);
      if (f.state !== 'dodge' && Math.abs(f.vx) > me.air * 1.15) f.vx -= Math.sign(f.vx) * 0.2; // a dash through the air runs out
      else if (f.state !== 'dodge') f.vx = x ? approach(f.vx, x * me.air * (gliding ? 1.12 : f.state === 'helpless' ? 0.8 : 1), me.airAccel) : approach(f.vx, 0, 0.06);
    }
    if (m.wind) f.x += m.wind * (f.gliding ? 1.7 : 1);
    f.x += f.vx; f.y += f.vy;
  } else {
    const under = m.floors[f.floor]; if (!under.on) { leave(f); if (f.state !== 'move') set(f, 'air'); return; } f.x += under.dx; f.y = under.y;
    if (['lag', 'down', 'shield', 'broken', 'move', 'squat'].includes(f.state)) f.vx = approach(f.vx, 0, f.state === 'move' ? 0.09 : 0.16);
    f.kx = approach(f.kx, 0, 0.12); f.x += f.vx + f.kx;
    const fl = m.floors[f.floor];
    if (f.x < fl.x0 || f.x > fl.x1) {
      // Shields, rolls and swings stop at the edge. Everyone else walks off it
      if (['shield', 'roll', 'move', 'lag', 'down', 'crouch'].includes(f.state) && !mv?.lift) { f.x = Math.max(fl.x0, Math.min(fl.x1, f.x)); f.vx = 0; f.kx = 0; } else { leave(f); f.vy = 0; if (f.state !== 'squat') set(f, 'air'); else set(f, 'air'); }
    }
  }
}
function collide(m, f, before) {
  if (['hang', 'cloud', 'climb', 'out'].includes(f.state)) return;
  if (f.floor === null) {
    for (let i = 0; i < m.floors.length; i++) {
      const fl = m.floors[i]; if (!fl.on || (fl.soft && (f.drop || (f.fast && f.was & DOWN)))) continue;
      if (before >= fl.y - Math.max(0, fl.dy) - 0.01 && f.y <= fl.y && f.y - before < fl.dy + 0.001 && (f.floor === null) && f.vy + f.ky <= Math.max(0, fl.dy) + 0.001 && f.x >= fl.x0 - 3 && f.x <= fl.x1 + 3) { f.x = Math.max(fl.x0, Math.min(fl.x1, f.x)); land(m, f, i); return; }
    }
    // The sides and the underside of the island are solid
    const { x0, x1 } = m.floors[0], half = FIGHTERS[f.id].w / 2, slope = Math.max(0, -f.y) * 0.9;
    if (f.y < 0 && f.y > -60 && f.x > x0 + slope - half && f.x < x1 - slope + half) { const left = f.x < (x0 + x1) / 2; f.x = left ? x0 + slope - half : x1 - slope + half; if (f.state === 'hurt') f.kx *= -0.6; else if (Math.sign(f.vx) === (left ? 1 : -1)) f.vx = 0; }
    // Catching the ledge
    const mv = moveOf(f), can = f.state === 'air' || f.state === 'helpless' || (f.state === 'move' && mv.once && f.mt > (mv.lift?.[0] ?? 20) + 8);
    if (can && !f.drop && !f.slip && f.vy < 1 && f.grabs < 4 && !(f.was & DOWN)) for (const [ex, dir] of [[x0, 1], [x1, -1]]) {
      const out = (ex - f.x) * dir;
      if (out > -2 && out < 15 && f.y < 2 && f.y > -32 && !m.fighters.some((o) => o !== f && o.state === 'hang' && o.face === dir)) {
        f.face = dir; f.x = ex - dir * 6; f.y = 3 - FIGHTERS[f.id].h; f.vx = f.vy = 0; f.move = null; f.used = 0; f.dodged = false; refill(f); f.fast = false; f.safe = f.grabs ? 6 : 34; f.grabs++; set(f, 'hang'); say(m, 'grab', f); return;
      }
    }
  }
}
const overlap = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;
export function body(f) { const { w, h } = FIGHTERS[f.id], tall = f.state === 'crouch' || f.state === 'down' ? h * 0.6 : h; return { x0: f.x - w / 2, x1: f.x + w / 2, y0: f.y, y1: f.y + tall }; }
export function boxOf(f, h) { const x = f.face > 0 ? f.x + h.x : f.x - h.x - h.w; return { x0: x, x1: x + h.w, y0: f.y + h.y, y1: f.y + h.y + h.h }; }

function strike(m, by, to, h, face, power, at, shot) {
  const beat = by && FIGHTERS[by.id].beat && (shot ? shot.loud : onBeat(m)); if (beat) power *= FIGHTERS[by.id].beat;
  const tip = h.tip && by && !shot && Math.abs(to.x - by.x) - FIGHTERS[to.id].w / 2 >= h.tip - 6; if (h.tip) power *= tip ? 1.3 : 0.85;
  const dmg = h.dmg * power, mid = { x: (Math.max(at.x0, to.x - 8) + Math.min(at.x1, to.x + 8)) / 2, y: (Math.max(at.y0, to.y) + Math.min(at.y1, to.y + 24)) / 2 };
  const ward = to.state === 'move' && moveOf(to).counter;
  if (ward && by && to.mt >= ward[0] && to.mt <= ward[1]) { // Stand Firm: the harder you hit it, the harder it comes back
    if (!shot) by.freeze = 14; to.face = by.x > to.x ? 1 : -1; start(m, to, 'riposte'); to.charge = Math.min(60, Math.round(dmg * 3.5)); to.safe = 12; to.freeze = 8; say(m, 'counter', to, { at: mid }); return;
  }
  if (to.state === 'shield' && !h.steal) {
    to.shield -= dmg * 1.15 + 1; to.kx = face * (0.5 + dmg * 0.11); to.freeze = shot ? 2 : 4; if (!shot && by) by.freeze = 4;
    say(m, 'block', to, { at: mid });
    if (to.shield <= 0) { to.shield = 0; to.lag = 150; to.kx = 0; set(to, 'broken'); say(m, 'break', to); }
    return;
  }
  const me = FIGHTERS[to.id], old = to.move && moveOf(to), tough = to.state === 'move' && old?.armour && to.mt >= old.armour[0] && to.mt <= old.armour[1];
  to.damage = Math.min(999, to.damage + dmg); if (by) { by.dealt += dmg; to.by = by.i; to.byAt = m.t; }
  if (h.steal) { const theirs = FIGHTERS[to.id].moves.sp, got = theirs.shot ?? theirs.shots[to.el]; if (got.kind !== 'card') { by.loot = { ...got, dmg: got.dmg * FIGHTERS[by.id].thief, base: got.base * 1.12, growth: got.growth * 1.2, stolen: true }; by.loots = 4; say(m, 'steal', by, { kind: got.kind }); } }
  const p = to.damage, kb = ((p / 10 + (p * dmg) / 20) * (200 / (me.weight + 100)) * 1.55 + 18) * (h.growth / 100) * (tip ? 1.12 : 1) + h.base;
  const lag = Math.min(16, Math.floor(dmg * 0.42 + 4 + (kb > 110 ? 4 : 0)));
  to.freeze = lag; if (!shot && by) by.freeze = lag;
  if (by) { if (m.t - to.last < 50) by.combo++; else by.combo = 1; }
  say(m, 'hit', to, { at: mid, dmg, kb, combo: by?.combo ?? 1, by: by?.i ?? null, shot: !!shot, kind: shot?.kind, beat, tip });
  if (tough && kb < 95) return;
  let a = h.angle; if (a === 270 || a === 290) { if (to.floor !== null) a = 80; }
  const speed = kb * 0.061, cos = Math.cos(a * RAD) * face, sin = Math.sin(a * RAD);
  to.slip = LEDGE_LOCK; to.used = 0; // like Smash, being hit gives back the move you get home with
  to.move = null; to.fast = false; to.vx = 0; to.vy = 0; to.kx = cos * speed; to.ky = sin * speed; to.stun = Math.floor(kb * 0.38) + (h.numb ?? 0); to.aim = true; to.face = -face; to.gliding = false; to.launched = kb > 78;
  if (to.floor !== null && (sin > 0.05 || kb > 50)) { leave(to); to.y += 1; }
  set(to, 'hurt'); to.last = m.t; if (to.floor !== null) { to.lag = Math.max(8, to.stun); }
}
function hits(m) {
  for (const f of m.fighters) {
    if (f.state !== 'move' || f.freeze) continue; const mv = moveOf(f);
    (mv.hits ?? []).forEach((h, i) => {
      // Two hits that start together are one swing with two parts, so only one of them can land
      const bit = 1 << mv.hits.findIndex((o) => o.from === h.from); if (f.mt < h.from || f.mt > h.to || f.struck & bit) return;
      const box = boxOf(f, h);
      for (const o of m.fighters) if (o !== f && !o.safe && o.state !== 'out' && o.state !== 'cloud' && overlap(box, body(o))) {
        // Hits that go on after a first one keep the same bit, so a stomp only lands once
        f.struck |= bit; if (mv.dive || (mv.hits.length === 2 && mv.hits[1].from === mv.hits[0].to + 1)) f.struck = -1;
        const face = h.angle > 90 && h.angle < 180 ? f.face : Math.abs(o.x - f.x) > 3 && (h.x < 0 && h.x + h.w > 0) ? Math.sign(o.x - f.x) : f.face;
        strike(m, f, o, h, face, 1 + f.charge / 60 * 0.45, box);
        if (h.bounce) { f.vy = h.bounce; f.vx *= -0.3; f.move = null; f.used &= ~2; set(f, 'air'); }
      }
    });
  }
  m.shots = m.shots.filter((s) => {
    s.life--; if (s.wait) { s.wait--; return true; }
    if (!s.resting) { s.vy -= s.gravity ?? 0; s.x += s.vx; s.y += s.vy; } else { const fl = m.floors[s.resting - 1]; if (!fl.on) s.resting = 0; else { s.x += fl.dx; s.y = fl.y + s.h / 2; } }
    if (s.ground) { const fl = m.floors[s.floor]; if (!fl.on || s.x < fl.x0 || s.x > fl.x1) return false; s.y = fl.y + WAVE.y; }
    if (s.gravity && !s.resting && s.vy < 0) { const i = m.floors.findIndex((fl) => fl.on && s.y - s.h / 2 <= fl.y + 1 && s.y - s.h / 2 > fl.y - 8 && s.x > fl.x0 && s.x < fl.x1); if (i >= 0) { if (!s.rest) { m.events.push({ type: s.heavy ? 'thud' : 'clink', x: s.x, y: s.y }); return false; } s.resting = i + 1; s.vx = s.vy = 0; } }
    if (s.y < EDGE.bottom) return false;
    const by = s.owner < 0 ? null : m.fighters[s.owner], r = s.reach, box = r ? { x0: s.x - r, x1: s.x + r, y0: s.y - r * 0.7, y1: s.y + r } : { x0: s.x - s.w / 2, x1: s.x + s.w / 2, y0: s.y - s.h / 2, y1: s.y + s.h / 2 };
    if (r) { // a speaker booms on every beat, and isn't used up by hitting someone
      if (!s.resting || m.t % m.beat) return s.life > 0; m.events.push({ type: 'boom', x: s.x, y: s.y });
      for (const o of m.fighters) if (o.i !== s.owner && !o.safe && o.state !== 'out' && o.state !== 'cloud' && overlap(box, body(o))) strike(m, by, o, s, Math.sign(o.x - s.x) || 1, 1, box, s);
      return s.life > 0;
    }
    for (const o of m.fighters) if (o.i !== s.owner && !o.safe && o.state !== 'out' && o.state !== 'cloud' && overlap(box, body(o))) { strike(m, by, o, s, s.vx ? Math.sign(s.vx) : o.x < s.x ? -1 : 1, 1, box, s); return false; }
    return s.life > 0;
  });
}
function knockout(m, f) {
  const { side, top, bottom } = EDGE;
  if (f.state === 'out' || f.state === 'cloud') return;
  const high = f.y > top && (f.state === 'hurt' || f.y > top + 60);
  if (Math.abs(f.x) < side && f.y > bottom && !high) return;
  const by = f.by !== null && m.t - f.byAt < 420 ? f.by : null; if (by !== null) m.fighters[by].outs++; f.falls++;
  say(m, 'out', f, { by, damage: f.damage }); Object.assign(f, { vx: 0, vy: 0, kx: 0, ky: 0, move: null, floor: null, stun: 0, freeze: 0, by: null, gliding: false, loot: null, slip: 0 });
  if (!m.practice) f.lives--;
  if (f.lives <= 0) {
    set(f, 'out'); m.places.unshift(f.i); const left = m.fighters.filter((o) => o.lives > 0);
    if (left.length === 1) { m.places.unshift(left[0].i); m.over = { winner: left[0].i, at: m.t }; } return;
  }
  Object.assign(f, { damage: 0, x: m.starts[f.i] * 0.6, y: 100, shield: SHIELD_MAX, used: 0, dodged: false, fast: false, grabs: 0, safe: 9999, face: m.starts[f.i] > 0 ? -1 : 1, buffer: [0, 0, 0] }); refill(f); set(f, 'cloud');
}
/** One sixtieth of a second. `keys` is one number for each fighter, made of the button constants above */
export function step(m, keys) {
  m.t++; m.events = [];
  if (m.tricks) STAGES[m.stage].tick?.(m);
  for (const f of m.fighters) {
    const k = keys[f.i] ?? 0, pressed = k & ~f.was;
    [JUMP, ATTACK, SPECIAL].forEach((b, i) => { if (pressed & b) f.buffer[i] = BUFFER; else if (f.buffer[i]) f.buffer[i]--; });
    if (f.freeze) {
      f.freeze--; if (f.floor !== null && m.floors[f.floor].on) { f.x += m.floors[f.floor].dx; f.y = m.floors[f.floor].y; }
      // As the freeze ends, leaning on the stick bends the way they fly by up to 15 degrees
      if (!f.freeze && f.aim) { f.aim = false; const dx = (k & RIGHT ? 1 : 0) - (k & LEFT ? 1 : 0), dy = (k & UP ? 1 : 0) - (k & DOWN ? 1 : 0), sp = Math.hypot(f.kx, f.ky); if (sp > 1 && (dx || dy)) { const n = Math.hypot(dx, dy), turn = (f.kx / sp) * (dy / n) - (f.ky / sp) * (dx / n), a = Math.atan2(f.ky, f.kx) + turn * 15 * RAD; f.kx = Math.cos(a) * sp; f.ky = Math.sin(a) * sp; } }
      f.was = k; continue;
    }
    f.t++; if (f.safe) f.safe--; if (f.drop) f.drop--; if (f.slip) f.slip--;
    if (f.state === 'shield') { f.shield -= 0.14; if (f.shield <= 0) { f.shield = 0; f.lag = 150; set(f, 'broken'); say(m, 'break', f); } } else if (f.shield < SHIELD_MAX) f.shield = Math.min(SHIELD_MAX, f.shield + 0.07);
    control(m, f, k); f.was = k;
    if (f.state === 'move') { const mv = moveOf(f), held = mv.charge && f.mt === mv.charge && f.charge && f.charge < 60 && k & ATTACK; if (!held) f.mt++; const own = mv.shot ?? mv.shots?.[f.el]; if (!held && own && f.mt === own.at) {
      const shot = f.move === 'sp' && f.loot ? f.loot : own; if (shot === f.loot && !--f.loots) f.loot = null; if (mv.shots) f.el = (f.el + 1) % mv.shots.length;
      if (shot.kind === 'speaker') m.shots = m.shots.filter((s) => s.kind !== 'speaker' || s.owner !== f.i);
      for (const up of shot.fan ?? [0]) m.shots.push({ ...shot, x: f.x + f.face * shot.x, y: f.y + shot.y, vx: shot.vx * f.face, vy: shot.vy + up, face: f.face, owner: f.i, loud: FIGHTERS[f.id].beat && onBeat(m) });
      say(m, 'shot', f, { kind: shot.kind }); } }
    const before = f.y; motion(m, f, k);
    if (f.state === 'move' && f.mt >= moveOf(f).end) { const mv = moveOf(f); f.move = null; set(f, mv.helpless && f.floor === null ? 'helpless' : f.floor === null ? 'air' : 'stand'); }
    if (f.state === 'hurt') { if (f.stun) f.stun--; if (!f.stun) set(f, f.floor === null ? 'air' : 'stand'); if (f.state === 'air') { f.vx += f.kx * 0.6; f.vy += f.ky * 0.6; f.kx = f.ky = 0; } }
    if (['lag', 'down', 'broken'].includes(f.state) && f.t >= f.lag) { if (f.state === 'broken') f.shield = 20; set(f, 'stand'); }
    if (f.state === 'roll' && f.t >= 25) { set(f, 'stand'); }
    if (f.state === 'dodge' && f.t >= 30) set(f, 'air');
    collide(m, f, before);
  }
  // Two bodies on the same spot ease apart
  for (const a of m.fighters) for (const b of m.fighters) if (a.i < b.i && a.floor !== null && a.floor === b.floor && !a.freeze && !b.freeze && Math.abs(a.x - b.x) < (FIGHTERS[a.id].w + FIGHTERS[b.id].w) * 0.42 && !a.safe && !b.safe) { const d = a.x === b.x ? 1 : Math.sign(a.x - b.x), fl = m.floors[a.floor]; for (const [f, s] of [[a, d], [b, -d]]) f.x = Math.max(fl.x0, Math.min(fl.x1, f.x + s * 0.45)); }
  hits(m);
  for (const f of m.fighters) knockout(m, f);
  return m;
}
export { free };

// A match on the screen: runs the rules sixty times a second and draws what happened.
import { drawArena } from './arena.js';
import { ATTACK, SPECIAL, body, boxOf, moveOf, newMatch, onBeat, step } from './fight.js';
import { FIGHTERS } from './moves.js';
import { FOOT, INK, SIZE, outfit } from './sprites.js';
import { R, disc, ring } from './scene.js';
import { EDGE } from './stages.js';
import { follow, sound } from './sound.js';
export const TINT = { glider: ['#ffffff', '#ffd6a0', '#ee7d2b'], knight: ['#ffffff', '#bfeaff', '#4fa8f0'], badger: ['#ffffff', '#dfe4f4', '#8f93b8'], singer: ['#ffffff', '#ffc0e4', '#ff4fae'], crow: ['#ffffff', '#c8bcff', '#6a5ad0'] };
const ELEMENT = [['#ffd23f', '#f5812f', '#e23b50'], ['#e8fbff', '#7fd0ee', '#2f8fd6'], ['#ffffff', '#fff0a0', '#ffd23f']];
const mid = (f) => FIGHTERS[f.id].h / 2;
const EASE = (k) => 1 - (1 - k) ** 3;

export function makeShow(canvas, { onEvent } = {}) {
  const g = canvas.getContext('2d'); let w = 400, h = 240, m, looks, cam, bits = [], shake = 0, flash = 0, turn = {}, t = 0, floorAt = 0.7, slow = 0, blasts = [];
  const size = (W, H, floor = 0.7) => { w = canvas.width = W; h = canvas.height = H; floorAt = floor; };
  const begin = (match, coats) => { m = match; looks = m.fighters.map((f, i) => outfit(f.id, coats[i])); cam = { x: 0, y: 26 }; bits = []; blasts = []; shake = flash = slow = 0; turn = m.fighters.map(() => ({ x: 0, lean: 0 })); };
  const X = (x, d = 1) => Math.round(w / 2 + x - cam.x * d), Y = (y, d = 1) => Math.round(h * floorAt - y + cam.y * d);
  const bit = (x, y, vx, vy, life, colours, q = 2, more) => bits.push({ x, y, vx, vy, life, full: life, colours: Array.isArray(colours) ? colours : [colours], q, ...more });
  const dust = (x, y, n, dir = 0) => { for (let i = 0; i < n; i++) bit(x + (Math.random() - 0.5) * 10, y + 1, (Math.random() - 0.5) * 1.6 + dir, Math.random() * 0.7, 14 + Math.random() * 10, ['#ffffff', '#f3e3c8'], 2 + (Math.random() * 2 | 0), { round: true }); };
  const sparks = (x, y, power, colours) => { const n = 6 + power * 12 | 0; for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = (0.8 + Math.random() * 2.6) * (0.7 + power); bit(x, y, Math.cos(a) * v, Math.sin(a) * v, 9 + Math.random() * 12, colours, 1 + (Math.random() * 2 | 0), { drag: 0.9 }); } bits.push({ x, y, vx: 0, vy: 0, life: 9 + power * 5, full: 9 + power * 5, star: 7 + power * 15, colours }); };

  function hear(e) {
    const f = m.fighters[e.who]; onEvent?.(e, m);
    switch (e.type) {
      case 'hit': { const p = Math.min(1, e.kb / 130), c = e.kind === 'fire' ? ELEMENT[0] : e.kind === 'water' ? ELEMENT[1] : e.kind === 'static' ? ELEMENT[2] : ['#ffffff', '#ffd23f', '#f5812f']; sparks(e.at.x, e.at.y, p, c); if (e.beat) { sound('beat'); for (let i = 0; i < 3; i++) bit(e.at.x + (i - 1) * 7, e.at.y + 6, (i - 1) * 0.5, 1.1, 30, ['#ff4fae', '#ffc0e4'], 1, { note: true }); } if (e.tip) { bits.push({ x: e.at.x, y: e.at.y, vx: 0, vy: 0, life: 16, full: 16, halo: 24, colours: ['#ffffff', '#7fd0ee'] }); sound('charged'); } if (e.kb > 62) shake = Math.max(shake, 2 + p * 5); if (e.kb > 115) flash = 3; sound('hit', e.kb); break; }
      case 'out': { const side = Math.abs(e.x) > EDGE.side - 5, a = side ? (e.x < 0 ? 0 : Math.PI) : e.y > 0 ? -Math.PI / 2 : Math.PI / 2; blasts.push({ x: Math.max(-EDGE.side, Math.min(EDGE.side, e.x)), y: Math.max(EDGE.bottom, Math.min(EDGE.top, e.y)), a, life: 44, c: TINT[f.id] }); shake = 9; sound('out'); break; }
      case 'jump': dust(e.x, e.y, 5); sound('jump'); break;
      case 'double': bits.push({ x: e.x, y: e.y, vx: 0, vy: 0, life: 12, full: 12, halo: 13, colours: ['#ffffff'] }); sound('double'); break;
      case 'land': dust(e.x, e.y, e.hard ? 9 : 4); sound('land', e.hard); break;
      case 'bounce': dust(e.x, e.y, 10); shake = Math.max(shake, 3); sound('bounce'); break;
      case 'skid': dust(e.x, e.y, 3); break;
      case 'quake': dust(e.x - 10, e.y, 10, -1); dust(e.x + 10, e.y, 10, 1); shake = Math.max(shake, 5); sound('quake'); break;
      case 'block': sparks(e.at.x, e.at.y, 0.1, ['#e2faff', '#7fe4ff']); sound('block'); break;
      case 'break': sparks(e.x, e.y + mid(f), 0.9, ['#e2faff', '#7fe4ff', '#ffffff']); shake = 5; sound('break'); break;
      case 'counter': bits.push({ x: e.x, y: e.y + mid(f), vx: 0, vy: 0, life: 16, full: 16, halo: 34, colours: ['#ffe9a8', '#ffffff'] }); sound('counter'); break;
      case 'charged': bits.push({ x: e.x, y: e.y + mid(f), vx: 0, vy: 0, life: 10, full: 10, halo: 22, colours: ['#ffd23f'] }); sound('charged'); break;
      case 'boom': bits.push({ x: e.x, y: e.y, vx: 0, vy: 0, life: 14, full: 14, halo: 27, colours: ['#ff4fae', '#ffc0e4'] }); sound('boom'); break;
      case 'clink': case 'thud': dust(e.x, e.y - 4, 4); sound(e.type); break;
      case 'shot': sound('shot', e.kind); break;
      case 'steal': for (let i = 0; i < 8; i++) bit(e.x, e.y + 14, (Math.random() - 0.5) * 2, 1 + Math.random(), 22, ['#ffd23f', '#fff3b0'], 2); sound('steal'); break;
      default: sound(e.type);
    }
  }
  /** Moves the match on by one step. `keys` as in fight.js */
  const tick = (keys) => {
    t++; if (slow && t % 3) { if (!(t % 3)) slow--; ages(); return; } if (slow) slow--;
    const wasOver = m.over; step(m, keys); m.events.forEach(hear); if (m.over && !wasOver) slow = 26;
    for (const f of m.fighters) {
      if (f.state === 'hurt' && f.launched && !f.freeze && Math.hypot(f.kx, f.ky) > 2 && t % 2) bit(f.x, f.y + mid(f), 0, 0, 20, ['#ffffff', '#f1e6da', '#c9bfd6'], 5, { round: true, shrink: true });
      if (f.state === 'run' && f.t % 14 === 6 && Math.abs(f.vx) > 1.5) dust(f.x - f.face * 6, f.y, 1);
      if (f.id === 'knight' && f.state !== 'out' && t % 5 === 0) { const c = ELEMENT[f.el]; bit(f.x - f.face * 19 + (Math.random() - 0.5) * 8, f.y + 14 + Math.random() * 6, 0, f.el === 1 ? -0.4 : 0.4, 12, c, f.el === 2 ? 1 : 2); }
      if (f.state === 'move' && moveOf(f)?.charge && f.charge && t % 3 === 0) { const a = Math.random() * 6.28; bit(f.x + Math.cos(a) * 18, f.y + mid(f) + Math.sin(a) * 18, -Math.cos(a) * 1.2, -Math.sin(a) * 1.2, 14, TINT[f.id], 1); }
    }
    ages();
    const live = m.fighters.filter((f) => f.state !== 'out'), xs = live.map((f) => Math.max(-180, Math.min(180, f.x))), ys = live.map((f) => Math.max(-50, Math.min(170, f.y))); const mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2, room = Math.max(0, 215 - w / 2);
    cam.x += (Math.max(-90 - room, Math.min(90 + room, mx * (room ? 0.9 : 0.7))) - cam.x) * 0.06;
    // The ground stays in view, above the damage panels, unless nobody is anywhere near it
    const ground = h * (1 - floorAt) - 44, top = Math.min(...ys) > 62 ? 95 : Math.max(8, ground); cam.y += (Math.max(-34, Math.min(top, my * 0.55 + (Math.min(...ys) < -20 ? -6 : 10))) - cam.y) * 0.06;
  };
  const ages = () => { for (const b of bits) { b.life--; b.x += b.vx; b.y += b.vy; if (b.drag) { b.vx *= b.drag; b.vy *= b.drag; } } bits = bits.filter((b) => b.life > 0); blasts = blasts.filter((b) => --b.life > 0); if (shake) shake = Math.max(0, shake - 0.45); if (flash) flash--; };

  function poseOf(f, i) {
    const has = looks[i];
    switch (f.state) {
      case 'run': { turn[i].x += Math.abs(f.vx); const n = Math.floor(turn[i].x / (f.id === 'badger' ? 8 : 10)) % 4; return [['runA', 'runB', 'runC', 'runD'][n], 0]; }
      case 'squat': case 'climb': case 'crouch': case 'shield': return ['crouch', 0];
      case 'lag': return [f.t < 8 ? 'crouch' : 'stand', 0];
      case 'air': if (f.gliding) return ['glide', 0]; if (f.id === 'crow') return [f.vy > 0.4 ? (f.t % 10 < 5 ? 'down' : 'up') : f.t % 26 < 13 ? 'up' : 'air', 0]; return ['air', 0];
      case 'helpless': return ['hurt', 0];
      case 'dodge': return ['tuck', Math.floor(f.t / 4) % 4]; case 'roll': return f.t < 17 ? [f.side ? 'tuck' : 'crouch', f.side ? Math.floor(f.t / 4) % 4 : 0] : ['crouch', 0];
      case 'hang': return ['hang', 0]; case 'cloud': return ['front', 0]; case 'down': return ['hurt', f.t < 14 ? 1 : 0]; case 'broken': return [f.t % 40 < 20 ? 'stand' : 'crouch', 0];
      case 'hurt': return ['hurt', f.launched && !f.freeze ? Math.floor(f.t / 4) % 4 : f.freeze ? 0 : 1];
      case 'move': { const mv = moveOf(f); let p = mv.poses[0]; for (const q of mv.poses) if (f.mt >= q[0]) p = q; if (f.charge && f.mt === mv.charge) p = [0, mv.poses[0][1], 0]; return [has[p[1]] ? p[1] : 'stand', p[2] ?? 0]; }
      default: return [m.over && m.over.winner === f.i ? 'front' : 'stand', 0];
    }
  }
  const put = (img, x, y, right, q, up = 12) => { g.save(); g.translate(x, y); if (right) g.scale(-1, 1); if (q) { g.translate(0, -up); g.rotate(q * Math.PI / 2); g.translate(0, up); } g.drawImage(img, -FOOT[0], -FOOT[1]); g.restore(); };
  /** A curved streak that follows a swing */
  function streak(f, hit) {
    const k = (f.mt - hit.from) / Math.max(1, hit.to - hit.from), c = TINT[f.id], x = X(f.x), y = Y(f.y + hit.y + hit.h / 2), d = f.face, arc = (cx, cy, r, a0, a1, fat = 4) => { for (let i = 0; i < fat; i++) ring(g, c[Math.min(2, i)], cx, cy, r - i * 1.7, d > 0 ? a0 : Math.PI - a0, d > 0 ? a1 : Math.PI - a1, 2); };
    const all = hit.x < -4 && hit.x + hit.w > 4;
    if (hit.y < -3 && hit.h < 24) for (let i = 0; i < 3; i++) R(g, c[i % 3], x + (i - 1) * 4, Y(f.y + 4), 1, 14 + (i === 1 ? 5 : 0));
    else if (all && hit.y >= 12) arc(x, Y(f.y + hit.y + 3), hit.w * 0.56, -Math.PI + k * 1.4, -1.5 + k * 1.4);
    else if (all && hit.h < 15) { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) R(g, c[i], x + s * (8 + k * hit.w * 0.38), Y(f.y + 3 + i * 2), s * (10 - i * 2), 1); }
    else if (all) arc(x, y, hit.w * 0.52, k * 6.3, k * 6.3 + 2.4, 3);
    else if (hit.x + hit.w <= 0) arc(x - d * 2, y, -hit.x - 1, Math.PI - 0.8 + k * 0.6, Math.PI + 0.6 + k * 0.4);
    else arc(x + d * 2, y, hit.x + hit.w - 3, -1.35 + k * 0.9, 0.05 + k * 0.8);
    if (hit.tip) { const s = hit.x < 0 && hit.x + hit.w <= 0 ? -1 : 1, X2 = x + d * s * (s > 0 ? hit.x + hit.w - 2 : -hit.x - 2); disc(g, '#7fd0ee', X2, y, 3); disc(g, '#ffffff', X2, y, 2); } // the part of the sword to hit them with
  }
  function fighters() {
    const order = [...m.fighters].sort((a, b) => (a.state === 'move') - (b.state === 'move'));
    for (const f of order) {
      if (f.state === 'out') continue; const i = f.i, [pose, q] = poseOf(f, i), img = looks[i][pose] ?? looks[i].stand, jig = f.freeze && f.state === 'hurt' ? (t % 4 < 2 ? 1 : -1) * Math.min(3, 1 + f.freeze / 5) : 0, bob = f.state === 'stand' && Math.floor((t + i * 20) / 26) % 2 && f.t > 20 ? 1 : 0, x = X(f.x + jig), y = Y(f.y);
      const under = m.floors.filter((fl) => fl.on && fl.y <= f.y + 1 && f.x > fl.x0 - 4 && f.x < fl.x1 + 4).sort((a, b) => b.y - a.y)[0]; if (under && f.state !== 'cloud') { g.globalAlpha = 0.28; disc(g, '#17101f', x, Y(under.y) + 1, Math.max(3, 9 - (f.y - under.y) * 0.05), 0.2); g.globalAlpha = 1; }
      if (f.state === 'cloud') { const drop = Math.max(0, 1 - f.t / 24), Y2 = y - Math.round(drop * 60); for (const [dx, r] of [[-9, 6], [0, 8], [9, 6]]) disc(g, INK, x + dx, Y2 + 5, r + 1, 0.8); for (const [dx, r] of [[-9, 6], [0, 8], [9, 6]]) disc(g, '#ffffff', x + dx, Y2 + 4, r, 0.75); put(img, x, Y2, false, 0); continue; }
      if (FIGHTERS[f.id].beat && f.state !== 'hang') { // a ring closes in on her feet, and turns gold on the beat
        const now = onBeat(m), b = (m.t % m.beat) / m.beat, r = now ? 12 : 12 + (1 - b) * 14, n = Math.ceil(r * 5); g.globalAlpha = now ? 1 : 0.25 + b * 0.5;
        for (let q2 = 0; q2 < n; q2++) { const a = q2 / n * 6.283; R(g, now ? '#ffd23f' : '#ff4fae', x + Math.cos(a) * r, y + Math.sin(a) * r * 0.22, now ? 2 : 1, 1); } g.globalAlpha = 1; }
      if (f.safe && f.state !== 'hang' && f.state !== 'climb' && t % 6 < 3) g.globalAlpha = 0.45;
      const white = (f.freeze > 2 && f.state === 'hurt' && t % 4 < 2) || (f.charge >= 60 && t % 6 < 3);
      put(white ? img.white : img, x, y + (bob && pose === 'stand' ? 0 : 0), f.face > 0, q, mid(f)); g.globalAlpha = 1;
      const guard = f.state === 'move' && moveOf(f).armour; if (guard && f.mt >= guard[0] && f.mt <= guard[1] && !white) { g.globalAlpha = t % 6 < 3 ? 0.3 : 0.08; put(img.white, x, y, f.face > 0, q, mid(f)); g.globalAlpha = 1; } // hits won't stop him now
      if (f.state === 'move') { const mv = moveOf(f); for (const h of mv.hits ?? []) if (f.mt >= h.from && f.mt <= h.to + 1) { streak(f, h); break; }
        if (mv.ring && f.mt > mv.hits[0].from - 3 && f.mt < mv.hits[0].to + 6) { const k = (f.mt - mv.hits[0].from + 3) / 12, rx = x + f.face * mv.ring[0], ry = Y(f.y + mv.ring[1]), up = mv.ring[1] > 24; for (let n = 0; n < 3; n++) { const r = 4 + k * 20 - n * 6; if (r > 2) ring(g, n % 2 ? '#ffe2f4' : '#ff4fae', rx, ry, r, up ? -2.4 : f.face > 0 ? -0.8 : Math.PI - 0.8, up ? -0.7 : f.face > 0 ? 0.8 : Math.PI + 0.8, 2); } }
        if (mv.cord && f.mt >= mv.cord[0] && f.mt <= mv.cord[1]) { const k = Math.sin((f.mt - mv.cord[0]) / (mv.cord[1] - mv.cord[0]) * Math.PI), L = 40 * k; for (let n = 0; n < L; n += 2) R(g, INK, x + f.face * (6 + n), Y(f.y + 10) + Math.sin(n * 0.3) * 2, 2, 1); disc(g, INK, x + f.face * (8 + L), Y(f.y + 10), 4); disc(g, '#8f93b8', x + f.face * (8 + L), Y(f.y + 10), 3); R(g, '#ffd23f', x + f.face * (4 + L) - 1, Y(f.y + 10) - 1, 3, 3); }
        if (mv.counter && f.mt >= mv.counter[0] && f.mt <= mv.counter[1]) ring(g, t % 4 < 2 ? '#ffe9a8' : '#ffffff', x, y - mid(f), 20, 0, 6.28, 1); }
      if (f.state === 'shield') { const r = 6 + (mid(f) + 5) * f.shield / 50, up = mid(f) - 2, c = f.shield < 18 ? '#ff8a7a' : '#7fe4ff'; g.globalAlpha = 0.3; disc(g, c, x, y - up, r); g.globalAlpha = 1; ring(g, c, x, y - up, r, 0, 6.28, 1); ring(g, '#ffffff', x, y - up, r - 2, -2.6, -1.6, 1); }
      if (f.state === 'broken') for (let n = 0; n < 3; n++) { const a = t * 0.1 + n * 2.1; R(g, '#ffd23f', x + Math.cos(a) * 11 - 1, y - mid(f) * 2 - 6 + Math.sin(a) * 3, 3, 1); R(g, '#ffd23f', x + Math.cos(a) * 11, y - mid(f) * 2 - 7 + Math.sin(a) * 3, 1, 3); }
      if (f.loot) { // what he's stolen, and how many goes are left
        const ly = y - 50 + Math.round(Math.sin(t * 0.08)); disc(g, INK, x, ly, 13); disc(g, '#ffd23f', x, ly, 12); disc(g, '#2f2560', x, ly, 11); g.save(); g.beginPath(); g.arc(x, ly, 11, 0, 6.3); g.clip(); SHOT[f.loot.kind]?.({ ...f.loot, life: 99, loud: true }, x + (f.loot.kind === 'note' ? 10 : 0), ly, 1); g.restore();
        for (let n = 0; n < f.loots; n++) { R(g, INK, x - f.loots * 2.5 + n * 5, ly + 12, 5, 5); R(g, '#ffd23f', x - f.loots * 2.5 + n * 5 + 1, ly + 13, 3, 3); } }
    }
  }
  const SHOT = {
    gust: (s, x, y, d) => { for (let i = 0; i < 3; i++) ring(g, i ? '#ffffff' : '#bfeaff', x - d * i * 3, y, 8 - i * 2, t * 0.4 * d + i, t * 0.4 * d + i + 4, 1); },
    spanner: (s, x, y) => { const a = t * 0.45, c = Math.cos(a), q = Math.sin(a); for (const [col, o] of [[INK, 1], ['#c6cbe0', 0]]) for (let i = -5; i <= 5; i++) R(g, col, x + c * i - 1 - o, y + q * i - 1 - o, 2 + o * 2, 2 + o * 2); for (const s2 of [-5, 5]) { disc(g, INK, x + c * s2, y + q * s2, 3); disc(g, '#e6eaf8', x + c * s2, y + q * s2, 2); } },
    wave: (s, x, y, d) => { for (let i = 0; i < 4; i++) { const H = 12 - i * 3; R(g, INK, x - d * i * 4 - 2, y + 5 - H - 1, 5, H + 1); R(g, i % 2 ? '#e8c9a0' : '#fff1d6', x - d * i * 4 - 1, y + 5 - H, 3, H); } },
    fire: (s, x, y, d) => { for (const [c, r, o] of [['#e23b50', 7, 0], ['#f5812f', 6, 0], ['#ffd23f', 4, 1], ['#fff3b0', 2, 2]]) disc(g, c, x + d * o, y + (t % 4 < 2 ? 0 : 1), r); for (let i = 1; i < 5; i++) disc(g, i % 2 ? '#f5812f' : '#e23b50', x - d * i * 4, y + Math.sin(t * 0.8 + i) * 3, 5 - i); },
    water: (s, x, y, d) => { for (const [c, r] of [['#1f6fb8', 7], ['#3fa4e6', 6]]) disc(g, c, x, y, r); disc(g, '#bff0ff', x - 2, y - 2, 2); for (let i = 1; i < 5; i++) R(g, '#7fd0ee', x - d * (6 + i * 4), y + Math.sin(t * 0.5 + i) * 4, 3, 2); },
    static: (s, x, y) => { disc(g, '#fff0a0', x, y, 5); disc(g, '#ffffff', x, y, 3); for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.28 + Math.floor(t / 3) * 1.1; for (let n = 4; n < 11; n++) R(g, n % 3 ? '#ffd23f' : '#ffffff', x + Math.cos(a + (n % 3) * 0.25) * n, y + Math.sin(a + (n % 3) * 0.25) * n, 1, 1); } },
    note: (s, x, y, d) => { for (let i = 0; i < 3; i++) ring(g, i % 2 ? '#ffe2f4' : s.loud ? '#ffd23f' : '#ff4fae', x - d * (6 + i * 4), y, 10 - i * 2, d > 0 ? -0.9 : Math.PI - 0.9, d > 0 ? 0.9 : Math.PI + 0.9, 2); },
    card: (s, x, y) => { const f2 = Math.floor(t / 3) % 2; R(g, INK, x - 4, y - 5, f2 ? 9 : 5, 11); R(g, '#fffaf0', x - 3, y - 4, f2 ? 7 : 3, 9); if (f2) { R(g, '#e23b50', x - 1, y - 2, 3, 3); R(g, '#e23b50', x, y + 1, 1, 1); } },
    speaker: (s, x, y) => { const p = m.t % m.beat < 5 ? 1 : 0; R(g, INK, x - 8 - p, y - 9 - p, 16 + p * 2, 17 + p); R(g, '#3a315f', x - 7 - p, y - 8 - p, 14 + p * 2, 15 + p); disc(g, '#ff4fae', x, y + 2, 5 + p); disc(g, INK, x, y + 2, 3); disc(g, '#ffc0e4', x, y - 5, 2); if (s.life < 40 && t % 6 < 3) R(g, '#ffffff', x - 8, y - 9, 16, 17); },
    sandbag: (s, x, y) => { if (s.wait) { if (t % 10 < 6) { const Y2 = Y(0) - 2; for (let i = 0; i < 5; i++) R(g, '#ffd23f', x - 5 + i, Y2 - 14 + i, 11 - i * 2, 1); R(g, '#ffd23f', x - 1, Y2 - 26, 3, 9); } return; } R(g, INK, x, y - 40, 1, 33); disc(g, INK, x, y + 1, 8); disc(g, '#c9a878', x, y + 1, 7); disc(g, '#e8cfa0', x - 2, y - 1, 3); R(g, INK, x - 3, y - 9, 7, 4); R(g, '#a8845a', x - 2, y - 8, 5, 3); },
  };
  function bubble(f) { // someone off the edge of the screen
    const x = X(f.x), y = Y(f.y + mid(f)); if ((x > -8 && x < w + 8 && y > -8 && y < h + 8) || f.state === 'out' || f.state === 'cloud') return;
    const bx = Math.max(18, Math.min(w - 18, x)), by = Math.max(18, Math.min(h - 18, y)), a = Math.atan2(y - by, x - bx); disc(g, INK, bx, by, 16); disc(g, TINT[f.id][2], bx, by, 15); disc(g, '#f3efff', bx, by, 13); for (let i = 0; i < 5; i++) R(g, INK, bx + Math.cos(a) * (17 + i) - (4 - i) / 1, by + Math.sin(a) * (17 + i) - (4 - i), (4 - i) * 2 + 1, (4 - i) * 2 + 1);
    g.save(); g.beginPath(); g.arc(bx, by, 13, 0, 6.3); g.clip(); g.drawImage(looks[f.i].front, bx - FOOT[0], by - FOOT[1] + mid(f) * 2 - 9); g.restore();
  }
  const draw = () => {
    if (!m) return; const s = shake > 0.5 ? Math.round(shake * 0.6) : 0; g.setTransform(1, 0, 0, 1, 0, 0); if (s) g.translate((t % 2 ? 1 : -1) * s, (t % 4 < 2 ? 1 : -1) * Math.round(s / 2));
    drawArena(g, { w, h, t: t / 60, cam, x: X, y: Y }, m, () => {
      for (const s2 of m.shots) SHOT[s2.kind]?.(s2, X(s2.x), Y(s2.y), Math.sign(s2.vx) || 1);
      fighters();
    });
    for (const b of bits) {
      const k = b.life / b.full, x = X(b.x), y = Y(b.y), c = b.colours[Math.min(b.colours.length - 1, Math.floor((1 - k) * b.colours.length))];
      if (b.star) { const r = b.star * EASE(1 - k) + 3; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.2, L = (i % 2 ? 0.6 : 1) * r; for (let d = L * (1 - k); d < L; d += 1.5) R(g, d < L * 0.5 ? '#ffffff' : b.colours[1], x + Math.cos(a) * d - 1, y + Math.sin(a) * d - 1, 2, 2); } }
      else if (b.halo) { const r = b.halo * EASE(1 - k); if (k > 0.15) ring(g, c, x, y, r, 0, 6.28, k > 0.5 ? 2 : 1); }
      else if (b.note) { R(g, INK, x - 2, y - 7, 5, 9); disc(g, c, x - 1, y, 2); R(g, c, x + 1, y - 6, 1, 6); R(g, c, x + 1, y - 6, 3, 2); }
      else if (b.round) disc(g, c, x, y, Math.max(1, Math.round(b.q * (b.shrink ? k : 0.4 + k * 0.6)))); else R(g, c, x, y, b.q, b.q);
    }
    for (const b of blasts) { const k = b.life / 44, L = 190 * EASE(1 - k * 0.6), x = X(b.x), y = Y(b.y), fat = 34 * k; for (let i = 0; i < 3; i++) { const c = b.c[2 - i], q = fat * (1 - i * 0.3); g.fillStyle = c; g.beginPath(); g.moveTo(x - Math.sin(b.a) * q, y + Math.cos(b.a) * q); g.lineTo(x + Math.cos(b.a) * L * (1 - i * 0.12), y + Math.sin(b.a) * L * (1 - i * 0.12)); g.lineTo(x + Math.sin(b.a) * q, y - Math.cos(b.a) * q); g.fill(); } for (let i = 0; i < 7; i++) { const d = L * (0.3 + i * 0.11) * (1.3 - k * 0.3), o = Math.sin(i * 2.4) * 30 * (1.1 - k); disc(g, b.c[i % 3], x + Math.cos(b.a) * d - Math.sin(b.a) * o, y + Math.sin(b.a) * d + Math.cos(b.a) * o, 4 * k + 1); } }
    m.fighters.forEach(bubble); if (flash) { g.globalAlpha = 0.35; R(g, '#ffffff', -10, -10, w + 20, h + 20); g.globalAlpha = 1; }
    g.setTransform(1, 0, 0, 1, 0, 0);
  };
  return { size, begin, tick, draw, look: (x, y) => { cam = { x, y }; }, cam: () => cam, get match() { return m; }, debug: () => { for (const f of m.fighters) { const b = body(f); g.strokeStyle = '#0ff'; g.strokeRect(X(b.x0), Y(b.y1), b.x1 - b.x0, b.y1 - b.y0); const mv = moveOf(f); for (const q of mv?.hits ?? []) if (f.mt >= q.from && f.mt <= q.to) { const o = boxOf(f, q); g.strokeStyle = '#f00'; g.strokeRect(X(o.x0), Y(o.y1), o.x1 - o.x0, o.y1 - o.y0); } } } };
}
export { newMatch, follow, SIZE, ATTACK, SPECIAL, onBeat };

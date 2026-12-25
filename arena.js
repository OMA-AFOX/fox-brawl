// What each stage looks like. behind() is everything at the back, floors() is what you stand on, front() goes over the fighters.
// v turns the match's distances into places on the screen: v.x(x, depth) and v.y(y, depth), where depth 1 moves with the fight and 0 stays put.
import { INK } from './sprites.js';
import { R, STONE, cloud, disc, layer, ledge, ring, rng, rock, sky, turf } from './scene.js';
import { SAILS, STAGES, sceneAt, signsAt, windAt, windSoon } from './stages.js';
const W = 1000, H = 860, X0 = W / 2, Y0 = 330; // the scenery is painted once on a sheet this big, with the fight's ground level at Y0
const sheet = (paint) => { const [c, g] = layer(W, H); paint(g); return c; };
const hill = (g, colour, top, amp, f, ph, bottom = H) => { for (let x = 0; x < W; x++) { const y = Math.round(top - Math.sin((x - X0) * f + ph) * amp - Math.sin((x - X0) * f * 2.7 + ph * 2) * amp * 0.35); R(g, colour, x, y, 1, bottom - y); } };
const tree = (g, x, y, q, [a, b, c] = ['#2e6b4a', '#4f9d57', '#8cc95e']) => { R(g, '#5f3327', x - 1, y - q, 2, q + 2); disc(g, a, x, y - q * 1.6, q + 1); disc(g, b, x - 1, y - q * 1.7, q); disc(g, c, x - 2, y - q * 2, Math.max(1, q >> 1)); };
const palm = (g, x, y, h, lean) => { for (let i = 0; i < h; i++) { const X = x + lean * (i / h) ** 2; R(g, INK, X - 1, y - i, 5, 1); R(g, i % 5 ? '#a8693e' : '#7a4a30', X, y - i, 3, 1); } const X = x + lean + 1, Y = y - h; for (const ink of [1, 0]) for (const [dx, dy] of [[-0.95, -0.35], [0.95, -0.35], [-0.75, -0.9], [0.75, -0.9], [-0.7, 0.25], [0.7, 0.25]]) for (let i = 0; i < 22; i++) { const px = X + dx * i, py = Y + dy * i * 0.7 + i * i * 0.04, q = i > 17 ? 2 : 4; if (ink) R(g, INK, px - 1, py - 1, 4, q + 2); else R(g, i % 4 ? (dy < 0 ? '#5fb45c' : '#3f8a50') : '#a5dc70', px, py, 2, q); } disc(g, '#7a4a30', X - 1, Y + 3, 2); };
const foxglove = (g, x, y, h) => { R(g, '#2e6b4a', x, y - h, 1, h); for (let i = 0; i < h - 6; i += 3) { const q = 2 + (i / h) * 2; R(g, INK, x - q, y - h + i - 1, q * 2 + 1, 4); R(g, i % 2 ? '#c86fd8' : '#e59af0', x - q + 1, y - h + i, q * 2 - 1, 2); } };
const island = (w, depth, stone, grass, seed, extra) => { const [c, g] = layer(w + 60, depth + 70); rock(g, c.width / 2, 54, w - 6, depth, stone, seed); turf(g, c.width / 2, 50, w, grass, seed + 3); extra?.(g, c.width / 2, 50); return c; };
const small = (w, light, mid, dark) => { const [c, g] = layer(w + 4, 16); R(g, INK, 1, 3, w + 2, 9); R(g, light, 2, 4, w, 2); R(g, mid, 2, 6, w, 3); R(g, dark, 2, 9, w, 2); return c; };
const drift = (g, v, clouds, depth, speed, ys) => clouds.forEach((c, i) => { const span = v.w + c.width + 80, x = (((i * 0.31 + 0.1) * span + v.t * speed * (1 + i * 0.3) - v.cam.x * depth) % span + span) % span - c.width; g.drawImage(c, Math.round(x), Math.round(v.y(ys[i], depth))); });

const DRAW = {
  island: () => {
    const clouds = [cloud(3, 92), cloud(8, 62), cloud(21, 120), cloud(33, 46)], plank = ledge(62), plank2 = ledge(58);
    const land = island(296, 62, ['#f2d9a0', '#dcb477', '#a97c56'], ['#ffeab8', '#f2d28d', '#cf9f5f'], 3, (g, cx, y) => { palm(g, cx - 133, y, 40, -12); palm(g, cx + 130, y, 32, 12); for (const [x, c] of [[-92, '#ff8a7a'], [22, '#fffaf0'], [98, '#ffc2d1']]) { R(g, INK, cx + x - 3, y - 3, 7, 4); R(g, c, cx + x - 2, y - 2, 5, 2); } });
    return {
      sky: [[0, '#1f7fd8'], [0.4, '#4fb4ee'], [0.75, '#a9e4f4'], [1, '#e8f7e4']],
      scenery: sheet((g) => { const r = rng(4); disc(g, '#fff6d0', 690, 110, 26); disc(g, '#ffffff', 690, 110, 22);
        for (const [x, w, h] of [[150, 190, 60], [820, 230, 78]]) { for (let i = -w / 2; i < w / 2; i++) { const q = Math.round((1 - (i / (w / 2)) ** 2) * h * (0.8 + 0.2 * Math.sin(i * 0.09))); R(g, i < 0 ? '#7cc4b0' : '#5fae9d', x + i, Y0 - 40 - q, 1, q + 6); } }
        R(g, '#2f9fd6', 0, Y0 - 40, W, H); R(g, '#46b4e2', 0, Y0 - 40, W, 30); R(g, '#bff0f7', 0, Y0 - 41, W, 1); for (let i = 0; i < 420; i++) { const y = Y0 - 38 + r() ** 1.6 * 190; R(g, i % 4 ? '#7fd0ee' : '#e8fbff', r() * W, y, 3 + (y - Y0 + 40) * 0.08 + r() * 7, 1); }
        for (const [x, s] of [[330, 1], [640, -1]]) { R(g, INK, x - 14, Y0 - 24, 29, 6); R(g, '#c98a4b', x - 13, Y0 - 24, 27, 4); R(g, INK, x, Y0 - 58, 2, 34); for (let i = 0; i < 26; i++) R(g, i % 8 < 4 ? '#ffffff' : '#ff8a7a', x + (s > 0 ? 3 : -1 - i * 0.6), Y0 - 54 + i, i * 0.6, 1); } }),
      far: (g, v) => drift(g, v, clouds, 0.15, 3, [170, 230, 120, 190]),
      floors(g, v, m) {
        g.drawImage(land, v.x(0) - land.width / 2, v.y(0) - 50); [plank, plank2].forEach((p, i) => { const f = m.floors[i + 1]; g.drawImage(p, v.x((f.x0 + f.x1) / 2) - p.width / 2, v.y(f.y) - 4); });
        const now = windAt(m.t), soon = windSoon(m.t), spin = soon ? (now ? 0.45 : 0.12) * soon : 0.03; this.a = (this.a ?? 0) + spin;
        for (const x of [-54, 56]) { const X = v.x(x), Y = v.y(0); R(g, INK, X - 2, Y - 31, 4, 31); R(g, '#fff1d6', X - 1, Y - 31, 2, 31); for (let b = 0; b < 4; b++) { const a = this.a + b * Math.PI / 2; for (let d = 0; d < 11; d++) R(g, INK, X - 2 + Math.cos(a) * d, Y - 33 + Math.sin(a) * d, 5, 5); } for (let b = 0; b < 4; b++) { const a = this.a + b * Math.PI / 2; for (let d = 1; d < 11; d++) R(g, b % 2 ? '#e23b50' : '#ffd23f', X - 1 + Math.cos(a) * d, Y - 32 + Math.sin(a) * d, 3, 3); } R(g, '#fffaf0', X - 1, Y - 32, 2, 2); if (soon && !now && Math.floor(v.t * 5) % 2) for (let i = 0; i < 5; i++) R(g, '#fffaf0', X + soon * (10 + i), Y - 50 + i, 2, 10 - i * 2); }
      },
      front(g, v, m) { const w = windAt(m.t); if (w) for (let i = 0; i < 26; i++) { const x = (((i * 97.3 + m.t * w * (4 + (i % 3))) % (v.w + 60)) + v.w + 60) % (v.w + 60) - 30, y = (i * 53) % v.h; g.globalAlpha = 0.55 * Math.abs(w); R(g, '#ffffff', x, y + Math.sin(m.t * 0.05 + i) * 4, 14 + (i % 4) * 6, 1); g.globalAlpha = 1; if (i % 4 === 0) R(g, '#8cc95e', x + 9, y + 9 + Math.sin(m.t * 0.1 + i) * 7, 3, 2); } },
    };
  },
  valley: () => {
    const clouds = [cloud(3, 110), cloud(8, 72), cloud(21, 140), cloud(33, 56)], plank = ledge(SAILS.w);
    const land = island(276, 64, STONE, undefined, 7, (g, cx, y) => { const r = rng(4); for (const [x, h] of [[-132, 26], [-125, 20], [-117, 30], [118, 24], [125, 31], [132, 19]]) foxglove(g, cx + x, y, h); for (let i = 0; i < 26; i++) { const x = cx - 108 + r() * 216 | 0; R(g, '#3f8a45', x, y - 2, 1, 3); R(g, ['#ffffff', '#ffd23f', '#f27c9b'][i % 3], x - 1, y - 3, 3, 1); } });
    const [tower, tg] = layer(80, 130); { const g = tg; for (let y = 24; y < 126; y++) { const q = 14 + (y - 24) * 0.17; R(g, INK, 40 - q - 1, y, q * 2 + 2, 1); R(g, '#f3dfbd', 40 - q, y, q * 2, 1); R(g, '#fff1d6', 40 - q, y, q * 0.7, 1); R(g, '#d6bb91', 40 + q * 0.35, y, q * 0.65, 1); } for (let i = 0; i < 22; i++) { R(g, INK, 40 - 19 + i * 0.8, 24 - i, 38 - i * 1.6, 1); R(g, i % 5 ? '#d8604a' : '#a83e38', 40 - 18 + i * 0.8, 24 - i, Math.max(0, 36 - i * 1.6), 1); } R(g, INK, 32, 100, 16, 26); R(g, '#8f5836', 33, 101, 14, 25); R(g, '#5f3327', 39, 101, 1, 25); for (const y of [44, 72]) { R(g, INK, 35, y, 10, 12); R(g, '#6fc4e8', 36, y + 1, 8, 10); R(g, INK, 39, y + 1, 1, 10); } g.globalCompositeOperation = 'source-atop'; g.globalAlpha = 0.14; R(g, '#8fd0f2', 0, 0, 80, 130); }
    return {
      sky: [[0, '#2f86e0'], [0.45, '#7cc8f4'], [0.8, '#d9f1ea'], [1, '#fff3cf']],
      scenery: sheet((g) => { const r = rng(9); disc(g, '#fff3b8', 250, 90, 30); disc(g, '#fffbe6', 250, 90, 25); for (let x = 0; x < W; x++) { const p = Math.abs((x % 170) - 85) / 85, y = Math.round(Y0 - 130 + p * 60 + Math.sin(x * 0.3) * 1.5), lit = x % 170 < 85; R(g, lit ? '#a9b9e6' : '#8fa2d8', x, y, 1, 120); if (p < 0.45) R(g, '#f4f7ff', x, y, 1, (0.45 - p) * 44 + (x * 7 % 4)); }
        hill(g, '#8fd0a0', Y0 - 66, 10, 0.011, 1); hill(g, '#79c37f', Y0 - 44, 9, 0.016, 3); for (let i = 0; i < 60; i++) tree(g, r() * W, Y0 - 36 + r() * 16, 4 + r() * 4 | 0); hill(g, '#8fd566', Y0 - 18, 7, 0.013, 5);
        for (let y = Y0 - 20; y < H; y++) { const k = (y - Y0 + 20) / 180, cx = 640 + Math.sin(k * 5) * 60 - k * 120; R(g, '#4aa6de', cx - 6 - k * 40, y, 12 + k * 80, 1); R(g, '#a8e4f5', cx - 6 - k * 40, y, 3, 1); }
        for (let i = 0; i < 26; i++) { const x = r() * W, y = Y0 - 6 + r() * 60, q = 9; if (Math.abs(x - 620) < 90) continue; R(g, INK, x - 1, y - 1, q + 2, 9); R(g, '#fff1d6', x, y, q, 7); for (let k = 0; k < 6; k++) R(g, i % 2 ? '#d8604a' : '#4a6fd0', x - 1 + k, y - k - 1, q + 2 - k * 2, 1); } for (let i = 0; i < 700; i++) R(g, i % 3 ? '#7cc552' : '#c4ee88', r() * W, Y0 + 6 + r() * 170, 1, 3); }),
      far: (g, v) => drift(g, v, clouds, 0.12, 2, [190, 240, 140, 210]),
      floors(g, v, m) {
        const X = v.x(SAILS.x), Y = v.y(SAILS.y); g.drawImage(tower, X - 40, v.y(0) - 126);
        for (let i = 0; i < 4; i++) { const f = m.floors[i + 1], tx = v.x((f.x0 + f.x1) / 2), ty = v.y(f.y) + 3, n = 52, dx = (tx - X) / n, dy = (ty - Y) / n, nx = -dy, ny = dx; for (let k = 0; k <= n; k++) R(g, INK, X + dx * k - 2, Y + dy * k - 2, 5, 5); for (let k = 0; k <= n; k++) { R(g, '#c98a4b', X + dx * k - 1, Y + dy * k - 1, 3, 3); if (k > 12 && k < 48) { const q = k % 5 === 0 ? 9 : 0; for (let s = 2; s < (q || 9); s++) if (q || s === 8) R(g, '#fff6e2', X + dx * k + nx * s, Y + dy * k + ny * s, 1, 1); } } }
        disc(g, INK, X, Y, 7); disc(g, '#ffd23f', X, Y, 5); disc(g, '#c9851f', X + 1, Y + 1, 2);
        g.drawImage(land, v.x(0) - land.width / 2, v.y(0) - 50); for (let i = 1; i < 5; i++) { const f = m.floors[i]; g.drawImage(plank, Math.round(v.x((f.x0 + f.x1) / 2) - plank.width / 2), Math.round(v.y(f.y)) - 4); }
      },
      front(g, v) { for (let i = 0; i < 12; i++) { const x = (i * 97 + v.t * (16 + (i % 4) * 5)) % (v.w + 20) - 10, y = (i * 53 + v.t * 9 + Math.sin(v.t + i) * 9) % v.h; R(g, i % 3 ? '#ffc2d1' : '#fff4d6', x, y, Math.sin(v.t * 4 + i) > 0 ? 2 : 1, 1); } },
    };
  },
  theatre: () => {
    const plank = ledge(54), stars = rng(5), cloths = [
      (g) => { sky(g, 420, 250, [[0, '#2f3a92'], [0.6, '#7a6fd0'], [1, '#f2a7b8']]); disc(g, '#ffe9a8', 300, 60, 24); disc(g, '#7a74cc', 310, 54, 21); for (const [x, y, w, h] of [[60, 120, 46, 130], [106, 150, 70, 100], [176, 96, 50, 154], [226, 160, 60, 90], [286, 130, 40, 120]]) { R(g, INK, x - 1, y - 1, w + 2, h + 1); R(g, '#a79fd0', x, y, w, h); R(g, '#cbc5ea', x, y, 5, h); for (let q = 0; q < w - 4; q += 13) { R(g, INK, x + q - 1, y - 9, 10, 9); R(g, '#a79fd0', x + q, y - 8, 8, 9); } R(g, '#ffd23f', x + w / 2 - 4, y + 26, 8, 13); } },
      (g) => { sky(g, 420, 250, [[0, '#4aa6de'], [0.7, '#bfeaf0'], [1, '#fff3cf']]); disc(g, '#fff3b8', 90, 60, 22); for (let i = 0; i < 26; i++) { const x = (i * 71) % 440 - 10, q = 22 + (i * 13) % 20, y = 252 - (i % 3) * 14; tree(g, x, y, q, i % 2 ? undefined : ['#1f5a48', '#3b8a5a', '#6fb86a']); } R(g, '#63b54a', 0, 232, 420, 20); },
      (g) => { sky(g, 420, 250, [[0, '#e8743a'], [0.5, '#ffb45a'], [1, '#ffe9a8']]); disc(g, '#fff6d0', 210, 118, 34); R(g, '#2f86b0', 0, 160, 420, 90); for (let k = 0; k < 5; k++) for (let x = -20; x < 440; x += 34) { const y = 160 + k * 19; disc(g, k % 2 ? '#4fb4d8' : '#3a98c0', x + (k % 2) * 17, y + 12, 17, 0.7); R(g, '#e8fbff', x + (k % 2) * 17 - 9, y + 1, 18, 2); } R(g, INK, 98, 150, 84, 26); R(g, '#8f5836', 100, 152, 80, 22); R(g, INK, 138, 60, 4, 92); for (let y = 0; y < 70; y++) R(g, y % 20 < 10 ? '#fff1d6' : '#e23b50', 142, 66 + y, Math.sin(y / 70 * Math.PI) * 52, 1); },
    ].map((f) => { const [c, g] = layer(420, 250); f(g); return c; });
    const [land, lg] = layer(390, 130); { const g = lg, cx = 195; for (const x of [cx - 92, cx + 92]) { disc(g, INK, x, 88, 27); disc(g, '#9a5a34', x, 88, 25); disc(g, '#4a2622', x, 88, 19); for (let a = 0; a < 8; a++) for (let q = 0; q < 22; q++) R(g, '#c98a4b', x + Math.cos(a * Math.PI / 4) * q - 1, 88 + Math.sin(a * Math.PI / 4) * q, 3, 2); disc(g, INK, x, 88, 6); disc(g, '#ffd23f', x, 88, 4); } R(g, INK, cx - 153, 49, 306, 30); R(g, '#c98a4b', cx - 152, 50, 304, 7); R(g, '#e8ae68', cx - 152, 50, 304, 2); R(g, '#8f1c3f', cx - 152, 57, 304, 21); for (let x = -152; x < 152; x += 16) { R(g, '#9a5a34', cx + x, 52, 1, 5); for (let i = 0; i < 16; i++) R(g, '#ffd23f', cx + x + i, 57 + Math.round(Math.sin(i / 16 * Math.PI) * 6), 1, 2); } R(g, '#d8304a', cx - 152, 57, 304, 1); }
    const [drape, dg] = layer(130, 420); for (let x = 0; x < 130; x++) for (let y = 0; y < 420; y += 2) { const w = 122 - Math.max(0, 60 - Math.abs(y - 270)) * 0.7; if (x > w) continue; const f = Math.sin(x * 0.42 + y * 0.004); R(dg, x > w - 2 ? '#ffd23f' : f > 0.45 ? '#ef5464' : f > -0.35 ? '#d8304a' : '#8f1c3f', x, y, 1, 2); } for (let i = 0; i < 82; i++) R(dg, i % 4 ? '#ffd23f' : '#d9912a', i, 266, 1, 7);
    return {
      sky: [[0, '#3a1538'], [0.6, '#6a2448'], [1, '#8f3a50']],
      scenery: null,
      far(g, v, m) {
        const { n, k } = m.tricks ? sceneAt(m.t) : { n: 0, k: 200 }, at = v.x(0, 0.45) - 210, y = v.y(212, 0.45), roll = k < 40 && m.t > 60 ? 1 - k / 40 : 0; g.drawImage(cloths[n], at, y); if (roll) g.drawImage(cloths[(n + 2) % 3], at, y - Math.round((1 - roll) * 250)), R(g, '#6a2448', at, y - 252, 420, 252), R(g, '#c98a4b', at - 6, y - 2 + Math.round(roll * 250) - 0, 432, 5); R(g, INK, at - 8, y - 6, 436, 7); R(g, '#ffd23f', at - 7, y - 5, 434, 4);
        for (const s of [-1, 1]) { g.save(); g.translate(v.x(s * 262, 0.7), v.y(255, 0.7)); g.scale(-s, 1); g.drawImage(drape, 0, 0); g.restore(); }
        for (let x = -240; x < 240; x++) { const X = v.x(x, 0.7), h = 24 + Math.abs(Math.sin(x * Math.PI / 60)) * 18, f = Math.sin(x * 0.5); R(g, f > 0.4 ? '#ef5464' : f > -0.4 ? '#d8304a' : '#8f1c3f', X, v.y(262, 0.7) - 40, 1, h + 40); R(g, '#ffd23f', X, v.y(262, 0.7) + h, 1, 3); }
      },
      floors(g, v, m) {
        const lx = v.x(0) - 195; g.drawImage(land, lx, v.y(0) - 50);
        for (let i = 1; i < 4; i++) { const f = m.floors[i], X = v.x((f.x0 + f.x1) / 2), Y = v.y(f.y); if (Y < -30) continue; for (const s of [-22, 22]) for (let y = Y; y > -4; y -= 4) { R(g, INK, X + s - 1, y - 4, 3, 4); R(g, y % 8 < 4 ? '#e8ae68' : '#c98a4b', X + s, y - 4, 1, 4); } g.drawImage(plank, X - plank.width / 2, Y - 4); }
        for (let x = -135; x <= 135; x += 30) { const X = v.x(x), Y = v.y(0) + 6, on = Math.sin(v.t * 9 + x) > -0.7; R(g, INK, X - 4, Y - 1, 8, 6); R(g, on ? '#fff3b0' : '#ffd23f', X - 3, Y, 6, 4); }
      },
      front(g, v, m) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.07; for (const s of [-1, 1]) { g.fillStyle = '#ffe9a8'; g.beginPath(); g.moveTo(v.x(s * 170), -10); g.lineTo(v.x(-s * 20), v.y(0)); g.lineTo(v.x(-s * 110), v.y(0)); g.fill(); } g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; },
    };
  },
  rooftops: () => {
    const NEON = [['#ff4fae', '#ffb3dc'], ['#7fe4ff', '#e2faff'], ['#ffd23f', '#fff6c8'], ['#93f07a', '#e6ffdc']];
    const land = island(268, 62, ['#6a62a4', '#4a4284', '#2f275c'], ['#8f86c8', '#5d5494', '#3d3470'], 5, (g, cx, y) => { for (const [x, w, h] of [[-118, 14, 16], [106, 18, 12]]) { R(g, INK, cx + x - 1, y - h - 1, w + 2, h + 1); R(g, '#5d5494', cx + x, y - h, w, h); R(g, '#8f86c8', cx + x, y - h, w, 2); for (let i = 3; i < h - 2; i += 3) R(g, '#3d3470', cx + x + 2, y - h + i + 1, w - 4, 1); } R(g, INK, cx - 84, y - 34, 2, 34); R(g, INK, cx - 90, y - 30, 14, 1); R(g, INK, cx - 88, y - 25, 10, 1); });
    const city = (seed, base, tint, win, n) => sheet((g) => { const r = rng(seed); for (let i = 0; i < n; i++) { const w = 34 + r() * 44 | 0, h = base + r() * 120 | 0, x = (i / n) * W + r() * 12 | 0, y = Y0 + 60 - h; R(g, tint[1], x - 1, y - 1, w + 2, H); R(g, tint[0], x, y, w, H); if (i % 3 === 0) R(g, tint[1], x + w / 2, y - 18, 1, 18); for (let yy = y + 5; yy < H; yy += 8) for (let xx = x + 4; xx < x + w - 4; xx += 7) if (r() < 0.42) R(g, win[r() * win.length | 0], xx, yy, 3, 4); } });
    const back = city(3, 150, ['#8a5cc0', '#7a4eb0'], ['#b98ae0', '#e0a0dc', '#9aa8f0'], 22), front = city(12, 70, ['#6446a8', '#523892'], ['#c79a78', '#b868b8', '#7898d8', '#a890d8'], 17);
    return {
      sky: [[0, '#3a2f9a'], [0.35, '#8a3fb8'], [0.65, '#f0609a'], [1, '#ffb07a']],
      scenery: back,
      far(g, v, m) { disc(g, '#fff0d8', v.x(-130, 0.08), v.y(190, 0.08), 17); disc(g, '#ffffff', v.x(-131, 0.08), v.y(191, 0.08), 14); },
      mid(g, v, m) { g.drawImage(front, Math.round(v.x(0, 0.4) - X0), Math.round(v.y(0, 0.4) - Y0)); const X = v.x(0, 0.4), Y = v.y(128, 0.4), beat = 1 - (m.t % m.beat) / m.beat; g.globalAlpha = 0.45 + beat * 0.55; for (const [o, c] of [[1, '#a02c78'], [0, '#ff4fae']]) for (const [a, b, c2, d] of [[-22, -20, -14, 6], [22, -20, 14, 6], [-14, 6, 0, 18], [14, 6, 0, 18], [-22, -20, -9, -8], [22, -20, 9, -8], [-9, -8, 9, -8]]) { const n = 26; for (let i = 0; i <= n; i++) R(g, c, X + a + (c2 - a) * i / n - o, Y + b + (d - b) * i / n - o, 2 + o * 2, 2 + o * 2); } g.globalAlpha = 1; },
      floors(g, v, m) {
        g.drawImage(land, v.x(0) - land.width / 2, v.y(0) - 50); const { on, next, late } = signsAt(m), flick = late && Math.floor(m.t / 5) % 2;
        for (let i = 0; i < 4; i++) { const f = m.floors[i + 1], lit = f.on && !(flick && !next.includes(i)), soon = !f.on && late && next.includes(i), X = Math.round(v.x(f.x0)), Y = Math.round(v.y(f.y)), w = f.x1 - f.x0, [c, pale] = NEON[i]; if (lit) { g.globalAlpha = 0.22; R(g, c, X - 4, Y - 4, w + 8, 16); g.globalAlpha = 1; } R(g, INK, X - 1, Y - 1, w + 2, 10); R(g, lit ? c : '#3a315f', X, Y, w, 8); R(g, lit ? pale : '#5a5088', X + 2, Y + 1, w - 4, 2); for (let q = 5; q < w - 5; q += 9) R(g, lit ? '#fffaf0' : '#4a4078', X + q, Y + 4, 5, 2); if (soon && Math.floor(m.t / 6) % 2) { R(g, c, X, Y, w, 1); R(g, c, X, Y + 7, w, 1); } }
      },
      front() {},
    };
  },
  roost: () => {
    const warm = ['#b0688c', '#f0a8a0', '#ffe0c4'], clouds = [cloud(3, 130, warm), cloud(8, 90, warm), cloud(21, 170, warm), cloud(33, 70, warm)], puff = [cloud(5, 46), cloud(7, 46), cloud(9, 40)];
    const [land, lg] = layer(360, 130); { const g = lg, cx = 180, puffs = [[-106, 74, 23], [-68, 87, 29], [-24, 94, 33], [24, 94, 33], [66, 87, 29], [104, 74, 23]]; puffs.forEach(([x, y, q]) => disc(g, INK, cx + x, y, q + 1, 0.8)); puffs.forEach(([x, y, q]) => disc(g, '#8a74b8', cx + x, y, q, 0.8)); puffs.forEach(([x, y, q]) => disc(g, '#c8b0e0', cx + x, y - 5, q * 0.86, 0.72)); puffs.forEach(([x, y, q]) => disc(g, '#f0dcf4', cx + x - 2, y - 9, q * 0.6, 0.6)); R(g, INK, cx - 131, 49, 262, 18); R(g, '#7a6cc0', cx - 130, 50, 260, 15); R(g, '#a99be8', cx - 130, 50, 260, 3); for (let x = -130; x < 130; x += 20) { R(g, INK, cx + x, 53, 1, 6); R(g, INK, cx + x + 9, 59, 1, 6); } R(g, '#5a4c9a', cx - 130, 58, 260, 1); for (const x of [-130, 122]) { disc(g, INK, cx + x + 4, 45, 5); disc(g, '#ffd23f', cx + x + 4, 45, 4); R(g, '#fff3b0', cx + x + 2, 42, 2, 2); } R(g, '#ffd23f', cx - 5, 52, 10, 5); for (const x of [-5, -1, 3]) R(g, '#ffd23f', cx + x, 50, 2, 3); }
    return {
      sky: [[0, '#4a4ab8'], [0.35, '#b070c0'], [0.65, '#ff9a90'], [0.85, '#ffd08a'], [1, '#fff0c0']],
      scenery: sheet((g) => { disc(g, '#fff6d0', 330, Y0 - 96, 38); disc(g, '#ffffff', 330, Y0 - 96, 33); const r = rng(6), T = '#6a4a98', L = '#8a68b8'; for (const [x, w, h] of [[600, 40, 92], [634, 62, 134], [690, 38, 80], [722, 28, 106]]) { const y = Y0 + 30 - h; R(g, T, x, y, w, h + 60); R(g, L, x, y, 7, h + 60); for (let q = 0; q < w - 4; q += 14) R(g, T, x + q, y - 10, 9, 11); for (let i = 0; i < 5; i++) R(g, '#ffd23f', x + 10 + r() * (w - 20), y + 16 + r() * h * 0.6, 5, 9); } for (let i = 0; i < 40; i++) { R(g, T, 665 - 20 + i / 2, Y0 + 20 - 134 - i, 40 - i, 1); } R(g, INK, 664, Y0 - 186, 2, 34); for (let i = 0; i < 14; i++) R(g, '#e23b50', 666, Y0 - 184 + i, 26 - Math.abs(7 - i), 1); for (let i = 0; i < 30; i++) { const x = i * 36, q = 30 + r() * 22; disc(g, '#c87a9a', x, Y0 + 60 + r() * 20, q + 3, 0.7); disc(g, '#ffc0a8', x, Y0 + 56 + r() * 16, q, 0.66); } R(g, '#ffc0a8', 0, Y0 + 66, W, H); }),
      far: (g, v) => drift(g, v, clouds, 0.14, 4, [210, 150, 80, 240]),
      floors(g, v, m) { const f = m.floors[0]; g.drawImage(land, Math.round(v.x((f.x0 + f.x1) / 2) - 180), v.y(0) - 50); for (let i = 1; i < 4; i++) { const p = m.floors[i], c = puff[i - 1], X = Math.round(v.x((p.x0 + p.x1) / 2)), Y = Math.round(v.y(p.y)), w = p.x1 - p.x0; for (const [dx, q] of [[-0.36, 9], [-0.12, 12], [0.14, 11], [0.36, 9]]) { disc(g, INK, X + dx * w, Y + 6, q + 1, 0.7); } for (const [dx, q] of [[-0.36, 9], [-0.12, 12], [0.14, 11], [0.36, 9]]) disc(g, '#c8b0e0', X + dx * w, Y + 6, q, 0.7); for (const [dx, q] of [[-0.36, 7], [-0.12, 9], [0.14, 9], [0.36, 7]]) disc(g, '#fff4fa', X + dx * w - 1, Y + 4, q, 0.6); R(g, INK, X - w / 2, Y - 1, w, 1); R(g, '#ffffff', X - w / 2, Y, w, 2); } },
      front(g, v) { for (let i = 0; i < 7; i++) { const x = (i * 131 + v.t * (22 + i * 3)) % (v.w + 30) - 15, y = (i * 67 + v.t * 13) % (v.h + 20) - 10; R(g, '#463b8c', x, y, 5, 1); R(g, '#7a6cd0', x + 1, y - 1, 3, 1); } },
    };
  },
};
const made = {};
export function drawArena(g, v, m, fighters) {
  const a = (made[m.stage] ??= DRAW[m.stage]());
  if (a.size !== `${v.w}x${v.h}`) { a.size = `${v.w}x${v.h}`; const [c, q] = layer(v.w, v.h); sky(q, v.w, v.h, a.sky); a.heaven = c; }
  g.drawImage(a.heaven, 0, 0); if (m.stage === 'rooftops' || m.stage === 'theatre') a.far(g, v, m);
  if (a.scenery) g.drawImage(a.scenery, Math.round(v.x(0, 0.22) - X0), Math.round(v.y(0, 0.22) - Y0));
  if (m.stage !== 'rooftops' && m.stage !== 'theatre') a.far(g, v, m); a.mid?.(g, v, m);
  a.floors(g, v, m); fighters?.(); a.front(g, v, m);
}
export { STAGES };

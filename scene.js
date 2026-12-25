// The title picture: a scrap on a floating stage, with a piece of each fighter's own world drifting behind it. All drawn in code.
import { INK, SIZE, FOOT, fighters } from './sprites.js';
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const rng = (s) => () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 1013904223 | 0) >>> 0) / 4294967296;
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const layer = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
export const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
export const disc = (g, c, cx, cy, r, squash = 1) => { g.fillStyle = c; const h = Math.round(r * squash); for (let y = -h; y <= h; y++) { const w = Math.round(Math.sqrt(1 - (y / (h + 0.5)) ** 2) * r); g.fillRect(Math.round(cx - w), Math.round(cy) + y, w * 2, 1); } };
export const ring = (g, c, cx, cy, r, from, to, thick = 1) => { g.fillStyle = c; const n = Math.ceil(r * 7); for (let i = 0; i <= n; i++) { const a = from + (to - from) * i / n; g.fillRect(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), thick, thick); } };
export const clamp = (v) => Math.min(1, Math.max(0, v));
export const cast = fighters();

const DUSK = [[0, '#2b56c4'], [0.3, '#4a93e6'], [0.58, '#8fd0f2'], [0.78, '#ffe2b0'], [0.92, '#ffb98a'], [1, '#f58f9a']];
export function sky(g, w, h, colours = DUSK) {
  const stops = colours.map(([p, c]) => [p, hex(c)]);
  const img = g.createImageData(w, h), steps = 30;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = clamp(Math.floor((y / h) * steps + BAYER[(y & 3) * 4 + (x & 3)] / 16) / steps);
    let i = 0; while (i < stops.length - 2 && p > stops[i + 1][0]) i++;
    const k = clamp((p - stops[i][0]) / (stops[i + 1][0] - stops[i][0])), q = (y * w + x) * 4;
    for (let n = 0; n < 3; n++) img.data[q + n] = stops[i][1][n] + (stops[i + 1][1][n] - stops[i][1][n]) * k;
    img.data[q + 3] = 255;
  }
  g.putImageData(img, 0, 0);
}
export function cloud(seed, w, [low, mid, top] = ['#f0b7c0', '#ffe9dc', '#ffffff']) {
  const m = Math.round(w * 0.16), h = Math.round(w * 0.42), [c, g] = layer(w + m * 2, h + 8), r = rng(seed), puffs = [];
  for (let i = 0; i < 9; i++) { const x = (i + 0.5) / 9; puffs.push([m + x * w, h - 2, Math.round((0.03 + 0.2 * Math.sin(x * Math.PI) + r() * 0.05) * w * 0.75)]); }
  puffs.forEach(([x, y, q]) => disc(g, low, x, y - q * 0.55 + 2, q));
  puffs.forEach(([x, y, q]) => disc(g, mid, x, y - q * 0.62, q));
  puffs.forEach(([x, y, q]) => disc(g, top, x + 1, y - q * 0.75 - 1, Math.round(q * 0.78)));
  g.clearRect(0, h - 1, w + m * 2, 9);
  return c;
}
/** A lump of rock hanging in the air, flat on top. `cx`, `y` is the middle of the top edge */
export function rock(g, cx, y, w, depth, [light, mid, dark], seed) {
  const r = rng(seed), edge = [];
  for (let x = 0; x < w; x++) { const u = Math.abs((x + 0.5) / w * 2 - 1); edge.push(Math.round(5 + depth * (1 - u ** 1.7) * (0.72 + 0.28 * Math.abs(Math.sin(x * 0.19 + seed))) + Math.sin(x * 0.7) * 1.2)); }
  const x0 = Math.round(cx - w / 2);
  edge.forEach((d, x) => { R(g, INK, x0 + x, y, 1, d + 1); });
  edge.forEach((d, x) => { if (!x || x === w - 1) return; const u = x / w; R(g, u < 0.3 ? light : u < 0.72 ? mid : dark, x0 + x, y, 1, d); R(g, dark, x0 + x, y + d * 0.72, 1, d * 0.28); });
  for (let i = 0; i < w * depth / 60; i++) { const x = 3 + r() * (w - 10), d = edge[x | 0], yy = y + 6 + r() * (d - 12); if (d > 14) { R(g, dark, x0 + x, yy + 1, 5, 1); R(g, light, x0 + x, yy, 4, 1); } }
}
export function turf(g, cx, y, w, colours = ['#93d65c', '#63b54a', '#3f8a45'], seed = 1) {
  const r = rng(seed), x0 = Math.round(cx - w / 2);
  R(g, INK, x0 - 1, y - 1, w + 2, 6); R(g, colours[1], x0, y, w, 5); R(g, colours[0], x0, y, w, 2);
  for (let x = 0; x < w; x += 3) { const d = 1 + (r() * 4 | 0); R(g, INK, x0 + x, y + 5, 3, d + 1); R(g, colours[1], x0 + x, y + 4, 3, d); R(g, colours[2], x0 + x + 2, y + 4, 1, d); }
}
const mist = (c, colour, a) => { const g = c.getContext('2d'); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = a; g.fillStyle = colour; g.fillRect(0, 0, c.width, c.height); return c; };
export const STONE = ['#c99a78', '#a8745e', '#7a4d50'];

/** The five worlds. Each is 84 by 84 with its ground at 50 */
const WORLDS = {
  tailwind(g) {
    rock(g, 42, 50, 62, 22, ['#f2d9a0', '#dcb477', '#a97c56'], 3); turf(g, 42, 48, 62, ['#ffeab8', '#f2d28d', '#cf9f5f'], 2);
    R(g, INK, 21, 26, 4, 22); R(g, '#a8693e', 22, 26, 2, 22);
    for (const [dx, dy] of [[-1, 0], [1, 0], [-0.8, -0.7], [0.8, -0.7]]) for (let i = 0; i < 11; i++) { const x = 23 + dx * i, y = 25 + dy * i * 0.7 + i * i * 0.07; R(g, INK, x - 1, y - 1, 3, 4); R(g, i % 3 ? '#4f9d57' : '#8cc95e', x, y, 2, 2); }
    disc(g, INK, 56, 44, 8, 0.8); disc(g, '#63b56b', 56, 44, 7, 0.8); disc(g, '#93d65c', 54, 42, 4, 0.7);
    R(g, INK, 41, 26, 3, 22); R(g, '#fff1d6', 42, 26, 1, 22);
  },
  foxglove(g) {
    rock(g, 42, 50, 66, 24, STONE, 7); turf(g, 42, 48, 66, undefined, 5);
    for (let y = 18; y < 48; y++) { const q = 6 + (y - 18) * 0.13; R(g, INK, 32 - q - 1, y, q * 2 + 2, 1); R(g, '#fff1d6', 32 - q, y, q * 2, 1); R(g, '#e0c9a6', 32 + q * 0.4, y, q * 0.6, 1); }
    for (let k = 0; k < 8; k++) { R(g, INK, 32 - 9 + k, 17 - k, 18 - k * 2, 1); R(g, '#d8604a', 32 - 8 + k, 17 - k, Math.max(0, 16 - k * 2), 1); } R(g, INK, 29, 40, 6, 8); R(g, '#8f5836', 30, 41, 4, 7); R(g, '#4a5fa8', 31, 28, 3, 4);
    for (const [x, h] of [[50, 15], [56, 20], [62, 13], [68, 17]]) { R(g, '#3f8a45', x, 48 - h, 1, h); for (let i = 0; i < h - 5; i += 3) { R(g, INK, x - 2, 47 - h + i, 5, 4); R(g, i % 2 ? '#c86fd8' : '#e59af0', x - 1, 48 - h + i, 3, 2); } }
  },
  crown(g) {
    rock(g, 42, 50, 66, 22, STONE, 11); turf(g, 42, 48, 66, undefined, 9);
    for (const x of [28, 56]) { disc(g, INK, x, 43, 6); disc(g, '#c98a4b', x, 43, 4); disc(g, '#5f3327', x, 43, 2); }
    R(g, INK, 18, 36, 48, 6); R(g, '#c98a4b', 19, 37, 46, 2); R(g, '#9a5a34', 19, 39, 46, 2);
    R(g, INK, 21, 18, 42, 19); R(g, '#2b2a68', 22, 19, 40, 17); disc(g, '#ffe9a8', 47, 25, 3); R(g, '#8d86b8', 35, 28, 5, 8); R(g, '#8d86b8', 41, 31, 5, 5);
    for (let i = 0; i < 9; i++) for (const x of [22 + i, 61 - i]) R(g, i % 3 === 0 ? '#ef5464' : i % 3 === 1 ? '#d8304a' : '#8f1c3f', x, 19, 1, 17);
    for (let y = 0; y < 9; y++) { const q = 18 + y; for (let x = -q; x < q; x++) R(g, y < 1 || x === -q || x === q - 1 ? INK : Math.floor((x / q + 1) * 4.5) % 2 ? '#ffeccd' : '#26b0a4', 42 + x, 10 + y, 1, 1); }
    for (let i = 0; i < 9; i++) { R(g, i % 2 ? '#e6c79c' : '#1f968c', 16 + i * 6, 19, 5, 3); }
  },
  neon(g) {
    rock(g, 42, 50, 66, 22, ['#5a5488', '#3d3768', '#262048'], 5); R(g, INK, 8, 46, 68, 5); R(g, '#4b4478', 9, 47, 66, 3);
    const r = rng(8); for (const [x, y, w] of [[12, 24, 13], [26, 12, 15], [42, 28, 12], [55, 17, 15]]) { R(g, INK, x - 1, y - 1, w + 2, 49 - y); R(g, '#241c4a', x, y, w, 47 - y); R(g, '#3a2f6e', x, y, 2, 47 - y); for (let yy = y + 3; yy < 44; yy += 4) for (let xx = x + 3; xx < x + w - 2; xx += 4) if (r() < 0.6) R(g, ['#ffd23f', '#ff7ac6', '#7fe4ff'][r() * 3 | 0], xx, yy, 2, 2); }
  },
  roost(g) {
    [[18, 54, 13], [32, 58, 15], [48, 59, 15], [63, 55, 13], [42, 51, 16]].forEach(([x, y, q]) => { disc(g, INK, x, y, q + 1, 0.8); });
    [[18, 54, 13], [32, 58, 15], [48, 59, 15], [63, 55, 13], [42, 51, 16]].forEach(([x, y, q]) => { disc(g, '#6f63b8', x, y, q, 0.8); }); [[18, 51, 10], [32, 52, 12], [49, 52, 12], [63, 52, 10]].forEach(([x, y, q]) => disc(g, '#a79be0', x, y, q, 0.7));
    for (const [x, y, w] of [[22, 26, 11], [51, 26, 11], [34, 14, 16]]) { R(g, INK, x - 1, y - 1, w + 2, 48 - y); R(g, '#4a3f8a', x, y, w, 46 - y); R(g, '#6d60b8', x, y, 3, 46 - y); for (let k = 0; k < w; k += 5) { R(g, INK, x + k - 1, y - 5, 5, 5); R(g, '#6d60b8', x + k, y - 4, 3, 4); } R(g, '#ffd23f', x + w / 2 - 1, y + 6, 3, 5); }
    R(g, INK, 38, 36, 8, 10); R(g, '#ffd23f', 39, 37, 6, 9); R(g, '#8f1c3f', 41, 39, 2, 7);
    R(g, INK, 41, 1, 1, 9); R(g, '#e23b50', 42, 1, 8, 4);
  },
};
export const worlds = Object.fromEntries(Object.entries(WORLDS).map(([id, paint]) => { const [c, g] = layer(84, 84); paint(g); return [id, mist(c, '#bfe0f5', 0.16)]; }));

function stage(w) {
  const [c, g] = layer(w + 8, 84), cx = w / 2 + 4, r = rng(4);
  rock(g, cx, 14, w - 6, 56, STONE, 2); turf(g, cx, 10, w, undefined, 6);
  for (let i = 0; i < w / 11; i++) { const x = 8 + r() * (w - 12) | 0, col = ['#ffffff', '#ffd23f', '#f27c9b', '#b07be0'][i % 4]; R(g, '#3f8a45', x, 8, 1, 3); R(g, col, x - 1, 7, 3, 1); R(g, col, x, 6, 1, 3); }
  return c;
}
export function ledge(w) {
  const [c, g] = layer(w + 4, 16); R(g, INK, 1, 3, w + 2, 8); R(g, '#e8ae68', 2, 4, w, 2); R(g, '#c98a4b', 2, 6, w, 2); R(g, '#8f5836', 2, 8, w, 2);
  for (let x = 12; x < w; x += 12) R(g, '#7a4a30', x, 6, 1, 4);
  for (const x of [6, w - 5]) { R(g, INK, x - 1, 2, 5, 11); R(g, '#ffd23f', x, 3, 3, 9); R(g, '#c9851f', x + 2, 3, 1, 9); }
  return c;
}

const LOOP = 7;
/** What everyone's damage has reached. The number climbs each time they're hit */
export const damage = (t) => { const n = Math.floor((t + LOOP - 1.5) / LOOP) % 5, m = Math.floor((t + 4.3) / 5.2) % 6; return { glider: 12 + n * 23, knight: 38, badger: 64, singer: 9, crow: 51 + m * 8 }; };

export function makeScene(canvas) {
  const g = canvas.getContext('2d'), clouds = [cloud(3, 92), cloud(8, 62), cloud(21, 120), cloud(33, 46)];
  let w, h, base, sw, back, ground, left, right, spots;
  const size = (W, H, floor) => {
    w = canvas.width = W; h = canvas.height = H; base = H - floor; sw = Math.min(236, W - 18);
    [back] = [layer(w, h)].map(([c, q]) => (sky(q, w, h), c)); ground = stage(sw); left = ledge(Math.round(sw * 0.24)); right = ledge(Math.round(sw * 0.22));
    spots = w > 330
      ? { tailwind: [-0.41, 0.76], foxglove: [-0.39, 0.37], roost: [0.02, 0.62], crown: [0.39, 0.32], neon: [0.42, 0.74] }
      : { tailwind: [-0.47, 0.76], neon: [0.47, 0.74], roost: [0, 0.67], foxglove: [-0.31, 0.5], crown: [0.31, 0.49] };
  };
  const put = (img, x, y, right = false, turn = 0, up = 9) => {
    g.save(); g.translate(Math.round(x), Math.round(y)); if (right) g.scale(-1, 1);
    if (turn) { g.translate(0, -up); g.rotate(turn * Math.PI / 2); g.translate(0, up); }
    g.drawImage(img, -FOOT[0], -FOOT[1]); g.restore();
  };
  const shadow = (x, y, q) => { g.globalAlpha = 0.3; disc(g, '#1f4a38', x, y + 1, q, 0.2); g.globalAlpha = 1; };
  const spark = (x, y, k) => { if (k < 0 || k > 1) return; const q = 5 + k * 12; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.2, len = (i % 2 ? 0.6 : 1) * q; for (let d = q * k; d < len; d++) R(g, d < len * 0.6 ? '#ffffff' : i % 2 ? '#ffd23f' : '#f5812f', x + Math.cos(a) * d - 1, y + Math.sin(a) * d - 1, 2, 2); } };
  /** `chosen` is the fighter with an arrow over their head */
  const draw = (t, chosen) => {
    const cx = Math.round(w / 2);
    g.drawImage(back, 0, 0);
    clouds.forEach((c, i) => { const span = w + c.width; g.drawImage(c, Math.round(((i * 0.31 + 0.12) * span + t * (1.2 + i * 0.6)) % span - c.width), Math.round(base * [0.4, 0.06, 0.68, 0.24][i])); });
    Object.entries(spots).forEach(([id, [fx, fy]], i) => {
      const x = Math.round(cx + fx * w), y = Math.round(base * fy + Math.sin(t * 0.7 + i * 1.7) * 2);
      g.drawImage(worlds[id], x - 42, y - 50);
      if (id === 'foxglove' || id === 'tailwind') { const [hx, hy, len] = id === 'foxglove' ? [x - 10, y - 32, 14] : [x, y - 25, 7]; for (let b = 0; b < 4; b++) { const a = t * (id === 'foxglove' ? 0.7 : 2.4) + b * Math.PI / 2; for (let d = 0; d < len; d++) { const px = hx + Math.cos(a) * d, py = hy + Math.sin(a) * d; R(g, INK, px - 1, py - 1, 4, 4); } for (let d = 1; d < len; d++) R(g, id === 'foxglove' ? (d % 4 ? '#fffaf0' : '#c98a4b') : b % 2 ? '#e23b50' : '#ffd23f', hx + Math.cos(a) * d, hy + Math.sin(a) * d, 2, 2); } }
      if (id === 'neon') { const on = Math.sin(t * 11) > -0.93; const c = on ? '#ff4fae' : '#7a2f66'; [[24, 4, 1, 7], [34, 4, 1, 7], [25, 5, 1, 2], [33, 5, 1, 2], [26, 7, 7, 1], [25, 11, 1, 2], [33, 11, 1, 2], [26, 13, 2, 1], [31, 13, 2, 1], [28, 14, 3, 1]].forEach(([a, b, c2, d]) => R(g, c, x - 42 + a + 4, y - 50 + b - 4, c2, d)); }
    });
    const lx = cx - Math.round(sw * 0.27), ly = base - 43, rx = cx + Math.round(sw * 0.3), ry = base - 56;
    g.drawImage(left, lx - (left.width >> 1), ly - 4); g.drawImage(right, rx - (right.width >> 1), ry - 4);
    g.drawImage(ground, cx - (ground.width >> 1), base - 10);
    const at = {};
    // Juno, singing from the left ledge
    const st = t % 3.2, singing = st < 1.9;
    put(cast.singer[singing ? 'hit' : 'stand'], lx, ly - (Math.floor(t * 4) % 2), true); at.singer = [lx, ly - 32];
    if (singing) for (let i = 0; i < 3; i++) { const k = st * 1.5 - i * 0.45; if (k > 0 && k < 1.7) ring(g, i % 2 ? '#fff0ff' : '#ff4fae', lx + 9, ly - 17, 5 + k * 15, -0.8, 0.8, 2); }
    // The badger winds up and wallops the Tailwind fox off the stage. She opens her tail and glides back
    const p = t % LOOP, bx = cx - Math.round(sw * 0.36), start = bx + 28, away = cx + sw / 2 + Math.min(20, (w - sw) / 2 - 8), land = cx - 4;
    shadow(bx, base, 9); put(cast.badger[p > 0.6 && p < 1.5 ? 'up' : p >= 1.5 && p < 2.2 ? 'hit' : 'stand'], bx, base, true); at.badger = [bx, base - 29];
    // The knight and the Crow King, sword against wings
    const kx = cx + Math.round(sw * 0.14), q = (t + 1.6) % 2.6, swing = q > 1 && q < 1.45, dodge = Math.floor((t + 1.6) / 2.6) % 2 && q > 0.95 && q < 1.9 ? Math.sin((q - 0.95) / 0.95 * Math.PI) * 20 : 0;
    const cy = base - 9 - Math.sin(t * 2.6) * 3 - dodge, crx = cx + Math.round(sw * 0.37);
    shadow(crx, base, 8); put(cast.crow[Math.floor(t * 7) % 2 ? 'up' : 'down'], crx, cy); at.crow = [crx, cy - 33];
    shadow(kx, base, 8); put(cast.knight[swing ? 'hit' : 'stand'], kx + (swing ? 4 : 0), base, true); at.knight = [kx, base - 31];
    if (swing) { const k = (q - 1) / 0.45; for (let i = 0; i < 4; i++) ring(g, i === 0 ? '#ffffff' : i < 3 ? '#bfeaff' : '#7fc4ff', kx + 2, base - 10, 25 - i * 1.6, -1.5 + k, 0.1 + k * 0.6, 2); if (!dodge) spark(crx - 7, cy - 13, k * 0.9); }
    let gx, gy = base, pose = 'stand', face = false, turn = 0;
    if (p < 1.5) gx = start;
    else if (p < 2.7) { const k = (p - 1.5) / 1.2; gx = start + (away - start) * k; gy = base - Math.sin(k * 2.2) * 84; pose = 'air'; turn = Math.floor(k * 9) % 4; for (let i = 1; i < 7; i++) { const b = k - i * 0.055; if (b > 0) disc(g, i % 2 ? '#ffffff' : '#ffe6c4', start + (away - start) * b, base - Math.sin(b * 2.2) * 84 - 12, Math.max(1, 5 - i * 0.6)); } }
    else if (p < 5.3) { const k = (p - 2.7) / 2.6; gx = away + (land - away) * k; gy = base - 68 * (1 - k) ** 0.85 - Math.sin(k * 9) * 3 * (1 - k); pose = 'glide'; }
    else if (p < 6.2) { gx = land + (start - land) * (p - 5.3) / 0.9; pose = ['runA', 'runB', 'runC', 'runD'][Math.floor(p * 12) % 4]; } else gx = start;
    if (gy === base) shadow(gx, base, 8);
    put(cast.glider[pose], gx, gy, face, turn); at.glider = [gx, gy - (pose === 'glide' ? 30 : 21)];
    spark(start - 5, base - 13, (p - 1.5) / 0.4);
    if (chosen) { const [x, y] = at[chosen], b = Math.round(y - 11 + Math.sin(t * 6) * 1.5), X = Math.round(x); for (let i = 0; i < 6; i++) { R(g, INK, X - 6 + i, b + i, 12 - i * 2 + 1, 2); } R(g, INK, X - 6, b - 1, 13, 2); for (let i = 0; i < 5; i++) R(g, '#ffd23f', X - 4 + i, b + i, 9 - i * 2, 1); }
  };
  return { size, draw };
}

// The five stages. floors[0] is the island: solid, with ledges to hang from. The rest can be jumped through from below.
// tick() is the trick each stage plays. It only uses the match's own clock and dice, so matches can be replayed.
export const EDGE = { side: 290, top: 255, bottom: -170 };
const soft = (x, y, w) => ({ x0: x - w / 2, x1: x + w / 2, y, soft: true });
const place = (fl, x, y) => { const w = (fl.x1 - fl.x0) / 2, cx = (fl.x0 + fl.x1) / 2; fl.dx = x - cx; fl.dy = y - fl.y; fl.x0 = x - w; fl.x1 = x + w; fl.y = y; };
const dice = (m) => { m.seed = (Math.imul(m.seed, 1664525) + 1013904223) >>> 0; return m.seed / 4294967296; };
const ease = (k) => k * k * (3 - 2 * k);

const WIND = 540, WARN = 100;
/** Which way the wind blows in each spell, and nothing in between */
export const windAt = (t) => { const n = Math.floor(t / WIND), k = t % WIND; return n % 2 && k > WARN ? (n % 4 === 1 ? 1 : -1) * Math.min(1, (k - WARN) / 40, (WIND - k) / 40) : 0; };
/** What the pinwheels say is coming */
export const windSoon = (t) => { const n = Math.floor(t / WIND); return n % 2 ? (n % 4 === 1 ? 1 : -1) : 0; };

export const SAILS = { x: 0, y: 84, r: 58, w: 46, every: 1500 };
const SCENES = [[[-66, 44], [66, 44], [0, 84]], [[0, 46], [-84, 72], [84, 72]], [[-40, 40], [44, 64], [-40, 92]]], SCENE = 900;
export const sceneAt = (t) => ({ n: Math.floor(t / SCENE) % 3, k: t % SCENE });
const SIGNS = [[0, 1], [2, 3], [0, 3], [1, 2]];
/** Neon signs change every eight beats, and flicker for the last two */
export const signsAt = (m) => { const bar = m.beat * 8, n = Math.floor(m.t / bar) % 4, k = m.t % bar; return { on: SIGNS[n], next: SIGNS[(n + 1) % 4], late: k > bar - m.beat * 2 }; };

export const STAGES = {
  island: {
    name: 'Windmill Island', from: 'Tailwind', beat: 27, trick: 'The wind picks up. Watch the pinwheels.',
    floors: [{ x0: -122, x1: 122, y: 0 }, soft(-66, 43, 56), soft(70, 56, 52)],
    tick(m) { m.wind = windAt(m.t) * 0.42; },
  },
  valley: {
    name: 'Foxglove Valley', from: 'Foxglove', beat: 26, trick: 'You can stand on the windmill’s sails.',
    floors: [{ x0: -112, x1: 112, y: 0 }, ...[0, 1, 2, 3].map((i) => soft(SAILS.x + Math.cos(i * Math.PI / 2) * SAILS.r, SAILS.y + Math.sin(i * Math.PI / 2) * SAILS.r, SAILS.w))],
    tick(m) { for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 - (m.t / SAILS.every) * Math.PI * 2; place(m.floors[i + 1], SAILS.x + Math.cos(a) * SAILS.r, SAILS.y + Math.sin(a) * SAILS.r); } },
  },
  theatre: {
    name: 'The Travelling Stage', from: 'The Borrowed Crown', beat: 24, trick: 'The scenery changes, and the sandbags aren’t tied on.',
    floors: [{ x0: -126, x1: 126, y: 0 }, ...SCENES[0].map(([x, y]) => soft(x, y, 50))],
    tick(m) {
      const { n, k } = sceneAt(m.t), going = SCENE - 70;
      SCENES[n].forEach(([x, y], i) => { const fl = m.floors[i + 1]; if (k === 0 && m.t > 5) { place(fl, x, 240 + i * 14); fl.dx = fl.dy = 0; } const up = m.t < 5 || (k >= 70 && k < going) ? 0 : k < 70 ? 1 - ease(k / 70) : ease((k - going) / 70); place(fl, x, y + up * 200); fl.on = up < 0.9; });
      if (k > 200 && k < going - 60 && k % 230 === 0) { const x = Math.round(-105 + dice(m) * 210); m.shots.push({ kind: 'sandbag', x, y: 215, vx: 0, vy: 0, gravity: 0.13, wait: 60, life: 220, w: 12, h: 15, dmg: 11, angle: 68, base: 42, growth: 62, owner: -1, heavy: true }); }
    },
  },
  rooftops: {
    name: 'The Rooftops', from: 'Teeth & Neon', beat: 25, trick: 'Only stand on the signs that are lit.',
    floors: [{ x0: -108, x1: 108, y: 0 }, soft(-78, 44, 44), soft(-30, 78, 44), soft(30, 44, 44), soft(78, 78, 44)],
    tick(m) { const { on } = signsAt(m); for (let i = 0; i < 4; i++) m.floors[i + 1].on = on.includes(i); },
  },
  roost: {
    name: 'The Roost', from: 'The Crow King', beat: 27, trick: 'He moves the floor, and faster if he’s losing.',
    floors: [{ x0: -106, x1: 106, y: 0 }, soft(-58, 48, 46), soft(58, 48, 46), soft(0, 88, 40)],
    tick(m) {
      const king = m.fighters.find((f) => f.id === 'crow'), losing = king && king.state !== 'out' && m.fighters.some((f) => f !== king && f.lives > king.lives);
      m.drift = (m.drift ?? 0) + (losing ? 1.9 : 1) / 900; const a = m.drift * Math.PI * 2;
      place(m.floors[0], Math.sin(a) * 44, 0); place(m.floors[1], -58 + Math.sin(a) * 14, 48 + Math.sin(a * 2) * 12); place(m.floors[2], 58 + Math.sin(a) * 14, 48 - Math.sin(a * 2) * 12); place(m.floors[3], -Math.sin(a) * 46, 88);
    },
  },
};

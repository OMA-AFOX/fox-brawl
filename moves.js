// Every fighter's numbers. Distances are art pixels, times are sixtieths of a second.
// A hit is [from, to, x, y, width, height, damage, angle, base, growth]. x is forwards from the middle of the feet, y is up.
// Angle 0 is straight ahead, 90 straight up, 270 straight down. `base` is how hard it always knocks, `growth` how much damage adds.
// `poses` is [frame, pose, quarter turns]. `end` is when they can act again.
//
// Each fighter has one idea, and every number should serve it:
//   Tailwind fox   small, fast, lives in the air and off the edge. Lots of light hits, no great finisher
//   Foxglove fox   the tip of the sword hits far harder than the rest of it, so distance is everything
//   Mortimer       huge and slow. Swings through your hits, and one of his is worth four of yours. Poor at getting back
//   Juno           holds the space in front of her with sound. Stronger on the beat, weak when you're in her face
//   The Crow King  an ordinary fighter with five jumps, until he steals your special, which he does better than you
const hit = (from, to, x, y, w, h, dmg, angle, base, growth, more) => ({ from, to, x, y, w, h, dmg, angle, base, growth, ...more });
export const FIGHTERS = {
  glider: {
    name: 'The Tailwind fox', weight: 75, run: 2.8, ground: 0.38, air: 2.3, airAccel: 0.16, gravity: 0.155, fall: 2.7, fast: 4.7, jump: 4.85, hop: 3.0, double: 4.6, glide: 150, w: 11, h: 18, rise: 80, chase: 1.3, hopper: 0.5,
    moves: {
      jab: { end: 12, poses: [[0, 'kick']], hits: [hit(2, 4, 3, 3, 14, 10, 2, 50, 22, 34)], next: 'jab2' },
      jab2: { end: 19, poses: [[0, 'tail']], hits: [hit(3, 6, 2, 2, 24, 12, 4, 34, 42, 60)] },
      side: { end: 23, charge: 4, poses: [[0, 'tuck'], [5, 'tail']], hits: [hit(6, 10, 2, 2, 28, 14, 8, 32, 46, 76)], push: [5, 2.0] },
      dash: { end: 27, poses: [[0, 'tuck', 1], [7, 'tuck', 2], [13, 'tuck', 3]], hits: [hit(4, 15, -6, 1, 19, 16, 6, 40, 50, 52)], push: [2, 3.8] },
      up: { end: 24, charge: 4, poses: [[0, 'tuck'], [4, 'tailup']], hits: [hit(5, 10, -11, 14, 24, 28, 7, 86, 34, 78)] },
      down: { end: 21, charge: 4, poses: [[0, 'low']], hits: [hit(4, 8, -8, 0, 34, 9, 6, 24, 42, 62)] },
      air: { end: 26, land: 4, poses: [[0, 'tuck', 1], [6, 'tuck', 2], [12, 'tuck', 3], [18, 'tuck']], hits: [hit(3, 18, -11, -1, 22, 20, 4, 38, 28, 62)] },
      fair: { end: 22, land: 6, poses: [[0, 'kick']], hits: [hit(4, 8, 2, 2, 19, 13, 5, 32, 36, 72)] },
      bair: { end: 26, land: 8, poses: [[0, 'tuck'], [4, 'tailback']], hits: [hit(6, 10, -28, 3, 25, 12, 8, 150, 38, 80)] },
      uair: { end: 22, land: 6, poses: [[0, 'tailup']], hits: [hit(3, 8, -10, 13, 22, 28, 6, 84, 26, 72)] },
      dair: { end: 30, land: 12, poses: [[0, 'tuck'], [6, 'stomp']], hits: [hit(8, 12, -6, -8, 12, 12, 8, 270, 20, 74), hit(13, 18, -6, -6, 12, 10, 4, 50, 24, 56)] },
      sp: { name: 'Gust', end: 30, poses: [[0, 'tuck'], [7, 'tail']], shot: { at: 9, kind: 'gust', x: 14, y: 9, vx: 3.6, vy: 0, life: 36, w: 14, h: 16, dmg: 2, angle: 12, base: 62, growth: 12 } },
      sideSp: { name: 'Tail Spin', end: 36, land: 12, once: true, float: [0, 26], poses: [[0, 'tuck', 1], [4, 'tuck', 2], [8, 'tuck', 3], [12, 'tuck'], [16, 'tuck', 1], [20, 'tuck', 2], [24, 'tail']], push: [4, 4.0], hits: [hit(5, 8, -11, 0, 24, 19, 2, 20, 30, 4), hit(10, 13, -11, 0, 24, 19, 2, 20, 30, 4), hit(15, 18, -11, 0, 24, 19, 2, 20, 30, 4), hit(21, 25, -6, 0, 30, 19, 4, 34, 48, 68)] },
      upSp: { name: 'Updraft', end: 25, land: 8, once: true, poses: [[0, 'tuck'], [4, 'glide']], lift: [4, 5.5], hits: [hit(4, 7, -10, 2, 20, 26, 3, 88, 62, 8), hit(12, 17, -12, 12, 24, 22, 4, 78, 34, 62)] },
      downSp: { name: 'Dive', end: 44, land: 14, dive: [7, 2.4, 5.4], poses: [[0, 'tuck', 1], [6, 'stomp']], hits: [hit(8, 40, -8, -6, 17, 16, 8, 42, 40, 66, { bounce: 4.2 })] },
    },
  },
  knight: {
    name: 'The Foxglove fox', weight: 100, run: 2.0, ground: 0.25, air: 1.6, airAccel: 0.1, gravity: 0.185, fall: 3.2, fast: 4.8, jump: 4.8, hop: 3.1, double: 4.5, glide: 0, w: 14, h: 27, rise: 72, chase: 0.9, hopper: 0.25,
    // `tip` is how far away the target has to be for the point of the sword to be what hits them
    moves: {
      jab: { end: 18, poses: [[0, 'slash']], hits: [hit(4, 6, 4, 8, 27, 9, 4, 48, 24, 40, { tip: 24 })], next: 'jab2' },
      jab2: { end: 26, poses: [[0, 'raise'], [5, 'slash']], hits: [hit(6, 9, 3, 4, 30, 17, 6, 36, 42, 66, { tip: 25 })] },
      side: { end: 34, charge: 7, poses: [[0, 'raise'], [9, 'slash']], hits: [hit(10, 14, 4, 3, 33, 18, 11, 32, 46, 80, { tip: 27 })] },
      dash: { end: 33, poses: [[0, 'slash']], hits: [hit(6, 12, 4, 5, 29, 11, 8, 36, 48, 60, { tip: 25 })], push: [4, 3.0] },
      up: { end: 33, charge: 6, poses: [[0, 'low'], [7, 'raise']], hits: [hit(8, 13, -17, 20, 34, 28, 9, 88, 34, 78)] },
      down: { end: 29, charge: 6, poses: [[0, 'low']], hits: [hit(7, 10, -6, 0, 40, 9, 8, 22, 44, 62, { tip: 26 })] },
      air: { end: 33, land: 8, poses: [[0, 'slash'], [8, 'slash', 1], [13, 'slash', 2], [18, 'slash', 3]], hits: [hit(5, 18, -19, -1, 38, 32, 7, 40, 28, 70)] },
      fair: { end: 34, land: 12, poses: [[0, 'raise'], [6, 'slash']], hits: [hit(8, 12, 2, 2, 33, 23, 9, 34, 38, 82, { tip: 26 })] },
      bair: { end: 33, land: 11, poses: [[0, 'air'], [6, 'back']], hits: [hit(8, 12, -34, 8, 31, 11, 10, 149, 40, 84, { tip: 26 })] },
      uair: { end: 30, land: 10, poses: [[0, 'low'], [5, 'raise']], hits: [hit(6, 12, -16, 22, 32, 26, 8, 85, 26, 72)] },
      dair: { end: 38, land: 15, poses: [[0, 'raise'], [10, 'stab']], hits: [hit(11, 15, -5, -14, 11, 22, 12, 270, 20, 78)] },
      sp: { name: 'Dipped Tail', end: 34, poses: [[0, 'low'], [9, 'tail']], shots: [
        { at: 11, kind: 'fire', x: 16, y: 11, vx: 2.7, vy: 0, life: 40, w: 12, h: 12, dmg: 7, angle: 40, base: 32, growth: 58 },
        { at: 11, kind: 'water', x: 16, y: 11, vx: 3.5, vy: 0, life: 32, w: 14, h: 12, dmg: 2, angle: 10, base: 80, growth: 16 },
        { at: 11, kind: 'static', x: 16, y: 11, vx: 2.2, vy: 0, life: 44, w: 13, h: 13, dmg: 4, angle: 80, base: 26, growth: 8, numb: 26 }] },
      sideSp: { name: 'Sunthorn', end: 46, land: 18, once: true, float: [0, 24], poses: [[0, 'raise'], [10, 'slash']], push: [10, 5.0], hits: [hit(11, 22, 2, 6, 32, 12, 10, 34, 46, 76, { tip: 26 })] },
      upSp: { name: 'Rising Slash', end: 36, land: 14, once: true, helpless: true, poses: [[0, 'low'], [5, 'raise'], [18, 'raise', 1], [22, 'raise', 2], [26, 'raise', 3]], lift: [6, 6.0], hits: [hit(6, 11, -6, 6, 28, 30, 8, 76, 46, 58), hit(13, 24, -15, 14, 30, 26, 4, 66, 32, 58)] },
      downSp: { name: 'Stand Firm', end: 40, poses: [[0, 'guard']], counter: [4, 26], fallSlow: true },
      riposte: { end: 28, poses: [[0, 'raise'], [3, 'slash']], hits: [hit(4, 9, -8, 0, 46, 30, 10, 34, 54, 76)] },
    },
  },
  singer: {
    name: 'Juno', weight: 88, run: 2.1, ground: 0.24, air: 1.65, airAccel: 0.1, gravity: 0.15, fall: 2.5, fast: 4.2, jump: 4.6, hop: 2.9, double: 4.3, glide: 0, w: 12, h: 28, rise: 74, beat: 1.45, chase: 0.5, hopper: 0.2, far: true,
    moves: {
      jab: { end: 20, poses: [[0, 'point']], hits: [hit(6, 8, 4, 10, 17, 9, 3, 50, 26, 34)], next: 'jab2' },
      jab2: { end: 26, poses: [[0, 'kick']], hits: [hit(6, 9, 4, 4, 24, 11, 4, 34, 46, 52)] },
      side: { end: 38, charge: 6, poses: [[0, 'tuck'], [9, 'hit']], ring: [12, 19], hits: [hit(11, 16, 8, 2, 38, 26, 9, 31, 44, 76)] },
      dash: { end: 34, poses: [[0, 'kick']], hits: [hit(6, 14, 2, 2, 24, 13, 6, 40, 48, 52)], push: [3, 3.0] },
      up: { end: 34, charge: 5, poses: [[0, 'low'], [7, 'up']], ring: [-2, 40], hits: [hit(8, 14, -17, 24, 34, 34, 8, 88, 34, 78)] },
      down: { end: 33, charge: 5, poses: [[0, 'low']], ring: [0, 5], hits: [hit(9, 14, -32, 0, 64, 12, 7, 26, 46, 58)] },
      air: { end: 34, land: 8, poses: [[0, 'tuck', 1], [6, 'tuck', 2], [12, 'tuck', 3], [18, 'tuck']], hits: [hit(6, 19, -13, 0, 26, 28, 5, 38, 30, 64)] },
      fair: { end: 34, land: 12, poses: [[0, 'hit']], ring: [12, 16], hits: [hit(9, 13, 7, 3, 32, 24, 7, 33, 40, 74)] },
      bair: { end: 31, land: 10, poses: [[0, 'tuck'], [5, 'tailback']], hits: [hit(7, 11, -27, 7, 24, 12, 8, 149, 40, 80)] },
      uair: { end: 32, land: 10, poses: [[0, 'up']], ring: [-2, 40], hits: [hit(8, 13, -15, 24, 30, 32, 7, 85, 26, 74)] },
      dair: { end: 37, land: 14, poses: [[0, 'tuck'], [9, 'stomp']], hits: [hit(11, 15, -7, -9, 14, 14, 8, 270, 18, 74)] },
      sp: { name: 'Long Note', end: 33, poses: [[0, 'tuck'], [7, 'hit']], shot: { at: 9, kind: 'note', x: 16, y: 13, vx: 3.1, vy: 0, life: 78, w: 9, h: 18, dmg: 6, angle: 32, base: 38, growth: 44 } },
      sideSp: { name: 'Mic Drop', end: 44, land: 18, once: true, poses: [[0, 'tuck'], [9, 'lasso']], hits: [hit(11, 14, 8, 9, 24, 11, 4, 40, 40, 50), hit(15, 20, 32, 7, 24, 15, 11, 32, 46, 86)], cord: [10, 22] },
      upSp: { name: 'High Note', end: 38, land: 14, once: true, helpless: true, poses: [[0, 'low'], [6, 'up']], ring: [0, 8], lift: [7, 5.9], hits: [hit(7, 11, -14, -8, 28, 32, 4, 84, 58, 20), hit(13, 18, -14, -8, 28, 34, 4, 70, 38, 58)] },
      downSp: { name: 'Speaker', end: 36, poses: [[0, 'low'], [10, 'point']], shot: { at: 12, kind: 'speaker', x: 13, y: 12, vx: 0.5, vy: 1, gravity: 0.15, life: 210, w: 14, h: 14, rest: true, reach: 26, dmg: 4, angle: 48, base: 46, growth: 38 } },
    },
  },
  crow: {
    name: 'The Crow King', weight: 104, run: 1.85, ground: 0.2, air: 1.85, airAccel: 0.115, gravity: 0.125, fall: 2.2, fast: 4.2, jump: 4.0, hop: 2.6, double: 3.7, flaps: 5, glide: 0, w: 15, h: 28, rise: 62, chase: 1, hopper: 0.4, thief: 1.6,
    moves: {
      jab: { end: 19, poses: [[0, 'peck']], hits: [hit(5, 7, 4, 10, 19, 10, 4, 48, 24, 40)], next: 'jab2' },
      jab2: { end: 26, poses: [[0, 'wingfwd']], hits: [hit(6, 9, 3, 4, 24, 15, 5, 35, 42, 62)] },
      side: { end: 34, charge: 7, poses: [[0, 'up'], [8, 'wingfwd']], hits: [hit(9, 13, 3, 2, 32, 23, 12, 31, 46, 82)] },
      dash: { end: 34, poses: [[0, 'peck']], hits: [hit(6, 14, 0, 4, 22, 17, 7, 38, 48, 56)], push: [4, 3.1] },
      up: { end: 34, charge: 7, poses: [[0, 'down'], [7, 'up']], hits: [hit(8, 14, -21, 16, 42, 26, 8, 88, 34, 78)] },
      down: { end: 32, charge: 7, poses: [[0, 'down']], hits: [hit(8, 11, -24, 0, 48, 14, 8, 24, 44, 60)] },
      air: { end: 34, land: 8, poses: [[0, 'down'], [8, 'up'], [16, 'down']], hits: [hit(5, 18, -20, 1, 40, 28, 8, 38, 32, 70)] },
      fair: { end: 33, land: 12, poses: [[0, 'peck']], hits: [hit(8, 11, 3, 4, 26, 17, 10, 33, 40, 82)] },
      bair: { end: 34, land: 11, poses: [[0, 'stand'], [6, 'wingback']], hits: [hit(8, 12, -30, 5, 27, 16, 10, 149, 40, 84)] },
      uair: { end: 30, land: 10, poses: [[0, 'down'], [5, 'up']], hits: [hit(6, 11, -18, 20, 36, 24, 8, 86, 26, 72)] },
      dair: { end: 40, land: 15, poses: [[0, 'up'], [9, 'talons']], hits: [hit(10, 14, -8, -9, 16, 14, 11, 270, 20, 78)] },
      sp: { name: 'Marked Cards', end: 36, poses: [[0, 'down'], [8, 'wingfwd']], shot: { at: 10, kind: 'card', fan: [0.9, 0, -0.9], x: 13, y: 14, vx: 3.2, vy: 0, life: 34, w: 8, h: 8, dmg: 2, angle: 40, base: 24, growth: 34 } },
      sideSp: { name: 'Swoop', end: 46, land: 18, once: true, float: [0, 28], poses: [[0, 'up'], [9, 'swoop', 3]], push: [9, 4.4], hits: [hit(10, 26, -6, 4, 28, 18, 9, 34, 48, 70)] },
      upSp: { name: 'Big Flap', end: 34, land: 14, once: true, poses: [[0, 'down'], [6, 'up'], [12, 'down'], [16, 'up']], lift: [6, 4.8], hits: [hit(6, 12, -22, -2, 44, 26, 6, 82, 44, 56)] },
      downSp: { name: 'Finders Keepers', end: 32, land: 14, poses: [[0, 'up'], [8, 'wingfwd']], hits: [hit(8, 13, 2, 0, 30, 25, 9, 42, 50, 44, { steal: true })] },
    },
  },
  badger: {
    name: 'Mortimer', weight: 146, run: 1.7, ground: 0.18, air: 1.2, airAccel: 0.07, gravity: 0.23, fall: 4.0, fast: 5.6, jump: 4.9, hop: 3.4, double: 4.5, glide: 0, w: 20, h: 26, rise: 64, chase: 0.25, hopper: 0.12, heavy: true,
    moves: {
      jab: { end: 22, poses: [[0, 'punch']], hits: [hit(5, 8, 4, 5, 22, 14, 8, 46, 28, 44)], next: 'jab2' },
      jab2: { end: 33, poses: [[0, 'wind'], [8, 'swing']], hits: [hit(9, 12, 6, 5, 27, 15, 9, 34, 48, 70)] },
      side: { end: 44, charge: 9, armour: [5, 16], poses: [[0, 'wind'], [12, 'swing']], hits: [hit(13, 17, 4, 0, 36, 27, 19, 31, 44, 64)] },
      dash: { end: 42, armour: [4, 14], poses: [[0, 'punch']], hits: [hit(8, 16, 2, 2, 23, 22, 12, 36, 54, 62)], push: [6, 3.0] },
      up: { end: 42, charge: 9, armour: [5, 12], poses: [[0, 'low'], [10, 'over']], hits: [hit(11, 16, -17, 22, 34, 28, 17, 88, 36, 68)] },
      down: { end: 46, charge: 9, armour: [6, 14], poses: [[0, 'wind'], [13, 'slam']], hits: [hit(14, 17, 2, 0, 32, 15, 15, 30, 48, 66), hit(14, 17, -24, 0, 26, 9, 9, 150, 44, 58)] },
      air: { end: 36, land: 9, armour: [3, 14], poses: [[0, 'tuck', 1], [8, 'tuck', 2], [16, 'tuck', 3], [24, 'tuck']], hits: [hit(6, 20, -18, -1, 36, 30, 12, 40, 36, 76)] },
      fair: { end: 44, land: 18, poses: [[0, 'wind'], [13, 'swing']], hits: [hit(14, 18, 3, -2, 34, 29, 16, 33, 44, 68)] },
      bair: { end: 40, land: 15, poses: [[0, 'air'], [9, 'elbow']], hits: [hit(11, 15, -29, 5, 25, 16, 14, 148, 44, 80)] },
      uair: { end: 40, land: 14, poses: [[0, 'low'], [9, 'over']], hits: [hit(10, 15, -16, 22, 32, 27, 13, 86, 30, 70)] },
      dair: { end: 52, land: 24, poses: [[0, 'wind'], [16, 'slam']], hits: [hit(17, 22, -6, -12, 30, 22, 17, 270, 28, 82)] },
      sp: { name: 'Spanner', end: 44, poses: [[0, 'wind0'], [13, 'punch']], shot: { at: 15, kind: 'spanner', x: 15, y: 20, vx: 2.6, vy: 2.6, gravity: 0.12, life: 90, w: 10, h: 10, dmg: 7, angle: 42, base: 36, growth: 42 } },
      sideSp: { name: 'Coming Through', end: 56, land: 24, once: true, armour: [4, 30], poses: [[0, 'wind'], [15, 'swing']], push: [8, 3.2], hits: [hit(15, 28, 2, 1, 32, 23, 15, 34, 52, 74)] },
      upSp: { name: 'Going Up', end: 42, land: 20, once: true, helpless: true, armour: [3, 12], poses: [[0, 'low'], [7, 'over']], lift: [8, 6.0], hits: [hit(8, 13, -16, 8, 33, 36, 12, 80, 46, 60), hit(14, 26, -13, 22, 27, 24, 5, 74, 32, 56)] },
      downSp: { name: 'Groundworks', end: 56, land: 28, dive: [14, 0, 5.8], quake: true, armour: [6, 30], poses: [[0, 'wind'], [14, 'slam']], hits: [hit(15, 50, -11, -8, 30, 20, 15, 290, 34, 60, { air: true })] },
    },
  },
};
/** The wave Mortimer sends along the ground when Groundworks lands */
export const WAVE = { kind: 'wave', x: 18, y: 5, vx: 2.7, vy: 0, life: 24, w: 14, h: 12, dmg: 8, angle: 48, base: 54, growth: 48, ground: true };

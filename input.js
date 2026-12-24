// Turns keyboards, controllers and thumbs into the buttons fight.js understands.
import { ATTACK, DOWN, JUMP, LEFT, RIGHT, SHIELD, SPECIAL, UP } from './fight.js';
const ONE = { ArrowLeft: LEFT, ArrowRight: RIGHT, ArrowUp: UP, ArrowDown: DOWN, KeyA: LEFT, KeyD: RIGHT, KeyW: UP, KeyS: DOWN, Space: JUMP, KeyJ: ATTACK, KeyK: SPECIAL, KeyL: SHIELD, KeyZ: ATTACK, KeyX: SPECIAL, KeyC: SHIELD, ShiftLeft: SHIELD, ShiftRight: SHIELD };
const LEFT_HALF = { KeyA: LEFT, KeyD: RIGHT, KeyW: UP, KeyS: DOWN, Space: JUMP, KeyF: ATTACK, KeyG: SPECIAL, KeyH: SHIELD };
const RIGHT_HALF = { ArrowLeft: LEFT, ArrowRight: RIGHT, ArrowUp: UP, ArrowDown: DOWN, ShiftRight: JUMP, Enter: JUMP, Comma: ATTACK, Period: SPECIAL, Slash: SHIELD, Numpad1: ATTACK, Numpad2: SPECIAL, Numpad3: SHIELD, Numpad0: JUMP };
export const HELP = { one: [['Move', 'Arrows or WASD'], ['Jump', 'Space, or tap up. Again in the air to jump twice'], ['Attack', 'J or Z'], ['Special', 'K or X'], ['Shield', 'L, C or Shift']], two: [['', 'Player 1', 'Player 2'], ['Move', 'WASD', 'Arrows'], ['Jump', 'Space or W', 'Enter or up'], ['Attack', 'F', ', or numpad 1'], ['Special', 'G', '. or numpad 2'], ['Shield', 'H', '/ or numpad 3']] };
const held = new Set(), tapped = [new Set(), new Set()]; let maps = [], touch = 0, tap = 0, active = false; // a tap can be over before the match looks, so it's kept until it has been seen once
const upSince = [0, 0], upUsed = [false, false];
addEventListener('keydown', (e) => { if (e.ctrlKey || e.metaKey || e.altKey) return; if (active && maps.some((m) => e.code in m)) e.preventDefault(); if (!e.repeat) tapped.forEach((s) => s.add(e.code)); held.add(e.code); });
addEventListener('keyup', (e) => held.delete(e.code)); addEventListener('blur', () => held.clear());
export function listen(on, people = 1) { active = on; held.clear(); tapped.forEach((s) => s.clear()); touch = tap = 0; maps = people > 1 ? [LEFT_HALF, RIGHT_HALF] : [ONE]; }
export const setTouch = (bits) => { tap |= bits & ~touch; touch = bits; };
const pads = () => [...(navigator.getGamepads?.() ?? [])].filter((p) => p?.connected);
export const padCount = () => pads().length;
export const padStart = () => pads().some((p) => p.buttons[9]?.pressed);
function readPad(p) { const [x, y] = p.axes, b = (i) => p.buttons[i]?.pressed; return (x < -0.4 || b(14) ? LEFT : 0) | (x > 0.4 || b(15) ? RIGHT : 0) | (y < -0.5 || b(12) ? UP : 0) | (y > 0.5 || b(13) ? DOWN : 0) | (b(0) ? ATTACK : 0) | (b(1) ? SPECIAL : 0) | (b(2) || b(3) ? JUMP : 0) | (b(4) || b(5) || b(6) || b(7) ? SHIELD : 0); }
/** The buttons one person is holding. Call once for every step of the match */
export function read(who) {
  let k = 0; for (const [code, bit] of Object.entries(maps[who] ?? {})) if (held.has(code) || tapped[who].has(code)) k |= bit; tapped[who].clear();
  // Tapping up jumps, unless it's quickly followed by an attack: then it was the start of an upward one
  if (k & UP) { if (!upSince[who]) upUsed[who] = false; upSince[who]++; if (k & (ATTACK | SPECIAL)) upUsed[who] = true; if (upSince[who] > 3 && !upUsed[who]) k |= JUMP; } else { if (upSince[who] && upSince[who] <= 3 && !upUsed[who]) k |= JUMP; upSince[who] = 0; }
  const all = pads(), mine = maps.length > 1 ? (all.length > 1 ? all[who] : who === 1 ? all[0] : null) : all[0]; if (mine) k |= readPad(mine);
  if (who === 0) { k |= touch | tap; tap = 0; }
  return k;
}

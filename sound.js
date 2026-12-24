// Effects are made on the spot. The music is in music/, made by music/tunes.py.
const LENGTH = { theme: 59.73333, island: 57.6, valley: 55.46667, theatre: 51.2, rooftops: 53.33333, roost: 57.6 };
let fixed = -99, ctx, out, fx, band, song = null, now = null, quiet = false; const files = new Map();
try { quiet = localStorage.getItem('fox-brawl-quiet') === '1'; } catch {}
export const isQuiet = () => quiet;
export function mute(on) { quiet = on; try { localStorage.setItem('fox-brawl-quiet', on ? '1' : '0'); } catch {} if (out) out.gain.setTargetAtTime(on ? 0 : 1, ctx.currentTime, 0.02); }
/** Browsers only allow sound after a press, so call this from one */
export function wake() {
  if (!ctx) { const A = window.AudioContext ?? window.webkitAudioContext; if (!A) return; ctx = new A(); out = ctx.createGain(); out.gain.value = quiet ? 0 : 1; const squash = ctx.createDynamicsCompressor(); squash.threshold.value = -12; out.connect(squash).connect(ctx.destination); fx = ctx.createGain(); fx.gain.value = 0.5; band = ctx.createGain(); band.gain.value = 0.5; fx.connect(out); band.connect(out); if (song) { const s = song; song = null; music(s); } }
  if (ctx.state === 'suspended') ctx.resume();
}
const fetchTune = (name) => { if (!files.has(name)) files.set(name, fetch(new URL(`./music/${name}.mp3`, import.meta.url)).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((b) => ctx.decodeAudioData(b)).catch(() => { files.delete(name); return null; })); return files.get(name); };
const stop = (t = 0.25) => { if (!now) return; const n = now; now = null; n.gain.gain.setTargetAtTime(0, ctx.currentTime, t / 3); setTimeout(() => { try { n.source.stop(); } catch {} }, t * 1000 + 200); };
function play(name, buffer, from) { const source = ctx.createBufferSource(), gain = ctx.createGain(); source.buffer = buffer; if (LENGTH[name]) { source.loop = true; source.loopStart = 0.5; source.loopEnd = 0.5 + LENGTH[name]; } source.connect(gain).connect(band); source.start(0, 0.5 + from); now = { source, gain, name, zero: ctx.currentTime - from }; }
/** Each file has half a second of overlap at both ends, so it repeats without a gap */
export async function music(name, from = 0) { if (song === name) return; song = name; if (!ctx) return; stop(); if (!name) return; const buffer = await fetchTune(name); if (buffer && song === name) play(name, buffer, from); }
export const load = (name) => { if (ctx) fetchTune(name); };
/** Keeps the tune in step with the match, `t` seconds in, because Juno needs the beat */
export async function follow(name, t) {
  if (!t) fixed = -99;
  if (!ctx || ctx.state !== 'running') return; if (song === name && now?.name === name) { const late = ctx.currentTime - now.zero - t; if (Math.abs(late) < 0.06 || ctx.currentTime - fixed < 10) return; } // a slow computer drifts, and skipping every second would sound worse than being late
  fixed = ctx.currentTime;
  const known = files.get(name); song = name; const buffer = await (known ?? fetchTune(name)); if (!buffer || song !== name) return; const at = ctx.currentTime; if (now?.name === name && Math.abs(at - now.zero - t) < 0.06) return; stop(0.05); play(name, buffer, t % LENGTH[name]);
}
export const pauseAll = (on) => { if (ctx) on ? ctx.suspend() : ctx.resume(); };
export const duck = (on) => { if (ctx) band.gain.setTargetAtTime(on ? 0.14 : 0.5, ctx.currentTime, 0.05); };

let hiss;
function tone(type, a, b, dur, vol = 0.3, wait = 0) { const t = ctx.currentTime + wait, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, b), t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g).connect(fx); o.start(t); o.stop(t + dur + 0.02); }
function noise(from, to, dur, vol = 0.3, wait = 0, q = 0.8) { if (!hiss) { hiss = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } const t = ctx.currentTime + wait, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = hiss; s.loop = true; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); s.connect(f).connect(g).connect(fx); s.start(t, Math.random()); s.stop(t + dur + 0.02); }
const FX = {
  swing: () => noise(700, 1900, 0.09, 0.16), special: () => { noise(500, 2400, 0.16, 0.18); tone('triangle', 300, 520, 0.12, 0.1); },
  jump: () => tone('square', 260, 520, 0.1, 0.07), double: () => tone('square', 380, 760, 0.1, 0.07), land: (h) => noise(h ? 260 : 400, 120, 0.09, h ? 0.4 : 0.16), skid: () => noise(1600, 900, 0.08, 0.06), dodge: () => noise(1800, 600, 0.13, 0.13), glide: () => noise(500, 1100, 0.25, 0.1),
  hit: (k) => { const p = Math.min(1, k / 130); noise(1700 - p * 900, 260, 0.08 + p * 0.16, 0.45 + p * 0.45); tone('square', 230 - p * 90, 60, 0.09 + p * 0.2, 0.22 + p * 0.2); if (p > 0.6) { tone('sawtooth', 110, 32, 0.4, 0.35); noise(3000, 500, 0.3, 0.3, 0.02); } },
  beat: () => { tone('triangle', 880, 1320, 0.18, 0.16); tone('triangle', 1320, 1760, 0.16, 0.1, 0.05); }, block: () => { tone('square', 520, 380, 0.07, 0.14); noise(2400, 1200, 0.07, 0.2); }, break: () => { for (let i = 0; i < 5; i++) tone('square', 900 - i * 130, 300, 0.14, 0.14, i * 0.05); },
  counter: () => { tone('triangle', 1560, 1560, 0.4, 0.22); tone('triangle', 2330, 2330, 0.3, 0.12); noise(4000, 2500, 0.1, 0.2); }, steal: () => [660, 880, 1100, 1320].forEach((f, i) => tone('square', f, f, 0.07, 0.09, i * 0.05)), charged: () => tone('square', 990, 1480, 0.16, 0.12), quake: () => { tone('sine', 120, 34, 0.4, 0.7); noise(300, 80, 0.35, 0.5); },
  shot: (k) => ({ gust: () => noise(400, 1500, 0.3, 0.25), spanner: () => tone('triangle', 700, 1000, 0.1, 0.12), fire: () => noise(300, 1400, 0.25, 0.3), water: () => { tone('sine', 420, 900, 0.14, 0.2); noise(900, 400, 0.2, 0.15); }, static: () => { for (let i = 0; i < 4; i++) tone('sawtooth', 1500 + i * 300, 300, 0.04, 0.09, i * 0.035); }, note: () => { tone('sawtooth', 659, 659, 0.28, 0.08); tone('triangle', 988, 988, 0.28, 0.14); }, speaker: () => tone('sine', 180, 90, 0.12, 0.3), card: () => [0, 1, 2].forEach((i) => noise(2600, 3600, 0.05, 0.13, i * 0.03)) })[k]?.(),
  boom: () => tone('sine', 130, 45, 0.2, 0.6), clink: () => tone('triangle', 1800, 1200, 0.08, 0.12), thud: () => { tone('sine', 110, 40, 0.2, 0.5); noise(500, 150, 0.14, 0.3); }, grab: () => tone('square', 440, 660, 0.06, 0.08), bounce: () => { noise(600, 150, 0.12, 0.4); tone('sine', 150, 60, 0.12, 0.3); },
  out: () => { noise(200, 2600, 0.5, 0.7); tone('sawtooth', 900, 60, 0.7, 0.35); tone('sine', 90, 28, 0.8, 0.8); }, count: () => tone('square', 440, 440, 0.14, 0.14), go: () => { tone('square', 880, 880, 0.35, 0.16); tone('square', 1320, 1320, 0.35, 0.09); }, move: () => tone('square', 520, 560, 0.04, 0.06), pick: () => { tone('square', 660, 660, 0.05, 0.09); tone('square', 990, 990, 0.09, 0.09, 0.05); }, back: () => tone('square', 500, 330, 0.09, 0.08),
};
export const sound = (name, arg) => { if (ctx && !quiet && ctx.state === 'running') FX[name]?.(arg); };

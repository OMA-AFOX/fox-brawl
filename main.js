import { cast, damage, makeScene } from './scene.js';
import { ORDER } from './sprites.js';
import { frame } from './window.js';
const FIGHTERS = {
  glider: ['The Tailwind fox', 'Light and quick, and very hard to get rid of. She opens her tail and glides back.', 'Windmill Island, where the wind changes sides'],
  knight: ['The Foxglove fox', 'A sword, and a tail that picks up whatever it’s dipped in. Mind the fire.', 'Foxglove Valley, on the sails of a windmill'],
  badger: ['Mortimer', 'Slow, heavy, and he brought his own mallet. From The Borrowed Crown.', 'The travelling stage, where the scenery drops in'],
  singer: ['Juno', 'Lead singer of Teeth & Neon. Fights from a distance, and on the beat.', 'The rooftops, where the signs light up in time'],
  crow: ['The Crow King', 'Loses in every game he’s in, and has decided it’s the rules. Flies, sulks and cheats.', 'The Roost, where he moves the floor if he’s losing'],
};
const $ = (id) => document.getElementById(id), canvas = $('stage'), box = $('box'), root = document.body.style;
const scene = makeScene(canvas), calm = matchMedia('(prefers-reduced-motion: reduce)');
let px = 3, chosen = null;
const STILL = 3.55, CROP = [34, 37]; // the moment shown when things shouldn't move, and the size of a portrait

const numbers = {};
const picks = ORDER.map((id) => {
  const b = document.createElement('button'), pic = document.createElement('canvas'), n = numbers[id] = document.createElement('span');
  [pic.width, pic.height] = CROP; pic.getContext('2d').drawImage(cast[id].front, -11, -10);
  b.type = 'button'; b.setAttribute('aria-label', FIGHTERS[id][0]); b.setAttribute('aria-pressed', 'false'); n.ariaHidden = 'true'; b.append(pic, n);
  b.onclick = () => choose(chosen === id ? null : id);
  $('picks').append(b);
  return b;
});
$('picks').onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); picks[(picks.indexOf(document.activeElement) + d + picks.length) % picks.length].focus(); } };
function choose(id) {
  chosen = id;
  picks.forEach((b, i) => b.setAttribute('aria-pressed', String(ORDER[i] === id)));
  const [name, line, home] = FIGHTERS[id] ?? ['Under construction', 'Five fighters from five worlds, and one small stage to knock each other off.', null];
  $('name').textContent = name; $('line').textContent = line; $('home').textContent = home ? `Home: ${home}.` : 'Pick a fighter to meet them.';
  paint(STILL);
}
const paint = (t) => {
  scene.draw(calm.matches ? STILL : t, chosen);
  Object.entries(damage(calm.matches ? STILL : t)).forEach(([id, n]) => { const s = `${n}%`; if (numbers[id].textContent !== s) { numbers[id].textContent = s; numbers[id].style.color = n > 90 ? '#ff8a7a' : n > 45 ? '#ffd23f' : '#fffaf0'; } });
};
// Whole pixels only, so the art stays sharp on every screen
function fit() {
  const dpr = devicePixelRatio || 1, W = innerWidth * dpr, H = innerHeight * dpr, tall = innerHeight >= innerWidth;
  const s = Math.max(1, Math.floor(Math.min(W / (tall ? 194 : 380), H / (tall ? 345 : 268))));
  px = s / dpr; const w = Math.ceil(W / s), h = Math.ceil(H / s), text = Math.max(16, px * 9);
  root.setProperty('--px', `${px}px`); root.setProperty('--text', `${text}px`);
  const bw = Math.min(w - 8, 268), bh = Math.ceil(CROP[1] + 17 + (text * (tall ? 4.9 : 4)) / px);
  Object.assign(box.style, { width: `${bw * px}px`, height: `${bh * px}px`, backgroundImage: `url(${frame(bw, bh, 'Blue').toDataURL()})` });
  scene.size(w, h, bh + 5 + (tall ? Math.round(h * 0.12) : 20));
  canvas.style.width = `${w * px}px`; canvas.style.height = `${h * px}px`;
  const img = document.querySelector('h1 img'), size = () => { img.style.width = `${img.naturalWidth * px}px`; };
  img.complete && img.naturalWidth ? size() : 0; img.onload = size;
  root.setProperty('--logo', tall ? `${Math.round(h * 0.09) * px}px` : `${5 * px}px`);
  paint(STILL);
}
addEventListener('resize', fit); fit(); choose(null);
let last = 0;
requestAnimationFrame(function tick(now) { requestAnimationFrame(tick); if (calm.matches || now - last < 32) return; last = now; paint(now / 1000); });

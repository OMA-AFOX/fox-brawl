// The fighters. Heads and bodies are drawn as rows of letters, in the style of The Borrowed Crown. Arms, legs and tails
// are drawn from a few points, so each fighter can be their own size and still have every pose. Everyone faces left.
// Distances are pixels from the point between the feet: x to the right, y upwards as a negative number.
export const INK = '#17101f';
/** Where a fighter's feet are inside each baked picture, which is SIZE by SIZE */
export const SIZE = 104, FOOT = [52, 70];
export const ORDER = ['glider', 'knight', 'badger', 'singer', 'crow'];

const CAST = {
  // Small and slight: mostly ears, scarf and an enormous tail
  glider: {
    colours: { k: INK, o: '#ee7d2b', O: '#b9481c', l: '#ffab57', B: '#5a2a22', c: '#fff0d8', C: '#d9ab85', e: '#17101f', t: '#35c4b4', T: '#147a7c', n: '#ee7d2b', N: '#b9481c', m: '#6b3328', M: '#3e1a18' },
    front: [
      '..o..........o..', '..oO........Oo..', '..oBo......oBo..', '..oBBooooooBBo..', '..ollooooooooO..', '..oloooooooooO..', '..ooeeooooeeoO..', '..cceeooooeecC..', '...cccckkcccC...', '....cCccccCC....',
      '....tttttttT....', '...oTttttTTOO...', '...oOcccctTOO...', '...mOccccctTM...', '....ooooooOO....', '....ooO..oOO....', '...mmM....mMM...'],
    head: { at: [-10, -19], rows: ['.......o...o....', '......oO..oO....', '......oBo.oBo...', '.....oloooooOo..', '....oloooooooO..', '....ooeeoooooO..', '...oooeeooccOO..', 'kocccoooocccO...', '.ccccccccccC....', '...CcccccCC.....'] },
    body: { at: [-4, -10], rows: ['.ttttttT', 'tTttttTT', 'ccooooOO', 'cccoooO.', '.ccoooO.', '..oooO..'] },
    hip: [0, -5], leg: [2, 'n', 'N', 'm', 'M', 3], shoulder: [-1, -8], arm: [2, 'O', 'O', 'm'], tail: [1.12, 4.6], extra: [[4, -9, ['ttt..', 'Tttt.', '..TTt', '....T']]],
  },
  // Broad shoulders, a thick ruff, a heavy muzzle and a steel shoulder plate
  knight: {
    colours: { k: INK, o: '#eef3ff', O: '#9fb0d6', l: '#ffffff', B: '#6f80b4', c: '#ffffff', C: '#c0cbe6', e: '#2f7bff', t: '#35c4b4', T: '#147a7c', b: '#3f6fd0', D: '#24408c', y: '#ffd23f', Y: '#c9851f', s: '#eef2ff', S: '#98a2c4', n: '#3a4a86', N: '#232c5c', m: '#8f5836', M: '#54301f' },
    front: [
      '..o............o..', '..oo..........oo..', '..oBo........oBo..', '..oBBo......oBBo..', '..oBBooooooooBBO..', '..ollooooooooooO..', '..olooooooooooOO..', '..oOOOooooooOOOO..', '.oookeooooooekooO.', 'oooooooccccooooOOO', 'ooccccccccccccoOOO', '.oocccckkkkcccoOO.', '..oocccckkccccOO..', '...CCccccccccCC...',
      '..ssttttttttttbD..', '.ssssTttttttTbbDD.', 'sssSSbTTttTTbbbDDD', 'ssSSbbbbTTbbbbbDDD', 'sSSbbbyyyybbbbDDDD', '.bbbbbyyyybbbbDDD.', '.mmDbbbyybbbbDmmM.', '.mmMbbbbbbbbbDmmM.', '..mMmmmyyyymmMMM..', '....bbbttttbDD....', '....bbbttttbDD....', '....nnnN..nnNN....', '....mmmM..mmMM....', '...mmmmM..mmmMM...'],
    head: { at: [-11, -29], rows: ['.......o....o.....', '.......oo...oo....', '......oBo..oBo....', '......oBBooBBo....', '.....llooooooooO..', '....lloooooooooO..', '....OOOooooooooOO.', '...ooekooooooooOOO', '..oooeeooolooloOOO', 'kkccooooooclooooOO', 'kccccccccccoolooOO', '.ccccccccccoooOOO.', '...CCccccoooOOOO..', '.......CooOOO.....'] },
    body: { at: [-7, -17], rows: ['..ttttttttt...', '.tTttttttTbDD.', 'bbTTttTTbbbDDD', 'bbyybbbbbbbDDD', 'byyyybbbbbbDDD', 'bbyybbbbbbDDD.', '.bbbbbbbbbDDD.', '.mmmyymmmmMM..', '.bbtttbbbbDD..', '.bbtttbbbDDD..', '..btttbbbDD...'] },
    hip: [0, -7], leg: [3, 'n', 'N', 'm', 'M', 4], shoulder: [2, -14], arm: [3, 'b', 'D', 'm'], plate: ['.ssss.', 'sssssS', 'ssssSS', 'sSSSSS', '.YYYY.'], tail: [1, 6.4],
  },
  // Tall and narrow: long ears, a pink fringe, a ponytail, a cropped jacket and big boots
  singer: {
    colours: { ...{ k: INK, o: '#f2553d', O: '#a8262c', l: '#ff8a6a', B: '#5a1626', c: '#fff0ea', C: '#dba9a4', e: '#0a7f70', p: '#ff4fae', P: '#b3246f', w: '#fdf9ff', W: '#bdb2d8', n: '#5b2a6a', N: '#351342', m: '#ff4fae', M: '#a8246c', y: '#ffd23f', x: '#4b4468' }, Y: '#c9851f' },
    front: [
      '...o..........o...', '...oo........oo...', '..ooB........Boo..', '..oBB........BBo..', '..oBBo......oBBo..', '..oBBpppppppppBo..', '..opppppppppppPO..', '..ppppPoooooopPO..', '..pPooooooooooOO..', '..ooeeooooooeeOO..', '..cceeooooooeecC..', '...ccccckkccccC...', '....cCcccccccC....', '.....CCCCCCCC.....',
      '.....wwppppWW.....', '....wwwpPPpwWW....', '...wwwwwppwwwWW...', '...wwWwwppwwWwW...', '...wwWwwppwwWwW...', '...ppW.oooo.WpP...', '...oo.yyyyyY.OO...', '......nnnnnN......', '.....nnnnnnNN.....', '.....nnN..nNN.....', '.....nnN..nNN.....', '.....nnN..nNN.....', '....mmmM..mmMM....', '....mmmM..mmMM....', '...mmmmM..mmmMM...'],
    head: { at: [-10, -30], rows: ['........o....o..', '........oo...oo.', '.......ooB..oBo.', '.......oBB..oBB.', '.......oBBo.oBBo', '....pppppppppBO.', '..ppppppppppppO.', '.pppPpppooooopO.', '.pP.ooooooooooO.', '....oeeoooooooO.', '...ooeeooooocO..', 'kocccooooocccO..', '.cccccccccccC...', '...CccccccC.....'] },
    body: { at: [-4, -17], rows: ['.wwwwwWW.', 'wpwwwwwWW', 'pwwwwwwWW', 'pwwwwwwWW', '.pppppPP.', '..ooooO..', '.yyyyyY..', '.nnnnnNN.', '.nnnnnNN.'] },
    hip: [0, -10], leg: [3, 'n', 'N', 'm', 'M', 5], shoulder: [1, -15], arm: [2, 'w', 'W', 'o'], tail: [0.9, 2.9], hair: true,
  },
  // Built like a wardrobe, with the head sunk into the shoulders
  badger: {
    colours: { k: '#33313f', K: '#1d1b28', w: '#fdfaf0', W: '#c6c2cf', s: '#8f93a8', S: '#5c5f78', e: '#fffaf0', g: '#5cad5c', G: '#2f6e4a', l: '#93d47e', y: '#ffd23f', x: '#a9adbf', X: '#71758e', n: '#4b9653', N: '#2a6044', m: '#7a4a30', M: '#432719', h: '#c98a4b', H: '#8f5836', i: '#dfe4f4' },
    front: [
      '......ss........ss......', '.....sSSs......sSSs.....', '.....sSkkwwwwwwkkSs.....', '......wkkwwwwwwkkW......', '.....wwkkkwwwwkkkwW.....', '.....wwkkkwwwwkkkwW.....', '.....wwkekwwwwkekwW.....', '...xxwwkkkwwwwkkkwWXX...', '..xxxwwwkkwwwwkkwwWXXX..', '.xxxxwwwwkkKKkkwwwWXXXX.', '.xxxxxWwwwKKKKwwwWXXXXX.', 'xxxxxxxWWwwwwwwWWXXXXXXX', 'xxxxlgxxWWWWWWXXXgGXXXXX', 'xxxxlgxxxxxxxxxXXgGXXxXX', 'xxxXlgxxxxxxxxxXXgGXxxXX', 'xxxXlggggggggggggGGXxxXX', 'xxxXlgygggggggggyGGXxxXX', '.xxXlggggggggggggGGXxxX.', '.xxXlgggglllllggGGGXxxX.', '.kkKlggggGGGGGggGGGXkkK.', '.kkKlgggggggggggGGGXkkK.', '.....gggggggggggGGG.....', '.....nnnnnnNNnnnnNN.....', '.....nnnnN....nnnNN.....', '....mmmmmM....mmmmMM....', '....mmmmmM....mmmmMM....'],
    head: { at: [-15, -27], rows: ['.........ss.....', '........sSSs....', '....wwwkkSSs....', '...wwwkkkkwww...', '..wwwkkkkkwwwW..', '..wwkkkkkkwwwW..', '..wkkekkkwwwwW..', '.wwkkkkkwwwwWW..', 'KwwwkkkwwwwwWW..', 'KwwwwwwwwwwWW...', '..WWwwwwwWWW....', '....WWWWWW......'] },
    body: { at: [-10, -23], rows: ['.......xxxxxX.......', '.....xxxxxxxxXX.....', '....xxxxxxxxxxXXX...', '...xxxxxxxxxxxxXXX..', '..xxxlgxxxxxxxxXXX..', '..xxxlggxxxxxxxXXXX.', '.xxxxlggxxxxxxxXXXX.', '.xxxxxlggxxxxxxXXXX.', '.xxlggggggggxxxXXXX.', '.xllgggggggggxxXXX..', '.lggygggggggggGXXX..', '.lggggggggggggGGX...', '.lggllllgggggGGG....', '.lggGGGGggggGGGG....', '.lgggggggggGGGG.....', '..ggggggggGGGG......', '..nnnnnnnNNNN.......'] },
    hip: [-2, -7], leg: [5, 'n', 'N', 'm', 'M', 6], shoulder: [2, -18], arm: [4, 'x', 'X', 'k'], tail: null,
  },
  // Upright and pompous: a huge collar, a barrel chest and folded wings that trail behind
  crow: {
    colours: { ...{ u: '#463b8c', U: '#7a6cd0', d: '#271f57', a: '#b3a8f5', y: '#ffc53d', Y: '#c9781f', w: '#fffaf0', W: '#bcb4cc', e: '#17101f', r: '#e23b50', R: '#9a1c3f', q: '#ff7d77', g: '#fff0a0', x: '#35c4b4', n: '#463b8c', N: '#271f57', m: '#e09a2c', M: '#9c5c18' }, l: '#fff3b0' },
    front: [
      '.....y..y..y......', '.....yl.y.Yy......', '.....ylyyyYy......', '.....yryxyrY......', '.....YYYYYYY......', '.....uUUuuuud.....', '....uUaUUuuuud....', '....uUUuuuuuud....', '....uddduudddd....', '....uuwwuuwwud....', '....uuweuuewud....', '....uuwwyywwud....', '.....uuyyyYud.....', '.....duuyYuud.....',
      '.wwwwwwduudwwwWWW.', 'wwWwwwwwwwwwwwWwWW', '.uuwwyywwwwyywWud.', 'uUuurryyyyyrrRRuud', 'uUuuqrrrgYrrrRRuud', 'uUuuqrrrYYrrrRRuud', 'uUuuqrrrrrrrrRRuud', 'uUuuqrrrgYrrrRRuud', 'uUuuqrrrYYrrrRRuud', 'uUuuqrrrrrrrrRRuud', 'uUuuqrrrgYrrrRRudd', 'uuuuurrrYYrrRRuudd', '.uuuuurrrrrRRuudd.', '..uud..rrRR..udd..', '......mm..MM......', '......mm..MM......', '....mmmm..MMMM....'],
    head: { at: [-10, -31], rows: ['.....y..y..y..', '.....yl.y.Yy..', '.....ylyyyYy..', '.....yryxyrY..', '.....YYYYYYY..', '.....uUUuuuud.', '....UUaUUuuuud', '....UUUuuuuuud', '...dddduuuuuud', '....wwuuuuuudd', '..yyweuuuuuudd', 'yyyyyuuuuuudd.', '.YYYYuuuuudd..', '....duuuuudd..'] },
    body: { at: [-8, -18], rows: ['..wwwwwwwwWW........', '.wwWwwwwwwWWW.......', '..wwwwWwwWuUud......', '..qryyrruUuuudd.....', '.qrrgYrRuUuuuuud....', '.qrrYYrRuUuuuuudd...', '.qrrrrrRuuuuuuudd...', '.qrrgYrRuUuuuuudd...', '.qrrYYrRuuuuuuuudd..', '.qrrrrrRuuuuuuuudd..', '.qrrgYrRuuuuuuuddd..', '..rrrrrRRuuuuuuddd..', '..rrrrRRR.uuuuudddd.', '...rrRRR....uudddddd', '....ddd........ddddd'] },
    hip: [-2, -5], leg: [1, 'm', 'M', 'm', 'M', 5], shoulder: [2, -13], arm: null, tail: null,
  },
};

const WINGS = {
  up: [['uu........', 'Uuu.......', 'UUuu......', 'aUUuu.....', 'aaUUuuu...', '.aaUUuuuu.', '..aUUuuuuu', '..duUUuuuu', '...dduuuuu', '....dddduu', '......dddd'], -19, -28],
  down: [['......uuuu', '...uuUUUuu', '.uUUUUuuuu', 'uaaUUuuuuu', 'aaUUuuuudd', '.dduuuddd.', '..ddddd...', '...d.d....'], -18, -17],
};
const mirror = (rows, swap = { U: 'u', a: 'U' }) => rows.map((r) => [...r].reverse().map((c) => swap[c] ?? c).join(''));
const SWORD = { rows: ['..sssssssssssy..', 'sssSSSSSSSSSSYmm', '.SSSSSSSSSSSSYmm', '.............y..'], grip: [14, 1.5] }, SWORD_UP = { rows: ['.s..', '.ss.', 'ssS.', 'ssS.', 'ssS.', 'ssS.', 'ssS.', 'ssS.', 'ssS.', 'ssS.', 'ssS.', 'yyyy', '.mm.', '.mm.'], grip: [1.5, 12] }, SWORD_DOWN = { rows: [...['.mm.', 'yyyy'], ...Array(10).fill('ssS.'), '.sS.', '.s..'], grip: [1.5, 0] };
const MALLET = { rows: ['.iiiiii..........', 'iiixxxxX.........', 'iixxxxxX.........', 'iixxxxxX.........', 'ixxxxxxXhhhhhhhhh', 'ixxxxxxXHHHHHHHHH', 'ixxxxxxX.........', 'ixxxxxXX.........', 'ixxxxXXX.........', '.XXXXXX..........'], grip: [15, 4.5] };
const MALLET_UP = { rows: ['.iiiiiiiii..', 'iiixxxxxxxX.', 'iixxxxxxxxX.', 'ixxxxxxxxXX.', 'ixxxxxxxxXX.', 'xxxxxxxXXXX.', '.XXXXXXXXX..', ...Array(10).fill('....hhH.....')], grip: [5, 15] };
const MIC = { rows: ['.xx', 'xxx', 'xxy', '..y'], grip: [2, 3] }, MIC_UP = { rows: ['.xx.', 'xxxx', '.xx.', '.yy.'], grip: [1.5, 3] }, SPANNER = { rows: ['i..i', 'ii.i', '.ii.', '.ii.', '.ii.'], grip: [1.5, 4] };
const DOME = ['..........ooooooo..........', '.......oollooooooooO.......', '.....ooollooooooooooOO.....', '...ooooollooooooooooooOO...', '..cooooollooooooooooooOOc..', '.cccoooooOoooooOooooooOOcC.', '.cccooooO..oooo.OoooooOOcC.', 'ccC..oOO...ooO....OOOO..CCc'];

// ---- Poses. Feet are measured from between the feet, in leg lengths, so they suit everyone. Hands are pixels from the shoulder.
const STAND = { feet: [[-0.35, 0], [0.4, 0]] };
const POSE = {
  stand: STAND, runA: { feet: [[-1.1, 0.12], [1.15, 0.42]], lean: -2, drop: 0, tail: 'stream', hands: [[3, 5], [-5, 3]] }, runB: { feet: [[-0.1, 0], [0.75, 0.62]], lean: -2, drop: -1, tail: 'stream', hands: [[0, 6], [-1, 6]] }, runC: { feet: [[1.15, 0.42], [-1.1, 0.12]], lean: -2, drop: 0, tail: 'stream', hands: [[-5, 3], [3, 5]] }, runD: { feet: [[0.75, 0.62], [-0.1, 0]], lean: -2, drop: -1, tail: 'stream', hands: [[-1, 6], [0, 6]] },
  air: { feet: [[-0.55, 0.45], [0.7, 0.2]], tail: 'low', hands: [[-4, 0], [4, 1]] }, crouch: { feet: [[-0.75, 0], [0.85, 0]], drop: 0.62, tail: 'low', hands: [[-3, 3], [3, 3]] }, tuck: { feet: [[-0.6, 0.55], [0.1, 0.45]], tail: 'rest', hands: [[-4, 3], [-2, 4]] }, hurt: { feet: [[-1, 0.7], [-0.4, 0.35]], lean: 2, tail: 'stream', hands: [[-6, -2], [-5, 2]] }, hang: { feet: [[0.05, -0.12], [0.45, 0]], tail: 'low', hands: [[-4, -9], [-2, -9]] },
  brace: { feet: [[-0.95, 0], [0.95, 0]], drop: 0.2 }, kick: { feet: [[-2.3, 0.75], [0.35, 0]], lean: 2, tail: 'rest', hands: [[3, 3], [4, 1]] }, stomp: { feet: [[-0.12, -0.2], [0.3, -0.1]], tail: 'up', hands: [[-5, -4], [5, -4]] },
};
const with_ = (base, more) => ({ ...POSE[base], ...more });
const FOXY = { tail: with_('brace', { tail: 'fwd', hands: [[4, 2], [5, 0]], lean: 1 }), tailup: with_('brace', { tail: 'up', hands: [[-4, 3], [4, 3]] }), tailback: with_('air', { tail: 'back', hands: [[-5, 1], [-4, 3]] }), low: with_('crouch', { tail: 'sweep', hands: [[-2, 4], [4, 3]] }) };
const OWN = {
  glider: { ...FOXY, glide: with_('air', { feet: [[-0.3, 0.05], [0.5, 0.15]], tail: 'dome', hands: [[-3, 3], [3, 2]] }) },
  knight: {
    ...FOXY, stand: { ...STAND, hands: [[-12, 5], [2, 6]], hold: SWORD_UP }, runA: { ...POSE.runA, hold: { ...SWORD, back: true }, hands: [[5, 5], [-5, 3]] }, runB: { ...POSE.runB, hold: { ...SWORD, back: true }, hands: [[4, 6], [-3, 5]] }, runC: { ...POSE.runC, hold: { ...SWORD, back: true }, hands: [[4, 5], [-1, 5]] }, runD: { ...POSE.runD, hold: { ...SWORD, back: true }, hands: [[5, 6], [-3, 4]] },
    slash: with_('brace', { hands: [[-9, 1], [3, 4]], hold: SWORD, lean: -1 }), raise: with_('brace', { hands: [[1, -9], [-3, 3]], hold: SWORD_UP }), back: with_('air', { hands: [[8, 2], [-4, 3]], hold: { ...SWORD, back: true } }), stab: with_('tuck', { hands: [[-3, 6], [-1, 5]], hold: SWORD_DOWN, tail: 'up' }), guard: with_('crouch', { hands: [[-12, 2], [-3, 4]], hold: SWORD_UP }), low: with_('crouch', { hands: [[-8, 5], [4, 4]], hold: SWORD }), air: with_('air', { hands: [[-12, 1], [4, 1]], hold: SWORD_UP }),
  },
  singer: { ...FOXY, stand: { ...STAND, hands: [[-5, 6], [3, 8]], hold: MIC }, hit: with_('brace', { hands: [[-6, -1], [-4, 3]], hold: MIC, lean: -1 }), point: with_('brace', { hands: [[-11, 1], [4, 4]], hold: MIC, lean: -1 }), up: with_('brace', { hands: [[-3, -13], [4, 4]], hold: MIC_UP }), lasso: with_('brace', { hands: [[-10, 1], [4, 0]], lean: -2 }) },
  badger: {
    stand: { ...STAND, hands: [[-6, 8], [4, 9]] }, wind: with_('brace', { hands: [[9, -3], [5, 0]], hold: MALLET_UP, lean: 2 }), swing: with_('brace', { hands: [[-8, 3], [-6, 4]], hold: MALLET, lean: -2 }), over: with_('brace', { hands: [[-5, -9], [-3, -8]], hold: MALLET_UP }), slam: with_('crouch', { hands: [[-8, 7], [-5, 7]], hold: MALLET, lean: -2 }), low: with_('crouch', { hands: [[4, 2], [2, 3]], hold: MALLET_UP }), punch: with_('brace', { hands: [[-15, 1], [5, 3]], lean: -3 }), elbow: with_('air', { hands: [[13, 2], [-5, 3]] }), wind0: with_('brace', { hands: [[9, -4], [-5, 3]], hold: SPANNER, lean: 2 }),
  },
  crow: {
    stand: { ...STAND }, up: { front: true, wings: 'up' }, down: { front: true, wings: 'down' }, air: with_('air', { side: ['down', 4, 1] }), peck: with_('brace', { headBy: [-6, 5], side: ['up', 3, 5], lean: -1 }), wingfwd: with_('brace', { fore: ['down', -1, 1] }), wingback: with_('air', { side: ['down', 7, 0] }), talons: { front: true, wings: 'up', claws: true }, swoop: with_('stomp', { side: ['up', 2, 6] }), hurt: with_('hurt', { side: ['up', 2, 4] }), hang: with_('hang', { side: ['up', 2, 2] }),
  },
};
OWN.badger.up = OWN.badger.wind; OWN.badger.hit = OWN.badger.swing; OWN.knight.hit = OWN.knight.slash;
export const posesOf = (id) => ['front', ...Object.keys({ ...POSE, ...OWN[id] })];

function draw(id, name, colours) {
  const f = CAST[id], a = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  const dot = (x, y, c) => { const X = Math.round(x) + FOOT[0], Y = Math.round(y) + FOOT[1]; if (a[Y] && X >= 0 && X < SIZE) { if (!colours[c]) throw new Error(`No colour for ${c} on ${id}`); a[Y][X] = colours[c]; } };
  const stamp = (rows, x, y) => rows.forEach((row, j) => [...row].forEach((c, i) => c !== '.' && dot(x + i, y + j, c)));
  /** Weapons get their own dark edge, so they show up in front of fur the same colour */
  const edged = (rows, x, y) => { rows.forEach((row, j) => [...row].forEach((c, i) => { if (c !== '.') for (const [q, r] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if ((rows[j + r]?.[i + q] ?? '.') === '.') { const X = Math.round(x + i + q) + FOOT[0], Y = Math.round(y + j + r) + FOOT[1]; if (a[Y]?.[X]) a[Y][X] = INK; } })); stamp(rows, x, y); };
  const line = (x0, y0, x1, y1, w, c, shade) => { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.6)); for (let k = 0; k <= n; k++) for (let i = 0; i < w; i++) for (let j = 0; j < w; j++) dot(Math.round(x0 + (x1 - x0) * k / n - w / 2) + i, Math.round(y0 + (y1 - y0) * k / n - w / 2) + j, i >= w - Math.max(1, w >> 1) + (w > 2 ? 1 : 0) || w === 1 && shade === c ? shade : c); };
  const p = name === 'front' ? {} : { ...POSE[name], ...OWN[id][name] };
  const [, hy] = f.hip, L = -hy, drop = Math.round(Math.abs(p.drop ?? 0) < 1 ? (p.drop ?? 0) * L : p.drop), lean = Math.round((p.lean ?? 0)), hx = f.hip[0], [w, c, shade, m, M, boot] = f.leg, thin = w === 1;
  const front = () => stamp(f.front, -(f.front[0].length >> 1), -f.front.length);
  if (name === 'front') { if (f.tail) tail('front', 0, 0); if (f.hair) stamp(['.oo', '.ooo', '..ooO', '..ooO', '...oO', '...oO', '..ooO', '..oO', '.oO'], 6, -25); front(); return a; }
  if (p.wings) { const [rows, x, y] = WINGS[p.wings]; stamp(rows, x, y); stamp(mirror(rows), -x - rows[0].length, y); front(); if (p.claws) stamp(['.mm..m....mm..m.', 'mm..mm....m..mm.', '...mm......mm...'], -8, -1); return a; }
  const leg = (foot, far) => {
    const fx = hx + foot[0] * Math.max(L, 5) + (far ? 1 : 0), fy = -foot[1] * L, x0 = hx + (far ? w * 0.5 + 0.5 : -w * 0.4), y0 = hy + drop, bend = Math.max(0, L * 1.02 - Math.hypot(fx - x0, fy - 1 - y0)) * 0.7, kx = (x0 + fx) / 2 - bend, ky = (y0 + fy) / 2;
    line(x0, y0, kx, ky, w, far ? shade : c, shade); line(kx, ky, fx, fy - 2, w, far ? shade : c, shade);
    if (thin) { for (let i = -3; i < 2; i++) dot(fx + i, fy - 1, far ? M : m); dot(fx - 1, fy - 2, far ? M : m); } else for (let j = 0; j < (boot > 4 ? 4 : 3); j++) for (let i = -(j === 0 ? 1 : 0) - (boot >> 1) - (j ? 0 : 1); i < boot - (boot >> 1); i++) dot(fx + i, fy - 1 - j, far || i > 0 ? M : m);
  };
  const sx = f.shoulder[0] + lean, sy = f.shoulder[1] + drop, hands = p.hands ?? [[-3, 6], [3, 6]];
  const arm = (h, far) => { if (!f.arm) return; const [aw, ac, as, hand] = f.arm, x1 = sx + h[0], y1 = sy + h[1], d = Math.hypot(h[0], h[1]), kx = (sx + x1) / 2 + (d < 8 ? 2 : 0), ky = (sy + y1) / 2 + (d < 8 ? 1 : 0); line(sx, sy, kx, ky, aw, far ? as : ac, as); line(kx, ky, x1, y1, aw, far ? as : ac, as); const q = Math.max(2, aw); for (let i = 0; i < q; i++) for (let j = 0; j < q; j++) dot(Math.round(x1 - q / 2) + i, Math.round(y1 - q / 2) + j, hand === 'm' && i === q - 1 ? 'M' : hand); };
  const holds = () => { if (!p.hold) return; const { grip: [gx, gy], back } = p.hold, rows = back ? mirror(p.hold.rows, {}) : p.hold.rows, X = back ? rows[0].length - 1 - gx : gx; edged(rows, Math.round(sx + hands[0][0] - X), Math.round(sy + hands[0][1] - gy)); };
  function tail(kind) {
    const [len, fat] = f.tail, K = { front: [[4, -1], [12, 1], [13, -13]], rest: [[3, -1], [13, 1], [14, -13]], stream: [[3, -1], [12, 3], [22, -2]], low: [[3, 0], [11, 6], [20, 3]], back: [[3, -2], [13, -1], [26, -4]], fwd: [[-2, -1], [-12, 3], [-24, -4]], up: [[2, -6], [9, -20], [1, -34]], sweep: [[-1, 2], [-12, 5], [-25, 2]] }[kind];
    const [A, B, C] = K.map(([x, y]) => [hx + x * len + lean, hy + drop + y * len]), n = 34;
    for (const pass of ['O', 'o', 'l']) for (let i = 0; i <= n; i++) { const t = i / n, r = fat * (0.32 + 0.68 * Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.62)) * (t > 0.82 ? 1 - (t - 0.82) * 4.2 : 1), x = (1 - t) ** 2 * A[0] + 2 * t * (1 - t) * B[0] + t * t * C[0], y = Math.min(-fat * 0.3, (1 - t) ** 2 * A[1] + 2 * t * (1 - t) * B[1] + t * t * C[1]), tip = t > 0.66, q = pass === 'O' ? r : pass === 'o' ? r * 0.78 : r * 0.3; if (pass === 'l' && tip) continue; const o = pass === 'O' ? 0 : pass === 'o' ? -r * 0.2 : -r * 0.42, col = tip ? (pass === 'O' ? 'C' : 'c') : pass; for (let yy = -Math.ceil(q); yy <= q; yy++) for (let xx = -Math.ceil(q); xx <= q; xx++) if (xx * xx + yy * yy <= q * q + 0.4) dot(x + xx + o, y + yy + o, col); }
  }
  const over = p.tail === 'fwd' || p.tail === 'sweep';
  if (p.tail === 'dome') { stamp(DOME, -13, -29); for (let y = -23; y < -4; y++) { dot(6 + Math.sin(y * 0.35) * 1.4, y, 'o'); dot(7 + Math.sin(y * 0.35) * 1.4, y, 'O'); } } else if (f.tail && !over) tail(p.tail ?? 'rest');
  if (p.side) { const [k, x, y] = p.side, rows = mirror(WINGS[k][0]); stamp(rows, sx + x, sy + y - (k === 'up' ? 14 : 3)); }
  if (f.hair) { const fast = p.tail === 'stream'; stamp(fast ? ['oooo......', '.oooooooo.', '..ooooooooO', '....OOOOOO'] : ['oo...', 'oooo.', '.oooO', '..ooO', '..ooO', '..ooO', '..oO.', '.ooO.', '.oO..'], 5 + lean, -25 + drop); }
  leg(p.feet[1], true); arm(hands[1], true); leg(p.feet[0], false);
  stamp(f.body.rows, f.body.at[0] + Math.round(lean / 2), f.body.at[1] + drop); if (f.extra) for (const [x, y, rows] of f.extra) stamp(rows, x + lean, y + drop);
  const [bx, by] = p.headBy ?? [0, 0]; stamp(f.head.rows, f.head.at[0] + lean + bx, f.head.at[1] + drop + by);
  if (over) tail(p.tail);
  const behind = p.hold && hands[0][0] > 6; if (behind) holds(); arm(hands[0], false); if (f.plate) stamp(f.plate, Math.round(sx) - 3, Math.round(sy) - 3); if (p.hold && !behind) holds(); if (f.arm && p.hold) { const q = Math.max(2, f.arm[0]); for (let i = 0; i < q; i++) for (let j = 0; j < 2; j++) dot(Math.round(sx + hands[0][0] - q / 2) + i, Math.round(sy + hands[0][1] - 1) + j, f.arm[3]); }
  if (p.fore) { const [k, x, y] = p.fore; stamp(WINGS[k][0], sx + x - 12, sy + y - 3); }
  return a;
}
function bake(id, name, colours) {
  const a = draw(id, name, colours), el = document.createElement('canvas'); el.width = el.height = SIZE; const g = el.getContext('2d');
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    const c = a[y][x] || (a[y - 1]?.[x] || a[y + 1]?.[x] || a[y][x - 1] || a[y][x + 1] ? INK : null);
    if (c) { g.fillStyle = c; g.fillRect(x, y, 1, 1); }
  }
  return el;
}
/** Other colours, for when two people pick the same fighter */
const COATS = {
  glider: [{}, { o: '#d9a441', O: '#94601f', l: '#ffd684', n: '#d9a441', N: '#94601f', t: '#d8415a', T: '#8f1c3f' }, { o: '#8b7bd8', O: '#4f4299', l: '#b9adf5', n: '#8b7bd8', N: '#4f4299', t: '#ffd23f', T: '#c9851f' }, { o: '#6b6f86', O: '#3c4058', l: '#9aa0ba', n: '#6b6f86', N: '#3c4058', t: '#93d65c', T: '#3f8a45' }],
  knight: [{}, { b: '#d8415a', D: '#8f1c3f', t: '#ffd23f', T: '#c9851f', n: '#5a2a3a', N: '#351521' }, { b: '#4f9d57', D: '#2a6044', t: '#fff0d8', T: '#d9ab85', n: '#4a3a2a', N: '#2c2118' }, { b: '#6b4aa8', D: '#3d2870', t: '#f27c9b', T: '#a8415f', n: '#2b2145', N: '#17102b' }],
  singer: [{}, { p: '#ffd23f', P: '#c9851f', m: '#ffd23f', M: '#c9851f', w: '#2c3352', W: '#1b2038', o: '#ff8a2a', O: '#c9540f', l: '#ffb56a' }, { p: '#7fe4ff', P: '#2f8fc0', m: '#7fe4ff', M: '#2f8fc0', w: '#2f56d9', W: '#1d3590', o: '#dfe6f5', O: '#9fb0d0', l: '#ffffff' }, { p: '#ff3b5c', P: '#a01c36', m: '#0c0b14', M: '#000000', w: '#22202f', W: '#15131f', o: '#4a4466', O: '#2a2540', l: '#6d668c' }],
  badger: [{}, { g: '#4a6fd0', G: '#263f8c', l: '#8fb0ff', n: '#3a5ab8', N: '#22367a' }, { g: '#d8604a', G: '#8f2c2a', l: '#ff9a7a', n: '#b8483a', N: '#742520' }, { g: '#e0b040', G: '#9a6a1c', l: '#ffe08a', n: '#c4922c', N: '#7c5516' }],
  crow: [{}, { r: '#35a08c', R: '#176a5c', q: '#7fe0cc' }, { r: '#6a4ac8', R: '#3c2680', q: '#a88aff', u: '#5a3a3a', U: '#94685c', d: '#341f22', a: '#d0a898', n: '#5a3a3a', N: '#341f22' }, { r: '#e0b040', R: '#9a6a1c', q: '#ffe08a', u: '#dfe4f4', U: '#ffffff', d: '#9aa2c4', a: '#ffffff', n: '#dfe4f4', N: '#9aa2c4' }],
};
const baked = new Map();
/** Every pose of one fighter in one of four coats: { front, stand, … }. Each picture has a `white` twin for the moment they're hit */
export function outfit(id, coat = 0) {
  const key = `${id}${coat}`; if (baked.has(key)) return baked.get(key);
  const colours = { ...CAST[id].colours, ...COATS[id][coat] }, set = Object.fromEntries(posesOf(id).map((pose) => { const img = bake(id, pose, colours), g = (img.white = Object.assign(document.createElement('canvas'), { width: SIZE, height: SIZE })).getContext('2d'); g.drawImage(img, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fffaf0'; g.fillRect(0, 0, SIZE, SIZE); return [pose, img]; }));
  baked.set(key, set); return set;
}
export const fighters = () => Object.fromEntries(ORDER.map((id) => [id, outfit(id)]));

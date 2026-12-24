// The fighters, drawn as rows of letters in the style of The Borrowed Crown: 16 wide, 25 tall, from the front and
// from the side (facing left). A dark outline is added for you. Hands, tails and weapons are extra layers.
export const INK = '#17101f';
const NONE = '................';
const FOX_FRONT = [
  '..o..........o..', '..oO........Oo..', '..oBo......oBo..', '..oBBooooooBBo..', '..oBollooooOBo..', '...oolloooooO...', '..ooloooooooOo..', '..oOokooookoOO..', '..cooeooooeooc..', '..cccooooooccC..', '...cccckkcccC...', '....cCccccCC....', '.....CCCCCC.....'];
const FOX_SIDE = [
  '......o...o.....', '.....oO..oO.....', '.....oBo.oBo....', '.....oBBooBBo...', '....olloooooOo..', '...olloooooooO..', '...oooooooooOO..', '...okooooooOoO..', '..ooeooooccoOO..', 'kocccoocccccO...', '.cccccccccCC....', '...CccccCC......', '......CCC.......'];
const TAIL = { front: [14, 11, ['...oo', '..olo', '..oloO', '..oooO', '.ooooO', '.oOooc', '.OOocc', 'oOoccC', 'OOccC', '.OCC']], side: [11, 14, ['......oo', '.....oloo', '....ooooO', '.oooooOcc', 'oooOOOccC', 'OOO..cCC']] };
// Legs for rows 20 to 24 of the side view: in the air, and braced for a hit
const AIR = ['....nnnnnnN.....', '...nnnN.nnNN....', '..mnnN...nNMm...', '..mMM.....MMm...', '..mm......mm....'];
const BRACE = ['....nnnnnNN.....', '...nnnn.nNNN....', '...nnN...nNNN...', '..mmM.....mMM...', '.mmMM....mmMM...'];
const legs = (side, l) => [...side.slice(0, 20), ...l];
const band = (rows, edits) => rows.map((r, y) => edits[y] ?? r);

const glider = {
  colours: { k: INK, o: '#ee7d2b', O: '#b9481c', l: '#ffab57', B: '#5a2a22', c: '#fff0d8', C: '#d9ab85', e: '#17101f', t: '#35c4b4', T: '#147a7c', n: '#ee7d2b', N: '#b9481c', m: '#6b3328', M: '#3e1a18' },
  front: [...FOX_FRONT, '....tttttttT....', '...oTtttttTTO...', '..ooOTTTttTOoO..', '..oOoccccttOoO..', '..oOoccccTTOOO..', '..mMoccccccOmM..', '..mMooccccoOmM..', '....oooooooO....', '....ooOkkOoO....', '....ooO..oOO....', '...mmMM..mMMM...', '...mMM....MMM...'],
  side: [...FOX_SIDE, '.....ttttttT....', '....tTtttttTttt.', '....oTTTTTOo.TTt', '....coooooOO....', '....cooooOO.....', '....ccoooOO.....', '....ccooooO.....', '....nnnnnNN.....', '.....nnnNN......', '.....nNnN.......', '....mMmMM.......', '...mmMMMM.......'],
};
const knight = {
  colours: { k: INK, o: '#eef3ff', O: '#9fb0d6', l: '#ffffff', B: '#6f80b4', c: '#ffffff', C: '#c0cbe6', e: '#2f7bff', t: '#35c4b4', T: '#147a7c', b: '#3f6fd0', D: '#24408c', y: '#ffd23f', Y: '#c9851f', s: '#eef2ff', S: '#98a2c4', n: '#3a4a86', N: '#232c5c', m: '#8f5836', M: '#54301f' },
  front: [...FOX_FRONT, '....tttttttT....', '..ssTttttttTbD..', '.sSSbTTTTTTbbD..', '.sSbbtttttTbDD..', '..bbDttyytTDbD..', '..mmDtyyyyTDmM..', '..mMbttyytTDMM..', '....yyyYYyyY....', '....btttttTD....', '....btttttTD....', '...mmMM..mMMM...', '...mMM....MMM...'],
  side: [...FOX_SIDE, '.....ttttttT....', '....tTtttttTttt.', '....tTsssSbD.TTt', '....tysSSbDD....', '....yybbbDD.....', '....tybbbDD.....', '....yyyYYyY.....', '....ttbbbDD.....', '....ttbbDDD.....', '.....nNnN.......', '....mMmMM.......', '...mmMMMM.......'],
};
const singer = {
  colours: { k: INK, o: '#f2553d', O: '#a8262c', l: '#ff8a6a', B: '#5a1626', c: '#fff0ea', C: '#dba9a4', e: '#0a7f70', p: '#ff4fae', P: '#b3246f', w: '#fdf9ff', W: '#bdb2d8', n: '#5b2a6a', N: '#351342', m: '#ff4fae', M: '#a8246c', y: '#ffd23f', x: '#4b4468' },
  front: [...band(FOX_FRONT, { 4: '..oBppppppppBo..', 5: '...ppppppppPP...' }), '....wwppppWW....', '...wwwppPpwWW...', '..wwWwwppwwWwW..', '..wwWwpwwpwWwW..', '..wWWwwppwwWWW..', '..ooWpppppPWoO..', '..oO.nnnnnN.OO..', '....nnnnnnNN....', '....nnNkkNnN....', '....nnN..nNN....', '...mmMM..mMMM...', '...mMM....MMM...'],
  side: [...band(FOX_SIDE, { 4: '....pppppppPo...', 5: '...ppppppppPP...' }), '.....wwwwwWW....', '....wpwwwwwWW...', '....pwwwwwwWW...', '....wpwwwWWW....', '....pwwwwWW.....', '....pppppPP.....', '....nnnnnNN.....', '....nnnnnNN.....', '.....nnnNN......', '.....nNnN.......', '....mMmMM.......', '...mmMMMM.......'],
};
const badger = {
  colours: { k: '#33313f', K: '#1d1b28', w: '#fdfaf0', W: '#c6c2cf', s: '#8f93a8', S: '#5c5f78', e: '#fffaf0', g: '#5cad5c', G: '#2f6e4a', l: '#93d47e', y: '#ffd23f', x: '#a9adbf', X: '#71758e', n: '#4b9653', N: '#2a6044', m: '#7a4a30', M: '#432719', h: '#c98a4b', H: '#8f5836', i: '#dfe4f4' },
  front: [NONE, '...ss......ss...', '..sSSs....sSSs..', '..sSkkwwwwkkSs..', '...wkkwwwwkkw...', '..wwkkkwwkkkwW..', '..wwkkkwwkkkwW..', '..wwkekwwkekwW..', '..wwkkkwwkkkwW..', '..wwwkkwwkkwwW..', '...wwkkKKkkwW...', '...WwwwwwwwwW...', '....WWwwwwWW....', '...xxxXXXXxxX...', '..xxlgxxxxgGxX..', '.xxXlgxxxxgGXxX.', '.xxXlgggggGGXxX.', '.xxXgygggGyGXxX.', '.xxXlgggggGGXxX.', '.kkXlggggGGGXkK.', '.kK.gggggGGG.KK.', '....nnnNNnnN....', '....nnnNNnnN....', '...mmmM..mmMM...', '...mMMM..MMMM...'],
  side: [NONE, '........ss......', '.......sSSs.....', '....wwwkkSSs....', '...wwwkkkkwww...', '..wwwkkkkkwwwW..', '..wwkkkkkkwwwW..', '..wkkekkkwwwwW..', '.wwkkkkkwwwwWW..', 'KwwwkkwwwwwwWW..', '.wwwwwwwwwWW....', '..WWwwwwWWW.....', '....WWWWW.......', '....xxxxxXX.....', '...xxlgxxxgX....', '...xlggxxxXG....', '...lgggxxXXG....', '...lgyggxxXG....', '...lgggxxXGG....', '...lgggxXGGG....', '....ggggGGG.....', '....nnnnNNN.....', '.....nnNNN......', '....mmMmMM......', '...mmMMMMM......'],
};
const crow = {
  colours: { u: '#463b8c', U: '#7a6cd0', d: '#271f57', a: '#b3a8f5', y: '#ffc53d', Y: '#c9781f', w: '#fffaf0', W: '#bcb4cc', e: '#17101f', r: '#e23b50', R: '#9a1c3f', q: '#ff7d77', g: '#fff0a0', x: '#35c4b4', n: '#463b8c', N: '#271f57', m: '#e09a2c', M: '#9c5c18' },
  front: [NONE, NONE, '......uuuu......', '....uUUuuuud....', '...uUaUUuuuud...', '...uUUuuuuuud...', '...uddduudddd...', '...uuwwuuwwud...', '...uuweuuewud...', '...uuweyyewud...', '....uuyyyYud....', '....duuyYuud....', '..wwwwduudwwWW..', '.wwWwwwwwwwWwWW.', '.uuwyywwwwyyWud.', '.uUurryyyyrRuud.', '.uUuqrrgYrRRuud.', '.uUuqrrYYrRRudd.', '.uUuqrryrrRRudd.', '.uuuqrrrrrRRudd.', '..uurrryrRRudd..', '...ud.rrrRR.d...', '......m..M......', '.....mm..MM.....', '....mmM.mMMM....'],
  side: [NONE, NONE, '......uuuu......', '....uUUuuuud....', '....UaUUuuuud...', '....UUUuuuuud...', '...ddduuuuuud...', '...uwwuuuuudd...', '..yuweuuuuudd...', 'yyyyuuuuuuud....', '.YYYuuuuuudd....', '....uuuuudd.....', '....wwwwwwWW....', '...wwWwwwwWWW...', '....yywwwuUuud..', '...qryyruUuuudd.', '...qrgYruUuuudd.', '...qrrrruUuuudd.', '...qryrRuuuuuddd', '...qrrrRRuuuuddd', '....ryrRR.uuuddd', '.....rrR...ddddd', '......m.....ddd.', '.....mmM........', '....mmMMM.......'],
};
const CROWN = ['y..y..y', 'yl.y.Yy', 'ylyyyYy', 'yryxyrY', 'YYYYYYY'];
crow.colours.l = '#fff3b0';
const wing = [['uu......', 'Uuu.....', 'UUuu....', 'aUUuu...', '.aUUuuu.', '..aUUuuu', '..duUuuu', '...ddudu', '....dddd'], ['......ud', '.....uud', '....uudd', '...uuudd', '.uuuudd.', 'uuuudd..', 'uuuddd..', 'dddud...', 'dddd....']];
const flap = [['.....uuu', '..uuuUUu', 'uUUUuuuu', 'aaUuuudd', '.dddudd.', '..dd.d..'], ['uuu.....', 'uUuuuu..', 'uuuuuudu', 'dduuuddd', '.dddddd.', '..d.dd..']];
const SWORD = ['.ssssssssssy..', 'sSSSSSSSSSSYmm', '...........y..'];
const SWORD_UP = ['s...', 'ss..', 'sS..', 'sS..', 'sS..', 'sS..', 'sS..', 'sS..', 'sS..', 'yyy.', '.m..', '.m..'];
const MALLET = ['.iiii.......', 'iixxxX......', 'ixxxxX......', 'ixxxxXhhhhhh', 'ixxxxXHHHHHH', 'ixxxxX......', 'xXXXXX......', '.XXXX.......'];
const MALLET_UP = ['.iiiiiiii.', 'ixxxxxxxxX', 'ixxxxxxxxX', 'xxxxxxxxXX', '.XXXXXXXX.', '....hH....', '....hH....', '....hH....', '....hH....', '....hH....', '....hH....', '....hH....', '....hH....', '....hH....'];
const DOME = ['.........oooooo.........', '......oolloooooooO......', '....ooollooooooooooO....', '..ccoollooooooooooooOc..', '.cccoooooOooooOooooOOcC.', '.cccooooO.oooo.OoooOOcC.', 'ccC.oOO....oO....OOO.CCc'];

/** Every pose: [rows, layers behind, layers in front]. A layer is [x, y, rows] */
const POSES = {
  glider: { front: [glider.front, [TAIL.front]], stand: [glider.side, [TAIL.side]], air: [legs(glider.side, AIR), [[10, 12, TAIL.side[2]]]], glide: [legs(glider.side, AIR), [[-3, -7, DOME], [11, -1, ['OO', 'oO', '.OO', '.oO', '..O', '.oO', '.oO', '.OO', 'oO.', 'OO.', 'O..', 'O..', 'O..', 'O..', 'O..', 'O..']]]] },
  knight: { front: [knight.front, [TAIL.front]], stand: [knight.side, [TAIL.side], [[-1, 6, SWORD_UP], [-1, 16, ['.mmbb', '.MMbD']]]], hit: [legs(knight.side, BRACE), [TAIL.side], [[-10, 15, SWORD], [1, 16, ['mmbbb', 'MMDDD']]]] },
  singer: { front: [singer.front, [TAIL.front]], stand: [singer.side, [TAIL.side]], hit: [singer.side, [TAIL.side], [[-1, 11, ['xx..', 'xxx.', '.yoww', '..oOwww', '....WW']]]] },
  badger: { front: [badger.front, []], stand: [badger.side, [], [[0, 17, ['kkxx', 'KKXX']]]], up: [legs(badger.side, BRACE), [[8, -7, MALLET_UP]], [[8, 11, ['xxkk', 'xXKK', 'xX..']]]], hit: [legs(badger.side, BRACE), [], [[-9, 13, MALLET], [1, 16, ['kkxxx', 'KKXXX']]]] },
  crow: { front: [crow.front, [], [[5, -3, CROWN]]], stand: [crow.side, [], [[5, -3, CROWN]]], up: [crow.front, [[-6, 5, wing[0]], [14, 5, wing[1]]], [[5, -3, CROWN]]], down: [crow.front, [[-6, 13, flap[0]], [14, 13, flap[1]]], [[5, -3, CROWN]]] },
};
const CAST = { glider, knight, singer, badger, crow };
export const ORDER = ['glider', 'knight', 'badger', 'singer', 'crow'];
/** Where a fighter's feet are inside each baked picture, which is SIZE by SIZE */
export const SIZE = 56, FOOT = [28, 42];
function bake([rows, under = [], over = []], colours) {
  const a = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  for (const [ox, oy, rs] of [...under, [0, 0, rows], ...over]) rs.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === '.') return;
    if (!colours[c]) throw new Error(`No colour for ${c}`);
    a[y + oy + FOOT[1] - 25][x + ox + FOOT[0] - 8] = colours[c];
  }));
  const el = document.createElement('canvas'); el.width = el.height = SIZE; const g = el.getContext('2d');
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    const c = a[y][x] || (a[y - 1]?.[x] || a[y + 1]?.[x] || a[y][x - 1] || a[y][x + 1] ? INK : null);
    if (c) { g.fillStyle = c; g.fillRect(x, y, 1, 1); }
  }
  return el;
}
/** { glider: { front, stand, … }, … } */
export const fighters = () => Object.fromEntries(ORDER.map((id) => [id, Object.fromEntries(Object.entries(POSES[id]).map(([pose, p]) => [pose, bake(p, CAST[id].colours)]))]));

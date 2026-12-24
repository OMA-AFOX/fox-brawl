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

const RUN = { // two strides, as in The Borrowed Crown
  a: ['....nnnnnnN.....', '...nnnN.nnNN....', '..mnnN...nNMm...', '..mMM.....MMm...', '..mm......mm....'],
  b: ['....nnnnnNN.....', '.....nnnNNN.....', '.....nnNNMMm....', '....mMM..mm.....', '...mmMM.........'],
};
const TUCK = ['....nnnnnNN.....', '..nnnnnnNNN.....', '..mmnnNNmMM.....', '..mMM..mmM......', NONE];
const KICK = ['....nnnnnNN.....', 'mmnnnnnnNNN.....', 'mMnnnnNnnN......', '.......nNN......', '......mmMM......'];
const STOMP = ['.....nnnNN......', '.....nnNNN......', '......nNN.......', '......nNN.......', '.....mmMM.......'];
/** The top half dropped down on bent knees */
const squat = (side) => [NONE, NONE, NONE, NONE, NONE, ...side.slice(0, 15), '....nnnnnNN.....', '...nnnn.nNNN....', '...nnN...nNN....', '..mmMM....mMM...', '..mMMM....mMMM..'];
const T_BACK = [11, 13, ['...oooo....', '.oollooooc.', 'oooooooocccC', '.OOooooocCC', '...OOOOcC..']], T_FWD = [-11, 12, ['...ooooooo..', '.cooollooooo', 'ccoooooooooo', 'cCcoooooOOOO', '.CCOOOOOO...']];
const T_UP = [6, -14, ['...cc...', '..cccC..', '..cccCC.', '.oooOCO.', '.oooooO.', 'oolooooO', 'oolooooO', '.olooOO.', '.oooooO.', '..oooO..', '..oooO..', '..oooO..', '...oO...', '...oO...']], T_LOW = [11, 18, TAIL.side[2]];
const SWEEP = [[-11, 21, ['..ooooooo...', 'ccoollooooo.', '.CCOOOOOOOO.']]];
const ARM = { up: (c, d) => [[4, 3, ['.' + c + c, '.' + c + c, '.' + c + d, c + c + d, c + c + d, c + d + d, c + d + d, c + d + d, c + d + d, c + d + d, c + d + d]]], fwd: (hand, c, d) => [[-3, 15, [hand + c + c + c + c, hand + d + d + d + d]]] };
const foxy = (f, extra = {}) => ({
  front: [f.front, [TAIL.front]], stand: [f.side, [TAIL.side]], runA: [legs(f.side, RUN.a), [T_BACK]], runB: [legs(f.side, RUN.b), [TAIL.side]],
  air: [legs(f.side, AIR), [T_LOW]], crouch: [squat(f.side), [[11, 17, TAIL.side[2]]]], tuck: [legs(f.side, TUCK), [TAIL.side]], kick: [legs(f.side, KICK), [TAIL.side]], stomp: [legs(f.side, STOMP), [T_UP]],
  low: [squat(f.side), [], SWEEP], tail: [legs(f.side, BRACE), [], [T_FWD]], tailup: [legs(f.side, BRACE), [T_UP]], tailback: [legs(f.side, AIR), [[12, 12, T_BACK[2]]]], hurt: [legs(f.side, AIR), [T_BACK]], hang: [legs(f.side, STOMP), [T_LOW], ARM.up('o', 'O')], ...extra,
});
// The crow's head pushed forward and down
const pecking = [NONE, NONE, NONE, ...crow.side.slice(2, 12).map((r) => r.slice(3) + '...'), ...crow.side.slice(13)];
const CLAWS = { a: ['.....rrR...ddddd', '....mm..mm..ddd.', '...mm....mM.....', '..mMm.....mmM...'], b: ['.....rrR...ddddd', '......mm....ddd.', '......mM........', '.....mmMM.......'], out: ['.....rrR...ddddd', '......m.m...ddd.', '.....mm.mM......', '....m.mm.mM.....'] };
const crowLegs = (l) => [...crow.side.slice(0, 21), ...l], crown = [5, -3, CROWN], low3 = (rows) => [NONE, NONE, NONE, NONE, ...rows.slice(0, 17), ...rows.slice(21)];
/** Every pose: [rows, layers behind, layers in front]. A layer is [x, y, rows] */
const POSES = {
  glider: foxy(glider, { glide: [legs(glider.side, AIR), [[-3, -7, DOME], [11, -1, ['OO', 'oO', '.OO', '.oO', '..O', '.oO', '.oO', '.OO', 'oO.', 'OO.', 'O..', 'O..', 'O..', 'O..', 'O..', 'O..']]]] }),
  knight: foxy(knight, {
    stand: [knight.side, [TAIL.side], [[-1, 6, SWORD_UP], [-1, 16, ['.mmbb', '.MMbD']]]], runA: [legs(knight.side, RUN.a), [T_BACK], [[10, 14, ['..yssssssss.', 'mmYSSSSSSSSs', '..y.........']]]], runB: [legs(knight.side, RUN.b), [TAIL.side], [[10, 15, ['..yssssssss.', 'mmYSSSSSSSSs', '..y.........']]]],
    slash: [legs(knight.side, BRACE), [TAIL.side], [[-10, 15, SWORD], [1, 16, ['mmbbb', 'MMDDD']]]], hit: [legs(knight.side, BRACE), [TAIL.side], [[-10, 15, SWORD], [1, 16, ['mmbbb', 'MMDDD']]]],
    raise: [legs(knight.side, BRACE), [TAIL.side, [5, -11, SWORD_UP]], [[5, 1, ['.mm', '.mM', '.bb', 'bbD', 'bbD', 'bDD', 'bDD', 'bDD', 'bDD', 'bDD', 'bDD', 'bDD']]]], back: [legs(knight.side, AIR), [], [[11, 14, ['..y...........', 'mmYsssssssssss', 'MMYSSSSSSSSSS.', '..y...........']], [9, 15, ['bbmm', 'DDMM']]]],
    stab: [legs(knight.side, TUCK), [TAIL.side, [4, 20, ['.mm.', 'yyyy', '.sS.', '.sS.', '.sS.', '.sS.', '.sS.', '.sS.', '.sS.', '.sS.', '..S.']]], [[4, 16, ['bbbm', 'DDmM']]]], guard: [squat(knight.side), [[11, 17, TAIL.side[2]]], [[-3, 6, SWORD_UP], [-3, 16, ['.mmbbb', '.MMDDD']]]],
    low: [squat(knight.side), [[11, 17, TAIL.side[2]]], [[-10, 20, SWORD], [1, 21, ['mmbb', 'MMDD']]]],
  }),
  singer: foxy(singer, {
    hit: [legs(singer.side, BRACE), [TAIL.side], [[-1, 11, ['xx..', 'xxx.', '.yoww', '..oOwww', '....WW']]]], point: [legs(singer.side, BRACE), [TAIL.side], [[-6, 15, ['xx......', 'xxxyooww', '...yOOWW']]]],
    up: [legs(singer.side, BRACE), [TAIL.side], [[3, -4, ['.xx.', 'xxxx', '.xx.', '.yy.', '.oo.', '.oO.', '.ww.', '.wW.', '.wW.', 'wwW.', 'wwW.', 'wWW.', 'wWW.', 'wWW.', 'wWW.', 'wWW.', 'wWW.', 'wWW.']]]], lasso: [legs(singer.side, BRACE), [TAIL.side], [[-3, 15, ['oowwww', 'oOWWWW']]]],
  }),
  badger: {
    front: [badger.front, []], stand: [badger.side, [], [[0, 17, ['kkxx', 'KKXX']]]], runA: [legs(badger.side, RUN.a), [], [[-1, 16, ['kkxxx', 'KKXXX']]]], runB: [legs(badger.side, RUN.b), [], [[9, 17, ['xxkk', 'XXKK']]]], air: [legs(badger.side, AIR), [], [[-2, 13, ['kkxxx', 'KKXXX']]]], crouch: [squat(badger.side), []], tuck: [legs(badger.side, TUCK), []],
    wind: [legs(badger.side, BRACE), [[8, -7, MALLET_UP]], [[8, 11, ['xxkk', 'xXKK', 'xX..']]]], swing: [legs(badger.side, BRACE), [], [[-9, 13, MALLET], [1, 16, ['kkxxx', 'KKXXX']]]], over: [legs(badger.side, BRACE), [], [[2, -12, MALLET_UP], [4, 1, ['.kkK.', '.kkK.', '.xxX.', '.xxX.', '.xxX.', '.xxX.', 'xxXX.', 'xxXX.', 'xxXX.', 'xxXX.', 'xxXX.', 'xxXX.', 'xxXX.', 'xxXX.']]]],
    slam: [squat(badger.side), [], [[-10, 17, MALLET], [1, 20, ['kkxxx', 'KKXXX']]]], low: [squat(badger.side), [[4, 9, MALLET_UP]]], punch: [legs(badger.side, BRACE), [], [[-7, 14, ['kkk.xxxx', 'kkkxxxxx', 'KKKXXXXX']]]], elbow: [legs(badger.side, AIR), [], [[11, 14, ['xxxxkkk', 'XXXXKKK', '....KKK']]]], wind0: [legs(badger.side, BRACE), [], [[11, 11, ['...ii', 'kkixi', 'KKX.X']]]],
    hurt: [legs(badger.side, AIR), []], hang: [legs(badger.side, STOMP), [], ARM.up('k', 'K')], up: [legs(badger.side, BRACE), [[8, -7, MALLET_UP]], [[8, 11, ['xxkk', 'xXKK', 'xX..']]]], hit: [legs(badger.side, BRACE), [], [[-9, 13, MALLET], [1, 16, ['kkxxx', 'KKXXX']]]],
  },
  crow: {
    front: [crow.front, [], [crown]], stand: [crow.side, [], [crown]], runA: [crowLegs(CLAWS.a), [], [crown]], runB: [crowLegs(CLAWS.b), [], [crown]], air: [crowLegs(CLAWS.out), [[9, 9, flap[1]]], [crown]], crouch: [low3(crow.side), [], [[5, 1, CROWN]]], tuck: [low3(crow.side), [], [[5, 1, CROWN]]],
    up: [crow.front, [[-6, 5, wing[0]], [14, 5, wing[1]]], [crown]], down: [crow.front, [[-6, 13, flap[0]], [14, 13, flap[1]]], [crown]], peck: [pecking, [[10, 8, wing[1]]], [[2, 0, CROWN]]], wingfwd: [crowLegs(CLAWS.a), [], [crown, [-5, 12, flap[0]]]], wingback: [crowLegs(CLAWS.out), [], [crown, [12, 11, flap[1]]]],
    talons: [[...crow.front.slice(0, 22), '....mm.m..mm....', '...mM..m...mM...', '..m.M.mM..m.M...'], [[-6, 4, wing[0]], [14, 4, wing[1]]], [crown]], swoop: [crowLegs(CLAWS.b), [[8, 6, wing[1]]], [crown]], hurt: [crowLegs(CLAWS.out), [[10, 6, wing[1]]], [crown]], hang: [crowLegs(CLAWS.out), [[9, 3, wing[1]]], [crown]],
  },
};
/** Other colours, for when two people pick the same fighter */
const COATS = {
  glider: [{}, { o: '#d9a441', O: '#94601f', l: '#ffd684', n: '#d9a441', N: '#94601f', t: '#d8415a', T: '#8f1c3f' }, { o: '#8b7bd8', O: '#4f4299', l: '#b9adf5', n: '#8b7bd8', N: '#4f4299', t: '#ffd23f', T: '#c9851f' }, { o: '#6b6f86', O: '#3c4058', l: '#9aa0ba', n: '#6b6f86', N: '#3c4058', t: '#93d65c', T: '#3f8a45' }],
  knight: [{}, { b: '#d8415a', D: '#8f1c3f', t: '#ffd23f', T: '#c9851f', n: '#5a2a3a', N: '#351521' }, { b: '#4f9d57', D: '#2a6044', t: '#fff0d8', T: '#d9ab85', n: '#4a3a2a', N: '#2c2118' }, { b: '#6b4aa8', D: '#3d2870', t: '#f27c9b', T: '#a8415f', n: '#2b2145', N: '#17102b' }],
  singer: [{}, { p: '#ffd23f', P: '#c9851f', m: '#ffd23f', M: '#c9851f', w: '#2c3352', W: '#1b2038', o: '#ff8a2a', O: '#c9540f', l: '#ffb56a' }, { p: '#7fe4ff', P: '#2f8fc0', m: '#7fe4ff', M: '#2f8fc0', w: '#2f56d9', W: '#1d3590', o: '#dfe6f5', O: '#9fb0d0', l: '#ffffff' }, { p: '#ff3b5c', P: '#a01c36', m: '#0c0b14', M: '#000000', w: '#22202f', W: '#15131f', o: '#4a4466', O: '#2a2540', l: '#6d668c' }],
  badger: [{}, { g: '#4a6fd0', G: '#263f8c', l: '#8fb0ff', n: '#3a5ab8', N: '#22367a' }, { g: '#d8604a', G: '#8f2c2a', l: '#ff9a7a', n: '#b8483a', N: '#742520' }, { g: '#e0b040', G: '#9a6a1c', l: '#ffe08a', n: '#c4922c', N: '#7c5516' }],
  crow: [{}, { r: '#35a08c', R: '#176a5c', q: '#7fe0cc' }, { r: '#6a4ac8', R: '#3c2680', q: '#a88aff', u: '#5a3a3a', U: '#94685c', d: '#341f22', a: '#d0a898', n: '#5a3a3a', N: '#341f22' }, { r: '#e0b040', R: '#9a6a1c', q: '#ffe08a', u: '#dfe4f4', U: '#ffffff', d: '#9aa2c4', a: '#ffffff', n: '#dfe4f4', N: '#9aa2c4' }],
};
const CAST = { glider, knight, singer, badger, crow };
export const ORDER = ['glider', 'knight', 'badger', 'singer', 'crow'];
/** Where a fighter's feet are inside each baked picture, which is SIZE by SIZE */
export const SIZE = 64, FOOT = [32, 48];
function bake([rows, under = [], over = []], colours) {
  const a = Array.from({ length: SIZE }, () => Array(SIZE).fill(null));
  for (const [ox, oy, rs] of [...under, [0, 0, rows], ...over]) rs.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === '.') return;
    if (!colours[c]) throw new Error(`No colour for ${c}`);
    const Y = y + oy + FOOT[1] - 25, X = x + ox + FOOT[0] - 8; if (a[Y] && X >= 0 && X < SIZE) a[Y][X] = colours[c];
  }));
  const el = document.createElement('canvas'); el.width = el.height = SIZE; const g = el.getContext('2d');
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    const c = a[y][x] || (a[y - 1]?.[x] || a[y + 1]?.[x] || a[y][x - 1] || a[y][x + 1] ? INK : null);
    if (c) { g.fillStyle = c; g.fillRect(x, y, 1, 1); }
  }
  return el;
}
const baked = new Map();
/** Every pose of one fighter in one of four coats: { front, stand, … }. Each picture has a `white` twin for the moment they're hit */
export function outfit(id, coat = 0) {
  const key = `${id}${coat}`; if (baked.has(key)) return baked.get(key);
  const colours = { ...CAST[id].colours, ...COATS[id][coat] }, set = Object.fromEntries(Object.entries(POSES[id]).map(([pose, p]) => { const img = bake(p, colours), g = (img.white = Object.assign(document.createElement('canvas'), { width: SIZE, height: SIZE })).getContext('2d'); g.drawImage(img, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fffaf0'; g.fillRect(0, 0, SIZE, SIZE); return [pose, img]; }));
  baked.set(key, set); return set;
}
export const fighters = () => Object.fromEntries(ORDER.map((id) => [id, outfit(id)]));

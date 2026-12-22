// The treasure chests: six makes, six colours, each a knee-high box (27 px wide, 19 high with its outline). Three hold coin
// (oak and iron, green hide and bronze, blue lacquer and silver), three hold arms (red leather and brass, violet velvet
// and gold, black wood with a death's head for a lock): which stands where is src/chests.js. They are set by hand: a grid
// says what each pixel is made of, and its light is the moon's, upper right (a barrel lid lit along its crown, a strap lit
// on its right edge). Six frames: shut, the lid off a line of light, half up, wide open on what it holds, half emptied, and
// what is left when he has had it. No device of any house is on them: they stand in the wood and in Bellmourn too.
import { Img } from './px.mjs';
import { OL, BONE } from './woods_works.mjs';
import { ENV as E, ARMS as A, PHOBOS as P } from './palette.mjs';
const { max, min } = Math, clamp = (v, a, b) => max(a, min(b, v));
const N = 25, MID = 12, W = 29, H = 32, BASE = 30;   // a grid's columns, its middle one, the picture, the row under its feet

// Grids: the left half and the middle column (13), turned over for the right; or all 25. s the stuff, + and - a step of it,
// m the metal, * a stud or inlay of the metal, k ink, . nothing.
const FEET = '.mmm.........';
const MAKES = {
  oak: { stuff: E.wood, metal: E.iron, lining: E.wood, holds: 'coin', b: 0.6, mb: 0,
    lid: ['..smmssssssss', '.ssmms+++ssss', 'sssmmssssssss', '---mm--------', 'sssmmss+++sss', 'sssmmssssssss'],
    body: ['.ssmmssssssss', '.s+mm+++sssss', '.--mm--------', '.ssmmsssss+++', '.--mm--------', '.ssmmss++ssss'],
    lock: ['.343.', '3...4', '23445', '23k45', '12k34', '.123.'], cast: 'iron' },
  green: { stuff: A.jade, metal: E.bronze.slice(1), lining: P.leather, holds: 'coin', b: 0, mb: -0.4,
    lid: ['..mmsssssssss', '.mmmss*sssss*', 'mmmss-s-sss-s', 'mmms-sss-s-ss', 'mmm*sssss*sss', 'mmms-sss-s-ss'],
    body: ['.mmss-s-sss-s', '.mmsss*sssss*', '.mmss-s-sss-s', '.mms-sss-s-ss', '.mm*sssss*sss', '.mms-sss-s-ss'],
    lock: ['.cde.', 'cdeef', 'cdkee', 'bckde', '.bcd.'], cast: 'bronze' },
  blue: { stuff: E.glass.slice(0, 5), metal: [E.iron[1], E.iron[2], A.silver[1], A.silver[2], A.silver[3]], lining: A.obsidian, holds: 'coin', b: -0.2, mb: 0,
    lid: ['..mssssssssmm', '.mmsss*ssssmm', 'mmmss*+*sssmm', 'mmssss*ssssmm', 'mmsssssssssmm', 'mm---------mm'],
    body: ['.msssssssssmm', '.mssss*ssssmm', '.msss*+*sssmm', '.mssss*ssssmm', '.msssssssssmm', '.m---------mm'],
    lock: ['.def.', 'deeef', 'dekee', 'cdkde', '.cdd.'], cast: 'silver' },
  red: { stuff: P.blood, metal: E.gold, lining: P.leather, holds: 'arms', b: 0, mb: -0.6,
    lid: ['..sssmmssssss', '.s*s*mm*ss*ss', 'sssssmmssssss', 's*s*smmssssss', 'sssssmmssssss', 's*s*smm*ss*ss'],
    body: ['.ssssmmssssss', '.*s*smm*ss*ss', '.ssssmmssssss', '.*s*smmssssss', '.ssssmmssssss', '.*s*smm*ss*ss'],
    lock: ['deeef', 'cdkee', 'cdkee', '.cde.', '..d..'], cast: 'gold' },
  violet: { stuff: P.violet, metal: E.gold, lining: A.plum, holds: 'arms', b: 0.2, mb: -0.6,
    lid: ['..mmsssssssss', '.mms**sss**ss', 'mmm*ss*s*ss*s', 'mmm*s**s*s**s', 'mmms*sss**sss', 'mmmssssssssss'],
    body: ['.mmssssssssss', '.mms**ss*ssss', '.mm*ss*s*ssss', '.mm*s*ss*ssss', '.mms*ss*sssss', '.mmsss*ssssss'],
    lock: ['..e..', '.cGe.', 'dGHIf', 'cFGHe', '.cFd.', '..c..'], cast: 'gold' },
  black: { stuff: P.black, metal: E.gold, lining: P.blood, holds: 'arms', b: 0.9, mb: -0.6,
    lid: ['..smmssssssss', '.ssmm++++++++', 'sssmmssssssss', 'sssmm--------', 'sssmmssssssss', 'sssmm++++++++'],
    body: ['.ssmmssssssss', '.ssmm++++++ss', '.ssmm------ss', '.ssmms+++++ss', '.ssmms-----ss', '.ssmmssssssss'],
    lock: ['.xyyyy.', 'xyyyyyz', 'xkkykky', 'xkkykky', '.xykyy.', '.kxkyk.'], cast: 'bone' },
};
export const COLOURS = Object.keys(MAKES), FRAMES = 6;

// inks for what is set by its own letters: 0-5 iron, a-f gold (or the lock's own metal), p-u leather, w-z bone, F-I the violet stone
const letters = (o, s, R) => { [...s].forEach((c, i) => { o[c] = R[min(i, R.length - 1)]; }); return o; };
const INKS = letters(letters(letters(letters(letters({ k: OL }, '012345', E.iron), 'abcdef', E.gold), 'pqrstu', P.leather), 'wxyz', BONE.slice(-4)), 'FGHI', P.violet.slice(2));
const CAST = { bronze: letters({ ...INKS }, 'abcdef', E.bronze.slice(1)), silver: letters({ ...INKS }, 'abcdef', [A.silver[0], A.silver[0], A.silver[1], A.silver[2], A.silver[3], A.silver[4]]) };
const put = (I, G, x, y, ink = INKS) => G.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') I.px(x + i, y + j, ink[c]); }));
const wide = (r) => (r.length === N ? r : r + [...r.slice(0, MID)].reverse().join(''));

// a grid laid from row y: `light` the step of each of its rows
function lay(I, K, G, y, light) { G.forEach((r0, j) => { const r = wide(r0), at = (i) => r[i] || '.';
  for (let i = 0; i < N; i++) { const c = at(i); if (c === '.') continue; const side = i < 3 ? -0.6 : i > N - 5 ? 0.7 : 0; let R = K.stuff, s = light[j] + K.b + side;
    if (c === 'm') { R = K.metal; s = light[j] + 1.2 + K.mb + (at(i + 1) !== 'm' ? 0.9 : at(i - 1) !== 'm' ? -0.9 : 0) + side * 0.6; }
    else if (c === '*') { R = K.metal; s = light[j] + 1.7 + K.mb + side * 0.6; } else if (c === '+') s += 1; else if (c === '-') s -= 1;
    I.px(2 + i, y + j, c === 'k' ? OL : R[clamp(Math.round(s), c === 'm' || c === '*' ? 1 : 0, R.length - 1)]); } }); }
// a bar of the metal from column a to b, lit along it to the right
const bar = (I, K, a, b, y, s) => { for (let i = a; i <= b; i++) I.px(2 + i, y, K.metal[clamp(Math.round(s + K.mb + (i > N - 8 ? 1 : i < 5 ? -0.8 : 0)), 1, K.metal.length - 1)]); };
const LID = [3.2, 3, 2.4, 2, 1.7, 1.2], BODY = [0.4, 1.5, 2, 2, 1.7, 1.3];

// what it holds, set by hand, 21 wide: coin heaped, half gone, three left; a helm and a hilt on cloth
const COIN = { 3: ['.........ef..........', '.....de..cde.ef......', '....bcdefdebcdef.....', '..efdcbcdeefdcbdeef..', '.dcdefdebcddefdecdef.', 'bcdcbcdcdefcbcdebcdee'],
  4: ['..........ef.........', '...ef....cdef...ef...', '..cdeef.debcdefcdeef.', '.bcbcdecbcdcbcdebcde.'], 5: ['...ef.......ef.......', '..bcde.....bcde..ef..'] };
const ARMS = { 3: ['...344.......de......', '..23445......rt......', '..23445......rt......', '.cdeeefe...cdeeef....', '.1kk4kk3.....34......', '.1234443.....34......'],
  4: ['.............de......', '.............rt......', '.............rt......', '...........cdeeef....', '.............34......', '.............34......'], 5: [] };
const cloth = (I, K, y) => { const R = K.stuff, r = ['..++ss....+ss........', '++ssss-+ss+sss-++ss..', 'sss--ssss--ssssss-sss']; r.forEach((q, j) => [...q].forEach((c, i) => { if (c !== '.') I.px(4 + i, y + j, R[clamp({ s: 3, '+': 4, '-': 2 }[c], 0, R.length - 1)]); })); };

export function chest(name, f) { const K = MAKES[name], I = new Img(W, H), y0 = BASE - 9, ink = CAST[K.cast] || INKS;   // y0: the row of the body's rim
  // the box: its rim, its face, the band about its foot, its feet
  lay(I, K, K.body, y0 + 1, BODY); bar(I, K, 1, N - 2, y0 + 7, 2.8); lay(I, K, [FEET], y0 + 8, [0.6]); bar(I, K, 1, N - 2, y0, 3.2);
  const lid = (y, G, L) => { lay(I, K, G, y - G.length, L); bar(I, K, 0, N - 1, y, 3.4); };   // its lip on row y
  if (f === 0) { lid(y0 - 1, K.lid, LID); for (let i = 1; i < N - 1; i++) I.px(2 + i, y0, OL); }
  else if (f === 1) { lid(y0 - 4, K.lid, LID); for (let i = 1; i < N - 1; i++) { const u = Math.abs(i - MID) / MID; I.px(2 + i, y0 - 3, E.gold[u < 0.5 ? 3 : 2]); I.px(2 + i, y0 - 2, E.gold[u < 0.7 ? 5 : 4]); I.px(2 + i, y0 - 1, E.gold[u < 0.4 ? 5 : 4]); } }
  else { const open = f > 2, top = open ? y0 - 10 : y0 - 6, L = K.lining;   // the lid's inside, its lining warm with the shine of what lies in it
    for (let y = top; y < y0; y++) for (let i = open ? (y < top + 1 ? 2 : y < top + 2 ? 1 : 0) : 1; i < N - (open ? (y < top + 1 ? 2 : y < top + 2 ? 1 : 0) : 1); i++) { const u = (i - MID) / MID, d = (y0 - y) / (10 * Math.sqrt(max(0.05, 1 - u * u))); I.px(2 + i, y, f < 5 && d < (f === 3 || f === 2 ? 0.95 : 0.65) ? E.gold[f < 4 && d < 0.6 ? 1 : 0] : L[y < top + 4 ? 1 : 0]); }
    if (K.holds === 'arms') cloth(I, K, y0 - 3); const S = (K.holds === 'coin' ? COIN : ARMS)[max(3, f)]; put(I, f === 2 ? S.slice(1) : S, 4, y0 - (f === 2 ? S.length - 1 : S.length));
    if (open) { bar(I, K, 2, N - 3, top - 1, 3.2); for (let y = top; y < y0; y++) { const e = y === top ? 1 : 0; I.px(2 + e, y, K.metal[2]); I.px(2 + N - 1 - e, y, K.metal[min(4, K.metal.length - 1)]); if (y > top) I.px(3, y, K.metal[1]); if (y > top) I.px(2 + N - 2, y, K.metal[2]); } }
    else lid(y0 - 7, [K.lid[0], K.lid[1], K.lid[4]], [3.2, 2.6, 1.6]); }
  I.outline(OL); put(I, K.lock, 2 + MID - (K.lock[0].length >> 1), y0 + (f ? 1 : 0) - (K.cast === 'bone' ? 1 : 0), ink); return [I, 2 + MID, BASE]; }
// every chest, every frame, cut close
export const chests = () => Object.fromEntries(COLOURS.flatMap((c) => Array.from({ length: FRAMES }, (_, f) => { const [I, ox, oy] = chest(c, f), b = I.bounds(); return [`chest_${c}_${f}`, [I.crop(b.x, b.y, b.w, b.h), ox - b.x, oy - b.y]]; })));

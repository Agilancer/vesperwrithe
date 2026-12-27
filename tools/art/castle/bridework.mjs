// The hall under the leap, as the Siege Bride has set it out (ramparts.mjs, ramparts_7v; her fight is src/bosses/bride.js). She came in by the wall, and dressed the hole for a church door. Down from
// it to the altar runs the carpet; the altar is two scaling ladders leant together and wound with what grows on a siege, the priest is a helmet with a book, and nobody is late, for she has made
// the guests herself, out of helmets, and sat them down. The cake has been hit. On the top of it there is one figure, and a pair of boots. The board says JUST: she stopped there, and
// thought about it. At each end of the hall there is a butt of plaited straw with a heart on it, and she has been practising. K is a Town, in room px, f the floor a thing stands on.
import { E, F, A, hash, clamp, vnoise, lerp, quad, disc } from '../mason.mjs';
import { ROSE } from '../bosses/_bride.mjs';
import { M, IR, box, mod } from './spirework.mjs';
import { harpoon } from './wallgear.mjs';
const { sin, cos, abs, max, min, floor, round, sqrt, hypot, PI } = Math, INK = '#140d1f', st = { sq: 1, wob: 0, rough: 0 }, at = (R, i) => R[clamp(round(i), 0, R.length - 1)];
const LEAF = E.moss || F.olive, R4 = [ROSE[1], ROSE[2], ROSE[3], ROSE[4]], BOW = [A.crimson[1], A.crimson[3], A.crimson[4]];
// a picture by letters, its foot on f, x its left side
const stamp = (K, x, f, rows, of, flip) => K.after.push((I) => rows.forEach((row, j) => { for (let a = 0; a < row.length; a++) if (of[row[a]]) I.px(round(x) + (flip ? row.length - 1 - a : a), round(f) - rows.length + j, of[row[a]]); }));

// ---------------------------------------------------------------- what is wound about things: leaves two and two along a cord, a rose every so often
const LF = [['.gg.', 'gGGd', '.dd.'], ['gg..', 'gGd.', '.dGd'], ['.gG.', '.dGg', '..d.']], RS = ['.rRr.', 'rRPRd', 'rrRrd', '.ddd.'];
export function wound(K, P, o = {}) {
  const L = [], lf = { g: at(LEAF, 2), G: at(LEAF, 3), d: at(LEAF, 1) }, rs = { r: R4[1], R: R4[2], P: R4[3], d: R4[0] }; for (let i = 0; i < P.length - 1; i++) { const [a, b] = P[i], [c, d] = P[i + 1], n = max(1, round(hypot(c - a, d - b))); for (let k = 0; k < n; k++) L.push([lerp(a, c, k / n), lerp(b, d, k / n)]); }
  K.after.push((I) => { const put = (rows, x, y, of) => { for (const e of [1, 0]) rows.forEach((row, j) => { for (let a = 0; a < row.length; a++) { const c = row[a]; if (c === '.') continue; if (e) { for (const [p, q] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) I.px(x + a + p, y + j + q, INK); } else I.px(x + a, y + j, of[c]); } }); };
    for (let k = 0; k < L.length; k += 3) { const [x, y] = L[k], i = floor(k / 3), s = i % 2 ? 1 : -1; put(LF[floor(hash(i, round(P[0][0])) * 3)], round(x) - 2 + s * (o.lean ? 2 : 0), round(y) - 1 + s * (o.lean ? 0 : 2), lf); }
    for (let k = o.from ?? 7; k < L.length; k += o.rose ?? 19) { const [x, y] = L[k]; put(RS, round(x) - 2, round(y) - 2, rs); } });
}
export const swag = (K, x0, y0, x1, y1, sag, o) => wound(K, Array.from({ length: 13 }, (_, i) => { const u = i / 12; return [lerp(x0, x1, u), lerp(y0, y1, u) + sag * 4 * u * (1 - u)]; }), o);
// a bow of the ribbon that is round her flowers
const BIG = ['.bbb.......bbb.', 'bBBBb.....bBBBb', 'bBBBBb...bBBBBb', 'baBBBBbbbBBBBab', 'baaBBbBBBbBBaab', '.baabbBBBbbaab.', '..bbb.bbb.bbb..', '....baa.aab....', '...bBa...aBb...', '...bBa...aBb...', '..bBa.....aBb..', '..bB.......Bb..', '..b.........b..'], SMALL = ['bb...bb', 'bBb.bBb', 'baBbBab', '.bBBBb.', '..bbb..', '.bB.Bb.', '.B...B.'];
export const bow = (K, x, y, big = 1, dim = 0) => { const M0 = big ? BIG : SMALL, w = M0[0].length; stamp(K, x - (w >> 1), y + (big ? 11 : 6), M0, dim ? { b: BOW[0], a: BOW[0], B: BOW[1] } : { b: BOW[0], a: BOW[1], B: BOW[2] }); };

// ---------------------------------------------------------------- the altar
const ladder = (K, x, y0, y1, w, z) => { for (let y = y0 - 9; y > y1 + 4; y -= 13) K.timber(x - w / 2, y, x + w / 2, y, 3, M.pale, { ...st, z }); for (const s of [-1, 1]) K.timber(x + s * w / 2, y0, x + s * w / 2, y1, 4, M.oak, { ...st, z: z + 3 }); };
export function altar(K, cx, f, o = {}) {
  const w = o.w ?? 104, h = o.h ?? 112, T = f - h, x0 = cx - w / 2, x1 = cx + w / 2; for (const s of [-1, 1]) ladder(K, cx + s * w / 2, f, T - 9, 13, 8);
  // the awning is off her siege tents: striped, scalloped along the edge, darned
  const L = x0 - 16, R = x1 + 16, n = 9, p = (R - L) / n, top = (a) => T - 6 - 17 * sin(clamp((a - L) / (R - L)) * PI) ** 0.55, lo = (a) => T + 8 + 6 * sqrt(max(0, 1 - ((mod(a + 0.5 - L, p) - p / 2) / (p / 2)) ** 2)), red = (a) => floor((a + 0.5 - L) / p) % 2 === 0;
  for (const c of [0, 1]) K.field([L, T - 26, R - 1, T + 16], (a, b) => red(a) === !!c && b >= top(a) && b < lo(a), (a, b) => 18 + (b < T ? 4 * sin(clamp((a - L) / (R - L)) * PI) : 2), c ? { R: A.crimson, b: 1.15, amp: 2, tex: 'cloth' } : { R: A.linen, b: 1.35, amp: 2, tex: 'cloth' }, { t: (a, b) => (b >= T && b < T + 2 ? -1.5 : b >= T + 2 ? -0.35 : 0.5 - 0.05 * (T - b)) + (mod(a - L, p) < 1 ? -0.8 : 0) + (b > lo(a) - 1.6 ? 0.9 : 0) });
  K.after.push((I) => { for (const [a, b, c] of [[-44, -14, 0], [26, -12, 1]]) for (let j = 0; j < 8; j++) for (let i = 0; i < 9; i++) { const e = i === 0 || j === 0 || i === 8 || j === 7; if (e ? (i + j) % 2 : 1) I.px(cx + a + i, T + b + j, e ? A.linen[0] : c ? E.wood[2] : F.slate[2]); } });   // (two patches)
  for (const s of [-1, 1]) { const X = cx + s * w / 2; wound(K, Array.from({ length: 11 }, (_, i) => [X + 7 * sin(i * 1.25 + (s > 0 ? 1 : 0)), f - 4 - i * (h - 20) / 10]), { lean: 1, rose: 21, from: s > 0 ? 9 : 16 }); bow(K, X, T + 14); } swag(K, x0 + 8, T + 17, x1 - 8, T + 17, 11, { rose: 17, from: 8 });
  // and hung in the middle of it a bell: a kettle hat, with a spoon in it
  K.after.push((I) => { for (let y = T + 14; y < T + 30; y++) I.px(cx, y, y % 3 === 2 ? INK : at(IR, 3)); }); stamp(K, cx - 8, T + 42, ['......iiii......', '....iicddcii....', '...icbcddcbai...', '...ibbcccbaai...', '..iibbcccbaaii..', '.iaabbccccbaaai.', 'iccccddddccccbbi', '.iiiiiiiiiiiiii.', '.......iwi......', '.......iwi......', '......iwwWi.....', '.......iii......'], { i: INK, a: at(IR, 2), b: at(IR, 3), c: at(IR, 4), d: at(IR, 5), w: E.wood[3], W: E.wood[4] });
}
// the priest: a helmet on a stake, in a sack dyed black, with bands; his book is open on a drum
const HELM = {
  kettle: ['......iiiiii......', '....iiccddccii....', '...iabccddccbai...', '...iabbcddccbai...', '..iiabbbccccbbii..', '..iaabbbbccccbbi..', '.iiaaaaaabbbbbbii.', 'iccccccdddddccccbi', 'iabbbbbccccccbbbai', '.iiiiiiiiiiiiiiii.', '....ikkkkkkkki....', '.....iiiiiiii.....'],
  sallet: ['......iiiiii......', '....iiddccccii....', '...iddddccbbbai...', '..icdddcccbbbaai..', '..icddccccbbbaai..', '.iccddcccbbbbbaai.', '.iiiiiiiiiibbbaai.', '.ikkkkkkkkkkibbaai', '.iiiiiiiiiikibbaai', '.icddccbbbbiibbaai', '..iccdccbbbbbbaaai', '...iiccbbbbiiiiii.', '.....iiiiii.......'],
  great: ['...iiiiiiiiii...', '..iccddddccbbi..', '.icdddccccbbaai.', '.icddcccccbbaai.', '.icddcccccbbaai.', '.iiiiiiiiibbaai.', '.ikkkkikkkibaai.', '.iiiiidiiiibaai.', '.iccccdcccbbaai.', '.icckcdckcbbaai.', '.icccckcccbbaai.', '.icckcdckcbbaai.', '.icccckcccbbaai.', '..icccdccbbaai..', '...iiccbbbaii...', '.....iiiiii.....'],
  basc: ['........iii......', '.......icbai.....', '......iccbbai....', '.....icddcbbai...', '....icdddcbbbai..', '....icddccbbbaai.', '...iiiiiiicbbaai.', '..icckkkkkibbaai.', '.icddiiiikibbaai.', 'icddccckcbibbaai.', '.iicckcccbibbaai.', '...iicccciibbaai.', '.....iiiiibbbaai.', '......icbbbbbaai.', '.......iiiiiiii..'],
  pail: ['.iiiiiiiiiii.', '.iccddccbbai.', '..iiiiiiiii..', '.iccdccbbbai.', '.ikkcckkbbai.', '.ikkdckkbbai.', 'iccddccbbbbai', 'iccddccbbbbai', 'iiiiiiiiiiiii'],
};
const steel = (r = IR, k = 0) => ({ i: INK, k: INK, a: at(r, 1 + k), b: at(r, 2 + k), c: at(r, 3 + k), d: at(r, 4 + k) });
// a coat on a cross of sticks: a neck, shoulders, two sleeves hung down with a stick's end out of each, a belt, and the skirts of it over the bench
const coat = (K, x, y0, y1, w, R, o = {}) => {
  const H = y1 - y0, z = o.z ?? 8, hw = (y) => { const v = (y - y0) / H; return v < 0.2 ? 3 + (w / 2 - 3) * sqrt(v / 0.2) : v < 0.74 ? w / 2 : w / 2 - 2.5 + 3 * (v - 0.74) / 0.26; }, arm = w / 2 - 4.6; K.timber(x, y1 + 6, x, y0 - 8, 2.6, M.pale, { ...st, z }); for (const s of [-1, 1]) K.timber(x + s * (w / 2 - 2.2), y0 + H * 0.7, x + s * (w / 2 - 1.6), y0 + H * 0.88, 2, M.pale, { ...st, z: z + 2 });
  K.field([x - w, y0, x + w, y1], (a, b) => abs(a + 0.5 - x) < hw(b), (a, b) => { const u = abs(a + 0.5 - x), v = (b - y0) / H; return z + (u > arm && v > 0.24 && v < 0.74 ? 3.4 * sqrt(max(0, 1 - ((u - arm - 2.4) / 3) ** 2)) : 2 + 4 * sqrt(max(0, 1 - (u / hw(b)) ** 2))); }, { R, b: o.b ?? 2.2, amp: 2.4, tex: 'cloth' }, { t: (a, b) => { const u = a + 0.5 - x, v = (b - y0) / H; return (abs(abs(u) - arm) < 0.7 && v > 0.26 ? -1.7 : 0) + (v > 0.56 && v < 0.56 + 2 / H && abs(u) < arm ? -1.8 : 0) + (v > 0.6 && abs(u) < arm && mod(u + 1.4, 5) < 1.1 ? -0.9 : 0) + (abs(u + 2) < 0.6 && v < 0.56 ? -0.9 : 0) + (v > 0.66 && v < 0.74 && abs(u) > arm ? 1 : 0) + (abs(u) > hw(b) - 1 ? -1.4 : 0) + (v < 0.2 ? 0.6 : 0); } });
};
export function priest(K, x, f) {
  coat(K, x, f - 62, f - 6, 26, [E.hall[1], E.hall[2], E.hall[3], E.hall[4], E.hall[5]], { b: 1.8 }); stamp(K, x - 7, f - 60, HELM.great, steel(A.silver, -1)); stamp(K, x - 5, f - 47, ['iiiiiiiii', 'iwwwiwwwi', 'iwWwiwWwi', 'iwWwiwWwi', '.iii.iii.'], { i: INK, w: A.linen[4], W: A.linen[3] });
}
export function lectern(K, x, f) {
  K.field([x - 15, f - 27, x + 15, f - 1], (a, b) => abs(a + 0.5 - x) < 13.4 + (b < f - 23 || b > f - 5 ? 1.4 : 0), (a) => 10 + 9 * sqrt(max(0, 1 - ((a + 0.5 - x) / 15) ** 2)), { R: A.copper, b: 2.2, amp: 2.6, tex: 'none' }, { t: (a, b) => (b < f - 23 || b > f - 5 ? 0.8 : abs(mod(a - x + (b - f + 14) * 0.45 * (floor((b - f + 27) / 1) % 1 ? 1 : 1), 9) - 4.5) < 0.8 ? 1.5 : 0) + (b === f - 23 || b === f - 5 ? -1.5 : 0) });
  stamp(K, x - 10, f - 27, ['...iiiiii.iiiiii...', '..iwwwwwwiwwwwwwi..', '.iwWwWWwwiwwWWwWwi.', '.iwwwwwwwiwwwwwwwi.', 'iiiiiiiiiiiiiiiiiii', '.ibbbbbbbbbbbbbbbi.'], { i: INK, w: A.linen[3], W: A.linen[1], b: E.carpet[2] });
}

// ---------------------------------------------------------------- the guests
// (they look to the altar, which is to the left of them)  k: whose head, whose coat, and what is about them
const GUEST = [
  { h: 'sallet', R: 'slate', w: 23, up: 27, rose: 1 }, { h: 'basc', R: 'plum', w: 21, up: 24, wipe: 1 }, { h: 'pail', R: 'ochre', w: 16, up: 14, rose: 1 }, { h: 'great', R: 'olive', w: 26, up: 28, bonnet: 1 }, { h: 'kettle', R: 'teal', w: 22, up: 24, nod: 1 }, { h: 'kettle', R: 'copper', w: 22, up: 26, flower: 1 },
];
export function guests(K, x, f, L, o = {}) {
  const p = o.p ?? 28, w = L.length * p + 10; for (const s of [-1, 1]) K.field(box(x + s * (w / 2 - 12), f - 7, 12), (a, b) => abs(a + 0.5 - x - s * (w / 2 - 12)) < 8.4 + 1.6 * cos((b - f + 7) / 7 * 1.4) && b >= f - 14 && b < f, (a) => 6 + 6 * sqrt(max(0, 1 - ((a + 0.5 - x - s * (w / 2 - 12)) / 11) ** 2)), { ...M.oak, b: 1 }, { t: (a, b) => (abs(b - f + 11) < 1 || abs(b - f + 3) < 1 ? -1.4 : 0) + (mod(a - x, 5) < 1 ? -0.6 : 0) });
  L.forEach((k, i) => { const G = GUEST[k], X = x + (i - (L.length - 1) / 2) * p, T = f - 18 - G.up, r = { slate: F.slate, plum: A.plum, ochre: F.ochre, olive: F.olive, teal: F.teal, copper: A.copper }[G.R]; coat(K, X, T, f - 17, G.w, r, { b: 0.9, z: 10 }); const H = HELM[G.h], hw = H[0].length >> 1, hy = T + 4 + (G.nod ? 5 : 0), hx = X - hw - (G.nod ? 5 : 0);
    stamp(K, hx, hy, H, { ...steel(IR, -1), d: at(A.silver, 1) }); const t = hy - H.length;
    if (G.rose) bow(K, X - 3, T + 10, 0, 1);
    if (G.flower) stamp(K, hx + 5, t + 7, ['.rRr.g', 'rRPRgg', '.rRr..', '.gg...'], { r: R4[1], R: R4[2], P: R4[3], g: at(LEAF, 3) });
    if (G.bonnet) stamp(K, hx - 1, t + 14, ['.....iiiiiiiii....', '...iilLLLLlllii...', '..ilLLLLllllllli..', '.ilLLLlllllllllli.', 'ilLLllllllllllllli', 'iLiLiLiiillllllli.', '.i.i.i...ilillllli', '..........illlllli', '..........ililllli', '...........illllli', '...........illlli.', '..........iliilli.', '...........i..ii..'], { i: INK, l: A.crimson[1], L: A.crimson[2] });
    if (G.wipe) { K.timber(X, T + 8, X - 11, T + 1, 2.2, M.pale, { ...st, z: 16 }); K.timber(X - 11, T + 1, X - 10, T - 8, 2.2, M.pale, { ...st, z: 16 }); stamp(K, X - 16, T + 2, ['.iiiii..', 'iwwwwwi.', 'iwWwwWwi', 'iwWwwWwi', '.iwWwwi.', '.iwwWwi.', '..iwwi..', '...ii...'], { i: INK, w: A.linen[2], W: A.linen[1] }); } });
  K.slab(quad(x - w / 2, f - 18, w, 5), { ...M.oak, b: 1.1 }, { z: 24, bev: 1.4, h: 2, uv: (a, b) => [a, b] });
}

// ---------------------------------------------------------------- the cake
export function cake(K, x, f) {
  const Y = f - 28; for (const s of [-1, 1]) { K.timber(x + s * 27, f, x + s * 19, Y + 2, 5, M.oak, { ...st, z: 6 }); K.timber(x + s * 13, f, x + s * 21, Y + 2, 5, M.oak, { ...st, z: 4 }); } K.slab(quad(x - 34, Y - 2, 68, 5), M.oak, { z: 16, bev: 1.4, h: 2, uv: (a, b) => [a, b] });
  K.field([x - 32, Y - 3, x + 32, Y + 15], (a, b) => b < Y + 6 + 7 * abs(sin((a - x) / 64 * PI * 3)), (a) => 20 + 2 * sin((a - x) * 0.6), { R: A.linen, b: 1.6, amp: 2, tex: 'cloth' }, { t: (a, b) => (mod(a - x + 2, 8) < 1.2 && b > Y + 2 ? -1 : 0) });
  const IC = { R: A.linen, b: 1.9, amp: 2.8, tex: 'none' }, T = [[24, 17], [17, 15], [10, 13]]; let y = Y - 3;
  T.forEach(([r, h], i) => { const y1 = y, y0 = y - h, dx = i === 2 ? 2 : 0; K.field([x - r + dx, y0 - 3, x + r + dx, y1 - 1], (a, b) => b >= y0 || mod(a - x - dx + 60, 6) < 3.5, (a) => 22 - i * 3 + 9 * sqrt(max(0, 1 - ((a + 0.5 - x - dx) / (r + 1)) ** 2)), IC, { t: (a, b) => { const v = b - y0, u = mod(a - x - dx + 60, 10) / 10; return (abs(v - 4 - 3.4 * sin(u * PI)) < 0.8 ? -1.7 : 0) + (v < 0 ? 0.3 : v < 1 ? -0.8 : 0) + (b >= y1 - 2 ? -0.7 : 0); } });
    K.after.push((I) => { for (let a = -r + 3; a < r - 2; a += 10) { I.px(x + dx + a, y0 + 4, R4[2]); I.px(x + dx + a + 1, y0 + 4, R4[1]); I.px(x + dx + a, y0 + 5, R4[1]); } }); y = y0; });
  // what came through the window, and stayed; and what it did
  const bx = x + 9, by = Y - 27; K.field(box(bx, by, 9), (a, b) => hypot(a + 0.5 - bx, b + 0.5 - by) < 7.6, (a, b) => 34 + 7 * sqrt(max(0, 1 - (hypot(a + 0.5 - bx, b + 0.5 - by) / 8) ** 2)), { ...M.iron, b: 2 }, {}); K.after.push((I) => { for (const L of [[[9, -4], [12, -6], [14, -5]], [[-8, 2], [-11, 4], [-13, 3], [-15, 6]], [[-3, 8], [-4, 11], [-6, 13], [-5, 16]], [[6, 7], [9, 10], [9, 13]]]) for (let i = 0; i < L.length - 1; i++) { const n = max(abs(L[i + 1][0] - L[i][0]), abs(L[i + 1][1] - L[i][1])); for (let k = 0; k <= n; k++) I.px(bx + round(lerp(L[i][0], L[i + 1][0], k / n)), by + round(lerp(L[i][1], L[i + 1][1], k / n)), A.linen[0]); } });
  stamp(K, x - 6, y + 1, ['..iii...........', '.iyyyi..........', '.iBssi..........', '.iBBsi..........', '..iri...........', '.iwRwi..........', '.iwrwi..........', '.iwWwi...i..i...', 'iwwWwwi.ibi.ibi.', 'iwWwWwi.ibi.ibi.', 'iwWwWWi.ibbiibbi', 'iiiiiii.iiiiiiii'], { i: INK, y: E.gold[4], B: E.hall[0], s: '#d8b6b0', r: R4[1], R: R4[2], w: A.linen[4], W: A.linen[2], b: E.wood[1] });
}

// ---------------------------------------------------------------- the board. She has got as far as the first of the second word, and only the one side of it
const LET = { J: ['....oo', '....oo', '....oo', '....oo', '....oo', 'oo..oo', 'oo..oo', 'oooooo', '.oooo.'], U: ['oo..oo', 'oo..oo', 'oo..oo', 'oo..oo', 'oo..oo', 'oo..oo', 'oo..oo', 'oooooo', '.oooo.'], S: ['.ooooo', 'oooooo', 'oo....', 'ooooo.', '.ooooo', '....oo', '....oo', 'oooooo', 'ooooo.'], T: ['oooooo', 'oooooo', '..oo..', '..oo..', '..oo..', '..oo..', '..oo..', '..oo..', '..oo..'], m: ['oo...', 'ooo..', 'oooo.', 'oo.o.', 'oo...', 'oo...', 'oo...', 'oo...', 'oo...'] };
export function board(K, x, y) {
  const w = 58, h = 38, x0 = x - w / 2; for (const s of [-1, 1]) K.timber(x + s * 20, y, x + s * 3, y - 15, 1.6, M.pale, { ...st, z: 4 }); K.slab(quad(x - 2, y - 17, 5, 5), M.iron, { z: 8, bev: 1, h: 2 });
  for (let i = 0; i < 3; i++) { const d = [0, 2, -1][i]; K.slab(quad(x0 + d, y + i * 13, w + (i === 1 ? -3 : 0), 12), { ...M.oak, b: 2.5 }, { z: 6, bev: 1.2, h: 2, uv: (a, b) => [a + i * 40, b] }); }
  K.after.push((I) => { const c = [A.linen[4], A.linen[3]], put = (g, X, Y) => LET[g].forEach((r, j) => { for (let a = 0; a < r.length; a++) if (r[a] === 'o') I.px(X + a, Y + j, c[(a + j) % 5 === 0 || j > 6 ? 1 : 0]); }); [...'JUST'].forEach((g, i) => put(g, x0 + 12 + i * 9, y + 5)); put('m', x0 + 9, y + 21); for (const [a, b, n] of [[16, 14, 5], [31, 14, 3], [45, 14, 8], [10, 30, 5]]) for (let j = 0; j < n; j++) I.px(x0 + a, y + b + j, c[1]); });
}
// her paint, and the brush across it
export const paint = (K, x, f) => stamp(K, x - 8, f, ['.............ii.', '............iBbi', '...........iBbi.', '..........iBbi..', '..iiiiiiiiBbi...', '.iwwwwwwwiwwii..', 'iWwwwwwwwwwwWWi.', 'icWWwWWWWWwWcai.', 'icbbwbbbbbwbbai.', 'icbbwbbbbbbbbai.', 'icbbwbbbbbbbbai.', '.icbbbbbbbbbai..', '..iiiiiiiiiii...'], { i: INK, b: at(IR, 2), B: E.wood[4], w: A.linen[4], W: A.linen[3], a: at(IR, 1), c: at(IR, 4) });

// ---------------------------------------------------------------- the butts. d: which way it looks. A thick mat of plaited straw on two legs, seen from the side of it; hers is the heart
export function butt(K, x, f, d = 1) {
  const h = 84, cy = f - 48, rx = 13, ry = 33, T = 9, R = { R: F.ochre, b: 2.6, amp: 2.6, tex: 'none' }; K.timber(x - d * 20, f, x - d * 6, f - h - 4, 6, M.oak, { ...st, z: 4 }); K.timber(x + d * 9, f, x - d * 2, f - h, 5, M.oak, { ...st, z: 6 });
  const In = (a, b, o = 0) => ((a + 0.5 - x - o) / rx) ** 2 + ((b + 0.5 - cy) / ry) ** 2 < 1; K.field([x - rx - T, cy - ry, x + rx + T, cy + ry], (a, b) => { for (let k = 0; k <= T; k += 1.5) if (In(a, b, -d * k)) return true; return false; }, () => 12, { ...R, b: 1.7 }, { t: (a, b) => (mod(b, 4) < 1 ? -1 : 0) });
  K.field([x - rx, cy - ry, x + rx, cy + ry], (a, b) => In(a, b), () => 18, R, { t: (a, b) => { const u = (a + 0.5 - x) / rx, v = (b + 0.5 - cy) / ry, r = hypot(u, v), n = r * 6; return (mod(n, 1) < 0.24 ? -1.5 : 0.25) + (hash(floor(n), floor(Math.atan2(v, u) * 7)) - 0.5) * 0.7 - (d * u > 0.6 ? 0 : 0.2); } });
  K.after.push((I) => { for (let b = -20; b < 22; b++) for (let a = -10; a < 10; a++) { const u = (a + 0.5) / 7.6, v = -(b + 0.5) / 17, q = (u * u + v * v - 0.72) ** 3 - u * u * v * v * v * 1.6; if (q < 0) I.px(x + a, cy + b, hash(a, b, 4) < 0.12 ? F.ochre[2] : q > -0.012 ? R4[1] : u < -0.2 && v > 0.2 ? R4[3] : R4[2]); } });
  // where she has had it before now: two holes, and one that broke off
  stamp(K, x - 5, cy - 9, ['.ii.', 'iKKi', 'iKKi', '.ii.'], { i: F.ochre[1], K: INK }); stamp(K, x + 1, cy + 15, ['.ii.', 'iKKi', '.ii.'], { i: F.ochre[1], K: INK }); K.timber(x + d * 1, cy + 24, x + d * 17, cy + 27, 3, M.pale, { ...st, z: 26 }); K.after.push((I) => { for (const [a, b] of [[17, 25], [18, 27], [17, 28], [19, 26]]) I.px(x + d * a, cy + b, E.wood[4]); });
}

// ---------------------------------------------------------------- the church door: along the head of the hole, a bow to each side of it; and the top of the ladder she came up by
export function door(K, P, sill) { wound(K, P, { rose: 17, from: 8 }); bow(K, P[0][0], P[0][1]); bow(K, P.at(-1)[0], P.at(-1)[1]); const [x, y] = sill; for (const s of [-1, 1]) { K.timber(x + s * 9 - 5, y + 22, x + s * 9, y - 44, 4.4, M.oak, { ...st, z: 2 }); K.timber(x + s * 9, y - 42, x + s * 9 + 11, y - 47, 3, M.iron, { ...st, z: 6 }); K.timber(x + s * 9 + 11, y - 47, x + s * 9 + 13, y - 39, 2.6, M.iron, { ...st, z: 6 }); } for (const b of [-34, -20, -6, 8]) K.timber(x - 11 + (b + 34) * -0.07, y + b, x + 11 + (b + 34) * -0.07, y + b, 3, M.pale, { ...st, z: 0 }); bow(K, x, y - 32, 0); }

// ---------------------------------------------------------------- the presents: a ram, new, with a bow on it; and shot, done up
export function presents(K, x, f) {
  const y = f - 15, x0 = x - 46, x1 = x + 40; for (const a of [x - 26, x + 22]) K.slab([[a - 9, f], [a - 5, f - 8], [a + 5, f - 8], [a + 9, f]], M.oak, { z: 6, bev: 1.4, h: 2 });
  K.field([x0, y - 9, x1, y + 8], (a, b) => abs(b + 0.5 - y) < 8.4, (a, b) => 10 + 8 * sqrt(max(0, 1 - ((b + 0.5 - y) / 9) ** 2)), { ...M.oak, b: 2.5 }, { t: (a, b) => { const u = a - x0; return (abs(u - 20) < 2.5 || abs(u - 72) < 2.5 ? 1.2 : 0) + (abs(u - 17) < 0.7 || abs(u - 23) < 0.7 || abs(u - 69) < 0.7 || abs(u - 75) < 0.7 ? -1.5 : 0) + (mod(b + 2 * vnoise(a / 20, 3), 5) < 1 ? -0.5 : 0); }, uv: (a, b) => [a, b] });
  K.slab([[x0 + 2, y - 10], [x0 - 8, y - 9], [x0 - 15, y - 4], [x0 - 17, y], [x0 - 15, y + 5], [x0 - 8, y + 9], [x0 + 2, y + 10]], { ...M.iron, b: 2.8 }, { z: 14, bev: 5, h: 7 });
  K.after.push((I) => { for (let b = -9; b < 9; b++) for (let a = 0; a < 7; a++) I.px(x - 5 + a, y + b, a === 0 || a === 6 ? BOW[0] : b < -3 ? BOW[2] : BOW[1]); }); bow(K, x - 2, y - 10);
  for (const [a, b] of [[62, 0], [78, 0], [70, 1]]) { const X = x + a, Y = f - 8 - b * 14; K.field(box(X, Y, 9), (p, q) => hypot(p + 0.5 - X, q + 0.5 - Y) < 8, (p, q) => 12 + b * 3 + 7 * sqrt(max(0, 1 - (hypot(p + 0.5 - X, q + 0.5 - Y) / 8.4) ** 2)), { ...M.iron, b: 2.3 }, {}); K.after.push((I) => { for (let q = -8; q < 8; q++) { const e = round(2.4 * sqrt(max(0, 1 - (q / 8) ** 2))); I.px(X - 1 - e, Y + q, BOW[1]); I.px(X - e, Y + q, BOW[2]); } }); if (b) bow(K, X - 2, Y - 8, 0); }
}
// petals along the carpet's edge
export const strewn = (K, x0, x1, f, n) => K.after.push((I) => { for (let i = 0; i < n; i++) { const x = round(lerp(x0, x1, (i + 0.8 * hash(i, x0)) / n)), c = R4[1 + floor(hash(i, 5) * 3)], w = hash(i, 9) < 0.5 ? 2 : 3; for (let a = 0; a < w; a++) I.px(x + a, f - 1, c); if (w === 3) I.px(x + 1, f - 2, R4[3]); } });
void disc; void harpoon; void F;

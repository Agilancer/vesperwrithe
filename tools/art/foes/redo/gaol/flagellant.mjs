// The Flagellant (the Gaol), remade from scratch. A penitent, not a priest of anything: an emaciated barefoot monk
// stripped to the waist, his undyed habit pulled down and hanging from a rope belt, every rib showing, his back laid
// open in stripes; a tonsure, a penance collar of iron with spikes turned out, his eyes rolled up white; a string of
// bone beads told in his far hand; and a scourge of five knotted cords.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// cords are painted, key by key, after the figure is finished (cords() below): they trail the handle, hang, crack and
// drag, and only the bunch of them is outlined, never each one. The habit's hanging sleeve is cloth the game
// hangs on him (src/foes/redo/flagellant.js): this painter gives its hoist.
import { clip, joint, sculpt, drape, inlay, haft, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, INK, hash, min, max, hypot, sin, PI, mix } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const SKIN = D.skin, HABIT = D.sack, HEMP = D.hemp, IRON = G.steel, BLOOD = ENV.blood, WOOD = ENV.wood, BLK = G.black, LINEN = G.linen, BONE = D.bone, BRASS = G.brass;
const SKIN_F = dim(SKIN, 1);
const K = { w: 7, h: 52, n: 7 };
const GLOW = new Set([LINEN[4], BLOOD[3], IRON[6]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head, four ways: h the ring of hair about the tonsure (H where the light finds it), s S the gaunt face, k the
// brow, W the eyes rolled up (r: come down, red), n the nose, o the open mouth, c C the throat; i I t the iron collar
// and its spikes. A head's pivot is the pit of the throat.
const COLLAR = [
  '..t.iiIIIIII.t',
  '....iiIIIIIIi',
  '..t..iiIIII..t'];
const HEADS = {
  // telling his prayers: the lips barely part
  level: { px: [
    '.....hSSSSh',
    '...hHSSSSSSh',
    '..hHhsSSSSShh',
    '..hhhssSSSSSS',
    '..hhssSkkSkkS',
    '...sssSWrSWrn',
    '...ssssSSSSnn',
    '...sssSssSSS',
    '....sssSooS',
    '.....ccSSS'], at: [7, 11] },
  // set on the hero: the jaw dropped on the breath of the stroke
  open: { px: [
    '.....hSSSSh',
    '...hHSSSSSSh',
    '..hHhsSSSSShh',
    '..hhhssSSSSSS',
    '..hhssSkkSkkS',
    '...sssSWrSWrn',
    '...ssssSSSSnn',
    '...sssSSoooS',
    '....sssSoooS',
    '....sssSSoS',
    '.....ccCSS'], at: [7, 12] },
  // thrown back, howling at the vault: the throat bared, the crown behind him
  back: { px: [
    '.......SSSS',
    '....SSSSSSS.n',
    '..hHSSSSSkkSnn',
    '.hSSSSSSSkWSSn',
    '.hSSSSSSSSWrS.S',
    '.hhSSSSSSSSSooSS',
    '.hhhsSSSSSoooooS',
    '..hhssSSSSooooSS',
    '..hhhssSSSSooSS',
    '...hhsssSSSSS',
    '.....sssSCC',
    '......cccCC'], at: [8, 13] },
  // bowed: the bare crown toward the hero, the eyes under the brow
  down: { px: [
    '.......hhhhh',
    '.....hHHSSSSh',
    '....hHhSSSSSSh',
    '...hhhhSSSSSSh',
    '...hhhssSSSSSh',
    '...hhsssSSSSkS',
    '...hssssSSkkWr',
    '....ssssSSWrSS',
    '....csssSSSSnn',
    '.....csssoooSn',
    '......ccssSS'], at: [7, 12] },
};
const PRONE = [   // down on his face, the crown away from him; the collar stands on edge behind it
  '..t...hhhhh',
  '..i.hhHHHHhh',
  't.iihhhHHHHSS',
  '.iIIshhhhhSSSSh',
  '.iIIsshhhsSSSSSh',
  '.iIIssssssSSSSSh',
  '.iIIcsssSSSSSSh',
  't.iIcssSkkSSSh',
  '..i.csSSSSkSh',
  '..t..cooSnnS'];
const cache = new Map();
const HK = (eye) => ({ h: BLK[1], H: BLK[3], s: SKIN[1], S: SKIN[3], k: SKIN[0], W: eye ? LINEN[4] : SKIN[2], r: eye > 1 ? BLOOD[3] : eye ? LINEN[3] : SKIN[1], n: SKIN[4], o: BLOOD[0], i: ENV.iron[1], I: ENV.iron[3], t: ENV.iron[5], c: SKIN[1], C: SKIN[2] });
function head(which, eye) {
  const id = 'head_' + which + eye; let g = cache.get(id); if (g) return g;
  if (which === 'prone') { g = grid(PRONE.map((r) => r.padEnd(17, '.')).join('\n'), HK(eye)); g.pivot = [2, 6]; }
  else { const h = HEADS[which], off = h.at[0] - 7, rows = [...h.px, ...COLLAR.map((r) => '.'.repeat(off) + r)]; g = grid(rows.map((r) => r.padEnd(20, '.')).join('\n'), HK(eye)); g.pivot = h.at; }
  cache.set(id, g); return g;
}
const mk = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const SP = (S) => ({ a: S[1], b: S[2], c: S[3], d: S[4], e: S[5] ?? S[4] });
const FOOT = `
  .bc....
  .bcc...
  abccdc.
  aabccdd`;
const TOES = `
  .bcc.
  abbcc
  .abcd
  ..bcd`;                                        // the heel up, the toes under it (he kneels; he lies)
const FIST = `
  .bcd.
  bcddc
  bcdcc
  abccb
  .abb.`;
const OPEN = `
  ..c.d.d
  .bcdcdd
  .bcddd.
  abcdcd.
  abccc..
  .abb...`;
// blood off the stripes: three or four short strokes thrown up and back from the place the cords fell
const flecks = (L, q, n, seed) => { for (let i = 0; i < n; i++) { const d = dir(205 + i * 24 + hash(i, seed, 1) * 12), o = 5 + hash(i, seed, 2) * 4 + (seed & 1) * 3, a = add(q, d, o), b = add(a, d, 3); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), BLOOD[2]); L.rect(R(b[0]), R(b[1]), 2, 2, BLOOD[3]); } };

// ---------------------------------------------------------------- the scourge's cords, on the finished key
// c: { at (the handle's tip), a -> b (the angle the bunch leaves at, and ends at: the lag), len 18, sp [spread at the
// root, at the tips] (degrees between cords), pw (how late it bends), front (over the body), floor }
// or, on a blow, { at, cut: [c1, c2, end], piv }: the stroke itself, one crescent of four cords that leaves the handle's
// tip, runs out along c1 and trails back along the way it came to `end` (piv: what it swings about; the inner cords lie on
// that side of the outer one): solid where they run together, parting to four red tips
const lerp = (a, b, t) => a + (b - a) * t;
function cordPts(c) {
  const out = [];
  if (c.cut) { const [c1, c2, e] = c.cut, v = c.piv || [8, -42], inn = (q, d) => { const w = sub(v, q), l = hypot(...w) || 1; return add(q, w, d / l); };
    for (let k = 0; k < 4; k++) { const a = c.at, b = inn(c1, k * 1.6), d = inn(c2, k * 3.6), z = add(inn(e, k * 2.4), sub(c2, e), k * 0.09), q = []; for (let s = 0; s <= 40; s++) { const t = s / 40, u = 1 - t; q.push([0, 1].map((i) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * d[i] + t * t * t * z[i])); } out.push(q); }
    return out; }
  const n = 4, [s0, s1] = c.sp || [17, 2], L = c.len ?? 19;
  for (let i = 0; i < n; i++) { const k = i - 1.5, len = L * [0.88, 1, 0.94, 0.82][i]; let q = [c.at[0], c.at[1]]; const pts = [q];
    for (let s = 1; s <= len; s++) { const t = s / len, an = lerp(c.a, c.b, t ** (c.pw ?? 0.8)) + k * lerp(s0, s1, t ** 0.7); q = add(q, dir(an)); if (c.floor !== undefined && q[1] > c.floor) q = [q[0] + Math.sign(dir(an)[0] || 1) * 0.6, c.floor - (i & 1)]; pts.push(q); }
    out.push(pts); }
  return out;
}
function cords(im, st, c) {
  const all = cordPts(c).map((q) => q.map((p) => st.P(p).map(R))), W = im.w, on = new Map(), key = (x, y) => y * W + x, floor = st.frame.oy;
  const put = (x, y, v) => { if (y < floor && x >= 0 && x < W && y >= 0) on.set(key(x, y), v); };
  const hull = new Img(im.w, im.h);
  for (let i = 0; i + 1 < all.length; i++) { const m = (q) => q.slice(0, Math.ceil(q.length * 0.7)); hull.poly([...m(all[i]), ...m(all[i + 1]).reverse()], INK); }
  for (const i of [3, 0, 2, 1]) { const q = all[i], tone = c.cut ? [5, 3, 4, 2][i] : [3, 4, 3, 4][i];
    for (let s = 0; s + 1 < q.length; s++) { const [x0, y0] = q[s], [x1, y1] = q[s + 1], m = max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let k = 0; k <= m; k++) { const x = R(lerp(x0, x1, k / m)), y = R(lerp(y0, y1, k / m)); put(x, y, HEMP[tone]); } }
    const e = [min(q[q.length - 1][0], W - 2), min(q[q.length - 1][1], floor - 2)]; for (const [dx, dy, v] of [[0, 0, i < 2 || !c.cut ? 3 : 2], [1, 0, 2], [0, 1, 2], [1, 1, 1]]) put(e[0] + dx, e[1] + dy, BLOOD[v]);
    if (!c.cut) { const k = q[Math.floor(q.length * 0.66)]; put(k[0], k[1], HEMP[5]); put(k[0] + 1, k[1], HEMP[2]); }   // a knot in each
  }
  // the bunch: dark between the cords at their root, one line of ink about the whole, none between them at the tips
  const free = (x, y) => x >= 0 && y >= 0 && x < W && y < floor && (c.front || !im.a(x, y)), put2 = (x, y, v) => { if (free(x, y) && !on.has(key(x, y))) im.px(x, y, v); };
  if (c.cut) for (let y = 0; y < floor; y++) for (let x = 0; x < W; x++) if (hull.a(x, y)) put2(x, y, HEMP[1]);
  for (const k of on.keys()) { const x = k % W, y = (k - x) / W; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) put2(x + dx, y + dy, hull.a(x + dx, y + dy) ? HEMP[c.cut ? 1 : 0] : INK); }
  for (const [k, v] of on) { const x = k % W, y = (k - x) / W; if (c.front || !im.a(x, y) || im.get(x, y) === INK || im.get(x, y) === HEMP[0]) im.px(x, y, v); }
}
// his beads, on the finished key: four of bone on a string, a gap between each and the next, and a small brass cross; a:
// the way they hang (0: straight down), c: how much more each lags
function beads(im, st, q, a, c = 0, back = false) {
  const on = new Map(), W = im.w, put = (x, y, v) => { if (y < st.frame.oy) on.set(y * W + x, v); };
  let p = add(q, [0, 1]); const at = [];
  for (let i = 0; i < 4; i++) { p = add(p, dir(a + c * i), 4); at.push(p); } const e = add(p, dir(a + c * 4), 4);
  let u = q; for (const v of [...at, e]) { const A = st.P(u).map(R), B = st.P(v).map(R), n = max(Math.abs(B[0] - A[0]), Math.abs(B[1] - A[1]), 1); for (let i = 0; i <= n; i++) put(R(lerp(A[0], B[0], i / n)), R(lerp(A[1], B[1], i / n)), WOOD[2]); u = v; }
  for (const v of at) { const [x, y] = st.P(v).map(R); put(x, y, BONE[4]); put(x + 1, y, BONE[3]); put(x, y + 1, BONE[3]); put(x + 1, y + 1, BONE[1]); }
  const [x, y] = st.P(e).map(R); for (let i = 0; i < 5; i++) put(x, y + i, BRASS[i === 1 ? 6 : 5]); put(x - 1, y + 1, BRASS[5]); put(x + 1, y + 1, BRASS[4]);
  for (const k of [...on.keys()]) for (const d of [1, -1, W, -W]) if (!on.has(k + d) && k + d < st.frame.oy * W && !(back && im.d[k + d])) im.d[k + d] = INK;
  for (const [k, v] of on) if (!back || !im.d[k] || im.d[k] === INK) im.d[k] = v;
}

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-1, -31], lean: 18, head: 'level', nf: [5, 0], ff: [-6, 0], nh: [11, -33], ha: 115, nb: 1, fh: [9, -41], fb: 1, fhand: 'open', eye: 1, bd: [0, 0], tw: 0 });
const IDLE_DUR = [7, 6, 11, 4, 10, 7, 6, 5], WALK_DUR = [6, 5, 9, 4, 8, 6, 5, 5], SPEED = 0.33;
// the scourge over his own back: brought up, HELD over the shoulder, cracked down, the flinch, dragged off again
const SELF = {
  nh: [[12, -34], [12, -46], [-1, -58], [-3, -50], [-2, -46], [2, -46], [9, -43], [13, -38]], ha: [112, 150, 205, 262, 285, 250, 190, 140], nb: [1, 1, -1, -1, -1, -1, 1, 1],
  lean: [18, 14, 8, 20, 30, 27, 23, 20], dy: [0, -1, -1, 1, 3, 2, 1, 0], head: ['level', 'level', 'level', 'open', 'back', 'down', 'level', 'level'], eye: [1, 1, 1, 1, 0, 1, 1, 1], sting: [0, 0, 0, 1, 2, 0, 0, 0],
  fh: [[9, -41], [9, -42], [10, -44], [9, -42], [7, -39], [8, -39], [9, -40], [9, -41]], bd: [[4, -4], [2, -2], [-8, 4], [-14, 4], [12, -6], [14, -8], [-4, 3], [-4, 2]],
  c: [{ a: 70, b: 2 }, { a: 62, b: -4 }, { a: 250, b: 352, len: 17 }, { a: 296, b: 330, len: 18, pw: 1 }, { a: 318, b: 356, len: 17, front: 1 }, { a: 282, b: 352, len: 17 }, { a: 238, b: 340 }, { a: 150, b: 24, pw: 0.6 }],
};
const T = {
  // the lash: the scourge flung up at the full stretch of his arm, the trunk arched back under it, the cords hanging
  // behind; his far hand picks the hero out. Held. Then down and across.
  lash: {
    hip: [[0, 2], [-1, 0], [-3, -1], [-4, -1], [1, 0], [3, 2], [6, 4], [7, 5], [4, 2], [1, 0]],
    lean: [27, 9, -6, -9, 9, 23, 38, 42, 28, 20], head: ['down', 'level', 'open', 'open', 'open', 'open', 'down', 'down', 'level', 'level'], eye: [1, 2, 2, 2, 2, 2, 2, 2, 1, 1],
    nh: [[14, -24], [13, -56], [-4, -68], [-6, -69], [11, -65], [26, -46], [26, -27], [21, -22], [16, -27], [12, -32]], ha: [55, 150, 192, 204, 158, 98, 55, 30, 75, 105],
    fh: [[7, -34], [13, -42], [16, -47], [16, -48], [10, -36], [-3, -30], [-6, -28], [-4, -26], [3, -32], [8, -40]], bd: [[10, -4], [-20, 6], [12, -6], [4, -2], [-40, 8], [-50, 12], [-24, 8], [20, -6], [10, -4], [4, -2]],
    nf: [[5, 0], [6, 1], [8, 0], [8, 0], [10, 3], [13, 0], [13, 0], [13, 0], [9, 2], [5, 0]],
    c: [{ a: 20, b: 6 }, { a: 48, b: 4, front: 1 }, { a: 236, b: 338, len: 21, sp: [18, 9] }, { a: 246, b: 350, len: 21, sp: [19, 11] }, { a: 258, b: 226, len: 20, sp: [16, 6] },
      { cut: [[53, -47], [52, -72], [28, -77]] }, { cut: [[45, -8], [57, -26], [45, -47]] }, { a: 34, b: 74, len: 19, floor: -2 }, { a: 58, b: -6, len: 18 }, { a: 62, b: 4 }],
  },
  // the frenzy: gathered in on himself; both arms flung wide and up and his head back in a howl, held; then he comes on,
  // staggering, the scourge whirled high and low and high before him; and totters back onto his heels
  frenzy: {
    hip: [[0, 5], [-1, 0], [-2, 1], [-2, 2], [-3, 1], [3, 2], [6, 4], [3, 1], [6, 4], [4, 2], [7, 4], [7, 5], [2, 3], [0, 1]],
    lean: [39, 6, -12, -15, -13, 14, 34, 10, 33, 15, 36, 42, 30, 21], head: ['down', 'level', 'back', 'back', 'back', 'open', 'down', 'back', 'open', 'open', 'down', 'down', 'down', 'level'], eye: [1, 2, 1, 1, 1, 2, 2, 1, 2, 2, 2, 1, 1, 1],
    nh: [[9, -22], [-8, -50], [-17, -61], [-18, -61], [-18, -60], [22, -50], [23, -29], [19, -55], [23, -27], [23, -51], [23, -27], [19, -19], [15, -26], [12, -32]], ha: [25, 226, 232, 238, 230, 126, 52, 152, 66, 122, 48, 22, 70, 105],
    fh: [[8, -26], [13, -42], [15, -37], [16, -36], [15, -37], [-9, -44], [-8, -28], [-11, -42], [-7, -27], [-9, -43], [-6, -27], [6, -22], [6, -30], [8, -40]], bd: [[4, 0], [-30, 8], [30, -10], [-6, 2], [10, -4], [-60, 14], [-40, 14], [30, -10], [-44, 12], [-60, 14], [-30, 10], [26, -8], [10, -4], [4, -2]],
    nf: [[5, 0], [7, 0], [10, 0], [10, 0], [10, 0], [9, 0], [4.5, 0], [0, 0], [5, 4], [9, 0], [4.5, 0], [0, 0], [0, 0], [4, 2]],
    ff: [[-6, 0], [-8, 0], [-10, 0], [-10, 0], [-10, 0], [-8, 1], [1, 4], [9, 0], [4.5, 0], [0, 0], [4, 4], [9, 0], [1, 3], [-6, 0]],
    howl: [0, 0, 1, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    c: [{ a: 10, b: 0, len: 17 }, { a: 250, b: 336 }, { a: 262, b: 348, len: 20, sp: [18, 9] }, { a: 274, b: 356, len: 20, sp: [19, 11] }, { a: 264, b: 338, len: 20, sp: [18, 7] },
{ cut: [[46, -50], [48, -76], [23, -82]] }, { cut: [[37, -2], [56, -12], [47, -36]] }, { cut: [[25, -80], [46, -82], [48, -56]] }, { cut: [[48, -26], [48, -2], [23, -3]] }, { cut: [[48, -47], [52, -76], [27, -84]] }, { cut: [[36, -1], [57, -9], [49, -34]] },
      { a: 30, b: 70, len: 19, floor: -2 }, { a: 54, b: -4 }, { a: 62, b: 4 }],
  },
  // the answer: struck, he doubles down over the blow, his eyes come down red, the scourge drawn back low behind him;
  // and it comes up from under, across the hero
  riposte: {
    hip: [[-1, 3], [-3, 6], [2, 5], [6, 4], [6, 1], [4, 1], [1, 0], [0, 0]], lean: [33, 42, 38, 30, 14, 15, 19, 18],
    head: ['down', 'down', 'down', 'open', 'open', 'open', 'level', 'level'], eye: [2, 2, 2, 2, 2, 1, 1, 1], flare: [1, 1, 0, 0, 0, 0, 0, 0],
    nh: [[-6, -34], [-15, -32], [4, -19], [21, -26], [24, -48], [17, -50], [14, -40], [12, -34]], ha: [300, 282, 330, 72, 116, 150, 135, 115], nb: [1, 1, 1, 1, 1, 1, 1, 1],
    fh: [[12, -34], [17, -34], [14, -36], [-4, -32], [-7, -34], [-2, -34], [6, -38], [9, -41]], bd: [[-10, 4], [-22, 6], [20, -6], [40, -8], [-40, 10], [-14, 6], [10, -4], [4, -2]],
    nf: [[7, 0], [10, 0], [10, 0], [12, 0], [12, 0], [12, 0], [8, 2], [5, 0]], ff: [[-8, 0], [-11, 0], [-11, 0], [-11, 0], [-11, 0], [-11, 0], [-11, 0], [-6, 1]],
    c: [{ a: 310, b: 352, len: 16 }, { a: 286, b: 330, len: 18, floor: -3 }, { a: 296, b: 282, len: 18, floor: -2, front: 0 }, { cut: [[48, -32], [48, -4], [21, -4]] }, { cut: [[43, -68], [58, -46], [42, -24]] }, { a: 168, b: 60, pw: 0.7, len: 18 }, { a: 120, b: 10, pw: 0.6 }, { a: 74, b: 4 }],
  },
  hurt: {
    hip: [[-2, 1], [-4, 2], [-2, 1], [-1, 0]], lean: [3, -12, 0, 12], head: ['open', 'back', 'back', 'level'], eye: [0, 1, 1, 1],
    nh: [[13, -38], [14, -48], [13, -38], [12, -34]], ha: [130, 150, 130, 118], fh: [[2, -34], [-14, -42], [-4, -34], [6, -38]], bd: [[30, -8], [50, -10], [-30, 10], [-6, 2]], sting: [2, 1, 0, 0],
    ff: [[-8, 0], [-10, 0], [-9, 1], [-7, 0]], nf: [[4, 1], [3, 0], [3, 0], [4, 0]], c: [{ a: 100, b: 30 }, { a: 118, b: 50, pw: 1 }, { a: 60, b: -10 }, { a: 62, b: 8 }],
  },
  // he opens his arms to it; his knees go; he kneels, pitches forward onto his hands, and lies where he fell. One body
  // from the first key to the last: the same cage of ribs, the habit trailing off his hips, the scourge still in his hand
  death: {
    hip: [[-2, 0], [-3, 3], [-2, 10], [-1, 17], [1, 18], [6, 20], [10, 23], [11, 25], [12, 26], [12, 26]],
    lean: [-6, -10, 3, 9, 39, 66, 86, 93, 91, 92], head: ['open', 'back', 'back', 'back', 'down', 'down', 'prone', 'prone', 'prone', 'prone'], eye: [1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
    nh: [[14, -46], [15, -50], [14, -42], [14, -27], [22, -17], [31, -4], [36, -3], [37, -3], [37, -2.5], [37, -2.5]], ha: [140, 152, 130, 100, 82, 84, 90, 91, 90, 90], nb: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    fh: [[-9, -44], [-12, -50], [-13, -40], [-8, -26], [16, -14], [27, -4], [32, -3], [33, -3], [33, -2.5], [33, -2.5]], bd: [[-30, 8], [40, -10], [-20, 8], [10, -4], [16, -6], null, null, null, null, null], sting: [2, 1, 0, 0, 0, 0, 0, 0, 0, 0],
    nf: [[4, 0], [5, 0], [7, 0], [-8, 2], [-9, 2], [-11, 2], [-14, 0], [-14, 1], [-14, 0], [-14, 0]], ff: [[-7, 0], [-7, 0], [-9, 0], [-12, 2], [-13, 2], [-15, 2], [-17, 0], [-17, 0], [-17, 0], [-17, 0]], toe: [0, 0, 0, 1, 1, 1, 1, 1, 1, 1],
    hem: [0, 0, 0, [[-10, -3], [9, -1]], [[-10, -4], [9, -1]], [[-9, -7], [4, -1]], [[-7, -9], [-4, -1]], [[-7, -8], [-5, -1]], [[-7, -7], [-5, -1]], [[-7, -7], [-5, -1]]],
    c: [{ a: 110, b: 40 }, { a: 120, b: 30 }, { a: 70, b: 0 }, { a: 60, b: -2 }, { a: 50, b: 60, floor: -2 }, { a: 76, b: 88, floor: -2 }, { a: 84, b: 94, floor: -2 }, { a: 86, b: 90, floor: -2 }, { a: 86, b: 90, floor: -2 }, { a: 86, b: 90, floor: -2 }],
  },
  jump: { hip: [[0, 6], [0, -2], [0, 0]], lean: [30, 9, 6], head: ['down', 'back', 'down'], nf: [[6, 0], [4, 6], [7, 2]], ff: [[-7, 0], [-6, 3], [-4, 6]], nh: [[12, -26], [11, -42], [8, -48]], ha: [90, 140, 165], fh: [[6, -24], [2, -32], [-8, -40]], bd: [[6, 0], [-10, 3], [30, -8]], c: [{ a: 50, b: 0 }, { a: 40, b: -6 }, { a: 170, b: 130, pw: 1 }] },
  land: { hip: [[0, 7], [0, 2]], lean: [33, 21], head: ['down', 'level'], nf: [[7, 0], [6, 0]], ff: [[-8, 0], [-7, 0]], nh: [[14, -24], [12, -30]], ha: [70, 105], fh: [[8, -22], [8, -36]], bd: [[-4, 2], [6, -2]], c: [{ a: 40, b: 70, floor: -2 }, { a: 56, b: 0 }] },
};
// where a foot is while he walks: planted, it goes back exactly as far as the root goes on (the keys are not even)
function tread(j, off) {
  const all = WALK_DUR.reduce((a, b) => a + b), t = WALK_DUR.slice(0, j).reduce((a, b) => a + b, 0) / all, u = (t + off) % 1, way = all * SPEED, P = 0.62;
  if (u < P) return [way * (P / 2 - u), 0]; const v = (u - P) / (1 - P), e = v * v * (3 - 2 * v); return [way * P * (e - 0.5), sin(PI * v) * 3.4];
}
// how far the rope's end swings behind him: it lags the hips and the trunk by a key
const LOOPS = { idle: 8, walk: 8 };
const swing = (f, p) => { const n = LOOPS[f.name], o = f.j || n ? pose({ ...f, j: n ? (f.j + n - 1) % n : f.j - 1 }) : p; return max(-46, min(46, (o.hip[0] - p.hip[0]) * 8 + (o.lean - p.lean) * 0.9 + (p.hip[1] - o.hip[1]) * 2)); };
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined || (v === 0 && k === 'hem')) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  if (name === 'idle' || name === 'walk') {
    for (const k of ['nh', 'ha', 'nb', 'lean', 'head', 'eye', 'sting', 'fh', 'bd', 'c']) p[k] = SELF[k][j];
    p.hip = [-1, -31 + SELF.dy[j]];
    if (name === 'walk') { p.nf = add([1, 0], tread(j, 0)); p.ff = add([-1, 0], tread(j, 0.5)); const s = sin((j / 8) * PI * 2); p.hip = [0, -31 + [2, 1, -1, 0, 3, 2, 0, 0][j]]; p.tw = 1.8 * s; p.lag = 1 + s * 0.9; p.lean += 3; p.bd = [p.bd[0] - 6 + 10 * sin(((j - 1) / 8) * PI * 2), p.bd[1]]; }
  }
  return p;
}

// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), low = p.lean > 80;
  const neck = wT(18, 0.5), shN = wT(17, -2 + p.tw), shF = wT(16.5, 2.5 - p.tw);
  const near = add(shN, sub(p.nh, shN), min(1, 19.6 / (hypot(...sub(p.nh, shN)) || 1))), JH = joint(P(near), p.ha, 3), tipH = W(JH.at(10, 0));
  const G0 = head(p.head, p.eye), hq = low ? add(neck, [1, 0]) : add(add(neck, dir(180 - p.lean), 1), [2, 0]), hx = R(P(hq)[0]) - G0.pivot[0], hy = min(R(P(hq)[1]) - G0.pivot[1], oy - G0.h), lag = p.lag || 0;
  const anch = { sleeve: wT(1, -5) };
  const arm = (L, sh, hand, far, kind) => {
    const S = far ? SKIN_F : SKIN, el = ikp(sh, hand, 10, 10, far ? p.fb : p.nb).mid;
    st.limb(L, sh, el, 2.4, 2, S, { belly: 0.14, bevel: 1.6, base: far ? 0.46 : 0.6, contrast: 0.6 }); st.limb(L, el, hand, 2, 1.7, S, { belly: 0.1, bevel: 1.4, base: far ? 0.46 : 0.6, contrast: 0.6 });
    const c = P(el); L.rect(R(c[0]) - 1, R(c[1]) - 1, 3, 3, S[far ? 2 : 4]);   // the elbow's knob
    st.stamp(L, kind === 'open' ? mk('open' + far, OPEN, SP(S)) : mk('fist' + far, FIST, SP(S)), kind === 'open' ? [2, 3] : [2, 2], hand);
  };
  const leg = (L, hj, q, far) => {
    const S = far ? SKIN_F : SKIN, an = [q[0] - 0.5, (p.toe ? -2.6 : -3.5) - q[1]], kn = ikp(hj, an, 14, 14, -1).mid; if (kn[1] > -2.2) kn[1] = -2.2;
    st.limb(L, hj, kn, 2.8, 2.2, S, { belly: 0.1, bevel: 1.6, base: far ? 0.44 : 0.56, contrast: 0.6 }); st.limb(L, kn, an, 2.2, 1.8, S, { belly: 0.14, bevel: 1.5, base: far ? 0.44 : 0.56, contrast: 0.6 });
    if (p.toe) st.stamp(L, mk('toes' + far, TOES, SP(S)), [2, 3], [q[0] - 1, -0.01]); else st.stamp(L, mk('foot' + far, FOOT, SP(S)), [2, 3], [q[0], -q[1] - 0.01]);
  };

  // ---- behind him: the far arm, the beads in it
  const farHand = add(shF, sub(p.fh, shF), min(1, 19.6 / (hypot(...sub(p.fh, shF)) || 1)));
  st.part((L) => arm(L, shF, farHand, 1, p.fhand));
  // ---- bare shins; the habit hanging from the rope, its top turned down over the belt
  st.part((L) => { leg(L, wT(-1, 1.6), p.ff, 1); leg(L, wT(-1, -1.2), p.nf, 0); }, { sep: SKIN[0] });
  const xb = min(p.nf[0], p.ff[0]) - 5 - lag, xf = max(p.nf[0], p.ff[0]) + 2 - lag * 0.5, hemY = min(-9, p.hip[1] + 18) - max(p.nf[1], p.ff[1]) * 0.4;
  const h0 = p.hem ? p.hem[0] : [max(xb, p.hip[0] - 13), hemY], h1 = p.hem ? p.hem[1] : [min(xf, p.hip[0] + 13), hemY], JB = joint(P(p.hip), angOf(p.hip, [(h0[0] + h1[0]) / 2, (h0[1] + h1[1]) / 2]), 3);
  st.part((L) => {
    drape(L, [-5, -2.4, 0, 2.4, 4.6].map((t) => JT.at(1, t)), [0, 1, 2, 3, 4].map((i) => P([lerp(h0[0], h1[0], i / 4), lerp(h0[1], h1[1], i / 4) - (i & 1 ? 1 : 0)])), HABIT, { folds: 4, depth: 0.36, base: 0.5, rag: 3, phase: name === 'walk' ? sin((j / 8) * PI * 2) * 0.12 : 0 });
    sculpt(L, [JT.at(2, -5.6), JT.at(2, 5), JB.at(7, -5.4), JB.at(9.4, 0.4), JB.at(6, 5.6)], HABIT, { bevel: 2, base: 0.66, contrast: 0.56 });   // the turned-down top
  }, { sep: HABIT[0] });
  // ---- the trunk: a cage of ribs, a hollow belly; the stripes on his back; the rope
  st.part((L) => {
    const m = sculpt(L, JT.pts([[0, -4.4], [6, -4.6], [11, -6.2], [16, -5.6], [18.6, -2.4], [18.6, 2.6], [15, 5.2], [9, 4.6], [5, 3], [0, 3.6], [-1.5, 0]]), SKIN, { bevel: 3.4, base: 0.56, contrast: 0.62 });
    inlay(L, m, (M) => {
      for (const s of [8, 10.4, 12.8, 15.2]) { const a = JT.at(s, -1), b = JT.at(s - 1.2, 4.8); M.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), SKIN[1]); M.line(R(a[0]), R(a[1]) - 1, R(b[0]), R(b[1]) - 1, SKIN[4]); }                        // the ribs
      for (const [s, l] of [[16, 3], [13.6, 4], [11.2, 3.4], [8.6, 4], [6, 3]]) { const a = JT.at(s, -6.4), b = JT.at(s - 1.6, -6.4 + l); M.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), BLOOD[2]); M.px(R(a[0]), R(a[1]), BLOOD[p.sting ? 3 : 1]); }   // the stripes
      M.poly(JT.pts([[-0.2, -6], [1.8, -6], [1.8, 6], [-0.2, 6]]), (x2, y2) => HEMP[(R(JT.st(x2, y2)[1]) & 1) ? 4 : 2]);
    });
  }, { sep: SKIN[0] });
  // ---- the rope's end, down his thigh: the knot, and the hemp frayed out under it
  st.part((L) => {
    const a = low ? -84 : swing(f, p), J = joint(P(wT(0.4, -0.6)), a, 3), S = (s, t) => { const q = J.at(s, t).map(R); return [q[0], min(q[1], oy - 1)]; }, l0 = (s0, t0, s1, t1, c) => { const u = S(s0, t0), v = S(s1, t1); L.line(u[0], u[1], v[0], v[1], c); };
    l0(0, 0, 5, 0, HEMP[5]); for (const [t, l, c] of [[-1, 12, 4], [0, 13, 5], [1, 11.4, 4]]) l0(8, t, l, t * 1.9, HEMP[c]);
    const k = S(6.6, 0); L.rect(k[0] - 1, k[1] - 1, 3, 3, HEMP[4]); L.rect(k[0], k[1] - 1, 2, 1, HEMP[5]); L.rect(k[0] - 1, k[1] + 1, 2, 1, HEMP[2]);
  }, { sep: HABIT[0], sepAll: true });
  // ---- the head, the collar under it
  st.part((L) => { L.blit(G0, hx, hy); if (p.flare) { const e = p.head === 'down' ? [hx + 13, hy + 6] : [hx + 11, hy + 5]; L.rect(e[0] - 1, e[1], 4, 1, BLOOD[3]); L.rect(e[0] - 5, e[1] + 1, 4, 1, BLOOD[2]); } }, { sep: BLK[0] });
  // ---- the scourge's handle; the near arm
  st.part((L) => { haft(L, JH, -4, 9, 1.2, WOOD, { bands: [8], bandR: HEMP }); const q = JH.at(9.6, 0); L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 3, HEMP[4]); L.px(R(q[0]) + 1, R(q[1]) - 1, HEMP[5]); L.px(R(q[0]) - 1, R(q[1]) + 1, HEMP[2]); }, { sep: WOOD[0] });
  st.part((L) => arm(L, shN, near, 0, 'fist'), { sep: SKIN[0] });

  // ---- the moves' own
  if (p.sting) st.part((L) => flecks(L, P(wT(13, -6)), 2 + p.sting, j));
  if (p.howl) st.part((L) => { const m = [hx + 14, hy + 5]; for (const [a, l, up] of [[146, 5, -2], [108, 8, 0], [70, 5, 2]]) { const d = dir(a), n = l + p.howl, o = 5 + p.howl; for (let i = 0; i <= n; i++) { const x = R(m[0] + d[0] * (o + i)), y = R(m[1] + up + d[1] * (o + i)), w = i < n * 0.55 ? 2 : 1; L.rect(x, y, 1, w, LINEN[3]); if (w > 1) L.px(x, y + 1, LINEN[1]); } } });
  if (f.live) {
    const b = { lash: { 5: [15, -53, 49, -36], 6: [15, -45, 50, -10] }, riposte: { 3: [14, -34, 46, -6], 4: [16, -53, 48, -26] }, frenzy: { [j]: j & 1 ? [12, -65, 48, -46] : [14, -37, 49, -4] } }[name][j], cy = (b[1] + b[3]) / 2, r = (b[3] - b[1]) / 2;
    st.hit([b[0] + r, cy], [max(b[0] + r, b[2] - r), cy], r);
  }
  st.aim(tipH);
  const d = st.done({ body: [p.hip[0] - 6, name === 'death' && j > 2 ? -42 : -52, 14, name === 'death' && j > 2 ? 42 : 52], keep: (c) => GLOW.has(c), anch });
  if (p.bd) beads(d.F.img, st, farHand, p.bd[0], p.bd[1], farHand[0] < p.hip[0] + 2);   // (a hand behind him: they hang behind him)
  if (p.c) cords(d.F.img, st, { ...p.c, at: tipH });
  return d;
}
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, IDLE_DUR, { loop: true }),
      walk: C('walk', 8, WALK_DUR, { loop: true }),
      lash: C('lash', 10, [3, 4, 7, 7, 3, 3, 4, 5, 5, 4], { live: [5, 6] }),
      frenzy: C('frenzy', 14, [3, 4, 6, 9, 9, 3, 3, 3, 3, 3, 3, 6, 7, 5], { live: [5, 6, 7, 8, 9, 10] }),
      riposte: C('riposte', 8, [4, 5, 3, 3, 4, 6, 5, 4], { live: [3, 4] }),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 6, 6, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: {},
  };
}

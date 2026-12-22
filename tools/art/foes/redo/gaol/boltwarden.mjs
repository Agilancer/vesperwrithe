// The Bolt Warden (the Gaol), remade from scratch. The gaol's wall-crossbowman: a lean, pitiless marksman in a quilted
// ochre jack and a broad kettle helm with a nasal bar, a wine scarf wound up to his chin, a heavy windlass crossbow
// (stock, steel prod, string, stirrup, the windlass at its butt with two cranks), a quiver at his hip, a fire-pot at
// the back of his belt, and a white pavise with a wine pale strapped upright on his back.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// jack's skirt tails, the scarf's end and the quiver's strap are cloth the game hangs on him
// (src/foes/redo/boltwarden.js): this painter gives their hoists.
import { clip, joint, sculpt, drape, inlay, haft, ikp, add, dir, dim, grid, Img, R, PAL, min, max } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const JACK = G.mustard, HOSE = G.nightblue, WINE = G.wine, WHT = G.linen, STEEL = G.steel, IRON = ENV.iron, WOOD = ENV.wood, FIRE = ENV.flame, SKIN = D.skin, HIDE = G.hide, BLK = G.black, HEMP = D.hemp;
const K = { w: 7, h: 54, n: 7 };
const GLOW = new Set([FIRE[2], FIRE[3], FIRE[4], STEEL[6]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head: h H the kettle helm and its broad brim (u its shadowed underside), n the nasal; s S the face, k the eye
// (e its glint), m the set mouth; c C the scarf
const HEAD = [
  '.....hHHHh',
  '....hHHHHHh',
  '...hHHHHHHHh',
  '...hHHHHHHHH',
  'hhhHHHHHHHHHHHH',
  '.uuuuuuuuunuuuu',
  '....ssSSkenS',
  '....ssSSSSnS',
  '....sssSSSSS',
  '.....ssSmmS',
  '...ccCCCCCC',
  '..cccCCCCCC'];
const TILT = { level: 0, down: 1, up: -1 };
const cache = new Map();
function head(tilt, eye) {
  const id = tilt + eye; let g = cache.get(id); if (g) return g;
  const n = HEAD.length, t = TILT[tilt], off = (i) => (i >= 10 ? 0 : R((6 - i) * 0.3 * t));
  g = grid(HEAD.map((r, i) => ('.'.repeat(3 + off(i)) + r).padEnd(22, '.')).join('\n'), { h: STEEL[2], H: STEEL[4], u: STEEL[1], n: STEEL[5], s: SKIN[1], S: SKIN[3], k: SKIN[0], e: eye > 1 ? FIRE[3] : eye ? WHT[4] : SKIN[0], m: SKIN[0], c: WINE[1], C: WINE[3] });
  g.pivot = [3 + 6, n - 2]; g.tail = [3 + 2, 10];
  cache.set(id, g); return g;
}
const mk = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const SP = (S) => ({ a: S[1], b: S[2], c: S[3], d: S[4], e: S[5] ?? S[4] });
const BOOT = `
  .bcc....
  .bccc...
  abcccdc.
  aabbccdd`;
const FIST = `
  .bcd.
  bcddc
  bcdcd
  .abb.`;

// ---------------------------------------------------------------- his things
function flame(L, x, y, h, j) { L.poly([[x - 2, y], [x - 1 + (j & 1), y - h], [x + 3, y]], FIRE[2]); L.poly([[x - 1, y], [x + (j & 1), y - h * 0.6], [x + 2, y]], FIRE[3]); L.px(x, y - 1, FIRE[4]); }
const seg = (L, a, b, c, c2) => { L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), c); if (c2) L.line(R(a[0]), R(a[1]) + 1, R(b[0]), R(b[1]) + 1, c2); };
// the crossbow along J (butt at 0, nose at 24): drawn 0..1, crank: the windlass's angle (null: hands off it),
// bolt 0 none, 1 laid, 2 its head alight
function bow(L, J, drawn, crank, bolt, j) {
  const ts = 20 - drawn * 3, nock = J.at(19 - drawn * 9, 0);
  for (const s of [-1, 1]) { const tip = J.at(ts, s * (10 - drawn)), mid = J.at(22.4, s * 5), root = J.at(23, 0); seg(L, tip, nock, WHT[3]); seg(L, root, mid, STEEL[3], STEEL[4]); seg(L, mid, tip, STEEL[4], STEEL[5]); L.px(R(tip[0]), R(tip[1]), STEEL[6]); }
  haft(L, J, 0, 24, 1.3, WOOD, { bands: [10, 22], bandR: IRON });
  const q0 = J.at(24, -2.4), q1 = J.at(28, -2.4), q2 = J.at(28, 2.4), q3 = J.at(24, 2.4); seg(L, q0, q1, IRON[4]); seg(L, q1, q2, IRON[5]); seg(L, q2, q3, IRON[3]);   // the stirrup
  const w = J.at(-1, 0), wx = R(w[0]), wy = R(w[1]); L.rect(wx - 3, wy - 3, 7, 7, IRON[1]); L.rect(wx - 2, wy - 2, 5, 5, IRON[3]); L.rect(wx - 1, wy - 1, 3, 3, IRON[5]);                                  // the windlass
  if (crank !== null) {
    seg(L, J.at(1, -1.6), nock, HEMP[3]); seg(L, J.at(1, 1.6), nock, HEMP[2]);
    for (const k of [0, 180]) { const a = ((crank + k) * Math.PI) / 180, h = [w[0] + Math.cos(a) * 10, w[1] + Math.sin(a) * 10]; seg(L, w, h, IRON[5], IRON[3]); L.rect(R(h[0]) - 1, R(h[1]) - 2, 3, 4, WOOD[5]); L.rect(R(h[0]) - 1, R(h[1]) - 2, 3, 1, WOOD[3]); }
  }
  if (bolt) { seg(L, J.at(10, -1.6), J.at(25, -1.6), WOOD[5]); const t = J.at(26.5, -1.6); L.rect(R(t[0]) - 1, R(t[1]) - 1, 2, 2, STEEL[6]); const fl = J.at(11, -2.6); L.rect(R(fl[0]), R(fl[1]) - 1, 2, 1, WHT[4]); if (bolt > 1) flame(L, R(t[0]), R(t[1]), 6, j); }
}
// the pavise stood on the floor: its foot at (x, y) in frame px
function pavise(L, x, y) {
  x = R(x); y = R(y);
  L.line(x - 1, y - 24, x - 8, y - 1, WOOD[3]);
  const m = sculpt(L, [[x, y], [x, y - 35], [x + 3, y - 40], [x + 7, y - 40], [x + 10, y - 35], [x + 10, y]], WHT, { bevel: 2, base: 0.56, contrast: 0.6 });
  inlay(L, m, (M) => { M.rect(x + 4, y - 40, 3, 40, WINE[3]); M.rect(x + 4, y - 40, 1, 40, WINE[2]); M.rect(x, y - 2, 11, 2, STEEL[3]); M.rect(x + 3, y - 40, 5, 1, STEEL[5]); M.rect(x + 4, y - 22, 3, 3, STEEL[5]); });
}
function pot(L, x, y, j) { x = R(x); y = R(y); L.rect(x - 2, y, 5, 4, IRON[1]); L.rect(x - 1, y + 1, 3, 2, IRON[3]); L.rect(x - 2, y, 5, 1, IRON[5]); flame(L, x, y, 4, j); }

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-1, -28], lean: 10, head: 'level', nf: [5, 0], ff: [-6, 0], nh: [9, -31], ba: 82, fh: null, eye: 1, drawn: 1, loaded: 1, crank: null, lit: 0, pot: 0, pv: null });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 5, 2];
const KN = (n) => Array(n).fill([8, 0]), KF = (n) => Array(n).fill([-9, 0]);
const T = {
  // down on one knee, the bow levelled and held; loosed along the floor
  shoot: {
    hip: [[0, 4], [1, 11], [1, 12], [1, 12], [1, 12], [0, 12], [0, 11], [0, 6], [0, 0]], lean: [14, 16, 16, 16, 16, 10, 12, 12, 10],
    nh: [[9, -26], [11, -26], [11, -25], [11, -25], [11, -25], [9, -26], [10, -25], [9, -25], [9, -31]], ba: [80, 90, 90, 90, 90, 95, 90, 80, 70],
    loaded: [1, 1, 1, 1, 1, 0, 0, 0, 0], drawn: [1, 1, 1, 1, 1, 0, 0, 0, 0], eye: [1, 2, 2, 2, 2, 2, 1, 1, 1], nf: KN(9), ff: KF(9), low: [0, 1, 1, 1, 1, 1, 1, 0, 0],
  },
  // the winding: the bow's nose down, his foot in the stirrup, both fists on the cranks, round and round; a bolt laid
  reload: {
    hip: [[0, 1], [0, 3], [0, 3], [0, 4], [0, 3], [0, 4], [0, 3], [0, 4], [0, 2], [0, 0]], lean: [16, 24, 24, 26, 24, 26, 24, 26, 18, 12], head: Array(10).fill('down'),
    nh: [[9, -24], [8, -22], [8, -22], [8, -22], [8, -22], [8, -22], [8, -22], [8, -22], [9, -23], [9, -31]], ba: [34, 4, 4, 4, 4, 4, 4, 4, 34, 60],
    drawn: [0, 0, 0.15, 0.3, 0.45, 0.6, 0.8, 1, 1, 1], loaded: [0, 0, 0, 0, 0, 0, 0, 0, 1, 1], crank: [null, 0, 75, 150, 225, 300, 15, 90, null, null], nf: Array(10).fill([9, 0]), ff: Array(10).fill([-6, 0]),
  },
  // the fire-bolt: the pot brought up under the bolt's head till it catches; down on one knee, held; loosed high
  fireBolt: {
    hip: [[0, 0], [0, 0], [0, 0], [0, 2], [1, 11], [1, 12], [1, 12], [1, 12], [0, 12], [0, 11], [0, 6], [0, 2], [0, 0]], lean: [10, 6, 6, 10, 16, 14, 14, 14, 8, 12, 12, 10, 10],
    nh: [[8, -26], [8, -28], [8, -28], [9, -27], [11, -26], [11, -25], [11, -25], [11, -25], [9, -26], [10, -25], [9, -25], [9, -31], [9, -31]], ba: [90, 108, 108, 100, 94, 98, 98, 98, 104, 92, 80, 74, 68],
    lit: [0, 1, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0], pot: [0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], loaded: [1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0], drawn: [1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
    eye: [1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1], nf: KN(13), ff: KF(13), low: [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0],
  },
  // the pavise swung round off his back, over, and planted before him; he goes down behind it
  plant: {
    hip: [[0, 0], [0, -1], [1, 2], [1, 8], [1, 11], [1, 12]], lean: [4, 0, 18, 22, 18, 16], pv: [null, [0, -30], [11, -10], [12, 0], [12, 0], [12, 0]],
    fh: [[-6, -34], [4, -56], [14, -38], [14, -30], [14, -30], [14, -30]], nh: [[6, -22], [6, -22], [6, -20], [8, -22], [9, -25], [9, -27]], ba: [40, 40, 50, 70, 84, 88],
    dust: [0, 0, 0, 2, 1, 0], nf: KN(6), ff: KF(6), eye: [2, 2, 2, 2, 1, 1], low: [0, 0, 0, 1, 1, 1],
  },
  unplant: null,
  guard: { hip: [[1, 12], [1, 12], [1, 11], [1, 12]], lean: [16, 16, 14, 16], pv: Array(4).fill([12, 0]), fh: Array(4).fill([14, -30]), nh: [[9, -27], [9, -27], [9, -28], [9, -27]], ba: [88, 88, 88, 88], nf: KN(4), ff: KF(4), eye: [1, 2, 2, 1], low: [1, 1, 1, 1] },
  hurt: { hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [0, -10, -2, 6], head: ['up', 'up', 'level', 'level'], nh: [[8, -28], [8, -32], [8, -27], [8, -25]], ba: [80, 100, 84, 72], eye: [2, 2, 2, 1], ff: [[-7, 0], [-9, 0], [-8, 0], [-6, 0]], nf: [[4, 1], [2, 0], [3, 0], [4, 0]] },
  // shot through his own patience: he sits back, the bow goes off into the floor, and he tips over (the heap: heap())
  death: {
    hip: [[-2, 0], [-3, 3], [-3, 9], [-2, 15], [-1, 19], [-1, 22]], lean: [-6, -12, -6, 14, 48, 78], head: ['up', 'up', 'level', 'down', 'down', 'down'],
    nh: [[8, -28], [8, -26], [9, -20], [12, -12], [15, -6], [17, -3]], ba: [84, 70, 50, 60, 80, 90], drawn: [1, 0, 0, 0, 0, 0], loaded: [1, 0, 0, 0, 0, 0],
    nf: [[4, 0], [5, 0], [7, 0], [3, 0], [-5, 0], [-10, 0]], ff: [[-7, 0], [-7, 0], [-8, 0], [-11, 0], [-14, 0], [-18, 0]], eye: [2, 1, 1, 0, 0, 0], low: [0, 0, 0, 1, 1, 1],
  },
  jump: { hip: [[0, 5], [0, -2], [0, 0]], lean: [22, 6, 4], head: ['level', 'up', 'down'], nf: [[6, 0], [4, 6], [7, 2]], ff: [[-7, 0], [-6, 3], [-4, 6]], nh: [[9, -20], [8, -28], [8, -30]], ba: [60, 80, 96] },
  land: { hip: [[0, 6], [0, 2]], lean: [26, 16], head: ['down', 'level'], nf: [[7, 0], [6, 0]], ff: [[-8, 0], [-7, 0]], nh: [[9, -19], [8, -22]], ba: [56, 64] },
};
T.unplant = Object.fromEntries(Object.entries(T.plant).map(([k, v]) => [k, k === 'dust' ? v.map(() => 0) : v.slice().reverse()]));
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  if (name === 'idle') { const b = [0, 0, 1, 1, 1, 0, 0, 0][j]; p.hip = [-1, -28 + b]; p.nh = [9, -31 + b]; p.eye = [1, 1, 1, 2, 2, 1, 1, 1][j]; p.head = j >= 3 && j <= 4 ? 'down' : 'level'; }
  else if (name === 'walk') { const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 3 * STEP[q1], LIFT[q1]]; p.ff = [-2 + 3 * STEP[q2], LIFT[q2]]; p.hip = [0, -28 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 14; p.nh = [9, -31 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lag = [1, 2, 1, 0, 1, 2, 1, 0][j]; }
  return p;
}

// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(17, 0.5), shN = wT(16, -1.5), shF = wT(15.5, 2.5), lag = p.lag || 0;
  const G0 = head(p.head, p.eye), hq = add(add(neck, dir(180 - p.lean), 1), [1, 0]), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1];
  const JB = joint(P(add(p.nh, dir(p.ba), -8)), p.ba, 3), wB = (s, t) => W(JB.at(s, t));
  let nh = p.nh, fh = p.fh || wB(15, 1.5);
  if (p.crank !== null) { const w = wB(-1, 0), a = (p.crank * Math.PI) / 180; nh = [w[0] + Math.cos(a) * 10, w[1] + Math.sin(a) * 10]; fh = [w[0] - Math.cos(a) * 10, w[1] - Math.sin(a) * 10]; }
  if (p.pot) fh = wB(24, 6);
  const anch = { tailN: [p.hip[0] - 6 - lag, p.hip[1] + 7], tailF: [p.hip[0] - 3 - lag, p.hip[1] + 7], scarf: W([hx + G0.tail[0], hy + G0.tail[1]]), strap: wT(2, -4.6) };
  const arm = (L, sh, hand, far) => {
    const C = far ? dim(JACK, 1) : JACK, el = ikp(sh, hand, 9.5, 9.5, 1).mid;
    { const up = st.limb(L, sh, el, 3.2, 2.8, C, { belly: 0.12, bevel: 1.8, base: far ? 0.3 : 0.44, contrast: 0.66 }); if (!far) { const a = P(sh), b = P(el); for (const t of [0.3, 0.6, 0.9]) { const x = R(a[0] + (b[0] - a[0]) * t), y = R(a[1] + (b[1] - a[1]) * t); L.rect(x - 2, y, 4, 1, JACK[1]); L.px(x - 1, y - 1, JACK[5]); } } } st.limb(L, el, hand, 2.4, 2, far ? dim(HIDE, 1) : HIDE, { belly: 0.06, bevel: 1.5, base: 0.5, contrast: 0.6 });   // a padded sleeve, a leather bracer
    st.stamp(L, mk('fist' + far, FIST, SP(far ? dim(SKIN, 1) : SKIN)), [2, 2], hand);
  };
  const leg = (L, hj, q, far) => {
    const B = far ? dim(HOSE, 1) : HOSE, an = [q[0] - 0.5, -3.5 - q[1]], kn = ikp(hj, an, 13.5, 13.5, -1).mid;
    st.limb(L, hj, kn, 3, 2.5, B, { belly: 0.1, bevel: 1.8, base: far ? 0.4 : 0.56, contrast: 0.6 }); st.limb(L, kn, an, 2.4, 2, B, { belly: 0.14, bevel: 1.6, base: far ? 0.4 : 0.56, contrast: 0.64 }); { const k = P(kn), a = P(an), x = R(k[0] + (a[0] - k[0]) * 0.22), y = R(k[1] + (a[1] - k[1]) * 0.22); L.rect(x - 2, y, 5, 1, WINE[far ? 2 : 3]); L.rect(x - 2, y + 2, 5, 1, WINE[far ? 1 : 2]); }
    st.stamp(L, mk('boot' + far, BOOT, SP(far ? dim(HIDE, 2) : dim(HIDE, 1))), [2, 3], [q[0], -q[1] - 0.01]);
  };

  // ---- behind him: the pavise on his back, the fire-pot at his belt, the far arm
  if (!p.pv) st.part((L) => {
    const m = sculpt(L, JT.pts([[-8, -15], [20, -15.6], [25, -14], [27.4, -10.6], [25, -7.2], [20, -5.6], [-8, -5.4]]), WHT, { bevel: 2, base: 0.56, contrast: 0.6 });
    inlay(L, m, (M) => { M.poly(JT.pts([[-8, -12], [27.4, -12], [27.4, -9], [-8, -9]]), WINE[3]); M.poly(JT.pts([[-8, -12], [27.4, -12], [27.4, -11.2], [-8, -11.2]]), WINE[2]); M.poly(JT.pts([[-8, -16], [-6.2, -16], [-6.2, -5], [-8, -5]]), STEEL[3]); M.poly(JT.pts([[8, -12.4], [12, -12.4], [12, -8.6], [8, -8.6]]), STEEL[5]); M.poly(JT.pts([[9, -11.4], [11, -11.4], [11, -9.6], [9, -9.6]]), STEEL[6]); });
  }, { sep: BLK[0] });
  st.part((L) => { if (!p.pot) { const q = JT.at(-1, -5.6); pot(L, q[0] - 3, q[1], j); } arm(L, shF, fh, 1); });
  const pvBack = (name === 'plant' && j < 3) || (name === 'unplant' && j >= 3);
  if (p.pv && pvBack) st.part((L) => { const q = P(p.pv); pavise(L, q[0], q[1]); }, { sep: BLK[0] });
  // ---- legs; the jack's skirt
  st.part((L) => { leg(L, wT(-1, 1.6), p.ff, 1); leg(L, wT(-1, -1.2), p.nf, 0); }, { sep: BLK[0] });
  st.part((L) => { drape(L, [-5, -2.4, 0, 2.4, 4.6].map((t) => JT.at(1, t)), [0, 1, 2, 3, 4].map((i) => { const q = JT.at(-7 + (i & 1), -6 + i * 2.9 - lag * 0.4); return [q[0], q[1]]; }), JACK, { folds: 3, depth: 0.34, base: 0.38, rag: 0 }); }, { sep: JACK[0] });
  // ---- the trunk: the quilted jack, its belt, the quiver at the hip
  st.part((L) => {
    const m = sculpt(L, JT.pts([[0, -4.8], [7, -5], [13, -5.8], [16.8, -5], [18.6, -2], [18.6, 2.8], [15, 5], [8, 4.6], [0, 4.6], [-1.5, 0]]), JACK, { bevel: 3.2, base: 0.42, contrast: 0.68 });
    inlay(L, m, (M) => { for (const s of [3.5, 8.5, 13.5]) for (const t of [-3.9, -1.3, 1.3, 3.9]) { const q = JT.at(s, t); M.rect(R(q[0]), R(q[1]), 1, 2, JACK[5]); } for (const t of [-2.6, 0, 2.6]) { const a = JT.at(2, t), b = JT.at(17, t); M.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), JACK[1]); } for (const s of [6, 11]) { const a = JT.at(s, -6), b = JT.at(s, 6); M.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), JACK[1]); } M.poly(JT.pts([[-0.4, -6], [1.4, -6], [1.4, 6], [-0.4, 6]]), HIDE[2]); const q = JT.at(0.4, 2.6); M.rect(R(q[0]), R(q[1]), 2, 2, STEEL[5]); });
    { const c = JT.at(-1, 3); L.rect(R(c[0]) - 1, R(c[1]), 5, 7, HIDE[1]); L.rect(R(c[0]), R(c[1]) + 1, 3, 5, HIDE[3]); L.rect(R(c[0]) - 1, R(c[1]), 5, 1, HIDE[4]); for (const dx of [0, 2]) L.rect(R(c[0]) + dx, R(c[1]) - 2, 1, 2, WHT[4]); }   // the bolt case on his belt
    const q = JT.at(1, -3); L.poly([[q[0] - 1, q[1] - 2], [q[0] + 3, q[1] - 1], [q[0] + 1, q[1] + 9], [q[0] - 3, q[1] + 8]], HIDE[3]); L.rect(R(q[0]) - 1, R(q[1]) - 4, 1, 3, WHT[4]); L.rect(R(q[0]) + 1, R(q[1]) - 4, 1, 3, WHT[3]); L.rect(R(q[0]) + 3, R(q[1]) - 3, 1, 2, WHT[4]);
  }, { sep: BLK[0] });
  // ---- the head under its kettle helm
  st.part((L) => L.blit(G0, hx, hy), { sep: BLK[0] });
  // ---- the crossbow, the near arm; the pot held up to the bolt
  st.part((L) => bow(L, JB, p.drawn, p.crank, p.loaded ? (p.lit > 1 ? 2 : 1) : 0, j), { sep: BLK[0] });
  if (p.pot) st.part((L) => { const q = P(fh); pot(L, q[0], q[1] - 3, j); st.stamp(L, mk('fist1', FIST, SP(dim(SKIN, 1))), [2, 2], fh); }, { sep: IRON[0] });
  st.part((L) => arm(L, shN, nh, 0), { sep: JACK[0] });
  // ---- the pavise planted before him
  if (p.pv && !pvBack) st.part((L) => { const q = P(p.pv); pavise(L, q[0], q[1]); if (p.dust) for (const [dx, w] of [[-6 - p.dust * 2, 4], [12 + p.dust * 2, 4], [-3, 2], [11, 2]]) L.rect(R(q[0]) + dx, R(q[1]) - (w > 2 ? 2 : 4), w, 2, WHT[2]); }, { sep: BLK[0] });

  st.aim(wB(27, -1.6));
  return st.done({ body: [p.hip[0] - 6, p.low ? -42 : -54, 14, p.low ? 42 : 54], keep: (c) => GLOW.has(c), anch });
}
// the end of him: on his face, the pavise fallen flat behind, the kettle helm at his head, the bow sprung beside him
function heap(st, f) {
  const { P } = st, j = f.j, s = [1, 0.92, 0.88, 0.88][j - 6];
  st.part((L) => { const m = sculpt(L, [[-30, -1], [-30, -4], [-27, -5], [-10, -5], [-8, -1]].map(P), WHT, { bevel: 1.4, base: 0.56, contrast: 0.6 }); inlay(L, m, (M) => { const a = P([-30, -3]); M.rect(R(a[0]), R(a[1]), 22, 1, WINE[3]); }); }, { sep: BLK[0] });
  st.part((L) => {
    st.limb(L, [-22, -3], [-10, -4], 2.4, 2.8, HOSE, { belly: 0.1, bevel: 1.8, base: 0.56, contrast: 0.6 });
    const m = sculpt(L, [[-12, -1], [-11, -6 * s], [-4, -8 * s], [4, -8 * s], [10, -6 * s], [12, -1]].map(P), JACK, { bevel: 2.8, base: 0.56, contrast: 0.6 });
    inlay(L, m, (M) => { for (const x of [-7, -2, 3, 8]) { const a = P([x, -8 * s]), b = P([x, -1]); M.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), JACK[1]); } });
  }, { sep: BLK[0] });
  st.part((L) => { const m = sculpt(L, [[-31, -1], [-31, -6], [-28, -9], [-6, -12 * s], [-3, -9 * s], [-6, -5 * s]].map(P), WHT, { bevel: 1.6, base: 0.56, contrast: 0.6 }); inlay(L, m, (M) => { const a = P([-30, -5]), b = P([-5, -9 * s]); M.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), WINE[3]); M.line(R(a[0]), R(a[1]) - 1, R(b[0]), R(b[1]) - 1, WINE[3]); M.line(R(a[0]), R(a[1]) + 1, R(b[0]), R(b[1]) + 1, WINE[2]); }); }, { sep: BLK[0] });   // the pavise fallen across him
  st.part((L) => { const g = head('down', 0), q = P([14, -1]); L.blit(g, R(q[0]) - g.pivot[0] + 3, R(q[1]) - g.h + 3); }, { sep: BLK[0] });
  st.part((L) => bow(L, joint(P([20, -2]), 92, 3), 0, null, 0, j), { sep: BLK[0] });
  return st.done({ body: [-12, -12, 24, 12], keep: (c) => GLOW.has(c), anch: { tailN: [-12, -4], tailF: [-9, -4], scarf: [12, -5], strap: [-4, -6] } });
}

// ---------------------------------------------------------------- his missiles: the bolt, the fire-bolt, the patch it leaves burning
const quarrel = (im, x, y) => { im.rect(x, y, 11, 1, WOOD[5]); im.rect(x, y + 1, 11, 1, WOOD[3]); im.rect(x + 11, y - 1, 2, 4, STEEL[5]); im.rect(x + 13, y, 2, 2, STEEL[6]); im.rect(x - 1, y - 1, 3, 1, WHT[4]); im.rect(x - 1, y + 2, 3, 1, WHT[3]); };
function bolts() { return [0, 1].map((i) => { const im = new Img(20, 8); quarrel(im, 3, 3); if (i) im.rect(1, 3, 2, 1, WHT[2]); im.outline(BLK[0]); return { img: im, ox: 12, oy: 4 }; }); }
function firebolts() { return [0, 1, 2].map((i) => { const im = new Img(34, 16); im.poly([[2 + i * 2, 8], [14, 3 - (i & 1)], [24, 5], [30, 8], [24, 11], [12, 12 + (i & 1)]], FIRE[1]); im.poly([[8 + i * 2, 8], [18, 5], [28, 8], [18, 10]], FIRE[2]); im.poly([[16, 8], [24, 6], [29, 8], [24, 9]], FIRE[3]); quarrel(im, 15, 7); im.rect(29, 6, 3, 4, FIRE[4]); for (const [x, y] of [[3, 4], [7, 13], [1, 10]]) im.rect(x + i, y, 2, 2, FIRE[2]); im.outline(FIRE[0]); return { img: im, ox: 26, oy: 8 }; }); }
function patches() {
  return [0, 1, 2, 3].map((i) => {
    const im = new Img(36, 22), T2 = [[5, 7, 3], [11, 12, 4], [18, 15, 5], [25, 11, 4], [31, 6, 3]];
    for (const [x, h, w] of T2) { const hh = h + ((x + i * 3) % 4) - 1, wob = ((x + i) & 1) * 2 - 1; im.poly([[x - w, 20], [x - w * 0.6, 20 - hh * 0.4], [x + wob, 20 - hh], [x + w * 0.7, 20 - hh * 0.5], [x + w, 20]], FIRE[1]); im.poly([[x - w * 0.6, 20], [x + wob * 0.5, 20 - hh * 0.62], [x + w * 0.6, 20]], FIRE[2]); if (w > 3) im.poly([[x - 1.6, 20], [x, 20 - hh * 0.34], [x + 1.6, 20]], FIRE[3]); }
    im.rect(3, 20, 30, 1, FIRE[3]); im.rect(2, 21, 32, 1, FIRE[1]); for (const x of [8, 15, 22, 28]) im.rect(x + (i & 1), 20, 2, 1, FIRE[4]);
    im.outline(FIRE[0]); return { img: im, ox: 18, oy: 21 };
  });
}
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 9, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      shoot: C('shoot', 9, [4, 5, 7, 7, 6, 3, 5, 5, 4], { ev: { 5: 'bolt' } }),
      reload: C('reload', 10, 5),
      fireBolt: C('fireBolt', 13, [4, 5, 6, 4, 5, 7, 7, 6, 3, 5, 5, 4, 4], { ev: { 8: 'fire' } }),
      plant: C('plant', 6, [3, 4, 3, 5, 5, 5]),
      guard: C('guard', 4, 9, { loop: true }),
      unplant: C('unplant', 6, [4, 4, 4, 3, 4, 3]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: { bolt: bolts(), firebolt: firebolts(), patch: patches() },
  };
}

// The Brander (the Gaol), remade from scratch. A squat, soot-black torturer: a leather mask laced at the back with
// two eye-holes and an iron grille over the mouth, a scorched leather apron over a bare barrel of a body, thick bare
// arms (one in a long gauntlet), short bowed legs; a brazier slung at his back on a chain, alight; and in the gauntlet a
// branding iron whose head is the castle's bell, white-hot.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// apron's strings, the rag at his neck and the tongs on their thong are cloth the game hangs on him
// (src/foes/redo/brander.js): this painter gives their hoists (anch) and the brazier's wicks (fl).
import { clip, joint, sculpt, smear, inlay, haft, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, hash, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, FOES_BEASTS: Z, ENV } = PAL;
const MASK = G.apron, APRON = G.hide, SKIN = dim(D.skinR, 1), IRON = ENV.iron, STEEL = G.steel, FIRE = ENV.flame, COAL = Z.ember, ASH = G.ash, BLK = G.black, RAG = D.sack;
const SKIN_F = dim(SKIN, 1);
const SMEAR = [FIRE[1], FIRE[2], FIRE[3], FIRE[4]];
const K = { w: 8, h: 50, n: 7 };
const GLOW = new Set([FIRE[1], FIRE[2], FIRE[3], FIRE[4], FIRE[5], COAL[3], COAL[4], COAL[5], STEEL[6]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head: m M the leather mask, l its lacing down the back, k the eye-hole and e E the eye in it, g G the grille over
// the mouth, s the bull neck
const HEAD = [
  '....mMMMMMm',
  '..mmMMMMMMMm',
  '.lmMMMMMMMMMm',
  '.mlMMMkkkMkkM',
  '.lmMMMkeEMkeM',
  '.mlMMMMMMMMMm',
  '.lmMMMgGgGgGm',
  '..mMMMgGgGgGm',
  '..mmMMgGgGgm',
  '...mmMMMMMm',
  '....sssSSs'];
const TILT = { level: 0, down: 1, up: -1 };
const cache = new Map();
function head(tilt, eye) {
  const id = tilt + eye; let g = cache.get(id); if (g) return g;
  const n = HEAD.length, t = TILT[tilt], off = (i) => R(((n - 1) / 2 - i) * 0.3 * t);
  g = grid(HEAD.map((r, i) => ('.'.repeat(3 + off(i)) + r).padEnd(20, '.')).join('\n'), { m: MASK[1], M: MASK[3], l: MASK[4], k: BLK[0], e: eye ? COAL[3] : BLK[1], E: eye > 1 ? FIRE[4] : eye ? COAL[4] : BLK[1], g: IRON[2], G: IRON[5], s: SKIN[2], S: SKIN[3] });
  g.pivot = [3 + 7 + off(n - 1), n - 1]; g.nape = [3 + 2 + off(9), 9];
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
  .bcdd.
  bcdddc
  bcddcc
  abcccb
  .abbb.`;

// ---------------------------------------------------------------- fire, in hard clusters
function tongues(L, list, lo = 1) {
  const shape = ([x, y, h, w, wob = 0], k) => [[x - w * k, y], [x - w * 0.85 * k, y - h * 0.3 * k], [x - w * 0.3 * k + wob * 0.5, y - h * 0.65 * k], [x + wob, y - h * k], [x + w * 0.45 * k + wob * 0.5, y - h * 0.58 * k], [x + w * 0.9 * k, y - h * 0.26 * k], [x + w * k, y]];
  for (const t of list) L.poly(shape(t, 1), FIRE[lo]);
  for (const t of list) L.poly(shape(t, 0.7), FIRE[lo + 1]);
  for (const t of list) if (t[3] >= 2.5) L.poly(shape(t, 0.42), FIRE[lo + 2]);
  for (const t of list) if (t[3] >= 4) L.rect(R(t[0] - 1), R(t[1] - t[2] * 0.22), 2, 2, FIRE[lo + 3]);
}
const sparks = (L, q, n, seed, r) => { for (let i = 0; i < n; i++) { const a = Math.PI * (1.1 + hash(i, seed, 1) * 0.8), d = r * (0.5 + hash(i, seed, 2) * 0.6), x = R(q[0] + Math.cos(a) * d), y = R(q[1] + Math.sin(a) * d * 0.8); L.rect(x, y, 2, 1, FIRE[3]); L.px(x, y - 1, FIRE[4]); } };
const smoke = (L, q, n, seed) => { for (let i = 0; i < n; i++) { const x = R(q[0] + (hash(i, seed, 3) - 0.5) * 8), y = R(q[1] - i * 5 - hash(i, seed, 4) * 3), s = 2 + (i & 1); L.rect(x, y, s + 1, s, ASH[3]); L.rect(x, y, s, 1, ASH[4]); L.px(x + s + 1, y + 1, ASH[2]); } };
// the iron in its frame: the rod, and its head: the bell (a loop, shoulders, a flared lip, the clapper); heat 0 cold .. 3 white
function iron(L, J, heat) {
  haft(L, J, -6, 24, 1, IRON, { bands: [-3] });
  const C = heat > 2 ? [COAL[1], FIRE[2], FIRE[5]] : heat > 1 ? [COAL[0], COAL[3], FIRE[3]] : heat ? [COAL[0], COAL[2], COAL[4]] : [IRON[0], IRON[3], IRON[5]];
  const r0 = J.at(12, 0), r1 = J.at(24, 0); if (heat) L.line(R(r0[0]), R(r0[1]), R(r1[0]), R(r1[1]), COAL[heat > 1 ? 3 : 2]);
  // the bell: its loop, the dome of its shoulders, the lip flaring wide, the notch where the clapper hangs
  L.poly(J.pts([[22, -2.4], [24.4, -2.4], [24.4, 2.4], [22, 2.4]]), C[0]);
  L.poly(J.pts([[24, -1.6], [26, -3.4], [29, -4.6], [32, -5.2], [34.5, -6.8], [37, -9.4], [38.4, -9.4], [38.4, -2.4], [36.4, -1.4], [36.4, 1.4], [38.4, 2.4], [38.4, 9.4], [37, 9.4], [34.5, 6.8], [32, 5.2], [29, 4.6], [26, 3.4], [24, 1.6]]), C[0]);
  L.poly(J.pts([[26, -2], [29, -3.2], [32, -3.8], [34.5, -5.2], [36.6, -7.6], [36.6, -3], [35, -1.4], [35, 1.4], [36.6, 3], [36.6, 7.6], [34.5, 5.2], [32, 3.8], [29, 3.2], [26, 2]]), C[1]); L.poly(J.pts([[34.6, -7.4], [36.6, -7.6], [36.6, -3], [35, -1.6], [35, 1.6], [36.6, 3], [36.6, 7.6], [34.6, 7.4]]), C[2]);
  L.poly(J.pts([[38.6, -1.5], [41, -1.5], [41, 1.5], [38.6, 1.5]]), C[1]); const b0 = J.at(23, 0); L.rect(R(b0[0]), R(b0[1]), 1, 1, IRON[0]);
  if (heat > 1) { const g = J.at(32, 0); for (const [dx, dy] of [[-6, -11], [7, -10], [10, 4], [-4, 11]]) L.rect(R(g[0] + dx), R(g[1] + dy), heat > 2 ? 2 : 1, 1, FIRE[3]); }
}
// the brazier (frame px: its rim's middle): an iron basket of coals, its fire
function brazier(L, q, fire, j, wicks, W, big) {
  const x = R(q[0]), y = R(q[1]), k = big ? 1.7 : 1, w = R(5 * k), d = R(8 * k);
  L.poly([[x - w, y], [x + w, y], [x + w - 1, y + d - 2], [x + 1, y + d], [x - 1, y + d], [x - w + 1, y + d - 2]], IRON[2]); L.rect(x - w, y, w * 2 + 1, 1, IRON[5]); L.rect(x - w, y + 1, 1, d - 3, IRON[4]);
  for (const dx of big ? [-6, -3, 0, 3, 6] : [-3, 0, 3]) L.rect(x + dx, y + 2, 2, d - 5, fire ? COAL[dx ? 3 : 4] : IRON[0]);
  if (fire) { for (const [dx, c] of big ? [[-6, 3], [-3, 4], [-1, 5], [2, 4], [5, 3]] : [[-3, 3], [-1, 4], [1, 5], [3, 3]]) L.rect(x + dx, y - 2, 2, 2, COAL[c]); tongues(L, [[x - 2 * k, y - 1, (6 + (j & 1) * 2) * k, 2.6 * k, -1], [x + 2 * k, y - 1, (5 + ((j + 1) & 1) * 3) * k, 2.6 * k, 1]]); if (wicks) wicks.push(W([x, y - 3])); }
}

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-1, -25], lean: 12, head: 'level', nf: [6, 0], ff: [-7, 0], nh: [12, -25], ang: 102, fh: [-3, -20], eye: 1, heat: 2, fire: 1, bz: null, flv: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 4, 2];
const T = {
  // the jab: the iron drawn back to his hip, held; driven out with his weight behind it
  jab: {
    hip: [[0, 0], [-2, 1], [-4, 2], [-4, 2], [2, 2], [7, 3], [7, 3], [5, 2], [2, 1], [0, 0]],
    lean: [12, 6, 0, 0, 21, 30, 30, 24, 18, 12],
    nh: [[8, -26], [2, -27], [-3, -28], [-4, -28], [8, -29], [20, -30], [20, -30], [16, -28], [13, -26], [12, -25]],
    ang: [99, 93, 90, 90, 93, 93, 93, 96, 99, 102], heat: [2, 2, 3, 3, 3, 3, 3, 2, 2, 2], eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1],
    nf: [[6, 0], [6, 0], [6, 0], [6, 0], [9, 2], [14, 0], [14, 0], [12, 0], [9, 1], [6, 0]],
  },
  // the spray: the iron raked back through the brazier behind him and lifted loaded with coals, held; whipped forward
  fling: {
    hip: [[0, 0], [-1, 0], [-2, 0], [-2, 0], [0, 0], [3, 1], [3, 1], [2, 0], [1, 0], [0, 0], [0, 0]],
    lean: [12, 3, -6, -6, 6, 24, 24, 18, 15, 12, 12],
    head: ['level', 'level', 'up', 'up', 'level', 'level', 'level', 'level', 'level', 'level', 'level'],
    nh: [[4, -30], [-6, -34], [-10, -42], [-11, -43], [0, -50], [18, -38], [20, -30], [16, -26], [13, -25], [12, -25], [12, -25]],
    ang: [150, 220, 246, 246, 190, 110, 80, 90, 99, 102, 102], heat: [2, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2], load: [0, 1, 2, 2, 2, 0, 0, 0, 0, 0, 0], eye: [1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1],
  },
  // the brand: the iron lifted in both fists, head down, held; pressed to the floor, where the bell goes on burning
  castBrand: {
    hip: [[0, 0], [0, -1], [0, -2], [0, -2], [0, -2], [1, 2], [2, 5], [2, 6], [2, 5], [1, 3], [0, 1], [0, 0]],
    lean: [12, 6, 0, -3, -3, 15, 33, 36, 33, 24, 15, 12],
    head: ['level', 'up', 'up', 'up', 'up', 'level', 'down', 'down', 'down', 'level', 'level', 'level'],
    nh: [[12, -32], [10, -42], [9, -48], [9, -49], [9, -50], [12, -38], [14, -24], [14, -23], [14, -24], [13, -26], [12, -25], [12, -25]],
    ang: [80, 40, 12, 9, 9, 9, 12, 12, 30, 70, 96, 102], two: [0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
    heat: [2, 3, 3, 3, 3, 3, 3, 3, 2, 1, 2, 2], eye: [1, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1], press: [0, 0, 0, 0, 0, 0, 1, 2, 1, 0, 0, 0],
  },
  // the whirl: the brazier unhooked and swung round him on its chain, coals standing in a ring where it passed; then
  // it hangs from his fist and he heaves for breath
  whirl: {
    hip: [[0, 0], [-1, 1], [0, 2], [0, 2], [0, 2], [0, 2], [0, 3], [0, 4], [0, 4], [0, 1]],
    lean: [6, -3, 9, 3, -3, 6, 15, 24, 24, 15], head: ['level', 'level', 'level', 'level', 'level', 'level', 'down', 'down', 'down', 'level'],
    fh: [[-6, -26], [-12, -36], [14, -30], [0, -26], [-14, -30], [6, -42], [8, -26], [8, -18], [8, -18], [-3, -20]],
    bz: [[-14, -22], [-24, -40], [30, -22], [4, -8], [-30, -24], [10, -56], [12, -10], [10, -4], [10, -4], null],
    ring: [0, 0, 1, 2, 3, 4, 5, 0, 0, 0], fire: [1, 1, 1, 1, 1, 1, 1, 0, 0, 1], eye: [2, 2, 2, 2, 2, 2, 1, 1, 1, 1],
    nh: [[10, -26], [6, -28], [4, -28], [4, -28], [4, -28], [4, -28], [8, -24], [10, -20], [10, -20], [12, -25]], ang: [110, 130, 140, 140, 140, 140, 110, 80, 80, 102],
  },
  hurt: {
    hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [0, -9, 0, 9], head: ['up', 'up', 'level', 'level'],
    nh: [[12, -30], [14, -34], [13, -28], [12, -26]], ang: [120, 135, 114, 105], fh: [[-8, -26], [-11, -30], [-6, -24], [-3, -21]], eye: [2, 2, 2, 1], spill: [1, 2, 0, 0],
    ff: [[-9, 0], [-11, 0], [-10, 0], [-8, 0]], nf: [[5, 2], [3, 0], [3, 0], [5, 0]],
  },
  // struck, he goes over backward onto his own brazier: one flare, and he is down in it (the heap of the last keys is
  // drawn by heap())
  death: {
    hip: [[-3, 0], [-4, 1], [-7, 3], [-10, 8], [-12, 14], [-12, 18]],
    lean: [-9, -15, -30, -51, -69, -84], head: ['up', 'up', 'up', 'up', 'up', 'up'],
    nh: [[12, -34], [10, -40], [6, -44], [0, -38], [-6, -24], [-10, -10]], ang: [120, 150, 170, 190, 200, 210], fh: [[-8, -28], [-12, -32], [-16, -34], [-22, -26], [-25, -14], [-26, -6]],
    nf: [[5, 0], [5, 0], [7, 4], [9, 6], [9, 2], [9, 0]], ff: [[-8, 0], [-8, 0], [-4, 0], [-2, 3], [0, 2], [1, 0]],
    eye: [2, 2, 2, 1, 1, 0], heat: [2, 2, 2, 1, 1, 1], blast: [0, 0, 1, 3, 2, 1], low: [0, 0, 0, 1, 1, 1],
  },
  jump: { hip: [[0, 5], [0, -2], [0, 0]], lean: [21, 6, 3], head: ['level', 'up', 'down'], nf: [[7, 0], [5, 5], [8, 2]], ff: [[-8, 0], [-7, 3], [-5, 5]], nh: [[13, -21], [11, -30], [10, -32]], ang: [96, 110, 120], fh: [[-3, -16], [-6, -26], [-8, -32]] },
  land: { hip: [[0, 6], [0, 2]], lean: [24, 15], head: ['down', 'level'], nf: [[8, 0], [7, 0]], ff: [[-9, 0], [-8, 0]], nh: [[13, -19], [12, -23]], ang: [93, 99], fh: [[-2, -14], [-3, -18]] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  p.flv = j;
  if (name === 'idle') {
    p.hip = [-1, -25 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.lean = [12, 12, 12, 15, 15, 15, 12, 12][j]; p.nh = [12, -25 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.ang = [102, 102, 99, 99, 99, 102, 105, 105][j];
    p.eye = [1, 1, 2, 2, 1, 1, 1, 0][j]; p.heat = [2, 2, 3, 3, 2, 2, 2, 2][j]; p.fh = [-3, -20 + [0, 0, 1, 1, 1, 0, 0, 0][j]];
  } else if (name === 'walk') {
    const q1 = j, q2 = (j + 4) % 8; p.nf = [2 + 3 * STEP[q1], LIFT[q1]]; p.ff = [-3 + 3 * STEP[q2], LIFT[q2]];
    p.hip = [[-1, 0, 1, 0, -1, 0, 1, 0][j], -25 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 15; p.nh = [13, -25 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.fh = [-3 + [3, 2, 0, -2, -3, -2, 0, 2][j], -20]; p.sway = [1, 2, 1, 0, -1, -2, -1, 0][j];
  }
  return p;
}

// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(17, 0.5), shN = wT(15.5, -2), shF = wT(15, 3);
  const JI = joint(P(p.nh), p.ang, 3), wI = (s, t = 0) => W(JI.at(s, t)), tipI = wI(39);
  const fh = p.two ? wI(-5, 0) : p.fh;
  const G0 = head(p.head, p.eye), hq = add(add(neck, dir(180 - p.lean), 1), [2, 0]), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1], wicks = [];
  const hook = wT(6, -9.5);
  const anch = { strings: wT(2, -8), rag: W([hx + G0.nape[0], hy + G0.nape[1] + 1]), tongs: wT(0, 5) };
  const arm = (L, sh, hand, far) => {
    const S = far ? SKIN_F : SKIN, el = ikp(sh, hand, 9.5, 9, 1).mid, d = sub(hand, el), l = hypot(d[0], d[1]) || 1, wr = add(hand, d, -2 / l);
    st.limb(L, sh, el, 4.6, 4, S, { belly: 0.24, bevel: 2.8, base: far ? 0.46 : 0.58, contrast: 0.6 });
    if (far) st.limb(L, el, wr, 3.8, 3, S, { belly: 0.2, bevel: 2.4, base: 0.46, contrast: 0.6 });
    else { st.limb(L, el, wr, 4, 3.4, BLK, { belly: 0.14, bevel: 2.4, base: 0.5, contrast: 0.7, spec: true }); const cu = joint(P(el), angOf(P(el), P(wr)), 3); L.poly(cu.pts([[-2, -4.8], [1, -4.8], [1, 4.8], [-2, 4.8]]), BLK[4]); }   // the long gauntlet, its cuff above the elbow
    st.stamp(L, mk('fist' + far, FIST, SP(far ? SKIN_F : BLK.slice(1))), [2, 2], hand);
  };
  const leg = (L, hj, q, far) => {
    const B = far ? dim(RAG, 2) : RAG, an = [q[0] - 0.5, -3.5 - q[1]], kn = ikp(hj, an, 11, 11.5, -1).mid;
    st.limb(L, hj, kn, 4.4, 3.6, B, { belly: 0.18, bevel: 2.6, base: far ? 0.42 : 0.5, contrast: 0.6 });
    st.limb(L, kn, an, 3.4, 2.8, B, { belly: 0.2, bevel: 2.2, base: far ? 0.42 : 0.52, contrast: 0.6 });
    st.stamp(L, mk('boot' + far, BOOT, SP(far ? dim(BLK, 1) : BLK)), [2, 3], [q[0], -q[1] - 0.01]);
  };

  // ---- behind him: the brazier at his back (when it is not in the air), the far arm
  if (!p.bz) st.part((L) => { const h = P(hook), q = [h[0] - 5 + (p.sway || 0), h[1] + 7]; L.line(R(h[0]), R(h[1]), R(q[0]), R(q[1]), IRON[4]); L.line(R(h[0]) + 2, R(h[1]), R(q[0]) + 3, R(q[1]), IRON[2]); brazier(L, q, p.fire, j, wicks, W); }, { sep: IRON[0] });
  st.part((L) => arm(L, shF, fh, 1));
  // ---- bowed legs in rags
  st.part((L) => { leg(L, wT(-1, 3), p.ff, 1); leg(L, wT(-1, -2), p.nf, 0); }, { sep: BLK[0] });
  // ---- the trunk: a bare barrel, the scorched apron over its front and down to the knee
  st.part((L) => {
    const m = sculpt(L, JT.pts([[-1, -8], [5, -9.4], [11, -10], [15.5, -8], [18, -3], [18, 4], [14, 8], [6, 9.4], [-1, 8.4], [-2.5, 0]]), SKIN, { bevel: 5, base: 0.52, contrast: 0.62, dome: 0.12 });
    inlay(L, m, (M) => { for (const [s, t] of [[9, -6], [5, -3], [12, -3]]) { const q = JT.at(s, t); M.rect(R(q[0]), R(q[1]), 3, 1, ASH[1]); } });   // old burns
    const ap = sculpt(L, [...JT.pts([[16.4, 1], [16.4, 9], [8, 10.4], [0, 9.6]]), P([p.hip[0] + 11, p.hip[1] + 13]), P([p.hip[0] + 3, p.hip[1] + 14]), JT.at(0, 0)], APRON, { bevel: 2.4, base: 0.56, contrast: 0.6 });
    inlay(L, ap, (M) => { for (const [dx, dy] of [[5, 10], [9, 12], [7, 5]]) { const q = P([p.hip[0] + dx, p.hip[1] + dy]); M.rect(R(q[0]), R(q[1]), 3, 2, ASH[1]); M.px(R(q[0]) + 1, R(q[1]) - 1, ASH[2]); } const q = JT.at(10, 5), x = R(q[0]), y = R(q[1]); M.rect(x - 1, y - 2, 3, 1, COAL[2]); M.rect(x - 2, y - 1, 5, 2, COAL[2]); M.rect(x - 3, y + 1, 7, 1, COAL[3]); M.px(x, y + 2, COAL[3]); });   // scorches; the bell burnt into it
    L.poly(JT.pts([[16.4, 1], [17.6, 0], [17.6, 2.4]]), APRON[1]); L.poly(JT.pts([[1, -8.6], [3, -8.6], [3, 9.6], [1, 9.6]]), (x2, y2) => BLK[JT.st(x2, y2)[0] > 2 ? 3 : 1]);
  }, { sep: BLK[0] });
  // ---- the head in its mask
  st.part((L) => { L.blit(G0, hx, hy); }, { sep: BLK[0] });
  // ---- the iron, the gauntlet arm
  st.part((L) => { iron(L, JI, p.heat); if (p.load) { const q = JI.at(32, 0); for (const [dx, dy, c] of [[-2, -2, 3], [1, -3, 4], [2, 1, 5], [-1, 2, 4]].slice(0, 2 + p.load)) L.rect(R(q[0] + dx), R(q[1] + dy), 2, 2, COAL[c]); tongues(L, [[q[0], q[1] - 2, 5 + p.load * 2, 2.6, j & 1 ? 1 : -1]]); } }, { sep: IRON[0] });
  st.part((L) => arm(L, shN, p.nh, 0), { sep: BLK[0] });

  // ---- the moves' own
  let tip = tipI;
  if (name === 'jab') { if (j === 4 || j === 5) st.under((L) => smear(L, [add(tipI, [-26, 0]), add(tipI, [-16, 0]), add(tipI, [-7, 0]), add(tipI, [2, 0])].map(P), 9, SMEAR, { side: -1 })); if (f.live) st.hit(wI(14), wI(41), 7); }
  if (name === 'fling') { if (j === 5) st.under((L) => smear(L, [[-12, -62], [2, -72], [18, -66], [34, -50]].map(P), 9, SMEAR, { side: -1 })); tip = j >= 5 ? wI(34) : wI(32); }
  if (p.press) st.part((L) => { const q = P([tipI[0], 0]); L.rect(R(q[0]) - 8 - p.press * 3, R(q[1]) - 2, 16 + p.press * 6, 2, FIRE[2]); L.rect(R(q[0]) - 5 - p.press * 2, R(q[1]) - 2, 10 + p.press * 4, 1, FIRE[4]); tongues(L, [[q[0] - 6, q[1] - 2, 5 + p.press * 2, 2.6, -1], [q[0] + 6, q[1] - 2, 6 + p.press * 2, 2.6, 1]]); sparks(L, [q[0], q[1] - 6], 3 + p.press * 2, j, 9 + p.press * 3); });
  if (name === 'castBrand') tip = [tipI[0], -2];
  if (p.bz) {
    // the brazier out on its chain from the far fist
    st.part((L) => { const a = P(fh), b = P(p.bz), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 2]; for (const [u, v] of [[a, m], [m, b]]) { L.line(R(u[0]), R(u[1]), R(v[0]), R(v[1]), IRON[4]); L.line(R(u[0]), R(u[1]) + 1, R(v[0]), R(v[1]) + 1, IRON[2]); } brazier(L, [b[0], b[1] - 2], p.fire, j, p.ring ? null : wicks, W, true); if (p.ring && p.ring < 5) wicks.push(p.bz); }, { sep: IRON[0] });
    if (p.ring) st.part((L) => { const c = P([p.hip[0] + 1, 0]), s = p.ring, k = [0, 0.5, 0.8, 1, 1, 0.6][s], list = []; for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + s * 0.6, x = c[0] + Math.cos(a) * 27, y = c[1] + Math.sin(a) * 3, front = Math.sin(a) > -0.2; if (s < 5 || i % 2 === 0) list.push([x, y, (front ? 13 : 8) * k + ((i * 5 + s * 3) % 5), front ? 4 : 3, Math.cos(a) > 0 ? 2 : -2]); } tongues(L, list); for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + s, x = R(c[0] + Math.cos(a) * 25), y = R(c[1] - 1 + Math.sin(a) * 3); L.rect(x, y - 1, 2, 2, COAL[3 + (i % 3)]); } if (s < 5) { const b = P(p.bz); sparks(L, b, 6, j, 12); } });
  }
  if (p.spill) st.part((L) => sparks(L, P(hook), 3 + p.spill * 2, j, 8 + p.spill * 4));
  if (p.blast) st.part((L) => { const q = P([p.hip[0] - 8, -6]), b = p.blast; tongues(L, [[q[0] - 7, q[1], 8 + b * 6, 4, -2], [q[0], q[1], 12 + b * 8, 5, 1], [q[0] + 8, q[1], 7 + b * 5, 4, 2]]); sparks(L, [q[0], q[1] - 10], 4 + b * 3, j, 10 + b * 6); wicks.push(W([q[0], q[1] - 6])); });
  st.aim(tip);
  return st.done({ body: [p.hip[0] - 8, p.low ? -40 : -50, 17, p.low ? 40 : 50], keep: (c) => GLOW.has(c), fl: wicks, anch });
}
// the end of him: on his back over the spilled brazier, the mask to the roof, the iron lying by and going dark
function heap(st, f) {
  const { P } = st, j = f.j, k = j - 6, s = [1, 0.94, 0.9, 0.9][k], wicks = [];
  st.under((L) => { const q = P([-16, 0]); for (let i = 0; i < 7; i++) { const x = R(q[0] - 12 + i * 5 + ((i * 7) % 3)), c = k < 2 ? 3 + (i % 3) : k < 3 ? 2 + (i % 2) : 1; L.rect(x, R(q[1]) - 2, 3, 2, COAL[c]); } if (k < 2) { tongues(L, [[q[0] - 4, q[1] - 2, 10 - k * 4, 3.4, -1], [q[0] + 6, q[1] - 2, 7 - k * 3, 2.8, 1]]); wicks.push([-18, -6]); } });
  st.part((L) => {
    const b = P([12, -1]); L.blit(mk('boot0', BOOT, SP(BLK)), R(b[0]) + 1, R(b[1]) - 3); st.limb(L, [2, -5], [12, -4], 4, 3.2, RAG, { belly: 0.14, bevel: 2.2, base: 0.5, contrast: 0.6 });
    sculpt(L, [[-20, -1], [-19, -8 * s], [-13, -13 * s], [-5, -13 * s], [1, -9 * s], [4, -4], [5, -1]].map(P), SKIN, { bevel: 4, base: 0.5, contrast: 0.62 });
    sculpt(L, [[-13, -13 * s], [-5, -13 * s], [1, -9 * s], [3, -5], [-3, -6], [-10, -9]].map(P), APRON, { bevel: 2, base: 0.56, contrast: 0.6 });
    st.limb(L, [-14, -9 * s], [-24, -3], 4, 3.2, SKIN, { belly: 0.2, bevel: 2.6, base: 0.52, contrast: 0.6 }); st.stamp(L, mk('fist1', FIST, SP(SKIN_F)), [2, 2], [-26, -2.5]);
  }, { sep: BLK[0] });
  st.part((L) => { const g = head('up', 0), q = P([-22, -1]); L.blit(g, R(q[0]) - 12, R(q[1]) - g.h + 1); }, { sep: BLK[0] });
  st.part((L) => iron(L, joint(P([16, -2]), 90, 3), k < 1 ? 2 : k < 3 ? 1 : 0), { sep: IRON[0] });
  if (k >= 1 && k < 3) st.part((L) => smoke(L, P([-14, -14 - k * 4]), 3, j));
  return st.done({ body: [-12, -12, 24, 12], keep: (c) => GLOW.has(c), fl: wicks, anch: { strings: [-8, -6], rag: [-20, -6], tongs: [2, -4] } });
}

// ---------------------------------------------------------------- his missiles
// a coal off the iron; the bell burning on the floor (it spreads); the fire that stands up out of it
function embers() { return [0, 1, 2, 3].map((i) => { const im = new Img(14, 18); tongues(im, [[7, 12, [9, 11, 8, 10][i], 3, [-1, 1, 2, -2][i]]]); im.rect(5, 10, 4, 4, COAL[2]); im.rect(6, 10, 3, 3, COAL[4]); im.px(7, 11, COAL[5]); im.outline(FIRE[0]); return { img: im, ox: 7, oy: 12 }; }); }
function marks() {
  return [0, 1, 2].map((i) => { const im = new Img(44, 16), c = [22, 10], k = [0.5, 0.8, 1][i], C = i > 1 ? FIRE[4] : FIRE[3];
    // the bell, seen as it lies on the floor: its lip a flat ring, its shoulders, the loop, the clapper
    for (let a = 0; a < 40; a++) { const t = (a / 40) * Math.PI * 2; im.rect(R(c[0] + Math.cos(t) * 18 * k), R(c[1] + 2 + Math.sin(t) * 3 * k), 2, 1, t > 3.14 ? FIRE[2] : C); }
    im.line(R(c[0] - 18 * k), c[1] + 2, R(c[0] - 7 * k), R(c[1] - 6 * k), C); im.line(R(c[0] + 18 * k), c[1] + 2, R(c[0] + 7 * k), R(c[1] - 6 * k), C); im.line(R(c[0] - 7 * k), R(c[1] - 6 * k), R(c[0] + 7 * k), R(c[1] - 6 * k), C);
    im.rect(c[0] - 1, R(c[1] - 9 * k), 3, 2, FIRE[2]); im.rect(c[0] - 1, c[1] + 1, 3, 3, i > 1 ? FIRE[5] : FIRE[4]);
    im.outline(FIRE[0]); return { img: im, ox: 22, oy: 13 }; });
}
function pyres() { return [0, 1, 2, 3].map((i) => { const im = new Img(44, 40), by = 38, w = (n) => [0, 3, -2, 2, -3][(n + i) % 5]; tongues(im, [[6, by, 12 + w(1), 4, w(2)], [14, by, 24 + w(2) * 2, 5.5, w(3)], [22, by, 34 + w(3), 6, w(4)], [30, by, 22 + w(4) * 2, 5.5, w(0)], [38, by, 11 + w(0), 4, w(1)]]); im.outline(FIRE[0]); return { img: im, ox: 22, oy: by }; }); }
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 8, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      jab: C('jab', 10, [3, 4, 8, 8, 3, 3, 4, 5, 5, 4], { live: [5, 6] }),
      fling: C('fling', 11, [3, 4, 8, 8, 3, 3, 3, 5, 5, 5, 4], { ev: { 5: 'coals' } }),
      castBrand: C('castBrand', 12, [3, 4, 5, 9, 9, 3, 4, 8, 6, 5, 5, 4], { ev: { 6: 'brand' } }),
      whirl: C('whirl', 10, [3, 4, 4, 4, 4, 4, 5, 10, 10, 5]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 4, 4, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: { ember: embers(), mark: marks(), pyre: pyres() },
  };
}

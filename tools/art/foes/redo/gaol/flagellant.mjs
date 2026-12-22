// The Flagellant (the Gaol), remade from scratch. A penitent, not a priest of anything: an emaciated barefoot monk
// stripped to the waist, his undyed habit pulled down and hanging from a rope belt, every rib showing, his back laid
// open in stripes; a tonsure, a penance collar of iron with spikes turned out, his eyes rolled up white; and a scourge
// whose knotted cords the game hangs from its handle.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// scourge's cords (each a strip with a knot for a bob), the habit's hanging sleeve and the rope's end are cloth the
// game hangs on him (src/foes/redo/flagellant.js): this painter gives their hoists.
import { clip, joint, sculpt, drape, smear, inlay, haft, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, hash, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const SKIN = D.skin, HABIT = D.sack, HEMP = D.hemp, IRON = G.steel, BLOOD = ENV.blood, WOOD = ENV.wood, BLK = G.black, LINEN = G.linen;
const SKIN_F = dim(SKIN, 1), HABIT_F = dim(HABIT, 2);
const SMEAR = [HEMP[2], HEMP[3], HEMP[4], HEMP[5]];
const K = { w: 7, h: 52, n: 7 };
const GLOW = new Set([LINEN[4], BLOOD[3], IRON[6]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head: h the ring of hair about the tonsure, s S the gaunt face, k the brow, W the eyes rolled up (r: come down,
// red), n the nose, o the open mouth, i I the collar and its spikes
const HEAD = [
  '.....hSSSSh',
  '...hhSSSSSSh',
  '..hhhsSSSSShh',
  '..hhhssSSSSSS',
  '..hhssSkkkkkS',
  '...sssSWrSWrn',
  '...ssssSSSSnn',
  '...sssSSoooS',
  '....sssSooS',
  '.....ccCCCC',
  '..t.iiIIIIII.t',
  '....iiIIIIIIi',
  '..t..iiIIII..t'];
const TILT = { level: 0, down: 1, up: -1 };
const cache = new Map();
function head(tilt, eye) {
  const id = tilt + eye; let g = cache.get(id); if (g) return g;
  const n = HEAD.length, t = TILT[tilt], off = (i) => (i >= 10 ? 0 : R((4 - i) * 0.34 * t));
  g = grid(HEAD.map((r, i) => ('.'.repeat(3 + off(i)) + r).padEnd(20, '.')).join('\n'), { h: BLK[1], s: SKIN[1], S: SKIN[3], k: SKIN[0], W: eye ? LINEN[4] : SKIN[2], r: eye > 1 ? BLOOD[3] : eye ? LINEN[4] : SKIN[2], n: SKIN[4], o: BLOOD[0], i: ENV.iron[1], I: ENV.iron[3], t: ENV.iron[5], c: SKIN[1], C: SKIN[2] });
  g.pivot = [3 + 7, n - 2];
  cache.set(id, g); return g;
}
const mk = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const SP = (S) => ({ a: S[1], b: S[2], c: S[3], d: S[4], e: S[5] ?? S[4] });
const FOOT = `
  .bc....
  .bcc...
  abccdc.
  aabccdd`;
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
const flecks = (L, q, n, seed, r) => { for (let i = 0; i < n; i++) { const a = Math.PI * (1 + hash(i, seed, 1)), d = r * (0.4 + hash(i, seed, 2) * 0.6), x = R(q[0] + Math.cos(a) * d), y = R(q[1] + Math.sin(a) * d * 0.8); L.rect(x, y, 2, 2, BLOOD[2]); L.px(x, y, BLOOD[3]); } };

// the scourge's cords in the stroke: thin curved strokes that fan out and taper, dark red at their tips
function lashes(L, q0) {
  const cx = (q0[0][0] + q0[3][0]) / 2, cy = (q0[0][1] + q0[3][1]) / 2;
  for (let k = 0; k < 4; k++) {
    const g = 0.82 + k * 0.12, q = q0.map((p) => [cx + (p[0] - cx) * g, cy + (p[1] - cy) * g]); let pv = null;
    for (let i = 0; i <= 16; i++) { const t = i / 16, u = 1 - t, x = u * u * u * q[0][0] + 3 * u * u * t * q[1][0] + 3 * u * t * t * q[2][0] + t * t * t * q[3][0], y = u * u * u * q[0][1] + 3 * u * u * t * q[1][1] + 3 * u * t * t * q[2][1] + t * t * t * q[3][1]; if (pv) { L.line(R(pv[0]), R(pv[1]), R(x), R(y), t > 0.8 ? BLOOD[2] : HEMP[t > 0.4 ? 4 : 3]); if (t < 0.45) L.line(R(pv[0]), R(pv[1]) + 1, R(x), R(y) + 1, HEMP[2]); } pv = [x, y]; }
  }
}

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-1, -31], lean: 18, head: 'up', nf: [5, 0], ff: [-6, 0], nh: [10, -32], ha: 120, fh: [9, -40], fhand: 'open', eye: 1, flv: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 3, 1];
// the scourge over his own back, round and round: the hand's way, the handle's angle, the stroke's sting
const SELF = { nh: [[10, -34], [9, -44], [5, -52], [0, -52], [-2, -47], [2, -40], [7, -34], [10, -32]], ha: [130, 170, 215, 250, 265, 230, 170, 130], sting: [0, 0, 0, 1, 2, 0, 0, 0], lean: [18, 15, 12, 15, 24, 24, 21, 18] };
const T = {
  // the lash: the scourge carried back over his head, held; brought down and across
  lash: {
    hip: [[0, 0], [-1, -1], [-3, -1], [-3, -1], [1, 1], [6, 3], [6, 3], [4, 2], [2, 1], [0, 0]],
    lean: [18, 9, 0, 0, 21, 36, 36, 30, 24, 18],
    head: ['level', 'level', 'level', 'level', 'level', 'down', 'down', 'level', 'up', 'up'],
    nh: [[6, -40], [-2, -50], [-8, -54], [-9, -55], [6, -56], [20, -36], [18, -22], [14, -24], [11, -29], [10, -32]],
    ha: [170, 220, 250, 255, 200, 110, 50, 70, 100, 120], eye: [2, 2, 2, 2, 2, 2, 2, 1, 1, 1],
    nf: [[5, 0], [5, 0], [5, 0], [5, 0], [8, 2], [12, 0], [12, 0], [10, 0], [7, 1], [5, 0]],
  },
  // the frenzy: both arms flung up and his head back, held; then he comes on staggering, the scourge whirled in a
  // figure of eight before him, high and low and high
  frenzy: {
    hip: [[0, 0], [0, -2], [-1, -3], [-2, -3], [-2, -3], [2, 0], [4, 2], [4, 0], [4, 2], [4, 0], [4, 2], [2, 2], [0, 1], [0, 0]],
    lean: [18, 6, -6, -9, -9, 18, 30, 21, 30, 21, 30, 27, 21, 18],
    head: ['up', 'up', 'up', 'up', 'up', 'level', 'down', 'level', 'down', 'level', 'down', 'down', 'up', 'up'],
    nh: [[6, -44], [0, -56], [-4, -60], [-5, -61], [-5, -62], [14, -52], [20, -30], [12, -48], [20, -28], [12, -50], [20, -30], [14, -26], [11, -30], [10, -32]],
    ha: [180, 215, 235, 240, 240, 140, 60, 150, 55, 150, 60, 80, 105, 120],
    fh: [[4, -30], [8, -50], [10, -58], [11, -59], [11, -60], [-4, -36], [-8, -30], [-6, -36], [-8, -30], [-6, -36], [-8, -30], [0, -24], [5, -24], [9, -40]],
    eye: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1], arc: [0, 0, 0, 0, 0, 1, 2, 1, 2, 1, 2, 0, 0, 0], howl: [0, 0, 1, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    nf: [[5, 0], [5, 0], [5, 0], [5, 0], [5, 0], [8, 2], [11, 0], [7, 2], [11, 0], [7, 2], [11, 0], [9, 0], [6, 1], [5, 0]],
  },
  // the answer: struck, his eyes come down (red) and the lash comes back at once, backhand
  riposte: {
    hip: [[0, 0], [-1, 0], [2, 1], [5, 2], [5, 2], [3, 1], [1, 0], [0, 0]], lean: [12, 9, 24, 33, 33, 27, 21, 18],
    head: ['level', 'level', 'level', 'down', 'down', 'level', 'up', 'up'],
    nh: [[2, -38], [-4, -42], [10, -44], [20, -32], [18, -24], [14, -26], [11, -30], [10, -32]], ha: [230, 250, 160, 80, 50, 80, 105, 120], eye: [2, 2, 2, 2, 2, 1, 1, 1], flare: [1, 2, 0, 0, 0, 0, 0, 0],
    nf: [[5, 0], [5, 0], [8, 1], [11, 0], [11, 0], [9, 0], [6, 1], [5, 0]],
  },
  hurt: {
    hip: [[-2, 0], [-3, 1], [-2, 1], [-1, 0]], lean: [3, -9, 0, 12], head: ['up', 'up', 'up', 'up'],
    nh: [[12, -38], [14, -44], [12, -38], [10, -34]], ha: [140, 160, 140, 125], fh: [[-6, -34], [-10, -40], [-4, -32], [4, -26]], eye: [1, 1, 1, 1], sting: [2, 1, 0, 0],
    ff: [[-8, 0], [-9, 0], [-8, 0], [-7, 0]], nf: [[4, 1], [3, 0], [3, 0], [4, 0]],
  },
  // struck, he opens his arms to it, goes to his knees, and down on his face (the heap of the last keys is drawn by heap())
  death: {
    hip: [[-2, 0], [-2, 3], [-1, 9], [0, 14], [1, 19], [0, 23]],
    lean: [-6, 0, 12, 24, 54, 80], head: ['up', 'up', 'up', 'up', 'level', 'down'],
    nh: [[14, -44], [16, -46], [14, -40], [14, -24], [16, -10], [18, -3]], ha: [150, 160, 150, 120, 100, 90], fh: [[-10, -44], [-12, -46], [-10, -40], [-4, -22], [8, -8], [14, -2]],
    nf: [[4, 0], [5, 0], [7, 0], [3, 0], [-5, 0], [-10, 0]], ff: [[-7, 0], [-7, 0], [-8, 0], [-11, 0], [-14, 0], [-18, 0]], eye: [1, 1, 1, 1, 0, 0], low: [0, 0, 0, 1, 1, 1],
  },
  jump: { hip: [[0, 5], [0, -2], [0, 0]], lean: [27, 9, 6], head: ['level', 'up', 'down'], nf: [[6, 0], [4, 6], [7, 2]], ff: [[-7, 0], [-6, 3], [-4, 6]], nh: [[10, -28], [8, -40], [6, -44]], ha: [110, 150, 170], fh: [[6, -20], [0, -30], [-6, -38]] },
  land: { hip: [[0, 6], [0, 2]], lean: [30, 21], head: ['down', 'level'], nf: [[7, 0], [6, 0]], ff: [[-8, 0], [-7, 0]], nh: [[10, -26], [10, -30]], ha: [100, 115], fh: [[7, -18], [6, -22]] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  p.flv = j;
  if (name === 'idle' || name === 'walk') {
    p.nh = SELF.nh[j]; p.ha = SELF.ha[j]; p.sting = SELF.sting[j]; p.lean = SELF.lean[j]; p.self = 1;
    if (name === 'idle') { p.hip = [-1, -31 + [0, 0, -1, 0, 1, 1, 0, 0][j]]; p.fh = [9, -40 + [0, 0, -1, 0, 1, 1, 0, 0][j]]; }
    else { const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 2 * STEP[q1], LIFT[q1]]; p.ff = [-2 + 2 * STEP[q2], LIFT[q2]]; p.hip = [0, -31 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lag = [1, 2, 1, 0, 1, 2, 1, 0][j]; }
  }
  return p;
}

// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(18, 0.5), shN = wT(17, -2), shF = wT(16.5, 2.5);
  const JH = joint(P(p.nh), p.ha, 3), tipH = W(JH.at(9, 0));
  const G0 = head(p.head, p.eye), hq = add(add(neck, dir(180 - p.lean), 1), [2, 0]), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1], lag = p.lag || 0;
  const anch = { cat0: tipH, cat1: tipH, cat2: tipH, cat3: tipH, sleeve: wT(1, -5), rope: wT(0.4, 4.6) };
  const arm = (L, sh, hand, far, kind) => {
    const S = far ? SKIN_F : SKIN, el = ikp(sh, hand, 10, 10, 1).mid;
    st.limb(L, sh, el, 2.4, 2, S, { belly: 0.14, bevel: 1.6, base: far ? 0.46 : 0.6, contrast: 0.6 }); st.limb(L, el, hand, 2, 1.7, S, { belly: 0.1, bevel: 1.4, base: far ? 0.46 : 0.6, contrast: 0.6 });
    const c = P(el); L.rect(R(c[0]) - 1, R(c[1]) - 1, 3, 3, S[far ? 2 : 4]);   // the elbow's knob
    st.stamp(L, kind === 'open' ? mk('open' + far, OPEN, SP(S)) : mk('fist' + far, FIST, SP(S)), kind === 'open' ? [2, 3] : [2, 2], hand);
  };
  const leg = (L, hj, q, far) => {
    const S = far ? SKIN_F : SKIN, an = [q[0] - 0.5, -3.5 - q[1]], kn = ikp(hj, an, 14, 14, -1).mid;
    st.limb(L, kn, an, 2.2, 1.8, S, { belly: 0.14, bevel: 1.5, base: far ? 0.44 : 0.56, contrast: 0.6 });
    st.stamp(L, mk('foot' + far, FOOT, SP(S)), [2, 3], [q[0], -q[1] - 0.01]);
  };

  // ---- behind him: the far arm
  st.part((L) => arm(L, shF, p.fh, 1, p.fhand));
  // ---- bare shins; the habit hanging from the rope, its top turned down over the belt
  st.part((L) => { leg(L, wT(-1, 1.6), p.ff, 1); leg(L, wT(-1, -1.2), p.nf, 0); }, { sep: SKIN[0] });
  const xb = min(p.nf[0], p.ff[0]) - 5 - lag, xf = max(p.nf[0], p.ff[0]) + 2 - lag * 0.5, hemY = min(-9, p.hip[1] + 18) - max(p.nf[1], p.ff[1]) * 0.4;
  st.part((L) => {
    drape(L, [-5, -2.4, 0, 2.4, 4.6].map((t) => JT.at(1, t)), [0, 1, 2, 3, 4].map((i) => P([xb + ((xf - xb) * i) / 4, hemY - (i === 1 || i === 3 ? 1 : 0)])), HABIT, { folds: 4, depth: 0.36, base: 0.5, rag: 3, phase: name === 'walk' ? j * 0.25 : 0 });
    sculpt(L, [JT.at(2, -5.6), JT.at(2, 5), P([p.hip[0] + 5, p.hip[1] + 7]), P([p.hip[0] - 1, p.hip[1] + 9]), P([p.hip[0] - 6, p.hip[1] + 6])], HABIT, { bevel: 2, base: 0.66, contrast: 0.56 });   // the turned-down top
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
  // ---- the head, the collar under it
  st.part((L) => { L.blit(G0, hx, hy); if (p.flare) { const q = [hx + 12, hy + 5]; L.rect(q[0] - 3 - p.flare, q[1], 7 + p.flare * 2, 1, BLOOD[3]); L.rect(q[0], q[1] - 2 - p.flare, 1, 5 + p.flare * 2, BLOOD[3]); } }, { sep: BLK[0] });
  // ---- the scourge's handle, the near arm
  st.part((L) => { haft(L, JH, -4, 9, 1.2, WOOD, { bands: [8], bandR: HEMP }); const q = JH.at(9, 0); L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 3, HEMP[4]); }, { sep: WOOD[0] });
  st.part((L) => arm(L, shN, p.nh, 0, 'fist'), { sep: SKIN[0] });
  // his beads, told at the chest; the cords at rest
  if (p.self) st.part((L) => { const q = P(p.fh); for (let i = 0; i < 5; i++) { L.rect(R(q[0]) + 1 + (i === 2 ? 1 : 0), R(q[1]) + 3 + i * 2, 2, 2, WOOD[i & 1 ? 3 : 5]); } L.rect(R(q[0]), R(q[1]) + 13, 3, 3, WOOD[4]); const t = JH.at(9, 0); for (const [dx, len] of [[-2, 6], [0, 8], [2, 7]]) { L.line(R(t[0]) + dx, R(t[1]), R(t[0]) + dx + (dx >> 1), R(t[1]) + len, HEMP[3]); L.rect(R(t[0]) + dx + (dx >> 1), R(t[1]) + len, 2, 2, HEMP[5]); } }, { sep: BLK[0] });

  // ---- the moves' own
  if (p.sting) st.part((L) => flecks(L, P(wT(12, -9)), 2 + p.sting * 2, j, 5 + p.sting * 3));
  if (p.howl) st.part((L) => { const q = [hx + 15, hy + 6]; for (let i = 0; i < 2 + p.howl; i++) { L.rect(q[0] + 3 + i * 4, q[1] - 2 - i * 2, 3, 1, LINEN[3]); L.rect(q[0] + 4 + i * 4, q[1] + 2 + i, 2, 1, LINEN[2]); } });
  if (name === 'lash') { if (j === 5 || j === 6) st.under((L) => lashes(L, j === 5 ? [[-4, -70], [14, -68], [30, -54], [38, -36]].map(P) : [[30, -54], [40, -38], [40, -22], [32, -10]].map(P))); if (f.live) { st.hit([16, -44], [42, -30], 9); st.hit([42, -30], [38, -10], 9); } }
  if (name === 'riposte') { if (j === 3 || j === 4) st.under((L) => lashes(L, [[2, -58], [22, -56], [38, -40], [40, -20]].map(P))); if (f.live) { st.hit([16, -44], [40, -34], 9); st.hit([40, -34], [36, -14], 8); } }
  if (p.arc) st.under((L) => lashes(L, (p.arc === 1 ? [[40, -16], [46, -34], [36, -54], [16, -60]] : [[16, -60], [38, -52], [46, -32], [38, -12]]).map(P)));
  if (name === 'frenzy' && f.live) { if (p.arc === 1) st.hit([20, -56], [44, -36], 9); else st.hit([44, -34], [38, -12], 9); st.hit([14, -34], [40, -30], 8); }
  st.aim(tipH);
  return st.done({ body: [p.hip[0] - 6, p.low ? -42 : -52, 14, p.low ? 42 : 52], keep: (c) => GLOW.has(c), anch });
}
// the end of him: face down, thin as a rake, his striped back uppermost, the scourge by his open hand
function heap(st, f) {
  const { P } = st, j = f.j, k = j - 6, s = [1, 0.92, 0.88, 0.88][k];
  st.part((L) => {
    st.limb(L, [-24, -2], [-13, -4], 1.8, 2.2, SKIN, { belly: 0.1, bevel: 1.5, base: 0.56, contrast: 0.6 }); st.stamp(L, mk('foot0', FOOT, SP(SKIN)), [4, 3], [-26, -0.01], true);
    sculpt(L, [[-15, -1], [-14, -6 * s], [-9, -8 * s], [-4, -6 * s], [-2, -1]].map(P), HABIT, { bevel: 2.4, base: 0.56, contrast: 0.6 });
    const m = sculpt(L, [[-4, -1], [-4, -6 * s], [2, -8 * s], [9, -8 * s], [13, -5 * s], [14, -1]].map(P), SKIN, { bevel: 2.6, base: 0.58, contrast: 0.62 });
    inlay(L, m, (M) => { for (const x of [-1, 2, 5, 8, 11]) { const a = P([x, -8 * s]), b = P([x + 2, -4 * s]); M.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), BLOOD[2]); M.px(R(a[0]), R(a[1]), BLOOD[k < 2 ? 3 : 1]); } });
    st.limb(L, [10, -6 * s], [20, -3], 2, 1.7, SKIN, { belly: 0.1, bevel: 1.4, base: 0.6, contrast: 0.6 }); st.stamp(L, mk('open0', OPEN, SP(SKIN)), [2, 3], [23, -2.5]);
  }, { sep: SKIN[0] });
  st.part((L) => { const g = head('down', 0), q = P([14, -1]); L.blit(g, R(q[0]) - g.pivot[0] + 2, R(q[1]) - g.h + 3); }, { sep: BLK[0] });
  const JH = joint(P([27, -2]), 96, 3);
  st.part((L) => { haft(L, JH, -4, 9, 1.2, WOOD, { bands: [8], bandR: HEMP }); }, { sep: WOOD[0] });
  const tip = [37, -3];
  return st.done({ body: [-12, -12, 24, 12], keep: (c) => GLOW.has(c), anch: { cat0: tip, cat1: tip, cat2: tip, cat3: tip, sleeve: [-10, -5], rope: [-4, -4] } });
}
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 7, { loop: true }),
      walk: C('walk', 8, 6, { loop: true }),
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

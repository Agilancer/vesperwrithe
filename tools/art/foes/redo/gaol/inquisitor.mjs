// The Inquisitor (the Gaol), remade from scratch. A tall, cold examiner: a severe black habit to the floor with a white
// scapular down its front, a high stiff white collar, a pointed interrogator's hood whose tip curls back, a white
// blaze down its face with two slits in it; the heretic's fork stood upright in his far hand like a staff of office,
// and his censer a spiked iron ball on a chain that smokes in thin ribbons.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// scapular's two ends behind, the hood's cords and the ledger of confessions chained at his hip are cloth the game
// hangs on him (src/foes/redo/inquisitor.js): this painter gives their hoists.
import { clip, joint, sculpt, drape, smear, inlay, haft, ikp, add, dir, dim, grid, Img, R, PAL, min, max } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const BLK = ENV.iron, WHT = G.linen, IRON = ENV.iron, STEEL = G.steel, PARCH = D.parch, EBON = D.ebony, FIRE = ENV.flame, ASH = G.ash, SKIN = D.porcelain, HIDE = G.hide;
const SMEAR = [ASH[2], ASH[3], ASH[4], ASH[5]];
const K = { w: 7, h: 62, n: 7 };
const GLOW = new Set([FIRE[2], FIRE[3], FIRE[4], WHT[4], STEEL[6]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head: b B the hood, its point curled back; W the white blaze, k the slits (e the eye in them); c C the collar
const HEAD = [
  '..bB',
  '.bBBb',
  '.bBBBb',
  '..bBBBb',
  '..bBBBBb',
  '...bBBBBB',
  '...bBBBBBB',
  '..bBBBBBBWW',
  '..bBBBBBWWWW',
  '.bBBBBBBWWWWW',
  '.bBBBBBkkWkkW',
  '.bBBBBBkeWkeW',
  '.bBBBBBBWWWWW',
  '.bbBBBBBWWWWW',
  '..bBBBBBBWWWW',
  'cCCCCCCCCCCCCC',
  'ccCCCCCCCCCCCCC'];
const TILT = { level: 0, down: 1, up: -1 };
const cache = new Map();
function head(tilt, eye) {
  const id = tilt + eye; let g = cache.get(id); if (g) return g;
  const n = HEAD.length, t = TILT[tilt], off = (i) => (i >= 15 ? 0 : R((11 - i) * 0.28 * t));
  g = grid(HEAD.map((r, i) => ('.'.repeat(4 + off(i)) + r).padEnd(22, '.')).join('\n'), { b: BLK[0], B: BLK[2], W: WHT[3], k: BLK[0], e: eye > 1 ? FIRE[3] : eye ? WHT[4] : BLK[0], c: WHT[1], C: WHT[4] });
  g.pivot = [4 + 7, n - 2]; g.cord = [4 + 2, 13];
  cache.set(id, g); return g;
}
const mk = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const SP = (S) => ({ a: S[1], b: S[2], c: S[3], d: S[4], e: S[5] ?? S[4] });
const BOOT = `
  .bcc...
  abcccdc
  aabbccd`;
const FIST = `
  .bcd.
  bcddc
  bcdcd
  .abb.`;

// ---------------------------------------------------------------- his things
// smoke: a ribbon that rises from (x, y), swaying wider as it thins to nothing
function ribbon(L, x, y, H, amp, ph, w0, C = ASH) {
  for (let i = 0; i < H; i++) { const t = i / H, w = max(1, R(w0 * (1 - t))), cx = x + Math.sin(t * 5 + ph) * amp * t; L.rect(R(cx - w / 2), R(y - i), w, 1, C[t < 0.3 ? 5 : t < 0.7 ? 4 : 3]); if (w > 1) L.px(R(cx - w / 2), R(y - i), C[2]); }
}
// the censer: its chain from the hand h to the ball at b (frame px), the spiked iron ball, its coal, its smoke
function censer(L, h, b, j, smoke = 1) {
  const n = max(2, R(Math.hypot(b[0] - h[0], b[1] - h[1]) / 2)); for (let i = 0; i <= n; i++) L.px(R(h[0] + ((b[0] - h[0]) * i) / n), R(h[1] + ((b[1] - h[1]) * i) / n), IRON[i & 1 ? 5 : 3]);
  const x = R(b[0]), y = R(b[1]);
  for (const [dx, dy] of [[-6, 0], [5, 0], [0, -6], [0, 5], [-4, -4], [4, -4], [-4, 4], [4, 4]]) { L.rect(x + dx, y + dy, 2, 2, IRON[2]); L.px(x + dx + (dx > 0 ? 1 : 0), y + dy + (dy > 0 ? 1 : 0), STEEL[6]); }
  L.poly([[x - 2, y - 4], [x + 3, y - 4], [x + 5, y - 2], [x + 5, y + 3], [x + 3, y + 5], [x - 2, y + 5], [x - 4, y + 3], [x - 4, y - 2]], IRON[1]);
  L.rect(x - 2, y - 2, 5, 5, IRON[3]); L.rect(x - 2, y - 2, 3, 1, IRON[5]); L.rect(x - 1, y, 3, 2, FIRE[2]); L.px(x, y, FIRE[4]);
  if (smoke) { ribbon(L, x - 1, y - 6, 12, 3, j * 0.8, 3); ribbon(L, x + 2, y - 6, 9, 2.4, j * 0.8 + 2, 2); }
}
// the ledger in his hand: 1 shut, 2 open and read from (its words alight), 3 held out against a blow
function book(L, q, mode, j) {
  const x = R(q[0]), y = R(q[1]);
  if (mode === 2) { L.rect(x - 6, y - 5, 13, 8, EBON[1]); L.rect(x - 5, y - 5, 5, 6, PARCH[4]); L.rect(x + 1, y - 5, 5, 6, PARCH[5]); L.rect(x, y - 5, 1, 7, EBON[3]); for (let i = 0; i < 3; i++) { L.rect(x - 4, y - 4 + i * 2, 2 + ((i + j) & 1), 1, FIRE[2]); L.rect(x + 2, y - 4 + i * 2, 3 - ((i + j) & 1), 1, FIRE[3]); } for (let i = 0; i < 3; i++) L.rect(x - 4 + i * 4 + (j & 1), y - 9 - ((i + j) % 3), 2, 2, FIRE[3 + (i & 1)]); }
  else { L.rect(x - 4, y - 6, 9, 11, EBON[1]); L.rect(x - 3, y - 5, 7, 9, EBON[3]); L.rect(x + 3, y - 5, 1, 9, PARCH[4]); L.rect(x - 2, y - 2, 4, 2, STEEL[5]); L.px(x - 3, y - 5, STEEL[5]); L.px(x - 3, y + 3, STEEL[5]); if (mode === 3) for (const [dx, dy, w, h] of [[7, -7, 3, 1], [8, -1, 4, 1], [7, 5, 3, 1], [6, -10, 1, 2], [6, 7, 1, 2]]) L.rect(x + dx, y + dy, w, h, WHT[4]); }
}

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-1, -35], lean: 4, head: 'level', nf: [3, 0], ff: [-4, 0], nh: [7, -31], fh: [18, -40], ra: 177, cb: null, eye: 1, book: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 2, 3, 1];
const T = {
  // the censer drawn back low behind him and held there; then over in a great arc and down before him
  swing: {
    hip: [[0, 0], [-1, 0], [-2, 0], [-2, 0], [-2, 0], [0, -1], [2, 0], [4, 1], [4, 1], [2, 0], [1, 0], [0, 0]],
    lean: [4, 0, -6, -9, -9, 0, 9, 21, 21, 15, 9, 4], head: ['level', 'level', 'level', 'level', 'level', 'up', 'level', 'down', 'down', 'level', 'level', 'level'],
    nh: [[6, -32], [0, -30], [-6, -30], [-8, -32], [-8, -33], [-2, -52], [10, -60], [20, -40], [18, -30], [14, -29], [10, -30], [9, -31]],
    cb: [[2, -18], [-10, -17], [-20, -21], [-23, -25], [-23, -27], [-14, -70], [16, -78], [36, -22], [32, -8], [24, -12], [14, -16], [9, -17]],
    eye: [1, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1],
  },
  // the sentence: the ledger opened and read from, its words alight (held); the fork lifted and struck on the floor
  castSentence: {
    lean: [4, 2, 0, 0, 0, 0, -3, 12, 12, 8, 4, 4, 4], head: ['level', 'down', 'down', 'down', 'down', 'down', 'level', 'level', 'level', 'level', 'level', 'level', 'level'],
    nh: [[10, -34], [10, -42], [9, -45], [9, -46], [9, -46], [9, -45], [9, -44], [8, -40], [8, -38], [9, -34], [9, -32], [9, -31], [9, -31]],
    fh: [[18, -40], [15, -39], [16, -42], [17, -46], [17, -48], [17, -49], [17, -52], [18, -33], [18, -32], [16, -34], [14, -36], [18, -40], [18, -40]],
    book: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 0, 0, 0], eye: [1, 1, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1], thump: [0, 0, 0, 0, 0, 0, 0, 2, 1, 0, 0, 0, 0],
  },
  // the record: the ledger put up before him, and the blow written down in it
  record: {
    lean: [0, -3, -3, -3, -3, 0, 3, 4], nh: [[15, -44], [18, -48], [18, -49], [18, -49], [18, -48], [15, -42], [10, -34], [9, -31]],
    book: [1, 3, 3, 3, 3, 1, 0, 0], eye: [2, 2, 2, 2, 2, 1, 1, 1], hip: [[-1, 0], [-2, 0], [-2, 0], [-2, 0], [-2, 0], [-1, 0], [0, 0], [0, 0]],
  },
  hurt: { hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [-6, -14, -6, 2], head: ['up', 'up', 'level', 'level'], nh: [[10, -34], [12, -38], [10, -33], [9, -31]], fh: [[12, -40], [10, -44], [12, -40], [14, -38]], ra: [170, 160, 170, 176], eye: [2, 2, 2, 1] },
  // he sinks straight down to his knees, as stiff as he stood, and over on his face (the heap is drawn by heap())
  death: {
    hip: [[-2, 0], [-2, 3], [-1, 10], [0, 17], [0, 23], [0, 27]], lean: [-8, 0, 6, 20, 52, 80], head: ['up', 'level', 'level', 'down', 'down', 'down'],
    nh: [[10, -36], [10, -30], [11, -22], [13, -13], [15, -6], [17, -3]], cb: [[10, -22], [11, -14], [13, -7], [17, -5], [21, -5], [24, -5]], fh: [[13, -40], [14, -36], [15, -30], [17, -22], [18, -12], [19, -4]], ra: [172, 166, 158, 140, 118, 98],
    nf: [[3, 0], [4, 0], [5, 0], [1, 0], [-6, 0], [-11, 0]], ff: [[-5, 0], [-6, 0], [-7, 0], [-10, 0], [-14, 0], [-18, 0]], eye: [2, 1, 1, 0, 0, 0], low: [0, 0, 0, 1, 1, 1],
  },
  jump: { hip: [[0, 6], [0, -2], [0, 0]], lean: [14, 2, 0], head: ['level', 'up', 'down'], nf: [[4, 0], [3, 6], [5, 2]], ff: [[-5, 0], [-4, 3], [-3, 6]], nh: [[10, -26], [9, -36], [8, -38]], fh: [[14, -32], [14, -42], [14, -44]] },
  land: { hip: [[0, 7], [0, 3]], lean: [16, 8], head: ['down', 'level'], nf: [[5, 0], [4, 0]], ff: [[-6, 0], [-5, 0]], nh: [[10, -25], [9, -28]], fh: [[14, -31], [14, -34]] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  let sway = 0;
  if (name === 'idle') { const b = [0, 0, 1, 1, 1, 0, 0, 0][j]; p.hip = [-1, -35 + b]; p.nh = [7, -31 + b]; p.fh = [18, -40 + b]; sway = [0, 2, 3, 2, 0, -2, -3, -2][j]; p.eye = [1, 1, 1, 1, 2, 2, 1, 1][j]; }
  else if (name === 'walk') { const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 2.6 * STEP[q1], LIFT[q1]]; p.ff = [-2 + 2.6 * STEP[q2], LIFT[q2]]; p.hip = [0, -35 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 6; p.fh = [18, -40 + [0, -1, -2, -1, 0, -1, -2, -1][j]]; p.lag = [2, 3, 2, 1, 2, 3, 2, 1][j]; sway = [-3, -4, -3, 0, 3, 4, 3, 0][j]; }
  if (!p.cb) p.cb = [p.nh[0] + sway, p.nh[1] + 15];
  return p;
}

// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(21, 0.5), shN = wT(20, -1.5), shF = wT(19.5, 2.5), lag = p.lag || 0;
  const G0 = head(p.head, p.eye), hq = add(add(neck, dir(180 - p.lean), 1), [1, 0]), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1];
  const JR = joint(P(p.fh), p.ra, 3), inHand = !p.book;
  const anch = { scapN: wT(18, -5), scapF: wT(18, -3), cord: W([hx + G0.cord[0], hy + G0.cord[1]]), ledger: wT(0, 3.6) };
  const arm = (L, sh, hand, far) => {
    const C = far ? dim(BLK, 1) : BLK, el = ikp(sh, hand, 12.5, 12.5, 1).mid;
    st.limb(L, sh, el, 3, 2.8, C, { belly: 0.06, bevel: 1.8, base: far ? 0.3 : 0.5, contrast: 0.6 }); st.limb(L, el, hand, 2.8, 3.4, C, { belly: 0.1, bevel: 1.8, base: far ? 0.3 : 0.5, contrast: 0.6 });   // a wide sleeve
    const q = P(hand); L.rect(R(q[0]) - 3, R(q[1]) - 2, 2, 5, WHT[far ? 2 : 3]);                                                          // its white cuff
    st.stamp(L, mk('fist' + far, FIST, SP(far ? dim(SKIN, 1) : SKIN)), [2, 2], hand);
  };

  // ---- behind him: the far arm
  st.part((L) => arm(L, shF, p.fh, 1));
  // ---- the habit to the floor, his boots under it; the scapular's white down the front
  const xb = min(p.nf[0], p.ff[0]) - 6 - lag, xf = max(p.nf[0], p.ff[0]) + 3 - lag * 0.4, hemY = p.low ? min(-2, p.hip[1] + 16) : -2;
  st.part((L) => { for (const [q, far] of [[p.ff, 1], [p.nf, 0]]) st.stamp(L, mk('boot' + far, BOOT, SP(far ? dim(HIDE, 2) : dim(HIDE, 1))), [2, 2], [q[0], -q[1] - 0.01]); }, { sep: BLK[0] });
  st.part((L) => {
    drape(L, [-5, -2.4, 0, 2.4, 4.6].map((t) => JT.at(1, t)), [0, 1, 2, 3, 4].map((i) => P([xb + ((xf - xb) * i) / 4, hemY - (i === 2 ? 1 : 0)])), BLK, { folds: 4, depth: 0.3, base: 0.3, rag: 0, phase: name === 'walk' ? j * 0.25 : 0 });
    drape(L, [-0.8, 2, 4.6].map((t) => JT.at(1, t)), [0, 1, 2].map((i) => P([xf - 9 + i * 4, hemY - 1 - (i === 1 ? 1 : 0)])), WHT, { folds: 1, depth: 0.2, base: 0.62, rag: 0 });
  }, { sep: BLK[0] });
  // ---- the trunk: narrow, upright; the scapular over it; the belt and its chain
  st.part((L) => {
    const m = sculpt(L, JT.pts([[0, -4.8], [8, -4.8], [15, -5.4], [20.4, -5], [22.4, -2], [22.4, 2.8], [19, 4.8], [10, 4.4], [0, 4.6], [-1.5, 0]]), BLK, { bevel: 3.2, base: 0.3, contrast: 0.66 });
    inlay(L, m, (M) => { M.poly(JT.pts([[0.5, -0.8], [21, -1.4], [21, 6], [0.5, 6]]), (x2, y2) => WHT[JT.st(x2, y2)[1] > 2.6 ? 4 : JT.st(x2, y2)[1] > 0.6 ? 3 : 2]); M.poly(JT.pts([[-0.4, -6], [1.2, -6], [1.2, 6], [-0.4, 6]]), IRON[2]); const q = JT.at(0.4, 2.4); M.rect(R(q[0]), R(q[1]), 2, 2, STEEL[5]); });
  }, { sep: BLK[0] });
  // ---- the head in its hood
  st.part((L) => L.blit(G0, hx, hy), { sep: BLK[0] });
  // ---- the fork: an iron rod stood upright, two tines
  st.part((L) => { haft(L, JR, -33, 27, 1, IRON, { bands: [-2, 24] }); for (const t of [-2.6, 2.6]) { const a = JR.at(27, 0), b = JR.at(29, t), c = JR.at(35, t); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), IRON[4]); L.line(R(b[0]), R(b[1]), R(c[0]), R(c[1]), IRON[5]); L.px(R(c[0]), R(c[1]), STEEL[6]); } st.stamp(L, mk('fist1', FIST, SP(dim(SKIN, 1))), [2, 2], p.fh); }, { sep: IRON[0] });
  if (p.thump) st.part((L) => { const q = JR.at(-33, 0); for (const [dx, w] of [[-8 - p.thump * 2, 4], [5 + p.thump * 2, 4], [-3, 2], [2, 2]]) L.rect(R(q[0]) + dx, R(q[1]) - (w > 2 ? 1 : 3), w, 1, FIRE[3]); });
  // ---- the censer (hung at his belt while his hand has the ledger), the near arm, the ledger
  st.part((L) => { if (inHand) censer(L, P(p.nh), P(p.cb), j, name !== 'swing' || j < 5 || j > 8); else { const q = JT.at(1, -4.4); censer(L, q, [q[0] - 1, q[1] + 9], j, 1); } }, { sep: IRON[0] });
  st.part((L) => { arm(L, shN, p.nh, 0); if (p.book) book(L, [P(p.nh)[0] + 2, P(p.nh)[1] - 2], p.book, j); }, { sep: BLK[0] });

  // ---- the moves' own
  let tip = p.cb;
  if (name === 'swing') { if (j === 6) st.under((L) => smear(L, [[-22, -40], [-18, -66], [0, -80], [18, -78]].map(P), 5, SMEAR, { side: -1 })); if (j === 7) st.under((L) => smear(L, [[14, -80], [32, -66], [40, -44], [38, -22]].map(P), 5, SMEAR, { side: -1 })); if (f.live) st.hit(p.nh, p.cb, 7); }
  if (name === 'castSentence') tip = [p.fh[0] + 6, -3];
  st.aim(tip);
  return st.done({ body: [p.hip[0] - 6, p.low ? -48 : -62, 14, p.low ? 48 : 62], keep: (c) => GLOW.has(c), anch });
}
// the end of him: the black habit a long low heap, the hood's point at one end, the fork fallen across, the ball rolled clear
function heap(st, f) {
  const { P } = st, j = f.j, s = [1, 0.92, 0.88, 0.88][j - 6];
  st.part((L) => {
    sculpt(L, [[-22, -1], [-20, -5 * s], [-12, -8 * s], [-4, -7 * s], [2, -10 * s], [7, -15 * s], [12, -13 * s], [15, -6], [15, -1]].map(P), BLK, { bevel: 3, base: 0.32, contrast: 0.66 });
    L.poly([[-2, -8 * s], [8, -8 * s], [10, -3], [0, -3]].map(P), WHT[3]); L.poly([[-2, -8 * s], [8, -8 * s], [8, -7 * s + 1], [-2, -7 * s + 1]].map(P), WHT[4]);
  }, { sep: BLK[0] });
  st.part((L) => { const g = head('down', 0), q = P([15, -1]); L.blit(g, R(q[0]) - g.pivot[0] + 7, R(q[1]) - g.h + 1); }, { sep: BLK[0] });
  st.part((L) => { const J = joint(P([-6, -10 * s - 1]), 96, 3); haft(L, J, -33, 27, 1, IRON, { bands: [-2, 24] }); for (const t of [-2.6, 2.6]) { const b = J.at(29, t), c = J.at(35, t); L.line(R(b[0]), R(b[1]), R(c[0]), R(c[1]), IRON[5]); } }, { sep: IRON[0] });
  st.part((L) => censer(L, P([24, -9]), P([30, -5]), j, j < 9), { sep: IRON[0] });
  return st.done({ body: [-12, -16, 24, 16], keep: (c) => GLOW.has(c), anch: { scapN: [-14, -6], scapF: [-18, -4], cord: [18, -6], ledger: [-8, -5] } });
}

// ---------------------------------------------------------------- his missiles
// the censer's smoke: three ribbons from one root, braided; the sentence: a line of burning script on the floor
function smokes() { return [0, 1, 2].map((i) => { const im = new Img(28, 34); ribbon(im, 11, 32, 30, 7, i * 1.3, 6); ribbon(im, 16, 32, 26, 6, i * 1.3 + 2.1, 5); ribbon(im, 14, 30, 20, 5, i * 1.3 + 4.2, 3); im.outline(ASH[1]); return { img: im, ox: 14, oy: 20 }; }); }
function scripts() {
  return [0, 1, 2].map((i) => {
    const im = new Img(40, 18);
    im.rect(2, 15, 36, 1, FIRE[1]);
    for (let g = 0; g < 7; g++) { const x = 3 + g * 5, k = (g * 3 + 1) % 4; im.rect(x, 9, 2, 6, FIRE[2]); if (k === 0) im.rect(x, 9, 4, 2, FIRE[3]); else if (k === 1) im.rect(x - 1, 12, 4, 2, FIRE[3]); else if (k === 2) { im.rect(x + 2, 11, 2, 4, FIRE[2]); im.rect(x, 13, 4, 2, FIRE[3]); } else im.rect(x - 1, 9, 2, 2, FIRE[3]); im.px(x, 9, FIRE[4]); const h = 3 + ((g + i) % 3) * 2; im.poly([[x - 1, 9], [x + 0.5 + ((g + i) & 1), 9 - h], [x + 3, 9]], FIRE[(g + i) & 1 ? 2 : 3]); }
    im.outline(FIRE[0]); return { img: im, ox: 20, oy: 16 };
  });
}
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 9, { loop: true }),
      walk: C('walk', 8, 6, { loop: true }),
      swing: C('swing', 12, [3, 4, 6, 7, 7, 3, 3, 3, 6, 6, 5, 4], { live: [5, 6, 7], ev: { 7: 'smoke' } }),
      castSentence: C('castSentence', 13, [3, 4, 6, 7, 7, 6, 4, 3, 6, 5, 5, 4, 4], { ev: { 7: 'script' } }),
      record: C('record', 8, [3, 5, 6, 6, 6, 6, 5, 4]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: { smoke: smokes(), script: scripts() },
  };
}

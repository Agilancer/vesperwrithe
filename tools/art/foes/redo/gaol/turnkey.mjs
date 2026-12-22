// The Turnkey (the Gaol), remade from scratch. A stooped, suspicious warder: a greasy leather jerkin over a sack
// shirt and sagging hose, an iron skullcap with a flap down his neck, a great nose, a squint, a jaw of stubble; a horn
// lantern held out before him at arm's length, a great ring of keys at his belt, and a man-catcher: a long pole with a
// sprung iron collar at its end, couched low and pointing up past your throat.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// ring of keys, a rag at his belt and the cap's strap are cloth the game hangs on him (src/foes/redo/turnkey.js): this
// painter gives their hoists.
import { clip, joint, sculpt, smear, inlay, haft, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, hash, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const JERK = G.hide, SHIRT = D.sack, HOSE = G.moss, CAP = ENV.iron, SKIN = D.skin, WOOD = ENV.wood, IRON = G.steel, BRASS = G.brass, FIRE = ENV.flame, BLK = G.black;
const JERK_F = dim(JERK, 2), SHIRT_F = dim(SHIRT, 2), SKIN_F = dim(SKIN, 1);
const SMEAR = [IRON[3], IRON[4], IRON[5], IRON[6]];
const K = { w: 7, h: 54, n: 7 };
const GLOW = new Set([FIRE[2], FIRE[3], FIRE[4], FIRE[5], IRON[6], BRASS[6]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head: k K the skullcap and its neck flap, s S the face, e E the squinting eye under the brow h, n the great nose,
// b the stubble, o the mouth
const HEAD = [
  '.....kkKKKk',
  '...kkKKKKKKk',
  '..kkKKKKKKKKk',
  '..kkkssSSSSSS',
  '.kkkssShhhhSS',
  '.kkkssSSeESSnn',
  '.kk.ssSSSSSSnn',
  '.k..sbSSSooSS',
  '....bbtStStSS',
  '....bbbtStSSS',
  '.....bbbbSSS'];
const TILT = { level: 0, down: 1, up: -1 };
const cache = new Map();
function head(tilt, eye) {
  const id = tilt + eye; let g = cache.get(id); if (g) return g;
  const n = HEAD.length, t = TILT[tilt], off = (i) => R(((n - 1) / 2 - i) * 0.3 * t);
  g = grid(HEAD.map((r, i) => ('.'.repeat(3 + off(i)) + r).padEnd(22, '.')).join('\n'), { k: CAP[1], K: CAP[3], s: SKIN[2], S: SKIN[3], h: BLK[0], e: BLK[0], E: eye > 1 ? FIRE[4] : eye ? SKIN[5] : SKIN[2], n: SKIN[4], b: SKIN[1], t: SKIN[0], o: BLK[1] });
  g.pivot = [3 + 8 + off(n - 1), n - 1]; g.flap = [3 + 1 + off(7), 7];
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
  bcdcc
  abccb
  .abb.`;

// ---------------------------------------------------------------- the lantern, the man-catcher
// the horn lantern hung from q (frame px): shut it glows amber through the horn; thrown open it is a white glare
function lantern(L, q, glow, open) {
  const x = R(q[0]), y = R(q[1]);
  L.rect(x - 1, y - 1, 3, 1, BRASS[5]); L.rect(x - 1, y + 1, 3, 1, BRASS[3]); L.px(x - 1, y, BRASS[4]); L.px(x + 1, y, BRASS[4]);                       // its ring
  L.poly([[x - 1, y + 2], [x + 2, y + 2], [x + 4, y + 5], [x - 3, y + 5]], BLK[2]); L.rect(x - 4, y + 5, 9, 1, BRASS[5]);                                   // its cap
  L.rect(x - 3, y + 6, 7, 6, glow ? FIRE[open ? 4 : 3] : CAP[1]); if (glow) { L.rect(x - 1, y + 7, 3, 4, FIRE[5]); L.rect(x - 2, y + 10, 5, 2, FIRE[2]); }
  for (const dx of open ? [-3, 3] : [-3, 0, 3]) L.rect(x + dx, y + 6, 1, 6, BLK[1]); L.rect(x - 4, y + 12, 9, 1, BRASS[4]); L.rect(x - 3, y + 13, 7, 1, BLK[2]);   // its bars, its foot
  if (open) {
    // the glare: rays of unequal length, a hot heart
    const c = [x + 1, y + 7]; for (let i = 0; i < 11; i++) { const a = (i / 11) * Math.PI * 2 + 0.2, r0 = 6, r1 = (open > 1 ? 15 : 9) + ((i * 7) % 3) * (open > 1 ? 6 : 3); L.line(R(c[0] + Math.cos(a) * r0), R(c[1] + Math.sin(a) * r0), R(c[0] + Math.cos(a) * r1), R(c[1] + Math.sin(a) * r1), FIRE[i & 1 ? 4 : 3]); if (i & 1) L.line(R(c[0] + Math.cos(a) * r0) + 1, R(c[1] + Math.sin(a) * r0), R(c[0] + Math.cos(a) * (r1 - 3)) + 1, R(c[1] + Math.sin(a) * (r1 - 3)), FIRE[5]); }
    L.rect(c[0] - 4, c[1] - 4, 8, 8, FIRE[4]); L.rect(c[0] - 2, c[1] - 3, 5, 6, FIRE[5]);
  } else if (glow) for (const [dx, dy] of [[-6, 6], [6, 6], [0, 14]]) L.rect(x + dx, y + dy, 1, 1, FIRE[3]);
}
// the catchpole in its frame: the haft, and at its head the collar: two sprung jaws (open 0 shut .. 2 wide)
function pole(L, J, open = 1) {
  haft(L, J, 0, 58, 1.1, WOOD, { bands: [18, 40], bandR: BRASS });
  sculpt(L, J.pts([[56, -2.6], [60, -3], [60, 3], [56, 2.6]]), IRON, { bevel: 1, base: 0.5, contrast: 0.6, spec: true });
  const w = [3.4, 5.6, 8][open];
  for (const sg of [-1, 1]) {
    const pts = [[59, sg * 2], [63, sg * w], [69, sg * (w + 0.6)], [73, sg * (w - 1.6)]].map(([s, t]) => J.at(s, t));
    for (let i = 0; i + 1 < pts.length; i++) { L.line(R(pts[i][0]), R(pts[i][1]), R(pts[i + 1][0]), R(pts[i + 1][1]), IRON[5]); L.line(R(pts[i][0]), R(pts[i][1]) + 1, R(pts[i + 1][0]), R(pts[i + 1][1]) + 1, IRON[2]); }
    const a = J.at(73, sg * (w - 1.6)), b = J.at(69, sg * Math.max(0.6, w - 4.4)); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), IRON[6]);   // the spring that lets a neck in and not out
    const t = J.at(64, sg * w); L.rect(R(t[0]), R(t[1]) - (sg < 0 ? 1 : 0), 2, 2, IRON[6]);
  }
}

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-1, -30], lean: 15, head: 'level', nf: [5, 0], ff: [-6, 0], nh: [9, -27], ang: 126, grip: 20, fh: [21, -41], eye: 1, glow: 1, open: 1, flv: 0, flash: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 4, 2];
const T = {
  // the fork at your neck: the pole drawn back level along his ribs, held; thrust out its whole length
  poke: {
    hip: [[0, 0], [-2, 1], [-4, 2], [-4, 2], [2, 2], [7, 3], [7, 3], [5, 2], [2, 1], [0, 0]],
    lean: [15, 9, 3, 3, 21, 30, 30, 24, 18, 15],
    nh: [[6, -30], [0, -34], [-5, -36], [-6, -36], [8, -36], [21, -37], [21, -37], [16, -34], [11, -29], [9, -27]],
    ang: [114, 99, 93, 93, 93, 93, 93, 102, 117, 126], grip: [20, 20, 20, 20, 20, 20, 20, 20, 20, 20],
    fh: [[14, -38], [10, -40], [6, -42], [6, -42], [10, -40], [12, -34], [12, -34], [14, -36], [16, -37], [16, -37]],
    eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1], open: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1], glint: [0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
    nf: [[5, 0], [5, 0], [5, 0], [5, 0], [8, 2], [13, 0], [13, 0], [11, 0], [8, 1], [5, 0]],
  },
  // the collar: the pole lifted high over his shoulder, its jaws sprung wide, held; brought down and out at the
  // throat; (if it shuts on him) hauled back hand over hand, and thrown
  snatch: {
    hip: [[0, 0], [-1, -1], [-3, -1], [-4, -1], [-4, -1], [1, 1], [7, 3], [7, 3], [1, 2], [-3, 2], [-1, 1], [0, 0]],
    lean: [15, 6, 0, -3, -3, 18, 30, 30, 9, -6, 9, 15],
    head: ['level', 'level', 'up', 'up', 'up', 'level', 'level', 'level', 'level', 'up', 'level', 'level'],
    nh: [[5, -34], [-2, -42], [-7, -48], [-8, -50], [-8, -51], [6, -46], [21, -38], [21, -38], [8, -34], [-4, -36], [5, -30], [9, -27]],
    ang: [117, 108, 105, 105, 105, 99, 93, 93, 96, 105, 117, 126],
    fh: [[14, -38], [10, -42], [8, -44], [8, -44], [8, -44], [12, -38], [12, -34], [12, -34], [6, -38], [0, -42], [12, -38], [16, -37]],
    open: [1, 2, 2, 2, 2, 2, 2, 0, 0, 0, 1, 1], eye: [1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1], glint: [0, 0, 1, 2, 2, 0, 0, 0, 0, 0, 0, 0],
    nf: [[5, 0], [5, 0], [5, 0], [5, 0], [5, 0], [8, 2], [13, 0], [13, 0], [10, 0], [6, 0], [5, 0], [5, 0]],
  },
  // the dazzle: the lantern thrust out at arm's length and its shutter thrown open in your face; then he is blinking too
  dazzle: {
    hip: [[0, 0], [1, 0], [2, 0], [2, 0], [2, 0], [2, 0], [0, 1], [-1, 2], [0, 0]],
    lean: [12, 9, 9, 9, 9, 9, 18, 21, 15], head: ['level', 'level', 'down', 'down', 'down', 'down', 'down', 'down', 'level'],
    fh: [[18, -40], [22, -44], [23, -45], [23, -45], [23, -46], [23, -45], [18, -36], [14, -32], [16, -37]],
    nh: [[7, -27], [5, -27], [4, -27], [4, -27], [4, -27], [4, -27], [7, -26], [8, -26], [9, -27]], ang: [129, 132, 135, 135, 135, 135, 129, 126, 126],
    flash: [0, 1, 2, 2, 2, 1, 0, 0, 0], eye: [1, 0, 0, 0, 0, 0, 0, 0, 1], glow: [1, 1, 1, 1, 1, 1, 1, 1, 1],
  },
  hurt: {
    hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [0, -9, 0, 9], head: ['up', 'up', 'level', 'level'],
    nh: [[8, -32], [6, -36], [8, -30], [9, -28]], ang: [135, 144, 135, 129], fh: [[12, -44], [8, -48], [13, -42], [15, -38]], eye: [2, 2, 2, 1], sway: [2, 3, 1, 0],
    ff: [[-8, 0], [-10, 0], [-9, 0], [-7, 0]], nf: [[4, 2], [2, 0], [2, 0], [4, 0]],
  },
  // struck, the lantern goes from his hand and out; he hangs on the pole, slides down it, and lies on his keys (the
  // heap of the last keys is drawn by heap())
  death: {
    hip: [[-3, 0], [-3, 2], [-2, 8], [-1, 14], [0, 19], [-1, 23]],
    lean: [-6, 6, 18, 30, 57, 81], head: ['up', 'level', 'down', 'down', 'down', 'down'],
    nh: [[8, -34], [10, -32], [12, -28], [14, -20], [16, -10], [18, -4]], ang: [138, 150, 156, 147, 120, 96], fh: [[10, -46], [4, -36], [6, -26], [8, -16], [12, -6], [16, -2]],
    lampOff: [0, 1, 2, 3, 3, 3], eye: [2, 1, 1, 0, 0, 0], glow: [1, 1, 1, 0, 0, 0],
    nf: [[4, 0], [5, 0], [7, 0], [3, 0], [-5, 0], [-10, 0]], ff: [[-8, 0], [-8, 0], [-9, 0], [-12, 0], [-15, 0], [-18, 0]], low: [0, 0, 0, 1, 1, 1],
  },
  jump: { hip: [[0, 6], [0, -2], [0, 0]], lean: [24, 9, 6], head: ['level', 'up', 'down'], nf: [[6, 0], [4, 6], [7, 2]], ff: [[-7, 0], [-6, 3], [-4, 6]], nh: [[10, -23], [8, -30], [7, -32]], ang: [120, 132, 138], fh: [[16, -32], [14, -42], [12, -44]] },
  land: { hip: [[0, 7], [0, 3]], lean: [27, 18], head: ['down', 'level'], nf: [[7, 0], [6, 0]], ff: [[-8, 0], [-7, 0]], nh: [[10, -21], [9, -25]], ang: [117, 123], fh: [[17, -30], [16, -34]] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  p.flv = j;
  if (name === 'idle') {
    // he peers: the lantern lifted a little and swung, his head after it
    p.hip = [-1, -30 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.fh = [[21, -41], [22, -42], [23, -43], [23, -44], [22, -43], [21, -42], [21, -41], [21, -41]][j]; p.sway = [0, 1, 1, 0, -1, -1, 0, 0][j];
    p.nh = [9, -27 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.eye = [1, 1, 1, 2, 2, 1, 1, 0][j]; p.head = j >= 2 && j <= 4 ? 'up' : 'level';
  } else if (name === 'walk') {
    const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 3 * STEP[q1], LIFT[q1]]; p.ff = [-2 + 3 * STEP[q2], LIFT[q2]];
    p.hip = [0, -30 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 21; p.nh = [10, -26 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.fh = [22, -41 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.sway = [1, 2, 1, 0, -1, -2, -1, 0][j];
  }
  return p;
}

// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(19, 0.5), shN = wT(18, -1.5), shF = wT(17.5, 2.5);
  const butt = add(p.nh, dir(p.ang), -p.grip), JS = joint(P(butt), p.ang, 3), wS = (s, t = 0) => W(JS.at(s, t));
  const G0 = head(p.head, p.eye), hq = add(add(neck, dir(180 - p.lean), 2), [2, 0]), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1];
  const anch = { keys: wT(0, 3), rag: wT(0.4, -4.6), strap: W([hx + G0.flap[0], hy + G0.flap[1] + 2]) };
  const arm = (L, sh, hand, far) => {
    const C = far ? SHIRT_F : SHIRT, el = ikp(sh, hand, 9.5, 9.5, 1).mid, d = sub(hand, el), l = hypot(d[0], d[1]) || 1, wr = add(hand, d, -2 / l);
    st.limb(L, sh, el, 3.6, 3.2, far ? JERK_F : JERK, { belly: 0.12, bevel: 2.4, base: far ? 0.5 : 0.66, contrast: 0.56 });
    st.limb(L, el, wr, 3, 2.6, C, { belly: 0.14, bevel: 2, base: far ? 0.5 : 0.62, contrast: 0.56 });
    st.stamp(L, mk('fist' + far, FIST, SP(far ? SKIN_F : SKIN)), [2, 2], hand);
  };
  const leg = (L, hj, q, far) => {
    const B = far ? dim(HOSE, 2) : HOSE, an = [q[0] - 0.5, -3.5 - q[1]], kn = ikp(hj, an, 13, 13.5, -1).mid;
    st.limb(L, hj, kn, 3.7, 3.1, B, { belly: 0.16, bevel: 2.2, base: far ? 0.44 : 0.54, contrast: 0.6 });
    st.limb(L, kn, an, 3, 2.5, B, { belly: 0.18, bevel: 2, base: far ? 0.44 : 0.56, contrast: 0.6 });
    const c = P(kn); L.rect(R(c[0]) - 2, R(c[1]) + 2, 5, 1, far ? HOSE[1] : HOSE[2]);   // the hose sagging at the knee
    st.stamp(L, mk('boot' + far, BOOT, SP(far ? dim(BLK, 1) : BLK)), [2, 3], [q[0], -q[1] - 0.01]);
  };

  // ---- behind him: the far arm, the lantern it holds out
  st.part((L) => arm(L, shF, p.fh, 1));
  // ---- legs
  st.part((L) => { leg(L, wT(-1, 2), p.ff, 1); leg(L, wT(-1, -1.5), p.nf, 0); }, { sep: BLK[0] });
  // ---- the trunk: a round back, the jerkin laced over the shirt's belly, the belt
  st.part((L) => {
    sculpt(L, JT.pts([[-5, -5], [0, -5.6], [0, 5.6], [-4, 4.6], [-6, 0]]), SHIRT, { bevel: 2, base: 0.5, contrast: 0.5 });   // the shirt's tail
    const m = sculpt(L, JT.pts([[0, -6.4], [6, -7.6], [13, -8.4], [18, -6.6], [20.5, -2], [20, 3.4], [16, 6.4], [8, 7.4], [0, 6.4], [-1.5, 0]]), JERK, { bevel: 4, base: 0.56, contrast: 0.6 });
    inlay(L, m, (M) => {
      M.poly(JT.pts([[18, 3.4], [18, 6.6], [1, 7.4], [1, 5]]), SHIRT[3]); for (const s of [4, 8, 12, 16]) { const q = JT.at(s, 5); M.rect(R(q[0]), R(q[1]), 3, 1, JERK[1]); }   // the lacing
      for (const [s, t] of [[9, -4], [14, -2], [6, 0]]) { const q = JT.at(s, t); M.rect(R(q[0]), R(q[1]), 3, 2, JERK[2]); M.px(R(q[0]), R(q[1]), JERK[5]); }                // grease
      M.poly(JT.pts([[-0.2, -8], [2, -8], [2, 8], [-0.2, 8]]), (x2, y2) => BLK[JT.st(x2, y2)[0] > 1.1 ? 3 : 1]);
    });
    const bq = JT.at(1, 4); L.rect(R(bq[0]) - 1, R(bq[1]) - 1, 3, 3, BRASS[4]); L.px(R(bq[0]) - 1, R(bq[1]) - 1, BRASS[6]);
    // the great ring of keys at his near hip
    { const c = P([p.hip[0] + 10, p.hip[1] + 9]), cx = R(c[0]), cy = R(c[1]), b = JT.at(0.6, 5); L.line(R(b[0]), R(b[1]), cx, cy - 3, BLK[1]);
      for (let k = 0; k < 3; k++) { const x = cx - 7 + k * 6, y = cy + 2 + (k & 1), len = 9 + (k === 1 ? 1 : 0); L.rect(x, y, 3, 3, IRON[4]); L.px(x + 1, y + 1, BLK[0]); L.rect(x + 1, y + 3, 1, len - 3, IRON[4]); L.rect(x + 2, y + len - 3, 1, 1, IRON[4]); L.rect(x + 2, y + len - 1, 1, 1, IRON[4]); L.px(x, y, IRON[6]); }
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; L.rect(R(cx + Math.cos(a) * 5.4 - 0.5), R(cy + Math.sin(a) * 3 - 1), 2, 2, BLK[Math.sin(a) < 0 ? 3 : 1]); } }
  }, { sep: JERK[0] });
  // ---- the head
  st.part((L) => { L.blit(G0, hx, hy); }, { sep: BLK[0] });
  // ---- the catchpole, the near arm over it
  st.part((L) => { pole(L, JS, p.open); if (p.glint) { const g = JS.at(66, 0); L.rect(R(g[0]) - 2 - p.glint, R(g[1]), 5 + p.glint * 2, 1, IRON[6]); L.rect(R(g[0]), R(g[1]) - 2 - p.glint, 1, 5 + p.glint * 2, IRON[6]); } }, { sep: WOOD[0] });
  st.part((L) => arm(L, shN, p.nh, 0), { sep: JERK[0] });
  // the lantern's warmth on his near forearm and his chin
  if (!p.lampOff && p.glow) st.part((L) => { const el = P(ikp(shN, p.nh, 9.5, 9.5, 1).mid), h = P(p.nh); const m = [(el[0] + h[0] * 2) / 3, (el[1] + h[1] * 2) / 3]; L.line(R(m[0]), R(m[1]) - 3, R(h[0]) - 2, R(h[1]) - 3, JERK[5]); L.px(hx + 14, hy + 9, SKIN[5]); L.px(hx + 13, hy + 10, SKIN[5]); });
  // the lantern, hung from the far fist out in front of everything
  if (!p.lampOff) st.part((L) => { const q = P(p.fh); st.stamp(L, mk('fistL', FIST, SP(SKIN_F)), [2, 2], p.fh); lantern(L, [q[0] + (p.sway || 0), q[1] + 2], p.glow, p.flash); }, { sep: BLK[0] });

  // ---- the moves' own
  if (name === 'poke') { if (j === 4 || j === 5) st.under((L) => smear(L, [add(wS(70), [-30, 0]), add(wS(70), [-18, 0]), add(wS(70), [-8, 0]), wS(74)].map(P), 9, SMEAR, { side: -1 })); if (f.live) st.hit(wS(52), wS(74), 6); }
  if (name === 'snatch') { if (j === 5 || j === 6) st.under((L) => smear(L, [[30, -74], [44, -62], [54, -50], [wS(74)[0], wS(74)[1]]].map(P), 10, SMEAR, { side: 1 })); if (f.live) st.hit(wS(54), wS(76), 8); }
  if (p.lampOff) st.part((L) => lantern(L, P([[20, -34], [24, -22], [26, -13]][p.lampOff - 1]), p.lampOff < 3 ? 1 : 0, 0));
  st.aim(name === 'dazzle' ? add(p.fh, [1, 8]) : wS(70));
  return st.done({ body: [p.hip[0] - 6, p.low ? -44 : -54, 14, p.low ? 44 : 54], keep: (c) => GLOW.has(c), anch });
}
// the end of him: a heap of jerkin and hose, his cap fallen off, the lantern on its side and dark, the pole lying by
function heap(st, f) {
  const { P } = st, j = f.j, k = j - 6, s = [1, 0.92, 0.88, 0.88][k];
  st.part((L) => {
    const b = P([-25, -1]); L.blit(mk('boot0', BOOT, SP(BLK)), R(b[0]) - 6, R(b[1]) - 3, { flip: true }); st.limb(L, [-22, -3], [-12, -5], 3, 3.4, HOSE, { belly: 0.1, bevel: 2, base: 0.54, contrast: 0.56 });
    const m = sculpt(L, [[-15, -1], [-14, -7 * s], [-9, -11 * s], [-3, -9 * s], [1, -7 * s], [5, -9 * s], [9, -10 * s], [13, -7 * s], [14, -1]].map(P), JERK, { bevel: 3, base: 0.54, contrast: 0.6 });
    inlay(L, m, (M) => { M.poly([[-14, -3], [-6, -4], [-5, -1], [-15, -1]].map(P), SHIRT[3]); M.poly([[-1, -9 * s], [1, -7 * s], [2, -1], [0, -1]].map(P), BLK[2]); });
    st.limb(L, [8, -8 * s], [17, -3], 3.2, 2.6, SHIRT, { belly: 0.1, bevel: 2, base: 0.6, contrast: 0.5 }); st.stamp(L, mk('fist0', FIST, SP(SKIN)), [2, 2], [19, -2.5]);
  }, { sep: JERK[0] });
  st.part((L) => { const g = head('down', 0), q = P([13, -1]); L.blit(g, R(q[0]) - g.pivot[0] + 2, R(q[1]) - g.h + 2); }, { sep: BLK[0] });
  st.part((L) => { const q = P([27, -1]), x = R(q[0]), y = R(q[1]); L.rect(x, y - 6, 9, 6, BRASS[2]); L.rect(x + 1, y - 5, 7, 4, CAP[1]); L.rect(x, y - 6, 9, 1, BRASS[4]); L.rect(x + 4, y - 6, 1, 6, BRASS[3]); L.rect(x - 2, y - 4, 2, 2, BRASS[3]); if (k < 1) L.rect(x + 2, y - 4, 2, 2, FIRE[2]); });   // the lantern, out
  st.under((L) => pole(L, joint(P([-40, -2]), 90, 3), 1));
  return st.done({ body: [-12, -12, 24, 12], keep: (c) => GLOW.has(c), anch: { keys: [-2, -6], rag: [-10, -5], strap: [16, -5] } });
}
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 8, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      poke: C('poke', 10, [3, 4, 8, 8, 3, 3, 4, 5, 5, 4], { live: [5, 6] }),
      snatch: C('snatch', 12, [3, 4, 5, 9, 9, 3, 3, 4, 7, 7, 5, 4], { live: [6, 7] }),
      dazzle: C('dazzle', 9, [3, 4, 4, 5, 5, 5, 9, 9, 5]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: {},
  };
}

// The Fire Adept (the magi of Phobos), remade from scratch. A street pyromancer of the Cinder Quarter: a guild adept
// gone feral, soot to the eyes, in a scorched leather coat with brass buckles and one sleeve burned away; the bare arm
// is wound in pitch-soaked bandages that he keeps alight like a torch and holds out before him; brass goggles pushed up
// on a shaved, singed head; a bandolier of pitch pots across his chest; patched breeches, heavy boots.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// coat's two tails, his scarf and the bandage's loose end are cloth the game hangs on him (src/foes/redo/emberadept.js):
// this painter gives their hoists (anch) and the wicks of the burning arm (fl).
import { clip, joint, sculpt, smear, inlay, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, hash, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, FOES_BEASTS: Z, ENV } = PAL;
const AP = G.apron, COAT = [AP[0], AP[0], AP[1], AP[2], AP[3]], BOOTR = G.hide, BLK = G.black, SKIN = D.skin, BRASS = G.brass, HEMP = D.hemp, ASH = G.ash, FIRE = ENV.flame, COAL = Z.ember, GLASS = ENV.glass, WAX = ENV.blood, SCARF = G.mustard;
const COAT_F = dim(COAT, 2), SKIN_F = dim(SKIN, 1), BLK_F = dim(BLK, 1);
const SMEAR = [FIRE[1], FIRE[2], FIRE[3], FIRE[4]];
const K = { w: 8, h: 54, n: 7 };
const GLOW = new Set([FIRE[1], FIRE[2], FIRE[3], FIRE[4], FIRE[5], COAL[3], COAL[4], COAL[5], BRASS[6]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head: s S the shaved scalp and the face, x soot, g G the goggles' rims pushed up on his brow, l L their glass,
// k the brow, e E the eye, n the nose's edge, o the mouth
const HEAD = [
  '......tT',
  '.....ttxxSSs',
  '...xxxxxSSSSS',
  '..xxxxgGGgSgGGg',
  '..xxxsglLgggLlg',
  '..xxsSSSSSSSSS',
  '..xssSSkkkkSS',
  '..xsSSSSeESSn',
  '...sSSSSSSSSn',
  '...sbbSSSooSf',
  '...bbbbSSSSf',
  '....bbbbbSS',
  '.....bbbb'];
const TILT = { level: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], down: [2, 2, 2, 1, 1, 1, 0, 0, 0, -1, -1, -2, -2], up: [-2, -2, -2, -1, -1, -1, 0, 0, 0, 0, 1, 1, 2] };
const cache = new Map();
function head(tilt, eye) {
  const id = tilt + eye; let g = cache.get(id); if (g) return g;
  const off = TILT[tilt], rows = HEAD.map((r, i) => ('.'.repeat(3 + off[i]) + r).padEnd(18, '.'));
  g = grid(rows.join('\n'), { s: SKIN[2], S: SKIN[3], x: ASH[0], t: ASH[1], T: COAL[3], b: BLK[1], f: COAL[4], g: BRASS[3], G: BRASS[5], l: GLASS[3], L: GLASS[5], k: BLK[0], e: BLK[1], E: eye > 1 ? FIRE[5] : eye ? FIRE[4] : SKIN[1], n: COAL[4], o: BLK[0] });
  g.pivot = [9 + off[11], 12]; g.nape = [5 + off[9], 9];
  cache.set(id, g); return g;
}
const mk = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const SP = (S) => ({ a: S[1], b: S[2], c: S[3], d: S[4], e: S[5] });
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
const OPEN = `
  ..cd.d.
  .bcdcdd
  .bcddd.
  abcddcd
  abccc..
  .abb...`;
// a pitch pot: black, a waxed stopper, a wick
const POT = `
  ..f..
  .rRr.
  kKKKk
  kKKHk
  kkKKk
  .kkk.`;
const pot = (lit) => mk('pot' + lit, POT, { f: lit ? FIRE[4] : HEMP[3], r: WAX[2], R: WAX[3], k: BLK[0], K: BLK[2], H: BLK[5] });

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
// a ball of fire about q (frame px), r its size: a ragged body, a white-hot heart, licks off it
function ball(L, q, r, seed) {
  const pts = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, k = 1 + (hash(i, seed, 1) - 0.5) * 0.5; pts.push([q[0] + Math.cos(a) * r * k, q[1] + Math.sin(a) * r * k]); }
  L.poly(pts, FIRE[1]); L.poly(pts.map(([x, y]) => [q[0] + (x - q[0]) * 0.72, q[1] + (y - q[1]) * 0.72]), FIRE[2]); L.poly(pts.map(([x, y]) => [q[0] + (x - q[0]) * 0.46, q[1] + (y - q[1]) * 0.46]), FIRE[3]);
  if (r > 3) L.rect(R(q[0]) - 1, R(q[1]) - 1, 2, 2, FIRE[5]);
  tongues(L, [[q[0] - r * 0.5, q[1] - r * 0.5, r * 1.1, r * 0.4, -1], [q[0] + r * 0.4, q[1] - r * 0.6, r * 0.9, r * 0.36, 1]]);
}

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-1, -31], lean: 9, head: 'level', nf: [5, 0], ff: [-7, 0], nh: [17, -36], fh: [5, -27], fhand: 'fist', eye: 1, burn: 2, flv: 0, ring: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 4, 2];
const T = {
  // the fireball: both hands drawn in to his belt, a ball of fire swelling between them, held; and thrust out
  cast: {
    hip: [[0, 0], [-1, 1], [-2, 2], [-3, 2], [-3, 2], [0, 1], [3, 1], [3, 1], [2, 0], [1, 0], [0, 0], [0, 0]],
    lean: [9, 3, -3, -6, -6, 9, 24, 24, 18, 12, 9, 9],
    nh: [[14, -34], [10, -32], [8, -30], [7, -30], [7, -30], [14, -34], [23, -37], [23, -36], [20, -36], [18, -36], [17, -36], [17, -36]],
    fh: [[8, -28], [10, -27], [11, -26], [11, -26], [11, -26], [14, -30], [20, -33], [19, -32], [12, -29], [7, -27], [5, -27], [5, -27]], fhand: ['open', 'open', 'open', 'open', 'open', 'open', 'open', 'open', 'fist', 'fist', 'fist', 'fist'],
    orb: [0, 1, 2, 3, 4, 4, 0, 0, 0, 0, 0, 0], eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1], burn: [2, 2, 3, 3, 3, 3, 2, 1, 1, 2, 2, 2],
    nf: [[5, 0], [5, 0], [5, 0], [5, 0], [5, 0], [7, 2], [10, 0], [10, 0], [9, 0], [7, 0], [6, 1], [5, 0]],
  },
  // the pitch pot: one off the bandolier, its wick held to the burning arm till it spits (held); then he stoops and
  // bowls it along the floor
  toss: {
    hip: [[0, 0], [0, 0], [0, 0], [-1, 0], [-1, 0], [-2, 2], [0, 6], [3, 8], [3, 8], [2, 5], [1, 2], [0, 0], [0, 0]],
    lean: [9, 6, 6, 3, 3, 9, 27, 39, 39, 30, 18, 12, 9],
    head: ['level', 'level', 'level', 'level', 'level', 'level', 'level', 'level', 'level', 'level', 'level', 'level', 'level'],
    fh: [[6, -30], [9, -36], [13, -41], [14, -42], [14, -42], [2, -30], [-8, -18], [16, -8], [20, -10], [14, -18], [8, -24], [5, -27], [5, -27]],
    nh: [[17, -37], [17, -39], [17, -40], [17, -40], [17, -40], [16, -36], [14, -30], [8, -26], [8, -26], [12, -30], [15, -34], [17, -36], [17, -36]],
    potIn: [0, 1, 1, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0], eye: [1, 1, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1],
    nf: [[5, 0], [5, 0], [5, 0], [5, 0], [5, 0], [6, 0], [9, 0], [11, 0], [11, 0], [10, 0], [8, 0], [6, 0], [5, 0]], ff: [[-7, 0], [-7, 0], [-7, 0], [-7, 0], [-7, 0], [-8, 0], [-10, 0], [-12, 0], [-12, 0], [-11, 0], [-9, 0], [-8, 0], [-7, 0]],
    low: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
  },
  // the ring: the burning arm flung back and whipped clean round him, fire standing in a ring where it passed; then
  // the arm gutters and he is bent over it, gasping
  ring: {
    hip: [[-1, 0], [-2, 1], [0, 2], [0, 2], [0, 2], [0, 2], [0, 3], [0, 5], [0, 5], [0, 2]],
    lean: [0, -9, 9, 3, -3, 6, 15, 27, 27, 15],
    head: ['level', 'up', 'level', 'level', 'level', 'level', 'down', 'down', 'down', 'level'],
    nh: [[4, -50], [-10, -50], [20, -30], [4, -18], [-16, -30], [14, -46], [14, -30], [11, -18], [11, -18], [15, -30]],
    fh: [[8, -30], [12, -34], [-8, -32], [-10, -36], [10, -38], [-6, -30], [2, -26], [4, -20], [4, -20], [5, -26]],
    ring: [0, 0, 1, 2, 3, 4, 5, 0, 0, 0], burn: [3, 3, 3, 3, 3, 3, 1, 0, 0, 1], eye: [2, 2, 2, 2, 2, 2, 1, 1, 1, 1], puff: [0, 0, 0, 0, 0, 0, 1, 2, 3, 0],
  },
  hurt: {
    hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [-6, -12, -3, 6], head: ['up', 'up', 'level', 'level'],
    nh: [[18, -42], [20, -46], [18, -40], [17, -37]], fh: [[-6, -30], [-9, -34], [-4, -30], [3, -28]], fhand: ['open', 'open', 'open', 'fist'], eye: [2, 2, 2, 1], spill: [1, 2, 0, 0],
    ff: [[-9, 0], [-11, 0], [-10, 0], [-8, 0]], nf: [[4, 2], [2, 0], [2, 0], [4, 0]],
  },
  // struck, the pots at his chest catch: one flash, and he is thrown back and down (the heap of the last keys is drawn
  // by heap())
  death: {
    hip: [[-3, 0], [-4, 1], [-7, 2], [-10, 8], [-12, 16], [-12, 22]],
    lean: [-9, -6, -24, -45, -66, -84], head: ['up', 'up', 'up', 'up', 'up', 'up'],
    nh: [[16, -44], [12, -40], [8, -52], [2, -44], [-4, -30], [-10, -14]], fh: [[-8, -34], [4, -36], [-12, -44], [-20, -34], [-24, -20], [-26, -8]], fhand: ['open', 'open', 'open', 'open', 'open', 'open'],
    nf: [[4, 0], [4, 0], [6, 4], [8, 6], [8, 2], [8, 0]], ff: [[-8, 0], [-8, 0], [-4, 0], [-2, 3], [0, 2], [1, 0]],
    eye: [2, 2, 2, 1, 1, 0], blast: [0, 1, 3, 2, 1, 0], burn: [2, 3, 3, 2, 2, 1], low: [0, 0, 0, 1, 1, 1],
  },
  jump: { hip: [[0, 6], [0, -2], [0, 0]], lean: [21, 3, 0], head: ['level', 'up', 'down'], nf: [[6, 0], [4, 6], [7, 2]], ff: [[-8, 0], [-7, 3], [-5, 6]], nh: [[18, -32], [14, -46], [10, -50]], fh: [[6, -24], [0, -30], [-6, -40]] },
  land: { hip: [[0, 7], [0, 3]], lean: [24, 15], head: ['down', 'level'], nf: [[7, 0], [6, 0]], ff: [[-9, 0], [-8, 0]], nh: [[18, -28], [17, -33]], fh: [[7, -22], [6, -25]] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  p.flv = j;
  if (name === 'idle') {
    p.hip = [-1, -31 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.lean = [9, 9, 9, 12, 12, 12, 9, 9][j]; p.nh = [17 + [0, 0, 0, 1, 1, 0, 0, 0][j], -36 + [0, 0, 1, 1, 1, 0, 0, 0][j]];
    p.eye = [1, 1, 2, 2, 1, 1, 1, 0][j]; p.burn = [2, 2, 2, 3, 2, 2, 2, 2][j]; p.fh = [5, -27 + [0, 0, 1, 1, 1, 0, 0, 0][j]];
  } else if (name === 'walk') {
    const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 3 * STEP[q1], LIFT[q1]]; p.ff = [-2 + 3 * STEP[q2], LIFT[q2]];
    p.hip = [0, -31 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 15; p.nh = [18, -36 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.fh = [4 + [3, 2, 0, -2, -3, -2, 0, 2][j], -27]; p.wind = -2;
  }
  return p;
}

// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(19, 0.5), shN = wT(18.5, -1.5), shF = wT(18, 2.5);
  const G0 = head(p.head, p.eye), hq = add(add(neck, dir(180 - p.lean), 2), [1, 0]), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1];
  const elN = ikp(shN, p.nh, 9.5, 9.5, 1).mid, wicks = [];
  const anch = { tailN: wT(-7, -6), tailF: wT(-6, -3.5), scarf: W([hx + G0.nape[0], hy + G0.nape[1] + 2]), wrap: elN };
  const leg = (L, hj, q, far) => {
    const B = far ? BLK_F : BLK, an = [q[0] - 0.5, -3.5 - q[1]], kn = ikp(hj, an, 13.5, 13.5, -1).mid;
    st.limb(L, hj, kn, 3.6, 3, B, { belly: 0.14, bevel: 2.2, base: far ? 0.42 : 0.52, contrast: 0.6 });
    st.limb(L, kn, an, 3, 2.6, far ? dim(BOOTR, 2) : BOOTR, { belly: 0.16, bevel: 2, base: far ? 0.4 : 0.5, contrast: 0.6 });   // the boot to the knee
    const c = P(kn); L.rect(R(c[0]) - 3, R(c[1]) + 1, 6, 1, far ? BRASS[2] : BRASS[4]);
    st.stamp(L, mk('boot' + far, BOOT, SP(far ? dim(BOOTR, 2) : BOOTR)), [2, 3], [q[0], -q[1] - 0.01]);
  };
  // ---- behind him: the far arm in its sleeve (and the pot it has taken)
  st.part((L) => {
    const el = ikp(shF, p.fh, 9.5, 9.5, 1).mid, d = sub(p.fh, el), l = hypot(d[0], d[1]) || 1, wr = add(p.fh, d, -2 / l);
    st.limb(L, shF, el, 3.6, 3.2, COAT_F, { belly: 0.1, bevel: 2.3, base: 0.5, contrast: 0.56 }); st.limb(L, el, wr, 3.1, 2.7, COAT_F, { belly: 0.1, bevel: 2, base: 0.5, contrast: 0.56 });
    if (p.potIn) { const q = P(add(p.fh, [1, -4])); L.blit(pot(p.potIn > 1 ? 1 : 0), R(q[0]) - 2, R(q[1]) - 3); if (p.potIn > 1) sparks(L, [q[0], q[1] - 5], 3, j, 5); }
    st.stamp(L, p.fhand === 'open' ? mk('openF', OPEN, SP(SKIN_F)) : mk('fistF', FIST, SP(SKIN_F)), p.fhand === 'open' ? [2, 3] : [2, 2], p.fh);
  });
  // ---- legs
  st.part((L) => { leg(L, wT(-1, 2), p.ff, 1); leg(L, wT(-1, -1.5), p.nf, 0); }, { sep: BLK[0] });
  // ---- the coat: body and short skirt, scorched at its edges; buckles; the bandolier and its pots
  st.part((L) => {
    const m = sculpt(L, JT.pts([[-10, -7.4], [0, -6.2], [7, -6], [13, -7], [18, -6.4], [20.5, -2.5], [20.5, 3], [17, 6], [9, 5.4], [1, 5.6], [-7, 5], [-10, -1]]), COAT, { bevel: 4, base: 0.56, contrast: 0.6 });
    inlay(L, m, (M) => {
      for (const [s, t] of [[-9, -6], [-8, -2], [-9, 2], [-6, 4]]) { const q = JT.at(s, t); M.rect(R(q[0]), R(q[1]), 3, 2, ASH[1]); M.px(R(q[0]) + 1, R(q[1]) - 1, ASH[2]); }   // the scorched hem
      M.poly(JT.pts([[0, -7], [2, -7], [2, 7], [0, 7]]), (x2, y2) => BLK[JT.st(x2, y2)[0] > 1 ? 3 : 1]); const bq = JT.at(1, 3.4); M.rect(R(bq[0]), R(bq[1]) - 1, 3, 3, BRASS[4]); M.px(R(bq[0]), R(bq[1]) - 1, BRASS[6]);
      M.poly(JT.pts([[-9, 3.4], [-7, 5.4], [1, 5.8], [1, 4.2]]), COAL[2]); M.poly(JT.pts([[-8.4, 4.4], [-7, 5.4], [0, 5.8], [0, 5]]), COAL[3]);   // the ember lining where the coat falls open
      M.poly(JT.pts([[2, 5.2], [18, 5.6], [18, 6.6], [2, 6.4]]), COAL[3]); M.poly(JT.pts([[8, 5.8], [16, 6], [16, 6.8], [8, 6.6]]), COAL[4]);   // his own fire on his chest
      M.poly(JT.pts([[19, -4], [20, -1.5], [4, 6.4], [2.6, 4.4]]), BLK[1]);   // the bandolier's strap
      for (const s of [7, 13]) { const q = JT.at(s, 4.6); M.rect(R(q[0]), R(q[1]), 2, 2, BRASS[4]); }
    });
    for (const [s, t] of [[15.5, -1], [11, 1.2], [6.6, 3.6]]) { const q = JT.at(s, t); L.blit(pot(0), R(q[0]) - 2, R(q[1]) - 3); }
    sculpt(L, JT.pts([[16, -8.4], [21.6, -8], [23, -2], [22, 5], [18, 7.4], [15.6, 6], [17.4, 0], [16.6, -4]]), SCARF, { bevel: 2, base: 0.66, contrast: 0.56 });   // the scarf wound at his throat
  }, { sep: COAT[0] });
  // ---- the head
  st.part((L) => { L.blit(G0, hx, hy); }, { sep: BLK[0] });
  // ---- the burning arm: bare to the shoulder, bandaged from the elbow, alight
  st.part((L) => {
    const d = sub(p.nh, elN), l = hypot(d[0], d[1]) || 1, wr = add(p.nh, d, -2 / l);
    L.poly(joint(P(shN), angOf(P(shN), P(elN)), 3).pts([[-2, -4.2], [3, -4.6], [4.4, -1], [3, 4.4], [-2, 4]]), COAT[1]);   // the charred stump of the sleeve
    st.limb(L, add(shN, sub(elN, shN), 0.3), elN, 3, 2.8, SKIN, { belly: 0.16, bevel: 2, base: 0.56, contrast: 0.56 });
    if (p.burn) { const a0 = P(add(shN, sub(elN, shN), 0.35)), a1 = P(elN); L.line(R(a0[0]), R(a0[1]) - 3, R(a1[0]), R(a1[1]) - 3, COAL[4]); L.line(R(a0[0]) + 1, R(a0[1]) - 4, R(a1[0]) - 1, R(a1[1]) - 4, COAL[3]); }   // firelight along the arm
    const fa = st.limb(L, elN, wr, 3, 2.6, HEMP, { belly: 0.1, bevel: 1.8, base: p.burn ? 0.62 : 0.4, contrast: 0.5 });
    for (let s = 1.5; s < fa.n; s += 2.6) { const a = fa.J.at(s, -2.8), b = fa.J.at(s + 1.4, 2.8); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), HEMP[1]); }   // the turns of the bandage
    if (p.burn) for (const s of [fa.n * 0.3, fa.n * 0.7]) { const q = fa.J.at(s, 0.6); L.rect(R(q[0]), R(q[1]), 2, 1, COAL[p.burn > 1 ? 5 : 3]); }
    st.stamp(L, mk('fistN', FIST, SP(p.burn ? SKIN : dim(SKIN, 1))), [2, 2], p.nh);
    if (p.burn) {
      const a = P(add(p.nh, [0, -2])), b = P([(elN[0] + p.nh[0]) / 2, (elN[1] + p.nh[1]) / 2 - 2]), w = (p.wind || 0) + [0, 1, 0, -1, 1, 0, -1, 0][j & 7], hh = [0, 6, 10, 15][p.burn];
      tongues(L, [[b[0], b[1], hh * 0.7 + (j & 1), 2.6, w], [a[0], a[1], hh + ((j + 1) & 1) * 2, [0, 2.6, 3.4, 4.4][p.burn], w]]);
      wicks.push(add(p.nh, [0, -3]), [(elN[0] + p.nh[0]) / 2, (elN[1] + p.nh[1]) / 2 - 3]);
    } else if (p.puff) smoke(L, P(add(p.nh, [0, -4])), 1 + p.puff, j);
  }, { sep: BLK[0] });

  // ---- the moves' own
  let tip = add(p.nh, [4, -2]);
  if (p.orb) st.part((L) => { const q = P([(p.nh[0] + p.fh[0]) / 2 + 2, (p.nh[1] + p.fh[1]) / 2 - 1]); ball(L, q, [0, 3, 5, 6.5, 8][p.orb], j); });
  if (name === 'cast') { if (j === 6) st.under((L) => smear(L, [[9, -29], [14, -31], [19, -34], [25, -36]].map(P), 9, SMEAR, { side: -1 })); tip = [p.nh[0] + 5, p.nh[1] + 1]; }
  if (name === 'toss') { if (j === 7) st.under((L) => smear(L, [[-8, -18], [0, -9], [9, -6], [17, -8]].map(P), 6, [ASH[2], ASH[3], ASH[4], ASH[5]], { side: 1 })); tip = [p.fh[0] + 6, -4]; }
  if (p.ring) st.part((L) => {
    // the ring of fire: a wheel of it about him where the arm went, front and back, then standing on the floor
    const c = P([p.hip[0] + 1, 0]), s = p.ring, k = [0, 0.5, 0.8, 1, 1, 0.6][s], list = [];
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + s * 0.5, x = c[0] + Math.cos(a) * 24, y = c[1] + Math.sin(a) * 3, front = Math.sin(a) > -0.2; if (s < 5 || i % 2 === 0) list.push([x, y, (front ? 20 : 13) * k + ((i * 5 + s * 3) % 6), front ? 5 : 3.6, Math.cos(a) > 0 ? 2 : -2]); }
    tongues(L, list);
    if (s < 5) { const hb = P(add(p.nh, [0, -2])); smear(L, [[hb[0] - 16 * Math.sign(p.nh[0] - p.hip[0] || 1), hb[1] + 10], [hb[0] - 8 * Math.sign(p.nh[0] - p.hip[0] || 1), hb[1] + 2], hb], 9, SMEAR, { side: 1 }); }
  });
  if (p.ring >= 2 && p.ring <= 4) wicks.push([p.hip[0] + 22, -4], [p.hip[0] - 20, -4]);
  if (p.spill) st.part((L) => sparks(L, P(add(p.nh, [0, -6])), 3 + p.spill * 2, j, 7 + p.spill * 4));
  if (p.blast) st.part((L) => { const q = P(wT(11, 4)), b = p.blast; ball(L, q, [0, 4, 11, 7][b], j + 2); sparks(L, q, 4 + b * 3, j, 10 + b * 7); if (b > 1) tongues(L, [[q[0] - 8, q[1] + 6, 18, 5, -3], [q[0] + 6, q[1] + 4, 22, 5, 2]]); });
  st.aim(tip);
  return st.done({ body: [p.hip[0] - 7, p.low ? -44 : -54, 16, p.low ? 44 : 54], keep: (c) => GLOW.has(c), fl: wicks, anch });
}
// the end of him: a charred heap of coat, his goggles on it, a pot rolled clear, the bandaged arm still burning a while
function heap(st, f) {
  const { P } = st, j = f.j, k = j - 6, h = [9, 8, 7, 7][k], wicks = [];
  st.part((L) => {
    const m = sculpt(L, [[-22, -1], [-20, -h * 0.5], [-13, -h], [-3, -h * 0.9], [5, -h * 0.55], [10, -3], [12, -1]].map(P), k < 1 ? COAT : dim(COAT, 1), { bevel: 3, base: 0.46, contrast: 0.62 });
    inlay(L, m, (M) => { for (let x = -22; x < 12; x += 3) { const q = P([x, 0]), t = hash(x, 3, 1) < 0.5 ? 3 : 2; M.rect(R(q[0]), R(q[1]) - t, 3, t, hash(x, 5, 2) < 0.3 ? ASH[3] : ASH[1]); } M.poly([[-14, -h + 1], [-2, -h * 0.5], [-3, -h * 0.3], [-15, -h * 0.7]].map(P), BLK[1]); });
    const b = P([10, -1]); L.blit(mk('boot0', BOOT, SP(BOOTR)), R(b[0]) + 1, R(b[1]) - 3);
  }, { sep: COAT[0] });
  // the goggles, the one thing of him unburnt
  st.part((L) => { const q = P([-9, -h - 1]), x = R(q[0]), y = R(q[1]); L.rect(x, y, 4, 3, BRASS[3]); L.rect(x + 5, y, 4, 3, BRASS[3]); L.rect(x, y, 9, 1, BRASS[5]); L.rect(x + 1, y + 1, 2, 1, GLASS[k < 2 ? 4 : 2]); L.rect(x + 6, y + 1, 2, 1, GLASS[1]); L.px(x + 4, y + 1, BRASS[2]); });
  st.part((L) => { const q = P([19, -1]); L.blit(pot(0), R(q[0]) - 2, R(q[1]) - 5); });
  // the arm, out behind
  st.part((L) => {
    const a = [-20, -3], b = [-31, -2 - (k < 2 ? 1 : 0)]; st.limb(L, a, b, 2.8, 2.4, HEMP, { belly: 0.1, bevel: 1.6, base: k < 2 ? 0.6 : 0.4, contrast: 0.5 }); st.stamp(L, mk('fistH', FIST, SP(dim(SKIN, 1))), [2, 2], [-33, -2.5]);
    const q = P([-27, -4]);
    if (k < 2) { tongues(L, [[q[0], q[1], k ? 6 : 10, k ? 2.6 : 3.4, 1], [q[0] - 5, q[1], k ? 4 : 7, 2.6, -1]]); wicks.push([-27, -6]); } else smoke(L, [q[0], q[1] - 2], k === 2 ? 3 : 2, j);
  });
  return st.done({ body: [-12, -12, 24, 12], keep: (c) => GLOW.has(c), fl: wicks, anch: { tailN: [-16, -4], tailF: [-10, -5], scarf: [-4, -6], wrap: [-24, -4] } });
}

// ---------------------------------------------------------------- his missiles
// the fireball (it flies to the right: a ragged head, a tail streaming back); the pot rolling; the wall of flame
function balls() { return [0, 1, 2, 3].map((i) => { const im = new Img(30, 18); im.poly([[2 + i, 9 + (i & 1)], [10, 5], [18, 4], [18, 14], [9, 12 + (i & 1)]], FIRE[1]); im.poly([[8, 9], [14, 6], [19, 6], [19, 12], [13, 11]], FIRE[2]); ball(im, [20, 9], 6, i + 1); im.outline(FIRE[0]); return { img: im, ox: 20, oy: 9 }; }); }
function pots() { return [0, 1, 2, 3].map((i) => { const im = new Img(12, 14), g = pot(1); im.blit(g, 3, 5); const fx = [5, 9, 5, 2][i], fy = [4, 8, 12, 8][i]; if (i) { im.rect(4, 5, 4, 2, 0); im.rect(4, 5, 4, 1, BLK[2]); im.rect(fx, fy, 2, 2, WAX[3]); } im.rect(fx, fy - 2, 2, 2, FIRE[4]); im.px(fx, fy - 3, FIRE[3]); im.outline(BLK[0]); return { img: im, ox: 6, oy: 11 }; }); }
function walls() { return [0, 1, 2, 3].map((i) => { const im = new Img(44, 76), by = 74, w = (n) => [0, 3, -2, 2, -3][(n + i) % 5]; tongues(im, [[6, by, 26 + w(1) * 2, 5, w(2)], [13, by, 48 + w(2) * 2, 6.5, w(3)], [21, by, 68 + w(3), 7, w(4)], [30, by, 52 + w(4) * 2, 6.5, w(0)], [38, by, 30 + w(0) * 2, 5, w(1)], [22, by, 30, 9, w(2)]]); im.outline(FIRE[0]); return { img: im, ox: 22, oy: by }; }); }
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 7, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      cast: C('cast', 12, [3, 3, 4, 9, 9, 3, 3, 3, 4, 4, 4, 4], { ev: { 6: 'ball' } }),
      toss: C('toss', 13, [3, 3, 4, 9, 9, 3, 3, 3, 4, 4, 4, 4, 4], { ev: { 7: 'pot' } }),
      ring: C('ring', 10, [3, 4, 4, 5, 5, 5, 6, 10, 10, 6]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 4, 4, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: { ball: balls(), pot: pots(), wall: walls() },
  };
}

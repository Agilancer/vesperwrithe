// The Ward-weaver (the magi of Phobos), remade from scratch. A guild warder of the Rise: a severe woman in a quilted
// white surcoat edged with gold over travelling leathers, a tall white warder's cap banded with gold, a brass lens
// strapped over one eye that catches the light, her fingers wound with bright thread; and a tall staff from whose crook
// hangs her loom: a silver hoop strung with threads of light, beads below it.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// surcoat's two tails, her sash and the loose threads off her fingers and the hoop are cloth the game hangs on her
// (src/foes/redo/wardweaver.js): this painter gives their hoists.
import { clip, joint, sculpt, drape, smear, inlay, haft, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, hash, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const SUR = G.linen, GOLD = ENV.gold, HIDE = G.hide, SKIN = D.skin, SILVER = G.steel, LIGHT = G.holy, WOOD = ENV.wood, BLK = G.black, SASH = G.wine, BRASS = G.brass;
const SUR_F = dim(SUR, 1), HIDE_F = dim(HIDE, 2);
const SMEAR = [LIGHT[1], LIGHT[2], LIGHT[3], LIGHT[4]];
const K = { w: 8, h: 54, n: 7 };
const GLOW = new Set([LIGHT[2], LIGHT[3], LIGHT[4], SILVER[6], GOLD[5]]);

// ---------------------------------------------------------------- hand-pixelled parts
// the head: c C the tall white cap, g G its gold band, h her hair drawn back in a knot, s S the face, l L the lens over
// her eye in its brass rim b, k the brow and the strap, n the nose, o the mouth
const HEAD = [
  '......cCCCCc',
  '....ccCCcCCCCc',
  '...cCCCcCCCcCCc',
  '...cCcCCCCcCCCc',
  '...gGGGGGGGGGGg',
  '..ccssSSSSSS',
  '.cCc.kkkkbbbbS',
  'cCc..ssSblLbSn',
  'cc...ssSbbbbSn',
  '.c...ssSSSSSS',
  '......sSSooS',
  '.......sSSS'];
const TILT = { level: 0, down: 1, up: -1 };
const cache = new Map();
function head(tilt, eye) {
  const id = tilt + eye; let g = cache.get(id); if (g) return g;
  const n = HEAD.length, t = TILT[tilt], off = (i) => R(((n - 1) / 2 - i) * 0.26 * t);
  g = grid(HEAD.map((r, i) => ('.'.repeat(4 + off(i)) + r).padEnd(22, '.')).join('\n'), { c: SUR[2], C: SUR[4], g: GOLD[2], G: GOLD[4], h: BLK[1], s: SKIN[2], S: SKIN[4], k: BLK[0], b: BRASS[4], l: eye ? LIGHT[3] : BLK[2], L: eye > 1 ? LIGHT[4] : eye ? SILVER[6] : BLK[3], n: SKIN[5], o: SASH[2] });
  g.pivot = [4 + 8 + off(n - 1), n - 1]; g.knot = [4 + 1 + off(8), 8];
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
  tttdc
  abtcb
  .abb.`;
const OPEN = `
  ..cd.d.
  .bcdcdd
  .ttddd.
  abttdcd
  abccc..
  .abb...`;
const CAP = `
  ...cCCCCc...
  .ccCCcCCCCc.
  cCCCcCCCcCCc
  cCcCCCCcCCCc
  gGGGGGGGGGGg`;

// ---------------------------------------------------------------- light, as strung thread
// a thread of light from a to b (frame px): a gold line with bright knots along it
const thread = (L, a, b, hot) => { L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), LIGHT[hot ? 3 : 2]); const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; L.px(R(m[0]), R(m[1]), LIGHT[4]); if (hot) { L.px(R(a[0]), R(a[1]), LIGHT[4]); L.px(R(b[0]), R(b[1]), LIGHT[4]); } };
// the loom: a silver hoop about c (frame px), r wide, strung; lit: how bright its web is (0 dark .. 3 blazing)
function hoop(L, c, r, lit, turn = 0) {
  const n = 22, pt = (i, k = 1) => [c[0] + Math.cos((i / n) * Math.PI * 2) * r * k, c[1] + Math.sin((i / n) * Math.PI * 2) * r * k];
  if (lit) for (const [a, b] of [[1, 9], [4, 15], [7, 18], [12, 20], [2, 13], [10, 21]]) thread(L, pt(a + turn, 0.94), pt(b + turn, 0.94), lit > 1);
  for (let i = 0; i < n; i++) { const a = pt(i), b = pt(i + 1); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), SILVER[a[0] + a[1] < c[0] + c[1] ? 6 : 3]); }
  if (lit > 2) { L.rect(R(c[0]) - 1, R(c[1]) - 1, 3, 3, LIGHT[4]); for (const [dx, dy] of [[-r - 3, 0], [r + 3, 0], [0, -r - 3], [0, r + 3]]) L.rect(R(c[0] + dx), R(c[1] + dy), 2, 2, LIGHT[3]); } else if (lit) L.rect(R(c[0]), R(c[1]), 2, 2, LIGHT[lit > 1 ? 4 : 3]);
  for (const [dx, l] of [[-r * 0.6, 5], [0, 8], [r * 0.6, 4]]) { const x = R(c[0] + dx), y = R(c[1] + r); L.line(x, y, x, y + l, SILVER[3]); L.rect(x - 1, y + l, 2, 2, GOLD[4]); L.px(x - 1, y + l, GOLD[5]); }   // the beads hung from it
}
// a lattice of light standing before her (frame px: its foot's middle, its width and height); k: how far woven
function lattice(L, q, w, h, k, hot) {
  // a web: spokes of unequal length from a bright middle, three turns of thread sagging between them, a knot at every
  // crossing; it stands on the floor and its outer edge is uneven
  const c = [q[0], q[1] - h * 0.52], n = 11, sp = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + 0.3, r = (0.78 + hash(i, 7, 1) * 0.36) * k, e = [c[0] + Math.cos(a) * w * 0.86 * r, Math.min(q[1], c[1] + Math.sin(a) * h * 0.56 * r)]; sp.push(e); thread(L, c, e, hot); }
  for (const u of [0.36, 0.66, 0.94]) for (let i = 0; i < n; i++) { const a = sp[i], b = sp[(i + 1) % n], p0 = [c[0] + (a[0] - c[0]) * u, c[1] + (a[1] - c[1]) * u], p1 = [c[0] + (b[0] - c[0]) * u, c[1] + (b[1] - c[1]) * u], m = [(p0[0] + p1[0]) / 2 + (c[0] - (p0[0] + p1[0]) / 2) * 0.16, (p0[1] + p1[1]) / 2 + (c[1] - (p0[1] + p1[1]) / 2) * 0.16];
    L.line(R(p0[0]), R(p0[1]), R(m[0]), R(m[1]), LIGHT[u < 0.5 ? 3 : 2]); L.line(R(m[0]), R(m[1]), R(p1[0]), R(p1[1]), LIGHT[u < 0.5 ? 3 : 2]); L.rect(R(p0[0]), R(p0[1]), 2, 2, LIGHT[hot || u < 0.5 ? 4 : 3]); }
  L.rect(R(c[0]) - 2, R(c[1]) - 2, 5, 5, LIGHT[3]); L.rect(R(c[0]) - 1, R(c[1]) - 1, 3, 3, LIGHT[4]); L.rect(R(c[0]) - 4, R(c[1]), 9, 1, LIGHT[4]); L.rect(R(c[0]), R(c[1]) - 4, 1, 9, LIGHT[4]);
}
const motes = (L, q, n, seed, r) => { for (let i = 0; i < n; i++) { const a = hash(i, seed, 1) * Math.PI * 2, d = r * (0.4 + hash(i, seed, 2) * 0.6), x = R(q[0] + Math.cos(a) * d), y = R(q[1] + Math.sin(a) * d); L.rect(x - 1, y, 3, 1, LIGHT[3]); L.rect(x, y - 1, 1, 3, LIGHT[3]); L.px(x, y, LIGHT[4]); } };

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-1, -32], lean: 3, head: 'level', nf: [5, 0], ff: [-6, 0], nh: [16, -37], ang: 171, grip: 30, fh: [7, -30], fhand: 'open', fhS: null, eye: 1, lit: 1, flv: 0, lat: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 4, 2];
const T = {
  // the rune: a thread plucked out of the hoop, drawn back taut to her ear like a bowstring, held; let go
  cast: {
    hip: [[0, 0], [0, 0], [-1, 0], [-2, 0], [-2, 0], [0, 0], [2, 1], [2, 1], [1, 0], [0, 0], [0, 0], [0, 0]],
    lean: [3, 3, 0, -6, -6, 0, 12, 12, 9, 6, 3, 3],
    fh: [[12, -42], [20, -54], [14, -50], [2, -46], [1, -46], [8, -46], [22, -48], [20, -42], [14, -36], [9, -32], [7, -30], [7, -30]], fhand: ['open', 'fist', 'fist', 'fist', 'fist', 'open', 'open', 'open', 'open', 'open', 'open', 'open'],
    pluck: [0, 1, 2, 3, 3, 0, 0, 0, 0, 0, 0, 0], lit: [1, 2, 2, 3, 3, 2, 1, 1, 1, 1, 1, 1], eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1],
  },
  // the snare: both hands thrown wide, a web of threads drawn out between them over her head, held; cast down at him
  castSnare: {
    hip: [[0, 0], [0, -1], [0, -2], [-1, -2], [-1, -2], [1, 0], [3, 2], [3, 2], [2, 1], [1, 0], [0, 0], [0, 0], [0, 0]],
    lean: [3, 0, -3, -6, -6, 6, 21, 21, 15, 9, 6, 3, 3],
    head: ['level', 'up', 'up', 'up', 'up', 'level', 'level', 'level', 'level', 'level', 'level', 'level', 'level'],
    nh: [[14, -44], [10, -56], [6, -62], [5, -63], [5, -64], [12, -54], [20, -40], [20, -38], [18, -37], [16, -37], [16, -37], [16, -37], [16, -37]],
    ang: [177, 189, 198, 201, 201, 180, 150, 150, 162, 171, 171, 171, 171],
    fh: [[4, -40], [-6, -52], [-12, -58], [-14, -59], [-14, -60], [0, -58], [18, -44], [18, -40], [12, -34], [8, -31], [7, -30], [7, -30], [7, -30]],
    web: [0, 1, 2, 3, 3, 3, 0, 0, 0, 0, 0, 0, 0], lit: [1, 2, 3, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1], eye: [1, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1],
  },
  // the ward on her fellows: the staff lifted high in both hands, the hoop blazing, held; struck down, and a ring of
  // runes stands about every one of them
  ward: {
    hip: [[0, 0], [0, -1], [0, -2], [0, -2], [0, -2], [0, 2], [0, 3], [0, 2], [0, 1], [0, 0]],
    lean: [3, 0, -3, -3, -3, 9, 12, 9, 6, 3], head: ['level', 'up', 'up', 'up', 'up', 'level', 'down', 'level', 'level', 'level'],
    nh: [[15, -44], [12, -54], [10, -60], [10, -61], [10, -62], [15, -42], [16, -36], [16, -36], [16, -37], [16, -37]],
    ang: [174, 177, 180, 180, 180, 171, 171, 171, 171, 171], fhS: [null, 18, 18, 18, 18, 18, 18, null, null, null],
    lit: [1, 2, 3, 3, 3, 3, 2, 2, 1, 1], eye: [1, 2, 2, 2, 2, 2, 2, 1, 1, 1], flare: [0, 0, 1, 2, 2, 3, 3, 1, 0, 0],
  },
  // the lattice: her own loom swung down before her and woven out into a wall of thread (keys 2 to 5 are the lattice
  // standing); it frays, and she is left catching her breath
  lattice: {
    hip: [[0, 0], [1, 2], [1, 3], [1, 3], [1, 3], [1, 3], [0, 2], [-1, 3], [-1, 3], [0, 1]],
    lean: [0, 12, 15, 15, 15, 15, 9, 18, 18, 9], head: ['level', 'level', 'level', 'level', 'level', 'level', 'level', 'down', 'down', 'level'],
    nh: [[14, -46], [20, -40], [21, -38], [21, -38], [21, -39], [21, -38], [19, -38], [15, -34], [15, -34], [16, -36]],
    ang: [174, 144, 138, 138, 138, 138, 150, 168, 168, 171],
    fh: [[10, -38], [16, -32], [18, -30], [18, -31], [18, -30], [18, -31], [12, -30], [6, -26], [6, -26], [7, -29]],
    lat: [0, 1, 2, 3, 3, 3, 4, 0, 0, 0], lit: [2, 3, 3, 3, 3, 3, 1, 0, 0, 1], eye: [2, 2, 2, 2, 2, 2, 1, 1, 1, 1],
  },
  hurt: {
    hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [-9, -15, -6, 0], head: ['up', 'up', 'level', 'level'],
    nh: [[17, -42], [19, -45], [17, -40], [16, -38]], ang: [162, 153, 162, 168], fh: [[-6, -34], [-9, -38], [-4, -34], [5, -31]], eye: [2, 2, 2, 1], lit: [0, 0, 1, 1],
    ff: [[-8, 0], [-10, 0], [-9, 0], [-7, 0]], nf: [[4, 2], [2, 0], [2, 0], [4, 0]],
  },
  // struck, the threads on her fingers part; the staff goes from her hand and she folds down beside it (the heap of
  // the last keys is drawn by heap())
  death: {
    hip: [[-3, 0], [-3, 2], [-2, 7], [-2, 13], [-1, 18], [-2, 23]],
    lean: [-12, -3, 12, 27, 54, 80], head: ['up', 'up', 'down', 'down', 'down', 'down'],
    nh: [[17, -44], [14, -38], [10, -30], [10, -18], [14, -8], [18, -3]], fh: [[-8, -36], [-4, -34], [2, -28], [6, -16], [12, -6], [16, -2]],
    loose: [null, [[13, -1], 165], [[13, -1], 150], [[14, -1], 129], [[15, -2], 105], [[16, -2], 93]],
    nf: [[4, 0], [5, 0], [7, 0], [3, 0], [-5, 0], [-10, 0]], ff: [[-8, 0], [-8, 0], [-9, 0], [-12, 0], [-15, 0], [-18, 0]],
    eye: [2, 1, 1, 0, 0, 0], lit: [2, 1, 1, 0, 0, 0], snap: [1, 2, 1, 0, 0, 0], low: [0, 0, 0, 1, 1, 1],
  },
  jump: { hip: [[0, 6], [0, -2], [0, 0]], lean: [18, 0, -3], head: ['level', 'up', 'down'], nf: [[6, 0], [4, 6], [7, 2]], ff: [[-7, 0], [-6, 3], [-4, 6]], nh: [[16, -32], [15, -44], [14, -46]], ang: [165, 177, 183], fh: [[8, -26], [2, -34], [-5, -44]] },
  land: { hip: [[0, 7], [0, 3]], lean: [21, 12], head: ['down', 'level'], nf: [[7, 0], [6, 0]], ff: [[-8, 0], [-7, 0]], nh: [[17, -31], [16, -35]], ang: [162, 168], fh: [[9, -25], [8, -28]] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  p.flv = j;
  if (name === 'idle') {
    // her free hand tells the threads over like a rosary; the lens catches the hoop's light
    p.hip = [-1, -32 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.nh = [16, -37 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.grip = 30 + [0, 0, 1, 1, 1, 0, 0, 0][j];
    p.fh = [[7, -30], [8, -31], [9, -32], [10, -32], [9, -31], [8, -30], [7, -30], [7, -30]][j]; p.eye = [1, 1, 1, 2, 2, 1, 1, 1][j]; p.lit = [1, 1, 2, 2, 2, 1, 1, 1][j];
  } else if (name === 'walk') {
    const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 3 * STEP[q1], LIFT[q1]]; p.ff = [-2 + 3 * STEP[q2], LIFT[q2]];
    p.hip = [0, -32 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 9; p.nh = [17, -37 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.ang = [168, 168, 171, 171, 168, 168, 165, 165][j]; p.grip = 32;
    p.fh = [5 + [3, 2, 0, -2, -3, -2, 0, 2][j], -29]; p.fhand = 'fist'; p.lag = [2, 3, 2, 1, 2, 3, 2, 1][j]; p.sway = [1, 2, 1, 0, -1, -2, -1, 0][j];
  }
  return p;
}

// ---------------------------------------------------------------- the staff and what hangs from it
// its crook's tip in the staff's frame; the hoop hangs plumb from there, whatever the staff does
const CROOK = [60, 9];
function staff(L, JS) {
  haft(L, JS, 0, 56, 1.1, WOOD, { bands: [12, 30, 48], bandR: GOLD });
  L.poly(JS.pts([[0.5, -1.4], [-3, 0], [0.5, 1.4]]), GOLD[3]);
  const pts = [[54, 0], [59, -1], [62.5, 2], [62.5, 6], [60, 9]].map(([s, t]) => JS.at(s, t)); for (let i = 0; i + 1 < pts.length; i++) { L.line(R(pts[i][0]), R(pts[i][1]), R(pts[i + 1][0]), R(pts[i + 1][1]), SILVER[5]); L.line(R(pts[i][0]) + 1, R(pts[i][1]), R(pts[i + 1][0]) + 1, R(pts[i + 1][1]), SILVER[3]); }
}
// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(20, 0.5), shN = wT(19, -1.5), shF = wT(18.5, 2.5);
  const sa = p.loose ? p.loose[1] : p.ang, butt = p.loose ? p.loose[0] : add(p.nh, dir(sa), -p.grip), JS = joint(P(butt), sa, 3), wS = (s, t = 0) => W(JS.at(s, t));
  const crook = JS.at(...CROOK), hc = [crook[0] + (p.sway || 0), crook[1] + 10], hoopW = W(hc);
  const fh = p.fhS && !p.loose ? wS(p.fhS, 0) : p.fh;
  const G0 = head(p.head, p.eye), hq = add(add(neck, dir(180 - p.lean), 2), [1, 0]), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1], lag = p.lag || 0;
  const anch = { tailN: [p.hip[0] - 9 - lag, p.hip[1] + 16], tailF: [p.hip[0] - 4 - lag, p.hip[1] + 16], sash: wT(1, -5.6), thread: add(fh, [0, 2]), loom: [hoopW[0] - 5, hoopW[1] + 4] };
  const arm = (L, sh, hand, far, kind) => {
    const C = far ? HIDE_F : HIDE, el = ikp(sh, hand, 9.5, 9.5, 1).mid, d = sub(hand, el), l = hypot(d[0], d[1]) || 1, wr = add(hand, d, -2 / l);
    st.limb(L, sh, el, 3.8, 3.4, far ? SUR_F : SUR, { belly: 0.1, bevel: 2.4, base: far ? 0.5 : 0.7, contrast: 0.5 });   // the surcoat's short sleeve,
    st.limb(L, el, wr, 2.8, 2.4, C, { belly: 0.1, bevel: 2, base: far ? 0.5 : 0.58, contrast: 0.56 });                    // the leather under it
    const cu = joint(P(el), angOf(P(sh), P(el)), 3); L.poly(cu.pts([[-1.6, -3.8], [0.6, -3.8], [0.6, 3.8], [-1.6, 3.8]]), far ? GOLD[2] : GOLD[4]);
    const pal = { ...SP(far ? dim(SKIN, 1) : SKIN), t: far ? LIGHT[2] : LIGHT[3] };   // thread wound on the fingers
    st.stamp(L, kind === 'open' ? mk('open' + far, OPEN, pal) : mk('fist' + far, FIST, pal), kind === 'open' ? [2, 3] : [2, 2], hand);
  };
  const leg = (L, hj, q, far) => {
    const B = far ? HIDE_F : HIDE, an = [q[0] - 0.5, -3.5 - q[1]], kn = ikp(hj, an, 14, 14, -1).mid;
    st.limb(L, hj, kn, 3.5, 3, far ? dim(BLK, 1) : BLK, { belly: 0.14, bevel: 2.2, base: far ? 0.4 : 0.5, contrast: 0.6 });
    st.limb(L, kn, an, 3, 2.6, B, { belly: 0.16, bevel: 2, base: far ? 0.42 : 0.54, contrast: 0.6 });
    const c = P(kn); L.rect(R(c[0]) - 3, R(c[1]) + 1, 6, 1, far ? HIDE[1] : HIDE[4]);
    st.stamp(L, mk('boot' + far, BOOT, SP(B)), [2, 3], [q[0], -q[1] - 0.01]);
  };

  // ---- behind her: the far arm
  st.part((L) => arm(L, shF, fh, 1, p.fhS ? 'fist' : p.fhand));
  // ---- legs in travelling leathers; the surcoat's skirt to the knee, quilted, a gold hem
  st.part((L) => { leg(L, wT(-1, 2), p.ff, 1); leg(L, wT(-1, -1.5), p.nf, 0); }, { sep: BLK[0] });
  const xb = min(p.nf[0], p.ff[0]) - 5 - lag, xf = max(p.nf[0], p.ff[0]) + 2 - lag * 0.5, hemY = min(-13, p.hip[1] + 17) - max(p.nf[1], p.ff[1]) * 0.4;
  st.part((L) => {
    const m = drape(L, [-6, -3, 0, 2.6, 5].map((t) => JT.at(1, t)), [0, 1, 2, 3, 4].map((i) => P([xb + ((xf - xb) * i) / 4, hemY - (i === 1 || i === 3 ? 1 : 0)])), SUR, { folds: 3, depth: 0.3, base: 0.6, trim: GOLD, trimW: 2, phase: name === 'walk' ? j * 0.25 : 0 });
    inlay(L, m, (M) => { for (let y = 0; y < M.h; y += 1) for (let x = 0; x < M.w; x++) if (m.a(x, y) && m.a(x, y + 3) && ((x + y) % 6 === 0 || (x - y + 600) % 6 === 0)) M.px(x, y, SUR[2]); });   // the quilting
  }, { sep: SUR[0] });
  // ---- the trunk: quilted white, a gold device on the breast, the sash
  st.part((L) => {
    const m = sculpt(L, JT.pts([[0, -6.2], [7, -6.4], [13, -7], [18.5, -6.4], [21, -2.5], [21, 3], [17, 6], [9, 5.4], [0, 5.6], [-1.5, 0]]), SUR, { bevel: 4, base: 0.66, contrast: 0.56, fn: (x, y, v) => { const [s, t] = JT.st(x, y); return R(s + t) % 5 === 0 || (R(s - t) + 60) % 5 === 0 ? v - 0.16 : v; } });
    inlay(L, m, (M) => {
      M.poly(JT.pts([[20.6, 3.4], [20.6, 5.6], [2, 6.2], [2, 4.6]]), GOLD[3]);   // the gold edge down her front
      const q = JT.at(12, 1.6), x = R(q[0]), y = R(q[1]); M.rect(x - 2, y, 5, 1, GOLD[4]); M.rect(x, y - 2, 1, 5, GOLD[4]); M.px(x, y, GOLD[5]);   // the warder's knot
      M.poly(JT.pts([[-0.2, -7], [2.4, -7], [2.4, 7], [-0.2, 7]]), (x2, y2) => SASH[JT.st(x2, y2)[0] > 1.3 ? 3 : 1]);
    });
  }, { sep: SUR[0] });
  // ---- the head under its tall cap
  st.part((L) => { L.blit(G0, hx, hy); }, { sep: BLK[0] });
  // ---- the staff, the loom hung from its crook, the near arm
  st.part((L) => { staff(L, JS); L.line(R(crook[0]), R(crook[1]), R(hc[0]), R(hc[1] - 6), SILVER[4]); hoop(L, hc, 6.5, p.lit, j & 1); }, { sep: SILVER[0] });
  if (!p.loose) st.part((L) => arm(L, shN, p.nh, 0, 'fist'), { sep: HIDE[0] });
  else st.part((L) => arm(L, shN, p.nh, 0, 'open'), { sep: HIDE[0] });

  // ---- the moves' own
  let tip = hoopW;
  if (p.pluck) st.part((L) => { const a = hc, b = P(fh); thread(L, [a[0] - 3, a[1]], b, p.pluck > 1); thread(L, [a[0] + 3, a[1] + 3], b, p.pluck > 1); if (p.pluck > 2) { L.rect(R(b[0]) - 2, R(b[1]) - 2, 5, 5, LIGHT[3]); L.rect(R(b[0]) - 1, R(b[1]) - 1, 3, 3, LIGHT[4]); motes(L, b, 3, j, 7); } });
  if (name === 'cast') { tip = j >= 5 ? add(fh, [4, -2]) : fh; if (j === 6) st.under((L) => smear(L, [[1, -46], [8, -50], [16, -51], [23, -48]].map(P), 5, SMEAR, { side: -1 })); }
  if (p.web) st.part((L) => { const a = P(add(p.nh, [0, -4])), b = P(add(p.fh, [0, -3])), n = 2 + p.web; for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, m = [a[0] + (b[0] - a[0]) * u, Math.min(a[1], b[1]) - 6 - Math.sin(u * Math.PI) * (5 + p.web * 2)]; thread(L, a, m, p.web > 2); thread(L, m, b, p.web > 2); } if (p.web > 2) motes(L, [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 12], 4, j, 12); });
  if (name === 'castSnare') { tip = [p.hip[0] + 8, -66]; if (j === 6) st.under((L) => smear(L, [[-10, -62], [2, -68], [14, -60], [22, -46]].map(P), 8, SMEAR, { side: -1 })); }
  if (p.flare) st.part((L) => { motes(L, hc, 3 + p.flare * 2, j, 9 + p.flare * 4); if (p.flare > 2) { const c = P([p.hip[0] + 1, 0]); for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + j, x = c[0] + Math.cos(a) * 17, y = c[1] - 3 + Math.sin(a) * 3; L.rect(R(x) - 1, R(y), 3, 1, LIGHT[3]); L.rect(R(x), R(y) - 2, 1, 4, LIGHT[4]); } } });
  if (p.lat) st.part((L) => { const q = P([p.hip[0] + 30, 0]); if (p.lat === 4) { for (let i = 0; i < 6; i++) thread(L, [q[0] - 8 + i * 4, q[1] - 6 - ((i * 13) % 40)], [q[0] - 12 + i * 5 + ((i & 1) ? 6 : -5), q[1] - 14 - ((i * 13) % 40)], false); motes(L, [q[0], q[1] - 30], 5, 3, 20); } else lattice(L, q, 20, 60, [0, 0.45, 0.8, 1][p.lat], p.lat === 3 && (j & 1)); });
  if (p.snap) st.part((L) => { const b = P(fh); for (let i = 0; i < 2 + p.snap; i++) { const a = [b[0] + ((i * 7) % 9) - 4, b[1] + 3 + i * 3]; thread(L, a, [a[0] + (i & 1 ? 5 : -4), a[1] + 5], false); } motes(L, hc, 2 + p.snap, j, 8); });
  st.aim(tip);
  return st.done({ body: [p.hip[0] - 7, p.low ? -44 : -54, 16, p.low ? 44 : 54], keep: (c) => GLOW.has(c), anch });
}
// the end of her: the white surcoat a low heap, her tall cap fallen by it, the staff lying across with the loom dark
function heap(st, f) {
  const { P } = st, j = f.j, k = j - 6, s = [1, 0.92, 0.88, 0.88][k];
  st.part((L) => {
    // boots and leathers out behind; the hip, the waist's dip, the shoulder
    const b = P([-25, -1]); L.blit(mk('boot0', BOOT, SP(HIDE)), R(b[0]) - 6, R(b[1]) - 3, { flip: true }); st.limb(L, [-22, -3], [-12, -5], 2.8, 3.2, HIDE, { belly: 0.1, bevel: 2, base: 0.54, contrast: 0.56 });
    const m = sculpt(L, [[-15, -1], [-14, -7 * s], [-9, -11 * s], [-3, -9 * s], [1, -6 * s], [5, -8 * s], [9, -10 * s], [13, -7 * s], [14, -1]].map(P), SUR, { bevel: 3, base: 0.62, contrast: 0.6, fn: (x, y, v) => ((x + y) % 5 === 0 || (x - y + 600) % 5 === 0 ? v - 0.16 : v) });
    inlay(L, m, (M) => { M.poly([[-15, -2.6], [14, -2.6], [14, -1], [-15, -1]].map(P), GOLD[3]); M.poly([[-1, -8 * s], [2, -6 * s], [3, -1], [0, -1]].map(P), SASH[2]); });
    st.limb(L, [8, -8 * s], [17, -3], 3.4, 2.6, SUR, { belly: 0.1, bevel: 2.2, base: 0.72, contrast: 0.5 }); st.limb(L, [17, -3], [24, -2], 2.4, 2.2, HIDE, { belly: 0.1, bevel: 1.8, base: 0.56, contrast: 0.56 });   // her arm, flung out toward the staff
    st.stamp(L, mk('open0', OPEN, { ...SP(SKIN), t: LIGHT[k < 2 ? 3 : 1] }), [2, 3], [26, -2.5]);
  }, { sep: SUR[0] });
  // her head, on its side in its wrap
  st.part((L) => { const g = head('down', 0), q = P([13, -1]); L.blit(g, R(q[0]) - g.pivot[0] + 2, R(q[1]) - g.h + 3); }, { sep: BLK[0] });
  const JS = joint(P([-30, -13 * s - 2]), 96, 3);
  st.part((L) => { staff(L, JS); const c = JS.at(...CROOK), hc = [c[0] + 3, Math.min(P([0, -8])[1], c[1] + 6)]; hoop(L, hc, 6.5, k < 1 ? 1 : 0, 0); }, { sep: SILVER[0] });
  if (k < 2) st.part((L) => motes(L, P([30, -16 - k * 6]), 3 - k, j, 10));
  return st.done({ body: [-12, -12, 24, 12], keep: (c) => GLOW.has(c), anch: { tailN: [-16, -4], tailF: [-10, -5], sash: [-2, -6], thread: [26, -3], loom: [30, -6] } });
}

// ---------------------------------------------------------------- her missiles
// the thrown rune (a knot of four threads); the ring of runes that stands about the warded; the snare (it falls as a
// loose web, draws tight, and cuts)
function runes() { return [0, 1, 2, 3].map((i) => { const im = new Img(15, 15), c = [7, 7], a = i * 0.4; for (let n = 0; n < 4; n++) { const t = a + (n / 4) * Math.PI * 2; thread(im, [c[0] + Math.cos(t) * 5, c[1] + Math.sin(t) * 5], [c[0] + Math.cos(t + 2.2) * 5, c[1] + Math.sin(t + 2.2) * 5], true); } im.rect(6, 6, 3, 3, LIGHT[4]); im.outline(LIGHT[0]); return { img: im, ox: 7, oy: 7 }; }); }
function rings() { return [0, 1, 2, 3].map((i) => { const im = new Img(46, 16), c = [23, 10]; for (let n = 0; n < 8; n++) { const t = (n / 8) * Math.PI * 2 + i * 0.2, x = R(c[0] + Math.cos(t) * 19), y = R(c[1] + Math.sin(t) * 4), b = Math.sin(t) > 0; im.rect(x - 1, y, 3, 1, LIGHT[b ? 3 : 2]); im.rect(x, y - 2, 1, 4, LIGHT[b ? 4 : 2]); } im.outline(LIGHT[0]); return { img: im, ox: 23, oy: 12 }; }); }
function snares() {
  return [0, 1, 2, 3, 4].map((i) => {
    const im = new Img(48, 60), by = 58, w = [20, 19, 15, 9, 13][i], top = [10, 14, 22, 30, 26][i], hot = i >= 2;
    if (i < 4) { for (let n = 0; n <= 4; n++) { const x = 24 - w + (w * 2 * n) / 4; thread(im, [x, by], [24 + (x - 24) * 0.3, top], hot); } for (const y of [by - 10, by - 24, by - 38]) if (y > top) { const k = 0.3 + 0.7 * ((y - top) / (by - top)); thread(im, [24 - w * k, y], [24 + w * k, y], hot); } }
    if (i === 3) motes(im, [24, 40], 5, 2, 14);
    if (i === 4) { for (let n = 0; n < 6; n++) thread(im, [10 + n * 6, by - 8 - ((n * 11) % 30)], [14 + n * 5, by - 2 - ((n * 7) % 20)], false); motes(im, [24, 38], 6, 5, 18); }
    im.outline(LIGHT[0]); return { img: im, ox: 24, oy: by };
  });
}
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 7, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      cast: C('cast', 12, [3, 3, 4, 9, 9, 3, 3, 3, 4, 4, 4, 4], { ev: { 6: 'rune' } }),
      castSnare: C('castSnare', 13, [3, 3, 4, 9, 9, 3, 3, 3, 4, 4, 4, 4, 4], { ev: { 6: 'snare' } }),
      ward: C('ward', 10, [3, 4, 5, 8, 8, 3, 5, 5, 4, 4], { ev: { 5: 'ward' } }),
      lattice: C('lattice', 10, [3, 4, 4, 6, 6, 6, 5, 9, 9, 5]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: { rune: runes(), ring: rings(), snare: snares() },
  };
}

// The Illusionist (the Coven), remade from scratch. A tall conjurer: a cloak cut in diamonds of wine-red and midnight
// blue over a black doublet, one leg red and one blue, a tall black hat with a red band, a silvered half-mask with one
// lit eye-slit that looks at you over a pale chin and a thin smile, a high pointed collar; a fan of white cards in his
// forward hand. Everything about him is slightly doubled: on some keys a pale echo of his outline stands a pixel off.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// cloak's two tails and the scarves out of his sleeve are cloth the game hangs on him (src/foes/redo/illusionist.js):
// this painter gives their hoists.
import { clip, joint, sculpt, smear, inlay, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, hash, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const MOT = G.motley, NIGHT = G.star, BLK = G.black, SILVER = G.steel, SKIN = D.porcelain, LINEN = G.linen, GHOST = D.ghost, GOLD = ENV.gold;
const MOT_F = dim(MOT, 1), NIGHT_F = dim(NIGHT, 1);
const SMEAR = [GHOST[3], GHOST[4], GHOST[5], LINEN[4]];
const K = { w: 8, h: 52, n: 7 };
const GLOW = new Set([LINEN[4], SILVER[6], GHOST[4], GHOST[5], GOLD[5]]);
// the cloak's stuff: diamonds of the two colours, each shaded as the cloth under it is
const diamonds = (J, far) => (x, y, v) => { const [s, t] = J.st(x, y), a = Math.floor((s + t * 1.6) / 6), b = Math.floor((s - t * 1.6 + 600) / 6), Rp = (a + b) & 1 ? (far ? MOT_F : MOT) : far ? NIGHT_F : NIGHT.slice(1); return { c: Rp[max(0, min(Rp.length - 1, R(v * (Rp.length - 1))))] }; };

// ---------------------------------------------------------------- hand-pixelled parts
// the hat (k K, its band r); the half-mask (m M N, its eye-slit k and the light in it e); the chin (s S), the smile o
const HAT = ['....kkKKKKKk', '....kkKKKKKk', '....kkKKKKKk', '....kkKKKKKk', '....kkKKKKKk', '....kkKKKKKk', '....rrRRRRRr', '.kkkkkKKKKKKkkk', '..kkkkkkkkkkkk'];
const BARE = ['....kkkkkkk', '...kkKKKKKkk'];
const FACE = ['...mmMMMNNNNN', '...mMkkkeENNN', '...mMMMMMNNNN', '....mMMMMNNn', '....sSSSSSS', '....sSooooS', '.....sSSSs'];
const TILT = { level: 0, down: 1, up: -1 };
const cache = new Map();
function head(tilt, eye, hat = true) {
  const id = tilt + eye + hat; let g = cache.get(id); if (g) return g;
  const top = hat ? HAT : BARE, rows = [...top, ...FACE], n = rows.length, t = TILT[tilt];
  const out = rows.map((r, i) => { const off = R(((n - 1) / 2 - i) * 0.28 * t); return ('.'.repeat(4 + off) + r).padEnd(22, '.'); });
  g = grid(out.join('\n'), { k: BLK[1], K: BLK[3], r: MOT[2], R: MOT[4], m: SILVER[3], M: SILVER[5], N: SILVER[6], n: SILVER[4], e: eye ? GHOST[4] : BLK[2], E: eye > 1 ? LINEN[4] : eye ? GHOST[5] : BLK[3], s: SKIN[3], S: SKIN[4], o: MOT[1] });
  g.pivot = [4 + 7 + R(((n - 1) / 2 - (n - 1)) * 0.28 * t), n - 1];
  cache.set(id, g); return g;
}
const mk = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const hatGrid = () => mk('hat', HAT.join('\n'), { k: BLK[1], K: BLK[3], r: MOT[2], R: MOT[4] });
const maskGrid = (lit) => mk('mask' + lit, FACE.slice(0, 4).join('\n'), { m: SILVER[3], M: SILVER[5], N: SILVER[6], n: SILVER[4], k: BLK[1], e: lit ? GHOST[4] : BLK[2], E: lit ? GHOST[5] : BLK[3] });
const SP = (S) => ({ a: S[1], b: S[2], c: S[3], d: S[4], e: S[5] });
const SHOE = `
  .bc.....
  .bcc....
  abccdc..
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
const GLOVE = [LINEN[0], LINEN[1], LINEN[2], LINEN[3], LINEN[4], LINEN[4]];
// a card from the fingers at q (frame px) along rig angle a: white, an edge in shade, one pip
function card(L, q, a, pip, len = 9, rear = false) {
  const J = joint(q, a, 3);
  L.poly(J.pts([[0.4, -3.4], [len + 0.8, -3.4], [len + 0.8, 3.4], [0.4, 3.4]]), BLK[0]);   // the ink between the cards
  L.poly(J.pts([[1, -2.6], [len, -2.6], [len, 2.6], [1, 2.6]]), rear ? LINEN[3] : LINEN[4]); const e0 = J.at(1, 2.6), e1 = J.at(len, 2.6); L.line(R(e0[0]), R(e0[1]), R(e1[0]), R(e1[1]), LINEN[2]);
  const c = J.at(len * 0.6, 0); L.rect(R(c[0]) - 1, R(c[1]) - 1, 2, 2, MOT[3]);
}
const flutter = (L, q, n, seed, r, up = 0) => { for (let i = 0; i < n; i++) { const a = hash(i, seed, 1) * Math.PI * 2, d = r * (0.35 + hash(i, seed, 2) * 0.65), x = q[0] + Math.cos(a) * d, y = q[1] + Math.sin(a) * d * 0.8 - up * hash(i, seed, 3); card(L, [x, y], hash(i, seed, 4) * 360, i & 1, 6); } };
// the echo: a pale line of his outline, two px off to one side (on the frame as it stands, before the outline goes on)
function echo(img, far) {
  // a whole dim afterimage of him, standing a few px behind (two of them, the farther dimmer, when he is most doubled)
  const w = img.w, h = img.h, src = new Uint8Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) src[y * w + x] = img.a(x, y) ? 1 : 0;
  const S = (x, y) => x >= 0 && y >= 0 && x < w && y < h && src[y * w + x];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (S(x, y)) continue; if (S(x + 4, y)) img.px(x, y, GHOST[!S(x + 3, y) || !S(x + 4, y - 1) ? 3 : 2]); else if (far && S(x + 8, y)) img.px(x, y, GHOST[1]); }
}
// the two more of him, as they part from him: his own outline in a pale tone, d px to either side (on the frame as it stands)
function twins(img, d, k) {
  const w = img.w, h = img.h, src = new Uint8Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) src[y * w + x] = img.a(x, y) ? 1 : 0;
  const S = (x, y) => x >= 0 && y >= 0 && x < w && y < h && src[y * w + x];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (S(x, y)) continue; for (const s of [-d, d]) if (S(x - s, y)) { img.px(x, y, GHOST[!S(x - s - 1, y) || !S(x - s, y - 1) ? Math.min(5, k + 1) : !S(x - s + 1, y) ? Math.max(0, k - 1) : k]); break; } }
}
function ghost(L, P, x, k) {
  const C = [GHOST[1], GHOST[2], GHOST[3], GHOST[4]];
  L.poly([[x - 9, -2], [x - 8, -30], [x - 4, -48], [x + 5, -48], [x + 9, -30], [x + 10, -2]].map(P), C[k]); L.poly([[x - 3, -58], [x - 3, -70], [x + 5, -70], [x + 5, -58], [x + 8, -57], [x + 8, -55], [x - 6, -55], [x - 6, -57]].map(P), C[k]);
  L.poly([[x - 2, -48], [x + 5, -48], [x + 5, -55], [x - 2, -55]].map(P), C[min(3, k + 1)]); L.poly([[x - 8, -30], [x - 4, -48], [x - 2, -44], [x - 5, -4]].map(P), C[min(3, k + 1)]);
}

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-1, -31], lean: 3, head: 'level', nf: [5, 0], ff: [-6, 0], nh: [17, -35], fan: 34, nc: 4, fa: 150, fh: [-7, -29], fhand: 'fist', eye: 1, flv: 0, echo: 0, hat: 1 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 4, 5, 2];
const T = {
  // the card: drawn back across his breast, one card lifted out of the fan and lit, held; flicked
  cast: {
    hip: [[0, 0], [-1, 0], [-2, 0], [-2, 0], [-2, 0], [0, 0], [3, 1], [3, 1], [2, 0], [1, 0], [0, 0], [0, 0]],
    lean: [3, 0, -6, -9, -9, 3, 18, 18, 12, 9, 6, 3],
    nh: [[12, -38], [4, -40], [-3, -42], [-5, -42], [-5, -43], [8, -44], [22, -40], [23, -37], [20, -35], [18, -35], [17, -35], [17, -35]],
    fa: [165, 200, 225, 234, 234, 180, 105, 100, 130, 144, 150, 150], nc: [4, 4, 1, 1, 1, 1, 0, 0, 4, 4, 4, 4], lit: [0, 0, 1, 2, 2, 2, 0, 0, 0, 0, 0, 0],
    fh: [[-7, -29], [2, -32], [10, -38], [14, -40], [14, -41], [8, -36], [-4, -30], [-8, -28], [-7, -29], [-7, -29], [-7, -29], [-7, -29]], fhand: ['fist', 'open', 'open', 'open', 'open', 'open', 'fist', 'fist', 'fist', 'fist', 'fist', 'fist'],
    eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1],
  },
  // the fan: his arm swept up and back, five cards spread wide and bright, the other hand pointing, held (and all of
  // him do it together); thrown in a fan
  castFan: {
    hip: [[0, 0], [-1, -1], [-2, -1], [-3, -1], [-3, -1], [0, 0], [4, 2], [4, 2], [3, 1], [1, 0], [0, 0], [0, 0], [0, 0]],
    lean: [3, -3, -9, -12, -12, 3, 21, 24, 18, 12, 6, 3, 3],
    head: ['level', 'level', 'up', 'up', 'up', 'level', 'level', 'down', 'level', 'level', 'level', 'level', 'level'],
    nh: [[10, -42], [0, -54], [-8, -60], [-11, -61], [-11, -62], [4, -62], [22, -42], [23, -32], [20, -33], [18, -35], [17, -35], [17, -35], [17, -35]],
    fa: [180, 215, 240, 246, 246, 190, 100, 90, 120, 140, 150, 150, 150], nc: [4, 5, 5, 5, 5, 5, 0, 0, 0, 4, 4, 4, 4], fan: [34, 30, 30, 32, 32, 30, 34, 34, 34, 34, 34, 34, 34], lit: [0, 1, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0],
    fh: [[-2, -32], [8, -40], [14, -44], [17, -45], [17, -46], [10, -40], [-6, -30], [-9, -28], [-7, -29], [-7, -29], [-7, -29], [-7, -29], [-7, -29]], fhand: ['open', 'open', 'open', 'open', 'open', 'open', 'fist', 'fist', 'fist', 'fist', 'fist', 'fist', 'fist'],
    eye: [1, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1], echo: [0, 1, 1, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0],
  },
  // the parting: he gathers the cloak about him, bows into it, and throws his arms wide: two pale shapes of him slide
  // out to either side and are him
  split: {
    hip: [[0, 1], [0, 4], [0, 6], [0, 6], [0, 2], [0, -1], [0, -1], [0, 0], [0, 0], [0, 0]],
    lean: [9, 18, 24, 24, 9, -6, -6, 0, 3, 3], head: ['level', 'down', 'down', 'down', 'level', 'up', 'up', 'level', 'level', 'level'],
    nh: [[10, -36], [6, -32], [5, -30], [5, -30], [14, -42], [20, -50], [20, -50], [19, -42], [17, -36], [17, -35]], nc: [4, 0, 0, 0, 0, 0, 0, 0, 4, 4],
    fh: [[-2, -30], [2, -30], [3, -29], [3, -29], [-10, -40], [-16, -50], [-16, -50], [-12, -40], [-8, -30], [-7, -29]], fhand: ['fist', 'fist', 'fist', 'fist', 'open', 'open', 'open', 'open', 'fist', 'fist'],
    eye: [1, 2, 2, 2, 2, 2, 2, 1, 1, 1], echo: [1, 1, 2, 2, 2, 2, 1, 1, 0, 0], twin: [0, 0, 1, 2, 3, 4, 5, 0, 0, 0],
  },
  // the bow: found out (or so he would have you think), he sweeps off his hat and bows low; he is open while he does
  bow: {
    hip: [[0, 0], [0, 2], [0, 5], [0, 5], [0, 5], [0, 3], [0, 1], [0, 0]], lean: [9, 27, 42, 45, 42, 27, 12, 3], head: ['level', 'down', 'down', 'down', 'down', 'down', 'level', 'level'],
    nh: [[12, -48], [18, -36], [20, -20], [21, -16], [20, -18], [18, -30], [14, -46], [17, -35]], nc: [0, 0, 0, 0, 0, 0, 0, 4], hat: [1, 0, 0, 0, 0, 0, 1, 1],
    fh: [[-8, -32], [-12, -38], [-15, -44], [-16, -46], [-15, -44], [-12, -38], [-8, -32], [-7, -29]], fhand: ['fist', 'open', 'open', 'open', 'open', 'open', 'fist', 'fist'],
    ff: [[-6, 0], [-8, 0], [-10, 0], [-10, 0], [-10, 0], [-9, 0], [-7, 0], [-6, 0]], eye: [1, 1, 1, 1, 1, 1, 1, 1], echo: [2, 1, 1, 0, 0, 0, 0, 0],
  },
  hurt: {
    hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [-9, -15, -6, 0], head: ['up', 'up', 'level', 'level'],
    nh: [[18, -42], [20, -46], [18, -40], [17, -36]], fh: [[-10, -36], [-13, -40], [-10, -34], [-8, -30]], fhand: ['open', 'open', 'open', 'fist'], eye: [2, 2, 2, 1], nc: [4, 2, 2, 4], drop: [1, 2, 0, 0], echo: [2, 1, 0, 0],
    ff: [[-8, 0], [-10, 0], [-9, 0], [-7, 0]], nf: [[4, 2], [2, 0], [2, 0], [4, 0]],
  },
  // struck, the trick is over: the cards go out of his hand, he sways (the rest, the cloak falling empty, is fall())
  death: {
    hip: [[-3, 0], [-4, 1], [-3, 3]], lean: [-12, -6, 6], head: ['up', 'up', 'down'],
    nh: [[18, -46], [14, -40], [10, -30]], fh: [[-12, -40], [-8, -36], [-2, -30]], fhand: ['open', 'open', 'open'], nc: [2, 0, 0], drop: [1, 2, 3], eye: [2, 2, 1], echo: [2, 2, 2],
    nf: [[3, 0], [2, 0], [4, 0]], ff: [[-8, 0], [-8, 0], [-9, 0]],
  },
  jump: { hip: [[0, 6], [0, -2], [0, 0]], lean: [15, 0, -3], head: ['level', 'up', 'down'], nf: [[6, 0], [4, 6], [7, 2]], ff: [[-7, 0], [-6, 3], [-4, 6]], nh: [[17, -31], [14, -44], [12, -46]], fh: [[-6, -26], [-10, -36], [-12, -44]], echo: [0, 1, 1] },
  land: { hip: [[0, 7], [0, 3]], lean: [18, 9], head: ['down', 'level'], nf: [[7, 0], [6, 0]], ff: [[-8, 0], [-7, 0]], nh: [[18, -29], [17, -33]], fh: [[-6, -24], [-7, -27]] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  p.flv = j;
  if (name === 'idle') {
    // he riffles the fan open and shut; now and then there is, for a moment, more than one of him
    p.hip = [-1, -31 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.fan = [28, 30, 34, 38, 38, 34, 30, 28][j]; p.nh = [17, -35 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.fa = [150, 150, 147, 147, 147, 150, 153, 153][j];
    p.eye = [1, 1, 2, 2, 1, 1, 1, 0][j]; p.echo = [0, 0, 1, 1, 0, 0, 0, 0][j]; p.head = j === 6 ? 'down' : 'level';
  } else if (name === 'walk') {
    const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 3 * STEP[q1], LIFT[q1]]; p.ff = [-2 + 3 * STEP[q2], LIFT[q2]];
    p.hip = [0, -31 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 6; p.nh = [17, -36 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.fh = [-7 + [-2, -1, 0, 1, 2, 1, 0, -1][j], -29]; p.lag = [2, 3, 2, 1, 2, 3, 2, 1][j]; p.echo = j === 2 ? 1 : 0;
  }
  return p;
}

// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 3) return fall(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(20, 0.5), shN = wT(19, -1.5), shF = wT(18.5, 2.5);
  const G0 = head(p.head, p.eye, !!p.hat), hq = add(neck, dir(180 - p.lean), 2), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1];
  const lag = p.lag || 0, anch = { tailN: [p.hip[0] - 13 - lag, p.hip[1] + 21], tailF: [p.hip[0] - 6 - lag, p.hip[1] + 21], scarf: add(p.fh, [-1, 1]) };
  const arm = (L, sh, hand, far, kind) => {
    const C = far ? NIGHT_F : MOT, el = ikp(sh, hand, 9.5, 9.5, 1).mid, d = sub(hand, el), l = hypot(d[0], d[1]) || 1, wr = add(hand, d, -2 / l);
    st.limb(L, sh, el, 3.4, 3, C, { belly: 0.1, bevel: 2.2, base: far ? 0.5 : 0.64, contrast: 0.56 });
    st.limb(L, el, wr, 2.8, 2.3, C, { belly: 0.1, bevel: 2, base: far ? 0.5 : 0.64, contrast: 0.56 });
    const cu = joint(P(wr), angOf(P(el), P(wr)), 3); L.poly(cu.pts([[-1.4, -3.2], [0.8, -3.2], [0.8, 3.2], [-1.4, 3.2]]), far ? LINEN[2] : LINEN[4]);   // a white cuff
    st.stamp(L, kind === 'open' ? mk('open' + far, OPEN, SP(far ? dim(GLOVE, 1) : GLOVE)) : mk('fist' + far, FIST, SP(far ? dim(GLOVE, 1) : GLOVE)), kind === 'open' ? [2, 3] : [2, 2], hand);
  };
  const leg = (L, hj, q, far) => {
    const B = far ? NIGHT : MOT, an = [q[0] - 0.5, -3.5 - q[1]], kn = ikp(hj, an, 13.5, 14, -1).mid;
    st.limb(L, hj, kn, 3.3, 2.7, B, { belly: 0.14, bevel: 2, base: far ? 0.5 : 0.6, contrast: 0.6 });
    st.limb(L, kn, an, 2.7, 2, B, { belly: 0.18, bevel: 1.8, base: far ? 0.5 : 0.62, contrast: 0.6 });
    st.stamp(L, mk('shoe' + far, SHOE, SP(far ? BLK : BLK.slice(1))), [2, 3], [q[0], -q[1] - 0.01]);
  };

  // ---- the two more of him, as they part from him
  // ---- behind him: the far arm; the cloak's fall down his back to the knee
  st.part((L) => arm(L, shF, p.fh, 1, p.fhand));
  st.part((L) => {
    const hemY = p.hip[1] + 22, xb = p.hip[0] - 16 - lag;
    sculpt(L, [JT.at(19, -6.5), JT.at(10, -9.5), P([xb, hemY - 8]), P([xb - 2, hemY]), P([xb + 6, hemY + 2]), P([p.hip[0] + 1, hemY - 1]), JT.at(1, 3), JT.at(12, 2)], NIGHT, { bevel: 4, base: 0.56, contrast: 0.6, fn: diamonds(JT, 0) });
  }, { sep: NIGHT[0] });
  // ---- legs: one red, one blue
  st.part((L) => { leg(L, wT(-1, 2), p.ff, 1); leg(L, wT(-1, -1.5), p.nf, 0); }, { sep: BLK[0] });
  // ---- the black doublet, its gold points; the cloak's cape over the shoulders; the collar's two points
  st.part((L) => {
    const m = sculpt(L, JT.pts([[-3, -5], [4, -5.6], [12, -6.4], [18, -6], [21, -2.5], [21, 3], [17, 5.6], [9, 4.8], [1, 4.6], [-3, 3], [-4.5, -1]]), BLK, { bevel: 3.6, base: 0.5, contrast: 0.6 });
    inlay(L, m, (M) => { for (const s of [3.5, 8, 12.5]) { const q = JT.at(s, 3.2); M.rect(R(q[0]), R(q[1]), 2, 2, GOLD[4]); M.px(R(q[0]), R(q[1]), GOLD[5]); } M.poly(JT.pts([[-0.4, -7], [1.4, -7], [1.4, 7], [-0.4, 7]]), MOT[3]); });
    sculpt(L, JT.pts([[13, -8.6], [19, -9], [22.4, -5.4], [22.6, 1], [21, 6.6], [16, 7.6], [13.4, 4], [14.6, -2], [12.4, -5]]), MOT, { bevel: 2.2, base: 0.6, contrast: 0.56, fn: diamonds(JT, 0) });
    L.poly([JT.at(21, -5), JT.at(27, -7.5), JT.at(22, -1.5)], MOT[3]); L.poly([JT.at(21, 3), JT.at(26.5, 6.5), JT.at(21.5, 0)], MOT[4]);
  }, { sep: BLK[0] });
  // ---- the head under its hat
  st.part((L) => { L.blit(G0, hx, hy); }, { sep: BLK[0] });
  // ---- the near arm; the cards in it (or the hat, when he bows)
  st.part((L) => {
    arm(L, shN, p.nh, 0, 'fist');
    const q = P(add(p.nh, [1, -1]));
    for (let i = 0; i < p.nc; i++) card(L, q, p.fa + ((p.nc - 1) / 2 - i) * p.fan, 1, p.nc > 4 ? 10 : 9, i < p.nc - 1);
    if (p.lit) { const J = joint(q, p.fa, 3), g = J.at(11, 0); L.rect(R(g[0]) - 2, R(g[1]), 5, 1, LINEN[4]); L.rect(R(g[0]), R(g[1]) - 2, 1, 5, LINEN[4]); if (p.lit > 1) { L.px(R(g[0]) - 2, R(g[1]) - 2, GHOST[5]); L.px(R(g[0]) + 2, R(g[1]) + 2, GHOST[5]); } }
    if (name === 'bow' && !p.hat) { const g = hatGrid(), h = P(add(p.nh, [3, 2])); L.blit(g, R(h[0]) - 6, R(h[1]) - 4); }
  }, { sep: MOT[0] });

  // ---- the moves' own
  let tip = add(p.nh, [4, -4]);
  if (name === 'cast' && j === 6) st.under((L) => smear(L, [[-5, -43], [4, -49], [14, -48], [22, -41]].map(P), 6, SMEAR, { side: -1 }));
  if (name === 'castFan' && j === 6) st.under((L) => smear(L, [[-11, -62], [0, -68], [12, -62], [20, -50], [23, -40]].map(P), 9, SMEAR, { side: -1 }));
  if (p.drop) st.part((L) => flutter(L, P(add(p.nh, [2, 6 + p.drop * 6])), 2 + p.drop * 2, j + 3, 6 + p.drop * 4));
  if (p.twin) twins(st.frame.img, [0, 5, 12, 22, 34, 46][p.twin], [0, 4, 4, 3, 2, 1][p.twin]);
  else if (p.echo) echo(st.frame.img, p.echo > 1);
  st.aim(tip);
  return st.done({ body: [p.hip[0] - 7, -52, 16, 52], keep: (c) => GLOW.has(c), anch });
}
// the end of the trick: nobody in the cloak. It falls empty, the hat coming down after it, the mask last, cards in
// the air; and lies a low heap with the hat set upright on it and the mask before it
function fall(st, f) {
  const { P } = st, j = f.j, k = j - 3, H = [44, 30, 17, 9, 8, 7, 7][k], top = [[-4, -H], [5, -H * 0.94]];
  const JC = joint(P([0, 0]), 180, 3);
  st.part((L) => {
    sculpt(L, [[-13 - k * 0.8, -1], [-11, -H * 0.55], top[0], top[1], [10 + k * 0.5, -H * 0.5], [13 + k * 0.8, -1]].map(P), MOT, { bevel: 3.4, base: 0.58, contrast: 0.6, fn: diamonds(JC, 0) });
    if (k < 3) for (const [x, y] of [[-6, -H * 0.7], [3, -H * 0.5]]) { const q = P([x, y]); L.rect(R(q[0]), R(q[1]), 2, R(H * 0.2), NIGHT[0]); }   // the hollow folds of a cloak with no one in it
  }, { sep: NIGHT[0] });
  const hatY = [-60, -50, -36, -17, -15, -14, -14][k], hatX = [1, 0, -1, -2, -2, -2, -2][k];
  st.part((L) => { const g = hatGrid(), q = P([hatX, hatY]); L.blit(g, R(q[0]) - 7, R(q[1]) - 1); }, { sep: BLK[0] });
  const mq = [[9, -46], [13, -32], [16, -16], [17, -5], [17, -4], [17, -4], [17, -4]][k];
  st.part((L) => { const g = maskGrid(k < 5 ? 1 : 0), q = P(mq); L.blit(g, R(q[0]) - 5, R(q[1]) - 3); }, { sep: SILVER[0] });
  st.part((L) => {
    if (k < 4) flutter(L, P([0, -H - 6]), [9, 9, 7, 4][k], 5, 22 + k * 4, [10, 18, 22, 10][k]);
    if (k >= 2) for (const [x, a, pp] of [[-20, 84, 0], [24, 96, 1], [-27, 90, 1]]) card(L, P([x, -2]), a, pp, 7);
  });
  if (k < 2) echo(st.frame.img, k === 0);
  return st.done({ body: [-10, -Math.max(12, H), 20, Math.max(12, H)], keep: (c) => GLOW.has(c), anch: { tailN: [-10, -3], tailF: [-6, -4], scarf: [8, -3] } });
}

// ---------------------------------------------------------------- his missiles: a mirror card, turning as it flies
function cards() {
  return [[6, 0], [4, 0], [2, 1], [4, 1]].map(([w, back], i) => { const im = new Img(12, 14), x0 = 6 - (w >> 1); im.rect(x0, 2, w, 10, back ? SILVER[4] : LINEN[4]); im.rect(x0 + w - 1, 2, 1, 10, back ? SILVER[2] : LINEN[2]); if (w > 2 && !back) { im.rect(x0 + (w >> 1) - 1, 6, 2, 2, MOT[3]); im.px(x0 + 1, 3, GHOST[5]); } if (w > 2 && back) im.rect(x0 + 1, 4, 1, 6, SILVER[6]); if (i === 0) { im.px(x0 - 1, 1, LINEN[4]); im.px(x0 + w, 12, LINEN[4]); } im.outline(GHOST[2]); return { img: im, ox: 6, oy: 7 }; });
}
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 7, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      cast: C('cast', 12, [3, 3, 4, 9, 9, 3, 3, 3, 4, 4, 4, 4], { ev: { 6: 'card' } }),
      castFan: C('castFan', 13, [3, 3, 4, 9, 10, 3, 3, 3, 4, 4, 4, 4, 4], { ev: { 6: 'fan' } }),
      split: C('split', 10, [3, 4, 6, 6, 4, 4, 5, 5, 4, 4], { ev: { 5: 'split' } }),
      bow: C('bow', 8, [4, 5, 8, 10, 8, 5, 4, 4]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: { card: cards() },
  };
}

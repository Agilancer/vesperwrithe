// The Glyph Scribe (the Coven), remade from scratch. A copyist bent double over the writing-board that hangs at his
// chest: a patched tan robe, a dark hood and cape, a blindfold of parchment with an eye WRITTEN on it that glows
// violet and looks at you, fingers black with ink to the knuckle, a satchel of scrolls at his back, bare shins; and in
// his hand a white quill as long as his arm, its nib wet.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap. The
// scroll that trails from his satchel, the hood's tail and the ink-horn on its cord are cloth the game hangs on him
// (src/foes/redo/scribe.js): this painter gives their hoists.
import { clip, joint, sculpt, drape, smear, inlay, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, hash, min, max, hypot } from '../_kit.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, FOES_ELEMENTS: E, ENV } = PAL;
const ROBE = D.sack, HOOD = D.ebony, SKIN = D.skin, PARCH = D.parch, INK = E.ink, GLY = E.crys, WOOD = ENV.wood, QUILL = E.snow, HIDE = G.hide, BRASS = G.brass;
const ROBE_F = dim(ROBE, 2), SKIN_F = dim(SKIN, 1);
const SMEAR = [GLY[2], GLY[3], GLY[4], GLY[5]];
const K = { w: 8, h: 52, n: 7 };
const GLOW = new Set([GLY[3], GLY[4], GLY[5], QUILL[5]]);
const INKH = [INK[1], INK[1], INK[2], INK[3], GLY[2], GLY[3]];   // hands black with ink, a violet light on the knuckles

// ---------------------------------------------------------------- hand-pixelled parts
// the head: a-d the hood, p P the blindfold, k E e the eye written on it, s S the face under it, o the mouth
const HEAD = [
  '....abbbcc',
  '..aabbbcccdd',
  '.aabbbccccddd',
  'aabbbccPPkkPPP',
  'aabbbcPkEekPPp',
  'aabbbccpPkkPp',
  '.aabbcsSSSSSs',
  '.aabbcssSSoS',
  '..aabcc.ssS',
  '...aabb..s',
  '....aa'];
const TILT = { level: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], down: [2, 2, 1, 1, 1, 0, 0, 0, -1, -1, -2], up: [-2, -2, -1, -1, -1, 0, 0, 0, 0, 1, 1] };
const cache = new Map();
function head(tilt, eye) {
  const id = tilt + eye; let g = cache.get(id); if (g) return g;
  const off = TILT[tilt], rows = HEAD.map((r, i) => ('.'.repeat(3 + off[i]) + r).padEnd(22, '.'));
  g = grid(rows.join('\n'), { a: HOOD[1], b: HOOD[2], c: HOOD[3], d: HOOD[5], p: PARCH[3], P: PARCH[4], k: INK[1], E: eye > 1 ? GLY[5] : eye ? GLY[4] : INK[3], e: eye ? GLY[3 + (eye > 1 ? 1 : 0)] : INK[2], s: SKIN[2], S: SKIN[3], o: SKIN[0] });
  g.pivot = [8 + off[9], 9]; g.tail = [4 + off[1], 2]; g.eye = [11 + off[4], 4];
  cache.set(id, g); return g;
}
const mk = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const SP = (S) => ({ a: S[1], b: S[2], c: S[3], d: S[4], e: S[5] });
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
  ..cd.d.
  .bcdcdd
  .bcddd.
  abcddcd
  abccc..
  .abb...`;
// four signs of his hand: c the stroke, w where strokes cross
const SIGNS = [`
  ..w....
  .ccc...
  c.c.c..
  ..c..c.
  ..wcc..
  ..c....
  .cc....`, `
  .cccw..
  .c..c..
  .c..c..
  ccwcccc
  ...c...
  ..cc...
  ..c....`, `
  c...c..
  .c.c...
  ..w....
  .ccc...
  c.c.c..
  ..c.c..
  ..cc...`, `
  ..cc...
  .c..c..
  .c.....
  ..wcc..
  .....c.
  .c...c.
  ..ccc..`];
const sign = (i, lit) => mk('sign' + i + lit, SIGNS[i & 3], { c: lit ? GLY[4] : GLY[3], w: lit ? GLY[5] : GLY[4] });

// the same sign written large on the air with a broad pen: every stroke two px, half as large again (lit 2: white-hot, haloed)
function bigSign(i, lit) {
  const id = 'big' + (i & 3) + lit; let g = cache.get(id); if (g) return g;
  const rows = SIGNS[i & 3].trim().split('\n').map((r) => r.trim()); g = new Img(14, 14);
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') g.rect(1 + R(x * 1.5), 1 + R(y * 1.5), 2, 2, lit > 1 ? GLY[5] : ch === 'w' ? GLY[5] : lit ? GLY[4] : GLY[3]); }));
  if (lit > 1) g.outline(GLY[3]);
  cache.set(id, g); return g;
}
// ---------------------------------------------------------------- ink, as broken shapes
// a blot of ink standing on (cx, cy): an uneven edge, a violet light along its upper left, drips, spatters about it
function blot(L, cx, cy, w, h, seed, drip = true) {
  const m = new Img(L.w, L.h), n = 16, pts = [];
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, r = 1 + (hash(i, seed, 1) - 0.5) * 0.44; pts.push([cx + Math.cos(a) * w * r, cy - h * 0.5 + Math.sin(a) * h * 0.5 * r]); }
  m.poly(pts, INK[1]);
  if (drip) for (let i = 0; i < 4; i++) { const x = R(cx + (hash(i, seed, 2) - 0.5) * w * 1.7), l = 3 + ((hash(i, seed, 3) * 6) | 0), y0 = R(cy - h * (0.1 + hash(i, seed, 4) * 0.3)); m.rect(x, y0, 2, l, INK[1]); m.rect(x - 1, y0 + l - 1, 3, 2, INK[1]); }
  for (let i = 0; i < 6; i++) { const a = hash(i, seed, 5) * Math.PI * 2, d = 1.25 + hash(i, seed, 6) * 0.5, x = R(cx + Math.cos(a) * w * d), y = R(cy - h * 0.5 + Math.sin(a) * h * 0.5 * d); m.rect(x - 1, y, 3, 1, INK[1]); m.rect(x, y - 1, 1, 3, INK[1]); }
  inkFill(L, m);
}
// ink laid where the mask is: a deep violet body, a broad wet light along its upper left, a dark under-edge
function inkFill(L, m) {
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.a(x, y)) L.px(x, y, !m.a(x - 1, y) || !m.a(x, y - 1) ? GLY[4] : !m.a(x + 1, y) || !m.a(x, y + 1) ? INK[1] : !m.a(x - 3, y - 1) || !m.a(x - 1, y - 3) || !m.a(x - 2, y - 2) ? GLY[3] : !m.a(x + 3, y + 1) || !m.a(x + 1, y + 3) ? INK[3] : GLY[1]);
}
const spots = (L, q, n, seed, r) => { for (let i = 0; i < n; i++) { const a = hash(i, seed, 1) * Math.PI * 2, d = r * (0.4 + hash(i, seed, 2) * 0.6), x = R(q[0] + Math.cos(a) * d), y = R(q[1] + Math.sin(a) * d * 0.8); L.rect(x - 1, y, 3, 1, INK[1]); L.rect(x, y - 1, 1, 3, INK[1]); L.px(x - 1, y - 1, GLY[2]); } };

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-2, -27], lean: 30, head: 'down', nf: [5, 0], ff: [-7, 0], nh: [23, -37], qa: 138, fh: [11, -31], fhand: 'fist', eye: 1, flv: 0, blot: 0, word: 0, gl: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 4, 2];
const T = {
  // the glyph: the quill carried up and back like a dart, a sign gathering on its nib, held; and thrown off it
  cast: {
    hip: [[0, 0], [-1, -1], [-2, -2], [-3, -2], [-3, -2], [0, -1], [3, 1], [3, 1], [2, 1], [1, 0], [0, 0], [0, 0]],
    lean: [30, 21, 12, 6, 6, 18, 39, 39, 36, 33, 30, 30],
    head: ['down', 'level', 'up', 'up', 'up', 'level', 'level', 'level', 'down', 'down', 'down', 'down'],
    nh: [[13, -42], [6, -52], [0, -58], [-3, -60], [-3, -61], [8, -58], [20, -44], [21, -38], [20, -36], [21, -37], [21, -37], [21, -37]],
    qa: [165, 201, 234, 249, 249, 264, 279, 279, 240, 201, 165, 150],
    fh: [[10, -31], [13, -34], [16, -38], [18, -40], [18, -41], [14, -36], [8, -30], [8, -30], [9, -31], [10, -31], [10, -31], [10, -31]], fhand: ['fist', 'open', 'open', 'open', 'open', 'open', 'fist', 'fist', 'fist', 'fist', 'fist', 'fist'],
    eye: [1, 1, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1], gl: [0, 0, 1, 2, 3, 3, 0, 0, 0, 0, 0, 0],
  },
  // the word: three signs written on the air before him, one after another, and held; then he strikes a line under
  // them and they are gone (to come down on whoever stood there)
  castWord: {
    hip: [[0, 0], [0, -1], [-1, -2], [-1, -2], [-1, -2], [-1, -2], [-1, -2], [-2, -2], [3, 2], [3, 2], [2, 1], [1, 0], [0, 0], [0, 0]],
    lean: [30, 18, 9, 6, 6, 6, 6, 0, 36, 36, 33, 30, 30, 30],
    head: ['down', 'up', 'up', 'up', 'up', 'up', 'up', 'up', 'level', 'down', 'down', 'down', 'down', 'down'],
    nh: [[15, -42], [13, -52], [11, -58], [16, -58], [19, -56], [17, -56], [17, -57], [5, -60], [22, -46], [21, -38], [20, -36], [21, -37], [21, -37], [21, -37]],
    qa: [165, 222, 291, 300, 309, 300, 300, 222, 291, 249, 201, 165, 150, 150],
    word: [0, 0, 1, 2, 3, 3, 3, 4, 0, 0, 0, 0, 0, 0], eye: [1, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1],
  },
  // the blot: he draws the quill across himself and the ink takes him: a standing blot, a puddle; then (somewhere
  // else: the controller moves him at key 5) strokes that draw him again, filled in, and left dripping and spent
  blot: {
    hip: [[0, 0], [0, 1], 0, 0, 0, 0, 0, [0, 2], [0, 4], [0, 1]],
    lean: [21, 27, 30, 30, 30, 30, 30, 33, 39, 33],
    head: ['level', 'down', 'down', 'down', 'down', 'down', 'down', 'level', 'down', 'down'],
    nh: [[-2, -44], [10, -26], 0, 0, 0, 0, 0, [20, -40], [20, -34], [21, -36]],
    qa: [222, 120, 162, 162, 162, 162, 162, 159, 147, 150],
    blot: [0, 1, 2, 3, 4, 5, 6, 7, 0, 0], eye: [2, 2, 2, 2, 2, 2, 2, 2, 1, 1], sm: [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  hurt: {
    hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [3, -6, 6, 21], head: ['up', 'up', 'level', 'down'],
    nh: [[16, -44], [17, -48], [16, -42], [15, -39]], qa: [150, 135, 150, 159], fh: [[-6, -32], [-9, -36], [-4, -32], [6, -31]], fhand: ['open', 'open', 'open', 'fist'], eye: [2, 2, 2, 1], spill: [1, 2, 0, 0],
    ff: [[-9, 0], [-11, 0], [-10, 0], [-8, 0]], nf: [[3, 2], [1, 0], [1, 0], [3, 0]],
  },
  // struck, his own ink runs out of him; he folds over the board, down to his knees, and under (the heap of the last
  // keys is drawn by heap())
  death: {
    hip: [[-3, 0], [-4, 1], [-3, 5], [-3, 10], [-2, 14], [-3, 17]],
    lean: [0, 9, 27, 42, 60, 78], head: ['up', 'up', 'down', 'down', 'down', 'down'],
    nh: [[14, -46], [10, -40], [8, -30], [10, -18], [14, -8], [18, -3]], qa: [150, 162, 174, 180, 171, 165], fh: [[-8, -34], [-4, -34], [2, -28], [6, -16], [12, -6], [16, -2]], fhand: ['open', 'open', 'open', 'open', 'open', 'open'],
    nf: [[2, 0], [1, 0], [3, 0], [-1, 0], [-7, 0], [-11, 0]], ff: [[-9, 0], [-9, 0], [-10, 0], [-12, 0], [-15, 0], [-18, 0]],
    eye: [2, 2, 1, 1, 1, 0], spill: [1, 2, 2, 1, 0, 0], pool: [0, 0, 1, 2, 3, 4], low: [0, 0, 0, 1, 1, 1],
  },
  jump: { hip: [[0, 5], [0, -2], [0, 0]], lean: [39, 18, 12], head: ['down', 'level', 'down'], nf: [[5, 0], [3, 5], [6, 2]], ff: [[-8, 0], [-7, 3], [-5, 5]], nh: [[15, -32], [13, -44], [12, -46]], qa: [156, 174, 186], fh: [[10, -27], [3, -32], [-4, -42]] },
  land: { hip: [[0, 6], [0, 2]], lean: [42, 33], head: ['down', 'down'], nf: [[6, 0], [5, 0]], ff: [[-9, 0], [-8, 0]], nh: [[16, -30], [15, -35]], qa: [150, 159], fh: [[11, -25], [10, -29]] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined || (v === 0 && (k === 'hip' || k === 'nh'))) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  p.flv = j;
  if (name === 'idle') {
    // he writes: the nib walks along the sheet; now and then he looks up, and the eye looks with him
    p.hip = [-2, -27 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.nh = [[21, -37], [23, -37], [24, -37], [23, -36], [21, -36], [23, -37], [24, -38], [23, -38]][j]; p.qa = [138, 141, 138, 135, 138, 141, 144, 141][j];
    p.head = j >= 5 && j <= 6 ? 'level' : 'down'; p.eye = [1, 1, 1, 1, 1, 2, 2, 1][j]; p.lean = [30, 30, 30, 33, 33, 27, 27, 30][j];
  } else if (name === 'walk') {
    const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 3 * STEP[q1], LIFT[q1]]; p.ff = [-3 + 3 * STEP[q2], LIFT[q2]];
    p.hip = [-1, -27 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 33; p.nh = [24, -40 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.qa = [138, 138, 141, 141, 138, 138, 135, 135][j];
    p.fh = [9 + [2, 1, 0, -1, -2, -1, 0, 1][j], -30]; p.lag = [2, 3, 2, 1, 2, 3, 2, 1][j]; p.head = 'level'; p.eye = 1 + (j === 3 ? 1 : 0);
  }
  return p;
}

// ---------------------------------------------------------------- the quill, in its own frame (its nib at s = 0)
function quill(L, JQ, wet) {
  const m = sculpt(L, JQ.pts([[9, -1], [13, -4.6], [20, -5.6], [27, -5], [32, -2.4], [34, 0.6], [31, 2.4], [24, 2.8], [16, 2.2], [9, 1]]), QUILL, { bevel: 1.6, base: 0.7, contrast: 0.5 });
  inlay(L, m, (M) => { for (const [s, t0, t1] of [[15, -5, -1.4], [21, -5.8, -2], [27, -5, -1.6], [19, 0.6, 2.6], [26, 0.6, 2.8]]) { const a = JQ.at(s, t0), b = JQ.at(s - 2, t1); M.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), QUILL[2]); } });   // the barbs' partings
  const a = JQ.at(2, 0), b = JQ.at(33, 0); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), PARCH[4]);                                  // the shaft
  L.poly(JQ.pts([[-1, 0], [3, -1.3], [4, 0], [3, 1.3]]), INK[1]); const n = JQ.at(-1, 0); if (wet) { L.rect(R(n[0]) - 1, R(n[1]), 2, 2, wet > 1 ? GLY[4] : INK[2]); }
}
// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(17, 0.5), shN = wT(16.5, -1.5), shF = wT(16, 2.5);
  const G0 = head(p.head, p.eye), hq = add(add(neck, dir(180 - p.lean), 2), [2, 0]), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1];
  const anch = { hood: W([hx + G0.tail[0], hy + G0.tail[1]]), scroll: wT(1, -9), horn: wT(0.4, 4.6) };
  const body = [p.hip[0] - 6, p.low ? -42 : -52, 16, p.low ? 42 : 52], eyeAt = (L, q) => { L.rect(R(q[0]) - 2, R(q[1]) - 2, 7, 5, INK[0]); L.rect(R(q[0]) - 1, R(q[1]) - 1, 5, 3, GLY[5]); L.rect(R(q[0]), R(q[1]), 2, 1, QUILL[5]); L.px(R(q[0]) + 3, R(q[1]), INK[0]); };
  // ---- the keys he is only ink
  if (p.blot >= 2 && p.blot <= 6) {
    const b = p.blot, c = P([0, 0]);
    st.part((L) => {
      if (b === 2) { blot(L, c[0], c[1], 9, 50, 3); blot(L, c[0] + 5, c[1] - 30, 8, 22, 8, false); eyeAt(L, [c[0] + 8, c[1] - 44]); }
      else if (b === 3) { blot(L, c[0], c[1], 15, 26, 5); eyeAt(L, [c[0] + 5, c[1] - 18]); }
      else if (b === 4) { blot(L, c[0], c[1] + 2, 19, 7, 6, false); eyeAt(L, [c[0] + 2, c[1] - 3]); }
      else if (b === 5) {
        // written again: the whole shape of him in wet ink, bent over where the board will be, the quill a stroke
        blot(L, c[0], c[1] + 2, 16, 6, 9, false);
        const m = new Img(L.w, L.h); m.poly([[-9, -1], [-10, -20], [-7, -34], [-1, -44], [5, -51], [12, -52], [17, -47], [16, -41], [12, -38], [24, -36], [25, -32], [10, -31], [9, -20], [8, -1]].map(P), INK[1]); m.poly([[22, -34], [31, -60], [34, -58], [25, -33]].map(P), INK[1]); inkFill(L, m);
        eyeAt(L, P([13, -45]));
      } else { blot(L, c[0] + 1, c[1], 9, 48, 12); blot(L, c[0] + 7, c[1] - 30, 9, 22, 14, false); eyeAt(L, P([13, -45])); }
    });
    if (b === 6) st.part((L) => quill(L, joint(P([14, -34]), 162, 3), 1));
    st.aim([0, -30]);
    return st.done({ body, keep: (c2) => GLOW.has(c2), anch: { hood: [-4, b === 4 ? -4 : -20], scroll: [-8, -4], horn: [4, -4] } });
  }
  const nib = add(p.nh, dir(p.qa), -4), JQ = joint(P(nib), p.qa, 3);
  const arm = (L, sh, hand, far, kind) => {
    const C = far ? ROBE_F : ROBE, el = ikp(sh, hand, 9, 9.5, 1).mid, d = sub(hand, el), l = hypot(d[0], d[1]) || 1, wr = add(hand, d, -2.5 / l);
    st.limb(L, sh, el, 3.5, 3.1, C, { belly: 0.1, bevel: 2.3, base: far ? 0.5 : 0.62, contrast: 0.56 });
    st.limb(L, el, wr, 2.9, 3.8, C, { belly: 0, bevel: 2.2, base: far ? 0.5 : 0.62, contrast: 0.56, cap: 0 });
    const cu = joint(P(wr), angOf(P(el), P(wr)), 3); L.poly(cu.pts([[-1, -3.8], [0.6, -3.8], [0.6, 3.8], [-1, 3.8]]), C[1]);
    st.stamp(L, kind === 'open' ? mk('open' + far, OPEN, SP(far ? dim(INKH, 1) : INKH)) : mk('fist' + far, FIST, SP(far ? dim(INKH, 1) : INKH)), kind === 'open' ? [2, 3] : [2, 2], hand);
  };
  const leg = (L, q, far) => {
    const S = far ? SKIN_F : SKIN, knee = [(p.hip[0] + q[0]) / 2 + 3, min(-4, max(-15, p.hip[1] + 12)) - q[1] * 0.4], an = [q[0] - 0.5, -3.5 - q[1]];
    st.limb(L, knee, an, 2.6, 2, S, { belly: 0.16, bevel: 1.6, base: far ? 0.45 : 0.58, contrast: 0.6 });
    st.stamp(L, mk('foot' + far, FOOT, SP(S)), [2, 3], [q[0], -q[1] - 0.01]);
    const c = P([q[0], -2.5 - q[1]]); L.rect(R(c[0]) - 1, R(c[1]), 4, 1, HIDE[far ? 1 : 2]);   // the sandal's strap
  };

  // ---- behind him: the far arm, the satchel of scrolls at his back
  st.part((L) => arm(L, shF, p.fh, 1, p.fhand));
  st.part((L) => {
    sculpt(L, JT.pts([[-1, -11], [8, -11.6], [9, -6], [-1, -5.4]]), HIDE, { bevel: 1.6, base: 0.56, contrast: 0.56 });
    for (const [s, t] of [[9, -10.4], [9.6, -7.6]]) { const q = JT.at(s, t); L.rect(R(q[0]) - 1, R(q[1]) - 2, 3, 4, PARCH[4]); L.rect(R(q[0]) - 1, R(q[1]) - 2, 3, 1, PARCH[5]); L.px(R(q[0]), R(q[1]), PARCH[2]); }
    const bq = JT.at(4, -8.6); L.rect(R(bq[0]), R(bq[1]), 2, 2, BRASS[5]);
  }, { sep: HIDE[0] });
  // ---- bare shins; the robe's skirt to the shin, patched, its hem lagging behind his stride
  st.part((L) => { leg(L, p.ff, 1); leg(L, p.nf, 0); }, { sep: SKIN[0] });
  const xb = min(p.nf[0], p.ff[0]) - 5 - (p.lag || 0), xf = max(p.nf[0], p.ff[0]) + 3.5 - (p.lag || 0) * 0.5, hemY = min(-7, p.hip[1] + 19) - max(p.nf[1], p.ff[1]) * 0.4;
  st.part((L) => {
    const m = drape(L, [-6, -3, 0, 3, 5.6].map((t) => JT.at(1, t)), [0, 1, 2, 3, 4].map((i) => P([xb + ((xf - xb) * i) / 4, hemY - (i === 1 || i === 3 ? 1 : 0)])), ROBE, { folds: 4, depth: 0.36, base: 0.56, rag: 2, phase: name === 'walk' ? j * 0.25 : 0 });
    inlay(L, m, (M) => { const q = P([p.hip[0] - 3, p.hip[1] + 9]); M.rect(R(q[0]), R(q[1]), 4, 4, HOOD[3]); M.rect(R(q[0]), R(q[1]), 4, 1, HOOD[4]); const s = P([xf - 4, hemY - 4]); M.rect(R(s[0]), R(s[1]), 2, 3, INK[1]); M.px(R(s[0]) - 1, R(s[1]) + 1, INK[1]); });   // a patch, an ink stain
  }, { sep: ROBE[0] });
  // ---- the trunk bent double, the cord at its waist, the dark cape over the shoulders
  st.part((L) => {
    const m = sculpt(L, JT.pts([[0, -6], [6, -6.8], [12, -7.6], [16, -6], [18.5, -2], [18.5, 3], [15, 5.4], [8, 5.2], [0, 5.6], [-1.5, 0]]), ROBE, { bevel: 4, base: 0.6, contrast: 0.58 });
    inlay(L, m, (M) => { M.poly(JT.pts([[-0.2, -7], [1.8, -7], [1.8, 7], [-0.2, 7]]), (x2, y2) => HIDE[JT.st(x2, y2)[0] > 1 ? 3 : 1]); });
    sculpt(L, JT.pts([[11.4, -8.4], [16, -8.6], [19.6, -5], [20, 2], [18, 6.4], [13.6, 7.2], [12, 4], [13, -2], [11, -5]]), HOOD, { bevel: 2.2, base: 0.6, contrast: 0.56 });
  }, { sep: ROBE[0] });
  // ---- the writing-board hung at his chest (it hangs level whatever he does), its sheet, a few bright signs on it
  const bq = wT(9.5, 6);
  st.part((L) => {
    const a = P([bq[0] - 2, bq[1]]), x = R(a[0]), y = R(a[1]);
    L.line(R(P(neck)[0]) + 2, R(P(neck)[1]) + 2, x + 3, y, HIDE[1]); L.line(R(P(neck)[0]) + 4, R(P(neck)[1]) + 1, x + 13, y, HIDE[2]);   // its straps
    L.poly([[x, y], [x + 19, y - 1], [x + 20, y + 1], [x + 19, y + 3], [x + 1, y + 3]], WOOD[2]); L.rect(x + 1, y, 18, 1, WOOD[4]); L.rect(x + 1, y + 3, 18, 1, WOOD[0]);
    L.poly([[x + 2, y - 1], [x + 15, y - 2], [x + 16, y], [x + 3, y]], PARCH[4]); L.rect(x + 3, y - 2, 11, 1, PARCH[5]);
    for (const [dx, c] of [[4, 4], [7, 3], [11, 4]]) L.rect(x + dx, y - 1, 2, 1, GLY[c]);
    L.rect(x + 17, y - 3, 3, 3, INK[1]); L.rect(x + 17, y - 3, 2, 1, GLY[3]);   // the ink-pot set in its corner
  }, { sep: WOOD[0] });
  // ---- the head in its hood
  st.part((L) => { L.blit(G0, hx, hy); }, { sep: HOOD[0] });
  // ---- the quill, the near arm over it
  st.part((L) => quill(L, JQ, p.gl ? 2 : 1), { sep: QUILL[0] });
  st.part((L) => arm(L, shN, p.nh, 0, 'fist'), { sep: ROBE[0] });

  // ---- the moves' own
  let tip = nib;
  if (p.gl) st.part((L) => { const q = P(add(nib, dir(p.qa), -5)), g = sign(j, p.gl > 2 ? 1 : 0); if (p.gl === 1) { L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 3, GLY[3]); L.px(R(q[0]), R(q[1]), GLY[5]); } else L.blit(g, R(q[0]) - 3, R(q[1]) - 3); });
  if (name === 'cast') { if (j === 6) st.under((L) => smear(L, [[-6, -62], [4, -66], [14, -60], [21, -48]].map(P), 7, SMEAR, { side: -1 })); tip = add(nib, dir(p.qa), -5); }
  const WORD = [[17, -72], [31, -73], [45, -71]];
  if (p.word) st.part((L) => {
    if (p.word === 4) { for (const q of WORD) { const a = P(q); L.rect(R(a[0]) - 3, R(a[1]), 7, 1, GLY[5]); L.rect(R(a[0]), R(a[1]) - 3, 1, 7, GLY[5]); L.px(R(a[0]) - 2, R(a[1]) - 2, GLY[4]); L.px(R(a[0]) + 2, R(a[1]) + 2, GLY[4]); } return; }
    WORD.forEach((q, i) => { if (i >= p.word) return; const a = P(q), g = bigSign(i + 1, j >= 6 ? 2 : i === p.word - 1 || j >= 5 ? 1 : 0); L.blit(g, R(a[0]) - 6, R(a[1]) - 6); });
    if (j >= 5) { const a = P([WORD[0][0] - 7, WORD[0][1] + 9]), b = P([WORD[2][0] + 7, WORD[2][1] + 10]); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), GLY[j >= 6 ? 5 : 3]); L.line(R(a[0]), R(a[1]) + 1, R(b[0]), R(b[1]) + 1, GLY[j >= 6 ? 4 : 2]); }
  });
  if (name === 'castWord') { tip = WORD[1]; if (j === 8) st.under((L) => smear(L, [[4, -64], [14, -62], [21, -56], [23, -46]].map(P), 8, SMEAR, { side: -1 })); }
  if (p.sm) st.under((L) => smear(L, [[20, -40], [10, -46], [2, -46], [-4, -42]].map(P), 6, [INK[1], INK[2], INK[3], GLY[2]], { side: 1 }));
  if (p.blot === 1) st.part((L) => { const c = P([p.hip[0] + 4, 0]); blot(L, c[0], c[1] - 14, 9, 22, 4); blot(L, c[0] - 3, c[1] - 2, 7, 12, 6, false); });
  if (p.blot === 7) st.part((L) => { const c = P([p.hip[0] + 2, 0]); blot(L, c[0], c[1] + 2, 14, 5, 11, false); spots(L, [c[0] + 2, c[1] - 26], 7, 5, 16); });
  if (p.spill) st.part((L) => spots(L, P(add(nib, [2, 2])), 3 + p.spill * 2, j, 7 + p.spill * 4));
  if (p.pool) st.under((L) => { const c = P([p.hip[0] + 2, 0]); blot(L, c[0], c[1] + 2, [0, 9, 15, 20, 24][p.pool], 5, 2, false); });
  st.aim(tip);
  return st.done({ body, keep: (c) => GLOW.has(c), anch });
}
// the end of him: the robe a low heap in a pool of his ink, the board fallen across it, the quill standing in it
function heap(st, f) {
  const { P } = st, j = f.j, k = j - 6, h = [9, 8, 7, 7][k];
  st.under((L) => { const c = P([0, 0]); blot(L, c[0], c[1] + 2, [26, 29, 31, 32][k], 5, 2, false); });
  st.part((L) => {
    const m = sculpt(L, [[-19, -1], [-17, -h * 0.5], [-10, -h], [-1, -h * 0.9], [7, -h * 0.55], [13, -3], [16, -1]].map(P), ROBE, { bevel: 3, base: 0.52, contrast: 0.6 });
    inlay(L, m, (M) => { M.poly([[-16, -h * 0.5], [-10, -h], [-3, -h * 0.9], [-6, -h * 0.4], [-13, -2]].map(P), HOOD[3]); M.poly([[-14, -h * 0.6], [-10, -h], [-6, -h * 0.9], [-9, -h * 0.5]].map(P), HOOD[4]); });
    for (const [x, y] of [[0, -h * 0.5], [6, -h * 0.35]]) { const q = P([x, y]); L.rect(R(q[0]), R(q[1]), 4, 1, ROBE[1]); L.rect(R(q[0]) + 1, R(q[1]) + 1, 4, 1, ROBE[4]); }
  }, { sep: ROBE[0] });
  // the board, tipped against the heap, its sheet still on it
  st.part((L) => {
    const a = P([6, -h + 1]), x = R(a[0]), y = R(a[1]);
    L.poly([[x, y], [x + 16, y + 4], [x + 16, y + 7], [x, y + 3]], WOOD[2]); L.line(x, y, x + 16, y + 4, WOOD[4]); L.line(x, y + 3, x + 16, y + 7, WOOD[0]);
    L.poly([[x + 2, y], [x + 13, y + 2], [x + 13, y + 4], [x + 2, y + 2]], PARCH[4]); L.line(x + 2, y, x + 13, y + 2, PARCH[5]);
    for (const [dx, dy, c] of [[4, 1, 4], [7, 2, 3], [10, 3, k < 3 ? 4 : 3]]) L.rect(x + dx, y + dy, 2, 1, GLY[c]);
  }, { sep: WOOD[0] });
  st.part((L) => quill(L, joint(P([-7, -h + 2]), [165, 171, 174, 174][k], 3), 1), { sep: QUILL[0] });
  // the blindfold, come off; the eye on it going out
  st.part((L) => { const q = P([-18, -3]), x = R(q[0]), y = R(q[1]); L.rect(x - 6, y, 13, 2, PARCH[3]); L.rect(x - 6, y, 13, 1, PARCH[5]); L.rect(x - 1, y - 1, 4, 3, INK[0]); L.rect(x, y, 2, 1, k < 2 ? GLY[5] : k < 3 ? GLY[3] : INK[3]); });
  return st.done({ body: [-12, -12, 24, 12], keep: (c) => GLOW.has(c), anch: { hood: [-12, -6], scroll: [-16, -3], horn: [10, -3] } });
}

// ---------------------------------------------------------------- his missiles
// a sign in the air, its halo; the word come down as a block (whole, and broken where it fell)
function signs() { return [0, 1, 2, 3].map((i) => { const g = sign(i, 1), im = new Img(13, 13); im.blit(g, 3, 3); im.outline(GLY[2]); im.outline(GLY[0]); return { img: im, ox: 6, oy: 6 }; }); }
function words() {
  return [0, 1].map((b) => {
    const im = new Img(46, 20), top = b ? 6 : 2;
    const edge = b ? [[2, 17], [3, 9], [9, 6], [16, 8], [20, 5], [22, 9], [26, 6], [34, 7], [42, 9], [44, 17]] : [[2, 16], [1, 6], [4, 3], [13, 2], [22, 3], [33, 2], [41, 3], [45, 7], [44, 16], [30, 17], [14, 17]];
    const m = new Img(46, 20); m.poly(edge, INK[1]);
    for (let y = 0; y < 20; y++) for (let x = 0; x < 46; x++) if (m.a(x, y)) im.px(x, y, !m.a(x - 1, y) || !m.a(x, y - 1) ? GLY[2] : !m.a(x + 1, y) || !m.a(x, y + 1) ? INK[0] : y < top + 3 ? INK[3] : INK[2]);
    [0, 1, 2].forEach((i) => { if (b && i === 1) return; im.blit(sign(i + 1, b ? 0 : 1), 6 + i * 13, b ? 9 : 6); });
    if (b) { im.line(20, 5, 23, 12, INK[0]); im.line(23, 12, 21, 17, INK[0]); }
    im.outline(INK[0]); return { img: im, ox: 23, oy: 17 };
  });
}
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 8, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      cast: C('cast', 12, [3, 3, 4, 9, 9, 3, 3, 3, 4, 4, 4, 4], { ev: { 6: 'glyph' } }),
      castWord: C('castWord', 14, [3, 3, 6, 6, 6, 8, 8, 4, 3, 4, 4, 4, 4, 4], { ev: { 7: 'word' } }),
      blot: C('blot', 10, [3, 4, 4, 4, 6, 5, 5, 5, 8, 8], { ev: { 5: 'write' } }),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: { glyph: signs(), word: words() },
  };
}

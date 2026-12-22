// The Undertow Maiden (Black Procession 7, the Drowned Aqueduct). A drowned bride standing in a puddle of her own: a
// slender corpse-blue woman in a rotted ivory gown, torn up the front to the knee and dragging a soaked train gone
// green with weed, a tarnished gold girdle, a broken string of pearls, a veil comb in black wet hair that hides half
// her face, one cold light of an eye, and fingers too long. Her hair is her weapon: it stands up off her head in
// locks that end in hooks, and the water she stands in answers her.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap.
// The long strands of her hair and the veil's tatters are cloth the game hangs on her (src/foes/procession_arts/p07.js):
// this painter gives their hoists (anch). The locks she strikes with are painted, since the blow lies along them.
import { stage, joint, sculpt, smear, lathe, angOf, ikp, add, sub, dir, mix, dim, key, grid, Img, R, sin, cos, abs, min, max, PI, hypot, lerp, hash, clamp, LIGHT, PAL } from './_stage.mjs';
import { ribbon } from '../../../rig.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first Drowned Bride leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_DEAD: D, FOES_ELEMENTS: E, ENV } = PAL;
const SK = E.drown, GOWN = D.porcelain, STAIN = E.gill, HAIR = E.raven, KELP = E.kelp, GOLD = ENV.gold, WAT = E.water, SOUL = D.soul;
const SK_F = dim(SK, 1), HAIR_F = dim(HAIR, 1);
const SMEAR = [WAT[1], WAT[2], WAT[3], WAT[4]];

// the moves she adds to the roster's three (grasp, breach, tress): the undertow (she calls the water in), the
// drowning bubble, and her ward: she goes down into her puddle and comes up somewhere else
export const plan = {
  classes: { undertow: 'chant', bubble: 'chant' },
  distances: { undertow: 0, bubble: 0 },
  clips(make) { make('sink', 9, [3, 3, 3, 5, 5, 4, 3, 3, 4], (j) => ({ sinks: [0.2, 0.55, 0.85, 1, 1, 0.72, 0.4, 0.12, 0][j] })); },
};

// ---------------------------------------------------------------- her head, pixelled by hand at three tilts
// a-f hair (f the wet sheen), 1-5 skin, k the dark of a socket or a mouth, g h w the eye's light, x y z the comb
const HP = { a: HAIR[0], b: HAIR[1], c: HAIR[2], d: HAIR[3], e: HAIR[4], f: HAIR[5], 1: SK[1], 2: SK[2], 3: SK[3], 4: SK[4], 5: SK[5], k: SK[0], g: SOUL[3], h: SOUL[4], w: SOUL[5], x: GOLD[2], y: GOLD[3], z: GOLD[4] };
// pivot: where the neck holds it; comb, nape, lock: where the veil, the back hair and the lock over her shoulder hang; eye
const HEADS = {
  fwd: { pivot: [8, 14], comb: [3, 3], nape: [3, 14], lock: [9, 14], eye: [12, 7], crown: [5, 2], px: `
    ...y.y.y.......
    ..xyzyzydee....
    .xyzyxyeeeedc..
    ..cdxeeffffedc.
    .cdeeffffeeedd.
    .cdeffeeeddc344
    bcdefeeddckkk34
    bcdeeeddcd3kgw4
    bcdeedddcdc2k345
    bcdeeddccdc23445
    bcdedddcbdc2334.
    bcdeddcbbdc3kk3.
    .bcdedcbbdcc334.
    .bcdedcb.dc.23..
    .bcdedcb.dc.....
    ..bcdcb...c.....` },
  down: { pivot: [7, 12], comb: [3, 2], nape: [2, 12], lock: [11, 15], eye: [12, 9], crown: [5, 1], px: `
    ...y.y.y.......
    ..xyzyzybc.....
    .xyzyxydddcc...
    .bcxdeeffeddc..
    abcdeeffeedddc.
    abcdeeeeeddddc.
    abcddeeedddcdc.
    abcdddddddcbdc4
    .abcdddccbbdc34
    .abcddccbadckh4
    ..abcccbaadc34.
    ..abccba.adc3..
    ...abcba..dc...
    ...abba...dc...
    ..........dc...
    ..........c....` },
  back: { pivot: [9, 13], comb: [2, 7], nape: [1, 12], lock: [3, 14], eye: [12, 3], crown: [3, 5], px: `
    ...........45..
    .........c4455.
    .......bcd3445.
    .....bcdddkhw4.
    ....bcdeed3445.
    .y.bcdeffdc45..
    y.ybdeffedc3kk4
    zyxydeeeddc3kk3
    yzyxdddddcc2334
    xyxdddddccb233.
    .bcdddccbba23..
    abcddccbba.22..
    abcdccba...2...
    .abccba........
    .abcba.........
    ..aba..........` },
};
const cache = new Map();
const made = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };

// ---------------------------------------------------------------- her missiles
// the drowning bubble: a skin of water with a coil of her hair shut inside it, wobbling as it drifts; swollen, it is
// about to burst. And a thrown drop (the old `shot`, and what a burst bubble scatters)
function bubble(rx, ry, v, hot) {
  const im = new Img(27, 27), cx = 13, cy = 13;
  im.ellipse(cx, cy, rx, ry, (x, y, u, w) => { const d = hypot(u, w), up = -(u * 0.6 + w * 0.8); return d > 0.8 ? (up > 0.25 ? WAT[4] : up < -0.45 ? WAT[2] : WAT[3]) : up < -0.3 && d > 0.5 ? WAT[2] : hot ? WAT[2] : WAT[1]; });
  // the light on its shoulder, the coil of hair inside
  im.rect(cx - R(rx * 0.55), cy - R(ry * 0.6), 3, 2, 0xffffffff); im.rect(cx - R(rx * 0.55) - 1, cy - R(ry * 0.6) + 2, 1, 2, WAT[4]);
  const coil = [[[0, -2], [1, -2], [2, -1], [2, 0], [1, 1], [0, 1], [-1, 2], [-1, 3], [0, 4], [1, 4]], [[1, -2], [2, -1], [1, 0], [0, 0], [-1, 1], [0, 2], [1, 3], [2, 3], [0, -2], [-1, 2]], [[0, -2], [-1, -1], [0, 0], [1, 0], [2, 1], [1, 2], [0, 3], [-1, 3], [1, -2], [2, 2]]][v % 3];
  for (const [dx, dy] of coil) { im.px(cx + dx, cy + dy, HAIR[1]); im.px(cx + dx + 1, cy + dy, HAIR[3]); }
  // two small ones in tow
  const tx = cx - R(rx) - 3 - (v & 1), ty = cy + 3 - (v % 3); im.rect(tx, ty, 2, 2, WAT[3]); im.px(tx, ty, WAT[4]); if (v & 1) { im.rect(tx - 3, ty - 4, 2, 1, WAT[3]); im.px(tx - 3, ty - 3, WAT[2]); }
  im.outline(PAL.INK); return im;
}
const DROPS = [`
  ...........
  ..a...bcc..
  .aabbccddc.
  ..abbccdwc.
  ...a..bcc..
  ...........`, `
  ...........
  .a....bcc..
  ..abbccddc.
  .aabbccdwc.
  ..a...bcc..
  ...........`, `
  ...........
  ...a..bcc..
  .aabbccddc.
  ..abbccdwc.
  .a....bcc..
  ...........`];
export function props(atlas) {
  [[7, 7], [7.6, 6.4], [7, 7], [6.4, 7.6]].forEach(([rx, ry], i) => atlas.add('bub' + i, bubble(rx, ry, i, false), { ox: 13, oy: 13 }));
  [[8.6, 8.6], [9.4, 9.4]].forEach(([rx, ry], i) => atlas.add('swell' + i, bubble(rx, ry, i, true), { ox: 13, oy: 13 }));
  DROPS.forEach((px, i) => { const g = grid(px, { a: WAT[1], b: WAT[2], c: WAT[3], d: WAT[4], w: 0xffffffff }), im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1); im.outline(PAL.INK); atlas.add('drop' + i, im, { ox: 7, oy: 4 }); atlas.add('shot' + i, im, { ox: 7, oy: 4 }); });
}

// ---------------------------------------------------------------- small parts
// a smooth run through control points (frame px)
function curve(pts, n = 7) {
  const out = [], q = (i) => pts[clamp(i, 0, pts.length - 1)];
  for (let i = 0; i + 1 < pts.length; i++) for (let k = 0; k < n; k++) {
    const t = k / n, a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2), t2 = t * t, t3 = t2 * t;
    out.push([0, 1].map((m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t2 + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t3)));
  }
  out.push(pts[pts.length - 1]); return out;
}
// a lock of wet hair through points (frame px), w0 wide at its root: a lit edge, a dark belly, dashes of wet sheen
// along it, and a hook of three tines at its end (`claw`: +1 / -1, the side they curl to)
function lock(L, pts, w0, o = {}) {
  const Rp = o.far ? HAIR_F : HAIR, C = curve(pts, 7), n = C.length - 1, W = C.map((_, i) => max(o.tip ?? 1.6, w0 * 1.4 * (1 - 0.7 * (i / n) ** 1.7) * min(1, 0.45 + (i / n) * 5)));
  ribbon(L, C, W, (s, u, x, y, nx, ny) => { const up = -s * ny * 0.85 + s * nx * 0.35; return up > 0.62 ? ((u + (o.ph || 0)) % 17 < 5 ? SK[4] : Rp[5]) : up > 0.3 ? Rp[5] : up < -0.55 ? Rp[1] : up < -0.1 ? Rp[2] : Rp[3]; });
  if (!o.claw) return C[n];
  const tip = C[n], a0 = angOf(C[n - 3], tip);
  for (const [da, l1, l2] of [[-34, 4, 4.4], [2, 5, 4.6], [36, 4, 4]]) { const k1 = add(tip, dir(a0 + da), l1), k2 = add(k1, dir(a0 + da - o.claw * 62), l2); ribbon(L, [tip, k1, k2], [3.4, 2.6, 1.6], (s) => (s * o.claw < -0.2 ? SK[5] : SK[4])); } const pm = add(tip, dir(a0), 1); L.rect(R(pm[0]) - 2, R(pm[1]) - 2, 4, 4, SK[3]); L.rect(R(pm[0]) - 1, R(pm[1]) - 2, 2, 2, SK[4]);
  return tip;
}
// her hand at the end of an arm (frame px, the arm's rig angle): a narrow palm, four fingers a joint too long, a thumb
const FINGERS = {
  hang: [[8, 3.4, 26, 3], [2, 3.8, 30, 3.4], [-5, 3.8, 34, 3], [-12, 3, 40, 2.6]],
  claw: [[36, 4.5, 40, 4], [14, 5, 42, 4.6], [-8, 5, 46, 4.6], [-30, 4.5, 52, 4]],
  curl: [[12, 3.5, 80, 3], [4, 4, 84, 3.5], [-6, 4, 88, 3], [-14, 3, 90, 2.6]],
  shut: [[8, 2.6, 125, 2.6], [0, 3, 130, 2.6], [-8, 3, 130, 2.6], [-14, 2.6, 130, 2]],
  open: [[26, 4.5, 0, 4.5], [9, 5.5, 0, 5], [-8, 5.5, 0, 5], [-25, 4.5, 0, 4.5]],
  cup: [[18, 4, 55, 3.5], [6, 4.5, 58, 4], [-6, 4.5, 60, 4], [-18, 3.5, 62, 3]],
};
function hand(L, q, ang, kind, far) {
  const K = far ? SK_F : SK, J = joint(q, ang, 5), F = FINGERS[kind] || FINGERS.hang;
  L.poly(J.pts([[-0.6, -1.6], [2.6, -2.2], [4.2, -1.2], [4.2, 1.4], [2.6, 2.2], [-0.6, 1.6]]), (x, y) => (J.st(x, y)[1] * (J.n[1] > 0 ? 1 : -1) < -0.4 ? K[4] : K[3]));
  F.forEach(([a0, l1, bend, l2], i) => {
    const b = J.at(3.6, [-1.6, -0.6, 0.5, 1.6][i]), k1 = add(b, dir(J.a + a0), l1), tip = add(k1, dir(J.a + a0 - bend), l2);
    L.line(b[0], b[1], k1[0], k1[1], K[3]); L.line(k1[0], k1[1], tip[0], tip[1], K[far ? 3 : 4]);
  });
  const tb = J.at(1.2, -1.8), tk = add(tb, dir(J.a + 62), 3.4), tt = add(tk, dir(J.a + 20), 2.6); L.line(tb[0], tb[1], tk[0], tk[1], K[3]); L.line(tk[0], tk[1], tt[0], tt[1], K[4]);
}
// a strand of weed through points (frame px): a dark stem, leaves in pairs of pixels to either side of it
function weed(L, pts, seed = 0) {
  const C = curve(pts, 5);
  C.forEach((q, i) => { const x = R(q[0]), y = R(q[1]); L.rect(x, y, 2, 1, KELP[2]); L.px(x, y, KELP[3]); if (i % 6 === 2 + (seed & 1)) { const s = (i / 6) & 1 ? 1 : -1; L.rect(x + (s > 0 ? 2 : -2), y, 2, 2, KELP[3]); L.px(x + (s > 0 ? 3 : -2), y, KELP[4]); } });
}
// drops thrown off something wet: clusters of two and three pixels about q (frame px), spread r
function spray(L, q, r, seed, n0 = 6, up = 1) { const n = Math.ceil(n0 * 0.6);
  for (let i = 0; i < n; i++) { const a = hash(i, seed, 1) * PI, d = r * (0.45 + hash(i, seed, 2) * 0.6), x = R(q[0] + cos(a) * d), y = R(q[1] - sin(a) * d * up), big = hash(i, seed, 3) > 0.5; L.rect(x, y, big ? 3 : 2, 2, WAT[3]); L.rect(x, y, 2, 1, WAT[4]); }
}
// a hill of water standing on the floor (world, not hers): back and front feet, its height; foam along the crest
function surge(st, L, cx, h, wb, wf, seed) {
  const pts = [[cx - wb, 0], [cx - wb * 0.62, -h * 0.3], [cx - wb * 0.25, -h * 0.76], [cx + wf * 0.1, -h], [cx + wf * 0.55, -h * 0.94], [cx + wf * 0.95, -h * 0.66], [cx + wf * 0.72, -h * 0.5], [cx + wf * 0.94, -h * 0.24], [cx + wf * 1.12, 0]];
  const m = sculpt(L, pts.map(st.P), WAT, { bevel: 4, base: 0.44, contrast: 0.56, fn: (x, y, v) => v + (hash(x >> 2, (y + (x >> 1)) >> 1, seed) < 0.3 ? 0.14 : 0) });
  // foam: the top of each column, in runs
  for (let x = 0; x < L.w; x++) for (let y = 0; y < L.h; y++) if (m.a(x, y)) { if (hash(x >> 1, seed, 5) < 0.72) { L.px(x, y, WAT[4]); if (hash(x >> 2, seed, 6) < 0.4) L.px(x, y, 0xffffffff); } break; }
  spray(L, st.P([cx + wf * 0.9, -h * 0.8]), h * 0.5, seed, 7); spray(L, st.P([cx - wb * 0.5, -h * 0.6]), h * 0.36, seed + 3, 4);
}

// ---------------------------------------------------------------- the pose of a key
const REST = { na: [13, -28], fa: [15, -37] };
const mv = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 5, 2];
function pose(f) {
  const { name, j } = f, T = (keys) => key(keys, j);
  const p = { hip: [-3, -30], lean: 18, head: 'fwd', hd: [1, 1], br: 0, na: REST.na, nk: 'hang', fa: REST.fa, fk: 'curl', nf: [3, 0], ff: [-6, 0], sk: 0, train: 0, sink: 0, eye: 1, pud: 15, ph: j, splash: 0, locks: [], air: false, hank: 0, drip: -1, reach: null, under: false };
  if (name === 'idle') {
    p.br = [0, 0, 1, 1, 1, 0, 0, 0][j]; p.lean = 21; p.hd = [2, 2]; p.fa = [[13, -37], [13, -37], [14, -38], [15, -39], [15, -39], [14, -38], [13, -37], [13, -37]][j];
    p.fk = ['curl', 'curl', 'cup', 'claw', 'claw', 'cup', 'curl', 'curl'][j]; p.eye = [1, 1, 2, 2, 1, 1, 2, 1][j]; p.hank = [0, 0, 0, 1, 1, 1, 0, 0][j]; p.drip = j; p.sk = [0, 0, 0, 1, 1, 1, 0, 0][j];
  } else if (f.walk) {
    const qn = j, qf = (j + 4) % 8, b = R(f.bob);
    p.nf = [2 + STEP[qn] * f.stride, LIFT[qn]]; p.ff = [-3 + STEP[qf] * f.stride, LIFT[qf]];
    p.hip = [-2, -29 - b]; p.lean = 18; p.na = [5 - STEP[qn] * 2.2, -27 - b]; p.fa = [15 + [0, 1, 1, 0, 0, -1, -1, 0][j], -39 - b]; p.fk = 'claw';
    p.sk = 3 + [1, 0, -1, 0, 1, 0, -1, 0][j]; p.train = 4; p.hank = 2 + [0, 1, 1, 0, 0, 1, 1, 0][j]; p.eye = 1 + (j & 1); p.pud = 17; p.wake = 1;
  } else if (name === 'hurt') {
    const h = f.hurt;
    p.hip = [-3 - R(5 * h), -30 + R(2 * h)]; p.lean = 18 - R(30 * h); p.head = h > 0.5 ? 'back' : 'fwd'; p.na = mv(REST.na, [12, -54], h); p.nk = 'claw'; p.fa = mv(REST.fa, [2, -62], h); p.fk = 'claw';
    p.sk = -5 * h; p.eye = 3; p.splash = h > 0.5 ? 2 : 1; p.hank = -3 * h; p.ff = [-6 - R(4 * h), h > 0.8 ? 2 : 0];
  } else if (name === 'dodge') {
    const d = f.dodge;
    p.sink = R(22 * d); p.lean = 18 - R(24 * d); p.na = mv(REST.na, [-6, -38], d); p.nk = 'claw'; p.fa = mv(REST.fa, [17, -46], d); p.fk = 'open'; p.sk = -6 * d; p.pud = 15 + R(10 * d); p.splash = d > 0.3 ? 1 : 0; p.wake = -1; p.eye = 2; p.hank = -2 * d;
  } else if (name === 'death') {
    // struck, she arches and claws at the air; the water she stands in takes her back, the hand last
    p.sink = [0, 0, 5, 14, 26, 40, 54, 66, 76, 84][j]; p.lean = [-12, -18, -18, -14, -9, -6, -3, 0, 0, 0][j]; p.head = j < 7 ? 'back' : 'down';
    const up = [[10, -56], [9, -64], [8, -68], [7, -68], [6, -66], [6, -64], [5, -62], [5, -60], [5, -60], [5, -60]][j]; p.na = [up[0], up[1] - 0]; p.nk = ['claw', 'claw', 'open', 'open', 'claw', 'claw', 'claw', 'curl', 'shut', 'shut'][j];
    p.fa = [[2, -60], [-2, -64], [-4, -58], [-6, -50], [-6, -44], [-4, -40], [0, -40], [0, -40], [0, -40], [0, -40]][j]; p.fk = 'claw';
    p.hip = [[-6, -29], [-7, -29], [-7, -30], [-6, -30], [-5, -30], [-4, -30], [-4, -30], [-4, -30], [-4, -30], [-4, -30]][j];
    p.pud = [17, 20, 24, 28, 31, 33, 33, 30, 27, 23][j]; p.splash = [2, 1, 1, 2, 2, 1, 1, 0, 0, 0][j]; p.eye = [3, 3, 2, 2, 2, 1, 1, 0, 0, 0][j]; p.sk = [-4, -6, -3, 0, 0, 0, 0, 0, 0, 0][j]; p.hank = -2; p.gone = j >= 8 ? j - 7 : 0;
  } else if (name === 'sink') {
    const s = f.sinks, rise = j >= 5;
    p.sink = R(78 * s); p.lean = 18 - R(8 * s); p.head = s > 0.3 && !rise ? 'down' : 'fwd'; p.na = mv(REST.na, [7, -41], min(1, s * 2)); p.nk = 'shut'; p.fa = mv(REST.fa, [5, -45], min(1, s * 2)); p.fk = 'shut';
    p.pud = 15 + R(12 * sin(s * PI * 0.5)); p.splash = j === 2 || j === 5 ? 2 : j === 1 || j === 6 ? 1 : 0; p.eye = rise ? 3 : 1; p.under = s >= 1; p.slick = j === 3 ? 2 : j === 4 ? 1 : 0; p.sk = rise ? 3 : -3;
  } else if (name === 'grasp') {
    // she rears, her hands cocked at her shoulders and two locks standing over her like snakes; then all of it goes
    // out at him at once, the locks closing on him like a pincer
    p.hip = [T([[0, -3], [3, -7], [4, -8], [6, 4], [8, 5], [10, 2], [13, -3]]), T([[0, -30], [4, -30], [6, -28], [8, -28], [13, -30]])];
    p.lean = T([[0, 18], [2, -3], [4, -9], [5, 15], [6, 39], [8, 42], [10, 27], [13, 18]]);
    p.nf = [T([[0, 3], [4, 3], [6, 12], [9, 12], [12, 4], [13, 3]]), j === 5 ? 3 : j === 11 ? 2 : 0]; p.ff = [T([[0, -6], [9, -6], [11, -3], [13, -6]]), j === 10 ? 2 : 0];
    p.na = T([[0, REST.na], [2, [-3, -45]], [4, [-7, -50]], [5, [12, -44]], [6, [31, -33]], [8, [34, -32]], [10, [22, -29]], [13, REST.na]]); p.nk = j < 1 || j > 11 ? 'hang' : j >= 8 && j <= 9 ? 'shut' : 'claw';
    p.fa = T([[0, REST.fa], [2, [3, -55]], [4, [0, -60]], [5, [16, -50]], [6, [34, -40]], [8, [36, -38]], [10, [24, -36]], [13, REST.fa]]); p.fk = j < 1 || j > 11 ? 'curl' : j >= 8 && j <= 9 ? 'shut' : 'claw';
    p.head = j >= 2 && j <= 4 ? 'back' : j >= 6 && j <= 9 ? 'down' : 'fwd'; p.eye = j >= 2 && j <= 8 ? 3 : 2; p.sk = T([[0, 0], [3, -3], [5, 0], [6, 6], [8, 4], [13, 0]]); p.train = T([[0, 0], [6, 5], [9, 3], [13, 0]]); p.hank = p.sk;
    if (j >= 1 && j <= 12) p.locks = [
      { root: 'crown', w: 5, claw: -1, pts: [T([[1, [-2, -72]], [3, [-6, -84]], [4, [-7, -86]], [5, [12, -80]], [6, [30, -60]], [8, [34, -54]], [10, [22, -60]], [12, [8, -66]]]), T([[1, [1, -78]], [3, [8, -98]], [4, [10, -100]], [5, [34, -76]], [6, [58, -45]], [8, [61, -38]], [10, [40, -46]], [12, [12, -62]]])] },
      { root: 'nape', w: 5, claw: 1, pts: [T([[1, [-10, -64]], [3, [-17, -76]], [4, [-18, -78]], [5, [-8, -44]], [6, [20, -22]], [8, [25, -22]], [10, [10, -30]], [12, [-4, -44]]]), T([[1, [-9, -72]], [3, [-10, -92]], [4, [-9, -94]], [5, [18, -34]], [6, [56, -24]], [8, [61, -30]], [10, [34, -28]], [12, [2, -40]]])] }];
    p.splash = j === 6 ? 1 : 0;
  } else if (name === 'breach') {
    // she goes down into her water to the eyes, her hands on its lip; then it throws her at him
    p.sink = T([[0, 0], [2, 28], [3, 39], [4, 41], [5, 14], [6, -15], [7, -21], [8, -14], [9, 9], [10, 5], [13, 0]]);
    p.lean = T([[0, 18], [2, 21], [4, 24], [5, 42], [6, 60], [7, 75], [8, 84], [9, 48], [11, 21], [13, 18]]);
    p.air = j >= 6 && j <= 8; p.head = j >= 3 && j <= 4 ? 'fwd' : j >= 6 && j <= 9 ? 'fwd' : 'fwd'; p.eye = j >= 2 && j <= 8 ? 3 : 2;
    if (j >= 2 && j <= 4) { p.na = [13, -2 - p.sink]; p.fa = [18, -4 - p.sink]; p.nk = 'claw'; p.fk = 'claw'; }
    else if (j >= 5 && j <= 8) { p.reach = [p.lean + [30, 18, 4, -8][j - 5], p.lean + [48, 36, 24, 10][j - 5]]; p.nk = 'claw'; p.fk = 'claw'; }
    else if (j >= 9 && j <= 11) { p.na = [[14, -16], [12, -22], [10, -26]][j - 9]; p.fa = [[19, -22], [17, -30], [15, -35]][j - 9]; p.nk = 'claw'; }
    p.pud = T([[0, 15], [3, 26], [4, 28], [5, 22], [9, 30], [13, 15]]); p.sk = T([[0, 0], [4, 0], [5, 4], [8, 8], [9, -4], [13, 0]]); p.train = T([[0, 0], [5, 0], [6, 6], [8, 8], [9, 0], [13, 0]]);
    p.surge = j === 5 ? [2, 30, 16, 14] : j === 6 ? [-6, 50, 30, 20] : j === 7 ? [-4, 52, 32, 24] : j === 8 ? [0, 38, 30, 24] : j === 9 ? [6, 9, 24, 24] : j === 10 ? [6, 4, 20, 22] : null;
    const back = R(T([[0, 0], [4, 0], [5, 5], [6, 11], [7, 13], [8, 15], [9, 9], [11, 3], [13, 0]])); p.hip = [-3 - back, -30]; if (p.surge) p.surge[0] -= back;   // (the wave breaks as short of him as the first one's did)
    p.splash = j === 3 || j === 4 ? 1 : j === 9 ? 2 : 0; p.bubbles = j >= 2 && j <= 4 ? j : 0; p.hank = p.sk;
  } else if (name === 'tress') {
    // she bows, and all her hair goes up behind her in one great lock like a scorpion's tail; it comes over her
    // head and down the length of the floor before her
    p.hip = [T([[0, -3], [2, -6], [4, -8], [6, 0], [8, 3], [11, 0], [13, -3]]), T([[0, -30], [4, -28], [6, -29], [8, -26], [10, -27], [13, -30]])];
    p.lean = T([[0, 18], [1, 24], [2, 6], [4, -12], [5, 6], [6, 27], [7, 39], [8, 45], [10, 33], [13, 18]]);
    p.head = j === 1 ? 'down' : j >= 2 && j <= 5 ? 'back' : j >= 7 && j <= 10 ? 'down' : 'fwd'; p.eye = j >= 2 && j <= 8 ? 3 : 2;
    p.na = T([[0, REST.na], [2, [-6, -24]], [4, [-10, -22]], [6, [10, -18]], [8, [16, -12]], [10, [14, -16]], [13, REST.na]]); p.nk = j >= 2 && j <= 10 ? 'claw' : 'hang';
    p.fa = T([[0, REST.fa], [2, [14, -32]], [4, [15, -30]], [6, [20, -24]], [8, [22, -16]], [10, [18, -24]], [13, REST.fa]]); p.fk = j >= 2 && j <= 10 ? 'claw' : 'curl';
    p.nf = [T([[0, 3], [5, 3], [6, 9], [10, 9], [12, 4], [13, 3]]), j === 5 || j === 11 ? 3 : 0];
    p.sk = T([[0, 0], [3, -4], [5, 0], [7, 7], [9, 3], [13, 0]]); p.train = T([[0, 0], [7, 6], [10, 2], [13, 0]]); p.hank = p.sk;
    if (j >= 1 && j <= 12) p.locks = [{ root: 'nape', w: T([[1, 5], [3, 8], [8, 8], [12, 4]]), claw: j >= 6 ? 1 : -1, big: true, pts: [
      T([[1, [-13, -50]], [2, [-22, -62]], [3, [-27, -76]], [4, [-29, -80]], [5, [-14, -94]], [6, [30, -76]], [7, [40, -62]], [8, [40, -48]], [9, [32, -20]], [10, [24, -11]], [11, [12, -12]], [12, [2, -30]]]),
      T([[1, [-19, -46]], [2, [-29, -74]], [3, [-21, -100]], [4, [-14, -107]], [5, [14, -113]], [6, [64, -52]], [7, [77, -38]], [8, [80, -30]], [9, [72, -5]], [10, [54, -4]], [11, [30, -6]], [12, [10, -22]]])] }];   // (it lashes out before her at the height of his chest, and only falls to the floor when it is spent)
    p.splash = 0; p.train += 0;
  } else if (name === 'undertow') {
    // she throws her arms up and wails, her hair standing as it would under water, and all the water in the room
    // leans toward her; then she hauls it in hand over hand, and hands of hair come up out of it about her feet
    p.hip = [-3, T([[0, -30], [2, -27], [4, -31], [6, -26], [8, -26], [13, -30]])];
    p.lean = T([[0, 18], [2, 18], [3, -6], [4, -9], [5, 9], [6, 27], [8, 27], [10, 18], [13, 18]]);
    p.nf = [T([[0, 3], [2, 7], [11, 7], [13, 3]]), j === 1 || j === 12 ? 2 : 0]; p.ff = [T([[0, -6], [2, -9], [11, -9], [13, -6]]), 0];
    p.head = j >= 3 && j <= 5 ? 'back' : j >= 6 && j <= 9 ? 'down' : 'fwd'; p.eye = j >= 2 && j <= 9 ? 3 : 2;
    p.na = T([[0, REST.na], [2, [15, -15]], [3, [11, -70]], [4, [10, -72]], [5, [17, -50]], [6, [11, -31]], [7, [5, -37]], [8, [11, -30]], [10, [9, -28]], [13, REST.na]]); p.nk = j === 2 ? 'cup' : j === 3 || j === 4 ? 'claw' : j >= 5 && j <= 9 ? 'shut' : 'hang';
    p.fa = T([[0, REST.fa], [2, [-13, -17]], [3, [-12, -67]], [4, [-13, -69]], [5, [3, -52]], [6, [8, -40]], [7, [15, -37]], [8, [8, -41]], [10, [12, -38]], [13, REST.fa]]); p.fk = j === 2 ? 'cup' : j === 3 || j === 4 ? 'claw' : j >= 5 && j <= 9 ? 'shut' : 'curl';
    const up = T([[1, 0], [3, 1], [4, 1], [6, 0]]), wv = j & 1 ? 2 : -2;
    if (up > 0.05) p.locks = [[-16, -5, 40, 4], [-7, 3, 50, 5], [2, -3, 54, 5], [10, 5, 44, 4]].map(([x, dx, h, w], i) => ({ root: i < 2 ? 'nape' : 'crown', w, claw: i & 1 ? 1 : -1, pts: [[x * 0.5 + wv * 2, -60 - h * 0.35 * up], [x - wv * 1.5, -60 - h * 0.7 * up], [x + dx + wv, -60 - h * up]] }));
    p.pud = T([[0, 15], [3, 34], [4, 36], [8, 38], [10, 28], [13, 15]]); p.pull = j >= 2 && j <= 9 ? j : 0;
    p.claws = [0, 0, 0, 0, 0, 5, 15, 27, 23, 13, 5, 0, 0, 0][j]; p.sk = T([[0, 0], [3, -3], [6, 3], [13, 0]]); p.splash = j === 6 ? 1 : 0;
  } else if (name === 'bubble') {
    // she draws breath, cups her long hands before her mouth and blows the water in them into a bubble
    p.lean = T([[0, 18], [2, 0], [4, -3], [5, 12], [6, 24], [8, 27], [10, 18], [13, 18]]); p.hip = [T([[0, -3], [3, -5], [6, -1], [13, -3]]), -30];
    p.head = j >= 1 && j <= 2 ? 'back' : j >= 3 && j <= 5 ? 'down' : 'fwd'; p.eye = j >= 3 && j <= 7 ? 3 : 2;
    p.na = T([[0, REST.na], [2, [9, -40]], [3, [12, -43]], [4, [12, -43]], [5, [15, -41]], [6, [21, -33]], [8, [22, -32]], [10, [15, -29]], [13, REST.na]]); p.nk = j >= 2 && j <= 5 ? 'cup' : j >= 6 && j <= 9 ? 'open' : 'hang';
    p.fa = T([[0, REST.fa], [2, [11, -50]], [3, [13, -55]], [4, [13, -56]], [5, [17, -54]], [6, [23, -45]], [8, [24, -44]], [10, [17, -40]], [13, REST.fa]]); p.fk = j >= 2 && j <= 5 ? 'cup' : j >= 6 && j <= 9 ? 'open' : 'curl';
    p.orb = [0, 0, 2, 4, 6, 7, 0, 0, 0, 0, 0, 0, 0, 0][j]; p.pop = j === 6; p.sk = T([[0, 0], [3, -2], [6, 3], [13, 0]]);
  }
  p.lean = R(p.lean / 3) * 3;
  return p;
}

// ---------------------------------------------------------------- one key
export function draw(k, f) {
  const st = stage(k, f), p = pose(f), ox = st.frame.ox, oy = st.frame.oy, { name, j } = f;
  const sinkY = R(p.sink), P = (q) => st.P([q[0], q[1] + sinkY]), Wd = (q) => [q[0] - ox, q[1] - oy];   // her own space sinks through the floor
  const B = (q) => { const w = Wd(q); return [w[0], w[1] - sinkY]; };                                        // frame px -> her space
  const limb = (L, a, b, w0, w1, Rp, q = {}) => { const A = P(a), Bq = P(b), n = hypot(Bq[0] - A[0], Bq[1] - A[1]), J = joint(A, angOf(A, Bq), 3), bl = q.belly ?? 0.14; return sculpt(L, J.pts(lathe([[-1, w0 * 0.75], [n * 0.3, w0 * (1 + bl)], [n * 0.72, lerp(w0, w1, 0.78)], [n + 1, w1 * 0.85]])), Rp, { bevel: max(1.4, w0 * 0.8), base: q.base ?? 0.56, contrast: q.contrast ?? 0.5 }); };

  // ---- the skeleton
  const hip = p.hip, JT = joint(P(hip), 180 - p.lean, 3), wT = (s, t) => B(JT.at(s, t));
  const nS = add(wT(17, -1.6), [0, -p.br]), fS = add(wT(17, 2.6), [0, -p.br]);
  const hpiv = add(wT(19.5, 1), [1 + p.hd[0], -3 - p.br + p.hd[1]]), H = HEADS[p.head], G = made('head' + p.head, H.px, HP);
  const hq = P(hpiv), gx = R(hq[0]) - H.pivot[0], gy = R(hq[1]) - H.pivot[1], hw = (q) => [gx + q[0], gy + q[1]];   // (frame px of a point of the head)
  let nA = [p.nf[0], -2 - p.nf[1]], fA = [p.ff[0], -2 - p.ff[1]];
  if (p.air) { nA = add(hip, dir(-p.lean * 0.72), 28); fA = add(hip, dir(-p.lean * 0.95 - 8), 27); }
  const hipN = add(hip, [1, 1]), hipF = add(hip, [-1, 0]), kN = ikp(hipN, nA, 15, 14.5, -1).mid, kF = ikp(hipF, fA, 15, 14.5, -1).mid;
  let nH = p.na, fH = p.fa;
  if (p.reach) { nH = add(nS, dir(p.reach[0]), 19.5); fH = add(fS, dir(p.reach[1]), 19.5); }
  const armOf = (S, Hq) => { const r = ikp(S, Hq, 10.5, 10.5, 1); return { S, el: r.mid, h: r.end }; }, AN = armOf(nS, nH), AF = armOf(fS, fH);
  const handAng = (A, kind) => { const a = angOf(P(A.el), P(A.h)); return kind === 'hang' ? a * 0.45 : a; };

  // ---- one arm: the bare upper arm, the forearm, the hand; a rag of sleeve at the shoulder of the near one
  function arm(L, A, kind, far) {
    const K = far ? SK_F : SK;
    limb(L, A.S, A.el, 2.2, 1.7, K, { base: far ? 0.56 : 0.7 }); limb(L, A.el, A.h, 1.8, 1.3, K, { base: far ? 0.56 : 0.72, belly: 0.1 });
    const e = P(A.el); L.rect(R(e[0]) - 1, R(e[1]) - 1, 2, 2, K[far ? 2 : 4]);
    hand(L, P(A.h), handAng(A, kind), kind, far);
  }

  // ---- behind her: the far arm, the hank of hair down her back
  st.part((L) => arm(L, AF, p.fk, true));
  const napeW = B(hw(H.nape));
  st.part((L) => { lock(L, [add(hw(H.nape), [0, -4]), P(add(napeW, [-6 - p.hank * 0.5, 6])), P(add(napeW, [-10 - p.hank, 18])), P(add(napeW, [-8 - p.hank * 1.6, 29])), P(add(napeW, [-13 - p.hank * 2.2, 38]))], 8, { tip: 2.6, ph: 4 }); lock(L, [hw(H.nape), P(add(napeW, [-2 - p.hank * 0.4, 9])), P(add(napeW, [-4 - p.hank, 20])), P(add(napeW, [-2 - p.hank * 1.4, 30]))], 6, { tip: 2.4, ph: 9 }); }, { sep: HAIR[0] });

  // ---- her legs: bare shins under the torn front of the gown, long narrow feet
  function leg(L, hj, kn, an, far) {
    const K = far ? SK_F : SK;
    limb(L, hj, kn, 3, 2.4, K, { base: 0.5 }); limb(L, kn, an, 2.4, 1.5, K, { base: far ? 0.48 : 0.6, belly: 0.2 });
    const toe = p.air ? angOf(P(kn), P(an)) - 40 : an[1] < -2.5 ? 62 : 90, J = joint(P(an), toe, 5);
    L.poly(J.pts([[-2.4, -1.6], [0.6, -2.2], [4, -0.4], [7.4, 1], [7.6, 2], [-2.4, 2]]), (x, y) => { const [s, t] = J.st(x, y); return t > 1.2 ? K[2] : s > 5.4 ? K[5] : t < -0.6 ? K[4] : K[3]; });
  }
  st.part((L) => leg(L, hipF, kF, fA, true));
  st.part((L) => leg(L, hipN, kN, nA, false), { sep: SK[0] });

  // ---- the skirt, in the legs' own frame: a bell from the waist, torn up the front to the knee, its train on the
  // floor behind; folds fan from the waist; what has lain in the water has gone the green of it
  const aMid = mix(nA, fA, 0.5), JL = joint(P(hip), angOf(P(hip), P(aMid)), 3), fk = kN[0] >= kF[0] ? kN : kF, [ks, kt0] = JL.st(...P(fk).map((v) => v - 0.5)), kt = -kt0;
  const sk = p.sk, tr = p.train, floorS = p.air ? 30 : (oy - sinkY - JL.o[1]) / (JL.u[1] || 1) + sinkY;   // (how far down her legs the floor is)
  const fl = min(31, max(20, floorS)) - 0.4, wide = p.air ? 0.55 : 1;
  const SKIRT = [[-5, 3.6], [3, 7.6], [13, 11 + sk * 0.4], [fl - 6, (16 + sk * 0.8) * wide], [fl, (25 + sk + tr) * wide],
    [fl + 0.6, (19 + sk) * wide], [fl - 3, (15 + sk) * wide], [fl + 0.6, 12 + sk * 0.9], [fl + 0.6, 8 + sk * 0.8], [fl - 4.5, 5 + sk * 0.7], [fl - 1.6, 2 + sk * 0.6], [fl - 7.5, -1 + sk * 0.5], [fl - 5.6, -3.5 + sk * 0.4], [fl - 6, -kt - 1.5], [fl - 3.6, -kt - 3.8],
    [ks - 1, -kt - 3.4], [5, -4.8], [-5, -3.6]];
  st.part((L) => {
    const m = sculpt(L, JL.pts(SKIRT), GOWN, { bevel: 4, base: 0.6, contrast: 0.5, fn: (x, y, v) => { const [s, t] = JL.st(x, y), th = Math.atan2(t, s + 7), vv = clamp(s / 29); const w = sin(th * 13 + sk * 0.25 + 1); return v + w * (0.1 + 0.3 * vv) - (w < -0.8 && vv > 0.2 ? 0.2 : 0) - 0.08 * vv - (t > 9 ? 0.1 : 0); } });
    // the stain: the hem and the train, ragged upward in tongues
    const gi = new Map(GOWN.map((c, i) => [c, i]));
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) { if (!m.a(x, y)) continue; const [s, t] = JL.st(x, y), tq = Math.floor((t + 40) / 3), edge = fl - 7.5 - 4 * hash(tq, 3, 7) - max(0, t - 6) * 0.55; if (s > edge) { const i = gi.get(L.get(x, y)); if (i !== undefined) L.px(x, y, STAIN[min(5, s > edge + 2 ? i : i + 1)]); } }
  }, { sep: GOWN[0] });
  // weed caught in the skirt
  st.part((L) => { weed(L, [JL.at(3, 6), JL.at(10, 9 + sk * 0.3), JL.at(17, 10.5 + sk * 0.6), JL.at(min(fl - 3, 24), 13 + sk)], 1); }, { sep: GOWN[1] });

  // ---- her trunk: bare shoulders and collar bones, the laced bodice, the gold girdle, the pearls
  st.part((L) => {
    const b = p.br * 0.7;
    sculpt(L, JT.pts([[14.5, -4.6], [18.4 + b, -4.4], [19.8 + b, -1.4], [19.6 + b, 1.6], [17.8 + b, 3.9], [15, 3.8]]), SK, { bevel: 2, base: 0.62, contrast: 0.5 });
    const nb = wT(19, 0.6); limb(L, [nb[0], nb[1] - p.br], add(hpiv, [0.5, -1]), 2, 1.8, SK, { base: 0.5 });
    const cb = JT.at(18 + b, 0.2), cb2 = JT.at(17.2 + b, 3); L.line(cb[0], cb[1], cb2[0], cb2[1], SK[2]);   // the collar bone
    const m = sculpt(L, JT.pts([[1, -3.7], [6, -3.1], [11, -3.7], [15.6 + b, -4.5], [16.6 + b, -1.6], [15 + b, 0.8], [16.4 + b, 3.2], [14.6 + b, 5], [11.4, 5.1], [8, 3.7], [4, 3.4], [1, 3.9]]), GOWN, { bevel: 2.4, base: 0.52, contrast: 0.6, fn: (x, y, v) => { const [ss, t] = JT.st(x, y); return v + (t < -1.2 ? -0.2 : t > 2.6 ? 0.14 : 0) + (ss > 12 && t > 0 ? 0.08 : 0); } });
       // the lacing
    // the girdle, and its drop
    L.poly(JT.pts([[0.2, -4], [2.4, -3.9], [2.6, 4.1], [0.4, 4.2]]), (x, y) => { const t = JT.st(x, y)[1]; return t > 2 ? GOLD[4] : t > -0.5 ? GOLD[3] : t > -2.6 ? GOLD[2] : GOLD[1]; });
    const dq = JT.at(0, 3.2); L.rect(R(dq[0]), R(dq[1]), 2, 3, GOLD[3]); L.px(R(dq[0]), R(dq[1]) + 2, GOLD[4]);
    // the pearls: a loop from her neck, a string broken and hanging
    const lp = curve([JT.at(19 + b, -1.5), JT.at(15, 0 + sk * 0.15), JT.at(12.5, 3.6 + sk * 0.2), JT.at(15.5, 5.2), JT.at(18.5 + b, 3.2)], 4);
    lp.forEach((q, i) => { if (i & 1) return; L.rect(R(q[0]), R(q[1]), 2, 1, i % 4 ? GOWN[5] : GOWN[4]); });
    const s0 = JT.at(13, 4.6), sn = p.lean * 0.12; for (let i = 0; i < 4; i++) L.rect(R(s0[0] - sn * i * 0.4 - sk * 0.1 * i), R(s0[1] + 1 + i * 2), 2, 1, i & 1 ? GOWN[3] : GOWN[5]);
    weed(L, [JT.at(18 + b, -3.4), JT.at(13, -4.4), JT.at(8, -2.6 - sk * 0.2), JT.at(4, -4.4 - sk * 0.3)], 2);   // weed over her shoulder, down her back
  }, { sep: GOWN[0] });

  // ---- her head, the light of her eye
  st.part((L) => {
    L.blit(G, gx, gy);
    const [ex, ey] = hw(H.eye);
    if (p.eye <= 0) { L.rect(ex - 1, ey, 3, 1, SK[0]); return; }
    if (p.eye >= 2) { L.px(ex + 1, ey - 1, SOUL[4]); L.px(ex + 2, ey - 2, SOUL[3]); }
    if (p.eye >= 3) { L.rect(ex - 1, ey, 4, 1, SOUL[5]); L.rect(ex, ey - 1, 2, 3, SOUL[4]); L.px(ex + 2, ey - 2, SOUL[4]); L.px(ex + 3, ey - 3, SOUL[3]); L.px(ex + 3, ey - 4, SOUL[3]); }
  }, { sep: HAIR[0] });

  st.part((L) => { const q = B(hw(H.lock)); lock(L, [hw(H.lock), P(add(q, [1 - p.hank * 0.3, 7])), P(add(q, [0 - p.hank * 0.6, 15])), P(add(q, [2 - p.hank, 22]))], 3.4, { tip: 1.6, ph: 2 }); }, { sep: HAIR[0] });
  // ---- the near arm over all of it, a rag of sleeve at its shoulder
  st.part((L) => {
    arm(L, AN, p.nk, false);
    const s = P(nS), a = angOf(P(AN.S), P(AN.el)), JS = joint(s, a, 5);
    sculpt(L, JS.pts([[-2.4, -2.8], [1, -3.4], [4.4, -2.8], [5.4, 0], [4.4, 2.8], [1, 3.2], [-2.4, 2.4]]), GOWN, { bevel: 1.6, base: 0.7, contrast: 0.5 });
    L.poly([[s[0] - 3, s[1] + 2], [s[0] + 1, s[1] + 3], [s[0] - 2 - sk * 0.3, s[1] + 9]], GOWN[2]); L.poly([[s[0] - 3, s[1] + 2], [s[0] - 1, s[1] + 2.6], [s[0] - 2.4 - sk * 0.3, s[1] + 7]], GOWN[3]);
  }, { sep: SK[0] });

  // ---- the locks she strikes with
  const roots = { crown: hw(H.crown), nape: hw(H.nape), back: add(hw(H.nape), [-3, -7]) }, tips = [];
  for (const lk of p.locks) { const go = (L) => { const r = roots[lk.big ? 'back' : lk.root], pts = [r, ...lk.pts.map(P)]; tips.push(B(lock(L, pts, lk.w, { claw: lk.claw, ph: j * 3, tip: lk.big ? 2.4 : 1.6 }))); }; if (lk.big) st.under(go); else st.part(go, { sep: HAIR[0] }); }

  // ---- the water she stands in (the floor's own: it does not sink with her)
  const F0 = (q) => st.P(q), pw = p.pud, pc = hip[0] + 2 + (p.wake ? p.wake * 2 : 0);
  st.under((L) => {
    const y = oy - 1;
    for (let x = -pw - 4; x <= pw + 4; x++) { const X = ox + R(pc) + x, a = abs(x); if (a <= pw) L.px(X, y, a > pw - 3 ? WAT[1] : WAT[2]); if (a <= pw - 3) L.px(X, y - 1, (x + p.ph * 2 + 400) % 9 < 3 ? WAT[3] : a > pw - 7 ? WAT[1] : WAT[2]); if (a <= pw * 0.45) L.px(X, y - 2, (x - p.ph * 2 + 400) % 7 < 3 ? WAT[3] : WAT[2]); }
  });
  st.part((L) => {
    const y = oy - 1, X0 = ox + R(pc);
    // the rings going out from where she stands, bright where the moon takes them
    for (const s of [-1, 1]) { const d = 4 + ((p.ph * 2) % 8) + (s > 0 ? 2 : 0); if (d < pw - 3) { L.rect(X0 + s * d - 1, y - 1, 3, 1, WAT[4]); L.rect(X0 + s * (d + 7) - 1, y, 2, 1, WAT[3]); } }
    // the lip of the water over her feet and her hem (and over all of her as she goes under)
    const wl = sinkY > 6 ? min(pw - 4, 13) : 0; if (wl) { L.rect(X0 - wl, y - 1, wl * 2, 2, WAT[2]); for (let x = -wl; x < wl; x += 5) L.rect(X0 + x + ((p.ph + x) & 1), y - 2, 3, 1, x & 1 ? WAT[4] : WAT[3]); }
    if (p.wake) { const s = -p.wake, q = [X0 + s * (pw - 2), y - 1]; L.rect(q[0] - 2, q[1] - 1, 4, 2, WAT[3]); L.rect(q[0] - 1 + s, q[1] - 3, 2, 2, WAT[4]); }
    if (p.splash) { spray(L, [X0 - 6, y - 2], 7 + 4 * p.splash, j * 7 + 1, 3 + 2 * p.splash, 1.3); spray(L, [X0 + 7, y - 2], 6 + 4 * p.splash, j * 7 + 4, 2 + 2 * p.splash, 1.3); }
    // what is left on the water when she is under it: a slick of her hair, the comb, the light of her eye
    if (p.under || p.gone) {
      const n = p.gone ? 2 : p.slick || 1, hwid = p.gone ? 10 - p.gone * 2 : n > 1 ? 11 : 7;
      L.rect(X0 - hwid, y - 1, hwid * 2, 2, HAIR[1]); L.rect(X0 - hwid + 2, y - 2, hwid * 2 - 5, 1, HAIR[2]); for (let x = -hwid + 2; x < hwid - 3; x += 6) L.rect(X0 + x + (p.ph & 1), y - 2, 3, 1, HAIR[4]);
      L.rect(X0 - hwid - 3, y, 3, 1, HAIR[2]); L.rect(X0 + hwid, y, 4, 1, HAIR[2]);
      if (p.gone) { L.rect(X0 + 3, y - 3, 5, 2, GOLD[3]); L.rect(X0 + 3, y - 4, 1, 1, GOLD[4]); L.rect(X0 + 5, y - 4, 1, 1, GOLD[4]); L.rect(X0 + 7, y - 4, 1, 1, GOLD[4]); L.rect(X0 + 3, y - 2, 5, 1, GOLD[2]); L.rect(X0 - 7, y - 2, 2, 1, GOWN[5]); L.rect(X0 - 3, y - 2, 2, 1, GOWN[4]); }
      else { L.rect(X0 + 2, y - 2, 2, 1, SOUL[4]); L.px(X0 + 4, y - 2, SOUL[3]); }
    }
  });
  // a drop off her fingers (idle)
  if (p.drip >= 0) st.part((L) => { const q = P(AN.h), y0 = q[1] + 9, t = p.drip; if (t >= 2 && t <= 5) { const y = min(oy - 4, y0 + (t - 2) * (t - 2) * 2.4); L.rect(R(q[0]) + 1, R(y), 1, 2, WAT[3]); L.px(R(q[0]) + 1, R(y) + 1, WAT[4]); } else if (t === 6) { L.rect(R(q[0]) - 1, oy - 3, 2, 1, WAT[4]); L.rect(R(q[0]) + 2, oy - 3, 2, 1, WAT[4]); } });

  // ---- what each move is, and where the blow lies
  let tip = hw(H.eye); tip = Wd(tip); const chest = Wd(P(mix(nS, fS, 0.5)));
  const handN = Wd(P(AN.h)), handF = Wd(P(AF.h)), prevTips = () => { const q = pose({ ...f, j: j - 1 }); return q.locks.map((l) => [l.pts[l.pts.length - 1][0], l.pts[l.pts.length - 1][1] + R(q.sink)]); };
  if (name === 'grasp') {
    const [ta, tb] = tips.length > 1 ? tips.map((t) => [t[0], t[1] + sinkY]) : [handF, handN];
    if (j === 6) { const pv = prevTips(); st.under((L) => { smear(L, [pv[0], mix(pv[0], ta, 0.4), mix(pv[0], ta, 0.75), ta].map(F0), 9, SMEAR, { side: -1 }); smear(L, [pv[1], mix(pv[1], tb, 0.4), mix(pv[1], tb, 0.75), tb].map(F0), 9, SMEAR, { side: 1 }); }); }
    st.hit(add(chest, [6, 2]), mix(handN, handF, 0.5), 7); st.hit(mix(handN, handF, 0.5), mix(ta, tb, 0.5), 10);
    tip = j <= 5 && tips.length ? ta : mix(ta, tb, 0.5);
  } else if (name === 'breach') {
    if (p.surge) st.under((L) => surge(st, L, ...p.surge, j));
    if (j === 6 || j === 7) st.under((L) => smear(L, [[-26, -3], [-16, -14], add(chest, [-12, 8]), chest].map(F0), 11, SMEAR, { side: -1 }));
    if (p.bubbles) st.part((L) => { for (let i = 0; i < 3; i++) { const x = ox + R(hip[0]) - 8 + i * 9 + ((j + i) & 1), y = oy - 6 - ((j * 5 + i * 7) % 11); L.rect(x, y, 2, 2, WAT[3]); L.px(x, y, WAT[4]); } });
    st.hit(chest, mix(handN, handF, 0.5), 8); st.hit(mix(handN, handF, 0.5), add(mix(handN, handF, 0.5), dir(p.lean + 20), 7), 7);
    if (f.live) cutTo(st, f, { top: -72, low: -35, near: 28, far: 62 });   // (the wave under her only carries her: it is her hands that hurt)
    tip = j <= 4 ? Wd(hw(H.eye)) : mix(handN, handF, 0.5);
  } else if (name === 'tress') {
    const t0 = tips[0] ? [tips[0][0], tips[0][1] + sinkY] : chest, lk = p.locks[0], midp = lk ? [lk.pts[0][0], lk.pts[0][1] + sinkY] : chest;
    if (j >= 6 && j <= 8) { const pv = prevTips()[0], c = Wd(hw(H.nape)), r0 = hypot(pv[0] - c[0], pv[1] - c[1]), r1 = hypot(t0[0] - c[0], t0[1] - c[1]), a0 = angOf(c, pv), a1 = angOf(c, t0), path = Array.from({ length: 9 }, (_, i) => add(c, dir(lerp(a0, a1, i / 8)), lerp(r0, r1, i / 8) + sin((i / 8) * PI) * (j === 8 ? 0 : 5))); st.under((L) => smear(L, path.map(F0), j === 6 ? 13 : j === 7 ? 14 : 8, SMEAR, { side: 1 })); }
    if (j === 9 || j === 10) st.part((L) => { spray(L, F0([t0[0] - 2, -2]), j === 9 ? 15 : 9, j * 3, j === 9 ? 9 : 5, 1.2); L.rect(R(F0(t0)[0]) - 9, oy - 2, 18, 1, WAT[3]); L.rect(R(F0(t0)[0]) - 5, oy - 3, 9, 1, WAT[4]); });
    st.hit(midp, t0, 9); if (f.live) { st.hit(add(chest, [10, -4]), midp, 8); cutTo(st, f, { top: -62, low: -20, near: 30, far: 91 }); }
    tip = t0;
  } else if (name === 'undertow') {
    // the water running in to her along the floor, in long dashes
    if (p.pull) st.part((L) => { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const d = pw + 30 - ((p.pull * 9 + i * 11) % 34), x = ox + R(pc) + s * d, y = oy - 1 - (i % 2); L.rect(x - 3, y, 6, 1, i & 1 ? WAT[4] : WAT[3]); L.px(x - s * 4, y, WAT[4]); } });
    // hands of hair out of the water about her feet
    if (p.claws) for (const [x, s, k2] of [[-29, 1, 0.8], [-15, 1, 1], [17, -1, 1], [31, -1, 0.8]]) st.part((L) => { const h = p.claws * k2; lock(L, [F0([x, 1]), F0([x - s * 2, -h * 0.55]), F0([x + s * h * 0.22, -h])], 4.6, { claw: s, ph: x + j * 2, tip: 2 }); spray(L, F0([x, -2]), 5, x + j, 3, 1.2); }, { sep: HAIR[0] });
    st.hit([-31, -10], [-12, -10], 10); st.hit([14, -10], [33, -10], 10);
    tip = j <= 5 ? handN : [0, -8];
  } else if (name === 'bubble') {
    const c = mix(handN, handF, 0.5), bc = add(c, [5 + (j === 5 ? 3 : 0), 0]);
    if (p.orb) st.part((L) => { const q = F0(bc), r = p.orb; L.ellipse(q[0], q[1], r, r, (x, y, u, w) => { const d = hypot(u, w), up = -(u * 0.6 + w * 0.8); return d > 0.74 ? (up > 0.25 ? WAT[4] : WAT[3]) : WAT[1]; }); if (r > 3) L.rect(R(q[0] - r * 0.5), R(q[1] - r * 0.6), 2, 2, 0xffffffff); });
    if (p.pop) st.part((L) => spray(L, F0(add(bc, [4, 3])), 9, 5, 6, 1));
    tip = add(bc, [j >= 6 ? 6 : 0, 0]);
  }
  st.aim(tip);

  // ---- her body's box: the trunk and the head, down to the floor; nothing of her while she is under it
  const top = gy - oy + 1, xs = [hip[0], mix(nS, fS, 0.5)[0], hpiv[0]], x0 = min(...xs) - 6, x1 = max(...xs) + 6;
  const body = top > -8 || p.under || p.gone ? [-8, -5, 16, 5] : p.air ? [R(hip[0] - 8), top + sinkY > -200 ? top : top, R(x1 - hip[0] + 8), 28] : [R(x0), top, R(x1 - x0), -top];
  // ---- where her hair and her veil hang from
  const A = (q, dx = 0) => { const w = Wd(q); return p.under || p.gone ? [R(pc) + dx, -2] : [w[0], min(-2, w[1])]; };
  const anch = { hairA: A(add(hw(H.nape), [1, -3]), -5), hairB: A(hw(H.nape), -2), hairC: A(hw(H.lock), 4), veilA: A(hw(H.comb), -8), veilB: A(add(hw(H.comb), [2, 1]), 7) };
  const keep = (c) => c === SOUL[3] || c === SOUL[4] || c === SOUL[5] || c === 0xffffffff || c === GOLD[4];
  return st.done({ body, keep, anch });
}

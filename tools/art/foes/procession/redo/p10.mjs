// The Bookworm (Black Procession 10, the Long Library). A great worm thick as a barrel, reared like a cobra, whose
// every segment is a bound book set spine-out along its back: oxblood, bottle green, blue-black and calf, each with
// its raised gilt bands and a title label, its leaves bellied out pale along the worm's underside between the edges
// of its boards. Its head is one huge oxblood GRIMOIRE that opens as jaws: brass corner-pieces, a lamp-glass boss for
// an eye, rows of torn leaves for teeth, an ink-black gullet with a reading lamp's glow far down it, and a brass clasp
// that hangs loose from the upper board until it locks. Faces right, soles on y = 0. Painted on the redo stage with
// the forge; every book is drawn in its own snapped frame and nothing is turned or scaled as a bitmap. The silk
// bookmarks (two off its belly, one off the tail) and its long ribbon tongue are cloth the game hangs on it
// (src/foes/procession_arts/p10.js): this painter gives their hoists (anch).
import { stage, joint, sculpt, trim, rivets, engrave, smear, angOf, add, sub, dir, mix, grid, Img, R, sin, cos, abs, min, max, PI, hypot, lerp, hash, clamp, PAL } from './_stage.mjs';

const { FOES_DEAD: D, ENV, BOSSES_2: B2, BOSSES_3: B3, PHOBOS } = PAL;
const OX = B2.oxblood, GRN = D.bookG, BLU = D.bookB, TAN = PHOBOS.leather, PG = D.parch, GOLD = ENV.gold, BRASS = B3.brass, MAW = D.marrow, LAMP = B2.lens, NK = B2.ink;
const SMEAR = [PG[2], PG[3], PG[4], PG[5]], DUST = [PG[1], PG[2], PG[3]];
const LEATHER = [TAN, OX, GRN, BLU, OX, GRN, TAN, OX, BLU, GRN];   // tail tip .. neck
const LEN = [7, 8, 9, 8, 10, 9, 10, 8, 10, 8], WID = [4.5, 6.5, 8.5, 11, 10, 12, 11, 12, 10.5, 10];
const ARC = LEN.reduce((a, l) => [...a, a[a.length - 1] + l], [0]);   // how far along the worm each book begins
const HEADL = 30, BASEY = -12, FX = -18;

// what the clips are made of beside the roster's three: the paper-cut whirl, the ink spit, the burrow, and the clasp
// (its ward: it coils tight and locks itself shut)
export const plan = {
  classes: { papercut: 'chant', spit: 'chant', burrow: 'heavy' },
  distances: { papercut: 0, spit: 0, burrow: 0 },
  stride: 2,
  clips(make) { make('clasp', 9, [3, 3, 4, 6, 6, 6, 3, 3, 4], (j) => ({ guard: [0.5, 0.9, 1, 1, 1, 1, 0.5, 0.2, 0][j] })); },
};

// ---------------------------------------------------------------- hand-pixelled pieces
const cache = new Map();
const made = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
// the boss on the upper board: a lamp-glass eye in a brass ring (watching, flared, shut)
const EPAL = { a: BRASS[2], b: BRASS[4], c: BRASS[6], d: LAMP[0], y: LAMP[2], Y: LAMP[3], w: LAMP[4], k: MAW[0] };
const EYES = [`
  ..bcb..
  .bddda.
  bdddkda
  ckkkkka
  bdddkda
  .addda.
  ..aaa..`, `
  ..bcb..
  .bYyYa.
  bYYkYya
  cYwkYya
  bYYkyya
  .ayyya.
  ..aaa..`, `
  ..bcb..
  .bYYYa.
  bYwkwYa
  cwwkYYa
  bYwkYya
  .ayYya.
  ..aaa..`, `
  ..bcb..
  .bwwYa.
  bwwwwYa
  cwwkwYa
  bYwwYya
  .aYYya.
  ..aaa..`];
// a torn leaf, four ways as it flutters (flat, curling, edge on, curling back): its missile, and what it sheds
const LPAL = { 2: PG[2], 3: PG[3], 4: PG[4], 5: PG[5], k: NK[2] };
const LEAVES = [`
  .45555555554
  .45kkk5kk554
  455555555543
  45kk5kkkk543
  455555555543
  45kkkk5k5543
  4555555554.3
  .44543.443..`, `
  ...455555554
  .4555555kk54
  45kkk5555543
  455555kk543.
  .4555555543.
  ..45kk55543.
  ...4455433..`, `
  .........455
  .......45543
  .....45543..
  ...45543....
  .45543......
  4543........`, `
  455555554...
  45kk5555554.
  3455555kk554
  .345kk555554
  ..3455555543
  ...34455433.`];
// a gout of ink: a blue-black drop with a wet light on it, a tail of beads behind
const IPAL = { a: NK[1], b: NK[2], c: NK[3], d: NK[4], w: PG[5] };
const INKS = [`
  ......bccb..
  .a..bccddcb.
  a.abcddwwdcb
  .abbcddwddcb
  a.abccdddccb
  ...a.bcccb..`, `
  ......bccb..
  a...bccddcb.
  .aabcddwwdcb
  a.bbcddwddcb
  ..abccdddccb
  .a...bcccb..`, `
  ......bccb..
  ..a.bccddcb.
  aaabcddwwdcb
  ..bbcddwddcb
  .aabccdddccb
  a....bcccb..`];
const sprite = (px, pal) => { const g = grid(px, pal), im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1); im.outline(PAL.INK); return im; };
export function props(atlas) {
  LEAVES.forEach((px, i) => { const im = sprite(px, LPAL); atlas.add('page' + i, im, { ox: 7, oy: 5 }); if (i < 3) atlas.add('shot' + i, im, { ox: 7, oy: 5 }); });
  INKS.forEach((px, i) => atlas.add('ink' + i, sprite(px, IPAL), { ox: 8, oy: 4 }));
}

// ---------------------------------------------------------------- poses
// T: the way each of the four tail books runs (tail -> head, rig angles), C: the six of the reared column, hd: the
// grimoire's own, jaw: how far it stands open (degrees), fx: where the column leaves the floor, sink: px it has gone down
const REST_T = [58, 106, 100, 93], REST_C = [95, 141, 179, 192, 170, 126];
const DEF = { hd: 97, jaw: 10, fx: FX, sink: 0, lift: 0, glow: 1, eye: 1, bulge: -1, lock: 0, strap: 0, T: REST_T, C: REST_C };
const REST = {};
const full = (q) => ({ ...DEF, ...q });
function blend(a, b, u) {
  a = full(a); b = full(b); const o = { ...(u < 0.5 ? a : b) };
  o.T = a.T.map((v, i) => v + (b.T[i] - v) * u); o.C = a.C.map((v, i) => v + (b.C[i] - v) * u);
  for (const kk of ['hd', 'jaw', 'fx', 'sink', 'lift', 'strap']) o[kk] = a[kk] + (b[kk] - a[kk]) * u;
  return o;
}
function track(keys, j) {
  if (j <= keys[0][0]) return full(keys[0][1]);
  for (let i = 0; i + 1 < keys.length; i++) { const [k0, a] = keys[i], [k1, b] = keys[i + 1]; if (j >= k0 && j <= k1) return blend(a, b, (j - k0) / (k1 - k0 || 1)); }
  return full(keys[keys.length - 1][1]);
}
const HURT = { C: [90, 128, 176, 206, 196, 160], hd: 140, jaw: 50, glow: 3, eye: 3 };
const PILLAR = { T: [180, 180, 180, 180], C: [180, 180, 180, 180, 180, 180], hd: 180, fx: 0 };
const TIGHT = { T: [36, 70, 96, 92], C: [96, 150, 190, 160, 100, 50], hd: 20, jaw: 0, lock: 1, eye: 0, glow: 0 };
const TRACKS = {
  // pages: it rears and throws itself wide open at him, both boards spread like wings, and the leaves fly out of it
  pages: [[0, REST], [1, { C: [96, 140, 176, 192, 172, 136], hd: 104, jaw: 40, glow: 2 }], [3, { C: [98, 142, 180, 198, 186, 150], hd: 112, jaw: 112, glow: 3, eye: 3 }], [4, { C: [98, 143, 182, 200, 188, 153], hd: 116, jaw: 120, glow: 3, eye: 3 }],
    [5, { C: [97, 139, 174, 190, 172, 134], hd: 104, jaw: 110, glow: 3, eye: 3 }], [6, { C: [96, 136, 168, 180, 158, 118], hd: 96, jaw: 98, glow: 3, eye: 2 }], [8, { C: [96, 136, 169, 182, 160, 120], hd: 97, jaw: 80, glow: 2, eye: 2 }], [10, { hd: 100, jaw: 34 }], [13, REST]],
  // coil: it stands up and back over its own tail, then the whole column comes over and down on the floor before it
  coil: [[0, REST], [1, { C: [100, 148, 184, 198, 180, 148], hd: 124, jaw: 16 }], [3, { C: [110, 165, 200, 215, 200, 170], hd: 150, jaw: 24, glow: 2, eye: 2 }], [4, { C: [112, 167, 203, 218, 204, 174], hd: 156, jaw: 30, glow: 3, eye: 3 }],
    [5, { C: [104, 150, 172, 170, 150, 125], hd: 110, jaw: 40, glow: 3, eye: 3 }], [6, { C: [100, 140, 150, 130, 100, 75], hd: 70, jaw: 30, glow: 2, eye: 3 }], [7, { C: [95, 120, 110, 85, 60, 40], hd: 84, jaw: 6, eye: 2 }], [8, { C: [95, 121, 112, 86, 62, 42], hd: 86, jaw: 0, eye: 2 }],
    [10, { C: [95, 128, 140, 130, 110, 90], hd: 92, jaw: 10 }], [13, REST]],
  // devour: an S drawn back low like a snake's, the book gaping, then the strike straight through him
  devour: [[0, REST], [1, { C: [98, 144, 190, 206, 160, 104], hd: 92, jaw: 40, glow: 2 }], [3, { C: [100, 150, 215, 235, 150, 80], hd: 86, jaw: 84, glow: 3, eye: 3 }], [4, { C: [100, 152, 218, 238, 150, 78], hd: 84, jaw: 92, glow: 3, eye: 3 }],
    [5, { C: [96, 130, 165, 170, 125, 88], hd: 88, jaw: 90, glow: 3, eye: 3 }], [6, { C: [92, 112, 122, 112, 98, 90], hd: 90, jaw: 72, glow: 3, eye: 3 }], [7, { C: [92, 111, 120, 110, 97, 89], hd: 90, jaw: 6, eye: 2 }], [8, { C: [92, 110, 118, 108, 96, 88], hd: 91, jaw: 0, eye: 2 }],
    [10, { C: [94, 125, 150, 150, 130, 105], hd: 95, jaw: 14 }], [13, REST]],
  // spit: chin tucked to its chest, a swelling climbs its throat, ink runs between its teeth; then it hawks it at him
  spit: [[0, REST], [1, { C: [96, 139, 178, 196, 172, 116], hd: 76, jaw: 4, bulge: 6 }], [2, { C: [96, 140, 180, 200, 176, 108], hd: 58, jaw: 0, bulge: 7 }], [3, { C: [96, 140, 182, 204, 178, 104], hd: 48, jaw: 0, bulge: 8, glow: 0, eye: 2, drool: 1 }], [4, { C: [96, 141, 184, 206, 180, 100], hd: 42, jaw: 0, bulge: 9, glow: 0, eye: 3, drool: 2 }],
    [5, { C: [96, 136, 170, 180, 150, 112], hd: 112, jaw: 40, eye: 3, drool: 3 }], [6, { C: [95, 134, 164, 168, 140, 104], hd: 100, jaw: 62, eye: 3, drool: 4 }], [8, { C: [95, 134, 166, 172, 144, 108], hd: 99, jaw: 44, eye: 2 }], [10, { hd: 98, jaw: 20 }], [13, REST]],
  // papercut: it stands straight as a pillar, the book open to the ceiling, and spins: leaves wind out round it
  papercut: [[0, REST], [1, { C: [98, 146, 178, 186, 172, 150], hd: 140, jaw: 30, glow: 2 }], [3, { C: [100, 150, 180, 180, 180, 180], hd: 180, jaw: 64, glow: 3, eye: 3, fx: -14 }], [4, { C: [100, 150, 183, 177, 183, 177], hd: 180, jaw: 76, glow: 3, eye: 3, fx: -14 }],
    [5, { C: [100, 150, 174, 186, 174, 186], hd: 162, jaw: 56, glow: 3, eye: 3, fx: -14 }], [6, { C: [100, 150, 186, 174, 186, 174], hd: 198, jaw: 56, glow: 3, eye: 3, fx: -14 }], [7, { C: [100, 150, 174, 186, 174, 186], hd: 162, jaw: 56, glow: 3, eye: 3, fx: -14 }], [8, { C: [100, 150, 186, 174, 186, 174], hd: 198, jaw: 50, glow: 2, eye: 2, fx: -14 }],
    [9, { C: [100, 150, 177, 184, 176, 172], hd: 160, jaw: 40, fx: -15 }], [11, { C: [97, 142, 175, 187, 168, 140], hd: 118, jaw: 20 }], [13, REST]],
  // burrow: keys 1-5 follow its own length over and down into the floor (see PATH); then it comes up under him
  burrow: [[0, { C: [96, 140, 176, 190, 168, 128], hd: 104, jaw: 30 }], [6, { ...PILLAR, sink: 46, jaw: 86, glow: 3, eye: 3 }], [7, { ...PILLAR, sink: 12, jaw: 74, glow: 3, eye: 3 }], [8, { ...PILLAR, C: [180, 180, 183, 177, 183, 180], jaw: 8, eye: 2 }],
    [9, { ...PILLAR, C: [178, 180, 177, 183, 177, 176], hd: 172, jaw: 0, fx: -1 }], [11, { T: [150, 146, 136, 118], C: [140, 160, 178, 186, 170, 140], hd: 116, jaw: 14, fx: -8 }], [13, REST]],
  // the clasp: its ward. Coiled tight, the grimoire hung before it like a shield, shut and locked
  clasp: [[0, { T: [48, 90, 98, 92], C: [96, 144, 182, 174, 132, 88], hd: 58, jaw: 2 }], [1, { ...TIGHT, C: [96, 149, 188, 162, 104, 56], hd: 26 }], [2, TIGHT], [5, TIGHT], [6, { T: [50, 96, 99, 92], C: [95, 140, 176, 184, 150, 104], hd: 84, jaw: 46, eye: 3, glow: 2, strap: -5 }], [7, { hd: 102, jaw: 26, strap: 4 }], [8, REST]],
  death: [[0, { ...HURT, fx: FX - 3 }], [1, { C: [88, 126, 178, 212, 204, 170], hd: 156, jaw: 78, glow: 3, eye: 3, fx: FX - 4 }], [2, { C: [92, 128, 168, 186, 172, 148], hd: 124, jaw: 96, glow: 3, eye: 3 }], [3, { C: [94, 122, 152, 162, 150, 128], hd: 98, jaw: 104, glow: 2, eye: 2 }]],
};
function solve(p) {
  const pts = Array(11), A = [...p.T, ...p.C];
  pts[4] = [p.fx, BASEY + p.sink - p.lift];
  for (let i = 4; i < 10; i++) pts[i + 1] = add(pts[i], dir(A[i]), LEN[i]);
  for (let i = 3; i >= 0; i--) pts[i] = add(pts[i + 1], dir(A[i]), -LEN[i]);
  return { pts, A, hd: p.hd };
}
// the way it goes to ground: along its own length as it stands, on over its head and straight down into the floor
const PATH = (() => {
  const { pts } = solve(full(REST)), top = pts[10], line = [...pts, add(top, [13, -3]), add(top, [26, 0]), add(top, [35, 10]), add(top, [39, 26]), add(top, [40, 46]), [top[0] + 40, 400]];
  const acc = [0]; for (let i = 1; i < line.length; i++) acc.push(acc[i - 1] + hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  return { x: top[0] + 40, at(s) { if (s <= 0) return line[0]; for (let i = 1; i < line.length; i++) if (s <= acc[i]) return mix(line[i - 1], line[i], (s - acc[i - 1]) / (acc[i] - acc[i - 1])); return line[line.length - 1]; } };
})();
const DIVE = [0, 14, 44, 96, 138, 400];
function along(d) {
  const pts = ARC.map((s) => PATH.at(d + s)), A = pts.slice(0, 10).map((q, i) => angOf(q, pts[i + 1]));
  return { pts, A, hd: angOf(pts[10], PATH.at(d + ARC[10] + 14)) };
}
// where the books come to lie when the binding goes: [x, y of the foot of its spine, the way it lies]
const HEAP = [[-58, -6, 90], [-50, -8, 84], [-38, 0, 180], [-17, 0, 180], [6, 0, 177], [-28, -9.5, 183], [-5, -9.5, 174], [28, 0, 186], [-16, -19, 180], [17, -9.5, 171]], HEAP_HEAD = [41, -9.5, 90];

function pose(f, jj = f.j) {
  const { name } = f, j = f.j, a = f.a;
  let p;
  if (name === 'idle') {
    p = full(REST); p.C = REST_C.map((v, i) => v + 3.4 * sin(a - i * 0.7)); p.T = REST_T.map((v, i) => v + (i ? 0 : 9 * sin(a + 1)));
    p.hd = 97 + 3.2 * sin(a - 3.9); p.jaw = [10, 10, 12, 14, 12, 10, 18, 13][j]; p.glow = [1, 1, 2, 2, 2, 1, 2, 1][j]; p.eye = [1, 1, 1, 2, 1, 1, 1, 0][j]; p.strap = [0, 1, 1, 0, -1, -1, 0, 0][j];
  } else if (f.walk) {
    p = full(REST); p.C = REST_C.map((v, i) => v - [0, 5, 8, 9, 7, 3][i] + 4 * sin(2 * a - i * 0.9)); p.T = REST_T.map((v, i) => v + (i ? 5 : 10) * sin(2 * a + 2.4 - i * 1.2));
    p.hd = 94 + 4 * sin(2 * a - 5.2); p.jaw = [12, 16, 12, 8, 12, 16, 12, 8][j]; p.lift = [0, 1, 1, 0, 0, 1, 1, 0][j]; p.strap = [2, 1, -1, -2, 2, 1, -1, -2][j]; p.eye = 1 + (j & 1);
  } else if (name === 'hurt') { p = blend(REST, HURT, f.hurt); p.fx = FX - R(4 * f.hurt); p.strap = [-4, -6, 2, 4, 0][j]; p.shed = j < 3 ? j + 1 : 0; }
  else if (name === 'dodge') { p = blend(REST, { C: [102, 152, 204, 222, 176, 112], hd: 84, jaw: 22, eye: 2 }, f.dodge); p.lift = [0, 0, 3, 6, 5, 1, 0, 0][j]; p.T = REST_T.map((v, i) => v + f.dodge * [30, 8, -4, 0][i]); p.strap = [0, -2, -4, -3, 2, 4, 1, 0][j]; }
  else if (name === 'death') { p = track(TRACKS.death, min(j, 3)); p.eye = [3, 3, 3, 2, 2, 1, 0, 0, 0, 0][j]; p.glow = [3, 3, 3, 2, 2, 1, 1, 0, 0, 0][j]; p.fall = clamp((j - 3) / 4.4); p.strap = [-4, 3, 6, 4, 2, 0, 0, 0, 0, 0][j]; }
  else if (name === 'burrow' && jj >= 1 && jj <= 5) { p = full({ jaw: [0, 56, 30, 0, 0, 0][R(jj)], eye: 2, glow: 2 }); p.path = lerp(DIVE[Math.floor(jj)], DIVE[Math.ceil(jj)], jj - Math.floor(jj)); }
  else if (TRACKS[name]) { p = track(TRACKS[name], jj); if (name === 'clasp' && j >= 2 && j <= 5) p.lift = [0, 0, 0, 1, 0, 0][j]; }
  else p = full(REST);
  return p;
}
const chainOf = (p) => (p.path !== undefined ? along(p.path) : solve(p));
const tipOf = (p) => { const c = chainOf(p); return add(c.pts[10], dir(c.hd), HEADL); };

// ---------------------------------------------------------------- small things
function puff(L, q, r, seed) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.6 * (0.35 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 2.6) | 0); L.rect(x - (s >> 1), y - s, s + 1, s, DUST[1]); L.rect(x - (s >> 1), y - s, s, 1, DUST[2]); L.px(x - (s >> 1), y - 1, DUST[0]); }
}
// a small book thrown down on the floor (frame px: the middle of its foot), shut, its fore-edge to the light
function tome(L, q, w, Rp, tilt = 0) {
  const J = joint([q[0], q[1]], 90 + tilt, 3);
  L.poly(J.pts([[-w, -5], [w, -5], [w, 0], [-w, 0]]), (x, y) => { const [s, t] = J.st(x, y); return t < -3.8 ? Rp[3] : t > -1.2 ? Rp[1] : s < -w + 1.6 ? Rp[2] : PG[s > w - 2 ? 2 : (R(t) & 1 ? 4 : 3)]; });
  const g = J.at(-w + 0.5, -2.5); L.px(R(g[0] - 0.5), R(g[1] - 0.5), GOLD[3]);
}
const leaf = (L, q, v) => { const g = made('leaf' + (v & 3), LEAVES[v & 3], LPAL); L.blit(g, R(q[0]) - 6, R(q[1]) - 4); };
const PGS = [4, 5, 3, 5, 4, 3];

// one book of its body, in its own frame: s runs along the worm, t from its back (-w) to its belly (+w)
function book(L, J, n, w, Rp, i, o = {}) {
  const sp = R(w * 0.24), wb = w + (o.bulge || 0), fan = o.fan || 0, bd = 1.5;
  // a loose leaf working out of its fore-edge
  if (o.ear) L.poly(J.pts([[n * 0.4, wb - 1], [n * 0.4 + 2.6, wb - 1], [n * 0.4 + 2.2 + fan, wb + 3.6 + fan * 0.6]]), PG[4]);
  // the leaves between the boards, set back a little from their edges; they darken toward the gutter
  L.poly(J.pts([[bd, sp - 1], [n - bd, sp - 1], [n - bd, wb + 0.2], [bd, wb + 0.2]]), (x, y) => {
    const [s, t] = J.st(x, y), q = PGS[(Math.floor(s) + i * 2) % PGS.length];
    return PG[t < sp + 1.6 ? max(1, q - 2) : t > wb - 1 ? min(5, q + 1) : q];
  });
  // the edges of its two boards, brass shoes on their corners
  for (const [s0, s1, c, br] of [[0, bd, Rp[1], BRASS[3]], [n - bd, n, Rp[3], BRASS[5]]]) L.poly(J.pts([[s0, sp - 1], [s1, sp - 1], [s1, wb + 1.4], [s0, wb + 1.4]]), (x, y) => (J.st(x, y)[1] > wb - 0.6 ? br : c));
  // the spine: leather over the cords, two raised gilt bands, a title label or a gilt stamp between them
  const tb = [-w + 2.6, sp - 2.6], tall = w >= 8, lab = i % 3 !== 1, tc = (tb[0] + tb[1]) / 2;
  return sculpt(L, J.pts([[0.2, sp], [0.2, -w + 0.9], [1.2, -w - 0.3], [n - 1.2, -w - 0.3], [n - 0.2, -w + 0.9], [n - 0.2, sp]]), Rp, { bevel: 2, base: 0.52, contrast: 0.6, fn: (x, y, v) => {
    const [s, t] = J.st(x, y);
    for (const b of tb) { if (abs(t - b) < 0.62) return { c: GOLD[s > n * 0.45 ? 3 : 2] }; if (t - b >= 0.62 && t - b < 1.6) return v - 0.24; }
    if (tall && s > 1.6 && s < n - 1.6) { const dt = t - tc; if (lab) { if (abs(dt) < 2.1) return { c: abs(dt) < 0.62 && s > 2.7 && s < n - 2.7 ? PG[1] : PG[s > n * 0.5 ? 3 : 2] }; } else if (abs(dt) < 1.1 && abs(s - n / 2) < 1.1) return { c: GOLD[3] }; }
    return v;
  } });
}

// ---------------------------------------------------------------- one key
export function draw(k, f) {
  const st = stage(k, f), { P } = st, p = pose(f), ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  const { name, j } = f, ch = chainOf(p), pts = ch.pts.map((q) => [q[0], q[1]]), A = ch.A.slice();
  let H = pts[10], ha = ch.hd, jaw = p.jaw;
  // the binding gone (death): every book falls its own way to the heap
  if (p.fall > 0) {
    for (let i = 0; i < 10; i++) { const u = clamp(p.fall * 1.25 - i * 0.025), e = u * u * (3 - 2 * u), h = HEAP[i]; pts[i] = [lerp(pts[i][0], h[0], e), lerp(pts[i][1], h[1], e * e) - sin(u * PI) * (3 + i)]; A[i] = lerp(A[i], h[2], e); }
    const u = clamp(p.fall * 1.2), e = u * u * (3 - 2 * u); H = [lerp(H[0], HEAP_HEAD[0], e), lerp(H[1], HEAP_HEAD[1], e * e) - sin(u * PI) * 8]; ha = lerp(ha, HEAP_HEAD[2], e); jaw = lerp(jaw, 5, e);
  }
  const under = (q) => q[1] > 16;   // gone to ground
  const JB = A.map((an, i) => joint(P(pts[i]), an, 3)), seen = A.map((_, i) => !(under(pts[i]) && under(i < 9 && !p.fall ? pts[i + 1] : pts[i])));

  // ---- between the books: on the inside of a bend nothing shows; on the outside the cords of the binding stand
  // bare over the back, and the leaves fan open along the belly
  if (!p.fall) st.under((L) => {
    const gap = (c, a, b, Wd, belly) => { if (hypot(a[0] - b[0], a[1] - b[1]) < 1.6) return; const d = sub(b, a), l = hypot(d[0], d[1]) || 1;
      L.poly([c, a, b], (x, y) => { const u = ((x - a[0]) * d[0] + (y - a[1]) * d[1]) / l, r = hypot(x - c[0], y - c[1]); return !belly ? MAW[1] : r < Wd * 0.45 ? PG[1] : PG[[3, 2, 4, 2][Math.floor(u / 1.5) & 3]]; });
      if (!belly) L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), D.hemp[2]); };
    for (let i = 1; i <= 10; i++) { if (i < 10 ? !(seen[i] || seen[i - 1]) : under(H)) continue; const q = P(i < 10 ? pts[i] : H), w0 = WID[i - 1], w1 = i < 10 ? WID[i] : 8.5, J0 = JB[i - 1], J1 = i < 10 ? JB[i] : joint(P(H), ha, 3), n0 = LEN[i - 1], r = max(2, min(w0, w1) - 3);
      L.ellipse(q[0], q[1], r, r, MAW[1]);
      gap(q, J0.at(n0 - 0.5, w0 + 0.6), J1.at(i < 10 ? 0.5 : -4, w1 + 0.6), w0, true); gap(q, J0.at(n0 - 0.5, -w0 + 0.4), J1.at(i < 10 ? 0.5 : -4, -w1 + 0.4), w0, false); }
  });

  // ---- the books, tail first
  const ph = f.walk ? 2 * f.a : f.a;
  for (let i = 0; i < 10; i++) if (seen[i]) st.part((L) => book(L, JB[i], LEN[i], WID[i], LEATHER[i], i, { bulge: p.bulge === i ? 2 : p.bulge === i + 1 || p.bulge === i - 1 ? 1 : 0, ear: i === 2 || i === 5 || i === 7, fan: R(1 + 1.4 * sin(ph - i * 1.1)) }));

  // ---- the grimoire
  const JU = joint(P(H), ha + jaw * 0.62, 3), JL = joint(P(H), ha - jaw * 0.38, 3), JS = joint(P(H), ha, 3), headSeen = !under(H) || !under(add(H, dir(ha), HEADL));
  const tooth = (L, J, s, t0, l) => L.poly(J.pts([[s - 1.7, t0], [s + 1.7, t0], [s + 0.5, t0 + l]]), (x, y) => (J.st(x, y)[0] > s ? PG[5] : PG[3]));
  const leaves = (J, sg) => (x, y) => { const [s, t] = J.st(x, y); return PG[t * sg > 1.2 ? 2 : R(s) % 3 ? 4 : 3]; };
  if (headSeen) {
    // its spine, where the neck holds it
    st.part((L) => sculpt(L, JS.pts([[-5.5, -7.4], [-2, -9.6], [1.5, -8.4], [2, 0], [1.5, 8], [-2, 8.8], [-5.5, 6.6], [-6.4, 0]]), OX, { bevel: 2.6, base: 0.44, contrast: 0.5, fn: (x, y, v) => { const t = JS.st(x, y)[1]; return abs(abs(t) - 4) < 0.62 ? { c: GOLD[2] } : v; } }), { sep: OX[0] });
    // the gullet: ink dark, the lamp far down it; and, thrown wide, the leaves standing out of the gutter like a fan
    if (jaw > 5) st.part((L) => {
      const h0 = JS.at(0, 0), g = JS.at(7, 0), rr = [[0, 0, 0], [1.6, 3, 5], [2.6, 4.8, 8], [4, 7, 11]][p.glow] || [0, 0, 0];
      L.poly([h0, JU.at(9, 2), JU.at(27, 1.5), JL.at(26, -1.5), JL.at(9, -2)], (x, y) => { const d = hypot(x + 0.5 - g[0], y + 0.5 - g[1]); return d < rr[0] ? LAMP[4] : d < rr[1] ? LAMP[3] : d < rr[2] ? LAMP[1] : d < rr[2] + 3 ? MAW[1] : MAW[0]; });
      if (jaw > 48) { const up = jaw * 0.62 - 9, dn = jaw * 0.38 - 7, nU = max(0, Math.floor(up / 10)), nD = max(0, Math.floor(dn / 10));
        const ray = (an, l, c) => { const J = joint(h0, an, 3); L.poly(J.pts([[3, -0.4], [l - 3, -1.5], [l, 0], [l - 2, 1.5], [3, 1]]), c); };
        for (let i = 0; i < nU; i++) ray(ha + jaw * 0.62 - 8 - i * 10, 25 - i * 2 + (i & 1), PG[i & 1 ? 3 : 4]);
        for (let i = 0; i < nD; i++) ray(ha - jaw * 0.38 + 7 + i * 10, 24 - i * 2, PG[i & 1 ? 2 : 3]); }
      // ink in its mouth (the spit)
      if (p.drool >= 3) L.poly([h0, JU.at(14, 2), JU.at(24, 1.5), JL.at(23, -1.5), JL.at(14, -2)], NK[1]);
    });
    // the lower board: in the shade of the upper, its leaves and its teeth standing up
    st.part((L) => {
      L.poly(JL.pts([[3, 1.2], [27, 1.2], [26.5, -1.8], [3, -2.2]]), leaves(JL, -1));
      if (!p.lock) for (const [s, l] of [[6, 3], [9.5, 4.5], [13, 3.2], [16.5, 5], [20, 3.6], [23.2, 5.6], [26, 3.4]]) tooth(L, JL, s, -1.8, -l);
      const m = sculpt(L, JL.pts([[-3, 0.6], [-2.6, 6], [1, 8.3], [10, 8.9], [20, 8.1], [26, 6.6], [29.6, 4], [30.2, 1.2], [26, 1], [4, 1], [0, 0]]), OX, { bevel: 2.6, base: 0.36, contrast: 0.46 });
      trim(L, m, GOLD, { w: 1, inset: 1.3, base: 0.4, only: (x, y) => JL.st(x, y)[1] > 2.4 });
      sculpt(L, JL.pts([[22.6, 7.6], [26, 6.6], [29.6, 4], [30.2, 1.2], [27.2, 1.2], [26.2, 4.4]]), BRASS, { bevel: 1.4, base: 0.46, spec: true });
      rivets(L, [JL.at(27, 2.2)], BRASS);
    }, { sep: OX[0] });
    // the upper board: the tooled cover, its gilt frame, brass at the corners, the boss, and the teeth under it
    st.part((L) => {
      L.poly(JU.pts([[3, -1.2], [28.5, -1.2], [28, 2], [3, 2.4]]), leaves(JU, 1));
      if (!p.lock) for (const [s, l] of [[5.5, 4], [9, 5.6], [12.5, 3.8], [16, 6.2], [19.5, 4.4], [23, 7], [26.6, 5.2]]) tooth(L, JU, s, 2, l);
      const m = sculpt(L, JU.pts([[-3.5, -0.5], [-3, -6.6], [1, -9.8], [10, -10.8], [20, -9.8], [27, -7.8], [31, -5.4], [32.2, -2.2], [30.6, 0], [26, -1], [4, -1], [0, 0.4]]), OX, { bevel: 3, base: 0.58, contrast: 0.62, dome: 0.1 });
      trim(L, m, GOLD, { w: 1, inset: 1.5, base: 0.62, only: (x, y) => JU.st(x, y)[1] < -2.4 });
      engrave(L, [JU.at(5, -6.6), JU.at(8, -4.2)], OX, m, { dark: 1, light: 4 }); engrave(L, [JU.at(18.5, -4), JU.at(22, -6.4)], OX, m, { dark: 1, light: 4 });   // blind tooling either side of the boss
      sculpt(L, JU.pts([[23.6, -8.8], [27, -7.8], [31, -5.4], [32.2, -2.2], [30.6, 0], [27.4, -1], [27, -4.6]]), BRASS, { bevel: 1.5, base: 0.6, spec: true });
      sculpt(L, JU.pts([[-3.2, -6.4], [1, -9.8], [5.4, -10.3], [2.6, -6.6], [-0.6, -3.6], [-3.4, -3]]), BRASS, { bevel: 1.5, base: 0.56, spec: true });
      rivets(L, [JU.at(28, -5.4), JU.at(0, -7.4)], BRASS);
      const e = JU.at(13, -5.7), g = made('eye' + p.eye, EYES[clamp(p.eye, 0, 3)], EPAL); L.blit(g, R(e[0]) - 3, R(e[1]) - 3);
    }, { sep: OX[0] });
    // the clasp: locked across the fore-edge, or hanging loose from the upper board and swinging
    st.part((L) => {
      const a = JU.at(30.6, -2.4), b = p.lock ? JL.at(28.6, 3) : [a[0] + p.strap, a[1] + 8 - abs(p.strap) * 0.4], d = sub(b, a), l = hypot(d[0], d[1]) || 1, n = [-d[1] / l * 1.5, d[0] / l * 1.5];
      L.poly([add(a, n, -1), add(a, n), add(b, n), add(b, n, -1)], (x, y) => ((x - a[0]) * n[0] + (y - a[1]) * n[1] > 0 ? BRASS[5] : BRASS[3]));
      L.rect(R(b[0]) - 2, R(b[1]) - 1, 4, 3, BRASS[4]); L.rect(R(b[0]) - 1, R(b[1]), 2, 1, p.lock ? BRASS[6] : MAW[0]); L.px(R(b[0]) - 2, R(b[1]) - 1, BRASS[6]);
    });
  }

  // ---- the leaves it walks on: the fore-edges of the books that lie on the floor, splayed where they bear. They
  // keep their place on the floor as it goes over them (the march's root goes on a stride a key)
  if (!p.fall) st.part((L) => {
    let x0 = 1e9, x1 = -1e9; for (let i = 1; i < 6; i++) if (pts[i][1] > -22 && pts[i][1] < 2) { x0 = min(x0, pts[i][0]); x1 = max(x1, pts[i][0]); }
    const off = f.walk ? j * f.stride : 0, img = st.frame.img;
    for (let x = R(x0) - 2; x <= R(x1) + 6; x++) for (const dy of [1, 2]) { const fx2 = x + ox, fy = oy - dy; if (!img.a(fx2, fy)) continue; const q = (((x + off) % 8) + 8) % 8; L.px(fx2, fy, PG[q < 3 ? (dy === 2 ? 5 : 4) : q === 3 ? 1 : dy === 2 ? 3 : 2]); }
  });

  // ---- what each clip adds, and where its blow lies
  const mouth = add(H, dir(ha), 24), tipH = add(H, dir(ha), HEADL), colX = pts[7][0];
  let tip = mouth;
  if (name === 'pages') {
    // the leaves leave it: a burst at its lips as it throws them
    if (j >= 5 && j <= 8) st.part((L) => { const n = [3, 5, 4, 2][j - 5]; for (let i = 0; i < n; i++) { const an = ha + (i - (n - 1) / 2) * 17, r = 30 + (j - 5) * 9 + (i & 1) * 6; leaf(L, P(add(H, dir(an), r)), i + j); } });
  } else if (name === 'coil') {
    if (j === 6 || j === 7) { const path = []; for (let u = 0; u <= 8; u++) path.push(tipOf(pose(f, j - 1.6 + (u / 8) * 1.6))); st.under((L) => smear(L, path.map(P), j === 6 ? 15 : 10, SMEAR, { side: 1 })); if (j === 6) st.hit(path[3], path[8], 10); }
    if (j >= 6) { st.hit(pts[8], tipH, j === 6 ? 10 : 9); }
    if (j === 7 || j === 8) st.part((L) => { puff(L, P([tipH[0] - 14, -1]), 10, j); puff(L, P([tipH[0] + 6, -1]), 8, j + 4); if (j === 7) for (let i = 0; i < 4; i++) leaf(L, P([tipH[0] - 22 + i * 13, -16 - (i & 1) * 9]), i + 1); });
    tip = tipH;
  } else if (name === 'devour') {
    if (j >= 5 && j <= 7) st.under((L) => { for (const [dy, l, w] of [[-9, 30, 6], [8, 24, 5], [0, 18, 4]]) { const q = add(H, [0, dy]); smear(L, [add(q, [-l, 0]), add(q, [-l * 0.66, 0]), add(q, [-l * 0.33, 0]), add(q, [6, 0])].map(P), w, SMEAR, { side: dy > 0 ? 1 : -1 }); } });
    st.hit(add(H, dir(ha), 3), add(H, dir(ha), HEADL - 1), 11);
    if (j === 7) st.part((L) => { for (let i = 0; i < 3; i++) leaf(L, P(add(tipH, [4 + i * 5, -12 + i * 11])), i); });   // leaves bitten out as it shuts
    if (j === 5 || j === 9) st.part((L) => puff(L, P([pts[2][0], -1]), 7, j));
    tip = tipH;
  } else if (name === 'spit') {
    // ink runs out between its teeth while it holds it; then the gout
    if (p.drool) st.part((L) => {
      if (p.drool <= 2) for (const [s, l] of [[10, 3], [17, 5], [23, 2 + p.drool * 2]]) { const q = JL.at(s, 9); L.rect(R(q[0]), R(q[1]), 2, l, NK[2]); L.px(R(q[0]), R(q[1]) + l - 1, NK[3]); if (p.drool > 1) L.rect(R(q[0]), R(q[1]) + l + 3, 2, 2, NK[3]); }
      else { const q = P(add(H, dir(ha), p.drool === 3 ? 26 : 40)), g = made('ink0', INKS[0], IPAL); if (p.drool === 3) L.blit(g, R(q[0]) - 7, R(q[1]) - 3); for (let i = 0; i < 4; i++) { const b = P(add(H, dir(ha + (i - 1.5) * 16), 30 + i * 3 + (p.drool - 3) * 10)); L.rect(R(b[0]), R(b[1]), 2, 2, NK[i & 1 ? 3 : 2]); } }
    });
    tip = add(H, dir(ha), 30);
  } else if (name === 'papercut') {
    // the whirl: leaves winding out and up round the pillar, the half of the turn that is behind it drawn behind
    if (j >= 4 && j <= 9) {
      const rx = [10, 22, 36, 46, 46, 38][j - 4], n = [4, 7, 10, 12, 12, 8][j - 4], turn = j * 1.9, cy = -40;
      const at = (i) => { const th = turn + i * 1.26, r = rx * (0.62 + 0.38 * ((i * 5) % n) / n); return { q: [colX + cos(th) * r, cy + 22 - ((i * 7) % n) * (52 / n) + sin(th) * 5], back: sin(th) < 0, i }; };
      const ring = Array.from({ length: n }, (_, i) => at(i));
      st.under((L) => { for (const r of ring) if (r.back) leaf(L, P(r.q), r.i + j); });
      st.part((L) => {
        for (const r of ring) if (!r.back) leaf(L, P(r.q), r.i + j + 2);
        if (j >= 5 && j <= 8) for (const [yy, sg, k0] of [[-52, 1, 0.9], [-34, -1, 1], [-16, 1, 0.8]]) { const path = []; for (let u = 0; u <= 10; u++) { const th = PI * (0.08 + 0.84 * u / 10); path.push([colX - sg * cos(th) * rx * k0, yy + sin(th) * 7]); } smear(L, path.map(P), j === 6 || j === 7 ? 6 : 4, SMEAR, { side: -sg }); }
      });
      st.hit([colX - rx + 4, -34], [colX + rx - 4, -34], 12); st.hit([colX - rx * 0.8, -14], [colX + rx * 0.8, -14], 9); st.hit([colX - rx * 0.8, -54], [colX + rx * 0.8, -54], 9);
    }
    tip = [colX, -40];
  } else if (name === 'burrow') {
    const hole = PATH.x;
    if (j >= 2 && j <= 5) st.part((L) => {
      // the floor of the Library is books: it throws them up as it goes in
      const q = P([hole, 0]); tome(L, add(q, [-15, 0]), 6, BLU, -6); tome(L, add(q, [13, 0]), 7, GRN, 9); if (j >= 3) { tome(L, add(q, [-3, 0]), 6, TAN, 3); tome(L, add(q, [1, -5]), 5, OX, -9); }
      if (j < 5) { puff(L, add(q, [-9, -1]), 9, j); puff(L, add(q, [9, -1]), 8, j + 3); for (let i = 0; i < 3; i++) leaf(L, add(q, [-16 + i * 15, -16 - ((i + j) % 3) * 8]), i + j); }
    });
    if (j >= 6 && j <= 9) st.part((L) => {
      const q = P([0, 0]); tome(L, add(q, [-20, j > 6 ? 0 : -3]), 6, GRN, j === 6 ? -24 : -6); tome(L, add(q, [20, j > 6 ? 0 : -4]), 7, BLU, j === 6 ? 27 : 9);
      if (j < 9) { puff(L, add(q, [-15, -1]), 11, j); puff(L, add(q, [15, -1]), 10, j + 2); for (let i = 0; i < 5; i++) leaf(L, add(q, [-30 + i * 15, -14 - ((i * 3 + j) % 4) * 9 - (j - 6) * 5]), i + j); }
      if (j === 6 || j === 7) for (const sg of [-1, 1]) smear(L, [[sg * 13, -2], [sg * 14, -18], [sg * 12, -36], [sg * 9, j === 6 ? -50 : -78]].map(P), 5, SMEAR, { side: sg });
    });
    if (j >= 6) st.hit([0, -6], [0, min(-30, tipH[1] + 8)], 13);
    tip = j < 6 ? [hole, -8] : [0, -40];
  } else if (name === 'clasp') {
    // the lock going home; the light running along the gilt of the shut board while it holds
    if (j >= 2 && j <= 5) st.part((L) => { const q = JU.at(-2 + (j - 2) * 9, -8.6); L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 2, GOLD[5]); L.px(R(q[0]) + 2, R(q[1]), GOLD[4]); });
    if (j === 6) st.part((L) => { const q = JU.at(31, 0); for (let i = 0; i < 5; i++) { const an = (i / 5) * PI * 2 + 0.4; L.line(q[0] + cos(an) * 4, q[1] + sin(an) * 4, q[0] + cos(an) * (i & 1 ? 9 : 7), q[1] + sin(an) * (i & 1 ? 9 : 7), BRASS[i & 1 ? 6 : 5]); } });
    tip = W(JU.at(14, -9));
  } else if (name === 'hurt' && p.shed) st.part((L) => { for (let i = 0; i < 3; i++) leaf(L, P(add(pts[8], [-10 - p.shed * 5 - i * 4, -8 + i * 12 - p.shed * 2])), i + p.shed); });
  else if (name === 'dodge' && (j === 2 || j === 5)) st.part((L) => puff(L, P([pts[3][0], -1]), 7, j));
  else if (name === 'death') {
    // leaves let go as the binding parts, and come down after the books
    if (j >= 2 && j <= 8) st.part((L) => { for (let i = 0; i < 5; i++) { const y = -66 + i * 9 + (j - 2) * (9 + (i & 1) * 3); if (y < -5) leaf(L, P([-34 + i * 19 + 4 * sin(j * 1.3 + i), y]), i + j); } });
    if (j === 6 || j === 7) st.part((L) => { puff(L, P([-30, -1]), 9, j); puff(L, P([16, -1]), 10, j + 2); });
  }
  st.aim(tip);

  // ---- its box: the reared column and the root of the neck (the tail and the grimoire stay out of it)
  let x0 = 1e9, x1 = -1e9, y0 = 0; for (let i = 4; i <= 10; i++) { x0 = min(x0, pts[i][0]); x1 = max(x1, pts[i][0]); y0 = min(y0, pts[i][1]); }
  let body = [R(x0) - 9, R(y0) - 8, R(x1 - x0) + 18, -R(y0) + 8];
  if (name === 'burrow' && j >= 3 && j <= 5) body = [PATH.x - 6, -6, 12, 6];
  if (name === 'death' && j >= 6) body = [-30, -24, 60, 24];
  if (f.guard >= 0.9) { const q = add(H, dir(ha), HEADL); body = [R(min(x0, q[0])) - 9, R(y0) - 8, R(max(x1, q[0]) - min(x0, q[0])) + 14, -R(y0) + 8]; }
  const wJ = (i, s, t) => W(JB[i].at(s, t)), keep = (c) => c === LAMP[3] || c === LAMP[4] || c === GOLD[5] || c === BRASS[6];
  return st.done({ body, keep, anch: { tongue: W(JL.at(21, -2)), r1: wJ(8, 4.5, WID[8] + 1), r2: wJ(5, 4.5, WID[5] + 1), tail: wJ(0, 0.5, -WID[0] + 1), boss: W(JU.at(13, -6)), mouth } });
}

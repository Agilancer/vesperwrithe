// The Alchemist (the Coven), remade from scratch. A stooped experimenter: a quilted olive coat under a stained
// leather apron, rubber gauntlets and boots, a beaked leather respirator with one great brass-rimmed lens that
// catches the light, a row of coloured flasks at his belt, and strapped to his back a glass retort as big as his head
// with green liquor rolling in it, its swan neck over his shoulder and a hose from his beak into it.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap (the
// flasks in the air are the same grid set down at its four quarter turns). The apron's tail, its strings and the
// retort's drain hose are cloth the game hangs on him (src/foes/redo/alchemist.js): this painter gives their hoists.
import { clip, joint, sculpt, drape, smear, inlay, angOf, ikp, add, sub, dir, dim, grid, Img, R, PAL, hash, min, max, hypot } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const { FOES_GARRISON: G, FOES_DEAD: D, ENV, FOES_BEASTS: Z } = PAL;
const COAT = G.moss, HIDE = G.hide, BLK = G.black, MASK = G.clay, BRASS = G.brass, GLASS = ENV.glass, ACID = Z.acid, BILE = D.bile, HEMP = D.hemp, RED = ENV.glassR, VIO = ENV.glassV, YEL = ENV.glassG, FIRE = ENV.flame;
const COAT_F = dim(COAT, 1), BLK_F = dim(BLK, 1), RUB = G.mustard, RUB_F = dim(RUB, 2);
const SMEAR = [ACID[3], ACID[4], ACID[5], ACID[6]];
const K = { w: 8, h: 52, n: 7 };
const WHITE = FIRE[5];
const GLOW = new Set([ACID[5], ACID[6], GLASS[5], WHITE, FIRE[4], YEL[3], YEL[4], RED[3], RED[4], VIO[4], VIO[5], BRASS[6]]);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// ---------------------------------------------------------------- hand-pixelled parts
// the head: a-d the leather hood, s its strap, 1-4 the respirator's beak, g G the lens's brass rim, e E k the lens
const HEAD = [
  '.....abbcc.............',
  '...aabbccdd............',
  '..aabbbccdd............',
  '..aabbcgGGg34..........',
  '.ssssgGEEeG3445........',
  '.aabbgGEekG3445554.....',
  '.aabbcgGkkg3t4t4t4543..',
  '..aabbcggg223333334432.',
  '...aabb.1222222..23332.',
  '....aab..111......1221.',
  '.....aa............11..',
  '......a................',];
const TILT = { level: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], down: [2, 2, 1, 1, 1, 0, 0, 0, -1, -1, -2, -2], up: [-2, -2, -1, -1, -1, 0, 0, 0, 0, 1, 1, 2] };
const cache = new Map();
function head(tilt, lens) {
  const id = tilt + lens; let g = cache.get(id); if (g) return g;
  const off = TILT[tilt], rows = HEAD.map((r, i) => '.'.repeat(3 + off[i]) + r + '.'.repeat(3 - off[i]));
  const L3 = [[BLK[1], BLK[2], BLK[0]], [ACID[4], ACID[6], ACID[2]], [ACID[5], WHITE, ACID[3]], [ACID[6], WHITE, ACID[5]]][lens];
  g = grid(rows.join('\n'), { a: HIDE[1], b: HIDE[2], c: HIDE[3], d: HIDE[5], s: HIDE[0], 1: HEMP[1], 2: HEMP[2], 3: HEMP[3], 4: HEMP[4], 5: HEMP[5], t: HEMP[1], g: BRASS[3], G: BRASS[5], e: L3[0], E: L3[1], k: L3[2] });
  g.pivot = [9 + off[10], 10]; g.back = [5 + off[8], 8]; g.eye = [10 + off[4], 4];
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
// a round-bottomed flask, corked: k the cork, g its glass, H the light on it, L l its liquor
const FLASK = `
  ...kk...
  ...gg...
  ...gg...
  ..gLLg..
  .gLLllg.
  gLllllHg
  gllllHHg
  glllllHg
  .gllllg.
  ..gggg..`;
const LIQ = { g: [ACID[4], ACID[6]], r: [RED[2], RED[4]], y: [YEL[2], YEL[4]], v: [VIO[3], VIO[5]], w: [FIRE[4], WHITE], s: [BILE[3], BILE[5]] };
const flask = (kind) => mk('fl' + kind, FLASK, { k: HEMP[4], g: GLASS[3], H: GLASS[5], l: LIQ[kind][0], L: LIQ[kind][1] });
// the same flask at a quarter turn (0 upright, 1 on its side to the right, 2 upside down, 3 to the left): exact
function turned(g, q) { const o = new Img(q & 1 ? g.h : g.w, q & 1 ? g.w : g.h); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const c = g.get(x, y); if (!c) continue; if (q === 0) o.px(x, y, c); else if (q === 1) o.px(g.h - 1 - y, x, c); else if (q === 2) o.px(g.w - 1 - x, g.h - 1 - y, c); else o.px(y, g.w - 1 - x, c); } return o; }

// smoke and gas in hard clusters: [x, y, r] (frame px), laid tone by tone so that the puffs run together
function puffs(L, list, Rp = BILE, lo = 2) {
  for (const [x, y, r] of list) L.ellipse(x, y, r, r * 0.86, Rp[lo]);
  for (const [x, y, r] of list) if (r > 2) L.ellipse(x - r * 0.14, y - r * 0.16, r * 0.82, r * 0.7, Rp[lo + 1]);
  for (const [x, y, r] of list) if (r > 4) L.ellipse(x - r * 0.4, y - r * 0.42, r * 0.34, r * 0.24, Rp[lo + 2]);
}
// one billowing mass of gas standing on (cx, cy): a few great lobes of unequal size, each lit from the upper left and laid
// over the one before, lesser swells breaking its edge, holes torn in it as it ages, wisps leaving it
function billow(L, cx, cy, k, age, seed) {
  const LB = [[-16, -9, 15, 10], [22, -8, 11, 8], [5, -13, 19, 13], [-9, -27, 14, 11], [11, -33, 15, 12], [-2, -46, 11, 9], [16, -50, 7, 6]].map(([x, y, rx, ry], i) => [cx + x * k + [1, -1, 0, 1][(i + age) & 3], cy + y * k - age * (1 + i * 0.25), rx * k, ry * k]);
  const all = [...LB], holes = [], nh = age < 1 ? 1 : age < 3 ? 2 : (age - 2) * 3 + 1;
  for (let i = 0; i < 13; i++) { const a = hash(i, seed, 1) * Math.PI * 2, l = LB[i % 7]; all.push([l[0] + Math.cos(a) * l[2] * 0.95, l[1] + Math.sin(a) * l[3] * 0.95, (3 + hash(i, seed, 2) * 3.5) * k, (2.5 + hash(i, seed, 3) * 2.5) * k]); }
  for (let i = 0; i < nh; i++) { const l = LB[(i + 2) % 7], a = hash(i, seed, 5) * Math.PI * 2, d = 0.4 + hash(i, seed, 6) * 0.5; holes.push([l[0] + Math.cos(a) * l[2] * d, l[1] + Math.sin(a) * l[3] * d, 2.5 + hash(i, seed, 7) * (2 + age * 0.7), 2 + hash(i, seed, 8) * (1.5 + age * 0.5)]); }
  const inE = (e, x, y) => { const u = (x - e[0]) / e[2], v = (y - e[1]) / e[3]; return u * u + v * v; };
  for (let y = R(cy - 62 * k - age * 2); y < cy; y++) for (let x = R(cx - 36 * k); x <= cx + 38 * k; x++) {
    let own = null; for (const e of all) if (inE(e, x + 0.5, y + 0.5) <= 1) own = e;
    if (!own || holes.some((h) => inE(h, x + 0.5, y + 0.5) <= 1)) continue;
    // a lit cap on the lobe's upper left, a crescent of shade along its lower right: curved, never a straight band
    const cap = inE([own[0] - own[2] * 0.2, own[1] - own[3] * 0.26, own[2] * 0.72, own[3] * 0.62], x + 0.5, y + 0.5), core = inE([own[0] - own[2] * 0.36, own[1] - own[3] * 0.44, own[2] * 0.34, own[3] * 0.24], x + 0.5, y + 0.5), sh = inE([own[0] - own[2] * 0.1, own[1] - own[3] * 0.14, own[2] * 0.96, own[3] * 0.94], x + 0.5, y + 0.5);
    L.px(x, y, BILE[core <= 1 && own[2] > 12 ? 5 : cap <= 1 ? 4 : sh > 1 ? 2 : 3]);
  }
  for (let i = 0; i < 2 + (age > 2 ? 2 : 0); i++) { const x = R(cx + (hash(i, seed, 9) - 0.5) * 46 * k), y = R(cy - (44 + hash(i, seed, 10) * 20) * k - age * 2.5); L.rect(x, y, 4, 2, BILE[3]); L.rect(x + 1, y - 1, 3, 1, BILE[4]); L.rect(x + 3, y + 2, 2, 1, BILE[2]); }
}
const drops = (L, q, n, seed, r, c = ACID) => { for (let i = 0; i < n; i++) { const a = Math.PI * (1.05 + hash(i, seed, 1) * 0.9), d = r * (0.45 + hash(i, seed, 2) * 0.6), x = R(q[0] + Math.cos(a) * d), y = R(q[1] + Math.sin(a) * d * 0.9); L.rect(x, y, 2, 2, c[4]); L.px(x, y, c[6] ?? c[5]); } };

// ---------------------------------------------------------------- the pose of a key
const rest = () => ({ hip: [-2, -29], lean: 27, head: 'level', nf: [5, 0], ff: [-8, 0], nh: [13, -35], fh: [5, -27], nfl: 'g', ffl: null, fhand: 'fist', slosh: 0, ret: 0, lens: 1, flv: 0, cloud: 0, pool: 0, spray: 0 });
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 4, 2];
const T = {
  // the flask: carried back over his shoulder, the other hand pointing where it will go, held, and thrown overarm;
  // then a fresh one off the belt
  throw: {
    hip: [[0, 0], [-1, 0], [-2, 0], [-3, 0], [-3, 0], [0, 0], [3, 1], [3, 1], [2, 0], [1, 0], [0, 0], [0, 0]],
    lean: [18, 12, 6, -3, -6, 9, 27, 30, 27, 24, 21, 18],
    head: ['level', 'up', 'up', 'up', 'up', 'level', 'down', 'down', 'level', 'level', 'level', 'level'],
    nh: [[10, -40], [2, -48], [-8, -52], [-12, -50], [-13, -51], [2, -58], [20, -46], [22, -34], [16, -28], [8, -25], [11, -31], [13, -35]],
    nfl: ['g', 'g', 'g', 'g', 'g', 'g', null, null, null, 'g', 'g', 'g'],
    fh: [[8, -32], [13, -36], [17, -40], [19, -42], [19, -43], [13, -36], [4, -28], [2, -26], [4, -27], [5, -27], [5, -27], [5, -27]],
    fhand: ['fist', 'open', 'open', 'open', 'open', 'open', 'fist', 'fist', 'fist', 'fist', 'fist', 'fist'],
    lens: [1, 1, 2, 3, 3, 2, 1, 1, 1, 1, 1, 1], slosh: [0, 0.3, 0.5, 0.5, 0.4, 0, -0.5, -0.5, -0.3, 0, 0.2, 0],
    ff: [[-5, 0], [-6, 0], [-7, 0], [-8, 0], [-8, 0], [-6, 0], [-5, 0], [-5, 0], [-5, 0], [-5, 0], [-5, 0], [-5, 0]],
  },
  // the volatile one: two flasks brought up before his lens, the red poured into the green till it turns and boils
  // white (held), then hurled two-handed; it splits in three in the air
  hurl: {
    hip: [[0, 0], [0, 0], [0, -1], [0, -1], [0, -1], [-2, -1], [3, 1], [3, 2], [2, 1], [1, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
    lean: [18, 15, 12, 9, 9, -3, 27, 33, 27, 24, 21, 18, 18, 18],
    head: ['level', 'level', 'up', 'up', 'up', 'up', 'down', 'down', 'level', 'level', 'level', 'level', 'level', 'level'],
    nh: [[13, -38], [14, -45], [13, -51], [13, -53], [13, -53], [2, -58], [21, -47], [23, -35], [18, -30], [9, -25], [11, -30], [13, -35], [13, -35], [13, -35]],
    fh: [[4, -26], [8, -36], [14, -54], [17, -60], [17, -61], [5, -61], [19, -50], [18, -38], [12, -30], [6, -27], [5, -27], [5, -27], [5, -27], [5, -27]],
    nfl: ['g', 'g', 'g', 'v', 'w', 'w', null, null, null, 'g', 'g', 'g', 'g', 'g'],
    ffl: [null, 'r', 'r', 'r', 'r', null, null, null, null, null, null, null, null, null],
    pour: [0, 0, 0, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    lens: [1, 2, 2, 3, 3, 3, 2, 1, 1, 1, 1, 1, 1, 1], slosh: [0, 0.2, 0.3, 0.3, 0.3, 0.6, -0.6, -0.5, -0.3, 0, 0.2, 0, 0, 0],
  },
  // the screen: a grey flask off his belt, up, and smashed at his own feet; the gas stands up over him and he backs
  // away inside it, an arm across his beak; it thins and leaves him bent and coughing
  screen: {
    hip: [[0, 0], [0, -1], [1, 4], [0, 3], [0, 2], [0, 1], [0, 1], [0, 1], [0, 3], [0, 1]],
    lean: [18, 3, 39, 30, 24, 21, 21, 24, 33, 24],
    head: ['level', 'up', 'down', 'down', 'down', 'level', 'level', 'down', 'down', 'level'],
    nh: [[9, -28], [6, -53], [13, -12], [11, -22], [9, -28], [8, -30], [8, -30], [10, -33], [9, -30], [12, -34]],
    nfl: ['s', 's', null, null, null, null, null, null, null, 'g'],
    fh: [[5, -27], [8, -34], [9, -40], [11, -44], [11, -45], [11, -45], [11, -45], [11, -44], [10, -40], [6, -30]],
    cloud: [0, 0, 1, 2, 3, 4, 5, 6, 7, 0], lens: [1, 2, 3, 2, 1, 1, 1, 1, 1, 1],
  },
  hurt: {
    hip: [[-2, 0], [-4, 1], [-3, 1], [-1, 0]], lean: [-6, -12, -3, 12], head: ['up', 'up', 'level', 'level'],
    nh: [[14, -40], [15, -44], [14, -38], [13, -36]], fh: [[-6, -30], [-9, -34], [-4, -30], [3, -28]], fhand: ['open', 'open', 'open', 'fist'],
    slosh: [0.6, -0.6, 0.4, 0], lens: [3, 3, 2, 1], ff: [[-7, 0], [-9, 0], [-8, 0], [-6, 0]], nf: [[2, 2], [0, 0], [0, 0], [2, 0]], spray: [1, 0, 0, 0],
  },
  // struck, the retort on his back cracks and bursts; he claws at its straps as the liquor runs down him, sinks into
  // the pool it makes, and goes down in it (the heap of the last keys is drawn by heap())
  death: {
    hip: [[-3, 1], [-4, 2], [-3, 6], [-3, 11], [-2, 15], [-3, 18]],
    lean: [-9, 0, 15, 30, 54, 78], head: ['up', 'up', 'down', 'down', 'down', 'down'],
    nh: [[12, -42], [2, -44], [-2, -40], [6, -18], [12, -8], [16, -3]], fh: [[-8, -34], [-5, -42], [-4, -38], [4, -16], [10, -6], [16, -2]],
    nfl: ['g', null, null, null, null, null], fhand: ['open', 'open', 'open', 'open', 'open', 'open'], nhand: ['fist', 'open', 'open', 'open', 'open', 'open'],
    nf: [[1, 0], [0, 0], [2, 0], [-2, 0], [-8, 0], [-12, 0]], ff: [[-8, 0], [-8, 0], [-9, 0], [-12, 0], [-15, 0], [-18, 0]],
    ret: [1, 2, 2, 2, 2, 2], spray: [1, 3, 2, 1, 0, 0], pool: [0, 0, 1, 2, 3, 4], lens: [3, 3, 2, 2, 1, 1], low: [0, 0, 0, 1, 1, 1],
  },
  jump: { hip: [[0, 5], [0, -2], [0, 0]], lean: [27, 9, 6], head: ['level', 'up', 'down'], nf: [[4, 0], [2, 5], [5, 2]], ff: [[-6, 0], [-6, 3], [-4, 5]], nh: [[13, -30], [12, -40], [11, -42]], fh: [[6, -24], [0, -30], [-6, -40]], slosh: [0.3, -0.4, 0.4] },
  land: { hip: [[0, 6], [0, 2]], lean: [30, 24], head: ['down', 'level'], nf: [[5, 0], [4, 0]], ff: [[-7, 0], [-6, 0]], nh: [[14, -28], [13, -32]], fh: [[7, -22], [6, -25]], slosh: [-0.5, 0.3] },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = T[name];
  if (c) for (const k of Object.keys(c)) { const v = c[k][j]; if (v === undefined) continue; p[k] = k === 'hip' ? add(p.hip, v) : v; }
  p.flv = j; if (c && name !== 'death' && name !== 'hurt') p.lean += 9;
  if (name === 'idle') {
    // he turns the flask in the light and peers at it; the lens catches it once a cycle
    p.hip = [-2, -29 + [0, 0, 1, 1, 1, 0, 0, 0][j]]; p.lean = [27, 27, 27, 30, 30, 30, 27, 27][j];
    p.nh = [[13, -35], [14, -36], [15, -37], [15, -38], [14, -39], [13, -38], [12, -37], [12, -36]][j]; p.head = j >= 2 && j <= 5 ? 'down' : 'level';
    p.lens = [1, 1, 1, 2, 3, 2, 1, 1][j]; p.slosh = [0, 0.2, 0.3, 0.2, 0, -0.2, -0.3, -0.2][j]; p.fh = [5, -27 + [0, 0, 1, 1, 1, 0, 0, 0][j]];
  } else if (name === 'walk') {
    const q1 = j, q2 = (j + 4) % 8; p.nf = [1 + 3 * STEP[q1], LIFT[q1]]; p.ff = [-3 + 3 * STEP[q2], LIFT[q2]];
    p.hip = [-1, -29 + [1, 0, -1, 0, 1, 0, -1, 0][j]]; p.lean = 30; p.nh = [15, -34 + [1, 0, -1, 0, 1, 0, -1, 0][j]];
    p.fh = [4 + [3, 2, 0, -2, -3, -2, 0, 2][j], -26]; p.slosh = [0.4, 0.2, 0, -0.2, -0.4, -0.2, 0, 0.2][j]; p.lens = 1 + (j === 2 || j === 6 ? 1 : 0);
  }
  return p;
}

// ---------------------------------------------------------------- the retort on his back, in the trunk's frame
function retort(L, JT, p) {
  const c = JT.at(11, -13.5), cx = R(c[0]), cy = R(c[1]), r = 7.2, broken = p.ret === 2;
  sculpt(L, JT.pts([[4, -8.5], [17, -8.5], [17, -5.5], [4, -5.5]]), BRASS, { bevel: 1, base: 0.5, contrast: 0.5 });   // its cradle, strapped to him
  if (!broken) tube(L, [[cx + 1, cy - 6], JT.at(19.5, -14), JT.at(22.5, -9.5), JT.at(21.5, -6.5)], 2, GLASS, 3);     // the swan neck
  const lvl = broken ? 3.5 : 0.5;
  for (let y = cy - 8; y <= cy + 8; y++) for (let x = cx - 8; x <= cx + 8; x++) {
    const d = hypot(x - cx + 0.5, y - cy + 0.5); if (d > r) continue;
    if (broken && y < cy - 1 + ((x * 3 + 1) % 4 === 0 ? -2 : (x & 1 ? 0 : 1))) continue;                                 // its top gone: a jagged lip
    const surf = cy + lvl + p.slosh * (x - cx);
    if (d > r - 1.3) L.px(x, y, GLASS[x - cx + (y - cy) < -1 ? 4 : 2]);
    else if (y >= surf) L.px(x, y, y - surf < 1 ? ACID[6] : d > r - 2.6 ? ACID[3] : ACID[4]);
    else L.px(x, y, GLASS[x - cx + (y - cy) < -3 ? 1 : 0]);
  }
  if (!broken) { L.rect(cx - 4, cy - 4, 2, 1, GLASS[5]); L.px(cx - 4, cy - 3, GLASS[5]); for (const [bx, by] of [[-1 + (p.flv % 3), 3 - (p.flv % 4)], [2 - (p.flv % 2), 2 - ((p.flv + 2) % 4)]]) L.px(cx + bx, cy + by, ACID[6]); }
  if (p.ret === 1) { L.line(cx - 3, cy - 5, cx - 1, cy - 1, GLASS[5]); L.line(cx - 1, cy - 1, cx - 3, cy + 2, GLASS[5]); }
  if (p.spray) drops(L, [cx, cy - 3], 3 + p.spray * 2, p.flv, 6 + p.spray * 4);
  return [cx, cy];
}
// ---------------------------------------------------------------- one key
function paint(st, f) {
  const { P } = st, p = pose(f), { name, j } = f, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  if (name === 'death' && j >= 6) return heap(st, f);
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t));
  const neck = wT(17, 0.5), shN = wT(16.5, -1.5), shF = wT(16, 2.5);
  const arm = (L, sh, hand, far, kind, fl) => {
    const C = far ? COAT_F : COAT, B = far ? RUB_F : RUB, el = ikp(sh, hand, 8.5, 9, 1).mid, d = sub(hand, el), l = hypot(d[0], d[1]) || 1, wr = add(hand, d, -2 / l);
    st.limb(L, sh, el, 3.4, 3, C, { belly: 0.1, bevel: 2.2, base: far ? 0.5 : 0.68, contrast: 0.56 });
    st.limb(L, el, wr, 3.3, 2.5, B, { belly: 0.1, bevel: 2, base: 0.5, contrast: 0.6, spec: !far });           // the rubber gauntlet,
    const cu = joint(P(el), angOf(P(el), P(wr)), 3); L.poly(cu.pts([[-1, -3.8], [1.4, -3.8], [1.4, 3.8], [-1, 3.8]]), B[far ? 3 : 4]);   // and its rolled cuff
    if (fl) { const g = flask(fl); st.stamp(L, g, [3, 1], add(hand, [0, -1])); }
    st.stamp(L, kind === 'open' ? mk('open' + far, OPEN, SP(B)) : mk('fist' + far, FIST, SP(B)), kind === 'open' ? [2, 3] : [2, 2], hand);
  };
  const leg = (L, q, far) => {
    const B = far ? BLK_F : BLK, knee = [(p.hip[0] + q[0]) / 2 + 2, min(-4, max(-16, p.hip[1] + 13)) - q[1] * 0.4], an = [q[0] - 0.5, -3.5 - q[1]];
    st.limb(L, knee, an, 3.3, 2.7, B, { belly: 0.12, bevel: 2, base: far ? 0.45 : 0.6, contrast: 0.7, spec: !far });
    st.stamp(L, mk('boot' + far, BOOT, SP(B)), [2, 3], [q[0], -q[1] - 0.01]);
  };
  const G0 = head(p.head, p.lens), hq = add(add(neck, dir(180 - p.lean), 3), [2, 0]), hx = R(P(hq)[0]) - G0.pivot[0], hy = R(P(hq)[1]) - G0.pivot[1];

  // ---- behind him: the far arm, the retort and the hose from his beak into it
  st.part((L) => arm(L, shF, p.fh, 1, p.fhand, p.ffl));
  let bulb = [0, 0];
  st.part((L) => { bulb = retort(L, JT, p); if (p.ret < 2) tube(L, [[hx + G0.back[0], hy + G0.back[1]], JT.at(19, -5), JT.at(16.5, -9)], 2, BLK, 3); }, { sep: GLASS[0] });
  // ---- legs in rubber boots; the coat's skirt to the knee; the apron over its front
  st.part((L) => { leg(L, p.ff, 1); leg(L, p.nf, 0); }, { sep: BLK[0] });
  const xb = min(p.nf[0], p.ff[0]) - 4, xf = max(p.nf[0], p.ff[0]) + 4.5, hemY = min(-6, p.hip[1] + 17) - max(p.nf[1], p.ff[1]) * 0.5;
  st.part((L) => {
    drape(L, [-5.8, -3, 0, 3, 5.8].map((t) => JT.at(1, t)), [0, 1, 2, 3, 4].map((i) => P([xb + ((xf - xb) * i) / 4, hemY - (i === 2 ? 1 : 0)])), COAT, { folds: 3, depth: 0.34, base: 0.6, phase: name === 'walk' ? j * 0.25 : 0 });
    const m = drape(L, [1, 3.4, 6.2].map((t) => JT.at(1, t)), [0, 1, 2].map((i) => P([xf - 7.5 + i * 4.2, hemY + 2.4])), HIDE, { folds: 2, depth: 0.26, base: 0.52 });
    inlay(L, m, (M) => { const q = P([xf - 3, hemY - 3]); M.rect(R(q[0]), R(q[1]), 2, 3, ACID[3]); M.px(R(q[0]), R(q[1]), ACID[5]); M.rect(R(q[0]) - 3, R(q[1]) - 5, 2, 2, VIO[2]); });   // its stains
  }, { sep: COAT[0] });
  // ---- the trunk: a quilted back bent over his work, the apron's bib, the belt and its flasks
  st.part((L) => {
    const m = sculpt(L, JT.pts([[0, -5.6], [6, -6.2], [12, -7.2], [16, -6], [18.5, -2], [18.5, 3], [15, 5.6], [8, 5.6], [0, 5.8], [-1.5, 0]]), COAT, { bevel: 4, base: 0.62, contrast: 0.58, fn: (x, y, v) => { const [s, t] = JT.st(x, y), a = R(s + t), b = R(s - t) + 60; return a % 5 === 0 || b % 5 === 0 ? v - 0.2 : v; } });
    inlay(L, m, (M) => {
      sculpt(M, JT.pts([[14.5, 2.4], [14.5, 6.5], [0, 6.8], [0, 0.8]]), HIDE, { bevel: 1.4, base: 0.56, contrast: 0.5 });
      M.poly(JT.pts([[14, 2], [18.6, -0.6], [18.6, 0.6], [14.6, 3.4]]), HIDE[2]);                                             // the bib's neck strap
      M.poly(JT.pts([[-0.2, -7], [2.2, -7], [2.2, 7], [-0.2, 7]]), (x2, y2) => HIDE[JT.st(x2, y2)[0] > 1.2 ? 2 : 0]);       // the belt
    });
    const bk = JT.at(1, 3.6); L.rect(R(bk[0]) - 1, R(bk[1]) - 1, 3, 3, BRASS[4]); L.px(R(bk[0]) - 1, R(bk[1]) - 1, BRASS[6]); L.px(R(bk[0]), R(bk[1]), BRASS[1]);
    // the flasks at his belt: red, violet, yellow; a cork, the glass, a light on it
    [[-4.8, RED], [-0.8, VIO], [3.2, YEL]].forEach(([t, C], i) => { if (i === 0 && p.ffl) return; const q = JT.at(-0.6, t), x = R(q[0]), y = R(q[1]); L.rect(x, y - 1, 2, 1, HEMP[4]); L.rect(x - 1, y, 3, 4, C[2]); L.rect(x - 1, y, 1, 3, C[C.length - 1]); L.rect(x, y + 3, 2, 1, C[1]); });
  }, { sep: COAT[0] });
  // ---- the head in its hood and beak
  st.part((L) => { L.blit(G0, hx, hy); }, { sep: HIDE[0] });
  // ---- the near arm and what it holds
  st.part((L) => arm(L, shN, p.nh, 0, p.nhand || 'fist', p.nfl), { sep: COAT[0] });

  // ---- the moves' own
  let tip = add(p.nh, [2, -4]);
  if (p.pour) st.part((L) => {
    // the red runs into the green: it turns, then boils white and spits
    const a = P(add(p.fh, [-1, -2])), b = P(add(p.nh, [0, -8])); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), RED[3]); L.line(R(a[0]) + 1, R(a[1]), R(b[0]) + 1, R(b[1]), RED[4]);
    if (p.pour > 1) { const q = P(add(p.nh, [0, -9])); puffs(L, [[q[0] - 2, q[1] - 4, 3], [q[0] + 3, q[1] - 8, 2.5], [q[0] - 1, q[1] - 12, 2]], [VIO[2], VIO[3], VIO[4], VIO[5], WHITE], 1); drops(L, q, 5, j, 9, [0, 0, 0, 0, FIRE[4], 0, WHITE]); }
  });
  if (name === 'throw' && j === 6) st.under((L) => smear(L, [[-13, -52], [-6, -60], [5, -63], [15, -57], [21, -47]].map(P), 8, SMEAR, { side: -1 }));
  if (name === 'hurl' && j === 6) st.under((L) => smear(L, [[2, -60], [9, -63], [16, -59], [21, -51]].map(P), 9, [VIO[3], VIO[4], VIO[5], WHITE], { side: -1 }));
  if (name === 'throw' || name === 'hurl') tip = j >= 6 ? add(p.nh, [3, -4]) : add(p.nh, [0, -6]);
  if (p.cloud) st.part((L) => {
    // the gas: it bursts at his feet, stands up over him, drifts and thins
    const s = p.cloud, c = P([p.hip[0] + 6, 0]), k = [0, 0.4, 0.75, 1, 1, 0.95, 0.8, 0.5][s], up = [0, 0, 0, 0, 2, 5, 9, 13][s];
    if (s === 1) { drops(L, [c[0] + 8, c[1] - 3], 6, 2, 11, [0, 0, 0, 0, GLASS[4], 0, GLASS[5]]); puffs(L, [[c[0] + 8, c[1] - 5, 7], [c[0] + 1, c[1] - 4, 5], [c[0] + 15, c[1] - 4, 5]]); return; }
    billow(L, c[0], c[1], [0, 0, 0.7, 1, 1, 1, 0.95, 0.85][s], [0, 0, 0, 0, 1, 2, 3, 5][s], 11);
    // his lens through it, as it rises and as it thins
    if (s === 2 || s >= 6) { L.rect(hx + G0.eye[0], hy + G0.eye[1], 2, 2, ACID[5]); L.px(hx + G0.eye[0], hy + G0.eye[1], WHITE); }
  });
  if (p.pool) st.under((L) => { const c = P([p.hip[0], 0]), w = [0, 10, 18, 26, 30][p.pool]; L.rect(R(c[0] - w), R(c[1]) - 2, w * 2, 2, ACID[4]); L.rect(R(c[0] - w + 2), R(c[1]) - 2, w * 2 - 6, 1, ACID[6]); L.rect(R(c[0] - w - 2), R(c[1]) - 1, 2, 1, ACID[3]); });
  st.aim(tip);
  const low = p.low ? 42 : 52;
  return st.done({ body: [p.hip[0] - 6, -low, 16, low], keep: (c) => GLOW.has(c), anch: { apron: [xf - 3.5, hemY + 1.5], strings: wT(1, -5.2), hose: W([bulb[0] - 3, bulb[1] + 5]) } });
}
// the end of him: face down in his own liquor, the coat a low heap, the retort's shards on it, the lens going dark
function heap(st, f) {
  const { P } = st, j = f.j, k = j - 6, h = [8, 7, 6, 6][k];
  st.under((L) => { const c = P([0, 0]), w = [32, 36, 40, 42][k]; L.rect(R(c[0] - w), R(c[1]) - 2, w * 2, 2, ACID[4]); L.rect(R(c[0] - w + 3), R(c[1]) - 2, w * 2 - 9, 1, ACID[k < 3 ? 6 : 5]); L.rect(R(c[0] - w - 3), R(c[1]) - 1, 3, 1, ACID[3]); L.rect(R(c[0] + w), R(c[1]) - 1, 2, 1, ACID[3]); });
  st.part((L) => {
    const m = sculpt(L, [[-20, -1], [-18, -h * 0.5], [-11, -h], [-2, -h * 0.9], [7, -h * 0.6], [14, -4], [17, -1]].map(P), COAT, { bevel: 3, base: 0.48, contrast: 0.6, fn: (x, y, v) => ((x + y) % 5 === 0 || (x - y + 300) % 5 === 0 ? v - 0.17 : v) });
    inlay(L, m, (M) => { M.poly([[2, -h * 0.8], [9, -h * 0.5], [14, -4], [15, -1], [4, -1]].map(P), HIDE[2]); M.poly([[4, -h * 0.7], [9, -h * 0.5], [12, -4], [6, -3]].map(P), HIDE[3]); });
    // a boot out behind, a gauntlet flung forward
    const b = P([-22, -1]); L.blit(mk('boot0', BOOT, SP(BLK)), R(b[0]) - 6, R(b[1]) - 3, { flip: true });
  }, { sep: COAT[0] });
  st.part((L) => {
    // what is left of the retort: its cradle, the bowl's lower half, shards
    const c = P([-9, -h - 1]), cx = R(c[0]), cy = R(c[1]);
    L.rect(cx - 6, cy + 2, 12, 2, BRASS[3]); L.rect(cx - 6, cy + 2, 12, 1, BRASS[5]);
    for (let y = -3; y <= 6; y++) for (let x = -7; x <= 7; x++) { const d = hypot(x + 0.5, y + 0.5), top = [0, -3, -1, 0, 1, 0, -2, 0, 1, 0, -1, -3, 0, 1, 0][x + 7]; if (d > 6.8 || y < top || (y < 0 && d < 5.4)) continue; L.px(cx + x, cy - 5 + y, d > 5.4 ? GLASS[x + y < 0 ? 5 : 3] : y >= 2 ? (y === 2 ? ACID[6] : k < 3 ? ACID[4] : ACID[3]) : GLASS[1]); }
    for (const [x, y] of [[12, -3], [-17, -2], [20, -2]]) { const q = P([x, y]); L.rect(R(q[0]), R(q[1]), 2, 1, GLASS[4]); L.px(R(q[0]), R(q[1]) - 1, GLASS[5]); }
  });
  st.part((L) => { const G0 = head('level', k < 1 ? 2 : k < 3 ? 1 : 0), q = P([14, -1]); L.blit(G0, R(q[0]) - G0.pivot[0], R(q[1]) - 11); }, { sep: HIDE[0] });
  if (k < 3) st.part((L) => { const c = P([-4, -h - 4]); puffs(L, [[c[0] - 6, c[1] - 4 - k * 5, 4 - k], [c[0] + 5, c[1] - 9 - k * 6, 3.4 - k * 0.6], [c[0] + 14, c[1] - 2 - k * 4, 3 - k * 0.7]]); });
  return st.done({ body: [-12, -12, 24, 12], keep: (c) => GLOW.has(c), anch: { apron: [12, -3], strings: [-12, -6], hose: [-14, -5] } });
}

// ---------------------------------------------------------------- his missiles
// a flask tumbling through its four quarter turns; the burst and the puddle it leaves; the gas left where he stood
function tumbling(kind, halo) {
  const g = flask(kind);
  return [0, 1, 2, 3].map((q) => { const t = turned(g, q), im = new Img(t.w + 4, t.h + 4); im.blit(t, 2, 2); im.outline(halo || PAL.INK); if (halo) { for (const [x, y] of [[0, 1 + q], [im.w - 1, im.h - 2 - q]]) im.px(x, y, WHITE); } return { img: im, ox: im.w >> 1, oy: im.h >> 1 }; });
}
function splashes() {
  const W = 36, H = 18, out = [];
  for (let i = 0; i < 4; i++) {
    const im = new Img(W, H), w = [9, 13, 15, 15][i], cx = W >> 1, by = H - 2;
    im.rect(cx - w, by - 1, w * 2, 2, ACID[4]); im.rect(cx - w + 2, by - 1, w * 2 - 5, 1, ACID[i === 3 ? 5 : 6]); im.rect(cx - w - 2, by, 2, 1, ACID[3]); im.rect(cx + w, by, 2, 1, ACID[3]);
    if (i === 0) { for (const [x, y] of [[-8, -8], [-3, -12], [4, -11], [9, -7], [0, -6]]) { im.rect(cx + x, by + y, 2, 3, ACID[5]); im.px(cx + x, by + y, ACID[6]); } im.rect(cx - 4, by - 5, 8, 4, ACID[5]); im.rect(cx - 2, by - 5, 4, 2, ACID[6]); for (const [x, y] of [[-11, -4], [10, -3]]) { im.rect(cx + x, by + y, 2, 1, GLASS[4]); im.px(cx + x, by + y - 1, GLASS[5]); } }
    else if (i === 1) { for (const [x, y] of [[-12, -5], [-5, -8], [6, -7], [12, -4]]) { im.rect(cx + x, by + y, 2, 2, ACID[5]); im.px(cx + x, by + y, ACID[6]); } }
    else { for (const [x, y] of i === 2 ? [[-7, -3], [5, -5]] : [[-3, -5], [8, -3]]) { im.rect(cx + x, by + y, 2, 2, ACID[5]); im.px(cx + x, by + y, ACID[6]); im.px(cx + x + 1, by + y - 3, BILE[4]); im.px(cx + x + 1, by + y - 4, BILE[4]); } }
    im.outline(ACID[1]); out.push({ img: im, ox: cx, oy: by });
  }
  return out;
}
function gas() {
  return [0, 1, 2].map((i) => { const im = new Img(72, 84); billow(im, 36, 80, [0.95, 0.9, 0.8][i], [2, 3, 5][i], 11); im.outline(BILE[1]); return { img: im, ox: 36, oy: 80 }; });
}
export function bakeKind() {
  const C = (name, n, dur, o) => clip(K, name, n, dur, paint, o);
  return {
    clips: {
      idle: C('idle', 8, 7, { loop: true }),
      walk: C('walk', 8, 5, { loop: true }),
      throw: C('throw', 12, [3, 3, 4, 9, 9, 3, 3, 3, 4, 4, 5, 5], { ev: { 6: 'flask' } }),
      hurl: C('hurl', 14, [3, 3, 4, 10, 10, 4, 3, 3, 3, 4, 4, 5, 5, 4], { ev: { 6: 'volatile' } }),
      screen: C('screen', 10, [3, 4, 3, 5, 6, 6, 6, 6, 8, 8]),
      hurt: C('hurt', 4, [3, 4, 5, 5]),
      death: C('death', 10, [4, 4, 4, 5, 5, 5, 5, 6, 7, 17]),
      jump: C('jump', 3, [6, 8, 8]),
      land: C('land', 2, [4, 6]),
    },
    shots: { flask: tumbling('g'), volatile: tumbling('w', VIO[4]), splash: splashes(), gas: gas() },
  };
}

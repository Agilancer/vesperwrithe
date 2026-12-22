// The Coffin Stag (Black Procession 1, Gallowswood). A great black hart half gone to bone: a bare skull with a
// soul-light in the socket, bare cannon bones under ragged hide cuffs, a flank fallen in on its ribs with the same light
// behind them, a silver ruff under the neck, a crimson pall with a gold fringe over its back, and a rack of old bone
// grown like two arms from its brow, a hand about each end of the coffin it bears, corpse-candles on the knuckles.
// Faces right, soles on y = 0. Painted on the redo stage (_stage.mjs) with the forge; nothing is turned or scaled as a
// bitmap. The pall's tails, the mourning ribbon and the bell are cloth the game hangs on it
// (src/foes/procession_arts/p01.js): this painter gives their hoists (anch) and the candles' wicks (fl).
import { stage, joint, sculpt, trim, rivets, engrave, drape, smear, angOf, inlay, ikp, add, sub, dir, mix, dim, grid, Img, R, sin, cos, abs, min, max, PI, hypot, lerp, hash, ON, PAL } from './_stage.mjs';
import { ribbon, band } from '../../../rig.mjs';

// a blow's box may be less than what is painted, never more: cut to the band the first Stag's answers leave free
// (top, low: heights over the floor; near, far: px from where it set out, its own steps counted in)
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = R((f.reach || 0) * min(1, max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = max(x, near - go), y0 = max(y, top); return [x0, y0, min(x + w, far - go) - x0, min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_BEASTS: Z, FOES_DEAD: D, ENV } = PAL;
const HIDE = Z.crow, MANE = Z.wolf, BONE = D.bone, HORN = D.boneOld, WOOD = ENV.wood, IRON = ENV.iron, GOLD = ENV.gold, PALL = ENV.carpet, SOUL = D.soul, WAX = ENV.wax, FIRE = ENV.flame, MAR = D.marrow, HOOF = Z.claw;
const HIDE_F = dim(HIDE, 1), BONE_F = dim(BONE, 1), HOOF_F = dim(HOOF, 1);
const SMEAR = [SOUL[2], SOUL[3], SOUL[4], SOUL[5]], DUST = [MANE[2], MANE[3], MANE[4]];

// what the clips are made of beside the roster's three: the corpse-candles (wake), the hearse (a long trampling
// charge) and the bow (rack and coffin lowered before it as a tower shield)
export const plan = {
  classes: { wake: 'chant', hearse: 'sweep' },
  distances: { hearse: 86 },
  // (the bow gives ground as it comes down: a short hop back, so the coffin stands between them and not on him)
  clips(make) { make('bow', 9, [3, 3, 4, 6, 6, 6, 4, 3, 3], (j) => ({ guard: [0.3, 0.75, 1, 1, 1, 1, 0.7, 0.35, 0][j], adv: [-6, -8, -4, 0, 0, 0, 0, 0, 0][j] })); },
};

// ---------------------------------------------------------------- measures
const SPINE = [35, -7];                                  // hip -> withers, standing level
const FORE = { up: 14.5, low: 14.5 }, HIND = { fem: 15, tib: 18, can: 15 };
const BASEX = { nh: -24, fh: -15, nf: 16.5, ff: 25 }, LEAN = { nh: 11, fh: 8 };
const rot = ([x, y], deg) => { const a = (deg * PI) / 180, c = cos(a), s = sin(a); return [x * c + y * s, -x * s + y * c]; };
// the walk: a planted hoof goes back one stride a key (the root goes on one), then is carried forward in three
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 4, 6, 3], TOE = [90, 90, 90, 90, 90, 55, 50, 75], SWING = [8, 4, 0, -4, -8, 14, 22, 16];

// ---------------------------------------------------------------- the skull, pixelled by hand at four tilts
// 0-5 bone, m n the dark inside, a b c soul-light. pivot: where the neck holds it; ped: where the rack grows;
// hinge + jaw: the jaw's pivot and the rig angle it lies along when shut; eye: the socket
const SK = { 0: BONE[0], 1: BONE[1], 2: BONE[2], 3: BONE[3], 4: BONE[4], 5: BONE[5], m: MAR[0], n: MAR[1], a: SOUL[2], b: SOUL[3], c: SOUL[4], d: SOUL[5] };
const SKULLS = {
  level: { pivot: [2, 7], ped: [5, 0], hinge: [6, 8], jaw: 88, eye: [9, 4], px: `
    ......3445................
    ....34455555..............
    ...3445555555.............
    ..344554nmn4555...........
    .234454nmbcn445555........
    .234443nmabm34445555......
    .2234433nmn33344445555....
    ..1233322223333344444555..
    ...12222333223333334nn3455
    ......11222222333333nn3444
    ...........1515515222223..
    ............4.44.4........` },
  down: { pivot: [2, 9], ped: [7, 0], hinge: [3, 8], jaw: 43, eye: [7, 7], px: `
    ....3445.........
    ..34455555.......
    .3445555555......
    23445555555......
    23444555555......
    23344455555......
    233444nmn55......
    22334nmbcn55.....
    22333nmabm55.....
    .22333nmn455.....
    ..22333344555....
    ...1233344555....
    .....52334455....
    ......12334455...
    .......5233455...
    ........1234455..
    .........523455..
    ..........12n45..
    ...........2nn45.
    ............2345.
    .............2345
    ..............344` },
  low: { pivot: [4, 2], ped: [11, 6], hinge: [3, 6], jaw: -2, eye: [7, 9], px: `
    ............
    .....3444...
    ....344555..
    ...3445555..
    ...34455554.
    ...344555555
    ..2334455555
    ..2334nn4555
    ..233nmmn555
    ..223mabm555
    ..223nbcn55.
    .1223344555.
    5122334455..
    .122334455..
    512233455...
    512233455...
    .1223455....
    51223455....
    .123455.....
    .123455.....
    .2nn455.....
    .2nn45......
    .12345......
    ..345.......
    ..345.......
    ..34........` },
  high: { pivot: [3, 14], ped: [4, 7], hinge: [8, 13], jaw: 133, eye: [8, 9], px: `
    .....................45.
    ....................5554
    ..................455543
    ................455n432.
    ..............4555nn32..
    ...........4555544332...
    .........45554443321....
    .....45555544433325.....
    ...3455nmmn4333321......
    .34554nmbcmn33325.......
    234443nmabmn3221........
    2344333nmmn2225.........
    23343332222211..........
    .233332222111...........
    ..2233222111............
    ...12222111.............
    .....1111...............` },
};
const cache = new Map();
const made = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const tiltOf = (r) => (r > 67 ? 'low' : r > 22 ? 'down' : r < -22 ? 'high' : 'level');

// ---------------------------------------------------------------- its missile: a soul-wisp off the candles
// a pale head with the dark of two sockets in it, a tail of grave-light that gutters behind (it flies to the right)
const WISPS = [`
  ....................
  ...........bccb.....
  ..........bcdddcb...
  ...a....abcddddddb..
  ..aabbabbcdmmddmmc..
  .aabbbbbccdmmddmmc..
  ..aabbbbbcdddddddc..
  ....aab.abcdmdmdcb..
  ..........bcdddcb...
  ...........bccb.....
  ....................`, `
  ....................
  ..a........bccb.....
  .aab......bcdddcb...
  ..abba..abcddddddb..
  ...abbbbbcdmmddmmc..
  ..aabbbbccdmmddmmc..
  .aabbbbbbcdddddddc..
  ...aa...abcdmdmdcb..
  ..........bcdddcb...
  ...........bccb.....
  ....................`, `
  ....................
  ...........bccb.....
  ..........bcdddcb...
  ....aa..abcddddddb..
  .aabbbbbbcdmmddmmc..
  ..aabbbbccdmmddmmc..
  ...abbbbbcdddddddc..
  ..abba..abcdmdmdcb..
  .aab......bcdddcb...
  ..a........bccb.....
  ....................`, `
  ....................
  ...........bccb.....
  .....a....bcdddcb...
  ....aab.abcddddddb..
  ...aabbbbcdmmddmmc..
  ..aabbbbccdmmddmmc..
  ...aabbbbcdddddddc..
  ....aab.abcdmdmdcb..
  .....a....bcdddcb...
  ...........bccb.....
  ....................`];
const WPAL = { a: SOUL[2], b: SOUL[3], c: SOUL[4], d: SOUL[5], m: SOUL[0] };
export function props(atlas) {
  WISPS.forEach((px, i) => { const g = grid(px, WPAL), im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1); im.outline(PAL.INK); atlas.add('wisp' + i, im, { ox: 14, oy: 6 }); if (i < 3) atlas.add('shot' + i, im, { ox: 14, oy: 6 }); });
}

// ---------------------------------------------------------------- small parts
// a run of bone as a hard-banded tube through points (frame px): lit edge, body, shadow edge
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);
// a knuckle: a small block with a lit corner toward the light and a dark one away from it
function knuckle(L, c, r, Rp, i = 4) {
  const x = R(c[0] - r), y = R(c[1] - r), n = R(r * 2);
  for (let v = 0; v < n; v++) for (let u = 0; u < n; u++) { if (n > 2 && (u === 0 || u === n - 1) && (v === 0 || v === n - 1)) continue; L.px(x + u, y + v, Rp[min(Rp.length - 1, max(0, i + (v === 0 && u >= n >> 1 ? 1 : v === n - 1 || u === 0 ? -1 : 0)))]); }
}
// a candle flame's hard core at a wick (frame px): upright, leaning back, leaning on, guttering, swollen, streaming
const FLAMES = [
  [[-1, -1, 4], [0, -1, 5], [-1, -2, 4], [0, -2, 4], [0, -3, 3], [0, -4, 2]],
  [[-1, -1, 5], [0, -1, 4], [-1, -2, 4], [-1, -3, 3], [-2, -4, 2]],
  [[0, -1, 5], [-1, -1, 4], [0, -2, 4], [0, -3, 3], [1, -4, 2]],
  [[0, -1, 5], [-1, -1, 3], [0, -2, 3]],
  [[-1, -1, 5], [0, -1, 5], [-2, -1, 3], [1, -1, 3], [-1, -2, 5], [0, -2, 4], [-2, -2, 3], [1, -2, 3], [-1, -3, 4], [0, -3, 4], [-1, -4, 3], [0, -4, 4], [0, -5, 3], [-1, -6, 2], [0, -6, 2]],
  [[-1, -1, 5], [-2, -1, 4], [-3, -2, 4], [-2, -2, 4], [-4, -2, 3], [-5, -3, 2]],
];
function flame(L, q, v) { const x = R(q[0]), y = R(q[1]); for (const [dx, dy, c] of FLAMES[v]) L.px(x + dx, y + dy, FIRE[c]); }
// a puff of dust on the floor (frame px): hard clusters, pale on top
function puff(L, q, r, seed) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.6 * (0.35 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 2.6) | 0); L.rect(x - (s >> 1), y - s, s + 1, s, DUST[1]); L.rect(x - (s >> 1), y - s, s, 1, DUST[2]); L.px(x - (s >> 1), y - 1, DUST[0]); }
}
// grave-light leaving: a tongue of it standing on q (frame px), h tall, w half-wide, its tip blown wob px aside
function soulFlame(L, q, h, w, wob) {
  const [x, y] = q, shape = (k, c) => L.poly([[x - w * k, y], [x - w * 0.8 * k, y - h * 0.3 * k], [x - w * 0.3 * k + wob * 0.5, y - h * 0.65 * k], [x + wob, y - h * k], [x + w * 0.4 * k + wob * 0.5, y - h * 0.6 * k], [x + w * 0.9 * k, y - h * 0.28 * k], [x + w * k, y], [x + w * 0.5 * k, y + w * 0.6 * k], [x - w * 0.5 * k, y + w * 0.6 * k]], c);
  shape(1, SOUL[2]); shape(0.74, SOUL[3]); shape(0.46, SOUL[4]); if (w > 3) L.rect(R(x - 1), R(y - h * 0.16), 2, 2, SOUL[5]);
}
// a hand of bare bone at the end of an arm (frame px, the arm's rig angle): open to seize, shut on its catch
function boneHand(L, q, ang, kind) {
  const J = joint(q, ang, 5), shut = kind === 'shut';
  sculpt(L, J.pts([[-0.5, -2.6], [4.5, -3.6], [7, -2], [7, 2], [4.5, 3.6], [-0.5, 2.6]]), BONE, { bevel: 1.2, base: 0.66, contrast: 0.4 });
  const fingers = shut ? [[-22, 5, 62, 5], [-8, 5.5, 44, 4.6], [8, 5.5, -44, 4.6], [22, 5, -62, 5]] : [[-40, 6, -6, 5], [-14, 6.5, -2, 5.4], [12, 6.5, 2, 5.4], [38, 6, 8, 5]];
  fingers.forEach(([a0, l1, bend, l2], i) => {
    const b = J.at(6.4, [-2.8, -1, 1, 2.8][i]), k1 = add(b, dir(J.a + a0), l1), tip = add(k1, dir(J.a + a0 + bend), l2);
    tube(L, [b, k1, tip], [2, 2, 1], BONE, 3); knuckle(L, k1, 1, BONE, 4);
  });
  const tb = J.at(2, shut ? 3 : -3), tk = add(tb, dir(J.a + (shut ? 40 : -78)), 4.4); tube(L, [tb, tk, add(tk, dir(J.a + (shut ? 0 : -50)), 3.6)], [2, 2, 1], BONE, 3);   // the thumb
}

// ---------------------------------------------------------------- the pose of a key
function rest() {
  return {
    hip: [-22, -50], pitch: 0, flex: 0, len: 1, chest: 0, shUp: 0,
    neck: [138, 25], arc: 2, hdUp: 0, tilt: null, jaw: 0,
    rack: 0, lid: 0,
    nh: { x: BASEX.nh, up: 0, toe: 90, lean: LEAN.nh }, fh: { x: BASEX.fh, up: 0, toe: 90, lean: LEAN.fh },
    nf: { x: BASEX.nf, up: 0, toe: 90 }, ff: { x: BASEX.ff, up: 0, toe: 90 },
    ruff: 0, ruffX: 0, eye: 1, glow: 1, fl: 1, flv: 0, fLean: 0, orbs: null, pallA: 0, arm: 0, hand: null,
  };
}
// legs of a key: [dx from where it stands, px off the floor, toe angle, cannon lean] | { el: [dx, dy] from the joint }
function legs(p, spec) {
  for (const kk of ['nh', 'fh', 'nf', 'ff']) {
    const s = spec[kk]; if (!s) continue; const g = p[kk];
    if (!Array.isArray(s)) { Object.assign(g, s); continue; }
    g.x = BASEX[kk] + (s[0] || 0); g.up = s[1] || 0; g.toe = s[2] ?? (g.up > 0 ? 60 : 90);
    if (LEAN[kk] !== undefined) g.lean = s[3] ?? LEAN[kk] + (s[0] || 0) * 0.7 + (g.up > 0 ? 12 : 0);
  }
}
const CLIPS = {
  // the gore: it paws the ground, lowers the rack till its tines stand at him like pikes, drives them through and
  // scoops them up over its head
  antler: {
    hip: [[0, 0], [-2, 1], [-6, 2], [-12, 4], [-13, 4], [-4, 3], [3, 1], [3, 0], [2, -1], [1, 0], [0, 1], [0, 0], [0, 0], [0, 0]],
    pitch: [0, 0, -3, -9, -9, -6, 0, 3, 3, 3, 0, 0, 0, 0],
    neck: [[130, 25], [116, 25], [100, 24], [80, 21], [78, 21], [84, 25], [88, 28], [110, 27], [142, 26], [156, 24], [146, 25], [138, 25], [136, 25], [138, 25]],
    arc: [1, 0, -1, -3, -3, -3, -3, -1, 2, 3, 2, 2, 2, 2],
    rack: [12, 30, 54, 72, 75, 75, 69, 39, 0, -27, -12, 6, 3, 0],
    nf: [[3, 7, 50], [-5, 1, 70], [2, 6, 55], [4, 0], [4, 0], [6, 5, 60], [9, 0], [1, 0], [-7, 0], [-3, 4, 60], [0, 0], [0, 0], [0, 0], [0, 0]],
    ff: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [4, 6, 60], [10, 0], [2, 0], [-6, 0], [-6, 0], [-1, 4, 60], [0, 0], [0, 0], [0, 0]],
    nh: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [-8, 0], [-11, 4], [-3, 6], [5, 0], [5, 0], [5, 0], [3, 3], [0, 0], [0, 0]],
    fh: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [-8, 0], [-12, 3], [-5, 6], [3, 0], [3, 0], [3, 0], [3, 0], [1, 3], [0, 0]],
    eye: [1, 1, 2, 3, 3, 3, 2, 2, 2, 1, 1, 1, 1, 1], glow: [1, 1, 2, 2, 3, 3, 3, 2, 2, 1, 1, 1, 1, 1],
    fLean: [0, 0, -1, 0, 0, -2, -2, -1, -1, 1, 1, 0, 0, 0], ruffX: [0, 1, 1, 0, -1, -2, -2, -1, 1, 2, 1, 0, 0, 0],
  },
  // the bier: it rears, the coffin thrown back over its shoulders, and brings it down on the ground before it
  bier: {
    hip: [[0, 2], [-1, 5], [-2, 2], [-3, 4], [-3, 4], [-2, 3], [0, 2], [1, 1], [1, 1], [1, 1], [0, 0], [0, 0], [0, 0], [0, 0]],
    pitch: [0, -3, 21, 48, 51, 36, 15, -6, -6, -3, 0, 0, 0, 0],
    neck: [[126, 25], [118, 24], [150, 24], [170, 24], [174, 24], [146, 25], [98, 27], [79, 27], [77, 27], [77, 26], [98, 26], [122, 25], [136, 25], [138, 25]],
    arc: [1, 0, 2, 3, 3, 2, 0, -3, -3, -3, -2, 0, 2, 2],
    rack: [9, 15, -12, -54, -60, -30, 24, 45, 48, 48, 36, 18, -6, 0],
    nf: [[0, 0], [0, 0], { el: [5, 18], toe: 40 }, { el: [13, 9], toe: 20 }, { el: [8, 17], toe: 40 }, { el: [12, 14], toe: 50 }, { el: [9, 22], toe: 70 }, [5, 0], [2, 0], [2, 0], [2, 0], [2, 0], [1, 4, 60], [0, 0]],
    ff: [[0, 0], [0, 0], { el: [3, 20], toe: 50 }, { el: [8, 18], toe: 40 }, { el: [14, 8], toe: 20 }, { el: [11, 17], toe: 50 }, { el: [8, 23], toe: 70 }, [6, 0], [3, 0], [3, 0], [3, 0], [1, 4, 60], [0, 0], [0, 0]],
    nh: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [-3, 0], [-6, 0], [-8, 0], [-11, 0], [-11, 0], [-6, 4], [0, 0], [0, 0], [0, 0]],
    fh: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [-3, 0], [-6, 0], [-8, 0], [-11, 0], [-11, 0], [-11, 0], [-11, 0], [-5, 4], [0, 0]],
    eye: [1, 1, 2, 3, 3, 3, 2, 2, 2, 1, 1, 1, 1, 1], glow: [1, 2, 2, 3, 3, 3, 2, 2, 2, 1, 1, 1, 1, 1], jaw: [0, 0, 6, 14, 16, 10, 4, 0, 0, 0, 0, 0, 0, 0],
    fLean: [0, 0, 1, 0, 0, -1, -2, -2, 0, 0, 1, 1, 0, 0], ruffX: [0, 0, 1, 0, 0, -1, -2, -2, 1, 1, 0, 0, 0, 0],
  },
  // the clutch: the coffin is turned to him, its lid lifts on the light inside, a hand takes the edge, and the arm
  // comes out the length of the room for him
  clutch: {
    hip: [[0, 0], [0, 0], [-1, 1], [-2, 1], [-2, 1], [-1, 1], [1, 0], [1, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
    neck: [[132, 25], [124, 25], [116, 25], [112, 25], [112, 25], [110, 26], [104, 28], [102, 28], [104, 28], [110, 26], [118, 25], [126, 25], [134, 25], [138, 25]],
    rack: [12, 27, 39, 45, 45, 42, 36, 36, 36, 39, 36, 24, 9, 0],
    lid: [0, 3, 6, 9, 9, 9, 9, 9, 9, 6, 6, 3, 0, 0],
    arm: [0, 0, 0, 0, 0, 15, 42, 45, 40, 24, 0, 0, 0, 0],
    hand: [null, null, 'grip', 'grip', 'grip', 'open', 'open', 'shut', 'shut', 'shut', 'grip', null, null, null],
    eye: [1, 1, 2, 3, 3, 3, 2, 2, 2, 1, 1, 1, 1, 1], glow: [1, 1, 2, 2, 3, 3, 3, 2, 2, 1, 1, 1, 1, 1],
  },
  // the wake: it throws back its head and bells, the candles and the light in its ribs swell, and three wisps stand
  // up off the tines and go
  wake: {
    hip: [[0, 0], [0, 1], [-1, 0], [-2, 1], [-2, 1], [-1, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
    neck: [[128, 25], [118, 24], [148, 25], [168, 26], [170, 26], [162, 26], [156, 25], [152, 25], [150, 25], [146, 25], [142, 25], [138, 25], [136, 25], [138, 25]],
    arc: [1, 0, 2, 3, 3, 3, 3, 2, 2, 2, 2, 2, 2, 2],
    rack: [6, 12, -12, -39, -42, -30, -24, -21, -18, -12, -6, 3, 0, 0],
    jaw: [0, 0, 10, 28, 32, 26, 24, 20, 16, 8, 2, 0, 0, 0],
    chest: [0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    glow: [1, 2, 2, 3, 3, 3, 2, 2, 2, 1, 1, 1, 1, 1], eye: [1, 1, 2, 3, 3, 3, 3, 2, 2, 1, 1, 1, 1, 1],
    fl: [1, 1, 1, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1],
    orbs: [null, null, [1, 0, 0], [2, 1, 0], [3, 2, 1], [3, 3, 2], [0, 3, 3], [0, 3, 3], [0, 0, 3], [0, 0, 3], null, null, null, null],   // the three wisps as they gather on the tines, and go one by one
    ruffX: [0, 0, 1, 1, 0, -1, -1, 0, 0, 0, 0, 0, 0, 0],
  },
  // the hearse: two scrapes of a forehoof, a crouch, and it gallops straight through to a skid
  hearse: {
    hip: [[0, 0], [-1, 1], [-1, 1], [-6, 8], [-7, 9], [2, 3], [1, 0], [2, 3], [1, 1], [-3, 4], [-2, 3], [-1, 1], [0, 0], [0, 0]],
    pitch: [0, 0, -3, 6, 6, -3, 3, -3, 3, 9, 6, 3, 0, 0],
    flex: [0, 0, 0, 0, 0, -3, 6, -3, 3, 0, 0, 0, 0, 0],
    len: [1, 1, 1, 0.94, 0.94, 1.08, 0.9, 1.08, 0.95, 0.94, 0.97, 1, 1, 1],
    neck: [[124, 25], [112, 25], [98, 24], [68, 23], [66, 23], [80, 26], [84, 25], [80, 26], [86, 25], [100, 24], [118, 24], [132, 25], [140, 25], [138, 25]],
    arc: [1, 0, -1, -3, -3, -3, -3, -3, -3, -2, 0, 2, 2, 2],
    rack: [15, 33, 51, 93, 96, 84, 78, 84, 78, 96, 60, 24, -6, 0],
    nf: [[4, 6, 50], [-6, 1, 70], [4, 6, 50], [5, 9, 40], [-5, 1, 70], [18, 9, 40], [-2, 0], [-13, 9, 125], [16, 8, 45], [13, 0], [13, 0], [6, 4, 60], [0, 0], [0, 0]],
    ff: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [23, 12, 40], [6, 0], [-9, 7, 115], [21, 10, 45], [17, 0], [17, 0], [17, 0], [8, 4, 60], [0, 0]],
    nh: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [-22, 0, 90, -32], [15, 10, 50, 32], [12, 0, 90, 26], [-9, 0, 90, -12], [-2, 3, 70], [0, 0], [0, 0], [0, 0], [0, 0]],
    fh: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [-20, 2, 70, -36], [11, 12, 50, 36], [16, 0, 90, 28], [-5, 0, 90, -8], [-5, 0], [-2, 3, 70], [0, 0], [0, 0], [0, 0]],
    eye: [1, 2, 2, 3, 3, 3, 3, 3, 3, 2, 1, 1, 1, 1], glow: [1, 1, 2, 2, 3, 3, 3, 3, 3, 2, 1, 1, 1, 1],
    fLean: [0, 0, 0, 0, 0, -2, -2, -2, -2, 1, 1, 0, 0, 0], ruffX: [0, 1, 0, 1, 0, -3, -3, -3, -3, 3, 2, 0, 0, 0], pallA: [0, 0, 0, 0, 0, 10, 12, 10, 8, -8, -4, 0, 0, 0],
  },
  // the bow: its ward
  bow: {
    hip: [[-1, -1], [-3, -3], [-6, 0], [-6, 0], [-6, 0], [-6, 0], [-3, 0], [-1, 0], [0, 0]],
    pitch: [3, 0, -6, -6, -6, -6, -6, -3, 0],
    neck: [[112, 25], [78, 24], [42, 21], [42, 21], [42, 21], [42, 21], [70, 24], [112, 25], [138, 25]],
    arc: [0, -2, -3, -3, -3, -3, -2, 0, 2],
    rack: [27, 63, 90, 90, 90, 90, 60, 24, 0],
    nf: [[2, 5, 60], [-4, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
    ff: [[2, 6, 60], [-4, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
    nh: [[6, 0], [8, 4, 60], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
    fh: [[6, 0], [7, 5, 60], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]],
    eye: [1, 2, 3, 3, 3, 3, 2, 1, 1], glow: [1, 2, 2, 3, 2, 3, 2, 1, 1], hdUp: [0, 0, 0, -1, 0, 0, 0, 0, 0], fLean: [0, 0, 1, 0, 0, 0, 0, 0, 0],
  },
};
function pose(f) {
  const p = rest(), { name, j } = f, c = CLIPS[name], T = (v) => v && v[j];
  if (name === 'idle') {
    p.shUp = [0, 0, 1, 1, 1, 0, 0, 0][j]; p.chest = [0, 0, 0, 1, 1, 1, 0, 0][j];
    p.hdUp = [0, 0, 0, 1, 1, 1, 0, 0][j]; p.ruff = [0, 0, 0, 0, 1, 1, 0, 0][j]; p.rack = [0, 0, 0, 0, 3, 3, 0, 0][j]; p.jaw = [0, 0, 0, 0, 0, 0, 6, 0][j];
    p.glow = [1, 1, 2, 2, 2, 1, 1, 1][j]; p.eye = [1, 2, 1, 2, 1, 2, 1, 0][j]; p.flv = j; p.neck = [[138, 138, 138, 137, 136, 136, 137, 138][j], 25];
  } else if (f.walk) {
    const ph = { nh: j, nf: (j + 6) % 8, fh: (j + 4) % 8, ff: (j + 2) % 8 }, b = R(f.bob * 0.9);
    for (const kk of Object.keys(ph)) { const q = ph[kk], g = p[kk]; g.x += STEP[q] * f.stride; g.up = LIFT[q]; g.toe = TOE[q]; if (g.lean !== undefined) g.lean += SWING[q]; }
    p.hip = [-22, -50 - b]; p.shUp = -2 * b; p.neck = [134 + [0, -2, -3, -1, 0, -2, -3, -1][j], 25]; p.rack = [3, 0, -3, 0, 3, 0, -3, 0][j];
    p.ruffX = [0, 1, 0, -1, 0, 1, 0, -1][j]; p.fLean = -1; p.flv = j; p.eye = 1 + (j & 1); p.pallA = [2, 0, -2, 0, 2, 0, -2, 0][j];
  } else if (name === 'hurt') {
    const h = f.hurt;
    p.hip = [-22 - [2, 6, 5, 2, 0][j], -50 + [1, 4, 3, 1, 0][j]]; p.pitch = [3, 9, 6, 3, 0][j]; p.neck = [138 + 16 * h, 25 - 2 * h]; p.rack = [-3, -12, -18, -3, 6][j]; p.jaw = R(16 * h);
    legs(p, { nf: [-R(2 * h), R(7 * h), 50], ff: [0, R(3 * h), 70] });
    p.glow = h > 0.5 ? 3 : 2; p.eye = h > 0.5 ? 3 : 2; p.fLean = [1, 1, 0, -1, 0][j]; p.flv = 3 + j; p.ruffX = [2, 1, -1, -1, 0][j]; p.gutter = j < 2;
  } else if (name === 'dodge') {
    p.hip = [[-22, -50], [-24, -46], [-23, -53], [-22, -58], [-22, -57], [-23, -47], [-22, -49], [-22, -50]][j];
    p.pitch = [0, 3, 12, 15, 9, 3, 0, 0][j]; p.rack = [0, 3, 12, 15, 6, -9, -3, 0][j]; p.neck = [[138, 25], [132, 25], [128, 25], [126, 25], [134, 25], [144, 25], [140, 25], [138, 25]][j];
    legs(p, {
      nf: [[0, 0], [0, 0], { el: [5, 17], toe: 50 }, { el: [9, 13], toe: 35 }, { el: [7, 16], toe: 45 }, { el: [3, 21], toe: 70 }, [0, 0], [0, 0]][j], ff: [[0, 0], [0, 0], { el: [3, 19], toe: 55 }, { el: [6, 16], toe: 40 }, { el: [9, 13], toe: 40 }, { el: [4, 20], toe: 70 }, [0, 0], [0, 0]][j],
      nh: [[0, 0], [0, 0], [5, 0], [9, 6, 60], [-2, 4, 70], [-2, 0], [0, 0], [0, 0]][j], fh: [[0, 0], [0, 0], [5, 0], [8, 7, 60], [-3, 4, 70], [-2, 0], [0, 0], [0, 0]][j],
    });
    p.fLean = [0, 0, 1, 1, 1, 0, -1, 0][j]; p.ruffX = [0, 0, 2, 2, 1, -1, -1, 0][j]; p.eye = 2; p.flv = j; p.pallA = [0, 0, -6, -8, -6, 4, 2, 0][j];
  } else if (name === 'death') {
    // struck, its forelegs go; down on its knees the rack carries the coffin over its head onto the ground, where
    // the arms snap and the box rolls over, its lid thrown clear; the light leaves; the hindquarters follow
    p.hip = [[-24, -49], [-23, -48], [-22, -44], [-21, -40], [-21, -36], [-22, -27], [-23, -19], [-23, -17], [-23, -17], [-23, -17]][j];
    p.pitch = [6, -9, -18, -21, -21, -12, -6, -3, -3, -3][j];
    p.neck = [[152, 24], [140, 24], [118, 25], [84, 26], [61, 27], [56, 26], [70, 25], [74, 25], [74, 25], [74, 25]][j];
    p.arc = [2, 1, 0, -2, -3, -3, -2, -2, -2, -2][j]; p.tilt = j < 3 ? null : 'level';
    p.rack = [-15, 9, 30, 66, 96, 96, 96, 96, 96, 96][j]; p.jaw = [14, 8, 4, 10, 18, 22, 24, 24, 24, 24][j];
    if (j >= 4) { p.broken = true; p.loadAt = [[64, -30], [70, -33], [76, -37], [78, -36], [78, -36], [78, -36]][j - 4]; p.load = [96, 126, 162, 180, 180, 180][j - 4]; p.lidOff = [[98, -42, -84], [116, -54, -44], [128, -34, -6], [124, -15, 22], [124, -14, 24], [124, -14, 24]][j - 4]; }
    legs(p, {
      nf: [[-2, 6, 50], [0, 0], { x: 5, up: -2, toe: 150 }, { x: 5, up: -2, toe: 150 }, { x: 6, up: -3, toe: 150 }, { x: 8, up: -3, toe: 160 }, { x: 30, up: -2, toe: 90 }, { x: 33, up: -2, toe: 90 }, { x: 33, up: -2, toe: 90 }, { x: 33, up: -2, toe: 90 }][j],
      ff: [[0, 2, 70], [0, 0], { x: 13, up: -2, toe: 150 }, { x: 13, up: -2, toe: 150 }, { x: 14, up: -3, toe: 150 }, { x: 15, up: -3, toe: 160 }, { x: 22, up: -3, toe: 160 }, { x: 24, up: -3, toe: 170 }, { x: 24, up: -3, toe: 170 }, { x: 24, up: -3, toe: 170 }][j],
      nh: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0, 90, 40], { x: -12, up: -2, toe: 100, lean: 88 }, { x: -11, up: -2, toe: 100, lean: 90 }, { x: -11, up: -2, toe: 100, lean: 90 }, { x: -11, up: -2, toe: 100, lean: 90 }][j],
      fh: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0, 90, 36], { x: -6, up: -2, toe: 100, lean: 84 }, { x: -4, up: -2, toe: 100, lean: 88 }, { x: -4, up: -2, toe: 100, lean: 88 }, { x: -4, up: -2, toe: 100, lean: 88 }][j],
    });
    p.fl = 0; p.snuff = j; p.eye = [3, 3, 2, 2, 3, 2, 1, 0, -1, -1][j]; p.glow = [3, 3, 2, 2, 3, 2, 1, 0, 0, 0][j];
    p.soul = [0, 0, 0, 0, 1, 2, 3, 4, 5, 0][j]; p.ruffX = [2, 0, -1, -2, -2, 0, 1, 0, 0, 0][j]; p.pallA = [0, 0, -4, -6, -6, -4, 0, 0, 0, 0][j];
  } else if (c) {
    if (c.hip) p.hip = add(p.hip, c.hip[j]);
    for (const kk of ['pitch', 'flex', 'len', 'neck', 'arc', 'rack', 'lid', 'jaw', 'chest', 'glow', 'eye', 'fl', 'orbs', 'ruffX', 'fLean', 'hdUp', 'pallA', 'arm', 'hand']) if (c[kk]) p[kk] = c[kk][j];
    legs(p, { nh: T(c.nh), fh: T(c.fh), nf: T(c.nf), ff: T(c.ff) });
    p.flv = j + (f.atk || 0) * 3;
  }
  if (!p.tilt) p.tilt = tiltOf(p.rack);
  return p;
}
// where the pose puts the spine, the head and the rack (unsnapped: for the paths of smears)
function solve(p) {
  const hip = p.hip, sh = add(add(hip, rot(SPINE, p.pitch), p.len), [0, -p.shUp]), aF = 90 + p.pitch + p.flex;
  const NB = add(sh, rot([9, 7], aF - 90)), hd = add(add(NB, dir(p.neck[0]), p.neck[1]), [0, -p.hdUp]), S = SKULLS[p.tilt];
  return { hd, ped: [hd[0] - S.pivot[0] + S.ped[0], hd[1] - S.pivot[1] + S.ped[1]] };
}
const advOf = (f, jj) => { const d = f.reach || 0; return R(d * min(1, max(0, (jj - 4) / 4))) - R(d * min(1, max(0, (jj - 5) / 4))); };
// the way a point of the rack went from key j0 to this one (world, over this key's own ground)
function trail(f, s, t, j0, n = 8) {
  const out = []; let off = 0; for (let jj = j0 + 1; jj <= f.j; jj++) off += advOf(f, jj);
  for (let jj = j0; jj < f.j; jj++) {
    const pa = pose({ ...f, j: jj }), pb = pose({ ...f, j: jj + 1 }), a = solve(pa), b = solve(pb), adv = advOf(f, jj + 1); off -= adv;
    for (let i = jj === j0 ? 0 : 1; i <= n; i++) { const u = i / n; out.push(add(add(mix(add(a.ped, [-adv, 0]), b.ped, u), rot([s, t], -lerp(pa.rack, pb.rack, u))), [-off, 0])); }
  }
  return out;
}

// ---------------------------------------------------------------- one key
export function draw(k, f) {
  const st = stage(k, f), { P } = st, p = pose(f), ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  const { name, j } = f;
  // ---- the spine: a hind frame at the croup, a fore frame at the withers
  const hip = p.hip, sh = add(add(hip, rot(SPINE, p.pitch), p.len), [0, -p.shUp]);
  const JH = joint(P(hip), 90 + p.pitch - p.flex, 3), JF = joint(P(sh), 90 + p.pitch + p.flex, 3);
  const wH = (s, t) => W(JH.at(s, t)), wF = (s, t) => W(JF.at(s, t));
  const fet = (g, root) => (g.el ? add(root, g.el) : [g.x, -5 - (g.up || 0)]);

  // ---- legs
  function hoof(L, q, toe, far) {
    // the cloven hoof: a wedge under the fetlock, its wall pale toward the light, its sole flat on t = 5
    const J = joint(P(q), toe, 5), K = far ? HOOF_F : HOOF;
    L.poly(J.pts([[-3, 3], [-2, 2], [0, 1], [2.4, 1], [6, 5], [-3, 5]]), (x, y) => { const [u, v] = J.st(x, y); return u > 0.9 * (v - 1) + 0.9 ? K[3] : v > 4 ? K[1] : K[2]; });
    for (const [u, v] of [[1.5, 2.5], [2.5, 3.5], [3.5, 4.5]]) { const q2 = J.at(u, v); L.px(q2[0] | 0, q2[1] | 0, K[0]); }   // the cleft between its toes
    const dq = J.at(-3.5, 1.5); L.rect(R(dq[0] - 0.5), R(dq[1] - 0.5), 2, 2, K[1]);                                         // the dewclaw
  }
  function cuff(L, J, n, w, H) { for (const [t, d] of [[-w * 0.7, 2.6], [0.2, 3.8], [w * 0.75, 2.2]]) L.poly(J.pts([[n - 2.4, t - 1.3], [n + d, t + 0.2], [n - 2.4, t + 1.3]]), H[1]); }
  function foreLeg(L, elbow, g, far) {
    const H = far ? HIDE_F : HIDE, B = far ? BONE_F : BONE, q = fet(g, elbow), knee = ikp(elbow, q, FORE.up, FORE.low, -1).mid;
    tube(L, [P(knee), P(q)], 3, B, far ? 2 : 3, { flat: true });
    hoof(L, q, g.toe ?? 90, far); knuckle(L, P(q), 2, B, far ? 2 : 3);
    knuckle(L, P(knee), 2.5, B, far ? 3 : 4);
    const fa = st.limb(L, elbow, add(knee, sub(elbow, knee), 0.12), 4.3, 2.4, H, { belly: 0.2, at: 0.28, bevel: 2.2, base: 0.56, contrast: 0.6 });
    cuff(L, fa.J, fa.n, 2.4, H);
  }
  function hindLeg(L, hipJ, g, far, fr) {
    const H = far ? HIDE_F : HIDE, B = far ? BONE_F : BONE, q = fet(g, hipJ), hock = add(q, dir(180 + (g.lean ?? 11)), HIND.can), stifle = ikp(hipJ, hock, HIND.fem, HIND.tib, -1).mid;
    tube(L, [P(hock), P(q)], 3, B, far ? 2 : 3, { flat: true });
    hoof(L, q, g.toe ?? 90, far); knuckle(L, P(q), 2, B, far ? 2 : 3);
    // the point of the hock: a bony heel behind the joint
    const JK = joint(P(hock), angOf(P(stifle), P(hock)), 3), gn = hypot(hock[0] - stifle[0], hock[1] - stifle[1]);
    sculpt(L, JK.pts([[-3, -2.2], [1.6, -2.6], [3.2, -0.4], [2.2, 2.4], [-2, 3.8], [-3.6, 1]]), B, { bevel: 1.3, base: far ? 0.55 : 0.7, contrast: 0.42 });
    // the haunch in one piece: croup, buttock, the hamstring's line down to the hock, the gaskin, the stifle forward
    const JS = joint(P(stifle), angOf(P(stifle), P(hock)), 3), but = fr(-10.5, 6);
    sculpt(L, [P(fr(-3, 1)), P(fr(7, 9)), JS.at(-3, -5), JS.at(2, -4.6), JS.at(gn * 0.5, -3.2), JS.at(gn - 1.5, -2.3), JS.at(gn - 1.5, 2.3), JS.at(gn * 0.55, 4.4), P(mix(but, hock, 0.42)), P(but), P(fr(-9.5, 0))], H, { bevel: 5, base: far ? 0.54 : 0.6, contrast: 0.66 });
    cuff(L, JS, gn - 1.5, 2.3, H);
    if (!far) { L.poly([JS.at(-6.5, -1.2), JS.at(-1, -2.2), JS.at(2.6, -0.6), JS.at(-1, 1.6), JS.at(-6, 1.4)], MAR[0]); tube(L, [JS.at(-5.4, 0), JS.at(1, -0.4)], 2, BONE, 3, { flat: true }); }   // the thigh bone, bare in a tear of the hide
  }

  // ---- the far legs
  st.part((L) => { hindLeg(L, wH(5, 7), p.fh, true, (s, t) => wH(s + 3, t - 1)); foreLeg(L, wF(6, 24), p.ff, true); });

  // ---- the trunk: croup, tucked flank, keeled chest; the flank fallen in on its ribs
  const c = p.chest, TR = [...JH.pts([[-10.5, 3], [-10, -2], [-5.5, -5], [2, -4.5], [10, -3]]),
    ...JF.pts([[-14, 2.5], [-6, 0.5], [-1, -1.5], [4, -1], [11, 5], [16, 12], [15.5, 19], [12, 26 + c], [6, 29.5 + c], [-2, 28 + c], [-11, 23 + c]]),
    ...JH.pts([[15, 12], [8, 11.5], [1, 13.5], [-6, 12], [-10.5, 8]])];
  st.part((L) => {
    // (three planes: the back under the pall, the flank, the belly turned from the light)
    const trunkM = sculpt(L, TR, HIDE, { bevel: 5, base: 0.54, contrast: 0.5, fn: (x, y, v) => { const t = JF.st(x, y)[1]; return v + (t < 9 ? 0.14 : t > 21.5 ? -0.2 : 0); } });
    // tatters of hide hanging from the belly and the brisket
    for (const [J, s, t, l] of [[JF, 1.5, 28 + c, 3.4], [JH, 11, 11.5, 4.4]]) L.poly(J.pts([[s - 1.7, t - 1], [s + 1.7, t - 1], [s - 0.6, t + l]]), HIDE[1]);
    // the last ribs showing through the hide behind the hole
    for (const s of [-27, -31]) engrave(L, [JF.at(s + 3, 9), JF.at(s + 1, 14), JF.at(s - 1.5, 19)], HIDE, trunkM, { dark: 1, light: 4 });
    // the hole in the flank: four ribs, the soul-light behind them
    const hp = JF.pts([[-24, 13], [-21, 9.5], [-14, 8.2], [-7, 9.2], [-3, 14], [-4, 19.5], [-9, 23], [-16, 21.6], [-22, 19]]), hm = new Img(L.w, L.h); hm.poly(hp, ON);
    const g0 = JF.at(-13, 15.5), [r1, r2, r3, r4] = [[0, 0, 0, 3], [1.6, 3.2, 5.6, 8], [2.4, 4.6, 7, 10], [3.6, 6, 9, 13]][p.glow] ?? [1.6, 3.2, 5.6, 8];
    inlay(L, trunkM, (T) => {
      T.poly(hp, (x, y) => { const d = hypot(x + 0.5 - g0[0], (y + 0.5 - g0[1]) * 1.2); return d < r1 ? SOUL[4] : d < r2 ? SOUL[3] : d < r3 ? SOUL[2] : d < r4 ? SOUL[1] : MAR[1]; });
      for (let i = 0; i < 4; i++) { const s0 = -21.6 + i * 4.7; tube(T, [JF.at(s0 + 2.4, 7), JF.at(s0 + 1.6, 15), JF.at(s0 - 2.2, 24)], 2, BONE, p.glow ? 3 : 2, { flat: true }); }
      for (let y = 0; y < T.h; y++) for (let x = 0; x < T.w; x++) { if (!hm.a(x, y)) T.d[y * T.w + x] = 0; else if (!hm.a(x, y - 1) || !hm.a(x + 1, y)) T.px(x, y, MAR[0]); }
    });
    // torn flaps of hide over the hole's upper lip
    for (const [s, t, l] of [[-19, 9.4, 3.4], [-10, 8.8, 4.2]]) L.poly(JF.pts([[s - 1.6, t - 0.6], [s + 1.6, t - 0.6], [s - 0.4, t + l]]), HIDE[1]);
  }, { sep: HIDE_F[0] });

  // ---- the near hind leg, the near shoulder and foreleg
  st.part((L) => hindLeg(L, wH(2, 8), p.nh, false, wH), { sep: HIDE[0] });
  st.part((L) => {
    foreLeg(L, wF(3, 25), p.nf, false);
    const m = sculpt(L, JF.pts([[-2, 3], [3, 1], [9, 6], [14, 12], [13.5, 17], [9, 22], [7, 27], [1.5, 28.5], [-2, 23], [-5, 14], [-5, 7]]), HIDE, { bevel: 5, base: 0.72, contrast: 0.6, dome: 0.12 });
    engrave(L, [JF.at(1, 5), JF.at(5, 11), JF.at(6, 18)], HIDE, m, { dark: 1, light: 4 });   // the blade of the shoulder under the hide
  }, { sep: HIDE[0] });

  // ---- the pall: crimson over the back, swagged over the ribs, a gold fringe; it hangs plumb as the back tips
  st.part((L) => {
    const top = [JH.at(-11, -3), JH.at(-5.5, -6), JH.at(2, -5.5), JH.at(10, -4), JF.at(-14, 1.5), JF.at(-6, -0.5), JF.at(-1, -2.5), JF.at(5, -1)];
    const off = [[-1.5, 11], [-0.5, 15], [0, 12], [0, 7.5], [0, 6], [0, 9], [2, 15.5], [3, 10.5]], sw = p.pitch * 0.45 + p.pallA;
    drape(L, top, top.map((q, i) => add(q, rot(off[i], sw))), PALL, { folds: 6, depth: 0.34, base: 0.5, lean: 0.18, trim: GOLD, trimW: 2, turn: 0.1, fall: 0.1 });
  }, { sep: PALL[0] });

  // ---- the neck, the ruff under it
  const NB = wF(9, 7), hd = add(add(NB, dir(p.neck[0]), p.neck[1]), [0, -p.hdUp]), nd = sub(hd, NB), nl = hypot(nd[0], nd[1]), nu = [nd[0] / nl, nd[1] / nl], nn = [-nu[1], nu[0]];
  // its crest leaves the withers and its throat the brisket whichever way the head goes (so a lowered head makes no
  // hump of the shoulder); p.arc > 0 swells the throat, < 0 arches the crest
  const hx = add(hd, nu, 3), T0 = wF(0.5, -1), B0 = wF(17, 14.5), T1 = add(hx, nn, -5.2), B1 = add(hx, nn, 5.2), bez = (a, c2, b, u) => mix(mix(a, c2, u), mix(c2, b, u), u);
  const cT = add(mix(T0, T1, 0.5), nn, -(p.arc < 0 ? -p.arc : 0.5)), cB = add(mix(B0, B1, 0.5), nn, p.arc > 0 ? p.arc : 0.5);
  const side = (u, s) => { const t = bez(T0, cT, T1, u), b = bez(B0, cB, B1, u); return mix(mix(t, b, 0.5), s > 0 ? b : t, abs(s)); };   // s = +1: the underside
  st.part((L) => {
    const us = [0, 0.18, 0.36, 0.54, 0.72, 0.88, 1], poly = [...us.map((u) => side(u, -1)), ...us.slice().reverse().map((u) => side(u, 1))].map(P);
    const nm = sculpt(L, poly, HIDE, { bevel: 6, base: 0.56, contrast: 0.7, dome: 0.12 });
    inlay(L, nm, (T) => T.poly([...us.map((u) => side(u, -0.86)), ...us.slice().reverse().map((u) => side(u, -0.3 - 0.2 * u))].map(P), HIDE[4]));   // the moon along the upper neck
    for (const u of [0.2, 0.36, 0.52, 0.68, 0.84]) { const q = P(side(u, -0.78)); if (nm.a(R(q[0]), R(q[1])) && nm.a(R(q[0]) + 1, R(q[1]) + 1)) { L.rect(R(q[0]), R(q[1]), 2, 1, HIDE[4]); L.rect(R(q[0]), R(q[1]) + 1, 2, 1, HIDE[1]); } }   // the knobs of its spine under the hide
  }, { sep: HIDE[0] });
  // the ruff: heavy silver locks from the throat to the brisket, each laid over the one behind it
  [[0.08, 9, 0.58, 6.5], [0.28, 16, 0.76, 7], [0.48, 10.5, 0.6, 6.5], [0.68, 14, 0.76, 6], [0.9, 7, 0.64, 4.4]].forEach(([u, l, base, w], i) => {
    const q = side(u, 0.45), tip = add(side(u, 1), [-2.5 - p.ruff * (i & 1 ? 1 : 0) + p.ruffX * (0.5 + l / 14), l]), tu = sub(side(u + 0.05, 0.45), side(u - 0.05, 0.45)), tl = hypot(tu[0], tu[1]) || 1, tv = [tu[0] / tl, tu[1] / tl];
    st.part((L) => sculpt(L, [P(add(q, tv, -w)), P(add(q, tv, w)), P(add(mix(q, tip, 0.55), tv, w * 0.8)), P(add(mix(q, tip, 0.8), tv, w * 0.2)), P(add(mix(q, tip, 0.74), tv, w * 0.62)), P(tip), P(add(mix(q, tip, 0.7), tv, -w * 0.3)), P(add(mix(q, tip, 0.5), tv, -w * 0.7))], MANE, { bevel: 1.5, base: base + 0.16, contrast: 0.4 }), { sep: MANE[2] });
  });

  // ---- the skull: the jaw on its hinge, then the head
  const S = SKULLS[p.tilt], G = made('skull' + p.tilt, S.px, SK), hq = P(hd), gx = R(hq[0]) - S.pivot[0], gy = R(hq[1]) - S.pivot[1];
  // JA: the arms' frame, on the brow. JR: the frame of what they bear (the coffin, the hands, the tines): the same,
  // until the arms snap and the coffin goes its own way
  const JA = joint([gx + S.ped[0], gy + S.ped[1]], 90 - p.rack, 3), JR = p.loadAt ? joint(P(p.loadAt).map(R), 90 - p.load, 3) : JA, wR = (s, t) => W(JR.at(s, t)), A = (s, t) => JR.at(s, t);
  st.part((L) => {
    const JJ = joint([gx + S.hinge[0], gy + S.hinge[1]], S.jaw - p.jaw, 3);
    if (p.jaw >= 10) L.poly([JJ.at(2, 3), JJ.at(13, 3), add(JJ.at(13, 3), dir(S.jaw + 90), 13 * sin((p.jaw * PI) / 180)), add(JJ.at(2, 3), dir(S.jaw + 90), 2)], MAR[0]);   // the dark of the gape
    sculpt(L, JJ.pts([[-1, -1], [1.6, -1], [3, 3.5], [11, 3.5], [15.5, 3.2], [17.6, 2.6], [18.2, 4], [16, 5.3], [10, 5.9], [3, 6.3], [0, 5.5], [-1.6, 2]]), BONE, { bevel: 1.4, base: 0.6, contrast: 0.42 });
    for (const s of [7, 9.2, 11.4]) { const q = JJ.at(s, 2.6); L.px(R(q[0] - 0.5), R(q[1] - 0.5), BONE[5]); }
  });
  st.part((L) => { L.blit(G, gx, gy); if (p.eye <= 0) { L.rect(gx + S.eye[0] - 1, gy + S.eye[1] - 1, 4, 3, MAR[1]); if (!p.eye) L.px(gx + S.eye[0], gy + S.eye[1], SOUL[2]); } }, { sep: BONE[0] });
  // the hide's ragged collar over the back of the skull
  st.part((L) => { const b = P(add(hd, nu, -1.5)); for (const t of [-3.4, 0.2, 3.6]) { const q = add(b, nn, t); L.poly([add(q, nn, -1.4), add(q, nu, 4.4), add(q, nn, 1.4)], HIDE[2]); } });

  // ---- the rack: two arms of old bone in a V from the pedicles, a hand about each end of the coffin, candles
  const wicks = [];
  const candle = (L, s, t, h, i) => {
    tube(L, [A(s, t + 0.5), A(s, t - h)], 2, WAX, 1, { flat: true });
    const d = A(s - 1.5, t + 1.2); L.px(R(d[0] - 0.5), R(d[1] - 0.5), WAX[1]);
    const w = A(s, t - h - 0.2);
    if (p.fl) { wicks.push(W(w)); flame(L, [w[0] + 0.5, w[1]], p.fl > 1 ? 4 : p.gutter ? 3 : p.fLean < -1 ? 5 : p.fLean < 0 ? 1 : p.fLean > 0 ? 2 : [0, 1, 0, 2, 3, 0, 2, 1][(p.flv + i * 3) & 7]); }
    else if (p.snuff < 2) flame(L, [w[0] + 0.5, w[1]], 3);                                                         // the blow puts them out: a last gutter,
    else if (p.snuff < 6) L.rect(R(w[0] + ((p.snuff + i) & 1)), R(w[1] - 2 - (p.snuff - 2) * 2), 1, 2, DUST[p.snuff < 4 ? 1 : 0]);   // then a thread of smoke
  };
  const LID = [[16, -29], [4, -34], [-32, -28], [-32, -20], [4, -14], [16, -19]];
  const topT = (s) => (s > 4 ? -34 + ((s - 4) * 5) / 12 : -34 + ((4 - s) * 6) / 36), lowT = (s) => (s > 4 ? -14 - ((s - 4) * 5) / 12 : -14 - ((4 - s) * 6) / 36);
  // the arms, from the burr to the wrists (snapped short once the coffin has gone); the brow tine stays on the skull
  st.part((L) => {
    const B = (s, t) => JA.at(s, t);
    if (p.broken) { tube(L, [B(-2, -1), B(-11, -5)], [5, 4], HORN, 3); tube(L, [B(2, -1), B(8, -6)], [5, 4], HORN, 3); for (const q of [B(-12, -6.5), B(-13.5, -4), B(9, -7.5), B(10.5, -5.5)]) L.px(R(q[0]), R(q[1]), HORN[2]); }
    else { tube(L, [B(-2, -1), B(-18, -8), B(-35, -15)], [5, 4, 4], HORN, 3); tube(L, [B(2, -1), B(11, -8), B(19.5, -14.5)], [5, 4, 4], HORN, 3); tube(L, [B(-17, -8), B(-20, -13.5)], [2.4, 1], HORN, 3); }
    tube(L, [B(3, -1), B(12, 0.5), B(19, -1.5), B(23, -6)], [3, 3, 2.4, 2], HORN, 3);
    sculpt(L, JA.pts([[-3.6, -1.6], [3.6, -1.6], [3.2, 1.4], [-3.2, 1.4]]), HORN, { bevel: 1, base: 0.72, contrast: 0.4 });   // the burr
    if (!p.loadAt) candle(L, 23, -7.4, 4, 4);   // (JR is JA while the rack is whole)
  }, { sep: HORN[0] });
  // the tines carried on past the wrists, a fork on each
  st.part((L) => {
    tube(L, [A(-36, -16), A(-40.5, -25), A(-42.5, -33), A(-41, -41)], [4, 3, 2, 1], HORN, 3);
    tube(L, [A(-40, -24), A(-44.5, -27.5), A(-46, -32)], [2.4, 2, 1], HORN, 3);
    tube(L, [A(20, -15), A(25, -24), A(27.5, -33), A(27, -42)], [4, 3, 2, 1], HORN, 3);
    tube(L, [A(25, -23), A(29.5, -26), A(31.5, -30.5)], [2.4, 2, 1], HORN, 3);
    for (const q of [A(-35.4, -15.2), A(19.6, -14.8)]) knuckle(L, q, 2, HORN, 4);   // the wrists: a knob no wider than the beam
  }, { sep: HORN[0] });
  // the lid's planks, gilt edge, straps and cross, drawn in a frame of its own (on its hinge, or thrown clear)
  const lidOn = (L, JL, Lp, sheen) => {
    const lid = sculpt(L, LID.map(([s, t]) => Lp(s, t)), WOOD, { bevel: 1.6, base: 0.5, contrast: 0.46, fn: (x, y, v) => { const [ss, tt0] = JL.st(x, y), tt = tt0 - 20, sv = ss - 32; return v + (tt < -27.5 ? 0.12 : tt > -20.5 ? -0.12 : 0) + (abs(tt + 27.5) < 0.6 || abs(tt + 20.5) < 0.6 ? -0.2 : 0) + (sheen !== undefined && abs(sv + tt * 0.8 - sheen) < 2.4 ? 0.34 : 0); } });
    trim(L, lid, GOLD, { w: 1, inset: 1, base: 0.6 });
    for (const s of [-22, 7]) { inlay(L, lid, (T) => { T.poly([Lp(s - 1, -36), Lp(s + 1, -36), Lp(s + 1, -10), Lp(s - 1, -10)], (x, y) => (JL.st(x, y)[0] - 32 < s ? IRON[4] : IRON[2])); }); rivets(L, [Lp(s - 0.5, topT(s) + 2.5), Lp(s - 0.5, lowT(s) - 3.5)], IRON, lid); }
    inlay(L, lid, (T) => { T.poly([Lp(-17, -25), Lp(3, -25), Lp(3, -23), Lp(-17, -23)], GOLD[3]); T.poly([Lp(-4, -30), Lp(-2, -30), Lp(-2, -18), Lp(-4, -18)], GOLD[3]); const a = Lp(-17, -25), b = Lp(3, -25); T.line(a[0], a[1], b[0] - 1, b[1], GOLD[4]); const c0 = Lp(-2.5, -30), c1 = Lp(-2.5, -18); T.line(c0[0], c0[1], c1[0], c1[1] - 1, GOLD[4]); });
  };
  const JL = JR.sub(-32, -20, p.lid), Lp = (s, t) => JL.at(s + 32, t + 20), mouth = wR(15, -18.5);
  st.part((L) => {
    // the near wall under the lid, in shadow
    sculpt(L, JR.pts([[16, -19], [4, -14], [-32, -20], [-32, -16], [4, -10], [16, -15]]), WOOD, { bevel: 1.2, base: 0.3, contrast: 0.3 });
    if (p.lidOff) {
      // the box, open: its far wall, the dark inside, what is left of the light
      const m = sculpt(L, LID.map(([s, t]) => A(s, t)), WOOD, { bevel: 1.5, base: 0.34, contrast: 0.3 }), g0 = A(-4, -24), g = p.soul;
      inlay(L, m, (T) => T.poly([A(14, -27), A(4, -32), A(-30, -26.4), A(-30, -21.6), A(4, -16), A(14, -21)], (x, y) => { const d = hypot(x - g0[0], y - g0[1]); return g && g < 4 && d < [0, 15, 10, 5][g] ? (d < [0, 8, 4, 2][g] ? SOUL[4] : SOUL[3]) : g && g < 5 && d < 18 ? SOUL[1] : MAR[0]; }));
    } else {
      if (p.lid) L.poly([A(-32, -20), A(4, -14), A(16, -19), Lp(16, -19), Lp(4, -14)], (x, y) => (hash(x >> 1, y >> 1, 7) < 0.34 ? SOUL[4] : SOUL[3]));
      lidOn(L, JL, Lp, f.guard >= 1 ? [-40, -24, -6, 10][j - 2] : undefined);
      // the seam, leaking
      if (!p.lid) for (const [s0, s1] of [[-17, -13], [-8, -4], [1, 4]]) for (let s = s0; s <= s1; s++) { const q = A(s, lowT(s) + 0.5); L.px(R(q[0] - 0.5), R(q[1] - 0.5), s === s0 + 1 || s === s1 - 1 ? SOUL[4] : SOUL[3]); }
      // candles standing on the lid's upper edge, wax run down its face
      const Lq = (s, t) => { const q = Lp(s, t); return JR.st(q[0] - 0.5, q[1] - 0.5); };
      for (const [s, h, i] of [[-9, 6, 1], [-1, 4, 2]]) { const q = Lq(s, topT(s) + 0.5); candle(L, q[0], q[1], h, i); const d0 = Lp(s + 0.5, topT(s) + 1), d1 = Lp(s + 0.5, topT(s) + 3 + i); L.line(d0[0], d0[1], d1[0], d1[1], WAX[1]); }
    }
  }, { sep: WOOD[0] });
  // the hands: a palm up each end, three fingers laid in over the lid, one along its upper edge with a spur
  st.part((L) => {
    sculpt(L, JR.pts([[-37, -14.5], [-34.6, -14.5], [-33, -21], [-33, -29], [-36.5, -30.5], [-38.6, -26], [-38, -19]]), HORN, { bevel: 1.5, base: 0.6, contrast: 0.44 });
    sculpt(L, JR.pts([[18.6, -14.5], [20.6, -14.5], [21.8, -19], [22, -27], [20.5, -31], [17, -30], [17, -21]]), HORN, { bevel: 1.5, base: 0.6, contrast: 0.44 });
    if (!p.lidOff) {
      [[-26.5, 0, -23, -29.5], [-24, 0.8, -19.5, -28], [-21.5, 1.6, -24.5, -30]].forEach(([t, dt, e, kn]) => { L.line(...A(-33, t + 1.6), ...A(e, t + dt + 1.6), WOOD[0]); tube(L, [A(-34, t), A(kn, t), A(e, t + dt)], [2, 2, 1.2], HORN, 3); knuckle(L, A(kn, t), 1.5, HORN, 4); knuckle(L, A((kn + e) / 2 + 0.5, t + dt * 0.6), 1, HORN, 4); });   // (unequal fingers, two knuckles each, a line of shadow where each lies on the lid)
      [[-27, 0.4, 9, 14], [-24, 0.8, 5.5, 12.5], [-21, 1.6, 10.5, 14.5]].forEach(([t, dt, e, kn]) => { L.line(...A(17, t + 1.6), ...A(e, t + dt + 1.6), WOOD[0]); tube(L, [A(18, t), A(kn, t), A(e, t + dt)], [2, 2, 1.2], HORN, 3); knuckle(L, A(kn, t), 1.5, HORN, 4); knuckle(L, A((kn + e) / 2 - 0.5, t + dt * 0.6), 1, HORN, 4); });
    } else for (const [s, t] of [[-33, -26], [-33, -22], [17.5, -26.5], [17.5, -22]]) tube(L, [A(s, t), A(s + (s < 0 ? 4 : -4), t + 1.4)], [2, 1.2], HORN, 3);   // the fingers, sprung from the lid
    tube(L, [A(-34, -29.8), A(-27, -31.4), A(-21, -32.6)], [2.4, 2, 1.4], HORN, 3); tube(L, [A(-27, -31.6), A(-27.5, -37)], [2.4, 1.6], HORN, 3);
    tube(L, [A(18, -30.6), A(11, -33.6), A(5.5, -35.6)], [2.4, 2, 1.4], HORN, 3); tube(L, [A(11, -34), A(11.5, -39)], [2.4, 1.6], HORN, 3);
    candle(L, -27.5, -37.4, 5, 0); candle(L, 11.5, -39.4, 5, 3);
  }, { sep: HORN[0] });
  // the lid thrown clear (death)
  if (p.lidOff) st.part((L) => { const J2 = joint(P([p.lidOff[0], p.lidOff[1]]), 90 + p.lidOff[2], 3), J3 = J2.sub(-24, 4, 0); lidOn(L, J3, (s, t) => J3.at(s + 32, t + 20)); }, { sep: WOOD[0] });
  // ... and the light that was in it, leaving
  if (p.soul) st.part((L) => {
    const b = P(wR(-6, -24)), g = p.soul;
    if (g === 1) { for (let i = 0; i < 9; i++) { const a = (i / 9) * PI * 2 + 0.3, r0 = 8, r1 = i & 1 ? 19 : 14; L.line(b[0] + cos(a) * r0, b[1] + sin(a) * r0 * 0.8, b[0] + cos(a) * r1, b[1] + sin(a) * r1 * 0.8, i & 1 ? SOUL[4] : SOUL[3]); } soulFlame(L, [b[0], b[1] + 4], 16, 8, 2); }
    else if (g === 2) soulFlame(L, [b[0] + 2, b[1] - 12], 34, 8, -4);
    else if (g === 3) { soulFlame(L, [b[0] + 4, b[1] - 34], 34, 6, 5); L.rect(R(b[0] + 1), R(b[1] - 22), 2, 3, SOUL[2]); L.rect(R(b[0] + 3), R(b[1] - 14), 2, 2, SOUL[1]); }
    else if (g === 4) { soulFlame(L, [b[0] + 7, b[1] - 66], 22, 4, -3); L.rect(R(b[0] + 5), R(b[1] - 54), 2, 3, SOUL[2]); L.rect(R(b[0] + 8), R(b[1] - 46), 1, 2, SOUL[1]); }
    else if (g === 5) { soulFlame(L, [b[0] + 8, b[1] - 92], 9, 2, 2); L.rect(R(b[0] + 9), R(b[1] - 84), 1, 2, SOUL[1]); }
  });
  // soul-wisps gathering on the tines (wake)
  const spots = [wR(27, -45), wR(-41, -44), wR(11.5, -48)];
  if (p.orbs) st.part((L) => p.orbs.forEach((n, i) => {
    const q = P(spots[i]), x = R(q[0]), y = R(q[1]); if (!n) return;
    if (n === 1) { L.rect(x - 1, y - 1, 2, 2, SOUL[3]); L.px(x, y - 1, SOUL[4]); }
    else if (n === 2) { L.rect(x - 2, y - 1, 4, 2, SOUL[2]); L.rect(x - 1, y - 2, 2, 4, SOUL[2]); L.rect(x - 1, y - 1, 2, 2, SOUL[4]); L.px(x, y + 2, SOUL[2]); L.px(x - 1, y + 3, SOUL[2]); }
    else { const g = made('wisp' + ((j + i) & 3), WISPS[(j + i) & 3], WPAL); L.blit(g, x - 13, y - 5); }
  }));

  // ---- the hand in the coffin (clutch): hooked on the lid's edge, then the long arm out and back
  let grab = null;
  if (p.hand) {
    const tgt = [mouth[0] + 30, mouth[1] + 44], dv = sub(tgt, mouth), dl = hypot(dv[0], dv[1]), du = [dv[0] / dl, dv[1] / dl], hand = add(mouth, du, p.arm);
    grab = { mouth, hand, du };
    if (p.arm > 6) st.part((L) => {
      const el = ikp(mouth, hand, 28, 28, -1).mid, ang = angOf(P(el), P(hand));
      if (j === 6) smear(L, [mouth, mix(mouth, hand, 0.25), mix(mouth, hand, 0.5), mix(mouth, hand, 0.75), add(hand, du, 6)].map(P), 12, SMEAR, { side: -1 });
      tube(L, [P(mouth), P(el)], 4, BONE, 3); tube(L, [P(el), P(hand)], [4, 3], BONE, 3);
      const a = P(el), b = P(hand); L.line(a[0] + du[0] * 3, a[1] + du[1] * 3, b[0] - du[0] * 3, b[1] - du[1] * 3, BONE[1]);   // the two bones of the forearm
      knuckle(L, P(el), 3, BONE, 4); L.rect(R(a[0]) - 1, R(a[1]) - 1, 2, 2, SOUL[4]);
      boneHand(L, P(hand), ang, p.hand);
    }, { sep: BONE[0] });
    else st.part((L) => { for (const s of [3, 6, 9, 12]) { const q = Lp(s, lowT(s)); tube(L, [add(q, [0.5, 2.6]), add(q, [0.5, -1.4])], 2, BONE, 3, { flat: true }); knuckle(L, add(q, [0.5, -1.6]), 1, BONE, 4); } });
  }
  // ---- the soul-light in the socket, over all
  st.part((L) => {
    const ex = gx + S.eye[0], ey = gy + S.eye[1];
    const W0 = [[[0, -1, 3], [0, -2, 2]], [[1, -1, 3], [0, -2, 3], [0, -3, 2]], [[1, -1, 4], [1, -2, 3], [0, -3, 3], [0, -4, 2]], [[1, -1, 5], [0, -1, 4], [1, -2, 4], [0, -2, 3], [0, -3, 4], [-1, -4, 3], [0, -5, 3], [-1, -6, 2]]][p.eye] || [];
    for (const [dx, dy, c2] of W0) L.px(ex + dx, ey + dy, SOUL[c2]);
  });

  // ---- what the blow is, and where
  const streak = (L, q, l, w) => smear(L, [add(q, [-l, 0]), add(q, [-l * 0.66, 0]), add(q, [-l * 0.33, 0]), q].map(P), w, SMEAR, { side: -1 });
  let tip = wR(27, -42);
  if (name === 'antler') {
    if (j === 6) st.under((L) => { streak(L, wR(27, -42), 20, 5); streak(L, wR(11.5, -45), 16, 4); streak(L, wR(-41, -41), 14, 4); });
    // (the smear is this key's own sweep of the fore tine and no more, and the blow lies along the whole of it)
    const arcP = j === 7 || j === 8 ? trail(f, 27, -42, j - 1) : null;
    if (arcP) { st.under((L) => smear(L, arcP.map(P), j === 7 ? 12 : 8, SMEAR, { side: 1 })); st.hit(arcP[2], arcP[5], 8); st.hit(arcP[5], arcP[8], 8); }
    // the thrust: brow, skull and the wall of tines; then the scoop, up along the fore tine
    if (j <= 6) { st.hit(add(hd, [-14, 8]), add(hd, [10, 6]), 9); st.hit(wR(-10, -38), wR(27, -42), 8); } else st.hit(wR(14, -18), wR(27, -42), j === 7 ? 9 : 8);
    tip = wR(27, -42);
  } else if (name === 'bier') {
    if (j === 6 || j === 7) st.under((L) => smear(L, trail(f, 22, -24, j - 2, 10).map(P), 16, SMEAR, { side: -1 }));
    if (j === 7 || j === 8) st.part((L) => {
      puff(L, P([p.nf.x - 8, -1]), 8, j); puff(L, P([p.ff.x + 9, -1]), 9, j + 5);   // the forehooves come down; the coffin does not
    });
    // brow, coffin and the wrist at its foot, at the height of his chest: whoever crouches has it go over him
    st.hit(add(hd, [-6, 6]), add(hd, [12, 6]), 9); if (j === 6) st.hit(wR(-4, -24), wR(24, -26), 10); else { st.hit(wR(-20, -24), wR(18, -24), 10); st.hit(wR(20, -16), wR(27, -40), 7); }
    cutTo(st, f, { top: -84, low: -36, near: 34, far: 97 });
    // a man at the very end of its reach may jump it, as he always could: past 83 px the blow is no higher than his chest
    { const x = 83 - Math.round((f.reach || 0) * Math.min(1, (f.j - 4) / 4)); st.boxes.splice(0, st.boxes.length, ...st.boxes.flatMap(([a, y, w, h]) => { const c = Math.min(Math.max(x - a, 0), w), t = Math.max(y, -61); return [[a, y, c, h], [a + c, t, w - c, y + h - t]].filter((q) => q[2] > 0 && q[3] > 0); })); }
    tip = j >= 7 ? [p.ff.x + 4, -3] : wR(18, -24);
  } else if (name === 'clutch') {
    // the arm, and the brow it is thrown from: from under his jaw to the first Stag's reach, never lower than its knees
    if (grab && p.arm > 6) { st.hit(add(hd, [-4, 6]), add(hd, [14, 6]), 8); st.hit(mix(grab.mouth, grab.hand, 0.25), add(grab.hand, grab.du, 9), 7); cutTo(st, f, { top: -61, low: -26, near: 45, far: 108 }); }
    tip = grab ? (p.arm > 6 ? add(grab.hand, grab.du, 6) : W(Lp(8, lowT(8)))) : mouth;
  } else if (name === 'wake') tip = spots[0];
  else if (name === 'hearse') {
    if (j >= 5 && j <= 8) st.under((L) => { streak(L, wR(27, -42), 26, 6); streak(L, wR(-41, -41), 22, 5); streak(L, wR(-8, -36), 18, 4); });
    st.hit(wR(-30, -40), wR(20, -42), 9); st.hit(wR(18, -16), wR(27, -42), 8); st.hit(add(hd, [-16, 4]), add(hd, [4, 4]), 9); tip = wR(27, -42);
    if (j === 1 || j === 3) st.part((L) => puff(L, P([p.nf.x - 7, -1]), 6, j));
    if (j === 5) st.part((L) => puff(L, P([p.nh.x - 6, -1]), 8, j));
    if (j === 9 || j === 10) st.part((L) => { puff(L, P([p.nf.x + 9, -1]), j === 9 ? 10 : 7, j); puff(L, P([p.ff.x + 11, -1]), 7, j + 3); });
  } else if (name === 'bow') tip = wR(0, -40);
  else if (name === 'dodge' && (j === 2 || j === 5)) st.part((L) => puff(L, P([j === 2 ? p.nf.x : p.nh.x, -1]), 6, j));
  st.aim(tip);

  // ---- the body's box: the trunk, down to the floor (the bow's ward is its coffin, held before it)
  const tw = TR.map(W); let x0 = min(...tw.map((q) => q[0])), x1 = max(...tw.map((q) => q[0])), y0 = min(...tw.map((q) => q[1]));
  if (f.guard >= 1) x1 = max(x1, wR(0, -36)[0]);
  const body = [R(x0) + 1, R(y0), R(x1 - x0) + 5, -R(y0)];   // (out to the breast and the root of the neck)
  const keep = (c2) => c2 === SOUL[3] || c2 === SOUL[4] || c2 === SOUL[5] || c2 === FIRE[3] || c2 === FIRE[4] || c2 === FIRE[5] || c2 === FIRE[2];
  return st.done({ body, keep, fl: wicks, anch: { pallN: wH(-10, -1), pallF: wH(-8, -2.5), ribbon: wR(17, -30), bell: side(0.86, 1), w0: spots[0], w1: spots[1], w2: spots[2], ward: wR(-8, -24) } });
}

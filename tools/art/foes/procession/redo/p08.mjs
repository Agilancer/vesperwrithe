// The Choir of Teeth (Black Procession 8, the Royal Chapel). A choir fused into one singing thing: three reliquary
// heads (porcelain faces under gilt moulded hair, real teeth in their mouths) on windpipe necks out of one red cassock
// and white surplice, a fourth face turned to the rear, a gilt organ-case yoked on its back with a fan of tin pipes,
// a nimbus behind the cantor, two sleeves about an open hymnal. It hangs in the air and its hems trail.
// SECOND FORM (f.second): the porcelain has broken from the jaws (raw gums, the top head flayed bare), the nimbus is
// a ring of teeth that turns, the pipes are splayed and two are snapped, the surplice bibbed with blood.
// Faces right, its floor on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap
// (the heads are character grids). The hems' tails and the hymnal's ribbons are cloth the game hangs on it
// (src/foes/procession_arts/p08.js): this painter gives their hoists (anch) and the three mouths (m0, m1, m2).
import { stage, joint, sculpt, engrave, rivets, drape, smear, ikp, add, sub, dir, mix, dim, grid, Img, R, sin, cos, abs, min, max, PI, hypot, PAL } from './_stage.mjs';
import { ribbon, band } from '../../../rig.mjs';

const { FOES_DEAD: D, FOES_GARRISON: GA, ENV, ZOMBIE: ZB, BOSSES_1: B1 } = PAL;
const PORC = D.porcelain, GOLD = ENV.gold, TIN = GA.steel, LINEN = GA.linen, CASS = ENV.carpet, FLESH = ZB.fleshB, BONE = D.bone, MAR = D.marrow, GUT = ZB.gut, ROSY = D.rosy, HOLY = GA.holy, KEEN = D.ghostV, EBON = D.ebony, PARCH = D.parch, MEAT = B1.meat;
const ROBE = PAL.ARMS.linen, TIN_F = dim(TIN, 1), PORC_F = dim(PORC, 1), GOLD_F = dim(GOLD, 1), LINEN_F = dim(LINEN, 1);
const SMEAR = [KEEN[2], KEEN[3], KEEN[4], KEEN[5]];

// what it has beside the roster's three songs: the held NOTE (a ring of sound along the floor), the BITE (three heads
// thrown out on their necks) and the REST (its ward: the pipes shut over it like a visor, then a gasp for breath)
export const plan = {
  classes: { note: 'heavy', bite: 'snap' },
  distances: { note: 0, bite: 14 },
  clips(make) { make('rest', 11, [3, 3, 7, 7, 7, 7, 7, 7, 4, 9, 9], (j) => ({ guard: [0.4, 1, 1, 1, 1, 1, 1, 1, 0.5, 0, 0][j], gasp: j >= 8 ? 1 : 0 })); },
};

const rot = ([x, y], deg) => { const a = (deg * PI) / 180, c = cos(a), s = sin(a); return [x * c + y * s, -x * s + y * c]; };
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// ---------------------------------------------------------------- the heads, pixelled by hand
// 1-5 porcelain, g-j gilt hair, m n the dark of an eye or a gap, r the rouge, t a tooth; A-D the lower face and k the
// line it breaks along (porcelain in the first form, raw gum and a black crack in the second)
const HEADS = {
  sm: { piv: [2, 9], mouth: [9, 10], jawAt: [3, 10], up: [0, 0, 0, 1, 1, 1, 2, 2, 3, 3], jawUp: 3, px: [
    '...hiij...',
    '.ghiijjj..',
    'ghhijj455.',
    'ghi3445555',
    'gh34224522',
    'gh34mn55nm',
    '.g34r45455',
    '.g23rr4kqD',
    '..2BkqqqDD',
    '..ABtmttmt'], jaw: [
    'Attmtmt',
    'ABtCCD.',
    '.BBCC..'] },
  lg: { piv: [3, 12], mouth: [12, 13], jawAt: [3, 13], up: [0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 4], jawUp: 4, px: [
    '....hiijj....',
    '..ghhiijjjj..',
    '.ghhijjjj455.',
    '.ghiij4455555',
    'ghhi344555555',
    'ghi3422455225',
    'ghi34mmn55nm5',
    'gh3345m455555',
    '.g33445545455',
    '.g234rr454554',
    '.g23rrr4kqD4.',
    '..2BBkqqqqD4.',
    '..ABttmtmtt..'], jaw: [
    'Atmttmttm',
    'ABtCCtDD.',
    '.BBCCCD..',
    '..BBCC...'] },
};
const facePal = (P, G, low, crackC, eye) => ({ 1: P[1], 2: P[2], 3: P[3], 4: P[4], 5: P[5], g: G[1], h: G[2], i: G[3], j: G[4], m: MAR[0], n: eye, r: ROSY[3], q: P === PORC || P === PORC_F ? ROSY[2] : GUT[1], t: BONE[5], A: low[0], B: low[1], C: low[2], D: low[3], k: crackC });
const PALS0 = {
  whole: facePal(PORC, GOLD, [PORC[2], PORC[3], PORC[4], PORC[5]], PORC[3], MAR[1]),
  far: facePal(PORC_F, GOLD_F, [PORC_F[2], PORC_F[3], PORC_F[4], PORC_F[5]], PORC_F[3], MAR[1]),
  raw: facePal(PORC, GOLD, GUT, MAR[0], D.gaze[3]),
  rawFar: facePal(PORC_F, GOLD_F, dim(GUT, 1), MAR[0], D.gaze[2]),
  bare: { ...facePal([MEAT[0], MEAT[1], MEAT[2], MEAT[3], MEAT[4], MEAT[5]], [MAR[0], MAR[1], MEAT[1], MEAT[2], MEAT[3]], GUT, MAR[0], D.gaze[4]), r: MEAT[2] },
};
const cache = new Map();
const PALS = { ...PALS0, raw: { ...PALS0.raw, q: GUT[2] }, rawFar: { ...PALS0.rawFar, q: GUT[1] } };
// a head as one picture: its face, the dark of its mouth `open` px deep, its jaw hung under; where the neck holds it
// (piv) and where its voice leaves (mouth)
function head(size, tilt, open, pal, glow) {
  const id = [size, tilt, open, pal, glow].join(); let h = cache.get(id); if (h) return h;
  const M = HEADS[size], P = PALS[pal], up = tilt === 'up', offs = up ? M.up : M.px.map(() => 0), mo = up ? M.jawUp : 0;
  const U = grid(M.px.map((r, i) => '.'.repeat(offs[i]) + r), P), J = grid(M.jaw, P), img = new Img(U.w + 4, U.h + J.h + 7);
  const jx = M.jawAt[0] + mo + (up ? open >> 1 : 0), y0 = M.jawAt[1];
  if (open > 0) {
    img.rect(jx, y0, J.w - 1, open, MAR[0]); img.rect(jx - (up ? 1 : 0), y0, 1 + (up ? 1 : 0), open, P.A);
    if (open >= 3) { img.rect(jx + 2, y0 + open - 2, J.w - 4, 2, glow ? HOLY[3] : GUT[1]); img.rect(jx + 3, y0 + open - 2, J.w - 6, 1, glow ? HOLY[4] : GUT[2]); }
  }
  img.blit(U, 0, 0); img.blit(J, jx, y0 + open);
  h = { img, piv: [M.piv[0] + offs[M.piv[1]], M.piv[1]], mouth: [M.mouth[0] + mo, M.mouth[1] + open * 0.5], mid: [M.px[0].length * 0.5 + 1 + mo * 0.5, M.px.length * 0.5] };
  cache.set(id, h); return h;
}
// the pleated ruff under a head (v-z linen)
const LP = (Rp) => ({ v: Rp[0], w: Rp[1], x: Rp[2], y: Rp[3], z: Rp[4] });
const RUFFS = { sm: ['.zzyyzzyy.', 'zzyyzzyyzz', '.yxxyyxxy.'], lg: ['.zzyyzzyyzzyy.', 'zzyyzzyyzzyyzz', 'yyxxyyxxyyxxyy', '.xwwxxwwxxww..'] };
const ruffG = (size, far) => { const id = 'ruff' + size + far; let g = cache.get(id); if (!g) cache.set(id, (g = grid(RUFFS[size], LP(far ? LINEN_F : LINEN)))); return g; };
// the hymnal: open (boards, two leaves, ruled lines) and shut (its gilt cross to him)
const BKP = { b: EBON[2], c: EBON[4], d: EBON[5], p: PARCH[5], o: PARCH[4], q: PARCH[3], l: PARCH[1], G: GOLD[4], g: GOLD[2], y: HOLY[4], Y: HOLY[3] };
const BOOKS = {
  open: { piv: [7, 8], px: [
    '..ppppp.......',
    '.pppppppoppp..',
    'cpplpppqopppp.',
    'cpppllpqoplppc',
    'bcplpppqopllpc',
    '.bcpplpqopppcb',
    '..bccppqoppcb.',
    '....bccqoccb..',
    '......bGGb....'] },
  lit: { piv: [7, 8], px: [
    '..yyyyy.......',
    '.yyyyyyyYyyy..',
    'cyyYyyypYyyyy.',
    'cyyyYYypYyYyyc',
    'bcyYyyypYyYYyc',
    '.bcyyYypYyyycb',
    '..bccyypYyycb.',
    '....bccpYccb..',
    '......bGGb....'] },
  shut: { piv: [3, 8], px: [
    '.cccccd',
    'cbbGbbo',
    'cbGGGbo',
    'cbbGbbo',
    'cbbGbbo',
    'cbbgbbo',
    'cbbbbbo',
    '.ccccco'] },
};
const bookG = (kind) => { let g = cache.get('bk' + kind); if (!g) cache.set('bk' + kind, (g = grid(BOOKS[kind].px, BKP))); return g; };
const HANDP = { 2: FLESH[1], 3: FLESH[2], 4: FLESH[3], 5: FLESH[4] }, HAND = ['.54.', '5443', '4432', '.32.'];

// ---------------------------------------------------------------- its missiles
// a note whose head is a tooth (crown, two roots) on a gilt stem, its flag flapping: what the three songs throw
const NP = { t: BONE[5], s: BONE[4], u: BONE[2], g: GOLD[3], h: GOLD[4], y: HOLY[4], Y: HOLY[2] };
const NOTES = [[
  '.....hg...', '.....hgg..', '.....h.gg.', '.....h..g.', '.....h....', '.....h....', '.....h....', '.ttt.h....', 'ttttth....', 'tttsth....', 'stsust....', '.s..us....', '.u...u....'], [
  '.....hg...', '.....hgg..', '.....h.g..', '.....h.g..', '.....h....', '.....h....', '.....h....', '.ttt.h....', 'ttttth....', 'tttsth....', 'stsust....', '.s..us....', '..u.u.....'], [
  '.....hgg..', '.....h.gg.', '.....h..gg', '.....h....', '.....h....', '.....h....', '.....h....', '.ttt.h....', 'ttttth....', 'tttsth....', 'stsust....', '.s..us....', '.u...u....'], [
  '.....hg...', '.....hgg..', '.....h.gg.', '.....h..g.', '.....h....', '.....h....', '.....h....', '.ttt.h....', 'ttttth....', 'tttsth....', 'stsust....', 'ss..uss...', 'u.....u...']];
// the held note: a standing crescent of sound that runs along the floor, toothed on its inner edge, staves behind it
function ring(i) {
  const im = new Img(22, 24), H = 20;
  for (let y = 0; y < H; y++) {
    const v = (y - (H - 1) / 2) / (H / 2), xf = 12 + R(Math.sqrt(max(0, 1 - v * v)) * 7), w = R(1.5 + (1 - v * v) * 3.5);
    for (let u = 0; u < w + 2; u++) im.px(xf - u, y + 2, u === 0 ? KEEN[5] : u <= w * 0.45 ? KEEN[4] : u < w ? KEEN[3] : KEEN[2]);
    if ((y + i) % 4 === 1 && abs(v) < 0.8) { im.rect(xf - w - 4, y + 2, 3, 2, KEEN[4]); im.px(xf - w - 5, y + 2, KEEN[5]); }   // its teeth
  }
  for (const [y, l] of [[6, 5], [11, 7], [16, 5]]) im.rect(2 + ((i * 2 + y) % 4), y + 2, l - (i & 1), 1, KEEN[3]);                // the staves it trails
  im.outline(PAL.INK); return im;
}
export function props(atlas) {
  NOTES.forEach((px, i) => { const g = grid(px, NP), im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1); im.outline(PAL.INK); atlas.add('note' + i, im, { ox: 5, oy: 8 }); if (i < 3) atlas.add('shot' + i, im, { ox: 5, oy: 8 }); });
  for (let i = 0; i < 4; i++) atlas.add('ring' + i, ring(i), { ox: 13, oy: 12 });
}

// ---------------------------------------------------------------- the pose of a key
// root: the waist (the robe hangs from the shoulders, `tall` above it, leaned by pitch: + back, - bowed)
// n: each neck's [rig angle, length] (the top head, the cantor, the low one); jaw: how far each jaw hangs
// book: where the hymnal is held, in the shoulders' frame (s forward, t down)
function rest0(sec) {
  return { root: [-1, -30], tall: 20, pitch: 3, n: [[180, 12], [108, 3], [85, 7]], jaw: [1, 0, 0], tilt: ['up', 'level', 'level'], flip0: false,
    rake: sec ? 6 : 12, step: sec ? 12 : 6, book: [13, 25], bk: 'open', sway: 0, pinch: 0, flare: 0, sing: [0, 0, 0], glow: [0, 0, 0], cage: false, halo: 0, drop: null, bdrop: null, sheen: -1 };
}
const ALL = (a) => [a, a, a];
const B0 = [13, 25], N2 = [85, 7];
const CLIPS = {
  // the descant: the top head alone is drawn up and back on its neck and lets one note go over the others
  descant: {
    dy: [0, 1, 2, 3, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0], pitch: [3, 6, 12, 15, 15, 6, -6, -6, -3, 0, 3, 3, 3, 3],
    n0: [[184, 14], [194, 20], [204, 28], [210, 34], [211, 35], [186, 34], [150, 30], [146, 30], [152, 25], [162, 19], [170, 16], [176, 14], [180, 12], [180, 12]],
    j0: [1, 2, 4, 5, 5, 5, 5, 5, 4, 3, 2, 1, 1, 1], j1: 0, j2: 0, g0: [0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0], s0: [0, 0, 0, 0, 0, 1, 2, 3, 0, 0, 0, 0, 0, 0],
    book: [B0, [13, 26], [12, 27], [11, 27], [11, 27], [11, 27], [12, 26], [12, 26], [13, 25], B0, B0, B0, B0, B0],
    sway: [0, 1, 2, 3, 3, 1, -2, -3, -2, -1, 0, 0, 0, 0],
  },
  // the hymn: the book is lifted open before all three faces, they turn up to it, and each sings its note
  hymn: {
    dy: [0, -1, -3, -5, -5, -4, -3, -3, -2, -1, 0, 0, 0, 0], pitch: [3, 0, 0, 0, 0, 0, -3, -3, 0, 0, 3, 3, 3, 3],
    n0: [[180, 12], [178, 14], [176, 16], [174, 17], [174, 17], [172, 17], [168, 17], [168, 17], [172, 15], [176, 14], [180, 12], [180, 12], [180, 12], [180, 12]],
    n1: [[108, 3], [118, 4], [130, 6], [140, 7], [140, 7], [136, 7], [128, 7], [128, 7], [120, 5], [112, 4], [108, 3], [108, 3], [108, 3], [108, 3]],
    n2: [N2, [90, 7], [98, 7], [106, 8], [106, 8], [102, 8], [96, 8], [96, 8], [92, 7], [88, 7], N2, N2, N2, N2],
    jaw: [0, 1, 2, 4, 4, 5, 5, 5, 4, 3, 2, 1, 0, 0], tilt: [0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0], glow: [0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0], sing: [0, 0, 0, 0, 0, 1, 2, 3, 0, 0, 0, 0, 0, 0],
    book: [B0, [16, 18], [20, 8], [23, -3], [23, -4], [23, -2], [23, 2], [23, 2], [21, 8], [19, 15], [16, 21], [14, 24], B0, B0],
    bk: [0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0], sway: [0, 0, -1, -1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0],
  },
  // the chord: it rises and arches back, the pipes thrown wide, the heads out on their necks like the points of a star
  chord: {
    dy: [0, -2, -5, -8, -8, -7, -5, -4, -3, -2, -1, 0, 0, 0], pitch: [3, 6, 12, 15, 15, 9, -3, -6, -3, 0, 3, 3, 3, 3],
    step: [6, 9, 12, 15, 15, 15, 12, 12, 9, 9, 6, 6, 6, 6], rake: [12, 12, 9, 6, 6, 6, 12, 12, 12, 12, 12, 12, 12, 12],
    n0: [[180, 13], [188, 16], [196, 20], [200, 23], [200, 24], [190, 24], [170, 22], [168, 22], [172, 19], [176, 16], [180, 13], [180, 12], [180, 12], [180, 12]],
    n1: [[108, 4], [112, 8], [118, 12], [122, 15], [122, 15], [112, 16], [100, 15], [98, 15], [100, 12], [104, 8], [108, 4], [108, 3], [108, 3], [108, 3]],
    n2: [N2, [80, 10], [74, 14], [68, 17], [68, 17], [72, 18], [78, 16], [78, 15], [80, 12], [84, 9], N2, N2, N2, N2],
    jaw: [1, 2, 4, 5, 5, 5, 5, 5, 4, 3, 2, 1, 0, 0], glow: [0, 0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0], sing: [0, 0, 0, 0, 0, 1, 2, 3, 0, 0, 0, 0, 0, 0],
    book: [B0, [9, 24], [4, 22], [-1, 20], [-1, 20], [0, 21], [4, 23], [5, 23], [8, 24], [10, 25], [12, 25], B0, B0, B0], bk: [0, 0, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0],
    sway: [0, 1, 3, 4, 4, 2, -3, -4, -2, -1, 0, 0, 0, 0], flare: [0, 0, 0.1, 0.15, 0.15, 0.1, 0.25, 0.2, 0.1, 0, 0, 0, 0, 0],
  },
  // the note: it sinks to the floor and bows, the low head laid along the stones, and draws the air out of the room
  // (its robe sucked in); then the breath goes out of it along the floor
  note: {
    dy: [0, 2, 5, 8, 9, 9, 7, 5, 3, 2, 1, 0, 0, 0], dx: [0, 0, -1, -2, -2, -2, -4, -5, -4, -3, -2, -1, 0, 0],
    pitch: [0, -6, -12, -18, -21, -21, -3, 6, 6, 3, 3, 3, 3, 3], rake: [12, 15, 18, 21, 21, 21, 6, 9, 12, 12, 12, 12, 12, 12],
    n2: [[80, 8], [70, 11], [60, 14], [50, 17], [48, 18], [50, 18], [66, 14], [80, 10], [85, 8], N2, N2, N2, N2, N2],
    n0: [[180, 12], [176, 11], [170, 10], [166, 9], [166, 9], [168, 9], [186, 12], [190, 13], [186, 13], [182, 12], [180, 12], [180, 12], [180, 12], [180, 12]],
    j2: [1, 3, 5, 5, 5, 5, 5, 4, 3, 2, 1, 0, 0, 0], j0: 0, j1: 0, g2: [0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0],
    pinch: [0, 0.1, 0.2, 0.3, 0.36, 0.36, 0, 0, 0, 0, 0, 0, 0, 0], flare: [0, 0, 0, 0, 0, 0, 0.3, 0.2, 0.1, 0, 0, 0, 0, 0],
    book: [B0, [11, 23], [8, 20], [5, 18], [5, 18], [5, 18], [9, 22], [12, 24], B0, B0, B0, B0, B0, B0], bk: [0, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 0, 0],
    inhale: [0, 1, 2, 3, 4, 5, 0, 0, 0, 0, 0, 0, 0, 0], blast: [0, 0, 0, 0, 0, 0, 1, 2, 3, 0, 0, 0, 0, 0], sway: [0, 0, 0, 0, 0, 0, -4, -5, -3, -1, 0, 0, 0, 0],
  },
  // the bite: all three necks drawn back like snakes, the mouths hung open; then thrown the length of themselves
  bite: {
    dx: [0, -2, -5, -8, -8, -2, 2, 3, 3, 2, 1, 0, 0, 0], dy: [0, 1, 3, 5, 5, 2, 0, 0, 0, 0, 0, 0, 0, 0], pitch: [3, 6, 12, 18, 18, 3, -9, -9, -6, -3, 0, 3, 3, 3],
    n0: [[184, 14], [198, 20], [212, 27], [220, 31], [221, 32], [160, 28], [112, 30], [110, 30], [112, 27], [130, 22], [150, 18], [166, 15], [176, 13], [180, 12]],
    n1: [[112, 4], [134, 9], [166, 16], [188, 22], [190, 23], [130, 20], [98, 28], [96, 28], [98, 24], [102, 18], [104, 12], [106, 7], [108, 4], [108, 3]],
    n2: [N2, [104, 9], [132, 13], [152, 17], [154, 18], [110, 17], [84, 26], [82, 26], [82, 22], [84, 17], [85, 12], [85, 9], N2, N2],
    jaw: [1, 2, 4, 5, 5, 5, 5, 0, 0, 0, 1, 1, 0, 0], tilt: [0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    book: [B0, [10, 23], [6, 21], [3, 19], [3, 19], [3, 20], [5, 22], [5, 22], [7, 23], [10, 24], [12, 25], B0, B0, B0], bk: [0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0],
    sway: [0, 1, 3, 4, 4, 0, -5, -6, -4, -2, 0, 1, 0, 0], rake: [12, 12, 9, 9, 9, 15, 21, 21, 18, 15, 12, 12, 12, 12],
  },
  // the rest: silence. The pipes come down over it like a visor, the heads are drawn in with their teeth shut, the
  // book is held shut to its breast; then they lift and every mouth hangs open for air
  rest: {
    dy: [1, 3, 4, 4, 4, 4, 4, 4, 2, -2, -1], pitch: [0, -3, -6, -6, -6, -6, -6, -6, 3, 9, 6],
    rake: [-30, -72, -105, -105, -105, -105, -105, -105, -36, 12, 12], step: [9, 12, 15, 15, 15, 15, 15, 15, 9, 6, 6],
    n0: [[180, 8], [180, 5], [180, 4], [180, 4], [180, 4], [180, 4], [180, 4], [180, 4], [180, 9], [186, 15], [182, 13]],
    n1: [[108, 2], [108, 2], [108, 2], [108, 2], [108, 2], [108, 2], [108, 2], [108, 2], [112, 4], [120, 7], [112, 5]],
    n2: [[85, 5], [85, 4], [85, 4], [85, 4], [85, 4], [85, 4], [85, 4], [85, 4], [85, 6], [78, 10], [84, 8]],
    jaw: [0, 0, 0, 0, 0, 0, 0, 0, 3, 5, 4], tilt: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1], flip0: [0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0], t0: [1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
    pinch: [0.1, 0.2, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.1, 0, 0], flare: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0.18, 0.1],
    book: [[10, 22], [7, 19], [5, 17], [5, 17], [5, 17], [5, 17], [5, 17], [5, 17], [8, 20], [12, 24], B0], bk: [2, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0],
    cage: [0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0], sheen: [-1, -1, 0, 1, 2, 3, 4, 5, -1, -1, -1], sway: [0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 1],
  },
};
function pose(f) {
  const sec = !!f.second, p = rest0(sec), { name, j } = f, c = CLIPS[name];
  const sing = (jj, i) => [1, 2, 3, 3, 2, 1, 1, 0][(jj + i * 3) & 7];
  if (name === 'idle') {
    p.root = [-1, -30 + [0, 1, 2, 1, 0, -1, -2, -1][j]]; p.jaw = [sing(j, 0), [0, 0, 1, 2, 3, 2, 1, 0][j], sing(j, 2)];
    p.n[0] = [180 + [0, 2, 4, 2, 0, -2, -4, -2][j], 12]; p.n[2] = [85 + [0, 0, 2, 3, 2, 0, -1, -1][j], 7]; p.book = [13, 25 + [0, 0, -1, -1, -1, 0, 0, 0][j]]; p.sway = [0, 0, 1, 1, 0, 0, -1, -1][j]; p.halo = j;
  } else if (f.walk) {
    const b = R(f.bob * 1.5);
    p.root = [-1, -31 - b]; p.pitch = -6; p.rake = (sec ? 6 : 12) + 6; p.jaw = [sing(j, 0), sing(j, 1), sing(j, 2)];
    p.n[0] = [188 + [0, 2, 3, 2, 0, -2, -3, -2][j], 13]; p.n[1] = [112, 3 + (j & 1)]; p.n[2] = [82 + [0, 1, 2, 1, 0, -1, -2, -1][j], 8];
    p.sway = -5 + [0, -1, -1, 0, 1, 1, 0, -1][j]; p.book = [12, 24 + [0, 1, 0, 0, 0, 1, 0, 0][j]]; p.halo = j;
  } else if (name === 'hurt') {
    const h = f.hurt;
    p.root = [-1 - R(6 * h), -30 + [1, 3, 2, 1, 0][j]]; p.pitch = [12, 18, 15, 9, 3][j];
    p.n[0] = [[160, 14], [146, 16], [168, 15], [192, 13], [184, 12]][j]; p.n[1] = [[100, 5], [92, 8], [104, 6], [110, 4], [108, 3]][j]; p.n[2] = [[78, 9], [70, 11], [82, 9], [88, 7], N2][j];
    p.jaw = [[5, 0, 4], [5, 0, 5], [4, 0, 3], [2, 0, 1], [1, 0, 0]][j]; p.bk = 'shut'; p.book = [[10, 21], [7, 18], [7, 18], [10, 21], [12, 24]][j];
    p.sway = R(7 * h); p.step = (sec ? 12 : 6) + [3, 6, 3, 0, 0][j]; p.glow = [1, 0, 1];
  } else if (name === 'dodge') {
    const d = f.dodge;
    p.root = [-1, -30 - R(12 * d)]; p.pitch = [3, 9, 15, 15, 12, 6, 3, 3][j]; p.sway = R(8 * d); p.rake = (sec ? 6 : 12) - [0, 0, 3, 6, 6, 3, 0, 0][j];
    p.n[0] = [[180, 12], [172, 13], [162, 14], [158, 15], [162, 14], [174, 13], [182, 12], [180, 12]][j]; p.n[2] = [N2, [78, 8], [72, 9], [70, 10], [74, 9], [80, 8], N2, N2][j];
    p.jaw = ALL([0, 0, 1, 1, 1, 1, 0, 0][j]); p.bk = j > 0 && j < 6 ? 'shut' : 'open'; p.book = j > 0 && j < 6 ? [8, 20] : B0;
  } else if (name === 'death') {
    // a scream; the heads let go one after another and fall before it, the book with them; the robe empties and
    // comes down on the stones, the organ-case on top of it and the pipes laid back over the heap
    p.root = [[-4, -6, -6, -5, -4, -4, -4, -4, -4, -4][j], [-30, -29, -27, -23, -17, -12, -10, -10, -10, -10][j]];
    p.tall = [20, 20, 19, 17, 13, 9, 7, 6, 6, 6][j]; p.pitch = [15, 21, 18, 12, 6, 0, -3, -3, -3, -3][j];
    p.rake = [12, 6, 18, 36, 54, 66, 72, 72, 72, 72][j]; p.step = [9, 12, 9, 6, 3, 3, 3, 3, 3, 3][j];
    p.n[0] = [[170, 16], [158, 19], [168, 17], [176, 12], [180, 8], [180, 5], [180, 4], [180, 4], [180, 4], [180, 4]][j]; p.n[1] = [[100, 6], [92, 9], [100, 7], [104, 5], [108, 3], [108, 3], [108, 3], [108, 3], [108, 3], [108, 3]][j]; p.n[2] = [[78, 10], [72, 13], [80, 10], N2, N2, N2, N2, N2, N2, N2][j];
    p.jaw = ALL([5, 5, 4, 3, 2, 2, 2, 2, 2, 2][j]); p.tilt = ['up', j < 2 ? 'up' : 'level', 'level']; p.glow = j < 2 ? [1, 1, 1] : [0, 0, 0];
    p.flare = [0, 0, 0, 0.1, 0.22, 0.38, 0.48, 0.52, 0.52, 0.52][j]; p.sway = [5, 7, 4, 2, 0, 0, 0, 0, 0, 0][j];
    // [x, y] of each head once it has let go (its neck's hold on the floor at last), null while it is still borne
    const fall = (j0, x0, y0, vx, land) => (j < j0 ? null : [min(land, x0 + vx * (j - j0)), min(-1, y0 + 5 * (j - j0) * (j - j0))]);
    p.drop = [fall(3, 2, -62, 10, 42), fall(4, 6, -46, 3, 10), fall(2, 20, -38, 4, 30)];
    p.bdrop = j < 1 ? null : [min(20, 15 + j), min(-1, -28 + 4 * (j - 1) * (j - 1))]; p.bk = 'shut'; p.dead = j; p.halo = j;
  } else if (c) {
    const T = (v, d) => (v === undefined ? d : Array.isArray(v) ? v[j] : v);
    p.root = [-1 + T(c.dx, 0), -30 + T(c.dy, 0)]; p.pitch = T(c.pitch, 3); p.rake = T(c.rake, 12) - (sec ? 6 : 0); p.step = T(c.step, 6) + (sec ? 6 : 0);
    p.n = [T(c.n0, p.n[0]), T(c.n1, p.n[1]), T(c.n2, p.n[2])];
    p.jaw = c.jaw ? ALL(c.jaw[j]) : [T(c.j0, 1), T(c.j1, 0), T(c.j2, 0)];
    if (c.tilt) p.tilt = ['up', c.tilt[j] ? 'up' : 'level', c.tilt[j] ? 'up' : 'level']; if (c.t0) p.tilt[0] = c.t0[j] ? 'up' : 'level';
    p.glow = c.glow ? ALL(c.glow[j]) : [T(c.g0, 0), T(c.g1, 0), T(c.g2, 0)]; p.sing = c.sing ? ALL(c.sing[j]) : [T(c.s0, 0), 0, 0];
    p.book = T(c.book, p.book); p.bk = ['open', 'lit', 'shut'][T(c.bk, 0)]; p.sway = T(c.sway, 0); p.pinch = T(c.pinch, 0); p.flare = T(c.flare, 0);
    p.cage = !!T(c.cage, 0); p.flip0 = !!T(c.flip0, 0); p.sheen = T(c.sheen, -1); p.inhale = T(c.inhale, 0); p.blast = T(c.blast, 0); p.halo = j * 2;
    if (p.cage) { p.rake = T(c.rake, 12); p.step = T(c.step, 6); }
  }
  if (sec) p.jaw = p.jaw.map((v) => (v >= 4 ? v + 1 : v));
  return p;
}
// where a pose puts the shoulders and each head's hold (world), for the draw and for the paths of smears
function solve(p) {
  const S = add(p.root, rot([0, -p.tall], p.pitch)), pit = Math.round(p.pitch / 3) * 3, u = dir(90 + pit), n = [-u[1], u[0]], C = (s, t) => [S[0] + u[0] * s + n[0] * t, S[1] + u[1] * s + n[1] * t];
  const roots = [C(-4, -3), C(3, -2), C(9, 7)], heads = roots.map((r, i) => (p.drop && p.drop[i]) || add(r, dir(p.n[i][0] + pit), p.n[i][1]));
  return { S, pit, C, roots, heads };
}

// ---------------------------------------------------------------- one key
const LEN = [42, 37, 32, 27, 22, 17], WID = [4.6, 4.6, 4.2, 4.2, 3.8, 3.8];
export function draw(k, f) {
  const st = stage(k, f), { P } = st, p = pose(f), sec = !!f.second, { name, j } = f;
  const { S, pit, C, roots, heads } = solve(p), CP = (s, t) => P(C(s, t));
  const hemY = (dy) => min(-1, p.root[1] + dy), wide = (1 - p.pinch) * (1 + p.flare), gone = (i) => !!(p.drop && p.drop[i]), heap = p.dead > 3;

  // ---- the pipes: tin, a gilt collar above the foot, the mouth cut and its lip, the dark of the open top
  function pipe(L, i) {
    const snapped = sec && (i === 1 || i === 4), len = LEN[i] * (snapped ? 0.62 : 1), w = WID[i], far = i < 2 && !p.cage, T = far ? TIN_F : TIN;
    const J = joint(CP(-13.5 + i * 2.5, -7 - [0, 1, 1.5, 1.5, 1, 0][i]), 180 + pit + p.rake + (2.5 - i) * p.step + (sec && !p.cage ? [3, -6, 0, 6, -3, 3][i] : 0), 3);
    L.poly(J.pts([[-1.5, -1], [5, -w / 2], [5, w / 2], [-1.5, 1]]), T[3]);
    tube(L, [J.at(4.5, 0), J.at(len, 0)], w, T, 4, { flat: true });
    if (snapped) { L.poly(J.pts([[len - 0.5, -w / 2], [len + 3.5, -w / 2 + 0.6], [len - 0.5, -0.4]]), T[5]); L.poly(J.pts([[len - 0.5, 0.4], [len + 2, w / 2 - 0.4], [len - 0.5, w / 2]]), T[3]); }
    else L.poly(J.pts([[len - 1.8, -w / 2 + 1], [len - 0.4, -w / 2 + 1], [len - 0.4, w / 2 - 1], [len - 1.8, w / 2 - 1]]), T[1]);
    L.poly(J.pts([[4, -w / 2 - 0.4], [6, -w / 2 - 0.4], [6, w / 2 + 0.4], [4, w / 2 + 0.4]]), (x, y) => (J.st(x, y)[1] < -0.6 ? GOLD[4] : J.st(x, y)[1] > 1 ? GOLD[1] : GOLD[3]));
    L.poly(J.pts([[8.5, -w / 2 + 1], [10.6, -w / 2 + 1], [10.6, w / 2 - 0.6], [8.5, w / 2 - 0.6]]), T[0]);
    L.poly(J.pts([[10.6, -w / 2 + 1], [14, 0], [10.6, w / 2 - 0.6]]), T[6]);
    // the ward's sheen runs up the visor
    if (p.sheen >= 0) { const g0 = len * (0.1 + 0.15 * p.sheen) + i * 2, g1 = min(len - 2, g0 + 7); if (g1 > g0 + 1 && g0 > 14) { const a = J.at(g0, -w / 2 + 1), b = J.at(g1, -w / 2 + 1); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), TIN[6]); } }
  }
  const pipes = () => { for (let i = 0; i < 6; i++) st.part((L) => pipe(L, i), { sep: TIN[1] }); };
  if (!p.cage) pipes();

  // ---- the nimbus behind the cantor (a gilt rayed ring), or what is left of it: a ring of teeth, turning
  const H1 = head('lg', p.tilt[1], min(6, p.jaw[1]), sec ? 'raw' : 'whole', p.glow[1]), h1 = P(heads[1]);
  const nc = [R(h1[0]) - H1.piv[0] + H1.mid[0] - 1, R(h1[1]) - H1.piv[1] + H1.mid[1] - 1];
  if (!gone(1)) st.part((L) => {
    if (!sec) {
      for (let a = 0; a < 360; a += 4) { const d = dir(a), lit = a > 150 && a < 290; for (const r of [11.5, 12.5]) L.px(R(nc[0] + d[0] * r), R(nc[1] + d[1] * r), lit ? GOLD[4] : GOLD[2]); }
      for (let a = 15; a < 360; a += 30) { const d = dir(a), q = [nc[0] + d[0] * 14.5, nc[1] + d[1] * 14.5]; L.rect(R(q[0]) - 1, R(q[1]) - 1, 2, 2, a > 150 && a < 290 ? GOLD[5] : GOLD[3]); }
    } else for (let i = 0; i < 12; i++) {
      const a = i * 30 + p.halo * 6, d = dir(a), nn = [-d[1], d[0]], b = [nc[0] + d[0] * 12, nc[1] + d[1] * 12], t = [nc[0] + d[0] * (i & 1 ? 17 : 19.5), nc[1] + d[1] * (i & 1 ? 17 : 19.5)];
      L.poly([add(b, nn, 1.8), t, add(b, nn, -1.8)], BONE[4]); L.line(R(b[0] + nn[0] * 1.6), R(b[1] + nn[1] * 1.6), R(t[0]), R(t[1]), nn[0] * 0.48 - nn[1] * 0.62 > 0 ? BONE[5] : BONE[2]);
      L.rect(R(b[0] - d[0] * 1.5) - 1, R(b[1] - d[1] * 1.5) - 1, 2, 2, GUT[1]);
    }
  });

  // ---- a head on its neck: the windpipe (ringed), the ruff, the face
  function neck(L, i) {
    const a = P(roots[i]), b = P(heads[i]), l = hypot(b[0] - a[0], b[1] - a[1]); if (l < 3.5) return;
    const m = mix(a, b, 0.5), bow = add(m, [-(b[1] - a[1]) / l, (b[0] - a[0]) / l], min(4, l * 0.12) * (i === 2 ? 1 : -1));
    tube(L, [a, bow, b], [5, 4, 3.4], FLESH, 3, { flat: true });
    for (let s = 3; s < l - 2; s += 3) { const q = mix(mix(a, bow, s / l), mix(bow, b, s / l), s / l), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; L.line(R(q[0] - nx * 1.4), R(q[1] - ny * 1.4), R(q[0] + nx * 1.4), R(q[1] + ny * 1.4), FLESH[1]); }
  }
  function face(L, H, q, flip, size, far, loose) {
    const x = R(q[0]), y = R(q[1]), g = H.img, gx = x - (flip ? g.w - 1 - H.piv[0] : H.piv[0]), gy = y - H.piv[1];
    if (!loose) { const rf = ruffG(size, far ? 1 : 0); L.blit(rf, x - (rf.w >> 1) + (flip ? -3 : 3), y); }
    L.blit(g, gx, gy, { flip });
    return [flip ? gx + g.w - 1 - H.mouth[0] : gx + H.mouth[0], gy + H.mouth[1]];
  }
  // the face turned to the rear, in the shade of the others
  if (!heap) st.part((L) => face(L, head('sm', 'level', sec ? 2 : name === 'hurt' ? 3 : 0, sec ? 'rawFar' : 'far', 0), CP(-9, -4), true, 'sm', true), { sep: PORC_F[0] });
  // the top head's neck goes up behind the shoulders
  if (!gone(0)) st.part((L) => neck(L, 0), { sep: FLESH[0] });

  // ---- the robe: the red cassock, the white surplice over it (its hems are cloth the game hangs; these lag)
  const top = [[-14, 3], [-9, 0], [-3, -2], [3, -1], [8, 1], [12, 5]].map(([s, t]) => CP(s, t));
  const hemOf = (xs, dy, lag, wob) => xs.map((x, i) => P([p.root[0] + x * wide + p.sway * lag * (0.6 + 0.08 * i), hemY(dy + wob[i])]));
  const cHem = hemOf([-19, -12, -4, 4, 11, 17], 21, 1.3, [0, 1, 0, 1, 0, -1]), sHem = hemOf([-17, -11, -4, 3, 10, 15], 12, 1, [1, 0, 1, 0, 1, 0]);
  st.part((L) => drape(L, top, cHem, CASS, { folds: 5, depth: 0.36, base: 0.4, lean: 0.2, rag: heap ? 2 : 6, seed: 8, turn: 0.2, fall: 0.12 }), { sep: CASS[0] });
  st.part((L) => {
    const m = drape(L, top, sHem, ROBE, { folds: 4, depth: 0.4, base: 0.74, lean: 0.16, rag: heap ? 2 : 4, seed: 3, turn: 0.24, fall: 0.12 });
    // the stole down its breast: red, a gilt cross, a gilt fringe (the second form's is a bib of blood, run down it)
    const a = CP(3, 0), b = CP(8, 2), c2 = mix(sHem[4], sHem[3], 0.25), d2 = mix(sHem[3], sHem[4], 0.05), up = (q) => [q[0], q[1] - 4], t = new Img(L.w, L.h);
    t.poly([a, b, up(c2), up(d2)], (x, y) => { const v = (y - a[1]) / max(1, c2[1] - 4 - a[1]), u = (x - mix(a, d2, v)[0]) / 5; return v > 0.88 ? (u > 0.5 ? GOLD[2] : GOLD[4]) : u < 0.25 ? CASS[4] : u > 0.75 ? CASS[1] : CASS[3]; });
    const xc = mix(mix(a, b, 0.5), mix(d2, c2, 0.5), 0.52); t.rect(R(xc[0]) - 1, R(xc[1]) - 5, 2, 6, GOLD[4]); t.rect(R(xc[0]) - 2, R(xc[1]) - 3, 4, 2, GOLD[3]);
    if (sec) { t.poly([CP(1, 1), CP(11, 4), CP(12, 12), CP(8, 20), CP(5, 13), CP(2, 16)], GUT[1]); t.poly([CP(4, 2), CP(10, 5), CP(9, 12), CP(6, 9)], GUT[0]); }
    for (let i = 0; i < t.d.length; i++) if (t.d[i] >>> 24 && m.d[i] >>> 24 && L.d[i] >>> 24) L.d[i] = t.d[i];
  }, { sep: ROBE[0] });

  // ---- the organ-case yoked on its back: a gilt chest, a moulded rail, an arcade of three dark niches
  st.part((L) => {
    const m = sculpt(L, [[-18, 5], [-18, -2], [-16, -2], [-16, -7], [-13, -9], [-1, -9], [2, -7], [2, -2], [4, -2], [4, 5]].map(([s, t]) => CP(s, t)), GOLD, { bevel: 1.8, base: 0.52, contrast: 0.6, spec: true });
    const t = new Img(L.w, L.h);
    for (const s of [-12.5, -7, -1.5]) t.poly([CP(s - 2, 4), CP(s - 2, -1), CP(s, -4), CP(s + 2, -1), CP(s + 2, 4)], (x, y) => (x + y) % 5 === 0 ? GOLD[1] : GOLD[0]);
    t.poly([CP(-17, -1), CP(3, -1), CP(3, -2.4), CP(-17, -2.4)], GOLD[5]);
    for (let i = 0; i < t.d.length; i++) if (t.d[i] >>> 24 && m.d[i] >>> 24) L.d[i] = t.d[i] === GOLD[1] ? GOLD[0] : t.d[i];
    rivets(L, [CP(-17, 3), CP(-9.8, 2.5), CP(-4.3, 2.5), CP(2, 3)], GOLD, m);
  }, { sep: GOLD[0] });

  // ---- the heads, top first; a head that has let go lies where it fell
  const mouths = [];
  const H0 = head('sm', p.tilt[0], min(6, p.jaw[0]), sec ? 'bare' : 'whole', p.glow[0]), H2 = head('sm', p.tilt[2], min(6, p.jaw[2]), sec ? 'raw' : 'whole', p.glow[2]);
  st.part((L) => { mouths[0] = face(L, H0, P(heads[0]), p.flip0, 'sm', false, gone(0)); }, { sep: PORC[0] });
  st.part((L) => { mouths[1] = face(L, H1, h1, false, 'lg', false, gone(1)); }, { sep: PORC[0] });

  // ---- the near sleeve and the hymnal, held under the low head
  let bookW = p.bdrop || C(p.book[0], p.book[1]); const shW = C(5, 5), BK = BOOKS[p.bk], held = !p.bdrop && !heap;
  if (held) { const dv = sub(bookW, shW), dl = hypot(dv[0], dv[1]); if (dl > 21) bookW = add(shW, dv, 21 / dl); }
  if (held) {
    const el = ikp(shW, bookW, 11, 11, 1).mid;
    st.part((L) => { st.limb(L, shW, el, 3.4, 3.8, ROBE, { belly: 0.1, bevel: 2, base: 0.66, contrast: 0.5 }); const cf = mix(el, bookW, 0.8); st.limb(L, el, cf, 3.6, 5.4, ROBE, { belly: 0, bevel: 2, base: 0.7, contrast: 0.5, cap: 0 }); const q = P(cf), d = sub(P(bookW), P(el)), l = hypot(d[0], d[1]) || 1; L.line(R(q[0] + d[1] / l * 4.6), R(q[1] - d[0] / l * 4.6), R(q[0] - d[1] / l * 4.6), R(q[1] + d[0] / l * 4.6), CASS[3]); }, { sep: ROBE[0] });
  }
  st.part((L) => { const q = P(bookW); L.blit(bookG(p.bk), R(q[0]) - BK.piv[0], R(q[1]) - BK.piv[1]); if (held) { const g = grid(HAND, HANDP); L.blit(g, R(q[0]) - 5, R(q[1]) - 3); if (p.bk !== 'shut') L.blit(g, R(q[0]) + 3, R(q[1]) - 4, { flip: true }); } }, { sep: EBON[0] });
  if (!gone(2)) st.part((L) => neck(L, 2), { sep: FLESH[0] });
  st.part((L) => { mouths[2] = face(L, H2, P(heads[2]), false, 'sm', false, gone(2)); }, { sep: PORC[0] });
  const W = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy], mw = mouths.map(W);
  // the light behind its eyes when a head means to sing
  st.part((L) => { [[H0, heads[0], p.flip0, 4, 5], [H1, heads[1], false, 5, 6], [H2, heads[2], false, 4, 5]].forEach(([H, q, flip, ex, ey], i) => {
    if (!p.glow[i] || gone(i)) return; const o = P(q), M = HEADS[i === 1 ? 'lg' : 'sm'], sh = H.piv[0] - M.piv[0] ? M.up[ey] : 0, gx = R(o[0]) - (flip ? H.img.w - 1 - H.piv[0] : H.piv[0]), x = ex + sh;
    L.rect(flip ? gx + H.img.w - 2 - x : gx + x, R(o[1]) - H.piv[1] + ey, 2, 1, sec ? D.gaze[4] : HOLY[3]);
  }); });

  // ---- the visor of pipes, shut over all (the rest)
  if (p.cage) pipes();

  // ---- what its voice looks like at the mouth: rings of sound, the air it draws in, the breath it lets go
  const arcs = (L, q, deg, n, r0, cols) => { for (let i = 0; i < n; i++) { const r = r0 + i * 4; let pv = null; for (let a = -36; a <= 36; a += 6) { const t = add(q, dir(deg + a), r); if (pv) L.line(R(pv[0]), R(pv[1]), R(t[0]), R(t[1]), cols[min(i, cols.length - 1)]); pv = t; } } };
  st.part((L) => {
    p.sing.forEach((n, i) => { if (n && mouths[i]) arcs(L, mouths[i], 90 + (i === 0 ? 24 : i === 2 ? -16 : 0) + pit, n, 5, [HOLY[4], HOLY[3], HOLY[2]]); });
    if (p.inhale) for (let i = 0; i < 5; i++) { const d = 30 - ((p.inhale * 6 + i * 7) % 26), q = add(mouths[2], [d + 3, (i - 2) * d * 0.22 - 2]); L.rect(R(q[0]), R(q[1]), 2 + (d > 14 ? 3 : 1), 1, d > 14 ? KEEN[3] : KEEN[4]); L.rect(R(q[0]), R(q[1]) + 1, 2, 1, KEEN[2]); }
    if (p.blast) arcs(L, add(mouths[2], [2, 0]), 90, 4 - p.blast, 4 + p.blast * 5, [KEEN[5], KEEN[4], KEEN[3]]);
    if (f.gasp && j === 9) for (let i = 0; i < 3; i++) if (mouths[i]) { const q = add(mouths[i], [5, 0]); L.rect(R(q[0]), R(q[1]) - 1, 3, 1, KEEN[4]); L.rect(R(q[0]) + 4, R(q[1]), 2, 1, KEEN[3]); }
  });

  // ---- the blow (the bite alone strikes; the songs only say where they leave from)
  let tip = mw[1];
  if (name === 'descant') tip = add(mw[0], [3, -1]);
  else if (name === 'hymn' || name === 'chord') tip = add(mw[1], [4, 0]);
  else if (name === 'note') tip = [mw[2][0] + 4, min(-6, mw[2][1])];
  else if (name === 'bite') {
    if (j === 6) { const pv = solve(pose({ ...f, j: 5 })); st.under((L) => { for (const i of [0, 1, 2]) { const a = add(pv.heads[i], [-f.adv + 6, -6]), b = add(heads[i], [8, -5]); smear(L, [a, mix(a, b, 0.3), mix(a, b, 0.6), b].map(P), i === 1 ? 13 : 9, SMEAR, { side: i === 2 ? 1 : -1 }); } }); }
    if (j === 7) st.part((L) => { for (const q of mouths) { L.rect(R(q[0]) + 2, R(q[1]) - 3, 2, 1, BONE[5]); L.rect(R(q[0]) + 3, R(q[1]) + 1, 3, 1, BONE[5]); L.rect(R(q[0]) + 5, R(q[1]) - 1, 2, 1, HOLY[4]); } });
    for (const i of [0, 2, 1]) st.hit(mix(roots[i], heads[i], 0.35), add(heads[i], [9, -4]), i === 1 ? 8 : 7);
    tip = add(heads[1], [12, -5]);
  }
  st.aim(tip);

  // ---- the body's box: shoulders to hem (the cantor's head with them)
  const y0 = min(S[1] - 11, -8), yb = hemY(20), body = [R(p.root[0] - 15), R(y0), 31, max(6, R(yb - y0))];
  const KEEP = new Set([BONE[5], HOLY[2], HOLY[3], HOLY[4], KEEN[3], KEEN[4], KEEN[5], GOLD[5], TIN[6], D.gaze[3], D.gaze[4], D.gaze[2]]);
  const hemW = (i, up = 2) => W(cHem[i]).map((v, n) => (n ? v - up : v));
  return st.done({ body, keep: (c) => KEEP.has(c), anch: { tailB: add(hemW(0), [3, 0]), tailF: add(hemW(5), [-3, 0]), tailM: add(W(sHem[2]), [0, -2]), rib1: add(bookW, [-1, 0]), rib2: add(bookW, [1, 0]), m0: mw[0], m1: mw[1], m2: mw[2], ward: C(8, 2) } });
}

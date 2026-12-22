// The Ink Widow (Black Procession 11, the Stacks). A widow in both senses: a woman in full mourning from the waist
// up (a fan of quills pinned in her hair with the crape hung from it, a porcelain face the ink has run down,
// leg-of-mutton sleeves, a wasp waist), and from the waist down the spider: a great glossy bustle of an abdomen
// with the red hourglass on it, and eight legs that are penholders, black-lacquered thighs jointed in brass to
// long pale shafts that end in steel nibs. She writes where she walks. A pen in one hand, her husband's portrait in
// the other.
// Faces right, soles (nibs) on y = 0. One-off figure on the redo stage; the crape's tail and the thread of ink she
// spins are runtime cloth (src/foes/procession_arts/p11.js): this painter gives their hoists (anch).
import { stage, joint, sculpt, engrave, drape, smear, arc, add, dir, mix, dim, grid, R, PAL } from './_stage.mjs';
import { ribbon, band } from '../../../rig.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first one leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_BEASTS: Z, FOES_DEAD: D, FOES_GARRISON: G, ENV } = PAL;
const GOWN = G.black, VEIL = G.witch, SKIN = D.porcelain, INKV = Z.violet, QUILL = Z.quill, STEEL = G.steel, GOLD = ENV.gold, LINEN = G.linen, RED = ENV.carpet, WINE = G.wine;
const SATIN = GOWN.map((_, i) => GOWN[Math.min(i, 5)]);
const GOWN_F = dim(GOWN, 1), QUILL_F = dim(QUILL, 1), STEEL_F = dim(STEEL, 1), GOLD_F = dim(GOLD, 1);
// what a blow leaves in the air: ink off the pen, steel off a nib (hard-edged crescents)
const SMEAR = [INKV[2], INKV[3], INKV[4], INKV[5]], FLASH = [STEEL[2], STEEL[3], STEEL[4], STEEL[5]];
const { sin, cos, PI, min, max, hypot, sqrt } = Math, lerp = (a, b, t) => a + (b - a) * t;

// her two new moves: the flourish (a foreleg levelled like a foil and driven through) and the cross (her ward)
export const plan = {
  classes: { flourish: 'snap' }, distances: { flourish: 20 },
  clips(make) { make('cross', 9, [3, 3, 4, 6, 6, 6, 4, 3, 3], (j) => ({ guard: [0.3, 0.75, 1, 1, 1, 1, 0.7, 0.35, 0][j] })); },
};

// ---------------------------------------------------------------- hand-pixelled parts
const HP = { k: VEIL[1], h: GOWN[1], H: GOWN[3], p: SKIN[4], P: SKIN[5], q: SKIN[3], r: SKIN[2], e: GOWN[0], b: GOWN[1], t: INKV[3], T: INKV[4], l: WINE[2] };
const HEADS = {
  // level: hair drawn back hard off a high brow, one heavy lid, the ink run from the eye to the jaw, a small dark mouth
  lv: { pivot: [5, 12], bun: [-4, -9], px: `
    ....hHHhh....
    ...hHHhhhhh..
    ..hHhhqpppp..
    ..hhhqpppppp.
    .khhqppbbbpp.
    .khhqppeeppp.
    .khhqqptpppP.
    .khhrqpTqppPP
    .kkhrqptqpp..
    ..khrqqtllp..
    ..kkhrqqqpp..
    ...kkhrrqq...
    ....kk.rq....` },
  // thrown back: the chin up, the brow gone away behind it
  bk: { pivot: [6, 11], bun: [-7, -6], px: `
    ..hHHhhh.....
    .hHHhhqppp...
    hHhhqqppppp..
    hhhhqppbbbpP.
    khhqqppeeppPP
    khhqqpptpppP.
    khhrqppTqpp..
    .khhrqptqlll.
    .kkhrqqtqlk..
    ..kkhrqqqppp.
    ...kkhrrqqq..
    ....kk.rrq...` },
  // pitched forward: she looks along the blow from under her brow
  fw: { pivot: [4, 11], bun: [-3, -10], px: `
    .....hHHHhh..
    ...hHHHhhhhh.
    ..hHHhhhhqppp
    .hhhhhqqppppp
    .khhhqqppbbbp
    .khhhqppbeepp
    .khhrqpppteppP
    .kkhrqqppTpppP
    ..khhrqqpTqpP
    ..kkhrrqqtllp
    ...kkhrrqqpp.
    .....kk.rqq..` },
  // going down: the head rolls over on the neck, brow foremost
  pt: { pivot: [4, 10], bun: [2, -10], px: `
    ....hhHHhhh...
    ..hhhHHHhhhhh.
    .khhhhHhhhhhhh
    .khhhhhqqpphhh
    kkhhqqpppbbppp
    .khrqqpppeebpp
    .kkrqqppptpppp
    ..khrqqptppPP.
    ..kkrqqTpppPP.
    ...krrqTqppP..
    ....krrqllp...
    ......rqqp....` },
  // fallen: her cheek on the boards, the crown gone on ahead of the chin, the lid shut and the ink run out of it
  ly: { pivot: [2, 9], bun: [4, -9], px: `
    .....hhHHHhh...
    ...hhhHHHhhhhh.
    ..khhhhhhhhhhhh
    .kkhrrqqqhhhhhh
    .krrqqpppppqhhh
    .rqqppppppbppqh
    qqqlppppqpbeppq
    .qqlpppPPpeeppp
    ..qqpppPptTppp.
    ...qqpppttTp...` },
};
// her husband: an oval gilt frame, a pale long face in it, a dark coat
const PORT = { pivot: [5, 6], px: `
    ...gGGg...
    ..GYkkGg..
    .GkhhhkGg.
    .YkhpphkG.
    gYkpepqkGg
    GYkppqqkGg
    GGkqpqrkGg
    gGkkqrkkGg
    .GkVvvvkG.
    .gGVvvvGg.
    ..gGGGGg..
    ...gYGg...` };
const PP = { g: GOLD[2], G: GOLD[4], Y: GOLD[5], k: GOWN[0], h: GOWN[1], e: GOWN[0], p: SKIN[4], q: SKIN[3], r: SKIN[2], v: GOWN[2], V: GOWN[4] };
const cache = new Map();
const made = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };

// ---------------------------------------------------------------- the missile: a gob of ink (it flies to the right)
const GOBS = [`
  ...........
  ......bcb..
  .a..abcdcb.
  aabbbccddc.
  .aabbccdcc.
  ...a.bccb..
  ...........`, `
  ...........
  .a....bcb..
  aab.abcdcb.
  .abbbccddc.
  aabbbccdcc.
  .....bccb..
  ...........`, `
  ...........
  ......bcb..
  aab.abcdcb.
  aabbbccddc.
  ..abbccdcc.
  .a...bccb..
  ...........`];
const GP = { a: INKV[2], b: INKV[3], c: INKV[4], d: INKV[6] };
export function props(atlas) { GOBS.forEach((px, i) => atlas.add('shot' + i, grid(px, GP), { ox: 7, oy: 3 })); }

const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);
// a drop of ink hung from q (frame px), n = 1..3: a thread of it, then the round weight, lit on its left. From a nib that
// stands up (over) it has run off the point and hangs clear in front
const DROPS = [null, `
  .a.
  cbb
  .b.`, `
  .b..
  .bb.
  cdba
  cbba
  .ba.`, `
  ..b..
  ..bb.
  .cbb.
  cdbbb
  cbbba
  bbbba
  .baa.`];
const DP = { a: INKV[2], b: INKV[3], c: INKV[5], d: INKV[6] };
function drop(L, q, n, over) { const g = made('drop' + n, DROPS[n], DP), x = R(q[0]), y = R(q[1]); if (over) L.rect(x, y, 3, 1, INKV[3]); L.blit(g, x - (g.w >> 1) + (over ? 3 : 0), y + (over ? 1 : 0)); }
// a quill's feather: its root at q (frame px), rising along rig angle a and bending by cv degrees to its tip, n long,
// w half-wide: an ink ground a pixel wider than itself, a web to either side of a dark shaft (the one toward the light
// a step up), a notch where the barbs have parted, the tip stained
const PLUME = { hi: QUILL[4], sh: QUILL[3], shaft: QUILL[1], ground: QUILL[0], tip: [INKV[4], INKV[3]] };
function plume(L, q, a, n, w, o = {}) {
  const N = 12, c = [], up = [], lo = [], T = { ...PLUME, ...o }, cv = o.cv || 0; let p = q;
  for (let i = 0; i <= N; i++) {
    const u = i / N, d = dir(a + cv * u * u); if (i) p = add(p, d, n / N);
    let m = [-d[1], d[0]]; if (m[0] + m[1] > 0) m = [-m[0], -m[1]];
    const W = u < 0.2 ? 0.45 : w * (u < 0.62 ? lerp(0.5, 1, (u - 0.2) / 0.42) : lerp(1, 0.1, ((u - 0.62) / 0.38) ** 1.4));
    c.push(p); up.push([m, W]); lo.push([[-m[0], -m[1]], W * 0.86]);
  }
  const edge = (E, k = 0, i0 = 0, i1 = N) => c.slice(i0, i1 + 1).map((z, i) => add(z, E[i + i0][0], E[i + i0][1] + k));
  if (T.ground) L.poly([...edge(up, 1.1, 1), ...edge(lo, 1.1, 1).reverse()], T.ground);
  const web = (E, tone, i0 = 0) => L.poly([...c.slice(i0), ...edge(E, 0.2, i0).reverse()], tone);
  web(lo, T.sh); web(up, T.hi);
  if (T.tip) { web(lo, T.tip[1], 9); web(up, T.tip[0], 9); }
  if (n > 12) { const z = edge(lo, 0.4)[7], y = c[6]; L.line(z[0], z[1], mix(z, y, 0.6)[0], mix(z, y, 0.6)[1], T.ground || QUILL[0]); }
  for (let i = 0; i < N - 1; i++) L.line(c[i][0], c[i][1], c[i + 1][0], c[i + 1][1], i < 3 ? T.hi : T.shaft);
}
// the pen in her hand: held at hq (frame px), its nib along rig angle nd: a cut quill, a brass collar, a split steel nib,
// and the feather standing the other way and swept back
const NIB = 13, VANE = 19;
function pen(L, hq, nd, p) {
  const J = joint(hq, nd, 3);
  plume(L, J.at(-1, 0), nd + 180, p.vane ?? VANE, 2.8, { cv: p.pcv ?? -26, tip: null, hi: QUILL[5], sh: QUILL[3] });
  tube(L, [J.at(-3, 0), J.at(NIB - 7, 0)], 2, QUILL, 4, { flat: true });
  sculpt(L, J.pts([[NIB - 8, -1.7], [NIB - 6, -1.7], [NIB - 6, 1.7], [NIB - 8, 1.7]]), GOLD, { bevel: 1, base: 0.62, contrast: 0.4 });
  sculpt(L, J.pts([[NIB - 6, -1.2], [NIB - 4, -2.2], [NIB - 2, -1.4], [NIB + 1, 0], [NIB - 2, 1.4], [NIB - 4, 2.2], [NIB - 6, 1.2]]), STEEL, { bevel: 1, base: 0.78, contrast: 0.5 });
  const a = J.at(NIB - 4, 0), b = J.at(NIB, 0); L.line(a[0], a[1], b[0], b[1], INKV[2]);
  if (p.bead) drop(L, J.at(NIB, 0), p.bead, nd > 120);
}
// two bones from a to b: the joint between them, on the side s of the way from a to b
function ik2(a, b, l1, l2, s) {
  const dx = b[0] - a[0], dy = b[1] - a[1], d0 = hypot(dx, dy) || 1e-3, d = min(l1 + l2 - 0.05, max(Math.abs(l1 - l2) + 0.05, d0)), ux = dx / d0, uy = dy / d0;
  const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = sqrt(max(0, l1 * l1 - x * x));
  return [a[0] + ux * x - uy * h * s, a[1] + uy * x + ux * h * s];
}

// ---------------------------------------------------------------- the legs
// id, where it leaves her (from the hub), where its nib stands, which side its knee goes, thigh, far side
const LEGS = [
  ['fB2', [-3, -1], -30, 1, 21, 1, 36], ['fB1', [-1, 0], -10, 1, 13, 1, 27], ['fF2', [3, 0], 10, -1, 13, 1, 27], ['fF1', [5, -1], 27, -1, 21, 1, 36],
  ['nB2', [-4, 0], -38, 1, 22, 0, 38], ['nB1', [-2, 1], -18, 1, 14, 0, 28], ['nF2', [2, 1], 17, -1, 14, 0, 28], ['nF1', [4, 0], 34, -1, 22, 0, 38],
];
const PHASE = { nF1: 0, nF2: 4, nB1: 2, nB2: 6, fF1: 4, fF2: 0, fB1: 6, fB2: 2 };
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 5, 8, 4];

// ---------------------------------------------------------------- the pose of a key
// A leg's spec is [nib x, nib y] (the knee found by two bones) or, for a foreleg off the floor, { th, sh, ro }: the rig
// angles of thigh and shaft and how far the thigh's root has slid under her skirts, so a raised leg swings about a high
// knee and never folds through itself.
const REST = () => ({ dx: 0, dy: 0, ln: 0, ab: 0, ax: 0, hd: [0, 0], g: 'lv', hand: [22, -46], nd: 15, pcv: -18, far: [5, -32], vl: 0, glow: 0, bead: 0, lbead: 0, br: 0, legs: {}, splash: 0, fan: 0 });
const L_ = (th, sh, ro) => ({ th, sh, ro });
const CLIPS = {
  // ink: she rears; the pen dips, goes out before her and up, a drop gathering on the nib, and is whipped down at him
  ink: {
    hand: [[22, -46], [20, -44], [19, -55], [17, -67], [17, -68], [21, -61], [24, -43], [23, -40], [22, -40], [21, -41], [21, -42], [21, -46], [22, -46], [22, -46]],
    nd: [15, 72, 122, 150, 152, 118, 86, 82, 80, 78, 72, 13, 14, 15], pcv: [-18, -36, -10, 16, 18, 24, -10, -30, -34, -38, -40, -22, -18, -18],
    ln: [0, -3, -7, -11, -12, -2, 9, 11, 9, 6, 4, 2, 0, 0], dy: [0, 1, -4, -7, -7, -2, 2, 2, 1, 0, 0, 0, 0, 0], dx: [0, 0, -1, -2, -2, 0, 2, 2, 1, 0, 0, 0, 0, 0],
    nF1: [[34, 0], [34, 0], [35, -5], [37, -11], [37, -12], [39, -6], [37, 0], [36, 0], [36, 0], [36, 0], [35, 0], [34, 0], [34, 0], [34, 0]],
    bead: [0, 0, 1, 2, 3, 3, 0, 0, 0, 0, 0, 0, 0, 0], vl: [0, 1, 2, 3, 3, 0, -3, -4, -3, -2, -1, 0, 0, 0], ab: [0, 1, 5, 10, 11, 3, -3, -3, -2, -1, 0, 0, 0, 0],
    g: ['lv', 'lv', 'bk', 'bk', 'bk', 'lv', 'fw', 'fw', 'fw', 'lv', 'lv', 'lv', 'lv', 'lv'],
  },
  // blot: she rears, both forelegs thrown up from high knees with a drop hung on each nib, and stabs them at his
  // breast; the ink goes on to the floor without them
  blot: {
    nF1: [[34, 0], L_(143, 54), L_(137, 120), L_(133, 163), L_(132, 168), L_(170, 102), [32, -34], [33, -33], [32, -33], [34, -22], [35, -6], [34, 0], [34, 0], [34, 0]],
    fF1: [[27, 0], L_(144, 38), L_(131, 100), L_(122, 147), L_(121, 152), L_(164, 90), [27, -31], [28, -30], [27, -30], [29, -20], [28, -5], [27, 0], [27, 0], [27, 0]],
    ln: [0, -2, -5, -9, -10, -3, 9, 11, 9, 6, 3, 1, 0, 0], dy: [0, 0, -3, -5, -5, -2, 3, 4, 3, 2, 1, 0, 0, 0], dx: [0, 0, -1, -2, -2, 0, 2, 2, 2, 1, 0, 0, 0, 0],
    lbead: [0, 0, 1, 2, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0], splash: [0, 0, 0, 0, 0, 0, 3, 2, 1, 0, 0, 0, 0, 0],
    hand: [[22, -46], [18, -43], [8, -40], [-2, -40], [-3, -41], [4, -41], [17, -40], [20, -38], [20, -38], [20, -39], [20, -41], [21, -46], [22, -46], [22, -46]],
    nd: [15, 66, 54, 32, 30, 50, 76, 80, 80, 76, 70, 13, 14, 15], pcv: [-18, -30, -10, -6, -4, -10, -30, -36, -40, -40, -40, -22, -18, -18],
    ab: [0, 1, 2, 3, 3, 1, -3, -3, -2, -1, 0, 0, 0, 0], vl: [0, 1, 2, 3, 3, 0, -3, -3, -2, -1, 0, 0, 0, 0],
    g: ['lv', 'lv', 'bk', 'bk', 'bk', 'lv', 'fw', 'fw', 'fw', 'lv', 'lv', 'lv', 'lv', 'lv'],
  },
  // portrait: she sinks on her legs with the abdomen reared behind her and holds the picture out at arm's length, its
  // sitter's eyes alight; then she comes up and thrusts it at the room
  portrait: {
    far: [[5, -32], [9, -39], [13, -46], [16, -50], [16, -51], [20, -51], [28, -49], [29, -48], [27, -47], [22, -45], [16, -42], [11, -38], [7, -34], [5, -32]],
    hand: [[22, -46], [18, -42], [8, -36], [-2, -33], [-2, -33], [0, -36], [2, -40], [2, -40], [4, -40], [12, -41], [16, -44], [19, -46], [22, -46], [22, -46]],
    nd: [15, 66, 54, 32, 30, 34, 42, 44, 48, 62, 52, 12, 14, 15], pcv: [-18, -30, -10, -6, -4, -6, -10, -10, -14, -24, -34, -22, -18, -18],
    ln: [0, -1, -3, -5, -6, 4, 16, 17, 14, 9, 5, 2, 0, 0], dy: [0, 1, 3, 4, 4, 2, -2, -2, -1, 0, 0, 0, 0, 0], dx: [0, 0, -1, -2, -2, 0, 4, 4, 3, 2, 1, 0, 0, 0],
    glow: [0, 0, 1, 2, 3, 3, 4, 5, 4, 2, 1, 0, 0, 0], ab: [0, -2, -6, -9, -10, -5, 3, 3, 2, 1, 0, 0, 0, 0], ax: [0, 0, 1, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0], vl: [0, 0, 1, 1, 1, -1, -4, -4, -3, -2, -1, 0, 0, 0],
    g: ['lv', 'lv', 'lv', 'lv', 'lv', 'lv', 'fw', 'fw', 'fw', 'lv', 'lv', 'lv', 'lv', 'lv'],
  },
  // the flourish: a foreleg is drawn up and back till its shaft lies level, the nib at him like a foil; she goes
  // through on it at the full length of the leg, driving over the nibs that stand
  flourish: {
    nF1: [[34, 0], [32, -8], [28, -24], [25, -37], [24, -38], [40, -37], [56, -36], [58, -36], [56, -36], [47, -25], [39, -10], [35, -2], [34, 0], [34, 0]],
    ln: [0, -3, -7, -10, -11, 2, 12, 13, 11, 7, 4, 2, 0, 0], dx: [0, -1, -3, -5, -5, 0, 4, 5, 4, 2, 1, 0, 0, 0], dy: [0, 0, 1, 2, 2, 1, 1, 1, 1, 0, 0, 0, 0, 0],
    // the pen hand goes back behind her crest, a fencer's, the feather trailing, and opens out behind her on the lunge
    hand: [[22, -46], [12, -39], [-4, -40], [-17, -50], [-18, -51], [-15, -48], [-9, -44], [-9, -43], [-8, -43], [-3, -41], [10, -39], [20, -45], [22, -46], [22, -46]],
    nd: [15, 55, 62, 62, 60, 66, 76, 78, 76, 70, 62, 11, 14, 15], pcv: [-18, -28, -30, -30, -30, -26, -20, -18, -20, -26, -30, -22, -18, -18],
    vl: [0, 1, 2, 3, 3, -3, -6, -5, -3, -1, 0, 0, 0, 0], ab: [0, 0, 1, 2, 2, -1, -3, -3, -2, -1, 0, 0, 0, 0], lbead: [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    g: ['lv', 'lv', 'lv', 'lv', 'lv', 'fw', 'fw', 'fw', 'fw', 'lv', 'lv', 'lv', 'lv', 'lv'],
  },
};
// the thrust carries her 5 px a key over keys 5 to 8: a nib that stands goes back as far (it holds its place in the
// world), the front legs step through under her as she goes, the back ones are gathered up after: { id: the key it is
// off the floor }
const DRIVE = [0, 0, 0, 0, 0, 5, 10, 15, 20, 20, 20, 20, 20, 20], PICK = { fF1: 5, nF2: 6, fF2: 7, nB1: 9, fB2: 9, nB2: 10, fB1: 10 };
// the ward: the near shaft up and forward from her skirts, the far one up and back across it: an X before her breast
const WARD = {
  near: [L_(146, 58, [-1, 1]), L_(146, 112, [-4, 3]), L_(146, 141, [-6, 4]), L_(146, 144, [-6, 4]), L_(146, 141, [-6, 5]), L_(146, 144, [-6, 4]), L_(168, 114, [-3, 2]), L_(186, 80), L_(150, 38)],
  far: [L_(143, 50, [1, 0]), L_(126, 132, [5, 0]), L_(118, 207, [7, 0]), L_(118, 210, [7, 0]), L_(118, 207, [7, 1]), L_(118, 210, [7, 0]), L_(130, 146, [4, 0]), L_(142, 54, [1, 0]), [27, 0]],
};
function pose(f) {
  const p = REST(), { name, j } = f, c = CLIPS[name];
  if (name === 'idle') {
    p.br = [0, 0, 1, 1, 1, 0, 0, 0][j]; p.hd = [[0, 0], [0, 0], [0, -1], [0, -1], [0, -1], [1, 0], [1, 0], [0, 0]][j]; p.ab = [0, 0, 0, 1, 1, 1, 0, 0][j];
    p.far = [5, -32 - p.br]; p.hand = [22, -46 - p.br]; p.nd = [15, 15, 15, 17, 18, 18, 16, 15][j]; p.fan = [0, 0, 0, 1, 1, 0, 0, 0][j]; p.vl = [0, 0, 1, 2, 2, 1, 0, -1][j];
    p.legs.nF1 = [[34, 0], [34, 0], [34, 0], [34, 0], [34, -3], [35, -4], [35, 0], [34, 0]][j];     // a foreleg taps the floor: she is counting
  } else if (f.walk) {
    for (const [id, , base] of LEGS) { const ph = (PHASE[id] + j) % 8; p.legs[id] = [base + STEP[ph] * f.stride, -LIFT[ph]]; }
    p.ln = [5, 4, 5, 6, 5, 4, 5, 6][j]; p.dy = [0, 1, 0, -1, 0, 1, 0, -1][j]; p.ab = [1, 0, -1, 0, 1, 0, -1, 0][j]; p.vl = [-2, -3, -2, -1, -2, -3, -2, -1][j]; p.hand = [24, -45 + [0, 0, 1, 0, -1, 0, 1, 0][j]]; p.nd = [13, 13, 15, 15, 13, 13, 15, 15][j]; p.far = [6, -32 + p.dy];
    p.hd = [[0, 0], [0, 0], [0, 1], [0, 0], [0, 0], [0, 0], [0, 1], [0, 0]][j];
  } else if (name === 'hurt') {
    p.dx = [-1, -3, -3, -1, 0][j]; p.dy = [-1, -3, -2, -1, 0][j]; p.ln = [-8, -16, -13, -6, -2][j]; p.hand = [[18, -53], [16, -60], [16, -58], [20, -51], [22, -47]][j]; p.nd = [14, 6, 10, 14, 15][j]; p.pcv = -18; p.g = ['bk', 'bk', 'bk', 'lv', 'lv'][j];
    p.far = [[9, -39], [12, -44], [11, -41], [7, -34], [5, -32]][j]; p.vl = [3, 5, 4, 2, 0][j]; p.ab = [-2, -4, -3, -1, 0][j];
    p.legs.nF1 = [[35, -6], [36, -14], [36, -9], [35, -3], [34, 0]][j]; p.legs.fF1 = [[28, -3], [29, -9], [29, -5], [28, 0], [27, 0]][j]; p.fan = [1, 2, 1, 0, 0][j];
  } else if (name === 'dodge') {
    // she springs back off all eight
    p.dy = [0, 4, -2, -8, -9, -3, 3, 0][j]; p.ln = [0, 6, 10, 8, 4, 6, 4, 0][j]; p.vl = [0, 2, 5, 6, 4, 1, 0, 0][j]; p.ab = [0, -2, 2, 4, 3, 0, -2, 0][j]; p.g = ['lv', 'fw', 'fw', 'fw', 'lv', 'lv', 'lv', 'lv'][j];
    const up = [0, 0, 5, 12, 12, 4, 0, 0][j], tuck = [0, 0, 2, 5, 5, 2, 0, 0][j];
    for (const [id, , base] of LEGS) p.legs[id] = [base - Math.sign(base) * tuck, -up];
    p.hand = [22 + p.ln * 0.4, -46 + p.dy * 0.8]; p.nd = 15 - p.ln * 1.4; p.far = [5 + p.ln * 0.2, -32 + p.dy * 0.8];
  } else if (name === 'death') {
    // struck, she rears and the pen leaves her hand; the eight legs go out from under her and she comes down on her
    // belly among them; they twitch once, and she folds forward over the picture with her cheek on the boards
    p.dx = [-2, -4, -3, -2, -1, 0, 0, 0, 0, 0][j]; p.dy = [-3, -5, -1, 3, 7, 10, 11, 11, 11, 11][j]; p.sq = [0, 0, 0, 2, 5, 8, 10, 12, 12, 12][j]; p.ln = [-10, -16, -10, 0, 13, 32, 56, 73, 79, 80][j];
    p.vl = [3, 5, 3, 0, -2, -3, -2, 0, 0, 0][j]; p.g = ['bk', 'bk', 'bk', 'lv', 'fw', 'fw', 'pt', 'ly', 'ly', 'ly'][j]; p.ab = [-3, -5, 0, 4, 9, 14, 18, 20, 20, 20][j]; p.fan = [1, 2, 2, 2, 3, 3, 4, 4, 4, 4][j];
    const out = [0, 0, 6, 12, 18, 22, 24, 20, 24, 24][j];
    for (const [id, , base] of LEGS) { const lift = j < 2 && id.endsWith('F1') ? [-8, -16][j] : j === 7 && id[1] === 'F' ? -3 : 0; p.legs[id] = [base + Math.sign(base) * out * (Math.abs(base) > 20 ? 1 : 0.9), lift]; }
    p.hand = j < 2 ? [[17, -54], [15, -62]][j] : null; p.nd = [28, 16][j] ?? 6; p.dead = j;
    // the pen falls end over end, strikes on its nib, and lies by her
    p.lost = [null, null, [25, -60, 128], [31, -47, 214], [34, -26, 330], [37, -13, 4], [41, -9, -40], [50, -3, -78], [52, -3, -84], [52, -3, -84]][j];
  } else if (name === 'cross') {
    // the ward goes up in a sweep before her, holds with a tremor in the shafts, and comes down through the level
    const g = f.guard, n = WARD.near[j]; p.guard = g; p.legs.nF1 = n; p.legs.fF1 = WARD.far[j];
    p.ln = [-2, -5, -8, -8, -7, -8, -5, -3, -1][j]; p.dy = [0, 1, 1, 1, 2, 1, 1, 1, 0][j]; p.hd = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 1], [0, 0], [0, 0], [0, 0], [0, 0]][j]; p.g = j > 0 && j < 7 ? 'fw' : 'lv';
    p.hand = [[18, -42], [7, -37], [-3, -35], [-3, -35], [-3, -34], [-3, -35], [7, -38], [17, -42], [22, -45]][j]; p.nd = [68, 50, 26, 26, 28, 26, 50, 66, 20][j]; p.pcv = [-30, -10, -4, -4, -4, -4, -10, -30, -20][j]; p.far = [5 - g, -32 - 6 * g]; p.vl = R(2 * g); p.ab = R(2 * g);
  } else if (c) {
    for (const kk of ['hand', 'nd', 'ln', 'dx', 'dy', 'bead', 'lbead', 'vl', 'ab', 'ax', 'pcv', 'far', 'glow', 'hd', 'splash', 'g']) if (c[kk]) p[kk] = c[kk][j];
    for (const id of ['nF1', 'fF1']) if (c[id]) p.legs[id] = c[id][j];
    if (name === 'flourish') {
      // before its step a nib stands where it stood; after it, where the end of the thrust will leave it at rest
      for (const [id, , base] of LEGS) if (PICK[id]) { const u = PICK[id], x0 = base - DRIVE[j], x1 = base + 20 - DRIVE[j]; p.legs[id] = j < u ? [x0, 0] : j === u ? [(x0 + x1) / 2, -6] : j === 6 && id === 'fF1' ? [x1 - 3, -4] : [x1, 0]; }
    }
  }
  return p;
}

// ---------------------------------------------------------------- one key
export function draw(k, f) {
  const st = stage(k, f), { P } = st, p = pose(f), { name, j } = f;
  const HUB = [p.dx, min(-5, -16 + p.dy)], WA = [HUB[0] + 1, HUB[1] - 19 + (p.sq || 0)], up = dir(180 - p.ln), fw = [-up[1], up[0]];
  const T = (s, t) => [WA[0] + up[0] * s + fw[0] * t, WA[1] + up[1] * s + fw[1] * t];
  const down = p.g === 'ly', H = HEADS[p.g], HD0 = add(T(17.5 + p.br, 0.5), p.hd), HD = down ? [HD0[0] + 2, -1] : HD0, SH14 = T(14 + p.br, 0.5), FS = T(14 + p.br, -1);
  const reach = (o, q, n) => { const d = hypot(q[0] - o[0], q[1] - o[1]); return d > n ? mix(o, q, n / d) : q; };
  // the arm held out level hangs from a dropped shoulder (her chin, collar and cameo stand clear of the sleeve); thrown up
  // it lifts the shoulder with it, let down it lies along her
  const lvl = p.hand ? p.hand[1] - SH14[1] : 99, drop4 = 4 * max(0, min(1, (lvl + 9) / 5, (11 - lvl) / 5)), SH = T(14 + p.br - drop4, 0.5);
  const hand = p.hand ? reach(SH, p.hand, 20.5) : (p.ln > 40 ? [WA[0] + 9, min(-2, WA[1] + 10)] : T(8, 8));
  const far = name === 'death' ? (p.ln > 40 ? [WA[0] + 13, min(-4, WA[1] + 6)] : T(9, 5)) : reach(FS, name === 'flourish' && j > 0 && j < 11 ? T(8, 7) : p.far, 20.5);
  const nibT = add(hand, dir(p.nd), NIB);
  const AB = [HUB[0] - 19 + p.ax, min(-10, HUB[1] - 25 + p.ab)];

  // ---- a leg: a lacquered thigh, a brass ferrule at the knee, the long shaft, the nib
  const legAt = {};
  for (const [id, hub, base, side, fem, , TIB] of LEGS) {
    const sp = p.legs[id] || [base, 0], ro = sp.ro || [0, 0], root = [HUB[0] + hub[0] + ro[0], HUB[1] + hub[1] + ro[1]];
    if (sp.th !== undefined) { const knee = add(root, dir(sp.th), fem), nib = add(knee, dir(sp.sh), TIB); legAt[id] = { root, knee, nib: [nib[0], min(0, nib[1])] }; continue; }
    const nib = [sp[0], min(0, sp[1])]; legAt[id] = { root, nib, knee: ik2(root, nib, fem, TIB, side) };
  }
  function leg(L, id, far2, over) {
    const { root, nib, knee } = legAt[id], Gn = far2 ? GOWN_F : GOWN, Q = far2 ? QUILL_F : QUILL, S = far2 ? STEEL_F : STEEL, kq = P(knee), nq = P(nib);
    const J = joint(nq, Math.atan2(nq[0] - kq[0], nq[1] - kq[1]) * 180 / PI, 3), n = hypot(nq[0] - kq[0], nq[1] - kq[1]);
    tube(L, [kq, J.at(-7, 0)], [2.8, 2.2], Q, far2 ? 3 : 3, { flat: true });
    { const q = J.at(-n * 0.64, 0); L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 2, Q[2]); }                                                          // a turned ring on the shaft
    sculpt(L, J.pts([[-8, -1.7], [-5, -2.4], [0, 0], [-5, 2.4], [-8, 1.7]]), S, { bevel: 1, base: 0.72, contrast: 0.5 });
    { const a = J.at(-4, 0), b = J.at(0, 0); L.line(a[0], a[1], b[0], b[1], far2 ? INKV[1] : INKV[3]); }                                      // the slit, wet
    if (!over) tube(L, [P(root), P(mix(root, knee, 0.5)), kq], [4, 3.4, 2.6], Gn, 3);
    const G2 = far2 ? GOLD_F : GOLD; L.rect(R(kq[0]) - 2, R(kq[1]) - 2, 4, 4, G2[3]); L.rect(R(kq[0]) - 2, R(kq[1]) - 2, 3, 1, G2[4]); L.rect(R(kq[0]) - 1, R(kq[1]) + 1, 3, 1, G2[1]);
    if (p.lbead && id.endsWith('F1') && nib[1] < -4) drop(L, add(nq, [0, name === 'flourish' ? 1 : 0]), far2 ? max(1, p.lbead - 1) : p.lbead, name === 'blot');
  }

  // ---- what she has written: a blot under each nib that stands
  st.part((L) => { for (const id of ['nF1', 'nB2']) { const { nib } = legAt[id]; if (nib[1] > -1) { const q = P([nib[0], 0]); L.rect(R(q[0]) - 4, R(q[1]) - 1, 8, 1, INKV[2]); L.rect(R(q[0]) - 2, R(q[1]) - 1, 3, 1, INKV[4]); } } });

  // ---- the far legs, the far arm
  st.part((L) => { for (const [id, , , , , fr] of LEGS) if (fr) leg(L, id, true); });
  st.part((L) => {
    const el = ik2(FS, far, 10, 11, 1);
    st.limb(L, FS, el, 3.4, 2.4, GOWN_F, { belly: 0.3, base: 0.5 }); st.limb(L, el, far, 2.2, 1.5, GOWN_F, { base: 0.5 });
  });

  // ---- the abdomen: a great black bulb, the light sliding on it, the hourglass
  const spin = add(AB, [-12, 6]);
  st.part((L) => {
    // the spinnerets: two short teats under the end of it, the lower one wet
    for (const [x, y, a, n] of [[-10, 4, 300, 5.5], [-9, 7, 322, 5]]) { const J = joint(P(add(AB, [x, y])), a, 3); sculpt(L, J.pts([[-2, -2.2], [n * 0.6, -1.6], [n, 0], [n * 0.6, 1.6], [-2, 2.2]]), GOWN, { bevel: 1.4, base: 0.6, contrast: 0.6 }); }
  });
  st.part((L) => {
    const pts = []; for (let i = 0; i < 14; i++) { const a = (i / 14) * PI * 2, rx = 11.5 + (cos(a) < 0 ? 1.5 : 0), ry = 9.5 + (sin(a) > 0 ? 1 : 0); pts.push([AB[0] + cos(a) * rx - sin(a) * 2, AB[1] + sin(a) * ry]); }
    const m = st.form(L, pts, GOWN, { bevel: 9, base: 0.4, contrast: 0.9, dome: 0.3, spec: 0.5 });
    const c = P(AB), cx = R(c[0]) - 2, cy = R(c[1]) + 1;
    L.poly([[cx - 3, cy - 4], [cx + 4, cy - 4], [cx + 1, cy], [cx + 4, cy + 5], [cx - 3, cy + 5], [cx, cy]], (x, y) => (m.a(x, y) ? RED[3] : 0));
    L.rect(cx - 2, cy - 4, 4, 1, RED[5]); L.rect(cx - 2, cy + 4, 5, 1, RED[1]); L.rect(cx - 2, cy - 3, 2, 1, RED[4]);
    for (const dy of [-6, 6]) engrave(L, [P(add(AB, [-11, dy * 0.5])), P(add(AB, [-4, dy])), P(add(AB, [6, dy * 0.8]))], GOWN, m, { dark: 0, light: dy < 0 ? 5 : 3 });   // the seams of it
  }, { sep: GOWN[0] });

  // ---- the crape: gathered under the quills, down behind her head and spread over the shoulder of the abdomen
  const h = (x, y) => add(HD, [x, y]), v = p.vl;
  if (!down) st.part((L) => {
    const top = [h(-6, -10), h(-4, -11), h(-1, -9)], hem = [h(-17 + v, 10 - Math.abs(v) * 0.4), h(-11 + v * 0.9, 13), h(-4 + v * 0.5, 13)];
    const m = drape(L, top.map(P), hem.map(P), VEIL, { folds: 2.5, depth: 0.55, base: 0.5, phase: 0.15 });
    const e = [h(-6, -10), h(-11 + v * 0.4, 0), h(-17 + v, 10 - Math.abs(v) * 0.4)].map(P); for (let i = 0; i < 2; i++) L.line(e[i][0] + 1, e[i][1], e[i + 1][0] + 1, e[i + 1][1], VEIL[5]);
    const lace = hem.map(P); for (let i = 0; i < 2; i++) { const n = 6; for (let q = 0; q < n; q++) { const x = R(lerp(lace[i][0], lace[i + 1][0], q / n)), y = R(lerp(lace[i][1], lace[i + 1][1], q / n)); if (m.a(x, y - 1)) L.rect(x, y - 1, 1, (q & 1) + 1, VEIL[(q & 1) ? 4 : 3]); } }
  }, { sep: VEIL[0] });

  // ---- the near legs
  st.part((L) => { for (const [id, , , , , fr] of LEGS) if (!fr) leg(L, id, false); }, { sep: GOWN[0] });

  // ---- the peplum: a short ragged skirt of crape over where the legs leave her, its tatters dipped in ink
  st.part((L) => {
    const top = [[-6, 2], [-3, 0], [0, -0.5], [3, 0], [5, 1]].map(([x, y]) => P([WA[0] + x, WA[1] + y]));
    const hem = [[-11, -3], [-5, 0], [1, -2], [6, 1], [11, -4]].map(([x, y]) => P([HUB[0] + x - p.vl * 0.3, min(-1, HUB[1] + y)]));
    drape(L, top, hem, GOWN, { folds: 4, depth: 0.5, base: 0.46 });
    [[0.1, 4, 4], [0.34, 3, 5], [0.58, 4, 3], [0.82, 3, 5]].forEach(([u, w, h], i) => { const a = hem[0], b = hem[4], x = R(lerp(a[0], b[0], u)), y = R(lerp(a[1], b[1], u) + [0, 3, 2, 3][i]); L.poly([[x - w, y - 2], [x + w, y - 2], [x + 1, y + h], [x, y + h]], GOWN[i & 1 ? 2 : 1]); L.rect(x, y + h - 2, 2, 3, INKV[i & 1 ? 3 : 2]); });
  }, { sep: GOWN[0] });

  // ---- the bodice, the collar and the cameo at her throat
  st.part((L) => {
    const m = st.form(L, [[-1, -2.6], [4, -3.5], [10, -4.6], [15 + p.br, -4], [17 + p.br, -1.5], [17 + p.br, 1.6], [14, 4], [10, 6 + p.br * 0.6], [7, 5.5], [3, 3.4], [-1, 3]].map(([s, t]) => T(s, t)), dim(GOWN, 1), { bevel: 3, base: 0.54, contrast: 0.66 });
    engrave(L, [P(T(15, 1.5)), P(T(9, 3.4)), P(T(1, 1.4))], GOWN, m, { dark: 0, light: 4 });                                                  // the busk
    for (const s of [3.5, 7, 10.5]) { const q = P(T(s, 0.8 + (s === 7 ? 1 : 0))); L.rect(R(q[0]), R(q[1]), 2, 1, GOWN[6]); }                 // jet buttons
    const a = P(T(-0.4, -2.6)), b = P(T(-0.4, 3)); L.line(a[0], a[1], b[0], b[1], GOWN[5]); L.line(a[0], a[1] + 1, b[0], b[1] + 1, GOWN[1]);   // the belt
    const c = P(T(16 + p.br, 1.4)); L.rect(R(c[0]) - 3, R(c[1]) - 1, 5, 2, LINEN[2]); L.rect(R(c[0]) - 3, R(c[1]) - 1, 3, 1, LINEN[4]); L.rect(R(c[0]) + 1, R(c[1]), 2, 2, RED[3]);
  }, { sep: GOWN[0] });

  // ---- the portrait
  st.part((L) => {
    const q = add(far, [3, -4]);
    if (p.glow) shades(L, P(q), p.glow, j);
    st.stamp(L, made('port' + (p.glow >= 2), PORT.px, p.glow >= 2 ? { ...PP, p: INKV[6], q: INKV[6], r: INKV[5], k: INKV[2], e: SKIN[5], h: INKV[1] } : PP), PORT.pivot, q);
    if (p.glow >= 2) { const e = P(q); for (const u of [-1, 1]) L.rect(R(e[0]) + u, R(e[1]) - 2, 1, 2, GOLD[5]); }                          // the sitter's eyes
    const h2 = P(far); L.rect(R(h2[0]) - 1, R(h2[1]) - 1, 3, 3, SKIN[2]); L.rect(R(h2[0]) - 1, R(h2[1]) + 1, 3, 1, SKIN[1]);
  });

  // ---- the foreleg levelled like a foil, or thrown up across her: its shaft is in front of all she wears
  if ((name === 'flourish' && j > 1 && j < 10) || (name === 'cross' && j < 8)) st.part((L) => leg(L, 'nF1', false, true), { sep: GOWN[0] });

  // ---- the quills pinned in her hair, the head
  const bun = add(HD, H.bun), droop = [0, 4, 9, 16, 26][p.fan] || 0;
  st.part((L) => {
    const FAN = down ? [[214, 12, 20], [186, 14, -10], [160, 15, -20], [134, 13, -26]] : [[250, 14, 26], [229, 18, 22], [207, 19, 18], [185, 17, 14], [163, 12, 10]];
    FAN.forEach(([a, n, cv], i) => plume(L, P(bun), a - (down ? 0 : p.ln * 0.8) + droop * (i - 1) * (down ? 0.1 : 0.4) + (p.vl || 0) * 1.5, n, 2.1, { cv }));
  });
  const headOn = () => st.part((L) => {
    st.stamp(L, made('head' + p.g, H.px, HP), H.pivot, HD);
    const b = P(bun); L.rect(R(b[0]) - 2, R(b[1]) - 1, 5, 4, GOWN[1]); L.rect(R(b[0]) - 2, R(b[1]) - 1, 3, 1, GOWN[4]); L.rect(R(b[0]) + 1, R(b[1]) + 1, 2, 2, GOLD[4]);   // the knot of her hair, a gold pin through it
  }, { sep: GOWN[0] });
  const armUp = hand[1] < SH[1] - 5; if (!armUp) headOn();                                                                             // an arm thrown up goes by behind her jaw, never over her mouth

  // ---- the near sleeve (a leg of mutton, satin over the dull bodice), the pen whole in front of it, the fist on the pen
  st.part((L) => {
    const el = ik2(SH, hand, 10, 11, 1);
    st.limb(L, el, hand, 2.6, 1.7, SATIN, { base: 0.62 });
    st.limb(L, SH, el, lerp(5, 4.4, drop4 / 4), 2.7, SATIN, { belly: 0.45, at: 0.3, base: 0.62, contrast: 0.6 });
    const q = P(mix(el, hand, 0.8)); L.rect(R(q[0]) - 1, R(q[1]) - 1, 3, 3, LINEN[3]); L.rect(R(q[0]) - 1, R(q[1]) + 1, 3, 1, LINEN[1]);
  }, { sep: GOWN[0] });
  if (armUp) headOn();
  // her white collar and the cameo, over the top of the lowered sleeve
  if (drop4 > 1 && !armUp) st.part((L) => { const c = P(T(14.6 + p.br, 1.6)), x = R(c[0]), y = R(c[1]); L.rect(x - 4, y - 1, 6, 2, LINEN[2]); L.rect(x - 4, y - 1, 4, 1, LINEN[4]); L.rect(x + 1, y - 1, 2, 3, RED[3]); L.rect(x + 1, y - 1, 1, 1, RED[4]); });
  if (p.hand) st.part((L) => pen(L, P(hand), p.nd, p), { sep: QUILL[0] });
  if (p.lost) st.part((L) => pen(L, P(p.lost), p.lost[2], { pcv: j > 6 ? 20 : -26 }), { sep: QUILL[0] });
  st.part((L) => { const q = P(hand); L.rect(R(q[0]) - 2, R(q[1]) - 2, 4, 4, SKIN[4]); L.rect(R(q[0]) - 2, R(q[1]) + 1, 4, 1, SKIN[2]); L.rect(R(q[0]) + 1, R(q[1]) - 1, 1, 2, SKIN[3]); }, { sep: SKIN[0] });

  // ---- what the blow is, and where
  const F1 = legAt.nF1;
  if (name === 'ink' && (j === 5 || j === 6)) {
    // the nib's own way over, about her shoulder: a slim crescent with its thick end on the point
    const d = [nibT[0] - SH[0], nibT[1] - SH[1]], a1 = Math.atan2(d[0], d[1]) * 180 / PI, r = hypot(d[0], d[1]);
    st.under((L) => smear(L, arc(SH, r, j === 6 ? 146 : 152, a1, 12).map(P), j === 6 ? 5 : 4, SMEAR, { side: -1, hard: true }));
  }
  if (name === 'blot') {
    // the shafts come over and plunge: the crescents their nibs have cut stand over them, and the blow is down both
    if (j === 6) st.under((L) => { for (const [id, x] of [['fF1', 36], ['nF1', 43]]) { const e = legAt[id].nib; smear(L, [[x - 1, e[1] - 31], [x - 1.4, e[1] - 23], [x - 2, e[1] - 15], [x - 4, e[1] - 8], [e[0], e[1] - 1]].map(P), id === 'nF1' ? 4.4 : 3, FLASH, { side: 1, hard: true }); } });
    if (f.live) { st.hit([19, -37], [28, -37], 5); st.hit(add(F1.nib, [-3, -4]), add(F1.nib, [-1, 1]), 5); cutTo(st, f, { top: -46, low: -24, near: 18, far: 36 }); }   // (the writing hand and the nibs, over the head of a man who slides)
    if (p.splash) st.part((L) => { for (const id of ['nF1', 'fF1']) { const s = p.splash - (id === 'fF1' ? 1 : 0); if (s > 0) splash(L, P([legAt[id].nib[0], 0]), s); } });
  }
  if (name === 'ink') st.hit(hand, nibT, 4);
  if (name === 'portrait') st.hit(add(far, [3, -4]), add(far, [j > 7 ? 10 : 16, -4]), 5);
  if (name === 'flourish') {
    if (j === 6 || j === 7) st.under((L) => smear(L, [-28, -18, -9, 2].map((d) => P(add(F1.nib, [d, d * 0.03]))), j === 6 ? 6 : 4, FLASH, { side: -1, hard: true }));
    st.hit(mix(F1.knee, F1.nib, 0.45), F1.nib, 5);
  }
  st.aim(name === 'portrait' ? add(far, [6, -4]) : name === 'blot' || name === 'flourish' ? F1.nib : p.hand ? nibT : [10, -30]);

  const keep = (c) => c === INKV[5] || c === INKV[6] || c === GOLD[5] || c === RED[5] || c === GOWN[0];
  const ward = name === 'cross' ? [21, -44] : mix(legAt.nF1.knee, legAt.nF1.nib, 0.6);
  const body = name === 'death' && j >= 5 ? [R(HUB[0]) - 32, -24, 56, 24] : [R(HUB[0]) - 31, -66, 43, 66];
  return st.done({ body, keep, anch: { veil: down ? h(2, -8) : h(-10 + v * 0.8, 10), thread: spin, ward } });
}
// ink thrown up where a nib went in: tongues, thick at the root and curling over, s = 3 (up) .. 1 (falling back)
function splash(L, [x, y], s) {
  for (const [a, n, c] of [[-66, 9, 3], [-34, 13, 4], [4, 10, 3], [36, 14, 4], [68, 9, 3]]) {
    const r = n * [0, 0.45, 0.8, 1][s], d = [sin(a * PI / 180), -cos(a * PI / 180)], q = [x + d[0] * 3, y - 1 + d[1] * 2], e = [x + d[0] * (3 + r), y - 1 + d[1] * r + (3 - s) * 1.5], m = mix(q, e, 0.55);
    L.poly([[q[0] - 1.6, q[1]], [m[0] - 1.2, m[1] - 1], e, [m[0] + 1.2, m[1] + 1], [q[0] + 1.6, q[1]]], INKV[c]); if (s > 1) L.rect(R(e[0]) - 1, R(e[1]) - 1, 2, 2, INKV[5]);
  }
  L.rect(R(x) - 7, R(y) - 1, 15, 1, INKV[3]);
}
// what comes out of the picture: while she holds it a cold fire stands up off the frame; when she thrusts it at the room
// her husband's hand comes out of it, opens, and snatches
const FIRE = [`
  ......d....
  ..c..cc....
  ..cc.cbc.c.
  ...cbcbbcc.
  .c.bbbcbbb.
  .bcbbabbbbc
  .bbbaaabbb.
  ..bbaaabb..`, `
  ....d......
  ....cc..c..
  .c.cbc.cc..
  .cccbbcbc..
  .bbbcbbbb.c
  cbbbbabbcb.
  .bbbaaabbb.
  ..bbaaabb..`];
const GRASP = [`
  ..........bcc.....
  .......abbcb......
  .....abbcb...bccd.
  ....abbbb.abbcb...
  aabbbbcccbbbcb....
  abbcccccccccbbbccd
  abbccccdcccbbbbbb.
  abbcccccccba......
  .abbbcccbbbbbcccd.
  ..aabbbbbbaaabbb..
  ....aabbbba.......
  ......aabbbc......
  ........abbbcd....`, `
  .........bbccc....
  .......abbbbbcc...
  .....abbcba.abcd..
  ....abbbbbbbccbc..
  aabbbbcccbbbbbcbcd
  abbcccccccccbbbabb
  abbccccdcccbbbcab.
  abbcccccccbbbbbcd.
  .abbbcccbbbbbbbcb.
  ..aabbbbbbaabbbcd.
  ....aabbbbbbbccb..
  ......aabbbbbb....`];
const SP = { a: INKV[2], b: INKV[3], c: INKV[4], d: INKV[6] };
function shades(L, c, n, j) {
  if (n < 4) { const g = made('fire' + (j & 1), FIRE[j & 1], SP), up = [0, 7, 11, 13][n]; L.blit(g, R(c[0]) - 5, R(c[1]) - up); return; }
  const g = made('grasp' + (n === 5 ? 1 : 0), GRASP[n === 5 ? 1 : 0], SP); L.blit(g, R(c[0]) + (j > 7 ? -6 : 0), R(c[1]) - 6);
}

// The Horticulturist (Black Procession 14, the Conservatory). An old gardener grafted into his own prize: his spine is
// espaliered to a fan trellis that stands up behind him, a black-red rose has come up through his back and climbs it,
// its cane is stitched through his forearm, and below the belt there is nothing left of him but root: a crawl of pale
// roots with the earth still on them, one of them still wearing his boot. The roots walk and he is carried; the rose
// looks before he does. He carries the long shears in both hands.
// Faces right, soles on y = 0. Painted on the redo stage (_stage.mjs) with the forge; the heads, the beard, the hands,
// the roses, the boots and what hangs on his belt are hand-pixelled grids; nothing is turned or scaled as a bitmap.
// Laths, blades, handles and bones keep their length in every key: only roots, canes and cloth bend. Loose tendrils
// and the ends of the twine are runtime cloth (src/foes/procession_arts/p14.js): draw() only says where they hang.
import { stage, joint, sculpt, drape, smear, angOf, ikp, add, sub, dir, len, at, mix, dim, grid, clamp, lerp, hash, Img, R, sin, cos, abs, min, max, floor, PAL, LIGHT } from './_stage.mjs';
import { ribbon } from '../../../rig.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first one leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_BEASTS: Z, FOES_DEAD: D, FOES_GARRISON: G, BOSSES_1: B1, BOSSES_3: B3, ARMS, PHOBOS, ZOMBIE: ZB, ENV } = PAL;
const ROOT = PAL.BOSSES_2.ossein.slice(1, 7), ROOTF = [ROOT[0], Z.bark[2], Z.bark[3], Z.bark[4], Z.bark[5], ROOT[3]], EARTH = ENV.earth, DIRT = ZB.dirt, TWINE = D.hemp;
const LINEN = [PHOBOS.grey[1], PHOBOS.grey[3], PHOBOS.grey[4], PHOBOS.grey[5], B1.wimple[3]], LINENF = dim(LINEN, 1), HIDE = PHOBOS.leather;
const WOOD = [D.hemp[0], D.hemp[1], Z.bark[4], Z.bark[5], Z.bark[6], D.hemp[4], D.hemp[5]], CANE = B3.briar, LEAF = B3.nettle, ROSE = PHOBOS.blood, STEEL = [...B1.plate.slice(0, 5), G.steel[5], G.steel[6]], ASH = ARMS.ash, BRASS = G.brass, WHITE = B1.wimple, EYE = Z.iris, SMEAR = [STEEL[4], STEEL[5], STEEL[6], WHITE[4]], ARCS = [STEEL[2], STEEL[3], STEEL[4], STEEL[5]], SOIL = [ZB.dirt[3], ZB.dirt[4], D.hemp[4], D.hemp[5]];
// the man withers: living skin, then dun, then wood
const SKINS = [D.parch, D.sack, Z.bark.slice(1)], HAIRS = [WHITE, WHITE, [PHOBOS.grey[2], PHOBOS.grey[3], PHOBOS.grey[4], PHOBOS.grey[5], WHITE[3]]];
const KEEP = new Set([EYE[3], EYE[4], WHITE[4], BRASS[5], BRASS[6], STEEL[6]]);

const DEATH = [4, 4, 5, 5, 4, 4, 4, 4, 5, 6, 8, 34];
export const plan = {
  classes: { briar: 'heavy' },
  distances: { shear: 18, seed: 0, uproot: 0, briar: 0 },
  clips(make) {
    make('death', 12, DEATH, (j, a, t) => ({ death: t }));
    make('hedge', 12, [2, 2, 2, 6, 6, 6, 6, 5, 3, 6, 7, 5], (j) => ({ hedge: j }));   // the trellis shut round him, and then thrown open: he is dazed (8-10)
    make('turn', 6, [4, 3, 3, 3, 3, 3], (j) => ({ turn: j }));                          // the rose looks round first; he follows it (the game mirrors him at key 3)
  },
};

// ---------------------------------------------------------------- hand-pixelled parts
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const pal = (w) => { const S = SKINS[w], H = HAIRS[w]; return { 1: H[0], 2: H[1], 3: H[2], 4: H[3], 5: H[4], a: S[0], b: S[1], c: S[2], d: S[3], e: S[4], f: S[5], r: w ? S[4] : D.skinR[3], q: w ? S[2] : D.skinR[2], k: SKINS[0][0], T: D.bone[4], p: ROOT[2], P: ROOT[4], Y: w > 1 ? SKINS[0][0] : EYE[4], y: w > 1 ? S[1] : EYE[3] }; };
// the head: a bald, blotched dome, the hair gone to a white mane behind the ear, a brow like a hedge, a hooked nose.
// level; thrown back (a blow, a look up at the rose); pitched forward. pivot: the nape; chin: where the beard hangs
// from; mouth: its dark, when it opens
const HEADS_PX = {
  level: { pivot: [6, 13], chin: [9, 14], mouth: [12, 13], px: `
  ......cdddddd........
  ....cddeeeffedd......
  ...cddeeeffeeeed.....
  ..34cddcdeeeedeed....
  .3443cddcddeddddd55..
  .24443bcddddd5555544.
  234443bbccddkkkkkk4..
  2343443dcbcdckkYyaed.
  1344343qdcccbbaaadee.
  .234344ddccdddccadeed
  .1243443ccdeeddb.bdee
  ..234443cbbcddcc..drr
  ..12344345bab555b..q.
  ...1234444baakkT5....
  ....123444555dd55....` },
  up: { pivot: [6, 14], chin: [12, 14], mouth: [14, 12], px: `
  ......cddddd..........
  ....cddeeeeeddd.......
  ...cdeeffeeeedd555....
  ..3cdeeeeeeedd45555...
  ..34cdedeeddd444kke...
  .334cddeddddckkyYadee.
  .344ccdcdddccbkkadeeee
  .3443cqdcdddccbbcddeer
  23444cdqcccddcccba.qrr
  234443cdcbccddccb55...
  2344433cbbbccbb5555...
  .23444433bbbaakTk5....
  .234444433bbakqqk.....
  ..2344444433akkkk5....
  ..1234444444455555....
  ...1234444.4455555....
  ....12344...445555....` },
  down: { pivot: [6, 12], chin: [11, 14], mouth: [14, 13], px: `
  .......cddddd.......
  .....cddeefeedd.....
  ...3cddeeffeeeed....
  ..344cdeeeeeeeeed...
  .3444ccdcdeeedeeed..
  .24443cdccddeeddeed.
  234443bcdccddedd555.
  2344443dqccddd555554
  13444443qdccddkkkk44
  .2344443ddbccdckYyk.
  .12344443bcbbccdaeed
  ..123444433bbccbbdee
  ...12344443355bb.der
  ....1234444555kkT.rq
  ......123445555T5...` },
};
const HEADS = SKINS.map((_, w) => Object.fromEntries(Object.entries(HEADS_PX).map(([n, h]) => [n, { ...h, img: grid(rows(h.px), pal(w)) }])));
// the beard, thin and long, gone to root-hair at its ends; its rows are sheared by its swing: it hangs from the chin
const BEARDS = SKINS.map((_, w) => grid(rows(`
  3444555544
  2344554554
  .234454554
  .123445454
  ..2344.454
  ..1234.344
  ...234.34.
  ...124.34.
  ....2P..4.
  ....pP..P.
  .....p..P.
  .....p..p.`), pal(w)));
// the same under a head thrown back: it falls clear of the chest, its front in locks
const BEARDSUP = SKINS.map((_, w) => grid(rows(`
  34445555..
  234455455.
  .234454554
  .123445454
  ..2344.45.
  ..1234.34.
  ...234..34
  ...124..34
  ....2P...4
  ....pP...P
  .....p...P
  .....p....`), pal(w)));
const RS = { 0: ROSE[0], 1: ROSE[0], 2: ROSE[1], 3: ROSE[2], 4: ROSE[3], 5: ROSE[4], g: LEAF[2], h: LEAF[3], j: LEAF[4], u: LEAF[1], Y: BRASS[6], y: BRASS[4] };
const RB = { ...RS, 1: ROSE[1], 2: ROSE[2], 3: ROSE[3], 4: ROSE[4], 5: ROSE[5] };   // the one that opens at the last
// the blooms: seen full on, turned to look (they look to the right), agape, and the last one
const ROSES = {
  big: { c: [6, 5], px: grid(rows(`
    ....2334....
    ..22344543..
    .2343311444.
    .3421122134.
    234213331244
    134213213134
    133321112343
    .1233333442.
    .g112344321.
    ghg11222111g
    .ug.0111.uhg`), RS) },
  bigR: { c: [6, 5], px: grid(rows(`
    ...233344...
    ..23344455..
    .23344312445
    .23334211344
    233342110134
    233342120124
    133332112134
    .1233342234.
    .g112334443.
    ghg11122332.
    .ug.0111.uh.`), RS) },
  maw: { c: [6, 5], px: grid(rows(`
    ...44..445...
    .44433344455.
    .34321112345.
    2332100001344
    332100yY00134
    232100Yy00134
    3321000001234
    .332110012334
    .23332223344.
    ..122333332..
    .gh1112211hg.
    ..ug.uug.gu..`), RS) },
  full: { c: [7, 6], px: grid(rows(`
    .....455.55....
    ..4554434455...
    .45443333344554
    .44332222233445
    4433221Y1223344
    443321YyY122344
    343322YyYy22334
    3333221yY122334
    .33332222223344
    .2333333333344.
    ..12233333322..
    .gh11122211hhg.
    ..ugg.0g0.ggu..`), RB) },
  mid: { c: [4, 4], px: grid(rows(`
    ..2344..
    .2343344
    23211234
    23132134
    13321243
    .1233432
    .g11221g
    gh.01.u.`), RS) },
  midR: { c: [4, 4], px: grid(rows(`
    ..2334..
    .2334445
    23342134
    23331013
    13342124
    .1233443
    gg11223.
    .hu01.g.`), RS) },
  cup: { c: [3, 3], px: grid(rows(`
    .23344.
    2313234
    2321334
    1332343
    .122331
    .ug11gu
    ...uh..`), RS) },
  bud: { c: [2, 3], px: grid(rows(`
    ..34
    .234
    1243
    1132
    .ug.
    .u..`), RS) },
};
const LEAVES = [grid(rows(`
    ..hjj
    ghhj.
    uugg.`), RS), grid(rows(`
    jh...
    .hhg.
    .ughu`), RS), grid(rows(`
    .jh
    hhg
    hgu
    .u.`), RS)];
// a fist closed on a bar: the knuckles, four fingers over it; and one let go
const HANDPX = `
    ..eee..
    .effeee
    defcecd
    defcecd
    cdebdbd
    .cd.c.c`, OPENPX = `
    ..d.e.f
    .edeedf
    deeeddc
    cdeedee
    .cddc..
    ..bc...`;
const HANDS = SKINS.map((S, w) => ({ grip: grid(rows(HANDPX), pal(w)), open: grid(rows(OPENPX), pal(w)), gripF: grid(rows(HANDPX), { ...pal(w), c: S[1], d: S[2], e: S[3], f: S[3] }), openF: grid(rows(OPENPX), { ...pal(w), c: S[1], d: S[2], e: S[3], f: S[3] }) }));
// the boot one of the roots still wears, burst at the toe
const BT = { a: HIDE[0], b: HIDE[1], c: HIDE[2], d: HIDE[3], e: HIDE[4], f: HIDE[5], 1: ROOT[1], 2: ROOT[2], 3: ROOT[3], 4: ROOT[4], 5: ROOT[5], k: EARTH[0], m: BRASS[4], w: LINEN[3] };
const BOOT = { pivot: [5, 11], px: grid(rows(`
    .bcdeeef.......
    .bbddeee.......
    .abcddwwe......
    ..bcddeed......
    ..abcdwwe......
    ..bbcddeed.....
    .bbcdddeeeed...
    abccddddeeeefd.
    abbccddddddkk5.
    abbbccccckk4544
    aaaaaaaaaa.3.45
    .aaa...aaa....3`), BT) };
// ... and thrown up before him, its toe to the sky
const BOOTUP = { pivot: [4, 3], px: grid(rows(`
    .........5.4.
    ........45k3.
    .bcd....fek45
    bbcdee.deekk.
    .bcdwfedeef..
    .bbcddddeee..
    ..bcdwwddec..
    ..abcddddcb..
    ...abcccbba..
    ....abbaaa...
    .....aaa.....`), BT) };
// what hangs at his belt: a pouch with seed packets standing in it; a trowel
const BLT = { a: HIDE[0], b: HIDE[1], c: HIDE[2], d: HIDE[3], e: HIDE[4], f: HIDE[5], p: D.parch[3], P: D.parch[4], o: D.parch[2], r: ROSE[3], g: LEAF[3], s: STEEL[2], S: STEEL[4], T: STEEL[6], m: BRASS[4], n: BRASS[2], w: ASH[3], v: ASH[1] };
const POUCH = grid(rows(`
    .PPPP...
    .PrrPp..
    .PrrPp..
    .PggP...
    beeeffd.
    bdddeed.
    bcdmned.
    bccddec.
    .bcccb..
    ..aaa...`), BLT);
const TROWEL = grid(rows(`
    .wv.
    .wv.
    .nm.
    sSTS
    sSTS
    sSSS
    .sS.
    .s..`), BLT);


// ---------------------------------------------------------------- lines and roots
// a smooth line through world points -> frame points with their widths
function spline(st, pts, ws, q = 6) {
  const P = [], W = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1], a0 = pts[max(0, i - 1)], b1 = pts[min(pts.length - 1, i + 2)];
    for (let n = 0; n < q; n++) { const t = n / q, t2 = t * t, t3 = t2 * t; P.push(st.P([0, 1].map((c) => 0.5 * (2 * a[c] + (b[c] - a0[c]) * t + (2 * a0[c] - 5 * a[c] + 4 * b[c] - b1[c]) * t2 + (3 * a[c] - a0[c] - 3 * b[c] + b1[c]) * t3)))); W.push(lerp(ws[i], ws[i + 1], t)); }
  }
  P.push(st.P(pts[pts.length - 1])); W.push(ws[ws.length - 1]);
  return [P, W];
}
// a root: a knuckled, ringed length of pale wood, lit along its top, the earth still on its end
function root(st, L, pts, ws, Rp, seed, o = {}) {
  // it does not bend like a tentacle: it goes from knuckle to knuckle
  if (pts.length > 3) { const q = [pts[0]], v = [ws[0]]; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], d = sub(b, a), l = len(d) || 1, e = (hash(i, seed, 3) > 0.5 ? 1 : -1) * min(2.2, l * 0.16); if (i < pts.length - 1) { q.push([(a[0] + b[0]) / 2 - d[1] / l * e, (a[1] + b[1]) / 2 + d[0] / l * e]); v.push((ws[i - 1] + ws[i]) / 2 + 0.9); } q.push(b); v.push(ws[i]); } pts = q; ws = v; }
  const [P, W] = spline(st, pts, ws, pts.length > 6 ? 3 : 6), n = P.length;
  ribbon(L, P, W.map((w, i) => w * (1 + 0.16 * sin(i * 1.15 + seed * 2.1))), (s, u, x, y, nx, ny) => {
    const k = min(1, abs(s)), l = (nx * 0.34 - ny * 0.74) * s;                                  // lit from above, a little from the front
    let v = 0.5 + l * 0.6 + (1 - k) * 0.1; const w = W[min(n - 1, R(u / (pts.length > 6 ? 2 : 3)))] || 0;
    if (w > 4.6 && abs(s - 0.55 * sin(u * 0.2 + seed)) < 0.17) v -= 0.15;                      // two strands wound together where it is thick
    if (o.plain) return Rp[l > 0.28 ? 5 : l > -0.24 ? 4 : 1];                                        // a thin strand laid over a thick one: lit, and a hard shadow under it
    const ring = (u + s * s * 2.6 + seed * 3.7) % (8 + (seed % 3)); if (ring < 1 && l < 0.35) v -= 0.17; else if (ring < 2.1) v += 0.06;
    return Rp[clamp(floor(clamp(v) * 5.99), 0, 5)];
  });
  return P;
}
const clod = (L, x, y, w, h = 2) => { x = R(x); y = R(y); L.rect(x, y - h + 1, w, h, EARTH[3]); L.rect(x + 1, y - h, max(1, w - 2), 1, EARTH[5]); L.rect(x, y, w, 1, EARTH[2]); };
// a sawn lath through points: straight edges, a lit arris, a dark one, and a pale square end where the saw went through
function lath(L, pts, w, Rp, end) {
  ribbon(L, pts, pts.map(() => w), (s, u, x, y, nx, ny) => { const l = (nx * LIGHT[0] + ny * LIGHT[1]) * s; return Rp[l > 0.2 ? 5 : l < -0.2 ? 2 : 4]; }, { flat: true });
  if (end) { const n = pts.length - 1, u = sub(pts[n], pts[n - 1]), l = len(u) || 1, d = [u[0] / l, u[1] / l], q = pts[n]; for (let t = -w / 2 + 0.3; t <= w / 2; t += 0.5) for (const k of [0, 1]) L.px(R(q[0] - d[0] * k - d[1] * t), R(q[1] - d[1] * k + d[0] * t), Rp[k ? 5 : 6]); }
}
function cane(st, L, pts, w, o = {}) {
  const [P, W] = spline(st, pts, pts.map((_, i) => lerp(w, w * 0.6, i / (pts.length - 1)))), Rc = o.dead ? Z.stem : CANE;
  ribbon(L, P, W, (s, u, x, y, nx, ny) => { const l = (nx * LIGHT[0] + ny * LIGHT[1]) * s; return Rc[l > 0.2 ? 5 : l < -0.2 ? 2 : 3]; });
  // its thorns: wedges rooted on the cane, dark and two wide at the foot, light at the point; first one side, then the other
  for (let i = 4, sd = 1; i < P.length - 3; i += o.every ?? 7, sd = -sd) {
    if (o.floor !== undefined && P[i][1] > o.floor) continue;                                              // (none where the earth covers the cane)
    const u = sub(P[i + 1], P[i - 1]), l = len(u) || 1, t = [u[0] / l, u[1] / l], n = [-t[1] * sd, t[0] * sd], e = W[i] / 2, at0 = (m, k = 0) => [R(P[i][0] + n[0] * (e + m) - t[0] * k), R(P[i][1] + n[1] * (e + m) - t[1] * k)], lg = o.long ?? 2;
    L.px(...at0(0), B3.thorn[1]); L.px(...at0(0, 1), B3.thorn[1]); L.px(...at0(-0.8), B3.thorn[1]);
    for (let m = 1; m < lg; m++) L.px(...at0(m, m * 0.5), B3.thorn[m === lg - 1 ? 3 : 2]);
  }
  return P;
}
// a grid with its rows sheared by a swing (px at the foot)
function sway(g, k) {
  if (!R(k)) return g; const m = 5, o = new Img(g.w + m * 2, g.h);
  for (let y = 0; y < g.h; y++) { const d = R(k * (y / g.h) ** 1.4) + m; for (let x = 0; x < g.w; x++) { const c = g.d[y * g.w + x]; if (c >>> 24) o.px(x + d, y, c); } }
  o.shift = m; return o;
}

// ---------------------------------------------------------------- the pose
// the crawl: each root in its turn, a wave from the back to the front, at least three always down. A planted tip goes
// back exactly as far as he goes on; one that is lifted reaches past its place and bites
const STEP = [2, 1, 0, -1, -2, -1.6, 0.2, 2.6], LIFT = [0, 0, 0, 0, 0, 5, 8, 4], GAIT = [4, 1, 6, 0, 5, 2];
// where each root stands: base (on the crown), out (over the hip), knee, shin, the point that bites, and the end that
// trails along the ground; the far ones first. The last wears his boot
const ROOTS = [
  { far: 1, sg: -1, sd: 3, w: [6, 6.5, 5, 3.6, 2.6, 1.4], p: [[-6, -36], [-15, -29], [-20, -18], [-18, -7], [-24, -1.5], [-32, -1]] },
  { far: 1, sg: 1, sd: 5, w: [6, 6, 5, 3.6, 2.6, 1.4], p: [[3, -36], [9, -29], [13, -18], [9, -6], [13, -1.5], [20, -1]] },
  { far: 1, sg: 1, sd: 1, w: [6, 6.5, 5, 3.6, 2.6, 1.4], p: [[4, -36], [15, -31], [26, -23], [31, -10], [37, -2], [46, -2]] },
  { far: 0, sg: -1, sd: 2, w: [7, 8, 6, 4.4, 3.2, 1.6], p: [[-7, -37], [-18, -31], [-27, -21], [-29, -8], [-36, -2], [-46, -1]] },
  { far: 0, sg: -1, sd: 4, w: [6.4, 7.4, 6, 4.4, 3.2, 1.6], p: [[-4, -37], [-10, -28], [-15, -16], [-11, -5], [-16, -1.5], [-24, -1]] },
  { far: 0, sg: 1, sd: 6, w: [7, 8, 6.2, 4.6, 4], p: [[2, -37], [11, -30], [18, -20], [17, -10], [18, -5]], boot: 1 },
];
// the boot thrown up before him (the root's own points, its lengths kept), and coming down
const KICK = { up: [[0, -42], [11, -45], [23, -41], [31, -33], [33, -27]], fall: [[1, -39], [12, -39], [23, -32], [26, -21], [27, -14]] };
const REST = { P: [35, -45], A: 97, open: 15 };
const T = {   // every move, key by key (0-2 the gather, 3-4 the held tell, 5 the release, 6-8 the blow, 9-13 the recovery)
  // the shears hauled back and thrown wide open, then run at him and shut
  shear: {
    hx: [-1, -3, -5, -6, -6, -2, 2, 3, 3, 3, 2, 1, 0, 0], hy: [1, 2, 0, -3, -4, 0, 3, 3, 2, 2, 1, 0, 0, 0], lean: [27, 24, 17, 12, 11, 26, 40, 43, 42, 40, 36, 32, 28, 26],
    P: [[34, -46], [31, -48], [27, -49], [26, -50], [25, -50], [32, -48], [37, -46], [38, -45], [38, -45], [38, -44], [37, -43], [36, -43], [35, -44], [35, -45]],
    A: [98, 101, 104, 105, 106, 101, 97, 96, 96, 95, 95, 96, 97, 97], open: [18, 26, 38, 45, 47, 42, 20, 0, 0, 2, 6, 10, 13, 15], gN: [19, 17, 14, 12, 12, 14, 18, 19, 19, 19, 19, 19, 19, 19],
    fan: [-5, 2, 12, 20, 22, 8, -10, -14, -10, -2, 3, 2, 0, 0], head: 'level level level level level level down down down down level level level level', jaw: [0, 0, 1, 1, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0],
    beard: [0, -1, -3, -4, -4, -4, -4, -2, 1, 2, 1, 0, 0, 0], big: 'bigR bigR bigR bigR bigR big big big big big big big big big',
  },
  // the shears trailed back under him, the cage thrown right over his bowed head, the great bloom foremost and agape: it
  // draws back, lunges and spits its hips, and the shot kicks the cage upright
  seed: {
    hx: [0, -1, 0, 2, 2, -1, 2, 1, -2, -2, -1, 0, 0, 0], hy: [0, 0, 3, 5, 6, 4, 6, 5, 2, 2, 2, 2, 1, 0], lean: [27, 23, 36, 50, 52, 44, 54, 48, 34, 32, 32, 31, 28, 26],
    P: [[34, -43], [28, -37], [15, -31], [8, -29], [7, -29], [6, -30], [9, -28], [9, -29], [10, -31], [12, -32], [20, -35], [29, -40], [34, -43], [35, -45]],
    A: [86, 40, -20, -56, -58, -60, -54, -52, -48, -36, 14, 62, 88, 97], open: [10, 5, 2, 1, 1, 1, 1, 1, 1, 2, 5, 9, 13, 15],
    fan: [5, 13, -20, -52, -55, -42, -60, -48, -20, -10, -12, -7, -3, 0], head: 'level up level down down down down down down down level level level level', jaw: [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0],
    beard: [0, -1, 1, 2, 2, 1, -3, -2, 1, 2, 1, 0, 0, 0], big: 'bigR bigR bigR bigR maw maw maw maw maw bigR bigR big big big',
  },
  // the shears driven into the earth for a lever, hauled on, and torn up: what they have hold of comes up under him
  uproot: {
    hx: [0, 1, 2, 2, 2, 1, -3, -5, -5, -4, -3, -2, -1, 0], hy: [-2, 1, 6, 9, 9, 7, -2, -5, -4, -2, 0, 1, 0, 0], lean: [20, 28, 38, 32, 29, 24, 10, 3, 2, 8, 14, 20, 24, 26],
    P: [[34, -48], [35, -38], [33, -29], [32, -28], [32, -27], [32, -31], [14, -47], [13, -49], [13, -50], [18, -51], [28, -50], [34, -47], [35, -46], [35, -45]],
    A: [84, 46, 14, 9, 8, 12, 88, 98, 101, 101, 100, 100, 98, 97],   // (torn up as far as his chest and held there: over a man who crouches, under one who jumps) open: [12, 5, 1, 1, 1, 1, 2, 4, 7, 9, 10, 12, 14, 15], gN: [19, 19, 19, 19, 19, 19, 17, 14, 13, 14, 16, 18, 19, 19],
    fan: [4, 8, 12, 22, 24, 18, -8, -16, -10, 2, 6, 4, 1, 0], head: 'up level down down down down up up up level level level level level', jaw: [0, 0, 0, 1, 2, 2, 2, 2, 1, 0, 0, 0, 0, 0],
    beard: [0, -2, 1, 2, 2, 1, -4, -3, 1, 2, 1, 0, 0, 0], big: 'bigR bigR bigR big big big big bigR bigR bigR big big big big', clods: [0, 0, 1, 1, 1, 2, 3, 4, 5, 0, 0, 0, 0, 0],
  },
  // he rears, the boot flung up and the shears laid over his head: he stamps, and a hedge of briar comes up along the floor
  briar: {
    hx: [-1, -3, -5, -6, -6, -3, 3, 4, 4, 3, 2, 1, 0, 0], hy: [1, -1, -4, -6, -6, -3, 6, 7, 5, 4, 3, 2, 1, 0], lean: [24, 16, 8, 3, 2, 14, 38, 42, 38, 35, 32, 29, 27, 26],
    P: [[34, -48], [30, -62], [22, -78], [18, -84], [17, -84], [28, -66], [36, -40], [36, -37], [36, -38], [36, -40], [36, -42], [35, -43], [35, -44], [35, -45]],
    A: [102, 112, 104, 96, 94, 98, 84, 80, 84, 88, 91, 94, 96, 97], open: [10, 5, 2, 2, 2, 3, 10, 12, 9, 10, 12, 13, 14, 15], gN: [19, 18, 17, 17, 17, 17, 17, 17, 18, 19, 19, 19, 19, 19],
    fan: [3, 7, 10, 13, 14, 6, -12, -17, -8, 2, 5, 3, 1, 0], head: 'level up up up up level down down down down level level level level', jaw: [0, 0, 1, 1, 2, 2, 1, 1, 0, 0, 0, 0, 0, 0],
    beard: [0, 1, 2, 2, 1, -2, -4, 3, 2, 1, 0, 0, 0, 0], big: 'bigR bigR bigR bigR bigR big big big big big big big big big',
  },
  hedge: {
    hx: [-1, -4, -6, -7, -7, -7, -7, -6, -3, 0, 1, 0], hy: [1, 3, 5, 6, 5, 6, 5, 4, 3, 5, 4, 1], lean: [20, 12, 6, 4, 4, 4, 4, 6, 18, 36, 38, 30],
    P: [[31, -46], [14, -45], [3, -41], [2, -40], [2, -41], [2, -40], [2, -41], [6, -43], [28, -44], [34, -34], [34, -33], [35, -41]],
    A: [112, 146, 172, 177, 177, 177, 177, 166, 116, 66, 64, 86], open: [9, 4, 2, 2, 2, 2, 2, 3, 12, 8, 7, 12], gN: [19, 16, 14, 14, 14, 14, 14, 15, 18, 19, 19, 19],
    hedge: [0.3, 0.72, 1, 1, 1, 1, 1, 0.8, 0.3, 0, 0, 0], fan: [0, 0, 0, 0, 0, 0, 0, 0, 14, 22, 17, 5], pull: [0.15, 0.4, 0.55, 0.6, 0.6, 0.6, 0.6, 0.45, 0.2, 0, 0, 0],
    head: 'level down down down down down down down level up down level', jaw: [0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 1, 0], beard: [0, 1, 1, 0, 1, 0, 1, 0, -3, 2, 1, 0], big: 'bigR big big big bigR big bigR big big big big big',
  },
  turn: {
    hx: [0, 1, 3, 3, 2, 0], hy: [0, 1, 1, 1, 2, 0], lean: [24, 12, -8, -8, 14, 26], P: [[34, -46], [24, -50], [2, -50], [2, -50], [26, -48], [35, -45]], A: [100, 122, 179, 179, 118, 98], open: [13, 8, 2, 2, 9, 14], gN: [19, 17, 13, 13, 17, 19], fold: [0, 0.4, 1, 1, 0.45, 0],
    fan: [6, 2, 0, 0, -4, 1], head: 'level level level level level level', flip: [0, 1, 1, 0, 0, 0], pull: [0, 0.35, 0.85, 0.85, 0.35, 0], beard: [0, -2, 0, 0, 2, 0], big: 'bigR bigR bigR big big big', look: [-1, -1, -1, 1, 1, 1],
  },
  hurt: {
    hx: [-3, -5, -4, -2, 0], hy: [0, -1, 1, 1, 0], lean: [12, 1, 4, 15, 24], P: [[33, -51], [29, -57], [30, -54], [34, -48], [35, -45]], A: [106, 118, 112, 101, 97], open: [26, 34, 26, 18, 15], gN: [19, 17, 18, 19, 19],
    fan: [9, 16, 10, -5, -1], head: 'up up up level level', jaw: [2, 2, 1, 0, 0], beard: [3, 4, 1, -2, 0], big: 'big big big bigR bigR',
  },
  dodge: {
    hx: [0, 1, 2, 2, 1, -2, -1, 0], hy: [2, 5, 0, -3, -2, 5, 3, 0], lean: [30, 38, 42, 40, 32, 18, 22, 26], P: [[34, -42], [33, -38], [35, -45], [37, -49], [36, -49], [32, -40], [34, -43], [35, -45]], A: [94, 88, 92, 98, 104, 104, 99, 97], open: [10, 5, 4, 5, 8, 12, 14, 15],
    fan: [3, 4, -16, -22, -14, 12, 6, 0], head: 'level down down level up level level level', beard: [0, 1, 4, 5, 3, -2, -1, 0], jaw: [0, 0, 0, 0, 1, 0, 0, 0], big: 'big big bigR bigR bigR big big big', pull: [0.05, 0.12, 0.2, 0.25, 0.15, 0, 0, 0],
  },
  // the man goes first: he looks up at his rose and reaches for it, turns to wood where he stands, and goes down;
  // his roots curl under him, the trellis settles over his back, and one bloom opens
  death: {
    hx: [-2, -4, -5, -4, -3, -1, 1, 2, 3, 3, 3, 3], hy: [0, -2, -1, 2, 7, 12, 17, 21, 24, 26, 26, 26], lean: [14, 3, 1, 6, 18, 32, 47, 60, 71, 79, 82, 82],
    P: [[33, -51], [32, -44], [32, -35], [33, -27], [34, -19], [35, -12], [36, -7], [36, -5], [36, -4], [36, -4], [36, -4], [36, -4]], A: [108, 88, 70, 62, 66, 76, 85, 90, 90, 90, 90, 90], open: [26, 24, 20, 17, 14, 12, 10, 8, 7, 7, 7, 7],
    fan: [8, 14, 12, 6, 0, -9, -24, -43, -64, -84, -96, -98], spread: [1, 1, 1, 1, 1, 0.96, 0.9, 0.82, 0.74, 0.66, 0.6, 0.6], wither: [0, 0, 1, 1, 2, 2, 2, 2, 2, 2, 2, 2],
    head: 'up up up up level level down down down down down down', jaw: [2, 1, 1, 2, 1, 1, 0, 0, 0, 0, 0, 0], beard: [3, 1, 0, 0, -1, -2, -2, -1, 1, 0, 0, 0],
    splay: [0, 0, 0, 1, 2, 4, 6, 8, 9, 9, 9, 9], curl: [0, 0, 0, 0, 0, 0.1, 0.25, 0.45, 0.65, 0.85, 1, 1], big: 'big big bigR bigR big big big big big bigR maw full', rise: [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [-5, -5], [-14, -15], [-18, -20]],
stem: [0, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2], farTo: [null, null, null, null, null, [27, -20], [30, -11], [33, -6], [35, -4], [36, -3], [36, -3], [36, -3]],
  },
};
for (const m of Object.values(T)) for (const k of ['head', 'big']) if (m[k]) m[k] = m[k].split(' ');
const ease = (j) => min(1, max(0, (j - 4) / 4));
function poseOf(f) {
  const j = f.j, a = f.a, p = { hx: 0, hy: 0, tx: 0, ty: 0, lean: 26, br: 0, fan: 0, spread: 1, hedge: 0, head: 'level', hd: 0, flip: 0, jaw: 0, beard: 0, gN: 19, gF: 9, wither: 0, splay: 0, curl: 0, pull: 0, big: 'big', look: 1, rise: [0, 0], fold: 0, stem: 0, ...REST, tips: ROOTS.map(() => [0, 0]), over: {}, bob: [0, 0, 0] };
  const M = T[f.name];
  if (M) {
    for (const q of Object.keys(M)) p[q] = M[q][j];
    const last = M.hx.length - 1, prv = max(0, j - 1), lag = (M.hy[prv] - M.hy[j]); p.bob = [clamp(R(lag * 0.5), -2, 2), clamp(R(lag * 0.7), -2, 2), clamp(R(((M.fan?.[prv] ?? 0) - (M.fan?.[j] ?? 0)) * 0.15), -2, 2)]; void last;
    if (f.name === 'shear') {
      // the roots that run him in: a planted tip stays behind as he goes; the front ones reach and bite first
      const cum = (n) => R(18 * ease(n)), mv = (from, to, up) => { if (j <= from) return [-cum(j), 0]; if (j >= to) return [18 - cum(j), 0]; const t = (j - from) / (to - from); return [lerp(-cum(from), 18 - cum(to), t), up * sin(t * 3.14)]; };
      p.tips = [mv(9, 12, 6), mv(5, 7, 6), mv(4, 6, 7), mv(8, 11, 7), mv(7, 10, 6), mv(4, 7, 8)];
    } else if (f.name === 'briar') {
      if (j === 1) p.tips[5] = [4, 5]; if (j === 2 || j === 5) p.over[5] = KICK.fall; if (j === 3 || j === 4) p.over[5] = j === 3 ? KICK.up : KICK.up.map((q, m) => at(q, 0, m > 2 ? -1 : 0));
      p.boot = j === 3 || j === 4 || j === 2 ? 'up' : 'flat'; if (j >= 6 && j < 10) p.tips[5] = [5, 0]; if (j === 10) p.tips[5] = [3, 4]; if (j === 11) p.tips[5] = [1, 3];
      p.tips[2] = [[0, 0], [1, 3], [3, 7], [4, 10], [4, 9], [3, 6], [2, 0], [2, 0], [2, 0], [1, 2], [0, 0], [0, 0], [0, 0], [0, 0]][j];   // the far one comes up with it
    } else if (f.name === 'uproot') { if (j > 5 && j < 9) p.tips[2] = [1, [3, 5, 2][j - 6]]; if (j === 6 || j === 7) p.tips[5] = [0, [4, 3][j - 6]]; if (p.tips[5][1]) p.boot = 'flat';
    } else if (f.name === 'dodge') {
      // drawn up off the floor and thrown back; down again with the last of the way still in them
      if (j > 1 && j < 6) p.tips = ROOTS.map((q, i) => [[5, 8, 5, 1][j - 2] + (i & 1), [6, 9, 8, 3][j - 2] + (i % 3)]);
      if (j === 6) p.tips = ROOTS.map(() => [0, 0]); if (j === 5) p.tips = p.tips.map((q) => [q[0] - 3, max(0, q[1] - 2)]);
    } else if (f.name === 'hurt' && j < 4) { p.tips[5] = [[-1, 3], [-2, 5], [-1, 2], [0, 0]][j]; p.tips[2] = [0, [4, 7, 3, 0][j]]; }
    else if (f.name === 'turn' && j > 0 && j < 5) p.tips = ROOTS.map((q, i) => [0, ((i + j) & 1) * 4]);
    return p;
  }
  const b = sin(a), b2 = sin(a - 0.9), b3 = sin(a - 1.8);
  if (f.walk) {
    for (let i = 0; i < ROOTS.length; i++) { const ph = (j + GAIT[i]) % 8; p.tips[i] = [f.stride * STEP[ph], LIFT[ph]]; }
    // the crown lurches twice a round as the roots haul; the man gets each lurch a key late, his head a key after that
    const D2 = [0, 1, 2, 0, -1, 1, 2, 0], X2 = [0, 1, 2, 1, 0, -1, 0, 0], g = (A, n) => A[(j - n + 16) % 8];
    p.hy = g(D2, 0); p.hx = g(X2, 0); p.ty = g(D2, 1) - p.hy; p.tx = g(X2, 1) - p.hx; p.hd = g(D2, 2) - g(D2, 1); p.lean = [30, 31, 28, 24, 26, 30, 32, 29][j];
    p.fan = [-3, 0, 4, 6, 2, -1, -4, -5][j]; p.beard = [2, 1, -1, -3, -2, 0, 2, 3][j]; p.P = at(REST.P, [1, 2, 2, 1, -1, -2, -1, 0][j], g(D2, 1)); p.A = [96, 98, 100, 99, 96, 94, 94, 95][j]; p.open = [12, 14, 15, 13, 9, 6, 7, 10][j];
    p.head = j === 2 || j === 3 || j === 4 ? 'up' : 'level';                                             // his eyes go up to his rose
    p.big = j > 1 && j < 6 ? 'big' : 'bigR'; p.bob = [g(D2, 3) - 1, g(D2, 4) - 1, g(D2, 5) - 1];
  } else {
    p.br = R(b); p.fan = R(b2 * 1.4); p.hd = -R(b2 * 0.9); p.beard = b3 * 1.4; p.bob = [R(b2), R(b3), R(sin(a - 2.6))]; p.lean = 26 + R(b2);
    p.open = [15, 17, 19, 20, 17, 9, 5, 11][j % 8]; p.P = at(REST.P, 0, -p.br); p.A = 97 + R(b2);        // the shears work: open, open, and a snip
    p.big = j > 2 && j < 7 ? 'bigR' : 'big';
    p.tips[2] = [[0, 0], [1, 1], [2, 3], [3, 5], [4, 3], [3, 0], [2, 0], [1, 0]][j % 8];                   // one root feels its way over the ground ahead of him
  }
  return p;
}

// ---------------------------------------------------------------- the parts
// the fan: five laths out of the small of his back; each carries its own length of the two battens, nailed to it. To
// make the hedge the laths swing round him on their feet; nothing of it stretches
const FAN = [[171, 43], [186, 50], [201, 51], [216, 47], [231, 40]], MID = 201;
const HB = [[21, -30], [12, -32], [2, -33], [-9, -32], [-21, -30]], HA = [203, 176, 194, 171, 160], BOW = [9, 5, -3, -6, -10];   // the cage: bowed out, crossing, no two ends at a height
const FD = [184, 182, 180, 178, 176], FX = [5, 2.5, 0, -2.5, -5];                                              // the fan folded upright over his hips (he turns under it)
function fanOf(p) {
  const O = [-9 + p.hx + p.tx, -36 + p.hy + p.ty], h = p.hedge;
  const fr = FAN.map(([deg, r], i) => {
    let o = O, d = MID + (deg - MID) * p.spread + p.fan; if (p.fold) { o = mix(o, [FX[i] - 0.5, -37 + p.hy], p.fold); d = lerp(d, FD[i], p.fold); }
    return { o: mix(o, at(HB[i], p.hx + 5, p.hy * 0.5), h), d: lerp(d, HA[i], h), bow: BOW[i] * h, r };
  });
  const pt = (i, r) => { const f = fr[i], u = dir(f.d), q = add(f.o, u, r * (1 - abs(f.bow) * 0.004)), k = f.bow * sin(3.14 * min(1, r / f.r)); return [q[0] - u[1] * k, q[1] + u[0] * k]; };
  const at2 = (deg, r) => { const u = (deg - FAN[0][0]) / 15, off = (n, a) => { const q = pt(n, r), c = dir(fr[n].d), g = r * sin(a / 57.3); return [q[0] - c[1] * -g, q[1] + c[0] * -g]; }; if (u <= 0) return off(0, deg - FAN[0][0]); if (u >= 4) return off(4, deg - FAN[4][0]); const i = floor(u); return mix(pt(i, r), pt(i + 1, r), u - i); };
  return { O, fr, pt, at: at2 };
}
function trellis(st, p, F) {
  const W = WOOD, Wd = dim(WOOD, 1);
  st.part((L) => {
    for (const r of [25, 40]) for (let i = -1; i < 5; i++) {
      if ((r > 38 && i === 3) || p.hedge > 0.5) continue;                                                                      // one batten is gone
      const own = max(0, i), a = FAN[own][0], b = i < 0 ? a - 5 : i === 4 ? a + 5 : FAN[i + 1][0], u = dir(a), v = sub([dir(b)[0] * r, dir(b)[1] * r], [u[0] * r, u[1] * r]), al = v[0] * u[0] + v[1] * u[1], ac = -v[0] * u[1] + v[1] * u[0];
      const d = dir(F.fr[own].d), q = F.pt(own, r); lath(L, [st.P(q), st.P([q[0] + d[0] * al - d[1] * ac, q[1] + d[1] * al + d[0] * ac])], 2.8, Wd);
    }
  }, { sep: W[0] });
  if (p.hedge > 0.5) st.part((L) => {
    // shut, the battens are its hoops: one round his hips that the laths stand on, one aslant about his shoulders
    const hoop = (a, b, sag) => lath(L, spline(st, [a, at(mix(a, b, 0.3), 0, sag), at(mix(a, b, 0.7), 0, sag), b], [1, 1, 1, 1])[0], 3, W);
    hoop(at(F.pt(4, 1), -2, 0), at(F.pt(0, 1), 2, 0), 5); hoop(at(F.pt(4, 21), -1, 0), at(F.pt(0, 27), 1, 0), 3.5);
  }, { sep: W[0] });
  FAN.forEach(([, r], i) => st.part((L) => {
    const s0 = p.hedge > 0.3 ? 0 : 6; lath(L, (p.hedge > 0 ? [0, 0.17, 0.34, 0.5, 0.67, 0.84, 1] : [0, 1]).map((t) => st.P(F.pt(i, lerp(s0, r, t)))), 3.4, W, true);
    for (const q of [25, 40]) if (r > q && !(q > 38 && (i > 3 || p.hedge > 0.5))) { const n = st.P(F.pt(i, q)).map(R); L.rect(n[0] - 1, n[1], 2, 1, W[1]); }
  }, { sep: W[0] }));
}
function rose(st, g, q, flip) { st.part((L) => st.stamp(L, ROSES[g].px, ROSES[g].c, q, flip), { sep: ROSE[0], sepAll: true }); }
const leaf = (st, i, q, flip) => st.part((L) => st.stamp(L, LEAVES[i], [2, 1], q, flip), { sep: LEAF[0] });
function climber(st, p, F) {
  const A = F.at, hx = p.hx + p.tx, hy = p.hy + p.ty, h = p.hedge, [b0, b1, b2] = p.bob, fl = p.look < 0;
  st.part((L) => {
    if (h <= 0.5) {
      cane(st, L, [[-5 + hx, -48 + hy], A(195, 22), A(181, 32), A(190, 40), A(203, 44), A(211, 49)], 2.6);
      cane(st, L, [[-8 + hx, -44 + hy], A(213, 18), A(227, 26), A(219, 36), A(231, 41), A(241, 38)], 2.4);
    } else {
      // shut: the canes are thrown over the bowed laths every way, and loop clear of them; none lies level
      cane(st, L, [F.pt(4, 3), F.pt(3, 10), F.pt(2, 15), F.pt(1, 29), F.pt(0, 38)], 3, { long: 3 });
      cane(st, L, [F.pt(0, 5), F.pt(1, 8), F.pt(2, 9), F.pt(3, 24), F.pt(4, 33)], 2.6, { long: 3 });
      cane(st, L, [F.pt(4, 14), add(F.pt(4, 22), [-5, -3]), add(F.pt(4, 32), [-3, -7]), F.pt(3, 41), F.pt(2, 38), F.pt(1, 44)], 2.4, { long: 3 });
      cane(st, L, [F.pt(1, 15), F.pt(0, 16), add(F.pt(0, 22), [5, -1]), add(F.pt(0, 33), [3, -4]), F.pt(1, 38)], 2.4, { long: 3 });
      for (const [i, sd, rs] of [[0, 1, [6, 27]], [4, -1, [10, 31]]]) for (const r of rs) { const q = st.P(F.pt(i, r)); for (let m = 1; m < 6; m++) { const x = R(q[0] + sd * (m + 0.6)), y = R(q[1] - m * 0.7); L.px(x, y, B3.thorn[m < 3 ? 1 : m < 5 ? 2 : 3]); if (m < 4) L.px(x, y + 1, B3.thorn[1]); } }
    }
  }, { sep: CANE[0] });
  if (h > 0.5) for (const [i, d, r] of [[0, 230, 7], [1, 206, 22], [2, 222, 38], [0, 178, 10], [1, 192, 40]]) leaf(st, i, A(d, r), i === 1);
  leaf(st, 0, A(175, 38)); leaf(st, 1, A(204, 38)); leaf(st, 2, A(236, 30)); leaf(st, 0, A(198, 54), true);
  const side = p.look > 0 && p.big !== 'big' || fl, cg = h > 0.5, SP = cg ? [[186, 11], [228, 33], [198, 31], [176, 41], [214, 21]] : [[241, 38], [215, 46], [223, 25], [171, 44], [187, 46]], B = (n) => A(...SP[n]);   // in the cage the blooms sit low and to the side, the great one on its shoulder
  rose(st, 'cup', at(B(0), 0, b2), !side || fl); rose(st, side ? 'midR' : 'mid', at(B(1), 0, b1), fl); if (!cg) rose(st, side ? 'midR' : 'mid', at(B(2), 0, b1), side ? fl : true); rose(st, 'bud', at(B(3), 0, b2), fl);
  const q = at(B(4), (side ? (fl ? -1 : 1) : 0) + p.rise[0], b0 + p.rise[1]);
  if (p.rise[1]) st.part((L) => cane(st, L, [A(196, 30), at(A(192, 38), p.rise[0] * 0.5, p.rise[1] * 0.4), at(q, -1, 7), at(q, 0, 2)], 2.8), { sep: CANE[0] });   // the last bloom climbs up out of the heap
  rose(st, p.big, q, fl);
  return q;
}
// where each root runs in this pose (world points)
function pathOf(q, i, p) {
  if (p.over[i]) return p.over[i].map(([x, y]) => [x + p.hx * 0.5, y + p.hy * 0.3]);
  const n = q.p.length, [dx, up] = p.tips[i];
  return q.p.map(([x, y], m) => {
    const g = m < 2 ? 0 : min(1, (m - 1) / (n - 3)), lf = m < 2 ? 0 : m === 2 ? 0.5 : m === 3 ? 0.9 : 1, end = m === n - 1 && !q.boot;
    let X = x + lerp(p.hx, dx, g), Y = y + p.hy * (1 - g) - up * lf;
    X -= p.pull * (m < 2 ? 0 : q.sg * min(18, abs(x + 2)) * g * 0.9);
    if (m > 1) X += q.sg * p.splay * (m === 2 ? 1 : 0.8);
    if (p.curl) { if (m >= n - 2) X -= q.sg * 9 * p.curl; if (m === n - 2) Y -= 2 * p.curl; if (end) { X -= q.sg * 9 * p.curl; Y -= 6 * p.curl; } if (m === 2) Y -= 5 * p.curl; }
    if (end && up) { X -= q.sg * up * 0.35; Y -= up * 0.35; }                                              // the end curls as it comes up off the floor
    return [X, min(q.boot && m === n - 1 ? -5 : -1, Y)];
  });
}
function roots(st, p, far) {
  const W0 = p.wither > 1, Rp = far ? ROOTF : W0 ? dim(ROOT, 1) : ROOT;
  ROOTS.forEach((q, i) => {
    if (!!q.far !== far) return; const up = p.tips[i][1], W = pathOf(q, i, p), kicked = !!p.over[i];
    st.part((L) => {
      root(st, L, W, q.w, Rp, q.sd);
      const kn = W[2], sn = W[3], hair = (c, n, d) => { const e = st.P(c).map(R); for (let m = 0; m < n; m++) L.px(e[0] + R(m * d), e[1] + m, Rp[m < n - 1 ? 2 : 3]); }, dn = (c) => [c[0], min(-1, c[1])];
      if (!q.boot && p.curl < 0.4) { root(st, L, [mix(kn, sn, 0.5), at(mix(kn, sn, 0.8), q.sd & 1 ? 5 : -5, 1), at(sn, q.sd & 1 ? 8 : -7, 5 - up * 0.3)].map(dn), [2.4, 1.8, 1.2], dim(Rp, 1), q.sd + 1); }
      if (!far) {
        // a thinner root wound round it from the crown down, over and under
        const o = q.sd & 1 ? -1 : 1, Q = [at(W[1], 3 * o, -1), at(mix(W[1], kn, 0.55), -3.4 * o, 0), at(kn, 1.5 * o, 1), at(mix(kn, sn, 0.6), 3 * o, 0)];
        if (q.boot) Q.push(at(sn, 5, 2), at(W[4], 9, 1), [W[4][0] + 14, min(-1, W[4][1] + 4)]); else Q.push(at(sn, -1.5 * o, 1));
        root(st, L, Q.map(dn), [3, 3, 2.8, 2.6, 2.2, 1.8, 1.2].slice(0, Q.length), Rp, q.sd + 5, { plain: true });
        if (p.curl < 0.4) { hair(at(kn, -3, 2), 6, -0.4); hair(at(mix(W[1], kn, 0.5), 1, 3), 7, 0.25); }
        if (!q.boot && p.curl < 0.4) root(st, L, [mix(kn, sn, 0.7), at(sn, 3, 3 - up * 0.4), at(sn, 9, 6 - up * 0.6)].map(dn), [3, 2.4, 1.4], Rp, q.sd + 2);
        if (q.boot) { const B = kicked && p.boot === 'up' ? BOOTUP : BOOT; st.stamp(L, B.px, B.pivot, at(W[4], 0, B === BOOT ? 5 : 0)); } else if (up < 2) clod(L, ...st.P(at(W[4], -2, 0)), 5, 2);
      }
    }, { sep: far ? ROOT[0] : ROOT[1] });
  });
}
// the crown: where he stops and the roots begin, the earth still packed in it, thread-roots hanging under it
function crown(st, p) {
  const c = [-3 + p.hx, -36 + p.hy];
  st.part((L) => {
    if (p.hy < 12) for (const [x, y, q, l] of [[-9, 6, -2, 9], [2, 7, 1, 8]]) root(st, L, [at(c, x, y - 4), at(c, x + q, y + l * 0.5), at(c, x + q * 0.4, y + l)], [2.6, 2, 1.2], ROOTF, x + 12);
    st.form(L, [at(c, -11, -3), at(c, 10, -3), at(c, 13, 4), at(c, 9, 8), at(c, 5, 6), at(c, 1, 8), at(c, -4, 6), at(c, -7, 10), at(c, -12, 8), at(c, -14, 3)], dim(ROOT, 1), { bevel: 5, base: 0.42, contrast: 0.5 });
    for (const [x, y, w] of [[-8, 6, 5], [0, 5, 5]]) { const q = st.P(at(c, x, y)).map(R); L.rect(q[0], q[1], w, 3, DIRT[1]); L.rect(q[0], q[1], w - 1, 1, DIRT[3]); L.rect(q[0] + 1, q[1] + 1, w - 2, 1, DIRT[2]); }
  }, { sep: ROOT[0] });
}
const waist = (p) => [-3 + p.hx + p.tx, -38 + p.hy + p.ty];
const spine = (st, p) => joint(st.P(waist(p)), 180 - p.lean, 2);
function trunk(st, p, J) {
  const w = waist(p), br = p.br, sw = clamp(p.bob[0], -1, 1), low = min(0, 14 - p.hy * 0.4 - 14);
  // the smock's skirt, torn by what came down through it, brown with earth at the hem
  st.part((L) => {
    const hy = (y) => max(4, y + low), y0 = st.P(at(w, 0, 9 + low))[1];
    drape(L, [at(w, -9, 0), at(w, -4, 1), at(w, 2, 1), at(w, 8, 0)].map(st.P), [at(w, -15 + sw, hy(12)), at(w, -8 + sw, hy(16)), at(w, 1 + sw, hy(12)), at(w, 12, hy(8))].map(st.P), LINEN, { folds: 5, depth: 0.42, rag: 6, seed: 5 });
    for (let y = floor(y0); y < L.h; y++) for (let x = 0; x < L.w; x++) { const c = L.d[y * L.w + x]; if (!(c >>> 24)) continue; const n = LINEN.indexOf(c); if (n >= 0 && (y - y0 > 2 || (x + y) % 5 < 3)) L.px(x, y, DIRT[min(4, n + 1)]); }
  }, { sep: LINEN[0] });
  st.part((L) => {
    sculpt(L, J.pts([[-3, -8], [4, -9.6], [11, -11 - br * 0.4], [18, -11.4 - br * 0.5], [23, -8.6], [26, -3], [25, 4], [19, 7.4], [11, 7.8], [3, 7.6], [-3, 7.6]]), LINEN, { bevel: 4, base: 0.48, contrast: 0.42, dome: 0.2, fn: (x, y, v) => {
      const [s, t] = J.st(x, y), fold = (t * 0.9 + s * 0.5 + 40) % 7;                  // creases dragged from the shoulder down to the belt
      return t < 3 && s < 20 ? v + (fold < 1.2 ? -0.24 : fold < 2.6 ? 0.1 : 0) : v;
    } });
    // the wounds the rose came out of: the cloth torn round them, black-red
    for (const [s, t] of [[17, -9.4], [9, -9]]) { const q = J.at(s, t).map(R); L.rect(q[0], q[1] - 1, 3, 2, ROSE[1]); L.rect(q[0] - 1, q[1], 3, 2, ROSE[1]); L.rect(q[0], q[1], 2, 1, ROSE[2]); L.rect(q[0], q[1] + 2, 1, 3, ROSE[2]); }
    // twine: he is tied to it as a pear tree is tied to a wall
    for (const s of [10, 20]) ribbon(L, [J.at(s + 1.5, -11), J.at(s - 0.5, -4), J.at(s, 4)], [1.8, 1.8, 1.8], (q) => TWINE[q > 0 ? 2 : 4]);
  }, { sep: LINEN[0] });
  // the leather apron: bib, strap, skirt
  const Ja = joint(st.P(w), clamp(p.lean * 0.12, 0, 9), 3), ln = p.hy > 12 ? max(0.45, 1 - (p.hy - 12) * 0.045) : 1;
  st.part((L) => {
    sculpt(L, J.pts([[20, 1.6], [19.4, 6.6], [11, 8.6], [2, 8.6], [-3, 8.8], [-3, -1], [3, -0.6], [11, 0.2]]), HIDE, { bevel: 2.4, base: 0.56, contrast: 0.4 });
    ribbon(L, [J.at(19, 3.4), J.at(22.4, 1), J.at(23, -2)], [2, 2, 2], () => HIDE[4]);
    sculpt(L, Ja.pts([[1, 2], [0, -10], [7, -12.5], [11, -11], [9, -9], [13.6, -6], [10, -3], [12, 0], [9, 2]].map(([s, t]) => [s * ln, t])), HIDE, { bevel: 2.4, base: 0.5, contrast: 0.42 });
  }, { sep: HIDE[0] });
  st.part((L) => { st.stamp(L, TROWEL, [1, 0], at(w, 6 + sw, 3)); }, { sep: HIDE[0] });
  // the belt: one dark band right round him, the shirt above it and the roots below
  st.part((L) => {
    ribbon(L, [at(w, -12, -1), at(w, -5, 1), at(w, 4, 1), at(w, 12, -1)].map(st.P), [4.6, 4.6, 4.6, 4.6], (s) => HIDE[s > 0.45 ? 0 : s > -0.4 ? 1 : 3]);
    const b = st.P(at(w, 3, 1)).map(R); L.rect(b[0] - 1, b[1] - 2, 4, 4, BRASS[4]); L.rect(b[0], b[1] - 1, 2, 2, HIDE[0]); L.rect(b[0] - 1, b[1] - 2, 3, 1, BRASS[5]);
    st.stamp(L, POUCH, [3, 4], at(w, -4, 1 + (sw > 0 ? 1 : 0)));
  }, { sep: HIDE[0] });
}
const nape = (st, J, p) => { const q = J.at(23, 6); return [q[0] - st.frame.ox + 1, q[1] - st.frame.oy + p.hd]; };
function neck(st, J, n, p) {
  const Sk = SKINS[p.wither];
  st.part((L) => {
    st.limb(L, at(n, -6, 4), at(n, 3, -2), 3.6, 3, dim(Sk, 1), { belly: 0, base: 0.56 });
    const c = st.P(at(n, -1, 1)).map(R); L.rect(c[0], c[1], 3, 1, Sk[1]); L.rect(c[0] - 2, c[1] + 2, 4, 1, Sk[1]);   // the cords of his neck
    sculpt(L, J.pts([[20, 5], [22, 8.4], [25.6, 6], [26.4, 1], [24, -2], [23, 2]]), LINEN, { bevel: 1.6, base: 0.6 });
  }, { sep: Sk[0] });
}
function face(st, n, p) {
  const H = HEADS[p.wither][p.head], sg = p.flip ? -1 : 1, g = sway((p.head === 'up' ? BEARDSUP : BEARDS)[p.wither], p.beard * sg), jw = p.jaw, ch = at(n, sg * (H.chin[0] - H.pivot[0]), H.chin[1] - H.pivot[1] + jw);
  st.part((L) => {
    st.stamp(L, g, [(g.shift || 0), 0], ch, !!p.flip); st.stamp(L, H.img, H.pivot, n, !!p.flip);
    if (jw) { const m = st.P(at(n, sg * (H.mouth[0] - H.pivot[0]), H.mouth[1] - H.pivot[1])).map(R), x = p.flip ? m[0] - 3 : m[0]; L.rect(x, m[1], 4, jw + 1, SKINS[0][0]); L.px(p.flip ? x + 1 : x + 2, m[1], D.bone[4]); L.px(p.flip ? x : x + 3, m[1], D.bone[4]); if (jw > 1) L.rect(x + 1, m[1] + jw, 2, 1, D.skinR[2]); }
  }, { sep: WHITE[0] });
}
const UA = 13, FA = 14.5;
function arm(st, s, h, far, p, anch, bend = 1) {
  const q = ikp(s, h, UA, FA, bend), Lp = far ? LINENF : LINEN, S0 = SKINS[p.wither], Sk = far ? dim(S0, 1) : S0; h = q.end;
  st.part((L) => {
    st.limb(L, q.mid, h, 3.4, 2.6, Sk, { belly: 0.22, base: far ? 0.5 : 0.66, contrast: 0.42 });
    if (!far) {
      // the cane sewn through his forearm: over it, under it, over it, a bead of blood where it goes in
      const A = q.mid, u = sub(h, A), l = len(u), m = [-u[1] / l, u[0] / l];
      for (const [t0, t1] of [[0.16, 0.52], [0.62, 0.98]]) {
        const a = st.P(add(add(A, u, t0), m, -3.4)).map(R), b = st.P(add(add(A, u, t1), m, 1.6)).map(R), n = max(abs(b[0] - a[0]), abs(b[1] - a[1])) || 1;
        for (let i = 0; i <= n; i++) { const x = R(lerp(a[0], b[0], i / n)), y = R(lerp(a[1], b[1], i / n)); L.px(x, y, CANE[i < n * 0.5 ? 4 : 3]); L.px(x, y + 1, CANE[1]); }
        L.rect(a[0], a[1] - 2, 1, 2, B3.thorn[2]); L.rect(b[0], b[1], 2, 1, ROSE[3]); L.px(b[0], b[1] + 1, ROSE[2]);
      }
    }
  }, { sep: Sk[0] });
  st.part((L) => {
    const Js = joint(st.P(s), angOf(s, q.mid), 3);
    st.limb(L, s, q.mid, 3.7, 3.5, Lp, { belly: 0.16, base: far ? 0.46 : 0.66, contrast: 0.5, fn: (x, y, v) => { const [a, t] = Js.st(x, y); return a > 5.4 && a < 6.8 && t > -2.6 || a > 8.6 && a < 9.8 && t < 1.8 ? v - 0.26 : v; } });
    const J = joint(st.P(q.mid), angOf(q.mid, h), 3); sculpt(L, J.pts([[-1.8, -3.9], [1.6, -3.9], [1.6, 3.9], [-1.8, 3.9]]), Lp, { bevel: 1.4, base: 0.72, contrast: 0.4 });   // the sleeve rolled at the elbow
  }, { sep: Lp[0] });
  if (!far && anch) anch.arm = q.mid;
  return h;
}
// the long shears: two ash handles set wide of the blades, a rusted pin, two worn blades. Each half is one rigid
// piece: the blade that rises is the handle that drops
const HL = 20, BL = 31, SET = 7;
function shearsAt(p) {
  const A = p.A, P = p.P, hU = dir(A + p.open + SET), hD = dir(A - p.open - SET);
  return { P, up: A + p.open, dn: A - p.open, hN: add(P, hU, -p.gN), hF: add(P, hD, -p.gF), tipU: add(P, dir(A + p.open), BL), tipD: add(P, dir(A - p.open), BL) };
}
function halfShear(st, S, a, k, dark) {   // k: which side of the blade is its edge
  const J = joint(st.P(S.P), a, 1), H = joint(st.P(S.P), a + SET * k, 1), Wd = dark ? dim(ASH, 1) : ASH, Sp = dark ? dim(STEEL, 1) : STEEL;
  st.part((L) => {
    // the handle, thicker to its end, a collar of iron
    ribbon(L, [H.at(-HL - 2), H.at(-12), H.at(-5)], [3.8, 3.2, 3], (s, u, x, y, nx, ny) => { const l = (nx * LIGHT[0] + ny * LIGHT[1]) * s; return Wd[l > 0.2 ? 4 : l < -0.2 ? 1 : 3]; });
    ribbon(L, [H.at(-7), H.at(-2), J.at(2)], [3.6, 4, 5], (s, u, x, y, nx, ny) => { const l = (nx * LIGHT[0] + ny * LIGHT[1]) * s; return Sp[l > 0.2 ? 4 : l < -0.2 ? 1 : 2]; });
    // the blade: a broad heel, a straight ground edge inside, the back curving in to the point
    const pts = [[0, -2.4 * k], [3, -4.4 * k], [10, -4.6 * k], [19, -3.8 * k], [26, -2.2 * k], [BL, 0.6 * k], [24, 0.8 * k], [3, 1 * k], [0, 2 * k]], m = new Img(L.w, L.h); m.poly(J.pts(pts), 0xffffffff);
    const b = m.bounds(); if (b) for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
      if (!m.a(x, y)) continue; const [s, t] = J.st(x, y), q = t * k;   // q: from the back (negative) to the edge
      let i = q > -0.6 ? 6 : q > -1.7 ? 3 : q > -3.4 ? 5 : 3; if (i === 5 && (s + q * 2) % 11 < 3) i = 4; if (s < 7 && i < 5 && hash(floor(s / 2), floor(q), 5) > 0.55) { L.px(x, y, ZB.rust[1]); continue; } if (i === 6 && (floor(s) === 13 || floor(s) === 21)) i = 4;
      L.px(x, y, Sp[i]);
    }
  }, { sep: STEEL[0] });
}
// clods thrown up by a blow on the floor: shaped, three to six pixels wide, on arcs of their own
function clods(st, c, t, n = 6) {
  if (t <= 0) return; st.part((L) => { for (let i = 0; i < n; i++) { const vx = (i - (n - 1) / 2) * 5.5, x = c[0] + vx * t, y = c[1] - (13 + (i * 7) % 9) * t + 15 * t * t; if (y > -1) continue; const q = st.P([x, y]).map(R), w = 3 + (i % 3); L.rect(q[0], q[1] - 1, w, 3, DIRT[2]); L.rect(q[0], q[1] - 1, w - 1, 1, DIRT[4]); L.rect(q[0] + 1, q[1] + 1, w - 1, 1, DIRT[1]); } });
}

export function draw(k, f, prev) {
  const st = stage(k, f), p = poseOf(f), F = fanOf(p), J = spine(st, p), anch = {}, name = f.name, j = f.j, fore = p.hedge > 0.5 || (name === 'death' && j >= 7);
  const W = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy], sN = W(J.at(18.8, -4.7)), sF = W(J.at(22.8, 3.4)); let big;
  if (p.stem) p.nearTo = F.at(182, 27);                                                                  // his hand on the rose's stem: it goes where the cage goes
  // his arms keep their length: the shears are held no farther off than both hands can hold them
  for (let i = 0; i < 4; i++) for (const [s, h, free] of [[sN, shearsAt(p).hN, p.nearTo], [sF, shearsAt(p).hF, p.farTo]]) { const d = len(sub(h, s)), e = d - (UA + FA - 0.6); if (!free && e > 0) p.P = add(p.P, sub(s, h), e / d); }
  const S = shearsAt(p);
  if (!fore) { trellis(st, p, F); big = climber(st, p, F); }
  roots(st, p, true);
  const hF = arm(st, sF, p.farTo || S.hF, true, p);
  crown(st, p); roots(st, p, false); trunk(st, p, J);
  const n = nape(st, J, p); neck(st, J, n, p);
  if (name === 'uproot' && j > 1 && j < 6) st.part((L) => { const q = st.P([32, 0]).map(R); L.rect(q[0] - 6, q[1] - 3, 13, 3, DIRT[2]); L.rect(q[0] - 4, q[1] - 4 - (j > 3 ? 1 : 0), 8, 2, DIRT[3]); L.rect(q[0] - 2, q[1] - 5 - (j > 4 ? 2 : 0), 5, 1, DIRT[4]); });
  halfShear(st, S, S.dn, -1, true); halfShear(st, S, S.up, 1, false);
  st.part((L) => { const q = st.P(S.P).map(R); L.rect(q[0] - 1, q[1] - 1, 3, 3, ZB.rust[2]); L.rect(q[0] - 1, q[1] - 1, 2, 1, ZB.rust[4]); });
  const Hs = HANDS[p.wither];
  st.part((L) => st.stamp(L, p.farTo ? Hs.openF : Hs.gripF, [3, 3], hF), { sep: SKINS[p.wither][0] });
  face(st, n, p);
  const hN = arm(st, sN, p.nearTo || S.hN, false, p, anch, p.stem ? -1 : 1);
  st.part((L) => st.stamp(L, p.nearTo && p.stem < 2 ? Hs.open : Hs.grip, [3, 3], hN), { sep: SKINS[p.wither][0] });
  if (process.env.DEBUG14) { const d = (a, b) => len(sub(a, b)); if (!p.nearTo && d(hN, S.hN) > 1.5) console.log(name, j, 'near hand off by', d(hN, S.hN).toFixed(1)); if (!p.farTo && d(hF, S.hF) > 1.5) console.log(name, j, 'far hand off by', d(hF, S.hF).toFixed(1)); }
  if (p.hedge > 0.5) {
    // the man is in the cage's shadow: two steps down
    const m = new Map(); for (const Rp of [WHITE, LINEN, SKINS[0]]) Rp.forEach((c, i) => m.set(c, Rp[max(0, i - 2)])); const I = st.frame.img, y1 = R(st.P([0, -34 + p.hy])[1]);
    for (let y = 0; y < y1; y++) for (let x = 0; x < I.w; x++) { const c = m.get(I.d[y * I.w + x]); if (c !== undefined) I.d[y * I.w + x] = c; }
  }
  if (fore) { trellis(st, p, F); big = climber(st, p, F); }
  if (p.hedge > 0.5) {
    // the dark between two laths, and his eye burning in it
    const e = st.P(at(n, 9, -4)).map(R); st.part((L) => { L.rect(e[0] - 3, e[1] - 2, 7, 5, SKINS[0][0]); L.rect(e[0] - 2, e[1] - 3, 5, 1, SKINS[0][0]); L.rect(e[0] - 2, e[1] - 2, 5, 1, WHITE[2]); L.rect(e[0], e[1], 2, 1, EYE[3]); L.px(e[0] + 1, e[1], EYE[4]); L.rect(e[0] - 2, e[1] + 2, 3, 1, SKINS[0][2]); });
  }
  // ---- the blows
  const p0 = prev && prev.name === name ? poseOf(prev) : p, ax = dir(p.A);
  // the way a point of the shears went since the key before (turn: how far off the axis it lies; r: how far out), for
  // the smear: it starts where the steel was, lies on its path and ends on the steel
  const way = (off0, off1, r, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, P = mix(at(p0.P, -(f.adv || 0), 0), p.P, t); return st.P(add(P, dir(lerp(p0.A + off0, p.A + off1, t)), r)); });

  if (name === 'shear') {
    if (j === 6) for (const sd of [1, -1]) {
      // behind each blade as it shuts, a slim crescent of light off its point, along the way it came
      const bow = (r, back, n = 12) => Array.from({ length: n + 1 }, (_, i) => st.P(add(S.P, dir(p.A + (p.open + lerp(back, 0, i / n)) * sd), r))), e = bow(BL - 2, 36);
      st.part((L) => { smear(L, e, 5, ARCS, { side: sd, hard: true }); }, { sep: STEEL[0] });   // a step darker than the blades: they part at the points
    }
    if (j === 7) st.part((L) => { const q = st.P(add(S.P, ax, BL)).map(R); L.rect(q[0], q[1] - 5, 1, 3, SMEAR[2]); L.rect(q[0], q[1] + 3, 1, 3, SMEAR[2]); L.rect(q[0] + 2, q[1], 4, 1, SMEAR[3]); L.rect(q[0] + 1, q[1] - 3, 2, 1, SMEAR[3]); L.rect(q[0] + 1, q[1] + 3, 2, 1, SMEAR[3]); });
    if (f.live) { st.hit(add(S.P, ax, j === 6 ? 1 : 6), add(S.P, ax, BL - 5), j === 6 ? 8 : 5); cutTo(st, f, { top: -62, low: -36, far: 87 }); } else st.aim(j < 6 ? S.tipU : add(S.P, ax, BL));
  } else if (name === 'uproot') {
    if (j === 6 || j === 7) { const a = way(0, 0, BL - 4, 14); st.part((L) => smear(L, a, 5, SMEAR, { side: -1, hard: true })); }
    clods(st, [34, -3], [0, 0, 0, 0, 0, 0, 0.35, 0.75, 1.15][j] || 0);
    if (f.live) { st.hit(add(S.P, ax, 8), add(S.P, ax, BL - 4), 5); cutTo(st, f, { top: -60, low: -36, near: 27, far: 45 }); } else st.aim(j < 6 ? S.P : S.tipU);
  } else if (name === 'briar') {
    const b = pathOf(ROOTS[5], 5, p)[4];
    const fell = [[39, -31], [38, -22], [35.5, -13], [b[0] + 9, b[1] + 1]];                               // the way the toe of the boot came down
    if (j === 6) st.part((L) => smear(L, spline(st, fell, [1, 1, 1, 1])[0], 4.4, SOIL, { side: 1, hard: true }));
    clods(st, at(b, 4, 3), [0, 0, 0, 0, 0, 0, 0.3, 0.7, 1.1][j] || 0, 5);
    if (j === 6) { st.hit(fell[1], fell[3], 3); }
    if (j === 6 || j === 7) st.hit(at(b, 1, -2), at(b, 6, -1), 7); else st.aim(j < 6 ? at(b, 4, -2) : at(b, 6, -2));
  } else if (name === 'seed') {
    if (j === 6) st.part((L) => { const q = st.P(at(big, 8, 1)).map(R); L.rect(q[0], q[1] - 1, 5, 2, ROSE[4]); L.rect(q[0] + 1, q[1] - 5, 2, 2, ROSE[4]); L.rect(q[0] + 1, q[1] + 4, 2, 2, ROSE[3]); L.rect(q[0] + 6, q[1] - 3, 3, 1, BRASS[5]); L.rect(q[0] + 6, q[1] + 3, 3, 1, BRASS[5]); });
    if (j < 8) st.hit(at(big, -7, 4), at(big, -1, 0), 5); st.aim(at(big, 6, 0));                                        // the blow is the bloom's own lunge
  } else st.aim(S.tipU);
  Object.assign(anch, { tendA: F.at(236, 40), tendB: F.pt(0, 43), twine: W(J.at(22, -10)), twine2: W(J.at(12, -11)), rose: big });
  const H = HEADS_PX[p.head], top = min(n[1] - H.pivot[1] + 1, -8), x0 = min(p.hx - 15, n[0] - 12), x1 = max(p.hx + 13, n[0] + 8);
  return st.done({ body: [x0, top, x1 - x0, -top], anch, keep: (c) => KEEP.has(c) });
}

// ---------------------------------------------------------------- what the rose throws, and what comes up out of the floor
export function props(atlas, k) {
  const inPal = new Set(); (function walk(o) { for (const v of Object.values(o)) { if (typeof v === 'number') inPal.add(v); else if (v && typeof v === 'object') walk(v); } })(PAL);
  const frame = (name, paint, oy = 0) => { const st = stage(k, { live: 0 }); paint(st); const d = st.done({ keep: (c) => KEEP.has(c) }), I = d.F.img; for (let n = 0; n < I.d.length; n++) if (I.d[n] && !inPal.has(I.d[n])) I.d[n] = PAL.INK; atlas.add(name, I, { ox: d.F.ox, oy: d.F.oy + oy }); };
  // a rose hip, black-red, its crown of hooks before it and its beard of fibres behind (it flies to the right)
  const HP = { ...RS, t: B3.thorn[2], T: B3.thorn[3], v: B3.thorn[1] };
  const HIPS = [`
    ..........t...
    .....3443.vtT.
    h.g.344554vt..
    .jhh2344454tTT
    g..h1233443vt.
    ....11233.vtT.
    ......11..t...`, `
    .........t....
    h....3443vtT..
    .jg.344554vt..
    ..hh2344454tTT
    .gh.1233443vt.
    j...11233vtT..
    ......11.t....`, `
    ..........tT..
    ..g..3443vt...
    jh.h344554vtT.
    ..gh2344454tT.
    .h..1233443vtT
    ....11233.vt..
    ......11...tT.`];
  HIPS.forEach((px, i) => frame('shot' + i, (st) => st.part((L) => st.stamp(L, grid(rows(px), HP), [8, 3], [0, -40])), -40));
  // what the shears have hold of: a hand of roots up out of the floor. It opens, shuts, and goes under
  const claw = (h, open, sink = 0) => (st) => {
    const y = (v) => min(1, v + sink);
    for (const [far, x, o] of [[1, -5, -0.6], [1, 6, 0.75], [0, -10, -1], [0, 0, 0.12], [0, 10, 1]]) st.part((L) => {
      const H = h * (far ? 0.86 : 1 - abs(o) * 0.12), tip = [x + o * open * 15 - (1 - open) * x * 0.7, y(-H)], knee = [x + o * (7 + open * 3), y(-H * 0.52)];
      root(st, L, [[x * 0.6, 3], [x + o * 3, y(-H * 0.2)], knee, [mix(knee, tip, 0.6)[0] + o * 2, y(-H * 0.8)], tip], [7.4, 6.6, 5, 3.6, 1.6], far ? ROOTF : ROOT, 3 + R(x + 11));
    }, { sep: far ? ROOT[0] : ROOT[1] });
    st.part((L) => { for (const [x, w, d] of [[-15, 6, 0], [-7, 7, 1], [2, 7, 0], [10, 6, 1]]) { const c = st.P([x, 0]).map(R); L.rect(c[0], c[1] - 3 - d, w, 4 + d, DIRT[1]); L.rect(c[0], c[1] - 3 - d, w - 1, 2, DIRT[3]); L.rect(c[0] + 1, c[1] - 4 - d, w - 3, 1, DIRT[4]); } });
  };
  frame('claw0', claw(14, 0.2)); frame('claw1', claw(34, 1)); frame('claw2', claw(40, 0.75)); frame('claw3', claw(36, 0)); frame('claw4', claw(18, 0, 4));
  // the briar hedge: loops of thorned cane up out of the floor, a bud at the head of it
  const briar = (h, w, dead, bud) => (st) => {
    const Q = (l) => l.map(([x, y]) => [x * w, min(2, -y * h)]);
    st.part((L) => cane(st, L, Q([[6, -0.04], [9, 0.3], [4, 0.6], [-3, 0.68], [-8, 0.4], [-9, 0]]), 2.6, { every: 5, long: 3, dead, floor: st.P([0, -5])[1] }), { sep: CANE[0] });
    st.part((L) => cane(st, L, Q([[-4, -0.04], [-9, 0.34], [-3, 0.7], [4, 0.94], [8, 0.8]]), 3, { every: 5, long: 3, dead, floor: st.P([0, -5])[1] }), { sep: CANE[0] });
    st.part((L) => cane(st, L, Q([[2, -0.04], [0, 0.3], [6, 0.5], [10, 0.34], [11, 0]]), 2.4, { every: 6, long: 3, dead, floor: st.P([0, -5])[1] }), { sep: CANE[0] });
    if (h > 18 && !dead) { leaf(st, 0, Q([[-8, 0.44]])[0], true); leaf(st, 2, Q([[7, 0.52]])[0]); }
    if (bud) rose(st, bud, Q([[8.5, 0.8]])[0]);
    st.part((L) => { for (const [x, q] of [[-10, 5], [-3, 6], [5, 6]]) { const c = st.P([x, 0]).map(R); L.rect(c[0], c[1] - 2, q, 3, DIRT[1]); L.rect(c[0], c[1] - 2, q - 1, 1, DIRT[3]); } });
    // a thorn whose foot a bloom or a leaf has covered goes too: every one left is rooted on its cane
    const I = st.frame.img, TH = new Set(B3.thorn), CN = new Set([...CANE, ...Z.stem]);
    for (let pass = 0; pass < 3; pass++) for (let y = 1; y < I.h - 1; y++) for (let x = 1; x < I.w - 1; x++) { if (!TH.has(I.get(x, y))) continue; let hold = 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { const c = I.get(x + u, y + v); if ((u || v) && (TH.has(c) || CN.has(c))) hold++; } if (!hold) I.px(x, y, 0); }
  };
  frame('cane0', briar(12, 0.6, 0, null)); frame('cane1', briar(25, 0.85, 0, 'bud')); frame('cane2', briar(33, 1, 0, 'cup')); frame('cane3', briar(31, 1.08, 0, 'cup')); frame('cane4', briar(18, 1, 1, null));
}

// The Menagerie scenery, FLOOR builder (sf_), part c: the yard's furniture: horn, crate, lamp, bath, dove post, bin, tether, stake
// (the roster is in _scenery_a.mjs).
import { mk, item, shape, cy, cH, bx, ba, fl, timber, boards, nail, pole, stick, staves, hoop, wheel, rope, cord, link, chainPath, stalks, truss, heap,
  claws, gnaw, strap, ring, grit, water, paint, over, under, shift, on, grid, H, cl, T, up, dn, cylTone, E, Z, lerp,
  OK, WD, I, HL, LS, DP, CP, CPP, GD, BZ, GR, RED, OCH, SW, RU, DT, RB, GB, FC, BT, LE, GV, WT, MS, EA, BK, ST, MB, FL } from './_scenery_kit.mjs';
const GRS = E.grass, GG = E.glassG;

// 18 the ring horn on its stand: a long straight brass horn with a flared bell, a dull red pennon with the Chimera's ochre device hung
// from it, resting in the fork of a turned three-legged stand
const hornStand = () => mk(46, 56, (img) => {
  const yb = 55, cx = 16, hy = yb - 44;
  // the stand: three splayed legs (two seen spread, one toward us), a turned shaft, a forked rest at the top
  for (const [ex, c] of [[4, 1], [28, 2]]) stick(img, cx + (ex < cx ? -1 : 1), yb - 12, ex, yb, 2, OK, c);
  stick(img, cx, yb - 10, cx - 1, yb, 2, OK, 2);
  shape(img, (s) => { s.rect(cx - 1, hy + 4, 3, yb - 10 - hy - 4, 1); for (const y of [yb - 14, hy + 16]) s.turn(cx + 0.5, [[y, 1.5], [y + 1, 3], [y + 2, 3], [y + 3, 1.5]], 2); }, { 1: cy(OK, 2), 2: cy(OK, 3) });
  for (const dx of [-4, 4]) stick(img, cx + 0.5, hy + 5, cx + 0.5 + dx, hy + 1, 2, OK, dx > 0 ? 3 : 2);
  // the horn: mouthpiece at the left, a 2 px tube with two ferrules, the bell flaring over its last 9 px
  const x0 = 3, x1 = 44, bell = 35;
  for (let x = x0; x <= x1; x++) { const f = x < bell ? 0 : Math.pow((x - bell) / (x1 - bell), 1.8) * 4.5, top = hy - 1 - Math.round(f), bot = hy + Math.round(f);
    for (let y = top; y <= bot; y++) { const v = (y - top) / Math.max(1, bot - top); let t = 3 + (v < 0.3 ? 1 : v > 0.7 ? -1 : 0) + (x === x1 ? 1 : 0); if (x === x1 && v > 0.15 && v < 0.85) t = 1; img.px(x, y, T(BZ, t)); } }
  for (const fx of [12, 26]) for (let k = 0; k < 2; k++) { img.px(fx + k, hy - 2, T(BZ, 5)); img.px(fx + k, hy + 1, T(BZ, 2)); img.px(fx + k, hy - 1, T(BZ, 5)); img.px(fx + k, hy, T(BZ, 3)); }
  grid(img, 1, hy - 2, ['.b', 'cb', 'cb', '.a'], { a: BZ[2], b: BZ[4], c: BZ[3] });
  // the pennon: dull red cloth hung from two cords off the tube, falling in three folds, its swallowtail ragged, the device in faded ochre
  const pt = hy + 2, px0 = 21, pw = 12, ph = 13;
  for (let j = 0; j < ph; j++) for (let i = 0; i < pw; i++) { const tailCut = j > ph - 4 && Math.abs(i - pw / 2 + 0.5) < (j - (ph - 4)) * 0.9; if (tailCut) continue;
    const fold = Math.sin((i + 0.5) / pw * Math.PI * 3); let t = 2 + (fold > 0.55 ? 1 : fold < -0.55 ? -1 : 0) + (j === 0 ? 1 : 0); if (i === pw - 1) t += 1; img.px(px0 + i, pt + j, T(RED, t)); }
  // the device: a lion's mask over a serpent's coil, worn
  grid(img, px0 + 3, pt + 3, ['.ab.', 'abba', '.bb.', 'a..a', '.aa.'], { a: OCH[1], b: OCH[2] });
  for (const x of [px0, px0 + pw - 1]) { img.px(x, pt - 1, T(RB, 2)); img.px(x, pt - 2, T(RB, 3)); }
  // a tassel of cord off the bell end
  for (let j = 1; j < 5; j++) img.px(41, hy + 4 + j, T(OCH, 2 - (j > 3 ? 1 : 0))); img.px(40, hy + 8, OCH[1]); img.px(42, hy + 8, OCH[2]);
  // verdigris in the ferrules' seams, where breath and spit run
  for (const [x, y] of [[13, hy], [27, hy], [4, hy]]) img.px(x, y, VG_[1]);
});
const VG_ = E.verdigris;

// 19 a beast crate: a slatted travelling crate on skids, dark between its slats, iron corner plates, a walking lion stencilled on its side
// in faded ochre; its top slat broken off short at the right and hanging by a nail: what a beast came in, and left by
const LION = ['..aa...............', '.abba..............', 'abbbbaaaaaaaaaaa...a', 'abbbbbbbbbbbbbbba.a.', '.abbbbbbbbbbbbbbaa..', '..abbbbbbbbbbbbb....', '..bb.b.......bb.b...', '..b..b.......b..b...', '.bb.bb......bb.bb...'];
const beastCrate = () => mk(42, 31, (img) => {
  const yb = 30, ct = yb - 26, x0 = 2, w = 34;
  // the dark inside between the slats, a little straw packing at the gaps
  for (let j = ct + 1; j < yb - 3; j++) for (let i = x0 + 2; i < x0 + w - 2; i++) img.px(i, j, T(HL, 1));
  // four slats, 5 px, with 2 px gaps; the top one broken off short at the right
  const rows = [[ct, 30], [ct + 7, w], [ct + 14, w], [ct + 21, w]];
  for (const [y, len] of rows) timber(img, x0, y, len, 5, { b: 3, seed: y, hi: 1, checks: 1 });
  for (let j = 0; j < 5; j++) { img.px(x0 + 30 - (j % 2), ct + j, 0); img.px(x0 + 29 - (j % 2), ct + j, T(OK, 5)); }
  for (const y of [ct + 5, ct + 12, ct + 19]) for (const sx of [x0 + 8, x0 + 21]) { img.px(sx, y, T(SW, 2)); img.px(sx + 1, y + 1, T(SW, 3)); img.px(sx + 2, y, T(SW, 2)); }
  // the broken-off piece hanging by a nail at the right post, swung down across the gaps
  stick(img, x0 + w - 3, ct + 2, x0 + w + 3, ct + 12, 4, OK, 3); nail(img, x0 + w - 4, ct + 1);
  // the uprights at the ends and the iron corner plates
  for (const ux of [x0, x0 + w - 3]) timber(img, ux, ct, 3, yb - 2 - ct, { b: 2, seed: ux, vert: true });
  for (const [px, py] of [[x0, ct], [x0, yb - 7]]) { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (i === 0 || j === (py === ct ? 0 : 3) || i + (py === ct ? j : 3 - j) < 3) img.px(px + i, py + j, T(I, 2 + (j === 0 ? 1 : 0))); nail(img, px + 1, py + 1); }
  for (const [px, py] of [[x0 + w - 4, yb - 7]]) { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) if (i === 3 || j === 3 || (3 - i) + (3 - j) < 3) img.px(px + i, py + j, T(I, 2 + (i === 3 ? 1 : 0))); nail(img, px + 1, py + 1); }
  // the stencilled lion over the middle slats, faded, broken by the gap
  paint(img, x0 + 7, ct + 6, 20, 9, OCH, 1, (x, y) => { const r = LION[y - ct - 6]; return !!r && r[x - x0 - 7] !== undefined && r[x - x0 - 7] !== '.' && img.get(x, y) !== T(HL, 1); }, { wear: (x, y) => H(x >> 1, y, 3) < 0.12 });
  // breathing holes in the bottom slat
  for (let k = 0; k < 4; k++) { const hx = x0 + 6 + k * 7 + (k > 1 ? 1 : 0); img.px(hx, ct + 23, HL[0]); img.px(hx + 1, ct + 23, HL[0]); img.px(hx + 1, ct + 24, T(OK, 4)); }
  timber(img, x0 + 1, yb - 2, 9, 3, { b: 1, seed: 2 }); timber(img, x0 + w - 10, yb - 2, 9, 3, { b: 1, seed: 3 });
  claws(img, x0 + 25, ct + 8, 2, 7, 9, { n: 3, gap: 2 });
});

// 20 the keeper's lamp post: an iron post in a gritstone base, a twisted collar, an iron lantern with a bell-shaped hood and a ring on
// top; its flame burns at 78 over the floor (the engine lights it)
const lampPost = () => mk(17, 94, (img) => {
  const yb = 93, cx = 8;
  grit(img, 2, yb - 7, 13, 8, { b: 3, seed: 3, chips: [[0, 0], [11, 5]], tool: true });
  // the post: a 3 px iron rod with a moulded foot, a twisted collar half way, a cup under the lantern
  shape(img, (s) => { s.rect(cx - 1, yb - 74, 3, 66, 1); s.turn(cx + 0.5, [[yb - 11, 2.5], [yb - 9, 3.5], [yb - 8, 3.5]], 2); s.turn(cx + 0.5, [[yb - 76, 3], [yb - 75, 4], [yb - 74, 2]], 2); }, { 1: cy(I, 2), 2: cy(I, 3) });
  for (let j = yb - 46; j < yb - 38; j++) { const ph = (j & 1); img.px(cx - 1 + ph, j, I[1]); img.px(cx + 1 - ph, j, I[4]); img.px(cx - 2, j, ph ? I[2] : 0); img.px(cx + 2, j, ph ? 0 : I[3]); }
  // the lantern: an iron cage of four uprights, dark panes of old horn, a base plate and the bell hood with its ring
  const lt = yb - 87, lb = yb - 76;
  for (let j = lt + 2; j < lb; j++) for (let i = cx - 4; i <= cx + 4; i++) img.px(i, j, T(DP, 1 + (i > cx ? 1 : 0)));
  for (const x of [cx - 4, cx, cx + 4]) for (let j = lt + 2; j < lb; j++) img.px(x, j, T(I, 2 + (x > cx ? 1 : 0)));
  for (let i = cx - 5; i <= cx + 5; i++) { img.px(i, lb, T(I, 2 + (i > cx + 2 ? 1 : 0))); img.px(i, lb + 1, T(I, 1)); }
  // the hood: the castle's bell, flared at its lip, a ring on its crown
  shape(img, (s) => s.turn(cx + 0.5, [[lt - 5, 1.5], [lt - 4, 2.5], [lt - 1, 3], [lt, 4], [lt + 1, 5.5]], 1), { 1: cy(I, 2) });
  ring(img, cx + 0.5, lt - 7, 1.6, I, 3);
  // the flame on its wick in the cage, and its smoke-blackened panes above
  for (const [i, j, c] of [[0, 0, 2], [0, -1, 3], [0, -2, 4], [1, -1, 2], [0, -3, 3], [-1, -1, 2]]) img.px(cx + i, lb - 2 + j, FL[c]);
  for (let i = cx - 3; i <= cx + 3; i++) if (i !== cx) img.px(i, lt + 2, DP[0]);
  return [[cx, lb - 4]];
});

// 21 a bird bath: a gritstone dish with a moulded lip on a turned baluster and a square plinth, its water lying level a px under the rim,
// lime droppings down its lip, a feather on the rim, moss creeping up the plinth's shaded foot
const birdBath = () => mk(29, 33, (img) => {
  const yb = 32, cx = 14;
  grit(img, 6, yb - 4, 17, 5, { b: 3, seed: 4, chips: [[15, 0]] });
  shape(img, (s) => s.turn(cx + 0.5, [[yb - 22, 3], [yb - 19, 2], [yb - 14, 2.5], [yb - 9, 4.5], [yb - 6, 4.5], [yb - 5, 5.5]], 1), { 1: cy(GR, 3) });
  // the dish: a shallow bowl in section from the side, its lip a moulded roll, the underside curving in to the stem
  shape(img, (s) => { s.rect(1, yb - 28, 27, 2, 1); s.poly([[2, yb - 26], [27, yb - 26], [22, yb - 22], [7, yb - 22]], 2); }, { 1: cH(GR, 4, { side: 1 }), 2: bx(GR, 3, { hi: 0 }) });
  under(img, 8, 21, yb - 21, 1, 1);
  // the water seen over the lip: one sheen row broken in runs
  for (let i = 3; i < 26; i++) img.px(i, yb - 29, i % 6 === 2 || i % 6 === 3 ? MS[2] : WT[2]);
  // a feather laid over the left rim: quill and a soft vane
  for (let i = 0; i < 6; i++) { img.px(2 + i, yb - 30 - (i > 3 ? 1 : 0), T(GB, 2 + (i > 3 ? 1 : 0))); if (i > 0 && i < 5) img.px(2 + i, yb - 31 - (i > 3 ? 1 : 0), T(GB, 1)); }
  // lime droppings down the lip, the stem's moss
  for (const [x, n] of [[19, 3], [9, 2], [24, 2]]) for (let j = 0; j < n; j++) on(img, x, yb - 27 + j, T(GB, 2));
  for (const [x, y] of [[6, yb - 1], [7, yb - 2], [8, yb - 1], [9, yb - 1], [7, yb - 3]]) on(img, x, y, GRS[2]); on(img, 8, yb - 2, GRS[3]);
});

// 22 the dove post: a squared post in a gritstone base carrying three gabled nesting boxes stepped up it, left and right; round doors,
// perch pegs under them, straw at their mouths, lime streaked down from them
const nestBoxes = () => mk(28, 74, (img) => {
  const yb = 73, px0 = 12;
  grit(img, 7, yb - 5, 14, 6, { b: 3, seed: 5, chips: [[12, 1]] });
  timber(img, px0, yb - 66, 4, 62, { b: 2, seed: 6, vert: true, checks: 2 });
  const box = (x, y, w, h, seed, dir) => { // y the eaves
    timber(img, x, y, w, h, { b: 2, seed, vert: true });
    boards(img, x, y, w, h, { vert: true, ws: [4, 3, 4], seed, b: 2 });
    // the gable: a flat triangle of board, lit on its right slope; the roof's verge boards over it
    for (let j = 1; j <= Math.ceil(w / 2); j++) for (let i = j - 1; i < w - j + 1; i++) img.px(x + i, y - j, T(OK, 2 + (i > w / 2 ? 1 : 0)));
    for (let j = 0; j <= Math.ceil(w / 2); j++) { img.px(x - 1 + j, y - j, T(OK, 3)); img.px(x + w - j, y - j, T(OK, 4)); }
    // the round door, its straw, the perch peg under it, lime down the face
    const dx = x + Math.floor(w / 2) - 1, dy = y + 2; grid(img, dx - 1, dy, ['.aa.', 'aaab', 'aaab', '.bc.'], { a: HL[0], b: T(OK, 3), c: T(OK, 4) });
    img.px(dx + 1, dy + 3, T(SW, 3)); img.px(dx + 2, dy + 4, T(SW, 4));
    for (let i = 0; i < 3; i++) img.px(dx + i + (dir > 0 ? 0 : -1), dy + 6, T(OK, 3 + (i === 2 ? 1 : 0)));
    for (let j = dy + 7; j < y + h - 1; j++) on(img, dx + 1, j, T(GB, j > y + h - 4 ? 1 : 2));
    under(img, x, x + w - 1, y + h, 1, 1); };
  // the bracket under each box: a plank shelf on a diagonal brace into the post
  const shelf = (x, y, w, dir) => { timber(img, x, y, w, 2, { b: 2, seed: x, hi: 1 }); const bx0 = dir < 0 ? x + 2 : x + w - 3; stick(img, bx0, y + 2, dir < 0 ? px0 : px0 + 3, y + 8, 2, OK, 1); };
  shelf(1, yb - 26, 12, -1); box(2, yb - 36, 10, 10, 3, -1);
  shelf(15, yb - 42, 12, 1); box(16, yb - 52, 10, 10, 7, 1);
  shelf(6, yb - 58, 16, 0); box(7, yb - 66, 14, 8, 9, 1);
  // the post's cap and a ring of lime under the top box
  for (let i = px0 - 1; i < px0 + 5; i++) img.px(i, yb - 67, T(OK, 3));
});

// 23 a sawdust bin: a tall open bin of boards, its mouth raked low at the front, on short legs, heaped with sawdust, a wooden shovel in it
// (open: no lid, no lock)
const sawdustBin = () => mk(32, 38, (img) => {
  const yb = 37, back = yb - 30, front = yb - 20, x0 = 2, x1 = 27;
  heap(img, x0 + 2, front + 3, x1 - x0 - 3, 13, FC, 3, { cs: 2, seed: 4, gap: 0.06, softTop: true, prof: (u) => Math.min(1, 0.55 + Math.sin(u * Math.PI * 0.9) * 0.5) });
  stick(img, 21, front - 4, 30, back - 6, 2, OK, 3, { grain: true }); for (let i = -2; i <= 2; i++) img.px(30 + i, back - 7, T(OK, 3 + (i > 0 ? 1 : 0)));
  // the side: boards lying, its top edge raked from the high back (left) down to the front; corner battens, two iron bands
  for (let x = x0; x <= x1; x++) { const tY = Math.round(lerp(back, front, (x - x0) / (x1 - x0))); for (let y = tY; y <= yb - 4; y++) { const lane = Math.floor((y - back) / 5), edge = (y - back) % 5 === 4;
      let t = 2 + (lane % 2 ? 0 : -0) + (edge ? -2 : 0) + (x === x1 ? 1 : x === x0 ? -1 : 0); if (y === tY) t = 4; if (!edge && H(Math.floor((x + lane * 7) / 5), lane, 3) < 0.18) t -= 1; img.px(x, y, T(OK, t)); } }
  for (const bx0 of [x0, x1 - 2]) { const tY = Math.round(lerp(back, front, (bx0 - x0) / (x1 - x0))); timber(img, bx0, tY, 3, yb - tY + 1, { b: 2, seed: bx0, vert: true }); }
  for (const y of [yb - 9, front + 2]) for (let x = x0; x <= x1; x++) { const tY = Math.round(lerp(back, front, (x - x0) / (x1 - x0))); if (y > tY) { img.px(x, y, T(I, 2 + (x > x1 - 5 ? 1 : 0))); } }
  for (const x of [x0 + 1, x1 - 1]) for (const y of [yb - 9, front + 2]) img.px(x, y, I[4]);
  under(img, x0, x1, yb - 3, 1, 1);
  // sawdust spilt at its foot and dusting its front
  heap(img, x1 - 2, yb + 1, 5, 2, FC, 2, { cs: 2, seed: 9, prof: (u) => 1 - u * 0.8 });
  for (const [x, y] of [[x1 - 4, front + 1], [x1 - 6, front + 1], [x1 - 1, front + 5]]) on(img, x, y, FC[2]);
});

// 24 the bear's tether post: a stout oak post in a stone footing, its head capped in iron, an iron ring on a swivel with a slack chain to
// the floor, a heavy strap muzzle hung on its peg; the post ploughed by claws from the height a bear stands up to
const tetherPost = () => mk(24, 54, (img) => {
  const yb = 53, px0 = 7, pw = 9, pt = yb - 50;
  grit(img, 3, yb - 6, 17, 7, { b: 3, seed: 7, chips: [[0, 1], [15, 0]] });
  timber(img, px0, pt, pw, yb - 6 - pt, { b: 2, seed: 4, vert: true, checks: 2, knots: [[3, 12]] });
  // the iron cap and its band
  for (let i = px0 - 1; i <= px0 + pw; i++) { img.px(i, pt - 1, T(I, 2 + (i > px0 + 5 ? 1 : 0))); img.px(i, pt, T(I, 3 + (i > px0 + 5 ? 1 : 0))); img.px(i, pt + 1, T(I, 1)); }
  img.px(px0 + 2, pt - 2, T(I, 2)); img.px(px0 + 3, pt - 2, T(I, 3)); img.px(px0 + 6, pt - 2, T(I, 3));
  // the claws: three deep rakes down the face from 44 to 26 (a bear standing), a fourth set lower
  claws(img, px0 + 2, pt + 6, 2, 10, 15, { n: 3, gap: 2 }); claws(img, px0 + 3, pt + 27, 1, 5, 7, { n: 3, gap: 2 });
  // the swivel ring: a plate bolted to the post's right face, a ring off it, the slack chain down to the floor in a heap
  const ry = yb - 26; for (let j = -2; j <= 2; j++) img.px(px0 + pw, ry + j, T(I, 3)); img.px(px0 + pw, ry, I[4]);
  ring(img, px0 + pw + 3, ry + 3, 2.4, I, 3);
  chainPath(img, [[px0 + pw + 3, ry + 6], [px0 + pw + 4, yb - 7], [px0 + pw + 7, yb - 3]], { s: 4, b: 2 });
  for (let i = 0; i < 6; i++) { img.px(px0 + pw + 1 + i, yb - (i % 2), T(I, 2 + (i % 2))); } img.px(px0 + pw + 6, yb - 1, RU[2]);
  // the bear's iron bowl on the footing, knocked over toward us and dented; a lick of water left in the hollow of the stone by it
  grid(img, 0, yb - 9, ['..abbbc..', '.abbbbbc.', 'ad.ddd.cc', '.aaaabbc.'], { a: I[1], b: I[2], c: I[3], d: I[0] }); img.px(6, yb - 8, I[1]);
  // the footing's ring of rust and wear where the chain drags
  shift(img, px0 - 1, yb - 7, pw + 2, 2, -1); for (const x of [px0 + pw + 2, px0 + pw + 5]) on(img, x, yb - 6, RU[1]);
});

// 25 a stake and chain: an iron stake driven into a sole stone set in the floor, a rust ring round it, a heavy chain run out from its eye and
// coiled, ending in an open shackle
const chainStake = () => mk(46, 20, (img) => {
  const yb = 19;
  // the sole stone, set flush with the floor: its top and its face, a rust ring round the stake
  grit(img, 1, yb - 4, 18, 5, { b: 3, seed: 8, chips: [[16, 0]] });
  for (let i = 5; i < 12; i++) on(img, i, yb - 4, i > 6 && i < 10 ? RU[1] : RU[0]); on(img, 6, yb - 3, RU[0]); on(img, 10, yb - 3, RU[0]);
  // the stake: a square iron bar out of the stone, mushroomed at its head where it was driven, an eye through it
  for (let j = yb - 12; j < yb - 4; j++) { img.px(7, j, T(I, 2)); img.px(8, j, T(I, 3)); img.px(9, j, T(I, 2 + (j < yb - 9 ? 1 : 0))); }
  for (let i = 6; i <= 10; i++) { img.px(i, yb - 13, T(I, 3 + (i > 8 ? 1 : 0))); img.px(i, yb - 12, T(I, 2)); }
  img.px(8, yb - 9, I[0]); img.px(8, yb - 8, I[0]);
  // the chain: from the eye out to the right, lying in loose waves on the floor, coiled once, then the open shackle
  chainPath(img, [[10, yb - 8], [14, yb - 5], [19, yb - 2], [28, yb - 2]], { s: 5, b: 3, rust: [[16, yb - 4], [23, yb - 2]] });
  chainPath(img, [[28, yb - 2], [32, yb - 5], [27, yb - 7], [24, yb - 4]], { s: 5, b: 2 });
  chainPath(img, [[30, yb - 2], [37, yb - 2]], { s: 5, b: 3 });
  // the shackle: an open U lying, its pin drawn and lying beside it
  grid(img, 37, yb - 5, ['.aab.', 'a...c', 'a....', 'a...b', '.aab.'], { a: I[2], b: I[3], c: I[4] });
  for (let i = 0; i < 4; i++) img.px(41 + i, yb, T(I, 2 + (i === 3 ? 2 : 1)));
});

export const ITEMS = [
  item('sf_horn_stand', 'the ring horn on its stand', hornStand),
  item('sf_beast_crate', 'a beast crate, torn open', beastCrate),
  item('sf_lamp_post', "the keeper's lamp post", lampPost),
  item('sf_bird_bath', 'a bird bath', birdBath),
  item('sf_nest_boxes', 'the dove post', nestBoxes),
  item('sf_sawdust_bin', 'a sawdust bin', sawdustBin),
  item('sf_tether_post', "the bear's tether post", tetherPost),
  item('sf_chain_stake', 'a stake and chain', chainStake),
];

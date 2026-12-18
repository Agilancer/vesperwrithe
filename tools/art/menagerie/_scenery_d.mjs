// The Menagerie scenery, FLOOR builder (sf_), part d: the grooms' and the show's gear, the serpent house, the cats
// (the roster is in _scenery_a.mjs).
import { mk, item, shape, cy, cH, bx, ba, fl, timber, boards, nail, pole, stick, staves, hoop, wheel, rope, cord, link, chainPath, stalks, truss, heap,
  claws, gnaw, strap, ring, grit, water, paint, over, under, shift, on, grid, H, cl, T, up, dn, cylTone, E, Z, lerp,
  OK, WD, I, HL, LS, DP, CP, CPP, GD, BZ, GR, RED, OCH, SW, RU, DT, RB, GB, FC, BT, LE, GV, WT, MS, EA, BK, ST, MB, FL } from './_scenery_kit.mjs';
const GRS = E.grass;

// 26 the farrier's tote box: an open oak tote, its two tall ends carrying a handle bar over the tools standing in it (a rasp, a hoof pick,
// a dandy brush, a curry comb); a horseshoe leant on its front
const hoofBox = () => mk(36, 27, (img) => {
  const yb = 26, x0 = 2, x1 = 31, st = yb - 9, ht = yb - 24;
  // the rasp: a long flat file, cross-cut (its teeth a lit step every other row), on a turned handle in the box
  for (let j = ht + 3; j < st - 2; j++) { img.px(8, j, T(I, 2)); img.px(9, j, T(I, (j & 1) ? 3 : 4)); } for (let j = st - 3; j < st + 1; j++) { img.px(8, j, T(OK, 2)); img.px(9, j, T(OK, 3)); }
  // the hoof pick: a wooden haft, its iron hook turned over at the top
  for (let j = ht + 9; j < st; j++) { img.px(13, j, T(OK, 2)); img.px(14, j, T(OK, 3)); } grid(img, 12, ht + 5, ['.abc', 'a..c', '...c', '..bc'], { a: I[2], b: I[3], c: I[4] });
  // the dandy brush lying across the other tools: an oak back over a deep fringe of stiff fibre, in strokes
  for (let i = 0; i < 9; i++) { img.px(17 + i, st - 6, T(OK, 3 + (i > 6 ? 1 : 0))); img.px(17 + i, st - 5, T(OK, 2)); for (let j = 0; j < 4; j++) img.px(17 + i, st - 4 + j, T(SW, 2 + ((i % 3 === 1) ? 1 : 0) - (j === 3 ? 1 : 0))); }
  // the curry comb: an iron plate of toothed ridges on a short handle, standing at the right end
  grid(img, 26, ht + 8, ['abbbc', 'a.b.c', 'abbbc', 'a.b.c', 'abbbc'], { a: I[2], b: I[3], c: I[4] }); for (let j = ht + 13; j < st; j++) { img.px(28, j, T(OK, 2)); }
  // the ends: tall boards with rounded heads, the handle bar through them
  for (const ex of [x0, x1 - 2]) { timber(img, ex, ht + 1, 3, yb - ht - 2, { b: 2, seed: ex, vert: true }); img.px(ex, ht + 1, 0); img.px(ex + 2, ht + 1, T(OK, 3)); }
  for (let i = x0 + 2; i < x1 - 1; i++) { img.px(i, ht + 3, T(OK, 3 + (i > x1 - 6 ? 1 : 0) + (i > x0 + 9 && i < x0 + 17 ? 1 : 0))); img.px(i, ht + 4, T(OK, 1)); }
  boards(img, x0, st, x1 - x0 + 1, 8, { ws: [4, 4], seed: 5, b: 2, nails: [1, x1 - x0 - 2] });
  for (let i = x0; i <= x1; i++) img.px(i, st, T(OK, 4)); under(img, x0 + 1, x1 - 1, st + 1);
  timber(img, x0 + 1, yb - 1, 6, 2, { b: 1, seed: 2 }); timber(img, x1 - 6, yb - 1, 6, 2, { b: 1, seed: 3 });
  grid(img, 18, yb - 8, ['ab...bc', 'ab...bc', 'ab...bc', 'ak...kc', 'ab...bc', '.ab.bc.', '..bbc..'], { a: I[1], b: I[2], c: I[3], k: I[0] });
  under(img, 17, 25, yb, 1, 1);
});

// 27 the grooming bench: a heavy low bench (seat 17) on splayed staked legs, a body brush, a dandy brush, a mane comb and a folded rubbing
// cloth on it; a clay pot of hoof oil with its brush under it
const groomBench = () => mk(58, 27, (img) => {
  const yb = 26, seat = yb - 17;
  // the pot of hoof oil under the bench (drawn first: the legs pass before it)
  shape(img, (s) => s.turn(30.5, [[yb - 8, 3.5], [yb - 7, 4.5], [yb - 4, 5], [yb - 1, 4], [yb, 3.5]], 1), { 1: cy(BT, 2) });
  for (let i = 27; i < 34; i++) img.px(i, yb - 8, T(DT, 1)); stick(img, 31, yb - 8, 35, yb - 13, 1.6, OK, 3); img.px(35, yb - 14, T(SW, 3)); img.px(36, yb - 14, T(SW, 4));
  // the legs: splayed sticks through the seat, their wedged tenons showing on top
  for (const [x, dx] of [[7, -4], [13, 3], [43, -3], [49, 4]]) stick(img, x, seat + 3, x + dx, yb, 3, OK, dx > 0 ? 2 : 1);
  // the seat: a thick slab, lit top, its end grain darker, checks at the ends; worn pale where the grooms sit
  timber(img, 1, seat, 56, 4, { b: 2, seed: 8, hi: 2, checks: 3, wear: [18, 26] }); under(img, 2, 55, seat + 4);
  for (const x of [7, 13, 43, 49]) { img.px(x, seat, T(OK, 1)); img.px(x + 1, seat, T(OK, 3)); }
  // on it: the folded rubbing cloth (three folds of linen), the body brush (an oval back, dark bristle), the dandy brush, the mane comb
  for (let j = 0; j < 5; j++) for (let i = 0; i < 10; i++) { const fold = j % 2 === 1; img.px(4 + i + (j === 4 ? 1 : 0), seat - 5 + j, T(GB, 1 + (fold ? -1 : 0) + (j === 0 ? 1 : 0) + (i > 7 ? 1 : 0))); }
  grid(img, 20, seat - 5, ['.abbbbbc.', 'abbbbbbbc', 'ddeddedd.', 'deddeddd.', 'dddddddd.'], { a: T(OK, 2), b: T(OK, 3), c: T(OK, 4), d: LE[1], e: LE[2] });
  grid(img, 32, seat - 4, ['abbbbbbbbc', 'd.d.dd.d.d', 'ddeddedded', 'dedddeddde'], { a: T(OK, 2), b: T(OK, 3), c: T(OK, 4), d: SW[2], e: SW[3] });
  for (let i = 0; i < 7; i++) { img.px(45 + i, seat - 2, T(I, 3 + (i > 4 ? 1 : 0))); if (i % 2 === 0) img.px(45 + i, seat - 1, T(I, 2)); }
  // horse hair caught on the bench's edge in a few dark strands
  for (const [x, n] of [[27, 3], [38, 2]]) for (let k = 0; k < n; k++) img.px(x + k, seat + 4 + (k > 0 ? 1 : 0), T(LE, 1));
});

// 28 the ring roller: a dressed gritstone roller seen on its end in its oak frame, an iron axle plate, a scraper board along its foot
// that peels the sand off it, the long draw handle with a T grip: how the ring is levelled after a show; sand caked on its foot
const ringRoller = () => mk(60, 32, (img) => {
  const yb = 31, r = 10, cx = 12.5, cyy = yb - r + 0.5;
  stick(img, cx, cyy - 1, 54, yb - 26, 3, OK, 2, { grain: true, tone: (s) => (s > 40 ? 1 : 0) });
  for (let j = -3; j <= 3; j++) { img.px(55, yb - 27 + j, T(OK, 3 + (j < 0 ? 1 : 0))); img.px(56, yb - 27 + j, T(OK, 4)); }
  // the roller's end: a stone disc, its arris a lit band on the upper right, pitted (2 px pits with a lit lip), a draft line chiselled round it
  for (let y = Math.floor(cyy - r - 1); y <= cyy + r; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cyy, d = Math.hypot(dx, dy); if (d > r) continue;
    const lit = (dx * 0.6 - dy * 0.8) / (d || 1); let t = 3; if (d > r - 1.6) t += lit > 0.3 ? 2 : lit < -0.4 ? -1 : 0; else if (d > r - 2.6) t = lit > 0 ? 2 : 2; else if (d > r - 3.6) t += lit > 0.2 ? 1 : 0;
    img.px(x, y, T(GR, t)); }
  for (let k = 0; k < 9; k++) { const a = H(k, 1, 3) * Math.PI * 2, rr = 1.5 + H(k, 2, 3) * 4.5, X = Math.round(cx + Math.cos(a) * rr), Y = Math.round(cyy + Math.sin(a) * rr); if (Math.hypot(X - cx, Y - cyy) < 3.2) continue; img.px(X, Y, T(GR, 2)); img.px(X, Y + 1, T(GR, 4)); }
  for (const [x, y] of [[cx + 6, cyy - 8], [cx - 9, cyy + 3]]) { img.px(Math.round(x), Math.round(y), 0); img.px(Math.round(x) + 1, Math.round(y), 0); }
  // the frame's side arm: an oak bar from the axle down-back to the scraper's bracket, and the axle plate: a square of iron, four bolts
  stick(img, cx, cyy, cx - 7, yb - 3, 2, OK, 1);
  for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) img.px(Math.round(cx - 0.5) + i, Math.round(cyy - 0.5) + j, T(I, 2 + (i > 0 && j < 0 ? 1 : 0) - (i < -1 || j > 1 ? 1 : 0)));
  for (const [i, j] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) img.px(Math.round(cx - 0.5) + i, Math.round(cyy - 0.5) + j, I[4]);
  // the scraper: a board on the arm's foot, its edge laid to the roller's skin at the back
  for (let i = 0; i < 6; i++) { img.px(1 + i, yb - 4 + Math.round(i * 0.3), T(OK, 3 + (i > 3 ? 1 : 0))); img.px(1 + i, yb - 3 + Math.round(i * 0.3), T(OK, 1)); }
  // the ring sand caked on its foot and lying at it
  for (let i = -7; i <= 7; i++) { const y = yb - Math.round(Math.max(0, 2.4 - Math.abs(i) * 0.3)); for (let j = y; j <= yb; j++) on(img, Math.round(cx) + i, j, T(GB, 2 - (j === yb ? 1 : 0))); }
  for (let i = 0; i < 6; i++) img.px(24 + i, yb, T(GB, i % 3 === 0 ? 2 : 1));
});

// 29 the charmer's basket: a round coiled basket (each coil a lit roll over its shadow), a zigzag of dark withy round its belly, a rolled
// rim; its domed lid pushed up askew from inside, the shed skin of its serpent spilling out of the gap and down its side, the gourd pipe at its foot
const snakeBasket = () => mk(34, 32, (img) => {
  const yb = 31, x0 = 2, w = 22, bt = yb - 18;
  for (let j = 0; j <= yb - bt; j++) { const v = j / (yb - bt);
    const inset = j < 2 ? 1 : v < 0.5 ? Math.round((0.5 - v) / 0.4 * 2) : Math.round(Math.pow((v - 0.5) / 0.5, 2) * 3.4), xa = x0 + inset, ww = w - inset * 2;
    const k = j - 2, r = ((k % 3) + 3) % 3;
    for (let i = 0; i < ww; i++) { const u = (i + 0.5) / ww, ct = Math.max(-1, cylTone(u)); let t = 2 + Math.round(ct * 0.6) + (r === 0 ? 1 : r === 2 ? -1 : 0);
      if (j === 0) t = 3 + (u > 0.55 ? 1 : 0) - (u < 0.15 ? 1 : 0); if (j === 1) t = 1 + (u > 0.6 ? 1 : 0); if (j === yb - bt) t = 0 + (u > 0.6 ? 1 : 0);
      const jb = j - 8; if (jb >= 0 && jb < 4 && Math.floor(Math.abs(((xa + i - x0 + 1) % 8) - 3.5)) === jb) img.px(xa + i, bt + j, T(OK, 1 + (u > 0.55 ? 1 : 0)));
      else img.px(xa + i, bt + j, T(SW, t)); } }
  // the lid: a coiled dome with a knob, its left edge still on the rim, its right edge pushed up 4 px off it, the dark of the basket in the gap
  const lx0 = x0, lw = 23;
  for (let i = 0; i < lw; i++) { const u = (i + 0.5) / lw, x = lx0 + i, yB = bt - 1 - Math.round(i * 4 / (lw - 1)), h = Math.round(Math.sqrt(Math.max(0, 1 - Math.pow(u * 2 - 1, 2))) * 3.6) + 1;
    for (let y = yB + 1; y < bt; y++) img.px(x, y, i < lw - 1 ? SW[0] : 0);
    for (let q = 0; q <= h; q++) { const y = yB - q; let t = q === 0 ? 1 : q === h ? 3 + (u > 0.5 ? 1 : 0) : 2 + ((q & 1) ? 0 : -1) + (u > 0.6 ? 1 : 0) - (u < 0.15 ? 1 : 0); img.px(x, y, T(SW, t)); } }
  { const kx = lx0 + 11, ky = bt - 1 - Math.round(11 * 4 / (lw - 1)) - Math.round(3.6) - 2; grid(img, kx - 1, ky, ['abc', 'abb'], { a: OK[1], b: OK[2], c: OK[3] }); }
  // the shed skin: a pale scaled ribbon out of the gap, over the rim and down the right side, its tail curled on the floor
  const P = [[x0 + 16, bt - 2], [x0 + 21, bt], [x0 + 23, bt + 5], [x0 + 21, bt + 10], [x0 + 24, bt + 15], [x0 + 28, yb]];
  for (let k = 0; k + 1 < P.length; k++) { const [ax, ay] = P[k], [bx2, by] = P[k + 1]; for (let q = 0; q <= 8; q++) { const t = q / 8, x = Math.round(lerp(ax, bx2, t)), y = Math.round(lerp(ay, by, t)), wd = k > 3 ? 2 : 3;
    for (let z = 0; z < wd; z++) img.px(x + z, y, T(GB, 1 + (z === wd - 1 ? 1 : 0) - (((y + z) % 3 === 0) ? 1 : 0))); } }
  // the gourd pipe on the floor before it: a round gourd, a blowing neck, the twin pipes
  grid(img, 1, yb - 4, ['....bc.......', '.abbbbc......', 'abbbbbbcddddd', 'abbbbbcdeeeed', '.aaaaa.......'], { a: OCH[0], b: OCH[1], c: OCH[2], d: OK[2], e: OK[3] });
});

// 30 the chaff cutter: a box trough on four legs with a knife on a lever hinged at its mouth, raised; hay fed into it from the left end
// and the chaff fallen in a heap under the mouth
const chaffCutter = () => mk(56, 44, (img) => {
  const yb = 43, tt = yb - 30, tb = yb - 23, x0 = 4, x1 = 42;
  // the hay in the trough, standing over its sides and trailing out of the left end
  truss(img, x0 - 2, tt - 3, 30, 5, { b: 2, seed: 4 });
  // the trough: two boards a side, a lit top edge, the mouth plate of iron at the right end
  boards(img, x0, tt, x1 - x0, tb - tt, { ws: [4, 4], seed: 3, b: 2, nails: [1, x1 - x0 - 3] });
  for (let i = x0; i < x1; i++) img.px(i, tt, T(OK, 4)); under(img, x0, x1 - 1, tt + 1);
  for (let j = tt - 2; j <= tb; j++) { img.px(x1, j, T(I, 2)); img.px(x1 + 1, j, T(I, 3)); }
  // the legs: four (two seen) with a stretcher and a lower board for a foot rest
  timber(img, x0 + 1, tb, 3, yb - tb + 1, { b: 2, seed: 5, vert: true, top: false }); timber(img, x1 - 4, tb, 3, yb - tb + 1, { b: 2, seed: 6, vert: true, top: false });
  timber(img, x0 + 4, yb - 9, x1 - x0 - 8, 2, { b: 1, seed: 7, hi: 1 });
  // the knife's lever: hinged on a pin at the mouth's top, swung up and back over the trough, a turned grip at its end
  const px = x1 + 1, py = tt - 3; stick(img, px, py, x1 - 20, tt - 14, 3, OK, 2, { grain: true });
  for (let j = -2; j <= 2; j++) { img.px(x1 - 21, tt - 14 + j, T(OK, 3)); img.px(x1 - 22, tt - 14 + j, T(OK, 2)); }
  ring(img, px, py, 1.5, I, 3); img.px(px, py, I[1]);
  // the blade: a curved iron knife bolted along the lever's first third, its edge lit, hanging toward the mouth
  for (let s = 0; s < 14; s++) { const t = s / 13, x = Math.round(lerp(px - 2, px - 13, t)), y0 = Math.round(lerp(py + 1, tt - 9, t)), d = Math.round(Math.sin(t * Math.PI) * 2.5) + 2;
    for (let q = 0; q < d; q++) img.px(x, y0 + q, T(I, 2 + (q === d - 1 ? 2 : 0))); }
  // the chaff: a little heap of chopped straw under the mouth and a scatter of it
  heap(img, x1 - 4, yb + 1, 13, 4, SW, 2, { cs: 2, seed: 6, gap: 0.1 });
  for (const [x, y] of [[x1 + 11, yb], [x1 + 12, yb - 1], [x1 - 7, yb]]) img.px(x, y, SW[3]);
});

// 31 the elephant's caparison airing on its horse: a tall oak clothes-horse on two cross feet, the great show cloth hung over its top
// rail in deep folds, a gilt border and lozenge, a fringe and corner tassels; a rake of claws torn down its near corner
const caparison = () => mk(52, 66, (img) => {
  const yb = 65, ry = yb - 59, cx0 = 8, cx1 = 43, cw = cx1 - cx0 + 1;
  // the horse: two uprights on cross feet, a top rail with turned ends, a low rail behind the cloth
  for (const ux of [4, 45]) { timber(img, ux, ry + 1, 3, yb - ry - 3, { b: 2, seed: ux, vert: true });
    for (let i = -4; i <= 6; i++) for (let j = 0; j < 3; j++) { if (j === 0 && (i === -4 || i === 6)) continue; img.px(ux + i, yb - 2 + j, T(OK, (j === 0 ? 3 : j === 2 ? 1 : 2) + (i > 3 ? 1 : 0))); } }
  for (let i = 7; i < 45; i++) { img.px(i, yb - 24, T(OK, 2)); img.px(i, yb - 23, T(OK, 1)); }
  for (let i = 2; i <= 49; i++) { const end = i < 4 || i > 47; img.px(i, ry, T(OK, 3 + (i > 44 ? 1 : 0) - (end ? 1 : 0))); img.px(i, ry + 1, T(OK, 2)); img.px(i, ry + 2, T(OK, 1)); }
  // the cloth: folds across it (a lit ridge, a mid, a trough), its hem following the folds, its top wrapped over the rail
  const fold = (x) => Math.sin((x - cx0) / cw * Math.PI * 2 * 2.3 + 0.6), ft = (x) => { const f = fold(x); return f > 0.4 ? 1 : f < -0.45 ? -1 : 0; };
  const hem = (x) => yb - 15 + (ft(x) < 0 ? -1 : 0) + (x < cx0 + 3 || x > cx1 - 3 ? -1 : 0);
  for (let x = cx0; x <= cx1; x++) { const lit = x > cx1 - 8 ? 1 : 0, h = hem(x);
    for (let y = ry - 1; y <= h; y++) { let t = 2 + ft(x); if (y <= ry) t = 3; else if (y === ry + 1) t = 1; else if (y === ry + 2) t = 2 + lit;
      if (x === cx0 || x === cx1) t -= 1; img.px(x, y, T(RED, t)); }
    // the gilt border along the hem and the fringe under it, its ends uneven
    for (const y of [h - 4, h - 3]) img.px(x, y, T(GD, 1 + (ft(x) > 0 ? 1 : 0) + (y === h - 4 ? 0 : -1) + lit));
    const fl = 2 + (H(x, 3, 5) < 0.35 ? 1 : 0); for (let j = 1; j <= fl; j++) img.px(x, h + j, T(OCH, (j === fl ? 0 : 1) + (ft(x) > 0 ? 1 : 0))); }
  for (const x of [cx0 + 2, cx1 - 3]) for (let y = ry + 4; y < hem(x) - 4; y++) for (let q = 0; q < 2; q++) img.px(x + q, y, T(GD, 1 + (q === 1 ? 0 : -1) + (ft(x + q) > 0 ? 1 : 0) + (x > 30 ? 1 : 0)));
  // the lozenge: a gilt diamond round a dark field, a small gilt boss in its heart, all shaded by the fold it lies on
  const lx = 26, ly = yb - 38;
  for (let y = ly - 9; y <= ly + 9; y++) for (let x = lx - 7; x <= lx + 7; x++) { const d = Math.abs(x - lx) / 7 + Math.abs(y - ly) / 9; if (d > 1) continue;
    const t = d > 0.84 ? T(GD, 1 + ft(x) + (x > lx ? 1 : 0)) : d > 0.68 ? T(RED, 0) : (x === lx || x === lx - 1) && (y === ly || y === ly - 1) ? T(GD, 2 + (x === lx && y === ly - 1 ? 1 : 0)) : T(CPP, 1 + ft(x)); img.px(x, y, t); }
  // the tassels at the two lower corners
  for (const tx of [cx0, cx1 - 1]) { const h = hem(tx); grid(img, tx - 1, h - 1, ['abb', 'abc', '.b.', 'aba', 'a.b', 'b.a'], { a: OCH[0], b: OCH[1], c: OCH[3] }); }
  // a rake of claws torn down the near corner, the cloth parted along each
  claws(img, 13, yb - 34, 2, 9, 14, { n: 3, gap: 3, seed: 4 });
});


// 32 the performing see-saw: a painted plank on a turned fulcrum drum, one end down on the floor, cleats for paws, the paint scuffed;
// the red only on the raised half, clear of the floor
const seeSaw = () => mk(64, 24, (img) => {
  const yb = 23, fx = 30;
  // the fulcrum: a squat painted drum with an iron pin through its crown
  shape(img, (s) => s.turn(fx + 0.5, [[yb - 10, 3], [yb - 9, 5], [yb - 2, 6], [yb, 6.5]], 1), { 1: cy(OCH, 1) });
  for (let i = -5; i <= 5; i++) img.px(fx + i, yb - 5, T(LE, 2 + (i > 2 ? 1 : 0)));
  // the plank: from the floor at the left up over the pin to the raised right end; 3 px, its lit top, cleats along it
  const y = (x) => yb - 1 - (x - 1) * (20 / 61);
  for (let x = 1; x <= 62; x++) { const yt = Math.round(y(x)); for (let q = 0; q < 3; q++) img.px(x, yt + q, T(OK, 2 + (q === 0 ? 2 : q === 2 ? -1 : 0) + (x === 62 ? 1 : 0))); }
  // paint: ochre the length, dull red bands only where the plank stands 12 and more over the floor
  paint(img, 1, 0, 62, yb + 1, OCH, -1, (x, yy) => yy >= Math.round(y(x)) && yy <= Math.round(y(x)) + 2 && (x < 8 || Math.floor((x - 8) / 6) % 2 === 0));
  paint(img, 1, 0, 62, yb + 1, RED, 0, (x, yy) => yy >= Math.round(y(x)) && yy <= Math.round(y(x)) + 2 && x >= 8 && Math.floor((x - 8) / 6) % 2 === 1 && yb - yy >= 12);
  for (const cxl of [8, 18, 44, 54]) { const yt = Math.round(y(cxl)); img.px(cxl, yt - 1, T(OK, 3)); img.px(cxl + 1, yt - 1, T(OK, 4)); }
  for (const [x, n] of [[12, 3], [49, 2], [57, 3]]) for (let k = 0; k < n; k++) on(img, x + k, Math.round(y(x + k)), T(OK, 2));
  img.px(fx, yb - 11, I[2]); img.px(fx + 1, yb - 11, I[3]);
});

// 33 the cats' scratching post: a barked log stood in a collar of gritstone, its bark torn off in strips where the great cats reach up, the
// bare wood under it ploughed by claws; curls of bark shed round its foot
const scratchPost = () => mk(26, 72, (img) => {
  const yb = 71, x0 = 7, w = 12, top = yb - 66;
  // the log: bark in long plates (dark fissures between, lit plate faces on the right), banded round
  for (let j = top; j <= yb - 5; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, plate = Math.floor((i + Math.floor((j + i * 7) / 11) * 3) / 3), fis = (i + Math.floor((j + i * 7) / 11) * 3) % 3 === 0;
    let t = 3 + Math.round(cylTone(u) * 0.8) + (fis ? -2 : 0) + (H(plate, j >> 3, 4) > 0.7 ? 1 : 0); img.px(x0 + i, j, T(BK, t)); }
  // the cut top, sawn flat, its arris lit
  for (let i = 0; i < w; i++) img.px(x0 + i, top, T(OK, 3 + (i > 6 ? 1 : 0)));
  // the stripped band: bare pale wood where the bark is torn away from 22 to 56 over the floor, ragged edges, deep claw furrows in it
  const s0 = yb - 56, s1 = yb - 22;
  for (let j = s0; j < s1; j++) for (let i = 0; i < w; i++) { const edge = j < s0 + 2 + Math.round(H(i, 1, 6) * 3) || j > s1 - 3 - Math.round(H(i, 2, 6) * 3); if (edge) continue;
    img.px(x0 + i, j, T(OK, 3 + Math.round(cylTone((i + 0.5) / w) * 0.8) + (H(i, j >> 2, 3) < 0.2 ? -1 : 0))); }
  claws(img, x0 + 2, s0 + 5, 1, 10, 12, { n: 3, gap: 2 }); claws(img, x0 + 3, s0 + 19, 1, 8, 9, { n: 4, gap: 2 });
  // strips of bark hanging from the torn top edge, curling out
  for (const [x, len, dir] of [[x0 + 1, 7, -1], [x0 + 5, 5, 0], [x0 + 8, 9, 1]]) for (let k = 0; k < len; k++) { const X = x + Math.round(dir * Math.pow(k / len, 2) * 3), Y = s0 + 2 + k; img.px(X, Y, T(BK, 4 - (k > len - 3 ? 1 : 0))); img.px(X + 1, Y, T(BK, 3)); }
  // the collar: a ring of gritstone blocks round the foot (three seen), the log's foot dark with damp
  grit(img, 3, yb - 6, 7, 7, { b: 3, seed: 3, chips: [[0, 0]] }); grit(img, 10, yb - 5, 6, 6, { b: 3, seed: 4 }); grit(img, 16, yb - 6, 7, 7, { b: 3, seed: 5, chips: [[5, 0]] });
  shift(img, x0, yb - 9, w, 3, -1);
  // curls of shed bark on the floor
  for (const [x, y] of [[1, yb], [22, yb], [24, yb - 1]]) { img.px(x, y, T(BK, 2)); img.px(x + 1, y, T(BK, 3)); }
});

export const ITEMS = [
  item('sf_hoof_box', "the farrier's tote box", hoofBox),
  item('sf_groom_bench', 'the grooming bench', groomBench),
  item('sf_ring_roller', 'the ring roller', ringRoller),
  item('sf_snake_basket', "the charmer's basket and a shed skin", snakeBasket),
  item('sf_chaff_cutter', 'the chaff cutter', chaffCutter),
  item('sf_caparison', "the elephant's caparison airing on its horse", caparison),
  item('sf_see_saw', 'the performing see-saw', seeSaw),
  item('sf_scratch_post', "the cats' scratching post", scratchPost),
];

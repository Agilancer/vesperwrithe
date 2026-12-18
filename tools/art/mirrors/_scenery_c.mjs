// The Gallery of Mirrors scenery, FLOOR builder, part c (roster in _scenery_a.mjs): the gallery's furniture, kept and under covers.
import { mk, item, shape, cy, cH, bx, ba, box, post, beam, rod, curve, cord, ring, mirror, crack, frame, tarnish, drape, straw, shard, turnH, drop,
  on, off, run, grid, down, upc, H, cl, idx, lerp, Shape, render, Img,
  OL, DP, GL, MS, SK, ST, MB, IR, WD, BK, VV, MO, SV, LQ, CR, MR, LN, DL, HS, HI, ZH, HR, RB, RG, FB, DT, SH, RU, GB, SG } from './_scenery_kit.mjs';

// 20 a four-leaf mirror screen: a tall folding screen of black lacquer standing in a zigzag, so its leaves alternate full face (lit) and
//    turned away (narrow, in shade); mirror plates in the upper panels (each its own dim ghost, the turned ones darker), fielded
//    lower panels, arched heads with silver finials, silver butt hinges at each fold, bun feet with the floor between them, each leaf its
//    own value as it turns to the light (round 1, LARGE builder: the pateras went, they read as cupboard knobs); a length of crape pinned over the first plate
const mirrorScreen = () => mk(54, 72, (img) => {
  const yb = 71, top = 3, L = [[1, 15, 0], [16, 9, 1], [25, 15, 0], [40, 9, 1]];   // [x, w, turned]
  const LB = [3, 1, 4, 2];                                                         // each leaf its own value as it turns to the light
  L.forEach(([x, w, tr], k) => { const b = LB[k], y0 = top + (tr ? 2 : 0), h = yb - 5 - y0;
    // the leaf's frame: stiles and rails of lacquer, a gloss line down the lit stile
    box(img, x, y0, w, h, LQ, b, { hi: tr ? 1 : 2 });
    if (!tr) for (let j = y0 + 2; j < y0 + h - 2; j++) if ((j % 13) > 2) img.px(x + w - 2, j, LQ[4]);
    // the upper panel: a mirror plate (darker on a turned leaf)
    const px = x + 2, pw = w - 4, py = y0 + 3, ph = Math.round(h * 0.56);
    mirror(img, px, py, pw, ph, { seed: 30 + k, dim: !!tr, band: 0.14 + k * 0.03, pitch: 6, fox: 0.5, gx: tr ? 0.3 : 0.6, glint: true });
    // the lower panel: a fielded panel, its raised field bevelled (lit on the top and right), a little silver patera on the full leaves
    const fy = py + ph + 2, fh = y0 + h - 3 - fy;
    for (let j = 0; j < fh; j++) for (let i = 0; i < pw; i++) { const e = Math.min(i, j, pw - 1 - i, fh - 1 - j); let t = b - 1;
      if (e >= 2) t = b; else if (e === 1) t = (j === 1 || i === pw - 2) && !(i === 1 || j === fh - 2) ? b + 1 : b - 1; img.px(px + i, fy + j, idx(LQ, t)); }
    for (let i = 0; i < pw; i++) img.px(px + i, fy - 1, idx(LQ, b + 1));
    // the bun feet, the floor seen between them
    for (const fx of [x, x + w - 4]) grid(img, fx, yb - 4, ['abbc', '.bc.', 'abbc', 'dbbd', '.dd.'], { a: LQ[2], b: LQ[3], c: LQ[4], d: LQ[1] });
  });
  // the hinges, two to each fold, silver knuckles
  for (const [x, ys] of [[15, [11, 33, 56]], [25, [12, 35, 57]], [39, [11, 34, 56]]]) for (const y of ys) grid(img, x - 1, y, ['ab', 'cd', 'ab', 'cd', 'ab'], { a: SV[3], b: SV[4], c: SV[2], d: SV[5] });
  // the crape pinned over the first leaf's plate: gathered at two pins on the top rail, falling in folds, its hem cut straight
  const m = new Shape(img.w, img.h); m.poly([[2, 4], [15, 4], [15, 30], [13, 33], [10, 31], [7, 34], [4, 31], [2, 33]], 1);
  drape(img, (x, y) => m.get(x, y), 2, 4, 15, 34, [[3.5, 2.5], [7, 6.5], [11, 11.5], [14, 14.5]], CR, 2, { crinkle: true, top: 2 });
  // the arched heads of the leaves (the turned ones foreshortened, lower), each with its lacquer moulding, a silver finial at the crown
  L.forEach(([x, w, tr], k) => { const y0 = top + (tr ? 2 : 0), ah = tr ? 4 : 7, c = x + w / 2, b = LB[k];
    const at = (X) => { const u = (X + 0.5 - c) / (w / 2); return Math.abs(u) >= 1 ? y0 + ah : y0 + ah * (1 - Math.sqrt(1 - u * u)); };
    for (let X = x; X < x + w; X++) for (let Y = y0 - 1; Y < y0 + ah + 3; Y++) { const a = at(X); if (Y + 0.5 < a) img.px(X, Y, 0); else if (Y + 0.5 < a + 2 && Y < y0 + ah + 2) img.px(X, Y, idx(LQ, b + (X + 0.5 > c ? 1 : 0) + (Y + 0.5 < a + 1 ? 0 : -1))); }
    if (!tr) grid(img, Math.floor(c) - 1, y0 - 2, ['.a.', 'abc'], { a: SV[3], b: SV[4], c: SV[2] }); });
  for (const x of [4, 12]) on(img, x, 6, SV[4]);
  return []; });

// 21 a black lacquer commode: a bombé chest of two drawers (top 32) on splayed scroll feet with silver sabots, the sides swelling out
//    below the top; silver bail handles and keyhole escutcheons; the drawer fronts japanned with a flowering branch in silver leaf (grown
//    from the left, tapering, its blossoms 2..3 px); a shaped apron with a silver shell; on the top a crape veil folded and a silver tray
const lacquerCommode = () => mk(48, 40, (img) => {
  const yb = 39, ty = yb - 32;
  // the carcass: bombé sides (the outline swells out below the top and comes in to the feet)
  const sw = (j) => { const v = (j - ty) / 26; return v < 0 ? 0 : Math.round(Math.sin(Math.min(1, v) * Math.PI * 0.9) * 2.2); };
  for (let j = ty + 2; j < ty + 27; j++) { const e = sw(j); for (let i = 4 - e; i < 44 + e; i++) img.px(i, j, idx(LQ, 2 + (i >= 43 + e - 1 ? 1 : i <= 4 - e ? -1 : 0))); }
  // the drawers: two fronts with a dark reveal round each
  for (const [y, h] of [[ty + 4, 9], [ty + 15, 10]]) { for (let i = 6; i < 42; i++) { img.px(i, y - 1, LQ[0]); img.px(i, y + h, LQ[1]); } for (let j = y; j < y + h; j++) { img.px(5, j, LQ[0]); img.px(42, j, LQ[3]); } }
  // the japanned branch across both drawers: a bough from the lower left, taper and fork, twigs, blossoms, in silver leaf
  const br = [[[7, ty + 23], [12, ty + 19], [17, ty + 17], [23, ty + 13], [30, ty + 9], [37, ty + 7]], [[17, ty + 17], [21, ty + 20], [26, ty + 21]], [[23, ty + 13], [24, ty + 8], [27, ty + 6]], [[30, ty + 9], [33, ty + 12], [36, ty + 13]]];
  br.forEach((pts, k) => curve(img, pts, SV, k ? 1 : 2, k ? 1 : 2));
  for (const [x, y] of [[27, ty + 5], [36, ty + 6], [37, ty + 12], [26, ty + 20], [13, ty + 18], [32, ty + 8], [20, ty + 15]]) grid(img, x - 1, y - 1, ['.a.', 'aba', '.a.'], { a: SV[3], b: SV[5] });
  for (let i = 6; i < 42; i++) { img.px(i, ty + 3, LQ[0]); img.px(i, ty + 14, LQ[0]); } for (let i = 6; i < 42; i++) img.px(i, ty + 13, LQ[1]);
  // bail handles and escutcheons
  for (const [x, y] of [[12, ty + 7], [33, ty + 7], [12, ty + 19], [33, ty + 19]]) grid(img, x - 2, y, ['a...b', 'baaab', '.bcb.'], { a: SV[3], b: SV[4], c: SV[2] });
  for (const y of [ty + 8, ty + 19]) grid(img, 23, y, ['ab', 'cd', 'ab'], { a: SV[3], b: SV[4], c: DP[0], d: SV[2] });
  // the top: a moulded slab overhanging, gloss along its lit edge
  box(img, 2, ty, 44, 3, LQ, 2); for (let i = 30; i < 46; i++) img.px(i, ty, LQ[5]);
  // the shaped apron and the feet
  shape(img, (s) => { for (let i = 6; i < 42; i++) { const d = Math.abs(i - 23.5); const k = d < 3 ? 4 : d < 7 ? 3 : d < 12 ? 2 : 1; for (let j = 0; j < k; j++) s.set(i, ty + 27 + j, 1); } }, { 1: bx(LQ, 2, { hi: 0 }) });
  grid(img, 22, ty + 27, ['abbc', '.bc.'], { a: SV[2], b: SV[3], c: SV[4] });
  for (const [x, s] of [[4, -1], [41, 1]]) { curve(img, [[x + 1, ty + 26], [x + 1 + s, ty + 29], [x + 1 + s * 2, yb - 2]], LQ, 2, 3); grid(img, x + s * 2 - 1 + (s > 0 ? 1 : 0), yb - 1, ['abc', 'bbc'], { a: SV[2], b: SV[3], c: SV[4] }); }
  // on the top: a silver tray (its rim lit, edge-on) and a crape veil folded in a soft stack
  for (let i = 26; i < 42; i++) { img.px(i, ty - 1, idx(SV, 3 + (i > 36 ? 1 : 0))); img.px(i, ty - 2, i === 26 || i === 41 ? SV[3] : SV[2]); }
  for (let i = 27; i < 41; i++) img.px(i, ty - 2, 0); img.px(26, ty - 2, SV[4]); img.px(41, ty - 2, SV[4]);
  for (let j = 0; j < 4; j++) for (let i = 6; i < 20 - (j === 3 ? 1 : 0); i++) img.px(i + (j === 3 ? 1 : 0), ty - 1 - j, idx(CR, 2 + (j === 3 ? 2 : (i + j) % 5 === 0 ? -1 : 0) + (i > 15 ? 1 : 0)));
  return []; });

// 22 a butler's tray of crystal drops: a deal tray with a galleried rim and cut handholes at its ends, on a folding stand of crossed legs
//    held by webbing straps; the drops heaped in it in sorted clusters, a festoon of them hung out over its front, two in a dish on the floor
const dropTray = () => mk(40, 30, (img) => {
  const yb = 29, ty = yb - 18;
  // the stand: crossed legs at each end (one pair seen at each side) with a pin, webbing straps between them under the tray
  for (const x of [4, 32]) { rod(img, x, ty + 2, x + 5, yb, DL, 2, 2); rod(img, x + 5, ty + 2, x, yb, DL, 1, 2); img.px(x + 2, ty + 10, IR[3]); img.px(x + 3, ty + 10, IR[2]); }
  for (const y of [ty + 2, ty + 4]) for (let i = 5; i < 37; i++) img.px(i, y, idx(GB, 1 + (y === ty + 2 ? 1 : 0) - (i < 8 ? 1 : 0)));
  // the drops heaped in the tray: clusters of prisms and pendeloques, each with a lit facet
  for (let i = 0; i < 15; i++) { const x = 5 + Math.floor(H(i, 1, 3) * 29), y = ty - 4 + Math.floor(H(i, 2, 3) * 2); grid(img, x, y, (i % 3) ? ['abc', 'bcd', '.b.'] : ['.ab.', 'abcd', '.bc.'], { a: GL[1], b: MS[2], c: GL[3], d: MO[0] }); }
  // the tray: a rim board with cut handholes at the ends, its galleried top edge lit
  box(img, 2, ty - 3, 36, 5, DL, 2, { hi: 1 }); for (const x of [4, 33]) { img.px(x, ty - 1, DP[0]); img.px(x + 1, ty - 1, DP[0]); img.px(x + 2, ty - 1, DP[1]); }
  // the festoon hung over the front edge: drops on a wire in a swag, a pendant at its low point
  for (let k = 0; k <= 8; k++) { const x = 12 + k * 2, y = ty + 2 + Math.round(Math.sin(k / 8 * Math.PI) * 4); img.px(x, y, SV[3]); img.px(x + 1, y, (k % 2) ? MS[2] : GL[3]); }
  drop(img, 20, ty + 6, { long: true });
  // a dish of drops on the floor between the legs
  for (let i = 0; i < 9; i++) { img.px(15 + i, yb, idx(SV, 2 + (i > 5 ? 1 : 0))); if (i > 0 && i < 8) img.px(15 + i, yb - 1, SV[3]); }
  grid(img, 17, yb - 3, ['.ab.ab', 'abcabc'], { a: GL[1], b: MS[2], c: MO[0] });
  return []; });

// 23 a fallen girandole: a wall sconce torn down with its lump of plaster (the iron hook still in it); its oval mirror back-plate in a
//    beaded silver rim stands leant back against the lump, cracked; one branch bent down to the floor, its drip pan flat and the empty cup
//    tipped on its side; the other branch snapped off and lying apart, plaster dust round it
const fallenSconce = () => mk(42, 26, (img) => {
  const yb = 25;
  // the lump of plaster with the iron hook in it, torn from the wall
  shape(img, (s) => s.poly([[0.5, yb + 1], [1.5, yb - 6], [5, yb - 9], [8, yb - 7], [9, yb + 1]], 1), { 1: bx(LN, 1, { hi: 1 }) });
  for (const [x, y] of [[3, yb - 3], [5, yb - 5], [2, yb - 1]]) img.px(x, y, LN[0]); grid(img, 4, yb - 12, ['.ab', 'a..', 'c..'], { a: IR[3], b: IR[2], c: IR[1] });
  // the back-plate: an arched glass in a plain silver rim with a little shell at the crest, leant on the lump, cracked from its foot
  const arch = (i, j) => { const w = 13, r = 6.5; if (i < 0 || i >= w || j < 0 || j >= 19) return false; return j >= r || Math.hypot(i + 0.5 - r, j + 0.5 - r) < r; };
  for (let j = 0; j < 19; j++) for (let i = 0; i < 13; i++) if (arch(i, j)) { const e = !arch(i - 1, j) || !arch(i + 1, j) || !arch(i, j - 1) || !arch(i, j + 1), e2 = !arch(i - 2, j) || !arch(i + 2, j) || !arch(i, j - 2) || !arch(i, j + 2);
    if (e || e2) img.px(9 + i, 5 + j, idx(SV, (e ? 2 : 3) + ((i > 6 || j < 4) ? 1 : 0) - (j > 15 && e2 && !e ? 1 : 0))); }
  mirror(img, 11, 7, 9, 15, { mask: (i, j) => arch(i + 2, j + 2) && arch(i, j + 2) && arch(i + 4, j + 2) && arch(i + 2, j) && arch(i + 2, j + 4), seed: 41, fox: 0.4, band: 0.32, pitch: 4, gx: 0.55, slope: 0.8 });
  grid(img, 13, 2, ['.aba.', 'abcbd', '.bbd.'], { a: SV[3], b: SV[4], c: SV[5], d: SV[2] });
  crack(img, 13, 20, [[-70, 9], [-35, 6], [-110, 4]], (x, y) => x > 10 && x < 20 && y > 6 && y < 22);
  // the branch still on: out of the plate's foot, a scroll down to the floor, the pan flat and the cup tipped over on its side
  curve(img, [[21, 19], [25, 18], [28, 20], [30, yb - 1]], SV, 3, 2); curve(img, [[22, 17], [24, 15], [26, 16], [25, 18]], SV, 3, 1);
  for (let i = 0; i < 8; i++) { img.px(27 + i, yb - 1, idx(SV, 3 + (i > 5 ? 1 : 0))); img.px(27 + i, yb, SV[1]); }
  grid(img, 33, yb - 5, ['.abb', 'abbc', 'abbc', '.dd.'], { a: SV[2], b: SV[3], c: SV[4], d: SV[1] }); img.px(37, yb - 4, DP[1]); img.px(37, yb - 3, DP[1]);
  // the other branch, snapped and lying: a long S along the floor, its broken tenon bright at the left
  curve(img, [[22, yb], [27, yb - 3], [33, yb - 2], [38, yb - 3], [41, yb - 1]], SV, 2, 2);
  img.px(22, yb - 1, SV[5]); img.px(22, yb, SV[4]);
  // plaster dust on the floor
  for (const [x, w] of [[9, 3], [19, 2]]) for (let i = 0; i < w; i++) img.px(x + i, yb, LN[1 + (i % 2)]);
  return []; });

// 24 a velvet window bench: a backless banquette (seat 18) seen along its length, a long buttoned cushion of violet-black velvet piped in
//    silver cord, its ends rolled bolsters (seen end-on, the roll's face a gathered rosette with a silver button), lacquer legs turned with
//    silver collars, a stretcher between them
const velvetBench = () => mk(58, 26, (img) => {
  const yb = 25, sy = yb - 18;
  // legs (front two, the back two peeking inside them), the stretcher
  for (const x of [6, 49]) { for (let j = sy + 6; j < yb; j++) for (let i = 0; i < 3; i++) img.px(x + i, j, idx(LQ, 2 + (i === 2 ? 1 : i === 0 ? -1 : 0) + ((j - sy) % 6 === 0 ? 1 : 0))); grid(img, x - 1, sy + 10, ['abbc'], { a: SV[2], b: SV[3], c: SV[4] }); grid(img, x, yb, ['abc'], { a: SV[2], b: SV[3], c: SV[4] }); }
  for (const x of [10, 45]) for (let j = sy + 6; j < yb - 1; j++) for (let i = 0; i < 2; i++) img.px(x + i, j, LQ[1]);
  beam(img, 9, yb - 6, 41, 2, LQ, 1, { grain: false });
  // the rail under the cushion
  box(img, 5, sy + 3, 48, 4, LQ, 2, { hi: 1 }); for (let i = 7; i < 51; i += 4) img.px(i, sy + 5, SV[2]);
  // the cushion: buttoned, the buttons sunk with the nap drawn in to each, piped in silver cord along its top edge
  for (let j = sy - 3; j < sy + 3; j++) for (let i = 10; i < 48; i++) { let t = 0 + (j === sy - 3 ? 1 : 0) + (j === sy - 2 ? 1 : 0) - (j === sy + 2 ? 1 : 0) + (i > 41 && j < sy ? 1 : 0); const bx0 = (i - 10) % 9, by0 = j - (sy - 1);
    if (bx0 === 4 && by0 === 0) t = 0; else if (Math.abs(bx0 - 4) === 1 && by0 === 0) t = 0; else if (bx0 === 4 && by0 === -1) t = 1; img.px(i, j, idx(VV, t)); }
  for (let i = 10; i < 48; i++) img.px(i, sy - 4, (i % 2) ? SV[3] : SV[2]);
  // the bolster ends, seen end-on: a round roll with a gathered rosette and a silver button
  for (const cx of [6.5, 51.5]) { for (let y = sy - 8; y <= sy + 3; y++) for (let x = Math.floor(cx - 6); x <= cx + 6; x++) { const u = (x + 0.5 - cx) / 5.6, v = (y + 0.5 - (sy - 2.5)) / 5.6, d = Math.hypot(u, v); if (d > 1) continue;
      const a = Math.atan2(v, u), pl = Math.floor((a + Math.PI) / (Math.PI / 5)) % 2; let t = 0 + (u * 0.6 - v * 0.8 > 0.35 ? 1 : 0) + (pl && d > 0.3 ? 0 : 1) - (u * 0.6 - v * 0.8 < -0.4 ? 1 : 0); if (d > 0.85) t = u * 0.6 - v * 0.8 > 0 ? 2 : 0; img.px(x, y, idx(VV, t)); }
    grid(img, Math.floor(cx) - 1, sy - 4, ['ab', 'cb'], { a: SV[3], b: SV[4], c: SV[2] }); }
  return []; });

// 25 a candle-less torchère: a tall silver stand (a baluster shaft with knops on a triangular base with paw feet) carrying a wide drip
//    pan with an empty socket; old wax run down from the pan and set cold; a crape ribbon tied round the shaft
const bareTorchere = () => mk(22, 68, (img) => {
  const yb = 67, cx = 10.5;
  // the base: three paws on a triangular plinth (one paw toward us, two at the sides)
  shape(img, (s) => { s.poly([[2, yb - 2], [19, yb - 2], [15, yb - 8], [6, yb - 8]], 1); }, { 1: bx(SV, 2, { hi: 1 }) });
  for (const x of [1, 9, 17]) grid(img, x, yb - 1, ['.ab.', 'abbc'], { a: SV[2], b: SV[3], c: SV[4] });
  // the shaft: a long baluster with knops
  shape(img, (s) => s.turn(cx, [[10, 1.5], [12, 3], [14, 1.5], [24, 1.5], [26, 2.5], [28, 1.5], [36, 2], [41, 3.5], [46, 3.5], [49, 2], [52, 1.5], [55, 3], [57, 4], [59, 2.5]], 1), { 1: cy(SV, 2) });
  // the drip pan and the empty socket
  for (let i = -6; i <= 6; i++) { img.px(Math.floor(cx) + i, 8, idx(SV, 3 + (i > 2 ? 1 : 0) + (i === 6 ? -1 : 0))); if (Math.abs(i) < 6) img.px(Math.floor(cx) + i, 9, SV[2]); }
  box(img, Math.floor(cx) - 2, 3, 5, 5, SV, 2, { hi: 2 }); for (let i = -1; i <= 1; i++) img.px(Math.floor(cx) + i, 3, DP[1]);
  // wax run down from the pan and set: dull ivory tongues, never a candle
  for (const [x, n] of [[Math.floor(cx) - 5, 3], [Math.floor(cx) + 3, 5], [Math.floor(cx) - 1, 2]]) for (let j = 0; j < n; j++) img.px(x, 9 + j, j === n - 1 ? GB[1] : GB[2]);
  // the crape ribbon tied round the shaft under the knop, its ends hanging
  for (let i = -3; i <= 3; i++) img.px(Math.floor(cx) + i, 30, idx(CR, 3 + (i > 1 ? 1 : 0))); grid(img, Math.floor(cx) + 1, 31, ['ab.', 'a.b', 'a..b', 'b...'], { a: CR[2], b: CR[3] });
  // tarnish in the knops' undersides
  for (const [x, y] of [[cx - 3, 46], [cx - 2, 47], [cx - 2, 27], [cx - 3, 58]]) on(img, Math.floor(x), y, SV[1]);
  return []; });

// 26 the polishers' stepladder: a black painted A-ladder seen side-on (the treads' ends on the front stile, the back legs splayed, a
//    platform at 72 with a rail), a hinge strap and a spreader cord, the paint worn to the wood on the treads; a pot of whiting and a rag
//    hooked on a tread
const stepladder = () => mk(36, 80, (img) => {
  const yb = 79, topY = 8;
  const fx = (y) => 15 - (y - topY) / (yb - topY) * 11;                                                          // the front stile's line
  // the back leg, from under the platform to the floor behind, and the front stile raked toward us
  rod(img, 18, topY + 2, 30, yb, LQ, 2, 2); rod(img, 15, topY, 4, yb, LQ, 2, 3);
  grid(img, 29, yb, ['abc'], { a: SV[2], b: SV[3], c: SV[4] }); grid(img, 3, yb, ['abc'], { a: SV[2], b: SV[3], c: SV[4] });   // silver shoes
  // the treads, seen on edge: each runs back from a rounded nosing just proud of the stile, worn pale in the middle where feet went
  const ys = [19, 28, 37, 46, 55, 64];
  ys.forEach((y, k) => { const x = Math.round(fx(y)); for (let i = -1; i < 8; i++) { const u = i / 8, worn = u > 0.15 && u < 0.6 && H(i, k, 5) > 0.3; img.px(x + i, y, worn ? DL[1 + (k % 2)] : LQ[3 + (i > 5 ? 1 : 0)]); img.px(x + i, y + 1, i < 0 ? LQ[2] : LQ[1]); } img.px(x - 2, y, LQ[2]); });
  // the platform and its hand-rail: a broad top step, a turned post at the back and the rail over to the front
  box(img, 9, topY, 14, 3, LQ, 2); for (let i = 12; i < 20; i++) img.px(i, topY, DL[2]); for (let i = 20; i < 23; i++) img.px(i, topY, LQ[4]);
  rod(img, 21, 0, 21, topY, LQ, 3, 2); rod(img, 11, 1, 21, 1, LQ, 3, 1); rod(img, 11, 1, 11, topY, LQ, 3, 1);
  grid(img, 20, 0, ['abc'], { a: SV[2], b: SV[4], c: SV[3] });
  // the folding stay between the legs: two iron bars meeting at a knuckle, the knuckle dropped (locked straight)
  rod(img, Math.round(fx(51)) + 1, 51, 18, 52, IR, 2, 1); rod(img, 18, 52, Math.round(18 + (51 - topY) / (yb - topY) * 12) - 1, 51, IR, 2, 1); grid(img, 17, 51, ['ab', 'bc'], { a: IR[4], b: IR[3], c: IR[1] });
  // a polishing cloth flung over the third tread, its ends hanging either side; the whiting pail hooked on the fifth
  const cy3 = ys[2], cx3 = Math.round(fx(cy3)) + 1; for (let j = 0; j < 8; j++) { const w = j < 1 ? 6 : 3; for (let i = 0; i < w; i++) img.px(cx3 + (j < 1 ? 0 : 3) + i, cy3 - 1 + j + (j ? 1 : 0) + (j && i === 2 ? (j > 5 ? 1 : 0) : 0), idx(LN, 1 + (i === w - 1 ? 1 : 0) - (j > 5 && i === 0 ? 1 : 0))); }
  for (let j = 2; j < 10; j++) img.px(cx3 - 1 - (j > 6 ? 1 : 0), cy3 + j, idx(LN, j % 4 === 3 ? 0 : 1));
  const py = ys[4], px0 = Math.round(fx(py)) + 6; img.px(px0, py + 2, IR[3]); img.px(px0 + 1, py + 3, IR[2]);
  shape(img, (s2) => s2.turn(px0 + 1.5, [[py + 4, 3], [py + 9, 2.5]], 1), { 1: cy(IR, 2) }); for (let i = -2; i <= 2; i++) img.px(px0 + 1 + i, py + 4, i === 2 ? LN[3] : LN[2]);
  return []; });

// 27 frames under a dust sheet: three frames of different heights leant together on two blocks, one linen sheet thrown over them all and
//    corded round, its folds falling from the frames' corners; a silver corner bared where the sheet has slid, the sheet's hem on the floor
const sheetedFrames = () => mk(52, 50, (img) => {
  const yb = 49;
  // the load's corners under the sheet set its silhouette: a tall frame at the back left, a middle one, a low one in front right
  const m = new Shape(img.w, img.h);
  m.poly([[2, yb], [3, 10], [6, 3], [22, 2], [25, 7], [26, 14], [38, 14], [40, 19], [45, 20], [48, 26], [49, yb]], 1);
  // the bared silver corner of the tall frame (its glass dim behind it), where the sheet has slid down
  mirror(img, 7, 6, 13, 30, { seed: 23, fox: 0.6, band: 0.22, pitch: 6, gx: 0.6 });
  frame(img, 3, 2, 21, 40, 4, SV, 3, { corners: true });
  const hem = (x) => Math.round(24 - x * 1.05 - Math.sin(x / 3) * 0.8);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (m.get(x, y) && !(x < 16 && y < hem(x))) m.set(x, y, 2);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (m.get(x, y) === 2) img.px(x, y, LN[1]);
  // the folds: hung from the frames' corners, each a lit crest with its hollow on the shadow side, fanning and dying out toward the floor
  const folds = [[[21, 3], [20, 20], [19, yb], 2], [[22, 4], [24, 14], [25, 24], 1], [[15, 10], [12, 28], [10, yb], 1], [[8, 19], [6, 34], [5, yb - 6], 1],
    [[26, 15], [27, 30], [28, yb], 2], [[27, 16], [31, 28], [33, 38], 1], [[25, 16], [23, 26], [22, 34], 1], [[38, 15], [36, 32], [35, yb], 1],
    [[40, 20], [40, 34], [41, yb], 2], [[41, 21], [44, 30], [46, 40], 1], [[46, 24], [47, 36], [47, yb - 2], 1]];
  for (const [p0, p1, p2, wd] of folds) { const n = Math.abs(p2[1] - p0[1]) * 2; for (let k = 0; k <= n; k++) { const t = k / n, u = 1 - t;
    const x = Math.round(u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0]), y = Math.round(u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1]);
    if (m.get(x, y) !== 2) continue; const strong = t < 0.6; for (let i = 0; i < wd; i++) if (m.get(x + i, y) === 2) img.px(x + i, y, LN[strong && i === wd - 1 && t < 0.25 ? 3 : 2]); if (m.get(x - 1, y) === 2) img.px(x - 1, y, LN[0]); } }
  // the sheet's edge over the bared corner, a soft rolled hem
  for (let x = 3; x < 16; x++) { const y = hem(x); on(img, x, y, LN[2]); on(img, x, y + 1, LN[3]); }
  // the cord round the load, sagging between the corners, knotted, a dangling end
  for (let x = 2; x < 50; x++) { const y = 30 + Math.round(Math.sin((x - 2) / 47 * Math.PI * 2.2) * 0.8 + (x - 2) * 0.04); if (m.get(x, y) === 2) { img.px(x, y, idx(RB, 1 + (x % 5 === 0 ? 1 : 0))); img.px(x, y + 1, LN[0]); } }
  grid(img, 30, 29, ['ab', 'cb', '.a', '.c'], { a: RB[2], b: RB[3], c: RB[1] });
  // the blocks it stands on, and the hem lying on the floor in broken folds
  box(img, 4, yb - 2, 8, 3, DL, 2); box(img, 38, yb - 2, 8, 3, DL, 2);
  for (let x = 1; x < 51; x++) if (m.get(x, yb - 3)) for (let j = 0; j < 2; j++) img.px(x, yb - j, idx(LN, 1 - j + (H(x >> 1, 4, 6) > 0.7 ? 1 : 0)));
  return []; });

export const ITEMS = [
  item('sf_mirror_screen', 'a four-leaf mirror screen', mirrorScreen),
  item('sf_lacquer_commode', 'a black lacquer commode', lacquerCommode),
  item('sf_drop_tray', 'a butler\'s tray of crystal drops', dropTray),
  item('sf_fallen_sconce', 'a fallen sconce', fallenSconce),
  item('sf_velvet_bench', 'a velvet window bench', velvetBench),
  item('sf_bare_torchere', 'a candle-less torchère', bareTorchere),
  item('sf_stepladder', 'the polishers\' stepladder', stepladder),
  item('sf_sheeted_frames', 'frames under a dust sheet', sheetedFrames),
];

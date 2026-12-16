// The Ossuary Catacombs scenery: WALL pieces, second part (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
//  sw_bone_chalice  Chalice of bones          30x46 [42] a chalice the monks built of bones against the wall: a bowl of curved ribs under a rim of knuckle
//                                                         ends, a stem of vertebrae round a kneecap knop, a foot of two thighbones splayed on a row of ends
//  sw_fenestella    Martyr's grille window    34x44 [40] a little marble frame round a dark slot into a martyr's tomb, a bronze lattice in it; pilgrims'
//                                                         cloths (brandea) tied on its bars to touch the relics, the sill worn hollow by hands
//  sw_strigil_panel Strigillated fragment     58x30 [46] a broken length of a marble sarcophagus front reset in the gallery wall: two fields of S-flutes
//                                                         round a laurel-wreathed roundel, a corner pilaster, the west end broken off ragged
//  sw_linen_pegs    The sexton's linen        52x44 [40] an oak peg-rail on two iron holdfasts: a winding sheet folded over one peg in heavy folds, a
//                                                         hank of linen bands looped over the next, a coil of cord; for the newly dead
//  sw_aumbry        Oil aumbry                44x38 [42] a square cupboard cut in the tufa and framed in oak, its door swung open flat to the wall on two
//                                                         strap hinges: inside, on two shelves, the holy-oil flasks, a lamp-filler, a jug and a bundle of wicks
import { path as kitPath, lerp, mk, item, lift, over, block, bar, bolt, nail, rustRun, ring, link, chain, chainS, hook, rope, twine, pole, board, solid, segD, circD, ellD, longBone, knob,
  vertebra, spine, phalanx, lucerna, flameStub, tufa, soot, shade, step, H, idx, cl, OL, TF, BO, CY, TC, FS, MB, PL, BZ, VG, I, WD, BK, DP, FL, MO, HL, LS, DT, FC, RB, RG, RU, BN, SR, CR,
  LM, ST, EA } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_bone_chalice
// a chalice the monks built of bones against the wall, as they built them in the charnel chapels: the bowl a nest of curved ribs laid side by side,
// a rim of knuckle ends along its lip, a stem of three vertebrae round a kneecap for the knop, a foot of two thighbones splayed out and down onto a
// row of bone ends; dark mortar in every gap
const boneChalice = () => mk(32, 48, (img) => { const cx = 16, rimY = 8, bowlH = 11, bw = 12.5;
  // the mortar bed the bones are pressed into (the chalice's outline), so it reads as one built thing
  const bowl = (X, Y) => Y >= rimY - 1 && Y <= rimY + bowlH && Math.abs(X - cx) <= bw * Math.sqrt(Math.max(0, 1 - Math.pow((Y - rimY + 1) / (bowlH + 1.5), 2.2)));
  for (let y = 0; y < 48; y++) for (let x = 0; x < 32; x++) { const X = x + 0.5, Y = y + 0.5; if (bowl(X, Y) || (Y > rimY + bowlH - 1 && Y < 37 && Math.abs(X - cx) < 3.5) || (Y >= 36 && Y <= 45 && Math.abs(X - cx) < 3 + (Y - 36) * 1.25)) img.px(x, y, DT[1]); }
  // the bowl: curved ribs, each an arc from the rim down round the belly, the near ones lit
  for (let k = 0; k < 7; k++) { const t = (k + 0.5) / 7, x0 = cx - bw + t * bw * 2, pts = []; for (let j = 0; j <= 10; j++) { const v = j / 10, Y = rimY + 1 + v * (bowlH - 1.5), half = bw * Math.sqrt(Math.max(0, 1 - Math.pow((Y - rimY + 1) / (bowlH + 1.5), 2.2))); pts.push([cx + (x0 - cx) * (half / bw), Y]); }
    rope(img, pts, { w: 2, R: BO, b: t > 0.7 ? 3 : 2, lay: 99 }); }
  // the rim: a row of knuckle ends along the lip
  for (let k = 0; k < 7; k++) knob(img, cx - bw + 1.6 + k * ((bw * 2 - 3.2) / 6), rimY, 1.7, { b: k > 4 ? 3 : 2 });
  // the stem: vertebrae over and under a kneecap knop
  vertebra(img, cx - 3, rimY + bowlH, 1, { b: 3 }); solid(img, (X, Y) => ellD(X, Y, cx + 0.5, 28.5, 3.6, 2.6), BO, 3, { box: [cx - 5, 25, cx + 5, 32], hw: 2, crown: 0.82 }); vertebra(img, cx - 3, 31, 1, { b: 2 });
  // the foot: two thighbones splayed out and down from under the stem, a row of bone ends at their feet
  longBone(img, cx - 1, 36, cx - 10, 44, { w: 2, b: 2, side: -1 }); longBone(img, cx + 1, 36, cx + 10, 44, { w: 2, b: 3 });
  for (let k = 0; k < 6; k++) knob(img, cx - 8.5 + k * 3.4, 45.4, 1.5, { b: k > 3 ? 3 : 2 });
  return []; });

// ------------------------------------------------------------ sw_fenestella
// a fenestella confessionis: a little marble frame round a dark slot that opens into a martyr's tomb, a cast bronze lattice in it; pilgrims let
// cloths down through it on cords to touch the relics and tied strips of them to the bars; the sill is worn hollow by hands and kisses
const fenestella = () => mk(34, 46, (img) => { const x0 = 3, x1 = 30, y0 = 3, y1 = 40, ox0 = 9, ox1 = 24, oy0 = 10, oy1 = 33;
  // the frame: a moulded marble surround (a lit roll on its top and east, a sunk fillet, the face), the sill projecting, an arched head to the slot
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const inO = x >= ox0 && x <= ox1 && y >= oy0 && y <= oy1, e = Math.min(x - x0, x1 - x, y - y0, y1 - y); if (inO) continue;
    let c = MB[2]; if (e === 0) c = y === y0 || x === x1 ? MB[4] : MB[1]; else if (e === 1) c = y === y0 + 1 || x === x1 - 1 ? MB[3] : MB[2]; else if (e === 2) c = MB[1];
    const ei = Math.min(ox0 - x, x - ox1, oy0 - y, y - oy1); if (ei === 1) c = y < oy0 || x > ox1 ? MB[1] : MB[3];
    img.px(x, y, c); }
  // the sill under the slot, its top worn hollow in the middle (a darker dip), its lit edge
  for (let x = ox0 - 3; x <= ox1 + 3; x++) { const dip = Math.abs(x - (ox0 + ox1) / 2) < 4; img.px(x, oy1 + 1, dip ? MB[2] : MB[4]); img.px(x, oy1 + 2, MB[3]); img.px(x, oy1 + 3, MB[1]); }
  // the slot: black, a dim glint deep inside
  for (let y = oy0; y <= oy1; y++) for (let x = ox0; x <= ox1; x++) img.px(x, y, (x - ox0) + (oy1 - y) < 3 ? DP[1] : DP[0]);
  // the lattice: bronze bars on the diagonals at a 4 px pitch (the rising set lit, the falling set in shade), a boss at each crossing, a bar round it
  for (let y = oy0; y <= oy1; y++) for (let x = ox0; x <= ox1; x++) { const vx = (x - ox0) % 5, hy = (y - oy0 - 1) % 7, strap = hy === 0 || hy === 1, rod = vx === 2 || vx === 3;
    if (strap && rod) img.px(x, y, hy === 0 ? BZ[4] : BZ[2]); else if (strap) img.px(x, y, hy === 0 ? BZ[3] : BZ[1]); else if (rod) img.px(x, y, vx === 3 ? BZ[3] : BZ[1]); }
  for (let x = ox0; x <= ox1; x++) { img.px(x, oy0, BZ[3]); img.px(x, oy1, BZ[1]); } for (let y = oy0; y <= oy1; y++) { img.px(ox0, y, BZ[1]); img.px(ox1, y, BZ[3]); }
  for (const [x, y] of [[ox0 + 2, oy1 - 1], [ox0 + 3, oy1 - 1], [ox1 - 1, oy0 + 6]]) img.px(x, y, VG[1]);
  // the cloths: strips of linen and wool tied to the bars, hanging, a cord let down through the lattice into the dark
  const strip = (x, y, len, R, b, dr) => { for (let j = 0; j < len; j++) { const X = x + Math.round(Math.sin(j / 3 + x) * 0.7 + dr * j / len); img.px(X, y + j, idx(R, b + (j === 0 ? 1 : 0))); if (j < len - 2) img.px(X + 1, y + j, idx(R, b - 1 + (j === 0 ? 1 : 0))); } img.px(x - 1, y, idx(R, b)); img.px(x + 2, y, idx(R, b - 1)); };
  strip(11, oy0 + 9, 9, CR, 1, -0.5); strip(19, oy0 + 4, 12, HL, 4, 0.6); strip(14, oy0 + 16, 7, RB, 2, 0); strip(22, oy0 + 15, 13, CR, 0, 0.5);
  twine(img, [[17, oy1 + 2], [17.5, oy0 + 12], [16.6, oy0 + 6]], RG, 2);
  // the lintel's worn lettering above the slot, a crack in the frame
  for (let x = 10; x <= 23; x += 2) if (H(x, 1, 91) > 0.3) { img.px(x, 6, MB[1]); img.px(x, 7, MB[1]); if (H(x, 2, 91) > 0.5) img.px(x, 5, MB[1]); }
  for (const [x, y] of [[27, 22], [28, 23], [28, 24], [29, 25]]) img.px(x, y, MB[0]);
  return []; });

// ------------------------------------------------------------ sw_strigil_panel
// a broken length of a strigillated marble sarcophagus front, reused by the diggers as walling: two fields of S-shaped flutes running toward a
// roundel in a laurel wreath, a plain corner pilaster at the east end, mouldings top and foot; its west end snapped off ragged, damp in the flutes
const strigilPanel = () => mk(60, 32, (img) => { const x0 = 2, x1 = 57, y0 = 3, y1 = 28, mx = 34, ft0 = y0 + 3, ft1 = y1 - 3, rr = 6.2;
  const westEdge = (y) => x0 + Math.round(2 + Math.sin(y * 1.7) * 1.5 + (y > 15 ? 3 : 0) + (H(y >> 1, 1, 95) > 0.5 ? 1 : 0));
  for (let y = y0; y <= y1; y++) for (let x = westEdge(y); x <= x1; x++) { let c;
    // mouldings: a lit fillet and a hollow at top and foot
    if (y === y0) c = MB[x > 40 ? 4 : 3]; else if (y === y0 + 1) c = MB[2]; else if (y === y0 + 2) c = MB[1];
    else if (y === y1) c = MB[1]; else if (y === y1 - 1) c = MB[3]; else if (y === y1 - 2) c = MB[1];
    else if (x >= x1 - 5) c = x === x1 ? MB[3] : x === x1 - 5 ? MB[1] : x === x1 - 4 ? MB[3] : MB[2];     // the pilaster
    else { // the flutes: S-curves, mirrored either side of the roundel; the flank toward the light lit, the hollow dark
      const t = (y - ft0) / (ft1 - ft0), side = x < mx ? 1 : -1, dx = side * 2.6 * Math.sin(Math.PI * 2 * (t - 0.25)) * (0.5 + 0.5 * Math.sin(Math.PI * t)), ph = ((x - dx) % 4 + 4) % 4;
      c = ph < 1 ? MB[1] : ph < 2 ? MB[2] : ph < 3 ? MB[3] : MB[2]; }
    img.px(x, y, c); }
  // the roundel and its wreath: a sunk disc, a ring of laurel leaves (pairs along the ring, lit on the upper right), ribbon ends below
  for (let y = 0; y < 32; y++) for (let x = mx - 9; x <= mx + 9; x++) { const d = Math.hypot(x + 0.5 - mx, y + 0.5 - 15.5); if (d > rr + 2.4) continue; const a = Math.atan2(y + 0.5 - 15.5, x + 0.5 - mx), lit = Math.cos(a) * 0.6 - Math.sin(a) * 0.8;
    if (d < rr - 1) img.px(x, y, d < rr - 2 ? MB[2] : MB[1]); else { const leaf = Math.floor((a + Math.PI) / (Math.PI / 7)) % 2; img.px(x, y, lit > 0.3 ? MB[leaf ? 4 : 3] : lit < -0.3 ? MB[leaf ? 1 : 2] : MB[leaf ? 3 : 2]); } }
  for (const [x, y] of [[mx - 2, 23], [mx - 3, 24], [mx - 3, 25], [mx + 2, 23], [mx + 3, 24], [mx + 3, 25]]) img.px(x, y, MB[3]);
  // the snapped west end: a lit break where it faces east, the core darker; damp darkening the lower flutes, a crack
  for (let y = y0; y <= y1; y++) { const x = westEdge(y); img.px(x, y, MB[1]); img.px(x + 1, y, MB[2]); }
  shade(img, 2, 20, 30, 7, 1, (x, y) => H(x >> 1, y >> 2, 96) > 0.5 && y > 21);
  for (const [x, y] of [[48, 4], [48, 5], [47, 6], [47, 7], [46, 8]]) img.px(x, y, MB[0]);
  return []; });

// undyed linen, held down: shadow, fold, body, lit fold, crest
const LN = [DT[1], RB[1], CR[0], CR[1], CR[2], CR[3]];

// ------------------------------------------------------------ sw_linen_pegs
// the sexton's peg-rail: an oak rail held to the tufa by two iron holdfasts, three turned pegs; a winding sheet folded double over the first (its
// folds running out from the peg, the front half shorter with a turned hem, the back half below it in its shadow), a hank of linen bands looped
// over the second, a coil of cord on the third with its whipped tail hanging
const linenPegs = () => mk(56, 46, (img) => { const ry = 5, pegs = [16, 31, 44];
  board(img, 2, ry, 52, 5, WD, 2, { seed: 5 }); img.px(2, ry, WD[1]); img.px(53, ry, WD[3]);
  for (const hx of [6, 49]) { bar(img, hx, ry - 3, 2, 11, 2, I); nail(img, hx, ry - 3); nail(img, hx, ry + 6); }
  const peg = (x) => solid(img, (X, Y) => circD(X, Y, x + 0.5, ry + 2.5, 1.7), WD, 3, { box: [x - 2, ry, x + 3, ry + 5], hw: 1.4, crown: 0.75 });
  // the winding sheet: folded double over the rail between the holdfast and the second peg, a flat top over the rail, straight hanging folds; the
  // near half shorter with a turned hem, the far half below it in its shadow
  const sx0 = 9, sx1 = 25, hem = (x) => 23 + Math.round(Math.sin(x * 0.9) * 0.7), fo = (x, y) => Math.sin((x - sx0) * 1.3 + Math.sin(y * 0.18) * 0.8), foot = (x) => 39 + Math.round(fo(x, 39) * 0.9);
  for (let y = ry - 1; y <= 41; y++) for (let x = sx0; x <= sx1; x++) { const sway = y > 26 ? Math.round((y - 26) * 0.06) : 0, X = x - sway; if (X < sx0 || X > sx1 || y > foot(X)) continue; const back = y > hem(X), sl = Math.cos((X - sx0) * 1.3 + Math.sin(y * 0.18) * 0.8);
    let t = sl > 0.45 ? 3 : sl < -0.55 ? 1 : 2; if (X === sx1) t += 1; else if (X === sx0) t -= 1; if (y === ry - 1) t = 4; else if (y === ry) t = 3;
    if (back) { t -= 1; if (y <= hem(X) + 2) t = 1; } else if (y === hem(X)) t = sl > -0.2 ? 3 : 2; else if (y === hem(X) - 1) t = Math.min(t, 2);
    if (y === foot(X)) t = Math.max(1, t - 1); img.px(x, y, idx(LN, cl(t, 0, 4))); }
  // the hank of bands: nested loops off the second peg, the near ones lighter, two loose ends hanging longer
  const bx = pegs[1] + 0.5; for (let k = 3; k >= 0; k--) { const d = 13 + k * 3, w = 2.4 + k * 0.5, s0 = k % 2 ? 0.6 : -0.6, y0 = ry + 2;
    rope(img, [[bx - 0.8 + s0, y0], [bx - w + s0, y0 + d * 0.45], [bx - w * 0.6 + s0, y0 + d * 0.88], [bx + s0, y0 + d], [bx + w * 0.6 + s0, y0 + d * 0.88], [bx + w + s0, y0 + d * 0.45], [bx + 0.8 + s0, y0]], { w: 2, R: LN, b: k > 1 ? 1 : 2, lay: 99 }); }
  rope(img, [[bx + 1, ry + 3], [bx + 2.5, ry + 14], [bx + 2, ry + 27], [bx + 3, ry + 33]], { w: 2, R: LN, b: 2, lay: 99 }); rope(img, [[bx - 1, ry + 3], [bx - 1.6, ry + 16], [bx - 1, ry + 25]], { w: 2, R: LN, b: 1, lay: 99 });
  // the coil of cord: three sagging turns hung on the third peg, a tail with a whipped end
  const cx = pegs[2] + 0.5; for (let k = 0; k < 3; k++) { const r = 4.4 + k * 0.9, cy = ry + 2 + r + 0.6 + k * 0.4, pts = []; for (let j = 0; j <= 24; j++) { const a = -Math.PI / 2 + j / 24 * Math.PI * 2; pts.push([cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * (Math.sin(a) > 0 ? 1.12 : 1)]); } rope(img, pts, { w: 2, R: RG, b: 2 + (k === 2 ? 1 : 0) }); }
  rope(img, [[cx + 3, ry + 14], [cx + 4.5, ry + 20], [cx + 4, ry + 27], [cx + 5, ry + 31]], { w: 2, R: RG, b: 2 }); for (const [x, y] of [[cx + 4, ry + 31], [cx + 5, ry + 31], [cx + 4, ry + 32], [cx + 5, ry + 32]]) img.px(Math.round(x), y, I[2]);
  peg(pegs[1]); peg(pegs[2]);
  return []; });

// ------------------------------------------------------------ sw_aumbry
// an aumbry: a square cupboard cut into the tufa and framed in oak, where the holy oil for the dead was kept; its plank door swung open flat to
// the wall on two strap hinges (its inside face: two ledges and a brace, the hinge knuckles at the post, a hasp on the free edge); inside, on two
// shelves, the oil flasks (two of clay, one of green glass), a bronze lamp-filler, a clay jug and a tied bundle of wicks
const aumbry = () => mk(46, 42, (img) => { const fx0 = 17, fx1 = 43, fy0 = 2, fy1 = 38, ix0 = fx0 + 3, ix1 = fx1 - 3, iy0 = fy0 + 3, iy1 = fy1 - 3, sh = [14, 24];
  // the recess: the back in shadow under the lintel, the west cheek (facing the light) lit, worn tufa
  for (let y = iy0; y <= iy1; y++) for (let x = ix0; x <= ix1; x++) { let c = TF[2]; if (y < iy0 + 3) c = TF[1]; else if (x <= ix0 + 1) c = x === ix0 ? TF[3] : TF[4]; else if (x >= ix1) c = TF[1]; else if (H(x >> 1, y >> 2, 71) > 0.82) c = TF[1]; img.px(x, y, c); }
  // the oak frame: posts, lintel, sill (lit top and east), pegged at the corners
  board(img, fx0, fy0, fx1 - fx0 + 1, 3, WD, 3, { seed: 3 }); board(img, fx0, fy1 - 2, fx1 - fx0 + 1, 3, WD, 2, { seed: 4, hi: 2 });
  board(img, fx0, fy0 + 3, 3, fy1 - fy0 - 5, WD, 2, { vert: true, seed: 6 }); board(img, fx1 - 2, fy0 + 3, 3, fy1 - fy0 - 5, WD, 3, { vert: true, seed: 7 });
  for (const [x, y] of [[fx0 + 1, fy0 + 1], [fx1 - 1, fy0 + 1], [fx0 + 1, fy1 - 1], [fx1 - 1, fy1 - 1]]) { img.px(x, y, WD[1]); }
  // the shelves
  for (const y of sh) { for (let x = ix0; x <= ix1; x++) { img.px(x, y, WD[4]); img.px(x, y + 1, WD[2]); } for (let x = ix0; x <= ix1; x++) over(img, x, y + 2, step(img.get(x, y + 2), -1)); }
  // top shelf: three flasks (clay, green glass, clay)
  const flask = (x, base, R, b, h) => { solid(img, (X, Y) => Math.min(circD(X, Y, x + 0.5, base - 2.2, 2.4), segD(X, Y, x + 0.5, base - 3, x + 0.5, base - h) - 0.7), R, b, { box: [x - 3, base - h - 1, x + 3, base], hw: 1.5, crown: 0.7 }); img.px(x, base - h, idx(R, b + 1)); img.px(x + 1, base - h, idx(R, b)); };
  flask(ix0 + 4, sh[0] - 1, CY, 2, 6); flask(ix0 + 10, sh[0] - 1, VG, 1, 5); flask(ix0 + 16, sh[0] - 1, CY, 3, 7);
  // middle shelf: the bronze lamp-filler (a squat pot, a long spout to the east, a loop handle) and the bundle of wicks lying tied
  solid(img, (X, Y) => Math.min(ellD(X, Y, ix0 + 6, sh[1] - 3.2, 3.6, 2.8), segD(X, Y, ix0 + 8, sh[1] - 4, ix0 + 12, sh[1] - 7) - 0.6), BZ, 2, { box: [ix0 + 1, sh[1] - 9, ix0 + 13, sh[1] - 1], hw: 1.6, crown: 0.75 });
  for (const [x, y] of [[ix0 + 2, sh[1] - 5], [ix0 + 1, sh[1] - 4], [ix0 + 1, sh[1] - 3], [ix0 + 2, sh[1] - 2]]) img.px(x, y, BZ[2]);
  for (let k = 0; k < 3; k++) for (let x = ix0 + 14; x <= ix1 - 1; x++) img.px(x, sh[1] - 1 - k, idx(LN, k === 2 ? 3 : k === 1 ? 2 : 1));
  for (let k = 0; k < 3; k++) { img.px(ix0 + 17, sh[1] - 1 - k, RG[1]); img.px(ix0 + 18, sh[1] - 1 - k, RG[2]); } img.px(ix1, sh[1] - 2, LN[2]); img.px(ix1, sh[1] - 1, LN[1]);
  // the bottom: a clay jug with its handle, an oil stain spread under it
  const jx = ix0 + 9, jb = iy1; solid(img, (X, Y) => Math.min(ellD(X, Y, jx + 0.5, jb - 3.6, 3.6, 3.6), segD(X, Y, jx + 0.5, jb - 6, jx + 0.5, jb - 9) - 1.4), CY, 2, { box: [jx - 4, jb - 11, jx + 5, jb], hw: 1.8, crown: 0.72 });
  for (const [x, y] of [[jx - 1, jb - 10], [jx + 2, jb - 10]]) img.px(x, y, CY[3]); ring(img, jx - 3.5, jb - 5.5, 1.4, 2.6, CY, 2, { skip: (x) => x > jx - 3 });
  for (let x = jx - 6; x <= jx + 6; x++) if (Math.abs(x - jx) < 6 - (x % 2)) over(img, x, jb, TF[1]);
  // the door, swung round flat to the wall west of the post: three planks (its inside face), two ledges and a brace, clenched nails
  const dx0 = 2, dx1 = 15, dy0 = fy0 + 2, dy1 = fy1 - 2;
  for (let k = 0; k < 3; k++) { const a = dx0 + Math.round(k * (dx1 - dx0 + 1) / 3), b = dx0 + Math.round((k + 1) * (dx1 - dx0 + 1) / 3) - 1; board(img, a, dy0, b - a + 1, dy1 - dy0 + 1, WD, 2, { vert: true, seed: 20 + k }); }
  for (const y of [dy0 + 4, dy1 - 6]) board(img, dx0, y, dx1 - dx0 + 1, 3, WD, 3, { seed: 30 + y });
  pole(img, dx0 + 2, dy1 - 7, dx1 - 2, dy0 + 8, 2, WD, 3);
  for (const y of [dy0 + 5, dy1 - 5]) for (const x of [dx0 + 2, dx0 + 7, dx1 - 2]) { img.px(x, y, I[3]); img.px(x + 1, y, I[1]); }
  // the hinges: knuckles at the post, the strap ends turned round the door's edge; a hasp hanging on the free edge
  for (const y of [dy0 + 4, dy1 - 6]) { for (let j = 0; j < 4; j++) { img.px(dx1 + 1, y + j - 0.5 | 0, I[j === 0 ? 4 : 2]); img.px(dx1, y + j, I[j === 0 ? 3 : 1]); } for (let x = dx1 - 4; x < dx1; x++) img.px(x, y + 1, I[2]); }
  for (let j = 0; j < 5; j++) { img.px(dx0, 18 + j, I[j === 0 ? 3 : 2]); img.px(dx0 + 1, 18 + j, I[1]); } img.px(dx0, 23, I[3]); img.px(dx0 + 1, 23, I[2]); img.px(dx0, 24, I[2]);
  for (let y = dy0; y <= dy1; y++) img.px(dx1 + 1, y, img.a(dx1 + 1, y) ? img.get(dx1 + 1, y) : DP[0]);
  return []; });

export const ITEMS = [
  lift(item('sw_bone_chalice', 'A chalice built of bones against the wall: a bowl of curved ribs under a rim of knuckle ends, a stem of vertebrae round a kneecap knop, a foot of two thighbones splayed onto a row of bone ends, dark mortar in every gap', 'wall', boneChalice), 42),
  lift(item('sw_fenestella', 'A martyr\'s grille window: a little moulded marble frame round a dark slot into the tomb, a cast bronze lattice in it, pilgrims\' cloth strips tied on its bars and a cord let down through it, the sill worn hollow by hands', 'wall', fenestella), 40),
  lift(item('sw_strigil_panel', 'A broken length of a strigillated marble sarcophagus front reused as walling: two fields of S-flutes running to a laurel-wreathed roundel, a corner pilaster, mouldings, the west end snapped off ragged, damp in the flutes', 'wall', strigilPanel), 46),
  lift(item('sw_linen_pegs', 'The sexton\'s peg-rail: an oak rail on two iron holdfasts, a winding sheet folded double over one peg, a hank of linen bands looped over the next, a coil of cord with its whipped tail on the third', 'wall', linenPegs), 40),
  lift(item('sw_aumbry', 'An oil aumbry: a square cupboard cut in the tufa and framed in oak, its plank door swung open flat to the wall on its hinges; inside on two shelves the holy-oil flasks, a bronze lamp-filler, a bundle of wicks and a clay jug', 'wall', aumbry), 42),
];

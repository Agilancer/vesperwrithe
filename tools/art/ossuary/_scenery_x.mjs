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

export const ITEMS = [
  lift(item('sw_bone_chalice', 'A chalice built of bones against the wall: a bowl of curved ribs under a rim of knuckle ends, a stem of vertebrae round a kneecap knop, a foot of two thighbones splayed onto a row of bone ends, dark mortar in every gap', 'wall', boneChalice), 42),
  lift(item('sw_fenestella', 'A martyr\'s grille window: a little moulded marble frame round a dark slot into the tomb, a cast bronze lattice in it, pilgrims\' cloth strips tied on its bars and a cord let down through it, the sill worn hollow by hands', 'wall', fenestella), 40),
  lift(item('sw_strigil_panel', 'A broken length of a strigillated marble sarcophagus front reused as walling: two fields of S-flutes running to a laurel-wreathed roundel, a corner pilaster, mouldings, the west end snapped off ragged, damp in the flutes', 'wall', strigilPanel), 46),
];

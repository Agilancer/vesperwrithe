// THE KEEP'S EXTRAS ROSTER (22; the earlier library had none). Sizes in px; Straker is 64 tall, a door 72 x 42, a course 8.
// Decals and weathering, 10 (_extras_a; overlays, no outline):
//   ex_limewash_patch   Limewash over a repaired course                wall   44 x 24  new stones in one course washed to match, brush-streaked, flaking at its spill, runs
//   ex_wine_stain       Wine spilt across the flags                    floor  40 x 10  a level pool of wine-dark lees, splashes up the wall foot
//   ex_sconce_scorch    Scorch above a sconce                          wall   22 x 34  a banded soot fan, darkest and narrowest where the flame stood
//   ex_portrait_ghost   Where a portrait hung                          wall   34 x 42  a clean rectangle in smoked stone, the nail and its snapped cord, scuffs
//   ex_cracked_tile     Heraldic tiles set in the wall, one cracked    wall   34 x 18  two encaustic tiles (bell, border), the right one cracked, a corner fallen
//   ex_smoke_licks      Smoke-licks over an opening                    wall   44 x 22  tongues of soot rolled up from a hearth mouth or a door head
//   ex_hound_scratches  A hound-scratched door foot                    floor  22 x 36  raked claw gouges at hound height, pale oak in their lips, mud at the foot
//   ex_tapestry_dust    Dust under a tapestry                          floor  40 x  8  a drift of grey fluff along the wall foot, fallen threads, a lost tassel
//   ex_water_stain      A leak's tide stain                            wall   26 x 44  a damp tongue with tide lines, lime bloom at its edges, three drip trails
//   ex_runner_end       The worn end of a runner                       floor  48 x 10  the oxblood runner flat, then rucked, its frayed end turned up
// Trims, 6 (_extras_b; outlined):
//   ex_door_frame_oak   Carved oak door frame                          floor  66 x 94  moulded jambs on plinths, scrolled consoles, hounds coursing to the bell boss; 42 x 72 opening
//   ex_linenfold_end    Linenfold dado end                             floor  55 x 40  the last two bays of a linenfold dado, capping and skirting returned on a carved end post
//   ex_egg_dart_cornice Egg-and-dart cornice                           wall   96 x 12  oak cornice length: fillet, egg-and-dart ovolo with gilt darts, dentils, bead-and-reel
//   ex_picture_rail     Gilt picture rail with hooks                   wall   96 x 18  a beaded gilt moulding, two brass hooks, one with its tasselled cord still on it
//   ex_heraldic_corbel  Heraldic corbel                                wall   22 x 30  a hall-stone corbel: moulded abacus, a hound's mask, the house shield, a pendant
//   ex_hound_newel      Newel post with a hound finial                 floor  18 x 58  a chamfered oak newel with stops, moulded cap, a seated hound on top
// Columns and piers, 4 (_extras_c; floor, outlined):
//   ex_pier_banner      Clustered pier with a banner band              32 x 128  hall-stone shafts in 8 px drums, an oxblood band and its hanging banner with the bell
//   ex_oak_post_antlers Carved oak post with a hound-and-antler capital 38 x 126  a chamfered oak post on a stone pad, two hound heads and a stag's antlers under the bolster
//   ex_marble_bell_column Marble column with a gilt bell collar        28 x 124  dark veined marble on an attic base, the castle's bell as a gilt collar under the capital
//   ex_hood_springer    Fireplace jamb and hood springer               40 x 120  a roll-moulded hall-stone jamb, a capital carved with the bell, three corbel courses, the hood's foot
// Light fixtures, 2 (_extras_c; with flames):
//   ex_torch_bracket    Wrought-iron hall torch bracket                wall   26 x 44  a scrolled wall plate, a twisted arm, a cup ring holding a pitch-wrapped torch (flame 84 up)
//   ex_lamp_corona      Lamp corona of the hall                        ceil   64 x 72  an iron hoop on four chains from a ring on a ceiling hook, seven bronze oil lamps in cups, a bell pendant
import { X, idx, hash, W, CP, CPo, HL, DP, LM, Wd, G, GD, Z, ASH, I, Lt, E, rc, hl, vl, over, blob, cell2, seg, tassel, bellG } from './_extras_kit.mjs';

// ---- a limewashed patch over a repaired course: new stones set in one course and washed over to match, the wash streaked by the brush,
// thin and flaking where it spills onto the old courses above and below, the new joints showing through, a few runs of wash under it
const limePatch = (img) => {
  const yT = (x) => 6 - Math.round(1.5 + 1.5 * Math.sin(x / 4.3) + hash(x >> 1, 3) * 1.2), yB = (x) => 15 + Math.round(1.2 + 1.2 * Math.sin(x / 3.7 + 2) + hash(x >> 1, 5) * 1.2);
  const xL = (y) => 4 - Math.round(hash(y >> 1, 7) * 3), xR = (y) => 39 + Math.round(hash(y >> 1, 9) * 3);
  for (let y = 0; y < 22; y++) for (let x = 0; x < 44; x++) { if (y < yT(x) || y > yB(x) || x < xL(y) || x > xR(y)) continue;
    const core = y >= 7 && y <= 14, edge = y === yT(x) || y === yB(x) || x === xL(y) || x === xR(y);
    if (!core) { if (edge) { if (cell2(x, y, 2) > 0.45) img.px(x, y, LM[0]); } else if (cell2(x, y, 4) > 0.18) img.px(x, y, LM[1]); continue; }   // thin over the old stone, flaking at its edge
    const stroke = (y + (x >> 3)) % 3 === 0 && cell2(x, y, 6) > 0.35; img.px(x, y, stroke ? LM[2] : LM[1]); }        // brush strokes run along the course
  for (let x = 2; x < 42; x++) for (const y of [6, 15]) if (img.a(x, y)) img.px(x, y, LM[0]);                      // the bed joints of the new course, through the wash
  for (const [x, y0, y1] of [[15, 7, 14], [30, 7, 14], [9, 2, 5], [24, 2, 5], [21, 16, 19], [37, 16, 19]]) for (let y = y0; y <= y1; y++) if (img.a(x, y)) img.px(x, y, LM[0]);   // and the perpends
  for (const [x, len] of [[11, 3], [26, 2], [34, 3]]) { const y0 = yB(x) + 1; for (let j = 0; j < len; j++) img.px(x, y0 + j, j === len - 1 ? LM[0] : LM[1]); }   // runs of wash
};

// ---- wine stain: lees spilt across the flags, the pool's surface level, its ends thin; a few drops thrown up the wall foot
const wine = (img) => {
  for (let x = 1; x < 39; x++) { const e = Math.min(x - 1, 38 - x), d = e < 2 ? 1 : e < 7 ? 2 : 3; for (let j = 0; j < d; j++) img.px(x, 9 - j, j === d - 1 ? CPo[2] : j === 0 ? CPo[0] : CPo[1]); }
  hl(img, 24, 7, 6, CPo[3]); hl(img, 9, 9, 7, DP[0]);                                                               // the light on the pool; its deepest lees
  for (const [x, y, run] of [[6, 4, 1], [13, 2, 2], [20, 5, 0], [31, 3, 1], [35, 5, 0]]) { hl(img, x, y, 2, CPo[2]); img.px(x + 1, y, CPo[3]); for (let j = 0; j < run; j++) img.px(x, y + 1 + j, CPo[1]); }
};

// ---- scorch above a sconce: a soot fan in hard bands, darkest at the narrow heart where the flame stood, widening and thinning upward
const scorch = (img) => {
  for (let y = 0; y < 34; y++) { const f = 1 - y / 33, hw = Math.round(2.5 + 8.5 * Math.pow(f, 0.8)) + (hash(y >> 1, 2, 7) > 0.65 ? 1 : 0), cx = 11 + Math.round(f * 1.5);
    for (let x = cx - hw; x < cx + hw; x++) { const d = Math.abs(x - cx + 0.5) / hw, t = d * 0.8 + f * 0.55 + (cell2(x, y, 5) > 0.82 ? 0.12 : 0);
      if (f > 0.78 && cell2(x, y, 9) < (f - 0.78) * 4.5) continue;                                                    // the top breaks up in clusters
      img.px(x, y, t < 0.38 ? HL[0] : t < 0.72 ? HL[1] : HL[2]); } }
  hl(img, 9, 33, 4, DP[0]);
};

// ---- where a portrait hung: the wall round it smoked and grimed, the rectangle it covered left clean; the nail, a stub of cord, scuffs at its foot
const ghost = (img) => {
  const x0 = 7, y0 = 9, x1 = 26, y1 = 36;
  for (let y = 0; y < 42; y++) for (let x = 0; x < 34; x++) { if (x >= x0 && x <= x1 && y >= y0 && y <= y1) continue;
    const dx = Math.max(x0 - x, 0, x - x1), dy = Math.max(y0 - y, 0, y - y1), d = Math.hypot(dx, dy), along = dy ? x : y,
      lim = (y < y0 ? 7 : y > y1 ? 3.5 : 5) + hash(along >> 1, dy ? (y < y0 ? 1 : 2) : (x < x0 ? 3 : 4), 6) * 2.5;
    if (d > lim) continue; img.px(x, y, y < y0 && d <= 2.2 ? HL[1] : d > lim - 1.6 && cell2(x, y, 8) > 0.5 ? HL[3] : HL[2]); }
  rc(img, 16, 1, 2, 2, I[2]); img.px(17, 1, I[4]); hl(img, 16, 3, 2, DP[0]);                                       // the nail
  seg(img, 16, 3, 14, 6, Lt[2]); img.px(14, 7, Lt[1]); seg(img, 17, 3, 19, 5, Lt[3]);                               // the cord, snapped both sides
  hl(img, x0, y1 - 1, 3, HL[4]); hl(img, x1 - 2, y1 - 1, 3, HL[4]);                                                  // the frame's corners scuffed the stone
};

// ---- two heraldic tiles set in the wall: encaustic oxblood with the bell and a border inlaid in cream; the right one cracked, its corner fallen
const tile = (img) => {
  const CR = E.creamH;
  rc(img, 0, 0, 34, 18, HL[1]);                                                                                     // the mortar bed round them
  for (const tx of [1, 17]) { for (let y = 1; y < 17; y++) for (let x = tx; x < tx + 16; x++) { const u = x - tx, v = y - 1;
      let c = (u === 15 || v === 0) ? CP[3] : (u === 0 || v === 15) ? CP[1] : CP[2];
      if ((u === 2 || u === 13) && v >= 2 && v <= 13 || (v === 2 || v === 13) && u >= 2 && u <= 13) c = CR[u === 13 || v === 2 ? 3 : 2];
      if ((u < 2 || u > 13) && (v < 2 || v > 13) && !(u === 0 || v === 0 || u === 15 || v === 15)) c = CR[2]; img.px(x, y, c); }
    bellG(img, tx + 8, 4, CR, 2); hl(img, tx + 12, 1, 2, CP[4]); }                                                    // the bell; a glint on the glaze
  const cr = [[25, 1], [24, 4], [26, 7], [24, 10], [22, 13]]; for (let i = 0; i + 1 < cr.length; i++) { seg(img, cr[i][0], cr[i][1], cr[i + 1][0], cr[i + 1][1], DP[0]); seg(img, cr[i][0] + 1, cr[i][1] + 1, cr[i + 1][0] + 1, cr[i + 1][1] + 1, CP[1]); }
  for (let y = 11; y < 17; y++) for (let x = 27; x < 33; x++) { const k = (x - 27) + (y - 11); if (k < 5) continue; img.px(x, y, k === 5 ? DP[0] : k === 6 ? HL[0] : (x + y) % 5 === 0 ? HL[3] : HL[2]); }   // the bed behind the fallen corner
  rc(img, 29, 17, 3, 1, CP[1]);                                                                                     // the fallen piece's dust
};

// ---- smoke-licks: rounded tongues of soot rolled up off the head of an opening, merged at their feet into one band
const licks = (img) => {
  const T = [[5, 9, 4], [13, 15, 5], [22, 20, 6], [30, 12, 5], [38, 17, 5]];
  for (let y = 0; y < 22; y++) for (let x = 0; x < 44; x++) { let best = 9;
    for (const [cx, hgt, hw] of T) { const up = 21 - y, t = up / hgt; if (t > 1) continue; const w = hw * Math.pow(1 - t * t, 0.5) + 1.5 * (1 - t), lean = t * t * 2;
      const d = Math.abs(x + 0.5 - cx - lean) / Math.max(w, 0.6); best = Math.min(best, d * 0.7 + t * 0.55); }
    if (21 - y < 5) best = Math.min(best, (21 - y) / 5 * 0.62 + (x < 2 || x > 41 ? 0.2 : 0));
    best += cell2(x, y, 4) > 0.8 ? 0.1 : 0; if (best < 0.36) img.px(x, y, HL[1]); else if (best < 0.8 && (best < 0.62 || cell2(x, y, 6) > 0.3)) img.px(x, y, HL[2]); }
  hl(img, 0, 21, 44, HL[0]);
};

// ---- a hound-scratched door foot: rakes of three or four claws dragged down and to the left at the heights a hound reaches, their lower lips pale; mud
const scratches = (img) => {
  for (const [x, y, lens] of [[10, 2, [5, 8, 7, 4]], [4, 12, [6, 9, 9, 5]], [12, 20, [4, 6, 5]]]) lens.forEach((len, k) => { for (let j = 0; j < len; j++) {
    const gx = x + k * 3 - Math.round(j * 0.45), gy = y + j + (k === 0 || k === lens.length - 1 ? 1 : 0); img.px(gx, gy, Wd[0]); if (j > 0 && j < len - 1) img.px(gx + 1, gy, j > len / 2 ? Wd[4] : Wd[1]); } });
  for (const [x, y] of [[8, 30], [11, 29], [14, 30]]) { rc(img, x, y, 2, 2, Z.dirt[2]); img.px(x + 1, y, Z.dirt[3]); }
  rc(img, 9, 32, 5, 2, Z.dirt[2]); hl(img, 10, 32, 4, Z.dirt[3]); hl(img, 3, 35, 17, Z.dirt[1]); rc(img, 5, 33, 4, 2, Z.dirt[1]); hl(img, 6, 33, 2, Z.dirt[2]); rc(img, 15, 34, 3, 1, Z.dirt[2]);   // a paw, splashed mud at the foot
};

// ---- dust under a tapestry: a drift of grey fluff along the wall foot, fallen threads of oxblood and gilt lying in it, a lost tassel
const dust = (img) => {
  for (let x = 0; x < 40; x++) { const e = Math.min(x, 39 - x), hgt = Math.min(e + 1, 2 + Math.round(1.2 + Math.sin(x / 4.5) * 1.2 + (hash(x >> 2, 6) > 0.6 ? 1 : 0))); for (let j = 0; j < hgt; j++) img.px(x, 7 - j, j === hgt - 1 ? ASH[3] : j === 0 ? ASH[1] : ASH[2]); }
  seg(img, 3, 3, 8, 4, CP[2]); seg(img, 8, 4, 11, 3, CP[2]); seg(img, 15, 4, 21, 4, CP[3]); seg(img, 21, 4, 23, 2, CP[2]); seg(img, 33, 3, 37, 4, G[2]);   // threads
  hl(img, 25, 4, 3, G[3]); hl(img, 25, 5, 3, G[2]); for (let j = 0; j < 2; j++) { hl(img, 28, 3 + j, 5, G[2]); hl(img, 28, 5, 5, G[1]); }   // the tassel lying on its side
  for (const [x, y] of [[13, 2], [30, 2], [6, 2]]) hl(img, x, y, 2, ASH[3]);
};

// ---- a leak's tide stain: from a joint the damp hangs down the stone in two tongues; nested tide lines, a lime bloom crusting the lower rim, drips
const damp = (img) => {
  const L = [[9, 7, 30], [16, 8, 40]];
  for (let y = 1; y < 41; y++) for (let x = 0; x < 26; x++) { let r = 9;
    for (const [cx, hw, yb] of L) { const w = hw + (hash(y >> 1, cx, 1) > 0.6 ? 1 : 0); r = Math.min(r, Math.hypot((x + 0.5 - cx) / w, (y - 1) / yb)); }
    if (r > 1) continue; const low = y > 14;
    if (r > 0.88) { if (!low || cell2(x, y, 5) > 0.4) img.px(x, y, low ? LM[1] : HL[2]); } else if (r > 0.8) img.px(x, y, HL[1]);
    else if (r > 0.6 && r < 0.66 || r > 0.34 && r < 0.4) img.px(x, y, HL[1]); else if (r <= 0.34) img.px(x, y, HL[2]); }
  hl(img, 1, 0, 24, HL[1]); hl(img, 4, 1, 16, HL[2]);                                                               // the joint it comes through
  for (const [x, y, len] of [[15, 40, 3], [18, 39, 4], [8, 30, 3]]) { vl(img, x, y, len, HL[1]); img.px(x, y + len, LM[2]); }
};

// ---- the worn end of a runner: flat on the flags (its pile walked to the weft midway), rucked into a fold, then its frayed end turned up
const runner = (img) => {
  const GM = Z.gambeson;
  for (let x = 0; x < 26; x++) { img.px(x, 8, (x > 8 && x < 20 && cell2(x, 8, 3) > 0.5) ? GM[1] : CP[2]); img.px(x, 9, CP[1]); if (x % 8 === 3) img.px(x, 8, G[1]); }
  for (let x = 26; x < 39; x++) { const t = (x - 25.5) / 13, top = 9 - Math.round(1.5 + 5 * Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)));
    for (let y = top; y < 10; y++) { const k = y - top; img.px(x, y, k === 0 ? (t > 0.4 ? CP[4] : CP[3]) : k === 1 ? G[1] : y === 9 ? CP[0] : t < 0.25 ? CP[1] : t > 0.8 && k > 2 ? CP[1] : CP[2]); } }
  vl(img, 31, 5, 3, CP[1]);                                                                                         // the crease of the fold
  for (let x = 39; x < 43; x++) { img.px(x, 8, CP[2]); img.px(x, 9, CP[1]); }
  for (let j = 0; j < 4; j++) { img.px(43, 8 - j, GM[1]); img.px(44, 7 - j, GM[2]); } img.px(43, 9, CP[1]); img.px(44, 8, GM[1]);   // the end turned up: its weft back
  for (const [x, y] of [[45, 3], [46, 2], [45, 5], [46, 4]]) { img.px(x, y, Z.bone[1]); img.px(x + 1, y - 1, Z.bone[2]); }   // the fringe, frayed
};

export const ITEMS = [
  X('ex_limewash_patch', 'A limewashed patch over a repaired course of the hall stone', 'wall', 44, 24, limePatch),
  X('ex_wine_stain', 'Wine spilt across the flags', 'floor', 40, 10, wine),
  X('ex_sconce_scorch', 'Scorch above a sconce', 'wall', 22, 34, scorch),
  X('ex_portrait_ghost', 'Where a portrait hung', 'wall', 34, 42, ghost),
  X('ex_cracked_tile', 'Heraldic tiles set in the wall, one cracked', 'wall', 34, 18, tile),
  X('ex_smoke_licks', 'Smoke-licks over an opening', 'wall', 44, 22, licks),
  X('ex_hound_scratches', 'A hound-scratched door foot', 'floor', 22, 36, scratches),
  X('ex_tapestry_dust', 'Dust under a tapestry', 'floor', 40, 8, dust),
  X('ex_water_stain', 'A leak\'s tide stain', 'wall', 26, 44, damp),
  X('ex_runner_end', 'The worn end of a runner', 'floor', 48, 10, runner),
];

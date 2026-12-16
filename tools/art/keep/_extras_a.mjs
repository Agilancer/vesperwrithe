// THE KEEP'S EXTRAS ROSTER (22; the earlier library had none). Sizes in px; Straker is 64 tall, a door 72 x 42, a course 8.
// Decals and weathering, 10 (_extras_a; overlays, no outline):
//   ex_wax_drips        Wax run down the stone under a sconce          wall   24 x 22  a crust over a course's lip, six drips of old wax with beads
//   ex_wine_stain       Wine spilt across the flags                    floor  40 x 10  a level pool of wine-dark lees, splashes up the wall foot
//   ex_sconce_scorch    Scorch above a sconce                          wall   22 x 34  a soot fan narrowing to where the flame stood, spalled stone at its foot
//   ex_portrait_ghost   Where a portrait hung                          wall   32 x 40  a clean rectangle ringed with smoke and dust, the nail and its snapped cord
//   ex_cracked_tile     A cracked heraldic tile                        wall   18 x 18  an encaustic tile (the bell in a roundel), cracked, a corner fallen to the bed
//   ex_smoke_licks      Smoke-licks over an opening                    wall   44 x 22  tongues of soot rolled up from a hearth mouth or a door head
//   ex_hound_scratches  A hound-scratched door foot                    wall   20 x 34  raked claw gouges at hound height, fresh oak in their lips, a muddy paw
//   ex_tapestry_dust    Dust under a tapestry                          floor  40 x  8  a drift of grey fluff along the wall foot, fallen threads, a lost tassel
//   ex_water_stain      A leak's tide stain                            wall   26 x 44  a damp tongue with tide lines, lime bloom at its edges, three drip trails
//   ex_runner_end       The worn end of a runner                       floor  48 x 10  the oxblood runner flat, then rucked, its frayed end turned up
// Trims, 6 (_extras_b; outlined):
//   ex_door_frame_oak   Carved oak door frame                          floor  62 x 92  moulded jambs on stop-blocks, hound consoles, a lintel with the bell boss; 42 x 72 opening
//   ex_linenfold_end    Linenfold dado end                             floor  32 x 40  the last bay of a linenfold dado, its capping and skirting returned on a carved end post
//   ex_egg_dart_cornice Egg-and-dart cornice                           wall   96 x 12  oak cornice length: fillet, egg-and-dart ovolo with gilt darts, dentils, bead-and-reel
//   ex_picture_rail     Gilt picture rail with hooks                   wall   96 x 18  a beaded gilt moulding, two brass hooks, one with its tasselled cord still on it
//   ex_heraldic_corbel  Heraldic corbel                                wall   22 x 30  a hall-stone corbel: moulded abacus, a hound's mask, the house shield, a pendant
//   ex_hound_newel      Newel post with a hound finial                 floor  18 x 58  a chamfered oak newel with stops, moulded cap, a seated hound on top
// Columns and piers, 4 (_extras_c; floor, outlined):
//   ex_pier_banner      Clustered pier with a banner band              32 x 128  hall-stone shafts in 8 px drums, an oxblood band and its hanging banner with the bell
//   ex_oak_post_antlers Carved oak post with a hound-and-antler capital 38 x 126  a chamfered oak post on a stone pad, two hound heads and a stag's antlers under the bolster
//   ex_marble_bell_column Marble column with a gilt bell collar        28 x 124  dark veined marble on an attic base, the castle's bell as a gilt collar under the capital
//   ex_hood_springer    Half-pier with a hearth-hood springer          40 x 120  an engaged pier in 8 px courses, a corbel of three courses and the hood's sloping springer
// Light fixtures, 2 (_extras_c; with flames):
//   ex_torch_bracket    Wrought-iron hall torch bracket                wall   26 x 44  a scrolled wall plate, a twisted arm, a cup ring holding a pitch-wrapped torch (flame 84 up)
//   ex_candle_corona    Candle corona of the hall                      ceil   64 x 72  an iron crown on four chains from a ring, seven candles each in its cup, a bell pendant
import { X, idx, hash, W, CP, CPo, HL, DP, LM, Wd, G, GD, Z, ASH, I, Lt, E, rc, hl, vl, over, blob, cell2, seg, tassel, bellG } from './_extras_kit.mjs';

// ---- wax drips: the crust where wax ran over the lip of a course, drips of old wax (yellowed, grey at the foot) each ending in a bead
const waxDrips = (img) => {
  for (let x = 2; x < 22; x++) { const th = 2 + (hash(x >> 1, 3) > 0.55 ? 1 : 0) - (x < 4 || x > 19 ? 1 : 0); for (let j = 0; j < th; j++) img.px(x, 2 + j, j === 0 ? W[2] : W[1]); img.px(x, 2 + th, W[0]); }
  hl(img, 3, 1, 4, W[1]); hl(img, 12, 1, 6, W[1]);                                                                    // a second, older run humped on the first
  for (const [x, len, ww] of [[3, 5, 1], [6, 12, 2], [10, 3, 1], [13, 15, 2], [17, 8, 2], [20, 4, 1]]) {
    for (let j = 0; j < len; j++) for (let i = 0; i < ww; i++) img.px(x + i, 5 + j, ww > 1 && i === ww - 1 ? W[1] : j < 3 ? W[1] : W[0]);
    const by = 5 + len; rc(img, x, by, ww + 1, 2, W[0]); img.px(x + ww, by, W[1]); if (ww > 1) img.px(x + 1, by, W[2]); }
  hl(img, 12, 21, 6, W[0]); hl(img, 13, 20, 3, W[1]);                                                                // the longest has pooled on the course below
  rc(img, 7, 9, 1, 3, HL[2]); rc(img, 14, 12, 1, 2, HL[2]);                                                          // grime caught in the wax
};

// ---- wine stain: lees spilt across the flags, the pool's surface level (one row), its ends thin; splashes thrown up the wall foot and run
const wine = (img) => {
  for (let x = 1; x < 39; x++) { const e = Math.min(x - 1, 38 - x), d = e < 2 ? 1 : e < 6 ? 2 : 3; for (let j = 0; j < d; j++) { const y = 9 - j; img.px(x, y, j === d - 1 ? (x > 24 && x < 31 && d === 3 ? CPo[3] : CPo[2]) : j === 0 ? CPo[0] : CPo[1]); } }
  hl(img, 8, 9, 6, E.carpetPool[0]); hl(img, 20, 8, 4, CPo[1]);                                                     // a deeper heart
  for (const [x, y, ww, run] of [[4, 2, 2, 2], [9, 0, 1, 3], [12, 4, 2, 1], [17, 1, 2, 2], [22, 3, 1, 2], [27, 5, 2, 0], [33, 4, 1, 1]]) {
    hl(img, x, y, ww, CPo[2]); hl(img, x, y + 1, ww, CPo[1]); for (let j = 0; j < run; j++) img.px(x, y + 2 + j, CPo[1]); }
};

// ---- scorch above a sconce: a soot fan in hard bands, narrow where the flame stood, ragged where it spreads; spalled stone at its foot
const scorch = (img) => {
  for (let y = 0; y < 34; y++) for (let x = 0; x < 22; x++) { const t = y / 33, hw = 1.8 + (1 - t) * 8.5, d = Math.abs(x + 0.5 - 11 - (1 - t) * 1.5) / hw;
    if (d > 1) continue; const v = d * 0.75 + (1 - t) * 0.45 + (cell2(x, y, 7) - 0.5) * 0.3;
    if (v < 0.42) img.px(x, y, HL[0]); else if (v < 0.62) img.px(x, y, HL[1]); else if (v < 0.86 && cell2(x, y, 3) > 0.3) img.px(x, y, HL[2]); }
  for (const [x, y] of [[8, 29], [13, 31]]) { rc(img, x, y, 3, 2, DP[0]); hl(img, x, y + 2, 3, HL[4]); img.px(x + 3, y, HL[3]); }   // spalls: the face burst off, a lit lower lip
};

// ---- where a portrait hung: the wall round it smoked and dusty, the rectangle it shielded left clean (bare), a nail and its snapped cord
const ghost = (img) => {
  const x0 = 5, y0 = 8, x1 = 26, y1 = 36;
  for (let y = 0; y < 40; y++) for (let x = 0; x < 32; x++) { if (x >= x0 && x <= x1 && y >= y0 && y <= y1) continue;
    const dx = Math.max(x0 - x, 0, x - x1), dy = Math.max(y0 - y, 0, y - y1), d = Math.max(dx, dy) - (y < y0 ? 1.5 : 0), c2 = cell2(x, y, 11);
    if (d <= 1) img.px(x, y, y > y1 ? ASH[1] : HL[1]); else if (d <= 2.5 && c2 > 0.2) img.px(x, y, HL[2]); else if (d <= 4 && c2 > 0.62) img.px(x, y, HL[2]); }
  hl(img, x0, y1 + 1, x1 - x0 + 1, ASH[2]);                                                                           // the dust ledge its frame left
  rc(img, 15, 1, 2, 2, I[3]); img.px(15, 1, I[4]); img.px(16, 2, I[1]);                                               // the nail
  seg(img, 15, 3, 13, 6, Lt[2]); seg(img, 16, 3, 18, 5, Lt[3]); img.px(13, 7, Lt[1]);                                 // the snapped cord
};

// ---- a cracked heraldic tile: encaustic oxblood, the bell in a roundel and four corner quadrants inlaid in cream; cracked across, a corner gone
const tile = (img) => {
  rc(img, 0, 0, 18, 18, HL[1]);                                                                                       // the mortar round it
  const CR = E.creamH;
  for (let y = 1; y < 17; y++) for (let x = 1; x < 17; x++) { const dx = x + 0.5 - 9, dy = y + 0.5 - 9, r = Math.hypot(dx, dy), q = Math.min(Math.hypot(x - 0.5, y - 0.5), Math.hypot(x + 0.5 - 18, y - 0.5), Math.hypot(x - 0.5, y + 0.5 - 18), Math.hypot(x + 0.5 - 18, y + 0.5 - 18));
    let c = idx(CP, 1 + (x > 12 && y < 6 ? 1 : 0)); if ((r > 5.6 && r < 7) || q < 3.5) c = CR[x + y > 18 ? 1 : 2]; if (x === 16 || y === 1) c = x === 16 ? idx(CP, 2) : idx(CP, 3); img.px(x, y, c); }
  bellG(img, 9, 5, CR, 1); img.px(13, 2, CP[4]); img.px(14, 2, CP[3]);                                              // the inlaid bell; a glint on the glaze
  const crack = [[1, 5], [4, 6], [6, 8], [8, 8], [10, 10], [13, 11], [14, 13], [16, 14]]; for (let i = 0; i + 1 < crack.length; i++) { seg(img, crack[i][0], crack[i][1], crack[i + 1][0], crack[i + 1][1], DP[0]); seg(img, crack[i][0], crack[i][1] + 1, crack[i + 1][0], crack[i + 1][1] + 1, idx(CP, 3)); }
  for (let y = 12; y < 17; y++) for (let x = 1; x < 17 - (y - 12) * 2 - 8 + 6 && x < 7; x++) if (x + (16 - y) < 8) img.px(x, y, y === 12 || x + (16 - y) === 7 ? HL[0] : HL[2]);   // the fallen corner: the bed behind
  hl(img, 1, 16, 4, HL[3]);
};

// ---- smoke-licks: tongues of soot rolled up off the head of an opening, merged at the foot into a band
const licks = (img) => {
  hl(img, 0, 21, 44, DP[0]); hl(img, 0, 20, 44, HL[0]); for (let x = 1; x < 43; x++) if (cell2(x, 19, 4) > 0.25) img.px(x, 19, HL[0]);
  for (const [x, hgt, ww, lean] of [[4, 8, 6, 1], [11, 14, 7, 2], [19, 19, 8, 3], [27, 11, 6, 1], [34, 17, 7, 3], [40, 7, 5, 1]]) for (let j = 0; j < hgt; j++) {
    const t = j / hgt, hw = (ww / 2) * Math.pow(1 - t, 0.7), cx = x + Math.sin(t * Math.PI) * lean * 0.6 + t * lean * 0.5, y = 19 - j;
    for (let xx = Math.floor(cx - hw); xx <= Math.ceil(cx + hw); xx++) { const d = Math.abs(xx + 0.5 - cx) / (hw + 0.01); if (d > 1) continue; const v = d * 0.7 + t * 0.6 + (cell2(xx, y, 9) - 0.5) * 0.25;
      if (v < 0.45) img.px(xx, y, HL[0]); else if (v < 0.75) img.px(xx, y, HL[1]); else if (cell2(xx, y, 2) > 0.35) img.px(xx, y, HL[2]); } }
};

// ---- a hound-scratched door foot: claw rakes in fours, each gouge dark with its fresh-cut lip pale, at the heights a hound reaches; a muddy paw
const scratches = (img) => {
  for (const [x, y, len, n] of [[9, 1, 7, 4], [4, 8, 9, 4], [13, 12, 8, 3], [6, 19, 8, 4], [12, 24, 6, 3]]) for (let k = 0; k < n; k++) for (let j = 0; j < len; j++) {
    const gx = x + k * 2 - Math.round(j * 0.35), gy = y + j + (k === 1 ? 1 : 0); img.px(gx, gy, Wd[1]); if (j < len - 2) img.px(gx + 1, gy, j < 2 ? E.wax[1] : Wd[5]); }
  for (const [x, y] of [[5, 30], [8, 29], [11, 30], [13, 32]]) { rc(img, x, y, 2, 2, Z.dirt[2]); img.px(x + 1, y, Z.dirt[3]); }   // toe pads of mud
  rc(img, 7, 31, 4, 3, Z.dirt[2]); hl(img, 7, 31, 4, Z.dirt[3]); img.px(10, 33, Z.dirt[1]);                          // the heel pad
};

// ---- dust under a tapestry: a drift of grey fluff along the wall foot, fallen threads of oxblood and gilt lying in it, a lost tassel
const dust = (img) => {
  for (let x = 0; x < 40; x++) { const e = Math.min(x, 39 - x), hgt = Math.min(e + 1, 2 + Math.round(1.2 + Math.sin(x / 4.5) * 1.2 + (hash(x >> 2, 6) > 0.6 ? 1 : 0))); for (let j = 0; j < hgt; j++) img.px(x, 7 - j, j === hgt - 1 ? ASH[3] : j === 0 ? ASH[1] : ASH[2]); }
  seg(img, 3, 3, 8, 4, CP[2]); seg(img, 8, 4, 11, 3, CP[2]); seg(img, 15, 4, 21, 4, CP[3]); seg(img, 21, 4, 23, 2, CP[2]); seg(img, 33, 3, 37, 4, G[2]);   // threads
  hl(img, 25, 4, 3, G[3]); hl(img, 25, 5, 3, G[2]); for (let j = 0; j < 2; j++) { hl(img, 28, 3 + j, 5, G[2]); hl(img, 28, 5, 5, G[1]); }   // the tassel lying on its side
  for (const [x, y] of [[13, 2], [30, 2], [6, 2]]) hl(img, x, y, 2, ASH[3]);
};

// ---- a leak's tide stain: a damp tongue down the stone, nested tide lines, a lime bloom at its edges, drips at its foot (holes where the stone shows)
const damp = (img) => {
  for (let y = 0; y < 40; y++) { const cx = 13 + Math.sin(y / 9) * 2, hw = (2.5 + 8.5 * Math.pow(Math.sin(Math.PI * Math.min(1, (y + 2) / 44)), 0.7)) * (y < 5 ? 0.5 + y / 10 : 1);
    for (let x = 0; x < 26; x++) { const d = Math.abs(x + 0.5 - cx) / hw; if (d > 1) continue; const c2 = cell2(x, y, 5);
      if (d > 0.88) { if (c2 > 0.3) img.px(x, y, LM[c2 > 0.7 ? 2 : 1]); } else if (Math.abs(d - 0.62) < 0.09 || Math.abs(d - 0.3) < 0.07) img.px(x, y, HL[1]); else if (c2 > 0.42) img.px(x, y, HL[2]); } }
  for (const [x, len] of [[9, 4], [13, 3], [17, 4]]) { vl(img, x, 38, len, HL[1]); img.px(x, 38 + len, LM[2]); }
};

// ---- the worn end of a runner: flat on the flags, its pile walked to the weft in the middle, then rucked up and its frayed end turned over
const runner = (img) => {
  const GM = Z.gambeson;
  for (let x = 0; x < 30; x++) { img.px(x, 8, (x > 9 && x < 24 && cell2(x, 8, 3) > 0.45) ? GM[2] : CP[2]); img.px(x, 9, CP[1]); if (x % 7 === 3) img.px(x, 8, G[1]); }
  for (let x = 30; x < 44; x++) { const t = (x - 30) / 13, hgt = Math.round(1 + 6 * Math.sin(Math.PI * Math.min(1, t * 1.05))); for (let j = 0; j <= hgt; j++) { const y = 9 - j; img.px(x, y, j === hgt ? CP[3] : j === hgt - 1 ? G[1] : j === 0 ? CP[0] : t < 0.4 ? CP[1] : CP[2]); } }
  for (let j = 0; j < 4; j++) { img.px(44, 8 - j, GM[1 + (j > 1 ? 1 : 0)]); img.px(45, 7 - j, GM[2]); }               // the end turned up: its weft back
  for (const [x, y] of [[46, 3], [46, 5], [47, 2], [47, 4], [46, 1]]) { img.px(x, y, Z.bone[1]); img.px(x + (y % 2), y - 1, Z.bone[2]); }   // the fringe, frayed
};

export const ITEMS = [
  X('ex_wax_drips', 'Wax run down the stone under a sconce', 'wall', 24, 22, waxDrips),
  X('ex_wine_stain', 'Wine spilt across the flags', 'floor', 40, 10, wine),
  X('ex_sconce_scorch', 'Scorch above a sconce', 'wall', 22, 34, scorch),
  X('ex_portrait_ghost', 'Where a portrait hung', 'wall', 32, 40, ghost),
  X('ex_cracked_tile', 'A cracked heraldic tile', 'wall', 18, 18, tile),
  X('ex_smoke_licks', 'Smoke-licks over an opening', 'wall', 44, 22, licks),
  X('ex_hound_scratches', 'A hound-scratched door foot', 'wall', 20, 34, scratches),
  X('ex_tapestry_dust', 'Dust under a tapestry', 'floor', 40, 8, dust),
  X('ex_water_stain', 'A leak\'s tide stain', 'wall', 26, 44, damp),
  X('ex_runner_end', 'The worn end of a runner', 'floor', 48, 10, runner),
];

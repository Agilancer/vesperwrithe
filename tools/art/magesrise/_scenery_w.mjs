// Mages' Rise scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y) and FRONT-layer pieces (_scenery_z). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px, [foot = lowest edge over the floor, as anchored], what and why)
// wall (sw_, mounted on the back wall; no side over 72)
//  sw_glyph_plaque    Glyph plaque              32x40 [50] a dressed ward-stone tablet under a drip mould: a bolection roll round a sunk field cut with one
//                                                         great ward-glyph glowing faint violet in its cut, a brass ward-nail through each corner, rain stains
//  sw_blue_gonfalon   The Rise's gonfalon       36x70 [34] a royal-blue three-tailed gonfalon on a turned crossbar slung by a cord from a wall hook, the
//                                                         pale ward-ring and capped tower of the Rise sewn on it, folds that deepen as they fall
//  sw_ward_lamp       Ward-lamp on a bracket    30x46 [70] a twisted-iron arm with a scroll brace; a slate-capped lantern of dark blue panes, a cold blue
//                                                         flame in it at ~80 (no `flames`: the engine's live flame is warm and this one gives no heat)
//  sw_interlace_window Interlace window         36x46 [38] a round-headed window in ablaq-banded voussoirs and jambs, a glyph tympanum, a pierced stone
//                                                         screen of four interlocked ward-rings (over and under) before the night, a drip-grooved sill
//  sw_wand_case       Wand case                 30x34 [46] a gabled oak wall case lined with royal-blue baize, ward-rods on brass pins (ebony, yew, bone,
//                                                         blackthorn), and the dark unfaded ghost of a fifth that was taken
//  sw_silenced_bell   Silenced ward-bell        40x50 [50] a squat bronze ward-bell, a band of glyphs round its waist, on an iron bracket with a knot brace;
//                                                         the Duke's ochre chain lashed round its mouth and up to the arm, padlocked, his lead seal on it
//  sw_staff_hooks     Staff on wall hooks       68x20 [64] a mage's ash staff (1.75 m) laid on two forged hooks: iron shoe, a knop head with ward-nails and a crotal,
//                                                         a royal-blue ward-cord knotted under the head, its two tassels hanging
//  (_scenery_x) sw_sigil_shield, sw_rune_calendar, sw_crystal_niche, sw_mantle_peg, sw_crystal_breach, sw_dukes_writ
// ceiling (sc_, hung from the top row; the engine keeps 96 px clear under them) in _scenery_y:
//  sc_orb_lamp        Ward-orb lamp             a conical slate hood on a chain, a frosted violet-white orb held in a glyph-plated band cage, a knop under
//  sc_ward_bell       Chained ward-bell         an almond-mouthed bronze ward-bell with rows of bosses and a glyph panel, on a chain from a ceiling eye
//  sc_hung_crystal    Hung crystal              a violet crystal cluster on its rock, slung in an iron strap cradle, points up and out (never down)
//  sc_banner_pole     Banner on a hung pole     a royal-blue banner on a pole slung by two chains, the Duke's ochre sash knotted round the pole
//  sc_tower_censer    Tower censer              a bronze censer cast as a little warded tower with a conical cap, pierced with glyphs, a thin smoke
//  sc_charm_string    Ward-charm string         a knotted cord from a hook strung with brass glyph-discs, a slate token and a blue tag, tapering to one tail
//  sc_crotal_rope     Crotal bell-rope          a rope from a ceiling pulley block with crotal ward-bells (pellet bells) seized on at intervals, a tassel
// front (sx_, at 'floor', layer 'front', drawn over him: at most 40 tall) in _scenery_z:
//  sx_crystal_shards  Crystal shards            dark violet and blue splinters lying in grit, one snapped stub still standing in its rock
//  sx_glyph_tile      Broken ward-tile          a hexagonal ward tile broken across, the larger half canted on rubble, its glyph faintly alight
//  sx_fallen_orb      Fallen orb-lamp           the frosted orb smashed to its lower shell in its iron band, the last links of its chain trailing
//  sx_sunk_bollard    Sunk ward-bollard         a squat octagonal ward-bollard with a ball finial, sunk and leaning, its glyph band dead
//  sx_pried_inlay     Pried ward inlay          a lifted flag, the bronze inlay strip peeled out of its groove in a curl, the crowbar dropped by it
//  sx_slipped_slates  Slipped slates            lozenge slates from the tower's skin fallen in a heap, one stood on its point, the snapped lath
//  sx_torn_colours    Torn colours              the guard's royal-blue colours trodden into a heap, a swallow-tail thrown out, the staff snapped
import { mk, item, lift, over, step, shade, block, bar, bolt, wardNail, stone, pit, glyph, glyphPx, microRun, ring, chainPath, chainV, staple, path, cord,
  crystal, cluster, folds, foldTone, drapeZ, drapeTone, ribbon, stampT, links, linkAt, lathe, haze, bay, H, idx, cl, lerp, OL, PL, ST, DP, I, GD, BZ, GV, GL, IC, WD, BK, MO, MS, CL, SK, MB, RB, GB, BN, SH, OC, BR } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_glyph_plaque
// a dressed ward-stone tablet set in the wall under a projecting drip mould, a sill under it; a bolection moulding (a lit roll) frames a sunk
// field cut with one great glyph whose deepest cut glows faintly; a brass ward-nail is driven through each corner of the moulding; rain has
// stained down from the hood's ends, and a hairline crack runs up from the foot
const glyphPlaque = () => mk(32, 40, (img) => {
  for (let x = 1; x <= 30; x++) { img.px(x, 1, PL[x > 26 ? 6 : 5]); img.px(x, 2, PL[4]); img.px(x, 3, PL[3]); img.px(x, 4, PL[1]); } img.px(1, 2, PL[3]); img.px(1, 3, PL[2]); img.px(30, 2, PL[5]);
  for (let y = 5; y <= 34; y++) for (let x = 3; x <= 28; x++) img.px(x, y, PL[x === 28 ? 4 : x === 3 || y === 34 ? 2 : 3]);
  // the bolection roll round the field
  const X0 = 5, Y0 = 7, X1 = 26, Y1 = 32;
  for (let x = X0; x <= X1; x++) { img.px(x, Y0, PL[4]); img.px(x, Y0 + 1, PL[5]); img.px(x, Y1 - 1, PL[4]); img.px(x, Y1, PL[2]); }
  for (let y = Y0 + 1; y <= Y1 - 1; y++) { img.px(X0, y, PL[2]); img.px(X0 + 1, y, PL[3]); img.px(X1 - 1, y, PL[4]); img.px(X1, y, PL[5]); }
  img.px(X0, Y0, PL[3]); img.px(X1, Y0, PL[5]); img.px(X0, Y1, PL[1]); img.px(X1, Y1, PL[3]);
  // the sunk field: its top and east walls in shadow, its foot and west wall catching the light
  for (let y = Y0 + 2; y <= Y1 - 2; y++) for (let x = X0 + 2; x <= X1 - 2; x++) img.px(x, y, PL[y === Y0 + 2 || x === X1 - 2 ? 1 : y === Y1 - 2 || x === X0 + 2 ? 3 : 2]);
  glyph(img, 0, 11, 12, 11, 17, { glow: true, seed: 5, hot: 0.22 });
  // the crack up from the foot, its lower lip lit; rain stains off the hood's ends; pits
  for (const [x, y] of [[9, 34], [9, 33], [10, 32], [10, 31], [11, 30], [11, 29]]) { img.px(x, y, PL[1]); step(img, x - 1, y, 1); }
  for (const [sx, len] of [[3, 15], [4, 9], [28, 12], [27, 7]]) for (let j = 0; j < len; j++) step(img, sx, 5 + j + (j > len - 3 ? 1 : 0), -1);
  pit(img, 22, 34, 1); pit(img, 15, 5, 0); pit(img, 27, 22, 2);
  for (const [nx, ny] of [[X0 - 1, Y0 - 1], [X1 - 1, Y0 - 1], [X0 - 1, Y1 - 1], [X1 - 1, Y1 - 1]]) wardNail(img, nx, ny, true);
  for (let x = 2; x <= 29; x++) { img.px(x, 35, PL[x > 25 ? 5 : 4]); img.px(x, 36, PL[3]); img.px(x, 37, PL[1]); } img.px(2, 36, PL[2]);  // the sill
});

// ------------------------------------------------------------ sw_blue_gonfalon
// a royal-blue gonfalon: a turned crossbar with brass finials slung by a cord from a hook in the wall, the cloth hung from it on five loops,
// falling in folds that start shallow at the loops and deepen to three tails, each tipped with a small brass tassel; the Rise's device
// sewn on in pale cloth: a ward-ring round a slender tower with a conical cap
const gonfalon = () => { const W = 36, Hh = 70, bx0 = 5, bx1 = 30, by = 10, yb = 57, yt = by + 2;
  const seeds = [[9, 0.15, 1, 2.5], [5.2, 0.6, 0.45, -1.5], [16, 0.35, 0.4, 0]];
  const bottom = (x) => { const k = Math.min(2, Math.floor((x - bx0) / ((bx1 - bx0 + 1) / 3))), t = (x - bx0 - k * (bx1 - bx0 + 1) / 3 + 0.5) / ((bx1 - bx0 + 1) / 3); return yb + Math.round((1 - Math.abs(2 * t - 1)) * 8); };
  const tone = (x, y) => drapeTone(x, cl((y - yt) / (yb + 8 - yt), 0, 1), seeds);
  return mk(W, Hh, (img) => {
    img.px(17, 1, I[3]); img.px(18, 1, I[4]); img.px(17, 2, I[2]); img.px(18, 2, I[3]); img.px(18, 3, I[4]); img.px(19, 3, I[3]);                 // the wall hook
    cord(img, [[18, 3], [10, 6.5], [3.5, 9]], { w: 1, R: RB, b: 2 }); cord(img, [[18.5, 3], [26, 6.5], [32.5, 9]], { w: 1, R: RB, b: 3 });
    for (let x = bx0; x <= bx1; x++) { const k = (x - bx0) % 6, top = yt + (k > 1 && k < 5 ? 1 : 0), yB = bottom(x);
      for (let y = top; y <= yB; y++) { let t = 2 + tone(x, y); if (y === yB || (y === yB - 1 && x !== bx0 && x !== bx1)) t -= 1; if (x === bx0) t = Math.min(t, 1); if (x === bx1) t = Math.max(t, 2); if (y < yt + 3 && (k === 0 || k === 5)) t = Math.min(t, 1); img.px(x, y, idx(GL, cl(t, 0, 3))); } }
    // the device: a pale ring and a capped tower within, sewn on, shaded with the folds it lies on
    const dev = (X, Y, b) => img.px(X, Y, idx(ST, cl(b + tone(X, Y), 3, 6))), cx = 17.5, cy = 31;
    for (let y = cy - 10; y <= cy + 10; y++) for (let x = bx0 + 1; x < bx1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d >= 7.4 && d <= 9.2) dev(x, y, 4); }
    const TOWER = ['...5...', '..565..', '..455..', '.45555.', '3455556', '.34445.', '.34145.', '.34445.', '.34445.', '.34004.', '.34004.', '3444445'];
    TOWER.forEach((r, j) => { for (let i = 0; i < 7; i++) { const ch = r[i]; if (ch === '.') continue; if (ch === '0' || ch === '1') { img.px(14 + i, 25 + j, GL[ch === '0' ? 0 : 1]); continue; } dev(14 + i, 25 + j, +ch); } });
    // the crossbar (turned dark wood) with brass finials, the loops of cloth over it
    for (let x = 3; x <= 32; x++) { img.px(x, by, WD[x > 26 ? 3 : 2]); img.px(x, by + 1, WD[1]); }
    for (const fx of [1, 33]) { img.px(fx, by, BR[3]); img.px(fx + 1, by, BR[4]); img.px(fx, by + 1, BR[1]); img.px(fx + 1, by + 1, BR[2]); img.px(fx + (fx > 10 ? 1 : 0), by - 1, BR[2]); }
    for (let k = 0; k < 5; k++) { const lx = bx0 + k * 6 - (k === 4 ? 1 : 0); for (let i = 0; i < 2; i++) { img.px(lx + i, by - 1, GL[i ? 3 : 2]); img.px(lx + i, by + 2, GL[1]); img.px(lx + i, by + 3, GL[i ? 2 : 1]); } }
    for (let k = 0; k < 3; k++) { const tx = Math.round(bx0 + (k + 0.5) * (bx1 - bx0 + 1) / 3) - 1, ty = bottom(tx + 1) + 1; img.px(tx, ty, BR[3]); img.px(tx + 1, ty, BR[4]); img.px(tx, ty + 1, BR[1]); img.px(tx + 1, ty + 1, BR[2]); img.px(tx, ty + 2, RB[2]); img.px(tx + 1, ty + 2, RB[3]); img.px(tx, ty + 3, RB[1]); }
  }); };

// ------------------------------------------------------------ sw_ward_lamp
// a wall plate with a twisted-iron arm and a scroll brace; from its end a lantern hangs on a ring: a conical slate cap (the Rise's towers in
// small) with a knop, a brass band, dark blue panes between three posts with a cold blue flame on a wick, a base and a drip knop
const wardLamp = () => mk(30, 46, (img) => {
  block(img, 1, 2, 5, 22, I, 2, { hi: 1 }); bolt(img, 2, 4, I, 3); bolt(img, 2, 19, I, 3);
  for (let x = 5; x < 24; x++) { const k = (x + 1) % 3; img.px(x, 6, I[k === 0 ? 2 : 4]); img.px(x, 7, I[k === 2 ? 1 : 3]); }
  img.px(24, 6, I[4]); img.px(24, 7, I[3]); img.px(24, 8, I[3]); img.px(23, 8, I[2]);
  cord(img, [[5.5, 20], [8, 15], [12, 11], [17, 8.5]], { w: 2, R: I, b: 3 }); cord(img, [[8, 15], [7, 12.5], [8.5, 11], [10, 12.3]], { w: 1, R: I, b: 4 });
  ring(img, 23.5, 10.5, 1.1, 2.5, I, 3);
  const cx = 23;
  for (let j = 0; j < 7; j++) { const hw = 0.8 + j * 0.85; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw + 1); img.px(x, 13 + j, idx(I, 2 + (u > 0.66 ? 1 : u < 0.3 ? -1 : 0) + (j === 6 ? -1 : 0))); } }
  img.px(cx, 13, I[4]); img.px(cx + 1, 14, I[4]); for (const [x, y] of [[cx - 2, 17], [cx + 1, 16], [cx + 3, 18]]) img.px(x, y, I[1]);            // slates' lap marks on the cap
  for (let x = cx - 6; x <= cx + 6; x++) { img.px(x, 20, BR[x > cx + 2 ? 4 : 3]); img.px(x, 21, BR[1]); }
  const top = 22, hgt = 13, fx = cx, fy = 30;
  for (let j = 0; j < hgt; j++) for (let x = cx - 5; x <= cx + 5; x++) { const d = Math.hypot((x - fx) * 1.1, (top + j - fy + 1) * 0.75); img.px(x, top + j, j < 2 ? GL[0] : d < 2.6 ? GL[2] : GL[1]); }
  for (const px of [cx - 5, cx, cx + 5]) for (let j = 0; j < hgt; j++) img.px(px, top + j, px > cx ? I[4] : px === cx ? I[3] : I[2]);
  for (let j = 3; j < 9; j++) if (j !== 6) img.px(cx + 4, top + j, IC[3]);
  img.px(fx, fy + 3, I[1]); img.px(fx, fy + 2, GL[3]); img.px(fx - 1, fy + 1, GL[3]); img.px(fx, fy + 1, IC[4]); img.px(fx + 1, fy + 1, IC[3]); img.px(fx, fy, IC[5]); img.px(fx - 1, fy, GL[3]); img.px(fx + 1, fy, IC[4]); img.px(fx, fy - 1, IC[4]); img.px(fx, fy - 2, GL[3]);
  for (let x = cx - 6; x <= cx + 6; x++) { img.px(x, top + hgt, BR[x > cx + 2 ? 4 : 3]); img.px(x, top + hgt + 1, BR[x > cx + 2 ? 2 : 1]); }
  for (let j = 0; j < 3; j++) { const hw = 3 - j; for (let x = cx - hw; x <= cx + hw - 1; x++) img.px(x, top + hgt + 2 + j, I[x >= cx ? 3 : 2]); } img.px(cx, top + hgt + 5, I[2]);
});

// ------------------------------------------------------------ sw_interlace_window
// a round-headed window (24 x 36 opening, sill 38 over the floor): its arch of nine voussoirs and its jambs in ablaq courses, pale ward-stone
// and violet-black in turn; a carved tympanum with a glyph over a transom; below it a pierced stone screen of four interlocked ward-rings
// (each passing over then under its neighbour) with the night dark behind; a sill with a drip groove
const interlaceWindow = () => mk(36, 47, (img) => {
  const cx = 18, sy = 17, r = 12, X0 = 6, X1 = 29, Y1 = 41;
  const pale = (t) => idx(PL, 4 + t), dark = (t) => idx(DP, 2 + t);
  // the arch: voussoirs, joints, the soffit edge dark, the extrados lit on its upper-right
  for (let y = 0; y < sy; y++) for (let x = 0; x < 36; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - sy, d = Math.hypot(dx, dy); if (d < r || d > r + 4.3) continue;
    const a = Math.atan2(-dy, dx), k = Math.min(8, Math.floor(a / (Math.PI / 9))), f = a / (Math.PI / 9) - k, P = k % 2 === 0 ? pale : dark;
    let t = 0; if (d > r + 3.3) t = (dx * 0.6 - dy * 0.8) / d > 0.1 ? 2 : 1; else if (d < r + 0.9) t = -1; if (f < 0.12 && k > 0) t = -2; img.px(x, y, P(t)); }
  // the jambs in ablaq courses of six, their reveals: the west one lit, the east one shadowed
  for (let y = sy; y <= Y1; y++) { const k = Math.floor((y - sy) / 6), P = k % 2 === 0 ? dark : pale, top = (y - sy) % 6 === 0;
    for (let x = 1; x <= 5; x++) img.px(x, y, P(top ? 1 : x === 1 ? -1 : x === 5 ? 1 : 0)); for (let x = 30; x <= 34; x++) img.px(x, y, P(top ? 1 : x === 30 ? -2 : x === 34 ? 1 : 0)); }
  // the tympanum and its glyph; the transom
  for (let y = 0; y < sy; y++) for (let x = X0; x <= X1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - sy); if (d >= r) continue; img.px(x, y, PL[d > r - 1.2 ? 1 : 3]); }
  glyph(img, 5, 14, 7, 9, 8, { glow: true, seed: 2, hot: 0.2 });
  for (let x = X0; x <= X1; x++) { img.px(x, sy, PL[x === X1 ? 5 : 4]); img.px(x, sy + 1, PL[2]); }
  // the screen: four interlocked rings before the night
  const RG = [[12.5, 25, 6.8], [23.5, 25, 6.8], [12.5, 36, 6.8], [23.5, 36, 6.8]], hw = 1.25;
  const onR = (x, y, i) => Math.abs(Math.hypot(x + 0.5 - RG[i][0], y + 0.5 - RG[i][1]) - RG[i][2]) < hw;
  const near = (x, y, i, m) => Math.abs(Math.hypot(x + 0.5 - RG[i][0], y + 0.5 - RG[i][1]) - RG[i][2]) < hw + m;
  const over = (i, j, x, y) => { const [ax, ay] = RG[i], [bx, by] = RG[j], c = (bx - ax) * (y + 0.5 - ay) - (by - ay) * (x + 0.5 - ax); return (c > 0) === (i < j); };
  for (let y = sy + 2; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const on = RG.map((_, i) => onR(x, y, i)); let i = on.indexOf(true);
    if (i >= 0) { for (let j = 0; j < RG.length; j++) if (j !== i && near(x, y, j, 0.75) && over(j, i, x, y)) { i = on[j] ? j : -1; break; } }
    if (i < 0) { img.px(x, y, SK[1]); continue; }
    const [rx, ry, rr] = RG[i], dx = x + 0.5 - rx, dy = y + 0.5 - ry, d = Math.hypot(dx, dy), ac = (d - rr) / hw, l = (dx / d) * ac * 0.6 - (dy / d) * ac * 0.8 + Math.sqrt(Math.max(0, 1 - ac * ac)) * 0.5;
    img.px(x, y, PL[3 + (l > 0.7 ? 2 : l > 0.3 ? 1 : l < -0.2 ? -1 : 0)]); }
  for (let x = 1; x <= 34; x++) { img.px(x, 42, PL[x > 30 ? 6 : 5]); img.px(x, 43, PL[4]); img.px(x, 44, PL[1]); img.px(x, 45, PL[3]); } img.px(1, 43, PL[2]); img.px(34, 43, PL[5]);
});

// ------------------------------------------------------------ sw_wand_case
// a shallow oak wall case under a little gable with a brass ward-nail, its back lined with royal-blue baize faded where the light falls;
// ward-rods lie on pairs of brass pins: ebony with brass caps and a collar, yew with a turned knob, a bone wand, blackthorn with its thorn
// stubs; one pair of pins stands empty over the dark unfaded ghost of the rod that was taken
const wandCase = () => mk(30, 36, (img) => {
  for (let y = 0; y < 6; y++) { const hw = 1.5 + y * 2.45; for (let x = Math.round(14.5 - hw); x <= Math.round(14.5 + hw) - 1; x++) { const edgeR = x >= Math.round(14.5 + hw) - 2, edgeL = x <= Math.round(14.5 - hw); img.px(x, y, WD[edgeR ? 4 : edgeL ? 3 : 2]); } }
  wardNail(img, 14, 3); for (let x = 1; x <= 28; x++) { img.px(x, 6, WD[x > 24 ? 5 : 4]); img.px(x, 7, WD[1]); }
  for (let y = 8; y <= 33; y++) { img.px(1, y, WD[1]); img.px(2, y, WD[2]); img.px(3, y, WD[2]); img.px(26, y, WD[3]); img.px(27, y, WD[4]); img.px(28, y, WD[3]); }
  for (let y = 8; y <= 30; y++) for (let x = 4; x <= 25; x++) img.px(x, y, y < 10 || x === 25 ? GL[0] : GL[1]);
  for (let x = 1; x <= 28; x++) { img.px(x, 31, WD[x > 24 ? 5 : 4]); img.px(x, 32, WD[2]); img.px(x, 33, WD[1]); }
  const pins = (y, a = 7, b = 21) => { for (const px of [a, b]) { img.px(px, y + 2, BR[4]); img.px(px, y + 3, BR[1]); } };
  // ebony, brass caps and collar
  pins(11); for (let x = 6; x <= 23; x++) { img.px(x, 11, DP[x % 5 === 2 ? 3 : 4]); img.px(x, 12, DP[2]); } for (const x of [5, 24]) { img.px(x, 11, BR[4]); img.px(x, 12, BR[2]); } img.px(11, 11, BR[5]); img.px(11, 12, BR[2]); img.px(12, 11, BR[4]); img.px(12, 12, BR[1]);
  // yew, tapering west, a turned knob east
  pins(15); for (let x = 6; x <= 21; x++) { img.px(x, 15, WD[x < 9 ? 3 : 4]); if (x > 7) img.px(x, 16, WD[3]); if (x % 6 === 1) img.px(x, 15, WD[3]); } for (const [x, y, c] of [[22, 14, WD[4]], [23, 14, WD[5]], [22, 15, WD[4]], [23, 15, WD[4]], [22, 16, WD[3]], [23, 16, WD[2]], [24, 15, WD[3]]]) img.px(x, y, c);
  // the taken rod: empty pins standing out of its dark unfaded ghost
  for (let x = 6; x <= 22; x++) img.px(x, 21, GL[0]); for (const px of [7, 21]) { img.px(px, 19, BR[5]); img.px(px, 20, BR[3]); img.px(px, 21, BR[1]); img.px(px + 1, 20, BR[1]); }
  // bone, short, a carved spiral
  pins(23, 9, 18); for (let x = 8; x <= 20; x++) { img.px(x, 23, BN[(x + 1) % 3 === 0 ? 1 : 2]); img.px(x, 24, BN[(x + 2) % 3 === 0 ? 0 : 1]); } img.px(21, 23, BN[1]); img.px(7, 24, BN[0]);
  // blackthorn, its thorn stubs up, a knot at its west end
  pins(27); for (let x = 7; x <= 24; x++) { img.px(x, 27, BK[x % 4 === 1 ? 3 : 4]); img.px(x, 28, BK[2]); } for (const x of [10, 15, 20]) img.px(x, 26, BK[4]); for (const [x, y, c] of [[5, 26, BK[3]], [6, 26, BK[4]], [5, 27, BK[3]], [6, 27, BK[4]], [5, 28, BK[1]], [6, 28, BK[2]]]) img.px(x, y, c);
});

// ------------------------------------------------------------ sw_silenced_bell
// a squat bronze ward-bell (17 px across the lip, 45 cm) on a forged bracket: a wall plate, a twisted arm, a brace with a loop knot forged in
// it; a band of glyphs cut round the bell's waist between two fillets, its brass wind-tongue still under the mouth. The Duke has silenced it:
// his ochre chain is lashed round its mouth and up over the arm, the ends padlocked at its side with his lead seal hung on the lock
const silencedBell = () => mk(40, 50, (img) => {
  block(img, 1, 1, 5, 27, I, 2, { hi: 1 }); bolt(img, 2, 3, I, 3); bolt(img, 2, 23, I, 3);
  for (let x = 5; x < 31; x++) { const k = (x + 1) % 3; img.px(x, 5, I[k === 0 ? 2 : 4]); img.px(x, 6, I[k === 2 ? 1 : 3]); } img.px(31, 5, I[4]); img.px(31, 6, I[3]); img.px(31, 7, I[3]); img.px(30, 7, I[2]);
  cord(img, [[5.5, 24], [8, 19], [11, 14.5], [10.5, 11], [8, 10.5], [7.5, 13], [10, 15], [15, 10], [21, 7]], { w: 2, R: I, b: 3 });
  ring(img, 30.5, 9.5, 1.0, 2.3, I, 3);
  const cx = 30, y0 = 12, prof = [[0, 2], [1, 4], [2, 5], [3, 5.6], [8, 5.9], [11, 6.6], [13, 7.6], [14, 8.2], [15, 8.5], [16, 8.5]];
  lathe(img, cx, y0, prof, BZ, 2, { tone: (x, y, u, row) => (row === 0 ? 1 : 0) + (row === 4 || row === 10 ? 1 : 0) + (row === 15 ? 1 : row === 16 ? -1 : 0) });
  microRun(img, cx - 5, y0 + 5, 11, (x, y) => (H(x >> 1, y, 3) < 0.25 ? GV[3] : GV[2]), 7, (x, y) => img.a(x, y));
  for (let x = cx - 2; x <= cx + 1; x++) img.px(x, y0 - 1, BZ[x > cx - 1 ? 4 : 3]);
  // the clapper's ball just under the mouth
  for (const [x, y, c] of [[cx - 1, y0 + 17, I[2]], [cx, y0 + 17, I[4]], [cx - 1, y0 + 18, I[1]], [cx, y0 + 18, I[3]]]) img.px(x, y, c);
  // the Duke's chain: a turn round the mouth, both ends down through the clapper's eye into his padlock; his lead seal on the lock
  const worn = (x, y) => H(x >> 1, y >> 1, 12) < 0.12;
  links(img, [[21, 26.5], [25, 27.3], [30, 27.6], [35, 27.3], [39, 26.5]], { R: OC, b: 2, sp: 4, worn });
  links(img, [[27.5, 29], [28.5, 32]], { R: OC, b: 2, sp: 3.5, ph: 1, worn }); links(img, [[33, 29], [31.5, 32]], { R: OC, b: 2, sp: 3.5, worn });
  ring(img, 30, 34.5, 1.5, 3.1, I, 3, { skip: (x, y) => y > 34 });
  for (let y = 35; y < 42; y++) for (let x = 25; x < 35; x++) { if ((x === 25 || x === 34) && (y === 35 || y === 41)) continue; img.px(x, y, OC[cl(y === 35 ? 4 : y === 41 ? 1 : x === 34 ? 3 : x === 25 ? 1 : 2, 0, 4)]); }
  img.px(29, 37, BR[4]); img.px(30, 37, BR[3]); img.px(29, 38, OL); img.px(29, 39, OL); for (const [x, y] of [[26, 36], [33, 40]]) img.px(x, y, I[3]);
  cord(img, [[33.5, 41], [34.5, 44], [34, 45]], { w: 1, R: OC, b: 3 });
  for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) { const u = (x + 0.5 - 2.5) / 2.5, v = (y + 0.5 - 2.5) / 2.5; if (u * u + v * v > 1.1) continue; const l = u * 0.6 - v * 0.8; img.px(32 + x, 44 + y, ST[l > 0.45 ? 4 : l > -0.2 ? 3 : 2]); } img.px(34, 46, ST[1]); img.px(33, 46, ST[1]);
});

// ------------------------------------------------------------ sw_staff_hooks
// a mage's staff of ash (64 px, 1.75 m) laid across two forged hooks driven into the wall: an iron shoe at its foot; its head a turned knop of
// dark polished wood in an iron collar, two brass ward-nails in it, a crotal ward-bell hung from an eye in its end; a royal-blue ward-cord
// knotted under the head, its two ends hanging with brass beads and tufts
const staffHooks = () => mk(68, 22, (img) => {
  const sy = 8;
  for (let x = 4; x <= 56; x++) { const g = H(Math.floor((x + 3) / 5), 1, 6); img.px(x, sy, WD[g > 0.75 ? 3 : 4]); img.px(x, sy + 1, WD[g < 0.25 ? 2 : 3]); img.px(x, sy + 2, WD[g > 0.6 ? 1 : 2]); }
  for (let x = 1; x <= 5; x++) { img.px(x, sy, I[x === 1 ? 3 : 4]); img.px(x, sy + 1, I[3]); img.px(x, sy + 2, I[2]); } img.px(0, sy + 1, I[2]); img.px(6, sy, I[5]); img.px(6, sy + 2, I[2]);
  // the head: an iron collar, a turned knop of dark polished wood with two brass ward-nails, an eye in its end with a crotal ward-bell hung from it
  for (let y = sy - 2; y <= sy + 4; y++) { img.px(56, y, I[y === sy - 2 ? 4 : 3]); img.px(57, y, I[y === sy - 2 ? 5 : y === sy + 4 ? 2 : 4]); }
  const HH = [2.5, 3.5, 4, 4, 3.6, 3, 2]; HH.forEach((hh, i) => { const x = 58 + i, c = sy + 1; for (let y = Math.round(c - hh); y < Math.round(c + hh); y++) { const v = (y + 0.5 - (c - hh)) / (2 * hh); img.px(x, y, WD[cl((v < 0.2 ? 4 : v < 0.45 ? 3 : v < 0.75 ? 2 : 1) + (i === 6 ? 1 : 0), 0, 5)]); } });
  wardNail(img, 60, sy - 2); wardNail(img, 61, sy + 2);
  ring(img, 65.5, sy + 2.5, 0.8, 1.9, I, 3);
  for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) { const u = (x + 0.5 - 2.5) / 2.5, v = (y + 0.5 - 2.5) / 2.5; if (u * u + v * v > 1.1) continue; const l = u * 0.6 - v * 0.8; img.px(63 + x, sy + 5 + y, BZ[l > 0.5 ? 5 : l > 0 ? 4 : l > -0.4 ? 3 : 2]); }
  for (let x = 64; x <= 66; x++) img.px(x, sy + 8, BZ[0]); img.px(65, sy + 9, BZ[1]);
  // the hooks: a square head in the wall, the shank, the crook under the staff and its tip rising in front of it
  for (const hx of [14, 44]) { img.px(hx, 1, I[3]); img.px(hx + 1, 1, I[5]); img.px(hx, 2, I[1]); img.px(hx + 1, 2, I[3]); for (let y = 3; y < sy; y++) { img.px(hx, y, I[2]); img.px(hx + 1, y, I[4]); }
    for (const [x, y, c] of [[hx, sy + 3, I[2]], [hx + 1, sy + 4, I[2]], [hx + 2, sy + 4, I[3]], [hx + 3, sy + 3, I[3]], [hx + 4, sy + 2, I[4]], [hx + 4, sy + 1, I[5]], [hx + 3, sy + 2, I[2]]]) img.px(x, y, c); }
  // the ward-cord: a knot round the staff under the head, two ends hanging with brass beads and short tufts
  for (let x = 51; x <= 54; x++) for (let y = sy - 1; y <= sy + 3; y++) img.px(x, y, GL[(x === 54 ? 3 : 2) - (y === sy + 3 ? 1 : 0)]);
  img.px(52, sy, GL[1]); img.px(53, sy + 1, GL[3]);
  for (const [x0, len, sw] of [[52, 8, 0.6], [54, 6, -0.4]]) { for (let j = 0; j < len; j++) { const X = x0 + Math.round(Math.sin(j / 3) * sw); img.px(X, sy + 4 + j, GL[j % 3 === 1 ? 3 : 2]); }
    const X = x0 + Math.round(Math.sin(len / 3) * sw), Y = sy + 4 + len; img.px(X, Y, BR[4]); img.px(X + 1, Y, BR[3]); img.px(X, Y + 1, BR[1]); img.px(X + 1, Y + 1, BR[2]);
    for (let j = 0; j < 3; j++) { img.px(X, Y + 2 + j, GL[j === 2 ? 1 : 2]); img.px(X + 1, Y + 2 + j, GL[j === 2 ? 2 : 3]); } }
});

export const ITEMS = [
  lift(item('sw_glyph_plaque', 'A dressed ward-stone tablet under a drip mould: a bolection roll round a sunk field cut with one great ward-glyph whose cut glows faint violet, a brass ward-nail through each corner, a hairline crack and rain stains', 'wall', glyphPlaque), 50),
  lift(item('sw_blue_gonfalon', 'The Rise\'s royal-blue gonfalon on a turned crossbar with brass finials, slung by a cord from a wall hook; folds deepening to three tails with brass tassels, the pale ward-ring and capped tower sewn on it', 'wall', gonfalon), 34),
  lift(item('sw_ward_lamp', 'A ward-lamp on a twisted-iron arm with a scroll brace: a slate-capped lantern of dark blue panes, a cold blue flame on its wick at ~80 (it gives no heat, so no live flame)', 'wall', wardLamp), 70),
  lift(item('sw_interlace_window', 'A round-headed window, 24 x 36, in ablaq voussoirs and jambs: a glyph tympanum over a transom, a pierced stone screen of four interlocked ward-rings before the night, a drip-grooved sill', 'wall', interlaceWindow), 38),
  lift(item('sw_wand_case', 'A gabled oak wall case lined with royal-blue baize: ward-rods of ebony, yew, bone and blackthorn on brass pins, and the empty pins over the dark unfaded ghost of a fifth that was taken', 'wall', wandCase), 46),
  lift(item('sw_silenced_bell', 'A squat bronze ward-bell with a band of glyphs round its waist on a forged bracket with a knotted brace; the Duke\'s ochre chain lashed round its mouth and over the arm, padlocked, his lead seal on the lock', 'wall', silencedBell), 50),
  lift(item('sw_staff_hooks', 'A mage\'s ash staff (1.75 m) on two forged wall hooks: an iron shoe, a turned knop head in an iron collar with two brass ward-nails and a crotal ward-bell, a royal-blue ward-cord knotted under it with beaded tufts', 'wall', staffHooks), 64),
];

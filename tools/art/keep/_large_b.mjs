// The Keep's large showpieces, part B: the top-up five (the library's large group goes from 5 to 10). Side-on, lit from the upper
// right, master ramps only, sized to Straker (64 px; a belt-high table top is 34..40, a door 72).
// ROSTER (key, title, size, what and why)
//   lg_buffet_of_state   Buffet of state with the household's plate     152 x 126  the great hall's stepped cupboard of plate: a linenfold
//                        cupboard base under a fringed carpet, three cloth-hung steps of dull silver and gilt (chargers on edge, ewers, standing
//                        cups, a basin), the gilt nef at the top, a carved dosser with the house bell in its crest. Plate is DULL (no gilt dots).
//   lg_armorial_overmantel  Carved overmantel with the achievement of arms   (wall) 136 x 112  the hall's carved oak overmantel: two hound terms, a
//                        strapwork frieze and cornice, and in its sunk field the painted achievement: bell crest on its torse, barred helm,
//                        oxblood-and-gilt mantling, the shield per pale gules and sable with the bell, the motto scroll.
//   lg_lords_harness     The lord's harness on its stand, his helm on a hound-carved chest   124 x 82  a three-quarter Gothic harness hung on its
//                        T-stand (headless: the bare post and its knob show, the stand's foot below the knees), sword-belt on the cross-bar; beside
//                        it an iron-strapped oak chest carved with coursing hounds, the great helm with its bell crest set on the lid.
//   lg_minstrels_dais    Minstrels' dais with a positive organ and a harp   144 x 98  a railed oak dais; on it a positive organ in a traceried
//                        case (front pipes in a mitre, keyboard, wedge bellows with a pump lever) topped by a gilt bell, a Gothic harp with a hound
//                        finial, a music desk with an open part-book, the organist's stool.
//   lg_tapestry_loom     Upright tapestry loom with a half-woven hunt   128 x 104  a high-warp loom: two cheeks with pegged rollers, the warp
//                        stretched between, a heddle bar with its leashes; the woven hunt (a hound coursing a stag over a flowered ground) rolled
//                        up from the foot, the cartoon's lines showing through the bare warp above it, bobbins hanging; a basket of yarn beside.
import { Img, Shape, render, bellG, flame, idx, hash, block, cylTone, E, Z, HP, Wd, I, CP, G, Lt, W, FL, DP, BR, HL, BN, done, cy, ba, postV, beamH, rod, bellS, tassel, nail, ringF, turned, bandAt, woven, hoop, strap,
  PEW, GD, fold, tone, hl, vl, rc, over, gridHit, sunk, relief, linenfold, charger, standingCup, ewer, flagon, leaf, houndHead, heater, bellBig } from './_large_kit2.mjs';

// ================================================================ lg_buffet_of_state
// a covered salt: a waisted drum on a foot under a domed cover
function salt(img, cx, yb, h = 12, R = GD, b = 2) { const T = (f) => Math.round(yb - h * f);
  turned(img, cx, [[T(1), 0.5], [T(0.92), 1.5], [T(0.84), 3], [T(0.76), 4], [T(0.7), 3], [T(0.6), 2.5], [T(0.5), 3], [T(0.4), 3.5], [T(0.3), 2], [T(0.2), 2], [T(0.1), 3.5], [yb, 4]], R, b);
  bandAt(img, T(0.76), cx - 4, cx + 3, R, b + 1); bandAt(img, T(0.4), cx - 3, cx + 2, R, b + 1); }
// a two-handled porringer on a low foot
function porringer(img, cx, yb, R = PEW, b = 2) { turned(img, cx, [[yb - 7, 4], [yb - 5, 4], [yb - 3, 3], [yb - 2, 1.5], [yb - 1, 2.5], [yb, 3]], R, b);
  for (const s of [-1, 1]) { img.px(cx + s * 5 - (s < 0 ? 1 : 0), yb - 6, idx(R, b + (s > 0 ? 1 : 0))); img.px(cx + s * 6 - (s < 0 ? 1 : 0), yb - 5, idx(R, b - 1 + (s > 0 ? 1 : 0))); img.px(cx + s * 5 - (s < 0 ? 1 : 0), yb - 4, idx(R, b - 1)); } bandAt(img, yb - 7, cx - 4, cx + 3, R, b + 1); }
// the nef: a gilt ship on a stem foot, aft-castle to the west, a fore-castle and bowsprit to the east, two masts, a furled main yard, pennants
// an image whose rows are all drawn oy lower (a piece painted in the coordinates of a shorter one)
class Off extends Img { constructor(w, h, oy) { super(w, h); this.oy = oy; } px(x, y, c) { return super.px(x, y + this.oy, c); } a(x, y) { return super.a(x, y + this.oy); } get(x, y) { return super.get(x, y + this.oy); } }
function nef(img, cx, yb) { const R = GD, sh = new Shape(img.w, img.h);
  sh.turn(cx, [[yb - 7, 1], [yb - 5, 1], [yb - 4, 2], [yb - 3, 1], [yb - 2, 2.5], [yb, 4.5]], 1);                       // stem, knop and foot
  sh.poly([[cx - 9, yb - 14], [cx + 8, yb - 14], [cx + 6, yb - 11], [cx + 2, yb - 8], [cx - 3, yb - 8], [cx - 7, yb - 11]], 2);   // the hull
  sh.rect(cx - 9, yb - 17, 5, 3, 3); sh.rect(cx + 4, yb - 16, 4, 2, 3);                                                   // the castles
  render(img, sh, { 1: cy(R, 1), 2: { R, b: 1, mode: 'cylH' }, 3: { R, b: 1, mode: 'box' } });
  for (let x = cx - 8; x < cx + 7; x += 3) img.px(x, yb - 12, R[0]);                                                     // a strake of ports
  hl(img, cx - 9, yb - 14, 17, R[2]);                                                                                    // the gunwale, lit
  vl(img, cx, yb - 28, 15, R[1]); vl(img, cx + 1, yb - 27, 14, R[2]);                                                    // the mainmast
  rc(img, cx - 1, yb - 24, 4, 2, R[1]); hl(img, cx - 1, yb - 24, 4, R[2]);                                              // the fighting top
  hl(img, cx - 5, yb - 19, 11, R[1]); for (let i = -4; i <= 5; i += 2) img.px(cx + i, yb - 18, R[2]);                   // the yard, its sail furled
  vl(img, cx - 6, yb - 22, 8, R[1]);                                                                                     // the mizzen
  for (let i = 0; i < 5; i++) { img.px(cx + 2 + i, yb - 28 + (i >> 1), CP[2 - (i >> 2)]); } img.px(cx - 5, yb - 22, CP[1]); img.px(cx - 4, yb - 22, CP[2]); // pennants, oxblood
  for (let i = 0; i < 5; i++) img.px(cx + 8 + (i >> 1), yb - 15 - i, R[1]);                                            // the bowsprit
  for (let k = 0; k < 7; k++) img.px(cx + 2 + k, yb - 24 + k, R[0]);                                                 // a forestay
}
function buffet() {
  const w = 152, h = 126, F = 125, img = new Off(w, h + 8, 8);
  // ---- the dosser: a carved oak board behind the top step, its field of upright boards, the cresting with the house bell in a roundel
  block(img, 54, 6, 45, 31, Wd, 3, { hi: 1 }); rc(img, 57, 9, 39, 26, Wd[1]);
  for (let x = 62; x < 95; x += 8) { vl(img, x, 9, 26, Wd[0]); vl(img, x + 1, 9, 26, Wd[2]); }                         // the boards of the dosser's field
  vl(img, 56, 8, 28, Wd[2]); vl(img, 96, 8, 28, Wd[4]); hl(img, 56, 8, 41, Wd[0]); hl(img, 57, 34, 39, Wd[3]);
  // the cresting: a carved rail, two scrolls rising to the roundel, the bell of the house in gilt
  block(img, 52, 3, 49, 4, Wd, 3); hl(img, 52, 3, 49, Wd[5]); for (let x = 54; x < 100; x += 4) img.px(x, 5, Wd[1]);
  const crest = new Shape(w, h + 8); crest.poly([[60, 11], [66, 8], [69, 4], [76, 1], [84, 4], [87, 8], [93, 11]], 1); render(img, crest, { 1: { R: Wd, b: 3, mode: 'box' } }, 0, -8);
  sunk(img, (x, y) => Math.hypot(x + 0.5 - 76.5, y + 0.5 + 1) < 4.6, 71, -6, 82, 4, Wd, 1); bellG(img, 76, -6, GD, 1);
  houndHead(img, 43, -2, -1, Wd, 3); houndHead(img, 99, -2, 1, Wd, 3); rc(img, 51, 6, 4, 2, Wd[2]); rc(img, 98, 6, 4, 2, Wd[3]);   // hound-head ends of the crest rail
  // ---- the three steps: oak nosings, risers hung with dark oxblood cloth in folds under a gilt galloon
  const step = (x0, x1, top, bot) => {
    for (let y = top + 2; y <= bot; y++) for (let x = x0; x <= x1; x++) { const f = fold((x - x0) / (x1 - x0), (x1 - x0) / 9, 0.6); let t = 1 + tone(f); if (y === top + 2) t -= 1; if (x === x1) t += 1; if (x === x0) t -= 1; img.px(x, y, idx(CP, t)); }
    for (let x = x0; x <= x1; x++) { img.px(x, top + 3, G[1]); img.px(x, top + 4, (x - x0) % 4 < 2 ? G[2] : G[1]); }
    block(img, x0 - 1, top, x1 - x0 + 3, 2, Wd, 3); hl(img, x0 - 1, top, x1 - x0 + 3, Wd[5]); img.px(x1 + 1, top + 1, Wd[4]); };
  step(50, 102, 36, 49); step(36, 116, 50, 65); step(22, 130, 66, 84);
  // ---- the plate (dull: pewter-silver and old gilt; the brightest step is a single glint)
  // top step: the nef between two small cups
  nef(img, 76, 35); standingCup(img, 59, 35, 11, PEW, 2); standingCup(img, 93, 35, 11, GD, 1);
  // second step
  porringer(img, 44, 49, PEW, 2); standingCup(img, 59, 49, 14, GD, 1); charger(img, 76, 42.5, 7, GD, 1, { gad: 16 }); flagon(img, 92, 49, 12, PEW, 2); charger(img, 107, 44.5, 5, PEW, 2);
  // first step
  standingCup(img, 30, 65, 13, PEW, 2); charger(img, 46, 59.5, 6, PEW, 2); charger(img, 76, 56.5, 9, PEW, 2, { gad: 20 }); standingCup(img, 104, 65, 16, PEW, 2); flagon(img, 121, 65, 12, GD, 1);
  // ---- the cupboard base: a fringed carpet over its top, a moulded slab, three linenfold doors with drop rings, a plinth on bun feet
  for (const x of [13, 52, 100, 139]) { const sh = new Shape(w, h); sh.ell(x, F - 2, 3.5, 3, 1); render(img, sh, { 1: ba(Wd, 2) }); }
  block(img, 6, 115, 141, 6, Wd, 2); hl(img, 6, 116, 141, Wd[4]); hl(img, 6, 118, 141, Wd[1]);
  block(img, 8, 91, 137, 25, Wd, 3, { hi: 1 });
  for (const x of [12, 56, 100]) { linenfold(img, x, 97, 40, 17, Wd, 3);
    rc(img, x + 18, 98, 5, 6, I[2]); hl(img, x + 18, 98, 5, I[4]); vl(img, x + 22, 99, 5, I[3]); hl(img, x + 18, 103, 5, I[1]); vl(img, x + 20, 100, 2, DP[0]); }   // the lock escutcheons
  for (const x of [52, 96]) { vl(img, x + 1, 93, 22, Wd[2]); vl(img, x + 2, 93, 22, Wd[4]); }
  block(img, 4, 87, 145, 5, Wd, 3); hl(img, 4, 88, 145, Wd[4]); hl(img, 4, 90, 145, Wd[1]);
  // the carpet laid over the top and down the front, folds and a gilt fringe
  for (let y = 85; y < 97; y++) for (let x = 6; x <= 146; x++) { if (y > 86 && (x < 8 || x > 144)) continue; const sc = ((x * 7) % 13 + 0.5) / 13, hem = 94 + (sc > 0.7 ? 1 : 0); if (y > hem) continue;
    const f = fold((x - 6) / 140, 13, 0.3); let t = 2 + tone(f); if (y === 85) t = 3; if (y === 86) t = 2; if (x === 146) t += 1; if (x === 6) t -= 1; img.px(x, y, idx(CP, t)); }
  for (let x = 8; x <= 144; x++) { const y0 = img.a(x, 95) ? 96 : 95; img.px(x, y0, G[2]); if (x % 2 === 0) img.px(x, y0 + 1, G[1]); }
  // on the carpet: the base row of plate
  flagon(img, 14, 84, 15, PEW, 2); charger(img, 30, 77.5, 7, PEW, 2); standingCup(img, 45, 84, 13, GD, 1);
  charger(img, 76, 75.5, 9.5, PEW, 2, { gad: 24, boss: 3 }); ewer(img, 75, 84, 15, GD, 1);
  salt(img, 106, 84, 12, GD, 1); charger(img, 122, 78.5, 6, PEW, 1, { gad: 12 }); ewer(img, 138, 84, 13, PEW, 2);
  const out = new Img(img.w, img.h); out.d.set(img.d); return { img: done(out) };
}


// ================================================================ lg_armorial_overmantel (wall)
// a hound bust on a term, facing east (dir 1) or west (-1): drooping ear, collar of gilt with its ring, the chest on a fluted pedestal
const BUST = ['....xxxx..........', '...xxxxxxx........', '..xxxxxxxxxx......', '..xxxxxxxxxxxxx...', '..xxxxxxxxxxxxxxx.', '..xxxxxxxxxxxxxxxx', '..xxxxxxxxxxxxxxx.',
  '...xxxxxxxxxxxxx..', '...xxxxxxx........', '...xxxxxxx........', '...xxxxxxxx.......', '..xxxxxxxxx.......', '.xxxxxxxxxxx......', '.xxxxxxxxxxxx.....', 'xxxxxxxxxxxxx.....', 'xxxxxxxxxxxxx.....', '.xxxxxxxxxxx......'];
const EAR = ['..................', '..................', '...e..............', '..eee.............', '..eeee............', '..eeee............', '..eeee............', '..eeee............', '...eee............', '...ee.............', '...e..............'];
function houndTerm(img, x, y, dir, y1) { const W0 = 18, hx = dir > 0 ? x - 1 : x - 4, hy = y + 6, hit = gridHit(BUST, hx, hy, 'x', dir < 0);
  // the capital: an abacus block and a scroll under it
  block(img, x - 1, y, 15, 4, Wd, 4); hl(img, x - 1, y, 15, Wd[5]); block(img, x + 1, y + 4, 11, 2, Wd, 3);
  relief(img, hit, hx, hy, hx + W0, hy + 17, Wd, 3);
  relief(img, gridHit(EAR, hx, hy, 'e', dir < 0), hx, hy, hx + W0, hy + 10, Wd, 2, (xx, yy) => (yy > hy + 6 ? -1 : 0));
  const X = (i) => (dir > 0 ? hx + i : hx + W0 - 1 - i);
  for (let j = 3; j < 10; j++) { const i = [0, 0, 0, 4, 6, 6, 6, 6, 6, 5][j]; img.px(X(i), hy + j, Wd[1]); }                      // the ear's front edge in shadow
  img.px(X(10), hy + 3, Wd[0]); img.px(X(11), hy + 3, Wd[1]); img.px(X(10), hy + 2, Wd[5]); img.px(X(11), hy + 2, Wd[4]);        // the eye under its lit brow
  img.px(X(16), hy + 4, Wd[1]); img.px(X(17), hy + 5, Wd[0]); img.px(X(16), hy + 5, Wd[1]);                                    // the nose
  for (let i = 9; i < 16; i++) img.px(X(i), hy + 7, Wd[1]); img.px(X(9), hy + 8, Wd[2]);                                       // the mouth and the jowl
  for (let i = 2; i < 12; i++) { const xx = X(i); if (img.a(xx, hy + 11)) { img.px(xx, hy + 11, GD[2 + (dir > 0 ? (i > 7 ? 1 : 0) : (i < 5 ? 1 : 0))]); img.px(xx, hy + 12, GD[1]); } } // the collar
  img.px(X(8), hy + 13, GD[2]); img.px(X(8), hy + 14, GD[1]); img.px(X(9), hy + 13, GD[1]);
  // the term: a pedestal tapering to its foot, two sunk flutes, a moulded foot
  const top = y + 23, cx = x + 6.5;
  for (let yy = top; yy < y1 - 4; yy++) { const f = (yy - top) / (y1 - 4 - top), hw = 6.5 - f * 2.5; for (let xx = Math.round(cx - hw); xx < Math.round(cx + hw); xx++) { const u = (xx + 0.5 - (cx - hw)) / (2 * hw); img.px(xx, yy, idx(Wd, 3 + cylTone(u) + (yy === top ? 1 : 0))); } }
  for (const dx of [-2, 1]) for (let yy = top + 4; yy < y1 - 9; yy++) { img.px(Math.round(cx + dx), yy, Wd[1]); img.px(Math.round(cx + dx) + 1, yy, Wd[2]); }
  block(img, x, y1 - 4, 14, 4, Wd, 3); hl(img, x, y1 - 4, 14, Wd[5]);
}
function overmantel() {
  const w = 136, h = 112, img = new Img(w, h), cx = 68;
  // ---- the cornice (fillet, dentils, fillet) and the frieze of guilloche
  block(img, 0, 0, w, 2, Wd, 4); for (let x = 1; x < w - 1; x += 3) { rc(img, x, 2, 2, 3, Wd[3]); img.px(x + 1, 2, Wd[4]); } hl(img, 0, 2, w, Wd[2]); hl(img, 0, 5, w, Wd[1]); rc(img, 0, 2, 1, 3, Wd[1]);
  for (let x = 1; x < w - 1; x += 3) img.px(x + 2, 3, Wd[1]);
  block(img, 1, 6, w - 2, 10, Wd, 3, { hi: 1 }); rc(img, 3, 8, w - 6, 6, Wd[1]);
  relief(img, (x, y) => { const p = (x - 3) / 12 * Math.PI * 2, a = 10.5 + Math.sin(p) * 2.2, b = 10.5 - Math.sin(p) * 2.2; return Math.abs(y + 0.5 - a) < 1.2 || Math.abs(y + 0.5 - b) < 1.2; }, 3, 8, w - 4, 13, Wd, 3);
  for (let x = 3 + 6; x < w - 4; x += 12) { img.px(x, 10, GD[2]); img.px(x + 1, 10, GD[3]); img.px(x, 11, GD[1]); img.px(x + 1, 11, GD[2]); }       // gilt studs in the eyes of the guilloche
  // ---- the field: a bolection frame round a deep sunk panel
  block(img, 16, 16, 104, 84, Wd, 3); rc(img, 19, 19, 98, 78, Wd[1]); hl(img, 19, 19, 98, Wd[0]); vl(img, 19, 19, 78, Wd[2]); vl(img, 116, 19, 78, Wd[0]); hl(img, 19, 96, 98, Wd[3]);
  hl(img, 16, 16, 104, Wd[5]); vl(img, 119, 17, 83, Wd[4]); vl(img, 17, 18, 81, Wd[2]);
  // ---- the mantling: oxblood cloth cut into leaves, lined with gilt, flowing from the helm out and down both sides
  // the cloth hangs from under the torse over the helm's back and falls both ways: a draped mass, its edge cut into lobes,
  // each lobe's tip curling over to show the gilt lining (the curls are lining-side out)
  const cape = new Shape(w, h); cape.poly([[68, 33], [54, 36], [42, 43], [34, 54], [31, 68], [35, 82], [50, 86], [86, 86], [101, 82], [105, 68], [102, 54], [94, 43], [82, 36]], 1);
  render(img, cape, { 1: { R: CP, b: 1, mode: 'flat', tone: (x, y) => tone(fold((x - 30) / 76, 5, y / 9)) } });
  const lobes = [ // the lobes: [p0, p1, p2, width, curl tip [q1, q2]]
    [[62, 37], [44, 34], [33, 47], 13, [[28, 53], [34, 56]]], [[58, 45], [40, 50], [33, 66], 13, [[29, 73], [36, 74]]], [[56, 56], [44, 66], [40, 82], 12, [[38, 89], [45, 88]]],
    [[74, 37], [93, 33], [103, 46], 13, [[108, 52], [102, 55]]], [[78, 45], [97, 49], [104, 64], 13, [[108, 71], [101, 73]]], [[80, 56], [93, 65], [97, 81], 12, [[99, 88], [92, 88]]]];
  for (const [p0, p1, p2, ww, [q1, q2]] of lobes) { leaf(img, p0, p1, p2, ww, { R: CP, L: GD, b: 2, lb: 1, lining: 0.28 }); leaf(img, p2, q1, q2, 6, { R: GD, L: GD, b: 1, lb: 2, lining: 0.5, prof: (t) => Math.pow(Math.sin(Math.PI * Math.min(1, 0.25 + t * 0.85)), 0.6) }); }
  for (const [, , , , [q1]] of lobes) { const x = Math.round(q1[0] + (q1[0] < 68 ? 2 : -2)), y = Math.round(q1[1]); img.px(x, y, GD[0]); img.px(x + (q1[0] < 68 ? 1 : -1), y, CP[0]); }
  // a fold line down the middle of each lobe (the cloth's crease), in the shade tone
  for (const [p0, p1, p2] of lobes) for (let k = 2; k < 13; k++) { const t = k / 16, x = (1 - t) * (1 - t) * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0], y = (1 - t) * (1 - t) * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1]; over(img, Math.round(x), Math.round(y) + 1, CP[1]); }
  // ---- the motto scroll under it all: a parchment band, its ends turned back, lettered in oxblood
  const band = (x0, x1, y0, y1, b) => { for (let x = x0; x <= x1; x++) { const k = (x - x0) / Math.max(1, x1 - x0), y = Math.round(y0 + (y1 - y0) * k); for (let j = 0; j < 6; j++) img.px(x, y + j, idx(Z.bone, b + (j === 0 ? 1 : j === 5 ? -1 : 0))); } };
  band(29, 40, 85, 89, 1); band(96, 107, 89, 85, 1); for (const [x, y] of [[28, 85], [27, 86], [28, 90], [27, 91], [108, 85], [109, 86], [108, 90], [109, 91]]) img.px(x, y, Z.bone[0]);
  band(40, 96, 89, 89, 2); vl(img, 40, 89, 6, Z.bone[0]); vl(img, 96, 89, 6, Z.bone[1]);
  for (let x = 44; x < 93; x += 3) { if (x === 59 || x === 77) continue; vl(img, x, 91, 2 + ((x * 5) % 3 === 0 ? 0 : 0), CP[1]); if ((x * 7) % 4 === 0) img.px(x + 1, 91, CP[1]); }
  // ---- the helm (barred, affronty): a steel dome, gilt-rimmed grille of bars, a flared bevor
  const HELM = ['....xxxxxxxx....', '..xxxxxxxxxxxx..', '.xxxxxxxxxxxxxx.', '.xxxxxxxxxxxxxx.', 'xxxggggggggggxxx', 'xxgobobobobobgxx', 'xxgobobobobobgxx', 'xxgobobobobobgxx',
    'xxgobobobobobgxx', 'xxgobobobobobgxx', 'xxxggggggggggxxx', '.xxxxxxxxxxxxxx.', 'xxxxxxxxxxxxxxxx', 'xxxxxxxxxxxxxxxx'];
  const hx = 60, hy = 36, steel = [E.iron[1], E.iron[2], E.iron[3], HP.steel[1], HP.steel[2], HP.steel[3]];
  HELM.forEach((row, j) => { for (let i = 0; i < 16; i++) { const ch = row[i]; if (ch === '.') continue; const u = (i + 0.5) / 16;
    let c; if (ch === 'x') c = idx(steel, 3 + cylTone(u) + (j < 2 ? 1 : 0) - (j > 11 ? 1 : 0)); else if (ch === 'g') c = GD[i > 8 || j === 4 ? 3 : 2]; else if (ch === 'b') c = GD[u > 0.55 ? 3 : 2]; else c = DP[0]; img.px(hx + i, hy + j, c); } });
  hl(img, hx + 1, hy + 12, 14, steel[1]);
  // ---- the torse and the crest: a wreath of oxblood and gilt twists; the bell of the house standing on it
  for (let i = 0; i < 22; i++) for (let j = 0; j < 3; j++) { const k = Math.floor((i + j) / 3) % 2; img.px(hx - 3 + i, hy - 3 + j, k ? idx(GD, 2 + (j === 0 ? 1 : 0)) : idx(CP, 2 + (j === 0 ? 1 : j === 2 ? -1 : 0))); }
  bellBig(img, hx + 8, hy - 15, 11, GD, 2);
  // ---- the shield, per pale gules and sable, the bell over all
  heater(img, 53, 50, 31, 36, CP, 2, E.deep, 2, GD); bellBig(img, 68.5, 56, 18, GD, 1);
  // ---- the hound terms and the mantel shelf
  houndTerm(img, 1, 16, 1, 100); houndTerm(img, 122, 16, -1, 100);
  block(img, 0, 100, w, 5, Wd, 4); hl(img, 0, 100, w, Wd[5]); for (let x = 2; x < w - 2; x += 6) { img.px(x, 102, Wd[2]); img.px(x + 1, 102, Wd[2]); }
  block(img, 3, 105, w - 6, 4, Wd, 2); hl(img, 3, 106, w - 6, Wd[4]); block(img, 6, 109, w - 12, 3, Wd, 2);
  return { img: done(img) };
}


// ================================================================ lg_lords_harness
const STL = [E.iron[1], E.iron[2], E.iron[3], HP.steel[1], HP.steel[2], HP.steel[3]];       // the harness: dull steel, its brightest step a glint
// a coursing hound in flying gallop, facing east (18 x 9), and the hare it runs down (9 x 6): masks for a carved relief
const HOUNDRUN = ['..............x...', '.............xxx..', 'xx...xxxxxxxxxxxxx', '.xxxxxxxxxxxxxx...', '....xxxxxxxxxx....', '...xxx..xxxxx.....', '..xx......xxx.....', '.xx.........xx....', 'xx...........xx...'];
const HARE = ['......x.x', '.....xxx.', '.xxxxxxxx', 'xxxxxxx..', '.xx..xx..', 'x......x.'];
function harness() {
  const w = 124, h = 84, F = 83, img = new Img(w, h), cx = 34, sh = new Shape(w, h);
  // ---- the stand: a low oak plinth, the cross-foot, the post, the cross-bar's turned ends, the knob where a head would be
  block(img, 14, 80, 42, 4, Wd, 3); hl(img, 14, 80, 42, Wd[5]); block(img, 20, 77, 30, 3, Wd, 3); block(img, cx - 4, 73, 8, 4, Wd, 3);
  postV(img, cx - 2, 16, 4, 58, Wd, 3);
  { const k = new Shape(w, h); k.ell(cx - 0.5, 15, 3.2, 3.4, 1); k.rect(cx - 2, 18, 3, 2, 2); render(img, k, { 1: ba(Wd, 3), 2: cy(Wd, 3) }); }
  for (const x of [11, 53]) { const k = new Shape(w, h); k.rect(x, 30, 5, 3, 1); k.ell(x + (x < cx ? 0 : 5), 31.5, 1.8, 2.2, 2); render(img, k, { 1: { R: Wd, b: 3, mode: 'cylH' }, 2: ba(Wd, 3) }); }
  // ---- the harness, drawn back to front: gorget, breastplate, fauld, tassets, legs to the knee; then the pauldrons and arms
  sh.rect(cx - 5, 24, 10, 6, 1);                                                                                   // gorget
  sh.poly([[26, 31], [30, 29], [cx, 32], [38, 29], [42, 31], [43, 37], [42, 43], [41, 48], [27, 48], [26, 43], [25, 37]], 2);  // breastplate
  render(img, sh, { 1: cy(STL, 2), 2: cy(STL, 2) });
  hl(img, cx - 5, 26, 10, STL[0]); hl(img, cx - 5, 27, 10, STL[3]);                                               // the gorget's two lames
  for (let y = 32; y < 47; y++) { img.px(cx, y, STL[4 - (y > 42 ? 1 : 0)]); img.px(cx - 1, y, STL[1]); }        // the median ridge
  for (let i = -7; i <= 7; i++) { const y = 46 - Math.round((7 - Math.abs(i)) * 0.6); if (i === 0) continue; img.px(cx + i, y, STL[i > 0 ? 4 : 3]); img.px(cx + i, y + 1, STL[0]); }   // the plackart's cusped top
  for (const [x, y] of [[27, 30], [28, 30], [29, 29], [39, 29], [40, 30], [41, 30]]) img.px(x, y, GD[2]);           // gilt edging round the neck
  rc(img, 24, 38, 2, 2, STL[2]); img.px(24, 38, STL[4]);                                                            // the lance rest
  const lame = (x, y, ww, b = 2) => { for (let j = 0; j < 3; j++) for (let i = 0; i < ww; i++) img.px(x + i, y + j, idx(STL, b + (j === 0 ? 1 : j === 2 ? -1 : 0) + (i === ww - 1 ? 1 : i === 0 ? -1 : 0) + (i > ww * 0.6 && j === 0 ? 1 : 0))); };
  lame(26, 47, 17); lame(25, 49, 19); lame(25, 51, 19); hl(img, 25, 53, 19, STL[0]);                              // the fauld: lower lame over upper
  for (const x of [25, 35]) { lame(x, 54, 9); lame(x, 56, 9); lame(x + 1, 58, 7); }                                // the tassets
  for (const x of [26, 36]) { postV(img, x, 61, 6, 3, STL, 2); }                                                   // the cuisses below them
  for (const x of [29, 39]) { const k = new Shape(w, h); k.ell(x, 66, 3.5, 3, 1); k.ell(x + (x < cx ? -3.5 : 3.5), 66, 1.8, 2.4, 2); render(img, k, { 1: ba(STL, 2), 2: ba(STL, 1) }); hl(img, x - 2, 68, 5, STL[0]); }   // the poleyns and their fans
  // the sword belt over the fauld, a gilt buckle
  hl(img, 25, 50, 19, Lt[1]); hl(img, 25, 51, 19, Lt[2]); rc(img, cx - 2, 50, 4, 2, GD[2]); img.px(cx - 1, 50, GD[3]);
  const arm = (x, dir) => { // pauldron (a dome and three lames, lower over upper), couter with its fan, vambrace, gauntlet
    const k = new Shape(w, h); k.ell(x, 33, 6.5, 5.5, 1); render(img, k, { 1: ba(STL, 2) });
    for (const [y, ww] of [[37, 12], [40, 11], [43, 9]]) lame(Math.round(x - ww / 2) + (dir < 0 ? 0 : 1), y, ww);
    for (let y = 30; y < 39; y += 3) img.px(x + (dir < 0 ? -3 : 3), y, STL[1]);                                    // fluting on the dome
    const ax = x + (dir < 0 ? -3 : 0); postV(img, ax, 46, 4, 4, STL, 2);
    const e = new Shape(w, h); e.ell(ax + 2, 51, 2.8, 2.6, 1); e.ell(ax + (dir < 0 ? -1 : 5), 51, 1.8, 2.2, 2); render(img, e, { 1: ba(STL, 2), 2: ba(STL, 1) });
    postV(img, ax, 54, 4, 7, STL, 2); hl(img, ax, 57, 4, STL[1]);
    const g = new Shape(w, h); g.poly([[ax - 1, 61], [ax + 5, 61], [ax + 4, 64], [ax, 64]], 1); g.rect(ax, 64, 4, 4, 2); g.rect(ax + (dir < 0 ? 3 : 0), 65, 2, 3, 3); render(img, g, { 1: { R: STL, b: 2, mode: 'box' }, 2: cy(STL, 2), 3: cy(STL, 2) });
    for (const y of [65, 67]) hl(img, ax, y, 4, STL[0]); };
  arm(22, -1); arm(46, 1);
  // ---- the chest: bracket feet, a body of oak with iron corner straps and a hasp, its front a sunk panel carved with a hound coursing a hare
  const X0 = 68, X1 = 117, top = 61;
  for (const x of [X0, X1 - 5]) block(img, x, F - 3, 6, 4, Wd, 2);
  block(img, X0, top, X1 - X0, F - 3 - top, Wd, 3, { hi: 1 }); rc(img, X0 + 4, top + 4, X1 - X0 - 8, 13, Wd[1]); hl(img, X0 + 4, top + 16, X1 - X0 - 8, Wd[3]); vl(img, X0 + 4, top + 4, 13, Wd[2]);
  relief(img, gridHit(HOUNDRUN, X0 + 8, top + 7), X0 + 8, top + 7, X0 + 26, top + 16, Wd, 3);
  relief(img, gridHit(HARE, X0 + 34, top + 10), X0 + 34, top + 10, X0 + 43, top + 16, Wd, 3);
  img.px(X0 + 23, top + 8, Wd[1]); img.px(X0 + 41, top + 11, Wd[1]);                                              // their eyes
  for (const x of [X0, X1 - 4]) { strap(img, x, top, 4, F - 3 - top, 2, 5); }
  rc(img, X0 + 22, top + 1, 5, 6, I[2]); hl(img, X0 + 22, top + 1, 5, I[4]); vl(img, X0 + 26, top + 2, 5, I[3]); img.px(X0 + 24, top + 4, DP[0]);   // the hasp
  // the sword in its scabbard, leant on the chest's west end, its belt wound round it; the hilt stands over the lid
  rod(img, 61, F - 1, 65, 50, Lt, 1, 3); for (const [x, y] of [[61, F - 1], [61, F - 2], [62, F - 3]]) img.px(x, y, GD[2]);
  for (const y of [62, 67]) { const x = Math.round(61 + (F - 1 - y) * 4 / (F - 51)); hl(img, x - 1, y, 5, Lt[3]); hl(img, x - 1, y + 1, 5, Lt[2]); img.px(x + 1, y, GD[2]); }
  hl(img, 62, 49, 8, STL[3]); hl(img, 62, 50, 8, STL[1]); img.px(62, 49, STL[2]); rod(img, 65, 48, 66, 42, Lt, 2, 2); { const k = new Shape(w, h); k.ell(66, 40.5, 2, 2, 1); render(img, k, { 1: ba(GD, 1) }); }
  // the lid: a moulded board overhanging the body
  block(img, X0 - 2, top - 4, X1 - X0 + 4, 4, Wd, 4); hl(img, X0 - 2, top - 4, X1 - X0 + 4, Wd[5]); hl(img, X0 - 1, top - 1, X1 - X0 + 2, Wd[1]);
  // ---- the great helm on the lid, facing the stand: skull, a pointed visor with its sight, the bevor, a flange; the bell crest on a torse
  const hb = top - 5, hx = 86, hk = new Shape(w, h);
  hk.poly([[hx + 2, hb - 13], [hx + 8, hb - 14], [hx + 12, hb - 11], [hx + 13, hb - 5], [hx + 12, hb - 1], [hx + 1, hb - 1], [hx - 3, hb - 5], [hx - 4, hb - 7], [hx, hb - 11]], 1);
  hk.rect(hx - 1, hb, 14, 2, 2); render(img, hk, { 1: { R: STL, b: 2, mode: 'cyl' }, 2: { R: STL, b: 2, mode: 'box' } });
  hl(img, hx - 3, hb - 7, 10, DP[0]); hl(img, hx - 2, hb - 6, 8, STL[1]);                                         // the sight and the visor's lower edge
  for (let y = hb - 5; y < hb - 1; y += 2) img.px(hx - 1 + ((y >> 1) % 2), y, STL[1]);                             // breaths
  for (const [x, y] of [[hx + 10, hb - 9], [hx + 4, hb - 3]]) { img.px(x, y, STL[4]); img.px(x + 1, y + 1, STL[1]); }   // the visor pivot and a rivet
  for (let i = 0; i < 12; i++) for (let j = 0; j < 2; j++) img.px(hx + i, hb - 16 + j, Math.floor((i + j) / 3) % 2 ? idx(GD, 2 + (j === 0 ? 1 : 0)) : idx(CP, 2 + (j === 0 ? 1 : 0)));
  bellBig(img, hx + 6, hb - 23, 7, GD, 1);
  return { img: done(img) };
}


// ================================================================ lg_minstrels_dais
function minstrels() {
  const w = 152, h = 98, F = 97, img = new Img(w, h), D = 89;           // D: the row the instruments stand on (the dais top is D + 1)
  // ---- the organ's wedge bellows behind the case (east): a hinged board over leather gussets, a stone on it, the blower's lever
  { const x0 = 70, x1 = 90, yb = D - 23; block(img, x0, yb, x1 - x0, 3, Wd, 2);
    for (let x = x0; x < x1; x++) { const ytop = Math.round(yb - 2 - (x - x0) * 5 / (x1 - x0)); for (let y = ytop + 2; y < yb; y++) { const k = (y - ytop) % 3; img.px(x, y, idx(Lt, 2 + (k === 0 ? 1 : k === 2 ? -1 : 0) + (x === x1 - 1 ? 1 : 0))); } img.px(x, ytop, Wd[4]); img.px(x, ytop + 1, Wd[2]); }
    { const k = new Shape(w, h); k.ell(84, yb - 8.5, 3.5, 2.5, 1); render(img, k, { 1: ba(E.stone, 3) }); }
    rod(img, 88, yb - 7, 89, yb - 19, Wd, 3, 2); hl(img, 86, yb - 20, 6, Wd[4]); hl(img, 86, yb - 19, 6, Wd[2]); }
  // ---- the organ's stand: two legs, a front rail, a low stretcher
  for (const x of [24, 66]) postV(img, x, D - 25, 4, 26, Wd, 3);
  block(img, 22, D - 25, 50, 3, Wd, 3); block(img, 26, D - 7, 40, 3, Wd, 2);
  // ---- the case: lower box with the keyboard shelf, the pipe flat, pipe-shades of carved tracery, the cornice, side towers, the bell
  const toe = 50, PX = [27, 31, 35, 39, 43, 47, 51, 55, 59, 63, 67], PH = [15, 18, 21, 24, 27, 30, 27, 24, 21, 18, 15];
  block(img, 22, toe, 50, D - 25 - toe, Wd, 3, { hi: 1 }); rc(img, 25, toe + 3, 44, 4, Wd[1]); hl(img, 25, toe + 6, 44, Wd[3]);
  rc(img, 22, 16, 50, toe - 16, DP[1]);                                                                            // the dark of the case behind the pipes
  PX.forEach((x, k) => { const top = toe - PH[k]; postV(img, x, top, 3, PH[k] - 2, PEW, 2); img.px(x, top, PEW[4]); img.px(x + 1, top, PEW[3]);
    img.px(x + 1, toe - 7, DP[0]); img.px(x + 1, toe - 6, DP[0]); img.px(x + 1, toe - 8, PEW[4]); img.px(x, toe - 6, PEW[1]);               // the mouth and its lip
    img.px(x, toe - 2, PEW[1]); img.px(x + 1, toe - 2, PEW[3]); img.px(x + 1, toe - 1, PEW[2]); });                                          // the foot, coned into the toe board
  hl(img, 22, toe, 50, Wd[4]);
  // pipe-shades: carved oak from the cornice down to just over each pipe, cut with pointed arches
  for (let x = 22; x < 72; x++) { let k = PX.findIndex((px) => x >= px - 1 && x < px + 3); if (k < 0) k = PX.findIndex((px) => x < px) ; const ptop = toe - PH[Math.max(0, Math.min(10, k))] - 2;
    for (let y = 20; y < ptop; y++) { const u = (x - 22) % 6, a = 20 + 4 + Math.abs(u - 2.5) * 1.4, hole = y > a && y < ptop - 1 && u > 0 && u < 5; img.px(x, y, hole ? DP[0] : idx(Wd, 3 + (u === 5 ? 1 : 0) + (y === ptop - 1 ? -1 : 0))); } }
  block(img, 20, 15, 54, 5, Wd, 4); hl(img, 20, 15, 54, Wd[5]); for (let x = 22; x < 72; x += 4) img.px(x, 18, Wd[2]); hl(img, 20, 19, 54, Wd[1]);
  for (const x of [19, 70]) { postV(img, x, 12, 5, D - 25 - 12, Wd, 3); const k = new Shape(w, h); k.poly([[x, 12], [x + 2.5, 5], [x + 5, 12]], 1); render(img, k, { 1: cy(Wd, 3) }); img.px(x + 2, 4, GD[2]); }
  block(img, 43, 11, 8, 4, Wd, 3); bellG(img, 47, 1, GD, 1);
  // the keyboard: a shelf proud of the case, ivory naturals with dark joints, the sharps standing over them
  block(img, 23, toe + 9, 48, 4, Wd, 3); for (let x = 26; x < 69; x++) { const n = (x - 26) % 3; img.px(x, toe + 10, n === 2 ? Wd[0] : Z.bone[2]); img.px(x, toe + 11, n === 2 ? Wd[0] : Z.bone[1]); }
  for (let x = 26; x < 68; x += 3) { if (((x - 26) / 3) % 7 === 2 || ((x - 26) / 3) % 7 === 6) continue; img.px(x + 2, toe + 9, DP[0]); img.px(x + 3, toe + 9, DP[1]); }
  // ---- the organist's stool before the keyboard
  { const sx = 34; block(img, sx, D - 16, 22, 4, Wd, 4); hl(img, sx, D - 16, 22, Wd[5]); for (const x of [sx + 2, sx + 17]) { postV(img, x, D - 12, 3, 13, Wd, 3); } block(img, sx + 4, D - 5, 14, 2, Wd, 2);
    for (let i = 1; i < 21; i++) img.px(sx + i, D - 17, idx(CP, 2 + (i > 15 ? 1 : 0))); hl(img, sx + 1, D - 18, 20, CP[3]); }
  // ---- the harp: a forepillar to the west with a hound's head at its crown, the neck in its harmonic curve, the slanting soundbox, strings
  { const fx = 108; // forepillar foot
    rod(img, fx, D, fx - 2, D - 38, Wd, 3, 3);
    houndHead(img, fx - 12, D - 46, -1, Wd, 3);
    const neck = (t) => [fx - 1 + t * 17, D - 40 + Math.sin(t * Math.PI) * 4 + t * 7 - Math.sin(t * Math.PI * 2) * 2];
    for (let i = 0; i <= 40; i++) { const [x, y] = neck(i / 40); img.px(Math.round(x), Math.round(y), Wd[4]); img.px(Math.round(x), Math.round(y) + 1, Wd[3]); img.px(Math.round(x), Math.round(y) + 2, Wd[2]); }
    const sb = (t) => [fx + 1 + t * 15, D - 1 - t * 31];                                                         // the soundbox, from its foot up to the neck
    for (let i = 0; i <= 60; i++) { const t = i / 60, [x, y] = sb(t), hw = 3 - t * 1.6; for (let s = -hw; s <= hw; s += 0.5) img.px(Math.round(x + s * 0.9), Math.round(y + s * 0.45), idx(Wd, 3 + (s > hw * 0.3 ? 1 : s < -hw * 0.4 ? -1 : 0))); }
    for (const t of [0.3, 0.58]) { const [x, y] = sb(t); img.px(Math.round(x), Math.round(y), Wd[0]); img.px(Math.round(x) + 1, Math.round(y), Wd[1]); }
    for (let k = 0; k < 7; k++) { const x = fx + 1 + k * 2, yt = Math.round(neck((x - fx + 1) / 17)[1]) + 3; let yb = D; for (let y = yt; y < D; y++) { const t = (D - 1 - y) / 31; if (Math.abs(sb(Math.max(0, Math.min(1, t)))[0] - x) < 2) { yb = y - 2; break; } }
      for (let y = yt; y < yb; y++) img.px(x, y, (y + k) % 9 < 7 ? Z.bone[1] : Z.bone[2]); }
    block(img, fx - 3, D - 1, 21, 2, Wd, 2); }
  // ---- the music desk: a turned post on a cross-foot, a sloped desk with an open part-book (two staves a page, square notes)
  { const mx = 137; postV(img, mx - 1, D - 36, 3, 36, Wd, 3); block(img, mx - 8, D - 2, 17, 3, Wd, 2); for (const y of [D - 30, D - 14]) hl(img, mx - 2, y, 5, Wd[4]);
    const desk = new Shape(w, h); desk.poly([[mx - 13, D - 54], [mx + 13, D - 54], [mx + 14, D - 36], [mx - 14, D - 36]], 1); render(img, desk, { 1: { R: Wd, b: 3, mode: 'box' } });
    for (const s0 of [-1, 1]) { const px0 = s0 < 0 ? mx - 12 : mx + 1, pw = 11; rc(img, px0, D - 52, pw, 13, Z.bone[s0 < 0 ? 1 : 2]); hl(img, px0, D - 52, pw, Z.bone[3]);
      for (const sy of [D - 49, D - 43]) for (let l = 0; l < 3; l++) hl(img, px0 + 1, sy + l * 2 - 1, pw - 2, Z.bone[0]);
      for (let k = 0; k < 4; k++) { const nx = px0 + 2 + k * 2 + (k > 1 ? 1 : 0), ny = D - 50 + ((k * 3) % 4); img.px(nx, ny, DP[1]); img.px(nx, D - 44 + ((k * 5) % 4) - 1, CP[1]); } }
    vl(img, mx, D - 52, 13, Wd[1]); hl(img, mx - 13, D - 38, 27, Wd[2]); }
  // ---- the dais: oak boards on a moulded plinth, its face carved with quatrefoils between muntins
  block(img, 0, D + 1, w, 8, Wd, 3, { hi: 2 }); hl(img, 0, D + 1, w, Wd[5]); hl(img, 0, D + 2, w, Wd[4]); hl(img, 0, F, w, Wd[1]);
  for (let x = 6; x < w - 4; x += 17) { vl(img, x, D + 3, 5, Wd[2]); vl(img, x + 1, D + 3, 5, Wd[4]); sunk(img, (X, Y) => { const u = X + 0.5 - (x + 9), v = Y + 0.5 - (D + 5.5); return Math.min(Math.hypot(u - 1.5, v), Math.hypot(u + 1.5, v), Math.hypot(u, v - 1.4), Math.hypot(u, v + 1.4)) < 1.6; }, x + 5, D + 3, x + 13, D + 8, Wd, 1); }
  return { img: done(img) };
}


// ================================================================ lg_tapestry_loom
// the woven beasts (masks): a talbot bounding east, and the stag it hunts (its head is not woven yet: the cartoon's ink shows it)
const TALBOT = ['...................x', '..................xx', 'x.......xxxxxxx.xxxx', '.x....xxxxxxxxxxxxx.', '..xxxxxxxxxxxxxxxx..', '...xxxxxxxxxxxxx....', '...xx.......xxx.....', '..xx.........xx.....', '.xx...........xx....', 'xx.............x....'];
const STAG = ['......................xx....', '.....................xxxx...', '.....................xxxxxx.', '....................xxxxxxxx', '...................xxxx.....', '..................xxxx......', '.x...............xxxx.......',
  'xxx.xxxxxxxxxxxxxxxxx.......', '.xxxxxxxxxxxxxxxxxxxx.......', '..xxxxxxxxxxxxxxxxxxx.......', '..xxxxxxxxxxxxxxxxxx........', '...xxxxx.......xxxxx........', '...xx..x.......xx..xx.......', '..xx....x.....xx....xx......',
  '.xx......x...xx......xx.....', 'xx........x..x........x.....'];
function loom() {
  const w = 128, h = 104, F = 103, img = new Img(w, h), X0 = 14, X1 = 86, WT = 18, CB = 84;   // the warp spans [X0, X1), from the warp beam (WT) to the cloth beam (CB)
  const fell = (x) => (x >= 70 && x < 82 ? 52 : x >= 66 && x < 70 ? 55 : 58 + Math.round(Math.sin(x / 7) * 1.5) + (x > 24 && x < 34 ? -2 : 0));   // the woven edge: uneven, as tapestry is woven in patches
  // ---- the bare warp: pale threads on the dark of the room behind (two threads, a gap), the cartoon's ink on them above the fell
  for (let x = X0; x < X1; x++) for (let y = WT; y < CB; y++) { const k = (x - X0) % 3; if (k === 2) continue; img.px(x, y, k === 0 ? Z.bone[1] : Z.bone[0]); }
  const ink = (pts) => { for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])); for (let s2 = 0; s2 <= n; s2++) { const x = Math.round(a[0] + (b[0] - a[0]) * s2 / n), y = Math.round(a[1] + (b[1] - a[1]) * s2 / n); img.px(x, y, DP[0]); } } };
  ink([[74, 52], [72, 47], [69, 43], [66, 41]]); ink([[72, 47], [74, 43], [73, 40]]); ink([[70, 44], [67, 45]]); ink([[69, 43], [68, 39]]);   // the antlers: drawn, not yet woven
  ink([[76, 52], [78, 47], [81, 44], [84, 42]]); ink([[78, 47], [77, 43]]); ink([[80, 45], [81, 41], [80, 38]]);
  // ---- the woven hunt: a border of oxblood with a gilt line at the sides and foot, the flowered ground, the talbot and the stag
  for (let x = X0; x < X1; x++) for (let y = fell(x); y < CB; y++) { let c;
    if (x < X0 + 3 || x >= X1 - 3 || y >= CB - 4) c = (x === X0 + 2 || x === X1 - 3 || y === CB - 4) ? G[1] : idx(CP, 1 + ((x + y) % 4 === 0 ? 1 : 0) * 0);
    else if (y >= CB - 8) c = idx(E.grass, 2 + (y === CB - 8 ? 1 : 0));
    else c = idx(E.grass, 1);
    img.px(x, y, c); }
  hl(img, X0, CB - 1, X1 - X0, CP[0]); bellG(img, 50, CB - 9 + 5, GD, 1);
  for (const [x, y] of [[22, 66], [38, 62], [47, 70], [58, 64], [30, 73], [66, 72], [80, 66], [19, 60], [55, 74]]) if (y >= fell(x) + 1) { img.px(x, y, CP[3]); img.px(x + 1, y, CP[2]); img.px(x, y + 1, E.grass[3]); img.px(x + 1, y - 1, G[2]); }   // millefleurs
  { const tx = 22, ty = 66, hit = gridHit(TALBOT, tx, ty); relief(img, hit, tx, ty, tx + 20, ty + 10, Z.bone, 2); for (const [x, y] of [[29, 68], [30, 68], [33, 69], [34, 69], [35, 69]]) img.px(x, y, Wd[2]); img.px(39, 68, DP[0]); }
  { const sx = 52, sy = 52, hit = gridHit(STAG, sx, sy); relief(img, hit, sx, sy, sx + 28, sy + 16, Wd, 3); for (const [x, y] of [[sx + 5, sy + 8], [sx + 6, sy + 8], [sx + 12, sy + 9], [sx + 13, sy + 9]]) img.px(x, y, Wd[4]); img.px(sx + 24, sy + 2, DP[0]); img.px(sx + 2, sy + 9, Z.bone[2]); }
  // the fell: the woven edge beaten down, a dark row of weft just over it
  for (let x = X0; x < X1; x++) { img.px(x, fell(x), idx(Z.bone, 1)); img.px(x, fell(x) - 1, (x - X0) % 3 === 2 ? 0 : Z.bone[2]); }
  // ---- the heddle bar and its leashes; bobbins of coloured yarn hanging at the fell
  for (const x of [X0 - 2, X1 + 1]) block(img, x, 33, 2, 4, Wd, 3);
  rod(img, X0 - 2, 34, X1 + 2, 34, I, 3, 2); for (let x = X0 + 1; x < X1; x += 4) { img.px(x, 36, Z.bone[0]); img.px(x, 37, Z.bone[0]); img.px(x + 1, 38, Z.bone[1]); }
  for (const [x, R, len] of [[18, CP, 7], [36, Z.bone, 5], [45, G, 6], [49, E.grass, 8]]) { const y0 = fell(x) + 1; vl(img, x, y0, len - 4, Z.bone[0]); const by = y0 + len - 4; turned(img, x + 0.5, [[by, 1], [by + 1, 1.5], [by + 3, 1.5], [by + 5, 0.5]], R, 2); }
  // ---- the frame: two cheeks on sole-blocks, the warp beam with its ratchet and pawl, the cloth beam with the work rolled on it and its lever
  for (const x of [6, 88]) { postV(img, x, 4, 6, F - 9, Wd, 3); block(img, x - 4, F - 5, 14, 6, Wd, 2); hl(img, x - 4, F - 5, 14, Wd[4]); }
  beamH(img, 2, 10, 96, 7, Wd, 2); for (const x of [3, 96]) { img.px(x, 13, Wd[0]); img.px(x, 12, Wd[0]); }
  { const cxr = 99.5, cyr = 13.5; for (let y = 8; y <= 19; y++) for (let x = 94; x <= 105; x++) { const dx = x + 0.5 - cxr, dy = y + 0.5 - cyr, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), k = Math.floor((a + Math.PI) / (Math.PI / 4));
      if (d > 5.6 || d > 4.6 && k % 2) continue; const l = (dx - dy) / (d * 1.41 + 0.01); img.px(x, y, d > 4.6 ? I[l > 0 ? 4 : 2] : d > 3.6 ? I[1] : idx(I, 3 + (l > 0.4 ? 1 : l < -0.4 ? -1 : 0))); }   // a toothed iron wheel on the beam's end
    rc(img, 98, 12, 3, 3, Wd[2]); hl(img, 98, 12, 3, Wd[4]); img.px(100, 13, Wd[3]);                                // the beam's squared end through it
    rod(img, 91, 3, 96, 8, I, 3, 2); nail(img, 91, 3); }                                                           // the ratchet on the beam's end; its pawl hung from the cheek
  for (let x = 2; x < 98; x++) for (let j = 0; j < 9; j++) { const y = CB + j, onRoll = x >= X0 - 1 && x < X1 + 1 && j > 0 && j < 8; const v = (j + 0.5) / 9, t = v < 0.2 ? 1 : v < 0.45 ? 2 : v < 0.7 ? 1 : 0; img.px(x, y, onRoll ? (j === 3 || j === 6 ? G[1] : idx(CP, t)) : idx(Wd, 2 + t)); }
  rod(img, 97, CB + 4, 112, CB - 6, Wd, 3, 2); cord_(img, 112, CB - 6, 113, F - 6);
  // ---- the yarn basket: withy, two hoops, balls of wool heaped in it, one thread run off toward the loom
  { const bx0 = 104, by = F - 13; woven(img, bx0, by, 20, 13, Lt, 2, { cw: 4, rh: 2 }); hoop(img, by, bx0, bx0 + 20, Wd, 3, 2); hoop(img, by + 11, bx0, bx0 + 20, Wd, 3, 2);
    for (const [x, y, R] of [[108, by - 2, CP], [114, by - 3, GD], [119, by - 2, E.grass], [111, by - 6, Z.bone], [117, by - 7, CP]]) { const k = new Shape(w, h); k.ell(x, y, 3.2, 3, 1); render(img, k, { 1: ba(R, 2) }); }
    for (let x = 98; x < 106; x++) img.px(x, by - 1 + Math.round(Math.sin((x - 98) / 2.5)), CP[2]); }
  return { img: done(img) };
}
const cord_ = (img, x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) img.px(Math.round(x0 + (x1 - x0) * (y - y0) / Math.max(1, y1 - y0)), y, Lt[(y >> 1) % 2 ? 2 : 3]); };

export const ITEMS = [
  { k: 'lg_buffet_of_state', title: 'Buffet of state with the household\'s plate', at: 'floor', paint: buffet },
  { k: 'lg_armorial_overmantel', title: 'Carved overmantel with the achievement of arms', at: 'wall', paint: overmantel },
  { k: 'lg_minstrels_dais', title: 'Minstrels\' dais with a positive organ and a harp', at: 'floor', paint: minstrels },
  { k: 'lg_tapestry_loom', title: 'Upright tapestry loom with a half-woven hunt', at: 'floor', paint: loom },
  { k: 'lg_lords_harness', title: 'The lord\'s harness on its stand, his helm on a hound-carved chest', at: 'floor', paint: harness },
];

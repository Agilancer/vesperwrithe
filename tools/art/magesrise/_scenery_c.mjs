// Mages' Rise floor scenery C: the furniture and work of the ward-cutters (roster in _scenery_a.mjs).
//  sf_tracer_desk sf_college_bench sf_scroll_urn sf_grimoire_weight sf_glyph_crate sf_glyph_banker sf_herb_trough sf_ward_jar
import { mk, item, shifted, Shape, render, box, cyl, flat, block, stoneSh, streaks, footGrime, glyph, etch, nail, prism, rock, limb, strap, post, timber, turned,
  chain, padlock, hangCloth, idx, cylTone, up, dn, H, cl, lerp, PL, ST, DP, IR, BZ, GV, GL, IC, WD, BK, EA, GR, LF, MS, VB, OC, ROY, CRV, CRB, OAK, SLT, RB, RG, RK, VG,
  SH, FB, GB, HS, BN, CD } from './_scenery_kit.mjs';
import { Z } from './_scenery_kit.mjs';
const FL = Z.flesh;                                                                              // sage grey-green

// ---------------------------------------------------------------- 17 glyph-tracer's desk and stool (front elevation)
const tracerDesk = () => mk(56, 52, (im) => { const img = shifted(im, 6);
  // the desk: two square legs with a stretcher, an apron with a shallow drawer, the slant board rising from its front lip (34) to its back (40)
  for (const x of [5, 32]) timber(img, x, 16, 4, 30, OAK, 3, { vert: true, seed: x });
  timber(img, 7, 36, 27, 3, OAK, 2, { seed: 9 });
  timber(img, 4, 12, 33, 5, OAK, 3, { seed: 4, hi: 1 });
  for (let x = 14; x < 27; x++) { img.px(x, 13, OAK[1]); img.px(x, 16, OAK[1]); } for (let y = 13; y < 17; y++) { img.px(14, y, OAK[1]); img.px(26, y, OAK[4]); }
  img.px(20, 14, BZ[4]); img.px(21, 14, BZ[3]);
  // the slant board seen square: its rise is a 6 px band; the glyph rubbing pinned on it in brass, its lower edge curled over the lip
  for (let y = 6; y < 12; y++) for (let x = 3 + (11 - y) * 0; x < 38; x++) img.px(x, y, idx(OAK, 3 + (y === 6 ? 1 : 0) + (x === 37 ? 1 : 0) - (x === 3 ? 1 : 0)));
  for (let x = 3; x < 38; x++) img.px(x, 11, OAK[5]);                                                  // the lip, in the moon
  // the glyph rubbing: charcoal rubbed over a sheet laid on a cut stone, so the glyphs stand PALE in the black; pinned on the board, hung over the apron
  for (let y = 7; y < 25; y++) for (let x = 13; x < 29; x++) { const hem = y === 24 && (x + 1) % 4 === 0; if (hem) continue; let c = y < 12 ? BK[2] : BK[1]; if (x === 28) c = BK[3]; if (y === 12) c = BK[0]; if (x === 13 && y > 12) c = BK[0]; img.px(x, y, c); }
  for (const [g, gx] of [[0, 15], [4, 22]]) glyph(img, gx, 15, g, 0, { lip: false });
  for (let y = 15; y < 22; y++) for (let x = 15; x < 27; x++) { const c = img.get(x, y); if (c !== BK[1] && c !== BK[3] && c !== BK[0] && c !== BK[2]) img.px(x, y, GB[2]); }
  for (const x of [14, 27]) { img.px(x, 8, BZ[4]); img.px(x, 9, BZ[2]); }
  // a brass straight-edge across the sheet, an ink-horn in its ring at the board's top corner, its quill
  for (let x = 5; x < 12; x++) img.px(x, 9, x > 9 ? BZ[4] : BZ[3]);
  const ih = new Shape(56, 46); ih.poly([[31, 6], [35, 6], [34.5, 2], [32, 1.5]], 1); render(img, ih, { 1: { R: BN, b: 1, mode: 'cyl', hi: 1 } });
  limb(img, 33, 3, 38, -4, 1, 1, GB, 3);
  // the stool: a round seat on three splayed legs (two seen and the third between), seat at 20
  timber(img, 41, 25, 13, 3, OAK, 3, { seed: 8 });
  limb(img, 43, 28, 41, 45, 2, 2, OAK, 3); limb(img, 52, 28, 54, 45, 2, 2, OAK, 3); limb(img, 47.5, 28, 47.5, 44, 2, 2, OAK, 1);
  timber(img, 42, 37, 12, 2, OAK, 2, { seed: 2 });
});

// ---------------------------------------------------------------- 18 college bench
const collegeBench = () => mk(62, 24, (img) => {
  // two stone ends pierced with a lozenge in a lozenge (the Rise's slate cut), the oak seat bedded on them at 18
  for (const x0 of [6, 45]) { const sh = new Shape(62, 24); sh.poly([[x0, 24], [x0, 9], [x0 + 11, 9], [x0 + 11, 24]], 1);
    for (let y = 11; y < 23; y++) for (let x = x0; x < x0 + 11; x++) { const d = Math.abs(x + 0.5 - (x0 + 5.5)) / 3.6 + Math.abs(y + 0.5 - 16.5) / 4.6; if ((d < 1 && d > 0.62) || d < 0.28) sh.set(x, y, 0); }
    stoneSh(img, sh, 1, PL, 3, { tone: (x, y) => (y > 21 ? -1 : 0) });
    for (let y = 11; y < 22; y++) for (let x = x0 + 1; x < x0 + 11; x++) if (!img.a(x, y) && img.a(x, y + 1)) img.px(x, y + 1, PL[4]);    // the lit sills of the piercings
  }
  timber(img, 2, 6, 58, 4, OAK, 3, { seed: 5 });
  for (let x = 3; x < 59; x += 9) { img.px(x, 6, OAK[5]); img.px(x + 1, 6, OAK[5]); }
  for (let x = 2; x < 60; x++) img.px(x, 10, OAK[1]);                                                    // its shadow on the ends
  // the royal-blue mantle folded over the west end: two folds lying on the seat, the rest hanging down its front edge
  for (let y = 3; y < 6; y++) for (let x = 7; x < 21; x++) { const ph = (x - 7) % 5; img.px(x, y, idx(ROY, 3 + (y === 3 ? 1 : 0) + (ph === 4 ? -1 : ph > 1 ? 1 : 0))); }
  hangCloth(img, 7, 20, 6, 11, ROY, 3, { fold: 4, seed: 3, slant: 4 });
  for (let x = 7; x < 21; x++) { let y = 6; while (img.a(x, y + 1) && y < 20) y++; img.px(x, y, GL[3]); }  // the hem's lighter braid
});

// ---------------------------------------------------------------- 19 urn of rolled ward-charts
const scrollUrn = () => mk(28, 44, (im) => { const img = shifted(im, 2);
  // the charts first (the urn's mouth covers their feet): rolled, tied, at their own angles
  const rolls = [[9, 16, 5, 1, 4, OC], [12, 16, 10, -4, 3, ROY], [15, 16, 14, 0, 4, null], [18, 16, 22, 3, 3, OC], [21, 16, 20, 6, 4, ROY], [14, 16, 6, -7, 3, null]];
  for (const [x, y, x1, y1, w, tie] of rolls) { limb(img, x, y, x1, y1, w, w, GB, 1); const tx = lerp(x, x1, 0.55), ty = lerp(y, y1, 0.55); if (tie) for (let k = -1; k <= 0; k++) for (let j = -1; j <= 1; j++) img.px(Math.round(tx + j * 0.6), Math.round(ty + k), tie[2 + (j > 0 ? 1 : 0)]);
    const L = Math.hypot(x1 - x, y1 - y), ex = x1 + (x1 - x) / L * 0.5, ey = y1 + (y1 - y) / L * 0.5; img.px(Math.round(ex), Math.round(ey), GB[2]); }
  // the urn: a turned stoneware body, slate-blue glaze over a ribbed belly, the foot left raw buff clay
  turned(img, 14, [[15, 9], [16, 10], [17, 8.5], [19, 7], [21, 8], [24, 10], [29, 10.5], [33, 9.5], [36, 7], [37, 5.5], [38, 6.5], [41, 6.5]], SLT, 3);
  for (let y = 15; y < 42; y++) for (let x = 0; x < 28; x++) { const c = img.get(x, y); if (!img.a(x, y)) continue; const i = SLT.indexOf(c); if (i < 0) continue;
    if (y >= 36) img.px(x, y, idx(GB, Math.min(2, i - 2))); else if ((y === 25 || y === 28 || y === 31) ) img.px(x, y, idx(SLT, i - 1)); }
  for (let x = 4; x < 25; x++) if (img.a(x, 15)) img.px(x, 15, x > 16 ? SLT[5] : SLT[4]);                   // the lip
  for (let x = 6; x < 23; x++) if (img.a(x, 16)) img.px(x, 16, DP[0]);                                    // the dark of the mouth
  glyph(img, 11, 19, 4, 0, { rows: [0, 1, 2, 3, 4], cols: [0, 1, 2, 3, 4] });
});

// ---------------------------------------------------------------- 20 grimoires under a ward-weight
const grimoireWeight = () => mk(28, 32, (im) => { const img = shifted(im, 2);
  // three grimoires lying flat (about half a metre long), their fore-edges to us: thick page-blocks between boards that stand proud of
  // them, each binding different; the old leaves gone dun, their lines dark, only the top leaf catching the moon
  const books = [[3, 22, 22, 7, HS, 2], [5, 16, 19, 6, VG, 1], [4, 10, 21, 6, BK, 3]];
  for (const [x, y, w, h, R, b] of books) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c;
      if (j === 0 || j === h - 1) c = idx(R, b + (j === 0 ? 1 : -1) + (i === w - 1 ? 1 : 0));                         // the boards
      else if (i === 0 || i === w - 1) c = idx(R, b + (i === w - 1 ? 0 : -1));                                         // the covers' turn-ins at the ends
      else { const lit = j === 1; c = lit ? GB[i > w - 5 ? 2 : 1] : (j + (i >> 3)) % 2 ? RB[1] : GB[1]; if (!lit && i > w - 4) c = GB[1]; }   // the page-block, its leaves in lines
      img.px(x + i, y + j, c); }
    for (const i of [0, w - 2]) { img.px(x + i, y, BZ[2]); img.px(x + i + 1, y, BZ[3]); img.px(x + i, y + h - 1, BZ[1]); img.px(x + i + 1, y + h - 1, BZ[2]); } }
  for (const [x, y] of [[10, 13], [11, 13], [15, 19], [16, 19], [21, 25], [22, 25]]) img.px(x, y, BK[1]);                // a ribbon's end, a torn leaf
  // the strap round the stack, its buckle
  for (let y = 10; y < 29; y++) { img.px(19, y, RG[2]); img.px(20, y, RG[3]); } for (const [dx, dy] of [[-1, 0], [2, 0], [-1, 1], [2, 1], [-1, 2], [0, 2], [1, 2], [2, 2]]) img.px(19 + dx, 18 + dy, IR[dx > 0 ? 4 : 2]);
  // the ward-weight: a tapered block of glyph-stone (a scale-weight's shape) with an iron lifting ring on its top
  const wt = new Shape(28, 30); wt.poly([[7, 10], [9, 3], [19, 3], [21, 10]], 1); stoneSh(img, wt, 1, PL, 3, { east: 0.74 });
  glyph(img, 12, 3, 1, 1, { rows: [1, 2, 3, 4, 5, 6] });
  for (const [dx, dy, t] of [[0, 0, 3], [1, 0, 4], [2, 0, 4], [-1, 1, 2], [3, 1, 4], [-1, 2, 2], [3, 2, 3]]) img.px(13 + dx, 0 + dy, IR[t]);
});

// ---------------------------------------------------------------- 21 crate of ward-blanks
const glyphCrate = () => mk(46, 36, (img) => {
  // what is packed in it: slate and stone blanks stood on edge in straw, their tops standing up out of the crate
  for (let y = 14; y < 34; y++) for (let x = 5; x < 33; x++) img.px(x, y, (x + (y >> 1)) % 5 === 0 ? RB[2] : RB[1]);
  for (const [x, w, top, R, b] of [[6, 5, 5, SLT, 3], [11, 6, 2, PL, 3], [17, 4, 7, SLT, 2], [21, 6, 3, PL, 4], [27, 5, 6, SLT, 3]]) { block(img, x, top, w, 22 - top, R, b, { hi: 2, bevel: false }); img.px(x + 1, top + 2, dn(img.get(x + 1, top + 2), 1)); }
  glyph(img, 22, 6, 2, 0, { rows: [0, 1, 2, 3], cols: [0, 1, 2, 3] });
  for (let x = 5; x < 33; x += 2) { const L = 1 + Math.floor(H(x, 2, 5) * 3); for (let j = 0; j < L; j++) if (!img.a(x + (j > 1 ? 1 : 0), 13 - j)) img.px(x + (j > 1 ? 1 : 0), 13 - j, RB[j === L - 1 ? 3 : 2]); }   // straw up out of the top
  // the crate: corner posts, three slats across with gaps between, the Rise's ward-glyph stencilled on the middle slat in blue; rope handles
  for (const x of [3, 31]) timber(img, x, 14, 4, 22, OAK, 3, { vert: true, seed: x });
  for (const y of [14, 21, 28]) timber(img, 7, y, 24, 5, OAK, 3, { seed: y });
  for (const [gx, g] of [[13, 1], [20, 3]]) { const tmp = []; for (let y = 22; y < 26; y++) for (let x = gx; x < gx + 5; x++) tmp.push([x, y, img.get(x, y)]); glyph(img, gx, 22, g, 0, { rows: [0, 2, 4, 6], lip: false }); for (const [x, y, c] of tmp) if (img.get(x, y) !== c) img.px(x, y, GL[2]); }
  for (const [cx, s] of [[2, -1], [35, 1]]) for (let k = 0; k < 6; k++) img.px(cx + (s > 0 && k > 1 && k < 4 ? 1 : 0) - (s < 0 && k > 1 && k < 4 ? 1 : 0), 18 + k, RB[k % 2 ? 2 : 3]);
  // the lid leant against its east side: boards with a Z of battens
  const lid = new Shape(46, 36); lid.poly([[36, 35], [40, 35], [44, 10], [40.5, 10]], 1); render(img, lid, { 1: { R: OAK, b: 3, mode: 'box', hi: 1, tone: (x, y) => ((x * 3 + y) % 11 === 0 ? -1 : 0) } });
  limb(img, 37.6, 30, 41.6, 14, 1.6, 1.6, OAK, 2, { flatTone: true });
});

// ---------------------------------------------------------------- 22 glyph-cutter's banker
const glyphBanker = () => mk(46, 48, (im) => { const img = shifted(im, 9);
  // the oak stand: two stout legs with a rail, the banker stone slab bedded on its cap at 30
  for (const x of [6, 30]) timber(img, x, 14, 6, 24, OAK, 3, { vert: true, seed: x });
  timber(img, 10, 28, 22, 3, OAK, 2, { seed: 3 }); timber(img, 4, 12, 36, 2, OAK, 2, { seed: 5, hi: 1 });
  block(img, 3, 6, 38, 6, PL, 3, { seed: 4, chip: 1 });
  // the ward-blank on the slab: a rough-sided block whose dressed face is to the cutter, half its glyph cut and holding the violet, the rest scored
  const bl = new Shape(46, 40); bl.poly([[12, 6], [12.5, -2], [15, -3.5], [25, -3.5], [26.5, -1.5], [27, 6]], 1); stoneSh(img, bl, 1, PL, 4, { bevel: false });
  glyph(img, 17, -1, 3, 2, { rows: [0, 1, 2, 3] }); glyph(img, 17, 3, 3, 0, { rows: [4, 5, 6] });
  for (let y = 4; y < 6; y++) for (let x = 13; x < 26; x++) if (H(x >> 1, 1, 7) > 0.6) img.px(x, y, PL[2]);
  // the claw chisel laid on the slab, the round mallet stood on its head beside the blank
  limb(img, 29, 4.5, 38, 3, 1.6, 1.6, IR, 3); for (let i = 0; i < 3; i++) img.px(38 + i, 3, IR[4 - (i % 2)]);
  limb(img, 3, 3, 10, 3, 2, 2, OAK, 4);
  const ml = new Shape(46, 40); ml.rect(9, -1, 6, 7, 1); ml.set(9, -1, 0); ml.set(14, -1, 0); ml.set(9, 5, 0); ml.set(14, 5, 0); render(img, ml, { 1: { R: OAK, b: 3, mode: 'cylH', side: 1 } });
  // chips and dust at the foot
  for (const [x, w, h] of [[13, 4, 2], [17, 3, 1], [22, 5, 2], [26, 2, 1], [35, 3, 1]]) block(img, x, 38 - h, w, h, SLT, 3, { hi: 1, bevel: false });
  for (let x = 11; x < 34; x++) if (H(x >> 1, 4, 3) > 0.35) img.px(x, 37, PL[2]);
});

// ---------------------------------------------------------------- 23 planter of ward-herbs
const herbTrough = () => mk(48, 34, (img) => {
  // the plants first: sage, then lavender spikes rising out of it
  for (let k = 0; k < 9; k++) { const x = 6 + k * 4 + Math.floor(H(k, 1, 3) * 3), hgt = 6 + Math.floor(H(k, 2, 3) * 4);
    for (let j = 0; j < hgt; j++) for (let i = -2; i <= 2; i++) { if (Math.abs(i) > 2 - (j > hgt - 3 ? 1 : 0)) continue; const y = 18 - j; img.px(x + i, y, FL[1 + (i > 0 ? 2 : i === 0 ? 1 : 0) + (j > hgt - 2 ? 1 : 0) - ((j + i + k) % 4 === 0 ? 1 : 0)]); } }
  for (let k = 0; k < 11; k++) { const x = 5 + k * 3.6 + Math.floor(H(k, 3, 3) * 2), top = 2 + Math.floor(H(k, 4, 3) * 6), lean = H(k, 5, 3) > 0.5 ? 1 : -1;
    for (let y = top + 5; y < 17; y++) img.px(Math.round(x + (y < 10 ? lean * 0 : 0)), y, FL[2]);
    for (let j = 0; j < 5; j++) { const y = top + j; img.px(Math.round(x), y, SH[j === 0 ? 3 : 2 + (j % 2)]); if (j > 0 && j < 4) img.px(Math.round(x) + (j % 2 ? 1 : -1), y, SH[j % 2 ? 3 : 1]); } }
  // the trough: one stone, an ablaq inlay course of violet-black let into its face under a moulded pale rim; two squat feet
  block(img, 3, 17, 42, 3, PL, 4, { hi: 1, bevel: false });
  block(img, 4, 20, 40, 9, PL, 3, { hi: 0, bevel: false });
  for (let y = 22; y < 26; y++) for (let x = 6; x < 42; x++) img.px(x, y, idx(VB, 2 + (y === 22 ? 1 : 0) + ((x - 6) % 9 === 8 ? -1 : 0)));
  for (const x of [6, 36]) block(img, x, 29, 6, 5, PL, 2, { hi: 1, bevel: false });
  for (let x = 4; x < 44; x++) { img.px(x, 20, DP[1]); }
  for (let x = 4; x < 45; x++) if (H(x >> 1, 7, 2) > 0.55) img.px(x, 16, DT[2]);                       // soil heaped at the rim
  streaks(img, 5, 42, 26, 3, 0.4, 3, PL);
});
const DT = Z.dirt;

// ---------------------------------------------------------------- 24 ward-water jar on a ring-stand
const wardJar = () => mk(26, 44, (img) => {
  const cx = 13;
  // a squat ward-stone socle for it to stand on: a drum and a set-back top course
  block(img, 4, 37, 18, 7, PL, 2, { hi: 1, seed: 3 }); block(img, 6, 35, 14, 2, PL, 3, { hi: 1, bevel: false });
  // the jar: a dull blue matte glaze in three hard tones (no shine), a band of raw clay round it with the glyphs, its foot unglazed
  const prof = [[2, 1.2], [3, 1.6], [4, 4], [5, 5.5], [6, 5.5], [7, 4.4], [9, 4.4], [10, 5.6], [12, 7.6], [14, 8.7], [18, 9.5], [23, 9.4], [27, 8.2], [31, 6.2], [33, 5], [34, 5]];
  const rAt = (y) => { for (let i = 0; i + 1 < prof.length; i++) { const [y0, r0] = prof[i], [y1, r1] = prof[i + 1]; if (y >= y0 && y <= y1) return r0 + ((r1 - r0) * (y - y0)) / (y1 - y0 || 1); } return 0; };
  for (let y = 2; y <= 34; y++) { const r = rAt(y + 0.5), grow = r - rAt(y - 0.5); for (let x = 0; x < 26; x++) { const u = (x + 0.5 - cx) / r; if (Math.abs(u) > 1) continue;
    let t = (u < -0.55 ? -1 : u > 0.4 ? 1 : 0) + (grow > 0.5 ? 1 : 0) - (y === 6 ? 1 : 0);
    if (y >= 31) img.px(x, y, idx(GB, 1 + Math.min(t, 0) + (u > 0.4 ? 0 : 0)));
    else if (y >= 15 && y <= 19) img.px(x, y, idx(GB, 1 + Math.min(t, 1)));
    else img.px(x, y, idx(CD, 3 + t)); } }
  for (let x = cx - 4; x <= cx + 4; x++) img.px(x, 34, PL[1]);                                       // its shadow on the socle
  for (let k = 0; k < 3; k++) glyph(img, 6 + k * 5, 15, [5, 0, 2][k], 0, { rows: [0, 2, 3, 4, 6], cols: [0, 1, 2, 3] });
});

export const ITEMS = [
  item('sf_tracer_desk', "glyph-tracer's desk and stool", tracerDesk),
  item('sf_college_bench', 'college bench', collegeBench),
  item('sf_scroll_urn', 'urn of rolled ward-charts', scrollUrn),
  item('sf_grimoire_weight', 'grimoires under a ward-weight', grimoireWeight),
  item('sf_glyph_crate', 'crate of ward-blanks', glyphCrate),
  item('sf_glyph_banker', "glyph-cutter's banker", glyphBanker),
  item('sf_herb_trough', 'planter of ward-herbs', herbTrough),
  item('sf_ward_jar', 'ward-water jar on a socle', wardJar),
];

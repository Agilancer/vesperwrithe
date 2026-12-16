// DROWNED WHARF EXTRAS (21): roster. Sizes in px (Straker 64 tall). Decals carry no outline: they are stains on the wall, not stickers.
//  _extras_a decals (10): ex_tide_line_stain 48x14 wall | ex_weed_beard 32x24 wall | ex_barnacle_crust 28x16 wall | ex_salt_bloom 26x18 wall |
//    ex_tar_drips 20x28 wall | ex_rust_ring_run 16x34 wall | ex_mud_splash 38x10 floor | ex_guano_streaks 20x28 wall | ex_seep_crack 18x34 wall |
//    ex_wet_glint 44x8 floor
//  _extras_b trims (5): ex_knee_door_frame 92x84 floor (a doorway FRAME, opening 42 x 72 clear, the yard lintel carried on ship's knees outside the
//    jambs) | ex_bull_rail 64x16 floor | ex_coping_end 34x18 floor | ex_taffrail_balustrade 96x26 floor | ex_wale_strake 96x18 wall
//  _extras_c columns (4) and lights (2): ex_mast_column 22x128 | ex_pile_column 20x122 | ex_iron_quay_column 26x126 | ex_fendered_pier 38x126 (all
//    floor) | ex_davit_lantern 30x48 wall (flame 74 over the floor at the default mount) | ex_tar_barrel_beacon 26x126 floor (flames)
import { D, H, cl, ST, BN, LF, GR, FS, WT, MS, MO, TAR, CL, IR, RU, EA, DT, DP, BK, RG, WD, E, hl, vl, rc, over, weed, barnacles } from './_extras_kit.mjs';
const LM = E.limeH;

// ---- the tide line: a level salt crust line, the wet stain under it in a ragged band with a slime lip, runs dripping lower
const tideLine = (img) => { const W = 48, y0 = 4;
  // wet streaks hanging from the level of the flood, a step darker than the wall, broken, 1 or 2 px wide, the odd one slimed at its root
  for (let x = 1; x < W - 1; x += 2) { const r = H(x >> 1, 3, 4); if (r < 0.28) continue; const l = 2 + Math.floor(H(x, 5, 4) * 8) - (Math.min(x, W - 1 - x) < 5 ? 3 : 0), w = H(x, 6, 4) > 0.55 ? 2 : 1, gap = 1 + Math.floor(H(x, 7, 4) * Math.max(1, l - 1));
    for (let j = 0; j < l; j++) { if (j === gap && l > 4) continue; for (let i = 0; i < w; i++) img.px(x + i, y0 + 1 + j, j < 2 && H(x, 9, 4) > 0.8 ? LF[1] : j < l - 1 ? ST[1] : TAR[1]); } }
  // salt along the line itself, in clusters of 3..6 px with gaps between, lit on their tops
  let x = 1 + Math.floor(H(1, 2, 3) * 2); for (let k = 0; x < W - 3; k++) { const w = 3 + Math.floor(H(k, 1, 3) * 4); for (let i = 0; i < w && x + i < W - 1; i++) { const e = i === 0 || i === w - 1, up = !e && H(k, i, 5) > 0.55;
      img.px(x + i, y0, e ? BN[0] : BN[1]); if (up) img.px(x + i, y0 - 1, i > w / 2 ? BN[2] : BN[1]); if (!e && H(k, i, 6) > 0.6) img.px(x + i, y0 + 1, BN[0]); }
    x += w + 2 + Math.floor(H(k, 3, 3) * 4); } };
// ---- a weed beard: a slimed root band, then ribbons of wrack hanging, the longest with a lit edge and a bladder or two
const weedBeard = (img) => { for (let x = 1; x < 31; x++) { img.px(x, 0, FS[1]); img.px(x, 1, LF[2]); img.px(x, 2, x % 5 === 0 ? FS[1] : LF[1]); }
  weed(img, 1, 31, 3, 18, { seed: 4, gap: 0.12 });
  for (const [x, l] of [[7, 20], [19, 21], [26, 15]]) { for (let j = 0; j < l; j++) { const ox = j > l * 0.6 ? 1 : 0; img.px(x + ox, 3 + j, LF[2]); img.px(x + 1 + ox, 3 + j, GR[2]); img.px(x + 2 + ox, 3 + j, j < l - 3 ? GR[3] : LF[3]); }
    for (const b of [0.45, 0.75]) { const by = 3 + Math.round(l * b); rc(img, x + (b > 0.6 ? 1 : 0), by, 3, 2, GR[2]); img.px(x + 2 + (b > 0.6 ? 1 : 0), by, GR[4]); } } };

// ---- barnacle crust: a wet dark patch crowded with barnacles, a knot of blue-black mussels in it
const barnacleCrust = (img) => { const W = 28, Hh = 16;
  // the wet ground of it: three lumps run together, ragged at the edge (no rim), darker where the water lies longest
  const lumps = [[9, 9, 7.5, 5.5], [17, 7, 7, 5.5], [22, 10, 4.5, 3.5], [5, 11, 3.5, 3]];
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { let m = 0; for (const [cx, cy, rx, ry] of lumps) { const d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); m = Math.max(m, 1 - d); }
    const rag = H(x >> 1, y >> 1, 4) * 0.22; if (m > rag) img.px(x, y, m > 0.45 && H(x >> 2, y >> 1, 6) > 0.35 ? LF[1] : LF[2]); }
  barnacles(img, 1, 1, 26, 13, { seed: 7, n: 7, free: false });
  for (const [x, y] of [[0, 3], [25, 2], [26, 13]]) { rc(img, x, y, 2, 1, BN[1]); img.px(x + 1, y, BN[2]); img.px(x, y + 1, BN[0]); }
  // a knot of blue-black mussels off to one side, lit on their upper edges
  for (const [x, y, f] of [[17, 8, 0], [20, 9, 1], [18, 11, 0]]) { rc(img, x, y, 4, 2, WT[1]); hl(img, x + (f ? 0 : 1), y, 3, WT[3]); img.px(x + (f ? 3 : 0), y + 1, BK[0]); hl(img, x, y + 2, 4, BK[0]); } };

// ---- salt bloom: a hairline crack, salt crust feathering out of it in clumps (2 and 3 px), the crust lit on its upper edges
const saltBloom = (img) => { const W = 26, cy = (x) => 7 + Math.round(Math.sin(x * 0.31) * 1.2 + (x > 15 ? -1 : 0));
  // a hairline crack, the crust grown along it: a ragged band 2..4 px thick, its upper edge broken into fine crystal fur (lit on top), a few
  // pits of the wall showing through, and short white runs where the brine crept down before it dried
  for (let x = 1; x < W - 1; x++) img.px(x, cy(x) + 1, DP[0]);
  for (let x = 1; x < W - 1; x++) { const e = Math.min(x - 1, W - 2 - x), th = e < 2 ? 1 : 2 + Math.floor(H(x >> 1, 1, 3) * 2.6), c0 = cy(x);
    for (let j = 0; j < th; j++) img.px(x, c0 - j, j === th - 1 ? BN[1] : BN[0]);
    if (e > 1 && H(x, 2, 3) > 0.35) img.px(x, c0 - th, H(x, 3, 3) > 0.5 ? BN[2] : BN[1]);
    if (e > 2 && (x % 3 === 0) && H(x, 4, 3) > 0.4) img.px(x, c0 - th - 1, BN[1]);
    if (th > 2 && H(x, 5, 3) > 0.82) img.px(x, c0 - 1, DP[0]); }
  for (const [x, l] of [[5, 4], [9, 2], [14, 5], [19, 3], [22, 2]]) for (let j = 0; j < l; j++) img.px(x, cy(x) + 2 + j, j < l - 1 ? BN[0] : DP[0]); };

// ---- tar drips: a tarred seam weeping runs of tar down the face, each with a drop at its end and the moon on its wet east edge
const tarDrips = (img) => { const W = 20;
  // the seam the tar weeps out of: a dark hairline with tar squeezed out along it in places (no bar), the runs starting from it
  for (let x = 0; x < W; x++) { if (H(x >> 2, 1, 3) < 0.25 && x % 7 > 4) continue; img.px(x, 1, TAR[0]); }
  for (const [x0, x1] of [[1, 5], [9, 12], [15, 18]]) for (let x = x0; x < x1; x++) { img.px(x, 0, x === x1 - 1 ? TAR[5] : TAR[1]); img.px(x, 2, TAR[0]); }
  // runs of 1..3 px, each with the moon down its right edge; a bulb at the foot of two of them
  for (const [x, l, w, bulb] of [[2, 11, 2, false], [6, 22, 3, true], [10, 6, 1, false], [13, 17, 2, true], [17, 8, 1, false]]) { for (let j = 0; j < l; j++) { const ww = j > l - 4 && w > 1 ? w - 1 : w;
      for (let i = 0; i < ww; i++) img.px(x + i, 2 + j, i === ww - 1 && ww > 1 ? (j < l * 0.6 ? TAR[5] : TAR[2]) : TAR[0]); if (ww === 1 && j < l * 0.5) img.px(x + 1, 2 + j, j % 4 === 1 ? TAR[2] : TAR[1]); }
    if (bulb) { rc(img, x - 1 + (w > 2 ? 1 : 0), 2 + l, 3, 3, TAR[0]); img.px(x + 1 + (w > 2 ? 1 : 0), 2 + l, TAR[6]); img.px(x + (w > 2 ? 1 : 0), 5 + l, TAR[0]); } } };

// ---- a rust run under a mooring ring: an eye-bolt, the ring hanging on it, the streak of rust fanning down the wall under it
const rustRing = (img) => { for (const [x0, len, w, sk] of [[6, 17, 3, 1], [9, 13, 2, 2], [4, 9, 1, 3], [11, 6, 1, 4]]) { let ox = 0; for (let j = 0; j < len; j++) { if (j > 3 && H(j >> 2, sk, 5) > 0.7) ox = H(j >> 2, sk, 6) > 0.5 ? 1 : 0; const f = j / len, c = f < 0.25 ? RU[1] : f < 0.7 ? RU[0] : EA[1];
    for (let i = 0; i < w; i++) img.px(x0 + ox + i, 17 + j, i === w - 1 && f < 0.4 && w > 1 ? RU[2] : c); } }
  rc(img, 5, 0, 6, 3, IR[1]); hl(img, 5, 0, 6, IR[2]); img.px(10, 0, IR[3]); img.px(10, 1, IR[2]); rc(img, 7, 3, 2, 2, IR[2]); img.px(8, 3, IR[3]);
  for (let y = 4; y < 18; y++) for (let x = 0; x < 16; x++) { const dx = x - 7.5, dy = y - 10.5, r = Math.sqrt(dx * dx + dy * dy); if (r >= 4.2 && r < 6.4) { const lit = dx - dy; img.px(x, y, r < 5.3 ? (lit > 3 ? IR[3] : lit > -2 ? IR[2] : IR[1]) : (lit > 4 ? IR[4] : lit > 0 ? IR[3] : lit > -4 ? IR[1] : WT[0])); } }
  for (const [x, y] of [[5, 16], [10, 16]]) img.px(x, y, RU[0]); };
// ---- mud splash: black silt thrown up at a wall foot: a low smear on the floor line, splatter clusters climbing, a shell or two
const mudSplash = (img) => { const W = 38, Hh = 10;
  for (let x = 0; x < W; x++) { const e = Math.min(x, W - 1 - x), th = Math.max(1, Math.min(3, Math.round(e / 4)) + (H(x >> 2, 1, 6) > 0.6 ? 1 : 0)); for (let j = 0; j < th; j++) img.px(x, Hh - 1 - j, j === th - 1 ? DT[2] : j === 0 ? EA[1] : DT[1]); }
  for (let k = 0; k < 16; k++) { const x = 2 + Math.floor(H(k, 2, 6) * (W - 5)), y = Math.floor(H(k, 3, 6) * (Hh - 4)), big = H(k, 4, 6) > 0.6; rc(img, x, y, big ? 3 : 2, big ? 2 : 1, DT[1]); hl(img, x + 1, y, big ? 2 : 1, DT[2]); if (big) hl(img, x, y + 2, 2, EA[1]); }
  for (const x of [11, 27]) { img.px(x, Hh - 3, BN[2]); img.px(x + 1, Hh - 3, BN[1]); } };

// ---- guano streaks: a chalky splat off a ledge above and streaks running down, grey-white, crusted at the top
const guano = (img) => { const blob = (bx, by, r) => { for (let y = Math.floor(by - r); y <= Math.ceil(by + r); y++) for (let x = Math.floor(bx - r); x <= Math.ceil(bx + r); x++) { const dx = x - bx, dy = (y - by) * 1.3; if (dx * dx + dy * dy > r * r + 0.2) continue; img.px(x, y, dx - dy > r * 0.6 ? LM[2] : dy > r * 0.4 ? LM[0] : LM[1]); } };
  for (const [x, y0, l, w] of [[4, 2, 10, 1], [7, 3, 21, 2], [11, 2, 7, 1], [13, 3, 16, 2], [16, 2, 9, 1]]) { let ox = 0; for (let j = 0; j < l; j++) { if (j > 4 && H(j >> 2, x, 4) > 0.75) ox = ox ? 0 : (H(x, j, 2) > 0.5 ? 1 : -1); const f = j / l; if (f > 0.7 && H(x, j >> 1, 7) > 0.7) continue;
      img.px(x + ox, y0 + j, f < 0.35 ? LM[1] : f < 0.8 ? LM[0] : BN[0]); if (w > 1 && f < 0.55) img.px(x + ox + 1, y0 + j, f < 0.25 ? LM[1] : LM[0]); }
    img.px(x + ox, y0 + l, LM[0]); }
  for (const [bx, by, r] of [[5, 1.5, 1.6], [8.5, 2, 2.2], [12, 1.2, 1.4], [14.5, 2, 1.9], [17, 1.6, 1.3]]) blob(bx, by, r); };

// ---- a seep crack: a crack down the stones, water seeping from it in a dark wet fan, slime and moss along it, a drip with a moon glint
const seepCrack = (img) => { const pts = [[8, 0], [9, 5], [7, 9], [8, 14], [10, 18], [9, 22]];
  for (let y = 4; y < 34; y++) { const f = (y - 4) / 30, hw = 1.5 + f * 5.5, cx = 9 + Math.sin(y * 0.3) * 0.8; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const e = Math.abs(x - cx) / hw; if (y > 28 && H(x, y, 3) < (y - 28) / 6) continue; img.px(x, y, e > 0.75 ? LF[1] : WT[1]); } }
  for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; for (let y = y0; y <= y1; y++) { const x = Math.round(x0 + (x1 - x0) * (y - y0) / (y1 - y0)); img.px(x, y, DP[0]); img.px(x + 1, y, y % 4 < 2 ? FS[1] : LF[2]); } }
  for (const [x, y] of [[5, 7], [11, 12], [6, 17]]) { rc(img, x, y, 2, 2, GR[2]); img.px(x + 1, y, GR[3]); }
  vl(img, 9, 24, 6, WT[2]); rc(img, 8, 30, 3, 3, WT[2]); img.px(10, 30, MS[2]); img.px(10, 31, MO[0]); };

// ---- wet prints: boot prints of a man come up out of the water, dark and wet on the deck, the toe of each catching the moon
const wetGlint = (img) => { const W = 44;
  // where the wash comes over the floor's edge: a broken dark wet line, the moon caught on it in short level strokes, a drop or two below
  for (let x = 0; x < W; x++) { const r = H(x >> 2, 1, 3); if (r < 0.22) continue; img.px(x, 4, WT[1]); if (H(x >> 1, 2, 3) > 0.35) img.px(x, 5, WT[0]); }
  for (const [x, l] of [[2, 3], [9, 5], [19, 2], [24, 4], [33, 3], [39, 2]]) for (let i = 0; i < l; i++) { if (!img.a(x + i, 4)) continue; img.px(x + i, 4, i === 1 || (l > 3 && i === 2) ? MO[0] : MS[2]); if (i > 0 && i < l - 1) img.px(x + i, 3, MS[1]); }
  for (const x of [13, 29]) { img.px(x, 6, WT[1]); img.px(x, 7, WT[0]); } };

// lone pixels (nothing round them, even on the diagonal) come out: the art bible allows no single-pixel noise
const despeckle = (img) => { const lone = []; for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!img.a(x, y)) continue; let n = 0;
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && x + dx >= 0 && y + dy >= 0 && x + dx < img.w && y + dy < img.h && img.a(x + dx, y + dy)) n++; if (!n) lone.push([x, y]); }
  for (const [x, y] of lone) img.px(x, y, 0); };

export const ITEMS = [
  D('ex_tide_line_stain', 'The tide line: a level crust of salt with the wet stain of the flood under it, a slime lip and runs dripping lower', 'wall', 48, 14, tideLine, { ol: false }),
  D('ex_weed_beard', 'A weed beard: a slimed root band and ribbons of wrack hanging off it, the longest with bladders', 'wall', 32, 24, weedBeard, { ol: false }),
  D('ex_barnacle_crust', 'Barnacle crust on a wet dark patch, a knot of blue-black mussels among them', 'wall', 28, 16, barnacleCrust, { ol: false }),
  D('ex_salt_bloom', 'Salt bloom feathering out of a hairline crack in clumps, lit on their upper edges', 'wall', 26, 18, (img) => { saltBloom(img); despeckle(img); }, { ol: false }),
  D('ex_tar_drips', 'Tar weeping from a seam in glossy runs, a drop at the end of each and the moon on their wet edges', 'wall', 20, 28, tarDrips, { ol: false }),
  D('ex_rust_ring_run', 'A mooring ring on its eye-bolt and the rust run fanning down the wall under it', 'wall', 16, 34, rustRing, { ol: false }),
  D('ex_mud_splash', 'Black silt splashed up a wall foot: a low smear on the floor line, splatter climbing, shells in it', 'floor', 38, 10, mudSplash, { ol: false }),
  D('ex_guano_streaks', 'Gull droppings crusted off a ledge and streaking down, chalky grey-white', 'wall', 20, 28, (img) => { guano(img); despeckle(img); }, { ol: false }),
  D('ex_seep_crack', 'A seep crack: water oozing from a crack in a dark wet fan, slime and moss along it, a drip with a moon glint', 'wall', 18, 34, (img) => { seepCrack(img); despeckle(img); }, { ol: false }),
  D('ex_wet_glint', 'A wet glint along a floor\'s edge where the wash comes over: a broken dark wet line with the moon caught on it in short level strokes, a drop or two below', 'floor', 44, 8, wetGlint, { ol: false }),
];

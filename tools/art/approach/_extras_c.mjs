// Castle Approach extras C: four columns (floor to a ceiling or beam, up to 130) and two lights (roster in _large_a.mjs). Flames burn 70 to
// 90 over the floor, always over dull coals or in a lantern; the moon upper right on everything else.
import { ex, cells, Img, idx, E, Z, ST, DP, I, WD, BK, CP, LF, FB, FL, BZ, HM, BAS, CYC, IC, EA, H, cl, hl, vl, rc, over, flameHorns, incise, stone, prism, cyclo, rockFace, timber, strap, rivet, rod, chain, banner, thorn, scree, coals, blob } from './_extras_kit.mjs';
const LI = Z.flesh, RU = Z.rust;

// iron flame horns as a finial (lit on the right and top edges)
const hornsIron = (img, cx, yb, sz) => flameHorns(img, cx, yb, sz, (x, y, e, f) => img.px(x, y, f ? (e === 'r' || e === 't' ? I[4] : I[3]) : e === 'r' || e === 't' ? I[4] : e === 'l' || e === 'b' ? I[1] : I[2]));

// a heap of dull coals mounded over a rim at row y (w wide): dark lumps lit on their tops, ember glints in pairs; returns flame points
function heap(img, cx, y, w) { const hw = w / 2;
  for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - cx) / hw, h = Math.max(1, Math.round(3.6 * (1 - u * u))); for (let j = 0; j < h; j++) img.px(x, y - j, j === h - 1 ? (H(x >> 1, y, 3) > 0.5 ? BK[3] : BK[2]) : BK[1]); }
  for (const dx of [-Math.round(hw * 0.5), 1, Math.round(hw * 0.55)]) { img.px(cx + dx, y - 1, CP[1]); img.px(cx + dx + 1, y - 1, EA[2]); }
  return [[Math.round(cx - hw * 0.35), y - 3], [Math.round(cx + 0.5), y - 4], [Math.round(cx + hw * 0.4), y - 3]]; }

// ---------------------------------------------------------------- basalt_prism (30 x 124)
// One prism of the crag's columnar basalt left standing free when the road was cut past it: six-sided, cross-jointed, its head broken
// off in a step (rime in the break), a drum of it fallen at its foot among the scree, a streak of lichen up its windward face.
const basaltPrism = (img) => { prism(img, 7, 4, 16, 116, { seed: 11, b: 3, top: 'broken', chips: 3, j0: 18 });
  for (const [x, w] of [[8, 3], [17, 3]]) for (let i = 0; i < w; i++) { let y = 0; while (y < 30 && !img.a(x + i, y)) y++; if (y < 30) img.px(x + i, y, i === 1 ? IC[6] : IC[5]); }
  for (const [x0, y0, len] of [[13, 60, 7], [11, 63, 9], [14, 66, 6]]) for (let i = 0; i < len; i++) { img.px(x0 + len - 1 - i, y0 + (i >> 2), i > 1 && i < len - 2 ? LI[3] : LI[2]); if (i > 1 && i < len - 2) img.px(x0 + len - 1 - i, y0 + 1 + (i >> 2), LI[1]); }
  scree(img, 1, 124, 28, 7, { seed: 4, cs: 4 });
  stone(img, 19, 113, 10, 7, { R: BAS, b: 3, seed: 9, pts: [[20, 114], [27, 113], [29, 116], [28, 120], [19, 120]] }); vl(img, 22, 114, 6, DP[1]); vl(img, 26, 113, 7, BAS[5]); };

// ---------------------------------------------------------------- cyclopean_pier (46 x 112)
// A free-standing pier of the old cyclopean work, battered in as it rises, on a plinth of two basalt slabs; a flat rock-faced capstone
// overhanging it with the drip's shadow under; an iron tethering ring on a staple at hand height, rust run down from it.
const cyclopeanPier = (img) => { const top = 13, foot = 103;
  cyclo(img, 4, top, 38, foot - top, { cs: 15, sy: 0.82, seed: 41, b: 3, inside: (x, y) => { const k = Math.round((foot - y) * 0.045); return x >= 4 + k && x <= 41 - k; } });
  cells(img, 1, foot, 44, 9, (x, y) => (x === 17 || x === 33 ? -1 : y < foot + 4 ? (x < 17 ? 0 : x < 33 ? 1 : 2) : x === 25 ? -1 : x < 25 ? 3 : 4), BAS, 3, { seed: 3, tone: (c) => (c === 1 ? 1 : c > 2 ? -1 : 0) });
  stone(img, 1, 3, 44, 10, { R: CYC, b: 3, seed: 8, pts: [[3, 4], [20, 3], [44, 4], [45, 12], [1, 12], [1, 6]] }); hl(img, 5, 13, 36, DP[0]); hl(img, 6, 14, 34, CYC[1]);
  // the tethering ring (hand height, ~40 over the floor) on its staple
  const rx = 23, ry = foot - 40; rc(img, rx - 1, ry - 2, 4, 3, I[2]); hl(img, rx - 1, ry - 2, 4, I[4]); img.px(rx + 2, ry - 1, I[3]);
  for (let a = 0; a < 40; a++) { const t = (a / 40) * Math.PI * 2, X = Math.round(rx + 0.5 + Math.sin(t) * 3.4), Y = Math.round(ry + 4 - Math.cos(t) * 3.6); img.px(X, Y, Math.sin(t) > 0.3 ? I[4] : Math.cos(t) > 0.5 ? I[3] : I[2]); }
  for (let j = 0; j < 9; j++) { img.px(rx, ry + 9 + j, j < 4 ? RU[1] : RU[0]); if (j < 5) img.px(rx + 1, ry + 9 + j, RU[0]); }
  for (const [x, y] of [[9, 4], [34, 4]]) { img.px(x, y, IC[6]); img.px(x + 1, y, IC[5]); }
  for (const [x, y] of [[8, 70], [12, 84]]) { img.px(x, y, LI[2]); img.px(x + 1, y, LI[3]); img.px(x, y + 1, LI[1]); } };

// ---------------------------------------------------------------- banner_pole (36 x 128)
// A tarred pole stepped in a cairn of basalt and wedged tight, bound with iron bands; at its head a crossbar with the horns as finial,
// and under the crossbar Velscour's red gonfalon FURLED, rolled tight against the wind and lashed in three places, a tail-tip worked loose
// (the scenery's banner pole flies its gonfalon; this one is struck).
const bannerPole = (img) => { const foot = 127, px = 16;
  timber(img, px, 8, 4, foot - 12, { vert: true, seed: 5, b: 2 });
  for (const y of [34, 70, 104]) { hl(img, px - 1, y, 6, I[3]); hl(img, px - 1, y + 1, 6, I[2]); img.px(px + 4, y, I[4]); hl(img, px - 1, y + 2, 6, I[1]); }
  timber(img, 4, 13, 28, 3, { vert: false, seed: 7, b: 2 }); for (const x of [4, 30]) { img.px(x, 13, I[3]); img.px(x, 14, I[2]); img.px(x, 15, I[1]); img.px(x + 1, 13, I[4]); }
  hornsIron(img, px + 2, 8, 9);
  for (const x of [6, 29]) { img.px(x, 16, I[3]); img.px(x, 17, I[2]); }
  // the gonfalon furled: rolled up tight under the crossbar against the wind and lashed in three places, one tail-tip worked loose
  for (let x = 6; x < 30; x++) for (let y = 16; y < 23; y++) { const e = x === 6 || x === 29; if (e && (y === 16 || y === 22)) continue; const v = y - 16, wrap = ((x + v) % 6) === 0;
    img.px(x, y, v === 0 ? CP[3] : v === 6 ? CP[0] : wrap ? CP[1] : v < 3 ? CP[2] : v < 5 ? CP[2] : CP[1]); }
  for (const x of [9, 17, 26]) for (let y = 16; y < 23; y++) { img.px(x, y, y === 16 ? RB_(3) : RB_(1)); img.px(x + 1, y, y === 16 ? RB_(3) : RB_(2)); }
  for (const [x, y] of [[22, 19], [23, 19], [22, 20]]) img.px(x, y, DP[1]);
  for (let j = 0; j < 6; j++) { const x = 27 - (j >> 1), w = j < 4 ? 2 : 1; for (let i = 0; i < w; i++) img.px(x + i, 23 + j, i === w - 1 && w > 1 ? CP[2] : CP[1]); }
  // the cairn and its wedges
  stone(img, 5, foot - 10, 11, 10, { R: BAS, b: 3, seed: 31 }); stone(img, 20, foot - 9, 12, 9, { R: CYC, b: 3, seed: 32 }); stone(img, 11, foot - 16, 6, 7, { R: CYC, b: 2, seed: 33 }); stone(img, 19, foot - 15, 6, 6, { R: BAS, b: 4, seed: 34 });
  stone(img, 1, foot - 5, 7, 5, { R: BAS, b: 2, seed: 35 }); stone(img, 29, foot - 4, 6, 4, { R: BAS, b: 3, seed: 36 });
  for (const [x, d] of [[px - 1, -1], [px + 4, 1]]) for (let j = 0; j < 4; j++) img.px(x + (j > 2 ? d : 0), foot - 19 + j, j === 0 ? WD[3] : WD[1]);
  timber(img, px, foot - 20, 4, 4, { vert: true, seed: 9, b: 1 }); };

// ---------------------------------------------------------------- gallery_post (42 x 122)
// An upright of the crossbow gallery: a tarred post on a basalt pad stone, two iron straps, a bolster on its head (its ends cut in the
// horns' curl) with knee braces under; on a forged arm at its side a cradle of flat iron straps holding dull coals, the flames at 84.
const galleryPost = (img) => { const foot = 121, px = 16;
  cells(img, 10, foot - 7, 20, 8, (x, y) => 0, BAS, 3, { seed: 6 }); hl(img, 10, foot, 20, DP[1]);
  timber(img, px, 9, 8, foot - 16, { vert: true, seed: 12, b: 2 });
  for (const y of [28, foot - 22]) strap(img, px, y, 8, 3);
  // bolster: a laid timber on the head, its two ends cut up in a horn curl
  for (let x = 2; x < 40; x++) { const e = Math.min(x - 2, 39 - x), cut = e < 4 ? 4 - e : 0; for (let y = 3; y < 9 - cut; y++) img.px(x, y, WD[y === 3 ? 3 : y === 8 - cut ? 1 : 2]); if (e < 4 && 9 - cut <= 8) img.px(x, 9 - cut - 1, WD[1]); }
  hl(img, 2, 2, 38, WD[3]); vl(img, 39, 3, 2, WD[4]);
  // knee braces from the post up to the bolster
  for (let i = 0; i < 9; i++) { const y = 24 - i * 1.6; img.px(px - 1 - i, Math.round(y), WD[2]); img.px(px - 1 - i, Math.round(y) - 1, WD[3]); img.px(px - 2 - i, Math.round(y), WD[1]);
    img.px(px + 8 + i, Math.round(y), WD[2]); img.px(px + 8 + i, Math.round(y) - 1, WD[3]); img.px(px + 9 + i, Math.round(y), WD[2]); }
  // the cradle on its arm: a bowl of iron straps under a lit rim, dull coals heaped over it (the flames at 84 over the floor)
  const cx = 32, cy = 38; rod(img, px + 8, cy + 14, cx, cy + 8, I, 3, 2); rod(img, px + 8, cy + 22, cx - 3, cy + 8, I, 2, 1);
  for (let x = cx - 7; x <= cx + 7; x++) { const u = (x + 0.5 - cx) / 7.6, yb = cy + Math.round(7 * Math.sqrt(Math.max(0, 1 - u * u))); img.px(x, yb, u > 0.2 ? I[3] : I[2]); if (Math.abs(u) > 0.8) for (let y = cy; y < yb; y++) img.px(x, y, u > 0 ? I[4] : I[2]); }
  for (const sx of [cx - 3, cx + 2]) for (let y = cy + 1; y < cy + 7; y++) img.px(sx, y, sx > cx ? I[3] : I[2]);
  hl(img, cx - 8, cy, 17, I[3]); img.px(cx + 8, cy, I[4]); img.px(cx + 7, cy, I[4]); img.px(cx - 8, cy - 1, I[2]); img.px(cx + 8, cy - 1, I[4]);
  const fl = heap(img, cx, cy - 1, 14);
  for (const [x, y] of [[23, 30], [22, 60]]) rivet(img, x, y);
  return fl.slice(0, 2); };

// ---------------------------------------------------------------- wall_brazier (34 x 42)
// A guard brazier on a wall bracket: a round-bellied cresset of iron bars whose tips curl out like the horns, banded at its waist, on an
// angled arm with a strut from a wall plate; dull coals heaped in it, a drip pan under to catch the ash. Flames ~82 over the floor.
const wallBrazier = (img) => { rc(img, 1, 12, 4, 28, I[2]); vl(img, 4, 12, 28, I[3]); hl(img, 1, 12, 4, I[4]); hl(img, 1, 39, 4, I[1]); rivet(img, 1, 15); rivet(img, 1, 34);
  rod(img, 5, 31, 19, 27, I, 3, 2); rod(img, 5, 38, 17, 28, I, 2, 2);
  const cx = 20, rim = 12, base = 26;
  for (const u of [-1, -0.5, 0, 0.5, 1]) { for (let y = rim; y <= base; y++) { const t = (base - y) / (base - rim), x = Math.round(cx + u * (2.5 + 5.5 * Math.pow(t, 1.4))); img.px(x, y, u > 0 ? I[4] : u < 0 ? I[2] : I[3]); if (Math.abs(u) === 1 && y > rim + 3) img.px(x - Math.sign(u), y, u > 0 ? I[3] : I[2]); }
    if (Math.abs(u) > 0.6) { const sg = Math.sign(u), x0 = Math.round(cx + u * 8); img.px(x0 + sg, rim - 1, sg > 0 ? I[4] : I[2]); img.px(x0 + 2 * sg, rim - 2, sg > 0 ? I[4] : I[3]); img.px(x0 + 2 * sg, rim - 3, I[3]); img.px(x0 + sg, rim - 3, sg > 0 ? I[5] : I[3]); } }
  hl(img, cx - 8, rim, 17, I[3]); img.px(cx + 8, rim, I[4]); hl(img, cx - 5, rim + 7, 11, I[2]); img.px(cx + 5, rim + 7, I[4]);
  rc(img, cx - 3, base, 7, 2, I[2]); hl(img, cx - 3, base, 7, I[3]); img.px(cx + 3, base, I[4]);
  hl(img, 13, 30, 14, I[2]); hl(img, 13, 31, 14, I[1]); img.px(13, 29, I[3]); img.px(26, 29, I[4]); hl(img, 15, 30, 10, EA[2]);
  return heap(img, cx, rim - 1, 16); };

// ---------------------------------------------------------------- storm_lantern_crook (40 x 104)
// A guard's storm lantern on a crook: a tarred pole planted leaning in a cairn of basalt and propped by a lashed stake, its head bent over
// in a tight shepherd's hook; from the hook's end the lantern hangs on two links: a hood cast like a bell in dull bronze (the guards'
// storm lantern, as the hung one in the scenery), horn panes a dull amber between
// iron frames, a drip cup under. Flame ~80 over the floor. (Not the Barbican's upright iron crook-post: timber, leaning, a tight hook.)
const lanternCrook = (img) => { const foot = 103, X0 = 9, X1 = 17, Y1 = 9;
  for (let y = Y1; y <= foot - 6; y++) { const xc = X0 + (X1 - X0) * (foot - y) / (foot - Y1); for (let i = 0; i < 4; i++) img.px(Math.round(xc - 1.5 + i), y, WD[i === 3 ? 3 : i === 0 ? 1 : (H(i, y >> 3, 21) > 0.85 ? 1 : 2)]); }
  // the hook: a thick arc over the top and down the right, its end turned back in
  const hx = 22.5, hy = 8.5; for (let a = 0; a <= 300; a++) { const t = Math.PI - (a / 300) * Math.PI * 1.35, rr = a > 240 ? 5.2 - (a - 240) / 60 * 1.2 : 5.2; for (let k = 0; k < 3; k++) { const r = rr - 1 + k, x = Math.round(hx + Math.cos(t) * r), y = Math.round(hy - Math.sin(t) * r); img.px(x, y, k === 2 ? (Math.sin(t) > -0.2 ? WD[3] : WD[2]) : k === 0 ? WD[1] : WD[2]); } }
  // the prop stake and its lashings
  for (let j = 0; j < 30; j++) { const x = Math.round(2 + j * 0.3), y = foot - 6 - j; img.px(x, y, WD[1]); img.px(x + 1, y, WD[2]); }
  for (const y of [70, 76]) { const xc = Math.round(X0 + (X1 - X0) * (foot - y) / (foot - Y1)); for (let i = -2; i < 3; i++) img.px(xc + i, y, RB_(i > 0 ? 3 : 2)); }
  for (const y of [24, 46]) { const xc = Math.round(X0 + (X1 - X0) * (foot - y) / (foot - Y1)); for (let i = -2; i < 3; i++) { img.px(xc + i, y, I[i > 0 ? 4 : 2]); img.px(xc + i, y + 1, I[1]); } }
  // two links from the hook's end, then the lantern
  const lx = 26, ly = 17; img.px(lx, 13, I[3]); img.px(lx + 1, 13, I[4]); img.px(lx, 14, I[2]); img.px(lx, 15, I[3]); img.px(lx + 1, 16, I[4]); img.px(lx, 16, I[2]);
  [2, 4, 4, 6, 8, 12].forEach((w, j) => { for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; img.px(lx - (w >> 1) + i + 1, ly + j - 1, j === 5 ? (u > 0.7 ? BZ[4] : BZ[2]) : u > 0.75 ? BZ[4] : u < 0.3 ? BZ[2] : BZ[3]); } });
  img.px(lx - 1, ly + 2, DP[0]); img.px(lx + 2, ly + 2, DP[0]); hl(img, lx - 4, ly + 5, 10, BZ[1]);
  for (let j = 0; j < 12; j++) for (let i = 0; i < 10; i++) { const x = lx - 4 + i, y = ly + 5 + j, frame = i === 0 || i === 9 || i === 4 || i === 5 || j === 0 || j === 11; img.px(x, y, frame ? (i >= 8 ? I[3] : i === 5 ? I[3] : I[2]) : j < 3 ? LS_[4] : j > 8 ? LS_[3] : (i === 2 || i === 7) && j > 3 && j < 8 ? LS_[6] : LS_[5]); }
  rc(img, lx - 2, ly + 17, 6, 2, I[2]); hl(img, lx - 2, ly + 17, 6, I[3]); img.px(lx + 3, ly + 17, I[4]); hl(img, lx - 1, ly + 19, 4, I[1]);
  // the cairn
  stone(img, 3, foot - 9, 13, 9, { R: BAS, b: 3, seed: 41 }); stone(img, 15, foot - 7, 10, 7, { R: CYC, b: 3, seed: 42 }); stone(img, 1, foot - 5, 6, 5, { R: CYC, b: 2, seed: 43 }); stone(img, 10, foot - 14, 8, 6, { R: BAS, b: 4, seed: 44 });
  return [[lx, ly + 10]]; };
const RB_ = (t) => Z.ragB[t], LS_ = E.lampstone;

export const ITEMS = [
  ex('ex_basalt_prism', 'A basalt prism standing free where the road was cut past it: cross-jointed, its head broken off in a step with rime in the break, a fallen drum in the scree', 'floor', 30, 125, basaltPrism),
  ex('ex_cyclopean_pier', 'A cyclopean pier battered in as it rises, on two basalt slabs, an overhanging rock-faced capstone, an iron tethering ring on a staple', 'floor', 46, 113, cyclopeanPier),
  ex('ex_banner_pole', 'A banner pole stepped in a cairn and wedged, banded in iron, a crossbar with the horns for finial and the red gonfalon furled under it, rolled and lashed in three places', 'floor', 36, 128, bannerPole),
  ex('ex_gallery_post', 'A crossbow-gallery post on a basalt pad, strapped in iron, a bolster with horn-curled ends on knee braces, a strap cradle of dull coals on an arm (flames at 84)', 'floor', 42, 122, galleryPost),
  ex('ex_wall_brazier', 'A guard brazier on a wall bracket: a round-bellied cresset of bars curling out like the horns, on an arm and strut, dull coals, a drip pan (flames ~82)', 'wall', 34, 42, wallBrazier),
  ex('ex_storm_lantern_crook', 'A guard\'s storm lantern on a leaning timber crook propped in a cairn: a bell-cast bronze hood, dull amber horn panes in iron frames, hung by two links from the hook (flame ~80)', 'floor', 40, 104, lanternCrook),
];

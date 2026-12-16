// Castle Approach extras C: four columns (floor to a ceiling or beam, up to 130) and two lights (roster in _large_a.mjs). Flames burn 70 to
// 90 over the floor, always over dull coals or in a lantern; the moon upper right on everything else.
import { ex, cells, Img, idx, E, Z, ST, DP, I, WD, BK, CP, LF, FB, FL, BZ, HM, BAS, CYC, IC, EA, H, cl, hl, vl, rc, over, flameHorns, incise, stone, prism, cyclo, rockFace, timber, strap, rivet, rod, chain, banner, thorn, scree, coals, blob } from './_extras_kit.mjs';
const LI = Z.flesh, RU = Z.rust;

// iron flame horns as a finial (lit on the right and top edges)
const hornsIron = (img, cx, yb, sz) => flameHorns(img, cx, yb, sz, (x, y, e, f) => img.px(x, y, f ? (e === 'r' || e === 't' ? I[4] : I[3]) : e === 'r' || e === 't' ? I[4] : e === 'l' || e === 'b' ? I[1] : I[2]));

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
// and from the crossbar a swallow-tailed gonfalon of Velscour's red with his mark in black, its tails clear at 88 over the road.
const bannerPole = (img) => { const foot = 127, px = 16;
  timber(img, px, 8, 4, foot - 12, { vert: true, seed: 5, b: 2 });
  for (const y of [34, 70, 104]) { hl(img, px - 1, y, 6, I[3]); hl(img, px - 1, y + 1, 6, I[2]); img.px(px + 4, y, I[4]); hl(img, px - 1, y + 2, 6, I[1]); }
  timber(img, 4, 13, 28, 3, { vert: false, seed: 7, b: 2 }); for (const x of [4, 30]) { img.px(x, 13, I[3]); img.px(x, 14, I[2]); img.px(x, 15, I[1]); img.px(x + 1, 13, I[4]); }
  hornsIron(img, px + 2, 8, 9);
  for (const x of [6, 29]) { img.px(x, 16, I[3]); img.px(x, 17, I[2]); }
  banner(img, 6, 17, 24, 24, { device: true, dsz: 11, dy: 3, tail: 'swallow', notch: 6, per: 6, seed: 3, sway: (j) => (j > 14 ? -1 : 0) });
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
  // the cradle on its arm (coals at 37 = 84 over the floor)
  rod(img, px + 8, 48, 33, 48, I, 3, 2); rod(img, px + 8, 56, 27, 48, I, 2, 1);
  const cy = 37; for (let y = cy; y < 47; y++) { const t = (y - cy) / 10, hw = Math.round(7 - t * 3); for (const x of [30 - hw, 30 + hw - 1]) img.px(x, y, x > 30 ? I[4] : I[2]); if ((y - cy) % 4 === 1) for (let x = 30 - hw; x < 30 + hw; x++) img.px(x, y, x > 30 ? I[3] : I[2]); }
  for (const x of [26, 30, 34]) for (let y = cy; y < 46; y++) if (img.a(x, y)) img.px(x, y, x > 30 ? I[3] : I[2]);
  hl(img, 26, 47, 8, I[1]); const f = coals(img, 30, cy, 12);
  for (const [x, y] of [[23, 30], [22, 60]]) rivet(img, x, y);
  return [[f[0] - 2, f[1]], [f[0] + 2, f[1] - 1]]; };

// ---------------------------------------------------------------- wall_brazier (34 x 42)
// A guard brazier on a wall bracket: a round-bellied cresset of iron bars whose tips curl out like the horns, banded at its waist, on an
// angled arm with a strut from a wall plate; dull coals heaped in it, a drip pan under to catch the ash. Flames ~82 over the floor.
const wallBrazier = (img) => { rc(img, 1, 12, 4, 28, I[2]); vl(img, 4, 12, 28, I[3]); hl(img, 1, 12, 4, I[4]); hl(img, 1, 39, 4, I[1]); rivet(img, 1, 15); rivet(img, 1, 34);
  rod(img, 5, 30, 18, 26, I, 3, 2); rod(img, 5, 38, 17, 28, I, 2, 2);
  const cx = 20, top = 8; for (let k = 0; k < 6; k++) { const u = (k + 0.5) / 6 - 0.5; for (let y = top; y < 25; y++) { const t = (y - top) / 17, bow = Math.sin(t * Math.PI * 0.9 + 0.3) * 4 * Math.sign(u) * Math.min(1, Math.abs(u) * 3), x = Math.round(cx + u * 13 * (1 - t * 0.55) + bow * 0.5);
      img.px(x, y, u > 0.1 ? I[4] : u < -0.1 ? I[2] : I[3]); }
    if (Math.abs(u) > 0.2) { const s = Math.sign(u), x0 = Math.round(cx + u * 13 + s); img.px(x0, top - 1, I[3]); img.px(x0 + s, top - 2, s > 0 ? I[4] : I[2]); img.px(x0 + s, top - 3, I[3]); } }
  for (let x = 12; x < 29; x++) if (img.a(x, 15) || (x > 13 && x < 27)) { img.px(x, 15, x > cx ? I[4] : I[2]); img.px(x, 16, I[1]); }
  rc(img, 16, 25, 9, 2, I[2]); hl(img, 16, 25, 9, I[3]); img.px(24, 25, I[4]);
  hl(img, 14, 28, 13, I[2]); hl(img, 14, 29, 13, I[1]); img.px(14, 27, I[3]); img.px(26, 27, I[4]); hl(img, 16, 28, 9, EA[2]);
  const f = coals(img, cx, top + 1, 14); return [[f[0] - 3, f[1]], [f[0] + 1, f[1] - 1], [f[0] + 4, f[1]]]; };

// ---------------------------------------------------------------- storm_lantern_crook (40 x 104)
// A guard's storm lantern on a crook: a tarred timber pole bent over at the head (a natural crook, lashed and spiked), stepped in a cairn
// of basalt; from an iron hook on its crook the lantern hangs on a short chain: a vented conical hood, horn panes glowing a dull amber
// between iron frames, a drip cup under. Flame ~78 over the floor; the Barbican's iron crook-post this is not.
const lanternCrook = (img) => { const foot = 103, px = 8;
  timber(img, px, 18, 5, foot - 24, { vert: true, seed: 21, b: 2 });
  // the crook: the pole bending over to the right at its head, drawn as stacked laid segments
  const arc = [[8, 18], [9, 14], [11, 11], [14, 9], [18, 8], [22, 8], [25, 9], [27, 11], [28, 13]];
  for (let k = 0; k < arc.length - 1; k++) { const [x0, y0] = arc[k], [x1, y1] = arc[k + 1]; for (let s = 0; s <= 6; s++) { const x = Math.round(x0 + (x1 - x0) * s / 6), y = Math.round(y0 + (y1 - y0) * s / 6);
      for (let j = 0; j < 4; j++) img.px(x + (k < 3 ? j : 0), y + (k < 3 ? 0 : j), WD[j === 0 ? 3 : j === 3 ? 1 : 2]); } }
  img.px(28, 16, WD[1]); img.px(29, 15, WD[2]); img.px(29, 14, WD[3]);
  for (const y of [22, 40]) { hl(img, px - 1, y, 7, RB_(2)); hl(img, px - 1, y + 1, 7, RB_(1)); }
  // the hook and chain
  img.px(26, 15, I[3]); img.px(26, 16, I[2]); chain(img, 26, 17, 24, { s: 4 });
  // the lantern: hood, frame, horn panes, cup
  const lx = 26, ly = 25; for (let j = 0; j < 5; j++) { const w = 2 + j * 2; for (let i = 0; i < w; i++) img.px(lx - (w >> 1) + i + 1, ly + j, j === 4 ? I[1] : i >= w - 2 ? I[4] : i < 1 ? I[2] : I[3]); }
  img.px(lx - 1, ly + 2, DP[0]); img.px(lx + 2, ly + 2, DP[0]);
  for (let j = 0; j < 12; j++) for (let i = 0; i < 10; i++) { const x = lx - 4 + i, y = ly + 5 + j, frame = i === 0 || i === 9 || i === 4 || i === 5 || j === 0 || j === 11; img.px(x, y, frame ? (i >= 8 ? I[3] : i === 5 ? I[3] : I[2]) : j < 3 ? LS_[4] : j > 8 ? LS_[3] : (i === 2 || i === 7) && j > 3 && j < 8 ? LS_[6] : LS_[5]); }
  rc(img, lx - 2, ly + 17, 6, 2, I[2]); hl(img, lx - 2, ly + 17, 6, I[3]); img.px(lx + 3, ly + 17, I[4]); hl(img, lx - 1, ly + 19, 4, I[1]);
  // the cairn
  stone(img, 1, foot - 9, 12, 9, { R: BAS, b: 3, seed: 41 }); stone(img, 13, foot - 7, 9, 7, { R: CYC, b: 3, seed: 42 }); stone(img, 4, foot - 15, 8, 7, { R: CYC, b: 2, seed: 43 }); stone(img, 11, foot - 13, 6, 6, { R: BAS, b: 4, seed: 44 });
  return [[lx, ly + 10]]; };
const RB_ = (t) => Z.ragB[t], LS_ = E.lampstone;

export const ITEMS = [
  ex('ex_basalt_prism', 'A basalt prism standing free where the road was cut past it: cross-jointed, its head broken off in a step with rime in the break, a fallen drum in the scree', 'floor', 30, 125, basaltPrism),
  ex('ex_cyclopean_pier', 'A cyclopean pier battered in as it rises, on two basalt slabs, an overhanging rock-faced capstone, an iron tethering ring on a staple', 'floor', 46, 113, cyclopeanPier),
  ex('ex_banner_pole', 'A banner pole stepped in a cairn and wedged, banded in iron, a crossbar with the horns for finial and a swallow-tailed red gonfalon with the mark, its tails at 88', 'floor', 36, 128, bannerPole),
  ex('ex_gallery_post', 'A crossbow-gallery post on a basalt pad, strapped in iron, a bolster with horn-curled ends on knee braces, a strap cradle of dull coals on an arm (flames at 84)', 'floor', 42, 122, galleryPost),
  ex('ex_wall_brazier', 'A guard brazier on a wall bracket: a round-bellied cresset of bars curling out like the horns, on an arm and strut, dull coals, a drip pan (flames ~82)', 'wall', 34, 42, wallBrazier),
  ex('ex_storm_lantern_crook', 'A storm lantern on a timber crook stepped in a cairn: a vented hood, dull amber horn panes in iron frames, hung on a chain from the crook\'s hook (flame ~78)', 'floor', 40, 104, lanternCrook),
];

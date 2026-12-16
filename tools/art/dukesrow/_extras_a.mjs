// DUKES' ROW EXTRAS ROSTER (23). Sizes in px as baked. Everything here is gilded, clipped, painted or polished, and a little neglected now.
// decals (_extras_a, 10; stains and damp take no outline: they are on the wall, not objects):
//   ex_moss_gilt         wall   38x12  a length of gilt bead-and-fillet with moss cushions in its hollows, the gilt worn to the red bole there
//   ex_peel_stucco       wall   40x30  honey stucco fallen away: narrow warm garden brick in lime, the broken stucco's lit lower lip, a curled flake
//   ex_balcony_stain     wall   48x22  the drip line under a balcony: a darkened wash, its head darkest, three broad runs that end square
//   ex_faded_quoin       wall   24x82  painted quoins on stucco (long and short in turn, ruled joints), faded and flaking to the stucco
//   ex_gilt_wear         wall   44x6   a gilt fillet worn in runs: gilt, the red bole under it, the stucco where both are gone
//   ex_soot_lamp         wall   22x36  the soot plume a coach lamp's chimney leaves on stucco: narrow and black at its foot, widening and fading up
//   ex_crack_cartouche   wall   30x36  a stucco cartouche (an oval shield in C-scrolls under a shell), a crack through it and a lost chip
//   ex_damp_tide         floor  64x20  rising damp at a wall's foot: a wavy tide line crusted with salt, dark and greened below
//   ex_leaf_litter       floor  46x8   a drift of fallen lime and pear leaves banked against a wall foot (browns and dull greens, no gold)
//   ex_clipping_scatter  floor  42x7   yew and box clippings dropped on the gravel: sprigs, pale cut ends
// trims (_extras_b, 6): ex_door_pediment | ex_gilt_string | ex_balustrade_end | ex_pineapple_cap | ex_boiserie_dado | ex_coach_keystone
// columns (_extras_c, 5, at floor, 112..128): ex_vermic_pier | ex_corinth_pilaster | ex_treillage_column | ex_lamp_column (flames) | ex_banded_column
// lights (_extras_c, 2, { img, flames }): ex_candle_sconce | ex_lantern_crook
import { D, STONE, GILT_TOP, SETTLE_PEEL, blob, streak, Img, H, idx, lerp, LS, CR, LM, GILT, BOLE, GD, FS, FC, GR, LF, HL, DP, BN, WD, RB, BK, ST, DT, YEW, BOX, EA, hl, vl, rc, over, line, mould, giltStroke, cscroll, shell, clippings } from './_extras_kit.mjs';

// ---- moss in gilt: a bead-and-fillet length (gilt over the bole), flat moss cushions hugging it where water sits, worn to the bole under them
const mossGilt = (img) => { mould(img, 1, 4, 36, 'GBg', LS, 4, { ph: 1 }); hl(img, 1, 7, 36, GILT[0]);
  for (const [x, w] of [[5, 7], [20, 9], [31, 4]]) for (let i = 0; i < w; i++) { img.px(x + i, 4, BOLE[1]); img.px(x + i, 5, BOLE[0]); }
  for (const [x, w, h, d] of [[4, 9, 2, 3], [19, 11, 3, 4], [30, 6, 2, 2]]) { for (let i = 0; i < w; i++) { const e = Math.min(i, w - 1 - i), hh = e === 0 ? 1 : h, dd = e === 0 ? 1 : d - (e === 1 ? 1 : 0);
      for (let j = 0; j < hh; j++) img.px(x + i, 4 - j, j === hh - 1 ? (i > w / 2 ? GR[4] : GR[3]) : GR[2]);
      for (let j = 0; j < dd; j++) img.px(x + i, 5 + j, j === dd - 1 ? LF[3] : (i + j) % 3 ? GR[2] : GR[3]); } } };

// ---- peeling stucco: the hole's ragged outline in 2 px steps; brick inside (narrow, 3 px courses, lime joints), the upper edge's shadow on the
// brick, the broken stucco lip lit along the bottom of the hole, a curled flake hanging off the top edge
const peel = (img) => { const inside = new Uint8Array(40 * 30);
  blob(img, 20, 15, 16, 11, 7, (x, y) => { inside[y * 40 + x] = 1; }, 0.35);
  blob(img, 20, 15, 19, 14, 7, (x, y) => { if (!inside[y * 40 + x]) img.px(x, y, idx(LS, 4 + (H(x >> 2, y >> 2, 3) > 0.7 ? 1 : 0))); }, 0.25);
  for (let y = 0; y < 30; y++) for (let x = 0; x < 40; x++) { if (!inside[y * 40 + x]) continue; const c = Math.floor(y / 4), jy = y % 4, off = (c % 2) * 5, jx = (x + off) % 10, r = H(Math.floor((x + off) / 10), c, 5);
    let col = jy === 3 || jx === 0 ? LM[1] : idx(FC, 2 + (r > 0.66 ? 1 : r < 0.25 ? -1 : 0) + (jy === 0 ? 1 : 0)); if (!inside[(y - 1) * 40 + x] || !inside[(y - 2) * 40 + x]) col = jy === 3 || jx === 0 ? LM[0] : FC[1];
    img.px(x, y, col); if (inside[y * 40 + x] && !inside[(y + 1) * 40 + x]) img.px(x, y + 1, LS[6]); }
  for (let y = 1; y < 29; y++) for (let x = 1; x < 39; x++) if (!inside[y * 40 + x] && inside[(y - 1) * 40 + x] && img.a(x, y)) img.px(x, y, LS[6]);
  for (let y = 1; y < 29; y++) for (let x = 1; x < 39; x++) if (!inside[y * 40 + x] && inside[y * 40 + x - 1] && img.a(x, y) && img.get(x, y) !== LS[6]) img.px(x, y, LS[5]);
  for (const [x, y] of [[24, 6], [25, 6], [25, 7], [26, 8], [26, 9]]) img.px(x, y, LS[5]); img.px(27, 9, LS[3]); img.px(24, 7, LS[3]); };

// ---- the stain under a balcony: the drip line (a band darkened, greened at its head) and runs of even width that end square, a step under
// the stucco (never tapering to points: under a ledge a point reads as a spike)
const balcony = (img) => { const R = LS;
  // the wash: the drip line darkest along its head, its lower edge in broad steps; three wide runs below where the drips gather, ending square
  for (let x = 0; x < 48; x++) { const d = 6 + Math.round(1.5 * Math.sin(x * 0.21 + 1) + (H(x >> 3, 1, 4) > 0.5 ? 1 : 0)); for (let y = 0; y < d; y++) img.px(x, y, y < 2 ? R[2] : R[3]); }
  for (const [x, l, w] of [[4, 9, 7], [19, 15, 8], [36, 11, 6]]) for (let j = 0; j < l; j++) for (let i = 0; i < w; i++) { if (j >= l - 3 && (i === 0 || i === w - 1)) continue; img.px(x + i, 6 + j, R[3]); }
};

// ---- painted quoins, faded: alternate long (24) and short (16) blocks in a paler wash with ruled joints, the wash flaked off in patches
const quoin = (img) => { const R = CR;
  for (let k = 0; k < 6; k++) { const long = k % 2 === 0, w = long ? 24 : 16, y0 = k * 14;
    for (let j = 0; j < 13; j++) for (let i = 0; i < w; i++) { const fl = H((i + 2) >> 2, (j + y0 + 1) >> 1, 9 + k), edge = j === 0 || i === w - 1, worn = fl > 0.78 && j > 1 && j < 12 && i < w - 2;
      img.px(i, y0 + j, worn ? LS[4] : idx(R, edge ? 2 : 1 + (j < 2 ? 1 : 0))); }
    for (let i = 0; i < w; i++) img.px(i, y0 + 13, LS[3]); vl(img, w, y0, 13, LS[3]); } };

// ---- gilt fleck wear: a 2-row gilt fillet worn in runs to the bole and, here and there, to the stucco
const giltWear = (img) => { let x = 0, k = 0; while (x < 44) { const len = 2 + Math.floor(H(k, 3, 1) * 6), kind = k % 3 === 0 ? 0 : H(k, 4, 2) > 0.6 ? 2 : 1;
    for (let i = 0; i < len && x + i < 44; i++) { const c0 = kind === 0 ? GILT[i === len - 1 ? 3 : 2] : kind === 1 ? BOLE[1] : LS[4], c1 = kind === 0 ? GILT[1] : kind === 1 ? BOLE[0] : LS[3]; img.px(x + i, 0, c0); img.px(x + i, 1, c1); }
    if (kind === 1 && H(k, 6, 3) > 0.5) { img.px(x + 1, 2, BOLE[0]); img.px(x + 2, 2, BOLE[0]); } x += len; k++; } };

// ---- soot over a coach lamp: a plume of darkened stucco, darkest and narrow at its foot over the chimney, widening and paling as it climbs;
// its edges stepped in 2 px (a soot fan is a stain, not an object: no outline)
const soot = (img) => { for (let y = 0; y < 36; y++) { const up = 35 - y, t = up / 35, hw = 2.5 + 7.5 * Math.pow(t, 0.6) * (0.85 + 0.15 * Math.sin(y * 0.3)), lean = Math.round(Math.sin(y * 0.12) * 1.5);
    for (let x = Math.round(11 - hw + lean); x < Math.round(11 + hw + lean); x++) { const e = Math.abs(x + 0.5 - 11 - lean) / hw; let lvl = (t < 0.3 ? 0 : t < 0.65 ? 1 : 2) + (e > 0.66 ? 1 : 0); if (lvl > 2) { if ((x >> 1) % 2 === (y >> 1) % 2) continue; lvl = 2; } img.px(x, y, [LS[1], LS[2], LS[3]][lvl]); } } };

// ---- a cracked cartouche: a stucco tablet whose head and foot are rolled into scrolls (each a lit roll with a spiral end), concave ears at its
// sides, a shell over it; a crack runs through it all and a chip is gone at the lower left, showing the brick
const cartouche = (img) => { const x0 = 5, x1 = 25, y0 = 10, y1 = 31;
  for (let y = y0; y <= y1; y++) for (let x = x0; x < x1; x++) { const ear = (y - y0 > 4 && y1 - y > 4) && (x === x0 || x === x1 - 1) && (y - y0) % 7 < 3; if (ear) continue; const rim = x <= x0 + 1 || x >= x1 - 2; img.px(x, y, idx(LS, rim ? (x >= x1 - 2 ? 5 : 2) : 3 + (x > (x0 + x1) / 2 + 3 ? 1 : 0))); }
  for (let x = x0 + 2; x < x1 - 2; x++) img.px(x, y0 + 3, LS[2]);
  for (const [yy, top] of [[y0, true], [y1 - 2, false]]) { for (let x = x0 - 2; x < x1 + 2; x++) { img.px(x, yy, LS[top ? 6 : 5]); img.px(x, yy + 1, LS[4]); img.px(x, yy + 2, LS[2]); }
    for (const [ex, d] of [[x0 - 3, -1], [x1 + 2, 1]]) { rc(img, ex - (d < 0 ? 0 : 1), yy, 2, 3, LS[d > 0 ? 5 : 3]); img.px(ex + (d > 0 ? 0 : 1), yy + 1, LS[1]); } }
  shell(img, 15, y0, 13, 9, LS, 4);
  const cr = [[18, y0 - 6], [16, y0 - 1], [17, y0 + 4], [14, y0 + 9], [15, y0 + 13], [12, y0 + 17], [13, y1 + 1]];
  for (let k = 0; k + 1 < cr.length; k++) line(img, cr[k][0], cr[k][1], cr[k + 1][0], cr[k + 1][1], LS[1]);
  for (let k = 1; k + 1 < cr.length; k += 2) img.px(cr[k][0] + 1, cr[k][1], LS[6]);
  for (let y = y1 - 7; y < y1 - 1; y++) for (let x = x0; x < x0 + 6; x++) if (x - x0 + (y - y1 + 7) < 6 && img.a(x, y)) img.px(x, y, (y === y1 - 7 || x === x0) ? FC[1] : FC[2]); };

// ---- rising damp: a gently waving tide line (a pale salt crust in short runs along its crest), the stucco a step darker below, two steps and
// greened at the foot (a stain: no outline, so it sits in whatever wall it is laid on)
const damp = (img) => { for (let x = 0; x < 64; x++) { const end = Math.min(x, 63 - x), top = Math.round(7 + 1.6 * Math.sin(x * 0.15) + 1.2 * Math.sin(x * 0.41 + 1) + (end < 8 ? (8 - end) * 0.7 : 0));
    for (let y = top; y < 20; y++) { const d = y - top; img.px(x, y, d === 0 ? ((x >> 1) % 3 === 1 ? LS[3] : LS[5]) : y > 16 ? (((x >> 2) + (y >> 1)) % 4 === 0 ? GR[1] : LS[2]) : (H(x >> 2, y >> 1, 5) > 0.88 ? LS[2] : LS[3])); } } };

// ---- leaf litter: lime leaves (little hearts, 3 x 3) and narrow pear leaves (5 x 2) heaped against the wall foot at the left, thinning out
const LEAVES = [[RB[3], RB[2]], [WD[3], WD[2]], [GR[2], LF[3]], [WD[4], WD[3]], [RB[2], RB[1]]];
const litter = (img) => { for (let k = 0; k < 46; k++) { const t = H(k, 1, 1), x = Math.round(Math.pow(t, 1.4) * 42), hgt = Math.max(1, Math.round(6 * (1 - x / 46))), y = 7 - Math.floor(H(k, 1, 2) * hgt), [a, b] = LEAVES[k % LEAVES.length];
    if (k % 3) { img.px(x, y - 1, a); img.px(x + 2, y - 1, a); img.px(x, y, b); img.px(x + 1, y, a); img.px(x + 2, y, b); img.px(x + 1, y + 1 > 7 ? 7 : y + 1, b); }
    else { hl(img, x, y, 4, a); img.px(x + 4, y - 1, a); hl(img, x + 1, y + 1 > 7 ? 7 : y + 1, 3, b); } } };

// ---- clippings on the gravel: sprigs every way, the cut ends pale; heavier at the left where the barrow stood
const scatter = (img) => { clippings(img, 0, 42, 6, 4, YEW, 23, 26); clippings(img, 4, 30, 6, 3, BOX, 29, 12); };

export const ITEMS = [
  D('ex_moss_gilt', 'moss in a gilt bead moulding', 'wall', 38, 12, mossGilt),
  D('ex_peel_stucco', 'peeling honey stucco over garden brick', 'wall', 40, 30, peel, { ol: false, settle: SETTLE_PEEL }),
  D('ex_balcony_stain', 'water stain under a balcony', 'wall', 48, 24, balcony, { ol: false }),
  D('ex_faded_quoin', 'faded painted quoins on stucco', 'wall', 26, 84, quoin, { ol: false, settle: [[CR, LS, 2]] }),
  D('ex_gilt_wear', 'gilt fillet worn to the bole', 'wall', 44, 3, giltWear, { ol: false, settle: [[GILT, GILT, 1]] }),
  D('ex_soot_lamp', 'soot plume over a coach lamp', 'wall', 22, 36, soot, { ol: false }),
  D('ex_crack_cartouche', 'cracked stucco cartouche', 'wall', 30, 36, cartouche, { settle: STONE }),
  D('ex_damp_tide', 'rising damp tide on stucco', 'floor', 64, 20, damp, { ol: false }),
  D('ex_leaf_litter', 'lime and pear leaf litter drift', 'floor', 46, 8, litter),
  D('ex_clipping_scatter', 'yew and box clippings on gravel', 'floor', 42, 7, scatter),
];

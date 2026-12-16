// MAGES' RISE, LARGE SHOWPIECES (9) and EXTRAS (23): roster. Sizes in px as baked (cropped, about); Straker is 64 tall, a tile 16.
// Large (scenery format; every mechanism works; no piece carries a patch of wall behind it):
//  _large_a lg_glyph_circle    214x100 the glyph circle: a round two-step dais of ward-stone, brass rings let into both nosings, a glowing
//                                       glyph band on its riser; four ward-stones round it seen side-on (a slant-topped menhir, a squat
//                                       stone with a crystal set in a brass socket and the Duke's padlocked chain round it, a needle with a
//                                       brass pyramidion set back a step darker, a holed stone), constellations of ward-nails, crystal at its foot
//  _large_a lg_ward_bell_frame 138x104 a ward-bell frame: oak posts on ablaq footings, an iron-strapped head beam under a lozenge-slate pent,
//                                       three tuned bronze bells dead-hung by crown staples, each struck by a bell-crank hammer whose rope runs
//                                       down through a chiming rail at the belt to a royal-blue sally
//  _large_a lg_scrying_basin   86x104  a scrying basin: a broad stone bowl (rim 36) with a glyph frieze and a brass lip, water level 1 px under
//                                       it, on a banded baluster and a two-step round plinth; a wrought-iron crook over it lets a crystal
//                                       plumb down on a fine chain; a brass ewer on the step
//  _large_a lg_chained_grimoire 76x100 a stone lectern (desk slope 35..41) with a closed grimoire on it, chained to the lectern by its own
//                                       iron chain and sealed by the Duke's ochre chain and padlock; a brass lamp standard with a ward-lamp (flame 78)
//  _large_a lg_crystal_pylon   64x160  a crystal pylon: one violet hexagonal prism, bound by three brass ward-collars, gripped at its foot by
//                                       four brass claws in a carved ablaq plinth with a glyph panel; younger crystals breaking from its foot
//  _large_b lg_ward_gate       124x136 the sealed ward-gate: ablaq piers and an ablaq arch of alternating voussoirs round a dark 56 x 100
//                                       opening, a glyph keystone with nails; the Duke's ochre chains crossed over it from staples in the
//                                       jambs to a great padlock (frame and chain, no leaf)
//  _large_b lg_mage_bench      156x92  a ward-cutter's bench (top 36): a leg vice gripping a crystal, a rack of brass-faced glyph stamps and a
//                                       mallet, wands in a holed block, dividers on the back rail, an uncut ward-stone blank on the shelf below
//  _large_b lg_summoning_brazier 72x100 a summoning brazier: a broad bronze fire-bowl with ring handles and four horns on a glyph-banded
//                                       pedestal and claw feet on a round step; spent crystal and coal in the bowl under dim cold-blue
//                                       tongues (flames over 60)
//  _large_b lg_staff_rack      124x92  a staff rack and robe stand: an oak rack (holed foot trough, notched rail) of five staves 60..72 with
//                                       different heads (crystal, brass rings, a fork, a ward-bell, a knotted root), and a yoke stand with a
//                                       royal-blue robe hung by its shoulders, hood down its back (no figure)
// Extras: rosters in _extras_a.mjs.
import { mk, lg, Img, Shape, H, cl, idx, lerp, cylTone, PL, ST, DP, IR, GD, BZ, GV, GL, IC, WD, BK, MS, MO, WT, RB, OC, OK, OL,
  hl, vl, rc, over, line, lineO, along, sag, courses, PALE, DARK, ABLAQ, up1, dn1, drum, block, lathe, GLYPHS, RUNES, cutGlyph, glyphColumn, glyphRow,
  nail, constellation, crystal, cluster, rock, bell, chain, dukeChain, padlock, blueFire, embers, oak, beam, rod, strap, cloth, wardLamp, steps } from './_large_kit.mjs';

// ---------------------------------------------------------------- a dressed standing stone from an outline polygon
// The stone's vertical arrises are chamfered: a west face band (-1), the front (b), an east face band (+1) with a lit arris; its top edges
// take +2 where they face up or up-east, +1 where they face up-west; o.rough nibbles 1..2 px clusters off its edges; fracture lines.
function stone(img, pts, o = {}) { const R = o.R || PL, b = o.b ?? 4, seed = o.seed ?? 1, sh = new Shape(img.w, img.h); sh.poly(pts, 1);
  if (o.rough) for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!sh.get(x, y)) continue; const edge = !sh.get(x - 1, y) || !sh.get(x + 1, y); if (edge && H(x >> 1, y >> 1, seed + 11) < o.rough && y < (o.roughBelow ?? 9999)) sh.m[y * img.w + x] = 0; }
  for (let y = 0; y < img.h; y++) { let x = 0; while (x < img.w) { if (!sh.get(x, y)) { x++; continue; } let e = x; while (e < img.w && sh.get(e, y)) e++; const n = e - x, cw = Math.max(1, Math.round(n * (o.cham ?? 0.16)));
    for (let i = x; i < e; i++) { const k = i - x; let t = b; if (k < cw) t -= 1; else if (k >= n - cw) t += 1; if (k === n - cw && n > 6) t += 1;
      const top = !sh.get(i, y - 1); if (top) { const lUp = sh.get(i - 1, y - 1), rUp = sh.get(i + 1, y - 1); t = rUp && !lUp ? b : lUp && !rUp ? b + 2 : b + 2; if (!sh.get(i, y - 1) && !sh.get(i + 1, y) && k >= n - cw) t = b + 2; }
      else if (!sh.get(i, y - 2) && o.cap !== false) t = Math.max(t, b + 1);
      if (!sh.get(i, y + 1)) t -= 1;
      img.px(i, y, idx(R, t)); } x = e; } }
  // weathering: pits (a 2 x 1 hollow with a lit lip under it) and rain runs down from the top edges (1 px wide, 4..9 long, a step dark)
  const ys = img.h; for (let y = 1; y < ys - 2; y++) for (let x = 1; x < img.w - 2; x++) { if (!sh.get(x, y) || !sh.get(x + 1, y) || !sh.get(x, y + 1) || !sh.get(x - 1, y)) continue; const hv = H(x, y, seed + 21);
    if (hv < (o.pits ?? 0.012)) { img.px(x, y, idx(R, b - 2)); img.px(x + 1, y, idx(R, b - 1)); img.px(x, y + 1, idx(R, b + 1)); img.px(x + 1, y + 1, idx(R, b + 1)); } }
  for (let x = 0; x < img.w; x++) { let y = 0; while (y < img.h && !sh.get(x, y)) y++; if (y >= img.h || H(x, 3, seed + 31) > (o.runs ?? 0.28)) continue; const len = 4 + Math.floor(H(x, 4, seed + 31) * 6); if (!sh.get(x - 1, y + 2) || !sh.get(x + 1, y + 2)) continue;
    for (let j = 2; j < 2 + len; j++) if (sh.get(x, y + j)) img.px(x, y + j, dn1(img.get(x, y + j))); }
  // fracture lines: short dark runs with a lit lip east of them
  for (const [fx, fy, len, dir] of o.cracks || []) for (let s = 0; s < len; s++) { const X = fx + Math.round(s * dir * 0.5), Y = fy + s; if (sh.get(X, Y)) { img.px(X, Y, idx(R, b - 2)); if (sh.get(X + 1, Y)) img.px(X + 1, Y, idx(R, b + 1)); } }
  return sh; }
// a brass collar round a stone (a band seen side-on, round), with nail heads
function collar(img, x, y, w, h = 3) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = 2 + cylTone((i + 0.5) / w) * 0.5; if (j === 0) t += 1; if (j === h - 1) t -= 1; img.px(x + i, y + j, idx(GD, Math.round(t))); } for (let i = 2; i < w - 2; i += 5) { img.px(x + i, y + (h >> 1), GD[4]); } }

// ================================================================ 1 the glyph circle
const glyphCircle = () => mk(218, 104, (img) => { const F = 102, cx = 109;
  // ---- the dais: a round drum of two steps, blocks whose joints crowd toward the limbs (they wrap the round)
  const step = (w, h, yb, b, seed) => { const x0 = Math.round(cx - w / 2), J = []; for (let k = -8; k <= 8; k++) { const X = Math.round(cx + Math.sin((k + (seed % 2) * 0.5) / 8.4 * Math.PI / 2) * w / 2); if (X > x0 + 1 && X < x0 + w - 2) J.push(X); }
    J.sort((a, c) => a - c); const edges = [x0, ...J, x0 + w];
    for (let q = 0; q + 1 < edges.length; q++) { const a = edges[q], z = edges[q + 1], u = ((a + z) / 2 - x0) / w, t0 = b + (u < 0.06 ? -2 : u < 0.2 ? -1 : u < 0.6 ? 0 : u < 0.94 ? 1 : 0);
      for (let X = a; X < z; X++) for (let j = 0; j < h; j++) { let t = t0; if (j === 0) t += 2; else if (j === h - 1) t -= 1; else if (X === z - 1 && u > 0.5) t += 1; img.px(X, yb - h + 1 + j, (X === a && q > 0 && j > 1 && j < h - 1) ? PL[1] : idx(PL, t)); } }
    return x0; };
  const x1 = step(208, 8, F, 3, 1), x2 = step(176, 9, F - 8, 3, 2);
  // brass rings let into both nosings (a band on the round, its top lit), and a glyph band on the upper riser glowing faint violet
  for (const [x0, w, y] of [[x1, 208, F - 7], [x2, 176, F - 16]]) for (let i = 1; i < w - 1; i++) { const u = (i + 0.5) / w, t = 2 + (cylTone(u) > 0 ? 1 : cylTone(u) < -1 ? -1 : 0); img.px(x0 + i, y + 1, GD[t]); img.px(x0 + i, y + 2, GD[Math.max(0, t - 2)]); }
  for (let k = 0; k < 15; k++) { const s = (k - 7) / 7.8, X = Math.round(cx + Math.sin(s * Math.PI / 2) * 76) - 1; if (Math.abs(s) > 0.92) continue; cutGlyph(img, X, F - 13, RUNES[k % RUNES.length], { glow: 2, R: PL, hotP: 0.12, seed: k }); }
  for (let k = 0; k < 18; k++) { const s = (k - 8.5) / 9.4, X = Math.round(cx + Math.sin(s * Math.PI / 2) * 96); if (H(k, 2, 7) < 0.3) continue; nail(img, X, F - 3); }
  const yT = F - 16;                                                    // the top of the upper step: the stones stand on it
  // ---- stone A, far west and a little behind: a tall menhir tapering, its top cut on a slant rising east
  { const x = cx - 84; const sh = stone(img, [[x - 9, yT], [x - 7, yT - 60], [x - 6, yT - 72], [x + 5, yT - 80], [x + 8, yT - 66], [x + 9, yT]], { b: 3, seed: 3, rough: 0.12, cracks: [[x - 3, yT - 30, 6, 1]] });
    collar(img, x - 8, yT - 52, 18); collar(img, x - 9, yT - 14, 19);
    glyphColumn(img, x - 2, yT - 46, 4, { glow: 2, start: 2, gap: 2, seed: 4 });
    constellation(img, [[x - 6, yT - 64], [x + 3, yT - 70], [x + 5, yT - 60]], { etch: PL[1] }); }
  // ---- stone C, set back a step darker: a needle with a brass pyramidion, three collars
  { const x = cx + 26; stone(img, [[x - 6, yT], [x - 4, yT - 82], [x + 4, yT - 82], [x + 6, yT]], { b: 3, R: PL, seed: 5, cham: 0.22, cracks: [[x + 1, yT - 20, 5, 0]] });
    for (let j = 0; j < 8; j++) { const hw = 4 - j * 0.5; for (let i = Math.round(-hw); i < Math.round(hw); i++) img.px(x + i, yT - 83 - j, GD[i >= 0 ? (j < 2 ? 3 : 4) : j < 1 ? 1 : 2]); } img.px(x, yT - 91, GD[4]);
    for (const yy of [yT - 80, yT - 56, yT - 30]) collar(img, x - 5, yy, 10, 2);
    glyphColumn(img, x - 1, yT - 52, 3, { small: true, glow: 2, start: 1, gap: 3, seed: 9 }); }
  // ---- stone D, far east and a little in front: a rough holed stone (the hole goes through: the wall shows in it), its top broken off
  { const x = cx + 82; const sh = stone(img, [[x - 11, yT], [x - 12, yT - 40], [x - 10, yT - 60], [x - 6, yT - 64], [x - 3, yT - 59], [x + 2, yT - 68], [x + 7, yT - 58], [x + 10, yT - 44], [x + 11, yT]], { b: 4, seed: 7, rough: 0.2, cracks: [[x + 4, yT - 26, 7, -1]] });
    // the hole: a round eye bored through, its inner wall lit on the lower west (it faces up-east into the hole)
    for (let y = yT - 52; y <= yT - 42; y++) for (let X = x - 6; X <= x + 4; X++) { const d = Math.hypot(X + 0.5 - (x - 1), y + 0.5 - (yT - 47)); if (d < 3.6) img.px(X, y, 0); else if (d < 4.6) { const lo = (X + 0.5 - (x - 1)) * 0.6 - (y + 0.5 - (yT - 47)) * 0.8; img.px(X, y, lo < -1 ? PL[6] : lo > 1 ? PL[2] : PL[3]); } }
    glyphColumn(img, x - 3, yT - 36, 3, { glow: 2, start: 5, gap: 2, seed: 2 });
    constellation(img, [[x + 5, yT - 40], [x + 7, yT - 30], [x + 4, yT - 20], [x + 7, yT - 10]], { etch: PL[2] }); }
  // ---- stone B, west of centre and in front: a battered pedestal stone (wider at its foot) under a cap slab, a violet crystal set in a
  // brass socket on it; two turns of the Duke's chain round its waist, the ends met by a padlock at the front
  { const x = cx - 30; const sh = stone(img, [[x - 15, yT], [x - 10, yT - 32], [x + 10, yT - 32], [x + 15, yT]], { b: 4, seed: 11, cham: 0.2, cracks: [[x - 7, yT - 22, 8, 1]] });
    block(img, x - 13, yT - 37, 26, 5, PL, 4); hl(img, x - 12, yT - 33, 24, PL[1]);
    glyphRow(img, x - 7, yT - 29, 3, { small: true, glow: 3, start: 4, gap: 3, seed: 12 });
    crystal(img, x, yT - 41, 0.05, 22, 8, { R: GV, b: 2, seed: 4, tl: 7 });
    for (let i = -5; i < 5; i++) { img.px(x + i, yT - 40, GD[i > 1 ? 3 : 2]); img.px(x + i, yT - 39, GD[i > 1 ? 2 : 1]); img.px(x + i, yT - 38, GD[1]); }
    for (const px of [-5, 4]) { img.px(x + px, yT - 43, GD[px > 0 ? 3 : 2]); img.px(x + px, yT - 42, GD[2]); img.px(x + px, yT - 41, GD[2]); }
    const inS = (X, Y) => !!sh.get(X, Y) || !!sh.get(X - 1, Y) || !!sh.get(X + 1, Y);
    dukeChain(img, [[x - 16, yT - 22], [x - 6, yT - 17], [x - 1, yT - 15]], { clip: inS }); dukeChain(img, [[x + 16, yT - 21], [x + 7, yT - 16], [x + 3, yT - 14]], { clip: inS });
    dukeChain(img, [[x - 17, yT - 9], [x - 2, yT - 5], [x + 17, yT - 8]], { clip: inS });
    padlock(img, x - 3, yT - 17, 1); }
  // ---- crystal breaking out of the rock at the dais foot, east
  rock(img, cx + 92, F, 16, 6, { seed: 3, b: 2 }); cluster(img, cx + 100, F - 3, [[-3, 12, 5, -0.35], [1, 17, 6, 0.08], [5, 9, 4, 0.5]], { R: GV, seed: 2 });
  return []; });

export const ITEMS = [
  lg('lg_glyph_circle', 'The glyph circle: a round two-step dais of ward-stone with brass rings let into both nosings and a faint violet glyph band on its riser; four ward-stones round it seen side-on (a slant-topped menhir, a squat stone with a crystal in a brass socket bound by the Duke\'s padlocked chain, a needle with a brass pyramidion set back a step darker, a holed stone); nail constellations; crystal at its foot', 'floor', glyphCircle),
];

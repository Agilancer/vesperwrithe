// The Ossuary Catacombs EXTRAS ROSTER (23; the LARGE builder's). Sizes are the canvas, w x h px. Everything here is underground: tufa, lime,
// lamp soot and oil, fresco, bone. Decals carry no outline; trims, columns and lights carry the dirt-dark selective outline.
// decals, 10 (_extras_a):
//   ex_soot_licks     wall  40x46  an open fan of lamp soot: a flat smudged base, darkest there, widening and breaking upward into tongues
//   ex_pilgrim_marks  wall  46x26  pilgrims' signs cut in the tufa: an anchor, a palm, two crosses, a fish, worn strokes (no letters, no tally)
//   ex_lime_seep      wall  28x50  flowstone: lime seeped from a crack and hung in lobes, rippled, each lobe drawn to a drip
//   ex_fresco_flake   wall  40x34  a flake of fresco left on the tufa: a red and green panel corner, a flowering spray, losses to the rock
//   ex_tufa_crumble   floor 44x8   tufa crumbs and grit fallen at a wall foot: angular lumps, a low fan of dust
//   ex_mortar_patch   wall  34x28  a hole stopped with lime mortar: the grey skin proud of the rock, trowel sweeps, tile shards pressed in
//   ex_root_crack     wall  36x48  a crack down the tufa with roots from the garden above grown through it: forking, tapering to pale tips
//   ex_drag_marks     floor 46x8   two grooves dragged through the floor dust by a chest or a coffin, the dust ridged and heaped at the end
//   ex_salt_bloom     wall  36x30  a damp patch with its tide line crusted in salt-petre, fuzzy white clusters along the drying edge
//   ex_tabula_ghost   wall  46x26  a painted tabula ansata faded on its whitewash: the red frame with its ears, the ghosts of lines in it
// trims, 6 (_extras_b): ex_bone_arch_door (tufa jambs with bone-end panels, an arch ring of bone ends and a band of skulls round a
//   42 x 72 opening, frame only), ex_skull_cornice, ex_cable_course (a carved tufa rope moulding), ex_bench_end (a rock-cut banquet bench
//   end with a scrolled arm), ex_bone_newel (a newel of femur-end courses on a tufa base), ex_relieving_lintel (a tufa lintel, its soffit
//   anchored at 72 over a doorway, under a segmental relieving arch of radial bone ends)
// columns, 5 (_extras_c, at floor, 110..128): ex_tufa_pillar (rock-cut, left standing), ex_bone_column (bone-end courses banded with
//   skulls on a tufa base), ex_fresco_pier (a plastered pier painted as marble), ex_spolia_column (a reused column, drums set off true,
//   a small Ionic capital packed with tile), ex_timber_shore (a raking shore against a wall: wall plate, two rakers, sole plate and wedges)
// lights, 2 (_extras_d, flames): ex_lamp_bracket (a clay lamp in an iron wall bracket, flame 82), ex_bone_lamp_holder (three clay lamps on a
//   long-bone arm held in iron collars, flames 78)
import { Img, ex, line, poly, blob, walkMask, hl, vl, rc, on, H, cl, idx, lump, TF, PL, DP, BK, WD, DT, FR, VG, OC, LF, CY } from './_extras_kit.mjs';

// ---- soot licks: an open fan of lamp soot on the rock: a flat smudge where the lamps stood (the bottom rows, wider than the fan), darkest
// there (deep 0..1), the fan widening as it climbs through two hard bands of a lighter plum-black and breaking at the top into tongues
// 2..4 px wide, each tapering to its own height; never a closed shape
const sootLicks = (img) => {
  const W = img.w, yb = img.h - 1, cx = W / 2, top = img.h - 3, groups = [];
  for (let x = 0; x < W;) { const w = 2 + Math.floor(H(x, 5, 1) * 3); groups.push([x, w, H(x, 5, 2)]); x += w; }
  const topOf = (x) => { const [gx, gw, hv] = groups.find(([gx0, gw0]) => x >= gx0 && x < gx0 + gw0), d = Math.abs(gx + gw / 2 - cx) / (W / 2), e = Math.abs(x + 0.5 - (gx + gw / 2));
    return Math.round(top * (1 - d * 0.45) * (0.72 + 0.28 * hv)) - (gw >= 3 ? Math.round(e * 1.4) : 0); };
  for (let x = 0; x < W; x++) { const T = topOf(x);
    for (let j = 0; j <= T; j++) { const hw = 5 + j * 0.36 + (H(j >> 1, 3, 4) - 0.5) * 1.6, dx = Math.abs(x + 0.5 - cx - j * 0.08); if (dx > hw) continue;
      const sv = (j / top) * 0.85 + (dx / hw) * 0.45; let c = sv < 0.2 ? DP[0] : sv < 0.42 ? DP[1] : sv < 0.75 ? BK[2] : BK[3]; if (j > T - 2 && c === BK[2]) c = BK[3];
      img.px(x, yb - j, c); } }
  // the flat smudge at the foot where the lamps stood, a little wider than the fan, ragged at its ends
  for (let x = 0; x < W; x++) { const d = Math.abs(x + 0.5 - cx), r = 7 + H(x >> 1, 9, 2) * 2; if (d > r) continue; img.px(x, yb, d < r - 2 ? DP[0] : DP[1]); }
};

// ---- pilgrim marks: signs cut into the tufa with a knife point: the fresh cut pale (old ones weathered a step back), a shadow pixel on its lower
// left where the lip overhangs. An anchor (the hope of the dead), a palm, two crosses of different hands, a fish, and a scatter of worn strokes at
// odd angles and lengths (cuts that say nothing: never a row of even ticks, never a letter)
const pilgrimMarks = (img) => {
  const cuts = new Img(img.w, img.h);
  const cut = (pts, c) => poly(cuts, pts, c);
  const old = TF[5], fresh = TF[6];
  // an anchor: a ring at its head, the shank, the stock across under the ring, the arms curving up into flukes
  cut([[6, 3], [7, 2], [8, 3], [7, 4]], old); cut([[7, 5], [7, 20]], old); cut([[4, 7], [10, 7]], old);
  cut([[2, 15], [3, 18], [5, 20], [7, 21], [9, 20], [11, 18], [12, 15]], old); cut([[1, 16], [2, 15], [3, 16]], old); cut([[11, 16], [12, 15], [13, 16]], old);
  // a palm: a stem, the fronds slanting up from it in pairs, the lowest pair short
  cut([[19, 24], [18, 14], [18, 4]], fresh);
  for (const [y, L] of [[6, 3], [10, 4], [14, 4], [18, 2]]) { cut([[18, y], [18 - L, y - 2]], fresh); cut([[18, y], [18 + L, y - 2]], fresh); }
  // a Latin cross, deep and fresh; a smaller cross by another hand, old, its arms uneven
  cut([[27, 3], [27, 16]], fresh); cut([[24, 6], [30, 6]], fresh);
  cut([[38, 13], [38, 20]], old); cut([[36, 15], [41, 16]], old);
  // a fish: two arcs crossing at the tail
  cut([[30, 22], [33, 19], [37, 18], [41, 20], [44, 23]], fresh); cut([[30, 19], [33, 22], [37, 23], [41, 21], [44, 18]], fresh);
  // worn strokes: a few cuts at odd angles and lengths, some crossing, half weathered away
  cut([[34, 3], [37, 8]], old); cut([[38, 4], [36, 10]], old); cut([[41, 2], [43, 4]], old); cut([[40, 8], [44, 7]], old); cut([[22, 21], [24, 24]], old);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!cuts.a(x, y)) continue; img.px(x, y, cuts.get(x, y)); if (!cuts.a(x - 1, y + 1)) img.px(x - 1, y + 1, TF[1]); }
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (cuts.a(x, y)) img.px(x, y, cuts.get(x, y));
};

// ---- lime seep: flowstone hung from a crack in lobes: each lobe a curtain fold with a dark left side, a body, a lit right edge, ripple bands
// every few rows, drawn to a point that holds a drip; the back lobes a step darker
const limeSeep = (img) => {
  poly(img, [[2, 2], [7, 1], [12, 2], [17, 1], [22, 2], [26, 1]], DT[0]); poly(img, [[3, 3], [8, 2], [12, 3], [18, 2]], DT[1]);
  const lobes = [[5, 5, 30, -1], [20, 5, 22, -1], [11, 7, 47, 0], [17, 5, 38, 0], [7, 4, 18, 0], [23, 4, 13, 0]];
  for (const [cx, w, L, d] of lobes) { const seed = cx * 7 + L;
    for (let j = 3; j <= L; j++) { const v = (j - 3) / (L - 3), hw = (w / 2) * (1 - Math.pow(v, 2.6)) + 0.4, c = cx + Math.sin(j * 0.25 + seed) * 0.8;
      const x0 = Math.round(c - hw), x1 = Math.round(c + hw) - 1; if (x1 < x0) { img.px(x0, j, PL[1]); continue; }
      const band = (Math.floor((j + seed) / 5) % 3 === 0) ? -1 : 0;
      for (let x = x0; x <= x1; x++) { let t = 2 + d + band; if (x === x0) t = 1 + d; else if (x === x1 && v < 0.75) t = 4 + d; else if (x === x1 - 1 && v < 0.35 && w > 4) t = 3 + d;
        if (j < 6) t = Math.max(t, 3 + d); img.px(x, j, idx(PL, cl(t, 1, 5))); } }
    // the drip at the point
    vl(img, Math.round(cx), L + 1, 2, PL[1]); if (d === 0) img.px(Math.round(cx), L + 2, PL[3]); }
  // the wet sheen at the top of the two front lobes (2..3 px runs, never a dot)
  for (const [x, y, n] of [[13, 5, 3], [19, 6, 3]]) vl(img, x, y, n, PL[5]);
};

// ---- fresco flake: what is left of a painted panel: plaster (a thickness, so its top and right edges catch the light and it throws a
// shadow onto the rock at its lower left), a red border and a green fillet meeting at the panel's corner, a flowering spray inside, and
// losses through to the tufa
const frescoFlake = (img) => {
  const m = new Img(img.w, img.h);
  blob(m, 21, 17, 18, 15, 4, (x, y) => m.px(x, y, PL[2]), 0.32);
  for (const [x, y, n, s] of [[30, 25, 14, 3], [7, 9, 9, 7], [24, 10, 5, 2]]) for (const k of walkMask(x, y, n, 2, s)) { const [X, Y] = k.split(',').map(Number); if (m.a(X, Y)) m.px(X, Y, 0); }
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!m.a(x, y)) continue;
    let c = y > 15 + Math.floor(H(x >> 1, 2, 3) * 4) ? PL[2] : PL[3]; if (y >= 6 && y <= 8 && x >= 6) c = FR[4]; if (x >= 6 && x <= 8 && y >= 6) c = FR[4]; if (y === 8 && x >= 8) c = FR[3]; if (x === 8 && y >= 8) c = FR[3];
    if ((y === 12 && x >= 12) || (x === 12 && y >= 12)) c = VG[1];
    if (x < 6 || y < 6) c = H(x >> 2, y >> 2, 3) > 0.6 ? PL[2] : PL[3];
    img.px(x, y, c); }
  // a festoon of leaves swung across the panel from two red ribbon knots, a pomegranate at its low point
  const spray = new Img(img.w, img.h);
  for (let x = 15; x <= 35; x++) { const yc = Math.round(15 + 7 * Math.sin(Math.PI * (x - 15) / 20));
    spray.px(x, yc - 1, (x % 3 === 0) ? VG[2] : VG[1]); spray.px(x, yc, (x % 3 === 1) ? VG[2] : VG[1]); spray.px(x, yc + 1, VG[0]); if (x % 4 === 2) spray.px(x, yc - 2, VG[1]); }
  for (const x of [15, 35]) { rc(spray, x - 1, 13, 2, 2, FR[5]); spray.px(x, 13, FR[6]); vl(spray, x - 1, 15, 5, FR[4]); vl(spray, x + 1, 15, 4, FR[5]); }
  rc(spray, 24, 23, 3, 2, FR[5]); spray.px(26, 23, FR[6]); hl(spray, 25, 25, 2, FR[4]);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (spray.a(x, y) && m.a(x, y)) img.px(x, y, spray.get(x, y));
  // the losses show the rock: tufa in the hole, dark under its upper lip
  for (let y = 1; y < img.h - 1; y++) for (let x = 1; x < img.w - 1; x++) { if (m.a(x, y)) continue; const inside = m.a(x - 3, y) && m.a(x + 3, y) && m.a(x, y - 3) && m.a(x, y + 3); if (!inside) continue;
    img.px(x, y, m.a(x, y - 1) ? TF[1] : m.a(x + 1, y) ? TF[2] : TF[3]); }
  // the plaster's edge: lit on its top and right, its shadow on the rock at the lower left
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!m.a(x, y)) continue;
    if ((!m.a(x, y - 1) || !m.a(x + 1, y)) && !(img.get(x, y) === FR[4] || img.get(x, y) === FR[3])) img.px(x, y, (!m.a(x, y - 1) && !m.a(x + 1, y)) ? PL[5] : PL[4]);
    if (!m.a(x - 1, y + 1) && x > 0 && y < img.h - 1 && !img.a(x - 1, y + 1)) img.px(x - 1, y + 1, DT[1]); }
};

// ---- tufa crumble: angular lumps with lit tops and dark feet, grit in pairs, a low fan of dust two rows deep
const tufaCrumble = (img) => {
  for (let x = 3; x < 41; x++) { const u = (x - 3) / 38, h = u < 0.15 || u > 0.85 ? 1 : 2; if (h === 2) img.px(x, 6, H(x >> 2, 1, 4) > 0.5 ? TF[3] : TF[2]); img.px(x, 7, TF[2]); }
  for (const [cx, w, h, s] of [[9, 5, 3, 1], [15, 3, 2, 2], [22, 7, 5, 3], [28, 4, 3, 4], [33, 6, 4, 5], [39, 3, 2, 6]]) lump(img, cx, 8, w, h, { seed: s, b: 4 });
  for (const [x, y] of [[5, 6], [18, 6], [25, 5], [41, 6]]) { hl(img, x, y, 2, TF[6]); hl(img, x, y + 1, 2, TF[3]); }
};

// ---- mortar patch: a hole in the rock stopped with lime mortar long ago: a rough grey skin standing proud of the tufa (lit on its top and
// right, its shadow at the lower left), trowel sweeps in it, and broken roof-tile shards and a tufa chip pressed in to bulk it
const mortarPatch = (img) => {
  const m = new Img(img.w, img.h);
  blob(m, 17, 14, 15, 12, 21, (x, y) => m.px(x, y, 0xffffffff), 0.24);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (m.a(x, y)) img.px(x, y, H(x >> 2, y >> 1, 4) > 0.7 ? PL[2] : PL[1]);
  // trowel sweeps: shallow arcs, a dark furrow with a lit lip under it
  for (const [cx, cy0, r, a0, a1] of [[10, 22, 9, 3.6, 5.2], [24, 20, 8, 3.8, 5.4], [16, 30, 11, 4.0, 5.0]]) for (let a = a0; a <= a1; a += 0.05) { const x = Math.round(cx + r * Math.cos(a)), y = Math.round(cy0 + r * Math.sin(a)); if (!m.a(x, y) || !m.a(x, y + 1)) continue; img.px(x, y, PL[0]); img.px(x, y + 1, PL[3]); }
  // shards: broken tegula (red, lit top edge, dark foot) and a tufa chip
  const shard = (pts, R, b) => { const sh = new Img(img.w, img.h); sh.poly ? sh.poly(pts, 0xffffffff) : null;
    let y0 = 99, y1 = -1; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    for (let y = y0; y <= y1; y++) { const xs = []; for (let i = 0; i < pts.length; i++) { const [ax, ay] = pts[i], [bx0, by0] = pts[(i + 1) % pts.length]; if ((ay <= y + 0.5) !== (by0 <= y + 0.5)) xs.push(ax + (y + 0.5 - ay) / (by0 - ay) * (bx0 - ax)); } xs.sort((p, q) => p - q);
      for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) sh.px(x, y, 0xffffffff); }
    for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!sh.a(x, y)) continue; let t = b; if (!sh.a(x, y - 1)) t += 2; else if (!sh.a(x + 1, y)) t += 1; else if (!sh.a(x, y + 1) || !sh.a(x - 1, y)) t -= 1; img.px(x, y, idx(R, t)); if (!sh.a(x - 1, y + 1)) img.px(x - 1, y + 1, PL[0]); } };
  shard([[6, 8], [15, 6], [16, 10], [7, 12]], CY, 2);
  shard([[19, 15], [28, 13], [27, 18], [21, 19]], CY, 2);
  shard([[9, 18], [14, 17], [13, 22], [8, 22]], TF, 5);
  shard([[22, 4], [27, 5], [26, 8], [21, 8]], CY, 1);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!m.a(x, y)) continue; if (!m.a(x, y - 1) || !m.a(x + 1, y)) img.px(x, y, PL[3]); if (!m.a(x - 1, y + 1) && x > 0) img.px(x - 1, y + 1, DT[1]); }
};

// ---- root crack: a crack zig-zagging down the tufa, its left lip catching the light and its right lip in shade where it opens; out of it the
// roots of the garden above have pushed through and grown down the face: each starts thick at the crack (3 px, woody, lit on its east side),
// bends and bends back as it hangs, forks, and tapers to 1 px pale tips; fine laterals off the forks; one root crosses another
const rootCrack = (img) => {
  const pts = [[24, 0], [22, 6], [25, 11], [21, 17], [20, 23], [23, 29], [19, 35]], cr = new Img(img.w, img.h);
  for (let i = 0; i + 1 < pts.length; i++) line(cr, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], DT[0], 1);
  for (let i = 2; i < 5; i++) line(cr, pts[i][0] + 1, pts[i][1], pts[i + 1][0] + 1, pts[i + 1][1], DT[0], 1);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!cr.a(x, y)) continue; img.px(x, y, cr.get(x, y));
    if (cr.a(x + 1, y) && !cr.a(x - 1, y) && y > 8 && y < 30) img.px(x - 1, y, TF[6]); else if (!cr.a(x + 1, y) && cr.a(x - 1, y) && y > 8 && y < 30) img.px(x + 1, y, TF[2]); }
  // a root grown from (x, y) heading `a` (radians, 0 = straight down, + toward the east): its curvature swings one way then the other along its
  // length, its width tapers from w to 1, it forks at the given fractions (each fork a thinner root of its own) and ends in a pale tip
  const grow = (x, y, a, len, w, seed, forks = []) => { let X = x, Y = y, A = a; const bend = (H(seed, 1, 81) - 0.5) * 0.16;
    for (let s = 0; s < len; s++) { const v = s / len, ww = Math.max(1, Math.round(w * Math.pow(1 - v, 0.55) + 0.2)); A = A * 0.95 + bend * Math.cos(v * 5 + seed); X += Math.sin(A) * 0.9; Y += Math.cos(A) * 0.9;
      const px = Math.round(X), py = Math.round(Y); if (py >= img.h - 1 || px < 1 || px >= img.w - 1) break;
      for (let k = 0; k < ww; k++) { const xx = px - (ww >> 1) + k; img.px(xx, py, ww === 1 ? (v > 0.82 ? OC[3] : OC[2]) : k === ww - 1 ? WD[3] : k === 0 && ww > 2 ? WD[1] : WD[2]); }
      for (const [f, da, fl, fw, fs] of forks) if (Math.abs(s - Math.round(f * len)) < 0.5) grow(X, Y, A + da, fl, fw, fs, fw > 1 ? [[0.55, -da * 0.8, fl * 0.4, 1, fs + 7]] : []); } };
  grow(21, 17, -0.5, 30, 3, 3, [[0.28, 1.3, 18, 2, 11], [0.6, -1.2, 11, 1, 12]]);
  grow(23, 26, 0.9, 22, 2, 5, [[0.5, -1.3, 10, 1, 14]]);
  grow(24, 10, 1.1, 14, 1, 7);
};

// ---- drag marks: two grooves ploughed through the floor dust (dark), the dust shouldered up along them in broken ridges (lit above, a dark
// line below), fading out where the drag began and heaped where it stopped
const dragMarks = (img) => {
  for (const [y, x0, x1, s] of [[3, 4, 40, 1], [6, 1, 37, 2]]) {
    for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0); if (u < 0.12 && H(x >> 1, s, 3) > 0.5) continue; img.px(x, y, DT[0]);
      if (H(x >> 2, s, 4) > 0.3) img.px(x, y - 1, u > 0.4 ? TF[6] : TF[5]); if (y + 1 < 8 && H(x >> 2, s, 7) > 0.4) img.px(x, y + 1, TF[1]); }
    // the heap at the stop
    rc(img, x1 + 1, y - 2, 4, 2, TF[4]); hl(img, x1 + 2, y - 2, 3, TF[6]); hl(img, x1 + 1, y, 5, TF[2]); }
};

// ---- salt bloom: a damp stain spread from a joint (a darker wash, its tide line darker still) with salt-petre crusted along the drying
// edge in fuzzy clusters, thickest along the top where the water breathes out
const saltBloom = (img) => {
  // the damp: a wash spread from a joint near the top, lobed downward where it ran (two hard bands, the tide line darker)
  const D = new Img(img.w, img.h);
  blob(D, 18, 12, 14, 8, 8, (x, y) => D.px(x, y, 0xffffffff), 0.3);
  blob(D, 16, 19, 8, 9, 3, (x, y) => D.px(x, y, 0xffffffff), 0.35);
  blob(D, 24, 17, 5, 8, 5, (x, y) => D.px(x, y, 0xffffffff), 0.35);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!D.a(x, y)) continue; const rim = !D.a(x - 1, y) || !D.a(x + 1, y) || !D.a(x, y + 1) || !D.a(x - 2, y) || !D.a(x + 2, y) || !D.a(x, y + 2); img.px(x, y, rim ? TF[2] : TF[3]); }
  // the salt: a fuzzy crust over the upper part of the stain where the water breathes out, in 2 x 2 tufts of three tones, thinning
  // downward to a few tufts along the tide line; the wet foot of the stain left bare
  for (let y = 0; y < img.h; y += 2) for (let x = 0; x < img.w; x += 2) { let edge = 0, inD = D.a(x, y) || D.a(x + 1, y + 1);
    for (let j = -2; j <= 3; j++) for (let i = -2; i <= 3; i++) if (D.a(x + i, y + j) !== D.a(x, y)) edge = 1;
    if (!inD && !edge) continue; const g = H(x >> 1, y >> 1, 9), p = y < 9 ? 0.8 : y < 14 ? 0.55 : y < 18 ? (edge ? 0.4 : 0.15) : (edge ? 0.12 : 0); if (g > p) continue;
    const q = H(x >> 1, y >> 1, 10), a = q > 0.85 && y < 10 ? PL[5] : PL[4], b = PL[3]; img.px(x, y, a); img.px(x + 1, y, q > 0.4 ? a : b); img.px(x, y + 1, b); if (q > 0.3) img.px(x + 1, y + 1, b); }
};

// ---- tabula ghost: the whitewash ground of a painted epitaph, eaten at its edges; the red frame (a tabula with its dovetail ears) faded
// unevenly; in it the ghosts of two lines, broken bars of no letter
const tabulaGhost = (img) => {
  blob(img, 23, 13, 21, 11.5, 12, (x, y, d) => img.px(x, y, d > 0.86 ? PL[0] : PL[1]), 0.18);
  const red = (x, y) => { if (!img.a(x, y)) return; img.px(x, y, H(x >> 2, y >> 2, 5) > 0.35 ? FR[4] : FR[3]); };
  for (let x = 10; x <= 36; x++) { red(x, 5); red(x, 19); } for (let y = 5; y <= 19; y++) { red(10, y); red(36, y); }
  for (const s of [-1, 1]) { const bx0 = s < 0 ? 10 : 36; for (let k = 0; k <= 6; k++) { red(bx0 + s * k, 12 - Math.round(k * 0.9)); red(bx0 + s * k, 12 + Math.round(k * 0.9)); } for (let y = 6; y <= 18; y++) red(bx0 + s * 6, y); }
  const g = new Img(img.w, img.h); for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (img.a(x, y)) g.px(x, y, 0xffffffff);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!g.a(x, y)) continue; if (!g.a(x, y - 1) || !g.a(x + 1, y)) img.px(x, y, PL[3]); if (!g.a(x - 1, y + 1) && x > 0) img.px(x - 1, y + 1, DT[1]); }
  for (const [y, segs] of [[9, [[13, 3], [17, 4], [22, 2], [25, 5], [31, 3]]], [14, [[13, 5], [19, 3], [23, 4], [29, 4]]]]) for (const [x, w] of segs) for (let i = 0; i < w; i++) { if (H(x + i, y, 3) > 0.82) continue; on(img, x + i, y, FR[3]); on(img, x + i, y + 1, H(x + i, y, 4) > 0.5 ? FR[3] : FR[2]); }
};

export const ITEMS = [
  ex('ex_soot_licks', 'An open fan of lamp soot on the tufa: a flat smudge where the lamps stood, darkest there, widening upward in hard bands and breaking into tongues', 'wall', 40, 46, sootLicks, { ol: false }),
  ex('ex_pilgrim_marks', 'Pilgrims\u2019 signs cut into the tufa with a knife: an anchor, a palm, two crosses by different hands, a fish, and a few worn strokes at odd angles (no letters); the fresh cuts pale, the old weathered', 'wall', 46, 26, pilgrimMarks, { ol: false }),
  ex('ex_lime_seep', 'Flowstone: lime seeped from a crack and hung down the rock in rippled lobes, each drawn to a point with a drip', 'wall', 28, 50, limeSeep, { ol: false }),
  ex('ex_fresco_flake', 'A flake of fresco left on the tufa: a red border and a green fillet at a panel corner, a flowering spray, losses to the rock', 'wall', 40, 34, frescoFlake, { ol: false }),
  ex('ex_tufa_crumble', 'Tufa crumbs and grit fallen at the foot of a wall: angular lumps lit on top, a low fan of dust', 'floor', 44, 8, tufaCrumble, { ol: false }),
  ex('ex_mortar_patch', 'A hole in the rock stopped with lime mortar long ago: the grey skin proud of the tufa, trowel sweeps, broken roof-tile shards and a tufa chip pressed in', 'wall', 34, 28, mortarPatch, { ol: false }),
  ex('ex_root_crack', 'A crack down the tufa with the roots of the garden above grown through it: three roots, woody and thick where they leave the crack, bending and bending back as they hang, forking and tapering to pale tips, fine laterals off the forks', 'wall', 36, 48, rootCrack, { ol: false }),
  ex('ex_drag_marks', 'Two grooves dragged through the floor dust by a chest, the dust ridged along them and heaped where it stopped', 'floor', 46, 8, dragMarks, { ol: false }),
  ex('ex_salt_bloom', 'A damp patch spread from a joint, its tide line crusted with salt-petre in fuzzy clusters, thickest along the top', 'wall', 36, 30, saltBloom, { ol: false }),
  ex('ex_tabula_ghost', 'A painted tabula ansata faded on its whitewash: the red frame and its dovetail ears, the ghosts of two lines (no letter)', 'wall', 46, 26, tabulaGhost, { ol: false }),
];

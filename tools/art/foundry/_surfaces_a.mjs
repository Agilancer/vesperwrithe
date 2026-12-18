// The Foundry's surfaces (25: walls 11, floors 8, ceilings 6, no stairs), SURF builder. Every piece has its own construction (what it
// is made of, how it is laid): no two share a bond, and no two share more than 10% of their pixels. Roster (key, size, what it is):
// WALLS (the back wall behind him; each mean <= 65, p90 <= 110 so it stays under the floors' lit tops)
//  fo_firebrick_glaze   256x128  buff firebrick in running bond, thin fireclay joints; heat-glaze runs (a glassy core, a sheen on its
//                                east edge, tapering down) at their own places, two in one half and three in the other
//  fo_firebrick_vault   128      sooted firebrick in English bond with hairline joints, two soot-glazed rowlock ring courses at uneven
//                                heights, soot in broad irregular clouds, a flaked patch showing the buff
//  fo_furnace_bank      256x128  the furnace bank's face: Flemish bond with vitrified (glazed) headers, two iron buckstays of their own
//                                make at uneven places, tie-rods at uneven heights with plates and nuts (no doors: those are an extra)
//  fo_bronze_panels     128      cast bronze plates of four widths, each its own mouldings (some plain), verdigris streaked down from bolts
//  fo_loam_pit          256x128  loam render over brick: trowel arcs, crazing where it dried fast, one small fall showing the brick
//                                (the larger falls are the decal ex_render_fall in _extras_e)
//  fo_scrap_bronze      256x128  the scrap heap: pigs side-on, end-on and tilted at their own places, two lip sherds and a crown with
//                                its canons in front, the black only in chinks
//  fo_rammed_sand       256      rammed green sand in 12..16 px lifts under straight shuttering lines stepped at the board butts,
//                                board seams at their own heights, clustered overlapping rammer dents, wire vents
//  fo_pattern_racks     128      pattern racks: strickle boards cut to a bell's half-profile, wooden bell patterns stood mouth-down
//  fo_crane_timber      256x128  one crane bent per 256: an oak post, the runway beam, mirrored knee braces, on tarred weatherboarding
//  fo_bellframe_oak     256x128  bell-frame oak: two different bays (sill, posts, braces housed into them), the frame's far side darker,
//                                the chamber's boarded wall behind
//  fo_vent_louvres      256x128  limewashed brick in header bond, three louvre frames of their own sizes and one bricked up, soot over
// FLOORS (the ground in section; row 0 the walking line, the game shows the top 32 rows)
//  fo_floor_pit_sand    128  casting-pit sand: a trodden crust, one filled runner channel, black facing sand over backing sand
//  fo_floor_glazed_brick 64  heat-glazed firebrick floor: three floors laid one over another in section, a hardcore of brick bats
//  fo_floor_loam_earth  64   loam-trodden earth: a crust polished by feet, trodden laminations, straw and grit, clods below
//  fo_floor_ingot_bed   128  a pig bed: pigs lying in their sand beds in section (each its own length and trapezoid), raked sand
//  fo_floor_spatter     64   gritstone flags of their own widths, solidified bronze spatter in blobs, a sand bed, then clay
//  fo_floor_crane_rail  128  a crane-rail floor: an iron bridge rail on a longitudinal oak timber, fishplates, chippings below
//  fo_floor_charcoal    64   charcoal and sand: blocky charcoal lumps split along the grain, trodden in densest at the top
//  fo_floor_pit_cover   64   a pit cover: oak planks strapped with iron, nail heads, joists end-on at their own places, the pit under
// CEILINGS (soffits; the game shows the bottom 32 rows)
//  fo_ceil_crane_beams  128  the crane runway: a built-up oak girder, flitch plates, the rail on clips, a rubble wall head over it
//  fo_ceil_smoke_hood   128  the smoke hood: corbelled sooted courses between three firebrick ribs of their own widths and spacing
//  fo_ceil_trusses      128  roof trusses: king post and braces on a tie beam, an iron stirrup, a hoist chain looped up in a swag
//  fo_ceil_vent_lantern 128  a vent lantern: dirty panes in iron frames (one broken, one boarded) on an oak curb, sarking over
//  fo_ceil_pattern_loft 128  a pattern loft from below: joists at their own pitch, the boards, patterns and strickles stored between
//  fo_ceil_bellframe    256x128  a bell frame from below: three ropes of their own lengths through iron bushes, sallies, a loop hitched up
// Part A: the firebrick walls (three bonds) and the furnace bank.
import { roll, Cv, E, Z, H, JT, hash, rng, field, blot, fit, clusters, courses, layBricks, recess, crack, bolt, plate, despeckle } from './_surfaces_kit.mjs';

// buff firebrick in two firings (a pinker and a yellower buff), the joints, and the heat glaze (a dark red-brown glass, a cool sheen)
export const BUF = [E.bronze[0], E.lampstone[1], E.lampstone[2], E.lampstone[3], E.lampstone[4], E.creamH[1], E.creamH[2]];
export const BUY = [E.bronze[0], E.lampstone[1], Z.rag[1], Z.rag[2], Z.rag[3], E.creamH[1], E.creamH[2]];
const JF = [E.bronze[0], E.lampstone[0], E.lampstone[1], E.hall[1], E.lampstone[2]];
const GLR = [E.deep[0], E.firestone[1], E.firestone[2], E.firestone[3], E.deep[4], E.deep[5]];
const HLR = [E.creamH[2], E.creamH[3]];   // the glass's own 1 px highlight down the run's swell
// sooted firebrick and black soot-glaze (the vault); the bank's stretchers and its vitrified headers
const SBK = [E.bronze[0], E.bark[1], E.bronze[1], Z.rag[1], H.buzz[0], Z.fleshC[1]];
const SGL = [E.bronze[0], E.deep[0], E.bark[1], E.bark[2], E.earth[3], E.deep[4]];
const FBS = [E.bronze[0], E.earth[2], H.buzz[0], H.buzz[1], H.buzz[2], Z.fleshC[3]];
const VHD = [E.bronze[0], E.deep[0], E.bronze[1], H.hair[1], H.hair[2], H.hair[3], E.deep[5]];

// one brick's face (x, y, w, h without its joints): body b, lit top arris (broken where knocked), lit upper east end, shadowed foot;
// grog in 2 px flecks; o.chip the chance of a knocked corner
function face(cv, x, y, w, h, R, b, tag, seed, o = {}) {
  const r = rng(seed), worn0 = Math.floor(r() * w), wornL = r() < 0.5 ? 2 + Math.floor(r() * 4) : 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b;
    if (j === 0) t += i >= worn0 && i < worn0 + wornL ? 0.3 : o.arris ?? 1; else if (j === h - 1) t -= 0.7; else if (i === w - 1 && j < 3) t += 0.6; else if (i === 0) t -= 0.3;
    cv.set(x + i, y + j, R, t, tag); }
  const nf = o.grog ?? 1 + Math.floor(r() * 2);
  for (let f = 0; f < nf; f++) { if (w < 6 || h < 4) break; const fx = x + 1 + Math.floor(r() * (w - 3)), fy = y + 1 + Math.floor(r() * (h - 3)), d = r() < 0.7 ? -1 : 0.8; cv.add(fx, fy, d); cv.add(fx + 1, fy, d); }
  if (r() < (o.chip ?? 0.15) && w > 6) { const east = r() < 0.5, cx = east ? x + w - 2 : x, cy = east ? y : y + h - 2;
    for (const [i, j] of east ? [[0, 0], [1, 0], [1, 1]] : [[0, 0], [0, 1], [1, 1]]) cv.add(cx + i, cy + j, -1.6); cv.add(east ? cx - 1 : cx + 2, east ? cy + 1 : cy + 1, 0.7); }
}
// a heat-glaze run: glass that ran down out of a bed joint at (x, y), len rows: 3 px at its head (a dark west edge, the red-brown core,
// a 1 px cool sheen east), thinning to 2 then 1 as it goes down, wandering a pixel now and then; its contact shadow on the brick west
function glassRun(cv, x, y, len, w0, seed, R = GLR) {
  const r = rng(seed * 17 + 3); let cx = x;
  for (let j = 0; j < len; j++) { const f = j / len, w = j < 2 ? w0 + 1 : f < 0.35 ? w0 : f < 0.7 ? Math.max(2, w0 - 1) : f < 0.9 ? 2 : 1, x0 = cx - (j < 2 ? 1 : 0);
    if (j > 3 && j < len - 3 && r() < 0.08) cx += r() < 0.5 ? -1 : 1;
    for (let i = 0; i < w; i++) { let t = 2.6; if (w >= 3 && i === 0) t = 1.2; if (w >= 2 && i === w - 1) t = f < 0.55 ? 4.6 : 3.6; if (w >= 4 && i === 1) t = 2;
      if (w >= 3 && i === w - 2 && f > 0.06 && f < 0.42) { cv.set(x0 + i, y + j, HLR, f < 0.24 ? 1 : 0, 900); continue; } cv.set(x0 + i, y + j, R, t, 900); }
    if (cv.tg(x0 - 1, y + j) !== 900) cv.add(x0 - 1, y + j, -0.8); }
  cv.add(cx, y + len, -0.6);
}
// a spall: the face flaked off in a shallow dish (its upper rim in shadow, its lower lip lit)
function spall(cv, x, y, w, h, seed) {
  const cx = x + w / 2, cy = y + h / 2, inside = (px, py) => { const dx = (px + 0.5 - cx) / (w / 2), dy = (py + 0.5 - cy) / (h / 2); return dx * dx + dy * dy * (1 + 0.3 * Math.sin(px * 1.7 + seed)) < 1; };
  recess(cv, inside, x - 1, y - 1, x + w + 1, y + h + 1, 0.2, { shadow: 1.4, lip: 0.8 });
}

// soot laid brick by brick: the smoke's clouds (wrapped gaussians on the torus) read at each brick's middle and stepped in thirds, so a
// cloud is built of whole bricks and never shows an outline of its own
function sootAt(blobs, W, H, x, y) { let s = 0; for (const [bx, by, rx, ry, a] of blobs) { let dx = x - bx, dy = y - by; dx -= W * Math.round(dx / W); dy -= H * Math.round(dy / H); s += a * Math.exp(-((dx / rx) ** 2 + (dy / ry) ** 2)); } return Math.round(Math.min(1.2, s) * 3) / 3; }
function sootBricks(cv, rects, blobs, k = 0.9, skip = null) { for (const [x, y, w, h] of rects) { const d = sootAt(blobs, cv.w, cv.h, x + w / 2, y + h / 2) * k; if (d > 0) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (cv.ramp(x + i, y + j) !== skip) cv.add(x + i, y + j, -d); } }

export const ITEMS = [
  // 1. the signature: buff firebrick in running bond (lengths of their own, every course its own offset), each brick its own firing;
  // the heat's record in five glaze runs across 256 at their own places and lengths (two in one half, three in the other), no bars,
  // no beads; spalled faces where a cooler zone crazed them. The big runs are an extra (ex_glaze_runs) laid on the face.
  { k: 'fo_firebrick_glaze', title: 'Buff firebrick in running bond with thin fireclay joints and heat-glaze runs at their own places (256 x 128)', kind: 'wall', paint() {
    const W = 256, S = 128, cv = new Cv(W, S), zone = (cx, cy, rx, ry) => (x, y) => { const dx = Math.min(Math.abs(x - cx), W - Math.abs(x - cx)) / rx, dy = Math.min(Math.abs(y - cy), S - Math.abs(y - cy)) / ry; return dx * dx + dy * dy < 1; };
    const hot = [zone(150, 40, 38, 22), zone(30, 100, 26, 16)], cool = [zone(92, 70, 30, 18), zone(214, 108, 24, 14)];
    const ZN = (x, y) => (hot.some((f) => f(x, y)) ? -1 : cool.some((f) => f(x, y)) ? 1 : 0);
    const bricks = courses(W, S, 8, (row) => fit(W, (k, q) => (q < 0.1 ? 13 : q < 0.4 ? 19 : q < 0.75 ? 22 : 26), row * 13 + 7, 10), (row) => Math.floor(hash(row, 2, 41) * 26), 41);
    bricks.forEach((b, k) => { const R = hash(b.n, b.row, 76) < 0.2 ? BUY : BUF, d = b.q < 0.1 ? -0.6 : (b.q - 0.5) * 0.5;
      for (let i = 0; i < b.w; i++) cv.set(b.x + i, b.y + 7, JF, i === 0 ? 1.4 : 2, -1);
      for (let j = 0; j < 7; j++) cv.set(b.x, b.y + j, JF, j === 0 ? 1.6 : 2, -1);
      face(cv, b.x + 1, b.y, b.w - 1, 7, R, 3.3 + d, k + 1, k * 7 + 3, { chip: 0.2 });
      if (ZN(b.x + b.w / 2, b.y + 4) > 0 && hash(b.n, b.row, 77) < 0.5 && b.w > 16) spall(cv, b.x + 3 + Math.floor(hash(b.n, b.row, 78) * (b.w - 12)), b.y + 1, 7 + Math.floor(hash(b.n, b.row, 79) * 4), 4, k); });
    for (const [x, row, len, w0] of [[23, 2, 38, 5], [71, 9, 21, 4], [139, 4, 50, 5], [184, 11, 26, 4], [227, 0, 31, 4]]) glassRun(cv, x, row * 8 + 7, len, w0, x);
    return roll(despeckle(cv).img(), 0, 4);
  } },

  // 2. the vault over a furnace: sooted firebrick in English bond (stretcher courses over header courses, quarter-bonded, hairline
  // joints barely darker than the faces), two rowlock ring courses glazed black by the soot at uneven heights; soot in broad clouds of
  // their own shapes (per pixel, across the joints, never per brick), one flaked patch showing the buff; a few glazed headers with a
  // 2 x 1 sheen, no single-pixel glints
  { k: 'fo_firebrick_vault', title: 'Sooted firebrick vault in English bond, hairline joints, soot-glazed rowlock ring courses', kind: 'wall', paint() {
    const S = 128, cv = new Cv(S), FLK = field(31, S, 4, 2, 2), rects = [];
    const plan = ['S', 'H', 'S', 'R', 'H', 'S', 'H', 'S', 'H', 'S', 'R', 'H', 'S', 'H', 'S', 'H', 'S', 'H'];
    let y = 0, k = 0;
    plan.forEach((c, row) => { const h = c === 'R' ? 8 : 7, ls = c === 'S' ? Array(8).fill(16) : c === 'H' ? Array(16).fill(8) : fit(S, [6, 6, 7, 5, 6], row * 5 + 1, 5), off = c === 'S' ? 0 : c === 'H' ? 4 : Math.floor(hash(row, 1, 9) * 6);
      let x = -off;
      for (const w of ls) { k++; rects.push([x, y, w, h]); const q = hash(k, row, 51), flaked = FLK(x + w / 2, y + 3) > 0.55;
        for (let i = 0; i < w; i++) cv.set(x + i, y + h - 1, SBK, 1.8, -k); for (let j = 0; j < h - 1; j++) cv.set(x, y + j, SBK, 1.8, -k);
        if (c === 'R') { face(cv, x + 1, y, w - 1, h - 1, SGL, 3 + (q < 0.3 ? -0.5 : 0), k, k * 3, { grog: 0, chip: 0, arris: 0.8 }); if (q > 0.93) { cv.set(x + w - 3, y + 1, SGL, 5, k); cv.set(x + w - 2, y + 1, SGL, 5, k); } }
        else if (flaked) { face(cv, x + 1, y, w - 1, h - 1, BUF, 2.6, k, k * 3, { chip: 0.4 }); if (w > 9 && q < 0.5) spall(cv, x + 3, y + 1, w - 6, 4, k); }
        else if (c === 'H' && q < 0.12) { face(cv, x + 1, y, w - 1, h - 1, SGL, 2.6, k, k * 3, { grog: 0, chip: 0 }); if (q < 0.03) { cv.set(x + w - 3, y + 1, SGL, 5, k); cv.set(x + w - 2, y + 1, SGL, 5, k); } }
        else face(cv, x + 1, y, w - 1, h - 1, SBK, 3 + (q - 0.5) * 0.6, k, k * 3, { chip: 0.25, arris: 0.8 });
        x += w; }
      y += h; });
    // the soot clouds: deep where the smoke pooled under the vault, across faces and joints alike
    sootBricks(cv, rects, [[30, 40, 30, 15, 0.9], [96, 18, 22, 9, 0.6], [74, 96, 36, 17, 0.8], [118, 70, 13, 12, 0.5]], 0.8, BUF);
    return despeckle(cv).img();
  } },

  // 3. the furnace bank's face (256 x 128), a fill with no doors (the fire doors are an extra laid once at the floor): Flemish bond, its
  // headers vitrified to a dark glass in the kiln and its stretchers a fired brown; two iron buckstays of their own make (a cast I and a
  // pair of channels) at uneven places, tie-rods at uneven heights through them with square plates and nuts, rust run from the plates;
  // soot in a few broad clouds of their own shapes (never per door, never a grid)
  { k: 'fo_furnace_bank', title: 'Furnace bank (256 x 128): Flemish bond with vitrified headers, two buckstays and tie-rods at uneven places', kind: 'wall', paint() {
    const W = 256, S = 128, cv = new Cv(W, S);
    const bricks = courses(W, S, 8, (row) => fit(W, (k) => ((k + row) % 2 ? 9 : 17), row * 3 + 5, 8), (row) => (row % 2 ? 13 : 0) + Math.floor(hash(row, 5, 9) * 3), 9);
    bricks.forEach((b, k) => { for (let i = 0; i < b.w; i++) cv.set(b.x + i, b.y + 7, JT, i === 0 ? 0.6 : 1.2, -1); for (let j = 0; j < 7; j++) cv.set(b.x, b.y + j, JT, 1.2, -1);
      const head = b.w < 12 && hash(b.n, b.row, 12) < 0.45, d = (b.q - 0.5) * 0.6;
      if (head) { face(cv, b.x + 1, b.y, b.w - 1, 7, VHD, 4 + d, k + 1, k * 5, { grog: 0, chip: 0.1 }); if (b.q > 0.8) { cv.set(b.x + b.w - 3, b.y + 1, VHD, 6, k + 1); cv.set(b.x + b.w - 2, b.y + 1, VHD, 6, k + 1); } }
      else face(cv, b.x + 1, b.y, b.w - 1, 7, FBS, 3 + d, k + 1, k * 5, { chip: 0.15 }); });
    sootBricks(cv, bricks.map((b) => [b.x, b.y, b.w, 8]), [[40, 30, 46, 20, 0.9], [150, 96, 60, 24, 1], [222, 18, 30, 16, 0.7], [108, 6, 22, 9, 0.45]], 0.6);
    // the buckstays: a cast-iron I (flange lit east) and a pair of channels back to back with their bolts
    const stay = (bx, w, tag) => { for (let y = 0; y < S; y++) { for (let i = 0; i < w; i++) cv.set(bx + i, y, E.iron, tag === 806 ? [1.4, 3, 2, 2, 3.6, 1.6][i] : [1.4, 2.6, 3.4, 1, 1.4, 2.6, 3.6][i], tag); cv.add(bx - 1, y, -1); cv.add(bx - 2, y, -0.5); }
      if (tag === 809) for (let y = 7; y < S; y += 11 + (y % 7)) { cv.set(bx + 3, y, E.iron, 4, tag); cv.set(bx + 3, y + 1, E.iron, 1, tag); } };
    stay(61, 6, 806); stay(197, 7, 809);
    // the tie-rods run through the furnace to the stays on its far side: here only their ends, a nut on a square plate, at each stay's own heights
    for (const [bx, w, ty] of [[61, 6, 17], [61, 6, 92], [197, 7, 41], [197, 7, 113]]) { cv.rect(bx - 2, ty - 4, w + 4, 9, E.iron, (i, j) => 2 + (j === 0 || i === w + 3 ? 1.2 : 0) - (j === 8 || i === 0 ? 0.8 : 0), 808); cv.rect(bx + (w >> 1) - 2, ty - 2, 4, 4, E.iron, (i, j) => 3 + (j === 0 ? 1.2 : 0) + (i === 3 ? 0.6 : 0) - (j === 3 ? 1 : 0), 808); for (let i = -2; i < w + 2; i++) cv.add(bx + i, ty + 5, -0.8); }
    // a wedge driven under one plate, rust run down from the plates where the rods sweat
    cv.rect(57, 22, 3, 5, E.iron, (i, j) => 2 + (i === 2 ? 1 : 0) - j * 0.2, 808);
    for (const [x, y, l] of [[62, 97, 11], [200, 46, 7], [66, 22, 4], [195, 118, 6]]) for (let j = 0; j < l; j++) { cv.set(x, y + j, Z.rust, j < l - 2 ? 1 : 0); if (j < l - 3) cv.set(x + 1, y + j, Z.rust, 1); }
    return roll(despeckle(cv).img(), 0, 4);
  } },
];

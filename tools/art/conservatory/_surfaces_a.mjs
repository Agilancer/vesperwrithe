// Thorn Conservatory surfaces, part A (SURF builder): walls 1..5. Kit: _surfaces_kit.mjs.
// ROSTER (25: walls 11, floors 8, ceilings 6, no stairs; seamless both ways; each its own construction, no two a recolour)
//  WALLS (the back wall behind him; each mean luma <= 65 and p90 <= 110, the glass night and cold green, held under the floors' lit tops)
//   cv_glazing        128  Horticultural glazing: white cast-iron glazing bars 4 px with putty beads, tall panes LAPPED (no transoms),
//                          grime in every lap, panes clear / fogged / algae-footed, drop-runs wiped through the fog, two cracked,
//                          banana and fan-palm leaves pressed dark against the glass from outside, the moon's sheen on the clear ones
//   cv_briar_burst    128  Briar-burst sash: a heavy cast-iron sash (mullions, transoms, light bars: a grid of near-square panes),
//                          half the panes smashed (jagged shards left in the putty, night beyond), black-red briar canes thrust
//                          through the holes and arching over the bars, hooked thorns, dark leaves, a few dull hips
//   cv_algae_glass    128  Algae-furred lights: timber sash bars 5 px (white paint flaking to grey wood) and a meeting rail, panes
//                          furred green, thickest where water sits, one arc wiped clean across three panes, condensation beads
//   cv_torn_trellis   128  Torn trellis: a square lath trellis on a dark brick back wall (8 px courses), its grid dragged out of true
//                          by two briar canes, laths snapped with splinters, one hanging by a nail, shadows cast down-left
//   cv_pot_bank       128  Pot-bank: the potting shed's store, terracotta pots laid on their sides in honeycomb pyramids (mouths
//                          out, the inner wall lit lower-left, a drain hole), nested upright stacks and a long tom, on plank shelves
//   cv_flue_wall      128  Flue wall: a brick flue in 8 px courses (garden-wall bond: three stretcher courses to a header course),
//                          flow and return hot-water pipes on saddle brackets, socket joints, a gate valve, a cast soot door, soot above
//   cv_pulhamite      128  Pulhamite fernery: artificial cement rockwork cast in rounded strata slabs, overhangs, tooled faces,
//                          dark pockets with hart's-tongue and shield ferns, moss on the ledges, drip stains under them
//   cv_fret_spandrel  256  Cast-iron fret spandrels: slim fluted columns with leaf capitals, a lattice beam, pierced leaf-and-tendril
//                          spandrel panels (a small bell cast at each crown: the castle's device), dark glazing recessed behind
//   cv_staging_wall   128  Staging: the potting shed's tongue-and-groove back, slatted staging on bearers and knee braces, seed
//                          trays of seedlings, pots of cuttings, plant labels, a tray of pricked-out seedlings, a sieve hung on a nail
//   cv_nettle_bramble 128  Nettle and bramble mass: grey-green nettles in opposite pairs with tassels on square stems, through them
//                          arching bramble canes with three-leaflet leaves, layered dark to lit, deep gaps
//   cv_wardian_shelves 128 Wardian cases on iron shelves: angle-iron shelves on fret brackets, gabled and arched glass cases on
//                          zinc trays, ferns inside, fogged sides with drop-runs, one pane gone
//  FLOORS (the ground in section: row 0 is the lit walking crust; the game shows the top 32 rows; the last row continues the first)
//   cv_quarry_basket   64  Basketweave quarry tiles: terracotta pairs in 16 px squares, varied firing, lime joints, salt bloom,
//                          moss in a joint, a cracked tile; a lime bed and a hoggin fill under them
//   cv_pipe_trench     64  Hot-pipe trench: a cast-iron grating flush with row 0 (unbroken), slotted, over a brick trench, two big
//                          pipes on rollers, ferns growing up between the pipes in the warm damp
//   cv_gravel_moss     64  Moss on pea gravel: a crust of small rounded pebbles with cushions of star moss, rammed hoggin, a cinder
//                          drainage bed, dark loam
//   cv_compost_shards  64  Potting compost: dark crumbly loam with curved crock shards lying at all angles, grit, a worm-cast,
//                          a white thread of root
//   cv_duckboards      64  Duckboards over the soak trough: long slats laid along the path on cross battens, the battens on brick
//                          piers in a trough of level dark water, ferns in the damp
//   cv_glass_tiles     64  Broken glass on quarry tiles: square tiles with lime joints, flat dull shards and putty crumbs on them
//   cv_root_heave     128  Root-heaved tiles: quarry tiles split and canted by a black-red briar root below, the bed cracked open,
//                          soil spilled into the gaps
//   cv_brick_edging    64  Rope-top edging path: a terracotta rope-top edging along the path (the twist moulded under its lit top),
//                          bricks on edge behind it in section, a sand bed
//  CEILINGS (the soffit is the last rows; the game shows the bottom 32 rows)
//   cv_ceil_glass_roof 128 The curved roof from below: glazing bars rising into the dark, a main rib with a pierced web every bay,
//                          purlins, the cast eaves plate and gutter along the foot
//   cv_ceil_briar_rafters 128 Vinery rafters strangled: timber rafter feet on a wall plate, an old vine rod trained along them,
//                          briar canes looping through, leaves hanging
//   cv_ceil_purlins   128  Iron purlins with tie-rods: rusted I-section purlins, crossed tie-rods with turnbuckles, bolted cleats
//   cv_ceil_broken_sky 128 Broken roof: a frame of bars with the panes gone, night sky (stars in pairs), shards left in the putty,
//                          tendrils of briar let down through it
//   cv_ceil_shade_blinds 128 Shade blinds: slatted lath roller blinds under the glass, laced on tapes, one dropped askew, their pulley
//                          cords to cleats, the roller bar along the foot
//   cv_ceil_lantern_ridge 128 Lantern ridge: the raised ventilating lantern's hinged lights propped open on quadrant arms, the
//                          rack-and-pinion shaft and its crank, the sill beam along the foot
import { P, G, T, h3, glyph, rect, line, lift, mkI, wrap, idx, roll, field, stem, cane, briarLeaf, hip, frond, pane, crack, run, flaky, ironPaint,
  barV, barH, bolt, weep, brick, blot, LF, GR, VG, FL, BN, FB, IR, RU, FS, BK, RT, WD, EA, MO, IC, SK, DP, RB, GM, ST } from './_surfaces_kit.mjs';

// banana and fan-palm leaves outside the glass, pressed against it: returns 0 (none), 1 (leaf), 2 (rib), 3 (pressed flat to the glass)
function plantsBehind(S) {
  const L = [], tw = (a) => wrap(a + S / 2, S) - S / 2;
  // banana leaves: long blades at an angle, a pale midrib, the blade torn into a few strips toward its edge
  for (const [cx, cy, ang, len, wd, sd] of [[30, 40, -0.55, 50, 9, 1], [96, 90, 0.4, 56, 10, 2], [114, 14, 2.5, 34, 7, 3]]) L.push((x, y) => {
    const dx = tw(x - cx), dy = tw(y - cy), ax = Math.cos(ang), ay = Math.sin(ang), s = dx * ax + dy * ay, t = -dx * ay + dy * ax;
    if (s < -len / 2 || s > len / 2) return 0; const u = s / (len / 2), half = wd * Math.pow(Math.max(0, 1 - u * u), 0.6) * (u > 0 ? 1 : 0.8);
    if (Math.abs(t) > half) return 0; if (Math.abs(t) < 0.7) return 2;
    if (Math.abs(t) > 2.5 && h3(Math.floor(s / 4), t > 0 ? 1 : 0, sd) < 0.3 && Math.abs(Math.round(s) % 4) === 0) return 0;               // torn along the veins
    return t < 0 && Math.abs(t) < half * 0.7 && u > -0.4 && u < 0.6 ? 3 : 1; });
  // a fan palm: pleated segments radiating from a hidden stalk, their tips split
  L.push((x, y) => { const cx = 66, cy = 134, dx = tw(x - cx), dy = (y > 64 ? y : y + S) - cy, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
    if (r < 12 || r > 46 || a > -0.45 || a < -2.7) return 0; const k = (a + 2.7) / 0.2, f = k - Math.floor(k); if (f < 0.2 || (r > 40 && f > 0.45 && f < 0.6)) return 0; return f > 0.5 && f < 0.66 ? 2 : (r > 30 ? 1 : 3); });
  return (x, y) => { for (const f of L) { const v = f(x, y); if (v) return v; } return 0; };
}

// 1. horticultural glazing (128): bars every 21/22 px with putty both sides; tall panes lapped (no transoms): each lap a band of the double
// glass with grime in it under the lit edge of the pane over it; panes vary (clear night, grey-green fog, an algae foot); drop-runs wiped
// clean through the fog; banana and fan-palm leaves pressed dark on the outside; two panes cracked; the moon's sheen on a few
function glazing() {
  const S = 128, im = mkI(S, LF, 1), XS = [0, 21, 42, 64, 85, 106, 128], plant = plantsBehind(S);
  for (let b = 0; b < 6; b++) { const x0 = XS[b] + 5, w = XS[b + 1] - XS[b] - 6, jit = [0, 2, 0, -2, 1, 0][b], laps = [0, 26, 51, 77, 102].map((y) => y + jit);
    laps.forEach((ly, q) => { const h = (q < 4 ? laps[q + 1] : laps[0] + S) - ly, v = h3(b, q, 12), kind = v < 0.34 ? 'clear' : v < 0.8 ? 'fog' : 'algae';
      pane(im, x0, ly, w, h, kind, b * 7 + q, { sheen: kind === 'clear' && v < 0.22 ? 6 + Math.floor(v * 30) : 0 });
      // the plants pressed on the outside: dark through clear glass, greyed through the fog, crisp and greener where they touch it
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const pv = plant(x0 + i, ly + j); if (!pv) continue; const fog = kind === 'fog';
        if (pv === 2) T(im, x0 + i, ly + j, fog ? FL : GR, fog ? 1.4 : 2); else if (pv === 3) T(im, x0 + i, ly + j, GR, fog ? 2 : 1.6); else T(im, x0 + i, ly + j, fog ? FL : LF, fog ? 0.4 : 0.3); }
      // an algae foot where water sits on the lap: a ragged film 2..5 rows deep
      for (let i = 0; i < w; i++) { const d = 1 + Math.floor(h3(Math.floor((x0 + i) / 3), q, 13 + b) * (kind === 'algae' ? 6 : 3)); for (let j = 0; j < d; j++) T(im, x0 + i, ly + h - 3 - j, GR, j === d - 1 ? 1.6 : 2); }
      // drop-runs through the fog: the clear tone wiped down from a bead high up
      if (kind === 'fog') for (let r = 0; r < 2 + (b + q) % 2; r++) { const rx = x0 + 2 + Math.floor(h3(r, q * 7 + b, 14) * (w - 4)), ry = ly + 2 + Math.floor(h3(r, q, 15 + b) * 6), len = 8 + Math.floor(h3(q, r, 16 + b) * (h - 16));
        run(im, rx, ry, len, idx(LF, 1.6), { wob: r === 1 }); }
      // the lap at the pane's foot: the lit glass edge of the pane over it (brightest east), the double glass with its grime under
      for (let i = 0; i < w; i++) { const x = x0 + i; T(im, x, ly + h - 2, LF, 1.6); T(im, x, ly + h - 1, h3(Math.floor(x / 3), q, 17 + b) < 0.4 ? EA : GR, 1); if (i > w * 0.3) T(im, x, ly + h - 3, FL, i > w * 0.7 ? 2 : 1.6); }
    });
  }
  // two cracked panes: a star from a stone's strike, and a long running crack
  crack(im, 33, 70, [[-4, -3], [-3, -6], [-2, -5]]); crack(im, 33, 70, [[3, 5], [2, 7]]); crack(im, 33, 70, [[5, -2], [3, -1]]);
  crack(im, 119, 30, [[-3, 6], [-2, 9], [-4, 8], [-1, 5]]);
  // the bars over all, putty both sides; rust weeps from two glazing clips onto the glass
  for (let b = 0; b < 6; b++) barV(im, XS[b], 0, S, 4, 20 + b, { putty: true, flake: 0.1 });
  for (const [x, y] of [[46, 52], [89, 104]]) { bolt(im, x - 4, y, false); weep(im, x - 4, y + 2, 7, 1); }
  return im;
}

// 2. briar-burst sash (128): a heavy cast-iron sash: mullions (5 px) every 64, light bars (3 px) between them every 21/22, transoms (4 px)
// every 64 and light rails every 21: a grid of near-square panes, about half of them smashed out; jagged shards still held in the putty
// round each hole, the night beyond with more briar in silhouette; black-red briar canes thrust in through the holes and arching over the
// bars, side shoots, rose leaves, small hooked thorns, a few dull hips
function briarBurst() {
  const S = 128, im = mkI(S, LF, 0), VX = [0, 22, 43, 64, 86, 107, 128], HY = [0, 22, 43, 64, 86, 107, 128], holes = [];
  for (let a = 0; a < 6; a++) for (let c = 0; c < 6; c++) { const x0 = VX[a] + (a % 3 === 0 ? 5 : 3), y0 = HY[c] + (c % 3 === 0 ? 4 : 3), w = VX[a + 1] - x0, h = HY[c + 1] - y0, v = h3(a, c, 21);
    if (v < 0.48) { holes.push([x0, y0, w, h]); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T(im, x0 + i, y0 + j, LF, 0); }
    else pane(im, x0, y0, w, h, v < 0.75 ? 'fog' : 'clear', a * 6 + c, { sheen: v > 0.88 ? 5 : 0 });
  }
  // beyond the holes: the thicket outside, canes in silhouette (seen only through the holes)
  const out = mkI(S, LF, 0);
  for (const [pts, w] of [[[[-8, 30], [30, 12], [70, 20], [110, 6], [140, 12]], 3], [[[0, 80], [40, 64], [80, 74], [120, 58], [136, 66]], 3], [[[10, 128], [30, 100], [60, 112], [96, 96], [138, 108]], 2], [[[20, 0], [24, 40], [16, 70]], 2], [[[100, 20], [92, 54], [100, 90]], 2]])
    stem(out, pts, w, BK, 2, { tone: (t, u, side) => (side > 0 ? 2.6 : 1.6) });
  for (const [x0, y0, w, h] of holes) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = G(out, x0 + i, y0 + j); if (c !== idx(LF, 0)) P(im, x0 + i, y0 + j, c); }
  // shards left in the putty round each hole: triangles on the frame edges, pointing in, the glass tone with a lit edge
  holes.forEach(([x0, y0, w, h], hi) => { for (let e = 0; e < 4; e++) { if (h3(e, hi, 22) < 0.35) continue; const len = 3 + Math.floor(h3(e, hi, 23) * 6), base = 3 + Math.floor(h3(hi, e, 24) * 6), pos = Math.floor(h3(e, hi, 25) * Math.max(1, (e % 2 ? h : w) - base)), R = h3(hi, e, 26) < 0.5 ? FL : GR;
    for (let k = 0; k < len; k++) { const wk = Math.round(base * (1 - k / len)); for (let q = 0; q < wk; q++) { let X, Y, lit;
      if (e === 0) { X = x0 + pos + q + Math.round(k * 0.3); Y = y0 + k; lit = q === wk - 1; } else if (e === 2) { X = x0 + pos + q; Y = y0 + h - 1 - k; lit = q === wk - 1; }
      else if (e === 1) { X = x0 + w - 1 - k; Y = y0 + pos + q; lit = q === 0; } else { X = x0 + k; Y = y0 + pos + q; lit = q === 0; }
      T(im, X, Y, R, lit ? 2 : (R === FL ? 0.8 : 1.4)); } } } });
  // the sash: light bars and rails first, mullions and transoms over them, cast knuckles at the crossings
  for (let a = 0; a < 6; a++) if (a % 3) barV(im, VX[a], 0, S, 3, 30 + a, { flake: 0.18 });
  for (let c = 0; c < 6; c++) if (c % 3) barH(im, 0, HY[c], S, 3, 40 + c, { flake: 0.18 });
  for (const x of [0, 64]) barV(im, x, 0, S, 5, 50 + x, { flake: 0.14 });
  for (const y of [0, 64]) barH(im, 0, y, S, 4, 60 + y, { flake: 0.14 });
  for (const x of [0, 64]) for (const y of [0, 64]) glyph(im, x, y, 'abbbc|bdddc|bdddc|ecccc', { a: idx(BN, 1), b: idx(BN, 1), c: idx(FB, 0), d: idx(BN, 0), e: idx(FB, 0) });
  // the canes: heavy ones in from the holes, each with a side shoot; they wrap at the edges
  cane(im, [[30, 54], [38, 42], [52, 31], [72, 27], [92, 35], [108, 50], [114, 60]], (u) => 4 - u * 1.4, { seed: 1, leaves: 8, hips: [0.62] });
  cane(im, [[61, 38], [56, 28], [52, 20], [54, 12]], 2.2, { seed: 2, leaves: 3 });
  cane(im, [[98, 98], [88, 86], [74, 80], [56, 86], [40, 102], [30, 118], [24, 140]], (u) => 4 - u * 1.2, { seed: 3, leaves: 9, hips: [0.38] });
  cane(im, [[74, 80], [80, 68], [94, 62], [106, 64]], 2.2, { seed: 4, leaves: 3 });
  cane(im, [[12, 78], [4, 90], [-6, 98], [-18, 96], [-26, 86]], 3, { seed: 5, leaves: 5 });
  return roll(im, 11, 11);
}

// 3. algae-furred lights (128): timber sash bars 5 px, once painted white, flaking to grey wood; a meeting rail across at 60; every pane
// furred with green film in soft-edged colonies, thickest at its foot and along the bars where water lies, thin and broken at the head;
// one arc wiped clean across three panes with a cloth (clear glass in the sweep, the film pushed into a ridge along both edges), beads of
// condensation at the head of the wipe
function algaeGlass() {
  const S = 128, im = mkI(S, GR, 2), XS = [0, 26, 51, 77, 102, 128], RY = 60, f1 = field(301, S, 6, 9), f2 = field(302, S, 6, 18);
  const cx = 60, cy = 128, r0 = 40, r1 = 50;
  for (let b = 0; b < 5; b++) for (const [y0, h] of [[RY + 6, S - RY - 6], [0, RY]]) { const x0 = XS[b] + 6, w = XS[b + 1] - x0 - 1;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = x0 + i, y = wrap(y0 + j, S), foot = j / h, edge = Math.min(i, w - 1 - i);
      let th = Math.pow(foot, 1.1) * 2.1 - 0.55 + (edge < 2 ? 0.4 : 0) + f1(x, y) * 0.6 + f2(x, y) * 0.35 + (h3(x, Math.floor(y / 5), 304) - 0.5) * 0.25;
      const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), inWipe = y0 > 0 && d >= r0 && d <= r1 && y < 120;
      if (inWipe) th = d < r0 + 1.2 || d > r1 - 1.2 ? 1.6 : -1;                                                               // the wiped sweep: film pushed to its rims
      let R = LF, t = 1.4;
      if (th > 1.3) { R = VG; t = 1; } else if (th > 0.85) { R = GR; t = 2.4; } else if (th > 0.45) { R = GR; t = 1.8; } else if (th > 0.12) { R = GR; t = 1.2; }
      if (th <= 0.12 && i >= w - 2) t += 0.6;                                                                                    // clear glass lifts at its east edge
      if (inWipe && th < 0 && Math.round(d) === r0 + 4) t = 2;                                                                    // one cool sheen along the wiped glass
      T(im, x, y, R, t); } }
  // condensation beads gathered on the clean glass at the head of the sweep
  for (const [x, y] of [[31, 98], [41, 88], [57, 84], [72, 86], [86, 94]]) glyph(im, x, y, 'ab|cb', { a: idx(FL, 2), b: idx(FL, 1.4), c: idx(LF, 1) });
  // the timber: bars and the meeting rail (white paint over grey wood, flaking where the wet sits)
  const timber = (x, y, u, s, vert) => { const f = flaky(x, y, s, 0.2, vert); if (f) return [GM, u > 0.5 ? 1.4 : u < -0.5 ? 0.3 : 0.9]; return u > 0.5 ? [BN, 1] : u < -0.5 ? [FB, 0] : [BN, 0]; };
  for (let b = 0; b < 5; b++) for (let y = 0; y < S; y++) for (let i = 0; i < 5; i++) { const [R, t] = timber(XS[b] + i, y, i / 2 - 1, 70 + b, true); T(im, XS[b] + i, y, R, t); }
  for (let x = 0; x < S; x++) for (let j = 0; j < 6; j++) { const [R, t] = timber(x, RY + j, j === 0 ? 1 : j === 5 ? -1 : 0, 80, false); T(im, x, RY + j, R, t + (j === 4 ? -0.4 : 0)); }
  // the putty beads, and the algae creeping onto the rail's sill
  for (let b = 0; b < 5; b++) for (let y = 0; y < S; y++) { if (y >= RY && y < RY + 6) continue; T(im, XS[b] + 5, y, RB, 1); T(im, XS[b + 1] - 1, y, RB, 1.6); }
  for (let x = 0; x < S; x++) if (h3(Math.floor(x / 3), 1, 33) < 0.45) T(im, x, RY - 1, VG, 1);
  return roll(im, 13, 20);
}

// 4. torn trellis (128): a square trellis of 2 px laths (verticals in front, every 16) over a dark brick back wall in 8 px courses; a heavy
// briar cane has torn a hole through it (two cells gone, stubs splintered) and dragged the grid round it out of true; one lath hangs by its
// last nail; every lath casts its shadow down-left on the brick
function tornTrellis() {
  const S = 128, im = mkI(S, FS, 0), N = 8, pitch = 16, ox = 5, oy = 3;
  brick(im, 0, 0, S, S, { bond: 's', jt: [EA, 0.6], pick: (n, r, v) => [v < 0.3 ? EA : FS, v < 0.3 ? 1.4 : 0.6 + (v > 0.8 ? 0.6 : 0)] });
  // the drag: nodes near the cane's path are pulled down and to the right, along it (torus distance)
  const tw = (a) => wrap(a + S / 2, S) - S / 2;
  const node = (i, j) => { let x = ox + i * pitch, y = oy + j * pitch; const dx = tw(x - 60), dy = tw(y - 70), d = Math.hypot(dx, dy), f = 4.5 * Math.exp(-(d * d) / 1400); x += f * 0.6; y += f * 0.8; return [x, y]; };
  const gone = new Set(['v3,4', 'h3,4', 'h3,5', 'v4,4']), stubs = new Map([['v3,3', [0, 0.55]], ['h2,4', [0, 0.6]], ['v3,5', [0.4, 1]], ['h4,4', [0.45, 1]], ['h2,5', [0, 0.5]], ['v4,5', [0.5, 1]]]), hanging = 'h6,1';
  const lath = (ax, ay, bx, by, vert, seed, o = {}) => { const n = Math.max(Math.abs(bx - ax), Math.abs(by - ay)), u0 = o.u0 ?? 0, u1 = o.u1 ?? 1;
    for (let s = Math.round(n * u0); s <= Math.round(n * u1); s++) { const x = Math.round(ax + ((bx - ax) * s) / n), y = Math.round(ay + ((by - ay) * s) / n), endS = o.split && (u1 < 1 ? s > n * u1 - 3 : s < n * u0 + 3);
      for (const [i, j] of vert ? [[0, 0], [1, 0]] : [[0, 0], [0, 1]]) { if (endS && (i + j) && s % 2) continue; const st = flaky(x + i, y + j, seed, 0.16, vert), lit = vert ? i === 1 : j === 0;
        if (st) T(im, x + i, y + j, GM, lit ? 1.4 : 0.6); else T(im, x + i, y + j, lit ? BN : FB, lit ? 0.7 : 1); }
      lift(im, x - 1, y + 2 + (vert ? 0 : 1), -1); } };
  for (const vert of [false, true]) for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const key = (vert ? 'v' : 'h') + i + ',' + j, [ax, ay] = node(i, j), [bx, by] = vert ? node(i, j + 1) : node(i + 1, j);
    if (gone.has(key)) continue;
    if (key === hanging) { lath(ax, ay, ax + 4, ay + 14, false, 90 + i); continue; }                                              // torn off its east nail, hanging
    if (stubs.has(key)) { const [u0, u1] = stubs.get(key); lath(ax, ay, bx, by, vert, 90 + i, { u0, u1, split: true }); continue; }
    lath(ax, ay, bx, by, vert, 90 + i * 3 + j); }
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const k = 'v' + i + ',' + j; if (gone.has(k)) continue; const [x, y] = node(i, j); T(im, Math.round(x), Math.round(y), IR, 1); }
  // the briar that did it, through the hole and on through the grid
  cane(im, [[-14, 112], [14, 100], [40, 90], [60, 78], [76, 62], [90, 40], [96, 16], [94, -14]], (u) => 4.2 - u * 1.6, { seed: 7, leaves: 10, hips: [0.32, 0.74] });
  cane(im, [[60, 78], [50, 62], [36, 50], [24, 32], [18, 16], [6, 2], [-8, -4]], (u) => 3 - u * 0.9, { seed: 8, leaves: 7 });
  cane(im, [[90, 40], [106, 46], [120, 58], [136, 64]], 2.4, { seed: 9, leaves: 3 });
  return im;
}

// 5. pot-bank (128): the potting shed's store of pots against its dark boarded back: on each plank shelf (every 64) a honeycomb pyramid of
// pots laid on their sides, mouths out (a rolled rim lit up-right, the inner wall lit lower-left, the base deep inside with its drain
// hole), and beside it nested upright stacks (each pot's rim standing a pixel proud of the one under it), a long tom and a pan; the
// terracotta varies with the firing; two pots chipped
function potBank() {
  const S = 128, im = mkI(S, WD, 0);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const k = wrap(x, 11), t = k === 0 ? 0 : k === 10 ? 1.2 : 0.7; T(im, x, y, WD, t - (h3(Math.floor(x / 11), Math.floor(y / 40), 101) < 0.3 ? 0.4 : 0)); }
  const tc = (v) => (v < 0.3 ? -0.5 : v > 0.75 ? 0.5 : 0);                                                         // the firing: a darker batch, a paler one
  const mouth = (cx, cy, r, v, chip) => { const d = tc(v);
    for (let y = -r - 1; y <= r; y++) for (let x = -r - 1; x <= r; x++) { const X = x + 0.5, Y = y + 0.5, dd = Math.hypot(X, Y); if (dd > r + 0.2) continue; const l = (X * 0.7 - Y * 0.7) / Math.max(dd, 0.01);
      if (chip && dd > r - 2.4 && X > 1 && Y < -2 && X < 4) { T(im, cx + x, cy + y, FS, dd > r - 1.2 ? 0 : 4 + d); continue; }                // a chip out of the rim
      if (dd > r - 1.2) T(im, cx + x, cy + y, FS, 3 + d + (l > 0.4 ? 1 : l < -0.4 ? -1 : 0));                                            // the rolled rim, outer face
      else if (dd > r - 2.4) T(im, cx + x, cy + y, FS, 3.6 + d + (l > 0.2 ? 1 : l < -0.5 ? -0.8 : 0));                                   // the rim's lip
      else if (dd < r * 0.42) T(im, cx + x, cy + y, dd < 1.3 ? EA : FS, dd < 1.3 ? 0 : 1.4 + d + (l < -0.3 ? 0.4 : 0));                // the base inside, the drain hole
      else T(im, cx + x, cy + y, FS, (l < -0.35 ? 2.2 : 0.8) + d); } };                                                                    // the inner wall: lit lower-left
  // an upright pot: rim (2 rows, a pixel proud each side) over a body that tapers; or a nested stack, each pot's rim `gap` over the last
  const pot = (cx, yb, wTop, h, v, n = 1, gap = 5) => { const d = tc(v);
    const prof = (y0, rows, full) => { for (let j = 0; j < rows; j++) { const isRim = j < 2, wj = isRim ? wTop + 2 : Math.round(wTop - ((j - 2) / Math.max(1, full - 2)) * wTop * 0.3), xs = Math.round(cx - wj / 2);
      for (let i = 0; i < wj; i++) { const u = i / (wj - 1); let t = 3 + d + (u > 0.78 ? 0.8 : u < 0.2 ? -1 : 0); if (isRim) t += j === 0 ? 1 : 0.3; else if (j === 2) t -= 1; T(im, xs + i, y0 + j, FS, t); } } };
    prof(yb - h, h, h); for (let k = 1; k < n; k++) prof(yb - h - k * gap, gap, h); };
  for (const [sy, flip] of [[60, 0], [124, 1]]) {
    for (let x = 0; x < S; x++) { T(im, x, sy, WD, 3.4); T(im, x, sy + 1, WD, 2.6); T(im, x, sy + 2, WD, 2.2); T(im, x, sy + 3, WD, 1); }
    for (const bx of [10, 74]) glyph(im, bx, sy + 4, 'abbc|.ab.', { a: idx(WD, 1.6), b: idx(WD, 2.2), c: idx(WD, 2.6) });
    const px0 = flip ? 68 : 3, r = 6;
    [[4, 0], [3, 1], [2, 2]].forEach(([n, row]) => { for (let i = 0; i < n; i++) mouth(Math.round(px0 + r + row * 6.5 + i * 13), sy - r - row * 11, r, h3(i, row + flip * 5, 102), (i + row + flip) % 4 === 1 && row === 1); });
    const ux = flip ? 4 : 66;
    pot(ux + 7, sy, 13, 14, h3(1, flip, 103), 4, 5); pot(ux + 24, sy, 12, 12, h3(2, flip, 103), 3, 4);
    pot(ux + 38, sy, 9, 28, h3(3, flip, 103), 1);                                                                             // a long tom
    pot(ux + 52, sy, 15, 7, h3(4, flip, 103), 2, 4);                                                                          // pans, shallow
  }
  return im;
}

export const ITEMS = [
  { k: 'cv_glazing', title: 'Horticultural glazing: lapped panes in white cast-iron bars, palms pressed dark outside', kind: 'wall', paint: glazing },
  { k: 'cv_briar_burst', title: 'Briar-burst sash: smashed panes, briar thrust through the holes', kind: 'wall', paint: briarBurst },
  { k: 'cv_algae_glass', title: 'Algae-furred lights in timber sash bars, one arc wiped clean', kind: 'wall', paint: algaeGlass },
  { k: 'cv_torn_trellis', title: 'Torn trellis on a brick back wall, dragged out of true by briar', kind: 'wall', paint: tornTrellis },
  { k: 'cv_pot_bank', title: 'Pot-bank: terracotta pots on their sides and nested stacks on plank shelves', kind: 'wall', paint: potBank },
];

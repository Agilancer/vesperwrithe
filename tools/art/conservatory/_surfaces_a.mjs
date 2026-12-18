// Thorn Conservatory surfaces, part A (SURF builder): walls 1..5. Kit: _surfaces_kit.mjs.
// ROSTER (25: walls 11, floors 8, ceilings 6, no stairs; seamless both ways; each its own construction, no two a recolour)
//  WALLS (the back wall behind him; each mean luma <= 65 and p90 <= 110, the glass night and cold green, held under the floors' lit tops)
//   cv_glazing        128  Horticultural glazing: white cast-iron glazing bars 4 px with putty beads, tall panes LAPPED (no transoms),
//                          grime in every lap, panes clear / fogged / algae-footed, drop-runs wiped through the fog, two cracked,
//                          banana and fan-palm leaves pressed dark against the glass from outside, the moon's sheen on the clear ones
//   cv_briar_burst    256  Briar-burst sash: the glazing's own bars and laps (one pitch with cv_glazing), lapped panes in putty,
//                          each block its own run of panes; one smashed (jagged shards in the putty, lit broken edges, the thicket
//                          beyond), cracks from it, one young cane pushed in through it; the sash's paint a step down in the shade
//   cv_algae_glass    128  Algae-furred glazing: the glazing's bars and laps, panes furred green in colonies (thickest where water
//                          sits at the laps), a drop wiped down a third of them, beads, slime on the bars over the laps
//   cv_torn_trellis   256  Torn trellis: diamond lattice panels of 2 px laths (framed, nailed at the crossings) in two tiers at uneven
//                          widths over dark limewash; laths bowed by the damp, one panel gone (nail holes, stubs), one askew, one broken
//   cv_pot_bank       256  Pot-bank: plank shelves in two bays, staggered; on them groups and gaps of pots on their sides (a row
//                          or a short heap), nested stacks, long toms, pans, a pot lying in profile, a broken one
//   cv_flue_wall      256  Flue wall: brick in English garden-wall bond, the headers' blue flared ends in runs and patches, sooted
//                          high, damp-dark low; lime bloom in short uneven tide-lines, spalled lowest courses, the scars of a pipe run
//                          taken down (no pipes and no soot door: sw_pipe_run, ex_stove_scorch)
//   cv_pulhamite      256  Pulhamite fernery: cool cast-cement rockwork in beds that thicken, thin, pinch out and fault, lit only on
//                          their rounded tops (ochre lips), crooked joints, sparse tooling, moss cushions (ferns are props)
//   cv_fret_spandrel  256  Cast-iron fret spandrels: slim fluted columns with leaf capitals, a lattice beam, pierced leaf-and-tendril
//                          spandrel panels in white paint gone lime grey (a small bell at a crown), panes carrying the moon behind
//   cv_staging_wall   256  Staging: the potting shed's tongue-and-groove back, slatted staging in two bays of staggered tiers on
//                          knee braces; groups and gaps of seed trays, thumb pots, pans, labels, a pot upturned, a sieve on a nail
//   cv_nettle_bramble 128  Nettle and bramble mass: grey-green nettles in opposite pairs with tassels on square stems, through them
//                          arching bramble canes with three-leaflet leaves, layered dark to lit, deep gaps
//   cv_wardian_shelves 256 Wardian cases on iron shelves in two bays, staggered: groups and gaps of gabled, arched and flat cases
//                          on zinc trays, bell glasses, potted ferns, a bare tray; ferns inside, fogged glass, one pane gone
//  FLOORS (the ground in section: row 0 is the lit walking crust; the game shows the top 32 rows; the last row continues the first)
//   cv_quarry_basket  128  Basketweave quarry tiles in section: a course of long and short tiles (row 0 the worn top), lime joints
//                          of varied pitch, salt bloom, moss in a joint; the mortar bed, a brick-and-clay hardcore, loam
//   cv_pipe_trench     64  Hot-pipe trench: a cast-iron grating flush with row 0 (unbroken), slotted, over a trench lined with slate
//                          slabs on edge, two big pipes on rollers, ferns growing up between the pipes in the warm damp
//   cv_gravel_moss    128  Moss on pea gravel: a steady crust of small rounded pebbles (one cool ramp) with cushions of star moss,
//                          rammed hoggin, a cinder drainage bed, dark loam
//   cv_compost_shards 128  Potting compost: a steady lit crust over dark crumbly loam with small crocks lying at all angles, grit
//   cv_duckboards      64  Duckboards over the soak trough: long slats laid along the path on cross battens, the battens on
//                          rendered piers in a cement-rendered trough of level dark water, algae streaks, ferns in the damp
//   cv_glass_tiles    128  Broken glass on quarry tiles in section: a course of tiles, pale green slivers lodged in the joints and on
//                          the top (each with a moon glint), the screed, ash and clinker, loam
//   cv_root_heave     128  Root-heaved tiles in section: the quarry course lifted and canted over a bark-dark root, dark gaps under
//                          the lifted tiles, one cracked, the joints opened
//   cv_brick_edging    64  Rope-top edging path: a terracotta rope-top edging along the path (the twist moulded under its lit top),
//                          bricks on edge behind it in section, a sand bed
//  CEILINGS (the soffit is the last rows; the game shows the bottom 32 rows)
//   cv_ceil_glass_roof 128 The curved roof from below: glazing bars rising into the dark, a main rib with a pierced web every bay,
//                          purlins, the cast eaves plate and gutter along the foot
//   cv_ceil_briar_rafters 128 Vinery rafters: timber rafter feet on a wall plate, an old vine rod trained along under them,
//                          its five-lobed leaves and tendrils (the briar comes from the cane extras where a room wants it)
//   cv_ceil_purlins   128  Iron purlins with tie-rods: rusted I-section purlins, crossed tie-rods with turnbuckles, bolted cleats
//   cv_ceil_broken_sky 128 Broken roof: a frame of bars with the panes gone, night sky (stars in pairs), shards left in the putty,
//                          two whole panes left dark
//   cv_ceil_shade_blinds 128 Shade blinds: lath roller blinds hanging plumb from their rollers under the glass, let down to different
//                          lengths, one half rolled, one torn; tapes, pull cords to cleats, the sill beam along the foot
//   cv_ceil_lantern_ridge 128 Lantern ridge: the raised ventilating lantern's hinged lights propped open on quadrant arms, the
//                          rack-and-pinion shaft and its crank, the sill beam along the foot
import { P, G, T, h3, glyph, rect, line, lift, mkI, wrap, idx, roll, field, stem, cane, briarLeaf, hip, frond, pane, crack, run, flaky, ironPaint, shade,
  barV, barH, bolt, weep, brick, blot, grow, roseLeaf, teeth, lay, shelvesOf, boards, GXS, glazeLaps, glazePanes, paneT, WP, LF, GR, VG, FL, BN, FB, IR, RU, FS, BK, RT, WD, EA, MO, IC, SK, DP, RB, GM, ST } from './_surfaces_kit.mjs';

// banana and fan-palm leaves outside the glass, pressed against it: solid masses in two dark values, 0 (none), 1 (the leaf in shadow),
// 3 (its near half, pressed flat to the glass); the edges notched 2..3 px where the blade has split along its veins
function plantsBehind(S) {
  const L = [], tw = (a) => wrap(a + S / 2, S) - S / 2;
  // banana leaves: long blades at an angle, the near half the lighter value; the edge split into notches at irregular steps
  for (const [cx, cy, ang, len, wd, sd] of [[30, 40, -0.55, 50, 9, 1], [96, 90, 0.4, 56, 10, 2], [114, 14, 2.5, 34, 7, 3]]) L.push((x, y) => {
    const dx = tw(x - cx), dy = tw(y - cy), ax = Math.cos(ang), ay = Math.sin(ang), s = dx * ax + dy * ay, t = -dx * ay + dy * ax;
    if (s < -len / 2 || s > len / 2) return 0; const u = s / (len / 2), half = wd * Math.pow(Math.max(0, 1 - u * u), 0.6) * (u > 0 ? 1 : 0.8);
    if (Math.abs(t) > half) return 0;
    const k = Math.floor((s + len) / 6), f = (s + len) / 6 - k, side = t > 0 ? 1 : 0;
    if (h3(k, side, sd) < 0.5 && f > 0.25 && f < 0.25 + 0.3 + h3(k, side, sd + 9) * 0.15 && Math.abs(t) > half - 2.5 - h3(k, side, sd + 5)) return 0;
    return t < 0.5 ? 3 : 1; });
  // a fan palm: one solid fan from a hidden stalk, its rim split into fingers (notches 2..3 px wide, cut 5..8 px in)
  L.push((x, y) => { const cx = 66, cy = 134, dx = tw(x - cx), dy = (y > 64 ? y : y + S) - cy, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
    if (r < 12 || r > 46 || a > -0.45 || a < -2.7) return 0; const k = Math.floor((a + 2.7) / 0.2), f = (a + 2.7) / 0.2 - k;
    if (r > 46 - 4 * h3(k, 1, 31)) return 0;
    if (r > 38 - 3 * h3(k, 2, 31) && f < 2.5 / (r * 0.2)) return 0;
    return a < -1.7 ? 3 : 1; });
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
        if (pv === 3) T(im, x0 + i, ly + j, GR, fog ? 2 : 1.6); else T(im, x0 + i, ly + j, fog ? FL : LF, fog ? 0.4 : 0.3); }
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

// 2. briar-burst glazing (256): cv_glazing's grid (bars every 21/22 px, 4 px with putty, the panes lapped at the same rows), each 128
// block with its own run of clear, fogged and algae panes; one pane smashed out: jagged teeth still held in the putty round the hole,
// their broken edges lit, cracks run from it into the panes beside; the night beyond, the thicket dark through the glass and whole
// through the hole, one young cane pushed in through it and over a bar. The sash stands in the briar's shade: its paint a step down
function briarBurst() {
  const S = 256, im = mkI(S, LF, 0), O = mkI(S, null), panes = [];
  for (const [ox, oy] of [[0, 0], [128, 0], [0, 128], [128, 128]]) for (const pn of glazePanes(128)) panes.push({ ...pn, x: pn.x + ox, y: pn.y + oy, blk: ox / 128 + (oy / 128) * 2 });
  // outside: the thicket in the dark beyond the glass (one cane grown along it, its leaves), seen whole only through the hole
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) O.d[y * S + x] = idx(LF, h3(Math.floor(x / 9), Math.floor(y / 7), 210) < 0.25 ? 1 : 0);
  grow(O, [[110, 70], [134, 58], [156, 50], [176, 36], [190, 30], [214, 34], [236, 26]], { seed: 21, w0: 3, leaves: [0.2, 0.45, 0.62, 0.8], leafB: 1 });
  const HOLE = '1,2,1';
  let hole = null;
  for (const pn of panes) { const { b, q, x, y, w, h, blk } = pn;
    if (blk + ',' + b + ',' + q === HOLE) { hole = pn; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, G(O, x + i, y + j)); continue; }
    const v = h3(b + blk * 6, q, 211), kind = v < 0.3 ? 'clear' : v < 0.82 ? 'fog' : 'algae';
    pane(im, x, y, w, h, kind, b * 7 + q + 40 + blk * 50, { sheen: kind === 'clear' && v < 0.16 ? 5 + Math.floor(v * 40) : 0 });
    if (kind !== 'clear') for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) lift(im, x + i, y + j, -1);                   // the glass in the briar's shade, a step down
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const c = G(O, x + i, y + j); if (c === idx(LF, 0) || c === idx(LF, 1)) continue; T(im, x + i, y + j, kind === 'fog' ? FL : LF, kind === 'fog' ? 0.4 : 0.2); }
    if (kind === 'fog') for (let r = 0; r < 1 + ((b + q + blk) % 2); r++) { const rx = x + 2 + Math.floor(h3(r, q * 7 + b, 212 + blk) * (w - 4)), ry = y + 2 + Math.floor(h3(r, q, 213 + b + blk) * 5); run(im, rx, ry, 6 + Math.floor(h3(q, r, 214 + b + blk) * (h - 14)), idx(LF, 1.6), { wob: r === 1 }); }
    // the lap at its foot, as cv_glazing's: the pane's lit lower edge, the double glass, the grime line; the grime under it on the next
    for (let i = 0; i < w; i++) { if (i > w * 0.3) T(im, x + i, y + h - 3, i > w * 0.7 ? FL : LF, i > w * 0.7 ? 1 : 2); T(im, x + i, y + h - 2, GR, 2); T(im, x + i, y + h - 1, h3(Math.floor((x + i) / 3), q, 215 + b) < 0.4 ? EA : GR, 0); T(im, x + i, y, EA, 1); } }   // laps built as cv_glazing's
  // teeth: what the stone left of the pane, jagged triangles of glass held in the putty round the hole
  teeth(im, hole.x, hole.y, hole.w, hole.h, 240, { R: FL, b: 0.9 });
  // cracks run from the hole into the whole panes beside it
  crack(im, hole.x + hole.w + 6, hole.y + 9, [[3, 5], [1, 6], [3, 4]]); crack(im, hole.x - 6, hole.y + hole.h - 6, [[-3, 4], [-2, 6]]); crack(im, hole.x + 5, hole.y + hole.h + 4, [[2, 5], [-1, 6]]);
  // the bars over the glass, putty both sides; rust weeps from two glazing clips
  // (this sash stands in the briar's shade: its paint a step down, the putty blackened)
  const DOWN = new Map([[idx(WP, 2), idx(WP, 1)], [idx(WP, 1), idx(WP, 0)], [idx(WP, 0), idx(GM, 0)], [idx(GM, 0), idx(EA, 1)]]);
  for (let n = 0; n < 12; n++) { const bx = GXS[n % 6] + (n >= 6 ? 128 : 0); barV(im, bx, 0, S, 4, 230 + n * 3, { putty: true, flake: 0.18 });
    for (let y = 0; y < S; y++) { for (let i = 0; i < 4; i++) { const c = G(im, bx + i, y); if (DOWN.has(c)) P(im, bx + i, y, DOWN.get(c)); }
      T(im, bx - 1, y, EA, 1); T(im, bx + 4, y, h3(n, y >> 2, 233) < 0.5 ? EA : RB, h3(n, y >> 2, 233) < 0.5 ? 2 : 1); } }
  for (const [x, y] of [[66, 30], [237, 148], [131, 205]]) { bolt(im, x - 4, y, false); weep(im, x - 4, y + 2, 6, 1); }
  // one young cane pushed in through the hole and over the bar beside it, ending in a tip
  grow(im, [[hole.x + 9, hole.y + 14], [hole.x + 15, hole.y + 9], [hole.x + 22, hole.y + 7], [hole.x + 29, hole.y + 9], [hole.x + 33, hole.y + 14]], { seed: 23, w0: 2.2, leaves: [0.6] });
  return im;
}

// 3. algae-furred glazing (128): cv_glazing's grid again (the same bars, putty and laps, so the three butt and alternate), but here the
// panes are furred with green film: soft colonies, thick at each pane's foot where the water lies on the lap, thin and broken at its
// head, one bay greener than the next (the drip line of the gutter above); drops have run down through the film and left clean
// trails; beads stand at the head of the clearer panes; the slime has crept onto the bars' feet at the laps; the paint flakes more
function algaeGlass() {
  const S = 128, im = mkI(S, GR, 2), f1 = field(301, S, 6, 9), f2 = field(302, S, 6, 18), f3 = field(305, S, 3, 2), col = mkI(S, null);
  // colonies: rounded spots of thicker, older film (radius 2..5), their rims a step thicker still
  for (let k = 0; k < 46; k++) { const cx = Math.floor(h3(k, 1, 312) * S), cy = Math.floor(h3(k, 2, 312) * S), r = 2 + h3(k, 3, 312) * 3.4;
    blot(col, cx, cy, Math.round(r), Math.max(2, Math.round(r * 0.8)), k, (X, Y, e) => { const c = G(col, X, Y), v = e > 0.72 ? 2 : 1; if (!(c >>> 24) || (c & 255) < v) P(col, X, Y, 0xff000000 | v); }); }
  for (const { b, q, x, y, w, h } of glazePanes(S)) { const bay = f3(x + w / 2, y + h / 2), trail = h3(b, q, 306) < 0.3 ? [x + 2 + Math.floor(h3(q, b, 307) * (w - 4)), 3 + Math.floor(h3(b, q, 313) * h * 0.4)] : null;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = wrap(y + j, S), foot = j / h, edge = Math.min(i, w - 1 - i), cv = G(col, X, Y), cc = cv >>> 24 ? cv & 255 : 0;
      let th = 0.32 + Math.pow(foot, 1.6) * 1.3 + (edge < 2 ? 0.25 : 0) + f1(X, Y) * 0.5 + f2(X, Y) * 0.25 + bay * 0.55 + (cc === 2 ? 0.75 : cc === 1 ? 0.5 : 0) - (j < 3 ? 0.35 : 0);
      if (trail && j > trail[1] && j < h - 3 && i === trail[0] - x + (j > trail[1] + h * 0.3 ? 1 : 0)) th = -0.2;            // a drop ran down here and cleared it
      let R = LF, t = 1;
      if (th > 1.45) { R = VG; t = 1; } else if (th > 1.05) { R = GR; t = 3; } else if (th > 0.6) { R = GR; t = 2; } else if (th > 0.2) { R = GR; t = 1; }
      if (th <= 0.2 && i >= w - 2) t += 1;                                                                                        // clear glass lifts at its east edge
      T(im, X, Y, R, t); }
    if (trail) glyph(im, trail[0] + 1, y + h - 3, 'a|b', { a: idx(FL, 2), b: idx(VG, 0) });
    // beads at the head of a clearer pane: 2 px, lit up-right
    if (bay < 0) for (let k = 0; k < 2 + (q % 2); k++) { const bx = x + 2 + Math.floor(h3(k, b * 9 + q, 308) * (w - 5)), by = y + 1 + Math.floor(h3(q, k, 309 + b) * 4); glyph(im, bx, by, 'ab|cb', { a: idx(FL, 2), b: idx(FL, 1.4), c: idx(LF, 1) }); }
    // the lap: water lying along it, a lit edge of the pane over, the film thickest under it
    for (let i = 0; i < w; i++) { if (i > w * 0.3) T(im, x + i, y + h - 3, GR, i > w * 0.7 ? 3 : 2.6); T(im, x + i, y + h - 2, VG, 1); T(im, x + i, y + h - 1, VG, h3(Math.floor((x + i) / 3), q, 310 + b) < 0.75 ? 0 : 1); T(im, x + i, y, VG, 0); } }   // laps built as cv_glazing's, the water standing in them
  // the bars and their putty; slime crept onto each bar at the laps, up its west side
  for (let b = 0; b < 6; b++) { barV(im, GXS[b], 0, S, 4, 320 + b * 5, { putty: true, flake: 0.2 });
    for (let y = 0; y < S; y++) { const X = GXS[b]; T(im, X - 1, y, GR, 1); T(im, X + 4, y, h3(b, y >> 2, 312) < 0.6 ? GR : VG, 2);           // the putty furred green
      for (let i = 0; i < 2; i++) { const c = G(im, X + i, y); if (c === idx(WP, 0) || c === idx(GM, 0)) T(im, X + i, y, i ? VG : GR, i ? 0 : 1); }    // a film over the shaded face
      if (G(im, X + 3, y) === idx(WP, 2)) T(im, X + 3, y, WP, 1); if (G(im, X + 2, y) === idx(WP, 1) && h3(b, y >> 3, 314) < 0.55) T(im, X + 2, y, GR, 2); }
    for (const ly of glazeLaps(b)) { const n = 3 + Math.floor(h3(b, ly, 311) * 6); for (let j = 0; j < n; j++) for (let i = 0; i < (j < n / 2 ? 2 : 1); i++) T(im, GXS[b] + i, ly - j, VG, j < 2 ? 1 : 0); } }
  return im;
}

// 4. torn trellis (256): diamond trellis in made panels (each framed in a 2 px lath, its lattice of 2 px laths, the up-right ones laid
// over the down-right ones, a nail at every crossing, set out from its own corner so the diamonds jump at each join), two tiers of
// panels at uneven widths on a back wall of calm dark limewash. The damp has bowed the laths here and there; one panel is gone (bare
// wash, its nail holes, splintered stubs still nailed at its edge), one hangs askew from its top nail (standing off the wall, its shadow
// deeper, the wash it covered bare), one has lost its lower laths in a ragged break. No briar in the fill (the ex_cane_* extras)
function tornTrellis() {
  const S = 256, im = mkI(S, GM, 0), tw = (a) => wrap(a + S / 2, S) - S / 2;
  // the panels: two tiers at uneven widths, each with its lattice's own phase; one gone, one askew from its nail, one broken low
  const PAN = [], tiers = [[0, 112, [10, 74, 150, 214]], [112, 144, [40, 98, 170, 236]]];
  tiers.forEach(([y0, h, xs], ti) => xs.forEach((x0, n) => PAN.push({ x0, y0, w: wrap(xs[(n + 1) % xs.length] - x0, S), h, ph: Math.floor(h3(ti, n, 405) * 16), key: ti + ',' + n })));
  const GONE = '0,2', ASKEW = '1,1', BROKE = '1,3', TH = 0.075, ct = Math.cos(TH), st = Math.sin(TH);
  // the laths bowed by the damp at a few uneven places
  const BOW = [[44, 58, 2.6, 1.2], [196, 30, -2.2, 1.8], [128, 210, 2.2, -1.6], [228, 160, -1.8, -1.4]];
  const bow = (x, y) => { let dx = 0, dy = 0; for (const [px, py, vx, vy] of BOW) { const ex = tw(x - px), ey = tw(y - py), w = Math.exp(-(ex * ex + ey * ey) / 420); dx += vx * w; dy += vy * w; } return [dx, dy]; };
  // what a panel shows at its local (lu, lv): 0 nothing, else [family, side] (family 2 the frame, 1 up-right on top, 0 down-right)
  const at = (pn, lu, lv, bx = 0, by = 0) => { if (lu < 0 || lv < 0 || lu >= pn.w || lv >= pn.h) return 0;
    if (lu < 2 || lu >= pn.w - 2 || lv < 2 || lv >= pn.h - 2) return [2, lu < 2 ? 0 : lu >= pn.w - 2 ? 1 : lv < 2 ? 1 : 0];
    const u = lu - bx + pn.ph, v = lv - by, a = wrap(Math.floor(u - v / 2), 16), b = wrap(Math.floor(u + v / 2), 16);
    return b < 2 ? [1, b] : a < 2 ? [0, a] : 0; };
  const cross = (pn, lu, lv) => { const u = lu + pn.ph, v = lv; return wrap(Math.floor(u - v / 2), 16) === 0 && wrap(Math.floor(u + v / 2), 16) === 0 && wrap(Math.floor(v), 2) === 0; };
  const nail = (x, y) => glyph(im, x, y, 'ab', { a: idx(IR, 3), b: idx(IR, 1) }), hole = (x, y) => glyph(im, x, y, 'ab', { a: idx(EA, 0), b: idx(EA, 1) });
  const L = new Map(), NAILS = [];
  for (const pn of PAN) { if (pn.key === GONE || pn.key === ASKEW) continue;
    for (let lv = 0; lv < pn.h; lv++) for (let lu = 0; lu < pn.w; lu++) { const x = wrap(pn.x0 + lu, S), y = wrap(pn.y0 + lv, S), [bx, by] = bow(x, y);
      if (pn.key === BROKE && lv > pn.h * 0.52 + 22 * h3(Math.floor((lu + lv / 2) / 5), Math.floor((lu - lv / 2) / 5), 406) - (lu < 2 || lu >= pn.w - 2 ? -20 : 0)) continue;   // broken off low, ragged
      const q = at(pn, lu, lv, bx, by); if (q) L.set(y * S + x, [q[0], q[1], 1]); if (q && q[0] !== 2 && cross(pn, lu - bx, lv - by)) NAILS.push([x, y]); } }
  // the panel that is gone: its nail holes in the bare wash, and a few splintered stubs still nailed at its edge
  { const pn = PAN.find((p) => p.key === GONE);
    for (let lv = 0; lv < pn.h; lv++) for (let lu = 0; lu < pn.w; lu++) T(im, pn.x0 + lu, pn.y0 + lv, WP, 0);                       // the wash it sheltered, cleaner
    for (let lv = 2; lv < pn.h - 2; lv++) for (let lu = 2; lu < pn.w - 2; lu++) if (cross(pn, lu, lv)) { const x = pn.x0 + lu, y = pn.y0 + lv, edge = lu < 12 || lv < 12 || lu > pn.w - 13;
      if (edge && h3(lu, lv, 407) < 0.45) { const r = 3 + Math.floor(h3(lu, lv, 408) * 5);
        for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const q = at(pn, lu + i, lv + j); if (q && q[0] !== 2 && Math.abs(i) + Math.abs(j) / 2 <= r - (q[0] ? 0 : 2)) L.set(wrap(y + j, S) * S + wrap(x + i, S), [q[0], q[1], 1]); }
        NAILS.push([x, y]); }
      else hole(x, y); }
    for (const [lu, lv] of [[1, 20], [pn.w - 3, 64], [30, 1], [1, 90]]) hole(pn.x0 + lu, pn.y0 + lv); }
  // the askew panel: hung from its top-left nail, turned a little so its right side drops and its foot swings out over its neighbour
  const AK = new Map(), pa = PAN.find((p) => p.key === ASKEW), nx = pa.x0 + 3, ny = pa.y0 + 3, fw = (lu, lv) => [Math.round(nx + (lu - 3) * ct - (lv - 3) * st), Math.round(ny + (lu - 3) * st + (lv - 3) * ct)];
  const off = (x, y) => { const dx = x - nx, dy = y - ny, ru = dx * ct + dy * st + 3, rv = -dx * st + dy * ct + 3; return ru < -1 || rv < -1 || ru > pa.w || rv > pa.h; };
  for (let lv = 0; lv < pa.h; lv++) for (let lu = 0; lu < pa.w; lu++) if (off(pa.x0 + lu, pa.y0 + lv)) T(im, pa.x0 + lu, pa.y0 + lv, WP, 0);   // the wash it swung off, cleaner
  for (let lv = 0; lv < pa.h; lv++) for (let lu = 0; lu < pa.w; lu++) { const q = at(pa, lu, lv); if (!q) continue; const [x, y] = fw(lu, lv), k = wrap(y, S) * S + wrap(x, S); AK.set(k, [q[0], q[1], 2]); L.delete(k); }
  for (let lv = 2; lv < pa.h - 2; lv++) for (let lu = 2; lu < pa.w - 2; lu++) if (cross(pa, lu, lv) && off(pa.x0 + lu, pa.y0 + lv)) hole(pa.x0 + lu, pa.y0 + lv);   // its old nail holes
  // the shadows, down-left (deeper under the panel that stands off the wall), then the laths, then the nails
  const has = (M, x, y) => M.has(wrap(y, S) * S + wrap(x, S));
  for (const k of L.keys()) { const x = k % S, y = Math.floor(k / S); if (!has(L, x - 1, y + 2) && !has(AK, x - 1, y + 2)) lift(im, x - 1, y + 2, -1); }
  for (const k of AK.keys()) { const x = k % S, y = Math.floor(k / S); if (!has(AK, x - 2, y + 4)) lift(im, x - 2, y + 4, -1); }
  const paint = (M) => { for (const [k, [fam, sd]] of M) { const x = k % S, y = Math.floor(k / S);
    if (fam === 2) T(im, x, y, WD, sd ? 3.6 : 2.2); else if (fam === 1) T(im, x, y, WD, sd === 0 ? 4 : 2.6); else T(im, x, y, WD, sd === 1 ? 3.4 : 2);
    if (h3(Math.floor(x / 5), Math.floor(y / 6), 409 + fam) < 0.16) lift(im, x, y, -1); } };            // weathered patches in the timber
  paint(L); paint(AK);
  for (const [x, y] of NAILS) if (has(L, x, y)) nail(x, y);
  for (let lv = 2; lv < pa.h - 2; lv++) for (let lu = 2; lu < pa.w - 2; lu++) if (cross(pa, lu, lv)) { const [x, y] = fw(lu, lv); if (has(AK, x, y)) nail(x, y); }
  nail(nx, ny - 1);                                                                                                   // the one nail it hangs from
  return roll(im, 0, 50);                                                                                             // the seam inside a tier
}

// 5. pot-bank (256): the potting shed's store of pots against its dark boarded back, on plank shelves in two bays whose shelves are
// staggered (an upright between the bays, cleats under the shelf ends, a bracket mid-span); on each shelf groups and gaps: pots laid on
// their sides mouths out (a rolled rim lit up-right, the inner wall lit lower-left, the drain hole deep inside) in a row or a short heap,
// nested upright stacks (each rim a pixel proud of the one under it), long toms, stacked pans, a pot lying in profile, a broken one in
// shards; the terracotta varies with the firing; the odd rim chipped
function potBank() {
  const S = 256, im = mkI(S, WD, 0), BX = boards(S, 11);
  for (let b = 0; b < BX.length - 1; b++) { const x0 = BX[b], w = BX[b + 1] - x0;
    for (let y = 0; y < S; y++) for (let i = 0; i < w; i++) T(im, x0 + i, y, WD, (i === 0 ? 0 : i === w - 1 ? 1.2 : 0.7) - (h3(b, Math.floor((y + b * 13) / 44), 101) < 0.3 ? 0.4 : 0)); }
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
  // a pot lying in profile, its rim to one side: the body tapers to the foot, lit along its top, dark along its belly
  const lying = (x, yb, L, dm, v, rimL) => { const d = tc(v);
    for (let i = 0; i < L; i++) { const u = rimL ? i / (L - 1) : 1 - i / (L - 1), rim = u < 0.14, hh = rim ? dm : Math.round(dm - u * dm * 0.3);
      for (let j = 0; j < hh; j++) { const q = j / (hh - 1); T(im, x + i, yb - 1 - j, FS, 3 + d + (q > 0.8 ? 1 : q < 0.3 ? -1 : 0) + (rim ? 0.4 : 0) + (u > 0.95 ? -0.6 : 0)); } } };
  // a broken pot: the rim half standing, shards about it, their broken edges lit up-right
  const shards = (x, yb, v) => glyph(im, x, yb - 6, '..ab.......|.acbb......|accdb...b..|accdd..abc.|.cdd.a.ccd.|..d.acc.dd.', { a: idx(FS, 4 + tc(v)), b: idx(FS, 3 + tc(v)), c: idx(FS, 2.4 + tc(v)), d: idx(FS, 1.4) });
  const BAYS = [{ x0: 6, x1: 124, ys: [34, 100, 150, 222] }, { x0: 130, x1: 256, ys: [60, 118, 186, 246] }];
  for (const px of [0, 124]) for (let y = 0; y < S; y++) for (let i = 0; i < 6; i++) T(im, px + i, y, WD, i === 5 ? 2.6 : i === 0 ? 1 : 1.8 + (i === 4 ? 0.4 : 0));   // the uprights
  BAYS.forEach(({ x0, x1, ys }, bi) => shelvesOf(ys, S).forEach(({ y: sy, clear }, si) => {
    for (let x = x0; x < x1; x++) { T(im, x, sy, WD, 3.4); T(im, x, sy + 1, WD, 2.6); T(im, x, sy + 2, WD, 2.2); T(im, x, sy + 3, WD, 1); }   // the plank
    for (const [bx, g] of [[x0, 'abbc|ab..'], [x1 - 4, 'abbc|..bc'], [Math.round((x0 + x1) / 2) - 2, 'abbc|.ab.']]) glyph(im, bx, sy + 4, g, { a: idx(WD, 1.6), b: idx(WD, 2.2), c: idx(WD, 2.6) });
    const seed = 110 + bi * 10 + si, H = clear - 4;
    let last = -1;
    lay(x0, x1, seed, (k, v, room) => { let v2 = h3(k, seed, 104); const r = v < 0.5 ? 5 : 6, sp = 2 * r + 1;
      if ((v2 < 0.3) === (last === 0)) v2 = last === 0 ? 0.3 + v2 * 0.7 : v2; last = v2 < 0.3 ? 0 : 1;                           // never two heaps side by side
      if (v2 < 0.3 && room >= 2 * sp) { const n = Math.min(Math.floor(room / sp), 2 + Math.floor(v * (r === 5 ? 4 : 3))), m = v2 < 0.13 && H > 4 * r ? Math.max(1, n - 1 - Math.floor(h3(k, seed, 105) * 2)) : 0, sh = h3(k, seed, 106) < 0.5 ? 0 : n - m;
        return { w: n * sp, draw: (x) => { for (let i = 0; i < n; i++) mouth(x + r + i * sp, sy - r - 1, r, h3(i, k + seed, 102), h3(i, k, seed) < 0.12);
          for (let i = 0; i < m; i++) mouth(x + r + Math.round((i + sh + 0.5) * sp) - (sh ? sp : 0), sy - r - 1 - (2 * r - 1), r, h3(i, k + seed, 107), false); } }; }
      if (v2 < 0.52) { const wT = 9 + Math.floor(v * 7), h = 8 + Math.floor(h3(k, seed, 108) * 7), n = Math.max(1, Math.min(6, 1 + Math.floor(h3(k, seed, 109) * 6), Math.floor((H - h) / 5) + 1));
        return { w: wT + 2, draw: (x) => pot(x + (wT + 2) / 2, sy, wT, h, h3(k, seed, 103), n, 4 + (wT > 12 ? 1 : 0)) }; }
      if (v2 < 0.64 && H > 18) { const wT = 7 + Math.floor(v * 3), h = Math.min(H - 2, 18 + Math.floor(h3(k, seed, 108) * 10));
        return { w: wT + 2, draw: (x) => pot(x + (wT + 2) / 2, sy, wT, h, h3(k, seed, 103), 1) }; }                                   // a long tom
      if (v2 < 0.78) { const wT = 13 + Math.floor(v * 5), n = 1 + Math.floor(h3(k, seed, 109) * 3);
        return { w: wT + 2, draw: (x) => pot(x + (wT + 2) / 2, sy, wT, 6, h3(k, seed, 103), n, 3) }; }                               // pans
      if (v2 < 0.9) { const L = 12 + Math.floor(v * 6), dm = 8 + Math.floor(h3(k, seed, 108) * 3); return { w: L, draw: (x) => lying(x, sy, L, dm, h3(k, seed, 103), h3(k, seed, 110) < 0.5) }; }
      return { w: 11, draw: (x) => shards(x, sy, h3(k, seed, 103)) }; });
  }));
  return im;
}

export const ITEMS = [
  { k: 'cv_glazing', title: 'Horticultural glazing: lapped panes in white cast-iron bars, palms pressed dark outside', kind: 'wall', paint: glazing },
  { k: 'cv_briar_burst', title: 'Briar-burst glazing: a lapped pane smashed in the putty, the thicket beyond, a young cane in through it', kind: 'wall', paint: briarBurst },
  { k: 'cv_algae_glass', title: 'Algae-furred glazing: lapped panes furred green in colonies, drops wiped down some', kind: 'wall', paint: algaeGlass },
  { k: 'cv_torn_trellis', title: 'Torn diamond lath trellis panels on dark limewash, one gone, one hanging askew, the laths bowed', kind: 'wall', paint: tornTrellis },
  { k: 'cv_pot_bank', title: 'Pot-bank: terracotta pots on their sides, nested stacks, long toms and pans in groups on staggered plank shelves', kind: 'wall', paint: potBank },
];

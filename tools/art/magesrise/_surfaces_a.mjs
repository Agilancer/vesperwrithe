// Mages' Rise surfaces, part A: the first five walls (ablaq, nail-ward ashlar, interlace screen, runic drum, spell-scorched stone).
// ROSTER (25: walls 11, floors 8, ceilings 6, no stairs; 128 x 128 unless marked 64; seamless both ways)
//  walls (A, B, C)
//   mr_ablaq            Ablaq banding                 alternating courses of pale blue-grey limestone and violet-black basalt, long
//                                                     blocks, joggled joints in the dark courses, lime bloom washed down onto the dark
//   mr_nailward         Nail-ward ashlar              large dressed ward-stone blocks with brass ward-nails driven in constellations,
//                                                     joined by etched lines (some still glowing violet, some spent), tarnish under nails
//   mr_interlace        Interlace ward-lattice (64)   a pierced stone screen in framed panels: diagonal straps weaving over and under,
//                                                     a ring knotted round every crossing, dark behind, brass pins at the frame corners
//   mr_runic_drum       Runic drum masonry            a stair turret's round courses (blocks foreshortened toward its sides, banded for
//                                                     roundness) under a projecting string course with runes cut round it
//   mr_scorched         Spell-scorched stone          dressed courses struck by spells: blast scars fused to violet-black glass with
//                                                     flow ridges and a moon glint, soot thrown upward, radial cracks, spatter
//   mr_crystal_outcrop  Crystal outcrop               stratified bedrock of the Rise, ledged and jointed, with violet and blue crystal
//                                                     clusters breaking out along its joints
//   mr_ward_plaster     Stencilled ward-plaster       blue-washed plaster: a sparse diaper of stencilled ward-knots, a glyph border,
//                                                     a darker dado with stencilled panels; plaster flaked away to stone in places
//   mr_chain_sealed     Chain-sealed wall             a glyph-banded ward wall with the Duke's dull ochre chains swagged across it
//                                                     from iron staples, padlocked at the staples, a loose end hanging
//   mr_bell_wall        Ward-bell wall                rows of small bronze ward-bells on iron rails bracketed to dark stone, each with
//                                                     its glyph tag; sizes vary, one hook empty, one bell cracked
//   mr_voussoir         Glyph-key blind arcade        a run of narrow blind arches on imposts, the keystone of each cut with its own
//                                                     glowing glyph, recessed infill of small courses, a cornice over
//   mr_slate_skin       Slate-hung tower skin (64)    lozenge-cut slates hung on point in offset rows, each a diamond with its shadow
//                                                     on the slate below, copper tingles, one slipped to the batten
//  floors (D)  (row 0 is the lit walking crust; the game shows the top 32 rows; the last row is a lit arris)
//   mr_tumbling         Tumbling-block marquetry (64) a lit coping over a band of small three-stone rhombs (pale, violet, black)
//                                                     between brass fillets, plain flags under
//   mr_ward_circle      Ward-circle frieze            one brass-ringed ward circle with its glyph band and crystal boss inlaid in the
//                                                     floor's face every 128, plain dark flags between
//   mr_glyph_threshold  Glyph-cut threshold slabs     long worn threshold slabs, glyph rows cut along their faces, smaller courses under
//   mr_plinth_flags     Stepped plinth flags (64)     the Rise's plinth: every course a step, its weathered set-off lit, shadow under
//   mr_crystal_bedrock  Crystal-shot bedrock          the rock in section: cut geodes with agate rims and crystal teeth, crystal veins
//  floors (E)
//   mr_loggia_paving    Loggia pavement (64)          polished onyx-banded slabs (wavy laminae) on a mortar bed over a dark course
//   mr_ward_channel     Grated ward channel (64)      a channel cut in the floor every 64, an iron grate over it, ward water lying
//                                                     level in it with one cool sheen row and a faint violet glow
//   mr_crystal_gravel   Crystal-and-slate gravel (64) angular slate flakes lying flat and crystal shards in dark grit
//  ceilings (E)  (the soffit is the last rows; the game shows the bottom 32 rows)
//   mr_ceil_coffers     Coffered ceiling (64)         deep square coffers in stepped frames, a ward-sigil rosette in each
//   mr_ceil_ribs        Loggia rib vault (64)         pointed transverse ribs on small corbels, coursed webbing, a glyph boss at each apex
//   mr_ceil_cone        Tower cone of rafters         the inside of a turret's conical roof: rafters fanning to the apex, iron collar
//                                                     rings, boarding between, a wall plate at the soffit
//   mr_ceil_orb_vault   Lantern vault with orbs (64)  a row of saucer domes, a ward-orb hung on a short chain in each, coursed rings
//   mr_ceil_star        Pierced-star soffit (64)      a stone slab pierced with eight-point stars and crosses, dark behind
//   mr_ceil_beam_ends   Interlace beam ends (64)      heavy beams running into the room, their carved ends knotted with interlace,
//                                                     boarded ceiling between
import { roll, P, G, T, h3, glyph, rect, lift, mkI, idx, wrap, blot, ring, RUNES, RUNES_S, cut, wardCut, deadCut, etch, stud, courses, block, chip, drumT,
  PL, ST, DP, IR, AU, BZ, GV, GB, IC, MO, CL } from './_surfaces_kit.mjs';

const S = 128;

// 1. ablaq: courses of pale limestone and violet-black basalt in turn, the dark blocks joggled, lime washed out of the pale joints
function ablaq() {
  const im = mkI(S, DP, 1), hs = [11, 10, 11, 10, 11, 11, 11, 10, 11, 10, 11, 11], joggles = [];
  courses(S, hs, (j, n, v) => (j % 2 ? 34 + Math.floor(v * 26) : 22 + Math.floor(v * 24)), (x, y, w, h, j, n, v) => {
    if (j % 2 === 0) { const b = v < 0.22 ? 4 : v > 0.82 ? 5 : 4.4;                                // limestone: pale, a soft lit arris
      block(im, x, y, w, h, ST, b, { jt: idx(DP, 1), hi: 1, e: 0.6 });
      for (let k = 0; k < 2; k++) if (h3(n, j + k, 11) < 0.45) { const sx = x + 3 + Math.floor(h3(n, k, 12) * (w - 8)), sy = y + h - 4; for (let i = 0; i < 3; i++) { lift(im, sx + i, sy, -1); if (i < 2) lift(im, sx + i + 1, sy + 1, -1); } }   // rain-sugared feet
      if (h3(n, j, 13) < 0.4) chip(im, x + w - 2, y + 1, ST, b, 3);
    } else { const b = v < 0.3 ? 1 : 1.4;                                                             // basalt: dark, a hard moon arris
      block(im, x, y, w, h, PL, b, { jt: idx(DP, 0), hi: 1.6, e: 0.8 });
      if (w > 30 && h3(n, j, 14) < 0.55) joggles.push([x, y, h]); }
  }, 3);
  // a joggled joint: the dark course's joint steps 3 px east halfway down, so the blocks lock
  for (const [x, y, h] of joggles) { const m = y + (h >> 1); for (let yy = m + 1; yy < y + h; yy++) { const face = G(im, x - 2, yy), ar = G(im, x - 1, yy); P(im, x, yy, face); P(im, x + 1, yy, face); P(im, x + 2, yy, ar); P(im, x + 3, yy, idx(DP, 0)); }
    for (let i = 0; i <= 3; i++) P(im, x + i, m, idx(DP, 0)); }
  // lime bloom: pale streaks washed from the joint under a limestone course down the basalt below it
  let y = 0; hs.forEach((h, j) => { if (j % 2) for (let k = 0; k < 4; k++) { const sx = Math.floor(h3(j, k, 21) * S), len = 3 + Math.floor(h3(j, k, 22) * 5);
      if (h3(j, k, 23) < 0.6) for (let jj = 0; jj < len; jj++) { T(im, sx, y + 2 + jj, PL, jj < len - 2 ? 3 : 2); if (jj < len - 3) T(im, sx + 1, y + 2 + jj, PL, 2.6); } }
    y += h; });
  return im;
}

// 2. nail-ward ashlar: big dressed blocks; brass ward-nails driven in constellations across them, joined by etched lines
function nailward() {
  const im = mkI(S, DP, 0), hs = [22, 21, 21, 22, 21, 21];
  courses(S, hs, (j, n, v) => 36 + Math.floor(v * 26), (x, y, w, h, j, n, v) => {
    const b = v < 0.3 ? 2 : v > 0.78 ? 3.4 : 3;
    block(im, x, y, w, h, PL, b, { jt: idx(DP, 0), hi: 1, e: 0.8 });
    for (let k = 0; k < 2; k++) { const sx = x + 4 + Math.floor(h3(n, k + j * 3, 31) * (w - 10)), sy = y + h - 3; if (h3(n, k + j, 32) < 0.55) for (let i = 0; i < 4; i++) lift(im, sx + i, sy + (i > 1 ? 1 : 0), -1); }   // weathered foot
    if (h3(n, j, 33) < 0.35) chip(im, x + w - 2, y + 1, PL, b, 3);
  }, 9);
  // the constellations: studs at the stars, etched lines between them; live lines glow in their cut, spent ones are dark grooves
  const CON = [
    { at: [14, 10], pts: [[0, 0], [10, -4], [19, 2], [26, 12], [15, 15], [10, -4]], big: 2, live: 1 },
    { at: [70, 30], pts: [[0, 8], [8, 0], [16, 8], [8, 17], [0, 8]], big: -1, live: 1, ring: [8, 8] },
    { at: [94, 76], pts: [[0, 0], [9, 3], [15, 10], [17, 19], [12, 27]], big: 0, live: 0 },
    { at: [24, 70], pts: [[0, 12], [12, 0], [24, 12], [12, 6]], big: 1, live: 1 },
    { at: [56, 100], pts: [[0, 0], [11, 6], [21, 2]], big: 2, live: 0 },
  ];
  for (const c of CON) { const g = idx(c.live ? GV : DP, c.live ? 2 : 1), pts = c.pts.map(([a, b]) => [c.at[0] + a, c.at[1] + b]);
    for (let i = 0; i + 1 < pts.length; i++) etch(im, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], g);
    if (c.ring) ring(im, c.at[0] + c.ring[0], c.at[1] + c.ring[1], 4, g);
    const seen = new Set(); pts.forEach(([x, y], i) => { const key = x + ',' + y; if (seen.has(key)) return; seen.add(key);
      if (i === c.big) stud(im, x - 1, y - 1, 3, c.live ? 0 : 0.6); else stud(im, x, y, 2, c.live ? 0 : 0.6);
      if (!c.live && h3(x, y, 34) < 0.6) for (let j = 0; j < 4; j++) { lift(im, x, y + 2 + j, -1); if (j < 2) lift(im, x + 1, y + 2 + j, -1); } });   // tarnish run
    if (c.ring) stud(im, c.at[0] + c.ring[0] - 1, c.at[1] + c.ring[1] - 1, 3); }
  return im;
}

// 3. interlace ward-lattice (64): one pierced screen panel in its stone frame; two diagonal straps cross in the panel's middle and a
// ring is knotted round the crossing (over one strap, under the other); the straps run on and lock with the next panels' at the
// frame. Carved straps: a median groove, a lit flank and a shaded one, a dark gap where a strap dives under another; dark behind.
function interlace() {
  const N = 64, im = mkI(N, DP, 0), F = 4, Lx = 0.6, Ly = -0.8, hw = 2.6, Rr = 11, cx = 32, cy = 32;
  // the strands: A runs down to the east (x - y = 0 and +-32 through the panel), B up to the east (x + y = 64 and 64 +- 32); R the ring
  const strands = (x, y) => { const a = x - y, b = x + y, iA = Math.round(a / 32), iB = Math.round((b - 64) / 32);
    return { dA: (a - iA * 32) / Math.SQRT2, iA, dB: (b - 64 - iB * 32) / Math.SQRT2, iB, dR: Math.hypot(x - cx, y - cy) - Rr }; };
  // over/under: at the centre A over B; A dives under the ring, B rides over it; at the corner crossings (shared with the next
  // panels) B over A, so every strand alternates over, under, over along its run
  const over = (p, q, x, y) => { const mid = Math.abs(x - cx) < 16 && Math.abs(y - cy) < 16;
    if (p === 'R' || q === 'R') { const o = q === 'A' || p === 'B'; return p === 'R' ? (q === 'A') : !(p === 'A'); }
    const aTop = mid; return p === 'A' ? aTop : !aTop; };
  for (let py = 0; py < N; py++) for (let px = 0; px < N; px++) {
    const x = px + 0.5, y = py + 0.5, s = strands(x, y), d = { A: s.dA, B: s.dB, R: s.dR };
    const on = ['A', 'B', 'R'].filter((k) => Math.abs(d[k]) <= hw);
    let top = null; for (const k of on) if (!top || over(k, top, x, y)) top = k;
    let gap = false; if (top) for (const k of ['A', 'B', 'R']) if (k !== top && Math.abs(d[k]) <= hw + 1.2 && over(k, top, x, y)) gap = true;
    if (!top) { const r = Math.hypot(x - cx, y - cy), glow = r < Rr - hw - 1 && r > 2.5;                // the voids: dark, the ring's eye lit faintly from behind
      T(im, px, py, glow ? GV : DP, glow ? (r < 5 ? 1 : 0) : 0); continue; }
    if (gap) { T(im, px, py, DP, 0); continue; }
    let nx, ny; if (top === 'A') { nx = 0.707; ny = -0.707; } else if (top === 'B') { nx = 0.707; ny = 0.707; } else { const r = Math.hypot(x - cx, y - cy); nx = (x - cx) / r; ny = (y - cy) / r; }
    const dd = d[top], lit = (nx * Lx + ny * Ly) * Math.sign(dd); let t = 3.4;
    if (Math.abs(dd) < 0.7) t = 2.3; else if (Math.abs(dd) > hw - 0.7) t = lit > 0.1 ? 4.4 : 1.8; else t = lit > 0.25 ? 4.6 : lit < -0.25 ? 2.6 : 3.6;
    T(im, px, py, ST, t);
  }
  // the frame: a flat stone band shared by four panels (8 px between openings), chamfered round the opening: the lower and west
  // inner faces catch the moon, the upper and east ones are in shade; the straps run into it and lock there under a brass pin
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const fx = Math.min(x, N - 1 - x), fy = Math.min(y, N - 1 - y); if (fx >= F && fy >= F) continue;
    let t = 3; if (fy === F - 1 && fx >= F - 1) t = y > 32 ? 4.4 : 1.6; else if (fx === F - 1 && fy >= F - 1) t = x < 32 ? 4 : 2; else if (y === 0 || y === N - 1) t = y === 0 ? 2.2 : 3; else if (x === 0 || x === N - 1) t = x === N - 1 ? 3.6 : 3;
    if (fy === 1 && fx > 1) t = 3.8;
    T(im, x, y, ST, t); }
  for (const [x, y] of [[-1, -1]]) { stud(im, x, y, 2); }
  for (const [x, y] of [[31, -1], [-1, 31]]) { glyph(im, x, y, 'ab|cd', { a: idx(ST, 2), b: idx(ST, 4), c: idx(ST, 1), d: idx(ST, 2) }); }   // the frame's joints
  return im;
}

// 4. runic drum masonry: a stair turret's round courses seen side-on (block lengths foreshortened to its sides, banded for its
// roundness, a crease where it meets the next turret) under a string course cut with runes that wrap round it
function runicDrum() {
  const im = mkI(S, DP, 0), C = 64, R = 63.5, SC = 14, hs = [10, 9, 10, 9, 10, 9, 10, 9, 10, 9, 10, 9];
  const uOf = (x) => (x + 0.5 - C) / R, thOf = (x) => Math.asin(Math.max(-1, Math.min(1, uOf(x))));
  // the courses: joints at equal steps of angle, so the blocks crowd toward the turret's sides
  let y0 = SC; hs.forEach((h, j) => { const ph = (j % 2) * 0.17 + h3(j, 1, 51) * 0.06, step = 0.34;
    for (let y = y0; y < y0 + h; y++) for (let x = 0; x < S; x++) { const u = uOf(x), th = thOf(x), k = Math.floor((th + 2 - ph) / step), v = h3(k, j, 52);
      const nb = Math.floor((thOf(x + 1) + 2 - ph) / step) !== k;                                   // the joint at this block's east end
      let t = 3 + drumT(u) + (v < 0.25 ? -0.4 : v > 0.8 ? 0.4 : 0), c;
      if (y === y0) c = idx(DP, 1); else if (nb && Math.abs(u) < 0.97) c = idx(DP, 1);
      else { if (y === y0 + 1) t += 1; if (y === y0 + h - 1) t -= 0.7; c = idx(ST, t); }
      P(im, x, y, c); }
    y0 += h; });
  // the string course: a lit weathering, a face where the runes are cut, a drip and its shadow, all banded with the drum
  for (let y = 0; y < SC; y++) for (let x = 0; x < S; x++) { const u = uOf(x), d = drumT(u); let t;
    if (y === 0) t = 2 + d; else if (y < 3) t = 5 + d * 0.8; else if (y < 11) t = 3.6 + d; else if (y === 11) t = 2.4 + d; else if (y === 12) t = 1 + d * 0.5; else t = 0.6;
    T(im, x, y, ST, t); }
  // runes round the course: each column of a rune placed at its own angle, so they narrow as the course turns away
  const order = [0, 6, 2, 9, 4, 11, 7, 1, 10];
  order.forEach((ri, m) => { const ph = -1.25 + m * 0.31, rows = RUNES[ri].split('|'), live = m % 3 !== 1;
    for (let j = 0; j < rows.length; j++) for (let i = 0; i < 5; i++) { if (rows[j][i] !== '#') continue; const th = ph + (i - 2) * 0.05; if (Math.abs(th) > 1.25) continue;
      const x = Math.round(C + R * Math.sin(th) - 0.5); P(im, x, 4 + j, live ? idx(GV, j === 0 || j === 6 ? 1.6 : 2.2) : idx(DP, 1)); if (rows[j + 1]?.[i] !== '#') lift(im, x, 5 + j, 1); } });
  // weather: rain streaks off the drip, a spalled block
  for (let k = 0; k < 5; k++) { const x = 20 + Math.floor(h3(k, 1, 53) * 90), len = 6 + Math.floor(h3(k, 2, 53) * 16); for (let j = 0; j < len; j++) { lift(im, x, SC + j, -1); if (j < len * 0.6) lift(im, x + 1, SC + j, -1); } }
  return roll(im, 64, 0);
}

// 5. spell-scorched stone: dressed ward-stone courses struck by spells; each scar fused to violet-black glass with flow ridges and a
// moon glint, a halo of soot thrown upward, radial cracks running out into the blocks, beads of fused stone spattered round
function scorched() {
  const im = mkI(S, DP, 0), hs = [16, 16, 16, 16, 16, 16, 16, 16];
  courses(S, hs, (j, n, v) => 26 + Math.floor(v * 22), (x, y, w, h, j, n, v) => { const b = v < 0.3 ? 2.4 : v > 0.8 ? 3.4 : 3; block(im, x, y, w, h, PL, b, { jt: idx(DP, 0), hi: 1, e: 0.7 });
    if (h3(n, j, 61) < 0.3) chip(im, x + w - 2, y + 1, PL, b, 3); }, 13);
  const blast = (cx, cy, r, seed) => {
    blot(im, cx, cy - Math.round(r * 0.25), Math.round(r * 1.05), Math.round(r * 1.25), seed, (x, y, e) => lift(im, x, y, e < 0.62 ? -2 : -1), 0.24);   // soot, thrown upward
    // the fused core: violet-black glass with concentric flow ridges, lit on their upper-east arcs
    blot(im, cx, cy, Math.round(r * 0.42), Math.round(r * 0.4), seed + 3, (x, y, e, dx, dy) => { const rr = Math.hypot(dx, dy), a = Math.atan2(dy, dx), ridge = Math.round(rr) % 3 === 0 && rr > 1.5;
      const up = Math.cos(a + Math.PI / 4 + Math.PI / 2) ; let c = idx(DP, e < 0.5 ? 1 : 2);
      if (ridge) c = (dx - dy) > 0 ? idx(GV, 1) : idx(DP, 0); if (e > 0.86) c = idx(GV, 0.6); P(im, x, y, c); }, 0.14);
    // the glint: a short moon arc on the glass's upper-east shoulder
    const gr = Math.max(2, Math.round(r * 0.26)); for (let k = 0; k < 4; k++) { const a = -Math.PI / 4 - 0.5 + k * 0.32, gx = Math.round(cx + Math.cos(a) * gr), gy = Math.round(cy + Math.sin(a) * gr); T(im, gx, gy, IC, k === 1 || k === 2 ? 5 : 4); }
    // radial cracks out of the glass into the stone
    const nc = 4 + Math.floor(h3(seed, 1, 62) * 3); for (let k = 0; k < nc; k++) { let a = (k / nc) * 6.283 + h3(k, seed, 63) * 0.7, x = cx + Math.cos(a) * r * 0.42, y = cy + Math.sin(a) * r * 0.42; const len = r * (0.5 + 0.6 * h3(k, seed, 64));
      for (let s = 0; s < len; s++) { a += (h3(k, s, seed) - 0.5) * 0.25; x += Math.cos(a); y += Math.sin(a); P(im, Math.round(x), Math.round(y), idx(DP, 0)); lift(im, Math.round(x), Math.round(y) + 1, 1); } }
    // fused beads spattered round the scar: 2 x 2 glassy drops with a moon point
    const nb = 5 + Math.floor(r / 5); for (let k = 0; k < nb; k++) { const a = h3(k, seed, 65) * 6.283, d = r * (0.75 + 0.5 * h3(k, seed, 66)), x = Math.round(cx + Math.cos(a) * d), y = Math.round(cy + Math.sin(a) * d * 0.9);
      glyph(im, x, y, 'ab|cd', { a: idx(DP, 1), b: idx(IC, 3), c: idx(DP, 0), d: idx(GV, 1) }); }
  };
  blast(42, 50, 24, 7); blast(100, 104, 13, 19); blast(104, 22, 7, 29);
  return roll(im, 0, 8);
}

export const ITEMS = [
  { k: 'mr_ablaq', title: 'Ablaq banding: pale limestone and violet-black basalt courses', kind: 'wall', paint: ablaq },
  { k: 'mr_nailward', title: 'Nail-ward ashlar: brass ward-nails in etched constellations', kind: 'wall', paint: nailward },
  { k: 'mr_interlace', title: 'Interlace ward-lattice: a pierced knotwork screen in stone frames', kind: 'wall', paint: interlace },
  { k: 'mr_runic_drum', title: 'Runic drum masonry: a turret\'s round courses under a rune-cut string course', kind: 'wall', paint: runicDrum },
  { k: 'mr_scorched', title: 'Spell-scorched stone: blast scars fused to glass', kind: 'wall', paint: scorched },
];

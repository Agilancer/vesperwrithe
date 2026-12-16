// Mages' Rise surfaces, part A: the first five walls (ablaq, nail-ward ashlar, interlace screen, runic drum, spell-scorched stone).
// ROSTER (25: walls 11, floors 8, ceilings 6, no stairs; 128 x 128 unless marked; seamless both ways; each its own construction)
//  walls (A, B, C)
//   mr_ablaq            Ablaq banding                 alternating courses of pale blue-grey limestone and violet-black basalt, long
//                                                     blocks, joggled joints in the dark courses, lime bloom washed down onto the dark
//   mr_nailward         Nail-ward ashlar              large pillow-rusticated ward-stone blocks, brass ward-nails driven in constellations,
//                                                     joined by etched lines (some still glowing violet, some spent), tarnish under nails
//   mr_interlace        Interlace ward-lattice        a pierced stone screen between mullions: diagonal straps weaving over and under,
//                                                     a ring knotted round every other crossing, dark behind, a ward-glow far back
//   mr_runic_drum       Runic drum masonry (256)      two stair turrets' round courses (blocks narrowing toward their sides, banded for
//                                                     roundness, block by block) under one projecting string course with runes cut round it
//   mr_scorched         Spell-scorched stone          upright orthostat slabs between thin bond courses, struck by spells: shallow fused
//                                                     craters with a dull violet crescent, soot thrown upward in tongues, cracks
//   mr_crystal_outcrop  Crystal outcrop               the Rise's bedrock in wavy beds with slanted joints, violet and blue crystal clusters
//                                                     breaking out of it, broken rock collars round them
//   mr_ward_plaster     Stencilled ward-plaster (256) blue-washed plaster: a sparse diaper of stencilled ward-knots, a glyph border,
//                                                     a dado of ochre-framed panels, a skirting, damp rising, a settlement crack
//   mr_chain_sealed     Chain-sealed wall (256)       stack-bonded ward-stone slabs with bronze cramps and ward roundels, the Duke's
//                                                     heavy ochre chains swagged across from iron staples, padlocked, a loose end hanging
//   mr_bell_wall        Ward-bell wall (256)          thin dry-laid slate-stone beds, two iron rails on knees hung with small bronze
//                                                     ward-bells of several sizes, one hook empty, one bell cracked
//   mr_voussoir         Glyph-key blind arcade (256)  random-range walling with a run of blind arches on imposts, radial voussoirs, the
//                                                     keystone of each cut with its own glyph, infill of small courses, a cornice over
//   mr_slate_skin       Slate-hung tower skin (64)    lozenge-cut slates hung on point in offset rows, each a diamond with its shadow
//                                                     on the slate below, copper tingles, one slipped to the batten
//  floors (C, D)  (row 0 is the lit walking crust; the game shows the top 32 rows; the last row is a lit arris)
//   mr_tumbling         Tumbling-block marquetry (64) a lit coping over a band of small three-stone rhombs (pale, violet, black)
//                                                     between brass fillets, dark plinth slabs under
//   mr_ward_circle      Ward-circle inlay (128)       a brass ring let flush into the walking crust, its dowels pinned down into the flags
//                                                     in the floor's face every 128, plain flags between
//   mr_glyph_threshold  Glyph-cut threshold slabs     long worn threshold slabs, one seal cut in each (a rune in a lozenge), courses under
//   mr_plinth_flags     Stepped plinth flags (64)     the Rise's plinth: every course a step, its weathered set-off lit, shadow under
//   mr_crystal_bedrock  Quarried bedrock              the rock hewn in lifts, each dressed with curved pick strokes, three geodes cut
//                                                     through (banded rind, crystal teeth), a crystal vein crossing the lifts
//   mr_loggia_paving    Loggia pavement (64)          polished onyx-banded slabs (wavy laminae) on a lime bed over a dark course, rubble fill
//   mr_ward_channel     Iron-grated ward culvert      a kerb course, and under it once a bay the culvert's arch, its mouth closed by an
//                                                     iron grate, ward water lying level in it with one cool sheen row and a faint glow
//   mr_crystal_gravel   Crystal-and-slate gravel (64) flat slate flakes lapping each other in dark grit, a few crystal shards lying flat
//  ceilings (D, E)  (the soffit is the last rows; the game shows the bottom 32 rows)
//   mr_ceil_coffers     Coffered ceiling (64)         dim beads on a beam grid, coffers sunk in two frames, a carved ward ring and rune each
//   mr_ceil_ribs        Loggia rib vault (64)         the vault in section: slightly pointed cells, voussoir ribs on impost and corbel,
//                                                     a boss with a lit ward cross at each apex, thin-tile spandrels
//   mr_ceil_cone        Tower ring-beam (64)          the oak curb round a tower's top, rafter heels seated in it with iron dogs,
//                                                     boarding in rings behind, the stone cornice under it at the soffit
//   mr_ceil_orb_vault   Lantern vault with an orb     a shallow plastered dome rising to an oculus, one ward-orb hung from a bar across it
//   mr_ceil_star        Pierced-star soffit (64)      a stone slab pierced in star-and-cross, dark behind, one cross plugged, soot over two
//   mr_ceil_beam_ends   Interlace beam ends (64)      oak joists' ends under the boarding, each with a sunk panel carved in a two-strand plait
import { roll, P, G, T, h3, glyph, rect, lift, mkI, idx, wrap, blot, ring, field, RUNES, RUNES_S, cut, wardCut, deadCut, etch, stud, courses, block, chip, drumT,
  PL, ST, DP, IR, AU, BZ, GV, GB, IC, MO, CL, MB } from './_surfaces_kit.mjs';

const S = 128;

// 1. ablaq: tall courses of pale grey limestone (12-16 px) and thin bands of violet-black basalt (6-8 px) in turn, long blocks
// (32-64) in both; the basalt blocks joggled into each other; arrises chipped; lime washed out of a few open joints of the pale
// course down the dark one under it. The pale stone is a dim grey here, under the floors' lit tops.
const ABLAQ_RUNS = [[40, 48, 40], [56, 32, 40], [64, 64], [36, 52, 40], [44, 44, 40], [48, 32, 48], [60, 36, 32], [34, 58, 36]];
// a bite out of an arris, s px: the missing stone shows the joint's dark, the broken face along its edge catches the light (top
// arris, up = 1) or falls into shade (foot, up = 0); (x, y) is the corner of the block face it bites into
function bite(im, x, y, R, b, s, up) {
  for (let j = 0; j < s; j++) for (let i = 0; i < s - j; i++) { const yy = up ? y + j : y - j, xx = x - i;
    T(im, xx, yy, i === s - j - 1 ? R : DP, i === s - j - 1 ? (up ? b + 1.3 : b - 1) : 1); }
}
function ablaq() {
  const im = mkI(S, DP, 1), hs = [14, 7, 13, 8, 15, 7, 14, 7, 13, 8, 15, 7], joggles = [];
  let y = 0; hs.forEach((h, j) => { const run = ABLAQ_RUNS[Math.floor(h3(j, 3, 11) * ABLAQ_RUNS.length)]; let x = Math.floor(h3(j, 4, 11) * S);
    run.forEach((w, n) => { const v = h3(n, j, 12);
      if (j % 2 === 0) { const b = v > 0.86 ? 2.6 : v < 0.4 ? 2 : 2.3;                                   // limestone: dim pale grey, a soft lit arris
        block(im, x, y, w, h, MB, b, { jt: idx(DP, 1), hi: 0.9, e: 0.8 });
        if (h3(n, j, 13) < 0.5) bite(im, x + w - 1, y + 1, MB, b, 3, 1);                                   // the top-east arris knocked
        if (h3(n, j, 15) < 0.35) bite(im, x + 6 + Math.floor(h3(n, j, 16) * (w - 14)), y + h - 1, MB, b, 2, 0);   // a nick in the foot
      } else { const b = v < 0.3 ? 0.8 : 1.2;                                                              // basalt: dark, a hard moon arris
        block(im, x, y, w, h, PL, b, { jt: idx(DP, 0), hi: 1.4, e: 0.8 });
        if (h3(n, j, 14) < 0.6) joggles.push([x, y, h]); else bite(im, x + w - 1, y + 1, PL, b + 0.4, 2, 1); }
      x += w; });
    y += h; });
  // a joggled joint: the dark course's joint steps 3 px east halfway down, so the blocks lock
  for (const [x, y, h] of joggles) { const m = y + (h >> 1); for (let yy = m + 1; yy < y + h; yy++) { const face = G(im, x - 2, yy), ar = G(im, x - 1, yy); P(im, x, yy, face); P(im, x + 1, yy, face); P(im, x + 2, yy, ar); P(im, x + 3, yy, idx(DP, 0)); }
    for (let i = 0; i <= 3; i++) P(im, x + i, m, idx(DP, 0)); }
  // lime bloom: where a pale course's joint has opened, lime has fanned down the basalt under it (three places, not every block)
  y = 0; const runs = [[3, 0.21], [7, 0.66], [11, 0.43]]; hs.forEach((h, j) => { for (const [jj, u] of runs) if (jj === j) { const sx = Math.floor(u * S);
      for (let k = 0; k < h - 1; k++) { const wd = k < 2 ? 4 : k < 4 ? 3 : 2; for (let i = 0; i < wd; i++) T(im, sx - 1 + i, y + 1 + k, MB, (k < 2 ? 2 : 1.6) + (i === wd - 1 ? 0.4 : 0)); } }
    y += h; });
  return im;
}

// 2. nail-ward ashlar: big ward-stone blocks with pillowed (cushion-rusticated) faces, deep joints; brass ward-nails driven in
// constellations across them and joined by etched lines; the live ward-lines still glow in their cut, the spent ones are dark
function nailward() {
  const im = mkI(S, DP, 0), hs = [22, 21, 21, 22, 21, 21];
  courses(S, hs, (j, n, v) => 34 + Math.floor(v * 28), (x, y, w, h, j, n, v) => {
    const b = v < 0.3 ? 2 : v > 0.8 ? 2.8 : 2.4;
    for (let jj = 0; jj < h; jj++) for (let i = 0; i < w; i++) { if (i === 0 || jj === 0) { P(im, x + i, y + jj, idx(DP, 0)); continue; }
      const eT = jj - 1, eB = h - 1 - jj, eL = i - 1, eR = w - 1 - i, m = Math.min(eT, eB, eL, eR); let t = b;
      if (m < 3) { const side = m === eT ? 'T' : m === eR ? 'R' : m === eB ? 'B' : 'L', o = m === 0;   // the cushion's margins: the moon is high in the EAST
        t += side === 'T' ? (o ? 1.6 : 0.8) : side === 'R' ? (o ? 1.6 : 1) : side === 'B' ? (o ? -1.4 : -0.8) : (o ? -1.2 : -0.8); }
      else { const up = Math.min(eT, eR), dn = Math.min(eB, eL); if (up < 8 && up <= dn) t += 0.4; else if (dn < 8 && dn < up) t -= 0.4; }   // its swell: lit high and east, shaded low and west
      P(im, x + i, y + jj, idx(PL, t)); }
  }, 9);
  const CON = [
    { at: [14, 10], pts: [[0, 0], [10, -4], [19, 2], [26, 12], [15, 15], [10, -4]], big: 2, live: 1 },
    { at: [70, 30], pts: [[0, 8], [8, 0], [16, 8], [8, 17], [0, 8]], big: -1, live: 1, ring: [8, 8] },
    { at: [94, 76], pts: [[0, 0], [9, 3], [15, 10], [17, 19], [12, 27]], big: 0, live: 0 },
    { at: [22, 70], pts: [[0, 12], [12, 0], [24, 12], [12, 6]], big: 1, live: 1 },
    { at: [52, 102], pts: [[0, 0], [11, 6], [21, 2]], big: 2, live: 0 },
  ];
  for (const c of CON) { const g = idx(c.live ? GV : DP, c.live ? 2 : 1), pts = c.pts.map(([a, b]) => [c.at[0] + a, c.at[1] + b]);
    for (let i = 0; i + 1 < pts.length; i++) etch(im, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], g);
    if (c.ring) ring(im, c.at[0] + c.ring[0], c.at[1] + c.ring[1], 4, g);
    const seen = new Set(); pts.forEach(([x, y], i) => { const key = x + ',' + y; if (seen.has(key)) return; seen.add(key);
      if (i === c.big) stud(im, x - 1, y - 1, 3, c.live ? 0 : 0.6); else stud(im, x, y, 2, c.live ? 0 : 0.6);
      if (!c.live) for (let j = 0; j < 5; j++) { lift(im, x, y + 2 + j, -1); if (j < 3) lift(im, x + 1, y + 2 + j, -1); } });   // a dead nail weeps its tarnish
    if (c.ring) stud(im, c.at[0] + c.ring[0] - 1, c.at[1] + c.ring[1] - 1, 3); }
  return im;
}

// 3. interlace ward-lattice: a pierced stone screen. Straps A (running down to the east) and B (up to the east) cross every 32 px; a
// ring is knotted round every other crossing. A rides over B, the ring over A and B over the ring, so each strand goes over, under,
// over along its run. Carved straps: a median groove, a lit and a shaded flank, a dark gap where one dives under another. Dark
// behind, a ward-glow far back in the rings' eyes. A plain mullion every 128 carries the screen.
function interlace() {
  const im = mkI(S, DP, 0), hw = 2.6, Rr = 10, Lx = 0.6, Ly = -0.8, MW = 8, beats = { AB: 1, RA: 1, BR: 1 };
  const over = (p, q) => !!beats[p + q];
  for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
    const x = px + 0.5 - 4, y = py + 0.5, a = x - y, b = x + y, kA = Math.round(a / 32), kB = Math.round(b / 32);
    const dA = (a - kA * 32) / Math.SQRT2, dB = (b - kB * 32) / Math.SQRT2, rx = Math.round(x / 32) * 32, ry = Math.round(y / 32) * 32, rr = Math.hypot(x - rx, y - ry), dR = rr - Rr;
    const d = { A: dA, B: dB, R: dR }, on = ['A', 'B', 'R'].filter((k) => Math.abs(d[k]) <= hw);
    let top = null; for (const k of on) if (!top || over(k, top)) top = k;
    let gap = false; if (top) for (const k of ['A', 'B', 'R']) if (k !== top && Math.abs(d[k]) <= hw + 1.1 && over(k, top)) gap = true;
    if (!top) { const eye = rr < Rr - hw - 0.5; T(im, px, py, eye ? GV : DP, eye ? (rr < 3.5 ? 1 : 0) : 0); continue; }
    if (gap) { T(im, px, py, DP, 0); continue; }
    let nx, ny; if (top === 'A') { nx = 0.707; ny = -0.707; } else if (top === 'B') { nx = 0.707; ny = 0.707; } else { nx = (x - rx) / rr; ny = (y - ry) / rr; }
    const dd = d[top], lit = (nx * Lx + ny * Ly) * Math.sign(dd); let t;
    if (Math.abs(dd) < 0.6) t = 2.4; else if (lit > 0.3) t = Math.abs(dd) > hw - 0.8 ? 4.6 : 4; else if (lit < -0.3) t = Math.abs(dd) > hw - 0.8 ? 1.6 : 2.6; else t = 3.4;
    T(im, px, py, ST, t);
  }
  // the mullion: a plain dressed stone post the screen is let into, its east arris lit, a shadow on the screen's dark west of it
  for (let y = 0; y < S; y++) for (let i = 0; i < MW; i++) { const x = S - MW + i; let t = i === 0 ? 1.4 : i === 1 ? 2.6 : i === MW - 1 ? 4.2 : i === MW - 2 ? 3.8 : 3.2; if (y % 32 === 0) t = 1.2; else if (y % 32 === 1) t += 0.8; T(im, x, y, MB, t); }
  for (let y = 0; y < S; y++) { const c = G(im, S - MW - 1, y); if (c === idx(DP, 0)) continue; lift(im, S - MW - 1, y, -1); }
  return roll(im, 64, 0);
}

// 4. runic drum masonry (256): one stair turret's round courses seen side-on, a drum the width of the tile (one per 256), a deep
// crease where it meets the next. Courses 10-12 px; the blocks are cut at an even angle round the drum, so they narrow toward
// both edges; each is one flat tone by where it sits: brightest a little right of centre, darkest at the west edge. Over them
// one string course: a lit weathering, a face with runes cut round it (narrowing as the course turns away), a drip and its shadow.
const drumB = (u) => (u < -0.86 ? -1.6 : u < -0.6 ? -1.1 : u < -0.25 ? -0.6 : u < 0.15 ? 0 : u < 0.4 ? 0.6 : u < 0.72 ? 1.1 : u < 0.9 ? 0.5 : -0.3);
function runicDrum() {
  const N = 256, im = mkI(N, DP, 0), SC = 20, hs = [12, 11, 10, 12, 11, 12, 10, 11, 12, 11, 10, 12, 11, 12, 10, 11, 12, 11, 12, 11, 12];
  const C = 128, Rd = 127.5, step = 0.2, at = (x) => { const u = (x + 0.5 - C) / Rd; return { u, th: Math.asin(Math.max(-1, Math.min(1, u))) }; };
  let y0 = SC; hs.forEach((h, j) => { const ph = (j % 2) * 0.1 + h3(j, 1, 51) * 0.04;                   // each course's joints half a block on
    for (let x = 0; x < N; x++) { const { u, th } = at(x), k = Math.floor((th + 2 - ph) / step), nx = at(x + 1), joint = x < N - 1 && Math.floor((nx.th + 2 - ph) / step) !== k && Math.abs(u) < 0.97;
      const thc = (k + 0.5) * step - 2 + ph, uc = Math.sin(Math.max(-1.5, Math.min(1.5, thc))), v = h3(k, j, 52);
      let t = Math.max(0.9, 2.4 + drumB(uc) + (v < 0.12 ? -0.4 : v > 0.9 ? 0.4 : 0)); if (Math.abs(u) > 0.975) t = 0.6;
      for (let y = y0; y < y0 + h; y++) { let c; if (y === y0 || joint) c = idx(DP, 1); else { let tt = t; if (y === y0 + 1) tt += uc > -0.5 ? 0.9 : 0.4; if (y === y0 + h - 1) tt -= 0.6; c = idx(PL, tt); } P(im, x, y, c); } }
    y0 += h; });
  for (let y = 0; y < SC; y++) for (let x = 0; x < N; x++) { const { u } = at(x), dd = Math.abs(u) > 0.975 ? -1.2 : drumB(u); let t;
    if (y === 0) t = 1.6 + dd * 0.5; else if (y < 3) t = 4.4 + dd * 0.8; else if (y === 3) t = 2.6 + dd; else if (y < 16) t = 3.2 + dd; else if (y === 16) t = 2.2 + dd * 0.6; else if (y === 17) t = 1.2 + dd * 0.4; else if (y === 18) t = 0.6; else t = 0.3;
    T(im, x, y, PL, t); }
  // runes round the course, every column at its own angle
  for (let m = 0; m < 9; m++) { const ph = -1.2 + m * 0.3, ri = (m * 5 + 1) % RUNES.length, rows = RUNES[ri].split('|'), live = m % 3 !== 1;
    for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) { if (rows[j][i] !== '#') continue; const th = ph + ((i - 2) / Rd) * 1.08; if (Math.abs(th) > 1.3) continue;
      const x = Math.round(C + Rd * Math.sin(th) - 0.5); P(im, x, 6 + j, live ? idx(GV, j === 0 || j === 6 ? 1.6 : 2.2) : idx(DP, 1)); if (rows[j + 1]?.[i] !== '#') lift(im, x, 7 + j, 1); } }
  // water off the drip has streaked the courses under it, where the drip is broken
  for (const [x, len] of [[52, 26], [104, 14], [170, 34], [214, 18]]) for (let j = 0; j < len; j++) { lift(im, x, SC + j, -1); if (j < len * 0.7) lift(im, x + 1, SC + j, -1); }
  for (const x of [52, 170]) { T(im, x, 16, PL, 0.6); T(im, x + 1, 16, PL, 0.6); T(im, x, 17, PL, 2.4); }
  return im;
}

// 5. spell-scorched stone (256): upright orthostat slabs set on end between thin bond courses, struck once by a spell. The scar: soot thrown upward from the strike, a fused core of violet-black glass with one flow ridge and a moon glint on its
// shoulder, a few cracks running off into the slabs, beads of fused stone spattered round
function scorched() {
  const N = 256, im = mkI(N, DP, 0), tiers = [[42, 0], [6, 1], [36, 0], [6, 1], [32, 0], [6, 1], [40, 0], [6, 1], [38, 0], [6, 1], [32, 0], [6, 1]];
  let y = 0; tiers.forEach(([h, bond], j) => { let x = Math.floor(h3(j, 1, 61) * N), done = 0, n = 0;
    while (done < N) { let w = bond ? 38 + Math.floor(h3(n, j, 62) * 30) : 18 + Math.floor(h3(n, j, 62) * 12); if (done + w > N - 10) w = N - done; const v = h3(n, j, 63);
      if (bond) block(im, x, y, w, h, PL, v < 0.5 ? 1.4 : 1.8, { jt: idx(DP, 0), hi: 1.4, e: 0.6 });
      else { const b = v < 0.25 ? 2.2 : v > 0.8 ? 3 : 2.6; block(im, x, y, w, h, PL, b, { jt: idx(DP, 0), hi: 1, e: 0.8 });
        for (let jj = 3; jj < h - 2; jj++) if (jj % 9 === 4) { T(im, x + 2, y + jj, PL, b - 0.6); T(im, x + 2, y + jj + 1, PL, b - 0.6); } }   // the slab's bed line, a tool step down its west margin
      x += w; done += w; n++; }
    y += h; });
  // a strike: the spell scooped a shallow crater out of the slab and fused it. Concave, so its upper-east inner wall is in shade and
  // its lower-west inner wall takes the moon (glints of glass there), a raised lip lit on its upper-east shoulder; one ridge of
  // the shock ring stands inside it. Soot licks up from it in tongues (the heat rose), a little falls below it.
  const blast = (cx, cy, rc, seed, o = {}) => {
    const up = rc * (o.plume ?? 4), tongue = (x) => { const dx = (x - cx) / (rc * 2.4); if (Math.abs(dx) >= 1) return 0; const f = 1 - dx * dx, k = Math.floor((x - cx) / 3 + 40); return up * f * (0.45 + 0.55 * h3(k, seed, 70)); };
    for (let x = Math.round(cx - rc * 2.4); x <= Math.round(cx + rc * 2.4); x++) { const hgt = tongue(x), lo = rc * 1.3 * (1 - ((x - cx) / (rc * 2.4)) ** 2);
      for (let y = Math.round(cy - hgt); y <= Math.round(cy + lo); y++) { const v = y < cy ? (cy - y) / Math.max(1, hgt) : (y - cy) / Math.max(1, lo); lift(im, x, y, v < 0.55 ? -2 : -1); } }
    for (let y = -rc - 2; y <= rc + 2; y++) for (let x = -rc - 2; x <= rc + 2; x++) { const d = Math.hypot(x + 0.5, (y + 0.5) * 1.15), an = Math.atan2(y + 0.5, x + 0.5), u = d / (rc * (1 + 0.14 * Math.sin(an * 3 + seed) + 0.09 * Math.sin(an * 5 + seed * 2))); if (u > 1.18) continue;
      const nx = -(x + 0.5) / Math.max(1, d), ny = -(y + 0.5) / Math.max(1, d), lit = nx * 0.6 + ny * -0.8; let c;
      if (u > 1) continue; if (u > 0.9) c = (x - y) > 3 ? idx(PL, 3.4) : (x - y) > -3 ? idx(PL, 1.4) : idx(DP, 0);        // the lip: its upper-east shoulder lit, the rest a dark edge
      else c = lit > 0.55 && u > 0.45 ? idx(GV, 1) : lit > 0.1 ? idx(DP, 2) : lit > -0.45 ? idx(DP, 1) : idx(DP, 0);
      P(im, cx + x, cy + y, c); }
    glyph(im, cx - Math.round(rc * 0.55), cy + Math.round(rc * 0.45), 'ab|.c', { a: idx(IC, 3), b: idx(IC, 5), c: idx(IC, 4) });   // the moon in the glass
    if (rc > 8) glyph(im, cx - Math.round(rc * 0.2), cy + Math.round(rc * 0.72), 'ab', { a: idx(IC, 4), b: idx(IC, 3) });
    if (o.ring) for (let y = -o.ring - 4; y <= o.ring + 4; y++) for (let x = -o.ring - 4; x <= o.ring + 4; x++) {   // the shock ring: a fused glassy weal
      const d = Math.hypot(x + 0.5, (y + 0.5) * 1.15) - o.ring, an = Math.atan2(y + 0.5, x + 0.5); if (d < -2 || d >= 2) continue;
      if (Math.sin(an * 2 + seed) > 0.88) continue;                                                // broken in two places
      const face = Math.cos(an + 0.93), X = cx + x, Y = cy + y;                                    // face: +1 on its upper-east arc
      if (Math.abs(d) < 0.75) P(im, X, Y, face > 0.55 && Math.sin(an * 7 + seed) > 0.2 ? idx(GV, 1) : idx(DP, face > 0 ? 1 : 0));
      else if (d < 0) lift(im, X, Y, face > 0 ? 1 : -1); else lift(im, X, Y, -1); }
    for (let k = 0; k < (o.cracks || 0); k++) { let a = [5.6, 0.3, 3.3][k] + h3(k, seed, 63) * 0.3, x = cx + Math.cos(a) * rc * 1.1, y = cy + Math.sin(a) * rc; const len = rc * (1.4 + 1.2 * h3(k, seed, 64));
      for (let s = 0; s < len; s++) { a += (h3(k, s, seed) - 0.5) * 0.3; x += Math.cos(a); y += Math.sin(a); P(im, Math.round(x), Math.round(y), idx(DP, 0)); lift(im, Math.round(x), Math.round(y) + 1, 1); } }
  };
  blast(150, 130, 15, 7, { cracks: 3, ring: 27, plume: 3 });
  return roll(im, 0, 20);                                                                            // the seam inside a slab tier
}

export const ITEMS = [
  { k: 'mr_ablaq', title: 'Ablaq banding: pale limestone and violet-black basalt courses', kind: 'wall', paint: ablaq },
  { k: 'mr_nailward', title: 'Nail-ward ashlar: brass ward-nails in etched constellations', kind: 'wall', paint: nailward },
  { k: 'mr_interlace', title: 'Interlace ward-lattice: a pierced knotwork screen in stone frames', kind: 'wall', paint: interlace },
  { k: 'mr_runic_drum', title: 'Runic drum masonry: a turret\'s round courses under a rune-cut string course', kind: 'wall', paint: runicDrum },
  { k: 'mr_scorched', title: 'Spell-scorched stone: blast scars fused to glass', kind: 'wall', paint: scorched },
];

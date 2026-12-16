// Tanners' Steps surfaces (SURF builder). ROSTER (22: walls 10, floors 7, ceilings 5, no stairs). Sizes are torus squares.
//  A walls of stone and render
//   tn_terrace_rubble   128 wall  terrace retaining rubble in rough courses, weep-holes each bleeding its own dye run (madder, woad, weld)
//   tn_dye_render       128 wall  lime render over rubble: a dull splash band at vat height, drip curtains from the terrace above, bare patches
//   tn_liquor_pit       128 wall  a tan pit's side of tall upright slabs, iron cramps, LEVEL tide rings of tan liquor with bark scum
//   tn_stepped_buttress 128 wall  retaining wall whose buttresses step down with the stair, flat side-on, weathered caps, dye under each cap
//   tn_waste_pipes      128 wall  thin-bedded stone threaded by salt-glazed stoneware pipes and a lead gutter, stained where joints leak
//  B walls of timber, hide and wool
//   tn_loft_louvres     128 wall  drying-loft louvres: angled boards between oak posts, dark gaps with hides glimpsed behind
//   tn_pegged_hides     128 wall  stretched hides pegged flat on boards, every one its own shape, the edge scalloped between pegs
//   tn_skein_racks      128 wall  skeins (twisted hanks) on poles in dull madder, woad, weld and undyed, on iron brackets
//   tn_tanbark_stack    128 wall  oak bark slabs stacked to dry: curled crescents, rough grey outer bark, tan inner face
//   tn_watch_planking   128 wall  Watch-house planking tarred black, oxblood-painted posts and rails, iron studs at every crossing
//  C floors (the ground in section: row 0 is the walked top, lit; depth 2 shows rows 0..31)
//   tn_step_flags       128 floor thick tread flags of the Steps, worn nosings dished at the joints, old treads buried in courses under
//   tn_tanbark_mulch     64 floor spent tanbark: a loose lit crust of chips over pressed bark beds
//   tn_pit_flags        128 floor pit-side flags crusted white with lime, a drain notch cut in the top, lime weeping down the bed
//   tn_trodden_clay      64 floor trodden clay: a hard crust with boot dips, bark flecks and clotted hair in the beds under
//   tn_duckboards       128 floor duckboards on cross battens over a mud gutter with a level skin of liquor
//   tn_dye_setts        128 floor setts of the dye yard, their joints stained dull, the stain soaking down into the sand bed
//   tn_salt_flags       128 floor the hide-floor: flags under a skin of wet salt, brine-dark where it pools
//  D ceilings (the soffit seen side-on; the engine shows the BOTTOM rows, the mock the top: every one repeats on 32 rows)
//   tn_ceil_loft_hides  128 ceil  drying-loft rafters with hides folded over the poles
//   tn_ceil_skein_poles 128 ceil  roof boards and purlins, skein poles on hangers with short hanks looped over them
//   tn_ceil_louvre_roof 128 ceil  the louvred ridge from below: slanting slats with night sky between, on rafters
//   tn_ceil_steam_vault 128 ceil  a dye cellar's stone vault, damp-dark, streaked pale where the boiler steam condenses
//   tn_ceil_watch_beams 128 ceil  Watch-house joists (ends seen in a row) under boards, chamfers painted oxblood, lantern hooks
import { weep, bloom, oldStain, settle, P, G, idx, hash, lift, soak, mkI, rect, line, fit, field, rubbleMap, paintCells, cellMap, cid, cset, pit, dyeRun, blot, box, stud, LS, ST, WD, EA, BK, IR, LM, BN, FC, GM, DT, RB, CP, GL, MADDER, WOAD, WELD, LIQUOR, MADDER_P, MADDER_O, WOAD_O, WELD_O, LIQUOR_O, CU, VG } from './_surfaces_kit.mjs';

export const ITEMS = [
  // 1. the signature wall: rubble of mixed warm sandstone and cold grit in rough courses; three weep-holes, each with its dye
  { k: 'tn_terrace_rubble', title: 'Terrace retaining rubble with dye bleeding from the weep-holes', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 1);
    const hs = [13, 11, 15, 12, 10, 14, 12, 16, 11, 14];
    const { M, stones } = rubbleMap(S, { hs, seed: 7, w: (n, q, r) => 10 + Math.floor(q * 22) + (r % 3 === 0 ? 4 : 0), pin: 0.3, drop: 0.45, round2: 0.4 });
    const look = (k) => { const q = hash(k, 1, 77), cool = hash(k, 2, 77) < 0.14; return { R: cool ? ST : LS, t: (cool ? [1.9, 2.3, 2.7] : [2.2, 2.7, 3.2])[q < 0.34 ? 0 : q < 0.7 ? 1 : 2] }; };
    paintCells(im, M, look, { J: [EA, 1], hi: 1.1, hi2: 0.5, lo: 1.1, lo2: 0.5, e: 0.6 });
    for (const s of stones) { const n = s.w > 12 ? Math.floor(hash(s.k, 4, 77) * 2.4) : 0; for (let c = 0; c < n; c++) if (s.h > 7) pit(im, s.x + 2 + Math.floor(hash(s.k, c, 78) * (s.w - 6)), s.y + 3 + Math.floor(hash(s.k, c, 79) * (s.h - 6)), -0.8, c + s.k); }
    // the holes: each at the foot of a course, cut through the rubble; an old broad stain under each, and the fresh run over it
    for (const [x, y, D, DO, len, w] of [[16, 22, MADDER, MADDER_O, 70, 8], [74, 58, WOAD, WOAD_O, 58, 7], [106, 98, WELD, WELD_O, 46, 6]]) {
      oldStain(im, M, x, y + 5, len + 14, w + 12, DO);
      const sy = weep(im, x, y);
      for (let j = 0; j < 2; j++) for (let i = -3 + j; i <= 3 - j; i++) soak(im, x + i, sy + j, D, -1);           // the lip it spills over
      dyeRun(im, x, sy + 2, len, w, D, { M, seed: x });
      bloom(im, x - 7, sy + 1, 4, x); bloom(im, x + 4, sy, 4, x + 1);                                            // lime crust either side of the spill
    }
    return settle(im);
  } },
  // 2. lime render over the rubble, mauve-grey in the moon: float laps, hairline cracks, a damp foot; one big place where it has
  //    fallen and the rubble shows (its broken edge lit below and west); the splash band where the vats stand: an old dull tide of
  //    dye soaked into the render with spatter clusters over it, densest at its foot; drip curtains let down from the terrace above
  { k: 'tn_dye_render', title: 'Dye-splashed lime render: splash band at vat height, drip curtains, bare rubble', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LM, 1), F = field(31, S, 5, 2), F2 = field(37, S, 7, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = F(x, y) + F2(x, y) * 0.35; P(im, x, y, idx(LM, v > 0.42 ? 1.6 : v < -0.45 ? 0.4 : 1)); }
    // float laps: a lit edge where one stroke of the float overlaps the last, a shadow row under it
    for (let k = 0; k < 18; k++) { const x = Math.floor(hash(k, 1, 33) * S), y = Math.floor(hash(k, 2, 33) * 84), w = 6 + Math.floor(hash(k, 3, 33) * 12); for (let i = 0; i < w; i++) { lift(im, x + i, y, 1); if (i > 0 && i < w - 1) lift(im, x + i, y + 1, -1); } }
    // hairline cracks wandering down from the fallen patch and from a float lap
    for (const [x0, y0, n] of [[66, 38, 20], [108, 4, 16], [10, 60, 12]]) { let x = x0, y = y0; for (let k = 0; k < n; k++) { P(im, x, y, idx(LM, 0)); y++; if (hash(k, x0, 3) < 0.4) { x += hash(k, x0, 4) < 0.6 ? 1 : -1; P(im, x, y - 1, idx(LM, 0)); } } }
    // the fallen patch: rubble behind, the render's broken edge 2 px thick lit on its lower and west lips, a shadow under its head
    const { M } = rubbleMap(S, { hs: [12, 10, 14, 11, 13, 12, 10, 14, 12, 10, 10], seed: 41, w: (n, q) => 10 + Math.floor(q * 16), drop: 0.4 });
    const holes = [[34, 30, 46, 30, 3], [104, 70, 16, 12, 9]];
    const inHole = (x, y) => holes.some(([cx, cy, rx, ry, sd]) => { let dx = x - cx; dx = ((dx + 64) % 128 + 128) % 128 - 64; let dy = y - cy; dy = ((dy + 64) % 128 + 128) % 128 - 64; dx = dx / rx * 2; dy = dy / ry * 2; const a = Math.atan2(dy, dx); return Math.hypot(dx, dy) * (1 + 0.14 * Math.sin(a * 3 + sd) + 0.08 * Math.sin(a * 7 + sd)) < 1; });
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (inHole(x, y)) { const k = cid(M, x, y);
      if (k < 0) { P(im, x, y, idx(EA, 1)); continue; }
      const up = cid(M, x, y - 1) !== k, dn = cid(M, x, y + 1) !== k, rt = cid(M, x + 1, y) !== k; P(im, x, y, idx(LS, 2.1 + (hash(k, 1, 41) < 0.4 ? -0.4 : 0.2) + (up ? 1 : dn ? -1 : 0) + (rt && !up ? 0.6 : 0))); }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (inHole(x, y)) { if (!inHole(x, y - 1) || !inHole(x, y - 2) || !inHole(x, y - 3)) lift(im, x, y, -1.4); else if (!inHole(x + 1, y) || !inHole(x + 2, y)) lift(im, x, y, -0.8); continue; }
      if (inHole(x, y - 1)) { P(im, x, y, idx(LM, 2.4)); P(im, x, y + 1, idx(LM, 1.6)); } else if (inHole(x + 1, y)) { P(im, x, y, idx(LM, 2)); } else if (inHole(x, y + 1)) P(im, x, y, idx(LM, 0)); }
    // the splash band (rows 90..120): the dye has soaked a ragged-topped tide into the render, darker toward its foot ...
    for (let x = 0; x < S; x++) { const top = 92 + Math.round(F(x * 2, 7) * 5) + (hash(x >> 2, 3, 36) < 0.35 ? 2 : 0), mid = 108 + (hash(x >> 3, 4, 36) < 0.5 ? 1 : 0);
      for (let y = top; y < 121; y++) soak(im, x, y, y < mid ? MADDER_O : WELD_O, y < mid ? 0 : -1); soak(im, x, 121, MADDER_O, -1); }
    // ... and fresh spatter over it: 3..6 px clusters, madder and woad, thrown up from the vat rims
    const spl = (x, y, D, sz, b) => { const sh = [[[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[0, 0], [1, 0], [2, 0], [1, 1], [0, 1]], [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [3, 1]]][sz]; for (const [i, j] of sh) soak(im, x + i, y + j, D, b); };
    for (let k = 0; k < 44; k++) { const q = hash(k, 7, 35), y = 116 - Math.floor(Math.pow(q, 1.6) * 34), x = Math.floor(hash(k, 8, 35) * S), dsel = hash(k, 9, 35);
      spl(x, y, dsel < 0.6 ? MADDER : WOAD, Math.floor(hash(k, 10, 35) * 4), y > 100 ? -1 : 0); }
    // drip curtains from the terrace above: groups of parallel drips of different lengths, each ending in a bead
    for (const [x0, n, D, L] of [[74, 7, MADDER_O, 40], [112, 4, WOAD_O, 30], [6, 3, WELD_O, 24]]) for (let d = 0; d < n; d++) { const x = x0 + d * 3 + (hash(d, x0, 2) < 0.4 ? 1 : 0), len = Math.round(L * (0.4 + hash(d, x0, 3) * 0.6));
      for (let j = 0; j < len; j++) { soak(im, x, j, D, j < len * 0.35 ? 0 : -1); if (j < len * 0.6) soak(im, x + 1, j, D, 0); }
      soak(im, x, len, D, -1); soak(im, x + 1, len, D, -1); soak(im, x, len + 1, D, 0); soak(im, x + 1, len + 1, D, 0); }
    return settle(im);
  } },
  // 3. a tan pit's side: tall upright slabs (two tiers, staggered), iron cramps over the joints, and the tide rings the liquor leaves:
  //    each ring LEVEL across every slab, a thin crust of bark scum on it, the stone under it soaked a step darker and faintly brown
  { k: 'tn_liquor_pit', title: 'Tan-pit side of upright slabs with level tide rings', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 1), M = cellMap(S), boxes = [];
    let k = 0; for (const [y0, sd] of [[0, 3], [64, 9]]) { const ws = fit(S, (n, q) => 16 + Math.floor(q * 20), sd); let x = sd === 3 ? -6 : 10;
      for (const w of ws) { for (let j = 1; j < 63; j++) for (let i = 0; i < w - 1; i++) if (!((i === 0 || i === w - 2) && (j === 1 || j === 62))) cset(M, x + i, y0 + j, k); boxes.push({ k, x, y: y0, w }); k++; x += w; } }
    paintCells(im, M, (k) => ({ R: ST, t: [2.2, 2.6, 3][Math.floor(hash(k, 1, 51) * 3)] }), { J: [EA, 0.6], hi: 1.2, lo: 1, e: 0.7, w: 0.5 });
    // the chisel: drafted margins, a tooled band two px in from each slab's edge (east lit, west dark); a few tool pocks in clusters
    for (const b of boxes) { for (let j = 3; j < 61; j++) { lift(im, b.x + b.w - 4, b.y + j, 0.5); lift(im, b.x + 2, b.y + j, -0.5); }
      for (let c = 0; c < 3; c++) pit(im, b.x + 5 + Math.floor(hash(b.k, c, 52) * Math.max(1, b.w - 12)), b.y + 6 + Math.floor(hash(b.k, c, 53) * 50), -0.7, c + b.k); }
    // the rings, oldest highest: the line, the soaked band under it (darker for longer the lower the ring), a scum crust on it
    for (const [y, soakH] of [[16, 5], [41, 8], [79, 6], [103, 11]]) {
      for (let x = 0; x < S; x++) {
        const k0 = cid(M, x, y); if (k0 < 0 && cid(M, x, y + 2) < 0) continue;
        soak(im, x, y, LIQUOR_O, 0); soak(im, x, y + 1, LIQUOR_O, 1);
        const h = soakH - (hash(x >> 2, y, 5) < 0.4 ? 1 : 0); for (let j = 2; j <= h; j++) lift(im, x, y + j, j > h - 2 ? -0.5 : -1);
        if (hash(x >> 1, y, 6) < 0.38) { P(im, x, y - 1, idx(WD, 2.6 + (hash(x >> 1, y, 7) > 0.7 ? 0.7 : 0))); if (hash(x >> 2, y, 8) < 0.3) P(im, x + 1, y - 1, idx(WD, 2.2)); }
      }
    }
    // iron cramps across the joints of the upper tier, each with a short rust run in the stone
    for (const b of boxes) if (b.y === 0 && hash(b.k, 3, 51) < 0.8) { const x = b.x - 3, y = 5; rect(im, x, y, 7, 2, (i, j) => idx(IR, j === 0 ? 3.2 : 1.8 + (i === 6 ? 0.6 : 0))); rect(im, x, y + 2, 1, 2, idx(IR, 1.2)); rect(im, x + 6, y + 2, 1, 2, idx(IR, 2)); for (let j = 4; j < 9; j++) soak(im, x + 5, y + j, [EA[1], CU[0], CU[1], CU[1]], -1); }
    return settle(im);
  } },
  // 4. the wall beside a flight, flat side-on: each 32 px bay has its own coping 32 px lower than the last (the flight's own 45
  //    degree pitch: a tile rise to a tile tread), a dressed buttress at every step whose gabled cap stands a little proud of the
  //    higher coping; the rubble of each bay dark under its coping's drip; the dye a step has carried down soaked in under each cap
  { k: 'tn_stepped_buttress', title: 'Retaining wall stepping down with the stair, a buttress at every step', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 1), PW = 32, DROP = 32, CH = 7, PWD = 10;
    const { M } = rubbleMap(S, { hs: [11, 10, 12, 9, 11, 11, 10, 12, 10, 11, 10, 11], seed: 23, w: (n, q) => 9 + Math.floor(q * 15), drop: 0.35, round2: 0.25 });
    paintCells(im, M, (k) => ({ R: LS, t: [1.6, 2, 2.4][Math.floor(hash(k, 1, 61) * 3)] }), { J: [EA, 0.6], hi: 1, lo: 1, lo2: 0.4, e: 0.5 });
    const wx = (x) => ((x % S) + S) % S, cy = (x) => Math.floor(wx(x) / PW) * DROP, yy = (y) => ((y % S) + S) % S;
    for (let x = 0; x < S; x++) for (let y = 0; y < S; y++) { const d = yy(y - cy(x)); if (d >= CH && d < CH + 7) lift(im, x, y, d < CH + 3 ? -1 : -0.5); }   // the drip shadow under each coping
    for (let p = 0; p < S / PW; p++) oldStain(im, M, p * PW + 6 + ((p * 7) % 7), cy(p * PW) + CH + 1, 34 + ((p * 5) % 14), 9, [MADDER_O, WOAD_O, WELD_O, MADDER_O][p]);
    // the copings: a long dressed stone over each bay: lit top, a weathered chamfer, the drip row
    for (let x = 0; x < S; x++) { const y0 = cy(x), xi = wx(x) % PW, joint = xi === 13;
      for (let j = 0; j < CH; j++) P(im, x, y0 + j, joint && j > 1 && j < CH - 1 ? idx(EA, 1) : idx(ST, (j === 0 ? 4.2 : j === 1 ? 3.6 : j < 4 ? 3.1 : j < CH - 1 ? 2.7 : 1.5))); }
    // the buttresses: PWD wide at each bay's east end, plain dressed courses 16 high, east face lit, a shadow cast west on the rubble;
    // its cap a flat gable standing 6 px proud of the coping it carries, its foot on the coping of the bay below (128 px down)
    for (let p = 0; p < S / PW; p++) {
      const x0 = p * PW + PW - PWD, top = cy(p * PW) - 6, bot = cy(p * PW) + S;
      for (let y = top; y < bot; y++) { const d = y - top;
        if (d < 6) { const hw = Math.min(PWD, 3 + d * 2), l = (PWD - hw) >> 1; for (let i = l; i < l + hw; i++) P(im, x0 + i, y, idx(ST, (d === 0 || i === l + hw - 1 ? 4 : i === l ? 2.4 : 3.2))); P(im, x0 + l - 1, y, idx(EA, 1)); if (l + hw < PWD) P(im, x0 + l + hw, y, idx(EA, 1)); continue; }
        if (d < 8) { for (let i = -1; i <= PWD; i++) P(im, x0 + i, y, idx(ST, d === 6 ? 3.8 : 2.2)); continue; }
        const j = (d - 8) % 16, joint = j === 15;
        for (let i = 0; i < PWD; i++) P(im, x0 + i, y, joint ? idx(EA, 1) : idx(ST, 2.3 + (j === 0 ? 0.8 : j === 14 ? -0.6 : 0) + (i >= PWD - 2 ? 0.9 : i === 0 ? -0.7 : 0)));
        for (let i = 1; i <= 3; i++) lift(im, x0 - i, y, i === 1 ? -1.2 : -0.6); }
    }
    return settle(im);
  } },
  // 5. a wall of thin-bedded flagstone threaded with the works' waste: two salt-glazed stoneware pipes (socket collars, iron holdfasts),
  //    a lead gutter on hooks emptying into a hopper head, a branch elbowing into the wall; each leaking joint stained below
  { k: 'tn_waste_pipes', title: 'Thin-bedded stone threaded by stoneware waste pipes and a lead gutter', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 1);
    const { M } = rubbleMap(S, { hs: fit(S, [6, 5, 7, 6, 5, 6, 8, 5], 4), seed: 13, w: (n, q) => 16 + Math.floor(q * 28), drop: 0.2, round: 0, round2: 0.2, wob: 0.15 });
    paintCells(im, M, (k) => ({ R: ST, t: [1.7, 2.1, 2.5][Math.floor(hash(k, 1, 71) * 3)] }), { J: [EA, 0.6], hi: 1, hi2: 0, lo: 0.8, e: 0.5 });
    // the leaks first, so the pipes sit over their own stains
    for (const [x, y, D, len] of [[30, 44, LIQUOR_O, 40], [96, 96, MADDER_O, 30], [70, 38, WOAD_O, 22]]) oldStain(im, M, x, y, len, 6, D);
    const pipeV = (x, glaze) => { for (let y = 0; y < S; y++) for (let i = 0; i < 8; i++) P(im, x + i, y, idx(WD, [1.4, 2.2, 2.6, 2.9, 3.2, glaze, 3.4, 2][i])); };
    const socket = (x, y) => { rect(im, x - 1, y, 10, 4, (i, j) => idx(WD, (j === 0 ? 3.8 : j === 3 ? 1.6 : 2.9) + (i >= 7 ? 0.7 : i === 0 ? -0.8 : 0))); rect(im, x - 1, y + 4, 10, 1, idx(EA, 1)); };
    const holdfast = (x, y) => { rect(im, x - 2, y, 12, 2, (i, j) => idx(IR, j === 0 ? 3 : 1.6 + (i > 9 ? 0.6 : 0))); stud(im, x - 3, y, IR, 2.4); stud(im, x + 9, y, IR, 2.6); };
    pipeV(24, 4.2); pipeV(90, 4); for (const y of [8, 40, 72, 104]) socket(24, y); for (const y of [22, 54, 86, 118]) socket(90, y);
    for (const y of [28, 92]) holdfast(24, y); for (const y of [4, 68]) holdfast(90, y);
    // the branch from the east pipe: a socket elbow, then a short horizontal run that dives into the wall (a dark mouth round it)
    rect(im, 98, 34, 16, 7, (i, j) => idx(WD, [3.6, 3.1, 2.7, 2.4, 2, 1.6, 1.2][j] + (i === 15 ? 0 : 0))); rect(im, 112, 32, 4, 11, (i, j) => idx(WD, (j === 0 ? 3.8 : 2.8) + (i === 3 ? 0.7 : 0) - (j > 8 ? 1 : 0)));
    rect(im, 116, 33, 2, 9, idx(EA, 0)); rect(im, 98, 41, 14, 1, idx(EA, 1));
    // the lead gutter: a 6 px trough with a rolled lip, on hooks driven into the wall, falling a pixel to the hopper on the west pipe
    for (let x = 0; x < S; x++) { const gx = ((x - 22) % S + S) % S, y0 = 58 + (gx > 70 ? 1 : 0); if (gx < 12) continue;
      for (let j = 0; j < 6; j++) P(im, x, y0 + j, idx(IR, [3.6, 2.6, 2.9, 2.6, 2.2, 1.4][j] + (j === 2 && (x % 32) < 2 ? -1 : 0))); P(im, x, y0 + 6, idx(EA, 1)); if (x % 32 === 6) { rect(im, x, y0 - 2, 2, 2, idx(IR, 1.6)); rect(im, x, y0 + 6, 2, 3, (i, j) => idx(IR, 2 + (i === 1 ? 0.8 : 0))); } }
    rect(im, 20, 54, 16, 12, (i, j) => idx(IR, (j === 0 ? 3.8 : j === 1 ? 3.2 : 2.4 - (j > 8 ? 0.6 : 0)) + (i >= 14 ? 0.7 : i === 0 ? -0.8 : 0) - (Math.abs(i - 7.5) > 8 - (j > 6 ? (j - 6) : 0) ? 10 : 0)));   // hopper head, tapering to the pipe
    for (let j = 7; j < 12; j++) { const t = j - 6; rect(im, 20, 54 + j, t, 1, idx(EA, 1)); rect(im, 36 - t, 54 + j, t, 1, idx(EA, 1)); }
    rect(im, 22, 57, 12, 1, idx(IR, 1.6)); for (const [x, y] of [[23, 60], [31, 60]]) stud(im, x, y, IR, 3.2);
    return settle(im);
  } },
];

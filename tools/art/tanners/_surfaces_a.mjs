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
  // 2. lime render over the rubble, mauve-grey in the moon: float laps, hairline cracks; one big place where it has fallen and the
  //    rubble shows (a ragged edge, lit on its lower and west lips, a shadow under its head); the splash band where the vats stand:
  //    an old dull tide of madder soaked in, ragged at its top, with fresh tongues run down from it and spatter thrown up over it;
  //    drip curtains let down from the terrace above
  { k: 'tn_dye_render', title: 'Dye-splashed lime render: splash band at vat height, drip curtains, bare rubble', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LM, 1), F = field(31, S, 4, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const v = F(x, y); if (v < -0.55) P(im, x, y, idx(LM, 0.4)); }      // a few damp clouds, one step down
    for (let k = 0; k < 22; k++) { const x = Math.floor(hash(k, 1, 33) * S), y = Math.floor(hash(k, 2, 33) * 86), w = 6 + Math.floor(hash(k, 3, 33) * 14); for (let i = 0; i < w; i++) { lift(im, x + i, y, 1); if (i > 0 && i < w - 1) lift(im, x + i, y + 1, -1); } }
    for (const [x0, y0, n] of [[70, 44, 22], [112, 2, 16], [10, 64, 12]]) { let x = x0, y = y0; for (let k = 0; k < n; k++) { P(im, x, y, idx(LM, 0)); y++; if (hash(k, x0, 3) < 0.4) { x += hash(k, x0, 4) < 0.6 ? 1 : -1; P(im, x, y - 1, idx(LM, 0)); } } }
    // the fallen patch: a ragged outline (radius stepped per sector), rubble behind it
    const { M } = rubbleMap(S, { hs: [12, 10, 14, 11, 13, 12, 10, 14, 12, 10, 10], seed: 41, w: (n, q) => 10 + Math.floor(q * 16), drop: 0.4 });
    const CX = 36, CY = 34, R0 = [22, 15];
    const inHole = (x, y) => { let dx = ((x - CX + 64) % 128 + 128) % 128 - 64, dy = ((y - CY + 64) % 128 + 128) % 128 - 64; const a = Math.atan2(dy / R0[1], dx / R0[0]), sec = Math.floor((a + Math.PI) / (Math.PI / 9));
      const r = 1 + (hash(sec, 1, 44) - 0.5) * 0.38 + (dy < 0 ? (hash(sec, 2, 44) - 0.5) * 0.25 : 0); return Math.hypot(dx / R0[0], dy / R0[1]) < r; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (inHole(x, y)) { const k = cid(M, x, y);
      if (k < 0) { P(im, x, y, idx(EA, 1)); continue; }
      const up = cid(M, x, y - 1) !== k, dn = cid(M, x, y + 1) !== k, rt = cid(M, x + 1, y) !== k; P(im, x, y, idx(LS, 2.5 + (hash(k, 1, 41) < 0.4 ? -0.4 : 0.2) + (up ? 1 : dn ? -1 : 0) + (rt && !up ? 0.6 : 0))); }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (inHole(x, y)) { if (!inHole(x, y - 1) || !inHole(x, y - 2)) lift(im, x, y, -1.6); else if (!inHole(x, y - 3) || !inHole(x + 1, y)) lift(im, x, y, -0.8); continue; }
      if (inHole(x, y - 1)) P(im, x, y, idx(LM, 2.4)); else if (inHole(x + 1, y)) P(im, x, y, idx(LM, 2)); else if (inHole(x, y + 1) || inHole(x - 1, y)) P(im, x, y, idx(LM, 0)); }
    // the splash band: an old madder tide soaked in (ragged top, rows ~96..118), tongues run down from it, a dark foot line
    for (let x = 0; x < S; x++) { const top = 98 + Math.round(F(x * 3, 5) * 4) + (hash(x >> 2, 3, 36) < 0.3 ? 3 : hash(x >> 2, 6, 36) < 0.2 ? -2 : 0);
      for (let y = top; y < 118; y++) soak(im, x, y, MADDER_O, y > 113 ? -1 : 0); }
    for (let k = 0; k < 9; k++) { const x = Math.floor(hash(k, 1, 37) * S), len = 4 + Math.floor(hash(k, 2, 37) * 7); for (let j = 0; j < len; j++) { soak(im, x, 118 + j, MADDER_O, -1); if (j < len - 2) soak(im, x + 1, 118 + j, MADDER_O, 0); } }
    for (let x = 0; x < S; x++) if (hash(x >> 1, 9, 37) < 0.8) soak(im, x, 118, MADDER_O, -1);
    const spl = (x, y, D, sz, b) => { const sh = [[[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[0, 0], [1, 0], [2, 0], [1, 1], [0, 1]], [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [3, 1]]][sz]; for (const [i, j] of sh) soak(im, x + i, y + j, D, b); };
    for (let k = 0; k < 30; k++) { const q = hash(k, 7, 35), y = 104 - Math.floor(Math.pow(q, 1.5) * 26), x = Math.floor(hash(k, 8, 35) * S), dsel = hash(k, 9, 35);
      spl(x, y, dsel < 0.55 ? MADDER : dsel < 0.85 ? WOAD : WELD, Math.floor(hash(k, 10, 35) * 4), y > 96 ? -1 : 0); }
    // drip curtains from the terrace above: groups of parallel drips of different lengths, each ending in a bead
    for (const [x0, n, D, L] of [[78, 7, MADDER_O, 40], [114, 4, WOAD_O, 30], [4, 3, WELD_O, 22]]) for (let d = 0; d < n; d++) { const x = x0 + d * 3 + (hash(d, x0, 2) < 0.4 ? 1 : 0), len = Math.round(L * (0.4 + hash(d, x0, 3) * 0.6));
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
        const h = soakH - (hash(x >> 2, y, 5) < 0.4 ? 1 : 0); for (let j = 2; j <= h; j++) { if (j <= 3) soak(im, x, y + j, LIQUOR_O, j === 2 ? 0 : -1); else lift(im, x, y + j, j > h - 2 ? -0.5 : -1); }
        // the bark scum left on the ring: crusts 4 to 9 long, a second row of crust over the thick middle of each, gaps between
        const cl = Math.floor((x + (y * 7) % 11) / 7), on = hash(cl, y, 6) < 0.45, mid = ((x + (y * 7) % 11) % 7);
        if (on && mid < 6) { P(im, x, y - 1, idx(WD, 2.4 + (mid === 4 ? 0.6 : 0))); if (mid > 0 && mid < 4 && hash(cl, y, 8) < 0.6) P(im, x, y - 2, idx(WD, mid === 3 ? 2.6 : 1.8)); }
      }
    }
    // iron cramps across the joints of the upper tier, each with a short rust run in the stone
    for (const b of boxes) if (b.y === 0 && hash(b.k, 3, 51) < 0.8) { const x = b.x - 3, y = 5; rect(im, x, y, 7, 2, (i, j) => idx(IR, j === 0 ? 3.2 : 1.8 + (i === 6 ? 0.6 : 0))); rect(im, x, y + 2, 1, 2, idx(IR, 1.2)); rect(im, x + 6, y + 2, 1, 2, idx(IR, 2)); for (let j = 4; j < 9; j++) soak(im, x + 5, y + j, [EA[1], CU[0], CU[1], CU[1]], -1); }
    return settle(im);
  } },
  // 4. the terraces beside a flight, flat side-on: every tier's coping steps down 16 px each 32 (the flight's line), each step
  //    closed by a tall kneeler stone; every other step a dressed buttress stands on the tier below and carries the kneeler under a
  //    weathered cap; the rubble dark under each coping's drip, damp at its foot; dye a step has carried down soaked in under each cap
  { k: 'tn_stepped_buttress', title: 'Terraced retaining wall stepping down with the stair, buttressed at the steps', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 1), PW = 32, DROP = 16, PER = 64, CH = 7, PWD = 10;
    const { M } = rubbleMap(S, { hs: [11, 10, 12, 9, 11, 11, 10, 12, 10, 11, 10, 11], seed: 23, w: (n, q) => 9 + Math.floor(q * 15), drop: 0.35, round2: 0.25 });
    paintCells(im, M, (k) => ({ R: LS, t: [1.7, 2.1, 2.5][Math.floor(hash(k, 1, 61) * 3)] }), { J: [EA, 0.6], hi: 1, lo: 1, lo2: 0.4, e: 0.5 });
    const wx = (x) => ((x % S) + S) % S, cy = (x) => (Math.floor(wx(x) / PW) * DROP) % PER, yy = (y) => ((y % PER) + PER) % PER;
    for (let x = 0; x < S; x++) for (let y = 0; y < S; y++) { const d = yy(y - cy(x)); if (d >= CH && d < CH + 7) lift(im, x, y, d < CH + 3 ? -1 : -0.5); }   // drip shadow
    for (let p = 0; p < S / PW; p++) for (let rep = 0; rep < 2; rep++) { if ((p + rep) % 2) continue; oldStain(im, M, p * PW + 8 + ((p * 7) % 9), cy(p * PW) + rep * PER + CH + 1, 22 + ((p * 5) % 12), 7, [MADDER_O, WOAD_O, WELD_O, MADDER_O][p]); }
    // the buttresses, every other step: plain dressed courses on the coping below, east face lit, a shadow cast west on the rubble
    for (let p = 1; p < S / PW; p += 2) for (let rep = 0; rep < S / PER; rep++) {
      const x0 = p * PW + PW - PWD, top = cy(p * PW) + rep * PER + CH + 9, bot = cy(p * PW) + rep * PER + PER;
      for (let y = top - 4; y < bot; y++) { const d = y - top;
        if (d < 0) { const cut = d + 4; for (let i = -1 + (3 - cut); i <= PWD - (3 - cut); i++) P(im, x0 + i, y, idx(ST, cut === 0 ? 4 : i >= PWD - 1 - (3 - cut) ? 3.8 : 3)); continue; }   // the weathered set-off under the kneeler
        const j = d % 12, joint = j === 11;
        for (let i = 0; i < PWD; i++) P(im, x0 + i, y, joint ? idx(EA, 1) : idx(ST, 2.2 + (j === 0 ? 0.8 : j === 10 ? -0.6 : 0) + (i >= PWD - 2 ? 0.9 : i === 0 ? -0.7 : 0)));
        for (let i = 1; i <= 3; i++) lift(im, x0 - i, y, i === 1 ? -1.2 : -0.6); }
    }
    // the copings: long dressed stones over each bay (lit top, a weathered chamfer, the drip row); at each step a kneeler: a tall
    // end stone CH + DROP high that closes the higher coping and stands its end face (lit) over the lower bay
    for (let x = 0; x < S; x++) for (let rep = 0; rep < S / PER; rep++) { const y0 = cy(x) + rep * PER, xi = wx(x) % PW, joint = xi === 13, kneel = xi >= PW - 9;
      const hh = kneel ? CH + 9 : CH;
      for (let j = 0; j < hh; j++) { let t = j === 0 ? 4.2 : j === 1 ? 3.6 : j < 4 ? 3.1 : j < hh - 1 ? 2.7 : 1.4; if (kneel && xi === PW - 9 && j > 0) { P(im, x, y0 + j, idx(EA, 1)); continue; } if (kneel && xi === PW - 1 && j > 0) t += 0.9; if (kneel && xi === PW - 2 && j > 0) t += 0.4;
        P(im, x, y0 + j, joint && j > 1 && j < CH - 1 ? idx(EA, 1) : idx(ST, t)); }
      if (kneel) P(im, x, y0 + hh, idx(EA, 1)); }
    return settle(im);
  } },
  // 5. a wall of thin-bedded flagstone threaded with the works' waste: a fat salt-glazed stoneware pipe (each length's socket a
  //    flared collar caulked at its mouth, iron holdfasts), a lead gutter on hooks emptying into a hopper head, a branch elbowing into
  //    the wall; every leaking joint has stained the stone under it
  { k: 'tn_waste_pipes', title: 'Thin-bedded stone threaded by a stoneware waste pipe and a lead gutter', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 1);
    const { M } = rubbleMap(S, { hs: fit(S, [6, 5, 7, 6, 5, 6, 8, 5], 4), seed: 13, w: (n, q) => 16 + Math.floor(q * 28), drop: 0.2, round: 0, round2: 0.2, wob: 0.15 });
    paintCells(im, M, (k) => ({ R: hash(k, 2, 71) < 0.22 ? LS : ST, t: [1.8, 2.2, 2.6][Math.floor(hash(k, 1, 71) * 3)] }), { J: [EA, 0.6], hi: 1, hi2: 0, lo: 0.8, e: 0.5 });
    // the leaks first, so the pipes sit over their own stains
    for (const [x, y, D, len, w] of [[46, 30, LIQUOR_O, 46, 8], [46, 94, MADDER_O, 30, 7], [104, 74, WOAD_O, 34, 6]]) oldStain(im, M, x, y, len, w, D);
    // the pipe: 12 wide, salt glaze (bark-brown body, a lit band, the glaze's glint in a short broken run on the lit side)
    const PX = 40, GL8 = [1.2, 2, 2.4, 2.7, 3, 3.3, 3.6, 4.2, 3.4, 2.8, 2.2, 1.4];
    for (let y = 0; y < S; y++) for (let i = 0; i < 12; i++) P(im, PX + i, y, idx(WD, GL8[i] + (i === 7 && (y % 9 > 5) ? 0.8 : 0)));
    for (let y = 0; y < S; y++) { P(im, PX + 12, y, idx(EA, 1)); lift(im, PX - 1, y, -1); lift(im, PX - 2, y, -0.5); }
    // sockets every 32: a bell 18 wide and 10 high (shouldered at the top), caulked dark at its mouth where the length above enters
    for (const y of [8, 40, 72, 104]) { for (let j = 0; j < 10; j++) { const ins = j === 0 ? 2 : j === 1 ? 1 : 0; for (let i = -3 + ins; i < 15 - ins; i++) { const t = (j === 0 ? 1.4 : j === 1 ? 4.2 : j === 2 ? 3.6 : j === 9 ? 1.4 : j === 8 ? 2.2 : 3) + (i >= 12 - ins ? 0.8 : i <= -2 + ins ? -1 : 0) + (i === 9 && j > 1 && j < 8 ? 1.2 : 0); P(im, PX + i, y + j, j === 0 && i > -1 && i < 13 ? idx(EA, 0.6) : idx(WD, t)); } P(im, PX - 4 + ins, y + j, idx(EA, 1)); P(im, PX + 15 - ins, y + j, idx(EA, 1)); }
      for (let i = -3; i < 15; i++) P(im, PX + i, y + 10, idx(EA, 1)); }
    // iron holdfasts: a strap round the pipe, its ends leaded into the wall either side
    for (const y of [26, 90]) { for (let i = -4; i < 16; i++) P(im, PX + i, y, idx(IR, i < 0 || i > 11 ? 2 : 3.2)); for (let i = -4; i < 16; i++) P(im, PX + i, y + 1, idx(IR, 1.4)); stud(im, PX - 6, y, IR, 2.4); stud(im, PX + 16, y, IR, 2.8); }
    // the branch: a socket elbow from the pipe's east side, then a short run east that dives into the wall (a dark mouth round it)
    rect(im, PX + 12, 58, 22, 9, (i, j) => idx(WD, [3.8, 3.3, 3, 2.7, 2.4, 2.1, 1.8, 1.4, 1.1][j] + (i === 8 && j > 0 && j < 8 ? 1 : 0)));
    rect(im, PX + 30, 56, 5, 13, (i, j) => idx(WD, (j === 0 ? 4 : j > 10 ? 1.6 : 2.9) + (i === 4 ? 0.8 : i === 0 ? -0.8 : 0)));
    rect(im, PX + 35, 57, 3, 11, (i, j) => idx(EA, i === 2 ? 1 : 0)); rect(im, PX + 12, 67, 18, 1, idx(EA, 1));
    // the lead gutter: a 6 px trough with a rolled lip on hooks, falling a pixel to the hopper on the pipe; the hopper a lead box that
    // tapers into the pipe's socket
    for (let x = 0; x < S; x++) { const gx = ((x - PX - 14) % S + S) % S, y0 = 34 + (gx > 50 ? 0 : 1); if (gx > S - 34) continue;
      if (gx === S - 35) { rect(im, x, y0 - 1, 2, 8, (i, j) => idx(IR, (j === 0 ? 3.8 : 2.4) + (i === 0 ? -0.8 : 0))); continue; }   // the stop end
      for (let j = 0; j < 6; j++) P(im, x, y0 + j, idx(IR, [3.8, 2.6, 3, 2.7, 2.2, 1.4][j])); P(im, x, y0 + 6, idx(EA, 1)); P(im, x, y0 + 7, idx(EA, 1));
      if (gx % 36 === 12) { rect(im, x, y0 - 2, 2, 2, idx(IR, 1.6)); rect(im, x, y0 + 6, 2, 4, (i, j) => idx(IR, 2 + (i === 1 ? 0.8 : 0))); } }
    for (let j = 0; j < 12; j++) { const inset = j < 6 ? 0 : Math.min(4, j - 5); for (let i = inset; i < 18 - inset; i++) P(im, PX - 3 + i, 30 + j, idx(IR, (j === 0 ? 3.9 : j === 1 ? 3.2 : 2.5 - (j > 7 ? 0.5 : 0)) + (i >= 16 - inset ? 0.7 : i === inset ? -0.8 : 0))); P(im, PX - 4 + inset, 30 + j, idx(EA, 1)); P(im, PX + 15 - inset, 30 + j, idx(EA, 1)); }
    rect(im, PX - 1, 32, 14, 1, idx(IR, 1.6)); stud(im, PX + 1, 35, IR, 3.4); stud(im, PX + 9, 35, IR, 3.4);
    return settle(im);
  } },
];

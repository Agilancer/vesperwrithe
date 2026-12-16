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
//  D ceilings (the soffit seen side-on; the engine shows the BOTTOM 32 rows: each subject is whole there, the roof goes on above it)
//   tn_ceil_loft_hides  128 ceil  three drying poles on hangers, three whole hides (28..32, shanks and neck) over each, offset
//   tn_ceil_skein_poles 128 ceil  roof boards and a purlin, two skein poles on hangers, hanks 28..31 long in bunches of one dye
//   tn_ceil_louvre_roof 128 ceil  the louvred ridge from inside: 4 px slats rising 1 in 2, night between; uneven purlins, rafters
//   tn_ceil_steam_vault 128 ceil  a dye cellar's rubble barrel vault, courses closing to the crown, steam billowing there
//   tn_ceil_watch_beams 128 ceil  Watch-house joist ends at 21 px on the summer beam, oxblood chamfers, 2 px lantern hooks
import { weep, bloom, oldStain, settle, P, G, idx, hash, lift, soak, mkI, rect, line, fit, field, rubbleMap, paintCells, cellMap, cid, cset, pit, dyeRun, blot, box, stud, LS, ST, WD, EA, BK, IR, LM, BN, FC, GM, DT, RB, CP, CPP, GL, MADDER, WOAD, WELD, LIQUOR, MADDER_P, MADDER_O, WOAD_O, WELD_O, LIQUOR_O, CU, VG } from './_surfaces_kit.mjs';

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
  // 2. lime render gone mauve-grey with soot and damp (a step darker where the damp gets in, in clusters); two hairline cracks; the
  //    splash band where the vats stand: an old dull tide of madder soaked in, ragged along its top, the
  //    spatter of fresh dye thrown up out of it in 2..4 px clusters just under and over that edge, a few tongues run down; drip
  //    curtains let down from the terrace above
  { k: 'tn_dye_render', title: 'Dye-splashed lime render: splash band at vat height, drip curtains', kind: 'wall', paint() {
    const S = 128, im = mkI(S, GM, 1), F = field(31, S, 4, 2);
    // damp in the render: clusters of 2..5 px a step down, thicker under the terrace's lip and just over the splash band
    for (let n = 0; n < 16; n++) { const top = n < 7, cx = Math.floor(hash(n, 2, 32) * S), cy = top ? 4 + Math.floor(hash(n, 3, 32) * 18) : 84 - Math.floor(hash(n, 3, 32) * 14), rx = 5 + hash(n, 4, 32) * 7, ry = 2 + hash(n, 5, 32) * 3;
      blot(cx, cy, rx, ry, n + 5, (x, y) => P(im, x, y, BN[0]), 0.3); }
    // hairline cracks, wandering
    for (const [x0, y0, n] of [[110, 35, 18], [34, 73, 12]]) { let x = x0, y = y0; for (let k = 0; k < n; k++) { P(im, x, y, idx(GM, 0)); y++; if (hash(k, x0, 3) < 0.4) { x += hash(k, x0, 4) < 0.6 ? 1 : -1; P(im, x, y - 1, idx(LM, 0)); } } }
    // the splash band: an old madder tide soaked in. Its top is torn: narrow tongues licking up 5..10 px where the splashes ran highest,
    // the edge between stepping in blocks of 3 px; a dark foot line and a few runs under it
    const TAU = Math.PI * 2 / S, step = (x) => Math.floor(hash(Math.floor((x + 128) / 3) % 43, 3, 36) * 4);
    const LICK = [[6, 3, 7], [23, 5, 9], [41, 2, 5], [58, 4, 8], [77, 3, 6], [96, 5, 10], [113, 2, 6]];
    const lick = (x) => { let m = 0; for (const [cx, w, h] of LICK) { const d = Math.min(Math.abs(x - cx), S - Math.abs(x - cx)); if (d <= w) m = Math.max(m, h - Math.round(d * h / (w + 1))); } return m; };
    const topAt = (x) => 101 + Math.round(2 * Math.sin(x * TAU * 2 + 1) + 1.5 * Math.sin(x * TAU * 5 + 2.4)) - step(x) - lick(x);
    for (let x = 0; x < S; x++) { for (let y = topAt(x); y < 118; y++) soak(im, x, y, MADDER_O, y > 113 ? -1 : y - topAt(x) < 2 ? 1 : 0); if (hash(x >> 1, 9, 37) < 0.8) soak(im, x, 118, MADDER_O, -1); }
    for (let k = 0; k < 9; k++) { const x = Math.floor(hash(k, 1, 37) * S), len = 4 + Math.floor(hash(k, 2, 37) * 7); for (let j = 0; j < len; j++) { soak(im, x, 118 + j, MADDER_O, -1); if (j < len - 2) soak(im, x + 1, 118 + j, MADDER_O, 0); } }
    // spatter thrown up out of the band: drops of 2..4 px, each one colour with a darker rim on its west and foot; thick just over the
    // torn top and thinning upward; a few bigger splashes of 4..5 sit loose just over the edge, as if torn off it
    const DROP = [[[0, 0], [1, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], [[1, 0], [2, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2], [2, 2]], [[0, 0], [1, 0], [1, 1], [2, 1]]];
    const DY = [[CPP[1], CPP[2]], [CPP[1], CPP[2]], [CPP[1], CPP[2]], [WOAD[0], WOAD[1]], [WELD[1], WELD[2]]];
    for (let k = 0; k < 40; k++) { const x = Math.floor(hash(k, 8, 35) * S), q = hash(k, 7, 35), y = topAt(x) - 3 - Math.floor(Math.pow(q, 1.6) * 20), sh = DROP[Math.floor(hash(k, 10, 35) * (q < 0.25 ? 5 : 3))], [d0, d1] = DY[Math.floor(hash(k, 9, 35) * DY.length)];
      const mx = Math.max(...sh.map(([i]) => i)), my = Math.max(...sh.map(([, j]) => j));
      for (const [i, j] of sh) P(im, x + i, y + j, i === 0 || j === my ? d0 : d1); }
    for (let k = 0; k < 6; k++) { const x = Math.floor(hash(k, 1, 39) * S), y = topAt(x) - 3 - Math.floor(hash(k, 2, 39) * 3);
      blot(x, y, 2.5 + hash(k, 3, 39) * 1.5, 1.6, k, (px, py) => soak(im, px, py, MADDER_O, 0), 0.2); }
    // drip curtains from the terrace above: groups of parallel drips of different lengths, each ending in a bead
    for (const [x0, n, D, L] of [[64, 7, MADDER_O, 40], [114, 4, WOAD_O, 30], [4, 3, WELD_O, 22]]) for (let d = 0; d < n; d++) { const x = x0 + d * 3 + (hash(d, x0, 2) < 0.4 ? 1 : 0), len = Math.round(L * (0.4 + hash(d, x0, 3) * 0.6));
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
  // 4. a retaining wall shored by buttress piers: the wall in small dark rubble, the piers in bigger lampstone rubble with long and
  //    short quoins at their arrises (the east arris lit, a shadow cast west of each pier on the wall); every pier steps in at flat
  //    set-offs, each a weathered cap course (lit top, chamfer, a dark drip row and a shadow under). Nothing runs on a diagonal.
  { k: 'tn_stepped_buttress', title: 'Retaining wall shored by rubble buttress piers with flat set-offs', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 1);
    const { M } = rubbleMap(S, { hs: [9, 8, 10, 8, 9, 9, 8, 10, 8, 9, 8, 9, 8, 7], seed: 23, w: (n, q) => 7 + Math.floor(q * 11), drop: 0.35, round2: 0.25 });
    paintCells(im, M, (k) => ({ R: hash(k, 2, 61) < 0.12 ? ST : LS, t: [1.5, 1.9, 2.2][Math.floor(hash(k, 1, 61) * 3)] }), { J: [EA, 0.5], hi: 0.9, lo: 0.9, lo2: 0.3, e: 0.4 });
    // two piers 20 wide; each steps back at a flat set-off every 64 px: a weathered cap course (lit top, chamfer, a drip row) with
    // its shadow on the pier face under it; the face over each set-off stands a step back, a little darker for a few courses
    for (const [px, so] of [[20, 44], [84, 92]]) { const w = 20;
      const { M: Q } = rubbleMap(S, { hs: [12, 10, 13, 11, 12, 10, 13, 11, 12, 13, 11], seed: 29 + px, w: (n, q) => 8 + Math.floor(q * 10), drop: 0.2, round: 1, round2: 0.2 });
      for (let y = 0; y < S; y++) { const d = ((so - y) % 64 + 64) % 64; for (let i = 0; i < w; i++) { const x = px + i, k = cid(Q, x, y);
          if (k < 0) { P(im, x, y, idx(EA, 0.6)); continue; } const up = cid(Q, x, y - 1) !== k, dn = cid(Q, x, y + 1) !== k;
          P(im, x, y, idx(LS, [2.6, 3, 3.3][k % 3] - (d > 0 && d < 14 ? 0.5 : 0) + (up ? 0.9 : dn ? -0.9 : 0) + (i >= w - 2 ? 0.8 : i === 0 ? -0.6 : 0))); }
        for (let i = 1; i <= 4; i++) lift(im, px - i, y, i <= 2 ? -1.2 : -0.6); }
      for (const y0 of [so, so + 64]) { const xs = px - 2, cw = w + 4; for (let i = 0; i < cw; i++) [4, 3.4, 2.8, 1.4].forEach((t, j) => P(im, xs + i, y0 + j, idx(LS, t + (i === cw - 1 ? 0.6 : i === 0 ? -0.6 : 0)))); for (let i = 0; i < cw; i++) { lift(im, xs + i, y0 + 4, -1.2); lift(im, xs + i, y0 + 5, -0.6); } }
    }
    return settle(im, 'x');
  } },
  // 5. a wall of thin-bedded flagstone threaded with the works' waste: a fat salt-glazed stoneware pipe (each length's socket a
  //    flared collar caulked at its mouth, iron holdfasts), a lead gutter on hooks emptying into a hopper head, a branch elbowing into
  //    the wall; every leaking joint has stained the stone under it
  { k: 'tn_waste_pipes', title: 'Thin-bedded stone threaded by a stoneware waste pipe and a lead gutter', kind: 'wall', paint() {
    const S = 128, im = mkI(S, EA, 1);
    const { M } = rubbleMap(S, { hs: fit(S, [6, 5, 7, 6, 5, 6, 8, 5], 4), seed: 13, w: (n, q) => 16 + Math.floor(q * 28), drop: 0.2, round: 0, round2: 0.2, wob: 0.15 });
    paintCells(im, M, (k) => ({ R: hash(k, 2, 71) < 0.22 ? LS : ST, t: [1.8, 2.2, 2.6][Math.floor(hash(k, 1, 71) * 3)] }), { J: [EA, 0.6], hi: 1, hi2: 0, lo: 0.8, e: 0.5 });
    // the leaks first, so the pipes sit over their own stains
    oldStain(im, M, 104, 74, 34, 6, WOAD_O);
    const PX = 40;
    // two sockets leak: from each a stain fans down the stone west of the pipe, 3 px wide at the mouth and 8 at its foot 34 rows down,
    // soaked into the stones (the joints stay dark), deepest at its core, its edge a step paler where it dried first
    for (const [y, D, len] of [[40, [EA[2], WD[2], WD[3], DT[3]], 34], [104, MADDER_O, 30]]) for (let j = 0; j < len; j++) { const f = j / len, ww = 3 + Math.round(f * 5) + (hash(j >> 2, y, 5) < 0.3 ? 1 : 0), x1 = PX - 3 - Math.round(Math.sin(j * 0.15 + y) * 0.8);
      if (f > 0.85 && hash(j >> 1, y, 6) < (f - 0.85) * 6) continue;
      for (let i = 0; i < ww; i++) { const X = x1 - i; if (cid(M, X, y + 3 + j) < 0) continue; P(im, X, y + 3 + j, D[i === ww - 1 || i === 0 && j > 4 ? 1 : j < 6 ? 3 : 2]); } }
    // the pipe: 12 wide, salt glaze (bark-brown body, a lit band, the glaze's glint in a short broken run on the lit side)
    const GL8 = [1.2, 2, 2.4, 2.7, 3, 3.3, 3.6, 4.2, 3.4, 2.8, 2.2, 1.4];
    for (let y = 0; y < S; y++) for (let i = 0; i < 12; i++) P(im, PX + i, y, idx(WD, GL8[i] + (i === 7 && (y % 9 > 5) ? 0.8 : 0)));
    for (let y = 0; y < S; y++) { P(im, PX + 12, y, idx(EA, 1)); lift(im, PX - 1, y, -1); lift(im, PX - 2, y, -0.5); }
    // one socket per 32 px length, at its head only (the foot of the length above goes plain into it): a bell 18 wide and 10 deep, its
    // mouth a lit rim round a dark caulked ring, its body glazed like the pipe and lit on the east, its shoulder sloping back in over
    // three rows into the pipe; the shoulder's shadow on the pipe under it and the bell's on the wall to its west
    const BG = [1, 1.6, 2, 2.4, 2.7, 3, 3.3, 3.6, 4, 4.4, 4, 3.6, 3.2, 2.8, 2.4, 2, 1.6, 1.2];
    for (const y of [8, 40, 72, 104]) { for (let j = 0; j < 10; j++) { const fl = j < 6 ? 3 : j < 8 ? 2 : j < 10 ? 1 : 0;
        for (let i = -fl; i < 12 + fl; i++) { const c = i + 3, sh = j >= 6 ? -0.5 - (j - 6) * 0.2 : 0;
          let col = j === 0 ? idx(WD, i < 0 || i > 11 ? 4 : 2.6) : j === 1 ? (i < 0 || i > 11 ? idx(WD, 3) : idx(EA, 0.4)) : j === 2 ? idx(WD, 1.4 + (i > 8 ? 1 : 0)) : idx(WD, BG[c] + sh - (j === 3 ? 0.4 : 0));
          if (j === 0 && i >= 2 && i < 10) col = idx(LM, 1);                     // the caulking packed in the mouth
          P(im, PX + i, y + j, col); } }
      for (let i = 0; i < 12; i++) lift(im, PX + i, y + 10, -0.5);
      for (let j = 1; j < 11; j++) { lift(im, PX - 4, y + j, -1); lift(im, PX - 5, y + j, -0.5); } }
    // the leaks: a crust dried on the west of the mouth in the liquor's colour, and a wet run down the pipe under the joint
    for (const [y, D] of [[40, LIQUOR_O], [104, MADDER_O]]) { for (const [i, j] of [[-3, 0], [-2, 0], [-3, 1], [-2, 1], [-1, 1], [-3, 2], [-3, 3], [-2, 2]]) P(im, PX + i, y + j, D[j < 2 ? 3 : 2]);
      for (let j = 0; j < 18; j++) { P(im, PX + 4, y + 10 + j, D[j < 12 ? 1 : 0]); if (j < 12) P(im, PX + 5, y + 10 + j, D[j < 6 ? 2 : 1]); }
      P(im, PX + 4, y + 28, D[1]); P(im, PX + 5, y + 28, D[1]); P(im, PX + 4, y + 29, D[0]); P(im, PX + 5, y + 29, D[0]); }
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

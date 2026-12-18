// The Ossuary Catacombs' surfaces, part C: the eight floors (roster in _surfaces_a.mjs). Each is the ground in section: row 0 is the
// walking line (lit, quiet, continuous), the game shows the top 32 rows, and the deeper rows sink a step so the top reads first.
import { layBone } from './_surfaces_a.mjs';
import { skull, mkI, P, G, rect, line, idx, hash, rng, lift, shade, field, blot, tufa, pores, pickBand, liftLine, boneEnd, longBone, vertebra, poly, glyph,
  tagSet, tagAt, bedTufa, benchFace, darts, stroke, GB, BG, BT, gougeCluster, BI, TF, TG, DT, LM, CR, DP, OC, CP, HL, EA, FB, BN, RU, FS, PO, BW, BB, BC } from './_surfaces_kit.mjs';

// the walking line: rows of tones laid across the top (fn(x) may vary a row), the top always opaque
const topRows = (im, tones) => tones.forEach((f, y) => { for (let x = 0; x < im.w; x++) P(im, x, y, f(x)); });
// the deeper rows of a floor set back a step (and another further down), so the lit top band reads first
// (and, as the Bone Yards' floors do, its last row takes the walking row's colours, so a deep run of it meets itself: the game shows
// only the top 32 rows, so that row is never seen)
const deepen = (im, y1 = 32, y2 = 48) => { shade(im, (x, y) => (y >= y2 ? -2 : y >= y1 ? -1 : 0)); for (let x = 0; x < im.w; x++) P(im, x, im.h - 1, G(im, x, 0)); return im; };

export const ITEMS = [
  // 12. worn tufa with a foot-channel: a lit lip, then the channel feet have worn smooth and dark along the gallery (long polished
  // streaks, no tool marks), a shadow at its foot, then the bedded rock with its laminae and the odd pick scar
  { k: 'os_floor_channel', title: 'Worn tufa floor: a foot-worn channel dipping 3 px between polished lips, bedded rock below', kind: 'floor', paint() {
    const S = 64, im = mkI(S); tufa(im, 0, 0, S, S, 2.9, 141, { pores: 4, grey: 0.18 });
    for (let k = 0; k < 6; k++) { const y0 = 12 + k * 9 + (k % 2); liftLine(im, y0, 142 + k, { hi: 0, lo: -1 }); }
    const r = rng(143); for (let k = 0; k < 7; k++) gougeCluster(im, Math.floor(r() * S), 18 + Math.floor(r() * 40), r() < 0.5 ? 1 : -1, 143 + k);
    const F = field(144, S, 3, 4, 1);
    topRows(im, [(x) => idx(TF, F(x, 0) > 0.5 ? 5 : 5.6), () => idx(TF, 4.6), () => idx(TF, 3.6), () => idx(TF, 3.4), () => idx(TF, 3.2), () => idx(TF, 3), () => idx(TF, 2.6), () => idx(TF, 1.6), () => idx(TF, 2.6)]);
    // the channel: 20 wide, its bed worn 3 px down; above the bed the far side of the hollow in shadow; the bed polished pale; the lips
    // either side rubbed brightest; its foot a dark line, then the rock
    const c0 = 22, cw = 20, dep = (i) => Math.min(3, Math.round(4 * Math.sin((Math.PI * (i + 0.5)) / cw)));
    for (let i = 0; i < cw; i++) { const x = c0 + i, d = dep(i);
      for (let y = 0; y < d; y++) P(im, x, y, idx(TF, y === d - 1 ? 1.6 : 2.2));
      P(im, x, d, idx(TF, 5)); P(im, x, d + 1, idx(TF, 4.4)); P(im, x, d + 2, idx(TF, 3.6)); P(im, x, d + 3, idx(TF, 3.2)); }
    for (const x of [c0 - 3, c0 - 2, c0 - 1, c0 + cw, c0 + cw + 1]) { P(im, x, 0, idx(TF, 6)); P(im, x, 1, idx(TF, 5)); }
    for (const [x, y, n] of [[3, 3, 9], [47, 3, 12], [55, 5, 5], [12, 5, 4]]) for (let i = 0; i < n; i++) P(im, x + i, y, idx(TF, 4.6));   // the polish feet left on the tread
    return deepen(im, 24, 44);
  } },

  // 13. formae (128): graves cut in the gallery floor, closed with thin slabs of warm grey peperino that ARE the walking line (lit
  // along the top, a worn arris, joints between slabs of every length). Under them each grave's dark cut, tufa partitions between,
  // and a body laid out in it: the skull turned to us, the spine, the pelvis, the long bones with their knobbed ends, a few
  // fallen out of order. Under the graves the tufa the diggers cut down in lifts.
  { k: 'os_floor_formae', title: 'Formae (128): grave slabs at the walking line, laid-out bones in the cuts, tufa in lifts below', kind: 'floor', paint() {
    const S = 128, im = mkI(S); benchFace(im, { b: 2.4, seed: 151, ys: [27, 44, 62, 84, 104], dir0: 1, pores: 4, jit: 1.5, macro: false, gap: 7, mask: (x) => ((x >> 4) * 7) % 5 === 1, lipo: { min: 40, max: 90, step: 2, gaps: 0.25 } });
    const PS = [HL[0], HL[1], DT[1], DT[2], CR[0], CR[1], GB[2], CR[2]], r = rng(152);
    // the graves: cuts 30..40 long, partitions 5..8 of rock between
    const graves = []; let x = 3; while (x < S - 20) { const w = Math.min(30 + Math.floor(r() * 11), S - x - 6); if (w < 24) break; graves.push([x, w]); x += w + 5 + Math.floor(r() * 4); }
    for (let x = 0; x < S; x++) for (let y = 5; y < 26; y++) { const inG = graves.some(([g0, w]) => x >= g0 && x < g0 + w); if (!inG) { lift(im, x, y, y === 5 ? -2 : 0); continue; }
      P(im, x, y, idx(DP, y < 8 ? 0 : y > 22 ? 2 : 1)); }
    for (const [g0, w] of graves) { for (let y = 6; y < 26; y++) { lift(im, g0 - 1, y, 1); lift(im, g0 + w, y, -1); }                    // the partitions' cut faces: west lit, east in shade
      for (let i = 0; i < w; i++) { P(im, g0 + i, 25, idx(TF, 2)); P(im, g0 + i, 26, idx(TF, 3)); } }
    graves.forEach(([g0, w], q) => { const R = q % 2 ? BB : BW, by = 18, kind = q % 3;
      if (kind === 2) {                                                                                                      // re-used: the old bones swept to one end in a heap
        for (const [i, j, L, e] of [[2, 3, 12, ['k', 'b']], [6, 1, 14, ['h', 'k']], [1, -1, 10, ['b', 'k']], [10, -3, 9, ['k', 'h']]]) layBone(im, g0 + i, by + j, L, R, { ends: e, dim: true });
        skull(im, g0 + w - 11, by - 5, { w: 8, R, b: 2.4, jaw: false, dim: true, chip: true }); return; }
      const flip = kind === 1, X = (i, n = 0) => (flip ? g0 + w - i - n : g0 + i);
      skull(im, X(1, 8), by - 6, { w: 8, R, b: 2.4, jaw: false, dim: true });
      for (let v = 0; v < 4; v++) glyph(im, X(9 + v * 3, 2), by - 1 + (v % 2), ['ab', 'cc'], { a: idx(R, 2.6), b: idx(R, 3.2), c: idx(R, 1.6) });   // the spine, a bead at a time
      glyph(im, X(20, 6), by - 3, ['.abba.', 'acccca', 'cc..cc'], { a: idx(R, 2.6), b: idx(R, 3.2), c: idx(R, 1.8) });                            // the pelvis
      const L1 = Math.min(w - 26, 13), L2 = Math.min(w - 12, 17);
      layBone(im, X(25, L1), by - 3, L1, R, { ends: flip ? ['k', 'h'] : ['h', 'k'], dim: true }); layBone(im, X(9, L2), by + 1, L2, R, { ends: ['k', 'h'], dim: true }); });
    // the slabs: joints at their own places, 2 px of overhang onto the rock either side of a grave, a worn arris, lit along the walk
    let sx = 0; const joints = []; while (sx < S) { joints.push(sx); sx += 22 + Math.floor(r() * 26); } if (S - joints[joints.length - 1] < 14) joints.pop();
    for (let x = 0; x < S; x++) { const j = joints.includes(x), jr = joints.includes(x - 1);
      for (let y = 0; y < 5; y++) P(im, x, y, j ? idx(HL, y < 1 ? 1 : 0) : idx(PS, y === 0 ? (hash(x >> 2, 0, 153) < 0.3 ? 5 : 4.6) : y === 1 ? 4 : y === 4 ? 2 : jr ? 4.6 : 3.6));
    }
    for (let x = 0; x < S; x++) lift(im, x, 5, -1);
    return deepen(im, 28, 56);
  } },

  // 14. bone-meal: the floor of a charnel where the dead were sorted: a pale crust of bone dust lit along its top, under it laminated
  // sweepings (grey bone dust, brown grit, a cream lens), splinters and knuckles of bone lying flat in them
  { k: 'os_floor_bonemeal', title: 'Bone-meal floor: a pale dust crust over sweepings with splinters', kind: 'floor', paint() {
    const S = 64, im = mkI(S), F = field(161, S, 4, 3, 5);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(TG, F(x, y) > 0.35 ? 2 : 1));
    const r = rng(165);
    for (let k = 0; k < 22; k++) { const cx = Math.floor(r() * S), cy = 5 + Math.floor(r() * (S - 6)), rx = 5 + Math.floor(r() * 9), ry = 1 + Math.floor(r() * 2), q = r();     // lenses of what was swept in
      const c = q < 0.4 ? idx(DT, 2) : q < 0.65 ? idx(CR, 0) : q < 0.85 ? idx(TG, 0) : idx(DT, 3); blot(im, cx, cy, rx, ry, k, (x, y) => P(im, x, y, c), 0.25); }
    pores(im, 0, 4, S, S - 4, 163, 5);
    for (let k = 0; k < 24; k++) { const x = Math.floor(r() * S), y = 6 + Math.floor(r() * (S - 8)), q = r();
      if (q < 0.55) { const n = 3 + Math.floor(r() * 4); for (let i = 0; i < n; i++) P(im, x + i, y, idx(BW, i === n - 1 ? 4 : 3)); for (let i = 0; i < n; i++) lift(im, x + i, y + 1, -1); }
      else if (q < 0.8) glyph(im, x, y, ['ab', 'cb'], { a: idx(BW, 3), b: idx(BW, 4), c: idx(BW, 2) });
      else glyph(im, x, y, ['.ab.', 'abbc'], { a: idx(BC, 2), b: idx(BC, 3), c: idx(BC, 4) }); }
    const W = field(162, S, 3, 4, 1);
    topRows(im, [() => idx(TG, 3), (x) => idx(W(x, 0) > 0.3 ? BN : TG, W(x, 0) > 0.3 ? 1 : 2), () => idx(TG, 2), (x) => idx(TG, W(x * 2, 0) > 0.1 ? 2 : 1)]);
    for (let x = 0; x < S; x++) if (W(x, 3) < -0.3) P(im, x, 3, idx(TG, 1));
    return deepen(im, 28, 46);
  } },

  // 15. knucklebone paving (128): sheep's knucklebones (astragali, 4..6 px, each its own size and tilt, the groove of its pulley
  // across the top) packed in a warm lime in three courses with gaps of 0..2. The top course has been walked FLAT: its knuckles
  // ground off level, so the walking line is a quiet band of worn bone faces and lime, held well below the lit stone of other floors;
  // under the courses a lime bedding, then the tufa
  { k: 'os_floor_knuckles', title: 'Knucklebone paving (128): astragali of every size and tilt in lime, the top course worn flat', kind: 'floor', paint() {
    const S = 128, im = mkI(S); bedTufa(im, 2.2, 171, { macro: false, pores: 4 });
    const F = field(172, S, 6, 6, 2), r = rng(173);
    for (let y = 0; y < 26; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(y < 20 ? TG : DT, y < 20 ? (F(x, y) > 0.4 ? 1.6 : 1) : 2));     // the lime the knuckles were set in
    for (let x = 0; x < S; x++) for (let y = 20; y < 24; y++) P(im, x, y, idx(y === 20 ? TG : DT, y === 20 ? 1 : F(x, y) > 0 ? 2 : 1));        // the bedding under them
    const knuck = (cx, cy, w, h, ang, R, b, cut) => { const ca = Math.cos(ang), sa = Math.sin(ang), rad = Math.ceil(Math.max(w, h) / 2) + 1;
      for (let j = -rad; j <= rad; j++) for (let i = -rad; i <= rad; i++) { const x = Math.round(cx) + i, y = Math.round(cy) + j; if (y < cut) continue;
        const dx = x + 0.5 - cx, dy = y + 0.5 - cy, u = (dx * ca + dy * sa) / (w / 2), v = (-dx * sa + dy * ca) / (h / 2);
        if (Math.abs(u) ** 3 + Math.abs(v) ** 3 >= 1 || (Math.abs(u) < 0.24 && Math.abs(v) > 0.5 && y !== cut)) continue;      // waisted: a notch top and bottom
        let t = b + (v < -0.4 ? 1 : v > 0.45 ? -1 : 0) + (u > 0.5 ? 0.6 : u < -0.5 ? -0.6 : 0);
        if (Math.abs(u) < 0.24) t -= 0.8;                                                                                    // the waist in shadow between the two lobes
        if (y === cut) t = b + (Math.abs(u) < 0.24 ? 0 : 0.7);                                                               // ground flat by feet
        P(im, x, y, idx(R, t)); tagSet(im, x, y, 2); } };
    [[0, 3], [7, 4.5], [14, 4]].forEach(([y0, hh], c) => { let x = r() * 4;
      while (x < S - 3) { const w = 5 + Math.floor(r() * 2), h = Math.min(w - 1, 4 + Math.floor(r() * 2)), g = Math.floor(r() * 3) * (r() < 0.7 ? 1 : 0), R = r() < 0.25 ? BB : BW;
        const ang = c === 0 ? (r() - 0.5) * 0.3 : (r() - 0.5) * 0.9, cy = y0 + hh / 2 + (c ? (r() - 0.5) * 2 : 0.5);
        knuck(x + w / 2, cy, w, h, ang, R, c === 0 ? 2.5 : 2.6 - c * 0.2, c === 0 ? 0 : -99); x += w + g; } });
    for (let x = 0; x < S; x++) { if (!tagAt(im, x, 0)) P(im, x, 0, idx(DT, 3)); if (!tagAt(im, x, 1)) P(im, x, 1, idx(TG, 1)); }          // the lime between, trodden smooth
    for (let y = 1; y < 22; y++) for (let x = 0; x < S; x++) if (!tagAt(im, x, y) && (tagAt(im, x, y - 1) || tagAt(im, x + 1, y - 1))) lift(im, x, y, -1);   // each knuckle's shadow
    return deepen(im, 24, 44);
  } },

  // 16. opus signinum (128): a skim of lime turned pink by the tile dust in it, CRUSHED TILE through it in 2..3 px chips, thick in
  // some stretches and thin in others; smooth along its lit top. Under the skim its bed, then the rudus: broken roof tiles laid flat in
  // courses in a brown mortar, then rubble
  { k: 'os_floor_signinum', title: 'Opus signinum (128): pink lime with crushed tile in clusters, over a bed of flat tile shards', kind: 'floor', paint() {
    const S = 128, im = mkI(S); bedTufa(im, 1.8, 181, { macro: false, pores: 3 });
    const F = field(182, S, 6, 6, 3), Fz = field(183, S, 3, 3, 1), r = rng(184), SK = 13;
    for (let y = 0; y < SK; y++) for (let x = 0; x < S; x++) P(im, x, y, F(x, y) + Fz(x * 3, y * 3) * 0.3 < -0.5 ? idx(TG, 1) : idx(HL, 4));
    const CH = [['ab', 'bb'], ['aab', 'bb.'], ['ab.', '.bb'], ['ab', 'b.'], ['aa', '.b'], ['a.', 'ab', '.b']];
    const chips = (gap, sd, gate) => { for (const [x, y] of darts(S, 0, 2, S, SK - 4, gap, sd, 24, S)) { if (!gate(x, y)) continue; const g = CH[Math.floor(r() * CH.length)], q = r();
      glyph(im, Math.round(x), Math.round(y), g, q < 0.45 ? { a: idx(FS, 4), b: idx(FS, 3) } : q < 0.8 ? { a: idx(RU, 1), b: idx(BT, 1) } : { a: idx(FS, 3), b: idx(FS, 2) }); } };
    chips(4, 185, (x, y) => Fz(x, y) > -0.9); chips(3, 186, (x, y) => Fz(x, y) > 0.25);                                                // thin here, thick there
    for (let x = 0; x < S; x++) { P(im, x, 0, idx(HL, F(x, 0) > 0.2 ? 5 : 4)); P(im, x, 1, idx(HL, 4)); if (G(im, x, 2) === idx(HL, 4)) P(im, x, 2, idx(TG, 1)); }  // the smoothed top
    for (let x = 0; x < S; x++) { P(im, x, SK, idx(DT, 1)); P(im, x, SK + 1, idx(DT, 2)); }
    // the rudus: flat shards of roof tile in courses, lit along their tops, in brown mortar
    for (let y = SK + 2; y < SK + 16; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DT, F(x, y) > 0.3 ? 2 : 1));
    [SK + 3, SK + 7, SK + 11].forEach((y0, c) => { let x = r() * 6;
      while (x < S - 4) { const w = 6 + Math.floor(r() * 12), dy = Math.round((r() - 0.5) * 1.6), R = r() < 0.5 ? FS : BT, b = R === FS ? 2.4 : 1.4;
        for (let i = 0; i < w; i++) { const step = i > w * 0.6 && r() < 0.05 ? 1 : 0; P(im, x + i, y0 + dy, idx(R, b + 1)); P(im, x + i, y0 + dy + 1, idx(R, b)); if (c < 2 || i % 5) P(im, x + i, y0 + dy + 2 + step, idx(R, b - 1)); }
        x += w + 1 + Math.floor(r() * 3); } });
    return deepen(im, 30, 48);
  } },

  // 17. a seep: water creeps out of the tufa and lies in a thin skin, level, one cool sheen row with broken reflections; under it the
  // rock is wet and dark, glints on the lips of its pores, the wet running down in streaks, a little calcite crusting at the lips
  { k: 'os_floor_seep', title: 'Seep floor: a thin level skin of water on wet dark tufa', kind: 'floor', paint() {
    const S = 64, im = mkI(S); tufa(im, 0, 0, S, S, 2.4, 191, { pores: 8, grey: 0.3 });
    for (let k = 0; k < 4; k++) liftLine(im, 12 + k * 13, 192 + k, { hi: 0, lo: -1 });
    for (const [x0, w, l] of [[9, 3, 40], [30, 2, 26], [47, 3, 50]]) for (let y = 4; y < 4 + l; y++) { const sx = x0 + Math.round(Math.sin(y * 0.3 + x0) * 1.2); for (let i = 0; i < w; i++) lift(im, sx + i, y, -1); if (y % 4 === 0) P(im, sx + w - 1, y, idx(PO, 3)); }   // the wet running down
    for (let y = 5; y < 34; y++) for (let x = 0; x < S; x++) { const c = G(im, x, y), up = G(im, x, y - 1); if (c !== up && hash(x >> 1, y, 194) < 0.18) { P(im, x, y, idx(PO, 3)); P(im, x + 1, y, idx(PO, 2)); } }
    for (const [x, y] of [[20, 7], [52, 10]]) glyph(im, x, y, ['aab', 'cc.'], { a: idx(LM, 2), b: idx(LM, 1), c: idx(LM, 0) });
    const F = field(195, S, 3, 6, 1);
    topRows(im, [(x) => idx(PO, F(x, 0) > 0.5 ? 6 : 5), (x) => idx(PO, 4), () => idx(PO, 3), () => idx(PO, 2)]);
    for (const [x, n] of [[4, 6], [24, 3], [40, 8], [57, 4]]) for (let i = 0; i < n; i++) P(im, x + i, 2, idx(PO, 4));
    return deepen(im, 30, 46);
  } },

  // 18. the steps' mass (128): the hard crust the diggers left as their tread (granular, grit in 2 px lumps, lit along the top), then
  // the golden tufa below cut down in LIFTS: each lift a rounded bench whose lip wanders and steps where the digger started a new
  // run (short dark returns at the steps), its face cut in strokes leaning the opposite way from the lift above, one lift left in
  // the coarse first cut. No long straight lines: those read as planks.
  { k: 'os_floor_cut_lifts', title: 'Cut lifts (128): a gritty crust tread over tufa lowered in wandering, stepped, pick-cut lifts', kind: 'floor', paint() {
    const S = 128, im = mkI(S); benchFace(im, { b: 2.4, seed: 201, ys: [10, 27, 50, 78, 104], dir0: 1, gap: 6, pores: 4, jit: 2.2, macro: false, lensGap: 40, mask: (x, y) => y > 40, lipo: { min: 16, max: 40, step: 4, gaps: 0.2 } });
    // a few pick scars left in the visible face, each its own length and lean (never a row of them)
    for (const [x, y, len, a] of [[18, 17, 11, 1.0], [63, 36, 14, 2.2], [101, 19, 8, 2.0], [36, 41, 9, 0.9], [117, 31, 12, 2.3]]) stroke(im, x, y, len, a, { d: -2, wide: 0.8 });
    const F = field(203, S, 6, 5, 4), r = rng(204), CR8 = [];
    for (let x = 0; x < S; x++) { const d = 8 + Math.round(F(x, 0) * 2); CR8.push(d); for (let y = 0; y < d; y++) P(im, x, y, idx(TG, (F(x, y) > 0.35 ? 2.6 : 2) - (y > d - 3 ? 0.6 : 0))); P(im, x, d, idx(TG, 0.6)); }
    for (const [x, y, g] of [[14, 3, ['ab.', 'bbb']], [49, 5, ['ab', 'bb']], [83, 2, ['.ab', 'abb', 'bb.']], [97, 5, ['ab']], [121, 4, ['abb', '.bb']]]) glyph(im, x, y, g, { a: idx(TG, 3), b: idx(TG, 1) });   // lumps of lapilli in the crust
    for (let x = 0; x < S; x++) { P(im, x, 0, idx(TG, hash(x >> 2, 0, 206) < 0.3 ? 3 : 3.4)); P(im, x, 1, idx(TG, 2.6)); }
    return deepen(im, 30, 46);
  } },

  // 19. the rubble of a fall: angular lumps of tufa (4..10) packed in dust and grit, lit on their tops and east faces, the top lumps
  // trodden level so the walk is solid; deeper the lumps are bigger and the dust darker
  { k: 'os_floor_fall', title: 'Rubble of a fall: angular tufa lumps packed in dust, trodden level', kind: 'floor', paint() {
    const S = 64, im = mkI(S), F = field(211, S, 4, 4, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DT, F(x, y) > 0.3 ? 3 : 2));
    const r = rng(212);
    for (let k = 0; k < 60; k++) { const cx = Math.floor(r() * S), cy = 3 + Math.floor(r() * (S - 3)), w = 4 + Math.floor(r() * 5) + (cy > 30 ? 2 : 0), h = 3 + Math.floor(r() * 4), R = r() < 0.65 ? TF : TG, b = R === TF ? 3.4 : 2.4, a = r() * 6.28, n = 5 + Math.floor(r() * 2);
      const pts = []; for (let i = 0; i < n; i++) { const t = a + (i / n) * 6.28 + (r() - 0.5) * 0.6; pts.push([cx + Math.cos(t) * w / 2, cy + Math.sin(t) * h / 2]); }
      poly(im, pts.map(([x, y]) => [x + 1, y + 1]), (x, y) => lift(im, x, y, -1));
      poly(im, pts, (x, y, e) => P(im, x, y, idx(R, b + (e.up ? 1.4 : e.rt ? 0.8 : e.dn || e.lf ? -1 : 0)))); }
    pores(im, 0, 0, S, S, 213, 5);
    const T = field(214, S, 3, 5, 1);
    topRows(im, [(x) => idx(T(x, 0) > 0.2 ? TF : DT, T(x, 0) > 0.2 ? 5 : 4), (x) => idx(T(x, 0) > 0.2 ? TF : DT, T(x, 0) > 0.2 ? 4 : 3)]);
    return deepen(im, 28, 46);
  } },
];

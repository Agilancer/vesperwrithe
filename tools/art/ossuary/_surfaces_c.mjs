// The Ossuary Catacombs' surfaces, part C: the eight floors (roster in _surfaces_a.mjs). Each is the ground in section: row 0 is the
// walking line (lit, quiet, continuous), the game shows the top 32 rows, and the deeper rows sink a step so the top reads first.
import { mkI, P, G, rect, line, idx, hash, rng, lift, shade, field, blot, tufa, pores, pickBand, liftLine, boneEnd, longBone, vertebra, poly, glyph,
  tagSet, tagAt, gougeCluster, BI, TF, TG, DT, LM, CR, DP, OC, CP, HL, EA, FB, BN, RU, FS, PO, BW, BB, BC } from './_surfaces_kit.mjs';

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

  // 13. formae: floor graves cut in the rock under thin cover slabs, two tiers deep. Each slab is lit along its top (the walk), its
  // edge a worn band; under it the grave's dark cavity with long bones and a few vertebrae lying in it, tufa partitions between graves
  { k: 'os_floor_formae', title: 'Formae: floor graves under cover slabs, two tiers deep, bones in the cuts', kind: 'floor', paint() {
    const S = 128, im = mkI(S); tufa(im, 0, 0, S, S, 3, 151, { pores: 4, grey: 0.2 });
    for (let k = 0; k < 7; k++) liftLine(im, 56 + k * 10, 152 + k, { hi: 0, lo: -1 });
    const tier = (y0, ox, lit, sd) => { const sh = 4, cav = 17;
      for (let x = 0; x < S; x++) { const j = (x - ox + S * 4) % 42, joint = j === 0; for (let j2 = 0; j2 < sh; j2++) P(im, x, y0 + j2, idx(LM, joint && j2 > 0 ? 0 : (j2 === 0 ? lit : j2 === sh - 1 ? lit - 2 : lit - 1) + (j === 1 && j2 > 0 ? 0.6 : 0))); }
      for (let x = 0; x < S; x++) for (let j = 0; j < cav; j++) { const g = (x - ox + S * 4) % 42; if (g < 5) { P(im, x, y0 + sh + j, idx(TF, g === 4 ? 2 : g === 0 ? 3.8 : 3)); continue; } P(im, x, y0 + sh + j, idx(DP, j < 4 ? 0 : j > cav - 4 ? 2 : 1)); }
      for (let q = 0; q < 3; q++) { const gx = ox + q * 42 + 5, by = y0 + sh + cav - 3, R = q % 2 ? BB : BC;
        longBone(im, gx + 4, by, 16, 2, R, 2, { crown: false }); longBone(im, gx + 18, by - 2, 14, 2, R, 1.8, { crown: false });
        for (let v = 0; v < 3; v++) glyph(im, gx + 24 + v * 4, by - 1, ['ab.', 'aab'], { a: idx(R, 1.8), b: idx(R, 2.6) });
        boneEnd(im, gx + 6, by - 4, 5, 4, 'head', R, 1.8, q, { crown: false }); }
      for (let x = 0; x < S; x++) { P(im, x, y0 + sh + cav, idx(TF, 4)); P(im, x, y0 + sh + cav + 1, idx(TF, 2.6)); } };
    tier(0, 10, 3, 1); tier(27, 31, 2, 2);
    return deepen(im, 27, 56);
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

  // 15. knucklebone paving: the short bones of sheep (metapodials, 6 tall) set on end in lime like setts, three tight courses; their
  // worn knuckles make the walking line (one lit row, no joints across it), each bone lit on its east side, its knuckle a step paler,
  // the courses breaking joint; the lime bedding, then the packed fill
  { k: 'os_floor_knuckles', title: 'Knucklebone paving: one course of knuckle caps under a worn lit tread, lime bedding', kind: 'floor', paint() {
    const S = 64, im = mkI(S, DT, 1.6); tufa(im, 0, 16, S, S - 16, 2.6, 171, { pores: 6, grey: 0.4 });
    const CAP = { 6: ['.3445.', '233445', '233344', '223334', '222333', '122223', '.1111.'], 5: ['.344.', '23345', '23344', '22334', '22233', '12223', '.111.'] };
    for (let x = 0; x < S; x++) { for (let y = 1; y < 9; y++) P(im, x, y, idx(HL, 1)); for (let y = 9; y < 15; y++) P(im, x, y, idx(LM, hash(x >> 1, y, 172) < 0.25 ? 0 : 0.8)); P(im, x, 15, idx(DT, 0.6)); }
    let x = 0; [6, 5, 5, 6, 5, 6, 5, 5, 6, 5].forEach((w, k) => { const R = hash(k, 1, 173) < 0.3 ? BB : BI;
      CAP[w].forEach((row, j) => { for (let i = 0; i < w; i++) if (row[i] !== '.') P(im, x + i, 1 + j, idx(R, +row[i] - (hash(k, 2, 174) < 0.2 ? 0.6 : 0))); });
      x += w + 1; });
    topRows(im, [(x) => idx(BI, hash(x >> 2, 0, 175) < 0.3 ? 4 : 5)]);
    return deepen(im, 24, 42);
  } },

  // 16. opus signinum: a skim of lime pink with crushed tile, smooth along its lit top; lamp oil dripped and soaked down into it in dark
  // tongues; under the skim the bedding of broken roof tiles laid flat in courses, then rubble in mortar
  { k: 'os_floor_signinum', title: 'Opus signinum: grey lime matrix with angular tile chips, lamp oil soaked in', kind: 'floor', paint() {
    const S = 64, im = mkI(S, LM, 1), r = rng(181), F = field(182, S, 4, 5, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(LM, F(x, y) < -0.4 ? 0.4 : 1));
    pores(im, 0, 4, S, S - 4, 183, 10);
    for (let k = 0; k < 26; k++) { const x = Math.floor(r() * S), y = 4 + Math.floor(r() * (S - 6)); P(im, x, y, idx(LM, 2)); P(im, x + 1, y, idx(LM, 2)); P(im, x, y + 1, idx(LM, 1)); }   // lumps of unslaked lime
    const CH = [['ab', 'b.'], ['ab.', '.bb'], ['a.', 'bb'], ['aab'], ['ab', '.b'], ['.a', 'bb']];
    for (let k = 0; k < 70; k++) { const x = Math.floor(r() * S), y = 5 + Math.floor(r() * (S - 7)), g = CH[Math.floor(r() * CH.length)], hi = r() < 0.5;
      glyph(im, x, y, g, { a: idx(RU, hi ? 2 : 1.4), b: idx(RU, hi ? 1.4 : 1) }); }
    topRows(im, [() => idx(LM, 2.6), () => idx(LM, 2), () => idx(LM, 1)]);
    for (const [x, w, l] of [[10, 4, 7], [37, 5, 10], [55, 3, 5]]) { for (let i = 0; i < w; i++) { lift(im, x + i, 1, -1); lift(im, x + i, 2, -1); }      // the oil a lamp dripped: a stain on the walk,
      for (let j = 3; j < l; j++) lift(im, x + 1 + (j % 3 === 0 ? 1 : 0), j, -1); }                                                               // and a tongue soaked down into the matrix
    return deepen(im, 8, 26);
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

  // 18. the steps' mass: the hard grey crust the diggers left as their tread (granular, lapilli in it), lit along the top, then the
  // golden tufa below cut down in lifts, each lift's floor a step lower than the last where they lowered the gallery, the risers of
  // those old steps left in the section with their pick marks
  { k: 'os_floor_cut_lifts', title: 'Cut lifts: a grey hard-crust tread over tufa lowered in stepped lifts', kind: 'floor', paint() {
    const S = 64, im = mkI(S); tufa(im, 0, 10, S, S - 10, 3.1, 201, { pores: 4, grey: 0.1 });
    const lifts = [10, 22, 33, 45, 55];
    lifts.forEach((y0, k) => { const step = (k * 23 + 11) % S, rise = 2 + (k % 2);
      for (let x = 0; x < S; x++) { const y = y0 + (((x - step + S) % S) < 32 ? 0 : rise); lift(im, x, y, -2); lift(im, x, y + 1, 1); }
      for (const sx of [step, (step + 32) % S]) for (let j = 0; j <= rise; j++) { lift(im, sx, y0 + j, -1); lift(im, sx - 1, y0 + j, 1); }
      for (let q = 0; q < 3; q++) gougeCluster(im, Math.floor(hash(q, k, 202) * S), y0 + 3, k % 2 ? 1 : -1, 202 + k * 5 + q); });
    const F = field(203, S, 4, 5, 4);
    for (let y = 0; y < 10; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(TG, (F(x, y) > 0.3 ? 3 : 2.4) - (y > 6 ? 0.6 : 0)));
    const r = rng(204); for (let k = 0; k < 30; k++) { const x = Math.floor(r() * S), y = 2 + Math.floor(r() * 7), q = r(); if (q < 0.5) { P(im, x, y, idx(TG, 1)); P(im, x + 1, y, idx(TG, 1)); P(im, x, y + 1, idx(TG, 3)); } else { P(im, x, y, idx(LM, 2)); P(im, x + 1, y, idx(LM, 1)); } }
    topRows(im, [(x) => idx(TG, 4), () => idx(TG, 3)]);
    for (let x = 0; x < S; x++) { P(im, x, 9, idx(TG, 1)); }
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

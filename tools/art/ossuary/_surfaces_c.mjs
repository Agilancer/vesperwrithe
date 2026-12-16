// The Ossuary Catacombs' surfaces, part C: the eight floors (roster in _surfaces_a.mjs). Each is the ground in section: row 0 is the
// walking line (lit, quiet, continuous), the game shows the top 32 rows, and the deeper rows sink a step so the top reads first.
import { mkI, P, G, rect, line, idx, hash, rng, lift, shade, field, blot, tufa, pores, pickBand, liftLine, boneEnd, longBone, vertebra, poly, glyph,
  tagSet, tagAt, TF, TG, DT, LM, CR, DP, OC, CP, HL, EA, FB, BN, RU, FS, PO, BW, BB, BC } from './_surfaces_kit.mjs';

// the walking line: rows of tones laid across the top (fn(x) may vary a row), the top always opaque
const topRows = (im, tones) => tones.forEach((f, y) => { for (let x = 0; x < im.w; x++) P(im, x, y, f(x)); });
// the deeper rows of a floor set back a step (and another further down), so the lit top band reads first
// (and, as the Bone Yards' floors do, its last row takes the walking row's colours, so a deep run of it meets itself: the game shows
// only the top 32 rows, so that row is never seen)
const deepen = (im, y1 = 32, y2 = 48) => { shade(im, (x, y) => (y >= y2 ? -2 : y >= y1 ? -1 : 0)); for (let x = 0; x < im.w; x++) P(im, x, im.h - 1, G(im, x, 0)); return im; };

export const ITEMS = [
  // 12. worn tufa with a foot-channel: a lit lip, then the channel feet have worn smooth and dark along the gallery (long polished
  // streaks, no tool marks), a shadow at its foot, then the bedded rock with its laminae and the odd pick scar
  { k: 'os_floor_channel', title: 'Worn tufa floor: a polished lip over a foot-worn channel, bedded rock below', kind: 'floor', paint() {
    const S = 64, im = mkI(S); tufa(im, 0, 0, S, S, 3.2, 141, { pores: 4, grey: 0.18 });
    for (let k = 0; k < 6; k++) { const y0 = 12 + k * 9 + (k % 2); liftLine(im, y0, 142 + k, { hi: 0, lo: -1 }); }
    for (let k = 0; k < 4; k++) pickBand(im, 14 + k * 12, 8, k % 2 ? 1 : -1, 143 + k, { dark: false, every: 9 });
    const F = field(144, S, 3, 4, 1);
    topRows(im, [(x) => idx(TF, F(x, 0) > 0.5 ? 5 : 6), () => idx(TF, 5), (x) => idx(TF, 3.6), () => idx(TF, 3.4), (x) => idx(TF, 3.2), () => idx(TF, 3), () => idx(TF, 2.6), () => idx(TF, 1.6), () => idx(TF, 2.6)]);
    for (const [x, y, n] of [[3, 3, 9], [21, 4, 6], [38, 3, 12], [55, 5, 5], [12, 5, 4]]) for (let i = 0; i < n; i++) P(im, x + i, y, idx(TF, 4.6));   // the polish feet left
    for (const [x, n] of [[8, 3], [30, 2], [49, 4]]) for (let i = 0; i < n; i++) P(im, x + i, 1, idx(TF, 4));                                       // a chip off the lip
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
  { k: 'os_floor_bonemeal', title: 'Bone-meal floor: a pale dust crust over laminated sweepings with splinters', kind: 'floor', paint() {
    const S = 64, im = mkI(S), F = field(161, S, 4, 2, 6), W = field(162, S, 3, 3, 1);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const yy = y + W(x, 0) * 3, band = Math.floor(yy / 3) % 5, f = F(x, y);
      const c = band === 0 ? idx(FB, 2) : band === 1 ? idx(DT, 2 + (f > 0.3 ? 1 : 0)) : band === 2 ? idx(FB, f > 0.2 ? 2 : 1) : band === 3 ? idx(CR, f > 0.35 ? 1 : 0) : idx(FB, 1); P(im, x, y, c); }
    pores(im, 0, 4, S, S - 4, 163, 6);
    const r = rng(164); for (let k = 0; k < 26; k++) { const x = Math.floor(r() * S), y = 6 + Math.floor(r() * (S - 8)), q = r();
      if (q < 0.55) { const n = 3 + Math.floor(r() * 4); for (let i = 0; i < n; i++) P(im, x + i, y, idx(BW, i === n - 1 ? 4 : 3)); for (let i = 0; i < n; i++) lift(im, x + i, y + 1, -1); }   // a splinter, lying flat
      else if (q < 0.8) glyph(im, x, y, ['ab', 'cb'], { a: idx(BW, 3), b: idx(BW, 4), c: idx(BW, 2) });                                                      // a knuckle
      else glyph(im, x, y, ['.ab.', 'abbc'], { a: idx(BC, 2), b: idx(BC, 3), c: idx(BC, 4) }); }                                                             // a vertebra's body
    topRows(im, [(x) => idx(FB, W(x, 0) > 0.4 ? 3 : 3), (x) => idx(BN, 1), (x) => idx(FB, 2), (x) => idx(FB, W(x * 2, 0) > 0.2 ? 2 : 1)]);
    for (const [x, n] of [[6, 4], [27, 6], [46, 3]]) for (let i = 0; i < n; i++) P(im, x + i, 1, idx(FB, 3));
    return deepen(im, 28, 46);
  } },

  // 15. knucklebone paving: short bones set on end in lime like setts, tight; their worn ends make the walking line (one lit row, no
  // joints across it); each bone lit on its east side, the knuckles swelling at top and foot; a lime bedding, an older course under
  // it, then the packed fill
  { k: 'os_floor_knuckles', title: 'Knucklebone paving: short bones set on end in lime, worn ends the walk', kind: 'floor', paint() {
    const S = 64, im = mkI(S, DT, 1.6); tufa(im, 0, 28, S, S - 28, 2.6, 171, { pores: 6, grey: 0.4 });
    const course = (y0, h, b, sd, R0) => { for (let x = 0; x < S; x++) for (let j = 0; j < h; j++) P(im, x, y0 + j, idx(LM, 0.6));
      let x = 0; while (x < S) { const w = 3 + (hash(x, sd, 172) < 0.4 ? 1 : 0), ww = Math.min(w, S - x), R = hash(x, sd, 173) < 0.2 ? BB : R0, bb = b - (hash(x, sd, 174) < 0.15 ? 0.6 : 0);
        for (let j = 0; j < h; j++) { const knob = j < 2 || j >= h - 2; for (let i = 0; i < ww; i++) { let t = bb + (i === ww - 1 ? 1 : i === 0 ? -1 : 0) + (knob ? 0.4 : 0); if (j === h - 1) t -= 1; P(im, x + i, y0 + j, idx(R, t)); } }
        if (ww < S - x || true) P(im, x + ww, y0 + 3 + (x % 5), idx(LM, 0)); x += ww + 1; } };
    course(1, 12, 3, 1, BW); course(15, 11, 2.4, 2, BC);
    for (let x = 0; x < S; x++) { P(im, x, 13, idx(LM, 1)); P(im, x, 14, idx(LM, 0)); P(im, x, 26, idx(LM, 0)); P(im, x, 27, idx(DT, 0.6)); }
    topRows(im, [(x) => idx(BW, hash(x >> 2, 0, 175) < 0.3 ? 4 : 5)]);
    for (let x = 0; x < S; x++) if (G(im, x, 2) === idx(LM, 0.6)) P(im, x, 1, idx(BW, 3));                                                                   // the bones' worn shoulders meet under the walk
    return deepen(im, 28, 44);
  } },

  // 16. opus signinum: a skim of lime pink with crushed tile, smooth along its lit top; lamp oil dripped and soaked down into it in dark
  // tongues; under the skim the bedding of broken roof tiles laid flat in courses, then rubble in mortar
  { k: 'os_floor_signinum', title: 'Opus signinum: crushed tile in pink lime, lamp-oil soaked in, broken tiles under', kind: 'floor', paint() {
    const S = 64, im = mkI(S, LM, 1), r = rng(181);
    const F = field(182, S, 4, 4, 3); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(LM, F(x, y) > 0.3 ? 1.6 : 1));
    for (let k = 0; k < 70; k++) { const x = Math.floor(r() * S), y = 2 + Math.floor(r() * 9), w = 2 + Math.floor(r() * 2), R = r() < 0.5 ? RU : FS, b = R === RU ? 2 : 4;
      for (let i = 0; i < w; i++) { P(im, x + i, y, idx(R, b + (i === w - 1 ? 1 : 0))); if (r() < 0.6) P(im, x + i, y + 1, idx(R, b - 1)); } }
    for (let y = 12; y < 30; y += 4) { let x = Math.floor(hash(y, 1, 183) * 8) - 8; while (x < S) { const w = 7 + Math.floor(hash(x, y, 184) * 9), R = hash(x, y, 185) < 0.5 ? RU : FS, b = R === RU ? 1.6 : 3.4;
        for (let i = 0; i < w - 1; i++) for (let j = 0; j < 3; j++) P(im, x + i, y + j, idx(R, b + (j === 0 ? 1 : j === 2 ? -1 : 0) + (i === w - 2 ? 0.5 : 0)));
        x += w + 1 + Math.floor(hash(x, y, 186) * 2); } }
    for (let y = 30; y < S; y++) for (let x = 0; x < S; x++) if (hash(x >> 2, y >> 2, 187) < 0.35) P(im, x, y, idx(TF, 2.6 + (hash(x >> 2, y >> 2, 188) < 0.5 ? 0.6 : 0)));
    topRows(im, [(x) => idx(LM, 3), () => idx(LM, 2), (x) => idx(LM, F(x, 2) > 0 ? 2 : 1.6)]);
    for (const [x, w, h] of [[10, 5, 9], [37, 7, 14], [55, 4, 7]]) blot(im, x, 2 + h / 2, w / 2, h / 2, x, (px, py, e) => { lift(im, px, py, e < 0.6 ? -2 : -1); });   // the oil soaked in under a lamp
    for (const [x, w] of [[9, 4], [35, 6], [54, 3]]) for (let i = 0; i < w; i++) { P(im, x + i, 0, idx(LM, 1.6)); }                                        // its stain on the walk, a step down
    return deepen(im, 30, 46);
  } },

  // 17. a seep: water creeps out of the tufa and lies in a thin skin, level, one cool sheen row with broken reflections; under it the
  // rock is wet and dark, glints on the lips of its pores, the wet running down in streaks, a little calcite crusting at the lips
  { k: 'os_floor_seep', title: 'Seep floor: a thin level skin of water on wet dark tufa', kind: 'floor', paint() {
    const S = 64, im = mkI(S); tufa(im, 0, 0, S, S, 2.4, 191, { pores: 10, grey: 0.3 });
    for (let k = 0; k < 4; k++) liftLine(im, 12 + k * 13, 192 + k, { hi: 0, lo: -1 });
    const Fs = field(193, S, 4, 7, 2); for (let y = 3; y < S; y++) for (let x = 0; x < S; x++) if (Fs(x, y * 0.2) > 0.45) lift(im, x, y, -1);
    for (let y = 4; y < S; y++) for (let x = 0; x < S; x++) { const c = G(im, x, y), up = G(im, x, y - 1); if (c !== up && hash(x >> 1, y, 194) < 0.25 && y < 36) { P(im, x, y, idx(PO, 3)); } }
    for (const [x, y, n] of [[6, 6, 4], [33, 9, 5], [50, 5, 3], [20, 17, 4]]) for (let i = 0; i < n; i++) { P(im, x + i, y, idx(LM, 2)); P(im, x + i, y + 1, idx(LM, 0)); }
    const F = field(195, S, 3, 6, 1);
    topRows(im, [(x) => idx(PO, F(x, 0) > 0.55 ? 6 : 5), () => idx(PO, 3), (x) => idx(PO, 2)]);
    for (const [x, n] of [[4, 6], [24, 3], [40, 8], [57, 4]]) for (let i = 0; i < n; i++) P(im, x + i, 1, idx(PO, 4));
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
      pickBand(im, y0 + 2, 9, k % 2 ? 1 : -1, 202 + k, { dark: false, every: 7 }); });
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

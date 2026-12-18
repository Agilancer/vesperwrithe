// The Ossuary Catacombs' surfaces, part D: the six ceilings (roster in _surfaces_a.mjs). A ceiling is a soffit: its LAST row meets
// the passage's air and about the bottom 32 rows show; the light is still the upper right, so the underside itself lies in shadow
// and only an arris catches it. Moonlight only where a shaft lets it in, in thin bands; no warmth but soot from the lamps below.
import { Img, mkI, P, G, wrap, E, idx, hash, rng, lift, field, blot, tufa, pores, pickMark, pickBand, pickWall, liftLine, boneEnd, longBone, vertebra, marks, crack,
  tagSet, tagAt, rampOf, glyph, poly, gougeBand, gougeWall, scrawl, soot, skull, benchFace, darts, stroke, bedTufa, GB, HL, DT, FB, BI, TF, TG, LM, CR, DP, OC, CP, RU, PO, ST, MO, BW, BB, BC, EA } from './_surfaces_kit.mjs';

// a ceiling tiles upward too: its first row takes the soffit row's colours, so a deep run of it meets itself
const rebaseUp = (im) => { for (let x = 0; x < im.w; x++) P(im, x, 0, G(im, x, im.h - 1)); return im; };
// the soffit's edge: the arris a step lit in broken lengths, then the underside falling away into shadow (o.skip(x): leave a column)
function lip(im, seed, o = {}) {
  const S = im.w, H = im.h, F = field(seed, S, 3, 4, 1);
  for (let x = 0; x < S; x++) { if (o.skip && o.skip(x)) continue; if (F(x, 0) > -0.4) lift(im, x, H - 5, 1); lift(im, x, H - 3, -1); lift(im, x, H - 2, -1); lift(im, x, H - 1, -2); }
}
// widths w in mn..mx summing to S exactly (a course of blocks round the torus)
const fitRow = (S, seed, mn, mx) => { const w = []; let s = 0, k = 0; while (s < S) { let v = mn + Math.floor(hash(k++, 7, seed) * (mx - mn + 1)); const rest = S - s - v; if (rest < mn) v = S - s; w.push(v); s += v; } return w; };
// a long bone of the coffers, laid across (v false) or standing (v true): a 2 px shaft (its top / east side lit) between ends that
// swell into two round knuckles each (the classic bone), from a to a + len, its shaft on the line c (and c + 1)
const BEND = ['.23.', '2343', '.233', '.122', '1221', '.11.'];   // the left end, rows c-2..c+3 (digits: b-2+d)
function bone(im, a, c, len, v, R, b) {
  const put = (i, j, t) => { const x = v ? c + 1 - j : a + i, y = v ? a + i : c + j; P(im, x, y, idx(R, t)); tagSet(im, x, y, 3); };
  for (let i = 0; i < len; i++) { const e = i < 4 ? i : i >= len - 4 ? len - 1 - i : -1;
    if (e < 0) { put(i, 0, b + 0.6); put(i, 1, b - 1); continue; }
    BEND.forEach((row, r) => { const ch = row[e]; if (ch !== '.') put(i, r - 2, b - 2 + +ch + (i >= len - 4 && r < 2 ? 0.4 : 0)); }); }
}
// a finger bone 2 px thick from (x, y) along (dx, dy), its far knuckle lit (a rosette's petal)
function phalanx(im, x, y, dx, dy, len, R, b) {
  for (let k = 0; k < len; k++) { const px = Math.round(x + dx * k), py = Math.round(y + dy * k), t = b + (k === len - 1 ? 1 : k === 0 ? -0.6 : 0);
    P(im, px, py, idx(R, t)); P(im, px + (dy ? 1 : 0), py + (dy ? 0 : 1), idx(R, t - (dx && !dy ? 1 : 0.4))); tagSet(im, px, py, 3); }
}

// the knuckle at a rosette's heart (5 x 5): a round end lit upper right
function glyph2(im, x, y) { ['.334.', '33455', '23344', '22333', '.222.'].forEach((row, j) => { for (let i = 0; i < 5; i++) if (row[i] !== '.') P(im, x + i, y + j, idx(BI, +row[i])); }); }

export const ITEMS = [
  // 20. the plain barrel vault of a gallery, cut by pick from below: lifts of staggered gouge scallops (each dish's upper lip in
  // shadow, its lower lip lit) between soft ridges; the lamps' soot gathered under the soffit in soft clouds; a lit arris, then shadow
  { k: 'os_ceil_barrel', title: 'Barrel vault cut in tufa: lifts 26..38 px with staggered lips, strokes struck upward, lamp soot under the soffit', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S); benchFace(im, { b: 2.3, seed: 301, f: (x, y) => (y > 64 && y < 116 ? 0.6 : 0), ys: [12, 46, 72, 102], coarse: 1, dir0: 1, upward: true, pores: 4, jit: 2.2, lipo: { min: 40, max: 90, step: 3, gaps: 0.3 } });
    const F = field(304, S, 4, 3, 2), Fb = field(306, S, 5, 4, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x, y) * 0.9 + (y - 100) / 70; if (f > 0.8) lift(im, x, y, -2); else if (f > 0.3 || (f > 0 && Fb(x, y) > 0.25)) lift(im, x, y, -1); }
    lip(im, 305);
    return rebaseUp(im);
  } },

  // 21. a vault where the gallery widens: the web pick-cut in the tufa (the barrel's benches, strokes struck upward), carried on two
  // transverse ribs of warm grey peperino 10 and 9 px wide at an irregular pitch (122 and 134 px), each chamfered (a dark fillet and
  // chamfer on the west, the flat face, a lit chamfer east: never brighter than the lit tufa), built in voussoirs 9..13 px long,
  // throwing a shadow on the web west of it; between the ribs the web's soffit rises in a shallow arc over each bay, its hollow black
  { k: 'os_ceil_ribbed', title: 'Ribbed vault: chamfered peperino ribs at an irregular pitch (122, 134) under a pick-cut tufa web', kind: 'ceiling', paint() {
    const S = 256, im = mkI(S); benchFace(im, { b: 2.3, seed: 311, ys: [14, 50, 82, 120, 156, 190, 226], coarse: 3, dir0: 0, upward: true, pores: 4, jit: 2, lipo: { min: 50, max: 110, step: 3, gaps: 0.3 } });
    const Fs = field(314, S, 4, 3, 2); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (Fs(x, y) * 0.8 + (y - 190) / 60 > 0.4) lift(im, x, y, -1);
    const RIBS = [[40, 10], [162, 9]], onRib = (x) => RIBS.findIndex(([rx, w]) => { const u = wrap(x - rx, S); return u < w; });
    // the bays: the web's soffit arcs up between the ribs; under the arc the hollow of the bay, black
    for (let x = 0; x < S; x++) { if (onRib(x) >= 0) continue; let a = -1, w = 0; for (const [rx, rw] of RIBS) { const u = wrap(x - (rx + rw), S); const span = wrap((RIBS[(RIBS.findIndex((q) => q[0] === rx) + 1) % 2][0]) - (rx + rw), S); if (u < span) { a = u; w = span; } }
      const yb = S - 8 - Math.round(9 * Math.sin((Math.PI * (a + 0.5)) / w)); lift(im, x, yb - 1, -1); P(im, x, yb, idx(TF, 1.4)); for (let y = yb + 1; y < S; y++) P(im, x, y, idx(DP, y < yb + 3 ? 1 : y > S - 3 ? 0.4 : 0.7)); }
    // the ribs, voussoir by voussoir
    for (const [rx, w] of RIBS) { for (let y = 0; y < S - 4; y++) for (let i = 1; i <= 4; i++) lift(im, rx - i, y, i < 3 ? -2 : -1);           // its shadow on the web, west
      let y = 0, k = 0; while (y < S) { const h = Math.min(S - y, 9 + Math.floor(hash(k, rx, 315) * 5)), tone = hash(k, rx, 316) < 0.35 ? -0.5 : 0;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c;
          if (i === 0) c = idx(HL, 1); else if (i === 1) c = idx(DT, 1); else if (i === 2) c = idx(DT, 2); else if (i === w - 2) c = idx(TG, 2); else if (i === w - 1) c = hash(i >> 1, y + j, 317) < 0.6 ? idx(TF, 4) : idx(TG, 2);
          else c = tone < 0 ? idx(GB, 0) : (i === 3 ? idx(DT, 3) : idx(TG, 1));
          if (j === 0 && i > 0) c = i >= w - 2 ? idx(TG, 1) : idx(HL, 1); if (j === 1 && i > 2 && i < w - 2 && hash(i, y, 318) < 0.5) c = idx(DT, 2);
          P(im, rx + i, y + j, c); tagSet(im, rx + i, y + j, 2); }
        if (hash(k, rx, 319) < 0.4) { const px = rx + 3 + Math.floor(hash(k, rx, 320) * (w - 6)), py = y + 3 + Math.floor(hash(k, rx, 321) * (h - 5)); P(im, px, py, idx(HL, 2)); P(im, px + 1, py, idx(HL, 2)); P(im, px, py + 1, idx(GB, 0)); }
        y += h; k++; }
      for (let i = 0; i < w; i++) { P(im, rx + i, S - 2, idx(HL, i < 2 ? 1 : 2)); P(im, rx + i, S - 1, idx(HL, 1)); } }
    return rebaseUp(im);
  } },

  // 22. a ceiling blackened by centuries of lamps: the barrel's tufa under a skin of soot that thickens toward the soffit, clouded
  // where the smoke pooled, the benches' lips still catching a little light through it; over where lamps hung (three places, three
  // sizes, no pitch) the soot licks up in tongues. No marks in it: the pilgrims' smoked names are a decal.
  { k: 'os_ceil_smoke', title: 'Smoke-black ceiling: soot thickening to the soffit over tufa benches, licks over the old lamps', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S); benchFace(im, { b: 3.1, seed: 321, ys: [4, 34, 64, 96], coarse: 1, dir0: 1, upward: true, pores: 4, jit: 2.4, lipo: { min: 40, max: 96, step: 3, gaps: 0.3 } });
    const F = field(324, S, 4, 3, 2), Fc = field(325, S, 5, 5, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x, y) * 0.7 + Fc(x, y) * 0.3 + (y - 60) / 70; lift(im, x, y, f > 0.95 ? -3 : f > 0.4 ? -2 : -1); }
    const Ft = field(326, S, 5, 8, 3);
    for (const [hx, n, w] of [[22, 22, 0.55], [71, 14, 0.4], [104, 28, 0.6]]) for (let j = 0; j < n; j++) { const hw = 2 + j * w; for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) { const e = Math.abs(i) / hw;
      if (e < 1 && Ft(hx + i, S - 6 - j) > -0.35 + e * 0.6 + j / (n * 1.4)) lift(im, hx + i, S - 6 - j, -1); } }
    lip(im, 327);
    return rebaseUp(im);
  } },

  // 23. the soffit round a lucernarium (the shaft's mouth is a piece of its own, set once): the barrel's tufa worked in benches, but
  // weathered by what comes down the shaft: rain-washed grey in broad tongues, the lips crusted with lime where the water ran along
  // them (pale 2..3 px nodules, short drip-stones under them), the hollows dark and wet. No soot: the air moves here.
  { k: 'os_ceil_lucernarium', title: 'Tufa soffit by a light-shaft: rain-washed grey tongues, lime-crusted lips with drip-stones, wet hollows', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S), r = benchFace(im, { b: 2.3, seed: 331, ys: [8, 40, 66, 98], coarse: 2, dir0: 0, upward: true, pores: 6, jit: 2.4, lipo: { min: 44, max: 96, step: 3, gaps: 0.25 } });
    const Fw = field(334, S, 4, 4, 2), Fg = field(336, S, 5, 6, 5);
    // rain-washed tongues: the tufa leached grey (its own tones moved onto fleshC), falling from the upper lips
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = Fw(x, y * 0.4) + Fg(x, y) * 0.25; if (f > 0.25) { const e = rampOf(G(im, x, y)); if (e && e[0] === TF) P(im, x, y, idx(TG, e[1] - 0.8)); } else if (f < -0.5) lift(im, x, y, -1); }
    // lime crust along the lips, and drip-stones under the crust
    r.lips.forEach((L, k) => L.segs.forEach((sg, q) => { for (let u = 2; u < sg.len - 2; u++) { const x = sg.x0 + u, y = L.y + sg.dy, h = hash(x >> 1, k * 7 + q, 337); if (h > 0.55) continue;
      P(im, x, y - 1, idx(TG, h < 0.2 ? 3 : 2.4)); if (h < 0.3) P(im, x, y - 2, idx(TG, 2.4));
      if (h < 0.09) { P(im, x, y, idx(TG, 2.4)); P(im, x, y + 1, idx(TG, 1.6)); if (h < 0.04) P(im, x, y + 2, idx(TG, 1.4)); } } }));
    lip(im, 335);
    return rebaseUp(im);
  } },

  // 24. a painted vault of the old cubicula: one continuous skin of plaster, flaking to the tufa in islands (each a ragged hole with
  // its broken edge lit and its shadow under it); the blue ground survives in two zones, elsewhere faded to the grey of the lime;
  // ochre stars 5 and 7 px on a loose 24..26 px grid, two in five lost; an ochre band where the vault springs
  { k: 'os_ceil_stars', title: 'Starry vault: continuous plaster flaking to tufa in islands, blue in two zones, ochre stars on a loose grid', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S); bedTufa(im, 2.3, 341, { pores: 6 });
    const Fh = field(342, S, 5, 4, 4), Fk = field(343, S, 6, 9, 9), Fb = field(344, S, 3, 2, 2), Ft = field(345, S, 5, 5, 5);
    const hole = (x, y) => Fh(x, y) + Fk(x, y) * 0.35 > 0.42, blue = (x, y) => Fb(x, y) + Fk(x + 50, y) * 0.35 > 0.25;
    const on = (x, y) => !hole(x, y);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (!on(x, y)) { if (on(x, y - 1) || on(x + 1, y - 1)) lift(im, x, y, -1); continue; }
      const t = Ft(x, y); let c = blue(x, y) ? (t > 0.3 ? DP[4] : t < -0.4 ? E.sky[4] : DP[3]) : (t > 0.45 ? idx(CR, 0) : idx(LM, 0));
      if (!on(x, y - 1) || !on(x + 1, y)) c = blue(x, y) ? DP[4] : idx(CR, 1); else if (!on(x, y + 1) || !on(x - 1, y)) c = blue(x, y) ? DP[2] : idx(HL, 2);
      P(im, x, y, c); }
    const BIG = ['...a...', '...a...', '..aba..', 'aabcbaa', '..aba..', '...a...', '...a...'], SMALL = ['..a..', '.aba.', 'abcba', '.aba.', '..a..'];
    const star = (g, x, y) => g.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i], px = x + i, py = y + j; if (ch === '.' || !on(px, py) || !on(px, py + 1)) continue; P(im, px, py, ch === 'a' ? idx(OC, 2) : idx(OC, 3)); } });
    for (let gy = 0; gy < 5; gy++) for (let gx = 0; gx < 5; gx++) { if (hash(gx, gy, 346) < 0.4) continue; const x = Math.round(gx * 25.6 + (gy % 2) * 12 + (hash(gx, gy, 347) - 0.5) * 8), y = Math.round(gy * 25.6 + (hash(gx, gy, 348) - 0.5) * 8);
      if (y > S - 26 && y < S - 4) continue; star(hash(gx, gy, 349) < 0.45 ? BIG : SMALL, x, y); }
    for (let x = 0; x < S; x++) for (const [y, c] of [[S - 15, idx(OC, 2)], [S - 14, idx(OC, 1)], [S - 13, idx(OC, 1)], [S - 12, idx(DT, 2)]]) if (on(x, y)) P(im, x, y, c);
    lip(im, 347);
    return rebaseUp(im);
  } },

  // 25. a coffered vault of the brethren's chapel: tufa beams 8 px wide in a moulded grid sink four coffers (52..60 px) a step at a
  // time, each panel deep plum dark with soot, and in each a different rosette laid in bone: a wreath of vertebrae, a lozenge of four
  // shin bones, two long bones crossed, a whorl of ribs with two lost (their iron pins left). In a sunk coffer the fascias turned to
  // the light (west and foot) are lit, the others in shadow. Every beam, the one on the tile edge too, is the same plain soffit
  // between its two fascias, so the grid has no seam.
  { k: 'os_ceil_bone_coffers', title: 'Coffered vault: four sunk coffers in moulded tufa beams, a different bone rosette in each', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S); bedTufa(im, 2.6, 351, { pores: 4 });
    const XS = [[4, 52], [64, 60]], YS = [[8, 60], [76, 52]];                                        // coffers: [start, size] across and down (a beam centred on x 0)
    const inC = (v, L) => L.some(([a, n]) => v >= a && v < a + n);
    // the beams: a plain tufa soffit, worn in blocks; their arrises are the coffers' fascias either side (the edge beam is painted
    // exactly as the inner one: no line of its own)
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (inC(x, XS) && inC(y, YS)) continue; P(im, x, y, idx(TF, 3 + (hash(x >> 2, y >> 2, 352) < 0.3 ? -0.6 : 0))); }
    pores(im, 0, 0, S, S, 353, 5);
    // each coffer: two fascias (2 px each) stepping in, then the black panel
    const rose = [];
    for (const [cx0, cw] of XS) for (const [cy0, ch] of YS) { rose.push([cx0 + cw / 2, cy0 + ch / 2 + (cy0 > 70 ? 2 : 0), rose.length]);
      for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) { const x = cx0 + i, y = cy0 + j, e = Math.min(i, j, cw - 1 - i, ch - 1 - j); if (e >= 5) continue;
        const side = e === j ? 'top' : e === i ? 'west' : e === ch - 1 - j ? 'foot' : 'east', lit = side === 'west' || side === 'foot', step = e < 2 ? 0 : e < 4 ? 1 : 2;
        P(im, x, y, step === 2 ? HL[1] : idx(TF, (lit ? 3.4 : 1.4) - step * 0.9 + (e % 2 ? -0.3 : 0))); }
      const F = field(354 + cx0 + cy0, S, 4, 4, 4);                                                    // the panel: deep plum, sooted darker in patches
      for (let j = 5; j < ch - 5; j++) for (let i = 5; i < cw - 5; i++) P(im, cx0 + i, cy0 + j, F(cx0 + i, cy0 + j) > 0.35 ? EA[1] : HL[1]);
      for (let i = 5; i < cw - 5; i++) P(im, cx0 + i, cy0 + 5, HL[0]); for (let j = 5; j < ch - 5; j++) P(im, cx0 + cw - 6, cy0 + j, HL[0]); }
    const R = BI, sh = (x, y) => { if (!tagAt(im, x, y)) { const c = G(im, x, y); if (c === HL[1] || c === EA[1]) P(im, x, y, HL[0]); } };
    const put = (x, y, t) => { P(im, x, y, idx(R, t)); tagSet(im, x, y, 3); };
    const VB = ['c.ab.d', 'cabbbd', '.ebbf.', '..ef..'];
    const vert = (x, y, b = 3) => { glyph(im, x, y, VB, { a: idx(R, b + 1), b: idx(R, b), c: idx(R, b - 1), d: idx(R, b + 0.6), e: idx(R, b - 1.4), f: idx(R, b - 0.6) }); VB.forEach((row, j) => { for (let i = 0; i < 6; i++) if (row[i] !== '.') tagSet(im, x + i, y + j, 3); }); };
    const knob = (x, y) => { glyph2(im, x, y); for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) if (!(j === 0 || j === 4) || (i > 0 && i < 4)) tagSet(im, x + i, y + j, 3); };
    const shin = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let k = 0; k <= n; k++) { const x = Math.round(x0 + (x1 - x0) * k / n), y = Math.round(y0 + (y1 - y0) * k / n);
      put(x, y - 1, 3.8); put(x, y, 3); put(x, y + 1, 1.8); } };
    for (const [cx, cy, q] of rose) { const X = Math.round(cx), Y = Math.round(cy);
      if (q === 0) { for (let k = 0; k < 12; k++) { const a = (k / 12) * 6.2832 - 1.57; vert(Math.round(X - 3 + Math.cos(a) * 14), Math.round(Y - 2 + Math.sin(a) * 13), 3 - (Math.sin(a) > 0.5 ? 0.5 : 0) + (Math.cos(a) > 0.5 ? 0.3 : 0)); }
        glyph(im, X - 3, Y - 3, ['.abbc.', 'abbbbc', 'akbbkc', '.abbc.', '.akkc.', '..ac..'], { a: idx(R, 2.2), b: idx(R, 3.2), c: idx(R, 4), k: idx(R, 0) }); }
      else if (q === 1) { const r = 14; shin(X, Y - r, X + r, Y); shin(X + r, Y, X, Y + r); shin(X, Y + r, X - r, Y); shin(X - r, Y, X, Y - r); for (const [dx, dy] of [[0, -r], [r, 0], [0, r], [-r, 0], [0, 0]]) knob(X + dx - 2, Y + dy - 2);
        for (const [dx, dy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) for (let k = 4; k < 8; k++) { put(X + dx * k, Y + dy * k, k === 7 ? 3.6 : 2.8); } }
      else if (q === 2) {                                                                              // two long bones crossed: a 3 px shaft, two knuckles at each end
        const bone = (x0, y0, x1, y1, under) => { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux, litW = nx * 0.6 - ny * 0.8 > 0 ? 1 : -1;
          for (let y = Math.min(y0, y1) - 4; y <= Math.max(y0, y1) + 4; y++) for (let x = Math.min(x0, x1) - 4; x <= Math.max(x0, x1) + 4; x++) {
            const rx = x + 0.5 - x0, ry = y + 0.5 - y0, t = rx * ux + ry * uy, w = rx * nx + ry * ny; if (t < -1 || t > L + 1) continue;
            const lobe = [2, L - 2].some((tc) => [-1.9, 1.9].some((wc) => Math.hypot(t - tc, w - wc) < 2.1)), shaft = t > 2 && t < L - 2 && Math.abs(w) < 1.5 + (Math.min(t, L - t) < 6 ? 0.5 : 0);
            if (!lobe && !shaft) { if (!under && Math.abs(w) < 2.6 && w * litW < 0 && t > 3 && t < L - 3 && tagAt(im, x, y) === 3) put(x, y, 1); continue; }   // its shadow on the bone under it
            const s = w * litW, rim = lobe ? [2, L - 2].some((tc) => [-1.9, 1.9].some((wc) => Math.hypot(t - tc, w - wc) > 1.1 && Math.hypot(t - tc, w - wc) < 2.1)) && Math.abs(w) > 1 : Math.abs(w) > 0.8;
            put(x, y, !rim ? 3 : s > 0 ? 3.8 : 1.8); } };
        bone(X - 17, Y + 17, X + 17, Y - 17, true); bone(X - 17, Y - 17, X + 17, Y + 17, false); }
      else { for (let k = 0; k < 6; k++) { const a0 = (k / 6) * 6.2832 + 0.3;
          if (k === 1 || k === 4) { const px = Math.round(X + Math.cos(a0 + 0.4) * 10), py = Math.round(Y + Math.sin(a0 + 0.4) * 10); P(im, px, py, idx(RU, 1)); P(im, px + 1, py, idx(RU, 0.4)); P(im, px, py + 1, idx(RU, 0.4)); continue; }
          for (let st = 0; st < 22; st++) { const a = a0 + st * 0.055, rr = 4 + st * 0.55, x = Math.round(X + Math.cos(a) * rr), y = Math.round(Y + Math.sin(a) * rr), nx = Math.cos(a), ny = Math.sin(a), outer = nx - ny > 0;
            put(x, y, st > 19 ? 3.8 : 3.2); put(x + Math.round(nx), y + Math.round(ny), outer ? 2.6 : 1.8); } }
        knob(X - 2, Y - 2); } }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (tagAt(im, x + 1, y - 1) === 3 && !tagAt(im, x, y)) sh(x, y);
    lip(im, 354);
    return rebaseUp(im);
  } },
];

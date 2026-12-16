// The Ossuary Catacombs' surfaces, part D: the six ceilings (roster in _surfaces_a.mjs). A ceiling is a soffit: its LAST row meets
// the passage's air and about the bottom 32 rows show; the light is still the upper right, so the underside itself lies in shadow
// and only an arris catches it. Moonlight only where a shaft lets it in, in thin bands; no warmth but soot from the lamps below.
import { Img, mkI, P, G, idx, hash, rng, lift, field, blot, tufa, pores, pickMark, pickBand, pickWall, liftLine, boneEnd, longBone, vertebra, marks,
  tagSet, tagAt, rampOf, TF, TG, LM, CR, DP, OC, CP, RU, PO, ST, MO, BW, BB, BC } from './_surfaces_kit.mjs';

// a ceiling tiles upward too: its first row takes the soffit row's colours, so a deep run of it meets itself
const rebaseUp = (im) => { for (let x = 0; x < im.w; x++) P(im, x, 0, G(im, x, im.h - 1)); return im; };
// the soffit's edge: the arris a step lit in broken lengths, then the underside falling away into shadow (o.skip(x): leave a column)
function lip(im, seed, o = {}) {
  const S = im.w, H = im.h, F = field(seed, S, 3, 4, 1);
  for (let x = 0; x < S; x++) { if (o.skip && o.skip(x)) continue; if (F(x, 0) > -0.4) lift(im, x, H - 5, 1); lift(im, x, H - 3, -1); lift(im, x, H - 2, -1); lift(im, x, H - 1, -2); }
}
// widths w in mn..mx summing to S exactly (a course of blocks round the torus)
const fitRow = (S, seed, mn, mx) => { const w = []; let s = 0, k = 0; while (s < S) { let v = mn + Math.floor(hash(k++, 7, seed) * (mx - mn + 1)); const rest = S - s - v; if (rest < mn) v = S - s; w.push(v); s += v; } return w; };
// a long bone of the coffers, laid across (v false) or standing (v true): a shaft 3 px thick swelling to knobbed ends 5 px thick, the
// far end split into two lobes by a dark notch; lit along its top (laid) or east side (standing), its underside / west side a step
// down; centred on the line c, from a to a + len
function bone(im, a, c, len, v, R, b) {
  for (let i = 0; i < len; i++) { const knob = i < 2 || i >= len - 2, h = knob ? 2 : 1;
    for (let j = -h; j <= h; j++) { let t = b + (j === (v ? h : -h) ? 1 : j === (v ? -h : h) ? -1 : 0); if (i === len - 1 || i === 0) t -= 0.6; if (knob && j === (v ? h : -h)) t += 0.4;
      if ((i === 0 || i === len - 1) && j === 0) t = 0.2;   // the notch between the lobes
      const x = v ? c + j : a + i, y = v ? a + i : c + j; P(im, x, y, idx(R, t)); tagSet(im, x, y, 3); } }
}
// a finger bone 2 px thick from (x, y) along (dx, dy), its far knuckle lit (a rosette's petal)
function phalanx(im, x, y, dx, dy, len, R, b) {
  for (let k = 0; k < len; k++) { const px = Math.round(x + dx * k), py = Math.round(y + dy * k), t = b + (k === len - 1 ? 1 : k === 0 ? -0.6 : 0);
    P(im, px, py, idx(R, t)); P(im, px + (dy ? 1 : 0), py + (dy ? 0 : 1), idx(R, t - (dx && !dy ? 1 : 0.4))); tagSet(im, px, py, 3); }
}

export const ITEMS = [
  // 20. the plain barrel vault of a gallery, cut by pick from below: the marks fan upward from where each blow was struck, ridge by
  // ridge as the diggers worked up; the lamps' soot gathered under the soffit in soft clouds; a lit arris, then the underside's shadow
  { k: 'os_ceil_barrel', title: 'Barrel vault cut in tufa: pick marks fanning up, lamp soot gathered under the soffit', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S); tufa(im, 0, 0, S, S, 2.8, 301, { pores: 4, grey: 0.22 });
    const r = rng(303);
    for (let band = 0; band < 5; band++) { const y0 = 2 + band * 12; liftLine(im, y0, 302 + band, { hi: 1, lo: -1 });
      for (let c = 0; c < 4; c++) { const cx = c * 16 + (band % 2) * 8 + Math.floor(r() * 3);
        for (let k = -2; k <= 2; k++) { if (k && r() < 0.3) continue; pickMark(im, cx + k * 2, y0 + 10, 5 + Math.floor(r() * 3), k * 0.55, -1, -2, (r() - 0.5) * 0.8); } } }
    const F = field(304, S, 4, 3, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x, y) * 0.9 + (y - 34) / 40; if (f > 0.55) lift(im, x, y, -2); else if (f > 0.05) lift(im, x, y, -1); }
    lip(im, 305);
    return rebaseUp(im);
  } },

  // 21. a built vault where the gallery widens: ribs of grey peperino every 32, each a roll moulding between two dark fillets with
  // its voussoir joints every 8 (staggered from the web's), casting its shadow to the west; the web between them dressed golden tufa
  // in 8 px courses of blocks 10..16 long; the ribs drop a few px below the web's soffit, its recess black between them
  { k: 'os_ceil_ribbed', title: 'Ribbed vault: grey roll-moulded ribs every 32 on a web of coursed tufa blocks', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S, TF, 3);
    for (let c = 0; c < 8; c++) { const y0 = c * 8, ws = fitRow(S, 311 + c * 13, 10, 16); let x0 = Math.floor(hash(c, 2, 311) * 16);
      ws.forEach((w, k) => { const q = hash(k, c, 312), grey = q < 0.16, t0 = 2.6 + (q > 0.7 ? 0.5 : q < 0.38 ? -0.4 : 0);
        for (let j = 0; j < 8; j++) for (let i = 0; i < w; i++) { if (j === 7 || i === 0) { P(im, x0 + i, y0 + j, idx(TF, 1.2)); continue; }
          let t = t0; if (j === 0) t += 0.8; else if (j === 6) t -= 0.7; if (i === w - 1) t += 0.5; else if (i === 1) t -= 0.4;
          P(im, x0 + i, y0 + j, grey ? idx(TG, t - 0.9) : idx(TF, t)); }
        x0 += w; });
      pores(im, 0, y0, S, 6, 313 + c, 4); }
    const Fs = field(314, S, 4, 3, 2);
    for (let y = 36; y < S; y++) for (let x = 0; x < S; x++) if (Fs(x, y) + (y - 36) / 30 > 0.45) lift(im, x, y, -1);   // the lamps' soot on the web
    const prof = [0.4, 1.2, 1.7, 1, 1.9, 2.7, 2.1, 0.5, 1.7, 2.3];   // fillet, chamfer, roll (lit east), fillet, chamfer lit east
    for (const rx of [10, 42]) {
      for (let y = 0; y < S - 4; y++) { lift(im, rx - 1, y, -2); lift(im, rx - 2, y, -1); }   // its shadow cast west on the web
      for (let y = 0; y < S; y++) { const v = Math.floor((y + 4) / 8), j = (y + 4) % 8, q = hash(v, rx, 315), d = q < 0.3 ? -0.3 : q > 0.7 ? 0.3 : 0;
        prof.forEach((t, i) => { let tt = t + d; if (j === 7 && i > 0 && i < 9 && i !== 3 && i !== 7) tt -= 0.9; else if (j === 0 && (i === 5 || i === 9)) tt += 0.4; if (y >= S - 2) tt -= y === S - 1 ? 1.2 : 0.5;
          P(im, rx + i, y, idx(TG, tt)); tagSet(im, rx + i, y, 2); }); } }
    for (let x = 0; x < S; x++) if (tagAt(im, x, S - 1) !== 2) { lift(im, x, S - 6, 1); [0.9, 0.6, 0.3, 0].forEach((t, j) => P(im, x, S - 4 + j, idx(DP, t))); }   // the web's soffit, its recess black
    return rebaseUp(im);
  } },

  // 22. a ceiling blackened by centuries of lamps, where pilgrims reached up with candles and wrote in smoke: tall spindly lettering
  // (never a word) and a cross, in the one band they could reach, a step clearer where their sleeves wiped it; iron lamp-hooks gone,
  // their holes ringed with rust
  { k: 'os_ceil_smoke', title: 'Smoke-black ceiling: pilgrims\' candle-smoke writing and a cross, rusted hook holes', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S); tufa(im, 0, 0, S, S, 3, 321, { pores: 4, grey: 0.25 });
    pickBand(im, 6, 10, 1, 322, { dark: false, every: 7 }); pickBand(im, 20, 10, -1, 323, { dark: false, every: 8 });
    const F = field(324, S, 4, 3, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const band = y >= 34 && y <= 57, f = F(x, y) * 0.8 + (band ? -0.55 : 0.5); lift(im, x, y, f > 0.2 ? -2 : -1); }
    // the smoke writing: incised-mark glyphs drawn twice as tall, in soot
    const M = new Img(S, S), smoke = (x, y0, w, n, seed, worn) => { M.d.fill(0); marks(M, x, 0, w, n, 1, undefined, seed, { lh: 4, worn });
      for (let i = 0; i < S * S; i++) if (M.d[i] === 1) { const mx = i % S, my = Math.floor(i / S); lift(im, mx, y0 + my * 2, -2); lift(im, mx, y0 + my * 2 + 1, -2); } };
    smoke(3, 36, 36, 2, 325, 0.1); smoke(26, 51, 28, 1, 326, 0.25);
    for (let j = 0; j < 13; j++) { lift(im, 49, 37 + j, -2); if (j > 9) lift(im, 50, 37 + j, -1); }   // the cross, the candle dragged down its stem
    for (let i = -4; i <= 4; i++) lift(im, 49 + i, 40 + (Math.abs(i) === 4 ? 1 : 0), -2);
    for (const [hx, hy] of [[14, 54], [58, 42]]) {
      blot(im, hx + 0.5, hy + 1, 2.6, 2.2, hx, (x, y, e) => { if (e > 0.45) P(im, x, y, idx(RU, e < 0.75 ? 1 : 0.6)); }, 0.1);
      P(im, hx, hy, DP[0]); P(im, hx + 1, hy, DP[0]); P(im, hx, hy + 1, DP[0]); P(im, hx + 1, hy + 1, idx(RU, 2)); }
    lip(im, 327);
    return rebaseUp(im);
  } },

  // 23. a lucernarium: a light-shaft cut up through the rock to the world above. Its far wall deep up the shaft, its west wall's
  // face turned to the light, its east wall black; moonlight falls down it in three thin bands (no glow, no pool); at its mouth the
  // rock is splayed back; round it the gallery's pick-cut ceiling
  { k: 'os_ceil_lucernarium', title: 'Lucernarium: a light-shaft up through the tufa, moonlight falling in thin bands', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S); pickWall(im, 2.6, 331, [12, 16, 11, 15, 13, 17, 12, 14, 14], { every: 6 });
    const F = field(334, S, 4, 3, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (F(x, y) + (y - 80) / 60 > 0.35) lift(im, x, y, -1);
    const x0 = 50, x1 = 78, Fb = field(332, S, 4, 2, 6), r = rng(333), mouth = (y) => (y < S - 12 ? 0 : Math.min(4, 1 + Math.floor((y - (S - 12)) / 3)));
    for (let y = 0; y < S; y++) { const m = mouth(y);
      for (let x = x0 - m; x < x1 + m; x++) { const i = x - x0; let c;
        if (i < 3) c = idx(TF, (i < 0 ? 4.6 : [3.2, 4, 4.6][i]) + (Fb(x, y) > 0.4 ? 0.6 : 0));   // the west wall's face, to the light
        else if (i >= 24) c = idx(DP, i >= 27 ? 0 : [1, 0.6, 0.3][i - 24]);                  // the east wall's face, black
        else c = idx(TF, 1.2 + (Fb(x, y) > 0.3 ? 0.8 : Fb(x, y) < -0.4 ? -0.6 : 0));          // the far wall, deep up the shaft
        P(im, x, y, c); } }
    for (let y = 2; y < S - 8; y += 6 + Math.floor(r() * 4)) pickMark(im, x0 + 5 + Math.floor(r() * 16), y, 4, (r() - 0.5) * 0.6, 1, -1);   // the far wall's own pick work
    // the moonlight: two bands falling down the far wall, the rock's own tones turned cold (moon at the core, marble round it)
    const MB = [DP[1], ST[2], ST[3], ST[4], MO[0]];
    for (const [bx, w] of [[x0 + 7, 6], [x0 + 17, 3]]) for (let y = 0; y < S; y++) for (let i = 0; i < w; i++) { const x = bx + i, core = w === 6 ? i === 2 || i === 3 : i === 1, e = rampOf(G(im, x, y));
      const t = (e ? e[1] : 2) + (core ? 2 : 1) - (w === 3 ? 1 : 0); P(im, x, y, core && w === 6 && Fb(x, y * 0.5) > -0.5 ? MO[0] : MB[Math.max(0, Math.min(4, t))]); }
    lip(im, 335, { skip: (x) => x >= x0 - 4 && x < x1 + 4 });
    return rebaseUp(im);
  } },

  // 24. a painted vault of the old cubicula: night-blue plaster sown with ochre stars on a quincunx, faded and flaking back to the
  // tufa in patches (the broken plaster's edge pale), a red border band with an ochre line where the vault springs
  { k: 'os_ceil_stars', title: 'Painted starry vault: faded ochre stars on night-blue plaster, flaking to tufa, red border', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S), F = field(341, S, 4, 3, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, F(x, y) > 0.35 ? idx(PO, 2) : F(x, y) < -0.4 ? idx(ST, 1) : idx(ST, 2));
    const BIG = ['...a...', '.a.a.a.', '..aba..', 'aabcbaa', '..aba..', '.a.a.a.', '...a...'], SMALL = ['.a.', 'aca', '.a.'];
    const star = (g, x, y, s) => g.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.') continue; if (ch === 'a' && hash(i + x, j + y, s) < 0.22) continue;
      P(im, x + i, y + j, ch === 'a' ? idx(OC, 2) : ch === 'b' ? idx(OC, 2.6) : idx(OC, 3)); } });
    for (const [x, y] of [[5, 2], [37, 2], [21, 18], [53, 18], [5, 34], [37, 34]]) star(BIG, x, y, 342);
    for (const [x, y] of [[23, 7], [55, 7], [7, 23], [39, 23], [23, 39], [55, 39], [7, 47], [39, 47]]) star(SMALL, x, y, 343);
    for (let x = 0; x < S; x++) { P(im, x, 53, idx(OC, 1.6)); for (let j = 56; j < 60; j++) P(im, x, j, idx(CP, j === 56 ? 2 : F(x, j) > 0.2 ? 1.6 : 1.2)); P(im, x, 60, idx(ST, 1)); }
    const Fk = field(344, S, 5, 4, 4), off = (x, y) => Fk(x, y) > 0.5;
    for (let y = 0; y < S - 4; y++) for (let x = 0; x < S; x++) if (off(x, y)) { const rim = !off(x - 1, y) || !off(x + 1, y) || !off(x, y - 1) || !off(x, y + 1);
      P(im, x, y, rim ? idx(LM, 0) : idx(TF, 2 + (Fk(x, y) > 0.68 ? -0.6 : 0) + (hash(x >> 1, y >> 1, 345) < 0.2 ? 0.6 : 0))); }
    for (let y = 0; y < S - 4; y++) for (let x = 0; x < S; x++) if (off(x, y) && !off(x, y - 1) && !off(x, y - 2)) lift(im, x, y + 1, -1);   // the paint's edge shadows the rock under it
    lip(im, 347);
    return rebaseUp(im);
  } },

  // 25. a coffered ceiling built of bone over a chapel of the brethren: long bones laid end to end frame square coffers (32), a
  // femur's head bossed where they cross, in each coffer a vertebra with eight finger bones round it as a rosette. All held down:
  // a black ground, the bones aged cream, the ivory only on their lit edges; each bone shadows the ground below and west of it
  { k: 'os_ceil_bone_coffers', title: 'Bone coffers: long-bone frames, femur-head bosses, vertebra-and-phalanx rosettes', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S, DP, 1), F = field(351, S, 3, 2, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (F(x, y) > 0.3) P(im, x, y, idx(DP, 2));
    const b = 2.8, Rb = (k) => (hash(k, 1, 352) < 0.25 ? BB : BW);
    for (const c of [15, 47]) for (const a of [20, 52]) { bone(im, a, c, 24, false, Rb(a * 3 + c), b); bone(im, a, c, 24, true, Rb(a + c * 3), b); }
    for (const cx of [12, 44]) for (const cy of [12, 44]) boneEnd(im, cx, cy + 1, 8, 6, 'condyle', BW, b, cx + cy);   // a knee's knuckles where they cross
    for (const cx of [31, 63]) for (const cy of [31, 63]) { const R = (cx + cy) % 2 ? BB : BW;
      for (const [dx, dy, ox, oy] of [[0, -1, 0, -3], [0, 1, 0, 3], [1, 0, 4, 0], [-1, 0, -4, 0]]) phalanx(im, cx + ox, cy + oy, dx, dy, 4, R, b);
      for (const [dx, dy] of [[1, -1], [-1, -1], [1, 1], [-1, 1]]) phalanx(im, cx + dx * 3, cy + dy * 3, dx, dy, 3, R, b - 0.4);
      vertebra(im, cx - 2, cy - 1, R, b); }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if ((G(im, x, y) === DP[1] || G(im, x, y) === DP[2]) && (tagAt(im, x + 1, y - 1) || tagAt(im, x + 1, y) || tagAt(im, x, y - 1))) P(im, x, y, DP[0]);
    lip(im, 354);
    return rebaseUp(im);
  } },
];

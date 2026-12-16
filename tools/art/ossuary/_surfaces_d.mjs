// The Ossuary Catacombs' surfaces, part D: the six ceilings (roster in _surfaces_a.mjs). A ceiling is a soffit: its LAST row meets
// the passage's air and about the bottom 32 rows show; the light is still the upper right, so the underside itself lies in shadow
// and only an arris catches it. Moonlight only where a shaft lets it in, in thin bands; no warmth but soot from the lamps below.
import { Img, mkI, P, G, idx, hash, rng, lift, field, blot, tufa, pores, pickMark, pickBand, pickWall, liftLine, boneEnd, longBone, vertebra, marks, crack,
  tagSet, tagAt, rampOf, gougeBand, gougeWall, scrawl, soot, skull, BI, TF, TG, LM, CR, DP, OC, CP, RU, PO, ST, MO, BW, BB, BC } from './_surfaces_kit.mjs';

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
  { k: 'os_ceil_barrel', title: 'Barrel vault cut in tufa: lifts of gouge scallops, lamp soot gathered under the soffit', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S); gougeWall(im, 2.6, 301, [12, 12, 12, 12, 12], { y0: 2, every: 13 });
    const F = field(304, S, 4, 3, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x, y) * 0.9 + (y - 34) / 40; if (f > 0.55) lift(im, x, y, -2); else if (f > 0.05) lift(im, x, y, -1); }
    lip(im, 305);
    return rebaseUp(im);
  } },

  // 21. a vault where the gallery widens: the web pick-cut in the tufa, its soffit scalloped in a shallow arc across each bay; across
  // it, every 32, a transverse arch of grey peperino built in voussoirs (joints every 8), dropping 8 px below the web's springing,
  // its east face moulded and lit, its west fillet dark, throwing its shadow on the web; the bays' hollows black
  { k: 'os_ceil_ribbed', title: 'Ribbed vault: transverse peperino arches dropping below a pick-cut tufa web scalloped in arcs', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S); gougeWall(im, 2.6, 311, [11, 13, 12, 14], { y0: 3, every: 14 });
    const Fs = field(314, S, 4, 3, 2);
    for (let y = 30; y < S; y++) for (let x = 0; x < S; x++) if (Fs(x, y) + (y - 30) / 30 > 0.45) lift(im, x, y, -1);
    const RX = [12, 44], RW = 8, bay = (x) => { const u = (((x - 20) % 32) + 32) % 32; return u < 24 ? u : -1; };   // position across a bay (24 wide), -1 on a rib
    for (let x = 0; x < S; x++) { const u = bay(x); if (u < 0) continue; const yb = S - 9 - Math.round(5 * Math.sin((Math.PI * (u + 0.5)) / 24));
      lift(im, x, yb - 1, -1); P(im, x, yb, idx(TF, 1.2)); for (let y = yb + 1; y < S; y++) P(im, x, y, idx(DP, y < yb + 3 ? 0.8 : 0.3)); }
    const prof = [0.5, 1.6, 2, 1.4, 2.4, 3.2, 3.6, 2.6];
    for (const rx of RX) {
      for (let y = 0; y < S - 10; y++) { lift(im, rx - 1, y, -2); lift(im, rx - 2, y, -1); }
      for (let y = 0; y < S; y++) { const j = (y + 3) % 8, q = hash(Math.floor((y + 3) / 8), rx, 315), d = q < 0.3 ? -0.3 : q > 0.7 ? 0.3 : 0;
        prof.forEach((t, i) => { let tt = t + d; if (j === 7 && i > 0 && i < 7) tt = 0.6; else if (j === 0 && i > 3) tt += 0.4; if (y === S - 1) tt = i > 4 ? 1.4 : 0.6; else if (y === S - 2) tt -= 0.6;
          P(im, rx + i, y, idx(TG, tt)); tagSet(im, rx + i, y, 2); }); } }
    return rebaseUp(im);
  } },

  // 22. a ceiling blackened by centuries of lamps, where pilgrims reached up with candles and smoked their marks: worn clusters of
  // short strokes (never a letter) and a cross, in the one band they could reach, a step clearer where sleeves wiped it; over where
  // the lamps hung, soot licks rising from the soffit
  { k: 'os_ceil_smoke', title: 'Smoke-black ceiling: pilgrims\' smoked marks and a cross, soot licks over the lamps', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S); tufa(im, 0, 0, S, S, 3, 321, { pores: 4, grey: 0.25 });
    gougeBand(im, 6, 10, 1, 322, { dark: false, every: 14 }); gougeBand(im, 20, 10, -1, 323, { dark: false, every: 15 });
    const F = field(324, S, 4, 3, 2);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const band = y >= 34 && y <= 57, f = F(x, y) * 0.8 + (band ? -0.55 : 0.5); lift(im, x, y, f > 0.2 ? -2 : -1); }
    scrawl(im, 3, 37, 40, 18, 8, 325, { d: -2 });
    for (let j = 0; j < 11; j++) lift(im, 50, 38 + j, -2);                                                         // the cross
    for (let i = -3; i <= 3; i++) lift(im, 50 + i, 41, -2);
    const Ft = field(326, S, 5, 8, 3);
    for (const hx of [14, 41]) for (let j = 0; j < 18; j++) { const hw = 2 + j * 0.45; for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) { const e = Math.abs(i) / hw;
      if (e < 1 && Ft(hx + i, S - 4 - j) > -0.3 + e * 0.6 + j / 30) lift(im, hx + i, S - 4 - j, -1); } }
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

  // 24. a painted vault of the old cubicula: the plaster faded from blue to grey and cracked into islands, many fallen to the tufa;
  // ochre stars of three sizes scattered over what is left (some half gone), a band of ochre-brown with a paler line where it springs
  { k: 'os_ceil_stars', title: 'Painted starry vault: faded grey-blue plaster in islands over tufa, scattered ochre stars, ragB band', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S); tufa(im, 0, 0, S, S, 2.4, 341, { pores: 6, grey: 0.2 });
    const r = rng(342), seeds = []; for (let gy = 0; gy < 6; gy++) for (let gx = 0; gx < 6; gx++) seeds.push([gx * 10.67 + r() * 7, gy * 10.67 + r() * 7, r()]);
    const cell = (x, y) => { let d1 = 1e9, d2 = 1e9, k1 = -1; seeds.forEach(([sx, sy], k) => { let dx = Math.abs(x - sx), dy = Math.abs(y - sy); dx = Math.min(dx, S - dx); dy = Math.min(dy, S - dy); const d = Math.hypot(dx, dy); if (d < d1) { d2 = d1; d1 = d; k1 = k; } else if (d < d2) d2 = d; }); return [k1, d2 - d1]; };
    const Fq = field(345, S, 4, 4, 4), on = new Uint8Array(S * S);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const [k, e] = cell(x + 0.5, y + 0.5); on[y * S + x] = seeds[k][2] > 0.34 && !(e < 1 && Fq(x, y) > -0.1) ? 1 : 0; }
    const isOn = (x, y) => on[(((y % S) + S) % S) * S + (((x % S) + S) % S)] === 1, Fc = field(343, S, 4, 3, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { if (!isOn(x, y)) { if (isOn(x, y - 1)) lift(im, x, y, -1); continue; }
      let c = Fc(x, y) > 0.25 ? idx(ST, 3) : idx(LM, 0); if (y >= 53 && y <= 59) c = y === 54 ? idx(OC, 3) : y >= 56 ? idx(OC, y === 56 ? 2 : 1) : c;
      if (!isOn(x, y - 1)) c = idx(LM, 1); P(im, x, y, c); }
    const BIG = ['...a...', '.a.a.a.', '..aba..', 'aabcbaa', '..aba..', '.a.a.a.', '...a...'], MID = ['..a..', '..b..', 'abcba', '..b..', '..a..'], SMALL = ['.a.', 'aca', '.a.'];
    const star = (g, x, y, s, gone) => g.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.' || !isOn(x + i, y + j)) continue; if (ch !== 'c' && hash(i + x, j + y, s) < gone) continue;
      P(im, x + i, y + j, ch === 'a' ? idx(OC, 2) : ch === 'b' ? idx(OC, 2.6) : idx(OC, 3)); } });
    for (let k = 0; k < 11; k++) { const g = k < 3 ? BIG : k < 7 ? MID : SMALL, x = Math.floor(r() * (S - 7)), y = Math.floor(r() * 44); star(g, x, y, 344 + k, r() * 0.4); }
    lip(im, 347);
    return rebaseUp(im);
  } },

  // 25. a coffered ceiling built of bone over a chapel of the brethren: femurs 4 thick frame square coffers (32), meeting at skull
  // bosses laid as the keys of the frame; each coffer sunk, its upper and east rims catching the light; in each a rosette of six
  // long finger bones round a knuckle. Held down: a black ground, ivory only on crowns; each bone shadows the ground below-west of it
  { k: 'os_ceil_bone_coffers', title: 'Bone coffers: femur ribs meeting at skull bosses, sunk coffers, rosettes of radiating bones', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S, DP, 1), b = 3.2;
    for (const c0 of [20, 52]) for (const r0 of [20, 52]) for (let j = 0; j < 24; j++) for (let i = 0; i < 24; i++) {                      // the sunk coffers
      const x = c0 + i, y = r0 + j; let t = 0.2; if (j < 2 || i > 21) t = j < 1 || i > 22 ? 2 : 1.4; else if (j > 21 || i < 2) t = 0; P(im, x, y, idx(DP, t)); }
    const bone = (a, c, len, v) => { for (let i = 0; i < len; i++) { const knob = i < 3 || i >= len - 3, h0 = knob ? -1 : 0, h1 = knob ? 4 : 3;
      for (let j = h0; j <= h1; j++) { let t = b + (j === h0 ? 1 : j === h0 + 1 ? 0.5 : j === h1 ? -1.2 : 0) + (i >= len - 3 && j <= h0 + 1 ? 0.6 : 0);
        if ((i === 0 || i === len - 1) && j === 2) t = 0.6; const x = v ? c + 3 - j : a + i, y = v ? a + i : c + j; P(im, x, y, idx(BI, t)); tagSet(im, x, y, 3); } } };
    for (const c of [14, 46]) for (const a of [21, 53]) { bone(a, c, 22, false); bone(a, c, 22, true); }
    for (const cx of [11, 43]) for (const cy of [11, 43]) { for (let j = 0; j < 9; j++) for (let i = 0; i < 10; i++) P(im, cx + i, cy + j, DP[0]); skull(im, cx, cy, { w: 10, jaw: false, R: BI, b: 3.2 }); }
    for (const cx of [31.5, 63.5]) for (const cy of [31.5, 63.5]) {
      for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 3, dx = Math.cos(a), dy = Math.sin(a);
        for (let q = 3; q <= 8; q++) { const x = Math.floor(cx + dx * q), y = Math.floor(cy + dy * q), tip = q >= 7, lit = dy < -0.1 || dx > 0.5;
          P(im, x, y, idx(BI, 3 + (tip ? 0.8 : 0) + (lit ? 0.4 : -0.3))); P(im, x + (Math.abs(dy) > 0.6 ? 1 : 0), y + (Math.abs(dy) > 0.6 ? 0 : 1), idx(BI, 2.4 + (tip ? 0.6 : 0)));
          tagSet(im, x, y, 3); } }
      glyph2(im, Math.floor(cx) - 2, Math.floor(cy) - 2); }
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const c = G(im, x, y); if ((c === DP[0] || c === DP[1] || c === DP[2]) && (tagAt(im, x + 1, y - 1) === 3 || tagAt(im, x + 1, y - 1) === 2)) P(im, x, y, DP[0]); }
    lip(im, 354);
    return rebaseUp(im);
  } },
];

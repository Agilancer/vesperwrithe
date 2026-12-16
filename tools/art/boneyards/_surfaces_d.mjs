// The Bone Yards surfaces, part D: the six ceilings (roster in _surfaces_a.mjs). A ceiling is a soffit: its LAST row meets the
// room's air and about the bottom 32 rows show; the light is still the upper right, so a timber's top edge takes the light.
//  by_ceil_lych_slates | by_ceil_charnel_vault | by_ceil_wagon_roof | by_ceil_crypt_slabs | by_ceil_yew_canopy | by_ceil_smoke_hood
import { yewTier, shade, rubble, nodule, flintTone, P, G, idx, hash, lift, field, mkI, fit, flintCourses, jointShade, limeGround, spray, tagSet, tagAt, ST, DP, LM, BN, DT, LF, RU, WD, AS, IR, BK, EA, GR } from './_surfaces_kit.mjs';
import { Shape } from '../deco/_brush.mjs';

// settle only sideways: a soffit's last row must stay the last row
function settleX(im) { const S = im.w; let best = 0, bv = Infinity; const col = (a, b) => { let s = 0; for (let y = 0; y < S; y++) { const p = G(im, a, y), q = G(im, b, y); s += Math.abs((p & 255) - (q & 255)) + Math.abs(((p >> 8) & 255) - ((q >> 8) & 255)) + Math.abs(((p >> 16) & 255) - ((q >> 16) & 255)); } return s; };
  for (let s = 0; s < S; s++) { const v = col(s - 1, s); if (v < bv) { bv = v; best = s; } }
  if (!best) return im; const out = mkI(S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(out, x, y, G(im, x + best, y)); return out; }
// a ceiling tiles upward too: its first row takes the soffit row's colours, so a deep run of it meets itself
const rebaseUp = (im) => { const S = im.w; for (let x = 0; x < S; x++) P(im, x, 0, G(im, x, S - 1)); return im; };

export const ITEMS = [
  // 20. the lych-gate roof from below: stone slates in diminishing courses, rafter feet end-on in a row, a moulded oak wall-plate
  { k: 'by_ceil_lych_slates', title: 'Lych-gate roof from below: stone slates, rafter feet, wall-plate', kind: 'ceiling', paint() {
    const S = 64, im = mkI(S, LM, 1);
    let y = S - 14; const hs = [6, 6, 5, 5, 5, 4, 4, 4, 4, 3, 3, 3, 3]; let c = 0;
    while (y > 0) { const h = hs[Math.min(c, hs.length - 1)], y0 = y - h, sw = h > 4 ? 16 : 8, off = (c * 5) % sw;
      for (let j = 0; j < h; j++) for (let x = 0; x < S; x++) { const k = Math.floor(((x + off) % S) / sw), q = hash(k, c, 3), xi = (x + off) % sw; let t = 3.4 + (q < 0.3 ? -0.4 : q > 0.75 ? 0.4 : 0);
        if (j === h - 1) t += 1; else if (j === 0) t -= 0.8; if (xi === 0 && j < h - 1) t -= 1; P(im, x, y0 + j, idx(EA, t)); }
      y = y0; c++; }
    for (let x = 0; x < S; x++) for (let j = 0; j < 4; j++) P(im, x, S - 14 + j, idx(DP, j === 0 ? 0.6 : 1));
    for (let r = 0; r < 4; r++) { const x0 = r * 16 + 5; for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) P(im, x0 + i, S - 15 + j, idx(WD, 2 + (j === 0 ? 0.8 : 0) + (i === 5 ? 0.8 : i === 0 ? -0.8 : 0) - (j === 5 ? 0.8 : 0) - ((i === 2 || i === 3) && (j === 2 || j === 3) ? 0.8 : 0))); }
    [2.8, 2.2, 1.8, 1.8, 2.6, 1.2, 1.8, 1.6, 0.8].forEach((t, j) => { for (let x = 0; x < S; x++) P(im, x, S - 9 + j, idx(WD, t - (j > 0 && j !== 4 && hash(x >> 3, j, 5) < 0.12 ? 0.8 : 0))); });
    for (const x of [14, 46]) { P(im, x, S - 6, idx(WD, 0.6)); P(im, x + 1, S - 6, idx(WD, 3)); }   // oak pegs through the plate
    shade(im, -1, S - 15, S);
    return rebaseUp(im);
  } },
  // 21. the charnel vault: chamfered clunch ribs, between them a web of flint rubble under a lime plaster falling away, all of it
  // stained by lamp smoke in hard bands that thicken upward
  { k: 'by_ceil_charnel_vault', title: 'Charnel vault: clunch ribs, flint web, smoke-stained', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, LM, 1);
    limeGround(im, 0.6, 91); rubble(im, { seed: 47, tries: 260, w: (f, q) => (f < 0.5 ? 6 : 4) + Math.floor(q * 5), h: (f, q) => (f < 0.5 ? 5 : 3) + Math.floor(q * 3), draw: (x, y, w, h, k) => nodule(im, x, y, w, h, { ...flintTone(hash(k, 5, 47)), seed: 4700 + k, cortex: 0.2, gl: 0.5 }) }); jointShade(im, -1);
    const Pf = field(93, S, 7, 7), pl = (x, y) => Pf(x, y) > 0.38;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (pl(x, y)) { let t = 0.4 + (Pf(x, y) > 0.5 ? -0.4 : 0); if (!pl(x, y + 1) || !pl(x, y + 2)) t = 1.2; else if (!pl(x, y - 1)) t = 0; P(im, x, y, idx(LM, t)); tagSet(im, x, y, 0); }
    for (const rx of [10, 74]) for (let y = 0; y < S; y++) for (let i = 0; i < 12; i++) { const j = y % 16; let t = 2.2 + (hash(Math.floor(y / 16), rx, 95) < 0.4 ? -0.3 : 0.2);
      if (i < 2) t = i === 0 ? 0.6 : 1.4; else if (i > 9) t = i === 11 ? 2.4 : 3; if (j === 15) t = 1; P(im, rx + i, y, idx(BN, t * 0.62 + 0.4)); tagSet(im, rx + i, y, 2); }
    const T = field(96, S, 5, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = (1 - y / S) * 1.2 + T(x, y * 0.5) * 0.5 + 0.3; lift(im, x, y, f > 1.15 ? -2 : -1); }
    return rebaseUp(settleX(im));
  } },
  { k: 'by_ceil_wagon_roof', title: 'Boarded wagon roof: moulded ribs, arch-braced cornice, carved bosses', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, WD, 1);
    const bw = fit(S, (k, q) => 7 + Math.floor(q * 5), 103), bx = []; bw.forEach((w, k) => { for (let i = 0; i < w; i++) bx.push([k, i, w]); });
    for (let x = 0; x < S; x++) for (let y = 0; y < S; y++) { const [b, xi, w] = bx[x], q = hash(b, Math.floor(y / 44), 101); let t = 1.3 + (q < 0.3 ? -0.3 : q > 0.75 ? 0.3 : 0);
      if (xi === 0) t = 0.6; else if (xi === w - 1) t += 0.5; else if (xi === 1) t -= 0.2;
      if (xi > 1 && xi < w - 2 && Math.abs(((y + b * 11) % 23) - 11) < 1 && hash(b, y >> 4, 102) < 0.5) t -= 0.5;   // a long grain line, not on every board
      P(im, x, y, idx(WD, t)); }
    // the ribs (every 32) and ONE purlin, with a boss where they cross; no grid of squares
    const prof = [0.6, 2.6, 2, 1.2, 2.2, 0.8];
    for (let y = 0; y < 112; y++) for (const rx of [0, 32, 64, 96]) prof.forEach((t, i) => P(im, rx + i - 3, y, idx(WD, t + 0.4)));
    const py = 40; for (let x = 0; x < S; x++) prof.forEach((t, j) => P(im, x, py + j - 3, idx(WD, [2.8, 2.2, 1.6, 1, 1.8, 0.6][j])));
    // between the ribs' feet, arch-braces: a shallow four-centred arch in each bay, 4 thick, the spandrels boarded behind
    for (const rx of [0, 32, 64, 96]) { const sh = new Shape(32, 20);
      for (let t = 0; t <= 40; t++) { const a = (t / 40) * (Math.PI / 2), u = (1 - Math.cos(a)) * 12, ly = Math.round(16 - Math.sin(a) * 12); sh.rect(Math.round(3 + u), ly, 4, 4, 1); sh.rect(Math.round(25 - u), ly, 4, 4, 1); }
      sh.rect(14, 4, 4, 4, 1);
      for (let j = 0; j < 20; j++) for (let i = 0; i < 32; i++) if (sh.get(i, j)) { const up = !sh.get(i, j - 1), dn = !sh.get(i, j + 1), rt = !sh.get(i + 1, j), lf = !sh.get(i - 1, j);
        P(im, rx + i, 92 + j, idx(WD, 2 + (up || rt ? 0.8 : 0) - (dn || lf ? 1 : 0))); } }
    // the cornice the ribs stand on: a moulded wall-plate, its top lit, a carved hollow with a flower every 16, the soffit edge below
    [2.8, 2.2, 1.6, 0.8, 1.6, 1.6, 1.6, 1.6, 1.2, 2.4, 1.8, 1.2, 0.8, 1.4, 1, 0.6].forEach((t, j) => { for (let x = 0; x < S; x++) P(im, x, 112 + j, idx(WD, t)); });
    for (let fx = 8; fx < S; fx += 16) for (const [i, j, t] of [[0, 0, 2.6], [1, 0, 3], [-1, 1, 2.2], [0, 1, 1.4], [1, 1, 2.2], [2, 1, 2.6], [0, 2, 2], [1, 2, 2.4], [0, 3, 1.4]]) P(im, fx + i, 116 + j, idx(WD, t));
    // the bosses at the purlin
    for (const rx of [0, 32, 64, 96]) { const bell = rx % 64 === 32, sh = new Shape(11, 11);
      if (bell) { sh.rect(4, 0, 3, 2, 1); sh.poly([[3, 2], [8, 2], [8, 6], [10, 9], [1, 9], [3, 6]], 1); sh.rect(5, 9, 2, 2, 1); } else { sh.ell(5.5, 3, 2.6, 2.4, 1); sh.ell(5.5, 8, 2.6, 2.4, 1); sh.ell(3, 5.5, 2.4, 2.6, 1); sh.ell(8, 5.5, 2.4, 2.6, 1); sh.rect(4, 4, 3, 3, 2); }
      for (let j = 0; j < 11; j++) for (let i = 0; i < 11; i++) { const v = sh.get(i, j); if (!v) continue; const up = !sh.get(i, j - 1), rt = !sh.get(i + 1, j), dn = !sh.get(i, j + 1), lf = !sh.get(i - 1, j);
        P(im, rx - 5 + i, py - 5 + j, idx(WD, (v === 2 ? 1.2 : 2.4) + (up || rt ? 1 : 0) - (dn || lf ? 1 : 0))); }
      lift(im, rx - 6, py + 6, -1); lift(im, rx - 5, py + 6, -1); }
    return rebaseUp(im);
  } },
  // 23. the crypt mouth: great slabs laid across, each a single stone 18 deep, their joints run with lime, carried on corbels that
  // step out three courses under every joint; flint rubble and earth packed over them
  { k: 'by_ceil_crypt_slabs', title: 'Crypt mouth: great lintel slabs on stepped corbels', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, DT, 1.4);
    rubble(im, { seed: 61, tries: 200, w: (f, q) => (f < 0.5 ? 8 : 5) + Math.floor(q * 6), h: (f, q) => (f < 0.5 ? 6 : 4) + Math.floor(q * 4), joint: 2, draw: (x, y, w, h, k) => { if (y + h > S - 31) return; nodule(im, x, y, w, h, { R: hash(k, 5, 61) < 0.5 ? BN : DT, b: hash(k, 5, 61) < 0.5 ? 0.9 : 2.4, seed: 6100 + k, whole: true, cortex: 0, gl: 0 }); } });   // chalk lumps and clay packed over the slabs
    for (let x = 0; x < S; x++) for (let y = 0; y < S - 30; y++) if (!tagAt(im, x, y)) P(im, x, y, idx(DT, 1.2 + (hash(x >> 2, y >> 1, 62) < 0.25 ? 0.6 : 0)));
    jointShade(im, -1);
    const ys = S - 30, sh = 18, joints = [];
    for (let x = 6, k = 0; x < S + 6; k++) { const w = Math.min(40 + Math.floor(hash(k, 1, 63) * 22), S + 6 - x); joints.push(x + w);
      for (let j = 0; j < sh; j++) for (let i = 0; i < w - 1; i++) { let t = 2.4 + (hash(k, 2, 63) < 0.4 ? -0.3 : 0.2); if (j === 0) t += 1; else if (j === sh - 1) t -= 1.2; else if (j === sh - 2) t -= 0.5; if (i === w - 2) t += 0.6; else if (i === 0) t -= 0.6;
        if (hash(Math.floor((x + i) / 6), j >> 1, 64 + k) < 0.06) t -= 0.7; P(im, x + i, ys + j, idx(ST, t)); }
      for (let j = 0; j < sh; j++) P(im, x + w - 1, ys + j, idx(DP, 0.4));
      x += w; }
    for (const jx of joints) { const n = 6 + Math.floor(hash(jx, 1, 65) * 8); for (let j = 0; j < n; j++) { P(im, jx, ys + 1 + j, idx(LM, j < n - 2 ? 2.6 : 1.8)); P(im, jx + 1, ys + 1 + j, idx(LM, j < n - 3 ? 2 : 1.4)); } }
    for (let x = 0; x < S; x++) for (let j = 0; j < 12; j++) P(im, x, S - 12 + j, idx(DP, j < 2 ? 0.4 : 1));
    for (const jx of joints) for (let c = 0; c < 3; c++) { const hw = 10 - c * 3, y0 = S - 12 + c * 4;
      for (let j = 0; j < 4; j++) for (let i = -hw; i < hw; i++) P(im, jx + i, y0 + j, idx(ST, 2.2 + (j === 0 ? 1 : 0) + (i === hw - 1 ? 0.7 : i === -hw ? -0.7 : 0) - (j === 3 ? 1 : 0))); }
    return rebaseUp(settleX(im));
  } },
  // 24. a yew canopy from below: the paler, olive undersides of the sprays, red-brown limbs crossing, holes of deep shade
  { k: 'by_ceil_yew_canopy', title: 'Yew canopy from below: pale undersides and red limbs', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, LF, 0);
    const F = field(111, S, 5, 4); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(LF, F(x, y) > 0.25 ? 1 : 0));
    const limb = (pts, w) => { for (let s = 0; s + 1 < pts.length; s++) { const [x0, y0] = pts[s], [x1, y1] = pts[s + 1], n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
        for (let k = 0; k <= n; k++) { const x = Math.round(x0 + ((x1 - x0) * k) / n), y = Math.round(y0 + ((y1 - y0) * k) / n), ww = Math.max(1, Math.round(w * (1 - ((s + k / n) / pts.length) * 0.5)));
          for (let j = 0; j < ww; j++) P(im, x, y + j, ww === 1 ? idx(RU, 1) : j === 0 ? idx(RU, 1.6) : j === ww - 1 ? idx(WD, 0.6) : idx(WD, 1.4)); } } };
    limb([[-4, 96], [30, 86], [60, 90], [96, 74], [132, 70]], 6); limb([[30, 86], [44, 60], [40, 36], [52, 10], [50, -4]], 4); limb([[96, 74], [104, 50], [118, 34], [126, 12]], 3); limb([[60, 90], [74, 110], [70, 132]], 3);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 7; c++) { const cx = c * 19 + Math.floor(hash(c, r, 113) * 12) + (r % 2) * 9, cy = r * 15 + Math.floor(hash(c, r, 114) * 8);
      if (hash(c, r, 115) < 0.22) continue;
      const w = 10 + Math.floor(hash(c, r, 116) * 9), h = 5 + Math.floor(hash(c, r, 118) * 3), b = hash(c, r, 117) < 0.35 ? 2.8 : 3.6;
      yewTier(im, cx, cy, w, h, GR, b, c * 11 + r, { under: true }); if (hash(c, r, 119) < 0.5) yewTier(im, cx + 6, cy + 4, w - 4, h - 1, GR, b - 0.4, c * 5 + r * 9, { under: true }); }
    return rebaseUp(settleX(im));
  } },
  // 25. the pyre-house smoke hood: soot-glazed brick (tarry black, a violet-grey sheen where the glaze ran) crusted with pale ash along
  // every course, over a heavy oak lip strapped with iron bands every 32 px
  { k: 'by_ceil_smoke_hood', title: 'Pyre-house hood: soot-glazed brick over an iron-strapped oak lip', kind: 'ceiling', paint() {
    const S = 128, im = mkI(S, DP, 0.6);
    for (let r = 0; r * 4 < S - 16; r++) for (let x = -((r % 2) * 5), k = 0; x < S; x += 10, k++) { const q = hash(k, r, 121);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 10; i++) { let c; if (i === 9 || j === 3) c = idx(BK, 2); else c = idx(BK, 1 + (j === 0 ? 0.6 : 0) + (q < 0.3 ? -0.6 : 0)); P(im, x + i, r * 4 + j, c); }
      if (q > 0.7) { const gx = x + 2 + Math.floor(hash(k, r, 122) * 5); P(im, gx, r * 4, idx(ST, 2)); P(im, gx + 1, r * 4, idx(ST, 2)); } }
    const ly = S - 16;
    [0.4, 2.8, 2.2, 1.8, 1.8, 1.6, 2, 1.6, 1.4, 1.4, 1.2, 1.2, 1, 0.6, 0.4, 0.8].forEach((t, j) => { for (let x = 0; x < S; x++) P(im, x, ly + j, idx(WD, t - (j > 1 && hash(Math.floor((x + j * 9) / 8) % 16, j, 124) < 0.15 ? 0.8 : 0))); });
    for (const sx of [12, 44, 76, 108]) for (let j = 1; j < 15; j++) for (let i = 0; i < 6; i++) P(im, sx + i, ly + j, idx(IR, 1.8 + (j === 1 ? 1.2 : 0) + (i === 5 ? 0.8 : i === 0 ? -0.8 : 0) - (j === 14 ? 1 : 0)));
    for (const sx of [12, 44, 76, 108]) for (const by of [ly + 4, ly + 10]) { P(im, sx + 2, by, idx(IR, 3.4)); P(im, sx + 3, by, idx(IR, 4.4)); P(im, sx + 2, by + 1, idx(IR, 1)); P(im, sx + 3, by + 1, idx(IR, 2)); }
    for (const [x, w] of [[26, 8], [62, 10], [92, 7]]) for (let j = 0; j < 12; j++) for (let i = 0; i < w - Math.floor(j / 3); i++) lift(im, x + i + Math.floor(j / 6), ly + 13 - j, j < 6 ? -2 : -1);
    return rebaseUp(im);
  } },
];

// The Bone Yards surfaces, part B: five more walls (roster in _surfaces_a.mjs).
//  by_yew_mass | by_lychgate_frame | by_memento_frieze | by_pyre_wall | by_kerb_terrace
import { yewTier, shade, rubble, pinChips, herring, settle, P, G, idx, hash, lift, field, mkI, fit, nodule, flintTone, jointShade, flintCourses, limeGround, ashlarBlock, letters, pebble, spray, mass, board, post,
  tagSet, tagAt, blot, ST, DP, LM, BN, EA, DT, GR, LF, RU, WD, AS, IR, BK, HL, E } from './_surfaces_kit.mjs';
import { Shape } from '../deco/_brush.mjs';

// relief: copy a Shape mask (part 1 raised) onto the torus at (x, y): raised lit on top and east, dark on foot and west, and a
// cast shadow one px to the lower left on the ground
function relief(im, sh, x, y, R, b, o = {}) {
  const on = (i, j) => sh.get(i, j) > 0;
  for (let j = 0; j < sh.h; j++) for (let i = 0; i < sh.w; i++) {
    if (on(i, j)) { const up = !on(i, j - 1), rt = !on(i + 1, j), dn = !on(i, j + 1), lf = !on(i - 1, j); let t = b + (sh.get(i, j) === 2 ? -0.8 : 0);
      if (up || rt) t += 1; else if (dn || lf) t -= 1; P(im, x + i, y + j, idx(R, t)); }
    else if (on(i + 1, j - 1) || on(i, j - 1) || on(i + 1, j)) lift(im, x + i, y + j, o.shadow ?? -1);
  }
}

export const ITEMS = [
  // 7. an old yew's crown: flat sprays in drooping tiers (three depths, the nearest lit on their upper edges), the shade between, and two
  // stems showing through in 128: the great fluted, flaking bole and a slimmer second stem, a limb leaving the bole
  { k: 'by_yew_mass', title: 'Old yew: flat needle sprays in tiers, the fluted red stems between', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LF, 1), F = field(3, S, 5, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(LF, F(x, y) > 0.2 ? 2 : F(x, y) < -0.3 ? 0 : 1));
    const stem = (x0f, w, sd) => { for (let y = 0; y < S; y++) { const x0 = x0f(y);
        for (let i = 0; i < w; i++) { const u = i / w, fl = Math.sin(u * Math.PI * (w > 14 ? 5 : 3) + y * 0.04), t = (fl > 0.5 ? 1 : fl < -0.5 ? -1 : 0) + (u > 0.7 ? 1 : u < 0.16 ? -1 : 0);
          P(im, x0 + i, y, t >= 2 ? idx(RU, 1.6) : t === 1 ? idx(RU, 1) : t === 0 ? idx(WD, 1.6) : idx(WD, 0.8)); }
        P(im, x0 - 1, y, idx(LF, 0)); P(im, x0 + w, y, idx(LF, 0)); }
      for (let k = 0; k < (w > 14 ? 12 : 5); k++) { const y = Math.floor(hash(k, 1, sd) * S), x = x0f(y) + 3 + Math.floor(hash(k, 2, sd) * (w - 8)), fw = 3 + Math.floor(hash(k, 3, sd) * 3), fh = 4 + Math.floor(hash(k, 4, sd) * 5);
        for (let j = 0; j < fh; j++) for (let i = 0; i < fw - (j > fh - 2 ? 1 : 0); i++) P(im, x + i, y + j, idx(WD, j === 0 ? 2.8 : i === fw - 1 ? 2.4 : 2)); lift(im, x - 1, y + fh, -1); } };
    stem((y) => 12 + Math.round(Math.sin((y / S) * 6.2832) * 3 + Math.sin((y / S) * 12.566 + 1) * 1.5), 22, 9);
    stem((y) => 84 + Math.round(Math.sin((y / S) * 6.2832 + 2) * 4), 11, 19);
    for (let k = 0; k < 44; k++) { const x = 34 + k, y = 70 - Math.round(k * 0.55 + Math.sin(k * 0.12) * 2), w = Math.max(2, 6 - Math.floor(k / 9));
      for (let j = 0; j < w; j++) P(im, x, y + j, idx(WD, j === 0 ? 2.4 : j === w - 1 ? 0.6 : 1.4)); }
    // the tiers of sprays: back (in the shade), middle, front (lit); the front leaves the stems showing
    for (const layer of [0, 1, 2]) for (let r = 0; r < 8; r++) for (let c = 0; c < 6; c++) {
      if (hash(c, r, 30 + layer) > [0.85, 0.6, 0.45][layer]) continue;
      const cx = c * 22 + Math.floor(hash(c, r, 21 + layer) * 14) + (r % 2) * 11 + layer * 5, cy = r * 16 + Math.floor(hash(c, r, 24 + layer) * 8) + layer * 3, xs = ((cx % S) + S) % S;
      if (layer === 2 && ((xs > 8 && xs < 38) || (xs > 80 && xs < 98)) && hash(c, r, 40) < 0.7) continue;
      const w = 12 + Math.floor(hash(c, r, 27 + layer) * 11), h = 4 + Math.floor(hash(c, r, 33 + layer) * 3);
      yewTier(im, cx, cy, w, h, GR, [1.3, 2, 2.6][layer], c * 13 + r * 7 + layer);
      if (hash(c, r, 36 + layer) < 0.55) yewTier(im, cx + (hash(c, r, 37) < 0.5 ? -1 : 1) * Math.floor(w * 0.45), cy + 4, Math.floor(w * 0.7), h - 1, GR, [1.3, 2, 2.6][layer] - 0.3, c * 17 + r * 3 + layer);
    }
    return settle(im);
  } },
  // 8. lych-gate framing, 128 high and laid from the floor up: a freestone plinth and oak ground sill, a field-flint dwarf wall with its
  // sill rail, oak posts every 64 jowled at the head, the tie-beam 94 px over the floor, and in each bay two arch-braces TENONED into
  // post and beam (each meets the timber it springs from, pegged at both ends) to make a four-centred arch; rafter feet and a shingled
  // pent above the beam
  { k: 'by_lychgate_frame', title: 'Lych-gate framing: oak posts, tenoned arch-braces, shingled pent', kind: 'wall', paint() {
    const S = 128, im = mkI(S, DP, 0.6);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DP, y > 44 && y < 84 && hash(x >> 3, y >> 3, 3) < 0.2 ? 1 : 0.6));
    // the dwarf wall, y 89..115: field cobbles uncoursed in lime; its oak sill rail on top, 84..88
    const dw = mkI(S, LM, 0.9); limeGround(dw, 0.9, 41); dw.T = null;
    rubble(dw, { seed: 17, tries: 2600, w: (f, q) => 5 + Math.floor(q * 5), h: (f, q) => 4 + Math.floor(q * 3), draw: (x, y, w, h, k) => nodule(dw, x, y, w, h, { ...flintTone(hash(k, 5, 17)), seed: 170 + k, whole: hash(k, 6, 17) < 0.6, cortex: 0.3 }) });
    for (let y = 89; y < 116; y++) for (let x = 0; x < S; x++) P(im, x, y, G(dw, x, y));
    shade(im, -1, 89, 116);
    for (let x = 0; x < S; x++) { [2.8, 2.2, 1.8, 1.4, 0.6].forEach((t, j) => P(im, x, 84 + j, idx(WD, t))); lift(im, x, 89, -1); }
    // the ground sill and the freestone plinth under it
    for (let x = 0; x < S; x++) { [2.6, 2, 1.6, 1.2, 1, 0.6].forEach((t, j) => P(im, x, 116 + j, idx(WD, t))); [2.2, 1.8, 1.4, 1.2, 0.8].forEach((t, j) => P(im, x, 122 + j, idx(LM, t + (x % 32 === 0 ? -1 : 0)))); P(im, x, 127, idx(DP, 0.6)); }
    // the tie-beam, y 34..41, its soffit chamfered
    for (let x = 0; x < S; x++) [3, 2.4, 2, 1.8, 1.8, 1.6, 1.2, 0.6].forEach((t, j) => P(im, x, 34 + j, idx(WD, t - (j > 1 && j < 6 && hash(Math.floor((x + j * 9) / 10), j, 5) < 0.15 ? 0.8 : 0))));
    // the arch-braces: from each post's face (its foot at y 76..79) curving up into the beam's soffit (y 42), 5 thick
    for (const bx of [0, 64]) {
      const sh = new Shape(64, 50);
      for (let t = 0; t <= 60; t++) { const a = (t / 60) * (Math.PI / 2), u = (1 - Math.cos(a)) * 24, ly = Math.round(38 - Math.sin(a) * 34);
        sh.rect(Math.round(4 + u), ly, 5, 4, 1); sh.rect(Math.round(55 - u), ly, 5, 4, 1); }
      sh.rect(28, 4, 8, 3, 1);
      for (let j = 0; j < 50; j++) for (let i = 0; i < 64; i++) if (sh.get(i, j)) { const up = !sh.get(i, j - 1), dn = !sh.get(i, j + 1), rt = !sh.get(i + 1, j), lf = !sh.get(i - 1, j);
        P(im, bx + i, 38 + j, idx(WD, 2 + (up || rt ? 0.9 : 0) - (dn || lf ? 1 : 0))); }
      // a sunk hollow carved along each brace, and the pegs through the tenons (two at the post, one at the beam)
      for (let t = 6; t <= 54; t++) { const a = (t / 60) * (Math.PI / 2), u = (1 - Math.cos(a)) * 24, ly = Math.round(38 - Math.sin(a) * 34) + 38 + 1;
        P(im, bx + Math.round(4 + u) + 2, ly + 1, idx(WD, 0.8)); P(im, bx + Math.round(55 - u) + 2, ly + 1, idx(WD, 0.8)); }
      for (const [px, py] of [[bx + 1, 76], [bx + 1, 80], [bx + 61, 76], [bx + 61, 80], [bx + 31, 37], [bx + 32, 37]]) { P(im, px, py, idx(WD, 0.6)); P(im, px + 1, py, idx(WD, 3)); }
    }
    // the posts, 8 wide, jowled at the head where they take the beam
    for (const px of [0, 64]) {
      for (let y = 42; y < 116; y++) for (let i = 0; i < 8; i++) P(im, px + i - 4, y, idx(WD, 2 + (i === 0 ? -1 : i === 7 ? 1 : i === 6 ? 0.4 : 0) - (hash(i, (y + px) >> 3, 7) < 0.12 && i > 0 && i < 7 ? 0.8 : 0)));
      for (let y = 42; y < 48; y++) for (let i = -2; i < 10; i++) P(im, px + i - 4, y, idx(WD, 2.2 + (i === 9 ? 0.8 : i === -2 ? -1 : 0) - (y === 47 ? 1 : 0)));
      for (const yy of [44, 100]) { P(im, px - 1, yy, idx(WD, 0.6)); P(im, px, yy, idx(WD, 3)); } }
    // the posts and braces re-pegged after the posts are drawn
    for (const bx of [0, 64]) for (const [px, py] of [[bx + 1, 76], [bx + 1, 80], [bx - 3, 76], [bx - 3, 80]]) { P(im, px, py, idx(WD, 0.6)); P(im, px + 1, py, idx(WD, 3)); }
    // the wall plate over the beam, y 26..31, a shadow under it; the eaves board 23..25; the shingled pent, y 0..22
    for (let x = 0; x < S; x++) { [2.6, 2, 1.6, 1.8, 1.2, 0.6].forEach((t, j) => P(im, x, 26 + j, idx(WD, t - (j === 2 && hash(x >> 4, 1, 8) < 0.3 ? 0.6 : 0)))); P(im, x, 32, idx(DP, 0)); P(im, x, 33, idx(DP, 0.4)); }
    for (let x = 0; x < S; x++) [2.8, 2, 1].forEach((t, j) => P(im, x, 23 + j, idx(WD, t)));
    for (let c = 0; c < 5; c++) { const y0 = c * 5 - 2, off = (c % 2) * 3;
      for (let x = 0; x < S; x++) { const k = Math.floor((x + off) / 6), q = hash(k, c, 61), xi = (x + off) % 6;
        for (let j = 0; j < 5; j++) { const y = y0 + j; if (y < 0 || y > 22) continue; let t = 1.6 + (q < 0.3 ? -0.5 : q > 0.75 ? 0.4 : 0); if (j === 4) t = 2.8 + (q > 0.5 ? 0.3 : 0); else if (j === 3) t += 0.4; if (xi === 0) t = 0.6; if (xi === 5 && j < 4) t += 0.4; P(im, x, y, idx(BK, t)); } } }
    return im;
  } },
  // 9. memento mori frieze: the yards' coursed flint, crossed by one carved freestone band 26 px deep: a projecting cornice, an 18 px
  // field with its emblems in relief (a winged hourglass, a spade crossed with a mattock, a bell, bosses between), a bed mould; every
  // raised edge lit on top and east, undercut dark beneath and west, and the band throwing its shadow on the flint under it
  { k: 'by_memento_frieze', title: 'Memento mori frieze in relief across coursed flint', kind: 'wall', paint() {
    const S = 256, im = mkI(S, LM, 1);
    limeGround(im, 1, 51);
    const rows = fit(S, (k, q) => (k % 2 ? 6 + Math.floor(q * 2) : 9 + Math.floor(q * 3)), 52);
    flintCourses(im, { rows, seed: 53, gap: 1, sq: 6, inset: () => 0, w: (k, q, r) => (rows[r] <= 7 ? 4 + Math.floor(q * 3) : 6 + Math.floor(q * 5)) });
    pinChips(im, 54);
    jointShade(im, -1);
    // the band: cornice 100..103, its undercut 104, the field 105..122, bed mould 123..125, the band's shadow on the flint 126..127
    const fy = 100, Fs = field(55, S, 5, 4);
    for (let x = 0; x < S; x++) {
      [3.2, 2.6, 2, 1.2].forEach((t, j) => P(im, x, fy + j, idx(LM, t)));
      P(im, x, fy + 4, idx(LM, 0.3));
      for (let j = 5; j < 23; j++) P(im, x, fy + j, idx(LM, 1 + (Fs(x, j * 3) > 0.55 ? 0.4 : 0) - (j === 5 ? 0.6 : 0)));
      [2.4, 1.8, 1].forEach((t, j) => P(im, x, fy + 23 + j, idx(LM, t)));
      lift(im, x, fy + 26, -2); lift(im, x, fy + 27, -1); }
    // the joints of the frieze stones, between the emblems
    for (const jx of [38, 77, 112, 166, 205, 240]) for (let j = 0; j < 26; j++) { P(im, jx, fy + j, idx(LM, j < 4 ? 1 : 0.6)); P(im, jx + 1, fy + j, idx(LM, j < 4 ? 2.6 : 1.9)); }
    // 1. a winged hourglass: frame and bulbs solid, the sand sunk in the upper bulb, feathered wings
    const hg = new Shape(32, 15);
    hg.rect(11, 0, 10, 2, 1); hg.rect(11, 13, 10, 2, 1); hg.poly([[12, 2], [20, 2], [16.6, 7.5], [15.4, 7.5]], 1); hg.poly([[15.4, 7], [16.6, 7], [20, 13], [12, 13]], 1);
    hg.poly([[13.5, 3], [18.5, 3], [16.4, 5.5], [15.6, 5.5]], 2);
    hg.poly([[11, 4], [8, 1], [2, 0], [0, 2], [4, 4], [0, 6], [5, 8], [2, 10], [7, 11], [11, 9]], 1); hg.poly([[21, 4], [24, 1], [30, 0], [32, 2], [28, 4], [32, 6], [27, 8], [30, 10], [25, 11], [21, 9]], 1);
    for (const [a, b, c, d] of [[4, 4, 10, 5], [5, 7, 10, 7], [28, 4, 22, 5], [27, 7, 22, 7]]) hg.line(a, b, c, d, 2, 1);
    // 2. a spade crossed with a mattock, hafts 2 px
    const sp = new Shape(22, 15);
    sp.line(4, 13, 17, 1, 1, 2); sp.rect(15, 0, 5, 2, 1); sp.poly([[0, 11], [4, 8], [8, 12], [4, 15]], 1);
    sp.line(18, 13, 6, 2, 1, 2); sp.poly([[0, 4], [9, 0], [11, 2], [2, 6]], 1);
    // 3. a bell on its stock, the clapper showing under the lip
    const bl = new Shape(16, 15);
    bl.rect(3, 0, 10, 2, 1); bl.rect(7, 2, 2, 1, 1); bl.poly([[5, 3], [11, 3], [11.5, 8], [15, 11], [15, 12], [1, 12], [1, 11], [4.5, 8]], 1); bl.rect(1, 11, 14, 1, 2); bl.ell(8, 13.5, 1.6, 1.6, 1);
    // 4. a boss between the emblems, a sunk ring round its eye
    const ro = new Shape(9, 9); ro.ell(4.5, 4.5, 4.5, 4.5, 1); ro.ring(4.5, 4.5, 1.4, 2.6, 2);
    for (const ox of [0, 128]) { relief(im, hg, ox + 3, fy + 7, LM, 2.6, { shadow: -2 }); relief(im, ro, ox + 43, fy + 10, LM, 2.6, { shadow: -2 }); relief(im, sp, ox + 54, fy + 7, LM, 2.6, { shadow: -2 });
      relief(im, ro, ox + 82, fy + 10, LM, 2.6, { shadow: -2 }); relief(im, bl, ox + 94, fy + 7, LM, 2.6, { shadow: -2 }); relief(im, ro, ox + 117, fy + 10, LM, 2.6, { shadow: -2 }); }
    return settle(shade(im, -1));
  } },
  // 10. the pyre-house wall: the yards' coursed flint, laced every 40 px or so with two courses of thin tile, the lacing breaking
  // joint with itself; the smoke has blackened it from the foot up in three hard bands with ragged tops, the worst at the foot, and
  // low down the ash rakes have scored the soot back to the stone, three tines at a time, 2 px wide
  { k: 'by_pyre_wall', title: 'Pyre-house wall: coursed flint laced with tile, soot-banded from the foot, rake-scored', kind: 'wall', paint() {
    const S = 256, im = mkI(S, LM, 0.9);
    limeGround(im, 1, 61);
    // the flint between the lacing bands: courses of 8..11 (a pinning course of 6 in the taller lifts)
    const lace = [0, 42, 82, 124, 166, 208], LH = 6;
    lace.forEach((ly, b) => { const top = ly + LH, end = b < lace.length - 1 ? lace[b + 1] : S, H = end - top, rows = H >= 40 ? [10, 6, 11, 9, H - 36] : H >= 36 ? [11, 6, 10, H - 27] : [10, 11, H - 21];
      flintCourses(im, { rows, y0: top, seed: 70 + b, gap: 1, sq: 6, inset: () => 0, w: (k, q, r) => (rows[r] <= 7 ? 4 + Math.floor(q * 3) : 6 + Math.floor(q * 5)) }); });
    pinChips(im, 62);
    // the tile lacing: two courses of thin tile (2 px and a 1 px joint), 12..18 long, the upper course breaking joint with the lower
    for (const ly of lace) for (let c = 0; c < 2; c++) { const y = ly + c * 3, ws = fit(S, (k, q) => 12 + Math.floor(q * 7), ly * 3 + c + 5);
      let x = c ? 7 : 0; ws.forEach((w, k) => { const q = hash(k, ly + c, 63), b = 2.6 + (q < 0.3 ? -0.5 : q > 0.75 ? 0.4 : 0);
        for (let j = 0; j < 3; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j;
          if (i === w - 1 || j === 2) { P(im, X, Y, idx(LM, 0.6)); tagSet(im, X, Y, 0); continue; }
          P(im, X, Y, idx(HL, b + (j === 0 ? 0.8 : 0) + (i === w - 2 ? 0.4 : 0) - (i === 0 ? 0.4 : 0))); tagSet(im, X, Y, 2); }
        x += w; }); }
    jointShade(im, -1);
    shade(im, -1);
    // the smoke: three hard bands rising from the foot, each with a ragged top (the soot's tide-marks), darkest at the foot
    const Wb = field(66, S, 5, 6);
    for (let x = 0; x < S; x++) { const w1 = Math.round(Wb(x, 0) * 7), w2 = Math.round(Wb(x, 40) * 9), w3 = Math.round(Wb(x, 90) * 10);
      for (let y = 0; y < S; y++) { const e1 = 206 + w1, e2 = 150 + w2, e3 = 92 + w3, d = y >= e1 ? 3 : y >= e2 ? 2 : y >= e3 ? 1 : 0, tide = y === e1 || y === e2 || y === e3 || y === e2 + 1 || y === e1 + 1; if (d) lift(im, x, y, -d - (tide && d < 3 ? 1 : 0)); } }
    // rake scores: three tines dragged down and across through the foot band, 2 px wide, scraping the soot back two steps
    for (const [x, y, n, dx] of [[34, 222, 16, 0.5], [150, 226, 12, -0.4], [208, 218, 14, 0.3]]) for (let tn = 0; tn < 3; tn++) for (let k = 0; k < n; k++) {
      const xx = x + tn * 5 + Math.round(k * dx), yy = y + k; for (let i = 0; i < 2; i++) lift(im, xx + i, yy, k < n - 3 ? 2 : 1); }
    return im;
  } },
  // 11. the terrace wall rebuilt of old grave kerbs and broken headstones laid as walling: moulded kerbs as stretchers, headstones on
  // their sides showing a shaped shoulder and a broken end (their lettering upside down), earth-bonded, grass in the joints
  { k: 'by_kerb_terrace', title: 'Terrace wall of reused grave kerbs and broken headstones', kind: 'wall', paint() {
    const S = 128, im = mkI(S, DT, 1.2);
    const rows = [12, 8, 13, 7, 12, 9, 14, 8, 12, 9, 12, 12];
    let y = 0;
    rows.forEach((h, r) => {
      const kerb = h <= 9; let x = -Math.floor(hash(r, 1, 71) * 20);
      while (x < S) {
        const q = hash(x + 40, r, 72), w = kerb ? 26 + Math.floor(q * 22) : 16 + Math.floor(q * 14), mat = hash(x + 41, r, 73), R = mat < 0.4 ? IR : mat < 0.8 ? LM : ST, b = R === IR ? 2.2 : R === LM ? 1.8 : 2.4;
        const sh = Math.floor(hash(x + 42, r, 74) * 2), hh = h - 1 - sh, x0 = x, y0 = y + sh;
        const round = !kerb && q > 0.35, broken = !kerb && hash(x + 43, r, 75) < 0.6, rad = Math.min(5, hh >> 1), dirL = q > 0.65;
        for (let j = 0; j < hh; j++) for (let i = 0; i < w - 1; i++) {
          if (round) { const ci = dirL ? i : w - 2 - i; if (ci < rad) { const dx = rad - ci - 0.5, dy = Math.max(0, Math.abs(j + 0.5 - hh / 2) - (hh / 2 - rad)); if (dx * dx + dy * dy > rad * rad) continue; } }
          if (broken) { const bi = dirL ? w - 2 - i : i; if (bi < 3 && hash(j, x0, 76) * 3 > bi + 0.5) continue; }
          if (kerb && (i + j < 2 || (w - 2 - i) + j < 2)) continue;                                           // the kerb's chamfered ends
          let t = b; if (j === 0) t += 1.2; else if (j === hh - 1) t -= 1; if (i === w - 2) t += 0.5; else if (i === 0) t -= 0.6;
          if (kerb && (j === 2 || j === 3)) t += 0.6; if (kerb && j === 4) t -= 0.9;                       // the chamfer along its top, lit, its lower arris dark
          if (j >= hh - 3 && j < hh - 1 && hash((x0 + i) >> 2, j, 81) < 0.5) t -= 0.7;                       // the damp foot of each stone
          P(im, x0 + i, y0 + j, idx(R, t)); tagSet(im, x0 + i, y0 + j, 2);
        }
        if (!kerb && hh >= 9 && hash(x + 44, r, 77) < 0.36) letters(im, x0 + 4 + (dirL ? rad : 0), y0 + 3, w - 14 - rad, Math.min(2, Math.floor((hh - 3) / 4)), R === IR ? idx(ST, 2.8) : idx(LM, 1), undefined, x0 + r * 7, { lh: 4 });
        x += w;
      }
      // the stepped batter: each course set back from the one below, so every course's top shows as a lit tread 2 px deep
      for (let xx = 0; xx < S; xx++) if (tagAt(im, xx, y) && hash(xx >> 3, r, 78) < 0.9) { P(im, xx, y, idx(LM, 2.6)); if (tagAt(im, xx, y + 1)) P(im, xx, y + 1, idx(LM, 1.8)); }
      y += h;
    });
    jointShade(im, -1);
    // grass and a little moss lodged in the earth joints
    for (let k = 0; k < 18; k++) { const x = Math.floor(hash(k, 1, 79) * S), yy = Math.floor(hash(k, 2, 79) * S); if (tagAt(im, x, yy) || tagAt(im, x + 2, yy)) continue;
      for (const [i, j, t] of [[0, 0, 2], [1, -1, 3], [2, 0, 2.4], [1, 0, 1.4], [3, -1, 2], [2, -2, 3.4]]) if (!tagAt(im, x + i, yy + j)) P(im, x + i, yy + j, idx(GR, t)); }
    return settle(shade(im, -1));
  } },
];

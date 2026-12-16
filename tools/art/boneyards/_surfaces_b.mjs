// The Bone Yards surfaces, part B: five more walls (roster in _surfaces_a.mjs).
//  by_yew_mass | by_lychgate_frame | by_memento_frieze | by_pyre_wall | by_kerb_terrace
import { shade, rubble, pinChips, herring, settle, P, G, idx, hash, lift, field, mkI, fit, nodule, flintTone, jointShade, flintCourses, limeGround, ashlarBlock, letters, pebble, spray, mass, board, post,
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
  // 7. an old yew's crown: flat sprays in tiers, dark gaps of shade, the fluted, flaking red-brown trunk showing between
  { k: 'by_yew_mass', title: 'Old yew: flat needle sprays and the fluted red trunk', kind: 'wall', paint() {
    const S = 128, im = mkI(S, LF, 1), F = field(3, S, 5, 4);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(LF, F(x, y) > 0.2 ? 2 : F(x, y) < -0.3 ? 0 : 1));
    // the trunk: a twisting fluted bole, flutes in four tones, bark flaking off in plates
    const tw = (y) => Math.round(Math.sin((y / S) * 6.2832) * 3 + Math.sin((y / S) * 12.566 + 1) * 1.5);
    for (let y = 0; y < S; y++) { const x0 = 18 + tw(y), w = 26;
      for (let i = 0; i < w; i++) { const u = i / w, fl = Math.sin(u * Math.PI * 5 + y * 0.04) ; const t = (fl > 0.5 ? 1 : fl < -0.5 ? -1 : 0) + (u > 0.7 ? 1 : u < 0.16 ? -1 : 0);
        P(im, x0 + i, y, t >= 2 ? idx(RU, 2) : t === 1 ? idx(RU, 1) : t === 0 ? idx(WD, 1.6) : idx(WD, 0.8)); }
      P(im, x0 - 1, y, idx(LF, 0)); P(im, x0 + w, y, idx(LF, 0)); }
    for (let k = 0; k < 16; k++) { const y = Math.floor(hash(k, 1, 9) * S), x = 18 + tw(y) + 3 + Math.floor(hash(k, 2, 9) * 19), w = 3 + Math.floor(hash(k, 3, 9) * 3), h = 4 + Math.floor(hash(k, 4, 9) * 5);
      for (let j = 0; j < h; j++) for (let i = 0; i < w - (j > h - 2 ? 1 : 0); i++) P(im, x + i, y + j, idx(WD, j === 0 ? 2.8 : i === w - 1 ? 2.4 : 2)); lift(im, x - 1, y + h, -1); }   // a flake of paler fresh bark
    // a limb leaving the bole up to the right
    for (let k = 0; k < 60; k++) { const x = 42 + k, y = 70 - Math.round(k * 0.55 + Math.sin(k * 0.12) * 2), w = Math.max(2, 7 - Math.floor(k / 11));
      for (let j = 0; j < w; j++) P(im, x, y + j, idx(RU, j === 0 ? 1.8 : j === w - 1 ? 0.2 : 1)); }
    // the needle sprays, in three layers from the shade outward, clumped in tiers that droop from their branchlets
    const clumps = [];
    for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) clumps.push([c * 22 + Math.floor(hash(c, r, 21) * 14) + (r % 2) * 11, r * 19 + Math.floor(hash(c, r, 22) * 9), hash(c, r, 23)]);
    for (const layer of [0, 1, 2]) for (const [cx, cy, q] of clumps) {
      if (hash(cx, cy, 30 + layer) > [0.9, 0.62, 0.42][layer]) continue;
      const ox = cx + (layer - 1) * 5, oy = cy + layer * 3, n = 4 + Math.floor(q * 3), b = [0.4, 1.1, 1.8][layer];
      if (layer === 2 && ox % S > 14 && ox % S < 46 && hash(cx, cy, 40) < 0.5) continue;           // leave the trunk showing
      for (let s = 0; s < n; s++) { const dir = s % 2 ? 1 : -1, len = 6 + Math.floor(hash(s, cx + cy, 25) * 8), dy = -2 + s * 2 + Math.floor(hash(s, cx, 26) * 2);
        spray(im, ox, oy + dy, len, dir, b + (dir > 0 ? 0.3 : 0), s + cx, { arch: 2.2, nl: 2 + (layer === 2 ? 0.4 : 0), tw: layer ? RU : LF }); }
    }
    return settle(im);
  } },
  // 8. lych-gate framing: oak posts on a sill, a cambered tie-beam, carved arch-braces meeting under it, a flint dwarf wall
  // between the posts, and the shingled pent over the beam
  { k: 'by_lychgate_frame', title: 'Lych-gate framing: oak posts, arch-braces, shingled pent', kind: 'wall', paint() {
    const S = 256, im = mkI(S, DP, 0.6);
    // the open bays behind the frame: deep shade, a little of the yard's night showing low down
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) P(im, x, y, idx(DP, y > 40 && y < 206 && hash(x >> 3, y >> 3, 3) < 0.2 ? 1 : 0.6));
    // the flint dwarf wall, y 214..245 (field cobbles, uncoursed), and its oak sill rail on top
    const dw = mkI(S, LM, 0.9); limeGround(dw, 0.9, 41); dw.T = null; rubble(dw, { seed: 17, tries: 2600, w: (f, q) => 5 + Math.floor(q * 5), h: (f, q) => 4 + Math.floor(q * 3), draw: (x, y, w, h, k) => nodule(dw, x, y, w, h, { ...flintTone(hash(k, 5, 17)), seed: 1700 + k, whole: hash(k, 6, 17) < 0.5, cortex: 0.25 }) }); jointShade(dw, -1);
    for (let y = 214; y < 246; y++) for (let x = 0; x < S; x++) P(im, x, y, G(dw, x, y - 214));
    for (let x = 0; x < S; x++) { [2.6, 2, 1.6, 1.2, 0.6].forEach((t, j) => P(im, x, 209 + j, idx(WD, t))); lift(im, x, 214, -1); }
    // the ground sill under it all: a squared oak sill on a freestone plinth
    for (let x = 0; x < S; x++) { [2.2, 1.6, 1.4, 1, 0.6].forEach((t, j) => P(im, x, 246 + j, idx(WD, t))); [2.4, 1.8, 1.4, 1.2, 0.6].forEach((t, j) => P(im, x, 251 + j, idx(LM, t + (x % 32 === 0 ? -1 : 0)))); }
    // the tie-beam (cambered: deeper at mid-span), chamfered on its soffit with run-out stops
    for (let x = 0; x < S; x++) { const u = (x % 64) / 64, cam = Math.round(Math.sin(u * Math.PI) * 2);
      for (let j = 0; j < 8 + cam; j++) P(im, x, 20 + j, idx(WD, j === 0 ? 2.8 : j === 1 ? 2.2 : j === 7 + cam ? 0.8 : j === 6 + cam ? 1.2 : 1.8 - (hash(x >> 3, j, 5) < 0.15 ? 0.8 : 0))); }
    // the arch-braces: each bay a four-centred arch, two curved braces springing from the posts to meet under the beam
    for (const bx of [0, 64, 128, 192]) {
      const sh = new Shape(64, 70);
      for (let t = 0; t <= 60; t++) { const a = (t / 60) * (Math.PI / 2); const lx = 8 + (1 - Math.cos(a)) * 24, ly = 66 - Math.sin(a) * 38; sh.rect(Math.round(lx), Math.round(ly), 5, 4, 1); const rx = 56 - (1 - Math.cos(a)) * 24; sh.rect(Math.round(rx) - 5, Math.round(ly), 5, 4, 1); }
      sh.rect(26, 26, 12, 4, 1);
      for (let j = 0; j < 70; j++) for (let i = 0; i < 64; i++) if (sh.get(i, j)) { const up = !sh.get(i, j - 1), dn = !sh.get(i, j + 1), rt = !sh.get(i + 1, j), lf = !sh.get(i - 1, j);
        const inner = dn && j > 30; P(im, bx + i, 26 + j - 20 + 2, idx(WD, 1.8 + (up || rt ? 0.9 : 0) - (dn || lf ? 1 : 0) - (inner ? 0.3 : 0))); }
      // the carving on each brace: a sunk hollow line following the curve, and a small carved leaf where the braces meet
      for (let t = 4; t <= 56; t++) { const a = (t / 60) * (Math.PI / 2), ly = Math.round(66 - Math.sin(a) * 38) + 8; P(im, bx + Math.round(8 + (1 - Math.cos(a)) * 24) + 2, ly + 1, idx(WD, 0.8)); P(im, bx + Math.round(56 - (1 - Math.cos(a)) * 24) - 3, ly + 1, idx(WD, 0.8)); }
      for (const [i, j, t] of [[30, 34, 2.8], [31, 34, 2.4], [32, 34, 2.8], [33, 34, 2.4], [31, 35, 1.4], [32, 35, 2], [31, 36, 1], [32, 36, 1.4]]) P(im, bx + i, j, idx(WD, t));
    }
    // the posts, 8 wide, jowled at the head where they take the beam
    for (const px of [0, 64, 128, 192]) { for (let y = 28; y < 246; y++) for (let i = 0; i < 8; i++) P(im, px + i - 4, y, idx(WD, 1.8 + (i === 0 ? -1 : i === 7 ? 1 : i === 6 ? 0.4 : 0) - (hash(i, (y + px) >> 3, 7) < 0.12 && i > 0 && i < 7 ? 0.8 : 0)));
      for (let y = 28; y < 34; y++) for (let i = -2; i < 10; i++) P(im, px + i - 4, y, idx(WD, 2 + (y === 28 ? 0.8 : 0) + (i === 9 ? 0.8 : i === -2 ? -1 : 0) - (y === 33 ? 1 : 0)));
      for (const yy of [40, 150, 226]) { P(im, px - 1, yy, idx(WD, 0.6)); P(im, px, yy, idx(WD, 3)); P(im, px - 1, yy + 1, idx(WD, 0.8)); P(im, px, yy + 1, idx(WD, 1.4)); } }   // oak pegs
    // the shingled pent over the beam: three courses of riven oak shingles, butts lit, joints staggered, y 0..19
    for (let c = 0; c < 4; c++) { const y0 = c * 5, off = (c % 2) * 3;
      for (let x = 0; x < S; x++) { const k = Math.floor((x + off) / 6), q = hash(k, c, 61), xi = (x + off) % 6;
        for (let j = 0; j < 5; j++) { let t = 1.6 + (q < 0.3 ? -0.5 : q > 0.75 ? 0.4 : 0); if (j === 4) t = 2.8 + (q > 0.5 ? 0.3 : 0); else if (j === 3) t += 0.4; if (xi === 0) t = 0.6; if (xi === 5 && j < 4) t += 0.4; P(im, x, y0 + j, idx(BK, t)); } } }
    for (let x = 0; x < S; x++) { P(im, x, 19, idx(WD, 3)); lift(im, x, 20, -1); }
    return settle(im);
  } },
  // 9. memento mori frieze: the yards' coursed flint, crossed by one carved freestone band 26 px deep: a projecting cornice, an 18 px
  // field with its emblems in relief (a winged hourglass, a spade crossed with a mattock, a bell, roses between), a bed mould; every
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
      for (let j = 5; j < 23; j++) P(im, x, fy + j, idx(LM, 1.6 + (Fs(x, j * 3) > 0.45 ? -0.4 : 0) - (j === 5 ? 0.6 : 0)));
      [2.4, 1.8, 1].forEach((t, j) => P(im, x, fy + 23 + j, idx(LM, t)));
      lift(im, x, fy + 26, -2); lift(im, x, fy + 27, -1); }
    // the joints of the frieze stones, between the emblems
    for (const jx of [38, 77, 112, 166, 205, 240]) for (let j = 0; j < 26; j++) { P(im, jx, fy + j, idx(LM, j < 4 ? 1 : 0.6)); P(im, jx + 1, fy + j, idx(LM, j < 4 ? 2.6 : 1.9)); }
    // 1. a winged hourglass: frame and bulbs solid, the sand sunk in the upper bulb, feathered wings
    const hg = new Shape(32, 15);
    hg.rect(11, 0, 10, 2, 1); hg.rect(11, 13, 10, 2, 1); hg.poly([[12, 2], [20, 2], [16.6, 7.5], [15.4, 7.5]], 1); hg.poly([[15.4, 7], [16.6, 7], [20, 13], [12, 13]], 1);
    hg.poly([[13.5, 3], [18.5, 3], [16.4, 5.5], [15.6, 5.5]], 2);
    hg.poly([[11, 5], [5, 2], [0, 3], [2, 6], [0, 8], [4, 10], [11, 9]], 1); hg.poly([[21, 5], [27, 2], [32, 3], [30, 6], [32, 8], [28, 10], [21, 9]], 1);
    for (const [a, b, c, d] of [[3, 5, 10, 6], [3, 8, 10, 8], [29, 5, 22, 6], [29, 8, 22, 8]]) hg.line(a, b, c, d, 2, 1);
    // 2. a spade crossed with a mattock, hafts 2 px
    const sp = new Shape(22, 15);
    sp.line(4, 13, 17, 1, 1, 2); sp.rect(15, 0, 5, 2, 1); sp.poly([[0, 11], [4, 8], [8, 12], [4, 15]], 1);
    sp.line(18, 13, 6, 2, 1, 2); sp.poly([[0, 4], [9, 0], [11, 2], [2, 6]], 1);
    // 3. a bell on its stock, the clapper showing under the lip
    const bl = new Shape(16, 15);
    bl.rect(3, 0, 10, 2, 1); bl.rect(7, 2, 2, 1, 1); bl.poly([[5, 3], [11, 3], [11.5, 8], [15, 11], [15, 12], [1, 12], [1, 11], [4.5, 8]], 1); bl.rect(1, 11, 14, 1, 2); bl.ell(8, 13.5, 1.6, 1.6, 1);
    // 4. a rose: five lobes round a sunk eye
    const ro = new Shape(9, 9); for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * 1.2566; ro.ell(4.5 + Math.cos(a) * 2.4, 4.5 + Math.sin(a) * 2.4, 2, 2, 1); } ro.ell(4.5, 4.5, 1.2, 1.2, 2);
    for (const ox of [0, 128]) { relief(im, hg, ox + 3, fy + 7, LM, 2.4, { shadow: -2 }); relief(im, ro, ox + 43, fy + 10, LM, 2.4, { shadow: -2 }); relief(im, sp, ox + 54, fy + 7, LM, 2.4, { shadow: -2 });
      relief(im, ro, ox + 82, fy + 10, LM, 2.4, { shadow: -2 }); relief(im, bl, ox + 94, fy + 7, LM, 2.4, { shadow: -2 }); relief(im, ro, ox + 117, fy + 10, LM, 2.4, { shadow: -2 }); }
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
          let t = b; if (j === 0) t += 1.2; else if (j === hh - 1) t -= 1; if (i === w - 2) t += 0.5; else if (i === 0) t -= 0.6;
          if (kerb && j === 2) t -= 1.2; if (kerb && j === 1) t += 0.5;                                  // the kerb's moulded roll and its groove
          if (j >= hh - 3 && j < hh - 1 && hash((x0 + i) >> 2, j, 81) < 0.5) t -= 0.7;                       // the damp foot of each stone
          P(im, x0 + i, y0 + j, idx(R, t)); tagSet(im, x0 + i, y0 + j, 2);
        }
        if (!kerb && hh >= 9 && hash(x + 44, r, 77) < 0.36) letters(im, x0 + 4 + (dirL ? rad : 0), y0 + 3, w - 14 - rad, Math.min(2, Math.floor((hh - 3) / 4)), R === IR ? idx(ST, 2.8) : idx(LM, 1), undefined, x0 + r * 7, { lh: 4 });
        x += w;
      }
      // the step: each course set back a little, so the top of the course below shows as a lit tread
      for (let xx = 0; xx < S; xx++) if (tagAt(im, xx, y) && hash(xx >> 3, r, 78) < 0.9) P(im, xx, y, idx(LM, 2.6));
      y += h;
    });
    jointShade(im, -1);
    // grass and a little moss lodged in the earth joints
    for (let k = 0; k < 18; k++) { const x = Math.floor(hash(k, 1, 79) * S), yy = Math.floor(hash(k, 2, 79) * S); if (tagAt(im, x, yy) || tagAt(im, x + 2, yy)) continue;
      for (const [i, j, t] of [[0, 0, 2], [1, -1, 3], [2, 0, 2.4], [1, 0, 1.4], [3, -1, 2], [2, -2, 3.4]]) if (!tagAt(im, x + i, yy + j)) P(im, x + i, yy + j, idx(GR, t)); }
    return settle(shade(im, -1));
  } },
];

// Drowned Wharf surfaces, part B: five more walls (nets, tabby, the sluice house, wrack, mussels). Roster in _surfaces_a.mjs.
//  wh_net_wall | wh_tabby | wh_sluice_frame | wh_wrack_curtain | wh_mussel_bed
import { roll, P, T, G, glyph, h3, mkI, grainH, grainV, trenail, washer, barnacle, strand, pebble, glint, ropeH, cyl, cylH, lift, field, idx, TAR, WD, BL, RG, LF, GR, SL, BN, EA, DT, WA, MI, MO, CL, IR, RU, ST, DP, GM, LM, HL } from './_surfaces_kit.mjs';

const S = 128;

// 6. nets drying on a black tarred wall: head-ropes swagged between pegs with cork floats, the mesh gathered in folds, a weighted foot
function netWall() {
  const im = mkI(S, TAR, 1);
  // the wall behind: upright tarred boards, almost black
  for (let x = 0; x < S; x++) { const bx = x % 11, b = [1, 1.4, 0.8][Math.floor(x / 11) % 3]; for (let y = 0; y < S; y++) T(im, x, y, TAR, bx === 0 ? 0.2 : bx === 10 ? b + 0.8 : b); }
  grainV(im, 0, 0, S, S, TAR, 1.1, 5, { n: 14 });
  // the peg rail and its pegs
  for (let x = 0; x < S; x++) for (let j = 0; j < 4; j++) T(im, x, 3 + j, WD, j === 0 ? 3 : j === 3 ? 0.6 : 1.8);
  const pegs = [6, 34, 70, 98];
  for (const px of pegs) glyph(im, px - 2, 2, '.aab.|cdddb|.eee.', { a: WD[3], b: WD[4], c: WD[1], d: WD[2], e: WD[1] });
  // two nets: one from 6 to 70 (two swags), one from 70 back round to 6 (two swags), different mesh and dye
  const nets = [{ x0: 6, x1: 70, mesh: 7, R: RG, b: 2.2, sag: 7, ph: 0.3, foot: 104 }, { x0: 70, x1: 134, mesh: 8, R: BL, b: 2, sag: 9, ph: 2.1, foot: 110 }];
  for (const N of nets) {
    const span = N.x1 - N.x0, rope = (x) => { const u = ((x - N.x0) % 32) / 32; return 7 + Math.round(N.sag * Math.sin(Math.PI * u)); };
    // folds: the net hangs gathered, so the mesh is crowded in the valleys and opened on the crests; crests lit, valleys dark
    const fold = (x, y) => 2.4 * Math.sin((2 * Math.PI * (x - N.x0)) / 21 + N.ph) * Math.min(1, (y - 8) / 30);
    for (let x = N.x0; x < N.x1; x++) { const r0 = rope(x);
      for (let y = r0 + 2; y < N.foot; y++) {
        const v = y - r0, u = x + fold(x, y) + v * 0.08 * Math.sin(x * 0.2), sh = Math.cos((2 * Math.PI * (x - N.x0)) / 21 + N.ph);
        const m = N.mesh, a = ((u + v * 0.75) % m + m) % m, c = ((u - v * 0.75) % m + m) % m;
        const onA = a < 1, onC = c < 1;
        if (onA && onC) { T(im, x, y, N.R, N.b + 1.4 + (sh > 0.3 ? 0.5 : 0)); continue; }                                  // a knot
        if (onA || onC) T(im, x, y, N.R, N.b + (sh > 0.4 ? 0.9 : sh < -0.4 ? -0.9 : 0) + (onA ? 0.2 : -0.2));             // the twine, three tones by the fold
        else if (sh < -0.5) lift(im, x, y, -0.6);                                                                             // the wall darker in a fold's shadow
      } }
    // the head-rope with its cork floats, and the foot-rope with lead sinkers
    for (let x = N.x0; x < N.x1; x++) { const r0 = rope(x); T(im, x, r0, RG, 3.2); T(im, x, r0 + 1, RG, 1.8); }
    for (let x = N.x0 + 5; x < N.x1 - 3; x += 9) { const r0 = rope(x + 2); glyph(im, x, r0 - 1, '.ab.|cdde|.ff.', { a: WD[4], b: WD[5], c: WD[2], d: WD[3], e: WD[4], f: WD[2] }); }
    for (let x = N.x0; x < N.x1; x++) { const fy = N.foot + Math.round(1.5 * Math.sin((x - N.x0) * 0.3)); T(im, x, fy, N.R, N.b + 0.8); T(im, x, fy + 1, N.R, N.b - 0.8); }
    for (let x = N.x0 + 3; x < N.x1 - 3; x += 8) { const fy = N.foot + Math.round(1.5 * Math.sin((x + 1 - N.x0) * 0.3)); glyph(im, x, fy + 1, 'ab|cd', { a: ST[2], b: ST[3], c: ST[1], d: ST[1] }); }
  }
  // a coil of spare line hanging on the peg between the nets
  { const cx = 70, cy = 18; for (let a = 0; a < 3; a++) for (let t = 0; t < 40; t++) { const ang = (t / 40) * Math.PI * 2, rx = 6 - a, ry = 9 - a, x = cx + Math.round(Math.cos(ang) * rx), y = cy + Math.round(Math.sin(ang) * ry);
    T(im, x, y, RG, 2.4 + (Math.cos(ang) > 0.3 ? 0.8 : Math.cos(ang) < -0.5 ? -0.8 : 0) + (a === 1 ? 0.3 : 0)); } }
  return im;
}

// 7. tabby: lime and oyster-shell concrete cast in shuttered lifts; the render flaked away in places to the packed shells
function tabby() {
  const im = mkI(S, LM, 1), F = field(71, S, 6, 3), LIFT = 32;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const ly = (y + 16) % LIFT, f = F(x, y);
    let t = 0.4 + (f > 0.5 ? 0.25 : 0);
    if (ly === 0) t = 0; else if (ly === 1) t = 1.2;                                   // the lift joint: a cold line with a lit lip under it
    else if (ly % 8 === 0 && h3(x >> 3, y, 4) < 0.55) t = 0.1;                                                    // the shuttering boards' imprint
    T(im, x, y, LM, t);
  }
  // putlog holes where the shuttering was pinned, along each lift joint
  for (let l = 0; l < 4; l++) for (const px of [(l * 37 + 12) % S, (l * 37 + 76) % S]) glyph(im, px, l * LIFT + 16 - 2, 'aaaa|abbc|abbc|dddd', { a: LM[0], b: EA[0], c: LM[0], d: LM[2] });
  // where the render has fallen: the shell-packed core, the broken edge shadowing in at the top and lit along the bottom
  const holes = [[30, 20, 20, 12, 1], [94, 52, 16, 10, 2], [56, 88, 22, 13, 3], [8, 104, 12, 9, 4], [110, 6, 13, 8, 5]];
  for (const [cx, cy, rx, ry, sd] of holes) {
    const inH = (x, y) => { const dx = (x - cx) / rx, dy = (y - cy) / ry, a = Math.atan2(dy, dx), r = Math.hypot(dx, dy) * (1 + 0.22 * Math.sin(a * 3 + sd) + 0.12 * Math.sin(a * 7 + sd * 2)); return r < 1; };
    for (let y = cy - ry - 3; y <= cy + ry + 3; y++) for (let x = cx - rx - 3; x <= cx + rx + 3; x++) {
      if (inH(x, y)) { T(im, x, y, LM, 0.2); if (!inH(x, y - 1)) T(im, x, y, EA, 0.4); else if (!inH(x, y - 2)) T(im, x, y, EA, 1); }
      else if (inH(x, y - 1)) T(im, x, y, LM, 1.5);                                     // the lit broken lip below
      else if (inH(x + 1, y)) T(im, x, y, LM, 0.5);
    }
    // the whole shells packed in it, stacked flat and tilted, lit on their tops
    for (let sy = cy - ry + 2; sy < cy + ry; sy += 3) for (let sx = cx - rx - 2 + ((sy * 3) % 5); sx < cx + rx; sx += 5 + Math.floor(h3(sx, sy, sd) * 3)) { const w = 4 + Math.floor(h3(sx, sy, sd + 1) * 4);
      if (!inH(sx, sy) || !inH(sx + w - 1, sy + 2) || !inH(sx, sy - 1)) continue;
      shellSec(im, sx, sy, w, h3(sx, sy, sd + 2) < 0.5 ? 1 : -1, 0.6 + h3(sx, sy, sd + 3) * 0.7); }
  }
  // shell grit in the lime: little flat flecks lying with the lifts
  for (let k = 0; k < 70; k++) { const x = Math.floor(h3(k, 5, 92) * S), y = Math.floor(h3(k, 6, 92) * S), w = 2 + (k % 3); for (let i = 0; i < w; i++) T(im, x + i, y, LM, i === w - 1 ? 2 : 1.4); }
  // shells peeping through the intact render, and water stains running down from the lift joints
  for (let k = 0; k < 14; k++) { const x = Math.floor(h3(k, 1, 90) * S), y = Math.floor(h3(k, 2, 90) * S); if ((y + 16) % LIFT < 4) continue; shellSec(im, x, y, 4 + (k % 3), k % 2 ? 1 : -1, 1); }
  for (let k = 0; k < 7; k++) { const x = Math.floor(h3(k, 3, 91) * S), y = (k % 4) * LIFT + 18, len = 10 + Math.floor(h3(k, 4, 91) * 16); for (let j = 0; j < len; j++) { lift(im, x, y + j, -1); if (j < len - 4) lift(im, x + 1, y + j, -1); } }
  return im;
}
// an oyster shell in section, w wide: a shallow curved plate (cupped up or down), lit on its top, dark beneath
function shellSec(im, x, y, w, cup, b) {
  for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, dy = Math.round(cup * (Math.pow(2 * u - 1, 2) - 1) * 1.2);
    T(im, x + i, y + dy, BN, b + 0.9 + (i === w - 1 ? 0.3 : 0)); T(im, x + i, y + dy + 1, BN, b - 0.2); if (i > 0 && i < w - 1) T(im, x + i, y + dy + 2, BN, b - 1.2); }
}

// 8. the sluice house's framing: oak posts and rails, raking braces, iron knees and straps, dark plank infill
function sluiceFrame() {
  const im = mkI(S, WD, 1.2);
  // the infill: upright boards, dark, behind everything
  for (let x = 0; x < S; x++) { const bx = (x + 3) % 9, b = [0.8, 1.2, 0.6, 1][Math.floor((x + 3) / 9) % 4]; for (let y = 0; y < S; y++) T(im, x, y, WD, bx === 0 ? 0.2 : bx === 8 ? b + 0.7 : b); }
  grainV(im, 0, 0, S, S, WD, 1.1, 8, { n: 18 });
  const PW = 12, RH = 10;
  // braces first (the posts and rails lie over their ends): bay (col, row) brace direction
  const brace = (bx, by, dir, sd) => { const x0 = bx * 64 + PW, y0 = by * 64 + RH, w = 64 - PW, h = 64 - RH, th = 9;
    for (let y = y0; y < y0 + h; y++) { const t = (y - y0) / h, cx = dir > 0 ? x0 + (1 - t) * (w - th) : x0 + t * (w - th);
      for (let i = -3; i < th + 2; i++) { const x = Math.round(cx) + i; if (i < 0) { if (i > -3) lift(im, x, y + 2, -1); continue; } if (i >= th) continue;
        T(im, x, y, WD, (i === 0 ? 1.3 : i === th - 1 ? 3.1 : i === 1 ? 1.9 : 2.3) + (dir > 0 && i < 2 ? 0.3 : 0)); } }
    for (let g = 0; g < 4; g++) { const t0 = h3(g, sd, 3) * 0.8, len = 10 + Math.floor(h3(g, sd, 4) * 10), gi = 2 + Math.floor(h3(g, sd, 5) * 5);
      for (let k = 0; k < len; k++) { const t = t0 + k / h; if (t >= 1) break; const y = y0 + Math.round(t * h), cx = dir > 0 ? x0 + (1 - t) * (w - th) : x0 + t * (w - th); T(im, Math.round(cx) + gi, y, WD, 2.2); } }
    // an iron strap and through-bolt at the brace's middle
    const ym = y0 + (h >> 1), cxm = Math.round(dir > 0 ? x0 + 0.5 * (w - th) : x0 + 0.5 * (w - th)); for (let i = -1; i <= th; i++) { T(im, cxm + i, ym, IR, 3.4); T(im, cxm + i, ym + 1, IR, 2); T(im, cxm + i, ym + 2, IR, 0.8); }
    glyph(im, cxm + 3, ym, 'ab|cd', { a: IR[3], b: IR[5], c: IR[2], d: IR[3] }); };
  brace(0, 0, 1, 1); brace(1, 0, -1, 2); brace(0, 1, -1, 3); brace(1, 1, 1, 4);
  // the rails (sill / girt), shadow under them
  for (const ry of [0, 64]) { for (let x = 0; x < S; x++) { for (let j = 0; j < RH; j++) T(im, x, ry + j, WD, j === 0 ? 3.4 : j === 1 ? 2.8 : j === RH - 1 ? 0.8 : 2.2 + (Math.floor((x + ry) / 43) % 2 ? 0.3 : 0)); lift(im, x, ry + RH, -2); lift(im, x, ry + RH + 1, -1); }
    grainH(im, 0, ry + 2, S, RH - 3, WD, 2.2, 20 + ry, { n: 6 }); }
  // the posts, shadow to the west
  for (const px of [0, 64]) { for (let y = 0; y < S; y++) { for (let i = 0; i < PW; i++) T(im, px + i, y, WD, i === 0 ? 1.3 : i === PW - 1 ? 3.5 : i === PW - 2 ? 2.9 : 2.3 + (Math.floor((y + px) / 50) % 2 ? 0.2 : 0)); lift(im, px - 1, y, -2); lift(im, px - 2, y, -1); }
    grainV(im, px + 1, 0, PW - 2, S, WD, 2.3, 30 + px, { n: 8 }); }
  // iron knees at every post-and-rail joint: L plates with bolts, lit on the top edge and east
  for (const px of [0, 64]) for (const ry of [0, 64]) {
    const kx = px + PW, ky = ry + RH;
    for (let j = 0; j < 14; j++) for (let i = 0; i < 3; i++) T(im, kx + i, ky + j, IR, 2.2 + (i === 2 ? 1 : 0) - (j === 13 ? 1 : 0));
    for (let i = 0; i < 14; i++) for (let j = 0; j < 3; j++) T(im, kx + i, ky + j, IR, 2.4 + (j === 0 ? 1.2 : 0) - (j === 2 ? 0.8 : 0) + (i === 13 ? 0.6 : 0));
    for (let i = 0; i < 6; i++) T(im, kx + 3 + i, ky + 3 + (5 - i), IR, 2.8);                           // the web of the knee
    for (const [dx, dy] of [[6, 1], [11, 1], [1, 6], [1, 11]]) glyph(im, kx + dx - 1, ky + dy - 1, 'ab|cd', { a: IR[3], b: IR[5], c: IR[1], d: IR[2] });
    for (let j = 0; j < 5; j++) P(im, kx + 1, ky + 14 + j, RU[j < 3 ? 1 : 0]);
  }
  // treenails through the rails into the posts
  for (const px of [0, 64]) for (const ry of [0, 64]) { trenail(im, px + 3, ry + 3, WD, 3.4); trenail(im, px + 7, ry + 5, WD, 3.4); }
  return roll(im, -30, -36);
}

// 9. a curtain of bladderwrack over wet black stone: matted drapes of forked olive ribbons with bladders, a dark back layer, a lit front one
function wrack() {
  const im = mkI(S, ST, 1), F = field(13, S, 4, 2);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const r = Math.floor(y / 26), bx = (x + r * 19) % 40, by = y % 26; T(im, x, y, ST, by === 0 || bx === 0 ? 0.2 : by === 1 ? 1.8 : 1 + (F(x, y) > 0.3 ? 0.4 : 0)); }
  for (let k = 0; k < 10; k++) glint(im, Math.floor(h3(k, 7, 42) * S), Math.floor(h3(k, 8, 42) * S), 6, k, CL, 3);
  // a frond: a broad FLAT blade (wavy lobed edges, a dark midrib, no roundness) on a short stipe from its holdfast, forking once into
  // two blades that end in swollen tips; the bladders sit in pairs either side of the midrib inside the blade, outlined and lit;
  // wet, so a glossy moon band shows where the blade turns to the light. Back layer dark and green, front layer olive.
  const frond = (x0, y0, L, layer, sd) => {
    const R = layer ? BL : (h3(sd, 9, 2) < 0.5 ? GR : BL), b = layer ? 1.6 : 1.1, ph = h3(sd, 2, 2) * 6.28, sway = 1.4 + h3(sd, 3, 2) * 1.6;
    const f1 = Math.round(L * (0.26 + 0.1 * h3(sd, 4, 2))), f2 = Math.round(L * (0.58 + 0.12 * h3(sd, 5, 2)));
    const cx = (j, s1, s2) => x0 + Math.sin(j * 0.1 + ph) * sway * Math.min(1, j / 10) + (j > f1 ? s1 * (j - f1) * 0.24 : 0) + (j > f2 ? s2 * (j - f2) * 0.2 : 0);
    const segs = [[0, f1, 0, 0, 3]]; for (const s1 of [-1, 1]) { segs.push([f1 - 1, f2, s1, 0, 2.5]); for (const s2 of [-1, 1]) segs.push([f2 - 1, L - (s1 + s2 > 0 ? 7 : s1 + s2 < 0 ? 2 : 4) - Math.floor(h3(sd, s1 + 2 * s2 + 4, 3) * 4), s1, s2, 1.9]); }
    for (const [ja, jb, s1, s2, w0] of segs) {
      for (let j = ja; j < jb; j++) {
        const c = cx(j, s1, s2), stipe = !s1 && j < 4, hw = stipe ? 0.8 : w0 + 0.6 * Math.sin(j * 0.55 + sd) - (jb - j < 3 && s2 ? (3 - (jb - j)) * 0.5 : 0);
        const xl = Math.round(c - hw), xr = Math.round(c + hw), mid = Math.round(c), y = y0 + j, turn = Math.cos(j * 0.1 + ph) > 0.6;
        T(im, xl - 1, y + 1, TAR, 0.3);
        for (let x = xl; x <= xr; x++) { if (layer && turn && x > mid && x < xr) { T(im, x, y, CL, 3); continue; } T(im, x, y, R, b + (x === mid ? -0.8 : x === xl ? -0.5 : x === xr ? 0.6 : 0)); }
        if (!stipe && j > ja + 3 && jb - j > 4 && (j + sd) % 9 === 0 && xr - xl >= 4) glyph(im, mid - 3, y - 1, '.k..k.|kak.kck|kbk.kbk|.k..k.'.slice(0), { k: idx(R, b - 1.2), a: idx(R, b + 1.4), b: idx(R, b + 0.6), c: layer ? CL[4] : idx(R, b + 2) });
      }
      if (s2) { const c = Math.round(cx(jb, s1, s2)); glyph(im, c - 2, y0 + jb - 1, '.abb.|cdeeb|cdeeb|.cdd.', { a: idx(R, b + 0.4), b: idx(R, b + 1.2), c: idx(R, b - 0.8), d: idx(R, b), e: idx(R, b + 0.6) }); }
    }
    glyph(im, x0 - 2, y0 - 2, '.aaa.|abbba|.bcb.', { a: TAR[1], b: TAR[2], c: TAR[3] });
  };
  for (let r = 0; r < 3; r++) for (let k = 0; k < 7; k++) frond(k * 18 + Math.floor(h3(k, r, 40) * 8) + r * 6, r * 43 + Math.floor(h3(k, r, 41) * 8), 44 + Math.floor(h3(k, r, 43) * 14), 0, r * 10 + k);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) frond(k * 26 + 10 + Math.floor(h3(k, r, 44) * 8) + r * 9, r * 43 + 16 + Math.floor(h3(k, r, 45) * 8), 40 + Math.floor(h3(k, r, 47) * 14), 1, 50 + r * 10 + k);
  return im;
}

// 10. the mussel bed: clumps of glossy blue-black mussels hanging on slimed timber, pearly lips, barnacle crusts settled on them
function musselBed() {
  const im = mkI(S, TAR, 1), F = field(61, S, 5, 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const f = F(x, y); T(im, x, y, TAR, f < -0.3 ? 0.4 : 0.9); }
  // a mussel rasterised at its own angle (never a turned bitmap): a teardrop from the umbo at (x, y) along angle a (0 = straight down)
  const mus = (x, y, L, W, a, sd) => {
    const ca = Math.cos(a), sa = Math.sin(a);
    const hw = (u) => { const base = (W / 2) * (0.58 + 0.42 * Math.sin((Math.PI / 2) * Math.min(1, u / (0.72 * L)))); return u > 0.82 * L ? base * Math.sqrt(Math.max(0, 1 - Math.pow((u - 0.82 * L) / (0.18 * L + 0.5), 2))) : base; };
    for (let j = -W; j <= L + W; j++) for (let i = -W - L; i <= W + L; i++) {
      const u = j * ca - i * sa, v = i * ca + j * sa; if (u < 0 || u > L) continue; const h = hw(u); if (Math.abs(v) > h) continue;
      const q = v / Math.max(0.5, h), edge = Math.abs(v) > h - 1, gl = Math.floor(u / 2.4 + sd * 0.7) % 3 === 2;
      let R = WA, t = 0.8;
      if (edge && q > 0) { R = u > L * 0.55 ? ST : CL; t = u > L * 0.55 ? 4.6 : 3.6; }                       // the lit lip, pearly toward the broad end
      else if (edge) { R = DP; t = 0.3; }
      else if (q > 0.05 && q < 0.6) { R = CL; t = gl ? 1.6 : 2.3; }                                         // the gloss band down the shell
      else if (gl) t = 0.2;                                                                                    // growth lines across it
      T(im, x + i, y + j, R, t);
    }
  };
  const shells = [];
  for (let c = 0; c < 20; c++) { const cx = Math.floor(h3(c, 1, 60) * S), cy = Math.floor(h3(c, 2, 60) * S), n = 9 + Math.floor(h3(c, 3, 60) * 6);
    for (let k = 0; k < n; k++) { const dx = (h3(c, k, 61) - 0.5) * 24, dy = (h3(c, k, 62) - 0.5) * 18; shells.push([cx + Math.round(dx), cy + Math.round(dy), 9 + Math.floor(h3(c, k, 63) * 4), 5 + h3(c, k, 64) * 2, dx * 0.04 + (h3(c, k, 65) - 0.5) * 0.9, c * 3 + k]); } }
  shells.sort((p, q) => p[1] - q[1]);
  for (const [x, y, L, W, a, sd] of shells) mus(x, y, L, W, a, sd);
  // byssus beards in the gaps, barnacles crusted on the shells, a few weed tufts
  for (let k = 0; k < 14; k++) { const x = Math.floor(h3(k, 4, 71) * S), y = Math.floor(h3(k, 5, 71) * S); for (let j = 0; j < 4; j++) { T(im, x, y + j, BL, 2); if (j > 0) T(im, x + 2, y + j, BL, 1.4); } }
  for (let k = 0; k < 22; k++) { const x = Math.floor(h3(k, 1, 70) * S), y = Math.floor(h3(k, 2, 70) * S), n = 2 + Math.floor(h3(k, 3, 70) * 3);
    for (let q = 0; q < n; q++) barnacle(im, x + q * 4 - (q > 1 ? 6 : 0), y + (q > 1 ? 3 : 0), q === 0 ? 5 : 4, 1.2); }
  return im;
}

export const ITEMS = [
  { k: 'wh_net_wall', title: 'Nets drying on pegs over a black tarred wall', kind: 'wall', paint: netWall },
  { k: 'wh_tabby', title: 'Tabby: lime and oyster-shell render flaked to the shell', kind: 'wall', paint: tabby },
  { k: 'wh_sluice_frame', title: 'Sluice-house framing: oak posts, braces, iron knees', kind: 'wall', paint: sluiceFrame },
  { k: 'wh_wrack_curtain', title: 'Bladderwrack curtain over wet black stone', kind: 'wall', paint: wrack },
  { k: 'wh_mussel_bed', title: 'Mussel bed with barnacle crusts on slick timber', kind: 'wall', paint: musselBed },
];

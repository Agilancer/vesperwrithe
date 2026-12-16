// Drowned Wharf surfaces, part B: five more walls (nets, tabby, the sluice house, wrack, mussels). Roster in _surfaces_a.mjs.
//  wh_net_wall | wh_tabby | wh_sluice_frame | wh_wrack_curtain | wh_mussel_bed
import { roll, P, T, G, glyph, h3, mkI, grainH, grainV, trenail, washer, barnacle, strand, pebble, glint, ropeH, cyl, cylH, lift, field, idx, TAR, WD, BL, RG, LF, GR, SL, BN, EA, DT, WA, MI, MO, CL, IR, RU, ST, DP, GM, LM, HL } from './_surfaces_kit.mjs';

const S = 128;

// 6. nets drying on a black tarred wall: head-ropes swagged between pegs with corks, an open diamond lattice, a weighted foot-rope
function netWall() {
  const im = mkI(S, TAR, 1);
  // the wall behind: upright tarred boards, almost black
  for (let x = 0; x < S; x++) { const bx = x % 11, b = [1, 1.4, 0.8][Math.floor(x / 11) % 3]; for (let y = 0; y < S; y++) T(im, x, y, TAR, bx === 0 ? 0.2 : bx === 10 ? b + 0.8 : b); }
  grainV(im, 0, 0, S, S, TAR, 1.1, 5, { n: 14 });
  // the peg rail and its pegs
  for (let x = 0; x < S; x++) for (let j = 0; j < 4; j++) T(im, x, 3 + j, WD, j === 0 ? 3 : j === 3 ? 0.6 : 1.8);
  for (const px of [6, 38, 70, 102]) glyph(im, px - 2, 2, '.aab.|cdddb|.eee.', { a: WD[3], b: WD[4], c: WD[1], d: WD[2], e: WD[1] });
  // two nets hung from the pegs in swags (a swag to every 32): an open diamond lattice of 1 px twine, the strands running down to the
  // right in front (lit) and down to the left behind (dark), a 2 x 2 knot at every crossing; the mesh follows the head-rope's sag
  const nets = [{ x0: 6, x1: 70, m: 8, R: RG, b: 2.1, sag: 6, foot: 100 }, { x0: 70, x1: 134, m: 7, R: BL, b: 2, sag: 8, foot: 108 }];
  for (const N of nets) {
    const rope = (x) => { const u = ((x - N.x0) % 32) / 32; return 8 + Math.round(N.sag * Math.sin(Math.PI * u)); };
    const foot = (x) => N.foot + Math.round(3 * Math.sin((Math.PI * ((x - N.x0) % 32)) / 32));
    for (let x = N.x0; x < N.x1; x++) { const r0 = rope(x), f0 = foot(x);
      for (let y = r0 + 2; y < f0; y++) { const v = y - r0, a = ((x - N.x0 + v) % N.m + N.m) % N.m, c = ((x - N.x0 - v) % N.m + N.m) % N.m;
        if (a === 0 && c === 0) continue; if (c === 0) T(im, x, y, N.R, N.b + 0.8); else if (a === 0) T(im, x, y, N.R, N.b - 0.9); } }
    for (let x = N.x0; x < N.x1; x++) { const r0 = rope(x); for (let y = r0 + 2; y < foot(x); y++) { const v = y - r0, a = ((x - N.x0 + v) % N.m + N.m) % N.m, c = ((x - N.x0 - v) % N.m + N.m) % N.m;
        if (a === 0 && c === 0) glyph(im, x, y, 'ab|cd', { a: idx(N.R, N.b + 1.2), b: idx(N.R, N.b + 1.6), c: idx(N.R, N.b - 0.2), d: idx(N.R, N.b + 0.6) }); } }
    // the head-rope with dull cork floats on it, the foot-rope with lead sinkers
    for (let x = N.x0; x < N.x1; x++) { const r0 = rope(x); T(im, x, r0, RG, 3); T(im, x, r0 + 1, RG, 1.6); const f0 = foot(x); T(im, x, f0, N.R, N.b + 0.8); T(im, x, f0 + 1, N.R, N.b - 0.8); }
    for (let x = N.x0 + 5; x < N.x1 - 3; x += 9) { const r0 = rope(x + 1); glyph(im, x, r0 - 1, 'abc|abc|dde|.d.', { a: idx(DT, 2), b: idx(DT, 2.6), c: idx(DT, 3.2), d: idx(DT, 1.2), e: idx(DT, 2) }); }
    for (let x = N.x0 + 3; x < N.x1 - 3; x += 8) { const f0 = foot(x); glyph(im, x, f0 + 1, 'ab|cd', { a: ST[2], b: ST[3], c: ST[1], d: ST[1] }); }
  }
  return im;
}

// 7. tabby: lime and oyster-shell concrete cast in shuttered lifts, shell crescents all through it, spalled in places
function tabby() {
  const im = mkI(S, LM, 1), LIFT = 32;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const ly = (y + 16) % LIFT, l = Math.floor(((y + 16) % S) / LIFT);
    let t = [0.5, 0.65, 0.45, 0.6][l];
    if (ly === 0) t = 0; else if (ly === 1) t = 1.2; else if (ly % 8 === 0 && h3(x >> 3, y, 4) < 0.55) t = 0.15;                 // lift joint, its lip, the boards' imprint
    T(im, x, y, LM, t); }
  for (let l = 0; l < 4; l++) for (const px of [(l * 37 + 12) % S, (l * 37 + 76) % S]) glyph(im, px, l * LIFT + 16 - 2, 'aaaa|abbc|abbc|dddd', { a: LM[0], b: EA[0], c: LM[0], d: LM[2] });
  // the shells all through it: small crescents (cupped up or down) lying with the lifts, lit on their upper face
  const cres = (x, y, up, b) => { if (up) glyph(im, x, y, 'a..c|.bb.', { a: idx(BN, b), b: idx(BN, b - 0.7), c: idx(BN, b + 0.5) }); else glyph(im, x, y, '.ab.|c..d', { a: idx(BN, b), b: idx(BN, b + 0.5), c: idx(BN, b - 0.8), d: idx(BN, b - 0.4) }); };
  for (let k = 0; k < 230; k++) { const x = Math.floor(h3(k, 1, 92) * S), y = Math.floor(h3(k, 2, 92) * S); if ((y + 16) % LIFT < 3) continue; cres(x, y, h3(k, 3, 92) < 0.5, 0.6 + h3(k, 4, 92) * 0.5); }
  // spalls where the render has fallen: a hard dark upper lip, the shell core inside darker and packed, a lit broken edge below
  const holes = [[30, 20, 18, 10, 1], [94, 54, 14, 9, 2], [58, 90, 20, 11, 3], [110, 104, 10, 7, 4]];
  for (const [cx, cy, rx, ry, sd] of holes) {
    const inH = (x, y) => { const dx = (x - cx) / rx, dy = (y - cy) / ry, a = Math.atan2(dy, dx), r = Math.hypot(dx, dy) * (1 + 0.18 * Math.sin(a * 3 + sd) + 0.1 * Math.sin(a * 7 + sd * 2)); return r < 1; };
    for (let y = cy - ry - 3; y <= cy + ry + 3; y++) for (let x = cx - rx - 3; x <= cx + rx + 3; x++) {
      if (inH(x, y)) { if (!inH(x, y - 1) || !inH(x, y - 2)) T(im, x, y, EA, 0); else T(im, x, y, LM, 0.15); }
      else if (inH(x, y - 1)) T(im, x, y, LM, 1.6); }
    for (let k = 0; k < rx * ry * 0.5; k++) { const x = cx - rx + Math.floor(h3(k, sd, 93) * rx * 2), y = cy - ry + 3 + Math.floor(h3(k, sd, 94) * ry * 2); if (!inH(x, y) || !inH(x + 3, y + 1) || !inH(x, y - 2)) continue; cres(x, y, h3(k, sd, 95) < 0.5, 0.4 + h3(k, sd, 96) * 0.4); }
  }
  for (let k = 0; k < 7; k++) { const x = Math.floor(h3(k, 3, 91) * S), y = (k % 4) * LIFT + 18, len = 10 + Math.floor(h3(k, 4, 91) * 16); for (let j = 0; j < len; j++) { lift(im, x, y + j, -1); if (j < len - 4) lift(im, x + 1, y + j, -1); } }
  return im;
}
function shellSec(im, x, y, w, cup, b) {
  for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, dy = Math.round(cup * (Math.pow(2 * u - 1, 2) - 1) * 1.2);
    T(im, x + i, y + dy, BN, b + 0.9 + (i === w - 1 ? 0.3 : 0)); T(im, x + i, y + dy + 1, BN, b - 0.2); if (i > 0 && i < w - 1) T(im, x + i, y + dy + 2, BN, b - 1.2); }
}

// 8. the sluice house's framing: heavy tarred posts and rails, iron-strapped joints, iron L-knees, short struts, caulked plank infill
function sluiceFrame() {
  const im = mkI(S, TAR, 1.2), PX = [10, 74], RY = [20, 84], PW = 15, RH = 13;
  // caulked plank infill: horizontal planks 8 high, tar-dark, a caulked seam (a black line and a bead of pitch catching the light)
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const py = y % 8, k = y >> 3, b = [1.1, 1.4, 1, 1.3][(k + Math.floor((x + k * 29) / 48)) % 4];
    T(im, x, y, TAR, py === 0 ? 0.1 : py === 1 ? 2.4 : py === 7 ? 0.7 : b); }
  for (let k = 0; k < 16; k++) { const bx = (k * 29 + 13) % S; for (let j = 2; j < 7; j++) { T(im, bx, k * 8 + j, TAR, 0.2); T(im, bx + 1, k * 8 + j, TAR, 2); } }
  grainH(im, 0, 0, S, S, TAR, 1.2, 7, { n: 30 });
  // the rails (behind the posts) and the posts, tar-dark oak, lit top and east
  for (const ry of RY) { for (let x = 0; x < S; x++) for (let j = 0; j < RH; j++) T(im, x, ry + j, TAR, j === 0 ? 3.2 : j === 1 ? 2.6 : j === RH - 1 ? 0.3 : j === RH - 2 ? 1 : 2); for (let x = 0; x < S; x++) { lift(im, x, ry + RH, -1); lift(im, x, ry + RH + 1, -1); }
    grainH(im, 0, ry + 2, S, RH - 4, TAR, 2, ry, { n: 6 }); }
  for (const px of PX) { for (let y = 0; y < S; y++) { for (let i = 0; i < PW; i++) T(im, px + i, y, TAR, i === 0 ? 1 : i === 1 ? 1.6 : i === PW - 1 ? 3.2 : i === PW - 2 ? 2.7 : 2.2); lift(im, px - 1, y, -1); lift(im, px - 2, y, -1); }
    grainV(im, px + 2, 0, PW - 4, S, TAR, 2.2, px, { n: 8 }); }
  // short raking struts across the lower inside corners, the iron L-knees in the upper ones
  for (const px of PX) for (const ry of RY) {
    for (const dir of [-1, 1]) { const x0 = dir > 0 ? px + PW : px - 1, y0 = ry + RH;
      // an iron L-knee: a 3 px leg down the post and a 3 px leg along under the rail, the corner filled solid, bolts in pairs
      for (let j = 0; j < 14; j++) for (let i = 0; i < 3; i++) T(im, x0 + dir * i, y0 + j, IR, 2.2 + (dir > 0 ? (i === 2 ? 0.8 : 0) : (i === 0 ? 0.8 : 0)) - (j === 13 ? 1 : 0));
      for (let i = 0; i < 14; i++) for (let j = 0; j < 3; j++) T(im, x0 + dir * i, y0 + j, IR, j === 0 ? 3 : j === 2 ? 1.2 : 2.2);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4 - j; i++) T(im, x0 + dir * (3 + i), y0 + 3 + j, IR, 2);
      for (const [bi, bj] of [[1, 6], [1, 10], [7, 1], [11, 1]]) glyph(im, x0 + dir * bi - (dir < 0 ? 1 : 0), y0 + bj, 'ab|cd', { a: IR[3], b: IR[4], c: IR[1], d: IR[2] });
      // a raking strut from the post up to the rail above (in the corner above this rail)
      const sy0 = ry - 2, sx0 = x0; for (let s = 0; s < 14; s++) { const x = sx0 + dir * s, y = sy0 - 14 + s; for (let k = 0; k < 4; k++) T(im, x + dir * k, y, TAR, k === 0 ? (dir > 0 ? 1 : 3) : k === 3 ? (dir > 0 ? 3 : 1) : 2.1); } } }
  // the joints wrapped in 3 px iron straps: round the post above and below the rail, round the rail either side of the post; bolt pairs
  for (const px of PX) for (const ry of RY) {
    for (const sy of [ry - 4, ry + RH + 1]) { for (let i = -1; i <= PW; i++) { T(im, px + i, sy, IR, 3.4); T(im, px + i, sy + 1, IR, 2.4); T(im, px + i, sy + 2, IR, 1); } glyph(im, px + 4, sy, 'ab', { a: IR[4], b: IR[5] }); glyph(im, px + 9, sy, 'ab', { a: IR[4], b: IR[5] }); }
    for (const sx of [px - 5, px + PW + 2]) { for (let j = -1; j <= RH; j++) { T(im, sx, ry + j, IR, 1.2); T(im, sx + 1, ry + j, IR, 2.4); T(im, sx + 2, ry + j, IR, 3.2); } glyph(im, sx, ry + 3, 'ab|cd', { a: IR[3], b: IR[4], c: IR[1], d: IR[2] }); glyph(im, sx, ry + 8, 'ab|cd', { a: IR[3], b: IR[4], c: IR[1], d: IR[2] }); }
  }
  return roll(im, -30, -36);
}

// 9. a curtain of bladderwrack over wet black stone: matted drapes of forked olive ribbons with bladders, a dark back layer, a lit front one
function wrack() {
  const im = mkI(S, ST, 1), F = field(13, S, 4, 2);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const r = Math.floor(y / 26), bx = (x + r * 19) % 40, by = y % 26; T(im, x, y, ST, by === 0 || bx === 0 ? 0.2 : by === 1 ? 1.8 : 1 + (F(x, y) > 0.3 ? 0.4 : 0)); }
  for (let k = 0; k < 10; k++) glint(im, Math.floor(h3(k, 7, 42) * S), Math.floor(h3(k, 8, 42) * S), 6, k, CL, 3);
  const frond = (x0, y0, L, layer, sd) => {
    const R = layer ? BL : (h3(sd, 9, 2) < 0.5 ? GR : BL), b = layer ? 1.6 : 1.1, ph = h3(sd, 2, 2) * 6.28, sway = 1.4 + h3(sd, 3, 2) * 1.6;
    const f1 = Math.round(L * (0.26 + 0.1 * h3(sd, 4, 2))), f2 = Math.round(L * (0.58 + 0.12 * h3(sd, 5, 2)));
    const cx = (j, s1, s2) => x0 + Math.sin(j * 0.1 + ph) * sway * Math.min(1, j / 10) + (j > f1 ? s1 * (j - f1) * 0.24 : 0) + (j > f2 ? s2 * (j - f2) * 0.2 : 0);
    const segs = [[0, f1, 0, 0, 3]]; for (const s1 of [-1, 1]) { segs.push([f1 - 1, f2, s1, 0, 2.5]); for (const s2 of [-1, 1]) segs.push([f2 - 1, L - (s1 + s2 > 0 ? 5 : s1 + s2 < 0 ? 1 : 3) - Math.floor(h3(sd, s1 + 2 * s2 + 4, 3) * 3), s1, s2, 1.9]); }
    for (const [ja, jb, s1, s2, w0] of segs) {
      for (let j = ja; j < jb; j++) {
        const c = cx(j, s1, s2), stipe = !s1 && j < 4, hw = stipe ? 0.8 : w0 + 0.6 * Math.sin(j * 0.55 + sd) - (jb - j < 3 && s2 ? (3 - (jb - j)) * 0.5 : 0);
        const xl = Math.round(c - hw), xr = Math.round(c + hw), mid = Math.round(c), y = y0 + j, turn = Math.cos(j * 0.1 + ph) > 0.6;
        T(im, xl - 1, y + 1, TAR, 0.3);
        for (let x = xl; x <= xr; x++) { if (layer && turn && x > mid && x < xr) { T(im, x, y, CL, 3); continue; } T(im, x, y, R, b + (x === mid ? -0.8 : x === xl ? -0.5 : x === xr ? 0.6 : 0)); }
      }
      // the bladders: one pair, either side of the midrib, part way along each blade
      if (s1 && jb - ja > 9) { const j = ja + Math.floor((jb - ja) * 0.5), c = Math.round(cx(j, s1, s2)); glyph(im, c - 3, y0 + j - 1, '.k..k.|kak.kck|kbk.kbk|.k..k.', { k: idx(R, b - 1.2), a: idx(R, b + 1.4), b: idx(R, b + 0.6), c: layer ? CL[4] : idx(R, b + 2) }); }
      if (s2) { const c = Math.round(cx(jb, s1, s2)); glyph(im, c - 2, y0 + jb - 1, '.abb.|cdeeb|.cdd.', { a: idx(R, b + 0.4), b: idx(R, b + 1.2), c: idx(R, b - 0.8), d: idx(R, b), e: idx(R, b + 0.6) }); }
    }
    glyph(im, x0 - 2, y0 - 2, '.aaa.|abbba|.bcb.', { a: TAR[1], b: TAR[2], c: TAR[3] });
  };
  // holdfasts scattered (not in rows), fronds 20 to 48 long; enough of the stone left bare
  for (let k = 0; k < 10; k++) frond(Math.floor(h3(k, 1, 40) * S), Math.floor(h3(k, 2, 40) * S), 20 + Math.floor(h3(k, 3, 40) * 29), 0, k);
  for (let k = 0; k < 7; k++) frond(Math.floor(h3(k, 1, 44) * S), Math.floor(h3(k, 2, 44) * S), 20 + Math.floor(h3(k, 3, 44) * 29), 1, 50 + k);
  return im;
}

// 10. the mussel bed: clumps of small closed mussels packed hinge-up on wet stone, white barnacle crusts among them
function musselBed() {
  const im = mkI(S, EA, 2), F = field(61, S, 5, 4);
  // the stone they grow on: rough blocks, dark wet joints, the face lit on its upper edges
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const r = y >> 5, bx = (x + r * 23) % 43, by = y % 32, f = F(x, y); T(im, x, y, EA, by === 0 || bx === 0 ? 0.3 : by === 1 ? 3.4 : 2.2 + (f > 0.25 ? 0.5 : f < -0.3 ? -0.4 : 0) - (by > 26 ? 0.4 : 0)); }
  // a mussel, hinge up: a closed teardrop 4 to 6 long and 2 to 3 wide, black-blue, a mist ridge down its lit side, the narrow hinge at the top
  const M = ['.a.|bdc|bdc|bdc|.e.', '.a.|bdc|bdc|bdc|bdc|.e.', 'a.|dc|dc|dc|e.', '.a|bc|dc|dc|dc|.e'];
  const pal = { a: WA[1], b: WA[0], d: WA[1], c: MI[1], e: DP[0] };
  const edges = [];
  for (let c = 0; c < 16; c++) { const cx = Math.floor(h3(c, 1, 60) * S), cy = Math.floor(h3(c, 2, 60) * S), n = 14 + Math.floor(h3(c, 3, 60) * 14), rx = 6 + Math.floor(h3(c, 4, 60) * 6);
    if (c % 4 !== 3) edges.push([cx, cy, rx, c]);
    const pts = []; for (let k = 0; k < n; k++) { const a = h3(c, k, 61) * 6.283, r = Math.sqrt(h3(c, k, 62)); pts.push([cx + Math.round(Math.cos(a) * r * rx), cy + Math.round(Math.sin(a) * r * rx * 0.7), Math.floor(h3(c, k, 63) * 4)]); }
    pts.sort((p, q) => p[1] - q[1]);
    for (const [x, y, v] of pts) { glyph(im, x - 1, y - 2, M[v].replace(/[a-e]/g, (ch) => ch), pal); if (h3(x, y, 64) < 0.3) { T(im, x, y + 3, BL, 1.6); } } }
  // barnacles: white crusts 2 to 4 px, gathered where the water lingers: along the bed joints, down the head joints, round the clumps
  const crustAt = (x, y, k) => glyph(im, x, y, ['ab|cd', 'abb|cdd', '.ab|cdd'][k % 3], { a: BN[2], b: BN[3], c: BN[0], d: BN[1] });
  const cluster = (x, y, s, sx, sy) => { const n = 2 + Math.floor(h3(s, 1, 71) * 3); for (let i = 0; i < n; i++) crustAt(x + Math.round((h3(s, i, 72) - 0.5) * sx), y + Math.round((h3(s, i, 73) - 0.5) * sy), s + i); };
  for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) cluster(Math.floor(h3(r, k, 74) * S), r * 32 + (h3(r, k, 75) < 0.6 ? 2 : -3), r * 8 + k, 12, 2);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { const jx = ((43 * k - r * 23) % 43 + 43) % 43 + 43 * k; if (h3(r, k, 76) < 0.4) continue; cluster(jx - 1, r * 32 + 8 + Math.floor(h3(r, k, 77) * 16), 40 + r * 4 + k, 2, 10); }
  for (const [cx, cy, rx, s] of edges) { const a = h3(s, 1, 78) * 6.283; cluster(cx + Math.round(Math.cos(a) * (rx + 2)), cy + Math.round(Math.sin(a) * (rx * 0.7 + 2)), 80 + s, 4, 3); }
  return roll(im, 0, -10);
}

export const ITEMS = [
  { k: 'wh_net_wall', title: 'Nets drying on pegs over a black tarred wall', kind: 'wall', paint: netWall },
  { k: 'wh_tabby', title: 'Tabby: lime and oyster-shell render flaked to the shell', kind: 'wall', paint: tabby },
  { k: 'wh_sluice_frame', title: 'Sluice-house framing: iron-strapped joints, iron knees, caulked planks', kind: 'wall', paint: sluiceFrame },
  { k: 'wh_wrack_curtain', title: 'Bladderwrack curtain over wet black stone', kind: 'wall', paint: wrack },
  { k: 'wh_mussel_bed', title: 'Mussel clumps and barnacle crusts on wet stone', kind: 'wall', paint: musselBed },
];

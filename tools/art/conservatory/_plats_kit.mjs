// Thorn Conservatory ledge kit (SURF builder): the Keep's plats kit (mk, fillR, rc, gl, roleOf ...) plus the wing's own members.
// Ledges are WHITE-PAINTED CAST IRON flaking to rust, black iron, terracotta and sooty brick, slate, weathered timber and pulhamite:
// the walking line (y 0) is one quiet lit tone, a lit bevel under it (y 1) and a dark lip (y 2), so the line reads over the wing's
// dark glazed walls. Light from the upper right (tops and east faces lit, west faces and feet dark). Every ledge is held: on cast
// brackets, knee braces, corbels and saddle chairs at the wall, or on two iron chains (eye plates at x 2 and W - 6).
// Frames are cut every 16 px and laid in any order, so anything that crosses a tile edge repeats every 16 (per(x)); supports go in
// the end, middle and lone frames only (legRole), inside x 1..14 of their tile, and end flat (nothing points down under a ledge).
export * from '../keep/_plats_kit.mjs';
import { mk, fillR, vfill, rc, gl, idx, hash, E, Z, HP, roleOf } from '../keep/_plats_kit.mjs';
import { flaky, ironPaint } from './_surfaces_kit.mjs';
export { mk, fillR, vfill, rc, gl, idx, hash, E, Z, HP, roleOf, flaky, ironPaint };

export const LF = E.leaf, GR = E.grass, VG = E.verdigris, BN = Z.bone, FB = Z.fleshB, IR = E.iron, RU = Z.rust, FS = E.firestone,
  BK = E.bark, RT = Z.rot, WD = E.wood, EA = E.earth, ST = E.stone, DP = E.deep, RB = Z.ragB, GM = Z.gambeson, MI = E.mist, FL = Z.flesh,
  BL = E.blood, DT = Z.dirt, WP = E.limeH;
export const OL = E.leaf[0];                                        // the wing's outline ink
export const P = (img, x, y, R, t) => img.px(x, y, idx(R, t));
export const h3 = (a, b, s) => hash(a, b, s);
export const per = (x) => ((x % 16) + 16) % 16;
export const legRole = (role) => role !== 'm';
// full-width bands from row y: rows = [[R, t], ...]; o.fn(x, j) adds tone; the run's west end a shade darker, its east end lit;
// o.joint: a dark tick at every tile edge (x % 16 === 15) on the inner rows
export function band(img, W, y, rows, o = {}) {
  rows.forEach(([R, t], j) => { for (let x = 0; x < W; x++) { let v = t + (o.fn ? o.fn(x, j) || 0 : 0);
    if (o.ends !== false) { if (x === 0) v -= 0.7; else if (x === W - 1) v += 0.5; }
    if (o.joint && x % 16 === 15 && x < W - 1 && j > 0 && j < rows.length - 1) v -= 1.2; P(img, x, y + j, R, v); } });
  return y + rows.length;
}
// the walking line: row 0 (R, a), the bevel row 1 (R2, b), the dark lip row 2
export function walk(img, W, R, a, R2 = R, b = a - 1) { for (let x = 0; x < W; x++) { P(img, x, 0, R, a); P(img, x, 1, R2, b); img.px(x, 2, OL); } return 3; }
// members: (u, x, y) -> [R, t], u from -1 (shadow: west face, foot) to 1 (lit: east face, top)
// white-painted iron on a ledge: the paint's lime grey a step down from the walls' bars (its lit face WP 1, body WP 0), so the walking
// line (WP 2) stays the brightest thing on it
export const painted = (seed, amt = 0.12) => (u, x, y) => ironPaint(u, flaky(per(x), y, seed, amt, true), 0);
export const bare = (b = 2) => (u) => [IR, b + u * 0.9];
export const timber = (b = 2) => (u) => [WD, b + u * 0.9];
// a 2 x 2 rivet or bolt head, lit upper right
export const rivet = (img, x, y, R = IR, b = 2.6) => gl(img, x, y, 'ab|cd', { a: idx(R, b), b: idx(R, b + 1.2), c: idx(R, b - 1.2), d: idx(R, b) });
// the eye plates the chains are made fast in: 4 x 4 at x 2 and W - 6 just under the walking row, a dark eye in each
export function eyes(img, W, y = 1, R = IR) { for (const x of [2, W - 6]) { rc(img, x, y, 4, 4, (i, j) => idx(R, (i === 0 || j === 3) ? 1.4 : (i === 3 || j === 0) ? 4 : 3)); rc(img, x + 1, y + 1, 2, 2, idx(R, 0)); } }
// a straight member 2 rows thick from (xa, ya) to (xb, yb): its upper row lit, its lower row in shadow
export function strut(img, xa, ya, xb, yb, pt, o = {}) {
  const n = Math.max(Math.abs(xb - xa), Math.abs(yb - ya)) || 1;
  for (let s = 0; s <= n; s++) { const x = Math.round(xa + ((xb - xa) * s) / n), y = Math.round(ya + ((yb - ya) * s) / n);
    for (let k = 0; k < (o.t ?? 2); k++) { const [R, t] = pt(k === 0 ? 0.7 : -0.8, x, y + k); P(img, x, y + k, R, t); } }
}
// a curl of flat iron (3 x 3, open), turned by dir
const CURL = ['.ab|c.d|.e.', 'ba.|d.c|.e.'];
// a wall bracket under a tile (x0) from row y, h rows tall, by role, all inside x0+1..x0+14 and flat below (nothing points down):
//  'brace'  a bar under the ledge, a bolted wall plate at the outer end (the middle one central) and a straight brace between them;
//           a lone tile has its plate in the middle, a brace out to each end and a flat foot
//  'scroll' a cast console: the top arm under the ledge, a vertical leg on its wall plate (the plate's bolted ears wider than the leg),
//           and a C-scroll in the angle, its back bowed toward the corner, a volute curled in at each end (one on the leg, one under the
//           arm), open below and beyond it (a lone tile and the middle: the leg central, a scroll each way, no bar between them)
//  'quad'   a cast quadrant plate (a cavetto, broad at its head) pierced with a roundel; a lone tile's is a solid console narrowing to
//           a flat foot, no hole
export function bracket(img, x0, y, h, role, pt, style = 'brace') {
  const px = (x, yy, u) => { const [R, t] = pt(u, x, yy); P(img, x, yy, R, t); }, B = y + h - 1;
  if (style === 'quad') {
    for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, k = 1 - Math.sqrt(1 - (1 - v) ** 2);           // a cavetto: broad at its head
      let xa, xb; if (role === 'w') { xa = x0 + 2; xb = x0 + 2 + Math.round(3 + 9 * k); } else if (role === 'e') { xb = x0 + 13; xa = x0 + 13 - Math.round(3 + 9 * k); }
      else if (role === 'c') { const hw = Math.round(2 + 4.5 * k); xa = x0 + 7 - hw; xb = x0 + 8 + hw; }
      else { const hw = j === h - 1 ? 4 : Math.round(3 + 4 * k); xa = x0 + 7 - hw; xb = x0 + 8 + hw; }                     // the lone console, a flat foot
      for (let x = xa; x <= xb; x++) px(x, y + j, j === 0 ? 1 : j === h - 1 ? -1 : x === xb ? 0.9 : x === xa ? -0.9 : 0); }
    if (role === 's') { for (let j = 2; j < h - 2; j++) { px(x0 + 8, y + j, 0.8); px(x0 + 7, y + j, -0.5); } return; }        // its rib, lit east
    const hx = role === 'w' ? x0 + 6 : role === 'e' ? x0 + 9 : x0 + 7.5, hy = y + Math.round(h * 0.36), r = 2.1;
    for (let yy = hy - 3; yy <= hy + 3; yy++) for (let x = Math.floor(hx - 3); x <= hx + 3; x++) { const d = Math.hypot(x + 0.5 - hx - 0.5, yy + 0.5 - hy - 0.5);
      if (d < r - 0.6) img.px(x, yy, OL); else if (d < r + 0.5 && img.a(x, yy) >>> 0) { const lit = (x - hx) - (yy - hy) < 0; px(x, yy, lit ? 1 : -1); } }
    return;
  }
  for (let x = x0 + 1; x <= x0 + 14; x++) { px(x, y, 1); px(x, y + 1, -0.6); }
  if (style === 'scroll') {
    const mid = role !== 'w' && role !== 'e', lw = mid ? 4 : 3, lx = role === 'w' ? x0 + 2 : role === 'e' ? x0 + 11 : x0 + 6;
    for (const [ya, yb] of [[y + 2, y + 5], [B - 3, B]]) for (let yy = ya; yy <= yb; yy++) for (let x = lx - 1; x <= lx + lw; x++) px(x, yy, yy === ya ? 0.6 : yy === yb ? -1 : x === lx + lw ? 0.8 : x === lx - 1 ? -1 : 0);   // the plate's ears
    for (let yy = y + 2; yy <= B; yy++) for (let i = 0; i < lw; i++) px(lx + i, yy, i === 0 ? -1 : i === lw - 1 ? 1 : 0.2);           // the leg
    rivet(img, lx + 1, y + 3, IR, 1.6); rivet(img, lx + 1, B - 2, IR, 1.6);
    const ring = (x, yy) => gl(img, x, yy, '.ab|c.d|.ef', { a: idx(...pt(0.7, x, yy)), b: idx(...pt(1, x, yy)), c: idx(...pt(-0.4, x, yy)), d: idx(...pt(0.8, x, yy)), e: idx(...pt(-0.9, x, yy)), f: idx(...pt(-0.5, x, yy)) });
    // the C-scroll: a quarter ellipse from the leg (ax, ay) up to under the arm (ex, y + 2), its centre out at (ex, ay), 2 px of flat iron
    const scroll = (ax, ay, ex, d) => { const ry = ay - (y + 2), rx = Math.abs(ex - ax), n = Math.ceil((rx + ry) * 2);
      for (let s2 = 0; s2 <= n; s2++) { const a = (s2 / n) * Math.PI / 2, x = Math.round(ex - d * rx * Math.cos(a)), yy = Math.round(ay - ry * Math.sin(a)); px(x, yy, 0.7); px(x + d, yy + 1, -0.7); }
      ring(d > 0 ? ax : ax - 2, ay); ring(ex - 1, y + 2); };
    if (role === 'w') scroll(lx + lw, B - 5, x0 + 12, 1); else if (role === 'e') scroll(lx - 1, B - 5, x0 + 3, -1);
    else { scroll(lx + lw, B - 7, x0 + 13, 1); scroll(lx - 1, B - 7, x0 + 2, -1); }
    return;
  }
  const pw = 3, plates = role === 'w' ? [x0 + 2] : role === 'e' ? [x0 + 14 - pw] : [x0 + 8 - pw / 2 - (pw === 3 ? 0.5 : 0)];
  for (const ux0 of plates) { const ux = Math.round(ux0); for (let yy = y + 2; yy <= B; yy++) for (let i = 0; i < pw; i++) px(ux + i, yy, yy === B ? -1 : i === 0 ? -1 : i === pw - 1 ? 1 : 0);
    if (h >= 9) { rivet(img, ux + (pw > 3 ? 1 : 1), y + 3, IR, 1.6); rivet(img, ux + (pw > 3 ? 1 : 1), B - 3, IR, 1.6); } }
  if (style === 'brace') {
    if (role === 'w') strut(img, x0 + 5, B - 2, x0 + 13, y + 2, pt);
    else if (role === 'e') strut(img, x0 + 10, B - 2, x0 + 2, y + 2, pt);
    else { const m = role === 's' ? B - 3 : y + Math.round(h * 0.62); strut(img, x0 + 5, m, x0 + 1, y + 2, pt); strut(img, x0 + 10, m, x0 + 14, y + 2, pt); }
    if (role === 's') for (let x = x0 + 4; x <= x0 + 11; x++) { px(x, B - 1, 0.6); px(x, B, -1); }                               // a flat foot
    return;
  }
}
// a stepped corbel under a point: courses of widths ws (top first), each h rows, centred on cx, flat below, the lowest corners taken off
export function corbel(img, cx, y, ws, h, R, b, o = {}) {
  ws.forEach((w, k) => { const x0 = Math.round(cx - w / 2), last = k === ws.length - 1;
    for (let j = 0; j < h; j++) { const cut = last && j === h - 1 ? 1 : 0;
      for (let i = cut; i < w - cut; i++) { let t = b + (j === 0 ? 0.9 : 0) - k * 0.25; if (i === w - 1 - cut) t += 0.7; else if (i === cut) t -= 0.9; if (j === h - 1) t -= 1;
        if (o.tone) t += o.tone(x0 + i, y + k * h + j, i, j, k) || 0; P(img, x0 + i, y + k * h + j, o.R ? o.R(i, j, k) : R, t); } } });
  return y + ws.length * h;
}
// a cast-iron pipe along the whole run, d rows, its top at y: lit on top, dark below; a socket collar every 16 at cx..cx+3
export function pipe(img, W, y, d, o = {}) {
  const cx = o.cx ?? 6, R = o.R || IR, b = o.b ?? 2;
  for (let x = 0; x < W; x++) { const k = per(x) - cx, collar = k >= 0 && k < 4;
    for (let j = collar ? -1 : 0; j < d + (collar ? 1 : 0); j++) { const u = (j + 0.5) / d; let t = b + (u < 0.25 ? 1 : u < 0.5 ? 0.4 : u > 0.8 ? -1 : -0.3); if (collar) t += k === 3 ? 0.6 : k === 0 ? -0.6 : 0.2;
      if (o.rust && !collar && j > d / 2 && h3(Math.floor(per(x) / 3), j, o.rust) < 0.22) { P(img, x, y + j, RU, u > 0.8 ? 0.4 : 1); continue; } P(img, x, y + j, R, t); } }
}

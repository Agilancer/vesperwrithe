// Dukes' Row ledge kit: the Keep's plats kit (mk, slab, fillR, rc, gl, roleOf ...) plus the Row's own bits. Ledges are CUT STONE,
// STUCCO, CLIPPED GREEN AND GILDED IRON: honey and grey-buff copings and cornices on consoles and corbels, clipped yew and lime, oak
// and wrought iron with dull gilt touches (ENV.gold 1..3, never on rows 0..1). The walking row is one quiet lit tone with a second lit
// row under it and a dark lip under that (a 2 px bevel, the lip a step down); the light is upper right (top rows and east edges lit,
// west and feet dark); every ledge is held (a console, a corbel, a bracket into the wall, or two chains), and a lone tile stands on a
// flat-bottomed block, never a point or a stem. Frames are cut every 16 px, so nothing crosses a tile edge unless it repeats every 16.
export * from '../keep/_plats_kit.mjs';
import { mk, slab, fillR, rc, gl, roleOf, idx, hash, E, Z, HP } from '../keep/_plats_kit.mjs';
export { mk, slab, fillR, rc, gl, roleOf, idx, hash, E, Z, HP };

export const LS = E.lampstone, CR = E.creamH, LM = E.limeH, AU = E.gold, IR = E.iron, CP = E.carpetPool, GV = E.glassV, ST = E.stone,
  LF = E.leaf, GR = E.grass, BK = E.bark, WD = E.wood, FS = E.firestone, FC = Z.fleshC, BN = Z.bone, GG = E.glassG, HL = E.hall,
  DP = E.deep, VG = E.verdigris, CU = HP.verdigris, RU = Z.rust, EA = E.earth, CL = E.cloud;
export const OL = E.hall[0];                                    // the Row's outline ink
export const P = (img, x, y, R, t) => img.px(x, y, idx(R, t));
export const h3 = (a, b, s) => hash(a, b, s);
// a support goes under the ends of a run, a lone tile, and the middle of an odd run
export const legRole = (role) => role !== 'm';
// the walking edge: two lit rows (the bevel) and a dark lip under them, across the run
export function edge(img, W, R, t0, t1, LR, lt, y = 0) { for (let x = 0; x < W; x++) { P(img, x, y, R, t0 + (x === W - 1 ? 0.3 : 0)); P(img, x, y + 1, R, t1 + (x === 0 ? -0.6 : 0)); P(img, x, y + 2, LR, lt); } }
// rows of [R, tone] from y0 down, across x0..x1-1 (an optional f(x, j) adds to the tone)
export function band(img, x0, x1, y0, rows, f) { rows.forEach(([R, t], j) => { for (let x = x0; x < x1; x++) P(img, x, y0 + j, R, t + (f ? f(x, j) : 0)); }); }
// a stepped corbel, flat-bottomed: courses of ch rows from (x0, y0), each `step` px narrower on both sides than the one above
export function corbel(img, cx, y0, w0, courses, ch, step, R, b) {
  for (let k = 0; k < courses; k++) { const w = w0 - k * step * 2, x0 = Math.round(cx - w / 2);
    for (let j = 0; j < ch; j++) for (let i = 0; i < w; i++) P(img, x0 + i, y0 + k * ch + j, R, b + (j === 0 ? 0.9 : j === ch - 1 ? -1 : 0) + (i === w - 1 && j < ch - 1 ? 0.6 : 0) + (i === 0 && j > 0 ? -0.7 : 0)); }
}
// a scroll console in profile, its back on the wall at x (dir +1 projects east, -1 west): a top arm under the ledge `wt` deep, the
// face curving in to a foot `wb` deep, a volute at the top front and a smaller one at the foot, an acanthus leaf down the face; the
// front edge lit when it faces east; its foot flat
export function console_(img, x, y0, h, dir, R, b, o = {}) {
  const wt = o.wt ?? 9, wb = o.wb ?? 4;
  for (let v = 0; v < h; v++) { const u = v / (h - 1), w = Math.round(wb + (wt - wb) * (1 - u) ** 1.6), front = w - 1;
    for (let i = 0; i < w; i++) { let t = b; if (v === 0) t += 0.8; if (i === front) t += dir > 0 ? 0.9 : -0.9; if (i === 0) t += dir > 0 ? -0.8 : 0.8; if (v === h - 1) t = b - 1.2; P(img, x + dir * i, y0 + v, R, t); } }
  // the volutes: an eye with a lit upper-east rim
  const vol = (cx, cy, r) => { for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++) { const d = Math.hypot(xx, yy); if (d > r + 0.3) continue; const l = xx * 0.6 - yy * 0.8; P(img, cx + xx, cy + yy, R, d < 0.8 ? b - 1.2 : d > r - 0.7 ? b + (l > 0 ? 1.1 : -0.9) : b - 0.4); } };
  vol(x + dir * (wt - 3), y0 + 3, 2); vol(x + dir * (wb - 2), y0 + h - 3, 1);
  // the acanthus down the face: a lit rib with leaf tips off it
  for (let v = 6; v < h - 4; v++) { const u = v / (h - 1), w = Math.round(wb + (wt - wb) * (1 - u) ** 1.6), mx = x + dir * Math.max(1, Math.round(w / 2) - 1); P(img, mx, y0 + v, R, b + 0.7); if (v % 3 === 0) P(img, mx + dir, y0 + v + 1, R, b - 0.7); }
}
// a wrought-iron bracket in profile, its strap on the wall at x (dir +1 projects east): a flat bar under the ledge, the wall strap, a
// curved brace from the strap's foot up to the bar's tip, a small scroll curled in the angle, a curl at the tip with a dull gilt end
export function ironBracket(img, x, y0, h, w, dir) {
  for (let v = 0; v < h; v++) { P(img, x, y0 + v, IR, 1.4); P(img, x + dir, y0 + v, IR, 2.6); }
  for (let i = 0; i < w; i++) { P(img, x + dir * i, y0, IR, 3); P(img, x + dir * i, y0 + 1, IR, 1.4); }
  // the brace: a quarter ellipse about the bar's tip-and-foot corner, 2 px, its upper face lit
  const cx = x + dir * (w - 1), cy = y0 + h - 1, rx = w - 1, ry = h - 2;
  for (let s = 0; s <= 80; s++) { const a = (s / 80) * (Math.PI / 2), px = Math.round(cx - dir * rx * Math.cos(a)), py = Math.round(cy - ry * Math.sin(a)); if (py < y0 + 2) continue; P(img, px, py, IR, 2.8); P(img, px + dir, py + 1, IR, 1.4); }
  // the scroll in the angle: a curl of 1.5 turns, its eye gilt
  const sx = x + dir * Math.round(w * 0.35), sy = y0 + Math.round(h * 0.32), r0 = Math.max(2, Math.round(Math.min(w, h) * 0.18));
  for (let s = 0; s <= 50; s++) { const t = s / 50, a = t * Math.PI * 3, r = r0 * (1 - 0.7 * t), px = Math.round(sx + dir * Math.cos(a) * r), py = Math.round(sy - Math.sin(a) * r); P(img, px, py, IR, Math.sin(a) > 0 ? 2.8 : 1.8); }
  P(img, sx, sy, IR, 3);
  // the curl at the bar's tip, turned down, its end touched with dull gilt
  P(img, cx, y0 + 2, IR, 2.4); P(img, cx - dir, y0 + 3, IR, 2); P(img, cx - dir * 2, y0 + 2, AU, 1.6);
  // the foot: a short flat plate on the wall
  for (let i = -1; i <= 2; i++) P(img, x + dir * i, y0 + h, IR, i === 2 ? 2.6 : 1.4);
}
// a scallop shell face-on, hinge down at (cx, cy): ribs fanning from the hinge, a scalloped rim; dull gilt
export function shellP(img, cx, cy, r, R = AU, ribs = 5) {
  for (let y = -r - 1; y <= 0; y++) for (let x = -r - 1; x <= r + 1; x++) { const px = x + 0.5, py = -(y + 0.5) + 0.5, th = Math.atan2(py, px), d = Math.hypot(px, py); if (th < -0.05) continue;
    const u = Math.max(0, Math.min(0.999, th / Math.PI)), k = Math.floor(u * ribs), f = u * ribs - k, rim = r + (Math.abs(f - 0.5) < 0.3 ? 0.5 : -0.3); if (d > rim) continue;
    const groove = (f < 0.14 || f > 0.86) && d > 1.6, west = px < -0.5; let t = west ? 1.6 : 2.4; if (groove) t = 1; if (d > rim - 1 && !groove) t = west ? 1.4 : 3; if (d < 1.6) t = 1.2;
    P(img, cx + x, cy + y, R, t); } }
// the eye plates a chain is made fast in: a plate 4 x 4 with a dark eye, at x 2 and W - 6, under the bevel
export function eyes(img, W, y = 3) { for (const x of [2, W - 6]) { rc(img, x, y, 4, 4, (i, j) => IR[(i === 0 || j === 3) ? 1 : (i === 3 || j === 0) ? 4 : 3]); rc(img, x + 1, y + 1, 2, 2, IR[0]); } }
// a bolt or rivet head, 2 x 2, lit upper right
export const bolt = (img, x, y, R = IR, b = 2.6) => gl(img, x, y, 'ab|cd', { a: idx(R, b), b: idx(R, b + 1.2), c: idx(R, b - 1.2), d: idx(R, b) });
// clipped leaves: small clumps packed in a box, lit upper right, the clumps' tone lifted toward the top
export function clippedBox(img, x0, y0, w, h, seed, o = {}) {
  const c = o.c || { hi: GR[4], lit: GR[3], mid: GR[2], lo: LF[3], dk: LF[1] };
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) img.px(x, y, c.lo);
  const L = []; for (let gy = y0 - 1; gy < y0 + h; gy += 3) for (let gx = x0 - 2; gx < x0 + w; gx += 5) L.push([gx + Math.floor(h3(gx, gy, seed) * 5) + ((gy - y0) % 2) * 2, gy + Math.floor(h3(gy, gx, seed + 1) * 3)]);
  L.sort((a, b) => a[1] - b[1]);
  for (const [cx, cy] of L) { const lc = 0.5 - (cy - y0) / h; for (let y = -1; y <= 1; y++) for (let x = -2; x <= 2; x++) { const X = cx + x, Y = cy + y; if (X < x0 || X >= x0 + w || Y < y0 || Y >= y0 + h) continue; const u = (x + 0.5) / 2.5, v = (y + 0.5) / 1.5; if (u * u + v * v > 1.1) continue;
    const l = u * 0.45 - v * 0.9 + lc; img.px(X, Y, v > 0.4 && u < 0 ? c.dk : l > 0.9 ? c.hi : l > 0.15 ? c.lit : l > -0.5 ? c.mid : c.lo); } }
}

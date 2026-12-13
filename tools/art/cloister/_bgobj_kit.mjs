// Cloister bgobj kit: the Keep's mk / puff (a rounded form from a silhouette, lit upper right) on top of the cloister strip kit.
import { mk, puff, P, Ee, bar } from '../keep/_bgobj_kit.mjs';
import * as K from './_parallax_kit.mjs';
export * from './_parallax_kit.mjs';
export { mk, puff, P, Ee, bar };
const { at, Mb, E } = K; const Lf = E.leaf;
export const fillP = (T, pred, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (pred(x, y)) { const c = fn(x, y); if (c) T.px(x, y, c); } };
// a marble block lit upper right with a joint every c rows
export function slab(T, x, y, w, h, b, c = 0) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (i === 0 ? -1 : i >= w - 2 ? 0.8 : 0); if (j === 0) t = b + 1.6; if (j === h - 1) t = b - 1.4; else if (c && j % c === c - 1) t = b - 0.9; T.px(x + i, y + j, at(Mb, t)); } }
// a vase from a half-width profile (top to bottom), lit on the right; gadroon ribs optional
export function vase(T, cx, y0, prof, b, R = Mb, rib = 0) { prof.forEach((hw, j) => { for (let i = -hw; i <= hw; i++) T.px(cx + i, y0 + j, at(R, b + (i > hw * 0.3 ? 1 : i < -hw * 0.4 ? -1 : 0) + (rib && Math.abs(i) % rib === 0 && j > 3 && j < prof.length - 4 ? -0.6 : 0) + (j === 0 ? 0.5 : 0))); }); }
export function pediment(T, cx, y0, y1, hw, b) { T.poly([[cx - hw, y1], [cx, y0], [cx + hw, y1]], (x, y) => at(Mb, b + (x > cx ? 0.5 : -0.3))); for (let i = 0; i <= hw; i++) { const yy = Math.round(y0 + i * (y1 - y0) / hw); T.px(cx + i, yy, at(Mb, b + 2)); T.px(cx - i, yy, at(Mb, b + 1.2)); T.px(cx + i, yy + 1, at(Mb, b + 1)); T.px(cx - i, yy + 1, at(Mb, b - 1)); } }
export function steps(T, cx, FL, w, n, rise, b) { for (let k = 0; k < n; k++) slab(T, cx - w / 2 - k * 4, FL - (k + 1) * rise + 0, w + k * 8, rise, b - k * 0.1); }
export function carve(T, pred, x0, y0, x1, y1, base) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!pred(x, y)) continue; let t = base - 1.2; if (!pred(x, y - 1) || !pred(x + 1, y)) t = base - 2.4; else if (!pred(x - 1, y) || !pred(x, y + 1)) t = base + 0.6; T.px(x, y, at(Mb, t)); } }
export const col = (T, cx, y0, y1, w, b, cap = 8, base = 8) => K.shaft(T, cx, y0, y1, w, Mb, b, { cap, base });

// ---- a statue with anatomy: head with brow, nose, cheeks and eyes; neck; sloped shoulders; a weight leg and a free knee pushing the cloth; hands; folds that
// hang from the hips and follow gravity. h tall, feet on yb. poses: lily, mourn, urn, caryatid, orant. Lit upper right (puff).
export function bigStatue(T, cx, yb, h, o = {}) {
  const R = Mb, isM0 = (o.pose === 'mourn'), bow = (o.pose === 'mourn' || o.pose === 'brow'), B = o.b ?? 4.6, u = h / 7.5, pose = o.pose || 'lily', isM = pose === 'mourn', sd = o.seed || 1;
  const sy = yb - h + 1.55 * u, hip = yb - h + 3.7 * u, hem = yb - 0.1 * u, hx = cx + (bow ? 0.25 * u : 0.1 * u), hy = yb - h + 0.55 * u + (bow ? 0.28 * u : 0);
  const ru = (v) => Math.max(2, Math.round(v));
  const fold = (X, Y) => { const k = (X - cx + 10 * u) / (u * 0.3) + Math.sin((Y - hip) / (u * 1.1) + sd) * 0.8 - Math.max(0, (Y - hip) / u) * (X < cx ? 0.5 : -0.4), q = k - Math.floor(k); return (q < 0.16 ? -1.6 : q < 0.3 ? -0.6 : q > 0.78 ? 0.8 : 0) - (Y > hem - 0.25 * u ? 0.7 : 0); };
  const part = (parts, b, r, tone) => puff(T, parts, R, b, { r, tone });
  // the skirt, torso, a weight leg under the cloth on the left, the free knee pushing it forward on the right
  part([P([[cx - 0.8 * u, hip], [cx + 0.78 * u, hip - 0.1 * u], [cx + 1.2 * u, hem], [cx - 1.14 * u, hem]])], B, ru(u * 0.45), fold);
  part([P([[cx - 0.78 * u, hip + 0.5 * u], [cx - 0.1 * u, hip + 0.5 * u], [cx - 0.2 * u, hem], [cx - 0.86 * u, hem]])], B + 0.4, ru(u * 0.3), (X, Y) => fold(X, Y) * 0.7);
  part([Ee(cx + 0.46 * u, hem - 1.7 * u, 0.4 * u, 1.0 * u)], B + 0.5, ru(u * 0.3), (X, Y) => fold(X, Y) * 0.6);
  part([P([[cx - 0.26 * u, sy - 0.34 * u], [cx + 0.26 * u, sy - 0.34 * u], [cx + 0.62 * u, sy - 0.2 * u], [cx + 0.86 * u, sy + 0.1 * u], [cx + 0.8 * u, sy + 0.5 * u], [cx + 0.5 * u, hip - 0.5 * u], [cx + 0.46 * u, hip + 0.1 * u], [cx - 0.46 * u, hip + 0.1 * u], [cx - 0.5 * u, hip - 0.5 * u], [cx - 0.8 * u, sy + 0.5 * u], [cx - 0.86 * u, sy + 0.1 * u], [cx - 0.62 * u, sy - 0.2 * u]])], B + 0.1, ru(u * 0.4), (X, Y) => (Y > sy + 0.5 * u && Math.abs(X - cx - (Y - sy) * 0.2) < u * 0.06 ? -1.2 : 0));
  // a sash from the left shoulder across the chest to the right hip, its fall hanging under the gathering
  part([P([[cx - 0.9 * u, sy], [cx - 0.5 * u, sy - 0.05 * u], [cx + 0.7 * u, hip - 0.1 * u], [cx + 0.2 * u, hip + 0.4 * u]])], B - 0.4, ru(u * 0.2));
  const taper = (p, q, w0, w1) => { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L; return P([[p[0] + nx * w0 / 2, p[1] + ny * w0 / 2], [q[0] + nx * w1 / 2, q[1] + ny * w1 / 2], [q[0] - nx * w1 / 2, q[1] - ny * w1 / 2], [p[0] - nx * w0 / 2, p[1] - ny * w0 / 2]]); };
  // an arm: a rounded shoulder, an upper arm tapering to the elbow, a slightly shorter forearm that widens a little to the wrist
  const arm = (a, b2, c, w) => { part([Ee(a[0], a[1], w * 0.62, w * 0.62)], B + 0.2, 2); part([taper(a, b2, w * 1.15, w * 0.8)], B + 0.3, ru(w * 0.4)); const e = [b2[0] + (c[0] - b2[0]) * 0.0, b2[1]]; part([taper(b2, c, w * 0.8, w * 0.9)], B + 0.4, ru(w * 0.4)); };
  // a hand: a palm, four fingers fanned along the forearm's line, a thumb off to one side
  const hand = (x, y, dir = [0, 1]) => { part([Ee(x, y, 0.19 * u, 0.2 * u)], B + 0.6, 2); const L = Math.max(2, Math.round(0.26 * u)), nx = -dir[1], ny = dir[0]; for (let i = -1.5; i <= 1.5; i++) for (let t = 1; t <= L; t++) T.px(Math.round(x + dir[0] * (0.1 * u + t) + nx * i * 1.6 + nx * i * t * 0.12), Math.round(y + dir[1] * (0.1 * u + t) + ny * i * 1.6 + ny * i * t * 0.12), at(R, B + (Math.round(i * 2) % 2 ? -1.3 : 1.0) - (t === L ? 0.4 : 0)));
    for (let t = 1; t <= Math.max(2, L - 1); t++) T.px(Math.round(x - nx * (0.17 * u) + dir[0] * t * 0.7 - nx * t * 0.5), Math.round(y - ny * (0.17 * u) + dir[1] * t * 0.7 - ny * t * 0.5), at(R, B + 0.8)); };
  const aw = 0.34 * u, el = (p) => part([Ee(p[0], p[1], 0.2 * u, 0.2 * u)], B + 0.4, 2);
  const arm2 = (sh, e, h, dd) => { arm(sh, e, h, aw); el(e); const dx = h[0] - e[0], dy = h[1] - e[1], L = Math.hypot(dx, dy) || 1; hand(h[0], h[1], dd || [dx / L, dy / L]); };
  if (pose === 'lily') { arm2([cx - 0.8 * u, sy + 0.2 * u], [cx - 1.15 * u, sy + 1.45 * u], [cx - 0.95 * u, hip + 0.05 * u]); arm2([cx + 0.8 * u, sy + 0.2 * u], [cx + 1.1 * u, sy + 1.4 * u], [cx + 0.35 * u, sy + 1.25 * u]);
    for (let y = hip; y < yb - 0.2 * u; y++) T.px(Math.round(cx - 0.95 * u + Math.sin(y / 9) * 1.2), Math.round(y), at(Lf, 2.4)); }
  else if (isM) { arm2([cx + 0.8 * u, sy + 0.2 * u], [cx + 1.3 * u, sy + 1.2 * u], [hx + 0.3 * u, hy + 0.48 * u], [-0.35, -1]); arm2([cx - 0.8 * u, sy + 0.2 * u], [cx - 1.1 * u, sy + 1.6 * u], [cx + 0.15 * u, sy + 1.9 * u]); }
  else if (pose === 'brow') { arm2([cx + 0.8 * u, sy + 0.2 * u], [cx + 1.4 * u, sy + 0.7 * u], [hx + 0.3 * u, hy - 0.35 * u], [-1, -0.2]); arm2([cx - 0.8 * u, sy + 0.2 * u], [cx - 0.9 * u, sy + 1.7 * u], [cx + 0.35 * u, sy + 1.9 * u], [1, 0.1]); }
  else if (pose === 'urn') { arm2([cx + 0.8 * u, sy + 0.2 * u], [cx + 1.35 * u, sy + 0.5 * u], [cx + 1.0 * u, sy - 0.8 * u]); arm2([cx - 0.8 * u, sy + 0.2 * u], [cx - 1.15 * u, sy + 1.5 * u], [cx - 0.8 * u, hip + 0.1 * u]);
    part([P([[cx + 0.55 * u, sy - 0.9 * u], [cx + 1.45 * u, sy - 0.9 * u], [cx + 1.6 * u, sy - 1.8 * u], [cx + 1.3 * u, sy - 2.5 * u], [cx + 0.7 * u, sy - 2.5 * u], [cx + 0.4 * u, sy - 1.8 * u]])], B, ru(u * 0.35), (X, Y) => ((X - cx) % 5 === 0 ? -0.6 : 0)); }
  else if (pose === 'caryatid') { arm2([cx - 0.8 * u, sy + 0.2 * u], [cx - 1.2 * u, sy + 1.5 * u], [cx - 0.85 * u, hip + 0.1 * u]); arm2([cx + 0.8 * u, sy + 0.2 * u], [cx + 1.5 * u, sy - 0.3 * u], [cx + 1.0 * u, hy - 0.5 * u]); }
  else { for (const s of [-1, 1]) arm2([cx + s * 0.8 * u, sy + 0.2 * u], [cx + s * 1.5 * u, sy + 0.6 * u], [cx + s * 1.7 * u, sy - 0.6 * u]); }
  part([P([[cx - 0.84 * u, sy + 0.14 * u], [cx - 0.3 * u, sy - 0.34 * u], [cx + 0.3 * u, sy - 0.34 * u], [cx + 0.84 * u, sy + 0.14 * u], [cx + 0.5 * u, sy + 0.45 * u], [cx, sy + 1.0 * u], [cx - 0.5 * u, sy + 0.45 * u]])], B + 0.5, ru(u * 0.25), (X, Y) => (Math.abs(X - cx) < u * 0.1 && Y > sy + 0.4 * u ? -1.4 : (Y > sy + 0.3 * u && Math.abs(X - cx) > (Y - sy) * 0.5 ? -0.6 : 0)));
  // neck and head
  part([bar(hx - 0.04 * u, sy - 0.25 * u, hx, sy - 0.95 * u, 0.34 * u)], B - 0.3, 2);
  part([Ee(hx, hy, 0.42 * u, 0.56 * u), P([[hx - 0.3 * u, hy + 0.3 * u], [hx + 0.3 * u, hy + 0.3 * u], [hx + 0.16 * u, hy + 0.66 * u], [hx - 0.16 * u, hy + 0.66 * u]])], B + 0.5, ru(u * 0.3));
  if (u > 4) { const e = (dx) => T.rect(Math.round(hx + dx * u - 1), Math.round(hy - 0.04 * u), Math.max(2, Math.round(0.14 * u)), 1, at(R, B - 2.4)); e(-0.2); e(0.12); T.rect(Math.round(hx - 0.3 * u), Math.round(hy - 0.14 * u), Math.max(2, Math.round(0.2 * u)), 1, at(R, B - 1.6)); T.rect(Math.round(hx + 0.08 * u), Math.round(hy - 0.14 * u), Math.max(2, Math.round(0.2 * u)), 1, at(R, B - 1.6));
    for (let j = 0; j < Math.round(0.3 * u); j++) T.px(Math.round(hx - 0.02 * u), Math.round(hy + 0.04 * u + j), at(R, B + 1.2)); T.px(Math.round(hx - 0.1 * u), Math.round(hy + 0.34 * u), at(R, B - 1.8)); T.rect(Math.round(hx - 0.14 * u), Math.round(hy + 0.34 * u), Math.max(3, Math.round(0.3 * u)), 1, at(R, B - 1.8)); }
  if (bow) { const X = Math.round(hx), Y = Math.round(hy), q = Math.max(1, Math.round(0.1 * u)); for (let j = 0; j < Math.round(0.34 * u); j++) T.px(X - 1 + 0, Y - 2 + j, at(R, B + 1.6)); for (let j = 0; j < Math.round(0.34 * u); j++) T.px(X - 2, Y - 2 + j, at(R, B - 1.8)); T.rect(X - Math.round(0.3 * u), Y - Math.round(0.2 * u), Math.round(0.6 * u), 1, at(R, B - 2.4)); T.rect(X - Math.round(0.3 * u), Y - Math.round(0.28 * u), Math.round(0.6 * u), 1, at(R, B + 1.4)); T.rect(X - Math.round(0.22 * u), Y + Math.round(0.34 * u), Math.round(0.44 * u), Math.max(2, Math.round(0.14 * u)), at(R, B + 1.2)); T.rect(X + Math.round(0.14 * u), Y + 1, Math.round(0.2 * u), Math.round(0.4 * u), at(R, B - 1.0)); }
  // hair: a parted cap with locks falling behind the shoulders, or a veil
  if (!isM) part([P([[hx - 0.46 * u, hy + 0.05 * u], [hx - 0.42 * u, hy - 0.45 * u], [hx, hy - 0.62 * u], [hx + 0.42 * u, hy - 0.45 * u], [hx + 0.46 * u, hy + 0.05 * u], [hx + 0.3 * u, hy - 0.22 * u], [hx, hy - 0.3 * u], [hx - 0.3 * u, hy - 0.22 * u]]), P([[hx - 0.46 * u, hy], [hx - 0.62 * u, sy + 0.2 * u], [hx - 0.34 * u, sy + 0.1 * u], [hx - 0.34 * u, hy + 0.1 * u]])], B - 0.9, ru(u * 0.18));
  // feet
  T.rect(Math.round(cx - 0.8 * u), Math.round(yb - 0.14 * u), Math.max(3, Math.round(0.55 * u)), Math.max(2, Math.round(0.16 * u)), at(R, B - 0.4)); T.rect(Math.round(cx + 0.2 * u), Math.round(yb - 0.14 * u), Math.max(3, Math.round(0.55 * u)), Math.max(2, Math.round(0.16 * u)), at(R, B + 0.2));
}
// drop floating specks: connected pieces (4-neighbour) smaller than minPx are removed
export function dropIslands(im, minPx = 300) { const { w, h, d } = im, seen = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) { if (seen[i] || !(d[i] >>> 24)) continue; const st = [i], comp = []; seen[i] = 1; while (st.length) { const p = st.pop(); comp.push(p); const x = p % w, y = (p / w) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const q = Y * w + X; if (!seen[q] && (d[q] >>> 24)) { seen[q] = 1; st.push(q); } } } if (comp.length < minPx) for (const p of comp) d[p] = 0; } return im; }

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
  const R = Mb, B = o.b ?? 4.6, u = h / 7.5, pose = o.pose || 'lily', sd = o.seed || 1;
  const sy = yb - h + 1.55 * u, hip = yb - h + 3.7 * u, hem = yb - 0.1 * u, hx = cx + (pose === 'mourn' ? 0.2 * u : 0), hy = yb - h + 0.55 * u + (pose === 'mourn' ? 0.18 * u : 0);
  const ru = (v) => Math.max(2, Math.round(v));
  const fold = (X, Y) => { const k = (X - cx + 10 * u) / (u * 0.3) + Math.sin((Y - hip) / (u * 1.1) + sd) * 0.8 - Math.max(0, (Y - hip) / u) * (X < cx ? 0.5 : -0.4), q = k - Math.floor(k); return (q < 0.16 ? -1.6 : q < 0.3 ? -0.6 : q > 0.78 ? 0.8 : 0) - (Y > hem - 0.25 * u ? 0.7 : 0); };
  const part = (parts, b, r, tone) => puff(T, parts, R, b, { r, tone });
  // the skirt, torso, a weight leg under the cloth on the left, the free knee pushing it forward on the right
  part([P([[cx - 0.66 * u, hip], [cx + 0.64 * u, hip - 0.1 * u], [cx + 1.08 * u, hem], [cx - 1.02 * u, hem]])], B, ru(u * 0.45), fold);
  part([P([[cx - 0.78 * u, hip + 0.5 * u], [cx - 0.1 * u, hip + 0.5 * u], [cx - 0.2 * u, hem], [cx - 0.86 * u, hem]])], B + 0.4, ru(u * 0.3), (X, Y) => fold(X, Y) * 0.7);
  part([Ee(cx + 0.46 * u, hem - 1.7 * u, 0.4 * u, 1.0 * u)], B + 0.5, ru(u * 0.3), (X, Y) => fold(X, Y) * 0.6);
  part([P([[cx - 0.3 * u, sy - 0.32 * u], [cx + 0.3 * u, sy - 0.32 * u], [cx + 1.0 * u, sy + 0.1 * u], [cx + 0.66 * u, hip + 0.1 * u], [cx - 0.64 * u, hip + 0.1 * u], [cx - 1.0 * u, sy + 0.1 * u]])], B + 0.1, ru(u * 0.4), (X, Y) => (Y > sy + 0.5 * u && Math.abs(X - cx - (Y - sy) * 0.2) < u * 0.06 ? -1.2 : 0));
  // a sash from the left shoulder across the chest to the right hip, its fall hanging under the gathering
  part([P([[cx - 0.9 * u, sy], [cx - 0.5 * u, sy - 0.05 * u], [cx + 0.7 * u, hip - 0.1 * u], [cx + 0.2 * u, hip + 0.4 * u]])], B - 0.4, ru(u * 0.2));
  const arm = (a, b2, c, w) => part([bar(a[0], a[1], b2[0], b2[1], w), bar(b2[0], b2[1], c[0], c[1], w * 0.85)], B + 0.3, ru(w * 0.4));
  const hand = (x, y) => { part([Ee(x, y, 0.17 * u, 0.2 * u)], B + 0.6, 2); for (let i = -1; i <= 1; i++) T.rect(Math.round(x + i * 0.07 * u), Math.round(y + 0.16 * u), 1, Math.max(1, Math.round(0.12 * u)), at(R, B - 1.2)); };
  const aw = 0.36 * u;
  if (pose === 'lily') { arm([cx - 0.95 * u, sy + 0.15 * u], [cx - 1.18 * u, sy + 1.5 * u], [cx - 1.0 * u, hip + 0.1 * u], aw); hand(cx - 1.0 * u, hip + 0.2 * u); arm([cx + 0.95 * u, sy + 0.15 * u], [cx + 1.2 * u, sy + 1.3 * u], [cx + 0.3 * u, sy + 1.6 * u], aw); hand(cx + 0.28 * u, sy + 1.6 * u);
    for (let y = hip; y < yb - 0.2 * u; y++) T.px(Math.round(cx - 1.0 * u + Math.sin(y / 9) * 1.2), Math.round(y), at(Lf, 2.4)); }
  else if (pose === 'mourn') { arm([cx + 0.95 * u, sy + 0.15 * u], [cx + 1.25 * u, sy + 1.4 * u], [hx + 0.34 * u, hy + 0.4 * u], aw); hand(hx + 0.34 * u, hy + 0.42 * u); arm([cx - 0.95 * u, sy + 0.15 * u], [cx - 1.0 * u, sy + 1.7 * u], [cx + 0.1 * u, hip - 0.1 * u], aw); hand(cx + 0.1 * u, hip - 0.05 * u); }
  else if (pose === 'urn') { arm([cx + 0.95 * u, sy + 0.15 * u], [cx + 1.35 * u, sy + 0.0 * u], [cx + 1.0 * u, sy - 1.0 * u], aw); hand(cx + 1.0 * u, sy - 1.05 * u); arm([cx - 0.95 * u, sy + 0.15 * u], [cx - 1.15 * u, sy + 1.5 * u], [cx - 0.9 * u, hip + 0.1 * u], aw); hand(cx - 0.9 * u, hip + 0.2 * u);
    part([P([[cx + 0.55 * u, sy - 1.0 * u], [cx + 1.45 * u, sy - 1.0 * u], [cx + 1.6 * u, sy - 1.9 * u], [cx + 1.3 * u, sy - 2.6 * u], [cx + 0.7 * u, sy - 2.6 * u], [cx + 0.4 * u, sy - 1.9 * u]])], B, ru(u * 0.35), (X, Y) => ((X - cx) % 5 === 0 ? -0.6 : 0)); }
  else if (pose === 'caryatid') { arm([cx - 0.95 * u, sy + 0.15 * u], [cx - 1.2 * u, sy + 1.5 * u], [cx - 0.95 * u, hip + 0.0 * u], aw); hand(cx - 0.95 * u, hip + 0.1 * u); arm([cx + 0.95 * u, sy + 0.15 * u], [cx + 1.45 * u, sy - 0.5 * u], [cx + 0.95 * u, hy - 0.5 * u], aw); hand(cx + 0.9 * u, hy - 0.55 * u); }
  else { for (const s of [-1, 1]) { arm([cx + s * 0.95 * u, sy + 0.15 * u], [cx + s * 1.6 * u, sy + 0.5 * u], [cx + s * 1.8 * u, sy - 0.7 * u], aw); hand(cx + s * 1.8 * u, sy - 0.8 * u); } }
  if (pose === 'mourn') part([P([[hx - 0.55 * u, hy + 0.1 * u], [hx - 0.45 * u, hy - 0.5 * u], [hx, hy - 0.78 * u], [hx + 0.5 * u, hy - 0.5 * u], [hx + 0.6 * u, hy + 0.2 * u], [hx + 0.9 * u, sy + 1.3 * u], [hx - 0.5 * u, sy + 1.4 * u], [hx - 0.9 * u, sy + 0.8 * u]])], B - 1.0, ru(u * 0.3), (X, Y) => (Y > sy && (X - hx) % 6 < 2 ? -1 : 0));
  // neck and head
  part([bar(hx - 0.04 * u, sy - 0.25 * u, hx, sy - 0.95 * u, 0.34 * u)], B - 0.3, 2);
  part([Ee(hx, hy, 0.42 * u, 0.56 * u), P([[hx - 0.3 * u, hy + 0.3 * u], [hx + 0.3 * u, hy + 0.3 * u], [hx + 0.16 * u, hy + 0.66 * u], [hx - 0.16 * u, hy + 0.66 * u]])], B + 0.5, ru(u * 0.3));
  if (u > 4) { const e = (dx) => T.rect(Math.round(hx + dx * u - 1), Math.round(hy - 0.04 * u), Math.max(2, Math.round(0.14 * u)), 1, at(R, B - 2.4)); e(-0.2); e(0.12); T.rect(Math.round(hx - 0.3 * u), Math.round(hy - 0.14 * u), Math.max(2, Math.round(0.2 * u)), 1, at(R, B - 1.6)); T.rect(Math.round(hx + 0.08 * u), Math.round(hy - 0.14 * u), Math.max(2, Math.round(0.2 * u)), 1, at(R, B - 1.6));
    for (let j = 0; j < Math.round(0.3 * u); j++) T.px(Math.round(hx - 0.02 * u), Math.round(hy + 0.04 * u + j), at(R, B + 1.2)); T.px(Math.round(hx - 0.1 * u), Math.round(hy + 0.34 * u), at(R, B - 1.8)); T.rect(Math.round(hx - 0.14 * u), Math.round(hy + 0.34 * u), Math.max(3, Math.round(0.3 * u)), 1, at(R, B - 1.8)); }
  // hair: a parted cap with locks falling behind the shoulders, or a veil
  if (pose !== 'mourn') part([P([[hx - 0.46 * u, hy + 0.05 * u], [hx - 0.42 * u, hy - 0.45 * u], [hx, hy - 0.62 * u], [hx + 0.42 * u, hy - 0.45 * u], [hx + 0.46 * u, hy + 0.05 * u], [hx + 0.3 * u, hy - 0.22 * u], [hx, hy - 0.3 * u], [hx - 0.3 * u, hy - 0.22 * u]]), P([[hx - 0.46 * u, hy], [hx - 0.62 * u, sy + 0.2 * u], [hx - 0.34 * u, sy + 0.1 * u], [hx - 0.34 * u, hy + 0.1 * u]])], B - 0.9, ru(u * 0.18));
  // feet
  T.rect(Math.round(cx - 0.8 * u), Math.round(yb - 0.14 * u), Math.max(3, Math.round(0.55 * u)), Math.max(2, Math.round(0.16 * u)), at(R, B - 0.4)); T.rect(Math.round(cx + 0.2 * u), Math.round(yb - 0.14 * u), Math.max(3, Math.round(0.55 * u)), Math.max(2, Math.round(0.16 * u)), at(R, B + 0.2));
}
// drop floating specks: connected pieces (4-neighbour) smaller than minPx are removed
export function dropIslands(im, minPx = 300) { const { w, h, d } = im, seen = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) { if (seen[i] || !(d[i] >>> 24)) continue; const st = [i], comp = []; seen[i] = 1; while (st.length) { const p = st.pop(); comp.push(p); const x = p % w, y = (p / w) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const q = Y * w + X; if (!seen[q] && (d[q] >>> 24)) { seen[q] = 1; st.push(q); } } } if (comp.length < minPx) for (const p of comp) d[p] = 0; } return im; }

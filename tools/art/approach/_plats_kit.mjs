// The Castle Approach's ledge kit (SURF builder): ledges painted in TONES like the surfaces (a ramp and a float tone per pixel, resolved
// once), on the Keep's frame contract (mk: a run of n tiles; the ends may differ, everything between repeats on 16 with the seam on the
// tile line). Light from the upper right; the walking row is quiet stone or oak, never gold or red; undersides blunt; nothing points down.
import { Img, idx } from '../keep/_plats_kit.mjs';
import { fin } from '../plats/_kit.mjs';
import { BAS, CYC, RED, IR, RU, THORN, RIME, OAK, TURF, HORNS, hash } from './_surfaces_kit.mjs';
import { ENV as E } from '../palette.mjs';
export { BAS, CYC, RED, IR, RU, THORN, RIME, OAK, TURF, HORNS, hash, E };
export const OL = E.deep[0];

// a tone canvas over a run: set / add / rect, then write into the Img (unset pixels stay clear)
export class Tc {
  constructor(w, h) { this.w = w; this.h = h; this.R = new Array(w * h).fill(null); this.v = new Float32Array(w * h); }
  in(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h; }
  set(x, y, R, v) { x = Math.round(x); y = Math.round(y); if (this.in(x, y)) { const k = y * this.w + x; this.R[k] = R; this.v[k] = v; } return this; }
  add(x, y, d) { x = Math.round(x); y = Math.round(y); if (this.in(x, y) && this.R[y * this.w + x]) this.v[y * this.w + x] += d; return this; }
  has(x, y) { return this.in(x, y) && !!this.R[y * this.w + x]; }
  clear(x, y) { if (this.in(x, y)) this.R[y * this.w + x] = null; return this; }
  rect(x, y, w, h, R, v) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, R, typeof v === 'function' ? v(i, j) : v); return this; }
  to(img) { for (let k = 0; k < this.w * this.h; k++) if (this.R[k]) img.d[k] = idx(this.R[k], this.v[k]); return img; }
}
// the role of tile t in a run of n: s (alone), w / e (the ends), c (the middle of an odd run of 3+), m (t % 4 == 1) or a (t % 4 == 3, or
// any other even tile): the cutter takes m from tile 1 and a from tile 3 of a run of five, and the game lays them in turn
export const roleOf = (t, n) => (n === 1 ? 's' : t === 0 ? 'w' : t === n - 1 ? 'e' : n >= 3 && n % 2 && t === (n - 1) / 2 ? 'c' : t % 4 === 1 ? 'm' : 'a');
// a kind: fn(T, n, W, each) paints the run; each(f) calls f(x0, role, t) for every tile
export const kind = (k, title, h, fn, o = {}) => ({ k, title, h, ...o, run(n) { const W = n * 16, T = new Tc(W, h);
  fn(T, n, W, (f) => { for (let t = 0; t < n; t++) f(t * 16, roleOf(t, n), t); }); const img = T.to(new Img(W, h)); return fin(img, o.ol || OL); } });

// the walking slab: `rows` tones from the top on ramp R, the west end a step darker and the east end a step lighter below the top row
export function slab(T, W, rows, R, mark) { rows.forEach((t, y) => { for (let x = 0; x < W; x++) { let v = t; if (y > 0 && x === 0) v -= 1; if (y > 0 && x === W - 1) v += 0.8; if (mark) v += mark(x, y) || 0; T.set(x, y, R, v); } }); }
// oak seen along its length: lit top row, grain dashes in the body (never across the plank; cut at the tile lines so the frames lay
// in any order), a dark foot
export function oak(T, x0, x1, y0, rows, sd = 1) { for (let x = x0; x < x1; x++) rows.forEach((t, j) => { let v = t; if (j > 0 && j < rows.length - 1 && hash(Math.floor(((x & 15) + j * 5) / 7), j * 31 + (x >> 4), sd) < 0.18) v -= 0.6; T.set(x, y0 + j, OAK, v); }); }
// a butt joint in a plank at x, rows y0..y1 (the plank end to its left catches the light)
export function butt(T, x, y0, y1) { for (let y = y0; y <= y1; y++) { T.set(x, y, OAK, 0.9); T.add(x - 1, y, 0.6); } }
// a stone corbel of `steps` courses stepping in to a blunt foot, centred on cx from y0; R ramp, b base tone
export function corbel(T, cx, y0, w, steps, R, b, sh = 3) { let y = y0; for (let s = 0; s < steps; s++) { const ww = w - s * 2 * (s ? 1 : 0) - (s === steps - 1 ? 0 : 0), hh = sh + (s === 0 ? 1 : 0), x = Math.round(cx - ww / 2);
    for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) T.set(x + i, y + j, R, b + (j === 0 ? 1.4 : 0) + (i === ww - 1 ? 0.9 : i === 0 ? -0.8 : 0) - (j === hh - 1 && s === steps - 1 ? 1.0 : 0)); y += hh; } return y; }
// iron: a flat bar w x h lit on top and east; a bolt head 2 x 1
export const bar = (T, x, y, w, h, b = 3) => T.rect(x, y, w, h, IR, (i, j) => b + (j === 0 ? 1.1 : 0) + (i === w - 1 ? 0.7 : 0) - (i === 0 ? 0.7 : 0) - (j === h - 1 && h > 2 ? 1 : 0));
export const bolt = (T, x, y) => { T.set(x, y, IR, 1.4); T.set(x + 1, y, IR, 3.8); };
// the eye plates a hung run's chains are made fast in: at x 2..5 and W-6..W-3 (the engine draws the chains up from x+2 and x+W-6)
export function eyes(T, W, y = 1) { for (const x of [2, W - 6]) { T.rect(x, y, 4, 4, IR, (i, j) => (i === 0 || j === 3 ? 1.6 : i === 3 || j === 0 ? 4.4 : 3)); T.set(x + 1, y + 1, IR, 0.4); T.set(x + 2, y + 1, IR, 0.6); T.set(x + 1, y + 2, IR, 0.6); T.set(x + 2, y + 2, IR, 2); } }
// stamp the flame horns (HORNS size) centred on cx at y with f(x, y, lit) -> [R, v]
export function hornsAt(T, cx, y, size, f) { const g = HORNS[size], w = g[0].length, x0 = cx - (w >> 1); g.forEach((row, j) => { for (let i = 0; i < w; i++) { if (row[i] !== 'X') continue; const lit = !(g[j - 1] && g[j - 1][i] === 'X') || row[i + 1] !== 'X'; const r = f(x0 + i, y + j, lit); if (r) T.set(x0 + i, y + j, r[0], r[1]); } }); }

// polygonal stones in one tile: a Voronoi of tile-local seeds {x, y, v?, b?, e?}. The e seeds stand on the tile line (given at x 0, copied
// to x 16) and columns 0, 1, 14 and 15 see only those, so every tile meets its neighbour the same way whatever its variant. A seed's b is
// the row its stone ends on (air below). f(x, y, seed, d, nx, ny, foot) -> [R, v]: d is the distance to the nearest joint and (nx, ny) the
// joint's outward normal; foot is true on the stone's last row.
export function vtile(T, x0, y0, y1, seeds, f, sx = 0.8) {
  const S = [...seeds]; for (const s of seeds) if (s.e) S.push({ ...s, x: s.x + 16 });
  for (let i = 0; i < 16; i++) for (let y = y0; y < y1; y++) {
    const eo = i <= 1 || i >= 14, px = i + 0.5, py = y + 0.5; let b = -1, bd = 1e9;
    S.forEach((s, k) => { if (eo && !s.e) return; const dx = (px - s.x) * sx, dy = py - s.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; b = k; } });
    const B = S[b]; if (B.b !== undefined && y > B.b) continue;
    let m = 1e9, nx = 0, ny = 0;
    S.forEach((s, k) => { if (k === b || (eo && !s.e)) return; const ux = (s.x - B.x) * sx, uy = s.y - B.y, ul = Math.hypot(ux, uy); if (!ul) return;
      const dd = ul / 2 - ((px - B.x) * sx * ux + (py - B.y) * uy) / ul; if (dd < m) { m = dd; nx = ux / ul; ny = uy / ul; } });
    const r = f(x0 + i, y, B, m, nx, ny, B.b !== undefined && y === B.b); if (r) T.set(x0 + i, y, r[0], r[1]);
  }
}
// the usual face for vtile: a joint where d < jw, a lit bevel on the edges that face the light, a dark one on those that face away
export const face = (R, o = {}) => (x, y, s, d, nx, ny, foot) => { if (d < (o.jw ?? 0.7)) return [R, o.jt ?? 1.2];
  const dl = nx * 0.7071 - ny * 0.7071; let v = (s.v ?? o.base ?? 4) + (o.f ? o.f(x, y, s, d) : 0);
  if (d < (o.bev ?? 1.7)) v += dl > 0.3 ? (o.lit ?? 1.1) : dl < -0.3 ? -(o.sh ?? 0.9) : 0; if (foot) v -= 1; return [R, v]; };
// a straight member w wide from (ax, ay) to (bx, by): f(x, y, u, side) -> [R, v], u 0..1 along it, side across it (positive toward
// the upper right when lit(): use it to light the face that looks at the light); clip(x, y) may refuse a pixel
export function seg(T, ax, ay, bx, by, w, f, clip) {
  const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy, len = Math.sqrt(L2); let nx = -dy / len, ny = dx / len; if (nx * 0.7071 - ny * 0.7071 < 0) { nx = -nx; ny = -ny; }
  for (let y = Math.floor(Math.min(ay, by) - w); y <= Math.ceil(Math.max(ay, by) + w); y++) for (let x = Math.floor(Math.min(ax, bx) - w); x <= Math.ceil(Math.max(ax, bx) + w); x++) {
    const px = x + 0.5, py = y + 0.5, u = ((px - ax) * dx + (py - ay) * dy) / L2; if (u < 0 || u > 1) continue;
    const side = (px - ax) * nx + (py - ay) * ny; if (Math.abs(side) > w / 2) continue; if (clip && !clip(x, y)) continue;
    const r = f(x, y, u, side); if (r) T.set(x, y, r[0], r[1]); }
}
// a per-variant number: the same for a role and k in every run
export const rh = (role, k, sd = 0) => hash(role.charCodeAt(0), k, 700 + sd);
// polygonal stones in one tile from a net of joint polylines (tile-local [[x, y], ...]); the bed joints cross the tile lines level at
// the same rows in every variant and the head joints stay 3 px or more inside the tile, so any two frames meet. f(x, y, d, nx, ny) -> [R, v]
// with d the distance to the nearest joint and (nx, ny) the way to it (the stone edge's outward normal), as face() takes it
export function jnet(T, x0, y0, y1, lines, f, clip) {
  const S = []; for (const L of lines) for (let k = 0; k + 1 < L.length; k++) S.push([L[k], L[k + 1]]);
  for (let i = 0; i < 16; i++) for (let y = y0; y < y1; y++) { if (clip && !clip(i, y)) continue; const px = i + 0.5, py = y + 0.5; let m = 1e9, nx = 0, ny = 0;
    for (const [[ax, ay], [bx, by]] of S) { const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1e-9; let u = ((px - ax) * dx + (py - ay) * dy) / L2; u = u < 0 ? 0 : u > 1 ? 1 : u;
      const qx = ax + u * dx - px, qy = ay + u * dy - py, d = Math.hypot(qx, qy); if (d < m) { m = d; nx = d ? qx / d : 0; ny = d ? qy / d : 0; } }
    const r = f(x0 + i, y, m, nx, ny); if (r) T.set(x0 + i, y, r[0], r[1]); }
}
// the walking line of a timber ledge (the Wharf's approved treatment): a cool sheen of moonlight on row 0, brighter toward each tile's lit
// east side, the worn top of the wood under it, a dark lip under that, so the line reads against any dimmed wall behind
export function wetTop(T, W, lip = true) { for (let x = 0; x < W; x++) { const u = x & 15; T.set(x, 0, E.cloud, (u >= 9 && u <= 13) || x === W - 1 ? 4 : 3); T.set(x, 1, OAK, 5); if (lip) T.set(x, 2, E.bark, 1); } }

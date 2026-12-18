// The Foundry's surface kit (SURF builder). Everything is painted into a TONE BUFFER on a torus (Cv): each pixel holds a master-
// colour ramp and a tone on it (fractional while painting, rounded once at the end), so the passes of the directive stack as numbers:
// structure (units and joints) -> light and volume (lit arrises up-right, shadowed feet and west faces, contact shadows) -> material
// (grog, grain, pores) -> age (glaze, soot, spatter, spalls where their causes are) -> cleanup (lone pixels folded into their
// neighbours). Master ramps only (ENV / ZOMBIE): the composite ramps below are lists of master colours, dark to light.
// The place: pale buff FIREBRICK glazed by heat, LOAM and moulding SAND, dull BRONZE with verdigris, IRON, sooted OAK. Dim: the moon
// through high vents, upper right; no furnace glow is ever baked into a fill.
import { Img, hash, rng } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as H } from '../palette.mjs';
import { idx } from '../env.mjs';
export { Img, hash, rng, idx, E, Z, H };

// ---- composite ramps (dark -> light; every step a master colour)
// buff firebrick: plum shadow, olive-buff body, moon-grey lit arris (warm body, cool light: the moon is the light here)
export const FB = [E.bronze[0], E.lampstone[1], Z.gambeson[0], E.creamH[0], E.creamH[1], E.creamH[2], Z.gambeson[3]];
// harder-fired firebrick, flashed toward pink-brown; and a yellower, softer-fired one
export const FR = [E.bronze[0], E.lampstone[1], E.lampstone[2], E.lampstone[3], Z.fleshC[2], E.creamH[1], E.creamH[2]];
export const FY = [E.bronze[0], E.lampstone[1], Z.gambeson[0], Z.ragB[2], Z.ragB[3], E.creamH[2], Z.gambeson[3]];
// fireclay joints: the thin pale-brown mortar of a furnace lining (dark in the joint, its lip catching a little light)
export const JT = [E.bronze[0], E.hall[1], E.lampstone[1], E.lampstone[2], Z.gambeson[0]];
// heat glaze: a brown glass fused onto the brick face (never orange: the brightest step is a cool moon sheen)
export const GL = [E.deep[0], E.bronze[1], E.bronze[2], E.bronze[3], E.deep[4], E.deep[5]];
// a glazed brick face: the buff gone to a glassy amber-brown, a cool moon sheen in its gloss
export const GZ = [E.bronze[0], E.firestone[1], E.bronze[1], E.bronze[2], E.bronze[3], E.deep[4], E.deep[5]];
// sooted firebrick (black-brown, not plum), sooted flashed brick, and black glass fused over soot (cool moon on its gloss)
export const SB = [E.bronze[0], E.bark[1], E.bark[2], E.bark[3], E.bark[4], E.creamH[0], E.creamH[1]];
export const SB2 = [E.bronze[0], E.deep[0], E.bark[1], E.bark[2], E.bark[3], E.bark[4], E.creamH[0]];
export const GK = [E.bronze[0], E.deep[0], E.earth[1], E.bronze[1], E.deep[3], E.deep[4], E.deep[5]];
// vitreous drips: blue-black glass beads with a cool sheen
export const VD = E.deep;
// soot: the deep ramp under everything
export const SO = [E.deep[0], E.deep[1], E.hall[1], E.deep[2], E.lampstone[1]];
// loam: clay, sand, chopped straw and dung, plastered on (warm grey-brown), and its straw
export const LO = [E.bronze[0], Z.dirt[1], E.earth[3], Z.dirt[2], E.earth[4], Z.dirt[3], E.earth[5], Z.dirt[4]];
export const STR = Z.ragB;
// moulding sand: near-black green sand, cool and fine; facing sand a shade paler
export const SD = [E.bronze[0], E.bark[1], E.bark[2], Z.dirt[1], E.bark[3], Z.dirt[2], E.bark[4], Z.dirt[3]];
// bronze, verdigris, iron, oak (sooted), charcoal
export const BZ = E.bronze, VG = [E.deep[1], E.verdigris[0], E.verdigris[1], E.verdigris[2]], IR = E.iron;
export const OK = [E.bronze[0], E.wood[0], E.wood[1], E.wood[2], E.wood[3], E.wood[4]];
export const OKG = [E.bronze[0], E.bark[1], E.bark[2], E.bark[3], E.bark[4], Z.gambeson[1]];   // silvered, dry oak
export const CC = [E.deep[0], E.deep[1], E.bark[1], E.deep[3], E.bark[3], E.deep[5]];        // charcoal: black, a cool sheen on its facets
export const RS = [E.deep[1], Z.rust[0], Z.rust[1], E.lampstone[3], Z.rust[2]];               // rust bloom on iron
export const RP = [E.deep[0], E.wood[0], E.bark[2], Z.rag[2], Z.rag[3], Z.rag[4]];           // hemp rope
export const MN = [E.deep[0], E.stone[1], E.stone[2], E.stone[3], E.stone[4]];                // moonlit air through a vent (dim)
// each fill its own ground colour (no two pieces may share more than 10% of their pixels):
export const LW = [E.bronze[0], E.earth[2], E.lampstone[2], Z.fleshC[1], E.limeH[0], Z.bone[0], E.limeH[1]];                       // limewashed brick, greyed by soot
export const MS = [E.bronze[0], Z.rag[0], E.earth[2], Z.rag[1], E.lampstone[2], Z.fleshC[1], Z.rag[2], E.lampstone[3]];          // moulding sand, rammed
export const IB = [E.bronze[0], Z.rag[0], Z.fleshC[0], H.glove[0], H.buzz[0], Z.fleshC[1], H.buzz[1], H.buzz[2]];                 // burnt sand of a pig bed
export const LF = [E.bronze[0], E.earth[1], E.earth[2], E.earth[3], E.earth[4], Z.dirt[3], E.earth[5]];                            // trodden loam floor
export const CY = [E.bronze[0], Z.boot[0], Z.boot[1], H.buzz[0], Z.fleshC[1]];                                                        // red clay under flags
export const GR = [E.bronze[0], E.lampstone[0], E.lampstone[1], E.lampstone[2], E.lampstone[3]];                                 // fireclay grout and bed
export const SV = [E.stone[0], E.stone[1], E.stone[2], E.stone[3]];                                                             // the cold dark of a bell chamber
export const CU = [E.bronze[0], E.firestone[1], H.hair[1], E.firestone[2], Z.rust[1], H.hair[3]];                                  // copper pigs
export const TT = [E.bronze[0], H.hair[0], H.hair[1], H.buzz[0], H.hair[2], H.hair[3]];                                          // smoke-browned oak of the roof
export const RT = [E.bronze[0], Z.rag[0], Z.rag[1], Z.rag[2], Z.rag[3]];                                                         // grey-brown deal of the loft
export const FD = [E.bronze[0], E.firestone[0], E.firestone[1], E.firestone[2], Z.rag[2]];                                       // smoked deal boards

// ---- the tone buffer on a torus
export const wrap = (a, n) => ((Math.round(a) % n) + n) % n;
export class Cv {
  constructor(w, h = w, o = {}) { this.w = w; this.h = h; this.tor = o.wrap !== false; const n = w * h; this.R = new Array(n).fill(null); this.v = new Float32Array(n); this.tag = new Int32Array(n); this.keep = new Uint8Array(n); }
  ix(x, y) { x = Math.round(x); y = Math.round(y); if (this.tor) return wrap(y, this.h) * this.w + wrap(x, this.w); return x < 0 || y < 0 || x >= this.w || y >= this.h ? -1 : y * this.w + x; }
  set(x, y, R, v, tag) { const i = this.ix(x, y); if (i < 0) return this; this.R[i] = R; this.v[i] = v; if (tag !== undefined) this.tag[i] = tag; return this; }
  add(x, y, d) { const i = this.ix(x, y); if (i >= 0 && this.R[i]) this.v[i] += d; return this; }
  val(x, y) { const i = this.ix(x, y); return i < 0 ? 0 : this.v[i]; }
  ramp(x, y) { const i = this.ix(x, y); return i < 0 ? null : this.R[i]; }
  tg(x, y) { const i = this.ix(x, y); return i < 0 ? -1 : this.tag[i]; }
  setTag(x, y, t) { const i = this.ix(x, y); if (i >= 0) this.tag[i] = t; return this; }
  pin(x, y) { const i = this.ix(x, y); if (i >= 0) this.keep[i] = 1; return this; }   // a deliberate single-pixel accent the cleanup must leave
  col(x, y) { const i = this.ix(x, y); return i < 0 || !this.R[i] ? 0 : idx(this.R[i], this.v[i]); }
  rect(x, y, w, h, R, v, tag) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, R, typeof v === 'function' ? v(i, j) : v, tag); return this; }
  addRect(x, y, w, h, d) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.add(x + i, y + j, typeof d === 'function' ? d(i, j) : d); return this; }
  each(f) { for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) f(x, y); return this; }
  img() { const im = new Img(this.w, this.h); for (let i = 0; i < im.d.length; i++) if (this.R[i]) im.d[i] = idx(this.R[i], this.v[i]); return im; }
}

// ---- smooth periodic fields on the torus (about [-1, 1]); mx, my the highest whole frequencies across and down
export function field(seed, W, n = 4, mx = 3, my = mx, H = W) {
  const T = []; for (let k = 0; k < n; k++) { let fx = Math.round((hash(k, 1, seed) * 2 - 1) * mx), fy = Math.round((hash(k, 2, seed) * 2 - 1) * my); if (!fx && !fy) fy = 1; T.push([fx, fy, hash(k, 3, seed) * 6.2832, 1 / (1 + 0.3 * (Math.abs(fx) + Math.abs(fy)))]); }
  const norm = T.reduce((s, t) => s + t[3], 0);
  return (x, y) => { let s = 0; for (const [fx, fy, ph, a] of T) s += a * Math.cos(6.2832 * (fx * x / W + fy * y / H) + ph); return s / norm; };
}
// an irregular blot: f(x, y, e, dx, dy) for each pixel inside an ellipse whose rim wobbles (e 0..1 from the centre)
export function blot(cx, cy, rx, ry, seed, f, wob = 0.2) {
  for (let y = -ry - 3; y <= ry + 3; y++) for (let x = -rx - 3; x <= rx + 3; x++) { const dx = x / rx, dy = y / ry, a = Math.atan2(dy, dx), e = Math.hypot(dx, dy) * (1 + wob * Math.sin(a * 3 + seed) + wob * 0.6 * Math.sin(a * 5 + seed * 2.3)); if (e < 1) f(cx + x, cy + y, e, x, y); }
}
// a list of lengths summing exactly to S: drawn from pat (array, or fn(k, r)), the short remainder folded into its neighbour
export function fit(S, pat, seed = 1, min = 5) {
  const out = []; let t = 0, k = 0;
  while (t < S) { let w = typeof pat === 'function' ? pat(k, hash(k, 3, seed)) : pat[Math.floor(hash(k, 5, seed) * pat.length)]; k++; if (t + w > S) w = S - t; out.push(w); t += w; }
  if (out.length > 1 && out[out.length - 1] < min) { const l = out.pop(); out[out.length - 1] += l; }
  return out;
}

// ---- small clusters (micro scale: 2..4 px, never one). Shapes, then a placer that keeps them off each other.
export const CL = [[[0, 0], [1, 0]], [[0, 0], [0, 1]], [[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [1, 1]], [[0, 0], [1, 0], [2, 0]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[1, 0], [0, 1], [1, 1]], [[0, 0], [1, 0], [0, 1], [1, 1]]];
export function clusters(n, seed, W, H, f, o = {}) {
  const r = rng(seed * 7919 + 17), used = new Set();
  for (let k = 0, tries = 0; k < n && tries < n * 8; tries++) { const x = Math.floor(r() * W), y = Math.floor(r() * H), sh = CL[Math.floor(r() * (o.shapes ?? CL.length))];
    if (o.ok && !o.ok(x, y)) continue; const key = `${x >> 2},${y >> 2}`; if (used.has(key)) continue; used.add(key);
    f(x, y, sh, r, k); k++; }
}

// ---- masonry on the torus: courses of height ch (array or number); lens(row) the brick lengths of each course (summing to W);
// off(row) the course's offset. Returns bricks { x, y, w, h, row, n, q } (x may be negative: the torus wraps it). id = index + 1.
export function courses(W, H, ch, lens, off, seed = 1) {
  const hs = Array.isArray(ch) ? ch : Array(Math.round(H / ch)).fill(ch), out = []; let y = 0;
  hs.forEach((h, row) => { const L = lens(row); let x = -off(row); L.forEach((w, n) => { out.push({ x, y, w, h, row, n, q: hash(n, row, seed) }); x += w; }); y += h; });
  return out;
}
// lay bricks into the buffer: joint column at x, joint row at y + h - 1; face(i, j, b) returns [R, tone] for face pixel i, j of brick b
export function layBricks(cv, bricks, JR, jt, face) {
  bricks.forEach((b, k) => { for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) {
    const x = b.x + i, y = b.y + j;
    if (j === b.h - 1) cv.set(x, y, JR, jt - (i === 0 ? 0.6 : 0), -(k + 1));
    else if (i === 0) cv.set(x, y, JR, jt + (j === 0 ? -0.4 : 0), -(k + 1));
    else { const [R, t] = face(i - 1, j, b); cv.set(x, y, R, t, k + 1); } } });
}
// a recess in a face (a spall, a chip): the floor of it sinks `d`, its upper and east rims fall into shadow, its lower and west rims
// (which face the light) lift; inside(x, y) says what is in it
export function recess(cv, inside, x0, y0, x1, y1, d = -0.8, o = {}) {
  const pts = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (inside(x, y)) pts.push([x, y]);
  for (const [x, y] of pts) { const up = !inside(x, y - 1), rt = !inside(x + 1, y), dn = !inside(x, y + 1), lf = !inside(x - 1, y);
    let t = d; if (up) t -= o.shadow ?? 1; else if (rt) t -= (o.shadow ?? 1) * 0.6; else if (dn || lf) t += o.lip ?? 0.9; cv.add(x, y, t); }
}
// a glaze run: a tongue of fused glass running DOWN from (x, y) len px, w0 wide at its head and thinning, wandering a pixel now and
// then, swelling where it crosses a bed joint (o.joint(y)), ending in a fat bead. A raised skin: dark west edge, lit east edge, a cool
// sheen streak in from the lit edge near its head and on the bead's shoulder, a contact shadow on the brick west of it and under the
// bead. o.R ramp (GL, body tone o.b), o.bead false for a run that just thins out.
export function glazeRun(cv, x, y, len, w0, seed, o = {}) {
  const R = o.R || GL, r = rng(seed * 131 + 9), b = o.b ?? 2, top = R.length - 1, tag = o.tag ?? 900; let cx = x; const pts = [];
  for (let j = 0; j < len; j++) { const yy = y + j, atJ = o.joint && o.joint(yy), after = o.joint && o.joint(yy - 1), f = j / len;
    if (j > 2 && !atJ && r() < 0.12) cx += r() < 0.55 ? -1 : 1;
    const base = Math.max(2, Math.round(w0 - (w0 - 2) * Math.min(1, f * 1.3))), ww = base + (atJ ? 1 : 0), x0 = cx - (atJ ? 1 : 0);
    for (let i = 0; i < ww; i++) { let t = b; if (i === ww - 1) t += 1; else if (i === 0 && ww > 2) t -= 1; if (atJ && i === ww - 2) t = top; cv.set(x0 + i, yy, R, t, tag); }
    if (o.shadow !== false && cv.tg(x0 - 1, yy) !== tag) cv.add(x0 - 1, yy, -0.7);
    pts.push([x0, yy, ww]); }
  if (o.sheen !== false && w0 >= 3) for (let k = 0; k < 3; k++) { const p = pts[Math.min(pts.length - 1, 1 + k)]; if (p[2] >= 3) cv.set(p[0] + p[2] - 2, p[1], R, top - (k === 2 ? 1 : 0), tag); }
  const [ex, ey, ew] = pts[pts.length - 1];
  if (o.bead !== false) { const bw = Math.min(4, ew + 1), bx = ex - (bw > ew ? 1 : 0);
    for (let j = 1; j <= 3; j++) for (let i = 0; i < bw; i++) { if (j === 3 && (i === 0 || i === bw - 1)) continue; let t = b + (i === bw - 1 ? 1 : 0) - (j === 3 ? 1 : 0) - (i === 0 ? 1 : 0); cv.set(bx + i, ey + j, R, t, tag); }
    cv.set(bx + bw - 2, ey + 1, R, top, tag); cv.set(bx + bw - 2, ey + 2, R, top - 1, tag);
    if (o.shadow !== false) { for (let i = 0; i < bw - 1; i++) cv.add(bx + i, ey + 4, -0.8); cv.add(bx - 1, ey + 2, -0.7); } }
  return pts;
}
// a vitreous drip: a blue-black glass bead hanging from (x, y), h tall (3..6): a neck, a fat round drop, a cool sheen at its shoulder
export function drip(cv, x, y, h = 4, o = {}) {
  const R = o.R || VD;
  for (let j = 0; j < h; j++) { const fat = j >= h - 3, w = fat ? 3 : 2, x0 = fat ? x - 1 : x;
    for (let i = 0; i < w; i++) { if (fat && j === h - 1 && i !== 1) continue; let t = 2 + (i === w - 1 ? 1 : 0) - (j === h - 1 ? 1 : 0) - (i === 0 ? 0.6 : 0); cv.set(x0 + i, y + j, R, t, 901); } }
  cv.set(x + 1, y + h - 3, R, 5, 901); cv.set(x + 1, y + h - 2, R, 4, 901);
  for (let i = -1; i < 2; i++) cv.add(x + i, y + h, -0.8); cv.add(x - 2, y + h - 2, -0.6);
}
// soot rising from (x, y) (a furnace mouth, a vent): a widening ghost of a flame, h tall, w wide at its top; it sinks what is there
// down its own ramp in whole steps (2 low, 1 higher, its ragged edge untouched). o.k strength
export function sootUp(cv, x, y, h, w, seed = 1, o = {}) {
  const k = o.k ?? 1;
  for (let j = 0; j < h; j++) { const f = j / h, hw = 2 + (w / 2 - 2) * Math.sin(Math.min(1, f * 1.5) * Math.PI / 2), wob = Math.sin(j * 0.12 + seed) * f * 2;
    for (let i = -Math.ceil(hw) - 1; i <= Math.ceil(hw) + 1; i++) { const e = Math.abs(i - wob) / hw + (hash((i + 64) >> 1, j >> 1, seed) - 0.5) * 0.25; if (e > 1) continue;
      const d = f < 0.3 ? (e < 0.55 ? 2 : 1) : f < 0.65 ? (e < 0.45 ? 1.5 : 1) : (e < 0.5 && f < 0.9 ? 1 : 0.5);
      cv.add(x + i, y - j, -d * k); } }
}
// a crack wandering from (x, y): down (o.dx 0) or across (o.dx +-1); dark line, its lower / east lip lit
export function crack(cv, x, y, len, seed = 1, o = {}) {
  const r = rng(seed * 31 + 5); let px = x, py = y; const across = !!o.dx;
  for (let k = 0; k < len; k++) { cv.add(px, py, o.d ?? -1.6); if (o.lip !== false) cv.add(across ? px : px + 1, across ? py + 1 : py, 0.7);
    if (across) { px += o.dx; if (r() < 0.35) py += r() < 0.5 ? -1 : 1; } else { py += 1; if (r() < 0.4) px += r() < 0.5 ? -1 : 1; } }
}
// a bolt head, 2 x 2 (or a square washer 4 x 4 round it), lit upper right
export function bolt(cv, x, y, R = IR, b = 3, washer = false) {
  if (washer) cv.rect(x - 1, y - 1, 4, 4, R, (i, j) => b - 1 + (j === 0 || i === 3 ? 0.6 : 0) - (j === 3 || i === 0 ? 0.6 : 0));
  cv.set(x, y, R, b + 0.6); cv.set(x + 1, y, R, b + 1.4); cv.set(x, y + 1, R, b - 1); cv.set(x + 1, y + 1, R, b);
}
// iron plate or bar: lit top row and east column, dark foot and west
export function plate(cv, x, y, w, h, R = IR, b = 3, o = {}) {
  cv.rect(x, y, w, h, R, (i, j) => b + (j === 0 ? (o.hi ?? 1) : 0) + (i === w - 1 && j > 0 ? 0.6 : 0) - (i === 0 && j > 0 ? 0.6 : 0) - (j === h - 1 && h > 2 ? 1 : 0) + (o.t ? o.t(i, j) : 0), o.tag);
}
// wood grain along a member (horizontal: dir 'h', or upright: 'v'): long darker grain lines that wander and part round knots; checks
// (dark splits) a few px long; the member's face b on R. Box x, y, w, h already painted with the member's body.
export function grain(cv, x, y, w, h, dir, R, seed, o = {}) {
  const r = rng(seed * 97 + 1), along = dir === 'h' ? w : h, across = dir === 'h' ? h : w, n = Math.max(1, Math.round(across / (o.pitch ?? 3)));
  const at = (a, c) => (dir === 'h' ? [x + a, y + c] : [x + c, y + a]);
  const knots = []; for (let k = 0; k < (o.knots ?? 1); k++) knots.push([Math.floor(r() * along), 1 + Math.floor(r() * Math.max(1, across - 2))]);
  for (let l = 0; l < n; l++) { let c = Math.floor(((l + 0.5) * across) / n), a = Math.floor(r() * along), run = 0;
    for (let s = 0; s < along; s++) { const aa = a + s; let cc = c; for (const [ka, kc] of knots) { const da = ((aa - ka) % along + along) % along; const d = Math.min(da, along - da); if (d < 5) cc += (c >= kc ? 1 : -1) * Math.round((5 - d) / 2.5); }
      if (cc < 0 || cc >= across) continue;
      if (run <= 0) run = r() < 0.6 ? 4 + Math.floor(r() * 10) : -(2 + Math.floor(r() * 5));
      if (run > 0) { const [px, py] = at(aa % along, cc); cv.add(px, py, o.d ?? -0.8); run--; } else run++; } }
  for (const [ka, kc] of knots) { const [px, py] = at(ka, kc); cv.add(px, py, -1.6); const [qx, qy] = at(ka + 1, kc); cv.add(qx, qy, -1.2); const [lx, ly] = at(ka, kc + 1); cv.add(lx, ly, 0.6); }
  for (let k = 0; k < (o.checks ?? 1); k++) { const a = Math.floor(r() * along), c = Math.floor(r() * across), len = 4 + Math.floor(r() * 7);
    for (let s = 0; s < len; s++) { const [px, py] = at((a + s) % along, c); cv.add(px, py, -1.4); if (s > 0 && s < len - 1) { const [lx, ly] = dir === 'h' ? at((a + s) % along, c + 1) : at((a + s) % along, c - 1); cv.add(lx, ly, 0.5); } } }
}
// cleanup: a pixel whose colour differs from all four neighbours, while at least three of them agree, takes their colour (unless pinned)
export function despeckle(cv, passes = 1) {
  for (let p = 0; p < passes; p++) { const fix = [];
    cv.each((x, y) => { const i = cv.ix(x, y); if (cv.keep[i] || !cv.R[i]) return; const c = cv.col(x, y), n = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].map(([a, b]) => cv.col(a, b));
      if (n.some((q) => q === c)) return; const cnt = new Map(); n.forEach((q) => cnt.set(q, (cnt.get(q) || 0) + 1)); let best = 0, bc = 0; for (const [q, m] of cnt) if (m > best) { best = m; bc = q; }
      if (best >= 3) { const [a, b] = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]].find(([a, b]) => cv.col(a, b) === bc); fix.push([i, cv.R[cv.ix(a, b)], cv.v[cv.ix(a, b)]]); } });
    for (const [i, R, v] of fix) { cv.R[i] = R; cv.v[i] = v; } }
  return cv;
}
// mean luma of an image's rows y0..y1 (the yardstick: a back wall's mean at 65 or under, p90 110)
export function luma(im, y0 = 0, y1 = im.h) { let s = 0, n = 0; for (let y = y0; y < y1; y++) for (let x = 0; x < im.w; x++) { const c = im.d[y * im.w + x]; if (!(c >>> 24)) continue; s += 0.299 * (c & 255) + 0.587 * ((c >> 8) & 255) + 0.114 * ((c >> 16) & 255); n++; } return n ? s / n : 0; }
// a segmental arch of voussoirs over an opening: chord `span` at the springing line y = sy, centred on cx, rising `rise`, a ring `depth`
// deep cut into n voussoirs with radial joints; the wall's own units are cut at the extrados (the ring overwrites them). Returns
// inside(x, y): true in the opening under the ring (from the intrados down to the springing line). face(i, k) -> [R, tone] for a
// voussoir pixel (k its index, i its depth into the ring 0 = intrados); joints in JR at jt.
export function segArch(cv, cx, sy, span, rise, depth, n, JR, jt, face) {
  const Rr = (span * span / 4 + rise * rise) / (2 * rise), oy = sy + (Rr - rise), a0 = Math.atan2(-(oy - sy), -span / 2), a1 = Math.atan2(-(oy - sy), span / 2);
  const kOf = (x, y) => { const a = Math.atan2(y + 0.5 - oy, x + 0.5 - cx); return Math.floor(((a - a0) / (a1 - a0)) * n); };
  const ring = (x, y) => { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - oy); return d >= Rr && d < Rr + depth && y < sy && kOf(x, y) >= 0 && kOf(x, y) < n; };
  const x0 = Math.floor(cx - span / 2 - depth - 2), x1 = Math.ceil(cx + span / 2 + depth + 2), y0 = Math.floor(oy - Rr - depth - 1);
  for (let y = y0; y < sy; y++) for (let x = x0; x <= x1; x++) { if (!ring(x, y)) continue; const k = kOf(x, y), i = Math.floor(Math.hypot(x + 0.5 - cx, y + 0.5 - oy) - Rr);
    const joint = kOf(x + 1, y) !== k && ring(x + 1, y) || kOf(x, y + 1) !== k && ring(x, y + 1) && kOf(x, y + 1) > k;
    if (joint) cv.set(x, y, JR, jt, -1); else { const [R, t] = face(i, k, x, y); cv.set(x, y, R, t, 700 + k); } }
  // the extrados: a joint line round the ring, the wall's courses butting it
  for (let y = y0 - 1; y < sy; y++) for (let x = x0; x <= x1; x++) { if (ring(x, y)) continue; const d = Math.hypot(x + 0.5 - cx, y + 0.5 - oy); if (d >= Rr + depth && d < Rr + depth + 1.1 && y < sy - 1) cv.set(x, y, JR, jt, -1); }
  return (x, y) => y < sy + 1 && y > oy - Rr - 0.5 && Math.hypot(x + 0.5 - cx, y + 0.5 - oy) < Rr && Math.abs(x + 0.5 - cx) <= span / 2;
}
// the picture rolled on its torus by (dx, dy): a texture's cut is free, so it falls where its neighbours already agree
export function roll(im, dx, dy = 0) { const out = new Img(im.w, im.h); for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) out.d[y * im.w + x] = im.d[wrap(y - dy, im.h) * im.w + wrap(x - dx, im.w)]; return out; }
// roll so both cuts fall between the quietest neighbouring rows and columns (for one-off fills; a family keeps a fixed roll)
export function settle(im) {
  const d = (a, b) => Math.abs((a & 255) - (b & 255)) + Math.abs(((a >> 8) & 255) - ((b >> 8) & 255)) + Math.abs(((a >> 16) & 255) - ((b >> 16) & 255));
  let by = 0, bv = 1e18; for (let y = 0; y < im.h; y++) { let s = 0; for (let x = 0; x < im.w; x++) s += d(im.d[y * im.w + x], im.d[wrap(y + 1, im.h) * im.w + x]); if (s < bv) { bv = s; by = y; } }
  let bx = 0, bw = 1e18; for (let x = 0; x < im.w; x++) { let s = 0; for (let y = 0; y < im.h; y++) s += d(im.d[y * im.w + x], im.d[y * im.w + wrap(x + 1, im.w)]); if (s < bw) { bw = s; bx = x; } }
  return roll(im, im.w - 1 - bx, im.h - 1 - by);
}

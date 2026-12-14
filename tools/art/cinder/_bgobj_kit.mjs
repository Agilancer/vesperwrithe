// Cinder Quarter painter kit, shared by the background objects (`bgobj.mjs`) and the parallax strips (`_parallax_kit.mjs` re-exports it).
// Everything is a FLAT side-on facade at Straker's scale (64 px tall): doorway 72 tall x 42 wide measured INSIDE the jambs (jambs 7, lintel 10, stoop steps OUTSIDE
// the jambs, nothing across the opening), ground storey 92, upper storey 84, window 26 x 34 (head at storey+76), signs / lamps / hoods hang with their bottom >= 90.
// ONE clinker-brick family per wall (three close earth values in even 7 px courses, ash-grey mortar, a few 2 x 2 vitrified blisters), cold moon rim on right edges and
// tops only, master ramps only. Heat is local: dim ember panes and dark red-brown furnace mouths (the game's `flames` points give the glow), never baked fire.
import { Img, hash as H0, vnoise, bayer } from '../px.mjs';
import { ENV as E } from '../palette.mjs';
import { outline } from '../deco/_brush.mjs';
export { Img, bayer, vnoise };
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(Math.floor(x), Math.floor(y), s);
export const Ea = E.earth, Dp = E.deep, Bk = E.bark, Ir = E.iron, St = E.stone, Cd = E.cloud, Sk = E.sky, Wd = E.wood, Fl = E.flame, Cp = E.carpet, Mi = E.mist, Hl = E.hall, Wt = E.water, Mo = E.moon;
const WH = new Map(); for (const R of [Ea, Dp, Bk, Ir, St, Cd, Sk, Wd, Fl, Cp, Mi, Hl, Wt, Mo]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };

// a canvas whose writes may wrap left-right (parallax strips); `flames` collects furnace-mouth glow points, `doors` the openings painted (for measuring)
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; this.flames = []; this.doors = []; }
  px(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (this.wrap) x = ((x % this.w) + this.w) % this.w; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { x = Math.floor(x); y = Math.floor(y); if (this.wrap) x = ((x % this.w) + this.w) % this.w; return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  a(x, y) { return this.get(x, y) >>> 24; }
  rect(x, y, w, h, c) { const f = typeof c === 'function'; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, f ? c(x + i, y + j) : c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function';
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.px(x, y, f ? c(x, y) : c); } return this; }
  map(x0, y0, x1, y1, fn) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = this.get(x, y); if (c >>> 24) this.px(x, y, fn(c, x, y)); } }
}
export const shade = (T, x0, y0, x1, y1, d = 1) => T.map(x0, y0, x1, y1, (c) => lit(c, -d));

// ---- clinker brick ------------------------------------------------------------------------------------------------------------------------------------
// courses `ch` tall counted up from `ref`, bricks `bw` wide in running bond, three close tones of one family F, ash-grey mortar, soot streaks, a few vitrified blisters
export function brick(T, x0, y0, x1, y1, o = {}) {
  const ch = o.ch ?? 7, bw = o.bw ?? 15, sd = o.seed ?? 1, ref = o.ref ?? y1, F = o.fam ?? Ea, base = o.base ?? 1.7, lo = o.lo ?? 1, hi = o.hi ?? 3, bond = o.bond ?? 'run';
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / ch), ry = d - row * ch, rb = hash(row, 7, sd);
    const hdr = bond === 'eng' && (row & 1), bwr = hdr ? Math.max(5, Math.round(bw / 2.2)) : bw, off = (row & 1) * (bwr >> 1) + Math.floor(hash(row, 3, sd) * 3);
    for (let x = x0; x < x1; x++) { const s = x - (o.ox ?? x0) + off + 400, k = Math.floor(s / bwr), lx = s - k * bwr, hv = hash(k, row, sd);
      let t = base + (rb < 0.2 ? -0.7 : rb > 0.82 ? 0.6 : 0) + (hv < 0.18 ? -0.7 : hv > 0.86 ? 0.9 : 0) + (ry === ch - 1 ? 0.4 : 0);
      if (vnoise(x / 4, y / 38, sd + 5) > 0.74) t -= 0.8;
      let c;
      if (ry === 0 || (lx === 0 && ry > 0)) c = vnoise(x / 6, y / 9, sd + 2) > 0.66 ? Bk[2] : (o.mort ?? Bk[3]);
      else if (hv > 0.955 && lx >= 4 && lx < 8 && ry >= 2 && ry < 4 && bwr >= 12) c = Dp[2];
      else c = at(F, cl(Math.round(t), lo, hi));
      T.px(x, y, c); } } }
// slag blocks: cast blocks 22 x 11 of one iron family, glazed faces, lit tops
export function slagWall(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 1, ref = o.ref ?? y1, ch = 11, bw = 22;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / ch), ry = d - row * ch, off = (row & 1) * 11;
    for (let x = x0; x < x1; x++) { const s = x - x0 + off + 400, k = Math.floor(s / bw), lx = s - k * bw, hv = hash(k, row, sd); let c;
      if (ry === 0 || lx === 0) c = Dp[0]; else if (ry === ch - 1) c = Ir[3]; else if (hv > 0.8 && lx > 3 && lx < 9 && ry > 3 && ry < 7) c = Dp[3]; else c = at(Ir, 1.5 + (hv < 0.3 ? -0.8 : hv > 0.75 ? 0.8 : 0.1) + (lx === bw - 1 ? 0.5 : 0));
      T.px(x, y, c); } } }
// upright tarred boards, 6 wide, nail-dark seams, split checks
export function boards(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 1;
  for (let x = x0; x < x1; x++) { const s = x - x0, k = Math.floor(s / 6), lx = s - k * 6, hv = hash(k, 0, sd);
    for (let y = y0; y < y1; y++) { let t = 1.4 + (hv < 0.3 ? -0.6 : hv > 0.7 ? 0.6 : 0); if (lx === 0) t = 0; else if (lx === 5) t += 0.5;
      if (hash(k, Math.floor((y - y0) / 24), sd + 3) > 0.82 && lx === 2 && ((y - y0) % 24) < 9) t = 0;
      T.px(x, y, at(o.R ?? Bk, t)); } } }
// corrugated sheet iron, ribs every 5, rust in 4 px groups
export function plate(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 1;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const lx = (((x - (o.ox ?? x0)) % 5) + 5) % 5; let t = lx === 0 ? 1 : lx === 1 ? 2.3 : lx === 2 ? 2.7 : lx === 3 ? 2 : 1.4; t += (o.t ?? 0);
    if (vnoise(x / 3, y / 8, sd) > 0.76) { T.px(x, y, at(Wd, 1.5 + (lx > 1 ? 1 : 0))); continue; } T.px(x, y, at(Ir, t)); } }
export function slab(T, x0, y0, x1, y1, t = 2, R = Ir, o = {}) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { let v = t; if (y === y0 && !o.flat) v += 1; else if (y === y1 - 1) v -= 1; if (x === x1 - 1 && !o.flat) v += 0.5; T.px(x, y, at(R, v)); } }
// a charred beam run (horizontal when w > h) with split checks
export function beam(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 2, hz = (x1 - x0) >= (y1 - y0);
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const u = hz ? (y - y0) / Math.max(1, y1 - y0 - 1) : (x - x0) / Math.max(1, x1 - x0 - 1); let t = (o.b ?? 1.3) + (u > 0.7 ? 0.9 : u < 0.2 ? -0.7 : 0.2);
    const q = hz ? x : y, w = hz ? y : x; if (hash(Math.floor(q / 11), Math.floor(w / 2), sd) > 0.86 && (q % 11) < 6) t = 0; T.px(x, y, at(o.R ?? Bk, t)); } }
// moon rim: tops and right edges of what is painted in a box (smoke-dimmed)
export function rim(T, x0, y0, x1, y1) { for (let x = x0; x < x1; x++) for (let y = y0; y < y1; y++) { if (!T.a(x, y)) continue; if (!T.a(x, y - 1)) T.px(x, y, St[3]); else if (!T.a(x + 1, y)) T.px(x, y, Cd[3]); } }

// ---- openings ---------------------------------------------------------------------------------------------------------------------------------------------
const opening = (T, x0, y0, x1, y1, topFn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (topFn && y < topFn(x)) continue; T.px(x, y, at(Dp, (y - y0) / (y1 - y0) * 1.2 - 0.1 + (x < x0 + 3 ? -0.3 : 0))); } };
// a doorway FRAME (never a leaf): the opening is exactly w x h inside the jambs. kind: lintel (brick jambs, soldier-course lintel) | timber (charred posts and a beam on knees) | iron (angle jambs, rolled iron lintel beam)
// | arch (brick jambs, segmental head springing 8 under the crown). o.stoop = { h, d }: a brick step on each side OUTSIDE the jambs. Records the opening in T.doors.
export function door(T, cx, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, kind = o.kind ?? 'lintel', J = o.j ?? 7, LH = kind === 'iron' ? 8 : 10, sd = o.seed ?? 5, hw = w / 2, ox0 = Math.round(cx - hw), ox1 = ox0 + w, F = o.fam ?? Ea;
  const top = yb - h; if (kind === 'corbel') o = { ...o }; T.doors.push({ cx, yb, w, h, kind, x0: ox0, x1: ox1, y0: top });
  if (kind === 'lintel' || kind === 'corbel') { brick(T, ox0 - J, top - LH, ox1 + J, yb, { ref: yb, seed: sd, fam: F, base: 2.3, bw: 14, ch: 7, hi: 4 }); // lighter header courses frame the cut
    if (kind === 'corbel') { for (let r = 0; r < 3; r++) for (let y = top - 4 * (r + 1); y < top - 4 * r; y++) for (let x = ox0 - J - 2 * r; x < ox1 + J + 2 * r; x++) T.px(x, y, y === top - 4 * (r + 1) ? St[3] : y === top - 4 * r - 1 ? Bk[2] : (x - ox0 + 40) % 7 === 0 ? Bk[3] : at(Ea, 3.2 + r * 0.2 + (x > ox1 + J + 2 * r - 3 ? 0.6 : 0))); }
    else for (let y = top - LH; y < top; y++) for (let x = ox0 - J - 2; x < ox1 + J + 2; x++) { const k = (x - ox0) % 5; T.px(x, y, y === top - LH ? St[3] : y === top - 1 ? Bk[2] : k === 0 ? Bk[3] : at(Ea, 3.3 + (x > ox1 + J - 3 ? 0.6 : 0))); }
    for (let y = top; y < yb; y++) { T.px(ox0 - J, y, Bk[2]); T.px(ox1 + J - 1, y, y > top ? Cd[3] : St[3]); } opening(T, ox0, top, ox1, yb); }
  else if (kind === 'timber') { beam(T, ox0 - J - 1, top, ox0, yb, { seed: sd, b: 2 }); beam(T, ox1, top, ox1 + J + 1, yb, { seed: sd + 1, b: 2 }); beam(T, ox0 - J - 4, top - LH, ox1 + J + 4, top, { seed: sd + 2, b: 2 });
    for (let i = 0; i < 7; i++) { T.rect(ox0 - i - 1 + 0, top + i, 1, 1, Bk[2]); T.rect(ox1 + i, top + i, 1, 1, Bk[2]); }
    for (let y = top - LH; y < yb; y++) T.px(ox1 + J, y, y < top ? St[3] : Cd[3]); T.hline(ox0 - J - 4, ox1 + J + 3, top - LH, St[3]); opening(T, ox0, top, ox1, yb); }
  else if (kind === 'iron') { for (let y = top; y < yb; y++) for (let k = 0; k < 6; k++) { T.px(ox0 - 6 + k, y, at(Ir, k === 5 ? 1 : k === 0 ? 1 : 2.4 + (k === 4 ? 0.5 : 0) + ((y >> 3) % 7 === 0 ? -0.8 : 0))); T.px(ox1 + k, y, at(Ir, k === 5 ? 3.5 : k === 0 ? 1 : 2.4 + (k === 4 ? 0.5 : 0) + ((y >> 3) % 7 === 0 ? -0.8 : 0))); }
    for (let y = top - LH; y < top; y++) for (let x = ox0 - 10; x < ox1 + 10; x++) T.px(x, y, at(Ir, y === top - LH ? 4 : y === top - 1 ? 1 : 2.3 + (hash(x >> 2, 0, sd) > 0.85 ? -0.8 : 0)));
    for (const sx of [ox0 - 9, ox1 + 5]) T.rect(sx, top - LH - 2, 4, 2, Ir[1]); T.rect(ox0 + 6, top - LH + 3, 4, 2, Wd[2]); T.rect(ox1 - 14, top - LH + 2, 3, 3, Wd[2]); opening(T, ox0, top, ox1, yb); }
  else { // segmental arch: crown at yb - h, springing 8 lower at the jambs
    const topFn = (x) => top + Math.round(8 * Math.pow(cl((x + 0.5 - cx) / hw, -1, 1), 2)); brick(T, ox0 - J, top - 1, ox1 + J, yb, { ref: yb, seed: sd, fam: F, base: 2.2, bw: 14, hi: 4 });
    for (let x = ox0 - J; x < ox1 + J; x++) { const ty = topFn(x); for (let y = ty - 9; y < ty; y++) T.px(x, y, y === ty - 9 ? St[3] : ((x - ox0 + 60) % 6 === 0) ? Bk[2] : at(Ea, 3.4)); }
    for (let y = top + 8; y < yb; y++) { T.px(ox0 - J, y, Bk[2]); T.px(ox1 + J - 1, y, Cd[3]); } opening(T, ox0, top - 1, ox1, yb, topFn); }
  if (o.stoop) { const sh = o.stoop.h ?? 5, sdp = o.stoop.d ?? 12, lw = kind === 'timber' ? J + 1 : kind === 'iron' ? 6 : J;
    for (const sg of [-1, 1]) { const xa = sg < 0 ? ox0 - lw - sdp : ox1 + lw; brick(T, xa, yb - sh, xa + sdp, yb, { ref: yb, seed: sd + 9, fam: Ea, base: 3.2, ch: 5, bw: 11, hi: 4, lo: 2 }); T.hline(xa, xa + sdp - 1, yb - sh, St[3]); T.hline(xa, xa + sdp - 1, yb - sh + 1, Bk[4]); T.vline(xa + sdp - 1, yb - sh + 1, yb - 1, Cd[3]); } } }
// a window: brick head, sill, `kind` of fill: dark | bars | half (half-bricked, a slit above) | slit | lit (dim ember pane, two warm values, mullions). (cx, y0) = centre x, top of the opening
export function win(T, cx, y0, w = 26, h = 34, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, y1 = y0 + h, kind = o.kind ?? 'bars', F = o.fam ?? Ea;
  if (o.soot) for (let y = y0 - 14; y < y0; y++) { const sp = Math.round((y0 - y) * 0.3); for (let x = x0 - sp; x < x1 + sp; x++) if (T.a(x, y)) T.px(x, y, lit(T.get(x, y), -1)); }
  for (let y = y0 - 5; y < y0; y++) for (let x = x0 - 3; x < x1 + 3; x++) T.px(x, y, y === y0 - 5 ? St[3] : y === y0 - 1 ? Bk[2] : ((x - x0) % 5 === 0 ? Bk[3] : at(Ea, 3.2)));
  for (let y = y1; y < y1 + 3; y++) for (let x = x0 - 2; x < x1 + 2; x++) T.px(x, y, y === y1 ? at(Ir, 3) : at(Ir, 1.4));
  for (let y = y0; y < y1; y++) { T.px(x0 - 1, y, Bk[2]); T.px(x1, y, y > y0 ? Cd[3] : St[3]); }
  if (kind === 'lit') { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const q = (y - y0) / h; T.px(x, y, q > 0.55 ? at(Wd, 3 + (o.dim ? -1 : 0)) : at(Wd, 2.1 + (o.dim ? -0.8 : 0))); }
    for (let y = y0 + Math.round(h * 0.78); y < y1; y++) for (let x = x0 + 4; x < x1 - 4; x++) T.px(x, y, at(Wd, o.dim ? 3 : 4)); const mx = Math.round(cx); for (let y = y0; y < y1; y++) { T.px(mx - 1, y, Dp[1]); T.px(mx, y, Dp[1]); } for (let x = x0; x < x1; x++) { T.px(x, y0 + 11, Dp[1]); T.px(x, y0 + 12, Dp[1]); } }
  else { opening(T, x0, y0, x1, y1);
    if (kind === 'bars') for (let x = x0 + 3; x < x1 - 2; x += 9) T.rect(x, y0, 3, h, at(Ir, 2.2)), T.vline(x + 2, y0, y1 - 1, Ir[3]);
    if (kind === 'half') { brick(T, x0, y0 + 14, x1, y1, { ref: y1, seed: 11, fam: F, base: 1.4, bw: 12 }); T.rect(x0 + w / 2 - 3, y0 + 5, 6, 8, Dp[0]); T.hline(x0, x1 - 1, y0 + 14, Ir[1]); }
    if (kind === 'slit') { T.rect(x0, y0, w, h, (x, y) => at(Ea, 1.8)); T.rect(Math.round(cx) - 3, y0 + 3, 6, h - 6, Dp[0]); } }
  if (kind !== 'half' && kind !== 'slit') T.hline(x0, x1 - 1, y0, Dp[0]); }

// the furnace mouth: an arch-headed opening (36..48 wide, 40..52 tall) in a firebrick ring, the inside DARK red-brown (the glow is the game's `flames` point), a low apron slab at the foot
export function mouth(T, cx, yb, w = 40, h = 46, o = {}) { const hw = w / 2, ring = 5, spring = yb - (h - hw), ox0 = Math.round(cx - hw);
  for (let y = yb - h - ring; y < yb; y++) for (let x = ox0 - ring; x < ox0 + w + ring; x++) { const dx = x + 0.5 - cx, dy = spring - y, r = Math.hypot(dx, dy); const inArch = dy > 0 ? r <= hw : Math.abs(dx) <= hw, outer = dy > 0 ? r <= hw + ring : Math.abs(dx) <= hw + ring; if (!outer) continue;
    if (inArch) { const q = (yb - y) / h; T.px(x, y, q > 0.5 ? at(Ea, 0.7 + (q - 0.5) * 0.4) : at(Cp, 0 + (1 - q * 2) * 0.35 + (o.lit ? Math.max(0, q < 0.3 ? (0.3 - q) * 3 : 0) : 0))); }
    else { const ang = Math.atan2(dy, dx), seam = dy > 0 && Math.abs(ang * 7 / Math.PI - Math.round(ang * 7 / Math.PI)) < 0.07; T.px(x, y, dy > 0 && r > hw + ring - 1 ? (dx > 0 ? Cd[3] : Bk[2]) : seam ? Bk[2] : at(Hl, 2.6 + (dx > hw * 0.4 ? 0.7 : 0) + (hash(Math.floor(x / 5), Math.floor(y / 5), 7) > 0.8 ? 0.6 : 0))); } }
  if (o.lit) { for (let k = 0; k < 4; k++) { const ex = Math.round(cx - hw * 0.5 + hash(k, 1, o.seed ?? 3) * hw), ey = yb - 4 - Math.floor(hash(k, 2, o.seed ?? 3) * 8); T.rect(ex, ey, 3, 2, at(Fl, hash(k, 3, o.seed ?? 3) > 0.5 ? 1 : 0)); } T.flames.push([Math.round(cx), yb - 12]); }
  slab(T, ox0 - ring - 2, yb - 3, ox0 + w + ring + 2, yb, 2.4, Ir, { flat: false }); }

// ---- masses ---------------------------------------------------------------------------------------------------------------------------------------------------
// a tapered banded smelter / kiln stack: foot width w0 to top width w1, iron hoops every `hp`, a corbelled cap; light bands across (dark left, lit right). Returns the y of its top.
export function stack(T, cx, yb, w0, w1, h, o = {}) { const hp = o.hp ?? 28, sd = o.seed ?? 3, top = yb - h, capH = 8, ch = 7, F = o.fam ?? Ea;
  for (let y = top; y < yb; y++) { const q = (yb - y) / h, hw = (w1 + (w0 - w1) * (1 - q)) / 2, xa = Math.round(cx - hw), xb = Math.round(cx + hw); const row = Math.floor((yb - 1 - y) / ch), ry = (yb - 1 - y) - row * ch;
    for (let x = xa; x < xb; x++) { const u = (x + 0.5 - cx) / hw, k = Math.floor((x - xa + (row & 1) * 6) / 12); let t = u < -0.55 ? 0.9 : u < 0.25 ? 1.7 : u < 0.72 ? 2.3 : 1.9; if (y < top + 22) t -= 0.7 * (1 - (y - top) / 22); if (hash(k, row, sd) > 0.9) t += 0.5;
      let c = at(F, t); if (ry === 0) c = at(Bk, u < -0.55 ? 1.6 : 2.6); else if (((x - xa + (row & 1) * 6) % 12) === 0) c = at(Bk, u < -0.55 ? 1.5 : 2.4); if (x === xb - 1) c = Cd[3]; T.px(x, y, c); }
    if (y === top + capH + 2 + Math.round((yb - top - capH) * 0) && false) T.px(xa, y, Bk[1]); }
  for (let hy = yb - hp; hy > top + capH + 6; hy -= hp) { const q = (yb - hy) / h, hw = (w1 + (w0 - w1) * (1 - q)) / 2; for (let j = 0; j < 3; j++) for (let x = Math.round(cx - hw) - 1; x < Math.round(cx + hw) + 1; x++) { const u = (x + 0.5 - cx) / hw; T.px(x, hy + j, at(Ir, (j === 0 ? 3.2 : j === 1 ? 2.2 : 1.1) + (u > 0.5 ? 0.6 : u < -0.5 ? -0.6 : 0))); } }
  const hw1 = w1 / 2; for (let j = 0; j < capH; j++) { const sp = j < 2 ? 1 : j < 4 ? 2 : j < 6 ? 3 : 3, yy = top + j; if (j === 0) continue; for (let x = Math.round(cx - hw1 - sp); x < Math.round(cx + hw1 + sp); x++) T.px(x, yy, j === 1 ? St[3] : at(Ea, 2.4 + (x > cx + hw1 - 3 ? 0.8 : x < cx - hw1 ? -0.6 : 0))); }
  for (let x = Math.round(cx - hw1 - 3); x < Math.round(cx + hw1 + 3); x++) T.px(x, top + capH - 1, Bk[1]); return top; }
// smoke: a column of round puffs rising and drifting, three flat tones, lit on the upper right
export function smoke(T, x, y, h, o = {}) { const n = Math.ceil(h / (o.step ?? 9)), sd = o.seed ?? 1, drift = o.drift ?? 0.4, R = o.R ?? Cd, b = o.base ?? 1;
  for (let i = 0; i < n; i++) { const t = i / n, cy = y - i * (o.step ?? 9), cx = x + i * (o.step ?? 9) * drift + (hash(i, 1, sd) - 0.5) * 5, r = (o.r0 ?? 5) + t * (o.r1 ?? 13) + hash(i, 2, sd) * 2;
    for (let yy = Math.floor(cy - r); yy <= cy + r; yy++) for (let xx = Math.floor(cx - r); xx <= cx + r; xx++) { const u = (xx + 0.5 - cx) / r, v = (yy + 0.5 - cy) / r; if (u * u + v * v > 1) continue; const l = u * 0.55 - v * 0.55; if (o.under && T.a(xx, yy) && !o.over) continue; T.px(xx, yy, at(R, b + (l > 0.45 ? 1.6 : l > -0.15 ? 0.9 : 0.1) - t * 0.4)); } } }
// a flat triangle gable end of brick with a coped edge
export function gable(T, x0, x1, yb, rise, o = {}) { const xc = (x0 + x1) / 2;
  for (let y = yb - rise; y < yb; y++) { const q = (y - (yb - rise)) / rise, hw = (x1 - x0) / 2 * q; brick(T, Math.round(xc - hw), y, Math.round(xc + hw), y + 1, { ref: yb, seed: o.seed ?? 4, fam: o.fam ?? Ea, ch: 7, bw: 15, ox: x0 }); }
  for (let y = yb - rise; y < yb; y++) { const q = (y - (yb - rise)) / rise, hw = (x1 - x0) / 2 * q + 1; T.px(Math.round(xc - hw), y, Bk[1]); T.px(Math.round(xc - hw) + 1, y, Bk[2]); T.px(Math.round(xc + hw) - 1, y, St[3]); T.px(Math.round(xc + hw) - 2, y, Bk[3]); } }
// a sawtooth roof profile: teeth of width tw and height th on a base at yb: vertical glazed edge on the left, sheet-iron slope falling right (flat triangles, no roof plane)
export function sawtooth(T, x0, x1, yb, tw = 28, th = 17, o = {}) { const n = Math.ceil((x1 - x0) / tw);
  for (let i = 0; i < n; i++) { const xa = x0 + i * tw, xb = Math.min(x1, xa + tw);
    for (let x = xa; x < xb; x++) { const q = (x - xa) / tw, top = yb - Math.round(th * (1 - q));
      for (let y = top; y < yb; y++) { let c; if (x - xa < 4) c = at(Dp, 2.2 - (y - top) * 0.02 + (o.lit === i ? 1.4 : 0)); else if (y === top) c = St[3]; else if (y === top + 1) c = Ir[3]; else c = at(Ir, 1.4 + ((x + y) >> 2 & 1) * 0.4 + (hash(i, x >> 3, 2) > 0.9 ? 0.6 : 0)); T.px(x, y, c); } }
    for (let y = yb - th; y < yb; y++) { T.px(xa, y, Bk[1]); } }
  }
// a straight eave band: tarred board with a projection, top rim and an under-shadow
export function eave(T, x0, x1, y, h = 5, o = {}) { for (let yy = y; yy < y + h; yy++) for (let x = x0; x < x1; x++) T.px(x, yy, yy === y ? St[3] : yy === y + h - 1 ? Dp[0] : at(Bk, 1.2 + ((x >> 3) & 1) * 0.3 + (x > x1 - 4 ? 0.6 : 0))); for (let x = x0 + 1; x < x1 - 1; x++) T.px(x, y + h, Dp[0]); }
// a flat sheet-iron lean-to canopy: its LOWEST edge at yBot, depth `h`, held by two posts down to the floor yb (and braces)
export function lean(T, x0, x1, yBot, h, yb, o = {}) { plate(T, x0, yBot - h, x1, yBot, { seed: o.seed ?? 4 }); T.hline(x0, x1 - 1, yBot - h, St[3]); T.hline(x0, x1 - 1, yBot - 1, Dp[0]);
  for (const px of o.posts ?? [x0 + 3, x1 - 7]) { beam(T, px, yBot, px + 5, yb, { seed: px, R: Bk }); for (let i = 0; i < 7; i++) T.rect(px - i - 1 + (px > (x0 + x1) / 2 ? 7 + 2 * i : 0), yBot + i, 1, 1, Bk[2]); } }
export function ash(T, x0, x1, yb, h, sd = 1) { const skip = (x) => (T.doors || []).some((d) => x >= d.x0 - 22 && x < d.x1 + 22); for (let x = x0; x < x1; x++) { if (skip(x)) continue; const q = (x - x0) / (x1 - x0), prof = Math.sin(q * Math.PI), step = Math.round(h * Math.pow(prof, 0.8) * (0.8 + 0.2 * vnoise(x / 9, 0, sd)) / 2) * 2; for (let y = yb - step; y < yb; y++) T.px(x, y, y === yb - step ? Bk[4] : y < yb - step + 3 ? Bk[3] : at(Bk, 2.4 - (y - (yb - step)) * 0.05)); } }
// a heap of lumps: coal/clinker (Ea/Dp), slag (Ir with a glazed fleck) or ash; profile noisy, lumps in 3..5 px groups
export function heap(T, cx, yb, w, h, o = {}) { const sd = o.seed ?? 1, kind = o.kind ?? 'coal';
  for (let x = Math.round(cx - w / 2); x < Math.round(cx + w / 2); x++) { const q = (x - (cx - w / 2)) / w, prof = Math.pow(Math.sin(q * Math.PI), 0.85), hh = Math.round(h * prof * (0.86 + 0.14 * vnoise(x / 5, 0, sd))); for (let y = yb - hh; y < yb; y++) { const cell = hash(Math.floor((x + (Math.floor(y / 3) & 1) * 2) / 5), Math.floor(y / 3), sd); let c;
      if (kind === 'lump') { const rw = Math.floor((yb - y) / 6), cw = 7 + Math.floor(hash(rw, 1, sd) * 6), of = Math.floor(hash(rw, 2, sd) * cw), chh = 6, lx = ((x + of) % cw + cw) % cw, ly = (yb - y) % chh, hv = hash(Math.floor((x + of) / cw), rw, sd); c = ly === 0 || lx === 0 ? Dp[0] : (lx >= cw - 2 || ly >= chh - 1) ? at(Ir, 1.6 + hv * 1.2) : at(Ea, 0.4 + hv * 1.1 - (ly < 2 ? 0.4 : 0)); if (hv > 0.9 && lx > 2 && lx < 6 && ly > 1 && ly < 4) c = Dp[3]; }
      else if (kind === 'coal') c = at(Ea, 0.6 + cell * 1.7 + (y < yb - hh + 3 ? 1.1 : 0) + (x > cx + w * 0.2 ? 0.5 : 0)); else if (kind === 'slag') c = cell > 0.82 ? at(Dp, 3.1) : at(Ir, 1.2 + cell * 1.4 + (y < yb - hh + 3 ? 1 : 0) + (x > cx + w * 0.2 ? 0.4 : 0)); else c = at(Bk, 1.8 + cell * 1.2 + (y < yb - hh + 3 ? 1.2 : 0));
      if (y === yb - hh && x > cx) c = St[3]; T.px(x, y, c); } } }
// ---- hanging things and small iron ---------------------------------------------------------------------------------------------------------------------------
export function chainV(T, x, y0, y1) { for (let y = y0, i = 0; y < y1; y += 4, i++) { if (i & 1) { T.rect(x, y, 1, 4, Ir[3]); T.rect(x + 1, y, 1, 4, Ir[1]); } else { T.rect(x - 1, y, 3, 4, Ir[2]); T.rect(x, y + 1, 1, 2, Dp[0]); } } }
// a caged lamp: bracket from a wall at x (side -1 left / 1 right), body 8 x 16 with its bottom at yb (>= 90), a dim warm pane inside the cage
export function lamp(T, x, yb, o = {}) { const sg = o.side ?? 1, y0 = yb - 16, bx = x + sg * 12;
  for (let i = 0; i < 12; i++) T.px(x + sg * i, y0 - 5, at(Ir, 2.4)); for (let j = 0; j < 8; j++) T.px(x, y0 - 5 + j, at(Ir, 2.4)); T.px(bx, y0 - 4, Ir[2]); T.px(bx, y0 - 3, Ir[1]);
  const lx = bx - 4; T.rect(lx, y0 - 2, 8, 2, Ir[3]); for (let y = y0; y < yb - 2; y++) { T.px(lx, y, Ir[2]); T.px(lx + 7, y, Ir[3]); T.px(lx + 3, y, Ir[1]); T.px(lx + 4, y, Ir[1]); }
  for (let y = y0 + 3; y < yb - 4; y++) for (let x2 = lx + 1; x2 < lx + 7; x2++) if (x2 !== lx + 3 && x2 !== lx + 4) T.px(x2, y, at(Wd, 3 + (y > y0 + 6 ? 0.5 : 0))); T.rect(lx - 1, yb - 2, 10, 2, Ir[2]); if (o.flames !== false) T.flames.push([lx + 4, y0 + 8]); }
// an iron sign on a bracket from a wall at x: arm, two hanger rods, a cut-iron board 28 x 20 whose bottom is at yb (>= 90); mark: 'hammer' | 'brush' | 'kettle' | 'flame' | 'none'
export function sign(T, x, yb, o = {}) { const sg = o.side ?? 1, w = o.w ?? 28, h = o.h ?? 20, ya = yb - h - 6, x0 = sg > 0 ? x + 2 : x - w - 2;
  for (let i = 0; i < w + 6; i++) T.px(x + sg * i, ya, at(Ir, 2.6)); T.hline(Math.min(x, x + sg * (w + 5)), Math.max(x, x + sg * (w + 5)), ya - 1, Ir[1]); for (let k = 0; k < 8; k++) T.px(x + sg * (k + 1), ya + 1 + Math.floor(k / 2), Ir[1]);
  for (const rx of [x0 + 3, x0 + w - 4]) { T.vline(rx, ya + 1, ya + 6, Ir[3]); } slab(T, x0, ya + 6, x0 + w, yb, 1.4, o.R ?? Bk, { flat: true }); T.hline(x0, x0 + w - 1, ya + 6, St[3]); T.vline(x0 + w - 1, ya + 7, yb - 1, Cd[2]);
  const cx = x0 + Math.round(w / 2), cy = ya + 6 + Math.round(h / 2), m = o.mark ?? 'none', K = Ir[4];
  if (m === 'hammer') { T.rect(cx - 5, cy - 6, 10, 5, K); T.rect(cx - 1, cy - 1, 3, 9, K); } else if (m === 'brush') { T.rect(cx - 5, cy + 1, 10, 6, K); T.rect(cx - 1, cy - 8, 3, 9, K); for (let i = 0; i < 4; i++) T.vline(cx - 4 + i * 3, cy + 3, cy + 6, Bk[1]); }
  else if (m === 'kettle') { T.rect(cx - 6, cy - 3, 12, 8, K); T.rect(cx - 4, cy - 6, 8, 3, K); T.rect(cx + 6, cy - 1, 3, 2, K); } else if (m === 'flame') { T.rect(cx - 3, cy - 1, 7, 7, K); T.rect(cx - 1, cy - 6, 3, 6, K); T.rect(cx - 5, cy + 2, 3, 4, K); }
  else if (m === 'wheel') { for (let a = 0; a < 16; a++) { const an = a / 16 * Math.PI * 2; T.px(cx + Math.round(Math.cos(an) * 6), cy + Math.round(Math.sin(an) * 6), K); T.px(cx + Math.round(Math.cos(an) * 5), cy + Math.round(Math.sin(an) * 5), K); } T.rect(cx - 1, cy - 5, 2, 10, K); T.rect(cx - 5, cy - 1, 10, 2, K); } }
// a spoked cart wheel seen square: oak felloe ring, iron tyre, hub, `n` spokes drawn as stepped lines (never a rotated bitmap)
export function wheel(T, cx, cy, r, o = {}) { const n = o.n ?? 12, ft = Math.max(3, Math.round(r / 7));
  for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r + 1) continue; const u = (x - cx) / r - (y - cy) / r;
    if (d > r) T.px(x, y, at(Ir, 1.5)); else if (d > r - 1.6) T.px(x, y, at(Ir, u > 0.4 ? 3.2 : 2.2)); else if (d > r - 1.6 - ft) T.px(x, y, at(Wd, 1.6 + (u > 0.4 ? 0.8 : 0) + (hash(x >> 2, y >> 2, 3) > 0.8 ? -0.6 : 0))); }
  for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * Math.PI * 2, ex = cx + Math.cos(a) * (r - 1.6 - ft), ey = cy + Math.sin(a) * (r - 1.6 - ft); const steps = Math.ceil(r * 1.4); for (let s = 3; s <= steps; s++) { const q = s / steps, px = cx + (ex - cx) * q, py = cy + (ey - cy) * q; T.px(Math.round(px), Math.round(py), at(Wd, 1.8 + (Math.cos(a) > 0 ? 0.5 : 0))); if (r > 18) T.px(Math.round(px) + 1, Math.round(py), at(Wd, 1.3)); } }
  for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (x * x + y * y <= 10) T.px(cx + x, cy + y, at(Ir, 2 + (x > 0 ? 0.8 : 0))); T.px(Math.round(cx), Math.round(cy), Dp[0]); }
// small props, all drawn square-on at their real size: foot at (x, yb)
export function barrel(T, cx, yb, h = 36, w = 24) { for (let y = yb - h; y < yb; y++) { const q = (y - (yb - h)) / h, bw = w / 2 - 1 + Math.sin(q * Math.PI) * 1.5; for (let x = Math.round(cx - bw); x < Math.round(cx + bw); x++) { const u = (x - cx) / bw; T.px(x, y, at(Wd, 1.2 + (u > 0.35 ? 0.8 : u < -0.5 ? -0.5 : 0.1) + ((x - cx) % 4 === 0 ? -0.3 : 0))); } }
  for (const hy of [yb - h + 5, yb - h + 15, yb - 10, yb - 3]) if (hy < yb && hy > yb - h) for (let x = Math.round(cx - w / 2 - 1); x < Math.round(cx + w / 2 + 1); x++) if (T.a(x, hy)) T.px(x, hy, at(Ir, (x - cx) > w * 0.2 ? 3 : 1.8)); T.hline(Math.round(cx - w / 2 + 2), Math.round(cx + w / 2 - 2), yb - h, Wd[4]); }
export function crate(T, x0, yb, w = 26, h = 26) { for (let y = yb - h; y < yb; y++) for (let x = x0; x < x0 + w; x++) { const edge = x < x0 + 3 || x >= x0 + w - 3 || y < yb - h + 3 || y >= yb - 3; T.px(x, y, at(Wd, edge ? 2.6 : 1.6)); } T.hline(x0, x0 + w - 1, yb - h, Wd[4]); for (let i = 0; i < w - 6; i++) { T.px(x0 + 3 + i, yb - h + 3 + Math.round(i * (h - 6) / (w - 6)), Wd[1]); } T.vline(x0 + w - 1, yb - h + 1, yb - 1, Wd[1]); }
export function sack(T, cx, yb, w = 22, h = 24, R = Bk) { for (let y = yb - h; y < yb; y++) { const q = (y - (yb - h)) / h, hw = q < 0.15 ? 4 + q * 30 : q < 0.7 ? w / 2 : w / 2 - (q - 0.7) * 4; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - cx) / hw; T.px(x, y, at(R, 1.4 + (u > 0.3 ? 0.9 : u < -0.5 ? -0.4 : 0.2) + (y < yb - h + 4 ? 0.5 : 0))); } } T.hline(Math.round(cx - 4), Math.round(cx + 3), yb - h + 5, Ir[1]); }
export function ladder(T, x, yb, h = 96, o = {}) { for (const rx of [x, x + 12]) for (let y = yb - h; y < yb; y++) T.px(rx, y, y % 7 === 0 ? Wd[1] : at(Wd, 2 + (rx > x ? 0.7 : 0))), T.px(rx + 1, y, Wd[1]); for (let y = yb - h + 6; y < yb - 2; y += 11) T.rect(x + 1, y, 11, 2, at(Wd, 2.2)); }
export function trough(T, x0, yb, w = 70, h = 22) { for (let y = yb - h; y < yb; y++) for (let x = x0; x < x0 + w; x++) { const edge = y < yb - h + 3 || x < x0 + 2 || x >= x0 + w - 2; T.px(x, y, edge ? at(Ir, y === yb - h ? 4 : 2.8) : at(Ir, 1.4 + (((x - x0) % 14) === 0 ? 0.8 : 0) + (x > x0 + w - 8 ? 0.5 : 0))); }
  for (let x = x0 + 2; x < x0 + w - 2; x++) T.px(x, yb - h + 3, at(Wt, 1.6 + ((x >> 2) & 1) * 0.4)); for (const lx of [x0 + 6, x0 + w - 12]) T.rect(lx, yb - 4, 6, 4, Ir[1]); }
// a tall rail-braced timber post pair with a beam on top: a hoist or gantry frame, lowest edge of the beam at yBeam
export function frame(T, x0, x1, yb, yBeam, o = {}) { const pw = o.pw ?? 8; beam(T, x0, yBeam, x0 + pw, yb, { seed: 3 }); beam(T, x1 - pw, yBeam, x1, yb, { seed: 4 }); beam(T, x0 - 4, yBeam - 9, x1 + 4, yBeam, { seed: 5 });
  for (let i = 0; i < 12; i++) { T.rect(x0 + pw + i, yBeam + i, 1, 1, Bk[2]); T.rect(x1 - pw - 1 - i, yBeam + i, 1, 1, Bk[2]); T.rect(x0 + pw + i, yBeam + i + 1, 1, 1, Bk[1]); T.rect(x1 - pw - 1 - i, yBeam + i + 1, 1, 1, Bk[1]); } rim(T, x0 - 4, yBeam - 9, x1 + 4, yb); }
// lattice mast (flat): two legs with a zig-zag of diagonals drawn as stepped runs
export function lattice(T, x0, x1, y0, y1, o = {}) { const lw = o.lw ?? 3, pit = o.pit ?? 14; for (let y = y0; y < y1; y++) { for (let k = 0; k < lw; k++) { T.px(x0 + k, y, Ir[k === lw - 1 ? 3 : 1.2]); T.px(x1 - lw + k, y, Ir[k === lw - 1 ? 3 : 2]); } }
  for (let y = y0, i = 0; y + pit <= y1; y += pit, i++) { for (let s = 0; s < pit; s++) { const xa = i & 1 ? x1 - lw - Math.round((x1 - x0 - 2 * lw) * s / pit) : x0 + lw + Math.round((x1 - x0 - 2 * lw) * s / pit); T.px(xa, y + s, Ir[2.4]); T.px(xa + 1, y + s, Ir[1]); } T.hline(x0, x1 - 1, y, Ir[2]); } }

// ---- an object: paint on a canvas, crop to its bounds, add the dark outline, pad to at least 100 x 100 (empty; the foot stays bottom centre) ----------------------------------
export function mk(W, H, fn, o = {}) { const T = new Cv(W, H); fn(T, W, H); const b = T.bounds(), c = T.crop(b.x - 1, b.y - 1, b.w + 2, b.h + 2); outline(c, Dp[0]);
  let f = T.flames.map(([x, y]) => [x - b.x + 1, y - b.y + 1]), out = c; const mw = Math.max(c.w, o.minW ?? 100), mh = Math.max(c.h, o.minH ?? 100);
  if (mw > c.w || mh > c.h) { out = new Img(mw, mh); const ox = (mw - c.w) >> 1, oy = mh - c.h; out.blit(c, ox, oy); f = f.map(([x, y]) => [x + ox, y + oy]); }
  out.doorList = T.doors.map((d) => ({ ...d, x0: d.x0 - b.x + 1, x1: d.x1 - b.x + 1, y0: d.y0 - b.y + 1 })); return f.length ? { img: out, flames: f } : out; }
// storey geometry: ground 92 over the foot, upper storeys 84 each, a 4 px string course between; returns the floor lines top-down { y0 (top of the storey), y1 (its floor) }
export const levels = (yb, n, g = 92, u = 84) => { const L = []; let y1 = yb; for (let i = 0; i < n; i++) { const hh = i === 0 ? g : u, y0 = y1 - hh; L.push({ y0, y1 }); y1 = y0 - 4; } return L; };
export const course = (T, x0, x1, y, h = 4) => { for (let j = 0; j < h; j++) for (let x = x0; x < x1; x++) T.px(x, y + j, j === 0 ? St[3] : j === h - 1 ? Bk[1] : at(Ea, 3.2 + (x > x1 - 3 ? 0.6 : 0))); };

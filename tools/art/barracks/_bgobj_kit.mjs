// Barracks Ward painter kit, shared by the background objects (`bgobj.mjs`) and the parallax strips (`_parallax_kit.mjs` re-exports it).
// Flat side-on facades at Straker's scale (64 px tall): doorway 72 tall x 42 wide measured INSIDE the jambs (frame only, the leaf comes from tools/art/door.mjs),
// ground storey 88..96, upper 80..88, window 26 x 34 (opening 22 x 30), stoop blocks OUTSIDE the jambs, nothing across an opening, hanging things bottom >= 90.
// Materials of the ward: stretcher-and-header slate stone (`ashlar`), scrubbed lime-wash chipped to stone at the plinth (`lime`), pale deal boarding (`deal`),
// brick cookhouse walls (`brickw`), grey rubble with through-stones (`rubble`), big rusticated gate blocks (`gateblocks`). One moon, upper right: rims on tops and right edges.
import { Img, hash as H0, vnoise, bayer } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
export { Img, bayer, vnoise };
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(Math.floor(x), Math.floor(y), s);
export const St = E.stone, Dp = E.deep, Ir = E.iron, Wd = E.wood, Bk = E.bark, Ea = E.earth, Sk = E.sky, Cd = E.cloud, Mo = E.moon, Fl = E.flame, Hl = E.hall, Br = E.bronze, Mi = E.mist,
  Lm = Z.gambeson, FB = Z.fleshB, Dl = Z.fleshC, Rg = Z.rag, Ru = Z.rust, Dt = Z.dirt, Tb = Z.tabard, Hs = Z.hose, Bn = Z.bone, Gc = E.grass, RB = Z.ragB;
const WH = new Map(); for (const R of [St, Dp, Ir, Wd, Bk, Ea, Sk, Cd, Mo, Fl, Hl, Br, Mi, Lm, FB, Dl, Rg, Ru, Dt, Tb, Hs, Bn, Gc]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };

// a canvas whose writes may wrap left-right (parallax strips); `doors` / `wins` record what was cut (for measuring)
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; this.doors = []; this.wins = []; this.L = []; }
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
export const OPEN = Dp[0];       // the dark of a doorway (only doorways use it: the measuring script floods it)
export const PANE = Dp[1];       // the dark of a window pane, a shed's open front, a stall

// ---- walls --------------------------------------------------------------------------------------------------------------------------------------------------
// the signature stone: stretcher-and-header bond, courses 8 high, stretchers 16 x 8 and headers 8 x 8 alternating, bevelled (light top and right, dark joint left and under),
// three close slate values. A course is counted up from `ref`; alternate courses shift 12 so headers sit over stretchers.
export function ashlar(T, x0, y0, x1, y1, o = {}) {
  const sd = o.seed ?? 1, ref = o.ref ?? y1, F = o.fam ?? St, b = 5, P = 24;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / 8), ry = d - row * 8, off = (row & 1) * 12;
    for (let x = x0; x < x1; x++) { const s = x - (o.ox ?? x0) + off + 960, k = Math.floor(s / P), r = s - k * P, hd = r >= 16, lx = hd ? r - 16 : r, bw = hd ? 8 : 16, id = k * 2 + (hd ? 1 : 0), hv = hash(id, row, sd);
      let c;
      if (ry === 0 || lx === 0) c = F[3];
      else { let t = b + (hv < 0.12 ? -1 : hv > 0.9 ? 1 : 0); if (ry === 7 || lx === bw - 1) t = Math.min(t + 1, b + 1); c = F[t]; }
      T.px(x, y, c); } } }
// lime-wash over stone: dusk beige in two tones, stain streaks, flaked patches (4+ wide) that show the slate stone under it, a stone plinth `pl` high with a ragged top edge
export function lime(T, x0, y0, x1, y1, o = {}) {
  const sd = o.seed ?? 1, pl = o.pl ?? 14, ref = o.ref ?? y1, L = [FB[2], FB[3], Bn[2]];
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, x >= x1 - 3 ? L[2] : L[1]);
  for (let y = y0 + 3; y < y1 - pl; y += 4) { let x = x0 + Math.floor(hash(y, 1, sd) * 14); while (x < x1 - 6) { const len = 10 + Math.floor(hash(x, y, sd + 3) * 18), tone = hash(y, x, sd + 5) > 0.5 ? L[2] : L[0]; if (hash(x, y, sd + 6) > 0.45) for (let j = 0; j < 2; j++) for (let i = 0; i < len && x + i < x1 - 3; i++) T.px(x + i, y + j, tone); x += len + 4 + Math.floor(hash(x, y, sd + 7) * 12); } }
  for (let x = x0 + 5; x < x1 - 6; x += 7) { const n = hash(x, 4, sd), L2 = 8 + Math.floor(n * 18); if (hash(x, 5, sd) > 0.5) T.rect(x, y0 + 6, 2, L2, L[0]); }
  for (let x = x0; x < x1; x++) { const top = ref - pl - (hash(x >> 2, 2, sd) > 0.5 ? 0 : 2) - (hash(x >> 4, 9, sd) > 0.75 ? 2 : 0); for (let y = Math.max(y0, top); y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / 7), ry = d - row * 7, lx = (x + (row & 1) * 9 + 400) % 18, hv = hash(Math.floor((x + (row & 1) * 9 + 400) / 18), row, sd + 2);
      T.px(x, y, (ry === 0 || lx === 0) ? St[3] : St[hv > 0.85 ? 5 : 4]); } }
  const nf = Math.floor((x1 - x0) / 40); for (let i = 0; i < nf; i++) { const fx = x0 + 6 + Math.floor(hash(i, 1, sd + 8) * (x1 - x0 - 24)), fy = ref - pl - 4 - Math.floor(hash(i, 2, sd + 8) * 16), fw = 6 + Math.floor(hash(i, 3, sd + 8) * 8), fh = 4 + Math.floor(hash(i, 4, sd + 8) * 3);
    if (fy > y0 + 4 && hash(i, 7, sd) > 0.3) T.rect(fx, fy, fw, fh, (xx, yy) => (xx === fx + fw - 1 || yy === fy + fh - 1) ? St[3] : St[4]); } }
// deal boarding: upright boards 8 wide in pale scrubbed deal, a rail at 32 and a kick board 10 high, nail pairs in 2 x 2 groups
export function deal(T, x0, y0, x1, y1, o = {}) {
  const sd = o.seed ?? 1, ref = o.ref ?? y1, rail = o.rail ?? 32, kick = o.kick ?? 10;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y; for (let x = x0; x < x1; x++) { const s = x - x0, k = Math.floor(s / 8), lx = s - k * 8, hv = hash(k, 0, sd); let t = 3 + (hv < 0.3 ? -1 : hv > 0.7 ? 1 : 0);
    if (lx === 0) t = 1; else if (lx === 7) t = Math.min(4, t + 1); else if (lx === 3 && hash(k, Math.floor(d / 22), sd + 3) > 0.78) t -= 1;
    if (d < kick) { t = 2 + (hv > 0.5 ? 0.6 : 0); if (d === kick - 1) t = 3.6; if (d === 0 || (x - x0 + (Math.floor(d / 5)) * 7) % 22 === 0) t = 1; }
    if (rail >= 0 && d >= rail && d < rail + 4) { t = d === rail + 3 ? 4 : d === rail ? 1 : 3; }
    T.px(x, y, at(Dl, t)); } }
  if (rail >= 0) for (let x = x0 + 4; x < x1 - 6; x += 8) { const c = at(Dl, 0.4); T.rect(x, ref - rail - 3, 2, 2, c); } }
// brick cookhouse wall: courses 5, bricks 12, running bond, three warm earth tones, pale lime mortar
export function brickw(T, x0, y0, x1, y1, o = {}) {
  const sd = o.seed ?? 1, ref = o.ref ?? y1, F = o.fam ?? Lm, b = o.base ?? 3, bw = o.bw ?? 12;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / 5), ry = d - row * 5, off = (row & 1) * (bw >> 1), rb = hash(row, 5, sd);
    for (let x = x0; x < x1; x++) { const s = x - x0 + off + 600, k = Math.floor(s / bw), lx = s - k * bw, hv = hash(k, row, sd); let c;
      if (ry === 0 || lx === 0) c = Bn[1]; else { let t = b + (hv < 0.2 ? -1 : hv > 0.85 ? 1 : 0); if (ry === 4) t = Math.min(4, t + 1); c = at(F, t); }
      T.px(x, y, c); } } }
// drill-yard rubble: rough grey stones of unequal size, mortar dark, long pale through-stones every third course
export function rubble(T, x0, y0, x1, y1, o = {}) {
  const sd = o.seed ?? 1, ref = o.ref ?? y1; let yy = ref, row = 0;
  while (yy > y0) { const rh = 6 + Math.floor(hash(row, 1, sd) * 5), yt = Math.max(y0, yy - rh), thr = row % 3 === 1; let x = x0, k = 0;
    while (x < x1) { const w = thr ? 24 + Math.floor(hash(row, k, sd + 4) * 10) : 8 + Math.floor(hash(row, k, sd + 3) * 14), xe = Math.min(x1, x + w), hv = hash(row * 7 + k, 2, sd);
      for (let y = yt; y < yy; y++) for (let xx = x; xx < xe; xx++) { let t = thr ? 4.3 : 2.6 + (hv < 0.25 ? -0.8 : hv > 0.75 ? 0.9 : 0); if ((xx === x && x > x0) || y === yy - 1) t = 1.2; else if (y === yt && !thr) t += 0.6; else if (xx === xe - 1) t += 0.5; T.px(xx, y, at(St, t)); }
      x = xe; k++; }
    yy = yt; row++; } }
// the parade-gate bond: 16 x 16 dressed blocks, rusticated margins (a dark joint, a drawn face), alternate courses shifted 8
export function gateblocks(T, x0, y0, x1, y1, o = {}) {
  const sd = o.seed ?? 1, ref = o.ref ?? y1;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / 16), ry = d - row * 16, off = (row & 1) * 8;
    for (let x = x0; x < x1; x++) { const s = x - x0 + off + 800, k = Math.floor(s / 16), lx = s - k * 16, hv = hash(k, row, sd); let c;
      if (ry === 0 || lx === 0) c = St[2]; else if (ry === 1 || lx === 1) c = St[3]; else if (ry === 15 || lx === 15 || ry === 14 || lx === 14) c = St[6]; else c = St[hv > 0.88 ? 5 : 4];
      T.px(x, y, c); } } }
// timber planking laid across (bunk-room, shed fronts), boards 6 high with butt joints
export function planks(T, x0, y0, x1, y1, o = {}) {
  const sd = o.seed ?? 1, ref = o.ref ?? y1;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / 6), ry = d - row * 6, hv = hash(row, 1, sd);
    for (let x = x0; x < x1; x++) { const k = Math.floor((x - x0 + hv * 40) / 30), t = ry === 0 ? 0.4 : 2 + (hash(k, row, sd + 1) < 0.25 ? -1 : hash(k, row, sd + 1) > 0.8 ? 0.7 : 0) + (ry === 5 ? 0.5 : 0); const jx = ((x - x0 + Math.floor(hv * 40)) % 30 === 0 && ry > 0);
      T.px(x, y, at(Dl, jx ? 0.4 : t)); } } }

// ---- tops ----------------------------------------------------------------------------------------------------------------------------------------------------
// plain stone coping, 5 high, a little wider than the wall: light top, mid face, shadow under, joints every 24
export function coping(T, x0, x1, y, h = 5, o = {}) { const F = o.fam ?? St; T.rect(x0, y, x1 - x0, h, (x, yy) => yy === y ? at(F, 5.2) : yy === y + h - 1 ? at(F, 2) : at(F, 4)); for (let x = x0 + 8; x < x1 - 4; x += 24) T.vline(x, y + 1, y + h - 2, at(F, 2.4)); }
// timber eave: a deal fascia 6 high that overhangs 3, a shadow under it
export function eave(T, x0, x1, y, h = 6) { T.rect(x0 - 3, y, x1 - x0 + 6, h, (x, yy) => yy === y ? Dl[3] : yy === y + h - 1 ? Dl[0] : Dl[2]); for (let x = x0; x < x1; x += 20) T.vline(x, y + 1, y + h - 2, Dl[1]); T.hline(x0, x1 - 1, y + h, Dl[0]); }
// a string course between storeys
export const course = (T, x0, x1, y, h = 3, F = St) => { T.rect(x0, y, x1 - x0, h, (x, yy) => yy === y ? at(F, 5) : yy === y + h - 1 ? at(F, 2) : at(F, 4)); };
export const tband = (T, x0, x1, y, h = 4) => T.rect(x0, y, x1 - x0, h, (x, yy) => yy === y ? Dl[3] : yy === y + h - 1 ? Dl[0] : Dl[2]);
// flat gable end: a triangle of wall (apex `ga` over y), coping along both slopes (stepped pixel runs), the wall painter fills it by `paintFn`
export function gable(T, x0, x1, yb, ga, paintFn, o = {}) { const cx = (x0 + x1) / 2, hw = (x1 - x0) / 2; paintFn(T, x0, yb - ga, x1, yb);
  for (let y = yb - ga; y < yb; y++) { const t = (y - (yb - ga)) / ga, half = hw * t; for (let x = x0; x < x1; x++) if (Math.abs(x + 0.5 - cx) > half) T.px(x, y, 0); }
  const F = o.fam ?? St; for (let x = x0 - 2; x < x1 + 2; x++) { const t = Math.abs(x + 0.5 - cx) / hw, yy = Math.round(yb - ga + t * ga); for (let j = 0; j < (o.tim ? 5 : 4); j++) T.px(x, yy + j - 2, o.tim ? (j === 0 ? Dl[3] : j === 4 ? Dl[0] : Dl[2]) : j === 0 ? at(F, 5.2) : j === 3 ? at(F, 2) : at(F, 4)); } }
// a stepped parapet block: a few plain blocks of coping (not a toy fort): n blocks of `w` x `h`, gaps `g`
export function blocksTop(T, x0, x1, y, o = {}) { const w = o.w ?? 18, g = o.g ?? 12, h = o.h ?? 10; for (let x = x0 + 4; x + w <= x1 - 2; x += w + g) { T.rect(x, y - h, w, h, (xx, yy) => yy === y - h ? St[5] : xx === x + w - 1 ? St[5] : xx === x ? St[3] : St[4]); } }
// a chimney stack: brick or stone, tapering 2, two bands, a cap that overhangs 2
export function stack(T, cx, y, w, h, o = {}) { const sd = o.seed ?? 1, F = o.fam ?? Lm, x0 = Math.round(cx - w / 2);
  for (let j = 0; j < h; j++) { const yy = y - 1 - j; for (let i = 0; i < w; i++) { const d = j, row = Math.floor(d / 5), ry = d - row * 5, lx = (i + (row & 1) * 5) % 10; let c = (ry === 0 || lx === 0) ? Bn[1] : at(F, 3 + (hash(Math.floor((i + (row & 1) * 5) / 10), row, sd) > 0.8 ? 1 : 0) + (i >= w - 2 ? 1 : 0)); T.px(x0 + i, yy, c); } }
  for (const k of [Math.round(h * 0.45), h - 7]) if (k > 4) T.rect(x0 - 1, y - 1 - k, w + 2, 3, (x, yy) => yy === y - 1 - k ? St[5] : St[3]);
  T.rect(x0 - 2, y - h - 3, w + 4, 3, (x, yy) => yy === y - h - 3 ? St[5] : St[3]); }
// a stone ridge cap for gables and ridge stacks
export const cap = (T, x, y, w, h = 4) => T.rect(x, y, w, h, (xx, yy) => yy === y ? St[5] : St[3]);
export function stoop(T, x0, x1, yb, jw, d, hgt, F = St) { for (const [a, b] of [[x0 - jw - d, x0 - jw], [x1 + jw, x1 + jw + d]]) T.rect(a, yb - hgt, b - a, hgt, (x, y) => y === yb - hgt ? at(F, 5.2) : x === b - 1 ? at(F, 4.6) : x === a ? at(F, 2.5) : at(F, 3.6)); }

// ---- doorways (frame only: the opening is dark; the leaf is drawn by the game from tools/art/door.mjs) ---------------------------------------------------------
// cx = middle of the opening, yb = the ground (the opening occupies rows yb-h .. yb-1). kinds: lintel | quoin | timber | arch | relieve | gate
export function door(T, cx, yb, o = {}) {
  const w = o.w ?? 42, h = o.h ?? 72, kind = o.kind ?? 'lintel', jw = o.jw ?? 7, x0 = Math.round(cx - w / 2), x1 = x0 + w, F = o.fam ?? St, top = yb - h;
  const open = (a, b, c, d) => T.rect(a, c, b - a, d - c, OPEN);
  if (kind === 'timber') { const P = Dl, lh = 8;
    T.rect(x0 - 6, top - lh, w + 12, lh, (x, y) => y === top - lh ? P[3] : y === top - 1 ? P[1] : P[2]); for (let x = x0 - 2; x < x1 + 2; x += 14) T.vline(x, top - lh + 1, top - 2, P[1]);
    for (const [a, b] of [[x0 - 6, x0], [x1, x1 + 6]]) T.rect(a, top, b - a, h, (x, y) => x === b - 1 ? P[3] : x === a ? (a < cx ? P[0] : P[2]) : P[2]); for (const x of [x0 - 3, x1 + 3 - 1]) for (let y = top + 6; y < yb - 6; y += 18) T.rect(x - 0, y, 2, 2, P[0]);
    for (const [sx, dx] of [[x0, 1], [x1 - 1, -1]]) for (let i = 0; i < 8; i++) T.px(sx + dx * i, top + i, P[0]); // knee braces are drawn as a short diagonal shadow on the lintel
    open(x0, x1, top, yb); }
  else if (kind === 'arch') { const rise = o.rise ?? 8, R = (w * w / 4 + rise * rise) / (2 * rise), cyc = top + R, ringT = o.ringT ?? 9;
    const keep = new Map(); for (let y = top - ringT - 2; y < top + 4; y++) for (let x = x0 - jw; x < x1 + jw; x++) keep.set(x + ',' + y, T.get(x, y));
    T.rect(x0 - jw, top - ringT + 1, w + 2 * jw, h + ringT - 1, (x, y) => { const lx = x - (x0 - jw); return (y - top) % 12 === 11 && y >= top + rise ? at(F, 2.4) : x === x1 + jw - 1 ? at(F, 4.6) : lx === 0 ? at(F, 3) : at(F, 3.7 + (hash(Math.floor((y - top) / 12), x < cx ? 0 : 1, 3) > 0.7 ? 0.6 : 0)); });
    for (let x = x0 - jw; x < x1 + jw; x++) { const dx = x + 0.5 - cx, ro = R + ringT; if (Math.abs(dx) < ro) { const ye = Math.round(cyc - Math.sqrt(ro * ro - dx * dx)); for (let y = top - ringT - 2; y < ye; y++) T.px(x, y, keep.get(x + ',' + y) || 0); } else for (let y = top - ringT - 2; y < top + 4; y++) T.px(x, y, keep.get(x + ',' + y) || 0); }
    for (let x = x0 - jw; x < x1 + jw; x++) { const dx = x + 0.5 - cx, ro = R + ringT; if (Math.abs(dx) < ro) { const ye = Math.round(cyc - Math.sqrt(ro * ro - dx * dx)); T.px(x, ye, at(F, 5.2)); if (T.a(x, ye + 1)) T.px(x, ye + 1, at(F, 4.6)); } }
    for (let i = -4; i <= 4; i++) { const ang = i * 0.15, x = Math.round(cx + Math.sin(ang) * (R + 4)), ytop = Math.round(cyc - Math.cos(ang) * (R + ringT)), ybot = Math.round(cyc - Math.cos(ang) * R); T.vline(x, ytop + 1, Math.min(ybot, top + rise), at(F, i === 0 ? 5 : 2.2)); }
    for (let x = x0; x < x1; x++) { const dx = x + 0.5 - cx, ye = Math.round(cyc - Math.sqrt(R * R - dx * dx)); T.rect(x, ye, 1, yb - ye, OPEN); } }
  else { const lh = kind === 'relieve' ? 6 : kind === 'gate' ? 12 : 10, long = kind === 'quoin';
    T.rect(x0 - jw, top - lh, w + 2 * jw, h + lh, (x, y) => { const lx = x - (x0 - jw), rx = x1 + jw - 1 - x; if (y < top) return y === top - lh ? at(F, 5.2) : y === top - 1 ? at(F, 2) : (lx === 0 || rx === 0) ? at(F, 3) : at(F, 4);
      const ch = kind === 'gate' ? 16 : 11, course = Math.floor((yb - 1 - y) / ch), ry = (yb - 1 - y) % ch; return ry === 0 ? at(F, 2.2) : rx === 0 ? at(F, 4.7) : lx === 0 ? at(F, 2.8) : at(F, 3.6 + (hash(course, x < cx ? 0 : 1, 7) > 0.75 ? 0.7 : 0)); });
    if (long) for (let y = top; y < yb; y += 22) for (const [a, side] of [[x0 - jw - 4, 0], [x1 + jw - 6, 1]]) T.rect(a, y + (side ? 11 : 0) , 10, 11, (x, yy) => yy === y + (side ? 11 : 0) ? at(F, 5) : yy === y + (side ? 11 : 0) + 10 ? at(F, 2.2) : x === a + 9 ? at(F, 4.7) : x === a ? at(F, 2.6) : at(F, 3.7));
    T.rect(x0 - jw - 3, top - lh, w + 2 * jw + 6, lh, (x, y) => y === top - lh ? at(F, 5.2) : y === top - 1 ? at(F, 2) : x === x1 + jw + 2 ? at(F, 4.8) : at(F, 4)); for (const dx of [-8, 12, 33]) T.vline(x0 + dx, top - lh + 1, top - 2, at(F, 2.4));
    if (kind === 'relieve') { const half = (w + 2 * jw) / 2 + 6, rise = 6, R = (half * half + rise * rise) / (2 * rise), cyc = top - lh - rise + R, rt = 6;
      for (let x = Math.floor(cx - half - rt); x < cx + half + rt; x++) { const dx = x + 0.5 - cx; if (Math.abs(dx) >= R + rt) continue; const yo = Math.round(cyc - Math.sqrt((R + rt) ** 2 - dx * dx)), yi = Math.abs(dx) < R ? Math.round(cyc - Math.sqrt(R * R - dx * dx)) : 1e9; for (let y = yo; y < Math.min(yi, top - lh); y++) T.px(x, y, y === yo ? at(F, 5.2) : (Math.floor(Math.atan2(dx, cyc - y) * 14) & 1) ? at(F, 3.7) : at(F, 4.2)); } } }
  open(x0, x1, top, yb);
  { const LC = kind === 'timber' ? Dl[3] : at(F, 4.8), r0 = kind === 'arch' ? top + (o.rise ?? 8) : top; T.vline(x0 - 1, r0, yb - 1, LC); T.vline(x1, r0, yb - 1, LC); if (kind !== 'arch') T.hline(x0 - 1, x1, top - 1, LC); }
  if (o.stoop) stoop(T, x0, x1, yb, kind === 'timber' ? 6 : jw, o.stoop.d ?? 12, o.stoop.h ?? 7, o.stoop.fam ?? St);
  T.doors.push({ cx, x: x0, y: top, w, h, kind });
}
// a wide double doorway (a stable yard door, a mess-hall pair): w 64..76
export const door2 = (T, cx, yb, o = {}) => door(T, cx, yb, { w: 70, ...o });

// ---- windows: 26 x 34 outside, opening 22 x 30. kinds: shut | half | bars | pane | slit | wide ------------------------------------------------------------------
export function ember(T, x, y, dim = 0) { T.rect(x, y, 2, 1, dim ? E.gold[1] : E.gold[2]); T.rect(x, y + 1, 2, 1, dim ? E.gold[0] : E.gold[1]); }
export function win(T, cx, y0, o = {}) {
  const w = o.w ?? 26, h = o.h ?? 34, kind = o.kind ?? 'pane', x0 = Math.round(cx - w / 2), F = o.fam ?? St, fw = 2, ox = x0 + fw, oy = y0 + fw, ow = w - 2 * fw, oh = h - 2 * fw;
  T.rect(x0, y0, w, h, (x, y) => y === y0 ? at(F, 5) : x === x0 + w - 1 ? at(F, 4.7) : (x === x0 || y === y0 + h - 1) ? at(F, 2.6) : at(F, 3.6));
  if (kind === 'slit') { T.rect(Math.round(cx - 4), y0 - 2, 8, h + 4, (x, y) => x === Math.round(cx - 4) ? at(F, 2.4) : x === Math.round(cx + 3) ? at(F, 4.6) : at(F, 3.6)); T.rect(Math.round(cx - 2), y0 + 1, 4, h - 2, PANE); T.wins.push({ x: Math.round(cx - 2), y: y0 + 1, w: 4, h: h - 2, kind }); return; }
  T.rect(ox, oy, ow, oh, PANE);
  if (kind === 'shut') { const a = Math.floor(ow / 2) - (hash(x0, y0, 3) > 0.5 ? 1 : 0); for (const [xa, wa] of [[ox, a], [ox + a, ow - a]]) T.rect(xa, oy, wa, oh, (x, y) => { const lx = x - xa; return lx === 0 ? Dl[0] : (lx % 5 === 0) ? Dl[1] : lx === wa - 1 ? Dl[3] : y === oy + 5 || y === oy + oh - 6 ? Dl[3] : Dl[2]; });
    T.rect(ox + a - 1 + (hash(y0, x0, 5) > 0.5 ? 1 : 0), oy + 2, 1, oh - 4, PANE); }
  else if (kind === 'half') { T.rect(x0 - 12, oy, 11, oh, (x, y) => { const lx = x - (x0 - 12); return lx === 0 ? Dl[0] : lx === 10 ? Dl[3] : y === oy + 6 || y === oy + oh - 7 ? Dl[3] : lx % 4 === 3 ? Dl[1] : Dl[2]; }); T.rect(x0 - 2, oy + 4, 2, 4, Ir[3]); T.rect(x0 - 2, oy + oh - 8, 2, 4, Ir[3]); T.rect(ox + ow / 2 - 1, oy + 1, 2, oh - 2, Dp[2]); }
  else if (kind === 'bars') { for (let x = ox + 3; x < ox + ow - 2; x += 6) T.rect(x, oy, 2, oh, (xx, y) => xx === x + 1 ? Ir[4] : Ir[2]); T.rect(ox, oy + (oh >> 1), ow, 2, Ir[2]); T.rect(ox, oy + (oh >> 1), ow, 1, Ir[3]); }
  else if (kind === 'pane' || kind === 'wide') { const n = kind === 'wide' ? Math.floor(ow / 12) : 1; for (let i = 1; i <= n; i++) T.rect(ox + Math.round(ow * i / (n + 1)) - 1, oy, 2, oh, Dp[2]); T.rect(ox, oy + Math.round(oh * 0.42), ow, 2, Dp[2]); }
  if (o.lit) ember(T, ox + (o.lx ?? 3), oy + oh - 8, o.dim);
  T.rect(x0 - 2, y0 + h, w + 4, 3, (x, y) => y === y0 + h ? at(F, 5) : at(F, 3)); T.hline(x0 - 1, x0 + w, y0 + h + 3, at(F, 1.6));
  T.wins.push({ x: ox, y: oy, w: ow, h: oh, kind });
}
// a loft or loading hatch: a plain plank square 22 x 24 with a timber frame (never a doorway: it is above the floor)
export function hatch(T, cx, y0, o = {}) { const w = o.w ?? 22, h = o.h ?? 24, x0 = Math.round(cx - w / 2); T.rect(x0 - 2, y0 - 2, w + 4, h + 4, Dl[3]); T.rect(x0, y0, w, h, PANE); if (o.open !== false) T.rect(x0, y0, w, 3, Dl[0]); if (o.shut) T.rect(x0, y0, w, h, (x, y) => (x - x0) % 5 === 0 ? Dl[1] : Dl[2]); T.rect(x0 - 2, y0 + h + 2, w + 4, 2, Dl[1]); }

// ---- props ---------------------------------------------------------------------------------------------------------------------------------------------------
export const post = (T, x, y0, y1, w = 6, R = Dl) => T.rect(x, y0, w, y1 - y0, (xx, y) => xx === x ? R[0] : xx === x + w - 1 ? R[3] : (xx - x) === 2 && hash(x, y >> 4, 2) > 0.7 ? R[1] : R[2]);
export const beam = (T, x0, x1, y, h = 6, R = Dl) => T.rect(x0, y, x1 - x0, h, (x, yy) => yy === y ? R[3] : yy === y + h - 1 ? R[0] : (x - x0) % 17 === 9 && hash(x, 3, 1) > 0.6 ? R[1] : R[2]);
export const bench = (T, x, yb, len = 40) => { T.rect(x, yb - 21, len, 4, (xx, y) => y === yb - 21 ? Dl[3] : Dl[1]); for (const px of [x + 4, x + len - 8]) T.rect(px, yb - 17, 4, 17, (xx) => xx === px ? Dl[0] : Dl[1]); };
export function barrel(T, x, yb, h = 34, w = 26) { for (let j = 0; j < h; j++) { const t = j / (h - 1), bulge = Math.round(Math.sin(t * Math.PI) * 2.2), a = x + 2 - bulge, b = x + w - 2 + bulge; for (let xx = a; xx < b; xx++) { const lx = xx - a, wi = b - a; T.px(xx, yb - 1 - j, j % 12 === 3 || j % 12 === 4 ? Ir[2] : lx === 0 ? Dl[0] : lx >= wi - 3 ? Dl[3] : lx % 6 === 0 ? Dl[1] : Dl[2]); } } T.rect(x + 3, yb - h, w - 6, 2, Dl[3]); }
export function sack(T, x, yb, w = 22, h = 22) { for (let j = 0; j < h; j++) { const t = j / h, half = Math.round((w / 2) * (j < 4 ? 0.55 + j * 0.12 : j > h - 4 ? 0.9 : 1)); for (let i = -half; i < half; i++) T.px(x + w / 2 + i, yb - 1 - j, i > half - 4 ? Lm[2] : i < -half + 1 ? Lm[0] : Lm[1] + (hash(i >> 1, j >> 1, x) > 0.8 ? 0 : 0)); } T.rect(x + w / 2 - 4, yb - h, 8, 2, Lm[0]); }
export function crate(T, x, yb, w = 26, h = 26) { T.rect(x, yb - h, w, h, (xx, y) => xx === x || y === yb - h || xx === x + w - 1 || y === yb - 1 ? Dl[0] : (xx - x === 3 || xx - x === w - 4 || y === yb - h + 3 || y === yb - 4) ? Dl[3] : Dl[2]); T.line(x + 4, yb - h + 4, x + w - 5, yb - 5, Dl[1]); }
// iron lantern on a bracket: hood, body, a glass of two tones, a dim ember (never a flame), bottom edge at yb (the caller keeps it >= 90)
export function lantern(T, cx, yb, lt = true) { T.rect(cx - 4, yb - 17, 9, 3, Ir[3]); T.rect(cx - 5, yb - 14, 11, 1, Ir[4]); T.rect(cx - 4, yb - 13, 9, 11, Ir[2]); T.rect(cx - 3, yb - 12, 7, 9, PANE); if (lt) ember(T, cx - 1, yb - 8); T.rect(cx - 4, yb - 2, 9, 2, Ir[3]); T.rect(cx - 1, yb - 20, 3, 3, Ir[3]); }
export function lampPost(T, x, yb, h = 116, lt = true) { const lb = yb - 92, by = lb - 22; T.rect(x, by - 2, 3, yb - by + 2, (xx) => xx === x ? Ir[1] : xx === x + 2 ? Ir[4] : Ir[2]); T.rect(x - 2, yb - 8, 7, 8, Ir[2]); T.rect(x - 2, yb - 8, 7, 1, Ir[4]); T.rect(x - 1, by - 4, 5, 3, Ir[3]);
  T.rect(x + 3, by, 8, 2, Ir[3]); T.vline(x + 10, by + 2, lb - 20, Ir[3]); T.vline(x + 11, by + 2, lb - 20, Ir[1]); lantern(T, x + 10, lb, lt); T.line(x + 3, by + 8, x + 8, by + 2, Ir[2]); }
// a pole with a cross-tree and a banner hung from it (stepped pixel runs, hangs straight at dusk): tail bottom `yt` (>= 90 for any low pole, >= 150 on the flagstaff)
export function banner(T, x, y0, w, len, cols = [Tb, Hs], o = {}) { const R = cols[o.i ?? 0], two = cols[1 - (o.i ?? 0)];
  for (let j = 0; j < len; j++) { const notch = o.swallow !== false && j > len - 9 ? (j - (len - 9)) : 0; for (let i = 0; i < w; i++) { if (notch && Math.abs(i - (w - 1) / 2) < notch * 0.55) continue; const stripe = j >= 7 && j < 12; T.px(x + i, y0 + j, stripe ? at(two, 1.6) : i === w - 1 ? at(R, 3) : i === 0 ? at(R, 0.6) : at(R, 1.6 + (j % 9 > 5 ? 0.4 : 0))); } }
  T.hline(x - 1, x + w, y0 - 2, Dl[1]); T.hline(x - 1, x + w, y0 - 1, Dl[3]); }
// a timber stair on stringers: rise 16, run 16, `n` treads climbing RIGHT (dir 1) or LEFT (dir -1) from its foot at x; the cheek follows the slope, a rope rail at 34
export function stair(T, x, yb, n, dir = 1, o = {}) { const rise = 16, run = 16, len = n * run, top = yb - rise * n;
  for (let i = 0; i < len; i++) { const t = Math.floor(i / run), xx = x + (dir > 0 ? i : -i - 1), yt = yb - rise * (t + 1), yu = Math.min(yb, yb - i + 9 + (o.deep ?? 0));
    for (let y = yt; y < yu; y++) { const k = y - yt; T.px(xx, y, k === 0 ? Dl[3] : k < 3 ? Dl[2] : y >= yu - 2 ? Dl[0] : (i % run === 0 || i % run === run - 1) ? Dl[0] : Dl[1]); } }
  for (let t = 0; t < n; t++) { const nx = dir > 0 ? x + t * run - 2 : x - t * run - 1; T.rect(nx, yb - rise * (t + 1) - 1, 2, 4, Dl[3]); }
  const nb = yb - rise - 36, tn = top - 36; post(T, dir > 0 ? x - 4 : x + 1, nb, yb, 3); post(T, dir > 0 ? x + len - 4 : x - len + 1, tn, top + 2, 3);
  const xa = dir > 0 ? x - 3 : x + 2, xb = dir > 0 ? x + len - 3 : x - len + 2; T.line(xa, nb + 1, xb, tn + 1, Rg[2]); T.line(xa, nb + 2, xb, tn + 2, Rg[1]); }
// a flat, plumb gallery: deck 9 thick whose underside is `y` + 9; knee brackets under it, a rail 34 high with posts every 24. x0..x1 along the wall
export function gallery(T, x0, x1, y, o = {}) { T.rect(x0, y, x1 - x0, 9, (x, yy) => yy === y ? Dl[3] : yy === y + 8 ? Dl[0] : (x - x0) % 23 === 11 ? Dl[1] : Dl[2]);
  for (let x = x0 + 10; x < x1 - 8; x += o.pitch ?? 46) { for (let i = 0; i < 10; i++) T.rect(x - i, y + 9 + i, 5, 1, Dl[i % 3 === 0 ? 1 : 2]); T.rect(x - 9, y + 19, 6, 2, Dl[1]); }
  const rh = o.rail ?? 34, gap = (x) => (o.gaps || []).some(([a, b]) => x >= a && x < b); for (let x = x0 + 1; x < x1 - 2; x += 24) if (!gap(x)) post(T, x, y - rh, y, 3); for (let x = x0; x < x1; x++) if (!gap(x)) { T.px(x, y - rh, Dl[3]); T.px(x, y - rh + 1, Dl[3]); T.px(x, y - rh + 2, Dl[1]); T.px(x, y - 17, Dl[1]); T.px(x, y - 16, Dl[1]); } }
// moon rim: tops and right edges of every shape get one step lighter (upper right light)
export function rim(T) { const snap = []; for (let y = 0; y < T.h; y++) for (let x = 0; x < T.w; x++) { if (!T.a(x, y)) continue; const c = T.get(x, y); if (c === OPEN || c === PANE) continue; if (!T.a(x, y - 1)) snap.push([x, y, lit(c, 1)]); else if (!T.a(x + 1, y)) snap.push([x, y, lit(c, 0.6)]); } for (const [x, y, c] of snap) T.px(x, y, c); }
// the footing: a dark course along the foot of a wall, interrupted by doorways (call after the doors are cut)
export function footing(T, x0, x1, yb, F = St) { for (let x = x0; x < x1; x++) { if (T.get(x, yb - 1) === OPEN) continue; T.px(x, yb - 1, at(F, 2.4)); T.px(x, yb - 2, at(F, 3)); } }
export const finish = (T) => { rim(T); return T; };
// roster helper: a bgobj entry { k, title, paint }
export const item = (k, title, W, H, fn) => ({ k, title, paint() { const T = new Cv(W, H); fn(T, W, H); rim(T); return T; } });

// Rookeries painter kit (shared by bgobj.mjs and, re-exported, by the parallax strips). Everything is a FLAT side-on facade at Straker's scale (64 px):
// doorway 72 tall x 42 wide INSIDE the jambs (frame only; jambs 7, lintel 10; stoop blocks OUTSIDE the jambs; nothing across the opening), ground storey 88..96,
// upper storey 80..88, window 26 x 34, hung things >= 90. One timber family per wall (FAM: four close values, [seam, dark, mid, light]). One light: the moon, upper right
// (lit right edges and tops only). Master ramps only (ENV / ZOMBIE / HERO). Far strips use the same painters with `far` metrics (a little smaller, doorway >= 68).
import { Img, hash } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
export { hash };
export const Bk = E.bark, St = E.stone, Dp = E.deep, Wd = E.wood, Ir = E.iron, Ea = E.earth, Hl = E.hall, Gr = E.grass, Lf = E.leaf, Sk = E.sky, Cd = E.cloud, Mo = E.moon, Ms = E.mist, Vg = E.verdigris;
export const Gm = Z.gambeson, Rg = Z.ragB, Rp = Z.rag, Sh = Z.fleshB, Pl = Z.shroud, Rs = Z.rust, Dt = Z.dirt, Bn = Z.bone, Gf = Z.flesh;
export const at = (R, v) => R[Math.max(0, Math.min(R.length - 1, Math.round(v)))];
// wall families: [seam, dark, mid, light]
export const FAM = {
  silv: [Bk[1], Bk[2], Bk[3], Bk[4]], cool: [St[1], St[2], St[3], St[4]], drift: [Bk[0], Bk[1], Bk[2], Bk[3]], lime: [Sh[0], Sh[1], Sh[2], Sh[2]],
  brick: [Gm[1], Hl[3], Hl[4], Hl[5]], tar: [Bk[0], Bk[1], Bk[2], Ir[2]], fresh: [Wd[0], Wd[1], Wd[2], Wd[3]], tin: [Ir[1], Ir[2], Ir[3], Ir[4]],
  rub: [Dp[2], St[2], St[3], St[4]], moss: [Lf[1], Bk[2], Bk[3], Gr[2]],
};

// ---- the canvas: an Img whose x can wrap (parallax) -------------------------------------------------------------------------------------------------------------
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; this.L = []; this.doors = []; }
  k(x) { x = Math.floor(x); return this.wrap ? ((x % this.w) + this.w) % this.w : x; }
  px(x, y, c) { x = this.k(x); y = Math.floor(y); if (x >= 0 && x < this.w && y >= 0 && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { x = this.k(x); y = Math.floor(y); return x >= 0 && x < this.w && y >= 0 && y < this.h ? this.d[y * this.w + x] : 0; }
  a(x, y) { return this.get(x, y) >>> 24; }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.px(x, y, typeof c === 'function' ? c(x, y) : c); }
    return this; }
}

// ---- walls --------------------------------------------------------------------------------------------------------------------------------------------------------
// kinds: board (vertical boards 7..9 wide with a batten every 16), lap (weatherboard 8 high, 2 px lap), lime (lime wash with spalls to lath), brick (running bond), tar (overlapped tarred board),
// rubble (rough courses), shingle (courses 7 high, shingles 9..10 wide), tin (corrugated sheet)
export function wall(T, x0, y0, x1, y1, o = {}) {
  const F = o.f || FAM.silv, k = o.kind || 'board', sd = o.sd || 1, clip = o.clip, w = x1 - x0, h = y1 - y0;
  const P = (x, y, c) => { if (!clip || clip(x, y)) T.px(x, y, c); };
  const R = (x, y, ww, hh, c) => { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) P(x + i, y + j, c); };
  if (k === 'board') {
    let x = x0, i = 0; while (x < x1) { const bw = 7 + Math.floor(hash(i, sd, 1) * 3), a = x, b = Math.min(x1, x + bw);
      let y = y0, s = 0; while (y < y1) { const len = 22 + Math.floor(hash(i, s, sd + 5) * 38), ye = Math.min(y1, y + len), r = hash(i, s, sd + 9), t = r < 0.4 ? 1 : r < 0.88 ? 2 : 3;
        for (let yy = y; yy < ye; yy++) { for (let xx = a; xx < b; xx++) P(xx, yy, F[t]); P(a, yy, F[0]); if (t < 3) P(b - 1, yy, F[t + 1]); }
        if (y > y0) for (let xx = a; xx < b; xx++) P(xx, y, F[0]);
        if (t > 1 && ye - y > 12) { const gx = a + 2 + Math.floor(hash(i, s, 3) * (bw - 5)); for (let yy = y + 3; yy < y + 3 + 6 + Math.floor(hash(i, s, 4) * 6); yy++) P(gx, yy, F[t - 1]); }
        y = ye; s++; }
      x = b; i++; }
    const off = Math.floor(hash(sd, 7, 7) * 16); for (let bx = x0 + off + 8; bx < x1 - 2; bx += 16) { for (let y = y0; y < y1; y++) { P(bx - 1, y, F[0]); P(bx, y, F[1]); P(bx + 1, y, F[2]); P(bx + 2, y, F[3]); }
      if (o.nails !== false) for (let ny = y0 + 10 + Math.floor(hash(bx, sd, 8) * 12); ny < y1 - 4; ny += 26 + Math.floor(hash(bx, ny, 9) * 14)) R(bx + 1, ny, 1, 2, F[0]); }
  } else if (k === 'lap') {
    for (let r = 0, y = y0; y < y1; r++, y += 8) { let x = x0, s = 0; while (x < x1) { const len = 36 + Math.floor(hash(r, s, sd) * 40), xe = Math.min(x1, x + len), q = hash(r, s, sd + 3), t = q < 0.35 ? 1 : q < 0.8 ? 2 : 3;
        for (let yy = 0; yy < 8; yy++) for (let xx = x; xx < xe; xx++) P(xx, y + yy, yy < 2 ? F[0] : yy === 7 ? F[Math.min(3, t + 1)] : F[t]);
        if (x > x0) for (let yy = 2; yy < 8; yy++) P(x, y + yy, F[0]); x = xe; s++; } }
  } else if (k === 'lime') {
    // coursed lime wash: courses 10 high (a lit lip, a shaded foot), flaking away in lath-shaped rectangles one or two courses high
    for (let r = 0, y = y0; y < y1; r++, y += 10) for (let yy = 0; yy < 10; yy++) for (let x = x0; x < x1; x++) P(x, y + yy, yy === 0 ? F[2] : yy >= 9 ? F[0] : F[1]);
    for (let n = 0; n < Math.max(1, Math.floor(w * h / 2400)); n++) { const r = Math.floor(hash(n, sd, 11) * Math.floor((h - 10) / 10)), sw = 14 + Math.floor(hash(n, sd, 13) * 14), sx = x0 + 3 + Math.floor(hash(n, sd, 12) * Math.max(1, w - sw - 6)), sy = y0 + r * 10 + 1, sh = hash(n, sd, 14) < 0.4 ? 18 : 8;
      for (let yy = 0; yy < sh; yy++) for (let xx = 0; xx < sw; xx++) P(sx + xx, sy + yy, yy === 0 ? F[0] : yy % 4 === 1 ? Wd[2] : yy % 4 === 3 ? Wd[0] : Wd[1]); }
    for (let n = 0; n < Math.floor(w / 26); n++) { const sx = x0 + 3 + Math.floor(hash(n, sd, 21) * (w - 6)), sy = y0 + Math.floor(hash(n, sd, 22) * h * 0.5), len = 12 + Math.floor(hash(n, sd, 23) * 14); for (let yy = sy; yy < Math.min(y1, sy + len); yy++) { P(sx, yy, F[0]); P(sx + 1, yy, F[0]); } }
  } else if (k === 'brick') {
    for (let r = 0, y = y0; y < y1; r++, y += 6) { const off = (r % 2) * 6 + Math.floor(hash(r, sd, 2) * 3); for (let x = x0 - off; x < x1; x += 12) { const t = 1 + Math.floor(hash(x >> 2, r, sd) * 3);
      for (let yy = 0; yy < 6; yy++) for (let xx = 0; xx < 12; xx++) { const bx = x + xx; if (bx < x0 || bx >= x1) continue; P(bx, y + yy, yy === 0 || xx === 0 ? F[0] : yy === 1 ? F[Math.min(3, t + 1)] : F[t]); } } }
  } else if (k === 'tar') {
    for (let r = 0, y = y0; y < y1; r++, y += 6) { for (let yy = 0; yy < 6; yy++) for (let x = x0; x < x1; x++) P(x, y + yy, yy === 0 ? F[0] : yy === 1 ? F[2] : F[1]); const bs = Math.floor(hash(r, sd, 4) * 30); for (let x = x0 + bs; x < x1; x += 40 + Math.floor(hash(x, r, 5) * 20)) for (let yy = 1; yy < 6; yy++) P(x, y + yy, F[0]); }
    for (let n = 0; n < Math.floor(w / 24); n++) { const sx = x0 + Math.floor(hash(n, sd, 31) * (w - 8)), sy = y0 + 3 + Math.floor(hash(n, sd, 32) * (h - 8)); for (let i = 0; i < 6; i++) P(sx + i, sy, F[3]); }
  } else if (k === 'rubble') {
    let y = y0; let r = 0; while (y < y1) { const ch = 8 + Math.floor(hash(r, sd, 1) * 5), ye = Math.min(y1, y + ch); let x = x0; let s = 0; while (x < x1) { const cw = 10 + Math.floor(hash(r, s, sd + 2) * 12), xe = Math.min(x1, x + cw), q = hash(r, s, sd + 6), t = q < 0.3 ? 1 : q < 0.75 ? 2 : 3;
        for (let yy = y; yy < ye; yy++) for (let xx = x; xx < xe; xx++) P(xx, yy, xx === x || yy === ye - 1 ? F[0] : yy === y ? F[Math.min(3, t + 1)] : F[t]); x = xe; s++; } y = ye; r++; }
  } else if (k === 'shingle') {
    for (let r = 0, y = y0; y < y1; r++, y += 6) { let x = x0 - Math.floor(hash(r, sd, 8) * 9), s = 0; while (x < x1) { const sw = 8 + Math.floor(hash(r, s, sd + 1) * 4), t = 1 + Math.floor(hash(r, s, sd) * 3), moss = hash(r, s, sd + 2) < 0.16;
        for (let yy = 0; yy < 6; yy++) for (let xx = 0; xx < sw; xx++) { const bx = x + xx; if (bx < x0 || bx >= x1) continue; P(bx, y + yy, xx === 0 || yy === 5 ? F[0] : moss && yy >= 1 && yy < 4 && xx > 1 && xx < sw - 2 ? Gr[1] : yy === 0 ? F[Math.min(3, t + 1)] : F[t]); } x += sw; s++; } }
  } else if (k === 'tin') {
    R(x0, y0, w, h, F[2]); for (let x = x0; x < x1; x++) { const q = (x - x0) % 6; for (let y = y0; y < y1; y++) P(x, y, q === 0 ? F[3] : q === 1 || q === 2 ? F[2] : q === 5 ? F[1] : F[2]); }
    for (let n = 0; n < Math.floor(w * h / 400); n++) { const sx = x0 + Math.floor(hash(n, sd, 41) * (w - 6)), sy = y0 + Math.floor(hash(n, sd, 42) * (h - 4)); R(sx, sy, 3 + (n % 3), 2, Wd[1]); R(sx + 1, sy + 1, 2, 2, Ea[3]); }
  }
}

// a darker timber band: a beam, plate or sill (lit on the top edge, a shadow under it)
export function beam(T, x0, y0, x1, y1, F = FAM.silv, o = {}) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, y === y0 ? F[3] : y === y1 - 1 ? F[0] : F[o.t ?? 2]); if (!o.noend) { T.vline(x0, y0, y1 - 1, F[0]); T.vline(x1 - 1, y0 + 1, y1 - 1, F[3]); } }
export const post = (T, x, y0, y1, w = 5, F = FAM.silv) => { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) T.px(x + i, y, i === 0 ? F[0] : i === w - 1 ? F[3] : F[2]); };

// ---- windows ------------------------------------------------------------------------------------------------------------------------------------------------------
// kinds: bare (dark), shut1 (one plank leaf closed, the other open on the dark), shut2 (both closed), rag (a rag curtain), pane (dark glass, a moon glint), lit (two warm values, mullions), hatch (a small plank hatch)
export function win(T, cx, y0, o = {}) {
  const w = o.w ?? 22, h = o.h ?? 30, F = o.f || FAM.silv, k = o.k || 'bare', x0 = Math.round(cx - w / 2);
  T.rect(x0 - 2, y0 - 2, w + 4, h + 4, F[0]); T.rect(x0 - 1, y0 - 1, w + 2, h + 2, F[2]); T.vline(x0 + w, y0 - 1, y0 + h, F[3]); T.hline(x0 - 1, x0 + w, y0 - 1, F[3]);
  T.rect(x0, y0, w, h, Dp[1]); T.rect(x0, y0, w, 4, Dp[0]);
  const lw = (w >> 1);
  if (k === 'pane' || k === 'lit') { const mx = x0 + lw, my = y0 + Math.round(h * 0.42);
    if (k === 'lit') { T.rect(x0, y0, w, h, Wd[4]); T.rect(x0, y0 + Math.round(h * 0.6), w, h - Math.round(h * 0.6), Wd[3]); T.rect(x0 + w - 5, y0 + 2, 4, 3, Wd[5]); o.lit = true; }
    else { T.rect(x0, y0, w, h, Dp[2]); T.rect(x0 + w - 6, y0 + 2, 4, 3, Dp[4]); }
    T.vline(mx, y0, y0 + h - 1, F[0]); T.hline(x0, x0 + w - 1, my, F[0]); T.vline(mx - 1, y0, y0 + h - 1, k === 'lit' ? Wd[3] : Dp[1]); }
  else if (k === 'rag') { for (let i = 0; i < w; i++) { const d = 8 + Math.floor((Math.sin(i * 0.9) + 1) * 3) + (i % 7 === 0 ? 3 : 0); for (let j = 0; j < d; j++) T.px(x0 + i, y0 + j, i % 7 === 0 ? Rg[1] : (i % 7 < 3 ? Rg[2] : Rg[1])); } }
  else if (k === 'shut1' || k === 'shut2') { const nl = k === 'shut2' ? 2 : 1; for (let l = 0; l < nl; l++) { const lx = k === 'shut2' ? x0 + l * lw : x0, lww = k === 'shut2' ? lw : lw;
      for (let j = 0; j < h; j++) for (let i = 0; i < lww; i++) T.px(lx + i, y0 + j, i === 0 || i === lww - 1 ? F[0] : (i % 4 === 0 ? F[1] : F[2]));
      T.rect(lx, y0 + 5, lww, 2, F[1]); T.rect(lx, y0 + h - 8, lww, 2, F[1]); T.hline(lx, lx + lww - 1, y0, F[3]); T.vline(lx + lww - 1, y0, y0 + h - 1, F[3]); T.rect(lx + 1, y0 + 5, 4, 2, Ir[2]); T.rect(lx + 1, y0 + h - 8, 4, 2, Ir[2]); }
    if (k === 'shut2' && o.lit) { T.vline(x0 + lw, y0 + 4, y0 + h - 5, Wd[3]); } }
  else if (k === 'hatch') { T.rect(x0, y0, w, h, F[2]); for (let i = 0; i < w; i += 5) T.vline(x0 + i, y0, y0 + h - 1, F[1]); T.rect(x0, y0 + h - 5, w, 2, F[0]); T.rect(x0, y0 + 3, w, 2, F[0]); }
  if (o.sill !== false) { T.rect(x0 - 3, y0 + h + 1, w + 6, 3, F[2]); T.hline(x0 - 3, x0 + w + 2, y0 + h + 1, F[3]); T.hline(x0 - 3, x0 + w + 2, y0 + h + 3, F[0]);
    if (o.rain !== false) { const rx = x0 + 3 + Math.floor(hash(x0, y0, 5) * (w - 8)); for (let j = 0; j < 9; j++) { T.px(rx, y0 + h + 4 + j, F[0]); T.px(rx + 1, y0 + h + 4 + j, F[1]); } } }
  return o.lit;
}

// a far (dim) lit pane painted after the fog: two warm values, a mullion
export function litPane(T, x0, y0, w, h, dim = 1) { T.rect(x0, y0, w, h, Wd[2 + (dim ? 0 : 1)]); T.rect(x0, y0 + Math.round(h * 0.6), w, h - Math.round(h * 0.6), Wd[1 + (dim ? 1 : 2)]); T.vline(x0 + (w >> 1), y0, y0 + h - 1, Dp[1]); T.hline(x0, x0 + w - 1, y0 + Math.round(h * 0.42), Dp[1]); }

// ---- doorways: the FRAME only (the leaf is hung by the game); the opening is exactly w x h inside the jambs -------------------------------------------------------
// kinds: lintel (timber lintel 10 over two jamb posts 7), timber (posts 8 and a lintel on knee braces), corbel (lintel 12 on two stepped corbels), arch (segmental brick or stone head springing at 64), batten (a shack: plain plank jambs and head), hood (lintel under a little board hood)
export function door(T, cx, yb, o = {}) {
  const w = o.w ?? 42, h = o.h ?? 72, k = o.k || 'lintel', F = o.f || FAM.silv, x0 = Math.round(cx - w / 2), x1 = x0 + w, hs = o.hs ?? 64;
  const open = (topAt) => { for (let x = x0; x < x1; x++) { const t = topAt ? topAt(x) : yb - h; for (let y = t; y < yb; y++) T.px(x, y, y < t + 6 ? Dp[0] : (x < x0 + 3 ? Dp[0] : Dp[1])); } };
  const jamb = (jw, top) => { for (let y = top; y < yb; y++) { for (let i = 0; i < jw; i++) { T.px(x0 - jw + i, y, i === 0 ? F[0] : i === jw - 1 ? F[1] : F[3]); T.px(x1 + i, y, i === 0 ? F[1] : i === jw - 1 ? F[3] : F[2]); } } };
  if (k === 'lintel' || k === 'hood') { jamb(6, yb - h - 8); open(); beam(T, x0 - 7, yb - h - 8, x1 + 7, yb - h, F, { t: 3 }); T.hline(x0, x1 - 1, yb - h, Dp[0]);
    if (k === 'hood') { beam(T, x0 - 14, yb - h - 15, x1 + 14, yb - h - 10, F, { t: 1 }); for (let i = 0; i < 4; i++) T.hline(x0 - 14 + i, x0 - 14 + i, yb - h - 10, F[0]); } }
  else if (k === 'timber') { jamb(8, yb - h - 12); open(); beam(T, x0 - 18, yb - h - 12, x1 + 18, yb - h, F, { t: 3 }); T.hline(x0, x1 - 1, yb - h, Dp[0]);
    for (const s of [-1, 1]) for (let i = 0; i < 10; i++) for (let j = 0; j < 3; j++) T.px(s < 0 ? x0 - 9 - i : x1 + 8 + i, yb - h + i + j, i === 0 ? F[3] : F[1]); }
  else if (k === 'corbel') { jamb(7, yb - h - 12); open(); beam(T, x0 - 14, yb - h - 12, x1 + 14, yb - h, F, { t: 3 }); T.hline(x0, x1 - 1, yb - h, Dp[0]);
    for (const s of [-1, 1]) { const ax = s < 0 ? x0 - 14 : x1 + 6; T.rect(ax, yb - h, 8, 5, F[2]); T.hline(ax, ax + 7, yb - h, F[0]); T.rect(ax + (s < 0 ? 0 : 3), yb - h + 5, 5, 5, F[1]); T.vline(ax + (s < 0 ? 0 : 7), yb - h, yb - h + 9, F[3]); } }
  else if (k === 'arch') { const rise = h - hs, topAt = (x) => yb - hs - Math.round(rise * (1 - Math.pow((x + 0.5 - cx) / (w / 2), 2)));
    open(topAt); const A = o.af || FAM.brick; jamb(7, yb - hs);
    for (let x = x0 - 7; x < x1 + 7; x++) { const inside = x >= x0 && x < x1, ti = inside ? topAt(x) : yb - hs; for (let y = ti - 7; y < ti; y++) T.px(x, y, (x - x0 + 70) % 9 === 0 ? A[0] : y === ti - 7 ? A[3] : x >= x1 ? A[3] : A[2]); } }
  else if (k === 'batten') { jamb(5, yb - h - 7); open(); beam(T, x0 - 6, yb - h - 7, x1 + 6, yb - h, F, { t: 1 }); T.hline(x0, x1 - 1, yb - h, Dp[0]); }
  T.doors.push({ cx, yb, w, h, x0, x1 });
  if (o.stoop) { const sh = o.sh ?? 6; for (const s of [-1, 1]) { const jw = (k === 'timber' ? 8 : k === 'batten' ? 5 : k === 'lintel' ? 6 : 7), sx = s < 0 ? x0 - jw - 12 : x1 + jw; for (let j = 0; j < sh; j++) for (let i = 0; i < 12; i++) T.px(sx + i, yb - sh + j, j === 0 ? F[3] : i === (s < 0 ? 0 : 11) ? F[0] : (j === sh - 1 ? F[0] : F[2])); } }
}

// ---- roofs and tops -----------------------------------------------------------------------------------------------------------------------------------------------
// a flat tarpaper top: an eave board and a thin tar band with a wet sheen, projecting `ov` each side
export function tarTop(T, x0, x1, y, o = {}) { const ov = o.ov ?? 3, F = o.f || FAM.silv;
  beam(T, x0 - ov, y - 4, x1 + ov, y, F, { t: 1 }); for (let x = x0 - ov; x < x1 + ov; x++) { T.px(x, y - 5, Bk[2]); T.px(x, y - 6, (x + (o.sd ?? 0)) % 11 < 4 ? Ir[2] : Bk[1]); } T.px(x1 + ov - 1, y - 6, St[4]); T.vline(x1 + ov - 1, y - 5, y - 1, F[3]); }
// a flat gable end of boards under barge boards
export function gable(T, x0, x1, y, rise, o = {}) { const F = o.f || FAM.silv, cx = (x0 + x1) / 2, hw = (x1 - x0) / 2;
  const top = (x) => y - Math.round(rise * (1 - Math.abs(x + 0.5 - cx) / hw));
  wall(T, x0, y - rise, x1, y, { f: F, kind: o.kind || 'board', sd: o.sd ?? 3, clip: (x, yy) => yy >= top(x) + 3 });
  for (let x = x0 - 2; x < x1 + 2; x++) { const ty = top(Math.max(x0, Math.min(x1 - 1, x))); for (let j = 0; j < 4; j++) T.px(x, ty + j - 1, j === 0 ? (x > cx ? St[4] : F[3]) : j === 3 ? F[0] : F[1]); }
  return top; }
// a mono-pitch (shed) end: high at the left or right
export function shedEnd(T, x0, x1, y, rise, o = {}) { const F = o.f || FAM.silv, dir = o.dir ?? 1, top = (x) => y - Math.round(rise * (dir > 0 ? (x - x0) / (x1 - x0) : 1 - (x - x0) / (x1 - x0)));
  wall(T, x0, y - rise, x1, y, { f: F, kind: o.kind || 'board', sd: o.sd ?? 4, clip: (x, yy) => yy >= top(x) + 3 });
  for (let x = x0 - 1; x < x1 + 1; x++) { const ty = top(Math.max(x0, Math.min(x1 - 1, x))); for (let j = 0; j < 4; j++) T.px(x, ty + j - 1, j === 0 ? (dir > 0 ? St[4] : F[3]) : j === 3 ? F[0] : F[1]); }
  return top; }
// a tin roof: a flat slab with a rolled edge and ribs, over a wall top
export function tinRoof(T, x0, x1, y, o = {}) { const ov = o.ov ?? 4; for (let x = x0 - ov; x < x1 + ov; x++) { const q = (x - x0) % 5; for (let j = 0; j < 4; j++) T.px(x, y - 4 + j, j === 0 ? (q === 0 ? Ir[4] : Ir[3]) : j === 3 ? Ir[0] : (q === 0 ? Ir[3] : Ir[2])); }
  T.rect(x0 - ov, y - 4, 2, 4, Ir[3]); T.vline(x1 + ov - 1, y - 4, y - 1, Ir[4]); if (o.rust !== false) for (let n = 0; n < (x1 - x0) / 30; n++) { const rx = x0 + 6 + Math.floor(hash(n, y, 6) * (x1 - x0 - 12)); T.rect(rx, y - 3, 3, 2, Wd[2]); } }
// a pitched tarpaper or tin hut end: a flat gable of a different pitch, no board seams (plain tarred face)
// chimney: brick stack (w 14..20) over a base y, h tall, with a cap and a row of pots
export function chimney(T, cx, yb, w, h, o = {}) { const x0 = Math.round(cx - w / 2), pots = o.pots ?? 0; wall(T, x0, yb - h, x0 + w, yb, { f: FAM.brick, kind: 'brick', sd: o.sd ?? 5 });
  T.rect(x0 - 1, yb - h - 3, w + 2, 3, Ea[3]); T.hline(x0 - 1, x0 + w, yb - h - 3, Ea[4]); T.hline(x0 - 1, x0 + w, yb - h - 1, Ea[1]); T.vline(x0 + w, yb - h - 3, yb - 1, Ea[4]); T.vline(x0 - 1, yb - h, yb - 1, Ea[1]);
  if (pots) { const pw = 7, gap = Math.floor((w - pots * pw) / (pots + 1)); for (let i = 0; i < pots; i++) pot(T, x0 + gap + i * (pw + gap) + 3, yb - h - 3, pw, 9 + (i % 2) * 3); } }
export function pot(T, cx, y, w = 7, h = 10) { const x0 = Math.round(cx - w / 2); for (let j = 0; j < h; j++) { const k = j < 2 ? w : j < h - 2 ? w - 2 : w - 2, xs = x0 + (w - k >> 1); for (let i = 0; i < k; i++) T.px(xs + i, y - j - 1, i === 0 ? Ea[1] : i >= k - 2 ? (j < 2 ? Ea[4] : Ea[4]) : Ea[3]); } T.hline(x0, x0 + w - 1, y - h, Ea[4]); T.hline(x0 + 1, x0 + w - 2, y - h - 1, Dp[0]); }

// ---- the tenement: a leaning stack of storeys (stepped jetties), a door and windows, a roof -----------------------------------------------------------------------
// o: x w yb f kind sd far  hs[] storey heights bottom-up  ex[] [l, r] per storey (extra reach, a stepped jetty)  door {dx k stoop f} win[] per storey [[dx, kind, lit?]...] roof {k rise par} chim [[dx h pots w]]
export function ten(T, o) { const far = !!o.far, M = far ? { gh: 84, uh: 70, ww: 18, wh: 24, dw: 40, dh: 70, wy: 62 } : { gh: 92, uh: 84, ww: 22, wh: 30, dw: 42, dh: 72, wy: 76 };
  const F = o.f || FAM.silv, kind = o.kind || 'board', sd = o.sd || 1, hs = o.hs || [M.gh, M.uh], ex = o.ex || hs.map((_, i) => [-Math.min(i, 3) * (o.jet ?? 2), Math.min(i, 3) * (o.jet ?? 2)]);
  let yb = o.yb; const sto = [];
  hs.forEach((h, i) => { const xl = o.x + ex[i][0], xr = o.x + o.w + ex[i][1], y1 = yb, y0 = yb - h; sto.push({ xl, xr, y0, y1 });
    wall(T, xl, y0, xr, y1, { f: i === 0 && o.f0 ? o.f0 : F, kind: i === 0 && o.k0 ? o.k0 : kind, sd: sd + i * 3 });
    beam(T, xl - 1, y0, xr + 1, y0 + 3, F, { t: 2 }); T.vline(xr - 1, y0 + 3, y1 - 1, F[3]); T.vline(xl, y0 + 3, y1 - 1, F[0]);
    if (i > 0) { const p = sto[i - 1]; for (let x = p.xl; x < p.xr; x++) { T.px(x, p.y0 + 3, F[0]); T.px(x, p.y0 + 4, F[1]); } for (let x = xl - 1; x < xr + 1; x++) { T.px(x, y1 - 1, F[0]); T.px(x, y1 - 2, F[1]); } }
    if (o.tin && o.tin[i]) for (const [tx, ty, tw, th] of o.tin[i]) { wall(T, xl + tx, y0 + ty, xl + tx + tw, y0 + ty + th, { f: FAM.tin, kind: 'tin', sd: tx }); T.hline(xl + tx, xl + tx + tw - 1, y0 + ty, Ir[4]); T.vline(xl + tx + tw - 1, y0 + ty, y0 + ty + th - 1, Ir[4]); T.hline(xl + tx, xl + tx + tw - 1, y0 + ty + th - 1, Ir[0]); }
    if (o.fresh && o.fresh[i]) for (const [tx, ty, tw, th] of o.fresh[i]) wall(T, xl + tx, y0 + ty, xl + tx + tw, y0 + ty + th, { f: FAM.fresh, kind: 'board', sd: tx + 2 });
    yb = y0; });
  const lits = [];
  (o.win || []).forEach((ws, i) => { const s = sto[i]; if (!s) return; for (const [dx, k, lit, wo] of ws) { const wx = s.xl + dx, wy = s.y1 - M.wy; if (far && lit) { win(T, wx, wy, { w: M.ww, h: M.wh, f: F, k: 'pane', ...(wo || {}) }); const x0 = Math.round(wx - M.ww / 2); T.L.push((Q) => litPane(Q, x0, wy, M.ww, M.wh, 1)); lits.push([wx, wy]); } else if (win(T, wx, wy, { w: M.ww, h: M.wh, f: F, k: lit ? 'lit' : k, ...(wo || {}) })) lits.push([wx, wy]); } });
  if (o.door) { const d = o.door; door(T, o.x + d.dx, o.yb, { w: M.dw, h: M.dh, k: d.k || 'lintel', f: d.f || F, stoop: d.stoop, hs: far ? 62 : 64, sh: d.sh }); }
  const top = sto[sto.length - 1], r = o.roof || { k: 'flat' }; let roofTop = top.y0;
  if (r.k === 'flat') { const par = r.par || 0; if (par) { wall(T, top.xl, top.y0 - par, top.xr, top.y0, { f: F, kind, sd: sd + 31 }); beam(T, top.xl - 1, top.y0 - par, top.xr + 1, top.y0 - par + 3, F, { t: 2 }); roofTop -= par; } tarTop(T, top.xl, top.xr, roofTop, { f: F, sd }); roofTop -= 6; }
  else if (r.k === 'gable') { gable(T, top.xl - 2, top.xr + 2, top.y0, r.rise ?? 24, { f: F, sd: sd + 5, kind: r.wk || kind }); roofTop -= r.rise ?? 24; }
  else if (r.k === 'shed') { shedEnd(T, top.xl - 1, top.xr + 1, top.y0, r.rise ?? 16, { f: F, dir: r.dir ?? 1, sd: sd + 6, kind: r.wk || kind }); roofTop -= r.rise ?? 16; }
  else if (r.k === 'tin') { tinRoof(T, top.xl, top.xr, top.y0, {}); roofTop -= 4; }
  for (const [dx, h, pots, w] of o.chim || []) chimney(T, o.x + dx, top.y0 - (r.k === 'flat' ? (r.par || 0) + 1 : 0), w ?? 17, h, { pots: pots ?? 0, sd: dx });
  return { sto, roofTop, lits, M }; }

// ---- ropes, lines, cloth ----------------------------------------------------------------------------------------------------------------------------------------
export function rope(T, x0, y0, x1, y1, sag = 5, c = Rp[3], th = 1) { const n = Math.max(1, Math.abs(x1 - x0)); for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + 4 * sag * t * (1 - t); for (let j = 0; j < th; j++) T.px(Math.round(x), Math.round(y) + j, c); } }
// a flat sheet hung from a line by its top edge: w x h, folds in two tones, hem straight
export function sheet(T, x, y, w, h, R = Gm, t = 1.5, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const fold = (i + (o.f ?? 0)) % 9 < 2 ? -0.8 : i === w - 1 ? 0.5 : 0; T.px(x + i, y + j, at(R, t + fold + (j === 0 ? -0.5 : 0) + (j >= h - 2 ? -0.3 : 0))); } }
export function shirt(T, x, y, R = Gm, t = 1.3) { for (let j = 0; j < 20; j++) { const sl = j < 8 ? 4 : 0; for (let i = -sl; i < 12 + sl; i++) { const body = i >= 0 && i < 12; T.px(x + i, y + j, at(R, t + (i === 11 || i === 11 + sl ? 0.4 : 0) - (j > 17 ? 0.4 : 0))); } } T.rect(x + 4, y, 4, 2, at(R, t - 1)); }
export function ladder(T, x, y0, y1, w = 12, F = FAM.silv) { post(T, x, y0, y1, 3, F); post(T, x + w - 3, y0, y1, 3, F); for (let y = y0 + 5; y < y1 - 2; y += 10) T.rect(x + 3, y, w - 6, 2, F[3]); }
export function barrel(T, cx, yb, w = 30, h = 34, o = {}) { const x0 = Math.round(cx - w / 2); for (let j = 0; j < h; j++) { const bulge = Math.round(Math.sin((j + 0.5) / h * Math.PI) * 1.5), xs = x0 - bulge, xe = x0 + w + bulge; for (let x = xs; x < xe; x++) { const r = (x - xs) / (xe - xs); T.px(x, yb - 1 - j, x === xs ? Bk[0] : x === xe - 1 ? Bk[4] : r > 0.8 ? Bk[4] : (x - xs) % 5 === 0 ? Bk[1] : Bk[3]); } }
  for (const hy of [4, h - 5]) T.rect(x0 - 1, yb - hy - 2, w + 2, 2, Ir[3]); T.hline(x0, x0 + w - 1, yb - h, Bk[4]); if (o.top !== false) { T.rect(x0 + 1, yb - h - 2, w - 2, 3, Bk[2]); T.hline(x0 + 1, x0 + w - 2, yb - h - 2, Bk[4]); } }
export function crate(T, x0, yb, w = 28, h = 26) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = i < 2 || i >= w - 2 || j < 2 || j >= h - 2; T.px(x0 + i, yb - 1 - j, e ? (i >= w - 2 || j >= h - 2 ? Wd[1] : Wd[3]) : (i % 7 === 0 ? Wd[1] : Wd[2])); } T.hline(x0, x0 + w - 1, yb - h, Wd[4]); for (let i = 3; i < w - 3; i++) { T.px(x0 + i, yb - 1 - Math.round((h - 1) * (i - 3) / (w - 7)), Wd[1]); } T.vline(x0 + w - 1, yb - h, yb - 1, Wd[1]); }
export function sack(T, cx, yb, w = 22, h = 24, R = Rg) { const x0 = Math.round(cx - w / 2); for (let j = 0; j < h; j++) { const q = j / h, ww = Math.round(w * (j < 5 ? 0.45 + q * 1.1 : 1 - Math.max(0, q - 0.8) * 0.8)), xs = x0 + ((w - ww) >> 1); for (let i = 0; i < ww; i++) T.px(xs + i, yb - 1 - (h - 1 - j), i === ww - 1 ? at(R, 3) : i < 2 ? at(R, 1) : at(R, 2)); } T.hline(x0 + (w >> 1) - 4, x0 + (w >> 1) + 3, yb - h + 4, at(R, 0)); }
// a small grey pigeon (6 to 8 px), never black
export function pigeon(T, x, y, dir = 1) { const b = Sh[3], wg = Sh[2], hd = Sh[4]; T.rect(x, y - 3, 6, 3, b); T.rect(x + (dir > 0 ? 1 : 2), y - 3, 3, 2, wg); T.rect(x + (dir > 0 ? 5 : -1), y - 5, 2, 2, hd); T.px(x + (dir > 0 ? 7 : -2), y - 4, Wd[3]); T.px(x + (dir > 0 ? -1 : 6), y - 2, wg); T.px(x + 2, y, Wd[2]); T.px(x + 4, y, Wd[2]); }

// ---- final edge: moon rim on tops and right edges, a tinted-dark outline on left and under edges, and a darker foot -------------------------------------------------------
export function edge(T, o = {}) { const rim = o.rim ?? St[5], dk = o.dk ?? Dp[0], c = Img.from(T);
  for (let y = 0; y < T.h; y++) for (let x = 0; x < T.w; x++) { if (!(c.d[y * T.w + x] >>> 24)) continue; const up = c.a(x, y - 1), rt = c.a(x + 1, y), lf = c.a(x - 1, y), dn = c.a(x, y + 1);
    if (!up && y > 0) T.px(x, y, rim); else if (!rt && x < T.w - 1) T.px(x, y, rim === St[5] ? St[4] : rim); else if (!lf && x > 0) T.px(x, y, dk); else if (!dn && y < T.h - 1) T.px(x, y, dk); } }
export function foot(T, yb, x0, x1) { for (let x = x0; x < x1; x++) { if (T.a(x, yb - 1)) { T.px(x, yb - 1, Bk[0]); if (T.a(x, yb - 2) && (x >> 1) % 5 !== 0) T.px(x, yb - 2, Bk[1]); } } }
// gutter mud: a lane edge under a piece, 2 px puddle sheens (never at the doorway)
export function mud(T, x0, x1, yb, h = 4, sd = 1) { for (let x = x0; x < x1; x++) for (let j = 0; j < h; j++) T.px(x, yb - h + j, j === 0 ? Ea[3] : Ea[2 - (j > 2 ? 1 : 0)]); for (let n = 0; n < (x1 - x0) / 40; n++) { const px = x0 + 4 + Math.floor(hash(n, sd, 3) * (x1 - x0 - 16)); T.hline(px, px + 5 + (n % 3) * 2, yb - 2, Ir[3]); } }
export const mk = (w, h, fn) => { const T = new Cv(w, h); fn(T, w, h); return T; };
// measure a doorway by its painted pixels: the dark run up from the foot at the door's centre and across at 8 px up
export function measureDoor(T, d) { const dark = (c) => c === Dp[0] || c === Dp[1]; let up = 0; while (dark(T.get(d.cx - 1, d.yb - 1 - up))) up++; let l = 0, r = 0; while (dark(T.get(d.cx - 1 - l, d.yb - 8))) l++; while (dark(T.get(d.cx + r, d.yb - 8))) r++; return { h: up, w: l + r }; }

// ---- structures at Straker's scale ---------------------------------------------------------------------------------------------------------------------------------
// a lashed pole: a round pole 4 wide, lit on the right, with a rope lashing (3 wraps) at `y` if given
export const pole = (T, x, y0, y1, F = FAM.drift, w = 4) => { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) T.px(x + i, y, i === 0 ? F[0] : i === w - 1 ? F[3] : F[2]); };
export const lash = (T, x, y, w = 6) => { for (let j = 0; j < 4; j++) T.hline(x - 1, x + w, y + j, j % 2 ? Rp[2] : Rp[3]); };
// an outside stair flight seen side-on from its foot (x0, y0) to its top (x1, y1): risers 16, treads 3 thick on a stringer 8 thick; lashed posts every 3 steps and a hand rope at 34
export function stairRun(T, x0, y0, x1, y1, F = FAM.fresh, o = {}) { const rise = 16, n = Math.max(1, Math.round(Math.abs(y0 - y1) / rise)), dx = (x1 - x0) / n, dy = (y1 - y0) / n, dir = Math.sign(dx) || 1, aw = Math.abs(dx);
  const sy = (x) => y0 + (y1 - y0) * ((x - x0) / (x1 - x0));
  for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) { const y = Math.round(sy(x)) + 4; for (let j = 0; j < 6; j++) T.px(x, y + j, j === 0 ? F[3] : j === 5 ? F[0] : F[2]); } // the stringer: a timber board under the treads
  for (let i = 0; i < n; i++) { const xs = Math.round(x0 + dx * i), ys = Math.round(y0 + dy * (i + 1)); for (let j = -1; j < aw + 1; j++) { const xx = dir > 0 ? xs + j : xs - j; T.px(xx, ys, F[3]); T.px(xx, ys + 1, F[3]); T.px(xx, ys + 2, F[2]); T.px(xx, ys + 3, F[0]); T.px(xx, ys + 4, Dp[0]); } T.vline(dir > 0 ? xs + aw : xs - aw, ys + 3, ys + 4, F[0]);
    if (i % 2 === 0) for (let j = 0; j < 7; j++) { T.px(xs + dir * (aw / 2 | 0) + j * dir * 0, ys + 10 + j, F[1]); } }
  for (let i = 0; i <= n; i += 3) { const xs = Math.round(x0 + dx * i), ys = Math.round(y0 + dy * i); for (let j = 0; j < 8; j++) { T.px(xs - dir * j, ys + 9 + j, F[2]); T.px(xs - dir * j, ys + 10 + j, F[0]); } } // brackets down to the wall
  if (o.rail !== false) { const pts = []; for (let i = 0; i <= n; i += (o.every ?? 3)) pts.push(i); if (pts[pts.length - 1] !== n) pts.push(n); for (const i of pts) { const xs = Math.round(x0 + dx * i), ys = Math.round(y0 + dy * i); pole(T, xs - 1, ys - 36, ys + (i === 0 ? 0 : 3), o.pf || FAM.drift, 3); }
    for (let k = 0; k <= n * aw; k++) { const t = k / (n * aw), xx = Math.round(x0 + (x1 - x0) * t), yy = Math.round(y0 + (y1 - y0) * t - 34); T.px(xx, yy, Rp[3]); T.px(xx, yy + 1, Rp[3]); } } }
// a landing or gallery deck: 9 thick (a plank and the joist under it) from xl to xr at floor level y, brackets under it; rails optional (kind 'plank' | 'rope')
export function deck(T, xl, xr, y, F = FAM.silv, o = {}) { beam(T, xl, y, xr, y + 4, F, { t: 3 }); beam(T, xl + 2, y + 4, xr - 2, y + 8, F, { t: 1, noend: true }); for (let x = xl + 10; x < xr - 14; x += o.every ?? 44) for (let j = 0; j < 12; j++) { T.px(x + j, y + 8 + j, F[1]); T.px(x + j + 1, y + 8 + j, F[2]); }
  if (o.rail) { const ry = y - 34, a = o.rail === 'rope' ? 0 : 1; for (let x = xl + 1; x <= xr - 4; x += o.post ?? 34) pole(T, x, ry, y, FAM.drift, 4); if (o.rail === 'rope') { for (const q of [ry + 2, ry + 15]) { rope(T, xl + 2, q, xr - 2, q, 0, Rp[3], 2); } } else { beam(T, xl, ry, xr, ry + 5, F, { t: 2 }); beam(T, xl, ry + 15, xr, ry + 19, F, { t: 1 }); } } }
// pigeon holes: a row of n round holes 7 wide (a dark disc with a lit rim above), landing board under the row
export function holes(T, x0, y, n, gap = 12, w = 7) { for (let i = 0; i < n; i++) { const x = x0 + i * gap; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) { const dx = k - (w - 1) / 2, dy = j - (w - 1) / 2; if (dx * dx + dy * dy <= (w / 2) * (w / 2) + 0.6) T.px(x + k, y + j, Dp[0]); } T.hline(x + 1, x + w - 2, y - 1, FAM.silv[3]); } }
export const ledge = (T, x0, x1, y, F = FAM.silv) => { T.rect(x0, y, x1 - x0, 4, F[2]); T.hline(x0, x1 - 1, y, F[3]); T.hline(x0, x1 - 1, y + 3, F[0]); for (let x = x0 + 6; x < x1 - 8; x += 24) { T.vline(x, y + 4, y + 7, F[1]); T.vline(x + 1, y + 4, y + 7, F[0]); } };
// a stovepipe: iron 6 wide with a bend and a cap
export const flue = (T, x, y0, y1) => { for (let y = y0; y < y1; y++) for (let i = 0; i < 6; i++) T.px(x + i, y, i === 0 ? Ir[1] : i > 3 ? Ir[4] : Ir[3]); T.rect(x - 2, y0 - 3, 10, 3, Ir[3]); T.hline(x - 2, x + 7, y0 - 3, Ir[4]); for (let y = y0 + 10; y < y1 - 3; y += 14) T.rect(x - 1, y, 8, 2, Ir[4]); };
// downpipe 6 wide on straps, with a shoe at the foot
export const downpipe = (T, x, y0, y1) => { for (let y = y0; y < y1; y++) for (let i = 0; i < 6; i++) T.px(x + i, y, i === 0 ? Ir[1] : i > 3 ? Ir[4] : Ir[3]); for (let y = y0 + 12; y < y1 - 4; y += 24) T.rect(x - 1, y, 8, 2, Ir[4]); T.rect(x - 2, y0 - 2, 10, 4, Ir[3]); T.rect(x - 3, y1 - 5, 10, 5, Ir[2]); T.hline(x - 3, x + 6, y1 - 5, Ir[4]); };

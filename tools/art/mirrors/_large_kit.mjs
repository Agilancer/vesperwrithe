// The Gallery of Mirrors' showpiece kit (the LARGE builder's helpers for its lg_ and ex_ pieces; the other builders keep their own kits).
// The look (docs/briefs/art-mirrors.md): SILVER, BLACK and GLASS. Silvered glass foxed and clouded with age, cracked in stars; frames in
// silver leaf (never gilt) over a wooden core, gone grey-black in the hollows and rubbed through to the bole where hands went; black
// lacquer; black crape for a death nobody mourned; cold candle flames. A mirror never shows him and never a bright copy: it shows a DIM,
// INVERTED, COOLER ghost of the room (a darker band, a window and its bars flipped, the floor's edge), thin diagonal glints of moon on
// its face, foxing in clusters at its edges.
// Materials, each its own composite ramp, dark to light (luma in the comment; a body sits mid-ramp, the top step only on lit arrises):
//   SV  silver leaf      deep / helm / iron / steel                                     10 27 50 69 83 122 147 207
//   LQ  black lacquer    deep / hero iron, a cold specular at the top                    10 17 27 33 39 55 75 122
//   GL  mirror glass     deep / glass / sky / mist / stone, grey-blue, night blue deep   10 18 26 34 55 83 88 104 (glints MO, HP.steel)
//   CR  crape            deep / hair, violet-black and matte                             10 14 27 31 39 53
//   BL  bole             the red-grey clay under the leaf, seen where it is rubbed        27 46 54
//   ST  stone (the bridge), WD and BK wood (workshop deal, old dark oak), I iron, VV velvet (glassV), WX wax, FL flame, SK smoked glass
// One light from the UPPER RIGHT (the moon through tall windows): tops +2, right faces +1, left faces and feet -1, hard bands. Outline
// ink E.deep[0], selective. Texture in 2..4 px clusters placed where its cause is, never single-pixel noise. Master ramps only.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp } from '../deco/_brush.mjs';
import { vnoise } from '../px.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp, vnoise };

export const SV = [E.deep[0], Z.helm[0], Z.helm[1], E.iron[3], Z.helm[2], Z.helm[3], HP.steel[2], HP.steel[3]];
export const LQ = [E.deep[0], E.deep[1], E.deep[2], HP.iron[1], E.deep[3], E.deep[4], E.deep[5], Z.helm[3]];
export const GL = [E.deep[0], E.glass[0], E.sky[3], E.mist[0], E.mist[1], E.stone[4], E.mist[2], E.glass[3]];
export const CR = [E.deep[0], Z.hair[0], E.deep[2], Z.hair[1], E.deep[3], Z.hair[2]];
export const BL = [Z.helm[0], Z.gambeson[0], E.hall[3]];
export const ST = E.stone, WD = E.wood, BK = E.bark, I = E.iron, VV = E.glassV, WX = E.wax, FL = E.flame, SK = E.sky, MO = E.moon, MI = E.mist,
  DP = E.deep, GV = E.glass, IC = E.ice, MB = E.marble, HI = HP.iron, STL = HP.steel, FX = Z.helm, DT = Z.dirt, RB = Z.ragB;
export const OL = E.deep[0];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------------------------------------------------------------- items
// a piece: fn(img) paints (keep 1 px free round it for the outline; a floor piece's foot is its last opaque row) and may return flame points
export function mk(w, h, fn, o = {}) { const img = new Img(w, h); const r = fn(img); if (o.ol !== false) outline(img, OL, o); if (o.after) o.after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const lg = (k, title, at, paint, extra = {}) => ({ k, title, at, ...extra, paint });

// ---------------------------------------------------------------- pixels
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const on = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const clr = (img, x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, 0); };
export const stamp = (img, rows, pal, x, y) => { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch !== '.' && ch !== ' ' && pal[ch] !== undefined) img.px(x + i, y + j, pal[ch]); } }); return img; };
// a lit block: top +hi, east +rt, foot -lo, west -lf
export function box(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1 && w > 1) t += o.rt ?? 1; if (j === h - 1 && h > 1) t -= o.lo ?? 1; else if (i === 0 && w > 2) t -= o.lf ?? 1; img.px(x + i, y + j, idx(R, t)); } return img; }
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export function shape(img, fn, parts, dx = 0, dy = 0) { const sh = new Shape(img.w, img.h); fn(sh); render(img, sh, parts, dx, dy); return sh; }
// step a painted pixel along its own ramp (ramps listed first win where two share a colour)
const RAMPS = [GL, SV, LQ, CR, BL, ST, WD, BK, I, VV, SK, MB, DP, MI, FX, DT, RB, HI, STL, WX, IC], LOOK = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export const step = (c, d) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : c; };
export function shade(img, x, y, w, h, d = -1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; img.px(X, Y, step(img.get(X, Y), d)); } }
export const layer = (w, h) => new Img(w, h);

// ---------------------------------------------------------------- masks
// an arched-top rect: x..x+w, y..y+h, the head a segment rising `rise` px over its springing (0: square)
export const archMask = (x, y, w, h, rise = 0, kind = 'seg') => (X, Y) => { if (X < x || X >= x + w || Y < y || Y >= y + h) return false; if (!rise) return true;
  const u = (X + 0.5 - x) / w * 2 - 1, top = kind === 'round' ? y + rise - Math.sqrt(Math.max(0, 1 - u * u)) * rise : y + rise * (u * u); return Y + 0.5 >= top; };
// the same, grown or shrunk by d px all round (a frame's sight edge from its outer edge)
export const inset = (x, y, w, h, rise, d, kind) => archMask(x + d, y + d, w - 2 * d, h - 2 * d, rise ? Math.max(1, rise - d * 0.4) : 0, kind);

// ---------------------------------------------------------------- moulded frames on a distance field
// mould(img, mask, prof, R, b): every pixel inside `mask` within prof.length px of its edge is a ring of the moulding, from the outside
// in. prof[k] = [off, n]: off the ring's tone, n its slope (+1 faces outward: lit on the top and the right; -1 faces inward: lit on the
// bottom and the left; 0 flat to us). The nearest edge gives each pixel its facing, so rectangles meet in clean mitres and arched heads
// turn their light round the curve. o.wear(X, Y, k, f) may return a tone change (tarnish in a hollow, a rub to the bole); o.R2 a
// second ramp per ring (prof[k][2] true: paint that ring in o.R2, e.g. the glass-bead of a Venetian frame).
const LX = 0.6, LY = -0.8;
export function mould(img, mask, bbox, prof, R, b, o = {}) { const [x0, y0, w, h] = bbox, t = prof.length, out = [];
  const inside = (X, Y) => mask(X, Y);
  for (let Y = y0; Y < y0 + h; Y++) for (let X = x0; X < x0 + w; X++) { if (!inside(X, Y)) continue;
    let best = 99, nx = 0, ny = 0;
    for (let dy = -t - 1; dy <= t + 1; dy++) for (let dx = -t - 1; dx <= t + 1; dx++) { if (inside(X + dx, Y + dy)) continue; const d = Math.hypot(dx, dy); if (d < best - 1e-6 || (Math.abs(d - best) < 1e-6 && (dy < ny || (dy === ny && dx > nx)))) { best = d; nx = dx; ny = dy; } }
    const k = Math.round(best) - 1; if (k >= t || k < 0) continue;
    const L = Math.hypot(nx, ny) || 1, dot = (nx * LX + ny * LY) / L, [off, n, alt] = prof[k];
    let f = 0; if (n > 0) f = dot > 0.45 ? 2 : dot > 0.05 ? 1 : dot < -0.45 ? -1 : 0; else if (n < 0) f = -dot > 0.45 ? 2 : -dot > 0.05 ? 1 : dot > 0.45 ? -1 : 0; else f = 0;
    if (n < 0 && f === 2) f = 1;                                                                // an inward face is shaded by the moulding over it
    let tone = b + off + f; if (o.wear) tone += o.wear(X, Y, k, f, nx / L, ny / L) || 0;
    img.px(X, Y, idx(alt && o.R2 ? o.R2 : R, tone)); out.push([X, Y, k]); }
  return out; }
// profiles, outside in. A silver-leaf frame: a lit outer arris, a cavetto (hollow) where tarnish sits, a bead, a flat frieze, an ogee
// sight moulding dropping to the rebate's dark
export const PROF = {
  silver: [[0, 1], [1, 1], [-2, 0], [-1, -1], [1, 1], [2, 1], [0, 0], [0, 0], [1, 1], [-1, -1], [-3, 0]],
  slim: [[0, 1], [1, 1], [-2, 0], [1, 1], [0, 0], [-1, -1], [-3, 0]],
  lacquer: [[1, 1], [0, 1], [0, 0], [0, 0], [-1, -1]],
  bead: [[0, 1], [1, 1], [-1, -1], [-3, 0]],
};
// tarnish: silver leaf goes grey-black in patches where the air sat on it longest (low on the frame, in its hollows): a few large soft-edged
// patches a step down (low-frequency noise, so they come as clusters, never as a speckle), and the leaf rubbed through to the bole at
// the places hands go (o.rub: [[x, y, r], ...])
export const tarnish = (seed = 1, o = {}) => (X, Y, k, f) => { let t = 0; const n = vnoise(X / 5, Y / 5, seed) * 0.65 + vnoise(X / 2.5, Y / 2.5, seed + 3) * 0.35;
  if (n > (o.lim ?? 0.66) && f <= 1) t -= 1; for (const [rx, ry, rr] of o.rub || []) if (Math.hypot(X - rx, Y - ry) < rr && k < 3) t -= 2; return t; };

// ---------------------------------------------------------------- mirror glass with the room's ghost in it
// glass(img, mask, bbox, o): the glass inside the sight edge. Rows, top down: the reflected cornice (a darker band, a pale line), the far
// wall of the gallery at GL 3 with reflected pilasters (darker bands; the room flipped), a reflected window (an arched opening, its panes a
// cool GL 5..6, bars dark) or none, the reflected floor (a dark band, its lit edge one row), a contact shadow under the top rail and to
// the left of the right rail (the light is upper right), then moon glints (thin diagonals) and foxing at the edges.
//   o.floor (0..1) where the reflected floor begins; o.win [u, v, w, h] the window (fractions) or null; o.pil [u, ...] pilasters;
//   o.glints [[u, v, len], ...]; o.fox 0..1; o.seed; o.dim (step everything down: a mirror in shade); o.cornice false for none
export function glass(img, mask, bbox, o = {}) { const [x0, y0, w, h] = bbox, seed = o.seed ?? 3, d = o.dim ?? 0, fl = o.floor ?? 0.8, cor = o.cornice ?? 0.1;
  const win = o.win === undefined ? [0.18, 0.16, 0.3, 0.46] : o.win, pil = o.pil || [0.62, 0.9];
  const inGlass = (X, Y) => mask(X, Y);
  let top = y0; for (let Y = y0; Y < y0 + h; Y++) { let any = false; for (let X = x0; X < x0 + w; X++) if (inGlass(X, Y)) { any = true; break; } if (any) { top = Y; break; } }
  let bot = y0 + h - 1; for (let Y = y0 + h - 1; Y >= y0; Y--) { let any = false; for (let X = x0; X < x0 + w; X++) if (inGlass(X, Y)) { any = true; break; } if (any) { bot = Y; break; } }
  const gh = bot - top + 1, fy = top + Math.round(gh * fl), cy0 = top + Math.round(gh * cor);
  for (let Y = top; Y <= bot; Y++) for (let X = x0; X < x0 + w; X++) { if (!inGlass(X, Y)) continue; const u = (X - x0 + 0.5) / w, v = (Y - top + 0.5) / gh;
    let t = 3;                                                                                   // the far wall
    if (cor && Y < cy0) t = 2; else if (cor && Y === cy0) t = 4;                                  // the cornice and its lit line
    for (const p of pil) { const px = x0 + Math.round(p * w); if (X >= px && X < px + Math.max(2, Math.round(w * 0.07)) && Y > cy0 && Y < fy) t = 2; }
    if (win) { const wx = x0 + Math.round(win[0] * w), wy = top + Math.round(win[1] * gh), ww = Math.max(4, Math.round(win[2] * w)), wh = Math.max(6, Math.round(win[3] * gh));
      const uu = (X + 0.5 - wx) / ww * 2 - 1, head = wy + ww * 0.5 * (1 - Math.sqrt(Math.max(0, 1 - uu * uu)));
      if (X >= wx && X < wx + ww && Y + 0.5 >= head && Y < wy + wh) { const mx = X - wx === Math.floor(ww / 2), my = (Y - wy) % Math.max(5, Math.round(wh / 4)) === 0 && Y > wy + 2;
        t = mx || my ? 3 : (X - wx) > ww * 0.55 ? 4 : 6; if (X === wx || X === wx + ww - 1) t = 3; if (Y === wy + wh - 1) t = 4; } }
    if (Y >= fy) t = Y === fy ? 4 : Y === fy + 1 ? 2 : 1;                                       // the reflected floor: its lit edge, then dark
    img.px(X, Y, idx(GL, t - d)); }
  // the contact shadow of the frame on the glass: under the top rail and left of the right rail
  for (let Y = top; Y <= bot; Y++) for (let X = x0; X < x0 + w; X++) { if (!inGlass(X, Y)) continue;
    const upEdge = !inGlass(X, Y - 1) || !inGlass(X, Y - 2), rtEdge = !inGlass(X + 1, Y) || !inGlass(X + 2, Y); if (upEdge || rtEdge) img.px(X, Y, step(step(img.get(X, Y), -1), upEdge && rtEdge ? -1 : 0)); }
  // moon glints: thin diagonals rising to the right, a short bright core in a longer pale stroke, in pairs
  for (const [gu, gv, len] of o.glints || [[0.7, 0.3, 0.3]]) { const gx = x0 + Math.round(gu * w), gy = top + Math.round(gv * gh), L = Math.max(4, Math.round(len * Math.min(w, gh)));
    for (const [ox, lw, core] of [[0, L, true], [3, Math.round(L * 0.55), false]]) for (let k = 0; k < lw; k++) { const X = gx + ox + k - (lw >> 1), Y = gy + (lw >> 1) - k; if (!inGlass(X, Y) || Y >= fy) continue;
      const mid = Math.abs(k - lw / 2) < lw * 0.22; img.px(X, Y, core && mid ? STL[3] : core ? MO[0] : GL[6]); } }
  if (o.fox !== 0) fox(img, inGlass, x0, top, w, gh, { n: o.fox ?? 0.5, seed });
  return { top, bot, fy }; }
// foxing: grey-brown blooms of lost silver at the glass's edges and corners, each a cluster of 2..3 px spots round a darker core
export function fox(img, inside, x0, y0, w, h, o = {}) { const n = Math.round((w + h) * 0.12 * (o.n ?? 0.5)), seed = o.seed ?? 3;
  for (let k = 0; k < n; k++) { const side = H(k, seed, 1), along = H(k, seed, 2), dep = Math.pow(H(k, seed, 3), 2) * 5; let cx, cy;
    if (side < 0.32) { cx = x0 + dep; cy = y0 + along * h; } else if (side < 0.5) { cx = x0 + w - 1 - dep; cy = y0 + along * h; } else if (side < 0.82) { cx = x0 + along * w; cy = y0 + h - 1 - dep; } else { cx = x0 + along * w; cy = y0 + dep; }
    if (H(k, seed, 9) < 0.35) { const c = H(k, seed, 8) < 0.5; cx = c ? x0 + 2 + dep : x0 + w - 3 - dep; cy = H(k, seed, 7) < 0.6 ? y0 + h - 3 - dep : y0 + 2 + dep; }
    const m = 2 + Math.floor(H(k, seed, 4) * 3);
    for (let q = 0; q < m; q++) { const bx0 = Math.round(cx + (H(k, q, seed + 11) - 0.5) * 5), by0 = Math.round(cy + (H(k, q, seed + 12) - 0.5) * 4), bw = 2 + (H(k, q, seed + 13) > 0.6 ? 1 : 0), bh = 1 + (H(k, q, seed + 14) > 0.4 ? 1 : 0);
      for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) { const X = bx0 + i, Y = by0 + j; if (inside(X, Y)) img.px(X, Y, q === 0 && i === 0 && j === bh - 1 ? FX[0] : (i === bw - 1 && j === 0 && q === m - 1) ? FX[2] : FX[1]); } } } }
// a crack star in glass: rays from (cx, cy) of r px, each a jagged dark line lit on its upper-right lip, ring cracks joining some rays,
// the shards between a few rays offset by a step (o.shift), a crushed white-grey heart. Only paints where `inside` (or anywhere: o.free).
export function crackStar(img, cx, cy, r, o = {}) { const seed = o.seed ?? 5, n = o.rays ?? 7, inside = o.inside || (() => true), ok = (X, Y) => (o.free || img.a(X, Y)) && inside(X, Y), rays = [];
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + (H(k, seed, 1) - 0.5) * 0.7, L = r * (0.45 + H(k, seed, 2) * 0.6); rays.push([a, L]); }
  if (o.shift) for (let k = 0; k < n; k++) { if (H(k, seed, 6) > 0.45) continue; const [a0] = rays[k], [a1] = rays[(k + 1) % n], L = Math.min(rays[k][1], rays[(k + 1) % n][1]) * 0.85;
    for (let Y = Math.floor(cy - L); Y <= cy + L; Y++) for (let X = Math.floor(cx - L); X <= cx + L; X++) { const dx = X + 0.5 - cx, dy = Y + 0.5 - cy, dd = Math.hypot(dx, dy); if (dd < 2.5 || dd > L || !ok(X, Y)) continue;
      let a = Math.atan2(dy, dx); while (a < a0) a += Math.PI * 2; let b1 = a1; while (b1 < a0) b1 += Math.PI * 2; if (a < b1) img.px(X, Y, step(img.get(X, Y), H(k, seed, 7) > 0.5 ? 1 : -1)); } }
  const seg = (xa, ya, xb, yb, lit) => { const m = Math.max(1, Math.ceil(Math.hypot(xb - xa, yb - ya))); for (let s = 0; s <= m; s++) { const X = Math.round(lerp(xa, xb, s / m)), Y = Math.round(lerp(ya, yb, s / m)); if (!ok(X, Y)) continue; img.px(X, Y, o.dark ?? GL[0]); if (lit && ok(X + 1, Y - 1) && H(X, Y, seed) > 0.35) img.px(X + 1, Y - 1, o.lit ?? MO[0]); } };
  const ends = [];
  for (const [k, [a, L]] of rays.entries()) { let px = cx, py = cy, steps = 3 + Math.floor(L / 5); const pts = [[px, py]];
    for (let s = 1; s <= steps; s++) { const t = s / steps, jx = (H(k, s, seed + 3) - 0.5) * 2.2 * (s < steps ? 1 : 0), jy = (H(k, s, seed + 4) - 0.5) * 2.2 * (s < steps ? 1 : 0), nx = cx + Math.cos(a) * L * t + jx, ny = cy + Math.sin(a) * L * t + jy;
      const lit = Math.cos(a) * LX + Math.sin(a) * LY; seg(px, py, nx, ny, Math.abs(lit) < 0.85); pts.push([nx, ny]); px = nx; py = ny; }
    ends.push(pts); if (H(k, seed, 5) > 0.55) { const [bx0, by0] = pts[Math.floor(pts.length / 2)], ba0 = a + (H(k, seed, 8) > 0.5 ? 0.6 : -0.6); seg(bx0, by0, bx0 + Math.cos(ba0) * L * 0.35, by0 + Math.sin(ba0) * L * 0.35, false); } }
  for (const fr of o.rings ?? [0.38, 0.72]) for (let k = 0; k < n; k++) { if (H(k, seed + Math.round(fr * 10), 9) > 0.62) continue; const A = ends[k], B = ends[(k + 1) % n], ia = Math.min(A.length - 1, Math.round(fr * (A.length - 1))), ib = Math.min(B.length - 1, Math.round(fr * (B.length - 1)));
    if (Math.hypot(A[ia][0] - cx, A[ia][1] - cy) > 3) seg(A[ia][0], A[ia][1], B[ib][0], B[ib][1], false); }
  // the heart: glass crushed white-grey round a dark pit
  if (o.heart !== false) { stamp(img, ['.ab.', 'acda', 'bdcb', '.ba.'].map((r) => r), { a: MO[0], b: GL[6], c: GL[0], d: FX[2] }, Math.round(cx) - 2, Math.round(cy) - 2); }
  return ends; }
// a straight running crack through glass (a stress crack from a corner), jagged, with a lit lip; returns its end
export function runCrack(img, x, y, dx, dy, n, o = {}) { let X = x, Y = y; const seed = o.seed ?? 4, ok = (a, b) => (o.free || img.a(a, b)) && (!o.inside || o.inside(a, b));
  for (let k = 0; k < n; k++) { const RX = Math.round(X), RY = Math.round(Y); if (!ok(RX, RY)) break; img.px(RX, RY, o.dark ?? GL[0]); if (ok(RX + 1, RY - 1) && H(k, seed, 3) > 0.4) img.px(RX + 1, RY - 1, o.lit ?? MO[0]);
    X += dx + (H(k, seed, 1) - 0.5) * 1.3; Y += dy + (H(k, seed, 2) - 0.5) * 1.3; } return [Math.round(X), Math.round(Y)]; }

// ---------------------------------------------------------------- black lacquer
// a lacquered panel: a near-black body, the top arris lit, a cold reflected band (the window, flipped) slanting down the face, the
// right arris a step up, craquelure (fine broken lines in the old lacquer) in a few places
export function lacquer(img, x, y, w, h, o = {}) { const b = o.b ?? 2, seed = o.seed ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; const band = ((i + j * (o.slant ?? 0.35) + (o.band ?? 0)) % (o.period ?? 40));
    if (band < (o.bw ?? 4)) t += 2; else if (band < (o.bw ?? 4) + 2) t += 1;
    if (j === 0) t = b + 3; else if (j === 1 && h > 4) t = b + 1; if (i === w - 1 && j > 0) t += 1; if (i === 0) t -= 1; if (j === h - 1 && h > 2) t -= 1;
    img.px(x + i, y + j, idx(LQ, t)); }
  if (o.craq !== false) { const n = Math.round(w * h / 260); for (let k = 0; k < n; k++) { let X = x + 2 + Math.floor(H(k, seed, 1) * (w - 4)), Y = y + 3 + Math.floor(H(k, seed, 2) * (h - 5)); const L = 3 + Math.floor(H(k, seed, 3) * 5), dir = H(k, seed, 4) > 0.5 ? 1 : -1;
    for (let s = 0; s < L; s++) { if (X <= x || X >= x + w - 1 || Y <= y + 1 || Y >= y + h - 1) break; img.px(X, Y, LQ[0]); if (H(k, s, seed) > 0.5) X += dir; else Y += 1; } } }
  return img; }

// ---------------------------------------------------------------- cloth (crape and velvet)
// a hanging of cloth from a top line: tops[] are the x positions where folds are gathered on the top edge (y0) and hem(x) the y of the
// bottom edge; between gathers the cloth sags in a swag. Folds run down from each gather and spread, each a lit crest on its right
// (the light is upper right), a mid face, a dark trough. R the ramp, b the body tone. o.inside(X, Y) masks it (a veil over a frame).
export function hang(img, x0, x1, y0, hem, R, b, o = {}) { const P = o.pitch ?? 7, seed = o.seed ?? 2;
  for (let X = x0; X <= x1; X++) { const hy = Math.round(hem(X)); for (let Y = y0; Y <= hy; Y++) { if (o.inside && !o.inside(X, Y)) continue; const v = (Y - y0) / Math.max(1, hy - y0);
    const wob = Math.sin((Y - y0) * 0.09 + seed) * 1.2 * v, ph = ((X - x0 + wob + H(Math.floor((X - x0 + wob) / P), 0, seed) * 2) % P + P) % P, fp = ph / P;
    let t = b; if (fp < 0.16) t = b - 2; else if (fp < 0.3) t = b - 1; else if (fp > 0.72 && fp < 0.88) t = b + 1; else if (fp >= 0.88) t = b + (v < 0.5 ? 2 : 1);
    if (Y === hy) t = Math.min(t, b) - 1; if (Y === y0) t = Math.max(t, b + 1);
    img.px(X, Y, idx(R, t)); } }
  return img; }

// ---------------------------------------------------------------- candles, cups, crystal
// a silver nozzle (the cup a candle stands in) on a drip pan, centred on cx with its pan at y; the candle h tall above it, wax runs on
// its lit side, the wick, a small flame of four rows. Returns the flame's hot core [x, y]. o.lit false: a snuffed wick, no flame.
export function cupCandle(img, cx, y, h = 7, o = {}) { const pw = o.pan ?? 7, cw = o.cw ?? 2;
  // drip pan: a lit rim, a dark underside
  for (let i = 0; i < pw; i++) { const X = cx - (pw >> 1) + i; img.px(X, y, i === pw - 1 ? SV[7] : i > pw * 0.55 ? SV[6] : SV[5]); img.px(X, y + 1, i === 0 || i === pw - 1 ? SV[1] : SV[2]); }
  // the nozzle: a short cup over the pan
  const nx = cx - 2; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(nx + i, y - 3 + j, idx(SV, (j === 0 ? 6 : 4) + (i === 3 ? 1 : i === 0 ? -2 : 0)));
  // the candle: wax, lit on its east side, a run of wax down its lit flank
  const x0 = cx - (cw >> 1); for (let j = 0; j < h; j++) for (let i = 0; i < cw; i++) img.px(x0 + i, y - 4 - j, i === cw - 1 ? WX[1] : WX[0]);
  if (o.run !== false && h > 4) { img.px(x0 + cw, y - 5, WX[1]); img.px(x0 + cw, y - 6, WX[1]); img.px(x0 + cw, y - 4, WX[0]); }
  const wy = y - 4 - h; img.px(x0 + cw - 1, wy, idx(I, 1));
  if (o.lit === false) return null;
  // the baked flame: a hot core over the wick, an orange tongue, a red root
  const fx = x0 + cw - 1; img.px(fx, wy - 1, FL[2]); img.px(fx, wy - 2, FL[4]); img.px(fx - 1, wy - 2, FL[2]); img.px(fx, wy - 3, FL[3]); img.px(fx, wy - 4, FL[2]);
  return [fx, wy - 2]; }
// a cut-crystal drop: a pear (k 0: 2 x 4), a long prism (k 1: 2 x 6), a round button (k 2: 3 x 3), lit on the upper right
const DROPS = [['ab', 'cd', 'cb', '.c'], ['ab', 'cb', 'cd', 'cb', 'cd', '.c'], ['.b.', 'cad', '.c.']];
export function drop(img, x, y, k = 0, o = {}) { stamp(img, DROPS[k % 3], { a: o.hot ? STL[3] : MO[1], b: STL[2], c: GL[4], d: STL[1] }, x, y); return DROPS[k % 3].length; }
// a festoon of crystal beads from (x0, y0) to (x1, y1) sagging `sag` px: 2 px beads that touch, lit on the right
export function beads(img, x0, y0, x1, y1, sag = 3) { const n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 2)); for (let i = 0; i <= n; i++) { const t = i / n, X = Math.round(lerp(x0, x1, t)), Y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); img.px(X, Y, i % 2 ? STL[2] : STL[1]); if (i % 2 === 0) img.px(X, Y + 1, GL[2]); } }

// ---------------------------------------------------------------- turned work
// a turned shape about cx through prof [[y, halfWidth], ...] (top down), banded across its width; R ramp, b body
export function turned(img, cx, prof, R, b, o = {}) { const sh = new Shape(img.w, img.h); sh.turn(cx, prof, 1); render(img, sh, { 1: { R, b, mode: 'cyl', hi: o.hi ?? 1, lo: o.lo ?? 1 } }); return sh; }
// a vertical turned bar (a leg, an upright) x..x+w from y0 to y1, banded; collars [[y, h], ...] a step proud and lit
export function rod(img, x, y0, y1, w, R, b, collars = []) { for (let Y = y0; Y <= y1; Y++) for (let i = 0; i < w; i++) img.px(x + i, Y, idx(R, b + cylTone((i + 0.5) / w))); for (const [cy0, ch] of collars) for (let j = 0; j < ch; j++) for (let i = -1; i <= w; i++) img.px(x + i, cy0 + j, idx(R, b + 1 + (j === 0 ? 1 : 0) + (i === w ? 1 : i === -1 ? -1 : 0) + (j === ch - 1 ? -1 : 0))); }
// a beam or rail between two points of thickness th: lit on its upper side, a dark underside
export function rail(img, xa, ya, xb, yb, th, R, b) { const n = Math.ceil(Math.hypot(xb - xa, yb - ya) * 2); for (let s = 0; s <= n; s++) { const X = lerp(xa, xb, s / n), Y = lerp(ya, yb, s / n); for (let j = 0; j < th; j++) img.px(Math.round(X), Math.round(Y) + j, idx(R, b + (j === 0 ? 1 : j === th - 1 ? -1 : 0))); } }
// a screw head (a round silver boss with a slot), 3 x 3
export const screw = (img, x, y) => stamp(img, ['.ab', 'cad', '.cb'], { a: SV[6], b: SV[5], c: SV[3], d: SV[1] }, x, y);
// the castle's device: a small bell in silver (7 x 8), crown, waist, a flared lip and the clapper's ball
export function bell(img, cx, y, R = SV, b = 4) { stamp(img, ['...a...', '..bcd..', '..bcd..', '..bcdd.', '.bbccd.', '.bbccdd', 'bbbccdd', '...e...'], { a: idx(R, b + 1), b: idx(R, b - 1), c: idx(R, b), d: idx(R, b + 2), e: idx(R, b - 2) }, cx - 3, y); }
// a bow of crape (or ribbon): two loops either side of a knot, lit on their upper right, and two tails falling `tl` px (the right one
// shorter), cut on the slant. (cx, y) the knot's top.
export function bow(img, cx, y, tl = 14, R = CR, b = 3) { const sh = new Shape(img.w, img.h); sh.ell(cx - 4.5, y + 2, 4.2, 3, 1); sh.ell(cx + 4.5, y + 2, 4.2, 3, 2); render(img, sh, { 1: { R, b: b - 1, mode: 'ball' }, 2: { R, b, mode: 'ball' } });
  for (const [x, t] of [[cx - 5, b - 3], [cx + 4, b - 2]]) { img.px(x, y + 2, idx(R, t)); img.px(x + 1, y + 2, idx(R, t)); }                     // the loops' eyes
  for (let j = 0; j < tl; j++) { const L = cx - 2 - (j >> 3), Rr = cx + 1 + (j >> 4); img.px(L, y + 4 + j, idx(R, b - 2)); img.px(L + 1, y + 4 + j, idx(R, b - 1));
    if (j < tl - 3) { img.px(Rr, y + 4 + j, idx(R, b)); img.px(Rr + 1, y + 4 + j, idx(R, b + 1)); } }
  img.px(cx - 2 - ((tl - 1) >> 3), y + 3 + tl, 0); img.px(cx + 2 + ((tl - 4) >> 4), y + tl, 0);
  rc(img, cx - 1, y, 3, 4, idx(R, b - 1)); img.px(cx + 1, y + 1, idx(R, b + 1)); img.px(cx - 1, y + 3, idx(R, b - 3)); }
// a drape of cloth hung from anchor points (where it is held or thrown over a corner): folds RADIATE from the nearest anchor, bunched
// tight near it and spreading as they fall; each fold a dark trough, a mid face and a crest lit on its upper-right; the hem rides up and
// down with the folds. top(X) and hem(X) bound it; anchors [[x, y, k], ...] with k folds per radian.
export function drape(img, x0, x1, top, hem, anchors, R, b, o = {}) { const seed = o.seed ?? 3;
  for (let X = x0; X <= x1; X++) { const ty = Math.round(top(X)); for (let Y = ty; Y <= Math.round(hem(X)) + 2; Y++) { if (o.inside && !o.inside(X, Y)) continue;
    let best = 1e9, ph = 0; for (const [ax, ay, k, reach] of anchors) { const d = Math.hypot(X - ax, (Y - ay) * 0.7) / (reach ?? 1); if (d < best) { best = d; ph = Math.atan2(X + 0.5 - ax, Y + 0.5 - ay + 2) * (k ?? 6) + H(Math.round(ax), 0, seed) * 3; } }
    const f = ((ph / (Math.PI * 2)) % 1 + 1) % 1, hy = Math.round(hem(X) + Math.sin(f * Math.PI * 2) * 1.5); if (Y > hy) continue;
    let t = b; if (f < 0.18) t = b - 2; else if (f < 0.34) t = b - 1; else if (f > 0.7 && f < 0.86) t = b + 1; else if (f >= 0.86) t = b + 2;
    if (Y === hy) t = Math.min(t, b) - 1; if (Y === ty) t = Math.max(t, b + 1);
    img.px(X, Y, idx(R, t)); } } }

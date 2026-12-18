// The Gallery of Mirrors: kit for the WALL, CEILING and FRONT-layer scenery (parts _scenery_w / _x / _y / _z). Read-only for everyone else.
// The look (docs/briefs/art-mirrors.md): a state gallery walled in MIRRORS, left to crack: silvered glass foxed and clouded, cracked in stars;
// black LACQUER and SILVER leaf (never gilt: gold almost absent), black CRAPE for a death no one mourned, violet-black velvet, smoked glass.
// A mirror shows a DIM, COOLER ghost of the room (a darker floor band, the far wall's pilasters and a window's lancet, flipped), never the hero
// and never a bright copy; its sheen runs in THIN DIAGONAL GLINTS from the upper right. One light, upper right: tops +2, east +1, west and
// feet -1. Outline ink ENV.deep[0], selective (deco/_brush outline). Never single-pixel noise: foxing, tarnish, crinkle and chips sit in
// 2..5 px clusters where their causes are (damp behind the glass at its foot and corners, tarnish in the hollows, wear where hands go).
// THE SILVER IS HELD DOWN (a body mean of 80 or less, p90 130 or less): silver leaf's body is SV[4], lit SV[5], the crown SV[6] only on lit
// arrises; SV[7] only in a glint of two or three pixels.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp };
export const OL = E.deep[0];
// silver leaf / silver plate, tarnished: black-grey in the hollows, cold blue-grey on the lit arrises (master-ramp colours, dark to light)
export const SV = [E.deep[1], Z.helm[0], HP.steel[0], E.iron[3], HP.steel[1], Z.helm[3], HP.steel[2], HP.steel[3]];
// black lacquer: a deep body, its gloss a hard sheen line (LQ[6]) where it faces the light
export const LQ = [E.deep[0], E.deep[1], E.deep[2], E.deep[3], E.deep[4], E.deep[5], HP.steel[1]];
// mirror glass: dark slate; the ghost of the room in its middle steps; glints at the top (MG[6], MG[7] in two- and three-pixel runs)
export const MG = [E.deep[0], E.glass[0], E.mist[0], E.mist[1], E.mist[2], Z.helm[3], HP.steel[2], HP.steel[3]];
// crystal drops: cut glass, dull (never a gem to pick up): body CY[2..3], one facet CY[5] at the upper right
export const CY = [E.deep[1], E.glass[0], E.mist[0], E.mist[1], E.mist[2], Z.helm[3], HP.steel[2]];
// black crape: matte violet-black, fold crests CR[3], the lit crest CR[4] only where a fold turns to the light
export const CR = [E.deep[0], Z.hair[0], Z.hair[1], Z.hair[2], Z.shroud[1]];
export const FX = [Z.helm[1], Z.helm[2]];                     // foxing: mercury lost from behind the glass, cloudy grey blooms
export const VL = E.glassV, SK = E.sky, ST = E.stone, MB = E.marble, I = E.iron, WD = E.wood, BK = E.bark, DP = E.deep, FL = E.flame, MO = E.moon,
  MS = E.mist, GL = E.glass, PO = E.pool, HL = E.hall, LM = E.limeH, CRM = E.creamH, GD = E.gold, WX = E.wax;
export const RB = Z.ragB, RG = Z.rag, DT = Z.dirt, HR = Z.hair, SH = Z.shroud, HM = Z.helm, FB = Z.fleshB, BN = Z.bone, ST2 = HP.steel, HI = HP.iron;
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const LX = 0.6, LY = -0.8;                              // the light, upper right (screen y down)
export const frac = (v) => v - Math.floor(v);

// a prop: fn(img) paints (leave 1 px free round it for the outline) and may return flame points; after(img) paints over the outline
export function mk(w, h, fn, after, o = {}) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (after) after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, at, paint, extra = {}) => ({ k, title, at, paint, ...extra });
// a wall item whose lowest edge sits `foot` px over the floor (the engine mounts wall pieces 48 up by default; the baker crops, so the anchor carries the lift)
export function lift(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)], foot }; }
export const front = (k, title, paint) => item(k, title, 'floor', paint, { layer: 'front' });
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
const RAMPS = [SV, LQ, MG, CY, CR, FX, VL, SK, ST, MB, I, WD, BK, DP, FL, MO, MS, GL, PO, HL, LM, CRM, GD, RB, RG, DT, HR, SH, HM, FB, BN, ST2, HI, WX], LOOK = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
// one colour stepped d tones along its own ramp (d > 0 lighter)
export const step = (c, d) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : c; };
export const stepAt = (img, x, y, d) => { if (img.a(x, y)) img.px(x, y, step(img.get(x, y), d)); };
// step painted pixels in a rect d tones (negative: darker); test(x, y) may veto
export function shade(img, x, y, w, h, d = -1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; img.px(X, Y, step(img.get(X, Y), d)); } }
// a smooth value noise (0..1) for laying clusters (never thresholded at a scale under 2 px)
export function vn(x, y, s = 0) { const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  return lerp(lerp(H(xi, yi, s), H(xi + 1, yi, s), u), lerp(H(xi, yi + 1, s), H(xi + 1, yi + 1, s), u), v); }
// a cluster mask: true where a smooth field passes a threshold; lone pixels are dropped by the caller's test (use keepClusters)
export function keepClusters(m, w, h) { const o = new Uint8Array(m); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!m[y * w + x]) continue; let n = 0;
  for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + i, Y = y + j; if (X >= 0 && Y >= 0 && X < w && Y < h && m[Y * w + X]) n++; } if (n === 0) o[y * w + x] = 0; } return o; }

// ---------------------------------------------------------------- distances and the solid-shape shader
export const segD = (px, py, ax, ay, bx, by) => { const vx = bx - ax, vy = by - ay, t = clamp(((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy || 1), 0, 1); return Math.hypot(px - ax - vx * t, py - ay - vy * t); };
export const circD = (px, py, cx, cy, r) => Math.hypot(px - cx, py - cy) - r;
export const ellD = (px, py, cx, cy, rx, ry) => { const u = (px - cx) / rx, v = (py - cy) / ry, k = Math.hypot(u, v); return (k - 1) * Math.min(rx, ry); };
export const boxD = (px, py, x0, y0, x1, y1, r = 0) => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, hx = (x1 - x0) / 2 - r, hy = (y1 - y0) / 2 - r, qx = Math.abs(px - cx) - hx, qy = Math.abs(py - cy) - hy;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r; };
export const smin = (a, b, k = 1) => { const h = clamp(0.5 + 0.5 * (b - a) / k, 0, 1); return lerp(b, a, h) - k * h * (1 - h); };
// Paint every pixel where sdf(x, y) <= 0 (at pixel centres) as a rounded solid lit by the one light: hard bands from the field's gradient and the
// pixel's depth (hw: the depth at which the form is flat). The rim facing the light +1 (+2 where it faces it squarely: o.crown), the rim facing
// away -1, the rest the body b. o.tone(x, y, t, l, e) may adjust a band; o.only(x, y) may veto a pixel. Returns the count painted.
export function solid(img, sdf, R, b, o = {}) { const [x0, y0, x1, y1] = o.box || [0, 0, img.w - 1, img.h - 1], hw = o.hw ?? 2, crown = o.crown ?? 0.9, low = o.low ?? hw >= 1.5; let n = 0;
  for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(img.h - 1, Math.ceil(y1)); y++) for (let x = Math.max(0, Math.floor(x0)); x <= Math.min(img.w - 1, Math.ceil(x1)); x++) {
    const X = x + 0.5, Y = y + 0.5, d = sdf(X, Y); if (d > 0) continue; if (o.only && !o.only(x, y)) continue;
    const gx = sdf(X + 0.5, Y) - sdf(X - 0.5, Y), gy = sdf(X, Y + 0.5) - sdf(X, Y - 0.5), gl = Math.hypot(gx, gy) || 1, e = 1 - clamp(-d / hw, 0, 1), l = (gx / gl) * LX + (gy / gl) * LY;
    let t = b; if (e > 0.34 && l > 0.42) t += 1; if (e > 0.55 && l > crown) t += 1; if (low && e > 0.5 && l < -0.45) t -= 1; if (o.plateau && e <= 0.34) t += o.plateau;
    if (o.tone) t = o.tone(x, y, t, l, e) ?? t; img.px(x, y, idx(R, t)); n++; }
  return n; }
// a small lit sphere (a ball, a bead, a stud) of radius r
export function ball(img, cx, cy, r, R, b, o = {}) { return solid(img, (X, Y) => circD(X, Y, cx, cy, r), R, b, { box: [cx - r - 1, cy - r - 1, cx + r + 1, cy + r + 1], hw: Math.max(0.8, r * 0.8), crown: o.crown ?? 0.75, low: o.low ?? r > 1.6, tone: o.tone }); }
// a turned (lathe) form about the vertical line cx from y0 down: prof = [[dy, halfWidth], ...] (straight between); rounded across its width by
// cylTone, the top of every swelling lit, the underside of every overhang dark (contact shadow)
export function lathe(img, cx, y0, prof, R, b, o = {}) { const rows = []; for (let k = 0; k + 1 < prof.length; k++) { const [ya, ha] = prof[k], [yb, hb] = prof[k + 1];
    for (let y = ya; y < yb || (k === prof.length - 2 && y === yb); y++) rows[y] = yb === ya ? hb : lerp(ha, hb, (y - ya) / (yb - ya)); }
  for (let j = 0; j < rows.length; j++) { const hw = rows[j]; if (hw === undefined || hw < 0.3) continue; const xa = Math.round(cx - hw), xb = Math.round(cx + hw) - 1, up = rows[j - 1] ?? -1, dn = rows[j + 1] ?? -1;
    for (let x = xa; x <= Math.max(xa, xb); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); let t = b + cylTone(u);
      if (hw > up + 0.4) t += 1; else if (dn > hw + 0.4) t -= 1;                     // the lit top of a swelling, the shadow under an overhang
      if (o.tone) t = o.tone(x, y0 + j, t, u) ?? t; img.px(x, y0 + j, idx(R, t)); } }
  return img; }

// ---------------------------------------------------------------- mouldings (a frame's profile, lit by the side it is on)
// A rectangular moulded frame, outer box (x, y, w, h): prof lists its rings from the outside in, each [tone, facing] where facing is +1 for a
// surface that slopes OUT (on the top rail it looks up, toward the light), -1 for one that slopes IN (toward the opening), 0 for a flat facing
// us. Each rail is lit by where its slope points (top-out and bottom-in lit, top-in and bottom-out dark; east-out and west-in lit), and the
// rails meet in mitres. o.orn(x, y, side, ring, along, t) may change a tone (beads, leaves, tarnish); o.only(x, y) may veto.
export function moulding(img, x, y, w, h, prof, R, o = {}) { const N = prof.length;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const dT = j, dB = h - 1 - j, dL = i, dR = w - 1 - i, d = Math.min(dT, dB, dL, dR); if (d >= N) continue;
    const X = x + i, Y = y + j; if (o.only && !o.only(X, Y)) continue;
    const side = d === dT && dT <= dL && dT <= dR ? 'T' : d === dB && dB <= dL && dB <= dR ? 'B' : d === dR ? 'R' : 'L';
    const [b0, f] = prof[d], lit = { T: 1, R: 1, B: -1, L: -1 }[side] * f; let t = b0 + (lit > 0 ? 1 : lit < 0 ? -1 : 0);
    if (side === 'T' && f > 0 && d === 0) t += 1;                                      // the crown of the top arris
    const along = side === 'T' || side === 'B' ? i : j; if (o.orn) t = o.orn(X, Y, side, d, along, t) ?? t;
    img.px(X, Y, idx(R, t)); }
  return img; }
// the same for a round frame, centre (cx, cy), outer radius r0: rings from the outside in, lit by the slope's direction round the circle
export function mouldingRing(img, cx, cy, r0, prof, R, o = {}) { const N = prof.length;
  for (let y = Math.floor(cy - r0 - 1); y <= Math.ceil(cy + r0 + 1); y++) for (let x = Math.floor(cx - r0 - 1); x <= Math.ceil(cx + r0 + 1); x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, rr = Math.hypot(dx, dy), d = Math.floor(r0 - rr); if (rr > r0 || d >= N || d < 0) continue; if (o.only && !o.only(x, y)) continue;
    const [b0, f] = prof[d], l = ((dx / (rr || 1)) * LX + (dy / (rr || 1)) * LY) * f; let t = b0 + (l > 0.82 ? 2 : l > 0.3 ? 1 : l < -0.3 ? -1 : 0);
    if (o.orn) t = o.orn(x, y, Math.atan2(dy, dx), d, t) ?? t; img.px(x, y, idx(R, t)); }
  return img; }

// the same for any outline given as a distance field (negative inside): ring d = depth under the outline, its slope lit by the outline's
// outward normal (facing +1 out, -1 in, 0 flat); o.orn(x, y, nx, ny, ring, t) may change a tone; returns the depth field for later passes
export function profile(img, sdf, box, prof, R, o = {}) { const [x0, y0, x1, y1] = box, N = prof.length;
  for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(img.h - 1, Math.ceil(y1)); y++) for (let x = Math.max(0, Math.floor(x0)); x <= Math.min(img.w - 1, Math.ceil(x1)); x++) {
    const X = x + 0.5, Y = y + 0.5, s = sdf(X, Y); if (s > 0) continue; const d = Math.floor(-s); if (d >= N) continue; if (o.only && !o.only(x, y)) continue;
    const gx = sdf(X + 0.5, Y) - sdf(X - 0.5, Y), gy = sdf(X, Y + 0.5) - sdf(X, Y - 0.5), gl = Math.hypot(gx, gy) || 1, nx = gx / gl, ny = gy / gl;
    const [b0, f] = prof[d], l = (nx * LX + ny * LY) * f; let t = b0 + (l > 0.82 ? 2 : l > 0.3 ? 1 : l < -0.3 ? -1 : 0);
    if (o.orn) t = o.orn(x, y, nx, ny, d, t) ?? t; img.px(x, y, idx(R, t)); }
  return img; }

// ---------------------------------------------------------------- mirror glass
// Paint the glass where test(x, y), inside the box (x0, y0)-(x1, y1): the dim cool ghost of the room (the far wall MG[3], its pilasters a step
// darker, a window's lancet MG[4] where o.win = [u centre, u half-width] in box fractions, a dark floor band from o.hz (0..1) down), a shadow
// cast by the frame along the top and east edges, foxing blooms (o.fox 0..1) crowding the foot and the corners, and o.glints [[x, y, len], ...]
// as thin diagonal sheen lines (down to the left). o.convex bends the ghost round a centre (a convex glass). o.seed varies the foxing.
export function mirror(img, test, x0, y0, x1, y1, o = {}) { const W = x1 - x0 + 1, Hh = y1 - y0 + 1, seed = o.seed ?? 1, hz = o.hz ?? 0.64, fox = o.fox ?? 0.4, win = o.win, pil = o.pil ?? [];
  const inG = (x, y) => x >= x0 && y >= y0 && x <= x1 && y <= y1 && test(x, y);
  const fm = new Uint8Array(W * Hh);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!inG(x, y)) continue; let u = (x + 0.5 - x0) / W, v = (y + 0.5 - y0) / Hh;
    if (o.convex) { const cu = u - 0.5, cv = v - 0.5, r2 = cu * cu + cv * cv; v = 0.5 + cv * (1 + 1.4 * r2) + 0.9 * cu * cu * (o.convex); u = 0.5 + cu * (1 + 1.0 * r2); }
    let t = 3;
    for (const p of pil) if (Math.abs(u - p) < 0.06) t = 2;                                   // the far wall's pilasters
    if (win && Math.abs(u - win[0]) < win[1] && v > (win[2] ?? 0.14) && v < hz - 0.04) { const top = (win[2] ?? 0.14) + win[1] * 1.1, ax = (u - win[0]) / win[1];
      if (v > top || Math.hypot(ax, (v - top) / (win[1] * 1.1)) < 1) t = 4; }
    if (v >= hz) t = v < hz + 0.07 ? 1 : 2;                                                   // the floor band, darkest at the skirting line
    if (v < 0.08 && !o.convex) t = Math.min(t, 2);
    // foxing: blooms grow from the foot and the corners where damp got behind the silvering
    const edge = Math.min(u, 1 - u, v, 1 - v), foot = 1 - v, field = vn(x / 3.1, y / 2.6, seed) * 0.62 + vn(x / 7, y / 6, seed + 9) * 0.38, near = Math.min(edge * 3.2, foot * 2.2);
    if (field > 1 - fox * (1.15 - near)) fm[(y - y0) * W + (x - x0)] = field > 1.08 - fox * (1.15 - near) ? 2 : 1;
    img.px(x, y, MG[t]); }
  const fk = keepClusters(fm, W, Hh);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const k = fk[(y - y0) * W + (x - x0)]; if (!k || !inG(x, y)) continue; img.px(x, y, k === 2 ? FX[1] : FX[0]); }
  // the frame's shadow on the glass: along the top edge and down the east edge (the light comes from the upper right)
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!inG(x, y)) continue; if (!inG(x, y - 1) || (!inG(x + 1, y) && o.eastShadow !== false)) img.px(x, y, MG[o.rim ?? 1]); }
  for (const [gx, gy, len, br] of o.glints || []) for (let k = 0; k < len; k++) { const X = gx - k, Y = gy + k; if (!inG(X, Y)) continue; img.px(X, Y, k === 0 || k === len - 1 ? MG[5] : MG[br ?? 6]); if (inG(X + 1, Y) && k > 0 && k < len - 1) img.px(X + 1, Y, MG[5]); }
  return img; }
// a star crack from an impact point (cx, cy) inside test: rays [[angle, length], ...] kinked a little, rings of chord cracks at o.rings radii;
// each crack a dark line with a lit lip on its upper-right side (the shards stand a pixel apart), the shards between them stepped a tone up or
// down by how each one tilts, a crushed knot at the impact
export function starCrack(img, test, cx, cy, rays, o = {}) { const seed = o.seed ?? 3, rings = o.rings ?? [];
  const P = rays.map(([a, L], k) => { const pts = [[cx, cy]]; let x = cx, y = cy, ang = a; const n = Math.max(2, Math.round(L / 3));
    for (let s = 1; s <= n; s++) { ang += (H(k, s, seed) - 0.5) * 0.35; x += Math.cos(ang) * L / n; y += Math.sin(ang) * L / n; pts.push([x, y]); } return pts; });
  // the shards' tilt: by sector (between rays) and ring
  if (o.tilt !== false) { const angs = rays.map(([a]) => ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)).sort((p, q) => p - q);
    const [bx0, by0, bx1, by1] = o.box || [0, 0, img.w - 1, img.h - 1];
    for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) { if (!test(x, y) || !img.a(x, y)) continue; const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy); if (r < 2) continue;
      let a = Math.atan2(dy, dx); a = ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI); let sec = angs.findIndex((g) => g > a); if (sec < 0) sec = 0; const ring = rings.filter((q) => r > q).length;
      const h = H(sec, ring, seed + 5), d = h > 0.72 ? 1 : h < 0.3 ? -1 : 0; if (d) img.px(x, y, step(img.get(x, y), d)); } }
  const line = (pts, lipOk) => { for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1], n = Math.ceil(Math.hypot(bx - ax, by - ay) * 2);
    for (let s = 0; s <= n; s++) { const X = Math.round(lerp(ax, bx, s / n) - 0.5), Y = Math.round(lerp(ay, by, s / n) - 0.5); if (!test(X, Y)) continue; img.px(X, Y, MG[0]);
      const nx = -(by - ay), ny = bx - ax, nl = Math.hypot(nx, ny) || 1, sx = Math.round(nx / nl), sy = Math.round(ny / nl), lit = (nx * LX + ny * LY) / nl > 0 ? 1 : -1, LXp = X + sx * lit, LYp = Y + sy * lit;
      if (lipOk && test(LXp, LYp) && img.get(LXp, LYp) !== MG[0] && H(X >> 1, Y >> 1, seed + 2) > 0.35) img.px(LXp, LYp, MG[o.lip ?? 5]); } } };
  P.forEach((pts) => line(pts, true));
  for (const r of rings) { const pts = P.map((pp) => { let best = pp[pp.length - 1]; for (const q of pp) if (Math.hypot(q[0] - cx, q[1] - cy) >= r) { best = q; break; } return best; });
    const ord = pts.map((p, k) => [Math.atan2(p[1] - cy, p[0] - cx), p]).sort((p, q) => p[0] - q[0]).map((e) => e[1]);
    for (let k = 0; k < ord.length; k++) { if (H(k, r, seed) < (o.ringGap ?? 0.25)) continue; line([ord[k], ord[(k + 1) % ord.length]], false); } }
  for (const [dx, dy] of [[0, 0], [-1, 0], [0, -1], [1, 1], [-1, 1]]) if (test(Math.round(cx) + dx - 1, Math.round(cy) + dy - 1)) img.px(Math.round(cx) + dx - 1, Math.round(cy) + dy - 1, (dx + dy) % 2 ? MG[0] : MG[4]);
  return P; }

// ---------------------------------------------------------------- cloth (crape and velvet)
// fold bands across a cloth: tone from the fold phase (valley -1, face 0, the face turned to the light +1, the crest +2 where it turns squarely)
export const foldTone = (ph, crest = 2) => { const v = frac(ph); return v < 0.14 ? -1 : v < 0.46 ? 0 : v < 0.64 ? 1 : v < 0.72 ? crest : v < 0.86 ? 0 : -1; };
// crape's crimp: short broken horizontal ticks two or three pixels long a step darker, in a staggered lay (never single pixels)
export function crimp(img, test, x0, y0, x1, y1, R = CR, seed = 4) { for (let y = y0; y <= y1; y += 2) for (let x = x0 + ((y >> 1) % 3); x <= x1; x += 5 + Math.floor(H(x, y, seed) * 3)) {
  if (H(x, y, seed + 1) < 0.45) continue; const L = 2 + (H(y, x, seed) > 0.6 ? 1 : 0); for (let k = 0; k < L; k++) if (test(x + k, y) && img.a(x + k, y)) img.px(x + k, y, step(img.get(x + k, y), -1)); } }

// ---------------------------------------------------------------- iron, silver fixings, chains, cords
export function block(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1 && w > 1) t += o.rt ?? 1; if (j === h - 1 && h > 1) t -= 1; else if (i === 0 && w > 2) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a domed screw or pin head, 2 x 2, lit on its upper right
export function screw(img, x, y, R = SV, b = 4) { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 2)); img.px(x + 1, y + 1, idx(R, b - 1)); }
export function ring(img, cx, cy, r0, r1, R = SV, b = 4, o = {}) { const rm = (r0 + r1) / 2, hw = (r1 - r0) / 2;
  for (let y = Math.floor(cy - r1 - 1); y <= Math.ceil(cy + r1 + 1); y++) for (let x = Math.floor(cx - r1 - 1); x <= Math.ceil(cx + r1 + 1); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d < r0 || d > r1) continue;
    if (o.skip && o.skip(x, y)) continue; const across = (d - rm) / hw, nx = (dx / d) * across, ny = (dy / d) * across, nz = Math.sqrt(Math.max(0, 1 - across * across)), l = nx * LX + ny * LY + nz * 0.55;
    img.px(x, y, idx(R, b + (l > 0.75 ? 2 : l > 0.35 ? 1 : l > -0.1 ? 0 : -1))); }
  return img; }
// one chain link centred (cx, cy): face-on an open oval s tall, edge-on a bar
export function link(img, cx, cy, face, s = 5, b = 4, R = SV) { if (face) { const W = Math.max(3, Math.round(s * 0.66)), x0 = Math.round(cx - W / 2), y0 = Math.round(cy - s / 2);
    for (let j = 0; j < s; j++) for (let i = 0; i < W; i++) { const ed = j === 0 || j === s - 1 || i === 0 || i === W - 1; if (!ed) continue; if ((i === 0 || i === W - 1) && (j === 0 || j === s - 1) && W > 3) continue; img.px(x0 + i, y0 + j, idx(R, b + (j === 0 || i === W - 1 ? 1 : i === 0 || j === s - 1 ? -1 : 0))); } }
  else { const y0 = Math.round(cy - (s - 1) / 2); for (let j = 0; j < s - 1; j++) { img.px(Math.round(cx), y0 + j, idx(R, b + 1)); img.px(Math.round(cx) - 1, y0 + j, idx(R, b - 1)); } img.px(Math.round(cx), y0, idx(R, b + 2)); } }
// a hanging chain from (x, y0) down to y1, links alternately face and edge; returns the y under the last link
export function chain(img, x, y0, y1, o = {}) { const s = o.s ?? 5, sp = o.sp ?? s - 2; let k = 0, last = y0; for (let y = y0 + s / 2; y <= y1 - s / 2 + 0.01; y += sp, k++) { link(img, x, y, (k + (o.ph ?? 0)) % 2 === 0, s, o.b ?? 4, o.R || SV); last = y + s / 2; } return last; }
// a slanting fine chain between two points (alternate dots and pairs)
export function chainS(img, x0, y0, x1, y1, o = {}) { const R = o.R || SV, b = o.b ?? 4, L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / 2.2));
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * (o.sag ?? 0)); if (i % 2) img.px(x, y, idx(R, b + 1)); else { img.px(x, y, idx(R, b)); img.px(x + (x1 >= x0 ? 1 : -1), y, idx(R, b - 1)); } } }
// a ceiling eye: a small plate on the top row screwed to the vault, a forged eye under it (centred x); returns the y under the eye
export function ceilEye(img, x, w = 9, R = I) { block(img, x - (w >> 1), 0, w, 3, R, 2, { hi: 1 }); screw(img, x - (w >> 1) + 1, 0, R, 3); screw(img, x + (w >> 1) - 2, 0, R, 3);
  for (let j = 3; j < 5; j++) { img.px(x, j, R[4]); img.px(x - 1, j, R[2]); } ring(img, x, 7, 1.3, 3.0, R, 3); return 10; }
// a forged hook from (x, y): shank down, a curl opening to the right (o.left: to the left)
export function hook(img, x, y, len = 4, o = {}) { const R = o.R || I, b = o.b ?? 3, f = o.left ? -1 : 1;
  for (let j = 0; j < len; j++) { img.px(x, y + j, idx(R, b - 1)); img.px(x + 1, y + j, idx(R, b + 1)); }
  const pts = [[0, len], [0, len + 2], [1, len + 3], [2, len + 4], [3, len + 3], [4, len + 2], [4, len + 1]];
  pts.forEach(([dx, dy], i) => { const X = x + (f > 0 ? dx : 1 - dx), Y = y + dy; img.px(X, Y, idx(R, b + (i < 2 ? -1 : i < 4 ? 0 : 1))); }); }
// a sampled smooth path through pts (Catmull-Rom): [x, y, arc length, tx, ty]
export function path(pts, stp = 0.25) { const out = []; let s = 0, px = null, py = null;
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(2, Math.ceil(L / stp));
    for (let k = 0; k <= n; k++) { if (i > 0 && k === 0) continue; const t = k / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      const x = f(p0[0], p1[0], p2[0], p3[0]), y = f(p0[1], p1[1], p2[1], p3[1]); if (px !== null) s += Math.hypot(x - px, y - py); px = x; py = y; out.push([x, y, s]); } }
  for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; out[i].push((b[0] - a[0]) / L, (b[1] - a[1]) / L); }
  return out; }
// a rod, cord or scroll of w px along pts, the side toward the light lit (o.lay: a twist notch every n px for laid cord)
export function cord(img, pts, o = {}) { const w = o.w ?? 2, R = o.R || SV, b = o.b ?? 3, per = o.lay ?? 0, P = path(pts);
  for (const [x, y, s, tx, ty] of P) { if (o.from !== undefined && s < o.from) continue; if (o.to !== undefined && s > o.to) continue; let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, side = w === 1 ? 0 : (k === w - 1 ? 1 : k === 0 ? -1 : 0), notch = per && ((Math.floor(s + k) % per) + per) % per === per - 1;
      let t = b + side; if (notch && w > 1) t = b - 1 + (side > 0 ? 0 : side < 0 ? -1 : 0); img.px(Math.round(x + nx * off), Math.round(y + ny * off), idx(R, t)); } }
  return P; }
// the little flame on a wick (the game lays its own live flame over the point): 3 rows, hard bands
export function flameStub(img, x, y) { img.px(x, y + 1, FL[2]); img.px(x, y, FL[3]); img.px(x, y - 1, FL[4]); img.px(x + 1, y, FL[2]); img.px(x, y - 2, FL[3]); }
// a pear-drop of cut crystal hanging from (x, y): s 0 a 3 x 5 drop, 1 a 5 x 8 pendeloque; dull, one facet lit at the upper right
const DROPS = [['.a.', 'bcd', 'bcd', 'abc', '.b.'], ['..a..', '.bcd.', 'bccdd', 'bbcde', 'abccd', '.bbc.', '.abc.', '..b..']];
export function drop(img, x, y, s = 0, b = 2) { const g = DROPS[s], T = { a: b - 1, b: b, c: b + 1, d: b + 2, e: b + 3 }; g.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch === '.') continue; img.px(x - (r.length >> 1) + i, y + j, idx(CY, T[ch])); } }); }
// an octagonal crystal button (a festoon's bead): 3 x 3
export function button(img, x, y, b = 2) { const g = ['.c.', 'bcd', '.b.']; g.forEach((r, j) => { for (let i = 0; i < 3; i++) { const ch = r[i]; if (ch === '.') continue; img.px(x - 1 + i, y + j, idx(CY, b + (ch === 'd' ? 2 : ch === 'c' ? 1 : 0))); } }); }

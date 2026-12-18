// The Foundry's showpiece kit (the LARGE builder's helpers for the lg_ and ex_ pieces; the other builders keep their own kits).
// The place (docs/briefs/art-foundry.md): the castle's BELL FOUNDRY. Pale buff FIREBRICK glazed by heat, casting pits lined with LOAM,
// moulding SAND, oak and iron cranes, and BRONZE: bells new-cast, tuned, cracked and scrapped. Heat is local (a ladle, a runner, a furnace
// mouth: flagged `flames`); the room is otherwise dim, moonlight from high vents upper right.
// Materials, each a ramp dark to light (a body sits mid-ramp; the top value only on lit arrises, crowns and the cut band of a new bell):
//   FB  firebrick: plum-grey in its shadows (gambeson), buff in its lights (creamH); bricks 11..14 x 4 in 5 px courses, recessed joints
//   GZ  heat glaze: rust-brown runs (firestone) with a cold vitreous sheen (deep 4..5) on their lit side
//   BZ  bronze (bells, pigs, scrap), VG verdigris on old bronze (where water stood and ran), I iron, WD oak, LM loam, SD moulding sand
//   FL  molten bronze and fire: ONLY in a ladle, a runner, a crucible or a fire door, and every such flame is flagged
// One light from the UPPER RIGHT: tops +2, right faces +1, left faces and feet -1, hard bands. Outline ink E.bronze[0], selective
// (outline() of deco/_brush: the lit sides take the darkest tone of the ramp they border). Texture in 2..4 px clusters placed with
// intent, never single-pixel noise. Master ramps only (ENV, ZOMBIE, HERO).
import { Img, Shape, render, outline, idx, hash, cylTone, chainV, chainS, E, Z, HP, lerp, clamp } from '../deco/_brush.mjs';
import { vnoise as vn, fbm } from '../px.mjs';
export { vn, fbm };
export { Img, Shape, render, outline, idx, hash, cylTone, chainV, chainS, E, Z, HP, lerp, clamp };

export const OL = E.bronze[0];
//                 13          43              67            84              108           130             153           176
export const FB = [E.bronze[0], Z.gambeson[0], E.creamH[0], Z.gambeson[1], E.creamH[1], Z.gambeson[2], E.creamH[2], Z.gambeson[3]];
export const GZ = [E.deep[0], E.deep[1], E.deep[2], E.firestone[2], E.deep[4], E.deep[5]];   // glassy blue-black runs, a brown root, a cold sheen
export const BZ = E.bronze;                                                         // 13 22 41 76 107 145 190
export const VG = [E.verdigris[0], E.verdigris[1], E.verdigris[2], HP.verdigris[1]];  // 37 60 91 116
export const LM = Z.dirt;                                                           // loam: 15 29 45 70 100
export const SD = [E.earth[1], E.earth[2], E.earth[3], Z.dirt[2], Z.dirt[3], Z.dirt[4]];   // moulding sand: 19 28 41 45 70 100
export const I = E.iron, WD = E.wood, FL = E.flame, DP = E.deep, ST = E.stone, CH = [E.deep[0], E.deep[1], E.bark[2], E.bark[3]];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const lg = (k, title, at, paint, extra = {}) => ({ k, title, at, ...extra, paint });

// a piece: fn(img) paints (keep 1 px free round it for the outline; the foot is the last opaque row) and may return flame points
export function mk(w, h, fn, o = {}) { const img = new Img(w, h); const r = fn(img); if (o.ol !== false) outline(img, OL, o); if (o.after) o.after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }

// ---------------------------------------------------------------- pixels
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const on = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const clr = (img, x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, 0); };
// a lit block: top +hi, east +rt, foot -lo, west -lf
export function box(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1 && w > 1) t += o.rt ?? 1; if (j === h - 1 && h > 1) t -= o.lo ?? 1; else if (i === 0 && w > 2) t -= o.lf ?? 1; img.px(x + i, y + j, idx(R, t)); } return img; }
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export function shape(img, fn, parts, dx = 0, dy = 0) { const sh = new Shape(img.w, img.h); fn(sh); render(img, sh, parts, dx, dy); return sh; }
// step a painted pixel along its own ramp (d < 0 darker): a hard band of shade, never noise
const RAMPS = [FB, GZ, BZ, VG, LM, SD, I, WD, FL, DP, CH, ST, E.earth, E.lampstone, E.creamH, Z.gambeson, E.firestone, E.bark, Z.rust, Z.ragB, E.limeH, Z.bone, HP.verdigris, E.verdigris, Z.boot], LOOK = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export const step = (c, d) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : c; };
export function shade(img, x, y, w, h, d = -1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; img.px(X, Y, step(img.get(X, Y), d)); } }
export const sh1 = (img, x, y, d = -1) => { if (img.a(x, y)) img.px(x, y, step(img.get(x, y), d)); };
// a contact shadow on the floor line yb: a dark sliver hugging a foot from x0 to x1, run out a few px to the LEFT (the light is upper right)
export function contact(img, x0, x1, yb, o = {}) { const run = o.run ?? 4; for (let x = x0 - run; x <= x1; x++) { if (img.a(x, yb) && !o.over) continue; img.px(x, yb, x < x0 - run / 2 ? DP[1] : DP[0]); } }
// a polygon of one colour or fn(x, y)
export const poly = (img, pts, c) => img.poly(pts, c);
// a 1 px line with a colour per step fn(i, n) (or one colour)
export function line(img, x0, y0, x1, y1, c) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let s = 0; s <= n; s++) { const X = Math.round(lerp(x0, x1, s / n)), Y = Math.round(lerp(y0, y1, s / n)); img.px(X, Y, typeof c === 'function' ? c(s, n, X, Y) : c); } }
// a thick bar between two points (w px), lit on the side facing the upper right
export function bar(img, x0, y0, x1, y1, w, R, b, o = {}) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, n = Math.ceil(L * 2);
  const lit = nx * 0.6 - ny * 0.8 > 0 ? 1 : -1;
  for (let s = 0; s <= n; s++) { const t = s / n, cx = x0 + dx * t, cyy = y0 + dy * t; for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, X = Math.round(cx + nx * off), Y = Math.round(cyy + ny * off), side = off * lit;
    img.px(X, Y, idx(R, b + (w === 1 ? 0 : side > 0.4 ? 1 : side < -0.4 ? -1 : 0) + (o.tone ? o.tone(t, k) : 0))); } } }

// ---------------------------------------------------------------- iron
// a rivet head: a 2 x 2 dome lit on its upper right, its shadow under it to the left
export function rivet(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); }
// a square nut on a bolt end (3 x 3) with its washer row under it
export function nut(img, x, y, R = I, b = 3) { hl(img, x, y, 3, idx(R, b + 1)); img.px(x + 2, y, idx(R, b + 2)); hl(img, x, y + 1, 3, idx(R, b)); img.px(x + 2, y + 1, idx(R, b + 1)); hl(img, x, y + 2, 3, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b - 1)); }
// a flat iron strap w x h, lit top row, rivets at `pitch` (null for none); along x (h small) or along y (w small)
export function strap(img, x, y, w, h, o = {}) { const R = o.R || I, b = o.b ?? 2, vert = h > w; box(img, x, y, w, h, R, b, { hi: 1, rt: 1 });
  if (o.pitch) { const L = vert ? h : w, T = vert ? w : h; for (let p = o.first ?? 2; p < L - 2; p += o.pitch) { if (vert) rivet(img, x + ((T - 2) >> 1), y + p, R, b + 1); else rivet(img, x + p, y + ((T - 2) >> 1), R, b + 1); } }
  // rust where water lies on its top edge and runs from its rivets (clusters, never a sprinkle)
  if (o.rust) for (let k = 0; k < (vert ? h : w) / 9; k++) { const p = Math.floor(H(k, x + y, 61) * (vert ? h : w)); if (H(k, x, 62) > 0.5) continue; const X = vert ? x + (w >> 1) : x + p, Y = vert ? y + p : y + h - 1; on(img, X, Y, Z.rust[1]); on(img, X + 1, Y, Z.rust[0]); }
  return img; }

// ---------------------------------------------------------------- oak
// a squared oak member (a post if tall, a beam if long). Grain runs along it in long wandering streaks (not dashes), a knot or two with the
// grain swerving round it, a seasoning check with its lit lip, arrises worn round at the ends. Light: a beam's top +2 and the row under
// it +1; a post's right face +1 (o.face: its last 2 columns); left -1, foot -1. o.b body (3), o.seed, o.knots, o.check
export function oak(img, x, y, w, h, o = {}) { const R = o.R || WD, b = o.b ?? 3, seed = o.seed ?? 1, vert = o.vert ?? h > w, L = vert ? h : w, T = vert ? w : h;
  const tone = new Int8Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = vert ? i : j, al = vert ? j : i; let t = 0;
    if (vert) { if (i === w - 1) t += 1; else if (i === w - 2 && w >= 7) t += 1; if (i === 0) t -= 1; if (j === 0 && o.top !== false) t += 2; if (j === h - 1 && o.foot !== false) t -= 1; }
    else { if (j === 0 && o.top !== false) t += 2; else if (j === 1 && h >= 6) t += 1; if (j === h - 1) t -= 1; if (i === w - 1) t += 1; if (i === 0) t -= 1; }
    tone[j * w + i] = t; }
  // grain streaks: each lane gets 0..2 streaks of 8..30 px that wander a pixel across
  for (let a = 1; a < T - 1; a++) { let al = Math.floor(H(a, 1, seed) * 10) - 6;
    while (al < L) { const len = 8 + Math.floor(H(a, al, seed + 1) * 22), gap = 3 + Math.floor(H(a, al, seed + 2) * 12); if (H(a, al, seed + 3) < 0.55) {
        for (let k = 0; k < len; k++) { const q = al + k; if (q < 1 || q >= L - 1) continue; const wob = Math.round(Math.sin((q + a * 7) * 0.13 + seed) * 0.6), aa = cl(a + wob, 1, T - 2), i = vert ? aa : q, j = vert ? q : aa; if (tone[j * w + i] === 0) tone[j * w + i] = -1; } }
      al += len + gap; } }
  // knots: a 3 x 2 dark eye with a lit rim on its upper right; the streaks beside it bow out
  const nk = o.knots ?? Math.floor(L / 40 + H(seed, 3, 9) * 1.4);
  for (let k = 0; k < nk; k++) { const al = 6 + Math.floor(H(k, seed, 21) * (L - 12)), a = 1 + Math.floor(H(k, seed, 22) * Math.max(1, T - 4)); for (const [dl, da, t] of [[0, 0, -2], [1, 0, -2], [2, 0, -1], [0, 1, -1], [1, 1, -2], [2, 1, 1], [-1, 0, -1], [3, 1, 0], [1, -1, 1]]) { const q = al + dl, aa = a + da; if (q < 0 || q >= L || aa < 0 || aa >= T) continue; const i = vert ? aa : q, j = vert ? q : aa; tone[j * w + i] = t; } }
  // a seasoning check: a dark line along the member with a lit lip beside it, tapering out at both ends
  if (o.check !== false && L > 24) { const al0 = 4 + Math.floor(H(seed, 7, 3) * (L * 0.5)), len = Math.min(L - al0 - 3, 8 + Math.floor(H(seed, 7, 4) * L * 0.4)), a = 1 + Math.floor(H(seed, 7, 5) * Math.max(1, T - 3));
    for (let k = 0; k < len; k++) { const q = al0 + k, aa = a + (k > len * 0.6 ? 1 : 0), i = vert ? aa : q, j = vert ? q : aa; if (aa >= T - 1) continue; tone[j * w + i] = -2; const li = vert ? i + 1 : i, lj = vert ? j : j + 1; if (k > 1 && k < len - 2 && li < x + w && lj < h) tone[lj * w + li] = Math.max(tone[lj * w + li], 1); } }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (o.mask && !o.mask(x + i, y + j)) continue; img.px(x + i, y + j, idx(R, b + tone[j * w + i])); }
  // worn arrises: the four corners eaten one pixel (a member is never a sharp box)
  if (o.round !== false) for (const [i, j] of [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1]]) if (w > 3 && h > 3) img.px(x + i, y + j, 0);
  return img; }
// end grain of a squared member seen end-on (a beam end in a wall face): growth rings as hard concentric bands off-centre, a radial check
export function endGrain(img, x, y, w, h, o = {}) { const R = o.R || WD, b = o.b ?? 3, cx = x + w * 0.38, cyy = y + h * 0.62;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const d = Math.hypot(x + i + 0.5 - cx, (y + j + 0.5 - cyy) * 1.1), ring = Math.floor(d / 2.2) % 2; let t = b + (ring ? 0 : -1); if (j === 0) t += 1; if (i === w - 1) t += 1; if (i === 0 || j === h - 1) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  for (let k = 0; k < Math.min(w, h) / 2; k++) img.px(Math.round(cx + k), Math.round(cyy - k * 0.4), idx(R, b - 2)); }

// ---------------------------------------------------------------- firebrick
// firebrick laid in courses: bricks 11..14 long x (course - 1) tall, stretcher bond broken irregularly, joints recessed (a dark row with a
// lit lower lip on the brick under it), each brick its own tone (clusters, not noise), some arrises chipped, a few spalled faces. Light:
// a brick's top row +1, its west end -1. o.course (5), o.b (2.6: the body between 67 and 84), o.seed, o.mask(x, y) to cut a shape,
// o.top (the coping row lit), o.heat(x, y) -> 0..1 how much the heat has glazed it (darkens and browns toward firestone)
export function bricks(img, x, y, w, h, o = {}) { const ch = o.course ?? 5, seed = o.seed ?? 4, b = o.b ?? 2.6, R = o.R || FB, ox = o.ox ?? 0;
  for (let j = 0; j < h; j++) { const Y = y + j, cr = Math.floor((j + (o.oy ?? 0)) / ch), lane = (j + (o.oy ?? 0)) % ch;
    // brick ends in this course: irregular lengths, the bond shifted per course
    let start = -Math.floor(H(cr, 1, seed) * 12) - ox, bi = 0; const ends = [];
    while (start < w + 14) { const len = 11 + Math.floor(H(cr, bi, seed + 1) * 4); ends.push([start, len, bi]); start += len; bi++; }
    for (let i = 0; i < w; i++) { const X = x + i; if (o.mask && !o.mask(X, Y)) continue;
      const e = ends.find(([s, l]) => i >= s && i < s + l), [s, l, k] = e, bx0 = i - s;
      let t = b + (H(cr, k, seed + 2) < 0.28 ? -1 : H(cr, k, seed + 2) > 0.84 ? 1 : 0);
      if (lane === ch - 1) t = 1;                                                       // the bed joint, recessed
      else if (bx0 === 0) t = 1.2;                                                      // the head joint
      else { if (lane === 0) t += 1; if (bx0 === 1) t -= 1; if (bx0 === l - 1 && lane < ch - 2) t += 0.6; }
      // a chipped arris: the brick's top-right corner bitten 2 px
      if (lane <= 1 && bx0 >= l - 3 && bx0 < l && H(cr, k, seed + 5) > 0.8) t = lane === 0 ? 1 : b - 1;
      // a spalled face: a shallow scoop with its lit lower lip
      if (H(cr, k, seed + 6) > 0.9 && lane >= 1 && lane <= ch - 3 && bx0 >= 3 && bx0 <= l - 4) t = lane === ch - 3 ? b + 1 : b - 1;
      if (o.heat) { const q = o.heat(X, Y); if (q > 0.66 && lane !== ch - 1) t -= 1; }
      img.px(X, Y, idx(R, Math.round(t))); } }
  if (o.top) for (let i = 0; i < w; i++) if (!o.mask || o.mask(x + i, y)) img.px(x + i, y, idx(R, b + 3));
  return img; }
// heat glaze: vitreous runs down a hot face from a source line (a furnace mouth's head, a flue joint). Each run starts as a 2..4 px wide tongue
// and narrows to a drop, rust-brown (firestone) with a cold sheen pixel on its right side; o.n runs; lengths vary; only over painted pixels
export function glaze(img, x, y, w, len, o = {}) { const seed = o.seed ?? 5, n = o.n ?? Math.max(2, Math.round(w / 5));
  for (let k = 0; k < n; k++) { const gx = x + Math.round((k + 0.25 + H(k, seed, 1) * 0.5) * (w / n)), L = Math.round(len * (0.35 + H(k, seed, 2) * 0.65)), wd = 2 + Math.floor(H(k, seed, 3) * 2.4);
    for (let j = 0; j < L; j++) { const v = j / L, ww = Math.max(1, Math.round(wd * (1 - v * 0.7))), drift = Math.round(Math.sin(j * 0.25 + k) * 0.6);
      for (let i = 0; i < ww; i++) { const X = gx + i + drift, Y = y + j; if (!img.a(X, Y)) continue; const c = i === ww - 1 && ww > 1 && (j + k) % 5 < 3 ? GZ[o.sheen ?? 4] : j < 2 ? GZ[3] : v > 0.8 ? GZ[1] : GZ[o.body ?? 2]; img.px(X, Y, c); }
      if (j === L - 1) { on(img, gx + drift, Y0(y, j) + 1, GZ[0]); on(img, gx + drift + 1, y + j, GZ[3]); } } } }
const Y0 = (y, j) => y + j;
// soot over a hot mouth: a fan of the deep ramp rising from (cx, yb), widening, breaking into tongues at its top; only over painted pixels
export function sootFan(img, cx, yb, h, w, o = {}) { const seed = o.seed ?? 2;
  for (let j = 0; j < h; j++) { const v = j / h, hw = w * (0.35 + 0.65 * Math.sin(Math.min(1, v * 1.4 + 0.1) * Math.PI * 0.55)) * (1 - v * 0.35);
    for (let i = Math.round(-hw); i <= Math.round(hw); i++) { const X = cx + i, Y = yb - j, tongue = H(Math.floor((X + 40) / 3), 1, seed), top = h * (0.6 + 0.4 * tongue); if (j > top) continue; if (!img.a(X, Y)) continue;
      const e = Math.abs(i) / Math.max(1, hw); const d = v < 0.25 && e < 0.6 ? -3 : v < 0.55 && e < 0.8 ? -2 : -1; img.px(X, Y, step(img.get(X, Y), d)); } } }

// ---------------------------------------------------------------- bronze: the bell
// The bell side-on, built as a real one: canons (the crown loops) on a flat crown plate, the rounded SHOULDER, an inscription band between
// two pairs of moulding wires, the WAIST (nearly straight, slightly hollow), the SOUND BOW flaring out to the LIP. Banded across its width
// (cylTone, the bright band right of centre) and by the slope of the profile: faces turned up take +1, faces turned down -1, so the
// shoulder lights and the sound bow's underside darkens. The mould line (where the crown mould met the cope) is a faint broken seam.
// cx centre, y the top of the crown plate (canons stand above it), w the lip's width, h crown to lip. o.inv: mouth up (on a lathe, the
// crown at the bottom); o.b body (3); o.R ramp; o.patina 0..1 (verdigris streaks from the wires and the crown); o.cut: a bright turned band
// at the lip (new-cast, on the lathe); o.crack: crack params; o.canons false to leave them off; o.broken: index of a canon broken off.
// Returns { lip, hwAt(v), y0, y1 }.
export const BELL_PROF = [[0, 0.44], [0.025, 0.49], [0.06, 0.52], [0.12, 0.53], [0.35, 0.54], [0.55, 0.57], [0.68, 0.62], [0.78, 0.7], [0.87, 0.81], [0.94, 0.93], [1, 1]];
// metal across its width: a dark core left of centre, a reflected lift at the far left edge, a lit band and a hard highlight right of centre
export const metalTone = (u) => (u < 0.06 ? -1 : u < 0.2 ? -2 : u < 0.44 ? -1 : u < 0.66 ? 0 : u < 0.84 ? 1 : u < 0.93 ? 2 : 0);
const GLYPHS = [['11', '10', '11'], ['10', '11', '10'], ['11', '01', '11'], ['10', '10', '11'], ['01', '11', '01'], ['11', '11', '10'], ['1', '1', '1'], ['11', '00', '11']];
export function bell(img, cx, y, w, h, o = {}) { const R = o.R || BZ, b = o.b ?? 3, hw = w / 2, inv = !!o.inv, P = o.prof || BELL_PROF, top = o.max ?? 5;
  const hwAt = (v) => { v = cl(v, 0, 1); for (let k = 0; k + 1 < P.length; k++) { const [a, p] = P[k], [c, q] = P[k + 1]; if (v <= c) return hw * lerp(p, q, (v - a) / (c - a)); } return hw; };
  const vOf = (j) => (inv ? (h - 1 - j) : j) / (h - 1), jOf = (v) => { const jj = Math.round(v * (h - 1)); return inv ? h - 1 - jj : jj; };
  const wires = o.wires || [0.13, 0.165, 0.31, 0.345, 0.84, 0.875];          // shoulder pair, under the inscription, the sound-bow pair
  const wireRows = new Set(wires.map(jOf));
  const T = (t) => idx(R, Math.min(top, t));
  for (let j = 0; j < h; j++) { const v = vOf(j), r = hwAt(v), x0 = Math.round(cx - r), x1 = Math.round(cx + r), dv = 1 / (h - 1), slope = (hwAt(v + dv) - hwAt(v - dv)) / 2;
    // a face that widens downward looks down (darker); one that narrows downward looks up (lit). Inverted, the other way round.
    const look = (inv ? -1 : 1) * slope; const sl = look > 0.55 ? -1 : look < -0.3 ? 1 : 0;
    for (let X = x0; X < x1; X++) { const u = (X + 0.5 - x0) / (x1 - x0); let t = b + metalTone(u) + sl;
      if (wireRows.has(j)) t = b + (u > 0.55 && u < 0.92 ? 2 : u < 0.12 ? -1 : u < 0.4 ? 0 : 1);           // a wire: a raised fillet catching the light
      else if (wireRows.has(j - 1) && !inv) t -= 1;                                                       // its shadow under it
      if (!inv && j === 0) t = b + (u > 0.45 ? 2 : 1); if (inv && j === h - 1) t = b - 2;                 // the crown plate's top / underside
      if ((!inv && j === h - 1) || (inv && j === 0)) t = inv ? b + (u > 0.5 ? 2 : 1) : b - 1 + (u > 0.6 && u < 0.9 ? 1 : 0); // the lip
      img.px(X, y + j, T(t)); } }
  // the frieze between the shoulder wires: a running vine scroll cast in relief (a wave with a leaf at each crest, up and down by turns),
  // lit right of centre with its shadow under it. Founders' ornament, never letters.
  if (o.text !== false) { const j0 = Math.round(((wires[1] + wires[2]) / 2) * (h - 1)) - 1, r = hwAt(j0 / (h - 1)) - 2, per = o.per ?? 8;
    for (let X = Math.round(cx - r); X < Math.round(cx + r); X++) { const ph = ((X - cx + 400) % per) / per, wy = Math.round(Math.sin(ph * Math.PI * 2) * 1.2), u = (X - (cx - r)) / (2 * r), lit = u > 0.55 && u < 0.9;
      const put = (jj, d) => { const J = inv ? h - 1 - jj : jj; if (img.a(X, y + J)) img.px(X, y + J, T(b + d)); };
      put(j0 + 1 + wy, lit ? 2 : u < 0.25 ? 0 : 1); put(j0 + 2 + wy, -1);
      // a leaf at each crest: a 2 x 2 cluster turned out from the stem
      const k = Math.floor((X - cx + 400) / per); if (Math.abs(ph - 0.25) < 0.07 && k % 2 === 0) { put(j0 - 1, lit ? 2 : 1); put(j0, lit ? 1 : 0); }
      if (Math.abs(ph - 0.75) < 0.07 && k % 2 === 1) { put(j0 + 4, lit ? 1 : 0); put(j0 + 5, -1); } } }
  // the mould line: a faint broken seam just under the crown (where the crown mould met the cope)
  { const J = jOf(0.07), r = hwAt(0.07) - 1; for (let X = Math.round(cx - r) + 1; X < Math.round(cx + r) - 1; X++) if (H(X >> 2, 3, 41) > 0.3) sh1(img, X, y + J, -1); }
  // the lip's underside seen a hair from below: the dark mouth (not when inverted)
  const lipY = inv ? y : y + h - 1;
  if (!inv && o.mouth !== false) { const r = hwAt(1); for (let X = Math.round(cx - r) + 2; X < Math.round(cx + r) - 2; X++) img.px(X, lipY + 1, DP[0]); }
  // canons: three loops on the crown (the middle one taller), each a thick arched bar with its eye, lit on the upper right
  const canons = [];
  if (o.canons !== false && !inv) { const cs = o.canonScale ?? 1, cw = Math.max(3, Math.round(w * 0.09 * cs)), chh = Math.max(4, Math.round(h * 0.13 * cs)), cr = hwAt(0);
    const spots = [[-cr * 0.55, 0.78], [0, 1], [cr * 0.55, 0.78]];
    spots.forEach(([dx, sc], q) => { const ccx = Math.round(cx + dx), hh = Math.round(chh * sc), ww = Math.round(cw * (q === 1 ? 1.1 : 0.9)), x0 = ccx - ww, x1 = ccx + ww;
      canons.push({ x: ccx, top: y - hh, eye: y - Math.round(hh * 0.45), ww });
      if (o.broken === q) { box(img, ccx - 2, y - 2, 4, 2, R, b - 1, { hi: 0 }); img.px(ccx, y - 2, T(b + 1)); img.px(ccx + 1, y - 2, T(b)); return; }
      for (let j = 0; j < hh; j++) for (let X = x0; X <= x1; X++) { const u = (X - x0) / (x1 - x0), dx2 = (X + 0.5 - ccx) / (ww + 0.5), dy2 = (hh - j - 0.5) / hh, d = dx2 * dx2 + dy2 * dy2; if (d > 1) continue;
        const inner = (dx2 * dx2) / 0.3 + ((hh - j - 0.5) / (hh * 0.62)) ** 2 < 1 && j > hh * 0.35; if (inner) continue;
        img.px(X, y - hh + j, T(b + (u > 0.55 ? 1 : 0) + (d > 0.75 && u > 0.4 && j < hh * 0.5 ? 1 : 0) - (u < 0.2 ? 1 : 0))); } }); }
  // patina: verdigris where water stood and ran. A crust on every face that looks up (the crown, the tops of the wires, the shoulder), and
  // runs from them down the waist: a field of vertical runs (noise stretched 10:1), thickest just under its source and fading down
  if (o.patina) { const P0 = o.patina;
    for (let jj = 0; jj < h - 1; jj++) { const J = inv ? h - 1 - jj : jj, r = hwAt(jj / (h - 1)), x0 = Math.round(cx - r), x1 = Math.round(cx + r), v = jj / (h - 1);
      for (let X = x0; X < x1; X++) { if (!img.a(X, y + J)) continue; const u = (X + 0.5 - x0) / (x1 - x0), lit = u > 0.55 && u < 0.92;
        // runs from the crown: each column's run has its own length (rain finds its way down a few channels); a mottle over the whole skin;
        // a crust on the shoulder's upward face and on the sound-bow wires where water sits
        const runLen = 0.25 + 0.7 * vn(X * 0.33, 1, 57) ** 1.6, inRun = v < runLen && vn(X * 0.9, jj * 0.04, 58) > 0.48, mott = vn(X * 0.16, jj * 0.16, 59) * 0.6 + vn(X * 0.5, jj * 0.4, 60) * 0.4;
        const crust = (v < 0.12 || (v > 0.82 && v < 0.9)) && vn(X * 0.35, jj * 0.5, 61) > 0.42;
        const q = (inRun ? 0.65 : 0) + (mott > 0.66 ? 0.5 : 0) + (crust ? 0.6 : 0); if (q * P0 < 0.5) continue;
        img.px(X, y + J, VG[cl((q > 0.9 ? 1 : 0) + (lit ? 1 : 0) - (u < 0.2 ? 1 : 0) + (inRun && v > runLen - 0.04 ? -1 : 0), 0, 3)]); } } }
  // a bright turned band at the lip (the tuner's cut on a new bell): the brightest bronze, banded
  if (o.cut) { const n = o.cut; for (let jj = 0; jj < n; jj++) { const vv = 1 - jj / (h - 1), J = inv ? jj : h - 1 - jj, r = hwAt(vv), x0 = Math.round(cx - r), x1 = Math.round(cx + r); for (let X = x0; X < x1; X++) { const u = (X + 0.5 - x0) / (x1 - x0); img.px(X, y + J, idx(R, 3 + (u > 0.55 && u < 0.9 ? 2 : u > 0.2 ? 1 : 0) - (jj === n - 1 ? 1 : 0) - (u < 0.08 ? 1 : 0))); } } }
  return { lip: y + h - 1, hwAt, y0: y, y1: y + h - 1, canons }; }
// a crack in a bronze or brick face: from (x, y) wandering along (dx, dy) for n steps, a dark line with a lit lip on its lower right, branching
export function crack(img, x, y, n, dx = 0, dy = -1, o = {}) { let X = x, Y = y; const seed = o.seed ?? 3, dark = o.c || OL;
  for (let k = 0; k < n; k++) { const RX = Math.round(X), RY = Math.round(Y); if (!img.a(RX, RY)) break; img.px(RX, RY, dark); if (o.wide && k < n * o.wide) on(img, RX - 1, RY, dark);
    const lx = RX + (Math.abs(dy) >= Math.abs(dx) ? 1 : 0), ly = RY + (Math.abs(dy) >= Math.abs(dx) ? 0 : 1); if (img.a(lx, ly) && img.get(lx, ly) !== dark) img.px(lx, ly, step(img.get(lx, ly), 1));
    X += dx + (H(k, seed, 1) - 0.5) * 1.6 * (Math.abs(dy) > Math.abs(dx) ? 1 : 0.3); Y += dy + (H(k, seed, 2) - 0.5) * 1.6 * (Math.abs(dx) > Math.abs(dy) ? 1 : 0.3);
    if (o.branch && k === Math.round(n * o.branch)) crack(img, RX, RY, Math.round(n * 0.35), dx + 0.7, dy, { seed: seed + 9, c: dark }); }
  return [Math.round(X), Math.round(Y)]; }

// ---------------------------------------------------------------- wheels, gears, hooks
// a spoked handwheel or pulley seen face-on: rim (a ring rw thick, banded by the light), n spokes, a hub with its boss, o.crank: a crank
// handle at angle a (a short bar out of the rim with a turned grip). R iron by default.
export function wheel(img, cx, cyy, r, o = {}) { const R = o.R || I, b = o.b ?? 3, rw = o.rw ?? 2, n = o.spokes ?? 6, a0 = o.a0 ?? 0.3;
  for (let y = Math.floor(cyy - r - 1); y <= cyy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cyy, d = Math.hypot(dx, dy); if (d > r || d < r - rw) continue;
    const l = (dx * 0.62 - dy * 0.78) / (d || 1); const outer = d > r - 1; img.px(x, y, idx(R, b + (l > 0.5 ? 1 : l < -0.45 ? -1 : 0) + (outer && l > 0.2 ? 1 : 0) - (!outer && l > 0.4 ? 1 : 0))); }
  for (let k = 0; k < n; k++) { const a = a0 + (k * Math.PI * 2) / n, ex = cx + Math.cos(a) * (r - rw), ey = cyy + Math.sin(a) * (r - rw), sx = cx + Math.cos(a) * 2, sy = cyy + Math.sin(a) * 2;
    bar(img, sx, sy, ex, ey, o.sw ?? 1, R, b + (Math.sin(a) < -0.2 || Math.cos(a) > 0.5 ? 1 : 0)); }
  const hr = o.hub ?? Math.max(2, r * 0.22); for (let y = Math.floor(cyy - hr); y <= cyy + hr; y++) for (let x = Math.floor(cx - hr); x <= cx + hr; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cyy, d = Math.hypot(dx, dy); if (d > hr) continue; const l = (dx * 0.62 - dy * 0.78) / (d || 1); img.px(x, y, idx(R, b + (d < hr * 0.45 ? -1 : l > 0.3 ? 2 : l < -0.3 ? 0 : 1))); }
  if (o.crank != null) { const a = o.crank, ex = cx + Math.cos(a) * (r - 1), ey = cyy + Math.sin(a) * (r - 1); rc(img, Math.round(ex) - 1, Math.round(ey) - 1, 3, 3, idx(R, b + 1)); img.px(Math.round(ex) + 1, Math.round(ey) - 1, idx(R, b + 2));
    // the grip: a short turned wooden handle standing out of the crank pin toward us, seen end-on as a lit disc with a dark core
    const G = o.grip || WD; rc(img, Math.round(ex) - 2, Math.round(ey) - 2, 4, 4, idx(G, 3)); img.px(Math.round(ex) + 1, Math.round(ey) - 2, idx(G, 5)); img.px(Math.round(ex), Math.round(ey) - 2, idx(G, 4)); img.px(Math.round(ex) - 2, Math.round(ey) + 1, idx(G, 1)); img.px(Math.round(ex) - 1, Math.round(ey) + 1, idx(G, 2)); }
  return img; }
// a spur gear face-on: a toothed rim (teeth 2 px proud, pitch ~4 px), a web or arms, a keyed hub. o.arms (4) or a solid web
export function gear(img, cx, cyy, r, o = {}) { const R = o.R || I, b = o.b ?? 3, nt = o.teeth ?? Math.max(8, Math.round((2 * Math.PI * r) / 4)), rr = r - 2;
  for (let y = Math.floor(cyy - r - 1); y <= cyy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cyy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), tooth = ((a / (Math.PI * 2)) * nt + 100) % 1 < 0.5;
    if (d > r || (d > rr && !tooth)) continue; const l = (dx * 0.62 - dy * 0.78) / (d || 1);
    const web = d < rr - 2 && d > (o.hub ?? 3) + 1; if (web && o.arms !== 0) { const na = o.arms ?? 4, aa = ((a + (o.a0 ?? 0.4)) / (Math.PI * 2) * na + 100) % 1; if (aa > 0.14 && aa < 0.86) continue; }
    let t = b + (l > 0.45 ? 1 : l < -0.45 ? -1 : 0); if (d > rr) t += l > 0 ? 1 : 0; if (web) t -= o.arms === 0 ? 1 : 0; if (d <= (o.hub ?? 3)) t = b + (d < 1.2 ? -2 : l > 0 ? 1 : 0);
    img.px(x, y, idx(R, t)); } return img; }
// a forged crane hook (the bowl opening to the left), its shank up to (x, y): t thick, s the bowl's radius
export function hook(img, x, y, s = 7, o = {}) { const R = o.R || I, b = o.b ?? 3, t = o.t ?? 3, L = o.len ?? 6;
  const cxx = x - s - Math.floor(t / 2) + 1, cyy = y + L, px0 = cxx - s - t + 1;
  if (!o.pointOnly) { bar(img, x, y, x, y + L, t, R, b);
    // the bowl: a thick arc from the shank down round and up toward the point on the left
    for (let yy = cyy; yy <= cyy + s + t; yy++) for (let xx = cxx - s - t; xx <= cxx + s + t; xx++) { const dx = xx + 0.5 - cxx, dy = yy + 0.5 - cyy, d = Math.hypot(dx, dy); if (dy < 0) continue; if (d < s - 0.5 || d > s + t - 0.5) continue; const outer = d > s + t - 1.5; img.px(xx, yy, idx(R, b + (dx > 0 ? 1 : 0) + (outer && dx > 0 ? 1 : 0) - (outer && dx < -1 ? 1 : 0))); } }
  // the point, turned up on the left, its tip lit
  for (let j = 0; j < 4; j++) for (let i = 0; i < t; i++) img.px(px0 + i, cyy - j + 1, idx(R, b + (i === t - 1 ? 1 : 0) + (j === 3 ? 1 : 0))); return img; }
// a short vertical chain from (x, y0) to y1 in large links (5 px), lit on the right: links alternate face-on (an open oval) and edge-on (a bar)
export function bigChain(img, x, y0, y1, o = {}) { const R = o.R || I, b = o.b ?? 3; for (let y = y0, k = 0; y < y1; y += 4, k++) {
    if (k % 2 === 0) { img.px(x - 1, y, idx(R, b)); img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b + 1)); for (let j = 1; j < 5 && y + j < y1; j++) { img.px(x - 1, y + j, idx(R, b - 1)); img.px(x + 1, y + j, idx(R, b + (j < 3 ? 1 : 0))); } if (y + 5 < y1 + 1) { img.px(x, y + 5, idx(R, b - 1)); } }
    else { for (let j = 0; j < 5 && y + j < y1; j++) img.px(x, y + j, idx(R, b + (j < 2 ? 2 : 1))); } } }
// a rope (two tones twisting), sagging by `sag`
export function rope(img, x0, y0, x1, y1, o = {}) { const R = o.R || Z.ragB, b = o.b ?? 2, sag = o.sag ?? 0, n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.6));
  for (let i = 0; i <= n; i++) { const t = i / n, X = Math.round(lerp(x0, x1, t)), Y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); img.px(X, Y, idx(R, b + ((i >> 1) % 3 === 0 ? 1 : 0))); if (o.w === 2) img.px(X + 1, Y, idx(R, b - 1)); } }

// ---------------------------------------------------------------- sand, loam, swarf
// a heap of moulding sand on the foot line yb from x0 to x1, crest height h at `peak` (0..1): fine-grained (no lumps), the crest lit on its
// right flank, shovel cuts as stepped dark notches, a darker damp foot; prof(u) overrides the shape
export function sandHeap(img, x0, x1, yb, h, o = {}) { const R = o.R || SD, b = o.b ?? 3, pk = o.peak ?? 0.55, seed = o.seed ?? 7, w = x1 - x0;
  const prof = o.prof || ((u) => (u < pk ? Math.pow(u / pk, 0.8) : Math.pow((1 - u) / (1 - pk), 0.9)));
  const top = []; for (let i = 0; i <= w; i++) { const u = i / w; top.push(Math.round(h * prof(u) * (0.94 + 0.06 * Math.sin(i * 0.7 + seed)))); }
  for (let i = 0; i <= w; i++) { const T = top[i]; for (let j = 0; j < T; j++) { const Y = yb - j, u = i / w, edge = T - 1 - j, sl = (top[Math.min(w, i + 1)] - top[Math.max(0, i - 1)]) / 2;
      let t = b; if (edge === 0) t += sl < -0.25 ? 2 : sl > 0.6 ? 0 : 1; else if (edge <= 2 && sl < -0.15) t += 1; else if (sl > 0.4 && edge < 4) t -= 1;
      if (j < 2) t -= 1; if (u > pk && edge > 1 && edge < 5 && sl < -0.3) t += 1;
      // strata of drier and damper sand in soft bands
      if (Math.floor((j + Math.sin(i * 0.2 + seed) * 2) / 4) % 3 === 1 && edge > 1) t -= 1;
      img.px(x0 + i, Y, idx(R, t)); } }
  return top; }
// bronze swarf from the cutter: curled shavings (3..6 px spirals) in a low tangle, bright where a curl turns to the light
export function swarf(img, x0, yb, w, o = {}) { const seed = o.seed ?? 9, n = o.n ?? Math.round(w / 4);
  for (let k = 0; k < n; k++) { const cxx = x0 + 2 + H(k, seed, 1) * (w - 4), r = 1.5 + H(k, seed, 2) * 1.6, cyy = yb - r - (H(k, seed, 3) > 0.7 ? 2 : 0);
    for (let a = 0; a < Math.PI * 2.4; a += 0.3) { const X = Math.round(cxx + Math.cos(a) * r * (1 + a * 0.05)), Y = Math.round(cyy + Math.sin(a) * r * 0.8); if (Y > yb) continue; const lit = Math.cos(a - 0.9) > 0.4; img.px(X, Y, BZ[lit ? (k % 3 ? 4 : 5) : Math.sin(a) > 0.3 ? 2 : 3]); } } }

// ---------------------------------------------------------------- arches
// a segmental arch of firebrick voussoirs: the circle through the springings (cx -/+ hw, ys) and the crown (cx, ys - rise); a ring th thick
// laid as headers with RADIAL joints (one every ~3.5 px of intrados), each voussoir its own tone, the extrados lit on the upper right,
// the intrados arris dark. Returns inside(x, y): true inside the opening (above ys only).
export function segArch(img, cx, ys, hw, rise, th, o = {}) { const R = o.R || FB, b = o.b ?? 3, rr = (hw * hw + rise * rise) / (2 * rise), cyy = ys - rise + rr, seed = o.seed ?? 3;
  const n = Math.max(5, Math.round((2 * Math.asin(Math.min(1, hw / rr)) * rr) / (o.pitch ?? 3.6)));
  const a0 = -Math.PI / 2 - Math.asin(Math.min(1, hw / rr)), a1 = -Math.PI / 2 + Math.asin(Math.min(1, hw / rr));
  for (let y = Math.floor(cyy - rr - th - 1); y <= ys; y++) for (let x = Math.floor(cx - hw - th - 2); x <= cx + hw + th + 2; x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cyy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx); if (d < rr || d >= rr + th || a < a0 - 0.12 || a > a1 + 0.12) continue;
    const f = (a - a0) / (a1 - a0), k = Math.floor(f * n), ph = f * n - k, joint = ph < 1 / (o.pitch ?? 3.6) * 1.1;
    let t = b + (H(k, 1, seed) < 0.3 ? -1 : H(k, 1, seed) > 0.85 ? 1 : 0); if (joint) t = 1; else { if (d > rr + th - 1.2) t += a > -Math.PI / 2 ? 2 : 1; if (d < rr + 1) t -= 1; }
    if (o.heat && d < rr + 2 && !joint) t = Math.min(t, b - 1);
    img.px(x, y, idx(R, t)); }
  return (x, y) => Math.hypot(x + 0.5 - cx, y + 0.5 - cyy) < rr && y <= ys; }

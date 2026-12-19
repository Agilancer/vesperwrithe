// The atelier: what a district's landmark plate is painted with (tools/art/commissions.mjs lays the plates out; each
// district's painter is tools/art/panels/<district>.mjs). It replaces the old flat kit of circles, stars and polygons:
// every piece is built the way the boss forge builds a figure (tools/art/bosses/_forge.mjs, re-exported here): forms
// modelled from their own silhouettes in hard bands from the one light (upper RIGHT), masonry laid stone by stone,
// cloth hung in folds, glass leaded pane by pane, then weathered, despeckled and outlined. Master ramps only.
//
// A PLATE'S CELLS (the lower half of assets/landmarks/<district>.png; src/landmarks.js cuts them out by these numbers):
//   shrine  320 x 288   the district's centrepiece, standing on the floor line (its last row)
//   bayA    160 x 288   a wall bay (a window, a niche, a rack); bayB its sister. IN A ROOM ONLY THE TOP 256 ROWS ARE
//   bayB    160 x 288   DRAWN and row 255 meets the floor: stand the bay on row 255 and let rows 256.. be its footing
//                       under the floor (the Grand Entrance, the road, the Library and the gate show all 288).
//                       Where the district has a vista (districts.js spec[9]) the game cuts bayA's lights clean through
//                       to the far court: lancetCut(u) says how tall the hole is in column u (0 = kept), from row
//                       240 - cut up to row 240: build that bay's tracery round those holes and leave them dark.
//   pier     64 x 288   a pier or column from the floor line up, drawn either side of the shrine and in bare bays
//   stdA     96 x 202   a hanging (a standard, a chain of lamps, a sign) hung from its top row; stdB its sister
// paint a cell with cell(N, 'shrine', (img) => { ... }) in the cell's own coordinates.
// Look at the plate: node tools/art/panels/_sheet.mjs <district> <out dir>.
import { Img, C, clamp, lerp, hash, fbm } from '../px.mjs';
import { LIGHT } from '../rig.mjs';
import * as F from '../bosses/_forge.mjs';
import { ENV, INK } from '../palette.mjs';
export * from '../bosses/_forge.mjs';
export { Img, C, clamp, lerp, hash, fbm, LIGHT, ENV };

export const CELLS = { shrine: [0, 256, 320, 288], bayA: [320, 256, 160, 288], bayB: [480, 256, 160, 288], pier: [640, 256, 64, 288], stdA: [736, 256, 96, 202], stdB: [832, 256, 96, 202] };
export function cell(N, name, paint) {
  const [x, y, w, h] = CELLS[name], img = new Img(w, h); paint(img);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) N.d[(y + j) * N.w + x + i] = img.d[j * w + i];
  return img;
}
// the hole the game cuts in column u (-80..79 from the bay's middle) of a vista district's bayA: its height in px up
// from row 240 of the cell (0: the column is kept)
export const lancetCut = (u) => { const a = Math.abs(u); if (a > 46 || a % 31 < 3) return 0; return 104 + Math.floor(22 * Math.sqrt(1 - ((a % 31 - 15) / 16) ** 2)); };

const ix = (R, i) => R[clamp(Math.round(i), 0, R.length - 1)];
export { ix };

// ---------------------------------------------------------------- masonry, stone by stone
// ashlar(img, x, y, w, h, R, o): coursed, dressed stone over a rect (kept to o.in(x, y) if given). Every stone has its
// own width, a top arris that catches the light (worn away at one corner), a shaded foot and west edge; whole stones
// stand a step proud or lie a step back, damp gathers in patches (fbm), and a few carry a chip of two or three pixels.
// o: b (the face's step on R, 3), course (px, 12), min / max (a stone's width), seed, damp (0..1 how much of the wall
//    lies a step darker), chips (0..1), lit (false: a wall in a recess, no lit arris), foot (y below which it darkens)
export function ashlar(img, x0, y0, w, h, R, o = {}) {
  const b = o.b ?? 3, ch = o.course ?? 12, mn = o.min ?? 14, mx = o.max ?? 30, seed = o.seed ?? 7, damp = o.damp ?? 0.3, lit = o.lit !== false;
  for (let j = 0, row = 0; j < h; j += ch, row++) {
    let a = -Math.floor(hash(row, seed, 1) * mx);
    for (let n = 0; a < w; n++) {
      const sw = mn + Math.floor(hash(n, row, seed) * (mx - mn + 1)), proud = hash(n, row, seed + 3), worn = hash(n, row, seed + 5) > 0.5, chip = hash(n, row, seed + 7) < (o.chips ?? 0.16);
      const lvl = proud > 0.86 ? 1 : proud < 0.16 ? -1 : 0, cxp = a + 3 + Math.floor(hash(n, row, seed + 9) * Math.max(1, sw - 8)), cyp = 3 + Math.floor(hash(n, row, seed + 11) * Math.max(1, ch - 7));
      for (let jj = 0; jj < ch && j + jj < h; jj++) for (let i = Math.max(0, a); i < Math.min(w, a + sw); i++) {
        const x = x0 + i, y = y0 + j + jj; if (o.in && !o.in(x, y)) continue;
        const li = i - a, wet = fbm(x / 46, y / 30, seed + 13, 3) < damp * 0.62 ? -1 : 0;
        let t = b + lvl + wet;
        if (jj === ch - 1 || li === sw - 1) t = b - 2;                                             // the joint
        else if (jj === 0) t = lit && !(worn ? li < 3 : li > sw - 5) ? b + 1 + lvl : b + lvl + wet;      // the arris, a corner of it worn
        else if (li === 0 || jj === ch - 2) t = b - 1 + Math.min(0, lvl + wet);                    // the west edge and the foot in shade
        else if (lit && li === sw - 2 && proud > 0.5) t = b + 1 + lvl;                              // an east edge that stands clear
        if (chip && jj >= cyp && jj < cyp + 2 && li >= cxp && li < cxp + 3 - (jj - cyp)) t = b - 2;
        if (o.foot != null && y > o.foot) t -= 1;
        img.px(x, y, ix(R, t));
      }
      a += sw;
    }
  }
}

// ---------------------------------------------------------------- arches and niches
// how far (px) a point lies inside a two-centred pointed arch: > 0 inside. cx its middle, ys the springing row, w its
// half-width, k how pointed (0 a round arch, 0.55 the castle's, 1 a lancet)
export const archIn = (x, y, cx, ys, w, k = 0.55) => { const dx = Math.abs(x + 0.5 - cx); return y < ys ? w * (1 + k) - Math.hypot(dx + w * k, y + 0.5 - ys) : w - dx; };
export const archTop = (ys, w, k = 0.55) => ys - Math.sqrt((w * (1 + k)) ** 2 - (w * k) ** 2);
// niche(img, o): a pointed recess in a wall with its moulded frame. o: cx, ys (springing), base (the row it stands on),
// w (half-width of the opening + frame), k, R (the frame's stone), b (its step, 4), mould (px of frame, 12),
// back(x, y, d) -> colour of the recess wall at depth d px in from the frame (default: ashlar two steps down with the
// frame's shadow thrown across the top and the east side), voussoir (px of arc between joints, 15), drum (px between
// the jambs' bed joints, 18), seed. Returns { inside(x, y): depth into the recess or < 0 }.
export function niche(img, o) {
  const { cx, ys, base, w } = o, k = o.k ?? 0.55, R = o.R, b = o.b ?? 4, M = o.mould ?? 12, seed = o.seed ?? 3, top = Math.floor(archTop(ys, w, k));
  const back = new Img(img.w, img.h);
  ashlar(back, cx - w, top, w * 2, base - top, o.backR || R, { b: (o.b ?? 4) - 2, course: o.course ?? 12, seed: seed + 40, lit: false, damp: 0.45, chips: 0.1 });
  const Rr = w * (1 + k);
  for (let y = top; y < base; y++) for (let x = cx - w; x < cx + w; x++) {
    const d = archIn(x, y, cx, ys, w, k); if (d <= 0) continue;
    if (d > M) {                                                                                   // the recess wall
      const dd = d - M; let c = o.back ? o.back(x, y, dd) : back.get(x, y);
      if (!o.back) {                                                                               // the frame's shadow: under the head, and down the east side where the jamb stands between it and the light
        const east = x + 0.5 > cx, sh = y < ys ? (dd < 5 ? 2 : dd < 11 ? 1 : 0) : east ? (dd < 4 ? 2 : dd < 9 ? 1 : 0) : dd < 2 ? 1 : 0;
        if (sh) { const r = F.rampOf(c); if (r) c = ix(r.R, r.i - sh); }
      }
      if (c) img.px(x, y, c); continue;
    }
    // the frame: an outer fillet, a deep hollow, a roll, an inner fillet; lit by which way that stretch of it faces
    const dxs = x + 0.5 - cx, s = Math.sign(dxs) || 1;
    let nx, ny; if (y < ys) { const vx = Math.abs(dxs) + w * k, vy = y + 0.5 - ys, l = Math.hypot(vx, vy) || 1; nx = s * vx / l; ny = vy / l; } else { nx = s; ny = 0; }
    const lit = nx * LIGHT[0] + ny * LIGHT[1];                                                     // > 0: this stretch's outer face looks at the light
    let t;
    if (d < 2) t = b + (lit > 0.1 ? 2 : lit > -0.4 ? 1 : 0);                                        // outer fillet
    else if (d < 4.5) t = b - 2;                                                                    // hollow
    else if (d < 9) { const q = (d - 4.5) / 4.5; t = b + (lit > 0 ? (q < 0.45 ? 2 : q < 0.8 ? 1 : 0) : (q < 0.3 ? 0 : q < 0.7 ? 1 : -1)); }   // the roll turns over
    else if (d < 10) t = b - 2;
    else t = b + (lit > 0 ? -1 : 1);                                                                // inner fillet: its reveal faces the other way
    // joints: voussoirs radiate from the arch's centre, the jambs are laid in drums
    if (y < ys) { const ang = Math.atan2(ys - (y + 0.5), Math.abs(dxs) + w * k), arc = ang * Rr; if (Math.floor(arc / (o.voussoir ?? 15)) !== Math.floor((arc + 1) / (o.voussoir ?? 15)) && d < 9.5) t = Math.min(t, b - 2); }
    else if ((base - y) % (o.drum ?? 18) === 0 && d < 9.5) t = Math.min(t, b - 2);
    img.px(x, y, ix(R, t));
  }
  return { top, inside: (x, y) => archIn(x, y, cx, ys, w, k) - M };
}

// ---------------------------------------------------------------- moulded blocks: steps, plinths, capitals
// block(img, x, y, w, h, R, b, o): one dressed block, its top arris lit, east face a step up, west edge and foot a step
// down, bed joints every o.joint px along it (0 none), the arris chipped at o.chips places
export function block(img, x, y, w, h, R, b, o = {}) {
  const seed = o.seed ?? 1, J = o.joint ?? 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let t = j === 0 ? b + (o.dull ? 1 : 2) : i >= w - 2 ? b + 1 : i === 0 || j === h - 1 ? b - 1 : b;
    if (J && j > 0 && (i + Math.floor(hash(Math.floor(y / 7), seed, 2) * J)) % J === 0) t = b - 1;
    if (j === 0 && hash(Math.floor(i / 3), y, seed + 4) < (o.chips ?? 0.1)) t = b;                  // the arris bruised in threes
    if (o.wear && j === 0 && Math.abs(i - w / 2) < w * o.wear && hash(Math.floor(i / 4), y, seed + 6) < 0.5) t = b + 1;   // trodden down in the middle
    img.px(x + i, y + j, ix(R, t));
  }
}
// steps(img, cx, base, list, R, b): a flight seen from the front; list = [[halfWidth, height], ...] from the floor up.
// o.dull: no bright nosing (a dais in the back wall must not read as a ledge he can stand on)
export function steps(img, cx, base, list, R, b = 4, o = {}) {
  let y = base; list.forEach(([hw, h], n) => { y -= h; block(img, cx - hw, y, hw * 2, h, R, b - (list.length - 1 - n > 1 ? 1 : 0), { joint: o.joint ?? 34, seed: (o.seed ?? 1) + n, chips: 0.14, wear: o.dull ? 0 : 0.22, dull: o.dull }); });
  return y;
}
// moulding(img, cx, y, prof, R, b): a stack of horizontal mouldings centred on cx; prof = [[halfWidth, height, kind]],
// kind: 'f' a fillet (flat face), 'r' a roll (lit crown), 'h' a hollow (dark under the one above), 'c' a cove that
// spreads from the half-width of the one above to its own
export function moulding(img, cx, y, prof, R, b = 4) {
  let prev = prof[0][0];
  for (const [hw, h, kind = 'f'] of prof) {
    for (let j = 0; j < h; j++) { const t = h > 1 ? j / (h - 1) : 0, w2 = kind === 'c' ? Math.round(lerp(prev, hw, t)) : hw;
      for (let i = -w2; i < w2; i++) { const e = i >= w2 - 2, wst = i === -w2;
        let v = kind === 'r' ? (t < 0.34 ? b + 2 : t < 0.7 ? b + 1 : b - 1) : kind === 'h' ? b - 2 : kind === 'c' ? (t < 0.5 ? b - 1 : b) : j === 0 ? b + 2 : j === h - 1 && h > 2 ? b - 1 : b;
        if (e && kind !== 'h') v += 1; if (wst) v -= 1; img.px(cx + i, y + j, ix(R, v)); } }
    y += h; prev = hw;
  }
  return y;
}
// a shaft (a column's drum) from y0 to y1, half-width hw: a cylinder in hard bands, lit toward the east, with bed
// joints every `drum` px and flutes if o.flutes
export function shaft(img, cx, y0, y1, hw, R, b = 4, o = {}) {
  for (let y = y0; y < y1; y++) for (let i = -hw; i < hw; i++) { const q = (i + 0.5) / hw;      // -1 west .. 1 east
    let t = q > 0.72 ? b : q > 0.3 ? b + 2 : q > -0.15 ? b + 1 : q > -0.62 ? b : b - 1;
    if (o.flutes && ((i + hw) % o.flutes) === 0) t -= 1;
    if (o.drum && (y1 - y) % o.drum === 0) t = Math.min(t, b - 1);
    img.px(cx + i, y, ix(R, t)); }
}

// ---------------------------------------------------------------- cloth hung in folds
// cloth(img, top, hem, dye, o): a hanging between the polyline `top` and the polyline `hem` (as many points), cut in
// S folds in hard bands. dye(u, v, x, y) -> a ramp (or null for a hole) says what that thread is: so a border, a
// charge or a stripe is woven IN and folds with the cloth (u 0..1 across, v 0..1 down). o: folds 5, depth 0.3, base
// 0.5, lean, phase, rag (px the hem is torn by, in clusters), seed, sway (px the folds wander sideways down the fall)
export function cloth(img, top, hem, dye, o = {}) {
  const n = top.length, m = new Img(img.w, img.h); m.poly([...top, ...hem.slice().reverse()], F.ON);
  const b = m.bounds(); if (!b) return m; const Fo = o.folds ?? 5, dp = o.depth ?? 0.3, ph = o.phase ?? 0, lean = o.lean ?? 0.2, rag = o.rag || 0;
  const sub = (a, c) => [a[0] - c[0], a[1] - c[1]];
  const uv = (x, y) => { let best = null; for (let i = 0; i + 1 < n; i++) { const a = top[i], bb = top[i + 1], c = hem[i], d = hem[i + 1];
    for (let it = 0, v = 0.5; it < 2; it++) { const p0 = [lerp(a[0], c[0], v), lerp(a[1], c[1], v)], p1 = [lerp(bb[0], d[0], v), lerp(bb[1], d[1], v)], e = sub(p1, p0), l2 = e[0] * e[0] + e[1] * e[1] || 1, t = ((x - p0[0]) * e[0] + (y - p0[1]) * e[1]) / l2;
      const m0 = [lerp(a[0], bb[0], clamp(t)), lerp(a[1], bb[1], clamp(t))], m1 = [lerp(c[0], d[0], clamp(t)), lerp(c[1], d[1], clamp(t))], f = sub(m1, m0), f2 = f[0] * f[0] + f[1] * f[1] || 1; v = clamp(((x - m0[0]) * f[0] + (y - m0[1]) * f[1]) / f2);
      if (it === 1) { const err = Math.abs(t - clamp(t)); if (!best || err < best[2]) best = [(i + clamp(t)) / (n - 1), v, err]; } } }
    return best; };
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue; const q = uv(x + 0.5, y + 0.5); if (!q) continue; const [u, v] = q;
    if (rag && v > 1 - (rag / (b.h || 1)) * (0.25 + hash(Math.floor(u * Fo * 2.5), o.seed ?? 0, 11))) { m.px(x, y, 0); continue; }
    const R = dye(u, v, x, y); if (!R) { m.px(x, y, 0); continue; }
    const a = (u * Fo + ph + v * lean + Math.sin(v * 5 + u * 3) * (o.sway ?? 0.05)) * Math.PI * 2, wv = Math.sin(a), amp = dp * (0.4 + 0.6 * v), lit = -LIGHT[0] * Math.cos(a);
    const val = (o.base ?? 0.5) + wv * amp * 0.55 + lit * amp * 0.5 + (u - 0.5) * (o.turn ?? 0.1) - v * (o.fall ?? 0.05);
    img.px(x, y, F.tone(R, val));
  }
  return m;
}

// ---------------------------------------------------------------- leaded glass
// glass(img, inside, o): fill the pixels where inside(x, y) > 0 (px from the stone) with leaded glass. o.pane(x, y)
// -> [ramp, value 0..1] chooses each pixel's glass (paint a figure with it); the leading is a lattice of quarries
// o.quarry px wide (0: none; the pane function draws its own lead by returning null), each quarry a touch off its
// neighbours, the whole dimmer toward the foot, an iron saddle bar every o.bar px. o.lead: the came's colour.
export function glass(img, inside, o = {}) {
  const q = o.quarry ?? 12, lead = o.lead ?? ENV.deep[0], bar = o.bar ?? 44, [x0, y0, x1, y1] = o.box || [0, 0, img.w, img.h], seed = o.seed ?? 5;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
    const d = inside(x, y); if (d <= 0) continue;
    if (d < 1.5) { img.px(x, y, lead); continue; }
    const p = o.pane(x, y); if (!p) { img.px(x, y, lead); continue; }
    let [R, v] = p;
    if (q) { const a = x + y, c = x - y + 4096, ia = Math.floor(a / q), ic = Math.floor(c / q); if (a % q === 0 || c % q === 0) { img.px(x, y, lead); continue; }
      v += (hash(ia, ic, seed) - 0.5) * 0.3; if ((a % q) === 1 || (c % q) === 1) v += 0.08; }       // each quarry its own melt, a lit lip under the came
    if (bar && (y - y0) % bar === 0) { img.px(x, y, lead); continue; }
    v -= clamp((y - y0) / (y1 - y0) - 0.55) * 0.5;                                                 // the foot of a window is dim: grime, and the ground beyond
    img.px(x, y, F.tone(R, v));
  }
}

// ---------------------------------------------------------------- ironwork
// a wrought bar from a to b, t px thick: a dark body with a lit upper/east edge
export function bar(img, a, b, R, t = 2, bi = 2) {
  const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]))), vert = Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]);
  for (let k = 0; k <= n; k++) { const x = Math.round(lerp(a[0], b[0], k / n)), y = Math.round(lerp(a[1], b[1], k / n));
    for (let i = 0; i < t; i++) img.px(x + (vert ? i : 0), y + (vert ? 0 : i), ix(R, vert ? (i === t - 1 ? bi + 2 : bi) : (i === 0 ? bi + 2 : bi))); }
}
// a hanging chain of real links (the forge's): straight down from (x, y0) to y1
export const hang = (img, x, y0, y1, R, o = {}) => F.chain(img, [x, y0], [x, y1], R, o);

// ---------------------------------------------------------------- age
// stain(img, R, pts, o): damp or soot running down from points: each a streak `len` px long that narrows, one step
// down the pixel's own ramp, in clusters (never a lone pixel); only on what is already painted
export function stain(img, pts, o = {}) {
  for (const [x0, y0, len = 20, wd = 3] of pts) for (let j = 0; j < len; j++) { const w = Math.max(1, Math.round(wd * (1 - j / len))), off = Math.round(Math.sin(j * 0.21 + x0) * 0.8);
    for (let i = 0; i < w; i++) { const x = x0 + off + i, y = y0 + j, c = img.get(x, y); if (!(c >>> 24)) continue; const r = F.rampOf(c); if (r && r.i > 0 && hash(x >> 1, y >> 2, o.seed ?? 3) < 0.8) img.px(x, y, r.R[r.i - 1]); } }
}
// one step darker over a region where fn(x, y) is true (a cast shadow, a contact shadow), on what is already painted
export function shade(img, fn, steps = 1, box) {
  const [x0, y0, x1, y1] = box || [0, 0, img.w, img.h];
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = img.get(x, y); if (!(c >>> 24) || !fn(x, y)) continue; const r = F.rampOf(c); if (r) img.px(x, y, ix(r.R, r.i - steps)); }
}
// the last passes of a cell: no orphan pixels, then a dark line of the stone's own darkest tone round the whole piece
// (not along the cell's foot, where it meets the floor); says what the audit found
export function finish(img, o = {}) {
  F.despeckle(img, o);
  const a = F.audit(img);
  if (o.outline !== false) img.outline(o.ink ?? INK, { only: (x, y) => y < img.h - 1 || o.foot });
  if (a.off || a.soft) console.log(`  ${o.name || 'cell'}: ${a.off} px off the ramps ${a.offs.join(' ')}, ${a.soft} soft`);
  return a;
}

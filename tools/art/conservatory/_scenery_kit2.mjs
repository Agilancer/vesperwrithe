// The Thorn Conservatory: kit for the WALL, CEILING and FRONT-layer scenery (parts _scenery_w / _x / _y / _z). Read-only for everyone else.
// The look (docs/briefs/art-conservatory.md): the castle's glasshouses gone to thorn. Cast iron once painted white, now a dull grey-lilac in the
// green gloom and flaking to rust; old horticultural glass, dim and GREEN-tinged (never brighter than Straker), algae-furred, fogged; terracotta;
// brick flues and iron hot-water pipes with valves and gauges; BRIAR: black-red canes with small hooked thorns and dark leaves (the red never
// reads as blood). Light comes through the glass from the upper right: tops +2, east +1, west and feet -1. Outline ink ENV.leaf[0], selective.
// Never single-pixel noise: flakes, stains, algae and wear sit in 2..5 px clusters placed where water runs, heat burns and hands touch.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp };
export const OL = E.leaf[0];
export const I = E.iron, RU = Z.rust, BZ = E.bronze, GD = E.gold, WD = E.wood, BK = E.bark, LF = E.leaf, GR = E.grass, ST = E.stone, DP = E.deep,
  MO = E.moon, MS = E.mist, VG = E.verdigris, FS = E.firestone, EA = E.earth, CR = E.creamH, LM = E.limeH, IC = E.ice, GL = E.glass, WA = E.water;
export const NT = Z.flesh, RB = Z.ragB, RG = Z.rag, DT = Z.dirt, BN = Z.bone, FB = Z.fleshB, RT = Z.rot, SH = Z.shroud, HR = Z.hair, LE = HP.leather;
// white-painted cast iron in the green dusk, ordered dark to light (master-ramp colours only); the top value only on lit arrises
export const PW = [E.deep[2], Z.fleshB[0], Z.fleshB[1], Z.fleshB[2], Z.bone[1], Z.bone[2]];
// old horticultural glass: dim, green-tinged (dark to light); the moon only in thin edge lines
export const GZ = [E.glass[0], E.leaf[2], E.verdigris[0], E.grass[2], E.verdigris[1], E.verdigris[2], E.moon[0]];
// terracotta (dark to light): firestone into rust
export const TC = [E.firestone[1], E.firestone[2], E.firestone[3], E.firestone[4], Z.rust[3], Z.rust[4]];
// briar cane: black-red, the red only on the lit ridge (never a blood red)
export const BRI = [E.bark[0], E.bark[1], Z.rot[0], Z.rot[1], Z.rot[2]];
// dull brass (dark to light)
export const BRS = [E.bronze[1], E.bronze[2], E.bronze[3], E.bronze[4], E.gold[2], E.bronze[5]];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const LX = 0.6, LY = -0.8;                       // the light, upper right (screen y down)

// a prop: fn(img) paints (leave 1 px free round it for the outline) and may return flame points; after(img) paints over the outline
export function mk(w, h, fn, after, o = {}) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (after) after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, at, paint, extra = {}) => ({ k, title, at, paint, ...extra });
// a wall item whose lowest edge sits `foot` px over the floor (the engine mounts wall pieces 48 up by default; the baker crops, so the anchor carries the lift)
export function lift(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)], foot }; }
export const front = (k, title, paint) => item(k, title, 'floor', paint, { layer: 'front' });
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
const RAMPS = [PW, GZ, TC, BRI, BRS, I, RU, BZ, GD, WD, BK, LF, GR, NT, RB, RG, DT, BN, FB, RT, EA, CR, LM, ST, DP, MS, VG, FS, IC, GL, MO, SH, HR, LE, WA], LOOK = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
// one colour stepped d tones along its own ramp
export const step = (c, d) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : c; };
// step painted pixels in a rect d tones (negative: darker), each along its own ramp; test(x, y) may veto
export function shade(img, x, y, w, h, d = -1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; img.px(X, Y, step(img.get(X, Y), d)); } }
export const stepAt = (img, x, y, d) => { if (img.a(x, y)) img.px(x, y, step(img.get(x, y), d)); };

// ---------------------------------------------------------------- blocks, bars, bolts
// a lit block (top +hi, east +1, foot -1, west -1)
export function block(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1 && w > 1) t += o.rt ?? 1; if (j === h - 1 && h > 1) t -= o.lo ?? 1; else if (i === 0 && w > 2) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a flat bar: lit on top (horizontal) or east (vertical)
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } return img; }
// a bolt or rivet head, 2 x 2, lit upper right
export function bolt(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 2)); img.px(x + 1, y + 1, idx(R, b - 1)); }
// a hex nut seen face-on, 3 x 3
export function nut(img, x, y, R = I, b = 3) { img.px(x + 1, y, idx(R, b + 1)); img.px(x + 2, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); img.px(x + 2, y + 1, idx(R, b + 1)); img.px(x, y + 2, idx(R, b - 2)); img.px(x + 1, y + 2, idx(R, b - 1)); }
// a round-bar ring seen face-on, shaded as a torus under the light; o.sy squashes it, o.skip(x, y) leaves gaps
export function ring(img, cx, cy, r0, r1, R = I, b = 3, o = {}) { const rm = (r0 + r1) / 2, hw = (r1 - r0) / 2;
  for (let y = Math.floor(cy - r1 - 1); y <= Math.ceil(cy + r1 + 1); y++) for (let x = Math.floor(cx - r1 - 1); x <= Math.ceil(cx + r1 + 1); x++) { const dx = x + 0.5 - cx, dy = (y + 0.5 - cy) / (o.sy ?? 1), d = Math.hypot(dx, dy); if (d < r0 || d > r1) continue;
    if (o.skip && o.skip(x, y)) continue; const across = (d - rm) / hw, nx = (dx / d) * across, ny = (dy / d) * across, nz = Math.sqrt(Math.max(0, 1 - across * across)), l = nx * LX + ny * LY + nz * 0.55;
    img.px(x, y, idx(R, b + (l > 0.75 ? 2 : l > 0.35 ? 1 : l > -0.1 ? 0 : -1))); }
  return img; }
// a flat disc (a plate, a dial, a flange) face-on: lit rim on the upper right, shadowed rim lower left
export function disc(img, cx, cy, r, R, b, o = {}) { for (let y = Math.floor(cy - r - 1); y <= Math.ceil(cy + r + 1); y++) for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue;
    const l = (dx * LX + dy * LY) / Math.max(0.5, d); let t = b; if (d > r - (o.rim ?? 1.1)) t += l > 0.3 ? 1 : l < -0.3 ? -1 : 0; img.px(x, y, idx(R, t)); } return img; }

// ---------------------------------------------------------------- paths, cords, rods
// a Catmull-Rom path through pts, sampled every ~step px: [[x, y, s(arc length), tx, ty]]
export function path(pts, step = 0.25) { const out = []; let s = 0, px = null, py = null;
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(2, Math.ceil(L / step));
    for (let k = 0; k <= n; k++) { if (i > 0 && k === 0) continue; const t = k / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      const x = f(p0[0], p1[0], p2[0], p3[0]), y = f(p0[1], p1[1], p2[1], p3[1]); if (px !== null) s += Math.hypot(x - px, y - py); px = x; py = y; out.push([x, y, s]); } }
  for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; out[i].push((b[0] - a[0]) / L, (b[1] - a[1]) / L); }
  return out; }
// the normal of a tangent that faces the light
const litN = (tx, ty) => { let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; } return [nx, ny]; };
// a cord, wire, stem or rope along pts, w px thick: the up-right side lit; o.lay > 0 notches the lay of a rope every `lay` px; o.from / o.to clip it
export function cord(img, pts, o = {}) { const w = o.w ?? 2, R = o.R || RB, b = o.b ?? 2, per = o.lay ?? 0, P = path(pts);
  for (const [x, y, s, tx, ty] of P) { if (o.from !== undefined && s < o.from) continue; if (o.to !== undefined && s > o.to) continue; const [nx, ny] = litN(tx, ty);
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, side = w === 1 ? 0 : (k === w - 1 ? 1 : k === 0 ? -1 : 0), notch = per && (((Math.floor(s + k) % per) + per) % per === per - 1);
      img.px(Math.round(x + nx * off), Math.round(y + ny * off), idx(R, b + side - (notch ? 1 : 0))); } }
  return P; }
// a round rod or pipe between two points (rasterised at its angle), d px across, banded across its width (cylTone), lit up-right.
// o.collars: [s, ...] arc positions of socket joints (a collar 2 px proud, 3 long); o.put(x, y, t, u) to paint it yourself
export function rod(img, x0, y0, x1, y1, d, R, b, o = {}) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, tx = dx / L, ty = dy / L, [nx, ny] = litN(tx, ty), n = Math.ceil(L * 3);
  for (let q = 0; q <= n; q++) { const s = L * q / n, px = x0 + tx * s, py = y0 + ty * s, col = (o.collars || []).some((c) => Math.abs(s - c) < 1.6), D = d + (col ? 2 : 0);
    for (let k = 0; k < D; k++) { const off = k - (D - 1) / 2, u = (k + 0.5) / D; let t = b + (D >= 3 ? cylTone(u) : (k === D - 1 ? 1 : 0)); if (col && Math.abs(s - (o.collars.find((c) => Math.abs(s - c) < 1.6))) > 0.9) t -= 1;
      const X = Math.round(px + nx * off), Y = Math.round(py + ny * off); if (o.put) o.put(X, Y, t, u, s); else img.px(X, Y, idx(R, t)); } }
  return img; }
// a quarter (or any arc) of bent pipe: centre (cx, cy), bend radius r, from angle a0 to a1 (radians, 0 = east, y down), d across
export function bend(img, cx, cy, r, a0, a1, d, R, b, o = {}) { const n = Math.ceil(Math.abs(a1 - a0) * (r + d) * 3);
  for (let q = 0; q <= n; q++) { const a = a0 + (a1 - a0) * q / n; for (let k = 0; k < d * 2; k++) { const rr = r - (d - 1) / 2 + k / 2, X = Math.round(cx + Math.cos(a) * rr - 0.5), Y = Math.round(cy + Math.sin(a) * rr - 0.5);
      const nx = Math.cos(a), ny = Math.sin(a), facing = nx * LX + ny * LY, u = (rr - (r - (d - 1) / 2)) / d, uu = facing >= 0 ? u : 1 - u; const t = b + cylTone(cl(uu, 0, 0.999));
      if (o.put) o.put(X, Y, t, uu); else img.px(X, Y, idx(R, t)); } }
  return img; }
// one chain link sprite: face-on or edge-on, h (across), v (down), d (down-right), u (up-right); lit where it faces up-right
const LINKS = { h: [['.####.', '#....#', '#....#', '.####.'], ['#####', '#####']], v: [['.##.', '#..#', '#..#', '#..#', '#..#', '.##.'], ['##', '##', '##', '##', '##']],
  d: [['.##..', '#..#.', '#...#', '.#..#', '..##.'], ['##..', '.##.', '..##']], u: [['..##.', '.#..#', '#...#', '#..#.', '.##..'], ['..##', '.##.', '##..']] };
export function linkAt(img, cx, cy, dir, face, R = I, b = 3) { const g = LINKS[dir][face ? 0 : 1], h = g.length, w = g[0].length, x0 = Math.round(cx - w / 2), y0 = Math.round(cy - h / 2);
  g.forEach((r, j) => { for (let i = 0; i < w; i++) { if (r[i] !== '#') continue; const dx = i + 0.5 - w / 2, dy = j + 0.5 - h / 2; let l = (dx * LX + dy * LY) / Math.max(0.5, Math.hypot(dx, dy));
    if (!face) { if (dir === 'h') l = j === 0 ? 1 : -1; else if (dir === 'v') l = i === w - 1 ? 1 : -1; else l = (i + (dir === 'd' ? -j : j)) > (dir === 'd' ? 0 : w - 2) ? 1 : -1; }
    img.px(x0 + i, y0 + j, idx(R, b + (l > 0.35 ? 1 : l < -0.35 ? -1 : 0))); } }); }
// chain links along a path every sp px, alternately face and edge, each turned to the nearest of the four directions
export function links(img, pts, o = {}) { const sp = o.sp ?? 4.5, R = o.R || I, b = o.b ?? 3, P = path(pts, 0.25); let next = o.start ?? 0, k = o.ph ?? 0;
  for (const [x, y, d, tx, ty] of P) { if (d < next) continue; next += sp; const ax = Math.abs(tx), ay = Math.abs(ty), dir = ay < 0.38 ? 'h' : ax < 0.38 ? 'v' : (tx * ty > 0 ? 'd' : 'u'); linkAt(img, x, y, dir, k++ % 2 === 0, R, b); }
  return P; }
// a ceiling plate on the top row with a forged eye under it (x centre); returns the y under the eye
export function ceilEye(img, x, w = 9, R = I) { block(img, x - (w >> 1), 0, w, 3, R, 2, { hi: 1 }); bolt(img, x - (w >> 1) + 1, 0, R, 3); bolt(img, x + (w >> 1) - 2, 0, R, 3);
  img.px(x, 3, R[4]); img.px(x - 1, 3, R[2]); ring(img, x, 6, 1.3, 3, R, 3); return 9; }
// a forged S-hook or J-hook from (x, y): shank down then a curl opening to the right (o.left: to the left); returns the y of its bowl
export function hook(img, x, y, len = 4, o = {}) { const R = o.R || I, b = o.b ?? 3, f = o.left ? -1 : 1;
  for (let j = 0; j < len; j++) { img.px(x, y + j, idx(R, b - 1)); img.px(x + 1, y + j, idx(R, b + 1)); }
  const pts = [[0, len], [0, len + 1], [1, len + 2], [2, len + 2], [3, len + 1], [3, len]];
  pts.forEach(([dx, dy], i) => { const X = x + (f > 0 ? dx : 1 - dx), Y = y + dy; img.px(X, Y, idx(R, b + (i < 2 ? -1 : i < 4 ? 0 : 1))); });
  img.px(x + (f > 0 ? 3 : -2), y + len - 1, idx(R, b + 2)); return y + len + 2; }

// ---------------------------------------------------------------- timber
// a board: horizontal (default) or vertical (o.vert). Grain runs ALONG the board in 3..8 px dashes, a lit top (or east) edge, a dark foot (or west)
export function board(img, x, y, w, h, R, b, o = {}) { const vert = !!o.vert, seed = o.seed ?? 1, L = vert ? h : w, A = vert ? w : h;
  for (let a = 0; a < A; a++) for (let s = 0; s < L; s++) { const X = vert ? x + a : x + s, Y = vert ? y + s : y + a; let t = b;
    const edgeLit = vert ? a === A - 1 : a === 0, edgeDark = vert ? a === 0 : a === A - 1;
    if (edgeLit && A > 1) t += vert ? 1 : (o.hi ?? 1); else if (edgeDark && A > 2) t -= 1;
    else { const seg = Math.floor((s + H(a, 7, seed) * 9) / (4 + Math.floor(H(a, 3, seed) * 4))), g = H(seg, a, seed + 11); if (g > 0.82) t -= 1; else if (g < 0.08) t += 1; }
    if (!vert && s === 0 && o.ends !== false) t -= 1;
    img.px(X, Y, idx(R, t)); }
  return img; }

// ---------------------------------------------------------------- paint, rust, wet
// flake the paint off painted iron: clusters (2..5 px) where the paint has lifted show iron, the larger ones rust at their heart; only over PW
// pixels inside the rect; dens 0..1; o.rust biases to rust
export function flake(img, x, y, w, h, seed = 1, dens = 0.25, o = {}) { const isPW = (c) => PW.includes(c);
  for (let j = 0; j < h; j += 2) for (let i = 0; i < w; i += 3) { const r = H(x + i, y + j, seed); if (r > dens) continue; const cx = x + i + Math.floor(H(i, j, seed + 1) * 3), cy = y + j + Math.floor(H(i, j, seed + 2) * 2), big = r < dens * 0.35;
    const cells = big ? [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1]] : [[0, 0], [1, 0], [1, 1]];
    for (const [a, bb] of cells) { const X = cx + a, Y = cy + bb, c = img.get(X, Y); if (!img.a(X, Y) || !isPW(c)) continue; const t = PW.indexOf(c);
      img.px(X, Y, big && a === 1 && bb === 0 ? (o.rust === false ? I[3] : RU[t >= 3 ? 2 : 1]) : idx(I, t >= 3 ? 3 : 2)); }
    // the paint's lifted lip catches the light on the up-right edge of the flake
    const lip = [cx + (big ? 3 : 2), cy - 1]; if (img.a(lip[0], lip[1]) && isPW(img.get(lip[0], lip[1])) && H(cx, cy, seed + 4) > 0.5) img.px(lip[0], lip[1], PW[Math.min(5, PW.indexOf(img.get(lip[0], lip[1])) + 1)]); } }
// a rust run 1..2 wide from (x, y) down `len` px over painted pixels (it widens and dulls toward its foot)
export function rustRun(img, x, y, len, w = 1) { for (let j = 0; j < len; j++) for (let i = 0; i < w + (j > len * 0.5 ? 1 : 0); i++) { const X = x + i - (j > len * 0.5 ? (i === w ? 0 : 0) : 0), Y = y + j; if (img.a(X, Y)) img.px(X, Y, j > len - 3 ? RU[1] : i === 0 ? RU[1] : RU[2]); } }
export function rustSpot(img, x, y, big = false) { over(img, x, y, RU[1]); over(img, x + 1, y, RU[2]); over(img, x, y + 1, RU[0]); over(img, x + 1, y + 1, RU[1]); if (big) { over(img, x + 2, y + 1, RU[1]); over(img, x + 1, y + 2, RU[0]); } }
// limescale or a water stain down a face from a leak: a pale crust run (o.lime) or a dark wet run
export function weep(img, x, y, len, lime = true) { for (let j = 0; j < len; j++) { const X = x + (j > len * 0.6 ? 1 : 0), Y = y + j; if (!img.a(X, Y)) continue; img.px(X, Y, lime ? (j < 2 ? LM[1] : j > len - 2 ? LM[0] : (j % 4 === 1 ? LM[1] : LM[0])) : step(img.get(X, Y), -1)); if (lime && j < len * 0.4) over(img, X + 1, Y, LM[0]); } }

// ---------------------------------------------------------------- glass
// a pane of old glass over a rect (or a mask test): green-tinged and dim, a darker body toward the bottom left where the algae film thickens,
// a cleaner band up right, a few condensation runs beading at their foot, a thin moon line on the lit (upper and east) edges; o.behind(x, y) -> a
// colour index for something dark pressing behind the glass (leaves), o.crack [[x, y], ...] a crack line
export function pane(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1, inn = o.test || (() => true);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!inn(X, Y)) continue; const u = (i + 0.5) / w, v = (j + 0.5) / h;
    let t = 2 + ((u - v) > 0.25 ? 1 : (u - v) < -0.45 ? -1 : 0);                  // a broad cleaner sweep toward the light
    const alg = v + H(i >> 1, 3, seed) * 0.35 > 0.86 || (u < 0.12 && H(4, j >> 1, seed) > 0.45);   // algae film at the foot and the west edge
    if (alg) t = 1;
    if (o.behind) { const bt = o.behind(X, Y); if (bt !== undefined && bt !== null) t = Math.min(t, bt); }
    let c = GZ[cl(t, 0, 4)]; if (alg && !o.noAlgae) c = H(i >> 1, j >> 1, seed + 3) > 0.5 ? GR[1] : GR[2];
    img.px(X, Y, c); }
  // condensation runs: a few vertical 1 px threads from mid-pane, a bead (2 px) at the foot; never even
  for (let k = 0; k < (o.runs ?? Math.max(1, Math.round(w / 7))); k++) { const rx = x + 1 + Math.floor(H(k, 1, seed + 5) * (w - 2)), ry = y + Math.floor(h * (0.2 + H(k, 2, seed + 5) * 0.35)), len = Math.floor(h * (0.25 + H(k, 3, seed + 5) * 0.3));
    for (let j = 0; j < len; j++) if (inn(rx, ry + j) && img.a(rx, ry + j)) img.px(rx, ry + j, j > len - 3 ? GZ[5] : GZ[4]);
    if (inn(rx + 1, ry + len - 1)) over(img, rx + 1, ry + len - 1, GZ[4]); }
  // the lit edges: a thin moon line along the top and the east side, broken where the putty has gone
  if (o.edge !== false) { for (let i = 1; i < w - 1; i++) if (inn(x + i, y) && H(i >> 2, 9, seed) > 0.25 && i > w * 0.35) img.px(x + i, y, i > w * 0.7 ? GZ[6] : GZ[5]);
    for (let j = 1; j < h - 1; j++) if (inn(x + w - 1, y + j) && j < h * 0.6 && H(j >> 2, 11, seed) > 0.3) img.px(x + w - 1, y + j, j < h * 0.3 ? GZ[6] : GZ[5]); }
  for (const [cx, cy] of o.crack || []) if (img.a(cx, cy)) { img.px(cx, cy, GZ[0]); over(img, cx + 1, cy - 1, GZ[5]); } }

// ---------------------------------------------------------------- growth
// one leaf rasterised at its angle from its stalk end (x, y) along (dx, dy), len long, w half-wide; lit half (toward the light) a step up, a
// darker midrib, a lit tip; o.serr notches the margin every 2 px (nettle, rose); o.heart widens the base (nettle); R ramp, b base
export function leaf(img, x, y, dx, dy, len, w, R, b, o = {}) { const L = Math.hypot(dx, dy) || 1, ax = dx / L, ay = dy / L, [nx, ny] = litN(ax, ay), r = Math.ceil(len + w + 2);
  for (let Y = Math.floor(y - r); Y <= Math.ceil(y + r); Y++) for (let X = Math.floor(x - r); X <= Math.ceil(x + r); X++) { const rx = X + 0.5 - x, ry = Y + 0.5 - y, v = rx * ax + ry * ay, u = rx * nx + ry * ny;
    if (v < 0 || v > len) continue; const f = v / len; let hw = w * Math.pow(Math.sin(Math.PI * Math.min(1, o.heart ? f * 0.85 + 0.15 : f)), o.heart ? 0.55 : 0.75) * (o.heart && f < 0.25 ? 1.15 : 1);
    if (o.serr && Math.floor(v) % 2 === 1) hw -= 0.6; if (Math.abs(u) > hw + 0.2) continue;
    let t = b + (u > 0.35 ? 1 : u < -hw * 0.55 ? -1 : 0); if (Math.abs(u) < 0.5 && v > 1 && v < len - 1 && o.rib !== false) t = b - 1 + (u > 0 ? 1 : 0);
    if (f > 0.8 && u > 0) t += 1; if (o.put) o.put(X, Y, idx(R, t)); else img.px(X, Y, idx(R, t)); }
  return img; }
// a briar cane along pts, w px thick (2 or 3): black-red, its lit ridge the only red; small hooked thorns every ~5..8 px on alternate sides, each
// a broad dark base on the cane and a pale tip hooked BACK toward the root (o.root: 'start' (default) or 'end' says which end of pts is the root);
// returns the path. o.thorns: false to skip them; o.dead: a dead cane (grey-brown bark, no red)
export function cane(img, pts, o = {}) { const w = o.w ?? 2, P = path(pts, 0.3), R = o.dead ? [BK[0], BK[1], BK[2], BK[3], RG[2]] : BRI, b = o.b ?? 2, seed = o.seed ?? 1;
  const L = P[P.length - 1][2], rootEnd = o.root === 'end';
  for (const [x, y, s, tx, ty] of P) { const [nx, ny] = litN(tx, ty), taper = (rootEnd ? s : L - s) < 6 && w > 1 ? w - 1 : w;
    for (let k = 0; k < taper; k++) { const off = k - (taper - 1) / 2, side = taper === 1 ? 0 : k === taper - 1 ? 1 : k === 0 ? -1 : 0; img.px(Math.round(x + nx * off), Math.round(y + ny * off), idx(R, b + side + (side > 0 && H(Math.floor(s / 4), 1, seed) > 0.6 ? 1 : 0))); } }
  if (o.thorns !== false) { const gap = o.gap ?? 6; let k = 0;
    for (let s0 = 3 + H(1, 2, seed) * 3; s0 < L - 3; s0 += gap - 1 + H(k, 3, seed) * 3, k++) { const p = P.find((q) => q[2] >= s0); if (!p) break; const [x, y, , tx, ty] = p, sgn = k % 2 ? 1 : -1, nx = -ty * sgn, ny = tx * sgn;
      const bx = tx * (rootEnd ? 1 : -1), by = ty * (rootEnd ? 1 : -1);                 // back toward the root
      const ho = w / 2 + 0.6, X0 = x + nx * ho, Y0 = y + ny * ho; img.px(Math.round(X0), Math.round(Y0), idx(R, b)); img.px(Math.round(X0 + bx), Math.round(Y0 + by), idx(R, b));
      const X1 = X0 + nx * 1.1 + bx * 1.2, Y1 = Y0 + ny * 1.1 + by * 1.2, lit = nx * LX + ny * LY > 0; img.px(Math.round(X1), Math.round(Y1), lit ? BN[1] : BN[0]);
      if (o.long) img.px(Math.round(X1 + bx), Math.round(Y1 + by), BN[0]); } }
  return P; }
// a briar leaf: a stalk off the cane and three (or five) small serrated leaflets, dark and glossy (leaf / grass), the lit one a step up;
// (x, y) on the cane, (dx, dy) the way the stalk points
export function briarLeaf(img, x, y, dx, dy, o = {}) { const L = Math.hypot(dx, dy) || 1, ax = dx / L, ay = dy / L, n5 = o.five, len = o.len ?? 4, sz = o.sz ?? 3;
  for (let s = 0; s <= len; s++) img.px(Math.round(x + ax * s), Math.round(y + ay * s), BRI[2]);
  const ex = x + ax * len, ey = y + ay * len, R = o.R || LF, b = o.b ?? 2, put = (X, Y, c) => img.px(X, Y, c);
  leaf(img, ex, ey, ax, ay, sz + 1, 1.4, R === LF ? GR : R, b, { serr: true });
  for (const sg of n5 ? [1, -1, 1, -1] : [1, -1]) { const back = n5 && Math.abs(sg) && (o._k = (o._k || 0) + 1) > 2 ? 2 : 0, px = -ay * sg, py = ax * sg;
    leaf(img, ex - ax * (1 + back), ey - ay * (1 + back), px * 0.8 + ax * 0.6, py * 0.8 + ay * 0.6, sz, 1.2, R, b, { serr: true, put }); } }
// a fern frond along pts: a rachis (stipe) with pinnae to either side every ~2 px, each a short blade leaning toward the tip, longest a third
// of the way out, tapering to the tip; the upper (lit) pinnae a step up; o.curl: the tip curls under; R / b ramp and base
export function frond(img, pts, o = {}) { const P = path(pts, 0.3), L = P[P.length - 1][2], R = o.R || GR, b = o.b ?? 3, maxP = o.p ?? 4, gap = o.gap ?? 2, seed = o.seed ?? 1, bare = o.bare ?? 2;
  for (const [x, y, s] of P) img.px(Math.round(x), Math.round(y), idx(R, b - 1));
  for (let s0 = bare; s0 < L - 1; s0 += gap) { const p = P.find((q) => q[2] >= s0); if (!p) break; const [x, y, , tx, ty] = p, f = s0 / L, plen = Math.max(1, maxP * (f < 0.35 ? 0.55 + f * 1.3 : (1 - f) * 1.45)) * (0.85 + H(Math.floor(s0), 1, seed) * 0.3);
    for (const sg of [1, -1]) { const nx = -ty * sg, ny = tx * sg, lit = nx * LX + ny * LY > 0; for (let q = 1; q <= plen; q++) { const X = Math.round(x + nx * q + tx * q * 0.45), Y = Math.round(y + ny * q + ty * q * 0.45); img.px(X, Y, idx(R, b + (lit ? (q > plen - 1.5 ? 1 : 0) : -1) + (q === 1 ? 0 : 0))); } } }
  return P; }

// ---------------------------------------------------------------- lettering gone past reading
// worn sign-writing or a pencilled label: runs of narrow strokes (full, upper, lower) in words of uneven length, some faded; never glyphs
export function scrawl(img, x, y, w, h, seed, ink, dim) { let cx = x, wl = 2 + Math.floor(H(x, y, seed) * 4), last = '';
  while (cx < x + w) { if (wl <= 0) { cx += 2; wl = 2 + Math.floor(H(cx, y, seed + 1) * 5); last = ''; continue; }
    const r = H(cx, y, seed + 2); let k = r < 0.5 ? 'f' : r < 0.75 ? 'u' : 'l'; if (k === last && k !== 'f') k = 'f';
    const y0 = k === 'l' ? (h > 2 ? 1 : h - 1) : 0, y1 = k === 'u' ? (h > 2 ? h - 2 : 0) : h - 1;
    if (H(cx, y >> 1, seed + 3) < 0.9) for (let j = y0; j <= y1; j++) img.px(cx, y + j, H(cx >> 1, y + j, seed + 4) > 0.7 ? dim : ink);
    last = k; cx++; wl--; } }
// a turned body about cx from y0 down: prof = [[dy, halfWidth], ...]; banded across its width under the light. Returns the spans [y, x0, x1]
export function lathe(img, cx, y0, prof, R, b, o = {}) { const spans = [];
  for (let k = 0; k + 1 < prof.length; k++) { const [ya, ha] = prof[k], [yb, hb] = prof[k + 1];
    for (let yy = ya; yy < yb || (k === prof.length - 2 && yy === yb); yy++) { const hw = yb === ya ? hb : lerp(ha, hb, (yy - ya) / (yb - ya)), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw) - 1; if (x1 < x0) continue; spans.push([y0 + yy, x0, x1]);
      for (let X = x0; X <= x1; X++) { const u = (X - x0 + 0.5) / (x1 - x0 + 1); const t = b + cylTone(u) + (o.tone ? o.tone(X, y0 + yy, u, yy) || 0 : 0); img.px(X, y0 + yy, idx(R, t)); } } }
  return spans; }
// a stamp of rows: '.' empty, digits are tone offsets from b on ramp R ('4' = b, '5' = b + 1, '3' = b - 1 ...)
export function stampT(img, rows, x, y, R, b) { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch === '.' || ch === ' ') continue; img.px(x + i, y + j, idx(R, b + (+ch) - 4)); } }); }
// Bayer dither, only for glow and haze (ART_BIBLE rule 3)
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
export const bay = (x, y) => BAY[((y & 3) << 2) | (x & 3)] / 16;

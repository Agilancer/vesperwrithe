// The Ossuary Catacombs' surface kit (SURF builder): painting on a square torus S (64 or 128), master ramps only (ENV / ZOMBIE),
// one light from the upper right (tops and east faces up a step, feet and west faces down), hard bands, clusters never single pixels.
// The catacombs are CUT BY PICK in soft golden-brown TUFA (lampstone, fleshC, dirt): no courses, pick marks in darker bands, soft
// rounded arrises; what the monks BUILT (bone walls, stone ossuaries, ribs) is laid in the castle's 8 px courses. Bone is held down:
// plum hollows carry the form, the ivory only on lit crowns. Soot is deep; plaster limeH; the loculi's tiles rust and firestone.
import { Img, hash, rng } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { idx } from '../env.mjs';
export { Img, hash, rng, idx, E, Z };

export const TF = E.lampstone, TG = Z.fleshC, DT = Z.dirt, BN = Z.bone, CR = E.creamH, FB = Z.fleshB, DP = E.deep, LM = E.limeH, RU = Z.rust,
  FS = E.firestone, BT = Z.boot, MO = E.moon, OC = Z.ragB, CP = E.carpet, CPP = E.carpetPool, HL = E.hall, EA = E.earth, PO = E.pool, WA = E.water,
  WD = E.wood, IR = E.iron, ST = E.stone, MB = E.marble, VG = E.verdigris, GF = Z.flesh, SH = Z.shroud, BZ = E.bronze;
export const BB = [HL[1], DT[1], DT[2], DT[3], DT[4], CR[2], BN[2]];          // bone stained brown by the earth it lay in
// bone as the wall shows it: plum hollow, plum-grey shade, aged cream body, ivory crown (composite ramps, every step a master colour)
export const BW = [HL[1], HL[2], CR[0], CR[1], CR[2], BN[2], BN[3]];        // warm aged bone (most of the walls)
export const BC = [DP[1], FB[0], BN[0], FB[2], BN[1], BN[2], BN[3]];        // cool grey bone (older, damp)
// bone as the critics want it read: plum hollows, a mauve half-shade (never olive), a tan body, cream light, ivory crowns only
export const BI = [HL[1], HL[2], HL[4], CR[1], CR[2], BN[2], BN[3]];

// ---- the torus
export const wrap = (a, n) => ((Math.round(a) % n) + n) % n;
export const mkI = (S, R, t) => { const im = new Img(S, S); if (R) im.d.fill(idx(R, t)); return im; };
export const P = (im, x, y, c) => { im.d[wrap(y, im.h) * im.w + wrap(x, im.w)] = c; };
export const G = (im, x, y) => im.d[wrap(y, im.h) * im.w + wrap(x, im.w)];
export const rect = (im, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, typeof c === 'function' ? c(i, j) : c); };
export function line(im, x0, y0, x1, y1, c) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy;
  for (;;) { if (typeof c === 'function') c(x0, y0); else P(im, x0, y0, c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
}
// every master colour knows its ramp: lift moves a pixel d steps along its own ramp (stays on the palette)
const MAP = new Map(); for (const T of [E, Z]) for (const R of Object.values(T)) if (Array.isArray(R)) R.forEach((c, i) => { if (!MAP.has(c)) MAP.set(c, [R, i]); });
export const rampOf = (c) => MAP.get(c);
export const lift = (im, x, y, d) => { const e = MAP.get(G(im, x, y)); if (e) P(im, x, y, e[0][Math.max(0, Math.min(e[0].length - 1, e[1] + Math.round(d)))]); };
// a whole picture (or rows y0..y1) set back d steps (number or fn(x, y)) along each pixel's ramp
export function shade(im, d, y0 = 0, y1 = im.h) {
  for (let y = y0; y < y1; y++) for (let x = 0; x < im.w; x++) { const dd = typeof d === 'function' ? d(x, y) : d; if (dd) lift(im, x, y, dd); }
  return im;
}
// a smooth periodic field in about [-1, 1] on the S torus; mx, my the largest whole frequencies across and down (low mx: flat lenses)
export function field(seed, S, n = 4, mx = 3, my = mx) {
  const T = []; for (let k = 0; k < n; k++) { let fx = Math.round((hash(k, 1, seed) * 2 - 1) * mx), fy = Math.round((hash(k, 2, seed) * 2 - 1) * my); if (!fx && !fy) fy = 1; T.push([fx, fy, hash(k, 3, seed) * 6.2832, 1 / (1 + 0.3 * (Math.abs(fx) + Math.abs(fy)))]); }
  const norm = T.reduce((s, t) => s + t[3], 0);
  return (x, y) => { let s = 0; for (const [fx, fy, ph, a] of T) s += a * Math.cos((6.2832 * (fx * x + fy * y)) / S + ph); return s / norm; };
}
// an irregular blot: f(x, y, e) for every pixel inside an ellipse whose rim wobbles (e 0..1 from the centre)
export function blot(im, cx, cy, rx, ry, seed, f, wob = 0.18) {
  for (let y = -ry - 3; y <= ry + 3; y++) for (let x = -rx - 3; x <= rx + 3; x++) { const dx = x / rx, dy = y / ry, a = Math.atan2(dy, dx), e = Math.hypot(dx, dy) * (1 + wob * Math.sin(a * 3 + seed) + wob * 0.6 * Math.sin(a * 5 + seed * 2.3)); if (e < 1) f(cx + x, cy + y, e, x, y); }
}
// a mask on the torus (what each pixel is), so joints and rims can be found after painting
export const tags = (im) => im.T || (im.T = new Uint8Array(im.w * im.h));
export const tagAt = (im, x, y) => tags(im)[wrap(y, im.h) * im.w + wrap(x, im.w)];
export const tagSet = (im, x, y, v) => { tags(im)[wrap(y, im.h) * im.w + wrap(x, im.w)] = v; };

// ---- TUFA. The rock: golden-brown at tone b of TF in flat bedding lenses a step up or down (hard edges), grey fleshC lenses where
// the ash bed is cooler, small pores (a 2 px dark pit, its lower lip lit) and lapilli (2..3 px darker grains). o.grey 0..1 how much
// grey; o.pores per 1000 px; o.f(x, y) extra tone
export function tufa(im, x0, y0, w, h, b = 3.4, seed = 1, o = {}) {
  const S = im.w, F = field(seed, S, 5, 2, 5), Gf = field(seed + 7, S, 4, 2, 4), grey = o.grey ?? 0.35;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const x = x0 + i, y = y0 + j, f = F(x, y), g = Gf(x, y);
    let t = b + (f > 0.4 ? 1 : f < -0.5 ? -1 : 0) + (o.f ? o.f(x, y) || 0 : 0);
    P(im, x, y, g > 1 - grey * 1.3 ? idx(TG, t - 1.4) : idx(TF, t)); }
  pores(im, x0, y0, w, h, seed + 3, o.pores ?? 9);
}
// pits and grains in a box: clusters of 2..3 px, never single
export function pores(im, x0, y0, w, h, seed, per = 9) {
  const n = Math.round((w * h * per) / 1000), r = rng(seed * 977 + 13);
  for (let k = 0; k < n; k++) { const x = x0 + Math.floor(r() * w), y = y0 + Math.floor(r() * h), q = r();
    if (q < 0.55) { lift(im, x, y, -2); lift(im, x + 1, y, -1); lift(im, x, y + 1, 1); }              // a pore: dark pit, lit lower lip
    else if (q < 0.85) { lift(im, x, y, -1); lift(im, x + 1, y, -1); lift(im, x + 1, y + 1, -1); }    // a dark lapillus
    else { lift(im, x, y, 1); lift(im, x + 1, y, 1); lift(im, x, y + 1, -1); } }                     // a pale pumice grain, its seat dark
}
// one pick mark: the point bit in at (x, y) (a 2 px pocket, deepest) and dragged len px along (dx, dy); the groove sinks d steps,
// shallower toward its tail; the face under it, turned to the light, is lit a step. A mark, never a hatch line: short, tapered.
export function pickMark(im, x, y, len, dx, dy, d = -2, curve = 0) {
  const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
  const pts = []; for (let k = 0; k <= len; k++) { const t = k / len, bend = curve * Math.sin(t * Math.PI); pts.push([Math.round(x + dx * k - dy * bend), Math.round(y + dy * k + dx * bend), t]); }
  const seen = new Set(), key = (a, b) => wrap(a, im.w) + ',' + wrap(b, im.h);
  for (const [px, py, t] of pts) { if (seen.has(key(px, py))) continue; seen.add(key(px, py)); lift(im, px, py, t < 0.4 ? d : t < 0.8 ? d + 1 : Math.min(-1, d + 1)); }
  lift(im, x + (dx > 0 ? -1 : 1), y, d + 1); seen.add(key(x + (dx > 0 ? -1 : 1), y));                                    // the bite: 2 px wide where it went in
  for (const [px, py, t] of pts) if (t < 0.85 && !seen.has(key(px, py + 1))) { lift(im, px, py + 1, 1); seen.add(key(px, py + 1)); }
}
// a band of pick work: its top edge wavers (top(x)), the upper part of the band a step darker in organic patches where the point bit
// hardest; marks start just under the top and run down-and-across 4..8 px, all leaning one way (sgn), 4..8 apart; o.dark, o.every
export function pickBand(im, y0, h, sgn, seed, o = {}) {
  const S = im.w, r = rng(seed * 131 + 7), Fw = field(seed + 3, S, 3, 3, 1), Fd = field(seed + 40, S, 4, 5, 3), top = (x) => y0 + Math.round(Fw(x, 0) * 1.6);
  if (o.dark !== false) for (let x = 0; x < S; x++) { const t0 = top(x); for (let j = 1; j < h; j++) { const f = j / h; if (Fd(x, t0 + j) > -0.15 + f * 0.9) lift(im, x, t0 + j, -1); } }
  let x = Math.floor(r() * 6);
  while (x < S) { const len = Math.min(h - 2, 4 + Math.floor(r() * 5)), y = top(x) + 1 + Math.floor(r() * 3);
    pickMark(im, x, y, len, sgn * (0.5 + r() * 0.45), 1, -2, (r() - 0.5) * 1.6);
    if (r() < 0.25) pickMark(im, x + 2 * sgn, y + 2, Math.max(3, len - 2), sgn * 0.6, 1, -1);
    x += (o.every ?? 4) + Math.floor(r() * 4); }
}
// the line between two lifts of the dig: a soft ridge lit in broken lengths, a shadow under it, wavering a pixel
export function liftLine(im, y, seed, o = {}) {
  const S = im.w, F = field(seed, S, 3, 3, 1), Fs = field(seed + 5, S, 3, 6, 1);
  for (let x = 0; x < S; x++) { const dy = Math.round(F(x, 0) * 1.6); if (Fs(x, 0) > -0.35) lift(im, x, y + dy - 1, o.hi ?? 1); lift(im, x, y + dy, o.lo ?? -1); }
}
// pick-cut tufa, whole: the rock, soft swells, then bands of pick work between lift ridges (rows: band heights)
export function pickWall(im, b, seed, rows, o = {}) {
  const S = im.w; tufa(im, 0, 0, S, S, b, seed, { pores: 3, grey: 0.15, ...o });
  let y = o.y0 ?? 4; rows.forEach((h, k) => { pickBand(im, y, h, hash(k, 3, seed) < 0.62 ? 1 : -1, seed * 7 + k, o); liftLine(im, y, seed + k * 3); y += h; });
}

// ---- GOUGES. The pick bit in and scooped a shallow dish, w (4..8) wide: the dish's upper lip in shadow (two steps down), the dish a
// step down and deepest in its middle (a crescent), its lower lip turned up to the light. Never a 1 px stroke.
export function gouge(im, x, y, w, d = 1) {
  for (let i = 0; i < w; i++) { const u = ((i + 0.5) / w) * 2 - 1, dep = 1 + Math.round((1 - u * u) * 2.2), edge = i === 0 || i === w - 1;
    lift(im, x + i, y, edge ? -d : -2 * d); for (let j = 1; j < dep; j++) lift(im, x + i, y + j, -d); if (!edge) lift(im, x + i, y + dep, d); }
}
// a cluster of two or three gouges struck one after another, staggered down and along the way the digger worked (s = +-1)
export function gougeCluster(im, x, y, s, seed, d = 1) {
  const r = rng(seed * 53 + 11), n = 2 + (r() < 0.45 ? 1 : 0); let gx = x, gy = y;
  for (let k = 0; k < n; k++) { const w = 4 + Math.floor(r() * 5); gouge(im, gx, gy, w, d); gx += s * (Math.round(w * 0.5) + Math.floor(r() * 2)) + (s < 0 ? -2 : 0); gy += 2 + Math.floor(r() * 2); }
}
// a lift of the dig worked over with gouge clusters, rows y0..y0+h: its top wavers, its upper part a step darker in organic patches
// (unless o.dark false), the clusters staggered like courses of blows, all leaning one way (sgn)
export function gougeBand(im, y0, h, sgn, seed, o = {}) {
  const S = im.w, r = rng(seed * 131 + 7), Fw = field(seed + 3, S, 3, 3, 1), Fd = field(seed + 40, S, 4, 5, 3), top = (x) => y0 + Math.round(Fw(x, 0) * 1.6);
  if (o.dark !== false) for (let x = 0; x < S; x++) { const t0 = top(x); for (let j = 1; j < h; j++) { const f = j / h; if (Fd(x, t0 + j) > 0.05 + f * 0.9) lift(im, x, t0 + j, -1); } }
  const rows = Math.max(1, Math.floor((h - 2) / 7)), step = o.every ?? 12;
  for (let k = 0; k < rows; k++) { let x = Math.floor(r() * step) + (k % 2) * Math.floor(step / 2);
    while (x < S) { gougeCluster(im, x, top(x) + 1 + k * 7 + Math.floor(r() * 2), sgn, seed * 17 + x + k * 101, o.d ?? 1); x += step - 2 + Math.floor(r() * 5); } }
}
// pick-cut tufa, whole: the rock, then lifts of gouge work between soft ridges (rows: lift heights)
export function gougeWall(im, b, seed, rows, o = {}) {
  const S = im.w; tufa(im, 0, 0, S, S, b, seed, { pores: 3, grey: 0.15, ...o });
  let y = o.y0 ?? 4; rows.forEach((h, k) => { gougeBand(im, y, h, hash(k, 3, seed) < 0.62 ? 1 : -1, seed * 7 + k, o); liftLine(im, y, seed + k * 3); y += h; });
}
// worn scratching (or smoke) with no letter in it: n clusters of two to four strokes 2..4 px long, each stroke a direction of its
// own, in the box (x, y, w, h). o.c a colour for the strokes (else o.d, a lift), a third of them worn shallow (a lift of -1);
// o.lip a colour for the lit lower edge of a level cut; o.mask(x, y) where the surface takes a scratch
export function scrawl(im, x, y, w, h, n, seed, o = {}) {
  const r = rng(seed * 71 + 3), dirs = [[1, 0], [0, 1], [1, 1], [1, -1], [1, 0]], ok = (px, py) => !o.mask || o.mask(px, py);
  for (let c = 0; c < n; c++) { const cx = x + Math.floor(r() * Math.max(1, w - 4)), cy = y + Math.floor(r() * Math.max(1, h - 4)), m = 2 + Math.floor(r() * 3);
    for (let k = 0; k < m; k++) { const [dx, dy] = dirs[Math.floor(r() * dirs.length)], len = 2 + Math.floor(r() * 3), sx = cx + Math.floor(r() * 5) - 1, sy = cy + Math.floor(r() * 4), worn = r() < 0.33;
      for (let i = 0; i < len; i++) { const px = sx + dx * i, py = sy + dy * i; if (!ok(px, py)) continue;
        if (worn || o.c === undefined) lift(im, px, py, worn ? -1 : o.d ?? -2); else P(im, px, py, o.c);
        if (o.lip !== undefined && !worn && dx && !dy && ok(px, py + 1)) P(im, px, py + 1, o.lip); } } }
}
// a femur's knee end-on, the brick of a bone wall: two knuckles side by side under one rounded top, the notch between them at the
// foot, lit at the upper right, ivory only on the crown (w 5 or 6; codes are steps of BI; o.dim a step back; o.flip mirrors it)
const KNEE = { 6: ['.3344.', '233455', '223333', '22.233', '.1..2.'], 5: ['.334.', '23345', '22333', '22.33', '.1.2.'] };
export function knee(im, x, y, w = 6, o = {}) {
  const g = KNEE[w], R = o.R ?? BI, dd = o.dim ? -1 : 0;
  g.forEach((row, j) => { for (let i = 0; i < w; i++) { const ch = row[o.flip ? w - 1 - i : i]; if (ch === '.') continue; P(im, x + i, y + j, idx(R, Math.max(0, +ch + dd))); tagSet(im, x + i, y + j, 1); } });
}

// ---- BONE. One end of a long bone seen end-on in a wall (w x h at x, y), R a bone ramp (BW / BC), b its body step:
// kind 'ball' (a humeral head), 'head' (a femur's upper end: the ball and, lower beside it, the smaller knob of the trochanter),
// 'condyle' (a femur's lower end: two knuckles side by side, a dark notch between them under), 'shaft' (a broken shaft: a ring round
// a dark marrow hole). Lit at the upper right, its rim sinks lower left, a 2 px crown of the top step on the lit shoulder only.
const ENDS = {
  ball: (w, h) => [[w * 0.5, h * 0.5, w * 0.5, h * 0.5]],
  head: (w, h) => [[w * 0.38, h * 0.46, w * 0.38, h * 0.46], [w * 0.8, h * 0.64, w * 0.22, h * 0.34]],
  condyle: (w, h) => [[w * 0.29, h * 0.58, w * 0.29, h * 0.42], [w * 0.71, h * 0.58, w * 0.29, h * 0.42], [w * 0.5, h * 0.42, w * 0.46, h * 0.42]],
  shaft: (w, h) => [[w * 0.5, h * 0.5, w * 0.5, h * 0.5]],
};
export function boneEnd(im, x, y, w, h, kind, R = BW, b = 3, seed = 1, o = {}) {
  const E2 = ENDS[kind](w, h), inn = (i, j) => i >= 0 && j >= 0 && i < w && j < h && E2.some(([cx, cy, rx, ry]) => ((i + 0.5 - cx) / rx) ** 2 + ((j + 0.5 - cy) / ry) ** 2 < 1.08);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inn(i, j)) continue;
    const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h * 2 - 1, l = u * 0.6 - v * 0.8, up = !inn(i, j - 1), dn = !inn(i, j + 1), lf = !inn(i - 1, j), rt = !inn(i + 1, j);
    let t = b + (l > 0.5 ? 1 : l < -0.45 ? -1 : 0); if ((up || rt) && l > -0.1) t += 1; if (dn || lf) t -= 1;
    P(im, x + i, y + j, idx(R, Math.min(t, b + 1))); tagSet(im, x + i, y + j, 1); }
  if (kind === 'condyle') { const c0 = Math.floor((w - 1) / 2), c1 = Math.ceil((w - 1) / 2); for (let j = Math.round(h * 0.5); j < h; j++) { P(im, x + c0, y + j, idx(R, 0)); P(im, x + c1, y + j, idx(R, 0)); } }
  if (kind === 'head') { const nx = Math.round(w * 0.66); P(im, x + nx, y + h - 1, idx(R, 0)); P(im, x + nx, y + h - 2, idx(R, b - 1)); }
  if (kind === 'shaft') { const cx = x + Math.floor((w - 2) / 2), cy = y + Math.floor((h - 2) / 2); rect(im, cx, cy, 2, h > 4 ? 2 : 1, idx(R, 0)); P(im, cx, cy + (h > 4 ? 2 : 1), idx(R, b)); }
  if (o.crown !== false) { const cx = x + Math.round(w * (kind === 'head' ? 0.42 : 0.56)), cy = y + (h > 4 ? 1 : 0); if (inn(cx - x, cy - y) && inn(cx - x + 1, cy - y)) { P(im, cx, cy, idx(R, b + 2)); P(im, cx + 1, cy, idx(R, b + 2)); } }
}
// ---- the SKULL, face-on as a building unit: hand-pixelled grids (8, 9, 10 wide; with or without the jaw), a dome lit upper right,
// sockets and nose deep (never a lit eye), cheekbones, teeth. Codes: 0..4 the steps b-2..b+2 of R, k the socket, n the nose.
// o: w, jaw, R, b, crack (a dark split down from the crown), chip (the upper-left of the dome broken away), dim (a step down)
const SKULLS = {
  8: ['..1223..', '.122344.', '11222233', '12222233', '1kk22kk3', '1kk12kk2', '.12nn23.', '..2121..', '..1222..', '...12...'],
  9: ['..12233..', '.1222344.', '112222333', '122222233', '1kkk2kkk3', '1kkk1kkk2', '.112n233.', '..12n22..', '..21212..', '..12223..', '...122...'],
  10: ['...12233..', '.11222344.', '1122222333', '1222222233', '1kkk22kkk3', '1kkk12kkk2', '.112nn233.', '..12nn22..', '..212122..', '..122223..', '...1223...'],
};
export function skull(im, x, y, o = {}) {
  const w = o.w ?? 9, R = o.R ?? BW, b = (o.b ?? 3) - (o.dim ? 1 : 0), g = SKULLS[w].slice(0, (o.jaw ?? true) ? 99 : w === 8 ? 8 : 9);
  const col = (ch) => (ch === 'k' ? DP[0] : ch === 'n' ? DP[1] : idx(R, b - 2 + +ch));
  g.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.' || ch === ' ') continue; P(im, x + i, y + j, col(ch)); tagSet(im, x + i, y + j, 2); } });
  if (o.crack) { const k = Math.floor(w / 2) + (o.crack > 0 ? 1 : -2); for (const [i, j] of [[0, 0], [0, 1], [1, 2], [1, 3]]) P(im, x + k + i, y + j, idx(R, b - 2)); }
  if (o.chip) for (const [i, j] of [[1, 1], [2, 0], [1, 2], [0, 2], [2, 1], [3, 0]]) if (g[j] && g[j][i] && g[j][i] !== '.') P(im, x + i, y + j, idx(R, i + j > 2 ? b - 1 : b - 2));
}
// a long bone laid lengthwise (a cordon rail): shaft th px thick from x to x + len at row y, knobbed ends a pixel taller, lit along
// its top, its own shade under it; R ramp, b body step
export function longBone(im, x, y, len, th, R = BW, b = 3, o = {}) {
  for (let i = 0; i < len; i++) { const end = i < 3 || i >= len - 3, knob = i < 2 || i >= len - 2, t0 = end ? -1 : 0, t1 = th + (end ? 1 : 0);
    for (let j = t0; j < t1; j++) { let t = b + (j === t0 ? 1 : j === t1 - 1 ? -1 : 0); if (i === len - 1) t += 0.6; if (i === 0) t -= 1; if (knob && j === t0) t -= 0.5;
      P(im, x + i, y + j, idx(R, t)); tagSet(im, x + i, y + j, 3); } }
  if (len > 8) { P(im, x + 1, y + th, idx(R, b - 2)); P(im, x + len - 2, y + th, idx(R, b - 2)); }                     // the knuckle notch under each end
  if (o.crown !== false) { P(im, x + len - 4, y - 1, idx(R, b + 2)); P(im, x + len - 3, y - 1, idx(R, b + 2)); }
}
// a vertebra seen from the front (a garland's bead): a round body with a lit top, the wings of its processes either side
export function vertebra(im, x, y, R = BW, b = 3) {
  const g = ['.oaab.', 'pccccq', '.cddc.', '..dd..'];
  const pal = { o: idx(R, b), a: idx(R, b + 1), b: idx(R, b + 2), c: idx(R, b), d: idx(R, b - 1), p: idx(R, b - 1), q: idx(R, b + 1) };
  g.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (pal[row[i]] !== undefined) P(im, x + i, y + j, pal[row[i]]); });
}
// illegible incised marks (lettering at a glance, never a word): strokes 2..3 wide and 3 tall, a word space now and then; c the
// cut, l its lit lower lip on a few
const GLY = ['x.x|xxx|x.x', 'xx|x.|xx', 'x|x|x', 'xxx|.x.|.x.', '.x.|x.x|x.x', 'x..|xx.|x.x', 'xx|.x|xx', 'x.x|.x.|x.x', 'xxx|x..|x..', 'x.|xx|x.', '.x|x.|.x'];
export function marks(im, x, y, w, n, c, l, seed = 1, o = {}) {
  const lh = o.lh ?? 5;
  for (let r = 0; r < n; r++) { let cx = x + Math.floor(hash(r, 2, seed) * 2); const ex = x + w - (r === n - 1 ? Math.floor(hash(r, 5, seed) * w * 0.4) : 0), yy = y + r * lh;
    for (let k = 0; cx < ex - 1; k++) { const g = GLY[Math.floor(hash(k, r, seed) * GLY.length)].split('|'), gw = g[0].length; if (cx + gw > ex) break;
      if (o.worn && hash(k, r, seed + 9) < o.worn) { cx += gw + 1; continue; }
      g.forEach((row, j) => { for (let i = 0; i < gw; i++) if (row[i] === 'x') P(im, cx + i, yy + j, c); });
      if (l !== undefined && hash(k, r, seed + 1) < 0.45) P(im, cx + gw - 1, yy + 3, l);
      cx += gw + 1 + (hash(k, r, seed + 2) < 0.2 ? 2 : 0); } }
}
// soot from a lamp: a stain rising from (x, y), widening like a flame's ghost, tongues licking up; it sinks what is there down its
// own ramp (2 steps low, 1 higher, its ragged edge untouched), so the rock still shows through; h tall, w wide at its top
export function soot(im, x, y, h, w, seed = 1, o = {}) {
  const k = o.k ?? 1;
  for (let j = 0; j < h; j++) { const f = j / h, hw = 1.5 + (w / 2 - 1.5) * Math.sin(Math.min(1, f * 1.4) * Math.PI / 2) * (f > 0.75 ? 1 - (f - 0.75) * 1.6 : 1), wob = Math.sin(j * 0.4 + seed) * f * 1.2;
    for (let i = -Math.ceil(hw) - 1; i <= Math.ceil(hw) + 1; i++) { const e = Math.abs(i - wob) / hw; if (e > 1) continue;
      const tongue = hash(Math.floor((i + 9 + seed) / 2), Math.floor(j / 3), seed) < 0.45;
      const d = f < 0.3 ? (e < 0.7 ? 3 : 2) : f < 0.6 ? (e < 0.55 ? 2 : 1) : (tongue && e < 0.6 ? 1 : 0);
      if (d) lift(im, x + i, y - j, -d * k); } }
}
// a crack: a wandering dark line from (x, y) down (dy 1) or across, its lit lower lip; len steps
export function crack(im, x, y, len, seed = 1, o = {}) {
  const r = rng(seed * 31 + 5); let px = x, py = y; const dirx = o.dx ?? 0, diry = o.dy ?? 1;
  for (let k = 0; k < len; k++) { lift(im, px, py, o.d ?? -2); if (o.lip !== false) lift(im, px + 1, py + (diry ? 0 : 1), 1);
    if (diry) { py += 1; if (r() < 0.45) px += r() < 0.5 ? -1 : 1; } else { px += dirx || 1; if (r() < 0.4) py += r() < 0.5 ? -1 : 1; } }
}
// mean brightness (luma) of rows y0..y1 of a picture: the yardstick (a back wall's mean stays under the floors' lit tops)
export function luma(im, y0 = 0, y1 = im.h) { let s = 0, n = 0; for (let y = y0; y < y1; y++) for (let x = 0; x < im.w; x++) { const c = im.d[y * im.w + x]; if (!(c >>> 24)) continue; s += 0.299 * (c & 255) + 0.587 * ((c >> 8) & 255) + 0.114 * ((c >> 16) & 255); n++; } return n ? s / n : 0; }
// a polygon on the torus: f(x, y, edge) for each pixel inside pts (edge: which neighbours are outside: { up, dn, lf, rt })
export function poly(im, pts, f) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x0 = Math.floor(Math.min(...xs)), x1 = Math.ceil(Math.max(...xs)), y0 = Math.floor(Math.min(...ys)), y1 = Math.ceil(Math.max(...ys));
  const inn = (px, py) => { let c = false; for (let k = 0, l = pts.length - 1; k < pts.length; l = k++) { const [xa, ya] = pts[k], [xb, yb] = pts[l]; if ((ya > py) !== (yb > py) && px < ((xb - xa) * (py - ya)) / (yb - ya) + xa) c = !c; } return c; };
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!inn(x + 0.5, y + 0.5)) continue;
    f(x, y, { up: !inn(x + 0.5, y - 0.5), dn: !inn(x + 0.5, y + 1.5), lf: !inn(x - 0.5, y + 0.5), rt: !inn(x + 1.5, y + 0.5) }); }
}
// a character grid stamped on the torus: pal maps a character to a colour ('.' and missing keys leave the pixel)
export function glyph(im, x, y, rows, pal) { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) P(im, x + i, y + j, c); } }); }
// a clay oil lamp (side-on, 8 x 4): the body, its nozzle to the east with a black wick hole, a loop handle west; unlit (no flame)
export function clayLamp(im, x, y, b = 2.2, o = {}) {
  const R = o.R || BT;
  glyph(im, x, y, ['..abba..', '.hbbbbcd', 'hbbbbbbe', '.ffff...'], { a: idx(R, b + 1), b: idx(R, b), c: idx(R, b + 1), d: DP[0], e: idx(R, b - 1), h: idx(R, b - 1), f: idx(R, b - 1.4) });
}
// the picture rolled on its torus by (dx, dy): a texture's cut falls where it is quietest
export function roll(im, dx, dy = 0) { const S = im.w, out = new Img(S, im.h); for (let y = 0; y < im.h; y++) for (let x = 0; x < S; x++) out.d[y * S + x] = im.d[wrap(y - dy, im.h) * S + wrap(x - dx, S)]; return out; }

// ==== round 3 (critics' round 2): the tufa worked in BENCHES, bone walling of SHAFTS and ENDS, families of alternates ==========
export const GB = Z.gambeson;                                                  // warm grey peperino (never the Barbican's slate)
export const BG = [HL[1], HL[2], GB[0], GB[1], GB[2], CR[2], BN[2]];                // bone grey with age (a later relaying), warm
// points at least r apart in a box on the torus (dart throwing on a grid): [[x, y], ...]
export function darts(S, x0, y0, w, h, r, seed, tries = 24, Sy = S) {
  const R = rng(seed * 7919 + 17), pts = [], cell = Math.max(1, Math.floor(r / 1.42)), gw = Math.ceil(S / cell), gh = Math.ceil(Sy / cell), grid = new Map();
  const near = (x, y) => { const gx = Math.floor(x / cell), gy = Math.floor(y / cell); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const q = grid.get(((gx + i + gw) % gw) + ',' + ((gy + j + gh) % gh)); if (!q) continue;
      for (const [px, py] of q) { let dx = Math.abs(px - x), dy = Math.abs(py - y); dx = Math.min(dx, S - dx); dy = Math.min(dy, Sy - dy); if (dx * dx + dy * dy < r * r) return true; } } return false; };
  const n = Math.round((w * h) / (r * r) * 1.3) * tries;
  for (let k = 0; k < n; k++) { const x = (x0 + R() * w) % S, y = (y0 + R() * h) % Sy, X = (x + S) % S, Y = (y + Sy) % Sy; if (near(X, Y)) continue;
    pts.push([X, Y]); const key = Math.floor(X / cell) + ',' + Math.floor(Y / cell); if (!grid.has(key)) grid.set(key, []); grid.get(key).push([X, Y]); }
  return pts;
}
// the side of a stroke running along (dx, dy) that the light falls on (+1) and the side in shadow: unit normals
const sides = (dx, dy) => { const n1 = [dy, -dx]; return n1[0] - n1[1] > 0 ? { dark: n1, lit: [-dy, dx] } : { dark: [-dy, dx], lit: n1 }; };
// one pick STROKE: the point struck in at (x, y) and dragged len px along angle a (radians, 0 = east, down positive): a groove 2 px
// wide at its head, 1 px in its tail, sunk d steps (shallower toward the tail); its wall turned from the light a step darker, the
// lip turned to the light a step lit. ok(x, y) may refuse a pixel (a lip it must not cross).
export function stroke(im, x, y, len, a, o = {}) {
  const dx = Math.cos(a), dy = Math.sin(a), { dark, lit } = sides(dx, dy), d = o.d ?? -2, seen = new Set(), ok = o.ok || (() => true);
  const go = (px, py, v) => { px = Math.round(px); py = Math.round(py); const k = wrap(px, im.w) + ',' + wrap(py, im.h); if (seen.has(k) || !ok(px, py)) return; seen.add(k); lift(im, px, py, v); };
  for (let k = 0; k <= len; k++) { const t = k / len, px = x + dx * k, py = y + dy * k; go(px, py, t < 0.3 ? d : t < 0.75 ? Math.min(-1, d + 1) : -1); }
  for (let k = 0; k <= len * (o.wide ?? 0.45); k++) go(x + dx * k + dark[0], y + dy * k + dark[1], -1);
  for (let k = 1; k <= len * 0.8; k++) go(x + dx * k + lit[0], y + dy * k + lit[1], o.hi ?? 1);
}
// the lips between BENCHES (the lifts the diggers cut the face down in): for each bench boundary k a list of segments round the
// torus { x0, len, dy } (each a run of the lip at its own height), with gaps where the lip dies out; lipAt(k, x) -> y or null
export function benchLips(S, ys, seed, o = {}) {
  return ys.map((y, k) => { const segs = []; let x = Math.floor(hash(k, 1, seed) * S), used = 0;
    while (used < S - 8) { const len = Math.min(S - used, (o.min ?? 22) + Math.floor(hash(k, segs.length * 3 + 2, seed) * ((o.max ?? 56) - (o.min ?? 22))));
      const gap = hash(k, segs.length * 3 + 3, seed) < (o.gaps ?? 0.45) ? 5 + Math.floor(hash(k, segs.length * 3 + 4, seed) * 10) : 0;
      const dy = segs.length === 0 ? 0 : Math.round((hash(k, segs.length * 3 + 5, seed) - 0.5) * 2 * (o.step ?? 4));
      segs.push({ x0: x, len: Math.max(6, len - gap), dy, gap }); x += len; used += len; }
    return { y, segs }; });
}
export function lipAt(lips, k, x, S) { const L = lips[k]; for (const s of L.segs) { const u = wrap(x - s.x0, S); if (u < s.len) return { y: L.y + s.dy, u, len: s.len }; } return null; }
// the bench's ceiling at column x (its lip, or where it dies out, the nearest segment's height): for clipping strokes
export function lipY(lips, k, x, S) { const L = lips[k]; let best = null, bd = 1e9; for (const s of L.segs) { const u = wrap(x - s.x0, S); if (u < s.len) return L.y + s.dy; const d = Math.min(Math.abs(u - s.len), S - u); if (d < bd) { bd = d; best = L.y + s.dy; } } return best; }
// draw one bench lip: the arris lit in its middle stretch, under it the overhang's shadow 2..3 rows, tapering at the segment's ends,
// a short dark return where one run steps to the next
export function drawLips(im, lips, seed, o = {}) {
  const S = im.w;
  lips.forEach((L, k) => L.segs.forEach((s, q) => { const F = field(seed + k * 13 + q, S, 3, 5, 1);
    for (let u = 0; u < s.len; u++) { const x = s.x0 + u, y = L.y + s.dy + Math.round(F(x, 0) * 0.9), end = Math.min(u, s.len - 1 - u), deep = end < 3 ? 1 : end < 8 ? 2 : 3;
      if (end > 1 && F(x, 3) > -0.5) { lift(im, x, y - 1, (o.hi ?? 1) + (end > 4 && F(x, 6) > 0 ? 1 : 0)); if (end > 5 && F(x, 9) > 0.35) lift(im, x, y - 2, 1); }
      lift(im, x, y, -2); if (deep > 1) lift(im, x, y + 1, deep > 2 ? -2 : -1); if (deep > 2) lift(im, x, y + 2, -1); }
    const next = L.segs[(q + 1) % L.segs.length];
    if (!s.gap && next && next.dy !== s.dy) { const x = s.x0 + s.len, a = L.y + Math.min(s.dy, next.dy), b = L.y + Math.max(s.dy, next.dy); for (let y = a; y <= b + 1; y++) { lift(im, x, y, -1); lift(im, x - 1, y, 1); } } }));
}
// the ROCK of a bench face: tufa in flat bedding lenses (hard edges, long and thin, a step up or down), grey ash beds in fleshC, soft
// macro zones of value a step apart (o.f(x, y) adds tone), pores and lapilli; b the base step of TF
// STRATA (o.strata, in place of the macro zones): beds of the rock laid horizontally, each [y, x0, len, h, v, seed], long and of
// uneven length, run through the tile edges (x0 + len may pass S: it wraps), a band h thick wavering a px or two and thinning to
// nothing over its last 14 px. v +1 a warmer bed (dirt, +4 luma on the fill), -1 a duller one (earth, -4): close values, never ovals.
export function strataMap(S, H, list) {
  const m = new Int8Array(S * H);
  list.forEach(([cy, x0, len, h, v, sd = 0], q) => { const Fy = field(900 + q * 7 + sd, S, 3, 3, 1);
    for (let u = 0; u < len; u++) { const x = wrap(x0 + u, S), end = Math.min(u, len - 1 - u), ht = (h / 2) * Math.min(1, (end + 1) / 14) ** 0.7;
      if (ht < 0.5) continue; const c = cy + Fy(x, 0) * 1.6, top = Math.round(c - ht + (hash(x >> 2, q, 907 + sd) < 0.3 ? 1 : 0)), bot = Math.round(c + ht - (hash(x >> 2, q, 908 + sd) < 0.3 ? 1 : 0));
      for (let y = top; y < bot; y++) m[wrap(y, H) * S + x] = v; } });
  return m;
}
export function bedTufa(im, b, seed, o = {}) {
  const S = im.w, H = im.h, Fm = field(seed + 1, S, 4, 2, 2), Fw = field(seed + 2, S, 3, 3, 2), lens = new Float32Array(S * H), grey = new Uint8Array(S * H);
  const R = rng(seed * 37 + 5);
  for (const [cx, cy] of darts(S, 0, 0, S, H, o.lensGap ?? 26, seed + 3, 24, H)) { const w = 16 + R() * 34, h = 1.5 + R() * 2.5, q = R(), v = q < (o.up ?? 0.15) ? 1 : q < (o.down ?? 0.4) ? -1 : 0, g = q >= (o.down ?? 0.4) ? (q < 0.72 ? 1 : 2) : 0;
    for (let j = -Math.ceil(h); j <= Math.ceil(h); j++) for (let i = -Math.ceil(w); i <= Math.ceil(w); i++) { const u = i / w, e = Math.abs(j) / (h * (1 - u * u) + 0.01); if (Math.abs(u) >= 1 || e >= 1) continue;
      const k = wrap(cy + j + Math.round(Fw(cx + i, 0) * 2), H) * S + wrap(cx + i, S); if (g) grey[k] = g; else if (!lens[k]) lens[k] = v; } }
  const st = o.strata ? strataMap(S, H, o.strata) : null;
  for (let y = 0; y < H; y++) for (let x = 0; x < S; x++) { const k = y * S + x, m = Fm(x, y), t = b + lens[k] + (o.macro === false || st ? 0 : m > 0.42 ? 1 : m < -0.45 ? -1 : 0) + (o.f ? o.f(x, y) || 0 : 0);
    im.d[k] = grey[k] === 1 ? idx(TG, t - 1.2) : grey[k] === 2 ? idx(DT, t - 0.3) : st && st[k] > 0 ? idx(DT, t) : st && st[k] < 0 ? idx(EA, t + 1) : idx(TF, t); }
  pores(im, 0, 0, S, H, seed + 4, o.pores ?? 5);
}
// a BITE of the coarse first cut: a scallop w x h the point tore out, tilted with the stroke (sg): its upper rim a dark crescent
// under the overhang, the hollow a step down fading toward its foot, its lower rim caught by the light
export function bite(im, x, y, w, h, sg, ok = () => true) {
  const sl = sg * 0.35;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h, top = Math.abs(u) ** 2 * 0.9; if (v < top * 0.6) continue;
    const px = x + i, py = y + j + Math.round(u * sl * h); if (!ok(px, py)) continue; const rim = v < top * 0.6 + 0.3;
    lift(im, px, py, rim ? -2 : v < 0.7 ? -1 : 0);
    if (j === h - 1 || v > 0.9 - top * 0.3) { if (Math.abs(u) < 0.75) lift(im, px, py + 1, 1); } }
}
// a whole face of pick-cut tufa worked in benches: o = { b, seed (the rock), sseed (the strokes), ys (bench tops), coarse (a bench
// index dressed in big bites), dir0 (the first bench's lean), gap (stroke spacing), mask(x, y) (no strokes where false) }. Each bench
// is a VOLUME: under the lip over it the face lies back in shadow, its body is dented in soft hollows, and its foot swells out to a
// rounded arris that catches the light over the next bench's shadow. Returns { lips, bench(x, y) -> [k, j, h] }.
export function benchFace(im, o) {
  const S = im.w, H = im.h, seed = o.seed, ys = o.ys, n = ys.length, lips = o.lips || benchLips(S, ys, seed + 5, o.lipo);
  bedTufa(im, o.b ?? 2.4, seed, o);
  const Fj = field(seed + 31, S, 4, 4, 1), Fd = field(seed + 40, S, 5, 4, 3), Fh = field(seed + 41, S, 5, 3, 3);
  const top = (k, x) => lipY(lips, ((k % n) + n) % n, x, S) + Math.floor(k / n) * H + Math.round(Fj(x, (((k % n) + n) % n) * 7) * (o.jit ?? 0.6));
  const bench = (x, y) => { for (let k = -1; k <= n; k++) { const t0 = top(k, x), t1 = top(k + 1, x); if (y >= t0 && y < t1) return [((k % n) + n) % n, y - t0, t1 - t0, k]; } return [0, 0, 1, 0]; };
  for (let y = 0; y < H; y++) for (let x = 0; x < S; x++) { const [k, j, h, kk] = bench(x, y), on = lipAt(lips, k, x, S), next = lipAt(lips, (k + 1) % n, x, S), f = Fd(x, y);
    const endOn = on ? Math.min(on.u, on.len - 1 - on.u) : 0, endNx = next ? Math.min(next.u, next.len - 1 - next.u) : 0, up = h - j;
    let d = 0;
    if (on) { if (j < 2) d = endOn < 2 ? -1 : -2; else if (j < 4 + (f > 0 ? 2 : 0)) d = -1; } else if (j < 2) d = -1;
    if (next && up <= 3 && endNx > 1) d = up === 1 ? (Fh(x, 0) > -0.4 ? 2 : 1) : up === 2 ? 1 : (f > -0.2 ? 1 : 0);
    if (d) lift(im, x, y, d); }
  ys.forEach((y0, k) => { const sg = ((k + (o.dir0 ?? 0)) % 2 ? -1 : 1), sd = (o.sseed ?? seed) * 31 + k * 7, y1 = ys[(k + 1) % n] + (k + 1 === n ? H : 0);
    const ok = (px, py) => { const [kb, j, h] = bench(wrap(px, S), wrap(py, H)); return kb === k && j > 2 && h - j > 3 && (!o.mask || o.mask(px, py)); };
    const r = rng(sd), coarse = k === o.coarse, base = (sg > 0 ? 1.05 : Math.PI - 1.05) * (o.upward ? -1 : 1);
    // single strokes, all leaning the bench's way, of every length, overlapping where the digger went over the same place (never a
    // row of equal ticks: that reads as a tally); the coarse first cut is fewer, longer, wider strokes (bites)
    const pts = darts(S, 0, y0 + 1, S, y1 - y0 - 3, coarse ? 10 : o.gap ?? 5, sd, 24, H);
    for (const [x, y] of pts) { const a = base + (r() - 0.5) * (coarse ? 0.5 : 0.3), len = coarse ? 9 + Math.floor(r() * 8) : 5 + Math.floor(r() * 9);
      if (!ok(Math.round(x), Math.round(y))) continue; stroke(im, x, y, len, a, { ok, d: coarse || r() < 0.7 ? -2 : -1, wide: coarse ? 0.9 : 0.5 + r() * 0.3 });
      if (coarse) stroke(im, x + sg, y + 1, len - 2, a, { ok, d: -1, wide: 0, hi: 0 }); }
  });
  // a short dark return where one run of a lip steps to the next
  lips.forEach((L) => L.segs.forEach((s, q) => { const nx = L.segs[(q + 1) % L.segs.length]; if (s.gap || !nx || nx.dy === s.dy) return;
    const x = s.x0 + s.len, a = L.y + Math.min(s.dy, nx.dy), b = L.y + Math.max(s.dy, nx.dy); for (let y = a; y <= b + 1; y++) { lift(im, x, y, -1); lift(im, x - 1, y, 1); } }));
  return { lips, bench };
}
// a patch of lime plaster laid on: mask(x, y) where it holds. It has THICKNESS: the edges turned to the light lit, the others a step
// down, a shadow cast on the rock below and west of it, and where the fine skin has broken back a rim of the coarse coat shows
export function plasterPatch(im, mask, f, o = {}) {
  const S = im.w, H = im.h, coarse = o.coarse ?? (() => idx(DT, 3)), m = new Uint8Array(S * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < S; x++) m[y * S + x] = mask(x, y) ? 1 : 0;
  const M = (x, y) => m[wrap(y, H) * S + wrap(x, S)] === 1;
  // the coarse coat shows in a 1..2 px rim along the lower and west edges, where the fine skin broke back, in broken lengths
  const rim = (x, y) => M(x, y) && (!M(x, y + 1) || !M(x - 1, y) || (!M(x, y + 2) && hash(x >> 2, y, 78) < 0.5)) && hash(x >> 1, y >> 1, 77) < (o.rimP ?? 0.7);
  for (let y = 0; y < H; y++) for (let x = 0; x < S; x++) if (!M(x, y) && (M(x + 1, y - 1) || M(x, y - 1) || M(x + 1, y))) { lift(im, x, y, -1); if (M(x + 1, y - 2) && M(x, y - 2) && M(x, y - 1)) lift(im, x, y, -1); }
  for (let y = 0; y < H; y++) for (let x = 0; x < S; x++) { if (!M(x, y)) continue;
    if (rim(x, y)) { P(im, x, y, coarse(x, y)); continue; }
    P(im, x, y, f(x, y));
    if (!M(x, y - 1) || !M(x + 1, y)) lift(im, x, y, 1); else if (rim(x, y + 1) || rim(x - 1, y)) lift(im, x, y, -1); }
}

// The Ossuary Catacombs ledge kit (PLAT builder): the Keep's plats kit (mk, gl, rc, fillR, roleOf) plus the catacombs' own brushes:
// pick-cut tufa, dressed limestone, bone (ends seen end-on, femurs laid along, skulls as building units), timber, clay lamps, iron eye
// plates. Row 0 is the walking line: always opaque, quiet, lit (a 2 px bevel), a dark lip under it. Every ledge is held at the wall
// on corbels that taper back into the rock (`corbel`: never a square stub, which reads as a table leg) or hangs on chains (eye plates
// at x 2..5 and W-6..W-3); a strut or a beam lands on a corbel or runs into a mortise. Nothing points down. One light
// from the upper right. Anything that is not the plain body stands only in the frames l, c, r (x < 16, 32..47, >= 64 of the run of
// five) and s: the m and a frames carry only the body, so any frame joins any other. Outline ink: the hall's plum black.
export * from '../keep/_plats_kit.mjs';
import { mk, gl, rc, roleOf, Img, hash, idx, E, Z } from '../keep/_plats_kit.mjs';
export { mk, gl, rc, roleOf, Img, hash, idx, E, Z };
// every master colour knows its ramp (this kit's own copy, so the surfaces kit can change freely)
const RMAP = new Map(); for (const T of [E, Z]) for (const R of Object.values(T)) if (Array.isArray(R)) R.forEach((c, i) => { if (!RMAP.has(c)) RMAP.set(c, [R, i]); });
export const rampOf = (c) => RMAP.get(c);
export const TF = E.lampstone, TG = Z.fleshC, DT = Z.dirt, BN = Z.bone, CR = E.creamH, LM = E.limeH, DP = E.deep, HL = E.hall, IR = E.iron, WD = E.wood,
  RU = Z.rust, FS = E.firestone, BT = Z.boot, OC = Z.ragB, GF = Z.flesh, MB = E.marble, OL = E.hall[0];
export const BW = [HL[1], HL[2], CR[0], CR[1], CR[2], BN[2], BN[3]];        // warm aged bone
export const BB = [HL[1], DT[1], DT[2], DT[3], DT[4], CR[2], BN[2]];        // bone stained brown by the earth
export const BC = [DP[1], Z.fleshB[0], BN[0], Z.fleshB[2], BN[1], BN[2], BN[3]]; // cool grey bone

export const P = (img, x, y, R, t) => img.px(x, y, idx(R, t));
// a pixel moved d steps along its own master ramp
export const lift = (img, x, y, d) => { const e = rampOf(img.get(x, y)); if (e) img.px(x, y, e[0][Math.max(0, Math.min(e[0].length - 1, e[1] + Math.round(d)))]); };
// the frame a tile becomes: 0 for l / m, 1 for a (so m and a differ), 2 for c and s
export const variant = (t, n) => { const r = roleOf(t, n); return r === 'c' || r === 's' ? 2 : r === 'w' || r === 'e' ? 0 : Math.floor(t / 2) % 2; };
// the frames a support or a carving may stand in (l, c, r, s), and where in its tile it stands
export const sup = (r) => r === 'w' || r === 'e' || r === 'c' || r === 's';
export const sx = (x0, r) => (r === 'w' ? x0 + 6 : r === 'e' ? x0 + 9 : x0 + 8);
// the run's ends: the west end a step darker, the east end lit (rows y0..y1)
export function ends(img, W, y0, y1, d0 = -1, d1 = 0.6) { for (let y = y0; y < y1; y++) { lift(img, 0, y, d0); if (img.get(W - 1, y)) lift(img, W - 1, y, d1); } }

// the walking line as a 2 px lit bevel at tone `top` of R, the lip under it at `lip` (row 2)
export function bevel(img, W, R, top = 5, lip = 1.6) { for (let x = 0; x < W; x++) { P(img, x, 0, R, top); P(img, x, 1, R, top - (x === 0 ? 1 : 0.6)); P(img, x, 2, R, lip); } }
// tufa on a ledge's face, rows y0..y1: tone b in flat bedding lenses a step up or down (periodic in 16, so every frame joins every
// other), grey ash lenses (o.grey), 2 px pores; o.dark(x, y) extra tone
export function tufaFace(img, x0, x1, y0, y1, b = 3, seed = 1, o = {}) {
  const ph = hash(seed, 1, 7) * 6.28, ph2 = hash(seed, 2, 7) * 6.28;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = x & 15, f = Math.cos((6.2832 * i) / 16 + y * 0.42 + ph) + 0.35 * Math.cos((6.2832 * i) / 16 - y * 0.8 + ph2);
    const t = b + (f > 0.8 ? 1 : f < -0.95 ? -1 : 0) + (o.f ? o.f(x, y) || 0 : 0), grey = o.grey && Math.cos((6.2832 * i) / 16 - y * 0.3 + ph2) > 1 - o.grey;
    P(img, x, y, grey ? TG : TF, grey ? t - 1.3 : t); }
  for (let y = y0; y < y1 - 1; y++) for (let x = x0; x < x1 - 1; x++) { const i = x & 15; if (hash(i, y, seed + 3) < (o.pores ?? 0.016) && i < 15) { lift(img, x, y, -2); lift(img, x + 1, y, -1); lift(img, x, y + 1, 1); } }
}
// pick marks down a face, rows y0..y0+len: short tapered grooves leaning one way, their lower lips lit, at fixed places in each tile
export function picks(img, x0, x1, y0, len = 4, sgn = 1, seed = 1, every = [2, 7, 12]) {
  for (let x = x0; x < x1; x++) { const i = x & 15; if (!every.includes(i)) continue; const yy = y0 + Math.floor(hash(i, 1, seed) * 2);
    for (let k = 0; k < len; k++) { const px = x + Math.round(k * 0.5 * sgn), py = yy + k; if ((px & 15) === 15 || px >= x1 || px < x0) break; lift(img, px, py, k < 2 ? -2 : -1); if (k < len - 1) lift(img, px + sgn, py, 1); } }
}
// a square block (a rock-cut corbel, a pier) centred on cx: its top row in the ledge's shadow, lit east, dark west, a level soffit
export function sqCorbel(img, cx, y, w, h, R, b, o = {}) {
  const x0 = cx - (w >> 1);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t -= 0.8; else if (j >= h - 2) t -= j === h - 1 ? 1 : 0.5;
    if (i === w - 1 && j > 0 && j < h - 2) t += 0.7; else if (i === 0 && j > 0) t -= 0.5; if (o.f) t += o.f(i, j) || 0; P(img, x0 + i, y + j, R, t); }
}
// a stepped corbel centred on cx: each course narrower, its top row in the shadow of the one above, lit east
export function stepCorbel(img, cx, y, R, b, widths = [12, 9, 6], sh = 4, o = {}) {
  widths.forEach((w, s) => { const x0 = cx - (w >> 1);
    for (let j = 0; j < sh; j++) for (let i = 0; i < w; i++) { let t = b - s * 0.2; if (j === 0) t -= 0.8; else if (j === sh - 1) t -= 0.4; if (i === w - 1 && j > 0) t += 0.7; else if (i === 0 && j > 0) t -= 0.5;
      if (o.f) t += o.f(x0 + i, y + s * sh + j) || 0; P(img, x0 + i, y + s * sh + j, R, t); } });
}

// a corbel tapering out of the ledge's soffit back into the rock: rows y..y+h-1, its half-width running along a quarter round from
// wTop/2 to wBot/2 on its last row, o.cove (px per row from the top, default [1]) more where it runs into the soffit; its front
// upright for its upper part, then turning under toward the wall a step darker, lit on the east, dark on the west, the cove in the
// ledge's shadow, the last row in its own. o.f(dx, j) extra tone (dx from cx); o.R2 with o.g(dx, j) true for a second ramp (ash)
export function corbel(img, cx, y, h, wTop, wBot, R, b, o = {}) {
  const cove = o.cove ?? [1], rows = [], lo = o.lo ?? -1e9, hi = o.hi ?? 1e9;
  for (let j = 0; j < h; j++) { const u = j / Math.max(1, h - 1), k = Math.sqrt(Math.max(0, 1 - u * u)), c = cove[j] || 0;
    const hw = wBot / 2 + ((wTop - wBot) / 2) * k, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    rows.push([x0, x1]);
    for (let x = x0 - c; x < x1 + c; x++) { let t = b - Math.max(0, u - 0.45) * 2.2 - (j === h - 1 ? 0.5 : 0);
      if (x < x0 || x >= x1) t = b - 0.9 - (cove[j + 1] ? 0 : 0.3); else if (j === 0) t -= 0.3;
      else if (x === x1 - 1) t += 0.8; else if (x === x0) t -= 0.6;
      if (o.f) t += o.f(x - cx, j) || 0;
      if (x < lo || x >= hi) continue;
      const g = o.g && o.g(x - cx, j); P(img, x, y + j, g ? o.R2 : R, g ? t - 1 : t); } }
  return rows;
}
// pick grooves on a corbel centred on cx, its top at y: one long stroke on the west of its face leaning down to the east, and on a
// tall corbel a short one lower on the east (never a level pair: two marks side by side read as eyes); lower lips lit
export function corbelPicks(img, cx, y, h, seed = 1) {
  const g = (x, yy, len) => { for (let k = 0; k < len; k++) { lift(img, x + (k >> 1), yy + k, -2); if (k === len - 1) lift(img, x + (k >> 1), yy + k + 1, 1); else lift(img, x + (k >> 1) + 1, yy + k, 1); } };
  g(cx - 3 - Math.floor(hash(1, 1, seed) * 2), y + 2 + Math.floor(hash(1, 2, seed) * 2), 3 + (hash(1, 3, seed) < 0.5 ? 1 : 0));
  if (h > 10) g(cx + 1 + Math.floor(hash(2, 1, seed) * 2), y + h - 4, 2);
}
// the corbel of frame x0 in role r, kept inside its frame (a px clear of the frame's inner edges, for the outline)
export const corbelAt = (img, x0, r, y, h, wTop, wBot, R, b, o = {}) =>
  corbel(img, sx(x0, r), y, h, wTop, wBot, R, b, { lo: r === 'w' ? -1e9 : x0 + 1, hi: r === 'e' ? 1e9 : x0 + 15, ...o });
// a mortise cut in the rock at (x, y), w x h: black within, its upper lip in shadow, the lower lip lit (the light falls in from above)
export function mortise(img, x, y, w, h) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j === h - 1 ? idx(E.lampstone, 3.4) : DP[0]); }

// ---- BONE, at ledge size. Ends seen end-on (digits: steps b-2..b+2 of R, k the marrow / notch): a humeral ball, a femur's knee
// (two knuckles), a broken shaft (a ring round the marrow), a femur's head with its trochanter
export const ENDS = {
  ball: ['.234.', '22343', '12232', '.111.'],
  knee: ['.23.3.', '223343', '1222k2', '.1..1.'],
  shaft: ['.23.', '2k33', '1k22', '.11.'],
  head: ['.233..', '223432', '12223.', '.11.1.'],
};
export function boneEnd(img, x, y, kind, R = BW, b = 3) { ENDS[kind].forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.') continue; img.px(x + i, y + j, ch === 'k' ? DP[0] : idx(R, b - 2 + +ch)); } }); }
// a femur laid along from x, len px (two round knuckles at each end, a 2 px shaft between, lit along its top), rows y..y+5
const FEND = ['.23.', '2343', '.233', '.122', '1221', '.11.'];
export function femur(img, x, y, len, R = BW, b = 3) {
  for (let i = 0; i < len; i++) { const e = i < 4 ? i : i >= len - 4 ? len - 1 - i : -1;
    if (e < 0) { P(img, x + i, y + 2, R, b + 0.6); P(img, x + i, y + 3, R, b - 1); continue; }
    FEND.forEach((row, r) => { const ch = row[e]; if (ch !== '.') P(img, x + i, y + r, R, b - 2 + +ch + (i >= len - 4 && r < 2 ? 0.4 : 0)); }); }
}
// a skull face-on as a building unit, 8 wide (dome lit upper right, sockets and nose deep, never a lit eye); jaw false: 8 rows
const SK8 = ['..1223..', '.122344.', '11222233', '12222233', '1kk22kk3', '1kk12kk2', '.12nn23.', '..2121..', '..1222..', '...12...'];
export function skull(img, x, y, o = {}) {
  const R = o.R ?? BW, b = o.b ?? 3, g = SK8.slice(0, o.jaw ? 10 : 8);
  g.forEach((row, j) => { for (let i = 0; i < 8; i++) { const ch = row[i]; if (ch === '.') continue; img.px(x + i, y + j, ch === 'k' ? DP[0] : ch === 'n' ? DP[1] : idx(R, b - 2 + +ch)); } });
  if (o.crack) for (const [i, j] of [[5, 0], [5, 1], [4, 2], [4, 3]]) P(img, x + i, y + j, R, b - 2);
}
// a vertebra from the front, 6 x 4
export function vertebra(img, x, y, R = BW, b = 3) { gl(img, x, y, '.oaab.|pccccq|.cddc.|..dd..', { o: idx(R, b), a: idx(R, b + 1), b: idx(R, b + 2), c: idx(R, b), d: idx(R, b - 1), p: idx(R, b - 1), q: idx(R, b + 1) }); }

// ---- other things
// a clay oil lamp side-on (8 x 4): body, nozzle east with a black wick hole, loop handle west; unlit
export function clayLamp(img, x, y, b = 2.2, R = BT) { gl(img, x, y, '..abba..|.hbbbbcd|hbbbbbbe|.ffff...', { a: idx(R, b + 1), b: idx(R, b), c: idx(R, b + 1), d: DP[0], e: idx(R, b - 1), h: idx(R, b - 1), f: idx(R, b - 1.4) }); }
// illegible incised marks along a band (3 rows), cut c, lit lower lip l on some; strokes, never a word
const GLY = ['x.x|xxx|x.x', 'xx|x.|xx', 'x|x|x', 'xxx|.x.|.x.', '.x.|x.x|x.x', 'x..|xx.|x.x', 'xx|.x|xx', 'x.x|.x.|x.x', 'xxx|x..|x..'];
export function marks(img, x, y, w, c, l, seed = 1) {
  let cx = x; for (let k = 0; cx < x + w; k++) { const g = GLY[Math.floor(hash(k, 1, seed) * GLY.length)].split('|'), gw = g[0].length; if (cx + gw > x + w) break;
    g.forEach((row, j) => { for (let i = 0; i < gw; i++) if (row[i] === 'x') img.px(cx + i, y + j, c); }); if (l !== undefined && hash(k, 3, seed) < 0.5) img.px(cx + gw - 1, y + 3, l); cx += gw + 1 + (hash(k, 2, seed) < 0.2 ? 2 : 0); }
}
// a worn inscription that can never be read: broken strokes of unequal length along rows 2 apart, now and then a short upright,
// never a closed shape; c the cut, l a lit lower edge on some
export function strokes(img, x, y, w, rows, c, l, seed = 1) {
  for (let r = 0; r < rows; r++) { let cx = x + Math.floor(hash(r, 1, seed) * 2); const yy = y + r * 3;
    for (let k = 0; cx < x + w; k++) { const len = 1 + Math.floor(hash(k, r, seed) * 4), up = hash(k, r, seed + 5) < 0.25;
      if (cx + len > x + w) break;
      for (let i = 0; i < len; i++) img.px(cx + i, yy, c); if (up) img.px(cx + (hash(k, r, seed + 6) < 0.5 ? 0 : len - 1), yy + (hash(k, r, seed + 7) < 0.5 ? -1 : 1), c);
      if (l !== undefined && len > 1 && hash(k, r, seed + 2) < 0.5) img.px(cx + len - 1, yy + 1, l);
      cx += len + 1 + Math.floor(hash(k, r, seed + 3) * 3); } }
}
// the eye plates the room's chains run into, at x 2..5 and W-6..W-3, set just under the walking row
export function eyes(img, W, y = 1) { for (const x of [2, W - 6]) { rc(img, x, y, 4, 4, (i, j) => IR[(i === 0 || j === 3) ? 1 : (i === 3 || j === 0) ? 4 : 3]); rc(img, x + 1, y + 1, 2, 2, IR[0]); img.px(x + 2, y + 2, IR[2]); } }
// an iron strap down from (x, y0) to y1, 2 px: lit east
export function strap(img, x, y0, y1) { for (let y = y0; y < y1; y++) { P(img, x, y, IR, 2); P(img, x + 1, y, IR, 3.4); } }

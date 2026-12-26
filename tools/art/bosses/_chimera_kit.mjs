// What goes with the Chimera and is not itself: the goat's fire (in its throat, in the air at sixteen headings, bursting back out of its mouth, and burning where it fell), the same
// fire standing in the lion's mane when half its life is gone, and the smoke it coughs when it is choked with it. (What it hoses is src/jetfire.js.) A flame is a shape worked out again for
// every heading and every picture, in five hard tones; nothing here is a turned or scaled bitmap. Skipped by tools/bake_packs.mjs.
import { Img, C } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import * as PAL from '../palette.mjs';
const { sin, cos, PI, max, min, abs, ceil, floor, round, hypot } = Math, TAU = PI * 2, N = (c) => (typeof c === 'number' ? c : C(c)), FL = PAL.ENV.flame.map(N), ASH = [PAL.PHOBOS.ash[1], PAL.PHOBOS.ash[2], PAL.PHOBOS.ash[3], PAL.PHOBOS.ash[4]].map(N), TOP = FL.length - 1;
// a flame standing at (cx, by): w wide, h high, picture k of four; hottest low in the middle, its sway climbing it; lean: how far its tip goes over
export function tongue(I, cx, by, w, h, k, { s = 0, lean = 0, amp = 0.1, top = TOP } = {}) {
  for (let y = 0; y <= h; y++) { const t = y / h, r = w * min(1, 0.55 + t * 2.6) * (1 - t) ** 0.72 * (1 + 0.16 * sin(t * 9 - (k / 4) * TAU + s)), x0 = cx + sin(t * 4.4 - (k / 4) * TAU + s) * amp * h * t + lean * t * t * h; if (r < 0.45) continue;
    for (let x = ceil(x0 - r); x <= floor(x0 + r); x++) { const d = abs(x - x0) / r, q = (1 - d) * 1.1 + (1 - t) * 0.62 - 0.4 - (t < 0.12 ? 0.25 : 0), i = q > 1.08 ? TOP : q > 0.8 ? TOP - 1 : q > 0.5 ? TOP - 2 : q > 0.2 ? TOP - 3 : 1; I.px(round(x), round(by - y), FL[max(1, min(top, i))]); } }
}
// a ball of it going at the angle a: a blunt hot head, and three tails coming off it that never lie alike in two pictures
function ball(a, k) {
  const I = new Img(64, 64), u = [cos(a), sin(a)], n = [-u[1], u[0]], T = [[0, 25, 5.4, 0.2], [-3.4, 17, 3.2, 2.6], [3.4, 19, 3.2, 4.4]];
  for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const X = x - 32, Y = y - 32, f = X * u[0] + Y * u[1], r = X * n[0] + Y * n[1]; let q = -1; const hd = 1 - hypot(f * (f > 0 ? 1.05 : 0.82), r) / 7.2; if (hd > 0) q = 0.34 + hd * 1.1;
    for (const [o, l, w, s] of T) { const t = -f / l; if (t < 0 || t > 1) continue; const c = o * (1 - t * 0.2) + sin(t * 5.2 - k * PI + s) * 3 * t, W = w * (1 - t) ** 0.8 * (1 + 0.18 * sin(t * 11 - k * PI + s)), d = abs(r - c) / max(0.6, W); if (d < 1) q = max(q, (1 - d) * 0.8 + (1 - t) * 0.62 - 0.34); }
    if (q < 0) continue; I.px(x, y, FL[q > 1.12 ? TOP : q > 0.82 ? TOP - 1 : q > 0.5 ? TOP - 2 : q > 0.2 ? TOP - 3 : 1]); }
  I.outline(OUTLINE); return I;
}
// a puff of black smoke: a knot of it at first, then heaped up and leaning, then coming apart into rags
export function puff(k) {
  const I = new Img(48, 48), P = [[0, 2, 6.5], [-6, 4, 4.6], [6, 0, 5.4], [-2, -5, 5], [5, -8, 3.8], [-8, -2, 3.2]], g = [0.5, 0.78, 1, 1.14, 1.16, 1.02][k], q = [0, 0, 0, 0.36, 0.62, 0.8][k], sp = [0.6, 0.8, 1, 1.16, 1.36, 1.56][k], D = new Map();
  P.forEach(([x0, y0, r0], j) => { if (k === 0 && j > 2) return; const r = r0 * g * (k > 3 && j % 2 ? 0.7 : 1), cx = 24 + x0 * sp, cy = 28 + y0 * sp; for (let y = floor(cy - r); y <= cy + r; y++) for (let x = floor(cx - r); x <= cx + r; x++) { const d = hypot(x - cx, y - cy); if (d > r || (q && hypot(x - cx + r * 0.35, y - cy - r * 0.5) < r * q)) continue; const l = ((x - cx) * 0.55 - (y - cy) * 0.83) / r; D.set(y * 48 + x, ASH[l > 0.62 ? 3 : l > 0.12 ? 2 : l > -0.5 ? 1 : 0]); } });
  for (const [i, c] of D) I.px(i % 48, floor(i / 48), c); I.outline(OUTLINE); return I;
}
const flames = (pk, name, W, H, parts, o = {}) => { for (let k = 0; k < 4; k++) { const I = new Img(W, H), cx = W >> 1; for (const [x, w, h, s, q = {}] of parts) tongue(I, cx + x, H - 3, w, h * (1 + 0.12 * sin((k / 4) * TAU + s * 2)), k, { s, ...o, ...q }); if (o.line !== false) I.outline(OUTLINE); pk.put(name + '_' + k, I, cx, H - 3, name); } };
export function kit(pk) {
  for (let i = 0; i < 16; i++) for (let k = 0; k < 2; k++) pk.put('fire_' + i + (k ? 'b' : ''), ball((i * PI) / 8, k), 32, 32, 'fire');
  // where it fell: low broad tongues on the boards, as wide as they burn
  flames(pk, 'patch', 46, 26, [[-13, 3.2, 8, 1, { top: TOP - 1 }], [13, 3.2, 9, 2.4, { top: TOP - 1 }], [-7, 4.4, 14, 3.3], [7, 4.4, 13, 4.6], [0, 5, 17, 0.2]]);
  // in the goat's open throat (the jet it hoses out, the billow that bursts back out of it, and the blaze in the lion's mane are live: src/jetfire.js)
  flames(pk, 'throat', 27, 34, [[-4, 3, 13, 2.2, { top: TOP - 1 }], [4, 3, 12, 4, { top: TOP - 1 }], [0, 4.8, 25, 0.6]]);
  for (let k = 0; k < 6; k++) pk.put('smoke_' + k, puff(k), 24, 30, 'smoke');
}

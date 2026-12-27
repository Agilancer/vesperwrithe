// What comes loose about the Unburied Giant, and the wall he is behind: baked with his face into boss_procession_39_two (procession_39.mjs). Skipped by tools/bake_packs.mjs.
// The room is painted three times (tools/art/phobos/approach.mjs, wardedGate): whole; with the wall down; and with what fell lying under it. What one has that another has not is the picture.
import { Img, clamp } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import { V, stage, ell } from './_solid.mjs';
import { settle, layerOf, pieces, noise, paintAll } from './_figure.mjs';
import { shoeAt, num, GOLD, TRAIL, IRON } from './_giant.mjs';
import * as FC from './_giant_face.mjs';
import { gone, under, top, hole, HOLE, MID, F0, DARK } from '../phobos/giantwork.mjs';
import * as PAL from '../palette.mjs';
const { sin, cos, abs, max, min, floor, round, hypot, PI, atan2 } = Math, INK = num(OUTLINE), h2 = (i, j, s) => { let n = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ Math.imul(s, 1274126177); n = Math.imul(n ^ (n >>> 13), 1103515245); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
const small = (n, fn, ox = n / 2, oy = n / 2) => { const G = [], add = (name, solids, mat, o = {}) => G.push({ name, solids, mat, eps: 0.4, ao: 0.4, cast: 0.16, ...o }); fn(add); const L = new Img(n, n), Q = new (stage(n, n, ox, oy))().cast(G).shade().tidy(1).seams(1.6); Q.bake(L); settle(L); L.outline(OUTLINE); return L; };

export async function kit(pk, id) {
  const T = pk.atlas, K = pk.kinds[id] || (pk.kinds[id] = {}), put = (name, img, ox, oy) => { const b = img.bounds(); if (b) T.add(name, img.crop(b.x, b.y, b.w, b.h), { ox: ox - b.x, oy: oy - b.y }); return b; };
  const big = (name, img, ox, oy, most = 6) => { const P = pieces(img, most).map((b, i) => { const k = name + (i ? '_' + i : ''); T.add(k, img.crop(b.x, b.y, b.w, b.h), { ox: ox - b.x, oy: oy - b.y }); return k; }); K[name] = { frames: [P[0]], more: [P.slice(1)], dur: [1], loop: false }; };
  // ---- the wall, down
  const [{ ROOMS }, { wardedGate }, { waved }] = [await import('../../../src/rooms.js'), await import('../phobos/approach.mjs'), await import('../cloth.mjs')]; await import('../../../src/castle.js'); await import('../../../src/phobos.js');
  const [W0, W1, W2] = [0, 1, 2].map((o) => waved(() => wardedGate(ROOMS.approach_6, o)).back), X0 = MID - 226, Y0 = 84, WW = 452, HH = F0 - Y0, cut = (I) => I.crop(X0, Y0, WW, HH);
  big('breach', layerOf(cut(W1), cut(W0), 3), MID - X0, F0 - Y0); big('heap', layerOf(cut(W2), cut(W1), 6), MID - X0, F0 - Y0, 3);
  // ---- and what it comes down in: the wall's own stones, with the sun on some of them. Two courses to a piece, broken where they broke
  const L = [], at = []; for (let r = 0; r < 4; r++) { const y0 = 104 + r * 40, e = [MID - 172, ...[-1, 0, 1].map((k) => MID + k * 58 + (h2(r, k, 3) - 0.5) * 26 + (r & 1 ? 18 : -14)), MID + 172]; for (let c = 0; c < 4; c++) { const I = new Img(200, 60); let n = 0, sx = 0, sy = 0; const lo = (y) => e[c] + (h2(floor((y - 104) / 20), c, 9) - 0.5) * 16, hi = (y) => e[c + 1] + (h2(floor((y - 104) / 20), c + 1, 9) - 0.5) * 16, bx = round(e[c]) - 12;
    for (let y = y0; y < y0 + 40; y++) for (let x = max(bx, 0); x < bx + 198; x++) if (x >= lo(y) && x < hi(y) && gone(x, y) && !under(x, y)) { const k = hole(x, y) ? num(DARK) : W0.d[y * W0.w + x]; if (k) { I.d[(y - y0 + 4) * 200 + x - bx + 1] = k; n++; sx += x; sy += y; } }
    if (n < 24) continue; I.outline(OUTLINE); const cx = round(sx / n), cy = round(sy / n), name = 'chunk_' + L.length; put(name, I, cx - bx + 1, cy - y0 + 4); L.push(name); at.push([cx, cy]); } }
  K.chunks = { frames: L, more: L.map(() => []), dur: L.map(() => 1), loop: false, home: at };
  // ---- the cracks in it, before: out from the hole, a little further each time
  for (let s = 0; s < 3; s++) { const I = new Img(WW, HH), C = new Map(); for (let n = 0; n < 11; n++) { let a = n / 11 * 2 * PI + 0.2, x = HOLE[0] + cos(a) * 34, y = HOLE[1] + sin(a) * 26, d = a; for (let i = 0; i < [26, 58, 104][s]; i++) { if (i % 7 === 0) d = a + (h2(n, i, 5) - 0.5) * 1.8; x += cos(d); y += sin(d) * 0.8; const u = round(x), v = round(y); if (!gone(u, v) || under(u, v)) break; C.set(v * 4096 + u, 2); if (i < 44 && s) C.set(v * 4096 + u + 1, 1); } } for (const k of C.keys()) { const x = k % 4096 - X0, y = floor(k / 4096) - Y0; I.px(x, y, INK); const q = W0.d[(y + Y0) * W0.w + x + X0]; void q; } put('crack_' + s, I, MID - X0, F0 - Y0); }
  // ---- his eyes alone, and the one eye
  const url = new URL('./_giant_face.mjs', import.meta.url).href, EN = Object.keys(FC.EYES), PN = Object.keys(FC.PEEPS), R = await paintAll(url, [...EN.map((n) => FC.EYES[n]), ...PN.map((n) => FC.PEEPS[n]), ...FC.HANG, FC.LAP, FC.BACK]), pic = (i) => R[i].layers.body, h0 = FC.BASE.at[1] + 80, box = [FC.OX - 58, FC.OY - h0 - 36, 116, 36];
  EN.forEach((n, i) => { T.add(n, pic(i).crop(...box), { ox: FC.OX - box[0], oy: FC.OY - box[1] }); }); PN.forEach((n, i) => put(n, pic(EN.length + i), FC.OX, FC.OY)); FC.HANG.forEach((_, i) => put('hang_' + i, pic(EN.length + PN.length + i), FC.OX, FC.OY)); big('bulk', pic(R.length - 1), FC.OX, FC.OY, 6); big('lap', pic(R.length - 2), FC.OX, FC.OY, 6);
  // ---- the carter's boot, end over end; and stood
  for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * PI, c = cos(a), s = sin(a), up = [s, -c, 0], mid = V.mul(up, -9); put('boot_' + i, small(64, (add) => shoeAt(add, 0, V.add(mid, [c * -4, s * -4, 0]), V.mul(up, -1), V.unit([c * 0.96, s * 0.96, 0.28]))), 32, 32); } put('bootStand', small(64, (add) => shoeAt(add, 0, [0, 0, 0], [0, 1, 0], V.unit([0.96, 0, 0.28])), 32, 48), 32, 48);
  // ---- a marble: a twist of gold in it. He has had it since he was a boy
  for (let i = 0; i < 4; i++) { const w = i / 4 * PI; put('mar_' + i, small(30, (add) => add('m', [ell([0, 0, 0], [7.4, 7.4, 7.4], { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, 0)], (q, n, v) => { const x = n[0] * cos(w) + n[1] * sin(w), y = -n[0] * sin(w) + n[1] * cos(w), hl = hypot(n[0] + 0.36, n[1] + 0.44) < 0.26; if (hl) return { R: PAL.ENV.glass, v: 1, i: PAL.ENV.glass.length - 1, fix: 1 }; return abs(y - 0.34 * sin(x * 2.6)) < 0.2 ? { R: GOLD, v: v + 0.16, cuts: [0.14, 0.32, 0.54, 0.76, 0.94] } : { R: PAL.ENV.glass, v: v * 0.8 + 0.06, cuts: [0.14, 0.32, 0.54, 0.76, 0.94].slice(0, PAL.ENV.glass.length - 1) }; })), 15, 15); }
  // ---- a sneeze: down out of his nose and out over the floor, in rags
  for (let i = 0; i < 5; i++) { const I = new Img(300, 110), g = [0.5, 1, 1, 0.9, 0.7][i], hollow = [0, 0, 0.12, 0.4, 0.68][i]; for (let y = 0; y < 104; y++) for (let x = 0; x < 300; x++) { const t = y / 104, dx = x + 0.5 - 150, w = 10 + 104 * t ** 1.25, u = dx / w; if (abs(u) > 1 || t > g || t < hollow) continue; const a = noise(u * 5.4 + i * 0.7, t * 3.2 - i * 1.3, 17), b = noise(u * 11, t * 7 - i * 2.2, 5), k = a * 0.7 + b * 0.3 + (1 - abs(u)) * 0.22 - (t > g - 0.1 ? (t - g + 0.1) * 4 : 0) - (t < hollow + 0.12 && hollow ? 0.18 : 0); const c = k > 0.72 ? 3 : k > 0.6 ? 2 : k > 0.5 ? 1 : k > 0.43 ? 0 : -1; if (c >= 0) I.px(x, y, TRAIL[c]); } settle(I); put('gust_' + i, I, 150, 104); }
  void ell; void clamp; void top; void min; void atan2; void IRON;
}

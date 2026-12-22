// What the familiars' moves leave behind them, painted in five reference tones (dark to light) that src/familiars.js swaps for
// the ramp of the familiar's affliction: the crest a hammerfall drives along the floor (`wave`, and `surge` for a blade's), and
// two things in their own colours: the bone the skeleton throws, at eight angles, and the spider's web spread on the floor.
import { cel, part, lay, limb, ln, blob, R, stamp, ink, OX, GY, Img } from './_kit.mjs';
import { ENV as E, FOES_BEASTS_RAW as B, FOES_DEAD_RAW as D } from '../palette.mjs';
export const REF = [E.flame[0], E.flame[1], E.flame[2], E.flame[3], E.flame[4]];

// one tongue of a crest, leaning the way it runs (right): its leading edge white-hot, its back in the dark tones
function shard(q, x, h, w, lean, cut = 0) {
  for (let j = 0; j < h; j++) { const k = j / h, half = Math.max(0.5, w * (1 - k * k)), c = x + lean * Math.pow(k, 1.6), a = Math.round(c - half), b = Math.round(c + half), n = b - a;
    for (let i = 0; i < Math.max(1, n); i++) { const lead = n - 1 - i, t = j < 1 ? 1 : lead === 0 && j > h * 0.25 ? 4 : lead <= (n > 5 ? 2 : 1) && j > 1 ? 3 : i < (n > 5 ? 2 : 1) ? 1 : 2; if (cut && i < cut && (j >> 1) % 2) continue; q.px(a + i, GY - 1 - j, REF[t]); } }
}
// clods and sparks thrown up behind it, each a shape of three pixels or more
const clod = (q, x, y, t) => { q.rect(OX + x, GY - y, 2, 2, REF[t]); q.px(OX + x + 1, GY - y, REF[Math.min(4, t + 1)]); };
const crest = (L, C0) => part((q) => { for (const [x, h, w, l, c] of L) shard(q, OX + x, h, w, l, c); for (const [x, y, t] of C0) clod(q, x, y, t); });
const WAVE = [
  crest([[-8, 4, 2.4, 1, 1], [-4, 7, 2.6, 2], [1, 12, 3.2, 4]], [[-10, 7, 1], [-6, 11, 2]]),
  crest([[-9, 5, 2.2, 1, 1], [-3, 9, 2.8, 3], [2, 10, 3.4, 5]], [[-12, 5, 1], [-3, 14, 3]]),
  crest([[-7, 6, 2.6, 2, 1], [-2, 8, 2.6, 2], [2, 13, 3, 4]], [[-11, 9, 1], [-7, 13, 2]]),
  crest([[-9, 3, 2.4, 1, 1], [-5, 8, 2.8, 3], [1, 11, 3.4, 5]], [[-12, 6, 2], [-1, 15, 3]])];
const SURGE = [
  crest([[-15, 5, 2.6, 1, 1], [-10, 10, 3.2, 3, 1], [-4, 14, 3.6, 4], [3, 20, 4.6, 7]], [[-18, 8, 1], [-13, 15, 2], [-3, 22, 3]]),
  crest([[-16, 7, 2.8, 2, 1], [-9, 9, 3, 2, 1], [-3, 17, 3.8, 5], [4, 18, 4.8, 8]], [[-19, 6, 1], [-11, 18, 2], [1, 24, 3]]),
  crest([[-14, 6, 2.8, 1, 1], [-10, 12, 3.2, 3, 1], [-4, 13, 3.6, 4], [3, 21, 4.4, 7]], [[-18, 11, 1], [-15, 14, 2], [-5, 21, 3]]),
  crest([[-16, 4, 2.6, 1, 1], [-9, 11, 3, 3, 1], [-3, 16, 3.8, 5], [4, 19, 4.8, 8]], [[-20, 7, 1], [-12, 16, 2], [-1, 25, 3]])];

const Bo = D.bone, ANG = [[1, 0], [2, 1], [1, 1], [1, 2], [0, 1], [-1, 2], [-1, 1], [-2, 1]];
const BONE = ANG.map(([a, b]) => { const l = Math.hypot(a, b), u = [a / l, -b / l], n = [-u[1], u[0]], img = cel(), c = [OX + 0.5, GY + 0.5], P = (d, s = 0) => [c[0] + u[0] * d + n[0] * s, c[1] + u[1] * d + n[1] * s];
  limb(img, [[...P(-4.6), 1.3], [...P(0), 1], [...P(4.6), 1.3]], Bo.slice(1)); for (const e of [-1, 1]) for (const s of [-1, 1]) blob(img, ...P(e * 5.4, s * 1.5), 1.6, 1.6, Bo.slice(2)); return ink(img); });

// a web flat on the stones, seen as low as the floor is: eight rows deep, two rounds and the six threads that hold them. The
// round nearest the eye is two pixels thick and bright, just clear of the pool that lies along the floor's edge; the far one is a
// grey hair; it frays before it goes
const WEB = [[-25, 0], [-11, -4], [10, -4], [25, 0], [13, 3], [-12, 3]];
function web(k) {
  const S = B.silk, img = cel(), f = k ? 1 : 0.5, y0 = GY - 6, N = 6, at = (i, r) => { const e = WEB[((i % N) + N) % N]; return [OX + Math.round(e[0] * r * f), y0 + Math.round(e[1] * r * f)]; }, gone = (i, r) => (k === 2 ? (i * 3 + r * 5) % 8 < 2 : k === 3 ? (i * 3 + r * 5) % 8 < 5 : false);
  for (let i = 0; i < N; i++) { if (k === 3 && i % 3 === 1) continue; ln(img, [[OX, y0], at(i, 1)], S[1]); }
  for (const [r, q] of [[1, 0.5], [2, 1]]) for (let i = 0; i < N; i++) { if (gone(i, r)) continue; const p = at(i, q), n = at(i + 1, q), near = p[1] + n[1] > y0 * 2; ln(img, [p, n], near ? S[r === 2 ? 3 : 2] : S[r === 2 ? 2 : 1]); if (near && r === 2) ln(img, [[p[0], p[1] + 1], [n[0], n[1] + 1]], S[3]); }
  return img;
}
export const FXS = { wave: WAVE, surge: SURGE, bone: BONE, web: [0, 1, 2, 3].map(web) };

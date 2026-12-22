// The light and the wet in the Gallowswood's air: firelight and lamplight
// on the ground, mist lying on a ford. Each is flat steps with cut edges (no dither, no blur); the mist is
// the only see-through paint in the wood, two flat strengths of it.
import { Img, rng } from './px.mjs';
import { idx, WD, E as ENV } from './woods_kit.mjs';
import { vnoise } from './woods_forge.mjs';
const { sin, abs, max, min, floor, ceil, round, sqrt, PI } = Math;
const thin = (c, a) => ((c & 0xffffff) | (a << 24)) >>> 0;
// warm light on the lip and a little of the earth under it: brightest under the flame, its ends in broken strokes
function glow(W, D, seed) { const I = new Img(W, D + 2), r = rng(seed), T = [[5, 4, 3], [4, 3, 2], [3, 2, 2]]; for (let d = 0; d < D; d++) { let x = round(W * 0.5 * (d / D) ** 1.5 * 0.7); const x1 = W - x; while (x < x1) { const L = 3 + floor(r() * 9), u = abs(x + L / 2 - W / 2) / (W / 2), keep = d < 2 ? 1.12 - u * u * 0.9 : 1.02 - u * 0.95 - d / D * 0.35; if (r() < keep) for (let i = 0; i < L && x + i < x1; i++) I.px(x + i, d + 1, idx(WD, T[min(2, floor(u * 3))][min(2, d >> 1)] - (d > 5 ? 1 : 0))); x += L + (d ? 1 + floor(r() * 2 + u * 4) : 0); } } return [I, W >> 1, 1]; }
// mist on the water: long low lenses of it, one over another, the nearest the thickest, his boots in it
function mist() { const W = 232, H = 30, I = new Img(W, H), r = rng(87), A = thin(ENV.mist[2], 70), B = thin(ENV.mist[1], 120); for (let k = 0; k < 9; k++) { const y0 = 4 + k * 2.7, L = 60 + r() * 90, cx = W * (0.3 + r() * 0.4), th = 1 + (k > 2 ? 1 : 0) + (k > 5 ? 1 : 0); for (let x = floor(cx - L / 2); x < cx + L / 2; x++) { const u = abs(x - cx) / (L / 2), t = th * sqrt(max(0, 1 - u * u)) + (vnoise(x / 13, k, 5) - 0.5) * 1.6, yy = round(y0 + sin(x / 31 + k) * 1.2); for (let j = 0; j < round(t); j++) { const c = k > 4 && j > 0 && u < 0.7 ? B : A; if (x > 0 && x < W && yy + j < H) I.px(x, yy + j, c); } } } return [I, 0, H + 6]; }
export const AIR = { fglow: () => glow(124, 9, 5), fglowW: () => glow(58, 4, 9), mistf: mist };

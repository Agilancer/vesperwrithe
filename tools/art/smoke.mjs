// Smoke that rises: the billows a far plume is made of (src/plumes.js sends them up). Each is painted at every size it
// passes through, never scaled: a lobed head, its body, its shaded crown, lit from under by the fires (lo) while it is low
// and from the sky (hi) when it is high; and the flat wisps a plume parts into. R: the air's ramp it hangs in, dark to light;
// over: nothing burns under it, the moon alone lights its shoulders.
import { Img } from './px.mjs';
const { ceil, floor, sqrt, sin, cos, abs, max, round } = Math;
// a billow is a heap: a body and the heads that swell out of it, each round in itself, the light along each one's own rim
// and its shade where it goes in behind the next
function billow(r, v, R, lit, over) { const W = ceil(r * 1.45) * 2 + 3, H = ceil(r * 1.25) * 2 + 3, I = new Img(W, H), cx = W >> 1, cy = H >> 1, h = (i, j) => { const q = sin((v * 31 + i * 7 + 1) * 12.9898 + j * 78.233) * 43758.5453; return q - floor(q); };
  const n = r < 4 ? 2 : r < 9 ? 4 : 6, L = [[0, 0, r * 0.72, 0]]; for (let i = 0; i < n; i++) { const a = (i / n) * 6.283 + h(i, 1) * 0.9 + v * 0.7, d = r * (0.5 + 0.18 * h(i, 2)); L.push([cos(a) * d * 1.25, sin(a) * d * 0.86, r * (0.36 + 0.2 * h(i, 3)), r * (0.1 + 0.34 * h(i, 4))]); }
  for (let j = -cy; j <= cy; j++) for (let i = -cx; i <= cx; i++) { let z = -1e9, z2 = -1e9, m = null; for (const l of L) { const dx = i - l[0], dy = j - l[1], q = l[2] * l[2] - dx * dx - dy * dy; if (q <= 0) continue; const k = sqrt(q) + l[3]; if (k > z) { z2 = z; z = k; m = l; } else if (k > z2) z2 = k; } if (!m) continue;
    const nx = (i - m[0]) / m[2], ny = (j - m[1]) / m[2], nz = sqrt(max(0, 1 - nx * nx - ny * ny)), up = over ? -1 : 1, s = nx * 0.3 + ny * 0.78 * up + nz * 0.36 + (i / r) * 0.1 + (j / r) * 0.28 * up; I.px(cx + i, cy + j, z2 > -1e8 && z - z2 < r * 0.05 && s < 0.4 ? R[0] : s > 0.86 ? lit : s > 0.24 ? R[1] : R[0]); }
  return [I, cx, cy]; }
// a rag of it: thick at the middle, paler along its top, each end torn into two strands of their own length
function wisp(l, R) { const T = 2.2 + l / 7, H = ceil(T) + 7, m = H >> 1, I = new Img(l * 2 + 1, H); for (let i = -l; i <= l; i++) { const u = i / l, a = abs(u), th = T * (1 - a ** 1.7), y = m + sin(i / 9 + l) * 1.4 + u * 1.2, split = l > 9 && a > (u < 0 ? 0.52 : 0.6); if (th < 0.5) continue; for (let q = 0; q < th; q++) { if (split && round(th / 2) === q && th > 1.4) continue; if (split && a > 0.84 && q < th / 2 === u < 0) continue; I.px(l + i, round(y - th / 2 + q + (split ? (q < th / 2 ? -1 : 1) * (a - 0.5) * 2 : 0)), q < th * 0.55 ? R[1] : R[0]); } } return [I, l, m]; }
export const SIZES = { lo: [2, 16], hi: [4, 27] }, SHAPES = 3;
export function smoke(A, over) { const F = {}; for (const [k, lit] of [['lo', A[4]], ['hi', A[3]]]) for (let r = SIZES[k][0]; r <= SIZES[k][1]; r++) for (let v = 0; v < SHAPES; v++) F[`sm${k}${r}_${v}`] = () => billow(r, v, [A[1], A[2]], lit, over); for (const l of [6, 12, 18, 26, 36]) F['smw' + l] = () => wisp(l, [A[1], A[2]]); return F; }

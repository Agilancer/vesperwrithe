// Smoke that rises: the billows a far plume is made of (src/plumes.js sends them up). Each is painted at every size it
// passes through, never scaled: a lobed head, its body, its shaded crown, lit from under by the fires (lo) while it is low
// and from the sky (hi) when it is high; and the flat wisps a plume parts into. R: the air's ramp it hangs in, dark to light;
// over: nothing burns under it, the moon alone lights its shoulders.
import { Img, vnoise } from './px.mjs';
const { ceil, hypot, sin, abs, atan2, round } = Math;
function billow(r, v, R, lit, over) { const W = ceil(r * 1.45) * 2 + 3, H = ceil(r * 1.25) * 2 + 3, I = new Img(W, H), cx = W >> 1, cy = H >> 1, X = v * 2.17 + 0.6, Y = v * 3.71 + 1.3;
  for (let j = -cy; j <= cy; j++) for (let i = -cx; i <= cx; i++) { const a = atan2(j, i / 1.2), d = hypot(i / 1.2, j) / (r * (1 + 0.13 * sin(a * 3 + X) + 0.08 * sin(a * 5 + Y))); if (d > 1) continue; const l = (i * 0.45 + j * (over ? -0.8 : 0.8)) / r + (vnoise((i / r) * 3.2 + v * 9 + 20, (j / r) * 3.2 + 20, 8) - 0.5) * 0.3; I.px(cx + i, cy + j, l > 0.42 ? lit : l > -0.1 ? R[1] : R[0]); }
  return [I, cx, cy]; }
function wisp(l, R) { const I = new Img(l * 2 + 1, 8); for (let i = -l; i <= l; i++) { const th = 3.2 * (1 - abs(i / l) ** 1.4) - 0.3; for (let q = 0; q < th; q++) I.px(l + i, round(5 - q + sin(i / 9 + l) * 1.4), R[1]); } return [I, l, 4]; }
export const SIZES = { lo: [2, 16], hi: [4, 27] }, SHAPES = 3;
export function smoke(A, over) { const F = {}; for (const [k, lit] of [['lo', A[4]], ['hi', A[3]]]) for (let r = SIZES[k][0]; r <= SIZES[k][1]; r++) for (let v = 0; v < SHAPES; v++) F[`sm${k}${r}_${v}`] = () => billow(r, v, [A[1], A[2]], lit, over); for (const l of [6, 12, 18, 26, 36]) F['smw' + l] = () => wisp(l, [A[1], A[2]]); return F; }

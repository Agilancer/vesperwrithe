// Shared drawing kit for the hand-built foe rigs (tools/art/foes/_bulwark.mjs, _blinker.mjs): painting in the space of
// a bone, finding which way a bent limb faces, and the angles a straight edge steps cleanly across the grid at.
import { unit, sub, add, len } from './_garrison.mjs';

export const dot2 = (a, b) => a[0] * b[0] + a[1] * b[1];
export const neg = (v) => [-v[0], -v[1]];
// every pixel whose centre lies within ext of q0, in the frame (u along, n across): fn(a, b, x, y) -> colour or 0
export function local(L, q0, u, n, ext, fn) {
  const x0 = Math.floor(q0[0] - ext), x1 = Math.ceil(q0[0] + ext), y0 = Math.floor(q0[1] - ext), y1 = Math.ceil(q0[1] + ext);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const dx = x + 0.5 - q0[0], dy = y + 0.5 - q0[1], c = fn(dx * u[0] + dy * u[1], dx * n[0] + dy * n[1], x, y);
    if (c) L.px(x, y, c);
  }
}
// which way a limb's front lies: away from the line through its ends, on the side its middle joint stands out
export function frontOf(a, m, b, fallback) {
  const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d)));
  if (len(off) < 0.4) return fallback;
  return unit([0, 0], off);
}
// a straight edge (a blade, a haft) only at angles where it steps evenly across the grid (1:4, 1:3, 1:2, 2:3, 1:1 ...)
const RATIOS = [[1, 0], [4, 1], [3, 1], [2, 1], [3, 2], [1, 1], [2, 3], [1, 2], [1, 3], [1, 4]];
const ANG = []; for (let q = 0; q < 4; q++) for (const [x, y] of RATIOS) { const v = [[x, y], [-y, x], [-x, -y], [y, -x]][q], l = Math.hypot(v[0], v[1]); ANG.push([v[0] / l, v[1] / l]); }
export const snapU = (u) => { let b = ANG[0], bd = -2; for (const a of ANG) { const d = a[0] * u[0] + a[1] * u[1]; if (d > bd) { bd = d; b = a; } } return b; };

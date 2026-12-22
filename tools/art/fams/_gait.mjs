// How the small walkers walk. A planted foot goes straight back under the body exactly as fast as the body goes forward
// (`stride` pixels to a full cycle), then lifts, folds and reaches for the next step; src/familiars.js runs the cycle on the
// ground he has covered, so no foot slides at any speed.
import { OX, GY } from './_kit.mjs';
export const TAU = Math.PI * 2;
export const wave = (i, n = 8, ph = 0) => Math.sin((i / n + ph) * TAU);
export const gp = (dx, dy) => [OX + dx, GY + dy];   // a point from the feet's origin on the floor
// where a foot is at phase p (0..1): [forward of its rest, up (negative)]
export function step(p, stride, duty = 0.6, lift = 3) { p = ((p % 1) + 1) % 1; const reach = stride * duty; if (p < duty) return [reach * (0.5 - p / duty), 0]; const q = (p - duty) / (1 - duty), e = q * q * (3 - 2 * q); return [reach * (e - 0.5), -Math.sin(Math.PI * q) * lift]; }
// a running foot: down for a short part of a long stride (as still under him as a walking one), then it trails, folds and reaches past
// where it will land
export function bound(p, stride, duty = 0.2, lift = 5, over = 2) { p = ((p % 1) + 1) % 1; const reach = stride * duty; if (p < duty) return [reach * (0.5 - p / duty), 0]; const q = (p - duty) / (1 - duty), e = q * q * (3 - 2 * q); return [reach * (e - 0.5) - over * Math.sin(TAU * q), -Math.sin(Math.PI * q) * lift]; }
// the joint of a two-boned limb from A to F; `bend` +1 or -1 picks its side
export function ik(A, F, l1, l2, bend = 1) { const dx = F[0] - A[0], dy = F[1] - A[1], d = Math.min(l1 + l2 - 0.05, Math.max(Math.abs(l1 - l2) + 0.05, Math.hypot(dx, dy) || 0.01)), a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)), n = Math.hypot(dx, dy) || 1, ux = dx / n, uy = dy / n; return [A[0] + ux * a + uy * h * bend, A[1] + uy * a - ux * h * bend]; }

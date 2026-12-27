// For the men in full harness who come after the line: what a bowed or a thin blade leaves in the air, and how a cape lies on its dead.
import { V3, PAL, clamp, lerp } from './_harness.mjs';
import { sweep } from '../../panoply/body.mjs';
import { FG } from './_guard.mjs';
const { add } = V3, S = PAL.HERO.steel;
// The way the drawn point came, and no more: a line one px wide where it began and o.th (2) at its head, bowed as he bowed it, that keeps o.gap
// px of air from the steel and never crosses it. at: where the drawn point is from his hand, [along the hilt, across it], as drawn
export const wisp = (o = {}) => (rig, fr, i) => {
  const K = rig.sk.k, ps = fr.slice(Math.max(0, i - (o.back ?? 1)), i + 1).map((q) => q.p), p = fr[i].p, [L, off] = o.at || [rig.suit.wlen * K, 0], turned = (o.far ? p.wrf : p.wr) === 180 ? -1 : 1, Q = sweep(rig.sk, ps, 0, L / K, { n: 30, far: o.far, e1: (off * turned) / K, from: o.from ?? 0 }).a, g = rig.solve(p), C = [g.hip[0], g.hip[1] - 14 * K];
  let turn = 0; for (let j = 1; j < Q.length; j++) turn += (Q[j - 1][0] - C[0]) * (Q[j][1] - C[1]) - (Q[j - 1][1] - C[1]) * (Q[j][0] - C[0]); const sd = turn > 0 ? 1 : -1, R = o.R || [PAL.ENV.iron[5], S[3], S[4]], th = o.th ?? 2, gap = o.gap ?? 2.6;
  return (F, c) => { const w = F.w, D = F.img.d, G = F.grp, steel = [], own = o.far ? FG.propF : FG.prop; for (let k = 0; k < G.length; k++) if (G[k] === own && D[k]) steel.push([(k % w) - F.ox + 0.5, Math.floor(k / w) - F.oy + 0.5]);
    const clear = Q.map((q) => steel.every(([x, y]) => Math.hypot(q[0] - x, q[1] - y) > gap)); let n = Q.length - 1; while (n > 4 && !clear[n]) n--; let a = n; while (a > 0 && clear[a - 1]) a--; if (n - a < 4) return;
    const xs = Q.map((q) => q[0]), ys = Q.map((q) => q[1]);
    for (let y = Math.floor(Math.min(...ys)) - 3; y <= Math.max(...ys) + 3; y++) for (let x = Math.floor(Math.min(...xs)) - 3; x <= Math.max(...xs) + 3; x++) { const cx = x + 0.5, cy = y + 0.5; let b = 0, bd = 1e9; for (let j = a; j <= n; j++) { const e = (cx - Q[j][0]) ** 2 + (cy - Q[j][1]) ** 2; if (e < bd) { bd = e; b = j; } } if (b === a || b === n) continue;
      const T = [Q[b + 1][0] - Q[b - 1][0], Q[b + 1][1] - Q[b - 1][1]], l = Math.hypot(...T) || 1, v = ((cx - Q[b][0]) * T[1] - (cy - Q[b][1]) * T[0]) / l * sd, t = (b - a) / (n - a), W = 1 + (th - 1) * clamp(Math.min((t - 0.3) * 2.4, (1 - t) * 7)); if (v > 0.5 || v <= 0.5 - W) continue;
      const X = x + F.ox, Y = y + F.oy; if (X < 0 || Y < 0 || X >= w || Y >= F.h) continue; const k = Y * w + X; if (D[k]) continue; D[k] = R[t < 0.34 ? 0 : v > -0.5 && t > 0.6 ? 2 : 1]; } }; };
// His cape, once he is down: laid along him, over his back or out from under him. p.pall: { top: [[x, up], ...] its upper edge from end to end,
// low: [[x, up], ...] its lower one, z, dx: how his folds run down it }. P: its mat (v, d), hem: [breadth, lit, dark]
export const pall = (P, hem, o = {}) => (c) => { const q = c.p.pall; if (!q) return; const at = (L, x) => { let i = 1; while (i < L.length - 1 && L[i][0] < x) i++; const [a, b] = [L[i - 1], L[i]]; return lerp(a[1], b[1], clamp((x - a[0]) / (b[0] - a[0] || 1))); }, T = q.top, B = q.low, x0 = T[0][0], x1 = T.at(-1)[0], he = q.hem ?? -1;
  c.V.panel([0, 0, q.z ?? 16], [1, 0, 0], [0, -1, 0], [...T, ...[...B].reverse()], (x, y) => { const t = at(T, x), b = at(B, x), d = t - y, u = (y - b) / Math.max(1, t - b), e = he < 0 ? x - x0 : x1 - x; if (hem && (e < hem[0] || (q.side && y - b < 1.5))) return d < 1.6 ? hem[1] : hem[2]; const X = (x + (1 - u) * (q.dx ?? 3)) / (q.pl ?? 6), f = ((X + 0.34 * Math.sin(X * 2.1)) % 1 + 1) % 1; return P(d < 1.3 ? 0.62 : 0.4 + 0.16 * u, f < 0.2 && d > 1 ? -1 : f < 0.34 ? 1 : 0); }, q.g ?? FG.cape, { lift: 0 }); };
// where the drawn point of a blade is in a key: for the stars that stand on it
export const pointOf = (rig, p, at, far) => { const K = rig.sk.k, turned = (far ? p.wrf : p.wr) === 180 ? -1 : 1, g = rig.solve(p), w = (p.wf ?? 90) * Math.PI / 180, H = far ? g.armF.hand : g.armN.hand, U = far ? [Math.sin(w), Math.cos(w), 0] : g.U, l = Math.hypot(U[0], U[1]) || 1, q = add(add(H, U, at[0]), [-U[1] / l, U[0] / l, 0], at[1] * turned); return [q[0], -q[1]]; };
// (and put on them: every warning that has no place of its own yet. far: the clips' keys whose star is on the far hand's, as 'clip.key')
export const starred = (rig, C, at, far = []) => { for (const [n, c] of Object.entries(C)) (c.keys || []).forEach(([, p, x], i) => { if (x && x.tell && !x.at && (p.wn !== null)) x.at = pointOf(rig, p, at, far.includes(`${n}.${i}`)); }); return C; };

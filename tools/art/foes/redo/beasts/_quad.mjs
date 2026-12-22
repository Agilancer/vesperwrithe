// The Pack's shared quadruped (rat, hound, wolf, boar ...): a side-on animal skeleton facing right, paws on y = 0.
// Spine: hip joint -> shoulder joint, with the croup, the back, the withers, the brisket and the tuck of the belly
// hung on it. Forelegs: shoulder blade (withers -> shoulder joint), humerus back to the elbow, forearm down to the
// wrist, pastern, paw. Hind legs: thigh forward to the stifle, gaskin back to the hock, cannon, paw. The far pair is
// two ramp steps darker. quad(S) -> { base, paint, idle, walk, run, crouch, air, hurt, death, jump, land }.
//   S: len hipH shH crp wth rump sag chestF cd fl ld | fore [hu, fa, pa] hind [fe, ti, mt] hindX foreX farX
//      wF [3 half-widths] wH [3] | coat belly | neckBase neck neckW | heads headPivot | paw pawF pawPivot | furN furS
//      tiny (legs as lines) | hooks: tail(st, L, g, p, f) trunkDetail(L, g, p) neckDetail(L, g, p) crest(L, g, p)
import { sculpt, ikp, add, mix, dim, R, hash, PAL } from '../_kit.mjs';

const sub2 = (a, b) => [a[0] - b[0], a[1] - b[1]];
const unit = (v) => { const d = Math.hypot(v[0], v[1]) || 1; return [v[0] / d, v[1] / d]; };
const rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
const lerp = (a, b, t) => a + (b - a) * t;
export const T = (v, j) => v[Math.min(j, v.length - 1)];
const DUST = [PAL.ENV.bark[3], PAL.ENV.bark[4], PAL.FOES_DEAD.hemp[3]];
const LO = { belly: 0.25, bevel: 1.2, base: 0.56, contrast: 0.62 };

export function puff(L, q, r, seed) {
  for (let i = 0; i < 4; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.6 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 2) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], DUST[1]); L.rect(x - (s >> 1), y - s, s, 1, DUST[2]); }
}

export function quad(S) {
  const C = S.coat, CF = S.far || dim(C, 2), B = S.belly || C;
  const hx = -S.len / 2, sx = S.len / 2, H0 = hx + S.hindX, F0 = sx + S.foreX, fx = S.farX, u = S.hipH / 19;
  const FL = S.fore[0] + S.fore[1] + S.fore[2], HL = S.hind[0] + S.hind[1] + S.hind[2];
  const headY0 = -S.shH + S.neckBase[1] + S.neck[1];
  const base = () => ({ hip: [hx, -S.hipH], sh: [sx, -S.shH], nf: [H0, 0], ff: [H0 + fx, 0], nh: [F0, 0], fh: [F0 + fx, 0], head: [0, 0], mouth: 0, arch: 0, tail: 0, up: {} });

  // one leg: the root, two long bones by IK, a third (pastern / cannon) set by how the paw is carried
  function leg(st, L, p, hind, far, tgt, free) {
    const Rp = far ? CF : C, [l1, l2, l3] = hind ? S.hind : S.fore, w = hind ? S.wH : S.wF, root = add(hind ? p.hip : p.sh, [far ? fx * 0.6 : 0, far ? -0.5 : 0]);
    let paw, d;
    if (free) { paw = [free[0], free[1]]; d = rot(unit(sub2(paw, root)), (hind ? -0.35 : 0) + (free[2] || 0) * 1.2); }
    else { paw = [tgt[0], -1 - tgt[1]]; d = rot([0, 1], (hind ? -0.3 : 0) + tgt[1] * (hind ? 0.12 : 0.16)); }
    const j2 = [paw[0] - d[0] * l3, paw[1] - d[1] * l3], bend = hind ? -1 : 1;
    let j1 = ikp(root, j2, l1, l2, bend).mid; if (j1[1] > -1) j1 = ikp(root, j2, l1, l2, -bend).mid;
    if (S.tiny) {
      const a = st.P(root).map(R), b = st.P(j1).map(R), c = st.P(j2).map(R), q = st.P(paw).map(R);
      if (!far && hind) L.rect(Math.min(a[0], b[0]), a[1], Math.abs(a[0] - b[0]) + 2, Math.max(2, b[1] - a[1] + 1), Rp[3]);
      L.line(a[0], a[1], b[0], b[1], Rp[far ? 3 : 2]); L.line(b[0], b[1], c[0], c[1], Rp[far ? 3 : 2]); L.line(c[0], c[1], q[0], q[1], S.foot[far ? 0 : 1]);
      L.px(q[0] + 1, q[1], S.foot[far ? 0 : 2]);
      return { j1, j2, paw };
    }
    if (!far || !hind) st.limb(L, root, j1, w[0], w[1], Rp, LO); else st.limb(L, mix(root, j1, 0.35), j1, w[0] * 0.8, w[1], Rp, LO);
    st.limb(L, j1, j2, w[1], w[2], Rp, { ...LO, belly: 0.12 }); st.limb(L, j2, paw, w[2], w[2] * 0.9, Rp, { ...LO, belly: 0 });
    if (!far) { const k = st.P(hind ? j2 : j1).map(R); L.px(k[0] + (hind ? -1 : -1), k[1], Rp[5]); }   // the point of the hock / elbow
    st.stamp(L, far ? S.pawF : S.paw, S.pawPivot, paw);
    return { j1, j2, paw };
  }

  function geo(p) {
    const hip = p.hip, sh = p.sh;
    const croup = add(hip, [-1, -S.crp]), rump = add(hip, [-S.rump, -S.crp + 3]), butt = add(hip, [-S.rump + 1, 3]);
    const wth = add(sh, [-3, -S.wth]), nk = add(sh, [3, -S.wth + 2]), chest = add(sh, [S.chestF, 1]), brisket = add(sh, [-1, S.cd]);
    const mid = add(mix(croup, wth, 0.5), [0, S.sag + (p.arch || 0)]);
    const belly = add(mix(hip, sh, 0.42), [0, S.ld]), flank = add(hip, [4, S.fl]);
    const nb = add(sh, S.neckBase), hq = add(add(nb, S.neck), p.head);
    return { hip, sh, croup, rump, butt, wth, nk, chest, brisket, mid, belly, flank, nb, hq, tailRoot: add(hip, [-S.rump + 1, -S.crp + 3]), nose: add(hq, S.nose || [12, 2]) };
  }

  // o: { hit(g) -> [a, b, r] on live keys, fx(st, g) drawn over everything, anch(g) -> more hoists }
  function paint(st, f, p, o = {}) {
    const { P } = st, g = geo(p);
    st.part((L) => { leg(st, L, p, true, true, p.ff, p.up.ff); leg(st, L, p, false, true, p.fh, p.up.fh); });
    if (S.tail) st.part((L) => S.tail(st, L, g, p, f));
    st.part((L) => {
      sculpt(L, [g.rump, g.croup, g.mid, g.wth, g.nk, g.chest, g.brisket, g.belly, g.flank, g.butt].map(P), C, { bevel: S.bevel || 3, base: 0.54, contrast: 0.64 });
      // the pale underbelly: a cluster along the brisket and the tuck, in shadow
      const a = P(add(g.brisket, [3, -1])).map(R), b = P(add(g.belly, [0, -1])).map(R), c = P(add(g.flank, [-1, -1])).map(R);
      L.line(a[0], a[1], b[0], b[1], B[2]); L.line(b[0], b[1], c[0], c[1], B[1]); L.line(a[0], a[1] - 1, b[0] - 1, b[1] - 1, B[3]);
      // the coat's broken edge along the back: tufts that stand a pixel proud, each with its own notch
      for (let k = 0; k < (S.furN || 0); k++) {
        const t = (k + 0.3 + hash(k, 7, S.len) * 0.4) / S.furN, q = (t < 0.5 ? mix(g.croup, g.mid, t * 2) : mix(g.mid, g.wth, t * 2 - 1)), e = P(q).map(R), s = S.furS || 1;
        L.rect(e[0], e[1] - s, 2 + (k & 1), s, C[4]); L.px(e[0], e[1] - s, C[5]); L.px(e[0] + 2 + (k & 1), e[1], C[1]);
      }
      if (S.trunkDetail) S.trunkDetail(L, g, p, st);
    }, { sep: C[0] });
    st.part((L) => { leg(st, L, p, true, false, p.nf, p.up.nf); }, { sep: C[0] });
    st.part((L) => { st.limb(L, add(g.nb, [-2, 1]), add(g.hq, S.nape || [1, 1]), S.neckW[0], S.neckW[1], C, { belly: 0.1, bevel: 1.6, base: 0.56, contrast: 0.6 }); if (S.neckDetail) S.neckDetail(L, g, p, st); }, { sep: C[0] });
    if (S.crest) st.part((L) => S.crest(L, g, p, st));
    st.part((L) => st.stamp(L, (p.headV && S[p.headV]) || S.heads[p.mouth], (p.headV && S[p.headV + 'Pivot']) || S.headPivot, g.hq), { sep: C[0] });
    st.part((L) => {
      if (!S.tiny) st.limb(L, add(g.wth, [2, 3]), add(p.sh, [0, 1]), S.wS || S.wF[0] * 1.2, S.wF[0], C, { belly: 0.3, bevel: 1.4, base: 0.6, contrast: 0.6 });   // the shoulder blade
      leg(st, L, p, false, false, p.nh, p.up.nh);
    }, { sep: C[0] });
    if (f.live && o.hit) { const h = o.hit(g); st.hit(h[0], h[1], h[2]); }
    if (o.fx) o.fx(st, g);
    if (p.dust) st.part((L) => { puff(L, P([H0 - 3, -1]), 5, f.j); puff(L, P([F0 + 4, -1]), 5, f.j + 3); });
    st.aim(g.nose);
    return st.done({ keep: S.keep, anch: { tail: g.tailRoot, mid: mix(p.hip, p.sh, 0.5), ...(o.anch ? o.anch(g) : {}) } });
  }

  // ---- the poses
  const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], UP = [0, 0, 0, 0, 0, 0.6, 1, 0.5];
  function idle(j) { const p = base(), b = T([0, 0, 1, 1, 0, 0], j); p.sh[1] += b; p.hip[1] += T([0, 0, 0, 1, 1, 0], j) * (S.tiny ? 0 : 1) * 0; p.head = [T([0, 0, 1, 1, 0, 0], j), T([0, 1, 1, 1, 0, 0], j)]; p.tail = T([0, 1, 1, 0, -1, -1], j); return p; }
  // the four-beat walk: near hind, near fore, far hind, far fore, a quarter of the cycle apart; each set down and gone back with the floor
  function walk(j, stride, lift = S.lift || 3) {
    const p = base(), ft = (x, o) => { const q = (j + o) % 8; return [x + stride * STEP[q], lift * UP[q]]; };
    p.nf = ft(H0, 0); p.nh = ft(F0, 6); p.ff = ft(H0 + fx, 4); p.fh = ft(F0 + fx, 2);
    p.hip[1] += T([0, 1, 0, 0, 0, 1, 0, 0], j); p.sh[1] += T([0, 0, 0, 1, 0, 0, 0, 1], j); p.head = [0, T([0, 0, 1, 1, 0, 0, 1, 1], j)]; p.tail = T([0, 1, 1, 0, 0, -1, -1, 0], j);
    return p;
  }
  // the gallop: the hind feet drive (0-2), the stretched flight (3), the fore feet land and pull (4-6), the gathered flight (7)
  function run(j, k) {
    const p = base(), up = T([-1, 0, 0, -2, -1, 0, 0, -2], j) * u, pitch = T([1.5, 1, 0, 0, -1.5, -1, 0, 0.5], j) * u, reach = T([0, 1, 2, 2, 1, 0, -2, -2], j) * u;
    p.hip = [hx - reach * 0.5, -S.hipH + up + pitch * 0.6]; p.sh = [sx + reach * 0.5, -S.shH + up - pitch]; p.arch = T([0, 0.5, 1, 1, 0.5, 0, -1.5, -2], j) * u;
    if (j <= 2) { p.nf = [H0 + k * T([1.5, 0.5, -0.5], j), 0]; p.ff = [p.nf[0] + fx, 0]; }
    else { const q = T([[H0 - 1.5 * k - 3 * u, -4 * u, 0], [H0 - 1.5 * k - u, -7 * u, 0.3], [H0 - 2 * u, -6 * u, 0.5], [H0 + 5 * u, -4 * u, 0.3], [H0 + 1.5 * k + 2 * u, -3 * u, 0]], j - 3); p.up.nf = q; p.up.ff = [q[0] + fx, q[1] - u, q[2]]; }
    if (j >= 4 && j <= 6) { p.nh = [F0 + k * T([1.5, 0.5, -0.5], j - 4), 0]; p.fh = [p.nh[0] + fx, 0]; }
    else { const q = j === 7 ? [F0 - 4 * u, -5 * u, 0.8] : T([[F0 + u, -7 * u, 0.6], [F0 + 6 * u, -6 * u, 0.3], [F0 + 9 * u, -4 * u, 0], [F0 + 1.5 * k + 3 * u, -3 * u, 0]], j); p.up.nh = q; p.up.fh = [q[0] + fx, q[1] - u, q[2]]; }
    p.head = [reach * 0.5, T([0, 0, 1, 1, 1, 0, -1, -1], j)]; p.tail = reach;
    return p;
  }
  // down on the forehand, the haunches high: c 0 .. 1
  function crouch(c) { const p = base(); p.sh = [sx - 2 * c, -S.shH + c * S.shH * 0.55]; p.hip = [hx - 3 * c, -S.hipH + c * S.hipH * 0.12]; p.nh = [F0 + 3 * c, 0]; p.fh = [F0 + fx + 3 * c, 0]; p.head = [c, 3 * c]; p.arch = -c; return p; }
  // in the air: a 0 the spring (stretched, the hind feet trailing) .. 1 coming down on the forefeet
  function air(a) {
    const p = base(); p.sh = [sx + 2 * u, -S.shH - 3 * u + a * 5 * u]; p.hip = [hx - u, -S.hipH + u - a * 4 * u]; p.arch = 1 - a * 2;
    const h = [F0 + (10 - 4 * a) * u, (-8 + 6 * a) * u, 0], q = [H0 - (8 - 9 * a) * u, (-3 - 2 * a) * u, 0.2 + a * 0.3];
    p.up = { nh: h, fh: [h[0] + fx, h[1] - u, 0], nf: q, ff: [q[0] + fx, q[1] - u, q[2]] }; p.head = [1, a * 2]; p.tail = 2 - a * 3;
    return p;
  }
  function hurt(j) { const p = base(), a = T([1, 0.7, 0.3], j); p.sh = [sx - 3 * a, -S.shH - 3 * a * u]; p.hip = [hx - 2 * a, -S.hipH + 1.5 * a * u]; p.head = [-3 * a * u, -2 * a * u]; p.mouth = 1; if (j < 2) p.up = { nh: [F0 + 2, -1 - 4 * a * u, 0.7] }; p.arch = -1.5 * a; p.tail = -2; return p; }
  // the fall: the forehand gives, the chest strikes, the quarters go over, and it lies on its side with its legs out before it
  function death(j) {
    const p = base(), dF = T([-0.15, 0.35, 0.8, 1, 1, 1, 1, 1], j), dH = T([0, 0, 0.25, 0.7, 1, 1, 1, 1], j), s = T([0, 0.25, 0.6, 0.85, 1, 1, 1, 1], j), hd = T([-0.1, 0.1, 0.4, 0.7, 0.9, 1.06, 1, 1], j), b = T([0, 0, 0, 0, 0, -1, 0, 0], j);
    p.sh = [sx + 2 * dF, lerp(-S.shH, -(S.cd + 1), dF) + b]; p.hip = [hx - dH, lerp(-S.hipH, -(S.fl + 1), dH)]; p.arch = -1 + dF * 3;
    const out = (from, to) => [lerp(from[0], to[0], s), lerp(from[1], to[1], s), 0];
    if (j > 0) p.up = { nh: out([F0, -1], [sx + FL * 0.85, -1.5]), fh: out([F0 + fx, -1], [sx + FL * 0.72, -1.5 - 3 * u * s]), nf: out([H0, -1], [hx + HL * 0.78, -1.5]), ff: out([H0 + fx, -1], [hx + HL * 0.66, -1.5 - 3 * u * s]) };
    p.head = [2 * dF, (-(S.headRest || 6) - headY0) * hd]; p.mouth = j < 3 ? 2 : 1; p.dust = j === 4; p.tail = -3 * dH; p.dead = dH;
    return p;
  }
  function jump(j) { if (j === 0) return crouch(0.8); const p = air(j === 1 ? 0 : 0.9); return p; }
  function land(j) { const p = crouch(j ? 0.3 : 0.75); p.dust = j === 0; return p; }
  return { S, base, geo, paint, idle, walk, run, crouch, air, hurt, death, jump, land, H0, F0, hx, sx, u };
}

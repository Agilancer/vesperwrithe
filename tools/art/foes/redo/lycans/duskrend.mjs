// The Duskrend, made again (27 December 2026): the masked wolf in the cape, with the plume behind his ear and the amethyst at his throat. He has the
// Rookeries' rooftops and thinks he is a highwayman. The wolf is _pack.mjs's, on the Gorehide's bones; the cape is cloth (_cloth.mjs), night-violet
// without and wine within, and most of what he does he does with it.
import { pack, V, clamp, lerp, rad, skinAt, cone, axes, mix, INK } from './_pack.mjs';
import { drape, lay } from './_cloth.mjs';
import * as PAL from '../../../palette.mjs';
const { FOES_BEASTS: BE, FOES_GARRISON: FG, ENV } = PAL;
const COAT = BE.feather.slice(0, 6), PLUM = [FG.witch[1], FG.witch[2], FG.witch[3], FG.witch[4], FG.witch[5], BE.feather[5]], CAPE = [FG.witch[0], FG.witch[1], FG.witch[2], FG.witch[3], FG.witch[4], FG.witch[5]], WINE = [BE.vamp[0], BE.vamp[1], BE.vamp[2], BE.vamp[3], BE.vamp[4]], HEM = [FG.starfire[0], FG.starfire[0], FG.starfire[1], FG.starfire[1], FG.starfire[2], FG.starfire[2]];
const LEATHER = [FG.hide[0], FG.hide[1], FG.hide[2], FG.hide[3], FG.hide[4], FG.hide[5]], MASK = [FG.black[0], FG.black[1], FG.black[2], FG.black[3]], STEEL = FG.steel, GEM = FG.starfire, GOLD = FG.brass, PLUME = [BE.vamp[1], BE.vamp[2], BE.vamp[3], BE.vamp[4], BE.vamp[5]];

const IDLE = { b: [-12.6, 39.4], yaw: 30, cy: 8, pp: 2, cp: 16, nk: 22, ny: -6, hd: 9, hy: -8, hr: 0, jaw: 9, ear: 0.05, br: 0.4, air: 0,
  fN: [-20, 0, 60], fF: [13, 0, 50], aN: [14, -29, 12, -0.9, 0.3], aF: [30, -8, -5], hN: [54, 1.2, 0.5], hF: [-10, 1.3, 0.5], tl: [-24, -40, 40], wind: 0 };

// ---------------------------------------------------------------- the cape. cm: hang (down his back) hand (held out or up by the near hand) spin (out all round him) hood (over his own head)
function cape(L, Q, S, A) {
  const { p, che, neck, head: h } = S, m = A.m, trunk = { solids: A.solids.trunk(S) }, mode = p.cm || 'hang', air = p.air || 0, down = [0, 1, 0], lv = (v) => V.unit([v[0], 0, v[2]]), Fh = lv(che.F), Nh = lv(che.N), ang = (t) => V.add(V.mul(Fh, -Math.cos(t * rad)), Nh, Math.sin(t * rad));
  const legs = [...A.solids.leg(S.fN, S, 0), ...A.solids.leg(S.fF, S, 1), ...(p.tw || p.cm ? [] : A.tail(S))], round = (t) => { const { s, n } = skinAt(trunk, neck.at(-2, 0, 0), V.add(V.mul(neck.U, Math.cos(t * rad)), neck.N, Math.sin(t * rad))); return V.add(s, n, 1.4); };
  const rag = (u) => 1 - 0.09 * Math.abs(((u * 5.3 + 0.2) % 1) - 0.5) * 2, stream = (k = 1) => (u, v) => V.unit([-air * (0.5 + v) * k + 0.04, 1 - Math.min(0.7, air * 0.5), 0]);
  let o;
  if (mode === 'hood') {   // it has come down over his own head: ears, brow and muzzle stand in it
    const c = h.at(1.5, 12.5, 0), H2 = [...A.solids.skull(h), ...A.solids.ear(S, 0).O, ...A.solids.ear(S, 1).O], hf = lv(h.F), hn = lv(h.N), dir = (u) => { const t = u * 2 * Math.PI, d = V.add(V.mul(hf, Math.cos(t) * 1.6), hn, Math.sin(t)); return V.unit(d); };
    o = { top: (u) => V.add(c, dir(u), 0.6), out: dir, fall: () => down, len: (u) => (54 + 8 * Math.max(0, Math.cos(u * 2 * Math.PI)) - 5 * Math.max(0, -Math.cos(u * 2 * Math.PI))) * m * rag(u), solids: [...H2, ...trunk.solids], slip: 1, fold: 2.4, folds: 7, ph: p.ph || 0, nu: 64, nv: 30, off: 1.2 };
  } else if (mode === 'spin') {
    const fl = p.fl ?? 1, tw = p.tw2 ?? 40, mid = che.at(1, 15, 0); o = { top: (u) => V.add(mid, ang(u * 360), 9 * m), out: (u) => ang(u * 360), fall: (u, v) => V.unit(V.add(V.mul(ang(u * 360 + tw * v), fl), down, 1.05 - fl * 0.62 + v * 0.3)), len: () => 47 * m, solids: trunk.solids, fold: 3.4, folds: 6, ph: p.ph || 0, nu: 72, nv: 20 };
  } else if (mode === 'hand') {   // from round his neck out to the near hand, and hanging from all of that
    const w = S.aN.hand.f.at(6, 0, 0), a = round(64), k = 0.42, sag = p.sag ?? 3, mid = V.add(V.mix(a, w), [0, sag, 4]), arc = (t) => { const q = 1 - t; return [0, 1, 2].map((i) => q * q * a[i] + 2 * q * t * mid[i] + t * t * w[i]); };
    o = { top: (u) => (u < k ? round(lerp(-20, 64, u / k)) : arc((u - k) / (1 - k))), slip: 0.7, out: (u) => (u < k ? ang(lerp(-20, 64, u / k)) : V.unit(V.add(Nh, Fh, 0.15))), fall: (u, v) => V.unit([-air * (0.5 + v) + (p.bl || 0) * (u > k ? Math.sin(((u - k) / (1 - k)) * Math.PI) * v : 0), 1, (p.bz || 0) * v]), len: (u) => (u < k ? 54 : 54 - 12 * Math.min(1, (u - k) * 4) + (p.dl || 0) * (u - k)) * m * rag(u), solids: [...trunk.solids, ...legs], off: 3, fold: 2.6, folds: 5, ph: p.ph || 0, nu: 60 };
  } else o = { top: (u) => round(lerp(-14, 80, u)), out: (u) => ang(lerp(-14, 62, u)), fall: stream(), len: (u) => (62 - 8 * u) * m * rag(u), solids: [...trunk.solids, ...legs], slip: 0.7, off: 3.2, fold: 2.4, folds: 3.4, ph: 0.1 + air * 0.3, nu: 48, nv: 30 };
  lay(L, Q, drape(o), CAPE, WINE, { out: o.out, hem: { R: HEM, w: 0.045 }, dv: mode === 'spin' ? 0.06 : 0, deep: (u, v) => (mode === 'hood' ? 0.1 : 0.24) * Math.min(1, v * 1.6) * Math.max(0, Math.sin(((u * (o.folds || 4) + (o.ph || 0)) * 2 + 0.9) * Math.PI)), up: mode === 'hood' ? 3.5 : 2 });
}
const put = (L, Q, P, rows, z = 5) => { const [X, Y] = Q.at(P); rows.forEach((r, y) => r.forEach(([x, c]) => { const k = (Y + y) * Q.W + X + x; if (Q.g[k] && Q.z[k] > P[2] + z) return; L.d[k] = c; (Q.keep ??= new Set()).add(k); if (!Q.g[k]) { Q.g[k] = -1; Q.z[k] = P[2]; } })); };
// the amethyst that pins it at his throat, in a gold claw
function gem(L, Q, S) { const P = S.neck.at(0.4, -12.4, 5.5), [a, b, c, d] = [GEM[1], GEM[2], GEM[3], GEM[4]], g = GOLD[5], G2 = GOLD[3];
  put(L, Q, [P[0], P[1] - 2, P[2]], [[[-2, INK], [-1, INK], [0, INK], [1, INK], [2, INK]], [[-3, INK], [-2, G2], [-1, g], [0, GOLD[6]], [1, g], [2, G2], [3, INK]], [[-3, INK], [-2, g], [-1, c], [0, d], [1, b], [2, G2], [3, INK]], [[-3, INK], [-2, b], [-1, d], [0, c], [1, b], [2, a], [3, INK]], [[-3, INK], [-2, a], [-1, c], [0, b], [1, b], [2, a], [3, INK]], [[-2, INK], [-1, b], [0, b], [1, a], [2, INK]], [[-1, INK], [0, b], [1, INK]], [[0, INK]]], 7); }

const K = {
  COAT, MANE: [BE.feather[0], BE.feather[1], BE.feather[2], BE.feather[3], BE.feather[4], BE.feather[5]], BIB: PLUM, CLAW: [BE.wolf[3], BE.tusk[1], BE.tusk[2], BE.tusk[3]], CLAWF: [BE.wolf[2], BE.wolf[4], BE.wolf[5], BE.wolf[6]], EYE: [GEM[2], GEM[4], GEM[4]], HIDE: LEATHER, IRON: GOLD.slice(1),
  CUT: [0.02, 0.22, 0.46, 0.76, 1.0], m: 0.9, girth: 0.94, limb: 0.94, head: 1.14, hair: 0.72, stand: 0.45, ears: 1.04, rim: BE.feather[4], smear: [GEM[1], GEM[1], GEM[2], GEM[4]], idle: IDLE,
  // a half-mask, tied on: from the brow down past the eye and along the nose
  mask: (a, b, v, r) => (a > 5.4 && a < 20.5 && b > -2.2 + Math.max(0, a - 13) * 0.18 && b < 5 ? { R: MASK, v: v + (b > 3 ? 0.16 : 0), cuts: [0.2, 0.6, 1] } : a > -8 && a <= 5.4 && Math.abs(b - 1.6) < 0.8 ? { R: MASK, v, cuts: [0.3, 2, 3] } : null),
  cuff(add, a, far, A) { const d = V.unit(V.sub(a.wri, a.elb)), p0 = V.mix(a.elb, a.wri, 0.58), p1 = V.mix(a.elb, a.wri, 0.96), len = V.len(V.sub(p1, p0)); add('guard' + far, [cone(p0, p1, 6.2, 5.2, 0)], { R: LEATHER, cuts: [0.04, 0.24, 0.46, 0.74, 1], dv: far ? -0.1 : 0.06, eps: 0.4, ao: 0.3, keep: (P) => { const t = V.dot(V.sub(P, p0), d); return t > -0.4 && t < len + 0.4; }, mat: (P) => { const t = V.dot(V.sub(P, p0), d); return Math.abs(t - len * 0.5) < 0.9 ? { R: GOLD, v: 0.7, cuts: [0, 0.1, 0.2, 0.4, 0.66, 0.9] } : { dv: t < 1.5 || t > len - 1.5 ? 0.18 : Math.abs(t - len * 0.5) < 1.9 ? -0.3 : 0 }; } }); },
  gear(L, Q, S, A) { const tr = Q.groups.find((q) => q && q.name === 'trunk'), { pel, neck, head: h } = S, w = S.p.air || 0, bk = V.mul(h.F, -1);
    const P = A.band(L, Q, tr, pel.at(0.2, 7), pel.F, pel.N, -150, 150, 3.6, LEATHER), q = P[17]; if (q.n[2] > 0.1) put(L, Q, [q.p[0], q.p[1] - 2, q.p[2]], [[[-2, GOLD[4]], [-1, GOLD[5]], [0, GOLD[5]], [1, GOLD[5]]], [[-2, GOLD[4]], [-1, LEATHER[1]], [0, LEATHER[1]], [1, GOLD[4]]], [[-2, GOLD[3]], [-1, LEATHER[1]], [0, LEATHER[1]], [1, GOLD[3]]], [[-2, GOLD[3]], [-1, GOLD[4]], [0, GOLD[3]], [1, GOLD[2]]]]);
    if (S.p.cm === 'hood') return; const E = (a, b, r) => h.at(a, b, r);   // the plume: three quills behind his ear
    for (const [a, b, up, l, c] of [[-3.6, 4, 0.34 - w * 0.2, 17, 2], [-4, 1.6, 0.02 - w * 0.1, 15, 1], [-3.4, 6, 0.72 - w * 0.4, 13, 2]]) Q.lock(L, E(a, b, 5.5), bk[0] - up * h.U[0] * 0 - 0.1, bk[1] - up, l, 5.4, PLUME, c, { up: 7, line: 0, curl: -0.5 - w * 0.2 }); },
  after(L, Q, S, A) { cape(L, Q, S, A); if (S.p.cm !== 'hood') gem(L, Q, S); },
  gait: { pp: -4, cp: -9, nk: 9 },
  clips: ({ P, I, mix2, off, BACK1, CUT1, BACK2, CUT2, HIGH, STRUCK }) => {
    // the hem of it drawn up over his nose: nothing of him but the ears, the mask and two eyes
    const DRAC = P({ cm: 'hand', b: [-15, 36], yaw: 34, cy: 14, cp: 8, nk: 22, hd: 12, jaw: 2, ear: 0.2, fN: [-24, 0, 56], fF: [11, 0, 50], aN: [29, -7, 17, -0.2, -0.5, 0.9], aF: [18, -20, -6], hN: [-4, 0.7, 1.1], hF: [40, 1.4, 0.5], sag: 0, dl: 10, tl: [-30, -20, 30] });
    const OLE = P({ cm: 'hand', b: [-13, 40.6], yaw: 36, cy: 8, pp: -6, cp: -4, nk: 46, hd: -8, hy: -6, jaw: 8, br: 1.6, fN: [-17, 0, 66], fF: [6, 0, 58], aN: [36, -7, 15, -0.4, 0.7, 0.6], aF: [-6, -20, -14, -0.3, 0.2, -1], hN: [10, 0.7, 1], hF: [120, 0.8, 0.8], sag: 5, dl: 0, tl: [-14, -40, 60] });
    const SPIN = P({ cm: 'spin', b: [-10, 32], yaw: 30, cy: 0, pp: 6, cp: 8, nk: 22, hd: 10, jaw: 26, ear: 0.6, fN: [-17, 0, 52], fF: [5, 0, 48], aN: [31, 2, 13, -0.4, 0.7], aF: [26, 5, -16], hN: [0, 1.6, 0.4], hF: [0, 1.5, 0.4], tl: [-6, 10, 10] });
    const HOOD = P({ cm: 'hood', blind: 1, b: [-14, 34], yaw: 34, cy: 6, pp: 8, cp: 24, nk: 14, hd: 10, jaw: 6, ear: 0.45, fN: [-24, 0, 52], fF: [10, 0, 48], aN: [24, -20, 16, -0.6, 0.6], aF: [36, 8, -8], hN: [10, 1.8, 0.2], hF: [-20, 1.8, 0.2], tl: [-10, -30, -30] });
    const UP1 = { fN: [-34, 9, 92, 30], fF: [-8, 13, 84, 24], b: [-9, 42] };
    return {
      idle: { loop: 1, keys: () => [[7, I], [7, off({ b: [0.2, 0.8], br: 0.7, cp: -1.4, nk: 1.6, aN: [0.6, 1.2, 0], aF: [-0.6, 1, 0], tl: [3, 8, -20] })], [8, off({ b: [0.4, 1.2], br: 1.2, cp: -2.4, nk: 3, hd: -2, jaw: -3, aN: [0.8, 1.8, 0], aF: [-1, 1.6, 0], hN: [-6, 0.2, -0.1], hF: [6, 0.2, -0.1], tl: [5, 14, -50] })], [7, off({ b: [0.2, 0.7], br: 0.6, cp: -1, nk: 2, hd: -1, aN: [0.4, 1, 0], hN: [-3, 0.1, 0], tl: [4, 10, -64] })], [7, off({ b: [0, -0.2], br: 0, cp: 0.8, nk: 0, hd: 1, aN: [0.2, -0.6, 0], aF: [-0.4, -0.8, 0], tl: [1, 2, -40] })], [8, off({ b: [-0.3, -0.8], br: -0.4, cp: 2, nk: -2, hd: 2, jaw: 3, aN: [0.6, -1.4, 0], aF: [-0.8, -1.8, 0], hN: [6, -0.1, 0.1], hF: [-4, -0.1, 0.1], tl: [-2, -6, -14] })]] },
      // as he always did: gathered under the cape, and then off the floor and through you, a hand across, a hand up, both hands down
      nightfall: { spring: { from: 0 }, keys: () => { const G = P({ b: [-20, 28], cp: 40, pp: 20, cy: 28, nk: 8, hd: 16, br: 1.6, jaw: 20, ear: 0.9, fN: [-28, 0, 50], fF: [8, 0, 38], tl: [-36, -10, 0] }, BACK1); return [[5, mix2(I, G, 0.55)], [7, G], [11, P({ b: [-21, 26.6], cp: 43, br: 2, jaw: 30, tl: [-40, -6, 12] }, G)], [5, P({ ...UP1, b: [-6, 40] }, CUT1), 20, { sm: [['aN', 0.05, 16, undefined, 4, [2, 0]]] }], [5, P(UP1, CUT2), 20, { sm: [['aF', 0.4, -16, undefined, 4, [2, 0]]] }], [4, P({ b: [-9, 40], pp: 18, cp: 32, nk: 4, hd: 24, jaw: 40, ear: 1, fN: [-28, 5, 80, 20], fF: [4, 3, 60, 10], aN: [40, 4, 6, -0.3, 0.8], aF: [44, 5, -5], hN: [-14, 1.6, 0.4], hF: [-14, 1.6, 0.4], tl: [-6, 0, 0] }, HIGH), 14, { sm: [['aN', 0.05, 12, undefined, 4, [2, 0]]] }], [12, STRUCK, 3], [7, mix2(STRUCK, I, 0.55)]]; }, hit: { 3: [8, -76, 60, 50], 4: [8, -100, 54, 80], 5: [4, -76, 60, 66] } },
      // new: the villain's cape, and then all of it goes round
      drac: { keys: () => [[5, mix2(I, P({ cm: 'hand' }, DRAC), 0.6)], [8, DRAC], [7, P({ b: [-16.4, 34.4], cp: 10, nk: 20, hd: 14, br: 1.2, hN: [2, 0.7, 1.1], dl: 13 }, DRAC)], [8, P({ b: [-17.6, 33], cp: 12, nk: 18, hd: 15, br: 1.6, ear: 0.5, hN: [4, 0.7, 1.1], dl: 15, tl: [-36, -8, 20] }, DRAC)]] },
      whirl: { loop: 1, speed: 3, keys: () => [[3, P({ ph: 0 }, SPIN), 9], [3, P({ ph: 0.25, yaw: 74, hy: -10, ny: 0, aN: [16, 2, 18], aF: [-16, 5, -16], fN: [-9, 0, 56], fF: [3, 0, 52] }, SPIN), 9], [3, P({ ph: 0.5, yaw: 74, hy: -10, ny: 0, aN: [16, 5, 18], aF: [-16, 2, -16], fN: [3, 0, 56], fF: [-9, 0, 52] }, SPIN), 9, { mir: 1 }], [3, P({ ph: 0.75, fN: [-6, 0, 52], fF: [15, 0, 48], b: [0, 32] }, SPIN), 9, { mir: 1 }]], hit: Object.fromEntries([0, 1, 2, 3].map((j) => [j, [-46, -68, 92, 25]])) },
      // it goes round once more than he does
      tangle: { keys: () => [[4, P({ cm: 'spin', fl: 0.5, b: [-8, 36], cp: -2, pp: -4, nk: 26, hd: 0, hr: 8, aN: [26, 14, 14, -0.4, 0.7], aF: [22, 16, -14], fN: [-20, 4, 70, 16], fF: [9, 0, 50] }, SPIN)], [5, P({ b: [-18, 36], cp: 8, pp: -4, nk: 24, hd: -4, hr: 10, aN: [20, 18, 16, -0.6, 0.6], aF: [26, 22, -10], hN: [-50, 1.8, 0.2], hF: [-60, 1.8, 0.2], fN: [-20, 0, 60], fF: [12, 5, 40, -10] }, HOOD)]] },
      spent: { loop: 1, keys: () => [[8, HOOD], [7, P({ b: [-12, 33], hy: 14, hr: 8, cp: 28, aN: [30, -12, 16, -0.6, 0.6], aF: [30, -2, -8], hN: [-6, 1.8, 0.1], hF: [0, 1.8, 0.4], ph: 0.2, tl: [-12, -20, -10] }, HOOD)], [8, P({ b: [-15, 34.6], hy: -4, hr: -6, cp: 18, nk: 20, aN: [22, -8, 18, -0.6, 0.6], aF: [38, 14, -8], hN: [-20, 1.8, 0.3], hF: [-34, 1.8, 0.1], ph: 0.35, tl: [-10, -30, -50] }, HOOD)], [7, P({ b: [-17, 33], hy: -24, hr: -10, cp: 24, nk: 10, aN: [16, -14, 18, -0.6, 0.6], aF: [32, 2, -8], hN: [0, 1.8, 0.1], hF: [-10, 1.8, 0.3], ph: 0.15, tl: [-8, -36, -40] }, HOOD)]] },
      unveil: { keys: () => [[5, P({ hr: 6, nk: 4, cp: 34, b: [-15, 31], aN: [16, 6, 15, -0.5, 0.2, 0.9], aF: [24, 8, -8], hN: [60, 1.4, 0.8], hF: [40, 1.4, 0.8] }, HOOD)], [6, P({ b: [-14, 38], cp: 6, nk: 30, hd: 2, jaw: 22, br: 1.4, ear: 0.4, aN: [-8, 14, 16, -0.9, 0.2], aF: [28, 2, -6], hN: [-120, 1.6, 0.4], air: 0.6 })], [7, mix2(P({ b: [-13, 38], hd: 14 }), I, 0.5)]] },
      // the guard: come, then
      olein: { keys: () => [[4, mix2(I, P({ cm: 'hand' }, OLE), 0.6)], [5, P({ bl: 0.5, aN: [38, -3, 15, -0.4, 0.7, 0.6] }, OLE)]] },
      ole: { loop: 1, keys: () => [[8, OLE], [5, P({ bl: 0.5, hN: [-4, 0.7, 1], aN: [37, -4, 15, -0.4, 0.7, 0.6] }, OLE)], [5, P({ bl: -0.4, hN: [18, 0.7, 1], aN: [36, -8, 15, -0.4, 0.7, 0.6] }, OLE)], [5, P({ bl: 0.45, hN: [-4, 0.7, 1], aN: [37, -4, 15, -0.4, 0.7, 0.6] }, OLE)], [9, P({ b: [-13, 41], bl: -0.1, br: 2, nk: 49, hd: -12, jaw: 14 }, OLE)]] },
      olehit: { keys: () => [[4, P({ bl: -1, bz: 0.5, cy: 18, aN: [30, 12, 18, -0.4, 0.7, 0.6], hN: [-60, 0.8, 0.9], b: [-16, 40], hd: 2 }, OLE), -1], [6, P({ bl: 0.9, bz: 0.6, cy: 24, yaw: 40, aN: [22, 20, 20, -0.4, 0.7, 0.6], hN: [-80, 0.8, 0.9], b: [-15, 41], jaw: 20 }, OLE)]] },
    };
  },
};
const W = pack(K);
export const { solve, draw, clipOf, NAMES, bakeKind } = W; export { IDLE };

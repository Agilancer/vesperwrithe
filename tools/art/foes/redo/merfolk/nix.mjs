// The River Nix, made again (24 December 2026). The light over the ford that is not a lantern: a drowned girl's shape as far as the ribs and
// no further, eel below, and an angler's jaw to it; violet as deep water, hair of weed, fins at her ears like a dancer's fans, a mouth that opens to the hinge of
// the jaw, and over it on its long stalk the lamp she fishes with.
import { ghoul, V, ell, cone, crv, clamp, rad, INK, mix, PAL } from '../ghouls/_ghoul.mjs';
import { fan, spinesOf, webs, ring, rod, splash, WATER } from './_river.mjs';
import { Img, ink } from '../lycans/_beast.mjs';
const { FOES_BEASTS: BE, FOES_ELEMENTS: EL } = PAL;
const HIDE = BE.violet, BELLY = [BE.violet[0], EL.drown[1], EL.drown[2], EL.drown[3], EL.drown[4], EL.drown[5]], WEED = [EL.ink[1], EL.ink[2], EL.merrow[1], BE.leaf[2], BE.leaf[3], BE.leaf[4]], FINS = [EL.aurora[0], EL.aurora[1], EL.aurora[2], EL.aurora[3], EL.aurora[4], EL.aurora[5]], TOOTH = BE.tusk, MAW = [BE.petal[0], BE.petal[1], BE.petal[2], BE.petal[3]], LURE = EL.lure, NAIL = [HIDE[1], BE.tusk[0], BE.tusk[1], BE.tusk[2]], NAILF = [HIDE[0], HIDE[1], HIDE[3], HIDE[4]];
const E = (S, fr, f, u, r, rs, k, o) => ell(fr.at(f, u, r), rs, fr, k, o), wrap = (v) => ((v % 1) + 1) % 1;
const B = {
  pic: { W: 210, H: 130, OX: 96, OY: 112 }, d: { hs: 3.6, ah: 3, fl: 5, wl: 9, cu: [0.6, 10], neckAt: [1, 9.4], poll: 9, sa: [0, 7.2], sw: 6.4 },
  leg: [10, 10], legR: [3, 2, 2, 1.4], foot: 0.8, arm: [15, 16.5], armR: [2.4, 1.8, 2, 1.3], hand: 0.86, finger: 1.6, claw: 0.9, clawW: 1.8, wet: 1, head: 1.12, hinge: [0.2, -2.8], muz: 9, fat: 8,
  skin: HIDE, cuts: [0.0, 0.16, 0.34, 0.54, 0.76, 0.98], clawN: NAIL, clawF: NAILF, rim: BE.crow[5], smear: [WATER[1], WATER[2], WATER[3], WATER[4]],
  trunk(S) {
    const { pel, che, neck, p } = S, b = p.br, O = [E(S, che, 0, 1.4, 0, [5 + b * 0.4, 8.6, 6.4 + b * 0.4], 0), E(S, che, -0.4, -7, 0, [3.9, 6, 4.8], 4), cone(che.at(-0.4, -10), pel.at(0, 0), 4, 5.6, 4), E(S, pel, 0, -3, 0, [6.4, 9, 7], 4)];
    for (const s of [1, -1]) { O.push(E(S, che, 0.4, 7, 5 * s, [3, 2.8, 3], 2)); O.push(E(S, che, 3.2, 1.6, 2.8 * s, [1.7, 3.4, 3.2], 2.4, { sg: 'rib' })); }
    O.push(cone(che.at(0.6, 7.6), neck.at(8.4, 0), 2.9, 2.3, 3)); return O;
  },
  tone: {
    // skin to the ribs, which can be counted, and then the eel: rings of scale, paler before
    trunk: (S, [f, u, r], q) => { if (u < -3.4) { const row = Math.floor(u / 3.2), v = wrap(u / 3.2), h = wrap((f + r * 0.5) / 4 + (row & 1) * 0.5); return f > 2.2 ? { R: BELLY, dv: (v < 0.3 ? -0.2 : 0.04) } : { dv: v < 0.28 && Math.abs(h - 0.5) < 0.36 ? -0.18 : 0.02 }; } return f > 1.6 && Math.abs(r) < 6.4 ? { R: BELLY, dv: u < 4.6 && wrap(u / 2.7 - Math.abs(r) * 0.05) < 0.34 ? -0.3 : -0.16 } : { dv: 0.04 }; },
    arm: (S, a, P, q) => { const t = q.sg ? clamp(V.dot(V.sub(P, a.elb), V.unit(V.sub(a.wri, a.elb))) / 16) : 0; return { dv: 0.06 - (t > 0.6 ? (t - 0.6) * 0.5 : 0) }; }, hand: () => ({ dv: -0.02 }),
  },
  // a girl's brow and cheek, and under them the wrong mouth: wide, thin-lipped, hinged far back
  skull(S, add) {
    const h = S.head, k = h.k, j = S.jaw, e = (a, b, r, rs, kk, o, f = h) => ell(f.at(a, b, r), V.mul(rs, k), h, kk, o), c = (a, b, ra, rb, kk, f = h) => cone(f.at(...a), f.at(...b), ra * k, rb * k, kk);
    add('jaw', [c([-0.8, -3.8, 3.2], [5.4, -4.6, 1.5], 1.9, 1.6, 0, j), c([-0.8, -3.8, -3.2], [5.4, -4.6, -1.5], 1.9, 1.6, 2, j), e(5.8, -4.4, 0, [1.9, 1.7, 2.4], 1.6, {}, j)], { dv: 0, eps: 0.5, mat: (P) => { const [, b] = j.inv(P); return b < -4.8 ? { R: BELLY, dv: -0.12 } : { dv: 0.06 }; } });
    if (S.p.jaw > 3) add('gullet', [cone(V.mix(h.at(-0.4, -1.8), j.at(-0.4, -3)), V.mix(h.at(3.6, -2.2), j.at(3.6, -3.6)), (2 + S.p.jaw * 0.055) * k, (1.4 + S.p.jaw * 0.05) * k, 0)], { R: MAW, cuts: [0.26, 0.5, 0.78], noShadow: true, noSeam: true });
    add('head', [e(-1, 2.8, 0, [6.4, 6.2, 5.4], 0), e(1.4, 0.2, 0, [3.9, 4, 3.9], 2), c([4, 1.6, 0], [5.9, 0, 0], 0.9, 0.9, 1.2), e(4.4, -2, 0, [1, 0.8, 1.4], 0.9)], { facet: h, hard: 0.3, eps: 0.5, selfSeam: 4, mat: (P) => { const [a, b] = h.inv(P); return a > -1.2 && b < 5.6 - Math.max(0, 2 - a) * 0.8 ? { R: BELLY, dv: -0.13 } : { dv: 0.06 }; } });
  },
  // the lamp: its glow lies on what is near it
  more(S, add) { const L = lamp(S); S.lamp = L; { const z = S.p.lz ?? 1; add('lamp', [ell(L.end, [3.4 * z, 3.8 * z, 3.4 * z], S.head, 0)], { R: LURE, cuts: [0.1, 0.34, 0.62], noShadow: true, dv: S.p.dim ? -0.5 : 0.2 }); } },
  last(K) {
    const { S, L, Q, px } = K, { head: h, che, p } = S, up = p.crest ?? 0.4, wd = clamp(p.wind || 0, -0.06, 0.42), ln = (a, b) => mix(a, b, up), back = V.mul(h.F, -1);
    // the fans at her ears, open when she is roused; and over them her hair, long and wet and black, down to the river
    fan(L, Q, spinesOf(4, (t) => h.at(-0.6 - t * 0.6, 4.4 - t * 3, -4.4), (t) => V.add(back, h.U, mix(2.4, 0.2, t)), (t) => ln(8, 15) * (0.84 + Math.sin(t * Math.PI) * 0.3)), { R: FINS, in: 0.22, up: 0, b: 2, dk: 1 });
    if (!p.under) for (const [a, b, r, l, w, i, le, cu] of [[-5, 4, 0, 35, 7, 1, -0.34, 0.2], [-4, 6.4, 1.6, 39, 7, 2, -0.22, -0.16], [-4.8, 1, 3, 31, 5.4, 2, -0.16, 0.24], [-3.4, 4.6, 4.2, 36, 5.6, 3, -0.1, -0.2], [-1.4, 7.6, 2.4, 12, 4.4, 2, -0.9, 0], [0, 8, 3.4, 11, 4, 3, -0.7, 0.2]]) Q.lock(L, h.at(a, b, r), le - wd * 0.8, 1, l, w, WEED, i, { up: 3.2, root: 0, curl: 0.06 + cu + wd * 1.5 });
    if (!p.under) eye(K);
    fan(L, Q, spinesOf(4, (t) => h.at(-2.4 - t * 0.6, 3 - t * 3, 4.6), (t) => V.add(back, h.U, mix(1.7, -0.5, t)), (t) => ln(9, 16) * (0.84 + Math.sin(t * Math.PI) * 0.3)), { R: FINS, in: 0.22, up: 6, b: 2 });
    fan(L, Q, spinesOf(6, (t) => che.at(-4.6 - Math.sin(t * 3) * 1.4, 7 - t * 22, 0), (t) => V.add(V.mul(che.F, -1), che.U, 0.7 - t * 1.1), (t) => ln(5, 9) * (0.7 + Math.sin(t * Math.PI) * 0.5)), { R: FINS, in: 0.34, up: 0.6, b: 1 });
    for (const [a, dk] of [[S.aF, 1], [S.aN, 0]]) { const d = V.unit(V.sub(a.wri, a.elb)), n2 = V.unit([d[1], -d[0], 0]), o = n2[0] > 0.2 ? V.mul(n2, -1) : n2; fan(L, Q, spinesOf(4, (t) => V.add(V.add(a.elb, d, t * 10 - 1), o, 1), (t) => V.add(o, d, -0.9 + t * 0.4), (t) => 9 - t * 4), { R: FINS, in: 0.34, up: 0.6, dk, b: 2 }); }
    // one lock of it wet over the near shoulder and down her front
    if (!p.under) Q.lock(L, che.at(-1.4, 9.6, 6.6), 0.34 - wd * 0.7, 1, 19, 4.4, WEED, 3, { up: 4, root: 0.1, curl: 0.4 + wd * 0.8 });
    // the stalk, and what is alight on the end of it
    { const T = Array.from({ length: 15 }, (_, i) => crv(S.lamp.pts, (i / 14) * (S.lamp.pts.length - 1))); for (let i = 0; i < 14; i++) rod(L, Q, T[i], T[i + 1], mix(3.2, 1.9, i / 14), mix(3.2, 1.9, (i + 1) / 14), HIDE, { b: i < 3 ? 2 : 3, up: 8 }); } const [lx, ly] = Q.at(S.lamp.end); if (!p.dim) for (const [x, y, c] of [[-1, -1, 3], [0, -1, 3], [-1, 0, 3], [0, 0, 3], [1, 0, 2], [0, 1, 2], [-2, 0, 2]]) px(lx + x, ly + y, LURE[c]);
    ring(K, p.poolX || 0, p.pool || 0, p.lap || 0, p.poolH ?? 3);
  },
  wear(K) { const { S, L, Q } = K; for (const [a, dk] of [[S.aF, 1], [S.aN, 0]]) webs(L, Q, a, FINS, dk, B.hand); },
  face(K) {
    const { S, L, Q, px, run } = K, h = S.head, j = S.jaw, p = S.p, open = p.jaw > 9;
    if (!open) run([h.at(-1.8, -1.8, 4.6), h.at(1.2, -3, 3.8), h.at(4.4, -2.8, 1.6)], BELLY[0]);
    // the angler's teeth: long ones, from below, over the lip even when it is shut
    if (open) for (const [a, n] of [[0.8, 2], [2.6, 3], [4.2, 2]]) { const [X, Y] = Q.at(h.at(a, -2.9, 3.4 - a * 0.26)); for (let i = 0; i < n; i++) px(X, Y + i, TOOTH[i ? 2 : 3]); }
    for (const [a, n] of open ? [[1, 3], [3, 4], [5.2, 4], [6.6, 3]] : [[0.6, 2], [2.6, 3], [4.6, 4], [6.6, 3]]) { const [X, Y] = Q.at(j.at(a, -3.4, 3.4 - a * 0.26)); for (let i = 0; i < n; i++) px(X, Y - i, TOOTH[i === 0 ? 1 : i === n - 1 ? 3 : 2]); }
  },
};
// no white to it and no lid: the lamp is in it
function eye({ S, Q, px }) {
  const h = S.head, p = S.p; const [ex, ey] = Q.at(h.at(1.8, 1.4, 4.6)); for (const [x, y, c] of p.shut ? [[-1, 0, INK], [0, 1, INK], [1, 1, INK], [2, 1, INK], [3, 0, INK]] : [[-1, -2, INK], [0, -2, INK], [-2, -1, INK], [-1, -1, INK], [0, -1, INK], [1, -1, INK], [2, -1, INK], [-1, 0, INK], [0, 0, LURE[2]], [1, 0, LURE[3]], [2, 0, INK], [3, 0, INK], [0, 1, INK], [1, 1, LURE[1]], [2, 1, INK], [-1, -3, BELLY[2]], [0, -3, BELLY[2]], [1, -2, BELLY[2]]]) px(ex + x, ey + y, c);
}
// the lamp hangs before her brow on its stalk: p.la how far forward and p.lh how high over it, p.ls its swing
function lamp(S) { const h = S.head, p = S.p, a = h.at(0.6, 7.4, 0), f = p.la ?? 15, u = p.lh ?? 11, s = p.ls || 0; const P = [a, V.add(a, [f * 0.14 + s * 0.3, -u, 0]), V.add(a, [f * 0.66 + s * 0.7, -u * 1.12, 0]), V.add(a, [f + s, -u * (p.le ?? 0.5), 0])]; return { pts: P, end: V.add(P[3], [s * 0.2, 3.4, 0]) }; }
export const G = ghoul(B), { mix2 } = G;
export const IDLE = { b: [-3, 0], yaw: 30, cy: 6, pp: 0, cp: 5, nk: 78, ny: -4, hd: 4, hy: -6, hr: 0, jaw: 3, br: 0.3, fN: [-6, -24, 0], fF: [2, -24, 0], aN: [9, -20, 8, -0.8, 0.4, 0.5], aF: [18, -3, -4, -0.4, 0.9], hN: [34, 1, 0.35], hF: [-30, 1.1, 0.5], wind: 0, crest: 0.4, pool: 14, poolX: -2, poolH: 3 };
const I = IDLE, P = (o, b = I) => ({ ...b, ...o }), M = (a, b, t) => mix2(a, b, t);
// only the lamp of her above the water
const LAMP = P({ b: [-3, -48.5], lh: 33, le: 0.84, under: 1, pool: 7, poolX: 12, poolH: 2, aN: [6, -22, 8, -0.8, 0.3], aF: [12, -20, -4, -0.4, 0.5], crest: 0 });
// her throat full, and then all of it at him
const FULL = P({ b: [-6, 1], yaw: 34, cp: -14, pp: -4, nk: 96, hd: 14, hr: 4, jaw: 2, br: 2.6, crest: 1, aN: [0, -20, 10, -0.9, 0.1], aF: [6, -18, -6, -0.6, 0.4], hN: [70, 1, 0.5], hF: [50, 1.2, 0.4], la: 9, ls: -4, wind: 0.2 });
const SPIT = P({ b: [2, -2], yaw: 22, cp: 34, pp: 14, nk: 40, hd: -2, jaw: 46, br: 0, crest: 0.8, aN: [-8, -18, 9, -0.9, 0.1], aF: [-2, -20, -6, -0.8, 0.2], hN: [110, 1.2, 0.4], hF: [100, 1.2, 0.4], la: 13, lh: 13, ls: 6, wind: 0.7 });
// the lamp held up, both hands under it
const LIFT = P({ b: [-3, 4], yaw: 34, cp: -6, pp: -2, nk: 88, hd: 26, jaw: 8, br: 1.4, crest: 0.9, aN: [15, -7, 9, -0.7, 0.3], aF: [21, -1, -5, -0.5, 0.3], hN: [-50, 1.4, 0.25], hF: [-58, 1.4, 0.25], la: 13, lh: 17, lz: 1.35 });
const CLIPS = {
  idle: { loop: 1, keys: () => [[9, P({})], [9, P({ b: [-3, 0.8], br: 0.9, cp: 4, ls: 1.4, lap: 1.4, aF: [18, -2, -4, -0.4, 0.9] })], [10, P({ b: [-2.6, 1.4], br: 1.3, cp: 3, ls: 2, lap: 2.8, jaw: 5, crest: 0.55, hr: 4, aF: [17.4, -1, -4, -0.4, 0.9], hF: [-38, 1.2, 0.4] })], [9, P({ b: [-2.8, 1], br: 0.9, cp: 4, ls: 0.6, lap: 4.2, crest: 0.5, hr: 3 })], [9, P({ b: [-3, 0], br: 0.3, cp: 5.6, ls: -1.2, lap: 5.6 })], [9, P({ b: [-3.4, -0.6], br: 0, cp: 6, ls: -1.4, lap: 7 })]] },
  // the lamp first, then the hair, then her
  rise: { spring: { from: 2 }, keys: () => [[6, LAMP], [5, P({ b: [-3, -27], cp: 14, nk: 60, hd: -10, aN: [10, -8, 9, -0.7, 0.4], aF: [18, -4, -5, -0.4, 0.8], pool: 13, poolX: 0, lap: 1.4, crest: 0.2 })], [5, P({ b: [-3, -9], cp: 8, nk: 74, aN: [12, -12, 9, -0.7, 0.5], aF: [19, 2, -5, -0.4, 0.9], hF: [-40, 1.3, 0.35], pool: 16, lap: 2.8, crest: 0.6 })], [6, P({ b: [-3, 5], cp: 0, nk: 84, hd: 8, jaw: 6, br: 1, aN: [8, -19, 9, -0.8, 0.4], aF: [18, 1, -5, -0.4, 0.9], hF: [-50, 1.3, 0.35], pool: 15, lap: 4.2, crest: 0.9, wind: -0.1 })], [6, M(P({ b: [-3, 5], cp: 0, nk: 84, crest: 0.9 }), I, 0.7)]] },
  sink: { keys: () => [[5, P({ b: [-3, 2], cp: 0, nk: 84, hr: 6, crest: 0.8 })], [5, P({ b: [-3, -16], cp: 6, nk: 78, aN: [12, -8, 9, -0.7, 0.5], aF: [20, 2, -5, -0.4, 0.9], hN: [-10, 1.3, 0.35], hF: [-40, 1.3, 0.35], pool: 15, lap: 1.4, crest: 0.4 })], [5, P({ b: [-3, -34], pool: 12, poolX: 4, lap: 2.8, crest: 0 })], [5, P({ b: [-3, -52], pool: 8, poolX: 12, poolH: 2, lap: 4.2, crest: 0 })]] },
  attack: { keys: () => [[4, M(I, FULL, 0.55)], [7, FULL], [9, P({ b: [-7.4, 1.4], cp: -17, br: 3.2, ls: -5 }, FULL)], [3, SPIT], [6, P({ b: [3, -2.6], cp: 38, jaw: 38, ls: 3, wind: 0.3 }, SPIT)], [7, M(SPIT, I, 0.5)], [6, M(SPIT, I, 0.84)]], pt: { 3: [27, -27] } },
  // new: she holds it up, and it lets go two of itself
  lantern: { keys: () => [[5, M(I, LIFT, 0.5)], [7, LIFT], [8, P({ b: [-3, 5], lz: 1.6, lh: 18, br: 1.8, jaw: 12, hr: -4 }, LIFT)], [8, P({ b: [-3, 5.4], lz: 1.85, lh: 19, br: 2, jaw: 16, hr: 4, crest: 1 }, LIFT)], [5, P({ b: [0, 1], cp: 12, nk: 70, hd: 4, lz: 0.7, lh: 12, la: 19, ls: 4, jaw: 24, br: 0.6, aN: [21, -4, 10, -0.5, 0.4], aF: [25, 2, -7, -0.4, 0.4], hN: [-20, 1.6, 0.2], hF: [-26, 1.6, 0.2], wind: 0.5 }, LIFT)], [8, P({ b: [0.6, 0], cp: 13, nk: 70, hd: 3, lz: 0.6, lh: 11, la: 18, jaw: 14, br: 0.2, aN: [20, -7, 10, -0.5, 0.4], aF: [24, -1, -7, -0.4, 0.4], hN: [-6, 1.5, 0.25], hF: [-12, 1.5, 0.25] }, LIFT)], [7, P({ lz: 0.7, cp: 9 })], [6, P({ lz: 0.85 })]], pt: { 4: [30, -49] } },
  // new: under she goes, and leaves her lamp out
  duckin: { keys: () => [[3, P({ b: [-4, -9], cp: 10, nk: 70, hd: -8, crest: 0, aN: [11, -9, 9, -0.7, 0.5], aF: [18, 2, -5, -0.4, 0.9], hF: [-50, 1.4, 0.3], pool: 16, lap: 1 })], [3, P({ b: [-4, -30], pool: 13, poolX: 3, lap: 2.4, crest: 0 })], [3, LAMP]] },
  duck: { loop: 1, keys: () => [[7, LAMP], [7, P({ b: [-3, -47.6], ls: 1, lap: 1.6 }, LAMP)], [7, P({ b: [-3, -47], ls: 1.4, lap: 3.2, poolX: 13 }, LAMP)], [7, P({ b: [-3, -47.8], ls: 0.4, lap: 4.8 }, LAMP)]] },
  // her lamp struck: she comes up without it, both hands to her face
  daze: { loop: 1, keys: () => { const D = P({ b: [-5, -3], yaw: 34, cy: 10, cp: 22, nk: 58, hd: -22, hr: 12, jaw: 14, shut: 1, dim: 1, lz: 0.7, lh: 3, la: 17, crest: 0, aN: [9, 7, 9, -0.6, 0.6], aF: [17, -14, -6, -0.4, 0.6], hN: [-116, 1.1, 0.35], hF: [30, 1, 0.5] }); return [[8, D], [8, P({ b: [-6, -3.6], cp: 19, hr: 4, ls: -2, lap: 1.8 }, D)], [8, P({ b: [-6.6, -4], cp: 17, hr: -8, ls: -3, lap: 3.6 }, D)], [8, P({ b: [-5.6, -3.6], cp: 20, hr: 2, ls: 1, lap: 5.2 }, D)]]; } },
  hurt: { keys: () => [[3, P({ b: [-8, 0], yaw: 40, cp: -22, pp: -4, nk: 104, hd: -26, hr: 14, jaw: 38, crest: 1, ls: 8, aN: [10, 4, 11, -0.6, 0.6], aF: [18, 10, -7, -0.4, 0.6], hN: [-40, 1.6, 0.3], hF: [-60, 1.6, 0.3], wind: 0.4 }), -3], [5, P({ b: [-7, -2], cp: -8, nk: 90, hd: -10, hr: 6, jaw: 16, crest: 0.6, ls: -4, aN: [8, -12, 11, -0.7, 0.5], aF: [18, -2, -6, -0.4, 0.8] }), -2], [5, M(P({ b: [-5, -1], cp: 0 }), I, 0.5)]] },
  // back she goes with her hair over her, and last of all the lamp, burning lower
  death: { hold: 1, keys: () => [[4, P({ b: [-7, 2], yaw: 40, cp: -24, pp: -6, nk: 108, hd: -30, hr: 14, jaw: 46, crest: 1, ls: 9, aN: [10, 9, 11, -0.6, 0.5], aF: [17, 14, -7, -0.4, 0.5], hN: [-60, 1.7, 0.3], hF: [-70, 1.7, 0.3], wind: 0.3 }), -4], [6, P({ b: [-8, -2], yaw: 40, cp: -46, pp: -20, nk: 132, hd: -50, jaw: 38, shut: 1, crest: 0.7, ls: 5, lh: 13, aN: [6, 15, 11, 0.3, 0.6], aF: [13, 18, -7, 0.3, 0.6], hN: [-80, 1.6, 0.35], hF: [-85, 1.6, 0.35], pool: 17, poolX: -6, lap: 1.4, wind: -0.3 }), -2], [7, P({ b: [-8, -14], yaw: 36, cp: -58, pp: -30, nk: 146, hd: -60, jaw: 24, shut: 1, crest: 0.4, lh: 15, lz: 0.95, aN: [5, 18, 10, 0.3, 0.6], aF: [11, 21, -6, 0.3, 0.6], hN: [-86, 1.4, 0.45], hF: [-86, 1.4, 0.45], pool: 20, poolX: -8, lap: 2.8 })], [8, P({ b: [-8, -29], cp: -58, pp: -30, nk: 146, hd: -60, shut: 1, crest: 0.2, lh: 18, lz: 0.9, aN: [4, 23, 9, 0.3, 0.5], aF: [10, 22, -6, 0.3, 0.6], hN: [-88, 1.2, 0.55], hF: [-88, 1.2, 0.55], pool: 16, poolX: -4, lap: 4.2 })], [9, P({ b: [-6, -49.4], lz: 0.85, pool: 9, poolX: 9, poolH: 2, lap: 5.6 }, LAMP)], [9, P({ b: [-6, -51], lz: 0.7, dim: 1, pool: 7, poolX: 10, poolH: 2, lap: 7 }, LAMP)], [10, P({ b: [-6, -84], pool: 5, poolX: 10, poolH: 1, lap: 8.4 }, LAMP)]] },
  turn: { keys: () => [[4, P({ yaw: 74, cy: 8, hy: -8, aN: [4, -20, 9], aF: [10, -14, -8], la: 7 })], [4, P({ yaw: 52, cy: 8, aN: [7, -20, 9], aF: [15, -8, -6], la: 11 })]] },
};
// the two lights she lets go: a drop of the lamp, turning over in the air with its own glow round it
function wisp(i) { const L = new Img(26, 26), set = (x, y, c) => { L.d[(y + 13) * 26 + x + 13] = c; }, r = [4.4, 4.9, 4.4, 3.9][i], q = i * Math.PI / 2; for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) { const d = Math.hypot(x, y * (i & 1 ? 0.92 : 1.06)); if (d <= r) { const l = -x * 0.5 - y * 0.8; set(x, y, d < 1.8 ? LURE[3] : l > 1.4 ? LURE[3] : l > -1.8 ? LURE[2] : LURE[1]); } }
  ink(L); for (let k = 0; k < 4; k++) { const a = q * 0.5 + k * Math.PI / 2, X = Math.round(Math.cos(a) * 8.4), Y = Math.round(Math.sin(a) * 8.4); for (const [x, y, c] of [[0, 0, 2], [1, 0, 1], [0, 1, 1]]) set(X + x, Y + y, LURE[c]); } return { img: L, ox: 13, oy: 13 }; }
// a gob of the river, spat: a head and a tail of it
function glob(i) { const L = new Img(26, 20), set = (x, y, c) => { x = Math.round(x) + 15; y = Math.round(y) + 10; if (x >= 0 && y >= 0 && x < 26 && y < 20) L.d[y * 26 + x] = c; }, w = [0, 0.8, -0.8][i];
  for (let y = -6; y <= 6; y++) for (let x = -13; x <= 7; x++) { const t = x > 0 ? 0 : -x / 13, R = 4.6 * (1 - t * 0.86), cy = Math.sin(t * 5 + i * 2) * t * 2.4 + w * 0.3, d = x > 0 ? Math.hypot(x, y - cy) : Math.abs(y - cy); if (d <= R) set(x, y, y - cy < -R * 0.4 ? WATER[4] : y - cy < R * 0.3 ? WATER[3] : WATER[2]); }
  ink(L); return { img: L, ox: 15, oy: 10 }; }
export const NAMES = Object.keys(CLIPS);
export const bakeKind = () => G.bakeKind(CLIPS, { splash: [0, 1, 2, 3, 4].map((i) => splash(i)), wisp: [0, 1, 2, 3].map(wisp), glob: [0, 1, 2].map(glob) });

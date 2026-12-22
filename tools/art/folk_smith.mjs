// Homunculus the Proud, smith of Bellmourn: bald, dark-skinned, broad as a door and round in the shoulder, the biggest man in
// the town; an olive shirt rolled over forearms like other men's thighs, a scorched leather apron to the knee, grey trousers,
// brown boots, and a rose-pink scarf like the hero's purple one but shorter (its wrap and knot are drawn here; the tail is
// simulated in the game, src/folk.js). He is one of the folk (tools/art/folk/: a body in three dimensions, hung cloth, a head
// and hands pixelled by hand), with two tools of his own: the hammer in his near (right) hand, the tongs in his far (left).
import { C, clamp, lerp } from './px.mjs';
import { add, sub, dir } from './rig.mjs';
import { FOLK as F, ENV as E } from './palette.mjs';
import { B0, G, mat, standOf, drawWrap } from './folk/body.mjs';
import { makeHead } from './folk_heads.mjs';
import { bar, snap } from './folk/props.mjs';
import { M, drape, drawPerson } from './folk_people.mjs';

const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const AP = F.apron, IR = E.iron, WD = E.wood, PK = F.pink, rnd = Math.round, R2 = (q) => q.map((v) => rnd(v));
export const B = { ...B0, torso: 18.4, shr: 10.4, cw: 1.3, cd: 1.34, ww: 1.24, wd: 1.24, belly: 2.6, arm: 1.46, leg: 1.34, thi: 15.8, shi: 15.2, ua: 9.7, fa: 9.2, hunch: 3, shf: 1.6, foot: 1.14, hr: 3.6 };
export const STAND = standOf(B);

// ---------------------------------------------------------------- what he holds
// The hammer ("Verdict"): an ash haft through the fist, a square iron head with a bright face. a: the haft's way from the
// fist (deg, dir()), laid at the nearest angle that steps evenly. face +1: it strikes along n. -> [the head's middle, its face]
export function hammer(V, hand, a, z, o = {}) {
  const u = dir(snap(a)), n = [-u[1], u[0]], fs = o.face ?? 1, L = o.len ?? 14, hd = add(hand, u, L), k = n[0] * 0.5 - n[1] * 0.8 > 0 ? 1 : -1, ku = u[0] * 0.5 - u[1] * 0.8 > 0 ? 1 : -1;
  bar(V, add(hand, u, -5), add(hd, u, 2.6), 2.2, 2.2, z - 0.5, (s, uu) => (uu > L + 6 ? WD[1] : s * k > 0 ? WD[5] : WD[3]));
  const h0 = add(hd, n, -fs * 3.8), h1 = add(hd, n, fs * 5);
  bar(V, h0, h1, 6, 6, z, (s, uu, l) => (uu > l - 1.5 ? IR[5] : uu > l - 2.5 ? IR[2] : s * -ku > 0.5 ? IR[4] : s * -ku < -0.55 ? IR[1] : IR[uu < 1.2 ? 2 : 3]));
  return [hd, h1];
}
// The tongs: two long reins from the fist to a rivet, jaws past it that close on the bar. The bar itself is drawn by the
// game (it glows and cools): the anchor is the jaws' end.
export function tongs(V, hand, to, z, o = {}) {
  const d = sub(to, hand), l = Math.hypot(d[0], d[1]) || 1, u = [d[0] / l, d[1] / l], n = [-u[1], u[0]], riv = add(hand, u, l * 0.66), q = o.open || 0, g = G.propF;
  bar(V, add(add(hand, u, -5), n, 1.9), add(riv, n, 0.2), 1.5, 1.4, z - 0.7, IR[4], g); bar(V, add(add(hand, u, -5), n, -1.9), add(riv, n, -0.2), 1.5, 1.4, z - 0.9, IR[2], g);
  bar(V, riv, add(to, n, 0.9 + q), 1.9, 1.6, z - 0.5, IR[2], g); bar(V, riv, add(to, n, -0.9 - q), 1.9, 1.6, z - 0.4, IR[4], g);
  bar(V, add(riv, u, -1.1), add(riv, u, 1.1), 2.4, 2.4, z - 0.2, IR[5], g); return u;
}

// ---------------------------------------------------------------- his head
// The one he has always had (the owner's: never redraw it), from tools/art/folk_heads.mjs, its three tilts and all; a
// squint, a smile and a shout are added on the same grid: the eye's and the mouth's pixels alone.
const SK = F.skinD, TEETH = C('#f2e6d0');
const OLD = makeHead('homunculus', { skin: SK, beard: SK.slice(0, 3), brow: SK[0], eye: [SK[5], SK[0]], faces: (k) => ({ strain: { w: k[2], e: SK[0], N: SK[0], M: TEETH }, squint: { w: k[1], e: SK[0], N: k[3], M: k[0] }, smile: { w: SK[5], e: SK[0], N: SK[0], M: TEETH }, wide: { w: SK[5], e: SK[0], N: SK[0], M: C('#2a0d14') } }) });
const HEAD = Object.fromEntries(Object.entries(OLD.tilt).map(([hold, faces]) => [hold, Object.fromEntries(Object.entries(faces).map(([f, im]) => [f, { im, px: OLD.pivot[0], py: OLD.pivot[1] }]))]));

// ---------------------------------------------------------------- the man
const ARC = [[0.02, 0.1, () => 0.9, 2], [0.22, 0.4, () => 1.6, 2], [0.53, 1, (t) => 1.6 + (t - 0.53) * 2.6, 3]];   // a blow's path: from, to (0 where it began, 1 three px behind the head), how broad, which iron
const HIDE = mat(AP, 2);   // his apron, a step under the skin of his forearms
const strap = (u) => lerp(3.4, 5.4, clamp((u - 13) / 4));
export const SMITH = {
  id: 'homunculus', B, skin: M.skinD, neck: 3.6, headU: 0.8, headF: 1.4, front: false,
  head: HEAD,
  legs: { R: M.grey, boot: mat(F.apron, 1), kind: 'short' },
  arm: { S: M.olive, kind: 'rolled', skin: M.skinD, hand: F.skinD },
  cloth: { apron: { n: 11, kn: 7, a0: 102, a1: 254, u: 5, rf: 8.2, rs: 9.4, fl: 0.2, off: 0.8, stiff: 0.5, pull: 0.9, damp: 0.78, drop: () => 24, rip: 0.5, group: G.apron, bias: 0.8,
    paint: (q) => (q.back ? AP[1] : q.edge < 0.2 || q.end < 1.1 ? AP[1] : drape(HIDE, { pl: 3.7, off: 1.6, from: 0.3 })(q)) } },
  trunk: ({ u, s, as, v }) => { if (u > 3.6 && u < 5.6) return as < 1.8 ? IR[u > 4.6 ? 5 : 3] : M.hideD(v, u > 4.8 ? 0 : -1);
    if (u > 5.6 && u < 13.4 && as < lerp(8.4, 5.2, clamp((u - 5.6) / 7.6))) return u > 12.3 ? AP[3] : as > lerp(7.4, 4.3, clamp((u - 5.6) / 7.6)) ? AP[1] : HIDE(v);
    if (u >= 13.4 && Math.abs(as - strap(u)) < 1) return HIDE(v, 0); if (u > 13.6 && as < (u - 13.2) * 0.75) return M.skinD(v, -1);
    return M.olive(v, u > 5.6 && u < 7.2 && Math.floor((s + 40) / 2.2) & 1 ? -1 : 0); },
  collar: (V, g, p, X) => { X.anchors.scarf = R2(add(drawWrap(V, g, PK, { w: 1.4, h: 0.6, up: 0.2, fr: 0.8 }), g.fr || [1, 0], 0.4)); },
};
SMITH.draw = (V, g, p, X) => {
  const S = SMITH, hold = {};
  drawPerson(V, g, { ...p, holdN: null, holdF: null }, X, { ...S, held: (side, r) => {
    const h = side === 'N' ? p.holdN : p.holdF; if (!h) return; const u = r.u, base = (Math.atan2(u[0], u[1]) * 180) / Math.PI, H = r.at;
    if (h.k === 'hammer') { const t = h.rel ? add(H, h.rel) : h.to, a = h.abs ?? (t ? (Math.atan2(t[0] - H[0], t[1] - H[1]) * 180) / Math.PI : base + (h.a || 0)), q = hammer(V, H, a, r.hz, { face: h.face }); hold.hammer = h.land ? [q[1][0], q[1][1] - 2] : q[0]; }
    if (h.k === 'tongs') { const t = h.rel ? add(g.armF.hand, h.rel) : h.to, uu = tongs(V, H, t, r.hz, h), b = h.barA !== undefined ? dir(h.barA) : uu, l = h.barLen || 10, bk = h.barBack || 0; hold.jaw = t; hold.bar = h.bar === false ? null : [t[0] - b[0] * bk, t[1] - b[1] * bk, t[0] + b[0] * l, t[1] + b[1] * l]; } } });
  // the head's path, for the two ticks it takes: dull iron with no outline, begun clear of the head, broken up as it goes back
  if (p.arc) X.late.push((im, Fr) => { const [a, b, c] = p.arc, at = (t) => lerp2(lerp2(a, b, t), lerp2(b, c, t), t), way = (t) => { const d = sub(lerp2(b, c, t), lerp2(a, b, t)), l = Math.hypot(d[0], d[1]) || 1; return [d[0] / l, d[1] / l]; };
    for (const [t0, t1, w, k] of ARC) for (let t = t0; t <= t1; t += 0.01) { const q = at(t), d = way(t), n = w(t); for (let e = -n / 2; e <= n / 2; e += 0.5) { const x = Fr.ox + rnd(q[0] - d[1] * e), y = Fr.oy + rnd(q[1] + d[0] * e); if (!im.d[y * im.w + x]) im.px(x, y, IR[k]); } } });
  const A = X.anchors, hd = p.hd || 0; A.jaw = hold.jaw && R2(hold.jaw); A.bar = hold.bar && hold.bar.map((v) => Math.round(v * 2) / 2); A.hammer = hold.hammer && R2(hold.hammer); A.hand = R2(g.armN.hand); A.head = hd > 7 ? 'down' : hd < -6 ? 'up' : 'level';
};

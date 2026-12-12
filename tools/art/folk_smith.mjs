// Homunculus the Proud, smith of Bellmourn: bald, dark-skinned, broad as a door, a short beard of stubble; an olive shirt
// with the sleeves rolled to the elbow, a leather apron on straps, grey trousers, brown boots, and a rose-pink scarf like
// the hero's purple one but shorter (the wrap and knot are drawn here; the tail is simulated in the game, src/folk.js).
// He faces right; his hammer is in his near (right) hand, the tongs in his far (left).
import { clamp, lerp } from './px.mjs';
import { add, sub, len, dir, band } from './rig.mjs';
import { FOLK as F, HERO as P, ENV as E } from './palette.mjs';
import { rb, rnd, dot, bodyPt, drawLeg, drawArm, drawTorso, drawNeck, drawWrap, planes, panel, headFor as tiltFor, B0, STAND as ST0 } from './folkrig.mjs';
import { makeHead } from './folk_heads.mjs';

const SK = F.skinD, OL = F.olive, AP = F.apron, GR = F.grey, BT = F.apron, PK = F.pink, IR = E.iron, WD = E.wood;
// The hero's skeleton, carrying more man: a trunk a pixel and a half deeper each way, limbs a fifth thicker.
export const B = { ...B0, wd: 2.3, belly: 1.2, k: 1.32, shN: 5.6, shF: 6 };
export const STAND = ST0;

// ---------------------------------------------------------------- the head (tools/art/folk_heads.mjs), three angles
const C2 = (h) => ((255 << 24) | (parseInt(h.slice(5, 7), 16) << 16) | (parseInt(h.slice(3, 5), 16) << 8) | parseInt(h.slice(1, 3), 16)) >>> 0;
const HEAD = makeHead('homunculus', { skin: SK, beard: [SK[0], SK[1], SK[2]], brow: SK[0], eye: [SK[5], SK[0]], faces: (sk) => ({ strain: { w: sk[2], e: SK[0], N: SK[0], M: C2('#f2e6d0') } }) });   // strain: teeth set on the blow
export const headFor = tiltFor;

// ---------------------------------------------------------------- what he holds
// The hammer ("Verdict"): an ash handle through the fist, a square iron head. a = the handle's way (deg, dir()), from the fist.
export function hammer(L, T, hand, a, o = {}) {
  const u = dir(a), n = [-u[1], u[0]], butt = add(hand, u, -4), head = add(hand, u, 15);
  rb(L, [T(butt), T(add(head, u, 1))], [2, 2], band(WD, 3, { hi: 0.2, lo: 0.2 }), { flat: true });
  // the head: square across the handle, the face on the side the blow goes (o.face = +1: along n)
  const fs = o.face ?? 1, h0 = add(head, n, -fs * 3.2), h1 = add(head, n, fs * 4.6);
  rb(L, [T(h0), T(h1)], [5.2, 5.6], (s, uu, x, y) => (uu > len(sub(h1, h0)) - 1.6 ? IR[5] : s * fs * (u[0] > 0 ? 1 : -1) < -0.4 ? IR[2] : IR[uu < 1.5 ? 2 : 3]), { flat: true });
}
// The tongs: two long reins from the fist to a rivet, jaws past it that close on the bar. a = their way from the fist.
// The bar itself is drawn by the game (it glows and cools): the anchor is the jaws' end.
export function tongs(L, T, hand, to, o = {}) {
  const d = sub(to, hand), l = len(d) || 1, u = [d[0] / l, d[1] / l], n = [-u[1], u[0]], riv = add(hand, u, l * 0.7), open = o.open || 0;
  rb(L, [T(add(hand, n, 0.5)), T(add(riv, n, 0.4))], [1.2, 1.1], () => IR[3], { flat: true });
  rb(L, [T(add(hand, n, -1)), T(add(riv, n, -0.4))], [1.2, 1.1], () => IR[1], { flat: true });
  rb(L, [T(riv), T(add(to, n, 0.7 + open))], [1.7, 1.5], () => IR[4], { flat: true });
  rb(L, [T(riv), T(add(to, n, -0.7 - open))], [1.7, 1.5], () => IR[2], { flat: true });
  dot(L, T(riv), IR[5]);
  return u;
}

// ---------------------------------------------------------------- the body
const S = { B, skin: SK,
  // the olive shirt, the apron's bib on the front with its strap over the far shoulder, the tie at the waist
  torso: (c) => { const { u, v, back, front } = c, bibE = lerp(-1.8, 0.6, clamp((u - 4) / 10)), bib = u < 14 && v > bibE, strap = u >= 14 && Math.abs(v - lerp(1.6, -2.6, (u - 14) / 3.6)) < 1.1;
    if (u > 3.4 && u < 5.2) return v < back + 1.6 ? AP[1] : v > front - 1.6 ? AP[3] : AP[2];
    if (bib) return v > front - 1.4 ? AP[u > 10 ? 4 : 3] : v < bibE + 1.2 ? AP[1] : u > 12.8 ? AP[4] : v >= c.e ? AP[3] : AP[2];
    if (strap) return AP[3];
    return planes(OL, c, 2); } };
export function drawSmith(Fr, g, p, T) {
  const br = p.br || 0, far = { S: OL, si: 3, skin: SK, sleeve: 'rolled', cuff: OL, shape: p.handF || 'big', k: B.k }, nearA = { ...far, shape: p.handN || 'big' };
  const legO = { R: GR, ti: 3, boot: BT, bi: 3, kind: 'short', k: B.k };
  const holdOut = { jaw: null, hammer: null, bar: null };
  const held = (L, side, hand, el) => { const h = side === 'N' ? p.holdN : p.holdF; if (!h) return; const fa = sub(hand, el), base = (Math.atan2(fa[0], fa[1]) * 180) / Math.PI;
    if (h.k === 'hammer') { const ht = h.rel ? add(hand, h.rel) : h.to, a = ht ? (Math.atan2(ht[0] - hand[0], ht[1] - hand[1]) * 180) / Math.PI : h.abs ?? base + (h.a || 0); hammer(L, T, hand, a, { face: h.face }); holdOut.hammer = add(hand, dir(a), 15); }
    if (h.k === 'tongs') { const to = h.rel ? add(hand, h.rel) : h.to || add(hand, dir(h.abs ?? base + (h.a || 0)), 14), u = tongs(L, T, hand, to, h), bu = h.barA !== undefined ? dir(h.barA) : u; holdOut.jaw = to; holdOut.bar = h.bar === false ? null : [to[0], to[1], to[0] + bu[0] * (h.barLen || 10), to[1] + bu[1] * (h.barLen || 10)]; } };
  // far arm and what it holds (behind the body unless he brings it across)
  const farArm = (L) => { drawArm(L, T, g.armF, true, far); held(L, 'F', g.armF.hand, g.armF.el); };
  if (!p.farFront) Fr.part(farArm);
  Fr.part((L) => drawLeg(L, T, g.legF, true, legO), { sep: GR[0] });
  Fr.part((L) => drawLeg(L, T, g.legN, false, legO), { sep: GR[0] });
  Fr.part((L) => drawNeck(L, T, g, SK, { w: 8 }));
  Fr.part((L) => drawTorso(L, Fr, g, p, S), { sep: OL[0] });
  // the apron's skirt: from the tie down over the thighs to the knee, broad and stiff, scuffed pale where the iron rests
  Fr.part((L) => {
    const hx = g.hip[0] + (p.apronSw || 0), lean = (p.lean || 0) * 0.12;
    panel(L, T, g, [4.2, -1.8, 8 + br * 0.3], [hx + 0.4 + lean, hx + 10.4 + lean * 2, 16 + (p.apronLift || 0)], AP, { base: 2, lit: 0.74, dark: 0.16, folds: [[0.42, 0.36, 0.05, -1]] });
    const t = T(bodyPt(g, 2.6, 6)); L.rect(rnd(t[0]) - 1, rnd(t[1]), 2, 2, AP[4]);
  }, { sep: AP[1] });
  // the head, and the scarf: a wrap about the thick neck, the knot behind it (the tail is the game's)
  const hk = p.headK || headFor(p.hd || 0), him = HEAD.tilt[hk][p.face || 'n'], hb = T(add(add(g.neck, g.up, 3.3), g.fr, 0.6));
  Fr.part((L) => L.blit(him, rnd(hb[0] - HEAD.pivot[0]), rnd(hb[1] - HEAD.pivot[1] + (p.hy || 0))), { sep: SK[0] });
  let kn; Fr.part((L) => { kn = drawWrap(L, Fr, g, PK.slice(1)); }, { sep: PK[1] });
  if (p.farFront) Fr.part(farArm, { sep: OL[0] });
  Fr.part((L) => { drawArm(L, T, g.armN, false, nearA); held(L, 'N', g.armN.hand, g.armN.el); }, { sep: OL[0] });
  const R2 = (q) => q.map((v) => rnd(v));
  Fr.anchors = { scarf: R2(add(kn, g.fr, -1.4)), jaw: holdOut.jaw && R2(holdOut.jaw), bar: holdOut.bar && holdOut.bar.map((v) => Math.round(v * 2) / 2), hammer: holdOut.hammer && R2(holdOut.hammer), hand: R2(g.armN.hand), head: hk };
}
export const SMITH = { id: 'homunculus', B, draw: drawSmith };

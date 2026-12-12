// Homunculus the Proud, smith of Bellmourn: bald, dark-skinned, broad as a door, a short beard of stubble; an olive shirt
// with the sleeves rolled to the elbow, a leather apron on straps, grey trousers, brown boots, and a rose-pink scarf like
// the hero's purple one but shorter (the wrap and knot are drawn here; the tail is simulated in the game, src/folk.js).
// He faces right; his hammer is in his near (right) hand, the tongs in his far (left).
import { Img, grid, clamp, lerp } from './px.mjs';
import { add, sub, vlerp, len, dir, band } from './rig.mjs';
import { FOLK as F, HERO as P, ENV as E } from './palette.mjs';
import { rb, dot, bodyPt, bodyFill, drawLeg, drawArm, panel, profileAt, headSet } from './folkrig.mjs';

const SK = F.skinD, OL = F.olive, AP = F.apron, GR = F.grey, BT = F.apron, PK = F.pink, ST = P.stubble, IR = E.iron, WD = E.wood;
export const B = { torso: 18, shDrop: 2.8, shN: 5.6, shF: 6.2, ua: 8.6, fa: 8.2, th: 13.6, sh: 13, ank: 3, hipN: 1.4, hipF: -1.2 };
export const STAND = 28.4;

// ---------------------------------------------------------------- the head: three angles, pixelled by hand
// k s m l L H = the skin ramp dark to light; U u = stubble; B = brow; w o = eye; N M = mouth; r = ear's inner shadow
const LEG = { k: SK[0], s: SK[1], m: SK[2], l: SK[3], L: SK[4], H: SK[5], U: ST[0], u: ST[1], v: ST[2], B: SK[0], r: SK[1] };
const FACES = {
  n: { w: SK[4], o: SK[0], N: SK[1], M: SK[0] },
  blink: { w: SK[2], o: SK[2], N: SK[1], M: SK[0] },
  talk: { w: SK[4], o: SK[0], N: SK[0], M: C2('#2a0d14') },
  strain: { w: SK[2], o: SK[0], N: SK[0], M: C2('#f2e6d0') },   // teeth set on the blow
};
function C2(h) { const r = parseInt(h.slice(1, 3), 16), g = parseInt(h.slice(3, 5), 16), b = parseInt(h.slice(5, 7), 16); return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0; }
const HEADS = {
  level: { pivot: [7, 15], rows: [
    '.....smmmms.....',
    '...smmmmlLLls...',
    '..smmmmmlLHLLm..',
    '.smmmmmmmlLLLlm.',
    '.smmmmmmmmlllllm',
    'ksmmmmmmmmmmllmm',
    'ksmsmmmmmmmmmmlm',
    'ksmlmsmmmBBBBmm.',
    'kmlrlsmmmmwomml.',
    'ksmrmsmmmmmmmlLl',
    'kssmssmmmmmmmlll',
    '.kssmsmmmmmUuuum',
    '.kkUuusmmmUuNMu.',
    '..kUuuuuuuuuuuu.',
    '...kUuuuuuuuuU..',
    '....kkUUUuuUk...',
  ] },
  down: { pivot: [7, 15], rows: [   // looking down at the anvil: the dome comes forward, the brow hides the eye
    '....smmmmmms....',
    '..smmmmmllLLls..',
    '.smmmmmmmlLHLLm.',
    '.smmmmmmmmlLLLlm',
    'ksmmmmmmmmmlllll',
    'ksmsmmmmmmmmmmlm',
    'kmlmmsmmmmmmmmmm',
    'kmlrlsmmmmBBBBml',
    'ksmrmsmmmmmwomlL',
    'kssmssmmmmmmmmll',
    '.kssmsmmmmmmmUuu',
    '.kkUuusmmmmUNMu.',
    '..kUuuuuuuuuuu..',
    '...kUUuuuuuuU...',
    '....kkUUUUUk....',
  ] },
  up: { pivot: [7, 15], rows: [     // chin up, proud
    '......smmmms....',
    '....smmmmlLLls..',
    '..smmmmmmlLHLLm.',
    '.smmmmmmmmlLLLlm',
    'ksmmmmmmmmmmllll',
    'ksmsmmmmmmmBBBBm',
    'kmlmmsmmmmmmwoml',
    'kmlrlsmmmmmmmmlL',
    'ksmrmsmmmmmmmmll',
    'kssmssmmmmmmUuuu',
    '.kssmsmmmmmUuNMu',
    '.kkUuusmmmUuuuuu',
    '..kUuuuuuuuuuuU.',
    '...kUUuuuuuuU...',
    '....kkUUUUk.....',
  ] },
};
const HEAD = Object.fromEntries(Object.entries(HEADS).map(([k, h]) => [k, headSet(h.rows, LEG, FACES, h.pivot)]));
export const headFor = (hd) => (hd > 9 ? 'down' : hd < -7 ? 'up' : 'level');

// ---------------------------------------------------------------- what he holds
// The hammer ("Verdict"): an ash handle through the fist, a square iron head. a = the handle's way (deg, dir()), from the fist.
export function hammer(L, T, hand, a, o = {}) {
  const u = dir(a), n = [-u[1], u[0]], butt = add(hand, u, -3), head = add(hand, u, 13);
  rb(L, [T(butt), T(add(head, u, 1))], [2, 2], band(WD, 3, { hi: 0.2, lo: 0.2 }), { flat: true });
  // the head: square across the handle, the face on the side the blow goes (o.face = +1: along n)
  const fs = o.face ?? 1, h0 = add(head, n, -fs * 3.4), h1 = add(head, n, fs * 4.6);
  rb(L, [T(h0), T(h1)], [5.2, 5.6], (s, uu, x, y) => (uu > len(sub(h1, h0)) - 1.6 ? IR[5] : s * fs * (u[0] > 0 ? 1 : -1) < -0.4 ? IR[2] : IR[uu < 1.5 ? 2 : 3]), { flat: true });
}
// The tongs: two long reins from the fist to a rivet, jaws past it that close on the bar. a = their way from the fist.
// The bar itself is drawn by the game (it glows and cools): the anchor is the jaws' end.
export function tongs(L, T, hand, a, o = {}) {
  const u = dir(a), n = [-u[1], u[0]], riv = add(hand, u, 13), jaw = add(riv, u, 5.5), open = o.open || 0;
  rb(L, [T(add(hand, n, 0.6)), T(add(riv, n, 0.5))], [1.6, 1.4], () => IR[3], { flat: true });
  rb(L, [T(add(hand, n, -1.2)), T(add(riv, n, -0.5))], [1.6, 1.4], () => IR[2], { flat: true });
  rb(L, [T(riv), T(add(jaw, n, 0.8 + open))], [1.8, 1.6], () => IR[4], { flat: true });
  rb(L, [T(riv), T(add(jaw, n, -0.8 - open))], [1.8, 1.6], () => IR[2], { flat: true });
  dot(L, T(riv), IR[5]);
  return jaw;
}

// ---------------------------------------------------------------- the body
const TORSO = [[-1.5, -5.4, 5.4], [3, -5.8, 6.8], [7, -6.2, 7.6], [11, -6.8, 7.8], [14.5, -7, 7], [16.8, -6, 5], [18.6, -3.4, 2.6]];
export function drawSmith(Fr, g, p, T) {
  const br = p.br || 0, far = { S: OL, skin: SK, sleeve: 'rolled', cuff: OL, w: [7, 6, 5], shape: p.handF || 'big', si: 1 };
  const nearA = { S: OL, skin: SK, sleeve: 'rolled', cuff: OL, w: [7.6, 6.4, 5.2], shape: p.handN || 'big', si: 2 };
  const holdOut = { jaw: null, hammer: null };
  const held = (L, side, hand, el) => { const h = side === 'N' ? p.holdN : p.holdF; if (!h) return; const fa = sub(hand, el), base = (Math.atan2(fa[0], fa[1]) * 180) / Math.PI;
    if (h.k === 'hammer') { hammer(L, T, hand, h.abs ?? base + (h.a || 0), { face: h.face }); holdOut.hammer = add(hand, dir(h.abs ?? base + (h.a || 0)), 13); }
    if (h.k === 'tongs') holdOut.jaw = tongs(L, T, hand, h.abs ?? base + (h.a || 0), h); };
  // far arm and what it holds (behind the body unless he brings it across)
  const farArm = (L) => { drawArm(L, T, g.armF, true, far); held(L, 'F', g.armF.hand, g.armF.el); };
  if (!p.farFront) Fr.part(farArm);
  Fr.part((L) => drawLeg(L, T, g.legF, true, { R: GR, boot: BT, w: [7.6, 6.4, 5.4], bootTop: 0.5, bi: 2, foot: 6.8 }), { sep: GR[0] });
  Fr.part((L) => drawLeg(L, T, g.legN, false, { R: GR, boot: BT, w: [8, 6.8, 5.6], bootTop: 0.5, bi: 2, foot: 7 }), { sep: GR[0] });
  // the torso: a barrel of a chest over a belly, the apron's bib on the front, its strap over the far shoulder
  Fr.part((L) => bodyFill(L, Fr, g, [-1.5, 18.8], (u, v) => {
    const [bk, fr0] = profileAt(TORSO, u), fr = fr0 + (u > 8 && u < 15 ? br * 0.8 : 0); if (v < bk || v > fr) return 0;
    const bib = u < 15.2 && v > lerp(-1.2, 1.6, clamp((u - 4) / 11)), strap = u > 14 && Math.abs(v - lerp(1.4, -3.6, (u - 14) / 4.6)) < 1.1;
    if (u > 3.6 && u < 5.4) return v < bk + 1.6 ? AP[1] : v > fr - 1.6 ? AP[3] : AP[2];   // the apron's waist tie and his belt
    if (bib) return v > fr - 1.4 ? AP[u > 10 ? 5 : 4] : v < lerp(-1.2, 1.6, clamp((u - 4) / 11)) + 1.2 ? AP[2] : u > 12.5 ? AP[4] : AP[3];
    if (strap) return AP[3];
    if (v < bk + 1.8) return OL[1];
    if (u > 15.5) return OL[v > 1 ? 4 : 3];
    if (v > fr - 2) return OL[4];
    if (Math.abs(v - lerp(-3.8, -1.6, (u - 5) / 9)) < 0.6 && u > 5 && u < 14) return OL[1];   // the fold pulled from the waist to the armpit
    return OL[u > 10 ? 3 : 2];
  }), { sep: OL[0] });
  // the apron's skirt: from the tie down over the thighs to mid-shin, broad and stiff, scuffed pale where the iron rests
  Fr.part((L) => {
    const top = [4.2, -0.6, 6.6 + br * 0.3], hx = g.hip[0], lean = (p.lean || 0) * 0.1;
    panel(L, T, g, top, [hx - 1.5 + lean, hx + 9.8 + lean * 2, 9 + (p.apronLift || 0)], AP, { base: 3, lit: 0.7, dark: 0.16, folds: [[0.42, 0.36, 0.05, -1]] });
    const t = T(bodyPt(g, 2.6, 5.4)); L.px(t[0], t[1], AP[5]); L.px(t[0] - 1, t[1] + 1, AP[4]);
  }, { sep: AP[1] });
  // the head, and the scarf: a wrap about the thick neck, the knot behind it (the tail is the game's)
  const hk = p.headK || headFor(p.hd || 0), H = HEAD[hk], him = H.img[p.face || 'n'], nb = T(add(add(g.neck, g.up, 1.6), g.fr, 0.2));
  const hx = rnd(nb[0] - H.pivot[0]), hy = rnd(nb[1] - H.pivot[1] + (p.hy || 0));
  Fr.part((L) => L.blit(him, hx, hy), { sep: SK[0] });
  const nk = add(g.neck, g.up, -0.4), kn = add(add(nk, g.fr, -5.2), g.up, 0.6);
  Fr.part((L) => {
    bodyFill(L, Fr, g, [g.neck ? 14 : 14, 22], (u, v) => {
      const uu = u - (B.torso - 0.4); if (v < -6 || v > 5.6) return 0;
      let top = 3.2 - 0.12 * (v + 6), bot = -1.8 - 0.1 * (v + 6);
      if (v < -4.8) { const k = (-4.8 - v) * 1.1; top -= k; bot += k; } if (v > 4.2) { const k = (v - 4.2) * 1.3; top -= k; bot += k * 0.6; }
      if (uu > top || uu < bot) return 0; const t = (uu - bot) / (top - bot), cr = 0.48 - v * 0.03;
      if (t > 0.8) return PK[4]; if (Math.abs(t - cr) < 0.08) return PK[v > 3 ? 1 : 2]; if (t < cr && t > cr - 0.22 && v > -2.5 && v < 3.5) return PK[4];
      return t < 0.16 ? PK[2] : PK[3];
    });
    const k = T(kn); L.ellipse(k[0], k[1], 2.4, 2.5, (x, y, a, b) => PK[b < -0.3 ? 4 : b > 0.4 ? 2 : 3]);
  }, { sep: PK[1] });
  if (p.farFront) Fr.part(farArm, { sep: OL[0] });
  Fr.part((L) => { drawArm(L, T, g.armN, false, nearA); held(L, 'N', g.armN.hand, g.armN.el); }, { sep: OL[0] });
  const R2 = (q) => q.map((v) => rnd(v));
  Fr.anchors = { scarf: R2(add(kn, g.fr, -1.2)), jaw: holdOut.jaw && R2(holdOut.jaw), hammer: holdOut.hammer && R2(holdOut.hammer), head: hk };
}
export const SMITH = { id: 'homunculus', B, draw: drawSmith };

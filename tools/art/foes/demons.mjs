// The Infernal (atlas foe_demons): what the keep let in. Imps and their betters, a knight in hell-forged iron, a bull
// of a brute, a lady in a wine-dark gown, and the small, busy, horrible things of the laboratory.
import { Pen, E, ENV, HERO, INK, WHITE, VOID, biped, quad, ikp, chain, wing, fr, cycle, walkBiped, walkQuad, fade, bakeFamily, HALF,
  add, sub, vlerp, len, unit, perp, ray, loc, locS, bez, arcSmear, trail, down, bipedDeath, dir, mid, band, lerp, clamp, bayer, hash, S, Cc } from './_elements.mjs';
import { ZOMBIE } from '../palette.mjs';
import { bakePlatedAs, unplated } from './_plated.mjs';

const HF = E.hellfire, HORN = E.horn, GOLD = E.gold, IRN = ENV.iron, LEATH = HERO.leather, GLASS = ENV.glass, STEEL = HERO.steel;

// ------------------------------------------------------------------------------------------------ shared parts
// a horn from base along a curve: dir (ray deg) it sets out, how far it curls (deg), length, root width
function horn(k, base, a, curl, l, w, R = HORN, i = 3) { const m = add(base, ray(a), l * 0.55), t = add(m, ray(a + curl), l * 0.5); k.tube(bez(base, m, t, 4), [w, w * 0.8, w * 0.6, w * 0.35, 0.6], R, { i }); return t; }
const eyes = (k, q, c = HF[4], w = 2) => { k.dot(q, c, w, 1); k.px(add(q, [-1, -1]), c); };
// a flame tongue from b leaning along a (ray deg), l long, w wide at the root: hottest at the root
function tongue(k, b, a, l, w, R = HF) { const m = add(add(b, ray(a), l * 0.5), perp(ray(a)), l * 0.12), t = add(b, ray(a - 8), l); k.tube([b, m, t], [w, w * 0.6, 0.6], R, { fn: (s, u) => R[clamp(R.length - 1 - Math.floor((u / l) * (R.length - 1) + Math.abs(s) * 1.2), 1, R.length - 1)] }); }
const hoof = (k, a, far, R = E.hound) => { k.poly([add(a, [-1.6, -1.2]), add(a, [2.6, -1]), add(a, [3, 1.6]), add(a, [-1.8, 1.6])], R, { i: mid(R) - (far ? 1 : 0) }); k.line(add(a, [1, 0]), add(a, [1, 1.6]), R[0]); };
const fist = (k, el, h, far, R, r = 2.4) => { k.ball(h, r, r * 0.9, R, { i: mid(R) - (far ? 1 : 0) + 1 }); k.px(add(h, unit(el, h), r * 0.8), R[mid(R) + 2 - (far ? 1 : 0)]); };
const ballShot = (R) => (k, a, f) => { const u = ray(a); k.tube([[0, 0], add([0, 0], u, -5), add([0, 0], u, -10 - f * 2)], [6, 4, 0.6], R, { fn: (s, uu) => R[clamp(R.length - 1 - Math.floor(uu / 2.6) - (Math.abs(s) > 0.6 ? 1 : 0), 1, R.length - 1)] }); k.ball([0, 0], 3.4, 3.4, R, { i: R.length - 2, hi: true }); k.px(add(add([0, 0], u, -6), perp(u), f ? 2 : -2), R[2]); };

// ------------------------------------------------------------------------------------------------ Imp
// A crimson little devil on bat wings, horned and grinning, a spade-tipped tail. It flits about above him, a ball of
// hellfire swelling in its fist, and throws.
function impDraw(k, p) {
  const R = E.imp, W = E.web, c = [p.x || 0, -(p.y ?? 13)], wa = p.wa ?? -100, ch = p.ch ?? 0.8;
  if (p.floor) {
    k.part(() => wing(k, [-2, -4], 176, 0.7, R, { kind: 'membrane', R2: W, span: [6, 8], depth: 7, side: -1, far: true }), { sep: R[0] });
    k.part(() => { chain(k, bez([-4, -2], [-10, -1], [-15, -2], 4), 2, 1, R, {}); k.ball([0, -3], 5, 3.4, R, { i: 3 }); k.tube([[2, -2], [6, -1], [9, -1]], [2.4, 2, 1.8], R, { b: -0.2 }); k.ball([6.5, -3.6], 4, 3.4, R, { i: 3 }); horn(k, [5, -6.5], -150, -30, 6, 2); k.dot([8, -3.6], E.ink[2], 2, 1); }, { sep: R[0], sepAll: true });
    k.part(() => wing(k, [-1, -5], 160, 0.8, R, { kind: 'membrane', R2: W, span: [7, 9], depth: 8, side: -1 }), { sep: R[0] });
    return;
  }
  const sh = add(c, [1, -4.5]), tl = p.tl || 0, lg = p.lg || 0;
  const arm = (far, an) => { const s = add(sh, [far ? 1.5 : -0.5, 0]), el = add(s, dir(an[0]), 4.5), h = add(el, dir(an[0] + an[1]), 4.5); k.tube([s, el, h], [2.6, 2.2, 2], R, { b: far ? -0.25 : 0 }); k.ball(h, 1.4, 1.4, R, { i: far ? 2 : 3 }); return h; };
  const leg = (far) => { const r = add(c, [far ? -1 : 1, 3.5]), kn = add(r, [2 + lg, 3]), f = add(kn, [-1 + lg * 1.5, 3.5]); k.tube([r, kn, f], [2.6, 2, 1.6], R, { b: far ? -0.25 : 0 }); k.dot(add(f, [0.5, 0.8]), E.hell[far ? 1 : 2], 2, 2); };
  k.part(() => wing(k, add(sh, [-2, -1]), wa + 10, ch * 0.9, R, { kind: 'membrane', R2: W, span: [6, 8], depth: 7, side: trail(wa + 10), far: true }), { sep: R[0] });
  k.part(() => { const pts = bez(add(c, [-3, 3]), add(c, [-10, 10 + tl * 2]), add(c, [-15, 3 - tl * 3]), 5); chain(k, pts, 2.2, 1, R, {}); const t = pts[5], u = unit(pts[4], t), n = perp(u); k.poly([add(t, n, -2.2), add(t, u, 3.2), add(t, n, 2.2), add(t, u, -0.5)], R, { i: 2 }); }, { sep: R[0] });
  k.part(() => leg(true), { sep: R[0] });
  k.part(() => arm(true, p.af || [40, 40]), { sep: R[0] });
  k.part(() => k.ball(c, 4.4, 5.4, R, { i: 3, hi: true }), { sep: R[0], sepAll: true });
  k.part(() => leg(false), { sep: R[0], sepAll: true });
  k.part(() => {
    const hd = add(c, [2 + (p.hx || 0), -10 + (p.hy || 0)]), L = loc(hd, p.ha || 0);
    horn(k, L(1, -3), -100, -50, 6, 1.8, HORN, 2); horn(k, L(-1.5, -3), -110, -55, 7, 2.2);
    k.ball(hd, 4.6, 4, R, { a: p.ha || 0, i: 3, hi: true });
    k.poly([L(-2, -1), L(-7.5, -3.5), L(-2.5, 1)], R, { i: 2 });
    k.poly([L(1, -1.5), L(5.8, 0), L(5, 2.6), L(1, 3)], R, { i: 3 });
    if (p.mo) { k.poly([L(1.5, 1.4), L(5.4, 0.8), L(5, 3.4), L(2, 3.6)], E.ink, { i: 1, rim: false }); k.px(L(3, 1.5), HORN[4]); k.px(L(4.5, 1.2), HORN[4]); }
    else { k.line(L(1.5, 2), L(5, 1.4), E.ink[1]); k.px(L(2.5, 1.6), HORN[4]); k.px(L(4, 1.3), HORN[4]); }
    eyes(k, L(2.8, -1.4), GOLD[4]);
  }, { sep: R[0], sepAll: true });
  k.part(() => { const h = arm(false, p.an || [30, 50]); if (p.fb) { k.glow(add(h, [0, -3]), 3 + p.fb * 2, HF[3], 0.5); k.ball(add(h, [0, -2.5]), 1.4 + p.fb, 1.4 + p.fb, HF, { i: 4, hi: true }); } k.mark('fire', add(h, [0, -2])); }, { sep: R[0], sepAll: true });
  k.part(() => wing(k, sh, wa, ch, R, { kind: 'membrane', R2: W, span: [7, 9], depth: 8, side: trail(wa) }), { sep: R[0], sepAll: true });
}

// ------------------------------------------------------------------------------------------------ Hell Knight
// Plate forged in the pit, black and plum, horns on the great helm and a fire in the visor; a greatsword with a seam of
// hellfire down the fuller. Too heavy to stagger. It lifts the blade over its head and splits the floor, and the fire
// runs along the stone at him.
const AR = E.hell, KN = E.hell.slice(1);
function greatsword(k, h, wa, p) {
  const u = ray(wa), n = perp(u), g = add(h, u, 3);
  k.shaft(add(h, u, -7), g, LEATH, { w: 2.4, i: 3 }); k.ball(add(h, u, -8), 1.6, 1.6, KN, { i: 4 });
  k.tube([add(add(g, n, -5), u, -1.5), add(g, n, -4), add(g, n, 4), add(add(g, n, 5), u, -1.5)], [2, 2, 2, 2], KN, { i: 3 });
  const tip = add(g, u, 29); k.poly([add(g, n, -2.4), add(add(g, u, 24), n, -2.2), tip, add(add(g, u, 24), n, 2.2), add(g, n, 2.4)], KN, { i: 2, fn: (x, y, e) => (e > 0 ? KN[4] : undefined) });
  k.line(add(g, u, 2), add(g, u, 22), HF[p.glow ? 4 : 3]);
  if (p.sm) arcSmear(k, h, p.sm, 30);
  return tip;
}
function helm(k, q, deg, p) {
  const L = loc(q, deg);
  horn(k, L(-1, -5), -60, 60, 9, 2.6, HORN, 2);
  k.poly([L(-4, -5.5), L(3.5, -6), L(5.5, -2), L(5, 3.5), L(-3.5, 3.6), L(-5, 0)], KN, { i: 3 });
  k.line(L(-3.5, -1.2), L(4.5, -1.2), KN[1]); k.line(L(0, 1.5), L(4.5, 1), KN[2]);
  k.line(L(1, -1.4), L(5.2, -1.4), HF[p.glow ? 5 : 4]); k.px(L(5.4, -1.4), HF[3]);
  for (const y of [1.5, 2.8]) k.px(L(4.2, y), KN[1]);
  horn(k, L(-1.5, -5.2), -70, 70, 10, 3, HORN, 3);
}
const HELLK = {
  d: { T: 19, UA: 9.5, FA: 9, TH: 12.5, SH: 12.5, ANK: 3, NK: 3, shD: 3, shN: -0.5, shF: 2.5 },
  tw: [11, 10, 14.5], aw: [5.4, 4.6, 4.2], lw: [7, 5.6, 4.6],
  R: { body: KN, arm: KN, leg: KN, skin: KN, hand: KN }, sep: KN[0],
  torsoFn: (s, u, t) => (Math.floor(u) % 5 === 0 && u > 3 ? band(KN, t, 1) : undefined),
  lower: (k, g, p) => { const f = g.at(1, 3), b = g.at(1, -4), sw = p.sw || 0; k.poly([add(f, [-2.6, 0]), add(f, [3, 0]), add(f, [2.6 + sw, 15]), add(f, [-2.6 + sw, 15.5])], E.imp, { i: 2 }); k.poly([add(b, [-3, 0]), add(b, [2, 0]), add(b, [-1 - sw, 14]), add(b, [-5 - sw, 13])], E.imp, { i: 1 }); k.tube([g.at(1, -5.4), g.at(1, 5.4)], [2.4, 2.4], LEATH, { i: 3 }); k.dot(g.at(1, 4.5), GOLD[3], 2, 2); },
  mid: (k, g, p) => { const c = g.at(14, 2.5); k.line(add(c, [-1.5, -2]), add(c, [0, 1.5]), HF[p.glow ? 5 : 3]); k.line(add(c, [1.5, -2]), add(c, [0, 1.5]), HF[p.glow ? 5 : 3]); },
  head: (k, g, p) => helm(k, g.head, (p.ha || 0) + (p.lean || 0) * 0.4, p),
  hand: (k, el, h, far) => fist(k, el, h, far, KN, 2.4),
  foot: (k, a, pitch, far) => { const u = ray(pitch || 0); k.poly([add(a, u, -2.5), add(add(a, u, -1.5), [0, -2]), add(add(a, u, 4), [0, -1.5]), add(a, u, 6.5), add(add(a, u, -2.5), [0, 1.6])], KN, { i: far ? 1 : 2 }); },
  weaponBack: (k, g, p) => { if (p.drop) { greatsword(k, [p.drop, -2], 2, p); return; } greatsword(k, g.armN.hand, p.wa ?? -60, p); },
  near: (k, g) => { const s = g.armN.sh; k.ball(add(s, [0, -0.5]), 5, 4, KN, { i: 3, hi: true, cut: (u, v) => v > 0.55 }); k.poly([add(s, [-2, -3]), add(s, [-1, -8]), add(s, [1, -3.5])], HORN, { i: 3 }); },
};
const pole2 = (p, gap) => (p.anT && p.wa !== undefined && !p.afT ? { ...p, afT: [p.anT[0] - Math.cos((p.wa * Math.PI) / 180) * gap, p.anT[1] + Math.sin((p.wa * Math.PI) / 180) * gap] } : p);
const hkBase = { hip: [0, 27], lean: 4, curl: 2, anT: [12, 28], wa: -70, fn: [4, 0, 0], ff: [-5, 0, 0] };

// ------------------------------------------------------------------------------------------------ Horned Brute
// A bull from the shoulders up and a stevedore below, brass in its nose, chains for a belt. It lifts both fists over its
// head and brings them down so the floor heaves both ways, or drops its horns and rushes.
function bullHead(k, q, deg, p) {
  const L = loc(q, deg), R = E.brute;
  horn(k, L(-1, -4), -150, 90, 13, 3.4, HORN, 2);
  k.ball(L(0, -1), 5.4, 5, R, { a: deg, i: 3, hi: true });
  k.poly([L(1, -4), L(7.5, -2), L(9, 1.5), L(8, 4.5), L(2, 4)], R, { i: 3 });
  k.ball(L(7.6, 2.4), 2.4, 2.2, R, { i: 2 }); k.px(L(8.6, 1.6), E.ink[1]); k.px(L(7.6, 3.6), E.ink[1]);
  k.tube([L(8.5, 3), L(9, 5.2), L(7.6, 5.6)], [1.2, 1.2, 1.2], GOLD, { i: 3 });
  if (p.jaw) k.poly([L(3, 4), L(8, 4.5), L(7, 6.5), L(3, 6)], E.ink, { i: 1 });
  k.poly([L(-3.5, -2.5), L(-8, -2), L(-4, 0.5)], R, { i: 2 });
  eyes(k, L(3.6, -1.8), HF[4]);
  horn(k, L(-0.5, -4.5), -160, 100, 15, 4, HORN, 3);
  k.line(L(-2, -5), L(2, -5.4), R[5]);
}
const BRUTE = {
  d: { T: 18, UA: 10, FA: 10, TH: 11, SH: 11, ANK: 3, NK: 2, shD: 4, shN: -1, shF: 3 },
  tw: [12, 13, 18], aw: [6.4, 5.4, 4.8], lw: [7.6, 6, 4.6],
  R: { body: E.brute, belly: E.scaleB, arm: E.brute, leg: E.hound, skin: E.brute, hand: E.brute }, sep: E.brute[0], belly: 0.4,
  lower: (k, g, p) => { k.tube([g.at(1, -6.5), g.at(1, 6.5)], [3, 3], IRN, { i: 2 }); for (let j = 0; j < 4; j++) k.px(g.at(1, -5 + j * 3.4), IRN[4]); const f = g.at(0, 4); k.tube([f, add(f, [1 + (p.sw || 0), 5]), add(f, [0.5 + (p.sw || 0) * 1.5, 10])], [1.4, 1.4, 1.4], IRN, { i: 4 }); },
  head: (k, g, p) => bullHead(k, g.head, (p.ha || 0) + (p.lean || 0) * 0.5 - 10, p),
  hand: (k, el, h, far) => fist(k, el, h, far, E.brute, 3.4),
  foot: (k, a, pitch, far) => hoof(k, a, far),
  front: (k, g, p) => { if (p.puff) k.glow(add(g.head, [12, 4]), 3 + p.puff * 2, E.basil[3], 0.5); if (p.sm) k.smear(p.sm, [1, 3, 5]); },
};
const brBase = { hip: [0, 23], lean: 18, curl: 10, an: [20, 30], af: [10, 30], fn: [5, 0, 0], ff: [-5, 0, 0] };

// ------------------------------------------------------------------------------------------------ Temptress
// Tall, lilac-skinned, small black horns in black hair, a wine-dark gown to the floor and gold at her throat. She lifts
// her fingers to her lips and blows him a kiss that floats after him and draws him in; come too close and she is gone,
// and somewhere else.
const SK = E.lilac, GW = E.gown, HR = E.hound;
const TEMPT = {
  d: { T: 15, UA: 8, FA: 7.5, TH: 12, SH: 12.5, ANK: 2.5, NK: 3.5, shD: 2.5, shN: -0.5, shF: 1.6 },
  tw: [7.5, 5.5, 8.5], aw: [2.8, 2.3, 2], lw: [4.6, 3.6, 2.6],
  R: { body: GW, arm: SK, leg: GW, skin: SK }, sep: GW[0],
  torsoFn: (s, u, t) => (u > 12.5 ? band(SK, t, 3) : s > 0.2 && u > 9 ? band(GW, t + 0.1, 3) : undefined),
  back: (k, g, p) => { const t = g.at(18.5, -1.5), sw = p.hs || 0; k.tube([t, add(t, [-3.5, 5]), add(t, [-4.5 + sw, 12]), add(t, [-5.5 + sw * 1.5, 19])], [6, 5, 4.4, 2.6], HR, { i: 2, fn: (s, u, tt, x, y) => ((x + (y >> 1)) % 4 === 0 ? HR[3] : undefined) }); },
  lower: (k, g, p) => {
    const xs = [g.legN.ankle[0], g.legF.ankle[0]], x0 = Math.min(...xs) - 5.5 - (p.tr || 0), x1 = Math.max(...xs) + 4, w0 = g.at(0.5, -4), w1 = g.at(0.5, 4), sw = p.sw || 0;
    k.poly([w0, w1, add(w1, [2, 8]), [x1 + sw, -0.5], [lerp(x1, x0, 0.5), 0], [x0 - 2 + sw, -0.5], add(w0, [-2.5, 8])], GW, { i: 3, fn: (x, y, e) => (e < 0 ? GW[1] : undefined) });
    k.line(add(w0, [0.5, 2]), [x0 + 3 + sw, -1], GW[2]); k.line(add(w1, [-0.5, 3]), [x1 - 2 + sw, -1], GW[4]);
    k.tube([w0, w1], [1.4, 1.4], GOLD, { i: 3 });
  },
  mid: (k, g) => { const a = g.at(16.5, -2), b = g.at(15.5, 3.5); k.line(a, b, GOLD[3]); k.px(vlerp(a, b, 0.6), GOLD[4]); k.dot(add(vlerp(a, b, 0.7), [0, 1.2]), E.comb[3], 1, 2); },
  head: (k, g, p) => {
    const L = loc(g.head, (p.ha || 0) - 4);
    horn(k, L(-0.5, -4.5), -130, -70, 5, 1.6, HR, 2);
    k.ball(L(0, -1.5), 3.8, 4.2, HR, { i: 2 });
    k.poly([L(-0.5, -4), L(2.5, -4.2), L(3.6, -2), L(4.3, -0.2), L(3.6, 0.3), L(3.8, 1.3), L(3.2, 2.6), L(1, 3.4), L(-1, 2)], SK, { i: 3 });
    k.ball(L(-1.2, -3), 3.6, 2.6, HR, { i: 2, hi: true, cut: (u, v) => u > 0.5 && v > 0 });
    k.px(L(3.4, 1.4), E.comb[p.kiss ? 4 : 3]); k.px(L(3.4, 1), E.comb[2]);
    k.line(L(1.8, -1.6), L(3, -1.6), HR[0]); k.px(L(2.6, -1), GOLD[4]);
    k.dot(L(-0.5, 0.5), GOLD[3], 1, 2);
    horn(k, L(-1, -4.8), -120, -80, 6, 2, HR, 3);
  },
  hand: (k, el, h, far) => { k.ball(h, 1.4, 1.2, SK, { i: far ? 2 : 3 }); k.px(add(h, unit(el, h), 1.6), SK[far ? 2 : 3]); },
  near: (k, g, p) => { const w = vlerp(g.armN.el, g.armN.hand, 0.85); k.px(w, GOLD[4]); k.mark('fire', add(g.armN.hand, [2, -1])); },
};
const tpBase = { hip: [0, 25], lean: -2, curl: 2, an: [10, 20], af: [-6, 30], fn: [2, 0, 0], ff: [-3, 0, 0], tr: 2 };

// ------------------------------------------------------------------------------------------------ Fire Fiend
// Charred black to the waist with the fire showing through the cracks, and below the waist nothing but fire; a crown of
// flame for hair and a lash of fire in its fist. It cracks the whip at him from twice a sword's length, or lets a
// burning wisp drift after him.
function whip(k, h, p) {
  const a = add(h, p.w1 || [3, 6]), b = add(h, p.w2 || [-1, 13]), pts = bez(h, a, b, 8);
  chain(k, pts, 2.6, 1, HF, { fn: (s, u) => HF[clamp(4 - Math.floor(u / 18) - (Math.abs(s) > 0.5 ? 1 : 0), 2, 5)] });
  k.dot(b, HF[5], 2, 2);
  if (p.crack) { k.glow(b, 6, HF[4], 0.6); for (const d of [-60, 0, 60]) k.line(add(b, ray(d), 2), add(b, ray(d), 5), WHITE); }
}
const FIEND = {
  d: { T: 16, UA: 8.5, FA: 8, TH: 10, SH: 10, ANK: 2, NK: 3, shD: 2.5, shN: -0.5, shF: 2 },
  tw: [8, 8.5, 12], aw: [4, 3.4, 3], lw: [5, 4, 3],
  R: { body: AR, arm: AR, skin: AR, hand: AR }, sep: AR[0], legs: false,
  torsoFn: (s, u, t, x, y) => (hash(x >> 1, y >> 1, 9) > 0.86 ? HF[3] : undefined),
  lower: (k, g, p) => { const ph = p.ph || 0, w = g.at(0, 0); for (let j = 0; j < 5; j++) { const x = -5 + j * 2.6 + Math.sin((ph + j * 0.3) * 6.28) * 1.2; tongue(k, add(w, [x, -2]), 92 + (j - 2) * 6 + Math.sin((ph + j * 0.2) * 6.28) * 8, 18 + (j % 2) * 3 - Math.abs(j - 2) * 2, 5 - Math.abs(j - 2) * 0.6); } k.glow(add(w, [0, 12]), 10, HF[2], 0.4); },
  head: (k, g, p) => {
    const L = loc(g.head, (p.ha || 0) + (p.lean || 0) * 0.4), ph = p.ph || 0;
    for (let j = 0; j < 3; j++) tongue(k, L(-2 + j * 2, -3.5), -110 + j * 12 + Math.sin((ph + j * 0.33) * 6.28) * 10, 7 + j % 2 * 2, 3);
    k.ball(L(0.5, -1), 4.2, 4.4, AR, { i: 3, hi: true });
    k.poly([L(1, -2.6), L(5, -1.4), L(4.6, 1.8), L(1.5, 3)], AR, { i: 3 });
    horn(k, L(-0.5, -3.5), -40, -70, 6, 2, HORN, 3);
    k.line(L(2, 1.4), L(4.6, 1.2), p.jaw ? HF[5] : HF[3]); eyes(k, L(3, -1.2), HF[5]);
  },
  hand: (k, el, h, far) => fist(k, el, h, far, AR, 2),
  near: (k, g, p) => { if (p.cast) { k.glow(add(g.armN.hand, [0, -4]), 4 + p.cast * 2, HF[3], 0.5); k.ball(add(g.armN.hand, [0, -4]), 1.5 + p.cast, 1.5 + p.cast, HF, { i: 4, hi: true }); } whip(k, g.armN.hand, p); k.mark('fire', add(g.armN.hand, [0, -4])); },
};
const ffBase = { hip: [0, 22], lean: 8, curl: 4, an: [30, 40], af: [20, 50], w1: [3, 6], w2: [-1, 14] };

// ------------------------------------------------------------------------------------------------ the small ones
// a goblin's head: long ears laid back, big eyes, a hooked nose and a grin full of teeth. o.goggles, o.horns, o.R
function gobHead(k, q, deg, R, o = {}) {
  const L = loc(q, deg);
  if (o.horns) horn(k, L(-1, -3.5), -100, -60, 5, 1.6, HORN, 2);
  k.poly([L(-1.5, -2), L(-10, -5.5 + (o.ear || 0)), L(-8.5, -3.5 + (o.ear || 0)), L(-2, 1)], R, { i: 2, fn: (x, y, e) => (e === 0 ? R[1] : undefined) });
  k.ball(L(0, -0.5), 4.4, 4, R, { a: deg, i: 3, hi: true });
  k.poly([L(1, -2), L(6, -0.8), L(4.2, 1), L(1.5, 1)], R, { i: 3 }); k.px(L(5.5, -0.5), R[4]);
  if (o.mo) { k.poly([L(0.5, 1.6), L(4.6, 1.4), L(4, 3.8), L(1, 3.8)], E.ink, { i: 1, rim: false }); for (const x of [1.4, 2.6, 3.8]) k.px(L(x, 1.8), HORN[4]); }
  else { k.line(L(0.5, 2), L(4.5, 1.6), E.ink[1]); for (const x of [1.5, 3.2]) k.px(L(x, 1.6), HORN[4]); }
  if (o.goggles) { k.ball(L(2.4, -1.6), 2.2, 2, GOLD, { i: 2 }); k.dot(L(2.6, -1.6), GLASS[o.goggles > 1 ? 5 : 4], 2, 2); k.line(L(0.5, -2), L(-3.5, -1.5), LEATH[2]); }
  else if (o.bright) { k.dot(L(2.5, -1.6), R[1], 5, 4); k.dot(L(2.5, -1.6), o.eye ?? GOLD[4], 3, 2); k.px(L(3.5, -1.6), VOID); }
  else { k.dot(L(2.5, -1.6), o.eye ?? GOLD[4], 3, 2); k.px(L(3, -1.6), VOID); }
  if (o.horns) horn(k, L(0.5, -3.6), -95, -55, 5, 1.8, HORN, 3);
}
// a rim of light along the edges of the drawn figure that face the one light (above and in front), in the brightest tone
// of whatever it falls on: it lifts a small dark thing off a dark wall
function rimLit(k, ramps) {
  k.part(() => { const I = k.F.img, A = (x, y) => I.a(x, y) > 0;
    for (let y = 1; y < I.h; y++) for (let x = 0; x < I.w - 1; x++) {
      if (!A(x, y) || !(!A(x, y - 1) || (!A(x + 1, y) && !A(x + 1, y - 1)))) continue;
      const c = I.get(x, y), R = ramps.find((r) => r.includes(c)); if (R) k.L.px(x, y, R[R.length - 1]);
    } });
}
// Gremlin: knee-high, olive, all ears and grin, a leather jerkin stuffed with stolen tools. It scampers about and throws
// spanners
const GREM = {
  d: { T: 9, UA: 5, FA: 5, TH: 5.5, SH: 6, ANK: 1.5, NK: 2, shD: 1.5, shN: -0.5, shF: 1.2 },
  tw: [6, 6.5, 7], aw: [2.4, 2, 1.8], lw: [3, 2.6, 2],
  R: { body: LEATH, arm: E.grem, leg: E.grem, skin: E.grem }, sep: E.grem[0],
  lower: (k, g) => { k.tube([g.at(1, -3.5), g.at(1, 3.5)], [1.6, 1.6], LEATH, { i: 4 }); k.px(g.at(1, 2), IRN[4]); k.line(g.at(0.5, 3), g.at(-2.5, 4), IRN[3]); },
  head: (k, g, p) => gobHead(k, add(g.head, [1, -1]), (p.ha || 0) + (p.lean || 0) * 0.4, E.grem, { mo: p.mo, ear: p.ear, bright: true, eye: HF[5] }),
  hand: (k, el, h, far) => k.ball(h, 1.3, 1.2, E.grem, { i: far ? 2 : 3 }),
  foot: (k, a, pitch, far) => k.poly([add(a, [-1.5, -0.6]), add(a, [3, 0]), add(a, [3, 1.5]), add(a, [-1.5, 1.5])], E.grem, { i: far ? 1 : 2 }),
  near: (k, g, p) => { if (p.sp) spanner(k, g.armN.hand, p.sp); k.mark('fire', g.armN.hand); },
};
function spanner(k, c, a) { const u = ray(a), n = perp(u); k.shaft(add(c, u, -4), add(c, u, 3), IRN, { w: 1.6, i: 4 }); const h = add(c, u, 4.4); k.poly([add(h, n, -2.4), add(add(h, u, 2.4), n, -2.4), add(add(h, u, 2), n, -0.8), add(h, n, -0.6), add(h, n, 0.6), add(add(h, u, 2), n, 0.8), add(add(h, u, 2.4), n, 2.4), add(h, n, 2.4)], IRN, { i: 4 }); k.ball(add(c, u, -4.6), 1.2, 1.2, IRN, { i: 3 }); }
const grBase = { hip: [0, 9], lean: 20, curl: 6, an: [20, 40], af: [10, 40], fn: [2.5, 0, 0], ff: [-2.5, 0, 0] };

// Homunculus: a vat-grown thing, pink and hairless with a head too big for it, stitched across the crown; it carries a
// shard of the jar it came out of and stabs, quick as a rat
const HOM = E.homun;
const HOMUN = {
  d: { T: 10, UA: 5, FA: 5, TH: 6, SH: 6.5, ANK: 1.5, NK: 1.5, shD: 1.5, shN: -0.5, shF: 1.2 },
  tw: [7, 7, 7.5], aw: [2.4, 2, 1.8], lw: [3.4, 2.8, 2.2],
  R: { body: HOM, arm: HOM, leg: HOM, skin: HOM }, sep: HOM[0],
  head: (k, g, p) => { const L = loc(add(g.head, [1, -3]), (p.ha || 0) + (p.lean || 0) * 0.3);
    k.ball(L(0, -1), 6.2, 6.4, HOM, { i: 3, hi: true }); k.poly([L(2, 2), L(6.2, 2.5), L(5.5, 5), L(1.5, 5.4)], HOM, { i: 3 });
    for (let j = 0; j < 5; j++) { const a = L(-4.5 + j * 2.2, -6.6 + Math.abs(j - 2) * 0.8); k.px(a, ZOMBIE.rot[1]); k.px(add(a, [0, 1]), ZOMBIE.rot[0]); }
    k.line(L(-5, -4.5), L(4, -7), ZOMBIE.rot[1]);
    k.dot(L(3.6, 0), VOID, 2, 2); k.px(L(3.4, -0.5), HOM[5]);
    if (p.mo) { k.poly([L(2.5, 3.2), L(5.6, 3.4), L(5, 5), L(3, 5)], E.ink, { i: 1, rim: false }); k.px(L(3.5, 3.4), HORN[4]); k.px(L(4.6, 3.4), HORN[4]); } else k.line(L(2.6, 3.6), L(5.4, 3.8), HOM[1]);
    k.line(L(-6, 0), L(-5.5, 2), HOM[2]); },
  hand: (k, el, h, far) => k.ball(h, 1.3, 1.2, HOM, { i: far ? 2 : 3 }),
  foot: (k, a, pitch, far) => k.poly([add(a, [-1.2, -0.6]), add(a, [2.6, 0]), add(a, [2.6, 1.5]), add(a, [-1.2, 1.5])], HOM, { i: far ? 2 : 3 }),
  near: (k, g, p) => { const u = ray(p.ka ?? 10), h = g.armN.hand, t = add(h, u, 7); k.poly([add(h, perp(u), -1.2), t, add(h, perp(u), 1.4), add(h, u, -1)], GLASS, { i: 4, fn: (x, y, e) => (e > 0 ? GLASS[5] : undefined) }); if (p.sm) k.smear([add(t, u, -12), add(t, u, -6), t], [1, 2, 3]); },
};
const hmBase = { hip: [0, 9.5], lean: 14, curl: 4, an: [30, 60], af: [20, 50], ka: -10, fn: [2.5, 0, 0], ff: [-2.5, 0, 0] };

// Retort Imp: a wingless imp gone sooty violet at the bench, in a scorched apron and brass goggles, a great retort of
// bile on its back; it throws flasks of the stuff, they
// break and the stuff in them burns on the floor
function flask(k, c, a, full = true) { const u = ray(a), n = perp(u); k.ball(c, 2.6, 2.6, GLASS, { i: 3, fn: (uu, v, t) => ((uu * u[0] + v * u[1]) > -0.1 && full ? band(E.bile, t, 3) : undefined) }); k.shaft(add(c, u, -2), add(c, u, -4.8), GLASS, { w: 1.6, i: 4 }); k.px(add(c, u, -5.2), WOOD[3]); k.px(add(add(c, u, 1), n, -1), WHITE); }
const WOOD = ENV.wood, SOOT = E.hell;
// the great retort it carries on its back: a round glass belly half full of bile, a long neck up past its ear, a cork
function retort(k, c, a) {
  const u = ray(a), n = perp(u), top = add(c, u, 10.5);
  k.tube([add(c, u, 4), top], [3.4, 2.6], GLASS, { i: 4 }); k.dot(add(top, u, 1), WOOD[3], 3, 2);
  k.ball(c, 5.6, 5.6, GLASS, { i: 3, hi: true, fn: (uu, v, t) => (v > 0.3 ? band(E.bile, t, E.bile.length - 2) : v > 0.05 ? E.bile[E.bile.length - 1] : undefined) });
  k.dot(add(c, [2, -3]), WHITE, 2, 2);
}
const RETORT = {
  d: { T: 9.5, UA: 5, FA: 5, TH: 6, SH: 6.5, ANK: 1.5, NK: 2, shD: 1.5, shN: -0.5, shF: 1.2 },
  tw: [6.4, 6.4, 7.4], aw: [2.4, 2, 1.8], lw: [3.2, 2.6, 2.1],
  R: { body: SOOT, arm: SOOT, leg: SOOT, skin: SOOT }, sep: SOOT[0],
  back: (k, g, p) => { const b = g.at(6.5, -7.5); retort(k, b, -112 + (p.lean || 0) * 0.5); },
  lower: (k, g) => { const a = g.at(9, 1.5), b = g.at(-3, 4); k.poly([add(a, [-1, 0]), add(a, [3.2, 0]), add(b, [3.4, 0]), add(b, [-1.5, 0])], LEATH, { i: 3 }); k.dot(vlerp(a, b, 0.6), HF[2], 2, 1); },
  head: (k, g, p) => gobHead(k, add(g.head, [1, -1]), (p.ha || 0) + (p.lean || 0) * 0.4, SOOT, { goggles: p.gg ?? 1, horns: true, mo: p.mo, ear: 2 }),
  hand: (k, el, h, far) => k.ball(h, 1.3, 1.2, SOOT, { i: far ? 2 : 3 }),
  foot: (k, a, pitch, far) => hoof(k, add(a, [0, 0.4]), far, E.hound),
  near: (k, g, p) => { if (p.fl) flask(k, add(g.armN.hand, [0, -2]), p.fl); k.mark('fire', add(g.armN.hand, [0, -2])); },
};
const rtBase = { hip: [0, 10], lean: 12, curl: 4, an: [20, 40], af: [10, 40], fn: [2.5, 0, 0], ff: [-2.5, 0, 0] };

// ------------------------------------------------------------------------------------------------ Hellhound
// A black hound with its hackles on fire, eyes like coals and a spiked collar; it runs him down, crouches and springs
// for the throat
function houndHead(k, q, deg, p) {
  const L = loc(q, deg), R = E.hound, J = loc(L(0, 1), deg + (p.jaw || 0));
  k.poly([L(-2.5, -2.5), L(-6, -8), L(-0.5, -3.6)], R, { i: 3 });
  k.poly([J(-1, -0.5), J(8, 0.2), J(7.2, 1.8), J(0, 2.2)], R, { i: 2 });
  if ((p.jaw || 0) > 6) { k.poly([L(0, 0.8), L(8.5, 0.6), J(7.5, -0.2), J(0, 0.4)], HF, { i: 2, rim: false }); k.px(L(7.5, 1), HORN[4]); k.px(J(6.5, -0.6), HORN[4]); }
  k.ball(L(0, -1), 4.2, 3.6, R, { a: deg, i: 3, hi: true });
  k.poly([L(0.5, -3), L(5, -2), L(8.8, -0.6), L(8.8, 0.8), L(0.5, 1.2)], R, { i: 3 });
  k.dot(L(8.6, -0.3), E.ink[0], 2, 1); k.line(L(2, -2.8), L(4.5, -2.2), R[4]);
  eyes(k, L(3, -1.6), HF[5]);
  k.mark('mouth', L(9, 1));
}
const HOUND = {
  d: { BL: 17, BT: 8, BS: 8, FT: 8, FS: 7.5, NK: 7, side: 2.5, TL: [5, 5, 5, 4], ANK: 1 },
  bw: [8.5, 8, 11.5], lw: [3.6, 2.8, 2.2], nw: [8, 6], tw: [3.4, 1], R: { body: E.hound, leg: E.hound, tail: E.hound, claw: HORN }, sep: E.hound[0],
  back: (k, g, p) => { const ph = p.ph || 0; for (let j = 0; j < 6; j++) { const b = add(vlerp(add(g.sh, g.fw, 2), add(g.hip, g.fw, -1), j / 5), g.up, 4); tongue(k, b, -130 - (p.tilt || 0) + Math.sin((ph + j * 0.25) * 6.28) * 12, 6 + (j < 2 ? 3 : 0) - j * 0.4 + (p.flare || 0) * 3, 3.6); }
    const nb = vlerp(g.sh, g.head, 0.4); for (let j = 0; j < 3; j++) tongue(k, add(nb, [j * 1.6 - 1, -2]), -120 + Math.sin((ph + j * 0.4) * 6.28) * 14, 7 + (p.flare || 0) * 3, 3.4);
    const t = g.tail[g.tail.length - 1]; tongue(k, t, -150 + Math.sin(ph * 6.28) * 20, 5, 2.6); },
  head: (k, g, p) => { const c = vlerp(g.sh, g.head, 0.65); k.tube([add(c, [-1, -2.5]), add(c, [1, 3])], [2.4, 2.4], IRN, { i: 2 }); for (const d of [-2, 0.5, 3]) k.px(add(c, [d * 0.3 - 1.4, d]), HORN[4]); houndHead(k, g.head, -((p.tilt || 0) + (p.neck ?? 10)) * 0.55 + (p.ha || 0), p); },
  foot: (k, a, far) => { const s = far ? -1 : 0; k.poly([add(a, [-1.5, -0.5]), add(a, [3, 0.4]), add(a, [3, 1.6]), add(a, [-1.5, 1.6])], E.hound, { i: 2 + s }); k.px(add(a, [3.5, 1.4]), HORN[3 + s]); },
};
const hhBase = { hip: [0, 15], tilt: 2, neck: 16, tail: [10, 10, 8, 6], nb: [-1, 0], fb: [-3, 0], nf: [18, 0], ff: [16, 0] };

// ------------------------------------------------------------------------------------------------ Bile Demon
// A sack of a demon, green-yellow and huge in the belly, tusks in a slack mouth; it rears back and throws up a gout of
// bile that falls in an arc, and bumps with the belly
const BL = E.bile;
const BILE = {
  d: { T: 16, UA: 8, FA: 8, TH: 8, SH: 8.5, ANK: 2, NK: 1.5, shD: 3.5, shN: -1.5, shF: 3 },
  tw: [15, 16, 16], aw: [5.4, 4.6, 4], lw: [7, 6, 5],
  R: { body: BL, arm: BL, leg: BL, skin: BL, hand: BL }, sep: BL[0],
  torso: (k, g, p) => { k.tube([g.at(-1, -1), g.at(8, -1.5), g.at(16.5, 0)], [15, 16, 16], BL, { i: 2, hi: true }); k.ball(g.at(6.5 + (p.bel || 0) * 0.5, 4.5 + (p.bel || 0)), 10 + (p.bel || 0) * 0.8, 9.5, E.toadB, { i: 2, hi: true, fn: (u, v, t) => (u < -0.45 ? band(BL, t, 2) : undefined) }); k.line(g.at(9, 8.5), g.at(5, 9.5), E.toadB[1]); },
  head: (k, g, p) => { const L = loc(add(g.head, [1, 0]), (p.ha || 0) + (p.lean || 0) * 0.4);
    horn(k, L(-1, -3.5), -120, -40, 4, 2, HORN, 2);
    k.ball(L(0.5, -0.5), 4.6, 4, BL, { i: 3, hi: true });
    const jaw = p.jaw || 0; k.poly([L(0.5, 1), L(6.5, 1 + jaw * 0.04), L(6, 3.5 + jaw * 0.1), L(1, 4 + jaw * 0.08)], jaw > 6 ? E.ink : BL, { i: jaw > 6 ? 1 : 2 });
    if (jaw > 6) { k.glow(L(5, 2.6), 3, E.gaze[2], 0.6); }
    k.tube([L(2.5, 2.5), L(3.2, 0)], [1.4, 0.6], HORN, { i: 3 }); k.tube([L(5.5, 2.4), L(6.2, 0.4)], [1.2, 0.5], HORN, { i: 4 });
    k.dot(L(3, -1.6), E.gaze[3], 2, 1);
    horn(k, L(0.5, -3.8), -110, -40, 4.5, 2.2, HORN, 3);
    k.mark('fire', L(7, 2.5)); },
  hand: (k, el, h, far) => fist(k, el, h, far, BL, 2.6),
  foot: (k, a, pitch, far) => k.poly([add(a, [-2.5, -0.5]), add(a, [4, 0]), add(a, [4.5, 1.6]), add(a, [-2.5, 1.6])], BL, { i: far ? 1 : 2 }),
};
const bdBase = { hip: [0, 17], lean: -4, curl: 0, an: [10, 40], af: [0, 40], fn: [5, 0, 0], ff: [-5, 0, 0] };

// ------------------------------------------------------------------------------------------------ Gargoyle
// Stone, crouched on its haunches with its wings folded, until he comes past. Then the eyes catch light, the dust comes
// off it, and it is in the air and dropping on him
const GA = E.gargo;
const GARG = {
  d: { T: 13, UA: 7, FA: 7, TH: 7.5, SH: 8, ANK: 2, NK: 2.5, shD: 2, shN: -0.5, shF: 1.6 },
  tw: [8.5, 8.5, 11], aw: [3.6, 3, 2.6], lw: [4.6, 3.8, 3],
  R: { body: GA, arm: GA, leg: GA, skin: GA, hand: GA }, sep: GA[0],
  torsoFn: (s, u, t, x, y) => (hash(x >> 1, y >> 1, 4) > 0.9 ? band(GA, t, 1) : undefined),
  back: (k, g, p) => { const w = g.at(15, -3); wing(k, add(w, [1, -1]), (p.wa ?? 160) + 8, (p.ch ?? 0.4) * 0.9, GA, { kind: 'membrane', R2: GA, span: [8, 11], depth: 10, side: trail((p.wa ?? 160) + 8), far: true });
    const tp = bez(g.at(0, -3), add(g.at(0, -3), [-8, 4]), add(g.at(0, -3), [-14, -2 + (p.tl || 0)]), 4); chain(k, tp, 3, 1.2, GA, {}); const t = tp[4], u = unit(tp[3], t), n = perp(u); k.poly([add(t, n, -2), add(t, u, 3), add(t, n, 2)], GA, { i: 3 }); },
  head: (k, g, p) => { const L = loc(g.head, (p.ha || 0) + (p.lean || 0) * 0.4 - 6);
    horn(k, L(-1, -3.5), -140, 40, 7, 2.4, GA, 3);
    k.ball(L(0, -0.5), 4, 3.8, GA, { i: 3, hi: true });
    k.poly([L(-1.5, -1.5), L(-6, -5), L(-2, 0.5)], GA, { i: 2 });
    k.poly([L(1, -2.5), L(6, -1), L(6.4, 1.2), L(4.5, 2.5), L(1, 2.8)], GA, { i: 3 });
    k.line(L(2, 1.4), L(6, 0.8), GA[0]); k.px(L(3, 1.8), HORN[4]); k.px(L(5, 1.4), HORN[4]);
    if (p.awake) eyes(k, L(3, -1.6), HF[p.awake > 1 ? 5 : 4]); else k.dot(L(3, -1.6), GA[1], 2, 1);
    horn(k, L(0, -3.8), -130, 40, 8, 2.8, GA, 4); },
  hand: (k, el, h, far) => { k.ball(h, 1.8, 1.6, GA, { i: far ? 2 : 3 }); const u = unit(el, h); for (const d of [-1, 0.5]) k.px(add(add(h, u, 2.2), perp(u), d), HORN[far ? 2 : 3]); },
  foot: (k, a, pitch, far) => { k.poly([add(a, [-1.6, -1]), add(a, [3.5, -0.4]), add(a, [4, 1.6]), add(a, [-1.6, 1.6])], GA, { i: far ? 1 : 2 }); k.px(add(a, [4.4, 1.4]), HORN[far ? 2 : 3]); },
  front: (k, g, p) => { wing(k, g.at(15, -2), p.wa ?? 160, p.ch ?? 0.4, GA, { kind: 'membrane', R2: GA, span: [9, 12], depth: 11, side: trail(p.wa ?? 160) }); if (p.dust) for (let j = 0; j < 8; j++) k.px([((j * 11) % 26) - 13, -4 - ((j * 7) % 30)], GA[4 - (j % 2)]); },
};
const gaBase = { hip: [0, 9], lean: 30, curl: 14, an: [40, 30], af: [30, 30], fn: [6, 0, 0], ff: [-5, 0, 0], wa: 160, ch: 0.4 };

// ------------------------------------------------------------------------------------------------ Chain Fiend
// Long and grey as a hanged man, an iron cage locked over its head, chains wound round it and a hooked chain in its
// fist: swung over in a great arc, or swept low along the floor
const CF = E.drown;
// a chain link: every other one face-on (an open ring, its hole dark) and edge-on (a bright bar), so the chain reads as
// links and not as a smear of dots against his skin
const link = (k, q, j) => { if (j % 2) { k.dot(q, IRN[4], 3, 3); k.px(q, IRN[0]); } else k.dot(q, IRN[5], 2, 1); };
function hookChain(k, h, p) {
  const ca = p.ca ?? 95, cl = p.cl ?? 26, cb = p.cb ?? 30, end = add(h, ray(ca), cl), m = add(add(h, ray(ca - cb), cl * 0.55), [0, p.sag || 0]), pts = bez(h, m, end, 12);
  pts.forEach((q, j) => { if (j) link(k, q, j); });
  const u = unit(pts[11], end), n = perp(u); k.tube([end, add(end, u, 3), add(add(end, u, 4.5), n, 3), add(add(end, u, 2.5), n, 5)], [2, 1.8, 1.4, 0.8], IRN, { i: 4 });
  if (p.sm) k.smear(p.sm, [1, 2.5, 4]);
}
const CHAINF = {
  d: { T: 23, UA: 12.5, FA: 12.5, TH: 16.5, SH: 17, ANK: 2.5, NK: 4, shD: 3, shN: -0.5, shF: 2.2 },
  tw: [9, 8, 12.5], aw: [4, 3.2, 2.8], lw: [5.2, 4, 3],
  R: { body: CF, arm: CF, leg: CF, skin: CF }, sep: CF[0],
  lower: (k, g, p) => { const f = g.at(0.5, 0); k.poly([add(f, [-4, -1]), add(f, [4, -1]), add(f, [3 + (p.sw || 0), 8]), add(f, [0, 6]), add(f, [-3.5 + (p.sw || 0), 9])], ZOMBIE.rag, { i: 2 }); },
  mid: (k, g) => { for (const [a, b] of [[[2, -4], [9, 4]], [[8, -4], [15, 4]], [[13, -3.5], [17, 3.5]]]) { const A = g.at(...a), B = g.at(...b); for (let j = 0; j <= 4; j++) link(k, vlerp(A, B, j / 4), j); } },
  head: (k, g, p) => { const L = loc(g.head, (p.ha || 0) + (p.lean || 0) * 0.4);
    k.ball(L(0, -0.5), 3.8, 4.4, CF, { i: 3, hi: true }); k.poly([L(1, -1.5), L(4.6, 0), L(4, 3.2), L(1, 3.6)], CF, { i: 3 });
    k.dot(L(2.6, -0.6), E.ink[0], 2, 2); k.px(L(3, -0.6), HF[4]); k.line(L(1.5, 2.4), L(4, 2.2), E.ink[1]);
    for (const x of [-3.5, -1, 1.5, 4]) k.line(L(x, -5.5), L(x + 0.6, 4), IRN[x > 0 ? 4 : 3]); k.line(L(-4, -5.6), L(4.5, -5.4), IRN[4]); k.line(L(-4, 1), L(5, 1), IRN[3]); k.dot(L(0, -6.4), IRN[4], 2, 1); },
  hand: (k, el, h, far) => k.ball(h, 1.6, 1.5, CF, { i: far ? 2 : 3 }),
  near: (k, g, p) => hookChain(k, g.armN.hand, p),
};
const cfBase = { hip: [0, 34], lean: 6, curl: 6, an: [10, 20], af: [-4, 20], fn: [4, 0, 0], ff: [-4, 0, 0], ca: 95, cl: 24, cb: 30, sag: 0 };

// ------------------------------------------------------------------------------------------------ missiles
const waveShot = (k, a, f) => { const h = [14, 22, 24, 18][f]; for (let j = 0; j < 4; j++) { const x = -6 + j * 3.4, l = h * (0.55 + 0.45 * Math.sin(((j + 1) / 5) * Math.PI)) * (j === 3 ? 0.8 : 1); tongue(k, [x, 0], -80 + (f % 2) * 6 - j * 3, l, 5 - Math.abs(j - 1.5)); } k.glow([0, -2], 8, HF[2], 0.5); };
const quakeShot = (k, a, f) => { const h = [9, 18, 15, 8][f]; for (let j = 0; j < 5; j++) { const x = -10 + j * 5, y = -h * Math.sin(((j + 0.5) / 5) * Math.PI) - ((j + f) % 2); k.poly([[x - 3, 0], [x - 1.5, y], [x + 2, y - 1.5], [x + 3, 0]], E.brute, { i: 3 + ((j + f) % 2) }); } k.glow([0, -4], 12, E.basil[3], 0.45); for (let j = 0; j < 3; j++) k.px([-6 + j * 6, -h - 4 - f * 2], E.brute[4]); };
const charmShot = (k, a, f) => { const s = 1 + (f % 2) * 0.15, c = [0, 0]; k.glow(c, 7, SK[4], 0.35); k.ball(add(c, [-1.8 * s, -1.2]), 2.2 * s, 2.2 * s, GW, { i: 4, hi: true }); k.ball(add(c, [1.8 * s, -1.2]), 2.2 * s, 2.2 * s, GW, { i: 4, hi: true }); k.poly([add(c, [-3.8 * s, -0.6]), add(c, [3.8 * s, -0.6]), add(c, [0, 4 * s])], GW, { i: 4 }); k.px(add(c, [-2, -2]), SK[5]); for (let j = 0; j < 2; j++) k.px([-5 - j * 2 - f, 2 + ((f + j) % 2) * 2], SK[4 - j]); };
const wispShot = (k, a, f) => { k.glow([0, 0], 6, HF[2], 0.5); k.ball([0, 0], 3, 3.4, HF, { i: 4, hi: true }); tongue(k, [0, -2], -90 + (f - 1) * 15, 6, 3); k.dot([1, -0.5], E.ink[0], 1, 1); k.dot([-1, -0.5], E.ink[0], 1, 1); };
const bileShot = (k, a, f) => { k.ball([0, 0], 4.2 - (f === 1 ? 0.6 : 0), 4.2 + (f === 1 ? 0.6 : 0), E.gaze, { i: 2, hi: true }); k.ball([-3 + f, 3], 2, 1.8, E.gaze, { i: 1 }); k.ball([3 - f, -3], 1.4, 1.4, BL, { i: 3 }); k.px([2, -2], E.gaze[4]); };
const spillShot = (k, a, f) => { const w = [6, 10, 12, 13, 13, 12, 9, 6][f]; k.ball([0, -1], w, 1.8, E.bile, { i: 3 }); if (f >= 1 && f <= 6) for (let j = 0; j < 4; j++) tongue(k, [-w * 0.7 + j * w * 0.46, -1.5], -90 + ((j + f) % 3 - 1) * 10, 4 + ((j * 3 + f) % 4) * 1.6, 3, HF); };

// ------------------------------------------------------------------------------------------------ the kinds
export const KINDS = {
  imp: {
    name: 'Imp', cell: [72, 64, 36, 50], base: { y: 13, wa: -100, ch: 0.8 }, draw: impDraw,
    anims() {
      const flap = (d, o = {}) => [fr(d + 1, { wa: -95, ch: 0.85, y: 12.5, tl: 0, ...o }), fr(d, { wa: -165, ch: 0.45, y: 13.5, tl: 1, ...o }), fr(d + 1, { wa: 125, ch: 0.95, y: 15, tl: 0, ...o }), fr(d, { wa: -170, ch: 0.5, y: 14, tl: -1, ...o })];
      return {
        move: { loop: true, speed: 1, frames: flap(3) },
        idle: { loop: true, frames: flap(5, { an: [20, 60] }) },
        attack: { hit: 6, frames: [...flap(4, { an: [-140, -30], fb: 0.6, mo: 1 }).slice(0, 4), ...flap(3, { an: [-150, -30], fb: 1.6, mo: 1, ha: -8 }).slice(0, 2), fr(3, { wa: 125, ch: 0.95, y: 15, an: [120, -10], ha: 6, mo: 1 }), ...flap(4, { an: [80, 10] }).slice(1, 4)] },
        hurt: { frames: [fr(3, { wa: -120, ch: 0.6, y: 14, ha: -20, mo: 1, an: [140, 30], af: [120, 30] }), fr(6, { wa: 150, ch: 0.7, ha: -8 })] },
        death: { frames: [fr(4, { wa: -110, ch: 0.9, ha: -26, mo: 1, an: [160, 20], af: [140, 20], lg: 1 }), fr(10, { wa: 100, ch: 0.6, y: 11, ha: 20, mo: 1, an: [60, 20], af: [40, 20], lg: -1 }), fr(10, { wa: -150, ch: 0.5, y: 9, ha: 30, lg: -1 }), fr(30, { floor: 1 }), ...fade(fr(5, { floor: 1 }))] },
      };
    },
    shots: { hellball: { angles: HALF, n: 2, dur: 3, cell: [40, 40, 20, 20], draw: ballShot(HF) } },
  },
  hellknight: {
    name: 'Hell Knight', cell: [144, 128, 64, 112], base: hkBase, draw: (k, p) => biped(k, HELLK, pole2(p, 5)),
    anims() {
      const b = hkBase, H = b.hip[1], d = down({ hip: [5, 7], drop: 22, anT: [26, 1], afT: [24, 1], fn: [-17, 0.5, 0], ff: [-19, 0.5, 0] });
      return {
        idle: { loop: true, frames: [fr(16, {}), fr(16, { hip: [0, H - 0.5], glow: 1 }), fr(16, { hip: [0, H - 0.7], anT: [12, 27.5], ha: 3 })] },
        move: walkBiped(b, { stride: 10, lift: 2.5, bob: 1.4, swing: 0, n: 8, dur: 8, extra: (t) => ({ anT: [12, 28 - Math.abs(Math.cos(t * 6.28)) * 1.2], sw: 2 * Math.sin(t * 6.28) }) }),
        attack: { hit: [5, 6], box: [4, -64, 46, 64], frames: [
          fr(8, { anT: [8, 40], wa: -120, lean: 0, ha: -4 }),
          fr(10, { hip: [-2, H + 0.5], anT: [-2, 56], wa: -160, lean: -10, curl: -6, ha: -10, fn: [6, 0, 0], ff: [-8, 0, 0], glow: 1 }),
          fr(8, { hip: [-3, H + 0.6], anT: [-4, 57], wa: -168, lean: -14, curl: -8, ha: -12, fn: [6, 0, 0], ff: [-8, 0, 0], glow: 1 }),
          fr(4, { hip: [-3, H + 0.6], anT: [-4.5, 57], wa: -170, lean: -15, curl: -8, ha: -12, fn: [6, 0, 0], ff: [-8, 0, 0], glow: 1 }),
          fr(3, { hip: [1, H - 1], anT: [8, 54], wa: -60, lean: 6, curl: 4, fn: [10, 0, 0], ff: [-6, 0, 10], sm: [-170, -60], glow: 1 }),
          fr(3, { hip: [4, H - 6], anT: [20, 26], wa: 30, lean: 32, curl: 10, ha: 8, fn: [13, 0, 0], ff: [-6, 0, 20], sm: [-60, 30], glow: 1 }),
          fr(16, { hip: [4, H - 7], anT: [22, 20], wa: 42, lean: 36, curl: 12, ha: 10, fn: [13, 0, 0], ff: [-6, 0, 22] }),
          fr(10, { hip: [2, H - 3], anT: [16, 26], wa: -20, lean: 18, ha: 4, fn: [10, 0, 0], ff: [-5, 0, 0] }),
          fr(8, {}),
        ] },
        hurt: { frames: [fr(3, { lean: -4, ha: -8, hip: [-1, H], glow: 1 }), fr(6, { lean: -2, ha: -4 })] },
        death: { frames: [fr(5, { lean: -8, curl: -4, ha: -12, anT: [6, 36], wa: -120, glow: 1 }), fr(8, { hip: [0, H - 10], lean: 10, curl: 10, ha: 10, an: [20, 20], af: [10, 20], anT: null, drop: 22, fn: [5, 0, 0], ff: [-6, 0, 0] }),
          fr(8, { hip: [-1, 15], lean: 20, curl: 12, ha: 14, an: [20, 20], af: [14, 20], anT: null, drop: 22, fn: [-8, 0, 0], ff: [-11, 0, 0] }), fr(5, { ...d, hip: [4, 9], lean: 70 }), fr(36, d), ...fade(fr(6, d))] },
      };
    },
    shots: { wave: { n: 4, dur: 3, cell: [40, 40, 20, 36], draw: waveShot } },
  },
  hornbrute: {
    name: 'Horned Brute', cell: [128, 112, 56, 98], base: brBase, draw: (k, p) => biped(k, BRUTE, p),
    anims() {
      const b = brBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(14, {}), fr(12, { hip: [0, H - 0.6], lean: 17, puff: 1 }), fr(12, { hip: [0, H - 0.8], lean: 16, puff: 1.6, jaw: 1 }), fr(12, { hip: [0, H - 0.3] })] },
        move: walkBiped(b, { stride: 11, lift: 3, bob: 1.6, swing: 20, n: 8, dur: 7, sway: 0.6, extra: (t) => ({ sw: S(t) * 1.5, ha: 3 * S(t * 2) }) }),
        attack: { hit: 4, frames: [
          fr(8, { an: [120, 20], af: [110, 20], lean: 8, curl: 2, ha: -6 }),
          fr(12, { hip: [-1, H + 1], an: [175, 5], af: [170, 5], lean: -6, curl: -6, ha: -14, jaw: 1, fn: [6, 0, 0], ff: [-6, 0, 0] }),
          fr(6, { hip: [-1.5, H + 1.2], an: [178, 2], af: [172, 2], lean: -8, curl: -8, ha: -16, jaw: 1, fn: [6, 0, 0], ff: [-6, 0, 0] }),
          fr(2, { hip: [2, H - 4], an: [110, -10], af: [105, -10], lean: 30, curl: 14, ha: 0, fn: [8, 0, 0], ff: [-6, 0, 0], sm: [[16, -70], [28, -50], [30, -20]] }),
          fr(16, { hip: [3, H - 9], anT: [24, 1], afT: [21, 1], lean: 52, curl: 18, ha: 10, fn: [9, 0, 0], ff: [-7, 0, 0], jaw: 1 }),
          fr(10, { hip: [2, H - 5], an: [60, 10], af: [50, 10], lean: 34, curl: 12 }),
          fr(8, {}),
        ] },
        rush: { hit: [2, 3, 4, 5], box: [8, -50, 28, 40], frames: [fr(10, { hip: [-2, H - 2], lean: 50, curl: 16, ha: 10, an: [-30, 30], af: [-40, 30], fn: [6, 0, 0], ff: [-8, 0, 0], puff: 2 }), fr(6, { hip: [-2, H - 3], lean: 56, curl: 18, ha: 12, an: [-40, 30], af: [-50, 30], fn: [7, 0, 0], ff: [-9, 0, 0], puff: 1 }),
          ...walkBiped({ ...b, lean: 58, curl: 18 }, { stride: 16, lift: 4, bob: 2, swing: 30, n: 4, dur: 4, extra: () => ({ ha: 14, curl: 18, lean: 58 }) }).frames, fr(12, { hip: [2, H - 2], lean: 20, curl: 6, ha: 0, fn: [8, 0, 0], ff: [-4, 0, 0] })] },
        hurt: { frames: [fr(3, { hip: [-1, H], lean: 6, curl: -4, ha: -12, jaw: 1 }), fr(8, { lean: 12, ha: -4 })] },
        death: { frames: bipedDeath(H, down({ hip: [4, 7], ha: 20, fn: [-15, 0.5, 0], ff: [-17, 0.5, 0], anT: [28, 1], afT: [24, 1] }), { a: { jaw: 1 } }) },
      };
    },
    shots: { quake: { n: 4, dur: 4, cell: [40, 40, 20, 34], draw: quakeShot } },
  },
  temptress: {
    name: 'Temptress', cell: [96, 96, 44, 86], base: tpBase, draw: (k, p) => biped(k, TEMPT, p),
    anims() {
      const b = tpBase, H = b.hip[1], gl = (fs, d) => fs.map((f) => ({ ...f, o: { dissolve: d } }));
      const idle = [fr(14, {}), fr(12, { hip: [0.5, H], ha: 3, hs: 1, sw: 0.5 }), fr(14, { hip: [0.8, H], ha: 4, hs: 1.5, sw: 1, af: [-10, 40] }), fr(12, { hip: [0.3, H], ha: 1, hs: 0.5 })];
      const pose = (o) => fr(4, { an: [150, 30], ha: -4, ...o });
      return {
        idle: { loop: true, frames: idle },
        move: walkBiped(b, { stride: 7, lift: 1, bob: 0.6, swing: 10, n: 8, dur: 7, sway: 0.6, extra: (t) => ({ sw: 1.5 * S(t), hs: 1.5 * S(t), tr: 3 }) }),
        attack: { hit: 3, frames: [fr(8, { an: [150, 40], ha: -4, lean: -4, kiss: 1 }), fr(10, { an: [155, 42], ha: -6, lean: -5, kiss: 1, hs: 1 }), fr(4, { an: [110, 10], ha: 0, lean: 0 }), fr(3, { an: [95, -10], ha: 4, lean: 4, sw: -1 }), fr(14, { an: [92, -12], ha: 4, lean: 4, sw: -1 }), fr(10, { an: [40, 20], ha: 2 }), fr(6, {})] },
        vanish: { frames: gl([pose({}), pose({}), pose({ hs: 1 }), pose({ hs: 2 })], 0).map((f, i) => ({ ...f, o: { dissolve: [0.2, 0.45, 0.7, 0.9][i] } })) },
        appear: { frames: [0.8, 0.55, 0.3].map((d) => ({ ...fr(4, { an: [40, 30], hs: 1 }), o: { dissolve: d } })) },
        hurt: { frames: [fr(3, { hip: [-1, H], lean: -10, curl: -6, ha: -14, an: [60, 40], af: [40, 40], hs: 2 }), fr(8, { lean: -4, ha: -6, hs: 1 })] },
        death: { frames: [fr(6, { hip: [-1, H], lean: -12, curl: -8, ha: -20, an: [160, 20], af: [140, 20], hs: 3 }), fr(8, { hip: [0, 16], lean: 10, curl: 10, ha: 10, an: [40, 20], af: [30, 20], fn: [3, 0, 0], ff: [-3, 0, 0], tr: 6 }),
          fr(8, { hip: [0, 9], lean: 30, curl: 16, ha: 20, an: [70, 10], af: [60, 10], fn: [-4, 0, 0], ff: [-6, 0, 0], tr: 8 }), ...[0.2, 0.4, 0.6, 0.8].map((d) => ({ ...fr(6, { hip: [0, 8], lean: 34, curl: 18, ha: 24, an: [70, 10], af: [60, 10], fn: [-4, 0, 0], ff: [-6, 0, 0], tr: 8 }), o: { dissolve: d } }))] },
      };
    },
    shots: { charm: { n: 4, dur: 5, cell: [24, 24, 12, 12], draw: charmShot } },
  },
  firefiend: {
    name: 'Fire Fiend', cell: [176, 96, 72, 82], base: ffBase, draw: (k, p) => biped(k, FIEND, p),
    anims() {
      const b = ffBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: cycle(4, 6, (t) => ({ ph: t, hip: [0, H + S(t) * 0.8], w2: [-1 + S(t), 14] })) },
        move: { loop: true, speed: 0.7, frames: cycle(6, 5, (t) => ({ ph: t, hip: [0, H + S(t) * 1], lean: 14, w1: [1, 5], w2: [-6, 12] })) },
        attack: { hit: [3, 4], box: [10, -40, 72, 14], frames: [
          fr(6, { ph: 0.1, an: [60, 30], w1: [6, 2], w2: [4, 12] }),
          fr(8, { ph: 0.3, an: [-150, -20], lean: -4, ha: -8, w1: [-10, 2], w2: [-22, 12] }),
          fr(8, { ph: 0.5, an: [-160, -20], lean: -6, ha: -10, w1: [-12, 0], w2: [-26, 10], jaw: 1 }),
          fr(3, { ph: 0.7, an: [110, -20], lean: 12, ha: 4, w1: [30, -4], w2: [66, 6], crack: 1, jaw: 1 }),
          fr(4, { ph: 0.9, an: [95, -10], lean: 14, ha: 4, w1: [30, 2], w2: [60, 16] }),
          fr(8, { ph: 0.1, an: [70, 10], lean: 10, w1: [18, 8], w2: [30, 22] }),
          fr(8, { ph: 0.3, an: [40, 30], w1: [6, 8], w2: [6, 18] }),
        ] },
        cast: { hit: 3, frames: [fr(6, { ph: 0, an: [150, 20], cast: 0.6, ha: -8 }), fr(8, { ph: 0.25, an: [165, 10], cast: 1.2, ha: -12, jaw: 1 }), fr(8, { ph: 0.5, an: [168, 10], cast: 1.8, ha: -12, jaw: 1 }), fr(4, { ph: 0.75, an: [110, -10], cast: 0.4, ha: 2 }), fr(10, { ph: 0, an: [60, 20] }), fr(6, {})] },
        hurt: { frames: [fr(3, { ph: 0.5, lean: -8, ha: -14, jaw: 1, an: [100, 40] }), fr(8, { ph: 0.8, lean: 0, ha: -6 })] },
        death: { frames: [fr(5, { ph: 0.2, lean: -10, ha: -20, jaw: 1, an: [150, 20], af: [130, 20] }), fr(6, { ph: 0.6, hip: [0, 16], lean: 14, ha: 10, an: [40, 20], af: [30, 20] }), fr(6, { ph: 0.9, hip: [0, 10], lean: 30, ha: 16 }), ...[0.25, 0.45, 0.65, 0.85].map((d) => ({ ...fr(5, { ph: d, hip: [0, 8], lean: 36, ha: 18 }), o: { dissolve: d } }))] },
      };
    },
    shots: { wisp: { n: 3, dur: 4, cell: [24, 32, 12, 16], draw: wispShot } },
  },
  gremlin: {
    name: 'Gremlin', cell: [64, 48, 28, 40], base: grBase, draw: (k, p) => { const g = biped(k, GREM, p); rimLit(k, [E.grem, LEATH]); return g; },
    anims() {
      const b = grBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(10, {}), fr(6, { ear: 1.5, ha: 6 }), fr(10, { ear: -1, ha: -4, mo: 1 }), fr(8, {})] },
        move: walkBiped(b, { stride: 7, lift: 2.5, bob: 0.8, swing: 34, n: 6, dur: 3, extra: (t) => ({ ear: S(t) * 1.5, lean: 26 }) }),
        attack: { hit: 2, frames: [fr(6, { an: [-140, -30], sp: -40, lean: 6, ha: -6, mo: 1 }), fr(8, { an: [-150, -30], sp: -60, lean: 2, ha: -8, mo: 1, ear: 2 }), fr(3, { an: [130, -20], sp: 0, lean: 30, ha: 6 }), fr(10, { an: [60, 10], lean: 26 }), fr(6, {})] },
        hurt: { frames: [fr(3, { lean: -6, ha: -16, mo: 1, ear: 3, an: [140, 40], af: [120, 40] }), fr(6, { lean: 10, ha: -6 })] },
        death: { frames: bipedDeath(H, down({ hip: [1, 3], ha: 10, anT: [10, 1], afT: [9, 1], fn: [-6, 0.5, 0], ff: [-7, 0.5, 0] }), { a: { ear: 3 } }) },
      };
    },
    shots: { spanner: { n: 4, dur: 3, cell: [20, 20, 10, 10], draw: (k, a, f) => spanner(k, [0, 0], f * 90 + 20) } },
  },
  homunculus: {
    name: 'Homunculus', cell: [64, 56, 28, 46], base: hmBase, draw: (k, p) => biped(k, HOMUN, p),
    anims() {
      const b = hmBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(12, {}), fr(4, { ha: 8 }), fr(12, { ha: 6, hip: [0, H - 0.4] }), fr(6, { ha: -4, mo: 1 })] },
        move: walkBiped(b, { stride: 5, lift: 2, bob: 1, swing: 14, n: 6, dur: 5, sway: 0.8, extra: (t) => ({ ha: 5 * S(t) }) }),
        attack: { hit: [2, 5], box: [4, -24, 24, 16], frames: [fr(5, { an: [-30, 80], ka: -20, lean: 4, ha: -6, mo: 1 }), fr(3, { an: [-40, 90], ka: -10, lean: 2 }), fr(3, { hip: [3, H - 0.5], an: [90, 0], ka: 0, lean: 24, sm: 1, mo: 1 }),
          fr(4, { hip: [2, H], an: [10, 80], ka: -20, lean: 12 }), fr(3, { hip: [2, H], an: [-30, 90], ka: -10, lean: 6 }), fr(3, { hip: [5, H - 0.5], an: [95, 0], ka: 4, lean: 28, sm: 1, mo: 1 }), fr(10, { hip: [3, H], an: [60, 30], lean: 18 }), fr(6, {})] },
        hurt: { frames: [fr(3, { lean: -10, ha: -18, mo: 1, an: [120, 40] }), fr(6, { lean: 6, ha: -6 })] },
        death: { frames: bipedDeath(H, down({ hip: [1, 5], ha: 4, anT: [12, 1], afT: [10, 1], fn: [-6, 0.5, 0], ff: [-7, 0.5, 0] }), { a: { mo: 1 } }) },
      };
    },
  },
  retortimp: {
    name: 'Retort Imp', cell: [64, 48, 28, 40], base: rtBase, draw: (k, p) => biped(k, RETORT, p),
    anims() {
      const b = rtBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(12, {}), fr(10, { gg: 2, ha: 4 }), fr(12, { an: [60, 60], fl: -90 }), fr(10, { an: [60, 60], fl: -60, gg: 2 })] },
        move: walkBiped(b, { stride: 6, lift: 2, bob: 0.8, swing: 20, n: 6, dur: 5, extra: (t) => ({ ha: 3 * S(t) }) }),
        attack: { hit: 2, frames: [fr(8, { an: [-130, -20], fl: -120, lean: 4, ha: -6, mo: 1 }), fr(8, { an: [-145, -25], fl: -140, lean: 0, ha: -8, mo: 1, gg: 2 }), fr(3, { an: [140, -20], lean: 24, ha: 6 }), fr(10, { an: [70, 10], lean: 20 }), fr(6, {})] },
        hurt: { frames: [fr(3, { lean: -8, ha: -16, mo: 1, an: [130, 40], af: [120, 40] }), fr(6, { lean: 6, ha: -6 })] },
        death: { frames: bipedDeath(H, down({ hip: [1, 3.5], ha: 10, anT: [10, 1], afT: [9, 1], fn: [-6, 0.5, 0], ff: [-7, 0.5, 0] }), { a: { mo: 1 } }) },
      };
    },
    shots: { flask: { n: 4, dur: 3, cell: [20, 20, 10, 10], draw: (k, a, f) => flask(k, [0, 0], f * 90 - 90) }, spill: { n: 8, dur: 6, cell: [40, 24, 20, 20], draw: spillShot } },
  },
  hellhound: {
    name: 'Hellhound', cell: [112, 72, 48, 60], base: hhBase, draw: (k, p) => quad(k, HOUND, p),
    anims() {
      const b = hhBase, H = b.hip[1], dn = { hip: [0, 5], tilt: -2, neck: -6, hy: 2, jaw: 14, nb: [-5, 0], fb: [-8, 0], nf: [22, 0], ff: [20, 0], tail: [4, 2, 0, 0] };
      return {
        idle: { loop: true, frames: cycle(4, 8, (t) => ({ ph: t, jaw: t < 0.5 ? 10 : 6, hip: [0, H + S(t) * 0.4] })) },
        move: walkQuad(b, HOUND.d, { stride: 16, lift: 4, n: 6, dur: 4, gallop: true, extra: (t) => ({ ph: t, tilt: 4 * S(t), neck: 12, jaw: 12, tail: [-4, -2, 2, 4] }) }),
        crouch: { frames: [fr(8, { hip: [-2, 11], tilt: -6, neck: 0, hy: 2, jaw: 6, nb: [-1, 0], fb: [-3, 0], nf: [16, 0], ff: [14, 0], flare: 1, ph: 0.5 })] },
        air: { loop: true, hit: [0, 1], box: [10, -30, 28, 26], frames: [fr(4, { hip: [0, 16], tilt: 8, neck: 10, jaw: 34, nb: [-12, 8], fb: [-13, 7], nf: [26, 10], ff: [25, 9], ph: 0, flare: 1, tail: [-10, -6, 0, 4] }), fr(4, { hip: [0, 16], tilt: 6, neck: 10, jaw: 30, nb: [-12, 7], fb: [-13, 6], nf: [26, 9], ff: [25, 8], ph: 0.5, flare: 1, tail: [-8, -6, 0, 4] })] },
        land: { frames: [fr(4, { hip: [1, 11], tilt: -6, neck: 4, jaw: 16, nf: [20, 0], ff: [18, 0] }), fr(6, {})] },
        hurt: { frames: [fr(3, { tilt: 8, neck: 34, jaw: 26, hip: [-1.5, H] }), fr(8, { tilt: 4, neck: 22, jaw: 10 })] },
        death: { frames: [fr(5, { tilt: 12, neck: 46, jaw: 30, flare: 1 }), fr(6, { hip: [0, 9], tilt: 2, neck: 16, jaw: 20 }), fr(36, dn), ...fade(fr(5, dn))] },
      };
    },
  },
  biledemon: {
    name: 'Bile Demon', cell: [112, 96, 48, 84], base: bdBase, draw: (k, p) => biped(k, BILE, p),
    anims() {
      const b = bdBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(14, {}), fr(12, { bel: 0.6, hip: [0, H + 0.3] }), fr(14, { bel: 1, hip: [0, H + 0.4], jaw: 4 }), fr(12, { bel: 0.4 })] },
        move: walkBiped(b, { stride: 6, lift: 2, bob: 1.6, swing: 16, n: 8, dur: 8, sway: 1.2, extra: (t) => ({ bel: Math.abs(S(t)) }) }),
        attack: { hit: [3, 4, 5, 6], frames: [fr(10, { lean: -14, curl: -6, ha: -14, bel: 1.6, an: [60, 30], af: [50, 30], jaw: 4 }), fr(8, { lean: -18, curl: -8, ha: -18, bel: 2, an: [70, 30], af: [60, 30], jaw: 8 }), fr(4, { lean: 4, curl: 6, ha: 10, jaw: 20, bel: 0.6 }),
          ...[0, 1, 2, 3].map((j) => fr(5, { lean: 10 + j, curl: 8, ha: 14 + (j % 2) * 2, jaw: 26, bel: 0.2 })), fr(12, { lean: 4, ha: 4, jaw: 8 }), fr(6, {})] },
        bump: { hit: [2, 3], box: [6, -32, 22, 28], frames: [fr(8, { hip: [-2, H], lean: -10, bel: 1, an: [-40, 30], af: [-50, 30] }), fr(4, { hip: [-3, H], lean: -14, bel: 1.4, an: [-50, 30], af: [-60, 30] }), fr(3, { hip: [4, H - 1], lean: -16, bel: 2.4, an: [-20, 20], af: [-30, 20], fn: [9, 0, 0], ff: [-3, 0, 0] }), fr(6, { hip: [5, H - 1], lean: -14, bel: 2.2, fn: [9, 0, 0], ff: [-3, 0, 0] }), fr(10, { hip: [2, H], lean: -6, bel: 1 }), fr(6, {})] },
        hurt: { frames: [fr(3, { hip: [-1, H], lean: -12, ha: -14, jaw: 14, bel: 1.6 }), fr(8, { lean: -6, ha: -6, bel: 0.8 })] },
        death: { frames: [fr(6, { lean: -16, ha: -20, jaw: 24, bel: 2, an: [120, 30], af: [100, 30] }), fr(8, { hip: [0, 12], lean: -10, ha: -10, jaw: 20, bel: 2.4, fn: [8, 0, 0], ff: [2, 0, 0] }), fr(8, { hip: [-2, 7], lean: -60, ha: -20, jaw: 16, bel: 2.6, anT: [-14, 2], afT: [-16, 2], fn: [10, 0.5, 0], ff: [6, 0.5, 0] }),
          fr(30, { hip: [-4, 6], lean: -82, ha: -22, jaw: 10, bel: 2.6, anT: [-20, 1], afT: [-22, 1], fn: [12, 0.5, 0], ff: [8, 0.5, 0] }), ...fade(fr(5, { hip: [-4, 6], lean: -82, ha: -22, jaw: 10, bel: 2.6, anT: [-20, 1], afT: [-22, 1], fn: [12, 0.5, 0], ff: [8, 0.5, 0] }))] },
      };
    },
    shots: { bile: { n: 3, dur: 4, cell: [28, 28, 14, 14], draw: bileShot } },
  },
  pitgargoyle: {
    name: 'Pit Gargoyle', cell: [112, 96, 56, 76], base: gaBase, draw: (k, p) => biped(k, GARG, p),
    anims() {
      const b = gaBase, H = b.hip[1], fly = { hip: [0, 14], lean: 40, curl: 10, an: [70, 30], af: [60, 30], fn: [2, 5, -20], ff: [-3, 4, -20], awake: 1 };
      const flap = (d, o = {}) => [fr(d + 1, { ...fly, wa: -95, ch: 0.85, ...o }), fr(d, { ...fly, wa: -165, ch: 0.45, hip: [0, 14.5], ...o }), fr(d + 1, { ...fly, wa: 125, ch: 0.95, hip: [0, 15.5], ...o }), fr(d, { ...fly, wa: -170, ch: 0.5, hip: [0, 15], ...o })];
      return {
        idle: { loop: true, frames: [fr(60, {})] },
        wake: { frames: [fr(8, { awake: 1, dust: 1 }), fr(8, { awake: 2, ha: -10, wa: 175, ch: 0.6, lean: 20, dust: 1 }), fr(6, { awake: 2, ha: -14, wa: -110, ch: 0.9, lean: 10, hip: [0, 11] })] },
        move: { loop: true, speed: 1, frames: flap(4) },
        swoop: { loop: true, hit: [0, 1], box: [-6, -26, 30, 26], frames: [fr(4, { ...fly, wa: 168, ch: 0.4, lean: 70, an: [120, 10], af: [110, 10], fn: [8, 8, 0], ff: [6, 7, 0], awake: 2 }), fr(4, { ...fly, wa: 160, ch: 0.45, lean: 72, an: [125, 5], af: [115, 5], fn: [9, 8, 0], ff: [7, 7, 0], awake: 2 })] },
        land: { frames: [fr(6, { awake: 1, wa: 175, ch: 0.6, lean: 34, hip: [0, 8] }), fr(10, { awake: 1 })] },
        hurt: { frames: [fr(3, { ...fly, wa: -120, ch: 0.7, ha: -16, awake: 2 }), fr(6, { ...fly, wa: 150, ch: 0.7, ha: -8 })] },
        death: { frames: [fr(5, { awake: 2, ha: -20, wa: -110, ch: 0.9, lean: 10, an: [150, 20], af: [130, 20] }), fr(8, { hip: [0, 8], lean: 40, ha: 10, wa: 150, ch: 0.8, an: [40, 20], af: [30, 20] }), ...[0.2, 0.4, 0.6, 0.8].map((d) => ({ ...fr(5, { hip: [0, 6], lean: 50, ha: 14, wa: 170, ch: 0.8, dust: 1 }), o: { dissolve: d } }))] },
      };
    },
  },
  chainfiend: {
    name: 'Chain Fiend', cell: [176, 128, 80, 104], base: cfBase, draw: (k, p) => biped(k, CHAINF, p),
    anims() {
      const b = cfBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(14, {}), fr(12, { hip: [0, H - 0.4], ca: 98, sag: 1 }), fr(14, { hip: [0, H - 0.6], ca: 100, ha: 4, sag: 2 }), fr(12, { ca: 96 })] },
        move: walkBiped(b, { stride: 9, lift: 2.5, bob: 1, swing: 12, n: 8, dur: 7, extra: (t) => ({ ca: 100 + 10 * S(t), sw: S(t) * 1.5, cb: 30 + 10 * S(t) }) }),
        attack: { hit: [4, 5], box: [6, -76, 82, 76], frames: [
          fr(8, { an: [120, 30], ca: -160, cl: 30, cb: 40, lean: -2, ha: -6 }),
          fr(8, { hip: [-2, H], an: [170, 10], ca: -120, cl: 40, cb: 50, lean: -8, curl: -4, ha: -10, fn: [6, 0, 0], ff: [-6, 0, 0], sm: [[-30, -40], [-26, -70], [-6, -86]] }),
          fr(6, { hip: [-2, H], an: [175, 5], ca: -90, cl: 46, cb: 40, lean: -10, curl: -4, ha: -12, fn: [6, 0, 0], ff: [-6, 0, 0], sm: [[-14, -84], [12, -90], [30, -80]] }),
          fr(4, { hip: [-1, H], an: [160, 0], ca: -60, cl: 50, cb: 30, lean: -6, ha: -8, fn: [6, 0, 0], ff: [-6, 0, 0], sm: [[16, -86], [40, -76], [56, -58]] }),
          fr(3, { hip: [2, H - 1], an: [110, -10], ca: -10, cl: 58, cb: 20, lean: 10, ha: 4, fn: [9, 0, 0], ff: [-6, 0, 8], sm: [[52, -66], [70, -40], [74, -16]] }),
          fr(4, { hip: [3, H - 2], an: [80, -10], ca: 30, cl: 58, cb: 30, lean: 18, ha: 6, fn: [10, 0, 0], ff: [-6, 0, 12], sm: [[74, -24], [70, -6], [60, -1]] }),
          fr(14, { hip: [3, H - 2], an: [60, 0], ca: 60, cl: 50, cb: 50, sag: 4, lean: 18, ha: 6, fn: [10, 0, 0], ff: [-6, 0, 12] }),
          fr(10, { hip: [1, H - 1], an: [30, 10], ca: 90, cl: 32, cb: 40, lean: 10 }),
          fr(6, {}),
        ] },
        sweep: { hit: [3, 4], box: [-12, -14, 96, 14], frames: [
          fr(8, { an: [30, 20], ca: 160, cl: 34, cb: -20, lean: 10, curl: 6, ha: 6, hip: [0, H - 3], fn: [6, 0, 0], ff: [-6, 0, 0] }),
          fr(8, { an: [-40, 20], ca: 175, cl: 44, cb: -10, lean: 18, curl: 8, ha: 8, hip: [-1, H - 5], fn: [6, 0, 0], ff: [-7, 0, 0] }),
          fr(4, { an: [-50, 20], ca: 178, cl: 50, cb: -6, lean: 20, curl: 8, ha: 8, hip: [-1, H - 5], fn: [6, 0, 0], ff: [-7, 0, 0] }),
          fr(3, { an: [60, -10], ca: 120, cl: 54, cb: -40, lean: 22, curl: 8, ha: 6, hip: [2, H - 5], fn: [8, 0, 0], ff: [-6, 0, 0], sm: [[-40, -4], [-10, -2], [20, -3]] }),
          fr(3, { an: [100, -10], ca: 10, cl: 60, cb: -14, lean: 22, curl: 8, ha: 6, hip: [3, H - 5], fn: [9, 0, 0], ff: [-6, 0, 0], sm: [[30, -4], [56, -3], [76, -4]] }),
          fr(14, { an: [90, 0], ca: 4, cl: 58, cb: 10, sag: 3, lean: 20, ha: 6, hip: [3, H - 4], fn: [9, 0, 0], ff: [-6, 0, 0] }),
          fr(10, { an: [40, 10], ca: 60, cl: 40, cb: 40, lean: 12 }),
          fr(6, {}),
        ] },
        hurt: { frames: [fr(3, { hip: [-1, H], lean: -8, ha: -14, an: [60, 30], ca: 130 }), fr(8, { lean: -2, ha: -6, ca: 110 })] },
        death: { frames: bipedDeath(H, down({ hip: [5, 5], ha: 10, anT: [30, 1], afT: [27, 1], fn: [-18, 0.5, 0], ff: [-20, 0.5, 0], ca: 0, cl: 30, cb: 0, sag: 0 }), { a: { ca: 140 }, b: { ca: 100 } }) },
      };
    },
  },
};

// kinds painted on the plate rig, their clips in this family's form (see bakePlatedAs in _plated.mjs)
export const PLATE = {};
export function bake() { const { atlas, meta } = bakeFamily(unplated(KINDS, PLATE)); bakePlatedAs('dm', PLATE, atlas, meta); return { atlas, meta }; }

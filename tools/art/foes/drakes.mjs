// The Scaled (atlas foe_drakes): the cold-blooded that came up to the furnaces for the heat, and the menagerie's
// lizards that got out. Lizardfolk with scimitars and javelins, fire-breathers, a basilisk, a wyvern still small enough
// to fly through a door.
import { Pen, E, ENV, HERO, INK, WHITE, VOID, biped, quad, ikp, chain, wing, fr, cycle, walkBiped, walkQuad, fade, bakeFamily, HALF,
  add, sub, vlerp, len, unit, perp, ray, loc, locS, bez, arcSmear, mid, band, lerp, clamp, bayer, hash, S, Cc , leapBiped, leapQuad } from './_elements.mjs';
import { ZOMBIE } from '../palette.mjs';

const SC = E.scale, SB = E.scaleB, FL = ENV.flame, WOOD = ENV.wood, BRZ = ENV.bronze, STEEL = HERO.steel, LEATH = HERO.leather, CLOTH = ZOMBIE.tabard, BONE = ZOMBIE.bone, GOLD = ENV.gold, IRN = ENV.iron;

// ------------------------------------------------------------------------------------------------ shared parts
// a lizard's head in a local frame at q turned deg: the jaw hinged under a long snout, a heavy brow, a slit-pupilled eye.
// o: s size, sn snout length, jaw (deg open), tg tongue (0..1), eye colour, glow (fire in the mouth), under/after(L, J)
export function lizHead(k, q, deg, R, o = {}) {
  const s = o.s ?? 1, L = locS(q, deg, s), jaw = o.jaw || 0, J = locS(L(-0.5, 0.8), deg + jaw, s), RB = o.RB || SB, sn = o.sn ?? 8, i = o.i ?? mid(R);
  if (o.under) o.under(L, s);
  k.poly([J(-1.5, -0.6), J(sn - 0.8, -0.3), J(sn - 1.6, 1.2), J(1, 2.2), J(-1.5, 1.6)], RB, { i: mid(RB) });
  if (jaw > 5) {
    k.poly([L(0, 0.7), L(sn, 0.4), J(sn - 1, -0.3), J(0, 0.4)], o.glow ? FL : E.ink, { i: o.glow ? 3 : 1, rim: false });
    for (let x = 2; x < sn - 1; x += 2) { k.px(L(x, 0.9), E.barn[4]); k.px(J(x + 1, -0.6), E.barn[3]); }
  }
  k.ball(L(0.8, -1.6), 4.2 * s, 3.4 * s, R, { a: deg, i, hi: true });
  k.poly([L(0.2, -4.4), L(3.4, -4), L(sn, -1.5), L(sn + 0.6, -0.2), L(sn, 0.6), L(0.2, 0.9)], R, { i });
  k.line(L(0.4, 0.6), L(sn + 0.3, 0.3), R[Math.max(0, i - 2)]); k.px(L(sn - 1, -1.2), R[0]);
  k.line(L(0.6, -3.9), L(4.2, -3.6), R[Math.min(R.length - 1, i + 1)]);
  const ey = L(2.6, -2.5); k.dot(ey, o.eye || E.gaze[3], 3, 2); k.px(add(ey, [0, -0.5]), VOID); k.px(add(ey, [0, 0.5]), VOID);
  if (o.tg) { const a = L(sn, 0.5), b = L(sn + 5 * o.tg, 0.8); k.line(a, b, E.comb[3]); k.px(add(b, ray(deg - 35), 1.2), E.comb[3]); k.px(add(b, ray(deg + 35), 1.2), E.comb[3]); }
  if (o.after) o.after(L, J, s);
  k.mark('mouth', L(sn + 1, 0.4));
  return L;
}
// a clawed three-toed foot and a clawed hand
export function clawFoot(k, a, pitch, far, R, s = 1) {
  const u = ray(pitch || 0), n = perp(u), d = far ? -1 : 0;
  k.poly([add(a, u, -2 * s), add(add(a, u, -1 * s), n, -1.6 * s), add(add(a, u, 3 * s), n, -0.8), add(add(a, u, 5.5 * s), n, 1.2), add(a, n, 1.6), add(add(a, u, -2.5 * s), n, 1.6)], R, { i: mid(R) + d });
  for (const x of [5.8, 3.8]) k.px(add(add(a, u, x * s), n, 1.4), E.barn[3 + d]);
}
export function clawHand(k, el, h, far, R) { const u = unit(el, h), n = perp(u), d = far ? -1 : 0; k.ball(h, 2, 1.8, R, { i: mid(R) + d }); k.px(add(add(h, u, 2.2), n, 1), E.barn[3 + d]); k.px(add(add(h, u, 2.4), n, -0.6), E.barn[3 + d]); }
// a heavy tail from the small of the back, drooping to drag along the floor (lift raises the tip)
function bTail(k, g, p, R, RB, L = 22, w = 6, lift = 0) {
  if (p.recast?.tail) return;   // the recast paints its own (_recast_marsh.mjs)
  const r = g.at(1.5, -3), tl = p.tl || 0, tip = [g.hip[0] - L + tl, -1.5 - lift - (p.tlift || 0)], c = [r[0] - L * 0.38, Math.min(-2, r[1] + 9 - lift * 0.6 + tl * 0.3)];
  chain(k, bez(r, c, tip, 6), w, 1.3, R, { fn: (s, u, t) => (s > 0.4 ? band(RB, t, mid(RB) - 1) : undefined) });
}
function spines(k, g, R, n = 5, h = 4.5, u0 = 4, u1 = 17) { for (let j = 0; j < n; j++) { const u = lerp(u0, u1, j / (n - 1)); k.poly([g.at(u - 1.4, -4.2), g.at(u - 1.8, -4.2 - h * (0.7 + 0.3 * Math.sin((j / (n - 1)) * Math.PI))), g.at(u + 1.4, -4.2)], R, { i: mid(R) + 1 }); } }
function swept(k, L, R = E.barn, l = 1) { k.tube([L(-0.5, -3.6), L(-4, -5.6), L(-7.5 * l, -6.4)], [2.6, 1.8, 0.8], R, { i: 3 }); }

// ------------------------------------------------------------------------------------------------ Lizard Sentinel
// Green-bronze, horned, a spined back and a tail that drags; a round wooden shield with a bronze boss on the far arm
// and a broad scimitar. It walks into reach behind the shield, lifts the blade back over its shoulder and cuts down.
function scimitar(k, h, wa, o = {}) {
  const u = ray(wa), n = perp(u), Lb = o.len ?? 16;
  k.shaft(add(h, u, -4.5), add(h, u, 1), LEATH, { w: 2, i: 3 }); k.dot(add(h, u, -5), BRZ[5], 2, 2);
  const gq = add(h, u, 2); k.shaft(add(gq, n, -2.8), add(gq, n, 2.4), BRZ, { w: 1.6, i: 5 });
  const back = [], edge = [];
  for (let j = 0; j <= 8; j++) { const t = j / 8, c = add(add(gq, u, 1 + t * Lb), n, -t * t * 3.4), w = j === 8 ? 0 : 1.5 + 1.8 * Math.sin(Math.PI * Math.min(1, t * 1.1) * 0.9); back.push(add(c, n, -0.6)); edge.push(add(c, n, w)); }
  k.poly([...back, ...edge.slice().reverse()], STEEL, { i: 2 });
  for (let j = 1; j < 8; j++) k.line(edge[j], edge[j + 1], STEEL[4]);
  return back[8];
}
function shield(k, c, rx, ry = 9.5) {
  k.ball(c, rx, ry, WOOD, { i: 3, fn: (u, v, t) => { const r = u * u + v * v; if (r > 0.68) return band(BRZ, t, 4, true); if (Math.abs(v + u * 0.3) < 0.16) return band(CLOTH, t, 2); return undefined; } });
  k.ball(add(c, [rx * 0.25, -0.4]), Math.max(1.3, rx * 0.3), 1.9, BRZ, { i: 5, hi: true });
}
const LIZ = {
  d: { T: 17, UA: 8.5, FA: 8, TH: 10.5, SH: 11, ANK: 3, NK: 3.5, shD: 2.5, shN: -0.5, shF: 2 },
  tw: [9, 8.5, 11.5], aw: [4.2, 3.4, 3], lw: [6, 4.6, 3.2],
  R: { body: SC, belly: SB, arm: SC, leg: SC, skin: SC }, belly: 0.32, sep: SC[0],
  back: (k, g, p) => { bTail(k, g, p, SC, SB, 24, 6.5); spines(k, g, SC); },
  head: (k, g, p) => lizHead(k, g.head, (p.ha || 0) + ((p.lean || 0) + (p.curl || 0)) * 0.45 - 6, SC, { jaw: p.jaw, tg: p.tg, under: (L) => swept(k, L) }),
  hand: (k, el, h, far) => clawHand(k, el, h, far, SC),
  foot: (k, a, pitch, far) => clawFoot(k, a, pitch, far, SC),
  lower: (k, g, p) => { k.tube([g.at(1, -4.6), g.at(1, 4.6)], [2.4, 2.4], LEATH, { i: 3 }); k.dot(g.at(1, 3.8), BRZ[5], 2, 2); const f = g.at(0, 3.2), sw = p.sw || 0; k.poly([add(f, [-2.6, 0]), add(f, [2.4, 0]), add(f, [2 + sw, 9]), add(f, [-2.4 + sw, 9.5])], CLOTH, { i: 2 }); },
  mid: (k, g) => k.tube([g.at(16, -4), g.at(2, 4.5)], [1.6, 1.6], LEATH, { i: 3 }),
  weaponBack: (k, g, p) => { shield(k, add(g.armF.hand, [1.5, 0]), p.sh ?? 3.5); },
  near: (k, g, p) => { scimitar(k, g.armN.hand, p.wa ?? -40); if (p.sm) arcSmear(k, g.armN.hand, p.sm, 19); },
};
const lzBase = { hip: [0, 24], lean: 8, curl: 4, an: [40, 50], wa: -40, af: [60, 30], sh: 3.5, fn: [4, 0, 0], ff: [-4, 0, 0] };
const lzDown = { hip: [3, 4.5], lean: 88, curl: 0, ha: 14, jaw: 4, anT: [28, 1], afT: [25, 1], wa: 2, fn: [-15, 0.5, 0], ff: [-17, 0.5, 0], sh: 2 };
const lizHurt = (b) => [fr(3, { hip: [-1.5, b.hip[1]], lean: -6, curl: -6, ha: -14, jaw: 16, an: [70, 40], af: [40, 40], wa: -10 }), fr(8, { hip: [-2, b.hip[1] - 0.5], lean: -2, curl: -3, ha: -8, jaw: 8 }), fr(5, {})];
const lizDeath = (b, down) => [
  fr(5, { hip: [-2, b.hip[1]], lean: -12, curl: -8, ha: -20, jaw: 22, an: [120, 30], wa: -100, af: [100, 30], jv: 0 }),
  fr(7, { hip: [-2, b.hip[1] - 8], lean: 10, curl: 10, ha: 4, jaw: 14, an: [30, 20], wa: 70, af: [20, 20], fn: [6, 0, 0], ff: [-4, 0, 0], jv: 0 }),
  fr(6, { hip: [0, b.hip[1] - 13], lean: 40, curl: 14, ha: 10, jaw: 10, an: [60, 10], wa: 90, af: [50, 10], fn: [-6, 0, 0], ff: [-8, 0, 0], jv: 0 }),
  fr(5, { ...down, hip: [3, 6], lean: 75, curl: 6, jv: 0 }), fr(30, { ...down, jv: 0 }), ...fade(fr(5, { ...down, jv: 0 })),
];

// ------------------------------------------------------------------------------------------------ Lizard Javelineer
// Lighter than the sentinel and quicker, with a fan of dyed plumes behind the head, a feather kilt and a quiver of
// javelins on its back. It keeps its distance, draws back and throws.
function javelin(k, h, wa, o = {}) {
  const u = ray(wa), n = perp(u), b = add(h, u, -(o.back ?? 12)), t = add(h, u, o.fwd ?? 14);
  k.shaft(b, t, WOOD, { w: 1.6, i: 4 });
  k.poly([add(t, n, -1.4), add(t, u, 5), add(t, n, 1.4), add(t, u, -1)], STEEL, { i: 2 }); k.line(t, add(t, u, 4.5), STEEL[4]);
  k.px(add(t, u, -1.6), CLOTH[3]); k.px(add(b, u, 1), E.plume[3]);
  return add(t, u, 5);
}
function plumes(k, L, fan = 0) {
  const r = L(-1, -3.2);
  for (let j = 0; j < 5; j++) { const a = -168 + j * (15 + fan * 4) - fan * 6, l = 9 - Math.abs(j - 2) * 0.8 + fan, tip = add(r, ray(a), l);
    k.tube([r, tip], [2.6, 1.2], E.plume, { i: 3, fn: (s, u, t) => (u > l * 0.62 ? band(E.comb, t, 3) : undefined) }); }
}
const JAV = {
  d: { T: 16, UA: 8, FA: 7.5, TH: 10.5, SH: 11.5, ANK: 3, NK: 3.5, shD: 2.5, shN: -0.5, shF: 2 },
  tw: [8, 7, 10], aw: [3.8, 3, 2.8], lw: [5.4, 4.2, 3],
  R: { body: SC, belly: SB, arm: SC, leg: SC, skin: SC }, belly: 0.3, sep: SC[0],
  back: (k, g, p) => {
    bTail(k, g, p, SC, SB, 20, 5.5);
    for (let j = 0; j < 3; j++) { const a = g.at(5, -4.4 - j * 0.9), b = g.at(27 - j * 1.5, -5.6 - j * 1.6); k.shaft(a, b, WOOD, { w: 1.4, i: 3 }); const u = unit(a, b); k.poly([add(b, perp(u), -1.2), add(b, u, 3.5), add(b, perp(u), 1.2)], STEEL, { i: 2 }); }
    k.tube([g.at(3, -5.2), g.at(15, -5.6)], [4.6, 4], LEATH, { i: 3, flat: true }); k.line(g.at(14, -3.4), g.at(14, -7.6), BRZ[4]);
  },
  head: (k, g, p) => lizHead(k, g.head, (p.ha || 0) + ((p.lean || 0) + (p.curl || 0)) * 0.45 - 6, SC, { jaw: p.jaw, tg: p.tg, sn: 7.5, under: (L) => plumes(k, L, p.fan || 0) }),
  hand: (k, el, h, far) => clawHand(k, el, h, far, SC),
  foot: (k, a, pitch, far) => clawFoot(k, a, pitch, far, SC),
  lower: (k, g, p) => { k.tube([g.at(1, -4.2), g.at(1, 4.2)], [2, 2], LEATH, { i: 3 }); for (const v of [-3.5, -1, 1.5, 3.8]) { const q = g.at(0.5, v), sw = (p.sw || 0) + v * 0.3; k.tube([q, add(q, [sw * 0.5, 4]), add(q, [sw, 8])], [2.2, 2, 1], E.plume, { i: v > 0 ? 3 : 2, fn: (s, u, t) => (u > 6 ? band(E.comb, t, 2) : undefined) }); } },
  mid: (k, g) => { k.line(g.at(9, 1), g.at(13, 4), E.comb[3]); k.line(g.at(8, 2), g.at(12, 5), E.comb[2]); },
  near: (k, g, p) => { if (p.jv !== 0) javelin(k, g.armN.hand, p.wa ?? -84); k.mark('fire', add(g.armN.hand, ray(p.wa ?? -12), 6)); if (p.sm) k.smear([add(g.armN.hand, [-14, -10]), add(g.armN.hand, [-6, -6]), add(g.armN.hand, [2, -2])], [1, 2, 3]); },
};
const jvBase = { hip: [0, 25], lean: 10, curl: 2, an: [20, 70], wa: -84, af: [10, 30], fn: [4, 0, 0], ff: [-4, 0, 0] };

// ------------------------------------------------------------------------------------------------ Ember Shaman
// Old, hunched and grey in a dusk-red robe, horns grown into a ram's curl, bones on a cord at his throat. A bone staff
// with a caged coal at its head: he lifts it with both hands, chants, and drives it down; fire stands up under Straker.
function rams(k, L) { k.tube([L(-0.5, -3.8), L(-4.5, -6.5), L(-8, -4.5), L(-7.5, -0.5), L(-5, 1)], [3, 2.8, 2.4, 1.8, 1], E.barn, { i: 3 }); k.line(L(-4.5, -5.5), L(-6, -3.5), E.barn[1]); }
function staff(k, h, wa, p) {
  const u = ray(wa), n = perp(u), b = add(h, u, -14), t = add(h, u, 17), fl = p.fl ?? 1;
  k.shaft(b, t, BONE, { w: 2, i: 2 }); for (const d of [-6, 3, 9]) k.line(add(add(h, u, d), n, -1.2), add(add(h, u, d), n, 1.2), BONE[1]);
  // the cage: three bars bowed out round the coal, a ring at the top
  const c = add(t, u, 4); k.glow(c, 4 + fl * 3, FL[1], 0.45);
  k.ball(c, 2.2 + fl * 0.5, 2.6 + fl * 0.8, FL, { fn: (uu, v, tt) => FL[clamp(Math.round(5 - (uu * uu + v * v) * 3 - (v < 0 ? 0 : 1)), 1, 5)] });
  if (fl > 1.3) for (let j = 0; j < 3; j++) k.px(add(c, [(j - 1) * 2, -4 - fl * 2 - j]), FL[4 - j]);
  for (const s of [-1, 0, 1]) k.line(add(t, n, s * 1.5), add(add(c, u, 4), n, s * 0.6), IRN[s ? 3 : 4]);
  k.line(add(add(c, u, 4), n, -1.5), add(add(c, u, 4), n, 1.5), IRN[4]);
  if (p.slam) { for (const a of [-160, -130, -50, -20]) k.line(add(b, ray(a), 2), add(b, ray(a), 6), FL[a < -90 ? 3 : 4]); }
  k.mark('fire', b);
}
const RO = E.wyrm, OLD = E.basil;
const SHAM = {
  d: { T: 16, UA: 8, FA: 8, TH: 10, SH: 10.5, ANK: 2.5, NK: 3, shD: 2.5, shN: -0.5, shF: 2 },
  tw: [9, 8.5, 11], aw: [4.4, 3.8, 2.6], lw: [5.4, 4.4, 3],
  R: { body: RO, arm: RO, leg: RO, skin: OLD, hand: OLD }, sep: RO[0],
  back: (k, g, p) => bTail(k, g, p, OLD, OLD, 18, 5),
  head: (k, g, p) => lizHead(k, g.head, (p.ha || 0) + ((p.lean || 0) + (p.curl || 0)) * 0.45 - 8, OLD, { jaw: p.jaw, sn: 7, eye: FL[4], glow: (p.fl || 0) > 1.8, under: (L) => rams(k, L),
    after: (L, J) => { for (const x of [1, 3, 5]) k.tube([J(x, 1.6), J(x - 0.5, 4.5 + (x % 2))], [1.2, 0.8], OLD, { i: 2 }); } }),
  hand: (k, el, h, far) => clawHand(k, el, h, far, OLD),
  foot: (k, a, pitch, far) => clawFoot(k, a, pitch, far, OLD),
  lower: (k, g, p) => {
    const xs = [g.legN.ankle[0], g.legF.ankle[0]], x0 = Math.min(...xs) - 3.5, x1 = Math.max(...xs) + 4.5, w0 = g.at(0, -5), w1 = g.at(0, 5.5), sw = p.sw || 0;
    const hem = []; for (let j = 0; j <= 6; j++) hem.push([lerp(x1, x0, j / 6) + sw * (j / 6), -2.5 - (j % 2) * 1.2]);
    k.poly([w0, w1, add(w1, [1.5, 6]), ...hem, add(w0, [-2, 6])], RO, { i: 2 });
    k.line(hem[0], hem[6], E.frill[2]); for (let j = 0; j < 6; j += 2) k.px(vlerp(hem[j], hem[j + 1], 0.5), E.frill[3]);
  },
  mid: (k, g) => { const a = g.at(15, -3), b = g.at(11, 4.5); for (let j = 0; j <= 4; j++) k.dot(vlerp(a, b, j / 4), BONE[3], 2, 1); k.ball(add(b, [0.5, 2]), 1.6, 2, BONE, { i: 2 }); k.px(add(b, [0.5, 2]), VOID); },
  weaponBack: (k, g, p) => staff(k, g.armN.hand, p.wa ?? -94, p),
};
const shBase = { hip: [0, 22], lean: 22, curl: 10, anT: [15, 25], wa: -94, af: [40, 60], fn: [3, 0, 0], ff: [-4, 0, 0], fl: 1 };

// ------------------------------------------------------------------------------------------------ the four-footed
// a broad, flat newt's head: wide mouth, eyes up on top
function newtHead(k, q, deg, R, RB, o = {}) {
  const s = o.s ?? 1, L = locS(q, deg, s), jaw = o.jaw || 0, J = locS(L(-1, 0.4), deg + jaw, s), g = o.glow || 0;
  k.poly([J(-1.5, -0.5), J(7.6, -0.4), J(7, 1.3), J(0, 2.2)], RB, { i: mid(RB) });
  if (jaw > 5) k.poly([L(-0.5, 0.4), L(8, 0.2), J(7, -0.3), J(-0.5, 0.3)], g ? FL : E.ink, { i: g ? clamp(Math.round(1 + g * 1.5), 1, 4) : 1, rim: false });
  k.ball(L(1.2, -1), 4.6 * s, 3 * s, R, { a: deg, i: mid(R), hi: true });
  k.poly([L(0.5, -3.2), L(5.5, -2.6), L(8.4, -1), L(8.6, 0.3), L(0.5, 0.6)], R, { i: mid(R) });
  k.line(L(-0.5, 0.4), L(8.6, 0.2), R[1]);
  const ey = L(3, -3.1); k.ball(ey, 1.9 * s, 1.6 * s, R, { i: mid(R) + 1 }); k.dot(add(ey, [0.3, -0.3]), o.eye ?? E.gaze[3], 2, 1); k.px(add(ey, [0.8, -0.3]), VOID);
  if (g > 0.5) k.glow(L(9.5, 0.4), 3 + 2 * g * s, FL[3], 0.5);
  k.mark('fire', L(9.5, 0.4));
}
const headDeg = (p, k = 0.6) => -((p.tilt || 0) + (p.neck ?? 10)) * k + (p.ha || 0);
const spots = (k, g, p, n, R, w = 2, lit = 0) => { for (let j = 0; j < n; j++) { const q = add(vlerp(g.hip, g.sh, (j + 0.5) / n), g.up, 2.6 + (j % 2) * 0.8); k.dot(q, R[clamp(3 + lit, 0, R.length - 1)], w, 1); k.px(add(q, [0, 1]), R[clamp(1 + lit, 0, R.length - 1)]); } };

// Forge Salamander: long, low and crimson with a flat head; the coals along its back brighten as it draws breath, and it
// pours fire along the floor
const SAL = {
  d: { BL: 15, BT: 5, BS: 5, FT: 5, FS: 4.5, NK: 4, side: 2.4, TL: [6, 6, 6, 5, 4], ANK: 1 },
  bw: [8, 9.5, 8.5], lw: [3.2, 2.6, 2], nw: [7, 6], tw: [6.5, 1.2], R: { body: E.salam, belly: E.frill, leg: E.salam, tail: E.salam, claw: E.barn }, bellyAt: 0.48, sep: E.salam[0],
  mid: (k, g, p) => spots(k, g, p, 5, FL, 2, Math.round(Math.min(2, p.glow || 0))),
  head: (k, g, p) => { if (p.glow) k.glow(add(g.sh, g.nk, 2), 3 + p.glow * 2, FL[2], 0.35); newtHead(k, g.head, headDeg(p), E.salam, E.frill, { jaw: p.jaw, glow: p.glow, s: 0.9 }); },
};
const salBase = { hip: [0, 6], tilt: 0, neck: 8, tail: [10, 4, 0, -6, -6], nb: [-1, 0], fb: [-3, 0], nf: [17, 0], ff: [15, 0] };

// Fire Newt: a hand long, orange with sooty blotches, eyes like beads; it hops at him and spits coals
const NEWT = {
  d: { BL: 9, BT: 3, BS: 3, FT: 3, FS: 2.8, NK: 2.6, side: 1.2, TL: [3.5, 3.5, 3, 2.5], ANK: 0.6 },
  bw: [5, 6, 5.4], lw: [2.2, 1.8, 1.6], nw: [4.4, 3.6], tw: [4, 1], R: { body: E.frill, belly: E.frill, leg: E.frill, tail: E.frill }, sep: E.frill[0],
  mid: (k, g) => { for (const [t, d] of [[0.15, 3], [0.5, 2.6], [0.8, 3.2]]) k.dot(add(vlerp(g.hip, g.sh, t), g.up, d), E.salam[1], 3, 1); },
  head: (k, g, p) => newtHead(k, g.head, headDeg(p, 0.7), E.frill, E.frill, { jaw: p.jaw, glow: p.glow, s: 0.62, eye: VOID }),
  foot: (k, a, far) => k.dot(add(a, [1, 0.6]), E.frill[far ? 1 : 2], 3, 1),
};
const ntBase = { hip: [0, 4], tilt: 0, neck: 14, tail: [-8, -12, -12, -10], nb: [-0.5, 0], fb: [-1.5, 0], nf: [10.5, 0], ff: [9.5, 0] };

// Cinder Drake: wingless, heavy as a cart, the colour of a banked forge; plates down its back with the fire showing
// between them, horns swept back. It paws the floor, drops its head and charges.
const CIN = {
  d: { BL: 20, BT: 9, BS: 8.5, FT: 8.5, FS: 8, NK: 7, side: 3, TL: [8, 8, 7, 6], ANK: 1.5 },
  bw: [14, 16, 15], lw: [6.5, 5, 4], nw: [10, 8], tw: [9, 2], R: { body: E.wyrm, belly: SB, leg: E.wyrm, tail: E.wyrm, claw: E.barn }, bellyAt: 0.42, sep: E.wyrm[0],
  mid: (k, g, p) => { const h = Math.round(Math.min(2, p.heat || 0)); for (const t of [0.2, 0.48, 0.76]) { const q = add(vlerp(g.hip, g.sh, t), g.up, 1); k.line(q, add(q, [1.5, 2.5]), FL[1 + h]); k.line(add(q, [1.5, 2.5]), add(q, [0.5, 4.5]), FL[h]); } },
  back: (k, g, p) => {
    const a = add(g.hip, g.fw, -3), b = add(g.sh, g.fw, 1), h = Math.round(Math.min(2, p.heat || 0));
    for (let j = 0; j < 6; j++) { const c = add(vlerp(a, b, j / 5), g.up, 6), up = 3.5 + Math.sin((j / 5) * Math.PI) * 2.5; k.line(add(c, g.fw, -2.4), add(c, g.fw, 2.4), FL[2 + h]); k.poly([add(c, g.fw, -2.6), add(add(c, g.up, up), g.fw, -1.4), add(c, g.fw, 2.6)], E.wyrm, { i: 4 }); }
  },
  head: (k, g, p) => { if (p.puff) k.glow(add(g.head, [12, -2]), 4 + p.puff * 2, E.basil[3], 0.5);
    lizHead(k, g.head, headDeg(p, 0.55), E.wyrm, { s: 1.4, sn: 7.5, jaw: p.jaw, eye: FL[4], glow: true, under: (L) => { k.tube([L(-0.5, -3.4), L(-3.5, -6.5), L(-6, -8.8), L(-8, -9)], [3.4, 2.6, 1.6, 0.8], E.barn, { i: 3 }); },
      after: (L) => k.poly([L(4.5, -3.4), L(5.8, -6.2), L(7, -2.8)], E.barn, { i: 3 }) }); },
  foot: (k, a, far) => { const s = far ? -1 : 0; k.poly([add(a, [-2.5, -1]), add(a, [4, -0.5]), add(a, [5, 1.6]), add(a, [-2.5, 1.6])], E.wyrm, { i: 2 + s }); for (const x of [2.5, 4.5]) k.px(add(a, [x, 1.4]), E.barn[3 + s]); },
};
const cnBase = { hip: [0, 17], tilt: 2, neck: 18, tail: [6, 4, 2, -2], nb: [-2, 0], fb: [-5, 0], nf: [21, 0], ff: [18, 0] };

// Basilisk: six-legged, long as a coffin, stone-grey with a crown of red spines; its eyes go green and it looks along the
// floor, and the look burns
function legAt(k, root, f, l1, l2, R, w, far) { const r = ikp(root, [f[0], -f[1] - 1], l1, l2, 1); k.tube([root, r.mid], [w[0] - (far ? 0.6 : 0), w[1]], R, { b: far ? -0.22 : 0 }); k.tube([r.mid, r.end], [w[1], w[2]], R, { b: far ? -0.22 : 0 }); k.poly([add(r.end, [-1.5, -0.5]), add(r.end, [3.5, 0.6]), add(r.end, [3.6, 1.6]), add(r.end, [-1.5, 1.6])], R, { i: mid(R) - (far ? 1 : 0) }); }
const BAS = {
  d: { BL: 22, BT: 5.5, BS: 5.5, FT: 5.5, FS: 5.5, NK: 6, side: 2, TL: [8, 8, 7, 6, 5], ANK: 1 },
  bw: [10, 12, 11], lw: [3.6, 3, 2.4], nw: [8, 7], tw: [7.5, 1.2], R: { body: E.basil, belly: SB, leg: E.basil, tail: E.basil, claw: E.barn }, bellyAt: 0.45, sep: E.basil[0],
  backFar: (k, g, p) => legAt(k, add(g.mid, [0.5, 1]), p.fm || [9, 0], 5.5, 5.5, E.basil, [3, 2.6, 2.2], true),
  mid: (k, g) => { for (let j = 0; j < 7; j++) { const c = add(vlerp(add(g.hip, g.fw, -2), g.sh, j / 6), g.up, 4.5); k.poly([add(c, g.fw, -1.6), add(add(c, g.up, 2.4), g.fw, -0.8), add(c, g.fw, 1.6)], E.comb, { i: 2 }); } },
  back: (k, g, p) => legAt(k, add(g.mid, [1.5, 1.5]), p.nm || [11, 0], 5.5, 5.5, E.basil, [3.6, 3, 2.4], false),
  head: (k, g, p) => { const gz = p.gz || 0; lizHead(k, g.head, headDeg(p, 0.6), E.basil, { s: 1.15, sn: 7.5, jaw: p.jaw, eye: gz > 0.6 ? E.gaze[4] : E.gaze[2],
    under: (L) => { const cr = p.cr || 0; for (let j = 0; j < 5; j++) { const a = -150 + j * 22 - cr * 8, r = L(-0.5 + j * 0.6, -3.2); k.tube([r, add(r, ray(a + 0 * cr), 4 + cr * 3 + (j === 2 ? 1.5 : 0))], [2.2, 0.8], E.comb, { i: 3 }); } },
    after: (L) => { const ey = L(2.6, -2.5); if (gz > 0.2) k.glow(ey, 2 + gz * 3, E.gaze[3], 0.55); k.mark('fire', ey); } }); },
};
const bsBase = { hip: [0, 9], tilt: 0, neck: 16, tail: [6, 2, 0, -4, -4], nb: [-1, 0], fb: [-3, 0], nf: [23, 0], ff: [21, 0], nm: [12, 0], fm: [10, 0] };

// Pit Monitor: long and low and khaki-banded, the forked tongue always tasting. A bite from in front, and if he gets
// behind it the tail comes round like a flail
const MON = {
  d: { BL: 18, BT: 5.5, BS: 5, FT: 5.5, FS: 5, NK: 8, side: 2, TL: [8, 8, 8, 7, 6], ANK: 1 },
  bw: [9, 10.5, 9], lw: [3.4, 2.8, 2.2], nw: [6.5, 5.5], tw: [6.5, 1], R: { body: E.toad, belly: E.toadB, leg: E.toad, tail: E.toad, claw: E.barn }, bellyAt: 0.48, sep: E.toad[0],
  bodyFn: undefined,
  mid: (k, g) => { for (let j = 0; j < 5; j++) { const c = add(vlerp(g.hip, g.sh, (j + 0.5) / 5), g.up, 2.5); k.line(add(c, [-0.5, -1.5]), add(c, [0.5, 2]), E.toad[2]); k.px(add(c, [1.5, 0]), E.toadB[3]); } },
  tail: (k, g, p) => { chain(k, g.tail, 6.5, 1, E.toad, { fn: (s, u, t) => (s > 0.45 ? band(E.toadB, t, 1) : (Math.floor(u / 5) % 2 ? band(E.toad, t, 2) : undefined)) }); if (p.sm) k.smear(p.sm.map((q) => q), [1, 2.5, 4]); },
  head: (k, g, p) => lizHead(k, g.head, headDeg(p, 0.6), E.toad, { RB: E.toadB, s: 0.95, sn: 10, jaw: p.jaw, tg: p.tg, eye: E.frill[4] }),
};
const mnBase = { hip: [0, 8], tilt: 0, neck: 8, tail: [5, 3, 0, -2, -3], nb: [-1, 0], fb: [-3, 0], nf: [19, 0], ff: [17, 0] };

// Veil Chameleon: green as a leaf, a helmet of a head, one turret eye that swivels on its own, a tail rolled up like a
// watch spring. It goes see-through and walks where it likes; then it is there, and its tongue has him by the coat
function chamHead(k, q, deg, p) {
  const R = E.chame, L = locS(q, deg, 1), jaw = p.jaw || 0, J = locS(L(0, 1), deg + jaw, 1);
  k.poly([L(-3, -1), L(-1, -9), L(2, -6), L(4, -2.5)], R, { i: 3 });
  k.poly([J(-1, -0.5), J(6.5, -0.2), J(5.5, 1.4), J(0, 2.2)], R, { i: 2 });
  k.ball(L(1, -1.5), 4, 3.4, R, { a: deg, i: 3, hi: true });
  k.poly([L(1, -4.4), L(5, -2.4), L(7, -0.6), L(6.8, 0.6), L(1, 1)], R, { i: 3 });
  k.line(L(0.5, 0.8), L(7, 0.4), R[1]); k.line(L(-1.5, -6), L(0.5, -4), R[4]);
  const ey = L(2.4, -1.8); k.ball(ey, 2.4, 2.2, R, { i: 4, fn: (u, v, t) => (u * u + v * v < 0.45 ? band(R, t, 2) : undefined) }); k.px(add(ey, ray((p.ey || 0) + deg), 1.2), VOID);
  if (p.tg) { const m = L(7, 0.6), a = p.ta ?? -6, tip = add(m, ray(a), p.tg); k.tube([m, tip], [2, 1.6], E.fin, { i: 3 }); k.ball(tip, 2.6, 2.4, E.fin, { i: 4, hi: true }); k.mark('fire', tip); }
}
const CHA = {
  d: { BL: 12, BT: 5, BS: 5, FT: 5, FS: 5, NK: 3, side: 1.5, TL: [], ANK: 1 },
  bw: [8, 13, 10], lw: [2.6, 2.2, 1.8], nw: [7, 6], R: { body: E.chame, belly: E.chame, leg: E.chame }, bellyAt: 0.6, sep: E.chame[0],
  mid: (k, g) => { for (let j = 0; j < 6; j++) { const c = add(vlerp(add(g.hip, g.fw, -2), add(g.sh, g.fw, 1), j / 5), g.up, 6 + Math.sin((j / 5) * Math.PI) * 1.2); k.px(c, E.chame[4]); k.px(add(c, [0.5, -1]), E.chame[3]); } for (const t of [0.3, 0.6]) k.line(add(vlerp(g.hip, g.sh, t), g.up, 3), add(vlerp(g.hip, g.sh, t + 0.08), g.up, -2), E.chame[2]); },
  tail: (k, g, p) => { const pts = [add(g.hip, g.fw, -1)]; let a = 270 + (p.tilt || 0) - 10; const cl = p.cl ?? 1; for (let j = 0; j < 10; j++) { a += 8 + cl * (14 + j * 5); pts.push(add(pts[pts.length - 1], ray(a - 90), lerp(4.4, 1.6, j / 9))); } chain(k, pts, 5, 1.2, E.chame, {}); },
  foot: (k, a, far) => { k.dot(add(a, [0.5, 0.6]), E.chame[far ? 2 : 3], 4, 1); k.px(add(a, [-1.5, 0]), E.chame[far ? 1 : 2]); },
  head: (k, g, p) => chamHead(k, g.head, headDeg(p, 0.5), p),
};
const chBase = { hip: [0, 9], tilt: 6, neck: 6, nb: [-1, 0], fb: [-2.5, 0], nf: [13, 0], ff: [11.5, 0], cl: 1 };

// ------------------------------------------------------------------------------------------------ Wyvern Hatchling
// Dog-sized and all wings: a dusk-red body, membranes the light shows through, a barbed tail. It flaps above him and
// spits fire, and now and then folds its wings and drops on him talons first.
function wyvDraw(k, p) {
  const R = E.wyrm, W = E.web, c = [p.x || 0, -(p.y ?? 14)], fw = ray(p.tilt || 0), sh = add(c, fw, 4), hp = add(c, fw, -4);
  if (p.floor) { // dead on the floor: wings spread flat, neck out along the stone
    k.part(() => { wing(k, [c[0] + 1, -4], 172, 0.7, R, { kind: 'membrane', R2: W, span: [9, 11], depth: 8, side: -1, far: true }); }, { sep: R[0] });
    k.part(() => { k.tube([[c[0] - 4, -3.5], [c[0] - 14, -2], [c[0] - 22, -1.5]], [3.4, 2, 1], R, { i: 2 }); k.tube([[c[0] - 5, -3.5], [c[0], -4.5], [c[0] + 5, -3.5]], [5, 6.5, 5], R, { i: 3, fn: (s, u, t) => (s > 0.4 ? band(SB, t, 1) : undefined) }); k.tube([[c[0] + 5, -3], [c[0] + 10, -1.8]], [3.4, 2.6], R); lizHead(k, [c[0] + 12, -2.4], 6, R, { s: 0.75, sn: 7, jaw: 14 }); }, { sep: R[0], sepAll: true });
    k.part(() => { wing(k, [c[0], -5], 160, 0.8, R, { kind: 'membrane', R2: W, span: [9, 12], depth: 9, side: -1 }); }, { sep: R[0] });
    return;
  }
  const wa = p.wa ?? -100, ch = p.ch ?? 0.8, side = (a) => (-Math.sin((a * Math.PI) / 180) < 0 ? 1 : -1);
  k.part(() => { const a = wa + 8; wing(k, add(sh, [-1.5, -2]), a, ch * 0.9, R, { kind: 'membrane', R2: W, span: [8, 10], depth: 9, side: side(a), far: true }); }, { sep: R[0] });
  const leg = (far) => { const lg = p.lg || 0, root = add(hp, [far ? 0 : 1, 2]), kn = add(root, [lg * 4 + 1.5, 4 - lg]), ft = add(kn, [lg * 4 - 1, 4 - lg * 2]); k.tube([root, kn, ft], [3.4, 2.4, 1.6], R, { b: far ? -0.25 : 0 }); for (const d of [-1, 0, 1]) k.line(ft, add(ft, ray(70 - lg * 60 + d * 30), 2.5), E.barn[far ? 2 : 3]); };
  k.part(() => leg(true), { sep: R[0] });
  k.part(() => { const tl = p.tl || 0, pts = [hp]; let a = 180 + (p.tilt || 0) + 8; for (let j = 0; j < 5; j++) { a += -6 + tl * 4 + j * 2; pts.push(add(pts[pts.length - 1], ray(a), 4)); } chain(k, pts, 4, 1.2, R, {}); const t = pts[5], u = unit(pts[4], t), n = perp(u); k.poly([add(t, n, -2.4), add(t, u, 3.5), add(t, n, 2.4), add(t, u, -1)], E.barn, { i: 3 }); }, { sep: R[0] });
  k.part(() => { k.tube([add(hp, fw, -2), c, add(sh, fw, 1.5)], [6, 8, 7], R, { hi: true, fn: (s, u, t) => (s > 0.42 ? band(SB, t, 2) : undefined) }); }, { sep: R[0], sepAll: true });
  k.part(() => leg(false), { sep: R[0], sepAll: true });
  k.part(() => { const nk = p.nk || 0, hd = add(sh, ray(-35 + nk), 6.5); k.tube([add(sh, fw, 1), hd], [4.6, 3.4], R, { fn: (s, u, t) => (s > 0.4 ? band(SB, t, 2) : undefined) }); if (p.gl) k.glow(add(hd, ray(nk * 0.7), 7), 3 + p.gl * 1.5, FL[3], 0.5);
    lizHead(k, hd, nk * 0.7, R, { s: 0.78, sn: 7, jaw: p.jaw, eye: FL[4], glow: (p.gl || 0) > 0.5, under: (L) => k.poly([L(-0.5, -3.4), L(-5, -5.4), L(-1, -1.5)], E.barn, { i: 3 }) }); }, { sep: R[0], sepAll: true });
  k.part(() => { wing(k, sh, wa, ch, R, { kind: 'membrane', R2: W, span: [9, 12], depth: 10, side: side(wa) }); }, { sep: R[0], sepAll: true });
  k.mark('fire', add(sh, ray(-35 + (p.nk || 0)), 14));
}

// ------------------------------------------------------------------------------------------------ Cockatrice
// A rooster's front and a serpent's back half: red comb and wattles, a ruff of fiery hackles, wings that can lift it in
// a leap, and a green scaled tail ending in a barb. It struts, pecks like a pick, and jumps at him with its spurs.
function cockDraw(k, p) {
  const P = E.plume, c = [p.bx || 0, -(p.h ?? 16)], wa = p.wa ?? 185, ch = p.ch ?? 0.6, sd = (a) => (-Math.sin((a * Math.PI) / 180) < 0 ? 1 : -1);
  const legDraw = (far) => { const root = add(c, [far ? -0.5 : 1, 4]), f = far ? p.ff || [-3, 0] : p.fn || [3, 0], r = ikp(root, [f[0], -f[1] - 1.5], 7, 8, -1), s = far ? -1 : 0;
    k.tube([root, r.mid], [3.6, 2.6], P, { i: 2 + s }); k.tube([r.mid, r.end], [1.8, 1.6], GOLD, { i: 3 + s }); k.px(add(r.mid, [-1.2, 2.5]), E.barn[3 + s]);
    const a = r.end, tl = p.tal ? -40 : 0; for (const d of [-25, 0, 20]) k.line(a, add(a, ray(d + tl), 3.6), GOLD[3 + s]); k.line(a, add(a, ray(170), 2), GOLD[2 + s]); };
  k.part(() => { const a = wa + 10; wing(k, add(c, [1, -4]), a, ch * 0.85, P, { kind: 'feather', span: [6, 8], depth: 9, side: sd(a), far: true, feathers: 5 }); }, { sep: P[0] });
  k.part(() => legDraw(true), { sep: P[0] });
  k.part(() => { const tl = p.tl || 0, pts = [add(c, [-6, 1])]; const as = [195, 215, 235, 215, 185, 165]; as.forEach((a, j) => pts.push(add(pts[pts.length - 1], ray(a + tl * (j - 2) * 4), 5 - j * 0.4)));
    chain(k, pts, 5, 1.4, SC, { fn: (s, u, t) => (s > 0.45 ? band(SB, t, 1) : undefined) }); const t = pts[pts.length - 1], u = unit(pts[pts.length - 2], t), n = perp(u); k.poly([add(t, n, -2.2), add(t, u, 3.4), add(t, n, 2.2)], SC, { i: 4 }); }, { sep: P[0] });
  k.part(() => { k.ball(c, 8, 6.4, P, { a: p.bt || -8, i: 2, hi: true }); }, { sep: P[0], sepAll: true });
  k.part(() => legDraw(false), { sep: P[0], sepAll: true });
  k.part(() => {
    const nb = add(c, [4.5, -3.5]), hd = add(c, [8 + (p.nx || 0), -12 + (p.ny || 0)]), nm = vlerp(nb, hd, 0.5);
    k.tube([nb, add(nm, [-1, 0]), hd], [6.4, 5, 3.6], P, { i: 3, fn: (s, u, t) => (s < -0.2 && u > 2 ? band(E.frill, t, 2) : undefined) });
    for (let j = 0; j < 4; j++) k.line(add(nm, [-2 - j * 0.6, -1 + j * 1.6]), add(nm, [-4.5 - j, 2 + j * 1.8]), E.frill[3]);
    const bk = p.bk || 0;
    k.poly([add(hd, [2, -1]), add(hd, [6, 0.4]), add(hd, [2.5, 0.6])], GOLD, { i: 3 }); k.poly([add(hd, [2.2, 1]), add(hd, [5, 1 + bk * 2.5]), add(hd, [2, 2])], GOLD, { i: 2 });
    k.ball(hd, 3.2, 3, P, { i: 3, hi: true });
    for (const [x, y, r] of [[-1.5, -3, 1.6], [0.5, -3.6, 1.8], [2.3, -3, 1.4]]) k.ball(add(hd, [x, y]), r, r, E.comb, { i: 3, hi: true });
    k.ball(add(hd, [2.5, 3]), 1.3, 1.9, E.comb, { i: 2 });
    k.dot(add(hd, [1.4, -0.8]), E.gaze[3], 2, 1); k.px(add(hd, [1.9, -0.8]), VOID);
    if (p.sm) k.smear([add(hd, [-6, -6]), add(hd, [-1, -2]), add(hd, [4, 1])], [1, 2.5, 3.5]);
  }, { sep: P[0], sepAll: true });
  k.part(() => wing(k, add(c, [2, -3]), wa, ch, P, { kind: 'feather', span: [6, 8], depth: 9, side: sd(wa), feathers: 5, R2: E.plume }), { sep: P[0], sepAll: true });
}
const ckBase = { h: 16, nx: 0, ny: 0, wa: 188, ch: 0.55, tl: 0, fn: [3, 0], ff: [-3, 0], bk: 0, bt: -8 };

// ------------------------------------------------------------------------------------------------ Frill Spitter
// Sand-coloured, all legs and tail, it runs upright. Cornered, it throws open a great frill of fire-orange round its
// head, hisses, and spits venom
function frill(k, L, f) {
  if (f < 0.15) { k.poly([L(-1, -3), L(-4, -1), L(-3.5, 2.5), L(-0.5, 2)], E.frill, { i: 2 }); return; }
  const c = L(-1.5, -0.5), rx = 2.5 + 3 * f, ry = 3 + 8.5 * f, pts = [];
  for (let j = 0; j <= 12; j++) { const a = (90 + (j / 12) * 180) * (Math.PI / 180), r = j % 2 ? 1 : 1.16; pts.push(add(c, [Math.cos(a) * rx * r, Math.sin(a) * ry * r])); }
  k.poly(pts, E.frill, { i: 3, fn: (x, y, e) => (e ? E.comb[e > 0 ? 4 : 2] : undefined) });
  for (let j = 1; j < 12; j += 2) k.line(c, vlerp(c, pts[j], 0.92), E.frill[1]);
  k.ball(c, rx * 0.5, ry * 0.3, E.frill, { i: 4 });
}
const FRL = {
  d: { T: 12, UA: 5, FA: 5, TH: 9, SH: 10, ANK: 3, NK: 5, shD: 2, shN: -0.5, shF: 1.5 },
  tw: [7, 6.5, 7.5], aw: [2.6, 2.2, 2], lw: [5, 3.6, 2.6],
  R: { body: SB, belly: E.toadB, arm: SB, leg: SB, skin: SB }, belly: 0.4, sep: SB[0],
  back: (k, g, p) => { if (p.recast?.tail) return; const r = g.at(1, -2.6), tl = p.tl || 0; chain(k, bez(r, [r[0] - 12, r[1] + 3 + tl], [r[0] - 28, Math.min(-1.5, r[1] + 9 - tl)], 6), 4.6, 1, SB, { fn: (s, u, t) => (Math.floor(u / 4) % 2 && s < 0.3 ? band(SB, t, 1) : undefined) }); },
  head: (k, g, p) => lizHead(k, g.head, (p.ha || 0) + ((p.lean || 0) + (p.curl || 0)) * 0.3 - 10, SB, { RB: E.toadB, s: 0.85, sn: 7, jaw: p.jaw, eye: E.gaze[3], under: (L) => frill(k, L, p.fr || 0) }),
  hand: (k, el, h, far) => clawHand(k, el, h, far, SB),
  foot: (k, a, pitch, far) => clawFoot(k, a, pitch, far, SB, 0.9),
  noFarArm: false,
};
const frBase = { hip: [0, 20], lean: 42, curl: 6, an: [40, 50], af: [30, 60], fn: [4, 0, 0], ff: [-4, 0, 0] };

// ------------------------------------------------------------------------------------------------ Ember Tortoise
// A shell like a slag heap with the fire showing in the seams and two chimneys on top. It plods, pulls everything in
// when struck, and lobs molten stones out of the chimneys that bounce along the floor
function tortDraw(k, p) {
  const SH = E.shell, SK = E.toad, x0 = p.x || 0, out = p.out ?? 1, lift = p.lift || 0, heat = p.heat || 0, cy = -(9 + out * 2 + lift), ph = p.ph || 0;
  const legs = (far) => { for (const [lx, o] of far ? [[x0 - 8, 0.5], [x0 + 9, 0]] : [[x0 - 10, 0], [x0 + 7, 0.5]]) { const up = Math.max(0, Math.sin((ph + o) * Math.PI * 2)) * 2.5 * out, top = cy + 6, s = far ? -1 : 0, bot = -up; if (out < 0.2) { k.dot([lx + 1, -1], SK[2 + s], 4, 2); continue; } k.tube([[lx, top], [lx + 0.5, bot - 1.5]], [5.4, 5], SK, { i: 3 + s, flat: true }); for (const nx of [-1.5, 0.5, 2.5]) k.px([lx + nx, bot - 0.5], E.barn[3 + s]); } };
  k.part(() => legs(true), { sep: SK[0] });
  if (out > 0.2) k.part(() => { const nb = [x0 + 12, cy + 3], hd = [x0 + 13 + out * 8, cy + 1 - out * 2 + (p.hy || 0)]; k.tube([nb, hd], [5.2, 4.2], SK, { i: 3, fn: (s, u, t) => (s > 0.3 ? band(E.toadB, t, 2) : undefined) });
    k.ball(hd, 3.4, 2.8, SK, { i: 3, hi: true }); k.poly([add(hd, [1.5, -1]), add(hd, [5, 0.4]), add(hd, [4, 2]), add(hd, [1.5, 1.6])], E.barn, { i: 2 }); k.dot(add(hd, [1, -1]), FL[4], 2, 1); k.px(add(hd, [1.5, -1]), VOID);
    if (p.jaw) k.line(add(hd, [2, 1]), add(hd, [4.5, 1.6]), E.ink[1]); }, { sep: SK[0] });
  k.part(() => {
    k.ball([x0, cy], 17, 11.5, SH, { i: 3, hi: true, cut: (u, v) => v > 0.5, fn: (u, v, t) => { const fv = (v + 1) * 2.3, row = Math.floor(fv), fu = (u + 1) * (3.2 - row * 0.35) + (row % 2) * 0.5, col = Math.floor(fu); if (fu % 1 < 0.13 || fv % 1 < 0.15) return heat > 0.3 && hash(col, row, 5) > 0.3 ? FL[clamp(Math.round(1 + heat), 1, 4)] : SH[1]; return (fu % 1) > 0.3 && (fu % 1) < 0.7 && (fv % 1) > 0.35 && (fv % 1) < 0.7 ? band(SH, t + 0.12, 3, true) : undefined; } });
    k.tube([[x0 - 16.5, cy + 5.6], [x0, cy + 6.8], [x0 + 16.5, cy + 5.6]], [3, 3, 3], SH, { i: 4, flat: true });
    for (const [vx, h] of [[-5, 4], [4, 5]]) { const b = [x0 + vx, cy - 10.5]; k.tube([b, add(b, [0.5, -h])], [4.4, 3.6], E.basil, { i: 2, flat: true }); k.dot(add(b, [0.5, -h - 0.5]), heat > 0.4 ? FL[3 + Math.min(2, Math.round(heat))] : FL[1], 3, 1); if (p.puff && vx === 4) { k.glow(add(b, [1, -h - 4]), 3 + p.puff * 3, p.fire ? FL[3] : E.basil[3], 0.6); if (p.fire) k.ball(add(b, [0.5, -h - 3]), 2.4, 3.6, FL, { i: 4 }); } }
    k.mark('fire', [x0 + 4.5, cy - 16]);
  }, { sep: SH[0], sepAll: true });
  k.part(() => legs(false), { sep: SK[0], sepAll: true });
}

// ------------------------------------------------------------------------------------------------ missiles
const flameShot = (k, a, f) => {
  const r = 4 + f * 1.9, c = [0, -f * 1.1];
  k.ball(c, r * 1.2, r * 0.85, FL, { fn: (u, v, t, x, y) => { const d = Math.sqrt(u * u + v * v); if (d > 0.62 && bayer(x, y) < (d - 0.62) * 2.6 + f * 0.08) return 0; if (f >= 5) return d < 0.5 ? FL[1] : E.basil[2]; const heat = (1 - d) * 1.35 - f * 0.14 + (t - 0.5) * 0.4; return FL[clamp(Math.floor(heat * 5) + 1, 0, 5)]; } });
  if (f < 5) for (let j = 0; j < 3; j++) k.ball(add(c, [-r * 0.6 + j * r * 0.6, -r * 0.75 - ((f + j) % 2) * 1.5]), 1.4, 2.4, FL, { i: 4 - (j % 2) });
};
const emberShot = (k, a, f) => { k.ball([0, 0], 2.2, 2, FL, { i: 4, hi: true }); k.px([-2 - f, 1], FL[2]); k.px([-3, -1 + f], FL[1]); };

// ------------------------------------------------------------------------------------------------ the kinds
export const KINDS = {
  lizardman: {
    name: 'Lizard Sentinel', cell: [128, 96, 56, 84], base: lzBase, draw: (k, p) => biped(k, LIZ, p), leap: leapBiped,
    anims() {
      const b = lzBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(14, {}), fr(12, { hip: [0, H - 0.4], lean: 9, tl: 1, sh: 3.6 }), fr(14, { hip: [0, H - 0.6], lean: 10, tl: 2, tg: 1, jaw: 3 }), fr(12, { hip: [0, H - 0.3], tl: 1 })] },
        move: walkBiped(b, { stride: 10, lift: 3, bob: 1.2, swing: 8, n: 8, dur: 6, keepFar: true, extra: (t) => ({ tl: 2.5 * S(t), wa: -40 + 6 * S(t), sw: S(t) }) }),
        attack: { hit: [4, 5], box: [6, -50, 38, 48], frames: [
          fr(7, { an: [120, 30], wa: -130, lean: 2, curl: 0, ha: -4, af: [70, 20], sh: 4 }),
          fr(8, { hip: [-1.5, H + 0.4], an: [165, 25], wa: -170, lean: -6, curl: -4, ha: -8, fn: [5, 0, 0], ff: [-6, 0, 0], af: [80, 10], sh: 4.5 }),
          fr(6, { hip: [-2, H + 0.5], an: [170, 22], wa: -176, lean: -8, curl: -5, ha: -9, fn: [5, 0, 0], ff: [-6, 0, 0], af: [80, 10], sh: 4.5, jaw: 14 }),
          fr(2, { hip: [0, H], an: [140, -10], wa: -90, lean: 6, curl: 2, fn: [7, 0, 0], ff: [-6, 0, 0], jaw: 18, af: [60, 20], sm: [-170, -90] }),
          fr(3, { hip: [3, H - 1.5], an: [95, -20], wa: 0, lean: 18, curl: 8, ha: 6, fn: [10, 0, 0], ff: [-6, 0, 12], jaw: 18, af: [40, 30], sm: [-110, 0], sw: -2 }),
          fr(3, { hip: [4, H - 2], an: [55, -15], wa: 55, lean: 24, curl: 10, ha: 8, fn: [11, 0, 0], ff: [-6, 0, 16], af: [30, 30], sm: [0, 55], sw: -2 }),
          fr(14, { hip: [4, H - 2], an: [35, -5], wa: 75, lean: 26, curl: 10, ha: 8, fn: [11, 0, 0], ff: [-6, 0, 16], af: [30, 30] }),
          fr(8, { hip: [2, H - 1], an: [40, 30], wa: 10, lean: 16, curl: 6, fn: [8, 0, 0], ff: [-5, 0, 6], af: [50, 30] }),
          fr(6, {}),
        ] },
        guard: { frames: [fr(4, { af: [115, 0], sh: 5, an: [30, 40], wa: -20, lean: 2, ha: -4, hip: [-1, H - 0.5] }), fr(44, { af: [122, -6], sh: 5.6, an: [28, 40], wa: -22, lean: 0, ha: -6, hip: [-1.5, H - 0.8], fn: [5, 0, 0], ff: [-6, 0, 0] })] },
        hurt: { frames: lizHurt(b) },
        death: { frames: lizDeath(b, lzDown) },
      };
    },
  },
  lizjavelin: {
    name: 'Lizard Javelineer', cell: [128, 96, 56, 84], base: jvBase, draw: (k, p) => biped(k, JAV, p), leap: leapBiped,
    anims() {
      const b = jvBase, H = b.hip[1];
      return {
        idle: { loop: true, frames: [fr(12, {}), fr(12, { hip: [0, H - 0.4], tl: 1, fan: 0.3 }), fr(10, { hip: [0, H - 0.6], tl: 2, tg: 1, jaw: 3 }), fr(12, { hip: [0, H - 0.3], tl: 1 })] },
        move: walkBiped(b, { stride: 12, lift: 3.5, bob: 1.4, swing: 14, n: 8, dur: 5, extra: (t) => ({ tl: 3 * S(t), wa: -84 + 5 * S(t), sw: S(t) * 1.5, an: [20 - 6 * S(t), 70] }) }),
        attack: { hit: 4, frames: [
          fr(6, { an: [60, 80], wa: -30, lean: 6, ha: -2 }),
          fr(8, { hip: [-2, H], an: [-120, -50], wa: -12, lean: -6, curl: -6, ha: -4, af: [100, 10], fn: [6, 0, 0], ff: [-6, 0, 0], fan: 1 }),
          fr(10, { hip: [-3, H - 0.4], an: [-135, -50], wa: -14, lean: -10, curl: -8, ha: -6, af: [105, 5], fn: [6, 0, 0], ff: [-7, 0, 0], fan: 1.4, jaw: 10 }),
          fr(2, { hip: [0, H], an: [170, -10], wa: -16, lean: 4, curl: 2, af: [40, 20], fn: [7, 0, 0], ff: [-6, 0, 6], fan: 1, sm: 1 }),
          fr(3, { hip: [3, H - 1], an: [120, -20], wa: -10, lean: 18, curl: 8, af: [-20, 30], fn: [9, 0, 0], ff: [-5, 0, 14], jv: 0, sm: 1 }),
          fr(12, { hip: [3, H - 1.5], an: [60, 0], lean: 22, curl: 10, af: [-30, 30], fn: [9, 0, 0], ff: [-5, 0, 16], jv: 0 }),
          fr(8, { hip: [1, H - 0.5], an: [-60, -40], lean: 12, jv: 0 }),
          fr(8, { an: [-30, 60], wa: -84 }),
        ] },
        hurt: { frames: lizHurt(b) },
        death: { frames: lizDeath(b, { ...lzDown, wa: 0 }) },
      };
    },
  },
  drakeshaman: {
    name: 'Ember Shaman', cell: [112, 112, 48, 100], base: shBase, draw: (k, p) => biped(k, SHAM, p), leap: leapBiped,
    anims() {
      const b = shBase, H = b.hip[1], down = { hip: [2, 4.5], lean: 88, curl: 0, ha: 12, jaw: 6, anT: [26, 1], afT: [22, 1], wa: 4, fn: [-14, 0.5, 0], ff: [-16, 0.5, 0], fl: 0.2 };
      return {
        idle: { loop: true, frames: [fr(10, {}), fr(10, { hip: [0, H - 0.3], fl: 1.2, af: [50, 60], jaw: 4 }), fr(10, { hip: [0, H - 0.5], fl: 0.9, af: [60, 50], jaw: 8 }), fr(10, { hip: [0, H - 0.2], fl: 1.1, af: [45, 60] })] },
        move: walkBiped(b, { stride: 7, lift: 2, bob: 1, swing: 0, n: 8, dur: 8, keepFar: true, extra: (t) => ({ anT: [15 + S(t), 25 + Math.abs(S(t))], fl: 1 + 0.2 * S(t * 2), sw: S(t) * 1.5 }) }),
        attack: { hit: 3, frames: [
          fr(8, { anT: [12, 34], afT: [8, 31], wa: -96, lean: 10, curl: 4, ha: -8, fl: 1.4, jaw: 8 }),
          fr(10, { hip: [-1, H + 0.5], anT: [10, 46], afT: [6, 42], wa: -100, lean: -2, curl: -4, ha: -16, fl: 2, jaw: 22 }),
          fr(10, { hip: [-1, H + 0.6], anT: [10, 47], afT: [6, 43], wa: -100, lean: -4, curl: -6, ha: -18, fl: 2.4, jaw: 26 }),
          fr(3, { hip: [2, H - 4], anT: [20, 14], afT: [17, 18], wa: -90, lean: 40, curl: 14, ha: 6, fl: 1.6, jaw: 10, slam: 1, fn: [6, 0, 0], ff: [-5, 0, 0] }),
          fr(16, { hip: [2, H - 4], anT: [20, 13.5], afT: [17, 17.5], wa: -90, lean: 42, curl: 14, ha: 8, fl: 1.2, jaw: 6, fn: [6, 0, 0], ff: [-5, 0, 0] }),
          fr(10, { hip: [1, H - 2], anT: [14, 20], lean: 30, fl: 1 }),
          fr(6, {}),
        ] },
        hurt: { frames: [fr(3, { hip: [-1.5, H], lean: 8, curl: -4, ha: -16, jaw: 20, anT: [8, 28], af: [100, 40], fl: 1.6 }), fr(8, { hip: [-2, H - 0.5], lean: 14, curl: 2, ha: -8, jaw: 10 }), fr(5, {})] },
        death: { frames: [fr(5, { hip: [-2, H], lean: 0, curl: -8, ha: -22, jaw: 26, anT: [6, 36], af: [130, 30], fl: 2 }), fr(8, { hip: [-1, H - 8], lean: 20, curl: 12, ha: 2, jaw: 14, anT: [12, 14], af: [30, 20], fl: 1, fn: [5, 0, 0], ff: [-4, 0, 0] }),
          fr(6, { hip: [0, 10], lean: 50, curl: 12, ha: 8, jaw: 10, anT: [20, 6], af: [60, 10], fl: 0.6, fn: [-6, 0, 0], ff: [-8, 0, 0] }), fr(5, { ...down, hip: [2, 6], lean: 76 }), fr(30, down), ...fade(fr(5, down))] },
      };
    },
    shots: { pillar: { n: 10, dur: 5, cell: [40, 112, 20, 104], draw: (k, a, f) => {
      if (f < 4) { k.glow([0, -1.5], 7 + f * 2.5, FL[f < 2 ? 1 : 2], 0.5); for (let j = 0; j < 2 + f; j++) { const x = -6 + j * 4 + (f % 2), h = 2 + ((j * 3 + f) % 4); k.ball([x, -h * 0.6], 1.2, h * 0.6, FL, { i: 3 + (j % 2) }); } return; }
      if (f >= 8) { for (let j = 0; j < 6; j++) k.px([((j * 7 + f * 3) % 14) - 7, -10 - j * 9 - (f - 8) * 8], FL[3 - (j % 3)]); k.glow([0, -2], 6, E.basil[2], 0.5); return; }
      const H = [46, 84, 88, 74][f - 4], w = [12, 16, 16, 13][f - 4];
      k.tube([[0, 0], [((f % 2) - 0.5) * 2, -H * 0.5], [0, -H]], [w, w * 0.85, 3], FL, { flat: true, fn: (s, u, t, x, y) => { const as = Math.abs(s), top = u / H; if (as > 0.75 && bayer(x, y) < 0.5) return 0; if (top > 0.82 && bayer(x, y + f) < (top - 0.82) * 4) return 0; return FL[as < 0.3 ? 5 - (f % 2) : as < 0.65 ? 4 : as < 0.85 ? 3 : 2]; } });
      for (let j = 0; j < 4; j++) k.ball([((j * 5 + f * 3) % 12) - 6, -10 - j * 16 - (f % 2) * 3], 1.4, 3, FL, { i: 4 });
      k.glow([0, -2], 12, FL[2], 0.5);
    } } },
  },
  salamander: {
    name: 'Forge Salamander', cell: [112, 56, 48, 46], base: salBase, draw: (k, p) => quad(k, SAL, p), leap: leapQuad,
    anims() {
      const b = salBase, H = b.hip[1];
      const breath = (j) => fr(5, { hip: [1, H], tilt: 0, neck: 2 + (j % 2) * 2, hx: 1, glow: 2 + (j % 2) * 0.3, jaw: 32 + (j % 2) * 4, tail: [10, 6, 2, -4, -8] });
      return {
        idle: { loop: true, frames: [fr(14, {}), fr(10, { tail: [12, 6, 2, -4, -8], glow: 0.3, hip: [0, H + 0.3] }), fr(12, { tail: [12, 8, 4, -2, -10], glow: 0.5, hip: [0, H + 0.4], jaw: 4 }), fr(10, { tail: [10, 6, 0, -8, -6], glow: 0.2 })] },
        move: walkQuad(b, SAL.d, { stride: 7, lift: 2, n: 8, dur: 5, extra: (t) => ({ hy: 0.8 * S(t), tail: [10 + 8 * S(t), 4 - 8 * S(t), 8 * S(t), -6 - 4 * S(t), -6], tilt: S(t * 2) * 1 }) }),
        attack: { hit: [3, 4, 5, 6, 7, 8], frames: [
          fr(8, { tilt: 6, neck: 30, hx: -2, glow: 0.6, jaw: 4, hip: [-1, H + 0.5] }),
          fr(10, { tilt: 9, neck: 40, hx: -3, hy: -1, glow: 1.2, jaw: 8, hip: [-1.5, H + 1] }),
          fr(8, { tilt: 10, neck: 44, hx: -3.5, hy: -1.5, glow: 1.6, jaw: 10, hip: [-1.5, H + 1] }),
          ...[0, 1, 2, 3, 4, 5].map(breath),
          fr(10, { tilt: 2, neck: 6, jaw: 8, glow: 0.4 }), fr(6, {}),
        ] },
        hurt: { frames: [fr(3, { tilt: 8, neck: 40, jaw: 24, hip: [-1.5, H], tail: [-6, -6, 0, 6, 6] }), fr(8, { tilt: 4, neck: 24, jaw: 10, tail: [4, 0, 0, 0, 0] })] },
        death: { frames: [fr(4, { tilt: 10, neck: 50, jaw: 30, glow: 1.2, tail: [-10, -10, -6, 0, 6] }), fr(6, { hip: [0, 4], tilt: 2, neck: 20, jaw: 20, glow: 0.5, nb: [-3, 0], fb: [-6, 0], nf: [20, 0], ff: [18, 0] }),
          fr(30, { hip: [0, 3], tilt: -2, neck: -12, hy: 2, jaw: 10, glow: 0, nb: [-4, 0], fb: [-7, 0], nf: [21, 0], ff: [19, 0], tail: [4, 2, 0, 0, 0] }), ...fade(fr(5, { hip: [0, 3], tilt: -2, neck: -12, hy: 2, jaw: 10, nb: [-4, 0], fb: [-7, 0], nf: [21, 0], ff: [19, 0], tail: [4, 2, 0, 0, 0] }))] },
      };
    },
    shots: { flame: { n: 6, dur: 4, cell: [48, 48, 24, 24], draw: flameShot } },
  },
  firenewt: {
    name: 'Fire Newt', cell: [64, 40, 24, 32], base: ntBase, draw: (k, p) => quad(k, NEWT, p), leap: leapQuad,
    anims() {
      const b = ntBase, H = b.hip[1], flat = { hip: [0, 2], neck: 0, hy: 1, tail: [2, 2, 2, 2], nb: [-2.5, 0], fb: [-4, 0], nf: [12.5, 0], ff: [11.5, 0] };
      return {
        idle: { loop: true, frames: [fr(14, {}), fr(10, { tail: [-10, -14, -14, -12], neck: 18, hip: [0, H + 0.3] }), fr(12, { tail: [-6, -10, -10, -8], neck: 16, jaw: 3 })] },
        move: walkQuad(b, NEWT.d, { stride: 5, lift: 1.4, n: 6, dur: 3, extra: (t) => ({ tail: [-8 + 6 * S(t), -12, -12 - 6 * S(t), -10], hy: 0.4 * S(t) }) }),
        crouch: { frames: [fr(6, { hip: [-1, 2.5], tilt: 8, neck: 24, tail: [-4, -6, -6, -6], nb: [0, 0], fb: [-1, 0] })] },
        air: { loop: true, frames: [fr(4, { hip: [0, 5], tilt: 10, neck: 20, tail: [-20, -10, 0, 6], nb: [-5, 3], fb: [-6, 3], nf: [13, 4], ff: [12, 3] }), fr(4, { hip: [0, 5], tilt: 8, neck: 18, tail: [-18, -8, 2, 8], nb: [-5.5, 3.5], fb: [-6.5, 3], nf: [13.5, 4.5], ff: [12.5, 3.5] })] },
        land: { frames: [fr(4, { hip: [0, 2.5], tilt: -6, neck: 4, tail: [0, -4, -6, -6] }), fr(4, {})] },
        attack: { hit: 2, frames: [fr(6, { tilt: 10, neck: 34, hx: -1, glow: 0.8, jaw: 6 }), fr(6, { tilt: 12, neck: 40, hx: -1.5, glow: 1.4, jaw: 10 }), fr(4, { tilt: 4, neck: 20, hx: 1, glow: 1, jaw: 34 }), fr(8, { tilt: 2, neck: 16, jaw: 16 }), fr(6, {})] },
        hurt: { frames: [fr(3, { tilt: 10, neck: 40, jaw: 24, tail: [-20, -20, -10, 0] }), fr(6, { neck: 20, jaw: 6 })] },
        death: { frames: [fr(4, { tilt: 14, neck: 50, jaw: 30, tail: [-24, -20, -10, 0] }), fr(30, { ...flat, jaw: 12 }), ...fade(fr(5, { ...flat, jaw: 12 }))] },
      };
    },
    shots: { ember: { n: 2, dur: 3, cell: [16, 16, 8, 8], draw: emberShot } },
  },
  cinderdrake: {
    name: 'Cinder Drake', cell: [160, 80, 72, 70], base: cnBase, draw: (k, p) => quad(k, CIN, p), leap: leapQuad,
    anims() {
      const b = cnBase, H = b.hip[1], low = { hip: [0, 15.5], tilt: -6, neck: -16, hy: 2.5, heat: 1.5, tail: [-4, -4, -2, 0] }, down = { hip: [0, 7], tilt: -3, neck: -16, hy: 2, jaw: 6, heat: 0, nb: [4, 0], fb: [-9, 0], nf: [27, 0], ff: [15, 0], tail: [6, 4, 2, 0] };
      return {
        idle: { loop: true, frames: [fr(16, {}), fr(12, { hip: [0, H + 0.4], neck: 20, puff: 1, heat: 0.4 }), fr(10, { hip: [0, H + 0.5], neck: 21, puff: 1.6, heat: 0.6, tail: [8, 6, 2, -4] }), fr(14, { hip: [0, H + 0.2], tail: [4, 2, 2, 0] })] },
        move: walkQuad(b, CIN.d, { stride: 10, lift: 3, n: 8, dur: 7, bob: 1.4, extra: (t) => ({ neck: 18 + 3 * S(t * 2), tail: [6 + 4 * S(t), 4 - 4 * S(t), 2, -2] }) }),
        paw: { frames: [fr(6, { tilt: -4, neck: -6, hy: 2, nf: [24, 4] }), fr(5, { tilt: -5, neck: -8, nf: [15, 0.5], puff: 1, heat: 0.6 }), fr(6, { tilt: -5, neck: -8, nf: [24, 4], heat: 0.8 }), fr(5, { tilt: -6, neck: -10, nf: [14, 0.5], puff: 1.6, heat: 1.2 }), fr(12, { ...low, hip: [-2, 16], jaw: 10, puff: 2 })] },
        charge: { ...walkQuad({ ...b, hip: low.hip }, CIN.d, { stride: 16, lift: 4.5, n: 6, dur: 4, gallop: true, extra: (t) => ({ ...low, hip: [0, 15.5 + S(t) * 1.2], tilt: -6 + 2 * S(t), jaw: 12 }) }), hit: [0, 1, 2, 3, 4, 5], box: [6, -34, 30, 32] },
        skid: { frames: [fr(4, { hip: [2, 15], tilt: 6, neck: 6, nf: [28, 0], ff: [26, 0], nb: [3, 0], fb: [1, 0], jaw: 16, heat: 1 }), fr(10, { hip: [2, 15.5], tilt: 5, neck: 8, nf: [27, 0], ff: [25, 0], nb: [3, 0], fb: [1, 0], jaw: 10, puff: 2, heat: 0.8 }), fr(10, { tilt: 2, puff: 1, heat: 0.4 }), fr(6, {})] },
        hurt: { frames: [fr(3, { tilt: 6, neck: 30, jaw: 20, hip: [-1.5, H], heat: 1.6 }), fr(8, { tilt: 3, neck: 22, jaw: 10, heat: 0.8 })] },
        death: { frames: [fr(5, { tilt: 10, neck: 40, jaw: 30, heat: 2 }), fr(8, { hip: [0, 12], tilt: 4, neck: 10, jaw: 20, heat: 1.2, nb: [0, 0], fb: [-3, 0], nf: [20, 0], ff: [17, 0] }), fr(6, { ...down, hip: [0, 8.5], jaw: 12, heat: 0.6 }), fr(36, down), ...fade(fr(6, down))] },
      };
    },
  },
  wyvernling: {
    name: 'Wyvern Hatchling', cell: [96, 80, 48, 62], base: { y: 14, tilt: -4, wa: -100, ch: 0.8 }, draw: wyvDraw,
    anims() {
      const flap = (d) => [fr(d + 1, { wa: -95, ch: 0.85, y: 13 }), fr(d, { wa: -165, ch: 0.45, y: 14, tl: 1 }), fr(d + 1, { wa: 125, ch: 0.95, y: 15.5, tl: 0 }), fr(d, { wa: -170, ch: 0.5, y: 14.5, tl: -1 })];
      return {
        move: { loop: true, frames: flap(4), speed: 1 },
        idle: { loop: true, frames: flap(6) },
        attack: { hit: 4, frames: [fr(6, { wa: -95, ch: 0.85, nk: -25, jaw: 4, y: 13 }), fr(6, { wa: -165, ch: 0.45, nk: -35, jaw: 10, gl: 1 }), fr(5, { wa: 125, ch: 0.95, nk: -30, jaw: 14, gl: 1.5, y: 15.5 }), fr(4, { wa: -170, ch: 0.5, nk: -32, jaw: 16, gl: 2 }), fr(3, { wa: -95, ch: 0.85, nk: 10, jaw: 34, gl: 2, y: 13 }), fr(6, { wa: -165, ch: 0.45, nk: 8, jaw: 26 }), fr(6, { wa: 125, ch: 0.95, nk: 0, jaw: 8, y: 15.5 }), fr(5, { wa: -170, ch: 0.5 })] },
        dive: { loop: true, hit: [0, 1], box: [-4, -20, 26, 22], frames: [fr(4, { wa: 168, ch: 0.35, tilt: 22, lg: 1, jaw: 20, nk: 30 }), fr(4, { wa: 162, ch: 0.4, tilt: 22, lg: 1.2, jaw: 24, nk: 30 })] },
        hurt: { frames: [fr(3, { wa: -120, ch: 0.6, tilt: -20, nk: -30, jaw: 20, y: 15 }), fr(6, { wa: 150, ch: 0.7, tilt: -10, nk: -10, jaw: 10 })] },
        death: { frames: [fr(4, { wa: -110, ch: 0.9, tilt: -25, nk: -40, jaw: 30 }), fr(10, { wa: 100, ch: 0.7, tilt: 20, nk: 30, jaw: 16, y: 12 }), fr(10, { wa: -150, ch: 0.6, tilt: 40, nk: 50, y: 10, lg: -1 }), fr(36, { floor: 1 }), ...fade(fr(5, { floor: 1 }))] },
      };
    },
    shots: { fireball: { angles: HALF, n: 2, dur: 3, cell: [40, 40, 20, 20], draw: (k, a, f) => { const u = ray(a); k.tube([[0, 0], add([0, 0], u, -5), add([0, 0], u, -10 - f * 2)], [6, 4, 0.6], FL, { fn: (s, uu) => FL[clamp(5 - Math.floor(uu / 3) - (Math.abs(s) > 0.6 ? 1 : 0), 1, 5)] }); k.ball([0, 0], 3.2, 3.2, FL, { i: 4, hi: true }); k.px(add(add([0, 0], u, -6), perp(u), f ? 2 : -2), FL[2]); } } },
  },
  basilisk: {
    name: 'Basilisk', cell: [160, 64, 72, 54], base: bsBase, draw: (k, p) => quad(k, BAS, p), leap: leapQuad,
    anims() {
      const b = bsBase, H = b.hip[1], down = { hip: [0, 3.5], tilt: -2, neck: -10, hy: 2, jaw: 14, nb: [-3, 0], fb: [-6, 0], nf: [26, 0], ff: [24, 0], nm: [13, 0], fm: [10, 0], tail: [4, 2, 0, 0, 0] };
      const mids = (t) => ({ nm: [12 + 4 * Cc(t + 0.5), Math.max(0, S(t + 0.5)) * 2], fm: [10 + 4 * Cc(t), Math.max(0, S(t)) * 2] });
      return {
        idle: { loop: true, frames: [fr(16, {}), fr(12, { neck: 20, hip: [0, H + 0.3], tail: [8, 4, 2, -4, -6] }), fr(14, { neck: 18, hip: [0, H + 0.4], jaw: 4 })] },
        move: walkQuad(b, BAS.d, { stride: 8, lift: 2, n: 8, dur: 6, extra: (t) => ({ ...mids(t), tail: [6 + 6 * S(t), 2 - 6 * S(t), 6 * S(t), -4, -4], hy: 0.6 * S(t) }) }),
        attack: { hit: [4, 5, 6], frames: [
          fr(8, { tilt: 8, neck: 34, cr: 0.6, gz: 0.3, hip: [-1, H + 0.5] }), fr(10, { tilt: 12, neck: 42, cr: 1, gz: 0.7, jaw: 6, hip: [-2, H + 1] }), fr(10, { tilt: 12, neck: 44, cr: 1.2, gz: 1, jaw: 8, hip: [-2, H + 1] }), fr(3, { tilt: 4, neck: 12, cr: 1.3, gz: 1.4, jaw: 12 }),
          fr(8, { tilt: 3, neck: 8, cr: 1.3, gz: 1.4, jaw: 12 }), fr(8, { tilt: 3, neck: 8, cr: 1.2, gz: 1.6, jaw: 14 }), fr(8, { tilt: 3, neck: 8, cr: 1.3, gz: 1.4, jaw: 12 }), fr(10, { tilt: 2, neck: 14, cr: 0.4, gz: 0.2, jaw: 4 }), fr(6, {}),
        ] },
        bite: { hit: [3, 4], box: [16, -20, 24, 18], frames: [fr(6, { tilt: 4, neck: 30, hx: -3, jaw: 10, cr: 0.6 }), fr(6, { tilt: 6, neck: 36, hx: -4, jaw: 24, cr: 1 }), fr(3, { tilt: 6, neck: 36, hx: -4.5, jaw: 28, cr: 1 }), fr(3, { hip: [3, H - 0.5], tilt: -4, neck: -6, hx: 5, jaw: 32, cr: 0.6 }), fr(5, { hip: [4, H - 0.5], tilt: -5, neck: -8, hx: 6, jaw: 4 }), fr(10, { hip: [2, H], neck: 4, jaw: 2 }), fr(6, {})] },
        hurt: { frames: [fr(3, { tilt: 8, neck: 40, jaw: 24, hip: [-1.5, H], cr: 1.4 }), fr(8, { tilt: 4, neck: 26, jaw: 10, cr: 0.6 })] },
        death: { frames: [fr(5, { tilt: 12, neck: 50, jaw: 30, cr: 1.5, gz: 1 }), fr(8, { hip: [0, 6], tilt: 4, neck: 20, jaw: 24, cr: 0.6, gz: 0.4 }), fr(36, down), ...fade(fr(5, down))] },
      };
    },
    shots: { gaze: { n: 4, dur: 3, cell: [176, 32, 4, 16], draw: (k, a, f) => {
      const L = 150; k.tube([[0, 0], [L, 0]], [8 + (f % 2) * 1.5, 6], E.gaze, { flat: true, fn: (s, u, t, x, y) => { const as = Math.abs(s), tl = u / L; if (tl > 0.8 && bayer(x, y) < (tl - 0.8) * 5) return 0; if (as > 0.7 && bayer(x, y) < 0.5) return 0; const ring = ((u - f * 4) % 14 + 14) % 14 < 2.5; return E.gaze[as < 0.3 ? 4 : ring ? 4 : as < 0.65 ? 3 : 2]; } });
      k.glow([2, 0], 7, E.gaze[3], 0.6);
    } } },
  },
  monitor: {
    name: 'Pit Monitor', cell: [160, 56, 88, 46], base: mnBase, draw: (k, p) => quad(k, MON, p), leap: leapQuad,
    anims() {
      const b = mnBase, H = b.hip[1], down = { hip: [0, 3], tilt: -2, neck: -10, hy: 2, jaw: 14, nb: [-3, 0], fb: [-6, 0], nf: [22, 0], ff: [20, 0], tail: [4, 2, 0, 0, 0] };
      return {
        idle: { loop: true, frames: [fr(14, {}), fr(4, { tg: 0.6, neck: 12 }), fr(4, { tg: 1, neck: 12 }), fr(4, { tg: 0.5, neck: 12 }), fr(14, { neck: 10, hip: [0, H + 0.3] }), fr(10, { neck: 6, tail: [8, 5, 2, -2, -4] })] },
        move: walkQuad(b, MON.d, { stride: 9, lift: 2, n: 8, dur: 5, extra: (t) => ({ hy: 1.2 * S(t), tail: [5 + 8 * S(t), 3 - 8 * S(t), 8 * S(t), -2 - 6 * S(t), -3], tg: t === 0.5 ? 0.8 : 0 }) }),
        attack: { hit: [3, 4], box: [16, -18, 26, 16], frames: [fr(6, { tilt: 4, neck: 26, hx: -3, jaw: 8 }), fr(8, { tilt: 6, neck: 30, hx: -4, jaw: 22 }), fr(3, { tilt: 6, neck: 32, hx: -4.5, jaw: 26 }), fr(3, { hip: [4, H - 0.5], tilt: -4, neck: -4, hx: 6, jaw: 30 }), fr(5, { hip: [5, H - 0.5], tilt: -5, neck: -6, hx: 7, jaw: 4 }), fr(10, { hip: [2, H], neck: 4, jaw: 2 }), fr(6, {})] },
        whip: { hit: [2, 3], box: [-64, -26, 56, 26], frames: [
          fr(7, { tail: [-12, -14, -16, -14, -10], neck: 14, tilt: -3, hx: -1 }), fr(7, { tail: [-18, -20, -22, -20, -14], neck: 18, tilt: -4, hx: -1.5, ha: -10 }),
          fr(3, { tail: [-2, 4, 6, 6, 4], neck: 2, tilt: 3, sm: [[-36, -34], [-46, -16], [-44, -3]] }), fr(4, { tail: [6, 6, 4, 0, -2], neck: 2, tilt: 3 }), fr(10, { tail: [8, 6, 2, -2, -4] }), fr(6, {})] },
        hurt: { frames: [fr(3, { tilt: 8, neck: 34, jaw: 24, hip: [-1.5, H], tail: [-6, -6, 0, 6, 6] }), fr(8, { tilt: 4, neck: 20, jaw: 10 })] },
        death: { frames: [fr(5, { tilt: 12, neck: 46, jaw: 30, tail: [-10, -10, -6, 0, 6] }), fr(6, { hip: [0, 5], tilt: 2, neck: 16, jaw: 24 }), fr(36, down), ...fade(fr(5, down))] },
      };
    },
  },
  chameleon: {
    name: 'Veil Chameleon', cell: [160, 64, 40, 52], base: chBase, draw: (k, p) => quad(k, CHA, p), leap: leapQuad,
    anims() {
      const b = chBase, H = b.hip[1], walk = walkQuad(b, CHA.d, { stride: 6, lift: 2.4, n: 8, dur: 7, extra: (t) => ({ hip: [S(t) * 1.2, H], ey: 30 * S(t * 2), cl: 1 + 0.15 * S(t) }) });
      const down = { hip: [0, 3.5], tilt: -4, neck: -8, hy: 2, jaw: 14, nb: [-3, 0], fb: [-5, 0], nf: [16, 0], ff: [14, 0], cl: 0.4 };
      return {
        idle: { loop: true, frames: [fr(12, {}), fr(8, { hip: [1, H], ey: 40 }), fr(10, { hip: [-0.8, H], ey: -30, cl: 1.1 }), fr(10, { ey: 10 })] },
        move: walk,
        vanish: { frames: [...[0.25, 0.5].map((d) => ({ ...fr(5, { ey: 20 }), o: { dissolve: d } })), { ...fr(5, { ey: 20 }), o: { veil: { c: E.chame[5], keep: 0.9 } } }, { ...fr(5, { ey: 20 }), o: { veil: { c: E.chame[5], keep: 0.7 } } }] },
        sneak: { ...walk, frames: walk.frames.map((f) => ({ ...f, o: { veil: { c: E.chame[5], keep: 0.55 } } })) },
        appear: { frames: [{ ...fr(4, { ey: 0 }), o: { veil: { c: E.chame[5], keep: 0.9 } } }, ...[0.55, 0.3].map((d) => ({ ...fr(4, { ey: 0 }), o: { dissolve: d } }))] },
        attack: { hit: [3, 4], box: [12, -22, 72, 16], frames: [fr(8, { hip: [-1.5, H], ey: 0, tilt: 10, neck: 16, cl: 1.2 }), fr(8, { hip: [-2.5, H], ey: 0, tilt: 12, neck: 18, jaw: 10, cl: 1.3 }), fr(2, { hip: [1, H], jaw: 22, tg: 34, ta: -4 }), fr(3, { hip: [2, H], jaw: 26, tg: 72, ta: -6 }), fr(4, { hip: [2, H], jaw: 26, tg: 70, ta: -5 }), fr(3, { hip: [1, H], jaw: 22, tg: 36, ta: -4 }), fr(3, { jaw: 14, tg: 10, ta: -4 }), fr(10, { jaw: 4 })] },
        hurt: { frames: [fr(3, { tilt: 14, neck: 30, jaw: 20, hip: [-1.5, H], cl: 0.6 }), fr(8, { tilt: 8, neck: 16, jaw: 8 })] },
        death: { frames: [fr(5, { tilt: 16, neck: 40, jaw: 26, cl: 0.4 }), fr(8, { hip: [0, 6], tilt: 4, neck: 10, jaw: 20, cl: 0.4 }), fr(36, down), ...fade(fr(5, down))] },
      };
    },
  },
  cockatrice: {
    name: 'Cockatrice', cell: [96, 72, 48, 60], base: ckBase, draw: cockDraw,
    // a hop on its own legs: squat, up with the wings beating and the talons drawn up, down with the wings spread and the feet reaching
    leap: () => ({ jump: { frames: [fr(6, { h: 12, nx: -2, ny: 2, wa: -100, ch: 0.8, bt: -4 }), fr(6, { h: 17, wa: -110, ch: 0.9, fn: [5, 6], ff: [3, 5], bt: -14 }), fr(6, { h: 16.5, wa: 130, ch: 1, fn: [4, 1], ff: [-2, 2.5], bt: -8 })] } }),
    anims() {
      const b = ckBase, down = { h: 6, bt: 20, nx: 4, ny: 10, wa: 175, ch: 0.9, fn: [-4, 0], ff: [-7, 0], tl: -1 };
      return {
        idle: { loop: true, frames: [fr(14, {}), fr(6, { nx: 1.5, ny: -0.5 }), fr(10, { nx: 1, ny: 0.5, tl: 0.5 }), fr(8, { nx: -0.5, ny: -1, tl: 1 })] },
        move: { loop: true, speed: 0.7, frames: cycle(8, 5, (t) => { const a = t < 0.5 ? t / 0.5 : 0, c = t >= 0.5 ? (t - 0.5) / 0.5 : 0; return { h: 16 - Math.abs(S(t)) * 0.8, nx: 2 * Cc(t * 2), ny: -0.5 + Cc(t * 2) * 0.5, fn: t < 0.5 ? [4 - a * 8, 0] : [-4 + c * 8, Math.sin(c * Math.PI) * 4], ff: t < 0.5 ? [-4 + a * 8, Math.sin(a * Math.PI) * 4] : [4 - c * 8, 0], tl: S(t) }; }) },
        attack: { hit: [3], box: [6, -24, 24, 22], frames: [fr(6, { nx: -4, ny: -2, h: 16.5, wa: -120, ch: 0.7 }), fr(6, { nx: -5, ny: -3, bk: 1, wa: -130, ch: 0.8 }), fr(2, { nx: 4, ny: 4, h: 15, bk: 1, wa: 160, ch: 0.8 }), fr(4, { nx: 8, ny: 9, h: 14, bt: 10, wa: 150, sm: 1 }), fr(10, { nx: 6, ny: 7, h: 14.5, bt: 6 }), fr(8, {})] },
        crouch: { frames: [fr(8, { h: 12, nx: -2, ny: 2, wa: -100, ch: 0.8, fn: [3, 0], ff: [-3, 0], bt: -4 })] },
        air: { loop: true, hit: [0, 1], box: [-4, -16, 26, 18], frames: [fr(4, { h: 17, wa: -100, ch: 0.9, fn: [6, 7], ff: [4, 6], tal: 1, bt: -14 }), fr(4, { h: 17, wa: 130, ch: 1, fn: [7, 5], ff: [5, 4], tal: 1, bt: -14 })] },
        land: { frames: [fr(5, { h: 12, wa: 170, ch: 0.8, nx: 2, ny: 2 }), fr(6, {})] },
        hurt: { frames: [fr(3, { nx: -5, ny: -4, bk: 1, wa: -110, ch: 0.9, bt: -16 }), fr(8, { nx: -2, ny: -1, wa: 160, ch: 0.8 })] },
        death: { frames: [fr(5, { nx: -6, ny: -5, bk: 1, wa: -100, ch: 1, bt: -20 }), fr(8, { h: 10, nx: 2, ny: 4, wa: 140, ch: 1, bt: 10, fn: [0, 0], ff: [-5, 0] }), fr(36, down), ...fade(fr(5, down))] },
      };
    },
  },
  frillspitter: {
    name: 'Frill Spitter', cell: [112, 72, 56, 62], base: frBase, draw: (k, p) => biped(k, FRL, p), leap: leapBiped,
    anims() {
      const b = frBase, H = b.hip[1], down = { hip: [2, 4], lean: 88, curl: 0, ha: 10, jaw: 8, anT: [20, 1], afT: [18, 1], fn: [-12, 0.5, 0], ff: [-14, 0.5, 0], tl: 4 };
      return {
        idle: { loop: true, frames: [fr(12, {}), fr(10, { hip: [0, H - 0.4], tl: 1 }), fr(12, { hip: [0, H - 0.6], tl: 2, jaw: 3 })] },
        move: walkBiped(b, { stride: 14, lift: 5, bob: 1.6, swing: 30, n: 6, dur: 4, extra: (t) => ({ tl: 2 * S(t), lean: 48 }) }),
        flare: { frames: [fr(4, { lean: 30, curl: -4, ha: -6, fr: 0.4, jaw: 8 }), fr(4, { lean: 24, curl: -8, ha: -10, fr: 0.8, jaw: 18, an: [80, 30], af: [70, 30] }), fr(20, { hip: [-1, H + 0.5], lean: 22, curl: -10, ha: -12, fr: 1, jaw: 26, an: [90, 30], af: [80, 30], tl: -3 }), fr(10, { hip: [-1, H + 0.6], lean: 20, curl: -12, ha: -14, fr: 1.05, jaw: 28, an: [92, 30], af: [82, 30], tl: -4 })] },
        attack: { hit: 1, frames: [fr(3, { lean: 40, curl: 10, ha: 10, fr: 1, jaw: 30 }), fr(6, { hip: [1, H - 0.4], lean: 46, curl: 14, ha: 14, fr: 0.9, jaw: 34 }), fr(8, { lean: 42, fr: 0.5, jaw: 12 }), fr(8, { fr: 0.1 })] },
        hurt: { frames: [fr(3, { hip: [-1.5, H], lean: 20, curl: -10, ha: -14, jaw: 20, fr: 0.6 }), fr(8, { lean: 34, ha: -4, jaw: 8 })] },
        death: { frames: [fr(5, { hip: [-2, H], lean: 10, curl: -14, ha: -20, jaw: 30, fr: 1 }), fr(7, { hip: [0, 12], lean: 50, curl: 10, ha: 6, jaw: 20, fr: 0.6, fn: [-4, 0, 0], ff: [-7, 0, 0] }), fr(30, { ...down, fr: 0.5 }), ...fade(fr(5, { ...down, fr: 0.5 }))] },
      };
    },
    shots: { venom: { n: 3, dur: 4, cell: [24, 24, 12, 12], draw: (k, a, f) => { k.ball([0, 0], 3 - (f === 1 ? 0.5 : 0), 3 + (f === 1 ? 0.5 : 0), E.gaze, { i: 2, hi: true }); k.ball([-2.5 + f, 2], 1.3, 1.3, E.gaze, { i: 1 }); k.px([1, -1], E.gaze[4]); } } },
  },
  embertortoise: {
    name: 'Ember Tortoise', cell: [80, 64, 40, 52], base: { out: 1, ph: 0 }, draw: tortDraw,
    // the shell barely leaves the floor: legs drawn in, a heave up on them, a stumpy reach down; it lands in a puff
    leap: () => ({ jump: { frames: [fr(6, { out: 0.55, heat: 0.3 }), fr(6, { out: 1, lift: 2.5, ph: 0.25, heat: 0.5 }), fr(6, { out: 1, lift: 1.5, ph: 0.75, heat: 0.4 })] }, land: { frames: [fr(4, { out: 0.5, heat: 0.6, puff: 1 }), fr(6, { out: 0.85, heat: 0.2 })] } }),
    anims() {
      return {
        idle: { loop: true, frames: [fr(16, {}), fr(12, { hy: 0.5, heat: 0.4, puff: 0.6 }), fr(14, { hy: 0.8, heat: 0.6, puff: 1 }), fr(12, { heat: 0.3 })] },
        move: { loop: true, speed: 0.3, frames: cycle(8, 8, (t) => ({ ph: t, hy: S(t * 2) * 0.6, lift: Math.abs(S(t)) * 0.4 })) },
        hide: { frames: [fr(3, { out: 0.6, jaw: 1 }), fr(3, { out: 0.3 }), fr(4, { out: 0, lift: -1.5 })] },
        hidden: { loop: true, frames: [fr(14, { out: 0, lift: -1.5, heat: 0.8 }), fr(12, { out: 0, lift: -1.5, heat: 1.2, puff: 1 })] },
        unhide: { frames: [fr(4, { out: 0.3, lift: -1 }), fr(4, { out: 0.7 }), fr(4, {})] },
        attack: { hit: 3, frames: [fr(8, { lift: 1, heat: 0.8, hy: -1 }), fr(10, { lift: 2, heat: 1.4, puff: 1, hy: -1.5 }), fr(8, { lift: 2.5, heat: 2, puff: 1.5, hy: -2 }), fr(3, { lift: -1, heat: 2, puff: 2.5, fire: 1, jaw: 1 }), fr(10, { lift: -0.5, heat: 1.4, puff: 2, fire: 1 }), fr(10, { heat: 0.6, puff: 1 }), fr(6, {})] },
        hurt: { frames: [fr(3, { out: 0.7, lift: 1, heat: 1.4, jaw: 1 }), fr(6, { out: 0.8, heat: 0.8 })] },
        death: { frames: [fr(5, { out: 1, lift: 2, heat: 2, jaw: 1, hy: -2 }), fr(10, { out: 1, lift: -2, heat: 1, hy: 3 }), fr(36, { out: 1, lift: -3, heat: 0, hy: 4 }), ...fade(fr(5, { out: 1, lift: -3, heat: 0, hy: 4 }))] },
      };
    },
    shots: { bomb: { n: 4, dur: 4, cell: [20, 20, 10, 10], draw: (k, a, f) => { k.ball([0, 0], 3.8, 3.6, E.basil, { i: 1, hi: true }); const u = ray(f * 45), n = perp(u); k.line(add([0, 0], u, -2.4), add([0, 0], u, 2.4), FL[3]); k.line([0, 0], add([0, 0], n, 2.2), FL[2]); k.px(add([0, 0], u, -2), FL[4]); } } },
  },
};

export function bake() { const { atlas, meta } = bakeFamily(KINDS); return { atlas, meta }; }

// The townsfolk of Bellmourn other than the smith: Velscour's eight other traders and a few of the town's own people.
// One build of body (tools/art/folkrig.mjs) and of head (tools/art/folk_heads.mjs); each person is a spec: ramps, what
// they wear, what they hold, and three clips: idle (breathing, a blink), gesture (their trade's flourish, with
// anticipation and follow-through) and talk (a word and a small move of the hand).
// All face right; the game mirrors them to face the hero.
import { clamp, lerp } from './px.mjs';
import { add, sub, vlerp, len, dir, band } from './rig.mjs';
import { FOLK as F, HERO as H, ARMS as A, ENV as E } from './palette.mjs';
import { rb, rnd, dot, bodyPt, bodyFill, drawLeg, drawArm, panel, profileAt, clip } from './folkrig.mjs';
import { makeHead } from './folk_heads.mjs';

export const B0 = { torso: 14.5, shDrop: 2.2, shN: 0.4, shF: -2, ua: 7.4, fa: 7, th: 10.8, sh: 10.4, ank: 3, hipN: 1, hipF: -1 };
const STAND0 = 23.4;
const TOR = [[-1.5, -4.6, 4.6], [3, -4.8, 5.2], [7, -5, 5.8], [10, -5.2, 5.8], [12.4, -5, 4.8], [14, -3.8, 3], [15.2, -2.2, 1.6]];
const GOLD = E.gold, IRON = E.iron, WOOD = E.wood, SILV = A.silver, LIN = A.linen;
const top = (R, k = 1) => R[R.length - k];

// the standard banding of cloth on the torso: the back edge in shadow, the chest catching the light
const shade = (R, b, v, bk, fr, u) => R[clamp(v < bk + 1.4 ? b - 1 : v > fr - 1.6 && u > 4 ? b + 1 : b, 0, R.length - 1)];

// ---------------------------------------------------------------- what they hold (drawn at the hand)
const IT = {
  // a sword, point down by his side or raised to sight along the edge; a = the blade's way from the fist (dir)
  sword(L, T, hand, h) { const u = dir(h.a ?? 0), n = [-u[1], u[0]], tip = add(hand, u, 22), gd = add(hand, u, 2.4);
    rb(L, [T(add(gd, u, 0.6)), T(tip)], [3, 1.2], (s) => (s < -0.2 ? SILV[1] : s > 0.3 ? SILV[4] : SILV[3]), { flat: true });
    rb(L, [T(add(gd, n, -3.4)), T(add(gd, n, 3.4))], [1.8, 1.8], () => GOLD[3], { flat: true });
    rb(L, [T(add(hand, u, -3.4)), T(add(hand, u, -1))], [1.6, 1.6], () => H.leather[2], { flat: true }); dot(L, T(add(hand, u, -4)), GOLD[4]); return tip; },
  // a smith's hand hammer
  hammer(L, T, hand, h) { const u = dir(h.a ?? 90), n = [-u[1], u[0]], hd = add(hand, u, 8);
    rb(L, [T(add(hand, u, -2)), T(hd)], [1.6, 1.6], () => WOOD[3], { flat: true });
    rb(L, [T(add(hd, n, -2.2)), T(add(hd, n, 2.8))], [3.4, 3.4], (s) => (s > 0.2 ? IRON[4] : IRON[2]), { flat: true }); return hd; },
  // a kite shield with a star, on the far arm: drawn over the body
  shield(L, T, hand, h) { const c = add(hand, [1.5, 1]), w = 7, t0 = -9, b0 = 12;
    L.poly([T(add(c, [-w, t0])), T(add(c, [w, t0])), T(add(c, [w, 2])), T(add(c, [0, b0])), T(add(c, [-w, 2]))], (x, y) => { const q = sub([x + 0.5, y + 0.5], T(c)); const edge = Math.abs(q[0]) > w - 1.6 || q[1] < t0 + 1.6 || (q[1] > 2 && Math.abs(q[0]) > (w - 1.6) * (1 - (q[1] - 2) / (b0 - 2))); return edge ? GOLD[q[0] > 0 ? 4 : 2] : q[0] > 2 ? F.indigo[4] : q[0] < -3 ? F.indigo[2] : F.indigo[3]; });
    const s = T(add(c, [0, -2])); for (const [dx, dy] of [[0, -3], [0, -2], [-1, -1], [0, -1], [1, -1], [-3, 0], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [3, 0], [-1, 1], [0, 1], [1, 1], [-2, 2], [-1, 2], [1, 2], [2, 2]]) L.px(rnd(s[0]) + dx, rnd(s[1]) + dy, dy < 0 || dx > 0 ? GOLD[5] : GOLD[4]);
    return c; },
  // a crystal of violet light: the game adds its glow at the anchor
  crystal(L, T, hand, h) { const c = add(hand, [0.5, -4]), q = T(c);
    L.poly([[q[0], q[1] - 5], [q[0] + 2.6, q[1] - 1], [q[0] + 1.6, q[1] + 3], [q[0] - 1.6, q[1] + 3], [q[0] - 2.6, q[1] - 1]], (x, y) => (x + 0.5 > q[0] + 0.6 ? A.plum[4] : y + 0.5 < q[1] ? E.glassV[5] : E.glassV[3]));
    L.px(rnd(q[0]) + 1, rnd(q[1]) - 3, 0xfffff0ff); return c; },
  flask(L, T, hand, h) { const c = add(hand, [0.5, -4.6]), q = T(c); L.ellipse(q[0], q[1] + 1, 2.8, 2.6, (x, y, a, b) => (a > 0.2 && b < 0 ? A.jade[4] : b > 0.4 ? A.jade[1] : A.jade[2]));
    L.rect(rnd(q[0]) - 1, rnd(q[1]) - 4, 2, 3, E.glass[4]); L.rect(rnd(q[0]) - 1, rnd(q[1]) - 5, 2, 1, WOOD[4]); if (!h.corked) L.rect(rnd(q[0]) - 1, rnd(q[1]) - 6, 2, 1, WOOD[3]); return c; },
  gem(L, T, hand, h) { const c = add(hand, [1, -3]), q = T(c); L.poly([[q[0], q[1] - 2.6], [q[0] + 2.6, q[1]], [q[0], q[1] + 2.6], [q[0] - 2.6, q[1]]], (x, y) => (x + 0.5 > q[0] && y + 0.5 < q[1] ? E.glass[5] : x + 0.5 > q[0] ? E.glass[3] : E.glass[2])); L.px(rnd(q[0]), rnd(q[1]) - 1, 0xfffff0ff); return c; },
  loupe(L, T, hand, h) { const c = add(hand, [1.6, -2.4]), q = T(c); L.ellipse(q[0], q[1], 2.2, 2.2, (x, y, a, b) => (a * a + b * b > 0.45 ? GOLD[a > 0 ? 4 : 2] : E.glass[b < 0 ? 4 : 3])); return c; },
  cards(L, T, hand, h) { const c = add(hand, [1, -2.6]), q = T(c), fan = h.fan ?? 1; for (let i = -2; i <= 2; i++) { const a = dir(180 + i * 16 * fan), t = add(c, a, 4.6); rb(L, [T(c), T(t)], [2.6, 2.6], (s, uu) => (uu > 3.4 ? A.crimson[3] : i === 2 ? LIN[4] : LIN[3]), { flat: true }); } return c; },
  coin(L, T, hand, h) { if (!h.at) return null; const q = T(h.at); L.rect(rnd(q[0]) - 1, rnd(q[1]) - 1, 2, 2, GOLD[5]); L.px(rnd(q[0]) - 1, rnd(q[1]), GOLD[3]); return h.at; },
  lantern(L, T, hand, h) { const c = add(hand, [0.5, 5]), q = T(c); rb(L, [T(add(hand, [0, 0.4])), T(add(c, [0, -3.4]))], [1, 1], () => IRON[2], { flat: true });
    L.rect(rnd(q[0]) - 2, rnd(q[1]) - 3, 5, 6, IRON[1]); L.rect(rnd(q[0]) - 1, rnd(q[1]) - 2, 3, 4, E.flame[4]); L.px(rnd(q[0]), rnd(q[1]) - 1, E.flame[5]); L.rect(rnd(q[0]) - 2, rnd(q[1]) - 4, 5, 1, IRON[3]); return c; },
  tankard(L, T, hand, h) { const c = add(hand, [1.2, -2.4]), q = T(c); L.rect(rnd(q[0]) - 2, rnd(q[1]) - 3, 5, 6, WOOD[3]); L.rect(rnd(q[0]) - 2, rnd(q[1]) - 3, 5, 1, IRON[4]); L.rect(rnd(q[0]) - 2, rnd(q[1]) + 1, 5, 1, IRON[3]); L.rect(rnd(q[0]) + 2, rnd(q[1]) - 2, 1, 4, WOOD[4]); L.rect(rnd(q[0]) - 3, rnd(q[1]) - 1, 1, 3, WOOD[2]); return c; },
  rag(L, T, hand, h) { const q = T(add(hand, [0.5, 1.8])); L.rect(rnd(q[0]) - 1, rnd(q[1]) - 1, 3, 4, LIN[3]); L.px(rnd(q[0]) + 1, rnd(q[1]) + 2, LIN[2]); return null; },
  broom(L, T, hand, h) { const u = dir(h.a ?? 20), base = add(hand, u, 18), butt = add(hand, u, -8);
    rb(L, [T(butt), T(base)], [1.6, 1.6], () => WOOD[4], { flat: true });
    const n = [-u[1], u[0]]; L.poly([T(add(base, n, -1.6)), T(add(base, n, 1.6)), T(add(add(base, u, 7), n, 3.6)), T(add(add(base, u, 7), n, -3.6))], (x, y) => ((x + y) & 1 ? E.grass[2] : E.grass[3])); return base; },
  staff(L, T, hand, h) { const tp = add(hand, [0.8, -14]), bt = [hand[0] + 1.6, -0.5]; rb(L, [T(bt), T(tp)], [1.8, 1.6], () => H.leather[1], { flat: true }); const q = T(tp); L.ellipse(q[0], q[1] - 1, 1.8, 1.8, A.plum[3]); return tp; },
  hat(L, T, hand, h) { const q = T(add(hand, [2, -3])); L.rect(rnd(q[0]) - 4, rnd(q[1]) + 2, 9, 1, F.slate[3]); L.rect(rnd(q[0]) - 2, rnd(q[1]) - 4, 5, 6, F.slate[2]); L.rect(rnd(q[0]) - 2, rnd(q[1]) + 1, 5, 1, F.black[1]); return null; },
};

// ---------------------------------------------------------------- the generic body
function drawPerson(Fr, g, p, T, S) {
  const br = p.br || 0, holds = {};
  const held = (L, side, a) => { const h = side === 'N' ? p.holdN : p.holdF; if (!h) return; for (const k of [].concat(h)) { const r = IT[k.k](L, T, a.hand, k); if (r) holds[k.k] = r; } };
  const armO = (far) => ({ S: S.sleeve, skin: S.skin, sleeve: S.sleeveKind || 'full', cuff: S.cuff, w: far ? S.armW?.[0] || [5.6, 5, 4] : S.armW?.[1] || [6.2, 5.4, 4.4], shape: (far ? p.handF : p.handN) || 'fist', glove: S.glove, si: far ? 1 : 2 });
  const farArm = (L) => { drawArm(L, T, g.armF, true, armO(true)); if (!p.shieldFront) held(L, 'F', g.armF); };
  if (S.back) Fr.part((L) => S.back(L, T, g, p), { sep: S.backSep });
  Fr.part(farArm, { sep: S.sleeve[0] });
  if (S.legs) {
    Fr.part((L) => drawLeg(L, T, g.legF, true, { R: S.legs, boot: S.boot, w: [5.8, 5, 4.4], bootTop: S.bootTop ?? 0.5, bi: 2, foot: 6 }), { sep: S.legs[0] });
    Fr.part((L) => drawLeg(L, T, g.legN, false, { R: S.legs, boot: S.boot, w: [6.2, 5.2, 4.6], bootTop: S.bootTop ?? 0.5, bi: 2, foot: 6.2 }), { sep: S.legs[0] });
  } else {   // a robe to the floor: only the toes show
    Fr.part((L) => { for (const lg of [g.legF, g.legN]) { const q = T(lg.ankle); L.rect(rnd(q[0]) - 2, rnd(q[1]) - 1, 6, 3, S.boot[lg === g.legN ? 2 : 1]); } });
  }
  if (S.skirt) Fr.part((L) => { const s = S.skirt, hx = g.hip[0], lean = (p.lean || 0) * 0.12; panel(L, T, g, [s.top ?? 3.4, -4.6, 5 + br * 0.3], [hx - s.back + lean, hx + s.front + lean * 2, s.hem], s.R, { base: s.base ?? 2, lit: 0.72, dark: 0.2, folds: s.folds || [[0.4, 0.3, 0.05, -1], [0.7, 0.78, 0.04, -1]], hemBand: s.trim ? 1.2 : 0, hemBand2: s.trim }); }, { sep: S.skirt.R[0] });
  Fr.part((L) => bodyFill(L, Fr, g, [-1.5, 15.4], (u, v) => {
    const [bk, fr0] = profileAt(S.tor || TOR, u), fr = fr0 + (u > 6 && u < 12 ? br * 0.6 : 0); if (v < bk || v > fr) return 0; return S.torso(u, v, bk, fr, p);
  }), { sep: S.sleeve[0] });
  if (S.over) Fr.part((L) => S.over(L, T, g, p), { sep: S.overSep });
  const Hd = S.headImg, him = Hd.img[p.face || 'n'], nb = T(add(add(g.neck, g.up, 1.2), g.fr, 0.4 + (p.hd || 0) * 0.08));
  Fr.part((L) => L.blit(him, rnd(nb[0] - Hd.pivot[0]), rnd(nb[1] - Hd.pivot[1] + (p.hy || 0))), { sep: S.skin[0] });
  if (S.collar) Fr.part((L) => S.collar(L, T, g, p), { sep: S.collarSep });
  if (p.shieldFront) Fr.part((L) => held(L, 'F', g.armF), { sep: F.indigo[0] });
  Fr.part((L) => { drawArm(L, T, g.armN, false, armO(false)); held(L, 'N', g.armN); }, { sep: S.sleeve[0] });
  const R2 = (q) => q.map((v) => rnd(v));
  Fr.anchors = { glow: holds.crystal ? R2(holds.crystal) : holds.lantern ? R2(holds.lantern) : null, head: R2(add(g.neck, g.up, 8)) };
}

// ---------------------------------------------------------------- the people
const POSE = (S, o) => ({ hip: [0, S.stand ?? STAND0], lean: 2, an: [-4, 12], af: [6, 14], fn: [5, 3, 0], ff: [-4.6, 3, 0], hd: 0, face: 'n', br: 0, ...S.pose, ...o });
const breath = (S, o = {}) => { const a = POSE(S, o), b = POSE(S, { ...o, br: 1, sy: 0.5, hip: [0, (S.stand ?? STAND0) + 0.4] }); return clip([[a, 30, 2], [b, 26, 0], [P2(b, { face: 'blink' }), 5, 0], [b, 18, 2]], { loop: true, tb: 6 }); };
const P2 = (a, o) => ({ ...a, ...o });

export const PEOPLE = {};
function person(id, S) {
  S.headImg = makeHead(S.head); S.id = id; S.B = { ...B0, ...(S.Bx || {}) };
  S.draw = (Fr, g, p, T) => drawPerson(Fr, g, p, T, S);
  const base = POSE(S, {}), clips = { idle: breath(S) };
  const g = S.gesture(base, (o) => POSE(S, o)); clips.gesture = clip(g.keys, { tb: g.tb || 4 });
  const tk = S.talk ? S.talk(base, (o) => POSE(S, o)) : [[P2(base, { face: 'talk', an: [6, 30] }), 8, 1], [P2(base, { an: [10, 40] }), 8, 0], [P2(base, { face: 'talk', an: [8, 36] }), 10, 1], [base, 10, 0]];
  clips.talk = clip(tk, { tb: 4 });
  S.clips = clips; PEOPLE[id] = S;
}

// Garrick Ironhand, weaponsmith: black ponytail and beard, a cream shirt with the sleeves rolled, a rust leather apron,
// bracers; a sword point-down at his side. He lifts it, sights along the edge, and sets the point down again.
person('garrick', {
  Bx: { torso: 15, ua: 7.6, fa: 7.2 }, stand: 23.6, skin: H.skin,
  head: { skin: H.skin, hair: ['ponytail', F.black], beard: ['full', F.black] },
  legs: F.black, boot: H.leather, bootTop: 0.4, sleeve: LIN, sleeveKind: 'rolled', cuff: LIN, glove: H.skin, armW: [[5.8, 5.2, 4.4], [6.6, 5.8, 4.8]],
  skirt: { R: F.apron, back: -1, front: 7.4, hem: 9, base: 3 },
  torso: (u, v, bk, fr) => (v > lerp(-0.6, 1.4, clamp((u - 3) / 9)) && u < 13 ? (v > fr - 1.4 ? F.apron[4] : F.apron[3]) : u > 3.4 && u < 5 ? H.leather[1] : shade(LIN, 2, v, bk, fr, u)),
  pose: { an: [6, 8], hnA: [7, -22], elN: 1, holdN: { k: 'sword', a: 4 } },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [7, -20], holdN: { k: 'sword', a: 2 }, lean: 0, hy: 1 }), 6, 1], [P({ hnA: [6, -40], holdN: { k: 'sword', a: 176 }, hd: -6, lean: -2, hfA: [8, -30] }), 8, 1], [P({ hnA: [7, -43], holdN: { k: 'sword', a: 172 }, hd: -9, hfA: [9, -32], face: 'blink' }), 22, 0], [P({ hnA: [7, -43], holdN: { k: 'sword', a: 178 }, hd: -9, hfA: [9, -32] }), 18, 2], [P({ hnA: [8, -24], holdN: { k: 'sword', a: 8 }, lean: 4 }), 6, 1], [b, 10, 0]] }),
});

// Stevie the Stronger, armourer: a blonde mane, plate shoulders and a mail coat under a blue tabard with gold; a kite
// shield on the far arm with a star, a hammer in the near hand. He knocks the hammer twice on the shield's rim.
person('stevie', {
  Bx: { torso: 15.4, shN: 0.6, ua: 7.6, fa: 7.2, th: 11, sh: 10.6 }, stand: 24, skin: H.skin,
  head: { skin: H.skin, hair: ['wavy', F.blonde] },
  legs: F.grey, boot: SILV, bootTop: 0.3, sleeve: SILV, cuff: SILV, glove: IRON, armW: [[6.4, 5.4, 4.6], [7, 6, 5]],
  skirt: { R: F.indigo, back: -2.4, front: 6.6, hem: 11, base: 3, trim: GOLD, folds: [[0.5, 0.5, 0.04, -1]] },
  torso: (u, v, bk, fr) => { const tab = v > -1.2 && u < 13.2; if (tab) return Math.abs(v - (fr - 1)) < 0.7 ? GOLD[4] : v > fr - 2 ? F.indigo[4] : F.indigo[3]; return (Math.floor(u) + Math.floor(v)) & 1 ? SILV[v < bk + 1.4 ? 1 : 2] : SILV[3]; },
  over: (L, T, g) => { const q = T(g.armN.sh); L.ellipse(q[0] + 0.5, q[1] + 0.5, 4.6, 3.6, (x, y, a, b) => (b < -0.2 ? SILV[4] : a < -0.5 ? SILV[1] : SILV[3])); }, overSep: SILV[0],
  pose: { an: [-6, 30], holdN: { k: 'hammer', a: 120 }, hfA: [10, -27], elF: 1, holdF: { k: 'shield' }, shieldFront: true },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [-4, -40], holdN: { k: 'hammer', a: 180 }, lean: -1, hd: -2 }), 8, 0], [P({ hnA: [10, -30], holdN: { k: 'hammer', a: 110 }, lean: 4, face: 'talk' }), 3, 0], [P({ hnA: [6, -36], holdN: { k: 'hammer', a: 150 }, lean: 2 }), 6, 0], [P({ hnA: [10, -30], holdN: { k: 'hammer', a: 110 }, lean: 4, face: 'talk' }), 3, 0], [P({ hnA: [8, -32], holdN: { k: 'hammer', a: 130 }, lean: 3 }), 12, 2], [b, 10, 0]] }),
});

// Lily Belle the Veiled, enchanter: a purple hooded robe worked with gold, a veil over the lower face; she raises a
// violet crystal, and it hangs a moment in the air of her palm before she draws it down.
person('lily', {
  Bx: { torso: 14, shN: 0.2, ua: 7.2, fa: 6.8 }, stand: 23.4, skin: H.skin,
  head: { skin: H.skin, hat: ['hood', A.plum, GOLD], veil: A.plum },
  legs: null, boot: A.plum, sleeve: A.plum, sleeveKind: 'wide', glove: H.skin, armW: [[5, 4.6, 3.8], [5.6, 5, 4]],
  skirt: { R: A.plum, back: 4, front: 8, hem: 1, base: 2, trim: GOLD, folds: [[0.3, 0.2, 0.05, -1], [0.62, 0.7, 0.04, -1]] },
  torso: (u, v, bk, fr) => (v > fr - 1.1 && u > 1 && u < 13.5 ? GOLD[3] : u > 3.4 && u < 4.6 ? GOLD[2] : shade(A.plum, 2, v, bk, fr, u)),
  pose: { hnA: [6, -30], elN: 1, handN: 'palm', holdN: { k: 'crystal' }, af: [4, 20] },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [5, -26], hy: 0.5, lean: 3 }), 6, 1], [P({ hnA: [8, -46], lean: -2, hd: -8, hfA: [-2, -30] }), 10, 1], [P({ hnA: [8, -48], lean: -3, hd: -10, hfA: [-3, -32], br: 1 }), 30, 0], [P({ hnA: [8, -47], lean: -3, hd: -8, face: 'blink' }), 5, 0], [P({ hnA: [8, -46], lean: -2, hd: -8 }), 14, 2], [b, 12, 0]] }),
});

// Old Mother Wren, alchemist: stooped, a grey bun, a ragged shawl in brown, red and green over a long skirt, potions at
// her belt; she shakes her green flask, holds it to her ear, and cackles.
person('wren', {
  Bx: { torso: 13.4, shN: 0.4, ua: 6.8, fa: 6.4, th: 10, sh: 9.8 }, stand: 21.6, skin: H.skin,
  head: { skin: H.skin, hair: ['bun', E.marble] },
  legs: null, boot: H.leather, sleeve: H.leather, cuff: A.crimson, glove: H.skin, armW: [[5, 4.6, 3.6], [5.4, 4.8, 3.8]],
  skirt: { R: E.earth, back: 3.6, front: 7.4, hem: 1, base: 2, folds: [[0.3, 0.24, 0.05, -1], [0.6, 0.66, 0.05, -1]] },
  torso: (u, v, bk, fr) => { const tier = u > 9 ? 0 : u > 5 ? 1 : 2, R = [H.leather, A.crimson, E.grass][tier]; const rag = (Math.floor(v * 1.4) & 1) && (u % 4.2) < 1.2; return rag ? R[1] : shade(R, 2, v, bk, fr, u); },
  over: (L, T, g) => { for (const [v, R] of [[-2, A.crimson], [1, E.glass], [3.5, A.jade]]) { const q = T(bodyPt(g, 2.4, v)); L.rect(rnd(q[0]) - 1, rnd(q[1]), 2, 3, R[3]); L.px(rnd(q[0]) - 1, rnd(q[1]), R[4]); } }, overSep: H.leather[0],
  pose: { lean: 12, hd: 4, hnA: [8, -24], elN: 1, holdN: { k: 'flask' }, af: [10, 30] },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [6, -30], lean: 10 }), 6, 0], [P({ hnA: [9, -33], lean: 11, face: 'talk' }), 4, 0], [P({ hnA: [5, -31], lean: 10 }), 4, 0], [P({ hnA: [9, -33], lean: 11 }), 4, 0], [P({ hnA: [4, -38], lean: 6, hd: 10 }), 10, 1], [P({ hnA: [4, -39], lean: 6, hd: 12, face: 'blink' }), 24, 0], [P({ hnA: [6, -30], lean: 10, face: 'talk', hy: -0.5 }), 6, 0], [P({ hnA: [6, -30], lean: 11, face: 'talk', hy: 0.5 }), 6, 0], [P({ hnA: [6, -30], lean: 10, face: 'talk', hy: -0.5 }), 6, 1], [b, 10, 0]] }),
});

// Zafir the Lapidary: dark skin, a black beard, a teal turban with a jewel, an ochre robe and a teal stole; he holds a
// blue stone up to the light and turns it.
person('zafir', {
  Bx: { torso: 14.6 }, stand: 23.4, skin: F.skinD,
  head: { skin: F.skinD, beard: ['short', F.black], hat: ['turban', F.teal, GOLD] },
  legs: null, boot: H.leather, sleeve: F.ochre, sleeveKind: 'wide', glove: F.skinD, armW: [[5.4, 5, 4], [6, 5.2, 4.2]],
  skirt: { R: F.ochre, back: 3.6, front: 7.6, hem: 1, base: 3, trim: GOLD, folds: [[0.36, 0.28, 0.05, -1]] },
  torso: (u, v, bk, fr) => (Math.abs(v - lerp(3.6, -1, (u - 2) / 13)) < 1.3 ? F.teal[v > 2 ? 4 : 3] : shade(F.ochre, 3, v, bk, fr, u)),
  collar: (L, T, g) => { const a = bodyPt(g, 14.2, -3), b = bodyPt(g, 1.5, 4.4); rb(L, [T(a), T(vlerp(a, b, 0.5)), T(b)], [2.6, 2.6, 2.4], (s) => F.teal[s > 0 ? 4 : 3], { flat: true }); }, collarSep: F.teal[1],
  pose: { hnA: [7, -27], elN: 1, holdN: { k: 'gem' }, handN: 'palm' },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [6, -25], hy: 0.5 }), 5, 1], [P({ hnA: [10, -44], hd: -8, lean: -1 }), 10, 1], [P({ hnA: [11, -45], hd: -9, handN: 'open' }), 14, 0], [P({ hnA: [9, -45], hd: -9, handN: 'palm' }), 14, 0], [P({ hnA: [11, -45], hd: -9, handN: 'open', face: 'blink' }), 6, 0], [P({ hnA: [10, -44], hd: -8 }), 14, 2], [b, 10, 0]] }),
});

// Jamie the Curator, jeweller: a brown hooded robe over a cream under-robe, gold at the hems, a long grey beard; he
// raises his loupe to his eye and peers at a stone held in the other hand.
person('jamie', {
  Bx: { torso: 14.4 }, stand: 23.2, skin: H.skin,
  head: { skin: H.skin, beard: ['long', E.marble], hat: ['hood', H.leather, GOLD] },
  legs: null, boot: H.leather, sleeve: H.leather, sleeveKind: 'wide', glove: H.skin, armW: [[5.4, 5, 4], [6, 5.2, 4.2]],
  skirt: { R: H.leather, back: 4, front: 7.6, hem: 1, base: 2, trim: GOLD, folds: [[0.34, 0.26, 0.05, -1]] },
  torso: (u, v, bk, fr) => (v > fr - 2.6 && u < 12 ? (Math.abs(v - (fr - 2.6)) < 0.6 ? GOLD[3] : LIN[3]) : shade(H.leather, 2, v, bk, fr, u)),
  pose: { hnA: [6, -27], elN: 1, holdN: { k: 'loupe' }, hfA: [9, -26], holdF: { k: 'gem' }, handF: 'palm' },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hfA: [10, -34], hnA: [5, -26], hd: 4 }), 8, 1], [P({ hfA: [11, -36], hnA: [10, -45], hd: 6, lean: 4 }), 10, 1], [P({ hfA: [11, -37], hnA: [10, -46], hd: 7, lean: 5 }), 30, 0], [P({ hfA: [11, -37], hnA: [10, -46], hd: 7, lean: 5, face: 'blink' }), 5, 0], [P({ hfA: [11, -36], hnA: [10, -45], hd: 6, lean: 4 }), 14, 2], [b, 12, 0]] }),
});

// Fortunato, the gambler: a red coat trimmed with gold over a white shirt, dark curls and a moustache, a fan of cards
// in one hand, a coin purse; he flips a coin, catches it, and fans his cards with a flourish.
person('fortunato', {
  Bx: { torso: 14.6 }, stand: 23.4, skin: H.skin,
  head: { skin: H.skin, hair: ['curly', F.black], beard: ['moustache', F.black] },
  legs: F.black, boot: F.black, bootTop: 0.2, sleeve: A.crimson, cuff: GOLD, glove: H.skin,
  skirt: { R: A.crimson, back: -0.6, front: 2.4, hem: 9, top: 6, base: 2, trim: GOLD, folds: [[0.5, 0.4, 0.06, -1]] },
  torso: (u, v, bk, fr) => (v > fr - 2.4 && u > 4 ? (Math.abs(v - (fr - 2.4)) < 0.6 ? GOLD[4] : LIN[(u > 10) ? 4 : 3]) : u > 3.2 && u < 4.4 ? F.black[2] : shade(A.crimson, 2, v, bk, fr, u)),
  over: (L, T, g) => { const q = T(bodyPt(g, 2.4, 3)); L.ellipse(q[0], q[1] + 2, 2, 2.2, (x, y, a, b) => (b < -0.3 ? H.leather[3] : H.leather[2])); L.px(rnd(q[0]), rnd(q[1]), GOLD[4]); }, overSep: H.leather[0],
  pose: { hfA: [8, -28], holdF: { k: 'cards' }, elF: 1, hnA: [7, -24], elN: 1 },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [6, -22], hy: 0.5, lean: 3 }), 5, 0], [P({ hnA: [8, -30], handN: 'open', holdN: { k: 'coin', at: [8, -40] }, hd: -6 }), 4, 0], [P({ hnA: [8, -28], handN: 'open', holdN: { k: 'coin', at: [8, -50] }, hd: -12 }), 4, 0], [P({ hnA: [8, -28], handN: 'open', holdN: { k: 'coin', at: [8, -54] }, hd: -14 }), 6, 0], [P({ hnA: [8, -28], handN: 'open', holdN: { k: 'coin', at: [8, -44] }, hd: -9 }), 4, 0], [P({ hnA: [8, -30], hd: -4, lean: 1 }), 8, 0], [P({ hnA: [8, -30], hd: -4, face: 'talk', hfA: [11, -34], holdF: { k: 'cards', fan: 1.6 } }), 18, 1], [b, 10, 0]] }),
});

// Malakor the Ash-Wanderer, travelling merchant: grey and gaunt, bald, a long black coat with silver clasps and a
// purple sash, a pack on his back and a tall staff; he beckons slowly with long fingers.
person('malakor', {
  Bx: { torso: 15.6, shN: 0, ua: 7.8, fa: 7.6, th: 11.8, sh: 11.4 }, stand: 25.8, skin: F.skinP,
  head: { skin: F.skinP },
  legs: null, boot: F.black, sleeve: F.black, cuff: SILV, glove: F.skinP, armW: [[5, 4.6, 3.8], [5.6, 5, 4]],
  tor: [[-1.5, -4, 4], [3, -4.2, 4.4], [7, -4.4, 5], [10, -4.6, 5], [12.4, -4.6, 4.4], [14, -3.6, 3], [15.4, -2.2, 1.6]],
  skirt: { R: F.black, back: 4.4, front: 6.8, hem: 1, base: 3, folds: [[0.4, 0.3, 0.05, -1], [0.7, 0.8, 0.04, -1]] },
  torso: (u, v, bk, fr) => (u > 3.4 && u < 5.4 ? A.plum[v > 1 ? 4 : 3] : Math.abs(v - (fr - 1.8)) < 0.6 && u > 6 && (Math.floor(u) % 3 === 0) ? SILV[4] : shade(F.black, 3, v, bk, fr, u)),
  back: (L, T, g) => { const a = T(bodyPt(g, 7, -7.4)); L.rect(rnd(a[0]) - 3, rnd(a[1]) - 7, 7, 12, H.leather[2]); L.rect(rnd(a[0]) - 3, rnd(a[1]) - 7, 7, 2, H.leather[3]); L.rect(rnd(a[0]) - 4, rnd(a[1]) - 2, 1, 6, H.leather[1]); L.rect(rnd(a[0]) - 2, rnd(a[1]) - 9, 5, 2, F.grey[3]); }, backSep: H.leather[0],
  pose: { hfA: [8, -26], holdF: { k: 'staff' }, elF: 1, an: [-2, 8] },
  gesture: (b, P) => ({ keys: [[b, 8, 1], [P({ hnA: [9, -34], elN: 1, handN: 'open', hd: -2 }), 10, 1], [P({ hnA: [12, -36], elN: 1, handN: 'palm', face: 'talk' }), 10, 1], [P({ hnA: [7, -36], elN: 1, handN: 'open', lean: 0 }), 12, 1], [P({ hnA: [12, -36], elN: 1, handN: 'palm' }), 10, 1], [P({ hnA: [7, -36], elN: 1, handN: 'open' }), 12, 2], [b, 14, 0]] }),
});

// ---------------------------------------------------------------- the town's own
// Bram Kettle, keeper of the Tolling Bell: a grey fringe and moustache, white shirt, a brown waistcoat and an apron;
// he polishes a tankard with a rag and holds it to the lamp.
person('bram', {
  Bx: { torso: 14.4 }, stand: 23.2, skin: H.skin,
  head: { skin: H.skin, hair: ['fringe', E.marble], beard: ['moustache', E.marble] },
  legs: F.grey, boot: H.leather, bootTop: 0.4, sleeve: LIN, sleeveKind: 'rolled', cuff: LIN, glove: H.skin,
  skirt: { R: LIN, back: -1.4, front: 7, hem: 8, base: 2, folds: [[0.5, 0.5, 0.05, -1]] },
  tor: [[-1.5, -4.8, 5.4], [3, -5, 6.6], [7, -5.2, 7], [10, -5.2, 6.2], [12.4, -5, 4.8], [14, -3.8, 3], [15.2, -2.2, 1.6]],
  torso: (u, v, bk, fr) => (u > 4 && u < 13 && v < fr - 2.2 ? shade(H.leather, 2, v, bk, fr, u) : shade(LIN, 3, v, bk, fr, u)),
  pose: { hfA: [9, -27], elF: 1, holdF: { k: 'tankard' }, hnA: [10, -25], elN: 1, holdN: { k: 'rag' } },
  gesture: (b, P) => ({ keys: [[b, 4, 1], [P({ hnA: [8, -29] }), 5, 0], [P({ hnA: [11, -25] }), 5, 0], [P({ hnA: [8, -29] }), 5, 0], [P({ hnA: [11, -25] }), 5, 0], [P({ hnA: [7, -22], hfA: [11, -38], hd: -6 }), 10, 1], [P({ hnA: [7, -22], hfA: [11, -39], hd: -7, face: 'blink' }), 20, 0], [P({ hnA: [7, -22], hfA: [11, -38], hd: -6 }), 10, 1], [b, 8, 0]] }),
});

// Jory Pell, the night watchman: a felt cap, a stubbled chin, a slate coat; he lifts his lantern and looks about.
person('jory', {
  Bx: { torso: 14.4 }, stand: 23.4, skin: H.skin,
  head: { skin: H.skin, hair: ['short', H.hair], beard: ['stubble', H.hair], hat: ['cap', F.slate] },
  legs: F.grey, boot: H.leather, bootTop: 0.45, sleeve: F.slate, cuff: F.slate, glove: H.leather,
  skirt: { R: F.slate, back: -1.2, front: 4, hem: 9, top: 5, base: 3, folds: [[0.4, 0.3, 0.05, -1]] },
  torso: (u, v, bk, fr) => (u > 3.6 && u < 5 ? H.leather[2] : Math.abs(v - (fr - 1.4)) < 0.5 && u > 5 && Math.floor(u) % 3 === 0 ? IRON[4] : shade(F.slate, 3, v, bk, fr, u)),
  pose: { hnA: [7, -22], elN: 1, holdN: { k: 'lantern' } },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [9, -32], hd: -3, lean: 1 }), 8, 1], [P({ hnA: [10, -34], hd: -5, lean: 0 }), 26, 0], [P({ hnA: [9, -33], hd: 2, lean: 2, face: 'blink' }), 6, 0], [P({ hnA: [9, -33], hd: 4 }), 20, 1], [b, 12, 0]] }),
});

// Silas Crane, the undertaker: tall, pale, a top hat and a black coat; he lifts the hat an inch and settles it.
person('silas', {
  Bx: { torso: 15.4, ua: 7.6, fa: 7.4, th: 11.6, sh: 11.2 }, stand: 25.4, skin: F.skinP,
  head: { skin: F.skinP, hair: ['short', F.black], hat: ['tophat', F.slate, F.black] },
  legs: F.black, boot: F.black, bootTop: 0.2, sleeve: F.black, cuff: LIN, glove: F.skinP,
  tor: [[-1.5, -4, 4], [3, -4.2, 4.4], [7, -4.4, 5], [10, -4.6, 5], [12.4, -4.6, 4.4], [14, -3.6, 3], [15.4, -2.2, 1.6]],
  skirt: { R: F.black, back: -1.6, front: 4.6, hem: 8, top: 5, base: 3, folds: [[0.4, 0.3, 0.05, -1]] },
  torso: (u, v, bk, fr) => (v > fr - 1.6 && u > 11 ? LIN[4] : shade(F.black, 3, v, bk, fr, u)),
  pose: { an: [-2, 6], af: [2, 8], hnA: [3, -23], elN: 1 },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [8, -46], elN: 1, hd: 3 }), 8, 0], [P({ hnA: [8, -50], elN: 1, hd: 8, lean: 6 }), 16, 1], [P({ hnA: [8, -46], elN: 1, hd: 4, lean: 2 }), 6, 1], [b, 12, 0]] }),
});

// Dusty Bray, the smith's apprentice: sandy hair, a leather apron over a grey shirt, sweeping the yard.
person('dusty', {
  Bx: { torso: 13.6, th: 10.4, sh: 10 }, stand: 22.4, skin: H.skin,
  head: { skin: H.skin, hair: ['short', F.blonde] },
  legs: F.slate, boot: H.leather, bootTop: 0.45, sleeve: F.grey, sleeveKind: 'rolled', cuff: F.grey, glove: H.skin,
  skirt: { R: H.leather, back: -1, front: 6.6, hem: 9, base: 2 },
  torso: (u, v, bk, fr) => (v > lerp(-0.6, 1.4, clamp((u - 3) / 9)) && u < 12 ? H.leather[v > fr - 1.4 ? 3 : 2] : shade(F.grey, 3, v, bk, fr, u)),
  pose: { hnA: [4, -30], elN: 1, hfA: [6, -22], elF: 1, holdN: { k: 'broom', a: 24 }, lean: 6 },
  gesture: (b, P) => ({ keys: [[b, 5, 1], [P({ hnA: [8, -29], hfA: [10, -21], holdN: { k: 'broom', a: 10 }, lean: 9 }), 6, 1], [P({ hnA: [1, -31], hfA: [3, -23], holdN: { k: 'broom', a: 36 }, lean: 5 }), 6, 1], [P({ hnA: [8, -29], hfA: [10, -21], holdN: { k: 'broom', a: 10 }, lean: 9 }), 6, 1], [b, 8, 0]] }),
  talk: (b, P) => [[P({ ...b, face: 'talk', hd: -2 }), 10, 0], [P({ ...b, hd: -2 }), 8, 0], [P({ ...b, face: 'talk' }), 10, 1], [b, 10, 0]],
});

export const VENDOR_IDS = ['garrick', 'stevie', 'lily', 'wren', 'zafir', 'jamie', 'fortunato', 'malakor'];
export const TOWN_IDS = ['bram', 'jory', 'silas', 'dusty'];

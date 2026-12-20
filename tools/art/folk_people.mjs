// The townsfolk of Bellmourn other than the smith: Velscour's eight other traders and a few of the town's own people.
// One build of body (tools/art/folkrig.mjs) and of head (tools/art/folk_heads.mjs); each person is a spec: ramps, what
// they wear, what they hold, and three clips: idle (breathing, a blink), gesture (their trade's flourish, with
// anticipation and follow-through) and talk (a word and a small move of the hand).
// All face right; the game mirrors them to face the hero.
import { clamp, lerp } from './px.mjs';
import { add, sub, vlerp, len, dir, band } from './rig.mjs';
import { FOLK as F, HERO as H, ARMS as A, ENV as E } from './palette.mjs';
import { rb, rnd, dot, bodyPt, drawLeg, drawArm, drawTorso, drawNeck, drawWrap, planes, belt, panel, clip, headFor, B0, STAND } from './folkrig.mjs';
import { makeHead } from './folk_heads.mjs';

const GOLD = E.gold, IRON = E.iron, WOOD = E.wood, SILV = A.silver, LIN = A.linen;
const ix = (R, i) => R[clamp(i, 0, R.length - 1)];

// ---------------------------------------------------------------- what they hold (drawn at the hand)
const IT = {
  // a sword, point down by his side or raised to sight along the edge; a = the blade's way from the fist (dir)
  sword(L, T, hand, h) { const u = dir(h.a ?? 0), n = [-u[1], u[0]], gd = add(hand, u, 2.6), tip = add(hand, u, 28);
    rb(L, [T(add(gd, u, 0.6)), T(add(tip, u, -4)), T(tip)], [4.4, 4, 1.2], (s) => (s < -0.3 ? SILV[1] : s > 0.25 ? SILV[4] : SILV[3]), { flat: true });
    rb(L, [T(add(gd, n, -4.4)), T(add(gd, n, 4.4))], [2, 2], (s) => GOLD[s > 0 ? 4 : 3], { flat: true });
    rb(L, [T(add(hand, u, -4.4)), T(add(hand, u, -1))], [1.8, 1.8], () => H.leather[2], { flat: true }); dot(L, T(add(hand, u, -5)), GOLD[4]); return tip; },
  // an armourer's hand hammer
  hammer(L, T, hand, h) { const u = dir(h.a ?? 90), n = [-u[1], u[0]], hd = add(hand, u, 10);
    rb(L, [T(add(hand, u, -3)), T(hd)], [1.8, 1.8], () => WOOD[4], { flat: true });
    rb(L, [T(add(hd, n, -3)), T(add(hd, n, 3.6))], [4.2, 4.2], (s, uu) => (uu > 5 ? IRON[5] : s > 0.2 ? IRON[4] : IRON[2]), { flat: true }); return hd; },
  // a kite shield with a star, on the far arm: drawn over the body
  shield(L, T, hand, h) { const c = add(hand, [1.5, 2]), w = 8.5, t0 = -12, b0 = 16;
    L.poly([T(add(c, [-w, t0])), T(add(c, [w, t0])), T(add(c, [w, 3])), T(add(c, [0, b0])), T(add(c, [-w, 3]))], (x, y) => { const q = sub([x + 0.5, y + 0.5], T(c)); const edge = Math.abs(q[0]) > w - 1.8 || q[1] < t0 + 1.8 || (q[1] > 3 && Math.abs(q[0]) > (w - 2.2) * (1 - (q[1] - 3) / (b0 - 3))); return edge ? GOLD[q[0] > 0 ? 4 : 2] : q[0] > 2.4 ? F.indigo[4] : q[0] < -3.4 ? F.indigo[2] : F.indigo[3]; });
    const s = T(add(c, [0, -2])); for (const [dx, dy] of [[0, -4], [0, -3], [-1, -2], [0, -2], [1, -2], [-4, -1], [-3, -1], [-2, -1], [-1, -1], [0, -1], [1, -1], [2, -1], [3, -1], [4, -1], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [-2, 2], [-1, 2], [1, 2], [2, 2], [-3, 3], [-2, 3], [2, 3], [3, 3]]) L.px(rnd(s[0]) + dx, rnd(s[1]) + dy, dy < 0 || dx > 0 ? GOLD[5] : GOLD[4]);
    return c; },
  // a crystal of violet light: the game adds its glow at the anchor
  crystal(L, T, hand, h) { const c = add(hand, [0.5, -5]), q = T(c);
    L.poly([[q[0], q[1] - 6], [q[0] + 3, q[1] - 1.5], [q[0] + 2, q[1] + 3.6], [q[0] - 2, q[1] + 3.6], [q[0] - 3, q[1] - 1.5]], (x, y) => (x + 0.5 > q[0] + 0.8 ? A.plum[4] : y + 0.5 < q[1] - 1 ? E.glassV[5] : E.glassV[3]));
    L.px(rnd(q[0]) + 1, rnd(q[1]) - 4, 0xfffff0ff); L.px(rnd(q[0]) + 1, rnd(q[1]) - 3, 0xfffff0ff); return c; },
  flask(L, T, hand, h) { const c = add(hand, [0.5, -5.2]), q = T(c); L.ellipse(q[0], q[1] + 1, 3.4, 3.2, (x, y, a, b) => (a > 0.2 && b < -0.1 ? A.jade[4] : b > 0.4 ? A.jade[1] : a < -0.5 ? A.jade[2] : A.jade[3]));
    L.rect(rnd(q[0]) - 1, rnd(q[1]) - 5, 2, 3, E.glass[4]); L.rect(rnd(q[0]) - 1, rnd(q[1]) - 6, 2, 1, WOOD[4]); if (!h.corked) L.rect(rnd(q[0]) - 1, rnd(q[1]) - 7, 2, 1, WOOD[3]); return c; },
  gem(L, T, hand, h) { const c = add(hand, [1, -2.6]), q = T(c); L.poly([[q[0], q[1] - 3.2], [q[0] + 3.2, q[1]], [q[0], q[1] + 3.2], [q[0] - 3.2, q[1]]], (x, y) => (x + 0.5 > q[0] && y + 0.5 < q[1] ? E.glass[5] : x + 0.5 > q[0] ? E.glass[3] : y + 0.5 < q[1] ? E.glass[4] : E.glass[2])); L.px(rnd(q[0]), rnd(q[1]) - 2, 0xfffff0ff); return c; },
  // a gold chain with a pendant, hung from the fingers; sw swings it
  chain(L, T, hand, h) { const sw = h.sw || 0; let q = add(hand, [1, 1]); for (let i = 0; i < 9; i++) { const t = T(q); L.rect(rnd(t[0]), rnd(t[1]), 1, 1, GOLD[i & 1 ? 5 : 3]); q = add(q, [sw * (i / 9) * 0.5, 1]); } const t = T(q), x = rnd(t[0]), y = rnd(t[1]); L.rect(x - 1, y, 3, 3, A.crimson[3]); L.px(x, y, A.crimson[4]); L.rect(x - 1, y + 3, 3, 1, GOLD[3]); return q; },
  loupe(L, T, hand, h) { const c = add(hand, [1.8, -3]), q = T(c); L.ellipse(q[0], q[1], 2.8, 2.8, (x, y, a, b) => (a * a + b * b > 0.42 ? GOLD[a > 0 ? 4 : 2] : E.glass[b < 0 ? 5 : 4])); return c; },
  cards(L, T, hand, h) { const c = add(hand, [0.6, -1]), fan = h.fan ?? 1; for (let i = -1; i <= 1; i++) { const a = dir(180 + i * 26 * fan + 6), n = [-a[1], a[0]], t = add(c, a, 11); rb(L, [T(add(c, a, 1.5)), T(t)], [5.6, 5.6], (s, uu) => (Math.abs(s) > 0.72 || uu > 8.6 ? F.black[2] : uu > 3.4 && uu < 6.4 && Math.abs(s) < 0.4 ? (i === 0 ? F.black[1] : A.crimson[3]) : s < -0.3 ? LIN[3] : LIN[4]), { flat: true }); } return c; },
  // a tossed coin: a disc, or edge-on as it turns
  coin(L, T, hand, h) { if (!h.at) return null; const q = T(h.at), x = rnd(q[0]), y = rnd(q[1]); if (h.edge) { L.rect(x, y - 1, 1, 3, GOLD[4]); L.px(x, y - 1, GOLD[5]); } else { L.rect(x - 1, y - 1, 3, 3, GOLD[4]); L.rect(x - 1, y - 1, 2, 1, GOLD[5]); L.px(x + 1, y + 1, GOLD[2]); } return h.at; },
  lantern(L, T, hand, h) { const c = add(hand, [0.5, 7]), q = T(c), x = rnd(q[0]), y = rnd(q[1]); rb(L, [T(add(hand, [0, 0.4])), T(add(c, [0, -4.4]))], [1, 1], () => IRON[3], { flat: true });
    L.rect(x - 3, y - 4, 7, 9, IRON[1]); L.rect(x - 2, y - 3, 5, 7, E.flame[3]); L.rect(x - 1, y - 2, 3, 5, E.flame[4]); L.rect(x, y - 1, 1, 3, E.flame[5]); L.rect(x, y - 3, 1, 7, IRON[1]); L.rect(x - 3, y - 5, 7, 1, IRON[3]); L.rect(x - 2, y - 6, 5, 1, IRON[2]); L.rect(x - 3, y + 5, 7, 1, IRON[2]);
    for (let j = y - 12; j <= y + 2; j++) for (let i = x - 6; i <= x - 1; i++) if (L.a(i, j) && !L.a(i + 1, j) && !(i >= x - 3 && j >= y - 6)) L.px(i, j, E.flame[2]);
    return c; },
  tankard(L, T, hand, h) { const c = add(hand, [1.4, -3]), q = T(c), x = rnd(q[0]), y = rnd(q[1]); L.rect(x - 3, y - 4, 7, 9, WOOD[3]); L.rect(x + 1, y - 4, 3, 9, WOOD[4]); L.rect(x - 3, y - 4, 1, 9, WOOD[2]); L.rect(x - 3, y - 3, 7, 1, IRON[5]); L.rect(x - 3, y + 3, 7, 1, IRON[4]); L.rect(x - 3, y - 6, 7, 2, LIN[4]); L.rect(x - 2, y - 7, 4, 1, LIN[4]); L.rect(x - 3, y - 5, 2, 1, LIN[3]); L.rect(x - 6, y - 2, 3, 1, WOOD[4]); L.rect(x - 6, y + 2, 3, 1, WOOD[2]); L.rect(x - 6, y - 1, 1, 3, WOOD[3]); return c; },
  rag(L, T, hand, h) { const q = T(add(hand, [0.5, 2])); L.rect(rnd(q[0]) - 2, rnd(q[1]) - 1, 4, 5, LIN[3]); L.rect(rnd(q[0]) + 1, rnd(q[1]) - 1, 1, 5, LIN[4]); L.rect(rnd(q[0]) - 2, rnd(q[1]) + 3, 2, 2, LIN[2]); return null; },
  broom(L, T, hand, h) { const u = dir(h.a ?? 20), base = add(hand, u, 24), butt = add(hand, u, -12);
    rb(L, [T(butt), T(base)], [1.8, 1.8], (s) => WOOD[s > 0 ? 5 : 4], { flat: true });
    const n = [-u[1], u[0]]; L.poly([T(add(base, n, -2)), T(add(base, n, 2)), T(add(add(base, u, 9), n, 4.6)), T(add(add(base, u, 9), n, -4.6))], (x, y) => { const q = sub([x + 0.5, y + 0.5], T(base)), s = q[0] * n[0] + q[1] * n[1]; return Math.floor(s / 2 + 9) & 1 ? E.grass[2] : E.grass[3]; });
    rb(L, [T(add(base, n, -2.2)), T(add(base, n, 2.2))], [1.6, 1.6], () => H.leather[3], { flat: true }); return base; },
  staff(L, T, hand, h) { const tp = add(hand, [0.8, -24]), bt = [hand[0] + 1.6, -0.5]; rb(L, [T(bt), T(tp)], [2, 1.8], (s) => H.leather[s > 0 ? 2 : 1], { flat: true }); const q = T(tp); L.ellipse(q[0], q[1] - 1.5, 2.4, 2.6, (x, y, a, b) => (a > 0 && b < 0 ? A.plum[4] : b > 0.3 ? A.plum[1] : A.plum[3])); return tp; },
};

// ---------------------------------------------------------------- the generic body
// The hero's order of parts: far arm, legs, skirt, neck, torso, head, collar, near arm.
function drawPerson(Fr, g, p, T, S) {
  const br = p.br || 0, holds = {}, wd = S.B.wd || 0, k = S.B.k || 1;
  const held = (L, side, a) => { const h = side === 'N' ? p.holdN : p.holdF; if (!h) return; for (const it of [].concat(h)) { const r = IT[it.k](L, T, a.hand, it); if (r) holds[it.k] = r; } };
  const armO = (far) => ({ S: S.sleeve, si: S.si ?? 2, skin: S.skin, sleeve: S.sleeveKind || 'full', cuff: S.cuff, shape: (far ? p.handF : p.handN) || (far ? 'open' : 'fist'), glove: S.glove, k: k * (S.armK || 1), stud: S.stud });
  const legO = { R: S.legs, boot: S.boot, kind: S.bootKind || 'tall', ti: S.ti, bi: S.bi, k, buckle: S.buckle };
  const farArm = (L) => { drawArm(L, T, g.armF, true, armO(true)); if (!p.shieldFront) held(L, 'F', g.armF); };
  if (S.back) Fr.part((L) => S.back(L, T, g, p), { sep: S.backSep });
  Fr.part(farArm);
  if (S.legs) {
    Fr.part((L) => drawLeg(L, T, g.legF, true, legO), { sep: S.legs[0] });
    Fr.part((L) => drawLeg(L, T, g.legN, false, legO), { sep: S.legs[0] });
  } else {   // a robe to the floor: only the toes show
    Fr.part((L) => { for (const lg of [g.legF, g.legN]) { const q = T(lg.ankle), n = lg === g.legN; const x = rnd(q[0]), y = rnd(q[1]); L.rect(x - 3, y - 1, 6, 4, ix(S.boot, n ? 2 : 1)); L.rect(x + 3, y, 4, 3, ix(S.boot, n ? 2 : 1)); L.rect(x + 2, y, 4, 1, ix(S.boot, n ? 3 : 2)); L.rect(x - 3, y + 2, 10, 1, ix(S.boot, 0)); } });
  }
  for (const s of [].concat(S.skirt || [])) Fr.part((L) => { const hx = g.hip[0], lean = (p.lean || 0) * 0.14, tv = s.tv || [-5 - wd, 4.4 + wd + br * 0.3];
    panel(L, T, g, [s.top ?? 3.4, tv[0], tv[1]], [hx - s.back + lean, hx + s.front + lean * 2, s.hem], s.R, { base: s.base ?? 2, lit: s.lit ?? 0.72, dark: s.dark ?? 0.22, folds: s.folds || [[0.4, 0.3, 0.05, -1], [0.7, 0.78, 0.04, -1]], hemBand: s.trim ? 1.6 : 0, hemBand2: s.trim }); }, { sep: s.R[0] });
  Fr.part((L) => drawNeck(L, T, g, S.skin, { w: S.B.neck || 5 * k }));
  Fr.part((L) => drawTorso(L, Fr, g, p, S), { sep: S.sleeve[0] });
  if (S.over) Fr.part((L) => S.over(L, T, g, p), { sep: S.overSep });
  const Hd = S.headImg, tl = Hd.tilt[headFor(p.ha ?? p.hd ?? 0)], him = tl[p.face || 'n'] || tl.n, hb = T(add(add(g.neck, g.up, 3.3), g.fr, 0.6));
  Fr.part((L) => L.blit(him, rnd(hb[0] - Hd.pivot[0]), rnd(hb[1] - Hd.pivot[1] + (p.hy || 0))), { sep: S.headSep ?? ix(S.skin, S.skin.length - 5) });
  if (S.collar) Fr.part((L) => S.collar(L, T, g, p, Fr), { sep: S.collarSep });
  if (p.shieldFront) Fr.part((L) => held(L, 'F', g.armF), { sep: F.indigo[0] });
  Fr.part((L) => { drawArm(L, T, g.armN, false, armO(false)); held(L, 'N', g.armN); }, { sep: S.sleeve[0] });
  const R2 = (q) => q.map((v) => rnd(v));
  Fr.anchors = { glow: holds.crystal ? R2(holds.crystal) : holds.lantern ? R2(holds.lantern) : null, head: R2(add(g.neck, g.up, 8)) };
}

// ---------------------------------------------------------------- the people
// Everyone stands as the hero stands (tools/art/hero.mjs `base`): the same hip height, the same feet, the same arms.
const POSE = (S, o) => ({ hip: [-0.6, (S.stand ?? STAND) - 0.3], lean: 2, an: [-8, 12], af: [9, 14], fn: [6.5, 3, 0], ff: [-6, 3, 0], hd: 0, face: 'n', br: 0, ...S.pose, ...o });
const P2 = (a, o) => ({ ...a, ...o });
// the breath lives in the chest and shoulders, as his does: three seconds, a blink on the way out
const breath = (S, o = {}) => { const a = POSE(S, o), b = P2(a, { br: 1, sy: 1, lean: (a.lean ?? 2) - 0.7 }); return clip([[a, 30, 2], [b, 26, 0], [P2(b, { face: 'blink' }), 5, 0], [b, 18, 2]], { loop: true, tb: 6 }); };

// the stroll up and down before a stall: the smith's walk (tools/art/folk_smith_clips.mjs) at an easier pace. Eight
// frames; the planted foot goes back `st` px a frame, so the body's move is st px a frame and the feet never slide.
// A free arm swings against its leg; a hand that carries something keeps it, riding the step. S.walk: { st (stride,
// px a frame), t (ticks a frame), lift, lean } - a robe to the floor takes short steps, the old go slower.
const WN = [2, 1, 0, -1, -2, -1, 0.34, 1.34], LN = [0, 0, 0, 0, 0, 3, 4.5, 2], BOB = [-0.8, 0, 0.6, 0, -0.8, 0, 0.6, 0];
function stroll(S, base) {
  const w = { st: S.legs ? 3 : 2, t: S.legs ? 5 : 6, lift: 1, lean: 3, ...(S.walk || {}) }, fx0 = (base.fn[0] + base.ff[0]) / 2;
  const foot = (i) => [fx0 + WN[i] * w.st, 3 + LN[i] * w.lift, LN[i] ? -8 : 0];
  return { loop: true, move: w.st / w.t, frames: WN.map((_, i) => {
    const sw = Math.sin((i / 8) * Math.PI * 2), b = BOB[i] * (S.legs ? 1 : 0.6), o = { hip: [base.hip[0], base.hip[1] + b], lean: (base.lean ?? 2) + w.lean, fn: foot(i), ff: foot((i + 4) % 8), tw: sw * 0.25, hd: (base.hd || 0) + 1 };
    if (base.hnA) o.hnA = [base.hnA[0] + sw * 0.6, base.hnA[1] - b * 0.6]; else o.an = [base.an[0] - sw * 14, base.an[1] + 6 + sw * 5];
    if (base.hfA) o.hfA = [base.hfA[0] - sw * 0.6, base.hfA[1] - b * 0.5]; else o.af = [base.af[0] + sw * 14, base.af[1] + 4 - sw * 4];
    return { t: w.t, pose: P2(base, o) }; }) };
}

export const PEOPLE = {};
function person(id, S) {
  S.headImg = makeHead(id, S.head); S.id = id; S.B = { ...B0, ...(S.Bx || {}) };
  S.draw = (Fr, g, p, T) => drawPerson(Fr, g, p, T, S);
  const base = POSE(S, {}), clips = { idle: breath(S) };
  const g = S.gesture(base, (o) => POSE(S, o));
  // the body answers the arm: as a hand rises the shoulders lift and the weight goes back a touch; before the last key he settles
  const hy0 = base.hnA ? base.hnA[1] : -30; for (const k of g.keys) { const q = k[0]; if (q === base || !q.hnA) continue; const up = clamp((hy0 - q.hnA[1]) / 20, -0.5, 1); if (q.sy === undefined) q.sy = up > 0.4 ? 1 : 0; if (q.hip === base.hip) q.hip = [base.hip[0] - up * 0.8, base.hip[1] + up * 0.5]; if (q.br === 0) q.br = up > 0.4 ? 1 : 0; }
  g.keys.splice(g.keys.length - 1, 0, [P2(base, { hip: [base.hip[0] + 0.4, base.hip[1] - 0.7], lean: (base.lean ?? 2) + 1.5, hy: 1 }), 5, 1]);
  clips.gesture = clip(g.keys, { tb: g.tb || 4 });
  const tk = S.talk ? S.talk(base, (o) => POSE(S, o)) : [[P2(base, { face: 'talk', an: [6, 30] }), 8, 1], [P2(base, { an: [10, 40] }), 8, 0], [P2(base, { face: 'talk', an: [8, 36] }), 10, 1], [base, 10, 0]];
  clips.talk = clip(tk, { tb: 4 });
  clips.walk = stroll(S, base);
  S.clips = clips; PEOPLE[id] = S;
}
const RAVEN = [F.black[1], F.black[2], F.black[3], F.black[4], F.grey[4]];                 // black hair with a cold sheen
const COAL = [F.black[1], F.black[2], F.black[4], F.grey[3], F.grey[4]];                  // black cloth, lifted so its planes read against the night
const NIGHT = [F.indigo[0], F.indigo[1], F.indigo[2], F.indigo[3], F.indigo[4]];          // the enchanter's ink-blue
const GREY = [E.marble[2], E.marble[3], E.marble[4], E.marble[5], E.marble[6]];            // an old head
// a shirt's open throat, the way the hero's shows at his collar
const throat = (c, R) => { const sw = c.u > 13.6 ? lerp(0.5, 2.4, (c.u - 13.6) / 4) : 0; return c.u >= 5 && c.v > c.e && c.v < c.e + sw ? R[c.v < c.e + 0.9 ? R.length - 3 : R.length - 2] : 0; };
// buttons down the near front, to the breastbone
const buttons = (L, T, g, col, us = [6.8, 9.4, 12]) => { for (const u of us) dot(L, T(bodyPt(g, u, lerp(2.5, 1.5, clamp((u - 5) / 11)) - 1.8)), col); };

// Garrick Ironhand, weaponsmith: black hair tied back and a full beard, a linen shirt with the sleeves rolled, a rust
// leather apron, tall boots; a sword point-down at his side. He lifts it, sights along the edge, and sets it down again.
person('garrick', {
  Bx: { wd: 0.4, k: 1.06 }, skin: H.skin,
  head: { skin: H.skin, hair: RAVEN, beard: [F.black[1], F.black[2], F.black[4]], brow: F.black[2] },
  legs: H.trouser, boot: H.leather, sleeve: LIN, si: 3, sleeveKind: 'rolled', cuff: LIN, glove: H.skin,
  skirt: { R: F.apron, tv: [-1.4, 4.8], top: 4, back: -0.6, front: 7.6, hem: 14, base: 3, lit: 0.7, folds: [[0.45, 0.4, 0.05, -1]] },
  torso: (c) => { const bib = c.v > lerp(-1.6, 0.4, clamp((c.u - 4) / 9)) && c.u < 13.4; if (c.u >= 3.4 && c.u < 5) return ix(H.leather, c.v < c.back + 1.6 ? 1 : 3); if (bib) return c.v > c.front - 1.2 ? F.apron[4] : c.u > 12.4 ? F.apron[4] : c.v < lerp(-1.6, 0.4, clamp((c.u - 4) / 9)) + 1.1 ? F.apron[2] : F.apron[3]; return throat(c, [H.skin[1], H.skin[2], H.skin[3], H.skin[3]]) || planes(LIN, c, 2); },
  over: (L, T, g) => { for (const v of [-0.4, 3.4]) rb(L, [T(bodyPt(g, 13.2, v)), T(bodyPt(g, 16.8, v - 1.2))], [1.4, 1.4], () => F.apron[2], { flat: true });
    const q = T(bodyPt(g, 3, -3.4)), x = rnd(q[0]), y = rnd(q[1]); L.rect(x - 2, y, 5, 6, H.leather[3]); L.rect(x - 2, y, 5, 2, H.leather[4]); L.rect(x - 2, y + 5, 5, 1, H.leather[1]); L.rect(x, y - 2, 2, 2, F.grey[4]); }, overSep: 0,   // the whetstone's pouch at his apron string
  pose: { hnA: [9, -31.5], elN: 1, holdN: { k: 'sword', a: 0 } },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [9, -29.5], holdN: { k: 'sword', a: -4 }, lean: 4, hip: [-0.6, 30.4], hy: 1 }), 7, 3], [P({ hnA: [3, -47], holdN: { k: 'sword', a: 84 }, hd: 3, lean: 1, hfA: [15, -45], handF: 'palm' }), 8, 1], [P({ hnA: [2, -50], holdN: { k: 'sword', a: 90 }, hd: 6, lean: 3, hfA: [16, -49], handF: 'palm', face: 'blink' }), 24, 0], [P({ hnA: [2, -50], holdN: { k: 'sword', a: 94 }, hd: 6, lean: 3, hfA: [17, -49], handF: 'palm' }), 18, 3], [P({ hnA: [10, -33], holdN: { k: 'sword', a: 8 }, lean: 5, hip: [-0.6, 30.6] }), 6, 1], [b, 10, 0]], tb: 3 }),
});

// Stevie the Stronger, armourer: a brown mane, a steel cuirass and pauldron under a blue tabard edged with gold,
// greaves; a kite shield with a star on the far arm, a hammer in the near hand. He knocks the hammer on the shield's rim.
person('stevie', {
  Bx: { wd: 0.9, k: 1.1 }, skin: H.skin,
  head: { skin: H.skin, hair: WOOD, brow: WOOD[2] },
  legs: F.grey, ti: 3, boot: SILV, bi: 2, sleeve: SILV, si: 1, cuff: SILV, glove: IRON,
  skirt: { R: F.indigo, tv: [-3, 5.2], back: 3.4, front: 6.4, hem: 15, base: 3, trim: GOLD, folds: [[0.5, 0.5, 0.04, -1]] },
  torso: (c) => { if (c.u >= 3.2 && c.u < 5) return belt(c, H.leather, GOLD); const tab = c.v > c.e - 3.4 && c.u < 14; if (tab) return Math.abs(c.v - (c.e - 3.4)) < 0.6 ? GOLD[4] : c.v > c.front - 1 ? F.indigo[2] : c.v >= c.e ? F.indigo[4] : F.indigo[3]; return c.u % 4 < 0.9 && c.u > 5 && c.u < 13 ? SILV[0] : planes(SILV, c, 1); },
  over: (L, T, g) => { const q = T(add(g.armN.sh, [0.4, 0.6])); L.ellipse(q[0], q[1], 5.6, 4.4, (x, y, a, b) => (b < -0.55 && a > -0.2 ? SILV[4] : b < -0.1 ? SILV[3] : a < -0.55 || b > 0.55 ? SILV[1] : SILV[2])); const s = T(bodyPt(g, 9.5, 3.4)); L.rect(rnd(s[0]) - 1, rnd(s[1]) - 2, 3, 1, GOLD[4]); L.rect(rnd(s[0]), rnd(s[1]) - 3, 1, 3, GOLD[5]); }, overSep: SILV[0],
  pose: { an: [-16, 10], holdN: { k: 'hammer', a: 20 }, hfA: [13, -36], elF: 1, holdF: { k: 'shield' }, shieldFront: true },
  gesture: (b, P) => { const up = P({ hnA: [-3, -44], holdN: { k: 'hammer', a: 128 }, lean: 0, hd: 2 }), tap = P({ hnA: [2, -43.5], holdN: { k: 'hammer', a: 96 }, lean: 5, hd: 5, face: 'talk', hip: [-0.2, 30.8], hfA: [14, -35] }); return { keys: [[b, 6, 2], [up, 8, 1], [tap, 4, 0], [up, 5, 0], [tap, 4, 0], [P({ hnA: [-1, -44], holdN: { k: 'hammer', a: 110 }, lean: 3 }), 12, 3], [b, 10, 0]] }; },
});

// Lily Belle the Veiled, enchanter: a purple hooded robe worked with gold, a veil over the lower face; she raises a
// violet crystal, and it hangs a moment in the air of her palm before she draws it down.
person('lily', {
  Bx: { wd: -0.7, k: 0.9 }, skin: H.skin, headSep: F.indigo[0],
  head: { skin: H.skin, hat: NIGHT, trim: SILV[3], veil: [F.indigo[3], F.indigo[4], F.indigo[5], F.indigo[5]], brow: H.skin[1] },
  legs: null, boot: NIGHT, sleeve: NIGHT, si: 2, sleeveKind: 'wide', cuff: SILV, glove: H.skin,
  skirt: { R: NIGHT, back: 6.4, front: 8.2, hem: 2, base: 2, trim: SILV, folds: [[0.3, 0.2, 0.045, -1], [0.56, 0.5, 0.04, -1], [0.78, 0.86, 0.07, 1]] },
  torso: (c) => (Math.abs(c.v - c.e) < 0.6 && c.u > 1 ? SILV[3] : c.u > 3.4 && c.u < 4.8 ? SILV[c.v > 1 ? 3 : 2] : planes(NIGHT, c, 1)),
  over: (L, T, g) => { const c = T(bodyPt(g, 13, 1.2)), x = rnd(c[0]), y = rnd(c[1]); L.rect(x - 1, y - 1, 3, 1, SILV[4]); L.rect(x - 2, y, 2, 2, SILV[4]); L.rect(x - 1, y + 2, 3, 1, SILV[3]);   // a crescent clasp
    const q = T(bodyPt(g, 3.2, 2.6)), cx = rnd(q[0]), cy = rnd(q[1]); L.rect(cx, cy, 1, 9, SILV[2]); L.rect(cx - 1, cy + 9, 3, 2, SILV[4]); L.rect(cx - 1, cy + 11, 3, 3, E.glassV[3]); L.rect(cx, cy + 11, 1, 3, E.glassV[5]); }, overSep: 0,   // the girdle's cord and its violet tassel
  pose: { hnA: [8, -40], elN: 1, handN: 'palm', holdN: { k: 'crystal' }, af: [4, 20] },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [7, -36], hy: 0.5, lean: 3 }), 6, 1], [P({ hnA: [10, -57], lean: -2, hd: -8, hfA: [1, -40] }), 10, 1], [P({ hnA: [10, -59], lean: -3, hd: -10, hfA: [14, -66], handF: 'palm', br: 1 }), 14, 2], [P({ hnA: [10, -59], lean: -3, hd: -10, hfA: [7, -68], handF: 'palm', br: 1 }), 14, 2], [P({ hnA: [10, -58], lean: -3, hd: -8, hfA: [13, -66], handF: 'palm', face: 'blink' }), 6, 0], [P({ hnA: [10, -57], lean: -2, hd: -8 }), 14, 2], [b, 12, 0]] }),
});

// Old Mother Wren, alchemist: stooped, a grey bun, a red shawl with a ragged edge over a brown gown and a green apron,
// potions at her belt; she shakes her green flask, holds it to her ear, and cackles.
person('wren', {
  Bx: { wd: -0.6, k: 0.9 }, stand: 29.2, skin: H.skin,
  head: { skin: H.skin, hair: GREY, brow: H.skin[1] },
  legs: null, boot: H.leather, sleeve: A.crimson, si: 2, cuff: WOOD, glove: H.skin,
  skirt: [{ R: WOOD, back: 6, front: 8, hem: 2, base: 2, folds: [[0.3, 0.24, 0.05, -1], [0.56, 0.5, 0.05, -1], [0.78, 0.86, 0.07, 1]] }, { R: E.grass, tv: [-0.6, 4.6], top: 4, back: -1, front: 8.4, hem: 9, base: 3, lit: 0.7, folds: [[0.5, 0.46, 0.05, -1]] }],
  torso: (c) => { const fr = 9.4 + (Math.floor((c.v + 8) / 2.4) & 1) * 1.4; if (c.u > fr) return planes(A.crimson, c, 2); if (c.u > fr - 1) return A.crimson[1]; if (c.u >= 3.4 && c.u < 4.8) return ix(H.leather, c.v > 0 ? 3 : 2); return c.v > c.e - 2 && c.u < 9 ? ix(E.grass, c.v >= c.e ? 4 : 3) : planes(WOOD, c, 2); },
  over: (L, T, g) => { for (const [v, R] of [[-2.6, A.crimson], [0.6, E.glass], [3.4, A.jade]]) { const q = T(bodyPt(g, 2.8, v)); L.rect(rnd(q[0]) - 1, rnd(q[1]) + 1, 3, 3, R[3]); L.rect(rnd(q[0]), rnd(q[1]) - 1, 1, 2, R[4]); L.px(rnd(q[0]) + 1, rnd(q[1]) + 1, R[4]); } }, overSep: H.leather[0],
  pose: { lean: 16, hd: 4, kn: -1, kf: -1, hnA: [12, -32], elN: 1, holdN: { k: 'flask' }, hfA: [10, -27], elF: 1, handF: 'fist', fn: [7, 3, 0], ff: [-5, 3, 0] },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [9, -39], lean: 10 }), 6, 0], [P({ hnA: [12, -43], lean: 11, face: 'talk' }), 4, 0], [P({ hnA: [8, -40], lean: 10 }), 4, 0], [P({ hnA: [12, -43], lean: 11 }), 4, 0], [P({ hnA: [9, -50], lean: 6, hd: 10 }), 10, 1], [P({ hnA: [9, -51], lean: 6, hd: 12, face: 'blink' }), 24, 0], [P({ hnA: [9, -39], lean: 10, face: 'talk', hy: -0.5 }), 6, 0], [P({ hnA: [9, -39], lean: 11, face: 'talk', hy: 0.5 }), 6, 0], [P({ hnA: [9, -39], lean: 10, face: 'talk', hy: -0.5 }), 6, 1], [b, 10, 0]] }),
});

// Zafir the Lapidary: dark skin, a short black beard, a tall teal turban with a jewel, an ochre robe and a teal stole;
// he holds a blue stone up to the light and turns it.
person('zafir', {
  skin: F.skinD,
  head: { skin: F.skinD, hair: RAVEN, beard: [F.black[1], F.black[2], F.black[4]], hat: [F.teal[1], F.teal[2], F.teal[3], F.teal[4]], trim: GOLD[4], brow: F.black[1] },
  legs: F.teal, ti: 2, boot: H.leather, sleeve: F.ochre, si: 3, sleeveKind: 'wide', cuff: GOLD, glove: F.skinD,
  skirt: { R: F.ochre, back: 6.4, front: 6.4, hem: 15, base: 3, trim: GOLD, folds: [[0.4, 0.32, 0.05, -1], [0.72, 0.8, 0.04, -1]] },
  over: (L, T, g) => { [[A.crimson, 0.4], [E.glass, 2.2], [A.jade, 4]].forEach(([R, v], i) => { const q = T(bodyPt(g, 2.2 - (i & 1), v)); L.rect(rnd(q[0]), rnd(q[1]), 2, 2, R[3]); L.px(rnd(q[0]) + 1, rnd(q[1]), R[4]); }); }, overSep: F.ochre[1],
  torso: (c) => (c.u > 3.4 && c.u < 4.8 ? ix(F.teal, c.v > 1 ? 4 : 3) : planes(F.ochre, c, 2)),
  collar: (L, T, g) => { const a = bodyPt(g, 16.6, -3.4), m = bodyPt(g, 12, 2.6), b = bodyPt(g, 0.5, 4); rb(L, [T(a), T(m), T(b)], [3.2, 3.4, 3], (s) => F.teal[s > 0.2 ? 4 : s < -0.5 ? 2 : 3], { flat: true }); const e = T(b); L.rect(rnd(e[0]) - 2, rnd(e[1]), 4, 1, GOLD[4]); }, collarSep: F.teal[1],
  pose: { hnA: [9, -37], elN: 1, holdN: { k: 'gem' }, handN: 'palm' },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [8, -35], hy: 0.5 }), 5, 1], [P({ hnA: [12, -55], hd: -8, lean: -1 }), 10, 1], [P({ hnA: [13, -56], hd: -9, handN: 'open' }), 14, 0], [P({ hnA: [11, -56], hd: -9, handN: 'palm' }), 14, 0], [P({ hnA: [13, -56], hd: -9, handN: 'open', face: 'blink' }), 6, 0], [P({ hnA: [12, -55], hd: -8 }), 14, 2], [b, 10, 0]] }),
});

// Jamie the Curator, jeweller: a brown hooded robe over a cream under-robe, gold at the hems, a long grey beard; he
// raises his loupe to his eye and peers at a stone held in the other hand.
person('jamie', {
  skin: H.skin, headSep: WOOD[0],
  head: { skin: H.skin, hat: [WOOD[1], WOOD[2], WOOD[3], WOOD[4]], beard: [E.marble[3], E.marble[5], E.marble[6]], brow: E.marble[4] },
  legs: null, boot: H.leather, sleeve: WOOD, si: 3, sleeveKind: 'wide', cuff: GOLD, glove: H.skin,
  skirt: { R: WOOD, back: 6.2, front: 8, hem: 2, base: 3, trim: GOLD, folds: [[0.34, 0.26, 0.045, -1], [0.56, 0.5, 0.04, -1], [0.78, 0.86, 0.07, 1]] },
  torso: (c) => (c.u >= 3.4 && c.u < 4.8 ? ix(H.leather, c.v > 0 ? 3 : 2) : c.v >= c.e ? (c.v < c.e + 0.8 ? GOLD[3] : ix(LIN, c.v > c.front - 1 ? 2 : 3)) : planes(WOOD, c, 2)),
  over: (L, T, g) => { const q = T(bodyPt(g, 3.4, 1.4)), x = rnd(q[0]), y = rnd(q[1]); L.rect(x - 1, y, 3, 3, LIN[3]); L.rect(x, y, 1, 3, LIN[4]); L.rect(x, y + 3, 1, 8, LIN[2]); L.rect(x + 1, y + 3, 1, 6, LIN[3]); L.rect(x - 1, y + 11, 3, 3, LIN[3]); L.rect(x, y + 11, 1, 3, LIN[4]);   // the rope girdle, knotted, its end frayed
    const k = T(bodyPt(g, 3.2, -2.4)), kx = rnd(k[0]), ky = rnd(k[1]); L.rect(kx - 1, ky, 3, 1, IRON[4]); L.rect(kx - 2, ky + 1, 1, 3, IRON[4]); L.rect(kx + 2, ky + 1, 1, 3, IRON[3]); L.rect(kx - 1, ky + 4, 3, 1, IRON[3]); L.rect(kx - 1, ky + 5, 1, 5, GOLD[3]); L.rect(kx + 1, ky + 5, 1, 4, GOLD[4]); }, overSep: 0,   // the collection's keys on their ring
  pose: { hnA: [8, -37], elN: 1, holdN: { k: 'loupe' }, hfA: [13, -39], holdF: { k: 'chain' }, handF: 'fist' },
  gesture: (b, P) => { const ch = (sw) => ({ k: 'chain', sw }); return { keys: [[b, 6, 1], [P({ hfA: [14, -46], holdF: ch(-3), hnA: [7, -35], hd: 4 }), 8, 1], [P({ hfA: [15, -52], holdF: ch(3), hnA: [12, -55], hd: 6, lean: 4 }), 10, 1], [P({ hfA: [15, -53], holdF: ch(-2), hnA: [12, -56], hd: 7, lean: 5 }), 16, 0], [P({ hfA: [15, -53], holdF: ch(1), hnA: [12, -56], hd: 7, lean: 5 }), 14, 0], [P({ hfA: [15, -53], holdF: ch(0), hnA: [12, -56], hd: 7, lean: 5, face: 'blink' }), 5, 0], [P({ hfA: [15, -52], holdF: ch(0), hnA: [12, -55], hd: 6, lean: 4 }), 14, 2], [b, 12, 0]] }; },
});

// Fortunato, the gambler: a red coat trimmed with gold over a white shirt, dark curls and a moustache, a fan of cards
// in one hand, a coin purse; he flips a coin, catches it, and fans his cards with a flourish.
person('fortunato', {
  skin: H.skin,
  head: { skin: H.skin, hair: RAVEN, beard: [F.black[1], F.black[2], F.black[3]], brow: F.black[2] },
  legs: COAL, ti: 2, boot: COAL, bi: 2, buckle: GOLD[4], sleeve: A.crimson, si: 2, cuff: LIN, stud: GOLD[4], glove: H.skin,
  skirt: { R: A.crimson, back: 6.4, front: 6, hem: 14, base: 2, trim: GOLD, folds: [[0.42, 0.34, 0.05, -1], [0.72, 0.8, 0.04, -1]] },
  torso: (c) => belt(c, F.black, GOLD) || throat(c, H.shirt) || (Math.abs(c.v - (c.e - 0.3)) < 0.55 && c.u > 5 ? GOLD[3] : planes(A.crimson, c, 2)),
  over: (L, T, g) => { buttons(L, T, g, GOLD[5]); const q = T(bodyPt(g, 2.6, -1)); L.ellipse(q[0], q[1] + 2, 2.4, 2.6, (x, y, a, b) => (b < -0.3 ? H.leather[4] : H.leather[3])); L.px(rnd(q[0]), rnd(q[1]), GOLD[4]); }, overSep: H.leather[0],
  pose: { hfA: [11, -38], holdF: { k: 'cards' }, elF: 1, hnA: [9, -33], elN: 1 },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [8, -31], hy: 0.5, lean: 3 }), 5, 0], [P({ hnA: [10, -40], handN: 'open', holdN: { k: 'coin', at: [10, -51] }, hd: -6 }), 4, 0], [P({ hnA: [10, -38], handN: 'open', holdN: { k: 'coin', at: [10, -62], edge: true }, hd: -12 }), 4, 0], [P({ hnA: [10, -38], handN: 'open', holdN: { k: 'coin', at: [10, -68] }, hd: -14 }), 6, 0], [P({ hnA: [10, -38], handN: 'open', holdN: { k: 'coin', at: [10, -55], edge: true }, hd: -9 }), 4, 0], [P({ hnA: [10, -40], hd: -4, lean: 1 }), 8, 0], [P({ hnA: [10, -40], hd: -4, face: 'talk', hfA: [14, -44], holdF: { k: 'cards', fan: 1.6 } }), 18, 1], [b, 10, 0]] }),
});

// Malakor the Ash-Wanderer, travelling merchant: grey and gaunt, bald, a long black coat with silver clasps and a
// purple sash, a pack on his back and a tall staff; he beckons slowly with long fingers.
person('malakor', {
  Bx: { wd: -0.5, k: 0.92 }, skin: F.skinP,
  head: { skin: F.skinP, brow: F.skinP[0], eye: [0xffd8f0ff, 0xff241018] },
  legs: null, boot: F.black, sleeve: A.horn, si: 2, cuff: SILV, glove: F.skinP,
  skirt: { R: COAL, back: 6, front: 7, hem: 2, base: 2, folds: [[0.36, 0.28, 0.045, -1], [0.56, 0.5, 0.04, -1], [0.78, 0.86, 0.07, 1]] },
  torso: (c) => (c.u > 3.2 && c.u < 5.4 ? ix(A.plum, c.v > 1 ? 4 : c.v < c.back + 1.6 ? 2 : 3) : c.u > 7.6 + (Math.floor((c.v + 8) / 3) & 1) ? planes(A.horn, c, 2) : c.u > 6.6 ? A.horn[1] : planes(COAL, c, 2)),
  over: (L, T, g) => { buttons(L, T, g, SILV[4], [7, 9.6, 12.2, 14.6]); }, overSep: 0,
  back: (L, T, g) => { const a = T(bodyPt(g, 9, -9.4)), x = rnd(a[0]), y = rnd(a[1]); L.rect(x - 4, y - 8, 9, 15, H.leather[2]); L.rect(x + 2, y - 8, 3, 15, H.leather[3]); L.rect(x - 4, y - 8, 9, 2, H.leather[4]); L.rect(x - 4, y - 1, 9, 1, H.leather[1]); L.rect(x - 5, y - 2, 1, 7, H.leather[1]); L.rect(x - 3, y - 11, 7, 3, F.grey[3]); L.rect(x - 3, y - 11, 7, 1, F.grey[4]);
    L.rect(x - 7, y + 7, 1, 4, IRON[3]); L.rect(x - 9, y + 11, 5, 5, A.copper[2]); L.rect(x - 9, y + 11, 5, 1, A.copper[4]); L.rect(x - 6, y + 12, 2, 3, A.copper[3]); L.rect(x - 2, y + 7, 1, 3, IRON[3]); L.rect(x - 3, y + 10, 4, 4, IRON[2]); L.rect(x - 2, y + 11, 2, 2, E.flame[3]); }, backSep: H.leather[0],
  pose: { hfA: [11, -37], holdF: { k: 'staff' }, elF: 1, an: [-6, 10] },
  gesture: (b, P) => ({ keys: [[b, 8, 1], [P({ hnA: [11, -44], elN: 1, handN: 'open', hd: -2 }), 10, 1], [P({ hnA: [14, -46], elN: 1, handN: 'palm', face: 'talk' }), 10, 1], [P({ hnA: [9, -46], elN: 1, handN: 'open', lean: 0 }), 12, 1], [P({ hnA: [14, -46], elN: 1, handN: 'palm' }), 10, 1], [P({ hnA: [9, -46], elN: 1, handN: 'open' }), 12, 2], [b, 14, 0]] }),
});

// ---------------------------------------------------------------- the town's own
// Bram Kettle, keeper of the Tolling Bell: a bald crown, a grey fringe and moustache, a white shirt with the sleeves
// rolled, a brown waistcoat over a belly and a long apron; he polishes a tankard with a rag and holds it to the lamp.
person('bram', {
  Bx: { wd: 0.7, belly: 3.2, k: 1.08, neck: 6.4 }, skin: H.skin,
  head: { skin: H.skin, hair: GREY, brow: E.marble[3] },
  legs: F.grey, ti: 3, boot: H.leather, bootKind: 'short', sleeve: LIN, si: 3, sleeveKind: 'rolled', cuff: LIN, glove: H.skin,
  skirt: { R: LIN, tv: [-1.6, 8.2], top: 4.6, back: -0.4, front: 10.6, hem: 11, base: 3, lit: 0.7, folds: [[0.5, 0.5, 0.05, -1]] },
  torso: (c) => (c.u >= 3.6 && c.u < 5 ? LIN[c.v > 1 ? 4 : 2] : c.u < 3.6 ? ix(F.grey, 2) : throat(c, H.shirt) || (c.u < 13.6 && c.v < c.e + 1.4 ? planes(WOOD, c, 2) : c.u < 13.6 && c.v < c.e + 2.2 ? WOOD[1] : planes(LIN, c, 2))),
  over: (L, T, g) => { buttons(L, T, g, GOLD[3]); const a = T(add(g.armN.sh, [-1.4, -2.6])), x = rnd(a[0]), y = rnd(a[1]); L.rect(x - 2, y, 5, 2, LIN[4]); L.rect(x - 3, y + 2, 4, 9, LIN[3]); L.rect(x - 3, y + 2, 1, 9, LIN[2]); L.rect(x - 3, y + 8, 4, 1, A.crimson[3]); L.rect(x - 3, y + 11, 4, 1, LIN[2]); }, overSep: LIN[1],   // the bar towel over his shoulder, a red stripe at its end
  pose: { hfA: [13, -37], elF: 1, holdF: { k: 'tankard' }, hnA: [13, -34], elN: 1, holdN: { k: 'rag' } },
  gesture: (b, P) => ({ keys: [[b, 4, 1], [P({ hnA: [11, -38] }), 5, 0], [P({ hnA: [14, -34] }), 5, 0], [P({ hnA: [11, -38] }), 5, 0], [P({ hnA: [14, -34] }), 5, 0], [P({ hnA: [10, -31], hfA: [14, -49], hd: -6 }), 10, 1], [P({ hnA: [10, -31], hfA: [14, -50], hd: -7, face: 'blink' }), 20, 0], [P({ hnA: [10, -31], hfA: [14, -49], hd: -6 }), 10, 1], [b, 8, 0]] }),
});

// Jory Pell, the night watchman: a felt cap, a stubbled chin, a slate greatcoat with iron buttons; he lifts his lantern
// and looks about.
person('jory', {
  skin: H.skin,
  head: { skin: H.skin, hair: H.hair, beard: H.stubble, hat: [F.slate[1], F.slate[2], F.slate[3], F.slate[4]], brow: H.hair[2] },
  legs: F.grey, ti: 3, boot: H.leather, sleeve: F.slate, si: 3, cuff: F.slate, glove: H.glove,
  skirt: { R: F.slate, back: 6.2, front: 6, hem: 13, base: 3, folds: [[0.4, 0.3, 0.05, -1], [0.72, 0.8, 0.04, -1]] },
  torso: (c) => belt(c, H.leather, IRON) || throat(c, LIN) || planes(F.slate, c, 2),
  over: (L, T, g) => { buttons(L, T, g, IRON[5]); const k = T(bodyPt(g, 3, -1.6)), x = rnd(k[0]), y = rnd(k[1]); L.rect(x - 1, y, 3, 1, IRON[5]); L.rect(x - 2, y + 1, 1, 3, IRON[5]); L.rect(x + 2, y + 1, 1, 3, IRON[4]); L.rect(x - 1, y + 4, 3, 1, IRON[4]); L.rect(x - 1, y + 5, 1, 6, IRON[5]); L.rect(x - 1, y + 10, 2, 1, IRON[5]); L.rect(x + 1, y + 5, 1, 4, IRON[4]); }, overSep: 0,   // the gate's keys on a ring at his belt
  collar: (L, T, g, p, Fr) => { drawWrap(L, Fr, g, [A.crimson[0], A.crimson[1], A.crimson[2], A.crimson[3], A.crimson[4]], { knot: false }); }, collarSep: A.crimson[0],
  pose: { hnA: [10, -31], elN: 1, holdN: { k: 'lantern' } },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [12, -46], hd: -3, lean: 1 }), 8, 1], [P({ hnA: [13, -52], hd: -5, lean: -1, sy: 1 }), 26, 0], [P({ hnA: [12, -51], hd: 2, lean: 2, face: 'blink' }), 6, 0], [P({ hnA: [12, -51], hd: 4 }), 20, 1], [b, 12, 0]] }),
});

// Silas Crane, the undertaker: gaunt and pale under a tall hat, a black frock coat, a white stock at the throat; he
// touches the brim and bows an inch.
person('silas', {
  Bx: { wd: -0.5, k: 0.94 }, skin: A.ivory, headSep: F.black[0],
  head: { skin: A.ivory, hair: RAVEN, hat: [F.black[1], F.black[2], F.black[3], F.black[4]], trim: A.plum[2], brow: F.black[1] },
  legs: COAL, ti: 2, boot: COAL, bi: 2, bootKind: 'shoe', sleeve: COAL, si: 2, cuff: LIN, glove: LIN,
  skirt: { R: COAL, back: 6.2, front: 5.6, hem: 13, base: 3, folds: [[0.4, 0.3, 0.05, -1], [0.72, 0.8, 0.04, -1]] },
  torso: (c) => throat(c, LIN) || planes(COAL, c, 2),
  over: (L, T, g) => { buttons(L, T, g, SILV[3]); const a = T(bodyPt(g, 8.4, 0.2)), b = T(bodyPt(g, 6.6, 3.6)); rb(L, [a, [(a[0] + b[0]) / 2, Math.max(a[1], b[1]) + 1.6], b], [1, 1, 1], () => SILV[3], { flat: true }); L.rect(rnd(a[0]) - 1, rnd(a[1]) - 1, 2, 2, SILV[4]); }, overSep: 0,   // his watch chain, looped from a button to the pocket
  collar: (L, T, g) => { const q = T(bodyPt(g, 16.4, 3)); L.rect(rnd(q[0]) - 2, rnd(q[1]) - 1, 6, 2, LIN[4]); L.rect(rnd(q[0]) - 1, rnd(q[1]) + 1, 4, 4, LIN[4]); L.rect(rnd(q[0]) - 1, rnd(q[1]) + 3, 2, 2, LIN[3]); L.px(rnd(q[0]) + 1, rnd(q[1]) + 1, A.plum[3]); }, collarSep: F.black[0],
  pose: { hnA: [5, -29.5], elN: 1, hfA: [6.5, -30.5], elF: 1, handF: 'fist' },
  gesture: (b, P) => ({ keys: [[b, 6, 1], [P({ hnA: [13, -60], elN: 1, hd: 3 }), 8, 0], [P({ hnA: [15, -58], elN: 1, hd: 9, lean: 8, hip: [0, 30.8] }), 18, 1], [P({ hnA: [13, -60], elN: 1, hd: 4, lean: 3 }), 6, 1], [b, 12, 0]] }),
});

// Dusty Bray, the smith's apprentice: sandy hair, a leather apron over a grey shirt, sweeping the yard.
person('dusty', {
  Bx: { k: 0.92, wd: -0.5, torso: 15.6, th: 13.6, sh: 13.2, ua: 7.8, fa: 7 }, stand: 28.6, skin: H.skin,
  head: { skin: H.skin, hair: F.blonde.slice(0, 5), brow: F.blonde[2] },
  legs: F.slate, ti: 3, boot: H.leather, bootKind: 'short', sleeve: F.grey, si: 3, sleeveKind: 'rolled', cuff: F.grey, glove: H.skin,
  skirt: { R: H.leather, tv: [-1.4, 4.8], top: 4, back: -0.6, front: 7.4, hem: 13, base: 3, lit: 0.7, folds: [[0.45, 0.4, 0.05, -1]] },
  torso: (c) => { const bib = c.v > lerp(-1.6, 0.4, clamp((c.u - 4) / 9)) && c.u < 12.6; if (c.u >= 3.4 && c.u < 5) return ix(H.leather, c.v < c.back + 1.6 ? 1 : 2); if (bib) return ix(H.leather, c.v > c.front - 1.2 || c.u > 11.6 ? 4 : 3); return throat(c, [H.skin[1], H.skin[2], H.skin[3], H.skin[3]]) || planes(F.grey, c, 2); },
  over: (L, T, g) => { const q = T(bodyPt(g, 2.6, -4.2)), x = rnd(q[0]), y = rnd(q[1]); L.rect(x - 1, y, 3, 6, A.crimson[2]); L.rect(x, y, 2, 5, A.crimson[3]); L.rect(x - 1, y + 6, 2, 2, A.crimson[2]); }, overSep: 0,   // a red rag stuffed in his belt at the back
  pose: { hnA: [9, -32], elN: 1, hfA: [12.5, -26], elF: 1, handF: 'fist', holdN: { k: 'broom', a: 30 }, lean: 6 },
  gesture: (b, P) => ({ keys: [[b, 5, 2], [P({ hnA: [4, -33], hfA: [8, -27.5], holdN: { k: 'broom', a: 44 }, lean: 2, hip: [-1.6, 28.4] }), 7, 2], [P({ hnA: [15, -30], hfA: [17.5, -23.5], holdN: { k: 'broom', a: 14 }, lean: 12, hip: [1, 27.4], hd: 6 }), 6, 2], [P({ hnA: [4, -33], hfA: [8, -27.5], holdN: { k: 'broom', a: 44 }, lean: 2, hip: [-1.6, 28.4] }), 7, 2], [P({ hnA: [15, -30], hfA: [17.5, -23.5], holdN: { k: 'broom', a: 14 }, lean: 12, hip: [1, 27.4], hd: 6 }), 6, 2], [b, 8, 0]] }),
  talk: (b, P) => [[P({ ...b, face: 'talk', hd: -2 }), 10, 0], [P({ ...b, hd: -2 }), 8, 0], [P({ ...b, face: 'talk' }), 10, 1], [b, 10, 0]],
});

export const VENDOR_IDS = ['garrick', 'stevie', 'lily', 'wren', 'zafir', 'jamie', 'fortunato', 'malakor'];
export const TOWN_IDS = ['bram', 'jory', 'silas', 'dusty'];

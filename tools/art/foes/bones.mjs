import {harness} from './_recast.mjs';
// The Bone Host (src/foes/bones.js, atlas foe_bones). Skeletons posed on a rig and rasterised straight onto the grid
// part by part: bone limbs with knuckled ends, a ribcage drawn in the spine's own space so its ribs slant the right way
// at any lean, hand-pixelled skulls (level, tipped back, chin down) with a jaw that drops on its own, and each kind's
// kit laid over: a sack of bones, a sallet and tabard, a cowl and quiver, a pavise, a cavalier's hat, a cantor's
// mitre. The kinds off the rig (the cur, the wyrm, the pillar) are built from the same bone parts.
//   node tools/art/foes/bones.mjs [outDir] [kind]   contact sheets (every frame of every animation, labelled)
import os from 'node:os';
import { Pack, Frame, ribbon, dir, add, clamp, lerp, hash, INK, ENV, ZOMBIE, HERO, FD, WHITE,
  tone, lit, seg, bar, ball, spr, stamp, dot, sweep, clipFloor, body, gait, kf, unit, perp, rot, headings, puff, LIGHT } from './_dead.mjs';
import { model, shape, taper, trace, despeckle, stamp as cstamp } from './_craft.mjs';

const B = FD.bone, BO = FD.boneOld, BA = FD.boneAsh, M = FD.marrow, FL = ENV.flame, IR = ENV.iron, WD = ENV.wood, RU = ZOMBIE.rust, SO = FD.soul, GD = ENV.gold;
const dark = (R, k = 1) => R.map((_, i) => R[Math.max(0, i - k)]);
const EMBER = [FL[2], FL[4]], SOUL = [SO[2], SO[4]], RED = [FD.gaze[2], FD.gaze[4]];
const LS = (n) => Math.sign(n[0] * LIGHT[0] + n[1] * LIGHT[1]) || 1;   // which side of a strip faces the light

// ------------------------------------------------------------------------------------------------ grids
// skull, facing right; `at` is where the neck meets the base of the skull. 'o' the eye's light, 'k' the socket
const SKULL = {
  level: { at: [2, 8], g: `
    ..23334..
    .2333444.
    233334443
    2333kkk44
    233kKok4k
    .233kkk4k
    .11233t4t
    ..112TtT.` },
  up: { at: [2, 8], g: `
    ...2334..
    .2333344.
    23333444k
    2333kKok4
    2333kkk44
    .2333kk4k
    .11233t4.
    ..112Tt..` },
  down: { at: [2, 7], g: `
    .233334..
    23333444.
    233334443
    .233kkk44
    .23kKok4k
    ..123kkk4
    ...1233t4
    ....112Tt` },
  // seen from the front (the pillar turning)
  face: { at: [4, 7], g: `
    ..23332..
    .2344432.
    23kk4kk32
    2kok4kok2
    23kk3kk32
    .1233321.
    ..tTtTt..` },
};
const JAW = { at: [1, 0], g: `
    .1KKKK.
    .12tTt3
    ..1223.` };
const JAWF = { at: [3, 0], g: `
    .1KKK1.
    .tTtTt.
    ..122..` };
// the giant's skull: brow ridge, a cracked crown, sockets you could put a fist in
const GSKULL = { at: [3, 13], g: `
    .....2333344....
    ...223333444455.
    ..2333333444445.
    .23333333344445k
    .2333333344444kk
    23333333kkkk444k
    2333333kKKok4445
    2333333kKKKk444k
    2333333kkkk444k.
    .2333333kk3444k.
    .1123333k3k334..
    ..112333tT4t4t4.
    ...1112TtTtTtT..` };
const GJAW = { at: [3, 0], g: `
    ..1KKKKKKKKK.
    ..12tTtTtTt4.
    ...112233344.
    ....1122333..` };
// hands (bone): `at` the wrist. hang = fingers down, fwd = reaching on, up = raised, grip = closed on a haft, open = splayed
const HAND = {
  hang: { at: [1, 0], g: `
    .34.
    2344
    2.4.
    2.3.` },
  fwd: { at: [0, 1], g: `
    .344.
    23444
    .3.4.` },
  up: { at: [1, 3], g: `
    2.4.
    2.44
    2344
    .34.` },
  grip: { at: [1, 1], g: `
    .34
    2344
    .23.` },
  open: { at: [0, 1], g: `
    ..4.4
    2344.
    234.4
    .3...` },
};
const FOOT = {
  flat: { at: [1, 0], g: `
    .23...
    .2344.
    123444` },
  tip: { at: [1, 0], g: `
    23..
    234.
    .234
    ..34` },
};
const PAL = (R, eye) => ({ 1: R[1], 2: R[2], 3: R[3], 4: R[4], 5: R[5] ?? R[4], k: M[1], K: M[0], o: eye[1], O: eye[0], t: R[4], T: R[2], m: M[2] });
// helmets and hats, anchored on the same point as the skull's `at`
const HELM = {
  sallet: { at: [5, 9], g: `
    .....iIfFFi..
    ...iIIffFWFi.
    ..iIIfffFFFFi
    .iIIffffffFFF
    iiIIIIIIIIIIf
    .uii.........
    iu...........` },
  kettle: { at: [4, 9], g: `
    ....iIfFFi...
    ...iIIfFWFi..
    ...iIffFFFi..
    .iIIIIIIIIIFf
    ..uu.....u...` },
  hood: { at: [4, 10], g: `
    ....abbcc...
    ..abbccddc..
    .abbccdddc..
    abbccdd.....
    abccd.......
    abcd........
    abcd........
    .abc........
    .aab........
    ..aa........
    ...a........` },
  mitre: { at: [3, 15], g: `
    ....wg...
    ...wWWg..
    ..wWGWWg.
    ..wWGWWg.
    .wwWGWWWg
    .wwWGWWWg
    .wwWGWWWg
    wwwWGWWWW
    gGGGGGGGGg
    .gGgGgGgG.` },
  cavalier: { at: [5, 13], g: `
    pp.............
    .pqP...........
    ..pqPP.........
    ...pPqPdde.....
    ....PdddDDe....
    ...ddddddDDde..
    .dddddddddddDDe` },
  crown: { at: [3, 13], g: `
    ..v...v...v....
    ..wv.vwv.vw....
    .vwxvwxwvwxv...
    .uvvvvvvvvvvu..` },
};
const HPAL = { i: IR[1], I: IR[2], f: IR[3], F: IR[4], W: IR[5], u: RU[1], v: RU[2], x: RU[3], w: RU[4], a: ZOMBIE.hose[0], b: ZOMBIE.hose[1], c: ZOMBIE.hose[2], d: ZOMBIE.hose[3] };
const MITRE = { w: FD.parch[3], W: FD.parch[4], g: GD[2], G: GD[4] };
const CAVAL = { p: ZOMBIE.bone[3], q: ZOMBIE.bone[2], P: ENV.carpet[3], d: FD.ebony[2], D: FD.ebony[3], e: FD.ebony[4], a: FD.ebony[1] };

// ------------------------------------------------------------------------------------------------ the skeleton
// kit: d (proportions), bone (ramp), eye ([dim, bright]), sc (how thick its bones are), skull/jaw (grids), and hooks:
//   under(F, g, p, T)   behind everything (a quiver, coat tails)   back(F, g, p, T)  over the far limbs, under the torso
//   front(F, g, p, T)   over the torso, under the head and near arm (a tabard, a robe)   helm(F, g, p, T)  over the skull
//   held(L, g, p, T, near)  what each hand holds, drawn just before its arm      over(F, g, p, T)  on top (a pavise)
// pose extras: two { a, back } (a haft held in both hands: the far hand finds it); aim / draw (a bow); jaw 0..3
const STD = { T: 16, UA: 9.5, FA: 9, TH: 11.5, SH: 11.5, ANK: 2, shD: 2.2, shN: 1.2, shF: -1.6, hipN: 0.8, hipF: -1, neck: 1.6 };
const H0 = STD.TH + STD.SH - 1 + STD.ANK;   // standing hip height
function boneLimb(L, a, b, w, R, ka, kb) {
  seg(L, a, b, w, w * 0.82, R, 0.02, { flat: true });
  if (ka) ball(L, a[0], a[1], ka, ka, R); if (kb) ball(L, b[0], b[1], kb, kb, R);
}
function handOf(L, k, R, eye, el, hd, style) {
  const u = unit(el, hd), ang = (Math.atan2(u[0], u[1]) * 180) / Math.PI; let s = style, flip = false;
  if (s === 'none') return;
  if ((k.sc || 1) > 1.3) { // a big hand: a palm and four finger bones, built at the angle it needs
    const sc = k.sc, pal = add(hd, u, 1.6 * sc); ball(L, pal[0], pal[1], 2.2 * sc, 2 * sc, R);
    const curl = s === 'grip' ? 120 : 30; for (let f = 0; f < 4; f++) { const a0 = ang - 30 + f * 20, b0 = add(pal, dir(a0), 1.6 * sc), b1 = add(b0, dir(a0 + curl * 0.5), 2.4 * sc); seg(L, b0, b1, 1.3 * sc, 1.05 * sc, R, 0.05, { flat: true }); }
    return;
  }
  if (!s) { if (Math.abs(ang) <= 40) s = 'hang'; else if (Math.abs(ang) >= 135) s = 'up'; else { s = 'fwd'; flip = ang < 0; } }
  const h = HAND[s]; stamp(L, spr(h.g, PAL(R, eye), R[3]), h.at, hd, flip || (s === 'grip' && ang < -20));
}
function footOf(L, k, R, eye, ankle, pitch) {
  const s = k.sc || 1;
  if (s > 1.3) { ball(L, ankle[0], ankle[1] + 1, 2.4 * s, 2 * s, R); seg(L, add(ankle, [0, 2 * s]), add(ankle, [pitch > 14 ? 3 * s : 6 * s, pitch > 14 ? 4 * s : 2.6 * s]), 3 * s, 2.2 * s, R, 0.06, { flat: true }); return; }
  const f = pitch > 14 ? FOOT.tip : FOOT.flat; stamp(L, spr(f.g, PAL(R, eye), R[3]), f.at, ankle);
}
// the torso in the spine's own space: pelvis bowl, lumbar column, ribcage (ribs slanting down to the front), collarbone
function torso(L, g, k, T, o = {}) {
  const R = k.bone, P = (u, v) => T(g.at(u, v)), Tt = k.d.T, s0 = k.sc || 1;
  if (!o.noPelvis) ribbon(L, [P(-1.6 * s0, -0.6 * s0), P(1 * s0, -0.3 * s0), P(2.6 * s0, 0)], [5 * s0, 8.4 * s0, 6 * s0], (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny); if (u > 1.6 * s0 && u < 3 * s0 && s > -0.2 && s < 0.5) return M[1]; return tone(R, v * 0.85 + 0.08, s < -0.75 ? -1 : 0); });
  ribbon(L, [P(o.noPelvis ? -2 : 2.4 * s0, -0.8 * s0), P(Tt * 0.45, -1.2 * s0)], [2.8 * s0, 2.6 * s0], (s, u, x, y, nx, ny) => ((u % (1.7 * s0)) < 0.55 * s0 ? R[1] : tone(R, lit(s, nx, ny) * 0.9)), { flat: true });
  const u0 = Tt * 0.42, ws = (k.ribW || [7, 11, 10.6, 7]).map((w) => w * s0), pitch = 2.5 * s0;
  ribbon(L, [P(u0, 0.2 * s0), P(Tt * 0.62, 0.8 * s0), P(Tt * 0.86, 0.6 * s0), P(Tt + 0.4 * s0, -0.2 * s0)], ws, (s, u, x, y, nx, ny) => {
    const v = lit(s, nx, ny);
    if (s < -0.58) return ((u + 0.4) % (1.8 * s0)) < 0.6 * s0 ? R[1] : tone(R, v * 0.85);   // the spine along the back
    if (s > 0.76) return tone(R, v + 0.08);                                                   // sternum
    const b = ((u + s * 1.7 * s0 + 0.2) % pitch + pitch) % pitch; return b < 1.1 * s0 ? tone(R, v + 0.04) : u > Tt * 0.5 && s > -0.3 ? M[1] : M[0];
  });
  bar(L, P(Tt - 0.6 * s0, -2.5 * s0), P(Tt - 1.2 * s0, 3.4 * s0), 1.8 * s0, R, 3);
}
// the pose with its two-handed grip and bow arms solved
function prep(k, p) {
  const d = k.d;
  if (p.two) { const g0 = body(d, p), u = dir(p.two.a), q = add(g0.armN.hand, u, -(p.two.back ?? 9)); p = { ...p, afT: [q[0], -q[1], p.two.bend ?? 1] }; }
  if (p.aim !== undefined && p.aim !== null) { // a bow in the far hand, its string drawn back by the near
    const g0 = body(d, { ...p, afT: null, anT: null }), sh = add(add(g0.neck, g0.u2, -(d.shD ?? 2)), g0.f2, d.shF ?? -1), u = dir(p.aim), grip = add(sh, u, d.UA + d.FA - 1.5);
    const nock = add(grip, u, -(3 + 12 * (p.draw || 0))), hand = p.draw > 0.05 ? nock : add(grip, [-1, 4]);
    p = { ...p, afT: [grip[0], -grip[1], -1], anT: [hand[0], -hand[1], 1], bowAt: grip, nockAt: nock };
  }
  return p;
}
export function skel(k, pose, o = {}) {
  const p = prep(k, { ...k.base, ...pose }), F = new Frame(o.w || k.fw || 112, o.h || k.fh || 96, o.ox || k.fox || 52, o.oy || k.foy || 84), g = body(k.d, p), T = (q) => F.P(q);
  const R = k.bone, RF = dark(R), eye = p.eye || k.eye, sep = R[0], hk = (name) => k[name] && k[name](F, g, p, T), s0 = k.sc || 1;
  const arm = (L, a, far) => { if(kit)return kit.arm(L,a,far); const RR = far ? RF : R; boneLimb(L, T(a.sh), T(a.el), 2.4 * s0, RR, 1.5 * s0, 1.3 * s0); boneLimb(L, T(a.el), T(a.hand), 2.1 * s0, RR, 0, 0); handOf(L, k, RR, eye, T(a.el), T(a.hand), far ? p.hf : p.hn); };
  const leg = (L, a, far) => { if(kit)return kit.leg(L,a,far); const RR = far ? RF : R; footOf(L, k, RR, eye, T(a.ankle), a.pitch); boneLimb(L, T(a.root), T(a.knee), 2.8 * s0, RR, 0, 1.7 * s0); boneLimb(L, T(a.knee), T(a.ankle), 2.3 * s0, RR, 0, 0); };
  const kit=harness(F,g,p,T);
  kit?.back();
  hk('under');
  if (k.held) F.part((L) => k.held(L, g, p, T, false));
  F.part((L) => arm(L, g.armF, true), { sep });
  if (!o.noLegs) F.part((L) => leg(L, g.legF, true), { sep });
  hk('back');
  if (!o.noLegs) F.part((L) => leg(L, g.legN, false), { sep, sepAll: true });
  F.part((L) => kit ? kit.chest(L) : torso(L, g, k, T, { noPelvis: o.noLegs }), { sep, sepAll: true });
  hk('front');
  if (!p.noHead && kit) F.part(L=>kit.head(L,T(g.head)),{sep:INK});
  else if (!p.noHead) { // neck and skull, the jaw hung below on its own
    F.part((L) => bar(L, T(add(g.neck, g.u2, -1.5 * s0)), T(add(g.neck, g.u2, 1.8 * s0)), 2.2 * s0, R, 2));
    const SK = k.skull || SKULL, sk = SK[p.head || 'level'] || SK.level, jw = k.jaw || JAW, hq = T(g.head), jaw = p.jaw ?? 0, upd = p.head === 'up' ? -1 : 0, dnd = p.head === 'down' ? -1 : 0;
    F.part((L) => stamp(L, spr(jw.g, PAL(R, eye), R[3]), jw.at, [hq[0] + upd, hq[1] + 1 + jaw + dnd]), { sep: INK, sepAll: true });
    F.part((L) => stamp(L, spr(sk.g, PAL(R, eye), R[3] + '' + eye[1]), sk.at, hq), { sep: INK, sepAll: true });
    if (!p.noHelm) hk('helm');
  }
  if (k.held) F.part((L) => k.held(L, g, p, T, true), { sep: INK });
  F.part((L) => arm(L, g.armN, false), { sep, sepAll: true });
  hk('over');
  if (p.smear) F.part((L) => { for (const m of p.smear) sweep(L, T([m.h0[0], -m.h0[1]]), m.a0, T([m.h1[0], -m.h1[1]]), m.a1, m.r, m.w || 4, m.R || HERO.smear, m.in || 0); });
  clipFloor(F); F.finish(); for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0);
  F.g=g; F.pose=p; F.repose=q=>skel(k,q,o);
  return F;
}

// ------------------------------------------------------------------------------------------------ bits of kit
// a bone (a femur), drawn along u about c, length n
function femur(L, c, u, n = 9, R = B, w = 2.2) {
  const a = add(c, u, -n / 2), b = add(c, u, n / 2), nn = perp(u);
  seg(L, a, b, w, w, R, 0.05, { flat: true });
  for (const q of [a, b]) { ball(L, ...add(q, nn, w * 0.5), w * 0.6, w * 0.6, R); ball(L, ...add(q, nn, -w * 0.5), w * 0.6, w * 0.6, R); }
}
// a leaf spearhead at q pointing along u, with a socket
function spearhead(L, q, u, n = 7, R = IR) {
  const nn = perp(u), pts = [add(q, u, -1), add(add(q, u, 1.5), nn, 2.2), add(q, u, n), add(add(q, u, 1.5), nn, -2.2)], ls = LS(nn);
  L.poly(pts, (x, y) => { const s = (x + 0.5 - q[0]) * nn[0] + (y + 0.5 - q[1]) * nn[1]; return s * ls > 0.4 ? R[5] : s * ls < -0.6 ? R[2] : R[4]; });
  bar(L, add(q, u, -2.5), add(q, u, 0.2), 2.6, R, 2);
}
// a blade from the grip h along u, n0..n1 px out, w wide, its back curving by `curve`
function blade(L, h, u, n0, n1, w, R = HERO.steel, curve = 0, tip = 0.25) {
  const nn = perp(u), ls = LS(nn), pts = [], ws = [], N = 10; for (let i = 0; i <= N; i++) { const t = i / N, dd = lerp(n0, n1, t); pts.push(add(add(h, u, dd), nn, curve * t * t)); ws.push(t > 1 - tip ? lerp(w, 0.9, (t - 1 + tip) / tip) : w); }
  ribbon(L, pts, ws, (s) => (s * ls > 0.3 ? R[4] : s * ls < -0.5 ? R[1] : R[3]), { flat: true });
}
// a crossguard and grip for a sword in the hand at h along u
function hilt(L, h, u, R = GD, gw = 3.4) { const nn = perp(u); bar(L, add(h, u, -2.4), add(h, u, 2), 1.8, HERO.leather, 3); bar(L, add(add(h, u, 2.6), nn, -gw), add(add(h, u, 2.6), nn, gw), 1.6, R, 2); ball(L, ...add(h, u, -3.2), 1.2, 1.2, R); }
// a recurve bow gripped at q, aimed along u, its string to the nock point
// (about the height of his ribs and spine: slim limbs that bend back as the string comes to the cheek, tips curling
// forward; the string a 1 px line standing well off the belly). part: 'stave', 'string' or both
function bow(L, q, u, nock, part) {
  const nn = perp(u), dr = nock ? clamp((Math.hypot(q[0] - nock[0], q[1] - nock[1]) - 3) / 12, 0, 1) : 0, rest = add(q, u, -5.5);
  const tip = (s) => add(add(q, nn, s * (13 - dr * 2)), u, -5 - dr * 3.5), mid = (s) => add(add(q, nn, s * 6.5), u, 0.4 - dr * 0.6), cur = (s) => add(add(q, nn, s * (15 - dr * 2)), u, -3.4 - dr * 3.5);
  if (part !== 'string') { for (const s of [-1, 1]) ribbon(L, [q, mid(s), tip(s), cur(s)], [2.2, 1.9, 1.5, 1.1], (ss) => (ss * LS(u) > 0.2 ? WD[5] : WD[3]), { flat: true });
    dot(L, add(q, [-0.5, -0.5]), HERO.leather[3], 2, 2); }
  if (part !== 'stave') for (const s of [-1, 1]) { const a = tip(s), b = nock || rest; L.line(Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), FD.parch[4]); }
}
// an arrow nocked at h along u: iron head, ash shaft, grey goose fletching
function arrow(L, h, u, n = 15) {
  const nn = perp(u); bar(L, h, add(h, u, n - 3), 1.2, WD, 4);
  L.poly([add(h, u, n - 3.6), add(add(h, u, n - 3.2), nn, 1.8), add(h, u, n + 0.6), add(add(h, u, n - 3.2), nn, -1.8)], () => IR[4]); dot(L, add(h, u, n - 2), IR[5]);
  for (const s of [-1, 1]) { const a = add(h, u, 0.5), b = add(add(h, u, 3.4), nn, s * 1.6); L.line(Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), s > 0 ? FD.parch[4] : FD.parch[2]); }
}

// ------------------------------------------------------------------------------------------------ heaps
// a heap of the kind's bones; t 0..1 how far it has come down and spread; o.jit nudges one bone (a twitch); o.glow
// keeps the light in the skull's sockets; o.wide scatters it (a heap struck apart); o.extra lays its gear by it
function pileOf(k, sc = 1) {
  return (t, o = {}) => {
    const F = new Frame(Math.round(96 * sc), Math.round(48 * sc), Math.round(48 * sc), Math.round(40 * sc)), R = k.bone, eye = o.glow ? k.eye : [M[2], M[1]], w = (o.wide || 1), j = o.jit ?? -9;
    const bits = [[-9, 2, 10, 2.6, 5], [6, 1, -20, 2.4, 5], [-2, 3, 70, 2.2, 4.5], [10, 2, 160, 2.2, 4], [-12, 1, 120, 2, 4], [3, 4, 30, 2.4, 5], [-6, 2, 95, 2.2, 4]];
    F.part((L) => bits.forEach(([x, y, a, bw, n], i) => { const c = F.P([x * sc * w * (0.4 + 0.6 * t) + (i === j ? 1 : 0), -y * sc * (2.2 - 1.2 * t) - 6 * sc * (1 - t) - (i === j + 2 ? 1 : 0)]), u = dir(a + 90 + (i === j ? 12 : 0)); boneLimb(L, add(c, u, -n * sc), add(c, u, n * sc), bw * sc, R, 1.4 * sc, 1.4 * sc); }), { sep: R[0] });
    F.part((L) => { const c = F.P([-1 * w * sc, -(2 + 10 * (1 - t)) * sc]); ribbon(L, [add(c, [-5 * sc, 0]), add(c, [5 * sc, -1 * sc])], [6 * sc, 5 * sc], (s, u) => (((u + s * 1.5 * sc) % (2.4 * sc) + 2.4 * sc) % (2.4 * sc) < 1.1 * sc ? R[3] : M[0])); }, { sep: R[0] });
    F.part((L) => { const SK = k.skull || SKULL, sk = SK.down || SK.level, q = F.P([(5 + 4 * t) * w * sc + (o.roll || 0), -(4 + 14 * (1 - t)) * sc + (o.wide ? 1 : 0)]); stamp(L, spr(sk.g, PAL(R, eye), R[3] + '' + eye[1]), sk.at, q); }, { sep: INK, sepAll: true });
    if (o.extra) F.part((L) => o.extra(L, F), { sep: INK });
    clipFloor(F); F.finish(); return F;
  };
}
// the common collapse: the skull jerks back, the knees go, the frame folds and comes apart into a heap that lies a
// moment (the game blinks it out over the animation's last `blink` ticks)
function collapse(k, H, o = {}) {
  const pile = o.pile || pileOf(k, k.sc || 1), x = o.lean || {}, nh = o.helmOff ? 1 : 0;
  return { blink: 30, frames: [
    kf(4, { hip: [-1, H + 0.5], lean: -6, curl: -12, head: 'up', jaw: 2, an: [70, 50], af: [110, 30], noHelm: nh, ...x }),
    kf(5, { hip: [-2, H * 0.78], lean: 8, curl: 18, head: 'down', jaw: 2, an: [10, 20], af: [20, 10], fn: [3, 0, 0], ff: [-4, 0, 0], noHelm: nh, ...x }),
    kf(4, { hip: [-2, H * 0.5], lean: 24, curl: 30, head: 'down', jaw: 3, an: [0, 10], af: [10, 10], fn: [5, 0, 0], ff: [-3, 0, 0], hy: -1, noHelm: nh, ...x }),
    { dur: 3, F: pile(0.25, o.p) }, { dur: 4, F: pile(0.6, o.p) }, { dur: 5, F: pile(1, o.p) }, { dur: 4, F: pile(1, { ...o.p, jit: 2 }) }, { dur: 50, F: pile(1, o.p) },
  ] };
}

// jump (3 frames: [0] the crouch before it goes, [1] rising, legs tucked, [2] falling, feet reaching for the floor) and
// land (2: the squash as it lands, the recovery) on the skeleton rig. The core plays them for every hop, ledge, gap,
// drop, vault and backstep (src/foes.js manoeuvre). The feet stay on the origin as in idle; a tucked foot is drawn up
// off it. x: t (how far the feet leave the floor in the drawing; a heavy frame barely leaves it), arms: false keeps the
// kind's own arms (a weapon held), and per-frame extras c, r, f (jump) and s, e (land), merged last
function leap(k, H, x = {}) {
  const L0 = k.base.lean || 0, C0 = k.base.curl || 0, t = x.t ?? 1, arm = (an, af) => (x.arms === false ? {} : { an, af });
  return {
    jump: { frames: [
      kf(6, { hip: [-1.5, H * 0.76], lean: L0 + 14, curl: C0 + 6, head: 'down', jaw: 1, fn: [5, 0, 0], ff: [-6, 0, 0], ...arm([-34, 30], [-24, 34]), ...x.c }),
      kf(6, { hip: [1, H + 0.5], lean: L0 - 4, curl: C0 - 4, head: 'up', jaw: 2, fn: [6, H * 0.36 * t, -10], ff: [-3, H * 0.24 * t, 40], ...arm([140, 30], [118, 34]), ...x.r }),
      kf(6, { hip: [0, H], lean: L0 + 4, curl: C0, head: 'level', jaw: 3, fn: [5, H * 0.08 * t, -14], ff: [-4, H * 0.14 * t, 16], ...arm([96, 14], [66, 30]), ...x.f }),
    ] },
    land: { frames: [
      kf(4, { hip: [0, H * 0.7], lean: L0 + 18, curl: C0 + 10, head: 'down', jaw: 3, fn: [6, 0, 0], ff: [-6, 0, 0], ...arm([24, 40], [12, 40]), ...x.s }),
      kf(6, { hip: [0, H * 0.92], lean: L0 + 6, curl: C0 + 3, jaw: 1, fn: [5, 0, 0], ff: [-5, 0, 0], ...x.e }),
    ] },
  };
}

// ------------------------------------------------------------------------------------------------ the kinds
// Every kind: { name, kit, anims(k) -> { anim: { frames: [{dur, p | F, adv?}], loop, hit, box, fire, at, ... } } }
const KINDS = {};

// ---- Ossuary Pitcher: hunched, a sack of bones on its hip; pulls one out and throws it end over end in a high arc
KINDS.bonelobber = {
  name: 'Ossuary Pitcher',
  kit: {
    d: { ...STD }, bone: B, eye: EMBER, fw: 96, fh: 80, fox: 44, foy: 70,
    base: { hip: [0, H0 - 1.5], lean: 14, curl: 16, head: 'level', an: [12, 30], af: [-10, 28], fn: [4, 0, 0], ff: [-4, 0, 0] },
    // the sack hangs on the far hip from a cord over the near shoulder; two knuckle-ends stick out of its mouth
    back: (F, g, p, T) => F.part((L) => {
      const q = T(g.at(1.5, -4.5)), sw = Math.round(p.sway || 0); L.poly([[q[0] - 3 - sw, q[1] - 2], [q[0] + 3 - sw, q[1] - 3], [q[0] + 3, q[1] + 5], [q[0] - 4, q[1] + 6]], (x, y) => tone(ZOMBIE.rag, 0.66 - (y - q[1]) * 0.06 + (x - q[0]) * 0.05));
      for (const [dx, dy] of [[-2, -3], [1, -4]]) { seg(L, [q[0] + dx - sw, q[1] + dy], [q[0] + dx + 1 - sw, q[1] + dy - 3], 1.6, 1.6, B); ball(L, q[0] + dx + 1 - sw, q[1] + dy - 3.5, 1.3, 1.3, B); }
      bar(L, [q[0] + 2, q[1] - 3], T(g.at(15, -1.5)), 1.2, ZOMBIE.rag, 2);
    }, { sep: INK }),
    front: (F, g, p, T) => F.part((L) => { const lo = T(g.at(0.5, 0)); ribbon(L, [lo, [lo[0] - (p.sway || 0) * 0.5, lo[1] + 7]], [7, 6], (s, u, x) => (u > 5.6 && hash(x, 3) > 0.5 ? 0 : tone(ZOMBIE.rag, 0.5 - s * 0.25)), { flat: true }); }, { sep: ZOMBIE.rag[0] }),
    held: (L, g, p, T, near) => { if (near && p.bone !== undefined) femur(L, add(T(g.armN.hand), dir(p.bone), 3), dir(p.bone + 90), 9); },
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    A.idle = { loop: true, frames: [kf(12, {}), kf(10, { hip: [0, H - 0.6], curl: 18, jaw: 1, an: [14, 28] }), kf(12, { hip: [0, H - 0.4], head: 'down', an: [13, 30] }), kf(10, { jaw: 1, af: [-12, 30] })] };
    // a jaunty, loose-limbed shamble: arms swing wide, the head bobs a beat behind
    A.walk = { loop: true, frames: gait({ n: 8, D: 24, dur: 6, H, bob: 1.4, lift: 3.5, duty: 0.58, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { an: [12 - s * 26, 26 + s * 8], af: [-8 + s * 22, 24], lean: 14 + Math.abs(s) * 3, hx: s > 0.5 ? 1 : 0, jaw: ph > 0.4 && ph < 0.6 ? 1 : 0, sway: s * 2 }; } }) };
    // into the sack, up behind the head, a long hitch (the tell), and the overarm throw
    const draw0 = { hip: [-1, H], lean: 6, curl: 10, an: [-20, -40], head: 'level' };
    const cock = { hip: [-2, H + 0.5], lean: -8, curl: -6, an: [178, 70], af: [70, 10], head: 'up', jaw: 1, bone: 170, fn: [6, 0, 0], ff: [-6, 0, 0], hn: 'grip' };
    A.throw = { fire: 5, at: [6, -48], frames: [
      kf(6, { ...draw0, an: [-30, -60], hn: 'grip' }), kf(5, { ...draw0, an: [-10, 10], bone: 60, hn: 'grip' }),
      kf(6, { ...cock, an: [150, 40], bone: 120 }), kf(9, cock), kf(4, { ...cock, hip: [-2.5, H + 0.6], an: [182, 74], hx: -1 }),
      kf(2, { hip: [2, H - 1], lean: 24, curl: 20, an: [100, 10], af: [-20, 10], head: 'level', fn: [8, 1, -10], ff: [-5, 0, 0], hn: 'open', smear: [{ h0: [-6, 50], a0: 200, h1: [10, 40], a1: 110, r: 7, w: 5 }] }),
      kf(4, { hip: [3, H - 2], lean: 34, curl: 22, an: [40, 20], af: [-30, 20], head: 'down', jaw: 2, fn: [9, 0, 0], ff: [-5, 0.5, 20], hn: 'open' }),
      kf(8, { hip: [2, H - 1.5], lean: 28, curl: 20, an: [20, 26], af: [-14, 24], head: 'level', jaw: 1, fn: [8, 0, 0], ff: [-4, 0, 0] }), kf(8, {}),
    ] };
    A.hurt = { frames: [kf(3, { hip: [-2, H + 0.5], lean: -4, curl: -10, head: 'up', jaw: 2, an: [60, 40], af: [100, 20] }), kf(6, { hip: [-3, H], lean: 4, curl: 2, head: 'up', jaw: 1, an: [30, 30], af: [40, 30] }), kf(6, { lean: 10, curl: 14 })] };
    A.death = collapse(k, H);
    Object.assign(A, leap(k, H));
    return A;
  },
};

// ---- Knitbones: lanky, grave-light in its sockets, a burial band round its loins and an iron collar. Struck down it
// falls to a heap that twitches and knits itself back together, unless the heap is struck while it lies there
// Keep the moving jaw and neck anchors, even as the bones reassemble.
const stitched={...SKULL,level:{at:[4,10],g:`
    ...23334....
    ..234m444...
    .23443m444..
    1234433m444.
    12333333344.
    12233kkk344.
    1123kKook4k.
    .1233kkk44k.
    ..11233t4t..
    ...112TtT...`}};
KINDS.knitbones = {
  name: 'Knitbones',
  kit: {
    skull: stitched, d: { ...STD, T: 16.5, UA: 10.5, FA: 10 }, bone: B, eye: SOUL, fw: 100, fh: 84, fox: 46, foy: 74,
    base: { hip: [0, H0], lean: 10, curl: 10, head: 'level', an: [30, 30], af: [20, 40], fn: [4, 0, 0], ff: [-4, 0, 0], hn: 'open', hf: 'open' },
    front: (F, g, p, T) => F.part((L) => {
      for(let j=0;j<3;j++){
        const a=T(g.at(14-j*2,-4));
        bar(L,a,add(a,[-4-j,-4+j]),2.4,B,3);
        dot(L,a,SO[3]);
      }
      const lo = T(g.at(1, 0)); ribbon(L, [add(lo, [0, -1]), [lo[0] - (p.sway || 0) * 0.6 - 1, lo[1] + 6]], [8.5, 7], (s, u, x) => (u > 4.6 && hash(x, 9) > 0.45 ? 0 : ((u + s * 2) % 3 < 0.8 ? ZOMBIE.shroud[1] : tone(ZOMBIE.shroud, 0.55 - s * 0.25))), { flat: true });
      const c = T(add(g.neck, g.u2, -0.6)); L.ellipse(c[0], c[1], 3.2, 1.6, (x, y, u, v) => (v < -0.2 ? RU[3] : RU[1])); dot(L, [c[0] + 1, c[1] - 1], RU[4]);
      if (p.chain !== 0) { const a = [c[0] - 2, c[1] + 1]; for (let i = 0; i < 4; i++) dot(L, [a[0] - i * 0.6 + (p.sway || 0) * 0.3 * i, a[1] + i * 2], i & 1 ? IR[3] : IR[4], 1, 2); }
    }, { sep: INK }),
  },
  anims(k) {
    const H = k.base.hip[1], A = {}, pile = pileOf(k);
    A.idle = { loop: true, frames: [kf(10, {}), kf(8, { jaw: 1, hx: 1 }), kf(10, { hip: [0, H - 0.5], lean: 12, an: [34, 28], af: [24, 36] }), kf(8, { jaw: 1, head: 'down' })] };
    // a long, loose lurch: the arms dangle forward and swing after the body
    A.walk = { loop: true, frames: gait({ n: 8, D: 24, dur: 7, H, bob: 1.6, lift: 3, duty: 0.6, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2), c = Math.cos(ph * Math.PI * 2); return { an: [32 + s * 14, 30 - c * 8], af: [22 - s * 14, 36], lean: 10 + Math.max(0, s) * 4, head: ph > 0.3 && ph < 0.45 ? 'down' : 'level', jaw: c > 0.7 ? 1 : 0, sway: s * 2.5 }; } }) };
    // both arms flung back over the head (the rattle), then raked down across the front with a lunge
    const up = { hip: [-2, H + 0.5], lean: -10, curl: -8, head: 'up', jaw: 2, an: [168, 30], af: [150, 40], hn: 'open', hf: 'open', fn: [5, 0, 0], ff: [-7, 0, 0] };
    A.claw = { hit: [6, 7], box: [4, -48, 30, 44], frames: [
      kf(5, { hip: [-1, H], lean: 0, curl: 0, an: [100, 50], af: [90, 50], jaw: 1 }), kf(4, up), kf(3, { ...up, hx: -1, jaw: 3 }), kf(3, { ...up, hx: 1, jaw: 2 }), kf(3, { ...up, hx: -1, jaw: 3 }),
      kf(3, { ...up, hip: [-1, H + 1], an: [176, 20], af: [160, 30] }),
      kf(2, { hip: [4, H - 2], lean: 30, curl: 20, head: 'level', jaw: 2, an: [96, 4], af: [110, 4], fn: [11, 1, -10], ff: [-6, 0, 0], hn: 'fwd', hf: 'fwd', smear: [{ h0: [2, 52], a0: 170, h1: [14, 36], a1: 80, r: 10, w: 5 }] }),
      kf(3, { hip: [6, H - 3], lean: 42, curl: 22, head: 'down', jaw: 3, an: [40, 10], af: [56, 6], fn: [13, 0, 0], ff: [-6, 0, 0], hn: 'hang', hf: 'hang', smear: [{ h0: [16, 38], a0: 100, h1: [18, 18], a1: 30, r: 8, w: 5 }] }),
      kf(10, { hip: [5, H - 3], lean: 40, curl: 22, head: 'down', jaw: 1, an: [30, 12], af: [46, 8], fn: [13, 0, 0], ff: [-6, 0, 0] }),
      kf(8, { hip: [2, H - 1], lean: 22, an: [28, 24], fn: [8, 0, 0], ff: [-4, 0, 0] }), kf(6, {}),
    ] };
    A.hurt = { frames: [kf(3, { hip: [-2, H + 0.5], lean: -6, curl: -12, head: 'up', jaw: 3, an: [80, 40], af: [110, 30] }), kf(6, { hip: [-3, H], lean: 2, curl: 4, head: 'up', jaw: 1, an: [40, 30], af: [60, 30] }), kf(6, { lean: 8 })] };
    // falls to pieces where it stands
    A.collapse = { frames: [
      kf(3, { hip: [-1, H + 0.5], lean: -6, curl: -12, head: 'up', jaw: 3, an: [80, 50], af: [120, 30] }),
      kf(4, { hip: [-1, H * 0.7], lean: 6, curl: 20, head: 'down', jaw: 2, an: [10, 20], af: [20, 10], fn: [3, 0, 0], ff: [-4, 0, 0], chain: 0 }),
      { dur: 3, F: pile(0.2, { glow: 1 }) }, { dur: 4, F: pile(0.6, { glow: 1 }) }, { dur: 6, F: pile(1, { glow: 1 }) },
    ] };
    // the heap lies twitching, grave-light guttering in the skull
    A.heap = { loop: true, frames: [{ dur: 14, F: pile(1, { glow: 1 }) }, { dur: 4, F: pile(1, { glow: 1, jit: 0 }) }, { dur: 12, F: pile(1, { glow: 1 }) }, { dur: 4, F: pile(1, { glow: 1, jit: 3 }) }, { dur: 3, F: pile(1) }] };
    // and pulls itself up again: the pieces rattle, jump together, and it snaps straight with its arms flung out
    A.knit = { frames: [
      { dur: 4, F: pile(1, { glow: 1, jit: 1 }) }, { dur: 3, F: pile(0.85, { glow: 1, jit: 4 }) }, { dur: 3, F: pile(0.5, { glow: 1, jit: 2 }) }, { dur: 3, F: pile(0.25, { glow: 1 }) },
      kf(4, { hip: [-1, H * 0.55], lean: 24, curl: 30, head: 'down', jaw: 3, an: [0, 10], af: [10, 10], fn: [5, 0, 0], ff: [-3, 0, 0], chain: 0 }),
      kf(4, { hip: [0, H * 0.85], lean: 10, curl: 14, head: 'level', jaw: 2, an: [60, 20], af: [80, 20] }),
      kf(5, { hip: [0, H + 1], lean: -4, curl: -8, head: 'up', jaw: 3, an: [130, 30], af: [140, 30], hn: 'open', hf: 'open' }),
      kf(8, {}),
    ] };
    // the heap struck while it lies: it flies apart for good
    A.death = { blink: 30, frames: [{ dur: 3, F: pile(1, { wide: 1.4 }) }, { dur: 4, F: pile(1, { wide: 1.9, roll: 3 }) }, { dur: 5, F: pile(1, { wide: 2.2, roll: 6 }) }, { dur: 46, F: pile(1, { wide: 2.3, roll: 7 }) }] };
    Object.assign(A, leap(k, H, { r: { hn: 'open', hf: 'open' }, f: { hn: 'open', hf: 'open' } }));
    return A;
  },
};

// ---- Pike Ossuant: a sallet and a wine-red tabard torn to the waist; a long ash pike held in both hands. It sets its
// feet, draws the pike back to its hip and lunges; it tilts the point up at anything that jumps
KINDS.bonespear = {
  name: 'Pike Ossuant',
  kit: {
    d: { ...STD, T: 17 }, bone: B, eye: EMBER, fw: 150, fh: 100, fox: 60, foy: 86,
    base: { hip: [0, H0], lean: 4, curl: 2, head: 'level', anT: [9, 21], two: { a: 96, back: 9 }, hn: 'grip', hf: 'grip', fn: [5, 0, 0], ff: [-5, 0, 0] },
    front: (F, g, p, T) => F.part((L) => {
      const a = g.at(16, 0.6), b = add(g.at(1, 2), [-(p.sway || 0) * 0.5, 9]), TB = ZOMBIE.tabard;
      ribbon(L, [T(a), T(g.at(8, 1.4)), T(b)], [7.2, 8, 7.4], (s, u, x, y, nx, ny) => { if (u > 22 && hash(x, 11) > 0.4) return 0; if (u > 9 && u < 15 && s > -0.3 && s < 0.4 && hash(x >> 1, y >> 1, 4) > 0.55) return M[0]; return tone(TB, lit(s, nx, ny) * 0.9, (u % 7) < 1 ? -1 : 0); }, { flat: true });
      const c = T(g.at(12.5, 1.6)); L.rect(Math.round(c[0]) - 1, Math.round(c[1]) - 1, 3, 3, GD[3]); dot(L, [c[0] - 1, c[1] + 2], GD[2]); dot(L, [c[0], c[1] - 1], GD[4]);
    }, { sep: ZOMBIE.tabard[0] }),
    helm: (F, g, p, T) => F.part((L) => { const h = HELM.sallet; stamp(L, spr(h.g, HPAL, 'sallet'), h.at, T(g.head)); }, { sep: INK }),
    held: (L, g, p, T, near) => { if (!near || !p.two) return; const h = T(g.armN.hand), u = dir(p.two.a); bar(L, add(h, u, -20), add(h, u, 27), 2, WD, 3); spearhead(L, add(h, u, 27), u, 8); },
  },
  anims(k) {
    const H = k.base.hip[1], A = {}, sp = (a) => ({ a, back: 9 });
    A.idle = { loop: true, frames: [kf(14, {}), kf(12, { hip: [0, H - 0.5], anT: [9, 20.5], jaw: 1 }), kf(14, { hip: [0, H - 0.6], lean: 5, anT: [9, 20.4], two: sp(97) }), kf(10, { jaw: 1, hx: 1 })] };
    A.walk = { loop: true, frames: gait({ n: 8, D: 24, dur: 6, H, bob: 1, lift: 3, duty: 0.6, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { anT: [9 + s * 1.5, 21 + Math.abs(s)], two: sp(96 + s * 3), lean: 5 + Math.abs(s) * 2, jaw: ph > 0.45 && ph < 0.6 ? 1 : 0 }; } }) };
    // set, draw the pike back to the hip (held: the tell), then all of it forward in one long lunge
    const set = { hip: [-3, H + 0.5], lean: -8, curl: -4, anT: [-3, 23], two: sp(94), fn: [7, 0, 0], ff: [-8, 0, 0], jaw: 1 };
    A.thrust = { hit: [3, 5], box: [12, -32, 52, 12], frames: [
      kf(5, { hip: [-1, H], lean: 0, anT: [5, 22], two: sp(95), fn: [6, 0, 0], ff: [-7, 0, 0] }), kf(10, set), kf(3, { ...set, hx: -1, anT: [-4, 23.4] }),
      kf(2, { hip: [5, H - 2], lean: 18, curl: 6, anT: [19, 25], two: sp(94), fn: [12, 2, -10], ff: [-8, 0, 0], jaw: 2, smear: [{ h0: [-3, 23], a0: 94, h1: [19, 25], a1: 94, r: 27, w: 3 }] }),
      kf(3, { hip: [8, H - 3], lean: 26, curl: 8, anT: [26, 26], two: sp(93), fn: [15, 0, 0], ff: [-7, 0, 0], jaw: 2 }),
      kf(7, { hip: [8, H - 3], lean: 26, curl: 8, anT: [26, 26], two: sp(94), fn: [15, 0, 0], ff: [-7, 0, 0], jaw: 1 }),
      kf(8, { hip: [4, H - 1], lean: 12, anT: [14, 24], two: sp(95), fn: [10, 0, 0], ff: [-6, 0, 0] }), kf(6, { fn: [6, 0, 0], ff: [-6, 0, 0] }),
    ] };
    // the lunge after the poke: drawn right back to the hip, coiled on the rear leg (the glint holds frame 2), then the
    // whole skeleton thrown in behind the point: front knee deep, rear leg straight, pike at full length
    const coil = { hip: [-5, H - 2], lean: -12, curl: -6, anT: [-7, 22], two: sp(93), fn: [8, 0, 0], ff: [-11, 0, 0], jaw: 1, head: 'level' };
    A.lunge = { hit: [3, 5], box: [12, -32, 60, 12], frames: [
      kf(4, { hip: [-2, H - 0.5], lean: -2, anT: [2, 22], two: sp(95), fn: [7, 0, 0], ff: [-8, 0, 0] }), kf(6, coil), kf(4, { ...coil, hx: -1, hip: [-5.5, H - 2.2], anT: [-8, 22.4] }),
      kf(2, { hip: [7, H - 4], lean: 26, curl: 8, anT: [22, 24], two: sp(93), fn: [16, 2, -10], ff: [-9, 0, 20], jaw: 2, smear: [{ h0: [-7, 22], a0: 93, h1: [22, 24], a1: 93, r: 27, w: 3 }] }),
      kf(3, { hip: [11, H - 6], lean: 36, curl: 10, anT: [31, 25], two: sp(92), fn: [20, 0, 0], ff: [-8, 0, 40], jaw: 3, head: 'level' }),
      kf(8, { hip: [11, H - 6], lean: 36, curl: 10, anT: [31, 25], two: sp(93), fn: [20, 0, 0], ff: [-8, 0, 40], jaw: 1 }),
      kf(9, { hip: [7, H - 3], lean: 20, anT: [18, 24], two: sp(96), fn: [15, 0, 0], ff: [-6, 0, 0] }), kf(6, { fn: [7, 0, 0], ff: [-6, 0, 0] }),
    ] };
    // the point raised at a jumper: a short hitch and a drive up and forward
    const crouch = { hip: [-2, H - 2], lean: -4, curl: -6, anT: [4, 18], two: { a: 140, back: 8 }, head: 'up', fn: [6, 0, 0], ff: [-7, 0, 0], jaw: 1 };
    A.thrustUp = { hit: [2, 4], box: [0, -96, 36, 60], frames: [
      kf(6, { ...crouch, two: { a: 128, back: 8 } }), kf(8, crouch),
      kf(2, { hip: [2, H + 1], lean: 8, curl: -10, anT: [12, 34], two: { a: 146, back: 8 }, head: 'up', jaw: 2, fn: [8, 0, 0], ff: [-6, 0, 20], smear: [{ h0: [4, 18], a0: 140, h1: [12, 34], a1: 146, r: 27, w: 3 }] }),
      kf(3, { hip: [3, H + 1.5], lean: 10, curl: -14, anT: [14, 38], two: { a: 148, back: 8 }, head: 'up', jaw: 2, fn: [8, 0, 0], ff: [-6, 1, 24] }),
      kf(8, { hip: [3, H + 1.5], lean: 10, curl: -14, anT: [14, 38], two: { a: 150, back: 8 }, head: 'up', jaw: 1, fn: [8, 0, 0], ff: [-6, 1, 24] }),
      kf(8, { hip: [1, H], anT: [10, 26], two: { a: 118, back: 9 } }), kf(5, {}),
    ] };
    A.hurt = { frames: [kf(3, { hip: [-2, H + 0.5], lean: -8, curl: -8, head: 'up', jaw: 2, anT: [4, 26], two: sp(110) }), kf(6, { hip: [-3, H], lean: -2, head: 'up', jaw: 1, anT: [6, 23], two: sp(102) }), kf(6, {})] };
    // the pike goes down with it: it lies in front of the heap
    A.death = collapse(k, H, { lean: { two: null, anT: null, an: [40, 30] }, helmOff: 1, p: { extra: (L, F) => { const a = F.P([-26, -1]), u = [1, -0.04]; bar(L, a, add(a, u, 40), 2, WD, 3); spearhead(L, add(a, u, 40), u, 7); const h = HELM.sallet; stamp(L, spr(h.g, HPAL, 'sallet'), h.at, F.P([-14, 4])); } } });
    Object.assign(A, leap(k, H, { arms: false, c: { anT: [3, 16], two: sp(100) }, r: { anT: [10, 26], two: sp(112) }, f: { anT: [9, 22], two: sp(100) }, s: { anT: [6, 14], two: sp(98) }, e: { anT: [8, 19], two: sp(96) } }));
    return A;
  },
};

// ---- Bone Bowman: hooded in a mouldering cowl, a quiver on its back; draws to the cheek and holds, then looses flat
// or high, and the arrow is drawn turning in flight
KINDS.bonearcher = {
  name: 'Bone Bowman',
  kit: {
    d: { ...STD }, bone: B, eye: EMBER, fw: 104, fh: 88, fox: 48, foy: 78,
    base: { hip: [0, H0], lean: 6, curl: 6, head: 'level', aim: 56, draw: 0, hn: 'grip', hf: 'grip', fn: [4, 0, 0], ff: [-4, 0, 0] },
    under: (F, g, p, T) => F.part((L) => {
      const a = T(g.at(15, -4.5)), b = T(g.at(5, -6)), u = unit(b, a); bar(L, b, a, 4.4, HERO.leather, 3); bar(L, add(a, u, -1), add(a, u, 0.5), 5, HERO.leather, 4);
      for (let i = 0; i < 3; i++) { const q = add(add(a, u, 1 + i * 0.6), perp(u), -1.5 + i * 1.5), e = add(q, rot(u, -8 + i * 8), 4); bar(L, q, e, 1, WD, 4); dot(L, e, i === 1 ? ENV.carpet[3] : FD.parch[4], 1, 2); }
    }, { sep: INK }),
    front: (F, g, p, T) => F.part((L) => { const a = g.at(16.6, -1.5), b = add(g.at(15, -5), [-(p.sway || 0) * 0.4, 5]); ribbon(L, [T(a), T(g.at(14, -4.5)), T(b)], [6, 6.5, 4], (s, u, x) => (u > 9 && hash(x, 7) > 0.5 ? 0 : tone(ZOMBIE.hose, 0.5 - s * 0.3)), { flat: true }); }, { sep: ZOMBIE.hose[0] }),
    helm: (F, g, p, T) => F.part((L) => { const h = HELM.hood; stamp(L, spr(h.g, HPAL, 'hood'), h.at, T(g.head));
      const a=T(g.head);
      for(let j=0;j<3;j++){
        const q=add(a,[-3-j,-6+j*3]);
        bar(L,q,add(q,[-3-j,4+(j%2)*5]),3.4,ZOMBIE.shroud,1+j%2);
        bar(L,q,add(q,[-2-j,3+(j%2)*4]),1.2,ZOMBIE.shroud,3);
      }
      const x=Math.round(a[0]),y=Math.round(a[1]);
      for(let i=-4;i<=5;i++)L.px(x+i,y-9+Math.round(i*i*.09),GD[3]);L.rect(x-3,y-9,3,3,GD[3]);L.px(x-2,y-8,GD[1]); }, { sep: INK }),
    held: (L, g, p, T, near) => { if (p.aim === undefined || p.aim === null) return; const u = dir(p.aim); const nk = p.draw > 0.05 ? T(p.nockAt) : null; if (!near) bow(L, T(p.bowAt), u, nk, 'stave'); else { bow(L, T(p.bowAt), u, nk, 'string'); if (p.nocked) arrow(L, T(p.nockAt), u, 15); } },
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    A.idle = { loop: true, frames: [kf(14, {}), kf(12, { hip: [0, H - 0.5], jaw: 1, aim: 54 }), kf(14, { hip: [0, H - 0.6], head: 'down' }), kf(10, { aim: 58 })] };
    A.walk = { loop: true, frames: gait({ n: 8, D: 24, dur: 6, H, bob: 1.2, lift: 3, duty: 0.6, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { aim: 56 + s * 6, lean: 7 + Math.abs(s) * 2, jaw: ph > 0.45 && ph < 0.6 ? 1 : 0 }; } }) };
    const shot = (aim, hold) => { const hd = aim > 100 ? 'up' : 'level', st = { hip: [-1, H + 0.3], fn: [6, 0, 0], ff: [-6, 0, 0], head: hd, lean: 0, curl: 0 }; return { fire: 4, at: aim > 100 ? [8, -46] : [12, -38], frames: [
      kf(5, { aim: (aim + 30) / 2, draw: 0 }), kf(5, { ...st, aim, draw: 0.1, nocked: 1, jaw: 1 }), kf(6, { ...st, aim, draw: 0.6, nocked: 1 }),
      kf(hold, { ...st, aim, draw: 1, nocked: 1 }),
      kf(2, { ...st, aim, draw: 0, anT: null, an: [aim + 100, 20], hn: 'open', jaw: 2, hip: [-1.5, H + 0.3] }),
      kf(8, { ...st, aim: aim - 4, draw: 0, anT: null, an: [aim + 110, 26], hn: 'open', jaw: 1, hip: [-2, H] }),
      kf(8, { aim: (aim + 30) / 2, draw: 0 }), kf(5, {}),
    ] }; };
    A.shoot = shot(90, 14);
    A.lob = shot(132, 16);
    A.hurt = { frames: [kf(3, { hip: [-2, H + 0.5], lean: -8, curl: -8, head: 'up', jaw: 2, aim: 60 }), kf(6, { hip: [-3, H], lean: -2, head: 'up', jaw: 1, aim: 40 }), kf(6, {})] };
    A.death = collapse(k, H, { helmOff: 1, lean: { aim: null, af: [60, 10] }, p: { extra: (L, F) => bow(L, F.P([-16, -2]), [0, -1], null) } });
    Object.assign(A, leap(k, H, { arms: false, c: { aim: 40 }, r: { aim: 70 }, f: { aim: 60 }, s: { aim: 36 }, e: { aim: 50 } }));
    return A;
  },
};

// ---- Pavise Bones: broad, a kettle hat, a tall pavise painted with the castle's bell held before it, a falchion
// over the top. Blows from the front ring off the pavise; it shoves with it, and chops down over it
const PAVISE = (L, c, tilt = 0, R = WD) => {
  const W = 9, Hh = 28, x0 = Math.round(c[0] - W / 2), y0 = Math.round(c[1] - Hh * 0.62), sk = tilt;
  L.poly([[x0, y0 + 2], [x0 + W, y0 + sk], [x0 + W, y0 + Hh + sk], [x0, y0 + Hh + 1]], (x, y) => { const fx = (x + 0.5 - x0) / W, fy = (y + 0.5 - y0) / Hh; if (fx < 0.16) return IR[2]; if (fx > 0.84) return IR[4]; if (fy < 0.07 + (sk / Hh) * fx || fy > 0.94) return IR[3]; const band = Math.floor(fx * 3); return R[band === 2 ? 4 : band === 1 ? 3 : 2]; });
  // the bell painted on its face
  const b = [x0 + 5, Math.round(y0 + Hh * 0.36 + sk * 0.5)]; L.rect(b[0] - 1, b[1] - 2, 3, 1, ENV.bronze[5]); L.rect(b[0] - 2, b[1] - 1, 5, 3, ENV.bronze[4]); L.rect(b[0] - 3, b[1] + 2, 7, 1, ENV.bronze[5]); dot(L, [b[0], b[1] + 3], ENV.bronze[3]); dot(L, [b[0] + 1, b[1] - 1], ENV.bronze[6]);
  for (const yy of [0.3, 0.75]) { dot(L, [x0 + W - 1, y0 + Hh * yy + sk], IR[5]); dot(L, [x0 + 1, y0 + Hh * yy + 1], IR[3]); }
};
KINDS.boneshield = {
  name: 'Pavise Bones',
  kit: {
    d: { ...STD, T: 16.5, shN: 1.6, shF: -2 }, bone: B, eye: EMBER, ribW: [8, 12, 11.6, 8], fw: 108, fh: 96, fox: 50, foy: 84,
    base: { hip: [0, H0 - 0.5], lean: 6, curl: 2, head: 'level', af: [64, 26], an: [150, -60], hn: 'grip', hf: 'grip', fn: [5, 0, 0], ff: [-5, 0, 0], sw: 140, pav: 0 },
    helm: (F, g, p, T) => F.part((L) => { const h = HELM.kettle; stamp(L, spr(h.g, HPAL, 'kettle'), h.at, T(g.head)); }, { sep: INK }),
    held: (L, g, p, T, near) => { if (!near || p.sw === undefined || p.sw === null) return; const h = T(g.armN.hand), u = dir(p.sw); blade(L, h, u, 3, 17, 3.4, HERO.steel, -1.2, 0.3); hilt(L, h, u, IR, 2.6); },
    over: (F, g, p, T) => { if (p.pav === null) return; F.part((L) => PAVISE(L, add(T(g.armF.hand), [p.pavX ?? 3, 0]), p.pav || 0), { sep: INK }); },
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    A.idle = { loop: true, frames: [kf(14, {}), kf(12, { hip: [0, H - 0.5], jaw: 1 }), kf(14, { hip: [0, H - 0.6], an: [146, -56], sw: 136 }), kf(10, { hx: 1 })] };
    // short, guarded steps behind the pavise
    A.walk = { loop: true, frames: gait({ n: 8, D: 16, dur: 7, H, bob: 0.8, lift: 2.5, duty: 0.62, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { af: [64 + s * 3, 26], an: [150 + s * 4, -60], sw: 140 + s * 5, jaw: ph > 0.45 && ph < 0.6 ? 1 : 0 }; } }) };
    // a blow taken on the pavise: it jolts back and sets again
    A.block = { frames: [kf(3, { hip: [-2, H], lean: -4, af: [56, 30], pavX: 1, pav: -1, head: 'down' }), kf(6, { hip: [-1, H], lean: 2, af: [60, 28], pav: 0 }), kf(4, {})] };
    // the shove: pavise drawn in to the chest (the tell), then driven out with the whole body behind it
    A.bash = { hit: [2, 3], box: [6, -46, 24, 46], frames: [
      kf(10, { hip: [-3, H + 0.5], lean: -6, af: [40, 50], pavX: 0, head: 'down', fn: [6, 0, 0], ff: [-7, 0, 0], jaw: 1 }), kf(3, { hip: [-3.5, H + 0.5], lean: -8, af: [36, 54], pavX: -1, head: 'down', fn: [6, 0, 0], ff: [-7, 0, 0] }),
      kf(2, { hip: [4, H - 1.5], lean: 22, af: [84, 6], pavX: 5, fn: [11, 1.5, -10], ff: [-7, 0, 0], jaw: 2 }),
      kf(6, { hip: [6, H - 2], lean: 26, af: [88, 4], pavX: 6, fn: [13, 0, 0], ff: [-6, 0, 0], jaw: 2 }),
      kf(8, { hip: [3, H - 1], lean: 14, af: [70, 20], pavX: 4, fn: [10, 0, 0], ff: [-5, 0, 0] }), kf(6, { fn: [5, 0, 0] }),
    ] };
    // the guard-break: it turns its shoulder into the pavise and coils low behind it, the rear leg loaded (the crimson
    // tell holds frame 1), then drives the whole frame through it in one long step; it overreaches and must gather
    A.gbreak = { hit: [2, 3], box: [6, -46, 26, 46], frames: [
      kf(8, { hip: [-4, H - 3], lean: 12, curl: 14, head: 'down', jaw: 1, af: [24, 66], pavX: -2, pav: 1, an: [120, -10], sw: 170, fn: [7, 0, 0], ff: [-10, 0, 0] }),
      kf(6, { hip: [-5.5, H - 5], lean: 20, curl: 18, head: 'down', jaw: 2, af: [22, 70], pavX: -3, pav: 2, an: [110, 0], sw: 176, fn: [7, 0, 0], ff: [-13, 0, 0] }),
      kf(2, { hip: [5, H - 5], lean: 42, curl: 8, head: 'down', jaw: 3, af: [82, 10], pavX: 6, pav: -2, an: [150, -50], sw: 196, fn: [16, 2, -10], ff: [-9, 0, 30] }),
      kf(6, { hip: [7, H - 5.5], lean: 46, curl: 8, head: 'down', jaw: 3, af: [86, 6], pavX: 7, pav: -2, an: [150, -50], sw: 198, fn: [17, 0, 0], ff: [-7, 0.5, 30] }),
      kf(10, { hip: [6, H - 4], lean: 36, curl: 10, head: 'level', jaw: 1, af: [72, 16], pavX: 5, pav: -1, an: [146, -50], sw: 180, fn: [16, 0, 0], ff: [-4, 0, 0] }),
      kf(6, { hip: [3, H - 1.5], lean: 16, af: [64, 26], pavX: 3, fn: [11, 0, 0], ff: [-4, 0, 0] }),
    ] };
    // the falchion raised high behind the head, then chopped down over the pavise's rim
    A.chop = { hit: [3, 4], box: [10, -60, 30, 44], frames: [
      kf(6, { an: [170, -30], sw: 190, head: 'up', jaw: 1 }), kf(9, { an: [196, -40], sw: 220, head: 'up', hip: [-1, H + 0.5], lean: 0 }), kf(3, { an: [198, -44], sw: 224, head: 'up', hx: -1 }),
      kf(2, { an: [120, 0], sw: 120, lean: 14, head: 'level', jaw: 2, smear: [{ h0: [-2, 56], a0: 220, h1: [10, 44], a1: 120, r: 16, w: 4 }] }),
      kf(3, { an: [88, 4], sw: 92, lean: 18, curl: 8, head: 'down', jaw: 2 }),
      kf(8, { an: [84, 6], sw: 88, lean: 18, curl: 8, head: 'down', jaw: 1 }), kf(8, { an: [130, -40], sw: 130 }), kf(5, {}),
    ] };
    A.hurt = { frames: [kf(3, { hip: [-2, H + 0.5], lean: -10, curl: -6, head: 'up', jaw: 2, af: [30, 50], pavX: -2, pav: 2 }), kf(7, { hip: [-3, H], lean: -2, head: 'up', jaw: 1, af: [46, 40], pavX: 0, pav: 1 }), kf(6, {})] };
    A.death = collapse(k, H, { helmOff: 1, lean: { pav: null, sw: null }, p: { extra: (L, F) => { const q = F.P([-6, -3]); L.poly([[q[0] - 13, q[1] - 2], [q[0] + 14, q[1] - 4], [q[0] + 15, q[1] + 3], [q[0] - 13, q[1] + 3]], (x, y) => (y < q[1] - 2 ? IR[4] : y > q[1] + 1 ? IR[2] : WD[3])); L.rect(q[0], q[1] - 2, 3, 2, ENV.bronze[4]); } } });
    Object.assign(A, leap(k, H, { t: 0.7, arms: false, c: { af: [40, 50], pavX: 0, head: 'down' }, r: { af: [70, 20], pav: -1, an: [160, -60] }, f: { af: [60, 30], pav: 1 }, s: { af: [40, 48], pavX: 1, pav: 1 }, e: {} }));
    return A;
  },
};

// ---- Barrow Giant: a skeleton half again a man's height out of a barrow, bones gone the colour of old earth, a
// rusted circlet, a great thighbone for a club. Raises it overhead and brings it down hard enough to shake the floor
KINDS.bonegiant = {
  name: 'Barrow Giant',
  kit: {
    d: { T: 29, UA: 17, FA: 16, TH: 20, SH: 20, ANK: 3.5, shD: 4, shN: 2.4, shF: -3, hipN: 1.4, hipF: -1.8, neck: 2.6 }, bone: BO, eye: RED, sc: 1.8, skull: { level: GSKULL }, jaw: GJAW,
    fw: 200, fh: 170, fox: 86, foy: 156,
    base: { hip: [0, 37], lean: 16, curl: 14, head: 'level', an: [40, 110], af: [10, 30], fn: [8, 0, 0], ff: [-8, 0, 0], club: 204, hn: 'grip' },
    helm: (F, g, p, T) => F.part((L) => { const h = HELM.crown; stamp(L, spr(h.g, HPAL, 'crown'), h.at, T(g.head)); }, { sep: INK }),
    held: (L, g, p, T, near) => { if (!near || p.club === undefined || p.club === null) return; const h = T(g.armN.hand), u = dir(p.club); femur(L, add(h, u, 12), u, 38, BO, 5.4); },
    front: (F, g, p, T) => F.part((L) => { for (let i = 0; i < 5; i++) { const a = T(g.at(1.5, -5 + i * 2.6)), sw = (p.sway || 0) * 0.6; L.line(Math.round(a[0]), Math.round(a[1]), Math.round(a[0] - sw), Math.round(a[1] + 6 + (i % 2) * 3), i % 2 ? IR[3] : RU[2]); } }, { sep: INK }),
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    A.idle = { loop: true, frames: [kf(16, {}), kf(14, { hip: [0, H - 1], curl: 16, jaw: 1, an: [42, 108], club: 206 }), kf(16, { hip: [0, H - 1.4], an: [38, 112], af: [12, 28], club: 202 }), kf(12, { jaw: 1, hx: 1 })] };
    // the ground takes each step: the game shakes on the footfalls
    A.walk = { loop: true, stomp: [0, 4], frames: gait({ n: 8, D: 32, dur: 10, H, bob: 2.4, lift: 7, duty: 0.62, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { an: [40 - s * 5, 110], af: [10 + s * 16, 30], lean: 16 + Math.abs(s) * 3, club: 204 + s * 4, jaw: ph > 0.45 && ph < 0.6 ? 1 : 0, sway: s * 3 }; } }) };
    // the club comes up over the head and is held there trembling (the tell), then down with the whole frame behind it
    const up = { hip: [-4, H + 1.5], lean: -6, curl: -10, head: 'level', jaw: 2, an: [176, -10], af: [160, -10], club: 196, fn: [10, 0, 0], ff: [-10, 0, 0] };
    A.smash = { hit: [5, 6], box: [8, -60, 78, 60], slam: 5, frames: [
      kf(8, { hip: [-1, H], lean: 6, an: [110, 10], club: 150 }), kf(8, up), kf(5, { ...up, hx: -1, club: 200 }), kf(5, { ...up, hx: 1, club: 194 }), kf(5, { ...up, hx: -1, club: 200, hip: [-4.5, H + 1.6] }),
      kf(2, { hip: [6, H - 5], lean: 30, curl: 20, jaw: 3, an: [110, 6], af: [100, 10], club: 112, fn: [14, 2, -10], ff: [-10, 0, 0], smear: [{ h0: [-6, 74], a0: 196, h1: [14, 56], a1: 112, r: 44, w: 8, in: 10 }] }),
      kf(4, { hip: [9, H - 10], lean: 44, curl: 26, jaw: 3, an: [70, 14], af: [76, 14], club: 58, fn: [16, 0, 0], ff: [-10, 0, 0] }),
      kf(14, { hip: [9, H - 10], lean: 44, curl: 26, jaw: 1, an: [70, 14], af: [76, 14], club: 56, fn: [16, 0, 0], ff: [-10, 0, 0] }),
      kf(10, { hip: [5, H - 5], lean: 30, an: [50, 24], club: 100, fn: [12, 0, 0], ff: [-9, 0, 0] }), kf(8, {}),
    ] };
    // a foot raised and stamped: the shock runs along the floor at him
    A.stamp = { fire: 3, at: [26, -4], slam: 3, frames: [
      kf(6, { hip: [-2, H], lean: 4, fn: [10, 6, 0], ff: [-8, 0, 0], jaw: 1 }), kf(10, { hip: [-4, H + 1], lean: -6, curl: -4, fn: [12, 16, -10], ff: [-9, 0, 0], jaw: 2, an: [60, 30], af: [80, 20] }),
      kf(4, { hip: [-4.5, H + 1.2], lean: -7, curl: -4, fn: [12, 17, -10], ff: [-9, 0, 0], jaw: 2, hx: -1, an: [64, 30], af: [84, 20] }),
      kf(3, { hip: [2, H - 2], lean: 18, fn: [14, 0, 0], ff: [-9, 0, 0], jaw: 3 }), kf(12, { hip: [3, H - 4], lean: 24, curl: 18, fn: [14, 0, 0], ff: [-9, 0, 0], jaw: 3 }),
      kf(10, { hip: [1, H - 1], fn: [10, 0, 0] }),
    ] };
    A.hurt = { frames: [kf(4, { hip: [-2, H + 0.5], lean: 6, curl: 4, jaw: 2, hx: -1 }), kf(8, { hip: [-1, H], lean: 12, jaw: 1 })] };
    A.death = collapse(k, H, { lean: { club: 60, head: 'level' }, p: {} });
    Object.assign(A, leap(k, H, { t: 0.35, arms: false, c: { hip: [-2, H * 0.84], an: [60, 100], club: 196, jaw: 2 }, r: { hip: [1, H + 0.5], lean: 10, an: [90, 80], af: [70, 30], club: 150 }, f: { an: [70, 90], af: [40, 30], club: 170 }, s: { hip: [1, H * 0.8], an: [40, 110], af: [30, 20], club: 206 }, e: { hip: [0, H * 0.94] } }));
    return A;
  },
};

// ---- Barrow Crawler: the top half of one, dragged along on its arms, its spine trailing. Comes up out of earth
KINDS.bonecrawler = {
  name: 'Barrow Crawler',
  kit: {
    d: { ...STD, UA: 10, FA: 9.5 }, bone: BO, eye: EMBER, fw: 104, fh: 72, fox: 52, foy: 62,
    base: { hip: [-6, 5], lean: 76, curl: 6, head: 'level', anT: [14, 0, 1], afT: [6, 0, 1], hn: 'fwd', hf: 'fwd' },
    under: (F, g, p, T) => F.part((L) => { const a = g.at(0, 0); for (let i = 1; i <= 5; i++) { const q = T([a[0] - 3 * i, lerp(a[1], -1.5, i / 5) + Math.sin(i * 1.3 + (p.tail || 0)) * 0.7]); L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 3 - (i > 3 ? 1 : 0), 2, BO[i & 1 ? 2 : 3]); dot(L, [q[0], q[1] - 1], BO[4]); } }, { sep: INK }),
  },
  draw: (k, p) => skel(k, p, { noLegs: true }),
  anims(k) {
    const A = {};
    A.idle = { loop: true, frames: [kf(12, {}), kf(10, { jaw: 1, hip: [-6, 5.5] }), kf(12, { head: 'down' }), kf(8, { jaw: 2, tail: 1 })] };
    // reach, plant, haul: one arm then the other, the body dragged a hand's length each time (root motion)
    A.walk = { loop: true, frames: [
      kf(6, { anT: [18, 3, 1], afT: [5, 0, 1], hip: [-6, 5], lean: 72, tail: 0 }, { adv: 0 }), kf(5, { anT: [20, 0, 1], afT: [4, 0, 1], hip: [-6, 6], lean: 70, jaw: 1 }, { adv: 2 }),
      kf(6, { anT: [16, 0, 1], afT: [1, 0, 1], hip: [-5, 5], lean: 76, tail: 1 }, { adv: 3 }), kf(5, { anT: [11, 0, 1], afT: [0, 2, 1], hip: [-5, 4.5], lean: 80 }, { adv: 2 }),
      kf(6, { anT: [9, 0, 1], afT: [12, 3, 1], hip: [-6, 5], lean: 74, tail: 2 }, { adv: 0 }), kf(5, { anT: [8, 0, 1], afT: [16, 0, 1], hip: [-6, 6], lean: 70, jaw: 1 }, { adv: 2 }),
      kf(6, { anT: [5, 0, 1], afT: [12, 0, 1], hip: [-5, 5], lean: 76, tail: 3 }, { adv: 3 }), kf(5, { anT: [4, 2, 1], afT: [7, 0, 1], hip: [-5, 4.5], lean: 80 }, { adv: 2 }),
    ] };
    // up on its hands like a dog, then down on him with both claws
    A.lunge = { hit: [4, 5], box: [6, -22, 28, 22], frames: [
      kf(5, { hip: [-6, 7], lean: 56, anT: [10, 0, 1], afT: [6, 0, 1], jaw: 1 }), kf(10, { hip: [-6, 11], lean: 30, curl: -6, anT: [8, 26, 1], afT: [4, 22, 1], hn: 'open', hf: 'open', head: 'up', jaw: 3 }),
      kf(3, { hip: [-6.5, 11.5], lean: 28, curl: -8, anT: [7, 27, 1], afT: [3, 23, 1], hn: 'open', hf: 'open', head: 'up', jaw: 2, hx: -1 }),
      kf(2, { hip: [-2, 8], lean: 60, anT: [24, 8, 1], afT: [18, 6, 1], jaw: 3, smear: [{ h0: [8, 26], a0: 170, h1: [24, 8], a1: 90, r: 4, w: 5 }] }),
      kf(3, { hip: [0, 5], lean: 78, anT: [26, 0, 1], afT: [21, 0, 1], head: 'down', jaw: 3 }, { adv: 6 }), kf(12, { hip: [0, 5], lean: 78, anT: [26, 0, 1], afT: [21, 0, 1], head: 'down', jaw: 1 }),
      kf(8, { hip: [-3, 5], lean: 76, anT: [18, 0, 1], afT: [10, 0, 1] }), kf(5, {}),
    ] };
    // up out of the earth: a hand, the skull, the other hand, then it hauls the ribs clear
    A.rise = { frames: [
      kf(8, { hip: [-6, -22], lean: 10, curl: 0, anT: [6, 4, 1], afT: [2, -6, 1], head: 'up', hn: 'open' }), kf(6, { hip: [-6, -16], lean: 12, anT: [7, 6, 1], afT: [2, -4, 1], head: 'up', hn: 'open' }), kf(6, { hip: [-6, -12], lean: 16, anT: [9, 1, 1], afT: [3, -2, 1], head: 'up', jaw: 2 }),
      kf(6, { hip: [-6, -7], lean: 30, anT: [11, 0, 1], afT: [7, 2, 1], jaw: 1 }), kf(5, { hip: [-6, -2], lean: 50, anT: [13, 0, 1], afT: [7, 0, 1] }),
      kf(5, { hip: [-6, 2], lean: 64, anT: [14, 0, 1], afT: [6, 0, 1], jaw: 2 }), kf(6, {}),
    ] };
    A.hurt = { frames: [kf(3, { hip: [-7, 7], lean: 50, head: 'up', jaw: 2, anT: [10, 6, 1] }), kf(6, { hip: [-7, 6], lean: 64, head: 'up', jaw: 1 }), kf(5, {})] };
    const pile = pileOf(k);
    // it has no legs to jump on: it bunches on its arms and flings itself off them, claws first, and lands on its hands
    A.jump = { frames: [
      kf(6, { hip: [-7, 7], lean: 62, curl: 10, head: 'down', jaw: 1, anT: [10, 0, 1], afT: [5, 0, 1], tail: 1 }),
      kf(6, { hip: [-4, 11], lean: 66, curl: -4, head: 'up', jaw: 3, anT: [22, 12, 1], afT: [18, 9, 1], hn: 'open', hf: 'open', tail: 2 }),
      kf(6, { hip: [-5, 9], lean: 80, curl: 4, head: 'level', jaw: 2, anT: [17, 1, 1], afT: [12, 2, 1], hn: 'open', hf: 'open', tail: 3 }),
    ] };
    A.land = { frames: [kf(4, { hip: [-5, 3.5], lean: 86, curl: 8, head: 'down', jaw: 3, anT: [16, 0, 1], afT: [9, 0, 1] }), kf(6, { hip: [-6, 4.5], lean: 78, jaw: 1 })] };
    A.death = { blink: 30, frames: [kf(4, { hip: [-7, 7], lean: 48, head: 'up', jaw: 3, anT: [14, 10, 1] }), kf(4, { hip: [-6, 3], lean: 84, head: 'down', jaw: 2 }), { dur: 4, F: pile(0.7) }, { dur: 5, F: pile(1) }, { dur: 4, F: pile(1, { jit: 1 }) }, { dur: 46, F: pile(1) }] };
    return A;
  },
};

// ---- Bone Cantor: a mitred skeleton in a cope gone to rags, a bell on its staff. It rings the bell and three
// knots of grave-light lift off and hunt
KINDS.bonecantor = {
  name: 'Bone Cantor',
  kit: {
    d: { ...STD, T: 17 }, bone: BA, eye: SOUL, fw: 104, fh: 100, fox: 48, foy: 88,
    base: { hip: [0, H0], lean: 4, curl: 4, head: 'level', anT: [10, 22, 1], af: [20, 30], hn: 'grip', staff: 176, fn: [3, 0, 0], ff: [-3, 0, 0] },
    front: (F, g, p, T) => F.part((L) => {
      const CP = ENV.carpet, a = g.at(16.8, -0.5), w0 = g.at(6, 0), sw = p.sway || 0, hem = [w0[0] - 2.5 - sw, -1.4 - (p.hemUp || 0)], knee = [w0[0] - 1 - sw * 0.4, w0[1] * 0.5];
      ribbon(L, [T(a), T(g.at(10, 0)), T(knee), T(hem)], [8, 10, 13, 17], (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny) + Math.sin(s * 2.4 * Math.PI + u * 0.15 + sw * 0.4) * 0.18; if (Math.abs(s - 0.1) < 0.14) return GD[v > 0.5 ? 3 : 2]; return tone(CP, v * 0.85, ((u * 0.9 + s * 2.6) % 9 + 9) % 9 < 1 ? -1 : 0); }, { flat: true });
      for (let x = 0; x < L.w; x++) { let y = L.h - 1; while (y > 0 && !L.a(x, y)) y--; if (y && hash(x >> 1, 41) > 0.6) L.px(x, y, 0); }
    }, { sep: ENV.carpet[0] }),
    helm: (F, g, p, T) => F.part((L) => { const h = HELM.mitre; stamp(L, spr(h.g, MITRE, 'mitre'), h.at, T(g.head)); }, { sep: INK }),
    held: (L, g, p, T, near) => {
      if (!near || p.staff === undefined || p.staff === null) return; const h = T(g.armN.hand), u = dir(p.staff); bar(L, add(h, u, -16), add(h, u, 18), 2, FD.ebony, 4); const top = add(h, u, 18.5); ball(L, top[0], top[1], 1.6, 1.6, GD);
      const bl = add(add(h, u, 21), [p.ring || 0, 0]); L.poly([[bl[0] - 1, bl[1] - 1], [bl[0] + 1, bl[1] - 1], [bl[0] + 2.6, bl[1] + 3.6], [bl[0] - 2.6, bl[1] + 3.6]], (x) => ENV.bronze[x > bl[0] ? 5 : 3]); dot(L, [bl[0] - 0.5, bl[1] + 4], ENV.bronze[2], 2, 1);
      if (p.glow) for (let i = 0; i < 6; i++) dot(L, add(top, dir(i * 60 + p.glow * 25), 4 + p.glow), SO[3 + (i & 1)]);
    },
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    A.idle = { loop: true, frames: [kf(16, {}), kf(12, { hip: [0, H - 0.4], jaw: 1, sway: 1 }), kf(16, { hip: [0, H - 0.6], head: 'down', sway: 0 }), kf(12, { staff: 178, sway: -1 })] };
    // a slow processional step under the cope; the staff walks with it
    A.walk = { loop: true, frames: gait({ n: 8, D: 16, dur: 8, H, bob: 0.6, lift: 2, duty: 0.64, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { anT: [10 + s, 22, 1], staff: 176 + s * 3, af: [20 + s * 10, 30], sway: s * 2, jaw: ph > 0.45 && ph < 0.6 ? 1 : 0 }; } }) };
    // the staff raised, the bell rung (shaken: the tell), then thrust at him and the lights go
    const up = { anT: [8, 40, 1], staff: 182, head: 'up', jaw: 2, af: [120, 20], lean: -4, curl: -8, hip: [-1, H + 0.5] };
    A.cast = { fire: 6, at: [12, -66], frames: [
      kf(6, { anT: [9, 30, 1], staff: 180, af: [60, 30] }), kf(5, up), kf(4, { ...up, ring: -1, glow: 1 }), kf(4, { ...up, ring: 1, glow: 2 }), kf(4, { ...up, ring: -1, glow: 3, hx: -1 }), kf(4, { ...up, ring: 1, glow: 4, hx: 1 }),
      kf(3, { anT: [18, 34, 1], staff: 150, jaw: 3, af: [80, 10], lean: 12, curl: 4, glow: 5 }), kf(10, { anT: [19, 32, 1], staff: 146, jaw: 2, af: [70, 20], lean: 12, curl: 4 }), kf(8, {}),
    ] };
    A.hurt = { frames: [kf(3, { hip: [-2, H + 0.5], lean: -8, curl: -8, head: 'up', jaw: 2, staff: 196, sway: 3 }), kf(6, { hip: [-3, H], lean: 0, head: 'up', jaw: 1, sway: -2 }), kf(6, {})] };
    // the cope empties: it all folds down inside it and the mitre tumbles off
    const heap = (t, j = 0) => {
      const F = new Frame(96, 48, 48, 40);
      F.part((L) => { const a = F.P([-14, -1]), b = F.P([14, -1]); ribbon(L, [a, F.P([0, -4 - 8 * (1 - t)]), b], [5, 8 + 8 * (1 - t), 4], (s, u) => (u % 5 < 1 ? ENV.carpet[1] : tone(ENV.carpet, 0.55 - s * 0.3))); }, { sep: INK });
      F.part((L) => { const sk = SKULL.down; stamp(L, spr(sk.g, PAL(BA, [M[2], M[1]]), 'cantorheap'), sk.at, F.P([2 + j, -6 - 10 * (1 - t)])); }, { sep: INK });
      F.part((L) => { const h = HELM.mitre; stamp(L, spr(h.g, MITRE, 'mitre'), h.at, F.P([-10 - 6 * t, 11 - 12 * (1 - t)])); }, { sep: INK });
      F.part((L) => { const h = F.P([16, -1]), u = [-1, -0.02]; bar(L, add(h, u, 0), add(h, u, 30), 2, FD.ebony, 4); }, { sep: INK });
      clipFloor(F); F.finish(); return F;
    };
    A.death = { blink: 30, frames: [kf(4, { hip: [-1, H + 0.5], lean: -6, curl: -12, head: 'up', jaw: 3, staff: 210 }), kf(5, { hip: [-2, H * 0.7], lean: 10, curl: 20, head: 'down', jaw: 2, staff: 120 }), { dur: 4, F: heap(0.4) }, { dur: 5, F: heap(0.8) }, { dur: 5, F: heap(1, 1) }, { dur: 48, F: heap(1) }] };
    Object.assign(A, leap(k, H, { t: 0.8, arms: false, c: { anT: [8, 16, 1], af: [-20, 30], sway: 2 }, r: { anT: [10, 26, 1], af: [120, 30], sway: -3, hemUp: 7 }, f: { anT: [10, 22, 1], af: [80, 30], sway: -2, hemUp: 3 }, s: { anT: [9, 15, 1], af: [20, 40], sway: 3 }, e: { anT: [10, 20, 1], sway: 1 } }));
    return A;
  },
};

// ---- Duellist Bones: the rags of a fine coat with long tails, a lace stock gone grey, a broad hat with a draggled
// plume; a sabre. It comes on in a fencer's advance, lunges, cuts twice, skips back out of reach, and parries
KINDS.bonesabre = {
  name: 'Duellist Bones',
  kit: {
    d: { ...STD, T: 16.5, TH: 12, SH: 12 }, bone: B, eye: EMBER, fw: 116, fh: 96, fox: 52, foy: 84,
    base: { hip: [0, H0 - 0.5], lean: 2, curl: 0, head: 'level', an: [70, 30], af: [150, 70], hn: 'grip', hf: 'open', sab: 112, fn: [7, 0, 0], ff: [-6, 0, 10] },
    under: (F, g, p, T) => F.part((L) => { const a = g.at(2, -2.5), sw = p.sway || 0; for (const [dx, ln] of [[-1.5, 15], [1.5, 13]]) ribbon(L, [T(add(a, [dx, 0])), T(add(a, [dx - 2 - sw * 0.6, 8])), T(add(a, [dx - 4 - sw, ln]))], [4.6, 4.4, 3.2], (s, u, x) => (u > ln - 2 && hash(x, 5) > 0.5 ? 0 : tone(FD.ebony, 0.5 + s * 0.25 - u * 0.01)), { flat: true }); }, { sep: INK }),
    front: (F, g, p, T) => F.part((L) => {
      for (const v of [-4.2, -3]) ribbon(L, [T(g.at(16.4, v)), T(g.at(9, v - 0.6)), T(g.at(3, v - 0.4))], [2.6, 2.4, 2.2], (s, u, x, y, nx, ny) => tone(FD.ebony, lit(s, nx, ny) * 0.9 + 0.1), { flat: true });
      const c = T(add(g.neck, g.f2, 2)); for (let i = 0; i < 3; i++) L.rect(Math.round(c[0]) - 1 + (i & 1), Math.round(c[1]) + i * 2 - 1, 3, 2, i === 1 ? FD.parch[3] : FD.parch[4]);
    }, { sep: INK }),
    helm: (F, g, p, T) => F.part((L) => { const h = HELM.cavalier; stamp(L, spr(h.g, CAVAL, 'caval'), h.at, T(g.head)); }, { sep: INK }),
    held: (L, g, p, T, near) => { if (!near || p.sab === undefined || p.sab === null) return; const h = T(g.armN.hand), u = dir(p.sab); blade(L, h, u, 3, 24, 2.2, HERO.steel, 2.2, 0.3); hilt(L, h, u, GD, 2.2); },
  },
  anims(k) {
    const H = k.base.hip[1], A = {};
    A.idle = { loop: true, frames: [kf(10, {}), kf(10, { hip: [0, H - 0.5], sab: 108, an: [68, 32] }), kf(10, { hip: [0, H - 0.8], sab: 104, jaw: 1 }), kf(10, { hip: [0, H - 0.4], sab: 110, sway: 1 })] };
    // the fencer's advance: the lead foot reaches, the rear foot follows, the guard never moves (root motion)
    A.walk = { loop: true, frames: [
      kf(5, { fn: [9, 3, -10], ff: [-6, 0, 10], hip: [0, H - 0.2] }, { adv: 0 }), kf(4, { fn: [12, 1, -10], ff: [-6, 0, 10], hip: [1, H - 0.8] }, { adv: 4 }),
      kf(5, { fn: [7, 0, 0], ff: [-10, 0, 10], hip: [0, H - 1.2], sway: 1 }, { adv: 0 }), kf(4, { fn: [7, 0, 0], ff: [-5, 3, 20], hip: [0, H - 0.4], sway: 2 }, { adv: 2 }),
      kf(4, { fn: [5, 0, 0], ff: [-6, 0, 10], hip: [-1, H - 0.4], sway: 1 }, { adv: 2 }),
    ] };
    // the lunge: a quick settle back, then the lead foot shoots out and the arm with it, point first
    A.lunge = { hit: [1, 2], box: [14, -40, 40, 10], frames: [
      kf(7, { hip: [-2, H - 1], lean: -4, an: [80, 40], sab: 98, fn: [6, 0, 0], ff: [-8, 0, 10], jaw: 1 }),
      kf(2, { hip: [6, H - 4], lean: 14, an: [96, 0], sab: 96, af: [160, 40], fn: [18, 2, -10], ff: [-7, 0, 10], smear: [{ h0: [4, 32], a0: 96, h1: [18, 36], a1: 96, r: 24, w: 3 }] }, { adv: 6 }),
      kf(3, { hip: [10, H - 6], lean: 18, an: [94, 0], sab: 94, af: [170, 50], fn: [22, 0, 0], ff: [-6, 0, 10], jaw: 2 }),
      kf(8, { hip: [10, H - 6], lean: 18, an: [94, 0], sab: 94, af: [170, 50], fn: [22, 0, 0], ff: [-6, 0, 10], jaw: 1 }),
      kf(6, { hip: [5, H - 3], lean: 8, an: [80, 20], sab: 104, fn: [15, 0, 0], ff: [-7, 0, 10] }), kf(5, {}),
    ] };
    // two cuts: rising from low behind, then a whip down across
    A.slash = { hit: [1, 2], hit2: [5, 6], box: [8, -54, 34, 44], frames: [
      kf(6, { an: [20, 10], sab: 10, head: 'down', lean: 6 }),
      kf(2, { an: [150, 10], sab: 160, lean: -4, curl: -4, head: 'up', jaw: 2, fn: [10, 1, -10], smear: [{ h0: [6, 22], a0: 20, h1: [8, 44], a1: 160, r: 24, w: 4 }] }),
      kf(3, { an: [170, 10], sab: 180, lean: -6, curl: -6, head: 'up', jaw: 2, fn: [10, 0, 0] }),
      kf(6, { an: [176, 20], sab: 200, lean: -6, curl: -6, head: 'up', jaw: 1, fn: [10, 0, 0] }),
      kf(2, { an: [176, 24], sab: 206, lean: -8, curl: -8, head: 'up', fn: [10, 0, 0], hx: -1 }),
      kf(2, { an: [100, 0], sab: 96, lean: 12, curl: 6, jaw: 2, fn: [12, 0, 0], smear: [{ h0: [8, 46], a0: 200, h1: [12, 36], a1: 96, r: 24, w: 4 }] }),
      kf(3, { an: [60, 10], sab: 64, lean: 16, curl: 8, head: 'down', jaw: 2, fn: [12, 0, 0] }), kf(8, { an: [56, 12], sab: 60, lean: 16, curl: 8, head: 'down', fn: [12, 0, 0] }), kf(6, {}),
    ] };
    // a skip back out of reach (the game moves it): knees bent, then off both feet
    A.hop = { frames: [kf(4, { hip: [1, H - 4], lean: 10, fn: [6, 0, 0], ff: [-5, 0, 0] }), kf(8, { hip: [-2, H + 2], lean: -10, curl: -4, fn: [5, -3, 10], ff: [-6, -5, 20], head: 'up', af: [170, 50] }), kf(6, { hip: [-1, H - 3], lean: 6, fn: [7, 0, 0], ff: [-6, 0, 10] })] };
    // the blade up across the body: a blow in front rings off it
    A.parry = { frames: [kf(3, { an: [130, -30], sab: 160, lean: -4, jaw: 1 }), kf(4, { an: [136, -40], sab: 166, lean: -6, hip: [-1, H], jaw: 2, smear: [{ h0: [8, 40], a0: 130, h1: [8, 42], a1: 166, r: 20, w: 3 }] }), kf(10, { an: [134, -36], sab: 162, lean: -4 })] };
    A.hurt = { frames: [kf(3, { hip: [-2, H + 0.5], lean: -8, curl: -8, head: 'up', jaw: 2, sab: 140, an: [100, 30] }), kf(6, { hip: [-3, H], lean: -2, head: 'up', jaw: 1, sab: 120 }), kf(6, {})] };
    A.death = collapse(k, H, { helmOff: 1, lean: { sab: null }, p: { extra: (L, F) => { const q = F.P([-22, -1]), u = [1, 0]; blade(L, q, u, 3, 24, 2.2, HERO.steel, 2, 0.3); hilt(L, q, u, GD, 2.2); const h = HELM.cavalier; stamp(L, spr(h.g, CAVAL, 'caval'), h.at, F.P([20, 6])); } } });
    Object.assign(A, leap(k, H, { arms: false, c: { an: [70, 40], sab: 100 }, r: { an: [90, 20], af: [170, 40], sab: 120 }, f: { an: [80, 30], af: [150, 60], sab: 108 }, s: { an: [60, 40], sab: 96 }, e: {} }));
    return A;
  },
};

// ------------------------------------------------------------------------------------------------ off the rig
// a two-bone limb from root to a foot target (world, y down): the joint bends to `bend`'s side
const ikp2 = (root, tgt, l1, l2, bend) => { const d = Math.hypot(tgt[0] - root[0], tgt[1] - root[1]) || 0.01, dd = Math.min(d, l1 + l2 - 0.01), ux = (tgt[0] - root[0]) / d, uy = (tgt[1] - root[1]) / d, a = (l1 * l1 - l2 * l2 + dd * dd) / (2 * dd), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)); return { mid: [root[0] + ux * a - uy * h * bend, root[1] + uy * a + ux * h * bend], end: [root[0] + ux * dd, root[1] + uy * dd] }; };
// ---- Ribcage Cur: a hound's skeleton, as an anatomist would wire one: the long canine skull (the crest along its
// crown, the great orbit with the grave-ember in it, the zygomatic arch under it, the muzzle with its fangs) over a
// mandible hinged on its own, four cervical vertebrae, a spine whose spinous processes stand tall at the withers and
// lean forward over the loins, a barrel of ribs hung from the thoracic spine to the breastbone with the dark showing
// between them, the far ribs a step darker behind; the blade of the pelvis, the tail in a whip of shrinking caudals.
// Forelegs: the scapula lying on the ribs, the humerus back to the elbow, the radius down to the wrist, the pastern and
// the toes; hind legs: the femur forward to the stifle, the tibia back to the hock with its point, the long metatarsus
// and the toes. Far limbs a step darker. Drawn with the craft (_craft.mjs): every bone a tapered form with its joint
// ends swollen, modelled in old bone. Pose (as before): hx, hh (the hip), sx, sh (the withers), arch, hf hn ff fn (the
// far and near hind and fore feet [x, height]), ha (the skull's heading, dir() deg), neck (deg), jaw (0..3), tail, curlT
const HB = FD.bone;
// one bone from a to b (frame pixels): a tapered shaft with its ends swollen into the joints, modelled
function cbone(L, a, b, w, R, o = {}) {
  const m = shape(L, taper([[a[0], a[1], w * (o.ka ?? 1.05)], [lerp(a[0], b[0], 0.5), lerp(a[1], b[1], 0.5), w * 0.62], [b[0], b[1], w * (o.kb ?? 0.95)]], 3), false);
  model(L, m, R, { depth: 0.6, lo: o.lo ?? 1, hi: o.hi ?? 4, blur: 0, rim: o.rim ?? 1, amb: 0.32 });
  return m;
}
// the skull in its own frame: a (along the muzzle), b (up); the mandible hangs from the hinge and opens by `jaw`
// a dog's skull: the braincase rounded at the back under the crest, the brow, the stop, and the long muzzle tapering
// to a tip three pixels deep with the jaw shut
const CSKULL = [[-3.6, 0.6], [-3.2, 2.2], [-1.8, 3.2], [0.4, 3.4], [2.4, 3], [3.8, 2.2], [5.6, 1.6], [7.6, 1.1], [9.4, 0.5], [9.8, -0.3], [9.2, -1], [6.8, -1.2], [4.2, -1.4], [2, -1.8], [0.2, -2.2], [-1.8, -1.8], [-3.2, -0.8]];
const CJAW = [[-1.6, -1.2], [1.6, -1.8], [8.6, -1.4], [9, -2.2], [7.4, -2.8], [1.6, -3.2], [-1, -2.8]];
function houndSkull(L, Q, jaw, R, eye, o = {}) {
  const hinge = [-0.8, -1.6], ja = -jaw * 0.25, J = (q) => { const dx = q[0] - hinge[0], dy = q[1] - hinge[1]; return Q(hinge[0] + dx * Math.cos(ja) - dy * Math.sin(ja), hinge[1] + dx * Math.sin(ja) + dy * Math.cos(ja)); };
  const jm = shape(L, CJAW.map((q) => J(q)));
  model(L, jm, dark(R), { depth: 0.6, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.3 });
  for (let i = 0; i < 4; i++) { const q = J([2.4 + i * 1.6, -1.7]); L.px(Math.round(q[0]), Math.round(q[1]), R[i === 3 ? 5 : 4]); }
  const lc = J([8, -1.2]); L.px(Math.round(lc[0]), Math.round(lc[1]), R[5]);   // the lower fang
  const m = shape(L, CSKULL.map((q) => Q(q[0], q[1])));
  const res = model(L, m, R, { depth: 0.8, lo: 1, hi: 5, gamma: 0.9, blur: 1, rim: 1, amb: 0.3 });
  const on = (x, y) => m.a(x, y);
  // the crest along the crown, lit; the zygomatic arch under the orbit
  trace(L, [Q(-2.4, 3.2), Q(1.2, 3.4)], R[5], { only: on });
  trace(L, [Q(-0.6, -0.9), Q(3, -0.4)], R[5], { only: (x, y) => on(x, y) && res.f.d(x, y) > 0.5 });
  // the orbit: a deep socket behind the stop, the ember low in it; the row of teeth; the upper fang
  cstamp(L, ['.kk', 'kko', 'kkk'], { k: M[1], o: o.dim ? M[2] : eye[1] }, Q(0.2, 1.6), [1, 1], { only: on });
  for (let i = 0; i < 4; i++) { const q = Q(3.4 + i * 1.5, -1.2); L.px(Math.round(q[0]), Math.round(q[1]), R[i & 1 ? 3 : 5]); }
  const f0 = Q(7.4, -1.1), f1 = Q(7.6, -2.9); trace(L, [f0, f1], R[5]); const f2 = Q(6.8, -1.2), f3 = Q(6.9, -2.4); trace(L, [f2, f3], R[4]);
  return m;
}
function hound(p) {
  const F = new Frame(104, 72, 52, 60), T = (q) => F.P(q), R = HB, RF = dark(HB), arch = p.arch ?? 3;
  const hip = [p.hx ?? -11, -(p.hh ?? 17)], sh = [p.sx ?? 10, -(p.sh ?? 18)], mid = [(hip[0] + sh[0]) / 2, (hip[1] + sh[1]) / 2 - arch];
  const spine = (t) => { const a = 1 - t; return [a * a * hip[0] + 2 * a * t * mid[0] + t * t * sh[0], a * a * hip[1] + 2 * a * t * mid[1] + t * t * sh[1]]; };
  const sj = add(sh, [1.4, 4.6]);   // the shoulder joint, at the front of the chest under the withers
  // a foreleg: the scapula from the withers to the joint, the humerus back to the elbow, the radius to the wrist, the
  // pastern and toes; a hind leg: femur, tibia, hock, metatarsus, toes
  const fore = (L, foot, RR, far) => {
    const wrist = [foot[0] - 0.6, -foot[1] - 3.4], root = add(sj, far ? [-1.2, 0] : [0, 0]), r = ikp2(root, wrist, 6.6, 7.4, 1);
    cbone(L, T(add(sh, far ? [-2.4, 0.6] : [-1.6, 0.8])), T(root), 1.5, RR, { ka: 1.4, kb: 1.1, lo: far ? 0 : 1, hi: far ? 2 : 4, rim: far ? 0 : 1 });   // the scapula
    cbone(L, T(root), T(r.mid), 1.25, RR, { lo: far ? 0 : 1, hi: far ? 2 : 4, rim: far ? 0 : 1 });
    cbone(L, T(r.mid), T(r.end), 1.05, RR, { lo: far ? 0 : 1, hi: far ? 2 : 4, rim: far ? 0 : 1 });
    const toe = [foot[0] + 1.8, -foot[1] - 0.6]; cbone(L, T(r.end), T(toe), 0.85, RR, { lo: far ? 0 : 1, hi: far ? 2 : 4, rim: 0 });
    const e = T(toe); L.rect(Math.round(e[0]) - 1, Math.round(e[1]), 3, 1, RR[far ? 1 : 3]);
  };
  const hind = (L, foot, RR, far) => {
    const hock = [foot[0] - 2.4, -foot[1] - 5.2], root = add(hip, far ? [-0.8, 0.4] : [0, 0.8]), r = ikp2(root, hock, 7.6, 7.2, -1);
    cbone(L, T(root), T(r.mid), 1.35, RR, { ka: 1.3, lo: far ? 0 : 1, hi: far ? 2 : 4, rim: far ? 0 : 1 });
    cbone(L, T(r.mid), T(r.end), 1.1, RR, { lo: far ? 0 : 1, hi: far ? 2 : 4, rim: far ? 0 : 1 });
    const pt = add(r.end, unit(r.mid, r.end), 1.2); cbone(L, T(r.end), T(add(pt, [-0.4, -0.8])), 0.8, RR, { lo: far ? 0 : 1, hi: far ? 2 : 4, rim: 0 });   // the hock's point
    const toe = [foot[0] + 1.4, -foot[1] - 0.6]; cbone(L, T(r.end), T(toe), 0.9, RR, { lo: far ? 0 : 1, hi: far ? 2 : 4, rim: 0 });
    const e = T(toe); L.rect(Math.round(e[0]) - 1, Math.round(e[1]), 3, 1, RR[far ? 1 : 3]);
  };
  // the tail: caudal vertebrae shrinking along a thin whip that droops toward its end
  F.part((L) => { let q = add(hip, [-1.4, -0.6]), a = (p.tail ?? 230) + 16; for (let i = 0; i < 7; i++) { const nq = add(q, dir(a), 2.2); cbone(L, T(q), T(nq), 0.78 - i * 0.07, R, { lo: 1, hi: 4 }); q = nq; a += p.curlT ?? 9; } });
  // the far legs, behind (the far ribs lie straight behind the near ones, so the dark shows between them)
  F.part((L) => { hind(L, p.hf || [-8, 0], RF, true); fore(L, p.ff || [8, 0], RF, true); });
  // the spine: a chain of vertebrae, their spinous processes tall over the withers and leaning forward over the loins;
  // the pelvis's blade; the near ribs, the breastbone
  F.part((L) => {
    for (let i = 0; i <= 9; i++) {
      const t = i / 9, q = spine(t), nx = spine(Math.min(1, t + 0.05)), pv = spine(Math.max(0, t - 0.05)), u = unit(pv, nx), up = [u[1], -u[0]];
      const c = T(q); L.rect(Math.round(c[0]) - 1, Math.round(c[1]) - 1, 2, 2, R[t > 0.5 ? 3 : 2]);
      const ph = t > 0.55 ? 2.6 + (t - 0.55) * 4 : 1.6, lean = t > 0.55 ? -0.4 : 0.6;   // tall at the withers, leaning forward over the loins
      const tip = add(add(q, up, ph), u, lean); trace(L, [T(add(q, up, 0.8)), T(tip)], R[t > 0.55 ? 4 : 3]);
    }
    cbone(L, T(add(hip, [2.6, -2.6])), T(add(hip, [-2, 1.6])), 1.6, R, { ka: 1.3, kb: 1, lo: 1, hi: 4 });   // the pelvis: ilium forward, ischium back
    for (let i = 0; i < 4; i++) {   // four ribs, a two-pixel gap of dark between each
      const t = 0.48 + i * 0.145, top = spine(t), ln = 7.4 + Math.sin(((i + 0.5) / 4) * Math.PI) * 2.8;
      const m = shape(L, taper([[...top, 0.7], [top[0] - 2.6, top[1] + ln * 0.5, 0.62], [top[0] - 1.2, top[1] + ln, 0.5]], 3).map(T), false);
      model(L, m, R, { depth: 0.45, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.32 });
    }
    const st0 = add(spine(0.5), [-1.2, 9.4]), st1 = add(spine(0.94), [-1, 9.8]); trace(L, [T(st0), T(st1)], R[3]);   // the breastbone
    despeckle(L);
  }, { sep: INK });
  F.part((L) => { hind(L, p.hn || [-6, 0], R, false); fore(L, p.fn || [10, 0], R, false); }, { sep: INK });
  // the neck's four vertebrae up to the skull, and the skull with its jaw
  F.part((L) => {
    const hq = add(sh, dir(p.neck ?? 140), 6.4);
    for (let i = 0; i < 4; i++) { const a = add(sh, dir(p.neck ?? 140), 0.6 + i * 1.5), b = add(sh, dir(p.neck ?? 140), 1.9 + i * 1.5); cbone(L, T(a), T(b), 1.45, R, { ka: 1.2, kb: 1.2, lo: 1, hi: 4 }); }
    const u = dir(p.ha ?? 100), n = perp(u), up = n[1] < 0 ? n : [-n[0], -n[1]], Q = (a, b) => T(add(add(add(hq, u, 1), u, a), up, b));
    houndSkull(L, Q, (p.jaw || 0) * 0.9, R, EMBER);
    despeckle(L, { keep: (c) => c === EMBER[1] || c === M[1] });
  }, { sep: INK });
  clipFloor(F); F.finish(); for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0); return F;
}
// its bones come down in a heap: the ribs, the spine lying in a row, the long bones crossed, the skull on its side, its
// ember going out
function houndPile(t) {
  const F = new Frame(104, 72, 52, 60), T = (q) => F.P(q), R = HB, k = t;
  F.part((L) => {
    for (const [x, y, a, l] of [[-10, 1.4, 8, 7], [4, 1.2, -14, 7.6], [-3, 2.4, 70, 6], [9, 1.4, 160, 6.4], [-14, 1.2, 120, 5.4]]) { const c = [x * (0.5 + 0.5 * k), -y - 6 * (1 - k)], u = dir(a + 90); cbone(L, T(add(c, u, -l / 2)), T(add(c, u, l / 2)), 1.1, R, { lo: 1, hi: 3 }); }
  }, { sep: INK });
  F.part((L) => {
    for (let i = 0; i < 5; i++) { const x = -6 + i * 2.6, top = [x, -2.6 - 4 * (1 - k) - (i & 1)]; const m = shape(L, taper([[...top, 0.6], [x + 2, top[1] - 2.6 * k - 1, 0.55], [x + 3.6, top[1] + 1.4, 0.45]], 3).map(T), false); model(L, m, R, { depth: 0.4, lo: 1, hi: 4, blur: 0, rim: 1 }); }
    for (let i = 0; i < 6; i++) { const c = T([-9 + i * 2.2, -1 - (1 - k) * 3]); L.rect(Math.round(c[0]) - 1, Math.round(c[1]) - 1, 2, 2, R[i & 1 ? 2 : 3]); }
  }, { sep: INK });
  F.part((L) => { const c = [8 + 3 * k, -3.4 - 8 * (1 - k)], u = dir(96 + (1 - k) * 30), n = perp(u), up = n[1] < 0 ? n : [-n[0], -n[1]], Q = (a, b) => T(add(add(c, u, a), up, b)); houndSkull(L, Q, k > 0.8 ? 2.4 : 1.2, R, EMBER, { dim: k > 0.8 }); despeckle(L, { keep: (cc) => cc === EMBER[1] || cc === M[1] }); }, { sep: INK });
  clipFloor(F); F.finish(); for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0); return F;
}
KINDS.bonehound = {
  name: 'Ribcage Cur', kit: { bone: B, eye: EMBER }, draw: (k, p) => hound(p),
  anims(k) {
    const A = {};
    A.idle = { loop: true, frames: [kf(10, { ha: 110, neck: 130 }), kf(8, { ha: 112, neck: 128, jaw: 1 }), kf(10, { ha: 104, neck: 134, tail: 226 }), kf(8, { ha: 108, neck: 130, jaw: 1, tail: 234 })] };
    // a rotary gallop: gathered, pushed off, stretched out, landed (root motion)
    A.walk = { loop: true, frames: [
      kf(4, { hh: 16, sh: 17, arch: 6, hf: [-2, 0], hn: [1, 2], ff: [4, 3], fn: [1, 0], ha: 96, neck: 120, tail: 210 }, { adv: 3 }),
      kf(4, { hh: 18, sh: 19, arch: 2, hf: [-5, 0], hn: [-2, 0], ff: [9, 4], fn: [7, 6], ha: 96, neck: 118, tail: 222 }, { adv: 4 }),   // the hind feet planted where they came down
      kf(4, { hh: 20, sh: 20, arch: -1, hf: [-18, 6], hn: [-16, 4], ff: [20, 4], fn: [18, 2], ha: 92, neck: 112, tail: 236, jaw: 1 }, { adv: 4 }),
      kf(4, { hh: 18, sh: 17, arch: 1, hf: [-10, 5], hn: [-6, 6], ff: [14, 0], fn: [4, 0], ha: 100, neck: 124, tail: 226 }, { adv: 3 }),   // the near fore down first, under it; the far fore landing ahead
    ] };
    // hackles up, rump high, head low, jaw wide (the tell); then the spring and the snap
    A.leap = { frames: [
      kf(6, { hh: 18, sx: 9, sh: 13, arch: 1, hf: [-8, 0], hn: [-6, 0], ff: [8, 0], fn: [11, 0], ha: 86, neck: 104, jaw: 2, tail: 200 }), kf(10, { hx: -12, hh: 19, sx: 8, sh: 11, arch: 0, hf: [-9, 0], hn: [-7, 0], ff: [9, 0], fn: [12, 0], ha: 84, neck: 100, jaw: 3, tail: 196 }),
      kf(4, { hx: -10, hh: 22, sx: 11, sh: 25, arch: -2, hf: [-20, 12], hn: [-17, 10], ff: [16, 18], fn: [20, 16], ha: 100, neck: 116, jaw: 3, tail: 240 }),
      kf(12, { hx: -10, hh: 22, sx: 11, sh: 22, arch: -3, hf: [-21, 10], hn: [-19, 9], ff: [19, 12], fn: [22, 10], ha: 92, neck: 108, jaw: 3, tail: 244 }),
      kf(4, { hh: 14, sh: 14, arch: 5, hf: [-6, 0], hn: [-3, 0], ff: [9, 0], fn: [13, 0], ha: 84, neck: 104, jaw: 0, tail: 210 }), kf(8, { ha: 110, neck: 130 }),
    ] };
    A.hurt = { frames: [kf(3, { hx: -12, hh: 16, sx: 8, sh: 20, arch: 5, ha: 140, neck: 160, jaw: 2, tail: 180 }), kf(7, { ha: 120, neck: 140, jaw: 1 })] };
    // jump: bunched on all fours, stretched out rising, fore paws reaching down; land: the forequarters take it
    A.jump = { frames: [
      kf(6, { hx: -9, hh: 13, sx: 9, sh: 12, arch: 6, hf: [-5, 0], hn: [-3, 0], ff: [5, 0], fn: [7, 0], ha: 90, neck: 110, jaw: 1, tail: 200 }),
      kf(6, { hx: -11, hh: 19, sx: 11, sh: 23, arch: -2, hf: [-21, 7], hn: [-19, 5], ff: [15, 14], fn: [18, 12], ha: 104, neck: 124, jaw: 2, tail: 242 }),
      kf(6, { hx: -10, hh: 21, sx: 10, sh: 19, arch: 1, hf: [-7, 9], hn: [-5, 8], ff: [12, 3], fn: [15, 2], ha: 94, neck: 114, jaw: 1, tail: 230 }),
    ] };
    A.land = { frames: [kf(4, { hx: -11, hh: 14, sx: 10, sh: 11, arch: 5, hf: [-9, 0], hn: [-7, 0], ff: [11, 0], fn: [13, 0], ha: 84, neck: 102, jaw: 2, tail: 214 }), kf(6, { ha: 110, neck: 130 })] };

    // it rears, the legs go out from under it, and its bones come down in a heap
    const heap = [houndPile(0.6), houndPile(1)];
    A.death = { blink: 30, frames: [kf(3, { hx: -12, hh: 16, sx: 8, sh: 20, arch: 5, ha: 150, neck: 170, jaw: 3, tail: 180 }), kf(4, { hh: 8, sh: 8, arch: 2, hf: [-14, 0], hn: [-10, 0], ff: [18, 0], fn: [22, 0], ha: 80, neck: 90, jaw: 2 }), { dur: 4, F: heap[0] }, { dur: 5, F: heap[1] }, { dur: 50, F: heap[1] }] };
    return A;
  },
};

// ---- Vertebral Wyrm: a serpent's spine that swims through the air, a horned skull at its head. The game strings
// the vertebrae along the head's path; every piece is drawn at sixteen headings
const U16 = (i) => [Math.cos((i / 16) * Math.PI * 2), Math.sin((i / 16) * Math.PI * 2)];
function wyrmHead(u, jaw) {
  const F = new Frame(48, 48, 24, 24), n = perp(u), up = n[1] <= 0 ? n : [-n[0], -n[1]], c = [24, 24], R = BO, Q = (a, b) => add(add(c, u, a), up, b);
  F.part((L) => ribbon(L, [Q(-3, 2.6), Q(-8, 5), Q(-11, 4)], [2.6, 2, 1.2], (s) => tone(R, 0.45 + s * 0.15)), { sep: INK });
  F.part((L) => { const jd = rot(u, (u[0] >= 0 ? 1 : -1) * jaw * 16), h0 = Q(-2, -2); ribbon(L, [h0, add(h0, jd, 9)], [3, 2], (s) => tone(R, 0.45 - s * 0.2)); for (let i = 0; i < 3; i++) dot(L, add(add(h0, jd, 3 + i * 2), up, 1), R[4]); }, { sep: INK });
  F.part((L) => {
    ribbon(L, [Q(-5, 0.8), Q(-1, 1.6), Q(4, 0.6), Q(9, -0.4)], [7, 7.4, 4.6, 3.2], (s, uu, x, y, nx, ny) => tone(R, lit(s, nx, ny) * 0.9 + 0.1));
    const e = Q(0.4, 1.4); L.rect(Math.round(e[0]) - 1, Math.round(e[1]) - 1, 3, 2, M[1]); dot(L, e, RED[1]); dot(L, Q(7.6, 0.4), M[1]);
    for (let i = 0; i < 3; i++) dot(L, Q(3 + i * 2, -1.8), R[4]);
  }, { sep: INK, sepAll: true });
  F.part((L) => ribbon(L, [Q(-4, 3), Q(-7, 6.5), Q(-10, 6)], [2.4, 1.8, 1], (s) => tone(R, 0.7 - s * 0.2)), { sep: INK });
  F.finish({ selout: false }); return F;
}
function wyrmBone(u, tail = false) {
  const F = new Frame(28, 28, 14, 14), n = perp(u), up = n[1] <= 0 ? n : [-n[0], -n[1]], c = [14, 14], R = BO, Q = (a, b) => add(add(c, u, a), up, b);
  if (!tail) F.part((L) => { for (const s of [-1, 1]) ribbon(L, [Q(0, -1), Q(-1.5 + s * 1.5, -4.5), Q(-3 + s * 2, -6)], [1.6, 1.4, 1], () => R[2]); }, { sep: INK });
  F.part((L) => { if (tail) { ribbon(L, [Q(2, 0), Q(-4, 0), Q(-9, 0.5)], [3.4, 2.4, 1], (s, uu, x, y, nx, ny) => tone(R, lit(s, nx, ny))); return; } bar(L, Q(0, 0), Q(-2, 5.5), 1.8, R, 4); ball(L, ...Q(0, 0), 3, 2.6, R); dot(L, Q(0.6, 0.6), R[5]); }, { sep: INK, sepAll: true });
  F.finish({ selout: false }); return F;
}
KINDS.boneserpent = { name: 'Vertebral Wyrm', custom: true };

// ---- Skull Pillar: three skulls fused one over another on a column of vertebrae, set on a heap of the rest. Each
// mouth swells with fire and spits it along the floor; it turns its faces to follow him
function pillar(p) {
  const F = new Frame(56, 80, 26, 72), T = (q) => F.P(q), R = BA, eye = p.eye || EMBER, turned = p.face === 1;
  F.part((L) => { for (const [x, y, a] of [[-8, 2, 20], [7, 2, 160], [-3, 3, 100], [4, 5, 60], [-10, 5, 140]]) { const c = T([x, -y]), u = dir(a); boneLimb(L, add(c, u, -5), add(c, u, 5), 2.4, R, 1.4, 1.4); } }, { sep: INK });
  F.part((L) => { ribbon(L, [T([0, -6]), T([0, -50])], [5, 4], (s, u) => (u % 3 < 1 ? R[1] : tone(R, 0.6 - s * 0.3))); }, { sep: INK, sepAll: true });
  for (const [y, w] of [[16, 'b'], [31, 'm'], [46, 't']]) {
    const jaw = (p.jaw && p.jaw[w]) || 0, glow = (p.glow && p.glow[w]) || 0, ey = glow > 1 ? [FL[4], FL[5]] : glow ? [FL[3], FL[4]] : eye;
    F.part((L) => { const sk = turned ? SKULL.face : SKULL.level, jw = turned ? JAWF : JAW, q = T([turned ? 0 : -2, -y]); stamp(L, spr(jw.g, PAL(R, ey), 'pj' + ey[1]), jw.at, [q[0], q[1] + 1 + jaw]); stamp(L, spr(sk.g, PAL(R, ey), 'p' + ey[1]), sk.at, q); if (glow > 1 && !turned) for (let i = 0; i < jaw; i++) dot(L, [q[0] + 4 + i, q[1] + 1 + i * 0.5], FL[4 - (i & 1)], 2, 1); }, { sep: INK, sepAll: true });
  }
  clipFloor(F); F.finish(); for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0); return F;
}
KINDS.bonepillar = {
  name: 'Skull Pillar', kit: {}, draw: (k, p) => pillar(p),
  anims() {
    const A = {};
    A.idle = { loop: true, frames: [kf(12, {}), kf(8, { jaw: { t: 1 } }), kf(12, { jaw: { b: 1 } }), kf(8, { jaw: { m: 1 } })] };
    // the faces come round to the front as it turns to the other side
    A.turn = { frames: [kf(6, { face: 1 }), kf(4, { face: 1, jaw: { m: 1 } })] };
    // the sockets kindle, the jaw creaks wide and the fire swells in the mouth (the tell), then it spits
    const spit = (w) => ({ fire: 4, at: [9, w === 't' ? -45 : -30], frames: [kf(6, { glow: { [w]: 1 } }), kf(6, { glow: { [w]: 1 }, jaw: { [w]: 1 } }), kf(6, { glow: { [w]: 2 }, jaw: { [w]: 2 } }), kf(6, { glow: { [w]: 2 }, jaw: { [w]: 3 } }), kf(4, { jaw: { [w]: 3 } }), kf(8, { jaw: { [w]: 1 } }), kf(6, {})] });
    A.spitTop = spit('t'); A.spitMid = spit('m');
    A.hurt = { frames: [kf(3, { jaw: { t: 2, m: 2, b: 2 }, eye: [FL[3], FL[4]] }), kf(6, { jaw: { t: 1, m: 1, b: 1 } })] };
    return A;
  },
};

// ------------------------------------------------------------------------------------------------ bake
// a repainted kind takes as many frame names as its old painter did, so every later kind keeps its own
export const CRAFTED = ['bonehound'];
const NAMES = { bonehound: 23 };
export function bake(only = null) {
  const pack = new Pack('foe_bones');
  for (const [id, K] of Object.entries(KINDS)) {
    if (only && id !== only) continue;
    pack.name(id, K.name);
    if (K.custom) continue;
    const n0 = pack.n;
    const k = K.kit, A = K.anims(k), cache = new Map();
    const render = (fr) => { if (fr.F) return fr.F; const key = JSON.stringify(fr.p); let F = cache.get(key); if (!F) { F = (K.draw || skel)(k, fr.p); cache.set(key, F); } return F; };
    for (const [name, an] of Object.entries(A)) { const { frames, ...extra } = an; pack.anim(id, name, frames.map((fr) => ({ dur: fr.dur, F: render(fr), adv: fr.adv })), extra); }
    if (NAMES[id] && !only) { if (pack.n - n0 > NAMES[id]) throw new Error(`${id}: ${pack.n - n0} frames, more than the ${NAMES[id]} names it may take`); pack.n = n0 + NAMES[id]; }
  }
  // the Skull Pillar's fall: the jaws gape, and it comes down in a heap
  if (!only || only === 'bonepillar') {
    const pile = pileOf({ bone: BA, eye: EMBER });
    pack.anim('bonepillar', 'death', [{ dur: 4, F: pillar({ jaw: { t: 3, m: 3, b: 3 }, glow: { t: 1, m: 1, b: 1 } }) }, { dur: 4, F: pile(0.3) }, { dur: 5, F: pile(0.7) }, { dur: 4, F: pile(1, { jit: 2 }) }, { dur: 46, F: pile(1) }], { blink: 30 });
  }
  // the Wyrm: its skull (jaw shut, gaping) and vertebrae at sixteen headings, a tail tip; then its fall to pieces
  if (!only || only === 'boneserpent') {
    const ix = [...Array(16).keys()];
    pack.anim('boneserpent', 'idle', [{ dur: 8, F: wyrmHead([1, 0], 0) }, { dur: 8, F: wyrmHead([1, 0], 1) }], { loop: true });
    pack.anim('boneserpent', 'head', ix.map((i) => ({ dur: 4, F: wyrmHead(U16(i), 0) })), { angles: 16 });
    pack.anim('boneserpent', 'bite', ix.map((i) => ({ dur: 4, F: wyrmHead(U16(i), 2) })), { angles: 16 });
    pack.anim('boneserpent', 'vert', ix.map((i) => ({ dur: 4, F: wyrmBone(U16(i)) })), { angles: 16 });
    pack.anim('boneserpent', 'tail', ix.map((i) => ({ dur: 4, F: wyrmBone(U16(i), true) })), { angles: 16 });
    const pile = pileOf({ bone: BO, eye: RED });
    pack.anim('boneserpent', 'death', [{ dur: 4, F: wyrmHead([1, 0], 2) }, { dur: 4, F: pile(0.4) }, { dur: 5, F: pile(1) }, { dur: 46, F: pile(1) }], { blink: 30 });
  }
  // missiles: a femur tumbling end over end (eight baked turns); an arrow at sixteen headings; the pillar's spat
  // fire; the cantor's grave-lights; the giant's floor-shock; a puff of bone dust
  pack.fx('bone', headings(8, 16, (L, u, n, c) => femur(L, c, u, 9)), { dur: 3 });
  pack.fx('arrow', headings(16, 24, (L, u, n, c) => arrow(L, add(c, u, -8), u, 15)), { angles: 16 });
  pack.fx('spit', [0, 1, 2, 3].map((i) => puff(24, (L, c) => { ribbon(L, [[c[0] - 9, c[1]], [c[0] - 4, c[1] + (i & 1 ? 1 : -1)], [c[0] + 3, c[1]]], [1, 4, 6.5], (s, u) => FL[clamp(Math.round(5 - Math.abs(s) * 2.4 - (u < 5 ? 2 : 0)), 0, 5)]); ball(L, c[0] + 3, c[1], 3.2, 3, [FL[3], FL[4], FL[5], WHITE]); }, { outline: 1 })), { dur: 3 });
  pack.fx('soul', [0, 1, 2, 3].map((i) => puff(20, (L, c) => { ball(L, c[0], c[1], 3.6, 3.6, [SO[1], SO[2], SO[3], SO[4], SO[5]]); for (let j = 0; j < 3; j++) dot(L, add(c, dir(i * 30 + j * 120), 5.4), SO[3]); }, { outline: 1 })), { dur: 4 });
  pack.fx('quake', [0, 1, 2].map((i) => puff(32, (L, c) => { for (let j = 0; j < 5; j++) { const x = c[0] - 8 + j * 4, h = [3, 6, 9, 6, 3][j] - (i === 1 ? 1 : 0) + (j === 2 && i === 2 ? 2 : 0); L.rect(x, c[1] + 8 - h, 3, h, ENV.earth[j === 2 ? 5 : 4]); dot(L, [x, c[1] + 8 - h], BO[4], 2, 1); } }, { oy: 22, outline: 1 })), { dur: 3 });
  pack.keepTones({ boneshield: ['gbreak'], bonespear: ['lunge'] });
  // the kinds drawn with the craft (_craft.mjs) keep their tones and clusters as painted: the finishing pass only cleans
  // specks (tools/art/foes/_polish.mjs), and the relief engrave (_relief.mjs) leaves them alone
  for (const id of CRAFTED) if (pack.meta.kinds[id]) Object.assign(pack.meta.kinds[id], { _polish: { lift: 0, glint: false, spread: false }, _relief: false });
  return { ...pack.bake(), pack };
}

if (process.argv[1] && process.argv[1].endsWith('bones.mjs')) {
  const out = process.argv[2] || os.tmpdir() + '/foes_dead/sheets', only = process.argv[3] || null;
  const { pack } = bake(only); const b = pack.atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  console.log(pack.sheets(out, +(process.argv[4] || 3)).join('\n'));
}

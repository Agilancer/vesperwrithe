// The Spectres (src/foes/spectres.js, atlas foe_spectres): the castle's ghosts. A ghost is the rig from the waist up
// and a tail below that streams back and thins out in ordered dither (the only see-through this art allows): robes,
// veils, hoods and hair over a cold lit body, long sleeves that trail the hands. Each kind its own: a shade, a keening
// widow, a wraith and its scythe, an empty harness that throws its sword, a lamplighter, a corpse-candle, a courtier
// carrying his head, a chorister, a soul in chains, a waltzer, a winding sheet, a scribe. Their deaths thin to nothing.
//   node tools/art/foes/spectres.mjs [outDir] [kind] [scale]
import os from 'node:os';
import { Pack, Frame, ribbon, dir, add, clamp, lerp, hash, bayer, INK, ENV, ZOMBIE, HERO, GORE, FD, WHITE,
  tone, lit, seg, bar, ball, dot, sweep, clipFloor, dissolve, body, gait, kf, unit, perp, rot, headings, puff, flame, LIGHT } from './_dead.mjs';
import { man } from './gaol.mjs';

const GH = FD.ghost, GV = FD.ghostV, EC = FD.ecto, SO = FD.soul, EB = FD.ebony, PA = FD.parch, IR = ENV.iron, WD = ENV.wood, FL = ENV.flame, ST = HERO.steel, GD = ENV.gold;
const dark = (R, k = 1) => R.map((_, i) => R[Math.max(0, i - k)]);
const LS = (n) => Math.sign(n[0] * LIGHT[0] + n[1] * LIGHT[1]) || 1;

// ------------------------------------------------------------------------------------------------ the ghost
// kit: d (rig), R (body ramp), robe (torso / tail ramp), sleeve, hand, tw (torso widths), tail [length, width],
// head(L, c, p, s), hooks under / back / front / over (F, g, p, T), held(L, g, p, T, near); p.tx the tail tip's x
const GD0 = { T: 16, UA: 9.5, FA: 9, TH: 1, SH: 1, ANK: 0, shD: 2.4, shN: 1.4, shF: -1.8, hipN: 0, hipF: 0, neck: 2.2 };
export function ghost(k, pose) {
  const p = { ...k.base, ...pose }, F = new Frame(k.fw || 112, k.fh || 104, k.fox || 56, k.foy || 96), g = body(k.d, p), T = (q) => F.P(q);
  const hk = (name) => k[name] && k[name](F, g, p, T), sep = INK, s0 = k.sc || 1;
  const sleeve = (L, a, far) => {
    const S = far ? dark(k.sleeve || k.robe) : k.sleeve || k.robe, Hn = far ? dark(k.hand || k.R) : k.hand || k.R;
    const cuff = add(T(a.hand), unit(T(a.el), T(a.hand)), -1.2), drop = [0, 2.4 * s0];
    ribbon(L, [T(a.sh), T(a.el), cuff, add(cuff, drop)], [4.4, 4.4, 5.6, 3].map((w) => w * s0 * (k.wide || 1)), (s, u, x, y, nx, ny) => tone(S, lit(s, nx, ny) * 0.9 + 0.05));
    const h = T(a.hand); if (!k.noHands) { ball(L, h[0], h[1], 1.6 * s0, 1.6 * s0, Hn); if (p.claw) { const u = unit(T(a.el), h); for (const s of [-1, 0, 1]) { const b = add(add(h, u, 2.6), perp(u), s * 1.4); dot(L, b, Hn[4]); } } }
  };
  hk('under');
  if (k.held) F.part((L) => k.held(L, g, p, T, false));
  F.part((L) => sleeve(L, g.armF, true), { sep });
  hk('back');
  F.part((L) => { // the tail: from the hips down and back to a point that wavers, breaking up toward its end
    const [ln, w] = k.tail || [20, 10], hip = g.at(0, 0), tip = [hip[0] + (p.tx ?? -8) * s0, Math.min(-0.5, hip[1] + ln * s0 + (p.ty || 0))], mid = [lerp(hip[0], tip[0], 0.45) + (p.wave || 0), lerp(hip[1], tip[1], 0.5)];
    const R = k.tailR || k.robe, tf = k.tailFade || 0.55, tW = k.tailW || [0.9, 1, 0.8, 1.5 / w];
    // k.pleats: a gown's folds run down it (dark creases across s) instead of the tatters' diagonal streaks
    const crease = k.pleats ? (s) => (((s + 1) * k.pleats) % 1 < 0.22 ? -1 : 0) : (s, u) => (((u * 0.7 + s * 3) % 5 + 5) % 5 < 0.7 ? -1 : 0);
    ribbon(L, [T(g.at(2, 0)), T(hip), T(mid), T(tip)], tW.map((v) => v * w * s0), (s, u, x, y, nx, ny) => { const t = u / (ln * s0 + 4); if (t > tf && bayer(x, y) < (t - tf) * (1 / (1 - tf)) * 1.3) return 0; return tone(R, lit(s, nx, ny) * 0.85 + 0.05 - t * 0.15, crease(s, u)); });
  }, { sep });
  F.part((L) => { const P = (u, v) => T(g.at(u, v)), Tt = k.d.T, tw = (k.tw || [10, 9, 10, 9]).map((w) => w * s0); ribbon(L, [P(-1, -0.3), P(Tt * 0.4, 0.3), P(Tt * 0.78, 0.5), P(Tt + 0.4, -0.2)], tw, k.torsoFn ? (s, u, x, y, nx, ny) => k.torsoFn(s, u, x, y, nx, ny, p) : (s, u, x, y, nx, ny) => tone(k.robe, lit(s, nx, ny) * 0.9 + 0.06)); }, { sep, sepAll: true });
  hk('front');
  if (!p.noHead && k.head) F.part((L) => k.head(L, add(T(g.head), [0.6 * s0, -3.4 * s0]), p, s0), { sep, sepAll: true });
  if (k.held) F.part((L) => k.held(L, g, p, T, true), { sep });
  F.part((L) => sleeve(L, g.armN, false), { sep, sepAll: true });
  hk('over');
  if (p.smear) F.part((L) => { for (const m of p.smear) sweep(L, T([m.h0[0], -m.h0[1]]), m.a0, T([m.h1[0], -m.h1[1]]), m.a1, m.r, m.w || 4, m.R || HERO.smear, m.in || 0); });
  F.finish();
  if (p.fade) dissolve(F.img, p.fade, 2, 5);
  return F;
}
// a ghost's end: it rises a little and comes apart in the dither
const thin = (x = {}) => ({ blink: 1, frames: [kf(6, { head: 'up', mouth: 2, ...x }), kf(7, { fade: 0.25, ty: -2, head: 'up', mouth: 2, ...x }), kf(7, { fade: 0.45, ty: -4, ...x }), kf(8, { fade: 0.65, ty: -6, ...x }), kf(10, { fade: 0.85, ty: -8, ...x })] });

// ------------------------------------------------------------------------------------------------ heads
// a face in shadow under a hood: two lights for eyes
const hooded = (R, eye = SO, face = null) => (L, c, p, s) => {
  ball(L, c[0] - 0.4, c[1] - 0.2, 4.2 * s, 4.6 * s, R, { lo: 1 });
  ribbon(L, [[c[0] - 3.4 * s, c[1]], [c[0] - 4.4 * s, c[1] + 4.6 * s], [c[0] - 2.4 * s, c[1] + 7 * s]], [5 * s, 5.4 * s, 3 * s], (ss) => R[ss > 0.3 ? 3 : 2]);
  const t = p.head === 'up' ? -1 : p.head === 'down' ? 1 : 0; L.ellipse(c[0] + 1.6 * s, c[1] + (0.6 + t * 0.5) * s, 2.4 * s, 3 * s, () => (face ? face[1] : INK));
  if (face) { dot(L, [c[0] + 2.4 * s, c[1] + (1.4 + t) * s], face[3]); dot(L, [c[0] + 2.8 * s, c[1] + (3 + t) * s], face[2], 2, 1); }
  dot(L, [c[0] + 1.6 * s, c[1] + (t - 0.2) * s], eye[3], 1, 1); dot(L, [c[0] + 3 * s, c[1] + (t - 0.2) * s], eye[4], 1, 1);
  L.line(Math.round(c[0] - 0.4 * s), Math.round(c[1] - 4 * s), Math.round(c[0] + 3.6 * s), Math.round(c[1] - 2 * s), R[4]);
};
// a pale face with long hair streaming back (o.veil lays a veil over the crown)
const haired = (skin, hair, o = {}) => (L, c, p, s) => {
  const sw = p.sway || 0, t = p.head === 'up' ? -1 : p.head === 'down' ? 1 : 0;
  ribbon(L, [[c[0] + 1, c[1] - 4 * s], [c[0] - 3.6 * s, c[1] - 2 * s], [c[0] - 6 * s - sw, c[1] + 4 * s], [c[0] - 9 * s - sw * 2, c[1] + (o.long || 12) * s]], [4, 6, 5, 2].map((w) => w * s), (ss, u, x) => (((x >> 1) + (u | 0)) % 3 === 0 ? hair[1] : ss > 0.2 ? hair[3] : hair[2]));
  ball(L, c[0] + 0.4, c[1], 3.2 * s, 3.8 * s, skin);
  ball(L, c[0] + 1.6 * s, c[1] + (2.2 + t * 0.5) * s, 2.3 * s, 1.8 * s, skin);
  dot(L, [c[0] + 3.4 * s, c[1] + (0.4 + t) * s], skin[4]);
  L.rect(Math.round(c[0] + 1.2 * s), Math.round(c[1] + (-0.8 + t * 0.5) * s), 2, 1, o.eye || INK);
  if (p.mouth) L.rect(Math.round(c[0] + 1.8 * s), Math.round(c[1] + (2.4 + t * 0.6) * s), 2, p.mouth + 1, INK);
  if (o.veil) ribbon(L, [[c[0] + 2.6 * s, c[1] - 3.6 * s], [c[0] - 2 * s, c[1] - 4.8 * s], [c[0] - 5 * s - sw, c[1] + 2 * s], [c[0] - 7 * s - sw * 2, c[1] + 10 * s]], [2, 3, 3.4, 2].map((w) => w * s), (ss, u, x, y) => (bayer(x, y) < 0.3 ? 0 : o.veil[ss > 0 ? 4 : 3]));
};
// a skull deep in a cowl
const skullHood = (R, B) => (L, c, p, s) => {
  ball(L, c[0] - 0.6, c[1] - 0.4, 4.6 * s, 5 * s, R, { lo: 0, hi: 3 });
  ribbon(L, [[c[0] - 3.6 * s, c[1]], [c[0] - 5 * s, c[1] + 5 * s], [c[0] - 3 * s, c[1] + 8 * s]], [5.4 * s, 6 * s, 3 * s], (ss, u, x) => (u > 6 && hash(x, 3) > 0.5 ? 0 : R[ss > 0.3 ? 2 : 1]));
  const t = p.head === 'up' ? -1 : p.head === 'down' ? 1 : 0; L.ellipse(c[0] + 1.8 * s, c[1] + (0.6 + t * 0.5) * s, 2.6 * s, 3.2 * s, () => INK);
  ball(L, c[0] + 2 * s, c[1] + (0.4 + t * 0.4) * s, 1.9 * s, 2.2 * s, B); dot(L, [c[0] + 2 * s, c[1] + (t * 0.4) * s], INK, 1, 1); dot(L, [c[0] + 2 * s, c[1] + (t * 0.4) * s], FD.gaze[4]); L.rect(Math.round(c[0] + 1.4 * s), Math.round(c[1] + (2.4 + t * 0.5) * s), 2, 1, B[1]);
};

// ------------------------------------------------------------------------------------------------ things they hold
function scythe(L, h, u, R = ST) { // the snath along u, the blade at its top end, sweeping back past the hand side
  bar(L, add(h, u, -10), add(h, u, 30), 2, WD, 3); const top = add(h, u, 30), n = perp(u), bd = LS(n) > 0 ? n : [-n[0], -n[1]], side = u[0] >= 0 ? -1 : 1, back = mulv(bd, side);
  const pts = [], ws = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(add(add(top, back, t * 20), u, -Math.sin(t * Math.PI * 0.7) * 6 - t * 2)); ws.push(t > 0.8 ? lerp(3, 0.8, (t - 0.8) / 0.2) : 3); }
  ribbon(L, pts, ws, (s) => (s * side > 0.2 ? R[4] : s * side < -0.5 ? R[1] : R[3]), { flat: true });
}
const mulv = (v, k) => [v[0] * k, v[1] * k];
function sword(L, h, u, n = 22, R = ST) { const nn = perp(u), ls = LS(nn); ribbon(L, [add(h, u, 2), add(h, u, n - 3), add(h, u, n)], [3, 2.6, 0.8], (s) => (s * ls > 0.2 ? R[4] : s * ls < -0.4 ? R[1] : R[3]), { flat: true }); bar(L, add(add(h, u, 1.6), nn, -3.6), add(add(h, u, 1.6), nn, 3.6), 1.6, GD, 3); bar(L, add(h, u, -3.4), add(h, u, 1), 1.8, HERO.leather, 3); ball(L, ...add(h, u, -4), 1.3, 1.3, GD); }
function lamp(L, c, lit0 = 1) { L.rect(Math.round(c[0]) - 2, Math.round(c[1]) - 3, 5, 7, IR[2]); L.rect(Math.round(c[0]) - 1, Math.round(c[1]) - 2, 3, 5, lit0 ? SO[3] : SO[1]); if (lit0) { dot(L, [c[0], c[1] - 1], SO[5]); dot(L, c, SO[4]); } L.rect(Math.round(c[0]) - 2, Math.round(c[1]) - 4, 5, 1, IR[4]); L.rect(Math.round(c[0]) - 1, Math.round(c[1]) - 5, 3, 1, IR[3]); L.rect(Math.round(c[0]) - 2, Math.round(c[1]) + 4, 5, 1, IR[3]); }
function links(L, a, b, sag = 4, R = IR) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + sag], n = Math.max(3, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 2)); for (let i = 0; i <= n; i++) { const t = i / n, q = [(1 - t) * (1 - t) * a[0] + 2 * t * (1 - t) * m[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * t * (1 - t) * m[1] + t * t * b[1]]; dot(L, [q[0] - 0.5, q[1] - 0.5], R[i & 1 ? 2 : 4], i & 1 ? 1 : 2, i & 1 ? 2 : 1); } }
// a severed head held or rolling: a pale face with a powdered wig, eyes open; a = how far it has turned (0..7)
function courtHead(L, c, a = 0) {
  const P = FD.porcelain, W = PA, f = [[1, 0], [0.7, 0.7], [0, 1], [-0.7, 0.7], [-1, 0], [-0.7, -0.7], [0, -1], [0.7, -0.7]][a & 7];
  ball(L, c[0], c[1], 4, 4, W); ball(L, c[0] + f[0] * 1.2, c[1] + f[1] * 1.2, 2.8, 2.8, P);
  const e = [c[0] + f[0] * 2.4 - f[1] * 1, c[1] + f[1] * 2.4 + f[0] * 1]; dot(L, e, INK); dot(L, [c[0] + f[0] * 2.8 + f[1] * 1.2, c[1] + f[1] * 2.8 - f[0] * 1.2], GORE.blood[2]);
  dot(L, [c[0] - f[0] * 3, c[1] - f[1] * 3], W[4], 2, 1);
}

// ------------------------------------------------------------------------------------------------ the kinds
const KINDS = {};

// ---- Drifting Shade: a grey-blue wisp under a hood, all sleeve and tail; it drifts through the walls at you and
// reaches with a cold hand
KINDS.shade = {
  name: 'Drifting Shade',
  kit: { d: { ...GD0 }, R: GH, robe: GH, hand: GH, tw: [9, 8, 9.5, 8.5], tail: [22, 10], head: hooded(GH), fw: 100, fh: 90, fox: 50, foy: 82,
    base: { hip: [0, 22], lean: 14, curl: 10, an: [40, 30], af: [20, 40], tx: -10 } },
  anims(k) {
    const A = {};
    A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(8, { hip: [0, 22 + Math.sin(i * 1.57)], tx: -10 + Math.cos(i * 1.57) * 2, wave: Math.sin(i * 1.57) * 2, an: [40 + i * 3, 30], af: [20 - i * 2, 40] })) };
    A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(6, { hip: [0, 22 + Math.sin(i * 1.57)], lean: 24, curl: 10, tx: -16 + Math.cos(i * 1.57) * 2, wave: Math.sin(i * 1.57) * 3, an: [20, 20], af: [0, 30] })) };
    // draws back with both hands lifted (the tell), then sweeps them down through you
    A.grasp = { hit: [3, 4], box: [2, -50, 28, 36], frames: [kf(5, { lean: 0, an: [110, 40], af: [100, 40], claw: 1 }), kf(10, { lean: -10, curl: -6, an: [150, 30], af: [140, 30], claw: 1, head: 'up', tx: -4 }), kf(3, { lean: -12, an: [156, 30], af: [146, 30], claw: 1, tx: -3 }),
      kf(2, { lean: 30, curl: 10, an: [90, 0], af: [80, 0], claw: 1, tx: -18, smear: [{ h0: [0, 44], a0: 150, h1: [10, 32], a1: 80, r: 16, w: 4, R: GH }] }), kf(4, { lean: 34, curl: 12, an: [60, 0], af: [50, 0], claw: 1, tx: -20 }), kf(10, { lean: 24, an: [40, 20], af: [30, 20], tx: -14 }), kf(6, {})] };
    A.hurt = { frames: [kf(3, { lean: -14, head: 'up', tx: -2, an: [80, 40] }), kf(6, { lean: 0, tx: -6 }), kf(4, {})] };
    A.death = thin({ an: [120, 30], af: [140, 30] });
    return A;
  },
};

// ---- Keening Widow: a woman's ghost in a violet gown and a torn veil, her hair streaming; hands to her face, then
// she flings them wide and keens, and rings of sound go out from her
KINDS.banshee = {
  name: 'Keening Widow',
  kit: { d: { ...GD0, T: 17 }, R: FD.porcelain, robe: GV, hand: FD.porcelain, tw: [9, 7.5, 9, 8.5], tail: [26, 14], head: haired(FD.porcelain, ZOMBIE.fleshB, { veil: GH, long: 14 }), fw: 110, fh: 100, fox: 56, foy: 90,
    base: { hip: [0, 26], lean: 4, curl: 2, an: [20, 20], af: [10, 30], tx: -12 },
    front: (F, g, p, T) => F.part((L) => { const c = T(add(g.neck, g.f2, 1)); L.rect(Math.round(c[0]) - 2, Math.round(c[1]), 4, 1, GV[4]); dot(L, [c[0], c[1] + 1], FD.rosy[3]); }, { sep: INK }) },
  anims(k) {
    const A = {};
    A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(8, { hip: [0, 26 + Math.sin(i * 1.57) * 1.5], tx: -12 + Math.cos(i * 1.57) * 3, wave: Math.sin(i * 1.57) * 3, sway: Math.cos(i * 1.57) })) };
    A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(6, { hip: [0, 26 + Math.sin(i * 1.57)], lean: 16, tx: -18, wave: Math.sin(i * 1.57) * 4, sway: 2 + Math.cos(i * 1.57), an: [10, 10], af: [0, 10] })) };
    // hands to her face (the tell), then flung wide: the keen
    A.wail = { fire: 4, at: [6, -62], frames: [kf(6, { an: [120, 120], af: [110, 120], head: 'down', lean: 10 }), kf(12, { an: [140, 110], af: [130, 110], head: 'down', lean: 16, curl: 10 }), kf(4, { an: [146, 108], af: [136, 108], head: 'down', lean: 18, curl: 12, hip: [0, 25] }),
      kf(3, { an: [100, 0], af: [-60, 0], head: 'up', mouth: 3, lean: -10, curl: -10, sway: -2, tx: -6 }), kf(24, { an: [96, 0], af: [-56, 0], head: 'up', mouth: 3, lean: -12, curl: -12, sway: -3, tx: -4, hip: [0, 27] }), kf(8, { an: [40, 10], af: [10, 10], head: 'level', mouth: 1 }), kf(6, {})] };
    A.hurt = { frames: [kf(3, { lean: -14, head: 'up', mouth: 2, tx: -4 }), kf(6, { lean: 0 }), kf(4, {})] };
    A.death = thin({ an: [140, 20], af: [-60, 10] });
    return A;
  },
};

// ---- Scythe Wraith: a black tatter with a skull in the cowl and a scythe. It thins away, comes back behind you, and reaps
KINDS.wraith = {
  name: 'Scythe Wraith',
  kit: { d: { ...GD0, T: 18 }, R: EB, robe: EB, sleeve: EB, hand: FD.bone, tw: [10, 9, 11, 10], tail: [24, 12], head: skullHood(EB, FD.bone), fw: 150, fh: 120, fox: 70, foy: 104,
    base: { hip: [0, 26], lean: 10, curl: 6, anT: [12, 34, 1], afT: [4, 26, 1], scy: 160, tx: -10 },
    held: (L, g, p, T, near) => { if (!near || p.scy === null) return; scythe(L, T(g.armN.hand), dir(p.scy)); } },
  anims(k) {
    const A = {};
    A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(8, { hip: [0, 26 + Math.sin(i * 1.57) * 1.5], tx: -10 + Math.cos(i * 1.57) * 2, wave: Math.sin(i * 1.57) * 3, scy: 160 + Math.sin(i * 1.57) * 3 })) };
    A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(6, { hip: [0, 26 + Math.sin(i * 1.57)], lean: 22, tx: -18, wave: Math.sin(i * 1.57) * 4, scy: 150 })) };
    // gone into the dark, and out of it
    A.vanish = { frames: [kf(4, { fade: 0.2 }), kf(4, { fade: 0.45, hip: [0, 28] }), kf(4, { fade: 0.7, hip: [0, 30] }), kf(4, { fade: 0.9, hip: [0, 31] })] };
    A.appear = { frames: [kf(4, { fade: 0.85, hip: [0, 31], scy: 200 }), kf(4, { fade: 0.6, hip: [0, 29], scy: 200 }), kf(4, { fade: 0.3, hip: [0, 27], scy: 200 }), kf(3, { scy: 200 })] };
    // the scythe high behind (the tell) and the long reap low across the floor
    A.reap = { hit: [3, 4], box: [-6, -40, 56, 40], frames: [kf(6, { anT: [2, 50, 1], afT: [-4, 44, 1], scy: 220, lean: -4, head: 'up' }), kf(10, { anT: [-4, 54, 1], afT: [-8, 48, 1], scy: 236, lean: -10, curl: -8, head: 'up', tx: -2 }), kf(3, { anT: [-5, 55, 1], afT: [-9, 49, 1], scy: 240, lean: -11, tx: -1 }),
      kf(2, { anT: [20, 24, 1], afT: [12, 22, 1], scy: 110, lean: 30, curl: 10, tx: -20, smear: [{ h0: [-4, 54], a0: 236, h1: [20, 24], a1: 110, r: 30, w: 6, in: 6 }] }), kf(4, { anT: [22, 16, 1], afT: [14, 18, 1], scy: 70, lean: 36, curl: 12, tx: -22 }), kf(12, { anT: [20, 18, 1], afT: [12, 20, 1], scy: 66, lean: 34, tx: -20 }), kf(8, { anT: [14, 28, 1], afT: [6, 24, 1], scy: 120, lean: 18 }), kf(5, {})] };
    A.hurt = { frames: [kf(3, { lean: -14, head: 'up', tx: -2, scy: 180 }), kf(6, { lean: 0, scy: 170 }), kf(4, {})] };
    A.death = thin({ scy: null, an: [100, 20], af: [130, 20], anT: null, afT: null });
    return A;
  },
};

// ---- Hollow Harness: a suit of plate walking with nothing in it but a cold light behind the visor. It throws its
// sword end over end, and the sword comes back to its hand
const HARN = { T: 17, UA: 10, FA: 9.5, TH: 12.5, SH: 12.5, ANK: 2.5, shD: 2.6, shN: 1.6, shF: -2, hipN: 1, hipF: -1.2, neck: 2.4 };
KINDS.hollowplate = {
  name: 'Hollow Harness',
  kit: { d: { ...HARN }, skin: IR, sleeve: IR, leg: IR, boot: IR, tw: [10, 9, 12, 11], fw: 130, fh: 110, fox: 58, foy: 96,
    torsoFn: (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny); if (u < 3) return IR[(u | 0) % 2 ? 2 : 3]; if (Math.abs(s - 0.35) < 0.12 && u > 6) return IR[5]; return tone(IR, v * 0.95 + 0.04, (u > 5.6 && u < 6.4) ? -1 : 0); },
    base: { hip: [0, 26.5], lean: 4, curl: 2, an: [60, 50], af: [10, 20], noHead: 1, sw: 100, fn: [5, 0, 0], ff: [-5, 0, 0] },
    // the helm: a close helm with a slot, and the light inside it
    front: (F, g, p, T) => F.part((L) => { const c = add(T(g.head), [0.6, -3.6]); ball(L, c[0], c[1], 4.2, 4.6, IR, { lo: 1 }); L.rect(Math.round(c[0] + 1), Math.round(c[1] - 0.6), 4, 1, INK); dot(L, [c[0] + 2, c[1] - 0.6], SO[p.dim ? 2 : 4]); dot(L, [c[0] + 3, c[1] - 0.6], SO[p.dim ? 1 : 3]); L.line(Math.round(c[0] - 1), Math.round(c[1] - 4.6), Math.round(c[0] + 3), Math.round(c[1] - 3), IR[5]); ribbon(L, [[c[0] - 3, c[1] - 5], [c[0] - 6 - (p.sway || 0), c[1] - 4], [c[0] - 8 - (p.sway || 0) * 2, c[1] - 1]], [2, 2, 1], () => ENV.carpet[3]); for (const s of [-1, 1]) { const q = T(add(add(g.neck, g.u2, -2.4), g.f2, s * 2.4)); ball(L, q[0], q[1], 3.2, 2.4, IR); } }, { sep: INK }),
    held: (L, g, p, T, near) => { if (!near || p.sw === null) return; sword(L, T(g.armN.hand), dir(p.sw), 22); } },
  draw: (k, p) => man(k, p),
  anims(k) {
    const H = 26.5, A = {};
    A.idle = { loop: true, frames: [kf(14, {}), kf(12, { hip: [0, H - 0.5], dim: 1 }), kf(14, { sw: 104 }), kf(12, { dim: 1 })] };
    A.walk = { loop: true, frames: gait({ n: 8, D: 24, dur: 7, H, bob: 1, lift: 3, duty: 0.62, base: k.base, pose: (ph) => { const s = Math.sin(ph * Math.PI * 2); return { af: [10 - s * 14, 20], sw: 100 + s * 4, sway: s * 1.5 }; } }) };
    // the sword drawn back over the shoulder (the tell), and thrown
    A.throw = { fire: 3, at: [12, -50], frames: [kf(6, { an: [140, 40], sw: 200 }), kf(12, { an: [170, 50], sw: 230, lean: -6, curl: -6, hip: [-1, H], fn: [6, 0, 0], ff: [-7, 0, 0] }), kf(3, { an: [174, 52], sw: 234, lean: -7, hip: [-1.4, H], fn: [6, 0, 0], ff: [-7, 0, 0] }),
      kf(3, { an: [90, 0], sw: null, lean: 16, curl: 8, fn: [10, 1, -10], ff: [-6, 0, 0], smear: [{ h0: [-2, 56], a0: 230, h1: [14, 44], a1: 90, r: 14, w: 4 }] }), kf(8, { an: [80, 10], sw: null, lean: 14, fn: [10, 0, 0], ff: [-6, 0, 0] })] };
    A.wait = { loop: true, frames: [kf(10, { an: [70, 40], sw: null, dim: 1 }), kf(10, { an: [74, 40], sw: null })] };
    A.catch = { frames: [kf(3, { an: [100, 20], sw: 130, lean: -4 }), kf(8, { an: [70, 40], sw: 110 }), kf(4, {})] };
    A.hurt = { frames: [kf(3, { hip: [-2, H + 0.4], lean: -8, curl: -8, dim: 1 }), kf(6, { hip: [-3, H], lean: -2 }), kf(5, {})] };
    // it falls apart: the plates drop, empty
    const lie = { hip: [6, 3.5], lean: 86, curl: 4, an: [110, 10], af: [60, 20], fn: [-16, 0.5, 0], ff: [-19, 1.5, 0], dim: 1, sw: null };
    A.death = { blink: 30, frames: [kf(4, { hip: [-2, H + 0.5], lean: -10, curl: -10, dim: 1 }), kf(5, { hip: [-1, H * 0.66], lean: 18, curl: 14, fn: [6, 0, 0], ff: [-5, 0, 0], dim: 1 }), kf(4, { hip: [2, H * 0.42], lean: 46, curl: 14, an: [60, 20], af: [70, 20], fn: [4, 0, -10], ff: [-9, 0, 20], dim: 1 }), kf(4, { ...lie, hip: [6, 2.6] }), kf(52, lie)] };
    return A;
  },
};

// ---- Lamplighter: a stooped old ghost in a pale grey-green coat with a long pole and a brass lantern of cold light at
// its end: the lantern is the only thing about it that glows. It swings the lantern and corpse-lights spill out and
// sink, burning where they land
const LG = [FD.stoneG[1], FD.stoneG[2], FD.stoneG[3], FD.stoneG[4], FD.stoneG[4], FD.stoneG[5]];   // the coat: stone grey-green, a step up its ramp
function lantern(L, c) {
  const x = Math.round(c[0]), y = Math.round(c[1]);
  L.rect(x - 3, y - 4, 7, 9, GD[1]); L.rect(x - 2, y - 3, 5, 7, SO[3]); L.rect(x - 1, y - 2, 3, 5, SO[4]); L.rect(x - 1, y - 1, 3, 3, SO[5]);   // the cage, the glass, the light
  L.rect(x - 3, y - 5, 7, 1, GD[3]); L.rect(x - 2, y - 6, 5, 1, GD[2]); L.rect(x - 1, y - 7, 3, 1, GD[3]); L.rect(x - 3, y + 5, 7, 1, GD[2]);      // its cap and its foot
}
KINDS.lanternghost = {
  name: 'Lamplighter',
  kit: { d: { ...GD0 }, R: LG, robe: LG, hand: LG, tw: [10, 9, 10, 9], tail: [20, 11], head: hooded(LG, SO, null), fw: 130, fh: 120, fox: 60, foy: 104,
    base: { hip: [0, 22], lean: 22, curl: 18, anT: [10, 24, 1], afT: [6, 22, 1], pole: 130, tx: -10 },
    held: (L, g, p, T, near) => { if (!near) return; const h = T(g.armN.hand), u = dir(p.pole); bar(L, add(h, u, -10), add(h, u, 28), 1.6, WD, 3); const e = add(h, u, 28), sw = p.lsw || 0, c = add(e, [sw, 10]); L.line(Math.round(e[0]), Math.round(e[1]), Math.round(c[0]), Math.round(c[1] - 7), IR[3]); lantern(L, c); } },
  anims(k) {
    const A = {};
    A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(9, { hip: [0, 22 + Math.sin(i * 1.57)], tx: -10 + Math.cos(i * 1.57) * 2, wave: Math.sin(i * 1.57) * 2, lsw: Math.sin(i * 1.57) * 1.5 })) };
    A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(7, { hip: [0, 22 + Math.sin(i * 1.57)], lean: 28, tx: -16, wave: Math.sin(i * 1.57) * 3, lsw: -2 + Math.sin(i * 1.57) })) };
    A.swing = { fire: 4, at: [30, -60], frames: [kf(6, { pole: 150, lsw: -2 }), kf(10, { pole: 168, lsw: -4, lean: 10, head: 'up', anT: [6, 30, 1] }), kf(4, { pole: 170, lsw: -5, lean: 8, anT: [5, 31, 1] }), kf(3, { pole: 110, lsw: 4, lean: 30, anT: [14, 24, 1], smear: [{ h0: [6, 30], a0: 170, h1: [14, 24], a1: 110, r: 30, w: 4, R: SO }] }), kf(4, { pole: 96, lsw: 5, lean: 30, anT: [14, 22, 1] }), kf(10, { pole: 110, lsw: 2, lean: 26 }), kf(6, {})] };
    A.hurt = { frames: [kf(3, { lean: -4, head: 'up', tx: -3, pole: 150 }), kf(6, { lean: 14 }), kf(4, {})] };
    A.death = thin({ pole: 90 });
    return A;
  },
};

// ---- Headless Courtier: a ghost in a doublet and a ruff with nothing above the ruff; it carries its powdered head
// under one arm and bowls it along the floor at you, and the head rolls home to it
KINDS.headless = {
  name: 'Headless Courtier',
  kit: { d: { ...GD0, T: 17 }, R: GH, robe: GV, sleeve: GV, hand: FD.porcelain, tw: [10, 9, 11, 10], tail: [24, 12], fw: 110, fh: 100, fox: 54, foy: 92,
    torsoFn: (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny); if (Math.abs(s - 0.4) < 0.1) return GD[3]; if (u > 4 && ((u | 0) % 3 === 0) && s > 0.2) return GD[2]; return tone(GV, v * 0.9 + 0.05); },
    base: { hip: [0, 24], lean: 2, curl: 0, an: [30, 90], af: [20, 30], held: 1, tx: -10 },
    front: (F, g, p, T) => F.part((L) => { const c = T(add(g.neck, g.u2, 0.6)); L.ellipse(c[0], c[1], 5, 2.4, (x, y, u, v) => ((x + y) & 1 ? PA[4] : PA[3])); L.ellipse(c[0] + 0.5, c[1] - 1.4, 2.2, 1, () => GORE.blood[1]); dot(L, [c[0] + 1, c[1] - 1.6], GORE.blood[3]); }, { sep: INK }),
    held: (L, g, p, T, near) => { if (!near || !p.held) return; const h = T(g.armN.hand); courtHead(L, add(h, [1, -2.6]), p.roll || 0); } },
  anims(k) {
    const A = {};
    A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(9, { hip: [0, 24 + Math.sin(i * 1.57)], tx: -10 + Math.cos(i * 1.57) * 2, wave: Math.sin(i * 1.57) * 2, roll: i === 2 ? 1 : 0 })) };
    A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(6, { hip: [0, 24 + Math.sin(i * 1.57)], lean: 14, tx: -16, wave: Math.sin(i * 1.57) * 3 })) };
    // the head lifted and swung low behind (the tell), and bowled
    A.bowl = { fire: 4, at: [14, -8], frames: [kf(6, { an: [80, 40] }), kf(8, { an: [-20, 10], lean: 16, curl: 12, hip: [0, 20] }), kf(8, { an: [-40, 10], lean: 18, curl: 14, hip: [0, 19], roll: 4 }), kf(3, { an: [60, 0], lean: 30, curl: 20, hip: [0, 16], smear: [{ h0: [-8, 14], a0: -40, h1: [12, 8], a1: 60, r: 10, w: 4 }] }), kf(3, { an: [80, 0], held: 0, lean: 30, curl: 20, hip: [0, 16] })] };
    A.empty = { loop: true, frames: [kf(10, { an: [60, 20], held: 0 }), kf(10, { an: [64, 22], held: 0, hip: [0, 25] })] };
    A.catch = { frames: [kf(4, { an: [20, 60] }), kf(8, { an: [30, 90] })] };
    A.hurt = { frames: [kf(3, { lean: -12, tx: -3 }), kf(6, { lean: 0 }), kf(4, {})] };
    A.death = thin({ held: 0 });
    return A;
  },
};

// ---- Ghost Chorister: a child of the choir in a surplice over a red cassock, a hymn-book open in its hands; it sings,
// and the notes come after you
const BN = FD.bone;
// a choirboy's head: a round pale face under a bowl of dark hair, the mouth open on its note (p.mouth 0 shuts it)
const choirHead = (L, c, p) => {
  const t = p.head === 'up' ? -1 : p.head === 'down' ? 1 : 0, P = FD.porcelain, H = ZOMBIE.hair, m = p.mouth ?? 1, r = Math.round;
  ball(L, c[0] - 0.8, c[1] - 1.4, 4.8, 4.6, H, { lo: 0, hi: 2 });
  ball(L, c[0] + 0.9, c[1] + 0.6, 3.6, 4, P, { lo: 2 });
  L.rect(r(c[0] - 2), r(c[1] - 4 + t * 0.5), 7, 2, H[1]); L.rect(r(c[0] + 3), r(c[1] - 3 + t * 0.5), 2, 1, H[2]);
  L.rect(r(c[0] + 1.6), r(c[1] - 1.4 + t * 0.6), 2, 1, INK);
  if (m) L.ellipse(c[0] + 2.6, c[1] + 3 + t * 0.6 + m * 0.2, 1.2, 0.3 + m * 0.7, () => INK); else L.rect(r(c[0] + 2), r(c[1] + 3 + t * 0.6), 2, 1, P[1]);
};
const pleat = (s, k = 2.5) => (((s + 1) * k) % 1 < 0.2 ? -1 : 0);
KINDS.chorister = {
  name: 'Ghost Chorister',
  kit: { d: { ...GD0, T: 16, UA: 7.5, FA: 7 }, R: FD.porcelain, robe: BN, sleeve: BN, wide: 1.35, hand: FD.porcelain, tw: [10, 10, 9.5, 8], tail: [19, 10], tailR: ENV.carpet, pleats: 3, head: choirHead, fw: 90, fh: 80, fox: 44, foy: 72,
    torsoFn: (s, u, x, y, nx, ny) => tone(BN, lit(s, nx, ny) * 0.75 + 0.24, pleat(s)),
    base: { hip: [0, 21], lean: 0, curl: 0, anT: [9, 26, 1], afT: [8, 25, 1], tx: -6 },
    // the surplice hangs full to below the hips over the red cassock, a band of lace at its hem; a ruff at the neck
    front: (F, g, p, T) => F.part((L) => {
      const h = T(g.at(1.5, 0)), lo = add(h, [(p.tx ?? -6) * 0.2, 8.5]);
      ribbon(L, [h, lo], [10.5, 13.5], (s, u, x, y, nx, ny) => (u > 6.8 ? BN[3] : u > 5.4 ? BN[5] : tone(BN, lit(s, nx, ny) * 0.75 + 0.24, pleat(s, 3))), { flat: true });
    }, { sep: INK }),
    over: (F, g, p, T) => F.part((L) => { const n = T(g.at(13.6, 0.6)); L.ellipse(n[0], n[1], 5.2, 2.2, (x, y, u, v) => (v > 0.2 ? BN[2] : (x >> 1) & 1 ? BN[5] : BN[3])); }, { sep: INK, sepAll: true }),
    held: (L, g, p, T, near) => { if (!near) return; const h = T(g.armN.hand), c = add(h, [0, -3.4]); L.poly([[c[0] - 4, c[1] - 2], [c[0] + 4, c[1] - 3], [c[0] + 4, c[1] + 2], [c[0] - 4, c[1] + 3]], (x, y) => (y > c[1] + 0.6 || x === Math.round(c[0]) ? ENV.carpet[2] : x > c[0] ? PA[4] : PA[3])); } },
  anims(k) {
    const A = {};
    A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(9, { hip: [0, 21 + Math.sin(i * 1.57)], tx: -6 + Math.cos(i * 1.57) * 2, wave: Math.sin(i * 1.57) * 2 })) };
    A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(6, { hip: [0, 21 + Math.sin(i * 1.57)], lean: 12, tx: -12, wave: Math.sin(i * 1.57) * 3 })) };
    // a breath (the tell), and a long held note
    A.sing = { fire: 3, at: [6, -46], frames: [kf(6, { head: 'down', hip: [0, 20], mouth: 0 }), kf(10, { head: 'level', hip: [0, 22], lean: -4, curl: -4, mouth: 0 }), kf(4, { head: 'up', mouth: 1, hip: [0, 23], lean: -8 }), kf(20, { head: 'up', mouth: 2, hip: [0, 23.5], lean: -8, wave: 2 }), kf(8, { head: 'level', mouth: 2 }), kf(6, {})] };
    A.hurt = { frames: [kf(3, { lean: -12, head: 'up', mouth: 2 }), kf(6, {}), kf(4, {})] };
    A.death = thin({ mouth: 2 });
    return A;
  },
};

// ---- Fettered Soul: a ghost in its grave-clothes bound in spectral chains, shackles still at its wrists. It rattles
// them, then flings a length of chain out at you like a whip
KINDS.fettered = {
  name: 'Fettered Soul',
  kit: { d: { ...GD0 }, R: GH, robe: ZOMBIE.shroud, sleeve: ZOMBIE.shroud, hand: GH, tw: [10, 9, 10, 9], tail: [22, 11], head: haired(GH, GH, { long: 6, eye: SO[4] }), fw: 150, fh: 100, fox: 66, foy: 92,
    base: { hip: [0, 22], lean: 8, curl: 8, an: [30, 30], af: [20, 30], ch: null, tx: -10 },
    over: (F, g, p, T) => F.part((L) => {
      const a = T(g.at(6, -4)), b = T(g.at(12, 4)), c = T(g.at(3, 4)), d = T(g.at(14, -4)); links(L, a, b, 0, SO); links(L, c, d, 0, SO);
      for (const arm of [g.armN, g.armF]) { const h = T(arm.hand); L.rect(Math.round(h[0]) - 2, Math.round(h[1]) - 3, 4, 2, IR[3]); }
      if (p.ch) { const h = T(g.armN.hand), e = T([p.ch[0], -p.ch[1]]); links(L, h, e, p.chs ?? 2, IR); ball(L, e[0], e[1], 2, 2, IR); } else { const h = T(g.armN.hand); links(L, h, add(h, [-4, 10]), 2, IR); }
    }, { sep: INK }) },
  anims(k) {
    const A = {};
    A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(8, { hip: [0, 22 + Math.sin(i * 1.57)], tx: -10 + Math.cos(i * 1.57) * 2, wave: Math.sin(i * 1.57) * 2, an: [30 + (i & 1) * 6, 30] })) };
    A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(6, { hip: [0, 22 + Math.sin(i * 1.57)], lean: 20, tx: -16, wave: Math.sin(i * 1.57) * 3, an: [20, 20] })) };
    // the chain gathered and whirled back (the tell), then lashed out level
    A.lash = { hit: [4, 5], box: [16, -48, 50, 22], frames: [kf(5, { an: [140, 30], ch: [-4, 50], chs: 4, head: 'up', mouth: 1 }), kf(4, { an: [170, 20], ch: [-14, 60], chs: 2 }), kf(4, { an: [180, 30], ch: [-2, 70], chs: 1, mouth: 2 }), kf(4, { an: [176, 30], ch: [-16, 58], chs: 2, mouth: 2 }),
      kf(2, { an: [96, 0], ch: [44, 40], chs: 0, lean: 20, curl: 10, tx: -18, smear: [{ h0: [0, 60], a0: 180, h1: [14, 40], a1: 96, r: 30, w: 4, R: SO }] }), kf(4, { an: [92, 0], ch: [60, 34], chs: -1, lean: 22, curl: 10, tx: -18 }), kf(8, { an: [70, 10], ch: [40, 14], chs: 4, lean: 16 }), kf(6, { an: [40, 30], ch: [16, 8], chs: 3 }), kf(4, {})] };
    A.hurt = { frames: [kf(3, { lean: -12, head: 'up', mouth: 2, tx: -3 }), kf(6, {}), kf(4, {})] };
    A.death = thin({ mouth: 2 });
    return A;
  },
};

// ---- Ballroom Shade: a lady in a wide ghost-gown, one hand up as if on a partner's shoulder. She glides into a turn
// and comes spinning across the floor, her skirts a blade
KINDS.waltzer = {
  name: 'Ballroom Shade',
  kit: { d: { ...GD0 }, R: FD.porcelain, robe: FD.gown, sleeve: FD.porcelain, hand: FD.porcelain, wide: 0.5, tw: [8, 6, 8, 7.5], tail: [23, 30], tailW: [0.28, 0.42, 0.78, 1], tailFade: 0.78, pleats: 3.5,
    head: haired(FD.porcelain, ZOMBIE.hair, { long: 4 }), fw: 110, fh: 90, fox: 54, foy: 84,
    base: { hip: [0, 24], lean: -2, curl: -4, an: [150, 60], af: [80, 60], tx: -2, ty: 1 },
    // a low neckline and a ribbon at the throat
    front: (F, g, p, T) => F.part((L) => { const c = T(add(g.neck, g.f2, -0.6)); L.rect(Math.round(c[0]) - 2, Math.round(c[1]) - 1, 5, 3, FD.porcelain[3]); L.rect(Math.round(c[0]) - 1, Math.round(c[1]) - 1, 3, 1, FD.porcelain[4]); L.rect(Math.round(c[0]) - 2, Math.round(c[1]) - 3, 4, 1, FD.gown[1]); }) },
  anims(k) {
    const A = {};
    A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(9, { hip: [0, 24 + Math.sin(i * 1.57)], tx: -4 + Math.cos(i * 1.57) * 3, wave: Math.sin(i * 1.57) * 3 })) };
    A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(6, { hip: [0, 24 + Math.sin(i * 1.57)], lean: 6, tx: -10, wave: Math.sin(i * 1.57) * 4, sway: 1 })) };
    // a curtsey (the tell), then the turn: front, side, back, side, the skirts flung out
    A.bow = { frames: [kf(8, { hip: [0, 20], lean: 20, curl: 16, head: 'down', an: [40, 20], af: [20, 20] }), kf(12, { hip: [0, 19], lean: 24, curl: 18, head: 'down', an: [30, 20], af: [10, 20] }), kf(6, { hip: [0, 24] })] };
    A.spin = { loop: true, frames: [kf(3, { an: [100, 0], af: [-80, 0], tx: -16, wave: 4, sway: 2 }), kf(3, { an: [170, 20], af: [170, 20], tx: 4, wave: -4, sway: -2, head: 'up' }), kf(3, { an: [-100, 0], af: [80, 0], tx: 14, wave: -3, sway: -2 }), kf(3, { an: [170, 20], af: [170, 20], tx: -4, wave: 4, head: 'down' })] };
    A.hurt = { frames: [kf(3, { lean: -12, head: 'up', mouth: 1 }), kf(6, {}), kf(4, {})] };
    A.death = thin({ mouth: 2, an: [170, 20], af: [170, 20] });
    return A;
  },
};

// ---- Winding Sheet: a grave-sheet wound in bands round nobody, its hood hollow, clinging up under the ceiling; it lets go when you pass
// beneath and comes billowing after you, and wraps round you
function sheet(p) {
  const F = new Frame(72, 72, 36, 64), T = (q) => F.P(q), w = p.w ?? 1, fl = p.flap || 0, up = p.up || 0, R = PA;
  F.part((L) => {
    const top = [0 + (p.lean || 0), -(30 + up)], pts = [], ws = [];
    for (let i = 0; i <= 6; i++) { const t = i / 6; pts.push(T([top[0] - t * (p.trail ?? 6) + Math.sin(t * 4 + fl) * 2 * t, top[1] + t * (28 - up * 0.5)])); ws.push((8 + t * 14 + Math.sin(fl + t * 5) * 2 * t) * w); }
    const tr = p.trail ?? 6;
    if (!p.shut) { // a loose end of the winding, trailing off the back
      const a = [top[0] - tr * 0.4 - 6.4 * w, top[1] + 12]; ribbon(L, [T([a[0] + 3, a[1] - 2]), T([a[0] - 3 - Math.sin(fl) * 1.5, a[1] + 8]), T([a[0] - 2 + Math.sin(fl + 1) * 2, a[1] + 15])], [2.6, 2.4, 1.6], (ss) => R[ss > 0 ? 1 : 2]);
    }
    // the sheet: bands wound round it, each lapped over the next (a lit lip and the shadow under it), and deep folds
    // where it hangs loose below
    ribbon(L, pts, ws, (s, u, x, y, nx, ny) => {
      const t = u / 30; if (t > 0.86 && hash(x >> 1, 7) > 0.4 + (1 - t) * 3) return 0; if (t > 0.7 && bayer(x, y) < (t - 0.7) * 1.8) return 0;
      const b = (((u * 0.9 + s * 3.2) % 6) + 6) % 6, fold = t > 0.42 && Math.sin(s * 6.5 + fl + t * 2) < -0.6 ? -2 : 0;
      return tone(R, lit(s, nx, ny) * 0.72 + 0.1 - t * 0.1, b < 1 ? 1 : b < 2 ? -2 : fold);
    });
    if (!p.shut) { // the hood: a hollow, nothing in it; it gapes wider for the wrap
      const g = p.mouth || 0, c = T([top[0] - tr * 0.3 + 1.3 * w, top[1] + 9.5 + g * 0.4]);
      L.ellipse(c[0], c[1], 3.6, 4.6 + g * 0.7, () => R[1]); L.ellipse(c[0] + 0.5, c[1] + 0.5, 2.7, 3.7 + g * 0.7, () => INK);
    }
  }, { sep: INK });
  F.finish(); return F;
}
KINDS.shroud = {
  name: 'Winding Sheet', kit: {}, draw: (k, p) => sheet(p),
  anims() {
    const A = {};
    // clinging flat under the ceiling, stirring
    A.hang = { loop: true, frames: [kf(14, { up: 18, w: 1.2, trail: 0, shut: 1 }), kf(14, { up: 18, w: 1.2, trail: 0, flap: 1, shut: 1 })] };
    A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(7, { flap: i * 1.57, trail: 6 + Math.sin(i) })) };
    A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(5, { flap: i * 1.57, trail: 12, lean: 2 })) };
    A.drop = { frames: [kf(4, { up: 16, w: 1.1, trail: 0 }), kf(4, { up: 10, w: 1.1, trail: -2, mouth: 1 }), kf(6, { up: 4, trail: -4, mouth: 2 })] };
    // it rears up wide (the tell) and falls over you
    A.wrap = { hit: [3, 4], box: [-4, -50, 30, 50], frames: [kf(6, { w: 1.2, up: 6, mouth: 1 }), kf(10, { w: 1.45, up: 10, mouth: 2, flap: 1 }), kf(3, { w: 1.5, up: 11, mouth: 2, flap: 2 }), kf(3, { w: 1.3, up: 0, lean: 8, trail: -6, mouth: 2 }), kf(6, { w: 1.2, up: -4, lean: 10, trail: -8, mouth: 1 }), kf(10, { w: 1, flap: 1 }), kf(4, {})] };
    A.hurt = { frames: [kf(3, { w: 0.8, flap: 2, mouth: 1 }), kf(6, { flap: 3 })] };
    A.death = { frames: [kf(4, { w: 1.2, mouth: 2 }), kf(4, { w: 1.3, up: -6, trail: 10, mouth: 2 }), kf(5, { w: 1.4, up: -14, trail: 14, shut: 1 }), kf(30, { w: 1.5, up: -22, trail: 16, shut: 1 })] };
    return A;
  },
};

// ---- Phantom Scribe: a hunched clerk's ghost in a scholar's gown and cap, a quill and an inkhorn. It flicks the pen
// and blots of ink fly and spatter where they land
// the gown is ink: black lacquer in its folds, night blue where it turns to the light, and a pale wet rim along its lit edge
const INKR = [EB[1], EB[2], GH[1], GH[1], GH[2], GH[2], GH[3]], INKSET = new Set([...INKR, EB[0]]);
const SCF = [GH[3], GH[4], GH[4], GH[5], GH[5], GH[5]];   // his face and hands: the shade's ramp, moon white
function inkRim(F) {
  const w = F.w, h = F.h, d = F.img.d, A = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? d[y * w + x] >>> 24 : 0), hits = [];
  for (let y = 1; y < h - 2; y++) for (let x = 1; x < w - 1; x++) {
    if (!INKSET.has(d[y * w + x]) || !A(x - 1, y) || !A(x, y + 1) || !A(x, y + 2)) continue;   // (never in the tail's dither)
    if (!A(x, y - 1) || !A(x + 1, y)) hits.push(y * w + x);
  }
  for (const i of hits) d[i] = GH[4];
}
KINDS.inkshade = {
  name: 'Phantom Scribe',
  kit: { d: { ...GD0, T: 15 }, R: GH, robe: INKR, sleeve: INKR, hand: SCF, tw: [10, 9, 10, 9], tail: [18, 12], tailR: INKR, over: (F) => inkRim(F),
    head: (L, c, p, s) => { haired(SCF, GH, { long: 3 })(L, c, p, s); L.rect(Math.round(c[0] - 4), Math.round(c[1] - 5), 8, 2, INK); L.rect(Math.round(c[0] - 3), Math.round(c[1] - 6), 6, 1, EB[2]); dot(L, [c[0] + 4, c[1] - 6], EB[3], 2, 1); },
    fw: 110, fh: 90, fox: 54, foy: 82,
    base: { hip: [0, 20], lean: 30, curl: 24, anT: [12, 30, 1], af: [60, 40], tx: -8 },
    held: (L, g, p, T, near) => { const h = T((near ? g.armN : g.armF).hand); if (near) { const u = dir(p.quill ?? 150), n = perp(u), ls = LS(n); ribbon(L, [add(h, u, 3), add(h, u, 7), add(h, u, 11), add(h, u, 14)], [1.6, 4, 3.4, 1.2], (ss) => (ss * ls > -0.2 ? WHITE : PA[4]), { flat: true }); L.line(Math.round(h[0] - u[0] * 3), Math.round(h[1] - u[1] * 3), Math.round(h[0] + u[0] * 4), Math.round(h[1] + u[1] * 4), PA[5]); dot(L, add(h, u, -3.6), GH[1], 2, 2); }   // the quill: a white feather, a wet nib
      else { L.rect(Math.round(h[0]) - 2, Math.round(h[1]) - 2, 4, 5, GD[2]); L.rect(Math.round(h[0]) - 2, Math.round(h[1]) - 3, 4, 1, GD[4]); L.rect(Math.round(h[0]) - 1, Math.round(h[1]) - 2, 2, 1, INK); } } },   // the inkhorn, brass
  anims(k) {
    const A = {};
    A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(8, { hip: [0, 20 + Math.sin(i * 1.57)], tx: -8 + Math.cos(i * 1.57) * 2, quill: 150 + (i & 1) * 20, anT: [12 + (i & 1), 30 - (i & 1), 1] })) };
    A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(6, { hip: [0, 20 + Math.sin(i * 1.57)], lean: 34, tx: -14, wave: Math.sin(i * 1.57) * 3 })) };
    // the pen dipped (the tell), drawn back, and flicked
    A.flick = { fire: 4, at: [16, -40], frames: [kf(6, { af: [30, 70], anT: [6, 26, 1], quill: 190, head: 'down' }), kf(8, { anT: [4, 28, 1], quill: 200, head: 'down' }), kf(8, { anT: [0, 40, 1], quill: 220, lean: 10, head: 'level' }), kf(3, { anT: [-2, 42, 1], quill: 228, lean: 8 }),
      kf(2, { anT: [18, 34, 1], quill: 100, lean: 34, smear: [{ h0: [-2, 42], a0: 228, h1: [18, 34], a1: 100, r: 8, w: 3, R: FD.ghost }] }), kf(10, { anT: [20, 30, 1], quill: 90, lean: 34 }), kf(6, {})] };
    A.hurt = { frames: [kf(3, { lean: 10, head: 'up', mouth: 1 }), kf(6, {}), kf(4, {})] };
    A.death = thin({ mouth: 2 });
    return A;
  },
};

// ---- Corpse Candle: a flame burning on nothing, a face in it; it weaves through the air and dives at you
function wisp(o = {}) {
  const F = new Frame(36, 44, 18, 36), T = (q) => F.P(q), k = o.k || 0, sw = o.big ? 1.4 : 1;
  F.part((L) => { flame(L, T([0, -2]), 22 * sw, 10 * sw, k, SO, o.lean || 0); ball(L, ...T([0, -6]), 5 * sw, 5 * sw, [SO[2], SO[3], SO[4], SO[5]]); });
  F.part((L) => { const c = T([1, -7]); if (o.face !== 0) { L.rect(Math.round(c[0]) - 2, Math.round(c[1]) - 1, 1, 2, SO[1]); L.rect(Math.round(c[0]) + 1, Math.round(c[1]) - 1, 1, 2, SO[1]); L.rect(Math.round(c[0]) - 1, Math.round(c[1]) + 2, 2, o.mouth ? 2 : 1, SO[1]); } });
  F.finish({ selout: false }); if (o.fade) dissolve(F.img, o.fade, 2, 3); return F;
}
KINDS.corpsecandle = {
  name: 'Corpse Candle', kit: {}, draw: (k, p) => wisp(p),
  anims() {
    const A = {};
    A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(4, { k: i / 4 })) };
    A.walk = { loop: true, frames: [0, 1, 2, 3].map((i) => kf(3, { k: i / 4, lean: -1 })) };
    A.flare = { frames: [kf(4, { k: 0, big: 1, mouth: 1 }), kf(4, { k: 0.5, big: 1, mouth: 1 }), kf(4, { k: 0.25, big: 1, mouth: 1 }), kf(4, { k: 0.75, big: 1, mouth: 1 })] };
    A.dive = { loop: true, frames: [0, 1].map((i) => kf(3, { k: i / 2, lean: -2, mouth: 1 })) };
    A.hurt = { frames: [kf(3, { k: 0.5, face: 0 }), kf(4, { k: 0.75 })] };
    A.death = { blink: 1, frames: [kf(3, { big: 1, k: 0.2 }), kf(3, { big: 1, k: 0.6, fade: 0.3 }), kf(3, { k: 0.4, fade: 0.6 }), kf(6, { k: 0.8, fade: 0.85 })] };
    return A;
  },
};

// ------------------------------------------------------------------------------------------------ bake
export function bake(only = null) {
  const pack = new Pack('foe_spectres');
  for (const [id, K] of Object.entries(KINDS)) {
    if (only && id !== only) continue;
    pack.name(id, K.name);
    const k = K.kit, A = K.anims(k), cache = new Map();
    const render = (fr) => { if (fr.F) return fr.F; const key = JSON.stringify(fr.p); let F = cache.get(key); if (!F) { F = (K.draw || ghost)(k, fr.p); cache.set(key, F); } return F; };
    for (const [name, an] of Object.entries(A)) { const { frames, ...extra } = an; pack.anim(id, name, frames.map((fr) => ({ dur: fr.dur, F: render(fr), adv: fr.adv })), extra); }
  }
  // missiles: the widow's keen (a ring of sound at sixteen headings), the harness's sword turning over, the corpse
  // lights, the courtier's rolling head, the chorister's notes, ink blots and their spatter
  pack.fx('wail', headings(16, 24, (L, u, n, c) => { for (let r = 0; r < 2; r++) { const pts = [], R0 = 7 - r * 3.5; for (let i = 0; i <= 6; i++) { const a = -0.9 + (i / 6) * 1.8, q = add(add(c, u, Math.cos(a) * R0 - 2), n, Math.sin(a) * R0 * 1.3); pts.push(q); } ribbon(L, pts, [1, 2, 2.4, 2.6, 2.4, 2, 1], () => GV[r ? 3 : 5]); } }), { angles: 16 });
  pack.fx('sword', headings(8, 32, (L, u, n, c) => sword(L, add(c, u, -10), u, 22)), { dur: 2 });
  pack.fx('wisp', [0, 1, 2, 3].map((i) => puff(16, (L, c) => { flame(L, [c[0], c[1] + 4], 10, 6, i / 4, SO, 0); ball(L, c[0], c[1] + 1, 2.6, 2.6, [SO[3], SO[4], SO[5]]); }, { outline: 1 })), { dur: 4 });
  pack.fx('head', [0, 1, 2, 3, 4, 5, 6, 7].map((i) => puff(14, (L, c) => courtHead(L, c, i), { outline: 1 })), { dur: 3 });
  pack.fx('note', [0, 1, 2, 3].map((i) => puff(14, (L, c) => { const y = c[1] + (i === 1 ? -1 : i === 3 ? 1 : 0); L.ellipse(c[0] - 1, y + 3, 2.2, 1.6, (x, yy, u, v) => (u > 0.2 && v < 0 ? SO[5] : SO[3])); L.rect(Math.round(c[0]) + 1, Math.round(y) - 4, 1, 7, SO[4]); L.rect(Math.round(c[0]) + 2, Math.round(y) - 4, 2 + (i & 1), 1, SO[4]); L.rect(Math.round(c[0]) + 3, Math.round(y) - 3, 1, 2, SO[3]); }, { outline: 1 })), { dur: 6 });
  pack.fx('ink', [0, 1, 2, 3].map((i) => puff(12, (L, c) => { L.ellipse(c[0], c[1], 2.6 - (i & 1) * 0.4, 2.2 + (i & 1) * 0.4, (x, y, u, v) => (u > 0.2 && v < -0.2 ? EB[4] : EB[1])); dot(L, [c[0] - 2 - (i >> 1), c[1] + 1], EB[1]); }, { outline: 1 })), { dur: 3 });
  pack.fx('splat', [0, 1, 2, 3, 4, 5].map((i) => puff(28, (L, c) => { const w = 6 + Math.min(i, 3) * 2.4; L.ellipse(c[0], c[1] + 6, w, 2.2, (x, y, u, v) => (i > 3 && hash(x >> 1, y, i) < (i - 3) * 0.4 ? 0 : v < -0.3 ? EB[3] : EB[1])); if (i < 3) for (const s of [-1, 1]) dot(L, [c[0] + s * (4 + i * 3), c[1] + 3 - i], EB[2], 2, 2); }, { oy: 20, outline: 1 })), { dur: 8 });
  return { ...pack.bake(), pack };
}

if (process.argv[1] && process.argv[1].endsWith('spectres.mjs')) {
  const out = process.argv[2] || os.tmpdir() + '/foes_dead/sheets', only = process.argv[3] || null;
  const { pack } = bake(only); const b = pack.atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  console.log(pack.sheets(out, +(process.argv[4] || 3)).join('\n'));
}

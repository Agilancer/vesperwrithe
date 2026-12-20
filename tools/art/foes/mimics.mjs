// The Furniture (src/foes/mimics.js, atlas foe_mimics): the castle's things, come alive. A chest that is a mouth, books
// that flock, a high-backed chair that bucks, an armoire that flings its hangers, a portrait that spits, a candelabrum
// that walks on its tripod and flings its flames, a longcase clock whose pendulum is a blade, a cheval glass that
// bursts into shards, a rug that rears, a weapon rack that hurls its spears, an eagle lectern that preaches pages and
// a chandelier that drops and scuttles. Whatever tilts or turns is drawn at that angle from its shapes.
//   node tools/art/foes/mimics.mjs [outDir] [kind] [scale]
import os from 'node:os';
import { Pack, Frame, ribbon, add, clamp, lerp, hash, bayer, INK, ENV, ZOMBIE, HERO, GORE, FD, tone, lit, bar, ball, slab, dot, dissolve, kf, unit, perp, rot, headings, puff, flame, LIGHT, ikp } from './_dead.mjs';
import { shatter, cracks, tongue } from './heads.mjs';
import { model, shape, taper, stamp, despeckle } from './_craft.mjs';

const WD = ENV.wood, IR = ENV.iron, GO = ENV.gold, EB = FD.ebony, PA = FD.parch, PO = FD.porcelain, GZ = FD.gaze, FL = ENV.flame, BR = ENV.bronze, CP = ENV.carpet, GL = ENV.glass, WX = ENV.wax, ST = HERO.steel;
const R2 = (q, c, deg) => add(c, rot([q[0] - c[0], q[1] - c[1]], deg));
const rnd = Math.round;
const eyes = (L, a, b, on = 1) => { for (const q of [a, b]) { dot(L, [q[0] - 0.5, q[1]], on ? GZ[4] : GZ[1], 2, 1); if (on) dot(L, [q[0] + 0.5, q[1]], GZ[5]); } };
const done = (F, o = {}) => { F.finish(o); if (o.fade) dissolve(F.img, o.fade, 2, 4); return F; };
// a candle on a cup at c with its flame (k flicker; out: snuffed)
function candle(L, c, k, out = 0, h = 5) { L.rect(rnd(c[0] - 1), rnd(c[1] - h), 3, h, WX[1]); dot(L, [c[0], c[1] - h], WX[2], 1, h - 1); if (!out) flame(L, [c[0] + 0.5, c[1] - h], 6, 3.4, k); else dot(L, [c[0], c[1] - h - 1], IR[1]); }

// ------------------------------------------------------------------------------------------------ Chest Mimic
// an iron-bound chest; its lid is a jaw. p.lid (deg open), p.tilt (about its front foot), p.lift, p.tongue, p.eyes,
// p.off (death: the lid gone), p.split
function chest(p) {
  const F = new Frame(60, 56, 30, 50), T = (q) => F.P(q), tl = p.tilt || 0, piv = [11, 0], X = (q) => T(R2([q[0], q[1] - (p.lift || 0)], piv, -tl)), hg = [-11, -12], la = -(p.lid || 0);
  const LD = (q) => X(R2(q, hg, la));
  F.part((L) => { // the box, the dark of its maw, its teeth and its tongue
    slab(L, [X([-11, -12]), X([11, -12]), X([11, 0]), X([-11, 0])], WD, 3, { front: true });
    for (const x of [-7.5, 7.5]) bar(L, X([x, -12]), X([x, 0]), 2, IR, 3);
    bar(L, X([-11, -1]), X([11, -1]), 1.4, IR, 2); dot(L, X([10, -9]), GO[4], 2, 3);
    if (p.lid > 4) {
      L.poly([X([-10, -12]), X([10, -12]), X([10, -10.5]), X([-10, -10.5])], () => INK);
      for (let i = 0; i < 5; i++) { const b = X([-8 + i * 4, -12]); L.poly([[b[0] - 1.2, b[1] + 0.4], [b[0] + 1.2, b[1] + 0.4], [b[0], b[1] - 2.6]], () => PO[4]); }
      if (p.tongue) ribbon(L, [X([2, -12.5]), X([8, -14 + p.tongue]), X([12 + p.tongue * 2, -10 + p.tongue * 2])], [3, 3, 1.6], (s) => (s < 0 ? ZOMBIE.gut[3] : ZOMBIE.gut[1]));
    }
  }, { sep: INK, sepAll: true });
  if (!p.off) F.part((L) => { // the lid, turned on its hinge
    const pts = [[-11, -12], [11, -12], [11, -14], [9, -17], [0, -18.4], [-9, -17], [-11, -14]].map(LD);
    L.poly(pts, (x, y) => { const q = rot([x - LD(hg)[0], y - LD(hg)[1]], -la); return q[1] < -5 ? WD[4] : q[1] < -3 ? WD[3] : WD[2]; });
    for (const x of [-7.5, 7.5]) bar(L, LD([x, -12]), LD([x, -17.6]), 2, IR, 3);
    if (p.lid > 4) { for (let i = 0; i < 5; i++) { const b = LD([-8 + i * 4, -12]); const d = rot([0, 2.6], la); L.poly([[b[0] - 1.2, b[1]], [b[0] + 1.2, b[1]], [b[0] + d[0], b[1] + d[1]]], () => PO[4]); } }
    if (p.eyes) eyes(L, LD([3, -13.2]), LD([7, -13.2]));
  }, { sep: INK, sepAll: true });
  done(F); if (p.split) shatter(F, ...X([0, -8]), 5, p.split, p.split * 1.5, 21); return F;
}

// ------------------------------------------------------------------------------------------------ Flying Folio
// a book flying on its covers: spine below, covers spread in a V, pages fanned between, a bookmark trailing.
// p.wa (degrees each cover stands off the upright: small = shut), p.R (cover ramp), p.loose (death: pages scattering)
function folio(p) {
  const F = new Frame(52, 48, 26, 40), T = (q) => F.P(q), sp = [0, -9], wa = p.wa ?? 50, R = p.R || FD.bookB, D = [-5, -7], L0 = 16;
  const cover = (L, sgn, far) => { const u = rot([0, -1], sgn * wa), a = T(sp), b = T(add(sp, u, L0)); const pts = [a, b, add(b, D), add(a, D)]; L.poly(pts, (x, y) => R[far ? 1 : (x + y) % 9 === 0 ? 2 : 3]); L.line(rnd(b[0]), rnd(b[1]), rnd(b[0] + D[0]), rnd(b[1] + D[1]), GO[far ? 2 : 4]); };
  F.part((L) => { const a = T(add(sp, [1, 1])); ribbon(L, [a, add(a, [-3, 5 + (p.wv || 0)]), add(a, [-7, 8 - (p.wv || 0)])], [2, 2, 1.4], () => GZ[2]); });   // the bookmark
  F.part((L) => cover(L, -1, true), { sep: INK });
  // the page fan: five leaves, white paper against the dark covers, a shadow line between each
  F.part((L) => { for (let i = 1; i <= 5; i++) { const a = -wa + (i / 6) * wa * 2, u = rot([0, -1], a), s0 = T(add(sp, [1, 0])), b = T(add(add(sp, [1, 0]), u, L0 - 1)); L.poly([s0, b, add(b, [-4.4, -6.2]), add(s0, [-4.4, -6.2])], () => (i & 1 ? PA[5] : PA[4])); } }, { sep: PA[2] });
  F.part((L) => cover(L, 1, false), { sep: INK });
  F.part((L) => { const a = T(sp); bar(L, a, add(a, D), 2.8, R, 2); });
  done(F); if (p.loose) { shatter(F, ...T([2, -16]), 6, p.loose, p.loose * 1.6, 23); dissolve(F.img, Math.min(0.8, p.loose / 14), 2, 5); }
  return F;
}

// ------------------------------------------------------------------------------------------------ Haunted Chair
// a high-backed chair with a red seat, its crest carved with two eyeholes that glow. It walks on its legs; it rears
// on its back legs and stamps down. p.tilt (deg, + rears back, about the back foot), p.legs (stride), p.glow
function chair(p) {
  const F = new Frame(88, 72, 50, 64), T = (q) => F.P(q), tl = p.tilt || 0, piv = tl >= 0 ? [-8, 0] : [10, 0], X = (q) => T(R2([q[0], q[1] - (p.lift || 0)], piv, -tl)), lg = p.legs || 0, W = WD, CU = CP;
  const rear = clamp(tl / 24, 0, 1);   // reared: the front legs come up and paw
  // a back leg is a straight raked post; a front leg is a cabriole: a knee, a shin, a paw foot
  const leg = (L, x, sw, far, front) => {
    const top = X([x, -15]), fx = x + sw + (front ? rear * 6 : 0), fy = front ? -rear * 5 : 0, ft = X([fx, fy]), kn = X([x + sw * 0.4 + (front ? 1.8 + rear * 4 : -1.2), -8 - (front ? rear * 2 : 0)]);
    ribbon(L, [top, kn, ft], [4, 3, 3], (s) => W[far ? 1 : s < -0.2 ? 4 : s > 0.5 ? 2 : 3]);
    const f = X([fx + (front ? 1 : -0.5), fy - 0.6]); L.ellipse(f[0], f[1], 2.4, 1.5, () => W[far ? 1 : 3]);
  };
  F.part((L) => { leg(L, -5, -lg, true, false); leg(L, 12, lg, true, true); });
  F.part((L) => {
    slab(L, [X([-11, -44]), X([-7, -44]), X([-7, -14]), X([-11, -14])], W, 3, { front: true });                                 // the back post
    slab(L, [X([-7, -43]), X([0, -43]), X([0, -21]), X([-7, -21])], W, 2, { front: true });                                      // the back, turned a little to us
    L.poly([X([-6, -40]), X([-1.4, -40]), X([-1.4, -24]), X([-6, -24])], (x, y) => CU[(x + y) % 4 === 0 ? 1 : (x - y + 400) % 4 === 0 ? 1 : 3]);   // its quilted panel
    L.poly([X([-12, -44]), X([-11, -47]), X([-8, -50]), X([-3, -51]), X([0, -49]), X([1.4, -46]), X([1, -43]), X([-12, -43])], (x, y) => { const q = R2([x - F.ox, y - F.oy], piv, tl); return q[1] + (p.lift || 0) < -48 ? W[5] : q[1] + (p.lift || 0) < -46 ? W[4] : W[3]; });   // the carved crest
    for (const fx of [-11.6, 1]) ball(L, ...X([fx, -44.6]), 1.9, 1.9, W, { lo: 2, hi: 5 });                                        // its scrolled ears
    ball(L, ...X([-5.4, -52]), 1.8, 1.8, GO, { lo: 1, hi: 4 });                                                                   // a brass finial
    for (const ex of [-7.4, -3.4]) { const q = X([ex, -47]); L.rect(rnd(q[0]) - 2, rnd(q[1]) - 1, 4, 3, INK); }                         // the eyeholes cut in it
    eyes(L, X([-7.4, -47]), X([-3.4, -47]), p.glow ?? 1);
    bar(L, X([-7, -30]), X([10, -30]), 2.6, W, 4); ball(L, ...X([10.6, -29.6]), 2, 2, W, { lo: 2, hi: 5 }); bar(L, X([9, -28.6]), X([9, -21]), 2.2, W, 2);   // the arm, its scroll, its post
    slab(L, [X([-11, -19]), X([13, -19]), X([13, -14]), X([-11, -14])], W, 3, { front: true });                                   // the seat rail
    L.poly([X([-4, -14]), X([10, -14]), X([7, -11.6]), X([-1, -11.6])], () => W[2]);                                              // its apron
    slab(L, [X([-7, -23.4]), X([10, -23.4]), X([12, -19]), X([-7, -19])], CU, 3, { front: true });                                // the cushion
    bar(L, X([-6, -20]), X([11, -20]), 1.2, CU, 1); for (const sx of [-7, 1, 9]) dot(L, X([sx, -17]), GO[4], 2, 2);                // its welt; brass studs on the rail
  }, { sep: INK, sepAll: true });
  F.part((L) => { leg(L, -8, lg, false, false); leg(L, 10, -lg, false, true); }, { sep: INK });
  done(F); if (p.split) shatter(F, ...X([0, -22]), 6, p.split, p.split * 1.4, 25); return F;
}

// ------------------------------------------------------------------------------------------------ Armoire
// a tall black wardrobe on bun feet; its doors open on a dark full of eyes and coat-hangers. p.open (0..1), p.tilt
// (the waddle, about one foot), p.fall (death: going over), p.split
function armoire(p) {
  const F = new Frame(76, 80, 38, 74), T = (q) => F.P(q), tl = p.tilt || 0, piv = [tl > 0 ? -12 : 12, 0], X = (q) => T(R2([q[0], q[1] - (p.lift || 0)], piv, -tl)), W = EB, o = p.open || 0;
  F.part((L) => {
    slab(L, [X([12, -54]), X([16, -56]), X([16, -4]), X([12, -2])], W, 1);                                                                   // its side
    slab(L, [X([-12, -54]), X([12, -54]), X([12, -2]), X([-12, -2])], W, 2, { front: true });
    L.poly([X([-14, -54]), X([14, -54]), X([16, -58]), X([-12, -60]), X([-16, -58])], () => W[4]); L.poly([X([-6, -60]), X([6, -60]), X([0, -64])], () => W[3]);   // crown
    for (const x of [-10, 10]) { const f = X([x, -2]); L.ellipse(f[0], f[1] + 1, 2.4, 1.6, () => W[3]); }
    if (o > 0) {
      L.poly([X([-10.5, -52]), X([10.5, -52]), X([10.5, -6]), X([-10.5, -6])], () => INK);
      bar(L, X([-9, -48]), X([9, -48]), 1, IR, 2); for (const x of [-5, 0, 5]) { const h = X([x, -47]); L.line(rnd(h[0]), rnd(h[1]), rnd(h[0] - 3), rnd(h[1] + 3), IR[3]); L.line(rnd(h[0]), rnd(h[1]), rnd(h[0] + 3), rnd(h[1] + 3), IR[3]); }
      eyes(L, X([-3, -30]), X([3, -30])); eyes(L, X([-6, -18]), X([-2, -18]), o > 0.6 ? 1 : 0);
    }
    for (const sd of [-1, 1]) { // the doors: a full panel shut, a narrowing one as each swings to us
      const hx = sd * 11, w = 10.5 * (1 - o) + 1.4, x0 = hx, x1 = hx - sd * w, a = Math.min(x0, x1), b = Math.max(x0, x1), out = o * 3 * sd;
      slab(L, [X([a + (sd < 0 ? 0 : out), -52]), X([b + (sd > 0 ? 0 : out), -52]), X([b + (sd > 0 ? 0 : out), -6]), X([a + (sd < 0 ? 0 : out), -6])], W, o > 0.2 ? 3 : 2, { front: true });
      if (o < 0.5) { slab(L, [X([a + 2, -48]), X([b - 2, -48]), X([b - 2, -32]), X([a + 2, -32])], W, 1); slab(L, [X([a + 2, -26]), X([b - 2, -26]), X([b - 2, -10]), X([a + 2, -10])], W, 1); dot(L, X([hx - sd * (w - 2), -29]), GO[4], 1, 2); }
    }
  }, { sep: INK, sepAll: true });
  done(F); if (p.split) shatter(F, ...X([0, -28]), 6, p.split, p.split * 1.3, 27); return F;
}

// ------------------------------------------------------------------------------------------------ the Portrait
// a gilt-framed portrait of a gaunt old lord, hung on the wall well above a man's head; his eyes follow you and his
// painted mouth spits. p.look, p.gape, p.wry (hurt: the canvas buckles), p.tear (death), p.split
const GOD = GO.map((_, i) => GO[Math.max(0, i - 1)]);   // old gilt: the frame's gold a step down its ramp
function portrait(p) {
  const F = new Frame(48, 56, 24, 52), T = (q) => F.P(q), S = PA, BG = FD.hood;
  F.part((L) => {
    slab(L, [T([-14, -42]), T([14, -42]), T([14, 0]), T([-14, 0])], GOD, 3, { front: true });
    for (const [x, y] of [[-14, -42], [14, -42], [-14, 0], [14, 0]]) ball(L, ...T([x, y]), 2.4, 2.4, GOD, { lo: 2 });
    L.poly([T([-11, -39]), T([11, -39]), T([11, -3]), T([-11, -3])], (x, y) => BG[(y + (x >> 2)) % 7 === 0 ? 2 : 1]);
    const w = p.wry || 0, c = [0.5 + w, -25];
    // the bust: square black shoulders with a chain of office, a ruff, a long sallow face between lank grey hair
    slab(L, [T([-10, -3]), T([-9, -10]), T([-4, -14]), T([5, -14]), T([10, -10]), T([11, -3])], EB, 4, { front: true, back: false });
    L.poly([T([-3, -13]), T([4, -13]), T([1.4, -3]), T([-0.4, -3])], () => EB[2]);                                                            // the coat's opening
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) dot(L, T([0.5 + s * (6.6 - i * 2.2) - 1, -11.4 + i * 2.2]), GOD[i === 2 ? 4 : 3], 2, 2);   // the chain
    for (const s of [-1, 1]) ribbon(L, [T([c[0] + s * 4, -31]), T([c[0] + s * 5.6, -25]), T([c[0] + s * 4.8, -16])], [3, 3.4, 2.4], (ss) => (ss * s > 0 ? FD.bone[1] : FD.bone[2]));   // the hair
    slab(L, [T([c[0] - 5.5, -17]), T([c[0] + 5.5, -17]), T([c[0] + 4.5, -13.6]), T([c[0] - 4.5, -13.6])], PO, 3, { front: true });               // the ruff
    ball(L, ...T(c), 4.2, 5.6, S, { lo: 2, hi: 4 }); ball(L, ...T([c[0], -20.4]), 2.8, 3.2, S, { lo: 2, hi: 3 });                               // skull and long jaw
    const lk = p.look || 0, es = [-2.6, 1.4].map((ex) => T([c[0] + ex, -25.4]).map(rnd));
    for (const e of es) { dot(L, [e[0] - 1, e[1] - 1], S[1], 4, 1); dot(L, [e[0], e[1] + 1], S[2], 2, 1); dot(L, e, PO[5], 2, 1); dot(L, [e[0] + lk, e[1]], INK); }   // brow, bag, eye
    if (p.glow) for (const e of es) { dot(L, [e[0] - 1, e[1]], S[0], 4, 1); dot(L, [e[0], e[1] + 1], S[1], 2, 1); dot(L, e, GZ[3], 2, 1); dot(L, [e[0] + lk, e[1]], GZ[5]); }   // the sockets go dark and the eyes light
    dot(L, T([c[0] - 0.2, -24.4]), S[2], 1, 3);                                                                                              // the nose
    for (const s of [-1, 1]) dot(L, T([c[0] + s * 3 - 0.5, -22.4]), S[2], 1, 2);                                                             // hollow cheeks
    const m = T([c[0] - 0.3, -20.2]); if (p.gape) L.ellipse(m[0], m[1], 1.8, 0.8 + p.gape, () => INK); else L.rect(rnd(m[0] - 1), rnd(m[1]), 3, 1, S[1]);
  }, { sep: INK, sepAll: true });
  done(F); if (p.tear) { const a = T([-9, -36]), b = T([8, -8]); for (let t = 0; t <= 1; t += 0.02) { const x = lerp(a[0], b[0], t) + Math.sin(t * 20) * 1.4, y = lerp(a[1], b[1], t); F.img.px(rnd(x), rnd(y), INK); F.img.px(rnd(x) + 1, rnd(y), INK); } }
  if (p.split) shatter(F, ...T([0, -21]), 4, p.split, p.split * 2, 29); return F;
}

// ------------------------------------------------------------------------------------------------ Candelabrum
// A church candelabrum of black wrought iron that has got up and walks: three cast lion's claws on cabriole legs under a
// bell foot, a lathe-turned stem (a collar, a brass knop cast as a grotesque mask, a neck ring, a vase), two S-scrolled
// arms with volutes out to drip pans, and three candles. It stalks on its claws, one lifted at a time and set down
// ahead while the others hold the floor: each planted claw is drawn `adv` px further back each frame, so none slides,
// and each leg is two bones of fixed length bent at the knee (ikp), so the legs never stretch. The flames trail what it
// does. To die it rears, topples backward over its rear claw as one rigid thing (the claws turning with the legs),
// comes to rest on the flags, and its candles roll out across the floor. Drawn with the craft (_craft.mjs): every piece
// an outline about the stem's axis, modelled in iron or brass, the mask, claws and volutes hand-pixelled.
// p.feet ([[x, lift], ...] the three claws in floor space: near front, far, near back), p.lean (deg, + forward), p.lift,
// p.k (flicker), p.out (snuffed), p.dim (the flames flown), p.rekindle (small new flames), p.trail (the flames' lag),
// p.fall (death: deg about the rear claw), p.roll (0..1 the candles rolling out on the floor)
const CLAW = { near: ['.iii.', 'iggii', 'g.g.g'], up: ['.ii.', 'iggi', '.g.g'], farN: ['.ii.', 'iggi', 'g.g.'] };
// the knop's grotesque, looking forward into the light: the brow ridge, the nose and the near cheek catch it (h, H);
// the sockets, the snarl and the back of the head stay in the brass's shade (s), the eyes take the candle light (g).
// Every dark feature is two pixels or more, so the speck pass keeps it
const MASK = ['hHHh.', 'ssHss', 'sgHg.', 'hhh..', 'ssss.', 'shh..'];
const LEG = [7.4, 7.6];   // thigh and shin of every cabriole leg: fixed, the knee bends instead
function candelabrum(p) {
  const F = new Frame(140, 84, 92, 76), T = (q) => F.P(q), lift = p.lift || 0, k = p.k || 0, fall = p.fall || 0, feet = p.feet || [[8, 0], [1, 0], [-8, 0]];
  const ang = fall || p.lean || 0, piv = fall ? [-8, 0] : [0, 0];
  const body = (q) => R2([q[0], q[1] - lift], piv, ang);   // a point of the candelabrum in floor space
  // falling, it is one rigid thing: rest it on the flags (nothing sinks under y = 0)
  let dy = 0;
  if (fall) { for (const q of [[8, 0], [-8, 0], [1, 0], [-4.6, -12.4], [4.6, -12.4], [-3.8, -29], [3.8, -29], [-11.4, -53.5], [11.4, -53.5], [0, -47], [-8.8, -54], [8.8, -54]]) dy = Math.max(dy, body(q)[1]); }
  const W = (q) => { const b = body(q); return T([b[0], b[1] - dy]); }, Wf = (q) => T([q[0], q[1] - dy]);
  // a cabriole leg: hip under the bell foot, knee out, the ankle turned in, the claw out on the floor (or curled up)
  const leg = (L, foot, far, sx) => {
    const hip = W([sx * 2.4, -13.6]), claw = fall ? W([foot[0], -foot[1]]) : Wf([foot[0], -foot[1]]), ank = [claw[0] - sx * 0.8, claw[1] - 2.6];
    const r = ikp(hip, ank, LEG[0], LEG[1] - 2.6, sx > 0 ? -1 : 1), kn = r.mid;   // the knee out over the claw
    const m = shape(L, taper([[...hip, 1.3], [...kn, 1.15], [...ank, 0.85], [claw[0], claw[1] - 1.1, 1.0]]), false);
    model(L, m, IR, { lo: far ? 1 : 2, hi: far ? 3 : 5, depth: 0.5, blur: 0, rim: 1 });
    const flip = sx < 0, g = far ? CLAW.farN : foot[1] > 0.5 && !fall ? CLAW.up : CLAW.near;
    stamp(L, g, { i: IR[far ? 3 : 5], g: IR[far ? 2 : 3] }, [claw[0], claw[1] - 1], [2, 1], { flip });
  };
  // the far claw behind everything; it reads against stone by a lit edge
  F.part((L) => leg(L, feet[1], true, 0.6));
  F.part((L) => {
    leg(L, feet[2], false, -1); leg(L, feet[0], false, 1);
    // the bell foot: an iron cup turned upside down, a bead round its lip
    const bell = shape(L, [[-4.8, -12.6], [-4.2, -14.6], [-2.6, -16.6], [-1.2, -17.6], [1.2, -17.6], [2.6, -16.6], [4.2, -14.6], [4.8, -12.6], [0, -12.0]].map(W));
    const rb = model(L, bell, IR, { lo: 1, hi: 4, depth: 0.85, rim: 1, blur: 0 });
    for (let x = -4; x <= 4; x += 2) { const q = W([x, -13.0]); if (bell.a(Math.round(q[0]), Math.round(q[1]))) L.px(Math.round(q[0]), Math.round(q[1]), IR[x > 0 ? 5 : 4]); }
    // the lathe-turned stem: a collar, a rod, a ring, the knop's neck, a ring, the rod, the vase, a ring under the arms
    const prof = [[-17.4, 1.5], [-18.4, 1.0], [-20.6, 0.9], [-21.4, 2.3], [-22.4, 2.3], [-23.2, 1.0], [-35.0, 1.0], [-35.8, 2.1], [-36.8, 2.1], [-37.6, 0.9], [-39.4, 0.9], [-40.6, 1.6], [-42.0, 2.8], [-43.6, 2.6], [-44.4, 1.6], [-45.0, 2.6], [-46.0, 2.6]];
    const stem = shape(L, [...prof.map(([y, w]) => [w, y]), ...prof.slice().reverse().map(([y, w]) => [-w, y])].map(W), false);
    model(L, stem, IR, { lo: 1, hi: 5, depth: 0.8, rim: 1, blur: 0 });
    // the knop: a cast brass egg with a grotesque mask turned toward him, a hard glint on its shoulder
    const knop = shape(L, [[0, -23.6], [2.8, -24.6], [3.9, -27.2], [3.9, -30.6], [2.8, -33.2], [0, -34.4], [-2.8, -33.2], [-3.9, -30.6], [-3.9, -27.2], [-2.8, -24.6]].map(W));
    const rk = model(L, knop, BR, { lo: 2, hi: 5, depth: 1, rim: 1, blur: 1, gamma: 0.75, amb: 0.3 });   // its front turned to the light, its back in shade
    const e = !p.out && !p.dim;
    // the mask turns with the knop a quarter at a time, its cells laid in the knop's own frame; fallen, it looks up
    // into the light and only its hollows show
    const pal = { h: BR[5], H: BR[6], s: BR[3], g: e ? GZ[4] : BR[3] }, qt = Math.abs(ang) > 45 ? Math.sign(ang) : 0, fa = W([0.6, -31.6]).map(Math.round);
    MASK.forEach((row, j) => [...row].forEach((ch, i) => {
      if (ch === '.' || (qt && (ch === 'h' || ch === 'H'))) return; const dx = i - 2, d = qt < 0 ? [j, -dx] : qt > 0 ? [-j, dx] : [dx, j], X = fa[0] + d[0], Y = fa[1] + d[1];
      if (knop.a(X, Y)) L.px(X, Y, pal[ch]);
    }));
    if (rk.peak) stamp(L, ['ww', 'w.'], { w: BR[6] }, rk.peak, [0, 0], { only: (x, y) => knop.a(x, y) });
    // the two S-scrolled arms out to the drip pans, a volute curled in at each
    for (const sd of [-1, 1]) {
      const arm = shape(L, taper([[0, -45.4, 1.2], [sd * 3.2, -45.0, 1.2], [sd * 5.6, -46.2, 1.15], [sd * 7.6, -48.6, 1.1], [sd * 8.6, -51.4, 1.0], [sd * 8.8, -53.6, 1.1]], 3).map(W), false);
      model(L, arm, IR, { lo: 2, hi: 5, depth: 0.5, blur: 0, rim: 1 });
      stamp(L, ['.ii.', 'i..i', 'i.d.', '.i..'], { i: IR[4], d: IR[2] }, W([sd * 4.6, -42.4]), [1, 1], { flip: sd < 0 });
    }
    // the drip pans, bronze, lit along the rim, the old wax run over their lips
    for (const [j, x] of [-8.8, 0, 8.8].entries()) {
      const y = x ? -54 : -47.4, pan = shape(L, [[x - 3.0, y - 0.4], [x + 3.0, y - 0.4], [x + 2.2, y + 1.4], [x - 2.2, y + 1.4]].map(W), false);
      model(L, pan, BR, { lo: 2, hi: 5, depth: 0.4, blur: 0, rim: 1 });
      const d = W([x + (j === 1 ? -1.6 : 1.8), y + 1.2]); for (let i = 0; i < 2 + (j & 1); i++) L.px(Math.round(d[0]), Math.round(d[1]) + i, WX[i ? 1 : 2]);
    }
    despeckle(L, { keep: (c) => c === GZ[4] || c === WX[2] || c === WX[1] || c === BR[6] });
  }, { sep: INK });
  // the candles: in their pans while it stands; flying from them as it falls; rolled out over the flags at the end
  F.part((L) => {
    for (const [i, x] of [-8.8, 0, 8.8].entries()) {
      const y = x ? -54 : -47.4, h = x ? 5 : 7;
      if (p.roll) {   // out of the pans: rolled across the floor past the fallen arms, lying apart, the wicks dark
        const ends = [-8.8, 0, 8.8].map((xx) => W([xx, xx ? -54 : -47.4])[0]), rx = Math.round(Math.min(...ends) - 5 - [0, 9, 17][i] - p.roll * [2, 4, 6][i]), ry = Math.round(Wf([0, -1.5])[1]);
        L.rect(rx, ry, h, 2, WX[1]); L.rect(rx, ry, h - 1, 1, WX[2]); L.px(rx - 1, ry, IR[1]);
        continue;
      }
      const c = W([x, y]); if (fall) { const a = W([x, y - h]), q = [c, a]; for (let t = 0; t <= 1.001; t += 1 / h) { const z = [Math.round(lerp(q[0][0], q[1][0], t)), Math.round(lerp(q[0][1], q[1][1], t))]; L.px(z[0], z[1], WX[1]); L.px(z[0] + 1, z[1], WX[2]); } continue; }
      L.rect(Math.round(c[0] - 1), Math.round(c[1] - h), 3, h, WX[1]); L.rect(Math.round(c[0]), Math.round(c[1] - h), 1, h - 1, WX[2]);
      const out = p.out || p.dim;
      if (!out) flame(L, [c[0] + 0.5, c[1] - h], p.rekindle ? 3 : 6, p.rekindle ? 2 : 3.4, k + i * 0.33, FL, -(ang * 0.05) - (p.trail || 0));
      else { L.px(Math.round(c[0]), Math.round(c[1] - h - 1), IR[1]); if (p.dim) L.px(Math.round(c[0]), Math.round(c[1] - h - 2), IR[2]); }
    }
  });
  done(F, { selout: false }); return F;
}

// ------------------------------------------------------------------------------------------------ Longcase Clock
// a grandfather clock: plinth, trunk with a glass door on its pendulum, a hood with a white dial whose hands scowl.
// p.door (0..1 open), p.pa (the pendulum's swing, degrees forward of hanging; it comes out when the door is open),
// p.tilt (the hop), p.lift, p.split
function clock(p) {
  const F = new Frame(96, 88, 40, 80), T = (q) => F.P(q), tl = p.tilt || 0, piv = [tl > 0 ? -8 : 8, 0], X = (q) => T(R2([q[0], q[1] - (p.lift || 0)], piv, -tl)), W = WD, pv = [0, -46];
  const pend = (L) => { const u = rot([0, 1], -(p.pa || 0)), a = X(pv), b = add(a, rot(u, -tl), p.door > 0.5 ? 34 : 22); bar(L, a, b, 1.4, BR, 4); ball(L, b[0], b[1], 4, 4, BR, { lo: 2 }); if (p.door > 0.5) { const n = perp(rot(u, -tl)); L.poly([add(b, n, -5), add(add(b, n, -3), rot(u, -tl), 4), add(add(b, n, 3), rot(u, -tl), 4), add(b, n, 5)], () => ST[3]); } };
  F.part((L) => {
    slab(L, [X([-9, -12]), X([9, -12]), X([9, 0]), X([-9, 0])], W, 2, { front: true });
    slab(L, [X([-6.5, -46]), X([6.5, -46]), X([6.5, -12]), X([-6.5, -12])], W, 3, { front: true });
    L.poly([X([-4.5, -42]), X([4.5, -42]), X([4.5, -16]), X([-4.5, -16])], () => INK);
  }, { sep: INK, sepAll: true });
  F.part(pend);
  F.part((L) => {
    if ((p.door || 0) < 0.5) L.poly([X([-4.5, -42]), X([4.5, -42]), X([4.5, -16]), X([-4.5, -16])], (x, y) => ((x + y) % 5 === 0 ? GL[4] : 0));
    else slab(L, [X([6.5, -42]), X([11, -40]), X([11, -18]), X([6.5, -16])], W, 4);
    slab(L, [X([-9, -62]), X([9, -62]), X([9, -46]), X([-9, -46])], W, 3, { front: true }); L.poly([X([-10, -62]), X([10, -62]), X([6, -67]), X([0, -69]), X([-6, -67])], () => W[4]);
    const c = X([0, -54]); L.ellipse(c[0], c[1], 6, 6, (x, y, u, v) => (u * u + v * v > 0.8 ? GO[3] : PO[4]));
    for (let i = 0; i < 12; i++) { const q = add(c, rot([0, -4.4], i * 30)); if (i % 3 === 0) dot(L, q, INK); }
    L.line(rnd(c[0] - 3.4), rnd(c[1] - 2.6), rnd(c[0] - 0.6), rnd(c[1] - 1), INK); L.line(rnd(c[0] + 3.4), rnd(c[1] - 2.6), rnd(c[0] + 0.6), rnd(c[1] - 1), INK);   // hands at ten to two: a scowl
    eyes(L, [c[0] - 2.2, c[1] + 0.6], [c[0] + 2.2, c[1] + 0.6], p.glow ?? 1);
  }, { sep: INK, sepAll: true });
  done(F); if (p.split) shatter(F, ...X([0, -36]), 6, p.split, p.split * 1.3, 31); return F;
}

// ------------------------------------------------------------------------------------------------ Cheval Glass
// a tall oval mirror swung between two posts; a pale face in the glass. p.cr (cracks, alight), p.empty (the glass
// gone: shards flown), p.bob, p.split
function mirror(p) {
  const F = new Frame(56, 72, 28, 66), T = (q) => F.P(q), b = p.bob || 0, c = [0, -36 + b];
  F.part((L) => {
    for (const x of [-11, 11]) { bar(L, T([x, -2]), T([x, -50]), 2.6, WD, 3); ribbon(L, [T([x - 4, 0]), T([x, -3]), T([x + 4, 0])], [2, 2.6, 2], () => WD[2]); ball(L, ...T([x, -51]), 1.8, 1.8, GO, { lo: 2 }); }
    L.ellipse(...T(c), 9.4, 15, (x, y, u, v) => (u * u + v * v > 0.8 ? (v < 0 ? GO[4] : GO[2]) : 0)); dot(L, T([0, c[1] - 15.6]), GO[4], 1, 2);
    if (!p.empty) {
      L.ellipse(...T(c), 7.8, 13.4, (x, y, u, v) => { const d = u + v * 0.4; return d < -0.55 && d > -0.75 ? GL[5] : (u * u + v * v < 0.35 && bayer(x, y) < 0.55 - (u * u + v * v)) ? PO[3] : v < 0 ? GL[3] : GL[2]; });
      const e = T([c[0] + 1, c[1] - 2]); dot(L, [e[0] - 2, e[1]], INK); dot(L, [e[0] + 2, e[1]], INK); L.rect(rnd(e[0] - 1), rnd(e[1] + 3), 2, 2, INK);
      if (p.cr) { const o = T(c); for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3; let x = o[0], y = o[1]; for (let s = 0; s < 4 + p.cr * 4; s++) { x += Math.cos(a + Math.sin(s + i) * 0.3); y += Math.sin(a + Math.sin(s + i) * 0.3) * 1.6; F.img; L.px(rnd(x), rnd(y), p.cr > 1 ? PO[5] : GL[0]); } } }
    } else L.ellipse(...T(c), 7.8, 13.4, () => INK);
  }, { sep: INK, sepAll: true });
  done(F); if (p.split) shatter(F, ...T(c), 6, p.split, p.split * 1.4, 33); return F;
}

// ------------------------------------------------------------------------------------------------ Creeping Rug
// a long red rug with a gilt border and fringes, lying in folds that run along it; it rears its end up like a hood and
// comes down over you. p.ph (the folds' phase), p.rear (0..1), p.flat, p.split
function rug(p) {
  const F = new Frame(88, 64, 44, 58), T = (q) => F.P(q), ph = p.ph || 0, re = p.rear || 0, n = 14, pts = [], ws = [];
  for (let i = 0; i <= n; i++) { const t = i / n, x = -20 + t * 38; let y = -1.5 - Math.max(0, Math.sin(t * 9 - ph * 6.28)) * (p.flat ? 0.4 : 3) * (1 - t * 0.3);
    let q = [x, y]; if (re > 0 && t > 0.45) { const s = (t - 0.45) / 0.55, a = s * re * 200; q = add([x - (t - 0.45) * 38 + 0, -1.5], rot([1, 0], -Math.min(a, 160)), (t - 0.45) * 38 * (1 - re * 0.2)); q = [q[0] - re * 6 * s, q[1]]; }
    pts.push(T(q)); ws.push(3.2); }
  F.part((L) => {
    for (const end of [0, n]) { const a = pts[end], u = unit(pts[end === 0 ? 1 : n - 1], a); for (let j = -1; j <= 1; j++) { const b = add(add(a, perp(u), j * 1.2), u, 2.6); L.line(rnd(a[0] + perp(u)[0] * j), rnd(a[1] + perp(u)[1] * j), rnd(b[0]), rnd(b[1]), PA[3]); } }
    ribbon(L, pts, ws, (s, u, x, y, nx, ny) => { const k = u % 9; if (u < 2.5 || u > 36) return GO[s > 0 ? 2 : 3]; if (Math.abs(s) > 0.62) return GO[3]; return k < 1 ? GO[4] : k < 4.5 ? CP[ny < -0.3 ? 4 : 3] : CP[ny < -0.3 ? 3 : 2]; });
    if (re > 0.3) { const e = pts[n - 2]; eyes(L, add(e, [-1, 1]), add(e, [2, 1])); }
  }, { sep: INK, sepAll: true });
  done(F); if (p.split) { shatter(F, ...T([0, -4]), 5, p.split, p.split, 35); dissolve(F.img, Math.min(0.8, p.split / 12), 2, 7); } return F;
}

// ------------------------------------------------------------------------------------------------ Weapon Rack
// an oak rack of spears and a halberd, its crossbar knotted into a glaring face; it lifts a spear out (lift: which)
// and hurls it. p.tilt (the shuffle), p.lift (0 none, 1.. the spear risen), p.n (spears left), p.split
function rack(p) {
  const F = new Frame(64, 80, 32, 72), T = (q) => F.P(q), tl = p.tilt || 0, piv = [tl > 0 ? -10 : 10, 0], X = (q) => T(R2(q, piv, -tl)), n = p.n ?? 3, lf = p.lift || 0;
  const spear = (L, x, up, back) => { const a = X([x, -4 - up]), b = X([x + (back || 0), -52 - up]); bar(L, a, b, 1.8, WD, 2); ribbon(L, [b, X([x + (back || 0) + 0.3, -60 - up])], [3.2, 0.6], (s) => (s < 0 ? ST[4] : ST[2]), { flat: true }); };
  F.part((L) => { bar(L, X([-12, 0]), X([-12, -46]), 3, WD, 2); bar(L, X([12, 0]), X([12, -46]), 3, WD, 2); });
  F.part((L) => { // the halberd at the back, then the spears that remain (the one lifted rides high)
    bar(L, X([-8, -3]), X([-8, -60]), 1.8, WD, 2); ribbon(L, [X([-8, -58]), X([-3, -55]), X([-3, -50]), X([-8, -51])], [3, 3.4, 2, 1], (s) => ST[s < 0 ? 4 : 2]); ribbon(L, [X([-8, -60]), X([-8, -66])], [2.6, 0.6], () => ST[4], { flat: true });
    for (let i = 0; i < n; i++) { const x = -3 + i * 4.5, top = i === n - 1 && lf; spear(L, x, top ? lf * 6 : 0, top ? lf * -2 : 0); }
  }, { sep: INK });
  F.part((L) => {
    slab(L, [X([-15, -44]), X([15, -44]), X([15, -38]), X([-15, -38])], WD, 3, { front: true }); slab(L, [X([-15, -14]), X([15, -14]), X([15, -10]), X([-15, -10])], WD, 3, { front: true });
    eyes(L, X([3, -41.4]), X([8, -41.4])); L.line(rnd(X([2, -43])[0]), rnd(X([2, -43])[1]), rnd(X([5, -42])[0]), rnd(X([5, -42])[1]), WD[0]); L.line(rnd(X([9, -43])[0]), rnd(X([9, -43])[1]), rnd(X([6.4, -42])[0]), rnd(X([6.4, -42])[1]), WD[0]);
    for (const x of [-12, 12]) { const f = X([x, 0]); L.rect(rnd(f[0] - 3), rnd(f[1] - 2), 7, 2, WD[1]); }
  }, { sep: INK, sepAll: true });
  done(F); if (p.split) shatter(F, ...X([0, -30]), 6, p.split, p.split * 1.3, 37); return F;
}

// ------------------------------------------------------------------------------------------------ Eagle Lectern
// a brass eagle on a pillar, the great book open on its back between its wings; it hops on its foot. It throws back
// its head and spreads its wings and the pages fly; close, it pecks. p.wing (spread), p.head (deg, + back), p.peck,
// p.tilt, p.lift, p.split
function lectern(p) {
  const F = new Frame(72, 80, 36, 72), T = (q) => F.P(q), tl = p.tilt || 0, X = (q) => T(R2([q[0], q[1] - (p.lift || 0)], [0, 0], -tl)), B = BR, wg = p.wing || 0, pk = p.peck || 0;
  F.part((L) => { // the far wing
    const s = X([-2, -42]); ribbon(L, [s, X([-8 - wg * 4, -48 - wg * 8]), X([-14 - wg * 6, -46 - wg * 12])], [5, 4, 1.4], (ss) => B[ss > 0 ? 2 : 1]);
  });
  F.part((L) => {
    ribbon(L, [X([-8, 0]), X([0, -3]), X([8, 0])], [2.4, 3.4, 2.4], () => B[3]); bar(L, X([0, -2]), X([0, -34]), 3.4, B, 3); ball(L, ...X([0, -18]), 3, 2.2, B, { lo: 2 });
    ball(L, ...X([1, -40]), 6, 5, B, { lo: 1 });                                                                                     // the body
    const nk = X([5, -43]), hd = add(nk, rot([3, -5], -(p.head || 0) + pk * 30), 1); ribbon(L, [X([3, -40]), nk, hd], [4, 3.4, 3], (s, u, x, y, nx, ny) => tone(B, lit(s, nx, ny) * 0.9 + 0.1));
    ball(L, hd[0], hd[1], 2.8, 2.6, B, { lo: 2 }); const bk = add(hd, rot([4.2, 1.4], -(p.head || 0) + pk * 30), 1); ribbon(L, [add(hd, rot([1.6, 0], -(p.head || 0) + pk * 30), 1), bk], [2.4, 0.6], () => GO[3]); dot(L, add(hd, [0.6, -0.8]), GZ[4]);
    const bo = X([-3, -47]); L.poly([[bo[0] - 7, bo[1] + 1], [bo[0], bo[1] - 1 - wg], [bo[0] + 7, bo[1] + 2], [bo[0] + 6, bo[1] + 3], [bo[0], bo[1] + 1], [bo[0] - 6, bo[1] + 2]], (x, y) => PA[((x >> 1) + y) % 4 === 0 ? 3 : 4]);   // the book
    L.rect(rnd(bo[0] - 7), rnd(bo[1] + 2), 14, 1, FD.hood[3]);
  }, { sep: INK, sepAll: true });
  F.part((L) => { const s = X([0, -41]); ribbon(L, [s, X([-6 - wg * 3, -44 - wg * 9]), X([-13 - wg * 5, -40 - wg * 14])], [5.4, 4.4, 1.4], (ss, u) => B[ss > 0.3 ? 4 : (u | 0) % 4 === 0 ? 2 : 3]); }, { sep: INK });
  done(F); if (p.split) shatter(F, ...X([0, -30]), 5, p.split, p.split * 1.3, 39); return F;
}

// ------------------------------------------------------------------------------------------------ Chandelier
// an iron ring of candles; hanging, its arms curl up round its hub; dropped, the arms become legs and it scuttles,
// candles burning at its knees. p.legs (0 hanging .. 1 a spider), p.step, p.rear (front legs up), p.k, p.out, p.split
function chandelier(p) {
  const F = new Frame(80, 72, 40, 64), T = (q) => F.P(q), lg = p.legs || 0, k = p.k || 0, st = p.step || 0, re = p.rear || 0, hub = [0, lg ? -16 - re * 4 : -10];
  const arm = (L, sx, far, i) => {
    const h = T(hub), s0 = sx > 0 ? 1 : -1, ph = (i & 1 ? st : -st);
    const kn = lg ? T([hub[0] + sx * 0.8 + ph, hub[1] - 6 - (s0 > 0 ? re * 10 : 0)]) : T([sx * 0.9, -4]), ft = lg ? T([sx * 1.3 + ph * 1.6, s0 > 0 && re ? -16 * re : -(Math.abs(ph) > 1 ? 2 : 0)]) : T([sx * 1.1, -16]);
    ribbon(L, [h, kn, ft], [2.4, 2, 1.6], (s) => IR[far ? 1 : s < 0 ? 4 : 2]);
    return lg ? kn : ft;
  };
  if (!lg) F.part((L) => { for (let y = -14; y > -64; y -= 3) dot(L, T([0, y]), IR[(y / 3) & 1 ? 3 : 2], 1, 2); });
  const cs = [];
  F.part((L) => { cs.push(arm(L, -9, true, 1)); cs.push(arm(L, 9, true, 2)); });
  F.part((L) => { ball(L, ...T(hub), 4, 3.4, IR, { lo: 1 }); eyes(L, T([hub[0] + 1, hub[1] - 0.6]), T([hub[0] + 3.4, hub[1] - 0.6]), !p.out); dot(L, T([hub[0], hub[1] + 3.6]), IR[3], 1, 2); }, { sep: INK, sepAll: true });
  F.part((L) => { cs.push(arm(L, -14, false, 3)); cs.push(arm(L, 14, false, 4)); }, { sep: INK });
  F.part((L) => { cs.forEach((c, i) => { L.rect(rnd(c[0] - 2), rnd(c[1]), 5, 1, IR[4]); candle(L, c, k + i * 0.25, p.out, 4); }); });
  done(F, { selout: false }); if (p.split) shatter(F, ...T(hub), 5, p.split, p.split * 1.4, 41); return F;
}

// ------------------------------------------------------------------------------------------------ the kinds
const four = (f) => [0, 1, 2, 3].map(f);
const KINDS = {
  chestmimic: { name: 'Chest Mimic', draw: chest, anims() {
    const A = {};
    A.sleep = { loop: true, frames: [kf(60, {})] };
    // it wakes: the lid lifts a crack on eyes, then yawns wide on its teeth and tongue
    A.wake = { frames: [kf(6, { lid: 6, eyes: 1 }), kf(10, { lid: 8, eyes: 1 }), kf(4, { lid: 40, eyes: 1, tongue: 2 }), kf(6, { lid: 60, eyes: 1, tongue: 3, tilt: -6 }), kf(6, { lid: 20, eyes: 1, tongue: 1 })] };
    A.idle = { loop: true, frames: [kf(12, { lid: 14, eyes: 1, tongue: 1 }), kf(12, { lid: 20, eyes: 1, tongue: 2 })] };
    A.walk = { loop: true, frames: [kf(4, { lid: 10, eyes: 1, tilt: -6 }), kf(4, { lid: 30, eyes: 1, tongue: 2, tilt: 8, lift: 6 }, { adv: 6 }), kf(4, { lid: 24, eyes: 1, tongue: 2, tilt: 4, lift: 8 }, { adv: 6 }), kf(4, { lid: 6, eyes: 1, tilt: -4, lift: 2 }, { adv: 2 })] };
    // a gape (the tell), the lunge, the slam
    A.bite = { hit: [3, 4], box: [4, -26, 24, 26], frames: [kf(6, { lid: 50, eyes: 1, tongue: 3, tilt: -10 }), kf(10, { lid: 80, eyes: 1, tongue: 4, tilt: -14 }), kf(3, { lid: 80, eyes: 1, tongue: 2, tilt: 12, lift: 4 }, { adv: 8 }), kf(2, { lid: 4, eyes: 1, tilt: 16, lift: 2 }, { adv: 4 }), kf(4, { lid: 0, eyes: 1, tilt: 6 }), kf(10, { lid: 10, eyes: 1, tilt: 0 })] };
    A.hurt = { frames: [kf(3, { lid: 50, eyes: 1, tongue: 3, tilt: -12 }), kf(6, { lid: 20, eyes: 1, tilt: -4 })] };
    A.death = { blink: 24, frames: [kf(4, { lid: 90, tongue: 4, tilt: -16 }), kf(5, { off: 1, tongue: 2, tilt: -8 }), kf(4, { off: 1, split: 3 }), kf(26, { off: 1, split: 8 })] };
    return A; } },
  folio: { name: 'Flying Folio', draw: folio, anims() {
    const A = {}, beat = [70, 40, 16, 40];
    A.idle = { loop: true, frames: beat.map((wa, i) => kf(4, { wa, wv: i & 1 })) }; A.walk = { loop: true, frames: beat.map((wa, i) => kf(3, { wa, wv: i & 1 })) };
    // it spreads flat open (the tell) and snaps shut on you
    A.snap = { hit: [2, 3], box: [-6, -24, 20, 20], frames: [kf(6, { wa: 90 }), kf(10, { wa: 110 }), kf(3, { wa: 20 }), kf(4, { wa: 6 }), kf(8, { wa: 30 })] };
    A.hurt = { frames: [kf(3, { wa: 120 }), kf(6, { wa: 50 })] };
    A.death = { blink: 20, frames: [kf(4, { wa: 130 }), kf(4, { wa: 130, loose: 3 }), kf(5, { wa: 130, loose: 7 }), kf(20, { wa: 130, loose: 12 })] };
    return A; } },
  chair: { name: 'Haunted Chair', draw: chair, anims() {
    const A = {};
    A.idle = { loop: true, frames: [kf(30, {}), kf(4, { glow: 0 }), kf(12, {})] };
    A.walk = { loop: true, frames: four((i) => kf(5, { legs: [3, 0, -3, 0][i], lift: i & 1 ? 1 : 0 }, { adv: 3 })) };
    // up on its back legs, front legs pawing (the tell), and down: the stamp
    A.buck = { hit: [3, 4], box: [2, -30, 22, 30], frames: [kf(6, { tilt: 12, legs: 2 }), kf(12, { tilt: 26, legs: -3 }), kf(4, { tilt: 30, legs: 3 }), kf(2, { tilt: -4 }, { adv: 6 }), kf(4, { tilt: -10 }, { adv: 2 }), kf(10, { tilt: -2 })] };
    A.hurt = { frames: [kf(3, { tilt: 14 }), kf(6, { tilt: -4 })] };
    A.death = { blink: 24, frames: [kf(4, { tilt: 20 }), kf(5, { tilt: 40 }), kf(4, { tilt: 40, split: 3 }), kf(26, { tilt: 40, split: 8 })] };
    return A; } },
  armoire: { name: 'Armoire', draw: armoire, anims() {
    const A = {};
    A.idle = { loop: true, frames: [kf(30, {}), kf(6, { open: 0.15 }), kf(10, {})] };
    A.walk = { loop: true, frames: four((i) => kf(8, { tilt: [3, 0, -3, 0][i], lift: i & 1 ? 0 : 1 }, { adv: 2 })) };
    // the doors fly open on the dark (the tell) and the hangers come out of it spinning
    A.hurl = { fire: 3, at: [2, -36], frames: [kf(6, { open: 0.3 }), kf(10, { open: 0.7 }), kf(6, { open: 1 }), kf(4, { open: 1, tilt: -2 }), kf(14, { open: 1 }), kf(4, { open: 0.4 }), kf(6, {})] };
    A.hurt = { frames: [kf(3, { open: 0.4, tilt: 3 }), kf(6, { tilt: -2 })] };
    A.death = { blink: 24, frames: [kf(4, { open: 1, tilt: 4 }), kf(6, { open: 1, tilt: 12 }), kf(4, { open: 1, tilt: 12, split: 3 }), kf(28, { open: 1, tilt: 12, split: 8 })] };
    return A; } },
  portrait: { name: 'Portrait of a Lord', draw: portrait, anims() {
    const A = {};
    A.idle = { loop: true, frames: [kf(30, { look: 1 }), kf(20, { look: 0 }), kf(30, { look: 1 })] };
    A.walk = { loop: true, frames: [kf(10, { look: 1 })] };
    // the painted mouth works and opens (the tell) and the paint flies
    A.spit = { fire: 3, at: [1, -21], frames: [kf(6, { look: 1, gape: 0.6 }), kf(12, { look: 1, gape: 1.4 }), kf(4, { look: 1, gape: 0.4, glow: 1 }), kf(4, { look: 1, gape: 2.4, glow: 1 }), kf(12, { look: 1, gape: 1 })] };
    A.hurt = { frames: [kf(3, { wry: 2, gape: 1 }), kf(4, { wry: -2, gape: 1 }), kf(4, { wry: 1 })] };
    A.death = { blink: 24, frames: [kf(4, { wry: 2, gape: 2.4 }), kf(6, { gape: 2.4, tear: 1 }), kf(4, { gape: 2.4, tear: 1, split: 3 }), kf(26, { gape: 2.4, tear: 1, split: 8 })] };
    return A; } },
  candelabrum: { name: 'Walking Candelabrum', draw: candelabrum, anims() {
    const A = {}, rest = [[8, 0], [1, 0], [-8, 0]];
    A.idle = { loop: true, frames: four((i) => kf(5, { k: i / 4, feet: rest, lean: [0, 1, 0, -1][i] })) };
    // it stalks: one claw at a time lifts and comes down ahead; the planted ones are drawn 3 px further back each frame
    // (its root motion), so they hold the floor; the stem rocks forward over the claws that bear it
    const claw = (b, ph, i) => { const kk = (i - ph + 4) % 4; return kk === 0 ? [b, 3] : [b + 3 * (2 - kk), 0]; };
    A.walk = { loop: true, frames: four((i) => kf(6, { k: i / 4, feet: [claw(8, 0, i), claw(1, 1, i), claw(-8, 2, i)], lean: [-2, 0, 3, 0][i], lift: [1, 0, 1, 0][i], trail: 0.3 }, { adv: 3 })) };
    // it rears back on its rear claw, flames leaning (the tell), and whips forward: all three flames fly off its candles;
    // then they catch again, small
    A.fling = { fire: 3, at: [10, -54], frames: [kf(6, { k: 0, feet: [[8, 1], [1, 0], [-8, 0]], lean: -8 }), kf(12, { k: 0.3, feet: [[8, 2], [1, 0], [-8, 0]], lean: -18, trail: -0.5 }), kf(3, { k: 0.6, feet: rest, lean: 4, trail: 0.6 }), kf(3, { k: 0.8, feet: [[8, 0], [1, 0], [-8, 1]], lean: 16, dim: 1 }), kf(12, { k: 0.2, feet: rest, lean: 6, dim: 1 }), kf(6, { k: 0.5, feet: rest, rekindle: 1 })] };
    A.hurt = { frames: [kf(3, { k: 0.4, feet: [[8, 1], [1, 0], [-8, 0]], lean: -10, trail: -0.4 }), kf(6, { k: 0.25, feet: rest, lean: 1 })] };   // it settles back into its idle
    // it rears, topples back over its rear claw, rests on the flags, and its candles roll out
    A.death = { blink: 24, frames: [kf(4, { k: 0.2, feet: [[8, 2], [1, 0], [-8, 0]], lean: -10 }), kf(4, { k: 0.5, feet: rest, fall: -30, out: 1 }), kf(4, { out: 1, feet: rest, fall: -60 }), kf(28, { out: 1, feet: rest, fall: -84, roll: 1 })] };
    return A; } },
  caseclock: { name: 'Longcase Clock', draw: clock, anims() {
    const A = {};
    A.idle = { loop: true, frames: four((i) => kf(8, { pa: [8, 0, -8, 0][i] })) };
    A.walk = { loop: true, frames: four((i) => kf(6, { pa: [8, 0, -8, 0][i], tilt: [3, 0, -3, 0][i], lift: i & 1 ? 0 : 2 }, { adv: 3 })) };
    // its door swings open and the pendulum draws far back (the tell), then sweeps out through the space before it
    A.swing = { hit: [3, 4], box: [4, -44, 34, 40], frames: [kf(6, { door: 1, pa: -20 }), kf(12, { door: 1, pa: -50 }), kf(3, { door: 1, pa: -60 }), kf(3, { door: 1, pa: 40 }), kf(3, { door: 1, pa: 100 }), kf(10, { door: 1, pa: 70 }), kf(6, { door: 1, pa: 20 }), kf(6, { pa: 0 })] };
    A.hurt = { frames: [kf(3, { tilt: 4, pa: 20, glow: 0 }), kf(6, { tilt: -2, pa: -10 })] };
    A.death = { blink: 24, frames: [kf(4, { door: 1, pa: 60, tilt: 6 }), kf(5, { door: 1, pa: 90, tilt: 14 }), kf(4, { door: 1, pa: 90, tilt: 14, split: 3 }), kf(28, { door: 1, pa: 90, tilt: 14, split: 8 })] };
    return A; } },
  mirror: { name: 'Cheval Glass', draw: mirror, anims() {
    const A = {};
    A.idle = { loop: true, frames: four((i) => kf(10, { bob: [0, -1, 0, 1][i] })) }; A.walk = { loop: true, frames: four((i) => kf(6, { bob: [0, -1, 0, 1][i] })) };
    // cracks run out across the glass and light (the tell); it bursts; the empty frame; the glass mends
    A.burst = { fire: 3, at: [2, -36], frames: [kf(6, { cr: 1 }), kf(10, { cr: 2 }), kf(6, { cr: 3 }), kf(3, { empty: 1 }), kf(20, { empty: 1 })] };
    A.mend = { frames: [kf(6, { empty: 1 }), kf(6, { cr: 3 }), kf(6, { cr: 1 }), kf(6, {})] };
    A.hurt = { frames: [kf(3, { cr: 1, bob: 1 }), kf(6, { bob: -1 })] };
    A.death = { blink: 24, frames: [kf(4, { cr: 3 }), kf(4, { cr: 3, split: 2 }), kf(4, { cr: 3, split: 6 }), kf(26, { empty: 1, split: 9 })] };
    return A; } },
  rug: { name: 'Creeping Rug', draw: rug, anims() {
    const A = {};
    A.idle = { loop: true, frames: [kf(40, { flat: 1 }), kf(10, { flat: 1, ph: 0.2 })] };
    A.walk = { loop: true, frames: four((i) => kf(5, { ph: i / 4 }, { adv: 2 })) };
    // its end rears up into a hood, eyes in the weave (the tell), and falls over you
    A.wrap = { hit: [3, 4], box: [2, -40, 30, 40], frames: [kf(6, { rear: 0.4 }), kf(10, { rear: 0.8 }), kf(6, { rear: 1 }), kf(3, { rear: 0.6, ph: 0.3 }, { adv: 4 }), kf(4, { rear: 0.2, ph: 0.5 }, { adv: 2 }), kf(10, { flat: 1 })] };
    A.hurt = { frames: [kf(3, { rear: 0.3, ph: 0.5 }), kf(6, { ph: 0.2 })] };
    A.death = { blink: 24, frames: [kf(4, { rear: 0.5 }), kf(4, { flat: 1, split: 2 }), kf(4, { flat: 1, split: 5 }), kf(26, { flat: 1, split: 9 })] };
    return A; } },
  weaponrack: { name: 'Weapon Rack', draw: rack, anims() {
    const A = {};
    A.idle = { loop: true, frames: [kf(30, {}), kf(10, { lift: 0.3 })] };
    A.walk = { loop: true, frames: four((i) => kf(7, { tilt: [3, 0, -3, 0][i] }, { adv: 2 })) };
    // a spear rises out of the rack (the tell) and flies
    A.hurl = { fire: 3, at: [10, -56], frames: [kf(6, { lift: 1 }), kf(10, { lift: 2, tilt: -3 }), kf(4, { lift: 3, tilt: -5 }), kf(3, { n: 2, tilt: 6 }), kf(14, { n: 2, tilt: 2 }), kf(6, { n: 3 })] };
    A.hurt = { frames: [kf(3, { tilt: -5, lift: 1 }), kf(6, { tilt: 3 })] };
    A.death = { blink: 24, frames: [kf(4, { tilt: -6 }), kf(5, { tilt: 10, n: 1 }), kf(4, { tilt: 10, n: 1, split: 3 }), kf(26, { tilt: 10, n: 1, split: 8 })] };
    return A; } },
  lectern: { name: 'Eagle Lectern', draw: lectern, anims() {
    const A = {};
    A.idle = { loop: true, frames: [kf(30, {}), kf(6, { head: -10 }), kf(20, {})] };
    A.walk = { loop: true, frames: four((i) => kf(6, { lift: [0, 3, 4, 1][i], tilt: [-4, 2, 4, 0][i], wing: i === 2 ? 0.3 : 0 }, { adv: i ? 3 : 0 })) };
    // the eagle throws back its head and spreads its wings (the tell); the pages fly from the book
    A.preach = { fire: 3, at: [-2, -52], frames: [kf(6, { head: 20, wing: 0.4 }), kf(12, { head: 40, wing: 1 }), kf(4, { head: 46, wing: 1.2 }), kf(4, { head: -10, wing: 0.6 }), kf(14, { head: 0, wing: 0.2 })] };
    // close by it cocks its head and stabs down with the beak
    A.peck = { hit: [2, 3], box: [4, -50, 18, 20], frames: [kf(6, { head: 30 }), kf(8, { head: 40, tilt: -4 }), kf(3, { peck: 1, tilt: 8 }), kf(4, { peck: 1.4, tilt: 10 }), kf(8, { peck: 0.4 })] };
    A.hurt = { frames: [kf(3, { head: 40, wing: 0.6 }), kf(6, {})] };
    A.death = { blink: 24, frames: [kf(4, { head: 50, wing: 1 }), kf(5, { head: 50, wing: 1, tilt: 20 }), kf(4, { head: 50, wing: 1, tilt: 20, split: 3 }), kf(26, { head: 50, wing: 1, tilt: 20, split: 8 })] };
    return A; } },
  chandelier: { name: 'Chandelier', draw: chandelier, anims() {
    const A = {};
    A.hang = { loop: true, frames: four((i) => kf(5, { k: i / 4 })) };
    A.drop = { frames: [kf(4, { k: 0.2, legs: 0 }), kf(4, { k: 0.5, legs: 1, rear: 0.6 })] };
    A.idle = { loop: true, frames: four((i) => kf(5, { k: i / 4, legs: 1 })) };
    A.walk = { loop: true, frames: four((i) => kf(4, { k: i / 4, legs: 1, step: [2, 0, -2, 0][i] }, { adv: 3 })) };
    // the front legs rise, candles flaring (the tell), and stab down
    A.lunge = { hit: [3, 4], box: [4, -30, 24, 30], frames: [kf(6, { k: 0, legs: 1, rear: 0.5 }), kf(10, { k: 0.3, legs: 1, rear: 1 }), kf(3, { k: 0.6, legs: 1, rear: 1 }), kf(3, { k: 0.8, legs: 1, rear: 0, step: 3 }, { adv: 6 }), kf(4, { k: 0.1, legs: 1, step: 2 }), kf(8, { k: 0.4, legs: 1 })] };
    A.hurt = { frames: [kf(3, { k: 0.2, legs: 1, rear: 0.6 }), kf(6, { k: 0.6, legs: 1 })] };
    A.death = { blink: 24, frames: [kf(4, { k: 0.3, legs: 1, rear: 1 }), kf(5, { legs: 1, out: 1 }), kf(4, { legs: 1, out: 1, split: 3 }), kf(26, { legs: 1, out: 1, split: 8 })] };
    return A; } },
};

// ------------------------------------------------------------------------------------------------ bake
export const CRAFTED = ['candelabrum'];
const NAMES = { candelabrum: 19 };   // the frame names the first painter's candelabrum took
export function bake(only = null) {
  const pack = new Pack('foe_mimics');
  for (const [id, K] of Object.entries(KINDS)) {
    if (only && id !== only) continue; pack.name(id, K.name);
    const A = K.anims(), cache = new Map(), render = (fr) => { const key = JSON.stringify(fr.p); let F = cache.get(key); if (!F) { F = K.draw(fr.p); cache.set(key, F); } return F; }, n0 = pack.n;
    for (const [name, an] of Object.entries(A)) { const { frames, ...extra } = an; pack.anim(id, name, frames.map((fr) => ({ dur: fr.dur, F: render(fr), adv: fr.adv })), extra); }
    // a repainted kind takes as many frame names as its old painter did, so every later kind keeps its own
    if (NAMES[id] && !only) { if (pack.n - n0 > NAMES[id]) throw new Error(`${id}: ${pack.n - n0} frames, more than the ${NAMES[id]} names it may take`); pack.n = n0 + NAMES[id]; }
  }
  // a hanger spinning; a gob of paint; a flung flame; glass shards (sixteen headings); a spear (sixteen headings); a
  // page fluttering; splinters of wood; a burning patch on the floor
  pack.fx('hanger', [0, 1, 2, 3, 4, 5, 6, 7].map((i) => puff(18, (L, c) => { const u = rot([1, 0], i * 45), n = perp(u); const a = add(c, u, -6), b = add(c, u, 6), t = add(c, n, -4); L.line(rnd(a[0]), rnd(a[1]), rnd(b[0]), rnd(b[1]), IR[4]); L.line(rnd(a[0]), rnd(a[1]), rnd(t[0]), rnd(t[1]), IR[3]); L.line(rnd(b[0]), rnd(b[1]), rnd(t[0]), rnd(t[1]), IR[3]); const h = add(t, n, -2); dot(L, h, IR[4]); }, { outline: 1 })), { dur: 2 });
  pack.fx('paint', [0, 1, 2, 3].map((i) => puff(12, (L, c) => { L.ellipse(c[0], c[1], 2.4 + (i & 1) * 0.5, 2.4 - (i & 1) * 0.5, (x, y, u, v) => (u > 0.1 && v < -0.1 ? FD.rosy[3] : FD.hood[3])); dot(L, [c[0] - 3, c[1] + (i >> 1)], FD.hood[2]); }, { outline: 1 })), { dur: 3 });
  pack.fx('flame', [0, 1, 2, 3].map((i) => puff(18, (L, c) => { flame(L, [c[0], c[1] + 5], 11, 6, i / 4); }, { outline: 0 })), { dur: 3 });
  pack.fx('burn', [0, 1, 2, 3, 4, 5].map((i) => puff(24, (L, c) => { for (let j = -1; j <= 1; j++) flame(L, [c[0] + j * 5, c[1] + 8], (i < 4 ? 9 : 5) - Math.abs(j) * 2, 4.6, (i + j) / 4); }, { oy: 20 })), { dur: 8 });
  pack.fx('glass', headings(16, 16, (L, u, n, c) => { L.poly([add(c, u, 5), add(c, n, 2), add(c, u, -4), add(c, n, -1.4)], (x, y) => ((x + y) & 1 ? GL[5] : GL[3])); }), { angles: 16 });
  pack.fx('spear', headings(16, 40, (L, u, n, c) => { bar(L, add(c, u, -16), add(c, u, 10), 1.8, WD, 2); ribbon(L, [add(c, u, 9), add(c, u, 17)], [3.2, 0.6], (s) => (s < 0 ? ST[4] : ST[2]), { flat: true }); }), { angles: 16 });
  pack.fx('page', [0, 1, 2, 3, 4, 5].map((i) => puff(14, (L, c) => { const w = [5, 3.6, 1.2, 3.6, 5, 4.4][i], h = [3.4, 4, 4.4, 4, 3.4, 2][i]; L.poly([[c[0] - w, c[1] - h + (i & 1)], [c[0] + w, c[1] - h], [c[0] + w, c[1] + h - (i & 1)], [c[0] - w, c[1] + h]], (x, y) => (y % 2 === 0 && x > c[0] - w + 1 && x < c[0] + w - 1 ? PA[2] : PA[4])); }, { outline: 1 })), { dur: 3 });
  pack.fx('splinter', [0, 1, 2, 3, 4].map((i) => puff(28, (L, c) => { for (let j = 0; j < 5; j++) { const a = j * 1.26 + i * 0.2, r = 2 + i * 2.6, q = [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r * 0.6 + i * i * 0.4]; if (i > 2 && hash(j, i) < (i - 2) * 0.35) continue; const u = rot([1, 0], j * 70 + i * 40); L.line(rnd(q[0] - u[0] * 2), rnd(q[1] - u[1] * 2), rnd(q[0] + u[0] * 2), rnd(q[1] + u[1] * 2), WD[j & 1 ? 2 : 4]); } })), { dur: 4 });
  // the kinds drawn with the craft (_craft.mjs) keep their tones, clusters and glints as painted: the finishing pass
  // (tools/art/foes/_polish.mjs) and the relief engrave (_relief.mjs) leave them alone; each painter cleans its own specks
  for (const id of CRAFTED) if (pack.meta.kinds[id]) Object.assign(pack.meta.kinds[id], { _polish: { lift: 0, glint: false, spread: false, clean: false }, _relief: false });
  return { ...pack.bake(), pack };
}

if (process.argv[1] && process.argv[1].endsWith('mimics.mjs')) {
  const out = process.argv[2] || os.tmpdir() + '/foes_dead/sheets', only = process.argv[3] || null;
  const { pack } = bake(only); const b = pack.atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  console.log(pack.sheets(out, +(process.argv[4] || 3)).join('\n'));
}

// The Arbalest Knight (kind `crossbowman`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). A morion
// with a high comb and a brim swept up to points fore and aft, a bevor under it and the oath-light in the shadow
// between; a buff leather jack riveted in brass over the breastplate, mail at the arms and a brass-edged mail skirt,
// plate from the knees down; a bolt case at the hip and the goat's-foot lever hung behind. A careful marksman: he
// kneels to shoot, sights along the tiller, holds, looses, and spans the bow again with his foot in its stirrup.
// Timing, the points the bolts leave from and the events are the old clips' to the tick (src/foes/knights.js).
import { plateRig, collapse, FG, GD, LE, WD, O, VOID, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, px, on, blend, snapU, litSide, unit } from './_plate.mjs';

const S = FG.steel, HD = FG.hide, LN = FG.linen, WN = FG.wine;
// ---- the morion: 0-6 steel, g G brass rivets round the bowl, k the shadow under the brim, e E c the oath-light
const MORION = { at: [10, 14], mt: [10, 0], shear: 0.08, g: [
  '.........gGGG........',
  '........g3344G.......',
  '.......g233445G......',
  '.......12233444.....6',
  '3.....234455566....65',
  '23...12334455665..456',
  '234..11233445566.453.',
  '.234.11223344555453..',
  '..234112233445543....',
  '...344444455555566...',
  '....1111111111112....',
  '......kkkkkkeEek.....',
  '.......kkkkkkckk.....',
  '........122334455....',
  '.........1223344.....'] };

// ---- the crossbow, in its own space from the near fist (on the grip, under the nut): a along the tiller to the nose,
// b across it (b < 0 its top, where the bolt rides). A walnut tiller deepening to the butt, a long steel trigger under
// it, the nut on top, a steel prod at the nose (its arms going away from us and toward us, so seen short and thick at
// the middle, bent back at the tips), its bridle, the stirrup, the string and the bolt.
const BUTT = -11, NOSE = 16, PROD = 12, HEAD = 20, BOLTB = -2.2;
export const boltHead = (h, u) => add(add(h, u, HEAD), perp(u), BOLTB);
function crossbow(L, h, u, p, R, ctx) {
  const n = perp(u), lit = litSide(n), dm = p.dim || 0, St = (i) => S[clamp(i - dm, 0, 6)], Wd = (i) => WD[clamp(i - dm, 0, 5)];
  const draw = p.drawn ?? 1, bolt = (p.bolt ?? 1) && draw === 1, gl = p.glint ? 1 : 0;
  const pa = (b) => PROD - 0.12 * b * b + Math.max(0, Math.abs(b) - 5) ** 2 * 0.55;   // the prod's middle line: bent back, the tips flicked forward
  local(L, h, u, n, 26, (a, b) => {
    const s = b * lit;                                                        // s > 0 on the side the light falls on
    // the bolt in the groove: fletched at the nock, a broad steel head standing past the prod
    if (bolt) {
      if (a > HEAD - 4 && a < HEAD + 0.6 && Math.abs(b - BOLTB) < Math.min(1.6, 1.8 * (HEAD + 0.6 - a) / 4)) return St(gl || b < BOLTB + 0.2 ? 6 : 4);
      if (a > 1.6 && a < HEAD - 3.6 && Math.abs(b - BOLTB) < 0.62) return a < 4 ? LN[3] : Wd(5);
      if (a > 1.6 && a < 4.2 && b < BOLTB && b > BOLTB - 1.5) return WN[3];
    }
    // the prod: a thick middle, the arms thinning and bent back toward the butt
    if (Math.abs(b) < 7.2) { const d = a - pa(b), hw = 1.25 - Math.abs(b) * 0.04; if (Math.abs(d) < hw) return St(d > 0 ? (s > 0 ? 6 : 5) : Math.abs(b) > 5.6 ? 3 : 2); }
    // its bridle, binding it to the tiller
    if (a > PROD - 2 && a < PROD + 0.4 && Math.abs(b) < 1.9) return HD[s > 0.6 ? 4 : s < -0.6 ? 1 : 2];
    // the stirrup, hung under the nose
    if (a > NOSE - 0.4 && a < NOSE + 2.2 && b > 0.6 && b < 3.4) { const ed = Math.min(a - (NOSE - 0.4), NOSE + 2.2 - a, b - 0.6, 3.4 - b); if (ed < 0.95) return St(b > 2.4 ? 2 : 4); }
    // the nut on top, over the fist
    if (a > 0.4 && a < 2.8 && b < -1.2 && b > -2.6) return St(a > 1.6 ? 5 : 3);
    // the trigger: a long bar under the tiller, its end hanging
    if (a > -7.6 && a < -0.6 && b > 1.2 && b < 2.2) return St(3);
    if (a > -8 && a < -6.6 && b > 1.2 && b < 4) return St(b > 3 ? 2 : 3);
    // the tiller: walnut, deeper at the butt, lit along the side the light falls on, a dark line under it
    const top = a < -6 ? -1.8 : -1.5, bot = a < -5 ? lerp(3.4, 1.5, clamp((a + 11) / 6)) : a > NOSE - 4 ? 1.2 : 1.5;
    if (a > BUTT - 0.4 && a < NOSE + 0.5 && b > top && b < bot) {
      const dt = b - top, db = bot - b, dl = lit < 0 ? dt : db, dd = lit < 0 ? db : dt;
      if (a < BUTT + 0.8) return Wd(2);                                           // the butt's end grain
      if (dl < 1) return Wd(5);
      if (dd < 1) return Wd(1);
      return Wd(dd < 2 ? 2 : 3);
    }
    return 0;
  });
  // the string: drawn back to the nut (or half way), or loose across the prod
  const Q = (q) => add(add(h, u, q[0]), n, q[1]), tp = [[pa(-6.8) - 0.6, -6.8], [pa(6.8) - 0.6, 6.8]];
  if (draw) { const nut = [draw === 1 ? 1.8 : 6, -1.6]; line(L, Q(tp[0]), Q(nut), LN[2]); line(L, Q(tp[1]), Q(nut), LN[1], (t) => t < 0.5); }
  else line(L, Q(tp[0]), Q(tp[1]), LN[2], (t) => t < 0.36 || t > 0.64);
  // loosed: the prod's arms snapping forward
  if (p.snap) for (const sg of [-1, 1]) { const a0 = Q([PROD - 1.4, sg * 8]); for (let i = 0; i < 3; i++) on(L, add(a0, u, i), i < 2 ? LN[4] : LN[3]); }
  // spanning, the bow on the floor: the goat's-foot lever on its pegs, its claws on the string (drawn with the bow, so
  // it takes the bow's edge against the legs behind it)
  if (p.lying && p.leverAt && ctx) { const [a, b2] = p.leverAt, q = ctx.T([a[0], -a[1]]), e = ctx.T([b2[0], -b2[1]]), v = unit(q, e); lever(L, e, [-v[0], -v[1]], len(sub(e, q))); }
}
function line(L, a, b, c, keep = () => true) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * 1.5));
  for (let i = 0; i <= n; i++) { const t = i / n; if (keep(t)) px(L, lerp(a[0], b[0], t), lerp(a[1], b[1], t), c); }
}
// a loose bolt (laid in by hand)
function looseBolt(L, h, u) {
  const n = perp(u), lit = litSide(n);
  local(L, h, u, n, 12, (a, b) => {
    if (a > 5 && a < 8.4 && Math.abs(b) < 1.5 - (a - 5) * 0.42) return S[b * lit > 0 ? 6 : 4];
    if (a > -8 && a < 5.4 && Math.abs(b) < 0.62) return a < -6 ? LN[3] : WD[4];
    if (a > -8 && a < -6 && b * lit > 0 && b * lit < 1.6) return WN[3];
    return 0;
  });
}
// the goat's-foot lever: a steel bar with a forked, clawed end that takes the string and the pegs of the tiller
function lever(L, a, u, ln) {
  const n = perp(u), lit = litSide(n);
  local(L, a, u, n, ln + 5, (t, b) => {
    if (t > 0 && t < ln && Math.abs(b) < 0.95) return t < 3 ? LE[b * lit > 0 ? 3 : 1] : S[b * lit > 0 ? 4 : 1];   // the bar, black iron, a bound grip, a bound grip
    const k = t - ln; if (k > -0.6 && k < 3.4 && Math.abs(Math.abs(b) - (0.9 + k * 0.5)) < 0.6) return S[b * lit > 0 ? 5 : 3];   // the claws
    return 0;
  });
}

const R = plateRig({
  shN: -1.2, shF: 1, pauldron: 0.72, farPauldron: 0.85, chest: 1.06, neck: 1.0,
  M: S, helm: MORION, mail: HD, armW: 0.94,
  stand: { hip: [0, 32], lean: 3, curl: 1, anT: [8, 32], w: 112, both: 6, fn: [6, 0, 0], ff: [-6, 0, 0] },
  wlen: HEAD,
  springs: { qv: ['hip', 0.08, 0.22, 1.4, 0.5] },
  weapon: crossbow,
  // the jack: buff leather over the breastplate, its plates held by brass rivets in pairs, a bound collar
  torso: ({ u, v, df, db, bl }) => {
    if (u < bl - 0.8) return 0;                                              // the mail skirt hangs from the belt
    if (u < bl + 0.9 || u > 16.3) return undefined;                           // the belt and the gorget are the rig's
    if (u > 15.3) return HD[v > 1.5 ? 3 : 1];                                  // the collar
    if (db < 1) return HD[1];
    const ru = u - 4.4, row = ru > 0 && ru % 3 < 1 && u < 14.4;                      // two files of rivets, paired across the plates
    if (row && (Math.abs(v - 1.5) < 0.5 || Math.abs(v + 1.1) < 0.5) && df > 1.2 && db > 1.4) return GD[v > 0 ? 4 : 2];
    if (df < 1) return HD[u > 9 && u < 14.4 ? 5 : 4];
    if (Math.abs(v - 3.2) < 0.45 && u > 4) return HD[2];                         // the lacing down the front
    if (v < -2.4) return HD[2];
    if (df < 2.6 && u > 9.4) return HD[4];
    return HD[v > 0.4 ? 3 : 2];
  },
  // behind him: the goat's-foot lever hung from the back of the belt, swinging a beat behind his hips
  back: (L, { T, g, p }) => {
    if (p.lever !== undefined && p.lever !== 'belt') return;
    const sw = clamp(p.qv || 0, -6, 8), a = T(g.at(2.6, -4.4)), u = snapU(dir(-(8 + sw * 1.8) + (p.lean || 0) * 0.6));
    lever(L, a, u, 9);
  },
  backSep: S[0],
  // the mail skirt: rows of links to the middle of the thigh, a brass-linked hem, a beat behind the hips
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.qv || 0, -5, 7), a = g.at(2.2, -0.2), ln = 9.5, b = add(a, [-sw * 0.45, ln]);
    ribbon(L, [T(a), T(b)], [10.6, 12.4], (s, u, x, y) => {
      if (u > ln - 1.6 && ((x + y) & 1)) return 0;                                 // the hem, links hanging free
      if (u > ln - 2.6) return GD[s < -0.2 ? 3 : 2];
      if (s > 0.72) return S[1];
      if (y % 2) return S[s < -0.5 ? 2 : 1];
      return ((x >> 1) + y) % 2 ? S[s < -0.4 ? 4 : 3] : S[s < -0.4 ? 3 : 2];
    }, { flat: true });
  },
  skirtSep: S[0],
  // over the hip: the bolt case, its fletchings standing out of the mouth
  over: (L, { T, g, p }) => {
    if (p.case === 0) return;
    const sw = clamp(p.qv || 0, -6, 8), m = T(g.at(1.2, -2.2)), u = snapU(dir(-6 - sw * 1.4 + (p.lean || 0) * 0.4)), n = perp(u), lit = litSide(n);
    local(L, m, u, n, 14, (a, b) => {
      if (a > -0.2 && a < 9.6 && Math.abs(b) < 1.9 + a * 0.03) { if (a < 1.2) return GD[b * lit > 0 ? 3 : 2]; return LE[b * lit > 0.9 ? 4 : b * lit < -0.9 ? 1 : 2] ?? LE[2]; }
      for (const [bb, h0] of [[-1, 2.4], [0.4, 3.4], [1.4, 2]]) if (a < -0.2 && a > -h0 && Math.abs(b - bb) < 0.55) return a < -h0 + 1.2 ? WN[3] : LN[3];
      return 0;
    });
  },
  overSep: HD[0],
  // in the hand: a bolt being laid in
  front: (L, { T, g, p }) => {
    if (p.boltIn) looseBolt(L, T(g.armF.hand), snapU(dir(p.boltIn)));
  },
});
const { P, solve, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

// where the near fist must be for the bolt's head to sit on the point the runtime looses it from
const handFor = (pt, w) => { const u = snapU(dir(w)), q = sub(sub(pt, [u[0] * HEAD, u[1] * HEAD]), [perp(u)[0] * BOLTB, perp(u)[1] * BOLTB]); return [+q[0].toFixed(2), +(-q[1]).toFixed(2)]; };

function anims() {
  // idle: at the ready, the bow low across his front with its nose up, a bolt laid in; the plate settles and lifts
  const idle = { loop: true, frames: [f(15, P({})), f(13, P({ hy: -1, eye: 1 })), f(15, P({ hy: -1, eye: 1, anT: [7, 30] })), f(13, P({ anT: [7, 30] }))] };
  // walk: a measured step, each foot planted five frames of eight; the bow rides with him, the case and lever swing
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], W = { adv: 2.25, x0: 6 };
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(6, P({ hip: [0, 32 + bob[i]], lean: 5, tw: [0.2, 0.3, 0.2, 0, -0.2, -0.3, -0.2, 0][i], fn: stepFoot(i, W), ff: stepFoot(i + 4, W), anT: [7, 31 + bob[(i + 7) % 8]] }), { adv: 2.25 })) };
  // the shot: down onto the rear knee, the bow brought up to his cheek and laid along the line, held while he sights,
  // loosed (the prod snaps, the bow kicks, the light flares), lowered, and up again with it empty
  const kneel = { hip: [-2, 17], fn: [8, 0, 0], ff: [-15, 0.4, 72] };
  const aim = (w, pt, o = {}) => {
    const hd = handFor(pt, w), ht = o.ht ?? 0;
    const a0 = P({ hip: [-1, 26], lean: 8, curl: 2, anT: [8, 33], w: lerp(112, w, 0.5), fn: [8, 0, 0], ff: [-8, 1.5, 24], ht: 2 });
    const a1 = P({ ...kneel, lean: 12, curl: 4, anT: [hd[0] - 1, hd[1] - 1], w: lerp(w, 112, 0.3), both: 9, ht: ht * 0.5 });
    const a2 = P({ ...kneel, lean: o.lean ?? 14, curl: o.curl ?? 6, anT: hd, w, both: 9, ht, hx: o.hx ?? 0, glint: 1 });
    const a3 = P({ ...a2, hip: [-2.5, 17], lean: (o.lean ?? 14) - 3, anT: [hd[0] - 0.6, hd[1] + 0.8], drawn: 0, bolt: 0, snap: 1, eye: 1, ht: ht - 3, glint: 0 });
    const a4 = P({ ...kneel, lean: 10, curl: 3, anT: [hd[0] - 1, hd[1] - 3], w: lerp(w, 100, 0.5), both: 9, drawn: 0, bolt: 0 });
    const a5 = P({ hip: [-1, 25], lean: 10, curl: 2, anT: [7, 28], w: 84, both: 9, fn: [8, 0, 0], ff: [-8, 1.5, 24], drawn: 0, bolt: 0 });
    return { loop: false, frames: [f(6, a0), f(8, a1), f(16, a2), f(2, a3, { ev: 'fire', pt }), f(10, a4), f(6, a5)] };
  };
  const aim0 = aim(90, [27, -28], { ht: 10 }), aim1 = aim(112, [24, -34], { ht: 4 }), aim2 = aim(134, [19, -41], { ht: -6, lean: 6, curl: 0 });
  // spanning: the nose to the floor and his foot in the stirrup, the goat's-foot lever hooked on and hauled back twice,
  // a bolt taken from the case and laid in, and up with it
  const bowDown = [13, 17, 20], along = (fw) => { const u = snapU(dir(bowDown[2])); return add([bowDown[0], -bowDown[1]], u, fw); };
  const butt = along(-7), steady = { afT: [butt[0], -butt[1]] };                // the far hand holds the tiller down by its butt
  const leverTo = (fw, ang, ln = 14) => { const q = along(fw), e = add(q, dir(ang), ln); return { leverAt: [[q[0], -q[1]], [e[0], -e[1]]], anT: [e[0], -e[1]] }; };
  const held = { wn: null, floorW: bowDown, lever: 'hand', fn: [17, 1, 0], ff: [-5, 0, 0], ...steady };
  const sp0 = P({ hip: [-1, 27], lean: 26, curl: 8, anT: [5, 25], w: 30, both: 8, drawn: 0, bolt: 0, fn: [12, 1, 8], ff: [-7, 0, 0], ht: 10 });
  const sp1 = P({ ...held, ...leverTo(6, 156), hip: [0, 25], lean: 36, curl: 12, drawn: 0.5, bolt: 0, ht: 12 });
  const sp2 = P({ ...held, ...leverTo(6, 210), hip: [-1, 26], lean: 22, curl: 8, drawn: 1, bolt: 0, ht: 8 });
  const sp3 = P({ wn: null, floorW: bowDown, fn: [17, 1, 0], ff: [-5, 0, 0], hip: [0, 25], lean: 34, curl: 12, anT: [12, 24], ...steady, boltIn: 20, drawn: 1, bolt: 1, ht: 12 });
  const sp4 = P({ hip: [0, 30], lean: 10, curl: 3, anT: [7, 29], w: 100, both: 9, fn: [7, 0, 0], ff: [-6, 0, 0], ht: 2 });
  sp3.drawn = 1; sp3.bolt = 1;
  const span = { loop: false, frames: [f(8, sp0), f(10, sp1), f(10, sp2), f(8, sp3), f(10, sp4)] };
  // hurt: rocked back on his heels, the bow thrown up, then a step to find his feet
  const u0 = P({ hip: [-3, 32], lean: -10, curl: -6, anT: [6, 36], w: 150, ht: -10, fn: [6, 2, -16], ff: [-6, 0, 0] });
  const u1 = P({ hip: [-3, 31], lean: -3, curl: -2, anT: [6, 33], w: 128, ht: -4, fn: [2, 0, 0], ff: [-8, 2, 18] });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, { ...mix(u1, GUARD, 0.6), w: 116, fn: [4, 0, 0], ff: [-6, 0, 0] })] };
  // death: thrown back, the bow out of his hands and onto the flags; his knees go and he slumps over them; the helm
  // tips off and rolls on its brim; he goes over onto his side and lies curled, the light gone out of him
  const open = { wn: null, hn: 'open', hf: 'open', case: 1 };
  const down = { ...open, floorW: [17, 2, 90] };
  const kneelD = P({ ...down, hip: [-3, 14], lean: 20, curl: 16, an: [24, 14], af: [30, 14], fn: [5, 0.2, 70], ff: [-1, 0.2, 70], ht: 18, eye: 3 });
  const s0 = P({ ...down, hip: [-4, 11], lean: 34, curl: 20, an: [40, 20], af: [50, 16], fn: [4, 0.2, 70], ff: [-1, 0.2, 70] });
  const s1 = P({ ...down, hip: [-5, 8], lean: 56, curl: 24, an: [70, 30], af: [80, 20], fn: [3, 0.2, 60], ff: [-2, 0.2, 70] });
  const heap = P({ ...down, hip: [-5, 6], lean: 76, curl: 22, an: [100, 50], af: [96, 30], fn: [2, 1, 50], ff: [-3, 0.2, 70], eye: 4 });
  const death = collapse({
    reel: { ...u0, lean: -13, curl: -8, ht: -12, w: 160, fn: [6, 2.5, -16] },
    stagger: P({ ...open, floorW: [16, 9, 120], hip: [-4, 30], lean: 6, curl: 6, an: [20, 30], af: [30, 30], ht: 8, fn: [3, 0, 0], ff: [-9, 0, 0], eye: 2 }),
    buckle: P({ ...down, hip: [-2, 22], lean: 12, curl: 12, an: [16, 20], af: [24, 20], fn: [7, 0, 0], ff: [-6, 2, 34], ht: 12, eye: 2 }),
    kneel: kneelD, sink: [s0, s1], heap,
    helm: [[10, 18, 'nod'], [19, 8, 'air'], [26, 1, 'rest'], [29, 2, 'rest'], [30, 1, 'rest']], wisp: [4, 16], pts: [[14, -14], [30, -11]],
  });
  return { idle, walk, aim0, aim1, aim2, span, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;

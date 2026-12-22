// The Arbalest Knight (kind `crossbowman`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). A morion
// with a high brass-edged comb and a brim swept up to blunt points fore and aft, a bevor under it and the oath-light in
// the shadow between; a buff leather jack riveted in brass over the breastplate, mail at the arms and a short mail
// skirt, plate from the knees down; a bolt case at the hip and the goat's-foot lever hung behind. A careful marksman:
// he kneels to shoot with the butt in his shoulder and his eye on the tiller, holds, looses, and spans the bow again
// with his foot in its stirrup. Timing, the points the bolts leave from and the events are the old clips' to the tick
// (src/foes/knights.js).
import { armiger, TONES as AT } from './_armiger.mjs';
import { plateRig, collapse, FG, GD, LE, WD, O, VOID, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, px, on, blend, snapU, litSide, unit } from './_plate.mjs';

const S = FG.steel, HD = FG.hide, LN = FG.linen;
// ---- the morion, no wider than his shoulders and a little: 0-6 steel, g G the brass edging of the comb, k the
// shadow under the brim, e E the oath-light. The comb stands up as a ridge; the brim is one 2 px crescent, lit along
// its top and dark under, its blunt points rising to half the crown.
const MORION = { at: [9, 13], mt: [7, 0], shear: 0.16, g: [
  '......gGGg......',
  '.....g3456G.....',
  '.....234566.....',
  '....12344556....',
  '...1223344556...',
  '45.1223344556.56',
  '2241223344556622',
  '..241122334462..',
  '...2445555662...',
  '....11111122....',
  '.....kkkkeEe....',
  '.....kkkkkkk....',
  '......1223345...',
  '.......12334....'] };

// ---- the crossbow, in its own space from the near fist (on the grip, under the nut): a along the tiller to the nose,
// b across it (b < 0 its top, where the bolt rides). A walnut tiller lit along its top and dark under, deepening to
// the butt; a steel trigger bar under it, the nut on top; the steel prod at the nose, seen end on, so short and thick,
// one solid 2 px arc; the stirrup; one dark string; the bolt.
const BUTT = -10, NOSE = 13.5, PROD = 10.5, HEAD = 16.5, BOLTB = -2.2, PW = 5.2, NUT = 1.8;
export const boltHead = (h, u) => add(add(h, u, HEAD), perp(u), BOLTB);
const pa = (b) => PROD - 0.1 * b * b + Math.max(0, Math.abs(b) - 3.4) ** 2 * 0.5;   // the prod's middle line, its tips flicked forward
function crossbow(L, h, u, p, R, ctx) {
  const n = perp(u), lit = litSide(n), dm = p.dim || 0, St = (i) => S[clamp(i - dm, 0, 6)], Wd = (i) => WD[clamp(i - dm, 0, 5)];
  const draw = p.drawn ?? 1, sa = p.strAt ?? (draw === 1 ? NUT : draw ? 6 : null), bolt = (p.bolt ?? 1) && draw === 1, gl = p.glint ? 1 : 0, ly = p.lying ? 1 : 0;
  local(L, h, u, n, 24, (a, b) => {
    const s = b * lit;                                                        // s > 0 on the side the light falls on
    // the bolt in the groove: a broad steel head standing past the prod, a pale shaft, grey fletching at the nock
    if (bolt) {
      if (a > HEAD - 3.4 && a < HEAD + 0.6 && Math.abs(b - BOLTB) < Math.min(1.5, 1.6 * (HEAD + 0.6 - a) / 3)) return St(gl || b < BOLTB + 0.2 ? 6 : 4);
      if (a > NUT && a < HEAD - 3 && Math.abs(b - BOLTB) < 0.62) return a < NUT + 2.2 ? LN[2] : Wd(5);
    }
    // the prod: one 2 px arc, its face lit and its back dark
    if (Math.abs(b) < PW) { const d = a - pa(b); if (d > -1.05 && d < 0.95) return b > 1.2 ? St(d > 0 ? 3 : 2) : St(d > 0 ? (s > -0.5 ? 6 : 5) : Math.abs(b) > 4 ? 2 : 3); }   // the lower arm in shade
    // its bridle, binding it to the tiller
    if (a > PROD - 2 && a < PROD - 0.6 && Math.abs(b) < 1.7) return HD[s > 0.4 ? 3 : 1];
    // the stirrup under the nose: a short solid loop; on the floor, long enough to take his foot
    const sl = ly ? 6.4 : 2.4;
    if (a > NOSE - 0.3 && a < NOSE + sl && b > 0.2 && b < 2.6) { const ed = Math.min(a - (NOSE - 0.3), NOSE + sl - a, b - 0.2, 2.6 - b); if (ed < (ly ? 0.95 : 1.4)) return St(ly ? 2 : b > 1.6 ? 2 : 4); }
    // the nut on top, over the fist
    if (a > 0.4 && a < 2.6 && b < -1.2 && b > -2.4) return St(a > 1.5 ? 5 : 3);
    // the trigger: a bar under the tiller, its end hanging
    if (a > -7 && a < -0.8 && b > 1.2 && b < 2.2) return St(2);
    if (a > -7.4 && a < -6.2 && b > 1.2 && b < 3.4) return St(b > 2.6 ? 1 : 2);
    // the tiller: walnut, a bar lit along its top and dark under, deeper toward the butt
    const top = -1.5, bot = a < -4 ? lerp(3.2, 1.5, clamp((a - BUTT) / 6)) : a > NOSE - 3 ? 1 : 1.5;
    if (a > BUTT - 0.4 && a < NOSE + 0.5 && b > top && b < bot) {
      const dt = b - top, db = bot - b, dl = lit < 0 ? dt : db, dd = lit < 0 ? db : dt;
      if (a < BUTT + 0.8) return Wd(2);                                           // the butt's end grain
      if (dl < 1) return Wd(5);
      if (dd < 1) return Wd(1);
      return Wd(dd < 2 ? 3 : 4);
    }
    return 0;
  });
  // the string: one dark line from the tips back to where it is held, behind everything it crosses; loose, across the
  // prod's face
  const Q = (q) => add(add(h, u, q[0]), n, q[1]), tp = [[pa(-PW + 0.4) + 0.3, -PW + 0.4], [pa(PW - 0.4) + 0.3, PW - 0.4]];
  if (sa !== null) { const nut = [sa, -1.6]; under(L, Q(tp[0]), Q(nut), St(1)); under(L, Q(tp[1]), Q([sa + 1.5, 0.6]), St(1)); }
  else under(L, Q([tp[0][0] + 0.6, tp[0][1]]), Q([tp[1][0] + 0.6, tp[1][1]]), St(1));
  // loosed: the prod's tips kick forward
  if (p.snap) for (const sg of [-1, 1]) { const a0 = Q([pa(sg * 4.6) + 1, sg * 4.6]); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) px(L, ...add(add(a0, u, i), n, sg * j), i ? LN[3] : LN[4]); }
  // spanning, the bow on the floor: the goat's-foot lever, its fork on the string (drawn with the bow, so it takes the
  // bow's edge against the legs behind it)
  if (ly && p.leverAt && ctx) { const [a, b2] = p.leverAt, q = ctx.T([a[0], -a[1]]), e = ctx.T([b2[0], -b2[1]]), v = unit(q, e); lever(L, e, [-v[0], -v[1]], len(sub(e, q))); }
}
// a line drawn only where nothing is yet: the string passes behind what it crosses
function under(L, a, b, c) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * 1.5));
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.floor(lerp(a[0], b[0], t)), y = Math.floor(lerp(a[1], b[1], t)); if (!L.a(x, y)) L.px(x, y, c); }
}
// a loose bolt (laid in by hand)
function looseBolt(L, h, u) {
  const n = perp(u), lit = litSide(n);
  local(L, h, u, n, 12, (a, b) => {
    if (a > 4 && a < 7 && Math.abs(b) < 1.5 - (a - 4) * 0.45) return S[b * lit > 0 ? 6 : 4];
    if (a > -7 && a < 4.4 && Math.abs(b) < 0.62) return a < -5 ? LN[2] : WD[5];
    return 0;
  });
}
// the goat's-foot lever: a 2 px bar of dark steel, a bound grip at the hands, and a fork at the far end whose claws
// take the string
function lever(L, a, u, ln) {
  const n = perp(u), lit = litSide(n);
  local(L, a, u, n, ln + 5, (t, b) => {
    if (t > -0.5 && t < ln && Math.abs(b) < 0.95) return t < 2.6 ? LE[b * lit > 0 ? 3 : 1] : S[b * lit > 0 ? 2 : 1];
    const k = t - ln; if (k > -0.6 && k < 3 && Math.abs(Math.abs(b) - (0.6 + k * 0.55)) < 0.55) return S[b * lit > 0 ? 3 : 1];   // the claws
    return 0;
  });
}

// ---- his harness (tools/art/foes/_armiger.mjs: every field is listed in the comment above armiger() there; the
// simulated cloth is tools/art/foes/_drape.mjs). The helm is pixelled by hand: 0-6 the metal dark to light, g h i j the
// trim, k the dark inside, c e E the oath-light, a-f cloth; `at` the top of the neck, `mt` where a crest roots.
const ARMS = { id: 'crossbowman', drop: ['skirt'], Z: 1.16, M: AT.FG.steel, trim: AT.FG.brass, cloth: AT.FG.hide, pauld: { k: 'lames', s: 0.8 }, coat: { k: 'jack', ramp: AT.FG.hide, studs: AT.FG.brass }, mailArm: true, softLeg: AT.FG.hide,
  tabard: { ramp: AT.FG.hide, len: 9, w: 10 },
  helmGrid: { at: [8, 13], mt: [8, 0], g: [
    '........4.........',
    '......34564.......',
    '.....3455665......',
    '....344566665.....',
    '...33445666654....',
    '...33445566654....',
    '5..3ghhhhhhhi4..56',
    '45.3344555554.556.',
    '.4433445555555665.',
    '..3334444555555...',
    '....12kkkceEek....',
    '....12kkkkkkk4....',
    '....112kkkkk44....',
    '.....1123344......'] } };
const R = plateRig({
  shN: -1.2, shF: 1, pauldron: 0.72, farPauldron: 0.85, chest: 1.06, neck: 1.0,
  M: S, helm: MORION, mail: S, armW: 0.94,
  stand: { hip: [0, 31], lean: 4, curl: 1, anT: [7, 30], w: 104, fn: [6, 0, 0], ff: [-6, 0, 0] },
  wlen: HEAD,
  springs: { qv: ['hip', 0.08, 0.22, 1.4, 0.5] },
  weapon: crossbow,
  // the jack: buff leather over the breastplate, tan where the light falls and warm brown in the shade, its plates
  // held by even rows of brass rivets, a bound collar, laced down the front
  torso: ({ u, v, df, db, bl }) => {
    if (u < bl - 0.8) return 0;                                              // the skirt hangs from the belt
    if (u < bl + 0.9 || u > 16.3) return undefined;                           // the belt and the gorget are the rig's
    if (u > 15.3) return HD[v > 1 ? 5 : 4];                                    // the collar
    if (db < 1) return HD[3];
    const ru = u - bl - 1.4, k = ((ru % 3.2) + 3.2) % 3.2, cv = ((v + 30.5) % 3.4 + 3.4) % 3.4;
    if (ru > 0 && u < 14.4 && df > 1.4 && db > 1.4 && cv < 1) { if (k < 1) return HD[2]; if (k < 2) return GD[3]; }   // a rivet: brass over its shadow
    if (df < 1) return HD[5];
    if (Math.abs(v - 3.1) < 0.45 && u > bl + 2) return HD[3];                     // the lacing
    if (v < -2.8) return HD[4];
    return HD[v > 0.2 || u > 11 ? 5 : 4];
  },
  // behind him: the goat's-foot lever hung from the back of the belt, a beat behind his hips
  back: (L, { T, g, p }) => {
    if (p.lever !== undefined && p.lever !== 'belt') return;
    const sw = clamp(p.qv || 0, -6, 8), [dx, dy] = p.dq || [0, 0], a = add(T(g.at(2.6, -4.4)), [dx, dy]), u = snapU(dir(-(8 + sw * 1.8) + (p.lean || 0) * 0.6));
    lever(L, a, u, 9);
  },
  backSep: S[0],
  // under the jack: a short skirt of mail in rows of links, its hem scalloped and dark, a beat behind the hips
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.qv || 0, -5, 7), [dx, dy] = p.dq || [0, 0], a = g.at(2.2, -0.2), ln = 7.4, b = add(a, [-sw * 0.45 + dx * 0.5, ln + dy]);
    ribbon(L, [T(a), T(b)], [10.6, 12], (s, u, x, y) => {
      if (u < 3) return u < 2.2 ? HD[s < -0.3 ? 5 : 4] : HD[3];                        // the jack's skirts, a dark hem
      if (u > ln - 1.2) return (x >> 1) % 2 ? S[1] : 0;                               // the scalloped hem
      if (s > 0.7) return S[1];
      return ((x >> 1) + y) % 2 ? S[s < -0.3 ? 4 : 3] : S[s < -0.3 ? 3 : 2];            // links, two wide, row on row
    }, { flat: true });
  },
  skirtSep: S[0],
  // over the hip, toward the back: the bolt case on its strap, grey fletching standing out of its mouth
  over: (L, { T, g, p }) => {
    if (p.case === 0) return;
    const sw = clamp(p.qv || 0, -6, 8), [dx, dy] = p.dq || [0, 0], m = add(T(g.at(1.4, -3.6)), [dx, dy]), u = snapU(dir(-8 - sw * 1.4 + (p.lean || 0) * 0.4)), n = perp(u), lit = litSide(n);
    local(L, m, u, n, 14, (a, b) => {
      const s = b * lit;
      if (a > 0 && a < 8.2 && Math.abs(b) < 1.9) {
        if (a < 1.1) return s > 0 ? HD[5] : HD[4];                                     // the mouth's stiff rim
        if (a > 2.4 && a < 3.4) return a < 2.9 ? GD[3] : HD[1];                         // the strap round it
        return HD[s > 0.8 ? 4 : s < -0.8 ? 2 : 3];
      }
      if (a > -0.5 && a < 0.2 && Math.abs(b) < 1.5) return VOID;                        // the mouth
      for (const [bb, h0] of [[-0.9, 3], [0.9, 2.2]]) if (a < 0 && a > -h0 && Math.abs(b - bb) < 1) return s > 0 ? LN[3] : LN[2];
      return 0;
    });
    // the strap up to the belt
    const top = add(m, u, 2.9), belt = add(T(g.at(3.4, -2.4)), [dx * 0.5, dy * 0.5]);
    for (let i = 0; i <= 3; i++) px(L, lerp(top[0], belt[0], i / 3), lerp(top[1], belt[1], i / 3), HD[1]);
  },
  overSep: HD[0],
  // in the hand: a bolt being laid in; on the gauntlet that holds the bow, a glint across the knuckles
  front: (L, { T, g, p }) => {
    if (p.boltIn) looseBolt(L, T(g.armF.hand), snapU(dir(p.boltIn)));
    if (p.knuckle) { const h = T(g.armN.hand), d = unit(g.armN.el, g.armN.hand); on(L, add(add(h, d, 0.6), [0, -1]), S[6]); }
  },
  ...armiger(ARMS),
});
const { P, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

// where the near fist must be for the bolt's head to sit on the point the runtime looses it from
const handFor = (pt, w) => { const u = snapU(dir(w)), q = sub(sub(pt, [u[0] * HEAD, u[1] * HEAD]), [perp(u)[0] * BOLTB, perp(u)[1] * BOLTB]); return [+q[0].toFixed(2), +(-q[1]).toFixed(2)]; };
// the far hand under the fore-end, behind the bow: one gauntlet shows on it
const fore = (anT, w, d = 6) => { const u = snapU(dir(w)); return [anT[0] + u[0] * d, anT[1] - u[1] * d - 2]; };

function anims() {
  const ready = (o = {}) => { const q = { anT: GUARD.anT, w: GUARD.w, ...o }; return P({ afT: fore(q.anT, q.w), knuckle: 1, ...o }); };
  // idle: at the ready, the bow low across his front, a bolt laid in; the plate settles and lifts
  const idle = { loop: true, frames: [f(15, ready()), f(13, ready({ hy: -1, eye: 1 })), f(15, ready({ hy: -1, eye: 1, anT: [7, 29] })), f(13, ready({ anT: [7, 29] }))] };
  // walk: a low, measured stalk, a pixel of bob; the bow rides a beat behind it, the case, skirt and lever a beat behind that
  const bob = [0, 1, 1, 0, 0, 1, 1, 0], W = { adv: 2.25, x0: 5, lift: [1.6, 3, 1.4] }, lag = (i, k) => bob[(i + 8 - k) % 8];
  // a planted foot stays on the same pixel of the floor: the distance carried is placed rounded, so it is set back by that
  const plant = (i) => { const j = i % 8, q = stepFoot(j, W); return j < 4 ? [W.x0 - Math.round(W.adv * j), q[1], q[2]] : j === 4 ? [q[0] + 2, q[1], q[2]] : q; };   // and the heel lifts about the toe
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(6, ready({
    hip: [0, 29 + bob[i]], lean: 8, curl: 2, tw: [0.2, 0.3, 0.2, 0, -0.2, -0.3, -0.2, 0][i], fn: plant(i), ff: plant(i + 4),
    anT: [8, 28 + lag(i, 1)], dq: [[0, 0.6, 0.6, 0, 0, -0.6, -0.6, 0][i], bob[i] - lag(i, 1)],
  }), { adv: 2.25 })) };
  // the shot: down onto the rear knee, the bow brought up and its butt set in his shoulder, his cheek on the tiller;
  // held while he sights; loosed on the same line (the string snaps, the light flares); the kick; lowered; up again
  const aim = (w, pt, o) => {
    const hd = handFor(pt, w), k = { fn: o.fn, ff: o.ff };
    const a0 = P({ hip: [-1, 25], lean: 10, curl: 2, anT: [8, 30], w: lerp(GUARD.w, w, 0.5), fn: [8, 0, 0], ff: [-8, 1.5, 24], ht: 2, knuckle: 1 });
    const a1 = P({ ...k, hip: o.hip, lean: o.lean - 4, curl: o.curl, anT: [hd[0] - 2, hd[1] - 2], w: lerp(w, GUARD.w, 0.3), both: o.both, afB: o.afB, ht: o.ht * 0.5, knuckle: 1 });
    const a2 = P({ ...k, hip: o.hip, lean: o.lean, curl: o.curl, anT: hd, w, both: o.both, afB: o.afB, ht: o.ht, hx: o.hx ?? 0, hy: o.hy ?? 0, glint: 1, knuckle: 1 });
    const a3 = P({ ...a2, drawn: 0, bolt: 0, snap: 1, eye: 1, glint: 0 });
    const a4 = P({ ...a2, hip: [o.hip[0] - 1, o.hip[1]], lean: o.lean - 4, anT: [hd[0] - 1.5, hd[1] + 1], w: w + 12, drawn: 0, bolt: 0, ht: o.ht - 6, hx: (o.hx ?? 0) - 1, eye: 1, glint: 0 });
    const a5 = P({ hip: [-1, 25], lean: 10, curl: 2, anT: [7, 27], w: 84, both: 8, fn: [8, 0, 0], ff: [-8, 1.5, 24], drawn: 0, bolt: 0 });
    return { loop: false, frames: [f(6, a0), f(8, a1), f(16, a2), f(2, a3, { ev: 'fire', pt }), f(10, a4), f(6, a5)] };
  };
  const knee = { fn: [8, 0, 0], ff: [-14, 0.4, 72] };
  // level: low over the tiller, head down and cheek on the stock
  const aim0 = aim(90, [27, -28], { ...knee, hip: [-2, 14], lean: 20, curl: 8, both: 9, ht: 14, hy: -2 });
  // the middle line: kneeling up, the bow tipped up
  const aim1 = aim(112, [24, -34], { fn: [8, 0, 0], ff: [-17, 0.4, 72], hip: [-2, 12], lean: 18, curl: 6, both: 9, ht: 6, hy: -2 });
  // high: sat back on his heel, the body back, the head tipped up, the front elbow raised under the fore-end
  const aim2 = aim(134, [19, -41], { fn: [8, 0, 0], ff: [-5, 0.5, 80], hip: [-3, 9], lean: 14, curl: -6, both: 7, afB: -1, ht: -12, hx: 2, hy: -1 });
  // spanning: the nose to the floor and his foot in the stirrup, the goat's-foot hooked on the string and hauled back
  // (elbows past his ribs, his weight rocked back), a fresh grip, the second haul to the nut; then the bow up and a
  // bolt laid in
  const bowDown = [13, 20, 20], bu = snapU(dir(bowDown[2])), bn = perp(bu);
  const onTop = (a) => add(add([bowDown[0], -bowDown[1]], bu, a), bn, -1.6);    // the string's line on the tiller's top (y down)
  const leverTo = (a, ang, ln = 12) => {
    const q = onTop(a), e = add(q, dir(ang), ln), g2 = add(q, dir(ang), ln - 2.4);
    return { leverAt: [[q[0], -q[1]], [e[0], -e[1]]], anT: [e[0], -e[1]], afT: [g2[0], -g2[1]], strAt: a };
  };
  const held = { wn: null, floorW: bowDown, lever: 'hand', ff: [17, 1, 0], fn: [-4, 0, 0], case: 1 };       // the far foot in the stirrup
  const sp0 = P({ ...held, ...leverTo(9, 165), hip: [1, 23], lean: 40, curl: 12, drawn: 0, strAt: undefined, bolt: 0, ht: 12 });
  const sp1 = P({ ...held, ...leverTo(5.5, 225), hip: [-1, 24], lean: 24, curl: 6, bolt: 0, ht: 8 });
  const sp2 = P({ ...held, ...leverTo(5.5, 165), hip: [1, 23], lean: 40, curl: 12, bolt: 0, ht: 12 });
  const sp3 = P({ ...held, ...leverTo(NUT, 240), hip: [-1, 24], lean: 20, curl: 4, drawn: 1, bolt: 0, ht: 6 });
  const sp4 = P({ hip: [0, 29], lean: 10, curl: 3, anT: [7, 27], w: 96, afT: [8, 33], boltIn: 98, drawn: 1, bolt: 0, fn: [7, 0, 0], ff: [-6, 0, 0], ht: 6 });
  const span = { loop: false, frames: [f(8, sp0), f(10, sp1), f(10, sp2), f(8, sp3), f(10, sp4)] };
  // hurt: rocked back on his heels, the head snapped back and the brim tipped up, the bow thrown up; then a step to find
  // his feet
  const u0 = P({ hip: [-3, 31], lean: -10, curl: -8, anT: [6, 35], w: 150, afT: [4, 30], ht: -16, hx: -2, fn: [6, 2, -16], ff: [-6, 0, 0] });
  const u1 = P({ hip: [-3, 30], lean: -3, curl: -2, anT: [6, 32], w: 124, afT: fore([6, 32], 124), ht: -6, hx: -1, fn: [2, 0, 0], ff: [-8, 2, 18] });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, { ...mix(u1, GUARD, 0.6), w: 110, afT: fore([7, 30], 110), fn: [4, 0, 0], ff: [-6, 0, 0], knuckle: 1 })] };
  // death: he staggers back and the bow goes out of his hands; his legs give and he sits down hard, the jolt tipping the
  // helm forward off his brow; it lands and rocks on its brim while he slumps over sideways, his knees still up, and
  // lies curled, the light gone out of him
  const open = { wn: null, hn: 'open', hf: 'open', case: 1 };
  const down = { ...open, floorW: [16, 2, 90] };
  const sit = P({ ...down, hip: [-7, 5], lean: -6, curl: 8, an: [4, 8], af: [14, 8], fn: [7, 0, -20], ff: [4, 0, -10], helmOff: { x: -3.5, h: 18, k: 'nod', eye: 3 } });   // the jolt tips the helm off his brow
  const s0 = P({ ...down, hip: [-7, 5], lean: -22, curl: 18, an: [-6, 20], af: [6, 10], fn: [7, 0, -20], ff: [4, 0, -10] });
  const s1 = P({ ...down, hip: [-7, 5], lean: -46, curl: 22, an: [-30, 30], af: [-14, 20], fn: [6, 0, -30], ff: [3, 0, -20] });
  const heap = P({ ...down, hip: [-7, 4], lean: -70, curl: 26, an: [-50, 40], af: [-40, 30], fn: [4, 1, -40], ff: [1, 0.2, -30], eye: 4 });
  const death = collapse({
    reel: { ...u0, lean: -13, curl: -10, ht: -16, w: 160, fn: [6, 2.5, -16] },
    stagger: P({ ...open, floorW: [16, 9, 120], hip: [-5, 30], lean: -6, curl: 2, an: [-6, 20], af: [8, 24], ht: -6, fn: [2, 0, 0], ff: [-11, 0, 0], eye: 2 }),
    buckle: P({ ...down, hip: [-6, 19], lean: 2, curl: 8, an: [0, 16], af: [10, 16], fn: [6, 0, 0], ff: [-6, 2, 30], ht: 6, eye: 2 }),
    kneel: sit, sink: [s0, s1], heap,
    helm: [[12, -2, 'nod'], [13, -4, 'back'], [13, -4, 'nod'], [13, -4, 'level'], [13, -4, 'level']], wisp: [-21, 14], pts: [[14, -14], [30, -11]],
  });
  return { idle, walk, aim0, aim1, aim2, span, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;

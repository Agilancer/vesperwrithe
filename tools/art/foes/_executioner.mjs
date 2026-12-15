// The Executioner Knight (kind `executioner`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). The
// headsman: the broadest of the garrison, heavy in the shoulder and thick at the waist. A hood of oxblood-black wool
// over the whole head, two holes cut for the oath-light, its point fallen back and a short cape over the shoulders; a
// jerkin of buff hide belted broad with iron over a shirt of black mail that shows at the arms and below the hem;
// leather bracers and heavy boots. He carries the heading axe on his shoulder: a dark haft as long as he is tall and a
// broad crescent head with a long beard and a burnished edge. One chop from high over his head, so hard it bites into
// the floor, and a long wrench to free it. Timing, boxes and events are the old clips' to the tick (src/foes/knights.js).
import { plateRig, fanOf, drawFan, FG, ENV, GD, WD, O, VOID, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, px, on, blend, snapU, litSide, unit, dot2 } from './_plate.mjs';

const BK = FG.black, HD = FG.hide, WN = FG.wine, ST = FG.steel, AP = FG.apron;
// boot and bracer leather: the apron's black-brown, darker and colder than the jerkin's hide
const BOOT = [AP[0], AP[1], AP[1], AP[2], AP[3], AP[3], AP[4]];

// ---- the hood: k the dark round the eye holes, e E c the oath-light, m n o p the oxblood wool (shadow, body, lit,
// the rim the light catches); its point falls back over the cape
const HOOD = { at: [8, 15], mt: [2, 3], shear: 0.16, pal: { m: WN[0], n: WN[1], o: WN[2], p: WN[3] }, g: [
  '.....mmnnnoo.....',
  '...mmnnnnnnooo...',
  '..mnnnnnnnnnnoop.',
  '.mnnnnnnnnnnnnoop',
  '.mmnnnnnnnnnnnnoo',
  '..mnnnnnnnnnnnnoo',
  '..mnnnnnnnnnnnnno',
  '..mnnnnnnnnkkkknk',
  '..mnnnnnnnnkeEkkE',
  '..mmnnnnnnnnkcknc',
  '..mmnnnnnnnnnnnno',
  '...mmnnnnnnnnnnno',
  '...mmmnnnnnnnnnn.',
  '....mmmnnnnnnnnn.',
  '.....mmmnnnnnnn..',
  '......mmmnnnn....'] };
// heavy boots: a thick dark sole, a round toe
const BOOTS = {
  flat: { at: [2, 1], g: ['.3443.....', '.2444453..', '.23444554.', '.011111110'] },
  tip: { at: [2, 1], g: ['.343.....', '.24453...', '.234454..', '.1234455.', '..012344.', '....0111.'] },
  heel: { at: [2, 1], g: ['.343...45', '.2444345.', '.234445..', '.01111...'] },
};

// ---- the heading axe, in its own space from the near fist: a along the haft (+ toward the head), b across it (+ the
// edge side). A dark haft lit along one side, an iron shoe at the butt and iron langets up to the head; the head a broad
// crescent with a long beard swept down toward the hands, a burnished band along the edge and two rivets by the eye.
const BUTT = 12, HEAD = 40, TOPA = 4;
export const AXE_HEAD = HEAD;
const eC = [-3, -8.6], eR = 19.4;                                              // the edge: an arc of this circle
const edgeB = (a) => eC[1] + Math.sqrt(Math.max(0, eR * eR - (a - eC[0]) ** 2));
const topA = (b) => 2.6 + (b - 1.6) * 0.5;                                    // the head's upper edge
const botA = (b) => -2.6 - 9.4 * clamp((b - 1.6) / 7.8) ** 1.5;              // the beard's inner sweep
function axe(L, h, u, p = {}) {
  const n = p.lying && !p.upright ? [u[1], -u[0]] : perp(u), lit = litSide(n), dm = p.far ? 1 : 0;
  const W = (i) => WD[clamp(i - dm, 0, 5)], S = (i) => ST[clamp(i - dm, 0, 6)], K = (i) => BK[clamp(i - dm, 0, 6)];
  if (p.lying && p.flatAxe) return flatAxe(L, h, u, W, S, K);
  // the haft: two pixels, the lit side and the dark one; the iron shoe at the butt; the langets under the head
  bar(L, h, u, -BUTT, HEAD + TOPA, 0.95, (t, s) => {
    if (t < -BUTT + 2) return K(s > 0 ? 4 : 2);
    if (t > HEAD - 9 && t < HEAD + TOPA - 0.5) return K(s > 0 ? 4 : 2);
    return s > 0 ? W(3) : W(1);
  });
  const c = add(h, u, HEAD);
  local(L, c, u, n, 22, (a, b0) => {
    const b = b0 * (p.lying ? 1 : 1);
    if (b < -3.4 || b > 13) return 0;
    if (b < -1.4) return Math.abs(a) < 1.8 ? K(b < -2.6 ? 2 : 3) : 0;              // the poll behind the eye
    if (b < 1.6) return Math.abs(a) < 2.8 ? K(Math.abs(a) > 2 ? 2 : 3) : 0;          // the eye round the haft
    const e = edgeB(a), tp = topA(b), bt = botA(b);
    if (b > e || a > tp || a < bt) return 0;
    const de = e - b;                                                              // depth in from the edge
    if (de < 1) return S(6);                                                       // the burnished edge
    if (de < 2.2) return S(5);
    if ((Math.abs(a - 0.8) < 0.7 || Math.abs(a + 1.4) < 0.7) && b > 2.4 && b < 3.4) return Math.abs(a - 0.8) < 0.7 ? S(5) : S(1);   // two rivets
    const up = a * lit;                                                            // the flat: lit toward the light
    if (b < 3) return S(2);
    if (tp - a < 1) return lit > 0 ? S(4) : S(2);
    if (a - bt < 1) return lit > 0 ? S(2) : S(4);
    return S(up > 1.5 ? 4 : up < -4 ? 2 : 3);
  });
}

// the axe lying on its flat on the floor, seen edge on: the haft, the eye standing up round it, the blade a thin bar of
// steel along the floor with its burnished edge toward you
function flatAxe(L, h, u, W, S, K) {
  bar(L, h, u, -BUTT, HEAD + TOPA, 0.95, (t, s) => (t < -BUTT + 2 || (t > HEAD - 9 && t < HEAD + TOPA - 0.5) ? K(s > 0 ? 4 : 2) : s > 0 ? W(3) : W(1)));
  const c = add(h, u, HEAD), up = [0, -1];
  local(L, c, u, up, 16, (a, b) => {
    const lo = -1.4;
    if (Math.abs(a) < 2.8 && b > lo && b < 2.4) return b > 1.4 ? K(4) : K(Math.abs(a) > 2 ? 2 : 3);           // the eye
    if (a > -12 && a < 5.5 && b > lo && b < 0.6) return b > -0.4 ? S(a > -8 && a < 3 ? 6 : 5) : S(3);           // the blade, edge on
    return 0;
  });
}

// the torso's own coordinates at a screen pixel (u up the spine, 0 to 18; v forward, in plate widths), as the rig has them
function torsoUV(g, q, T0, BT, wv) {
  const d0 = sub(q, add(g.hip, T0)); let u = dot2(d0, g.u1), v = dot2(d0, g.f1);
  if (u > BT / 2) { const d1 = sub(q, add(g.mdl, T0)); u = BT / 2 + dot2(d1, g.u2); v = dot2(d1, g.f2); }
  return [u * 18 / BT, v / wv];
}
const backOf = (u) => (u < 4 ? -4.8 : u < 7.5 ? lerp(-4.8, -4.6, (u - 4) / 3.5) : u < 15 ? lerp(-4.6, -6.4, (u - 7.5) / 7.5) : lerp(-6.4, -3.6, (u - 15) / 3.4));
const frontOf = (u) => (u < 4 ? 4.4 : u < 7.5 ? lerp(4.4, 4.6, (u - 4) / 3.5) : u < 11.5 ? lerp(4.6, 6.6, Math.sin(((u - 7.5) / 4) * Math.PI / 2)) : u < 15.5 ? lerp(6.6, 5.2, (u - 11.5) / 4) : lerp(5.2, 3.4, (u - 15.5) / 2.6));

const K0 = 1.06, WIDE = 1.16, CHEST = 1.34, BELT = [4.2, 7], HIP = 31.5;
let RIG;
// the cape on the hood: a short bell of the same wool over the shoulders, its hem dark, lit along the top and the front
function cape(L, { F, g, p }, near) {
  const BT = RIG.B.T, wv = WIDE * CHEST, T0 = [F.ox, F.oy], sh = add(g.shN, T0);
  const c0 = add(g.neck, T0), ext = 14;
  for (let y = Math.floor(c0[1] - ext); y <= Math.ceil(c0[1] + ext); y++) for (let x = Math.floor(c0[0] - ext); x <= Math.ceil(c0[0] + ext); x++) {
    const q = [x + 0.5, y + 0.5];
    if (near && len(sub(q, sh)) > 4.2) continue;
    const [u, v] = torsoUV(g, q, T0, BT, wv), hem = 13.2 - v * 0.12 + Math.max(0, v - 2) * 0.3;
    const bk = backOf(Math.min(u, 18)) - (p.prone ? 0.5 : 1.8) + Math.max(0, u - 16.5) * (p.prone ? 1.2 : 0.5), fr = frontOf(Math.min(u, 18)) + 1 - Math.max(0, u - 17) * 0.6;
    if (u < hem || u > 19.2 || v < bk || v > fr) continue;
    const df = fr - v, db = v - bk;
    const c = u - hem < 1 ? WN[0] : db < 1 ? WN[0] : df < 1.2 ? WN[2] : u > 16.6 && v > -2 ? WN[2] : v < -2.2 ? WN[0] : WN[1];
    L.px(x, y, c);
  }
}

function point(L, T, q0, cs) {
  const sw = clamp(cs, -6, 6), pts = [q0]; let q = q0; const n = 4, ln = 11;
  for (let i = 0; i < n; i++) { q = add(q, dir(-clamp(64 - i * 16 + sw * (1 + i * 0.6), 2, 176)), ln / n); pts.push(q); }
  ribbon(L, pts.map(T), [4, 3.4, 2.6, 1.8, 1], (s, u) => (s > 0.5 ? WN[0] : s < -0.4 && u < 6 ? WN[2] : WN[1]));
}
const R = RIG = plateRig({
  M: BOOT, k: K0, B: { T: 20, TH: 14.6, SH: 14.2 }, wide: WIDE, chest: CHEST, armW: 1.04, mail: BK, pauldron: 0, helm: HOOD, sab: BOOTS, neck: 0.4, rim: 4,
  stand: { hip: [0, HIP], lean: 3, curl: 2, anT: [11.7, 37.3], w: 45, both: -9, fn: [8, 0, 0], ff: [-7, 0, 0] },
  wlen: HEAD,
  springs: { sk: ['hip', 0.08, 0.2, 1.4, 0.6], cs: ['neck', 0.1, 0.24, 1.0, 0.5] },
  weapon: (L, h, u, p) => axe(L, h, u, p),
  // the smear of a stroke goes behind him and his axe, so the head is never lost in it
  back: (L, { T, p }) => { if (p.fanB) drawFan(L, p.fanB, T); },
  // the jerkin: buff hide in three broad bands, lit down the front, a seam under the arm; the broad belt at the waist
  // with its iron buckle; under the belt the jerkin's skirts (the skirt hook)
  torso: ({ u, v, df, db }) => {
    if (u < BELT[0]) return 0;
    if (u < BELT[1]) {
      if (v > 1.4 && v < 3.6) { const r = u > BELT[0] + 0.8 && u < BELT[1] - 0.8 && v > 2 && v < 3; return r ? BK[1] : ST[u > BELT[1] - 1.2 ? 5 : v > 3 ? 4 : 3]; }   // the iron buckle
      return u < BELT[0] + 0.7 || db < 1 ? BK[0] : u > BELT[1] - 0.9 ? BK[3] : BK[1];
    }
    if (u > 16.3) return WN[0];
    if (db < 1) return HD[1];
    if (u < BELT[1] + 0.7) return HD[2];                                          // the shadow the belt casts
    if (Math.abs(v + 2.2) < 0.5 && u < 14.6) return HD[2];                        // the seam under the arm
    if (df < 1) return HD[4];
    if (df < 2.6 && u > 10.4 && u < 14.2) return HD[u > 11.4 && u < 13.4 && df > 1 ? 5 : 4];
    if (v < -2.6) return HD[2];
    return HD[3];
  },
  // under the jerkin: the mail shirt's hem in rows of links, and over it the jerkin's skirts to mid-thigh, split at
  // the front, swinging a beat behind the hips
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.sk || 0, -6, 9), a = g.at(BELT[0] * RIG.B.T / 18 + 0.4, 0.2), ln = 15.5, jk = 7, b = add(a, [-sw * 0.6, ln]), m = add(a, [-sw * 0.2, ln * 0.55]);
    ribbon(L, [T(a), T(m), T(b)], [15, 17, 18.6], (s, uu, x, y) => {
      if (uu > jk) { if (uu > ln - 0.8) return (x % 3) ? BK[1] : 0; if (y & 1) return BK[s > 0.5 ? 0 : 1]; return (x + 2 * ((y >> 1) & 1)) % 3 === 2 ? BK[1] : BK[s > 0.5 ? 2 : s < -0.3 ? 5 : 4]; }   // the mail below the hem: rows of links
      if (uu > jk - 1) return HD[1];
      if (Math.abs(s - 0.3) < 0.1 && uu > 2) return HD[1];                          // the split
      if (s > 0.62) return HD[1];
      if (s < -0.66) return HD[4];
      return HD[uu < 1.4 ? 2 : 3];
    }, { flat: true });
  },
  skirtSep: HD[0],
  over: (L, ctx) => cape(L, ctx, false),
  // the hood's point: a tail of the wool from the crown, fallen back and hanging, a beat behind the head
  crest: (L, { head, T, p }) => { if (head.mt) point(L, T, head.mt, p.cs || 0); },
  crestSep: WN[0],
  overSep: WN[0],
  front: (L, ctx) => { if (ctx.p.flap !== 0) cape(L, ctx, true); },
});
const { P, solve, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
const tip = (p) => add(solve(p).armN.hand, snapU(dir(p.w)), HEAD);
const tipE = (p) => add(solve(p).armN.hand, snapU(dir(p.w)), HEAD + 6);
const fan = (a, b, d = 1, sweep = 1.6) => fanOf(solve(b).armN.hand, tipE(a), tipE(b), d, sweep, 0.5);
// the near fist that puts the axe's head at q (feet-relative, y up) along the snapped angle w
const gripFor = (q, w) => { const u = snapU(dir(w)); return [+(q[0] - u[0] * HEAD).toFixed(2), +(q[1] + u[1] * HEAD).toFixed(2)]; };

function anims() {
  // rest: the axe's head on the floor in front of him, on its edge, both fists stacked on the end of the haft; he
  // leans on it and breathes, and the light in the holes flares
  const REST = [40, 9], rest = (dh = 0, o = {}) => P({ anT: gripFor([REST[0], REST[1] + dh], 45), w: 45, ...o });
  const idle = { loop: true, frames: [f(16, rest()), f(16, rest(0, { hy: -1, eye: 1, hip: [0, 31.1] })), f(16, rest(0, { hy: -1, eye: 1, hip: [0, 31.1], lean: 2 })), f(16, rest(0, { lean: 2 }))] };
  // walk: a heavy tread, each foot planted half the cycle; the head of the axe carried a hand off the floor ahead of
  // him, rising and dipping with his step, the skirts and the cape a beat behind
  const W = { adv: 2, x0: 7, lift: [2, 3.6, 1.8] };
  const plant = (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W); return j < 4 ? [W.x0 - Math.round(W.adv * j), q[1], q[2]] : j === 4 ? [q[0] + 2, q[1], q[2]] : q; };
  const bob = [-1, -1, 0, 0, -1, -1, 0, 0], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(8, P({
    hip: [0, HIP - 0.3 + bob[i]], lean: 6, curl: 2, tw: roll[i], fn: plant(i), ff: plant(i + 4),
    anT: gripFor([REST[0] - 2 + roll[i] * 2, REST[1] + 6 + bob[(i + 7) % 8]], 45), w: 45, ht: bob[i] ? 2 : 0,
  }), { adv: 2 })) };
  // the chop: the axe heaved up off the floor; hung back over his hood, his weight on the rear leg and the front foot
  // light (the long hold); over the top in one stroke as he steps in, and down into the floor in front of him, the
  // head buried to the eye
  const c0 = P({ hip: [-1, 31.5], lean: 2, curl: -2, anT: [9, 50], w: 140, both: -9, ht: -4 });
  const c1 = P({ hip: [-3, 30.5], lean: -12, curl: -8, tw: -0.4, anT: [-4, 67], w: 238, both: -9, fn: [8, 2, -12], ff: [-8, 0, 0], ht: -10, eye: 1, flap: 0 });
  const c2 = P({ hip: [2, 29.5], lean: 10, curl: 2, tw: 0.4, anT: [10, 62], w: 150, both: -9, fn: [10, 0, 0], ff: [-8, 0, 14], ht: -2 });
  const BITE = [44, -3];
  const c3 = P({ hip: [4, 19.5], lean: 30, curl: 12, tw: 0.8, anT: gripFor(BITE, 45), w: 45, both: -9, fn: [12, 0, 0], ff: [-9, 0, 24], ht: 10 });
  const chop = { loop: false, frames: [
    f(8, c0), f(20, c1),
    f(3, { ...c2, fanB: fan(c1, c2, 1, 1.5) }, { hit: [-22, -98, 64, 56] }),
    f(3, { ...c3, fanB: fan(c2, c3, 1, 1.6) }, { hit: [17, -74, 51, 65], ev: 'bite', pt: [30, -30] }),
  ] };
  // the wrench: the head stays where it bit; he sits back and hauls on the haft, hauls again lower, rocks in over it
  // to lever it, and it tears free and swings up, and comes down to rest on the floor again
  const stuck = (w, o) => P({ ...o, w, both: -9, anT: gripFor(BITE, w), fn: [12, 0, 0] });
  const w0 = stuck(45, { hip: [4, 19.5], lean: 30, curl: 12, tw: 0.8, ff: [-9, 0, 24], ht: 14 });
  const w1 = stuck(56, { hip: [-3, 19.5], lean: 0, curl: -4, ff: [-12, 0, 0], ht: -6 });
  const w2 = stuck(64, { hip: [-5, 17.5], lean: -8, curl: -8, ff: [-13, 0, 0], ht: -10, eye: 1 });
  const w3 = stuck(40, { hip: [3, 24.5], lean: 20, curl: 8, ff: [-9, 0, 10], ht: 4 });
  const w4 = P({ hip: [-2, 28.5], lean: -6, curl: -4, anT: [8, 52], w: 160, both: -9, fn: [11, 0, 0], ff: [-8, 0, 0], ht: -8, flap: 0 });
  const w5 = rest(0, { hip: [-1, 31] });
  const wrench = { loop: false, frames: [f(16, w0), f(10, w1), f(8, w2), f(10, w3), f(4, { ...w4, fanB: fan(w3, w4, -1, 1.3) }, { ev: 'free', pt: [4, -59] }), f(12, w5)] };
  // hurt: rocked back on his heels, the hood snapped up, the axe's head jerked off the floor; a step to find his feet
  const u0 = P({ hip: [-3, 31.5], lean: -10, curl: -6, anT: [8, 40], w: 72, both: -9, ht: -12, fn: [8, 2, -14], ff: [-7, 0, 0] });
  const u1 = P({ hip: [-3, 30.5], lean: -3, curl: -2, anT: [9, 38], w: 56, both: -9, ht: -4, fn: [5, 0, 0], ff: [-8, 2, 16] });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, rest(0, { hip: [-1, 31.5], fn: [7, 0, 0], ff: [-7, 0, 0], ht: -2 }))] };
  // death: the blow rocks him and the axe's head jerks up; it comes down again as his knees give and he goes down onto
  // both of them, as a man kneels at the block, his hands slack on the haft. The hood sags in on nothing and the axe
  // slides flat to the floor (the clang); the light climbs out of the holes; he pitches forward full length over it and
  // lies with the empty hood flat in front of him
  const open = { hn: 'open', hf: 'open' };
  const KN = { fn: [-11, 0.2, 72], ff: [-13, 0.2, 72] };
  const lean = (dh, o) => P({ ...open, ...o, anT: gripFor([30, 9 + dh], 40), w: 40, both: -6 });
  const kneel = lean(0, { ...KN, hip: [-1, 16], lean: 4, curl: 8, ht: 18, eye: 2 });
  const flat = { wn: null, ...open, floorW: [-14, 1.6, 90], floorBack: 1, flatAxe: 1 };
  const s0 = P({ ...flat, ...KN, hip: [-1, 15.5], lean: 10, curl: 10, an: [10, 6], af: [18, 6], ht: 14, helm: 'slump', eye: 3 });
  const s1 = P({ ...flat, prone: 1, hip: [6, 12], lean: 52, curl: 8, an: [60, 6], af: [64, 6], fn: [-12, 0.2, 76], ff: [-14, 0.2, 76], helm: 'slump', eye: 4 });
  const heap = P({ ...flat, prone: 1, hip: [15, 5.5], lean: 86, curl: 2, an: [-84, 0], af: [-80, 0], fn: [-12, 0.6, 84], ff: [-15, 0.6, 84], helm: 'flat', eye: 4 });
  const wisp = (t) => ({ wisp: { at: [7 + Math.round(t * 3), -Math.round(36 + t * 26)], t } });
  const death = { loop: false, frames: [
    f(4, P({ hip: [-3, 31.5], lean: -13, curl: -8, anT: [8, 41], w: 76, both: -9, ht: -14, fn: [8, 2.5, -16], ff: [-7, 0, 0] })),
    f(7, P({ hip: [-2, 29], lean: 2, curl: 4, anT: gripFor([36, 10], 45), w: 45, both: -9, ht: 8, fn: [7, 0, 0], ff: [-9, 0, 0], eye: 2 })),
    f(5, lean(3, { hip: [-1, 22], lean: 2, curl: 6, fn: [4, 0, 0], ff: [-12, 1, 60], ht: 12, eye: 2 })),
    f(10, kneel),
    f(4, { ...s0, ...wisp(0) }, { ev: 'clang', pt: [14, -14] }),
    f(4, { ...s1, ...wisp(0.18) }),
    f(4, { ...heap, ...wisp(0.36) }, { ev: 'heap', pt: [30, -11] }),
    f(5, { ...heap, ...wisp(0.55) }),
    f(6, { ...heap, ...wisp(0.74) }),
    f(8, { ...heap, ...wisp(0.9) }),
    f(30, heap),
    ...[0.3, 0.55, 0.8].map((d) => f(5, heap, { o: { dissolve: d } })),
  ] };
  return { idle, walk, chop, wrench, hurt, death };
}
// the hood with nothing in it: caved in onto the collar, its holes gone dark; and lying flat on the floor, its point
// trailing (drawn from the neck forward, as he lies)
R.HELMS.slump = { at: [8, 11], mt: [3, 3], g: [
  '.......mmnoo......',
  '....mmmnnnnoo.....',
  '..mmnnnnnnnnnoo...',
  '.mmnnnnnnnnnnnoo..',
  'mmnnnnnnnnnkkkno..',
  'mnnnnnnnnnkkckkn..',
  '.mmnnnnnnnnnnnnnn.',
  '..mmmnnnnnnnnnnnno',
  '....mmmmnnnnnnnnn.',
  '......mmmmnnnnn...',
  '.........mmmm.....'] };
R.HELMS.flat = { at: [4, 2], g: [
  '.....mnnnoo....',
  '...mnnnnnnnnoo.',
  '.kknnnnnnnnnnno',
  'kkknnnnnmnnnnno',
  'kkmnnnnnnmnnnnn',
  '.mmnnnnnnnmnnnm',
  '..mmmmmnnnnmmm.'] };
export const kind = () => R.kindOf(anims);
export const rig = R;

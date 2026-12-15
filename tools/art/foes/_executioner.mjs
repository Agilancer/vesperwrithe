// The Executioner Knight (kind `executioner`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). The
// headsman: the broadest of the garrison, heavy in the shoulder and thick at the waist. A hood of wine-black wool
// over the whole head, its face a flat plane with two holes cut for the oath-light, a short cape flaring over the
// shoulders; a jerkin of buff hide belted broad with iron over a shirt of black mail that shows at the arms and below
// the hem; near-black breeches, gloves and boots. He rests the heading axe's head on the floor before him: a dark
// haft as long as he is tall and a broad crescent head with a long beard and a burnished edge. One chop from high
// over his head, so hard it bites into the floor, and a long wrench to free it. Timing, boxes and events are the
// old clips' to the tick (src/foes/knights.js).
import { plateRig, fanOf, drawFan, FG, ENV, GD, WD, O, SM, L2, VOID, bayer, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, px, on, blend, snapU, litSide, unit, dot2 } from './_plate.mjs';

const BK = FG.black, HD = FG.hide, WN = FG.wine, ST = FG.steel, AP = FG.apron, SN = ENV.stone;
// breeches, bracers, gloves and boots: near-black leather (the apron's darkest browns over the steel's blacks), lit
// tan only along the edge the light finds (the shins, the boot fronts, the bracers' tops, the knuckles). rim 5: the lit
// edge is AP[3], the glint AP[4]; the far limbs a step darker
const LEA = [BK[0], BK[1], AP[0], AP[1], AP[2], AP[3], AP[4]];

// ---- the hood: one wine-black mass (n) over the whole head, the back and the lower half; the light falls on the top
// of the crown toward the front (o), brightest in a small knot at the crest (p), and on the flat plane of the face
// (o), framed in the dark mass and with the two holes cut into it (k the dark round them, e E c the oath-light)
const HOOD = { at: [7, 15], shear: 0.16, pal: { m: BK[0], n: WN[0], o: WN[1], p: WN[2] }, g: [
  '.....nnoooo.....',
  '...nnnooppooo...',
  '..nnnnoooopooo..',
  '.nnnnnnoooooooo.',
  '.nnnnnnnooooooon',
  'nnnnnnnnnnnnnnnn',
  'nnnnnnnnnnnnoooo',
  'nnnnnnnnnnnkkkok',
  'nnnnnnnnnnnkeEoE',
  'nnnnnnnnnnnkckoc',
  'nnnnnnnnnnnnoooo',
  'nnnnnnnnnnnnoooo',
  '.nnnnnnnnnnnnnn.',
  '.nnnnnnnnnnnnn..',
  '..nnnnnnnnnnn...',
  '...nnnnnnnnn....'] };
// heavy boots, dark, a thick sole, a mid leather down the shaft's front and a crest of tan over the toe
const BOOTS = {
  flat: { at: [2, 1], g: ['.2344.....', '.2334455..', '.23333445.', '.011111110'] },
  tip: { at: [2, 1], g: ['.244.....', '.2344....', '.23345...', '.123345..', '..01234..', '....0111.'] },
  heel: { at: [2, 1], g: ['.244...45', '.2333345.', '.233334..', '.01111...'] },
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
  // the haft: two pixels, the lit side and the dark one; the iron shoe at the butt; the langets under the head. A head
  // bitten into the floor keeps its own angle (headW) while he levers the haft about it, so it stays on its pixels
  const stuck = p.headW !== undefined;
  bar(L, h, u, -BUTT, stuck ? HEAD - 2.5 : HEAD + TOPA, 0.95, (t, s) => {
    if (t < -BUTT + 2) return K(s > 0 ? 4 : 2);
    if (t > HEAD - 9 && t < HEAD + TOPA - 0.5) return K(s > 0 ? 4 : 2);
    return s > 0 ? W(3) : W(1);
  });
  const c = add(h, u, HEAD), uh = stuck ? snapU(dir(p.headW)) : u, nh = stuck ? perp(uh) : n;
  local(L, c, uh, nh, 22, (a, b0) => {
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
    const up = a * (stuck ? litSide(nh) : lit);                                     // the flat: lit toward the light
    if (b < 3) return S(2);
    if (tp - a < 1) return lit > 0 ? S(4) : S(2);
    if (a - bt < 1) return lit > 0 ? S(2) : S(4);
    return S(up > 1.5 ? 4 : up < -4 ? 2 : 3);
  });
}

// his near fist, a heavy glove closed round the haft (4 x 4, the haft passing through it): knuckles lit on top and
// toward the front, the heel of the hand in shadow
const FIST = ['.456', '3455', '2344', '.233'];
// face down, his boots stand on their toes at the end of him, heels up, the thick soles turned to you
const SOLE = ['.44345.', '42233455', '442334.', '422335.', '44234..', '4223...', '.11....'];
let FISTIM, SOLEIM;
function soles(L, T, g) {
  SOLEIM ||= RIG.G(SOLE);
  for (const lg of [g.legF, g.legN]) { const q = T(lg.ankle); L.blit(SOLEIM, Math.round(q[0] - 4), Math.round(q[1] - 4)); }
}
function fist(L, h) { FISTIM ||= RIG.G(FIST); L.blit(FISTIM, Math.round(h[0] - 2), Math.round(h[1] - 2)); }
// the mail sleeve carried on down the forearm to the glove: rows of links across it, lit along its upper edge
function sleeve(L, T, a, short) {
  const el = T(a.el), hd = T(a.hand), wr = add(hd, unit(el, hd), -short), u = unit(el, wr), n0 = perp(u), fr = dot2(n0, L2) >= 0 ? n0 : [-n0[0], -n0[1]], w0 = 4.4 * WIDE * 1.04, w1 = 3.9 * WIDE * 1.04;
  RIG.piece(L, el, wr, fr, (t) => [lerp(w0, w1, t) / 2, -lerp(w0, w1, t) / 2], { ramp: BK, a0: -0.4, a1: 0.4,
    extra: (aa, b, t, dl, dd) => (Math.floor(aa / 1.5) % 2 ? (dd < 1 ? 1 : 2) : dl < 1.2 ? 5 : dl < 2.2 ? 4 : dd < 1 ? 1 : 3) });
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

// the axe torn out of the floor: no blow, so no fan. Three hair-thin lines across the width of the head, following
// the path it took from where it bit (a) to where it is (b), turning about the fist (c): each starts broken and
// thickens to solid toward the head, the inner ones later. And clods of the floor thrown up where it came out
function drawTrail(L, tr, T) {
  const c = tr.c, qa = sub(tr.a, c), qb = sub(tr.b, c), ra = len(qa), rb = len(qb), a0 = Math.atan2(qa[1], qa[0]);
  let a1 = Math.atan2(qb[1], qb[0]); while (a1 > a0) a1 -= Math.PI * 2;
  for (const [off, t0, col] of [[3, 0.12, 3], [-3, 0.26, 2], [-9, 0.44, 1]]) {
    const n = Math.ceil(Math.abs(a1 - a0) * (rb + off) * 1.6);
    for (let i = 0; i <= n; i++) {
      const t = i / n; if (t < t0 || t > 0.9) continue;
      const r = lerp(ra, rb, t) + off, an = lerp(a0, a1, t), q = T(add(c, [Math.cos(an) * r, Math.sin(an) * r]));
      const x = Math.floor(q[0]), y = Math.floor(q[1]), k = (t - t0) / (0.9 - t0);
      if (k < 0.5 && Math.floor(i / 5) % (k < 0.25 ? 3 : 2) !== 0) continue;                  // the broken start: dashes
      L.px(x, y, SM[k > 0.55 ? col : Math.max(1, col - 1)]);
    }
  }
  for (const [dx, h] of [[-4, 7], [3, 11], [7, 4]]) {                              // clods of the floor, 2 x 2
    const q = T([tr.a[0] + dx, tr.a[1] - h - 3.5]), x = Math.round(q[0]), y = Math.round(q[1]);
    L.px(x, y, SN[5]); L.px(x + 1, y, SN[4]); L.px(x, y + 1, SN[3]); L.px(x + 1, y + 1, SN[3]);
  }
}

// the near leg painted again over the rig's (same bones, same plates' outline), so it stands off the near-black far
// leg and a dark room: a mid leather down the front of the thigh and the shin, tan only as a one-pixel crest down the
// shin, a leather cop at the knee, and the boot laid back over the shin's foot
const limbFront = (a, m, b, fb) => { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); };
const BOOTIM = {};
function nearLeg(L, T, lg) {
  const wd = WIDE, hip = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = limbFront(lg.root, lg.knee, lg.ankle, [1, 0]);
  const body = (dl, dd) => (dd < 1 ? 1 : dd < 2.1 ? 2 : 3);
  RIG.piece(L, hip, kn, fr, (t) => [lerp(3.1, 2.4, t) * wd, (-lerp(3.5, 2.5, t) - Math.sin(t * Math.PI) * 0.5) * wd], { a0: -1.5,
    extra: (a, b, t, dl, dd, l) => (a > l - 2.4 && a < l - 1.4 ? (dl < 1 ? 4 : 1) : dl < 2 ? 4 : body(dl, dd)) });
  RIG.piece(L, kn, an, fr, (t) => [lerp(2.7, 1.9, t) * wd, -(lerp(2.5, 1.9, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.6) * wd], { a1: 0.9,
    extra: (a, b, t, dl, dd, l) => (a < 1.2 ? (dl < 1.5 ? 4 : 1) : a > l - 0.4 ? 1 : dl < 1 ? 5 : dl < 2.6 ? 4 : body(dl, dd)) });
  { // the cop over the knee: dark leather, its crown in the mid step, one glint of tan
    const ut = unit(hip, kn), us = unit(kn, an), ax = unit([0, 0], add(ut, us)), n0 = perp(ax), n = dot2(n0, fr) >= 0 ? n0 : [-n0[0], -n0[1]], lf = dot2(n, L2) > -0.2 ? 1 : -1;
    local(L, add(kn, n, 0.9 * wd), ax, n, 5, (a, b) => {
      const e = (a / (2.8 * wd)) ** 2 + (b / (2.1 * wd)) ** 2; if (e > 1) return 0;
      const v = -a / (2.8 * wd) * 0.7 + (b / (2.1 * wd)) * lf * 0.7;
      return LEA[v > 0.45 && e < 0.3 ? 5 : v > 0 ? 4 : v > -0.6 ? 3 : 1];
    });
  }
  const key = lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', B = BOOTS[key]; BOOTIM[key] ||= RIG.G(B.g);
  L.blit(BOOTIM[key], Math.round(an[0] - B.at[0]), Math.round(an[1] - B.at[1]));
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
// the cape on the hood: a short bell of the same wine-black wool, flaring out over the shoulders past the jerkin (he
// is the broadest of them across the top). The light runs along its top edge and down its front, and catches the
// crown of the near shoulder, so the broad line of the shoulders carries against a dark room
function cape(L, { F, g, p }, near) {
  const BT = RIG.B.T, wv = WIDE * CHEST, T0 = [F.ox, F.oy], sh = add(g.shN, T0);
  const c0 = add(g.neck, T0), ext = 17, x0 = Math.floor(c0[0] - ext), y0 = Math.floor(c0[1] - ext), n = 2 * ext + 2;
  const uv = (x, y) => torsoUV(g, [x + 0.5, y + 0.5], T0, BT, wv);
  const inside = (x, y) => {
    const [u, v] = uv(x, y), hem = 12.6 - v * 0.1 + Math.max(0, v - 2) * 0.3, fl = p.slack ? 0 : Math.max(0, 17.4 - u);
    const bk = backOf(Math.min(u, 18)) - (p.prone ? 0.5 : 1.8 + fl * 0.62) + Math.max(0, u - 16.5) * (p.prone ? 1.2 : 0.5), fr = frontOf(Math.min(u, 18)) + 1 + fl * 0.42 - Math.max(0, u - 17) * 0.6;
    return u >= hem && u <= 19.2 && v >= bk && v <= fr ? (fr - v) * wv : -1;
  };
  const M = new Float32Array(n * n).fill(-1);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) M[j * n + i] = inside(x0 + i, y0 + j);
  const at = (i, j) => (i >= 0 && j >= 0 && i < n && j < n ? M[j * n + i] : -1);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const df = M[j * n + i]; if (df < 0) continue;
    const x = x0 + i, y = y0 + j; if (near && len(sub([x + 0.5, y + 0.5], sh)) > 3) continue;
    const top1 = at(i, j - 1) < 0, top2 = !top1 && at(i, j - 2) < 0, v = uv(x, y)[1];
    let c = WN[0];
    if (df < 1.4) c = WN[1];                                                        // down the front
    if (top1 || (top2 && v > -1)) c = WN[1];                                        // along the top
    if (!p.slack && (top1 || top2) && v > 1.2 && v < 4.4) c = WN[2];               // the crown of the near shoulder
    L.px(x, y, c);
  }
}

const R = RIG = plateRig({
  M: LEA, k: K0, B: { T: 20, TH: 14.6, SH: 14.2 }, wide: WIDE, chest: CHEST, armW: 1.04, mail: BK, pauldron: 0, helm: HOOD, sab: BOOTS, neck: 0.4, rim: 5,
  stand: { hip: [0, HIP], lean: 3, curl: 2, anT: [11.7, 37.3], w: 45, both: -9, fn: [8, 0, 0], ff: [-7, 0, 0], hn: 'none' },
  wlen: HEAD,
  springs: { sk: ['hip', 0.08, 0.2, 1.4, 0.6] },
  weapon: (L, h, u, p) => axe(L, h, u, p),
  // the smear of a stroke goes behind him and his axe, so the head is never lost in it
  // (where the head bites the floor the fan is cut away round it, so the steel stands on the dark and not on the white)
  back: (L, { T, p }) => {
    if (p.fanB) drawFan(L, p.fanB, T);
    if (p.fanB && p.headGap) { const c = T(p.headGap); for (let y = Math.floor(c[1] - 9); y <= c[1] + 9; y++) for (let x = Math.floor(c[0] - 9); x <= c[0] + 9; x++) if (Math.hypot(x + 0.5 - c[0], y + 0.5 - c[1]) < 8.5) L.px(x, y, 0); }
    if (p.trail) drawTrail(L, p.trail, T);
  },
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
    nearLeg(L, T, g.legN);
    // it hangs straight down, or lies along his thighs when he is down on his face
    const dn = p.prone ? unit([0, 0], add(sub(g.legN.knee, g.legN.root), sub(g.legF.knee, g.legF.root))) : [0, 1];
    const sw = clamp(p.sk || 0, -6, 9), a = g.at(BELT[0] * RIG.B.T / 18 + 0.4, 0.2), ln = 15.5, jk = 7, b = add(a, [-sw * 0.6 + dn[0] * ln, dn[1] * ln]), m = add(a, [-sw * 0.2 + dn[0] * ln * 0.55, dn[1] * ln * 0.55]);
    ribbon(L, [T(a), T(m), T(b)], [15, 17.4, 21], (s, uu, x, y) => {
      // the mail below the hem, flaring out: rows of links that dip a pixel across the middle of his side as they go
      // round him, lit toward the front and going dark toward the back
      if (uu > jk) {
        if (uu > ln - 0.8) return (x % 3) ? BK[1] : 0;
        const yy = y + (Math.abs(s + 0.1) < 0.42 ? 1 : 0), bk = s > 0.6 ? 2 : s > 0.2 ? 1 : 0;
        if (yy & 1) return BK[bk ? 0 : 1];
        return (x + 2 * ((yy >> 1) & 1)) % 3 === 2 ? BK[bk > 1 ? 0 : 1] : BK[[s < -0.35 ? 5 : 4, 3, 2][bk]];
      }
      if (uu > jk - 1) return HD[1];
      if (Math.abs(s - 0.3) < 0.1 && uu > 2) return HD[1];                          // the split
      if (s > 0.62) return HD[1];
      if (s < -0.66) return HD[4];
      return HD[uu < 1.4 ? 2 : 3];
    }, { flat: true });
  },
  skirtSep: HD[0],
  over: (L, ctx) => cape(L, ctx, false),
  overSep: WN[0],
  // over the near arm: the cape's edge on the point of the shoulder, and the fist on the haft
  front: (L, ctx) => {
    if (ctx.p.flap !== 0) cape(L, ctx, true);
    if (ctx.p.prone && ctx.p.lean > 70) soles(L, ctx.T, ctx.g);
    sleeve(L, ctx.T, ctx.g.armN, ctx.p.hn === 'none' ? 1.2 : 2.4);
    if (ctx.p.hn === 'none' && ctx.p.wn !== null) fist(L, ctx.T(ctx.g.armN.hand));
  },
});
const { P, solve, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
const tip = (p) => add(solve(p).armN.hand, snapU(dir(p.w)), HEAD);
const tipE = (p) => add(solve(p).armN.hand, snapU(dir(p.w)), HEAD + 6);
const fan = (a, b, d = 1, sweep = 1.6) => fanOf(solve(b).armN.hand, tipE(a), tipE(b), d, sweep, 0.5);
// the near fist that puts the axe's head at q (feet-relative, y up) along the snapped angle w
const gripFor = (q, w) => { const u = snapU(dir(w)); return [+(q[0] - u[0] * HEAD).toFixed(2), +(q[1] + u[1] * HEAD).toFixed(2)]; };

function anims() {
  // rest: the axe's head on the floor in front of him, on its edge, the haft in his near fist at the hip, the arm
  // hanging straight from the shoulder in its mail; the far arm hangs behind him. He breathes, and the light in the
  // holes flares
  const REST = [40.5, 10], rest = (dh = 0, o = {}) => P({ hip: [0, 31], lean: 7, curl: 0, anT: gripFor([REST[0], REST[1] + dh], 53), w: 53, both: undefined, af: [-4, 14], ...o });
  const idle = { loop: true, frames: [f(16, rest()), f(16, rest(0, { hy: -1, eye: 1 })), f(16, rest(0, { hy: -1, eye: 1, lean: 8 })), f(16, rest(0, { lean: 8 }))] };
  // walk: a heavy tread, each foot planted half the cycle; the head of the axe carried a hand off the floor ahead of
  // him, rising and dipping with his step, the skirts and the cape a beat behind
  const W = { adv: 2, x0: 7, lift: [2, 3.6, 1.8] };
  const plant = (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W); return j < 4 ? [W.x0 - Math.round(W.adv * j), q[1], q[2]] : j === 4 ? [q[0] + 2, q[1], q[2]] : q; };
  const bob = [-1, -1, 0, 0, -1, -1, 0, 0], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(8, P({
    hip: [0, HIP - 0.3 + bob[i]], lean: 9, curl: 0, tw: roll[i], fn: plant(i), ff: plant(i + 4), both: undefined, af: [-6 - roll[i] * 20, 14],
    anT: gripFor([REST[0] - 1 + roll[i] * 2, REST[1] + 3 + bob[(i + 7) % 8]], 53), w: 53, ht: bob[i] ? 2 : 0,
  }), { adv: 2 })) };
  // the chop: the axe heaved up off the floor; hung back over his hood, his weight on the rear leg and the front foot
  // light (the long hold); over the top in one stroke as he steps in, and down into the floor in front of him, the
  // edge bitten in and the poll and the top of the blade standing out of it (BITE: where it stays until it tears free).
  // The haft comes in low, under his hood
  const c0 = P({ hip: [-1, 31.5], lean: 2, curl: -2, anT: [9, 50], w: 140, both: -9, ht: -4 });
  const c1 = P({ hip: [-3, 30.5], lean: -12, curl: -8, tw: -0.4, anT: [-4, 67], w: 238, both: -9, fn: [8, 2, -12], ff: [-8, 0, 0], ht: -10, eye: 1, flap: 0 });
  const c2 = P({ hip: [2, 29.5], lean: 10, curl: 2, tw: 0.4, anT: [10, 62], w: 150, both: -9, fn: [10, 0, 0], ff: [-8, 0, 14], ht: -2 });
  const BITE = [47, 3.5];
  const c3 = P({ hip: [2, 18], lean: 24, curl: 8, tw: 0.8, anT: gripFor(BITE, 63), w: 63, headW: 45, both: -9, fn: [12, 0, 0], ff: [-10, 0, 24], ht: 8 });
  const chop = { loop: false, frames: [
    f(8, c0), f(20, c1),
    f(3, { ...c2, fanB: fan(c1, c2, 1, 1.5) }, { hit: [-22, -98, 64, 56] }),
    f(3, { ...c3, fanB: fanOf(solve(c3).shN, tipE(c2), tipE(c3), 1, 2.4, 0.52), headGap: [BITE[0], -BITE[1]] }, { hit: [17, -74, 51, 65], ev: 'bite', pt: [30, -30] }),
  ] };
  // the wrench: the head stays where it bit, on the same pixels (only the haft's angle and his body change); he sits
  // back and hauls on the haft, hauls again lower, rocks in over it to lever it, and it tears free and swings up (a
  // trail, no fan: it is no blow), and comes down to rest on the floor again
  const stuck = (w, o) => P({ ...o, w, headW: 45, both: -9, anT: gripFor(BITE, w), fn: [12, 0, 0] });
  const w0 = stuck(63, { hip: [2, 18], lean: 24, curl: 8, tw: 0.8, ff: [-10, 0, 24], ht: 12 });
  const w1 = stuck(56, { hip: [1, 21], lean: 10, curl: -2, ff: [-12, 0, 0], ht: -6 });
  const w2 = stuck(72, { hip: [-1, 15], lean: 8, curl: -4, ff: [-13, 0, 0], ht: -10, eye: 1 });
  const w3 = stuck(53, { hip: [3, 22], lean: 22, curl: 8, ff: [-9, 0, 10], ht: 4 });
  const w4 = P({ hip: [-2, 28.5], lean: -6, curl: -4, anT: [8, 52], w: 160, both: -9, fn: [11, 0, 0], ff: [-8, 0, 0], ht: -8, flap: 0 });
  const w5 = rest(0, { lean: 8 });
  const wrench = { loop: false, frames: [f(16, w0), f(10, w1), f(8, w2), f(10, w3), f(4, { ...w4, trail: { c: solve(w4).armN.hand, a: [BITE[0], -BITE[1]], b: add(solve(w4).armN.hand, snapU(dir(w4.w)), HEAD) } }, { ev: 'free', pt: [4, -59] }), f(12, w5)] };
  // hurt: rocked back on his heels, the hood snapped up, the axe's head dragged back along the floor a beat behind; a
  // step to find his feet
  const u0 = P({ hip: [-3, 31.5], lean: -10, curl: -6, anT: gripFor([35, 12], 53), w: 53, both: undefined, af: [-14, 20], ht: -12, fn: [8, 2, -14], ff: [-7, 0, 0] });
  const u1 = P({ hip: [-2, 30.5], lean: 2, curl: 0, anT: gripFor([37.5, 10.5], 53), w: 53, both: undefined, af: [-8, 16], ht: -4, fn: [5, 0, 0], ff: [-8, 2, 16] });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, rest(0, { lean: 8, fn: [7, 0, 0], ff: [-7, 0, 0], ht: -2 }))] };
  // death: the blow rocks him back, the axe's head lagging low; his knees give and he goes down onto both of them, as
  // a man kneels at the block, his hands slack on the haft. The hood sags in on nothing and the axe falls flat to the
  // floor in front of his knees (the clang); the light climbs out of the holes; he pitches forward full length and lies
  // face down, the soles of his boots at one end, the mail along his thighs, the empty hood a fold at the other
  const open = { hn: 'open', hf: 'open' };
  const KN = { fn: [-11, 0.2, 72], ff: [-13, 0.2, 72] };
  const lean = (dh, o) => P({ ...open, ...o, anT: gripFor([39, 11 + dh], 63), w: 63, both: -6 });
  const kneel = lean(0, { ...KN, hip: [-1, 16], lean: 4, curl: 8, ht: 18, eye: 2 });
  const flat = { wn: null, ...open, floorW: [20, 1.6, 90], floorBack: 1, flatAxe: 1, slack: 1 };
  const s0 = P({ ...flat, ...KN, hip: [-1, 15.5], lean: 10, curl: 10, an: [10, 6], af: [18, 6], ht: 14, helm: 'slump', eye: 3 });
  const s1 = P({ ...flat, prone: 1, hip: [6, 12], lean: 52, curl: 8, an: [60, 6], af: [64, 6], fn: [-12, 0.2, 76], ff: [-14, 0.2, 76], helm: 'slump', eye: 4 });
  const heap = P({ ...flat, prone: 1, hip: [15, 5.5], lean: 86, curl: 2, an: [-84, 0], af: [-80, 0], fn: [-12, 0.6, 84], ff: [-15, 0.6, 84], helm: 'flat', eye: 4 });
  // the light climbs out of the holes and rises; it thins as it goes but never breaks into a dotted line
  const wisp = (k) => ({ wisp: { at: [6 + Math.round(k * 3), -Math.round(44 + k * 22)], t: Math.min(0.44, k * 0.5) } });
  const death = { loop: false, frames: [
    f(4, P({ hip: [-3, 31.5], lean: -13, curl: -8, anT: gripFor([34, 12.5], 53), w: 53, both: undefined, af: [-16, 22], ht: -14, fn: [8, 2.5, -16], ff: [-7, 0, 0] })),
    f(7, P({ hip: [-2, 29], lean: 2, curl: 4, anT: gripFor([38, 10], 53), w: 53, both: undefined, af: [-2, 12], ht: 8, fn: [7, 0, 0], ff: [-9, 0, 0], eye: 2 })),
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
// the hood with nothing in it: caved in onto the collar to half its height, creased (m), its holes sagging dark; and
// lying on the floor in front of him, a deflated fold with the dark holes still cut in its top
R.HELMS.slump = { at: [6, 7], g: [
  '....nnnn......',
  '..nnnnnnnoo...',
  '.nnnnnnnnnnoo.',
  'nnnnnnnmmnnooo',
  'nnnnnnnnnmkkoo',
  'nnnnnnnnnnnkko',
  '.nnnnnnnnnnnoo',
  '.nnnnnnmnnnno.',
  '..nnnnnnmmnn..',
  '...nnnnnnnn...'] };
R.HELMS.flat = { at: [4, 0], g: [
  '....nnnooo.....',
  '..nnnnoooooo...',
  '.nnnmmookkooo..',
  'nnnnnnmnkknnoo.',
  '.nnnnnnnmmnnnn.'] };
// the finishing pass (tools/art/foes/_polish.mjs) keeps his tones as painted: its spread would climb the hood's lit
// plane to the bright wine and read raspberry, and he is lit enough not to want the dark-kind lift
export const kind = () => ({ ...R.kindOf(anims), extra: (atlas, meta) => { meta.kinds.executioner._polish = { lift: 0, spread: false }; } });
export const rig = R;

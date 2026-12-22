// The Hollow Champion (kind `hollowchamp`, atlas foe_knights) on the plate rig (tools/art/foes/_plate.mjs). A duellist
// in black steel, slighter than the rank and file: a close helm with one swept steel fin, a torn wine cloak from the
// shoulders, an estoc (a long narrow thrusting blade, a plain cross, a ball pommel). Nothing is inside
// the plate: the oath-light shows at the joints (the sight, the throat, the waist, the near elbow and knee). He keeps
// his point on you, steps back out of reach, lunges the length of a room and leaps to cut down from above. Cut down the
// first time he comes apart: the light goes out and every plate drops on its own into a heap; then the light gathers
// in it again and draws the pieces back up into him. Timing, root motion, boxes and events are the old clips' to the
// tick (src/foes/knights.js reads them).
import { armiger, TONES as AT } from './_armiger.mjs';
import { plateRig, FG, HERO, GD, LE, O, VOID, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, px, blend, snapU, litSide, unit, fanOf, quarter, dot2, L2 } from './_plate.mjs';
import { Frame, dissolve, bayer } from './_garrison.mjs';

const BK = FG.black, WN = FG.wine, ST = FG.steel;
const [SM0, SM1, SM2, SM3] = HERO.smear;
// ---- the winged helm: 0-6 black steel, k the dark of the sight, e E the oath-light, c the light below the sight.
// A close helm, round in the skull, the sight a slit with the light at its front; one steel fin sweeps back from the
// temple, low along the skull and no more than two pixels over the crown, lit along its top edge, its trailing edge
// cut in two notches (three feathers' ends)
const WINGED = { at: [9, 13], mt: [9, 0], shear: 0.18, g: [
  '5...............',
  '3556............',
  '2333566...23455.',
  '..1234466223455.',
  '.212224446455665',
  '....122224344556',
  '......1111334456',
  '.....11222334455',
  '.....12233kkkeE5',
  '.....122233344c4',
  '.....11223334455',
  '......1122333444',
  '.......11223333.',
  '........112222..'] };

// ---- the estoc: a ball pommel and a short grip behind the fist, a plain cross, a blade two pixels thick (lit along
// the side the light falls on, dark under it) drawn in to a needle point. WLEN is fist to point
const BLADE0 = 3.4, WLEN = 38;
// two pixels on whatever even step the blade is drawn at: the lit one toward the light (in front, or on top), the
// dark one behind it; tone(t, side) with t along it from the fist, side +1 lit
function line2(L, h, u, t0, t1, tone) {
  if (Math.abs(u[1]) >= Math.abs(u[0])) {
    const ya = h[1] + u[1] * t0, yb = h[1] + u[1] * t1;
    for (let y = Math.ceil(Math.min(ya, yb) - 0.5); y <= Math.floor(Math.max(ya, yb) - 0.5); y++) {
      const t = (y + 0.5 - h[1]) / u[1], x = Math.round(h[0] + u[0] * t), a = tone(t, 1), b = tone(t, -1);
      if (a) px(L, x, y, a); if (b) px(L, x - 1, y, b);
    }
  } else {
    const xa = h[0] + u[0] * t0, xb = h[0] + u[0] * t1;
    for (let x = Math.ceil(Math.min(xa, xb) - 0.5); x <= Math.floor(Math.max(xa, xb) - 0.5); x++) {
      const t = (x + 0.5 - h[0]) / u[0], y = Math.round(h[1] + u[1] * t), a = tone(t, 1), b = tone(t, -1);
      if (a) px(L, x, y - 1, a); if (b) px(L, x, y, b);
    }
  }
}
function estoc(L, h, u, p) {
  const n = p.lying ? [u[1], -u[0]] : perp(u), lit = litSide(n);
  // pommel: a ball of black steel behind the grip, lit on the light's side
  local(L, add(h, u, -5.6), u, n, 3, (a, b) => { const r = Math.hypot(a, b * 1.05); if (r > 1.75) return 0; const v = (b * lit) / 1.75 - a * 0.2; return BK[v > 0.35 ? 6 : v > -0.3 ? 4 : 2]; });
  // the grip, bound in black wire
  bar(L, h, u, -4.2, 0.6, 0.55, (t, s) => BK[s > 0 ? 4 : 2]);
  // the cross: a plain bar of black steel across the blade's root, its ends rounded off
  bar(L, add(h, u, 2), n, -3.2, 3.2, 0.5, (t, s) => (Math.abs(t) > 2.9 ? BK[3] : BK[s > 0 ? 6 : 4]));
  // the blade: steel, two pixels, the last four a single bright pixel
  line2(L, h, u, BLADE0, WLEN + 0.4, (t, side) => {
    if (t > WLEN - 4) return side > 0 ? ST[6] : 0;
    return side > 0 ? ST[t < BLADE0 + 3 ? 5 : 5] : ST[t < BLADE0 + 3 ? 2 : 3];
  });
}

// ---- the oath-light at a joint: a short slit, its core white, cyan at its ends, closed in by the darkest steel.
// eye: 0 steady, 1 flared, 2 and 3 failing, 4 out (the gap stays dark)
function slit(L, F, pts, eye = 0) {
  const P = pts.map((q) => [Math.floor(q[0]), Math.floor(q[1])]), key = new Set(P.map((q) => q[0] + ',' + q[1]));
  for (const [x, y] of P) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const xx = x + dx, yy = y + dy; if (!key.has(xx + ',' + yy) && F.img.a(xx, yy) && !L.a(xx, yy)) L.px(xx, yy, BK[0]);
  }
  P.forEach(([x, y], i) => {
    const mid = i > 0 && i < P.length - 1 || P.length < 3 && i === 0;
    const c = eye >= 4 ? VOID : eye === 3 ? O[1] : eye === 2 ? (mid ? O[2] : O[1]) : eye === 1 ? (mid ? O[4] : O[4]) : mid ? O[4] : O[3];
    L.px(x, y, c);
  });
}
// a slit of n pixels about q, along u (snapped to the grid's axes or diagonals)
const run = (q, u, n) => { const s = snapU(u), out = []; for (let i = 0; i < n; i++) out.push(add(q, s, i - (n - 1) / 2)); return out; };

const WD = 0.88, CW = 0.94;
// a level thrust's streak: one rule laid back from the point a pixel clear over the blade, two deep behind the point,
// thinning to one and breaking up toward its tail; a glint at the point (only where nothing of him is)
function thrustLines(L, F, tip, n) {
  const x = Math.round(tip[0]), y = Math.round(tip[1]), q = (xx, yy, c) => { if (!F.img.a(xx, yy)) px(L, xx, yy, c); };
  for (let i = 2; i < n; i++) {
    const t = i / n; if (t > 0.62 && bayer(x - i, y) < (t - 0.62) * 2.6) continue;
    q(x - i, y - 3, t < 0.3 ? SM3 : t < 0.62 ? SM2 : SM1);
    if (t < 0.42) q(x - i, y - 4, t < 0.18 ? SM2 : SM1);
  }
  q(x + 1, y - 1, SM3); q(x + 2, y - 1, SM2);
}
// a cut's fan: the sector the blade swept about the fist c, from the angle it left (a0, the tail) to where it is (a1),
// laid only where nothing of him is. A rim on the point's own path (white toward the blade, pale behind, in broken
// dashes at the tail), and inside it nothing but dither, thinning toward the fist and the tail
function cutFan(L, F, c, a0, a1, r0, r1) {
  const ccw = a1 < a0, R1 = Math.ceil(r1 + 1), TAU = Math.PI * 2;
  for (let y = Math.floor(c[1] - R1); y <= c[1] + R1; y++) for (let x = Math.floor(c[0] - R1); x <= c[0] + R1; x++) {
    if (F.img.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r < r0 || r > r1 + 0.3) continue;
    let an = Math.atan2(dy, dx);
    if (ccw) { while (an > a0) an -= TAU; while (an < a0 - TAU) an += TAU; } else { while (an < a0) an += TAU; while (an > a0 + TAU) an -= TAU; }
    const t = (an - a0) / (a1 - a0); if (t < 0 || t > 1) continue;
    const k = (r - r0) / (r1 - r0); let col = 0;
    if (r > r1 - 1.5) col = t > 0.72 ? SM3 : t > 0.42 ? SM2 : t > 0.1 && Math.floor(t * 30) % 3 !== 2 ? SM1 : 0;
    else { const v = t * t * k * k; if (bayer(x, y) < v * 0.6) col = v > 0.4 ? SM1 : SM0; }
    if (col) L.px(x, y, col);
  }
}
// dark steel about the helm where he is hunched under it (or it lies against him), so the plate behind it does not
// read as a second head: two pixels of the darkest steel round it, over him and not over the cloak
function darkAbout(L, F, rows, x0, y0, r = 2) {
  const m = (x, y) => { const row = rows[y - y0]; return !!row && x >= x0 && row[x - x0] !== undefined && row[x - x0] !== '.'; };
  const H = rows.length, Wr = Math.max(...rows.map((q) => q.length)), wine = new Set(WN);
  for (let y = y0 - r; y < y0 + H + r; y++) for (let x = x0 - r; x < x0 + Wr + r; x++) {
    if (m(x, y) || !F.img.a(x, y) || wine.has(F.img.get(x, y))) continue;
    let near = false; for (let dy = -r; dy <= r && !near; dy++) for (let dx = -r; dx <= r && !near; dx++) near = m(x + dx, y + dy);
    if (near) L.px(x, y, BK[1]);
  }
}
// ---- the cloak: torn wine wool from the back of the shoulders, hanging in six lengths that bend back as he moves
// (the spring `cl`), always the same length; its hem torn in tongues and one tear, its folds running down it
const CLN = 6, CSEG = 5.2, CLEN = CLN * CSEG, CW0 = [7, 9, 10.5, 12, 12.5, 13, 13.5], RAG = [0, 3, 1, 4.5, 0.5, 2.5, 1.5, 3.5];
function cloakPts(a, sw, o = {}) {
  const pts = [a]; let q = a, fw = o.fwd || 0;
  for (let i = 0; i < CLN; i++) {
    const ang = -((o.base ?? 4) + i * (2.2 + Math.abs(sw) * 0.4) + sw * (1.6 + i * 0.5)) + fw * (0.8 + i * 0.6);   // fwd: left behind as he goes back, so thrown forward
    q = add(q, dir(ang), CSEG); if (q[1] > -1) q = [q[0] - (q[1] + 1) * 0.9, -1];   // what reaches the floor lies along it
    pts.push(q);
  }
  return pts;
}
function cloakDraw(L, pts, o = {}) {
  ribbon(L, pts, o.w || CW0, (s, u) => {
    const sq = clamp((s + 1) / 2, 0, 0.999), r = RAG[Math.floor(sq * RAG.length)];
    if (u > CLEN - r) return 0;
    if (u > CLEN - 7.5 + Math.abs(s - 0.18) * 26) return 0;                                      // the tear
    if (u > CLEN - r - 1.2) return WN[1];                                                         // the frayed hem
    if (u < 3.5) return s < -0.2 ? WN[3] : WN[2];                                                // over the shoulders
    if (Math.abs(s - 0.42) < 0.12 || Math.abs(s + 0.3) < 0.1) return WN[1];                     // two folds
    if (s > 0.78) return WN[1];
    if (Math.abs(s - 0.1) < 0.16 && u > 5) return WN[3];                                         // a ridge catching the light
    return WN[2];
  }, { flat: true });
}

// ---- his harness (tools/art/foes/_armiger.mjs: every field is listed in the comment above armiger() there; the
// simulated cloth is tools/art/foes/_drape.mjs). The helm is pixelled by hand: 0-6 the metal dark to light, g h i j the
// trim, k the dark inside, c e E the oath-light, a-f cloth; `at` the top of the neck, `mt` where a crest roots.
const ARMS = { id: 'hollowchamp', drop: ['back'], Z: 1.24, M: AT.FG.black, legLift: 1, trim: AT.FG.oath, cloth: AT.FG.wine, pauld: { s: 0.9 }, seams: true,
  cape: { ramp: AT.FG.wine, len: 40, w: 15, torn: true }, tabard: { ramp: AT.FG.wine, len: 14, w: 7 },
  helmGrid: { at: [9, 13], mt: [3, 2], g: [
    '3.................',
    '234...............',
    '.2345.............',
    '..23455.44555.....',
    '...2345566666654..',
    '...33445566666554.',
    '..2334455666655544',
    '..233445ccccccc554',
    '..2233kkkkkceEek45',
    '..22334455555566..',
    '..1223344k5k5k5...',
    '..112233445554....',
    '...1122334443.....',
    '....11223333......'] } };
const R = plateRig({
  M: BK, rim: 5, wide: WD, chest: CW, armW: 1.04, pauldron: 0.8, farPauldron: 0.85, shN: -1.2, shF: 1, neck: 0.9,
  helm: WINGED,
  stand: { hip: [0, 31], lean: 6, curl: 2, anT: [13, 37], w: 104, afT: [-7, 41], fn: [8, 0, 0], ff: [-7, 0, 0] },
  wlen: WLEN,
  springs: { cl: ['neck', 0.07, 0.16, 1.2, 0.5] },
  weapon: estoc,
  // no belt: the gap between the plackart and the faulds is dark (the light shows in it)
  torso: ({ u, bl }) => (u > bl - 0.5 && u < bl + 0.6 ? BK[0] : undefined),
  back: (L, { T, g, p }) => { if (p.noCloak) return; cloakDraw(L, cloakPts(g.at(15.4, -6.4 * WD * CW), clamp(p.cl || 0, -6, 7), { fwd: p.clF }).map(T)); },
  backSep: BK[0],
  // the light at the near knee: under the poleyn, across the shin
  skirt: (L, { F, T, g, p }) => {
    const kn = g.legN.knee, us = unit(kn, g.legN.ankle), fr = (() => { const d = unit(g.legN.root, g.legN.ankle), off = sub(kn, add(g.legN.root, d, dot2(sub(kn, g.legN.root), d))); return len(off) < 0.4 ? [1, 0] : unit([0, 0], off); })();
    const q = T(add(add(kn, us, 2.4), fr, 0.2)); slit(L, F, run(q, perp(us), 2), p.eye || 0);
  },
  // at the throat under the helm, and in the gap at the waist
  over: (L, { F, T, g, p }) => {
    const e = p.eye || 0, k = 17 / 18;
    if (!p.hunch) slit(L, F, run(T(g.at(16.9 * k, 2.6 * WD * CW)), g.u2, 2), e);
    slit(L, F, run(T(g.at((2.4 - 2.6 * 0.16) * k, 2.6 * WD * CW)), g.f1, 3), e);
  },
  crest: (L, { F, head, p }) => { if (p.hunch && head) darkAbout(L, F, head.H.g, head.x, head.y); },
  // in the crook of the near elbow; and the lunge's streak and the leap's fan, laid over everything
  front: (L, { F, T, g, p }) => {
    if (p.fan) { const u0 = snapU(dir(p.fan.from)); cutFan(L, F, T(g.armN.hand), Math.atan2(u0[1], u0[0]), Math.atan2(g.wu[1], g.wu[0]), WLEN * 0.3, WLEN); }
    if (p.lines) thrustLines(L, F, T(p.lines.at), p.lines.len);
    if (p.noElbow) return;
    const a = g.armN, ua = unit(a.sh, a.el), uf = unit(a.el, a.hand), kk = sub(uf, ua);
    const q = len(kk) > 0.3 ? add(a.el, unit([0, 0], kk), 1.3) : add(a.el, ua, 0.2);
    slit(L, F, run(T(q), perp(len(kk) > 0.3 ? unit([0, 0], kk) : ua), 2), p.eye || 0);
  },
  ...armiger(ARMS),
});
const { P, solve, tipOf, stepFoot, figure } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
// the near fist placed so the point is at q (feet-relative, y up) when the blade is drawn at angle w
const fistFor = (q, w) => { const u = snapU(dir(w)); return [+(q[0] - u[0] * WLEN).toFixed(2), +(q[1] + u[1] * WLEN).toFixed(2)]; };

// ------------------------------------------------------------------------------------------------ in pieces
// Cut down, he comes apart: the light goes out and each plate drops on its own. The pieces start where his kneeling
// body holds them and end in a heap; between, each is turned and moved along the way (falling, so faster at the end),
// pushed a little apart from the others. The reform runs the same road back with the light drawing them up.
const SAB = { flat: { at: [2, 1], g: ['.3443.....', '.244551...', '.2344556..', '1233445565'] } };
const sabImg = (far) => R.G(SAB.flat.g, {}, far ? 1 : 0), sabUp = (far) => R.G(quarter(SAB.flat.g), {}, far ? 1 : 0);
const prof = {
  cuisse: (t) => [lerp(3.1, 2.4, t) * WD, (-lerp(3.5, 2.5, t) - Math.sin(t * Math.PI) * 0.5) * WD],
  greave: (t) => [lerp(2.7, 1.9, t) * WD, -(lerp(2.5, 1.9, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.6) * WD],
  upper: (t) => { const w = lerp(5, 4.4, t) * WD * 1.04 / 2; return [w, -w]; },
  fore: (t) => { const w = lerp(4.4, 3.8, t) * WD * 1.04 / 2; return [w, -w]; },
};
// the cuirass off the body: breast and back in one shell, the faulds at its foot, the gorget an open dark ring
const front18 = (u) => (u < 4 ? 4.4 : u < 7.5 ? lerp(4.4, 4.6, (u - 4) / 3.5) : u < 11.5 ? lerp(4.6, 6.6, Math.sin(((u - 7.5) / 4) * Math.PI / 2)) : u < 15.5 ? lerp(6.6, 5.2, (u - 11.5) / 4) : lerp(5.2, 3.4, (u - 15.5) / 2.6));
const back18 = (u) => (u < 4 ? -4.8 : u < 7.5 ? lerp(-4.8, -4.6, (u - 4) / 3.5) : u < 15 ? lerp(-4.6, -6.4, (u - 7.5) / 7.5) : lerp(-6.4, -3.6, (u - 15) / 3.4));
function cuirass(L, a, b, fr) {
  R.piece(L, a, b, fr, (t) => [front18(t * 18) * WD * CW, back18(t * 18) * WD * CW], {
    a0: -0.5, a1: 0.4,
    extra: (aa, bb, t, dl, dd, l) => {
      const u = t * 18;
      if (u > 16.4) return bb > -1.2 * WD && bb < 2.4 * WD ? VOID : dl < 1 ? 3 : 1;                   // the open gorget, dark inside
      if (u < 5.2) { const fl = ((5.2 - u) / 2.6) % 1; if (fl < 0.3) return 1; }                     // the faulds' lames
      if (u > 2.0 && u < 2.9) return 1;                                                              // the waist gap
      if (Math.abs(u - 7.6 - Math.max(0, bb) * 0.3) < 0.45) return 1;                                // the plackart's edge
      if (dl >= 1 && dl < 2.4 && u > 9.4 && u < 15.2) return u > 11 && u < 14 ? 6 : 5;              // the light on the breast's globe
      return null;
    },
  });
}
// a domed cop (pauldron or poleyn) about c, rx x ry along u
function cop(L, c, u, rx, ry, far) {
  const n = perp(u), lf = dot2(n, L2) >= 0 ? 1 : -1;
  local(L, c, u, n, Math.max(rx, ry) + 1, (a, b) => {
    const e = (a / rx) ** 2 + (b / ry) ** 2; if (e > 1) return 0;
    const v = (b / ry) * lf * 0.8 - (a / rx) * 0.2 * lf;
    return BK[clamp(far ? (v > 0.2 ? 3 : v > -0.4 ? 2 : 1) : v > 0.45 && e < 0.5 ? 6 : v > 0.1 ? 5 : v > -0.4 ? 3 : 2, 0, 6)];
  });
}
// a sabaton at the ankle q, its toe pointing along tq: upright on its sole, or on its back with the toe up
function sabaton(L, q, toe, far) {
  if (Math.abs(toe[1]) < Math.abs(toe[0])) { const im = sabImg(far), fl = toe[0] < 0; L.blit(im, Math.round(q[0] - (fl ? im.w - 1 - 2 : 2)), Math.round(q[1] - 1), { flip: fl }); return; }
  const im = sabUp(far); L.blit(im, Math.round(q[0] - 1), Math.round(q[1] - im.h + 2));
}
const rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
// the pieces of him as bones (world space, y down), from a pose
function bonesOf(p) {
  const g = solve(p);
  const one = (a, b, extra = {}) => ({ a, b, ...extra });
  return {
    g,
    torso: one(g.hip, g.neck, { fr: g.f1 }),
    upN: one(g.armN.sh, g.armN.el), foN: one(g.armN.el, g.armN.hand), upF: one(g.armF.sh, g.armF.el), foF: one(g.armF.el, g.armF.hand),
    thN: one(g.legN.root, g.legN.knee), shN: one(g.legN.knee, g.legN.ankle), thF: one(g.legF.root, g.legF.knee), shF: one(g.legF.knee, g.legF.ankle),
  };
}
// a bone's place: its middle, its angle and length
const placeOf = (bn) => ({ c: [(bn.a[0] + bn.b[0]) / 2, (bn.a[1] + bn.b[1]) / 2], ang: Math.atan2(bn.b[1] - bn.a[1], bn.b[0] - bn.a[0]), l: len(sub(bn.b, bn.a)) });
const boneAt = (pl) => { const u = [Math.cos(pl.ang), Math.sin(pl.ang)]; return { a: add(pl.c, u, -pl.l / 2), b: add(pl.c, u, pl.l / 2), u }; };
const angLerp = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * t; };
// where each piece lies in the heap (world space, y down): middle [x, y], angle (deg, 0 = pointing +x), and which way its front faces
const HEAP = {
  torso: { c: [-2, -10], ang: -110 },                      // the cuirass sat down on its faulds and tipped back, empty
  thF: { c: [-5, -2.6], ang: 182 }, shF: { c: [-1, -2.3], ang: 0 },          // under it
  thN: { c: [-7, -2.8], ang: 178 }, shN: { c: [-9.5, -2.3], ang: 180 },       // behind it, the sabaton toe up
  upF: { c: [-4, -5], ang: 160 }, foF: { c: [-9, -3], ang: 180 },            // behind
  upN: { c: [5, -2.8], ang: 0 }, foN: { c: [12, -2.6], ang: 0 },             // before it, the gauntlet open on the floor
};
// all of it inside the blow box the runtime gives the heap ([x - 20, y - 26, 40, 26]), the estoc's point aside
// the cloak in the heap: down the cuirass's back and bunched on the floor behind it
const CLOAK_HEAP = [-8, -14, -24, -60, 100, 104];
// a heap frame's extra lift by piece (the helm rolls on), and the explode: how far each piece is pushed off the others
const ORDER = ['shF', 'thF', 'upF', 'foF', 'torso', 'thN', 'shN', 'upN', 'foN'];
function loosePlaces(kneelP, t, spread) {
  const B = bonesOf(kneelP), out = {}, tt = t * t * (1.4 - 0.4 * t), mid = [B.g.mdl[0], B.g.mdl[1]];
  for (const k of ORDER) {
    const s = placeOf(B[k]), e = HEAP[k], ea = (e.ang * Math.PI) / 180;
    let c = [lerp(s.c[0], e.c[0], tt), lerp(s.c[1], e.c[1], tt)];
    const away = unit(mid, s.c), push = spread * Math.sin(Math.PI * Math.min(1, t * 1.1));
    c = add(c, away, push); if (c[1] > -1.5) c = [c[0], -1.5];
    const ang = angLerp(s.ang, ea, tt), turn = ang - s.ang;
    out[k] = { c, ang, l: s.l, turn, fr: k === 'torso' ? rot(B.torso.fr, turn) : null };
  }
  return out;
}
// the floor line under everything (the frame's origin is the feet)
function drawPieces(F, T, pl, o) {
  const far = (k) => k.endsWith('F'), e = o.light ?? 4;
  // the cloak: from the cuirass's shoulders, falling with it and pooling behind
  F.part((L) => {
    const tb = boneAt(pl.torso), top = add(tb.b, pl.torso.fr, -3.6 * WD * CW);
    const pts = [top]; let q = top; const lie = o.t;
    for (let i = 0; i < CLN; i++) { const ang = lerp(-6 - i * 3, CLOAK_HEAP[i], clamp(lie)); q = add(q, dir(ang), CSEG); if (q[1] > -1) q = [q[0] - (q[1] + 1) * 0.5, -1]; pts.push(q); }
    cloakDraw(L, pts.map(T), { w: CW0.map((w, i) => w * lerp(1, 0.55, clamp(lie) * clamp((i - 2) / 4))) });   // what lies on the floor is seen edge-on
  }, { sep: BK[0] });
  for (const k of ORDER) {
    const b = boneAt(pl[k]), A = T(b.a), Bq = T(b.b), u = b.u, fd = (q) => (dot2(perp(u), q) >= 0 ? perp(u) : [-perp(u)[0], -perp(u)[1]]);
    F.part((L) => {
      if (k === 'torso') { cuirass(L, A, Bq, pl.torso.fr); return; }
      if (k.startsWith('th')) { R.piece(L, A, Bq, fd([0, -1]), prof.cuisse, { far: far(k), a0: -1.2 }); cop(L, add(Bq, fd([0, -1]), 0.8 * WD), u, 2.8 * WD, 2.1 * WD, far(k)); return; }
      if (k.startsWith('sh')) { R.piece(L, A, Bq, fd([0, -1]), prof.greave, { far: far(k), a1: 0.9 }); sabaton(L, Bq, rot([1, 0], pl[k].turn), far(k)); return; }
      if (k.startsWith('up')) { R.piece(L, A, Bq, fd([0, -1]), prof.upper, { far: far(k), a0: -0.8, a1: 0.6 }); cop(L, add(A, u, 0.6), u, 3.4 * 0.8 * WD, 4 * 0.8 * WD, far(k)); cop(L, Bq, u, 1.4, 1.4, far(k)); return; }
      if (k.startsWith('fo')) { const hd = add(Bq, u, 1.6); R.piece(L, A, Bq, fd([0, -1]), prof.fore, { far: far(k), a0: -0.6, a1: 0.4 }); R.stampHand(L, hd, u, 'open', far(k)); }
    }, { sep: BK[far(k) ? 0 : 1] });
  }
  // the light left in the heap: in the waist gap and at the near elbow (never at the gorget, where it would sit by the
  // helm and read as a second face)
  if (o.light !== undefined && o.light < 4) F.part((L) => {
    const tb = boneAt(pl.torso), wq = T(add(tb.a, tb.u, 2.2)), ub = boneAt(pl.upN);
    slit(L, F, run(wq, perp(tb.u), 2), o.light); slit(L, F, run(T(add(ub.b, ub.u, -1)), perp(ub.u), 2), o.light);
  });
}
function looseFrame(p, o = {}) {
  const FW = [300, 230, 140, 180], F = new Frame(FW[0], FW[1], FW[2], FW[3]), T = (q) => F.P(q), L0 = p.loose;
  const pl = loosePlaces(L0.from, L0.t, L0.spread ?? 1.6);
  // the estoc: it was stood on its point before him; it goes over backwards about the point and lies across the heap
  // (behind the pieces: where they lie on the floor they hide it, and its point and hilt show past them)
  F.part((L) => { const ang = lerp(L0.wFrom, L0.wTo, clamp(L0.wt ?? L0.t)) /* */, u = snapU(dir(180 + ang)), wt = clamp(L0.wt ?? L0.t), pt = [L0.pt[0], -(L0.pt[1] + 1.6 * wt)], hd = add(pt, u, WLEN); estoc(L, T(hd), [-u[0], -u[1]], { lying: ang > 60 ? 1 : 0 }); }, { sep: BK[1] });
  drawPieces(F, T, pl, { t: L0.t, light: L0.light });
  // the helm, off and rolling, with dark steel round it where it lies against the plates. Lying in the heap, the light
  // in its sight is the sign he can still be struck: three pixels, cyan, white, cyan, closed in dark, beating (glow 1
  // bright, 2 dim); put out when the heap is struck
  if (L0.helm) {
    const [x, h, key] = L0.helm, H0 = R.HELMS[key], hh = { g: H0.g, at: [Math.floor(H0.g[0].length / 2), H0.g.length - 1] };
    const ey = L0.glow !== undefined ? 4 : L0.helmEye ?? 4, ec = ey >= 4 ? { e: VOID, E: VOID, c: VOID } : ey === 3 ? { e: O[1], E: O[2], c: VOID } : ey === 2 ? { e: O[2], E: O[3], c: O[1] } : {};
    const im = R.G(hh.g, { g: GD[2], G: GD[4], e: O[3], E: O[4], c: O[2], k: VOID, ...ec }), q = T([x, -h]), bx = Math.round(q[0] - hh.at[0]), by = Math.round(q[1] - hh.at[1]);
    F.part((L) => darkAbout(L, F, hh.g, bx, by));
    F.part((L) => {
      L.blit(im, bx, by);
      if (!L0.glow) return;
      const ry = hh.g.findIndex((r) => r.includes('E')), rx = hh.g[ry].indexOf('E'), C3 = L0.glow === 1 ? [O[3], O[4], O[3]] : [O[2], O[3], O[2]];
      for (let i = 0; i < 3; i++) L.px(bx + rx - 3 + i, by + ry, C3[i]);
      L.px(bx + rx - 4, by + ry, VOID); L.px(bx + rx, by + ry, VOID);
      for (const dy of [-1, 1]) for (let i = -1; i < 4; i++) { const xx = bx + rx - 3 + i, yy = by + ry + dy; if (L.a(xx, yy)) L.px(xx, yy, BK[1]); }
    }, { sep: BK[0], sepAll: true });
  }
  for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  F.finish();
  // the threads of light it draws them up by: strings rising from the pieces to the height each is going back to,
  // bright where they leave a plate, thinning upward (no outline: light has none)
  if (L0.threads) {
    const B = bonesOf(L0.from), k2 = L0.threads;
    for (const [k, dx] of [['torso', 1], ['upN', 0], ['shN', 0], ['thF', 0]]) {
      const c = T(pl[k].c), top = T(placeOf(B[k]).c), x = Math.round(c[0]) + dx, y1 = Math.round(Math.min(top[1], c[1] - 6) - 4 * k2);
      let y0 = Math.round(c[1]); while (y0 > y1 && (F.img.a(x, y0) || F.img.a(x + 1, y0))) y0--;
      for (let y = y0, i = 0; y >= y1; y--, i++) {
        const f = i / Math.max(1, y0 - y1); if (f > 0.45 && i % 4 === 3) continue;            // solid low, in short dashes higher up
        for (const [xx, c2] of [[x, f < 0.3 ? O[4] : f < 0.7 ? O[3] : O[2]], [x + 1, f < 0.3 ? O[3] : f < 0.7 ? O[2] : O[1]]]) if (!F.img.a(xx, y)) F.img.px(xx, y, c2);
      }
    }
  }
  if (o.dissolve) dissolve(F.img, o.dissolve, 5);
  return F;
}

// ------------------------------------------------------------------------------------------------ the clips
function anims() {
  // idle: on guard, side-on, the point held on you at the height of a man's face; the plate settles, the light breathes,
  // the point stirs a hand's breadth
  const idle = { loop: true, frames: [
    f(12, P({})), f(12, P({ hy: -1, eye: 1 })), f(12, P({ hy: -1, eye: 1, anT: [13, 36] })), f(12, P({ anT: [13, 36] })),
  ] };
  // walk: a light, measured step, the guard held; each foot planted on its own pixel of the floor (the distance carried
  // is placed rounded) and its heel lifted about the toe; the cloak swings a beat behind him
  const W = { adv: 2.25, x0: 8, lift: [1.8, 3.4, 1.6] };
  const plant = (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W); return j < 4 ? [W.x0 - Math.round(W.adv * j), q[1], q[2]] : j === 4 ? [q[0] + 2, q[1], q[2]] : q; };
  const bob = [0, 1, 1, 0, 0, 1, 1, 0];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(6, P({
    hip: [0, 30 + bob[i]], lean: 7, curl: 2, tw: [0.2, 0.3, 0.2, 0, -0.2, -0.3, -0.2, 0][i], fn: plant(i), ff: plant(i + 4),
    anT: [13, 36 + bob[(i + 7) % 8]], afT: [-7 + [1, 1, 0, -1, -1, -1, 0, 1][i], 40 + bob[(i + 7) % 8]],
  }), { adv: 2.25 })) };
  // back: a hop out of reach. He sits onto his heels, springs back off the front foot with the point still on you, the
  // cloak thrown forward, and lands on the rear foot, then the front
  const back = { loop: false, frames: [
    f(4, P({ hip: [-1, 28], lean: 3, curl: 1, anT: [12, 35], fn: [8, 0, 0], ff: [-7, 0, 0], ht: -2 })),
    f(6, P({ hip: [-2, 37], lean: -2, curl: -2, anT: [11, 41], fn: [9, 5, 26], ff: [-8, 6.5, -8], ht: -4, air: 1, cl: 0, clF: 12 }), { adv: -6 }),
    f(6, P({ hip: [-2, 35], lean: 0, curl: 0, anT: [12, 39], fn: [8, 5, 12], ff: [-9, 2.5, 8], ht: -2, air: 1, cl: 0, clF: 8 }), { adv: -6 }),
    f(6, P({ hip: [-2, 28], lean: 8, curl: 3, anT: [11, 35], fn: [6, 0, 0], ff: [-9, 0, 0], ht: 2 }), { adv: -2, ev: 'land', pt: [16, -31] }),
  ] };
  // lunge, a fleche: he sinks back onto a bent rear knee and chambers the estoc, the fist drawn back to the rear
  // shoulder, the elbow high, the point level on you (held: the light flares); then he drives off the planted rear foot
  // with the leg straight behind him, the front foot already off the floor; flies with both feet up behind the point;
  // lands into a long lunge, the front knee bent over the foot, the rear leg straight. He gathers himself: the rear
  // foot steps up and plants, the front foot comes back, and idle plants it. (Root motion is taken as a frame is left,
  // so a planted foot keeps its pixel of the floor: f2 at 0, f3 at 14, f4 and f5 at 26, f6 at 30.)
  // hipX(o, foot): where the hip stands (its height and lean given in o) for the rear leg to run out straight to that foot
  const hipX = (o, ft, ext = 0.985) => {
    let best = null;
    for (let x = -20; x <= 30; x++) { const g = solve(P({ ...o, hip: [x, o.hip[1]], ff: ft })), d = len(sub(g.legF.ankle, g.legF.root)) / (R.B.TH + R.B.SH); if (d <= ext && (!best || d > best.d)) best = { x, d }; }
    return best.x;
  };
  const l1 = P({ hip: [-6, 23], lean: -3, curl: -3, an: [262, -172], w: 90, afT: [2, 33], fn: [8, 0, 0], ff: [-7, 0, 0], ht: -2, eye: 1 });
  const l1h = solve(l1).armN.hand, l0 = P({ ...mix(GUARD, l1, 0.5), an: undefined, anT: [(GUARD.anT[0] + l1h[0]) / 2, (GUARD.anT[1] - l1h[1]) / 2], w: 90, eye: 0 });
  const thrust = (pt, o) => { const q = { w: 90, anT: fistFor(pt, 90), af: [-118, -12], ...o }; return P({ ...q, hip: [hipX(q, q.ff), q.hip[1]] }); };
  const l2 = thrust([66, 40], { hip: [0, 25], lean: 20, curl: 4, fn: [13, 3, -12], ff: [-5, 2, 24], ht: -4, eye: 1 });
  const l3 = thrust([71, 34], { hip: [0, 25], lean: 26, curl: 4, fn: [18, 4, -10], ff: [-11, 5, 40], ht: -6, eye: 1, air: 1 });
  const l4 = thrust([68, 34], { hip: [0, 22], lean: 28, curl: 4, fn: [18, 0, 0], ff: [-13, 0, 40], ht: -6 });
  const l5 = P({ hip: [4, 26], lean: 14, curl: 3, anT: [17, 37], w: 104, afT: [-1, 40], fn: [18, 0, 0], ff: [-6, 4, 14], ht: -2 });
  const l6 = P({ fn: [11, 3, -10], ff: [-7, 0, 0] });
  const lunge = { loop: false, frames: R.reroot([
    f(6, l0), f(14, l1),
    f(3, { ...l2, lines: { at: tipOf(l2), len: 22 } }, { adv: 14, hit: [24, -53, 42, 22] }),
    f(3, { ...l3, lines: { at: tipOf(l3), len: 26 } }, { adv: 12, hit: [30, -40, 41, 12] }),
    f(10, l4, { hit: [30, -40, 38, 12] }),
    f(10, l5, { adv: 4 }),
    f(8, l6),
  ]) };
  // leap: down into a crouch with the blade drawn back low, up off both feet, the estoc wound back over the shoulder
  // while he rises (held), brought over the top in one stroke, driven down and forward as he falls (held), and he lands
  // in a crouch with its point at the floor
  const p0 = P({ hip: [-1, 21], lean: 18, curl: 8, anT: [2, 30], w: 236, afT: [6, 30], fn: [8, 0, 0], ff: [-8, 0, 0], ht: 4 });
  const p1 = P({ hip: [0, 35], lean: 2, curl: -2, anT: [0, 58], w: 214, afT: [5, 50], fn: [5, 2.5, 30], ff: [-6, 4, 40], ht: -6, air: 1, eye: 1 });
  const p2 = P({ hip: [0, 32], lean: -6, curl: -6, anT: [-3, 63], w: 236, afT: [9, 47], fn: [8, 10, 10], ff: [-4, 7, 30], ht: -8, air: 1, eye: 1 });
  const p3 = P({ hip: [0, 32], lean: 14, curl: 6, anT: fistFor([50, 50], 76), w: 76, af: [-100, 20], fn: [9, 8, 0], ff: [-6, 5, 20], ht: 4, air: 1, eye: 1 });
  const p4 = P({ hip: [3, 30], lean: 22, curl: 6, anT: fistFor([53, 22], 56.3), w: 56.3, af: [-100, 30], fn: [10, 6, 0], ff: [-6, 4, 20], ht: 4, air: 1 });
  const p5 = P({ hip: [2, 18], lean: 28, curl: 10, anT: fistFor([34, 2], 45), w: 45, af: [-90, 40], fn: [8, 0, 0], ff: [-8, 0, 30], ht: 6 });
  const leap = { loop: false, frames: [
    f(8, p0), f(5, p1, { ev: 'jump', pt: [-2, -68] }), f(30, p2, { ev: 'air', pt: [-8, -65] }),
    f(3, { ...p3, fan: { from: p2.w } }, { hit: [-30, -100, 80, 49] }),
    f(30, p4, { hit: [21, -42, 32, 20], ev: 'fall', pt: [26, -38] }),
    f(12, p5, { ev: 'land', pt: [26, -23] }),
    f(8, P({})),
  ] };
  // hurt: knocked upright and open, the point flung up, the front foot off the floor; a step back to find his feet
  const u0 = P({ hip: [-3, 31], lean: -10, curl: -6, anT: [8, 41], w: 160, afT: [-10, 38], ht: -10, fn: [6, 2, -16], ff: [-6, 0, 0], eye: 1 });
  const u1 = P({ hip: [-3, 30], lean: -3, curl: -2, anT: [11, 38], w: 128, afT: [-8, 40], ht: -4, fn: [2, 0, 0], ff: [-8, 2, 18], eye: 2 });
  const hurt = { loop: false, frames: [f(3, u0), f(6, u1), f(6, { ...mix(u1, GUARD, 0.6), w: 104, fn: [5, 0, 0], ff: [-7, 0, 0], eye: 0, cl: 3 })] };
  // death: he reels; the point drops; his knees go and he kneels with the estoc stood on its point before him, head
  // bowed, the light guttering. Then it goes out and he comes apart: the helm drops off, the plates fall each on its
  // own and lie in a heap, the estoc going over across them. While he lies there a glimmer gathers in the heap (strike
  // it now); left, it draws him back up (the reform). The last three frames are the heap thinning away, for good
  const KPT = [26, 0], kneelW = 30, kneelHand = fistFor(KPT, kneelW);
  const kneel = P({ hip: [-2, 16], lean: 6, curl: 8, anT: kneelHand, w: kneelW, afT: [kneelHand[0] - 2, kneelHand[1] - 1], fn: [9, 0, 0], ff: [-3, 0.2, 72], ht: 16, eye: 3, hunch: 1 });
  const looseP = (t, o = {}) => ({ ...kneel, loose: { from: kneel, t, pt: KPT, wFrom: 180 + 26.57 - 180, wTo: 92, ...o } });
  const heap = (o = {}) => looseP(1, { helm: [9, 2, 'rest'], ...o });
  const death = { loop: false, frames: [
    f(4, P({ ...u0, lean: -13, curl: -8, ht: -12, fn: [6, 2.5, -16], eye: 1 })),
    f(7, P({ hip: [-3, 29], lean: 10, curl: 6, anT: [12, 30], w: 50, afT: [-4, 34], fn: [6, 0, 0], ff: [-8, 0, 0], ht: 10, eye: 2 })),
    f(5, P({ hip: [-2, 23], lean: 10, curl: 8, anT: fistFor(KPT, kneelW).map((v, i) => v + (i ? 6 : -1)), w: kneelW, afT: [6, 27], fn: [9, 0, 0], ff: [-5, 2, 40], ht: 12, eye: 2 })),
    f(10, kneel),
    f(4, looseP(0.4, { helm: [15, 21, 'nod'], wt: 0.2, spread: 5 }), { ev: 'clang', pt: [14, -13] }),
    f(4, looseP(0.72, { helm: [13, 11, 'air'], wt: 0.6, spread: 2.4 })),
    f(4, heap({ helm: [11, 3, 'rest'], glow: 1 }), { ev: 'heap', pt: [30, -11] }),
    f(5, heap({ helm: [10, 2.5, 'rest'], glow: 2 })),
    f(6, heap({ light: 3, glow: 1 })),
    f(8, heap({ light: 2, glow: 2 })),
    f(30, heap()),                                                   // struck: die() jumps here; every light out
    ...[0.3, 0.55, 0.8].map((d) => f(5, heap(), { o: { dissolve: d } })),
  ] };
  // reform: the glimmer in the heap flares, threads of it run up from each plate, and the plates rise along the road
  // they fell by and close on him kneeling; the light flares in every joint, and he stands back up on guard
  const rise = P({ hip: [-1, 27], lean: 8, curl: 6, anT: [12, 33], w: 60, afT: [-4, 35], fn: [8, 0, 0], ff: [-7, 0, 0], ht: 10, eye: 1 });
  const reform = { loop: false, frames: [
    f(20, heap({ light: 2, glow: 1 })),
    f(5, heap({ light: 1, glow: 1, threads: 0.4 })),
    f(4, looseP(0.8, { light: 1, helm: [11, 6, 'air'], helmEye: 1, threads: 0.6, wt: 0.85, spread: 0.6 })),
    f(4, looseP(0.6, { light: 1, helm: [13, 12, 'air'], helmEye: 1, threads: 0.7, wt: 0.6, spread: 0.6 })),
    f(4, looseP(0.4, { light: 0, helm: [11, 20, 'nod'], helmEye: 1, threads: 0.8, wt: 0.35, spread: 0.6 })),
    f(4, looseP(0.2, { light: 0, helm: [9, 27, 'nod'], helmEye: 1, threads: 0.9, wt: 0.12, spread: 0.6 })),
    f(4, looseP(0.06, { light: 1, helm: [8, 30, 'nod'], helmEye: 1, wt: 0, spread: 0.3 })),
    f(6, P({ ...mix(kneel, rise, 0.5), eye: 1, ht: 13, hunch: 1 })),
    f(10, rise),
    f(6, P({})),
  ] };
  return { idle, walk, back, lunge, leap, hurt, death, reform };
}
export const kind = () => ({ ...R.kindOf(anims), draw: (p, o) => (p.loose ? looseFrame(p, o) : figure(p, o)) });
export const rig = R;

import {harness} from './_recast.mjs';
// People (and things made like people) for the foes: the road's rogues, the household's servants and dolls, the coven's
// casters. Every one of them stands on the hero's own skeleton (tools/art/folkrig.mjs: his torso, arms and legs to the
// half pixel, his three-quarter view, his order of parts), so a footpad beside Lord Straker is a man of the same make.
//
//   man(cfg) + drawMan(look, pose, o)   the kit for kinds keyed on his body directly (tools/art/foes/rogues.mjs): folk-rig
//       poses, heads hand-pixelled on his skull (headOf), weapons drawn at his blade's angles in the fist, his own swings
//       lent through swing() (tools/art/humanoid.mjs heroAnim) with his crescent, comet and spike smears.
//   person(cfg) + drawWith(look, pose, o)   the older description of a costume and the garrison's pose words (hip, lean,
//       curl, an / af, anT / afT, fn / ff, ht, w, sway...), kept for the families keyed that way (servants, casters, the
//       clockwork soldier): the same words now pose his skeleton, and the costume is cut on his body.
// Skipped by the pack baker (leading _).
import { FG, ENV, HERO, clamp, lerp, hash, ribbon, dir, add, sub, len, mid, unit, R, tone, lit, round, flat, seg, dot, inE, inPoly, f, VOID, paintHead, Frame, Img, C, grid, dissolve, figure, smear, robe, INK, blend } from './_garrison.mjs';
import { B0, STAND, solve as fsolve, drawLeg, drawArm, drawNeck, drawWrap, planes, belt, panel, headSet, bodyPt, edgeAt, rb, mix } from '../folkrig.mjs';
import { band, clipBelow, vlerp } from '../rig.mjs';
import { heroAnim } from '../humanoid.mjs';
import { ANGLES, snapA, TR } from '../hero.mjs';

export { B0, STAND, planes, belt, panel, bodyPt, edgeAt, rb, mix, drawWrap, band, vlerp, heroAnim, ANGLES, snapA };
const mt = (M, v) => M[clamp(Math.floor(clamp(v) * (M.length - 0.6)), 0, M.length - 1)];
export const cloth = (M, o = {}) => (s, u, x, y, nx, ny) => tone(M, lit(s, nx, ny) * (o.k ?? 0.9) + (o.bias ?? 0.05));
const ix = (Rm, i) => Rm[clamp(i, 0, Rm.length - 1)], rnd = Math.round;
const midOf = (Rm) => clamp(Math.floor((Rm.length - 1) / 2), 1, Math.max(1, Rm.length - 2));

// ================================================================================================ the hero's body
// The trunk: the hero's (folkrig drawTorso), scaled by B.tk for a boy or a doll. S.torso(c) colours a cell.
function torsoOn(L, F, g, p, S) {
  const k = S.B.tk || 1, tw = g.tw, br = p.br || 0, op = p.open || 0, wd = S.B.wd || 0, belly = S.B.belly || 0, c0 = F.P(bodyPt(g, 8 * k, 0)), r = 22 * k + 8;
  L.fill(c0[0] - r, c0[1] - r, c0[0] + r, c0[1] + r, (x, y) => {
    const w = [x + 0.5 - F.ox - g.hip[0], y + 0.5 - F.oy - g.hip[1]], u = (w[0] * g.up[0] + w[1] * g.up[1]) / k, v = (w[0] * g.fr[0] + w[1] * g.fr[1]) / k;
    if (u < -1.6 || u > 17.6) return 0;
    const sh = 6.2 + tw * 0.8 + br * 0.4 + op * 1.1 + wd;
    const back = (u < 4 ? -5 : u < 11 ? lerp(-5, -6, (u - 4) / 7) : u < 13 ? lerp(-6, -6.8 - tw * 0.6, (u - 11) / 2) : u < 15.6 ? -6.8 - tw * 0.6 : lerp(-6.8 - tw * 0.6, -3.6, (u - 15.6) / 2)) - (u < 15.6 ? wd : wd * clamp((17.6 - u) / 2));
    const front = (u < 4 ? 4.4 : u < 13 ? lerp(4.4, 5.4 + br * 0.4 + op * 0.6, (u - 4) / 9) : u < 15.8 ? lerp(5.4 + br * 0.4 + op * 0.6, sh - wd, (u - 13) / 2.8) : lerp(sh - wd, 4, (u - 15.8) / 1.8)) + (u < 15.8 ? wd : wd * clamp((17.6 - u) / 1.8)) + belly * Math.max(0, 1 - ((u - 6) / 6) ** 2);
    if (v < back || v > front) return 0;
    return S.torso({ u, v, back, front, e: edgeAt(u, tw, op), p, tw });
  });
}

// ---- heads: hand-pixelled on his skull (tools/art/folk_heads.mjs: ten columns by eleven rows, brow on row 4, the eye
// on row 5, the nose a pixel proud on row 6, the mouth on row 8, the neck under column 10). rows face right.
// a s m l L = skin, dark to light; 1..5 hair; U u v beard or stubble; A B C D hat, hood or helm; T its trim; V W a mask;
// r brow; w e the eye; N M the mouth. Three angles are cut by sliding rows (folkrig headSet); the fourth, lying on his
// back, is the same grid laid on its side by a quarter turn (cells keep their places: nothing is resampled).
export function headOf(rows, o) {
  const K = o.skin, n = K.length, sk = [K[n - 5] ?? K[0], K[n - 4], K[n - 3], K[n - 2], K[n - 1]];
  const five = (Rm) => (Rm.length >= 6 ? Rm.slice(Rm.length - 5) : Rm), hr = five(o.hair || K), bd = o.beard || hr, ht = o.hat || hr, vl = o.mask || ht;
  const leg = { a: sk[0], s: sk[1], m: sk[2], l: sk[3], L: sk[4], 1: hr[0], 2: hr[1], 3: hr[2], 4: hr[3], 5: hr[4] ?? hr[3], U: bd[0], u: bd[1], v: bd[2],
    A: ht[0], B: ht[1], C: ht[2], D: ht[3] ?? ht[2], T: o.trim ?? ht[2], V: vl[Math.max(0, vl.length - 3)], W: vl[vl.length - 2], X: vl[Math.max(0, vl.length - 4)], r: o.brow ?? hr[0], ...(o.legend || {}) };
  const [ew, ep] = o.eye || [C('#f4f0ff'), C('#1b1024')];
  const faces = { n: { w: ew, e: ep, N: sk[3], M: sk[0] }, blink: { w: sk[1], e: sk[0], N: sk[3], M: sk[0] }, atk: { w: sk[1], e: ep, N: sk[0], M: C('#fbfcff') },
    hurt: { w: sk[0], e: sk[0], N: C('#7a2f38'), M: C('#2a0d14') }, dead: { w: sk[1], e: sk[0], N: sk[3], M: sk[0] }, ...(o.faces ? o.faces(sk, leg) : {}) };
  const extra = o.top || 0, pivot = [10, 11 + extra], H = headSet(rows, leg, faces, pivot, { top: 3 + extra, jaw: 8 + extra });
  const w = Math.max(...rows.map((r) => r.length)), side = Array.from({ length: w }, (_, r) => rows.map((row) => row[w - 1 - r] || '.').join(''));
  H.tilt.lie = {}; for (const [k, map] of Object.entries(faces)) H.tilt.lie[k] = grid(side, { ...leg, ...map });
  H.liePivot = [pivot[1], w - 1 - 10]; H.eyeRow = rows.findIndex((r) => r.includes('w'));
  return H;
}

// ---- his smears (tools/art/hero.mjs bakeHero): what the eye is given instead of the weapon on the one frame it moves too
// fast to draw. A crescent for a blade or a club, a round-headed comet for a mace, a spike for a thrust.
const rad = (d) => (d * Math.PI) / 180, mixv = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const dseg = (px, py, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1, t = clamp(((px - a[0]) * dx + (py - a[1]) * dy) / l2); return Math.hypot(px - a[0] - dx * t, py - a[1] - dy * t); };
function sweepPath(T, h0, h1, a0, a1, reach, N = 40) { const pts = []; for (let s = 0; s <= N; s++) { const t = s / N, a = rad(lerp(a0, a1, t)), h = mixv(h0, h1, Math.min(1, t * 1.15)), u = [Math.cos(a), -Math.sin(a)]; pts.push({ t, h: T(h), u, tip: T(add(h, u, reach)) }); } return pts; }
function crescent(img, path, reach, o = {}) {
  const N = path.length - 1, th = (t) => reach * (o.thick ?? 0.38) * Math.pow(t, 1.25) + 0.9 * t, inner = path.map((p) => add(p.tip, p.u, -th(p.t))), last = path[N];
  img.poly([...path.map((p) => p.tip), ...inner.slice().reverse()], (x, y) => {
    const px = x + 0.5, py = y + 0.5; let best = 0, bd = Infinity; for (let s = 0; s <= N; s++) { const d = dseg(px, py, inner[s], path[s].tip); if (d < bd) { bd = d; best = s; } }
    const p = path[best], t = p.t, dout = Math.hypot(px - p.tip[0], py - p.tip[1]);
    if (t < 0.46) { if (Math.floor(dout / 1.5) % 2 === 1) return 0; if (t < 0.2 && ((x + y) & 1)) return 0; }
    if (dseg(px, py, inner[N], last.tip) < 2.1) return TR[3];
    if (dout < 1.6) return TR[t > 0.5 ? 3 : t > 0.24 ? 2 : 1];
    return TR[t > 0.74 ? 2 : t > 0.44 ? 1 : 0];
  });
  rb(img, [add(last.h, last.u, 3), add(last.tip, last.u, -th(1) + 1)], [2, 2], () => TR[3], { flat: true });
  rb(img, [add(last.h, last.u, 1), add(last.h, last.u, 3)], [2, 2], () => TR[2], { flat: true });
}
const remnant = (img, path, from = 0.4) => { for (const p of path) { if (p.t < from) continue; const x = Math.floor(p.tip[0]), y = Math.floor(p.tip[1]); if (p.t > 0.78 || ((x + y) & 1) === 0) img.px(x, y, TR[p.t > 0.78 ? 1 : 0]); } };
function comet(img, path, head) {
  const N = path.length - 1, c = path.map((p) => add(p.h, p.u, head)), r = (t) => 0.5 + 3.4 * Math.pow(t, 0.85), end = c[N], b = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 };
  for (const q of c) { b.x0 = Math.min(b.x0, q[0] - 6); b.y0 = Math.min(b.y0, q[1] - 6); b.x1 = Math.max(b.x1, q[0] + 6); b.y1 = Math.max(b.y1, q[1] + 6); }
  img.fill(b.x0, b.y0, b.x1, b.y1, (x, y) => {
    const px = x + 0.5, py = y + 0.5, de = Math.hypot(px - end[0], py - end[1]); if (de < 2.6) return TR[3]; if (de < 4.3) return TR[2];
    let best = -1, bm = 1; for (let s = 0; s <= N; s++) { const m = Math.hypot(px - c[s][0], py - c[s][1]) / r(path[s].t); if (m < bm) { bm = m; best = s; } }
    if (best < 0) return 0; const t = path[best].t;
    if (t < 0.5 && ((bm > 0.35 && bm < 0.7) || (t < 0.22 && ((x + y) & 1)))) return 0;
    return TR[t > 0.8 ? (bm < 0.5 ? 3 : 2) : t > 0.5 ? (bm < 0.45 ? 2 : 1) : t > 0.25 ? 1 : 0];
  });
  rb(img, [add(path[N].h, path[N].u, 2), add(end, path[N].u, -3)], [1.4, 1.4], () => TR[1], { flat: true });
}
function flash(img, c, r) { const cx = Math.floor(c[0]), cy = Math.floor(c[1]); for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const m = Math.abs(x) + Math.abs(y); if (m <= r) img.px(cx + x, cy + y, m < r ? TR[3] : TR[2]); } }
function spike(img, p0, p1, o = {}) {
  const d = sub(p1, p0), l = len(d) || 1, u = [d[0] / l, d[1] / l], n = [-u[1], u[0]], hw = (e) => lerp(o.w ?? 2, 0.45, e);
  const poly = []; for (let i = 0; i <= 8; i++) poly.push(add(add(p0, u, (l * i) / 8), n, hw(i / 8))); for (let i = 8; i >= 0; i--) poly.push(add(add(p0, u, (l * i) / 8), n, -hw(i / 8)));
  img.poly(poly, (x, y) => { const w = sub([x + 0.5, y + 0.5], p0), e = (w[0] * u[0] + w[1] * u[1]) / l, s = Math.abs(w[0] * n[0] + w[1] * n[1]); if (e < 0.16 && ((x + y) & 1)) return 0; return s < 0.62 ? TR[e > 0.3 ? 3 : 2] : TR[e > 0.55 ? 2 : e > 0.25 ? 1 : 0]; });
  for (const [e, off, ln, c] of [[0.05, 3.2, 0.2, 0], [0.24, -3.4, 0.26, 1], [0.5, 2.6, 0.13, 1]]) rb(img, [add(add(p0, u, l * e), n, off), add(add(p0, u, l * (e + ln)), n, off)], [1, 1], () => TR[c], { flat: true });
  flash(img, p1, 2);
}
const boxOf = (img, F) => { const b = img.bounds(); return b ? [b.x - F.ox, b.y - F.oy, b.w, b.h] : null; };

// the fist's grip point (where his weapon sits: a pixel past the wrist, on the pixel's centre) and the allowed angle
// nearest the keyed one that keeps a weapon of this reach off the floor
const gripOf = (arm) => { const fd = sub(arm.hand, arm.el), fl = len(fd) || 1, h = add(arm.hand, fd, 1.2 / fl); return [Math.floor(h[0]) + 0.5, Math.floor(h[1]) + 0.5]; };
function angleOf(p, hc, reach) {
  const wi = p.wi ?? snapA(p.w ?? 24); if (p.air || p.lie || hc[1] + ANGLES[wi].u[1] * reach <= -1) return wi;
  let b = wi, bd = 999; ANGLES.forEach((a, i) => { if (hc[1] + a.u[1] * reach > -1) return; const d = Math.abs(((ANGLES[wi].deg - a.deg + 540) % 360) - 180); if (d < bd) { bd = d; b = i; } }); return b;
}

// ---- a man. cfg: B (build: folkrig B0 with wd, k, belly...), skin, legs, ti, boot, bi, bootKind, sleeve, si, sleeveKind,
// cuff, glove, stud, buckle, torso(c), head (headOf), headSep, skirt: [{ R, top, tv, back, front, hem, ... }] (folkrig
// panel), hooks cape / back / over / collar / front (L, T, g, p, ctx), weapons: { name: { reach, head, draw(L, h, u, n, p) } },
// wN (what the near fist holds unless the pose's wn says otherwise), wF / wfn the same for the far hand.
export function man(cfg) { const B = { ...B0, ...(cfg.B || {}) }; return { ...cfg, B, man: true, frame: cfg.frame || [208, 172, 96, 140] }; }
const shapeOf = (s, d) => (s === 'splay' ? 'open' : s === 'grip' ? 'fist' : s || d);
export function drawMan(S, p, o = {}) {
  const [fw, fh, fox, foy] = S.frame, F = new Frame(fw, fh, fox, foy), B = S.B, g = fsolve(p, B), T = (q) => F.P(q), k = B.k || 1, br = p.br || 0, wd = B.wd || 0;
  const ha = p.ha ?? (p.lean || 0) * 0.6 + (p.hd || 0), hk = p.headK === 'lie' || ha < -60 ? 'lie' : p.headK === 'back' || ha < -11 ? 'up' : ha < 9 ? 'level' : 'down';
  const ctx = { F, g, T, p, S, hk }, sepOf = (Rm) => Rm[0];
  g.at = (u, v = 0) => bodyPt(g, u, v);
  const armO = (far) => ({ S: S.sleeve, si: S.si ?? 2, skin: S.skin, sleeve: S.sleeveKind || 'full', cuff: S.cuff, shape: shapeOf(far ? p.handF : p.handN, far ? 'open' : 'fist'), glove: S.glove, k: k * (S.armK || 1), stud: S.stud });
  const legO = { R: S.legs, boot: S.boot, kind: S.bootKind || 'tall', ti: S.ti, bi: S.bi, k, buckle: S.buckle };
  // what a fist holds: the grip a pixel past the wrist, the weapon at one of his blade's angles, knuckles over the grip
  const held = (far) => {
    const name = far ? (p.wfn === undefined ? S.wF : p.wfn) : p.wn === undefined ? S.wN : p.wn, W = name && S.weapons && S.weapons[name]; if (!W) return null;
    const arm = far ? g.armF : g.armN, hc = gripOf(arm), wi = angleOf(far ? { ...p, wi: undefined, w: p.wf ?? 24 } : p, hc, W.reach), u = ANGLES[wi].u, n = [u[1], -u[0]];
    return { W, hc, u, n, far, tip: add(hc, u, W.reach) };
  };
  const hN = held(false), hF = held(true);
  const drawHeld = (L, h) => { if (!h) return; const q = T(h.hc); h.W.draw(L, q, h.u, h.n, p, ctx);
    if (h.W.knuckles !== false) { const G = S.glove || S.skin, t = G.length - 1 - (h.far ? 1 : 0); for (const [s, c] of [[1.3, G[t - 1]], [0.3, G[t - 1]], [-0.7, G[t - 2]], [-1.7, ix(G, t - 3)]]) L.px(...add(add(q, h.n, s), h.u, 0.2), c); L.px(...add(add(q, h.n, 0.4), h.u, 1.2), G[t - 2]); L.px(...add(add(q, h.n, 0.4), h.u, -0.9), G[t - 2]); } };
  const kit=harness(F,g,p,T);
  kit?.back();
  const farArm = (L) => { if(kit)kit.arm(L,g.armF,true);else drawArm(L, T, g.armF, true, armO(true)); if (!p.sm || !hF) drawHeld(L, hF); };
  if (!kit && S.cape) F.part((L) => S.cape(L, T, g, p, ctx), { sep: S.capeSep });
  if (S.back) F.part((L) => S.back(L, T, g, p, ctx), { sep: S.backSep });
  if (!p.afFront) F.part(farArm);
  F.part((L) => kit ? kit.leg(L,g.legF,true) : drawLeg(L, T, g.legF, true, legO), { sep: sepOf(S.legs) });
  F.part((L) => kit ? kit.leg(L,g.legN,false) : drawLeg(L, T, g.legN, false, legO), { sep: sepOf(S.legs) });
  if(!kit) for (const s of [].concat(S.skirt || [])) F.part((L) => { const hx = g.hip[0], ln = (p.lean || 0) * 0.14, tv = s.tv || [-5 - wd, 4.4 + wd + br * 0.3];
    if (Math.abs(p.lean || 0) > 55) return;   // lying or thrown: the skirt is the trunk's own hem
    panel(L, T, g, [s.top ?? 3.4, tv[0], tv[1]], [hx - s.back + ln + (p.sk || 0), hx + s.front + ln * 2 + (p.sk || 0) * 0.4, Math.min(s.hem, -g.hip[1] - 4)], s.R, { base: s.base ?? 2, lit: s.lit ?? 0.72, dark: s.dark ?? 0.22, folds: s.folds || [[0.4, 0.3, 0.05, -1], [0.7, 0.78, 0.04, -1]], hemBand: s.trim ? 1.6 : 0, hemBand2: s.trim }); }, { sep: s.R[0] });
  if (S.neck !== false) F.part((L) => drawNeck(L, T, g, S.skin, { w: B.neck || 5 * k }));
  F.part((L) => kit ? kit.chest(L) : torsoOn(L, F, g, p, S), { sep: sepOf(S.sleeve) });
  if (S.over) F.part((L) => S.over(L, T, g, p, ctx), { sep: S.overSep });
  const Hd = S.head, tl = Hd.tilt[hk], him = tl[p.face || 'n'] || tl.n, hb = T(add(add(g.neck, g.up, 3.3 * (B.tk || 1)), g.fr, 0.6)), pv = hk === 'lie' ? Hd.liePivot : Hd.pivot;
  const hx = rnd(hb[0] - pv[0]), hy = rnd(hb[1] - pv[1] + (p.hy || 0));
  F.part((L) => kit ? kit.head(L,hb) : L.blit(him, hx, hy), { sep: S.headSep ?? ix(S.skin, S.skin.length - 5) });
  ctx.headAt = add(g.neck, g.up, 8);
  if (S.collar) F.part((L) => S.collar(L, T, g, p, ctx), { sep: S.collarSep });
  if (p.afFront) F.part(farArm, { sep: sepOf(S.sleeve), sepAll: true });
  F.part((L) => kit ? kit.arm(L,g.armN,false) : drawArm(L, T, g.armN, false, armO(false)), { sep: sepOf(S.sleeve) });
  if (hN && !p.sm) { const wl = F.layer(); F.part((L) => { drawHeld(L, hN); wl.blit(L, 0, 0); }, { sep: hN.W.sep }); F.wl = wl; }
  if (S.front) F.part((L) => S.front(L, T, g, p, ctx));
  if (!p.air) clipBelow(F.img, F.oy);
  if (o.dissolve) dissolve(F.img, o.dissolve, o.seed || 5);
  F.finish({ color: INK });
  // the smear and what is left of it the frame after: laid over the finished figure, never outlined
  const W = hN && hN.W, hc = hN && hN.hc;
  if (W && (p.sm || p.rm)) {
    const im = new Img(F.w, F.h), q = p.sm || p.rm, h0 = gripOf(fsolve(q.prev, B).armN);
    if (p.sm && q.thrust) spike(im, T(add(h0, hN.u, 2)), T(add(hc, hN.u, W.reach + 3)), { w: W.reach < 24 ? 1.7 : 2.1 });
    else if (p.sm) { const path = sweepPath(T, h0, hc, q.a[0], q.a[1], W.reach); if (W.head) comet(im, path, W.head); else crescent(im, path, W.reach, { thick: W.thick ?? 0.4 }); }
    else if (q.thrust) flash(im, T(add(hc, hN.u, W.reach + 1)), 1);
    else remnant(im, sweepPath(T, gripOf(fsolve(q.prev0, B).armN), h0, q.a[0], q.a[1], W.head || W.reach), 0.45);
    if (!p.air) clipBelow(im, F.oy);
    F.img.blit(im, 0, 0); if (p.sm) F.hitBox = boxOf(im, F);
  }
  if (W && !F.hitBox) { const t = hN.tip, b = [Math.min(hc[0], t[0]) - 3, Math.min(hc[1], t[1]) - 3, Math.abs(t[0] - hc[0]) + 6, Math.abs(t[1] - hc[1]) + 6].map(Math.round); if (b[3] < 16) { b[1] = Math.round(b[1] + b[3] / 2 - 8); b[3] = 16; } F.hitBox = b; }
  F.pts = { hand: hc || g.armN.hand, handF: g.armF.hand, tip: hN ? hN.tip : g.armN.hand, head: ctx.headAt, chest: bodyPt(g, 12, 2) };
  F.g = g; F.ctx = ctx;
  return F;
}

// ---- his animations, lent to a foe. swing(name, o) -> frames for bakeFamily: [f(dur, pose, { hit })].
//   o.d       ticks per frame (else his own times o.slow): a foe is slower than he is
//   o.tell    extra ticks held on the wind-up (frame o.tellAt, default 0) so the player can read it
//   o.hits    which of his frames strike (default: the ones that do for him)
//   o.all     pose fields laid over every frame;  o.each(i, pose) -> fields for one frame
const bare = (p) => { const { smear: _s, hit: _h, rem: _r, sm: _a, rm: _b, ...q } = p; return q; };
export function swing(name, o = {}) {
  const H = heroAnim(name, { slow: o.slow || 1 }), P = H.map((h, i) => ({ ...bare(h.pose), wi: snapA(h.pose.w), ...(h.pose.gone ? { wn: null } : {}), ...(o.all || {}), ...((o.each && o.each(i, h.pose)) || {}) }));
  return H.map((h, i) => {
    const p = { ...P[i] }, sm = h.pose.smear;
    if (sm && i > 0) p.sm = { a: Array.isArray(sm) ? sm : [H[i - 1].pose.w, h.pose.w], prev: P[i - 1], thrust: !Array.isArray(sm) };
    else if (h.pose.rem && i >= 2 && H[i - 1].pose.smear) { const s1 = H[i - 1].pose.smear; p.rm = { a: Array.isArray(s1) ? s1 : [H[i - 2].pose.w, H[i - 1].pose.w], prev: P[i - 1], prev0: P[i - 2], thrust: !Array.isArray(s1) }; }
    const hit = o.hits ? o.hits.includes(i) : h.hit;
    return f((o.d ? o.d[i] : h.d) + (i === (o.tellAt ?? 0) ? o.tell || 0 : 0), p, hit ? { hit: true } : {});
  });
}
// any of his other animations as frames (hurt, flinch, deathAir, deathLand, run...): o.d, o.slow, o.all, o.each as above
export function lend(name, o = {}) { const H = heroAnim(name, { slow: o.slow || 1 }); return H.map((h, i) => f(o.d ? o.d[i] : Math.min(h.d, o.cap ?? 40), { ...bare(h.pose), wi: snapA(h.pose.w ?? 24), ...(o.all || {}), ...((o.each && o.each(i, h.pose)) || {}) })); }
// a man's stance on his skeleton, hands keyed his way (hn / hf: the hand from the shoulder)
export const STANDM = { hip: [-0.6, STAND - 0.3], lean: 2, tw: 0, fn: [6.5, 3, 0], ff: [-6, 3, 0], an: [-8, 12], af: [9, 14], hd: 0, face: 'n', br: 0, handN: 'fist', handF: 'open', heroIK: true, w: 24 };
// breathing: the breath in the chest and shoulders, a blink on the way out (as the folk of Bellmourn stand)
export const breathe = (base, o = {}) => { const b = { ...base, br: 1, sy: 1, lean: (base.lean ?? 2) - 0.7, ...(o.b || {}) }; return { loop: true, frames: [f(o.d ?? 26, base), f(8, mix(base, b, 0.5)), f(o.d ?? 26, b), f(5, { ...b, face: 'blink' }), f(8, mix(b, base, 0.5))] }; };
// a planted foot whose heel peels: the toe stays where it stood
const footNeed = (p) => { const r = rad(p), s = Math.sin(r), c = Math.cos(r); return Math.max(-2.6 * s + 3 * c, 6.2 * s + 3 * c, 1.4 * c + 6.4 * s); };
export const peel = (x0, p) => { const r = rad(p); return [x0 + 6.4 - (6.4 * Math.cos(r) - 3 * Math.sin(r)), footNeed(p), p]; };
// A walk on his skeleton. n frames; S px travelled in a cycle (S / n a frame: the planted foot goes back by exactly
// that much, so it never skates); the heel strikes, the weight lands and the hip dips, the heel peels, the leg swings
// through; the arms counter-swing (o.arms false keeps them where the base has them). o.fx(ph, i) -> extra fields.
export function stride(base, o = {}) {
  const n = o.n ?? 8, S = o.stride ?? 26, half = n / 2, H = base.hip[1], k = o.k ?? 1, out = [];
  const foot = (q) => { q = ((q % n) + n) % n;
    if (q < half) { const t = q / half, x = lerp(S / 4, -S / 4, t); return t < 0.01 ? [x, 3 * k, -(o.heel ?? 12)] : t > 0.7 ? peel(x, (t - 0.7) * (o.peel ?? 70)) : [x, 3 * k, 0]; }
    const t = (q - half) / half, e = t * t * (3 - 2 * t); return [lerp(-S / 4, S / 4, e) + Math.sin(t * Math.PI) * (o.reach ?? 1.5), 3 * k + Math.sin(Math.pow(t, 0.8) * Math.PI) * (o.lift ?? 5), lerp(o.toe ?? 34, -(o.heel ?? 12), Math.pow(t, 0.7))]; };
  for (let i = 0; i < n; i++) {
    const ph = i / n, c = Math.cos(ph * Math.PI * 2), bob = -Math.cos(ph * Math.PI * 4) * (o.bob ?? 0.7), sw = o.swing ?? 16;
    const p = { ...base, hip: [base.hip[0] + (o.hx ?? 0.6), H - (o.sink ?? 0) + bob], lean: (base.lean ?? 2) + (o.lean ?? 3) + Math.sin(ph * Math.PI * 4) * 0.8, tw: (o.tw ?? 0.3) * c, fn: foot(i), ff: foot(i + half) };
    if (o.arms !== false && !base.hn) p.an = [base.an[0] - sw * c, base.an[1] + 10 - 6 * c];
    if (o.arms !== false && !base.hf) p.af = [base.af[0] + sw * c, base.af[1] + 10 + 6 * c];
    out.push(f(Array.isArray(o.dur) ? o.dur[i % o.dur.length] : o.dur ?? 8, { ...p, ...(o.fx ? o.fx(ph, i, p) : {}) }, { adv: S / n }));
  }
  return { loop: true, frames: out };
}
// cloth that hangs from him (a cloak, a hood's tail): every frame gets ck, the sweep it has that frame (deg behind
// straight down), from how the body under it moves, a beat late
export function drape(an, o = {}) {
  const fr = an.frames, n = fr.length, x = (i) => fr[i].p.hip[0] + (fr[i].p.lean || 0) * 0.28; let s = o.rest ?? 6, go = 0;
  const pass = () => fr.forEach((q, i) => { const j = an.loop ? (i + n - 1) % n : Math.max(0, i - 1), v = i === 0 && !an.loop ? 0 : x(i) - x(j) + (fr[j].adv || 0), t = (o.rest ?? 6) + clamp(v * (o.k ?? 5), -50, 60) + (fr[i].p.lean || 0) * 0.5; s = lerp(s, t, 0.55); go += 1; q.p = { ...q.p, ck: Math.round(s) + (an.loop ? Math.round(Math.sin((i / n) * Math.PI * 4 - 1) * (o.rip ?? 2)) : 0) }; });
  pass(); if (an.loop) pass();
  return an;
}
// a cloak for man(): hung from the shoulders behind him, four joints, each answering the sweep a little more
export const cloakOf = (Rm, length = 20, o = {}) => (L, T, g, p) => {
  if (Math.abs(p.lean || 0) > 60) { const a = bodyPt(g, 15, -5.5), b = bodyPt(g, 1, -6.5); rb(L, [T(a), T([b[0], Math.min(b[1], -1.6)])], [4, 3], () => Rm[1], { flat: true }); return; }   // lying on it
  const ck = p.ck ?? 6, a0 = bodyPt(g, 15.4, -4.6), sg = length / 4, pts = [a0]; let q = a0;
  for (let i = 0; i < 4; i++) { q = add(q, dir(-(ck * (0.5 + i * 0.22)) - (o.back ?? 4)), sg); q = [q[0], Math.min(q[1], -1.4)]; pts.push(q); }
  const ws = [o.w0 ?? 8, 9.4, 10.6, 11.4, 11.6].map((w, i) => (pts[i][1] > -1.8 ? Math.min(w, 3.4) : w)), b = o.base ?? 2;
  rb(L, pts.map(T), ws, (s, u, x, y, nx, ny) => { const fv = nx > 0 ? s : -s; if (u > length - 2.2 && ((x >> 1) + (o.seed ?? 0)) % 3 === 0) return 0;
    if (fv < -0.5) return ix(Rm, b - 1); if (Math.abs(fv - lerp(-0.05, 0.1, u / length)) < 0.1 && u > 5) return ix(Rm, b - 1); return fv > 0.62 && u < 9 ? ix(Rm, b + 1) : ix(Rm, b); }, { flat: true });
};

// ================================================================================================ the older words
// cfg: k (scale), coat (torso ramp), shirt (the front strip), vest, apron, belt, sleeve, skin (hands and face), glove,
// legs (trouser ramp), shins, foot [style, ramp], dress { R, ... } (a robe to the floor), tails (coat tails ramp), head
// (a painted head, below), the hooks of the garrison's figure (cape, back, mid0, skirt, chest, mid, headOver, front) and
// its weapons (look.weapons[name](F, hand, u, n, pose, ctx)).
const SY = STAND / 26.5;   // the old stance stood 26.5 px at the hip; his stands 31.5
const LIT = [0.18, 0.36, 0.55, 0.74, 0.92], IDX = [0, 1, 2, 3, 4];
export function person(cfg) {
  const k = cfg.k || 1, B = {
    T: 17 * k, UA: 8.6 * k, FA: 8.2 * k, TH: 12.6 * k, SH: 12.2 * k, ANK: 3, neck: 2.4 * k,
    tw: [9.4 * k, 8.2 * k, 10.4 * k, 11 * k], aw: [4.2 * k, 3.6 * k, 3.6 * k, 3.2 * k], lw: [5.6 * k, 4.8 * k, 4.2 * k, 3.6 * k], shD: 1.6 * k, shN: -1.2 * k, shF: 2 * k, tv: 0.6 * k, ...(cfg.B || {}),
  };
  const FB = { ...B0, torso: 17 * k, ua: 8.5 * k, fa: 7.5 * k, th: 15 * k, sh: 14.5 * k, shN: 4.6 * k, shF: 5.2 * k, shDrop: 2.4 * k, k, tk: k, ...(cfg.FB || {}) };
  const Co = cfg.coat, bl = B.T * 0.62, sz = Math.max(150, Math.round(190 * k));
  const look = {
    B, FB, folk: true, k, cfg, frame: cfg.frame || [sz + 60, Math.round(sz * 0.9) + 14, (sz + 60) >> 1, Math.round(sz * 0.9) - 16],
    torso: cfg.torso || function (t, s, v) {
      if (cfg.collar && t < 2.2 * k) return cfg.collar[s > 0 ? 3 : 2];
      if (cfg.belt && t > bl && t < bl + 2) return s > 0.2 && s < 0.5 ? ENV.gold[4] : cfg.belt[s < -0.3 ? 1 : 2];
      if (cfg.apron && s > -0.1 && t > (cfg.apronFrom ?? 3) * k) return tone(cfg.apron, v * 0.7 + 0.3);
      if (cfg.shirt && s > 0.15 && s < 0.62 && t < (cfg.shirtTo ?? 9) * k) return cfg.shirt[t < 1.2 ? 2 : Math.abs(s - 0.4) < 0.08 && t > 2 ? 1 : 3];
      if (cfg.vest && s > -0.2 && t < bl + 1) return (cfg.buttons && Math.abs(s - 0.55) < 0.09 && (t | 0) % 3 === 1) ? ENV.gold[4] : tone(cfg.vest, v * 0.85 + 0.1);
      if (cfg.buttons && !cfg.vest && Math.abs(s - 0.5) < 0.09 && (t | 0) % 3 === 1 && t < B.T) return ENV.gold[4];
      return mt(Co, v * 0.9 + 0.05);
    },
    skirt: cfg.skirt || (cfg.tails ? (L, g, T, p) => {   // coat tails, swinging behind
      const sw = p.sway || 0, a = g.at(1, -2.4 * k), b = [a[0] - 3 * k - sw, a[1] + 17 * k];
      ribbon(L, [T(a), T(mid(a, b)), T(b)], [5.4 * k, 5.4 * k, 4 * k], (s) => cfg.tails[s < -0.3 ? 0 : s > 0.4 ? 2 : 1], { flat: true });
    } : null),
    robe: cfg.dress || null,
    head: { paint: cfg.head, neck: 2.2 * k, tilt: 0.3 },
    weapons: cfg.weapons || {}, wN: cfg.wN, wF: cfg.wF,
    back: cfg.back, mid: cfg.mid, mid0: cfg.mid0, chest: cfg.chest, front: cfg.front, cape: cfg.cape, reach: cfg.reach, headOver: cfg.headOver,
  };
  // where a weapon's point is in a pose (for the smears and the anchors the garrison's baker takes)
  look.tip = cfg.tip || ((_g, p) => { const g = fsolve(toFolk(look, p), FB), wn = p.wn === undefined ? look.wN : p.wn; return add(g.armN.hand, dir(p.w ?? 90), (look.reach || {})[wn] ?? 20); });
  return look;
}
// the garrison's pose words on his skeleton
const HAND = { claw: 'open', mitt: 'big', gaunt: 'big', none: 'fist' };
function toFolk(look, p) {
  const k = look.k, ft = (q, d) => (q ? [q[0] * SY, 3 * k + q[1] * SY, q[2] || 0] : d), tg = (q) => (q ? [q[0] * SY, -q[1] * SY] : undefined), curl = p.curl || 0;
  const o = { hip: [p.hip[0] * SY, p.hip[1] * SY], lean: (p.lean || 0) + curl * 0.6, an: p.an || [10, 20], af: p.af || [-10, 20], hnA: tg(p.anT), hfA: tg(p.afT), elN: p.anB, elF: p.afB,
    fn: ft(p.fn, [3 * SY * k, 3 * k, 0]), ff: ft(p.ff, [-3 * SY * k, 3 * k, 0]), air: p.air, handN: HAND[p.hn] || p.hn, handF: HAND[p.hf] || p.hf };
  if (p.both !== undefined && p.w !== undefined) { const u = dir(p.w); o.both = [u[0] * p.both, u[1] * p.both]; }
  return o;
}
function figureFolk(look, p, o = {}) {
  const cfg = look.cfg, k = look.k, FB = look.FB, [fw, fh, fox, foy] = look.frame, F = new Frame(fw, fh, fox, foy), fp = toFolk(look, p), g = fsolve(fp, FB), T = (q) => F.P(q);
  g.at = (u, v = 0) => bodyPt(g, u * (FB.torso / look.B.T), v); g.u1 = g.u2 = g.up; g.f1 = g.f2 = g.fr; g.mdl = bodyPt(g, FB.torso / 2, 0);
  const ctx = { F, g, T, p, B: look.B, look, o }, Co = cfg.coat, SL = cfg.sleeve || Co, LG = cfg.legs || Co, sep = look.sep ?? INK;
  const ftR = (cfg.foot && cfg.foot[1]) || HERO.leather.slice(0, 4), skin = cfg.skin || HERO.skin, glove = cfg.glove || skin;
  const wn = p.wn === undefined ? look.wN : p.wn, wf = p.wfn === undefined ? look.wF : p.wfn;
  const drawW = (name, arm, a, near) => { if (!name || !look.weapons[name]) return; const h = T(arm.hand), u = dir(a ?? 90), wl = F.layer();
    const proxy = { part: (fn, oo) => F.part((L) => { fn(L); wl.blit(L, 0, 0); }, oo), layer: () => F.layer(), w: F.w, h: F.h, ox: F.ox, oy: F.oy, P: (q) => F.P(q) };
    look.weapons[name](proxy, h, u, [-u[1], u[0]], p, ctx); if (near) F.wl = wl; };
  const armO = (far) => ({ S: SL, si: midOf(SL), skin, cuff: cfg.cuff, shape: (far ? fp.handF : fp.handN) || HAND[cfg.hand] || cfg.hand || 'open', glove, k });
  const leg = (l, far) => (L) => {
    const sh = cfg.shins;
    drawLeg(L, T, l, far, { R: LG, ti: midOf(LG), boot: sh || ftR, bi: midOf(sh || ftR), kind: sh ? 'tall' : cfg.foot && cfg.foot[0] === 'boot' ? 'short' : 'shoe', k });
    if (sh) { const a = (l.pitch * Math.PI) / 180, fa = [Math.cos(a), Math.sin(a)], fb = [-fa[1], fa[0]], Q = (x, y) => T(add(add(l.ankle, fa, x), fb, y)), bi = midOf(ftR) - (far ? 1 : 0);
      L.poly([Q(-2.4, -0.4), Q(2.2, -0.6), Q(6.4, 1.3), Q(6.6, 3), Q(-2.7, 3)], (x, y) => { const w = sub([x + 0.5, y + 0.5], T(l.ankle)), ly = w[0] * fb[0] + w[1] * fb[1]; return ly > 2 ? ix(ftR, bi - 1) : ix(ftR, bi + (ly < 0.8 ? 1 : 0)); }); }
  };
  const S = { B: FB, torso: (c) => { const s = clamp(((c.v - c.back) / Math.max(1, c.front - c.back)) * 2 - 1, -1, 1); return look.torso((17 - c.u) * k, s, LIT[planes(IDX, c, 2)], 0, 0, p); } };
  const kit=harness(F,g,p,T);
  kit?.back();
  if (!kit && look.cape && !o.noCape) F.part((L) => look.cape(L, g, T, p, ctx), { sep });
  if (look.back) look.back(F, ctx);
  if (p.wfBack) drawW(wf, g.armF, p.wf);
  if (!o.noArmF) F.part((L) => kit ? kit.arm(L,g.armF,true) : drawArm(L, T, g.armF, true, armO(true)), { sep });
  if (!p.wfBack && !p.wfFront) drawW(wf, g.armF, p.wf);
  if (!o.noLegs) { F.part(kit ? L=>kit.leg(L,g.legF,true) : leg(g.legF, true), { sep }); F.part(kit ? L=>kit.leg(L,g.legN,false) : leg(g.legN, false), { sep }); }
  if (!kit && look.robe) F.part((L) => robe(L, g, T, look.robe.R, { ...look.robe, sway: p.sway || 0 }), { sep });
  if (!kit && look.skirt) F.part((L) => look.skirt(L, g, T, p, ctx), { sep });
  if (look.mid0) look.mid0(F, ctx);
  if (cfg.neck !== false) F.part((L) => drawNeck(L, T, g, skin, { w: 5 * k }));
  F.part((L) => kit ? kit.chest(L) : torsoOn(L, F, g, fp, S), { sep, sepAll: true });
  if (!kit && look.chest) F.part((L) => look.chest(L, g, T, p, ctx));
  if (!o.noHead && look.head) {
    const hk = p.head || 'level', hq = add(add(add(g.neck, g.up, look.head.neck), g.fr, 0.4 * k), [p.hx || 0, -(p.hy || 0)]);
    if (kit) F.part(L=>kit.head(L,T(hq)),{sep});
    else if (look.head.paint) F.part((L) => paintHead(L, T(hq), (p.ht || 0) + look.head.tilt * ((p.lean || 0) + (p.curl || 0)), (x, y, S2) => look.head.paint(x, y, S2, p, hk)), { sep, sepAll: true });
    if (!kit && look.headOver) F.part((L) => look.headOver(L, T(hq), hk, p, ctx), { sep });
    ctx.headAt = hq;
  }
  if (look.mid) look.mid(F, ctx);
  if (p.wfFront) drawW(wf, g.armF, p.wf);
  if (!p.wOver) drawW(wn, g.armN, p.w, true);
  if (!o.noArmN) F.part((L) => kit ? kit.arm(L,g.armN,false) : drawArm(L, T, g.armN, false, armO(false)), { sep, sepAll: true });
  if (p.wOver) drawW(wn, g.armN, p.w, true);
  if (look.front) look.front(F, ctx);
  if (p.fx) for (const fx of p.fx) F.part((L) => fx(L, T, g, p, ctx));
  if (p.smear) F.part((L) => { for (const m of p.smear) smear(L, m.pts.map(T), m.w, m.R); if (F.wl) F.wl.blit(L, 0, 0); });
  if (o.clip !== false && !p.air) clipBelow(F.img, F.oy);
  if (o.dissolve) dissolve(F.img, o.dissolve, o.seed || 3);
  F.finish({selout:!kit});
  if (o.clip !== false && !p.air) for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0);
  F.g = g; F.ctx = ctx; F.pts = { hand: g.armN.hand, handF: g.armF.hand, head: ctx.headAt, chest: g.at(look.B.T * 0.7, 2) };
  return F;
}

// ------------------------------------------------------------------------------------------------ heads
// head space: x forward, y down, origin the top of the neck; the skull's centre about (0.8, -6.2), 4.6 x 5.4 at k 1.
// head(o): the skull lit by the one light, a nose, an eye, an ear; o.hair (ramp) and o.cut ('crop' | 'bun' | 'wig' | 'long'
// | 'bob' | 'none'), o.eye ('dot' | 'button' | 'glow' + o.eyeC | 'none' | 'slit'), o.over(x, y, S) painted first (hats,
// masks), o.mouth, o.cheek (porcelain blush), o.crack
export function head(o) {
  const k = o.k || 1, Sk = o.skin, Hr = o.hair, cx = 0.8 * k, cy = -6.2 * k, rx = 4.6 * k, ry = 5.4 * k;
  return (x, y, S, p, hk) => {
    if (o.over) { const c = o.over(x, y, S, p, hk); if (c) return c; if (c === null) return 0; }
    const inH = inE(x, y, cx, cy, rx, ry) || (inE(x, y, cx + 2.4 * k, cy + 3.2 * k, 2.6 * k, 2.4 * k) && o.jaw !== false), nose = o.nose !== false && inE(x, y, cx + rx - 0.2, cy + 1 * k, 1.3, 1.1);
    if (Hr && o.cut !== 'none') {
      const top = y < cy - ry * 0.35 + (x < cx ? 0 : (x - cx) * 0.36), back = x < cx - rx * 0.3 && y < cy + ry * (o.cut === 'long' || o.cut === 'bob' ? 0.9 : 0.4);
      if (o.cut === 'bun' && inE(x, y, cx - rx * 0.95, cy - ry * 0.75, 2.2 * k, 2 * k)) return S(Hr, x, y, cx - rx, cy - ry, 2.4, 2.2, 0.05);
      if (o.cut === 'wig' && (inE(x, y, cx - 0.6, cy - 0.6, rx + 1.2, ry + 0.6) && (top || x < cx - 0.5)) ) return (((x + y * 0.4) * 0.8 | 0) & 1) ? S(Hr, x, y, cx, cy - 2, rx + 1, ry, 0.12) : S(Hr, x, y, cx, cy - 2, rx + 1, ry, -0.04);
      if (o.cut === 'wig' && inE(x, y, cx - rx * 0.6, cy + ry * 0.7, 1.8, 1.8)) return S(Hr, x, y, cx - rx * 0.6, cy + ry * 0.7, 2, 2, 0);
      if (o.cut === 'long' && x < cx - 1 && y > cy && y < cy + ry * 1.7 && x > cx - rx - 1.4) return S(Hr, x, y, cx - 2, cy + 3, 3, 6, -0.05);
      if (o.cut === 'bob' && inE(x, y, cx - 0.8, cy, rx + 1, ry + 0.4) && (top || (x < cx + 0.6 && y < cy + ry * 0.75))) return S(Hr, x, y, cx, cy - 1, rx + 1, ry, 0.02);
      if (inH && (top || back)) return S(Hr, x, y, cx, cy - 1, rx, ry, 0.04);
    }
    if (!inH && !nose) return 0;
    const ex = cx + rx * 0.58, ey = cy - 0.4 * k;
    if (o.eye !== 'none') {
      if (o.eye === 'glow' && Math.abs(x - ex) < 1 && Math.abs(y - ey) < 0.7) return o.eyeC[o.eyeC.length - 1];
      if (o.eye === 'button' && inE(x, y, ex - 0.2, ey, 1.2, 1.2)) return o.eyeC ? o.eyeC[1] : VOID;
      if (o.eye === 'slit' && Math.abs(y - ey) < 0.5 && x > ex - 1.4 && x < ex + 1) return VOID;
      if ((o.eye || 'dot') === 'dot' && Math.abs(x - ex) < 0.6 && y > ey - 0.9 && y < ey + 0.7) return VOID;
    }
    if (o.crack && Math.abs((x - cx) * 0.6 + (y - cy) - 0.8 + Math.sin(x * 1.7) * 0.6) < 0.35 && x > cx - 1 && y < cy + 2) return Sk[1];
    if (o.cheek && inE(x, y, ex - 0.6, ey + 2.4, 1.2, 0.8)) return o.cheek;
    if (o.mouth && Math.abs(y - (cy + 3.4 * k)) < 0.5 && x > cx + 1.6 && x < cx + rx - 0.4) return o.mouth;
    if (o.ear !== false && inE(x, y, cx - 0.6, cy + 0.4, 0.9, 1.3)) return Sk[Math.max(0, Sk.length - 4)];
    return S(Sk, x, y, cx, cy, rx, ry, o.bias ?? 0.04, !!o.shine);
  };
}

// ------------------------------------------------------------------------------------------------ the anim grammar
export const STANDF = { hip: [0, 26.5], lean: 2, curl: 1, an: [12, 30], af: [-6, 26], fn: [3.5, 0, 0], ff: [-3.5, 0, 0], w: 120 };
export const idleOf = (base, o = {}) => ({ loop: true, frames: [f(o.d ?? 14, base), f(o.d ?? 12, { ...base, hip: [base.hip[0], base.hip[1] - 0.4], sway: 1, ...(o.a || {}) }), f(o.d ?? 14, { ...base, hip: [base.hip[0], base.hip[1] - 0.7], curl: (base.curl || 0) + 1.5, ht: 4, ...(o.b || {}) }), f(o.d ?? 12, { ...base, hip: [base.hip[0], base.hip[1] - 0.3], sway: -1, ...(o.c || {}) })] });
export const hurtOf = (base, o = {}) => ({ loop: false, frames: [
  f(3, { ...base, hip: [-2, base.hip[1] - 0.5], lean: base.lean - 14, curl: -6, ht: -20, sway: 3, an: [-10, 50], af: [-30, 40], ...o.a }),
  f(6, { ...base, hip: [-3, base.hip[1] - 1.5], lean: base.lean - 8, curl: -2, ht: -8, sway: 4, ...o.b }),
  f(6, { ...base, hip: [-1, base.hip[1] - 0.5], lean: base.lean + 2, ht: 4, sway: -1, ...o.c }),
] });
// a fall: struck back, the knees go, down on the back; lies, and breaks up (o.burst: the frame events for the kind)
export function fallOf(base, o = {}) {
  const h = base.hip[1];
  const down = { ...base, hip: [-10, 5.4], lean: -84, curl: -6, an: [150, 20], af: [170, 10], fn: [8, 1, 0], ff: [4, 0.5, 0], ht: -10, sway: 3, ...o.down };
  return { loop: false, frames: [
    f(4, { ...base, hip: [-2, h - 0.5], lean: base.lean - 16, curl: -8, ht: -24, sway: 4, an: [-20, 60], af: [-40, 50], ...o.a }),
    f(8, { ...base, hip: [-4, h - 2], lean: base.lean - 22, curl: -8, ht: -16, sway: 4, an: [-30, 40], af: [-50, 40], ff: [-7, 0, 20], ...o.b }),
    f(6, { ...base, hip: [-6, h * 0.62], lean: -36, curl: -10, ht: -10, an: [-60, 30], af: [-70, 20], fn: [6, 0, 0], ff: [-4, 0, 10], sway: 3, ...o.c }, { ev: o.ev1 }),
    f(5, { ...base, hip: [-8, Math.max(8, h * 0.3)], lean: -62, curl: -8, ht: -8, an: [120, 30], af: [150, 20], fn: [9, 2, 0], ff: [4, 4, 0], sway: 2, ...o.d }),
    f(6, down, { ev: o.ev2 ?? 'thud' }),
    f(o.lie ?? 34, { ...down, ht: -4 }),
    ...[0.3, 0.55, 0.8].map((d) => f(5, { ...down, ht: -4 }, { o: { dissolve: d } })),
  ] };
}
// the figure with a knocked-off part (a hat, a head) lying where the pose says: p.off = { x, y, d, paint }
export function drawWith(look, p, o = {}) {
  if (look.man) return drawMan(look, p, o);
  const F = (look.folk ? figureFolk : figure)(look, p, { ...o, dissolve: 0 });
  if (p.off) { const G = new Frame(F.w, F.h, F.ox, F.oy); G.part((L) => paintHead(L, [G.ox + p.off.x, G.oy - p.off.y], p.off.d, p.off.paint || ((x, y, S2) => look.head.paint(x, y, S2, {}, 'level')))); G.finish({ selout: false }); F.img.blit(G.img, 0, 0, { under: !p.offOver }); }
  if (o.mirror) { const im = Img.from(F.img); for (let y = 0; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, im.get(2 * F.ox - x, y)); }
  if (o.dissolve) dissolve(F.img, o.dissolve, 5);
  return F;
}
export const cyc = (ph) => Math.cos(ph * 6.2832), syc = (ph) => Math.sin(ph * 6.2832);
// scaled pose (for a kind drawn bigger or smaller than the harness's k 1 numbers)
export const sc = (p, k) => ({ ...p, hip: [p.hip[0] * k, p.hip[1] * k], fn: p.fn && [p.fn[0] * k, p.fn[1] * k, p.fn[2] || 0, p.fn[3]], ff: p.ff && [p.ff[0] * k, p.ff[1] * k, p.ff[2] || 0, p.ff[3]] });

// The Bulwark Knight (kind `shieldknight`, atlas foe_knights), repainted on its own rig. Empty plate walked by the
// oath-light: a great helm with a gilt cross and a night-blue mantling, a globose breastplate, fanned couters and
// poleyns, and the castle's cracked bell on a heater he keeps square to you. Everything is drawn in the space of the
// bone it rides on (plates as contours with banded metal light, helm, shield, gauntlets and sabatons pixelled by hand as
// grids), so trim never slides off its plate. The clips keep the old timing, root motion, blows and events exactly
// (src/foes/knights.js reads them); only the drawing and the poses are new.
import { FG, ENV, HERO, C, clamp, lerp, hash, bayer, grid, Img, Frame, ribbon, dir, add, sub, len, ikp, blend, LIGHT, R, unit, perp, mid, dissolve, paintHead, inE, inPoly, f } from './_garrison.mjs';

const S = FG.steel, NB = FG.nightblue, O = FG.oath, GD = ENV.gold, LE = HERO.leather, WN = FG.wine, WD = ENV.wood, SM = HERO.smear;
const VOID = C('#0e0814'), INKD = C('#140d1f');
const L2 = [LIGHT[0], LIGHT[1]], LZ = LIGHT[2];
const dot2 = (a, b) => a[0] * b[0] + a[1] * b[1];
const px = (L, x, y, c) => L.px(Math.floor(x), Math.floor(y), c);
const on = (L, q, c) => { const x = Math.floor(q[0]), y = Math.floor(q[1]); if (L.a(x, y)) L.px(x, y, c); };

// ------------------------------------------------------------------------------------------------ painting helpers
// every pixel whose centre lies within ext of q0, in the frame (u along, n across): fn(a, b, x, y) -> colour or 0
function local(L, q0, u, n, ext, fn) {
  const x0 = Math.floor(q0[0] - ext), x1 = Math.ceil(q0[0] + ext), y0 = Math.floor(q0[1] - ext), y1 = Math.ceil(q0[1] + ext);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const dx = x + 0.5 - q0[0], dy = y + 0.5 - q0[1], c = fn(dx * u[0] + dy * u[1], dx * n[0] + dy * n[1], x, y);
    if (c) L.px(x, y, c);
  }
}
// polished plate across a rounded piece: s -1 (away from the light) .. 1 (towards it), the light's own slant k = n.L.
// Hard bands: the reflected rim on the shadow edge, a dark reflection core, the mid plane, the lit plane, a glint.
function plate(s, k, o = {}) {
  const sc = clamp(s, -1, 1), v = k * sc + Math.sqrt(Math.max(0, 1 - sc * sc * 0.94)) * LZ + (o.bias || 0);
  let i = v > 1.02 ? 6 : v > 0.88 ? 5 : v > 0.7 ? 4 : v > 0.44 ? 3 : v > 0.12 ? 2 : 1;
  if (o.rim !== false && sc * Math.sign(k || 1) < -0.8 && i < 3) i = 2;   // light thrown back up off the floor
  if (o.spec === false && i > 5) i = 5;
  return clamp(i + (o.far ? -1 : 0), 0, 6);
}
// a grid with chars as steel tones 0..6, plus a char map of its own; `far` lowers every steel tone a step
const steelMap = (far = 0) => Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((i) => [String(i), S[clamp(i - far, 0, 6)]]));
const G = (rows, extra = {}, far = 0) => grid(rows, { ...steelMap(far), ...extra });

// ------------------------------------------------------------------------------------------------ the skeleton
// Pose fields (feet at y = 0, x forward, heights up): hip [x, h], lean, curl (the chest bent further), tw (shoulders
// turned: + the sword shoulder comes forward, - the shield shoulder drives), an near arm [upper, bend] (dir() degrees:
// 0 down, 90 forward, 180 up) or anT [x, h] a hand target, w the sword's angle, sd [x, h] the shield's centre and st its
// lean (deg, + top forward), fn / ff near and far foot [x, ankle h, pitch], ht the helm's nod, sway (cloth), ml (the
// mantling's lag), scab (the scabbard's swing).
const B = { T: 18, UA: 9, FA: 8.4, TH: 13.6, SH: 13.4, ANK: 3 };
export function solve(p) {
  const hip = [p.hip[0], -p.hip[1]], u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0)), f1 = perp(u1), f2 = perp(u2), tw = p.tw || 0;
  const mdl = add(hip, u1, B.T / 2), neck = add(mdl, u2, B.T / 2);
  const shN = add(add(neck, u2, -2.4), f2, -1.6 + tw * 1.6), shF = add(add(neck, u2, -2.8), f2, 2.4 - tw * 0.8 + (p.drive || 0));
  const arm = (sh, a, tgt, bend) => {
    if (tgt) { const r = ikp(sh, [tgt[0], -tgt[1]], B.UA, B.FA, bend); return { sh, el: r.mid, hand: r.end }; }
    const el = add(sh, dir(a[0]), B.UA); return { sh, el, hand: add(el, dir(a[0] + a[1]), B.FA) };
  };
  const armN = arm(shN, p.an || [20, 80], p.anT, p.anB ?? 1);
  const sd = p.sd || [12, 33], sc = [sd[0], -sd[1]], grip = add(sc, [-2.5, 1]);
  const armF = arm(shF, null, [grip[0], -grip[1]], p.afB ?? 1);
  const leg = (root, f) => { const r = ikp(root, [f[0], -f[1] - B.ANK], B.TH, B.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  const at = (u, v = 0) => (u < B.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mdl, u2, u - B.T / 2), f2, v));
  return { hip, mdl, neck, u1, u2, f1, f2, at, shN, shF, armN, armF, sc, grip, legN: leg(add(hip, f1, 0.8), p.fn || [5, 0, 0]), legF: leg(add(hip, f1, -1), p.ff || [-6, 0, 0]) };
}

// ------------------------------------------------------------------------------------------------ legs
// which way a limb's front lies: away from the line through its ends, on the side its middle joint stands out
function frontOf(a, m, b, fallback) {
  const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d)));
  if (len(off) < 0.4) return fallback;
  return unit([0, 0], off);
}
const neg = (v) => [-v[0], -v[1]];
// a plate along a bone: prof(t, a) -> [front edge, back edge] across it (front +). Tones go by pixel distance from the
// lit edge and from the shadowed one, so the bands run clean and parallel the way they would be laid by hand: the lit
// edge, a glint one pixel in, the body, the shadow, the dark edge. extra(a, b, t, dl, dd) may set a tone (or 0).
function piece(L, p0, p1, fr, prof, o = {}) {
  const F = o.far ? 1 : 0, u = unit(p0, p1), l = len(sub(p1, p0)), n0 = perp(u), n = dot2(n0, fr) >= 0 ? n0 : neg(n0);
  const litFront = o.lit ?? dot2(n, L2) > -0.2;
  local(L, p0, u, n, l + 7, (a, b) => {
    if (a < (o.a0 ?? -0.5) || a > l + (o.a1 ?? 0.5)) return 0; const t = clamp(a / l), [bf, bb] = prof(t, a);
    if (b > bf || b < bb) return 0;
    const dl = litFront ? bf - b : b - bb, dd = litFront ? b - bb : bf - b;
    const x = o.extra && o.extra(a, b, t, dl, dd); if (x !== undefined && x !== null) return x === 0 ? 0 : S[clamp(x - F, 0, 6)];
    const i = dl < 1 ? 4 : dl < 2 && (!o.glint || o.glint(t)) ? 5 : dd < 1 ? 1 : dd < (o.shade ?? 2.1) ? 2 : 3;
    return S[clamp(i - F, 0, 6)];
  });
}
function drawLeg(L, T, g, lg, far) {
  const F = far ? 1 : 0, hip = T(lg.root), kn = T(lg.knee), an = T(lg.ankle);
  const fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);   // knee-cap side (pixel space: y down)
  const lt = len(sub(kn, hip));
  // cuisse: full under the faulds, narrowing to the knee, a lame across it above the poleyn
  piece(L, hip, kn, fr, (t) => [lerp(3.1, 2.4, t), -lerp(3.5, 2.5, t) - Math.sin(t * Math.PI) * 0.5], { far, a0: -1.5, glint: (t) => t > 0.12 && t < 0.62,
    extra: (a, b, t, dl, dd) => (a > lt - 2.4 && a < lt - 1.4 ? (dl < 1 ? 3 : 1) : null) });
  // greave: a straight shin, the calf swelling behind it, a narrow ankle
  piece(L, kn, an, fr, (t) => [lerp(2.3, 1.7, t), -(lerp(2.2, 1.8, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.3)], { far, a1: 0.9, glint: (t) => t > 0.14 && t < 0.7,
    extra: (a, b, t, dl, dd) => (t < 0.1 ? (dl < 1.5 ? 3 : 1) : null) });
  // poleyn: an almond cop over the knee, a ribbed fan on its outer side
  {
    const ut = unit(hip, kn), us = unit(kn, an), ax = unit([0, 0], add(ut, us)), n0 = perp(ax), n = dot2(n0, fr) >= 0 ? n0 : neg(n0), lf = dot2(n, L2) > -0.2 ? 1 : -1;
    local(L, add(kn, n, -1.6), ax, n, 5, (a, b) => {
      const r = Math.hypot(a * 0.95, b * 1.2); if (r > 3 || b > 1) return 0;
      const ang = Math.atan2(a, -b), rib = r > 1.2 && Math.abs(((ang + 3.2) % 0.95) - 0.47) < 0.16;
      return S[clamp((rib ? 1 : a < -0.4 ? 3 : 2) - F, 0, 6)];
    });
    local(L, add(kn, n, 0.9), ax, n, 4, (a, b) => {
      const e = (a / 2.8) ** 2 + (b / 2.1) ** 2; if (e > 1) return 0;
      const v = -a / 2.8 * 0.7 + (b / 2.1) * lf * 0.7;
      return S[clamp((v > 0.35 && e < 0.5 ? 5 : v > -0.25 ? 4 : v > -0.7 ? 3 : 1) - F, 0, 6)];
    });
  }
  // sabaton
  const ft = SABATON[lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat'][far ? 1 : 0];
  L.blit(ft.im, Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}
// sabatons: lames over the instep, a pointed toe. Drawn with the ankle at `at`
const SAB = {
  flat: { at: [2, 0], g: ['.3442....', '.23454...', '.234553..', '12334555.', '.11122234'] },
  tip: { at: [2, 0], g: ['.344..', '.23453.', '.234554', '..12345', '...1123'] },
  heel: { at: [2, 0], g: ['.344...5', '.2345545', '.23444..', '.1122...'] },
};
const SABATON = Object.fromEntries(Object.entries(SAB).map(([k, v]) => [k, [0, 1].map((far) => ({ im: G(v.g, {}, far), at: v.at }))]));

// ------------------------------------------------------------------------------------------------ the torso
// In its own space: u up the spine from the hip (0) to the neck (18), v forward. A globose breastplate with its keel,
// three faulds under it, a sword belt slung low across the hips, the gorget at the throat.
const back = (u) => (u < 4 ? -4.8 : u < 7.5 ? lerp(-4.8, -4.6, (u - 4) / 3.5) : u < 15 ? lerp(-4.6, -6.4, (u - 7.5) / 7.5) : lerp(-6.4, -3.6, (u - 15) / 3.4));
const front = (u) => (u < 4 ? 4.4 : u < 7.5 ? lerp(4.4, 4.6, (u - 4) / 3.5) : u < 11.5 ? lerp(4.6, 6.6, Math.sin(((u - 7.5) / 4) * Math.PI / 2)) : u < 15.5 ? lerp(6.6, 5.2, (u - 11.5) / 4) : lerp(5.2, 3.4, (u - 15.5) / 2.6));
function drawTorso(L, T, g, p) {
  const c0 = T(g.mdl), belt = (v) => 2.4 - v * 0.16;   // the belt slants down to the front
  L.fill(Math.floor(c0[0] - 16), Math.floor(c0[1] - 16), Math.ceil(c0[0] + 16), Math.ceil(c0[1] + 16), (x, y) => {
    const w = sub([x + 0.5, y + 0.5], T([0, 0])), q = [w[0], w[1]];
    // lower frame (hip -> waist), upper frame (waist -> neck): the curl bends the chest over
    const d0 = sub(q, g.hip); let u = dot2(d0, g.u1), v = dot2(d0, g.f1);
    if (u > B.T / 2) { const d1 = sub(q, g.mdl); u = B.T / 2 + (d1[0] * g.u2[0] + d1[1] * g.u2[1]); v = d1[0] * g.f2[0] + d1[1] * g.f2[1]; }
    if (u < -0.6 || u > B.T + 0.4) return 0;
    const bk = back(u), fr = front(u); if (v < bk || v > fr) return 0;
    const s = (v - (bk + fr) / 2) / ((fr - bk) / 2);   // -1 back .. 1 front
    const df = fr - v, db = v - bk;
    // the sword belt, slung low and slanting to the front, its gilt buckle
    const bl = belt(v); if (u > bl - 0.8 && u < bl + 0.9) { if (v > 1.4 && v < 3.4) return GD[u > bl ? 4 : 2]; return LE[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
    // faulds: two lames, each shadowed under the one above and lit along its roll
    if (u < 5.2) { const f = ((5.2 - u) / 2.6) % 1; if (f < 0.34) return S[db < 1 ? 0 : 1]; if (f > 0.7 && df < 5) return S[df < 1 ? 3 : 4]; return S[db < 1 ? 1 : df < 1 ? 3 : 2 + (df < 3.5 ? 1 : 0)]; }
    // gorget
    if (u > 16.3) return S[u < 17.1 ? (db < 2 ? 2 : 4) : db < 2 ? 1 : 3];
    // the plackart: the lower plate, its upper edge arching up to the front
    const pk = 7.2 + Math.max(0, v) * 0.32;
    if (u < pk) { if (u > pk - 0.8) return S[df < 2.5 ? 5 : 4]; return S[db < 1 ? 1 : db < 2.5 ? 2 : df < 1 ? 3 : 3]; }
    if (u < pk + 0.8) return S[1];
    // the breastplate: the side in shadow, the keel, the front plane facing the light with its glint
    const ridge = 1.2 + (u - 8) * 0.1;
    if (v > ridge - 0.5 && v < ridge + 0.5 && u > 9.5 && u < 15.6) return S[5];
    if (v > ridge) { const hx = (u - 12.8) / 2.2, hy = (v - (ridge + 2.2)) / 1.4, hl = hx * hx + hy * hy; if (df < 1) return S[3]; if (hl < 0.3) return S[6]; if (hl < 1) return S[5]; return S[4]; }
    if (db < 1) return S[1];
    if (u > 15.2) return S[3];
    return S[v > ridge - 2.4 ? 3 : 2];
  });
}

// ------------------------------------------------------------------------------------------------ arms
function drawArm(L, T, a, g, far, o = {}) {
  const F = far ? 1 : 0, sh = T(a.sh), el = T(a.el), hd = T(a.hand);
  const tube = (p0, p1, w0, w1, lame) => {
    const u = unit(p0, p1), n0 = perp(u), fr = dot2(n0, L2) >= 0 ? n0 : neg(n0), l = len(sub(p1, p0));
    piece(L, p0, p1, fr, (t) => [lerp(w0, w1, t) / 2, -lerp(w0, w1, t) / 2], { far, a0: -0.8, a1: 0.6, glint: (t) => t > 0.3 && t < 0.6,
      extra: (a, b, t, dl, dd) => (lame && lame.some((m) => Math.abs(a - m) < 0.5) ? (dl < 1 ? 3 : 1) : null) });
  };
  tube(sh, el, 4.6, 4, [3.4]);                                   // rerebrace
  tube(el, add(hd, unit(el, hd), -1.4), 4, 3.4);                 // vambrace
  // the gauntlet's cuff, flared over the wrist
  { const u = unit(el, hd), c = add(hd, u, -1.8), n = perp(u); local(L, c, u, n, 4, (aa, b) => (aa > -1.2 && aa < 0.8 && Math.abs(b) < 2.6 + aa * 0.3 ? S[clamp((b * Math.sign(dot2(n, L2) || 1) > 0.4 ? 5 : aa > 0 ? 3 : 4) - F, 0, 6)] : 0)); }
  // couter: a round cop on the elbow and its fan toward the crook
  { const ua = unit(sh, el), uf = unit(el, hd), crook = unit([0, 0], sub(uf, ua)), c = el;
    if (len(sub(uf, ua)) > 0.2) local(L, add(c, crook, 1.6), crook, perp(crook), 4, (aa, b) => { const r = Math.hypot(aa, b * 1.3); if (r > 2.6 || aa < -0.6) return 0; return S[clamp((Math.abs(b) < 0.5 ? 4 : 3) - F + (b * L2[0] - aa * 0.2 > 0 ? 1 : 0), 0, 6)]; });
    local(L, c, [1, 0], [0, 1], 3, (aa, b) => { const r = Math.hypot(aa, b); if (r > 2.3) return 0; const v = aa * 0.5 - b * 0.7; return S[clamp((r < 1 && v > 0 ? 6 : v > 0.4 ? 5 : v > -0.6 ? 4 : 2) - F, 0, 6)]; }); }
  // the hand
  const im = handImg(o.hand || 'fist', unit(el, hd), far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1]));
}
// pauldron: a domed cop and two lames, carried half by the arm and half by the chest so it neither sticks to a raised
// arm nor leaves it
function drawPauldron(L, T, a, g, far) {
  const F = far ? 1 : 0, sh = T(a.sh), ua = unit(a.sh, a.el), ax = unit([0, 0], add(ua, [-g.u2[0] * 0.9, -g.u2[1] * 0.9])), n0 = perp(ax), n = dot2(n0, L2) >= 0 ? n0 : [-n0[0], -n0[1]];
  const c = add(sh, ax, -0.6);
  local(L, c, ax, n, 9, (aa, b) => {
    // the cop: a dome over the shoulder; the lames: bands below it, each narrower
    const dome = (aa / 4.2) ** 2 + (b / 5) ** 2 <= 1 && aa < 1.8;
    const l1 = aa >= 1.2 && aa < 3.6 && Math.abs(b) < 4.6 - (aa - 1.2) * 0.2;
    const l2 = aa >= 3.4 && aa < 5.6 && Math.abs(b) < 4 - (aa - 3.4) * 0.3;
    if (!dome && !l1 && !l2) return 0;
    const s = b / 5;
    if (dome && aa < 1.8 && (aa > 1.1 || !l1)) { const v = s * 0.8 - aa / 4.2 * 0.5; if (aa > 1.1) return S[clamp(1 - F, 0, 6)]; return S[clamp((v > 0.5 ? 5 : v > 0.15 ? 4 : v > -0.45 ? 3 : 2) - F, 0, 6)]; }
    if (l1 && aa < 3.4) { if (aa > 3) return S[clamp(1 - F, 0, 6)]; return S[clamp((s > 0.6 ? 4 : s > -0.3 ? 3 : 2) - F, 0, 6)]; }
    if (aa > 5.1) return S[clamp(1 - F, 0, 6)];
    return S[clamp((s > 0.6 ? 4 : s > -0.2 ? 3 : 2) - F, 0, 6)];
  });
  if (!far) { on(L, add(c, ax, 0.2), GD[4]); on(L, add(add(c, ax, 2.3), n, 2.4), GD[3]); }   // a gilt rivet on the cop and the lame
}

// gauntlets, pixelled by hand: wrist on the left, the knuckles to the right, the light from above
const GAUNT = {
  fist: { r: ['.3455.', '345565', '234554', '.2233.'], dr: ['.345..', '34556.', '234555', '.23443', '..122.'], d: ['.345.', '34556', '23455', '23443', '.122.'] },
  open: { r: ['.3455..', '3455565', '2344443', '.22....'], dr: ['.345..', '34555.', '234555', '.2.344', '....22'], d: ['.345.', '34555', '23445', '2.3.4', '2.3.3'] },
};
const HC = new Map();
function handImg(shape, u, far) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, key = shape + o + far;
  if (HC.has(key)) return HC.get(key);
  const H = GAUNT[shape] || GAUNT.fist, mir = (r) => r.map((s) => [...s].reverse().join('')), vf = (r) => [...r].reverse().map((s) => s.replace(/[0-6]/g, (c) => String(clamp(7 - +c, 1, 6))));
  const rows = [H.r, H.dr, H.d, mir(H.dr), mir(H.r), mir(vf(H.dr)), vf(H.d), vf(H.dr)][o];
  const img = G(rows, {}, far ? 1 : 0), r = { img, c: [img.w / 2, img.h / 2] }; HC.set(key, r); return r;
}

// ------------------------------------------------------------------------------------------------ the helm
// The great helm, pixelled by hand at the angles it is seen: crown rounded to a low ridge, the face plate a prow with
// the gilt cross down it and along the brow, the sight slit with the oath-light in it, breaths below.
// 0-6 steel, g G gilt (shadow, lit), e E the oath-light (glow, core), k the dark of the slit. `at` = the top of the neck.
const HELMS = {
  level: { at: [6, 15], g: [
    '.....12344....',
    '...1123455543.',
    '..112234556654',
    '.1112234556654',
    '.1112234556G54',
    '.1112234556G55',
    '.ggggggGGGGGGG',
    '.11123kkEkkGek',
    '.1112234455G54',
    '.1112234455G54',
    '.111223kk55G54',
    '.1112234455G54',
    '.111223kk55G54',
    '.1112234455G54',
    '011122334455G5',
    '.0011112233334.'] },
};
// the helm nodding and thrown back: the same rows, each slid along so the crown leads (no pixel is resampled)
// mt: where the mantling hangs from (the back of the crown)
HELMS.level.mt = [4, 1];
const shear = (h, k) => { const rows = h.g, n = rows.length, sh = rows.map((_, r) => Math.round((n - 1 - r) * k)), lo = Math.min(...sh), w = Math.max(...rows.map((r) => r.length)) + Math.max(...sh) - lo;
  return { g: rows.map((r, i) => ('.'.repeat(sh[i] - lo) + r).padEnd(w, '.')), at: [h.at[0] + sh[n - 1] - lo, h.at[1]], mt: [h.mt[0] + sh[h.mt[1]] - lo, h.mt[1]] }; };
HELMS.nod = shear(HELMS.level, 0.24);
HELMS.back = shear(HELMS.level, -0.24);
const HELM_EXTRA = { g: GD[2], G: GD[4], e: O[2], E: O[4], k: VOID };
const HELMG = Object.fromEntries(Object.entries(HELMS).map(([k, v]) => [k, { im: G(v.g, HELM_EXTRA), at: v.at, mt: v.mt }]));
const helmFor = (deg) => (deg > 9 ? 'nod' : deg < -9 ? 'back' : 'level');

// the mantling: cloth from the crown of the helm hanging down behind it, dagged at the hem, lagging the head
function drawMantling(L, T, top, p, ml) {
  const sw = clamp(ml, -8, 12);
  // [length, width at the crown, at the hem, angle of the first fall, flare per node, base tone]
  for (const [ln, w0, w1, a0, fl, base] of [[24, 4, 8.6, 16, 6.5, 1], [17, 3.6, 6.8, 12, 6, 2]]) {
    const pts = [top]; let q = top; const n = 5;
    for (let i = 0; i < n; i++) { q = add(q, dir(-clamp(a0 + i * fl + sw * (0.6 + i * 0.45), 4, 84)), ln / n); pts.push(q); }
    ribbon(L, pts.map(T), pts.map((_, i) => lerp(w0, w1, (i / n) ** 1.4)), (s, u, x, y) => {
      if (u > ln - 2.6) { const tooth = (Math.floor((s + 1) * 2.2) % 2) === 0; if (tooth && u > ln - 1.6) return 0; if (u > ln - 1.1) return WN[s > 0 ? 3 : 2]; }   // the dagged hem, its wine lining turned out
      const fold = Math.sin(u * 0.5 + s * 2.6 + sw * 0.3);
      return NB[clamp(base + (s > 0.55 ? 1 : 0) + (fold > 0.8 ? 1 : fold < -0.7 ? -1 : 0), 0, 4)];
    }, { flat: true });
  }
}

// ------------------------------------------------------------------------------------------------ the shield
// A heater, turned three-quarters to us: its rim's thickness shows on the near edge, the face bellies to the light.
// The castle's bell is on it in gilt, cracked as the great bell is, and the paint is gouged where blows have landed.
// 0-6 steel (the iron rim), a-e night-blue field, k-p gilt, w W bare wood under the paint.
const SHIELD = { at: [8, 12], g: [
  '...4555555566...',
  '..3555666666665.',
  '.2b3333344444455',
  '.2bbccccccccdd45',
  '.2bbcccccccdddd5',
  '.2bbcccnmnccddd5',
  '.2bbccclpocccdd5',
  '.2wbccmnoopccdd5',
  '.2Wbcmnnoopocdd5',
  '.2bbcmnnooopcdd5',
  '.2bbclmnnoopcdd5',
  '.2bbclmnnoopcdd4',
  '.2bblmmnnooopdd4',
  '.2bbkllmmnnnkdd4',
  '.2bbccc.kncccdd4',
  '.2bbcccckkccbdd4',
  '..2bbcccccccWd4.',
  '..2bbccccccwdd4.',
  '...2bbcccccdd4..',
  '...2bbbcccdd4...',
  '....2bbccdd4....',
  '.....2bbdd3.....',
  '......2bd3......',
  '.......23.......'] };
const SHIELD_PAL = { a: NB[0], b: NB[1], c: NB[2], d: NB[3], e: NB[4], k: GD[0], l: GD[1], m: GD[2], n: GD[3], o: GD[4], p: GD[5], w: WD[2], W: WD[4], '.': 0 };
const SHIELDG = { im: G(SHIELD.g, SHIELD_PAL), at: SHIELD.at };

// ------------------------------------------------------------------------------------------------ the sword
// an arming sword at angles where a line steps evenly across the grid: wheel pommel, leather grip, gilt cross, a
// fullered blade with one lit edge
const RATIOS = [[1, 0], [4, 1], [3, 1], [2, 1], [3, 2], [1, 1], [2, 3], [1, 2], [1, 3], [1, 4]];
const ANG = []; for (let q = 0; q < 4; q++) for (const [x, y] of RATIOS) { const v = [[x, y], [-y, x], [-x, -y], [y, -x]][q], l = Math.hypot(v[0], v[1]); ANG.push([v[0] / l, v[1] / l]); }
const snapU = (u) => { let b = ANG[0], bd = -2; for (const a of ANG) { const d = a[0] * u[0] + a[1] * u[1]; if (d > bd) { bd = d; b = a; } } return b; };
function drawSword(L, h, w, o = {}) {
  const u = snapU(dir(w)), n = perp(u), lit = dot2(n, L2) >= 0 ? 1 : -1, bl = o.len ?? 19;
  // grip and pommel behind the fist
  for (let t = -4; t <= 1.5; t += 0.5) { const q = add(h, u, t); px(L, q[0], q[1], LE[t > -1 ? 3 : 2]); }
  const pm = add(h, u, -4.6); L.rect(Math.floor(pm[0]) - 1, Math.floor(pm[1]) - 1, 2, 2, GD[2]); px(L, pm[0], pm[1] - 1, GD[4]);
  // the cross: quillons swept a little toward the blade
  for (let s = -3.4; s <= 3.4; s += 0.4) { const q = add(add(h, u, 2.2 + Math.abs(s) * 0.12), n, s); px(L, q[0], q[1], GD[s * lit > 1 ? 4 : s * lit > -1 ? 3 : 2]); }
  // the blade: ricasso, fuller, the point
  const b0 = add(h, u, 2.8);
  for (let t = 0; t <= bl; t += 0.35) {
    const hw = t < bl - 4 ? 1.3 : lerp(1.3, 0.2, (t - (bl - 4)) / 4);
    for (let s = -hw; s <= hw + 0.01; s += 0.35) {
      const q = add(add(b0, u, t), n, s), side = s * lit;
      const c = side > 0.55 ? S[6] : side > 0.1 ? S[5] : Math.abs(s) < 0.4 && t > 1 && t < bl - 5 ? S[2] : side < -0.6 ? S[3] : S[4];
      px(L, q[0], q[1], c);
    }
  }
}
// the scabbard: from the belt at the far hip, hanging back, its locket and chape in gilt
function drawScabbard(L, T, g, p) {
  const top = g.at(2.6, -3.2), d = dir(-clamp(22 + (p.scab || 0), 0, 60)), end = add(top, d, 20), a = T(top), b = T(end), u = unit(a, b), n = perp(u);
  local(L, a, u, n, 22, (aa, bb) => {
    if (aa < 0 || aa > 20.4) return 0; const hw = lerp(1.6, 1.1, aa / 20); if (Math.abs(bb) > hw) return 0;
    if (aa > 17.6) return GD[aa > 19.6 ? 2 : bb * Math.sign(n[0] || 1) > 0 ? 4 : 3];
    if (aa < 2) return GD[aa < 1 ? 3 : 2];
    return LE[bb * Math.sign(-n[1] || 1) > 0.3 ? 3 : 2];
  });
}

// ------------------------------------------------------------------------------------------------ the helm, loose
// Knocked from the gorget it is drawn from its shapes at whatever angle it tumbles to (rasterised, never turned as a
// bitmap): the same dome, gilt band and strap, slit and breaths as the grid, and the open bottom showing it is empty.
function helmShape(x, y, Sh, eye) {
  // the open bottom: the dark inside and its rim
  if (inE(x, y, 0.7, 0.2, 6.2, 1.5) && y > -0.6) return y < 0.2 ? VOID : S[2];
  const dome = inE(x, y, 0.6, -10.4, 6.2, 5.4), body = x > -5.6 && x < 7.1 && y > -11 && y < 0.6;
  if (!dome && !body) return 0;
  if (y > -9.6 && y < -8.6) return GD[x > 2 ? 4 : 2];                                    // the brow band
  if (x > 4.4 && x < 5.5 && y > -12 && y < 0.2) return GD[x > 4.9 ? 4 : 3];            // the strap down the face
  if (y > -8.6 && y < -7.6 && x > -0.8) return x > 1.6 && x < 2.6 && eye ? O[eye > 1 ? 4 : 2] : VOID;   // the sight
  if ((Math.abs(y + 5) < 0.5 || Math.abs(y + 3) < 0.5) && x > 0.4 && x < 2.6) return VOID; // breaths
  if (y > -0.4) return S[3];                                                               // the lower rim
  return Sh(S, x, y, 0.8, -6.5, 6.4, 8.5, 0, true);
}
// the oath-light leaving: a flame of it climbing out of the empty gorget, thinning as it goes
function drawWisp(L, q, t) {
  const r = lerp(2.6, 0.9, t), h = lerp(4, 7, t);
  for (let y = -Math.ceil(h * 2); y <= Math.ceil(r + 1); y++) for (let x = -4; x <= 4; x++) {
    const yy = y + 0.5, xx = x + 0.5 + Math.sin(yy * 0.6 + t * 5) * 0.8 * (yy < 0 ? -yy / h : 0);
    const w = yy > 0 ? Math.sqrt(Math.max(0, r * r - yy * yy)) : r * Math.max(0, 1 + yy / (h * 2)) ** 0.8;
    if (Math.abs(xx) > w) continue;
    const core = Math.abs(xx) < w * 0.45 && yy > -h * 0.8, edge = Math.abs(xx) > w * 0.75;
    if (t > 0.45 && bayer(x + 9, y + 9) < (t - 0.45) * 1.6) continue;                   // it thins to nothing
    L.px(Math.floor(q[0]) + x, Math.floor(q[1]) + y, core ? O[yy < -h * 0.3 ? 3 : 4] : edge ? O[1] : O[2]);
  }
}
// a sword's smear: the tip's path from the frame before, a crescent white at its leading end and breaking into dither
// toward the tail
function drawSmear(L, pts, wmax) {
  let tot = 0; const seg = []; for (let i = 0; i + 1 < pts.length; i++) { const l = len(sub(pts[i + 1], pts[i])); seg.push(l); tot += l; }
  if (tot < 3) return; const ws = []; let acc = 0; ws.push(1); for (let i = 0; i < seg.length; i++) { acc += seg[i]; ws.push(lerp(1, wmax, (acc / tot) ** 0.8)); }
  ribbon(L, pts, ws, (s, u, x, y) => { const t = u / tot; if (t > 0.8) return Math.abs(s) < 0.5 ? SM[3] : SM[2]; if (t > 0.5) return s > -0.3 ? SM[2] : bayer(x, y) < 0.6 ? SM[1] : 0; return bayer(x, y) < t * 1.4 ? SM[t > 0.3 ? 1 : 0] : 0; }, { flat: true });
}
// sparks where a blow rings off the shield: short gilt and white strokes thrown out from the point of impact
function drawSparks(L, q, k) {
  const rays = [[-60, 5], [-20, 6], [20, 4], [60, 5], [-100, 3], [100, 3]];
  for (const [a, l] of rays) { const u = dir(a + 90 + k * 7), p0 = add(q, u, 1.4 + k * 1.5), p1 = add(p0, u, l - k); for (let t = 0; t <= 1; t += 0.2) { const r = add(p0, sub(p1, p0), t); L.px(Math.floor(r[0]), Math.floor(r[1]), t < 0.4 ? HERO.gold[4] : t < 0.7 ? GD[4] : GD[3]); } }
  L.px(Math.floor(q[0]), Math.floor(q[1]), HERO.gold[4]);
}

// ------------------------------------------------------------------------------------------------ the figure
const EYES = { 0: { e: O[2], E: O[4] }, 1: { e: O[3], E: O[4] }, 2: { e: O[1], E: O[2] }, 3: { e: VOID, E: O[1] }, 4: { e: VOID, E: VOID } };
const HELMC = new Map();
const helmImg = (k, eye = 0) => { const key = k + eye; if (!HELMC.has(key)) HELMC.set(key, G(HELMS[k].g, { ...HELM_EXTRA, ...EYES[eye] })); return HELMC.get(key); };
export function figure(p, o = {}) {
  const F = new Frame(220, 170, 100, 140), g = solve(p), T = (q) => F.P(q);
  const sepOf = (c) => ({ sep: c });
  const hq = add(add(g.neck, g.u2, 1.4), [p.hx || 0, -(p.hy || 0)]), hdeg = (p.ht || 0) + 0.4 * (p.lean + (p.curl || 0));
  const hk = p.helm || helmFor(hdeg), H = HELMS[hk], him = helmImg(hk, p.eye || 0), head = !p.helmOff;
  const hpx = T(hq), hx = Math.round(hpx[0] - H.at[0]), hy = Math.round(hpx[1] - H.at[1]);
  const shield = () => F.part((L) => { const c = T(g.sc); L.blit(SHIELDG.im, Math.round(c[0] - SHIELDG.at[0]), Math.round(c[1] - SHIELDG.at[1])); }, { sep: S[0], sepAll: true });
  // behind everything: the mantling, the scabbard, the far arm
  if (head) F.part((L) => drawMantling(L, T, [hx + H.mt[0] + 0.5 - F.ox, hy + H.mt[1] + 0.5 - F.oy], p, p.ml || 0), sepOf(NB[0]));
  F.part((L) => drawScabbard(L, T, g, p), sepOf(LE[0]));
  if (p.floorSword) F.part((L) => { const [x, h, w] = p.floorSword; drawSword(L, T([x, -h]), w); }, sepOf(S[1]));
  if (p.shieldBack) shield();
  F.part((L) => drawArm(L, T, g.armF, g, true, { hand: 'fist' }), sepOf(S[0]));
  F.part((L) => drawLeg(L, T, g, g.legF, true), sepOf(S[0]));
  F.part((L) => drawLeg(L, T, g, g.legN, false), { sep: S[0], sepAll: true });
  F.part((L) => drawPauldron(L, T, g.armF, g, true), sepOf(S[0]));
  F.part((L) => drawTorso(L, T, g, p), { sep: S[0], sepAll: true });
  if (!head) F.part((L) => { const q = T(add(g.neck, g.u2, 0.6)), u = g.u2, n = g.f2; local(L, q, [u[0], u[1]], [n[0], n[1]], 4, (a, b) => (Math.abs(b) < 3.4 && a > -0.6 && a < 1.2 ? (a > 0.4 || Math.abs(b) < 2.4 ? VOID : S[3]) : 0)); });   // the gorget, open and empty
  if (p.wBack && !p.noSword) F.part((L) => drawSword(L, T(g.armN.hand), p.w), sepOf(S[1]));
  if (head) F.part((L) => L.blit(him, hx, hy), { sep: S[0], sepAll: true });
  const nearArm = () => F.part((L) => { drawArm(L, T, g.armN, g, false, { hand: p.hn }); drawPauldron(L, T, g.armN, g, false); }, { sep: S[0], sepAll: true });
  if (p.armBehind) nearArm();
  if (!p.shieldBack) shield();
  if (!p.wBack && !p.noSword) F.part((L) => drawSword(L, T(g.armN.hand), p.w), sepOf(S[1]));
  if (!p.armBehind) nearArm();
  if (p.helmOff) { const { x, h, d, eye } = p.helmOff; F.part((L) => paintHead(L, T([x, -h]), d, (xx, yy, Sh) => helmShape(xx, yy, Sh, eye ?? 0), { r: 14 }), { sep: S[0], sepAll: true }); }
  if (p.smear) F.part((L) => drawSmear(L, p.smear.pts.map(T), p.smear.w));
  if (p.wisp) F.part((L) => drawWisp(L, T(p.wisp.at), p.wisp.t));
  if (!p.air) for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  F.finish();
  if (p.sparks) { const L = F.layer(); drawSparks(L, T(p.sparks.at), p.sparks.k || 0); F.img.blit(L, 0, 0); }
  if (!p.air) for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0);
  if (o.dissolve) dissolve(F.img, o.dissolve, 5);
  F.g = g;
  return F;
}
// where the sword's point is in a pose
export const tipOf = (p) => { const g = solve(p); return add(g.armN.hand, snapU(dir(p.w)), 21.5); };

// ------------------------------------------------------------------------------------------------ secondary motion
// The mantling and the scabbard hang on springs driven by how the head and the hip actually move, tick by tick, through
// the clip (root motion included), so they lag the body, overshoot and settle after it.
function secondary(frames, loop) {
  const ticks = [], n = frames.length; let x0 = 0;
  frames.forEach((fr, i) => { const g = solve(fr.p); for (let t = 0; t < fr.dur; t++) ticks.push({ i, neck: [g.neck[0] + x0, g.neck[1]], hip: [g.hip[0] + x0, g.hip[1]] }); x0 += fr.adv || 0; });
  const run = (key, K, C, gx, gy) => {
    let th = 0, v = 0; const out = new Array(n).fill(0), cnt = new Array(n).fill(0), cyc = loop ? 3 : 1;
    for (let c = 0; c < cyc; c++) for (let k = 0; k < ticks.length; k++) {
      const a = ticks[k][key], pv = ticks[(k + ticks.length - 1) % ticks.length][key], wrap = k === 0 ? (loop ? x0 : 0) : 0;
      const vx = k === 0 && !loop ? 0 : a[0] - pv[0] + wrap, vy = k === 0 && !loop ? 0 : a[1] - pv[1];
      v += vx * gx + vy * gy; v += -K * th - C * v; th += v;
      if (c === cyc - 1) { out[ticks[k].i] += th; cnt[ticks[k].i]++; }
    }
    return out.map((s, i) => s / Math.max(1, cnt[i]));
  };
  const ml = run('neck', 0.07, 0.24, 0.9, 0.7), sc = run('hip', 0.09, 0.18, 1.6, 1.0);
  frames.forEach((fr, i) => { if (fr.p.ml === undefined) fr.p.ml = +ml[i].toFixed(2); if (fr.p.scab === undefined) fr.p.scab = +sc[i].toFixed(2); });
  return frames;
}

// ------------------------------------------------------------------------------------------------ the clips
// Timing, root motion, blows and events are the old clips' to the tick (the drill in src/foes/knights.js reads them);
// the poses are new. He is a wall that walks: low, the shield square and the point over its rim, every step planted.
export const GUARD = { hip: [0, 27.4], lean: 6, curl: 2, an: [-14, 104], w: 135, sd: [14, 33], fn: [5, 0, 0], ff: [-6, 0, 0] };
const P = (o) => ({ ...GUARD, ...o });
const mix = (a, b, t) => blend(a, b, t);
// a smear along the sword's point from pose a to pose b
const smearOf = (a, b, w = 6, from = 0) => {
  const c = solve(b).shN, ta = tipOf(a), tb = tipOf(b), ra = len(sub(ta, c)), rb = len(sub(tb, c));
  let a0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]), a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]); if (a1 < a0) a1 += Math.PI * 2;   // the blade sweeps forward over the top (clockwise on screen)
  const pts = []; for (let j = 0; j <= 10; j++) { const t = from + (1 - from) * (j / 10), an = lerp(a0, a1, t), r = lerp(ra, rb, t); pts.push([c[0] + Math.cos(an) * r, c[1] + Math.sin(an) * r]); }
  return { pts, w };
};

export function anims() {
  // idle: the oath holds him on guard; the plate settles and lifts, the shield a beat behind it, the light in the slit
  // swells and dims
  const idle = { loop: true, frames: [
    f(15, P({})),
    f(13, P({ hip: [0, 27], sd: [14, 33], w: 134, eye: 1 })),
    f(15, P({ hip: [0, 26.6], sd: [14, 32.2], w: 133, an: [-14, 102], eye: 1, ht: 2 })),
    f(13, P({ hip: [0, 27], sd: [14, 32.4], w: 134 })),
  ] };
  // walk: a shield-wall step, every foot planted five frames of eight and lifted for three, so both stand at each
  // change of weight; the body drops as the weight lands and the shield follows a frame late
  const PL = 5, ST = 16, A = ST / 8;
  const X0 = 6.5;
  const foot = (k) => { k = ((k % 8) + 8) % 8; if (k < PL) { const x = X0 - A * k; return [x, 0, k === PL - 1 ? 16 : 0]; } const t = (k - (PL - 1)) / (8 - PL + 1), x = lerp(X0 - A * (PL - 1), X0, t); return [x, [2.6, 4.4, 2.4][k - PL], [20, 4, -12][k - PL]]; };
  const bobs = [-0.7, -0.1, 0.4, -0.1, -0.7, -0.1, 0.4, -0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, k) => {
    const b = bobs[k], bl = bobs[(k + 7) % 8];
    return f(7, P({ hip: [0, 27.2 + b], lean: 8 + b * 0.6, fn: foot(k), ff: foot(k + 4), sd: [14 + (k % 4 === 1 ? 0.6 : 0), 33 + bl], w: 135 - bl * 3, an: [-14 + bl * 2, 104], ht: -b * 2 }), { adv: 2 });
  }) };
  // the cut: the blade drawn up behind the helm as he sits back on his far leg, whipped over the top in one smear, held
  // level at full stretch over a planted front foot, the shield swung wide to balance it; then back behind the shield
  const c0 = P({ hip: [-1, 27.6], lean: 2, curl: 0, an: [100, 70], w: 196, sd: [12, 35], ht: -2, fn: [5, 0, 0], ff: [-7, 0, 0] });
  const c1 = P({ hip: [-2.5, 27.2], lean: -5, curl: -5, tw: -0.8, an: [168, 58], w: 236, wBack: 1, sd: [16, 36], ht: -6, fn: [6, 0.6, -8], ff: [-8, 0, 0] });
  const c2 = P({ hip: [1.5, 26.8], lean: 9, curl: 3, tw: 0.6, an: [150, -6], w: 146, sd: [10, 33], fn: [9, 0, 0], ff: [-6, 0, 18] });
  const c3 = P({ hip: [3, 25.8], lean: 15, curl: 5, tw: 1, an: [92, -2], w: 92, sd: [5, 30], fn: [10, 0, 0], ff: [-6, 0, 22], ht: 2 });
  const c4 = P({ hip: [3, 25.6], lean: 16, curl: 6, tw: 1, an: [84, -6], w: 78, sd: [6, 30.6], fn: [10, 0, 0], ff: [-6, 0, 22], ht: 4 });
  const c5 = mix(c4, P({ fn: [8, 0, 0] }), 0.6);
  const cut = { loop: false, frames: [
    f(5, c0), f(10, c1),
    f(2, { ...c2, smear: smearOf(c1, c2, 7, 0.1) }, { adv: 3, hit: [-20, -84, 50, 35] }),
    f(8, { ...c3, smear: smearOf(c2, c3, 5, 0.45) }, { hit: [19, -66, 29, 29] }),
    f(8, c4), f(8, c5),
  ] };
  // the bash: he sinks, draws the shield in to his chest and turns his shoulder behind it, then drives the whole wall of
  // it forward off the back foot
  const b0 = P({ hip: [-2, 25.4], lean: -1, curl: -2, tw: 0.8, sd: [8, 33], an: [-30, 120], w: 150, ff: [-8, 0, 0], fn: [5, 0, 0], ht: 4 });
  const b1 = P({ hip: [3, 25.8], lean: 16, curl: 4, tw: -0.8, drive: 2, sd: [18, 31], an: [-24, 112], w: 150, fn: [10, 0, 0], ff: [-6, 0, 24], ht: 6 });
  const b2 = P({ hip: [2.4, 26.2], lean: 14, curl: 3, tw: -0.6, drive: 1.6, sd: [17, 31.5], an: [-22, 110], w: 146, fn: [9.6, 0, 0], ff: [-6, 0, 18], ht: 4 });
  const bash = { loop: false, frames: [f(7, b0), f(3, b1, { adv: 4, hit: [8, -46, 16, 36] }), f(10, b2), f(8, mix(b2, GUARD, 0.7))] };
  // the block: the blow rings off the shield, which jolts back to him; he gives a step's worth at the hip and sets again
  const block = { loop: false, frames: [
    f(3, P({ hip: [-2, 27.2], lean: 1, sd: [11.5, 34.5], ht: -4, w: 140, sparks: { at: [22, -40], k: 0 } })),
    f(8, P({ hip: [-1, 26.8], lean: 5, sd: [13, 34], w: 137, fn: [5.5, 0, 0], ff: [-7, 0, 0], sparks: { at: [22, -40], k: 1 } })),
  ] };
  // hurt: the guard broken open: helm snapped back, the shield knocked high and wide, the sword arm flung out behind
  const h0 = P({ hip: [-2.5, 27.6], lean: -9, curl: -6, tw: -0.4, an: [-70, 40], w: 250, wBack: 1, sd: [8, 42], ht: -10, fn: [6, 0.8, -10], ff: [-7, 0, 0] });
  const h1 = P({ hip: [-3, 26.6], lean: -3, curl: -2, an: [-40, 70], w: 200, sd: [10, 37], ht: -4, fn: [5, 0, 0], ff: [-8, 0, 0] });
  const hurt = { loop: false, frames: [f(3, h0), f(6, h1), f(6, mix(h1, GUARD, 0.6))] };
  // death: the oath lets go. He staggers, his knees go, he drives the shield's point into the floor and slumps on it;
  // the helm topples off the empty gorget and rings off the shield, the light climbs out of him and away, and the plate
  // falls in behind the shield he leaves standing
  const d0 = { ...h0, hip: [-3, 27.6], lean: -12, curl: -8, ht: -12 };
  const d1 = P({ hip: [-3.5, 25.6], lean: -4, curl: 2, an: [-10, 20], w: 30, sd: [11, 27], ht: -6, fn: [5, 0, 0], ff: [-9, 0, 0], eye: 2 });
  const d2 = P({ hip: [-1, 19.5], lean: 14, curl: 10, an: [10, 30], hn: 'open', noSword: 1, floorSword: [4, 3, 70], sd: [14, 12.2], fn: [7, 0, 0], ff: [-9, 0, 24], ht: 10, eye: 2 });
  const kneel = { hip: [-1.5, 14.5], lean: 26, curl: 14, an: [8, 20], hn: 'open', noSword: 1, floorSword: [0, 0.6, 90], sd: [15, 12.2], fn: [8, 0, 0], ff: [-10, 0.2, 60], eye: 3 };
  const d3 = P({ ...kneel, ht: 16 });
  const helmAt = (x, h, d, eye = 0) => ({ helmOff: { x, h, d, eye } }), wis = (t) => ({ wisp: { at: [6 + t * 3, -(36 + t * 26)], t } });
  const heap = P({ ...kneel, hip: [-4, 7.5], lean: 44, curl: 22, an: [20, 10], armBehind: 1, ff: [-15, 0.4, 70], fn: [-11, 0.6, 70], eye: 4 });
  const death = { loop: false, frames: [
    f(4, d0), f(7, d1), f(5, d2), f(10, d3),
    f(4, { ...P({ ...kneel, hip: [-1.5, 13.8], lean: 30, curl: 16 }), ...helmAt(14, 22, 50, 1), ...wis(0) }, { ev: 'clang', pt: [14, -14] }),
    f(4, { ...P({ ...kneel, hip: [-2, 11], lean: 40, curl: 18 }), ...helmAt(22, 9, 100, 1), ...wis(0.18) }),
    f(4, { ...heap, ...helmAt(28, 6.6, 160, 2), ...wis(0.36) }, { ev: 'heap', pt: [30, -11] }),
    f(5, { ...heap, hip: [-2.5, 6], ...helmAt(30, 6, 175, 2), ...wis(0.55) }),
    f(6, { ...heap, hip: [-2.5, 5.8], ...helmAt(30.5, 6, 168, 3), ...wis(0.74) }),
    f(8, { ...heap, hip: [-2.5, 5.8], ...helmAt(30.5, 6, 170, 3), ...wis(0.9) }),
    f(30, { ...heap, hip: [-2.5, 5.8], ...helmAt(30.5, 6, 170, 4) }),
    ...[0.3, 0.55, 0.8].map((d) => f(5, { ...heap, hip: [-2.5, 5.8], ...helmAt(30.5, 6, 170, 4) }, { o: { dissolve: d } })),
  ] };
  const A0 = { idle, walk, cut, bash, block, hurt, death };
  for (const an of Object.values(A0)) secondary(an.frames, an.loop);
  return A0;
}
export const kind = () => ({ look: null, anims, draw: (p, o) => figure(p, o) });

// ------------------------------------------------------------------------------------------------ a quick look
export async function previewRows(which) {
  const A0 = anims();
  if (which === 'idle') return [[figure(A0.idle.frames[0].p)]];
  if (which.includes(':')) { const [n, idx] = which.split(':'); return [idx.split(',').map((i) => { const fr = A0[n].frames[+i]; return figure(fr.p, fr.o || {}); })]; }
  const names = which === 'all' ? Object.keys(A0) : which.split(',');
  return names.map((n) => A0[n].frames.map((fr) => figure(fr.p, fr.o || {})));
}

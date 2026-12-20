// The Marble Warden: the boss of the Marble Cloister (src/bosses/cloister.js), atlas boss_cloister.
// The knight-saint carved for the cloister garth, a gothic jamb figure come down off its plinth: twice Straker's height
// in white marble and six and a half heads tall. A small bearded saint's head under a gilt circlet, eyes shut in
// prayer, a pierced and rayed nimbus behind it; a globose breastplate with the castle's bell on it, a gorget, lamed
// pauldrons with a gilt rim, a knightly belt of gilt plaques on the hips, a tabard and skirts falling in long tubular
// folds, pointed sollerets, and a mantle of the same stone with a dark lining that lags and settles behind every move.
// The greatsword is as long as his legs and trunk: a wheel pommel set with a stone, a wired grip, straight quillons
// with turned finials, a gilt ecusson set with a garnet (the relic of his vow) and a gilt cord and tassel hung from the
// guard, a blunt ricasso, a fullered marble blade. At half his life the stone cracks along veins of gold ichor and his
// eyes open: the cracks and the eyes are their own small frames (<frame>k) laid over the whole figure.
// Every frame is posed on a skeleton and built part by part in each part's own snapped frame (tools/art/bosses/
// _forge.mjs): forms modelled from their silhouettes, lit from the one light, never a rotated or scaled bitmap.
import { Img, C, clamp, lerp, Atlas } from '../px.mjs';
import { Frame, dir, add, sub, len, ikp, LIGHT } from '../rig.mjs';
import { ENV as E, BOSSES_1 as B1, PHOBOS as PH } from '../palette.mjs';
import { clipRow, addStill, angled, contact, INK } from './_kit1.mjs';
import { joint, lathe, sculpt, inlay, trim, rivets, along, engrave, crack, blade, grip, rim, despeckle, audit, angOf, step, tone, ON, hole, crumble } from './_forge.mjs';

const MB = E.marble, GD = E.gold, IC = B1.ichor, GEM = E.glassR;
// the skeleton: trunk (hip to neck), upper arm, forearm, thigh, shin, ankle; the sword's grip and blade
const D0 = { T: 34, UA: 21, FA: 19, TH: 31, SH: 31, ANK: 5, GRIP: 15, BLADE: 80 };
// the poses below are keyed at D0; the figure is built K times as large (the hand-pixelled head is not), so he stands two
// Straker high to the crown
const K = 1.07, D = Object.fromEntries(Object.entries(D0).map(([k, v]) => [k, v * K])), SK = (q) => q && [q[0] * K, q[1] * K, ...q.slice(2)];

// ---------------------------------------------------------------- skeleton
// pose: hip, lean, curl, nod, fn / ff feet [x, y, pitch], sw = the sword { b: the pommel [x, y], a: rig angle pommel ->
// point } held in both hands (hn, hf: how far up the grip each hand is), or hN / hF free hands; halo (false: thrown),
// cr (cracked), sway / flare (how far the cloth lags and opens)
export function solve(p0) {   // (exported for the review tools)
  const p = { ...p0, hip: SK(p0.hip), fn: SK(p0.fn), ff: SK(p0.ff), hN: SK(p0.hN), hF: SK(p0.hF), sw: { ...p0.sw, b: SK(p0.sw.b), hn: p0.sw.hn == null ? p0.sw.hn : p0.sw.hn * K, hf: p0.sw.hf == null ? p0.sw.hf : p0.sw.hf * K } };
  const hip = p.hip, u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0)), br = p.br || 0;   // br: the breath, px the chest rises
  const mid = add(hip, u1, D.T * 0.5), neck = add(mid, u2, D.T * 0.5 + br), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const shN = add(add(neck, u2, -7), f2, -1), shF = add(add(neck, u2, -7), f2, -6);
  const sw = p.sw, along = (d) => add(sw.b, dir(sw.a), d);
  const arm = (sh, t) => { const r = ikp(sh, t, D.UA, D.FA, 1); return { sh, el: r.mid, hand: r.end, want: t }; };
  const leg = (root, f) => { const r = ikp(root, [f[0], f[1] - ankleH(f[2] || 0)], D.TH, D.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  const at = (u, v = 0) => (u < D.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mid, u2, (u - D.T / 2) * (1 + br / (D.T / 2))), f2, v));
  const headA = 180 - p.lean - (p.curl || 0) - (p.nod || 0), hq = add(add(neck, dir(headA), 3), u2, (p.hy ?? br) - br);   // hy: how far the head has risen (it lags the chest)
  const armN = arm(shN, p.hN || along(sw.hn ?? 11)), armF = arm(shF, p.hF || along(sw.hf ?? 4));
  return { hip, mid, neck, u1, u2, f1, f2, at, headA, hq, armN, armF, legN: leg(add(hip, f1, 2), p.fn), legF: leg(add(hip, f1, -3), p.ff), sw };
}
// how high the ankle stands over the floor for a foot pitched toe-down by `pitch` degrees (toe-up if negative), so the
// lowest point of the sole is on the floor: a heel never sinks and a toe never digs in
const SOLE = [[-5.4, 4.6], [3, 5.4], [10, 5.2], [15.6, 4.6]];
function ankleH(pitch) { const a = (pitch * Math.PI) / 180; return Math.max(...SOLE.map(([s, t]) => s * Math.sin(a) + t * Math.cos(a))); }

// ---------------------------------------------------------------- parts
// Every part is drawn in frame pixels. far: the limb on the far side of him (a step and a half down the ramp).
const FAR = -0.2;
const mb = (bevel, base, o = {}) => ({ bevel, base: base + 0.27, contrast: 0.5, ...o });   // white marble: the crown of a form sits high on the ramp
const vein = (L, pts, m) => engrave(L, pts, MB, m, { dark: 4, lip: false });            // a grey vein that belongs to the stone
const R = (q) => [Math.round(q[0]), Math.round(q[1])];
const maskOf = (L, shape) => { const m = new Img(L.w, L.h); if (typeof shape === 'function') shape(m); else m.poly(shape, ON); return m; };
// a dome of polished stone, lit as an ellipsoid set in the part's own frame (c its crown, A and B its axes, ra and rb
// their half-lengths): a small specular cluster where it faces the light, the lit plane, a half-tone, the core shadow,
// and reflected light back along the far rim. sh: steps darker (a far limb); spec false: no glint
function dome(L, shape, c, A, B, ra, rb, Rm, o = {}) {
  const m = maskOf(L, shape), b = m.bounds(); if (!b) return m; const sh = o.sh || 0, top = Rm.length - 1, cut = o.cut || [0.9, 0.45, 0.18, -0.04];
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1]; let a = (dx * A[0] + dy * A[1]) / ra, q = (dx * B[0] + dy * B[1]) / rb; const r2 = a * a + q * q;
    if (r2 > 0.999) { const k = Math.sqrt(0.999 / r2); a *= k; q *= k; }
    const nz = Math.sqrt(Math.max(0, 1 - a * a - q * q)), lit = (a * A[0] + q * B[0]) * LIGHT[0] + (a * A[1] + q * B[1]) * LIGHT[1] + nz * LIGHT[2];
    let i = lit > cut[0] ? top : lit > cut[1] ? top - 1 : lit > cut[2] ? top - 2 : lit > cut[3] || r2 > 0.6 ? top - 3 : top - 4;
    if (o.spec === false && i === top) i = top - 1;
    L.px(x, y, Rm[Math.max(0, Math.min(top, i - sh))]);
  }
  return m;
}
// a plate of polished stone, lit as plate is and not as a ball: the light comes from the upper front, so the lit plane runs
// out to the front and top edges, the top that faces up takes the brightest step, and there is a small specular cluster
// high on the front; the back third turns away into the core shadow behind a hard terminator (no ring of half-tones);
// the reflected light lies only along the lower back rim, and the underside turns away a step. Measured per row (back to
// front) and per column (top to bottom) of the part's own silhouette. o: back (how much is in shadow), top (rows of the
// lit top), spec [x, y] (where the glint sits, 0..1 of the bounds), sh (steps darker: a far limb)
function plate(L, shape, Rm, o = {}) {
  const m = maskOf(L, shape), b = m.bounds(); if (!b) return m; const sh = o.sh || 0, top = Rm.length - 1, back = o.back ?? 0.32, tb = o.top ?? 2;
  const xl = [], xr = [], yt = [], yb = [];
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) if (m.a(x, y)) { xl[y] ??= x; xr[y] = x; yt[x] ??= y; yb[x] = y; }
  const sp = o.spec ?? [0.7, 0.24], sx = b.x + b.w * sp[0], sy = b.y + b.h * sp[1];
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue;
    const w = xr[y] - xl[y] + 1, s = (x - xl[y] + 0.5) / w, t = (y - b.y + 0.5) / b.h, fromTop = y - yt[x], fromBot = yb[x] - y;
    let i;
    const bk = back * (0.8 + 0.5 * t);                                      // the terminator leans: the form turns away more below
    if (s < bk) i = s < 0.16 && t > 0.55 ? top - 2 : top - 3;            // the core shadow; the reflected band on the lower back rim
    else if (t > 0.62 && s < bk + 0.16) i = top - 2;                          // the half-tone where the lower back turns
    else if (fromTop < tb) i = top;                                         // the top, facing up into the light
    else if (fromBot < 1) i = top - 2;                                      // the underside turning away
    else i = top - 1;                                                       // the lit plane, out to the front edge
    if (o.spec !== false && i === top - 1 && ((x + 0.5 - sx) / 2.4) ** 2 + ((y + 0.5 - sy) / 1.5) ** 2 < 1) i = top;
    L.px(x, y, Rm[Math.max(0, Math.min(top, i - sh))]);
  }
  return m;
}
// cloth hung in two drops, from `top` to the knee line `mid` and from there to the `hem` (polylines of as many points,
// back to front). folds: [{ u: [at the top, at the knee, at the hem] (0..1 across), w: its half-width }]: each has a lit
// flank toward the light, a crest and a shadowed flank, with a dark channel to the next; the folds kink where they
// cross the knee line (the break) and the hem rises into a V at every channel. o: base, notch (px), trim + trimW,
// lining (a ramp seen in the channels: the dark backing of a cloak), knee [x, y, r] (the cloth drawn tight over it)
function cloth(L, top, mid, hem, Rm, folds, o = {}) {
  const n = top.length, m = new Img(L.w, L.h); m.poly([...top, mid[n - 1], ...hem.slice().reverse(), mid[0]], ON);
  const b = m.bounds(), out = new Img(L.w, L.h); if (!b) return out;
  const L1 = (len(sub(mid[0], top[0])) + len(sub(mid[n - 1], top[n - 1]))) / 2, L2 = (len(sub(hem[0], mid[0])) + len(sub(hem[n - 1], mid[n - 1]))) / 2, vm = L1 / (L1 + L2 || 1);
  const lit = Math.sign(top[n - 1][0] - top[0][0]) || 1, base = o.base ?? 0.5, notch = o.notch ?? 3, tw = o.trimW ?? 0;
  const uvIn = (A, B, x, y) => { let best = null; for (let i = 0; i + 1 < n; i++) { const a = A[i], bb = A[i + 1], c = B[i], d = B[i + 1];
    for (let it = 0, v = 0.5; it < 2; it++) { const p0 = [lerp(a[0], c[0], v), lerp(a[1], c[1], v)], p1 = [lerp(bb[0], d[0], v), lerp(bb[1], d[1], v)], e = sub(p1, p0), l2 = e[0] * e[0] + e[1] * e[1] || 1, t = ((x - p0[0]) * e[0] + (y - p0[1]) * e[1]) / l2;
      const m0 = [lerp(a[0], bb[0], clamp(t)), lerp(a[1], bb[1], clamp(t))], m1 = [lerp(c[0], d[0], clamp(t)), lerp(c[1], d[1], clamp(t))], f = sub(m1, m0), f2 = f[0] * f[0] + f[1] * f[1] || 1; v = ((x - m0[0]) * f[0] + (y - m0[1]) * f[1]) / f2;
      if (it === 1) { const err = Math.abs(t - clamp(t)) + Math.abs(v - clamp(v)); if (!best || err < best[2]) best = [(i + clamp(t)) / (n - 1), clamp(v), err]; } } }
    return best; };
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue; const q1 = uvIn(top, mid, x + 0.5, y + 0.5), q2 = uvIn(mid, hem, x + 0.5, y + 0.5);
    const lower = !!q2 && (!q1 || q2[2] < q1[2]); const [u, v] = lower ? q2 : q1, V = lower ? vm + v * (1 - vm) : v * vm;
    let d = 9; for (const f of folds) { const c = V < vm ? lerp(f.u[0], f.u[1], V / vm) : lerp(f.u[1], f.u[2], (V - vm) / (1 - vm || 1)), k = (u - c) / f.w; if (Math.abs(k) < Math.abs(d)) d = k; }
    const pr = Math.abs(d) < 1 ? Math.cos((d * Math.PI) / 2) : 0, toHem = lower ? (1 - v) * L2 : 99, lift = notch * (1 - pr);
    if (toHem < lift) continue;
    let val = base + pr * 0.2 + (Math.abs(d) < 1 ? (d * lit > 0 ? 0.12 : -0.12) * Math.min(1, Math.abs(d) * 1.8) : 0) - (Math.abs(d) >= 0.9 ? 0.28 : 0) - V * 0.05;
    if (o.knee) { const kd = Math.hypot(x + 0.5 - o.knee[0], y + 0.5 - o.knee[1]); if (kd < o.knee[2]) val += 0.14 * (1 - kd / o.knee[2]); }
    let c = tone(Rm, val);
    if (o.lining && Math.abs(d) >= 0.9 && V > 0.2) c = tone(o.lining, 0.3 + V * 0.3);
    if (o.trim && tw && toHem - lift < tw) c = tone(o.trim, 0.45 + pr * 0.3 + (d * lit > 0 ? 0.12 : -0.08));
    L.px(x, y, c); out.px(x, y, ON);
  }
  return out;
}

// the solleret: a heel cup, three lames over the instep, a pointed toe-cap
function foot(L, ankle, pitch, far) {
  const J = joint(ankle, 90 - pitch, 5), b = far ? FAR : 0;   // s forward along the foot, t down; pitch > 0 toe down
  const m = sculpt(L, J.pts([[-5, -2.4], [-5.4, 4.6], [3, 5.4], [10, 5.2], [15.6, 4.6], [13.8, 2.8], [9.4, 0.8], [5, -2], [1.4, -4.4], [-2.4, -4.8]]), MB, mb(2, 0.42 + b));
  for (const s of [2.4, 5.6]) engrave(L, [J.at(s, -3.2 + s * 0.3), J.at(s + 2, 4.6)], MB, m, { dark: 2, light: 6 });
  engrave(L, [J.at(8.6, 0.4), J.at(9.8, 4.8)], MB, m, { dark: 2, light: 6 });
  engrave(L, [J.at(-5, 4.6), J.at(15, 4.6)], MB, m, { dark: 1, lip: false });   // the sole
  if (!far) engrave(L, [J.at(10.4, 1.6), J.at(14, 3.4)], MB, m, { dark: 7, lip: false });   // the toe-cap's ridge catches the light
}
function leg(L, g, far, cr) {
  const b = far ? FAR : 0, Jt = joint(g.root, angOf(g.root, g.knee)), Jg = joint(g.knee, angOf(g.knee, g.ankle)), TH = len(sub(g.knee, g.root)), SH = len(sub(g.ankle, g.knee));
  const fr = Jg.n[0] >= 0 ? 1 : -1;   // the sign of t on the shin's front
  sculpt(L, Jt.pts(lathe([[-3, 7], [6, 7.4], [TH * 0.6, 6.6], [TH + 1, 5.6]])), MB, mb(4, 0.32 + b));   // the cuisse, under the skirts
  // the greave: the calf swells at the back, a ridge down the shin, a turned band over the ankle
  const front = [[-2, 4.6], [6, 5], [SH - 8, 3.8], [SH - 3, 4.4], [SH + 2, 4.2]], back = [[-2, 5.2], [5, 6.8], [12, 6.4], [SH - 8, 4.4], [SH - 3, 4.6], [SH + 2, 4.2]];
  const m = sculpt(L, Jg.pts([...front.map(([s, w]) => [s, fr * w]), ...back.slice().reverse().map(([s, w]) => [s, -fr * w])]), MB, mb(2.6, 0.42 + b));
  engrave(L, [Jg.at(4, fr * 2.4), Jg.at(SH - 8, fr * 1.8)], MB, m, { dark: far ? 5 : 7, lip: false });
  engrave(L, [Jg.at(SH - 5, -6), Jg.at(SH - 5, 6)], MB, m, { dark: 2, light: 6 });
  if (!far) vein(L, [Jg.at(7, -fr * 4.4), Jg.at(12, -fr * 2), Jg.at(18, -fr * 3)], m);
  // the poleyn: a domed cop, a fan-shaped wing behind it, a gilt boss
  sculpt(L, Jg.pts([[-5, -fr * 2.6], [-1.6, -fr * 9], [4, -fr * 8], [3, -fr * 2.6]]), MB, mb(1.6, 0.36 + b));
  const k = dome(L, (M) => M.ellipse(g.knee[0] + fr * 0.6, g.knee[1], 5.4, 5.2, ON), [g.knee[0] + fr * 0.6, g.knee[1]], [1, 0], [0, 1], 5.6, 5.4, MB, { sh: far ? 1 : 0 });
  if (!far) rivets(L, [[g.knee[0] + fr - 1, g.knee[1] - 1]], GD, k);
  foot(L, g.ankle, g.pitch, far);
  if (cr && !far) crack(L, Jg.at(2, -fr * 3), Jg.a + 12 * fr, 18 * cr, MB, m, { glow: IC, seed: 5 });
}
// a gauntlet closed on the grip (the weapon's frame W at s along it): the flared cuff, the knuckle plate over the back of
// the hand (a lit dome), the fingers wrapped round the grip in three lames with two dark gaps, the thumb over the top
// toward the guard; or open along the forearm
function hand(L, el, q, far, W, s) {
  const b = far ? 1 : 0;
  if (W) {
    const side = W.st(el[0], el[1])[1] >= 0 ? 1 : -1;   // the forearm comes in on this side of the grip
    sculpt(L, W.pts([[s - 4.4, side * 3.4], [s + 4, side * 3.6], [s + 4.8, side * 8.2], [s - 4.8, side * 8.4]]), MB, mb(1.2, 0.36 - b * 0.12));
    const fm = sculpt(L, W.pts([[s - 3.8, side * 0.4], [s + 3.8, side * 0.4], [s + 3.4, -side * 3.6], [s - 3.4, -side * 3.8]]), MB, mb(0.8, 0.44 - b * 0.12));
    for (const d of [-1.3, 1.3]) engrave(L, [W.at(s + d, side * 0.2), W.at(s + d, -side * 3.4)], MB, fm, { dark: 1, lip: false });
    dome(L, W.pts([[s - 4, side * 0.2], [s + 4.2, side * 0.2], [s + 4.6, side * 2.6], [s + 3.4, side * 5], [s - 3.4, side * 5], [s - 4.6, side * 2.6]]), W.at(s + 0.6, side * 2), W.u, W.n, 5.2, 3.8, MB, { sh: b });
    dome(L, W.pts([[s + 2.6, side * 2.2], [s + 6.2, side * 1.2], [s + 6.2, -side * 1.4], [s + 3.8, -side * 1.6]]), W.at(s + 4.4, 0), W.u, W.n, 2.6, 2.6, MB, { sh: b, spec: false });
    return;
  }
  const J = joint(q, angOf(el, q), 6);
  dome(L, J.pts([[-3, -3.8], [3, -4.2], [8.5, -3.4], [10, 0], [8.4, 3.2], [3, 4], [-3, 3.6]]), J.at(3.6, -0.6), J.u, J.n, 6.4, 4.2, MB, { sh: b });
  for (const t of [-1.6, 2]) engrave(L, [J.at(5, t), J.at(9.4, t * 0.9)], MB, null, { dark: 2, lip: false });
  dome(L, J.pts([[1, 2.6], [5.4, 5.6], [7, 4.4], [3.6, 1.8]]), J.at(4, 3.4), J.u, J.n, 2.6, 2.2, MB, { sh: b, spec: false });   // the thumb
}
function arm(L, a, far, cr, W, s) {
  const b = far ? FAR - 0.04 : 0, Ju = joint(a.sh, angOf(a.sh, a.el)), Jf = joint(a.el, angOf(a.el, a.hand)), UA = len(sub(a.el, a.sh)), FA = len(sub(a.hand, a.el));
  // the rerebrace: a tube of plate, a turned band above the elbow
  const mu = sculpt(L, Ju.pts(lathe([[1, 5.2], [UA * 0.5, 5.6], [UA + 1, 4.8]])), MB, mb(3, 0.36 + b));
  engrave(L, [Ju.at(UA * 0.6, -6), Ju.at(UA * 0.6 + 1, 6)], MB, mu, { dark: 2, light: 5 });
  // the vambrace, flared at the wrist into the gauntlet's cuff, one gilt line round the cuff
  const mf = sculpt(L, Jf.pts(lathe([[0, 4.4], [6, 5], [FA - 6, 4], [FA - 2.4, 5.4], [FA + 0.6, 5.6]])), MB, mb(2.2, 0.44 + b));
  trim(L, mf, GD, { w: 1, base: far ? 0.3 : 0.46, only: (x, y) => Jf.st(x, y)[0] > FA - 1.6 });
  if (!far) vein(L, [Jf.at(4, 3), Jf.at(9, 0.5), Jf.at(13, 2.4)], mf);
  // the couter: a cop with a fan behind the elbow
  const e = a.el; sculpt(L, Ju.pts([[UA - 3, 3.4], [UA + 3, 8.6], [UA + 5, 3]]), MB, mb(1.4, 0.36 + b));
  dome(L, (M) => M.ellipse(e[0], e[1], 4.6, 4.4, ON), e, [1, 0], [0, 1], 4.8, 4.6, MB, { sh: far ? 1 : 0 });
  hand(L, a.el, a.hand, far, W, s);
  if (cr && !far) crack(L, Jf.at(2, -3), Jf.a, 12 * cr, MB, mf, { glow: IC, seed: 11 });
}
// the pauldron: a shell of plate over the deltoid, lit as plate. Its crown is an arc, flat in the middle and stepping
// down to the sides; it stops at the armpit line, bowed at its lower edge into a gilt rim, with two lames bowed the same
// way lapped down the arm under it. It turns part of the way with the arm (from the trunk's own `down`), and the further
// the arm is raised the smaller the face it shows, so the breastplate carries the chest. Every edge is an arc in the
// cap's own frame, re-stepped wherever it turns
const CAP = [[3.4, 11.2], [1, 11.4], [-1.8, 11], [-4.2, 9.8], [-5.8, 8.2], [-6.8, 6.2], [-7.4, 3.6], [-7.6, 0]];
const rimAt = (n) => 5.4 - 2.6 * (n / 11.2) ** 2;   // the lower edge: lowest in the middle
function pauldron(L, a, far, down) {
  const b = far ? 1 : 0, aa = angOf(a.sh, a.el), d = ((aa - down + 540) % 360) - 180, up = clamp((Math.abs(d) - 40) / 70), f = 1 - 0.28 * up;
  const J = joint(a.sh, down + d * (0.45 + 0.2 * up), 6), Q = (q) => J.at(q[0] * f, q[1] * f), arc = (s0, w, k = 7) => Array.from({ length: k }, (_, i) => { const n = -w + (2 * w * i) / (k - 1); return [s0 - 2.4 * (n / w) ** 2, n]; });
  for (const k of [1, 0]) {   // the lames, the lower first
    const w = 9.6 - 1.4 * k, s0 = 5.4 + 3.2 * k + 1.2, top = arc(s0, w), bot = arc(s0 + 3.4, w * 0.92).reverse();
    const m = sculpt(L, [...top, ...bot].map(Q), MB, mb(1.2, 0.3 - b * 0.12));
    engrave(L, arc(s0 + 3.2, w * 0.9).map(Q), MB, m, { dark: 2, lip: false });
  }
  const shell = [...CAP, ...CAP.slice(0, -1).reverse().map(([s1, n]) => [s1, -n])].reverse(), rim = Array.from({ length: 9 }, (_, i) => { const n = -11.2 + 2.8 * i; return [rimAt(n), n]; });
  const cap = plate(L, [...shell, ...rim.slice(1, -1).reverse()].map(Q), MB, { sh: b, back: 0.3, top: 2, spec: false });
  { const A = Q([-7.2, 3.2]), B = Q([2.6, 4]), n = Math.ceil(Math.max(Math.abs(B[0] - A[0]), Math.abs(B[1] - A[1])));   // the crest: one clean lit line
    for (let k = 0; k <= n; k++) { const x = Math.round(lerp(A[0], B[0], k / n)), y = Math.round(lerp(A[1], B[1], k / n)); if (cap.a(x, y) && L.get(x, y) === MB[6 - b]) L.px(x, y, MB[7 - b]); } }
  trim(L, cap, GD, { w: 1.7 * f, base: far ? 0.36 : 0.56, only: (x, y) => { const [s1, n] = J.st(x, y); return s1 / f > rimAt(n / f) - 2.2; } });
  if (!far) rivets(L, [Q([-3, 6.4])], GD, cap);
}
// the mantle: hung from behind the shoulders down his back to the calf, its dark lining in the folds behind the bright
// plate; its hem is where the pose leaves it (sway: how far it lags, flare: how far it opens)
function mantle(L, g, p) {
  const sw = p.sway || 0, fl = p.flare || 0, hip = g.hip, hy = hip[1] + 47 - Math.abs(sw) * 0.6 - fl * 0.5;
  const top = [g.at(D.T + 1, -17), g.at(D.T + 2, -9)], mid = [[hip[0] - 21 - sw * 1.6 - fl * 0.5, hip[1] + 4], [hip[0] - 9 - sw * 0.8, hip[1] + 2]];
  const hem = [[hip[0] - 25 - sw * 3 - fl, hy - 2], [hip[0] - 5 - sw * 1.4, hy + 1]];
  cloth(L, top, mid, hem, MB, [{ u: [0.12, 0.1, 0.14], w: 0.2 }, { u: [0.55, 0.46, 0.5], w: 0.28 }, { u: [0.92, 0.86, 0.9], w: 0.16 }], { base: 0.34, notch: 3, lining: MB.slice(0, 4), trim: GD.slice(1, 5), trimW: 2 });
}
// the back of the skirts, behind the legs: long, to the calf
function tail(L, g, p) {
  const sw = p.sway || 0, top = [g.at(4, -12), g.at(4, 3)], lo = Math.max(g.legN.ankle[1], g.legF.ankle[1]) - 16, bx = Math.min(g.legN.ankle[0], g.legF.ankle[0]);
  const hem = [[bx - 8 - sw * 1.5, lo - 2], [Math.max(bx + 12, g.hip[0] + 3) - sw, lo + 1]], mid = [[lerp(top[0][0], hem[0][0], 0.5), lerp(top[0][1], hem[0][1], 0.5)], [lerp(top[1][0], hem[1][0], 0.5), lerp(top[1][1], hem[1][1], 0.5)]];
  cloth(L, top, mid, hem, MB, [{ u: [0.2, 0.16, 0.18], w: 0.24 }, { u: [0.72, 0.66, 0.7], w: 0.3 }], { base: 0.4, notch: 3, lining: MB.slice(0, 4), trim: GD.slice(1, 5), trimW: 2 });
}
// the skirts over the thighs, to the knee: folds of unlike widths that the forward knee drags across the thigh; and the
// tabard falling between the legs past the knee with the bell on it, broken where the knee pushes it out
function skirts(L, g, p) {
  const sw = p.sway || 0, kn = g.legN.knee, kf = g.legF.knee, top = [g.at(3, -13), g.at(2, 0), g.at(3, 13)];
  const fwd = kn[0] >= kf[0] ? kn : kf, bk = fwd === kn ? kf : kn, front = fwd[0] + 7, back = bk[0] - 7, ky = Math.max(kn[1], kf[1]) - 6;
  const stride = clamp((fwd[0] - bk[0]) / 30, 0, 1);   // how far the knees are apart: the folds are drawn toward the forward one
  const midL = [[back - sw * 0.5, lerp(top[0][1], ky, 0.55)], [lerp(back, front, 0.5) - sw * 0.4, lerp(top[1][1], ky, 0.55)], [front - sw * 0.3, lerp(top[2][1], ky, 0.55)]];
  const hem = [[back - sw, ky - 1], [(front + back) / 2 - sw * 0.6, ky + 3], [front - sw * 0.4, ky - 2]];
  cloth(L, top, midL, hem, MB, [{ u: [0.1, 0.12, 0.1], w: 0.1 }, { u: [0.34, 0.36 + stride * 0.12, 0.34], w: 0.15 }, { u: [0.62, 0.66 + stride * 0.14, 0.64], w: 0.1 }, { u: [0.88, 0.88, 0.9], w: 0.12 }], { base: 0.6, notch: 2.4, trim: GD.slice(1, 6), trimW: 2 });
  // the tabard: a panel from the belt to the shin, kinked at the knee line
  const tx = g.at(2, 6), ty = Math.max(ky + 16, tx[1] + 30), kx = fwd[0] - 4, kyy = fwd[1] - 2, pull = clamp((kx - tx[0]) * 0.35, -4, 6);
  const T0 = [[tx[0] - 6, tx[1]], [tx[0] + 6, tx[1]]], TM = [[tx[0] - 6 + pull, kyy], [tx[0] + 6 + pull, kyy - 1]], T1 = [[tx[0] - 6 - sw * 1.6 + pull * 0.4, ty], [tx[0] + 6 - sw * 1.6 + pull * 0.4, ty - 1]];
  const m = cloth(L, T0, TM, T1, MB, [{ u: [0.26, 0.3, 0.24], w: 0.24 }, { u: [0.74, 0.7, 0.78], w: 0.2 }], { base: 0.62, notch: 3.4, trim: GD.slice(1, 6), trimW: 2, knee: [kx + 2, kyy, 6] });
  const c = [Math.round(lerp(T0[0][0], TM[1][0], 0.5)) - 3 + Math.round(pull * 0.3), Math.round(lerp(tx[1], kyy, 0.7)) - 4];
  inlay(L, m, (t) => t.blit(BELL, c[0], c[1]));
}
// the gilt bell, the castle's device, pixelled by hand
const BELL = (() => { const g = ['..33..', '.3443.', '.3454.', '.3454.', '334543', '345554', '333333', '..23..'], im = new Img(6, 8); g.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') im.px(x, y, GD[+ch]); })); return im; })();
function torso(L, g, p, cr) {
  const at = g.at;
  // the fauld: three lames from the waist over the hips
  const fa = sculpt(L, [at(-2, -12.5), at(-2, 12.5), at(12, 13.4), at(12, -12.5)], MB, mb(3, 0.34));
  for (const u of [3, 7.5]) engrave(L, [at(u, -13), at(u, 13.4)], MB, fa, { dark: 2, light: 6 });
  // the breastplate: globose, the bulge low and forward, lit as plate (the lit plane to the front, the back third in shadow);
  // a medial ridge down the front, the plackart's line rising to a point; the bell on the breast
  const ch = plate(L, [at(11, -12.5), at(11, 13.4), at(16, 15), at(22, 16.4), at(28, 15.6), at(32, 12), at(34.5, 6), at(34.5, -5), at(32, -11.5), at(24, -13.4)], MB, { back: 0.34, top: 2, spec: [0.74, 0.3] });
  { const rp = [at(12.4, 12.6), at(18, 14.2), at(24, 14.4), at(30, 12.6), at(33.6, 9.6)];   // the medial ridge: its lit crest, its shaded flank behind
    for (let i = 0; i + 1 < rp.length; i++) { const A = rp[i], B = rp[i + 1], n = Math.ceil(Math.max(Math.abs(B[0] - A[0]), Math.abs(B[1] - A[1]))); for (let k = 0; k <= n; k++) { const x = Math.round(lerp(A[0], B[0], k / n)), y = Math.round(lerp(A[1], B[1], k / n)); if (ch.a(x, y)) L.px(x, y, MB[7]); if (ch.a(x - 1, y) && L.get(x - 1, y) !== MB[7]) L.px(x - 1, y, MB[5]); } } }
  engrave(L, [at(12.5, -12), at(16, 0), at(19.5, 9), at(22.6, 13.6)], MB, ch, { dark: 3, light: 7 });   // the plackart's edge
  vein(L, [at(17, -8), at(22, -4), at(26, -9), at(31, -6)], ch);
  inlay(L, ch, (t) => { const c = at(25.5, 6.5); t.blit(BELL, Math.round(c[0]) - 3, Math.round(c[1]) - 4); });
  // the knightly belt low on the hips: gilt plaques on a strap, a buckle in front
  sculpt(L, [at(3.6, -13.2), at(3.6, 14), at(7.4, 14), at(7.4, -13.2)], GD, { bevel: 1.4, base: 0.3, contrast: 0.36 });
  for (const v of [-9, -1, 7]) { const q = R(at(5.5, v)); L.rect(q[0] - 1, q[1] - 2, 3, 4, GD[3]); L.rect(q[0] - 1, q[1] - 2, 2, 1, GD[5]); L.px(q[0] + 1, q[1] + 1, GD[1]); }
  { const q = R(at(5.6, 11.6)); L.rect(q[0] - 2, q[1] - 3, 5, 6, GD[1]); L.rect(q[0] - 1, q[1] - 2, 3, 4, GD[4]); L.rect(q[0], q[1] - 1, 1, 2, GD[2]); }
  // the gorget: two lames round the throat
  for (const [u, w] of [[33, 8], [35.6, 6.4]]) { const q = at(u, 1.5); dome(L, (M) => M.ellipse(q[0], q[1], w, 3.2, ON), q, [1, 0], [0, 1], w + 0.4, 3.6, MB, {}); }
  if (cr) { crack(L, at(3, -9), 200, 30 * cr, MB, ch, { glow: IC, seed: 2 }); crack(L, at(27, -2), 150, 14 * cr, MB, ch, { glow: IC, seed: 7 }); crack(L, at(1, 6), 170, 12 * cr, MB, fa, { glow: IC, seed: 9 }); }
}
// the head: a saint's, pixelled by hand (the house rule for heads), upright and bowed: a skull of carved curls, a gilt
// circlet, a heavy brow over the eye (shut in prayer: E e; open and burning once the stone has cracked), a straight
// nose, a moustache and a beard combed down in locks and forked. Digits are marble steps; the circlet is laid on as a
// band (band: its line, front to back); crk: where the stone splits; halo: the nimbus's centre from the pivot
const HEADS = [
  { tilt: 0, piv: [7, 16], halo: [-4, -8], band: [[16.5, 3], [9, 3], [1.5, 3.5]], crk: [[7, 1], [6, 4], [4, 7], [5, 10]], rows: [
    '.......356654',
    '....3456632676',
    '..34556325566655',
    '..2566325663566766',
    '.24452345523544677',
    '.3566676543667777',
    '.2455666552467777777',
    '2344555222533377',
    '23442225663eee677',
    '2322456665EEE667777',
    '2245666556E66666777',
    '234565425666666667777',
    '24456424565566664333',
    '.2456324455455677765',
    '.2455422344566222233',
    '..24532.455625662566',
    '...2432.4556256625665',
    '....222..55625662565',
    '..........4562566256',
    '...........45625662563',
    '............4562566252',
    '.............24525.42',
    '..............242..2'] },
  { tilt: 30, piv: [4, 15], halo: [-1, -7], band: [[16.5, 8], [9, 5], [2.5, 2]], crk: [[10, 0], [8, 3], [5, 5], [5, 8]], rows: [
    '........3566',
    '...3452346666654',
    '..5662566566665',
    '.234523455666665',
    '.4662566254566666',
    '22452345234566667',
    '45625662566656677',
    '235234523566666777',
    '5525662564666667777',
    '3423452342566333777',
    '525662562456eee6777',
    '4234523445566EEE6777',
    '24662566455666667777',
    '.24523452555666667777',
    '..62566234555664333',
    '...2345235666566665',
    '.....62245565677765',
    '.....5234523452345',
    '.....56245625673',
    '.....562456256735',
    '.....5624562567356',
    '.......4562467356',
    '.......452346345',
    '........52.46345',
    '.........2..634',
    '.............4'] },
];
function head(L, q, a, p) {
  const tilt = 180 - a, Hd = HEADS[tilt >= 15 ? 1 : 0], cr = p.cr, x0 = Math.round(q[0]) - Hd.piv[0], y0 = Math.round(q[1]) - Hd.piv[1];
  Hd.rows.forEach((r, y) => [...r].forEach((ch, x) => { let c = null; if (ch >= '0' && ch <= '7') c = MB[+ch]; else if (ch === 'E') c = cr ? IC[3] : MB[1]; else if (ch === 'e') c = cr ? IC[4] : MB[5]; if (c) L.px(x0 + x, y0 + y, c); }));
  // the circlet: a gilt band two pixels deep, leaves standing on it
  const B = Hd.band; let n = 0;
  for (let i = 0; i + 1 < B.length; i++) { const A = B[i], C2 = B[i + 1], m = Math.max(1, Math.ceil(Math.max(Math.abs(C2[0] - A[0]), Math.abs(C2[1] - A[1])))); for (let k = (i ? 1 : 0); k <= m; k++, n++) { const x = x0 + Math.round(lerp(A[0], C2[0], k / m)), y = y0 + Math.round(lerp(A[1], C2[1], k / m)); L.px(x, y, n % 3 === 1 ? GD[5] : GD[4]); L.px(x, y + 1, GD[2]); if (n % 3 === 0) L.px(x, y - 1, GD[3]); } }
  if (cr) { const K = Hd.crk; for (let i = 0; i + 1 < K.length; i++) { const A = K[i], C2 = K[i + 1], m = Math.max(1, Math.ceil(Math.max(Math.abs(C2[0] - A[0]), Math.abs(C2[1] - A[1])))); for (let k = 0; k <= m; k++) { const x = x0 + Math.round(lerp(A[0], C2[0], k / m)), y = y0 + Math.round(lerp(A[1], C2[1], k / m)); if (L.a(x, y)) L.px(x, y, IC[3]); if (L.a(x + 1, y)) L.px(x + 1, y, IC[1]); } } }
  return [q[0] + Hd.halo[0], q[1] + Hd.halo[1]];
}
export function headOnly(a, cr, halo = true) {   // a review aid: the head alone at an angle
  const Fr = new Frame(56, 64, 28, 44), q = Fr.P([0, 0]), J = joint(q, a, 5), hc = head(new Img(56, 64), q, a, {});
  if (halo) Fr.part((L) => nimbus(L, hc), { sep: INK });
  Fr.part((L) => { const Jn = joint(J.at(-6, 0), a, 5); sculpt(L, Jn.pts(lathe([[0, 4.4], [8, 3.8]])), MB, mb(2, 0.34)); head(L, q, a, { cr }); }, { sep: MB[1], sepAll: true });
  rim(Fr.img, { up: 1, peak: true, cap: 1 }); despeckle(Fr.img, { keep: (c) => c === IC[4] || c === GD[5] }); Fr.finish(); return Fr.img;
}
// the nimbus: one gilt ring, studs round it (a single band, so it never echoes the curls of the head inside it)
const NR = 15;
function nimbus(L, c) {
  const x = Math.round(c[0]), y = Math.round(c[1]), r = NR;
  const m = sculpt(L, (M) => { M.ellipse(x, y, r, r, ON); hole(M, x, y, r - 4, r - 4); }, GD, { bevel: 1.8, base: 0.56, contrast: 0.5, spec: true, specAt: 0.8 });
  rivets(L, Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return [x + Math.cos(a) * (r - 2) - 1, y + Math.sin(a) * (r - 2) - 1]; }), GD, m);
}
// the greatsword. s runs from the pommel end of the grip toward the point; the relic is part of it: a gilt lozenge
// turned to the viewer on the forte below the cross with a garnet in it, and a gilt cord and tassel tied round the
// cross. tassel: how far the tassel lags (+ toward his back)
function sword(L, sw, o = {}) {
  const J = joint(sw.b, sw.a, 2), G0 = D.GRIP, BL = D.BLADE, cr = o.cr;
  grip(L, J, 0, G0, 2.2, [MB[1], MB[2], MB[3], MB[4]], { wire: GD, pitch: 3 });
  const bm = blade(L, J, G0 + 3, G0 + BL, 5.2, MB, { fuller: true, fullerW: 1, fullerI: 3, tip: 22, taper: 0.62, point: 0.9 });
  // the ricasso: blunt and squared below the guard
  sculpt(L, J.pts([[G0 + 1, -3.4], [G0 + 8, -3.6], [G0 + 8, 3.6], [G0 + 1, 3.4]]), MB, mb(1.2, 0.46));
  engrave(L, [J.at(G0 + 17, -2.4), J.at(G0 + 17, 2.4)], MB, bm, { dark: 2, lip: false }); engrave(L, [J.at(G0 + 14, 0), J.at(G0 + 21, 0)], MB, bm, { dark: 2, lip: false });   // a cross cut in the forte
  // the cross: straight quillons, a little drooped toward the blade, small turned finials
  sculpt(L, J.pts([[G0 - 0.4, -11.4], [G0 + 1.6, -12], [G0 + 2.2, -2.4], [G0 + 2.2, 2.4], [G0 + 1.6, 12], [G0 - 0.4, 11.4], [G0 - 1, 2.4], [G0 - 1, -2.4]]), GD, { bevel: 1.2, base: 0.46, contrast: 0.45, spec: true });
  for (const t of [-12.4, 12.4]) { const c = J.at(G0 + 1, t); dome(L, (M) => M.ellipse(c[0], c[1], 1.7, 1.7, ON), c, [1, 0], [0, 1], 1.9, 1.9, GD, {}); }
  // the relic: a gilt lozenge set square to the viewer on the forte, the garnet in it, lit at its upper front
  { const c = R(J.at(G0 + 5.6, 0)), Gm = o.gem ? IC : GEM;
    dome(L, (M) => { for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (Math.abs(i) + Math.abs(j) <= 3) M.px(c[0] + i, c[1] + j, ON); }, [c[0] + 0.5, c[1] + 0.5], [1, 0], [0, 1], 3.6, 3.6, GD, {});
    L.rect(c[0] - 1, c[1] - 1, 3, 3, Gm[2]); L.px(c[0], c[1] - 1, Gm[3]); L.px(c[0] + 1, c[1], Gm[3]); L.px(c[0] + 1, c[1] - 1, Gm[4]); L.px(c[0] - 1, c[1] + 1, Gm[1]); }
  // the wheel pommel with its stone
  { const c = J.at(-3, 0); dome(L, (M) => M.ellipse(c[0], c[1], 3.1, 3.1, ON), c, [1, 0], [0, 1], 3.3, 3.3, GD, {}); const q = R(c), Gm = o.gem ? IC : E.glass; L.rect(q[0] - 1, q[1] - 1, 2, 2, Gm[3]); L.px(q[0], q[1] - 1, Gm[5] ?? Gm[4]); }
  // the gilt cord tied round the cross and its tassel, hanging under it in the world's down (it lags with the swing)
  const tie = J.at(G0 + 0.4, 0), ts = o.tassel ?? 0, cord = [tie, [tie[0] + ts * 0.8, tie[1] + 3], [tie[0] + ts * 1.8, tie[1] + 6], [tie[0] + ts * 2.8, tie[1] + 8.5]];
  for (let i = 0; i + 1 < cord.length; i++) L.line(Math.round(cord[i][0]), Math.round(cord[i][1]), Math.round(cord[i + 1][0]), Math.round(cord[i + 1][1]), GD[3]);
  const kn = cord[cord.length - 1], kx = Math.round(kn[0]), ky = Math.round(kn[1]);
  L.rect(kx - 1, ky, 3, 2, GD[3]); L.px(kx + 1, ky, GD[4]);                     // the knot
  L.rect(kx - 1, ky + 2, 3, 4, GD[2]); L.rect(kx, ky + 2, 2, 4, GD[3]); L.vline(kx + 1, ky + 2, ky + 4, GD[4]); L.hline(kx - 1, kx + 1, ky + 6, GD[1]);   // the tassel: lit on its front, its fringe dark
  if (cr) crack(L, J.at(G0 + 24, 2.6), sw.a + 8, 36 * cr, MB, bm, { glow: IC, seed: 6, fork: false, jag: 50 });
  return J;
}

// the smear: the crescent the blade's head swept (frame pixels, tail first), `w` px at its fullest, in the four hard
// tones of the ramp (the body, two paler bands, the white rim on the outer side: `side` +1 / -1). It grows from a hard
// point at the tail and is cut square at the head: no stipple
function smear(L, pts, w, Rm, o = {}) {
  const side = o.side ?? 1, n = pts.length - 1, acc = [0]; let tot = 0; for (let i = 0; i < n; i++) { tot += len(sub(pts[i + 1], pts[i])); acc.push(tot); }
  const wAt = (t) => w * Math.min(1, t * (o.grow ?? 1.7)) ** 0.85 * (t > 0.94 ? 0.55 + 0.45 * (1 - t) / 0.06 : 1);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of pts) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
  for (let y = Math.floor(y0 - w); y <= Math.ceil(y1 + w); y++) for (let x = Math.floor(x0 - w); x <= Math.ceil(x1 + w); x++) {
    let best = null;
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[i + 1], e = sub(b, a), l2 = e[0] * e[0] + e[1] * e[1] || 1, t = clamp(((x + 0.5 - a[0]) * e[0] + (y + 0.5 - a[1]) * e[1]) / l2), q = [a[0] + e[0] * t, a[1] + e[1] * t], d = Math.hypot(x + 0.5 - q[0], y + 0.5 - q[1]);
      if (!best || d < best.d) { const l = Math.sqrt(l2), nn = [(-e[1] / l) * side, (e[0] / l) * side]; best = { d, k: (x + 0.5 - q[0]) * nn[0] + (y + 0.5 - q[1]) * nn[1], t: (acc[i] + t * l) / tot }; } }
    const hw = wAt(best.t) / 2; if (best.t <= 0 || best.t >= 1 || Math.abs(best.k) > hw) continue;
    const k = best.k / (hw || 1);   // -1 the inner edge .. +1 the outer rim
    L.px(x, y, Rm[k > 0.68 ? 3 : k > 0.3 ? 2 : k > -0.2 ? 1 : 0]);
  }
}

// where a planted blade bites the flags: the floor cracked round it and a lip of broken stone heaved up on both sides,
// so the point is IN the floor, never cut flat by it
function lip(L, sw, y0) {
  const J = joint(sw.b, sw.a, 2), u = J.u; if (u[1] <= 0.2) return; const s = (y0 - J.o[1]) / u[1], c = J.at(s, 0), x = Math.round(c[0]), hw = Math.ceil(5.2 / Math.max(0.3, u[1]) * 0.5 + 1);
  for (const side of [-1, 1]) {   // a mound of broken flag heaved up on each side, lit on its top, shadowed away from the light
    const H = [4, 4, 3, 2, 1];
    H.forEach((h, i) => { const xx = x + side * (hw + i); for (let k = 0; k < h; k++) L.px(xx, y0 - k, k === h - 1 ? MB[6] : side > 0 && i > 2 ? MB[2] : MB[4]); L.px(xx, y0, MB[2]); });
    L.px(x + side * hw, y0 - 4, MB[7]); L.rect(x + side * (hw + 7) - (side < 0 ? 1 : 0), y0 - 1, 2, 2, MB[5]); L.px(x + side * (hw + 7), y0 - 1, MB[6]);   // a loose chip
    L.hline(Math.min(x + side * (hw + 5), x + side * (hw + 10)), Math.max(x + side * (hw + 5), x + side * (hw + 10)), y0, MB[1]);   // the crack runs on along the floor
  }
  L.hline(x - hw + 1, x + hw - 1, y0, MB[0]);
}

// ---------------------------------------------------------------- the whole figure
const SM = PH.smear;
export function drawWarden(p) {
  const Fr = new Frame(380, 300, 190, 262), g0 = solve(p), T = (q) => Fr.P(q), sep = MB[1], cr = p.cr ? 1 : p.crk || 0;   // crk: cracks part-way run (the rupture)
  const TA = (a) => ({ sh: T(a.sh), el: T(a.el), hand: T(a.hand) }), TL = (l) => ({ root: T(l.root), knee: T(l.knee), ankle: T(l.ankle), pitch: l.pitch });
  const g = { ...g0, hip: T(g0.hip), at: (u, v) => T(g0.at(u, v)), legN: TL(g0.legN), legF: TL(g0.legF), armN: TA(g0.armN), armF: TA(g0.armF), neck: T(g0.neck), hq: T(g0.hq) };
  const swd = { b: T(g0.sw.b), a: g0.sw.a }, W = joint(swd.b, swd.a, 2), gripN = p.hN ? null : W, gripF = p.hF ? null : W;
  const haloC = head(new Img(8, 8), g.hq, g0.headA, {}), so = { cr, gem: !!p.cr, tassel: p.tassel ?? clamp(-(p.sway || 0) * 0.8, -3, 3) };
  if (p.smearB) Fr.part((L) => smear(L, p.smearB.map((q) => T(SK(q))), p.smearW || 9, SM, { side: p.smearSide ?? 1 }));
  if (p.halo !== false) Fr.part((L) => nimbus(L, haloC), { sep: INK });
  Fr.part((L) => mantle(L, g, p), { sep });
  if (p.swBack) Fr.part((L) => sword(L, swd, so), { sep: INK });
  Fr.part((L) => { arm(L, g.armF, true, cr, gripF, g0.sw.hf ?? 4 * K); pauldron(L, g.armF, true, angOf(g.neck, g.hip)); }, { sep });
  Fr.part((L) => tail(L, g, p), { sep });
  Fr.part((L) => leg(L, g.legF, true, cr), { sep });
  Fr.part((L) => leg(L, g.legN, false, cr), { sep, sepAll: true });
  Fr.part((L) => skirts(L, g, p), { sep });
  Fr.part((L) => torso(L, g, p, cr), { sep, sepAll: true });
  const headPart = (L) => { const J = joint(T(add(g0.neck, g0.u2, -2)), g0.headA, 5); sculpt(L, J.pts(lathe([[0, 4.4], [8, 3.8]])), MB, mb(2, 0.34)); head(L, g.hq, g0.headA, p); };
  Fr.part(headPart, { sep, sepAll: true });
  if (!p.swBack) Fr.part((L) => sword(L, swd, so), { sep: INK });
  Fr.part((L) => { arm(L, g.armN, false, cr, gripN, g0.sw.hn ?? 11 * K); pauldron(L, g.armN, false, angOf(g.neck, g.hip)); }, { sep, sepAll: true });
  if (p.headFront) Fr.part(headPart, { sep: INK, sepAll: true });   // the arms raised past his ears: the face stays before them, an ink line between
  if (p.clip !== false) clipRow(Fr.img, Fr.oy + 1);
  if (p.bite) { const L = Fr.layer(); lip(L, swd, Fr.oy); Fr.img.blit(L, 0, 0); }
  rim(Fr.img, { up: 1, peak: true, cap: 1 }); despeckle(Fr.img, { keep: (c) => c === IC[4] || c === IC[3] || c === GD[5] || GEM.includes(c) || c === E.glass[5] });
  if (p.crumble) Fr.img = crumble(Fr.img, p.crumble, Fr.oy + 1, { seed: 4 });
  if (p.smear) { const L = Fr.layer(); smear(L, p.smear.map((q) => T(SK(q))), p.smearW || 9, SM, { side: p.smearSide ?? 1 }); Fr.img.blit(L, 0, 0); }
  Fr.finish();
  const tip = add(g0.sw.b, dir(g0.sw.a), D.GRIP + D.BLADE), gd = add(g0.sw.b, dir(g0.sw.a), D.GRIP + 1);
  const reach = Math.max(p.hN ? -99 : len(sub(g0.armN.want, g0.armN.sh)), p.hF ? -99 : len(sub(g0.armF.want, g0.armF.sh))) - (D.UA + D.FA);
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, reach, pts: { tip, guard: gd, pommel: g0.sw.b, hand: g0.armN.hand, head: g0.hq, hip: g0.hip, halo: [haloC[0] - Fr.ox, haloC[1] - Fr.oy] } };
}

// ---------------------------------------------------------------- stills: the plinth, the shards, the nimbus thrown and fallen
function plinth(broken) {
  const F = new Frame(96, 44, 48, 40), y1 = F.oy;
  F.part((L) => {
    // a moulded base, a panelled die, a moulded cap
    sculpt(L, [[10, y1 - 6], [86, y1 - 6], [86, y1 + 1], [10, y1 + 1]], MB, { bevel: 2, base: 0.62, contrast: 0.4 });
    const die = sculpt(L, [[15, y1 - 27], [81, y1 - 27], [81, y1 - 6], [15, y1 - 6]], MB, { bevel: 3, base: 0.56, contrast: 0.4 });
    for (const x of [36, 60]) engrave(L, [[x, y1 - 25], [x, y1 - 8]], MB, die, { dark: 3, light: 6 });
    for (const x0 of [18, 39, 63]) { engrave(L, [[x0 + 2, y1 - 22], [x0 + 15, y1 - 22]], MB, die, { dark: 3, lip: false }); engrave(L, [[x0 + 2, y1 - 11], [x0 + 15, y1 - 11]], MB, die, { dark: 6, lip: false }); }
    inlay(L, die, (t) => t.blit(BELL, 45, y1 - 21));
    sculpt(L, [[10, y1 - 34], [86, y1 - 34], [86, y1 - 29], [83, y1 - 27], [13, y1 - 27], [10, y1 - 29]], MB, { bevel: 2, base: 0.74, contrast: 0.44 });
    if (broken) { for (const [x, w, d] of [[20, 9, 6], [44, 14, 9], [70, 8, 5]]) for (let i = 0; i < w; i++) for (let j = 0; j < d - Math.abs(i - w / 2) * (d / w) * 1.6; j++) L.px(x + i, y1 - 34 + j, 0); crack(L, [48, y1 - 26], 10, 18, MB, die, { seed: 3 }); crack(L, [26, y1 - 27], -20, 12, MB, die, { seed: 8 }); }
  });
  rim(F.img); clipRow(F.img, F.oy + 1); F.finish();
  return F;
}
function shard(k) {   // a burst of marble splinters out of the floor; k = 0 rising .. 2 falling back
  const F = new Frame(36, 40, 18, 36), y1 = F.oy, hs = [[12, 8, 16], [22, 30, 24], [14, 17, 10]][k];
  F.part((L) => { [[8, hs[0], -3], [17, hs[1], 2], [27, hs[2], 4]].forEach(([x0, h, lean], i) => { const m = sculpt(L, [[x0 - 4, y1], [x0 - 1 + lean * 0.4, y1 - h * 0.55], [x0 + lean, y1 - h], [x0 + 2 + lean * 0.5, y1 - h * 0.5], [x0 + 4, y1]], MB, { bevel: 1.6, base: 0.66 - i * 0.06, contrast: 0.5 }); engrave(L, [[x0 - 1, y1 - 2], [x0 + lean * 0.8, y1 - h + 3]], MB, m, { dark: 3, lip: false }); }); });
  rim(F.img); clipRow(F.img, F.oy + 1); F.finish({ selout: false });
  return F;
}
function haloRing(L, a, c, i) {   // the nimbus in flight, turning about its upright: as wide as the turn shows it
  const w = [NR, 11, 3, 11][i], r = NR, x = Math.round(c[0]), y = Math.round(c[1]);
  if (w < 5) { sculpt(L, [[x - 2, y - r], [x + 2, y - r], [x + 2, y + r], [x - 2, y + r]], GD, { bevel: 1.4, base: 0.56, spec: true }); return; }
  sculpt(L, (M) => { M.ellipse(x, y, w, r, ON); hole(M, x, y, Math.max(1, w - 4), r - 4); }, GD, { bevel: 1.8, base: 0.56, contrast: 0.5, spec: true, specAt: 0.8 });
  void a;
}
function nimbusDown() {   // the nimbus struck out of the air, lying on the flags: a ring seen nearly edge on
  const F = new Frame(46, 18, 23, 14); F.part((L) => { sculpt(L, (M) => { M.ellipse(23, 9.5, NR, 4.4, ON); hole(M, 23, 9, NR - 4.4, 2.2); }, GD, { bevel: 1.6, base: 0.5, contrast: 0.5, spec: true }); });
  rim(F.img); F.finish(); return F;
}

// ---------------------------------------------------------------- poses and animations
const f = (dur, p) => ({ dur, p });
const BASE = { hip: [0, -63], lean: 4, curl: 3, nod: 4, fn: [9, 0, 0], ff: [-9, 0, 0], sway: 0, flare: 0 };
// the sword carried point-down before him, both hands on the grip, the point near the floor
const LOW = (dx = 0, dy = 0, da = 0) => ({ b: [18 + dx, -82 + dy], a: 34 + da, hn: 12.4, hf: 2.4 });
const pose = (o) => ({ ...BASE, sw: LOW(), ...o });
const SW = (b, a, hn = 12.4, hf = 2.4) => ({ b, a, hn, hf });
// the sword placed by its point: T where the point is (y > 0: that deep in the floor), a its angle
const L95 = D0.GRIP + D0.BLADE, TIP = (T, a, hn = 12.4, hf = 2.4) => ({ b: [T[0] - Math.sin((a * Math.PI) / 180) * L95, T[1] - Math.cos((a * Math.PI) / 180) * L95], a, hn, hf });
// the path the blade's outer third swept between two poses of the sword, turning the way `way` says (-1: the angle falls)
function swept(s0, s1, way = -1, n = 10) {
  let a1 = s1.a; if (way < 0) while (a1 > s0.a) a1 -= 360; else while (a1 < s0.a) a1 += 360;
  return Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return add([lerp(s0.b[0], s1.b[0], t), lerp(s0.b[1], s1.b[1], t)], dir(lerp(s0.a, a1, t)), D0.GRIP + D0.BLADE - 8); });
}
export function anims() {
  const A = {}, P0 = pose;
  // ---- the statue on its plinth: hands on the pommel, the point set on the stone, head bowed
  const prayer = P0({ lean: 0, curl: 5, nod: 22, fn: [6, 0, 0], ff: [-6, 0, 0], sw: TIP([18, 0], 2, 2.4, 0.6) });
  A.statue = { loop: true, frames: [f(60, prayer)] };
  // ---- the waking: the head comes up, the point leaves the stone, a stride to the plinth's edge, the step down (the
  // module lowers him the plinth's height as the front foot reaches for the floor) and a heavy landing on bent knees
  A.wake = { loop: false, frames: [f(24, prayer), f(16, { ...prayer, nod: 8, curl: 3, br: 1, sway: -0.6, sw: TIP([19, -3], 6, 3.4, 1) }),
    f(12, P0({ hip: [2, -63], lean: 8, curl: 4, nod: 4, fn: [14, -9, 14], ff: [-8, 0, 8], sw: LOW(2, -6, -10), sway: -1.4 })),
    f(10, P0({ hip: [3, -60], lean: 10, curl: 2, nod: -2, fn: [15, 20, 18], ff: [-13, -5, 30], sw: LOW(4, -8, -16), sway: -2.6, flare: 4, clip: false })),
    f(12, P0({ hip: [6, -46], lean: 20, curl: 10, nod: 8, fn: [17, 0, 0], ff: [-11, 0, 6], sw: TIP([47, 0], 40), sway: 2.6, flare: 6, tassel: -2 })),
    f(12, P0({ hip: [3, -57], lean: 10, curl: 6, nod: 6, fn: [13, 0, 0], ff: [-10, 0, 0], sw: LOW(2, -2), sway: 1 })), f(10, P0({ sway: -0.6 }))] };
  // ---- at rest: the breath goes up through him (the chest and pauldrons rise, the head a beat after), the hands and the
  // sword a beat behind that, the mantle settling last
  const BR = [0, 0.9, 1.8, 2, 1.1, 0.3], HY = [0.2, 0.2, 0.9, 1.8, 1.8, 0.9], SY = [0, 0, 0, -1, -1.4, -0.6], SWY = [0.2, 0, 0.6, 1.2, 1.6, 1];
  A.idle = { loop: true, frames: BR.map((b, i) => f(12, P0({ hip: [0, -63 - b * 0.3], curl: 3 - b * 0.8, nod: 4 + b * 0.6, br: b, hy: HY[i], sw: LOW(0, SY[i], SY[i] * 0.8), sway: SWY[i], tassel: -SWY[i] * 0.8 }))) };
  // ---- the walk: a planted foot goes back six pixels a frame, as the ground does under him. The weight drops onto the
  // leading foot a frame after it strikes (heel first, the other heel lifting), rises over it as the feet pass; the
  // trunk rocks against the hips, the head, the hands and the sword follow a frame late
  const PL = [12, 6, 0, -6, -9], SWG = [[-8, -7, 20], [1, -10, 4], [10, -5, -12]];
  const foot = (i) => (i < 5 ? [PL[i], 0, i === 0 ? -8 : i === 3 ? 6 : i === 4 ? 16 : 0] : SWG[i - 5]);
  const BOB = [-62, -60.2, -63.2, -64.2, -62, -60.2, -63.2, -64.2], LEAN = [6, 8, 6, 4.6, 6, 8, 6, 4.6], NOD = [3, 2, 4, 6, 3, 2, 4, 6];
  const SA = [0, -4, -6, -2, 2, 5, 6, 3];   // the blade swings a frame behind the stride
  A.walk = { loop: true, extra: { adv: [6, 6, 6, 6, 6, 6, 6, 6] }, frames: BOB.map((y, i) => { const j = (i + 7) % 8; return f(10, P0({ hip: [1, y], lean: LEAN[i], curl: 3 + (LEAN[j] - 6) * 0.8, nod: NOD[i], br: [0.4, 0, 0.6, 1, 0.4, 0, 0.6, 1][i], hy: [0.8, 0.2, 0, 0.6, 0.8, 0.2, 0, 0.6][i], fn: foot(i), ff: foot((i + 4) % 8), sway: [2.6, 3, 2.2, 1.6, 2.6, 3, 2.2, 1.6][i], tassel: [-1, -2, -1, 0, -1, -2, -1, 0][i], sw: LOW(1 + SA[i] * 0.2, BOB[j] + 63 - 3 + SA[i] * 0.7, SA[i]) })); }) };
  // ---- the cleave: the hips dip and wind, the sword comes up past the shoulder and is cocked back high over his head,
  // the hands above the crown, the back leg loaded and the trunk arched (held: the tell, the face clear under the arms);
  // then the weight goes over the front foot and the blade whips over into the floor ahead and bites
  const coil = P0({ hip: [-3, -57], lean: 14, curl: 10, nod: 10, fn: [12, 0, 0], ff: [-13, 0, 10], sw: SW([4, -68], 64), sway: -1, tassel: 1 });
  const up1 = P0({ hip: [-3, -62], lean: 2, curl: -2, nod: 4, fn: [13, 0, 0], ff: [-15, 0, 0], sw: SW([4, -112], 164), sway: -2, tassel: -1 });
  const upS = SW([-15, -121], 268), up2 = P0({ hip: [-6, -60], lean: -6, curl: 10, nod: 2, headFront: 1, br: 1.4, fn: [14, 0, -6], ff: [-17, 0, 0], sw: upS, sway: -3, tassel: 2, flare: 2 });
  const dnS = SW([30, -100], 116), hitT = [104, 4.4];
  const dn = P0({ hip: [6, -56], lean: 24, curl: 14, nod: 4, sw: dnS, fn: [26, 0, -8], ff: [-16, 0, 14], sway: 3, flare: 4, tassel: -3, smear: swept(upS, dnS), smearSide: -1, smearW: 15 });
  const hitS = TIP(hitT, 46), hit = P0({ hip: [10, -48], lean: 38, curl: 16, nod: 12, sw: hitS, fn: [30, 0, -10], ff: [-18, 0, 22], sway: 5, flare: 8, tassel: -3, bite: 1, smear: swept(dnS, hitS), smearSide: -1, smearW: 13 });
  const settle = P0({ hip: [10, -46], lean: 42, curl: 18, nod: 18, sw: TIP(hitT, 50), fn: [30, 0, -10], ff: [-18, 0, 24], sway: 2, flare: 3, tassel: 1, bite: 1 });
  const stuck = P0({ hip: [9, -47], lean: 40, curl: 16, nod: 16, sw: TIP(hitT, 52), fn: [30, 0, -10], ff: [-18, 0, 22], sway: -1, tassel: 2, bite: 1 });
  A.cleaveUp = { loop: false, frames: [f(7, coil), f(8, up1), f(9, up2)] };
  A.cleaveHold = { loop: true, frames: [f(5, up2), f(5, { ...up2, hip: [-6.6, -59.6], br: 1.8, sway: -2.4, tassel: 2.6 })] };
  A.cleave = { loop: false, extra: { active: [0, 1] }, frames: [f(3, dn), f(3, hit), f(5, settle), f(6, stuck)] };
  A.cleaveStuck = { loop: true, frames: [f(8, stuck), f(8, { ...stuck, hip: [8, -48], lean: 38, curl: 18, sw: TIP(hitT, 53), sway: -1.6, tassel: 1 })] };
  // he levers it free: the hilt hauled back and down against the bite (the strain), then it comes out
  A.cleaveBack = { loop: false, frames: [f(8, P0({ hip: [5, -50], lean: 26, curl: 8, nod: 4, br: 1, sw: TIP(hitT, 58), fn: [28, 0, -8], ff: [-17, 0, 18], sway: -2, bite: 1 })), f(8, P0({ hip: [5, -56], lean: 18, curl: 8, nod: 6, sw: SW([28, -76], 70), fn: [20, 0, -4], ff: [-14, 0, 10], sway: -3, tassel: 2 })), f(8, P0({ hip: [2, -61], lean: 8, sw: LOW(3, -3), sway: -1 })), f(6, P0({ sway: 1 }))] };
  // ---- the sweep and the reap share their opening: the hips turn away and the sword goes back past his hip. Then it
  // is held level at the SHOULDER (the sweep at a standing man's chest: duck it) or trailed LOW, its point riding on the
  // floor behind him (the reap at his shins: jump it)
  const turn = P0({ hip: [-1, -62], lean: 2, curl: -2, nod: 2, sw: SW([8, -72], 300), swBack: 1, fn: [12, 0, 0], ff: [-13, 0, 6], sway: -1 });
  const backS = SW([-6, -64], 268), back = P0({ hip: [-4, -60], lean: -2, curl: -8, nod: -2, sw: backS, swBack: 1, fn: [14, 0, -4], ff: [-18, 0, 8], sway: -2, tassel: 2 });
  A.sweepUp = { loop: false, frames: [f(7, turn), f(8, P0({ hip: [-3, -61], lean: 0, curl: -5, sw: SW([0, -68], 284), swBack: 1, fn: [13, 0, 0], ff: [-15, 0, 6], sway: -1.6 })), f(9, back)] };
  A.sweepHold = { loop: true, frames: [f(5, back), f(5, { ...back, hip: [-5, -60], br: 0.8, sway: -1.4 })] };
  const s1S = SW([22, -50], 92), s2S = SW([30, -62], 112);
  const s1 = P0({ hip: [6, -55], lean: 18, curl: 10, nod: 0, sw: s1S, fn: [22, 0, -6], ff: [-14, 0, 12], sway: 4, flare: 6, tassel: -3, smearB: [[-84, -50], [-30, -47], [40, -46], [124, -49]], smearSide: 1, smearW: 11 });   // behind the steel: the blade rides at the head of its arc
  // the overswing: the trunk still turning, the blade carried on past him and up
  const s2 = P0({ hip: [9, -56], lean: 22, curl: 14, nod: 2, sw: s2S, fn: [22, 0, -6], ff: [-14, 0, 14], sway: 6, flare: 9, tassel: -3, smear: swept(s1S, s2S, 1), smearSide: 1, smearW: 7 });
  A.sweep = { loop: false, extra: { active: [0] }, frames: [f(4, s1), f(6, s2), f(8, P0({ hip: [7, -58], lean: 14, curl: 6, sw: SW([27, -66], 62), fn: [20, 0, -4], ff: [-14, 0, 10], sway: 3, flare: 3, tassel: 1 })), f(8, P0({ hip: [3, -61], lean: 6, sw: LOW(4, -6), sway: -2 })), f(6, P0({ sway: 1 }))] };
  // the reap: the sword trailed with its point on the floor behind him as he sinks, then swung across at the shins
  const lowS = TIP([-80, 0], 304), low = P0({ hip: [-4, -52], lean: 14, curl: 6, nod: 8, sw: lowS, swBack: 1, fn: [16, 0, 0], ff: [-18, 0, 10], sway: -2, tassel: 2 });
  A.reapUp = { loop: false, frames: [f(7, turn), f(8, P0({ hip: [-3, -57], lean: 8, curl: 2, nod: 4, sw: SW([4, -63], 300), swBack: 1, fn: [14, 0, 0], ff: [-16, 0, 8], sway: -1.6 })), f(9, low)] };
  A.reapHold = { loop: true, frames: [f(5, low), f(5, { ...low, hip: [-5, -52], br: 0.8, sway: -1.4 })] };
  const r1S = SW([26, -46], 72), r2S = SW([32, -54], 96);
  const r1 = P0({ hip: [6, -49], lean: 26, curl: 10, nod: 6, sw: r1S, fn: [24, 0, -6], ff: [-14, 0, 14], sway: 4, flare: 6, tassel: -3, smear: [[-80, -12], [-30, -10], [40, -9], [120, -12]], smearSide: -1, smearW: 9 });
  const r2 = P0({ hip: [9, -50], lean: 26, curl: 12, nod: 4, sw: r2S, fn: [24, 0, -6], ff: [-14, 0, 14], sway: 6, flare: 8, tassel: -2, smear: swept(r1S, r2S, 1), smearSide: -1, smearW: 6 });
  A.reap = { loop: false, extra: { active: [0] }, frames: [f(4, r1), f(6, r2), f(8, P0({ hip: [7, -53], lean: 20, curl: 6, sw: SW([28, -58], 66), fn: [22, 0, -4], ff: [-14, 0, 12], sway: 2, flare: 3, tassel: 1 })), f(8, P0({ hip: [3, -59], lean: 8, sw: LOW(2, 2), sway: -2 })), f(6, P0({ sway: 1 }))] };
  // ---- the leap: down into a crouch (the wrists turn so the point rides on the floor), the spring, then the arc: rising
  // with the sword swung up over his head, the grip turned over at the top, falling point-down with the arms driving and
  // the legs reaching, and the plunge into the floor at the end (the module plays the air frames off the arc)
  const crouch = P0({ hip: [-2, -43], lean: 28, curl: 10, nod: -4, fn: [18, 0, 0], ff: [-18, 0, 16], sw: TIP([58, 0], 54), sway: -3 });
  A.leapCrouch = { loop: false, frames: [f(6, P0({ hip: [0, -55], lean: 14, fn: [14, 0, 0], ff: [-14, 0, 8], sw: TIP([62, -2], 40), sway: -1 })), f(6, P0({ hip: [-1, -48], lean: 22, curl: 8, fn: [16, 0, 0], ff: [-16, 0, 12], sw: TIP([60, 0], 48), sway: -2 })), f(8, crouch)] };
  const launch = P0({ hip: [2, -70], lean: 10, curl: -2, nod: -6, br: 1.6, fn: [8, 0, 40], ff: [-10, 2, 50], sw: SW([14, -108], 150), sway: -3, flare: 2, tassel: 2, clip: false });
  const rise = P0({ hip: [0, -64], lean: 2, curl: -6, nod: -4, br: 1.6, fn: [14, -16, 30], ff: [-8, -10, 40], sw: SW([2, -116], 196), sway: -1, flare: 8, tassel: 3, clip: false });
  const apex = P0({ hip: [0, -62], lean: 6, curl: -2, nod: 6, br: 1, fn: [16, -14, 20], ff: [-8, -12, 30], sw: SW([8, -116], 112), sway: 2, flare: 12, tassel: 0, clip: false });
  const fall = P0({ hip: [0, -66], lean: 10, curl: 8, nod: 14, fn: [12, 0, 26], ff: [-10, -4, 36], sw: SW([22, -92], 2), sway: 4, flare: 16, tassel: -2, clip: false, smearB: [[23, -176], [23, -130], [23, -60], [23, 4]], smearSide: 1, smearW: 7 });
  A.leapAir = { loop: false, extra: { arc: [0, 0.12, 0.42, 0.6] }, frames: [f(12, launch), f(30, rise), f(18, apex), f(40, fall)] };
  const plT = [26, 5], plunge = P0({ hip: [2, -45], lean: 24, curl: 14, nod: 16, fn: [18, 0, -4], ff: [-20, 0, 20], sw: TIP(plT, 2), sway: -4, flare: 16, tassel: -2, bite: 1, smearB: [[25, -120], [25, -80], [26, -40], [26, -4]], smearSide: 1, smearW: 8 });
  A.leapLand = { loop: false, extra: { active: [0] }, frames: [f(4, plunge), f(8, { ...plunge, smearB: undefined, hip: [2, -42], lean: 28, sw: TIP(plT, 4), flare: 6, sway: 3 }), f(12, { ...plunge, smearB: undefined, hip: [-1, -48], lean: 16, curl: 6, sw: TIP(plT, 12), flare: 0, sway: 1, br: 1 }), f(10, P0({ hip: [0, -57], lean: 14, sw: LOW(0, -6), sway: -2 })), f(8, P0({ sway: 1 }))] };
  // ---- the vow (the vigil): he sets the point in the floor before his knee, goes down on the other knee behind the
  // sword with both hands on its pommel and is the statue again. Struck from in front he rises and draws for the long
  // thrust; struck from behind he reels; left alone he rises again when the vow is spent
  const vT = [31, 4.4], kneel = P0({ hip: [-6, -40], lean: 17, curl: 12, nod: 24, fn: [12, 0, 0], ff: [-28, 0, 70], sw: TIP(vT, 0, 2.6, 0.6), sway: -1, tassel: 0, bite: 1, headFront: 1 });
  A.vigilDown = { loop: false, frames: [f(8, P0({ hip: [-2, -53], lean: 10, curl: 8, nod: 12, fn: [13, 0, 0], ff: [-18, 0, 30], sw: TIP([vT[0], -3], 8, 6, 1.6) })), f(10, kneel)] };
  A.vigil = { loop: true, frames: [f(10, kneel), f(10, { ...kneel, hip: [-6, -39.6], br: 0.8, nod: 25, sway: -0.6 })] };
  A.vigilUp = { loop: false, frames: [f(8, P0({ hip: [-3, -52], lean: 10, curl: 6, nod: 10, fn: [14, 0, 0], ff: [-18, 0, 30], sw: TIP([vT[0], -2], 8, 5, 1.4) })), f(8, P0({ hip: [0, -60], lean: 4, nod: 4, sw: LOW(2, -4) })), f(6, P0({ sway: 1 }))] };
  // the answer: he comes up off the knee drawing the sword out of the floor and back (riposteUp), holds it drawn back at
  // his hip (riposteHold), and drives it out level at a standing man's chest
  const drawn = P0({ hip: [-8, -55], lean: -6, curl: -4, nod: -4, fn: [12, 0, 0], ff: [-22, 0, 10], sw: SW([-22, -55], 92), sway: -4, tassel: 2 });
  A.riposteUp = { loop: false, frames: [f(8, P0({ hip: [-6, -49], lean: 4, curl: 4, nod: 6, br: 1.2, fn: [13, 0, 0], ff: [-22, 0, 36], sw: SW([2, -70], 66), sway: -3, tassel: 1 }))] };
  const thS = SW([46, -46.5], 92), thrust = P0({ hip: [20, -44], lean: 30, curl: 10, nod: -6, fn: [42, 0, -10], ff: [-14, 0, 30], sw: thS, sway: 8, flare: 12, tassel: -3, smearB: [30, 52, 74, 94].map((d) => add(thS.b, dir(thS.a), d)), smearSide: 1, smearW: 12 });
  A.riposteHold = { loop: true, frames: [f(4, drawn), f(4, { ...drawn, hip: [-9, -55], sway: -3.4 })] };
  A.riposte = { loop: false, extra: { active: [0] }, frames: [f(4, thrust), f(12, { ...thrust, smearB: undefined, hip: [21, -43], sway: 4, flare: 4 }), f(8, P0({ hip: [13, -54], lean: 18, fn: [34, 0, -6], ff: [-10, 0, 20], sw: SW([36, -60], 80), sway: -2 })), f(8, P0({ hip: [5, -61], lean: 8, fn: [20, 0, 0], ff: [-8, 0, 6], sw: LOW(6, -3), sway: -3 })), f(6, P0({ sway: 1 }))] };
  // struck from behind while he keeps the vow: he is thrown forward over the planted sword, his head sunk
  A.stagger = { loop: false, frames: [f(6, P0({ hip: [2, -50], lean: 30, curl: 18, nod: 24, fn: [16, 0, 0], ff: [-14, 0, 20], sw: TIP(vT, -4, 3, 0.6), sway: 6, flare: 6, tassel: -3, bite: 1 })), f(30, P0({ hip: [5, -46], lean: 38, curl: 22, nod: 30, fn: [20, 0, 0], ff: [-12, 0, 24], sw: TIP(vT, -6, 3, 0.6), sway: 2, tassel: -1, bite: 1 })), f(10, P0({ hip: [2, -56], lean: 16, curl: 8, nod: 10, sw: LOW(2, -6), sway: -2 }))] };
  // ---- the nimbus thrown: he leans on the sword (its point on the flags), reaches up behind his head for the nimbus with
  // the other hand, and sends it spinning flat across the cloister
  const cane = (x, a) => TIP([x, 0], a, 12.4, null);
  const reach = P0({ hip: [-2, -63], lean: -6, curl: -8, nod: -6, sw: cane(36, 16), hF: [-12, -120], sway: -2 });
  A.haloUp = { loop: false, frames: [f(7, P0({ hip: [-1, -63], lean: 0, curl: -2, sw: cane(40, 22), hF: [6, -104], sway: -1 })), f(8, { ...reach, sw: cane(38, 18), hF: [-4, -116] }), f(9, reach)] };
  A.haloThrow = { loop: false, extra: { throwAt: 1 }, frames: [f(4, P0({ hip: [4, -63], lean: 14, sw: cane(44, 24), hF: [52, -84], halo: false, sway: 4, flare: 5, smear: [[-14, -124], [20, -118], [42, -100], [56, -86]], smearSide: -1, smearW: 6 })), f(6, P0({ hip: [5, -63], lean: 15, sw: cane(44, 24), hF: [56, -80], halo: false, sway: 2 }))] };
  A.haloWait = { loop: true, frames: [f(8, P0({ hip: [2, -63], lean: 8, sw: cane(42, 22), hF: [36, -90], halo: false })), f(8, P0({ hip: [2, -63.6], lean: 8, br: 0.8, sw: cane(42, 22), hF: [36, -91], halo: false, sway: 0.6 }))] };
  A.haloCatch = { loop: false, frames: [f(6, P0({ hip: [1, -63], lean: 4, sw: cane(42, 22), hF: [30, -100], halo: false })), f(6, P0({ hip: [0, -63], lean: 0, curl: -2, sw: cane(40, 20), hF: [4, -114], sway: -1 })), f(8, P0({ sway: 1 }))] };
  // ---- the nimbus struck down: bare-headed, he goes to it and stoops for it
  const bare = (p) => ({ ...p, halo: false });
  A.idleBare = { loop: true, frames: A.idle.frames.map((q) => f(q.dur, bare(q.p))) };
  A.walkBare = { loop: true, extra: { adv: [6, 6, 6, 6, 6, 6, 6, 6] }, frames: A.walk.frames.map((q) => f(q.dur, bare(q.p))) };
  A.reel = { loop: false, frames: [f(8, bare(P0({ hip: [-4, -61], lean: -12, curl: -10, nod: -20, sw: cane(30, 20), hF: [-4, -104], sway: -4, tassel: 3 }))), f(14, bare(P0({ hip: [-3, -60], lean: -6, curl: -4, nod: -8, sw: cane(34, 22), hF: [8, -96], sway: -1 }))), f(8, bare(P0({})))] };
  // the near hand goes down to the flags for the nimbus; the far one keeps the sword, leaning on it
  const lean = (x, a) => ({ ...TIP([x, 0], a), hf: 2, hn: null });
  const stoop = bare(P0({ hip: [4, -44], lean: 42, curl: 20, nod: 20, fn: [22, 0, 0], ff: [-14, 0, 24], sw: lean(72, 40), hN: [46, -7], sway: 4 }));
  A.stoop = { loop: false, frames: [f(8, bare(P0({ hip: [2, -55], lean: 22, curl: 10, nod: 12, hN: [40, -40], sw: lean(56, 30) }))), f(12, stoop), f(8, P0({ hip: [2, -55], lean: 18, curl: 4, nod: 6, hN: [26, -72], halo: false, sw: lean(28, 14) })), f(8, P0({ hip: [0, -63], lean: 0, curl: -2, hN: [10, -112], sw: lean(26, 18), sway: -1 })), f(6, P0({ sway: 1 }))] };
  // ---- the cracking: struck, he bows over the sword and the first seams open; then the rupture, held: the chest thrown
  // up and out, the head back, the arms flung wide, the gold running wider (crk: how far the cracks have run), until the
  // stone is split through and the eyes open (the module lays the cracked overlay from frame 3)
  const rupture = { hip: [-4, -62], lean: -14, curl: -14, nod: -22, br: 2, sw: { ...TIP([30, 0], 30), hf: null }, hF: [-30, -96], sway: -4, flare: 8, tassel: 3 };
  A.crack = { loop: false, frames: [f(10, P0({ hip: [-2, -58], lean: 14, curl: 14, nod: 18, sw: TIP([34, 0], 20), sway: 2, crk: 0.2 })), f(12, P0({ hip: [-1, -56], lean: 20, curl: 20, nod: 26, sw: TIP([34, 0], 16), sway: 3, crk: 0.45 })),
    f(8, P0({ ...rupture, hip: [-3, -61], lean: -8, curl: -8, nod: -12, br: 1.4, crk: 0.75 })), f(16, P0(rupture)), f(12, P0({ hip: [-1, -62], lean: 2, curl: 0, nod: 0, sw: LOW(0, -2), sway: 1 }))] };
  // ---- the end: he staggers, goes down on a knee on his planted sword, bows his head, the nimbus drops from behind it
  // (the module lets it fall and ring on the flags), and the stone gives way
  const dT = [33, 4.4], kn = (o) => P0({ hip: [-4, -40], lean: 18, curl: 10, nod: 24, fn: [14, 0, 0], ff: [-26, 0, 70], sw: TIP(dT, 0, 2.4, 0.6), bite: 1, ...o });
  A.death = { loop: false, frames: [f(10, P0({ hip: [-4, -61], lean: -12, curl: -10, nod: -22, sw: SW([14, -78], 40), sway: -4, flare: 4 })), f(8, P0({ hip: [-2, -53], lean: 4, curl: 4, nod: 0, fn: [14, 0, 0], ff: [-18, 0, 30], sw: TIP([dT[0], -4], 6, 6, 2), sway: 2 })), f(14, kn({ nod: 10, sway: 3 })), f(26, kn({})), f(10, kn({ halo: false })), f(8, kn({ halo: false, hip: [-4, -36], lean: 22, curl: 14, nod: 30 })), f(8, kn({ halo: false, hip: [-4, -31], lean: 30, curl: 20, nod: 36, sway: 2, sw: TIP(dT, 12, 2.4, 0.6) })),
    ...[0.3, 0.55, 0.8, 1].map((k) => f(6, kn({ halo: false, hip: [-4, -31], lean: 30, curl: 20, nod: 36, sway: 2, sw: TIP(dT, 12, 2.4, 0.6), crumble: k })))] };
  return A;
}

// every pose is painted twice, whole and cracked: the whole figure goes in the atlas, and beside it only what the
// cracking changed (the ichor in the seams, the open eyes) as <frame>k, to be laid over it
export function bake() {
  const atlas = new Atlas(2048), A = anims(), meta = { kinds: { cloister: {} } }, seen = new Map(), preview = []; let n = 0;
  for (const [name, an] of Object.entries(A)) {
    const m = (meta.kinds.cloister[name] = { frames: [], dur: an.frames.map((q) => q.dur), loop: !!an.loop }), pts = {};
    an.frames.forEach((fr, i) => {
      const key = JSON.stringify(fr.p); let hit = seen.get(key);
      if (!hit) {
        const r = drawWarden(fr.p), k = `cw_${n++}`, c = drawWarden({ ...fr.p, cr: 1 }), ov = new Img(r.img.w, r.img.h);
        if (r.reach > 0.6) console.log(`  ${name} ${i}: a hand is ${r.reach.toFixed(1)} px short of the grip`);
        for (let j = 0; j < ov.d.length; j++) if (c.img.d[j] !== r.img.d[j] && c.img.d[j] >>> 24) ov.d[j] = c.img.d[j];
        atlas.add(k, r.img, { ox: r.ox, oy: r.oy }); atlas.add(k + 'k', ov, { ox: r.ox, oy: r.oy });
        hit = { key: k, img: r.img, crk: c.img, ox: r.ox, oy: r.oy, pts: r.pts }; seen.set(key, hit);
      }
      m.frames.push(hit.key); preview.push({ img: hit.img, ox: hit.ox, oy: hit.oy, anim: name, i }); preview.push({ img: hit.crk, ox: hit.ox, oy: hit.oy, anim: name + ' cracked', i });
      for (const [pn, q] of Object.entries(hit.pts)) (pts[pn] || (pts[pn] = new Array(an.frames.length).fill(0)))[i] = [Math.round(q[0]), Math.round(q[1])];
    });
    m.pt = pts; if (an.extra) Object.assign(m, an.extra);
  }
  const B = { atlas, meta, preview };
  for (const [nm, F] of [['plinth', plinth(false)], ['plinth_broken', plinth(true)], ['nimbus_down', nimbusDown()], ...[0, 1, 2].map((k) => ['shard_' + k, shard(k)])]) addStill(B, nm, F.img, F.ox, F.oy, nm.replace(/_\d$/, ''));
  angled(B, 'nimbus', 4, 44, (L, a, c, i) => haloRing(L, a, c, i));
  return B;
}

if (process.argv[1] && process.argv[1].endsWith('cloister.mjs')) {
  const out = process.env.OUT || '/tmp/out/', { preview } = bake(), only = process.argv[2];
  const fr = preview.filter((p) => (only ? p.anim.startsWith(only) : !/cracked/.test(p.anim)));
  contact(fr, { cols: 6, cell: [260, 250], origin: [110, 228], title: 'THE MARBLE WARDEN' }).save(out + 'boss_cloister' + (only ? '_' + only.replace(/\W/g, '') : '') + '.png', +(process.argv[3] || 2));
  console.log(fr.length, 'frames');
}

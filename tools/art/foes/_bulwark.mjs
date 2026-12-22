import {harness} from './_recast.mjs';
// The Bulwark Knight (kind `shieldknight`, atlas foe_knights), repainted on its own rig. Empty plate walked by the
// oath-light: a great helm with a gilt cross and a night-blue mantling, a globose breastplate, fanned couters and
// poleyns, and the castle's cracked bell on a heater he keeps square to you. Everything is drawn in the space of the
// bone it rides on (plates as contours with banded metal light, helm, shield, gauntlets and sabatons pixelled by hand as
// grids), so trim never slides off its plate. The clips keep the old timing, root motion, blows and events exactly
// (src/foes/knights.js reads them); only the drawing and the poses are new.
import { plateRig, local as zlocal, add as zadd, bar } from './_plate.mjs';
import { armiger, TONES as AT } from './_armiger.mjs';
import { FG, ENV, HERO, C, clamp, lerp, hash, bayer, grid, Img, Frame, ribbon, dir, add, sub, len, ikp, blend, LIGHT, R, unit, perp, mid, dissolve, paintHead, inE, inPoly, f, airOf } from './_garrison.mjs';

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
// a man's frame measured off the hero's (tools/art/hero.mjs: torso 17, thigh 15, shin 14.5, ankle 3); the plate adds bulk, not length
const B = { T: 17, UA: 8.6, FA: 7.8, TH: 15, SH: 14.5, ANK: 3 };
export function solve(p) {
  const hip = [Math.round(p.hip[0]), -Math.round(p.hip[1])], u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0)), f1 = perp(u1), f2 = perp(u2), tw = p.tw || 0;
  const mdl = add(hip, u1, B.T / 2), neck = add(mdl, u2, B.T / 2);
  const shN = add(add(neck, u2, -2.4), f2, -1.6 + tw * 1.6), shF = add(add(neck, u2, -2.8), f2, 2.4 - tw * 0.8 + (p.drive || 0));
  const arm = (sh, a, tgt, bend) => {
    if (tgt) { const r = ikp(sh, [tgt[0], -tgt[1]], B.UA, B.FA, bend); return { sh, el: r.mid, hand: r.end }; }
    const el = add(sh, dir(a[0]), B.UA); return { sh, el, hand: add(el, dir(a[0] + a[1]), B.FA) };
  };
  const armN = arm(shN, p.an || [20, 80], p.anT, p.anB ?? 1);
  const sd = p.sd || [12, 33], sc = [Math.round(sd[0]), -Math.round(sd[1])], grip = add(sc, [-2.5, 1]);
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
  const litFront = o.lit ?? dot2(n, L2) > -0.2, cap = o.far ? 3 : 6;
  local(L, p0, u, n, l + 7, (a, b) => {
    if (a < (o.a0 ?? -0.5) || a > l + (o.a1 ?? 0.5)) return 0; const t = clamp(a / l), [bf, bb] = prof(t, a);
    if (b > bf || b < bb) return 0;
    const dl = litFront ? bf - b : b - bb, dd = litFront ? b - bb : bf - b;
    const x = o.extra && o.extra(a, b, t, dl, dd, l); if (x !== undefined && x !== null) return x === 0 ? 0 : S[clamp(Math.min(x - F, cap), 0, 6)];
    const gl = !o.far && dl >= 1 && dl < 2 && o.glint && o.glint(a, l);
    const i = gl ? 5 : dl < 1 ? 4 : dd < 1 ? 1 : dd < (o.shade ?? 2.1) ? 2 : 3;
    return S[clamp(Math.min(i - F, cap), 0, 6)];
  });
}
function drawLeg(L, T, g, lg, far) {
  const F = far ? 1 : 0, hip = T(lg.root), kn = T(lg.knee), an = T(lg.ankle);
  const fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);   // knee-cap side (pixel space: y down)
  // cuisse: full under the faulds, narrowing to the knee; its glint a short run stopping short of the poleyn
  piece(L, hip, kn, fr, (t) => [lerp(3.1, 2.4, t), -lerp(3.5, 2.5, t) - Math.sin(t * Math.PI) * 0.5], { far, a0: -1.5, glint: (a, l) => a > l - 8 && a < l - 3.5,
    extra: (a, b, t, dl, dd, l) => (a > l - 2.4 && a < l - 1.4 ? (dl < 1 ? 3 : 1) : null) });
  // greave: a straight shin, the calf swelling behind it, a narrow ankle; a joint line under the knee and at the ankle
  piece(L, kn, an, fr, (t) => [lerp(2.3, 1.7, t), -(lerp(2.2, 1.8, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.3)], { far, a1: 0.9, glint: (a, l) => a > 2.6 && a < l - 3,
    extra: (a, b, t, dl, dd, l) => (a < 1.2 ? (dl < 1.5 ? 3 : 1) : a > l - 0.4 ? 1 : null) });
  // poleyn: an almond cop over the knee with its own glint, a ribbed fan on its outer side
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
      const i = far ? (v > -0.25 ? 3 : v > -0.7 ? 2 : 1) : v > 0.3 && e < 0.42 ? (v > 0.5 ? 6 : 5) : v > -0.25 ? 4 : v > -0.7 ? 3 : 1;
      return S[clamp(i - (far ? 0 : 0), 0, 6)];
    });
  }
  // sabaton
  const ft = SABATON[lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat'][far ? 1 : 0];
  L.blit(ft.im, Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}
// sabatons: lames over the instep, a pointed toe. Drawn with the ankle at `at`
const SAB = {
  flat: { at: [2, 1], g: ['.343......', '.24451....', '.2345155..', '0011111223'] },
  tip: { at: [2, 1], g: ['.343.....', '.24451...', '.2345155.', '.01123455', '...011234', '......012'] },
  heel: { at: [2, 1], g: ['.343..45', '.244515.', '.23445..', '.0012...'] },
};
const SABATON = Object.fromEntries(Object.entries(SAB).map(([k, v]) => [k, [0, 1].map((far) => ({ im: G(v.g, {}, far), at: v.at }))]));

// ------------------------------------------------------------------------------------------------ the torso
// In its own space: u up the spine from the hip (0) to the neck (18), v forward. A globose breastplate with its keel,
// three faulds under it, a sword belt slung low across the hips, the gorget at the throat.
const back = (u) => (u < 4 ? -4.8 : u < 7.5 ? lerp(-4.8, -4.6, (u - 4) / 3.5) : u < 15 ? lerp(-4.6, -6.4, (u - 7.5) / 7.5) : lerp(-6.4, -3.6, (u - 15) / 3.4));
const front = (u) => (u < 4 ? 4.4 : u < 7.5 ? lerp(4.4, 4.6, (u - 4) / 3.5) : u < 11.5 ? lerp(4.6, 6.6, Math.sin(((u - 7.5) / 4) * Math.PI / 2)) : u < 15.5 ? lerp(6.6, 5.2, (u - 11.5) / 4) : lerp(5.2, 3.4, (u - 15.5) / 2.6));
export function drawTorso(L, T, g, p) {
  const c0 = T(g.mdl), belt = (v) => 2.4 - v * 0.16;   // the belt slants down to the front
  L.fill(Math.floor(c0[0] - 16), Math.floor(c0[1] - 16), Math.ceil(c0[0] + 16), Math.ceil(c0[1] + 16), (x, y) => {
    const w = sub([x + 0.5, y + 0.5], T([0, 0])), q = [w[0], w[1]];
    // lower frame (hip -> waist), upper frame (waist -> neck): the curl bends the chest over
    const d0 = sub(q, g.hip); let u = dot2(d0, g.u1), v = dot2(d0, g.f1);
    if (u > B.T / 2) { const d1 = sub(q, g.mdl); u = B.T / 2 + (d1[0] * g.u2[0] + d1[1] * g.u2[1]); v = d1[0] * g.f2[0] + d1[1] * g.f2[1]; }
    if (u < -0.6 || u > B.T + 0.4) return 0; u *= 18 / B.T;   // the plates are laid out on an 18-step spine
    const bk = back(u), fr = front(u); if (v < bk || v > fr) return 0;
    const s = (v - (bk + fr) / 2) / ((fr - bk) / 2);   // -1 back .. 1 front
    const df = fr - v, db = v - bk;
    // the sword belt, slung low and slanting to the front, its gilt buckle
    const bl = belt(v); if (u > bl - 0.8 && u < bl + 0.9) { if (v > 1.4 && v < 3.4) return GD[u > bl ? 4 : 2]; return LE[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
    // faulds: two lames, each shadowed under the one above and lit along its roll
    if (u < 5.2) { const f = ((5.2 - u) / 2.6) % 1; if (f < 0.34) return S[db < 1 ? 0 : 1]; if (f > 0.7 && df < 5) return S[df < 1 ? 2 : 3]; return S[db < 1 ? 1 : 2]; }
    // gorget, in the shadow of the helm
    if (u > 16.3) return S[u < 17.1 && db > 2.5 ? 3 : 1];
    // the plackart: the lower plate, its upper edge arching up to the front
    const pk = 7.2 + Math.max(0, v) * 0.32;
    if (u < pk) { if (u > pk - 0.8) return S[df < 2.5 ? 4 : 3]; return S[db < 1 ? 1 : df < 2 ? 3 : 2]; }
    if (u < pk + 0.8) return S[1];
    // the breastplate, a step behind the near arm: the side in shadow, the keel, the front plane and the crest of its
    // globe curving along the front, brightest at the breast's crown
    const ridge = 1.2 + (u - 8) * 0.1;
    if (v > ridge - 0.5 && v < ridge + 0.5 && u > 9.5 && u < 15.6) return S[4];
    if (v > ridge) { if (df < 1) return S[2]; if (df < 2.4 && u > 10 && u < 15.4) return S[u > 11.8 && u < 13.8 ? 5 : 4]; return S[3]; }
    if (db < 1) return S[1];
    return S[2];
  });
}

// ------------------------------------------------------------------------------------------------ arms
function drawArm(L, T, a, g, far, o = {}) {
  const F = far ? 1 : 0, sh = T(a.sh), el = T(a.el), hd = T(a.hand), uf = unit(el, hd);
  const tube = (p0, p1, w0, w1, tones) => {
    const u = unit(p0, p1), n0 = perp(u), fr = dot2(n0, L2) >= 0 ? n0 : neg(n0);
    piece(L, p0, p1, fr, (t) => [lerp(w0, w1, t) / 2, -lerp(w0, w1, t) / 2], { far, a0: -0.8, a1: 0.6, extra: (aa, b, t, dl, dd) => tones(aa, dl, dd, len(sub(p1, p0))) });
  };
  // rerebrace: a plain tube in the mid tone, a lame line across it
  tube(sh, el, 4.6, 4, (aa, dl, dd) => (Math.abs(aa - 3.4) < 0.5 ? (dl < 1 ? 3 : 1) : dl < 1 ? 4 : dd < 1 ? 1 : dd < 2 ? 2 : 3));
  // vambrace: lit on top, dark beneath, a hard line where the gauntlet's cuff closes over it
  const wr = add(hd, uf, -1.6);
  tube(el, wr, 4, 3.4, (aa, dl, dd, l) => (aa > l - 0.6 ? 0 : dl < 1 ? 5 : dl < 2 ? 4 : dd < 1 ? 1 : 2));
  // the gauntlet's cuff, flared over the wrist, and its dark lip
  { const n = perp(uf), lf = Math.sign(dot2(n, L2) || 1); local(L, wr, uf, n, 4, (aa, b) => { if (aa < -1.1 || aa > 0.9 || Math.abs(b) > 2.4 + aa * 0.5) return 0; if (aa < -0.3) return S[clamp(0 + F, 0, 6)]; return S[clamp((b * lf > 0.6 ? 5 : b * lf > -0.8 ? 4 : 2) - F, 0, 6)]; }); }
  // couter: a round cop on the point of the elbow and a one-pixel fan toward the crook
  { const ua = unit(sh, el), k = sub(uf, ua), out = len(k) > 0.25 ? unit([0, 0], neg(k)) : perp(ua), c = add(el, out, 0.6);
    if (len(k) > 0.25) { const q = add(el, unit([0, 0], k), 1.8); on(L, q, S[clamp(3 - F, 0, 6)]); }
    local(L, c, [1, 0], [0, 1], 3, (aa, b) => { if (Math.abs(aa) > 1.5 || Math.abs(b) > 1.5 || (Math.abs(aa) > 1 && Math.abs(b) > 1)) return 0; const v = aa * 0.6 - b * 0.8; return S[clamp((v > 0.5 ? 6 : v > -0.3 ? 4 : 2) - F, 0, 6)]; }); }
  // the hand
  const im = handImg(o.hand || 'fist', uf, far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1]));
}
// pauldron: a domed cop and two lames, carried half by the arm and half by the chest so it neither sticks to a raised
// arm nor leaves it; one glint on the dome
function drawPauldron(L, T, a, g, far) {
  const F = far ? 1 : 0, sh = T(a.sh), ua = unit(a.sh, a.el), ax = unit([0, 0], add(ua, [-g.u2[0] * 0.9, -g.u2[1] * 0.9])), n0 = perp(ax), n = dot2(n0, L2) >= 0 ? n0 : [-n0[0], -n0[1]];
  const c = add(sh, ax, -0.6);
  local(L, c, ax, n, 9, (aa, b) => {
    const dome = (aa / 4.2) ** 2 + (b / 5) ** 2 <= 1 && aa < 1.8;
    const l1 = aa >= 1.2 && aa < 3.6 && Math.abs(b) < 4.6 - (aa - 1.2) * 0.2;
    const l2 = aa >= 3.4 && aa < 5.6 && Math.abs(b) < 4 - (aa - 3.4) * 0.3;
    if (!dome && !l1 && !l2) return 0;
    const s = b / 5;
    if (dome && aa < 1.8 && (aa > 1.1 || !l1)) {
      if (aa > 1.1) return S[clamp(1 - F, 0, 6)];
      if (!far && aa > -2.6 && aa < -1.2 && b > 1.6 && b < 3.4) return S[6];          // the glint
      const v = s * 0.8 - aa / 4.2 * 0.5; return S[clamp((v > 0.35 ? 4 : v > -0.45 ? 3 : 2) - F, 0, 6)];
    }
    if (l1 && aa < 3.4) { if (aa > 3) return S[clamp(1 - F, 0, 6)]; return S[clamp((s > 0.6 ? 4 : s > -0.3 ? 3 : 2) - F, 0, 6)]; }
    if (aa > 5.1) return S[clamp(1 - F, 0, 6)];
    return S[clamp((s > 0.6 ? 4 : s > -0.2 ? 3 : 2) - F, 0, 6)];
  });
}

// gauntlets, pixelled by hand: the wrist's dark cuff line at the left, the knuckle ridge catching the light at the right
const GAUNT = {
  fist: { r: ['0345..', '034565', '023454', '0.233.'], dr: ['03....', '0345..', '.03565', '..2344', '...22.'], d: ['0000', '3455', '2345', '2356', '.24.'] },
  open: { r: ['0345...', '0345565', '0234443', '0.22...'], dr: ['03....', '0345..', '.03555', '..2.44', '....22'], d: ['0000', '3455', '2345', '2.3.4', '2.3.3'] },
};
const HC = new Map();
function handImg(shape, u, far) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, key = shape + o + far;
  if (HC.has(key)) return HC.get(key);
  const H = GAUNT[shape] || GAUNT.fist, mir = (r) => r.map((s) => [...s].reverse().join('')), vf = (r) => [...r].reverse().map((s) => s.replace(/[1-6]/g, (c) => String(clamp(7 - +c, 1, 6))));
  const rows = [H.r, H.dr, H.d, mir(H.dr), mir(H.r), mir(vf(H.dr)), vf(H.d), vf(H.dr)][o];
  const img = G(rows, {}, far ? 1 : 0), r = { img, c: [img.w / 2, img.h / 2] }; HC.set(key, r); return r;
}

// ------------------------------------------------------------------------------------------------ the helm
// The great helm, pixelled by hand at the angles it is seen: crown rounded to a low ridge, the face plate a prow with
// the gilt cross down it and along the brow, the sight slit with the oath-light in it, breaths below.
// 0-6 steel, g G gilt (shadow, lit), e E the oath-light (glow, core), k the dark of the slit. `at` = the top of the neck.
const HELMS = {
  level: { at: [5, 13], g: [
    '....12344....',
    '..1123455543.',
    '..12234556654',
    '.112234556G54',
    '.112234556G55',
    '.gggggGGGGGG5',
    '.1123kkEEkGkk',
    '.112234eekG54',
    '.11223kk55G54',
    '.112234455G54',
    '.11223kk55G54',
    '.112234455G54',
    '0112233445G55',
    '.011112233334'] },
};
// the helm nodding and thrown back: the same rows, each slid along so the crown leads (no pixel is resampled)
// mt: where the mantling hangs from (the back of the crown)
HELMS.level.mt = [2, 2];
const shear = (h, k) => { const rows = h.g, n = rows.length, sh = rows.map((_, r) => Math.round((n - 1 - r) * k)), lo = Math.min(...sh), w = Math.max(...rows.map((r) => r.length)) + Math.max(...sh) - lo;
  return { g: rows.map((r, i) => ('.'.repeat(sh[i] - lo) + r).padEnd(w, '.')), at: [h.at[0] + sh[n - 1] - lo, h.at[1]], mt: [h.mt[0] + sh[h.mt[1]] - lo, h.mt[1]] }; };
HELMS.nod = shear(HELMS.level, 0.24);
HELMS.back = shear(HELMS.level, -0.24);
const HELM_EXTRA = { g: GD[2], G: GD[4], e: O[3], E: O[4], k: VOID };
const HELMG = Object.fromEntries(Object.entries(HELMS).map(([k, v]) => [k, { im: G(v.g, HELM_EXTRA), at: v.at, mt: v.mt }]));
const helmFor = (deg) => (deg > 9 ? 'nod' : deg < -9 ? 'back' : 'level');

// the mantling: cloth from the crown of the helm hanging down behind it, dagged at the hem, lagging the head
function drawMantling(L, T, top, p, ml) {
  const sw = clamp(ml, -8, 14), ln = 19, n = 5, pts = [top]; let q = top;
  for (let i = 0; i < n; i++) { q = add(q, dir(-clamp(18 + i * 5 + sw * (0.5 + i * 0.5), 2, 84)), ln / n); pts.push(q); }
  ribbon(L, pts.map(T), pts.map((_, i) => lerp(3.2, 6.4, (i / n) ** 1.3)), (s, u) => {
    // the dagged hem: three tongues, the middle one cut short, the wine lining turned out at the tips of the others
    if (u > ln - 2.2) { const k = clamp(Math.floor((s + 1) * 1.5), 0, 2); if (k === 1) return u > ln - 2 ? 0 : NB[1]; return WN[k === 2 ? 3 : 2]; }
    // two fold crests running down and back, the body between them, the undercuts dark
    if ((Math.abs(s - 0.28) < 0.2 && u > 3 && u < ln - 3) || (Math.abs(s + 0.42) < 0.17 && u > 6 && u < ln - 2.4)) return NB[3];
    if (s < -0.78 || (Math.abs(s + 0.08) < 0.12 && u > 7)) return NB[1];
    return NB[2];
  }, { flat: true });
}

// ------------------------------------------------------------------------------------------------ the shield
// A heater, turned three-quarters to us: a flat top, its rim's thickness showing down the near edge, the steel rim lit
// along the top and the front. The field is matte paint in two flat bands; the castle's bell sits in the middle of it in
// gilt, cracked up from the lip as the great bell is, and the paint is gouged to the wood at the rim where blows landed.
// 0-6 steel, c d night-blue field (shadow, lit), b its dark lip, k-p gilt, w bare wood.
const SHIELD = { at: [8, 12], g: [
  '..455555555566..',
  '13ccccccdddddd5.',
  '13ccccccdddddd5.',
  '13ccccccddddww5.',
  '13ccccccddddbb5.',
  '13cccccnoddddd5.',
  '13ccccmnpodddd5.',
  '13ccccmnpodddd5.',
  '13cccclnoodddd5.',
  '13ccclmnoloddd5.',
  '13cccklmnlpddd5.',
  '13ccccckldddd5.',
  '13ccccccdddddd5.',
  '13ccccccdddddd4.',
  '12ccccccdddddd4.',
  '.12cccccdddddd4.',
  '.12cccccddddd4..',
  '..12wcccddddd4..',
  '..12bcccdddd4...',
  '...12cccdddd4...',
  '....12ccddd4....',
  '.....12cdd4.....',
  '......12d4......',
  '.......23.......'] };
const SHIELD_PAL = { b: NB[1], c: NB[2], d: NB[3], k: GD[0], l: GD[1], m: GD[2], n: GD[3], o: GD[4], p: GD[5], w: WD[3] };
// the shield tipped: its rows slid along (top forward in the bash, back as a blow lands, leaning on the heap)
const shearG = (h, k) => { const rows = h.g, n = rows.length, sh = rows.map((_, r) => Math.round((n - 1 - r) * k)), lo = Math.min(...sh), w = Math.max(...rows.map((r) => r.length)) + Math.max(...sh) - lo;
  return { g: rows.map((r, i) => ('.'.repeat(sh[i] - lo) + r).padEnd(w, '.')), at: [h.at[0] + sh[h.at[1]] - lo, h.at[1]] }; };
const SHIELDS = Object.fromEntries(Object.entries({ up: SHIELD, fwd: shearG(SHIELD, 0.17), back: shearG(SHIELD, -0.13), lean: shearG(SHIELD, -0.3) }).map(([k, v]) => [k, { im: G(v.g, SHIELD_PAL), at: v.at }]));

// ------------------------------------------------------------------------------------------------ the sword
// an arming sword at angles where a line steps evenly across the grid: wheel pommel, leather grip, gilt cross, a
// fullered blade with one lit edge
const RATIOS = [[1, 0], [4, 1], [3, 1], [2, 1], [3, 2], [1, 1], [2, 3], [1, 2], [1, 3], [1, 4]];
const ANG = []; for (let q = 0; q < 4; q++) for (const [x, y] of RATIOS) { const v = [[x, y], [-y, x], [-x, -y], [y, -x]][q], l = Math.hypot(v[0], v[1]); ANG.push([v[0] / l, v[1] / l]); }
const snapU = (u) => { let b = ANG[0], bd = -2; for (const a of ANG) { const d = a[0] * u[0] + a[1] * u[1]; if (d > bd) { bd = d; b = a; } } return b; };
function drawSword(L, h, w, o = {}) {
  const u = snapU(dir(w)), n = perp(u), lit = dot2(n, L2) >= 0 ? 1 : -1, bl = o.len ?? 24;
  // grip and pommel behind the fist
  for (let t = -4; t <= 1.5; t += 0.5) { const q = add(h, u, t); px(L, q[0], q[1], LE[t > -1 ? 3 : 2]); }
  const pm = add(h, u, -4.6); L.rect(Math.floor(pm[0]) - 1, Math.floor(pm[1]) - 1, 2, 2, GD[2]); px(L, pm[0], pm[1] - 1, GD[4]);
  // the cross: quillons swept a little toward the blade
  for (let s = -3.4; s <= 3.4; s += 0.4) { const q = add(add(h, u, 2.2 + Math.abs(s) * 0.12), n, s); px(L, q[0], q[1], GD[s * lit > 1 ? 4 : s * lit > -1 ? 3 : 2]); }
  // the blade: ricasso, fuller, the point
  const b0 = add(h, u, 2.8);
  for (let t = 0; t <= bl; t += 0.35) {
    const hw = t < bl - 3.2 ? 1.3 : t < bl - 1.4 ? 0.75 : 0.2;
    for (let s = -hw; s <= hw + 0.01; s += 0.35) {
      const q = add(add(b0, u, t), n, s), side = s * lit;
      const c = t > bl - 1.4 ? S[5] : side > 0.55 ? S[6] : side > 0.1 ? S[5] : Math.abs(s) < 0.4 && t > 1 && t < bl - 5 ? S[2] : side < -0.6 ? S[3] : S[4];
      px(L, q[0], q[1], c);
    }
  }
}
// the scabbard: from the belt at the far hip, hanging back; a sheen on the leather at the throat and above the chape
function drawScabbard(L, T, g, p) {
  const top = g.at(2.6, -3.2), d = dir(-clamp(22 + (p.scab || 0), 0, 60)), end = add(top, d, 20), a = T(top), b = T(end), u = unit(a, b), n0 = perp(u), n = dot2(n0, L2) >= 0 ? n0 : neg(n0);
  local(L, a, u, n, 22, (aa, bb) => {
    if (aa < 0 || aa > 20.4) return 0; const hw = lerp(1.6, 1.1, aa / 20); if (Math.abs(bb) > hw) return 0;
    if (aa > 18.4) return GD[aa > 19.4 ? 2 : 3];                                               // the chape
    if (aa < 1.2) return LE[1];                                                                  // the throat's binding
    const lit = bb > 0.2; if (lit && ((aa > 2.4 && aa < 5) || (aa > 14.6 && aa < 17.4))) return LE[4];
    return LE[lit ? 3 : 2];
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
// a sword's smear: a crescent about the shoulder from where the point was to where it is, its outer edge the point's own
// path, white at the leading end against the blade and breaking into dither toward the tail
function drawSmear(L, sm, T) {
  const c = T(sm.c), a0 = sm.a0, a1 = sm.a1, R0 = Math.max(sm.ra, sm.rb) + 2;
  for (let y = Math.floor(c[1] - R0); y <= Math.ceil(c[1] + R0); y++) for (let x = Math.floor(c[0] - R0); x <= Math.ceil(c[0] + R0); x++) {
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); let an = Math.atan2(dy, dx); while (an < a0) an += Math.PI * 2;
    const t = (an - a0) / (a1 - a0); if (t < 0 || t > 1) continue;
    const ro = lerp(sm.ra, sm.rb, t), w = lerp(0.6, sm.w, t ** 1.3), d = ro - r; if (d < 0 || d > w) continue;
    const k = d / Math.max(1, w), fade = t * (1 - k * 0.8);
    const c2 = d < 1.4 && t > 0.3 ? SM[t > 0.75 ? 3 : 2] : fade > 0.62 ? SM[2] : bayer(x, y) < fade * 1.5 ? SM[fade > 0.35 ? 1 : 0] : 0;
    if (c2) L.px(x, y, c2);
  }
}
// sparks where a blow rings off the shield: short gilt and white strokes thrown out from the point of impact
function drawSparks(L, q, k) {
  const rays = [[-60, 5], [-20, 6], [20, 4], [60, 5], [-100, 3], [100, 3]];
  for (const [a, l] of rays) { const u = dir(a + 90 + k * 7), p0 = add(q, u, 1.4 + k * 1.5), p1 = add(p0, u, l - k); for (let t = 0; t <= 1; t += 0.2) { const r = add(p0, sub(p1, p0), t); L.px(Math.floor(r[0]), Math.floor(r[1]), t < 0.4 ? HERO.gold[4] : t < 0.7 ? GD[4] : GD[3]); } }
  L.px(Math.floor(q[0]), Math.floor(q[1]), HERO.gold[4]);
}

// ------------------------------------------------------------------------------------------------ the figure
// eye: the oath-light in the slit, 0 steady, 1 flared, 2 and 3 failing, 4 out
const EYES = { 0: {}, 1: { e: O[4] }, 2: { e: O[2], E: O[3] }, 3: { e: O[1], E: O[2] }, 4: { e: VOID, E: VOID } };
const HELMC = new Map();
const helmImg = (k, eye = 0) => { const key = k + eye; if (!HELMC.has(key)) HELMC.set(key, G(HELMS[k].g, { ...HELM_EXTRA, ...EYES[eye] })); return HELMC.get(key); };
export function figure(p, o = {}) {
  const F = new Frame(220, 170, 100, 140), g = solve(p), T = (q) => F.P(q), skip = o.skip || '';
  const hq = add(add(g.neck, g.u2, 0.6), [p.hx || 0, -(p.hy || 0)]), hdeg = (p.ht || 0) + 0.4 * (p.lean + (p.curl || 0));
  const hk = p.helm || helmFor(hdeg), H = HELMS[hk], him = helmImg(hk, p.eye || 0), head = !p.helmOff;
  const hpx = T(hq), hx = Math.round(hpx[0] - H.at[0]), hy = Math.round(hpx[1] - H.at[1]);
  const skin=harness(F,g,p,T);
  skin?.back();
  const SH = SHIELDS[p.st || 'up'];
  const shield = () => { if (!skip.includes('shield')) F.part((L) => { const c = T(g.sc); L.blit(SH.im, Math.round(c[0] - SH.at[0]), Math.round(c[1] - SH.at[1])); }, { sep: S[0] }); };
  const nearArm = () => { if (!skip.includes('nearArm')) F.part((L) => { if(skin)return skin.arm(L,g.armN,false); drawArm(L, T, g.armN, g, false, { hand: p.hn }); drawPauldron(L, T, g.armN, g, false); }, { sep: S[1] }); };
  const sword = () => { if (!p.noSword) F.part((L) => drawSword(L, T(g.armN.hand), p.w), { sep: S[1] }); };
  // behind everything: the mantling, the scabbard, the far arm and leg
  if (!skin && head) F.part((L) => drawMantling(L, T, [hx + H.mt[0] + 0.5 - F.ox, hy + H.mt[1] + 0.5 - F.oy], p, p.ml || 0), { sep: NB[0] });
  F.part((L) => drawScabbard(L, T, g, p), { sep: LE[0] });
  if (!skip.includes('farArm')) F.part((L) => skin ? skin.arm(L,g.armF,true) : drawArm(L, T, g.armF, g, true, { hand: 'fist' }), { sep: S[0] });
  F.part((L) => skin ? skin.leg(L,g.legF,true) : drawLeg(L, T, g, g.legF, true), { sep: S[0] });
  F.part((L) => skin ? skin.leg(L,g.legN,false) : drawLeg(L, T, g, g.legN, false), { sep: S[1] });
  if (!skip.includes('farP')) F.part((L) => drawPauldron(L, T, g.armF, g, true), { sep: S[0] });
  F.part((L) => skin ? skin.chest(L) : drawTorso(L, T, g, p), { sep: S[1] });
  if (!head) F.part((L) => { const q = T(add(g.neck, g.u2, 0.6)), u = g.u2, n = g.f2; local(L, q, [u[0], u[1]], [n[0], n[1]], 4, (a, b) => (Math.abs(b) < 3.4 && a > -0.6 && a < 1.2 ? (a > 0.4 || Math.abs(b) < 2.4 ? VOID : S[3]) : 0)); });   // the gorget, open and empty
  if (p.wBack) sword();
  if (head) F.part((L) => skin ? skin.head(L,hpx) : L.blit(him, hx, hy), { sep: S[0] });
  if (p.armBehind) nearArm();
  if (p.floorSword) F.part((L) => { const [x, h, w] = p.floorSword; drawSword(L, T([x, -h]), w); }, { sep: S[1] });
  shield();
  if (!p.wBack) sword();
  if (!p.armBehind) nearArm();
  if (p.helmOff && skin?.loose) F.part((L) => skin.loose(L, T([p.helmOff.x, 6 - p.helmOff.h]), Math.abs(p.helmOff.d || 0) > 40 ? 'rest' : 'nod', p.helmOff.eye), { sep: S[0], sepAll: true }); else
  if (p.helmOff) { const { x, h, d, eye } = p.helmOff; F.part((L) => paintHead(L, T([x, -h]), d, (xx, yy, Sh) => helmShape(xx, yy, Sh, eye ?? 0), { r: 14 }), { sep: S[0], sepAll: true }); }
  if (p.smear) F.part((L) => drawSmear(L, p.smear, T));
  if (p.wisp) F.part((L) => drawWisp(L, T(p.wisp.at), p.wisp.t));
  if (!p.air) for (let y = F.oy; y < F.h; y++) for (let x = 0; x < F.w; x++) F.img.px(x, y, 0);
  F.finish({selout:!skin});
  if (p.sparks) { const L = F.layer(); drawSparks(L, T(p.sparks.at), p.sparks.k || 0); F.img.blit(L, 0, 0); }
  if (!p.air) for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0);
  if (o.dissolve) dissolve(F.img, o.dissolve, 5);
  F.g = g;
  return F;
}
// where the sword's point is in a pose
export const tipOf = (p) => { const g = solve(p); return add(g.armN.hand, snapU(dir(p.w)), 26.6); };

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
// Root motion is taken as a frame is left, so a foot that stays planted through an advance is drawn that much further
// back in the frames after it. Hip and shield sit on whole pixels, so what only rides along is never redrawn.
export const GUARD = { hip: [0, 29], lean: 6, curl: 2, an: [-18, 106], w: 153, sd: [14, 33], fn: [5, 0, 0], ff: [-5, 0, 0] };
const P = (o) => ({ ...GUARD, ...o });
const mix = (a, b, t) => blend(a, b, t);
// the sword cocked back over the shoulder, clear of the shield: the fist by the shield's top corner, the blade behind
const COCK = { an: [40, 110], w: 230, wBack: 1 };
// a crescent from the point's angle in pose a to its angle in pose b, about b's sword shoulder
const smearOf = (a, b, w = 5, from = 0.4) => {
  const c = solve(b).shN, ta = tipOf(a), tb = tipOf(b), ra = len(sub(ta, c)), rb = len(sub(tb, c));
  const s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]); while (a1 < s0) a1 += Math.PI * 2;   // forward over the top: clockwise on screen
  return { c, a0: lerp(s0, a1, from), a1, ra: lerp(ra, rb, from), rb, w };
};

export function anims() {
  // idle: the legs never move. The plate settles from the top down and lifts again: the helm sinks a pixel, the shield
  // follows it a frame later, the mantling stirs, the light in the slit swells and dims
  const idle = { loop: true, frames: [
    f(15, P({ ml: 0 })),
    f(13, P({ hy: -1, eye: 1, ml: 1.5 })),
    f(15, P({ hy: -1, sd: [14, 32], eye: 1, ml: 3 })),
    f(13, P({ sd: [14, 32], ml: 1.5 })),
  ] };
  // walk: a shield-wall step. Each foot is planted five frames of eight and swung low for three, so both stand at every
  // change of weight. The body bobs in whole pixels (down as the weight lands, up over the passing leg), the shield a
  // frame behind it, the mantling and the scabbard a frame behind that.
  const PL = 5, A = 2, X0 = 6, bob = [0, -1, 0, 1, 0, -1, 0, 1];
  const foot = (k) => { k = ((k % 8) + 8) % 8; if (k < PL) return k === PL - 1 ? [X0 - A * k, 2, 16] : [X0 - A * k, 0, 0]; const t = (k - (PL - 1)) / (8 - PL + 1); return [lerp(X0 - A * (PL - 1), X0, t), [2.6, 4.4, 2.4][k - PL], [20, 4, -12][k - PL]]; };
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, k) => {
    const b = bob[k], b1 = bob[(k + 7) % 8], b2 = bob[(k + 6) % 8];
    return f(7, P({ hip: [0, 29 + b], lean: 8, fn: foot(k), ff: foot(k + 4), sd: [14, 33 + b1], ml: 4 - 3 * b2, scab: 4 - 5 * b2 }), { adv: 2 });
  }) };
  // the cut: he steps the back foot out and sits on it as the blade goes up behind the helm; the front foot lifts as the
  // blade whips over in one smear and lands in a long lunge for the held extreme, arm at full stretch, blade level at the
  // chest, the shield swung wide; then the back foot drags up and the front steps back into guard
  const c0 = P({ hip: [-1, 29], lean: 2, curl: 0, an: [110, 70], w: 208, wBack: 1, sd: [12, 35], ht: -2, fn: [5, 0, 0], ff: [-11, 4, 20] });
  const c1 = P({ hip: [-2, 28], lean: -5, curl: -5, tw: -0.8, an: [168, 58], w: 236, wBack: 1, sd: [16, 36], ht: -6, fn: [5, 0.6, -8], ff: [-10, 0, 0] });
  const c2 = P({ hip: [1, 28], lean: 9, curl: 3, tw: 0.6, an: [150, -6], w: 146, sd: [10, 33], fn: [9, 2, -6], ff: [-10, 0, 12] });
  const c3 = P({ hip: [2, 27], lean: 15, curl: 5, tw: 1, an: [92, -2], w: 92, sd: [6, 30], fn: [11, 0, 0], ff: [-13, 2, 26], ht: 2 });
  const c4 = P({ hip: [2, 27], lean: 16, curl: 6, tw: 1, an: [84, -6], w: 80, sd: [7, 31], fn: [11, 0, 0], ff: [-10, 2, 34], ht: 4 });
  const c5 = { ...mix(c4, GUARD, 0.75), w: 130, sd: [13, 33], fn: [6, 1.5, -8], ff: [-6, 0, 0] };
  const cut = { loop: false, frames: [
    f(5, c0), f(10, c1),
    f(2, { ...c2, smear: smearOf(c1, c2, 13, 0.42) }, { adv: 3, hit: [-20, -84, 50, 35] }),
    f(8, c3, { hit: [15, -62, 36, 34] }),   // (the blade's own height and the stroke under it: the box used to sit on top of the blade)
    f(8, c4), f(8, c5),
  ] };
  // the bash: he drops, pulls the shield flat to his chest with its top tipped at you, tucks the helm behind the rim so
  // only the gilt brow and the flaring slit show, the sword cocked back; then stamps the front foot and drives off the
  // straight back leg, the whole wall of the shield going in tipped forward
  const b0 = P({ ...COCK, hip: [-2, 27], lean: 2, curl: -2, tw: 0.8, sd: [10, 32], st: 'fwd', ht: 12, hy: -1, eye: 1, fn: [5, 0, 0], ff: [-10, 0, 0] });
  const b1 = P({ ...COCK, hip: [3, 26], lean: 16, curl: 3, tw: -0.8, drive: 2, sd: [19, 31], st: 'fwd', ht: 8, fn: [8, 1, 0], ff: [-10, 2, 22] });
  const b2 = P({ ...COCK, hip: [0, 26], lean: 14, curl: 3, tw: -0.6, drive: 1.6, sd: [15, 31], st: 'fwd', ht: 6, fn: [4, 0, 0], ff: [-14, 2, 22] });
  const b3 = { ...mix(b2, GUARD, 0.65), st: 'up', wBack: 0, w: 125, fn: [4, 0, 0], ff: [-6, 2, 16] };
  const bash = { loop: false, frames: [f(7, b0), f(3, b1, { adv: 4, hit: [8 + BASH, -46, 16, 36] }), f(10, b2), f(8, b3)] };
  // the guard-break (bashBreak, his answer after two blows rung off the shield): he sinks and turns his shield shoulder
  // in, the helm tucked down behind the rim and the sword cocked well back, the weight all on the back leg (the drill
  // holds this under the crimson tell); then he drives off it, the whole shoulder behind the shield's face, the front
  // foot stamped a long pace on; he is left overreached, chest over the front knee, and comes back to guard slowly
  const g0 = P({ ...COCK, hip: [-4, 25], lean: -1, curl: -3, tw: -1.1, drive: 0.6, sd: [7, 30], st: 'fwd', ht: 15, hy: -1, eye: 1, fn: [6, 0, 0], ff: [-13, 0, 0] });
  const g1 = P({ ...COCK, hip: [6, 24], lean: 24, curl: 5, tw: -1.3, drive: 3.4, sd: [23, 29], st: 'fwd', ht: 12, fn: [13, 0, 0], ff: [-11, 2.6, 30] });
  const g2 = P({ ...COCK, hip: [5, 23], lean: 26, curl: 6, tw: -1.1, drive: 3, sd: [21, 27], st: 'fwd', ht: 10, fn: [12, 0, 0], ff: [-15, 1.4, 28], eye: 1 });
  const g3 = { ...mix(g2, GUARD, 0.45), st: 'fwd', wBack: 1, w: 200, fn: [9, 0, 0], ff: [-10, 1, 16] };
  const g4 = { ...mix(g2, GUARD, 0.8), st: 'up', wBack: 0, w: 140, fn: [6, 0, 0], ff: [-6, 0, 0] };
  const bashBreak = { loop: false, frames: [f(12, g0), f(3, g1, { adv: 6, hit: [10 + BASH, -48, 18, 40] }), f(4, g1, { adv: 2, hit: [12 + BASH, -48, 16, 40] }), f(12, g2), f(9, g3), f(8, g4)] };
  // the block: the blow rings off the shield, which is knocked back to him with its top tipped back; the helm follows a
  // beat late; he braces on a straight back leg for the slide the blow gives him
  const BL = { an: [20, 120], w: 175 };
  const block = { loop: false, frames: [
    f(3, P({ ...BL, hip: [-1, 29], lean: 4, sd: [11, 33], st: 'back', hx: -1, sparks: { at: [20, -40], k: 0 } })),
    f(8, P({ ...BL, w: 165, hip: [0, 29], lean: 5, sd: [12, 33], hx: -2, sparks: { at: [21, -40], k: 1 } })),
  ] };
  // hurt: the guard broken open (helm snapped back, shield knocked high, sword arm flung behind), the front foot torn off
  // the floor; it comes down a stumbling step back with the back heel dragging
  const h0 = P({ hip: [-3, 29], lean: -9, curl: -6, tw: -0.4, an: [-70, 40], w: 250, wBack: 1, sd: [8, 42], st: 'back', ht: -10, fn: [6, 2, -16], ff: [-6, 0, 0] });
  const h1 = P({ hip: [-3, 28], lean: -3, curl: -2, an: [-40, 70], w: 200, sd: [10, 37], ht: -4, fn: [2, 0, 0], ff: [-8, 2, 18] });
  const hurt = { loop: false, frames: [f(3, h0), f(6, h1), f(6, { ...mix(h1, GUARD, 0.6), fn: [4, 0, 0], ff: [-6, 0, 0] })] };
  // death: the oath lets go. He reels, staggers back, his knees go and he drives the shield's point into the floor and
  // slumps behind it as the sword falls; the helm topples off the empty gorget and rings off the shield's face, hits the
  // floor, bounds and rocks still; the light climbs out of him; the plate falls in behind the shield, left leaning on it
  const d0 = { ...h0, hip: [-3, 29], lean: -12, curl: -8, ht: -12, fn: [6, 2.5, -16] };
  const d1 = P({ hip: [-4, 27], lean: -4, curl: 2, an: [-10, 20], w: 30, sd: [11, 27], ht: -6, fn: [3, 0, 0], ff: [-9, 0, 0], eye: 2 });
  const kneel = { an: [8, 20], hn: 'open', noSword: 1, armBehind: 1, sd: [15, 12], fn: [8, 0, 0], ff: [-10, 0.2, 60], eye: 3 };
  const d2 = P({ ...kneel, hip: [-1, 22], lean: 14, curl: 10, an: [10, 30], floorSword: [3, 19.5, -30], ff: [-9, 2, 24], ht: 10, eye: 2 });
  const lying = { floorSword: [9, 1.5, 270] };
  const d3 = P({ ...kneel, ...lying, hip: [-2, 17], lean: 26, curl: 14, ht: 16 });
  const helmAt = (x, h, d, eye = 0) => ({ helmOff: { x, h, d, eye } }), wis = (t) => ({ wisp: { at: [6 + Math.round(t * 3), -Math.round(36 + t * 26)], t } });
  const heap = P({ ...kneel, ...lying, hip: [-4, 10], lean: 44, curl: 22, an: [20, 10], st: 'lean', ff: [-15, 2, 70], fn: [-11, 2, 70], eye: 4 });
  const rest = helmAt(30, 7, 172, 0);
  const death = { loop: false, frames: [
    f(4, d0), f(7, d1), f(5, d2), f(10, d3),
    f(4, { ...P({ ...kneel, ...lying, hip: [-2, 16], lean: 30, curl: 16 }), ...helmAt(15, 18, 40, 1), ...wis(0) }, { ev: 'clang', pt: [14, -14] }),
    f(4, { ...P({ ...kneel, ...lying, hip: [-2, 13], lean: 38, curl: 18 }), ...helmAt(22, 7, 100, 1), ...wis(0.18) }),
    f(4, { ...heap, ...helmAt(27, 9, 150, 2), ...wis(0.36) }, { ev: 'heap', pt: [30, -11] }),
    f(5, { ...heap, ...rest, ...wis(0.55) }),
    f(6, { ...heap, ...helmAt(30, 7, 180, 0), ...wis(0.74) }),
    f(8, { ...heap, ...rest, ...wis(0.9) }),
    f(30, { ...heap, ...rest }),
    ...[0.3, 0.55, 0.8].map((d) => f(5, { ...heap, ...rest }, { o: { dissolve: d } })),
  ] };
  // the air: a wall barely leaves the floor. Down on his knees behind the shield, a short heave up with the shield kept
  // square and the point over its rim, both sabatons reaching for the flags; he lands low and braced
  const { jump, land } = airOf(P({ sd: [14, 33] }), { ride: ['sd'], tuck: 0.42, sq: 0.8, an: [[-6, 6], [10, -6], [14, -6], [4, 6], [2, 2]] });
  const A0 = { idle, walk, cut, bash, bashBreak, block, hurt, death, jump, land };
  for (const an of Object.values(A0)) secondary(an.frames, an.loop);
  return A0;
}
// ------------------------------------------------------------------------------------------------ 21 December 2026
// The Bulwark on the shared plate rig (tools/art/foes/_plate.mjs) in the armiger's harness (_armiger.mjs): the same
// clips, keyed above for his old rig, given over pose by pose. He is a head taller than Straker now and carries a
// heater to match: the shield, the sword and the scabbard are drawn afresh as contours (they grow with him), the
// mantle and the tabard hang by simulation. Timing, root motion, blows and events are the clips' own.
// an arming sword: wheel pommel, leather grip, a gilt cross, a broad fullered blade with one lit edge
function swordZ(L, h, u) {
  const n = perp(u), lit = dot2(n, L2) >= 0 ? 1 : -1;
  bar(L, h, u, -4.2, 1.6, 0.85, (t, s) => (s > 0.2 ? LE[3] : LE[2]));
  zlocal(L, zadd(h, u, -5.2), u, n, 3, (a, b) => (a * a + b * b > 3.2 ? 0 : GD[b * lit > 0.4 ? 4 : a < -0.6 ? 1 : 3]));
  zlocal(L, zadd(h, u, 2.4), u, n, 6, (a, b) => (Math.abs(a - Math.abs(b) * 0.14) > 0.85 || Math.abs(b) > 4.4 ? 0 : GD[b * lit > 1.4 ? 4 : b * lit > -1.6 ? 3 : 2]));
  zlocal(L, zadd(h, u, 3.2), u, n, 30, (a, b) => {
    if (a < 0 || a > 27) return 0; const hw = a < 21.5 ? 2 : (27 - a) * 0.37; if (Math.abs(b) > hw) return 0; const s = b * lit;
    if (a > 25) return S[6];
    if (s > hw - 0.9) return S[6];
    if (Math.abs(b) < 0.5 && a > 1.2 && a < 18) return S[2];               // the fuller
    if (s < 0.9 - hw) return S[3];
    return S[s > 0 ? 5 : 4];
  });
}
function scabbardZ(L, T, g, p) {
  const top = g.at(2.6, -3.2), d = dir(-clamp(22 + (p.scab || 0), 0, 60)), a = T(top), n0 = perp(d), n = dot2(n0, L2) >= 0 ? n0 : neg(n0);
  zlocal(L, a, d, n, 24, (aa, bb) => {
    if (aa < 0 || aa > 21) return 0; const hw = lerp(1.9, 1.2, aa / 21); if (Math.abs(bb) > hw) return 0;
    if (aa > 18.8) return GD[aa > 20 ? 2 : 3];
    if (aa < 1.3) return LE[1];
    const lt = bb > 0.2; if (lt && ((aa > 2.4 && aa < 5.4) || (aa > 14.4 && aa < 17.6))) return LE[4];
    return LE[lt ? 3 : 2];
  });
}
// the heater: a steel rim lit along its top and its leading edge, a night-blue field in two flat bands, the castle's
// bell in gilt, cracked up from the lip as the great bell is, the paint gouged to the wood where blows have landed.
// Drawn in its own space (a up it, b across to the front), so tipped it is the same shield, not its picture sheared.
const TILT = { up: 0, fwd: 11, back: -8, lean: -18 };
const BASH = process.env.GRIP === '1' ? 0 : 5;   // the bash's box goes out with the shield
const GRIP = process.env.GRIP ? +process.env.GRIP : 0.6, OUT = process.env.OUT ? +process.env.OUT : 10;
function shieldZ(L, c, st) {
  const t = (TILT[st] || 0) * Math.PI / 180, U = [Math.sin(t), -Math.cos(t)], N = [Math.cos(t), Math.sin(t)], W = 9.6, TOP = 14, PT = -16;
  const half = (a) => (a > -2 ? W : W * Math.sqrt(Math.max(0, 1 - ((-2 - a) / (-2 - PT)) ** 1.7)));
  zlocal(L, c, U, N, 20, (a, b) => {
    if (a > TOP || a < PT) return 0;
    // (GRIP, a trial: the shield turned to the man he faces, seen three-quarters on: its face drawn to three fifths of
    // its width, and behind its trailing edge the thickness of its boards and the inside he holds it by)
    if (GRIP < 1) { const hq = half(a) * GRIP; if (b < -hq && b >= -hq - 2.2 && a > PT + 4) return a > TOP - 1.5 ? S[3] : b < -hq - 1.1 ? WD[1] : WD[3]; b /= GRIP; }
    const hw = half(a); if (Math.abs(b) > hw) return 0;
    const dEdge = Math.min(hw - Math.abs(b), TOP - a, (half(a - 1.2) - Math.abs(b)) * 1.1 + 0.6);
    if (dEdge < 1.5) return b > 0 || a > TOP - 1.5 ? S[a > TOP - 1.5 ? 5 : a > -4 ? 6 : 4] : S[a < -6 ? 1 : 2];        // the rim
    if (dEdge < 2.4 && b < 0) return NB[0];                                                                     // its shadow inside the trailing edge
    // the bell
    const bw = a > 8 ? 0 : a > 6 ? 1.5 : a > 0.6 ? 1.6 + (6 - a) * 0.62 : a > -0.8 ? 5.4 : 0;
    if (bw && Math.abs(b) < bw) { if (a > 0.6 && a < 4.4 && Math.abs(b - 1.3 - (a - 0.6) * 0.34) < 0.5) return NB[0]; return GD[b > bw - 1.2 ? 5 : b < 1 - bw ? 1 : a < 0.6 ? 2 : b > 0 ? 4 : 3]; }
    if (a < -0.8 && a > -3 && Math.abs(b) < 1.1) return GD[3];                                                  // the clapper
    if (a > 9.4 && a < 11.4 && b > 3.6 && b < 6.8) return WD[a > 10.4 ? 3 : 2];                                  // a gouge to the wood
    if (a < -9 && a > -10.6 && b < -1 && b > -3.6) return WD[2];
    return NB[b > 2.2 ? 3 : a < -8 && b < 0 ? 1 : 2];
  });
}
// ---- his harness (tools/art/foes/_armiger.mjs: every field is listed in the comment above armiger() there; the
// simulated cloth is tools/art/foes/_drape.mjs). The helm is pixelled by hand: 0-6 the metal dark to light, g h i j the
// trim, k the dark inside, c e E the oath-light, a-f cloth; `at` the top of the neck, `mt` where a crest roots.
const ARMS = { id: 'shieldknight', drop: [], Z: 1.24, M: AT.FG.steel, trim: AT.ENV.gold, cloth: AT.FG.nightblue, pauld: { s: 1.05 }, coat: { k: 'tabard', ramp: AT.FG.nightblue, device: 'cross' },
  cape: { ramp: AT.FG.nightblue, len: 40, w: 16 }, tabard: { ramp: AT.FG.nightblue, len: 18, w: 9, hem: AT.ENV.gold },
  helmGrid: { at: [6, 14], mt: [5, 0], g: [
    '...2334445554..',
    '..233445566654.',
    '.2334455666654.',
    '.23344556hi654.',
    '.2334455ghi554.',
    '.22kkkkkghceEk.',
    '.2233445ghi554.',
    '.1ghhhhhhihhhi.',
    '.1223344ghi543.',
    '.12233k4ghik43.',
    '.1223344ghi543.',
    '.11223k4ghik3..',
    '.1122334gh443..',
    '..112233gh33...',
    '...11223333....'] } };
const ZB = ARMS.Z;
const RB = plateRig({
  M: S, helm: HELMS.level, neck: 0.6, stand: GUARD, wlen: 29.8,
  weapon: (L, h, u) => swordZ(L, h, u),
  back: (L, { T, g, p }) => scabbardZ(L, T, g, p), backSep: LE[0],
  over: (L, { T, p }) => { if (p.sd) shieldZ(L, T([Math.round(p.sd[0]), -Math.round(p.sd[1])]), p.st || 'up'); }, overSep: S[0],
  glow: (L, { T, p }) => { if (p.sparks) drawSparks(L, T([p.sparks.at[0] * ZB, p.sparks.at[1] * ZB]), p.sparks.k || 0); },
  ...armiger(ARMS),
});
// a pose keyed for the old rig, as the plate rig reads it
function given(p) {
  const q = { ...p }, sd = p.sd || [12, 33]; q.sd = [Math.round(sd[0]) + OUT, Math.round(sd[1])]; q.afT = [q.sd[0] - 2.5, q.sd[1] - 1];
  if (!p.an && !p.anT) q.an = [20, 80];
  if (p.noSword) q.wn = null;
  if (p.floorSword) q.floorW = p.floorSword;
  if (p.helmOff) q.helmOff = { x: p.helmOff.x, h: Math.max(0, p.helmOff.h - 6), k: Math.abs(p.helmOff.d || 0) > 40 ? 'rest' : 'nod', eye: p.helmOff.eye };
  if (p.smear) q.smear = { ...p.smear, c: [p.smear.c[0] * ZB, p.smear.c[1] * ZB], ra: p.smear.ra * ZB, rb: p.smear.rb * ZB };
  delete q.helm; return q;
}
export const kind = () => RB.kindOf(() => { const A = anims(); for (const an of Object.values(A)) an.frames = an.frames.map((fr) => ({ ...fr, p: given(fr.p) })); return A; });
export const rig = RB;


// ------------------------------------------------------------------------------------------------ a quick look
export async function previewRows(which) {
  const A0 = anims();
  if (which.includes(':')) { const [n, idx] = which.split(':'); return [idx.split(',').map((i) => { const fr = A0[n].frames[+i]; return figure(fr.p, fr.o || {}); })]; }
  const names = which === 'all' ? Object.keys(A0) : which.split(',');
  return names.map((n) => A0[n].frames.map((fr) => figure(fr.p, fr.o || {})));
}

// The street fighters and the gaol (24 kinds: rogues, cutpurses, gaol), taken through the art directive.
// 19 December 2026. The 18 December designs stand as they are: each kind's head, headgear, mantle, shoulder piece,
// scarf, baldric, knife, colours, weapon and build (the rows of costume('street') in _recast.mjs). What was wrong was
// the rendering: every one stood in the same 10 to 27 degree crouch, and trunk and limbs were sampled noise masks, so
// leather, cloth and skin read as one mottled surface at 1x.
//   posture     the stance column of the 24 rows is now each kind's own stand
//   streetKit   called by harness() for role 'street' with the harness's own kit: head, crown and mantle are kept;
//               trunk, limbs and the coat's skirt are redrawn here as lit forms in three hard steps and a rim on the
//               design's own ramps (cel), with the anatomy of a bare trunk placed by hand in the spine's own space;
//               the design's stamps (shoulder piece, scarf, baldric, knife, elbow, fist, knee, foot) go back on top.
//   blow boxes  the technique clips' boxes are measured off the drawing by _orders.mjs, so the tuned ones are kept
//               in _recast_street_boxes.mjs and handed back through rosters[id].keep.
// Still short: the gaol's legs are the old rig's (hip 26.5 against Straker's 32); heads have one expression.
import { PHOBOS as P, HERO, ENV, INK } from '../palette.mjs';
import { ribbon, LIGHT } from '../rig.mjs';
const SKIN = HERO.skin, LEA = P.leather, IRON = P.plate, GOLD = ENV.gold, ROPE = P.rope;
const at = (R, i) => R[Math.max(0, Math.min(R.length - 1, i))];
const litv = (s, nx, ny) => { const k = Math.min(1, Math.abs(s)), nz = Math.sqrt(1 - k * k * 0.9); return ((nx * LIGHT[0] + ny * LIGHT[1]) * s + nz * LIGHT[2] + 0.34) / 1.3; };
// a lit form in hard steps: shadow, body, light, and a rim one step up where the key light strikes it squarely
const cel = (R, i, o = {}) => (s, u, x, y, nx, ny) => { const v = litv(s, nx, ny) + (o.bias || 0); return at(R, i + (v > (o.hi ?? 0.72) ? 1 : 0) + (o.rim !== false && v > 0.855 ? 1 : 0) - (v < (o.lo ?? 0.42) ? 1 : 0)); };
const limb = (L, a, b, w0, w1, R, i, o = {}) => ribbon(L, [a, b], [w0, w1], cel(R, i, o), o);
const strap = (L, a, b, w, c0, c1) => ribbon(L, [a, b], [w, w], (s) => (s < 0 ? c1 : c0), { flat: true });
const mixp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const BUILD = [0.9, 1, 1.08, 1.18];
export function streetKit(kit0, { F, g, p, T, s, wind, flat, atlas, main, dim, stamp, bone }) {
  const k = s.id === 'brute' ? 1.3 : BUILD[s.mass], heavy = s.mass >= 2, cloth = P[s.dye] || HERO[s.dye], bare = s.id === 'brute' || s.id === 'convict';
  const px = (L, q, c) => L.px(Math.round(q[0]), Math.round(q[1]), c), d1 = (far) => (far ? -1 : 0);
  function leg(L, l, far) {
    const root = T(l.root), knee = T(l.knee), an = T(l.ankle || l.ank), m = far ? dim : main, d = d1(far);
    limb(L, root, knee, 7.2 * k, 5.6 * k, cloth, 2 + d, { rim: false });
    limb(L, knee, an, 5.8 * k, 4.6 * k, LEA, 2 + d);                                             // the gaiter
    { const c = mixp(knee, an, 0.12); strap(L, [c[0] - 3.2 * k, c[1]], [c[0] + 3.2 * k, c[1]], 1.6, at(LEA, 4 + d), at(LEA, 3 + d)); }
    stamp(L, knee, ['.ccbbba', 'bcccbba', 'abcbaa', '..aba'], -3, -2, m);
    if (flat) bone(L, an, [an[0] - 2, an[1] - 8], atlas.foot, m); else stamp(L, an, atlas.foot, -3, -3, m);
  }
  function arm(L, j, far) {
    if (!j) return;
    const sh = T(j.sh || (far ? g.shF : g.shN)), el = T(j.el), hand = T(j.hand || j.fist || j.wr), m = far ? dim : main, d = d1(far);
    if (bare) { // skin to the wrist, an iron cuff on the forearm, a big bare fist
      limb(L, sh, el, 6.4 * k, 5 * k, SKIN, 2 + d, { rim: false }); limb(L, el, hand, 5 * k, 4 * k, SKIN, 2 + d, { rim: false });
      px(L, mixp(sh, el, 0.55), at(SKIN, 1 + d)); px(L, mixp(el, hand, 0.3), at(SKIN, 3 + d));     // the biceps' under edge, the forearm's ridge
      stamp(L, sh, far ? atlas.bicep : atlas[s.shoulder], -6, -5, m);
      limb(L, mixp(el, hand, 0.4), mixp(el, hand, 0.9), 5.6 * k, 5.2 * k, IRON, 3 + d, { flat: true });
      stamp(L, hand, ['..rsrrrq', '.qrssrsrp', 'qrqrrqrqp', 'pqqpqpqpp', '.pppppp'], -3, -2, m);
      return;
    }
    if (heavy) { limb(L, sh, el, 6.2 * k, 4.8 * k, SKIN, 2 + d, { rim: false }); px(L, mixp(sh, el, 0.55), at(SKIN, 1 + d)); }
    else limb(L, sh, el, 6 * k, 4.8 * k, cloth, 3 + d, { rim: false });
    limb(L, el, hand, 4.8 * k, 3.8 * k, LEA, 2 + d);                                             // the leather forearm
    { const a = mixp(el, hand, 0.42), b = mixp(el, hand, 0.56); limb(L, a, b, 5 * k, 4.8 * k, IRON, 3 + d, { flat: true }); const c = mixp(el, hand, 0.84), e = mixp(el, hand, 0.96); limb(L, c, e, 4.6 * k, 4.4 * k, [m.g, m.g, m.h, m.i, m.j], 2, { flat: true, rim: false }); }
    stamp(L, el, ['..dccb', '.ccbcba', 'bcbbba', '.abba'], -3, -2, m);
    if (!far && s.tail >= 22 && !flat) limb(L, [el[0], el[1] - 1], [el[0] - wind - 3, el[1] + 10], 4.4, 6, cloth, 2, { flat: true, rim: false });
    stamp(L, hand, atlas.fist, -3, -3, m);
    const cap = far ? atlas.sleeve : atlas[s.shoulder];
    stamp(L, sh, cap, -Math.floor(Math.max(...cap.map((l) => l.length)) * 0.68), -Math.floor(cap.length * 0.43), m);
  }
  function chest(L) {
    const neck = kit0.neck, hip = T(g.hip || g.H), dv = [hip[0] - neck[0], hip[1] - neck[1]], len = Math.hypot(dv[0], dv[1]) || 1, u = [dv[0] / len, dv[1] / len], n = [u[1], -u[0]];
    const A = (t, v) => [neck[0] + u[0] * t + n[0] * v, neck[1] + u[1] * t + n[1] * v], w = (s.id === 'brute' ? 1.24 : heavy ? 1.1 : 1) * (s.mass ? 1 : 0.92);
    if (!flat && s.tail >= 12) { // the skirt of the coat, swinging a beat behind him
      const hem = Math.min(s.tail - 4, F.oy - hip[1] - 3), tip = [hip[0] - 4 - wind * 0.7, hip[1] + hem];
      limb(L, A(len - 2, -1), tip, 10 * w, 12.5 * w, cloth, 2, { flat: true, rim: false });
      for (let j = 3; j < hem - 1; j += 1) { px(L, [hip[0] - 4 - (wind * 0.7 * j) / hem - 2.5 * w, hip[1] + j], cloth[1]); if (j > hem * 0.4) px(L, [hip[0] - 4 - (wind * 0.7 * j) / hem + 2.2 * w, hip[1] + j], cloth[4]); }   // two folds
      strap(L, [tip[0] - 6.2 * w, tip[1] - 0.5], [tip[0] + 6.2 * w, tip[1] - 0.5], 1.4, main.h, main.g);
    }
    if (heavy) { // stripped to the waist under a leather harness
      ribbon(L, [A(1.5, -0.4), A(len * 0.5, 0), A(len - 1, -0.2)], [13.4 * w, 10.6 * w, 8.4 * w], cel(SKIN, 2, { rim: false, hi: 0.76 }));
      const lo = SKIN[1], hi = SKIN[4];
      for (let v = -0.5; v < 4.6 * w; v++) px(L, A(len * 0.36 + (v > 3 * w ? -1 : 0), v), lo);                // under the breast
      for (let v = 1.5; v < 4.2 * w; v++) px(L, A(len * 0.18, v), hi);                                         // the collar bone and the top of the chest
      px(L, A(len * 0.26, 3.6 * w), hi); px(L, A(len * 0.3, -1), lo);
      for (const t of [0.5, 0.62, 0.74]) { px(L, A(len * t, 3 * w), lo); px(L, A(len * t + 1, 2 * w), lo); }   // the ribs, slanting down to the belly
      for (let t = len * 0.42; t < len * 0.84; t += 2) px(L, A(t, 0.2 * w), lo);                               // the belly's middle
      for (let t = 0.2; t < 0.62; t += 0.5 / len) px(L, A(len * t, (-1.6 - (t - 0.2) * 5) * w), lo);        // the edge of the back's great muscle
      for (let t = 0.2; t < 0.32; t += 0.5 / len) px(L, A(len * t, -3.4 * w), SKIN[1]);                        // the shoulder blade
      strap(L, A(1, -5 * w), A(len * 0.84, 4.4 * w), 2.4, LEA[3], LEA[2]); { const c = A(len * 0.42, -0.4 * w), x = Math.round(c[0]), y = Math.round(c[1]); L.rect(x - 1, y - 1, 3, 3, IRON[3]); L.px(x, y - 1, IRON[5]); }
      if (s.id === 'brute' || s.mass === 3) strap(L, A(1, 4.6 * w), A(len * 0.84, -4.2 * w), 2.4, LEA[2], LEA[1]);
      if (s.id === 'brander' && !flat) { limb(L, A(len * 0.34, 1.5), A(len + 7, 1), 7.5 * w, 8.5 * w, LEA, 3, { flat: true, rim: false }); strap(L, A(len * 0.34, -2.6), A(len * 0.34, 5), 1.2, LEA[4], LEA[4]); }
    } else { // a leather jerkin, a trimmed strap across it, laced down the front
      ribbon(L, [A(1.5, -0.4), A(len * 0.5, 0), A(len + 0.5, -0.2)], [12.6 * w, 10.6 * w, 10 * w], cel(LEA, 2));
      strap(L, A(1, -4.4 * w), A(len * 0.8, 4 * w), 2.2, main.i, main.g);
      for (let t = len * 0.3; t < len - 3; t += 2.6) px(L, A(t, 2.6 * w), LEA[0]);
    }
    if (flat) return;
    stamp(L, hip, atlas.baldric, -6, -3, main);
    if (s.mass === 1) stamp(L, hip, atlas.knife, -6, -9, dim);
    stamp(L, neck, atlas.scarf, -6, -3, main);
    if (s.id === 'turnkey') { const c = A(len + 1.5, -1.5), x = Math.round(c[0]), y = Math.round(c[1]); for (const [dx, dy] of [[0, 0], [1, 0], [-1, 1], [2, 1], [-1, 2], [2, 2], [0, 3], [1, 3]]) L.px(x + dx, y + dy, GOLD[4]); L.rect(x, y + 4, 1, 4, IRON[5]); L.rect(x + 2, y + 4, 1, 3, IRON[4]); L.px(x + 1, y + 7, IRON[5]); }
    if (s.id === 'boltwarden') { const a = A(len - 1, -5.5 * w), b = A(len + 8, -7.5 * w); strap(L, a, b, 4, LEA[3], LEA[2]); for (const v of [-1.2, 0.4, 1.6]) L.rect(Math.round(a[0] + v), Math.round(a[1] - 3), 1, 3, P.bone[4]); }
    if (s.id === 'hangman') { const c = A(len * 0.34, -1); L.ellipse(c[0], c[1], 5.4, 6.4, (x, y, a, b) => (Math.hypot(a, b) > 0.62 ? ROPE[(x + y) & 1 ? 3 : 2] : 0)); }
  }
  return { ...kit0, leg, arm, chest };
}

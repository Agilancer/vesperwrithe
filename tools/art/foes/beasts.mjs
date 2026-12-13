// The Pack: the castle's beasts. A larder rat and the rat king, the gaunt hound, the grey wolf, the tusk boar, the cave
// bear, the menagerie leopard, the twin-headed dog, the cage ape, the barrow mole, the chained mastiff and the quill hog.
// Most stand on one quadruped rig (spine, two IK legs a side, neck, head, tail) laid out for each body; the rat king and
// the ape have their own. Atlas foe_beasts; behaviour in src/foes/beasts.js.
import { C, clamp, lerp, Atlas, hash, bayer, Frame, ribbon, INK, add, sub, mid, unit, perp, dv, along, vlen, lum, tone, ball, tube, seg, plate, sheetShade, stamp, dot, line, erase, smear, tween, cycle, bakeKinds, bakeShot, kindSheet, familySheet, zoom, leg2, blend, pelt } from './_wild.mjs';
import { FOES_BEASTS as P, ENV, GORE } from '../palette.mjs';
pelt('fur', P.wolf, P.bear, P.cat, P.ape, P.batFur, P.mole);
pelt('bristle', P.boar, P.rat);
pelt('hide', P.apeSkin);

const VOID = C('#0e0814'), TOOTH = P.tusk[3], RED = GORE.blood;
const ang = (a, b) => (Math.atan2(b[0] - a[0], b[1] - a[1]) * 180) / Math.PI;   // the dv() angle from a to b

// ------------------------------------------------------------------------------------------------ the quadruped
// Pose: hip [x, y] (the rear hip joint; y up is negative), sp (spine: 0 level, + the front higher), nk (neck angle above
// level), hd (head pitch, + nose up), jaw (0..1), ear (flick), tl / tc (tail lift and curl), paws fn ff bn bf (near and far,
// front and back: [x, y] on the ground plane, y = 0 the floor), crouch, eye (0 shut), blink, fluff (hackles up)
function quad(F, p, k) {
  const R = k.fur, s = k.sc, hip = p.hip, fw = dv(90 + p.sp), up = dv(180 + p.sp), S = add(hip, fw, k.len);
  const sh = add(S, up, -k.cw * 0.18), hp = add(hip, up, -k.hw * 0.1);
  const neck0 = add(add(S, up, k.cw * 0.2), fw, k.cw * 0.12), Hd = add(neck0, dv(90 + p.nk), k.nl);
  // legs: front elbows fold back, hind knees forward with a hock below; far ones a step darker
  const front = (paw, far) => (L, T) => { const [a, b, c] = leg2(sh, paw, k.fl[0], k.fl[1], 1); tube(L, [T(a), T(b), T(c)], [k.fw[0], k.fw[1], k.fw[2]], k.leg || R, { bias: far ? -0.22 : 0, pat: k.legPat }); k.paw(L, T(c), far, p, k, T(b)); };
  const hind = (paw, far) => (L, T) => { const hock = [paw[0] - k.hk * 0.3, paw[1] - k.hk], [a, b, c] = leg2(hp, hock, k.bl[0], k.bl[1], -1); tube(L, [T(a), T(b), T(c), T(paw)], [k.bw[0], k.bw[1], k.bw[2], k.bw[3]], k.leg || R, { bias: far ? -0.22 : 0, pat: k.legPat }); k.paw(L, T(paw), far, p, k, T(c)); };
  F.part(front(p.ff, true));
  F.part(hind(p.bf, true), { sep: R[0] });
  if (k.tail) F.part((L, T) => k.tail(L, T, add(hip, fw, -k.hw * 0.35), p, k), { sep: R[0] });
  F.part((L, T) => {   // the trunk: haunch, barrel, chest
    tube(L, [T(add(hip, fw, -k.hw * 0.25)), T(mid(hip, S, 0.5)), T(add(S, fw, k.cw * 0.2))], [k.hw, k.mw, k.cw], R, { pat: k.coat ? (s0, u, x, y, v) => k.coat(s0, u / (k.len + 4), x, y, v, p) : null });
    if (k.trunk) k.trunk(L, T, hip, S, up, fw, p, k);
    // the coat breaks the outline: locks along the spine swept back, a fringe under the belly, a ruff on the chest.
    // Each lock sits at a fixed place on the body, so it rides the animation; hackles (p.fluff) stand them up.
    const tf = k.tuft ?? (k.fur === P.boar || k.fur === P.rat || k.fur === P.cat || k.fur === CATR ? 0 : k.fur === P.hound ? 0.6 : 1); if (tf) {
      const a0 = add(hip, fw, -k.hw * 0.25), a1 = mid(hip, S, 0.5), a2 = add(S, fw, k.cw * 0.2), top = R.length - 1, fl = 1 + (p.fluff || 0) * 0.8;
      const at = (t) => (t < 0.5 ? [mid(a0, a1, t * 2), lerp(k.hw, k.mw, t * 2) / 2] : [mid(a1, a2, t * 2 - 1), lerp(k.mw, k.cw, t * 2 - 1) / 2]);
      const lock = (q, d, len, w, c) => L.poly([T(add(q, fw, -w)), T(add(q, fw, w)), T(add(add(q, d, len), fw, -len * 0.9))], () => c);
      const n = Math.max(6, Math.round(k.len / 2.2));
      for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, [c, r] = at(t), h = hash(i, 7, 5); if (h < 0.3) continue; lock(add(c, up, r - 0.9), up, (0.9 + h * 0.9) * tf * s * fl, 1.5 * s, R[Math.max(1, top - 1 - (i & 1))]); }
      for (let i = 0; i < n; i++) { const t = 0.12 + (i / n) * 0.7, [c, r] = at(t), h = hash(i, 9, 5); if (h < 0.4) continue; lock(add(c, up, -r + 0.9), [-up[0], -up[1]], (0.9 + h * 1.1) * tf * s, 1.4 * s, R[1]); }
      for (let i = 0; i < 3; i++) { const q = add(add(a2, up, -k.cw * (0.1 + i * 0.16)), fw, k.cw * (0.42 - i * 0.1)); lock(q, [-up[0], -up[1]], (2 + i * 0.5) * tf * s, 1.3 * s, R[Math.max(1, top - 2 - (i & 1))]); }
    }
  }, { sep: R[0] });
  // the near legs, then the muscle of the near haunch and shoulder over their roots so no seam crosses the back
  F.part((L, T) => { hind(p.bn, false)(L, T); ball(L, T(add(add(hip, up, -k.hw * 0.12), fw, k.hw * 0.08)), k.bw[0] * 0.62, k.hw * 0.44, R, { bias: 0.02, pat: k.coat ? (x, y, u, v) => k.coat(u, 0.3, x, y, v, p) : null }); }, { sep: R[0] });
  F.part((L, T) => { front(p.fn, false)(L, T); ball(L, T(add(sh, up, k.cw * 0.06)), k.fw[0] * 0.66, k.cw * 0.36, R, { bias: 0.02 }); }, { sep: R[0] });
  F.part((L, T) => { tube(L, [T(add(S, up, k.cw * 0.1)), T(mid(neck0, Hd, 0.5)), T(Hd)], [k.nw[0], k.nw[1], k.nw[2]], k.neckR || R, { pat: k.neckPat ? (s0, u, x, y, v) => k.neckPat(s0, u, x, y, v, p) : null }); k.head(L, T(Hd), p, k); }, { sep: R[0] });
  if (k.extra) k.extra(F, p, k, { hip, S, Hd, up, fw });
}
// every quadruped is laid out in small units and drawn at its scale `sc`: lengths and pose positions grow, pixels
// (eyes, claws, outline) do not
const SC1 = ['len', 'hw', 'mw', 'cw', 'nl', 'hk'], SCN = ['nw', 'fl', 'fw', 'bl', 'bw', 'rest'];
function big(k) {
  if (k._big) return k._big;
  const s = k.sc || 1, o = { ...k, sc: s, dh: { ...k.dh } };
  for (const f of SC1) if (k[f] != null) o[f] = k[f] * s;
  for (const f of SCN) if (k[f]) o[f] = k[f].map((v) => v * s);
  for (const f of ['r', 'ml', 'mw', 'earL', 'earW']) if (k.dh && k.dh[f] != null) o.dh[f] = k.dh[f] * s;
  o.pw = Math.round((k.pw || 3) * s);
  return (k._big = o);
}
const bigP = (p, s) => { const o = { ...p }; for (const f of ['hip', 'fn', 'ff', 'bn', 'bf']) if (p[f]) o[f] = p[f].map((v) => v * s); if (p.lift) o.lift = p.lift * s; return o; };
// a kind's draw: the standing rig, or its dead body (lying on its side, or on its back)
const qdraw = (dead) => (F, p, k) => { const K = big(k), Q = bigP(p, K.sc); return dead && (Q.lie || Q.belly) ? dead(F, Q, K) : quad(F, Q, K); };
// a dog's head at h (pixel space): skull, muzzle, lower jaw that drops, ear, eye, nose, teeth. o: per kind
function dogHead(L, h, p, k) {
  const R = k.headR || k.fur, a = 90 + (p.hd || 0), f = dv(a), d = dv(a - 90), u = [-d[0], -d[1]], o = k.dh, jaw = p.jaw || 0;
  // ear behind the skull, flicked back when it lunges
  const eb = add(add(h, f, -o.r * 0.3), u, o.r * 0.6), et = add(eb, dv(a + 100 + (p.ear || 0) + o.earA), o.earL);
  plate(L, [add(eb, f, -o.earW), et, add(eb, f, o.earW * 0.6)], R, { bias: -0.05 });
  if (o.earIn) plate(L, [add(eb, f, -o.earW * 0.4), add(eb, unit(eb, et), o.earL * 0.7), add(eb, f, o.earW * 0.2)], o.earIn, { bias: -0.2 });
  // lower jaw, then skull and muzzle over it
  const j0 = add(add(h, f, o.r * 0.2), u, -o.r * 0.45), ja = a - jaw * o.gape, jt = along(j0, ja, o.ml * 0.92);
  tube(L, [j0, jt], [o.mw * 0.7, o.mw * 0.4], R, { bias: -0.18 });
  if (jaw > 0.25) { const m0 = add(h, f, o.r * 0.5), mt = add(add(h, f, o.r * 0.5 + o.ml * 0.85), u, -o.mw * 0.2); for (let i = 0; i < 3; i++) { const q = mid(m0, mt, 0.35 + i * 0.25); L.px(Math.round(q[0]), Math.round(q[1]) + 1, TOOTH); } const q2 = mid(j0, jt, 0.6); L.px(Math.round(q2[0]), Math.round(q2[1]) - 1, TOOTH); line(L, add(j0, u, 1), add(jt, u, 0.5), RED[1]); }
  ball(L, h, o.r, o.r * 0.86, R, { bias: 0.02, pat: o.skullPat });
  const mt = add(add(h, f, o.r * 0.4 + o.ml), u, -o.mw * 0.15);
  tube(L, [add(h, f, o.r * 0.3), mt], [o.mw, o.mw * 0.62], R, { bias: 0.04, pat: o.muzzlePat });
  if (o.ml * (k.sc || 1) >= 4) { line(L, add(add(h, f, o.r * 0.55), u, -o.mw * 0.42), add(mt, u, -o.mw * 0.3), R[0]); line(L, add(add(h, f, o.r * 0.5), u, o.mw * 0.42), add(add(h, f, o.r * 0.3 + o.ml * 0.7), u, o.mw * 0.3), R[R.length - 1]); }   // the lip's dark line, the lit bridge of the nose
  dot(L, add(mt, f, 0.4), 0.9, o.nose || VOID);
  // eye under the brow, lit or shut
  const e = add(add(h, f, o.r * 0.45), u, o.r * 0.22); if ((p.eye ?? 1) > 0.5) { L.px(Math.round(e[0]), Math.round(e[1]), k.eye[1]); L.px(Math.round(e[0]) + 1, Math.round(e[1]), k.eye[0]); } else L.rect(Math.round(e[0]), Math.round(e[1]), 2, 1, R[1]);
  if (o.brow) line(L, add(e, u, 1.2), add(add(e, u, 1.6), f, 2), R[Math.min(R.length - 1, 4)]);
  if (o.tusk) { const t0 = add(add(h, f, o.r * 0.4 + o.ml * 0.7), u, -o.mw * 0.4), t1 = add(add(t0, u, 3.2), f, -1.2); tube(L, [t0, t1], [1.8, 0.8], P.tusk, { bias: 0.15 }); }
  if (o.whisk) { const w0 = add(mt, f, -1); line(L, w0, add(add(w0, f, 3), u, 1.4), P.tusk[1]); line(L, w0, add(add(w0, f, 3), u, -1), P.tusk[1]); }
}
// paws: a padded foot with claws (dogs, cats, bears), a hoof (boar), a little pink hand (rat)
const padFoot = (claw) => (L, q, far, p, k) => { const R = k.leg || k.fur, w = k.pw || 3; L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, w + 1, 2, R[far ? 1 : 2]); L.px(Math.round(q[0]) + w - 1, Math.round(q[1]) - 2, R[far ? 2 : 3]); if (claw) for (let i = 0; i < 2; i++) L.px(Math.round(q[0]) + w + 0 - i, Math.round(q[1]) + (i ? 0 : -0), P.claw[far ? 2 : 3]); };
const hoof = (L, q, far) => { L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 2, 3, 3, P.claw[far ? 1 : 2]); L.px(Math.round(q[0]) + 1, Math.round(q[1]) - 2, P.claw[3]); };
const ratFoot = (L, q, far) => { L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 3, 1, P.pink[far ? 2 : 3]); L.px(Math.round(q[0]) + 2, Math.round(q[1]) - 1, P.pink[4]); };
// a tail: a tapered chain from the rump, lifted tl degrees, curled tc, swaying with sw
const tailFn = (len, w0, w1, Rk, n = 4, o = {}) => (L, T, root, p, k) => {
  const R = Rk || k.fur, s = k.sc || 1, pts = [root]; let a = -90 + (p.flat ? 0 : o.base || 0) - (p.tl || 0), q = root;
  for (let i = 0; i < n; i++) { a -= (p.tc || 0) / n - Math.sin((i / n) * 3 + (p.sw || 0)) * (o.wave || 0); q = along(q, a, (len * s) / n); pts.push(q); }
  tube(L, pts.map(T), pts.map((_, i) => lerp(w0, w1, i / n) * s), R, { bias: o.bias ?? -0.04, pat: o.pat });
  if (o.tuft) ball(L, T(q), o.tuft * s, o.tuft * 0.8 * s, R, { bias: 0.04 });
};

// gaits: paws for a cycle phase t. stance slides the paw back along the floor; the swing lifts and carries it forward.
// rest = where each paw stands at rest relative to the hip ([fx, bx] for front and back), stride, lift, duty (stance share)
function gaitPaw(t, ph, x0, stride, lift, duty) { const u = (((t + ph) % 1) + 1) % 1; if (u < duty) return [x0 + stride / 2 - (u / duty) * stride, 0]; const s = (u - duty) / (1 - duty); return [x0 - stride / 2 + s * stride, -lift * Math.sin(s * Math.PI)]; }
function gait(k, t, o) {
  const [fx, bx] = k.rest, ph = o.ph, hp = k.base.hip;
  return { fn: gaitPaw(t, ph[0], fx, o.stride, o.lift, o.duty), ff: gaitPaw(t, ph[1], fx - 1, o.stride, o.lift, o.duty), bn: gaitPaw(t, ph[2], bx, o.stride, o.lift, o.duty), bf: gaitPaw(t, ph[3], bx - 1, o.stride, o.lift, o.duty),
    hip: [hp[0] + (o.surge ? Math.sin(t * 6.28) * o.surge : 0), hp[1] - Math.abs(Math.sin(t * 6.28 * (o.bobs || 2))) * (o.bob || 0) + (o.low || 0)], sp: (k.base.sp || 0) + Math.sin(t * 6.28) * (o.flex || 0) };
}
const WALK = { ph: [0.25, 0.75, 0, 0.5], duty: 0.62, bob: 1, bobs: 2 }, RUN = { ph: [0.5, 0.62, 0, 0.1], duty: 0.38, bob: 2.4, bobs: 1, flex: 7 };
// a walk or run cycle of n frames; speed (px a tick) so the planted paws stay planted
function cycleOf(k, n, dur, o, extra = () => ({})) { const fr = []; for (let i = 0; i < n; i++) { const t = i / n; fr.push([dur, { ...gait(k, t, o), ...extra(t, i) }]); } return { loop: true, frames: fr, speed: +((o.stride * (k.sc || 1)) / (o.duty * n * dur)).toFixed(3) }; }
const stand = (k, o = {}) => ({ fn: [k.rest[0] + 1, 0], ff: [k.rest[0] - 1.5, 0], bn: [k.rest[1] + 1, 0], bf: [k.rest[1] - 1.5, 0], ...o });

// ------------------------------------------------------------------------------------------------ the rat
const rat = {
  size: [64, 44, 32, 36], sc: 1.15, fur: P.rat, leg: P.pink, eye: [P.ember[3], P.ember[5]],
  len: 7, hw: 7, mw: 7.4, cw: 5.6, nl: 2.4, nw: [4.4, 3.8, 3.4], fl: [2.6, 2.6], fw: [1.8, 1.4, 1.2], bl: [3, 2.8], bw: [3.4, 2, 1.4, 1.2], hk: 1.6, rest: [3, -2], pw: 2,
  dh: { r: 2.6, ml: 3.4, mw: 2.6, earL: 2.4, earW: 1.6, earA: -40, earIn: P.pink, gape: 30, nose: P.pink[3], whisk: 1 },
  paw: ratFoot, head: dogHead, tail: tailFn(13, 1.6, 0.8, P.pink, 5, { wave: 12, base: 12 }),
  coat: (s, t) => (s > 0.45 && t > 0.2 ? 1 : 0),
  base: { hip: [-4, -4.2], sp: 4, nk: 6, hd: 0, jaw: 0, tl: 10, tc: -40, sw: 0, eye: 1 },
};
Object.assign(rat.base, stand(rat));
rat.draw = qdraw(deadOnBack);
rat.anims = {
  idle: { loop: true, frames: [[8, {}], [4, { nk: 10, hd: 12 }], [4, { nk: 8, hd: 4, jaw: 0.3 }], [4, { nk: 10, hd: 12 }], [10, { tc: -30, sw: 1 }], [6, { hip: [-4, -3.6], hd: -10, nk: -4 }]] },
  walk: cycleOf(rat, 4, 3, { ...RUN, stride: 6, lift: 2, bob: 1 }, (t) => ({ sw: t * 6.28, nk: 2, hd: -4 })),
  // it sits back on its haunches, forepaws up, then darts in teeth first
  attack: { loop: false, hit: 3, frames: [[6, { hip: [-5, -3], sp: 34, nk: 30, hd: 20, fn: [1, -4], ff: [0, -4], jaw: 0.4 }], [6, { hip: [-5.5, -3], sp: 40, nk: 34, hd: 26, fn: [1, -5], ff: [0, -5], jaw: 1 }], [3, { hip: [-2, -5], sp: 0, nk: 0, hd: -8, jaw: 1, fn: [8, -1], ff: [6, -2], bn: [-6, 0], bf: [-8, 0] }], [6, { hip: [1, -4], sp: -6, nk: -6, hd: -12, jaw: 0.2, fn: [9, 0], ff: [7, 0], bn: [-4, 0], bf: [-6, 0] }], [6, {}]] },
  hurt: { loop: false, frames: [[3, { hip: [-6, -5], sp: 20, nk: 20, hd: 30, jaw: 1, eye: 0 }], [5, { hip: [-5, -4], sp: 8 }]] },
  death: { loop: false, frames: [[3, { hip: [-5, -6], sp: 30, nk: 30, hd: 40, jaw: 1, eye: 0, fn: [2, -6], ff: [0, -5] }], [4, { belly: 1, kick: 1 }], [4, { belly: 1, kick: 0 }], [30, { belly: 1 }], [5, { belly: 1, fade: 0.35 }], [5, { belly: 1, fade: 0.65 }], [5, { belly: 1, fade: 0.88 }]] },
};
// dead on its back, legs in the air (any small quadruped)
function deadOnBack(F, p, k) {
  const R = k.fur, L0 = k.len + k.hw * 0.5;
  F.part((L, T) => {
    const a = T([-L0 / 2, -k.hw * 0.45]), b = T([L0 / 2, -k.cw * 0.45]);
    if (k.tail) k.tail(L, T, [-L0 / 2 - 1, -2], { flat: 1, tl: -4, tc: -10, sw: 0 }, k);
    tube(L, [a, mid(a, b), b], [k.hw * 0.9, k.mw * 0.9, k.cw * 0.85], R, { bias: -0.05, pat: (s) => (s < -0.3 ? 1 : 0) });
    for (const [x, kk] of [[-L0 / 2 + 1, 0], [-L0 / 2 + 3, 1], [L0 / 2 - 2, 0], [L0 / 2, 1]]) { const r = T([x, -k.hw * 0.7]), t = T([x + (kk ? 1 : -1) * (p.kick ? 2 : 1), -k.hw * 0.7 - k.bl[0] * 0.9 - (p.kick ? 1.5 : 0)]); tube(L, [r, t], [k.fw[0], k.fw[2]], k.leg || R, { bias: kk ? -0.1 : 0.05 }); }
    const h = T([L0 / 2 + k.dh.r * 0.8, -k.dh.r * 0.8]); dogHead(L, h, { hd: 10, jaw: 0.6, eye: 0, ear: 0 }, k);
  });
}

// ---- the hound's head, pixelled by hand like the risen dead's (zombie.mjs HEADS): a long narrow skull, a brow ridge
// over an ember eye, a pricked ear, a black lip line with a fang showing, and a second drawing with the jaws wide.
// '1'..'5' the coat's ramp from shadow to light, '0' the black of lip and nose, e/E the eye, t tooth, r the mouth.
const HOUND_SHUT = [
  '.....4..............',
  '....45..............',
  '....455.............',
  '...4555.............',
  '...35554............',
  '..34555433..........',
  '.3445511555443......',
  '.34455eE555555443...',
  '.33445545555555540..',
  '.133444444455555400.',
  '..13333333344444330.',
  '..1110000t0000t001..',
  '...233333333333332..',
  '....2222233333322...',
  '.....2222222222.....'];
const HOUND_OPEN = [
  '.....4..............',
  '....45..............',
  '....455.............',
  '...4555.............',
  '...35554............',
  '..34555433..........',
  '.3445511555443......',
  '.34455eE555555443...',
  '.33445545555555540..',
  '.133444444455555400.',
  '..13333333344444330.',
  '..110RtRRtRRtRtt0...',
  '..11RRRRRRRRRRRR....',
  '...1RRrrrrrrrrR.....',
  '...11RRRtRRtRtt.....',
  '....2333333333330...',
  '.....22333333332....',
  '......222222222.....'];
// the same drawing with the nose dipped or lifted: columns stepped by whole pixels about the skull (no resampling)
const tilt = (rows, slope, ax = 4) => { const w = rows[0].length, dy = (x) => Math.round((x - ax) * slope), pad = Math.ceil(Math.abs(slope) * w) + 1, out = Array.from({ length: rows.length + pad * 2 }, () => Array(w).fill('.')); rows.forEach((r, y) => { for (let x = 0; x < w; x++) if (r[x] !== '.') out[y + pad + dy(x)][x] = r[x]; }); return { src: out.map((r) => r.join('')).join('\n'), at: [ax, 8 + pad] }; };
const HOUND_HEADS = [-0.36, -0.18, 0, 0.18, 0.36].map((sl) => [tilt(HOUND_SHUT, sl), tilt(HOUND_OPEN, sl)]);
function houndHead(L, h, p, k) {
  const R = k.fur, n = R.length, hd = p.hd || 0, i = hd > 22 ? 0 : hd > 9 ? 1 : hd > -9 ? 2 : hd > -22 ? 3 : 4, g = HOUND_HEADS[i][(p.jaw || 0) > 0.35 ? 1 : 0], shut = (p.eye ?? 1) <= 0.5;
  stamp(L, g.src, { 0: VOID, 1: R[n - 5], 2: R[n - 4], 3: R[n - 3], 4: R[n - 2], 5: R[n - 1], R: RED[0], e: shut ? R[1] : k.eye[1], E: shut ? R[1] : k.eye[0], t: TOOTH, r: RED[1] }, g.at, h);
}
// ribs you could count, each a dark groove with its lit edge; the knuckles of the spine; the point of the hip
function houndTrunk(L, T, hip, S, up, fw, p, k) {
  const R = k.fur, top = R.length - 1, a0 = add(hip, fw, -k.hw * 0.25), a2 = add(S, fw, k.cw * 0.2);
  for (let i = 0; i < 4; i++) { const t = 0.5 + i * (3.4 / k.len), c = mid(a0, a2, t), r = lerp(k.mw, k.cw, (t - 0.5) * 2) / 2, q0 = add(add(c, up, r * 0.35), fw, -0.8), q1 = add(add(c, up, -r * 0.15), fw, 0.5), q2 = add(add(c, up, -r * 0.62), fw, -0.8); line(L, T(q0), T(q1), R[0]); line(L, T(q1), T(q2), R[0]); line(L, T(add(q0, fw, 1)), T(add(q1, fw, 1)), R[top]); line(L, T(add(q1, fw, 1)), T(add(q2, fw, 1)), R[top - 1]); }
  for (let i = 0; i < 6; i++) { const t = 0.12 + i * 0.15, c = mid(a0, a2, t), r = (t < 0.5 ? lerp(k.hw, k.mw, t * 2) : lerp(k.mw, k.cw, t * 2 - 1)) / 2, q = T(add(c, up, r - 1)); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 1, R[top]); }
  const hb = T(add(add(hip, up, k.hw * 0.3), fw, -k.hw * 0.05)); L.rect(Math.round(hb[0]), Math.round(hb[1]), 2, 2, R[top]); L.rect(Math.round(hb[0]) - 1, Math.round(hb[1]) + 2, 3, 1, R[0]);
  // the tucked belly: a dark hollow behind the ribs
  const bl = T(add(mid(a0, a2, 0.36), up, -k.mw * 0.34)); L.ellipse(bl[0], bl[1], k.len * 0.16, k.mw * 0.16, R[0]);
}

// what is left of the kennel: an iron collar gone to rust and four links of the chain it snapped, swinging as it moves
function houndCollar(F, p, k, { S, Hd, up, fw }) {
  const IR = ENV.iron, neck0 = add(add(S, up, k.cw * 0.2), fw, k.cw * 0.12), d = unit(neck0, Hd), n0 = perp(d), n = n0[1] > 0 ? n0 : [-n0[0], -n0[1]], c = mid(neck0, Hd, 0.34), w = k.nw[1] * 0.56;
  F.part((L, T) => {
    const a = T(add(c, n, -w)), b = T(add(c, n, w));
    line(L, a, b, IR[2], 3); line(L, add(a, [1, 0]), mid(add(a, [1, 0]), add(b, [1, 0]), 0.6), IR[IR.length - 1]); L.px(Math.round(a[0]) + 1, Math.round(a[1]) + 1, IR[IR.length - 1]);
    const sw = Math.sin((p.sw || 0)) * 1.2; let q = add(b, [0, 1]);
    for (let i = 0; i < 4; i++) { const x = Math.round(q[0] + sw * (i + 1) * 0.5), y = Math.round(q[1]); if (i & 1) L.rect(x, y, 1, 2, IR[3]); else { L.rect(x - 1, y, 3, 2, IR[2]); L.px(x, y, IR[IR.length - 1]); } q = add(q, [0, 2]); }
  });
}
// ------------------------------------------------------------------------------------------------ the gaunt hound
// a kennel hound gone feral in the dark: black, all ribs and tendon, a long narrow skull, ember eyes, a whip of a tail
const hound = {
  size: [150, 110, 76, 90], sc: 1.35, fur: P.hound, eye: [P.ember[3], P.ember[5]],
  len: 16, hw: 8.4, mw: 7, cw: 10.6, nl: 7, nw: [5.6, 4.6, 4], fl: [9.6, 9.6], fw: [3.6, 2.6, 2.2], bl: [8, 8], bw: [6, 3.2, 2.2, 2], hk: 6, rest: [13, -2], pw: 3,
  dh: { r: 3.6, ml: 7, mw: 3.4, earL: 5, earW: 1.8, earA: -10, gape: 34, brow: 1, nose: VOID },
  paw: padFoot(true), head: houndHead, tail: tailFn(14, 2.6, 1, null, 4, { wave: 6, base: 44 }),
  tuft: 0, trunk: houndTrunk, extra: houndCollar,
  base: { hip: [-8, -20], sp: 2, nk: 26, hd: -6, jaw: 0, ear: 0, tl: 0, tc: 20, sw: 0, eye: 1 },
};
Object.assign(hound.base, stand(hound));
hound.draw = qdraw(lieSide);
const crouchH = { hip: [-10, -14], sp: -4, nk: 10, hd: -10, ear: -30, tl: -20, tc: 10, fn: [12, 0], ff: [10, 0], bn: [-4, 0], bf: [-6, 0], jaw: 0.3 };
hound.anims = {
  idle: { loop: true, frames: [[6, { jaw: 0.4 }], [6, { jaw: 0.6, hip: [-8, -19.6] }], [6, { jaw: 0.4 }], [6, { jaw: 0.6, hip: [-8, -19.6] }], [12, { nk: 30, hd: 4, jaw: 0, ear: 10 }], [8, { nk: 22, hd: -10, jaw: 0.2 }]] },
  walk: cycleOf(hound, 8, 4, { ...WALK, stride: 12, lift: 3 }, (t) => ({ sw: t * 6.28, nk: 20, hd: -12 })),
  run: cycleOf(hound, 6, 4, { ...RUN, stride: 18, lift: 5, bob: 3 }, (t) => ({ sw: t * 6.28, nk: 10, hd: -14, ear: -30, tl: 10 })),
  // it flattens to the floor, haunches wound, ears pinned, then springs
  attack: { loop: false, hit: 3, frames: [[6, { ...crouchH }], [6, { ...crouchH, hip: [-11, -12], tl: -26 }], [4, { ...crouchH, hip: [-11, -12.4], tl: -30, jaw: 0.6 }], [4, { hip: [-4, -22], sp: 14, nk: 14, hd: -4, ear: -40, jaw: 1, fn: [20, -8], ff: [18, -6], bn: [-18, 0], bf: [-16, -2], tl: 20, tc: -20 }]] },
  pounce: { loop: true, frames: [[4, { hip: [-6, -24], sp: 4, nk: 10, hd: -10, ear: -40, jaw: 1, fn: [20, -14], ff: [18, -12], bn: [-22, -16], bf: [-20, -14], tl: 10 }], [4, { hip: [-6, -24], sp: -2, nk: 4, hd: -16, ear: -40, jaw: 1, fn: [20, -10], ff: [18, -8], bn: [-20, -18], bf: [-18, -16], tl: 14 }]] },
  land: { loop: false, frames: [[4, { hip: [-6, -15], sp: -10, nk: 0, hd: -18, jaw: 0.4, fn: [12, 0], ff: [10, 0], bn: [-2, 0], bf: [-4, 0], tl: -10 }], [8, { hip: [-8, -18], sp: -2, nk: 14, hd: -8, jaw: 0.2 }]] },
  hurt: { loop: false, frames: [[3, { hip: [-10, -18], sp: 12, nk: 40, hd: 30, jaw: 1, eye: 0, ear: -40, tl: -40 }], [6, { hip: [-9, -19], sp: 4, nk: 24, hd: 0, tl: -20 }]] },
  death: { loop: false, frames: [[3, { hip: [-10, -18], sp: 16, nk: 44, hd: 36, jaw: 1, eye: 0, ear: -40, tl: -40 }], [4, { hip: [-10, -12], sp: -14, nk: 0, hd: -20, jaw: 0.6, eye: 0, fn: [8, 0], ff: [6, 0], bn: [-8, 0], bf: [-10, 0] }], [4, { lie: 1, lift: 2 }], [40, { lie: 1 }], [5, { lie: 1, fade: 0.35 }], [5, { lie: 1, fade: 0.65 }], [5, { lie: 1, fade: 0.88 }]] },
};
// dead, lying on its side: legs out stiff, head flat, tongue out
function lieSide(F, p, k) {
  const R = k.fur, lift = p.lift || 0, y = -k.mw * 0.5 - lift, L0 = k.len;
  F.part((L, T) => { for (const [x, d] of [[-L0 / 2 + 1, -1], [L0 / 2, 1]]) { const r = T([x, y - 1]), e1 = T([x + d * (k.fl[0] + k.fl[1]) * 0.75, y + 3 - lift * 0.5]); tube(L, [r, e1], [k.fw[0], k.fw[2]], k.leg || R, { bias: -0.25 }); } });
  F.part((L, T) => {
    if (k.tail) k.tail(L, T, [-L0 / 2 - 2, y + 1], { flat: 1, tl: -6, tc: 0, sw: 0 }, k);
    tube(L, [T([-L0 / 2, y]), T([0, y - 0.5]), T([L0 / 2, y])], [k.hw * 0.95, k.mw, k.cw * 0.95], R, { pat: k.coat ? (s, u, x, yy, v) => k.coat(s, u / (L0 + 4), x, yy, v, p) : null });
    for (const [x, d] of [[-L0 / 2 + 2, -1], [L0 / 2 + 1, 1]]) { const r = T([x, y + 1]), e1 = T([x + d * (k.fl[0] + k.fl[1]) * 0.8, y + 4]); tube(L, [r, e1], [k.fw[0], k.fw[2]], k.leg || R, { bias: -0.05 }); }
    const h = T([L0 / 2 + k.nl * 0.8, -k.dh.r * 0.9 - lift * 0.5]); dogHead(L, h, { hd: -14, jaw: 0.4, eye: 0, ear: 30 }, k);
  }, { sep: R[0] });
}

// ------------------------------------------------------------------------------------------------ the grey wolf
// heavier than the hound and thick-coated: a pale ruff, a dark saddle, a brush of a tail
const wolf = {
  size: [150, 110, 76, 90], sc: 1.35, fur: P.wolf, eye: [P.ember[3], P.ember[5]],
  len: 16, hw: 10, mw: 9.6, cw: 11.4, nl: 6, nw: [8.4, 7, 5.2], fl: [9, 9], fw: [4.2, 3.2, 2.6], bl: [8, 7.4], bw: [7, 3.8, 2.6, 2.4], hk: 5.6, rest: [13, -2], pw: 3,
  dh: { r: 4, ml: 5.6, mw: 4, earL: 4.6, earW: 2, earA: -24, gape: 36, brow: 1, nose: VOID, muzzlePat: (x, y, u, v) => 0 },
  paw: padFoot(true), head: dogHead, tail: tailFn(14, 5.4, 2.4, null, 4, { wave: 4, base: 40 }),
  coat: (s, t, x, y) => (s > 0.35 ? -1 : s < -0.45 ? 1 : (((x >> 1) + y) % 5 === 0 ? -1 : 0)),
  neckPat: (s, u, x, y) => (s < 0.2 ? 1 : 0),
  base: { hip: [-8, -19], sp: 3, nk: 24, hd: -4, jaw: 0, ear: 0, tl: -10, tc: 0, sw: 0, eye: 1 },
};
Object.assign(wolf.base, stand(wolf));
wolf.draw = qdraw(lieSide);
wolf.anims = {
  idle: { loop: true, frames: [[14, {}], [8, { nk: 30, hd: 8, ear: 10 }], [10, { nk: 28, hd: 4 }], [8, { tl: 0, sw: 1 }]] },
  walk: cycleOf(wolf, 8, 4, { ...WALK, stride: 12, lift: 3 }, (t) => ({ sw: t * 6.28, nk: 18, hd: -10 })),
  run: cycleOf(wolf, 6, 4, { ...RUN, stride: 18, lift: 5, bob: 3 }, (t) => ({ sw: t * 6.28, nk: 10, hd: -12, ear: -30, tl: 10 })),
  // the howl that calls the pack: it sits back and throws its head up
  howl: { loop: false, frames: [[6, { hip: [-9, -14], sp: 18, nk: 50, hd: 30, jaw: 0.3, tl: -40 }], [24, { hip: [-9, -13], sp: 24, nk: 64, hd: 52, jaw: 1, tl: -44, fn: [12, 0], ff: [10, 0], bn: [-2, 0], bf: [-4, 0] }], [8, { hip: [-9, -16], sp: 12, nk: 40, hd: 20, jaw: 0.3 }]] },
  // a lunge-bite: head dropped low and the lips back, then the snap
  attack: { loop: false, hit: 2, frames: [[6, { hip: [-10, -16], sp: -6, nk: 4, hd: -16, jaw: 0.5, ear: -30, tl: -30, fn: [10, 0], ff: [8, 0] }], [6, { hip: [-11, -15], sp: -8, nk: 0, hd: -18, jaw: 0.8, ear: -40, tl: -30, fn: [10, 0], ff: [8, 0] }], [3, { hip: [-2, -20], sp: 4, nk: 14, hd: 6, jaw: 1, ear: -40, fn: [20, -3], ff: [17, 0], bn: [-6, 0], bf: [-9, 0] }], [6, { hip: [0, -20], sp: 2, nk: 12, hd: -4, jaw: 0, ear: -20, fn: [20, 0], ff: [17, 0], bn: [-4, 0], bf: [-7, 0] }], [8, {}]] },
  hurt: { loop: false, frames: [[3, { hip: [-10, -18], sp: 12, nk: 40, hd: 30, jaw: 1, eye: 0, ear: -40, tl: -40 }], [6, { hip: [-9, -19], sp: 4, nk: 24, hd: 0, tl: -20 }]] },
  death: { loop: false, frames: [[3, { hip: [-10, -18], sp: 16, nk: 44, hd: 36, jaw: 1, eye: 0, ear: -40, tl: -40 }], [4, { hip: [-10, -12], sp: -14, nk: 0, hd: -20, jaw: 0.6, eye: 0, fn: [8, 0], ff: [6, 0], bn: [-8, 0], bf: [-10, 0] }], [4, { lie: 1, lift: 2 }], [40, { lie: 1 }], [5, { lie: 1, fade: 0.35 }], [5, { lie: 1, fade: 0.65 }], [5, { lie: 1, fade: 0.88 }]] },
};

// ------------------------------------------------------------------------------------------------ the tusk boar
// a barrel on short legs: the weight is all forward, a crest of bristles down the spine, tusks hooked up out of the jaw
const boar = {
  size: [150, 110, 76, 90], sc: 1.4, fur: P.boar, eye: [P.ember[2], P.ember[4]],
  len: 15, hw: 11, mw: 13, cw: 15, nl: 3, nw: [12, 11, 9], fl: [7.4, 7], fw: [4.6, 3.4, 2.8], bl: [7, 6.4], bw: [8, 4, 2.8, 2.6], hk: 3.6, rest: [13, -3], pw: 2,
  dh: { r: 5, ml: 6.4, mw: 5.4, earL: 4, earW: 2.4, earA: -50, gape: 22, tusk: 1, nose: P.pink[1] },
  paw: hoof, head: dogHead, tail: tailFn(5, 1.6, 1, null, 3, { wave: 30, base: -20, tuft: 1.4 }),
  coat: (s, t, x, y) => (s > 0.55 ? -1 : s < -0.5 ? 1 : 0),
  // the crest of bristles stands up along the spine and neck
  trunk: (L, T, hip, S, up, fw, p, k) => { for (let i = 0; i <= 8; i++) { const q = mid(add(hip, up, k.hw * 0.46), add(S, up, k.cw * 0.5), i / 8), t = add(q, dv(180 - 18 + i * 3 + (p.sp || 0)), (2.6 + (p.fluff || 0) * 2 + (i & 1)) * k.sc); line(L, T(q), T(t), P.boar[i & 1 ? 1 : 0]); L.px(Math.round(T(t)[0]), Math.round(T(t)[1]), P.boar[3]); } },
  base: { hip: [-8, -15], sp: 6, nk: 0, hd: -14, jaw: 0, ear: 0, tl: 20, tc: 40, sw: 0, eye: 1, fluff: 0 },
};
Object.assign(boar.base, stand(boar));
boar.draw = qdraw(lieSide);
const paw = (n) => ({ hip: [-9, -14], sp: 2, nk: -10, hd: -26, fluff: 1, tl: 40, fn: [13 + (n ? -3 : 3), n ? -2 : 0], ff: [11, 0] });
boar.anims = {
  idle: { loop: true, frames: [[10, {}], [6, { nk: -6, hd: -24 }], [5, { nk: -8, hd: -28, jaw: 0.3 }], [6, { nk: -6, hd: -24 }], [14, { sw: 1, tl: 30 }]] },
  walk: cycleOf(boar, 6, 4, { ...WALK, stride: 9, lift: 2.4 }, (t) => ({ sw: t * 6.28, nk: -4, hd: -18 })),
  // the wind-up: head down, hackles up, a forefoot raking the floor twice, then it goes
  attack: { loop: false, hit: 5, frames: [[6, paw(0)], [5, paw(1)], [5, paw(0)], [5, paw(1)], [5, paw(0)], [4, { ...paw(0), hip: [-6, -15], sp: -2 }]] },
  charge: cycleOf(boar, 6, 4, { ...RUN, stride: 20, lift: 4, bob: 2 }, (t) => ({ sw: t * 6.28, nk: -12, hd: -30, fluff: 1, tl: 40 })),
  // into the wall: it rocks back, shakes its head, sits a moment
  stun: { loop: true, frames: [[8, { hip: [-10, -12], sp: 14, nk: 10, hd: 20, eye: 0, jaw: 0.4, bn: [-6, 0], bf: [-8, 0] }], [8, { hip: [-10, -12], sp: 14, nk: 14, hd: 0, eye: 0, jaw: 0.2, bn: [-6, 0], bf: [-8, 0] }]] },
  hurt: { loop: false, frames: [[3, { hip: [-10, -15], sp: 14, nk: 14, hd: 10, jaw: 1, eye: 0, fluff: 1 }], [6, { hip: [-9, -15], sp: 6 }]] },
  death: { loop: false, frames: [[4, { hip: [-10, -15], sp: 16, nk: 20, hd: 20, jaw: 1, eye: 0 }], [5, { hip: [-10, -10], sp: -10, nk: -10, hd: -30, jaw: 0.6, eye: 0, fn: [9, 0], ff: [7, 0] }], [4, { lie: 1, lift: 2 }], [40, { lie: 1 }], [5, { lie: 1, fade: 0.35 }], [5, { lie: 1, fade: 0.65 }], [5, { lie: 1, fade: 0.88 }]] },
};

// ------------------------------------------------------------------------------------------------ the cave bear
// a great humped thing that walks on all fours and rears to twice his height to bring both paws down
const bear = {
  size: [200, 190, 100, 160], sc: 1.45, fur: P.bear, eye: [P.ember[2], P.ember[4]],
  len: 20, hw: 17, mw: 18, cw: 19, nl: 5, nw: [13, 11, 9], fl: [9, 8.6], fw: [8, 6.4, 5.6], bl: [8.6, 7.6], bw: [12, 7.2, 6, 5.6], hk: 3, rest: [16, -4], pw: 4,
  dh: { r: 5.6, ml: 5.4, mw: 5, earL: 3, earW: 2.4, earA: -40, gape: 34, brow: 1, nose: VOID },
  paw: padFoot(true), head: dogHead, tail: tailFn(4, 3, 2, null, 2, { base: 20 }),
  coat: (s, t, x, y) => (s > 0.45 && t > 0.5 ? 1 : s < -0.5 ? -1 : (((x >> 1) + (y >> 1)) & 3) === 0 ? -1 : 0),
  // the hump over the shoulders
  trunk: (L, T, hip, S, up, fw, p, k) => ball(L, T(add(add(S, up, k.cw * 0.32), fw, -k.cw * 0.22)), k.cw * 0.48, k.cw * 0.32, k.fur, { pat: (x, y, u, v) => (v < -0.3 ? 1 : 0) }),
  base: { hip: [-10, -17], sp: 4, nk: 6, hd: -14, jaw: 0, ear: 0, tl: 0, tc: 0, sw: 0, eye: 1 },
};
Object.assign(bear.base, stand(bear));
bear.draw = qdraw(lieSide);
const rear = { hip: [-4, -18], sp: 74, nk: 50, hd: 10, jaw: 0.6, fn: [10, -42], ff: [6, -43], bn: [-1, 0], bf: [-5, 0] };
bear.anims = {
  idle: { loop: true, frames: [[12, {}], [10, { hip: [-10, -16.6], nk: 10, hd: -6 }], [10, { nk: 8, hd: -10, jaw: 0.3 }], [10, { hip: [-10, -16.6] }]] },
  walk: cycleOf(bear, 8, 5, { ...WALK, stride: 14, lift: 4, bob: 1.6, flex: 2 }, (t) => ({ nk: 4 + Math.sin(t * 12.56) * 2, hd: -16 })),
  // it rises onto its hind legs with a roar, the paws high, holds, and brings them down together
  attack: { loop: false, hit: 4, frames: [[6, { hip: [-8, -17], sp: 30, nk: 30, hd: 0, fn: [12, -10], ff: [9, -8] }], [6, { ...rear }], [10, { ...rear, hip: [-5, -18.4], sp: 80, nk: 60, hd: 26, jaw: 1, fn: [6, -46], ff: [2, -47] }], [4, { ...rear, hip: [-5, -18.6], sp: 84, nk: 64, hd: 30, jaw: 1, fn: [3, -48], ff: [-1, -49] }], [3, { hip: [-4, -18], sp: 40, nk: 20, hd: -10, jaw: 1, fn: [22, -16], ff: [20, -14] }], [10, { hip: [-4, -16], sp: 2, nk: -6, hd: -24, jaw: 0.6, fn: [24, 0], ff: [21, 0] }], [8, { hip: [-8, -17], sp: 4, nk: 2, hd: -18 }]] },
  hurt: { loop: false, frames: [[3, { hip: [-11, -17], sp: 18, nk: 30, hd: 20, jaw: 1, eye: 0 }], [7, { hip: [-10, -17], sp: 8, nk: 12 }]] },
  death: { loop: false, frames: [[5, { ...rear, jaw: 1, eye: 0, hd: 40 }], [5, { hip: [-8, -17], sp: 40, nk: 30, hd: 30, jaw: 1, eye: 0, fn: [14, -10], ff: [10, -8] }], [5, { lie: 1, lift: 3 }], [50, { lie: 1 }], [6, { lie: 1, fade: 0.35 }], [6, { lie: 1, fade: 0.65 }], [6, { lie: 1, fade: 0.88 }]] },
};

// ------------------------------------------------------------------------------------------------ the menagerie leopard
// long and low, a tawny coat broken into rosettes, a rope of a tail that never stops moving
const CATR = P.cat;
const cat = {
  size: [160, 120, 80, 96], sc: 1.35, fur: CATR, eye: [P.leaf[6], P.leaf[7]],
  len: 18, hw: 8, mw: 7.6, cw: 8.6, nl: 5, nw: [6, 5, 4.4], fl: [8.6, 8.4], fw: [3.8, 3, 2.6], bl: [8.4, 8], bw: [6.4, 3.4, 2.4, 2.2], hk: 6, rest: [15, -2], pw: 3,
  dh: { r: 3.8, ml: 3.2, mw: 3.4, earL: 2.6, earW: 1.6, earA: -30, gape: 40, nose: P.pink[1], whisk: 1 },
  paw: padFoot(false), head: dogHead, tail: tailFn(22, 2.8, 2.2, null, 6, { wave: 10, base: 74, bias: 0 }),
  // rosettes: rings of dark on the flank, solid spots on the legs
  coat: (s, t, x, y) => { const h = hash(x >> 2, y >> 2, 11); return s > 0.65 ? -1 : s < -0.55 ? 1 : h > 0.78 && ((x + y) & 1) ? -2 : h > 0.7 ? -1 : 0; },
  legPat: (s, u, x, y) => (hash(x >> 1, y >> 1, 4) > 0.82 ? -2 : 0),
  base: { hip: [-9, -17], sp: 0, nk: 18, hd: -6, jaw: 0, ear: 0, tl: 10, tc: 60, sw: 0, eye: 1 },
};
Object.assign(cat.base, stand(cat));
cat.draw = qdraw(lieSide);
const stalk = { hip: [-10, -12], sp: -4, nk: 6, hd: -12, ear: -20, tl: -10, tc: 30 };
cat.anims = {
  idle: { loop: true, frames: [[10, { sw: 0 }], [8, { sw: 1.5, tc: 70 }], [8, { sw: 3, tc: 50 }], [10, { sw: 4.5, tc: 66, nk: 22, hd: 0 }], [6, { blink: 1, eye: 0, sw: 5 }]] },
  walk: cycleOf(cat, 8, 4, { ...WALK, stride: 13, lift: 3, low: 3 }, (t) => ({ ...stalk, sw: t * 6.28 })),
  run: cycleOf(cat, 6, 4, { ...RUN, stride: 20, lift: 6, bob: 3, flex: 10 }, (t) => ({ sw: t * 6.28, nk: 8, hd: -10, ear: -30, tl: 0, tc: 20 })),
  // the leap: it gathers, the rump wiggles twice, and it goes up and over in a long arc
  attack: { loop: false, hit: 4, frames: [[5, { ...stalk, hip: [-11, -10], sp: -8, fn: [14, 0], ff: [12, 0] }], [4, { ...stalk, hip: [-12, -10], sp: -9, fn: [14, 0], ff: [12, 0], tc: 60, sw: 1 }], [4, { ...stalk, hip: [-11, -10.6], sp: -8, fn: [14, 0], ff: [12, 0], tc: 40, sw: 2 }], [4, { ...stalk, hip: [-12, -10], sp: -9, fn: [14, 0], ff: [12, 0], tc: 60, sw: 3 }], [4, { hip: [-6, -24], sp: 24, nk: 20, hd: 0, ear: -30, jaw: 0.6, fn: [20, -14], ff: [17, -10], bn: [-18, 0], bf: [-16, -1], tl: -10, tc: 10 }]] },
  leap: { loop: true, frames: [[4, { hip: [-6, -26], sp: 6, nk: 10, hd: -6, ear: -30, jaw: 1, fn: [22, -18], ff: [19, -15], bn: [-24, -18], bf: [-22, -16], tl: 0, tc: 10 }], [4, { hip: [-6, -26], sp: -6, nk: 4, hd: -14, ear: -30, jaw: 1, fn: [20, -12], ff: [18, -9], bn: [-22, -20], bf: [-20, -18], tl: 10, tc: 0 }]] },
  land: { loop: false, frames: [[4, { hip: [-8, -12], sp: -10, nk: 0, hd: -14, fn: [14, 0], ff: [12, 0], bn: [-2, 0], bf: [-4, 0], tl: 20 }], [6, { ...stalk }]] },
  // a raking swipe with one forepaw, close in
  swipe: { loop: false, hit: 2, frames: [[5, { hip: [-10, -16], sp: 16, nk: 22, hd: 0, ear: -30, jaw: 0.6, fn: [8, -12], ff: [12, 0] }], [4, { hip: [-10, -16], sp: 22, nk: 24, hd: 4, ear: -30, jaw: 1, fn: [4, -18], ff: [12, 0] }], [3, { hip: [-7, -17], sp: 8, nk: 14, hd: -6, ear: -30, jaw: 1, fn: [22, -6], ff: [12, 0], sm: 1 }], [8, { hip: [-8, -17], sp: 4, nk: 14, hd: -6, jaw: 0.4, fn: [20, 0], ff: [12, 0] }]] },
  hurt: { loop: false, frames: [[3, { hip: [-11, -16], sp: 14, nk: 36, hd: 30, jaw: 1, eye: 0, ear: -40, tc: -20 }], [6, { hip: [-10, -17], sp: 4, nk: 20 }]] },
  death: { loop: false, frames: [[3, { hip: [-11, -16], sp: 16, nk: 40, hd: 36, jaw: 1, eye: 0, ear: -40, tc: -30 }], [4, { hip: [-10, -10], sp: -12, nk: 0, hd: -20, jaw: 0.6, eye: 0, fn: [10, 0], ff: [8, 0], bn: [-8, 0], bf: [-10, 0] }], [4, { lie: 1, lift: 2 }], [40, { lie: 1 }], [5, { lie: 1, fade: 0.35 }], [5, { lie: 1, fade: 0.65 }], [5, { lie: 1, fade: 0.88 }]] },
};

// ------------------------------------------------------------------------------------------------ the twin-headed dog
// a brindled kennel brute with two heads on two necks that never agree; the far head bites low, the near one high
const twin = {
  size: [160, 120, 80, 96], sc: 1.4, fur: P.boar, eye: [P.ember[3], P.ember[5]],
  len: 17, hw: 11, mw: 11, cw: 14, nl: 7, nw: [7, 5.6, 5], fl: [9.6, 9.4], fw: [5, 3.6, 3], bl: [8.4, 8], bw: [8, 4.4, 3, 2.8], hk: 5.4, rest: [14, -2], pw: 3,
  dh: { r: 4.4, ml: 5, mw: 4.6, earL: 3.4, earW: 2, earA: -60, gape: 40, brow: 1, nose: VOID },
  paw: padFoot(true), head: dogHead, tail: tailFn(8, 3, 1.4, null, 3, { wave: 10, base: 20 }),
  coat: (s, t, x, y) => ((((x + (y >> 1) * 2) % 6) === 0) ? -1 : s > 0.55 ? -1 : s < -0.5 ? 1 : 0),
  // the second neck and head, behind and above the first
  extra: (F, p, k, g) => { const n0 = add(add(g.S, g.up, k.cw * 0.35), g.fw, -k.sc * 1.5), Hd2 = add(n0, dv(90 + (p.nk2 ?? p.nk + 18)), k.nl + k.sc);
    F.part((L, T) => { tube(L, [T(n0), T(mid(n0, Hd2)), T(Hd2)], [6.6 * k.sc, 5.4 * k.sc, 4.8 * k.sc], k.fur, { bias: -0.16 }); dogHead(L, T(Hd2), { ...p, hd: p.hd2 ?? p.hd + 6, jaw: p.jaw2 ?? p.jaw * 0.5, ear: p.ear }, { ...k, headR: k.fur.slice(0, 5) }); }, { sep: k.fur[0], sepAll: true });
    // a studded collar on each neck
    F.part((L, T) => { for (const [a, b] of [[g.S, g.Hd], [n0, Hd2]]) { const q = T(mid(a, b, 0.45)), u = unit(T(a), T(b)), n = perp(u); line(L, add(q, n, -3.2 * k.sc), add(q, n, 3.2 * k.sc), P.bear[1], 2); L.px(Math.round(q[0] + n[0] * 1.5), Math.round(q[1] + n[1] * 1.5), P.chain[4]); } }); },
  base: { hip: [-9, -20], sp: 4, nk: 16, hd: -8, nk2: 38, hd2: 0, jaw: 0, jaw2: 0, ear: 0, tl: 0, tc: 20, sw: 0, eye: 1 },
};
Object.assign(twin.base, stand(twin));
twin.draw = qdraw(lieSide);
twin.anims = {
  idle: { loop: true, frames: [[10, {}], [8, { nk2: 46, hd2: 14, jaw2: 0.6 }], [8, { nk: 10, hd: -16, jaw: 0.4 }], [8, { nk2: 30, hd2: -6, nk: 20, hd: 0 }]] },
  walk: cycleOf(twin, 8, 4, { ...WALK, stride: 12, lift: 3 }, (t) => ({ sw: t * 6.28, nk: 12 + Math.sin(t * 6.28) * 3, nk2: 34 - Math.sin(t * 6.28) * 4, hd: -10 })),
  run: cycleOf(twin, 6, 4, { ...RUN, stride: 16, lift: 5, bob: 3 }, (t) => ({ sw: t * 6.28, nk: 6, hd: -14, nk2: 22, ear: -30 })),
  // both heads draw back snarling; the low head snaps at his legs, then the high one at his throat
  attack: { loop: false, hit: 2, hit2: 4, frames: [[6, { hip: [-11, -18], sp: -2, nk: 6, hd: -10, nk2: 46, hd2: 10, jaw: 0.6, jaw2: 0.6, ear: -30 }], [5, { hip: [-12, -17], sp: -4, nk: 2, hd: -14, nk2: 50, hd2: 14, jaw: 1, jaw2: 0.8, ear: -40 }], [3, { hip: [-4, -18], sp: -8, nk: -20, hd: -26, nk2: 40, hd2: 6, jaw: 1, jaw2: 1, fn: [20, 0], ff: [17, 0], bn: [-6, 0], bf: [-9, 0] }], [4, { hip: [-4, -19], sp: -6, nk: -18, hd: -24, nk2: 44, hd2: 10, jaw: 0, jaw2: 1, fn: [20, 0], ff: [17, 0], bn: [-6, 0], bf: [-9, 0] }], [3, { hip: [-2, -22], sp: 10, nk: 0, hd: -10, nk2: 30, hd2: 0, jaw: 0, jaw2: 1, fn: [22, -4], ff: [19, 0], bn: [-4, 0], bf: [-7, 0] }], [6, { hip: [-2, -21], sp: 6, nk: 6, hd: -8, nk2: 30, hd2: -4, jaw: 0, jaw2: 0, fn: [22, 0], ff: [19, 0], bn: [-4, 0], bf: [-7, 0] }], [8, {}]] },
  hurt: { loop: false, frames: [[3, { hip: [-11, -19], sp: 12, nk: 36, hd: 26, nk2: 60, hd2: 30, jaw: 1, jaw2: 1, eye: 0, ear: -40 }], [6, { hip: [-10, -20], sp: 4, nk: 22, nk2: 40 }]] },
  death: { loop: false, frames: [[3, { hip: [-11, -19], sp: 16, nk: 40, hd: 36, nk2: 64, hd2: 40, jaw: 1, jaw2: 1, eye: 0 }], [4, { hip: [-10, -12], sp: -14, nk: 0, hd: -20, nk2: 10, jaw: 0.6, eye: 0, fn: [8, 0], ff: [6, 0], bn: [-8, 0], bf: [-10, 0] }], [4, { lie: 1, lift: 2 }], [40, { lie: 1 }], [5, { lie: 1, fade: 0.35 }], [5, { lie: 1, fade: 0.65 }], [5, { lie: 1, fade: 0.88 }]] },
};

// ------------------------------------------------------------------------------------------------ the chained mastiff
// a slab-shouldered guard dog with a spiked collar; its chain runs back to a ring in the floor (drawn by the game)
const mastiff = {
  size: [160, 120, 80, 96], sc: 1.35, fur: P.cat.slice(0, 6), eye: [P.ember[2], P.ember[4]],
  len: 15, hw: 12, mw: 12, cw: 15, nl: 4, nw: [10, 9, 8], fl: [9.6, 9.4], fw: [5.6, 4, 3.4], bl: [8.4, 8], bw: [8.6, 4.6, 3.2, 3], hk: 5, rest: [13, -2], pw: 3,
  dh: { r: 5.4, ml: 3.4, mw: 5.4, earL: 3, earW: 2.4, earA: -110, gape: 40, brow: 1, nose: VOID, skullPat: (x, y, u, v) => (u > 0.3 && v > 0.1 ? -1 : 0) },
  paw: padFoot(true), head: dogHead, tail: tailFn(7, 2.6, 1.4, null, 3, { wave: 8, base: 30 }),
  headR: P.cat.slice(0, 6), coat: (s, t) => (s > 0.6 ? -1 : s < -0.5 ? 1 : t > 0.75 && s < 0.1 ? -1 : 0),
  // the collar: iron studs on black leather, the chain's ring at the back
  extra: (F, p, k, g) => F.part((L, T) => { const q = T(mid(add(g.S, g.up, k.cw * 0.25), g.Hd, 0.35)), u = unit(T(g.S), T(g.Hd)), n = perp(u); line(L, add(q, n, -4.4 * k.sc), add(q, n, 4.4 * k.sc), P.hound[1], 3); for (let i = -2; i <= 2; i++) { const s0 = add(q, n, i * 1.8 * k.sc); L.px(Math.round(s0[0] - u[0] * 1.6), Math.round(s0[1] - u[1] * 1.6), P.chain[4]); } const r = add(q, n, 4.2 * k.sc); L.ellipse(r[0], r[1], 1.6, 1.6, P.chain[3]); L.px(Math.round(r[0]), Math.round(r[1]), VOID); }),
  base: { hip: [-8, -20], sp: 6, nk: 14, hd: -10, jaw: 0, ear: 0, tl: 20, tc: 20, sw: 0, eye: 1 },
};
Object.assign(mastiff.base, stand(mastiff));
mastiff.draw = qdraw(lieSide);
const brace = { hip: [-10, -16], sp: 14, nk: 20, hd: 0, jaw: 1, ear: -40, fn: [18, -2], ff: [15, 0], bn: [-10, 0], bf: [-13, 0], tl: -20 };
mastiff.anims = {
  idle: { loop: true, frames: [[14, { hip: [-8, -12], sp: 24, nk: 30, hd: 0, bn: [-4, 0], bf: [-6, 0], tl: -60 }], [10, { hip: [-8, -12], sp: 24, nk: 28, hd: -6, jaw: 0.3, bn: [-4, 0], bf: [-6, 0], tl: -60 }]] },
  walk: cycleOf(mastiff, 8, 4, { ...WALK, stride: 11, lift: 3 }, (t) => ({ sw: t * 6.28, nk: 10, hd: -12 })),
  // hauling at the end of the chain, barking
  strain: { loop: true, frames: [[5, { ...brace }], [5, { ...brace, hip: [-11, -16], jaw: 0.3, sp: 16 }]] },
  // a bark, then the lunge to the end of the chain
  attack: { loop: false, hit: 3, frames: [[6, { hip: [-10, -18], sp: 4, nk: 6, hd: -14, jaw: 0.4, ear: -20 }], [4, { hip: [-11, -17], sp: 12, nk: 24, hd: 10, jaw: 1, ear: -20 }], [5, { hip: [-11, -16], sp: 0, nk: 0, hd: -16, jaw: 0.6, ear: -40 }], [3, { hip: [-2, -22], sp: 10, nk: 14, hd: 0, jaw: 1, ear: -40, fn: [22, -6], ff: [19, -3], bn: [-6, 0], bf: [-9, 0] }], [8, { hip: [0, -21], sp: 6, nk: 8, hd: -6, jaw: 0, fn: [22, 0], ff: [19, 0], bn: [-4, 0], bf: [-7, 0] }], [8, {}]] },
  hurt: { loop: false, frames: [[3, { hip: [-11, -19], sp: 12, nk: 36, hd: 26, jaw: 1, eye: 0, ear: -40 }], [6, { hip: [-10, -20], sp: 4, nk: 22 }]] },
  death: { loop: false, frames: [[3, { hip: [-11, -19], sp: 16, nk: 40, hd: 36, jaw: 1, eye: 0 }], [4, { hip: [-10, -12], sp: -14, nk: 0, hd: -20, jaw: 0.6, eye: 0, fn: [8, 0], ff: [6, 0], bn: [-8, 0], bf: [-10, 0] }], [4, { lie: 1, lift: 2 }], [40, { lie: 1 }], [5, { lie: 1, fade: 0.35 }], [5, { lie: 1, fade: 0.65 }], [5, { lie: 1, fade: 0.88 }]] },
};

// ------------------------------------------------------------------------------------------------ the quill hog
// a low round porcupine whose back is a thicket of banded quills; it turns its back and they fly
const QUILL = P.quill;
const quillhog = {
  size: [110, 84, 55, 64], sc: 1.3, fur: P.bear, eye: [P.ember[3], P.ember[5]],
  len: 10, hw: 11, mw: 12, cw: 10, nl: 2, nw: [7, 6, 5], fl: [3.6, 3.4], fw: [3, 2.4, 2], bl: [4, 3.6], bw: [4.4, 2.6, 2, 2], hk: 2.4, rest: [9, -2], pw: 2,
  dh: { r: 3.6, ml: 3.6, mw: 3, earL: 1.6, earW: 1.4, earA: -50, gape: 30, nose: VOID, whisk: 1 },
  paw: padFoot(true), head: dogHead,
  // the quills: a fan of banded spines over the back, raised by `fluff`
  trunk: (L, T, hip, S, up, fw, p, k) => { const sc = k.sc, n = 15, c = add(mid(hip, S, 0.45), up, k.mw * 0.08), fl = p.fluff || 0, sp = p.sp || 0;
    for (let i = 0; i < n; i++) { const t = i / (n - 1), r0 = add(c, dv(180 + sp + (t - 0.5) * 150), k.mw * 0.4), len0 = (7 + fl * 6 + (i & 1) * 2 - Math.abs(t - 0.5) * 5) * sc, tip = add(r0, dv(180 + sp + (t - 0.5) * (140 + fl * 40) - fl * 18), len0);
      tube(L, [T(r0), T(mid(r0, tip, 0.6)), T(tip)], [2.2, 1.6, 0.8], QUILL, { bias: (i & 1) ? -0.15 : 0.05, pat: (s0, u) => (u > len0 * 0.5 && u < len0 * 0.72 ? -3 : 0) }); } },
  base: { hip: [-5, -7], sp: 0, nk: -6, hd: -14, jaw: 0, ear: 0, eye: 1, fluff: 0 },
};
Object.assign(quillhog.base, stand(quillhog));
quillhog.draw = qdraw((F, p, k) => deadOnBack(F, p, { ...k, tail: null }));
quillhog.anims = {
  idle: { loop: true, frames: [[12, {}], [6, { nk: -10, hd: -22, jaw: 0.3 }], [6, { nk: -8, hd: -18 }], [12, { fluff: 0.2 }]] },
  walk: cycleOf(quillhog, 6, 4, { ...WALK, stride: 6, lift: 1.6 }, (t) => ({ nk: -6, hd: -14, fluff: 0.1 })),
  // it plants itself, rattles the quills up, shudders, and they fly
  attack: { loop: false, hit: 4, frames: [[6, { fluff: 0.4, hip: [-5, -6.4] }], [5, { fluff: 0.8, hip: [-5, -6], sp: -6 }], [4, { fluff: 1, hip: [-4.6, -6], sp: -8 }], [4, { fluff: 1, hip: [-5.4, -6], sp: -8 }], [3, { fluff: 1.4, hip: [-5, -6.8], sp: -10 }], [12, { fluff: 0.3, hip: [-5, -7] }]] },
  hurt: { loop: false, frames: [[3, { fluff: 1.2, hip: [-6, -7], sp: 10, nk: 10, hd: 10, jaw: 1, eye: 0 }], [6, { fluff: 0.5 }]] },
  death: { loop: false, frames: [[3, { fluff: 1.2, sp: 14, nk: 20, hd: 20, jaw: 1, eye: 0 }], [4, { belly: 1, kick: 1 }], [40, { belly: 1 }], [5, { belly: 1, fade: 0.35 }], [5, { belly: 1, fade: 0.65 }], [5, { belly: 1, fade: 0.88 }]] },
};

// ------------------------------------------------------------------------------------------------ the barrow mole
// a mole the size of a hog, near blind, with two great shovel hands; it swims under the earth and comes up beneath him
const MOLE = P.mole;
function drawMole(F, p) {
  const R = MOLE, c = [p.bx || 0, -(p.by ?? 8)], up = p.up || 0, f = dv(90 - up), u = dv(180 - up);
  if (p.mound !== undefined) { // under the earth: only a moving heap of soil, and the claws when it breaks surface
    F.part((L, T) => { const m = p.mound; ball(L, T([0, 0]), 8 + m * 2, 4 + m * 2.4, ENV.earth, { bias: 0.25, pat: (x, y, uu, v) => (hash(x >> 1, y >> 1, 2) > 0.7 ? -1 : 0) }); for (let i = -2; i <= 2; i++) { const q = T([i * 4 + (p.sh || 0), -2 - m * 2.2 - (i & 1) * 1.5]); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, ENV.earth[4 + (i & 1)]); } });
    if (p.claws) F.part((L, T) => { for (const s of [-1, 1]) { const b = T([s * 3, -4 - p.claws * 6]); for (let i = 0; i < 3; i++) line(L, b, add(b, dv(180 + s * (10 + i * 12)), 4 + p.claws * 2), P.tusk[2]); } }, { sep: R[0] });
    return;
  }
  F.part((L, T) => { // far shovel hand
    const sh = T(add(add(c, f, 6), u, -2)), hd = T(add(c, p.hf || [10, 6])); tube(L, [sh, hd], [4, 3.4], R, { bias: -0.2 }); shovel(L, hd, -0.2, p.dig || 0); });
  F.part((L, T) => { // the body: a velvet barrel, pink snout, hind feet tucked
    ball(L, T(c), 11, 8, R, { pat: (x, y, uu, v) => (v < -0.5 && uu < 0.4 ? 1 : 0) });
    const bf = T(add(c, [-8, 7])); L.rect(Math.round(bf[0]) - 2, Math.round(bf[1]) - 1, 4, 2, P.pink[2]);
    const sn = T(add(add(c, f, 12), u, -1)); tube(L, [T(add(c, f, 8)), sn], [6, 3], R, { bias: 0.04 }); ball(L, add(sn, dv(90 - up), 1), 1.8, 1.6, P.pink, { bias: 0.1 });
    if (p.jaw) { const m = add(sn, dv(-up), 2); L.rect(Math.round(m[0]) - 3, Math.round(m[1]), 4, 1 + Math.round(p.jaw), VOID); L.px(Math.round(m[0]) - 1, Math.round(m[1]), TOOTH); }
    const e = T(add(add(c, f, 8), u, 2)); L.px(Math.round(e[0]), Math.round(e[1]), (p.eye ?? 1) ? P.ember[2] : R[1]);
  }, { sep: R[0] });
  F.part((L, T) => { const sh = T(add(add(c, f, 5), u, -3)), hd = T(add(c, p.hn || [12, 7])); tube(L, [sh, hd], [4.6, 4], R, { bias: 0.02 }); shovel(L, hd, 0, p.dig || 0); }, { sep: R[0], sepAll: true });
  if (p.soil) F.part((L, T) => { for (let i = 0; i < 6; i++) { const q = T([-14 - i * 2.4 * p.soil + (i & 1) * 3, -4 - (i % 3) * 4 * p.soil]); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, ENV.earth[4 + (i & 1)]); } });
}
// a mole's hand: a broad pink palm turned out, five long pale claws
function shovel(L, q, bias, dig) { plate(L, [add(q, [-3, -2]), add(q, [3, -2.4]), add(q, [3.4, 2]), add(q, [-2, 2.4])], P.pink, { bias: bias + 0.05 }); for (let i = 0; i < 4; i++) { const a = add(q, [-2 + i * 1.6, 2]), b = add(a, [1 + dig * 2, 3.4]); line(L, a, b, P.tusk[bias < 0 ? 1 : 2]); } }
const mole = { size: [80, 60, 40, 46], base: { bx: 0, by: 8, up: 0, eye: 1, jaw: 0, dig: 0, hn: [12, 7], hf: [10, 6] }, draw: (F, p) => (p.belly ? deadMole(F, p) : drawMole(F, p)) };
function deadMole(F, p) { F.part((L, T) => { ball(L, T([0, -6]), 11, 6, MOLE, { flat: 0.2 }); for (const s of [-1, 1]) shovel(L, T([s * 8 + 2, -12 - (p.kick || 0)]), s > 0 ? 0 : -0.2, 0); ball(L, T([12, -5]), 2, 1.8, P.pink); }); }
mole.anims = {
  idle: { loop: true, frames: [[8, {}], [5, { up: 10, jaw: 0 }], [5, { up: 14, jaw: 1 }], [5, { up: 10 }], [12, { up: -4 }]] },
  walk: { loop: true, frames: [[5, { hn: [14, 3], hf: [8, 7], by: 8.6 }], [5, { hn: [12, 7], hf: [12, 4], by: 8 }], [5, { hn: [9, 7], hf: [13, 7], by: 7.6 }], [5, { hn: [11, 5], hf: [10, 7], by: 8 }]], speed: 0.5 },
  // down into the earth: it digs, soil flying back, and sinks out of sight
  dig: { loop: false, frames: [[5, { up: -20, dig: 1, hn: [14, 9], hf: [12, 9], soil: 0.4 }], [5, { up: -30, dig: 1, by: 4, hn: [12, 10], hf: [10, 10], soil: 1 }], [5, { mound: 1, sh: 0 }], [5, { mound: 0.5 }]] },
  tunnel: { loop: true, frames: [[5, { mound: 0.3, sh: 0 }], [5, { mound: 0.4, sh: 1 }], [5, { mound: 0.3, sh: 2 }], [5, { mound: 0.4, sh: 1 }]] },
  // under him: the earth shivers and heaves (the warning), then it bursts up claws first
  attack: { loop: false, hit: 3, frames: [[5, { mound: 0.6, sh: -1 }], [5, { mound: 0.7, sh: 1 }], [5, { mound: 0.9, sh: -1, claws: 0.3 }], [4, { mound: 1.4, claws: 1 }], [5, { by: 18, up: 60, jaw: 1, dig: 1, hn: [6, 30], hf: [3, 28], soil: 1 }], [5, { by: 12, up: 40, jaw: 1, hn: [10, 20], hf: [8, 18], soil: 0.6 }], [6, { by: 8, up: 0 }]] },
  hurt: { loop: false, frames: [[3, { up: 20, jaw: 1, eye: 0, hn: [8, 14], hf: [6, 12] }], [6, { up: 4 }]] },
  death: { loop: false, frames: [[3, { up: 30, jaw: 1, eye: 0, hn: [6, 18], hf: [4, 16] }], [4, { belly: 1, kick: 2 }], [40, { belly: 1 }], [5, { belly: 1, fade: 0.35 }], [5, { belly: 1, fade: 0.65 }], [5, { belly: 1, fade: 0.88 }]] },
};

// ------------------------------------------------------------------------------------------------ the rat king
// a knot of rats whose tails grew together: a heaving mass of backs and heads facing every way, a bone crown on the
// biggest, the tails braided in the middle. Pose: heave (swell), roll (which rats are up), crown, open (mouths), spill
function drawRatKing(F, p) {
  const R = P.rat, h = p.heave || 0, r = p.roll || 0, c = [0, -9 - h * 1.5];
  const rats = [[-120, 7, 0], [-60, 8, 1], [0, 8.6, 2], [60, 8, 3], [120, 7, 4], [-160, 6, 5], [170, 6, 6]];
  F.part((L, T) => { // tails knotted at the hub
    for (let i = 0; i < 6; i++) { const a = i * 60 + r * 20, q0 = T(c), q1 = add(q0, dv(a), 5), q2 = add(q1, dv(a + 70), 5); tube(L, [q0, q1, q2], [1.8, 1.4, 0.8], P.pink, { bias: -0.1 }); }
  });
  F.part((L, T) => { // the backs heaped round the hub
    for (const [a0, d, i] of rats) { const a = a0 + Math.sin(r * 6.28 + i) * 10, q = add(T(c), dv(180 + a), d * 0.55 + h); ball(L, q, 5.6 + (i === 2 ? 1 : 0) + h * 0.5, 4.4 + h * 0.4, R, { pat: (x, y, u, v) => (v < -0.4 ? 1 : 0) }); }
  }, { sep: R[0] });
  F.part((L, T) => { // the heads looking out, mouths open in turn
    for (const [a0, d, i] of rats) { const a = a0 + Math.sin(r * 6.28 + i) * 10, q = add(T(c), dv(180 + a), d * 1.1 + h * 1.4), fw = dv(180 + a);
      const k = { fur: R, eye: [P.ember[3], P.ember[5]], dh: { r: 2.4, ml: 3, mw: 2.4, earL: 2, earW: 1.4, earA: -40, earIn: P.pink, gape: 30, nose: P.pink[3], whisk: 0 } };
      dogHead(L, q, { hd: 90 - (180 + a) + 90 - 90 + (fw[0] < 0 ? 0 : 0), jaw: ((i + Math.round(r * 7)) % 3 === 0 ? p.open || 0.2 : 0), eye: 1, ear: 0 }, k); }
  }, { sep: R[0] });
  if (p.crown !== 0) F.part((L, T) => { const q = add(T(c), [1, -10 - h * 2]); for (let i = -2; i <= 2; i++) { const b = add(q, [i * 2, 0]); line(L, b, add(b, [i * 0.4, -2 - (i & 1) * 1.5]), P.tusk[2]); L.px(Math.round(b[0] + i * 0.4), Math.round(b[1]) - 3 - (i & 1), P.tusk[3]); } L.rect(Math.round(q[0]) - 4, Math.round(q[1]), 9, 1, P.tusk[1]); });
  if (p.spill) F.part((L, T) => { for (let i = 0; i < 5; i++) { const q = T([(i - 2) * 6 * p.spill, -3]); ball(L, q, 3, 2.4, R, { bias: -0.05 }); L.px(Math.round(q[0]) + 2, Math.round(q[1]) - 1, P.ember[3]); } });
}
const ratking = { size: [72, 64, 36, 50], base: { heave: 0, roll: 0, open: 0.2, crown: 1 }, draw: (F, p) => drawRatKing(F, p) };
ratking.anims = {
  idle: { loop: true, frames: cycle(6, 6, (t) => ({ roll: t, heave: Math.sin(t * 6.28) * 0.4, open: 0.4 })) },
  walk: { loop: true, frames: cycle(6, 4, (t) => ({ roll: t * 1.4, heave: Math.abs(Math.sin(t * 6.28)) * 0.8 })), speed: 0.45 },
  // the mass swells and heaves, every mouth opens, and it spits out one of its own
  attack: { loop: false, hit: 4, frames: [[6, { heave: 1, roll: 0.1, open: 0.6 }], [5, { heave: 1.8, roll: 0.15, open: 1 }], [5, { heave: 2.2, roll: 0.2, open: 1 }], [3, { heave: 2.4, roll: 0.22, open: 1 }], [4, { heave: -0.4, roll: 0.3, open: 1 }], [10, { heave: 0, roll: 0.34, open: 0.3 }]] },
  hurt: { loop: false, frames: [[3, { heave: -0.8, roll: 0.5, open: 1 }], [6, { heave: 0.3, roll: 0.6, open: 0.6 }]] },
  // the knot tears apart and dead rats spill everywhere
  death: { loop: false, frames: [[4, { heave: 2.4, open: 1 }], [4, { heave: 1, open: 1, crown: 0, spill: 0.5 }], [5, { heave: -1, open: 1, crown: 0, spill: 1, fade: 0.2 }], [30, { heave: -1.5, open: 0.4, crown: 0, spill: 1.2, fade: 0.4 }], [5, { heave: -1.5, crown: 0, spill: 1.2, fade: 0.65 }], [5, { heave: -1.5, crown: 0, spill: 1.2, fade: 0.88 }]] },
};

// ------------------------------------------------------------------------------------------------ the cage ape
// a knuckle-walking ape, grey-black, long-armed and short-legged, bald face and hands; it hurls what it finds and
// leaps to bring both fists down. Pose: hip [x, y], lean (torso from upright, + forward), hn / hf (hand targets),
// fn / ff (feet), head (nod), jaw, eye, rock (a held stone in the near hand)
function drawApe(F, p) {
  const z = 1.45, R = P.ape, S = P.apeSkin, Z = (q) => [q[0] * z, q[1] * z], H = Z(p.hip), up = dv(180 - p.lean), fw = perp(up), C0 = add(H, up, 13 * z), sh = add(C0, up, -1 * z), hd = add(add(C0, up, 5.4 * z), fw, 3.5 * z);
  const arm = (tgt, far) => (L, T) => { const [a, b, c] = leg2(add(sh, fw, (far ? -1.5 : 1) * z), Z(tgt), 9 * z, 10 * z, 1); tube(L, [T(a), T(b), T(c)], [5.6 * z, 4.4 * z, 3.8 * z], R, { bias: far ? -0.22 : 0.02 }); const hq = T(c); ball(L, hq, 2.6 * z, 2.2 * z, S, { bias: far ? -0.2 : 0 }); for (let i = 0; i < 3; i++) L.px(Math.round(hq[0]) + i * 2 - 1, Math.round(hq[1] + 2.2 * z) - 1, S[far ? 0 : 1]); if (!far && p.rock) ball(L, add(hq, [1, -3.4]), 4.4, 3.8, ENV.stone.slice(2), { bias: 0.1 }); };
  const legf = (tgt, far) => (L, T) => { const [a, b, c] = leg2(add(H, fw, (far ? -1 : 1) * z), Z(tgt), 7 * z, 7 * z, -1); tube(L, [T(a), T(b), T(c)], [6 * z, 4.6 * z, 3.8 * z], R, { bias: far ? -0.22 : 0 }); const q = T(c); L.rect(Math.round(q[0]) - 3, Math.round(q[1]) - 2, 7, 3, S[far ? 1 : 2]); L.rect(Math.round(q[0]) - 3, Math.round(q[1]), 7, 1, S[0]); };
  F.part(arm(p.hf, true)); F.part(legf(p.ff, true), { sep: R[0] });
  F.part((L, T) => { tube(L, [T(H), T(mid(H, C0)), T(add(C0, up, 2 * z))], [10 * z, 11.4 * z, 13.6 * z], R, { pat: (s0, u, x, y) => (s0 > 0.3 && u > 6 * z ? 1 : ((x + y * 2) % 7 === 0 ? -1 : 0)) }); ball(L, T(add(add(H, up, 6 * z), fw, 3.4 * z)), 4.4 * z, 5 * z, S, { bias: -0.08, pat: (x, y) => (y % 3 === 0 ? -1 : 0) }); }, { sep: R[0] });
  F.part(legf(p.fn, false), { sep: R[0] });
  F.part((L, T) => { // head: a heavy brow and crest, a bare grey face, a jutting jaw
    const h = T(hd), nod = p.head || 0, f = dv(90 + nod), u = dv(180 + nod);
    ball(L, add(add(h, u, 2.4 * z), f, -1.2 * z), 5.6 * z, 5.4 * z, R, { pat: (x, y, uu, v) => (v < -0.4 ? 1 : 0) });
    ball(L, add(add(h, f, 2.4 * z), u, -0.6 * z), 4 * z, 4.2 * z, S, { bias: 0.02 });
    tube(L, [add(add(h, f, 0.6 * z), u, 2.4 * z), add(add(h, f, 5.4 * z), u, 1.8 * z)], [2.6, 2.2], R, { bias: -0.05 });   // the brow ridge
    const e = add(add(h, f, 3.6 * z), u, 0.8 * z); L.px(Math.round(e[0]), Math.round(e[1]), (p.eye ?? 1) ? P.ember[3] : S[0]); L.px(Math.round(e[0]) - 1, Math.round(e[1]), (p.eye ?? 1) ? P.ember[1] : S[0]);
    const n = add(add(h, f, 5.2 * z), u, -0.6 * z); L.px(Math.round(n[0]), Math.round(n[1]), S[0]);
    const j = p.jaw || 0, m = add(add(h, f, 4.4 * z), u, -3 * z), mh = 1 + Math.round(j * 3);
    L.rect(Math.round(m[0]) - 2, Math.round(m[1]), 4, mh, j > 0.3 ? VOID : S[0]); if (j > 0.3) { L.px(Math.round(m[0]) - 2, Math.round(m[1]), TOOTH); L.px(Math.round(m[0]) + 1, Math.round(m[1]), TOOTH); L.px(Math.round(m[0]) + 1, Math.round(m[1]) + mh - 1, TOOTH); }
  }, { sep: R[0] });
  F.part(arm(p.hn, false), { sep: R[0] });
  if (p.dust) F.part((L, T) => { for (let i = -3; i <= 3; i++) { if (!i) continue; const q = T(Z([20 + i * 5 * p.dust, -1.6 - Math.abs(i) * 0.8])); ball(L, q, 3.2, 2.4, ENV.earth, { bias: 0.35 }); } });
}
const ape = { size: [150, 140, 75, 116], base: { hip: [-2, -14], lean: 46, hn: [14, -0.5], hf: [10, -0.5], fn: [2, -0.5], ff: [-3, -0.5], head: 10, jaw: 0, eye: 1, rock: 0 } };
ape.draw = (F, p) => (p.lie ? apeDead(F, p) : drawApe(F, p));
function apeDead(F, p) { const z = 1.45, l = p.lift || 0; F.part((L, T) => { for (const [a, b] of [[[-12, -6], [-24, -2]], [[2, -8], [-6, -1]]]) tube(L, [T([a[0] * z, a[1] * z - l]), T([b[0] * z, b[1] * z])], [5 * z, 3.6 * z], P.ape, { bias: -0.2 }); tube(L, [T([-16 * z, -5 * z - l]), T([0, -6 * z - l]), T([10 * z, -5 * z - l])], [9 * z, 11 * z, 10 * z], P.ape); for (const [a, b] of [[[6, -8], [18, -2]], [[-14, -6], [-22, -1]]]) tube(L, [T([a[0] * z, a[1] * z - l]), T([b[0] * z, b[1] * z])], [4.6 * z, 3.6 * z], P.ape, { bias: -0.05 }); ball(L, T([14 * z, -5 * z - l]), 5 * z, 4.6 * z, P.ape); ball(L, T([16.4 * z, -4 * z - l]), 3 * z, 3 * z, P.apeSkin); }); }
const knuckle = (t) => { const a = Math.sin(t * 6.28); return { hip: [-2, -14 - Math.abs(a) * 1.4], lean: 46 + a * 4, hn: [14 + a * 6, -0.5 - Math.max(0, a) * 4], hf: [12 - a * 6, -0.5 - Math.max(0, -a) * 4], fn: [2 - a * 5, -0.5 - Math.max(0, -a) * 3], ff: [-2 + a * 5, -0.5 - Math.max(0, a) * 3], head: 10 }; };
ape.anims = {
  idle: { loop: true, frames: [[12, {}], [8, { lean: 40, head: -6, hn: [12, -8] }], [6, { lean: 40, head: -10, hn: [10, -16], jaw: 0.4 }], [8, { lean: 42, head: 0, hn: [13, -6] }], [10, { lean: 48, hip: [-2, -13] }]] },
  walk: { loop: true, frames: cycle(6, 5, knuckle), speed: 0.6 },
  // it scoops a stone off the floor, rears back with it overhead, and hurls it
  attack: { loop: false, hit: 4, frames: [[6, { lean: 70, hip: [0, -12], hn: [16, 0], head: 20 }], [5, { lean: 60, hip: [0, -12], hn: [14, -2], rock: 1, head: 14 }], [6, { lean: 10, hip: [-3, -15], hn: [-12, -34], hf: [8, -12], rock: 1, head: -10, jaw: 1 }], [6, { lean: 4, hip: [-4, -15], hn: [-14, -36], hf: [8, -14], rock: 1, head: -14, jaw: 1 }], [3, { lean: 40, hip: [2, -15], hn: [24, -22], hf: [4, -8], rock: 0, head: 6, jaw: 1 }], [10, { lean: 50, hip: [2, -14], hn: [20, -4], hf: [10, -2], head: 10 }]] },
  // the leap and the double hammer of both fists
  slam: { loop: false, hit: 3, frames: [[6, { lean: 60, hip: [-2, -10], hn: [10, 0], hf: [8, 0], fn: [2, -0.5], ff: [-2, -0.5], head: 20 }], [5, { lean: 6, hip: [0, -24], hn: [4, -46], hf: [0, -46], fn: [0, -10], ff: [-4, -8], head: -16, jaw: 1 }], [5, { lean: 2, hip: [2, -26], hn: [2, -48], hf: [-2, -48], fn: [2, -14], ff: [-2, -12], head: -20, jaw: 1 }], [3, { lean: 70, hip: [4, -12], hn: [22, -0.5], hf: [20, -0.5], fn: [2, -0.5], ff: [-2, -0.5], head: 20, jaw: 1, dust: 1 }], [12, { lean: 66, hip: [4, -11], hn: [22, -0.5], hf: [20, -0.5], head: 18, dust: 1.6 }], [8, { lean: 50, hip: [2, -13], hn: [16, -0.5], hf: [12, -0.5] }]] },
  hurt: { loop: false, frames: [[3, { lean: 20, hip: [-4, -15], hn: [6, -20], head: -20, jaw: 1, eye: 0 }], [7, { lean: 40, hip: [-3, -14] }]] },
  death: { loop: false, frames: [[4, { lean: 0, hip: [-4, -15], hn: [-6, -30], hf: [-10, -28], head: -30, jaw: 1, eye: 0 }], [5, { lean: -40, hip: [-8, -10], hn: [-14, -12], hf: [-16, -10], head: -40, jaw: 1, eye: 0 }], [4, { lie: 1, lift: 2 }], [40, { lie: 1 }], [5, { lie: 1, fade: 0.35 }], [5, { lie: 1, fade: 0.65 }], [5, { lie: 1, fade: 0.88 }]] },
};

import * as DOGS from './_beast_dogs.mjs';
import * as BIG from './_beast_big.mjs';
export const KINDS = { rat, ratking, hound: DOGS.hound, wolf: DOGS.wolf, boar: BIG.boar, bear: BIG.bear, cat: BIG.cat, twinhound: DOGS.twin, ape, mole, mastiff: DOGS.mastiff, quillhog };

// ------------------------------------------------------------------------------------------------ missiles
function bakeShots(atlas, meta, preview) {
  // a quill in flight, sixteen headings: pale shaft, dark band, needle point
  bakeShot(atlas, meta, preview, 'quill', 16, 22, (L, i, T) => { const d = dv(90 - i * 22.5), c = T([0, 0]), a = add(c, d, -6), b = add(c, d, 6); tube(L, [a, b], [1.6, 0.8], QUILL, { bias: 0.1, pat: (s, u) => (u > 4 && u < 7 ? -3 : 0) }); });
  // the ape's thrown stone, tumbling (four turns, each drawn afresh)
  bakeShot(atlas, meta, preview, 'rock', 4, 16, (L, i, T) => { const c = T([0, 0]); ball(L, c, 3.4, 2.8, ENV.stone.slice(2), { bias: 0.05, pat: (x, y, u, v) => ((u * Math.cos(i * 0.8) + v * Math.sin(i * 0.8)) > 0.4 ? -1 : 0) }); L.px(Math.round(c[0]) + [1, 0, -1, 0][i], Math.round(c[1]) + [0, 1, 0, -1][i] - 1, ENV.stone[7]); });
  // a clod of earth the mole throws up as it breaks surface
  bakeShot(atlas, meta, preview, 'clod', 3, 12, (L, i, T) => { const c = T([0, 0]); ball(L, c, 2, 1.6 + (i & 1) * 0.4, ENV.earth, { bias: 0.3 }); });
}

// ------------------------------------------------------------------------------------------------ bake
export function bake() {
  const { atlas, meta, preview } = bakeKinds(KINDS, 'q_');
  bakeShots(atlas, meta, preview);
  bake.preview = preview;
  return { atlas, meta };
}

if (process.argv[1] && process.argv[1].endsWith('beasts.mjs')) {
  const out = process.env.OUT || '/tmp/claude-0/s/590596291414/scratchpad/foes_beasts/', only = process.argv[2];
  const { atlas, meta } = bake(), b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  for (const id of [...Object.keys(KINDS), 'shots']) if (!only || only === id) kindSheet(bake.preview, id, id, `${out}beasts_${id}.png`, +(process.env.SCALE || 3));
  if (process.argv[3]) zoom(bake.preview, only, process.argv[3].split(',').map((s) => s.split(':')).map(([a, i]) => [a, +i]), `${out}zoom.png`, 6);
  if (!only) familySheet(bake.preview, Object.keys(KINDS), `${out}beasts_family.png`, 3);
  for (const [k, A] of Object.entries(meta.kinds)) for (const [n, m] of Object.entries(A)) if (m.speed) console.log(k, n, 'speed', m.speed);
}

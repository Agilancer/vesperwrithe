// The stage a repainted company is built on (tools/art/foes/procession/redo/pNN.mjs): a frame in the foe's own space
// (feet on y = 0, x forward, facing right), the forge's sculpting on it, and what the pack reads back from a pose: the
// body box, the blow's slices, the muzzle, the points its cloth hangs from and its wicks burn at.
//
//   const st = stage(k, f);                  f: one key of a clip (timing.mjs: name, j, a, bob, load, fire, hurt, ...)
//   st.part((L) => { ... }, { sep })         a body part on its own layer, laid over what is there (sep: a separation
//                                            line in that tone on the shadow side); st.under(...) lays it behind
//   st.P(q)                                  world -> frame pixels (not rounded: joint() rounds a part's origin)
//   st.hit(a, b, r)                          the blow lies along a..b (world), r px about it; only live keys keep it
//   return st.done({ body, tip, anch, fl })  body [x, y, w, h] from the feet; tip: where a missile leaves; anch:
//                                            { name: [x, y] } cloth hoists; fl: [[x, y], ...] wicks
import { Frame, ikp, add, sub, dir, len, clipBelow, LIGHT } from '../../../rig.mjs';
import { Img, grid, clamp, lerp, hash } from '../../../px.mjs';
import * as forge from '../../../bosses/_forge.mjs';
import * as PAL from '../../../palette.mjs';

export { ikp, add, sub, dir, len, Img, grid, clamp, lerp, hash, LIGHT, PAL };
export const { joint, sculpt, trim, rivets, engrave, crack, drape, chain, blade, guard, grip, pommel, haft, smear, arc, rim, despeckle, crumble, lathe, mirrorT, angOf, tone, step, mid, inlay, hole, ON, INK } = forge;
export const R = Math.round, { sin, cos, PI, abs, min, max, floor, ceil, hypot } = Math;
export const at = ([x, y], u = 0, v = 0) => [x + u, y + v];
export const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
// a ramp one or more steps into shadow (the far limb of a pair, the inside of a mouth): the same colours, shifted down
export const dim = (Rp, n = 1) => Rp.map((_, i) => Rp[Math.max(0, i - n)]);
// ... and one lifted toward the light (a moonlit crest)
export const lift = (Rp, n = 1) => Rp.map((_, i) => Rp[Math.min(Rp.length - 1, i + n)]);
// piecewise-linear key track: keys [[t, v], ...] (v a number or an array), sampled at t
export function key(keys, t) {
  if (t <= keys[0][0]) return keys[0][1]; const last = keys[keys.length - 1]; if (t >= last[0]) return last[1];
  for (let i = 0; i + 1 < keys.length; i++) { const [t0, a] = keys[i], [t1, b] = keys[i + 1]; if (t >= t0 && t <= t1) { const u = (t - t0) / (t1 - t0 || 1); return Array.isArray(a) ? a.map((v, n) => v + (b[n] - v) * u) : a + (b - a) * u; } }
  return last[1];
}

export function stage(k, f, o = {}) {
  const large = k.elite, w = o.w ?? (large ? 492 : 320), h = o.h ?? (large ? 320 : 224);
  const frame = new Frame(w, h, o.ox ?? (large ? 222 : 140), o.oy ?? h - 16), P = (q) => frame.P(q), boxes = [];
  let tip = [0, -k.h * 0.62];
  // a face laid on a layer (its picture says it is one, ../../redo/_visage.mjs) is remembered, for done
  const see = (L) => { const b = L.blit.bind(L); L.blit = (g, x, y, q = {}) => { if (g.face) st.face = { g, x: R(x), y: R(y), flip: !!q.flip }; return b(g, x, y, q); }; return L; };
  const st = {
    frame, P, k, f, boxes,
    part(draw, opt = {}) { frame.part((L) => draw(see(L)), opt); return st; },
    under(draw) { frame.under((L) => draw(see(L))); return st; },
    // a tapered, muscled piece of limb from a to b (world): half-widths w0 -> w1, swelling by `belly` a third along
    limb(L, a, b, w0, w1, Rp, q = {}) {
      const A = P(a), B = P(b), n = Math.hypot(B[0] - A[0], B[1] - A[1]), J = joint(A, angOf(A, B), q.q ?? 3), bl = q.belly ?? 0.18, bs = q.at ?? 0.32;
      const prof = [[-(q.cap ?? 1), w0 * 0.72], [n * bs * 0.5, w0 * (1 + bl * 0.6)], [n * bs, w0 * (1 + bl)], [n * 0.72, lerp(w0, w1, 0.78)], [n + (q.cap ?? 1), w1 * 0.85]];
      return { J, n, mask: sculpt(L, J.pts(lathe(prof)), Rp, { bevel: q.bevel ?? Math.max(1.6, w0 * 0.75), base: q.base ?? 0.46, contrast: q.contrast ?? 0.5, dome: q.dome ?? 0.12, spec: q.spec, core: q.core, fn: q.fn }) };
    },
    // a closed form from world points
    form(L, pts, Rp, q = {}) { return sculpt(L, pts.map(P), Rp, { bevel: 3, ...q }); },
    // a hand-pixelled grid set down with its pivot (px in the grid) at a world point; flip mirrors it about the pivot
    stamp(L, g, pivot, q, flip = false) { const p = P(q); L.blit(g, R(p[0]) - (flip ? g.w - 1 - pivot[0] : pivot[0]), R(p[1]) - pivot[1], { flip }); },
    hit(a, b = a, r = 6) {
      tip = b; if (!f.live) return;
      const n = Math.min(9, Math.max(1, Math.ceil(Math.hypot(a[0] - b[0], a[1] - b[1]) / (r * 1.55))));
      for (let i = 0; i <= n; i++) { const [x, y] = mix(a, b, i / n), top = R(y - r), bottom = Math.min(0, R(y + r)); if (top < bottom) boxes.push([R(x - r), top, 2 * r, bottom - top]); }
    },
    aim(q) { tip = q; },
    // rim the moon along the top, clean orphans, outline; `keep` protects glows from the rim and the despeckle
    done({ body, anch, fl, keep, crumbleK, seed, spread, cell } = {}) {
      if (crumbleK > 0) frame.img = crumble(frame.img, crumbleK, frame.oy - 1, { seed: seed ?? 91 * k.n, cell: cell ?? 9, spread: spread ?? 26 });
      const own = [], hd = st.face; if (hd) for (let y = 0; y < hd.g.h; y++) for (let x = 0; x < hd.g.w; x++) { const c = hd.g.get(hd.flip ? hd.g.w - 1 - x : x, y), X = hd.x + x, Y = hd.y + y; if (c >>> 24 && frame.img.get(X, Y) === c) own.push([X, Y, c]); }   // a face's own pixels (its mouth, its ear) are not dirt
      despeckle(frame.img, { keep: keep ? (c) => keep(c) : undefined });
      rim(frame.img, { cap: 1, keep: (c) => c === INK || (keep && keep(c)) });
      for (const [x, y, c] of own) frame.img.px(x, y, c);
      frame.finish({}); clipBelow(frame.img, frame.oy);
      const b = body || [-k.w, -k.h, k.w * 2, k.h];
      return { F: frame, boxes, tip: tip.map(R), body: b.map(R), anch, fl };
    },
  };
  return st;
}

// The bench the castle's gins are built on (tools/art/packs/gins.mjs; src/gins.js runs them). Every machine is a relief, as the
// town and the engines of the Foundry are: plates, planks, rings and castings laid as surfaces with a height, lit by the one
// light from the upper right and brought onto the master ramps in hard steps (tools/art/town_light.mjs). What must be exact,
// a lit tread, a rivet, a row of teeth, is set by hand on top of that. One px of outline ink goes round what stands in the open.
import { Town, Img, E, ST, hash, clamp, lerp, vnoise } from '../town_light.mjs';
import { inPoly, disc, rect as quad } from '../woods_works.mjs';
import { INK, HERO, PHOBOS, ARMS, FOES_DEAD } from '../palette.mjs';
export { Img, E, ST, hash, clamp, lerp, vnoise, inPoly, disc, quad, INK, HERO, PHOBOS, ARMS, FOES_DEAD };
export const { sin, cos, abs, max, min, floor, ceil, round, sqrt, hypot, PI, atan2, sign } = Math;
export const TAU = 2 * PI, box = (x, y, r) => [x - r - 1, y - r - 1, x + r + 1, y + r + 1], mod = (a, n) => ((a % n) + n) % n;

// ---------------------------------------------------------------- the stuffs. b: the step a flat face stands on, amp: how far the light moves it
const V = [E.verdigris[0], E.verdigris[1], E.verdigris[2], HERO.verdigris[1], HERO.verdigris[2]];
export const RAMP = { oak: E.wood, iron: E.iron, brass: E.bronze, gilt: E.gold, stone: ST, green: V, steel: HERO.steel, red: E.carpet, rope: PHOBOS.rope, bone: FOES_DEAD.bone, flame: E.flame, hide: PHOBOS.leather };
const S = (R, b, amp, tex = 'none', rim) => ({ R, b, amp, tex, rim });
export const MT = {
  oak: S(E.wood, 2.5, 2.6, 'wood'), oakD: S(E.wood, 1.7, 2.2, 'wood'), oakL: S(E.wood, 3.2, 2.4, 'wood'), oakS: S(E.wood, 2.6, 2.8),
  iron: S(E.iron, 2.5, 3.2), ironD: S(E.iron, 1.6, 2.6), ironL: S(E.iron, 3.2, 3), brass: S(E.bronze, 3.5, 4), brassD: S(E.bronze, 2.3, 3.2), brassL: S(E.bronze, 4.4, 3.6),
  gilt: S(E.gold, 2.1, 3.1), giltD: S(E.gold, 1.4, 2.6), giltL: S(E.gold, 2.7, 3), stone: S(ST, 4.1, 3.6, 'cloth'), stoneD: S(ST, 2.9, 3.2, 'cloth'), stoneL: S(ST, 5, 3.4, 'cloth'),
  green: S(V, 1.9, 2.9), greenD: S(V, 1.2, 2.2), greenL: S(V, 2.6, 2.8), steel: S(HERO.steel, 2, 3.4), red: S(E.carpet, 2.1, 2.2), ebony: S(PHOBOS.black, 2, 3), hide: S(PHOBOS.leather, 2.4, 3), rope: S(PHOBOS.rope, 2.5, 3), bone: S(FOES_DEAD.bone, 2.6, 3), blued: S(E.iron, 2.8, 3.4), cut: S(ARMS.ash, 3, 1.8),
};
// what an area's gin is made of, piece by piece: its body, its fittings, its dark parts
export const KIT = {
  oak: { body: MT.oak, fit: MT.iron, low: MT.oakD, hi: MT.oakL, R: E.wood, F: E.iron }, iron: { body: MT.iron, fit: MT.ironL, low: MT.ironD, hi: MT.ironL, R: E.iron, F: E.iron }, brass: { body: MT.brass, fit: MT.iron, low: MT.brassD, hi: MT.brassL, R: E.bronze, F: E.iron },
  gilt: { body: MT.gilt, fit: MT.gilt, low: MT.giltD, hi: MT.giltL, R: E.gold, F: E.gold }, stone: { body: MT.stone, fit: MT.iron, low: MT.stoneD, hi: MT.stoneL, R: ST, F: E.iron }, green: { body: MT.green, fit: MT.brass, low: MT.greenD, hi: MT.greenL, R: V, F: E.bronze },
};
export const SKINS = Object.keys(KIT);

// one px of dark round what stands in the open. o.only(x, y): where it goes
export function line(I, c = INK, only) { const O = Img.from(I); for (let y = 0; y < I.h; y++) for (let x = 0; x < I.w; x++) if (!I.a(x, y) && (!only || only(x, y)) && (I.a(x - 1, y) || I.a(x + 1, y) || I.a(x, y - 1) || I.a(x, y + 1))) O.px(x, y, c); return O; }
// a picture w x h whose origin is (ox, oy): fn(K) builds it in its own px. o.line false: no outline; o.sd: which of its makers' hands
export function make(w, h, ox, oy, fn, o = {}) { const P = { W: w, H: h, FLY: h, back: new Img(w, h), lamps: o.lamps || [], moon: 1 }, K = new Town(P, 0, 0, w, h); K.sd = o.sd || 1; fn(K); K.put('back', o.tidy === false ? { tidy: false } : undefined); return { img: o.line === false ? P.back : line(P.back, INK, o.only), ox, oy }; }
// a flat drawing with no light on it, set px by px: fn(I)
export function flat(w, h, ox, oy, fn, o = {}) { const I = new Img(w, h); fn(I); return { img: o.line ? line(I, INK, o.only) : I, ox, oy }; }
export const after = (K, fn) => K.after.push(fn);

// ---------------------------------------------------------------- fittings
export const bar = (K, x, y, w, h, mt, z = 4, o = {}) => K.slab(quad(x, y, w, h), mt, { z, bev: o.bev ?? 1.4, h: o.h ?? 2, t: o.t, ...o });
export const knob = (K, x, y, r, mt, z = 8, o = {}) => K.slab(disc(x, y, r), mt, { box: box(x, y, r), z, bev: o.bev ?? r * 0.8, h: o.h ?? r, dome: o.dome, t: o.t });
// a ball, or a boss: round to its middle
export const ball = (K, x, y, r, mt, z = 8, o = {}) => K.field(box(x, y, r), disc(x, y, r, o.ry ?? r), (a, b) => z + r * (o.k ?? 1) * sqrt(max(0, 1 - ((a + 0.5 - x) / r) ** 2 - ((b + 0.5 - y) / (o.ry ?? r)) ** 2)), mt, { t: o.t });
// a tube between two points, or a rod: round across
export const rod = (K, x0, y0, x1, y1, w, mt, z = 4, o = {}) => K.timber(x0, y0, x1, y1, w, mt, { z, wob: 0, rough: 0, ...o });
// something turned on a lathe, standing: prof(v) its half width, v 0 at the top to 1
export const turned = (K, x, y0, y1, prof, mt, z = 4, o = {}) => { const h = y1 - y0, r = o.r ?? 40; return K.field([x - r, y0, x + r, y1], (a, b) => b >= y0 && b < y1 && abs(a + 0.5 - x) < prof((b + 0.5 - y0) / h), (a, b) => { const q = max(0.5, prof(clamp((b + 0.5 - y0) / h))); return z + q * (o.k ?? 1) * sqrt(max(0, 1 - ((a + 0.5 - x) / q) ** 2)); }, mt, { t: o.t }); };
// a flat ring seen face on, and a hoop seen at a slant (rx, ry)
export const ring = (K, x, y, r, w, mt, z = 6, o = {}) => K.field(box(x, y, r + 1), (a, b) => { const d = hypot(a + 0.5 - x, (b + 0.5 - y) * (r / (o.ry ?? r))); return d < r && d >= r - w; }, (a, b) => { const d = hypot(a + 0.5 - x, (b + 0.5 - y) * (r / (o.ry ?? r))); return z + (w / 2) * sqrt(max(0, 1 - ((d - r + w / 2) / (w / 2)) ** 2)); }, mt, { t: o.t });
// a rivet: two px by two, its lit corner to the light
export const rivet = (K, R, x, y, hi = R.length - 1) => after(K, (I) => { x = round(x); y = round(y); I.px(x, y, R[hi]); I.px(x + 1, y, R[hi]); I.px(x, y + 1, R[max(1, hi - 2)]); I.px(x + 1, y + 1, R[max(0, hi - 3)]); });
// the staple a chain's last link goes through, on the tread at x
export const staple = (K, x, y, mt, z = 12) => K.field([x - 4, y - 4, x + 4, y], (a, b) => { const d = hypot(a + 0.5 - x, (b + 0.5 - y) * 0.86); return b < y && d < 3 && d > 1.3; }, () => z, mt, {});

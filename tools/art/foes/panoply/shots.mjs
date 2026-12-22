// What the knights throw, painted by the hands that made the weapons they throw: a weapon drawn at each of n angles in the
// round (never a turned bitmap). draw(c, h, U, p) is the weapon's own painter; back: how far behind its middle it is held.
import { Forge } from './vol.mjs';
import { Ctx, INK, V3, PAL } from './body.mjs';
import { Img } from '../../px.mjs';
const { add } = V3;
export function flying(rig, draw, n, size, back, p = {}) {
  const out = [], s = rig.suit, k = rig.k; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, U = [Math.cos(a), Math.sin(a), 0], o = size >> 1, V = new Forge(size, size, o, o), g = { k, U, p: {}, armN: { hand: [0, 0, 0] } }, c = new Ctx(V, g, s, { ...p }); draw(c, add([0, 0, 0], U, -back * k), U, { ...p }); const R = V.resolve(0.5), im = R.img; im.outline(INK); out.push({ img: im, ox: o, oy: o }); }
  return out;
}

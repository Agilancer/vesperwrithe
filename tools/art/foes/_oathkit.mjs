// The Oathbound (atlas foe_oathbound): six more of the Iron Garrison's sworn armours, painted on the plate rig as the
// Vowblade and the Knellwarden are, each in its own metal, cloth and light. What they share is kept here: the pen they
// lay polygons with in a weapon's own frame, a swing with its fan, and the seal every frame passes through: the oath's
// tones turned to the kind's own light (the visor, the wisp that climbs out of the heap), anything off the ramps to ink.
import { O, add, perp, f, fanOf } from './_plate.mjs';
import { INK } from '../palette.mjs';

// polygons and lines in a frame laid along `axis` from q (x along, y across)
export function pen(layer, q, axis = [1, 0], cross = [0, 1]) {
  const at = (x, y) => add(add(q, axis, x), cross, y);
  const fill = (color, ...pts) => layer.poly(pts.map((a) => at(...a)), color);
  const line = (color, x, y, a, b) => layer.line(...at(x, y), ...at(a, b), color);
  return { fill, line, at };
}

// a blow: the pose it lands in, with the fan its point swept from the last one (dirn +1 over the top, -1 under)
export const swinger = (rig) => (d, from, to, dirn, hit, extra = {}, sweep = 1.75, r0 = 0.46) => {
  const smear = fanOf(rig.solve(to).armN.hand, rig.tipOf(from), rig.tipOf(to), dirn, sweep, r0);
  return f(d, { ...to, smear }, { hit, ...extra });
};

// the seal: oath tones become `light` (five tones, dim to blazing), and every pixel not on `ramps` becomes ink
export function sealed(kind, light, ramps) {
  const swap = new Map(O.map((c, i) => [c, light[i]]));
  const tones = new Set([0, INK, ...ramps.flat(), ...light]);
  return {
    ...kind,
    draw(p, o) {
      const frame = kind.draw(p, o), d = frame.img.d;
      for (let i = 0; i < d.length; i++) {
        let c = d[i];
        if (swap.has(c)) c = d[i] = swap.get(c);
        if (!tones.has(c)) d[i] = INK;
      }
      return frame;
    },
  };
}
export { perp };

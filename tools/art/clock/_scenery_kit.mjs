import { workshop } from './_parallax_kit.mjs';
export function prop(k, title, w, h, at, draw) {
  const mount = at === 'front' ? { at: 'floor', layer: 'front' } : { at };
  return {
    k,
    title,
    ...mount,
    paint() {
      const s = bench(k, w, h);
      draw(s);
      return s.finish();
    },
  };
}
export function bench(k, w, h) {
  const s = workshop(k, w, h),
    { turn, post, rod, box, ball, rim, pin, fire, each, line, rect, chain, E, B, I, G, O, S, D } = s;
  function tripod(x, y, d, r, m = O) {
    rod(x, y, x, y + d - 2, 4, m);
    for (const j of [-1, 1]) {
      rod(x, y, x + j * r, y + d, 4, m);
      box(x + j * r - 3, y + d - 4, 6, 5, I);
      rod(x, y + d * 0.69, x + j * r * 0.62, y + d * 0.62, 2, I);
    }
    box(x - 7, y - 3, 15, 8, B);
    pin(x, y);
  }
  function lantern(x, y, lit = false, m = I, g = G) {
    rim(x, y - 2, 4, m, 2);
    turn(x, y, m, [0, 3, 4, 8, 6, 8, 8, 6, 18, 6, 20, 8, 24, 5]);
    box(x - 5, y + 6, 11, 13, g, 1);
    if (lit) fire(x, y + 15);
    for (let d of [-1, 1]) line(x + d * 4, y + 6, x + d * 4, y + 19, m[3]);
    box(x - 6, y + 18, 13, 4, m);
  }
  function tub(x, y, r, h, m = O) {
    turn(x, y, m, [0, r, 3, r, h - 4, r - 3, h, r - 3]);
    box(x - r - 1, y, r * 2 + 3, 4, I);
    box(x - r + 1, y + h - 6, r * 2 - 1, 4, I);
    pin(x + 2, y + 2);
  }
  function bracket(x, y, d, m = I) {
    box(x - 3, y - 4, 7, d + 7, m);
    rod(x, y + d, x + d, y, 4, m);
    box(x - 4, y - 3, d + 10, 6, m);
    pin(x, y);
    pin(x, y + d);
  }
  return { ...s, tripod, lantern, tub, bracket };
}

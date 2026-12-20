import { atelier } from './_surfaces_kit.mjs';
// Supports stay within the end frames. The single is a complete wall block.
export function ledge(k, title, h, mode, draw) {
  const chain = mode === 'chain';
  return {
    k,
    title,
    h,
    chain,
    run(n) {
      const W = 16 * n,
        s = atelier(k, W, h),
        { img, each, box, pin, line, rod, turn, I, S, O, B, D } = s;
      const bays = (f) => each(n, (i) => f(16 * i, i));
      const ends = (f) => {
        if (n === 1) f(8, 1);
        else {
          f(4, 1);
          f(W - 5, -1);
        }
      };
      const beam = (y, d, m, t = 2) => box(0, y, W, d, m, t);
      const knee = (m, y, w = 4) =>
        ends((x, d) => {
          if (n === 1) {
            box(1, 4, 14, y - 3, m);
            box(3, 7, 10, y - 9, I);
            pin(7, y - 6);
            return;
          }
          if (n > 1) rod(x, y - 3, x + 9 * d, 4, w, m);
          box(x - 2, 4, 5, y - 3, m);
          pin(x, y - 2, I);
        });
      const consoleBlock = (m, j = 7) =>
        ends((x, d) => {
          let u = n === 1 ? 8 : x + d * 3;
          turn(u, j, m, [0, 6, 3, 6, 5, 4, h - j - 5, 3, h - j - 2, 3]);
          box(u - 4, h - 5, 9, 4, m);
          pin(u, j + 2);
        });
      draw({ ...s, bays, ends, beam, knee, consoleBlock });
      if (chain)
        for (let x of [3, W - 5]) {
          box(x - 1, 2, 4, 6, I);
          pin(x, 5);
        }
      const cap = s.N;
      for (let x = 0; x < W; x++) {
        img.px(x, 0, cap[4]);
        img.px(x, 1, cap[x % 16 === 0 ? 2 : 3]);
        img.px(x, 2, cap[0]);
      }
      img.outline(D[0]);
      return img;
    },
  };
}

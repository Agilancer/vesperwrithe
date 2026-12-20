import { ENV as palette } from '../palette.mjs';
import { studio } from '../observatory/_surfaces_kit.mjs';
import { Img } from '../px.mjs';
export function atelier(k, W, T, wrap = 0) {
  const s = studio(k, W, T, wrap, palette.iron[0]);
  const {
    img,
    E,
    Z,
    H,
    S,
    I,
    O,
    D,
    B,
    F,
    G,
    Y,
    C,
    V,
    P,
    R,
    N,
    A,
    tau,
    sin,
    cos,
    abs,
    max,
    min,
    round,
    floor,
    hypot,
    hash,
    vnoise,
    tint,
    each,
    dice,
    px,
    rect,
    line,
    path,
    poly,
    box,
    pin,
    disc,
    ball,
    rim,
    rod,
    turn,
    post,
    masonry,
    chain,
    fire,
    bell,
    wheel,
    stand,
  } = s;
  const U = [I[0], G[0], G[1], G[2], I[4], G[4]],
    M = [D[0], C[1], C[2], C[3], C[4], E.wax[0], E.moon[0]];
  function gear(x, y, r, m = B, phase = 0, n = 6) {
    let teeth = max(8, round(r * 0.94)),
      w = max(3, round(r * 0.14));
    each(teeth, (i) => {
      let a = ((i + phase) * tau) / teeth,
        dx = cos(a),
        dy = sin(a);
      rod(x + (r - 4) * dx, y + (r - 4) * dy, x + (r + 1) * dx, y + (r + 1) * dy, 4, m, dx - dy > 0.4 ? 3 : 2);
    });
    each(n, (i) => {
      let a = (i * tau) / n + 0.16,
        u = cos(a),
        v = sin(a);
      rod(x, y, x + (r - 3) * u, y + (r - 3) * v, w, m);
      if (r > 22) pin(x + (r - 5) * u, y + (r - 5) * v, m);
    });
    rim(x, y, r - 1, m, w + 1);
    ball(x, y, max(3, round(r * 0.22)), m);
    pin(x, y, I);
  }
  function plate(x, y, w, h, m = U) {
    box(x, y, w, h, m);
    each(4, (i) => pin(x + 4 + (i % 2) * (w - 10), y + 4 + floor(i / 2) * (h - 9), I));
  }
  function walnut(x, y, w, h) {
    box(x, y, w, h, O, 2);
    box(x + 3, y + 4, w - 6, h - 8, E.bark, 2);
    box(x + 5, y + 6, w - 10, h - 12, O, 1);
    line(x + 6, y + h - 7, x + w - 6, y + h - 7, O[3]);
  }
  function lock(x, y) {
    turn(x, y, B, [0, 3, 4, 6, 9, 4, 14, 6, 16, 3]);
    disc(x, y + 6, 2, D[0]);
    line(x, y + 6, x, y + 12, D[0]);
  }
  function numerals(x, y, h, num, rev = false, m = D[0], a = 0) {
    let glyph = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'][num % 12],
      w = h * 0.48,
      d = rev ? -1 : 1;
    function stroke(i, j, u, v) {
      let t = i * cos(a) - j * sin(a),
        q = i * sin(a) + j * cos(a);
      line(x + t, y + q, x + u * cos(a) - v * sin(a), y + u * sin(a) + v * cos(a), m);
      if (h >= 12) line(x + t + 1, y + q, x + u * cos(a) - v * sin(a) + 1, y + u * sin(a) + v * cos(a), m);
    }
    [...glyph].forEach((c, i) => {
      let u = d * (i - (glyph.length - 1) / 2) * w,
        l = h / 2,
        z = w * 0.39;
      if (c === 'I') {
        stroke(u, -l, u, l);
        stroke(u - z, -l, u + z, -l);
        stroke(u - z, l, u + z, l);
      } else {
        stroke(u - z, -l, c === 'V' ? u : u + z, l);
        stroke(u + z, -l, c === 'V' ? u : u - z, l);
      }
    });
  }
  function dial(x, y, r, rev = true) {
    const b = round(r * 0.69),
      m = round(r * 0.84);
    disc(x, y, r, (i, j) => {
      let d = hypot(i, j),
        q = round(2.6 + (0.73 * (i - j)) / r + 0.5 * sin(i * 0.15 + j * 0.08));
      return tint(M, d < b ? q - 2 : q);
    });
    each(12, (i) => {
      let a = ((rev ? -1 : 1) * i * tau) / 12;
      rod(x, y, x + r * sin(a + 0.262), y - r * cos(a + 0.262), max(2, round(r / 28)), I, 1);
      if (r >= 37) numerals(x + m * sin(a), y - m * cos(a), round(r * 0.147), i, rev, D[0], a);
      else rod(x + m * sin(a), y - m * cos(a), x + b * sin(a), y - b * cos(a), 2, B);
    });
    rim(x, y, r, I, max(3, round(r * 0.05)));
    rim(x, y, b, B, 3);
    each(60, (i) => {
      let a = (i * tau) / 60;
      line(
        x + (b - 3) * sin(a),
        y + (b - 3) * cos(a),
        x + (b - (i % 5 ? 4 : 7)) * sin(a),
        y + (b - (i % 5 ? 4 : 7)) * cos(a),
        B[3],
      );
    });
    rod(x - r * 0.24, y + r * 0.24, x + r * 0.45, y - r * 0.47, max(3, r / 16), U, 3);
    rod(x, y, x - r * 0.39, y - r * 0.15, max(3, r / 12), B);
    ball(x, y, round(r * 0.16), B);
    pin(x, y);
  }
  function oil(x, y, h) {
    each(5, (i) => {
      let v = dice(round(h * 0.3), h);
      rect(x - 6 + i * 3, y, 3, v, D[1]);
      line(x - 6 + i * 3, y, x - 6 + i * 3, y + v * 0.6, U[2]);
    });
  }
  function shaft(x, y, w) {
    rod(x, y, x + w, y, 7, I);
    for (let f of [0.13, 0.8]) {
      let u = x + w * f;
      box(u - 5, y - 25, 11, 33, I);
      pin(u, y + 2, B);
      box(u - 10, y - 28, 21, 6, O);
      turn(u + 18, y - 14, B, [0, 7, 3, 7, 5, 5, 22, 5, 24, 7, 28, 7]);
      line(u + 17, y - 12, u + 17, y + 13, I[1]);
    }
  }
  function louvre(x, y, w, h) {
    box(x, y, w, h, O);
    for (let i = 4; i < h - 6; i += 9) {
      box(x + 3, y + i, w - 6, 6, O, 2);
      line(x + 4, y + i + 6, x + w - 6, y + i + 6, M[2]);
    }
  }
  function fret(x, y, w, h) {
    for (let i = 8; i < w; i += 16) {
      rim(x + i, y + 8, 7, B, 3);
      rod(x + i - 5, y + 12, x + i + 4, y + h - 2, 3, B);
      rod(x + i + 5, y + 12, x + i - 4, y + h - 2, 3, B);
    }
    box(x, y, w, 3, B);
    box(x, y + h - 3, w, 3, B);
  }
  function weight(x, y, w, h) {
    turn(x, y, S, [0, 3, 4, 3, 8, w / 2 - 4, 12, w / 2, h - 6, w / 2, h, w / 2 - 5]);
    box(x - w / 2, y + 10, w, 5, I);
    box(x - w / 2, y + h - 10, w, 5, I);
    box(x - 3, y + 3, 7, h - 5, I);
    pin(x, y + 12);
  }
  function escape(x, y, r) {
    if (r > 35) {
      plate(x - 12, y - r - 22, 25, 21, I);
      rod(x, y - r - 13, x - 16, y - 13, 5, B);
      rod(x - 16, y - 13, x, y + 4, 4, B);
    }
    gear(x, y, r, B, 0, 5);
    for (let d of [-1, 1]) {
      rod(x, y - r - 13, x + d * r * 0.81, y - r * 0.78, 6, U);
      rod(x + d * r * 0.81, y - r * 0.78, x + d * r * 0.76, y - r * 0.58, 5, I);
    }
    ball(x, y - r - 13, 6, B);
    pin(x, y - r - 13);
  }
  return { ...s, U, M, gear, plate, walnut, lock, numerals, dial, oil, shaft, louvre, fret, weight, escape };
}
// The walking bevel crosses the cut, a wrapped lip over a recessed joint.
export function surface(k, title, W, kind, draw) {
  return {
    k,
    title,
    kind,
    paint() {
      const s = atelier(k, W, W, 2),
        { img, rect, box, dice, each, tint, I, D, S } = s;
      img.clear(D[1]);
      draw(s);
      if (kind === 'floor') {
        const r = s.S;
        for (let x = 0; x < W; x++) {
          let worn = s.hash(x >> 3, 1, k.length) > 0.75;
          img.px(x, W - 1, r[worn ? 3 : 4]);
          img.px(x, 0, r[worn ? 3 : 4]);
          img.px(x, 1, r[worn ? 2 : 3]);
          img.px(x, 2, r[0]);
        }
      }
      return new Img(W, W).tile(img, 0, 0, W, W, 7, kind === 'floor' ? 0 : 4);
    },
  };
}

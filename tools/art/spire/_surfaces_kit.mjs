import { ENV as palette } from '../palette.mjs';
import { studio } from '../observatory/_surfaces_kit.mjs';
import { Img } from '../px.mjs';
export function atelier(k, W, T, wrap = 0) {
  const s = studio(k, W, T, wrap, palette.deep[0]);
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
  const Q = [D[0], P[0], P[1], P[2], P[3], Z.bone[1]],
    J = [D[0], D[1], H.iron[1], H.iron[2], H.iron[3], H.iron[4]],
    L = [D[0], V[0], V[1], V[2], V[3], P[4]],
    K = [D[0], R[0], R[1], R[2], R[3], R[4]];
  function speck(x, y, w, h) {
    each(floor((w * h) / 190), () => {
      let a = x + dice(2, w - 4),
        b = y + dice(1, h - 3);
      px(a, b, Z.bone[1]);
      px(a + 1, b + 1, P[3]);
      px(a - 2, b + 1, Z.rot[1]);
      if (dice(0, 3) === 0) px(a + 2, b, Z.bone[2]);
    });
  }
  function slab(x, y, w, h, t = 3) {
    box(x, y, w, h, Q, t);
    speck(x, y, w, h);
  }
  function rock() {
    masonry(0, 0, W, T, Q, 2, 34);
    speck(0, 0, W, T);
    each(T, (j) => {
      let x = round(W * 0.68 - j * 0.45);
      if (j % 8 > 0 && j % 8 < 6 && vnoise(3, j / 22) > 0.43) {
        line(x, j, x + dice(1, 7), j, Q[3]);
        px(x + 11, j, P[3]);
      }
    });
  }
  function vein(x, y, n, r = E.blood) {
    each(n, (i) => {
      let u = x + dice(-7, 6),
        v = y + dice(3, 10);
      line(x, y, u, v, r[1]);
      if (i % 3 === 1) {
        path(r[1], u, v, u + 8, v - 5, u + 16, v - 4, u + 24, v - 10);
        line(x + 1, y, u + 1, v, r[2]);
      }
      x = u;
      y = v;
    });
  }
  function thorn(x, y, u, v, m = I, w = 3) {
    let len = hypot(u - x, v - y),
      a = (u - x) / len,
      b = (v - y) / len;
    rod(x, y, u, v, w, m);
    for (let i = 6, d = 1; i < len - 2; i += 8, d *= -1) {
      let h = x + a * i,
        j = y + b * i;
      poly(m[2], h, j, h + 5 * a, j + 5 * b, h - 3 * a - 7 * b * d, j - 3 * b + 7 * a * d);
      line(h + 4 * a, j + 4 * b, h - 3 * a - 7 * b * d, j - 3 * b + 7 * a * d, m[d === 1 ? 3 : 4]);
    }
  }
  function horns(x, y, r, m = K) {
    for (let d of [-1, 1]) {
      const u = (t) => x + d * r * t;
      poly(
        m[3],
        x,
        y + r * 0.73,
        u(0.83),
        y + 0.16 * r,
        u(0.95),
        y - 0.46 * r,
        u(0.53),
        y - r,
        u(0.66),
        y - 0.41 * r,
        u(0.28),
        y - 0.08 * r,
        u(0.31),
        y - 0.51 * r,
        x,
        y + 0.11 * r,
      );
      path(m[4], x, y + r * 0.7, u(0.8), y + r * 0.13, u(0.93), y - r * 0.43, u(0.54), y - r);
      path(m[1], x, y + r * 0.46, u(0.6), y, u(0.71), y - r * 0.34);
    }
    ball(x, y + r * 0.73, max(1, round(r / 7)), m);
  }
  function boss(x, y, r) {
    ball(x, y, r, J);
    rim(x, y, r, I, max(2, round(r * 0.18)));
    horns(x, y, round(r * 0.73));
  }
  function bat(x, y, d, w, m = J) {
    // Three scalloped membrane bays hung on four fingers.
    let z = w / 50,
      u = (t) => x + d * t * z,
      v = (t) => y + t * z;
    poly(
      m[2],
      x,
      y,
      u(16),
      v(-17),
      u(39),
      v(-21),
      u(50),
      v(-26),
      u(46),
      v(-13),
      u(50),
      v(3),
      u(41),
      v(-2),
      u(34),
      v(-1),
      u(29),
      v(9),
      u(22),
      v(4),
      u(16),
      v(6),
      u(12),
      v(15),
      u(8),
      v(10),
      x,
      v(9),
    );
    for (let [a, b] of [
      [0, 8],
      [12, 14],
      [29, 9],
      [49, 2],
      [50, -26],
    ]) {
      rod(u(17), v(-17), u(a), v(b), max(2, round(z * 2)), m, 3);
    }
    rod(x, y, u(17), v(-17), max(3, round(z * 4)), m, 3);
    poly(m[4], u(14), v(-14), u(20), v(-17), u(17), v(-24));
    ball(u(17), v(-17), max(1, round(3 * z)), m);
  }
  function grotesque(x, y, r) {
    for (let d of [-1, 1]) {
      bat(x, y, d, 1.44 * r);
      poly(J[3], x, y, x + d * r, y - r, x + d * r * 0.62, y + r * 0.28);
    }
    turn(x, y - round(r * 0.5), J, [0, r * 0.46, round(r * 0.27), r * 0.8, r, r * 0.5, round(r * 1.55), r * 0.39]);
    for (let d of [-1, 1]) {
      rod(x + d * 2, y + 1, x + d * 0.72 * r, y - 0.3 * r, 3, J, 3);
      px(x + d * 3, y + 3, R[2]);
    }
    box(x - r * 0.46, y + 0.48 * r, round(0.92 * r), round(0.45 * r), J, 1);
    line(x - r * 0.31, y + 0.7 * r, x + r * 0.31, y + 0.7 * r, D[0]);
  }
  function lancet(x, y, r, h, m = I, g = L) {
    let a = round(1.6 * r),
      b = max(3, round(r * 0.16));
    each(h, (j) => {
      let q = j < a ? round(r * (1 - (1 - j / a) ** 1.55)) : r;
      if (g)
        for (let i = -q; i <= q; i++)
          px(
            x + i,
            y + j,
            tint(g, 1.7 + 0.47 * sin(0.15 * i) + 0.38 * cos(j * 0.07) + (abs(i + j * 0.48 - r * 0.78) < 4 ? 0.9 : 0)),
          );
      for (let d of [-1, 1]) line(x + d * q, y + j, x + d * (q + b), y + j, m[2]);
    });
    for (let d of [-1, 1]) {
      each(a, (j) => {
        let u = x + d * round(r * (1 - (1 - j / a) ** 1.55));
        px(u, y + j, m[d === 1 ? 1 : 4]);
        px(u + d * b, y + j, m[d === 1 ? 4 : 0]);
      });
      box(x + d * r - (d < 0 ? b : 0), y + a, b + 1, h - a, m);
      box(x + d * r - b, y + a, 2 * b + 1, 5, m, 3);
    }
    box(x - r - b - 2, y + h - 4, r * 2 + 2 * b + 5, 6, m);
  }
  function crest(x, y, w, m = I) {
    for (let i = 0; i < w; i += 24) {
      let a = x + i;
      rim(a + 12, y + 11, 10, m, 3);
      thorn(a, y + 24, a + 23, y + 3, m);
      thorn(a, y + 4, a + 22, y + 24, m);
    }
    box(x, y + 23, w, 4, m);
  }
  function folds(x, y, w, h) {
    rect(x, y, w, h, (i, j) =>
      tint(L, 1.25 + 0.89 * sin(i * 0.39 + sin(j * 0.04) * 0.63) + 0.38 * cos(i * 0.77) + 0.44 * sin(j * 0.05 + i * 0.08)),
    );
    each(floor(w / 16), (i) => {
      let u = x + i * 16 + 5;
      ball(u, y + 4, 4, J);
      line(u + 2, y + 8, u + 5, y + 19, V[2]);
    });
  }
  function shard(x, y, r, h, m = J) {
    turn(x, y, m, [
      0,
      0,
      round(h * 0.59),
      r - 2,
      round(h * 0.63),
      r,
      round(h * 0.69),
      r - 2,
      h - 6,
      r - 2,
      h - 4,
      r + 1,
      h,
      r + 1,
    ]);
    line(x, y + 3, x, y + h - 4, m[4]);
    box(x - r, y + h - 6, 2 * r + 1, 6, m);
  }
  return { ...s, Q, J, L, K, speck, slab, rock, vein, thorn, horns, boss, bat, grotesque, lancet, crest, folds, shard };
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
        const r = s.I;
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

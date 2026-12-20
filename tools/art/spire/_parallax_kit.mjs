import { atelier } from './_surfaces_kit.mjs';
import { Sil, castleSil } from '../approach/_parallax_kit.mjs';
// The skyline keeps the Approach's castle. Relief compresses with distance.
export function scene(k, W, T, wrap = 0) {
  const s = atelier(k, W, T, wrap),
    {
      img,
      each,
      dice,
      box,
      pin,
      rect,
      rim,
      rod,
      line,
      disc,
      poly,
      post,
      turn,
      ball,
      px,
      path,
      tau,
      sin,
      cos,
      tint,
      hash,
      round,
      min,
      max,
      S,
      Y,
      D,
      I,
      C,
      B,
      O,
      G,
    } = s;
  function castle(x, y, z) {
    let m = new Sil(T);
    castleSil(m, x, y, z, { v: 1, vb: 2 });
    each(W, (i) =>
      each(T, (j) => {
        let c = m.get(i, j);
        if (c) px(i, j, Y[c + 1]);
      }),
    );
    each(W, (i) => {
      let h = round(y - 6 + max(0, Math.abs(i - x) - 114) * 0.55 - 4 * sin(i / 30));
      if (h < T) line(i, h, i, T, Y[2]);
    });
  }
  function cloud(x, y, w, h) {
    each(w, (i) => {
      let p = i / w,
        a = Math.sin(Math.PI * p),
        b = y - round(a * h * (0.6 + 0.23 * cos(p * 18) + 0.15 * sin(p * 34)));
      let d = round(y + h * a * 0.4);
      line(x + i, b, x + i, d, Y[3]);
      line(x + i, b, x + i, b + round(a * 2), C[2]);
      if (a > 0.4) line(x + i, d - 2, x + i, d, Y[2]);
    });
  }
  function moon(x, y, r) {
    disc(x, y, r, (i, j) => tint(C, 2 + (i - j) / r + 0.32 * s.vnoise(i / 13, j / 13)));
    rim(x, y, r, C, 3, -2.1, 0.48, 3);
  }
  function arch(x, y, r, h, m = S, c = D[0]) {
    if (c) {
      disc(x, y, r, c);
      rect(x - r, y, 2 * r + 1, h, c);
    }
    let a = max(6, round(r / 4));
    rim(x, y, r + a, m, a, Math.PI, tau);
    each(13, (i) => {
      let f = Math.PI + (i * Math.PI) / 12;
      line(x + r * cos(f), y + r * sin(f), x + (r + a) * cos(f), y + (r + a) * sin(f), m[0]);
    });
    for (let d of [-1, 1]) {
      let u = x + (r + 1) * d - (d < 0 ? a : 0);
      box(u, y, a, h, m);
      box(u - 2, y - 3, a + 4, 6, m, 3);
      box(u - 1, y + h - 7, a + 2, 7, m);
    }
  }
  function stair(x, y, n, m = S) {
    each(n, (i) => {
      box(x + 11 * i, y - i * 7 - 6, 11, 7 * i + 7, m, 1);
      box(x + 11 * i - 2, y - i * 7 - 7, 14, 5, m, 3);
    });
  }
  function distance(mode) {
    const far = mode === 'far',
      haze = mode === 'near' || far || mode === 'mid';
    if (wrap === 1) {
      rect(0, T - 3, W, 3, D[1]);
      if (!haze) rect(0, 0, W, 1, D[1]);
    }
    for (let i = 0; i < img.d.length; i++) {
      let c = img.d[i];
      if (!c) continue;
      let l = 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255),
        x = i % W,
        y = (i / W) | 0;
      if (haze) {
        let lit = !img.a((x + 1) % W, y) || !img.a(x, y - 1);
        img.d[i] =
          Y[
            min(
              7,
              (far ? 1 : mode === 'mid' ? 2 : 3) + (l > 25) + (l > 60) + (l > 96) + (lit ? (k === 'par_sil_moon' ? 2 : 1) : 0),
            )
          ];
      } else if (l > 110) img.d[i] = (c & 255) > ((c >> 16) & 255) ? s.Q[4] : C[4];
    }
    return img;
  }
  function planet(x, y, r, m = B, phase = 0) {
    disc(x, y, r, (u, v) => {
      let z = Math.sqrt(Math.max(0, r * r - u * u - v * v));
      let q = (u * 0.46 - v * 0.5 + z * 0.66) / r;
      return tint(m, 1 + q * 2 + (sin((v + z * 0.22) * 0.44 + phase) > 0.66 ? 0.55 : 0));
    });
    rim(x, y, r, m, 2, -1.78, -0.3, 2);
  }
  return { ...s, planet, cloud, moon, castle, arch, stair, distance };
}
export function strip(k, title, h, mode, draw) {
  return {
    k,
    title,
    paint() {
      const s = workshop(k, 512, h, 1);
      if (mode === 'room') s.img.clear(s.D[1]);
      draw(s);
      return s.distance(mode);
    },
  };
}
export function workshop(...args) {
  const s = scene(...args),
    {
      W,
      T,
      turn,
      post,
      ball,
      box,
      rod,
      pin,
      rim,
      each,
      line,
      rect,
      chain,
      poly,
      bell,
      round,
      abs,
      sin,
      cos,
      tau,
      dice,
      path,
      disc,
      px,
      tint,
      vnoise,
      max,
      min,
      I,
      E,
      D,
      J,
      K,
      L,
      Q,
      R,
      V,
      C,
      Y,
      thorn,
      bat,
      grotesque,
      crest,
      shard,
      lancet,
      horns,
      boss,
      slab,
      speck,
      folds,
    } = s;
  function storm(x, y, w, h) {
    rect(x, y, w, h, (i, j) =>
      tint(
        C,
        1.1 +
          2 * vnoise(1.6 * sin((i * tau) / w) + 0.8 * cos((i * tau) / w), (j + 18 * sin((i * tau) / w)) / 22) +
          0.35 * sin(j * 0.13 + (i * tau * 2) / w),
      ),
    );
    each(round(w * 0.23), () => {
      let a = x + dice(4, w - 18),
        b = y + dice(1, h - 18);
      line(a, b, a - 4, b + 10, C[2]);
    });
  }
  function bolt(x, y, n, m = C) {
    each(n, (i) => {
      let u = x + dice(-14, 8),
        v = y + dice(8, 17);
      line(x + 1, y, u + 1, v, m[3]);
      line(x, y, u, v, m[5]);
      if (i % 4 === 1) path(m[4], u, v, u + 20, v + 6, u + 14, v + 11, u + 26, v + 29);
      x = u;
      y = v;
    });
  }
  function pier(x, y, r, h, m = J) {
    post(x, y, r, h - 2, m);
    for (let d of [-1, 1]) {
      let a = x + d * round(r * 0.59);
      post(a, y + 7, max(3, round(r * 0.33)), h - 11, J);
    }
    box(x - r - 4, y, 2 * r + 9, 7, m, 3);
    box(x - r - 4, y + h - 8, 2 * r + 9, 8, m);
    boss(x, y + 9, min(9, r));
  }
  function rose(x, y, r, m = I) {
    each(6, (i) => {
      let a = (i * tau) / 6;
      rim(round(x + 0.61 * r * cos(a)), round(y + 0.61 * r * sin(a)), round(0.31 * r), m, max(2, round(0.11 * r)));
    });
    rim(x, y, r, m, max(3, round(0.14 * r)));
    boss(x, y, round(0.29 * r));
  }
  function windowBay(x, y, r, h, g = null) {
    lancet(x, y, r, h, J, g);
    for (let d of [-1, 1]) {
      let a = x + d * r * 0.5;
      lancet(a, y + r, round(0.45 * r), h - r, I, null);
      box(a - 2, y + r * 1.9, 5, h - 1.9 * r, I);
    }
    rose(x, y + round(0.92 * r), round(0.39 * r));
    box(x - r, y + h - 35, r * 2, 5, I);
  }
  function highSeat(x, b, h) {
    let r = round(h * 0.235),
      l = round(h * 0.15),
      y = b - h;
    lancet(x, y, r, h - l, J, L);
    for (let d of [-1, 1]) {
      let u = x + d * r;
      shard(u, y + 3, 6, 38);
      post(u, y + 39, 4, h - 40, J);
      turn(u, b - l - 13, J, [0, 5, 9, 7, l + 9, 5, l + 13, 9]);
      ball(u, b - l - 14, 6, K);
    }
    horns(x, y + h * 0.35, round(r * 0.66));
    box(x - r, b - l - 4, 2 * r, 9, L, 3);
    box(x - r, b - l + 5, 2 * r, 6, J);
  }
  function toll(x, y, r, clapper = true) {
    let h = round(r * 1.62);
    turn(
      x,
      y,
      J,
      [
        0,
        round(0.22 * r),
        7,
        round(0.23 * r),
        12,
        round(0.45 * r),
        round(0.45 * h),
        round(0.56 * r),
        round(0.76 * h),
        round(0.71 * r),
        h - 9,
        r - 2,
        h - 5,
        r,
        h,
        r - 2,
      ],
      2,
    );
    for (let [j, w] of [
      [15, 0.46],
      [h * 0.7, 0.69],
      [h - 8, 0.95],
    ])
      box(x - w * r, y + round(j), round(2 * w * r), 4, I);
    if (clapper) ball(x, y + h + 2, round(0.15 * r), J);
    if (r > 25) {
      horns(x, y + round(0.43 * h), round(0.28 * r), I);
      for (let d of [-1, 1]) {
        let a = x + d * r * 0.44;
        line(a, y + h * 0.81, a + d * 7, y + h * 0.87, I[3]);
      }
    }
    for (let d of [0, 2])
      path(
        d ? J[3] : D[0],
        x + r * 0.32 + d,
        y + h,
        x + r * 0.18 + d,
        y + 0.79 * h,
        x + r * 0.29 + d,
        y + 0.64 * h,
        x + r * 0.15 + d,
        y + 0.54 * h,
        x + r * 0.22 + d,
        y + 0.35 * h,
      );
  }
  function canopy(x, y, r, h) {
    for (let d of [-1, 1]) {
      pier(x + r * d, y + 61, 9, h - 61);
      thorn(x, y + 9, x + r * d, y + 63, J, 6);
      thorn(x + d * r * 0.53, y + 39, x + r * d, y + 106, I, 5);
      shard(x + d * r, y + 18, 8, 49);
    }
    crest(x - r, y + 42, r * 2);
    boss(x, y + 14, 14);
  }
  function standard(x, y, r, h) {
    box(x - r - 8, y, 2 * r + 17, 6, I);
    folds(x - r, y + 5, 2 * r, h - 22);
    for (let d of [-1, 1]) {
      let a = x + d * r;
      line(a, y + 5, a, y + h - 17, K[3]);
      poly(L[2], x, y + h - 19, a, y + h - 20, a, y + h);
    }
    horns(x, y + round(h * 0.4), round(0.76 * r));
    boss(x, y + 3, 6);
  }
  function pipes(x, y, n, h) {
    each(n, (i) => {
      let a = x + i * 11,
        t = round(h * (0.68 + 0.27 * cos((i * tau) / (n - 1))));
      turn(a, y - t, I, [0, 5, 4, 5, 6, 4, t - 26, 4, t - 18, 2, t, 2]);
      box(a - 4, y - 42, 9, 8, J, 1);
      line(a - 3, y - 39, a + 3, y - 39, D[0]);
    });
    box(x - 7, y - 19, n * 11 + 3, 23, J);
    crest(x - 6, y - 45, round(n * 0.43) * 24);
  }
  function font(x, y, r) {
    turn(x, y, Q, [
      0,
      r,
      8,
      r,
      round(r * 0.55),
      round(r * 0.42),
      r,
      round(0.24 * r),
      round(1.44 * r),
      round(0.33 * r),
      round(1.6 * r),
      round(0.76 * r),
    ]);
    box(x - r, y, r * 2 + 1, 6, K);
    boss(x, y + 11, 9);
  }
  function cup(x, y, h = 11) {
    box(x - 2, y - h, 5, h, E.wax, 0);
    turn(x, y, I, [0, 6, 3, 6, 6, 3, 9, 3]);
    s.fire(x, y - h - 2);
  }
  function chalice(x, y, r = 6) {
    turn(x, y, J, [0, r, 6, r - 1, 10, 2, 15, 1, 18, r]);
    box(x - r, y, 2 * r + 1, 3, K);
  }
  return { ...s, storm, bolt, pier, rose, windowBay, highSeat, toll, canopy, standard, pipes, font, cup, chalice };
}

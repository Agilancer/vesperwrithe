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
      } else if (l > 110) img.d[i] = (c & 255) > ((c >> 16) & 255) ? B[4] : C[4];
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
      plate,
      rod,
      gear,
      pin,
      rim,
      each,
      line,
      rect,
      chain,
      poly,
      wheel,
      bell,
      numerals,
      round,
      O,
      B,
      I,
      S,
      E,
      U,
      D,
      G,
      weight,
    } = s;
  function cage(x, y, w, h, m = I) {
    for (let i of [0, 1]) {
      let u = x + 7 + i * (w - 14),
        v = x + w * 0.5;
      box(u - 5, y, 11, h, m);
      rod(u, y + 36, v, y + 7, 7, m);
      rod(u, y + h - 38, v, y + h - 8, 6, m);
      plate(u - 7, y + h - 19, 15, 16, m);
    }
    box(x, y, w, 10, m);
    box(x, y + h - 11, w, 11, m);
    each(2, (i) => pin(x + 6 + i * (w - 13), y + 5, B));
  }
  function train(x, y, r, m = I) {
    let d = round(r * 0.59),
      a = x + r + 11,
      b = y + r + 16,
      u = a + r + d,
      v = b + r + d;
    cage(x, y, r * 3 + 2 * d + 23, r * 3 + 2 * d + 32, m);
    box(x, b - 5, 3 * r + 2 * d + 19, 11, m);
    box(a - 5, y, 10, 3 * r + 2 * d + 26, m);
    box(u - 5, y, 10, 3 * r + 2 * d + 27, m);
    gear(a, b, r);
    gear(u, b, d, B, 0.5);
    gear(a, v, d, U, 0.5);
    gear(u, v, r, B, 0.25);
    gear(a, b, round(0.36 * r), U);
    gear(u, v, round(0.38 * r), I);
  }
  function hour(x, y, r) {
    let w = 4 * r + 22,
      h = 2 * r + 42;
    cage(x - w / 2, y, w, h, O);
    box(x - r - 6, y + 8, r * 2 + 12, 10, I);
    bell(x, y + 17, r);
    rod(x + r + 12, y + 14, x + r + 9, y + 1.6 * r + 11, 5, I);
    ball(x + r + 9, y + 1.6 * r + 11, 7, U);
    rod(x + r + 12, y + 14, x + r * 2, y + 14, 5, B);
    chain(x + r * 2, y + 14, h - 19);
  }
  function jack(x, y, d, h = 5, w = 38) {
    // A pinned, faceless timber figure. The driving lever ends below the elbow.
    const u = (a) => x + d * a;
    box(x - 10, y + 63, 21, 6, I);
    rod(x - 4, y + 39, x - 8, y + 62, 7, O);
    rod(x + 4, y + 39, x + 7, y + 62, 7, O);
    turn(x, y + 17, O, [0, 6, 3, 11, 14, 7, 23, 10, 27, 10], 1);
    box(x - 9, y + 34, 19, 4, U);
    rod(x, y + 9, x, y + 21, 6, O);
    turn(x, y + 4, O, [0, 4, 3, 7, 12, 6, 14, 4], 1);
    box(x - 8, y + 4, 17, 4, U);
    rod(x, y + 24, u(11), y + 34, 7, O);
    rod(u(11), y + 34, u(22), y + 17, 6, O);
    for (let [a, b] of [
      [0, 25],
      [11, 34],
      [22, 17],
      [0, 40],
    ])
      ball(u(a), y + b, 3, I);
    rod(u(17), y + 15, u(w), y + h, 4, O);
    box(u(w) - 6, y + h - 5, 13, 11, I);
    rod(u(11), y + 34, u(14), y + 66, 3, B);
    pin(x, y + 26);
  }
  function drum(x, y, w, h, n = 7) {
    box(x - 8, y + h / 2 - 3, w + 16, 7, I);
    rect(x, y, w, h, (i, j) => B[j < 2 ? 4 : j < h * 0.19 ? 3 : j < h * 0.27 ? 4 : j < h * 0.53 ? 3 : j < h * 0.84 ? 2 : 1]);
    each(n, (i) => {
      let u = x + round((i * (w - 6)) / n) + 2;
      box(u - 2, y, 5, h, B);
      each(3, (j) => pin(u + 4, y + 4 + round(j * h * 0.26) + (i % 4) * 2, I));
    });
    box(x, y, 5, h, U);
    box(x + w - 6, y, 6, h, I);
  }
  function governor(x, y, h) {
    post(x, y + 4, 4, h, I);
    ball(x, y + 4, 6, B);
    for (let d of [-1, 1]) {
      rod(x, y + 7, x + d * h * 0.31, y + h * 0.48, 5, B);
      rod(x + d * h * 0.24, y + h * 0.4, x, y + h * 0.68, 4, I);
      ball(x + d * h * 0.31, y + h * 0.48, round(h * 0.12), U);
    }
    box(x - 10, y + h * 0.64, 21, 12, B);
    box(x - h * 0.3, y + h - 6, h * 0.6, 11, I);
  }
  function fall(x, y, w, h, drop) {
    cage(x, y, w, h);
    wheel(x + w / 2, y + 22, 15, B);
    chain(x + w / 2 + 14, y + 22, drop - 22);
    chain(x + w / 2 - 14, y + 22, h - 24);
    weight(x + w / 2 + 14, y + drop - 1, round(w * 0.43), 49);
    box(x + w / 2 - 4, y, 9, 28, I);
    pin(x + w / 2, y + 21);
  }
  function barrel(x, y, w, h) {
    cage(x, y, w, h);
    drum(x + 15, y + 16, w - 30, h - 33);
    gear(x + w - 15, y + h / 2, 13, U);
  }
  return { ...s, cage, train, hour, jack, drum, governor, fall, barrel };
}

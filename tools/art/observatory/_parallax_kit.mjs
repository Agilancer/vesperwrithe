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
    if (wrap) {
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
    if (['obb_sphere', 'obb_orrery'].includes(k))
      img.d.forEach((c, i) => {
        if (c === C[4] || c === B[4] || c === s.F[3] || c === G[3])
          img.d[i] = c === B[4] ? B[3] : c === G[3] ? s.H.steel[1] : C[3];
      });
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
      S,
      F,
      O,
      I,
      G,
      D,
      Y,
      B,
      A,
      E,
      box,
      pin,
      rod,
      line,
      rect,
      each,
      disc,
      ball,
      rim,
      post,
      turn,
      scale,
      fringe,
      stars,
      round,
      cos,
      sin,
      tau,
      poly,
      path,
      snow,
      masonry,
      dice,
    } = s;
  function telescope(x, y, l, a = -0.55, w = 12) {
    const dx = cos(a),
      dy = sin(a);
    const bar = (u, v, r, m, t = 2) => rod(x + u * dx, y + u * dy, x + v * dx, y + v * dy, r, m, t);
    bar(-0.53 * l, 0.54 * l, w * 0.41, I);
    bar(-0.44 * l, 0.38 * l, w * 0.69, B);
    bar(-0.22 * l, 0.5 * l, w, G, 1);
    for (let q of [-0.48, -0.27, -0.2, 0.04, 0.32, 0.47]) bar(q * l, q * l + w * 0.32, w * (q < -0.25 ? 0.92 : 1.18), B, 3);
    bar(0.51 * l, 0.55 * l, w * 1.24, I);
    bar(0.55 * l, 0.565 * l, w * 1.07, F);
    bar(-0.55 * l, -0.51 * l, w * 0.6, O);
    // Frost freckles near the dew cap, rubbed brass on the drawtube.
    each(round(l / 9), (i) => {
      const u = (s.hash(i, w, l) * 0.26 + 0.07) * l;
      const v = (s.hash(i, l, w) - 0.65) * w * 0.65;
      const a = x + u * dx - v * dy,
        b = y + u * dy + v * dx;
      line(a, b, a + dx * (i % 4), b + dy * (i % 4), i % 3 ? G[2] : F[2]);
    });
    for (const u of [-0.39, -0.35, -0.33]) {
      const a = x + u * l * dx + w * 0.18 * dy,
        b = y + u * l * dy - w * 0.18 * dx;
      line(a, b, a + dx * 3, b + dy * 3, B[3]);
    }
    ball(x, y, (w * 0.48) | 0, B);
    pin(x, y);
  }
  function globe(x, y, r, solid = true) {
    if (solid) {
      s.planet(x, y, r, G, 1);
      stars(x - r * 0.65, y, 4, round(r * 0.24) + 2);
    }
    rim(x, y, r + 4, B, 4);
    scale(x, y, r + 10, -2.6, 1.12, round(r * 0.86));
    for (let j of [-1, 1]) {
      each(r * 2, (i) => {
        let b = i - r,
          a = j * round(Math.sqrt(r * r - b * b) * 0.35);
        line(x + a, y + b, x + a + 2, y + b, B[j === 1 ? 3 : 2]);
      });
    }
    rod(x - r - 6, y + r * 0.44, x + r + 6, y - r * 0.44, 5, B);
    rod(x - r - 4, y, x + r + 5, y, 3, B);
    if (!solid) ball(x, y, (r * 0.22) | 0, A);
    pin(x, y, B);
  }
  function dome(x, y, r) {
    disc(x, y, r, G[0]);
    masonry(x - r, y, r * 2, T - y, S, 1);
    each(8, (i) => {
      let v = cos((tau * i) / 16);
      each(r, (j) => {
        let u = x + round(v * Math.sqrt(r * r - j * j));
        line(u, y - j, u + 3, y - j, I[2]);
      });
    });
    rim(x, y, r, I, 5, 3.14, tau);
    box(x - r - 5, y - 4, 2 * r + 10, 8, B);
    snow(x - r - 3, y - 4, 2 * r + 6);
    box(x - 5, y - r - 8, 10, 10, B);
  }
  function drift(y, h) {
    each(W, (i) => {
      let d = round(h * (0.6 + 0.23 * sin((i * tau * 3) / W) + 0.13 * cos((i * tau * 7) / W) + 0.04 * sin((i * tau * 19) / W)));
      line(i, y - d, i, y, F[1]);
      line(i, y - d, i, y - d + 2, F[3]);
      line(i, y - d + 3, i, y - d + 5, F[2]);
    });
  }
  function clock(x, y, r) {
    disc(x, y, r, G[0]);
    scale(x, y, r);
    rim(x, y, r - 9, F, 2);
    each(12, (i) => {
      let a = (i * tau) / 12;
      rod(x + (r - 11) * cos(a), y + (r - 11) * sin(a), x + (r - 16) * cos(a), y + (r - 16) * sin(a), 3, B);
    });
    rod(x, y, x + r * 0.31, y - r * 0.59, 3, A);
    rod(x, y, x - r * 0.44, y - 4, 4, B);
    ball(x, y, 4, B);
  }
  return { ...s, telescope, globe, dome, drift, clock };
}

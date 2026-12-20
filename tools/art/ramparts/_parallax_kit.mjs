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
        if (k === 'par_sil_phobos' && (lit || l > 90)) {
          img.d[i] = l > 90 ? C[3] : Y[4];
          continue;
        }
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
      S,
      L,
      K,
      I,
      B,
      O,
      Y,
      C,
      D,
      E,
      Z,
      box,
      rect,
      line,
      rod,
      rim,
      disc,
      ball,
      turn,
      poly,
      pin,
      rubble,
      lead,
      shutter,
      plank,
      turf,
      each,
      round,
      dice,
      abs,
      sin,
      cos,
      tau,
      scorch,
      claw,
      bone,
      sticks,
      mail,
      lash,
      post,
      bell,
      wheel,
      arch,
    } = s;
  function battlement(x, y, w, h = 26) {
    let n = Math.max(1, round(w / 44));
    each(n, (i) => {
      let a = x + round((i * w) / n),
        d = round(w / n) - 18;
      rubble(a, y - h, d, h, false);
      box(a - 1, y - h, d + 2, 5, S);
    });
    box(x, y, w, 11, S);
  }
  function tower(x, y, r, cap = 0, base = T) {
    let w = 2 * r;
    turn(x, y, S, [0, r, base - y, r], 1);
    for (let j = y + 3; j < base - 6; j += 8) {
      let i = -r;
      while (i < r) {
        let d = Math.min(r - i, round(dice(14, 25) * (1 - 0.56 * abs(i / r))));
        box(x + i, j, d, 8, S, i < -0.3 * r ? 1 : i > 0.7 * r ? 2 : i > 0 ? 3 : 2);
        i += d;
      }
    }
    for (let j = y + 36; j < base - 30; j += 64) {
      box(x - r, j, w, 6, S);
      each(3, (i) => rect(x - r * 0.57 + i * 0.59 * r, j + 12, 6, 6, D[0]));
    }
    if (cap) {
      poly(L[2], x - r - 6, y, x, y - cap, x + r + 6, y);
      each(9, (i) => rod(x, y - cap, x + ((i - 4) * (r + 5)) / 4, y, 3, L, i > 4 ? 3 : 1));
      for (let i = 1; i < 4; i++) {
        let d = ((r + 5) * i) / 4;
        box(x - d, y - cap + (i * cap) / 4, d * 2, 4, L);
      }
      ball(x, y - cap, 4, I);
    } else battlement(x - r, y, w);
    box(x - r - 5, y - 2, w + 10, 9, L);
    box(x - r - 2, y + 8, w + 4, 8, S);
  }
  function hoard(x, y, n) {
    each(n, (i) => {
      let u = x + 64 * i;
      each(6, (j) => plank(u + j * 11, y, 11, 76));
      box(u + 9, y + 13, 46, 46, K, 1);
      if (i % 3 !== 1) shutter(u + 12, y + 16, 40, 40);
      else {
        rect(u + 12, y + 16, 40, 40, Y[1]);
        box(u + 7, y + 6, 48, 13, O);
        rod(u + 51, y + 42, u + 41, y + 16, 4, O);
      }
      rod(u + 7, y + 105, u + 49, y + 70, 9, O);
      box(u + 3, y, 9, 113, O);
      box(u + 1, y + 91, 13, 17, I);
      pin(u + 6, y + 100);
    });
    box(x - 3, y - 4, n * 64 + 7, 10, L);
    box(x, y + 69, n * 64, 11, O);
  }
  function loft(x, y, w, r) {
    let h = r * 2 + 42;
    for (let d of [-1, 1]) {
      let u = x + d * (w / 2 - 9);
      rod(u, y + h * 0.6, x, y + 5, 8, O);
      post(u, y, 7, h, O);
    }
    box(x - w / 2, y, w, 10, O);
    box(x - w / 2, y + h - 4, w, 10, O);
    box(x - 27, y + 9, 54, 8, I);
    bell(x, y + 16, r);
    rod(x + 21, y + 14, x + 23, y + h, 3, O);
  }
  function shield(x, y) {
    poly(I[2], x - 10, y, x + 10, y, x + 9, y + 16, x, y + 25, x - 9, y + 16);
    poly(S[1], x, y + 2, x + 8, y + 2, x + 7, y + 15, x, y + 22);
    rod(x - 8, y + 1, x + 8, y + 1, 3, I);
    rod(x - 7, y + 9, x + 7, y + 9, 3, L);
    pin(x, y + 10);
  }
  function nest(x, y, w, h) {
    poly(
      K[1],
      x + w * 0.08,
      y - h * 0.69,
      x + w * 0.4,
      y - h * 0.51,
      x + w * 0.92,
      y - h * 0.76,
      x + w * 0.88,
      y,
      x + w * 0.13,
      y,
    );
    sticks(x, y - 6, w - 17, (h * 0.66) | 0);
    bone(x + 16, y - h * 0.62, x + 38, y - h + 1);
    mail(x + w * 0.56, y - h * 0.59, 7, 5);
    shield(x + w * 0.35, y - h + 1);
    sticks(x + 21, y - 5, w - 56, (h * 0.48) | 0);
    sticks(x + 8, y - h * 0.46, w * 0.29, round(h * 0.27));
    sticks(x + w * 0.59, y - h * 0.44, w * 0.28, round(h * 0.35));
  }
  function vane(x, y) {
    rod(x, y, x, y + 39, 4, I);
    ball(x, y + 5, 4, B);
    rod(x - 23, y + 14, x + 21, y + 14, 3, B);
    poly(B[3], x - 28, y + 14, x - 14, y + 8, x - 14, y + 20);
    poly(I[3], x + 9, y + 14, x + 19, y + 7, x + 19, y + 21);
  }
  function spring(x, y, broken = false) {
    box(x, y + 48, 106, 9, O);
    each(2, (i) => {
      let u = x + 12 + i * 77;
      box(u, y + 14, 9, 39, O);
      rod(u + 4, y + 29, x + 49, y + 49, 7, O);
      pin(u + 4, y + 24);
    });
    box(x + 2, y + 20, 112, 7, O);
    wheel(x + 14, y + 24, 12, I);
    rod(x + 12, y + 25, x + 4, y + 39, 4, B);
    box(x + 68, y + 1, 38, 6, O);
    box(x + 68, y + 40, 38, 6, O);
    for (let i of [0, 1]) {
      let u = x + 76 + i * 22;
      rod(u, y + 5, u, y + 40, 9, I);
      each(7, (j) => line(u - 4, y + 8 + j * 4, u + 4, y + 5 + j * 4, O[3]));
      pin(u, y + 4);
    }
    rod(x + 75, y + 17, x + 43, y + 9, 6, O);
    if (broken) {
      rod(x + 97, y + 27, x + 76, y + 43, 6, K);
      scorch(x + 61, y + 44, 19);
    } else {
      rod(x + 98, y + 29, x + 55, y + 35, 6, O);
      line(x + 43, y + 9, x + 29, y + 23, L[4]);
      line(x + 29, y + 23, x + 55, y + 35, L[4]);
      rod(x + 29, y + 19, x + 119, y + 19, 3, I);
      poly(I[3], x + 126, y + 19, x + 116, y + 15, x + 116, y + 23);
    }
  }
  return { ...s, battlement, tower, hoard, loft, shield, nest, vane, spring };
}

// Raster brushes. Only the coordinate writer wraps. A profile is a list of
// [height, radius] stations through a turned object, measured from its crown.
import { Img, hash, rng, clamp, vnoise } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as H } from '../palette.mjs';
export function studio(k, W, T, wrap = 0, ink = E.ice[0]) {
  const img = new Img(W, T),
    flames = [],
    seed = [...k].reduce((n, c) => (31 * n + c.charCodeAt(0)) | 0, 0),
    rand = rng(seed);
  const {
    stone: S,
    iron: I,
    wood: O,
    deep: D,
    bronze: B,
    ice: F,
    glass: G,
    sky: Y,
    cloud: C,
    glassV: V,
    carpetPool: P,
    glassR: R,
  } = E;
  const N = [F[0], F[1], F[2], F[3], E.marble[4], E.moon[0], F[5]],
    A = [B[0], B[2], B[3], B[4], E.gold[2], B[5], E.gold[3]];
  const { sin, cos, abs, round, floor, max, min, hypot, PI } = Math,
    tau = 2 * PI;
  const tint = (r, t) => r[clamp(round(t), 0, r.length - 1)];
  const each = (n, fn) => {
    for (let i = 0; i < n; i++) fn(i);
  };
  const dice = (a, b) => a + floor(rand() * (1 + b - a));
  const px = (x, y, c) => {
    x = round(x);
    y = round(y);
    if (wrap) x = ((x % W) + W) % W;
    if (wrap === 2) y = ((y % T) + T) % T;
    img.px(x, y, c);
  };
  const rect = (x, y, w, h, c) => {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) px(x + i, y + j, typeof c === 'function' ? c(i, j) : c);
  };
  const line = (x, y, u, v, c) => {
    const n = max(1, round(max(abs(x - u), abs(y - v))));
    each(n + 1, (i) => px(x + ((u - x) * i) / n, y + ((v - y) * i) / n, c));
  };
  const path = (c, ...p) => {
    for (let i = 2; i < p.length; i += 2) line(p[i - 2], p[i - 1], p[i], p[i + 1], c);
  };
  const poly = (c, ...p) => {
    const pts = [];
    for (let i = 0; i < p.length; i += 2) pts.push([p[i], p[i + 1]]);
    const shifted = (dx, dy) =>
      img.poly(
        pts.map(([x, y]) => [x + dx, y + dy]),
        c,
      );
    shifted(0, 0);
    if (wrap) for (const dx of [-W, 0, W]) for (const dy of wrap === 2 ? [-T, 0, T] : [0]) if (dx || dy) shifted(dx, dy);
  };
  // Chipped arrises and quarter-sawn grain follow the long axis of each board.
  function box(x, y, w, h, r = I, t = 2) {
    const timber = r === O || r === E.bark,
      vertical = h > w;
    rect(x, y, w, h, (i, j) => {
      let b = t,
        q = vertical ? i : j,
        s = vertical ? j : i;
      if (timber && hash(floor(s / 9), q, x + y) > 0.79) b += q % 2 ? 1 : -1;
      if (j === h - 1 || !i) b = t - 2;
      else if (!j) b = t + 1 + (i > w * 0.68 && i < w * 0.84);
      else if (i === w - 1) b = t + 1;
      else if (j === h - 2 && h > 5) b--;
      else if (i === 1 && w > 6) b--;
      return tint(r, b);
    });
  }
  function pin(x, y, r = I) {
    rect(x - 1, y, 3, 2, r[0]);
    rect(x, y - 1, 2, 2, r[2]);
    px(x + 1, y - 1, r[4]);
  }
  function disc(x, y, r, c) {
    for (let j = -r; j <= r; j++) {
      let a = floor(Math.sqrt((r + 0.25) ** 2 - j * j));
      for (let i = -a; i <= a; i++) px(x + i, y + j, typeof c === 'function' ? c(i, j) : c);
    }
  }
  function ball(x, y, r, m = B, t = 2) {
    disc(x, y, r, (i, j) =>
      tint(
        m,
        hypot(i, j) > r - 0.6
          ? i - j > 0
            ? t + 1
            : 0
          : t + ((i - j) / r) * 1.4 + (hypot(i - r * 0.35, j + r * 0.48) < r * 0.24 ? 2 : 0),
      ),
    );
  }
  function rim(x, y, r, m = B, w = 3, a = 0, b = tau, t = 2) {
    for (let j = -r; j <= r; j++)
      for (let i = -r; i <= r; i++) {
        const d = r + 0.4 - hypot(i, j);
        if (d < 0 || d >= w) continue;
        let f = Math.atan2(j, i);
        while (f < a) f += tau;
        if (f > b) continue;
        let l = (i - j) / r;
        px(
          x + i,
          y + j,
          tint(m, d < 1 ? (l > 0 ? t + 2 : 0) : d >= w - 1 ? (l < 0 ? t + 1 : 0) : t + l * 0.7 + (d < 2 && w > 4 ? 1 : 0)),
        );
      }
  }
  function rod(x, y, u, v, w = 3, r = I, t = 2) {
    let n = hypot(u - x, v - y) || 1,
      dx = (y - v) / n,
      dy = (u - x) / n;
    if (dx > dy) {
      dx = -dx;
      dy = -dy;
    }
    for (let i = 0; i < w; i++) {
      let d = i - (w - 1) / 2;
      let c = tint(r, t + (i === 0 ? 1 : i === w - 1 ? -2 : i === w - 2 && w > 4 ? -1 : 0));
      line(x + dx * d, y + dy * d, u + dx * d, v + dy * d, c);
      if (i) line(x + dx * (d - 0.45), y + dy * (d - 0.45), u + dx * (d - 0.45), v + dy * (d - 0.45), c);
    }
  }
  function turn(x, y, r, p, t = 2) {
    for (let a = 2; a < p.length; a += 2) {
      let v = p[a - 2],
        u = p[a - 1],
        end = p[a],
        radius = p[a + 1];
      for (let j = v; j < end; j++) {
        let h = round(u + ((radius - u) * (j - v)) / (end - v));
        for (let i = -h; i <= h; i++) {
          let q = i / max(1, h);
          let l =
            q < -0.91 ? -2 : q < -0.75 ? 0 : q < -0.33 ? -1 : q < 0.25 ? 0 : q < 0.56 ? 1 : q < 0.76 ? 2 : q < 0.93 ? 0 : -1;
          px(x + i, y + j, tint(r, t + l + (j === v && u > radius ? 1 : j === end - 1 && radius > u ? -1 : 0)));
        }
      }
    }
  }
  function post(x, y, r, h, m = B) {
    turn(x, y, m, [0, r, 2, r, 3, r - 2, 5, r - 2, 6, r - 1, h - 6, r - 1, h - 4, r, h - 2, r - 1, h - 1, r + 1, h, r + 1]);
    box(x - r - 1, y + h - 2, 2 * r + 3, 3, m);
  }
  function masonry(x, y, w, h, m = S, b = 2, size = 26) {
    rect(x, y, w, h, m[0]);
    for (let j = 0; j < h; j += 8) {
      let offset = dice(0, size - 1),
        i = 0;
      while (i < w) {
        let n = min(w - i, dice(round(size * 0.65), round(size * 1.4)));
        if (w - i - n < 9) n = w - i;
        let t = b + round(vnoise((i + x) / 42, (j + y) / 34, seed) * 1.7 - 0.85),
          chip = dice(1, n - 3);
        each(n - 1, (a) =>
          each(min(7, h - j), (d) => {
            let l = !d ? 1 : !a || d === 6 ? -1 : a === n - 2 ? 1 : 0;
            if (abs(a - chip) <= 1 && d < 2) l = d - 1;
            if (d >= 2 && d <= 4 && hash(floor(a / 4), floor(d / 2), i + j + seed) > 0.92) l--;
            px(x + ((i + a + (wrap && w === W ? offset : 0)) % w), y + j + d, tint(m, t + l));
          }),
        );
        i += n;
      }
    }
  }
  function chain(x, y, h, r = I) {
    line(x, y, x, y + h, r[1]);
    for (let j = 0; j < h - 3; j += 6) {
      rect(x - 1, y + j, 3, 4, r[0]);
      rect(x, y + j, 2, 3, r[3]);
      rect(x, y + j + 1, 1, 2, r[0]);
      rect(x, y + j + 4, 1, 2, r[2]);
    }
  }
  function fire(x, y) {
    let f = E.flame;
    poly(f[1], x - 3, y + 3, x - 4, y - 2, x - 2, y - 1, x + 1, y - 10, x + 2, y - 4, x + 4, y, x + 2, y + 3);
    disc(x, y, 2, f[3]);
    line(x, y + 1, x + 1, y - 4, f[4]);
    px(x, y, f[5]);
    flames.push([x, y]);
  }
  function bell(x, y, r, m = B) {
    let h = round(1.68 * r);
    turn(x, y, m, [0, 2, 3, 2, 5, 0.36 * r, 8, 0.51 * r, (h * 0.71) | 0, 0.69 * r, h - 4, r - 2, h - 3, r, h, r]);
    for (let j of [6, h - 7, h - 4, h - 1]) {
      let w = j === 6 ? 0.4 * r : j === h - 7 ? 0.68 * r : r - 2;
      line(x - w, y + j, x + w, y + j, m[j === h - 1 ? 0 : 3]);
    }
    ball(x, y + h, round(r * 0.17), I);
  }
  function wheel(x, y, r, m = B, n = 8) {
    each(n, (i) => {
      let f = (tau * i) / n;
      rod(x, y, x + (r - 2) * cos(f), y + (r - 2) * sin(f), max(2, round(r / 9)), m);
    });
    rim(x, y, r, m, max(3, round(r / 7)));
    ball(x, y, max(2, round(r * 0.22)), m);
    pin(x, y);
  }
  function stand(x, y, w, h, m = O) {
    for (const d of [-1, 1]) {
      let j = x + d * (w / 2 - 5);
      rod(j, y + round(h * 0.56), x + d * 3, y, 4, m);
      box(j - 3, y, 6, h, m);
      box(j - 4, y + h - 4, 8, 4, I);
      pin(j, y + 5);
    }
    box(x - w / 2, y - 3, w, 7, m, 3);
  }
  function finish() {
    if (!wrap) img.outline(ink, { only: (x, y) => (!img.a(x - 1, y) && !img.a(x, y + 1)) || img.a(x + 1, y) || img.a(x, y - 1) });
    return flames.length ? { img, flames } : img;
  }
  return {
    img,
    W,
    T,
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
    finish,
  };
}
export function atelier(...args) {
  const s = studio(...args),
    {
      W,
      T,
      N,
      F,
      A,
      B,
      G,
      S,
      O,
      D,
      I,
      E,
      rect,
      box,
      line,
      rod,
      path,
      poly,
      rim,
      disc,
      pin,
      ball,
      turn,
      each,
      dice,
      round,
      sin,
      cos,
      tau,
      tint,
      vnoise,
      hash,
      px,
    } = s;
  function fringe(x, y, w, h = 9) {
    for (let i = 0; i < w; ) {
      let n = Math.min(w - i, dice(3, 10)),
        d = dice(2, h);
      for (let j = 0; j < d; j++) {
        let a = round(n * (1 - (0.66 * j) / d)),
          u = x + i + round((n - a) * 0.37);
        line(u, y + j, u + a - 1, y + j, F[1]);
        if (a > 2) line(u + 1, y + j, u + a - 2, y + j, F[2]);
        line(u + a - 1, y + j, u + a - 1, y + j, F[j < d - 2 ? 3 : 2]);
      }
      i += n;
    }
  }
  function snow(x, y, w, h = 5) {
    each(w, (i) => {
      let d = round(h * (0.24 + 0.75 * vnoise(i / 9, x + y, 16)));
      each(d, (j) => px(x + i, y - j, N[j === d - 1 ? 4 : j < 2 ? 1 : 2]));
    });
  }
  function fern(x, y, h, d = 1) {
    let u = x,
      v = y;
    each(h, (i) => {
      let a = x + round(d * i * (0.15 + (i / h) * 0.55)),
        b = y - i;
      line(u, v, a, b, F[2]);
      if (i % 4 === 1) {
        let n = dice(3, 10) * (1 - (i / h) * 0.7);
        line(a, b, a + d * n, b - round(n * 0.36), F[3]);
        line(a, b, a - d * n * 0.38, b - n, F[2]);
        line(a + d * 2, b - 1, a + d * (n - 1), b - 1 - round(n * 0.36), F[2]);
      }
      u = a;
      v = b;
    });
  }
  function stars(x, y, n, step = 12) {
    each(n, (i) => {
      let a = x + dice(5, step),
        b = y + dice(-step, step);
      if (i) line(x, y, a, b, G[2]);
      x = a;
      y = b;
      rect(x - 1, y - 1, 2, 2, i % 3 ? A[3] : E.gold[3]);
      if (i % 3 === 0) {
        line(x - 2, y, x + 2, y, A[3]);
        line(x, y - 2, x, y + 2, A[3]);
      }
    });
  }
  function scale(x, y, r, a = 0, b = tau, n = 48) {
    rim(x, y, r, B, Math.min(8, round(r / 3)), a, b);
    each(n, (i) => {
      let f = a + (i * (b - a)) / n,
        u = cos(f),
        v = sin(f),
        l = r - (i % 5 ? 3 : 6);
      line(x + u * (r - 1), y + v * (r - 1), x + u * l, y + v * l, B[i % 5 ? 1 : 4]);
    });
  }
  function shard(x, y, w, h) {
    let q = x + round(w * 0.64);
    poly(F[1], x, y, x + 2, y - h * 0.74, q, y - h, x + w, y - h * 0.8, x + w, y);
    poly(F[2], q, y - h, x + w, y - h * 0.8, x + w - 1, y, q - 2, y);
    path(F[3], x + 2, y - h * 0.74, q, y - h, x + w, y - h * 0.8, x + w - 1, y - 2);
    line(q, y - h + 2, q - 2, y - 3, F[3]);
    line(x + 2, y - 2, q - 2, y - h * 0.58, F[0]);
  }
  function chart(x, y, w, h) {
    box(x, y, w, h, O, 2);
    rect(x + 2, y + 2, w - 4, h - 4, G[0]);
    rim(x + w / 2, y + h / 2, round(Math.min(w, h) * 0.36), G, 2);
    each(5, (i) => {
      let u = x + 5 + round(((w - 11) * i) / 5),
        a = x + 5 + round(((w - 11) * (i + 1)) / 5),
        v = y + h * 0.5 + sin(i * 2) * h * 0.25;
      line(u, v, a, y + h * 0.5 + sin((i + 1) * 2) * h * 0.25, G[2]);
      rect(u, v, 2, 2, A[3]);
    });
    if (w > 64) {
      let a = x + round(w / 2),
        b = y + round(h / 2);
      line(a, y + 6, a, y + h - 7, G[1]);
      line(x + 6, b, x + w - 6, b, G[1]);
      rim(a, b, round(h * 0.21), G, 2);
      stars(x + 6, y + 16, 5, 8);
      stars(a, y + h - 21, 4, 7);
    }
    pin(x + 3, y + 3, B);
    pin(x + w - 5, y + 3, B);
    fern(x + 5, y + h - 3, round(h / 3));
  }
  function veils(r) {
    rect(0, 0, W, T, r[0]);
    each(73, (i) => {
      let x = dice(0, W - 1),
        y = dice(0, T - 1),
        d = dice(3, 14);
      each(d, (j) => {
        let u = x + round(3 * sin(j / 5)),
          w = dice(6, 11) + round(8 * sin((j / d) * 3.14));
        line(u, y + j, u + w, y + j, r[1]);
      });
    });
  }
  function cascade(x, y, w, h) {
    rect(x, y, w, h, F[1]);
    for (let i = 0; i < w; ) {
      let a = dice(6, 16),
        d = dice(8, 26),
        b = dice(0, 17);
      each(h, (j) => {
        let u = x + i + round(sin(j / 19 + i) * 1.6),
          v = y + j;
        rect(u, v, Math.min(a, w - i), 1, (q) => F[q < 1 ? 0 : q < 3 || j < 5 ? 2 : q === a - 2 && j % 37 > d ? 3 : 1]);
        if (j > d && j < d + b) line(u + 3, v, u + 4, v, F[3]);
      });
      i += a;
    }
    box(x - 5, y - 7, w + 10, 9, I);
    snow(x - 5, y - 4, w + 10, 7);
    fringe(x, y + 1, w, 19);
    each(7, (i) => shard(x + (i * w) / 7, y + h, round(w / 7), dice(8, 31)));
  }
  return { ...s, veils, cascade, fringe, snow, fern, stars, scale, shard, chart };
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
        const r = s.N;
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

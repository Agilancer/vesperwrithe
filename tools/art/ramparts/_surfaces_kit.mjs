import { ENV as palette } from '../palette.mjs';
import { studio } from '../observatory/_surfaces_kit.mjs';
import { Img } from '../px.mjs';
export function atelier(k, W, T, wrap = 0) {
  const s = studio(k, W, T, wrap, palette.stone[0]);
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
  const L = [I[0], I[1], H.steel[0], I[3], H.steel[1], I[4]],
    J = E.grass,
    K = E.bark;
  function rubble(x, y, w, h, holes = true) {
    masonry(x, y, w, h, S, 2, 17);
    for (let j = 6; j < h - 4; j += 8)
      for (let i = 2; i < w - 6; i += dice(9, 21)) {
        let b = dice(3, 6);
        line(x + i, y + j, x + i + b, y + j, D[3]);
        line(x + i + 2, y + j - 1, x + i + b - 1, y + j - 1, S[1]);
      }
    if (holes)
      for (let j = 13; j < h - 7; j += 40)
        for (let i = 9; i < w - 10; i += 44) {
          box(x + i, y + j, 10, 9, S);
          rect(x + i + 2, y + j + 2, 7, 6, D[0]);
          line(x + i + 2, y + j + 8, x + i + 8, y + j + 8, S[4]);
        }
  }
  function lead(x, y, w, h) {
    box(x, y, w, h, L);
    each(round(h / 17), (i) => {
      let j = y + dice(3, h - 6),
        u = x + dice(3, w - 9);
      rect(u, j, 6, 2, L[3]);
      rect(u + 2, j - 2, 3, 2, L[3]);
    });
    box(x, y, 5, h, L, 3);
    line(x + 3, y + 1, x + 3, y + h - 2, L[4]);
    box(x, y + h - 5, w, 4, L);
  }
  function plank(x, y, w, h) {
    box(x, y, w, h, O);
    if (w > h) {
      line(x + 3, y + 2, x + w * 0.42, y + 2, O[1]);
      line(x + w * 0.38, y + h - 3, x + w - 3, y + h - 3, K[3]);
    } else {
      line(x + 2, y + 1, x + 2, y + h * 0.6, K[3]);
      line(x + w - 3, y + h * 0.36, x + w - 3, y + h - 1, O[1]);
    }
  }
  function shutter(x, y, w, h) {
    each(5, (i) => plank(x + (i * w) / 5, y, w / 5, h));
    for (let j of [y + 6, y + h - 11]) {
      box(x - 4, j, w * 0.75, 5, I);
      pin(x, j + 2);
      pin(x + w * 0.6, j + 2);
    }
    box(x + w - 7, y + h / 2, 10, 6, I);
    pin(x + w - 4, y + h / 2 + 3);
  }
  function turf(x, y, w, h) {
    each(w, (i) => {
      let d = round((0.27 + 0.71 * vnoise(i / 8, y)) * h);
      line(x + i, y - d, x + i, y, J[1]);
      line(x + i, y - d, x + i, y - d + 2, J[2]);
      if (i % 3 === 1) line(x + i, y - d, x + i - 4, y - d - dice(2, 6), J[dice(2, 3)]);
    });
  }
  function claw(x, y, d = 37) {
    each(3, (i) => {
      let u = x + i * 7,
        v = y + i * 3;
      d -= dice(0, 3);
      rod(u, v, u - d * 0.51, v + d, 4, D, 1);
      line(u + 2, v, u - d * 0.51 + 1, v + d + 3, S[4]);
      each(floor(d / 8), (j) => rect(u - j * 4 - 3, v + j * 8 + 4, 3, 1, S[2]));
      path(S[1], u - 6, v + 8, u - 9, v + 8, u - 11, v + 5);
    });
  }
  function scorch(x, y, r) {
    each(r * 2, (i) => {
      let q = (i - r) / r,
        d = round((1 - q * q) * r * (0.8 + 0.54 * vnoise(i / 5, x)));
      if (d < 1) return;
      each(d, (j) => px(x + i - r - j * 0.22, y - j, j < d * 0.57 ? D[0] : j < d * 0.8 ? K[1] : D[2]));
      if (i % 7 < 3) line(x + i - r - d * 0.1, y - d * 0.51, x + i - r - d * 0.1, y - d * 0.6, C[2]);
    });
  }
  function bone(x, y, u, v) {
    rod(x, y, u, v, 3, E.marble, 2);
    each(2, (i) => {
      ball(x, y + i * 3, 2, E.marble, 2);
      ball(u, v + i * 3, 2, E.marble, 2);
    });
  }
  function sticks(x, y, w, h) {
    each(w * 0.6, (i) => {
      let u = x + dice(1, w - 9),
        v = y - dice(1, h);
      rod(u, v, u + dice(8, 23), v + dice(-6, 6), dice(2, 4), i % 3 ? K : O, dice(1, 3));
    });
  }
  function mail(x, y, w, h) {
    each(h, (j) => each(w, (i) => rim(x + i * 4 + (j % 2) * 2, y + 3 * j, 2, I, 2, 0, tau, 1)));
  }
  function lash(x, y) {
    each(4, (i) => rod(x - 6, y + i * 2, x + 6, y + i * 2 - 5, 2, O, 3));
    rod(x - 3, y - 5, x + 3, y + 5, 2, K, 3);
  }
  // A doubled hoist, two narrow selvedges and a split fly. Leave the outline
  // and embroidered bell clear of the broad tabard tones the wind shades.
  function colours(x, y, w, h, split = 0) {
    const cloth = Z.tabard;
    each(w, (i) => {
      const bend = round(1.6 * sin((i * 6) / w) + (2 * i) / w);
      const notch = split ? round(split * (i / w) ** 2) : 0;
      const edge = i > w * 0.7 && i % 5 === 3 ? 2 : 0;
      for (let j = 0; j < h; j++) {
        const fray = i > w - 7 && j % 7 < 2 && i > w - 4 - (j % 7);
        if (fray || i >= w - round(notch * (1 - abs(j - h * 0.5) / (h * 0.5))) || j < edge) continue;
        const tone =
          j === 0 || j === h - 1
            ? 0
            : j === 2 || i === 2
              ? 3
              : j === h - 3 || i < 2
                ? 1
                : 2 + round(0.63 * sin(i * 0.23 + j * 0.055) - 0.25);
        px(x + i, y + j + bend, cloth[tone]);
      }
    });
    if (h >= 23) {
      const u = x + round(w * 0.29),
        v = y + 6;
      turn(u, v, Z.ragB, [0, 1, 3, 4, 8, 5, 11, 7, 13, 7], 2);
      line(u - 6, v + 10, u + 6, v + 10, Z.gambeson[2]);
      ball(u, v + 14, 2, Z.ragB);
    }
  }
  return { ...s, colours, L, J, K, rubble, lead, plank, shutter, turf, claw, scorch, bone, sticks, mail, lash };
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

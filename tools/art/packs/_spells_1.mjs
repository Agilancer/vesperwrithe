// Spell painters, part one: fire and ice. Each P[id](add) adds frames: add(part, img, ox, oy). See _spellkit.mjs.
import { E, H, Z, INK, Img, clamp, lerp, hash, rad, fbm, vnoise, R, TAU, smooth, curve, heat, loopN, fireImg, clean, dropSmall, outline, facets, rim, rockPts, strip, oval, puff, burnPuff, crystal, splinter, star, ray, steps, erode, withEcho, streaks } from './_spellkit.mjs';
export const P = {};
const F = E.flame;
const box = (...a) => new Img(...a);
// embers: small hard flecks thrown clear of a fire, each two to four pixels, drawn along the way it goes
const flecks = (img, n, seed, at, cols) => { for (let k = 0; k < n; k++) { const [x, y, a, l] = at(k), c = cols[Math.floor(hash(k, seed, 3) * cols.length)], ux = Math.cos(a), uy = Math.sin(a); img.rect(Math.round(x), Math.round(y), 2, 2, c); for (let j = 1; j <= l; j++) img.px(Math.round(x - ux * j * 1.2), Math.round(y - uy * j * 1.2), c); } return img; };

// ================================================================ FIRE
// ---- EMBER: a tongue of fire stood up in the palm; a comet with a white heart; a hard star, then a rolling ball
P.ember = (add) => {
  for (let i = 0; i < 3; i++) { const hf = heat(20, 26), k = [0.6, 0.85, 1.05][i], t = i / 3; hf.lick(10, 21, -90, 4.4 * k, 18 * k, t, 2, { whip: 0.6 }).lick(7.5, 21, -104, 2.4 * k, 10 * k, t, 5, { whip: 0.8 }).lick(12.6, 21, -76, 2.4 * k, 12 * k, t, 9, { whip: 0.8 }); hf.blob(10, 20, 5 * k, 3.4 * k, 1.15); add('hand', fireImg(hf), 10, 19); }
  for (let i = 0; i < 4; i++) {
    const t = i / 4, W = 46, HH = 24, hx = 37, cy = 12;
    withEcho(add, 'ball', (k, g) => {
      const hf = heat(W, HH), tail = (a, w, l, s, pk) => hf.lick(hx - 2, cy, 180 + a, w, l, t, s, { whip: 0.5, peak: pk });
      if (g) { tail(-4, 5 * k + 1, 30 * k + 6, 2, 0.75 * k + 0.1); tail(9, 3, 24 * k + 4, 6, 0.6 * k); if (g === 2) hf.eat(0.12, 9 + i, 6, 0.5); return clean(hf.img(g === 1 ? [F[0], F[1], F[2]] : [E.carpet[1], F[0], F[1]], g === 1 ? [0.05, 0.24, 0.46] : [0.04, 0.12, 0.3])); }
      tail(-7, 3.6, 28, 5, 0.85); tail(8, 3.4, 24, 9, 0.85); tail(0, 6.2, 34, 2, 1.0);
      hf.blob(hx - 0.5, cy, 7.4, 6.8, 1.5, 0.75);
      const im = fireImg(hf, [0.05, 0.2, 0.36, 0.56, 0.78, 1.02]); flecks(im, 3, i, (q) => [6 + hash(q, i, 1) * 18, cy + (hash(q, i, 2) - 0.5) * 15, 0, 2], [F[2], F[1], F[3]]); return im;
    }, hx, cy);
  }
  const c = 28; for (let i = 0; i < 6; i++) {
    const im = box(56, 56);
    if (i === 0) { star(im, c, c, 26, 12, 12, 8, [F[2], F[3], F[4], F[5], F[5]], { sharp: 0.55, wide: 0.42, gain: 1.9 }); im.ellipse(c, c, 7, 7, F[5]); }
    if (i >= 1 && i <= 4) {
      const g = [0, 0.62, 0.9, 1.04, 1.1][i], hot = [0, 1.42, 1.02, 0.66, 0.36][i], up = [0, 0, 1, 3, 6][i], L0 = [];
      for (let k = 0; k < 9; k++) { const a = rad(k * 40 + 14 + i * 5), r = (10 + 4 * hash(k, 3, 1)) * g; L0.push([c + Math.cos(a) * r * 1.05, c - up + Math.sin(a) * r * 0.92, (6.4 + 2.6 * hash(k, 4, 1)) * (0.7 + 0.3 * g), k]); }
      L0.push([c, c - up, 11 * g, 20]); L0.sort((a, b) => (b[3] === 20 ? -1 : a[1] - b[1]));
      if (i <= 2) { const hf = heat(56, 56); for (let k = 0; k < 9; k++) { const a = -90 + k * 40 + 22 + (i - 1) * 6; hf.lick(c + Math.cos(rad(a)) * 7 * g, c - up + Math.sin(rad(a)) * 7 * g, a, 3.6, (i === 1 ? 17 : 21) + 4 * hash(k, i, 7), k / 9, k, { whip: 0.4 }); } im.blit(fireImg(hf), 0, 0); }
      for (const [x, y, r, s] of L0) burnPuff(im, x, y, r, hot + (s === 20 ? 0.12 : 0), c, c - up + 2, { seed: s, die: i === 4 ? 0.62 : i === 3 ? 0.18 : 0, ramp: i === 4 ? [R.soot[2], R.soot[3], F[0], F[1], F[2]] : R.ball });
    }
    if (i === 5) for (let k = 0; k < 5; k++) puff(im, c + (k - 2) * 7, c - 12 - 5 * hash(k, 1, 1) + Math.abs(k - 2) * 3, 5.4 + 2 * hash(k, 2, 1), R.soot.slice(1, 5), { die: 0.42 + 0.08 * k, seed: k });
    if (i >= 2) flecks(im, [0, 0, 7, 9, 7, 5][i], 3, (k) => { const a = rad(k * 51 + 20), r = [0, 0, 21, 24, 25, 25][i] * (0.7 + 0.3 * hash(k, 5, 5)); return [c + Math.cos(a) * r, c + Math.sin(a) * r * 0.9 - i, a, i < 4 ? 2 : 1]; }, i < 4 ? [F[3], F[2], F[4]] : [F[1], F[2], F[0]]);
    clean(im); add('burst', im, c, c);
  }
  scorch(add, 'scorch', 30, 7, 5, 3);
};
// a burn on the floor: soot in a ragged ellipse, its cracks still lit; it cools, then breaks up
function scorch(add, part, w, h, seed, veins) {
  const cx = w / 2, cy = h / 2, base = (glow, eat) => { const im = box(w, h);
    im.fill(0, 0, w - 1, h - 1, (x, y) => { const d = Math.hypot((x + 0.5 - cx) / (w / 2), (y + 0.5 - cy) / (h / 2)) + (vnoise(x / 3, y / 1.6, seed) - 0.5) * 0.5; return d < 0.66 ? INK : d < 0.86 ? R.soot[1] : d < 0.98 ? R.soot[2] : 0; });
    for (let k = 0; k < veins && glow; k++) { let x = cx + (k - (veins - 1) / 2) * (w * 0.24), y = 1 + hash(k, seed, 2) * (h - 3); const c = [0, F[0], F[1], F[2]][glow]; for (let j = 0; j < 5 + glow * 2; j++) { im.px(x | 0, y | 0, c); if (glow === 3 && j < 4) im.px(x | 0, (y | 0) + 1, F[1]); x += 1; if (hash(j, k, seed) > 0.62) y += hash(j, k, 9) > 0.5 ? 1 : -1; } }
    return eat ? erode(im, eat, seed, 3.2, 0.5) : im; };
  add(part, base(3, 0), cx, cy); add(part, base(1, 0), cx, cy); add(part, base(0, 0.36), cx, cy); add(part, base(0, 0.6), cx, cy);
}

// ---- CINDER RAIN: a falling mountain wrapped in fire; a white dome, a rolling column and its cap, then soot
P.cinderrain = (add) => {
  const D = [0.5, 0.866], ang = (Math.atan2(-D[1], -D[0]) * 180) / Math.PI;   // the way the tail streams
  for (let i = 0; i < 3; i++) {
    const W = 168, HH = 196, hx = 132, hy = 160, t = i / 3, hf = heat(W, HH), im = box(W, HH), tl = (off, da, w, l, s, pk) => hf.lick(hx - D[1] * off, hy + D[0] * off, ang + da, w, l, t, s, { whip: 0.32, peak: pk, p: 1.7 });
    for (let k = 0; k < 6; k++) { const d = 92 + k * 15 + t * 15, s = k + 1 - 0; puff(im, hx - D[0] * d + (hash(k, 7, 1) - 0.5) * 12, hy - D[1] * d + (hash(k, 7, 2) - 0.5) * 8, 7 + 3 * hash(k, 7, 3) - k * 0.5, R.soot.slice(0, 4), { seed: s, die: 0.15 + (k + t) * 0.13 }); }
    tl(-13, 7, 8, 84, 3, 0.8); tl(14, -7, 8, 78, 7, 0.8); tl(-6, 3, 12, 124, 5, 0.92); tl(7, -3, 12, 116, 11, 0.92); tl(0, 0, 17, 150, 2, 1.02);
    hf.blob(hx, hy, 27, 27, 1.3, 0.62);
    hf.brush(oval(hx, hy, 21, 21, -42, 168), (u) => 5.4 * Math.sin(u * Math.PI) + 1, 1.25, { p: 1.2 });                 // the white bow of air it drives before it
    im.blit(fireImg(hf, [0.05, 0.19, 0.36, 0.56, 0.78, 0.98]), 0, 0);
    const rk = rockPts(hx - 2, hy - 3, 19, 8, 0.12, 4, 12 + i * 15), rr = [INK, E.earth[2], E.earth[3], E.earth[4], E.earth[5], Z.dirt[4], Z.gambeson[2]], ro = box(W, HH); facets(ro, rk, [hx - 5, hy - 7], rr, { bias: -0.4 });
    for (let k = 0; k < 4; k++) { const a = rad(-20 + k * 48 + i * 14), p0 = [hx - 2, hy - 3]; let x = p0[0] + Math.cos(a) * 19, y = p0[1] + Math.sin(a) * 19; for (let j = 0; j < 17; j++) { const X = Math.round(x), Y = Math.round(y); if (ro.a(X, Y)) { ro.px(X, Y, j < 5 ? F[4] : j < 9 ? F[3] : F[2]); if (j < 6 && ro.a(X, Y + 1)) ro.px(X, Y + 1, F[2]); } x -= Math.cos(a + (hash(j, k, 4) - 0.5) * 1.8) * 1.1; y -= Math.sin(a + (hash(j, k, 4) - 0.5) * 1.8) * 1.1; } }
    const src = Img.from(ro); for (let y = 0; y < HH; y++) for (let x = 0; x < W; x++) if (src.a(x, y) && (!src.a(x + 1, y) || !src.a(x, y + 1) || !src.a(x + 1, y + 1))) ro.px(x, y, F[3]);   // its leading face is melting
    im.blit(ro, 0, 0); flecks(im, 9, i + 3, (k) => { const d = 24 + hash(k, i, 1) * 96, o = (k & 1 ? 1 : -1) * (12 + 12 * hash(k, i, 2)) * (1 - d / 170); return [hx - D[0] * d - D[1] * o, hy - D[1] * d + D[0] * o, rad(ang + 180), 4]; }, [F[3], F[2], F[1]]);
    add('meteor', im, hx, hy);
  }
  for (let i = 0; i < 3; i++) { const hf = heat(34, 48), t = i / 3, hx = 27, hy = 40; hf.lick(hx, hy, ang, 5, 38, t, 3, { whip: 0.5 }).lick(hx - 2, hy, ang + 9, 3, 24, t, 8, { whip: 0.6, peak: 0.85 }).blob(hx, hy, 6, 6, 1.35, 0.7); add('cinder', fireImg(hf), hx, hy); }
  // the blast
  const W = 190, HH = 196, cx = 95, gy = 190;
  for (let i = 0; i < 8; i++) {
    const im = box(W, HH), hf = heat(W, HH);
    if (i === 0) {   // everything goes white: a dome of light the width of what it kills, spikes out of it
      hf.stamp((x, y) => { const dx = x - cx, dy = gy - y; if (dy < 0) return 0; const a = Math.atan2(dy, dx), sp = 1 + 0.38 * Math.pow(Math.abs(Math.sin(a * 6.5 + 0.6)), 6) + 0.16 * Math.pow(Math.abs(Math.sin(a * 11)), 4), d = Math.hypot(dx / 74, dy / 74) / sp; return d < 1 ? 1.25 - d * 1.15 : 0; }, 0, 60, W, HH);
      im.blit(clean(hf.img([F[1], F[2], F[3], F[4], F[5]], [0.08, 0.15, 0.27, 0.45, 0.7])), 0, 0);   // (its white heart is half of it: a round white sun hides who it falls on)
    } else {
      const u = i / 7, rise = [0, 58, 96, 118, 130, 138, 146, 152][i], cr = [0, 58, 62, 60, 56, 52, 46, 40][i], hot = [0, 1.32, 1.0, 0.8, 0.56, 0.34, 0.2, 0.1][i], die = [0, 0, 0, 0.1, 0.26, 0.5, 0.72, 0.9][i], lumps = [];
      const ramp = i >= 5 ? [R.soot[0], R.soot[1], R.soot[2], E.carpet[1], F[0], F[1], F[2]] : i === 4 ? [R.soot[0], R.soot[1], E.carpet[1], F[0], F[1], F[2], F[3]] : R.ball, cy = gy - rise;
      // the skirt along the floor
      for (let k = -4; k <= 4; k++) { const s = Math.abs(k) / 4, x = cx + k * (13 + i * 1.7), r = (16 - s * 6) * [0, 1, 1.1, 1.08, 0.98, 0.9, 0.8, 0.66][i]; lumps.push([x, gy - r * 0.72, r, 40 + k, -0.06, cx, gy - 20]); }
      // the stem
      const stem = i >= 6 ? 0 : 11; for (let k = 0; k < stem; k++) { const y = lerp(gy - 12, cy + 10, k / 10), r = (i < 2 ? 20 : [0, 0, 18, 15.5, 13, 10][i]) * (1.12 - 0.36 * Math.sin((k / 10) * Math.PI)) * (0.88 + 0.24 * hash(k, i, 6)); lumps.push([cx + Math.sin(k * 2.1 + i * 0.9) * 3.4, y, r, 60 + k + i, 0.18, cx, y + 4]); }
      // the cap: a ring of lumps turned over on itself, its underside the hottest of it
      for (let k = 0; k < 13; k++) { const a = (k / 13) * TAU + i * 0.13, back = Math.sin(a) < 0, x = cx + Math.cos(a) * cr * 0.78, y = cy - Math.sin(a) * -cr * 0.2 - (back ? 9 : 0) - (1 - Math.abs(Math.cos(a))) * cr * 0.14, r = cr * (0.27 + 0.1 * hash(k, 8, 1)) + (back ? 1 : 2); lumps.push([x, y, r, k, back ? 0.05 : -0.04, cx, cy + cr * 0.32, back ? 0 : 2]); }
      lumps.push([cx, cy - cr * 0.3, cr * 0.5, 33, 0.02, cx, cy + 12, 1]);
      lumps.sort((a, b) => (a[7] || 0) - (b[7] || 0) || a[1] - b[1]);
      if (i <= 3) for (let k = 0; k < 9; k++) hf.lick(cx + (k - 4) * (15 + i * 3), gy, -90 + (k - 4) * 7, 6.4 - Math.abs(k - 4) * 0.4, [0, 58, 42, 28][i] * (1 - Math.abs(k - 4) * 0.13), k / 9 + i * 0.3, k + 2, { whip: 0.7 });
      if (i <= 3) im.blit(fireImg(hf), 0, 0);
      if (i === 1) { for (let k = 0; k < 11; k++) { const a = 180 + 12 + k * 15.6; ray(im, cx, gy - 34, a, 26, 84 + 14 * hash(k, 3, 3), 5, 0.3, [F[2], F[3], F[5]]); } }
      for (const [x, y, r, s, dh, fx, fy] of lumps) burnPuff(im, x, y, r, hot + dh, fx, fy, { seed: s, die, ramp });
      if (i >= 5) for (let k = 0; k < 5; k++) puff(im, cx + (k - 2) * cr * 0.42, cy - cr * 0.34 + Math.abs(k - 2) * 5, cr * 0.3, R.soot.slice(0, 5), { die: die - 0.1, seed: k + 3 });
      flecks(im, [0, 10, 16, 18, 14, 10, 7, 4][i], 11, (k) => { const a = rad(-14 - k * 9.4), r = lerp(40, 92, clamp(u * 1.7)) * (0.72 + 0.35 * hash(k, 6, 6)); return [cx + Math.cos(a) * r, gy - 40 + Math.sin(a) * r * 1.2 + u * u * 40 * hash(k, 2, 2), a, i < 4 ? 3 : 1]; }, i < 4 ? [F[4], F[3], F[2]] : [F[2], F[1], F[0]]);
    }
    clean(im); add('blast', im, cx, gy);
  }
  // where it lands: the floor thrown up in a ring, rock and fire
  for (let i = 0; i < 5; i++) { const im = box(80, 40), hf = heat(80, 40), g = [0.5, 0.85, 1, 1, 0.9][i]; if (i < 4) { for (let k = 0; k < 9; k++) hf.lick(40 + (k - 4) * 7.4 * g, 36, -90 + (k - 4) * 9, 4, [26, 28, 20, 11][i] * (1 - Math.abs(k - 4) * 0.12), k * 0.2 + i * 0.25, k, { whip: 0.6 }); im.blit(fireImg(hf), 0, 0); } for (let k = 0; k < 9; k++) { const s = (k - 4) / 4, r = 3.6 + hash(k, 2, 2) * 2.6, y = 34 - [7, 17, 15, 6, 0][i] * (1 - Math.abs(s) * 0.5) * (0.6 + 0.6 * hash(k, 3, 3)), x = 40 + s * 33 * g, one = box(80, 40); facets(one, rockPts(x, y, r, 6, 0.2, k, i * 40 + k * 30), [x - 1, y - 1], [E.earth[2], E.earth[3], E.earth[4], E.earth[5], Z.dirt[4]]); im.blit(outline(one, INK, i < 4 ? F[0] : null), 0, 0); } add('land', im, 40, 36); }
  for (let i = 0; i < 4; i++) { const hf = heat(28, 32), t = i / 4; hf.lick(14, 29, -90, 5.4, 22 + 3 * Math.sin(t * TAU), t, 1).lick(8, 30, -100, 3.4, 14 + 3 * Math.cos(t * TAU), t, 4, { whip: 0.9 }).lick(20, 30, -80, 3.4, 12 + 4 * Math.sin(t * TAU + 1), t, 8, { whip: 0.9 }); hf.blob(14, 29, 10, 3.4, 0.9); add('fire', fireImg(hf), 14, 30); }
  for (let i = 0; i < 4; i++) { const im = box(14, 14); facets(im, rockPts(7, 7, 5, 6, 0.18, i + 2, i * 33), [6, 5], [E.earth[2], E.earth[3], E.earth[4], E.earth[5], Z.dirt[4]]); im.px(8, 8, F[2]).px(9, 8, F[3]).px(9, 9, F[2]); outline(im, INK, F[0]); add('rock', im, 7, 7); }
  crater(add, 'crater', 84, 13, 4, [F[2], F[1], F[0]], [E.earth[2], E.earth[3], E.earth[4], E.earth[5]]);
  scorch(add, 'scorch', 24, 5, 9, 2);
};
// a hole in the floor: its dark inside, a broken lip with its near edge lit, cracks run out of it; the glow in it dies
export function crater(add, part, w, h, n, glow, st) {
  const cx = w / 2, cy = h * 0.46; for (let i = 0; i < n; i++) {
    const im = box(w, h); for (let k = 0; k < 7; k++) { const s = k % 2 ? 1 : -1, a = (k * 0.21 + 0.1) * s; let x = cx + s * w * 0.3, y = cy + Math.sin(a * 3) * h * 0.2; for (let j = 0; j < w * 0.2; j++) { im.px(x | 0, y | 0, j < 5 && i < 2 ? glow[i + 1] || glow[2] : INK); x += s; if (hash(j, k, 5) > 0.7) y += (hash(j, k, 6) - 0.5) * 2.4; } }
    im.fill(0, 0, w - 1, h - 1, (x, y) => { const d = Math.hypot((x + 0.5 - cx) / (w * 0.36), (y + 0.5 - cy) / (h * 0.42)) + (vnoise(x / 4, y / 2, 3) - 0.5) * 0.34; if (d < 0.6) return i < 2 && d < 0.4 - i * 0.12 ? glow[i] : INK; if (d < 0.74) return i < 3 ? (i < 2 ? glow[2] : R.soot[1]) : R.soot[0]; if (d < 1) return y + 0.5 > cy ? st[(x >> 2) % 3 === 0 ? 3 : 2] : st[0]; return 0; });
    add(part, i === n - 1 ? erode(im, 0.42, 5, 3.4, 0.5) : im, cx, cy);
  }
}

// ---- PYRE: a brand burnt into the floor, and a lance of fire that stands up out of it to the roof
P.pyre = (add) => {
  for (let i = 0; i < 4; i++) {
    const W = 72, HH = 26, cx = 36, cy = 17, im = box(W, HH), u = (i + 1) / 4, c = [[F[0], F[1]], [F[1], F[2]], [F[2], F[3]], [F[3], F[5]]][i];
    im.ellipse(cx, cy, 28, 6.4, (x, y) => (Math.hypot((x + 0.5 - cx) / 28, (y + 0.5 - cy) / 6.4) < 0.72 ? (i > 1 ? E.carpet[1] : INK) : E.carpet[0]));
    strip(im, oval(cx, cy, 31, 7.4, 90, 360 * u), 1.5, (uu, s) => (s > 0.1 ? c[1] : c[0])); strip(im, oval(cx, cy, 20, 4.6, -90, 360 * u), 0.8, () => c[0]);
    for (let k = 0; k < 6; k++) if (k / 6 < u) { const a = rad(90 + k * 60), a2 = rad(90 + (k + 2) * 60); im.line(Math.round(cx + Math.cos(a) * 20), Math.round(cy + Math.sin(a) * 4.6), Math.round(cx + Math.cos(a2) * 20), Math.round(cy + Math.sin(a2) * 4.6), c[0]); }
    const hf = heat(W, HH); for (let k = 0; k < 9; k++) { const a = rad(90 + k * 40); if (k / 9 >= u) continue; hf.lick(cx + Math.cos(a) * 31, cy + Math.sin(a) * 7.4 + 1, -90, 2.3, (6 + 7 * u) * (0.7 + 0.5 * hash(k, i, 2)), k * 0.3 + i * 0.25, k, { whip: 0.8 }); } im.blit(fireImg(hf), 0, 0); add('sigil', im, cx, cy);
  }
  const W = 84, HH = 190, cx = 42, by = 184;
  for (let i = 0; i < 9; i++) {
    const im = box(W, HH), hf = heat(W, HH), t = (i * 0.37) % 1, top = [40, 0, 0, 0, 0, 0, 0, 30, 70][i], hw = [27, 23, 21, 22, 21, 20, 16, 11, 7][i], pk = [1.55, 1.3, 1.18, 1.16, 1.14, 1.08, 0.94, 0.8, 0.62][i];
    if (i < 8) hf.stamp((x, y) => {   // the body: hot threads running up inside it, its edge torn into tongues
      const v = (by - y) / (by - top); if (v < 0 || v > 1.02) return 0; if (i && y < 11) return 0; const sway = (loopN(1, y / 44, 0, 0, 0, 5, 2) - 0.5) * 9 * v + Math.sin(v * 6 - i * 1.9) * 2.4 * v, w = hw * (0.74 + 0.26 * Math.pow(Math.abs(v - 0.5) * 2, 2)) * (v < 0.06 ? 1.25 - v * 4 : 1) * (0.86 + 0.34 * fbm(3.1, (y + i * 23) / 15, x < cx ? 3 : 9, 2)) * (i || v < 0.72 ? 1 : Math.sqrt(Math.max(0, (1 - v) / 0.28))), d = Math.abs(x - cx - sway) / w; if (d >= 1) return 0;
      const th = fbm(x / 6.5, (y + i * 31) / 26, 7, 2); return pk * (1.02 - Math.pow(d, 1.7) * 0.92) - (th - 0.42) * (i ? 0.95 : 0.5) - v * (i ? 0.16 : 0.02);
    }, 0, top, W, by);
    if (!i) for (let k = 0; k < 5; k++) hf.lick(cx + [-18, -9, 3, 12, 20][k], [70, 62, 64, 62, 72][k], -90 + [-7, -5, 1, 4, 9][k], [8, 10, 15, 9, 7][k], [30, 38, 66, 47, 24][k], k * 0.23, k, { whip: 0.3, peak: 1.5, p: 2 });
    if (i < 7) for (let k = 0; k < 8; k++) { const sd = k & 1 ? 1 : -1, y = by - 14 - ((k * 23 + i * 29) % (by - top - 24)); hf.lick(cx + sd * hw * 0.62, y, -90 + sd * 24, 4.2, 24 + 10 * hash(k, i, 5), t + k * 0.13, k, { whip: 0.4, curl: -sd * 0.7, peak: 0.86 }); }
    if (i < 7) for (let k = 0; k < 7; k++) hf.lick(cx + (k - 3) * 9, by + 2, -90 + (k - 3) * 15, 4.6, [44, 36, 30, 28, 30, 26, 18][i] * (1 - Math.abs(k - 3) * 0.1), t + k * 0.21, k + 20, { whip: 0.6 });
    if (i >= 6) hf.eat([0.34, 0.66, 0.84][i - 6], 5 + i, 9, 2.6);
    if (i >= 7) for (let k = 0; k < 5; k++) hf.lick(cx + [-17, -9, -1, 9, 15][k], by + 1, -90 + (k - 2) * 5, [2.4, 3.4, 4, 3, 2.2][k], (i === 7 ? 22 : 11) * [0.5, 0.8, 1, 0.66, 0.44][k], t + k * 0.2, k, {});
    im.blit(fireImg(hf, i === 0 ? [0.05, 0.14, 0.32, 0.64, 1.02, 1.3] : [0.05, 0.2, 0.38, 0.6, 0.85, 1.04]), 0, 0);   // a narrow white core, gold round it
    if (i >= 1 && i < 7) for (let k = 0; k < 5; k++) burnPuff(im, cx + [-20, 21, 12, -9, 2][k] * (0.86 + i * 0.05), [27, 24, 15, 17, 12][k] + ((i + k) % 3), [7.5, 8.5, 10, 11.5, 9.5][k], [0, 1.0, 0.8, 0.72, 0.6, 0.5, 0.36][i], cx, 26, { seed: k + i, die: i > 4 ? (i - 4) * 0.25 : 0 });   // it breaks on the air and rolls over
    if (i >= 7) for (let k = 0; k < 4; k++) puff(im, cx + [-12, 9, -2, 16][k], [26, 20, 14, 34][k] - i, [8, 9, 7, 6][k], R.soot.slice(0, 4), { die: 0.3 + (i - 7) * 0.3 + k * 0.06, seed: k });
    flecks(im, i === 0 ? 0 : 9, i, (k) => [cx + (hash(k, i, 1) - 0.5) * 72, 14 + hash(k, i, 2) * 150, -Math.PI / 2, 3], [F[3], F[2], F[1]]);
    clean(im); add('pillar', im, cx, by - 6 + 0);
  }
  for (let i = 0; i < 4; i++) { const im = box(38, 34); for (let k = 0; k < 4; k++) puff(im, 19 + [-9, 8, 1, -2][k], 18 + [2, 1, -6, 5][k], [8, 7.6, 9, 7][k], R.soot.slice(0, 4 + (i < 2 ? 1 : 0)), { die: [0.12, 0.4, 0.62, 0.8][i] + k * 0.04, seed: k + 2 }); add('smoke', im, 19, 17); }
  scorch(add, 'scorch', 54, 8, 14, 5);
};

// ---- COAL RING: burning coals leap out of him, and two breakers of flame run away along the floor
P.coalring = (add) => {
  for (let i = 0; i < 2; i++) { const hf = heat(16, 22), im = box(16, 22); hf.lick(8, 15, -90 + (i ? 10 : -10), 4.4, 15, i * 0.5, 3); im.blit(fireImg(hf), 0, 0); facets(im, rockPts(8, 16, 4, 6, 0.16, 5 + i, i * 30), [7, 15], [E.carpet[0], E.carpet[1], F[0], F[1], F[2]]); outline(im, E.carpet[0]); add('coal', im, 8, 16); }
  for (let i = 0; i < 6; i++) {
    const rx = [12, 26, 40, 52, 62, 68][i], ry = rx * 0.24, W = 156, HH = 64, cx = 78, cy = 44, im = box(W, HH), front = heat(W, HH), back = heat(W, HH), h = [22, 24, 20, 14, 9, 5][i], n = 10 + i * 4;
    for (let k = 0; k < n; k++) { const a = (k / n) * TAU + i, s = Math.sin(a), hf = s > 0 ? front : back; hf.lick(cx + Math.cos(a + (hash(k, i, 5) - 0.5) * 0.16) * rx, cy + s * ry + 1, -90 + Math.cos(a) * 26 + (hash(k, i, 6) - 0.5) * 26, 4.4 - i * 0.3, h * (0.5 + 0.95 * hash(k, i, 1)) * (s > 0 ? 1 : 0.7), k * 0.37, k, { whip: 0.7 }); }
    im.blit(fireImg(back, [0.05, 0.26, 0.5, 0.78, 1.05, 1.4]), 0, 0); strip(im, oval(cx, cy, rx, ry), i < 4 ? 1.7 : 1, (u, s) => (i > 4 ? F[1] : s > 0.2 ? F[4] : F[2]), { keep: i > 3 ? (u) => fbm(u * 14, 1, 3, 1) > 0.34 + (i - 4) * 0.16 : null }); im.blit(fireImg(front), 0, 0);
    clean(im); add('ring', im, cx, cy);
  }
  for (let i = 0; i < 4; i++) {   // a breaker: a wall of fire hot down its hollow front, its crest thrown forward, tongues torn off its back
    const W = 62, HH = 58, bx = 32, by = 54, t = i / 4, hf = heat(W, HH), sw = Math.sin(t * TAU), cw = Math.cos(t * TAU), top = 42 + 2 * sw;
    const front = curve([[15, 0], [9, 0.2], [8 + sw, 0.45], [12 + cw, 0.7], [20 + sw, 0.88], [25, 1]]), back = curve([[-23, 0], [-18, 0.2], [-12, 0.45], [-4, 0.7], [7, 0.9], [22, 1.04]]);
    hf.stamp((x, y) => { const v = (by - y) / top; if (v < 0 || v > 1.02) return 0; const xf = bx + front(v)[0], xb = bx + back(v)[0], d = (xf - x) / Math.max(1.5, xf - xb); if (d < 0 || d > 1) return 0; const th = fbm(d * 5 - v * 2.2, (v * 2 - t) * 1.0 + d, 5 + i, 2); return Math.min(1, 0.12 + d * 5.5) * (1.2 - Math.pow(d, 0.85) * 0.86) - (th - 0.45) * 0.55 - v * 0.12; }, 0, 0, W, by);
    for (let k = 0; k < 5; k++) { const v = 0.12 + k * 0.19, x = bx + back(v)[0] + 5; hf.lick(x, by - v * top, -128 + k * 11, 4.6 - k * 0.4, 17 + 8 * hash(k, i, 1), t + k * 0.27, k, { whip: 0.5, curl: 0.35, peak: 0.74 }); }
    hf.lick(bx + 14, by - top + 6, -52, 3.4, 18, t, 3, { whip: 0.4, curl: 0.6, peak: 0.86 }); hf.lick(bx + 21, by - top + 5, 34, 2.6, 13, t, 6, { whip: 0.4, curl: 0.7, peak: 0.95 });
    for (let k = 0; k < 4; k++) hf.lick(bx + 4 + k * 5, by + 1, -80 + k * 13, 3.8, [22, 15, 12, 9][k] + 3 * Math.sin(t * TAU + k * 2), t + k * 0.3, k + 9, { whip: 0.6, peak: 1.05 });
    const im = fireImg(hf); flecks(im, 5, i, (k) => [bx - 28 + hash(k, i, 1) * 26, by - 50 + hash(k, i, 2) * 22, rad(-60), 2], [F[3], F[2]]); add('wall', im, bx - 2, by);
  }
  scorch(add, 'scorch', 36, 6, 21, 4);
};

// ================================================================ ICE
const I = E.ice;
// a stand of crystals on a floor: tallest in the middle, each leaning away from it
const stand = (im, cx, by, n, r, h, seed, o = {}) => { const list = Array.from({ length: n }, (_, k) => { const s = n === 1 ? 0 : (k / (n - 1)) * 2 - 1; return [s, (1 - Math.abs(s) * 0.62) * (0.74 + 0.4 * hash(k, seed, 1))]; }).sort((a, b) => Math.abs(b[0]) - Math.abs(a[0])); for (const [s, k] of list) crystal(im, cx + s * r * 0.72, by, cx + s * r * 1.06 + s * h * k * 0.34, by - h * k, (o.w ?? 2.6) * (0.7 + 0.5 * k), { sh: 0.6, ...o }); return im; };
// breath of frost: small lit lumps
const mist = (im, list, die, ramp = [I[3], I[4], I[5], I[6]]) => { list.forEach(([x, y, r], k) => puff(im, x, y, r, ramp, { die: clamp(die + k * 0.03), seed: k + 5, sq: 0.8 })); return im; };

// ---- FROST SHARD: a flower of frost opens in the palm; three long blades of ice, each a glazier's lance
P.frostshard = (add) => {
  for (let i = 0; i < 3; i++) { const im = box(30, 30), r = [6, 10, 13][i]; for (let k = 0; k < 6; k++) { const a = rad(k * 60 - 90 + i * 8), x = 15 + Math.cos(a) * r, y = 15 + Math.sin(a) * r; im.line(15, 15, Math.round(x), Math.round(y), I[4]); if (i) for (const b of [-0.8, 0.8]) for (const f of i > 1 ? [0.5, 0.8] : [0.62]) im.line(Math.round(15 + Math.cos(a) * r * f), Math.round(15 + Math.sin(a) * r * f), Math.round(15 + Math.cos(a) * r * f + Math.cos(a + b) * r * 0.3), Math.round(15 + Math.sin(a) * r * f + Math.sin(a + b) * r * 0.3), I[5]); crystal(im, 15, 15, 15 + Math.cos(a) * r * 0.62, 15 + Math.sin(a) * r * 0.62, 1.9, { foot: 0.3 }); } im.rect(14, 14, 2, 2, H.steel[4]); add('hand', im, 15, 15); }
  const W = 100, HH = 56, tx = 92, ty = 28;
  for (const deg of [-14, 0, 14]) for (let i = 0; i < 2; i++) {
    const c = Math.cos(rad(deg)), s = Math.sin(rad(deg)), at = (d, o) => [tx - c * d - s * o, ty - s * d + c * o];
    withEcho(add, 'shard', (k, g) => {
      const im = box(W, HH); if (g) { for (let j = 0; j < (g === 1 ? 6 : 4); j++) { const d = 8 + j * (g === 1 ? 9 : 14) + 5 * hash(j, i, g), o = (hash(j, i, 4 + g) - 0.5) * 11, l = g === 1 ? 14 : 8, a = at(d, o), b = at(d + l, o * 1.1); im.line(Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), g === 1 ? I[4] : I[3]); if (g === 1) im.line(Math.round(a[0]), Math.round(a[1]) + 1, Math.round(b[0]), Math.round(b[1]) + 1, I[3]); } return im; }
      for (let j = 0; j < 5; j++) { const d = 48 + j * 9 + i * 4, o = Math.sin(j * 2.2 + i * 1.7) * 6.5, p = at(d, o); puff(im, p[0], p[1], 5.2 - j * 0.6, [I[3], I[4], I[5], I[6]], { die: 0.16 + j * 0.15, seed: j + i * 5, sq: 0.8 }); }
      for (const [d0, l, o, w] of [[12, 30, -6.6, 2], [16, 26, 6.4, 1.8]]) { const a = at(d0 + l, o * 0.7), b = at(d0, o); crystal(im, a[0], a[1], b[0], b[1], w, { sh: 0.6, foot: 0.2 }); }
      const a = at(50, 0), b = at(0, 0); crystal(im, a[0], a[1], b[0], b[1], 5.2, { sh: 0.66, foot: 0.16 });
      for (let j = 0; j < 3; j++) { const p = at(54 + j * 11, (j & 1 ? 1 : -1) * (5 + j * 2 + i * 2)); splinter(im, p[0], p[1], 3, j * 3 + i * 2); }
      outline(im, I[1]); return im;
    }, tx, ty);
  }
  const c = 42; for (let i = 0; i < 6; i++) {
    const im = box(84, 84), r = [0, 20, 28, 34, 38, 40][i];
    if (i === 0) { star(im, c, c, 36, 18, 12, 0, [I[4], I[5], I[6], H.steel[4], H.steel[4]], { sharp: 0.52, wide: 0.36, gain: 1.9 }); im.ellipse(c, c, 8, 8, H.steel[4]); }
    if (i >= 2 && i <= 4) mist(im, Array.from({ length: 6 }, (_, k) => { const a = rad(k * 60 + 12), d = r * 0.5; return [c + Math.cos(a) * d, c + Math.sin(a) * d * 0.8, [0, 0, 8, 8.6, 8][i]]; }), [0, 0, 0.2, 0.5, 0.76][i]);
    if (i >= 1 && i <= 3) for (let k = 0; k < 12; k++) { const a = rad(k * 30 + 9), l = r * (k & 1 ? 0.78 : 1.06), r0 = [3, 12, 22][i - 1]; if (i === 3 && k % 3 === 0) continue; crystal(im, c + Math.cos(a) * r0, c + Math.sin(a) * r0, c + Math.cos(a) * l, c + Math.sin(a) * l, [4, 3.6, 2.6][i - 1] * (k & 1 ? 0.8 : 1), { foot: i === 1 ? 0.5 : 0.2, sh: 0.5 }); }
    if (i === 1) star(im, c, c, 16, 9, 8, 10, [I[5], I[6], H.steel[4]], { sharp: 0.7 });
    if (i >= 2) for (let k = 0; k < 11; k++) { const a = rad(k * 33 + 20), d = r * (0.6 + 0.5 * hash(k, 3, 2)), fall = (i - 2) * (i - 2) * 1.8; splinter(im, c + Math.cos(a) * d, c + Math.sin(a) * d * 0.9 + fall, [0, 0, 4.6, 4.4, 3.6, 2.8][i], (k * 3 + i) % 8, { w: 0.46 }); }
    if (i < 4) outline(im, I[1]); add('shatter', im, c, c);
  }
  for (let i = 0; i < 3; i++) { const im = box(52, 34); im.ellipse(26, 29, 23, 3.6, (x, y) => (y < 29 ? I[4] : I[3])); im.ellipse(24, 28.4, 15, 1.8, () => I[5]); if (i < 2) stand(im, 26, 30, i ? 5 : 7, 17, i ? 13 : 23, 4, { w: 3 }); else stand(im, 26, 30, 3, 13, 5, 7, { w: 2.2 }); outline(im, I[1]); add('rime', i === 2 ? erode(im, 0.3, 3, 4) : im, 26, 30); }
};

// ---- RIME LANCE: it grows out of the fist joint by joint and goes through all of them
P.rimelance = (add) => {
  const HH = 25, cy = 12, lance = (im, x0, x1, k = 1, sp = 1) => {
    const l = x1 - x0; if (l > 26) for (const [u, s, r] of [[0.16, -1, 1], [0.26, 1, 1], [0.4, -1, 0.9], [0.52, 1, 0.8], [0.66, -1, 0.7]]) { const x = lerp(x0, x1, u); crystal(im, x, cy + s * 2, x + 11 * r * sp, cy + s * (2 + 7.4 * r * sp), 1.9, { foot: 0.7, sh: 0.4 }); }
    crystal(im, x0, cy, x1, cy, 5.4 * k, { sh: 0.72, foot: 0.4 });
    for (let x = Math.ceil(x0) + 5; x < x1 - 14; x += 9) { im.px(x, cy - 2, I[6]).px(x + 1, cy - 2, H.steel[4]).px(x + 2, cy - 1, I[6]).px(x + 1, cy + 2, I[2]).px(x + 2, cy + 3, I[2]); }
  };
  [12, 20, 30, 40, 50, 60, 66].forEach((len, i) => { const im = box(80, HH); lance(im, 4, 4 + len, 0.7 + i * 0.05, clamp((i - 1) / 4)); mist(im, [[6, cy - 4, 3.6], [5, cy + 4, 3.2], [10, cy + 5, 2.6]], 0.1 + (i % 3) * 0.2); if (i === 6) { im.rect(70, cy - 1, 4, 1, H.steel[4]); star(im, 69, cy, 9, 4, 8, 0, [I[6], H.steel[4], H.steel[4]], { sharp: 0.5 }); } outline(im, I[1]); add('grow', im, 4, cy); });
  const W = 130, tx = 124; for (let i = 0; i < 2; i++) withEcho(add, 'fly', (k, g) => {
    const im = box(W, HH); if (g) return streaks(W, HH, g === 1 ? 6 : 4, 30, g === 1 ? 116 : 96, cy, 8, g === 1 ? [I[4], I[3], I[5]] : [I[3], I[2]], i * 3 + g);
    for (let j = 0; j < 5; j++) { const a0 = tx - 52 - ((j * 7 + i * 5) % 13), l = 40 + ((j * 11 + i * 7) % 22); strip(im, [[a0, cy + (j - 2) * 2.4], [a0 - l * 0.5, cy + (j - 2) * 4 + Math.sin(j + i * 2) * 1.6], [Math.max(3, a0 - l), cy + (j - 2) * 4.7]], (u) => 1.6 * Math.sin((0.12 + u * 0.86) * Math.PI), (u, s) => (s > 0 && u < 0.55 ? I[5] : u < 0.7 ? I[4] : I[3])); }
    lance(im, tx - 68, tx, 1, 1); strip(im, curve([[tx - 26, cy - 10], [tx - 8, cy - 5], [tx + 3, cy], [tx - 8, cy + 5], [tx - 26, cy + 10]]), (u) => 1.3 * Math.sin(u * Math.PI) + 0.3, (u) => (Math.abs(u - 0.5) < 0.24 ? H.steel[4] : I[5]));
    for (let j = 0; j < 3; j++) splinter(im, tx - 78 - j * 15 - i * 5, cy + (j & 1 ? -7 : 6), 3, j * 3 + i * 3); outline(im, I[1]); return im;
  }, tx, cy);
  const c = 36; for (let i = 0; i < 6; i++) {   // it bursts forward: all its splinters still going the way it flew
    const im = box(80, 72), cx = 30; if (i === 0) { star(im, cx, c, 30, 14, 10, 0, [I[4], I[5], I[6], H.steel[4]], { sharp: 0.55, wide: 0.4, gain: 1.8 }); im.ellipse(cx, c, 7, 7, H.steel[4]); }
    if (i >= 1 && i <= 4) mist(im, Array.from({ length: 6 }, (_, k) => [cx - 2 + k * 5, c + [-9, 8, -4, 5, -7, 3][k], 7.4 - k * 0.5]), [0, 0.14, 0.36, 0.6, 0.82][i], [I[3], I[4], I[5], I[6]]);
    if (i >= 1 && i <= 3) for (let k = 0; k < 9; k++) { const a = rad(-80 + k * 20), r1 = [24, 36, 44][i - 1] * (k & 1 ? 0.76 : 1) * (0.72 + 0.28 * Math.cos(a)), r0 = [2, 12, 25][i - 1]; if (r1 > r0) crystal(im, cx + Math.cos(a) * r0, c + Math.sin(a) * r0, cx + Math.cos(a) * r1, c + Math.sin(a) * r1, 3.8 - i * 0.5, { foot: 0.4, sh: 0.5 }); }
    if (i >= 2) for (let k = 0; k < 10; k++) { const a = rad(-95 + k * 21), d = [0, 0, 22, 30, 36, 40][i] * (0.6 + 0.6 * hash(k, 8, 2)); splinter(im, cx + Math.cos(a) * d, c + Math.sin(a) * d + (i - 2) * (i - 1) * 1.6, [0, 0, 4.4, 4, 3.4, 2.6][i], (k * 3 + i) % 8); }
    outline(im, I[1]); add('burst', im, cx, c);
  }
  for (let i = 0; i < 3; i++) { const im = box(32, 26); mist(im, [[10, 14, 6], [20, 12, 7], [15, 18, 6], [25, 17, 4]], [0.05, 0.42, 0.74][i]); for (let k = 0; k < 4; k++) splinter(im, 16 + (k - 1.5) * (5 + i * 2), 8 - i + k % 2 * 8, 3 - i * 0.4, k * 3 + i); add('mist', im, 16, 13); }
  steps((() => { const im = box(38, 16); im.ellipse(19, 13, 18, 2.6, (x, y) => (y < 13 ? I[5] : I[3])); stand(im, 19, 14, 5, 12, 10, 3, { w: 2 }); return outline(im, I[1]); })(), 4).forEach((im) => add('rime', im, 19, 13));
};

// a bank of cloud: lumps in rows, the back row high and dark, the front row low; its whole belly in shade
export function bank(w, h, cx, by, rx, rise, n, ramp, t, seed, die = 0, o = {}) {
  const im = box(w, h), rows = [[1, 0.86, 1, 0], [0.62, 1, 1.06, 1], [0.2, 0.9, 0.86, 2]];
  for (const [up, sp, sz, row] of rows) { const m = n - (row === 1 ? 0 : 1); for (let k = 0; k < m; k++) { const s = m === 1 ? 0 : (k / (m - 1)) * 2 - 1, j = hash(k, seed + row, 1), r = rise * (0.42 + 0.2 * j) * sz * (1 - Math.abs(s) * 0.42), x = cx + s * (rx - r) * sp + Math.sin(t * TAU + k * 1.7 + row) * 1.6, y = by - r * 0.62 - rise * up * 0.62 * (1 - s * s * 0.75) + Math.cos(t * TAU + k * 2.3) * 1.1; puff(im, x, y, r, ramp, { seed: k * 3 + row + seed, sq: 0.8, wob: 0.13, die: die ? clamp(die + (hash(k, row, 9) - 0.5) * 0.36) : 0, top: (o.top ?? 0) + (o.flash ? 0.3 : 0), fall: (px, py) => (by - rise * 0.62 - py) / (rise * 2.1) }); } }
  return im;
}
// ---- HAILFALL: a shelf of winter cloud hung with icicles, and stones of ice that smash on the floor
P.hailfall = (add) => {
  const ramp = [I[0], I[1], E.cloud[3], E.cloud[5], I[5]], W = 172, HH = 74, cx = 86, by = 54;
  for (let i = 0; i < 3; i++) add('gather', bank(W, HH, cx, by, 52 + i * 13, 24 + i * 4, 6, ramp, i * 0.3, 3, [0.62, 0.36, 0.14][i]), cx, 46);
  for (let i = 0; i < 4; i++) {
    const im = box(W, HH), t = i / 4; for (let k = 0; k < 11; k++) { const x = cx - 66 + k * 13.2, l = 9 + 10 * hash(k, 2, 2); crystal(im, x, by - 6, x + 1, by - 2 + l, 2.3, { sh: 0.3, foot: 1 }); } outline(im, I[1]);
    im.blit(bank(W, HH, cx, by, 80, 34, 8, ramp, t, 3), 0, 0); for (let k = 0; k < 5; k++) { const x = Math.round(cx - 56 + ((k * 29 + i * 9) % 112)), y = 26 + ((k * 7) % 14); im.rect(x, y, 2, 1, H.steel[4]).px(x, y - 1, H.steel[4]).px(x + 1, y + 1, I[6]); }
    add('cloud', im, cx, 46);
  }
  for (let i = 0; i < 2; i++) withEcho(add, 'stone', (k, g) => { const im = box(16, 34); if (g) return streaks(16, 34, g === 1 ? 3 : 2, 2, g === 1 ? 22 : 16, 8, 3.4, g === 1 ? [I[5], I[4], I[3]] : [I[3], I[2]], i + g, true); strip(im, [[8, 2], [8, 20]], (u) => 0.4 + 2.2 * u, (u, s) => (u > 0.55 ? I[5] : I[3])); facets(im, [[8, 32], [12.6, 26], [12, 20.6], [8, 17.6], [4, 20.6], [3.4, 26]], [6.8 + i, 23.6], [I[2], I[3], I[4], I[5], I[6], H.steel[4]]); outline(im, I[1]); return im; }, 8, 26);
  for (let i = 0; i < 4; i++) { const im = box(34, 22), r = [4, 9, 13, 15][i]; if (i === 0) star(im, 17, 16, 13, 6, 8, 0, [I[5], I[6], H.steel[4]], { sharp: 0.6, wide: 0.5 }); if (i === 1) for (let k = 0; k < 5; k++) { const a = rad(-160 + k * 35); crystal(im, 17, 18, 17 + Math.cos(a) * 13, 18 + Math.sin(a) * 13, 2.2, {}); } if (i) for (let k = 0; k < 5; k++) { const a = rad(-165 + k * 37); splinter(im, 17 + Math.cos(a) * r, 17 + Math.sin(a) * r * [0, 1, 0.8, 0.3][i], 3 - i * 0.3, k * 3 + i); } im.hline(17 - r, 17 + r, 20, I[4]); add('chips', im, 17, 19); }
  steps((() => { const im = box(36, 9); im.ellipse(18, 5, 17, 3.4, (x, y) => (y < 4 ? I[6] : y < 6 ? I[5] : I[3])); for (let k = 0; k < 4; k++) splinter(im, 6 + k * 8, 4 + (k & 1) * 2, 2.6, k * 3); return im; })(), 8).forEach((im) => add('frost', im, 18, 6));
};

// ---- WINTER'S BREATH: a cone of blizzard out of the palm, snow in long hooked sheets, knives of ice in it
P.wintersbreath = (add) => {
  for (let i = 0; i < 4; i++) { const im = box(30, 30), t = i / 4; for (let k = 0; k < 3; k++) strip(im, (u) => { const a = rad(k * 120 + t * 120 + u * 190), r = 13 * (1 - u * 0.78); return [15 + Math.cos(a) * r, 15 + Math.sin(a) * r]; }, (u) => 0.5 + 1.7 * Math.sin(u * Math.PI), (u, s) => (s > 0.1 ? (u > 0.35 ? I[6] : I[5]) : I[4])); im.ellipse(15, 15, 2.6, 2.6, H.steel[4]); splinter(im, 15 + Math.cos(t * TAU) * 11, 15 + Math.sin(t * TAU) * 11, 2.6, i * 2); add('swirl', im, 15, 15); }
  const W = 172, HH = 84, cy = 42;
  for (let i = 0; i < 4; i++) {
    const im = box(W, HH), t = i / 4, half = (x) => 4 + 30 * Math.pow(clamp(x / 140), 0.8);
    // its body: broken sheets of blown snow, darker beneath; every sheet has a bright upper lip
    for (let k = 0; k < 13; k++) { const lane = ((k * 5) % 13) / 6 - 1, st = ((hash(k, 3, 1) + t) % 1) * 104 - 12, l = 46 + 30 * hash(k, 4, 1), path = (u) => { const x = st + u * l; return [Math.max(0, x), cy + lane * half(x) * 0.93 + Math.sin(u * 5 + k + t * TAU) * 1.8 * u]; };
      strip(im, path, (u) => (1.2 + 3.6 * clamp(st / 90 + 0.35)) * Math.pow(Math.sin(Math.min(1, u * 1.04 + 0.02) * Math.PI), 0.7), (u, s) => (s > 0.34 ? (u > 0.5 ? H.steel[4] : I[6]) : s > -0.3 ? I[5] : u > 0.3 ? I[4] : I[3])); }
    // hooks where it breaks at its front
    for (let k = 0; k < 6; k++) { const lane = (k - 2.5) / 2.5, x = 138 + 12 * Math.sin(t * TAU + k * 2.1), y = cy + lane * 29, dir = lane < 0 ? -1 : 1; strip(im, [[x - 30, y - dir * 3], [x - 6, y - dir], [x + 9, y + dir * 3], [x + 8, y + dir * 9], [x - 1, y + dir * 9]], (u) => 2.7 * Math.sin(Math.min(1, u + 0.08) * Math.PI * 0.94) + 0.3, (u, s) => ((dir < 0 ? s : -s) < 0.1 ? H.steel[4] : I[5])); }
    for (let k = 0; k < 9; k++) { const x = 24 + ((k * 37 + i * 32) % 128), y = cy + (hash(k, 6, 1) - 0.5) * 1.8 * half(x), a = rad((y - cy) * 0.7), l = 6 + 5 * hash(k, 7, 1), kn = box(W, HH); crystal(kn, x - Math.cos(a) * l, y - Math.sin(a) * l, x + Math.cos(a) * l, y + Math.sin(a) * l, 2.4, { foot: 0.2 }); outline(kn, I[2]); im.blit(kn, 0, 0); if (k % 3 === 1) add('knife', kn, 2, cy); }   // one knife in three is a piece of its own as well: it flies before the dead, the gale behind them
    const mouth = (o) => star(o, 5, cy, 11, 6, 8, i * 11, [I[5], I[6], H.steel[4]], { sharp: 0.7 }), mo = box(W, HH); mouth(im); mouth(mo); add('mouth', mo, 2, cy); dropSmall(im, 3); add('gale', im, 2, cy);
  }
  steps((() => { const im = box(52, 12); im.ellipse(26, 8, 25, 3.2, (x, y) => (y < 7 ? I[6] : y < 9 ? I[5] : I[3])); for (let k = 0; k < 7; k++) crystal(im, 6 + k * 6.6, 9, 9 + k * 6.6, 3 - (k % 3), 1.5, {}); return outline(im, I[2]); })(), 2).forEach((im) => add('frost', im, 26, 8));
  for (let i = 0; i < 3; i++) { const im = box(16, 16); for (let k = 0; k < 3; k++) splinter(im, 8 + (k - 1) * (2 + i * 2), 7 + (k & 1) * 3 + i, 3.4 - i * 0.5, k * 3 + i * 2); outline(im, I[2]); add('chip', im, 8, 8); }
};

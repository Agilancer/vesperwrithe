// Spell painters, part three: dark and blood. Each P[id](add) adds frames: add(part, img, ox, oy). See _spellkit.mjs.
import { E, H, Z, GORE, INK, Img, clamp, lerp, hash, rad, fbm, vnoise, R, TAU, L, curve, heat, clean, dropSmall, outline, facets, rockPts, strip, oval, puff, star, steps, erode, withEcho, streaks, crystal, liquid, strand, drop, zig, wire } from './_spellkit.mjs';
import { bank } from './_spells_1.mjs';
export const P = {};
const V = E.glassV, NK = E.sky[0], MO = H.steel[4];
const box = (...a) => new Img(...a);
const polar = (cx, cy, a, r, sq = 1) => [cx + Math.cos(rad(a)) * r, cy + Math.sin(rad(a)) * r * sq];

// ================================================================ DARK
// Night is painted inside out: its heart is the black, and what shows of it is its edge, brightest toward the moon.
function night(hf, o = {}) {
  const img = box(hf.w, hf.h), k = o.k ?? 10, a = o.rim ?? 0.2, b = o.in ?? 0.36;
  return clean(img.fill(0, 0, hf.w - 1, hf.h - 1, (x, y) => {
    const v = hf.get(x, y); if (v <= 0.03) return 0; const gx = (hf.get(x + 1, y) - hf.get(x - 1, y)) * k, gy = (hf.get(x, y + 1) - hf.get(x, y - 1)) * k, lit = (gx * 0.6 + gy * 0.8) / Math.hypot(gx, gy, 0.6);
    if (v < a) return lit > 0.45 ? V[5] : lit > -0.1 ? V[4] : V[3]; if (v < b) return lit > 0.3 ? V[3] : V[2]; if (v < b + 0.16) return lit > 0.2 ? V[1] : V[0]; return v > 0.8 ? NK : INK;
  }), 2);
}
// ---- SHADE BOLT: night sharpened to a beak; where it strikes, the air is folded in after it
P.shadebolt = (add) => {
  for (let i = 0; i < 3; i++) { const im = box(38, 38), c = 19; for (let k = 0; k < 6; k++) { const a0 = k * 60 + i * 34, r0 = [18, 16, 13][i]; strip(im, (u) => polar(c, c, a0 + u * 74, lerp(r0, 4, u)), (u) => 1.7 * Math.sin((0.1 + u * 0.8) * Math.PI), (u) => (u < 0.3 ? V[2] : u < 0.75 ? V[3] : V[4])); } const hf = heat(38, 38); hf.blob(c, c, 5 + i * 1.8, 5 + i * 1.8, 1.4, 0.7); im.blit(night(hf), 0, 0); add('gather', im, c, c); }
  const W = 62, HH = 32, hx = 54, cy = 16;
  for (let i = 0; i < 3; i++) withEcho(add, 'dart', (k, g) => {
    const hf = heat(W, HH), t = i / 3; if (g) { hf.lick(hx - 8, cy, 180, g === 1 ? 4.4 : 2.6, g === 1 ? 34 : 22, t, 3, { whip: 0.5 }); return clean(hf.img(g === 1 ? [V[1], V[2], INK] : [V[0], V[1]], g === 1 ? [0.05, 0.3, 0.56] : [0.05, 0.36])); }
    hf.lick(hx - 14, cy, 180, 4, 40, t, 2, { whip: 0.4, peak: 1 });
    hf.brush([[hx - 24, cy], [hx - 11, cy], [hx, cy]], (u) => (u < 0.5 ? 2.2 + u * 6 : lerp(5.2, 0.6, (u - 0.5) / 0.5)), 1.25, { p: 1.6 });
    for (const sd of [-1, 1]) hf.brush([[hx - 5, cy + sd], [hx - 16, cy + sd * 7], [hx - 29, cy + sd * (12 + Math.sin(t * TAU))], [hx - 42, cy + sd * (12.6 - Math.sin(t * TAU))]], (u) => 4.4 * Math.pow(1 - u, 0.7) + 0.5, (u) => 1.1 - u * 0.4, { p: 1.6 });
    return night(hf);
  }, hx, cy);
  const c = 40; for (let i = 0; i < 7; i++) {
    const im = box(80, 80), arms = (r0, r1, w, sw, cols, n = 8, tw = 0) => { for (let k = 0; k < n; k++) { const a = k * (360 / n) + i * 25; strip(im, (u) => polar(c, c, a + u * sw, lerp(r0, r1, u)), (u) => w * Math.pow(Math.sin((0.06 + u * 0.9) * Math.PI), 0.8), (u, s) => (s > 0.2 ? cols[1] : cols[0])); } };
    if (i === 0) { star(im, c, c, 38, 17, 10, 9, [V[4], V[2], INK, NK, NK], { sharp: 0.55, wide: 0.46, gain: 2 }); star(im, c, c, 13, 7, 8, 0, [V[4], V[5], MO], { sharp: 0.7 }); }
    if (i === 1) { arms(34, 13, 3.6, 40, [V[2], V[4]]); const hf = heat(80, 80); hf.blob(c, c, 21, 20, 1.5, 0.7); im.blit(night(hf), 0, 0); }
    if (i === 2) { arms(37, 11, 3, 70, [V[1], V[3]], 7); arms(26, 8, 2.4, 60, [V[3], V[5]], 7); const hf = heat(80, 80); hf.blob(c, c, 15, 14, 1.5, 0.7); im.blit(night(hf), 0, 0); }
    if (i === 3) { arms(28, 6, 2.4, 95, [V[2], V[4]], 6); const hf = heat(80, 80); hf.blob(c, c, 9, 8.6, 1.5, 0.7); im.blit(night(hf), 0, 0); }
    if (i === 4) { star(im, c, c, 20, 8, 8, 0, [V[3], V[4], V[5], MO], { sharp: 0.52, wide: 0.4 }); }
    if (i >= 5) for (let k = 0; k < 6; k++) { const p = polar(c, c, k * 60 + 20, i === 5 ? 13 : 20, 0.8); puff(im, p[0], p[1] - (i - 5) * 3, i === 5 ? 5 : 4.6, [NK, V[0], V[1], V[3]], { die: i === 5 ? 0.42 : 0.72, seed: k + 2 }); }
    add('implode', im, c, c);
  }
  steps((() => { const im = box(38, 12); im.fill(0, 0, 37, 11, (x, y) => { const d = Math.hypot((x - 18.5) / 17, (y - 5.5) / 4.8) + (vnoise(x / 3, y / 1.8, 4) - 0.5) * 0.5; return d < 0.62 ? NK : d < 0.82 ? INK : d < 0.98 ? (y < 6 ? V[3] : V[1]) : 0; }); return im; })(), 6).forEach((im) => add('stain', im, 19, 6));
};

// a pool of night on a floor: black, its far rim catching the violet, tongues of it standing up
function pool(w, h, rx, ry, tongues, th, t, seed, eat = 0) {
  const cx = w / 2, cy = h - ry - 2, im = box(w, h), hf = heat(w, h); for (let k = 0; k < tongues; k++) { const s = ((k + 0.5) / tongues) * 2 - 1; hf.lick(cx + s * rx * 0.86, cy + (k & 1 ? 1 : -1) * ry * 0.3, -90 + s * 12, 2.6, th * (0.5 + 0.7 * hash(k, seed, 2)) * (0.8 + 0.3 * Math.sin((t + k * 0.3) * TAU)), t + k * 0.31, k, { whip: 0.9 }); }
  im.ellipse(cx, cy, rx, ry, (x, y) => { const d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry) + (vnoise(x / 4 + t * 3, y / 2, seed) - 0.5) * 0.14; return d > 0.9 ? (y < cy ? V[4] : V[2]) : d > 0.76 ? (y < cy ? V[2] : V[1]) : d > 0.6 ? INK : NK; });
  if (tongues) im.blit(night(hf, { rim: 0.24, in: 0.5 }), 0, 0); return [eat ? erode(im, eat, seed, 4, 0.6) : im, cx, cy];
}

// ---- NIGHTTIDE: a knight of the night, five men high, stands up out of the floor and brings its sword down
P.nighttide = (add, low = false) => {
  const W = 396, HH = 302, ox = 132, oy = 292, BODY = [NK, NK, INK, V[0], V[1], V[2], V[3]], HARD = [INK, V[0], V[1], V[2], V[3], V[4]];
  // a rounded mass of night with the moon along its upper left edge
  const mass = (dst, hf, ramp, k, o = {}) => { const im = clean(hf.solid(ramp, k, o.amb ?? 0.17, 0.05), 0), src = Img.from(im); for (let y = 0; y < HH; y++) for (let x = 0; x < W; x++) if (src.a(x, y)) { const l = !src.a(x - 1, y), u = !src.a(x, y - 1); if (l || u) im.px(x, y, l && u ? V[5] : o.rim || V[4]); else if (!src.a(x + 1, y) || !src.a(x, y + 1)) im.px(x, y, INK); } dst.blit(im, 0, 0); return im; };
  const figure = (q) => {
    const im = box(W, HH), c = Math.cos(rad(q.lean)), s = Math.sin(rad(q.lean)), T = (x, y) => { const dx = x, dy = y + 66; return [ox + dx * c - dy * s, oy - 66 + dx * s + dy * c + q.sink]; }, hand = [ox + q.hand[0], oy + q.hand[1] + q.sink * 0.9], part = () => heat(W, HH), arm = (sh, bend, r) => { const a = T(...sh), mx = (a[0] + hand[0]) / 2, my = (a[1] + hand[1]) / 2, dx = hand[0] - a[0], dy = hand[1] - a[1], l = Math.hypot(dx, dy) || 1, e = [mx - (dy / l) * bend, my + (dx / l) * bend], h = part(); h.brush((u) => [lerp(a[0], e[0], u), lerp(a[1], e[1], u)], (u) => lerp(r, r * 0.74, u), 1, { p: 2.2 }); mass(im, h, BODY, 9); const f = part(); f.brush((u) => [lerp(e[0], hand[0], u), lerp(e[1], hand[1], u)], (u) => lerp(r * 0.66, r * 0.86, Math.sin(u * 2.2)), 1, { p: 2.4 }); mass(im, f, HARD, 7); const k = part(); k.blob(e[0], e[1], r * 0.86, r * 0.86, 1, 0.6); mass(im, k, HARD, 7); return e; };
    // the blade, behind the hands: a slab as long as three men
    const blade = () => { const a = rad(q.ang), dx = Math.cos(a), dy = Math.sin(a), sw = box(W, HH), at = (d) => [hand[0] + dx * d, hand[1] + dy * d], g = at(12), t = at(q.len); crystal(sw, g[0], g[1], t[0], t[1], 9.5, { ramp: [INK, V[0], V[1], V[2], V[3], V[5], MO], sh: 0.86, foot: 0.86, plain: true }); const n = [-dy, dx]; strip(sw, [at(20), at(q.len * 0.7)], 1.4, (u, s) => (s > 0 ? V[0] : INK)); for (let k = 0; k < 3 && q.len > 150; k++) { const p = at(26 + k * 13); star(sw, p[0], p[1], 4, 2.6, 4, 0, [V[4], MO], { sharp: 0.8 }); } outline(sw, INK, V[3]); const gd = part(); gd.brush([[g[0] - n[0] * 24 + dx * 7, g[1] - n[1] * 24 + dy * 7], [g[0], g[1]], [g[0] + n[0] * 24 + dx * 7, g[1] + n[1] * 24 + dy * 7]], (u) => 3 + 3 * Math.sin(u * Math.PI), 1, { p: 2 }); im.blit(sw, 0, 0); mass(im, gd, HARD, 8); const hl = part(), p0 = at(-16); hl.brush([[p0[0], p0[1]], [g[0], g[1]]], 3.4, 1, { p: 2 }); hl.blob(p0[0], p0[1], 6, 6, 1.1, 0.6); mass(im, hl, HARD, 8); };
    // cloak: it falls from the shoulders and never quite becomes cloth; its hem is smoke
    const ck = part(), sway = q.sway; ck.stamp((x, y) => { const v = (y - (oy - 160 + q.sink)) / 160; if (v < 0 || y > oy) return 0; const cx = T(0, y - oy - q.sink)[0] * (1 - v * 0.6) + ox * v * 0.6 - 8 * v - sway * v * v * 18, hw = (v < 0.12 ? 40 * Math.sqrt(v / 0.12) : lerp(40, 66, Math.pow((v - 0.12) / 0.88, 0.8))) + Math.sin(v * 9 + sway * 3) * 3, d = Math.abs(x - cx) / hw; if (d >= 1 || hw < 1) return 0; const fold = 0.5 + 0.5 * Math.sin((x - cx) / (5.5 + v * 5) + v * 2 + sway); return (0.55 + fold * 0.42) * (1 - Math.pow(d, 5)); }, 0, 0, W, HH);
    if (q.sink < 60 || q.low) { const m = clean(ck.solid([NK, NK, INK, V[0], V[1], V[2]], 3.6, 0.3, 0.03), 0); const src = Img.from(m); for (let y = 0; y < HH; y++) for (let x = 0; x < W; x++) if (src.a(x, y) && !src.a(x - 1, y)) m.px(x, y, V[3]); im.blit(erode(m, 0.5, 5 + Math.round(sway * 3), 9, 2.4, (x, y) => -0.9 + clamp((y - (oy - 74 + (q.low ? q.sink : 0))) / 74) * 1.02), 0, 0); }
    // far arm, torso, tassets
    if (q.arms !== 0) arm([26, -146], q.bend2 ?? -14, 12);
    const wst = part(); wst.brush([T(0, -96), T(0, -76), T(0, -58)], (u) => 24 + u * 8, 1, { p: 2.6 }); mass(im, wst, BODY, 13); for (let k = 2; k >= 0; k--) { const y = -78 + k * 12, w = 25 + k * 5, p = part(); p.brush(curve([T(-w, y - 4), T(-w * 0.5, y + 3), T(0, y + 7), T(w * 0.5, y + 3), T(w, y - 4)]), 8, 1, { p: 3 }); mass(im, p, HARD.slice(0, 5), 7); } { const p = part(); p.brush([T(0, -66), T(1, -34), T(0, -14)], (u) => 9 * (1 - u * 0.8), 1, { p: 3 }); mass(im, p, HARD.slice(0, 5), 6); }
    const ch = part(); ch.brush([T(0, -150), T(0, -130), T(0, -104)], (u) => lerp(38, 25, u), 1, { p: 2.4 }); mass(im, ch, BODY, 20); const kl = T(0, -150), kb = T(1, -96); for (let k = 0; k < 4; k++) { const y = -140 + k * 13, w = 25 - k * 3.4; strip(im, curve([T(-w, y), T(-w * 0.4, y + 6), T(0, y + 8), T(w * 0.4, y + 6), T(w, y)]), 1, (u, s) => (s > 0 ? (u < 0.55 ? V[3] : V[2]) : NK)); } im.line(Math.round(kl[0]), Math.round(kl[1]), Math.round(kb[0]), Math.round(kb[1]), V[2]);
    // helm: a closed face, a slit of light, five horns for a crown
    const hd = T(4, -180), hy = part(); for (const [a, l, w] of [[-90, 26, 3.6], [-122, 34, 4.4], [-58, 34, 4.4], [-158, 42, 5.4], [-22, 42, 5.4]]) { const h = part(), bs = polar(hd[0], hd[1] - 4, a + q.lean, 11), side = a < -90 ? -1 : a > -90 ? 1 : 0; h.brush((u) => { const p = polar(bs[0], bs[1], a + q.lean - side * u * (Math.abs(a + 90) > 50 ? 46 : 20), l * u); return p; }, (u) => w * (1 - u * 0.86), 1, { p: 2 }); mass(im, h, HARD, 8); }
    hy.brush([T(4, -190), T(4, -180), T(5, -166)], (u) => lerp(15, 10, u), 1, { p: 2.4 }); mass(im, hy, BODY, 10, { amb: 0.32 }); const ey = T(7, -180); strip(im, [[ey[0] - 9, ey[1] - 1], [ey[0] + 1, ey[1] + 3], [ey[0] + 11, ey[1] - 1]], 2.6, () => NK); if (q.eyes !== 0) for (const d of [-6, 6]) { im.rect(Math.round(ey[0] + d) - 2, Math.round(ey[1] + (d < 0 ? 0 : 0)), 5, 2, MO); im.rect(Math.round(ey[0] + d) - 1, Math.round(ey[1]) - 1, 3, 1, V[5]); } for (let k = 0; k < 3; k++) { const p = T(3 + k * 3, -171); im.rect(Math.round(p[0]), Math.round(p[1]), 1, 6, NK); }
    if (q.blade !== 0) blade();
    // the near shoulder over it all, and the near arm down to the hilt
    for (const [sx, r] of [[34, 17], [-32, 21]]) { if (sx < 0 && q.arms !== 0) arm([-26, -146], q.bend ?? 16, 13.5); for (let k = 2; k >= 0; k--) { const p = part(), a = T(sx + (sx < 0 ? -k * 4 : k * 3), -152 + k * 9); p.blob(a[0], a[1], r - k * 2, (r - k * 2) * 0.74, 1, 0.55); mass(im, p, HARD, 12); } const sp = T(sx * 1.1, -164), s2 = T(sx * 1.62, -186), h = part(); h.brush([sp, s2], (u) => 5 * (1 - u * 0.86), 1, { p: 2 }); mass(im, h, HARD, 8); }
    if (q.arms !== 0) { const g = part(); g.blob(hand[0], hand[1], 11, 10, 1.1, 0.55); mass(im, g, HARD, 9); for (let k = -1; k <= 1; k++) im.line(Math.round(hand[0] + k * 5 - 1), Math.round(hand[1] - 5), Math.round(hand[0] + k * 5), Math.round(hand[1] + 4), INK); }
    return im;
  };
  const cutFloor = (im, y0) => { im.rect(0, y0, W, HH - y0, 0); return im; };
  // the way its sword has just come: broad at the blade, tapering back along the arc; the edge of it white
  const arc = (im, px, py, r0, r1, a0, a1, cols) => { im.fill(0, 0, W - 1, HH - 1, (x, y) => { const dx = x + 0.5 - px, dy = (y + 0.5 - py) / 0.82, d = Math.hypot(dx, dy); let a = (Math.atan2(dy, dx) * 180) / Math.PI; while (a < a0) a += 360; if (a > a1) return 0; const u = (a - a0) / (a1 - a0), outr = r1 - (1 - u) * 10, inr = lerp(r1 - 12, r0, Math.pow(u, 1.25)); if (d > outr || d < inr) return 0; const v = (d - inr) / (outr - inr), lane = vnoise(v * 9, a / 40, 3); if (u < 0.42 && lane > 0.25 + u * 1.5) return 0; return v > 0.9 ? cols[4] : v > 0.74 ? cols[3] : v > 0.46 ? (lane > 0.62 ? cols[3] : cols[2]) : v > 0.2 ? cols[1] : cols[0]; }); dropSmall(im, 6); return im; };
  const SM = [V[0], V[1], V[2], V[4], MO];
  const K = [
    { sink: 158, lean: 0, hand: [0, -40], ang: 90, len: 60, sway: 0, blade: 0, arms: 0 }, { sink: 92, lean: 4, hand: [44, -96], ang: 96, len: 200, sway: 0.4, bend: 22 }, { sink: 26, lean: 5, hand: [50, -112], ang: 82, len: 200, sway: 0.8, bend: 24 },
    { sink: 0, lean: -10, hand: [-14, -206], ang: -154, len: 116, sway: 1.1, bend: -20, bend2: 20 }, { sink: 0, lean: -2, hand: [26, -206], ang: -72, len: 86, sway: 0.2, bend: -16, bend2: 16, arc: [-172, -96, 98] }, { sink: 0, lean: 8, hand: [74, -172], ang: -22, len: 196, sway: -0.6, bend: -10, bend2: 8, arc: [-122, -24, 172] },
    { sink: 0, lean: 14, hand: [76, -96], ang: 25, len: 208, sway: -1.2, bend: 14, bend2: -12, arc: [-88, 29, 212] }, { sink: 2, lean: 12, hand: [74, -92], ang: 24, len: 208, sway: -0.5, bend: 14, bend2: -12 },
  ];
  // his foot in the pool: the water's near edge bows out round him, so he is cut along a curve, never a ruled line
  const cutPool = (im) => { [108, 100, 86, 66, 40].forEach((w, k) => { im.rect(0, oy + k, ox - w / 2, 1, 0); im.rect(ox + w / 2, oy + k, W, 1, 0); }); return cutFloor(im, oy + 5); };
  // the floor breaks open along the cut: blades of night stand up out of it, and shards fly
  const burstFloor = (im, i) => {
    const hf = heat(W, HH), h = i === 6 ? 74 : 40; for (let k = 0; k < 13; k++) { const x = ox + 52 + k * 16.4; hf.lick(x, oy + 1, -78 + (hash(k, 3, 3) - 0.5) * 26, i === 6 ? 7 : 4.6, h * (0.42 + 0.8 * hash(k, i, 5)) * Math.sin(((k + 1.4) / 14.6) * Math.PI), 0.3 + k * 0.17, k, { whip: 0.3, p: 2 }); } hf.brush([[ox + 44, oy], [ox + 150, oy], [ox + 258, oy]], (u) => 7 * Math.sin((0.06 + u * 0.88) * Math.PI), 1.2, { p: 2 }); im.blit(night(hf, { rim: 0.24, in: 0.42 }), 0, 0);
    const e = [ox + 74 + Math.cos(rad(25)) * 200, oy - 8]; if (i === 6) { star(im, e[0], e[1], 30, 14, 8, 0, [V[4], V[5], MO, MO], { sharp: 0.55, wide: 0.44, gain: 1.8 }); for (let k = 0; k < 14; k++) { const p = polar(ox + 80 + k * 13, oy - 16, -90 + (k - 7) * 5, 26 + 50 * hash(k, 7, 7)); facets(im, rockPts(p[0], p[1], 3 + 2 * hash(k, 8, 8), 4, 0.3, k, k * 40), [p[0] - 1, p[1] - 1], [INK, V[1], V[2], V[4], V[5]]); } }
  };
  if (low) {   // for a low screen: waist deep in the pool, the arm out flatter, the point on the very stones it strikes when he stands whole
    const lay = (sink, hand, tip) => { const dx = tip[0] - hand[0], dy = tip[1] - hand[1]; return { sink, low: 1, hand: [hand[0], hand[1] - sink * 0.9], ang: (Math.atan2(dy, dx) * 180) / Math.PI, len: Math.hypot(dx, dy) }; };
    const A6 = { lean: 14, sway: -1.2, bend: 14, bend2: -12, ...lay(64, [80, -54], [264, -8]) }, A7 = { lean: 12, sway: -0.5, bend: 14, bend2: -12, ...lay(66, [78, -51], [264, -6]) }, crop = (im) => { im.rect(0, 0, W, oy - 212, 0); return im; };
    { const im = cutPool(figure(A6)), b = box(W, HH); arc(b, ox + 66, oy - 54, 68, 197, -88, 17, SM); b.blit(im, 0, 0); burstFloor(b, 6); add('giant', crop(cutFloor(b, oy + 6)), ox, oy); }
    { const im = cutPool(figure(A7)); burstFloor(im, 7); add('giant', cutFloor(im, oy + 6), ox, oy); }
    for (const [amt, d] of [[0.3, 0], [0.52, 5]]) { const im = cutPool(figure({ ...A7, sink: 66 + d, sway: -0.2 + d * 0.1 })); add('giant', erode(im, amt, 9, 7, 2, (x, y) => clamp((y - (oy - 136)) / 136) * 0.22 - 0.08 + clamp((x - (ox + 150 - d * 14)) / 60) * 0.9), ox, oy); }
    return;
  }
  K.forEach((q, i) => {
    const im = figure(q); if (q.arc) { const b = box(W, HH), px = ox + q.hand[0], py = oy + q.hand[1]; arc(b, px - (i === 4 ? 6 : 14), py + (i === 5 ? 8 : 0), q.arc[2] * 0.34, q.arc[2], q.arc[0], q.arc[1], SM); b.blit(im, 0, 0); im.d.set(b.d); }
    if (i === 6 || i === 7) burstFloor(im, i);
    add('giant', cutFloor(im, i === 6 || i === 7 ? oy + 6 : oy + 2), ox, oy);
  });
  for (const [amt, d] of [[0.3, 0], [0.52, 5]]) { const im = figure({ ...K[7], sink: 2 + d, sway: -0.2 + d * 0.1 }); add('giant', cutFloor(erode(im, amt, 9, 7, 2, (x, y) => clamp((y - (oy - 200)) / 200) * 0.22 - 0.08 + clamp((x - (ox + 150 - d * 14)) / 60) * 0.9), oy + 2), ox, oy); }
  for (let i = 0; i < 5; i++) { const g = [0.3, 0.55, 0.78, 0.94, 1][i], [im, cx, cy] = pool(116, 34, 54 * g, 9 * g, i < 1 ? 0 : 7, 9 + i * 2, i / 5, 3); add('pool', im, cx, cy); }
  steps((() => { const im = box(220, 14); strip(im, [[2, 8], [60, 7], [130, 8], [218, 7]], (u) => 5.4 * Math.sin((0.04 + u * 0.92) * Math.PI) + 0.4, (u, s) => (s > 0.62 ? V[4] : s > 0.3 ? V[2] : s > -0.5 ? NK : V[1])); for (let k = 0; k < 9; k++) wire(im, zig(22 + k * 21, 7, 22 + k * 21 + 14, 7 + (k & 1 ? 5 : -5), 3, 2, k), 1, 0.7, [0, V[3], INK], 0); return im; })(), 9).forEach((im) => add('scar', im, 38, 9));
  for (let i = 0; i < 3; i++) { const hf = heat(20, 26); hf.lick(10, 22, -90, 4, 19, i / 3, 3, { whip: 1 }); add('wisp', night(hf), 10, 14); }
};

// ---- GRAVE HANDS: a hand as tall as the man it takes, out of a pool of night, with nails
P.gravehands = (add) => {
  for (let i = 0; i < 5; i++) { const g = [0.3, 0.6, 0.85, 1.05, 1][i], [im, cx, cy] = pool(76, 26, 34 * g, 6.4 * g, i ? 6 : 0, [0, 9, 12, 9, 7][i], i / 5, 8); add('pool', im, cx, cy); }
  [0.3, 0.52, 0.72].forEach((e, i) => { const [im, cx, cy] = pool(76, 26, 34 - i * 2, 6.4, 3, 6, i / 3, 8, e); add('poolfade', im, cx, cy); });
  const W = 60, HH = 84, bx = 30, by = 78;
  // a forearm of old bone and night, its wrist, a palm, four fingers and a thumb: open (0) to shut (1)
  const hand = (h, shut, spread, seed) => {
    const im = box(W, HH), wy = by - h * 0.56, py = wy - 11, M = (path, w, o = {}) => { const hf = heat(W, HH); hf.brush(path, w, 1, { p: 2.2 }); const s = clean(hf.solid([NK, INK, V[0], V[1], V[2], V[3]], o.k || 6, o.amb ?? 0.34, 0.06), 0), src = Img.from(s); for (let y = 0; y < HH; y++) for (let x = 0; x < W; x++) if (src.a(x, y)) { if (!src.a(x - 1, y) || !src.a(x, y - 1)) s.px(x, y, V[4]); else if (!src.a(x + 1, y) || !src.a(x, y + 1)) s.px(x, y, INK); } im.blit(s, 0, 0); };
    if (h < 14) return im; const fing = (k, front) => { const s = (k - 1.5) / 1.5, r0 = [bx + s * 8.6, py - 6 + Math.abs(s) * 2], a = -90 + s * (16 + spread * 26), l1 = 13 - Math.abs(s) * 2.4, j = polar(r0[0], r0[1], a, l1), a2 = a - (s || 0.2) * shut * 74 * 0 + (s < 0 ? 1 : -1) * shut * 92, l2 = 11 - Math.abs(s) * 1.6, t = polar(j[0], j[1] + shut * 2, a2, l2), a3 = a2 + (s < 0 ? 1 : -1) * (20 + shut * 40); M([r0, j], (u) => 3.7 - u * 0.5, { amb: front ? 0.4 : 0.26 }); M([j, t], (u) => 3.4 - u * 0.9, { amb: 0.4 }); const n = polar(t[0], t[1], a3, 8); crystal(im, t[0], t[1], n[0], n[1], 1.9, { ramp: [INK, V[1], V[2], V[4], V[5], MO], foot: 1, sh: 0.2 }); };
    fing(0, 0); fing(3, 0); M([[bx - 1, by + 2], [bx + 2, lerp(by, wy, 0.5)], [bx, wy]], (u) => 9 - 2.6 * Math.sin(u * Math.PI * 0.6), { k: 8, amb: 0.3 }); M([[bx, wy + 3], [bx, py]], (u) => lerp(7.6, 11.4, Math.sin(u * 1.57)), { k: 9, amb: 0.36 }); fing(1, 1); fing(2, 1);
    { const r0 = [bx - 9, py + 3], j = polar(r0[0], r0[1], -160 + shut * 70, 10), t = polar(j[0], j[1], -110 + shut * 100, 9), n = polar(t[0], t[1], -80 + shut * 90, 7); M([r0, j], (u) => 4 - u * 0.6); M([j, t], (u) => 3.4 - u); crystal(im, t[0], t[1], n[0], n[1], 1.9, { ramp: [INK, V[1], V[2], V[4], V[5], MO], foot: 1, sh: 0.2 }); }
    for (let k = 0; k < 3; k++) strip(im, [[bx - 5 + k * 5, wy + 4], [bx - 4 + k * 4, wy - 6], [bx - 6 + k * 6, py - 5]], 0.6, () => (k === 0 ? V[4] : V[2]));   // sinews
    for (let k = 0; k < 3; k++) { const y = by - 6 - k * 9; if (y > wy + 3) strip(im, [[bx - 7, y], [bx, y + 3], [bx + 7, y - 1]], 0.7, () => (k & 1 ? V[1] : NK)); } im.rect(0, by + 1, W, HH, 0); return im;
  };
  [[22, 0, 0.1], [40, 0, 0.55], [58, 0, 1], [66, 0.35, 0.9], [62, 1, 0.3], [60, 0.92, 0.36], [44, 0.9, 0.3], [24, 0.8, 0.3]].forEach(([h, sh, sp], i) => { let im = hand(h, sh, sp, i); if (i > 5) im = erode(im, i === 6 ? 0.3 : 0.55, 5, 7, 1.6); add('hand', im, bx, by - 2); });
};

// ---- UMBRAL ORB: a sun put out: a disc of nothing with a burning edge, flares leaning off it
P.umbralorb = (add) => {
  const sun = (im, cx, cy, r, t, n = 9, fl = 1) => { const hf = heat(im.w, im.h); for (let k = 0; k < n; k++) { const a = k * (360 / n) + t * 40; hf.lick(...polar(cx, cy, a, r * 0.86), a + 38, r * 0.24, r * (0.62 + 0.5 * hash(k, 2, 2)) * fl, t + k * 0.23, k, { whip: 0.4, curl: 0.5, peak: 0.9 }); } im.blit(clean(hf.img([V[2], V[3], V[4], V[5]], [0.05, 0.26, 0.5, 0.78])), 0, 0); im.fill(0, 0, im.w - 1, im.h - 1, (x, y) => { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy) / r; if (d > 1.12) return 0; const lit = (-dx * 0.6 - dy * 0.8) / r; return d > 0.99 ? (lit > 0.1 ? MO : V[5]) : d > 0.88 ? (lit > 0.35 ? MO : V[4]) : d > 0.8 ? V[2] : NK; }); return im; };
  [3.4, 6, 9].forEach((r, i) => { const w = Math.ceil(r * 5) | 1, im = box(w + 1, w + 1); sun(im, (w + 1) / 2, (w + 1) / 2, r, i * 0.3, 7); add('born', im, (w + 1) / 2, (w + 1) / 2); });
  for (let i = 0; i < 6; i++) withEcho(add, 'orb', (k, g) => { const im = box(66, 66), c = 33; if (g) { strip(im, oval(c, c, g === 1 ? 12 : 9, g === 1 ? 12 : 9, 120, 150), 1.4, () => (g === 1 ? V[3] : V[1])); return im; } return sun(im, c, c, 13.6, i / 6); }, 33, 33);
  const c = 68; for (let i = 0; i < 8; i++) {   // it shrinks to a point; then everything it drank comes out at once
    const im = box(136, 136); if (i < 2) { for (let k = 0; k < 10; k++) strip(im, (u) => polar(c, c, k * 36 + u * 60 + i * 20, lerp([58, 40][i], 10, u)), (u) => 2.2 * Math.sin((0.05 + u * 0.9) * Math.PI), (u, s) => (s > 0.1 ? V[4] : V[2])); sun(im, c, c, [10, 5][i], i * 0.4, 8, 1.2); }
    if (i === 2 || i === 3) { const r = [60, 66][i - 2]; star(im, c, c, r, r * 0.62, 14, 8 + i * 6, [V[3], V[4], V[5], MO, MO, MO], { sharp: 0.62, wide: 0.5, gain: 2.2 }); im.ellipse(c, c, [26, 34][i - 2], [26, 34][i - 2], MO); if (i === 3) { im.ellipse(c, c, 20, 20, V[5]); im.ellipse(c, c, 17, 17, V[3]); im.ellipse(c, c, 14, 14, NK); } }
    if (i >= 4) { const r = [50, 58, 63, 66][i - 4]; strip(im, oval(c, c, r, r), [6, 4, 2.4, 1.2][i - 4], (u, s) => (i > 6 ? V[2] : s > 0.5 ? MO : s > 0 ? V[5] : s > -0.5 ? V[3] : V[1]), { keep: (u) => fbm(u * 20, i * 0.2, 3, 2) > [0.2, 0.34, 0.46, 0.56][i - 4] }); if (i === 4) im.ellipse(c, c, 34, 34, (x, y) => (Math.hypot(x + 0.5 - c, y + 0.5 - c) > 31 ? V[3] : NK)); for (let k = 0; k < 9; k++) { const p = polar(c, c, k * 40 + 11, [36, 40, 42, 43][i - 4]); puff(im, p[0], p[1] - (i - 4) * 2, [10, 9, 8, 7][i - 4], [NK, V[0], V[1], V[3]], { die: [0.2, 0.48, 0.7, 0.86][i - 4], seed: k }); } }
    if (i >= 3) for (let k = 0; k < 10; k++) { const p = polar(c, c, k * 36 + 5, [48, 55, 60, 63, 65][i - 3] * (0.8 + 0.2 * hash(k, 3, 3))); facets(im, rockPts(p[0], p[1], 3.6 - (i - 3) * 0.4, 4, 0.28, k, i * 50 + k * 31), [p[0] - 1, p[1] - 1], [INK, V[1], V[2], V[4], V[5]]); }
    add('collapse', im, c, c);
  }
  steps((() => { const im = box(60, 13); strip(im, oval(30, 6.5, 26, 4.6), 1.6, (u, s) => (s > 0 ? V[4] : V[2])); im.ellipse(30, 6.5, 22, 3.6, NK); im.ellipse(30, 7, 14, 2, INK); for (let k = 0; k < 6; k++) wire(im, zig(...polar(30, 6.5, k * 60, 22, 0.18), ...polar(30, 6.5, k * 60 + 8, 29, 0.2), 3, 1, k), 1, 0.8, [0, V[3], V[2]], 0); return im; })(), 5).forEach((im) => add('scar', im, 30, 7));
};

// ================================================================ BLOOD
const Bl = GORE.blood;
const blood = (w, h, balls, o = {}) => outline(dropSmall(liquid(box(w, h), balls, o), 3), Bl[0]);
// a crown of blood thrown up off a floor or out of a wound: strands with a drop at the head of each
const crown = (cx, cy, n, r, h, a0, a1, seed, w = 1.5) => { const L0 = []; for (let k = 0; k < n; k++) { const a = rad(lerp(a0, a1, n === 1 ? 0.5 : k / (n - 1)) + (hash(k, seed, 1) - 0.5) * 14), l = r * (0.66 + 0.5 * hash(k, seed, 2)), x = cx + Math.cos(a) * l, y = cy + Math.sin(a) * l * h; L0.push(...strand(cx + Math.cos(a) * 2, cy + Math.sin(a) * 2 * h, x, y, w * 1.3, w * 0.62, Math.max(3, Math.round(l / 2.2)), -1), [x, y, w * 1.35]); } return L0; };

// ---- BLOOD NEEDLES: a bead drawn out of the palm, then thorns of it, each with a hooked head
P.bloodneedle = (add) => {
  for (let i = 0; i < 3; i++) add('bead', blood(26, 28, [[13, 15, 3 + i * 1.3], ...strand(13, 24, 13, 18, 1.2, 1.5, 4), ...(i ? [[7, 9, 1.4], [19, 8, 1.2], [20, 19, 1]] : [])]), 13, 16);
  for (let i = 0; i < 2; i++) withEcho(add, 'needle', (k, g) => { const im = box(48, 13), cy = 6; if (g) return streaks(48, 13, g === 1 ? 3 : 2, 4, g === 1 ? 36 : 28, cy, 2.6, g === 1 ? [Bl[2], Bl[1]] : [Bl[1]], i * 4 + g); strip(im, [[4, cy + (i ? 1 : -1)], [20, cy], [46, cy]], (u) => (u < 0.72 ? 0.5 + u * 2.2 : lerp(2.8, 0.4, (u - 0.72) / 0.28)), (u, s) => (s > 0.3 ? (u > 0.35 ? Bl[4] : Bl[3]) : s > -0.4 ? Bl[3] : Bl[2])); im.line(35, cy - 2, 29, cy - 5, Bl[3]).line(35, cy + 2, 30, cy + 4, Bl[2]); im.rect(36, cy - 1, 4, 1, E.moon[3]); return outline(im, Bl[0]); }, 45, 6);
  for (let i = 0; i < 4; i++) { const c = 24, r = [8, 17, 21, 22][i], im = i === 0 ? box(48, 48) : blood(48, 48, [...(i < 3 ? crown(c, c + (i - 1) * 2, 9, r, 0.94, 0, 320, 3, [0, 1.9, 1.5][i]) : []), ...(i === 1 ? [[c, c, 6]] : []), ...Array.from({ length: i > 1 ? 8 : 4 }, (_, k) => [...polar(c, c + (i - 1) * 3, k * 45 + 20, r * (0.84 + 0.2 * hash(k, i, 3))), 1.7 - i * 0.16])]); if (i === 0) { star(im, c, c, 20, 9, 10, 12, [Bl[2], Bl[3], Bl[4], E.moon[3]], { sharp: 0.55, wide: 0.42, gain: 2 }); } add('hit', im, c, c); }
};

// ---- CRIMSON RAIN: a cloud like a cut of meat, wet beneath, letting go in long drops that burst on the floor
P.crimsonrain = (add) => {
  const ramp = [Bl[0], E.carpet[0], Bl[1], Bl[2], E.carpet[3]], W = 184, HH = 78, cx = 92, by = 56;
  for (let i = 0; i < 3; i++) add('gather', bank(W, HH, cx, by, 54 + i * 14, 26 + i * 4, 6, ramp, i * 0.3, 21, [0.62, 0.36, 0.14][i]), cx, 46);
  for (let i = 0; i < 4; i++) {
    const t = i / 4, balls = []; for (let k = 0; k < 9; k++) { const x = cx - 70 + k * 17.5, ph = (hash(k, 5, 1) + t) % 1, l = 5 + ph * 17; balls.push(...strand(x, by - 8, x + 0.5, by - 4 + l * 0.8, 3.4 - ph * 1.6, 1.1, 7), [x + 0.5, by - 3 + l, 2.1 + ph * 0.7]); if (ph > 0.72) balls.push([x, by + 4 + l, 1.5, 1.4, Math.PI / 2]); }
    const im = blood(W, HH, balls); im.blit(bank(W, HH, cx, by, 86, 36, 8, ramp, t, 21), 0, 0); for (let k = 0; k < 7; k++) { const x = Math.round(cx - 62 + ((k * 21 + i * 3) % 124)), y = Math.round(by - 20 - 10 * hash(k, 9, 1)); im.rect(x, y, 5, 1, Bl[4]).rect(x + 1, y - 1, 2, 1, E.moon[3]); } add('cloud', im, cx, 46);
  }
  for (let i = 0; i < 2; i++) withEcho(add, 'needle', (k, g) => { const im = box(13, 34); if (g) return streaks(13, 34, 2, 2, g === 1 ? 22 : 15, 6, 1.6, g === 1 ? [Bl[2], Bl[1]] : [Bl[1]], i + g, true); strip(im, [[6, 1], [6, 24], [6, 31]], (u) => (u < 0.82 ? 0.4 + 2.6 * u : lerp(2.6, 1.2, (u - 0.82) / 0.18)), (u, s) => (s < -0.2 ? (u > 0.4 ? Bl[4] : Bl[3]) : s < 0.5 ? Bl[3] : Bl[2])); im.rect(5, 23 + i, 1, 4, E.moon[3]); return outline(im, Bl[0]); }, 6, 28);
  for (let i = 0; i < 3; i++) { const bx = 17, by2 = 19; add('splash', blood(34, 24, [...crown(bx, by2, 6, [11, 15, 14][i], [1.05, 0.9, 0.5][i], -165, -15, i + 2, [1.7, 1.3, 0.9][i]), [bx - 5, by2 + 1, 2], [bx, by2 + 1, 2.4], [bx + 5, by2 + 1, 2], ...(i ? [[bx - 11, by2 + 1, 1.6], [bx + 11, by2 + 1, 1.6]] : [])]), bx, by2 + 1); }
};

// ---- LEECH: a sac of his own blood with a mouth in it; it bites, swells with what it drinks, and comes home fat
P.leech = (add) => {
  const sac = (w, h, cx, cy, r, sq, t, o = {}) => {   // a wet ball with veins in it and a glint; sq: how it is squashed
    const im = box(w, h), rx = r * sq, ry = r / sq; im.fill(0, 0, w - 1, h - 1, (x, y) => { const nx = (x + 0.5 - cx) / rx, ny = (y + 0.5 - cy) / ry, d = Math.hypot(nx, ny); if (d > 1) return 0; const nz = Math.sqrt(1 - d * d), lit = -nx * 0.5 - ny * 0.62 + nz * 0.5; return lit > 0.86 ? Bl[4] : lit > 0.5 ? Bl[3] : lit > 0 ? Bl[2] : d > 0.88 && nx > 0 ? Bl[2] : Bl[1]; });
    for (let k = 0; k < (o.veins ?? 5); k++) { const a = k * 72 + 30 + t * 12, p = [polar(cx, cy, a, r * 0.3), polar(cx, cy, a + 26, r * 0.62), polar(cx, cy, a + 14, r * 0.9)]; strip(im, p, (u) => 1.1 - u * 0.7, (u, s, x, y) => (im.a(x, y) ? (o.hot ? E.carpet[4] : Bl[1]) : 0)); }
    const g = Math.max(2, Math.round(r * 0.3)); im.rect(Math.round(cx - rx * 0.5), Math.round(cy - ry * 0.56), g, Math.max(1, g >> 1), E.moon[3]); im.rect(Math.round(cx - rx * 0.62), Math.round(cy - ry * 0.3), Math.max(1, g >> 1), Math.max(1, g >> 1), Bl[4]); return im;
  };
  // the mouth: a round of teeth, seen from the front of it
  const maw = (im, x, y, r, open) => { im.ellipse(x, y, r, r, Bl[0]); im.ellipse(x, y, r * 0.62, r * 0.62, INK); for (let k = 0; k < 7; k++) { const a = polar(x, y, k * 51.4, r + 0.4), b = polar(x, y, k * 51.4 + 8, r * (0.24 + open * 0.3)), n = [-(b[1] - a[1]), b[0] - a[0]], l = Math.hypot(...n) || 1; im.poly([[a[0] + n[0] / l * 1.5, a[1] + n[1] / l * 1.5], [a[0] - n[0] / l * 1.5, a[1] - n[1] / l * 1.5], b], k < 4 ? H.steel[4] : Z.bone[2]); } };
  for (let i = 0; i < 3; i++) { const im = sac(30, 30, 15, 15, 4 + i * 2, 1, i, { veins: i * 2 }); const b = blood(30, 30, [[8 - i, 9, 1.4], [23, 10 - i, 1.2], [21, 23, 1.6]]); b.blit(outline(im, Bl[0]), 0, 0); add('bead', b, 15, 15); }
  for (let i = 0; i < 4; i++) withEcho(add, 'orb', (k, g) => { const W = 58, cx = 36, cy = 20, t = i / 4; if (g) return blood(W, 40, [[cx - 4, cy, g === 1 ? 6 : 3.4], ...strand(cx - 8, cy, cx - 22, cy + 3, g === 1 ? 3 : 2, 0.8, 7)], { ramp: g === 1 ? [Bl[0], Bl[0], Bl[1], Bl[1], Bl[2]] : [Bl[0], Bl[0], Bl[0], Bl[1], Bl[1]], gl: 99 }); const b = blood(W, 40, [...strand(cx - 7, cy + 4, cx - 27, cy + 6 + Math.sin(t * TAU) * 3, 4, 1, 12), ...strand(cx - 7, cy - 4, cx - 24, cy - 6 + Math.cos(t * TAU) * 3, 3.4, 0.8, 11), [cx - 31, cy + 7 + Math.sin(t * TAU) * 3, 1.7], [cx - 27, cy - 7, 1.3]]); const im = sac(W, 40, cx, cy, 12.5, 1 + 0.07 * Math.sin(t * TAU), i); maw(im, cx + 7.4, cy + 0.5, 5.4, 0.5 + 0.5 * Math.sin(t * TAU)); b.blit(outline(im, Bl[0]), 0, 0); return b; }, 36, 20);
  const legs = (W, HH, cx, cy, r, t) => { const b = box(W, HH); for (let k = 0; k < 7; k++) { const a = k * 51.4 + 10, q = Math.sin(t * TAU + k) * 5, p = [polar(cx, cy, a, r * 0.8), polar(cx, cy, a + 14 + q, r * 1.35), polar(cx, cy, a + 44 + q, r * 1.5)]; strip(b, p, (u) => 3 * (1 - u) + 0.7, (u, s) => (s > 0.1 ? Bl[3] : Bl[2])); const n = polar(cx, cy, a + 66 + q, r * 1.24); b.line(Math.round(p[2][0]), Math.round(p[2][1]), Math.round(n[0]), Math.round(n[1]), Z.bone[2]); } return b; };
  for (let i = 0; i < 4; i++) { const W = 56, c = 28, t = i / 4, sq = [1, 1.12, 1.02, 0.9][i], b = legs(W, W, c, c, 12, t); b.blit(outline(sac(W, W, c, c, 12.4 + (i === 1 ? 1 : 0), sq, i, { hot: i === 1 }), Bl[0]), 0, 0); add('latch', outline(b, Bl[0]), c, c); }
  for (let i = 0; i < 4; i++) withEcho(add, 'fat', (k, g) => { const W = 76, c = 38, t = i / 4; if (g) return blood(W, W, [[c - 6, c, g === 1 ? 9 : 5], ...strand(c - 10, c, c - 28, c + 4, 3, 1, 8)], { ramp: g === 1 ? [Bl[0], Bl[0], Bl[1], Bl[1], Bl[2]] : [Bl[0], Bl[0], Bl[0], Bl[1], Bl[1]], gl: 99 }); const b = legs(W, W, c, c, 15.5, t); b.blit(outline(sac(W, W, c, c, 18.6 + [0, 1.4, 0.6, -0.4][i], [1, 1.08, 1.03, 0.95][i], i, { hot: 1, veins: 7 }), Bl[0]), 0, 0); const d = blood(W, W, [[c + 4, c + 24 + i, 2.2], ...strand(c + 4, c + 17, c + 4, c + 22, 2, 1.2, 4), [c - 12, c + 23 - i, 1.6]]); d.blit(outline(b, Bl[0]), 0, 0); return d; }, 38, 38);
  for (let i = 0; i < 2; i++) add('drop', blood(12, 14, [[6, 8 + i, 2.4], [6, 4, 1.1]], { gl: 2 }), 6, 7);
  for (let i = 0; i < 4; i++) add('spurt', blood(48, 40, [...crown(24, 26, 7, [11, 17, 19, 18][i], [1, 1.05, 0.9, 0.6][i], -172, -8, i + 9, [2, 1.6, 1.2, 0.8][i]), ...(i < 2 ? [[24, 27, 4.4 - i]] : []), ...Array.from({ length: i * 2 }, (_, k) => [8 + hash(k, i, 1) * 32, 10 + i * 5 + hash(k, i, 2) * 14, 1.6])]), 24, 28);
  for (let i = 0; i < 6; i++) {   // the ring of it that goes out when it breaks: a wave, its crest beading into drops
    const W = 156, HH = 92, cx = 78, cy = 48, rx = [16, 34, 50, 60, 67, 71][i], ry = rx * 0.46, balls = []; const n = Math.round(rx * 1.5), w = [5, 5, 4.2, 3.2, 2.2, 1.4][i]; for (let k = 0; k < n; k++) { const a = (k / n) * TAU, z = fbm(k * 0.24, i, 5, 2); if (i > 2 && z < 0.24 + i * 0.05) continue; const s = Math.sin(a); balls.push([cx + Math.cos(a) * rx, cy + s * ry, w * (0.62 + 0.5 * z) * (s > 0 ? 1.1 : 0.72)]); } for (let k = 0; k < 14; k++) { const a = (k / 14) * TAU + 0.2, r1 = rx + 5 + i * 1.2, x = cx + Math.cos(a) * r1, y = cy + Math.sin(a) * (ry + 4) - [3, 6, 7, 5, 2, 0][i] * (0.6 + hash(k, 2, 2)); if (i < 4) balls.push(...strand(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, x, y, 1.7, 0.9, 4)); balls.push([x, y, 2.1 - i * 0.2]); }
    const im = blood(W, HH, balls, { gl: 9 }); if (i < 4) strip(im, oval(cx - 1, cy - 1, rx, ry), 0.7, (u, s, x, y) => (im.a(x, y) && im.get(x, y) !== Bl[0] ? (u > 0.5 ? Bl[3] : Bl[4]) : 0), { keep: (u) => fbm(u * 26, i, 8, 1) > 0.42 }); if (i === 0) { im.ellipse(cx, cy, 12, 8, Bl[3]); star(im, cx, cy, 34, 16, 10, 0, [Bl[2], Bl[3], Bl[4], E.moon[3]], { sharp: 0.55, wide: 0.44, gain: 1.9 }); } add('pulse', im, cx, cy);
  }
};

// ---- SANGUINE WARD: his blood climbs him in cords and stands off him in thorns; struck, they run the striker through
P.sanguineward = (add) => {
  const TR = [Bl[0], Bl[0], Bl[1], Bl[1], Bl[2], Bl[3], Bl[4]];
  for (let k = 0; k < 8; k++) {   // 16 px from its wet root to its point: short, so he shows whole inside the ring of them
    const c = 13, im = box(26, 26), a = k * 45, at = (d, o) => { const p = polar(c, c, a, d); return [p[0] - Math.sin(rad(a)) * o, p[1] + Math.cos(rad(a)) * o]; }, b0 = at(-7, 0), t = at(9, 0);
    for (const [d, o] of [[-1, 4.6], [1, -4.6]]) { const p = at(d - 3, Math.sign(o)), q = at(d + 1.5, o); crystal(im, p[0], p[1], q[0], q[1], 1.4, { ramp: TR, foot: 1, sh: 0.2 }); }
    crystal(im, b0[0], b0[1], t[0], t[1], 3.4, { ramp: TR, sh: 0.34, foot: 0.62 }); im.blit(liquid(box(26, 26), [[...at(-6.4, 0), 2.6]]), 0, 0); add('thorn', outline(im, Bl[0]), c, c);
  }
  for (let i = 0; i < 5; i++) { const W = 80, HH = 56, bx = 12, cy = 28, im = box(W, HH), l = [30, 62, 58, 40, 0][i]; if (i < 4) for (const [a, k] of [[-34, 0.62], [34, 0.62], [-17, 0.84], [17, 0.84], [0, 1]]) { const p = polar(bx, cy, a, i === 3 ? 16 : 2), q = polar(bx, cy, a, l * k + (i === 3 ? 18 : 0)); crystal(im, p[0], p[1], q[0], q[1], (i === 3 ? 2.4 : 4.4) * (0.7 + 0.3 * k), { ramp: TR, sh: 0.3, foot: 0.8 }); } outline(im, Bl[0]); const b = blood(W, HH, [...(i ? crown(bx + 2, cy, 6, [0, 26, 40, 50, 54][i], 0.8, -56, 56, i + 4, [0, 1.8, 1.5, 1.2, 0.8][i]) : []), [bx, cy, 5 - i * 0.7]]); b.blit(i === 3 ? erode(im, 0.36, 4, 5) : im, 0, 0); if (i === 1) star(b, bx + 60, cy, 11, 5, 8, 0, [Bl[4], E.moon[3], E.moon[3]], { sharp: 0.55 }); add('burst', b, bx - 4, cy); }
  for (let i = 0; i < 4; i++) { const W = 68, HH = 86, cx = 34, by = 82, balls = []; for (let k = 0; k < 3; k++) { const a0 = k * 120 + i * 90, h = 58 - k * 6; for (let j = 0; j < 72; j++) { const u = j / 71, a = a0 + u * 300, s = Math.sin(rad(a)); balls.push([cx + Math.cos(rad(a)) * (21 - u * 5), by - 4 - u * h + s * 4, (s > 0 ? 2.3 : 1.3) * (1 - u * 0.6)]); } const e = a0 + 300; balls.push([cx + Math.cos(rad(e)) * 16, by - 6 - h + Math.sin(rad(e)) * 4 - 3, 2.5]); } for (let k = 0; k < 19; k++) balls.push([cx - 27 + k * 3, by, 1.6 + 1.8 * Math.sin((k / 18) * Math.PI) + 0.8 * Math.sin(k * 1.7 + i * 1.6)]); add('rise', blood(W, HH, balls, { gl: 2.4 }), cx, by - 1); }
};

// Spell painters, part two: dark, blood, wind, earth. Each P[id](add) adds frames: add(part, img, ox, oy).
import { E, H, Z, GORE, INK, Img, clamp, lerp, hash, rad, fbm, R, L, Heat, heat, loopN, clean, outline, pad, facets, rim, rockPts, flame, fireImg, smoke, zig, strokes, shard, steps, ghost, withGhosts, crescent, cloudImg } from './_spellkit.mjs';
export const P = {};
const V = E.glassV;   // the dark's own violet, kept apart from his scarf

// ================================================================ DARK
// night is drawn inside out: the rim of a thing is the bright violet, its heart the black
const NIGHT = [V[1], V[3], V[4], V[2], INK, E.sky[0]], NIGHT_CUTS = [0.04, 0.12, 0.2, 0.3, 0.42, 0.6];
const nightImg = (hf, glow = true) => clean(hf.img(NIGHT, NIGHT_CUTS, glow ? [V[1], 0.001] : null));
const wisps = (hf, cx, cy, n, len, t, seed) => { for (let k = 0; k < n; k++) { const a = rad(160 + k * (40 / n) + Math.sin(t * 6.28 + k) * 10), l = len * (0.6 + 0.4 * hash(k, seed, 1)); strokes(hf, zig(cx, cy, cx + Math.cos(a) * l, cy + Math.sin(a) * l, 3, 2, k + seed), 1.6, 0.6, 0.5); } };

// ---- SHADE BOLT: night drawn into the palm, a black dart with a violet edge, and where it breaks, all is pulled in
P.shadebolt = (add) => {
  for (let i = 0; i < 3; i++) { const hf = heat(26, 26), c = 13; hf.blob(c, c, 3 + i * 1.5, 3 + i * 1.5, 1.1, 0.5); for (let k = 0; k < 6; k++) { const a = rad(k * 60 + i * 20), r0 = 12 - i * 2; hf.capsule(c + Math.cos(a) * r0, c + Math.sin(a) * r0, c + Math.cos(a) * (r0 - 4), c + Math.sin(a) * (r0 - 4), 0.6, 1.3, 0.35); } add('gather', nightImg(hf), c, c); }
  for (let i = 0; i < 3; i++) { const hf = heat(40, 16), t = i / 3; hf.capsule(6, 8, 36, 8, 1.6, 4.4, 1, 0.55); hf.blob(33, 8, 5, 4.6, 0.9, 0.8); wisps(hf, 12, 8, 4, 10, t, i * 3); withGhosts(add, 'dart', nightImg(hf), 36, 8, V[1]); }
  for (let i = 0; i < 7; i++) {
    const hf = heat(56, 56), c = 28;
    if (i < 3) { const r = [22, 15, 9][i]; hf.ring(c, c, r, r, 2.2, 0.5, null); for (let k = 0; k < 8; k++) { const a = rad(k * 45 + i * 12), r1 = r + 8; hf.capsule(c + Math.cos(a) * r1, c + Math.sin(a) * r1, c + Math.cos(a) * (r - 2), c + Math.sin(a) * (r - 2), 0.5, 1.4, 0.4); } hf.blob(c, c, 5 + i, 5 + i, 0.8, 0.6); }
    else if (i === 3) { hf.blob(c, c, 10, 10, 1, 0.4); }
    else { for (let k = 0; k < 9; k++) { const a = rad(k * 40 + i * 7), r0 = (i - 3) * 6, r1 = r0 + 12 - (i - 4) * 2; hf.capsule(c + Math.cos(a) * r0, c + Math.sin(a) * r0, c + Math.cos(a) * r1, c + Math.sin(a) * r1, 2.2 - (i - 4) * 0.5, 0.5, 0.5); } }
    add('implode', nightImg(hf), c, c);
  }
  const st = pad(26, 7); st.fill(0, 0, 25, 6, (x, y) => { const d = Math.hypot((x + 0.5 - 13) / 12, (y + 0.5 - 3.5) / 3), n = fbm(x / 3, y / 1.5, 4, 2); if (d + (n - 0.5) * 0.6 > 1) return 0; return d < 0.6 ? E.sky[0] : n > 0.6 ? V[2] : INK; });
  for (const im of steps(clean(st))) add('stain', im, 13, 4);
};

// ---- NIGHT WARDEN: a giant of night stands up out of a pool behind him, lifts a great blade over its head and brings it
// down across the room. Spectral: a dithered body inside a violet edge, a cold teal light on its upper left, eyes alight.
// The swing is a two-handed overhead cut: back over the shoulder, one smear over the top, the extreme held with the
// point in the floor ahead.
const GW = 330, GH = 252, GX = 112, GY = 242;   // frame size; the pool's middle (the origin)
// a heat field shaded as a solid: the light from the upper left on its slopes, banded into `ramp` (dark to light)
function shadeSolid(hf, ramp, cutoff = 0.02) {
  const img = new Img(hf.w, hf.h), g = (x, y) => hf.get(x, y), top = ramp.length - 1;
  img.fill(0, 0, hf.w - 1, hf.h - 1, (x, y) => {
    const v = g(x, y); if (v <= cutoff) return 0;
    const gx = g(x - 1, y) - g(x + 1, y), gy = g(x, y - 1) - g(x, y + 1), l = Math.hypot(gx * 14, gy * 14, 1), s = (gx * 14 * 0.6 + gy * 14 * 0.75 + 0.45) / l;
    return ramp[clamp(Math.floor((s * 0.62 + 0.38) * (top + 1)), 0, top)];
  });
  return img;
}
function warden(f) {
  // f: { sink, hands: [x, y] from the pool, ang (deg), smear: [a0, a1] | null, fade: 0 | 1 | 2 }
  const img = new Img(GW, GH), hf = heat(GW, GH), X = GX, Y = GY + f.sink;
  // a robe falling into the pool, a breastplate, great pauldrons, a crowned helm
  hf.capsule(X, Y + 6, X - 2, Y - 96, 36, 24, 0.9, 0.5);
  hf.blob(X, Y - 104, 30, 24, 1, 0.5);
  hf.blob(X - 30, Y - 110, 19, 15, 1.15, 0.6); hf.blob(X + 27, Y - 110, 20, 16, 1.15, 0.6);
  hf.blob(X + 3, Y - 128, 12, 8, 0.9, 0.5);
  hf.blob(X + 4, Y - 145, 14, 17, 1.1, 0.55);
  for (const [dx, h] of [[-9, 12], [3, 18], [15, 12]]) hf.capsule(X + 4 + dx, Y - 156, X + 4 + dx * 1.35, Y - 158 - h, 3.4, 0.8, 1, 0.5);
  // two arms to the grip: the forward hand on the grip, the back hand behind it
  const hx = X + f.hands[0], hy = Y + f.hands[1], ca = Math.cos(rad(f.ang)), sa = Math.sin(rad(f.ang)), bx = hx - ca * 13, by = hy - sa * 13;
  for (const [sx, sy, tx, ty] of [[X - 30, Y - 106, bx, by], [X + 27, Y - 106, hx, hy]]) { const mx = (sx + tx) / 2, my = (sy + ty) / 2, ex = mx + (tx > sx ? 6 : -8), ey = my + 14; hf.capsule(sx, sy, ex, ey, 12, 10, 1, 0.55); hf.capsule(ex, ey, tx, ty, 10, 8.5, 1, 0.55); hf.blob(tx, ty, 9, 9, 1.05, 0.6); }
  const body = shadeSolid(hf, [E.sky[0], V[1], V[1], V[2], V[3]]);
  // the robe's folds, the plate's edge, the visor; a cold teal light on the lit edge, violet on the dark one
  for (const [x0, x1] of [[-14, -22], [-2, -4], [12, 20]]) body.line(X + x0, Y - 84, X + x1, Y - 6, V[1]);
  body.line(X - 26, Y - 90, X + 26, Y - 90, V[1]); body.line(X - 22, Y - 89, X + 22, Y - 89, V[3]);
  rim(body, E.ice[5], (x, y) => x < X + 6); outline(body, V[1]);
  { const src = Img.from(body); for (let y = 1; y < GH - 1; y++) for (let x = 1; x < GW - 1; x++) if (src.a(x, y) && x > X - 6 && (!src.a(x + 1, y) || !src.a(x, y - 1))) body.px(x, y, V[4]); }
  body.rect(X - 6, Y - 146, 22, 3, INK); for (const ex of [X - 2, X + 8]) { body.rect(ex, Y - 146, 4, 2, E.ice[6]); body.px(ex + 4, Y - 146, E.ice[5]); }
  // the robe thins into the pool: checker, then sparse
  for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { if (!body.a(x, y)) continue; const u = y - (Y - 40); if (u > 0 && (u > 22 ? !(!(x & 1) && !(y & 1)) : (x + y) & 1)) body.px(x, y, 0); if (y > GY - 3) body.px(x, y, 0); }
  // the smear of the cut, behind everything: a crescent widening toward the blade, solid at the lead, dithered behind
  if (f.smear) {
    const [a0, a1] = f.smear;
    img.fill(0, 0, GW - 1, GY - 3, (x, y) => {
      const dx = x + 0.5 - hx, dy = y + 0.5 - hy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx) * 180 / Math.PI; if (a < a0 || a > a1) return 0;
      const u = (a - a0) / Math.max(1, a1 - a0), inner = 158 - 92 * u; if (d < inner || d > 160) return 0;
      if (u > 0.86) return d > 150 ? E.ice[6] : V[4];
      if (u > 0.55) return d > 152 ? V[4] : (x + y) & 1 ? V[3] : 0;
      return !(x & 1) && !(y & 1) ? V[2] : 0;
    });
  }
  img.blit(body, 0, 0);
  // the blade: a long grip, a broad guard, a blade as long as he is tall, its edge lit on the side toward the light
  if (f.sink < 50) {
    const nx = -sa, ny = ca, bl = new Img(GW, GH), P0 = [hx + ca * 10, hy + sa * 10], P1 = [hx + ca * 150, hy + sa * 150];
    bl.poly([[P0[0] + nx * 7, P0[1] + ny * 7], [P1[0] + nx * 3, P1[1] + ny * 3], [P1[0] + ca * 8, P1[1] + sa * 8], [P1[0] - nx * 3, P1[1] - ny * 3], [P0[0] - nx * 7, P0[1] - ny * 7]], (x, y) => {
      const s2 = (x + 0.5 - P0[0]) * nx + (y + 0.5 - P0[1]) * ny, lit = (nx * L[0] + ny * L[1]) > 0 ? s2 : -s2;
      return lit > 3 ? E.ice[6] : lit > 0.5 ? V[4] : lit > -3 ? V[3] : V[2];
    });
    bl.line(P0[0] + ca * 6, P0[1] + sa * 6, P1[0] - ca * 14, P1[1] - sa * 14, V[2]);
    bl.poly([[hx + ca * 7 + nx * 16, hy + sa * 7 + ny * 16], [hx + ca * 12 + nx * 16, hy + sa * 12 + ny * 16], [hx + ca * 12 - nx * 16, hy + sa * 12 - ny * 16], [hx + ca * 7 - nx * 16, hy + sa * 7 - ny * 16]], (x, y) => ((x + y) % 5 ? V[3] : V[4]));
    bl.line(hx - ca * 22, hy - sa * 22, hx + ca * 5, hy + sa * 5, V[2]); bl.rect(Math.round(hx - ca * 24) - 3, Math.round(hy - sa * 24) - 3, 6, 6, V[3]);
    outline(bl, V[1]);
    for (let y = 0; y < GY - 2; y++) for (let x = 0; x < GW; x++) { const c = bl.get(x, y); if (c >>> 24) img.px(x, y, c); }
    // the hands close over the grip, in front of it
    for (const [tx, ty] of [[hx, hy], [bx, by]]) for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const d = Math.hypot(i, j); if (d <= 5.2) img.px(Math.round(tx + i), Math.round(ty + j), d > 4.2 ? V[1] : i + j < -2 ? V[4] : V[2]); }
  }
  // the pool he stands in
  img.fill(GX - 60, GY - 8, GX + 60, GY + 7, (x, y) => { const d = Math.hypot((x + 0.5 - GX) / 58, (y + 0.5 - GY) / 6); if (d > 1) return img.get(x, y) || 0; return d > 0.88 ? V[3] : d > 0.74 ? INK : E.sky[0]; });
  if (f.fade) return ghost(img, f.fade === 1 ? V[3] : V[2], f.fade === 2);
  return clean(img, (c) => c === V[1] || c === E.ice[6] || c === INK);
}
P.nighttide = (add) => {
  const K = [
    { sink: 110, hands: [26, -84], ang: -92 }, { sink: 60, hands: [26, -86], ang: -92 }, { sink: 0, hands: [28, -88], ang: -92 },
    { sink: 0, hands: [-2, -168], ang: -128 },
    { sink: 0, hands: [30, -166], ang: -70, smear: [-128, -70] }, { sink: 0, hands: [62, -124], ang: -22, smear: [-70, -22] },
    { sink: 0, hands: [70, -86], ang: 22, smear: [-30, 22] }, { sink: 0, hands: [70, -84], ang: 23 },
    { sink: 36, hands: [66, -84], ang: 25, fade: 1 }, { sink: 84, hands: [62, -84], ang: 27, fade: 2 },
  ];
  for (const f of K) add('giant', warden(f), GX, GY);
  for (let i = 0; i < 5; i++) { const hf = heat(64, 16); hf.blob(32, 8, 8 + i * 6, 2 + i * 0.9, 1, 0.5); hf.ring(32, 8, 10 + i * 6, 3 + i, 1, 0.6); add('pool', nightImg(hf, false), 32, 8); }
  const scar = pad(150, 9); scar.fill(0, 0, 149, 8, (x, y) => { const u = x / 150, hw = 3.2 * Math.sin(u * Math.PI) + 0.3, dy = y + 0.5 - 4.5; if (Math.abs(dy) > hw) return 0; return Math.abs(dy) > hw - 1 ? (dy < 0 ? V[3] : V[2]) : fbm(x / 3, y, 6, 2) > 0.62 ? V[1] : E.sky[0]; });
  for (const im of steps(clean(scar))) add('scar', im, 0, 5);
  for (let i = 0; i < 3; i++) { const hf = heat(16, 16); wisps(hf, 8, 12, 2, 9, i / 3, i * 7 + 2); add('wisp', nightImg(hf, false), 8, 8); }
};

// ---- GRAVE HANDS: a pool of night opens under each of them; hands of shadow come up out of it, close, and hold
function shadowHand(h, close, lean, seed) {
  const W = 30, Hh = 62, img = new Img(W, Hh), by = 58, cx = 15, hf = heat(W, Hh), wy = by - h;
  if (h > 2) {
    hf.capsule(cx, by + 4, cx + lean, wy + 10, 4.2, 3.4, 1, 0.4);
    hf.blob(cx + lean, wy + 6, 5.4, 5, 1, 0.4);
    for (let k = 0; k < 4; k++) {
      const spread = (k - 1.5) * (1 - close * 0.6), base = [cx + lean + (k - 1.5) * 2.4, wy + 3], a = rad(-90 + spread * 22), l1 = 7, mid = [base[0] + Math.cos(a) * l1, base[1] + Math.sin(a) * l1], a2 = a + rad(close * 120 * (k < 2 ? 1 : 1)), tip = [mid[0] + Math.cos(a2) * 6, mid[1] + Math.sin(a2) * 6];
      hf.capsule(base[0], base[1], mid[0], mid[1], 1.6, 1.3, 1, 0.4); hf.capsule(mid[0], mid[1], tip[0], tip[1], 1.3, 0.6, 1, 0.4);
    }
    const ta = rad(-160 + close * 90); hf.capsule(cx + lean - 4, wy + 8, cx + lean - 4 + Math.cos(ta) * 7, wy + 8 + Math.sin(ta) * 7, 1.6, 0.8, 1, 0.4);
  }
  hf.each((x, y, v) => (y > by ? 0 : v));
  const out = nightImg(hf, false); rim(out, V[4], (x, y) => x < cx + lean + 2 && hf.get(x, y) < 0.35);
  return out;
}
P.gravehands = (add) => {
  for (let i = 0; i < 5; i++) { const hf = heat(56, 14), rx = [8, 14, 20, 24, 24][i]; hf.blob(28, 7, rx, rx * 0.22 + 1, 1, 0.3); if (i >= 2) hf.ring(28, 7, rx - 4 - (i - 2) * 2, rx * 0.16, 0.9, 0.5); add('pool', nightImg(hf, false), 28, 7); }
  { const hf = heat(56, 14); hf.blob(28, 7, 24, 6.3, 1, 0.3); for (const im of steps(nightImg(hf, false))) add('poolfade', im, 28, 7); }
  const K = [[6, 0, 0], [20, 0, -1], [36, 0.1, -2], [40, 0.6, 0], [38, 1, 1], [37, 1, 2], [20, 1, 1], [6, 1, 0]];
  K.forEach(([h, c, l], i) => add('hand', shadowHand(h, c, l, i), 15, 58));
};

// ---- UMBRAL ORB: a black sun with a bright ring and a turning disc of stolen light. It drinks the light; then it falls in.
function hole(r, t, seed) {
  const S = Math.ceil(r * 5), img = new Img(S, S), c = S / 2, disc = heat(S, S);
  disc.each((x, y) => { const dx = x - c, dy = (y - c) / 0.3, d = Math.hypot(dx, dy); if (d < r * 1.25 || d > r * 2.3) return 0; const a = Math.atan2(dy, dx); return (1 - Math.abs(d - r * 1.7) / (r * 0.62)) * 0.8 + Math.cos(a * 3 - t * Math.PI * 2 + d * 0.3) * 0.25; });
  const back = clean(disc.img([V[1], V[2], V[3], V[4], E.ice[6]], [0.08, 0.3, 0.5, 0.7, 0.88]));
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const c2 = back.get(x, y); if (c2 >>> 24 && y < c) img.px(x, y, c2); }   // the far half of the disc, behind
  img.fill(0, 0, S - 1, S - 1, (x, y) => { const d = Math.hypot(x + 0.5 - c, y + 0.5 - c); if (d > r + 1.6) return img.get(x, y) || 0; return d > r + 0.4 ? (x + y < 2 * c ? E.ice[6] : V[4]) : d > r - 0.8 ? V[3] : E.sky[0]; });
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const c2 = back.get(x, y); if (c2 >>> 24 && y >= c) img.px(x, y, c2); }  // the near half, across the front
  return clean(img);
}
P.umbralorb = (add) => {
  for (const r of [3, 5, 7]) add('born', hole(r, 0, 1), Math.ceil(r * 5) / 2, Math.ceil(r * 5) / 2);
  for (let i = 0; i < 6; i++) withGhosts(add, 'orb', hole(9, i / 6, 1), 23, 23, V[1]);
  for (let i = 0; i < 8; i++) {
    const S = 110, c = 55, hf = heat(S, S);
    if (i === 0) { hf.blob(c, c, 6, 6, 1.4, 0.5); for (let k = 0; k < 12; k++) { const a = rad(k * 30); hf.capsule(c + Math.cos(a) * 30, c + Math.sin(a) * 30, c + Math.cos(a) * 8, c + Math.sin(a) * 8, 0.6, 1.6, 0.6); } }
    else if (i === 1) hf.blob(c, c, 4, 4, 1.4, 0.4);
    else if (i === 2) { hf.blob(c, c, 22, 22, 1.4, 0.4); }
    else { const r = [0, 0, 0, 28, 38, 46, 52, 54][i], th = [0, 0, 0, 5, 4, 3, 2, 1.5][i]; hf.ring(c, c, r, r, th, 1.2 - (i - 3) * 0.15, i >= 5 ? (a) => hash(Math.floor((a + 4) * 5), i, 3) > 0.35 : null); if (i === 3) hf.blob(c, c, 10, 10, 1, 0.5); }
    const ramp = [V[1], V[2], V[3], V[4], E.ice[6], E.moon[3]];
    add('collapse', clean(hf.img(ramp, [0.06, 0.22, 0.4, 0.58, 0.76, 0.9], i < 4 ? [V[1], 0.001] : null)), c, c);
  }
  const sc = pad(40, 8); sc.fill(0, 0, 39, 7, (x, y) => { const d = Math.hypot((x + 0.5 - 20) / 19, (y + 0.5 - 4) / 3.4), a = Math.atan2(y + 0.5 - 4, (x + 0.5 - 20) / 5); if (d > 1) return 0; if (d > 0.35 && Math.abs(Math.sin(a * 5 + d * 4)) > 0.86) return V[2]; return d < 0.55 ? E.sky[0] : INK; });
  for (const im of steps(clean(sc))) add('scar', im, 20, 4);
};

// ================================================================ BLOOD
const BLOOD_CUTS = [0.1, 0.28, 0.48, 0.68, 0.86];
const bloodImg = (hf, glow = false) => clean(hf.img(R.blood, BLOOD_CUTS, glow ? [GORE.blood[0], 0.001] : null));
const B = GORE.blood;
// ---- BLOOD NEEDLE: a bead of his blood in the palm, five needles out of it one after another
P.bloodneedle = (add) => {
  for (let i = 0; i < 3; i++) { const hf = heat(16, 16), r = [2.5, 3.6, 4.6][i]; hf.blob(8, 9 - i * 0.5, r, r * (1.1 + i * 0.1), 1.1, 0.7); hf.capsule(8, 9 + r, 8, 12 + r, 1.2, 0.4, 0.8); const img = bloodImg(hf); img.px(7, 7 - i, B[4]); add('bead', img, 8, 9); }
  for (let v = 0; v < 2; v++) { const hf = heat(34, 7); hf.capsule(2 + v * 3, 3.5, 31, 3.5, 0.6, 1.8, 1, 0.5); hf.capsule(31, 3.5, 33.5, 3.5, 1.4, 0.4, 1.2, 0.5); const img = bloodImg(hf); img.px(32, 3, B[4]); img.px(31, 3, B[4]); withGhosts(add, 'needle', img, 33, 3, B[1]); }
  for (let i = 0; i < 4; i++) { const hf = heat(30, 30), c = 15; if (i < 2) hf.blob(c, c, 5 - i, 5 - i, 1.1, 0.6); for (let k = 0; k < 7; k++) { const a = rad(k * 51 + i * 13), r0 = i * 3, r1 = 7 + i * 3.6; hf.capsule(c + Math.cos(a) * r0, c + Math.sin(a) * r0 + i, c + Math.cos(a) * r1, c + Math.sin(a) * r1 + i * 1.5, 1.8 - i * 0.3, 0.6, 1); } add('hit', bloodImg(hf), c, c); }
};
// ---- CRIMSON RAIN: a red cloud swells over them; needles of blood pour out of it
P.crimsonrain = (add) => {
  const ramp = [E.carpet[0], B[0], B[1], B[2], B[3], B[4]];
  for (let i = 0; i < 3; i++) add('gather', cloudImg(170, 46, i / 3, 8, ramp, { cut: (x, y) => (fbm(x / 6, y / 5, i, 2) > 0.34 + i * 0.13 ? 1 : 0) }), 85, 24);
  for (let i = 0; i < 4; i++) add('cloud', cloudImg(170, 52, i / 4, 8, ramp, { drips: 9, belly: 0.72 }), 85, 24);
  for (let v = 0; v < 2; v++) { const hf = heat(7, 22); hf.capsule(3.5, 1 + v * 2, 3.5, 20, 0.6, 1.6, 1, 0.5); const img = bloodImg(hf); img.px(3, 20, B[4]); withGhosts(add, 'needle', img, 3, 20, B[1]); }
  for (let i = 0; i < 3; i++) { const hf = heat(20, 12), c = 10; for (let k = 0; k < 4; k++) { const a = rad(205 + k * 43), r = 3 + i * 3; hf.capsule(c, 10, c + Math.cos(a) * r, 10 + Math.sin(a) * r * (1 - i * 0.2), 1.4 - i * 0.3, 0.6, 1); } hf.blob(c, 10.5, 4 + i, 1.4, 1, 0.6); add('splash', bloodImg(hf), c, 10); }
};
// ---- LEECH: a fat orb of blood with a glossy skin and a ring of teeth flies out, fastens on one of them by a thick cord
// and drinks; the cord pulses toward him, and it comes back to him gorged and bursts over him in a red pulse
function leechImg(r, open, t, fat) {
  const S2 = Math.ceil(r * 2 + 14), c = S2 / 2, hf = heat(S2, S2), wob = Math.sin(t * 6.28);
  hf.blob(c, c, r * (1 + wob * 0.07), r * (1 - wob * 0.07), 1.2, 0.55);
  hf.capsule(c - r * 0.8, c, c - r - 5 - (t * 4) % 4, c + wob * 2.5, r * 0.42, 0.8, 0.85);           // a tail of blood behind it
  const img = clean(hf.img([B[0], B[1], B[2], B[3], B[4]], [0.06, 0.22, 0.45, 0.7, 0.9], [E.carpet[0], 0.001]));
  const mx = Math.round(c + r * 0.5), my = Math.round(c + 1), mr = Math.max(2, Math.round(r * 0.48 * open));   // the mouth, a ring of teeth
  for (let y = -mr; y <= mr; y++) for (let x = -mr; x <= mr; x++) { const d = Math.hypot(x, y); if (d <= mr) img.px(mx + x, my + y, d > mr - 1.2 && ((Math.atan2(y, x) * 5 / Math.PI + 10) % 2) < 1 ? E.moon[2] : d < mr * 0.5 ? INK : E.carpet[0]); }
  const gx = Math.round(c - r * 0.42), gy = Math.round(c - r * 0.5);                                  // the gloss on its skin, toward the light
  img.rect(gx, gy, 2 + (r > 10 ? 1 : 0), 2, E.moon[3]); img.px(gx + 2 + (r > 10 ? 1 : 0), gy, B[4]); img.px(gx - 1, gy + 2, B[4]); if (r > 10) img.rect(gx + 4, gy - 1, 2, 1, B[4]);
  for (let k = 0; k < (fat ? 4 : 2); k++) { const a = rad(200 + k * 50), x = Math.round(c + Math.cos(a) * r * 0.62), y = Math.round(c + Math.sin(a) * r * 0.62); img.rect(x, y, 2, 1, B[1]); }   // veins
  outline(img, E.carpet[0]); if (fat) rim(img, B[4], (x, y) => y < c - 2);
  return img;
}
P.leech = (add) => {
  for (let i = 0; i < 3; i++) { const hf = heat(22, 22), r = [3, 4.5, 6][i]; hf.blob(11, 11, r, r, 1.2, 0.6); for (let k = 0; k < 5; k++) { const a = rad(k * 72 + i * 20), r0 = 10 - i; hf.capsule(11 + Math.cos(a) * r0, 11 + Math.sin(a) * r0, 11 + Math.cos(a) * (r0 - 3), 11 + Math.sin(a) * (r0 - 3), 0.5, 1.2, 0.6); } add('bead', bloodImg(hf, true), 11, 11); }
  for (let i = 0; i < 4; i++) withGhosts(add, 'orb', leechImg(8, 0.6 + (i & 1) * 0.4, i / 4, false), 15, 15, B[1]);
  for (let i = 0; i < 4; i++) add('latch', leechImg(9.5, [1.1, 0.5, 1.2, 0.7][i], i / 4, false), 16, 16);
  for (let i = 0; i < 4; i++) withGhosts(add, 'fat', leechImg(14, 0.5, i / 4, true), 21, 21, B[1]);
  for (let i = 0; i < 2; i++) { const hf = heat(8, 10); hf.blob(4, 6, 2.6 - i * 0.6, 3 - i * 0.6, 1.2, 0.7); hf.capsule(4, 6, 4, 1, 1.2, 0.3, 0.8); add('drop', bloodImg(hf), 4, 5); }
  // a spurt of blood out of the one it drinks from
  for (let i = 0; i < 4; i++) { const hf = heat(36, 30), c = 18; for (let k = 0; k < 6; k++) { const a = rad(-150 + k * 24 + i * 4), r0 = 2 + i * 3, r1 = 8 + i * 4; hf.capsule(c + Math.cos(a) * r0, 22 + Math.sin(a) * r0 + i * i * 0.4, c + Math.cos(a) * r1, 22 + Math.sin(a) * r1 + i * i * 0.8, 2 - i * 0.35, 0.6, 1.1); } add('spurt', bloodImg(hf), c, 22); }
  // the red pulse when it comes home: a ring of blood light that goes out from him, thinning to dither
  for (let i = 0; i < 6; i++) { const hf = heat(132, 72), r = 10 + i * 10; hf.ring(66, 38, r, r * 0.52, 3.2 - i * 0.3, 1.1 - i * 0.1); if (i < 2) hf.blob(66, 38, 18 - i * 4, 14 - i * 4, 1, 0.7); const img = clean(hf.img([B[1], B[2], B[3], B[4]], [0.1, 0.35, 0.6, 0.82], i < 4 ? [B[0], 0.001] : null)); if (i >= 4) img.recolor((col, x, y) => ((x + y) & 1 ? 0 : col)); add('pulse', img, 66, 38); }
};
// ---- SANGUINE WARD: blood rises round him in a spiral and sets into thorns that turn about him
P.sanguineward = (add) => {
  for (let k = 0; k < 8; k++) { const a = rad(k * 45), img = pad(26, 26), hf = heat(26, 26); hf.capsule(13 - Math.cos(a) * 4, 13 - Math.sin(a) * 4, 13 + Math.cos(a) * 11, 13 + Math.sin(a) * 11, 3.6, 0.4, 1.15, 0.6); img.blit(bloodImg(hf), 0, 0); outline(img, E.carpet[0]); add('thorn', img, 13, 13); }
  for (let i = 0; i < 5; i++) { const hf = heat(60, 40), s = [0.5, 1, 1, 0.8, 0.5][i]; for (let k = 0; k < 6; k++) { const a = rad(-40 + k * 16 + (i & 1) * 4), l = (20 + 16 * hash(k, 3, 1)) * s; hf.capsule(6, 20, 6 + Math.cos(a) * l, 20 + Math.sin(a) * l, 3.2 * s, 0.4, 1.1, 0.6); } if (i >= 3) hf.sub((x, y) => (fbm(x / 3, y / 3, i, 2) > 0.62 ? 0.6 : 0)); const img = bloodImg(hf); if (i < 3) outline(img, E.carpet[0]); add('burst', img, 6, 20); }
  for (let i = 0; i < 4; i++) { const hf = heat(48, 70), t = i / 4; for (let k = 0; k < 14; k++) { const u = ((k / 14 + t * 0.5) % 1), a = u * Math.PI * 4 + k, x = 24 + Math.cos(a) * 16, y = 66 - u * 60; if (Math.sin(a) < -0.2) continue; hf.blob(x, y, 3.2, 3.6, 1.15, 0.7); hf.capsule(x, y, x, y + 6, 1.8, 0.5, 0.9); } add('rise', bloodImg(hf), 24, 66); }
};

// ================================================================ WIND
const W_RAMP = R.wind, W_CUTS = [0.12, 0.3, 0.48, 0.64, 0.8, 0.92];
const windImg = (hf, glow = true) => clean(hf.img(W_RAMP, W_CUTS, glow ? [E.verdigris[0], 0.001] : null));
// a funnel of wind: streaks wound round it, the far side darker, through its hollow middle
function twister(W, Hh, t, seed, s = 1) {
  const hf = heat(W, Hh), cx = W / 2;
  hf.each((x, y) => {
    const u = y / Hh, r = lerp(W * 0.46, 3.5, Math.pow(u, 0.7)) * s, sway = Math.sin(u * 5 + t * Math.PI * 2) * 3 * u, dx = (x - cx - sway) / r; if (Math.abs(dx) > 1.02) return 0;
    const th = Math.acos(clamp(dx, -1, 1)), turn = y * 0.075 - t;
    const front = ((th / Math.PI) * 1.5 + turn) % 1, back = ((-th / Math.PI) * 1.5 + turn + 3) % 1;
    const fv = front < 0.3 ? 0.55 + Math.sin(th) * 0.4 : 0, bv = back < 0.22 ? 0.26 : 0, edge = Math.abs(dx) > 0.9 ? 0.32 : 0;
    return Math.max(fv, bv, edge) - (fbm(x / 4, y / 4, seed, 2) > 0.66 ? 0.3 : 0);
  });
  return hf;
}
P.gust = (add) => {
  for (let i = 0; i < 3; i++) add('small', windImg(twister(24, 36, i / 3, 3, 0.9)), 12, 35);
  for (let i = 0; i < 6; i++) { const hf = twister(56, 92, i / 6, 5); for (let k = 0; k < 4; k++) { const a = (i / 6 + k / 4) * Math.PI * 2, y = 20 + k * 18, x = 28 + Math.cos(a) * (24 - k * 3); if (Math.sin(a) > 0) hf.blob(x, y, 2, 2, 0.9, 0.6); } add('twister', windImg(hf), 28, 91); }
  const sw = pad(40, 7); sw.fill(0, 0, 39, 6, (x, y) => { const d = Math.hypot((x + 0.5 - 20) / 19, (y + 0.5 - 3.5) / 3), a = Math.atan2((y + 0.5 - 3.5) * 5, x + 0.5 - 20); if (d > 1 || d < 0.3) return 0; return Math.abs(Math.sin(a * 2 + d * 7)) > 0.8 ? Z.dirt[3] : 0; });
  for (const im of steps(clean(sw))) add('swirl', im, 20, 4);
};
// ---- RAZOR WIND: a storm of crescents, wave on wave
P.razorwind = (add) => {
  for (const [part, r] of [['bladeS', 10], ['bladeM', 15], ['bladeL', 21]]) for (let i = 0; i < 3; i++) {
    const W = Math.ceil(r * 2 + 30), Hh = Math.ceil(r * 2 + 6), cx = W - r - 3, cy = Hh / 2, hf = heat(W, Hh);
    crescent(hf, cx, cy, r, r * 0.42, 1.15, 1); for (let k = 0; k < 3; k++) { const yy = cy + (k - 1) * r * 0.55, l = 10 + k * 4 + i * 3; hf.capsule(cx - r * 0.3 - l, yy, cx - r * 0.3, yy, 0.6, 1.2, 0.6); }
    const img = windImg(hf); rim(img, E.moon[3], (x, y) => x > cx); withGhosts(add, part, img, cx, cy, H.verdigris[0]);
  }
  for (let i = 0; i < 4; i++) { const hf = heat(36, 36), c = 18, l = [8, 16, 18, 16][i], w = [3, 2.6, 1.8, 1][i]; hf.capsule(c - l, c + l * 0.8, c + l, c - l * 0.8, w * 0.4, w, 1.2); hf.capsule(c + l, c - l * 0.8, c + l + 3, c - l * 0.8 - 2.4, w, 0.4, 1.2); add('cut', clean(hf.img([E.verdigris[1], H.verdigris[2], E.ice[6], E.moon[3]], [0.12, 0.35, 0.6, 0.82])), c, c); }
  for (let i = 0; i < 3; i++) { const hf = heat(22, 22), c = 11; hf.each((x, y) => { const dx = x - c, dy = y - c, d = Math.hypot(dx, dy); if (d > 10) return 0; return (Math.cos(Math.atan2(dy, dx) * 2 - d * 0.6 - (i / 3) * 6.28) * 0.5 + 0.5) * (1 - d / 10) * 1.3 - 0.15; }); add('swirl', windImg(hf, false), c, c); }
  const gash = pad(22, 22); for (let k = 0; k < 3; k++) gash.line(3 + k * 5, 19, 10 + k * 5, 3, k === 1 ? INK : E.sky[1]); for (let k = 0; k < 3; k++) gash.line(4 + k * 5, 19, 11 + k * 5, 3, E.stone[4]);
  for (const im of steps(gash)) add('gash', im, 11, 11);
};
// ---- TAILWIND: a gust bursts out round his feet; ribbons of wind wind up about him, bright on the near side and dark
// where they turn away, with leaves caught in them; while it lasts he leaves afterimages when he runs
function ribbon(front, back, cx, by, t, n, rx, h, ph, w) {
  let px = null, py = 0;
  for (let k = 0; k <= 120; k++) {
    const u = k / 120, a = u * Math.PI * 2 * n + t * Math.PI * 2 + ph, x = cx + Math.cos(a) * (rx + u * 8), y = by - 6 - u * h, near = Math.sin(a) > 0, thick = w * (0.5 + Math.sin(u * Math.PI) * 0.7) * (0.55 + 0.45 * Math.abs(Math.sin(a)));
    if (px !== null) (near ? front : back).capsule(px, py, x, y, thick + 0.6, thick + 0.6, near ? 1.05 : 0.5, near ? 0.8 : 0.4);
    px = x; py = y;
  }
}
P.tailwind = (add) => {
  for (let i = 0; i < 6; i++) {
    const W = 96, Hh = 112, cx = 48, by = 108, t = i / 6, back = heat(W, Hh), front = heat(W, Hh);
    ribbon(front, back, cx, by, t, 1.6, 22, 92, 0, 2.6); ribbon(front, back, cx, by, t, 1.3, 30, 70, 2.4, 2.2); ribbon(front, back, cx, by, t, 1.1, 16, 100, 4.2, 1.6);
    const fi = windImg(front, false), bi = clean(back.img([E.verdigris[0], H.verdigris[0], H.verdigris[1]], [0.08, 0.25, 0.42]));
    rim(fi, E.moon[3], (x, y) => !fi.a(x, y - 1)); add('wrapB', bi, cx, by); add('wrapF', fi, cx, by);
  }
  // a leaf, turning: painted at each angle (autumn colours, lit edge)
  for (let i = 0; i < 8; i++) { const img = pad(12, 12), a = rad(i * 45), sq = 0.35 + 0.65 * Math.abs(Math.cos(rad(i * 22.5))), ca = Math.cos(a), sa = Math.sin(a);
    img.fill(0, 0, 11, 11, (x, y) => { const dx = x + 0.5 - 6, dy = y + 0.5 - 6, u = dx * ca + dy * sa, v = (-dx * sa + dy * ca) / sq; if (Math.abs(u) > 4.6 || Math.abs(v) > 2.6 * (1 - Math.pow(u / 4.6, 2))) return 0; return Math.abs(v) < 0.6 ? E.bronze[3] : v < 0 ? E.bronze[6] : E.bronze[5]; });
    outline(img, E.bronze[1]); add('leaf', clean(img), 6, 6); }
  // the burst at his feet as it takes him: a flat ring of wind thrown out along the floor
  for (let i = 0; i < 6; i++) { const hf = heat(176, 40), r = 16 + i * 13; hf.ring(88, 28, r, r * 0.2, 2.8 - i * 0.25, 1.1 - i * 0.12, (a) => (Math.sin(a * 3 + i) + 1.2) > 0.4); for (let k = 0; k < 6; k++) { const a = rad(k * 60 + i * 14), x = 88 + Math.cos(a) * r, y = 28 + Math.sin(a) * r * 0.2; hf.capsule(x, y, x - Math.sin(a) * 10, y - 6 - i, 1.4, 0.5, 0.8); }
    const img = windImg(hf, i < 4); if (i >= 4) img.recolor((col, x, y) => ((x + y) & 1 ? 0 : col)); add('ring', img, 88, 28); }
  for (let i = 0; i < 4; i++) { const hf = heat(24, 12); for (let k = 0; k < 3; k++) hf.blob(8 + k * 5 + i * 2, 9 - k * 0.6, 3 + i * 0.6, 2.4 + i * 0.3, 1 - i * 0.22, 0.8); add('puff', clean(hf.img([Z.dirt[2], Z.dirt[3], Z.dirt[4]], [0.1, 0.4, 0.7])), 12, 10); }
};

// ================================================================ EARTH
const S = R.stone;   // hall stone, warm: S[2] .. S[7]
const STONE = [S[2], S[3], S[4], S[5], S[6], S[7]];
function rock(r, turn, seed, n = 7) { const sz = Math.ceil(r * 2 + 4), c = sz / 2, img = pad(sz, sz); facets(img, rockPts(c, c, r, n, 0.2, seed, turn), [c - r * 0.25, c - r * 0.3], STONE); for (let k = 0; k < 2; k++) { const a = rad(turn + k * 140 + 30), p = zig(c, c, c + Math.cos(a) * r * 0.8, c + Math.sin(a) * r * 0.8, 2, 1.5, seed + k); img.line(p[0][0], p[0][1], p[1][0], p[1][1], S[2]); img.line(p[1][0], p[1][1], p[2][0], p[2][1], S[2]); } outline(img, INK, S[2]); return img; }
const dustImg = (hf) => clean(hf.img([Z.dirt[1], Z.dirt[2], Z.dirt[3], Z.dirt[4], Z.gambeson[2]], [0.08, 0.26, 0.46, 0.66, 0.84]));
function crack(add, part, w, seed, glow = null) {
  const img = pad(w, 7); let x = 1, y = 3; while (x < w - 1) { const nx = x + 2 + Math.floor(hash(x, seed, 1) * 3), ny = clamp(Math.round(3 + (hash(x, seed, 2) - 0.5) * 4), 1, 5); img.line(x, y, nx, ny, INK); img.line(x, y + 1, nx, ny + 1, S[1]); if (hash(x, seed, 3) > 0.6) img.line(nx, ny, nx + 1, ny + (ny > 3 ? -2 : 2), INK); x = nx; y = ny; }
  const lit = Img.from(img); if (glow) lit.recolor((c, xx) => (c === INK && hash(xx, seed, 4) > 0.5 ? glow : c));
  for (const im of [lit, ...steps(img)]) add(part, im, w >> 1, 4);
}
// ---- STONE FIST: the floor ahead splits along a burning seam, and a fist of stone the height of two men punches up out
// of it, throwing the floor's slabs aside. It hangs there, cracks, and falls back into the earth as rubble.
const FW = 104, FH = 176, FX0 = 52, FY0 = 168;   // the fist's frames: the origin is the floor under its middle
const WARM = [S[1], S[2], S[3], S[4], S[5], S[6], S[7]];
// a heat field shaded as a solid lit from the upper left (its slopes facing the light are the bright ones), banded into
// `ramp` dark to light; `k` how steep the field's slopes are taken to be
function shadeLit(hf, ramp, k = 14, cutoff = 0.02, amb = 0.38) {
  const img = new Img(hf.w, hf.h), g = (x, y) => hf.get(x, y), top = ramp.length - 1;
  img.fill(0, 0, hf.w - 1, hf.h - 1, (x, y) => {
    const v = g(x, y); if (v <= cutoff) return 0;
    const gx = (g(x + 1, y) - g(x - 1, y)) * k, gy = (g(x, y + 1) - g(x, y - 1)) * k, l = Math.hypot(gx, gy, 1), s = (gx * 0.6 + gy * 0.75 + 0.45) / l;
    return ramp[clamp(Math.floor((s * 0.62 + amb) * (top + 1)), 0, top)];
  });
  return img;
}
// a billow of dust: lumps that roll out from (cx, by) to `sp` either side, lit on top; `thin` (0..1) eats it away
const DUSTR = [Z.dirt[1], Z.dirt[2], Z.dirt[3], Z.dirt[4], Z.gambeson[2]];
function billow(W, Hh, cx, by, sp, s, thin, seed) {
  const hf = heat(W, Hh);
  for (let k = 0; k < 16; k++) { const side = k & 1 ? 1 : -1, u = (k >> 1) / 7, x = cx + side * sp * (0.2 + u * 0.85) + (hash(k, seed, 1) - 0.5) * 8, r = (9 + 7 * hash(k, seed, 2)) * s * (1.1 - u * 0.45) + 2, y = by - r * 0.7 - (1 - u) * 12 * s; hf.blob(x, y, r * 1.15, r, 1, 0.5); }
  if (thin) hf.sub((x, y) => (fbm(x / 6, y / 6, seed, 2) < thin ? 1 : 0));
  return clean(shadeLit(hf, DUSTR, 10, 0.02, 0.3));
}
const boxy = (hf, cx, cy, rx, ry, peak = 1, pw = 0.5, n = 4) => hf.stamp((x, y) => { const d = Math.pow(Math.pow(Math.abs(x - cx) / rx, n) + Math.pow(Math.abs(y - cy) / ry, n), 1 / n); return d >= 1 ? 0 : peak * Math.pow(1 - d, pw); }, cx - rx, cy - ry, cx + rx, cy + ry);
// a block of the floor, its top face toward the light, turned by `deg` (painted at that angle, never turned as a bitmap)
function block(img, cx, cy, w, h, deg, o = {}) {
  const ca = Math.cos(rad(deg)), sa = Math.sin(rad(deg)), P = (x, y) => [cx + x * ca - y * sa, cy + x * sa + y * ca];
  const pts = [P(-w / 2, -h / 2), P(w / 2, -h / 2), P(w / 2, h / 2), P(-w / 2, h / 2)];
  facets(img, pts, P(-w * 0.12, -h * 0.18), o.ramp || STONE, { gain: 1.1 });
  if (o.seam) img.line(Math.round(P(-w / 2 + 2, -h / 2 + 2)[0]), Math.round(P(-w / 2 + 2, -h / 2 + 2)[1]), Math.round(P(w / 2 - 2, -h / 2 + 2)[0]), Math.round(P(w / 2 - 2, -h / 2 + 2)[1]), o.seam);
  return pts;
}
function fistImg(r, o = {}) {
  const hf = heat(FW, FH), X = FX0, F = FY0, T = F - r;
  hf.capsule(X + 3, T + 44, X - 3, F + 70, 13.5, 17, 1, 0.42);                       // the forearm, going down into the earth
  boxy(hf, X, T + 60, 18.5, 6.5, 1.08, 0.4);                                         // a bracer at the wrist
  boxy(hf, X, T + 24, 24, 20, 1.1, 0.34);                                            // the fist
  for (let k = 0; k < 4; k++) hf.blob(X - 16 + k * 10.6, T + 8, 6.4, 6, 1.16, 0.5);  // four knuckles on top
  hf.capsule(X - 23, T + 33, X + 3, T + 28, 6.6, 5.4, 1.2, 0.5);                     // the thumb, across the front
  const img = shadeLit(hf, WARM);
  const L1 = S[1], L2 = S[2];
  for (let k = 0; k < 3; k++) { const x = X - 11 + k * 10.6; img.line(Math.round(x), T + 6, Math.round(x), T + 22, L1); img.line(Math.round(x) + 1, T + 12, Math.round(x) + 1, T + 21, S[5]); }   // the fingers
  img.line(X - 20, T + 23, X + 21, T + 22, L2); img.line(X - 19, T + 24, X + 20, T + 23, S[5]);
  img.line(X - 26, T + 39, X + 4, T + 34, L1);                                       // under the thumb
  img.line(X - 18, T + 54, X + 18, T + 54, L1); img.line(X - 18, T + 66, X + 18, T + 66, L1);
  // a burning seam up the arm and a rune on the bracer: the earth's fire inside it
  const seam = zig(X - 4, F + 4, X + 3, T + 68, 6, 3, 11); for (let j = 0; j + 1 < seam.length; j++) { img.line(seam[j][0], seam[j][1], seam[j + 1][0], seam[j + 1][1], E.flame[2]); img.line(seam[j][0] + 1, seam[j][1], seam[j + 1][0] + 1, seam[j + 1][1], E.flame[1]); }
  { const cy = T + 60; img.vline(X, cy - 3, cy + 3, E.gold[4]); img.hline(X - 3, X + 3, cy - 1, E.gold[4]); img.px(X - 3, cy + 2, E.gold[3]); img.px(X + 3, cy + 2, E.gold[3]); }
  for (let k = 0; k < 3; k++) { const p = zig(X + 12 - k * 6, T + 74 + k * 12, X + 6 - k * 4, T + 96 + k * 14, 3, 2, 20 + k); for (let j = 0; j + 1 < p.length; j++) img.line(p[j][0], p[j][1], p[j + 1][0], p[j + 1][1], L1); }
  if (o.cracks) for (let k = 0; k < o.cracks * 2; k++) { const p = zig(X - 18 + hash(k, 5, 1) * 36, T + 4 + hash(k, 5, 2) * 30, X - 14 + hash(k, 5, 3) * 30, T + 40 + hash(k, 5, 4) * 50, 4, 3, 40 + k); for (let j = 0; j + 1 < p.length; j++) { img.line(p[j][0], p[j][1], p[j + 1][0], p[j + 1][1], INK); if (o.cracks > 1) img.line(p[j][0] + 1, p[j][1], p[j + 1][0] + 1, p[j + 1][1], E.flame[1]); } }
  rim(img, S[7], (x, y) => x < X + 10 && y < F - 2); outline(img, INK, S[2]);
  if (o.eat) { const src = Img.from(img); for (let y = 0; y < FH; y++) for (let x = 0; x < FW; x++) if (src.a(x, y) && fbm(x / 7, y / 7, 9, 2) < o.eat - (y - T) / 260) img.px(x, y, 0); }
  for (let y = F; y < FH; y++) for (let x = 0; x < FW; x++) img.px(x, y, 0);         // nothing under the floor
  return clean(img);
}
// the floor round the hole: its slabs thrown up on edge, the earth under them, the hole itself
function rubbleImg(lift, seed) {
  const img = new Img(FW, FH), X = FX0, F = FY0;
  img.ellipse(X, F, 26 + lift * 0.1, 3.4, INK);
  for (const [dx, w, h, k] of [[-34, 16, 7, -1], [-22, 13, 6, -1], [24, 15, 7, 1], [35, 12, 6, 1], [-46, 10, 5, -1], [45, 10, 5, 1]]) {
    const a = k * (12 + lift * (0.9 + 0.3 * hash(dx, seed, 1))) * (Math.abs(dx) > 40 ? 0.5 : 1), up = Math.min(10, lift * 0.25) * (Math.abs(dx) > 40 ? 0.4 : 1);
    block(img, X + dx, F - 3 - up, w, h, a, { seam: S[6] });
  }
  for (let k = 0; k < 7; k++) { const x = X - 30 + k * 10 + hash(k, seed, 3) * 4; img.ellipse(x, F - 1, 3.2, 2, Z.dirt[(k & 1) + 2]); img.px(Math.round(x - 1), F - 3, Z.dirt[4]); }
  outline(img, INK, S[2]); for (let y = F + 2; y < FH; y++) for (let x = 0; x < FW; x++) img.px(x, y, 0);
  return clean(img);
}
P.stonefist = (add) => {
  // the wind-up: the floor splits along a seam of fire and bulges
  for (let i = 0; i < 4; i++) { const W = 72, Hh = 20, img = pad(W, Hh), F = 15, l = [14, 24, 32, 34][i]; const p = zig(36 - l, F, 36 + l, F, 7, 2.2, 31); for (let j = 0; j + 1 < p.length; j++) { img.line(p[j][0], p[j][1], p[j + 1][0], p[j + 1][1], i > 1 ? E.flame[2] : E.flame[1]); img.line(p[j][0], p[j][1] + 1, p[j + 1][0], p[j + 1][1] + 1, E.flame[0]); }
    if (i >= 2) for (let k = 0; k < 4; k++) block(img, 36 - 18 + k * 12, F - 2 - (i - 1) * (k === 1 || k === 2 ? 2 : 1), 10, 5, (k < 2 ? -1 : 1) * (4 + i * 3), {}); outline(img, INK, S[2]); add('seam', clean(img), 36, F); }
  // the punch: up through the floor, the top of the reach (a little past it), held; then cracked, broken, sunk, gone
  const RISE = [[18, 0, 6], [62, 0, 14], [118, 0, 18], [150, 0, 16], [146, 0, 14], [146, 0, 12], [146, 1, 12], [144, 2, 12], [118, 2, 10, 0.45], [74, 2, 8, 0.6], [30, 2, 5, 0.75]];
  RISE.forEach(([r, cr, lift, eat], i) => {
    const img = rubbleImg(lift, 3), arm = fistImg(r, { cracks: cr, eat });
    img.blit(arm, 0, 0); 
    // the slabs nearest us lie over the arm's foot
    const near = new Img(FW, FH); for (const [dx, w, h, k] of [[-20, 15, 7, -1], [19, 14, 7, 1]]) block(near, FX0 + dx, FY0 - 2 - Math.min(6, lift * 0.3), w, h, k * (18 + lift * 1.4), { seam: S[6] }); outline(near, INK, S[2]); img.blit(near, 0, 0);
    if (i === 2 || i === 3) for (let k = 0; k < 6; k++) { const x = FX0 + (k < 3 ? -30 - k * 4 : 30 + (k - 3) * 4), y0 = FY0 - r * 0.15, y1 = FY0 - r * (0.55 + 0.1 * (k % 3)); for (let y = Math.round(y1); y < y0; y++) if (!((x + y) & 1) && !img.a(x, y)) img.px(x, y, k % 3 ? Z.dirt[3] : Z.gambeson[2]); }
    add('fist', img, FX0, FY0);
  });
  // floor slabs flung and turning (each angle painted), rocks, the dust that rolls out, the crater left
  for (let i = 0; i < 8; i++) { const img = pad(22, 22); block(img, 11, 11, 15, 7, i * 22.5, { seam: S[6] }); outline(img, INK, S[2]); add('slab', clean(img), 11, 11); }
  for (let i = 0; i < 4; i++) add('chunk', rock(3 + (i & 1) * 1.4, i * 70, 20 + i, 5), 5.5, 5.5);
  for (let i = 0; i < 7; i++) add('dust', billow(180, 84, 90, 80, [16, 34, 50, 60, 68, 74, 78][i], [0.55, 0.85, 1, 1, 0.95, 0.85, 0.7][i], [0, 0, 0, 0.3, 0.42, 0.52, 0.62][i], 4), 90, 80);
  const cr = pad(80, 12); { const F = 8; cr.ellipse(40, F, 28, 3.5, INK); cr.ellipse(40, F - 1, 22, 2, E.sky[0]); for (let k = 0; k < 9; k++) { const x = 8 + k * 8 + hash(k, 2, 1) * 3, s = 2 + (k % 3); cr.rect(Math.round(x), F - s + 1, s + 1, s, S[(k & 1) + 3]); cr.hline(Math.round(x), Math.round(x) + s, F - s + 1, S[5]); } const p = zig(4, F + 1, 76, F, 8, 1.5, 5); for (let j = 0; j + 1 < p.length; j++) cr.line(p[j][0], p[j][1], p[j + 1][0], p[j + 1][1], INK); }
  for (const im of steps(clean(cr))) add('crater', im, 40, 8);
};
// ---- TREMOR: the floor heaves up in a wave that runs away from him along it, flinging its slabs, the fire under it
// showing through the crest, smaller swells rolling after it
// The heave: a hump of the floor that runs along it, its slabs prised up on edge round a crest split open on the fire
// beneath; behind it smaller swells as the floor settles. Each frame jostles the slabs, so it seems to roll.
function heaveImg(W, Hh, h, i, seed, o = {}) {
  const img = new Img(W, Hh), F = Hh - 4, cx = W / 2, hw = W * 0.42, hf = heat(W, Hh);
  hf.stamp((x, y) => { const u = (x - cx) / hw; if (Math.abs(u) >= 1) return 0; const top = F - h * Math.pow(Math.cos((u * Math.PI) / 2), 1.6) * (1 + 0.08 * Math.sin(u * 9 + i * 2)); return y < top ? 0 : 0.2 + clamp((y - top) / 12) * 0.8; }, 0, 0, W - 1, F + 1);
  const earth = shadeLit(hf, [Z.dirt[0], Z.dirt[1], Z.dirt[2], S[3], S[4], S[5]], 6, 0.02, 0.32); img.blit(earth, 0, 0);
  if (o.seam !== false && h > 14) { const p = zig(cx - hw * 0.5, F - h * 0.7, cx + hw * 0.5, F - h * 0.72, 6, 2.5, seed + i); for (let j = 0; j + 1 < p.length; j++) { img.line(p[j][0], p[j][1] - 1, p[j + 1][0], p[j + 1][1] - 1, E.flame[3]); img.line(p[j][0], p[j][1], p[j + 1][0], p[j + 1][1], E.flame[2]); img.line(p[j][0], p[j][1] + 1, p[j + 1][0], p[j + 1][1] + 1, E.flame[1]); } }
  const n = o.slabs ?? 7;
  for (let k = 0; k < n; k++) {
    const u = (k + 0.5) / n * 2 - 1, x = cx + u * hw * 0.92, top = F - h * Math.pow(Math.cos((u * Math.PI) / 2), 1.6), a = u * 52 + (hash(k, i, seed) - 0.5) * 22, w = (o.sw || 16) * (0.8 + 0.4 * hash(k, seed, 2));
    block(img, x, top - 2 + hash(k, i + 9, seed) * 3, w, (o.sw || 16) * 0.45, a, { seam: S[6] });
  }
  { const src = Img.from(earth); for (let k = 1; k <= 3; k++) { const yy = F - h * k * 0.2; for (let x = 0; x < W; x++) { const y = Math.round(yy + Math.sin(x * 0.21 + k * 2 + i * 0.6) * 1.6); if (src.a(x, y) && src.a(x, y - 3) && img.get(x, y) === src.get(x, y)) { img.px(x, y, Z.dirt[0]); if (hash(x >> 1, k, i) > 0.55) img.px(x, y - 1, S[4]); } } } }
  outline(img, INK, S[2]); for (let y = F + 2; y < Hh; y++) for (let x = 0; x < W; x++) img.px(x, y, 0);
  return clean(img);
}
P.tremor = (add) => {
  for (let i = 0; i < 6; i++) add('heave', heaveImg(144, 84, 54 + (i % 3) * 4, i, 3, { sw: 19, slabs: 8 }), 72, 80);
  for (let i = 0; i < 4; i++) add('swell', heaveImg(80, 34, [18, 14, 10, 5][i], i, 7, { slabs: 5, sw: 12, seam: i < 2 }), 40, 30);
  for (let i = 0; i < 8; i++) { const img = pad(28, 28); block(img, 14, 14, 20, 9, i * 22.5, { seam: S[6] }); outline(img, INK, S[2]); add('slab', clean(img), 14, 14); }
  for (let i = 0; i < 4; i++) add('chunk', rock(2.6 + (i & 1) * 1.2, i * 70, 40 + i, 5), 5, 5);
  for (let i = 0; i < 6; i++) add('dust', billow(130, 60, 65, 56, [12, 26, 38, 46, 52, 56][i], [0.45, 0.7, 0.8, 0.75, 0.65, 0.5][i], [0, 0, 0.3, 0.42, 0.52, 0.62][i], 6), 65, 56);
  crack(add, 'crack', 40, 9, E.flame[1]);
};
// ---- BULWARK: a wall of stone stands up out of the floor before him, course on course of blocks with a rune burning in
// the middle, grit pouring off it; a lower one behind him. Each blow he takes cracks one, and at the last it comes down.
const WW = 64, WH = 112, WX = 32, WY = 106;   // a wall's frames: the origin is the floor under its middle
function wallImg(h, full, o = {}) {
  const img = new Img(WW, WH), F = WY, T = F - h, w2 = 22, rows = [[0, 16], [16, 15], [31, 16], [47, 15], [62, 16], [78, 14], [92, 12]];
  // the courses, from the foot up, each block its own faceted stone; the wall is `full` tall, `h` of it out of the floor
  rows.forEach(([y0, hh], r) => {
    if (y0 >= full) return; const yb = F + (full - h) - y0, yt = yb - hh, sh = r & 1 ? 9 : 0, taper = r === rows.length - 1 || y0 + hh >= full ? 3 : 0;
    for (let x = -w2 - sh; x < w2; x += 18) {
      const x0 = Math.max(-w2 + (r === 6 ? 4 : 0), x), x1 = Math.min(w2 - (r === 6 ? 4 : 0), x + 18) - 1; if (x1 - x0 < 4) continue;
      const j = (hash(x, r, 7) - 0.5) * 2, pts = [[WX + x0, yb], [WX + x0 + (taper ? 1 : 0), yt + j], [WX + x1 - (taper ? 1 : 0), yt - j], [WX + x1, yb]];
      const face = S[hash(x, r, 5) > 0.55 ? 5 : 4]; img.poly(pts, (px, py) => (px > WX + x1 - 3 || py > yb - 2 ? S[3] : (px + py * 3) % 11 === 0 && hash(px, py, r) > 0.5 ? S[3] : face));
      img.hline(WX + x0 + 1, WX + x1 - 1, Math.round(yt + 1), S[7]); img.vline(WX + x0, Math.round(yt + 1), yb - 1, S[6]);
      img.hline(WX + x0, WX + x1, yb, INK); img.vline(WX + x1, Math.round(yt), yb, S[2]);
      if (hash(x, r, 9) > 0.6) img.line(WX + x0 + 3, Math.round(yt + 4), WX + x0 + 7, Math.round(yt + 7), S[3]);
    }
  });
  // crenels on top, and the rune: a burning sign cut through the middle courses
  if (full >= 92) for (const dx of [-20, -6, 8]) { const yb = F + (full - h) - 104 + 12; facets(img, [[WX + dx, yb], [WX + dx, yb - 8], [WX + dx + 11, yb - 8], [WX + dx + 11, yb]], [WX + dx + 4, yb - 5], STONE); img.hline(WX + dx, WX + dx + 10, yb - 8, S[7]); }
  if (o.rune) { const cy = F + (full - h) - full * 0.5, g = [E.flame[2], E.gold[4], E.gold[5]][o.rune - 1], g2 = E.flame[1];
    for (const [x0, y0, x1, y1] of [[0, -13, 0, 13], [-9, -5, 9, -5], [-8, 8, 0, 1], [8, 8, 0, 1], [-5, -13, 5, -13]]) { img.line(WX + x0 + 1, Math.round(cy + y0) + 1, WX + x1 + 1, Math.round(cy + y1) + 1, g2); img.line(WX + x0, Math.round(cy + y0), WX + x1, Math.round(cy + y1), g); } }
  if (o.cracks) for (let k = 0; k < o.cracks * 2; k++) { const p = zig(WX - 18 + hash(k, 3, 1) * 36, F - full + 6 + hash(k, 3, 2) * 30, WX - 16 + hash(k, 3, 3) * 32, F - 10 - hash(k, 3, 4) * 30, 5, 3, 60 + k); for (let j = 0; j + 1 < p.length; j++) { img.line(p[j][0], p[j][1], p[j + 1][0], p[j + 1][1], INK); if (o.cracks > 1) img.line(p[j][0] + 1, p[j][1], p[j + 1][0] + 1, p[j + 1][1], E.flame[1]); } }
  outline(img, INK, S[2]);
  if (o.eat) { const src = Img.from(img); for (let y = 0; y < WH; y++) for (let x = 0; x < WW; x++) if (src.a(x, y) && fbm(x / 6, y / 6, 4, 2) < o.eat - (y - (F - h)) / 300) img.px(x, y, 0); }
  // grit pouring off the top while it rises, and the broken floor at its foot
  if (o.grit) for (let k = 0; k < 7; k++) { const x = WX - 24 + k * 8 + (k & 1) * 2; for (let y = F - h + 4 + k * 3; y < F - 2; y += 3 + (k % 3)) if (!img.a(x, y)) { img.px(x, y, k & 1 ? Z.dirt[3] : Z.gambeson[2]); img.px(x, y + 1, Z.dirt[2]); } }
  for (const [dx, w, a] of [[-27, 12, -24 - h * 0.1], [-16, 10, -12], [16, 10, 14], [27, 12, 26 + h * 0.1]]) block(img, WX + dx, F - 3, w, 5, a, { seam: S[6] });
  outline(img, INK, S[2]); for (let y = F + 2; y < WH; y++) for (let x = 0; x < WW; x++) img.px(x, y, 0);
  return clean(img);
}
P.bulwark = (add) => {
  [12, 40, 72, 100, 108, 104].forEach((h, i) => add('wall', wallImg(Math.min(h, 104), 104, { rune: i >= 4 ? 1 : 0, grit: i < 5 }), WX, WY));
  [1, 2, 3].forEach((c) => add('cracked', wallImg(104, 104, { cracks: c, rune: 3 - c > 0 ? 2 : 0 }), WX, WY));
  [[96, 0.4], [70, 0.55], [40, 0.7], [14, 0.85]].forEach(([h, e]) => add('crumble', wallImg(h, 104, { cracks: 3, eat: e, grit: true }), WX, WY));
  [10, 30, 56, 74, 70].forEach((h, i) => add('low', wallImg(Math.min(h, 70), 70, { rune: i >= 4 ? 1 : 0, grit: i < 4 }), WX, WY));
  [1, 2].forEach((c) => add('lowcracked', wallImg(70, 70, { cracks: c }), WX, WY));
  [[50, 0.5], [24, 0.75]].forEach(([h, e]) => add('lowcrumble', wallImg(h, 70, { cracks: 3, eat: e, grit: true }), WX, WY));
  for (let i = 0; i < 8; i++) { const img = pad(24, 24); block(img, 12, 12, 16, 9, i * 22.5, { seam: S[6] }); outline(img, INK, S[2]); add('block', clean(img), 12, 12); }
  for (let i = 0; i < 4; i++) add('chunk', rock(2.4 + (i & 1) * 0.8, i * 60, 50 + i, 5), 4.5, 4.5);
  for (let i = 0; i < 6; i++) add('dust', billow(120, 50, 60, 46, [10, 22, 32, 40, 44, 48][i], [0.45, 0.65, 0.7, 0.65, 0.55, 0.45][i], [0, 0, 0.3, 0.42, 0.52, 0.62][i], 8), 60, 46);
};

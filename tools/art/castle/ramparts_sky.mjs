// What is seen from the outer wall of Castle Velscour (src/areas/ramparts.js `out`): the wall itself, running off round the crag
// from tower to tower, its watch fires lit, its timber galleries hung out over the drop, his colours small on it. One strip, one
// relief, as the rest of the skyline (tools/art/phobos/skyline.mjs).
import { Town, ST, OAK, E, hash, vnoise } from '../town_light.mjs';
import { inRect } from '../town_build.mjs';
import { rect as quad } from '../woods_works.mjs';
import { tone, blank, loop } from '../town_sky.mjs';
import { PHOBOS as PH, ARMS } from '../palette.mjs';
const { sin, cos, abs, max, min, floor, round, PI } = Math, FL = E.flame, BK = PH.black, H = E.hall;
const m = tone([BK[0], BK[1], ST[0], ST[1], ST[2], ST[3]], 1.9, 2.9), oak = { R: [OAK[0], OAK[0], OAK[1], OAK[2], OAK[3]], b: 1.4, amp: 2, tex: 'none' }, red = { R: [ARMS.crimson[0], ARMS.crimson[1], ARMS.crimson[2]], b: 1.2, amp: 1.6, tex: 'none' };
const lit = (K, x, y, w, h, z, c = 2) => K.glow(inRect(round(x), round(y), w, h), [x, y, x + w + 1, y + h + 1], (a, b) => (b - round(y) < 1 ? FL[1] : FL[c]), z);
const merlons = (K, x0, x1, y, z) => { for (let a = x0; a < x1 - 2; a += 8) K.slab(quad(a, y - 6, 5, 7), m.wall, { z, bev: 0.8, t: 0.5 }); };
const flag = (K, x, y, h) => { K.timber(x, y, x, y - h, 1.2, m.trim, { z: 26, wob: 0, rough: 0 }); K.slab([[x + 1, y - h], [x + 17, y - h + 2], [x + 12, y - h + 5], [x + 18, y - h + 9], [x + 1, y - h + 9]], red, { z: 27, bev: 0.9 }); };
// a drum of the wall: strings, slits, a corbelled head; on it a cone, or a crown of merlons and its fire
function drum(K, x, t, w, o = {}) { const R = w / 2 + 4; K.slab(quad(x - w / 2, t, w, 400), m.wall, { z: 6, bev: 6, h: 7, t: (a, b) => (floor((b - t) / 6) % 2 ? 0.1 : -0.08) + (a + 0.5 - x > w * 0.2 ? 0.45 : a + 0.5 - x < -w * 0.2 ? -0.5 : 0) - min(1.3, max(0, b - t - 60) / 90) }); for (const d of [30, 72]) K.slab(quad(x - w / 2 - 1, t + d, w + 2, 2), m.trim, { z: 14, bev: 0.8 });
  for (const [dx, d] of [[-w * 0.2, 42], [w * 0.16, 56], [-2, 88]]) if (hash(floor(x), d) > 0.3) lit(K, x + dx, t + d, 2, 5, 22); for (let a = x - R + 1; a < x + R - 3; a += 6) K.slab([[a, t + 6], [a + 4, t + 6], [a + 3, t + 12], [a + 1, t + 12]], m.trim, { z: 15, bev: 0.8 }); K.slab(quad(x - R, t - 1, R * 2, 7), m.wall, { z: 14, bev: 1.4, t: 0.2 });
  if (o.cone) { K.slab([[x - R - 2, t], [x - R * 0.4, t - o.cone * 0.52], [x, t - o.cone], [x + R * 0.4, t - o.cone * 0.52], [x + R + 2, t]], m.roof, { z: 18, bev: 2.6, h: 4, t: (a, b) => ((b + 400) % 5 === 0 ? -0.5 : 0) + (a + 0.5 > x + 1 ? 0.6 : -0.5) }); if (o.flag) flag(K, x, t - o.cone + 2, 18); }
  else { merlons(K, x - R, x + R, t, 16); if (o.fire) { K.slab([[x - 7, t - 13], [x + 7, t - 13], [x + 4, t - 7], [x - 4, t - 7]], m.trim, { z: 20, bev: 1 }); K.timber(x, t - 8, x, t, 2, m.trim, { z: 18, wob: 0, rough: 0 }); K.glow((a, b) => { const v = (t - 13 - b) / 13; return v > 0 && v < 1 && abs(a + 0.5 - x - 2 * sin(b * 0.7)) < 6 * (1 - v) ** 0.8; }, [x - 9, t - 27, x + 9, t - 13], (a, b) => FL[b < t - 21 ? 1 : b < t - 17 ? 2 : 3], 24); } if (o.flag) flag(K, x + R - 3, t - 5, 22); } }
export const curtain = () => { const w = 1280, h = 250, P = blank(w, h), K = new Town(P, 0, 0, w, h), L = (g) => loop(w, g);
  const D = [[70, 92, 46, { cone: 62 }], [338, 70, 54, { fire: 1, flag: 1 }], [590, 104, 42, { cone: 54, flag: 1 }], [820, 84, 50, { fire: 1 }], [1088, 60, 56, { cone: 70 }]], N = D.length;
  for (let i = 0; i < N; i++) { const [x0, a] = D[i], [x1, b] = i + 1 < N ? D[i + 1] : [D[0][0] + w, D[0][1]], y0 = max(a, b) + 24, hung = i === 1 || i === 3; L((d) => { if (x1 + d < -20 || x0 + d > w + 20) return;
    K.slab(quad(x0 + d, y0, x1 - x0, 400), m.wall, { z: 0, bev: 1, t: (p, q) => { const r = floor((q - y0) / 7), k = floor((p - d + (r % 2) * 9) / 19); return ((q - y0) % 7 < 1 ? -0.5 : 0) + (hash(r, k, i) - 0.5) * 0.7 - min(1.3, max(0, q - y0 - 40) / 80); } }); K.slab(quad(x0 + d, y0 + 1, x1 - x0, 3), m.trim, { z: 5, bev: 1 }); merlons(K, x0 + d + 4, x1 + d - 4, y0, 2);
    for (let p = x0 + 40; p < x1 - 30; p += 34) { K.slab(quad(p + d - 7, y0 + 8, 12, 400), m.wall, { z: 7, bev: 2, h: 3, t: (q, s) => -min(1.3, max(0, s - y0 - 46) / 80) }); if (hash(p, i) > 0.5) lit(K, p + d + 12, y0 + 22, 2, 5, 10); }
    if (hung) { const A = x0 + 62, B = x1 - 60; K.slab(quad(A + d, y0 - 12, B - A, 20), oak, { z: 14, bev: 1, t: (p) => ((p - A - d) % 7 < 1 ? -0.8 : 0) }); K.slab([[A + d - 4, y0 - 12], [A + d + 3, y0 - 24], [B + d - 3, y0 - 24], [B + d + 4, y0 - 12]], m.roof, { z: 16, bev: 1.6, h: 2.4, t: (p, q) => (q % 4 === 0 ? -0.6 : 0) }); for (let p = A + 10; p < B; p += 24) { K.timber(p + d, y0 + 8, p + d - 6, y0 + 22, 2, oak, { z: 12, wob: 0, rough: 0 }); if (hash(p, 7) > 0.4) lit(K, p + d + 6, y0 - 7, 4, 4, 18, 3); } } }); }
  for (const [x, t, q, o] of D) L((d) => { if (x + d > -80 && x + d < w + 80) drum(K, x + d, t, q, o); });
  K.put(); const J = P.back, full = (a, b) => J.a(((a % w) + w) % w, b); for (let b = h - 1; b > 0; b--) for (let a = 0; a < w; a++) if (full(a, b) && !full(a, b - 1) && !full(a + 1, b - 1) && vnoise(a / 9, 5, 3) > 0.4) J.px(a, b, ST[4]); return J; };
// the storm's own cloud, torn, coming over fast and low: great dark billows with the moon on their shoulders, their undersides in rags; it covers most of the stars
export const storm = () => { const w = 1280, h = 190, I = blank(w, h).back; let n0 = 0; const r = () => hash(++n0, 77);
  for (const [cx, by, L, T] of [[210, 62, 300, 38], [700, 50, 240, 30], [1090, 70, 270, 42], [470, 120, 280, 36], [900, 132, 250, 32], [30, 128, 230, 30], [1240, 178, 260, 26], [330, 184, 270, 28], [760, 182, 230, 24]]) { const B = []; for (let x = -L; x < L;) { const u = x / L, q = max(5, T * (1 - u * u) ** 0.8 * (0.5 + r() * 0.8)); B.push([max(cx - L + q * 1.5, min(cx + L - q * 1.5, cx + x + q * 0.6)), by - q * (0.2 + r() * 0.35), q * 1.55, q]); x += q * (0.8 + r() * 0.6); }
    const foot = (x) => by + 6 * (vnoise(x / 40, cx) - 0.5) + 5 * (vnoise(x / 9, cx, 2) - 0.5) - 9 * ((x - cx) / L) ** 4;
    for (let y = floor(by - T * 2); y <= by + 16; y++) for (let x = floor(cx - L); x < cx + L; x++) { const X = ((x % w) + w) % w, F = foot(x); if (y < 0 || y >= h) continue; if (y > F) { if (y < F + 13 && vnoise((x + y) / 17, y / 2.4, floor(cx)) > 0.52 + (y - F) * 0.035) I.px(X, y, H[0]); continue; }
      let b = null, v = 1; for (const c of B) { const d = ((x - c[0]) / c[2]) ** 2 + ((y - c[1]) / (y > c[1] ? c[3] * 2 : c[3])) ** 2; if (d < 1 && (!b || c[1] > b[1])) { b = c; v = d; } } if (!b) continue;
      const nx = (x - b[0]) / b[2], ny = (y - b[1]) / b[3], l = nx * 0.4 - ny * 0.9 + (vnoise(x / 13, y / 5, floor(cx)) - 0.5) * 0.7 + (vnoise(x / 5, y / 3, 4) - 0.5) * 0.12; I.px(X, y, l > 0.9 && v > 0.74 ? ST[4] : l > 0.72 && v > 0.5 ? ST[3] : l > 0.4 ? ST[2] : l > 0 ? ST[1] : F - y < 5 ? H[1] : H[0]); } }
  return I; };
export const WALLS = { rp_curtain: curtain, rp_storm: storm };

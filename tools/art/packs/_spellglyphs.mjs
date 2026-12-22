// The casting circles: glyphF, written on the floor under him through the wind-up (0..2), flaring as he lets go (3),
// breaking up (4) and the last of it (5); and glyphH, the same sign small and edge-on at his palm (0..3, turning).
// Each element writes its own: fire burns its ring, frost grows ferns, the storm cannot close its circle, light stands up
// in rays, the dark opens an eye, blood runs, wind only turns, and the earth lifts its own flagstones.
import { E, H, Z, GORE, INK, Img, clamp, lerp, hash, rad, fbm, TAU, R, SPELLS, seedOf, heat, clean, dropSmall, outline, facets, rockPts, strip, oval, puff, star, crystal, splinter, liquid, strand, wire, zig, BOLT, erode } from './_spellkit.mjs';
const S = H.smear, G = E.gold, I = E.ice, V = E.glassV, Bl = GORE.blood, W = R.wind, F = E.flame, ST = E.hall, W1 = E.moon[3], MO = H.steel[4];
const WD = 88, HT = 42, CX = 44, CY = 28, RX = 33, RY = 8.4;
const box = (w, h) => new Img(w, h);
const on = (a, r = 1, up = 0) => [CX + Math.cos(rad(a)) * RX * r, CY + Math.sin(rad(a)) * RY * r - up];
// the pen: it starts at the back of the ring and comes round both sides at once; true where it has been
const wrote = (a, u) => { let d = Math.abs((((a + 90) % 360) + 360) % 360 - 180); d = 180 - d; return d <= 180 * u + 4; };
const part = (u) => ({ keep: (v) => wrote(v * 360, u) });
const FLOOR = {
  fire(im, k, u, q) {
    const c = [[F[0], F[1]], [F[1], F[2]], [F[1], F[3]], [F[3], F[5]], [F[1], F[2]], [F[0], F[1]]][k], gone = k > 3 ? (v) => fbm(v * 17, 1, 3 + k, 1) > (k === 4 ? 0.42 : 0.56) : null, hf = heat(WD, HT);
    strip(im, oval(CX, CY, RX, RY), k === 3 ? 1.9 : 1.4, (v, s) => (s > 0 ? c[1] : c[0]), gone ? { keep: gone } : part(u));
    if (k < 5) { const n = 5 + q.nth; for (let j = 0; j < n; j++) { const a = q.turn + (j / n) * 360; if (!wrote(a, u) || (k === 4 && j & 1)) continue; const p = on(a, 0.62), o = on(a, 0.34), l = on(a + 13, 0.52), r = on(a - 13, 0.52); im.line(...[...o, ...p].map(Math.round), c[1]); im.line(...[...p, ...l].map(Math.round), c[0]); im.line(...[...p, ...r].map(Math.round), c[0]); } if (k > 0 && k < 4) strip(im, oval(CX, CY, RX * 0.27, RY * 0.27), 0.7, () => c[1]); }
    const m = 13; for (let j = 0; j < m; j++) { const a = q.turn * 0.5 + (j / m) * 360, front = Math.sin(rad(a)) > -0.2; if (!wrote(a, u)) continue; const p = on(a + (hash(j, q.seed, 1) - 0.5) * 14); hf.lick(p[0], p[1] + 1, -90 + Math.cos(rad(a)) * (k === 3 ? 30 : 8), 2.2, [4, 6, 8, 15, 9, 4][k] * (0.6 + 0.7 * hash(j, q.seed + k, 2)) * (front ? 1 : 0.8), j * 0.3 + k * 0.27, j, { whip: 0.8, peak: k > 3 ? 0.8 : 1 }); } im.blit(clean(hf.img(F, [0.05, 0.22, 0.42, 0.66, 0.95, 1.3])), 0, 0);
  },
  ice(im, k, u, q) {
    const c = [I[3], I[4], I[5], MO, I[4], I[3]][k], c2 = [I[2], I[3], I[4], I[5], I[3], I[2]][k], n = 6, gone = k > 3 ? (v) => fbm(v * 15, 2, 5 + k, 1) > (k === 4 ? 0.4 : 0.55) : null;
    im.ellipse(CX, CY, RX * u, RY * u, (x, y) => (k < 5 && fbm(x / 5, y / 1.6, q.seed, 2) > 0.62 ? I[k === 3 ? 3 : 1] : 0));
    for (let j = 0; j < n; j++) { const a = q.turn + j * 60, r1 = u * (k > 3 ? 0.9 : 0.98), p = on(a, r1), o = on(a, k > 3 ? 0.4 : 0.08); im.line(...[...o, ...p].map(Math.round), c); for (const f of [0.36, 0.6, 0.82]) if (f < r1 && (k < 5 || f > 0.7)) for (const b of [-1, 1]) { const s = on(a, f), e = on(a + b * (24 - f * 10), Math.min(1, f + 0.2)); im.line(...[...s, ...e].map(Math.round), c2); } }
    strip(im, oval(CX, CY, RX, RY), k === 3 ? 1.3 : 0.8, (v, s) => (s > 0 ? c : c2), gone ? { keep: gone } : part(u));
    const m = 10 + q.nth, L0 = Array.from({ length: m }, (_, j) => q.turn + 12 + (j / m) * 360).sort((a, b) => Math.sin(rad(a)) - Math.sin(rad(b))); const kr = box(WD, HT); L0.forEach((a, j) => { if (!wrote(a, u) || k === 5 || (k === 4 && j % 2)) return; const p = on(a), h = [3, 5, 8, 13, 9][k] * (0.55 + 0.7 * hash(j, q.seed, 3)); crystal(kr, p[0], p[1] + 1, p[0] + Math.cos(rad(a)) * h * 0.4, p[1] - h, 1.7 + h * 0.07, { sh: 0.5, foot: 0.9 }); }); outline(kr, I[1]); im.blit(kr, 0, 0);
    if (k > 3) for (let j = 0; j < 9; j++) { const p = on(j * 40 + q.turn, 1 + (k - 4) * 0.12, 4 + 9 * hash(j, k, 4)); splinter(im, p[0], p[1], 2.6 - (k - 4) * 0.5, j + k); }
  },
  storm(im, k, u, q) {
    const cols = [BOLT.faint, BOLT.deep, BOLT.deep, BOLT.storm, BOLT.deep, BOLT.faint][k], n = 3 + (q.nth & 1), gap = [40, 30, 24, 14, 46, 78][k];
    for (let j = 0; j < n; j++) { const a0 = q.turn + k * 31 + (j / n) * 360, sp = 360 / n - gap, pts = [], m = 9; for (let i = 0; i <= m; i++) { const a = a0 + (sp * i) / m; if (k < 3 && !wrote(a, u)) continue; const p = on(a, 1 + (hash(i + j * 9, q.seed + k * 5, 1) - 0.5) * 0.12); pts.push([p[0], p[1] + (hash(i, k + j, 2) - 0.5) * 2.4]); } if (pts.length > 1) wire(im, pts, k === 3 ? 2 : 1, 1, cols, k === 5 ? 0 : 1); if (k < 5 && pts.length > 2) { const e = pts[pts.length - 1], h = [4, 6, 9, 17, 10][k]; wire(im, zig(e[0], e[1], e[0] + (e[0] - CX) * 0.14, e[1] - h, 3, 3, j + k * 3), 1, 0.7, cols, 0); } }
    if (k > 0 && k < 5) for (let j = 0; j < 2 + q.nth; j++) { const a = q.turn + j * 137 + k * 50, p = on(a, 0.92), e = on(a + 130, 0.5); wire(im, zig(...p, ...e, 5, 2.4, j * 7 + k), 1, 0.7, k === 3 ? [B2, S[1], S[3]] : [0, E.glass[2], S[0]], 0); }
    if (k === 3) star(im, CX, CY, 17, 6, 8, 0, [S[0], S[1], S[2], S[3]], { sharp: 0.5, wide: 0.3 });
  },
  holy(im, k, u, q) {
    const c = [G[2], G[3], G[4], W1, G[3], G[2]][k], c2 = [G[1], G[2], G[3], G[4], G[2], G[1]][k], n = 8 + q.nth * 2, gone = k > 3 ? (v) => ((v * n + 0.25) % 1) > (k === 4 ? 0.3 : 0.6) : null;
    const st = (a, h, w) => { const p = on(a, 1.02); for (let j = 0; j < h; j++) { const e = j > h * 0.62; for (let x = 0; x < (e ? Math.max(1, w - 1) : w); x++) im.px(Math.round(p[0]) - (w >> 1) + x, Math.round(p[1]) - j, j > h - 3 ? c2 : e ? c2 : x === 0 ? c : k === 3 ? W1 : c); } };
    if (k > 0) for (let j = 0; j < n; j++) { const a = q.turn + (j / n) * 360; if (Math.sin(rad(a)) < 0 && wrote(a, u) && !(k > 3 && j & 1)) st(a, [0, 5, 9, 19, 12, 6][k] * (j & 1 ? 0.6 : 1), k === 3 ? 3 : 2); }
    strip(im, oval(CX, CY, RX, RY), k === 3 ? 1.6 : 1, (v, s) => (s > 0 ? c : c2), gone ? { keep: gone } : part(u)); if (k < 5) strip(im, oval(CX, CY, RX * 0.7, RY * 0.7), 0.7, () => c2, gone ? { keep: gone } : part(u));
    if (k < 5) for (let j = 0; j < n; j++) { const a = q.turn + (j / n) * 360; if (!wrote(a, u) || (k === 4 && j & 1)) continue; const p = on(a, 0.76), e = on(a, 0.94); im.line(...[...p, ...e].map(Math.round), j & 1 ? c2 : c); }
    if (k > 0 && k < 5) { const w = RX * 0.5 * u, h = RY * 0.5 * u; im.poly([[CX - w, CY], [CX - 3, CY - 1], [CX, CY - h - 1], [CX + 3, CY - 1], [CX + w, CY], [CX + 3, CY + 1], [CX, CY + h + 1], [CX - 3, CY + 1]], c); im.rect(CX - 2, CY - 1, 4, 2, k === 3 ? W1 : G[5]); }
    if (k > 0) for (let j = 0; j < n; j++) { const a = q.turn + (j / n) * 360; if (Math.sin(rad(a)) >= 0 && wrote(a, u) && !(k > 3 && j & 1)) st(a, [0, 3, 5, 12, 9, 5][k] * (j & 1 ? 0.6 : 1), k === 3 ? 2 : 1); }
  },
  dark(im, k, u, q) {
    const c = [V[2], V[3], V[4], V[5], V[3], V[2]][k], c2 = [V[1], V[2], V[2], V[4], V[2], V[1]][k], gone = k > 3 ? (v) => fbm(v * 13, 3, 6 + k, 1) > (k === 4 ? 0.42 : 0.56) : null;
    if (k < 5) im.ellipse(CX, CY, RX * u, RY * u, (x, y) => { const d = Math.hypot((x + 0.5 - CX) / (RX * u), (y + 0.5 - CY) / (RY * u)); return d > 0.86 ? V[0] : k === 4 && fbm(x / 5, y / 2, 4, 2) < 0.46 ? 0 : d > 0.7 ? INK : E.sky[0]; });
    strip(im, oval(CX, CY, RX, RY), k === 3 ? 1.7 : 1.2, (v, s) => (s > 0 ? c : c2), gone ? { keep: gone } : part(u));
    const n = 8 + q.nth; for (let j = 0; j < n; j++) { const a = q.turn + (j / n) * 360; if (!wrote(a, u) || k === 5 || (k === 4 && j & 1)) continue; strip(im, (v) => on(a + v * 34, 1 - v * 0.42 - 0.02, 0), (v) => (k === 3 ? 2.1 : 1.6) * (1 - v) + 0.3, (v, s) => (s > 0 ? c : c2)); const o = on(a), h = [2, 4, 6, 12, 6][k] * (0.6 + 0.6 * hash(j, q.seed, 5)); strip(im, [[o[0], o[1]], [o[0] + Math.cos(rad(a)) * h * 0.5, o[1] - h * 0.5], [o[0] + Math.cos(rad(a + 40)) * h * 0.5, o[1] - h]], (v) => 1.5 * (1 - v) + 0.4, (v, s) => (s > 0 ? c : INK)); }
    if (k > 0 && k < 5) { const h = [0, 1.4, 2.8, 4.2, 1.6][k], w = 12; im.fill(CX - w, CY - 6, CX + w, CY + 6, (x, y) => { const v = (x + 0.5 - CX) / w, lid = h * (1 - v * v), d = Math.abs(y + 0.5 - CY); if (Math.abs(v) > 1 || d > lid + 0.9) return 0; if (d > lid - 0.3) return c; return Math.abs(v) < 0.1 ? E.sky[0] : Math.abs(v) < 0.42 ? (k === 3 ? MO : V[5]) : c2; }); }   // an eye opens in it
  },
  blood(im, k, u, q) {
    const balls = [], w = [1.3, 1.7, 2.1, 2.9, 1.8, 1][k], n = 76; for (let j = 0; j < n; j++) { const a = (j / n) * 360, z = fbm(j * 0.21, q.seed % 97, 4, 2); if (!wrote(a, u) || (k === 4 && z < 0.44) || (k === 5 && z < 0.56)) continue; const p = on(a); balls.push([p[0], p[1], w * (0.62 + 0.8 * z)]); }
    const m = 3 + q.nth; for (let j = 0; j < m && k < 5; j++) { const a = q.turn + (j / m) * 360, b = a + 360 / m * (m > 4 ? 2 : 1); if (!wrote(a, u)) continue; const p = on(a, 0.96), e = on(b, 0.96); balls.push(...strand(...p, ...e, w * 0.46, w * 0.46, 30)); }
    for (let j = 0; j < 9; j++) { const a = q.turn + 18 + j * 40, p = on(a), s = Math.sin(rad(a)); if (!wrote(a, u)) continue; if (s > 0) { const l = [1, 2, 4, 6, 7, 8][k] * (0.5 + 0.8 * hash(j, q.seed, 6)); if (k < 5) balls.push(...strand(p[0], p[1], p[0] + Math.cos(rad(a)) * 2, p[1] + l, w * 0.7, w * 0.45, 5)); balls.push([p[0] + Math.cos(rad(a)) * 2, p[1] + l + 0.6, w * 0.62]); } else if (k > 1) { const h = [0, 0, 5, 14, 10, 6][k] * (0.6 + 0.6 * hash(j, q.seed, 7)); if (k === 3) balls.push(...strand(p[0], p[1], p[0], p[1] - h, 1.8, 0.8, 7)); balls.push([p[0], p[1] - h, [0, 0, 1.4, 2.1, 1.7, 1.2][k]]); } }
    im.blit(outline(dropSmall(liquid(box(WD, HT), balls, { gl: k === 3 ? 2 : 2.6, ramp: k === 3 ? [Bl[0], Bl[1], Bl[3], Bl[4], W1] : Bl }), 3), Bl[0]), 0, 0);
  },
  wind(im, k, u, q) {
    const n = 3 + (q.nth % 2), lv = [0.45, 0.72, 1, 1.12, 1.2, 1.28][k], w = [1.2, 1.7, 2.1, 3, 1.8, 1][k]; for (const near of [0, 1]) for (let j = 0; j < n; j++) { const a0 = q.turn + (j / n) * 360 + k * 46, P = (v) => on(a0 + v * 230, lerp(0.16, lv, v), near ? 0 : 0); strip(im, P, (v) => w * Math.pow(Math.sin((0.03 + v * 0.94) * Math.PI), 0.7) + 0.3, (v, s) => { const p = Math.sin(rad(a0 + v * 230)); if ((p > 0) !== !!near) return 0; const m = k > 3 ? 1 : 0; return near ? (s > 0.3 ? (m ? W[3] : k === 3 ? W[5] : W[4]) : s > -0.4 ? W[3 - m] : W[2 - m]) : s > 0 ? W[2] : W[1]; }, k > 3 ? { keep: (v) => fbm(v * 9, j, 7, 1) > (k === 4 ? 0.34 : 0.5) } : {}); }
    for (let j = 0; j < 6 && k > 0; j++) { const a = q.turn + j * 60 + k * 50, p = on(a, 1.04, [0, 2, 4, 9, 13, 16][k] * hash(j, q.seed, 8)); im.rect(Math.round(p[0]) - 2, Math.round(p[1]), k > 4 ? 3 : 5, 1, k === 3 ? W[5] : W[3]); }
  },
  earth(im, k, u, q) {
    const n = 11 + q.nth, L0 = Array.from({ length: n }, (_, j) => j).sort((a, b) => Math.sin(rad(q.turn + (a / n) * 360)) - Math.sin(rad(q.turn + (b / n) * 360))), gl = [F[0], F[1], F[1], F[2], F[1], F[0]][k];
    if (k < 5) strip(im, oval(CX, CY + 1, RX * 0.98, RY * 0.98), [1.2, 1.5, 1.8, 2.6, 1.2][k], (v, s) => (Math.abs(s) < 0.5 && k > 1 && k < 4 ? [0, 0, F[2], F[4]][k] : gl), k > 2 ? { keep: (v) => fbm(v * 21, q.seed % 50, 4 + k, 1) > (k === 3 ? 0.3 : 0.5) } : part(u));
    if (k > 0 && k < 5) for (let j = 0; j < 4 + q.nth; j++) { const a = q.turn + 20 + j * (360 / (4 + q.nth)); wire(im, zig(...on(a, 0.15), ...on(a, 0.86), 4, 1.6, j + q.seed), 1, 0.8, [0, gl, gl], 0); }
    for (const j of L0) { const a = q.turn + (j / n) * 360; if (!wrote(a, u) || (k === 5 && j % 3)) continue; const p = on(a), up = [0, 1, 3, 7, 4, 0][k] * (0.5 + hash(j, q.seed, 9)), w = 7 + 3 * hash(j, q.seed, 2), h = 5; const one = box(WD, HT), t = (hash(j, k > 2 ? k : 1, 3) - 0.5) * (k > 2 ? 60 : 16) + Math.cos(rad(a)) * -10, c = Math.cos(rad(t)), s = Math.sin(rad(t)), pt = (x, y) => [p[0] + x * c - y * s, p[1] - up + x * s + y * c]; one.poly([pt(-w / 2, 0), pt(-w * 0.3, -h / 2), pt(w * 0.36, -h / 2), pt(w / 2, 0), pt(w * 0.3, h / 2), pt(-w * 0.3, h / 2)], ST[2]); one.poly([pt(-w / 2, -0.4), pt(-w * 0.3, -h / 2), pt(w * 0.36, -h / 2), pt(w * 0.46, -0.4)], ST[k === 3 ? 7 : 6]); one.poly([pt(-w / 2, 0), pt(w * 0.1, 0), pt(0, h / 2), pt(-w * 0.3, h / 2)], ST[4]); im.blit(outline(one, INK), 0, 0); }
    if (k > 1 && k < 5) for (let j = 0; j < 7; j++) { const p = on(j * 51 + q.turn, 0.9, [0, 0, 5, 13, 9][k] * (0.6 + 0.8 * hash(j, k, 4))); im.rect(Math.round(p[0]), Math.round(p[1]), 2, 2, ST[5]); im.px(Math.round(p[0]), Math.round(p[1]), ST[7]); }
  },
};
const B2 = E.glass[2];
// ---- at the palm: the ring seen from its edge, tall and narrow, turning
const hx = 14, hy = 23, HA = { };
const palm = (a, r = 1) => [hx + Math.cos(rad(a)) * 5.2 * r, hy + Math.sin(rad(a)) * 15 * r];
Object.assign(HA, {
  fire(im, i) { const hf = heat(28, 46); hf.ring(hx, hy, 5, 14, 2, 0.95); for (let j = 0; j < 9; j++) { const a = j * 40 + i * 13, p = palm(a); hf.lick(p[0], p[1], a * 0.4 - 90 - Math.sin(rad(a)) * 20, 1.9, 7 + 3 * hash(j, i, 1), j * 0.3 + i / 4, j, { whip: 0.8, peak: 0.85 }); } im.blit(clean(hf.img(F, [0.05, 0.2, 0.36, 0.56, 0.8, 1.2])), 0, 0); },
  ice(im, i) { strip(im, oval(hx, hy, 5, 14), 0.9, (v, s) => (s > 0 ? I[5] : I[3])); for (let j = 0; j < 6; j++) { const a = j * 60 + i * 15, p = palm(a, 0.3), q = palm(a, 1.32); im.line(Math.round(hx), Math.round(hy), Math.round(p[0]), Math.round(p[1]), I[4]); crystal(im, p[0], p[1], q[0], q[1], 1.7, { sh: 0.6, foot: 0.3 }); } outline(im, I[1]); im.rect(hx - 1, hy - 1, 2, 2, MO); },
  storm(im, i) { for (let j = 0; j < 3; j++) { const pts = []; for (let m = 0; m <= 5; m++) { const p = palm(j * 120 + i * 38 + m * 17, 1 + (hash(m, i * 3 + j, 1) - 0.5) * 0.26); pts.push(p); } wire(im, pts, 1, 1, BOLT.storm); const e = palm(j * 120 + i * 38 + 96, 1.3); wire(im, [pts[5], [pts[5][0] + 2, pts[5][1] - 2], e], 1, 0.7, BOLT.deep, 0); } wire(im, zig(...palm(i * 70, 0.9), ...palm(i * 70 + 170, 0.8), 4, 2.6, i), 1, 0.8, BOLT.storm); },
  holy(im, i) { for (let j = 0; j < 12; j++) { const a = j * 30 + i * 7.5, p = palm(a, 1.16), q = palm(a, j & 1 ? 1.28 : 1.46); im.line(...[...p, ...q].map(Math.round), j & 1 ? G[2] : G[4]); } strip(im, oval(hx, hy, 5.2, 14), 1.4, (v, s) => (s > 0.2 ? W1 : s > -0.4 ? G[4] : G[2])); im.rect(hx - 1, hy - 7, 2, 14, G[4]); im.rect(hx - 3, hy - 3, 6, 2, G[4]); im.rect(hx - 1, hy - 5, 1, 9, W1); },
  dark(im, i) { const w = [2.4, 3.6, 4.8, 3.6][i]; im.fill(0, 0, 27, 45, (x, y) => { const v = (y + 0.5 - hy) / 14.6; if (Math.abs(v) > 1) return 0; const lid = 6 * (1 - v * v), d = Math.abs(x + 0.5 - hx); return d > lid + 1 ? 0 : d > lid - 0.5 ? (x < hx ? V[5] : V[3]) : d > lid - 1.8 ? V[2] : Math.hypot((x + 0.5 - hx) / w, (y + 0.5 - hy) / 7) < 1 ? (d < 0.9 ? MO : V[4]) : E.sky[0]; }); for (let j = 0; j < 8; j++) { const a = j * 45 + i * 11, p = palm(a, 1.06), q = palm(a + 14, 1.46); im.line(...[...p, ...q].map(Math.round), j & 1 ? V[2] : V[4]); } },
  blood(im, i) { const b = []; for (let j = 0; j < 40; j++) { const a = j * 9, z = fbm(j * 0.3, i, 3, 2); b.push([...palm(a, 0.96), 1.1 + z * 1.2]); } for (let j = 0; j < 5; j++) { const a = j * 72 + i * 28; b.push([...palm(a, 1.4), 1.5]); } b.push([hx, hy + 17 + i, 1.5], [hx, hy, 2 + (i & 1) * 0.6]); im.blit(outline(liquid(box(28, 46), b, { gl: 1.9 }), Bl[0]), 0, 0); },
  wind(im, i) { for (let j = 0; j < 3; j++) strip(im, (v) => palm(j * 120 + i * 30 + v * 220, 1.24 - v * 1.02), (v) => 1.7 * Math.sin((0.06 + v * 0.9) * Math.PI) + 0.3, (v, s) => (s > 0.2 ? W[5] : s > -0.3 ? W[4] : W[2])); },
  earth(im, i) { strip(im, oval(hx, hy, 4.6, 13), 0.9, (v, s) => (s > 0 ? F[3] : F[1])); for (let j = 0; j < 7; j++) { const a = j * 51.4 + i * 13, p = palm(a, 1.04), o = box(28, 46), r = 2.8 + 0.8 * hash(j, 2, 2); facets(o, rockPts(p[0], p[1], r, 5, 0.18, j, i * 24), [p[0] - 0.8, p[1] - 0.8], [ST[2], ST[3], ST[4], ST[5], ST[6], ST[7]]); im.blit(outline(o, INK), 0, 0); } },
});
export function glyphs(add, id) {
  const el = SPELLS[id].el, seed = seedOf(id), nth = Object.keys(SPELLS).filter((k) => SPELLS[k].el === el).indexOf(id), q = { seed, nth, turn: seed % 90 };
  for (let k = 0; k < 6; k++) { const im = box(WD, HT); FLOOR[el](im, k, [0.36, 0.7, 1, 1, 1, 1][k], q); add('glyphF', dropSmall(im, 3), CX, CY); }
  for (let i = 0; i < 4; i++) { const im = box(28, 46); HA[el](im, i, q); add('glyphH', im, hx, hy); }
}

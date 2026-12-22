// Things that fly by themselves: the oathblade, the reaper's crescent, the grimoire, the lantern, the ghost bell.
import { cel, part, lay, blob, limb, ln, pal, R, stamp, moonrim, tone, ink, icon, at, lerp, rad, lit, OX, OY, W, H, Img, INK } from './_kit.mjs';
import { ENV as E, HERO as P, ZOMBIE as Z, FOES_BEASTS_RAW as B, FOES_ELEMENTS_RAW as X, FOES_DEAD_RAW as D, FOES_GARRISON_RAW as K, ARMS as A } from '../palette.mjs';

const TAU = Math.PI * 2, wave = (i, n = 8, ph = 0) => Math.sin((i / n + ph) * TAU);
// a thing drawn in its own upright plane (u to the right, v up) at the angle it hangs at: every pixel asks the design what lies there
const turned = (img, cx, cy, deg, fn, r = 20) => { const a = rad(deg), c = Math.cos(a), s = Math.sin(a); for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const dx = x + 0.5 - cx, dy = cy - (y + 0.5), t = fn(dx * c - dy * s, dx * s + dy * c, x, y); if (t) img.px(x, y, t); } return img; };
// rows of a grid slid sideways by whole pixels, more the further they hang from the pivot row: how a hanging thing swings
const swing = (rows, k, pivot = 0) => { const pad = 6; return rows.map((r, i) => { const d = Math.round((i - pivot) * k); return '.'.repeat(pad + d) + r + '.'.repeat(pad - d); }); };

// ---------------------------------------------------------------- Oathblade
const S = P.steel, Gd = P.gold;
const blade = (gl) => (u, v) => { if (v > -3 && v < 13 && Math.abs(u) < (v > 9.5 ? (13 - v) * 0.5 : 1.7)) return v > gl - 1.6 && v < gl + 1.6 ? S[4] : u < -0.55 ? S[4] : u < 0.5 ? S[2] : S[1]; if (v > -4.6 && v <= -3 && Math.abs(u) < 4.6) return u < -2 ? Gd[4] : u < 1.4 ? Gd[3] : Gd[1]; if (v > -9 && v <= -4.6 && Math.abs(u) < 1) return Math.floor(v * 0.9) % 2 ? P.leather[4] : P.leather[2]; if (Math.hypot(u, v + 10) < 1.7) return u < 0 && v > -10 ? Gd[4] : Gd[2]; return 0; };
const SWORD = { dur: 7, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => ink(turned(cel(), OX, OY, 45 + wave(i) * 5, blade(i > 1 && i < 7 ? -3 + (i - 1) * 3 : -99)))), icon: icon((q) => { const c = turned(cel(), OX - 0.5, OY + 0.5, 45, blade(99)); q.blit(c.crop(OX - 9, OY - 9, 18, 18), -1, -1); }) };

// ---------------------------------------------------------------- Reaper's Crescent
const Wd = E.wood, V = E.glassV;
const scy = (gl, len = 14) => (u, v0) => { const v = v0, bow = 1.1 * Math.sin((v + 14) * 0.22), p = u - bow;
  if (u > -3 && u < 16.4 && v > 0) { const k = Math.max(0, u) / 16.4, top = 14.6 - 9.6 * Math.pow(k, 2.1) - (u < 0 ? u * u * 0.5 : 0), bot = 9.4 - 4.8 * Math.pow(k, 2.4) + (u < 0 ? 1 : 0); if (v < top && v > bot) { const d = v - bot, h = top - v; if (d < 1.15) return u > gl - 2 && u < gl + 2 ? S[4] : u > 1 ? S[4] : S[3]; if (u > gl - 1.4 && u < gl + 1.4) return S[4]; if (h < 1) return S[1]; if (d > 1.9 && h > 1.2 && u > 1.6 && u < 9.5 && Math.floor(u * 0.62) % 2 === 0) return V[4]; return d < 2.3 ? S[3] : S[2]; } }
  if (Math.abs(u - 0.6) < 2.1 && v > 8.4 && v < 12.2) return v > 11.2 || v < 9.3 ? E.iron[3] : u < 0.4 ? E.iron[5] : E.iron[4];
  if (v > -len && v < 14.5 && Math.abs(p) < 1.05) { if (v < 1 - len) return E.iron[5]; if ((v > -4 && v < -1) || (v > -10 && v < -7.6)) return p < 0 ? P.leather[4] : P.leather[2]; return p < -0.1 ? Wd[5] : Wd[3]; }
  for (const h of [-2.4, -8.8]) if (v > h - 0.9 && v < h + 0.9 && p > 0.9 && p < 4.2) return p > 3.2 ? E.iron[4] : v > h ? Wd[4] : Wd[3];
  return 0; };
const rag = (x, y, i) => part((q) => { for (const [len, ph, c] of [[8, -0.32, 1], [11, -0.16, 2]]) { const w = (k) => wave(i, 8, ph - k * 0.12) * k; limb(q, [[x, y, 1.1], [x - 3, y + 2 + w(0.4), 1.2], [x - 5 + w(0.8), y + len * 0.55, 1.3], [x - 6 + w(2), y + len, 0.7]], [V[c - 1], V[c], V[c + 1]]); } });
function scythe(i) { const img = cel(), a = wave(i) * 13, c = rad(a), hx = OX - 3 + Math.sin(c) * 9, hy = OY - Math.cos(c) * 9; img.blit(rag(hx, hy, i), 0, 0); lay(img, turned(cel(), OX - 3, OY, a, scy(i > 0 && i < 5 ? (i - 1) * 5 : -99))); return ink(img); }
// thrown, it turns over and over: the rag streams along the ring the head has just come round
const stream = (a) => part((q) => { for (const [len, r0, c] of [[34, 7.5, 1], [48, 9.5, 2]]) { const at = (k, w) => { const t = rad(a - len * k), r = r0 + k * 1.5; return [OX + Math.sin(t) * r, OY - Math.cos(t) * r, w]; }; limb(q, [at(0, 1.1), at(0.35, 1.3), at(0.7, 1.2), at(1, 0.7)], [V[c - 1], V[c], V[c + 1]]); } });
const spin = (i) => { const img = cel(), a = i * 45 + 20; img.blit(stream(a), 0, 0); lay(img, turned(cel(), OX, OY, a, scy(-99))); return ink(img); };
const SCYTHE = { dur: 8, frames: [0, 1, 2, 3, 4, 5, 6, 7].map(scythe), acts: { dive: { dur: 2, frames: [0, 1, 2, 3, 4, 5, 6, 7].map(spin) }, cry: { dur: 4, frames: [0, 1].map((k) => { const img = cel(), a = -20 + k * 6, c = rad(a); img.blit(rag(OX - 3 + Math.sin(c) * 9, OY - Math.cos(c) * 9, k * 3), 0, 0); lay(img, turned(cel(), OX - 3, OY, a, scy(6 + k * 4))); return ink(img); }) } },
  icon: icon((q) => { stamp(q, `
    ..ibbbbbb.....
    .ibwSccbbbb...
    .iiwwwScvcbb..
    .hh...wwSccbb.
    .Hh......wScb.
    .Hh........wSb
    .Hh.........wb
    .HL...........
    .lL...........
    .Hhhi.........
    .Hh...........
    .HL...........
    .Hh...........
    .ji...........`, { b: S[1], c: S[2], S: S[3], w: S[4], v: V[4], i: E.iron[4], j: E.iron[5], h: Wd[3], H: Wd[5], L: P.leather[2], l: P.leather[4] }, 1, 1); }) };

// ---------------------------------------------------------------- Loose Grimoire: it beats its covers like wings and turns its own leaves
const Cr = E.carpet, Wx = X.cream, Bl = K.frost;
const pageFn = (side, g) => (u, v) => { // u out from the spine 0..13, v down -8..8
  const cov = u > 11.6 || Math.abs(v) > 7.2; if (cov) { const corner = u > 9.4 && Math.abs(v) > 5; return corner ? (v < 0 ? E.gold[4] : E.gold[3]) : v < -7.2 ? Cr[4] : side < 0 ? Cr[3] : Cr[2]; }
  if (u > 10.7 || v > 6.4) return side < 0 ? Wx[2] : Wx[1]; if (u < 1.1) return Wx[1]; if (u < 2.1) return Wx[2];
  if (side < 0) { const r = Math.floor((v + 5.6) / 2.2); const f = (v + 5.6) / 2.2 - r; if (r >= 0 && r < 5 && f < 0.46 && u > 3 && u < (r === 4 ? 7 : r === 2 ? 9 : 9.8)) return r === 0 && u > 8.2 ? Cr[3] : g ? Bl[3] : E.glass[2]; }
  else { const d = Math.hypot(u - 6.2, v + 0.6); if (d > 2.7 && d < 3.7) return g ? Bl[4] : Bl[3]; if (d < 1.2) return g ? Bl[5] : Bl[4]; if (Math.abs(v - 4.8) < 0.5 && u > 3.4 && u < 9.2) return E.glass[2]; }
  return side < 0 ? Wx[4] : Wx[3]; };
const plane = (img, side, th, y, fn, lift = 0.62, wd = 12.6, ht = 8) => part((q) => { const c = Math.cos(rad(th)), s = Math.sin(rad(th)); if (Math.abs(c) < 0.05) return; const S0 = Math.sign(c) * side; for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) { const u = ((xx + 0.5 - OX) * side) / c; if (u < 0 || u > wd) continue; const v = yy + 0.5 - OY - y + u * s * lift - u * 0.06; if (Math.abs(v) > ht) continue; const t = fn(u, v, S0); if (t) q.px(xx, yy, t); } });
const leafFn = (u, v) => (u > 10.8 || Math.abs(v) > 6.8 ? 0 : u > 9.8 ? Wx[4] : Math.floor(v + 6) % 3 === 0 && u > 2.5 && u < 8.6 ? E.glass[3] : Wx[3]);
const FLAP = [26, 14, 0, -10, -4, 10, 22, 28], BB = [1, 0, -1, -2, -1, 0, 1, 1], LEAF = [null, null, 38, 66, 104, 138, 158, null];
function grimoire(i, o = {}) {
  const img = cel(), th = o.th ?? FLAP[i], y = o.y ?? BB[i], sw = wave(i, 8, -0.15), lf = o.leaf === undefined ? LEAF[i] : o.leaf;
  img.blit(part((q) => { limb(q, [[OX, OY + y + 7, 0.9], [OX + sw * 0.8, OY + y + 11, 0.9], [OX - sw * 1.4, OY + y + 15, 0.9]], [Cr[3], Cr[4]]); q.px(OX - sw * 1.4 - 1, OY + y + 16, E.gold[3]); q.px(OX - sw * 1.4, OY + y + 16, E.gold[4]); }), 0, 0);
  lay(img, plane(img, 1, th, y, pageFn(1, o.g)), Cr[0]); lay(img, plane(img, -1, th, y, pageFn(-1, o.g)), Cr[0]);
  for (const l of Array.isArray(lf) ? lf : lf ? [lf] : []) lay(img, plane(img, 1, l, y - 0.5, leafFn, 0.8, 11, 7), Wx[1]);
  lay(img, part((q) => { limb(q, [[OX, OY + y - 6.5, 0.9], [OX, OY + y + 7.5, 0.9]], [Cr[1], Cr[3]]); q.px(OX - 1, OY + y - 4, E.gold[4]); q.px(OX - 1, OY + y + 4, E.gold[4]); q.px(OX, OY + y - 4, E.gold[2]); q.px(OX, OY + y + 4, E.gold[2]); }));
  if (o.runes) for (const [x, yy, n] of o.runes) stamp(img, [['.w.', 'www', '.b.'], ['w.w', '.w.', 'b.b'], ['ww.', '.wb', '.b.']][n], { w: Bl[5], b: Bl[4] }, OX + x, OY + yy);
  return ink(img);
}
const GRIMOIRE = { dur: 6, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => grimoire(i)),
  acts: { cast: { dur: 3, frames: [grimoire(1, { th: 34, y: 1, leaf: [70, 110], g: 1, runes: [[-1, -14, 0]] }), grimoire(3, { th: 16, y: 0, leaf: [55, 92, 128], g: 1, runes: [[-6, -15, 1], [4, -13, 2]] }), grimoire(5, { th: 24, y: 0, leaf: [76, 118, 146], g: 1, runes: [[2, -18, 0], [-8, -11, 2]] })] } },
  icon: icon((q) => stamp(q, `
    .wWww.....vvv.
    RWWwwww.vvvvVr
    RWbbbwWwvvBvVr
    RWwwwwWwvBfBVr
    RWbbbbWwvvBvVr
    RWwwwwWwvvvvVr
    RWbbwwWwvbbbVr
    RGwwwwWwvvvvVg
    RRGwwwwwvvvVgr
    .rRRRwwwvVrrr.
    ..rrrRRRrrrr..
    ......CC......
    ......cC......
    ......c.......`, { W: Wx[4], w: Wx[3], v: Wx[3], V: Wx[2], b: E.glass[2], B: Bl[3], f: Bl[5], R: Cr[4], r: Cr[2], G: E.gold[4], g: E.gold[3], C: Cr[4], c: Cr[3] }, 1, 1)) };

// ---------------------------------------------------------------- Sexton's Lantern
const I = E.iron, Gg = E.glassG, F = E.flame, lanP = pal('hiIJ', [I, 2], 'gGwW', [Gg, 1], 'K', P.steel[3], 'c', E.bronze[5], 'C', E.bronze[6], 'b', E.bronze[3]);
const LAN = R(`
  .....JJJ.....
  ....J...I....
  ....J...I....
  .....JIi.....
  .....KJi.....
  ....KJIih....
  ...KJJIiih...
  ..KJJIIIiih..
  .KJJJIIIIiihh
  .bccccccccbb.
  ..JgGGGGGgi..
  ..JGGwwwGGi..
  ..JGwwwwwGi..
  ..JGwwwwwGi..
  ..JGwwwwwGi..
  ..JGGwwwGGi..
  ..JgGGGGGgi..
  .bCCcccccbbb.
  .KJJIIIIiihh.
  ...hJIIih....
  .....cb......`);
const flameIn = (q, x, y, i, big) => { const h = [6, 7, 5, 6, 7, 6, 5, 7][i] + (big ? 1 : 0), ln0 = [0, 1, 1, 0, -1, -1, 0, 0][i]; for (let r = 0; r < h; r++) { const t = r / h, wd = t < 0.55 ? 2 : t < 0.8 ? 1 : 0, dx = Math.round(ln0 * t * t); for (let k = -wd; k <= wd; k++) q.px(x + k + dx, y - r, Math.abs(k) === wd && wd ? F[3] : r < 1 ? F[2] : t > 0.8 ? F[3] : r < 4 && Math.abs(k) < 1 ? F[5] : F[4]); } };
function lantern(i, o = {}) {
  const img = cel(), k = wave(i) * 0.17, lag = wave(i, 8, -0.14), top = OY - 8, rows = swing(LAN, k, 0);
  // the end of the chain it broke away from, over its ring and hanging behind
  lay(img, part((q) => { const C = [[-1, -1], [-4, -3], [-7, -1], [-8, 3], [-9, 7], [-9, 11]]; C.forEach(([cx, cy], j) => { const x = Math.round(OX + cx - (j > 1 ? lag * (j - 1) * 0.7 : 0)), y = top + cy; if (j === 1) { ln(q, [[x - 1, y], [x + 1, y]], I[5]); return; } if (j & 1) { q.px(x, y - 1, I[5]); q.px(x, y, I[4]); q.px(x, y + 1, I[4]); q.px(x, y + 2, I[3]); } else { q.px(x - 1, y, I[5]); q.px(x - 1, y + 1, I[4]); q.px(x + 1, y, I[4]); q.px(x + 1, y + 1, I[3]); q.px(x, y - 1, I[5]); q.px(x, y + 2, I[3]); } }); }));
  lay(img, part((q) => { stamp(q, rows, lanP, OX - 6 - 6, top); const r = 15; flameIn(q, OX + Math.round(r * k), top + 16, i, o.big); }));
  if (o.rays) { const cx = OX + Math.round(13 * k), cy = top + 13; for (let a = 0; a < 8; a++) { const u = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]][a], d = a & 1 ? 8 : 11, l = o.rays - (a & 1); for (let j = 0; j < l; j++) img.px(cx + u[0] * (d + j), cy + u[1] * (d + j), j < l - 1 ? F[4] : F[3]); } }
  return ink(img);
}
const LANTERN = { dur: 6, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => lantern(i)), acts: { cast: { dur: 3, frames: [lantern(1, { big: 1, rays: 2 }), lantern(2, { big: 1, rays: 4 }), lantern(4, { big: 1, rays: 3 })] } },
  icon: icon((q) => { stamp(q, `
    ....JJJ....
    ...J...I...
    ....JIi....
    ..KJJIiih..
    .KJJIIIiih.
    .bcccccccb.
    .JGGwwwGGi.
    .JGwwwwwGi.
    .JGwwwwwGi.
    .JGGwwwGGi.
    .bCcccccbb.
    .KJIIIIiih.
    ...hJIih...`, lanP, 2, 1); flameIn(q, 7, 10, 0); }) };

// ---------------------------------------------------------------- Ghost Bell: it hangs from nothing and a cold light sits in its mouth
const Bz = E.bronze, Vd = P.verdigris, So = D.soul;
const PROF = [3.6, 5.2, 6, 6.4, 6.4, 6.6, 6.7, 6.8, 7, 7.2, 7.6, 8.2, 9.2, 10.2];
function bell(i, o = {}) {
  const img = cel(), amp = o.amp || 0.15, k = wave(i) * amp, lag = wave(i, 8, -0.13), top = OY - 7;
  const dx = (r) => Math.round((r + 5) * k);
  // the soul-light in it leaks from its crown
  img.blit(part((q) => { const a = wave(i, 8, -0.2), b = wave(i, 8, -0.4), x = OX + dx(-3); limb(q, [[x + 0.5, top - 3, 1.3], [x - 1 - a, top - 5, 1.2], [x - 3 - b * 1.4, top - 7, 0.7]], [So[2], So[3], So[4]]); const j = i % 4; if (j < 3) { q.px(x - 4 - b * 1.6 - j, top - 8 - j, So[3 - (j >> 1)]); q.px(x - 5 - b * 1.6 - j, top - 8 - j, So[3 - (j >> 1)]); } }), 0, 0);
  // the clapper, a beat behind
  const cx = OX + dx(13) + Math.round(lag * -2.6 * (amp / 0.18) + k * 6);
  lay(img, part((q) => { q.rect(cx - 1, top + 13, 2, 2, I[4]); blob(q, cx, top + 17, 2.3, 2.2, [I[2], I[3], I[4], I[5]]); }));
  lay(img, part((q) => {
    PROF.forEach((w, r) => { const X0 = OX + dx(r); for (let x = Math.ceil(-w); x < w; x++) { const n = (x + 0.5) / w, l = lit(n * 0.98, -0.12), ring = r === 3 || r === 10; let c = tone(Bz.slice(1), l, ring ? 0.3 : 0.02); if (r === 4 || r === 11) c = tone(Bz.slice(1), l, -0.5); q.px(X0 + x, top + r, c); } });
    // its lip: lit rim, the dark of the mouth, the cold light in it
    const X1 = OX + dx(14); for (let x = -10; x < 10; x++) { q.px(X1 + x, top + 14, x < -4 ? Bz[6] : x < 3 ? Bz[5] : Bz[3]); }
    for (let x = -8; x < 8; x++) q.px(X1 + x, top + 15, Math.abs(x + 0.5) < 4 ? So[2] : So[0]);
    // verdigris run down from the ring, and a device cut in the waist
    const g = (x, r, c) => q.px(OX + dx(r) + x, top + r, c); for (const [x, r, c] of [[5, 2, 1], [5, 3, 1], [6, 5, 1], [6, 6, 2], [6, 7, 1], [6, 8, 1], [6, 12, 1], [7, 12, 1], [6, 13, 1], [7, 13, 0], [8, 13, 1], [-7, 12, 1], [-8, 13, 1], [-7, 13, 2]]) g(x, r, Vd[c]);
    // crown loops
    const Xc = OX + dx(-2); for (const [x, y, c] of [[-3, -1, 5], [-3, -2, 6], [-2, -3, 6], [-1, -3, 6], [0, -3, 5], [1, -3, 4], [2, -2, 4], [2, -1, 3], [-1, -1, 4], [0, -1, 4], [-1, -2, 5], [0, -2, 3]]) q.px(Xc + x, top + y, Bz[c]);
  }));
  // whoever was cast into it looks out of the bronze: two cold eyes, narrowed when it tolls
  const ey = o.eye ?? [2, 2, 2, 2, 2, 0, 1, 2][i]; for (const x of [-3, 2]) { const X0 = OX + dx(7) + x + 1, y = top + 6; if (ey === 0) { img.rect(X0, y + 2, 2, 1, So[2]); continue; } img.rect(X0 - (x < 0 ? 1 : 0), y, 3, 3, Bz[1]); img.rect(X0, y + (ey < 2 ? 1 : 0), 2, ey < 2 ? 2 : 3, So[3]); img.rect(X0, y + 1, 2, 1, So[5]); if (o.eye === 3) img.rect(X0 - 1, y + 1, 4, 1, So[4]); }
  if (o.toll) for (const s of [-1, 1]) { const x = OX + dx(12) + s * (13 + o.toll * 2), h = 4 + o.toll; for (let y = -h; y <= h; y++) { const b = Math.round((y * y) / (h * 1.6)); if (Math.abs(y) < h - 1) img.px(x - s * b, top + 11 + y, So[4]); else img.px(x - s * b, top + 11 + y, So[3]); } }
  return ink(img);
}
const BELL = { dur: 6, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => bell(i)), acts: { cast: { dur: 3, frames: [bell(1, { amp: 0.2, eye: 1 }), bell(2, { amp: 0.24, toll: 1, eye: 3 }), bell(4, { amp: 0.2, toll: 2, eye: 3 }), bell(6, { amp: 0.24, toll: 1, eye: 3 }), bell(7, { amp: 0.2, eye: 3 })] } },
  icon: icon((q) => stamp(q, `
    .....55.....
    ....5..3....
    ...665443...
    ..56655432..
    ..44433321..
    ..5SS5SS4g..
    ..5SS5SS3g..
    ..5TT5TT3g..
    .566554g332.
    .4444333321.
    56665554g332
    665555444g32
    .sttttttts..
    ....kjj.....`, { 1: Bz[1], 2: Bz[2], 3: Bz[3], 4: Bz[4], 5: Bz[5], 6: Bz[6], g: Vd[1], s: So[1], t: So[2], S: So[4], T: So[3], k: I[5], j: I[3] }, 2, 1)) };

export const THINGS = { sword: SWORD, scythe: SCYTHE, grimoire: GRIMOIRE, lantern: LANTERN, bell: BELL };

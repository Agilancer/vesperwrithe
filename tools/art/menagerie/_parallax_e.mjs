// The Menagerie's parallax, part E (the roster is at the top of `_parallax_a.mjs`): silhouettes. The cage towers with the keepers' bell tower, the Chimera banner over
// the gate, the trapeze rig of the open practice ring, the gantry cranes over the pits. One wind, from the right: every cloth streams LEFT.
import { silStrip, Sil, cageTowerSil, bellTowerSil, K, W, Cv, at, hash, hx, pn, pmod, archHole, Dp, Sk, Wd, St, Ea, Bk } from './_parallax_kit.mjs';
import { treeSil, railSil } from './_parallax_d.mjs';

// a cloth on the wind from the right: hoisted at (x, y), streaming LEFT len px, h deep, its fly cut into a swallow-tail (o.tail) and rippled along its length
function flagSil(S, x, y, len, h, o = {}) { const amp = o.amp ?? 3, sd = o.seed ?? 1; for (let i = 0; i < len; i++) { const t = i / len, rip = Math.round(amp * Math.sin(t * 9 + sd) * t), dh = Math.round(h * (1 - t * (o.taper ?? 0.25)));
    let y0 = y + rip + Math.round(t * t * (o.droop ?? 6)), y1 = y0 + dh; if (o.tail && t > 0.84) { const k = (t - 0.84) / 0.16, cut = Math.round(dh * 0.5 * k); for (let yy = y0; yy < y1; yy++) if (Math.abs(yy - (y0 + dh / 2)) > cut) S.set(x - i, yy, o.v ?? 1); continue; }
    S.rect(x - i, y0, x - i + 1, y1, o.v ?? 1); if (i % 11 === 5) for (let yy = y0 + 2; yy < y1 - 2; yy += 3) S.det(x - i, yy); } }

// ---- 19: THE CAGE TOWERS: two bird-cage towers unlike and the keepers' bell tower, the stable roofs between them, the yard wall ----------------------------------------
const silCageTowers = silStrip(240, 'mid', (S, T, H) => { const yb = H - 12;
  for (const [a, b, h, r] of [[120, 214, 40, 18], [270, 358, 48, 14], [440, 512, 34, 12]]) { S.rect(a, yb - h, b, yb, 2); S.poly([[a - 4, yb - h], [a + r, yb - h - r], [b - r, yb - h - r], [b + 4, yb - h]], 2); S.rect(a + 12, yb - h - r - 12, a + 18, yb - h - r + 2, 2); }
  cageTowerSil(S, 70, yb, { R: 30, base: 56, hc: 100, hcap: 36, n: 20 });
  cageTowerSil(S, 236, yb, { R: 20, base: 44, hc: 70, hcap: 28, n: 14 });
  bellTowerSil(S, 400, yb, { w: 26, h: 112, belfry: 32, roof: 28, bellH: 15 });
  treeSil(S, 168, yb - 30, 60, { seed: 3, w0: 4, v: 2, limbs: 4 });
  S.rect(0, yb, W, H, 1); for (let x = 0; x < W; x += 9 + (x % 4)) S.det(x, yb + 2); railSil(S, 296, 372, yb, 12, { seed: 7 }); }, { 1: St[1], 2: Dp[1], det: St[2], rim: St[2], foot: St[0] });

// ---- 20: THE CHIMERA BANNER over the gate: a tall mast flying the beast-house's banner (the Chimera on it, swallow-tailed), the gate's piers and its iron overthrow
// with a lantern, a pennant on the lodge, a lamp standard (its lamp gone), the boundary wall
const silBanner = silStrip(240, 'mid', (S, T, H) => { const yb = H - 12, mx = 330;
  // the mast, its ball, the halyard; the banner flying from it
  S.rect(mx, 16, mx + 4, yb, 1); S.ell(mx + 2, 13, 4, 4, 1); S.seg(mx + 5, 18, mx + 8, yb - 40, 1, 2); S.rect(mx - 6, yb - 30, mx + 10, yb - 26, 1);
  flagSil(S, mx, 30, 150, 50, { tail: true, seed: 2, amp: 4, droop: 10 });
  // the Chimera on it (the one design), facing the hoist, in the field near the mast where the cloth is deepest
  { const cw = 64, ch = 46, ox = mx - 82, oy = 32; const C = new Cv(cw, ch); K.chimera(C, cw >> 1, ch - 1, 0.95); for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) if (C.a(x, y)) { const t = (mx - (ox + x)) / 150; S.det(ox + x, oy + y + Math.round(4 * Math.sin(t * 9 + 2) * t) + Math.round(t * t * 10)); } }
  // the gate: two piers with ball finials, the iron overthrow between them (an arch of two bars with scrolls and the lantern hung at its crown), the leaves open
  { const g0 = 96, g1 = 196, top = yb - 70; for (const px of [g0 - 18, g1]) { S.rect(px, top, px + 18, yb, 1); S.rect(px - 2, top - 4, px + 20, top, 1); S.ell(px + 9, top - 10, 7, 7, 1); for (let y = top + 8; y < yb; y += 10) S.det(px + 1, y); }
    for (let x = g0; x < g1; x++) { const t = (x - g0) / (g1 - g0), y = top - 4 - Math.round(26 * Math.sin(t * Math.PI)); S.rect(x, y, x + 1, y + 2, 1); S.set(x, y + 9, 1); }
    for (const [sx, s] of [[g0 + 22, 1], [g1 - 22, -1]]) for (let a = 0; a < 26; a++) { const th = a / 26 * Math.PI * 1.6, r = 6 - a * 0.15; S.set(Math.round(sx + s * Math.cos(th) * r), Math.round(top - 10 + Math.sin(th) * r), 1); }
    const lx = (g0 + g1) / 2; S.rect(lx, top - 30, lx + 1, top - 22, 1); S.rect(lx - 4, top - 22, lx + 5, top - 20, 1); S.rect(lx - 3, top - 20, lx + 4, top - 10, 1); S.rect(lx - 2, top - 18, lx + 3, top - 12, 4); S.rect(lx - 4, top - 10, lx + 5, top - 9, 1);
    for (const [hx0, s] of [[g0, -1], [g1, 1]]) for (let i = 0; i < 6; i++) { const x = hx0 - s * 2 - i * s; S.rect(x, top + 6, x + 1, yb, i === 0 || i === 5 ? 1 : 2); } }
  // the lodge by the gate, its pennant streaming left; the lamp standard; the boundary wall
  { const lx = 420; S.rect(lx, yb - 50, lx + 56, yb, 1); S.poly([[lx - 6, yb - 50], [lx + 28, yb - 76], [lx + 62, yb - 50]], 1); S.rect(lx + 40, yb - 80, lx + 46, yb - 60, 1); S.rect(lx + 27, yb - 104, lx + 29, yb - 74, 1); flagSil(S, lx + 28, yb - 104, 30, 9, { seed: 5, amp: 2, droop: 3, taper: 0.9 }); S.rect(lx + 10, yb - 34, lx + 20, yb - 18, 4); S.rect(lx + 32, yb - 36, lx + 44, yb, 4); }
  { const sx = 268; S.rect(sx, yb - 96, sx + 3, yb, 1); S.rect(sx - 3, yb - 8, sx + 6, yb, 1); S.seg(sx + 2, yb - 96, sx + 12, yb - 92, 2, 1); S.seg(sx + 12, yb - 92, sx + 13, yb - 86, 1, 1); }
  S.rect(0, yb - 18, 78, yb, 1); S.rect(214, yb - 18, 330, yb, 1); S.rect(350, yb - 18, 420, yb, 1); S.rect(476, yb - 18, W, yb, 1); for (const [a, b] of [[0, 78], [214, 330], [350, 420], [476, 512]]) S.rect(a, yb - 21, b, yb - 18, 1);
  S.rect(0, yb, W, H, 1); treeSil(S, 40, yb - 18, 70, { seed: 9, w0: 4, v: 2, limbs: 4 }); }, { 1: Dp[2], det: Dp[3], rim: Dp[3], foot: Dp[1] });

// ---- 21: THE TRAPEZE RIG of the open practice ring: two masts with their stages, the crane bar, two trapezes (one tied off to a mast), the net slung under them,
// a rope ladder, two guys a mast running OUT to their stakes; the ring's low kerb. Every rope is 2 px: a near silhouette is masses, never a cat's cradle
const silTrapeze = silStrip(256, 'near', (S, T, H) => { const yb = H - 10, m1 = 128, m2 = 380, yC = 42;
  for (const [mx, top, guys] of [[m1, 22, [-100, -46]], [m2, 30, [44, 96]]]) { S.rect(mx - 2, top, mx + 3, yb, 1); S.ell(mx, top - 2, 3, 3, 1); for (const g of guys) S.seg(mx + (g < 0 ? -1 : 2), top + 6, mx + g, yb, 2, 1); }
  S.rect(m1 - 18, yC + 8, m1 + 3, yC + 12, 1); S.seg(m1 - 15, yC + 12, m1 - 2, yC + 24, 3, 1); S.rect(m2 - 2, yC + 14, m2 + 20, yC + 18, 1); S.seg(m2 + 17, yC + 18, m2 + 3, yC + 30, 3, 1);
  S.rect(m1, yC, m2, yC + 4, 1); for (let x = m1 + 30; x < m2; x += 62 + (x % 5)) S.det(x, yC + 1);
  // trapeze one hangs free; trapeze two is pulled aside and its bar tied to the first mast
  { const a = 214, b = 236, by = yC + 78; S.seg(a, yC + 4, a - 2, by, 2, 1); S.seg(b, yC + 4, b - 2, by, 2, 1); S.rect(a - 4, by, b + 1, by + 4, 1); }
  { const a = 300, b = 322, tx = m1 + 6, ty = yC + 64; S.seg(a, yC + 4, tx + 4, ty, 2, 1); S.seg(b, yC + 4, tx + 26, ty, 2, 1); S.rect(tx + 2, ty, tx + 28, ty + 4, 1); S.seg(tx + 2, ty + 2, m1 + 3, ty + 5, 2, 1); }
  // the net: one solid sagging mass (the mesh too fine to see from here) between its edge ropes, slung from the masts by its corner lines
  { const y0 = 176, sag = 12; for (let x = m1 + 3; x <= m2 - 2; x++) { const t = (x - m1) / (m2 - m1), y = Math.round(y0 + 4 * sag * t * (1 - t)), d = 14 + Math.round(4 * Math.sin(t * Math.PI)); S.rect(x, y, x + 1, y + 2, 1); S.rect(x, y + 2, x + 1, y + d, 2); S.rect(x, y + d, x + 1, y + d + 2, 1); }
    S.seg(m1 + 2, y0 - 10, m1 + 5, y0 + 2, 2, 1); S.seg(m2 - 1, y0 - 10, m2 - 4, y0 + 2, 2, 1); }
  // the rope ladder up the second mast: two ropes and their rungs, swinging a little off the mast
  for (let y = yC + 30; y < yb - 4; y++) { const off = Math.round(3 * Math.sin((y - yC) / 50)); S.rect(m2 + 8 + off, y, m2 + 10 + off, y + 1, 1); S.rect(m2 + 17 + off, y, m2 + 19 + off, y + 1, 1); if ((y - yC) % 12 === 0) S.rect(m2 + 8 + off, y, m2 + 19 + off, y + 2, 1); }
  // the ring kerb and the trodden ground in its shadow; two pedestals (unlike)
  S.rect(0, yb, W, H, 2); for (let x = 40; x < 470; x++) { const h = 4 + Math.round(2 * Math.sin((x - 40) / 430 * Math.PI)); S.rect(x, yb - h, x + 1, yb, 1); } S.rect(206, yb - 22, 226, yb, 1); S.rect(203, yb - 24, 229, yb - 21, 1); S.rect(250, yb - 14, 266, yb, 1); S.ell(258, yb - 15, 9, 3, 1); }, { 2: Bk[1] });

// ---- 22: THE GANTRY CRANES over the pits: a wide one (raking trestle legs, a solid plate girder, its crab and a chain down to a crate) and a narrow one (straight legs,
// a riveted girder, a crab, a double fall of chain to a block, a meat hamper), the pits' parapet and its rail along the foot. Nothing in it is a 1 px line
const silGantry = silStrip(208, 'near', (S, T, H) => { const yb = H - 14, yP = yb - 22;
  { const a = 40, b = 262, gy = 52, gh = 5; for (const lx of [a, b]) { S.seg(lx - 14, yP, lx, gy + gh, 4, 1); S.seg(lx + 14, yP, lx, gy + gh, 4, 2); S.seg(lx - 9, yP - 34, lx + 9, yP - 34, 3, 1); S.seg(lx - 10, yP - 30, lx + 7, yP - 68, 2, 1); }
    // the plate girder: one solid 5 px member, three splice notches in its top at an uneven pitch, its end plates
    S.rect(a - 8, gy, b + 8, gy + gh, 1); for (const nx of [a + 52, a + 121, b - 38]) S.rect(nx, gy, nx + 2, gy + 1, 0); for (const ex of [a - 8, b + 5]) S.rect(ex, gy - 2, ex + 3, gy + gh + 2, 1);
    const cx = 168; S.rect(cx - 10, gy - 10, cx + 12, gy, 1); S.ell(cx - 6, gy - 1, 3, 3, 1); S.ell(cx + 8, gy - 1, 3, 3, 1); S.rect(cx - 2, gy - 16, cx + 4, gy - 10, 1);
    for (let y = gy + gh; y < 128; y += 3) S.rect(cx + ((y / 3) % 2 ? 0 : 1), y, cx + 3, y + 2, 1); S.rect(cx - 1, 128, cx + 4, 132, 1); S.seg(cx + 1, 132, cx - 12, 142, 2, 1); S.seg(cx + 2, 132, cx + 14, 142, 2, 1);
    S.rect(cx - 16, 142, cx + 18, 168, 1); for (let x = cx - 12; x < cx + 14; x += 6) S.rect(x, 146, x + 3, 164, 4); }
  { const a = 344, b = 470, gy = 30; for (const lx of [a, b]) { S.rect(lx - 3, gy, lx + 3, yP, 1); S.seg(lx + (lx === a ? 3 : -3), gy + 40, lx + (lx === a ? 30 : -30), gy + 1, 3, 1); S.rect(lx - 8, yP - 4, lx + 8, yP, 1); }
    // its crab under the girder on two wheels, the double fall of chain to a wide pulley block, the hook, a meat hamper slung under it (its lid lashed)
    S.rect(a - 10, gy - 8, b + 10, gy, 1); for (let x = a - 6; x < b + 8; x += 7) S.det(x, gy - 4); const tx = 414; S.ell(tx - 8, gy + 2, 3, 3, 1); S.ell(tx + 8, gy + 2, 3, 3, 1); S.rect(tx - 12, gy + 4, tx + 12, gy + 12, 1);
    for (const cx of [tx - 6, tx + 4]) for (let y = gy + 12; y < 92; y += 3) S.rect(cx + ((y / 3) % 2 ? 0 : 1), y, cx + 3, y + 2, 1); S.rect(tx - 10, 92, tx + 11, 99, 1); S.det(tx - 7, 95); S.rect(tx - 1, 99, tx + 2, 106, 1); S.rect(tx + 2, 104, tx + 4, 107, 1);
    S.seg(tx, 106, tx - 18, 116, 2, 1); S.seg(tx + 1, 106, tx + 19, 116, 2, 1); S.rect(tx - 22, 116, tx + 23, 119, 1); for (let y = 119; y < 136; y++) { const hw = 21 - (y - 119) * 0.15; S.rect(Math.round(tx - hw), y, Math.round(tx + hw), y + 1, 1); } for (const y of [124, 131]) for (let x = tx - 19; x < tx + 20; x += 4) S.det(x, y); }
  // the pits' parapet along the foot (its coping, the pits' dark between its posts), the iron rail over it: 2 px bars at a wide pitch
  S.rect(0, yP, W, H, 1); for (let x = 0; x < W; x++) if (hx(x >> 3, 1, 2) > 0.5) S.det(x, yP + 1); railSil(S, 0, W, yP, 18, { seed: 11, w: 2, pitch: 10 }); S.rect(0, yP - 10, W, yP - 8, 1); }, { 1: Ea[2], 2: Dp[2], det: Ea[3], rim: Ea[3], foot: Ea[1] });

export const ITEMS = [
  { k: 'par_sil_cage_towers', title: 'the bird-cage towers and the keepers\' bell tower over the stable roofs', paint: silCageTowers },
  { k: 'par_sil_emblem_banner', title: 'the Chimera banner on its mast over the gate and its iron overthrow', paint: silBanner },
  { k: 'par_sil_trapeze', title: 'the trapeze rig of the open practice ring: masts, crane bar, trapezes, the net', paint: silTrapeze },
  { k: 'par_sil_gantry_cranes', title: 'the gantry cranes over the pits, the parapet and its rail', paint: silGantry },
];

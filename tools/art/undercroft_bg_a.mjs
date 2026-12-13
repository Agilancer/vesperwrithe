// Undercroft backdrops 1 to 5: the vintner's arcade, the cistern crossing, the larder gallery, the cooper's loft, the stair.
import { Scene, W, H, Ea, Hh, Wd, I, Sk, GL, Lf, Gr, CP, Bz, WX, Rg, Bn, E, Z, bricks, ashlar, pool, shaft, darken, vignette, archHole, archRing, column, caskEnd, caskSide, cresset, chain, water, moss, root, flags, idx, hash, lift, cool, up, dn, Img, Shape, render, flame, clamp, sphere } from './undercroft_kit.mjs';

const finish = (S, v = 2) => { vignette(S, v); return S.img; };
// far content: a barrel-vaulted bay running back, blue and dark, casks along its foot
function farBay(F, x0, x1, y0, y1, seed, o = {}) {
  bricks(F, x0, y0, x1, y1, Sk, o.base ?? 2, { bw: 12, bh: 6, seed, vary: 0.7, mortar: 1 });
  for (let k = 0; k < 6; k++) { const r = 14 - k * 2; for (let y = y0; y < y1; y++) { if (y > y0 + k * 3 + 2) break; for (let x = x0; x < x1; x++) { const dx = Math.abs(x - (x0 + x1) / 2) / ((x1 - x0) / 2); if (dx > 0.9 - k * 0.05 || y < y0 + k * 3 + 4) { /* rib shading */ } } } }
  // the rear wall of the bay: a lighter far end with a small door
  const mx = Math.round((x0 + x1) / 2), dw = Math.round((x1 - x0) * 0.2);
  for (let y = y1 - 62; y < y1; y++) for (let x = mx - dw * 2; x < mx + dw * 2; x++) S_.px(F, x, y, idx(Sk, 3 + (y < y1 - 56 ? 1 : 0) + (hash(x >> 3, y >> 3, seed) < 0.15 ? -1 : 0)));
  archHole(F, mx, y1 - 36, dw, y1, (x, y) => (o.lit ? idx(Hh, 3 - (y > y1 - 14 ? 1 : 0) - (Math.abs(x - mx) > dw * 0.6 ? 1 : 0)) : idx(Ea, 0)), { rise: dw });
  // casks along the floor of the bay, two high, set back
  for (let x = x0 + 10; x < x1 - 20; x += 30) { caskEnd(F, x + 12, y1 - 13, 13, 2, { seed }); if (hash(x, seed, 1) < 0.6) caskEnd(F, x + 12, y1 - 38, 12, 2, { seed: seed + 1 }); }
  darken(F, x0, y0, x1, y0 + 26, 1);
}
const S_ = { px: (S, x, y, c) => S.px(x, y, c) };

// ============================================================ 1. the vintner's arcade
export function arcade() {
  const S = new Scene(1), F = new Scene(2), N = S;
  const yf = 296, spring = 114;
  ashlar(N, 0, 0, W, H, Hh, 2, { seed: 7 });
  for (let b = 0; b < 4; b++) { const x0 = 40 + b * 160 + 13, x1 = x0 + 134, cx = (x0 + x1) / 2;
    farBay(F, x0 - 4, x1 + 4, spring - 70, yf, 10 + b, { lit: b === 1 || b === 3 });
    archHole(N, cx, spring, 67, yf, (x, y) => F.get(x, y) || idx(Ea, 0), { rise: 62 });
    archRing(N, cx, spring, 67, 13, Hh, 3, { rise: 62, n: 11 }); }
  // the near wall's work above the arches: a string course, and moss where the damp comes down
  for (let y = 18; y < 28; y++) for (let x = 0; x < W; x++) N.px(x, y, idx(Hh, y === 18 ? 5 : y < 21 ? 4 : y < 25 ? 3 : y < 27 ? 2 : 1));
  for (let x = 0; x < W; x += 12) for (let y = 28; y < 32; y++) N.px(x + (y - 28), y, idx(Hh, 1));      // dentils
  for (let i = 0; i < 18; i++) { const x = Math.floor(hash(i, 3, 3) * W); moss(N, x, 33, 14 + (i % 4) * 4, 10 + (i % 5) * 3, i + 3); }
  // columns
  for (let b = 0; b <= 4; b++) column(N, 40 + b * 160, spring - 16 - (b % 2) * 4, yf, 28 + (b === 2 ? 4 : 0), Hh, 3 + (b === 3 ? -1 : 0), { cap: 12 + (b % 2) * 2, base: 12, flute: b % 2 ? 0 : 7, rings: b === 4 ? 40 : 0 });
  flags(N, yf, H, Ea, 2, { seed: 4, bw: 46, bh: 12 });
  for (let x = 0; x < W; x++) { N.px(x, yf, idx(Hh, 5)); N.px(x, yf + 1, idx(Hh, 3)); }
  // casks standing before the near wall, a cresset on each second column
  for (const [x, k] of [[116, 0], [271, 1], [433, 2], [588, 0]]) { const cw = 42, ch = 28; caskSide(N, x, yf - ch + 4, cw, ch, 3 + (k % 2), { bulge: 2 }); for (let i = 0; i < cw; i++) N.px(x + i, yf + 4, idx(Ea, 0)); }
  for (const x of [200, 520]) cresset(N, x, 150);
  for (const x of [200, 520]) { pool(N, x, 150, 112, 120, 4, { under: true }); }
  pool(N, 360, 130, 60, 40, 1);
  for (let b = 0; b < 4; b++) darken(N, 40 + b * 160 + 14, 0, 40 + b * 160 + 36, 14, 1);
  return finish(S);
}

// ============================================================ 2. the cistern crossing
export function cistern() {
  const S = new Scene(3);
  const yw = 262;
  // far: the tunnel running back, arches nested smaller and bluer, the grate at its end pouring cold light
  bricks(S, 0, 0, W, H, Sk, 1, { bw: 20, bh: 9, seed: 31, vary: 0.8, mortar: 0.8 });
  const cx = 320, base = yw - 6; let hw = 170, rise = 150, tone = 3;
  for (let k = 0; k < 8; k++) { const yb = base - 30 - k * 4 - (170 - hw) * 0.15; const col = (x, y) => idx(Sk, tone + (y < yb - rise * 0.6 ? 0 : 0));
    archHole(S, cx, yb - rise * 0.5, hw, yw, (x, y) => idx(Sk, Math.max(0, tone - 2) + ((x + y + k) % 9 === 0 ? 0 : 0)), { rise: rise * 0.7 });
    archRing(S, cx, yb - rise * 0.5, hw, Math.max(4, hw * 0.1), Sk, Math.min(5, tone), { rise: rise * 0.7, n: 9 });
    hw *= 0.74; rise *= 0.74; tone = Math.min(5, tone + (k % 2)); }
  // the grate at the end: a lit lancet of moon-blue, bars across it
  const gy = yw - 50; for (let y = gy - 26; y < gy + 14; y++) for (let x = cx - 14; x < cx + 14; x++) { const e = Math.abs(x + 0.5 - cx) / 14, top = gy - 26 + e * e * 10; if (y > top) S.px(x, y, idx(E.marble, 4 + (y < gy - 10 ? 1 : 0) - (e > 0.7 ? 2 : 0))); }
  for (let x = cx - 12; x <= cx + 12; x += 4) for (let y = gy - 22; y < gy + 14; y++) S.px(x, y, idx(Sk, 1)); for (const y of [gy - 12, gy + 2]) for (let x = cx - 14; x < cx + 14; x++) S.px(x, y, idx(Sk, 1));
  pool(S, cx, gy, 90, 60, 3, { up: 1 });
  // near: a pair of great arches framing it, with columns standing in the water
  const nr = new Scene(4); nr.rect(0, 0, W, H, 0);
  ashlar(S, 0, 0, W, 78, Hh, 1, { seed: 3 });
  for (const sx of [-1, 1]) { const x = cx + sx * 262; column(S, x, 60, yw + 2, 54, Hh, 3, { cap: 16, base: 8, flute: 9 }); }
  archHole(S, cx, 78, 238, 79, (x, y) => S.get(x, y) || 0, { rise: 0 });
  // vault ribs across the top, a boss at the crown
  for (let k = -3; k <= 3; k++) { const x = cx + k * 90; for (let y = 0; y < 78; y++) { const w = y < 40 ? 8 : y < 56 ? 12 : y < 68 ? 16 : 22; for (let i = 0; i < w; i++) S.px(x - (w >> 1) + i, y, idx(Hh, 3 + (i > w * 0.65 ? 1 : i < 2 ? -1 : 0) - (y % 14 === 13 ? 1 : 0))); } }
  for (let x = 0; x < W; x++) { S.px(x, 76, idx(Hh, 5)); S.px(x, 77, idx(Hh, 2)); S.px(x, 78, idx(Hh, 1)); }
  // a walkway of slabs crossing in front, a rail, lamps
  for (let y = 246; y < 262; y++) for (let x = 0; x < W; x++) { const top = y === 246, face = y < 252; S.px(x, y, idx(Hh, top ? 6 : face ? 4 : y > 258 ? 1 : 3) - 0); }
  for (let x = 0; x < W; x += 44) for (let y = 246; y < 262; y++) S.px(x, y, idx(Hh, 1));
  for (let x = 30; x < W; x += 110) { for (let y = 212; y < 246; y++) for (let i = 0; i < 4; i++) S.px(x + i, y, idx(I, 2 + (i > 2 ? 2 : i > 0 ? 1 : 0))); for (let i = -1; i < 5; i++) { S.px(x + i, 210, idx(I, 4)); S.px(x + i, 211, idx(I, 2)); } }
  for (let y = 220; y < 225; y++) for (let x = 0; x < W; x++) S.px(x, y, idx(Hh, y === 220 ? 5 : y < 223 ? 4 : y === 223 ? 2 : 1));
  for (let y = 234; y < 236; y++) for (let x = 0; x < W; x++) S.px(x, y, idx(I, y === 234 ? 3 : 1));
  water(S, 262, H, { seed: 6, gain: 3.4 });
  // light sliding down the water from the grate
  for (let y = yw + 4; y < H; y += 3) { const w = 20 - (y - yw) * 0.05; for (let x = cx - w; x < cx + w; x++) if (hash(x >> 1, y, 2) < 0.4 && (S.get(x, y) >>> 24)) S.px(x, y, GL[4 + (hash(x, y, 4) < 0.2 ? 1 : 0)]); }
  for (const x of [86, 560]) { cresset(S, x, 138); pool(S, x, 138, 100, 70, 3); }
  for (let k = 0; k < 8; k++) { const x = Math.floor(hash(k, 2, 8) * W); moss(S, x, 80, 12, 9 + k % 4 * 3, k + 5); }
  return finish(S, 2);
}

// ============================================================ 3. the larder gallery
export function larder() {
  const S = new Scene(5);
  bricks(S, 0, 0, W, H, Ea, 3, { bw: 18, bh: 8, seed: 5, vary: 1 });
  // the great beam and the joists above it
  for (let y = 0; y < 52; y++) for (let x = 0; x < W; x++) { const t = y < 3 ? 5 : y < 6 ? 4 : y < 30 ? 3 : y < 38 ? 2 : y < 46 ? 1 : 0; S.px(x, y, idx(Wd, t - (hash(x >> 3, y >> 1, 2) < 0.14 && y > 3 ? 1 : 0))); }
  for (let x = 0; x < W; x += 80) for (let y = 0; y < 50; y++) { S.px(x, y, idx(Wd, 1)); S.px(x + 1, y, idx(Wd, 2)); }
  for (let y = 52; y < 74; y++) for (let x = 0; x < W; x++) { const t = y < 56 ? 5 : y < 66 ? 4 : y < 70 ? 3 : y < 72 ? 2 : 1; S.px(x, y, idx(Wd, t - (hash(x >> 3, y >> 2, 4) < 0.16 && y > 56 ? 1 : 0))); }
  for (let x = 0; x < W; x += 16) { S.px(x + 8, 56, idx(I, 5)); S.px(x + 9, 56, idx(I, 3)); }
  // niches: arched, shelved, crowded with crocks and cheese wheels
  for (let b = 0; b < 3; b++) { const cx = [108, 322, 540][b], yb = [150, 138, 156][b], hw = [50, 62, 46][b], y1 = 258;
    archHole(S, cx, yb, hw, y1, (x, y) => idx(Ea, (y < 190 ? 0 : 1) + (hash(x >> 2, y >> 2, b) < 0.1 ? 1 : 0)), { rise: 44 });
    archRing(S, cx, yb, hw, 11, Ea, 4, { rise: 44, n: 9 });
    for (const sy of [188, 224]) { for (let y = sy; y < sy + 6; y++) for (let x = cx - hw; x < cx + hw; x++) S.px(x, y, idx(Wd, y === sy ? 5 : y < sy + 3 ? 4 : 2)); }
    for (const [sy, kind] of [[188, b], [224, b + 1]]) for (let x = cx - hw + 8; x < cx + hw - 12; x += 22 + (kind % 2) * 4) {
      if ((kind + x) % 3 === 0) { const r = new Shape(W, H); r.turn(x + 9, [[sy - 20, 3], [sy - 17, 5], [sy - 8, 9], [sy - 2, 7], [sy, 5]], 1); render(S.img, r, { 1: { R: Wd, b: 3, mode: 'cyl' } }); for (let xx = x + 3; xx < x + 15; xx++) S.px(xx, sy - 12, idx(Wd, 1)); }
      else { const h = 7 + (x % 3) * 2; for (let j = 0; j < 3; j++) { const y = sy - 8 * (j + 1); const r = new Shape(W, H); r.rect(x + 1, y, 18, 8, 1); render(S.img, r, { 1: { R: WX, b: 1, mode: 'cylH', side: 0 } }); for (let xx = x + 1; xx < x + 19; xx++) S.px(xx, y, idx(WX, 2)); if (j === 0 && b === 1) break; } } } }
  // hung from the beam: hams, sausages, garlic, onions, a lamp on a chain
  const ham = (x, y) => { for (let j = 0; j < 4; j++) S.px(x, y + j, idx(Rg, 2)); const r = new Shape(W, H); r.poly([[x, y + 4], [x + 6, y + 6], [x + 8, y + 18], [x + 4, y + 25], [x - 4, y + 24], [x - 7, y + 16], [x - 5, y + 7]], 1); r.rect(x - 1, y + 3, 3, 3, 2);
    render(S.img, r, { 1: { R: CP, b: 1, mode: 'ball' }, 2: { R: Bn, b: 1, mode: 'box' } }); for (let j = 8; j < 22; j += 4) for (let i = -4; i < 6; i++) if (S.get(x + i, y + j) >>> 24) S.px(x + i, y + j, idx(CP, 0)); };
  for (const x of [54, 176, 300, 398, 520, 604]) { ham(x, 74); }
  for (const x of [86, 360, 560]) { for (let j = 0; j < 5; j++) { const xx = x + (j % 2) * 4, y = 74 + j * 9; for (let k = 0; k < 4; k++) S.px(x - 2 + (j % 2) * 3, 74 + k, idx(Rg, 2)); const r = new Shape(W, H); r.rect(xx - 2, y + 3, 5, 9, 1); render(S.img, r, { 1: { R: CP, b: 2, mode: 'cyl' } }); S.px(xx, y + 3, idx(Rg, 3)); } }
  for (const x of [240, 470]) { for (let j = 0; j < 16; j++) { S.px(x, 74 + j * 2, idx(Rg, 2)); } for (let j = 0; j < 6; j++) { const y = 80 + j * 5; sphere(S.img, x + (j % 2 ? 3 : -3), y, 2.6, E.carpet, 1); S.px(x + (j % 2 ? 3 : -3), y - 3, idx(Gr, 3)); } }
  // the floor and a long table with a joint on it
  flags(S, 280, H, Ea, 2, { seed: 6, bw: 50, bh: 13 }); for (let x = 0; x < W; x++) { S.px(x, 280, idx(Hh, 4)); S.px(x, 281, idx(Hh, 2)); }
  for (const x of [88, 410]) { const t = new Shape(W, H); t.rect(x, 262, 150, 7, 1); t.rect(x + 8, 269, 6, 28, 2); t.rect(x + 136, 269, 6, 28, 2); t.rect(x + 14, 285, 122, 3, 3);
    render(S.img, t, { 1: { R: Wd, b: 4, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box', hi: 0 }, 3: { R: Wd, b: 2, mode: 'box' } });
    for (let i = x + 20; i < x + 130; i += 28) caskEnd(S, i, 252, 0, 1); }
  for (const x of [110, 436]) { const sk = new Shape(W, H); sk.poly([[x + 2, 262], [x + 10, 249], [x + 30, 247], [x + 44, 255], [x + 48, 262]], 1); render(S.img, sk, { 1: { R: CP, b: 2, mode: 'ball' } }); S.px(x + 14, 255, idx(CP, 4)); }
  // lamps: three, hung on chains, each throwing a warm pool, bands only
  for (const [x, ly] of [[150, 126], [350, 126], [548, 126]]) { chain(S, x, 74, ly); const l = new Shape(W, H); l.poly([[x - 9, 126], [x + 9, 126], [x + 6, 144], [x - 6, 144]], 1); l.rect(x - 11, 123, 22, 3, 2); l.rect(x - 2, 144, 4, 5, 2); render(S.img, l, { 1: { R: I, b: 2, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'box' } });
    for (let y = 128; y < 142; y++) for (let xx = x - 5; xx < x + 6; xx++) S.px(xx, y, idx(E.flame, 3 + ((xx + y) % 5 === 0 ? 1 : 0) - (Math.abs(xx - x) > 3 ? 1 : 0))); const f = new Img(24, 34); flame(f, 12, 34, 14); S.img.blit(f, x - 12, 134 - 34);
    pool(S, x, 160, 124, 140, 4, { under: true }); }
  return finish(S, 2);
}

// ============================================================ 4. the cooper's loft
export function loft() {
  const S = new Scene(7);
  bricks(S, 0, 0, W, H, Ea, 1, { bw: 20, bh: 9, seed: 8, vary: 0.7 });
  // three tiers of racked casks, each tier on a pair of rails, posts between the bays
  const tiers = [[96, 26], [180, 26], [264, 26]];
  for (let t = 0; t < 3; t++) { const yb = 120 + t * 82, r = 17;
    for (let x = 0; x < W; x += 80) { /* post gap */ }
    for (let c = 0, x = 24 + t * 9; x < W - 20; c++) { const rr = 12 + Math.floor(hash(c, t, 7) * 7); if (hash(c, t, 3) < 0.16) { x += 30; continue; } caskEnd(S, x, yb - rr - 3, rr, 1 + t, { seed: c + t * 9 }); x += rr * 2 + 5 + Math.floor(hash(c, t, 4) * 8); }
    for (let y = yb; y < yb + 7; y++) for (let x = 0; x < W; x++) S.px(x, y, idx(Wd, y === yb ? 5 : y < yb + 3 ? 4 : y < yb + 5 ? 3 : 1)); }
  for (let x = 66; x < W; x += 142) for (let y = 28; y < 296; y++) { S.px(x, y, idx(Wd, 2)); S.px(x + 1, y, idx(Wd, 4 - (y % 31 === 0 ? 2 : 0))); S.px(x + 2, y, idx(Wd, 4)); S.px(x + 3, y, idx(Wd, 5)); S.px(x + 4, y, idx(Wd, 3)); S.px(x + 5, y, idx(Wd, 1)); }
  for (let x = 66; x < W; x += 142) for (const y of [120, 202, 284]) { const b = new Shape(W, H); b.poly([[x - 4, y + 4], [x, y + 4], [x, y + 12], [x - 7, y + 12]], 1); render(S.img, b, { 1: { R: Wd, b: 3, mode: 'box' } }); }
  // the roof gallery: a rail, a ladder, rope and a block
  for (let y = 0; y < 30; y++) for (let x = 0; x < W; x++) S.px(x, y, idx(Wd, y < 3 ? 5 : y < 6 ? 4 : y < 16 ? 3 : y < 24 ? 2 : 1));
  for (let x = 0; x < W; x += 36) for (let y = 3; y < 6; y++) S.px(x + 10, y, idx(Wd, 2));
  const lx = 300; for (let y = 36; y < 300; y++) { S.px(lx, y, idx(Wd, 4)); S.px(lx + 1, y, idx(Wd, 5)); S.px(lx + 26, y, idx(Wd, 3)); S.px(lx + 27, y, idx(Wd, 5)); }
  for (let y = 44; y < 296; y += 16) for (let x = lx + 2; x < lx + 26; x++) S.px(x, y, idx(Wd, x < lx + 4 ? 3 : 4 + (x > lx + 22 ? 1 : 0))), S.px(x, y + 1, idx(Wd, 2));
  darken(S, 0, 0, W, 6, 1);
  flags(S, 296, H, Ea, 2, { seed: 9, bw: 44, bh: 12 });
  for (let x = 0; x < W; x++) { S.px(x, 296, idx(Hh, 4)); S.px(x, 297, idx(Hh, 2)); }
  // a cooper's lantern on a pole before the racks, a barrel half-built, loose hoops stacked and shavings
  const hoopStack = (x, y) => { for (let k = 0; k < 4; k++) { const r = new Shape(W, H); r.ring(x, y - k * 6, 13, 16, 1); render(S.img, r, { 1: { R: I, b: 3, mode: 'ball' } }); } };
  hoopStack(560, 294); hoopStack(52, 294);
  for (let x = 100; x < 280; x += 3) if (hash(x, 2, 3) < 0.35) { const y = 296 + Math.floor(hash(x, 5, 3) * 40); S.px(x, y, idx(Wd, 4)); S.px(x + 1, y, idx(Wd, 5)); S.px(x + 2, y - 1, idx(Wd, 4)); }
  cresset(S, 196, 100, { h: 16 }); pool(S, 196, 130, 150, 130, 4, { under: true }); cresset(S, 520, 172, { h: 16 }); pool(S, 520, 190, 90, 80, 3, { under: true });
  return finish(S, 2);
}

// ============================================================ 5. the stair down
export function stair() {
  const S = new Scene(9);
  bricks(S, 0, 0, W, H, Ea, 2, { bw: 16, bh: 8, seed: 11, vary: 1.1 });
  // the passage: a barrel vault falling with the stair, ribs repeating along it; the dark at its foot
  const slope = (x) => 96 + x * 0.34;                                        // the ceiling line, running down to the right
  for (let x = 0; x < W; x++) { const yc = Math.round(slope(x)); for (let y = 0; y < yc; y++) S.px(x, y, idx(Ea, 1 + (y > yc - 8 ? -1 : 0))); for (let j = 0; j < 4; j++) S.px(x, yc + j, idx(Hh, 4 - j)); }
  for (let x = 40; x < W; x += 88) { for (let j = 0; j < 14; j++) { const yc = Math.round(slope(x + j)) ; for (let y = yc + 4; y < yc + 4 + 10; y++) S.px(x + j, y, idx(Hh, 3 + (j > 9 ? 1 : j < 3 ? -1 : 0))); } }
  // the way on: a black arch where the stair goes, a faint blue
  archHole(S, 590, 250, 40, 300, (x, y) => idx(Sk, 0 + (y < 230 ? 0 : 1)), { rise: 46 });
  archRing(S, 590, 250, 40, 11, Hh, 3, { rise: 46, n: 9 }); pool(S, 590, 285, 60, 36, 2);
  // the stair itself: treads and risers falling right, each tread lit on top, a dark under the flight
  const stepW = 34, stepH = 12;
  for (let k = 0; k < 18; k++) { const x0 = k * stepW - 12, y0 = 150 + k * stepH + 24; if (x0 > W) break;
    for (let y = y0; y < y0 + stepH; y++) for (let x = Math.max(0, x0); x < Math.min(W, x0 + stepW); x++) { const dy = y - y0, top = dy === 0, riser = dy > 1; S.px(x, y, idx(Hh, top ? 6 : dy < 3 ? 5 : x === x0 ? 2 : riser ? 3 - (dy > 8 ? 1 : 0) : 4)); }
    for (let y = y0 + stepH; y < Math.min(H, y0 + stepH * 3 + 60); y++) for (let x = Math.max(0, x0); x < Math.min(W, x0 + stepW); x++) if (!(S.get(x, y) !== 0 && false)) S.px(x, y, idx(Ea, ((y - y0 - stepH) < 6 ? 1 : 0) + ((y - 3) % 8 === 7 || (x + Math.floor((y - 3) / 8) * 7) % 16 === 15 ? -1 : 1) )); }
  for (let k = 0; k < 18; k++) { const x0 = k * stepW - 12, y0 = 150 + k * stepH + 24; for (let x = Math.max(0, x0); x < Math.min(W, x0 + stepW); x++) { if (hash(k, x >> 2, 4) < 0.1) S.px(x, y0, idx(Hh, 4)); } }
  for (const px of [168, 430]) { const yt = Math.round(150 + (px + 12) * 0.353 + 24 + 40); column(S, px, yt, H, 34, Hh, 2, { cap: 10, base: 0, rings: 0 }); }
  // handrail of iron, standing posts
  for (let x = 0; x < W; x += 2) { const y = Math.round(116 + x * 0.353) ; S.px(x, y, idx(I, 5)); S.px(x, y + 1, idx(I, 3)); S.px(x + 1, y + 1, idx(I, 2)); }
  for (let x = 20; x < W; x += 85) for (let y = Math.round(116 + x * 0.353); y < Math.round(176 + x * 0.353); y++) { S.px(x, y, idx(I, 3)); S.px(x + 1, y, idx(I, 2)); }
  // torches on the wall above the rail
  for (const x of [130, 330, 500]) { const y = Math.round(70 + x * 0.25); cresset(S, x, y, { h: 16 }); pool(S, x, y + 50, 130, 120, 4, { under: true }); }
  for (const x of [120, 300]) { const y = 6; root(S, x, 0, 30 + x % 17, x); root(S, x + 14, 0, 20, x + 3, 1); }
  return finish(S, 2);
}

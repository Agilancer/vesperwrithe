// The Foundry's parallax, part C (the roster is at the top of `_parallax_a.mjs`): the sand store, the core-drying ovens, the charging stage; the smoke over
// the works (far silhouette) and the bell kilns (mid silhouette).
import * as P from './_parallax_kit.mjs';
const { K, W, room, floorBand, doorway, silStrip, TIER, silFoot, MS, LIT, ell, at, cl, hash, hx, pn, pf, Dp, St, Hl, FB, FG, TB, ML, LO, SA, BZ, IR, OK, Sk, Rg } = P;

// ---- 9 the sand store: a coarse sand-lime render over old brick, flaking ------------------------------------------------------------------------------------------------
// the render the colour of the sand it keeps, fallen away in patches to the toasted brick under it; the loft over on a beam and corbels, its joist ends; below, three bins
// of unequal width walled with stacked planks, each heaped with its own stuff (new sand, loam, old burnt sand), a shovel stood in one, the riddle leant on a
// post, the arched way out to the yard
const sandStore = room(208, (c, H) => { const yf = H - 6, ly = 54;
  c.layer(0.4, (B) => {
    for (let y = 0; y < yf; y++) for (let x = 0; x < W; x++) { const f = pn(x, y, 32, 24, 7) * 0.6 + pn(x, y, 8, 8, 8) * 0.4, off = y > yf - 22 - Math.round(pn(x, 0, 48, 1, 7) * 10); let t;
      if (off) { const sx = Math.floor(x / 8 + pn(x, y, 32, 16, 2) * 2), sy = Math.floor((y + hx(sx, 0, 4) * 5) / 6), e = hx(sx * 7 + sy, sy, 9); t = 2.2 + (e - 0.5); if ((y + Math.floor(hx(sx, 1, 4) * 5)) % 6 === 0) t = 0.8; B.px(x, y, at(TB, t)); continue; }
      t = 3.1 + (pf(x, y, 12) - 0.5) * 0.8 + (y > yf - 30 ? -0.6 : 0); B.px(x, y, at(SA, t - 0.6)); }
    // the loft: its beam on stone corbels, the joist ends over it, the boards of its floor seen edge on, a sack slumped at its lip
    K.beam(B, 0, ly, W, ly + 9, { b: 2.2, seed: 3 }); for (let x = 7; x < W; x += 0) { K.block(B, x, ly - 6, x + 6, ly, OK, 2.4, { lt: 1.2 }); x += 18 + Math.floor(hx(x, 0, 5) * 3) * 2; }
    for (const x of [62, 230, 418]) { K.block(B, x, ly + 9, x + 12, ly + 13, St, 3, { lt: 1 }); K.block(B, x + 2, ly + 13, x + 10, ly + 17, St, 2.6); }
    for (let x = 0; x < W; x++) for (let y = ly - 9; y < ly - 6; y++) B.px(x, y, at(OK, y === ly - 9 ? 3.4 : 2));
    // the way out: an arched opening in the render, dark beyond
    K.hole(B, 470, 110, 22, yf, (x, y) => at(Dp, y > yf - 10 ? 1 : 0)); K.archRing(B, 470, 110, 22, 7, { b: 2.8 });
    // the one landmark on the long render, off the corbels' beat: a small barred light in stone dressings, its sill weeping a stain down the render
    { const wx = 337, wy = 86, ww = 16, wh = 22;
      for (let x = wx; x < wx + ww + 3; x++) { const n = hash(x >> 1, 3, 11) > 0.45 ? 3 + Math.floor(hash(x >> 1, 4, 11) * 9) : 0; for (let y = wy + wh + 4; y < wy + wh + 4 + n; y++) B.px(x, y, at(SA, (y - wy - wh - 4) / n < 0.6 ? 1 : 1.6)); }
      for (let y = wy; y < wy + wh; y++) for (let x = wx; x < wx + ww; x++) B.px(x, y, at(Dp, y < wy + 4 ? 0 : 1));
      for (const bx of [wx + 4, wx + 8, wx + 12]) for (let y = wy; y < wy + wh; y++) { B.px(bx - 1, y, at(IR, 1.6)); B.px(bx, y, at(IR, y < wy + 2 ? 1.8 : 2.6)); }
      K.block(B, wx - 3, wy, wx, wy + wh, St, 2.4); K.block(B, wx + ww, wy, wx + ww + 3, wy + wh, St, 3.2);
      K.block(B, wx - 4, wy - 5, wx + ww + 4, wy, St, 2.8, { lt: 1 }); K.block(B, wx - 5, wy + wh, wx + ww + 5, wy + wh + 4, St, 3, { lt: 1.2 }); } });
  c.layer(0.16, (B) => {
    // the bins: each heap behind a low front of planks between two posts (unlike widths, unlike heights), a shovel stood in the first
    const bins = [[8, 124, SA, 52, 22], [134, 296, LO, 44, 26], [306, 426, ML, 34, 18]];
    for (const [x0, x1, R, h, fh] of bins) K.sandHeap(B, (x0 + x1) / 2 + 4, yf - 4, x1 - x0 + 6, h, { R, b: R === SA ? 2.4 : 3, seed: x0, pow: 1.4 });
    K.post(B, 76, yf - 92, 79, yf - 30, { b: 2.6 }); K.block(B, 73, yf - 96, 82, yf - 92, OK, 2.8); K.block(B, 73, yf - 34, 83, yf - 24, IR, 2.4, { lt: 1.4 });
    for (const [x0, x1, R, h, fh] of bins) { for (let y = yf - fh; y < yf; y += 6) K.beam(B, x0, y, x1, y + 6, { b: 2.4 + (hash(y, x0, 2) - 0.5) * 0.5, seed: y + x0, checks: false }); for (const px of [x0 - 2, x1 - 4]) K.post(B, px, yf - fh - 6, px + 6, yf, { b: 2.2, seed: px }); }
    // the riddle (a round sieve: a rim seen nearly edge on, its mesh dark) leant on the last bin wall
    for (let y = -14; y <= 14; y++) for (let x = -5; x <= 5; x++) { const d = (x / 5) ** 2 + (y / 14) ** 2; if (d > 1) continue; B.px(440 + x + Math.round(y * 0.25), yf - 15 + y, d > 0.62 ? at(OK, x > 0 ? 3.4 : 2.2) : at(IR, (x + y) & 1 ? 1.2 : 0.6)); } });
  floorBand(c.T, yf, H, { R: SA, b: 1.8, seed: 22 });
});

// ---- 10 the core-drying ovens: riveted iron plate over firebrick -----------------------------------------------------------------------------------------
// the upper wall clad in iron plates of unequal widths (rivet rows at their laps, rust run from the lower edge of each); a long oven with two doors on its
// rail (one rolled aside, a bogie of cores half run in), a short oven shut, their flues up through the plates; the rails in the floor
const coreOvens = room(224, (c, H) => { const yf = H - 6;
  // the oven house's back wall: a frame of cast-iron stanchions at unequal bays, girts across at each bay's own heights, the iron plates riveted
  // between (their seams at their own pitch), wind bracing (tie rods crossed, a turnbuckle) in two bays, a louvred vent high in one; over the wall plate
  // the roof's underside (purlins, the rafters' feet) in the dark; a firebrick dado along the foot
  c.layer(0.44, (B) => { const st = [30, 118, 214, 352, 458], top = 34, base = yf - 24, bays = st.map((x, i) => [x, i + 1 < st.length ? st[i + 1] : st[0] + W]);
    for (let y = 0; y < top; y++) for (let x = 0; x < W; x++) B.px(x, y, at(Dp, 1 + (pf(x, y, 31) - 0.5) * 0.6));
    for (const py of [8, 20]) K.beam(B, 0, py, W, py + 5, { b: 1.9, seed: py, checks: false }); for (let x = 5; x < W; x += 0) { K.block(B, x, 25, x + 4, top - 6, K.OK, 1.8, { lt: 0.8 }); x += 26 + Math.floor(hx(x, 0, 6) * 3) * 4; }
    K.beam(B, 0, top - 6, W, top, { b: 2.3, seed: 5 });
    bays.forEach(([x0, x1], i) => { const g = [top + 30 + (i % 3) * 6, top + 70 + ((i * 7) % 4) * 5]; const seam = 30 + (i * 11) % 14;
      for (let y = top; y < base; y++) for (let x = x0; x < x1; x++) { const lx = x - x0; let t = 1.8 + (hx(x0, Math.floor(y / 40), 3) - 0.5) * 0.4 + (pf(x, y, 4) - 0.5) * 0.4;
        if (lx % seam === 0) t = 0.9; else if (lx % seam === 1) t += 0.7; if ((lx % seam === 3) && (y % 7 === 0)) t = 2.9; B.px(x, y, at(IR, t)); }
      for (const gy of g) { for (let x = x0; x < x1; x++) { B.px(x, gy, at(IR, 3)); B.px(x, gy + 1, at(IR, 2.2)); B.px(x, gy + 2, at(IR, 2.2)); B.px(x, gy + 3, at(IR, 0.8)); if ((x - x0) % 6 === 3) B.px(x, gy + 1, at(IR, 3.6)); } }
      if (i === 1 || i === 3) { const ya = g[0] + 4, yb2 = g[1], xa = x0 + 10, xb = x1 - 10; for (const [p0, p1] of [[[xa, ya], [xb, yb2]], [[xb, ya], [xa, yb2]]]) { B.seg(p0[0], p0[1] + 2, p1[0], p1[1] + 2, 1, at(IR, 0.6)); B.seg(p0[0], p0[1], p1[0], p1[1], 2, at(IR, 3.4)); } const mx = (xa + xb) / 2, my = (ya + yb2) / 2; K.block(B, mx - 3, my - 2, mx + 4, my + 2, IR, 2.6, { lt: 1.4 }); }
      if (i === 2) K.vent(B, Math.round((x0 + x1) / 2), g[0] + 8, 34, 26, { night: Sk[3] }); });
    for (const x of st) { const w = 9; for (let y = top - 6; y < base; y++) for (let k = 0; k < w; k++) { const xx = (x - 4 + k + W) % W; B.px(xx, y, at(IR, k === 0 ? 1 : k === 1 || k === w - 2 ? 3.4 : k === w - 1 ? 1.2 : k === 4 ? 2.6 : 2)); }
      K.block(B, x - 6, top - 8, x + 7, top - 5, IR, 2.8); K.block(B, x - 6, base - 4, x + 7, base, IR, 2.2); }
    for (let x2 = 0; x2 < W; x2++) for (let y = base; y < yf; y++) B.px(x2, y, at(FB, 2 + (y === base ? 1 : 0) + ((y - base) % 6 === 5 ? -0.8 : 0))); });
  c.layer(0.12, (B) => {
    K.coreOven(B, 14, 318, yf, { h: 74, seed: 91, doors: [[54, 52, 56, false], [176, 56, 60, true]], flue: 120 });
    K.coreOven(B, 366, 470, yf, { h: 54, seed: 97, b: 2.1, doors: [[394, 44, 44, false]], flue: 440 });
    for (let x = 0; x < W; x++) { B.px(x, yf - 1, at(IR, 2.8)); B.px(x, yf - 4, at(IR, 2.6)); }
    K.bogie(B, 206, yf, { w: 46, cores: [[-10, 24], [12, 30]] }); });
  floorBand(c.T, yf, H, { R: FB, b: 1.7, seed: 26 });
});

// ---- 11 the charging stage: smoke-greyed firebrick, buckstays and ties ------------------------------------------------------------------------------------
// the furnace's upper wall (its brick greyed by smoke) braced by iron buckstays with tie rods across; two charging doors of unequal size; the timber stage on
// trestles under them, its deck at their sills, a crib of pigs and a barrow of scrap on it, the stair up from the floor; under the stage the dark; at the
// right a cold ladle on its stand
const chargingStage = room(240, (c, H) => { const yf = H - 6, dk = yf - 96;
  c.layer(0.42, (B) => { K.firebrick(B, 0, 0, W, yf, { b: 2.4, seed: 51, ref: yf, grey: () => 0.8, ch: 7, lens: [12, 14, 16], soot: (x, y) => cl(1 - y / 90, 0, 1) * 0.5 });
    for (const x of [36, 212, 342]) K.buckstay(B, x, 0, yf - 4, { b: 2 }); for (const y of [22, 134]) for (let x = 0; x < W; x++) { B.px(x, y, at(IR, 2.6)); B.px(x, y + 1, at(IR, 1)); } for (const x of [36, 212, 342]) for (const y of [22, 134]) K.bolt(B, x + 1, y - 1); });
  c.layer(0.14, (B) => {
    // the charging doors at the deck: each in its iron frame, counterweighted on a chain over a pulley
    for (const [x, w, h] of [[78, 44, 40], [246, 34, 30]]) { K.ironDoor(B, x, dk - h - 2, w, h, { soot: true, sootH: 20, b: 1.9 }); K.pulley(B, x + w / 2, dk - h - 26, 5, { b: 2.4 }); K.chainV(B, x + w / 2 + 5, dk - h - 26, dk - h - 10); K.weight(B, x + w + 12, dk - h - 14, 8, 16, {}); K.chainV(B, x + w + 12, dk - h - 26, dk - h - 14); }
    // the stage: deck beam and boards, posts at unequal spacing, braces each its own way, the dark under it
    for (let y = dk + 8; y < yf; y++) for (let x = 0; x < 330; x++) if (B.get(x, y) >>> 24) B.px(x, y, at(Dp, 0.6 + (y > yf - 14 ? 0.6 : 0)));
    K.beam(B, 0, dk, 330, dk + 8, { b: 2.6, seed: 2 }); for (let x = 0; x < 330; x += 9) B.px(x, dk + 1, at(OK, 1.6));
    for (const x of [22, 124, 214, 320]) K.post(B, x, dk + 8, x + 8, yf, { b: 2.2, seed: x }); K.strut(B, 30, dk + 60, 70, dk + 8, 5, {}); K.strut(B, 214, dk + 50, 170, dk + 8, 5, {}); K.strut(B, 222, dk + 40, 260, dk + 8, 5, {});
    K.pigCrib(B, 140, dk, 2, 3, { seed: 3 });
    // a barrow of scrap on the deck: its box, the wheel, the handles; sherds heaped in it
    K.block(B, 184, dk - 16, 226, dk - 5, OK, 2.4); K.pulley(B, 184, dk - 5, 5, { b: 2.4 }); K.rod(B, 226, dk - 12, 246, dk - 2, { w: 2, b: 2.6 }); for (let k = 0; k < 8; k++) { const x = 188 + k * 5, y = dk - 18 - Math.round(hash(k, 1, 3) * 4); K.block(B, x, y, x + 6, y + 3, BZ, 2 + hash(k, 2, 3), { lt: 1 }); }
    // the stair from the floor up to the deck at its right end (stringer and treads)
    for (let k = 0; k < 12; k++) K.block(B, 396 - k * 6, yf - 8 - k * 8, 410 - k * 6, yf - 5 - k * 8, OK, 2.6); K.strut(B, 412, yf, 332, dk + 4, 4, { b: 2.2 });
    // the ladle on its stand: a cold crucible ladle (no bronze in it) on an iron trestle
    K.ladle(B, 462, yf - 26, { w: 30, h: 26, empty: true }); for (const s of [-1, 1]) K.rod(B, 462 + s * 6, yf - 26, 462 + s * 20, yf, { w: 2, b: 2.2 }); K.beam(B, 444, yf - 26, 480, yf - 22, { R: IR, b: 2.2, checks: false }); });
  floorBand(c.T, yf, H, { R: FB, b: 1.8, seed: 31 });
});

// ---- silhouettes -----------------------------------------------------------------------------------------------------------------------------------------
// (mid, the farthest of the mid ones) the smoke over the works: three columns of unlike weight rising from far stacks and leaning left on the one wind, a low smoke bank over the roofs
const SMK = [St[1], St[2], St[3], St[4], St[5]];
const silSmoke = silStrip(240, (B, H) => { const yf = H - 12;
  // a column: from the stack's mouth it rises, widening, and the wind bends it over to the left; its edge broken into soft lobes (never a row of balls)
  const column = (x0, y0, w0, w1, rise, lean, sd) => { for (let k = 0; k <= 160; k++) { const t = k / 160, cy = y0 - rise * Math.sqrt(t) * (0.4 + 0.6 * t), cxx = x0 - lean * t * t, lob = pn(k * 4, 0, 32, 1, sd) * 0.6 + pn(k * 6, 0, 16, 1, sd + 1) * 0.4,
      r = (w0 + (w1 - w0) * Math.sqrt(t)) * (0.8 + lob * 0.4) * (t > 0.86 ? 1 - (t - 0.86) * 3.2 : 1); ell(B, cxx, cy, r, r * 0.86, MS); }
    // the column's end breaks into two loose clots drifting on ahead of it
    for (let i = 1; i <= 2; i++) { const r = w1 * (0.55 - i * 0.14); ell(B, x0 - lean - r * (1.6 + i * 1.7), y0 - rise - (pn(i, 0, 4, 1, sd) - 0.3) * r, r, r * 0.8, MS); } };
  for (const [x, h, w] of [[96, 40, 12], [318, 30, 10], [446, 20, 7]]) { B.poly([[x - w / 2 - 2, yf + 2], [x - w / 2, yf - h], [x + w / 2, yf - h], [x + w / 2 + 2, yf + 2]], MS); B.rect(x - w / 2 - 1, yf - h - 3, w + 2, 3, MS); }
  for (let x = 0; x < W; x++) { const top = yf - 4 - Math.round(pn(x, 0, 64, 1, 4) * 8 + pn(x, 0, 16, 1, 5) * 3); for (let y = top; y < H; y++) B.px(x, y, MS); }
  B.poly([[150, yf - 4], [196, yf - 22], [250, yf - 4]], MS); B.rect(186, yf - 30, 18, 10, MS);
}, { pal: P.TIERS.far2, thicken: false, rim2: true, post: (T, H) => { const yf = H - 12, pal = P.TIERS.far2;
  // three columns of unlike weight, each its own shape: the great one climbs high and bends late, the middle one leans early, the small one is torn at once
  P.plumeSil(T, 96, yf - 44, { len: 236, rise: 128, w: 12, w1: 64, bend: 2.6, tear: 0.5, lobe: 1.2, seed: 3 }, pal);
  P.plumeSil(T, 318, yf - 34, { len: 168, rise: 84, w: 9, w1: 42, bend: 1.7, tear: 0.55, lobe: 0.9, seed: 5 }, pal);
  P.plumeSil(T, 446, yf - 24, { len: 104, rise: 46, w: 6, w1: 24, bend: 1.3, tear: 0.35, lobe: 1.5, seed: 8 }, pal); } });

// (mid) the bell kilns: two firebrick kilns shaped like bells (the bgobj design), unlike in size, one smoking; the drying shed between, its open front on
// posts; a stack of faggots for the firing; the yard wall
const silKiln = silStrip(208, (B, H) => { const yf = H - 8;
  K.kiln(B, 120, yf, 116, { seed: 4 }); K.kiln(B, 386, yf, 78, { seed: 7, wf: 0.95 });
  B.rect(196, yf - 52, 128, 52, Dp[0]); B.poly([[188, yf - 52], [260, yf - 74], [332, yf - 52]], MS); for (const x of [200, 252, 318]) B.rect(x, yf - 52, 5, 52, MS); B.rect(196, yf - 54, 136, 4, MS);
  // the wood store: faggots stacked square between two stakes under a lean-to roof on posts, the courses of bundles showing as dark lines
  for (const x of [442, 502]) B.rect(x, yf - 46, 4, 46, MS); B.poly([[436, yf - 48], [512, yf - 38], [512, yf - 34], [436, yf - 44]], MS);
  for (let x = 446; x < 502; x++) { const top = yf - 28 + Math.round(2 * Math.abs(Math.sin(x / 3.2))); B.rect(x, top, 1, yf - top, MS); }
  for (const [y, a, b] of [[yf - 19, 448, 476], [yf - 19, 480, 500], [yf - 10, 447, 468], [yf - 10, 472, 501]]) B.rect(a, y, b - a, 1, Dp[0]);
  silFoot(B, H, 10, { seed: 5 });
}, { pal: P.TIERS.mid2, rim2: true, post: (T, H) => P.plumeSil(T, 120, H - 8 - 132, { len: 150, rise: 30, w: 9, w1: 34, bend: 1.6, tear: 0.5, lobe: 1.1, seed: 6 }, P.TIERS.mid2) });

export const ITEMS = [
  { k: 'par_sand_store', title: 'The sand store: sand-lime render flaking off old brick, the loft on its beam and corbels, three bins of new sand, loam and burnt sand behind plank walls, a shovel, the riddle, the arch out', paint: sandStore },
  { k: 'par_core_ovens', title: 'The core-drying ovens: a back wall of cast-iron stanchions at unequal bays, girts, riveted plates, wind bracing and a louvred vent under the roof purlins, a firebrick dado, a long oven with a door rolled aside and a bogie of cores run half in, a short oven shut, flues, the floor rails', paint: coreOvens },
  { k: 'par_charging_stage', title: 'The charging stage: smoke-greyed firebrick in buckstays and ties, two counterweighted charging doors, the timber stage on trestles with pigs and a barrow of scrap, the stair, a cold ladle on its stand', paint: chargingStage },
  { k: 'par_sil_smoke', title: 'Silhouette (mid): three smoke columns of unlike weight leaning left on the wind from far stacks, a smoke bank over the roofs', paint: silSmoke },
  { k: 'par_sil_kiln', title: 'Silhouette (mid): two bell-shaped firebrick kilns unlike in size, one smoking, the open drying shed between, a stack of faggots', paint: silKiln },
];

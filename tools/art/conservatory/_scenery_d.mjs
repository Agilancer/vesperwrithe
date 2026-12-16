// Thorn Conservatory, FLOOR scenery part d: the yard's gear (a hose reel, a two-wheeled tip barrow, a cold frame on brick, spare glazed
// lights), what fell (a length of the house's own white column, glass by it) and the stove-house's chemistry (a syringe in its pail, a carboy
// of wash, the lead dipping tank with the castle's bell cast on it). Roster in _scenery_a.mjs.
import { mk, item, idx, H, lerp, on, stroke, ribbon, blade, beam, post, rod, strap, rivet, flake, loam, bricks, cane, briarLeaf, wheel, pane,
  GN, DK, RU, RB, FB, DT, EA, BK, WD, I, SO, DL, ZN, WP, BZ, ST, GR, FS, DP, MS, GS, LD, RUB, CORK, WT, MO, GL, LF } from './_scenery_kit.mjs';

const LX = 0.6, LY = -0.8;
const litAt = (x, y, cx, cy, r) => ((x + 0.5 - cx) * LX + (y + 0.5 - cy) * LY) / r;

// ---------------------------------------------------------------- hose reel
const hoseReel = () => mk(44, 40, (img) => {
  const yb = 39, cx = 16, cy = 27.5, r = 12;
  // the U handle and the leg, behind the wheel: the handle's two bars, side-on, are one bar rising to the left, its wooden grip end-on at
  // the top (36 up); the leg props the reel level, an iron shoe at its foot
  rod(img, cx, cy, 6, 5, I, 2, 2); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(3 + i, 2 + j, idx(WD, 3 + (j === 0 ? 1 : j === 2 ? -1 : 0) + (i === 3 ? 1 : i === 0 ? -1 : 0)));
  rod(img, cx - 1, cy, 6, yb - 1, I, 2, 2); strap(img, 3, yb - 1, 7, 2, I, 2);
  // the hose wound on the drum, its coils seen as rings between the spokes, each lit on its upper right
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r - 1.2 || d < 3.2) continue;
    const f = ((d - 3.2) / 2.6) % 1, l = litAt(x, y, cx, cy, r); img.px(x, y, idx(RUB, f < 0.22 ? 1 : f < 0.6 && l > -0.25 ? 4 : 3)); }
  wheel(img, cx, cy, r, { n: 6, R: I, b: 1, rt: 1.4, rf: 1, hub: 2.8, TR: I, tb: 2, sw: 1, rot: 0.3 });
  // the hose run off the drum's foot and out along the floor to its brass branch-pipe
  ribbon(img, [[cx + 4, cy + 8.5], [cx + 8, yb - 1.4], [cx + 13, yb - 1.1], [cx + 18, yb - 2.2], [cx + 22, yb - 1.6]], 2.4, (t, u, lit) => idx(RUB, 3 + (lit > 0.2 ? 1 : lit < -0.3 ? -2 : 0)));
  ribbon(img, [[cx + 22, yb - 1.6], [cx + 26.5, yb - 2.6]], (t) => lerp(2.6, 1.2, t), (t, u, lit) => idx(BZ, 3 + (lit > 0.2 ? 1 : lit < -0.3 ? -1 : 0)));
  img.px(cx + 22, yb - 3, BZ[4]); img.px(cx + 22, yb - 2, BZ[3]); img.px(cx + 22, yb - 1, BZ[2]);
});

// ---------------------------------------------------------------- two-wheeled tip barrow
const tipBarrow = () => mk(68, 36, (img) => {
  const yb = 35;
  // the handles (a pair of shafts, side-on one) out to the left, worn pale where hands hold them; the leg under them with its iron shoe
  ribbon(img, [[19, 12], [9, 13.4], [1.5, 14.6]], 2.2, (t, u, lit) => idx(WD, (t > 0.7 ? 4 : 3) + (lit > 0.2 ? 0 : -1)));
  post(img, 20, 24, 2, yb - 25, WD, 2, { top: false, grain: false }); strap(img, 19, yb - 1, 4, 2, I, 2);
  // the body: a deal box, its sides flared, three boards with dark seams, a lit top rail, iron corner straps
  const T = 10, B = 25;
  for (let y = T; y <= B; y++) { const v = (y - T) / (B - T), xl = Math.round(lerp(15, 19, v)), xr = Math.round(lerp(60, 56, v)), r = (y - T - 2) % 5;
    for (let x = xl; x <= xr; x++) { let t = 2 + (y < T + 2 ? (y === T ? 2 : 1) : r === 0 ? 1 : r === 4 ? -1 : 0) + (x === xr ? 1 : x === xl ? -1 : 0); if (y === B) t -= 1; img.px(x, y, idx(DL, t)); } }
  for (const [x, sl] of [[16, 0.27], [56, -0.27]]) for (let y = T + 1; y <= B; y++) { const X = Math.round(x + (y - T) * sl); img.px(X, y, I[2]); img.px(X + 1, y, I[3]); }
  for (const [x, y] of [[17, 13], [17, 21], [55, 13], [54, 21]]) rivet(img, x, y, I, 2);
  // the load: loam heaped over the rail, briar prunings thrown on it (well up off the floor)
  loam(img, 18, T, 40, 6, { seed: 13, prof: (u) => Math.pow(Math.sin(Math.min(1, u * 1.05) * Math.PI), 0.55) });
  cane(img, [[24, T - 3], [31, T - 6], [40, T - 7], [46, T - 9]], 1.4, 1, { gap: 5, seed: 71, side: 1, thornTo: 0.9 });
  briarLeaf(img, 34, T - 7, -1.9, 0.8, { n: 3 });
  // the axle bracket and the near wheel over it: elm felloes, ash spokes, an iron tyre
  strap(img, 36, B, 5, 2, I, 2);
  wheel(img, 38, yb - 10.5, 11, { n: 10, R: WD, b: 2, rt: 1.4, rf: 2.2, hub: 3, TR: I, tb: 2 });
  // spilled loam under the tail
  loam(img, 49, yb + 1, 16, 2, { seed: 17, prof: (u) => Math.min(1, Math.sin(u * Math.PI) * 1.6) });
});

// ---------------------------------------------------------------- cold frame on brick
const coldFrame = () => mk(66, 36, (img) => {
  const yb = 35, X0 = 2, X1 = 59, LW = 19;
  bricks(img, X0, yb - 7, X1 - X0 + 1, 8, { ch: 4, bw: 9, R: FS, b: 1, seed: 21 });
  // the front board on the brick, lit along its top edge; the back board's top over the lights
  beam(img, X0, 22, X1 - X0 + 1, 6, DL, 2, { seed: 9, hi: 1 });
  beam(img, X0, 4, X1 - X0 + 1, 2, DL, 3, { seed: 4 });
  // what is growing on in the frame: small dark plants, each a few stalked leaves fanning from the soil
  const plants = (x0, x1, base, seed, R = DK, b = 2) => { for (let x = x0 + 1 + Math.floor(H(seed, 1, 5) * 3), k = 0; x < x1 - 1; k++, x += 4 + Math.floor(H(k, seed, 6) * 3)) { const h = 3 + Math.floor(H(k, seed, 7) * 3);
      for (const [dx, hh] of [[-1.6, h * 0.7], [0.3, h], [1.8, h * 0.75]]) blade(img, [[x, base], [x + dx * 0.4, base - hh * 0.5], [x + dx, base - hh]], 2.1, R, b, { shape: 'ovate', rib: false }); } };
  // a light: a deal frame (stiles 2 px, a thin top rail, a deep bottom rail), two glazing bars standing upright; the glass held dim, a
  // little brighter up the slope where it takes the sky, the plants dim through it, one sheen
  const light = (x0, top, bot, seed) => { const iy0 = top + 1, iy1 = bot - 2;
    plants(x0 + 2, x0 + LW - 2, iy1, seed, [LF[0], LF[1], LF[2], GR[1], GR[2]], 1);
    for (let y = iy0; y <= iy1; y++) for (let x = x0 + 2; x < x0 + LW - 2; x++) { if (img.a(x, y)) continue; const v = (y - iy0) / Math.max(1, iy1 - iy0); img.px(x, y, idx(GS, v < 0.35 ? 2 : 1)); }
    for (let k = 0; k < 5; k++) on(img, x0 + 9 + Math.floor(k * 0.6), iy0 + 1 + k, GS[k < 2 ? 4 : 3]);
    for (let y = top; y <= bot; y++) for (let i = 0; i < LW; i++) { const bar = i === 7 || i === 12, fr = i < 2 || i >= LW - 2 || y === top || y >= bot - 1 || bar; if (!fr) continue;
      img.px(x0 + i, y, idx(DL, 2 + (y === top ? 1 : 0) + (i >= LW - 2 && y > top ? 1 : 0) - (y === bot ? 1 : 0) - (i === 0 ? 1 : 0) - (bar && y > top && y < bot - 1 ? 1 : 0))); } };
  light(X0, 6, 21, 1);
  // the middle light propped open on a notched stick, its front edge lifted: under it the open frame, the plants seen plain
  const mx = X0 + LW; for (let y = 14; y < 22; y++) for (let x = mx; x < mx + LW; x++) img.px(x, y, y < 17 ? EA[0] : EA[1]);
  plants(mx, mx + LW, 21, 4, GN, 2);
  light(mx, 6, 13, 4);
  post(img, mx + 9, 14, 2, 8, WD, 2, { grain: false }); img.px(mx + 10, 16, WD[1]);
  // the right-hand light slid along past the frame's end, a dark slot of the open frame left beside the middle one
  const rx = X0 + 2 * LW + 3; for (let y = 6; y < 22; y++) for (let x = X0 + 2 * LW; x < rx; x++) img.px(x, y, y < 9 ? EA[0] : EA[1]);
  plants(X0 + 2 * LW - 1, rx + 1, 21, 9, GN, 2);
  light(rx, 6, 21, 7);
});

// ---------------------------------------------------------------- spare glazed lights
const glazingLights = () => mk(48, 50, (img) => {
  const yb = 49, X = 3, W = 18, T = 3;
  // the upright sash, white paint flaking: three panes one above another, the top one cracked, the middle one gone (a few teeth of glass
  // left in the putty), the bottom one green with algae
  const inner = yb - 2 - (T + 2), ph = Math.floor((inner - 2) / 3);
  for (let k = 0; k < 3; k++) { const y0 = T + 2 + k * (ph + 1);
    if (k === 1) { for (const [x, y, c] of [[X + 2, y0, GS[1]], [X + 3, y0, GS[1]], [X + 2, y0 + 1, GS[2]], [X + W - 3, y0 + ph - 1, GS[1]], [X + W - 4, y0 + ph - 1, GS[2]], [X + W - 3, y0 + ph - 2, GS[2]]]) img.px(x, y, c); continue; }
    pane(img, X + 2, y0, W - 4, ph, { b: 1, seed: k + 3, algae: k === 2 ? 0.8 : 0.3, crack: k === 0 ? [[2, 1], [5, 5], [6, 9], [9, 12]] : null }); if (k < 2) for (let i = 0; i < W - 4; i++) img.px(X + 2 + i, y0 + ph, WP[i > W - 7 ? 3 : 2]); }
  post(img, X, T, 2, yb - T + 1, WP, 2, { grain: false }); post(img, X + W - 2, T, 2, yb - T + 1, WP, 3, { grain: false });
  beam(img, X, T, W, 2, WP, 3, { end: false }); beam(img, X, yb - 2, W, 3, WP, 2, { end: false });
  flake(img, X, T, W, yb - T + 1, 0.2, 31);
  // the second sash leant on it: deal, unpainted, its foot out to the right, its top against the upright's stile; its panes dark with grime
  const T2 = 11, W2 = 15, sl = 0.42, x0 = (y) => Math.round(X + W - 4 + (y - T2) * sl);
  const ph2 = Math.floor((yb - 2 - (T2 + 2) - 2) / 3);
  for (let y = T2; y <= yb; y++) { const xa = x0(y); for (let i = 0; i < W2; i++) { const ry = y - T2, bar = ry >= 2 && ry < yb - 2 - T2 && (ry - 2) % (ph2 + 1) === ph2, fr = i < 2 || i >= W2 - 2 || ry < 2 || y > yb - 3 || bar;
      if (fr) img.px(xa + i, y, idx(DL, 2 + (ry === 0 || (bar && false) ? 1 : 0) + (i >= W2 - 2 ? 1 : 0) - (i === 0 ? 1 : 0) - (y === yb ? 1 : 0)));
      else { const k = Math.floor((ry - 2) / (ph2 + 1)), v = ((ry - 2) % (ph2 + 1)) / ph2; let t = v > 0.72 ? 2 : 1; if (i < 2 + Math.round((1 - v) * 3) && v > 0.6) t = 0; if (k === 2 && v > 0.5 && i < W2 - 4) { img.px(xa + i, y, GR[v > 0.8 ? 1 : 2]); continue; } img.px(xa + i, y, idx(GS, t - 1 + 1)); } } }
  for (let y = T2 + 3; y < T2 + 12; y++) { const xa = x0(y) + 9 + Math.floor((y - T2 - 3) * 0.5); on(img, xa, y, GS[3]); }
  // a putty tin at the upright's foot, lid off and leant on it, a putty knife laid across
  for (let y = yb - 5; y <= yb; y++) for (let x = 7; x < 14; x++) { const u = (x - 7) / 7; img.px(x, y, idx(ZN, (y === yb - 5 ? 5 : 3) + (u > 0.65 ? 1 : u < 0.2 ? -1 : 0) - (y === yb ? 1 : 0))); }
  for (let x = 8; x < 13; x++) img.px(x, yb - 5, x < 10 ? FB[1] : FB[2]);
  for (let y = yb - 6; y <= yb; y++) { img.px(5, y, ZN[y === yb - 6 ? 5 : 2]); img.px(6, y, ZN[3]); }
  for (const [x, y, c] of [[9, yb - 7, WD[3]], [10, yb - 7, WD[4]], [11, yb - 6, I[4]], [12, yb - 6, I[4]], [13, yb - 6, I[3]]]) img.px(x, y, c);
});

// ---------------------------------------------------------------- fallen glasshouse column
const fallenColumn = () => mk(72, 20, (img) => {
  const yb = 19, CY = 12.5;
  // the shaft, lying: hollow cast iron once painted white, its capital end held up by the capital, the broken end down on the floor
  const axis = (x) => lerp(yb - 3, CY, Math.max(0, Math.min(1, (x - 6) / 42))), hh = 3.5;
  const left = (y) => 6 + Math.floor(H(y, 7, 1) * 3) - (y % 3 === 0 ? 1 : 0);
  for (let x = 4; x <= 48; x++) { const ay = axis(x), top = Math.round(ay - hh); for (let y = top; y < top + 7; y++) { if (x < left(y)) continue; const r = y - top;
      img.px(x, y, idx(WP, [4, 3, 3, 2, 2, 1, 0][r])); } }
  // the fracture: a ragged rim of bare iron round the dark bore
  for (let y = Math.round(axis(6) - hh); y < Math.round(axis(6) - hh) + 7; y++) { const x = left(y), r = y - Math.round(axis(6) - hh); img.px(x, y, r > 1 && r < 5 ? DP[0] : I[r === 0 ? 3 : 2]); if (r > 1 && r < 5) img.px(x + 1, y, I[1]); else img.px(x + 1, y, RU[1]); }
  // the necking: two astragal rings standing proud, then the capital's bell with three cast water-leaves curling out at their tips,
  // and the square abacus at the end (it rests on the floor)
  for (const x of [45, 48]) for (let y = Math.round(CY - hh) - 1; y <= Math.round(CY + hh); y++) img.px(x, y, idx(WP, y === Math.round(CY - hh) - 1 ? 4 : y > CY + 2 ? 1 : 3));
  for (let x = 49; x <= 60; x++) { const u = (x - 49) / 11, h2 = 3.5 + Math.pow(u, 1.6) * 3.2; for (let y = Math.round(CY - h2); y <= Math.round(CY + h2); y++) { const v = (y + 0.5 - (CY - h2)) / (2 * h2);
      img.px(x, y, idx(WP, (v < 0.2 ? 3 : v < 0.5 ? 2 : v < 0.8 ? 1 : 0) + (x > 58 ? 1 : 0))); } }
  for (const [a, b2] of [[-1, 3], [0, 2], [1, 1]]) { const y0 = CY + a * 2.2, y1 = CY + a * 5.6;
    blade(img, [[50, y0], [55, y0 + a * 1.2], [59, y1], [61, y1 - (a < 0 ? -0.5 : 0.5)]], 3.4, WP, b2 + 1, { shape: 'lance', rib: -1 }); }
  for (let y = 6; y <= yb; y++) for (let x = 62; x <= 66; x++) img.px(x, y, idx(WP, 2 + (y === 6 ? 2 : y === yb ? -1 : 0) + (x === 66 ? 1 : x === 62 ? -1 : 0)));
  flake(img, 0, 0, 72, 20, 0.1, 41);
  // rust where it has lain in the wet: a tide line along its underside toward the broken end
  for (let x = 8; x < 34; x++) { const top = Math.round(axis(x) - hh); if (H(x >> 1, 3, 9) > 0.7) continue; img.px(x, top + 6, RU[1]); if (H(x >> 1, 4, 9) > 0.5) img.px(x, top + 5, RU[2]); }
  // dull glass broken by it on the floor, and a length of glazing bar
  for (const [x, w, y] of [[14, 5, yb], [22, 3, yb], [33, 6, yb], [41, 3, yb - 1]]) for (let i = 0; i < w; i++) img.px(x + i, y, i === w - 1 ? GS[3] : GS[1 + (i % 2)]);
  for (const [x, y] of [[27, yb - 1], [28, yb - 2], [29, yb - 2]]) img.px(x, y, GS[2]); img.px(28, yb - 1, GS[1]); img.px(29, yb - 1, GS[1]); img.px(30, yb - 1, GS[3]);
  for (let x = 52; x < 60; x++) { img.px(x, yb, I[x > 57 ? 3 : 2]); } img.px(60, yb, I[4]);
});

// ---------------------------------------------------------------- syringe in a pail
const syringePail = () => mk(28, 32, (img) => {
  const yb = 31, cx = 11, top = yb - 13;
  // the brass syringe leant in the pail: its barrel, a collar at the cap, the plunger rod out of it and the wooden T handle across
  rod(img, cx + 2, yb - 4, cx + 10, top - 9, BZ, 3, 3);
  for (const [x, y] of [[cx + 9, top - 8], [cx + 10, top - 8], [cx + 10, top - 9], [cx + 11, top - 9]]) img.px(x, y, BZ[5]);
  stroke(img, [[cx + 11, top - 10], [cx + 13, top - 15]], I[4]);
  ribbon(img, [[cx + 10.5, top - 16.5], [cx + 15.5, top - 14.5]], 2, (t, u, lit) => idx(WD, 3 + (lit > 0 ? 1 : -1)));
  // the galvanised pail: tapered, a rolled rim, two pressed ribs, its wire bail dropped over the side
  for (let y = top; y < yb; y++) { const v = (y - top) / (yb - 1 - top), hw = lerp(7, 5.5, v); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw);
      let t = 4 + (u < 0.15 ? -2 : u < 0.35 ? -1 : u < 0.62 ? 0 : 1); if (y === top + 4 || y === top + 9) t += 1; if (y === top + 5 || y === top + 10) t -= 1; if (y === yb - 1) t -= 1; img.px(x, y, idx(ZN, t)); } }
  for (let x = cx - 8; x < cx + 8; x++) { img.px(x, top, ZN[x > cx + 2 ? 6 : 5]); img.px(x, top + 1, ZN[3]); }
  stroke(img, [[cx + 7, top + 1], [cx + 9, top + 4], [cx + 9, top + 8], [cx + 7, top + 11]], I[3]);
  // the syringe's rose, taken off, on the rim at the left: a brass cup with its pierced face to us
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(cx - 8 + i, top - 3 + j, idx(BZ, 3 + (j === 0 ? 1 : 0) + (i === 3 ? 1 : i === 0 ? -1 : 0)));
  img.px(cx - 7, top - 2, BZ[1]); img.px(cx - 6, top - 2, BZ[1]); img.px(cx - 4, top - 2, BZ[2]); img.px(cx - 3, top - 2, BZ[2]);
  // water slopped on the floor at its foot, spreading to the right
  for (let x = cx + 5; x < cx + 14; x++) img.px(x, yb, x < cx + 11 ? WT[2] : WT[1]); for (let x = cx + 7; x < cx + 10; x++) img.px(x, yb - 1, WT[3]);
});

// ---------------------------------------------------------------- carboy and funnel
const carboy = () => mk(36, 30, (img) => {
  const yb = 29, cx = 14, cy = 17.5, rx = 11.2, ry = 10.6, LEVEL = 11, BASK = 16;
  // the carboy: a great round bottle of dark wash, its level flat; the glass above the wash dim, the back wall seen through it
  for (let y = Math.floor(cy - ry); y <= yb; y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, d = Math.hypot(dx, dy); if (d > 1) continue;
    const l = dx * LX + dy * LY; let c;
    if (y > LEVEL) c = idx(WT, 1 + (l > 0.45 && d > 0.7 ? 1 : 0) - (d > 0.85 && l < 0 ? 1 : 0)); else if (y === LEVEL) c = WT[3]; else c = idx(GS, (d > 0.86 ? 1 : 0) + (l > 0.5 && d > 0.75 ? 2 : 0));
    img.px(x, y, c); }
  // the moon on its shoulder: a thin line on the lit edge only
  for (const [x, y, c] of [[cx + 5, 8, MS[2]], [cx + 6, 8, MO[0]], [cx + 7, 9, MS[2]], [cx + 8, 10, MS[2]]]) on(img, x, y, c);
  // the neck, its lip, the cork
  for (let y = 3; y < 8; y++) for (let x = cx - 2; x <= cx + 2; x++) img.px(x, y, y === 4 ? GS[x > cx ? 4 : 3] : idx(GS, 1 + (x === cx + 1 ? 1 : 0) - (x === cx - 2 ? 1 : 0)));
  for (let y = 1; y < 4; y++) for (let x = cx - 1; x <= cx + 1; x++) img.px(x, y, idx(CORK, 3 + (y === 1 ? 1 : 0) + (x === cx + 1 ? 1 : x === cx - 1 ? -1 : 0)));
  // the cradle: woven willow round its lower part in 2 px plaits that change slant row by row, two iron hoops, rope handles
  for (let y = BASK; y <= yb; y++) for (let x = Math.floor(cx - rx - 1); x <= Math.ceil(cx + rx + 1); x++) { const dx = (x + 0.5 - cx) / (rx + 1), dy = (y + 0.5 - cy) / (ry + 0.6); if (Math.hypot(dx, dy) > 1 && y < yb - 2) continue; if (Math.abs(dx) > 0.98) continue;
    const band = (y - BASK) >> 1, cell = ((x + (band % 2) * 1) >> 1) + band, u = (dx + 1) / 2; let t = 2 + (cell % 2 ? 0 : -1) + (u > 0.68 ? 1 : u < 0.18 ? -1 : 0) + (y === BASK ? 1 : 0); if (y === yb) t -= 1; img.px(x, y, idx(RB, t)); }
  for (const y of [BASK + 2, yb - 3]) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) if (img.a(x, y)) img.px(x, y, I[(x - cx) / rx > 0.3 ? 3 : 2]);
  for (const s of [-1, 1]) { const x = s < 0 ? Math.floor(cx - rx - 2) : Math.ceil(cx + rx + 1); for (const [i, j] of [[0, 0], [0, 1], [s, 2]]) img.px(x + i, BASK + 1 + j, RB[s > 0 ? 3 : 2]); }
  // a zinc funnel lying on its side by it, its spout to the left
  for (let x = 28; x <= 34; x++) { const hw = lerp(1, 3.6, (x - 28) / 6); for (let y = Math.round(yb - 3.2 - hw); y <= Math.round(yb - 3.2 + hw); y++) { if (y > yb) continue; const v = (y - (yb - 3.2 - hw)) / (2 * hw); img.px(x, y, idx(ZN, 3 + (v < 0.3 ? 2 : v < 0.6 ? 0 : -1) + (x === 34 ? 1 : 0))); } }
  for (let x = 25; x < 28; x++) { img.px(x, yb - 3, ZN[4]); img.px(x, yb - 2, ZN[2]); }
});

// ---------------------------------------------------------------- lead dipping tank
// a shape in relief on cast lead: inside(x, y) -> bool; the edges toward the light lit, the edges away dark
function relief(img, x0, y0, x1, y1, inside, b = 3) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!inside(x, y)) continue; let t = b + 1;
    if (!inside(x, y - 1) || !inside(x + 1, y)) t = b + 2; else if (!inside(x, y + 1) || !inside(x - 1, y)) t = b - 1; img.px(x, y, idx(LD, t)); } }
const leadTank = () => mk(58, 36, (img) => {
  const yb = 35, X0 = 3, X1 = 54, T = 13, B = yb - 4;
  bricks(img, X0 - 1, yb - 3, X1 - X0 + 3, 4, { ch: 4, bw: 10, R: FS, b: 1, seed: 51 });
  // the dipper, standing in the water: its long ash handle up out of the open top, leant on the lip
  ribbon(img, [[40, T + 4], [44, T - 3], [50, 1.5]], 2, (t, u, lit) => idx(WD, (t > 0.8 ? 4 : 3) + (lit > 0.2 ? 0 : -1)));
  // the cistern: a thin rolled lip, the body, its ends; three cast panels in beaded borders
  for (let y = T - 1; y <= B; y++) for (let x = X0; x <= X1; x++) { let t = 3; if (y === T - 1) t = 5; else if (y === T) t = 4; else if (y === B) t = 2; if (x === X1) t += 1; else if (x === X0) t -= 1; img.px(x, y, idx(LD, t)); }
  // the water brim-full inside the lip (its still surface one row, a glint on the right), duckweed lying on it
  for (let x = X0 + 2; x <= X1 - 2; x++) img.px(x, T - 1, x > X1 - 13 && x < X1 - 4 ? GS[3] : WT[2]);
  for (const [x, w] of [[X0 + 6, 4], [X0 + 13, 2], [X0 + 31, 3]]) for (let i = 0; i < w; i++) img.px(x + i, T - 1, GR[i === w - 1 ? 4 : 3]);
  const panels = [[X0 + 3, 16], [X0 + 3 + 17, 14], [X0 + 3 + 33, 13]];
  for (const [px, pw] of panels) { const py = T + 3, pb = B - 3;
    for (let x = px; x < px + pw; x++) { img.px(x, py, LD[4]); img.px(x, pb, LD[1]); } for (let y = py; y <= pb; y++) { img.px(px, y, LD[1]); img.px(px + pw - 1, y, LD[4]); } img.px(px, py, LD[3]); img.px(px + pw - 1, pb, LD[3]); }
  // the middle panel bears the castle's bell, cast in relief: crown loop, shoulder, waist, flared lip; the side panels a raised lozenge each
  const [bxp, bw] = panels[1], bcx = bxp + bw / 2, by0 = T + 5, by1 = B - 5;
  relief(img, bxp + 1, by0, bxp + bw - 2, by1, (x, y) => { const v = (y - by0) / (by1 - by0); if (v < 0 || v > 1) return false; const hw = v < 0.12 ? 1.2 : v < 0.25 ? 2.6 : v < 0.7 ? 2.8 + (v - 0.25) * 1.5 : 3.5 + (v - 0.7) * 7; return Math.abs(x + 0.5 - bcx) < hw; });
  for (const i of [0, 2]) { const [px, pw] = panels[i], lcx = px + pw / 2, lcy = (T + 3 + B - 3) / 2; relief(img, px + 2, T + 4, px + pw - 3, B - 4, (x, y) => Math.abs(x + 0.5 - lcx) / (pw / 2 - 3) + Math.abs(y + 0.5 - lcy) / 4.2 < 1); }
  // a dent in the left panel, white oxide bloom where water stood (the lip, the foot, the panel sills), a wet run down from the lip
  for (const [x, y] of [[X0 + 5, B - 6], [X0 + 6, B - 6], [X0 + 5, B - 5]]) img.px(x, y, LD[2]); img.px(X0 + 7, B - 5, LD[4]); img.px(X0 + 6, B - 4, LD[4]);
  for (const [x, y, n] of [[X0 + 9, T, 3], [X0 + 2, B, 3], [X0 + 23, B - 3, 2], [X0 + 41, B, 3], [X0 + 39, B - 3, 2]]) for (let i = 0; i < n; i++) img.px(x + i, y, FB[i === n - 1 ? 2 : 1]);
  for (let y = T + 1; y < T + 8; y++) img.px(X0 + 46, y, LD[y < T + 4 ? 2 : 1]);
});

export const ITEMS = [
  item('sf_hose_reel', 'A hose reel: a two-wheeled iron reel with the black rubber hose wound on its drum, its coils seen as rings between the spokes, a U handle with a wooden grip (36) and an iron leg, the hose run out along the floor to its brass branch-pipe', hoseReel),
  item('sf_tip_barrow', 'A two-wheeled tip barrow: a flared deal box body with iron corner straps over an axle and an iron-tyred wheel (66 cm), long handles out to the left on a shod leg, loaded with loam and briar prunings, loam spilled under its tail', tipBarrow),
  item('sf_cold_frame', 'A cold frame on brick: two courses of dark brick, a deal frame and front board, three glazed lights sloping back (glass held dim, algae at the foot of each pane), the middle light propped open on a notched stick over seedlings', coldFrame),
  item('sf_glazing_lights', 'Spare glazed lights: a white-painted sash of three panes stood upright (the top pane cracked, the middle one gone but for teeth of glass in the putty, the bottom one green) and a deal sash leant on it, grimy; a putty tin with its lid off and a putty knife', glazingLights),
  item('sf_fallen_column', 'A fallen glasshouse column: a length of hollow cast iron once painted white, flaking to rust, its water-leaf capital and square abacus holding up one end, broken off ragged at the other with the dark bore showing; dull glass and a glazing bar on the floor by it', fallenColumn),
  item('sf_syringe_pail', 'A garden syringe in a pail: a long brass syringe with its plunger drawn and a wooden T handle, leant in a galvanised pail with its bail dropped; the rose taken off on the rim, water slopped on the floor', syringePail),
  item('sf_carboy', 'A carboy of wash: a great round glass bottle of dark liquid (its level flat), corked, in a woven willow cradle with two iron hoops and rope handles, a moon line on its shoulder; a zinc funnel lying by it', carboy),
  item('sf_lead_tank', 'A lead dipping tank: an open cast-lead cistern on a brick plinth with a thin rolled lip, its front cast in three beaded panels, the castle\'s bell in relief in the middle one and a lozenge in each side one, a dent, white oxide bloom and a wet run; brim-full, duckweed on the still water, a long-handled dipper standing in it', leadTank),
];

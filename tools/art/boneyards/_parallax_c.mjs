// Bone Yards parallax, part C (roster in _parallax_a.mjs): the dead-house range, the lych-gate wall, and the two interiors (the pyre house, the charnel).
import * as P from './_parallax_kit.mjs';
const { K, W, strip, room, far, graveRow, pn, fb, at, hash, flint, flush, ashlar, band, quoins, slates, gable, yew, yewCol, deadHouse, bierHouse, lychEnd, urn, turf, doorway, darkIn, archTop, brick, soot, ashHeap, lantern, headstone, ironCross, bell,
  Dp, St, Lm, Ea, Gr, Lf, Wd, Ir, Sk, Cd, Mi, As, Bn, Dt, Fl, Hl, Ru, Gb } = P;

// 11: the dead-house and the bier-house behind their yard wall with its cart arch
export const deadHouseRow = strip(224, { top: 0.7, bot: 4.2, stars: 36, wisps: [[48, 150, 300, 4]] }, (c, H) => { const yb = H - 6;
  c.layer(0.55, (B) => { yew(B, 300, yb - 20, { h: 120, w: 140, tw: 28, th: 30, seed: 6, limbs: [] }); yewCol(B, 494, yb - 20, 100, 24, { seed: 5 }); });
  c.layer(0.24, (B) => { deadHouse(B, 20, yb, { w: 196, h: 104, rr: 26, hip: 12, seed: 91, door: 78, vents: [146, 186] }); bierHouse(B, 390, yb, { w: 98, h: 90, dw: 54, dh: 76, seed: 101 });
    // the yard wall between them with a cart arch (a dark way through, 64 tall)
    const wx0 = 226, wx1 = 334; flint(B, wx0, yb - 52, wx1, yb, { seed: 7, ref: yb, gal: true }); band(B, wx0 - 1, wx1 + 1, yb - 55, 3, { b: 1.4 }); ashlar(B, 250, yb - 44, 258, yb, { ch: 8, bw: 8, b: 1.2 }); ashlar(B, 302, yb - 44, 310, yb, { ch: 8, bw: 8, b: 1.5 }); const tf = K.voussoirs(B, 280, yb - 46, 22, { vw: 7, b: 1.3 }); darkIn(B, 258, yb - 70, 302, yb, tf);
    for (const [a, b] of [[0, 20], [446, 512]]) { flint(B, a, yb - 40, b, yb, { seed: a + 3, ref: yb }); band(B, a - 1, b + 1, yb - 43, 3, { b: 1.4 }); }
    turf(B, 0, W, yb, H, { flat: true }); });
  c.mist(H - 2, 12, { k: 0.45, seed: 2 }); });

// 12: the boundary wall round the wrap: flint with a flushwork frieze two squares deep under its saddleback coping, freestone piers with gableted caps, the lych-gate
// end-on in it (its passage dark, 46 x 83 between the posts), yews and a far bell tower over the coping
export const lychgateWall = strip(224, { top: 0.7, bot: 4.1, stars: 40, wisps: [[30, 110, 120, 7]] }, (c, H) => { const yb = H - 4, wt = yb - 46;
  c.layer(0.6, (B) => { K.bellTower(B, 120, wt + 10, { w: 56, h: 170, seed: 4 }); });
  c.layer(0.4, (B) => { for (const [x, h] of [[40, 130], [186, 120], [330, 140], [470, 110]]) yewCol(B, x, wt + 4, h, 28, { seed: x }); yew(B, 410, wt + 4, { h: 130, w: 130, tw: 26, th: 30, seed: 9, limbs: [] }); });
  c.layer(0.12, (B) => { flint(B, 0, wt + 16, W, yb, { seed: 3, ref: yb, period: W, ch: 6 }); flush(B, 0, wt, W, wt + 16, { sz: 8, ref: wt + 16, fs: 0.9 }); band(B, 0, W, wt + 16, 2, { b: 1.1 });
    for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) B.px(x, wt - 6 + j, at(Lm, j === 0 ? 2.2 : j === 5 ? 0.3 : 1.3 + (j < 2 ? 0.4 : 0) - ((x % 24) === 23 ? 1 : 0))); // the saddleback coping in 24 px stones
    for (let x = 0; x < W; x++) { const cc = B.get(x, wt); if (cc >>> 24) for (let j = 0; j < 2; j++) B.px(x, wt + j, K.lit(B.get(x, wt + j), -1)); } // the coping's shadow on the frieze
    for (const px of [96, 224, 352, 480]) { ashlar(B, px - 7, wt - 6, px + 7, yb, { ch: 8, bw: 14, b: 1.2 }); B.rect(px - 9, wt - 12, 18, 6, (x, y) => at(Lm, y === wt - 12 ? 2.2 : 1.3 + (x === px + 8 ? 0.7 : 0))); K.flatTri(B, px - 9, px + 9, wt - 12, 8, { b: 1.3 }); }
    lychEnd(B, 288, yb, { w: 60, tb: 88, rise: 38 }); });
  c.mist(H - 2, 10, { k: 0.35, seed: 6 }); });

// FLEMISH BOND in the pyre house's hearths: a stretcher and a burnt header in every course, the headers glazed dark by the fire (the yards' brick is fired black at the
// ends, not the Undercroft's red stretchers)
function flemish(T, x0, y0, x1, y1, o = {}) { const ref = o.ref ?? y1, b = o.b ?? 2.4, sd = o.seed ?? 9, ch = 4, sw = 9, hw = 4, per = sw + hw;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / ch), ry = d - row * ch, off = (row & 1) ? Math.round(per / 2) + 2 : 0;
    for (let x = x0; x < x1; x++) { if (o.mask && !o.mask(x, y)) continue; const s = x - x0 + off + 4096 * per, k = Math.floor(s / per), lx = s - k * per, hdr = lx >= sw, ex = hdr ? lx - sw : lx;
      if (ry === 0 || ex === 0) { T.px(x, y, Dp[1]); continue; } const hv = hash(k * 2 + (hdr ? 1 : 0), row, sd);
      T.px(x, y, hdr ? at(Hl, b - 1.2 + (ry === ch - 1 && ex === hw - 1 ? 1.4 : 0)) : at(Hl, b + (hv < 0.25 ? -0.6 : hv > 0.85 ? 0.5 : 0) + (ry === ch - 1 ? 0.3 : 0))); } } }

// 13: inside a pyre house: four hearth breasts in Flemish bond under brick arches on imposts, raised sills with iron grates (dim embers, painted last), each breast
// stepping in at a freestone weathering to a flue that runs up out of the room; between them soot-blackened rough flint, a louvred vent high up, an oak shelf of urns,
// iron rakes on a hook rail; ash on the stone flags
export const pyreInterior = room(256, { t: 0 }, (T, H) => { const yb = H - 10, bay = 128;
  flint(T, 0, 0, W, yb, { seed: 9, ref: yb, period: W, dk: -0.6, mort: 0, damp: false }); const BLK = new Map([[Lm[0], Dp[3]], [Lm[1], Lm[0]], [Lm[2], Lm[0]], [Lm[3], Lm[1]], [Bn[0], Dp[3]], [Bn[1], Bn[0]], [Bn[2], Bn[0]], [Bn[3], Bn[0]], [St[4], St[3]], [St[5], St[3]], [St[6], St[4]], [St[7], St[4]]]); T.map(0, 0, W, yb, (cc) => BLK.get(cc)); // mortar, rinds and gleams fired black
  for (let y = 0; y < 34; y++) for (let x = 0; x < W; x++) { const e = 22 + Math.round((K.vnoise(x / 14, 0, 5) - 0.5) * 16); if (y < e) T.px(x, y, K.lit(T.get(x, y), -1)); } // the smoke that gathers under the roof
  for (let k = 0; k < 4; k++) { const cx = k * bay + 64, hw = 28, ys = yb - 46, bx0 = cx - 42, bx1 = cx + 42, so = 96, fx0 = cx - 24, fx1 = cx + 24;
    flemish(T, bx0, so, bx1, yb, { ref: yb, b: 2.3, seed: k }); flemish(T, fx0, 0, fx1, so - 4, { ref: so - 4, b: 2.1, seed: k + 9 }); // the breast and its flue
    for (let y = 0; y < so - 4; y++) { T.px(fx0, y, Dp[1]); T.px(fx1 - 1, y, at(Hl, 3)); } for (let y = so; y < yb; y++) { T.px(bx0, y, Dp[1]); T.px(bx1 - 1, y, at(Hl, 3.2)); }
    for (let j = 0; j < 4; j++) for (let x = bx0 - 1 + j * 3; x < bx1 + 1 - j * 3; x++) T.px(x, so - 4 + j, at(Lm, j === 0 ? 1.4 : 0.6)); T.hline(bx0 - 1, bx1, so, Lm[1]); // the weathering where it steps in
    
    const tf = K.voussoirs(T, cx, ys, hw, { rise: 18, vw: 8, R: Hl, b: 2.2, sw: 5, seed: k }); // the hearth arch, header voussoirs on brick imposts
    for (let y = ys - 64; y < ys - 17; y++) { const t = (ys - 17 - y) / 47, sw = 26 * Math.pow(1 - t, 0.9) + 3; for (let x = Math.round(cx - sw); x < cx + sw; x++) { const u = Math.abs(x + 0.5 - cx) / sw; if (t > 0.78) continue; T.px(x, y, K.lit(T.get(x, y), u < 0.4 && t < 0.34 ? -2 : -1)); } } // the soot plume from the mouth, darkest at its root
    for (let y = ys - 22; y < yb - 16; y++) for (let x = cx - hw; x < cx + hw; x++) { if (y < tf(x)) continue; T.px(x, y, at(Dp, y > yb - 24 ? 1 : 0)); }
    flemish(T, cx - hw - 4, yb - 16, cx + hw + 4, yb, { ref: yb, b: 2.5, seed: k + 5 }); T.hline(cx - hw - 4, cx + hw + 3, yb - 16, Hl[4]); T.rect(cx - hw, yb - 20, hw * 2, 2, Ir[2]); for (let x = cx - hw + 2; x < cx + hw; x += 5) T.rect(x, yb - 18, 2, 2, Ir[1]);
    T.L.push((TT) => { for (const [dx, dy, w, cc] of [[-10, 22, 4, Hl[3]], [-3, 23, 3, Fl[0]], [5, 22, 4, Hl[3]], [12, 21, 2, Fl[0]]]) TT.rect(cx + dx, yb - dy, w, 2, cc); });
    // between the breasts (x = k * 128): the louvred vent, the urn shelf, the hook rail
    const sx = k * bay; for (let y = 30; y < 74; y++) for (let x = sx - 10; x < sx + 10; x++) T.px(x, y, (y - 30) % 5 < 2 ? Dp[0] : at(Wd, (y - 30) % 5 === 2 ? 1.6 : 1)); // oak louvres over the dark
    for (const s of [-1, 1]) ashlar(T, s < 0 ? sx - 15 : sx + 10, 30, s < 0 ? sx - 10 : sx + 15, 74, { ch: 8, bw: 5, b: 0.9, seed: s + 3 }); T.rect(sx - 16, 24, 32, 6, (x, y) => at(Lm, y === 24 ? 1.6 : 0.8 + (x === sx + 15 ? 0.6 : 0))); T.rect(sx - 16, 74, 32, 3, (x, y) => at(Lm, y === 74 ? 1.6 : 0.4));
    T.rect(sx - 22, yb - 106, 44, 4, (x, y) => at(Wd, y === yb - 106 ? 2.6 : 1.4)); for (const dx of [-17, 16]) T.rect(sx + dx - 1, yb - 102, 3, 6, Ir[2]); for (let i = 0; i < 4; i++) urn(T, sx - 15 + i * 10, yb - 106, (i + k) % 4, 1.0);
    for (const [dx, len, kind] of [[-9, 66, 'rake'], [6, 58, 'slice']]) { const ty = yb - len; T.rect(sx + dx, ty, 2, len, at(Ir, 1.8)); T.px(sx + dx + 1, ty, Ir[3]); if (kind === 'rake') { T.rect(sx + dx - 5, ty - 2, 12, 2, Ir[2]); for (let i = 0; i < 4; i++) T.rect(sx + dx - 5 + i * 3, ty - 5, 1, 3, Ir[1]); } else T.rect(sx + dx - 3, ty - 5, 8, 5, at(Ir, 2)); } } // the rake and the slice stood on the floor against the wall, heads up
  for (let x = 0; x < W; x++) for (let y = yb; y < H; y++) T.px(x, y, y === yb ? at(St, 3) : at(St, 2 - (y - yb) * 0.12 + ((x % 31) === 30 ? -1 : 0))); // the stone flags
  for (let k = 0; k < 8; k++) ashHeap(T, k * 64 + 20 + hash(k, 1, 2) * 20, yb + 1, 18 + hash(k, 2, 2) * 20, 3 + hash(k, 3, 2) * 4, { seed: k, b: 1.6 });
  for (const l of T.L) l(T); });

// 14: inside the charnel: the walls of SQUARED knapped flint in true courses (its own construction: each flint cut to a block, a glassy face, a hair joint), freestone
// piers carrying segmental arches on imposts over recessed bays, and in each bay an oak rack of three shelves stacked with the long bones ends-out and a row of skulls on
// each stack (the bone-hole), a Watch lantern on a pier bracket (dark)
function squared(T, x0, y0, x1, y1, o = {}) { const ref = o.ref ?? y1, sd = o.seed ?? 3; let yy = ref, row = 0;
  while (yy > y0) { const ch = 4 + Math.floor(hash(row, 9, sd) * 3), ya = yy - ch; let x = x0 - Math.floor(hash(row, 1, sd) * 6), k = 0; // courses of 4..6, each flint squared to a block
    while (x < x1) { const w = 4 + Math.floor(hash(k, row, sd) * 4), hv = hash(k, row, sd + 1);
      for (let y = Math.max(y0, ya); y < yy; y++) { const ry = yy - 1 - y; for (let i = 0; i < w; i++) { const xx = x + i; if (xx < x0 || xx >= x1) continue; let c;
        if (ry === 0 || i === 0) c = Dp[0]; else if (hv < 0.4) c = at(Dp, 2.4 + (y === ya ? 1.2 : 0) + (i === w - 1 ? 0.6 : 0)); else c = at(St, 1.2 + (hv > 0.85 ? 0.7 : 0) + (y === ya ? 1 : 0) + (i === w - 1 && ry > 1 ? 0.5 : 0));
        if (y === ya + 1 && (i === w - 2 || i === w - 3) && hv > 0.7) c = St[4]; T.px(xx, y, c); } } // a conchoidal glint on the glassy ones
      x += w; k++; }
    yy = ya; row++; } }
function skull(T, x, y, b = 1, sd = 0) { const rows = ['..aaa..', '.aaaal.', 'aaaaaal', 'assass.', 'dssassa', '.aanaa.', '..t.t..']; // 7 x 7, face out
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === '.') return; T.px(x + i, y + j, ch === 's' || ch === 'n' ? Dp[0] : ch === 't' ? at(Bn, b - 1) : ch === 'l' ? at(Bn, b + 1) : ch === 'd' ? at(Bn, b - 1) : at(Bn, b - (i === 0 ? 1 : 0))); })); }
function boneStack(T, x0, x1, yb, rows, sd) { for (let r = 0; r < rows; r++) { const y = yb - (r + 1) * 4, off = (r & 1) * 2 + Math.floor(hash(r, 2, sd) * 2); for (let x = x0 + off; x + 4 <= x1; x += 5) { const hv = hash(x, r, sd); if (hv < 0.07) continue; const b = hv > 0.78 ? 0.9 : 0.4; // the long bones ends-out: oval knuckles
      for (const [i, j, d] of [[1, 0, 0.5], [2, 0, 1.1], [0, 1, -0.4], [1, 1, 0], [2, 1, 0.3], [3, 1, 1.1], [1, 2, -0.4], [2, 2, -0.1]]) T.px(x + i, y + j, at(Bn, b + d)); } } }
export const charnelShelves = room(256, { t: 0 }, (T, H) => { const yb = H - 8, bay = 128;
  squared(T, 0, 0, W, yb, { ref: yb, seed: 13 }); for (let y = 0; y < 40; y++) for (let x = 0; x < W; x++) if (y < 26 + (K.vnoise(x / 18, 2, 7) - 0.5) * 20) T.px(x, y, K.lit(T.get(x, y), -1)); // lamp smoke under the vault
  for (let k = 0; k < 4; k++) { const px = k * bay, cx = px + 64, ys = 96, hw = 52;
    for (let y = ys; y < yb; y++) for (let x = cx - hw; x < cx + hw; x++) T.px(x, y, K.lit(T.get(x, y), x < cx - hw + 3 ? -2 : -1)); // the recess, in shadow, deepest under its left reveal
    K.voussoirs(T, cx, ys, hw, { rise: 26, vw: 8, b: 0.5, seed: k, sw: 9, imp: false }); const tf = archTop('round', cx, hw, ys, { rise: 26 }); for (let y = ys - 26; y < ys; y++) for (let x = cx - hw; x < cx + hw; x++) if (y >= tf(x)) T.px(x, y, K.lit(T.get(x, y), -1));
    ashlar(T, px - 10, 0, px + 10, yb, { ch: 9, bw: 20, b: 0.4, lit: 0.7, seed: k }); for (let y = 0; y < yb; y++) { T.px(px - 10, y, Dp[2]); T.px(px + 9, y, Lm[1]); } T.rect(px - 12, ys, 24, 4, (x, y) => at(Lm, y === ys ? 1.6 : y === ys + 3 ? -1 : 0.4)); // the pier, its impost
    const rx0 = cx - 46, rx1 = cx + 46; for (const ux of [rx0, cx - 2, rx1 - 4]) T.rect(ux, 112, 4, yb - 112, (x) => at(Wd, 1.3 + (x === ux + 3 ? 0.9 : x === ux ? -0.6 : 0)));
    for (let s = 0; s < 3; s++) { const sy = yb - 4 - s * 42; T.rect(rx0 - 2, sy, rx1 - rx0 + 4, 4, (x, y) => at(Wd, y === sy ? 2.4 : y === sy + 3 ? 0.6 : 1.3));
      for (const [a, z] of [[rx0 + 5, cx - 3], [cx + 3, rx1 - 5]]) { const n = 3 + ((s + k) & 1); boneStack(T, a, z, sy, n, k * 7 + s); const ty = sy - n * 4 - 7, nk = Math.floor((z - a) / 9);
        for (let i = 0; i < nk; i++) { if (hash(i, s * 5 + k, 17) < 0.12) continue; skull(T, a + 1 + i * 9 + (hash(i, s, 3) < 0.5 ? 0 : 1), ty, hash(i, s * 3 + k, 9) > 0.75 ? 1.4 : 1); } } } }
  T.rect(254, 88, 4, 3, Ir[2]); T.rect(256, 91, 1, 6, Ir[2]); lantern(T, 256, 100, { lit: false });
  for (let x = 0; x < W; x++) for (let y = yb; y < H; y++) T.px(x, y, y === yb ? at(St, 3) : at(St, 1.6 + ((x % 37) === 36 ? -1 : 0) - (y - yb) * 0.1)); });

export const ITEMS = [
  { k: 'par_dead_house', title: 'The dead-house and bier-house range', paint: deadHouseRow },
  { k: 'par_lychgate_wall', title: 'The flushwork wall and its lych-gate', paint: lychgateWall },
  { k: 'par_pyre_interior', title: 'Inside a pyre house', paint: pyreInterior },
  { k: 'par_charnel_shelves', title: 'Inside the charnel: the bone racks', paint: charnelShelves },
];

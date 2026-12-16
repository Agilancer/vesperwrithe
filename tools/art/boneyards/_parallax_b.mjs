// Bone Yards parallax, part B (roster in _parallax_a.mjs): the city wall, the mortuary chapel, the columbarium gallery, the diggers' sheds, the Watch's row.
import * as P from './_parallax_kit.mjs';
const { K, W, strip, far, graveRow, pn, fb, at, hash, flint, flush, ashlar, band, quoins, slates, gable, yew, yewCol, chapel, watchTower, shed, urn, turf, mound, doorway, sqWin, lancet, darkIn, archTop, lantern, ironCross, headstone, tableTomb,
  Dp, St, Lm, Ea, Gr, Lf, Wd, Ir, Sk, Cd, Mi, As, Bn, Dt, Fl, Hl } = P;
const kerbWall = (B, y, yb, sd, o = {}) => { flint(B, 0, y, W, yb, { seed: sd, ref: yb, period: W, ch: 6, ...o }); band(B, 0, W, y - 3, 3, { b: 1.4 }); };

// a round curtain tower of the city wall: flint laced with freestone courses, wrapped round as a drum (courses and nodules narrowing to both edges, its value banded
// across the width), a corbelled crenellated head or a conical slate cap banded the same way, slit lights
const dband = (x, cx, w) => { const u = (x + 0.5 - cx) / (w / 2); return u < -0.78 ? -2 : u < -0.3 ? -1 : u < 0.5 ? 0 : u < 0.86 ? 1 : 0; };
function drum(B, cx, yb, w, h, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, top = yb - h; K.drumFlint(B, cx, top, yb, w, { seed: cx, ch: 4, wmin: 3, wmax: 4, dk: -0.4, mort: 0, lift: 0, bands: [18, 42, 66, 90, 114, 138].filter((v) => v < h - 8) });
  if (o.cap) { const ch = Math.round(w * 0.9); for (let y = top - ch; y < top; y++) { const q = (y - top + ch) / ch, hw = (w / 2 + 3) * q; for (let x = Math.floor(cx - hw); x < cx + hw; x++) B.px(x, y, at(K.SL, (top - y) % 5 === 0 ? 1.2 : 2.5 + dband(x, cx, 2 * hw) * 0.8)); } }
  else { for (let x = x0 - 3; x < x1 + 3; x++) for (let j = 0; j < 6; j++) B.px(x, top - 6 + j, at(Lm, (j === 0 ? 2.2 : j === 5 ? 0.4 : 1.3) + dband(x, cx, w + 6) * 0.6)); for (let x = x0 - 3; x < x1 + 3; x += 9) B.rect(x, top - 14, 6, 8, (xx, yy) => at(Lm, (yy === top - 14 ? 2.2 : 1.3) + dband(xx, cx, w + 6) * 0.6)); }
  for (const [sx, sy] of o.slits ?? []) { B.rect(cx + sx - 1, yb - sy, 3, 12, Dp[0]); if (o.lit && hash(sx, sy, 3) > 0.5) far(B, cx + sx - 1, yb - sy + 3, 3, 6, 0.9); } }

// 6: the city wall beyond the yards, over the yards' own coped boundary
export const cityWall = strip(256, { top: 0.6, bot: 4.0, moon: [150, 36, 9], stars: 40, wisps: [[30, 120, 320, 3]] }, (c, H) => {
  c.layer(0.55, (B) => { const yb = H - 30, wt = yb - 92; flint(B, 0, wt, W, yb, { seed: 7, ref: yb, period: W, ch: 4, wmin: 3, wmax: 4, dk: -0.8, mort: 0 }); for (let y = yb - 18; y > wt + 6; y -= 24) band(B, 0, W, y, 3, { b: 1.3 }); // the curtain: flint at its distant scale (3..4 px), laced with freestone courses
    for (let x = 0; x < W; x++) for (let j = 0; j < 5; j++) B.px(x, wt - 5 + j, at(Lm, j === 0 ? 2.2 : j === 4 ? 0.4 : 1.3)); for (let x = 0; x < W; x += 16) B.rect(x, wt - 13, 8, 8, (xx, yy) => at(Lm, yy === wt - 13 ? 2.2 : 1.3 + (xx === x + 7 ? 0.7 : 0)));
    for (let x = 30; x < W; x += 64) if ((x / 64 | 0) % 3 !== 1) { B.rect(x, wt + 30, 3, 12, Dp[0]); }
    drum(B, 70, yb, 54, 140, { cap: true, slits: [[0, 60], [0, 110]], lit: true }); drum(B, 262, yb, 60, 128, { slits: [[-12, 60], [12, 96]], lit: true }); drum(B, 330, yb, 60, 128, { slits: [[0, 74]] });
    const gx = 296; ashlar(B, gx - 26, yb - 92, gx + 26, yb, { ch: 8, bw: 18, b: 1.3, seed: 3 }); const gtf = K.voussoirs(B, gx, yb - 44, 18, { kind: 'pointed', k: 0.7, vw: 6, b: 1.4 }); darkIn(B, gx - 18, yb - 70, gx + 18, yb, gtf); // the gate between its towers
    drum(B, 452, yb, 50, 150, { cap: true, slits: [[0, 80], [6, 124]], lit: true }); }, { night: true });
  c.mist(H - 30, 22, { k: 0.55, seed: 4 });
  c.layer(0.12, (B) => { const yb = H - 4; graveRow(B, 0, W, yb - 30, { seed: 23, s: 0.85, mounds: false }); B.map(0, yb - 80, W, yb - 30, (cc) => K.lit(cc, -1)); kerbWall(B, yb - 30, H, 31, { dk: -1, mort: 0 }); for (const px of [96, 224, 352, 480]) { B.rect(px - 7, yb - 40, 14, 10, (x, y) => at(Lm, y === yb - 40 ? 2.3 : 1.3 + (x > px + 4 ? 0.6 : 0))); B.rect(px - 4, yb - 46, 8, 6, (x, y) => at(Lm, 1.5 + (x > px + 1 ? 0.7 : 0))); } }, { night: true }); });

// 7: the mortuary chapel among table tombs and graves, a yew behind its chancel
export const mortuaryChapel = strip(256, { top: 0.6, bot: 4.1, stars: 40, wisps: [[44, 140, 20, 8]] }, (c, H) => { const yb = H - 8;
  c.layer(0.5, (B) => { yew(B, 410, yb - 10, { h: 150, w: 150, tw: 30, th: 36, seed: 31, limbs: [] }); yewCol(B, 40, yb - 10, 110, 26, { seed: 3 }); });
  c.layer(0.26, (B) => { chapel(B, 120, yb, { n: 3, bw: 46, nh: 100, rr: 30, porch: 1, lit: 2, seed: 23 });
    for (const [x, w, h] of [[40, 48, 32], [92, 40, 30], [460, 52, 34]]) tableTomb(B, x, yb, w, h, { slab: Ir });
    turf(B, 0, W, yb, H); });
  c.layer(0.05, (B) => { graveRow(B, 0, W, H - 2, { seed: 41, s: 1, mounds: true }); }, { rim: true });
  c.mist(H - 2, 12, { k: 0.45, seed: 7 }); });

// 8: the columbarium gallery: eight bays round the wrap, an open round-arched gallery over a storey of urn niches, a slate pent over a dentilled cornice
export const columbariumGallery = strip(240, { top: 0.6, bot: 4.0, stars: 30, wisps: [[24, 160, 200, 2]] }, (c, H) => { const yb = H - 4;
  c.layer(0.28, (B) => { const s1 = yb - 92, top = s1 - 84, bay = 64;
    flint(B, 0, yb - 18, W, yb, { seed: 5, ref: yb, period: W, gal: true }); ashlar(B, 0, top, W, yb - 18, { ch: 9, bw: 32, b: 0.9, seed: 6 }); for (let k = 0; k < 22; k++) { const sx = Math.floor(hash(k, 1, 7) * W), len = 12 + Math.floor(hash(k, 2, 7) * 40); for (let j = 0; j < len; j++) for (let i = 0; i < 2; i++) B.px(sx + i, top + j, K.lit(B.get(sx + i, top + j), -1)); }
    for (let k = 0; k < 8; k++) { const bx = k * bay, aed = k === 2 || k === 6;
      for (let r = 0; r < 3; r++) for (let cc = 0; cc < 3; cc++) { const nx = bx + 11 + cc * 16, ny = yb - 18 - 4 - (r + 1) * 22 + 6, kk = hash(cc + k * 5, r, 9); // three tiers of niches, three to a bay
        for (let y = ny - 2; y < ny + 15; y++) for (let x = nx - 2; x < nx + 14; x++) B.px(x, y, at(Lm, y === ny - 2 ? 1.9 : y === ny + 14 ? 2 : x === nx + 13 ? 1.5 : 1.1));
        if (kk < 0.25) { B.rect(nx, ny, 12, 13, (x, y) => at(Ir, 1.8 + (y === ny ? 1 : 0) + ((y - ny) % 3 === 2 && x > nx + 1 && x < nx + 10 ? -1 : 0))); } else { darkIn(B, nx, ny, nx + 12, ny + 13); if (kk < 0.9) urn(B, nx + 6, ny + 13, Math.floor(hash(cc, r + k * 3, 4) * 4)); } }
      for (let y = top; y < yb - 18; y++) for (let i = 0; i < 7; i++) B.px(bx + i - 3, y, at(Lm, 1.3 + (i === 6 ? 0.9 : i === 0 ? -0.7 : 0)));
      if (aed) { const acx = bx + 32; for (let y = s1 - 74; y < s1 - 4; y++) for (let x = acx - 22; x < acx + 22; x++) B.px(x, y, at(Lm, 1.2 + (x >= acx + 19 ? 0.7 : x < acx - 19 ? -0.5 : 0))); B.poly([[acx - 27, s1 - 74], [acx, s1 - 90], [acx + 27, s1 - 74]], (x, y) => at(Lm, y > s1 - 77 ? 0.5 : x > acx ? 1.8 : 1.3)); urn(B, acx, s1 - 89, 1, 1.3);
        for (let y = s1 - 64; y < s1 - 26; y++) for (let x = acx - 14; x < acx + 14; x++) B.px(x, y, at(Ir, 1.7 + (y === s1 - 64 ? 1 : 0) + (x === acx + 13 ? 0.6 : 0) + ((y - s1) % 4 === 0 && x > acx - 11 && x < acx + 11 && hash(x >> 1, y, k) > 0.3 ? -1 : 0))); // a great lettered slate tablet in its aedicule
        for (const s2 of [-1, 1]) B.rect(acx + s2 * 19 - 2, s1 - 72, 4, 68, (x) => at(Lm, 1.5 + (x === acx + s2 * 19 + 1 ? 0.8 : 0))); continue; }
      const acx = bx + 32; ashlar(B, acx - 26, s1 - 28, acx - 20, s1 - 6, { ch: 6, bw: 6, b: 1.1 }); ashlar(B, acx + 20, s1 - 28, acx + 26, s1 - 6, { ch: 6, bw: 6, b: 1.5 }); const tf = K.voussoirs(B, acx, s1 - 28, 20, { vw: 6, b: 1.3, seed: k }); // the gallery arch on its imposts
      for (let y = s1 - 50; y < s1 - 6; y++) for (let x = acx - 20; x < acx + 20; x++) if (y >= tf(x)) B.px(x, y, at(Dp, y > s1 - 20 ? 1 : 0.3));
      for (let x = acx - 18; x < acx + 18; x += 5) { B.rect(x, s1 - 18, 3, 12, (xx, yy) => at(Lm, 1.4 + (xx === x + 2 ? 0.8 : 0) + (yy === s1 - 18 || yy === s1 - 7 ? 0.6 : 0) - (yy > s1 - 15 && yy < s1 - 10 && xx === x ? 0.8 : 0))); } B.rect(acx - 20, s1 - 20, 40, 2, Lm[2]); // the balustrade across the gallery
      const sy = s1 - 27; for (let x = acx - 20; x < acx + 20; x++) { B.px(x, sy, at(Lm, 1.9)); B.px(x, sy + 1, at(Lm, 1.1)); B.px(x, sy + 2, at(Lm, 0.3)); B.px(x, sy + 3, Dp[0]); } // a stone shelf across the back of the arch, at its springing
      for (const dx of [-12, 0, 12]) if (dx === 0 || hash(k, dx, 2) > 0.35) urn(B, acx + dx, sy, Math.floor(hash(k, dx, 3) * 4), 0.8); } // the urns stood on it
    band(B, 0, W, s1 - 4, 4, { b: 1.5 }); band(B, 0, W, top - 4, 4, { b: 1.6 }); for (let x = 0; x < W; x += 6) B.rect(x, top - 7, 3, 3, at(Lm, 1.6)); band(B, 0, W, top - 10, 3, { b: 1.7 }); slates(B, -6, W + 6, top - 30, top - 10, { seed: 8, moss: true }); }, { night: true });
  c.mist(H - 2, 10, { k: 0.4, seed: 3 }); });

// 9: the grave-diggers' sheds and spoil tips, an open grave shored with planks
export const diggerSheds = strip(224, { top: 0.7, bot: 4.2, stars: 34, wisps: [[40, 100, 120, 6]] }, (c, H) => { const yb = H - 20;
  c.layer(0.55, (B) => { turf(B, 0, W, yb - 46, yb - 30); graveRow(B, 0, W, yb - 46, { seed: 51, s: 0.6 }); yew(B, 250, yb - 46, { h: 92, w: 88, tw: 18, th: 12, seed: 4, limbs: [] }); });
  c.mist(yb - 30, 16, { k: 0.5, seed: 9 });
  c.layer(0.2, (B) => { shed(B, 20, yb, { w: 110, h: 80, ow: 52, ox: 12, tipX: 196, tipW: 96, tipH: 44, seed: 111 }); shed(B, 330, yb, { w: 96, h: 74, ow: 44, ox: 40, tipX: 300, tipW: 70, tipH: 30, seed: 121 });
    turf(B, 0, W, yb, H, { flat: true });
    // an open grave: a dark slot in the clay shored with planks, a ladder standing in it, its spoil banked beside
    const gx = 440; for (let y = yb; y < H - 1; y++) for (let x = gx; x < gx + 54; x++) B.px(x, y, at(Dp, y > yb + 4 ? 0 : 1)); for (const px of [gx, gx + 51]) B.rect(px, yb, 3, H - yb - 1, (x) => at(Wd, x === px + 2 ? 2.4 : 1.4)); for (const py of [yb + 5, yb + 13]) B.rect(gx + 3, py, 48, 2, (x, y) => at(Wd, y === py ? 2.3 : 1.2)); // the shoring: side planks and two struts across
    for (const lx of [gx + 34, gx + 41]) for (let y = yb - 26; y < H - 1; y++) B.px(lx, y, at(Wd, lx > gx + 36 ? 2.8 : 1.8)); for (let y = yb - 22; y < H - 1; y += 7) B.hline(gx + 34, gx + 41, y, Wd[2]);
    for (let x = gx - 30; x < gx; x++) { const u = (x - gx + 30) / 30, top = yb - Math.round(10 * Math.sin(u * Math.PI * 0.9)); for (let y = top; y < yb; y++) B.px(x, y, at(Dt, 2.4 + (y === top ? 1 : 0) - (y - top) * 0.1)); } });
  c.mist(H - 2, 10, { k: 0.35, seed: 4 }); });

// 10: the Watch's row: round watch towers and square flint watch-lodges along a coped wall, crook lanterns with their lowest edge at 96
function lodge(B, cx, yb, w, h, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w; flint(B, x0, yb - h, x1, yb, { seed: cx, ref: yb }); quoins(B, x0, yb - h, yb, 'l'); quoins(B, x1, yb - h, yb, 'r');
  slates(B, x0 - 4, x1 + 4, yb - h - 22, yb - h, { seed: cx + 1, hip: 10, moss: true }); doorway(B, o.dx ?? cx - w / 2 + 28, yb, { kind: 'flat', h: 70, w: 40, label: false }); sqWin(B, o.wx ?? cx + w / 2 - 20, yb - 70, 20, 26, { lit: o.lit, dim: true, bars: !o.lit }); }
function crook(B, x, yb, side = 1) { B.rect(x, yb - 112, 3, 112, (xx) => at(Wd, 1.6 + (xx === x + 2 ? 0.8 : 0))); for (let i = 0; i < 12; i++) B.px(x + 1 + side * i, yb - 112 - Math.round(Math.sin(i / 11 * Math.PI) * 4), Ir[2]); B.rect(x + 1 + side * 11, yb - 110, 1, 4, Ir[2]); lantern(B, x + 1 + side * 11, yb - 104, { lit: false }); B.L.push((T) => { for (let j = 0; j < 5; j++) for (let i = -2; i <= 2; i++) T.px(x + 1 + side * 11 + i, yb - 99 + j, at(Wd, j > 2 ? 3.4 : 2.8)); }); }
export const watchRow = strip(240, { top: 0.6, bot: 4.1, stars: 40 }, (c, H) => { const yb = H - 6;
  c.layer(0.55, (B) => { for (const [x, h] of [[120, 110], [300, 130], [440, 100]]) yewCol(B, x, yb - 20, h, 26, { seed: x }); yew(B, 22, yb - 20, { h: 120, w: 130, tw: 26, th: 30, seed: 2, limbs: [] }); });
  c.layer(0.26, (B) => { watchTower(B, 64, yb, { d: 66, h: 138, cap: 40, lit: true, seed: 51 }); lodge(B, 168, yb, 84, 96, { lit: false }); crook(B, 222, yb, 1);
    watchTower(B, 300, yb, { d: 60, h: 120, cap: 38, lit: false, seed: 61 }); lodge(B, 404, yb, 92, 100, { lit: true, dx: 386, wx: 432 }); crook(B, 352, yb, -1);
    for (const [a, b] of [[98, 128], [212, 268], [332, 360], [452, 542]]) { flint(B, a, yb - 30, b, yb, { seed: a, ref: yb, ch: 6 }); band(B, a - 1, b + 1, yb - 33, 3, { b: 1.4 }); } turf(B, 0, W, yb, H, { flat: true }); });
  c.mist(H - 2, 12, { k: 0.45, seed: 13 }); });

export const ITEMS = [
  { k: 'par_city_wall', title: 'The city wall beyond the yards', paint: cityWall },
  { k: 'par_mortuary_chapel', title: 'The mortuary chapel among the tombs', paint: mortuaryChapel },
  { k: 'par_columbarium', title: 'The columbarium gallery', paint: columbariumGallery },
  { k: 'par_digger_sheds', title: "The grave-diggers' sheds and spoil", paint: diggerSheds },
  { k: 'par_watch_row', title: "The Watch's row of towers and lodges", paint: watchRow },
];

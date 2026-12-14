// Rookeries parallax, part D: opaque strips 19..24.
//  par_awning_lane      a lane of low fronts under patched tarpaper awnings on posts, hooded lamps lit dim                  - the street's cover
//  par_shutter_wall     a long wall of closed plank shutters in irregular groups, rain streaks, one door                     - the blind face of a block
//  par_drain_puddles    a foreground fringe: gutter channel, puddles, rain barrel at a drainpipe, crates and a rubbish heap  - the lane floor's clutter
//  par_river_fog        a far river-fog band with wharf cranes and low warehouses, a moon track on the water                 - the Wharf beyond the roofs
//  par_tin_roofline     a moonlit roofline of tin and tarpaper caps, rain sheen on the ribs                                    - the wet roofs
//  par_crowd_balconies  a crowded balcony wall: plank balconies on every storey, rope and plank rails, a few lit panes        - the Washing Galleries' neighbours
import { strip, ground, smoke, K, Bk, St, Dp, Wd, Ir, Ea, Sk, Cd, Ms, Gm, Rg, Rp, Sh, Lf, Gr, FAM, ten, wall, beam, post, tarTop, chimney, pot, rope, sheet, ladder, win, door, tinRoof, at, hash, barrel, crate, sack, gable, shedEnd, pn, fb, W, cloudBand, mud, Cv } from './_parallax_kit.mjs';
import { shack } from './_parallax_a.mjs';

const gy = (H) => H - 5;
const E = K;

// a patched tarpaper awning seen side-on: a thin sloped board-and-tar strip from the wall out to a post, patches in a second tar tone, its lowest edge at `low` over the floor
const awning = (B, x0, x1, yTop, yLow, F, sd = 1) => { const n = x1 - x0; for (let i = 0; i <= n; i++) { const x = x0 + i, y = Math.round(yTop + (yLow - yTop) * (i / n)); for (let j = 0; j < 5; j++) B.px(x, y + j, j === 0 ? Bk[4] : j === 4 ? Bk[0] : (Math.floor((x - x0 + sd * 7) / 9) % 3 === 0 ? Bk[3] : Bk[2])); }
  const px = x1 - 2; post(B, px, yLow, yLow + 120, 4, FAM.drift); B.rect(px - 2, yLow - 1, 8, 3, Rp[3]); };
const hood = (B, x, y, dir) => { B.hline(x, x + 11 * dir, y, FAM.tin[2]); B.vline(x + 11 * dir, y, y + 3, FAM.tin[2]); const lx = x + 11 * dir - 3; B.rect(lx, y + 3, 7, 11, Ir[2]); B.rect(lx + 1, y + 4, 5, 8, Ir[1]); B.hline(lx - 1, lx + 7, y + 2, Ir[3]); B.L.push((Q) => Q.rect(lx + 2, y + 5, 3, 6, Wd[2])); };

export const awningLane = strip(224, { top: 1.0, bot: 4.6, moon: [330, 44, 10], clouds: [[92, 20, 31, 1.0]], stars: 16 }, ({ layer, T, H }) => { const yb = gy(H);
  layer(0.58, (B) => { ten(B, { far: true, x: 40, w: 110, yb: yb - 2, f: FAM.cool, sd: 311, hs: [84, 70, 56], win: [[[30, 'pane']], [[24, 'pane'], [76, 'shut1']], [[50, 'pane']]], roof: { k: 'flat', par: 4 } }); ten(B, { far: true, x: 300, w: 130, yb: yb - 2, f: FAM.silv, sd: 312, hs: [84, 70], win: [[[40, 'pane'], [90, 'rag']], [[30, 'pane'], [80, 'pane']]], roof: { k: 'gable', rise: 20 } }); });
  layer(0.3, (B) => {
    ten(B, { far: true, x: 4, w: 120, yb, f: FAM.silv, sd: 321, hs: [84, 70], door: { dx: 50, k: 'lintel' }, win: [[[100, 'shut1']], [[24, 'pane'], [66, 'pane', 1], [104, 'rag']]], roof: { k: 'flat', par: 4 }, chim: [[100, 14, 3]] }); awning(B, 4, 104, yb - 112, yb - 94, FAM.silv, 1); hood(B, 128, yb - 100, -1);
    ten(B, { far: true, x: 132, w: 84, yb, f: FAM.drift, kind: 'lap', sd: 322, hs: [84, 70, 50], door: { dx: 24, k: 'corbel' }, win: [[[64, 'shut2']], [[20, 'pane'], [54, 'pane']], [[40, 'bare']]], roof: { k: 'shed', rise: 14, dir: 1 } });
    ten(B, { far: true, x: 224, w: 150, yb, f: FAM.silv, sd: 323, hs: [84, 70], door: { dx: 110, k: 'timber' }, win: [[[24, 'shut1'], [60, 'pane']], [[20, 'pane'], [62, 'rag'], [110, 'pane']]], roof: { k: 'gable', rise: 24 }, chim: [[16, 10, 2]] }); awning(B, 224 + 56, 224 + 150, yb - 108, yb - 94, FAM.silv, 3); hood(B, 224 + 4, yb - 100, -1);
    ten(B, { far: true, x: 384, w: 62, yb, f: FAM.fresh, sd: 324, hs: [84, 70], door: { dx: 30, k: 'arch' }, win: [[], [[30, 'pane']]], roof: { k: 'tin' } });
    ten(B, { far: true, x: 452, w: 56, yb, f: FAM.cool, sd: 325, hs: [84], door: { dx: 28, k: 'batten' }, roof: { k: 'flat', par: 6 } }); awning(B, 452, 508, yb - 104, yb - 94, FAM.cool, 5); });
  ground(T, 5, { seed: 31 }); });

export const shutterWall = strip(240, { top: 1.0, bot: 4.6, moon: [446, 40, 10], clouds: [[80, 18, 32, 1.0]], stars: 16 }, ({ layer, T, H }) => { const yb = gy(H);
  layer(0.34, (B) => {
    const a = ten(B, { far: true, x: 6, w: 296, yb, f: FAM.silv, sd: 331, hs: [84, 70, 54], jet: 3, door: { dx: 214, k: 'batten', stoop: 1 }, win: [[[26, 'shut2'], [62, 'shut1'], [140, 'shut2'], [170, 'shut2']], [[18, 'shut2'], [48, 'shut2'], [86, 'shut1'], [120, 'shut2'], [200, 'shut2'], [262, 'shut1']], [[30, 'shut2'], [66, 'shut2'], [150, 'shut1'], [186, 'shut2', 1], [232, 'shut2']]], roof: { k: 'flat', par: 4 } });
    for (const s of a.sto) { const x = s.xl + 8; } for (let i = 0; i < 12; i++) { const x = 20 + Math.floor(hash(i, 5, 7) * 270), y = yb - 214 + Math.floor(hash(i, 6, 7) * 100), l = 24 + Math.floor(hash(i, 7, 7) * 30); for (let j = 0; j < l && y + j < yb - 8; j++) { B.px(x, y + j, FAM.silv[0]); B.px(x + 1, y + j, FAM.silv[1]); } }
    ten(B, { far: true, x: 312, w: 90, yb, f: FAM.cool, sd: 332, hs: [84, 70], door: { dx: 30, k: 'lintel' }, win: [[[70, 'shut2']], [[22, 'shut2'], [62, 'pane']]], roof: { k: 'shed', rise: 18, dir: 1 }, chim: [[74, 12, 3]] });
    ten(B, { far: true, x: 410, w: 98, yb, f: FAM.drift, kind: 'lap', sd: 333, hs: [84, 70, 40], door: { dx: 70, k: 'corbel' }, win: [[[24, 'shut1']], [[20, 'shut2'], [58, 'pane']]], roof: { k: 'gable', rise: 22 } }); });
  ground(T, 5, { seed: 32 }); });

const heap = (B, x0, w, yb, h, sd) => { for (let x = 0; x < w; x++) { const t = x / w, hh = Math.round(h * Math.sin(Math.PI * Math.pow(t, 0.8)) * (0.85 + 0.15 * Math.sin(x * 0.7 + sd))); for (let j = 0; j < hh; j++) B.px(x0 + x, yb - 1 - j, j > hh - 3 ? Rg[2] : (hash(x >> 2, j >> 2, sd) < 0.3 ? Rp[2] : Rg[1])); }
  for (let n = 0; n < 5; n++) { const sx = x0 + 6 + Math.floor(hash(n, sd, 3) * (w - 16)); B.rect(sx, yb - 4 - Math.floor(hash(n, sd, 4) * (h - 8)), 6 + (n % 3) * 2, 3, [Sh[1], Gm[1], Wd[1], Rg[3], Bk[3]][n]); } };
export const drainPuddles = strip(160, { top: 1.0, bot: 4.2, moon: [100, 36, 9], clouds: [[60, 14, 33, 1.1]], stars: 12 }, ({ layer, T, H }) => { const yb = gy(H);
  layer(0.7, (B) => { let x = 0; for (const [w, h] of [[60, 58], [44, 70], [80, 52], [50, 74], [70, 60], [36, 66], [90, 54], [82, 68]]) { wall(B, x, yb - h - 14, x + w, yb, { f: FAM.cool, kind: 'board', sd: x + 1 }); tarTop(B, x, x + w, yb - h - 14, { f: FAM.cool, sd: x }); x += w; } });
  layer(0.2, (B) => { // a wall stub with a downpipe, a rain barrel, crates, a rubbish heap, sacks
    wall(B, 8, yb - 104, 74, yb, { f: FAM.silv, kind: 'board', sd: 341 }); beam(B, 4, yb - 108, 78, yb - 104, FAM.silv, { t: 2 }); post(B, 58, yb - 100, yb - 36, 5, FAM.tin); for (let y = yb - 88; y < yb - 40; y += 20) B.rect(57, y, 7, 2, Ir[4]); B.rect(54, yb - 38, 14, 4, Ir[3]);
    barrel(B, 104, yb, 36, 38); B.rect(92, yb - 36, 24, 2, Ir[0]); for (let j = 0; j < 4; j++) B.hline(90 + j, 118 - j, yb - 40 - j, j === 0 ? Ms[2] : Ms[1]);
    crate(B, 140, yb, 28, 26); crate(B, 140, yb - 26, 28, 26); crate(B, 172, yb, 26, 24); sack(B, 214, yb, 22, 24, Rg); sack(B, 232, yb, 20, 22, Gm);
    heap(B, 268, 96, yb, 26, 5); // gutter channel with two puddles
    barrel(B, 404, yb, 34, 36); crate(B, 430, yb, 26, 24); heap(B, 446, 62, yb, 18, 9); });
  // the lane edge: a gutter channel (3 to 5 deep) with puddles of sky-coloured water (2 px)
  for (const [x0, w] of [[150, 40], [300, 56], [8, 30], [440, 50]]) T.hline(x0, x0 + w, H - 4, Sk[4]);
  ground(T, 4, { seed: 33 }); });

export const riverFog = strip(176, { top: 1.6, bot: 5.0, moon: [212, 44, 14], clouds: [[96, 20, 34, 1.2]], stars: 20 }, ({ layer, T, H }) => { const yb = gy(H);
  // the far shore: low warehouses and wharf cranes (mast, jib on a stay, a hoist line) in fog, water below with a moon track
  const wy = yb - 34;
  layer(0.8, (B) => { let x = 8; for (const [w, h, k] of [[64, 36, 0], [90, 28, 1], [48, 44, 0], [110, 32, 1], [70, 40, 0], [60, 30, 1]]) { wall(B, x, wy - h, x + w, wy, { f: FAM.cool, kind: k ? 'lap' : 'board', sd: x }); if (k) tinRoof(B, x, x + w, wy - h, {}); else tarTop(B, x, x + w, wy - h, { f: FAM.cool, sd: x }); x += w + 4 + (x % 5); }
    for (const [cx, h, dir] of [[40, 90, 1], [196, 78, -1], [330, 100, 1], [452, 84, -1]]) { post(B, cx, wy - h, wy - 20, 4, FAM.drift); B.line(cx + 2, wy - h + 2, cx + 2 + dir * 52, wy - h - 14, Bk[3]); B.line(cx + 3, wy - h + 2, cx + 3 + dir * 52, wy - h - 13, Bk[3]); B.line(cx + 2, wy - h, cx + 2 + dir * 22, wy - h + 24, Rp[2]); B.vline(cx + 2 + dir * 46, wy - h - 12, wy - h + 22, Rp[2]); B.rect(cx + 2 + dir * 46 - 3, wy - h + 22, 6, 6, Bk[2]); } });
  layer(0.6, (B) => { for (let y = wy - 14; y < wy; y++) for (let x = 0; x < W; x++) { if (fb(x, 12, y >> 1) > 0.4 + (wy - y) * 0.012) B.px(x, y, at(Ms, 0.9 + (wy - y) * 0.05 + (x % 7 === 0 ? 0.3 : 0))); } }, { rim: false });
  // water: banded, with the moon's track in short broken runs and a couple of dim lit panes on the far shore
  for (let y = wy; y < H; y++) { const q = (y - wy) / (H - wy); for (let x = 0; x < W; x++) { const row = Math.floor(q * 3 + 0.2), wave = Math.sin(x * 0.12 + y * 1.7) > 0.8 ? 1 : 0; T.px(x, y, at(E.Sk, 1.2 + q * 1.8 + wave * 0.6)); } if (y % 3 === 0) { const mx = 212 + Math.round(Math.sin(y * 0.9) * 4), l = 10 - Math.floor(q * 5); T.hline(mx - l, mx + l, y, E.Mo[0]); } }
  T.rect(60, wy - 14, 6, 8, Wd[2]); T.rect(280, wy - 12, 6, 8, Wd[2]); T.rect(400, wy - 16, 6, 8, Wd[1]);
  ground(T, 3, { seed: 34 }); });

export const tinRoofline = strip(240, { top: 1.0, bot: 4.4, moon: [392, 42, 12], clouds: [[78, 16, 35, 1.0]], stars: 20 }, ({ layer, T, H }) => { const yb = gy(H);
  const sheen = (B, x0, x1, y) => { for (let x = x0 + 2; x < x1 - 4; x += 9 + (x % 4)) B.hline(x, x + 3 + (x % 3), y, Ir[4]); };
  layer(0.62, (B) => { for (const [x0, w, h] of [[0, 90, 90], [96, 70, 106], [172, 110, 84], [290, 80, 110], [376, 136, 96]]) { wall(B, x0, yb - h, x0 + w, yb, { f: FAM.cool, kind: 'board', sd: x0 + 4 }); tinRoof(B, x0, x0 + w, yb - h, { ov: 3 }); } });
  layer(0.28, (B) => {
    const mk = (x0, w, hs, f, roof, door, win, sd, extra) => { const r = ten(B, { far: true, x: x0, w, yb, f, sd, hs, door, win, roof: { k: roof, rise: 14, dir: 1, par: 0 }, chim: extra && extra.chim }); const top = r.sto[r.sto.length - 1]; if (roof === 'tin') sheen(B, top.xl, top.xr, top.y0 - 3); return r; };
    mk(2, 104, [84, 70], FAM.silv, 'tin', { dx: 34, k: 'lintel' }, [[[84, 'pane']], [[24, 'rag'], [66, 'pane'], [92, 'shut1']]], 351, { chim: [[90, 12, 3]] });
    mk(114, 76, [84], FAM.drift, 'tin', { dx: 50, k: 'batten' }, [[[18, 'pane']]], 352);
    mk(198, 128, [84, 70, 44], FAM.silv, 'flat', { dx: 24, k: 'corbel' }, [[[70, 'pane'], [104, 'shut2']], [[24, 'pane', 1], [72, 'pane'], [112, 'bare']], [[40, 'hatch']]], 353, { chim: [[100, 10, 4]] });
    mk(336, 84, [84, 70], FAM.cool, 'shed', { dx: 60, k: 'timber' }, [[[20, 'shut1']], [[24, 'pane'], [60, 'pane']]], 354);
    mk(430, 78, [84, 60], FAM.fresh, 'tin', { dx: 28, k: 'arch' }, [[[60, 'pane']], [[40, 'pane']]], 355); });
  ground(T, 5, { seed: 35 }); });

export const crowdBalconies = strip(256, { top: 1.0, bot: 4.8, moon: [60, 40, 11], clouds: [[96, 22, 36, 1.0]], stars: 16 }, ({ layer, T, H }) => { const yb = gy(H);
  // a balcony: deck 8 thick on brackets reaching past the wall, a rail (plank, rope on posts, or bars) at 34, a door onto it; its front at the storey floor
  const balcony = (B, xl, xr, y, F, kind, sd) => { beam(B, xl - 6, y - 2, xr + 6, y + 6, F, { t: 2 }); for (let x = xl + 6; x < xr - 6; x += 26) { B.rect(x, y + 6, 3, 8, F[1]); B.px(x, y + 14, F[0]); } const ry = y - 34;
    for (let x = xl - 4; x <= xr + 4; x += 22) post(B, x, ry, y - 2, 3, F);
    if (kind === 0) { B.rect(xl - 4, ry, xr - xl + 11, 5, F[2]); B.hline(xl - 4, xr + 6, ry, F[3]); B.hline(xl - 4, xr + 6, ry + 4, F[0]); } else if (kind === 1) { for (let i = 0; i < 3; i++) rope(B, xl - 4, ry + i * 10, xr + 6, ry + i * 10 + 1, 2, Rp[3]); } else { for (let x = xl; x < xr + 4; x += 6) B.vline(x, ry + 2, y - 3, Ir[2]); B.hline(xl - 4, xr + 6, ry + 1, Ir[3]); } };
  layer(0.58, (B) => { ten(B, { far: true, x: 330, w: 150, yb: yb - 3, f: FAM.cool, sd: 361, hs: [84, 70, 60], win: [[[30, 'pane'], [90, 'shut1']], [[20, 'pane'], [70, 'pane'], [120, 'bare']], [[40, 'pane'], [100, 'pane']]], roof: { k: 'flat', par: 4 } }); });
  layer(0.28, (B) => {
    const a = ten(B, { far: true, x: 6, w: 200, yb, f: FAM.silv, sd: 371, hs: [84, 70, 56], door: { dx: 40, k: 'lintel' }, win: [[[100, 'shut1'], [160, 'pane']], [[110, 'pane'], [150, 'rag']], [[30, 'pane'], [100, 'pane', 1], [150, 'shut2']]], roof: { k: 'flat', par: 3 }, chim: [[170, 10, 3]] });
    balcony(B, 20, 120, yb - 84, FAM.drift, 0, 1); door(B, 70, yb - 84, { w: 40, h: 70, k: 'batten', f: FAM.silv, hs: 62 }); balcony(B, 60, 190, yb - 154, FAM.drift, 1, 2); door(B, 96, yb - 154, { w: 40, h: 70, k: 'lintel', f: FAM.silv, hs: 62 });
    const b = ten(B, { far: true, x: 216, w: 110, yb, f: FAM.drift, kind: 'lap', sd: 372, hs: [84, 70, 56], jet: 2, door: { dx: 80, k: 'corbel' }, win: [[[26, 'pane']], [[22, 'pane'], [100, 'shut2']], [[30, 'pane'], [80, 'pane']]], roof: { k: 'gable', rise: 20 } });
    balcony(B, 224, 316, yb - 84, FAM.silv, 2, 3); balcony(B, 222, 290, yb - 154, FAM.silv, 0, 4); door(B, 250, yb - 154, { w: 40, h: 70, k: 'timber', f: FAM.drift, hs: 62 });
    const c = ten(B, { far: true, x: 334, w: 170, yb, f: FAM.silv, sd: 373, hs: [84, 70, 56], jet: 2, door: { dx: 24, k: 'arch', f: FAM.silv }, win: [[[90, 'pane'], [140, 'shut1']], [[20, 'shut2'], [60, 'pane'], [150, 'pane']], [[30, 'pane'], [70, 'bare'], [120, 'pane', 1]]], roof: { k: 'shed', rise: 18, dir: -1 }, chim: [[150, 10, 2]] });
    balcony(B, 372, 488, yb - 84, FAM.drift, 1, 5); door(B, 430, yb - 84, { w: 40, h: 70, k: 'batten', f: FAM.silv, hs: 62 }); balcony(B, 350, 424, yb - 154, FAM.drift, 2, 6); });
  ground(T, 5, { seed: 36 }); });

export const D = [
  { k: 'par_awning_lane', title: 'A lane of low fronts under patched tarpaper awnings, hooded lamps lit dim', paint: awningLane },
  { k: 'par_shutter_wall', title: 'A long wall of closed plank shutters, rain-streaked', paint: shutterWall },
  { k: 'par_drain_puddles', title: 'Foreground fringe: gutter, puddles, rain barrel, crates, rubbish heap', paint: drainPuddles },
  { k: 'par_river_fog', title: 'A far river-fog band with wharf cranes and a moon track', paint: riverFog },
  { k: 'par_tin_roofline', title: 'A moonlit roofline of tin and tarpaper, rain sheen on the ribs', paint: tinRoofline },
  { k: 'par_crowd_balconies', title: 'A crowded balcony wall: plank, rope and bar rails, a few lit panes', paint: crowdBalconies },
];

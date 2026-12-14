// Rookeries parallax, part C: opaque strips 13..18.
//  par_alley_mouth       two leaning walls with a dark alley mouth between them (56 wide, no door), a far wall and a dim pane  - the way in off the lane
//  par_rubble_shanties   tin-and-board shanties on stepped rubble plateaus                                                     - the poorest edge
//  par_roof_gardens      rooftop herb tubs and bean poles on flat roofs of unequal height                                      - a little green on the roofs
//  par_shingle_ridge     old mossed shingle-clad gable ends in a ridge, iron gutters and drainpipes                            - the old part of the district
//  par_crooked_spire     a crooked chapel spire far through smoke over low roofs (lower than the castle)                       - the one tall thing, far
//  par_bridge_lamps      plank bridges slung between tenement fronts, a hung lamp at each end, lit dim                          - the rooftop ways at night
import { strip, ground, smoke, K, Bk, St, Dp, Wd, Ir, Ea, Sk, Cd, Gm, Rg, Rp, Sh, Lf, Gr, FAM, ten, wall, beam, post, tarTop, chimney, pot, rope, sheet, ladder, win, door, tinRoof, at, hash, barrel, crate, gable, pn, fb, W, cloudBand } from './_parallax_kit.mjs';
import { shack } from './_parallax_a.mjs';

const gy = (H) => H - 5;

export const alleyMouth = strip(240, { fogTo: K.St[1], top: 1.0, bot: 4.4, moon: [440, 40, 10], clouds: [[80, 18, 21, 1.0]], stars: 14 }, ({ layer, T, H }) => { const yb = gy(H);
  layer(0.74, (B) => { // the far end of the alley: a blank wall with one dim pane and a rope with a flat cloth, seen between the near walls
    wall(B, 196, yb - 130, 270, yb, { f: FAM.cool, kind: 'board', sd: 201 }); tarTop(B, 196, 270, yb - 130, { f: FAM.cool, sd: 3 }); win(B, 232, yb - 90, { w: 22, h: 28, f: FAM.cool, k: 'pane' }); B.L.push((Q) => K.litPane(Q, 221, yb - 90, 22, 28, 1)); });
  layer(0.3, (B) => {
    ten(B, { far: true, x: 250, w: 250, yb, f: FAM.silv, sd: 211, hs: [84, 70, 46], ex: [[0, 0], [-6, 0], [-12, 0]], door: { dx: 150, k: 'lintel', stoop: 1 }, win: [[[48, 'shut1'], [220, 'pane']], [[30, 'pane'], [80, 'rag'], [180, 'shut2']], [[26, 'pane'], [70, 'bare'], [166, 'pane', 1]]], roof: { k: 'flat', par: 5 }, chim: [[200, 12, 4]] });
    ten(B, { far: true, x: -10, w: 202, yb, f: FAM.brick, kind: 'brick', sd: 212, hs: [84, 70, 48], ex: [[0, 0], [0, 8], [0, 16]], door: { dx: 60, k: 'timber' }, win: [[[130, 'shut1']], [[24, 'pane'], [96, 'pane'], [150, 'rag']], [[40, 'shut2'], [110, 'pane']]], roof: { k: 'shed', rise: 16, dir: -1 } });
    // lashed beams across the alley mouth, high up, and a washing rope tied to bracket hooks on both walls (a flat cloth)
    const ya = yb - 150; beam(B, 198, ya, 250, ya + 4, FAM.silv, { t: 2 }); B.rect(198, ya + 10, 5, 3, Ir[3]); B.rect(246, ya + 11, 5, 3, Ir[3]); rope(B, 202, ya + 11, 247, ya + 12, 4, Rp[3]); sheet(B, 216, ya + 17, 12, 22, Gm, 1.2); });
  ground(T, 5, { seed: 21 }); });

export const rubbleShanties = strip(192, { top: 1.0, bot: 4.6, moon: [250, 44, 11], clouds: [[96, 20, 22, 1.0]], stars: 18 }, ({ layer, T, H }) => { const yb = gy(H);
  const plateaus = [[0, 80, 64], [80, 94, 86], [174, 92, 52], [266, 86, 92], [352, 90, 70], [442, 70, 98]]; // x0, w, height of the plateau over the foot
  layer(0.55, (B) => { for (const [x0, w, h] of plateaus) { const d = (h + 36); wall(B, x0 + 24, yb - d, x0 + w + 24, yb, { f: FAM.drift, kind: 'rubble', sd: x0 + 9 }); B.rect(x0 + 24, yb - d - 2, w, 2, Ea[2]); } });
  layer(0.34, (B) => {
    plateaus.forEach(([x0, w, h], i) => { wall(B, x0, yb - h, x0 + w, yb, { f: FAM.drift, kind: 'rubble', sd: i * 7 + 2 }); B.hline(x0, x0 + w - 1, yb - h, Ea[4]); B.rect(x0, yb - h - 1, w, 1, Ea[3]); // a timber sill beam on the rubble
      beam(B, x0, yb - h - 5, x0 + w, yb - h, FAM.drift, { t: 2 });
      const base = yb - h - 5; if (i % 3 === 0) shack(B, x0 + (i === 0 ? 2 : 6), i === 0 ? 74 : 74 + (i % 2) * 6, base, 80, { f: FAM.drift, door: 20, dk: 'batten', roof: 'tin', win: [[44 + (i % 2) * 12, 'pane', i === 3]], wy: 44 });
      else if (i % 3 === 1) { shack(B, x0 + 2, 36, base, 66, { f: FAM.fresh, roof: 'tar', win: [[18, 'shut1']], wy: 34 }); shack(B, x0 + 40, 52, base, 80, { f: FAM.silv, door: 20, dk: 'lintel', roof: 'tin', wy: 44, pipe: 6 }); }
      else shack(B, x0 + 6, Math.min(80, w - 14), base, 84, { f: FAM.tin, kind: 'tin', door: 18, dk: 'timber', roof: 'tin', win: [[48, 'rag']], wy: 46 }); });
  });
  ground(T, 5, { seed: 22 }); });

// a herb tub (a half barrel with a soil top) and a plant on it; a bean-pole with a climbing run
const tub = (B, cx, yb, w = 26, h = 14, leaf = 3) => { const x0 = Math.round(cx - w / 2); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) B.px(x0 + i, yb - 1 - j, i === 0 ? Bk[1] : i === w - 1 ? Bk[4] : (i % 5 === 0 ? Bk[1] : Bk[3])); B.rect(x0 - 1, yb - 5, w + 2, 2, Ir[3]); B.rect(x0 - 1, yb - h + 1, w + 2, 2, Ir[3]); B.rect(x0 + 1, yb - h - 2, w - 2, 3, Ea[1]);
  for (let k = 0; k < 4; k++) { const px = x0 + 3 + k * Math.floor((w - 6) / 3), ph = 8 + ((k * 5 + leaf) % 5); for (let j = 0; j < ph; j++) B.px(px, yb - h - 2 - j, Gr[1]); B.ell?.(px, yb - h - 2 - ph, 4, 3, null); for (let j = -3; j <= 3; j++) for (let i = -4; i <= 4; i++) if (i * i / 16 + j * j / 9 <= 1) B.px(px + i, yb - h - 2 - ph + j, j < 0 || i > 1 ? Gr[Math.min(5, leaf + 1)] : Gr[leaf]); } };
const beans = (B, x, yb, h) => { post(B, x, yb - h, yb, 3, FAM.drift); post(B, x + 12, yb - h + 6, yb, 3, FAM.drift); for (let y = yb - h + 4; y < yb - 4; y += 6) { const c = (y >> 1) % 3; B.rect(x + 3, y, 9, 2, Gr[1 + (c % 2)]); B.rect(x + 3 + c * 2, y - 1, 3, 1, Gr[3]); } B.hline(x - 1, x + 15, yb - h + 3, Rp[3]); };
export const roofGardens = strip(240, { top: 1.0, bot: 4.4, moon: [100, 34, 10], clouds: [[78, 16, 23, 1.1]], stars: 14 }, ({ layer, T, H }) => { const yb = gy(H);
  layer(0.58, (B) => { ten(B, { far: true, x: 150, w: 120, yb: yb - 4, f: FAM.cool, sd: 231, hs: [84, 70], win: [[[30, 'pane'], [90, 'shut1']], [[24, 'pane'], [70, 'pane']]], roof: { k: 'flat', par: 4 } }); ten(B, { far: true, x: 370, w: 130, yb: yb - 4, f: FAM.silv, sd: 232, hs: [84, 70], win: [[[40, 'rag']], [[20, 'pane'], [80, 'bare']]], roof: { k: 'gable', rise: 18 } }); });
  layer(0.32, (B) => {
    const a = ten(B, { far: true, x: 4, w: 130, yb, f: FAM.silv, sd: 241, hs: [84, 60], door: { dx: 100, k: 'lintel' }, win: [[[24, 'pane'], [58, 'shut1']], [[30, 'pane', 1], [90, 'rag']]], roof: { k: 'flat', par: 0 } }); const ta = a.sto[1].y0 - 6; tub(B, 30, ta, 30, 14, 3); tub(B, 66, ta, 24, 12, 2); beans(B, 100, ta, 34); chimney(B, 122, ta + 1, 14, 16, { pots: 2, sd: 3 });
    const b = ten(B, { far: true, x: 148, w: 96, yb, f: FAM.drift, kind: 'lap', sd: 242, hs: [84, 70, 44], door: { dx: 26, k: 'corbel' }, win: [[[72, 'pane']], [[22, 'pane'], [60, 'shut2']], [[44, 'pane']]], roof: { k: 'flat', par: 0 } }); const tb = b.sto[2].y0 - 6; tub(B, 176, tb, 26, 12, 3); tub(B, 208, tb, 30, 14, 4); B.L.push(() => {});
    const c = ten(B, { far: true, x: 256, w: 110, yb, f: FAM.cool, sd: 243, hs: [84, 70], door: { dx: 78, k: 'timber' }, win: [[[26, 'shut1'], [48, 'pane']], [[20, 'pane'], [60, 'pane'], [92, 'rag']]], roof: { k: 'flat', par: 0 } }); const tc = c.sto[1].y0 - 6; beans(B, 276, tc, 40); beans(B, 304, tc, 30); tub(B, 340, tc, 28, 14, 3);
    const d = ten(B, { far: true, x: 376, w: 130, yb, f: FAM.silv, sd: 244, hs: [84, 70, 50], jet: 2, door: { dx: 36, k: 'batten' }, win: [[[86, 'pane']], [[24, 'pane'], [70, 'shut2'], [112, 'pane']], [[20, 'bare'], [60, 'pane', 1], [104, 'hatch']]], roof: { k: 'flat', par: 0 } }); const td = d.sto[2].y0 - 6; tub(B, 404, td, 26, 12, 2); tub(B, 436, td, 30, 14, 3); chimney(B, 486, td + 1, 16, 14, { pots: 3, sd: 5 }); });
  ground(T, 5, { seed: 23 }); });

export const shingleRidge = strip(224, { top: 1.0, bot: 4.5, moon: [470, 40, 10], clouds: [[86, 20, 24, 1.0]], stars: 16 }, ({ layer, T, H }) => { const yb = gy(H);
  const gut = (B, x0, x1, y) => { for (let x = x0; x < x1; x++) { B.px(x, y, Ir[3]); B.px(x, y + 1, Ir[1]); } B.px(x1 - 1, y, Ir[4]); };
  const pipe = (B, x, y0, y1) => { post(B, x, y0, y1, 4, FAM.tin); for (let y = y0 + 10; y < y1 - 4; y += 22) B.rect(x - 1, y, 6, 2, Ir[4]); };
  layer(0.58, (B) => { ten(B, { far: true, x: 0, w: 96, yb: yb - 4, f: FAM.cool, kind: 'shingle', sd: 251, hs: [84], win: [[[30, 'pane'], [70, 'shut1']]], roof: { k: 'gable', rise: 26 } }); ten(B, { far: true, x: 300, w: 120, yb: yb - 4, f: FAM.cool, kind: 'shingle', sd: 252, hs: [84, 40], win: [[[40, 'pane'], [90, 'pane']], [[60, 'hatch']]], roof: { k: 'gable', rise: 26 } }); });
  layer(0.34, (B) => {
    ten(B, { far: true, x: 6, w: 104, yb, f: FAM.silv, kind: 'shingle', sd: 261, hs: [84, 70], door: { dx: 30, k: 'lintel' }, win: [[[82, 'pane']], [[26, 'pane'], [70, 'shut1']]], roof: { k: 'gable', rise: 30 }, chim: [[92, 14, 3]] }); pipe(B, 8, yb - 150, yb - 4); gut(B, 4, 112, yb - 150);
    ten(B, { far: true, x: 118, w: 70, yb, f: FAM.drift, kind: 'lap', sd: 262, hs: [84, 70, 60], jet: 2, door: { dx: 50, k: 'corbel' }, win: [[[20, 'shut2']], [[24, 'pane'], [54, 'rag']], [[34, 'pane', 1]]], roof: { k: 'flat', par: 4 } });
    ten(B, { far: true, x: 198, w: 136, yb, f: FAM.silv, kind: 'shingle', sd: 263, hs: [84, 70], door: { dx: 100, k: 'arch', f: FAM.silv }, win: [[[26, 'pane'], [58, 'shut1']], [[22, 'pane'], [68, 'pane'], [114, 'rag']]], roof: { k: 'gable', rise: 34 } }); pipe(B, 330, yb - 154, yb - 4); gut(B, 196, 336, yb - 154);
    ten(B, { far: true, x: 344, w: 84, yb, f: FAM.cool, kind: 'board', sd: 264, hs: [84], door: { dx: 24, k: 'timber', stoop: 1 }, win: [[[62, 'pane']]], roof: { k: 'shed', rise: 22, dir: 1 }, chim: [[70, 18, 2]] });
    ten(B, { far: true, x: 436, w: 70, yb, f: FAM.silv, kind: 'shingle', sd: 265, hs: [84, 70], door: { dx: 46, k: 'batten' }, win: [[[16, 'pane']], [[30, 'pane', 1]]], roof: { k: 'gable', rise: 26 } }); });
  ground(T, 5, { seed: 24 }); });

export const crookedSpire = strip(240, { top: 1.0, bot: 4.8, moon: [96, 62, 12], clouds: [[130, 28, 25, 1.0], [176, 24, 26, 1.3]], stars: 22 }, ({ layer, T, H }) => { const yb = gy(H);
  layer(0.74, (B) => { // the chapel: a low nave and a tower whose courses step to the right as it climbs, a spire on it, a flat vane (no cross); smoke drifts across it
    const x0 = 360, tw = 34, nave = 100, lean = (y) => Math.round((yb - 90 - y) * 0.09);
    wall(B, x0 - nave, yb - 90, x0 + 4, yb, { f: FAM.cool, kind: 'lime', sd: 271 }); tarTop(B, x0 - nave, x0 + 4, yb - 90, { f: FAM.cool, sd: 2 }); for (let i = 0; i < 3; i++) win(B, x0 - nave + 20 + i * 30, yb - 70, { w: 14, h: 34, f: FAM.cool, k: 'pane', sill: false });
    wall(B, x0 - 4, yb - 150, x0 + tw + 20, yb, { f: FAM.cool, kind: 'lime', sd: 272, clip: (x, y) => y > yb - 90 || (x >= x0 + lean(y) && x < x0 + tw + lean(y)) });
    for (let y = yb - 90; y > yb - 150; y--) { B.px(x0 + lean(y) - 1, y, FAM.cool[0]); B.px(x0 + tw + lean(y), y, St[4]); } win(B, x0 + 17 + lean(yb - 124), yb - 136, { w: 14, h: 28, f: FAM.cool, k: 'bare', sill: false });
    const sx = x0 + 17 + lean(yb - 150); B.poly([[sx - 18, yb - 150], [sx + 18, yb - 150], [sx + 8, yb - 176], [sx + 2, yb - 200]], FAM.cool[1]); B.vline(sx + 2, yb - 214, yb - 200, Ir[3]); B.hline(sx + 2, sx + 7, yb - 214, Ir[3]); B.rect(sx + 3, yb - 212, 4, 2, Ir[3]); });
  layer(0.62, (B) => { smoke(B, 40, yb - 60, 120, { seed: 4, drift: 0.8, r0: 4, r1: 14 }); smoke(B, 220, yb - 70, 110, { seed: 9, drift: 0.7, r0: 4, r1: 13 }); }, { rim: false });
  layer(0.48, (B) => { ten(B, { far: true, x: 0, w: 100, yb, f: FAM.silv, sd: 281, hs: [84, 70], door: { dx: 30, k: 'lintel' }, win: [[[78, 'pane']], [[24, 'pane', 1], [62, 'shut1']]], roof: { k: 'flat', par: 4 }, chim: [[80, 14, 3]] }); ten(B, { far: true, x: 110, w: 74, yb, f: FAM.drift, sd: 282, hs: [84], door: { dx: 24, k: 'timber' }, win: [[[56, 'pane']]], roof: { k: 'shed', rise: 14, dir: 1 }, chim: [[16, 24, 2]] });
    ten(B, { far: true, x: 192, w: 110, yb, f: FAM.cool, kind: 'lap', sd: 283, hs: [84, 70], door: { dx: 80, k: 'arch', f: FAM.cool }, win: [[[26, 'pane']], [[20, 'pane'], [62, 'pane']]], roof: { k: 'gable', rise: 22 } });
    ten(B, { far: true, x: 330, w: 70, yb, f: FAM.silv, sd: 284, hs: [84], door: { dx: 24, k: 'corbel' }, win: [[[56, 'pane']]], roof: { k: 'shed', rise: 14, dir: -1 }, chim: [[56, 14, 2]] });
    ten(B, { far: true, x: 410, w: 100, yb, f: FAM.drift, kind: 'lap', sd: 285, hs: [84, 70], door: { dx: 70, k: 'lintel' }, win: [[[22, 'pane', 1]], [[24, 'pane'], [64, 'rag']]], roof: { k: 'flat', par: 4 } }); });
  ground(T, 5, { seed: 25 }); });

export const bridgeLamps = strip(256, { top: 1.0, bot: 4.6, moon: [60, 36, 10], clouds: [[90, 20, 27, 1.0]], stars: 18 }, ({ layer, T, H }) => { const yb = gy(H);
  const lampPost = (B, x, y) => { post(B, x, y - 52, y, 4, FAM.drift); B.hline(x, x + 16, y - 52, FAM.drift[3]); B.hline(x, x + 16, y - 51, FAM.drift[0]); B.line(x + 4, y - 40, x + 12, y - 51, FAM.drift[2]); B.vline(x + 16, y - 52, y - 47, Rp[3]); const lx = x + 11; B.rect(lx, y - 47, 11, 17, Ir[3]); B.rect(lx + 1, y - 46, 9, 15, Ir[1]); B.hline(lx - 1, lx + 11, y - 48, Ir[4]); B.rect(lx + 2, y - 31, 7, 2, Ir[4]); B.L.push((Q) => { Q.rect(lx + 2, y - 45, 7, 7, Wd[3]); Q.rect(lx + 2, y - 38, 7, 6, Wd[2]); Q.vline(lx + 5, y - 45, y - 33, Dp[1]); }); };
  const bridge = (B, xa, xb, y, sag = 0, F = FAM.silv) => { const n = xb - xa; beam(B, xa, y, xb, y + 5, F, { t: 3 }); beam(B, xa + 2, y + 5, xb - 2, y + 9, F, { t: 1, noend: true }); for (let x = xa + 6; x < xb - 4; x += 11 + (x % 3)) B.vline(x, y, y + 3, F[0]); for (let x = xa + 2; x < xb; x += 22) { B.vline(x, y + 4, y + 9, Rp[2]); } B.hline(xa, xb - 1, y + 9, F[0]); for (let x = xa + 8; x <= xb - 8; x += 26) post(B, x, y - 32, y, 3, F); B.hline(xa + 8, xb - 8, y - 32, Rp[3]); };
  layer(0.6, (B) => { ten(B, { far: true, x: 188, w: 100, yb: yb - 2, f: FAM.cool, sd: 291, hs: [84, 70, 70], win: [[[30, 'pane']], [[20, 'pane'], [70, 'shut1']], [[50, 'rag']]], roof: { k: 'flat', par: 5 } }); bridge(B, 120, 240, yb - 120, 0, FAM.cool); ten(B, { far: true, x: 330, w: 90, yb: yb - 2, f: FAM.silv, sd: 292, hs: [84, 70], win: [[[28, 'pane']], [[22, 'pane'], [60, 'pane']]], roof: { k: 'gable', rise: 20 } }); });
  layer(0.32, (B) => {
    ten(B, { far: true, x: 0, w: 150, yb, f: FAM.silv, sd: 301, hs: [84, 70, 66], jet: 2, door: { dx: 40, k: 'lintel' }, win: [[[110, 'shut1']], [[24, 'pane'], [66, 'rag'], [112, 'pane']], [[30, 'pane'], [84, 'pane', 1]]], roof: { k: 'flat', par: 5 } });
    ten(B, { far: true, x: 258, w: 118, yb, f: FAM.drift, kind: 'lap', sd: 302, hs: [84, 70, 66], jet: 2, door: { dx: 80, k: 'timber' }, win: [[[26, 'shut2']], [[20, 'pane'], [60, 'pane'], [98, 'bare']], [[36, 'pane'], [86, 'hatch']]], roof: { k: 'shed', rise: 16, dir: 1 }, chim: [[20, 10, 3]] });
    ten(B, { far: true, x: 386, w: 120, yb, f: FAM.cool, sd: 303, hs: [84, 70], door: { dx: 30, k: 'batten' }, win: [[[72, 'pane'], [100, 'pane']], [[24, 'shut1'], [70, 'pane']]], roof: { k: 'flat', par: 4 }, chim: [[90, 12, 2]] });
    // the near bridge: from the top storey of the left tenement to the one across the lane, at the storey floor (deck 8 thick on rope slings), a hung lamp at each end
    const by = yb - 214 + 4; bridge(B, 150, 258, yb - 154, 0, FAM.silv); lampPost(B, 152, yb - 154); lampPost(B, 244, yb - 154); });
  ground(T, 5, { seed: 26 }); });

export const C = [
  { k: 'par_alley_mouth', title: 'Two leaning walls and a dark alley mouth, no door', paint: alleyMouth },
  { k: 'par_rubble_shanties', title: 'Tin-and-board shanties on stepped rubble', paint: rubbleShanties },
  { k: 'par_roof_gardens', title: 'Rooftop herb tubs and bean poles on flat roofs', paint: roofGardens },
  { k: 'par_shingle_ridge', title: 'Old mossed shingle gable ends with iron gutters', paint: shingleRidge },
  { k: 'par_crooked_spire', title: 'A crooked chapel spire far through smoke', paint: crookedSpire },
  { k: 'par_bridge_lamps', title: 'Plank bridges between tenement fronts, hung lamps lit dim', paint: bridgeLamps },
];

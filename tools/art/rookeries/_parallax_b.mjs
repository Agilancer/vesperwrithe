// Rookeries parallax, part B: opaque strips 7..12.
//  par_limewash       lime-wash and lath tenements, plaster spalled to bare lath, three roof kinds                 - the pale faces among the grey boards
//  par_bell_gable     a mission chapel's bell-gable among the roofs (a bell in an open cote, no cross)              - the one civic thing in the slum
//  par_moonroofs      a large low moon over smoke and a far, fogged roofline (mostly sky)                          - the wide sky between buildings
//  par_lane_fronts    a lane of narrow leaning timber fronts, four doorways of four kinds, lamps on brackets        - walking the street
//  par_eaves          a mid band of deep eaves, gutters, drainpipes on straps, rain barrels at their feet           - the wet underside of the roofs
//  par_poles_lines    laundry poles lashed and guyed, lines of flat sheets across a yard, low roofs behind           - the washing yard
import { strip, ground, smoke, flight, K, Bk, St, Dp, Wd, Ir, Ea, Sk, Cd, Gm, Rg, Rp, Sh, Lf, Gr, FAM, ten, wall, beam, post, tarTop, chimney, pot, rope, sheet, shirt, ladder, win, door, tinRoof, at, hash, barrel, crate, gable, pn, fb, W } from './_parallax_kit.mjs';
import { shack } from './_parallax_a.mjs';

const gy = (H) => H - 5;
const streaks = (B, x0, x1, y0, y1, F, n, sd) => { for (let i = 0; i < n; i++) { const x = x0 + 2 + Math.floor(hash(i, sd, 1) * (x1 - x0 - 4)), y = y0 + Math.floor(hash(i, sd, 2) * (y1 - y0) * 0.6), l = 14 + Math.floor(hash(i, sd, 3) * 20); for (let j = 0; j < l && y + j < y1; j++) { B.px(x, y + j, F[0]); B.px(x + 1, y + j, F[1]); } } };

export const limewash = strip(224, { top: 1.0, bot: 4.6, moon: [232, 52, 11], clouds: [[110, 22, 9, 1.0]], stars: 16 }, ({ layer, T, H }) => { const yb = gy(H);
  layer(0.55, (B) => { ten(B, { far: true, x: 60, w: 100, yb: yb - 6, f: FAM.lime, kind: 'lime', sd: 71, hs: [84, 70], win: [[[22, 'pane'], [70, 'shut1']], [[30, 'pane']]], roof: { k: 'gable', rise: 22 } }); ten(B, { far: true, x: 330, w: 130, yb: yb - 6, f: FAM.lime, kind: 'lime', sd: 72, hs: [84, 70, 60], win: [[[22, 'bare']], [[20, 'pane'], [90, 'rag']], [[60, 'pane']]], roof: { k: 'flat', par: 4 } }); });
  layer(0.34, (B) => {
    ten(B, { far: true, x: 2, w: 110, yb, f: FAM.lime, kind: 'lime', sd: 81, hs: [84, 70, 40], jet: 2, door: { dx: 80, k: 'arch' }, win: [[[26, 'shut1']], [[22, 'pane'], [60, 'rag'], [96, 'pane']], [[40, 'pane', 1]]], roof: { k: 'shed', rise: 14, dir: 1 } });
    ten(B, { far: true, x: 122, w: 82, yb, f: FAM.silv, sd: 82, hs: [84, 70], jet: 3, door: { dx: 24, k: 'timber' }, win: [[[62, 'pane']], [[20, 'pane'], [58, 'shut2']]], roof: { k: 'flat', par: 4 }, chim: [[56, 16, 2]] });
    ten(B, { far: true, x: 214, w: 154, yb, f: FAM.lime, kind: 'lime', sd: 83, hs: [84, 70, 44], jet: 2, door: { dx: 108, k: 'lintel' }, win: [[[22, 'pane'], [60, 'shut2'], [148, 'bare']], [[20, 'rag'], [74, 'pane'], [128, 'shut1']], [[30, 'pane'], [84, 'bare'], [134, 'pane', 1]]], roof: { k: 'gable', rise: 22 }, chim: [[14, 10, 3]] });
    ten(B, { far: true, x: 378, w: 62, yb, f: FAM.lime, kind: 'lime', sd: 84, hs: [84, 70], door: { dx: 30, k: 'corbel' }, win: [[], [[30, 'pane']]], roof: { k: 'flat', par: 7 } });
    ten(B, { far: true, x: 448, w: 60, yb, f: FAM.drift, sd: 85, hs: [84, 70, 40], door: { dx: 24, k: 'batten' }, win: [[[48, 'pane']], [[30, 'pane']]], roof: { k: 'tin' } });
  });
  ground(T, 5, { seed: 11 }); });

// the bell-gable: a chapel end (lime, a pointed shallow gable) topped by a cote: two piers, a low arch, a bronze bell hung in it, no cross
const chapel = (B, x0, w, yb, rise) => { const F = FAM.lime, cx = x0 + w / 2;
  ten(B, { far: true, x: x0, w, yb, f: F, kind: 'lime', sd: 91, hs: [96, 40], door: { dx: w / 2, k: 'arch' }, win: [[], [[w / 2 - 22, 'pane'], [w / 2 + 22, 'pane']]], roof: { k: 'gable', rise } });
  const top = yb - 136 - rise, cw = 26; wall(B, cx - cw / 2, top - 22, cx + cw / 2, top + 4, { f: F, kind: 'lime', sd: 92 }); B.rect(cx - 8, top - 16, 16, 20, Dp[0]); B.rect(cx - 6, top - 18, 12, 2, Dp[0]); B.rect(cx - 4, top - 20, 8, 2, Dp[0]);
  for (let j = 0; j < 12; j++) { const hw = 3 + Math.floor(j * 0.5); for (let i = -hw; i <= hw; i++) B.px(cx + i, top - 12 + j, i > hw - 2 ? K.Mo[0] : at(K.Bk, 3.2)); } B.rect(cx - 1, top - 17, 2, 5, Ir[3]); B.px(cx, top - 1, Ir[4]);
  B.poly([[cx - cw / 2 - 2, top - 22], [cx, top - 36], [cx + cw / 2 + 2, top - 22]], F[1]); B.hline(cx - cw / 2 - 2, cx + cw / 2 + 1, top - 22, F[2]); };
export const bellGable = strip(240, { top: 1.0, bot: 4.8, moon: [486, 44, 11], clouds: [[120, 26, 10, 1.0]], stars: 20 }, ({ layer, T, H }) => { const yb = gy(H);
  layer(0.6, (B) => { ten(B, { far: true, x: 200, w: 110, yb: yb - 6, f: FAM.cool, sd: 93, hs: [84, 70, 70], win: [[[30, 'pane']], [[20, 'pane'], [70, 'shut1']], [[50, 'bare']]], roof: { k: 'flat', par: 5 }, chim: [[80, 12, 3]] }); });
  layer(0.38, (B) => {
    ten(B, { far: true, x: 0, w: 120, yb, f: FAM.silv, sd: 94, hs: [84, 70, 60], jet: 2, door: { dx: 30, k: 'lintel' }, win: [[[88, 'pane']], [[24, 'pane'], [64, 'rag'], [100, 'shut1']], [[30, 'bare'], [84, 'pane', 1]]], roof: { k: 'flat', par: 4 }, chim: [[96, 8, 3]] });
    chapel(B, 134, 118, yb, 26);
    ten(B, { far: true, x: 268, w: 96, yb, f: FAM.drift, kind: 'lap', sd: 95, hs: [84, 70], door: { dx: 66, k: 'corbel' }, win: [[[22, 'pane']], [[20, 'shut2'], [60, 'pane']]], roof: { k: 'shed', rise: 18, dir: -1 } });
    ten(B, { far: true, x: 374, w: 80, yb, f: FAM.cool, sd: 96, hs: [84, 70, 70], jet: 3, door: { dx: 24, k: 'batten' }, win: [[[58, 'pane']], [[20, 'pane'], [54, 'rag']], [[40, 'pane']]], roof: { k: 'flat', par: 3 }, chim: [[56, 8, 2]] });
    shack(B, 462, 48, yb, 90, { f: FAM.fresh, door: 20, dk: 'batten', roof: 'tin', wy: 50 }); });
  ground(T, 5, { seed: 12 }); });

export const moonroofs = strip(192, { top: 0.6, bot: 4.9, y1: 150, pow: 1.4, moon: [336, 76, 21], clouds: [[96, 30, 14, 1.0], [132, 24, 15, 1.4]], stars: 26, starsY: 70 }, ({ layer, T, H }) => { const yb = gy(H);
  layer(0.74, (B) => { // a far ragged roofline of unequal blocks and shacks, mostly flat tops with chimney pots
    let x = 0; const row = [[40, 66], [26, 80], [54, 58], [34, 74], [70, 64], [30, 86], [44, 60], [48, 78], [28, 70], [60, 62]]; let k = 0; while (x < W) { const [w, h] = row[k % row.length]; wall(B, x, yb - 20 - h, x + w, yb, { f: FAM.cool, kind: k % 2 ? 'lap' : 'board', sd: k + 3 }); tarTop(B, x, x + w, yb - 20 - h, { f: FAM.cool, sd: k }); if (k % 3 === 0) chimney(B, x + w - 10, yb - 20 - h - 6, 10, 12 + (k % 2) * 8, { pots: 1, sd: k }); x += w + (k % 3); k++; } });
  layer(0.5, (B) => { ten(B, { far: true, x: 20, w: 92, yb, f: FAM.silv, sd: 101, hs: [84], door: { dx: 30, k: 'lintel' }, win: [[[70, 'pane', 1]]], roof: { k: 'gable', rise: 16 }, chim: [[10, 12, 3]] }); ten(B, { far: true, x: 150, w: 70, yb, f: FAM.drift, sd: 102, hs: [84, 50], door: { dx: 24, k: 'timber' }, win: [[], [[34, 'pane']]], roof: { k: 'flat', par: 4 } }); ten(B, { far: true, x: 390, w: 100, yb, f: FAM.silv, sd: 103, hs: [84, 60], door: { dx: 76, k: 'corbel' }, win: [[[26, 'shut1']], [[30, 'pane'], [66, 'rag']]], roof: { k: 'shed', rise: 16, dir: 1 }, chim: [[24, 18, 2]] }); });
  layer(0.5, (B) => { smoke(B, 100, yb - 88, 70, { seed: 3, drift: 0.7, r0: 3, r1: 12 }); smoke(B, 424, yb - 100, 80, { seed: 5, drift: 0.6, r0: 3, r1: 11 }); }, { rim: false });
  ground(T, 5, { seed: 13 }); });

export const laneFronts = strip(208, { fogTo: K.Ea[3], top: 1.0, bot: 4.8, moon: [452, 46, 10], clouds: [[96, 20, 11, 1.0]], stars: 18 }, ({ layer, T, H }) => { const yb = gy(H);
  const lamp = (B, x, y, side) => { B.hline(x, x + 12 * side, y, FAM.tin[2]); B.vline(x + 12 * side, y, y + 3, FAM.tin[2]); const lx = x + 12 * side - 3; B.rect(lx, y + 3, 7, 11, Ir[2]); B.rect(lx + 1, y + 4, 5, 8, Ir[1]); B.hline(lx - 1, lx + 7, y + 2, Ir[3]); B.L.push((Q) => Q.rect(lx + 2, y + 5, 3, 6, Wd[2])); };
  layer(0.6, (B) => { ten(B, { far: true, x: 90, w: 110, yb: yb - 4, f: FAM.cool, sd: 111, hs: [84, 70], win: [[[30, 'pane'], [80, 'shut1']], [[20, 'pane'], [70, 'pane']]], roof: { k: 'gable', rise: 20 } }); ten(B, { far: true, x: 360, w: 120, yb: yb - 4, f: FAM.silv, sd: 112, hs: [84, 70], win: [[[40, 'rag']], [[30, 'pane'], [80, 'bare']]], roof: { k: 'flat', par: 5 } }); });
  layer(0.34, (B) => {
    ten(B, { far: true, x: 8, w: 68, yb, f: FAM.silv, sd: 121, hs: [84, 70, 56], ex: [[0, 0], [-4, 3], [-9, 6]], door: { dx: 24, k: 'lintel' }, win: [[[52, 'pane']], [[24, 'rag']], [[30, 'shut1']]], roof: { k: 'shed', rise: 16, dir: -1 } });
    ten(B, { far: true, x: 86, w: 88, yb, f: FAM.drift, kind: 'lap', sd: 122, hs: [84, 70], ex: [[0, 0], [-3, 6]], door: { dx: 60, k: 'timber', stoop: 1 }, win: [[[16, 'shut2']], [[22, 'pane'], [66, 'pane', 1]]], roof: { k: 'flat', par: 3 }, chim: [[70, 16, 2]] }); lamp(B, 86 + 82, yb - 110, 1);
    ten(B, { far: true, x: 186, w: 74, yb, f: FAM.lime, kind: 'lime', sd: 123, hs: [84, 70, 70], ex: [[0, 0], [2, -2], [5, -4]], door: { dx: 22, k: 'corbel' }, win: [[[56, 'pane']], [[34, 'pane']], [[22, 'bare'], [52, 'pane']]], roof: { k: 'gable', rise: 18 } });
    ten(B, { far: true, x: 272, w: 112, yb, f: FAM.brick, kind: 'brick', sd: 124, hs: [84, 70], ex: [[0, 0], [-4, 4]], door: { dx: 80, k: 'batten' }, win: [[[24, 'shut1'], [50, 'pane']], [[20, 'pane'], [56, 'rag'], [96, 'pane']]], roof: { k: 'flat', par: 5 }, chim: [[24, 14, 3]] }); lamp(B, 272 + 4, yb - 110, -1);
    ten(B, { far: true, x: 396, w: 60, yb, f: FAM.fresh, sd: 125, hs: [84, 70], door: { dx: 34, k: 'arch' }, win: [[], [[30, 'pane']]], roof: { k: 'tin' } });
    ten(B, { far: true, x: 462, w: 46, yb, f: FAM.cool, sd: 126, hs: [84, 70, 70], ex: [[0, 0], [-2, 2], [-5, 3]], win: [[[30, 'pane']], [[22, 'pane']], [[24, 'shut2']]], roof: { k: 'flat', par: 3 } }); });
  ground(T, 5, { seed: 14 }); });

export const eaves = strip(176, { fogTo: K.Lf[3], top: 1.0, bot: 4.4, moon: [60, 30, 9], clouds: [[70, 16, 12, 1.1]], stars: 14 }, ({ layer, T, H }) => { const yb = gy(H);
  layer(0.3, (B) => { // fronts cut at the second storey: deep eaves (8..10 out), a gutter and drainpipes on straps; the upper wall lit only at the right
    [[112, 70, FAM.lime, 10, 2], [186, 130, FAM.drift, 9, 3], [320, 84, FAM.silv, 10, 4], [408, 74, FAM.brick, 8, 5], [-30, 142, FAM.silv, 8, 1]].forEach(([x0, w, f, ov, sd], i) => { const top = 36 + (i % 3) * 14;
      wall(B, x0, top, x0 + w, yb, { f, kind: f === FAM.lime ? 'lime' : f === FAM.brick ? 'brick' : i % 2 ? 'lap' : 'board', sd: sd * 5 }); // eave: a board 4 thick, projecting, over a drip board, the gutter a thin iron strip with an end cap
      beam(B, x0 - ov, top - 4, x0 + w + ov, top + 3, f, { t: 1 }); for (let x = x0 - ov; x < x0 + w + ov; x++) { B.px(x, top - 5, Bk[2]); B.px(x, top - 6, Bk[1]); B.px(x, top + 4, Ir[2]); B.px(x, top + 5, Ir[1]); } B.px(x0 + w + ov - 1, top + 4, Ir[4]);
      for (let x = x0 - ov + 4; x < x0 + w + ov - 4; x += 12) B.rect(x, top + 3, 3, 4, f[0]); // rafter ends under the eave
      const pipes = [x0 + 6 + (i * 5) % 11, x0 + w - 8 - (i * 3) % 9]; for (const px of i % 2 ? [pipes[0]] : pipes) { post(B, px, top + 4, yb - 4, 5, FAM.tin); for (let y = top + 16; y < yb - 6; y += 24) B.rect(px - 1, y, 7, 2, Ir[4]); B.rect(px - 1, top + 3, 7, 4, Ir[3]); B.rect(px - 2, yb - 8, 9, 3, Ir[3]); }
      const wy = top + 22; for (const [dx, k] of [[Math.round(w * 0.3), i % 2 ? 'shut1' : 'pane'], [Math.round(w * 0.66), i % 3 ? 'rag' : 'bare']]) if (dx > 14 && dx < w - 14) win(B, x0 + dx, wy, { w: 22, h: 28, f, k }); if (i === 2) B.L.push((Q) => K.litPane(Q, x0 + 60 - 11, wy, 22, 28, 1));
      const dx = i === 3 ? 44 : w - 44 - (i % 2) * 6; if (i !== 1 && i !== 3) barrel(B, dx < w / 2 ? x0 + w - 18 : x0 + 18, yb, 30, 32); door(B, x0 + dx, yb, { w: 40, h: 70, k: ['lintel', 'batten', 'corbel', 'timber', 'arch'][i], f, hs: 62 }); }); });
  ground(T, 5, { seed: 15 }); });

export const polesLines = strip(200, { top: 1.0, bot: 4.6, moon: [180, 50, 10], clouds: [[100, 20, 13, 1.0]], stars: 16 }, ({ layer, T, H }) => { const yb = gy(H);
  layer(0.5, (B) => { ten(B, { far: true, x: 0, w: 130, yb: yb - 2, f: FAM.cool, sd: 131, hs: [84, 70], win: [[[30, 'pane'], [90, 'shut1']], [[20, 'pane'], [60, 'rag'], [100, 'pane']]], roof: { k: 'flat', par: 4 } }); ten(B, { far: true, x: 200, w: 96, yb: yb - 2, f: FAM.silv, sd: 132, hs: [84], door: { dx: 30, k: 'lintel' }, win: [[[72, 'pane']]], roof: { k: 'shed', rise: 18, dir: 1 }, chim: [[80, 20, 2, 14]] }); ten(B, { far: true, x: 340, w: 172, yb: yb - 2, f: FAM.drift, kind: 'lap', sd: 133, hs: [84, 70], win: [[[26, 'shut2'], [84, 'pane'], [150, 'bare']], [[40, 'pane'], [110, 'pane', 1]]], roof: { k: 'gable', rise: 22 } }); });
  layer(0.26, (B) => { // lashed poles (two poles crossed at the top and bound, guyed with rope), lines between their heads, flat sheets and small cloths on the lines
    const poles = [[16, 146], [120, 140], [196, 150], [312, 142], [404, 148], [490, 140]]; // x, height
    for (const [x, h] of poles) { post(B, x, yb - h, yb, 4, FAM.drift); post(B, x - 3, yb - h + 8, yb - h + 12, 10, FAM.silv); B.rect(x - 1, yb - h + 6, 6, 3, Rp[3]); B.line(x + 2, yb - h + 10, x + 22, yb - 2, Rp[2]); }
    for (let i = 0; i < poles.length; i++) { const [xa, ha] = poles[i], [xb, hb] = poles[(i + 1) % poles.length], xb2 = xb + (i === poles.length - 1 ? W : 0), ya = yb - ha + 10, yb2 = yb - hb + 10, n = Math.round((xb2 - xa) / 14);
      rope(B, xa + 2, ya, xb2 + 2, yb2, 5, Rp[3]); for (let j = 1; j < n; j++) { const t = j / n, x = Math.round(xa + 2 + (xb2 - xa) * t), y = Math.round(ya + (yb2 - ya) * t + 4 * 5 * t * (1 - t)) + 1; if ((j + i) % 4 === 3) continue; const k = (i * 3 + j) % 4; if (k === 0) sheet(B, x - 6, y, 13, 30, Gm, 1.4, { f: j }); else if (k === 1) sheet(B, x - 5, y, 11, 24, Sh, 1.3, { f: j }); else if (k === 2) sheet(B, x - 4, y, 9, 14, Rg, 1.8, { f: j }); else shirt(B, x - 6, y, Gm, 1.0); } }
    barrel(B, 70, yb, 32, 34); crate(B, 252, yb, 26, 24); crate(B, 440, yb, 28, 26); });
  ground(T, 5, { seed: 16 }); });

export const B = [
  { k: 'par_limewash', title: 'Lime-wash and lath tenements, spalled to bare lath', paint: limewash },
  { k: 'par_bell_gable', title: 'A mission chapel bell-gable among the roofs', paint: bellGable },
  { k: 'par_moonroofs', title: 'A large low moon over smoke and a far roofline', paint: moonroofs },
  { k: 'par_lane_fronts', title: 'A lane of narrow leaning timber fronts, bracket lamps', paint: laneFronts },
  { k: 'par_eaves', title: 'Deep eaves, gutters and drainpipes, rain barrels', paint: eaves },
  { k: 'par_poles_lines', title: 'Lashed laundry poles and lines of flat sheets', paint: polesLines },
];

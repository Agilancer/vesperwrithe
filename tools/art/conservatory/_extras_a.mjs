// Thorn Conservatory extras, part a: the decals. Every mark has its cause in it or under it (a split lead flashing, a bolt, a glazing
// rail, a soot door, a knocked pot); none carries an outline.
//
// Extras roster (23):
//   decals (a): ex_algae_streaks, ex_rust_weep_bolt, ex_condensation_runs, ex_flaking_paint, ex_soil_spill, ex_pane_crack, ex_joint_moss,
//               ex_water_stain, ex_stove_scorch, ex_frond_drift
//   trims (b):  ex_iron_door_frame (72 x 42 clear, fanlight over), ex_ridge_cresting, ex_gutter_downpipe, ex_edging_end, ex_pipe_flange_run,
//               ex_bracket_cap
//   columns (c): ex_leaf_column, ex_briar_column, ex_flue_pier, ex_lattice_pier, ex_standpipe_column
//   lights (c): ex_glasshouse_lamp (wall, flame 76 over the floor), ex_stoker_lantern (hung from a purlin clamp)
import { D, blob, H, hl, vl, rc, on, line, box, bolt, flake, compost, pot, leaflet, idx, cylTone,
  DP, ST, IR, BK, GR, LF, MS, MO, FS, DT, RU, RB, BN, LD, PW, TC, VG } from './_extras_kit.mjs';

// a torn strip of lead flashing along the head of a mark (the cause of the water): lit top, a dark lapped foot, a split where it leaks
function flashing(img, x, y, w, split) { for (let i = 0; i < w; i++) { if (split != null && (i === split || i === split + 1)) { img.px(x + i, y + 2, LD[1]); continue; }
  img.px(x + i, y, LD[4]); img.px(x + i, y + 1, LD[3]); img.px(x + i, y + 2, i % 9 === 4 ? LD[1] : LD[2]); }
  if (split != null) { img.px(x + split - 1, y + 3, LD[2]); img.px(x + split + 2, y + 3, LD[1]); } }

// a run of water or growth down a wall: from (x, y) for len, 2 px at the head thinning to 1, stepping sideways now and then
function run(img, x, y, len, cols, seed, o = {}) { let X = x; for (let j = 0; j < len; j++) { if (j > 3 && j % 7 === 0 && H(j, seed, 2) > 0.55) X += H(j, seed, 3) > 0.5 ? 1 : -1;
  const v = j / len, c = cols[Math.min(cols.length - 1, Math.floor(v * cols.length))]; img.px(X, y + j, c); if (j < len * (o.head ?? 0.45)) img.px(X + 1, y + j, c); }
  if (o.bead) { img.px(X, y + len, o.bead[0]); img.px(X + 1, y + len, o.bead[0]); img.px(X, y + len + 1, o.bead[1]); img.px(X + 1, y + len + 1, o.bead[1]); } return X; }

// ---- 1. green algae furred down a wall under a split lead flashing: a cushion where it leaks, streaks under it fading
const algae = D('ex_algae_streaks', 'Algae streaks under a split flashing', 'wall', 40, 54, (img) => {
  flashing(img, 0, 0, 40, 23);
  blob(img, 24, 6, 6, 3, 4, (x, y, d) => img.px(x, y, d < 0.5 ? GR[2] : d < 0.8 ? GR[1] : LF[2]));
  for (const [x, len, s] of [[22, 46, 1], [25, 38, 2], [19, 28, 3], [28, 22, 4], [15, 16, 5], [32, 13, 6]]) run(img, x, 6, len, [GR[2], GR[1], LF[3], LF[2], LF[1]], s, { head: 0.5 });
  for (const [x, len, s] of [[6, 10, 7], [10, 7, 8]]) run(img, x, 3, len, [LF[3], LF[2], LF[1]], s, { head: 0.4 });
  for (const [x, y] of [[23, 4], [26, 5], [21, 5]]) { img.px(x, y, GR[3]); img.px(x + 1, y, GR[3]); }
}, { ol: false });

// ---- 2. a rust weep from a bolt: a square nut on its washer, the weep widening down the wall, two drip fingers
const rustBolt = D('ex_rust_weep_bolt', 'Rust weeping from a bolt', 'wall', 16, 42, (img) => {
  blob(img, 8, 8, 6, 5, 3, (x, y, d) => { if (d > 0.7) img.px(x, y, RU[0]); });
  for (let j = 0; j < 29; j++) { const v = j / 29, hw = 1.4 + Math.sin(v * Math.PI) * 1.4 + (H(j >> 2, 1, 6) - 0.5) * 0.9, cx = 8 + (H(j >> 3, 2, 6) - 0.5) * 1.2;
    for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - cx + hw) / (2 * hw); img.px(x, 11 + j, j < 5 ? (u > 0.55 ? RU[2] : RU[1]) : v < 0.6 ? (u > 0.6 ? RU[1] : RU[0]) : u > 0.45 ? RU[0] : DT[0]); } }
  run(img, 6, 40, 1, [DT[0]], 1); for (const [x, y0, len] of [[6, 36, 4], [10, 34, 5]]) { vl(img, x, y0, len, RU[0]); rc(img, x, y0 + len, 2, 2, RU[1]); img.px(x + 1, y0 + len, RU[2]); }
  // washer, nut and the bolt's end
  for (let y = 3; y < 12; y++) for (let x = 3; x < 13; x++) { const d = Math.hypot(x + 0.5 - 8, y + 0.5 - 7.5); if (d > 4.8) continue; const lit = (x + 0.5 - 8) * 0.6 - (y + 0.5 - 7.5) * 0.8; img.px(x, y, idx(IR, d > 3.6 ? (lit > 0.8 ? 3 : lit < -0.8 ? 1 : 2) : 2)); }
  box(img, 6, 5, 5, 5, IR, 2, { hi: 2 }); bolt(img, 7, 6, IR, 3); img.px(9, 9, RU[1]); img.px(10, 9, RU[2]);
}, { ol: false });

// ---- 3. condensation running off a glazing rail: the rail's foot with its putty, a damp band under it, runs with beads at their ends
const condensation = D('ex_condensation_runs', 'Condensation runs off a glazing rail', 'wall', 38, 46, (img) => {
  for (let i = 0; i < 38; i++) { img.px(i, 0, PW[4]); img.px(i, 1, PW[3]); img.px(i, 2, PW[2]); img.px(i, 3, i % 11 === 5 ? DP[2] : DT[2]); }
  flake(img, 0, 0, 38, 3, { seed: 5, dens: 0.18, cw: 4, ch: 2 });
  blob(img, 19, 6, 19, 2.6, 7, (x, y, d) => { if (y > 3) img.px(x, y, d < 0.6 ? DP[2] : ST[1]); }, 0.45);
  for (const [x, len, s] of [[4, 18, 1], [9, 34, 2], [14, 12, 3], [20, 39, 4], [25, 22, 5], [31, 30, 6], [35, 9, 7]]) run(img, x, 6, len, [ST[1], DP[2], DP[2]], s, { head: 0.12, bead: [MS[1], DP[2]] });
  for (const [x, y] of [[9, 20], [20, 18], [31, 14]]) { img.px(x, y, MS[1]); img.px(x + 1, y, MO[0]); img.px(x, y + 1, DP[2]); img.px(x + 1, y + 1, MS[0]); }
}, { ol: false });

// ---- 4. white paint flaking off an iron plate: the paint's broken skin, bare black iron with rust blooming under it, lit curled lips
const flaking = D('ex_flaking_paint', 'Flaking white paint on iron', 'wall', 44, 34, (img) => {
  blob(img, 22, 17, 21, 15, 11, (x, y, d) => { img.px(x, y, idx(PW, d < 0.35 ? 2 : d < 0.75 ? 2 : 1)); }, 0.42);
  flake(img, 0, 0, 44, 34, { seed: 9, dens: 0.34, cw: 5, ch: 3 });
  blob(img, 15, 21, 7, 5, 3, (x, y, d) => { img.px(x, y, d < 0.45 ? RU[1] : d < 0.7 ? IR[1] : IR[2]); }, 0.45);
  blob(img, 30, 10, 5, 3.5, 6, (x, y, d) => { img.px(x, y, d < 0.4 ? RU[0] : IR[1]); }, 0.4);
  for (const [x, y] of [[13, 15], [20, 16], [28, 6], [34, 7]]) { img.px(x, y, BN[1]); img.px(x + 1, y, BN[2]); img.px(x + 2, y, BN[1]); }
  for (const [x, y] of [[12, 27], [18, 27], [29, 14]]) { img.px(x, y, DP[1]); img.px(x + 1, y, DP[1]); }
  for (let j = 0; j < 7; j++) { img.px(15, 26 + j, j < 3 ? RU[1] : RU[0]); if (j < 4) img.px(16, 26 + j, RU[0]); }
}, { ol: false });

// ---- 5. a knocked pot's soil across the floor: the spill, the broken pot's shards (a rim curve on edge, a flat one), the seedling out
const soilSpill = D('ex_soil_spill', 'Soil spilled from a broken pot', 'floor', 48, 12, (img) => { const F = 11;
  compost(img, 3, F, 38, 5, { seed: 4 }); compost(img, 30, F, 14, 3, { seed: 7 });
  // the rim shard on its edge, its curve lit on the east
  for (let j = 0; j < 7; j++) for (let i = 0; i < 8; i++) { const u = i / 7, top = 2 + Math.round(Math.pow(Math.abs(u - 0.6) * 2, 2) * 2); if (j < top - 1 || (i === 0 && j < 4)) continue; img.px(9 + i, F - 9 + j + 1, idx(TC, j <= top ? 3 : i > 5 ? 2 : 1)); }
  hl(img, 11, F - 7, 5, TC[4]); // the rim's roll
  // a flat shard and crocks
  for (let i = 0; i < 7; i++) { img.px(28 + i, F - 1, TC[1]); img.px(29 + i, F - 2, i < 5 ? TC[3] : TC[2]); }
  rc(img, 40, F - 2, 3, 2, TC[2]); img.px(42, F - 2, TC[3]);
  // the seedling out of its pot, its root ball still in a crumb of soil, two leaves fallen over
  rc(img, 20, F - 4, 4, 3, DT[1]); img.px(23, F - 4, DT[2]); line(img, 23, F - 5, 26, F - 7, GR[2]); leaflet(img, 28, F - 8, 1, -0.2, 4, 2.2, 3); leaflet(img, 26, F - 9, 0.2, -1, 3, 2, 2);
}, {});

// ---- 6. a crack across a pane: a stone's star at the strike, a small shard gone, one long crack run off to the corner
const paneCrack = D('ex_pane_crack', 'A crack across a pane', 'wall', 34, 40, (img) => { const cx = 21, cy = 13;
  const crack = (pts) => { for (let k = 0; k + 1 < pts.length; k++) { const [x0, y0] = pts[k], [x1, y1] = pts[k + 1]; line(img, x0, y0, x1, y1, DP[0]); if (k === 0) line(img, x0 + 1, y0 - 1, Math.round((x0 + x1) / 2) + 1, Math.round((y0 + y1) / 2) - 1, MS[1]); } };
  crack([[cx, cy], [cx + 6, cy - 5], [cx + 11, cy - 9]]); crack([[cx, cy], [cx - 7, cy - 4], [cx - 12, cy - 9]]); crack([[cx, cy], [cx + 8, cy + 4], [cx + 12, cy + 9]]);
  crack([[cx, cy], [cx - 4, cy + 7], [cx - 9, cy + 15], [cx - 13, cy + 21], [cx - 17, cy + 26], [cx - 20, cy + 33], [cx - 21, cy + 38]]);
  crack([[cx, cy], [cx + 1, cy - 8], [cx + 3, cy - 12]]);
  for (let a = -0.4; a < 2.6; a += 0.08) { const X = Math.round(cx + Math.cos(a) * 5), Y = Math.round(cy - Math.sin(a) * 4.4); img.px(X, Y, a < 1.2 ? MS[1] : DP[0]); }
  for (const [x, y] of [[cx - 1, cy - 1], [cx, cy - 1], [cx - 1, cy], [cx, cy], [cx + 1, cy], [cx, cy + 1]]) img.px(x, y, DP[0]);
  img.px(cx + 1, cy - 1, MO[0]); img.px(cx + 2, cy - 1, MS[1]);
}, { ol: false });

// ---- 7. moss in the floor's tile joints: a cushion in each joint, a run of liverwort along the wet foot, one fern sporeling up out of a joint
const jointMoss = D('ex_joint_moss', 'Moss in the tile joints', 'floor', 62, 10, (img) => { const F = 9;
  for (const [x, w, h, s] of [[2, 5, 3, 1], [14, 4, 2, 2], [26, 6, 3, 3], [38, 4, 2, 4], [50, 6, 4, 5], [59, 3, 2, 6]]) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, th = Math.max(1, Math.round(h * Math.sin(u * Math.PI) * (0.8 + 0.4 * H(i, s, 2)))); for (let j = 0; j < th; j++) img.px(x + i, F - j, j === th - 1 ? (u > 0.45 ? GR[3] : GR[2]) : j === 0 ? LF[2] : GR[1]); }
  for (let x = 6; x < 52; x++) if (H(x >> 1, 3, 9) > 0.55) { img.px(x, F, LF[2]); if (H(x >> 1, 4, 9) > 0.7) img.px(x, F - 1, LF[3]); }
  // the sporeling: a curled crozier and two small fronds
  vl(img, 53, F - 7, 4, LF[2]); for (const [x, y, ux, uy] of [[51, F - 6, -1, -0.3], [55, F - 5, 1, -0.4]]) leaflet(img, x, y, ux, uy, 4, 2, 3);
  img.px(53, F - 8, GR[2]); img.px(54, F - 8, GR[3]); img.px(54, F - 7, GR[2]);
}, { ol: false });

// ---- 8. a tide-marked water stain under a torn flashing: its rings drying back, the darker heart, dribbles under
const waterStain = D('ex_water_stain', 'Water stain under a torn flashing', 'wall', 42, 50, (img) => {
  flashing(img, 4, 0, 32, 17);
  const foot = (x) => 38 + Math.round(H(x >> 2, 1, 5) * 5 + Math.sin(x * 0.45) * 1.5);
  for (let y = 3; y < 46; y++) for (let x = 0; x < 42; x++) { const v = Math.min(1, (y - 3) / 30), hw = 2.5 + Math.sqrt(v) * 13, cx = 19, u = Math.abs(x + 0.5 - cx) / hw, fy = foot(x);
    if (u > 1 || y > fy) continue; const e = Math.min(1 - u, (fy - y) / 6);
    const fe = fy - y; img.px(x, y, fe < 1 ? DT[1] : fe === 4 && u < 0.8 ? DT[1] : u > 0.93 ? DT[1] : y < 13 && u < 0.45 ? BK[1] : DT[0]); }
  run(img, 19, 44, 3, [DT[0], DT[0]], 3, { head: 0.5 });
}, { ol: false });

// ---- 9. scorch over a stove's soot door: the little iron door in the wall, the soot fanning up from its head, browned at its edges
const scorch = D('ex_stove_scorch', 'Scorch over a stove door', 'wall', 30, 46, (img) => {
  blob(img, 15, 18, 11, 17, 6, (x, y, d) => { if (y > 34) return; const near = (34 - y) / 34; img.px(x, y, d > 0.84 ? DT[0] : d > 0.66 ? ST[1] : near < 0.3 || (d < 0.35 && near < 0.55) ? DP[0] : DP[1]); }, 0.4);
  for (let y = 27; y < 35; y++) { const hw = 4 + (34 - y) * 0.4; for (let x = Math.round(15 - hw); x < Math.round(15 + hw); x++) img.px(x, y, Math.abs(x + 0.5 - 15) > hw - 1 ? DP[1] : DP[0]); }
  for (const [x, y] of [[9, 9], [19, 5], [13, 13], [20, 15]]) { if (img.a(x, y)) { img.px(x, y, ST[1]); img.px(x + 1, y, ST[1]); img.px(x, y + 1, DP[2]); } }
  // the soot door: a frame, its plate, a hinge west, a turn-button east
  box(img, 8, 34, 14, 11, IR, 1, { hi: 1 }); box(img, 10, 36, 10, 7, IR, 2, { hi: 2 }); hl(img, 10, 42, 10, IR[1]);
  rc(img, 9, 37, 2, 2, IR[3]); rc(img, 9, 40, 2, 2, IR[3]); img.px(18, 38, IR[4]); img.px(19, 38, IR[3]); img.px(18, 39, IR[3]); img.px(19, 39, IR[2]);
  hl(img, 11, 35, 8, DP[0]); hl(img, 8, 45, 14, DP[0]);
}, { ol: false });

// ---- 10. a drift of shed fronds: a dry palm fan on its stalk, two browned fern fronds curled, glass grit and putty crumbs swept in with them
const frondDrift = D('ex_frond_drift', 'Drift of shed fronds and glass grit', 'floor', 66, 12, (img) => { const F = 11;
  // the palm's stalk lying along the floor and its dry fan, the segments split
  for (let i = 0; i < 26; i++) { const y = F - 1 - Math.round(Math.sin(i / 25 * 2.2) * 1.5); img.px(8 + i, y, i % 6 === 2 ? DT[2] : DT[3]); img.px(8 + i, y + 1, DT[1]); }
  for (let k = 0; k < 7; k++) { const a = Math.PI * (0.62 + k * 0.07), len = 9 + (k % 2) * 2; for (let s = 1; s < len; s++) { const X = Math.round(8 - Math.cos(a) * -s * 0.9 - s * 0.55), Y = Math.round(F - 2 - Math.sin(a) * s * 0.75); img.px(X, Y, s > len - 3 ? RB[2] : k % 2 ? DT[2] : DT[3]); if (s < len - 2 && k % 3 === 0) img.px(X + 1, Y, DT[2]); } }
  // two fern fronds browned and curled at the tip
  for (const [x0, dir, n, s] of [[36, 1, 14, 1], [52, -1, 11, 2]]) { for (let i = 0; i < n; i++) { const X = x0 + i * dir, Y = F - Math.round(Math.sin(i / n * Math.PI) * 3); img.px(X, Y, DT[1]); if (i % 2 === 0 && i < n - 2) { img.px(X, Y - 1, i % 4 === 0 ? DT[3] : RB[2]); img.px(X, Y + 1 > F ? Y : Y + 1, DT[2]); img.px(X + dir, Y - 2, DT[2]); } }
    const X = x0 + n * dir, Y = F - 1; img.px(X, Y, DT[1]); img.px(X + dir, Y - 1, DT[2]); img.px(X, Y - 2, DT[2]); }
  // glass grit swept with them (pairs, catching the moon) and putty crumbs
  for (const [x, y] of [[30, F], [47, F], [60, F - 1], [3, F]]) { img.px(x, y, MS[1]); img.px(x + 1, y, MO[0]); }
  for (const [x, y] of [[33, F], [57, F], [44, F]]) { img.px(x, y, DT[2]); img.px(x + 1, y, DT[1]); }
}, {});

export const ITEMS = [algae, rustBolt, condensation, flaking, soilSpill, paneCrack, jointMoss, waterStain, scorch, frondDrift];

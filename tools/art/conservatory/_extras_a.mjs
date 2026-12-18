// Thorn Conservatory extras, part a: the decals. Every mark has its cause in it or under it (a split lead flashing, a bolt, a glazing
// rail, a soot door, a knocked pot); none carries an outline.
//
// Extras roster (27):
//   decals (a): ex_algae_streaks, ex_rust_weep_bolt, ex_condensation_runs, ex_flaking_paint, ex_soil_spill, ex_pane_crack, ex_joint_moss,
//               ex_water_stain, ex_stove_scorch, ex_frond_drift
//   trims (b):  ex_iron_door_frame (73 x 42 clear, fanlight over), ex_ridge_cresting, ex_gutter_downpipe (floor, into a gully), ex_edging_end,
//               ex_pipe_flange_run, ex_bracket_cap
//   columns (c): ex_leaf_column, ex_briar_column, ex_flue_pier, ex_lattice_pier, ex_standpipe_column
//   lights (c): ex_glasshouse_lamp (wall, flame 76 over the floor), ex_stoker_lantern (hung from a purlin clamp)
//   briar and glass (d): ex_cane_rising, ex_cane_branch, ex_cane_snapped (wall), ex_wiped_glass (a decal, no outline)
import { D, blob, H, hl, vl, rc, on, line, box, bolt, flake, compost, pot, leaflet, idx, cylTone,
  DP, ST, IR, BK, GR, LF, MS, MO, FS, DT, RU, RB, BN, LD, PW, TC, VG, EA, E } from './_extras_kit.mjs';
const LM = E.limeH;

// a run of water or growth down a wall: from (x, y) for len, 2 px at the head thinning to 1, stepping sideways now and then
function run(img, x, y, len, cols, seed, o = {}) { let X = x; for (let j = 0; j < len; j++) { if (j > 3 && j % 7 === 0 && H(j, seed, 2) > 0.55) X += H(j, seed, 3) > 0.5 ? 1 : -1;
  const v = j / len, c = cols[Math.min(cols.length - 1, Math.floor(v * cols.length))]; img.px(X, y + j, c); if (j < len * (o.head ?? 0.45)) img.px(X + 1, y + j, c); }
  if (o.bead) { img.px(X, y + len, o.bead[0]); img.px(X + 1, y + len, o.bead[0]); img.px(X, y + len + 1, o.bead[1]); img.px(X + 1, y + len + 1, o.bead[1]); } return X; }

// the flue brick's joints as the surfaces lay them (8 px courses, stretchers 16, a header course every fourth, joints 1 px): a mark on that
// brick leaves them open, so the wall's own mortar shows through it (soot and damp sit on the brick faces). brickAt -> [brick, course] or null
const brickAt = (x, y) => { const r = Math.floor(y / 8), j = ((y % 8) + 8) % 8; if (j === 7) return null; const head = r % 4 === 3, L = head ? 8 : 16, off = head ? 4 : (r % 2) * 8, xx = x - off + 64, kx = xx % L; return kx === L - 1 ? null : [Math.floor(xx / L), r]; };

// ---- 1. green algae furred down a wall from under a sill (the cause is whatever ledge, transom or flashing it is set under): the fur thickest
// where the water first spreads along the top, then streaks of different lengths, each starting at row 0, 2 px at the head thinning to 1
const algae = D('ex_algae_streaks', 'Algae streaks down from a leaking sill', 'wall', 40, 52, (img) => {
  for (let x = 3; x < 37; x++) { const u = (x - 3) / 33, d = Math.round(1 + 3 * Math.sin(u * Math.PI) * (0.6 + 0.6 * H(x >> 1, 1, 4))); for (let j = 0; j < d; j++) img.px(x, j, j === 0 ? (H(x >> 1, 2, 4) > 0.5 ? GR[2] : GR[3]) : j === d - 1 ? LF[3] : GR[2]); }
  for (const [x, len, s] of [[21, 50, 1], [24, 41, 2], [17, 33, 3], [28, 26, 4], [12, 21, 5], [31, 15, 6], [8, 12, 7], [34, 8, 8]]) run(img, x, 0, len, [GR[2], GR[2], GR[1], LF[3], LF[2]], s, { head: 0.4 });
  for (const [x, y] of [[20, 3], [25, 2], [16, 2]]) { img.px(x, y, GR[3]); img.px(x + 1, y, GR[3]); img.px(x, y + 1, GR[2]); }
}, { ol: false });

// ---- 2. a rust weep from a bolt: the nut on its washer, the weep under it a broken streak tapering 3 -> 1 px in two tones (the fresh rust
// near the bolt, the old stain dulled below), a thin second finger off the washer's rim
const rustBolt = D('ex_rust_weep_bolt', 'Rust weeping from a bolt', 'wall', 12, 40, (img) => { const cx = 6;
  let X = cx - 1; for (let j = 0; j < 31; j++) { const v = j / 31, w = v < 0.3 ? 3 : v < 0.62 ? 2 : 1, gap = v > 0.35 && H(j >> 1, 3, 7) > 0.8; if (j === 11 || j === 23) X += H(j, 4, 7) > 0.4 ? 1 : 0; if (gap) continue;
    for (let i = 0; i < w; i++) { const core = i === (w > 2 ? 1 : 0); img.px(X + i - (w > 2 ? 0 : 0), 8 + j, v < 0.45 ? (core ? RU[1] : RU[0]) : core && H(j >> 2, 5, 7) > 0.5 ? RU[1] : RU[0]); } }
  for (let j = 0; j < 12; j++) if (H(j >> 1, 6, 7) < 0.78) img.px(cx + 3, 7 + j, j < 4 ? RU[1] : RU[0]);
  for (let y = 0; y < 8; y++) for (let x = cx - 4; x < cx + 4; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - 4); if (d > 3.7) continue; const lit = (x + 0.5 - cx) * 0.6 - (y + 0.5 - 4) * 0.8; img.px(x, y, idx(IR, d > 2.6 ? (lit > 0.8 ? 3 : lit < -0.8 ? 1 : 2) : 2)); }
  box(img, cx - 2, 2, 4, 4, IR, 2, { hi: 2 }); img.px(cx, 3, IR[3]); img.px(cx - 1, 5, RU[1]); img.px(cx, 5, RU[1]);
}, { ol: false });

// ---- 3. condensation running down from under a glazing rail (set under the wall's own transom): a damp band along the top, runs of
// different lengths each from row 0, beads swelling on them and at their feet
const condensation = D('ex_condensation_runs', 'Condensation runs from under a rail', 'wall', 36, 42, (img) => {
  for (let x = 1; x < 35; x++) { const d = 1 + (H(x >> 1, 1, 6) > 0.45 ? 1 : 0) + (H(x >> 2, 2, 6) > 0.7 ? 1 : 0); for (let j = 0; j < d; j++) img.px(x, j, j === d - 1 ? ST[1] : DP[2]); }
  for (const [x, len, s] of [[3, 16, 1], [8, 33, 2], [13, 11, 3], [19, 38, 4], [24, 21, 5], [30, 28, 6], [33, 8, 7]]) run(img, x, 0, len, [DP[2], ST[1], DP[2]], s, { head: 0.1, bead: [MS[1], DP[2]] });
  for (const [x, y] of [[8, 17], [19, 14], [30, 11]]) { img.px(x, y, MS[1]); img.px(x + 1, y, MO[0]); img.px(x, y + 1, DP[2]); img.px(x + 1, y + 1, MS[0]); }
}, { ol: false });

// ---- 4. white paint flaking off cast iron: the skin has let go over a patch and the bare iron under it has rusted; islands of the old paint
// still cling in it, each with its edge curled up off the metal (the lifted lip lit, a hair of shadow under it); the patch's rim is the paint's
// own broken edge, lifting the same way, so the mark runs into the white of whatever iron it is set on
const flaking = D('ex_flaking_paint', 'White paint flaking to rust on iron', 'wall', 44, 32, (img) => {
  const K = (x, y) => y * 64 + x, P = new Set(), R = new Set(), I2 = new Set(), B = new Map();
  blob(img, 22, 16, 21, 15, 11, (x, y, d) => { P.add(K(x, y)); if (d > 0.8) R.add(K(x, y)); }, 0.38);
  for (const [cx, cy, rx, ry, s] of [[12, 10, 5.5, 3, 1], [28, 8, 4, 2.4, 2], [33, 19, 5, 3.2, 3], [19, 21, 3.4, 2.2, 4], [24, 14, 2.6, 1.8, 6]]) blob(img, cx, cy, rx, ry, 20 + s, (x, y) => I2.add(K(x, y)), 0.35);
  // the bare metal: black iron, the rust bloomed over it in three broad patches (a darker rim, a brighter heart)
  for (const [cx, cy, rx, ry, s] of [[16, 16, 7, 5, 1], [30, 13, 6, 4, 2], [22, 24, 6, 3.5, 3]]) blob(img, cx, cy, rx, ry, 40 + s, (x, y, d) => B.set(K(x, y), Math.min(B.get(K(x, y)) ?? 9, d)), 0.4);
  const paint = (x, y) => !P.has(K(x, y)) || R.has(K(x, y)) || I2.has(K(x, y));
  for (let y = 0; y < 32; y++) for (let x = 0; x < 44; x++) { if (!P.has(K(x, y))) continue;
    if (paint(x, y)) { const lip = !paint(x, y - 1) || !paint(x + 1, y), under = !paint(x, y + 1) || !paint(x - 1, y); img.px(x, y, lip && !under ? PW[4] : lip ? PW[3] : under ? PW[1] : PW[2]); continue; }
    const d = B.get(K(x, y)) ?? 9, pit = H(x >> 1, y >> 1, 13) > 0.86; img.px(x, y, d < 0.45 ? RU[1] : d < 1 ? (pit ? IR[1] : RU[0]) : pit ? RU[0] : IR[1]); }
  // the shadow under each lifted lip, cast down-left onto the bare metal
  for (let y = 1; y < 32; y++) for (let x = 0; x < 43; x++) { if (!P.has(K(x, y)) || paint(x, y)) continue; if (paint(x + 1, y - 1) && paint(x, y - 1)) img.px(x, y, DP[1]); }
  // a rust run down from the worst of it, over the rim's paint
  for (let j = 0; j < 7; j++) { const y = 25 + j; if (P.has(K(22, y))) { img.px(22, y, j < 3 ? RU[1] : RU[0]); if (j < 3) img.px(23, y, RU[0]); } }
}, { ol: false });

// ---- 8. damp in the flue brick under a leaking sill (set under whatever leaks: a sill, a pipe, a flashing): three tongues of wet brick of
// different lengths, a value step darker than the brick and wettest at their hearts, the joints left open; a broken tide-line of salt where
// each dried back at its sides and foot (never along the top, where it is still wet), an older one inside the longest. No outline.
const waterStain = D('ex_water_stain', 'Damp tongues and salt tide-lines on the flue brick', 'wall', 40, 48, (img) => {
  const T = [[11, 25, 9, 1], [20, 45, 11, 2], [30, 33, 8, 3]], K = (x, y) => y * 64 + x, M = new Map();
  for (const [cx, len, w, s] of T) for (let y = 0; y <= len; y++) { const v = y / len, hw = (w / 2) * (v < 0.7 ? 1 - v * 0.3 : 0.79 * Math.sqrt(Math.max(0, 1 - (v - 0.7) / 0.3))) + 0.7 * Math.sin(y * 0.45 + s * 1.7), xc = cx + Math.sin(y * 0.11 + s * 2) * 1.4;
    for (let x = Math.floor(xc - hw - 1); x <= xc + hw + 1; x++) { const e = hw - Math.abs(x + 0.5 - xc); if (e < 0) continue; const k = K(x, y), wet = Math.min(e, (len - y) * 0.6); if (!M.has(k) || M.get(k) < wet) M.set(k, wet); } }
  for (let x = 5; x < 36; x++) { const d = 3 + Math.round(2 * Math.sin((x - 5) / 31 * Math.PI) + H(x >> 1, 7, 2) * 1.5); for (let y = 0; y < d; y++) { const k = K(x, y), wet = Math.min(d - y, 3) + 1; if (!M.has(k) || M.get(k) < wet) M.set(k, wet); } }
  const at = (x, y) => M.get(K(x, y)) ?? -1;
  for (const [k, wet] of M) { const x = k % 64, y = Math.floor(k / 64), edge = y > 4 && (at(x - 1, y) < 0 || at(x + 1, y) < 0 || at(x, y + 1) < 0);
    if (edge) { if (H(x >> 1, y >> 2, 9) > 0.28) img.px(x, y, LM[0]); continue; }
    if (wet > 2.6 && wet < 3.3 && y > 18 && y < 40 && H(x >> 1, y >> 1, 11) > 0.5) { img.px(x, y, LM[0]); continue; }
    if (!brickAt(x, y)) continue; img.px(x, y, wet > 2.5 && y < 30 && H(x >> 1, y >> 1, 12) > 0.4 ? FS[0] : FS[1]); }
}, { ol: false });

// ---- 9. soot fanned up the flue brick from a stove's soot door: the little iron door (frame, plate, hinge west, turn-button east) and, from
// its top lip, the soot fanning up and out in three bands, blackest at the lip, dark brown, then a broken brown haze at the top; every band
// broken by the brick joints (left open), its edge stepping brick by brick. The fan leans a little west, with the draught.
const scorch = D('ex_stove_scorch', 'Soot fanned up the brick from a soot door', 'wall', 34, 48, (img) => { const lip = 36, cx0 = 16.5;
  for (let y = 0; y < lip; y++) for (let x = 0; x < 34; x++) { const b = brickAt(x, y); if (!b) continue; const d = lip - y, cx = cx0 - d * 0.1, hb = H(b[0], b[1], 21), hw = 6.5 + d * 0.36 + (hb - 0.5) * 4;
    if (Math.abs(x + 0.5 - cx) > hw) continue; const band = d + (hb - 0.5) * 7 + (Math.abs(x + 0.5 - cx) / hw) * 6; if (band > 34) continue;
    const q = H(x >> 1, y >> 1, 22);
    if (band < 10) img.px(x, y, q > 0.7 ? FS[0] : DP[0]);
    else if (band < 21) img.px(x, y, q > 0.65 ? EA[1] : q > 0.25 ? DP[1] : FS[0]);
    else { if (hb < 0.3 || q < 0.35) continue; img.px(x, y, q > 0.75 ? EA[2] : FS[1]); } }
  // the soot door: frame, its plate, a hinge west, a turn-button east; the lip it fans from
  box(img, 9, lip, 15, 11, IR, 1, { hi: 1 }); box(img, 11, lip + 2, 11, 7, IR, 2, { hi: 2 }); hl(img, 11, lip + 8, 11, IR[1]); hl(img, 9, lip, 15, IR[2]); img.px(23, lip, IR[3]);
  rc(img, 10, lip + 3, 2, 2, IR[3]); rc(img, 10, lip + 6, 2, 2, IR[3]); img.px(19, lip + 4, IR[4]); img.px(20, lip + 4, IR[3]); img.px(19, lip + 5, IR[3]); img.px(20, lip + 5, IR[2]);
  hl(img, 10, lip + 1, 13, DP[0]); hl(img, 9, lip + 11, 15, DP[0]);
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

// The Drowned Wharf background objects, part B (roster at the top of _bgobj_a.mjs): the net tower, the beacon, the water gate, the lock gates.
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, pn, Bk, Wd, Dp, St, Cd, Mi, Wt, Ir, Ea, Rg, Rb, Bn, Gr, Lf } = K;

// 4: a tall tarred net-loft tower: upright black boards with battens on an oak frame, three lofts over the ground storey (each with its hatch and an open plank
// door), the davit arm out of the gable with its block and fall, a drying horse of two tall poles with nets hung over its spar, a lean-to on the right with barrels
export const netTower = () => mk(220, 344, (T) => { const x0 = 70, x1 = 156, gnd = 330, cx = (x0 + x1) >> 1;
  // the drying horse behind everything: two leaning poles, the spar across, the nets over it
  K.spar(T, 8, gnd, 30, 128, 6, 4, { R: Rb, b: 1.1 }); K.spar(T, 54, gnd, 40, 128, 6, 4, { R: Rb, b: 1.4 }); K.spar(T, 18, 132, x0 + 4, 140, 5, 5, { R: Rb, b: 1.5 });
  K.drape(T, 26, 134, 26, 92, { seed: 2, b: 1.8 }); K.drape(T, 52, 138, 22, 70, { seed: 5, b: 2.1 });
  // the lean-to: boards, a mono-pitch gable end, a shuttered window, barrels by its door
  K.boards(T, x1, 250, 204, gnd, { seed: 4, bw: 7, b: 1.4 }); K.gable(T, x1 - 2, 250, 250, 1, { finial: false }); for (let x = x1 - 2; x < 208; x++) { const y = 228 + Math.round((x - x1) * 0.42); for (let j = 0; j < 4; j++) T.px(x, y + j, at(Bk, j === 0 ? 3 : j === 3 ? 0.6 : 1.8)); T.px(x, y - 1, Cd[3]); K.boards(T, x, y + 4, x + 1, 250, { seed: 4, bw: 7, b: 1.4, off: x - x1 }); }
  K.window(T, 184, 262, 18, 24, { fR: Bk });
  // the tower: boards, corner posts, floor beams, the ground doorway, loft hatches with open doors, the gable, the davit
  K.boards(T, x0, 96, x1, gnd, { seed: 7, bw: 8, b: 1.3 }); for (const px of [x0, x1 - 8]) K.timber(T, px, 96, px + 8, gnd, { R: Bk, b: 2.1, seed: px });
  for (const fy of [248, 182, 118]) { K.timber(T, x0 - 3, fy, x1 + 3, fy + 6, { R: Bk, b: 2.4, end: true }); for (let x = x0 + 10; x < x1 - 8; x += 16) { T.rect(x, fy + 1, 3, 3, Bk[3]); T.px(x + 2, fy + 1, Bk[4]); } }
  K.doorway(T, cx, gnd, { w: 42, h: 72, kind: 'post' });
  K.window(T, cx + 6, 196, 22, 34, { shutter: -1, fR: Bk, sR: Wd, sb: 1.3 }); K.window(T, cx - 8, 132, 22, 34, { shutter: 1, fR: Bk, sR: Wd, sb: 1.2 }); K.window(T, cx + 10, 72, 14, 18, { fR: Bk });
  K.gable(T, x0 - 6, x1 + 6, 96, 50, { fill: 'boards', bw: 6, seed: 9 }); K.eave(T, x0 - 8, x1 + 8, 94, 4); K.window(T, cx, 66, 14, 18, { fR: Bk });
  K.hoist(T, x1 - 6, 100, 34, 1, 176, { R: Bk });
  // pegged nets on the wall to dry: one long one from pegs under the top floor
  for (const px of [x0 + 12, x0 + 30]) { T.rect(px - 1, 124, 3, 3, Wd[2]); T.px(px + 1, 124, Wd[3]); } K.net(T, x0 + 10, 126, x0 + 32, 44, { sag: 1, m: 5, seed: 4, fw: 9, floats: false, b: 1.8 });
  // the yard: barrels, a coil, the shingle
  K.barrel(T, 186, gnd, 30, 22, { b: 1.3 }); K.barrel(T, 206, gnd, 26, 20, { b: 1.2, salt: true });
  for (let r = 0; r < 4; r++) for (let x = 30 - r * 2; x < 58 + r * 2; x++) T.px(x, gnd - 2 - r * 3, at(Rg, 2 + ((x + r) % 3 === 0 ? 0.8 : 0) - (r === 0 ? 0.6 : 0)));
  K.silt(T, 0, 220, gnd, 344, { seed: 6, amp: 1, wet: false }); });

// 5: a river beacon: a braced oak trestle on a cut-stone foot in the river (a tide stave cut on its face), a ladder up the middle, the platform with its rail and
// the iron cresset on a short post, cold: black coals and grey ash, never a flame
export const beacon = () => mk(160, 356, (T) => { const yb = 355, yW = 332, top = 82, pT = 286, tide = 314, cx = 80;
  // the trestle legs (raking in), the ledgers, the cross braces bay by bay, the ladder
  const lx = (y, s) => cx + s * (40 - 22 * (pT - y) / (pT - top));
  const L = [pT - 8, 214, 146]; for (let i = 0; i < L.length - 1; i++) { const ya = L[i], yb2 = L[i + 1]; K.brace(T, lx(ya, -1) + 5, ya - 2, lx(yb2, 1) - 5, yb2 + 5, 7, { R: Bk, b: 1.8, seed: i }); K.brace(T, lx(ya, 1) - 5, ya - 2, lx(yb2, -1) + 5, yb2 + 5, 7, { R: Bk, b: 2.1, seed: i + 7 }); }
  for (const s of [-1, 1]) K.brace(T, lx(146, s) - s * 4, 146, cx + s * 12, top + 8, 7, { R: Bk, b: s > 0 ? 2.2 : 1.8, seed: s + 11 });
  for (const s of [-1, 1]) K.brace(T, lx(pT, s), pT, lx(top, s), top, 14, { R: Bk, b: s > 0 ? 2.4 : 2, seed: s + 3 });
  for (const y of [214, 146]) { K.timber(T, Math.round(lx(y, -1)) - 8, y - 4, Math.round(lx(y, 1)) + 8, y + 5, { R: Bk, b: 2.3, end: true }); for (const s of [-1, 1]) K.strap(T, Math.round(lx(y, s)) - 4, y - 8, Math.round(lx(y, s)) + 4, y + 9, { step: 6 }); }
  for (let y = top + 6; y < pT; y++) { T.px(cx - 7, y, Rb[0]); T.px(cx - 6, y, Rb[1]); T.px(cx + 6, y, Rb[1]); T.px(cx + 7, y, Rb[2]); if ((y - top) % 9 === 3) T.hline(cx - 5, cx + 5, y, Rb[2]); }
  // the platform: deck beam, joist ends, stanchions and rail
  K.timber(T, cx - 40, top - 6, cx + 40, top + 2, { R: Wd, b: 1.5, end: true }); K.timber(T, cx - 36, top + 2, cx + 36, top + 8, { R: Bk, b: 2 }); for (let x = cx - 34; x < cx + 34; x += 12) { T.rect(x, top + 3, 4, 4, Bk[3]); T.px(x + 3, top + 3, Bk[4]); }
  for (const x of [cx - 38, cx - 14, cx + 10, cx + 34]) K.timber(T, x, top - 30, x + 4, top - 6, { R: Bk, b: 2.2 }); K.timber(T, cx - 40, top - 32, cx + 40, top - 28, { R: Bk, b: 2.5, end: true }); K.timber(T, cx - 40, top - 18, cx + 40, top - 16, { R: Bk, b: 1.9 });
  // the cresset: an iron post, a basket of straps flaring out, heaped black coals with grey ash, a ring at the rim
  K.timber(T, cx - 3, top - 44, cx + 3, top - 6, { R: Ir, b: 1.8 }); const cy0 = top - 70, cy1 = top - 44, coal = cy0 + 9;
  for (let y = coal; y < cy1; y++) { const q = (y - cy0) / (cy1 - cy0), hw = Math.round(17 - q * q * 12) - 1; for (let x = cx - hw; x <= cx + hw; x++) T.px(x, y, hash(x >> 1, y >> 1, 4) > 0.72 ? Ir[1] : Bk[0]); }
  for (let x = cx - 15; x <= cx + 15; x++) { const h = Math.round(8 * Math.sqrt(Math.max(0, 1 - ((x - cx) / 16) ** 2)) * (0.75 + 0.25 * hash(x >> 1, 1, 5))); for (let j = 0; j < h; j++) { const y = coal - j; T.px(x, y, j === h - 1 ? (hash(x, 2, 6) > 0.5 ? Ir[3] : Ir[2]) : j === h - 2 ? Ir[1] : (hash(x >> 1, y >> 1, 7) > 0.75 ? Ir[2] : Bk[0])); } }
  for (let k = -3; k <= 3; k++) for (let y = cy0; y < cy1; y++) { const q = (y - cy0) / (cy1 - cy0), hw = 17 - q * q * 12, x = Math.round(cx + k / 3 * hw); T.px(x, y, at(Ir, 1.8 + (k > 0 ? 1 : 0))); if (k === 3) T.px(x - 1, y, Ir[1]); }
  for (const y of [cy0, cy0 + 1, cy1 - 1, cy0 + 14]) { const q = (y - cy0) / (cy1 - cy0), hw = Math.round(17 - q * q * 12); for (let x = cx - hw; x <= cx + hw; x++) T.px(x, y, at(Ir, y === cy0 ? 3.4 : 2 + (x > cx + hw - 4 ? 1 : 0))); }
  // the cut-stone foot with its coping, tide-greened; the tide stave: a board with notched marks; then the river
  K.quay(T, cx - 50, pT, cx + 50, yb + 1, { ch: 14, bw: 30, seed: 6, tide, fp: 0, b: 2, cdens: 0.4 }); for (let r = 0; r < 2; r++) for (let x = cx - 54 + r * 2; x < cx + 54 - r * 2; x++) T.px(x, pT - 6 + r * 3, r === 0 ? St[5] : St[3]);
  K.timber(T, cx - 54, pT - 6, cx + 54, pT, { R: St, b: 3, end: true });
  for (let y = pT + 6; y < yW; y++) for (let x = cx + 24; x < cx + 32; x++) T.px(x, y, at(Rb, 1.8 + (x === cx + 31 ? 1 : x === cx + 24 ? -0.8 : 0) + (y > tide ? -0.9 : 0))); for (let y = pT + 8; y < yW; y += 6) T.hline(cx + 25, cx + ((y - pT) % 18 === 2 ? 30 : 27), y, Ir[1]);
  K.water(T, cx - 76, cx + 76, yW, yb + 1, { seed: 9, moonX: 60 }); K.reflect(T, cx - 76, cx + 76, yW, yb + 1 - yW, { seed: 2 }); });

// 6: the water-gate through the city wall: a square-headed passage under a great oak lintel (no arch), the portcullis (an oak lattice shod with iron) raised
// into the wall with only its teeth showing, the passage running dark to the moonlit river beyond; two river towers with timber hoardings on knee brackets and
// flat gable caps; the oak fender posts and wales at the piers; a floating log boom across the water, its logs joined by iron dogs
export const waterGate = () => mk(400, 300, (T) => { const yW = 262, yb = 299, tide = 240, o0 = 124, o1 = 276, lb = 150;
  // the wall and the towers: coursed blocks, the wall-walk hoarding, the tower hoardings and gable caps
  K.quay(T, 10, 92, 390, yb + 1, { ch: 18, bw: 44, seed: 11, tide, fp: 0, b: 1.8, cdens: 0.35 });
  for (const [t0, t1] of [[10, 96], [304, 390]]) { K.quay(T, t0, 56, t1, yb + 1, { ch: 18, bw: 40, seed: t0, tide, fp: 0, b: 2, cdens: 0.35, ox: t0 }); for (let y = 56; y < yb + 1; y++) { T.px(t1 - 1, y, St[4]); T.px(t1 - 2, y, St[3]); T.px(t0, y, St[1]); } }
  for (let y = 96; y < yb + 1; y++) for (let x = 292; x < 304; x++) { const c = T.get(x, y); if (c >>> 24 && x - 292 > (y - 96) * 0 + 1) T.px(x, y, K.lit(c, -1)); }
  for (const [t0, t1] of [[10, 96], [304, 390]]) { K.boards(T, t0 - 8, 34, t1 + 8, 56, { seed: t0, bw: 6, b: 1.4 }); K.timber(T, t0 - 10, 54, t1 + 10, 60, { R: Bk, b: 2.2, end: true }); for (let x = t0 - 4; x < t1 + 4; x += 18) K.knee(T, x, 60, 8, 1);
    for (let x = t0 + 4; x < t1 - 8; x += 22) T.rect(x, 42, 4, 8, Dp[0]); K.gable(T, t0 - 12, t1 + 12, 34, 28, { fill: 'boards', bw: 5, seed: t0 + 1 }); K.eave(T, t0 - 14, t1 + 14, 32, 4); }
  K.boards(T, 96, 74, 304, 92, { seed: 3, bw: 6, b: 1.3 }); K.timber(T, 96, 90, 304, 95, { R: Bk, b: 2.1 }); K.eave(T, 92, 308, 70, 5); for (let x = 104; x < 300; x += 24) T.rect(x, 78, 4, 8, Dp[0]);
  // slit windows in the towers, one warm pane high in the left tower
  for (const tx of [52, 346]) for (const sy of [96, 164]) { T.rect(tx - 2, sy, 5, 26, Dp[0]); T.vline(tx + 3, sy, sy + 25, St[5]); T.hline(tx - 3, tx + 3, sy + 26, St[5]); }
  K.window(T, 52, 112, 14, 20, { lit: true, dim: 0.8, fR: Bk }); for (let y = 112; y < 132; y++) T.px(51, y, at(Wd, 1));
  // the passage: dark, the far mouth lit by the moon over the river, the portcullis teeth under the lintel
  for (let y = lb; y < yW; y++) for (let x = o0; x < o1; x++) { const q = (y - lb) / (yW - lb); T.px(x, y, at(Dp, 0.4 + q * 0.6 + (x > o1 - 8 ? 0.6 : 0))); }
  { const m0 = 170, m1 = 230, mt = 196; for (let y = mt; y < yW; y++) for (let x = m0; x < m1; x++) { const q = (y - mt) / (yW - mt); T.px(x, y, y > 238 ? (y === 239 ? Mi[1] : at(Wt, 1.6 - (y - 239) / 14)) : at(Mi, 1.2 - q * 0.8)); } for (let y = 216; y < 239; y++) for (let x = m0; x < m1; x++) if (pn(x, 16, 2) * 12 + 220 < y) T.px(x, y, Cd[1]); T.rect(m0 - 2, mt - 2, m1 - m0 + 4, 2, Dp[0]); }
  for (let y = yW - 10; y < yW; y++) for (let x = o0; x < o1; x++) { const q = (y - yW + 10) / 10, under = x >= 172 && x < 228; T.px(x, y, y === yW - 10 ? Wt[2] : under && hash(x >> 1, y, 4) > 0.45 ? (q < 0.5 ? Mi[1] : Wt[3]) : at(Wt, 1.4 - q * 0.6)); }
  for (let y = lb; y < lb + 22; y++) for (let x = o0 + 2; x < o1 - 2; x++) { const vx = (x - o0 - 2) % 16, hy = (y - lb) % 11; if (vx < 4) T.px(x, y, at(Wd, 1.3 + (vx === 3 ? 0.8 : vx === 0 ? -0.6 : 0))); else if (hy < 3) T.px(x, y, at(Wd, 1.1 + (hy === 0 ? 0.8 : 0))); }
  for (let x = o0 + 2; x < o1 - 2; x += 16) for (let j = 0; j < 8; j++) for (let i = Math.floor(j / 3); i < 4 - Math.floor(j / 3); i++) T.px(x + i, lb + 22 + j, at(Ir, 2 + (i === 3 - Math.floor(j / 3) ? 1 : 0)));
  // the oak lintel over it all, strapped and bolted, its ends bedded in the piers
  K.timber(T, o0 - 22, lb - 18, o1 + 22, lb, { R: Wd, b: 1.5, end: true }); for (const x of [o0 - 12, o1 + 4]) K.strap(T, x, lb - 18, x + 6, lb, { step: 6 }); for (let x = o0 + 12; x < o1 - 6; x += 32) K.bolt(T, x, lb - 10);
  // fenders: posts and wales at each pier, rings and a tide line on the wall
  for (const [fx, s] of [[o0 - 16, 1], [o1, -1]]) { for (const dx of [0, 8]) K.fender(T, fx + dx, lb, yb + 1, { tide, seed: fx + dx, w: 8 }); for (const wy of [190, 228]) K.timber(T, fx - 4, wy, fx + 20, wy + 6, { R: Wd, b: 1.6, end: s < 0 }); }
  for (const rx of [108, 292, 30, 370]) K.ring(T, rx, 214, 4);
  // the river and the log boom across the mouth: four logs, round in section, joined by iron dogs
  K.water(T, 4, 396, yW, yb + 1, { seed: 3, moonX: 200 }); K.reflect(T, 4, 396, yW, yb + 1 - yW, { seed: 8 });
  for (let i = 0; i < 4; i++) { const xa = o0 - 20 + i * 46, xb = xa + 42; for (let x = xa; x < xb; x++) for (let j = 0; j < 7; j++) { const e = x === xa || x === xb - 1; T.px(x, yW - 3 + j, e ? at(Rb, 2.4 - j * 0.3) : at(j < 4 ? Rb : Bk, j === 0 ? 2.6 : j === 1 ? 2 : j < 4 ? 1.5 : 1.6 - (j - 4) * 0.5)); } T.rect(xb - 2, yW - 1, 8, 2, Ir[2]); T.hline(xb - 2, xb + 5, yW - 1, Ir[3]); } });

// 7: a pair of lock gates shut, seen square from below the lock: tarred leaves framed by heel and mitre posts and rails, a raking brace each, iron straps
// at every joint; the balance beams (tarred baulks, iron-shod) running out over the quay from each heel post; the plank footway and its hand-rail; the
// paddle gear on each leaf; a lantern on the rail; the chamber set in the fendered quay (oak fenders, iron dog-bone cramps across the joints, a ladder
// recess); a thin seep down the mitre; the low water below
export const mitreGate = () => mk(420, 236, (T) => { const yb = 235, yW = 204, tide = 186, g0 = 112, g1 = 308, gm = 210, gt = 64, cop = 76;
  for (const [w0, w1, sd] of [[4, g0, 1], [g1, 416, 2]]) { K.quay(T, w0, cop, w1, yb + 1, { ch: 14, bw: 28, seed: sd, tide, fp: 34, f0: 10, fTop: cop + 2, b: 1.9, ox: w0, cdens: 0.75, skip: [[w0 < 100 ? 40 : 360, w0 < 100 ? 62 : 382]] }); K.timber(T, w0 - 2, cop - 8, w1 + 2, cop, { R: St, b: 2.6, end: true }); }
  for (const rx0 of [44, 364]) { T.rect(rx0, cop + 6, 16, yW - cop - 6, Dp[0]); for (let y = cop + 12; y < yW; y += 10) { T.hline(rx0 + 2, rx0 + 13, y, Ir[2]); T.hline(rx0 + 2, rx0 + 13, y + 1, Ir[0]); } }
  // the leaves, tarred: planking, rails, heel and mitre posts, the raking brace, iron straps at the joints
  for (const [x0, x1, s] of [[g0, gm, 1], [gm, g1, -1]]) {
    for (let y = gt + 8; y < yb + 1; y++) for (let x = x0; x < x1; x++) { const d = (y - gt) % 8; T.px(x, y, at(Bk, 1.2 + (d === 0 ? 0.9 : d === 7 ? -1 : 0) + (K.vnoise(x / 7, y / 5, s + 4) > 0.76 ? 0.5 : 0))); }
    for (const ry of [gt + 34, gt + 74, gt + 112]) K.timber(T, x0, ry, x1, ry + 8, { R: Bk, b: 2.1, seed: ry });
    K.timber(T, x0, gt, x1, gt + 12, { R: Bk, b: 2.3, end: s < 0 });
    const hx = s > 0 ? x0 : x1 - 14, mx = s > 0 ? x1 - 10 : x0; K.timber(T, hx, gt - 6, hx + 14, yb + 1, { R: Bk, b: 2.2, seed: hx }); K.timber(T, mx, gt, mx + 10, yb + 1, { R: Bk, b: 2, seed: mx });
    K.brace(T, s > 0 ? x0 + 14 : x1 - 14, yb - 6, s > 0 ? x1 - 10 : x0 + 10, gt + 14, 8, { R: Bk, b: 1.9, seed: s + 9 });
    for (const ry of [gt, gt + 34, gt + 74, gt + 112]) for (const [sx, d] of [[hx + (s > 0 ? 14 : -1), s], [mx + (s > 0 ? -1 : 10), -s]]) { for (let i = 0; i < 18; i++) { T.px(sx + d * i, ry + 3, Ir[2]); T.px(sx + d * i, ry + 4, Ir[1]); } for (let j = -6; j < 14; j++) { T.px(sx - d, ry + j, Ir[1]); } T.px(sx + d * 6, ry + 3, Ir[3]); T.px(sx + d * 13, ry + 3, Ir[3]); }
    // the paddle gear: spindle box on the top rail, the rack rising from it
    const px = x0 + ((x1 - x0) >> 1) - 4 + s * 4; T.rect(px - 6, gt - 12, 16, 12, Ir[1]); T.hline(px - 6, px + 9, gt - 12, Ir[3]); T.vline(px + 9, gt - 11, gt - 1, Ir[2]); K.bolt(T, px - 4, gt - 6);
    for (let y = gt - 36; y < gt - 12; y++) { T.px(px, y, Ir[1]); T.px(px + 1, y, Ir[2]); T.px(px + 2, y, Ir[1]); if ((y & 3) === 0) { T.px(px + 3, y, Ir[2]); T.px(px - 1, y, Ir[1]); } } T.hline(px - 1, px + 3, gt - 37, Ir[3]); }
  // the balance beams: tarred baulks out over the quay from each heel post, tapering to a hand end, iron-shod at the heel with a strap and two bolts
  for (const [xa, xb, s] of [[g0 + 14, g0 - 82, -1], [g1 - 14, g1 + 82, 1]]) { const x0 = Math.min(xa, xb), x1 = Math.max(xa, xb);
    for (let x = x0; x < x1; x++) { const q = Math.abs(x - xa) / 96, h = Math.round(10 - q * 3); for (let j = 0; j < h; j++) T.px(x, gt - 18 + j + (10 - h), at(Bk, 2 + (j === 0 ? 1.2 : j === h - 1 ? -1 : j === 1 ? 0.4 : 0))); }
    const ex = s > 0 ? x1 - 1 : x0; for (let j = 0; j < 7; j++) T.px(ex, gt - 15 + j, Bk[3]); for (let i = 0; i < 16; i++) { const x = xa + s * i; T.px(x, gt - 18, Ir[2]); T.px(x, gt - 9, Ir[1]); } K.bolt(T, xa + s * 5 - 1, gt - 15); K.bolt(T, xa + s * 11 - 1, gt - 15); }
  // the footway and hand-rail, a lantern on it
  K.timber(T, g0 - 6, gt - 4, g1 + 6, gt, { R: Bk, b: 2.5, end: true }); for (const x of [g0 + 22, g0 + 60, gm - 6, gm + 30, g1 - 46]) K.timber(T, x, gt - 30, x + 4, gt - 4, { R: Bk, b: 2.2 }); K.timber(T, g0 + 20, gt - 32, g1 - 40, gt - 28, { R: Bk, b: 2.6, end: true }); K.lantern(T, gm - 4, gt - 28);
  // the seep down the mitre, the weed and the tide line, the low water
  for (let y = gt + 20; y < yW; y++) { if (hash(1, y >> 2, 3) > 0.3) T.px(gm - 1, y, y % 6 < 3 ? Mi[1] : Wt[3]); T.px(gm, y, Wt[2]); }
  K.tideLine(T, g0, g1, tide, { band: 4 }); K.weed(T, g0, g1, tide + 1, 9, { seed: 3, dens: 0.6 }); K.barnacles(T, g0, g1, tide + 3, yW, { seed: 8, dens: 0.5 });
  K.water(T, 4, 416, yW, yb + 1, { seed: 5, moonX: 300 }); K.reflect(T, 4, 416, yW, yb + 1 - yW, { seed: 4 }); });

export const ITEMS = [
  { k: 'wb_net_tower', title: 'A tall tarred net-loft tower: three lofts with open hatch doors, a davit at the gable, nets on a drying horse, a lean-to with barrels', paint: netTower },
  { k: 'wb_beacon', title: 'A river beacon: a braced oak trestle on a cut-stone foot with a tide stave, a ladder, the railed platform and its cold iron cresset', paint: beacon },
  { k: 'wb_water_gate', title: 'The water-gate in the city wall: a passage under a great oak lintel, the portcullis raised to its teeth, hoarded towers, fenders, a log boom', paint: waterGate },
  { k: 'wb_mitre_gate', title: 'A pair of tarred lock gates shut in a fendered quay: iron-strapped leaves, raking braces, balance beams out over the quay, paddle gear, a lantern', paint: mitreGate },
];

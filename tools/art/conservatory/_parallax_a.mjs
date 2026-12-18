// Thorn Conservatory parallax, part a. ROSTER (22 strips, 512 wide, wrapping; 14 opaque, 8 silhouettes):
//  a  par_palm_nave        256  the palm house from inside: its far side in bays of 128, columns with leaf capitals, spandrel rings, a lattice gallery, the
//                               roof's purlins crowding to the eaves, palms and a tree fern in front of the glass, briar in at a smashed pane (HERO)
//  a  par_far_glass        256  FARTHEST: the great end wall seen from the nave, big panes, through them the castle's night and the other glasshouses
//                               (no painted moon: the engine draws its own; Velscour's towers only in par_sil_castle, one design)
//  a  par_lean_to_wall     256  a lean-to against the curtain wall: its 8 px courses under old WHITEWASH (scaling, a damp tide), the glass roof on a
//                               wall plate, green weeping under the rafter feet, vine wires on eyes, a blocked lancet, an open doorway (dark, its leaf
//                               gone), a dead fan-trained peach on the wires, briar in through the roof
//  a  par_stove_house      224  the hot stove house: a flue-brick wall, the old brick flue along its foot, two Gurney stoves not alike (the big one's
//                               fire door open on its coals, the small one cold under a capped flue), four hot pipes, a banana and pot plants on the
//                               staging, a steamed roof
//  a  par_glass_range      224  from the court: the long range, its ridge-and-furrow roof a sawtooth of glazed gables, briar up its front and over the
//                               eaves, smashed panes, night above
//  b  par_potting_range    208  the potting shed: tarred upright match-boarding, a slatted bench with soil, stacked pots, sieves on pegs, a window into the glass
//  b  par_fernery          224  the fernery: Pulhamite rock with grotto recesses, ferns in every pocket, a dripping ledge, the pool, steamed glass over
//  b  par_vinery           224  the vinery: whitewashed brick under the rafters, the old rods trained up it on wires (spurs, shrivelled bunches), pipes
//  c  par_orchid_house     208  the orchid house: slatted staging, Wardian cases, slat baskets on the rafters, blinds rolled on the glass
//  c  par_seed_store       192  the seed store: rubble under an ochre limewash, a wall of seed drawers, sacks, seed heads hung to dry, a small window
//  c  par_boiler_room      240  the boiler room under the glass: sooted blue engineering brick, riveted girders, a grating letting the green down,
//                               two saddle boilers (one fired, one cold and smaller, its main cut), coal and coke
//  d  par_briar_corridor   224  a glazed corridor choked by briar: arched ribs, the canes pressing on the glass outside and in through the holes
//  d  par_nettle_bed       192  outside: a garden wall with piers, cold frames at its foot, the nettle bed, night over the coping
//  d  par_gardener_office  192  the head gardener's office: distempered plaster (cracked, fallen in one place, damp over the dado), a deal dado, shelves of seed boxes, a plan of the palm house, a stove, a window
//  e  par_sil_roofs        224  silhouette: glass roofs and iron ribs of the ranges (lean-tos, a curvilinear wing, ridge-and-furrow)
//  e  par_sil_briar_roof   208  silhouette: a broken roof, its bars bent, briar canes arching through it
//  e  par_sil_dome         240  silhouette: the palm house dome over its aisles (the bgobj's own design), the campanile chimney
//  e  par_sil_castle       256  silhouette: the castle walls beyond the gardens, Velscour's towers (one design)
//  e  par_sil_palms        240  silhouette: palms and tree ferns pressing on the glass
//  e  par_sil_water_tower  240  silhouette: the water tower on its legs, the campanile chimney, the bell-house ventilator
//  e  par_sil_thorns       192  silhouette: thorn thickets, old canes arching
//  e  par_sil_gable        224  silhouette: a broken glass gable end, its bars sprung, briar through it
import * as P from './_parallax_kit.mjs';
const { W, strip, layer, glassBay, footWall, roofBand, plate, hang, banana, farView, moon, K, at, hash, pmod, lit, darken, GL, PI, E, Z } = P;
const { IR, RU, FS, DR, WD, LF, FN, BR, AL, HS, Dp, SK, TC } = K;

// ---- the palm house nave ----------------------------------------------------------------------------------------------------------------------------------------
function nave(T, H) { const yb = H, gl = yb - 16, eave = 50, gy = 120;
  const cols = [64, 192, 320, 448];
  // the far side's glass; outside it, briar pressing on the panes round the smashed one it came in by (dark through the glass)
  glassBay(T, 0, gl, { p: 128, sp: 16, ox: 0, rails: [156, eave - 22, eave - 38], seed: 5, holes: [[104, 170, 11], [360, 30, 6]], fog: (x, y) => (y < eave ? 0.3 : 0.5 + K.cl((y - 120) / 100, 0, 1) * 1.6),
    far: { top: 1.2, bot: 4.4, stars: 18, seed: 7, ground: gl - 6, chimney: 268 }, inner: (C) => { K.briarMass(C, 50, 160, gl + 8, { seed: 101, h: 110, n: 9, leaves: 3 }); }, innerDim: 1 });
  // the eaves ring-beam (riveted), the roof's main ribs rising from each column toward us
  K.barH(T, 0, eave, W, eave + 6, { hi: true, seed: 3 }); for (let x = 4; x < W; x += 8) T.px(x, eave + 3, at(PI, 2));
  for (const cx of cols) { K.barV(T, cx - 3, 0, cx + 4, eave, { hi: true, seed: cx }); for (let y = 4; y < eave; y += 8) T.px(cx, y, at(PI, 2)); }
  footWall(T, yb, 16, { seed: 6, pipes: false });
  // the bays over the gallery: a round arch of iron from column to column, its crown under the ring-beam, a ring in each spandrel
  for (const cx of cols) { const ax = cx + 64, P0 = []; for (let i = 0; i <= 48; i++) { const t = Math.PI * (1 - i / 48); P0.push([ax + Math.cos(t) * 60, gy - 6 - Math.sin(t) * 60]); } K.rib(T, P0, 4);
    for (const s of [-1, 1]) { const rx = cx + s * 17, ry = eave + 17; for (let a = 0; a < 44; a++) { const t = a / 44 * Math.PI * 2; T.px(rx + Math.cos(t) * 5.5, ry + Math.sin(t) * 5.5, at(PI, Math.cos(t) * 0.6 - Math.sin(t) * 0.8 > 0.2 ? 4 : 2)); } T.px(rx, ry - 6, at(PI, 3)); T.px(rx + s * -6, ry, at(PI, 3)); } }
  // columns, the gallery deck with its lattice balustrade and brackets
  for (const cx of cols) K.column(T, cx, yb, yb - eave - 6, { w: 8 });
  for (let x = 0; x < W; x++) { T.px(x, gy, at(PI, 5)); T.px(x, gy + 1, at(PI, 3)); for (let j = 2; j < 6; j++) T.px(x, gy + j, at(PI, j === 5 ? 1 : 2)); T.px(x, gy + 6, Dp[0]); }
  for (let x = 0; x < W; x++) for (let y = gy - 12; y < gy; y++) { const j = y - (gy - 12); if (j < 2) T.px(x, y, at(PI, j === 0 ? 4 : 3)); else if (j > 2 && (pmod(x - j, 8) === 0 || pmod(x + j, 8) === 0)) T.px(x, y, at(PI, pmod(x + j, 8) === 0 ? 3 : 2)); }
  for (let x = 0; x < W; x += 32) K.barV(T, x, gy - 12, x + 2, gy, { flake: false });
  for (const cx of cols) for (const s of [-1, 1]) { K.rib(T, K.qbez([cx + s * 4, gy + 26], [cx + s * 5, gy + 8], [cx + s * 22, gy + 6], 10), 2); }
  // pipes along the dwarf wall, then the plants in front of the glass
  K.pipes(T, 0, W, gl - 18, { n: 2, p: 64, cp: 128, coff: 100, chairH: 6 });
  K.palm(T, 150, yb - 4, { h: 182, lean: -16, n: 11, L: 70, seed: 21, skirt: 5 }); K.palm(T, 408, yb - 4, { h: 146, lean: 10, n: 9, L: 60, seed: 23, kind: 'fan', fan: 16 });
  K.treeFern(T, 268, yb - 3, { h: 92, L: 46, n: 11, seed: 25 }); K.treeFern(T, 30, yb - 3, { h: 60, L: 36, n: 9, seed: 26, dim: 1 });
  for (const [x, s] of [[94, 1], [210, 2], [330, 3], [470, 4]]) K.fern(T, x, yb - 1, { n: 7, L: 18, seed: s });
  // the briar come in: one cane arching up and over the bars, one hanging to the pipes, a short one curling out
  K.cane(T, K.bez([104, 170], [88, 146], [56, 134], [34, 164], 30), { w0: 3.6, w1: 1.2, seed: 102, leaves: 6, hips: 2 });
  hang(T, 108, 172, 52, { seed: 103, dx: 14, leaves: 3 }); K.cane(T, K.bez([106, 168], [116, 156], [126, 158], [128, 168], 14), { w0: 2.6, w1: 1, seed: 104, leaves: 2 });
  for (let x = 0; x < W; x++) T.px(x, yb - 1, at(DR, 0)); }

// ---- the far glass: the end wall of the nave from far inside, the night through it (no moon: the engine draws its own) ----------------------------------------------------------------------------
function farGlass(T, H) { const yb = H, gl = yb - 12, top = 12;
  const xs = []; for (let x = 20; x < W; x += 64) xs.push(x);
  K.glazing(T, 0, top, W, gl, { xs, ys: [86, 168], bw: 3, th: 4, lap: 30, seed: 13, holes: [[60, 128, 9], [300, 52, 7]], crack: 0.1, glint: 0.1, algae: 3, runs: false,
    fog: (x, y) => 0.5 + K.cl((y - 150) / 90, 0, 1) * 1.1,
    behind: (T2) => farView(T2, top, gl, { top: 2.6, bot: 5.2, hard: false, stars: 70, seed: 17, ground: gl - 4, chimney: 470 }) });
  // the frame: a column every 128 (thin: it is far), the ring-beam over, curved brackets into it, the dwarf wall at the foot
  for (let x = 20; x < W; x += 128) { K.barV(T, x - 2, top, x + 4, gl, { hi: true, seed: x }); K.footRust(T, x - 2, x + 4, gl, 6, x); for (const s of [-1, 1]) K.rib(T, K.qbez([x + 1 + s * 3, top + 22], [x + 1 + s * 4, top + 3], [x + 1 + s * 20, top + 2], 12), 2); }
  K.barH(T, 0, 0, W, top, { hi: true, seed: 2 }); for (let x = 3; x < W; x += 8) T.px(x, 6, at(PI, 2)); for (let x = 0; x < W; x++) T.px(x, top, IR[0]);
  // the end wall stands on a stone plinth (not the aisles' brick): long blocks at their own joints, a lit weathering on top, a shadow line under it
  for (let x = 0; x < W; x++) { T.px(x, gl, at(DR, 3)); T.px(x, gl + 1, at(DR, 2)); T.px(x, gl + 2, E.bark[0]); for (let y = gl + 3; y < yb; y++) T.px(x, y, at(HS, y === gl + 3 ? 3 : y === yb - 1 ? 1 : 2)); }
  for (let x = 0, i = 0; x < W; x += 36 + Math.floor(hash(i, 1, 19) * 40), i++) for (let y = gl + 3; y < yb - 1; y++) { T.px(x, y, HS[1]); T.px(x + 1, y, at(HS, 3)); } }

// ---- the lean-to on the curtain wall -------------------------------------------------------------------------------------------------------------------------------
// a green weep down the stone from (x, y): the sweat off the glass runs down the wall under a rafter foot; a pad of algae at the top, a ragged streak fading
function weep(T, x, y, L, sd) { for (let j = 0; j < L; j++) { const q = j / L, w = Math.round(6 - q * 3.5), ox = Math.round(Math.sin(j / 11 + sd) * 1.5);
    for (let i = -w; i <= w; i++) { if (hash((x + i) >> 1, j >> 1, sd) < q * 0.9 + Math.abs(i) / (w + 1) * 0.5) continue; const xx = x + ox + i, c = T.get(xx, y + j), k = P.WW.indexOf(c); if (k < 0 && !HS.includes(c)) continue;
      T.px(xx, y + j, k < 0 || k === 0 ? AL[0] : q < 0.35 && Math.abs(i) < w * 0.6 ? AL[2] : AL[1]); } } }
function leanTo(T, H) { const yb = H, rb = 50, wy = rb + 6;
  roofBand(T, 0, rb, { p: 32, purlins: [18, 34], seed: 31, holes: [[446, 26, 9]], stars: 6, fog: (x, y) => 0.4 + y / rb * 0.8 });
  // the curtain wall's 8 px courses under the old whitewash (scaling to the plum stone, a damp tide along the foot); green weeps under the rafter feet
  P.whitewash(T, 0, wy, W, yb, { yb, seed: 33, tide: 30 });
  for (let x = 0; x < W; x += 32) { const L = hash(x, 1, 35); if (L < 0.35) continue; weep(T, x + 1, wy, 16 + Math.floor((L - 0.35) * 150), 35 + x); }
  plate(T, rb);
  // the blocked lancet: a pointed head of dressed voussoirs, the jambs dressed, filled later with dark brick, its sill
  const bx = 96, bw2 = 20, by0 = 100, sp = by0 + 30, by1 = 200, rr = bw2 * 1.6;
  const inL = (x, y, g = 0) => { const dx = Math.abs(x + 0.5 - bx); if (dx > bw2 + g || y >= by1 || y < by0 - g - 2) return false; if (y >= sp) return true; return Math.hypot(dx + rr - bw2, y + 0.5 - sp) <= rr + g; };
  { const B = new P.Cv(W, T.h, true); K.brick(B, bx - bw2, by0 - 2, bx + bw2 + 1, by1, { yb: by1, seed: 39, tile: true, b: -1, soot: by0 + 26 }); for (let y = by0 - 2; y < by1; y++) for (let x = bx - bw2; x <= bx + bw2; x++) if (inL(x, y)) T.px(x, y, B.get(x, y)); }
  for (let y = by0 - 10; y < by1; y++) for (let x = bx - bw2 - 7; x < bx + bw2 + 7; x++) { if (inL(x, y) || !inL(x, y, 6)) continue; const head = y < sp, id = head ? Math.floor(Math.atan2(y - sp, x - bx) * 5) : Math.floor((by1 - y) / 12) + (x > bx ? 50 : 0), lip = inL(x, y, 1);
    T.px(x, y, lip ? at(HS, 1) : at(HS, 3 + (pmod(id, 2) ? 0 : 1) + (x > bx + bw2 + 4 || (head && x > bx) ? 1 : 0) - ((head ? pmod(Math.floor(Math.atan2(y - sp, x - bx) * 50), 10) : (by1 - y) % 12) === 0 ? 2 : 0))); }
  for (let x = bx - bw2 - 5; x < bx + bw2 + 6; x++) { T.px(x, by1, at(HS, 5)); T.px(x, by1 + 1, at(HS, 4)); T.px(x, by1 + 2, at(HS, 3)); T.px(x, by1 + 3, at(HS, 1)); T.px(x, by1 + 4, at(HS, 0)); }
  // the doorway into the castle: a pointed arch of dressed stone, open, its leaf long gone
  const dx = 352, dw = 22, dy0 = yb - 82, dsp = dy0 + 28, dr = dw * 1.7; const inD = (x, y, g = 0) => { const ax = Math.abs(x + 0.5 - dx); if (ax > dw + g || y >= yb || y < dy0 - g - 2) return false; if (y >= dsp) return true; return Math.hypot(ax + dr - dw, y + 0.5 - dsp) <= dr + g; };
  for (let y = dy0 - 10; y < yb; y++) for (let x = dx - dw - 7; x < dx + dw + 7; x++) { if (inD(x, y)) { let l = 0; while (l < 4 && inD(x - l - 1, y)) l++; let up = 0; while (up < 6 && inD(x, y - up - 1)) up++;
      // the open doorway: black under its head, a passage going back into the castle dark; the left reveal (facing the light) dim, a worn step at the foot
      T.px(x, y, up < 4 ? E.bark[0] : y >= yb - 3 ? (y === yb - 3 ? at(DR, 1) : E.bark[0]) : l < 2 ? at(HS, 2) : l < 4 ? at(HS, 1) : y > yb - 30 && y < yb - 3 && x > dx - 4 && x < dx + 12 ? Dp[1] : Dp[0]); continue; }
    if (!inD(x, y, 6)) continue; const head = y < dsp, id = head ? Math.floor(Math.atan2(y - dsp, x - dx) * 6) : Math.floor((yb - y) / 12) + (x > dx ? 50 : 0); T.px(x, y, inD(x, y, 1) ? at(HS, 1) : at(HS, 3 + (pmod(id, 2) ? 0 : 1) + (x > dx + dw + 4 || (head && x > dx) ? 1 : 0) - ((head ? pmod(Math.floor(Math.atan2(y - dsp, x - dx) * 60), 10) : (yb - y) % 12) === 0 ? 2 : 0))); }
  // the leaf is gone: only its two hinge pins left in the right jamb
  for (const hy of [dy0 + 34, yb - 18]) { T.rect(dx + dw + 1, hy, 3, 2, IR[1]); T.px(dx + dw + 3, hy, IR[3]); }
  // a dead PEACH, fan-trained on wires (vine eyes every 44): a short trunk, ribs of grey branch splayed out and tied to the wires, side twigs
  P.vineWires(T, [96, 120, 144, 168, 192], { seed: 43, gaps: [30, 74], broken: [1, 6], skip: (x, y) => inL(x, y, 7) || inD(x, y, 7) });
  const tx = 232, ty = yb - 4; K.tube(T, [[tx, ty], [tx + 1, ty - 20], [tx - 1, ty - 36]], 7, K.DW, { b: 1, hi: 1 });
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i / 6 - 0.5) * 2.6, L = 64 + hash(i, 1, 45) * 36, P0 = K.qbez([tx, ty - 34], [tx + Math.cos(a) * L * 0.35, ty - 34 + Math.sin(a) * L * 0.55], [tx + Math.cos(a) * L, ty - 34 + Math.sin(a) * L * 0.92], 18);
    K.tube(T, P0, (t) => 4.4 - t * 2.8, K.DW, { b: 1, hi: 1 }); const S = K.walk(P0, 1); for (let k = 10; k < S.length - 4; k += 8 + (k % 4)) { const [x, y, ux, uy] = S[k], s = k % 2 ? 1 : -1; K.line(T, x, y, x + (-uy * s + ux) * 7, y + (ux * s + uy) * 7, K.DW[1]); T.px(x + (-uy * s + ux) * 7, y + (ux * s + uy) * 7, K.DW[0]); } }
  // the pipes along the foot, briar in the corner, and the canes come in through the roof
  K.pipes(T, 0, W, yb - 22, { n: 2, p: 64, cp: 128, coff: 10, chairH: 6 });
  K.briarMass(T, 420, 500, yb, { seed: 47, h: 70, n: 7 }); hang(T, 446, 30, 96, { seed: 5, dx: -18, leaves: 6 }); hang(T, 450, 32, 70, { seed: 8, dx: 12, leaves: 4 }); hang(T, 442, 28, 120, { seed: 11, dx: 4, leaves: 5, w0: 2.6 }); }

// ---- the stove house ---------------------------------------------------------------------------------------------------------------------------------------------
// a GURNEY STOVE: a tall cylinder of cast iron ringed with deep vertical fins (the heat comes off them), a moulded band top and foot, a domed crown with its
// flue, the fire door low on its front, on a stone slab. No two alike: o.r / o.h its size; o.open: the fire door hanging open on its hinge, the coals in the
// firebox showing (in the opening only: no glow baked round it); o.cold: the slots dark; o.capped: no flue to the roof, a stub on the crown under a tin cap
function gurney(T, cx, yb, o = {}) { const r = o.r ?? 15, h = o.h ?? 66, sl = yb - 6, top = sl - h;
  if (o.capped) { for (let y = top - 24; y < top - 9; y++) for (let i = 0; i < 6; i++) T.px(cx - 3 + i, y, at(IR, i === 0 ? 0 : i < 2 ? 1 : i < 4 ? 2 : 3));
    for (let j = 0; j < 4; j++) for (let i = -5 + j; i <= 5 - j; i++) T.px(cx + i, top - 25 - j, at(IR, j === 3 ? 4 : i > 0 ? 3 : 2)); T.hline(cx - 5, cx + 5, top - 24, IR[0]); for (let j = 0; j < 7; j++) T.px(cx + 2, top - 23 + j, RU[j < 4 ? 1 : 0]); }
  else { for (let y = 0; y < top - 9; y++) for (let i = 0; i < 8; i++) T.px(cx - 4 + i, y, at(IR, i === 0 ? 0 : i < 3 ? 1 : i < 6 ? 2 : 3)); for (let y = 10; y < top - 9; y += 24) { T.rect(cx - 5, y, 10, 3, IR[1]); T.hline(cx - 5, cx + 4, y, IR[3]); }
    T.rect(cx + 4, top - 30, 8, 2, IR[2]); T.px(cx + 11, top - 31, IR[4]); }
  for (let y = top; y < sl; y++) for (let x = cx - r; x <= cx + r; x++) { const q = (x + 0.5 - cx) / r, fin = pmod(x - cx, 3), k = (q < -0.6 ? 0 : q < -0.15 ? 1 : q < 0.45 ? 2 : 3) + (fin === 0 ? 1 : fin === 2 ? -1 : 0); T.px(x, y, at(IR, k)); }
  for (const [y0, hh] of [[top, 4], [sl - 7, 4], [top + Math.round(h * 0.36), 2]]) for (let y = y0; y < y0 + hh; y++) for (let x = cx - r - 2; x <= cx + r + 2; x++) { const q = (x + 0.5 - cx) / (r + 2); T.px(x, y, at(IR, (q < -0.6 ? 1 : q < 0.4 ? 2 : 3) + (y === y0 ? 1 : 0))); }
  const cr = Math.round(r * 0.6); for (let j = 0; j < cr; j++) { const hw = (r + 1) * Math.sqrt(1 - (j / cr) ** 2); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const q = (x + 0.5 - cx) / hw; T.px(x, top - 1 - j, at(IR, (q < -0.5 ? 1 : q < 0.35 ? 2 : 3) + (j > cr - 3 ? 1 : 0))); } }
  const dw = Math.round(r * 0.93), dh = Math.round(r * 0.73), dx = cx - Math.round(dw / 2), dy = sl - dh - 9;
  if (o.open) { T.rect(dx - 2, dy - 2, dw + 4, dh + 4, IR[0]); T.rect(dx, dy, dw, dh, E.bark[0]);
    // the coals: a bed of lumps along the grate, a few lit through, the hottest at the heart; the grate bars under them
    for (let i = 0; i < dw; i++) { const hh = 3 + Math.round(2 * Math.sin(Math.PI * i / dw)) + (hash(i >> 1, 1, cx) > 0.6 ? 1 : 0); for (let j = 0; j < hh; j++) { const v = hash(i >> 1, j, cx + 3), mid = Math.abs(i - dw / 2) < dw * 0.3; T.px(dx + i, dy + dh - 2 - j, j === hh - 1 ? (v > 0.5 ? FS[2] : IR[1]) : mid && j < 2 ? (v > 0.5 ? E.flame[0] : FS[4]) : v > 0.6 ? FS[3] : FS[1]); } }
    T.hline(dx, dx + dw - 1, dy + dh - 1, IR[1]);
    // the door leaf swung back on its left hinge, nearly edge-on
    for (let j = -1; j < dh + 1; j++) { T.px(dx - 3, dy + j, IR[3]); T.px(dx - 4, dy + j, IR[2]); T.px(dx - 5, dy + j + 1, IR[1]); } T.px(dx - 6, dy + 2, IR[3]); }
  else K.fireDoor(T, dx, dy, dw, dh, { cold: o.cold });
  for (let x = cx - r - 6; x <= cx + r + 6; x++) { T.px(x, sl, at(DR, 3)); for (let y = sl + 1; y < yb; y++) T.px(x, y, at(DR, y === yb - 1 ? 0 : 2)); } }
// a banana's broad blades: painted on their own layer so the tears through them (rim to rib, old age) show what is behind
function bananaL(T, x, yb, o) { const B = new P.Cv(W, T.h, true), sd = o.seed ?? 4, h = o.h ?? 80, L = o.L ?? 50, top = [x + 2, yb - h], Lf = LF;
  K.tube(B, [[x, yb], [x + 1, yb - h * 0.5], top], (t) => 9 - t * 3, K.FN.map((c) => lit(c, -1)), { b: 1, hi: 1 });
  for (let y = yb - h + 4; y < yb - 2; y += 7 + Math.floor(hash(y, 1, sd) * 4)) B.hline(x - 3, x + 2, y, Lf[0]);
  K.tube(B, K.bez([top[0] - 1, top[1] + 10], [top[0] - 8, top[1] + 18], [top[0] - 9, top[1] + 34], [top[0] - 6, top[1] + 48]), (t) => 5 - t * 2, K.DW, { b: 1, hi: 1 });
  const n = o.n ?? 6; for (let i = 0; i < n; i++) { const q = i / (n - 1), a = -Math.PI / 2 + (q - 0.5) * 2.5 + (hash(i, 2, sd) - 0.5) * 0.2, ln = L * (0.8 + 0.3 * hash(i, 3, sd)), ca = Math.cos(a), sa = Math.sin(a), back = i % 2 === 1, R = back ? Lf.map((c) => lit(c, -1)) : Lf;
    const Pt = K.qbez([top[0], top[1]], [top[0] + ca * ln * 0.55, top[1] + sa * ln * 0.6 - 8], [top[0] + ca * ln, top[1] + sa * ln * 0.3 + ln * 0.4 * Math.abs(ca)], 30), S = K.walk(Pt, 1), up = [], dn = [];
    S.forEach(([px, py, tx, ty], k) => { const u = k / S.length, wd = 10 * Math.sin(Math.PI * Math.min(1, 0.05 + u * 0.98)) + 0.5; let nx = -ty, ny = tx; if (ny > 0) { nx = -nx; ny = -ny; } up.push([px + nx * wd * 0.8, py + ny * wd * 0.8]); dn.unshift([px - nx * wd, py - ny * wd + wd * 0.2]); });
    B.poly([...up, ...dn], (xx, yy) => { let best = 1e9, side = 1; for (let k = 0; k < S.length; k += 2) { const d = (xx - S[k][0]) ** 2 + (yy - S[k][1]) ** 2; if (d < best) { best = d; side = yy < S[k][1] ? 1 : -1; } } return at(R, side > 0 ? 3 : 1); });
    K.tube(B, Pt, (t) => 2.2 - t, R, { b: 4, hi: 0 });
    // the tears: from the rim in toward the rib, across the blade
    for (let k = 8; k < S.length - 4; k += 4 + Math.floor(hash(k, i, sd) * 6)) { if (hash(k, i + 9, sd) < 0.35) continue; const [px, py, tx, ty] = S[k]; let nx = -ty, ny = tx; if (ny > 0) { nx = -nx; ny = -ny; } const sd2 = hash(k, i + 3, sd) > 0.5 ? 1 : -1;
      for (let j = 2; j < 12; j++) B.px(px + nx * j * sd2 + tx * j * 0.25, py + ny * j * sd2 + tx * 0 + (sd2 < 0 ? j * 0.2 : 0), 0); } }
  comp(T, B); }
const comp = K.comp;
function aspidistra(T, x, yb, sd) { for (let i = 0; i < 11; i++) { const a = -Math.PI / 2 + (hash(i, 1, sd) - 0.5) * 2.2, L = 12 + hash(i, 2, sd) * 8; K.leaflet(T, x + (hash(i, 3, sd) - 0.5) * 4, yb - 2, a, L, 2.4, LF, { b: 2 + (i % 3 === 0 ? 1 : 0) }); } }
function stoveHouse(T, H) { const yb = H, rb = 54, wy = rb + 6;
  roofBand(T, 0, rb, { p: 32, purlins: [16, 32], seed: 51, fog: (x, y) => 1.6 + y / rb * 1.4, max: 6, smash: 0.02 });
  K.brick(T, 0, wy, W, yb, { yb, seed: 53, tile: true, soot: 110, b: -1 });
  // the old brick flue along the floor: a long box of brick, its stone cap
  const fy = yb - 26; K.brick(T, 0, fy, W, yb, { yb, seed: 55, tile: true, ox: 3, blue: [[fy + 2, fy + 6]] }); for (let x = 0; x < W; x++) { T.px(x, fy - 4, at(DR, 3)); T.px(x, fy - 3, at(DR, 2)); T.px(x, fy - 2, at(DR, 1)); T.px(x, fy - 1, E.bark[0]); }
  // four hot pipes on wall brackets, a riser and a wheel valve by each stove
  K.pipes(T, 0, W, 116, { n: 4, gap: 3, p: 128, cp: 64, coff: 30, chairH: 3, seed: 57 });
  // two stoves, not alike: the big one at work, its fire door hanging open on the coals, its riser and wheel valve; the small one cold, its flue capped
  { const sx = 96; gurney(T, sx, fy - 4, { open: true }); for (let y = 144; y < fy - 4; y++) for (let i = 0; i < 4; i++) T.px(sx + 30 + i, y, at(IR, i === 0 ? 1 : i === 3 ? 3 : 2)); const vy = 166; for (let a = 0; a < 24; a++) { const t = a / 24 * Math.PI * 2; T.px(sx + 32 + Math.cos(t) * 4, vy + Math.sin(t) * 2, at(IR, Math.cos(t) > 0 ? 4 : 2)); } T.vline(sx + 32, vy - 2, vy + 2, IR[3]); }
  gurney(T, 300, fy - 4, { r: 11, h: 48, cold: true, capped: true });
  // the staging between the stoves: slatted deal on iron legs, a banana in a tub, aspidistras and ferns in pots
  for (const [s0, s1] of [[140, 278], [326, 580]]) { for (let x = s0; x < s1; x++) { T.px(x, fy - 34, at(WD, 3)); T.px(x, fy - 33, at(WD, 2)); T.px(x, fy - 32, at(WD, 0)); }
    for (let x = s0 + 4; x < s1; x += 40) { T.vline(x, fy - 31, fy - 5, IR[1]); T.vline(x + 1, fy - 31, fy - 5, IR[2]); } }
  const pot = (x, y, w2, h2) => { for (let j = 0; j < h2; j++) { const hw = w2 / 2 - j * 0.15; for (let i = Math.round(-hw); i < Math.round(hw); i++) T.px(x + i, y - h2 + j, at(TC, j < 2 ? 2 : (i > hw * 0.4 ? 1 : i < -hw * 0.5 ? 0 : 0) + (j === 0 ? 1 : 0))); } T.hline(Math.round(x - w2 / 2), Math.round(x + w2 / 2 - 1), y - h2 + 2, TC[0]); };
  const bx = 214; bananaL(T, bx, fy - 48, { h: 66, L: 50, seed: 59 }); for (let j = 0; j < 14; j++) for (let i = -10; i < 10; i++) T.px(bx + i, fy - 48 + j, at(WD, (i > 5 ? 2 : 1) - (j % 5 === 0 ? 1 : 0))); for (const hy of [fy - 46, fy - 39]) T.hline(bx - 10, bx + 9, hy, IR[2]);
  for (const [x, s] of [[160, 61], [262, 62], [398, 63], [540, 64]]) { aspidistra(T, x, fy - 44, s); pot(x, fy - 34, 12, 10); }
  for (const x of [182, 352, 452, 500]) { K.fern(T, x, fy - 44, { n: 6, L: 13, seed: x }); pot(x, fy - 34, 10, 9); } }

// ---- the range from the court ------------------------------------------------------------------------------------------------------------------------------------
function glassRange(T, H) { const yb = H, path = yb - 16, eave = 120, rise = 22;
  K.night(T, 0, 0, W, eave, { top: 0.8, bot: 3.4, band: 0.3 }); P.stars(T, 2, 70, 26, 71);
  // beyond the range, dark: the palm house's dome over its aisles (its own design), the campanile stack of the stoke-hole, its smoke going left
  { const S = new P.Sil(H); let m; P.fromPaint(S, (C) => { K.palmHouse(C, 320, eave + 8, { aw: 58, ah: 30, cw: 76, ch: 62, R: 40, rr: 18, seed: 61, door: false }); m = K.chimney(C, 120, eave + 8, 18, 78, { seed: 62 }); }, 3); S.paint(T); if (m) K.smoke(T, m[0], m[1], 52, { seed: 63, b: 1, r1: 10 }); }
  // the roof: a sawtooth of glazed gables (ridge-and-furrow), every 64; glazed with bars every 8, the ridge bar, a finial (now and then a bell), the valley gutters
  const inG = (x, y) => { const u = pmod(x, 64), d = Math.abs(u - 32); return y < eave && y >= eave - rise + d * rise / 32; };
  const xs = []; for (let x = 0; x < W; x += 8) if (pmod(x, 64) !== 0) xs.push(x);
  K.glazing(T, 0, eave - rise, W, eave, { xs, bw: 2, th: 3, lap: 7, seed: 73, inside: inG, smash: 0.05, fog: (x, y) => 1 + (y - eave + rise) / rise, behind: (T2) => K.night(T2, 0, eave - rise, W, eave, { top: 1, bot: 1.6, hard: true }) });
  for (let x = 0; x < W; x++) { const u = pmod(x, 64), d = Math.abs(u - 32), y = Math.round(eave - rise + d * rise / 32); T.px(x, y, at(PI, u > 32 ? 4 : 5)); T.px(x, y + 1, at(PI, 3)); }
  for (let x = 0; x < W; x += 64) { K.barV(T, x + 31, eave - rise - 2, x + 34, eave, { hi: true, seed: x }); K.finial(T, x + 32, eave - rise - 1, 8, { bell: (x / 64) % 4 === 1 }); T.rect(x - 2, eave - 3, 5, 3, IR[1]); T.hline(x - 2, x + 2, eave - 3, IR[3]); }
  // the eaves gutter and the upright glass of the front (the house's dark plants inside, kept inside it), the dwarf wall, the path and its rope-top edging
  const y0 = eave + 4, y1 = path - 14;
  const inner = (T2) => { const C = new P.Cv(W, T2.h, true); K.night(C, 0, y0, W, y1, { top: 1.6, bot: 1.2, hard: true }); for (const [x, s] of [[40, 1], [236, 2], [430, 3]]) K.palm(C, x, y1, { h: 120, lean: 6 - s * 3, n: 9, L: 48, seed: 80 + s, kind: s === 2 ? 'fan' : 'feather', fan: 13 }); for (const x of [140, 330]) K.treeFern(C, x, y1, { h: 52, L: 32, n: 9, seed: 90 + x }); darken(C, 1);
    for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) T2.px(x, y, C.get(x, y)); };
  const fx = []; for (let x = 0; x < W; x += 16) fx.push(x);
  K.glazing(T, 0, y0, W, y1, { xs: fx, ys: [eave + 24], bw: 3, th: 3, lap: 15, seed: 75, holes: [[92, 150, 8], [354, 170, 7], [372, 136, 6]], crack: 0.12, behind: inner });
  for (let x = 0; x < W; x += 64) { K.barV(T, x - 1, y0, x + 4, y1, { hi: true, seed: x + 1 }); K.footRust(T, x - 1, x + 4, y1, 7, x); }
  K.barH(T, 0, eave, W, eave + 4, { hi: true, seed: 77 }); for (let x = 0; x < W; x++) T.px(x, eave + 4, IR[1]);
  footWall(T, path, 14, { seed: 79, pipes: false });
  for (let y = path; y < yb; y++) for (let x = 0; x < W; x++) { const j = y - path; T.px(x, y, j === 0 ? at(E.earth, 3) : j < 3 ? at(E.earth, 2) : at(E.earth, hash(x >> 1, y >> 1, 81) > 0.8 ? 2 : 1)); }
  for (let x = 0; x < W; x += 8) { for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) T.px(x + i, path + j, at(TC, j === 0 ? 2 : i === 6 ? 0 : 1)); T.px(x + 3, path - 1, at(TC, 2)); T.px(x + 2, path - 1, at(TC, 1)); T.px(x + 4, path - 1, at(TC, 1)); }
  // briar up the front and over the eaves, out through the holes
  K.briarMass(T, 60, 140, path, { seed: 83, h: 96, n: 7 }); K.briarMass(T, 300, 400, path, { seed: 85, h: 110, n: 8 });
  for (const [x, y, l, d, s] of [[92, 150, 40, -12, 1], [358, 172, 30, 14, 2], [372, 136, 34, -8, 3]]) hang(T, x, y, l, { seed: s + 90, dx: d, leaves: 3 });
  K.cane(T, K.arch(332, path, 120, 70, 0.6), { w0: 3.4, seed: 97, leaves: 6, hips: 2 }); K.cane(T, K.arch(118, path, 104, -60, 0.5), { w0: 3, seed: 98, leaves: 5, hips: 1 }); }

export const ITEMS = [
  { k: 'par_palm_nave', title: 'Palm house nave: the far side in bays, gallery, palms', paint: strip(256, nave) },
  { k: 'par_far_glass', title: 'Far glass: the end wall, the night and the other glasshouses through it', paint: strip(256, farGlass) },
  { k: 'par_lean_to_wall', title: 'Lean-to on the whitewashed curtain wall: vine wires, weeping, blocked lancet, open doorway, dead peach', paint: strip(256, leanTo) },
  { k: 'par_stove_house', title: 'Stove house: flue wall, a stove at work and a cold capped one, hot pipes, banana', paint: strip(224, stoveHouse) },
  { k: 'par_glass_range', title: 'The range from the court: ridge-and-furrow, briar', paint: strip(224, glassRange) },
];

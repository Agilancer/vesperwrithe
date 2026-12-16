// Thorn Conservatory parallax, part a. ROSTER (22 strips, 512 wide, wrapping; 14 opaque, 8 silhouettes):
//  a  par_palm_nave        256  the palm house from inside: its far side in bays of 128, columns with leaf capitals, spandrel rings, a lattice gallery, the
//                               roof's purlins crowding to the eaves, palms and a tree fern in front of the glass, briar in at a smashed pane (HERO)
//  a  par_far_glass        256  FARTHEST: the great end wall seen from the nave, big panes, through them the castle's night, the MOON, Velscour's towers and
//                               the other glasshouses (the only strip with the moon and the towers but par_sil_castle)
//  a  par_lean_to_wall     256  a lean-to against the curtain wall: 8 px courses, the glass roof on a wall plate, green weeping under the rafter feet,
//                               a blocked lancet, a shut door, a dead fan-trained peach on its wires, briar in through the roof
//  a  par_stove_house      224  the hot stove house: a flue-brick wall, the old brick flue along its foot, two stoves with dim fire doors and their pipes to
//                               the roof, four hot pipes on brackets, a banana and a croton on the staging between, a steamed roof
//  a  par_glass_range      224  from the court: the long range, its ridge-and-furrow roof a sawtooth of glazed gables, briar up its front and over the
//                               eaves, smashed panes, night above
//  b  par_potting_range    208  the potting shed: castle stone, a slatted bench with soil, stacked pots, sieves on pegs, a window into the glass
//  b  par_fernery          224  the fernery: Pulhamite rock with grotto recesses, ferns in every pocket, a dripping ledge, the pool, steamed glass over
//  b  par_vinery           224  the vinery: whitewashed brick under the rafters, the old rods trained up it on wires (spurs, shrivelled bunches), pipes
//  c  par_orchid_house     208  the orchid house: slatted staging, Wardian cases, slat baskets on the rafters, blinds rolled on the glass
//  c  par_seed_store       192  the seed store: castle stone, a wall of seed drawers, sacks, seed heads hung to dry, a small window
//  c  par_boiler_room      240  the boiler room under the glass: stone, riveted girders and a grating letting the green light down, sectional boilers
//  d  par_briar_corridor   224  a glazed corridor choked by briar: arched ribs, the canes pressing on the glass outside and in through the holes
//  d  par_nettle_bed       192  outside: a garden wall with piers, cold frames at its foot, the nettle bed, night over the coping
//  d  par_gardener_office  192  the head gardener's office: stone, a deal dado, shelves of seed boxes, a plan of the palm house, a stove, a window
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

// ---- the far glass: the end wall of the nave from far inside, the night through it ----------------------------------------------------------------------------
function farGlass(T, H) { const yb = H, gl = yb - 12, top = 12;
  const xs = []; for (let x = 0; x < W; x += 64) xs.push(x);
  K.glazing(T, 0, top, W, gl, { xs, ys: [86, 168], bw: 3, th: 4, lap: 30, seed: 13, holes: [[60, 128, 9], [300, 52, 7]], crack: 0.1, glint: 0.1, algae: 3, runs: false,
    fog: (x, y) => K.cl((y - 150) / 90, 0, 1) * 1.3,
    behind: (T2) => farView(T2, top, gl, { top: 1.8, bot: 5.2, hard: false, stars: 70, seed: 17, ground: gl - 4, towers: [168, 0.8, 16], chimney: 470 }) });
  // the moon, through the old glass (painted on the panes, not the bars): a pale green-grey disc, its lit limb up and right, a dithered halo
  const mx = 404, my = 48, r = 12;
  for (let y = my - 30; y <= my + 30; y++) for (let x = mx - 30; x <= mx + 30; x++) { const c = T.get(x, y); if (!GL.includes(c)) continue; const d = Math.hypot(x + 0.5 - mx, y + 0.5 - my);
    if (d <= r) { const s = ((x + 0.5 - mx) * 0.7 - (y + 0.5 - my) * 0.6) / r; let col = s > 0.5 ? E.moon[0] : s > -0.45 ? GL[7] : GL[6]; if ([[-0.35, 0.1, 0.3], [0.2, 0.45, 0.22], [-0.1, -0.45, 0.2]].some(([a, b, q]) => Math.hypot((x + 0.5 - mx) / r - a, (y + 0.5 - my) / r - b) < q)) col = s > 0.5 ? GL[7] : GL[6]; T.px(x, y, col); }
    else if (d < r * 2.4) { const q = 1 - (d - r) / (r * 1.4), k = Math.floor(q * 2 + (K.bayer(x, y) - 0.5) * 0.9); if (k > 0) T.px(x, y, lit(c, k)); } }
  // the frame: a column every 128 (thin: it is far), the ring-beam over, curved brackets into it, the dwarf wall at the foot
  for (let x = 0; x < W; x += 128) { K.barV(T, x - 2, top, x + 4, gl, { hi: true, seed: x }); K.footRust(T, x - 2, x + 4, gl, 6, x); for (const s of [-1, 1]) K.rib(T, K.qbez([x + 1 + s * 3, top + 22], [x + 1 + s * 4, top + 3], [x + 1 + s * 20, top + 2], 12), 2); }
  K.barH(T, 0, 0, W, top, { hi: true, seed: 2 }); for (let x = 3; x < W; x += 8) T.px(x, 6, at(PI, 2)); for (let x = 0; x < W; x++) T.px(x, top, IR[0]);
  footWall(T, yb, 12, { seed: 9, pipes: false }); }

// ---- the lean-to on the curtain wall -------------------------------------------------------------------------------------------------------------------------------
function leanTo(T, H) { const yb = H, rb = 50, wy = rb + 6;
  roofBand(T, 0, rb, { p: 32, purlins: [18, 34], seed: 31, holes: [[446, 26, 9]], stars: 6, fog: (x, y) => 0.4 + y / rb * 0.8 });
  K.stone(T, 0, wy, W, yb, { yb, seed: 33, b: 2, tile: true });
  // green weeping under every second rafter foot: the condensation runs off the glass onto the wall (ragged streaks, 2 px clusters, fading down)
  for (let x = 0; x < W; x += 64) { const L = 40 + Math.floor(hash(x, 1, 35) * 70); for (let j = 0; j < L; j++) { const w = j < L * 0.4 ? 4 : j < L * 0.75 ? 3 : 2, ox = Math.round(Math.sin(j / 9 + x) * 1.2);
      for (let i = 0; i < w; i++) { if (hash((x + i) >> 1, j >> 1, 37) > 0.78 - j / L * 0.5) continue; const c = T.get(x + ox + i, wy + j); if (HS.includes(c)) T.px(x + ox + i, wy + j, j < L * 0.3 ? AL[1] : HS.indexOf(c) > 1 ? AL[0] : c); } } }
  plate(T, rb);
  // the blocked lancet: dressed stone round a pointed head, flue brick laid in it later, its sill
  const bx = 96, bw2 = 22, by0 = 104, by1 = 200; const inL = (x, y) => { if (Math.abs(x + 0.5 - bx) > bw2 || y >= by1) return false; if (y >= by0 + 20) return true; const dx = Math.abs(x + 0.5 - bx), r = bw2 * 1.6; return Math.hypot(dx + r - bw2, y - (by0 + 20)) <= r; };
  for (let y = by0 - 6; y < by1 + 6; y++) for (let x = bx - bw2 - 6; x < bx + bw2 + 6; x++) { if (inL(x, y)) continue; let near = false; for (let d = 1; d <= 5 && !near; d++) if (inL(x - d, y) || inL(x + d, y) || inL(x, y + d) || inL(x - d + 2, y + d)) near = true; if (near && y < by1) T.px(x, y, at(HS, (pmod(Math.floor(Math.atan2(y - by0 - 20, x - bx) * 6), 2) ? 3 : 4) + (x > bx ? 0 : -1))); }
  K.brick(T, bx - bw2, by0, bx + bw2 + 1, by1, { yb: by1, seed: 39, tile: true }); for (let y = by0; y < by1; y++) for (let x = bx - bw2; x <= bx + bw2; x++) if (!inL(x, y)) { const c = T.get(x, y); if (FS.includes(c) || K.BB.includes(c) || c === E.bark[1]) T.px(x, y, at(HS, 2)); }
  for (let y = by0 - 6; y < by1; y++) for (let x = bx - bw2 - 6; x < bx + bw2 + 6; x++) if (!inL(x, y) && y < by0 + 20 && T.get(x, y) === at(HS, 2)) T.px(x, y, at(HS, 2));
  for (let x = bx - bw2 - 4; x < bx + bw2 + 5; x++) { T.px(x, by1, at(HS, 5)); T.px(x, by1 + 1, at(HS, 4)); T.px(x, by1 + 2, at(HS, 2)); T.px(x, by1 + 3, at(HS, 0)); }
  // the door into the castle: a pointed arch of dressed stone, a shut plank door on strap hinges, worn step
  const dx = 352, dw = 22, dy0 = yb - 80; const inD = (x, y) => { if (Math.abs(x + 0.5 - dx) > dw || y >= yb) return false; if (y >= dy0 + 22) return true; return Math.hypot(Math.abs(x + 0.5 - dx) + dw * 0.6, y - (dy0 + 22)) <= dw * 1.6; };
  for (let y = dy0 - 6; y < yb; y++) for (let x = dx - dw - 6; x < dx + dw + 6; x++) { if (inD(x, y)) { const u = x - (dx - dw), plank = Math.floor(u / 9), pu = u - plank * 9; T.px(x, y, pu === 0 ? E.wood[0] : at(WD, 1 + (pu === 8 ? 1 : 0) + (hash(plank, y >> 3, 41) > 0.85 ? -1 : 0))); continue; }
    let near = false; for (let d = 1; d <= 5 && !near; d++) if (inD(x - d, y) || inD(x + d, y) || inD(x, y + d)) near = true; if (near) T.px(x, y, at(HS, (pmod(Math.floor(Math.atan2(y - dy0 - 22, x - dx) * 7) + (y > dy0 + 22 ? (y >> 3) : 0), 2) ? 3 : 4) + (x > dx ? 0 : -1))); }
  for (const hy of [dy0 + 30, yb - 18]) { for (let x = dx - dw; x < dx + 6; x++) { T.px(x, hy, IR[2]); T.px(x, hy + 1, IR[1]); } T.rect(dx + 4, hy - 1, 3, 4, IR[1]); T.px(dx + 5, hy - 1, IR[3]); }
  T.rect(dx + 12, dy0 + 46, 4, 6, IR[1]); T.px(dx + 14, dy0 + 47, IR[3]); for (let x = dx - dw; x <= dx + dw; x++) T.px(x, yb - 1, E.wood[0]);
  // a dead PEACH, fan-trained on wires (vine eyes in the joints): a short trunk, ribs of grey branch splayed out and tied, a few twigs
  for (let y = 120; y < yb - 20; y += 24) for (let x = 168; x < 300; x++) { if (pmod(x - 168, 44) === 0) { T.px(x, y - 1, IR[3]); T.px(x, y, IR[2]); } else T.px(x, y, hash(x >> 2, y, 43) > 0.8 ? RU[0] : IR[1]); }
  const tx = 232, ty = yb - 4; K.tube(T, [[tx, ty], [tx + 1, ty - 20], [tx, ty - 34]], 6, K.DW, { b: 1, hi: 1 });
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i / 6 - 0.5) * 2.4, L = 60 + hash(i, 1, 45) * 40, P0 = K.qbez([tx, ty - 32], [tx + Math.cos(a) * L * 0.4, ty - 32 + Math.sin(a) * L * 0.6], [tx + Math.cos(a) * L, ty - 32 + Math.sin(a) * L * 0.95], 18);
    K.tube(T, P0, (t) => 3.4 - t * 2, K.DW, { b: 1, hi: 1 }); const S = K.walk(P0, 1); for (let k = 10; k < S.length - 4; k += 9 + (k % 4)) { const [x, y, ux, uy] = S[k], s = k % 2 ? 1 : -1; K.line(T, x, y, x + (-uy * s + ux) * 6, y + (ux * s + uy) * 6, K.DW[1]); } }
  // the pipes along the foot, a step of briar in the corner and the canes come in through the roof
  K.pipes(T, 0, W, yb - 22, { n: 2, p: 64, cp: 128, coff: 10, chairH: 6 });
  K.briarMass(T, 420, 500, yb, { seed: 47, h: 70, n: 7 }); hang(T, 446, 30, 96, { seed: 5, dx: -18, leaves: 6 }); hang(T, 450, 32, 70, { seed: 8, dx: 12, leaves: 4 }); hang(T, 442, 28, 120, { seed: 11, dx: 4, leaves: 5, w0: 2.6 }); }

// ---- the stove house ---------------------------------------------------------------------------------------------------------------------------------------------
function stove(T, cx, yb) { const w = 40, h = 46, x0 = cx - w / 2, top = yb - 8 - h;
  // flue pipe to the roof (riveted joints, a collar through the plate), a damper handle
  for (let y = 0; y < top; y++) for (let i = 0; i < 8; i++) T.px(cx - 4 + i, y, at(IR, i === 0 ? 0 : i < 3 ? 1 : i < 6 ? 2 : 3)); for (let y = 8; y < top; y += 22) { T.rect(cx - 5, y, 10, 3, IR[1]); T.hline(cx - 5, cx + 4, y, IR[3]); }
  T.rect(cx + 4, top - 26, 7, 2, IR[2]); T.px(cx + 10, top - 26, IR[4]);
  // the body: a square cast-iron stove on four legs, a moulded top, the fire door with its dim ember slots, the ash door under, a hob rail
  for (let y = top; y < yb - 8; y++) for (let x = x0; x < x0 + w; x++) { const u = x - x0; T.px(x, y, at(IR, u === 0 ? 0 : u === w - 1 ? 3 : u < 4 ? 1 : 2) ); }
  for (let x = x0 - 3; x < x0 + w + 3; x++) { T.px(x, top - 4, at(IR, 3)); T.px(x, top - 3, at(IR, 2)); T.px(x, top - 2, at(IR, 1)); T.px(x, top - 1, at(IR, 0)); }
  for (let x = x0 - 2; x < x0 + w + 2; x++) { T.px(x, yb - 9, at(IR, 3)); T.px(x, yb - 8, at(IR, 1)); }
  for (const lx of [x0 + 1, x0 + w - 5]) T.rect(lx, yb - 8, 4, 8, IR[1]); for (const lx of [x0 + 1, x0 + w - 5]) T.vline(lx + 3, yb - 8, yb - 1, IR[2]);
  K.fireDoor(T, cx - 9, top + 8, 18, 15); T.rect(cx - 8, top + 32, 16, 6, IR[0]); T.hline(cx - 8, cx + 7, top + 32, IR[2]); T.rect(cx + 4, top + 34, 3, 2, IR[3]);
  // the ember's warmth on the floor in front (dithered: a glow)
  for (let y = yb - 3; y < yb; y++) for (let x = cx - 14; x < cx + 14; x++) if (K.bayer(x, y) < 0.35 - Math.abs(x - cx) / 50) T.px(x, y, E.firestone[1]); }
function croton(T, x, yb, sd) { for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + (hash(i, 1, sd) - 0.5) * 2.6, L = 10 + hash(i, 2, sd) * 9, y0 = yb - 6 - hash(i, 3, sd) * 18; K.leaflet(T, x + (hash(i, 4, sd) - 0.5) * 8, y0, a + Math.PI * (a > -Math.PI / 2 ? 0.3 : -0.3), L, 2.6, i % 3 ? K.LF : [Z.rot[0], Z.rot[0], Z.rot[1], E.flame[0], E.flame[0]], { b: 2 }); } }
function stoveHouse(T, H) { const yb = H, rb = 54, wy = rb + 6;
  roofBand(T, 0, rb, { p: 32, purlins: [16, 32], seed: 51, fog: (x, y) => 1.6 + y / rb * 1.4, max: 6, smash: 0.02 });
  K.brick(T, 0, wy, W, yb, { yb, seed: 53, tile: true, soot: 110 });
  // the old brick flue along the floor: a long box of brick, its stone cap, black with soot where the heat came through
  const fy = yb - 26; K.brick(T, 0, fy, W, yb, { yb, seed: 55, tile: true, ox: 3, blue: [[fy + 2, fy + 6]] }); for (let x = 0; x < W; x++) { T.px(x, fy - 4, at(DR, 3)); T.px(x, fy - 3, at(DR, 2)); T.px(x, fy - 2, at(DR, 1)); T.px(x, fy - 1, E.bark[0]); }
  // four hot pipes on wall brackets, a riser and a wheel valve by each stove
  K.pipes(T, 0, W, 124, { n: 4, gap: 3, p: 128, cp: 64, coff: 30, chairH: 3, seed: 57 });
  for (const sx of [128, 384]) { stove(T, sx, fy - 4 + 8); for (let y = 152; y < fy - 4; y++) for (let i = 0; i < 4; i++) T.px(sx + 34 + i, y, at(IR, i === 0 ? 1 : i === 3 ? 3 : 2)); const vy = 168; T.rect(sx + 31, vy, 10, 2, IR[3]); T.hline(sx + 31, sx + 40, vy + 2, IR[1]); T.vline(sx + 36, vy - 3, vy, IR[2]); for (let i = 0; i < 4; i++) T.px(sx + 33 + i * 2, vy - 3 + (i % 2), IR[3]); }
  // the staging between the stoves: slatted deal on iron legs, a banana in a tub, crotons in pots
  for (const [s0, s1] of [[184, 328], [440, 584]]) { for (let x = s0; x < s1; x++) { T.px(x, fy - 34, at(WD, 3)); T.px(x, fy - 33, at(WD, 2)); T.px(x, fy - 32, at(WD, 0)); }
    for (let x = s0 + 4; x < s1; x += 40) { T.vline(x, fy - 31, fy - 5, IR[1]); T.vline(x + 1, fy - 31, fy - 5, IR[2]); } }
  const pot = (x, y, w2, h2) => { for (let j = 0; j < h2; j++) { const hw = w2 / 2 - j * 0.15; for (let i = Math.round(-hw); i < Math.round(hw); i++) T.px(x + i, y - h2 + j, at(TC, j < 2 ? 3 : (i > hw * 0.4 ? 2 : i < -hw * 0.5 ? 0 : 1))); } T.hline(Math.round(x - w2 / 2), Math.round(x + w2 / 2 - 1), y - h2 + 2, TC[0]); };
  banana(T, 256, fy - 36, { h: 70, L: 46, seed: 59, dim: 1 }); for (let j = 0; j < 14; j++) for (let i = -10; i < 10; i++) T.px(256 + i, fy - 48 + j, at(WD, (i > 5 ? 2 : 1) - (j % 5 === 0 ? 1 : 0))); for (const hy of [fy - 46, fy - 39]) T.hline(246, 265, hy, IR[2]);
  for (const [x, s] of [[206, 61], [300, 62], [470, 63], [548, 64]]) { croton(T, x, fy - 44, s); pot(x, fy - 34, 12, 10); }
  for (const x of [226, 492, 520]) { K.fern(T, x, fy - 44, { n: 6, L: 13, seed: x, dim: 1 }); pot(x, fy - 34, 10, 9); } }

// ---- the range from the court ------------------------------------------------------------------------------------------------------------------------------------
function glassRange(T, H) { const yb = H, path = yb - 16, eave = 120, rise = 22;
  K.night(T, 0, 0, W, eave, { top: 0.8, bot: 2.8, hard: true }); P.stars(T, 2, 70, 26, 71);
  // the roof: a sawtooth of glazed gables (ridge-and-furrow), every 64; glazed with bars every 8, the ridge bar and its cresting, a valley gutter in each furrow
  const inG = (x, y) => { const u = pmod(x, 64), d = Math.abs(u - 32); return y < eave && y >= eave - rise + d * rise / 32; };
  const xs = []; for (let x = 0; x < W; x += 8) if (pmod(x, 64) !== 0) xs.push(x);
  K.glazing(T, 0, eave - rise, W, eave, { xs, bw: 2, th: 3, lap: 7, seed: 73, inside: inG, smash: 0.05, fog: (x, y) => 1 + (y - eave + rise) / rise, behind: (T2) => K.night(T2, 0, eave - rise, W, eave, { top: 1, bot: 1.6, hard: true }) });
  for (let x = 0; x < W; x++) { const u = pmod(x, 64), d = Math.abs(u - 32), y = Math.round(eave - rise + d * rise / 32); T.px(x, y, at(PI, u > 32 ? 4 : 5)); T.px(x, y + 1, at(PI, 3)); }
  for (let x = 0; x < W; x += 64) { K.barV(T, x + 31, eave - rise - 2, x + 34, eave, { hi: true, seed: x }); K.finial(T, x + 32, eave - rise - 1, 8, { bell: (x / 64) % 4 === 1 }); T.rect(x - 2, eave - 3, 5, 3, IR[1]); T.hline(x - 2, x + 2, eave - 3, IR[3]); }
  // the eaves gutter and the upright glass of the front, the dwarf wall, then the path
  const inner = (T2) => { K.night(T2, 0, eave, W, path - 14, { top: 1.6, bot: 1.2, hard: true }); for (const [x, s] of [[40, 1], [236, 2], [430, 3]]) K.palm(T2, x, path - 14, { h: 120, lean: 6 - s * 3, n: 9, L: 48, seed: 80 + s, kind: s === 2 ? 'fan' : 'feather', fan: 13 }); for (const x of [140, 330]) K.treeFern(T2, x, path - 14, { h: 52, L: 32, n: 9, seed: 90 + x }); darken(T2, 1); };
  const fx = []; for (let x = 0; x < W; x += 16) fx.push(x);
  const holes = K.glazing(T, 0, eave + 4, W, path - 14, { xs: fx, ys: [eave + 24], bw: 3, th: 3, lap: 15, seed: 75, holes: [[92, 150, 8], [354, 170, 7], [372, 136, 6]], crack: 0.12, behind: inner });
  for (let x = 0; x < W; x += 64) { K.barV(T, x - 1, eave + 4, x + 4, path - 14, { hi: true, seed: x + 1 }); K.footRust(T, x - 1, x + 4, path - 14, 7, x); }
  K.barH(T, 0, eave, W, eave + 4, { hi: true, seed: 77 }); for (let x = 0; x < W; x++) T.px(x, eave + 4, IR[1]);
  footWall(T, path, 14, { seed: 79, pipes: false });
  for (let y = path; y < yb; y++) for (let x = 0; x < W; x++) { const j = y - path; T.px(x, y, j === 0 ? at(E.earth, 3) : j < 3 ? at(E.earth, 2) : at(E.earth, hash(x >> 1, y >> 1, 81) > 0.8 ? 2 : 1)); }
  for (let x = 0; x < W; x += 8) { for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) T.px(x + i, path + j - 3 + 3, at(TC, j === 0 ? 2 : i === 6 ? 0 : 1)); T.px(x + 3, path - 1 + 0, at(TC, 3)); }
  // briar up the front and over the eaves, out through the holes
  K.briarMass(T, 60, 140, path, { seed: 83, h: 96, n: 7 }); K.briarMass(T, 300, 400, path, { seed: 85, h: 110, n: 8 });
  for (const [x, y, l, d, s] of [[92, 150, 40, -12, 1], [358, 172, 30, 14, 2], [372, 136, 34, -8, 3]]) hang(T, x, y, l, { seed: s + 90, dx: d, leaves: 3 });
  K.cane(T, K.arch(332, path, 120, 70, 0.6), { w0: 3.4, seed: 97, leaves: 6, hips: 2 }); K.cane(T, K.arch(118, path, 104, -60, 0.5), { w0: 3, seed: 98, leaves: 5, hips: 1 }); }

export const ITEMS = [
  { k: 'par_palm_nave', title: 'Palm house nave: the far side in bays, gallery, palms', paint: strip(256, nave) },
  { k: 'par_far_glass', title: 'Far glass: the end wall, the moon and Velscour through it', paint: strip(256, farGlass) },
  { k: 'par_lean_to_wall', title: 'Lean-to on the curtain wall: weeping, blocked lancet, dead peach', paint: strip(256, leanTo) },
  { k: 'par_stove_house', title: 'Stove house: flue wall, stoves, hot pipes, banana', paint: strip(224, stoveHouse) },
  { k: 'par_glass_range', title: 'The range from the court: ridge-and-furrow, briar', paint: strip(224, glassRange) },
];

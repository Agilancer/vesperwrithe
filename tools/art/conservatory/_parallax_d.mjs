// Thorn Conservatory parallax, part d (roster in _parallax_a.mjs): the briar-choked corridor, the nettle bed, the head gardener's office.
import * as P from './_parallax_kit.mjs';
import { pot } from './_parallax_b.mjs';
const { W, strip, roofBand, plate, hang, farView, glassBay, footWall, K, at, hash, pmod, lit, darken, GL, PI, E, Z } = P;
const { IR, RU, FS, DR, WD, LF, FN, BR, AL, HS, Dp, SK, TC, DW, RK } = K;

// ---- the briar-choked corridor ---------------------------------------------------------------------------------------------------------------------------------------
function corridor(T, H) { const yb = H, eave = 96, gl = yb - 14;
  // the far side: its glass from the floor to the eaves, the roof over it curving toward us; outside, the briar pressed solid against the panes (dark through
  // them), smashed panes where it broke in
  const holes = [[70, 150, 10], [196, 124, 9], [226, 176, 8], [330, 140, 11], [452, 112, 8], [480, 168, 9], [120, 40, 8], [400, 52, 9]];
  glassBay(T, 0, gl, { p: 64, sp: 16, ox: 8, rails: [eave, eave - 24, eave - 46, eave - 64], seed: 281, holes, fog: (x, y) => (y < eave ? 0.4 : 0.8 + (y - eave) / (gl - eave)),
    far: { top: 1.9, bot: 5.0, seed: 283, ground: gl - 4 }, innerDim: 2,
    inner: (C) => { for (const [x0, x1, h, sd] of [[-30, 120, 200, 285], [100, 230, 170, 286], [210, 360, 210, 287], [330, 470, 190, 288], [440, 560, 170, 289]]) K.briarMass(C, x0, x1, gl + 6, { seed: sd, h, n: 16, w: 5, leaves: 4, backDim: 0 }); for (let i = 0; i < 10; i++) { const x = hash(i, 1, 290) * W; K.cane(C, K.arch(x, gl + 6, 120 + hash(i, 2, 290) * 80, (hash(i, 3, 290) - 0.5) * 160, 0.5), { w0: 5, seed: 290 + i, leaves: 4 }); } } });
  for (let x = 8; x < W; x += 64) { K.barV(T, x - 2, 0, x + 4, gl, { hi: true, seed: x }); K.footRust(T, x - 2, x + 4, gl, 7, x); for (const s of [-1, 1]) K.rib(T, K.qbez([x + 1 + s * 4, eave + 22], [x + 1 + s * 5, eave + 4], [x + 1 + s * 22, eave + 2], 12), 3); }
  K.barH(T, 0, eave, W, eave + 5, { hi: true, seed: 291 }); for (let x = 0; x < W; x++) T.px(x, eave + 5, IR[1]);
  footWall(T, yb, 14, { seed: 293, pipes: false });
  // inside: canes in through every hole, arching across and hanging from the roof, a mat of it along the floor, a pane fallen and broken at the foot
  for (const [hx, hy, r] of holes) { const sd = hx + hy, dir = hash(hx, 1, 295) > 0.5 ? 1 : -1;
    if (hy < eave) { hang(T, hx, hy + 2, 50 + hash(hx, 2, 295) * 60, { seed: sd, dx: dir * (8 + hash(hx, 3, 295) * 16), leaves: 5 }); hang(T, hx + 3, hy + 3, 30 + hash(hx, 4, 295) * 30, { seed: sd + 1, dx: -dir * 10, leaves: 3, w0: 2.4 }); continue; }
    K.cane(T, K.bez([hx, hy], [hx + dir * 10, hy - 30], [hx + dir * 40, hy - 40], [hx + dir * 58, hy - 10], 30), { w0: 3.6, w1: 1.2, seed: sd, leaves: 6, hips: 1 });
    hang(T, hx - dir * 2, hy + 2, Math.min(gl - hy - 6, 30 + hash(hx, 5, 295) * 30), { seed: sd + 2, dx: -dir * 8, leaves: 3 }); }
  K.briarMass(T, 20, 110, yb - 1, { seed: 297, h: 70, n: 8 }); K.briarMass(T, 280, 360, yb - 1, { seed: 298, h: 56, n: 7 }); K.briarMass(T, 430, 500, yb - 1, { seed: 299, h: 44, n: 5 });
  for (let i = 0; i < 6; i++) { const x0 = Math.floor(hash(i, 1, 301) * W), L = 60 + hash(i, 2, 301) * 80; K.cane(T, K.bez([x0, yb - 2], [x0 + L * 0.3, yb - 8 - hash(i, 3, 301) * 10], [x0 + L * 0.7, yb - 6], [x0 + L, yb - 2], 24), { w0: 3, w1: 1.4, seed: 302 + i, leaves: 3, kink: 1.4 }); }
  for (const [x, y, s] of [[160, yb - 4, 1], [380, yb - 3, 2]]) { const pts = K.jag(x, y, 7, 303 + s); T.poly(pts.map(([a, b]) => [a, y - (y - b) * 0.25]), GL[5]); T.px(x - 2, y - 1, GL[7]); } }

// ---- the nettle bed by the garden wall ----------------------------------------------------------------------------------------------------------------------------------
function nettleBed(T, H) { const yb = H, wt = 70, wb = yb - 34;
  K.night(T, 0, 0, W, wt + 10, { top: 0.4, bot: 2.2, band: 0.3 }); P.stars(T, 2, 40, 18, 311);
  // over the wall, dark: the ridges of the ranges on its far side and the palm house dome
  { const S = new P.Sil(H), cx = 384, base = wt + 2; S.glass((x, y) => { const u = pmod(x, 24), d = Math.abs(u - 12); return x < 300 && y >= wt - 12 + d && y < base; }, 0, wt - 14, 300, base, 3, { p: 6 });
    S.glass((x, y) => { const dx = Math.abs(x + 0.5 - cx); if (y >= base) return false; if (dx < 70 && y >= base - 16) return true; if (dx < 26 && y >= base - 30) return true; const dy = base - 30 - y; return dy >= 0 && dx < 26 * Math.sqrt(Math.max(0, 1 - (dy / 24) ** 2)); }, cx - 72, base - 60, cx + 72, base, 3, { p: 6, ox: cx, ys: [base - 30, base - 16] });
    S.rect(cx - 4, base - 62, cx + 4, base - 52, 3); S.rect(cx - 1, base - 70, cx + 1, base - 62, 3); S.paint(T); }
  // the wall: garden brick, piers every 128 standing proud (lit right face), stone coping and pier caps with balls, damp at the foot
  K.brick(T, 0, wt, W, wb, { yb: wb, seed: 315, tile: true, damp: 6, b: -1 });
  for (let x = 0; x < W; x++) { T.px(x, wt - 4, at(DR, 3)); T.px(x, wt - 3, at(DR, 2)); T.px(x, wt - 2, at(DR, 2)); T.px(x, wt - 1, at(DR, 1)); T.px(x, wt, E.bark[0]); }
  for (let px0 = 54; px0 < W; px0 += 128) { const B = new P.Cv(W, T.h, true); K.brick(B, px0, wt - 14, px0 + 22, wb, { yb: wb, seed: 317 + px0, tile: true, damp: 6, ox: 3 }); for (let y = wt - 14; y < wb; y++) for (let x = px0; x < px0 + 22; x++) T.px(x, y, x >= px0 + 19 ? lit(B.get(x, y), 1) : x === px0 ? E.bark[0] : B.get(x, y));
    for (let x = px0 - 3; x < px0 + 25; x++) { T.px(x, wt - 18, at(DR, 3)); T.px(x, wt - 17, at(DR, 2)); T.px(x, wt - 16, at(DR, 2)); T.px(x, wt - 15, at(DR, 1)); T.px(x, wt - 14, E.bark[0]); }
    const bx = px0 + 11, by = wt - 25; for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const d = Math.hypot(i + 0.5, j + 0.5); if (d > 6) continue; T.px(bx + i, by + j, at(DR, (i - j) / 6 > 0.5 ? 3 : (i - j) / 6 > -0.4 ? 2 : 1)); } T.rect(bx - 3, wt - 20, 7, 2, at(DR, 2)); T.hline(bx - 3, bx + 3, wt - 20, DR[3]); }
  // the bed: earth, the cold frames along the wall's foot, the nettles thick in front of them and in the gaps, briar on the wall
  for (let y = wb; y < yb; y++) for (let x = 0; x < W; x++) T.px(x, y, at(E.earth, y === wb ? 3 : hash(x >> 1, y >> 1, 319) > 0.8 ? 2 : 1));
  K.coldFrames(T, 0, W, yb - 6, { lw: 32, fh: 14, kh: 10, seed: 321, tile: true });
  for (let x = 0; x < W; x++) for (let y = yb - 6; y < yb; y++) T.px(x, y, at(E.earth, y === yb - 6 ? 2 : hash(x >> 1, y, 323) > 0.75 ? 1 : 0));
  for (const [x0, x1, h, sd] of [[0, 70, 36, 325], [96, 190, 30, 326], [214, 300, 40, 327], [330, 420, 28, 328], [446, 512, 38, 329]]) K.nettles(T, x0, x1, yb - 1, { h, seed: sd });
  K.briarMass(T, 150, 230, wb, { seed: 331, h: 80, n: 7 }); K.cane(T, K.arch(176, wb, 90, 90, 0.5), { w0: 3.4, seed: 333, leaves: 6, hips: 2 }); K.briarMass(T, 400, 450, wb, { seed: 335, h: 60, n: 5 }); }

// ---- the head gardener's office --------------------------------------------------------------------------------------------------------------------------------------------
// a TORTOISE stove: a squat round-shouldered iron body on three legs, its fire door warm in the slots, a pipe up to the beams
function tortoise(T, cx, yb) { const r = 13, cy = yb - 20; for (let y = 0; y < cy - 12; y++) for (let i = 0; i < 6; i++) T.px(cx - 3 + i, y, at(IR, i === 0 ? 0 : i < 3 ? 1 : i < 5 ? 2 : 3)); T.rect(cx - 4, 40, 8, 3, IR[1]); T.hline(cx - 4, cx + 3, 40, IR[3]);
  for (let y = cy - 14; y < cy + 12; y++) for (let x = cx - r - 1; x <= cx + r + 1; x++) { const d = Math.hypot((x + 0.5 - cx) / (r + 1), (y + 0.5 - cy) / 14); if (d > 1) continue; const s = ((x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8) / r; T.px(x, y, at(IR, s > 0.55 ? 4 : s > 0 ? 3 : s > -0.5 ? 2 : 1)); }
  for (let x = cx - r - 2; x <= cx + r + 2; x++) { T.px(x, cy - 1, IR[3]); T.px(x, cy, IR[1]); } T.rect(cx - 4, cy - 17, 8, 3, IR[3]);
  K.fireDoor(T, cx - 6, cy + 2, 12, 7); for (const lx of [cx - 9, cx + 7]) { T.vline(lx, cy + 11, yb - 1, IR[1]); T.vline(lx + 1, cy + 11, yb - 1, IR[2]); }
  for (let x = cx - 18; x < cx + 18; x++) for (let y = yb - 3; y < yb; y++) if (K.bayer(x, y) < 0.3 - Math.abs(x - cx) / 70) T.px(x, y, E.firestone[1]); }
function office(T, H) { const yb = H, cb = 16, dado = yb - 52;
  // the walls plastered and distempered (buff gone dingy), cracked in places, fallen in one to the coursed stone, the damp risen over the dado
  P.plaster(T, 0, cb, W, dado, { seed: 341, tide: 18, holes: [[322, 112, 18, 12], [500, 46, 9, 6]], cracks: [[104, 30, 3, 11], [36, 96, 2, 12], [300, 110, 3, 13], [412, 38, 2, 14]] });
  // the ceiling plastered too, in its shadow; a moulded cornice where it meets the wall (a fillet, a cove, a bead), a crack along the cove
  for (let y = 0; y < cb; y++) for (let x = 0; x < W; x++) T.px(x, y, y < cb - 6 ? E.bark[1] : y === cb - 6 ? P.PL[0] : y < cb - 3 ? P.PL[1] : y === cb - 3 ? P.PL[2] : y === cb - 2 ? P.PL[0] : y === cb - 1 ? P.PL[2] : P.PL[1]);
  for (let x = 0; x < W; x++) { T.px(x, cb, P.PL[0]); if (x > 140 && x < 230) T.px(x, cb - 4 + Math.round(Math.sin(x / 9)), E.bark[1]); }
  // the dado of deal boards (beaded, varnish gone dark), its rail, the skirting
  for (let y = dado; y < yb; y++) for (let x = 0; x < W; x++) { const u = pmod(x, 8); T.px(x, y, u === 7 ? E.wood[0] : at(WD, (u === 0 ? 2 : 1) - (P.fb(x, 343, y >> 4) > 0.7 ? 1 : 0))); }
  for (let x = 0; x < W; x++) { T.px(x, dado - 3, at(WD, 3)); T.px(x, dado - 2, at(WD, 2)); T.px(x, dado - 1, at(WD, 1)); T.px(x, dado, E.wood[0]); for (let y = yb - 6; y < yb; y++) T.px(x, y, at(WD, y === yb - 6 ? 3 : y === yb - 1 ? 0 : 1)); }
  // a window into the glass (its sill, green panes, a palm frond pressed on them), shelves of seed boxes, the plan of the palm house in its frame
  const wx = 40, wy = 34, ww = 60, wh = 58;
  { const B = new P.Cv(W, T.h, true); farView(B, wy, wy + wh, { top: 2.2, bot: 3.4, seed: 345, ground: wy + wh + 30 }); K.palm(B, wx + 70, wy + wh + 80, { h: 120, lean: -10, n: 10, L: 52, seed: 347 }); darken(B, 1); for (let y = wy; y < wy + wh; y++) for (let x = wx; x < wx + ww; x++) T.px(x, y, B.get(x, y)); }
  K.glazing(T, wx, wy, wx + ww, wy + wh, { xs: [wx + 18, wx + 38], ys: [wy + 28], bw: 3, th: 3, lap: 10, seed: 349, footRust: false, fog: () => 1, glint: 0.4 });
  for (let y = wy - 5; y < wy + wh + 3; y++) for (let x = wx - 5; x < wx + ww + 5; x++) if (x < wx || x >= wx + ww || y < wy || y >= wy + wh) T.px(x, y, P.PL[x < wx ? 0 : x >= wx + ww ? 3 : y < wy ? 0 : 2]);
  for (let x = wx - 7; x < wx + ww + 7; x++) { T.px(x, wy + wh + 3, at(WD, 3)); T.px(x, wy + wh + 4, at(WD, 2)); T.px(x, wy + wh + 5, E.wood[0]); } pot(T, wx + 14, wy + wh + 3, 10, 8); K.fern(T, wx + 14, wy + wh - 6, { n: 6, L: 10, seed: 351 });
  for (const sy of [62, 96]) { for (let x = 150; x < 300; x++) { T.px(x, sy, at(WD, 3)); T.px(x, sy + 1, at(WD, 2)); T.px(x, sy + 2, E.wood[0]); }
    for (let x = 154; x < 296; x += 16 + Math.floor(hash(x, sy, 353) * 4)) { const bw = 12 + Math.floor(hash(x, 1, 353) * 3), bh = 8 + Math.floor(hash(x, 2, 353) * 6); for (let j = 0; j < bh; j++) for (let i = 0; i < bw; i++) T.px(x + i, sy - bh + j, at(WD, (j === 0 ? 3 : i === bw - 1 ? 3 : 2) - (j === 3 ? 1 : 0))); T.rect(x + 3, sy - bh + 4, bw - 6, 2, Z.bone[0]); } }
  { const fx = 330, fy = 40, fw = 74, fh = 50; for (let y = fy - 4; y < fy + fh + 4; y++) for (let x = fx - 4; x < fx + fw + 4; x++) T.px(x, y, (x < fx || x >= fx + fw || y < fy || y >= fy + fh) ? at(WD, (y < fy ? 2 : x >= fx + fw ? 3 : 1)) : Z.gambeson[1]);
    for (let y = fy + 2; y < fy + fh - 2; y++) for (let x = fx + 2; x < fx + fw - 2; x++) if (P.fb(x, 355, y >> 2) > 0.7) T.px(x, y, Z.gambeson[0]);
    // the drawing: the palm house's elevation (aisles, the centre block, the dome and its ribs, the lantern), a ground line, ruled in sepia
    const C = (x, y) => T.px(fx + x, fy + y, E.bark[2]), gy = fh - 8; for (let x = 6; x < fw - 6; x++) C(x, gy); for (const [a, b] of [[8, 22], [fw - 22, fw - 8]]) { for (let y = gy - 10; y < gy; y++) { C(a, y); C(b, y); } for (let x = a; x <= b; x++) C(x, gy - 10 - Math.round(Math.sin((x - a) / (b - a) * Math.PI / 2 * (a < 30 ? 1 : -1) + (a < 30 ? 0 : Math.PI / 2)) * 4)); }
    for (let y = gy - 20; y < gy; y++) { C(22, y); C(fw - 22, y); } for (let a = 0; a <= 40; a++) { const t = Math.PI * a / 40; C(fw / 2 + Math.cos(t) * 15, gy - 20 - Math.sin(t) * 13); } for (const k of [-8, 0, 8]) for (let y = gy - 32; y < gy - 20; y++) if (Math.abs(k) < Math.sqrt(Math.max(0, 1 - ((gy - 20 - y) / 13) ** 2)) * 15) C(fw / 2 + k * (1 - (gy - 20 - y) / 18), y);
    for (let y = gy - 38; y < gy - 33; y++) { C(fw / 2 - 2, y); C(fw / 2 + 2, y); } C(fw / 2, gy - 40); C(fw / 2, gy - 41); for (let x = 6; x < fw - 6; x += 3) C(x, fh - 4); }
  // the bells on their springs over the door-head (the house bells: one for each house, the castle's own device), a coat on a peg, the stove, the desk
  for (let i = 0; i < 4; i++) { const bx = 432 + i * 14, by = 30; T.hline(bx - 3, bx + 3, by - 6, IR[2]); for (let j = 0; j < 6; j++) T.px(bx + (j % 2 ? 1 : -1), by - 5 + j, IR[3]); K.bell(T, bx, by + 1, 7, E.bronze, 2); } for (let x = 426; x < 486; x++) { T.px(x, 22, at(WD, 3)); T.px(x, 23, at(WD, 1)); }
  { const px = 470, py = 70; T.rect(px - 1, py, 3, 3, WD[3]); for (let y = py + 2; y < py + 46; y++) { const hw = 3 + Math.min(8, (y - py) * 0.5); for (let x = Math.round(px - hw); x < Math.round(px + hw); x++) T.px(x, y, at(Z.ragB, (x > px + hw * 0.4 ? 2 : 1) - (pmod(x - px, 5) === 0 && y > py + 14 ? 1 : 0))); } }
  tortoise(T, 420, yb - 2);
  const dx0 = 150, dx1 = 290, dy = yb - 30; for (let x = dx0; x < dx1; x++) { T.px(x, dy, at(WD, 4)); T.px(x, dy + 1, at(WD, 3)); T.px(x, dy + 2, at(WD, 2)); T.px(x, dy + 3, E.wood[0]); for (let y = dy + 4; y < dy + 12; y++) T.px(x, y, at(WD, pmod(x - dx0, 46) === 0 ? 0 : 1)); }
  for (const lx of [dx0 + 2, dx1 - 6]) for (let y = dy + 12; y < yb - 6; y++) for (let i = 0; i < 4; i++) T.px(lx + i, y, at(WD, i === 3 ? 2 : 1));
  for (let j = 0; j < 6; j++) for (let i = 0; i < 26; i++) T.px(190 + i, dy - 6 + j, j === 0 ? Z.rot[0] : i === 25 ? Z.rot[1] : j === 5 ? E.bark[0] : (i < 2 ? Z.rot[0] : Z.bone[0])); for (let i = 0; i < 14; i++) T.px(230 + i, dy - 1, Z.bone[1]); T.rect(250, dy - 14, 6, 13, GL[3]); T.rect(250, dy - 16, 6, 2, E.bronze[2]); T.px(254, dy - 12, GL[6]); }

export const ITEMS = [
  { k: 'par_briar_corridor', title: 'Briar-choked corridor: glass pressed solid, canes in through the holes', paint: strip(224, corridor) },
  { k: 'par_nettle_bed', title: 'Nettle bed: garden wall with piers, cold frames, nettles', paint: strip(192, nettleBed) },
  { k: 'par_gardener_office', title: "Head gardener's office: distempered plaster over a deal dado, plan of the palm house, house bells, stove", paint: strip(192, office) },
];

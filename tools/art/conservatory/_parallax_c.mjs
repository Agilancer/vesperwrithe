// Thorn Conservatory parallax, part c (roster in _parallax_a.mjs): the orchid house, the seed store, the boiler room.
import * as P from './_parallax_kit.mjs';
import { pot, potStack } from './_parallax_b.mjs';
const { W, strip, roofBand, plate, hang, farView, glassBay, footWall, K, at, hash, pmod, lit, darken, GL, PI, E, Z } = P;
const { IR, RU, FS, DR, WD, LF, FN, BR, AL, HS, Dp, SK, TC, DW, RK } = K;

// ---- the orchid house ----------------------------------------------------------------------------------------------------------------------------------------------
// an orchid in a pot: strap leaves fanning from pseudobulbs, an arching spike (dead and brown on most, a few pale flowers left on one)
function orchid(T, x, yb, sd, o = {}) { pot(T, x, yb, 10, 8); for (let i = 0; i < 3; i++) { const bx = x - 3 + i * 3; for (let j = 0; j < 4; j++) T.px(bx, yb - 9 - j, at(FN, j === 3 ? 2 : 1)); T.px(bx + 1, yb - 10, FN[2]); }
  for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i / 5 - 0.5) * 2.4 + (hash(i, 1, sd) - 0.5) * 0.3; K.leaflet(T, x + (i - 2.5) * 0.8, yb - 10, a, 9 + hash(i, 2, sd) * 5, 1.8, LF, { b: 2 + (i % 2) }); }
  const dead = !o.bloom, dir = hash(sd, 3, 1) > 0.5 ? 1 : -1, Sp = K.qbez([x, yb - 12], [x + dir * 4, yb - 36], [x + dir * 16, yb - 30], 14); for (const [px, py] of Sp) T.px(px, py, dead ? E.bark[2] : FN[1]);
  if (!dead) for (let k = 7; k < Sp.length; k += 2) { const [px, py] = Sp[k]; T.px(px, py + 1, Z.bone[1]); T.px(px + 1, py + 1, Z.bone[0]); T.px(px, py + 2, Z.flesh[2]); T.px(px - 1, py + 1, Z.bone[0]); } else { const [ex, ey] = Sp[Sp.length - 1]; T.px(ex, ey + 1, E.bark[1]); T.px(ex + dir, ey + 2, E.bark[2]); } }
// a WARDIAN CASE: a glazed box on a deal stand, its hipped glass lid, iron-framed, misted inside, a fern crowded in it
export function wardian(T, cx, yb, w, h, sd) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, base = yb - 6, top = base - h, lid = 10;
  for (let x = x0 - 2; x < x1 + 2; x++) for (let y = base; y < yb; y++) T.px(x, y, at(WD, (y === base ? 3 : 1) + (x >= x1 ? 1 : 0) - (y === yb - 1 ? 1 : 0)));
  { const B = new P.Cv(W, T.h, true); for (let y = top - lid; y < base; y++) for (let x = x0; x < x1; x++) B.px(x, y, E.earth[1]); K.fern(B, cx - w * 0.2, base - 2, { n: 7, L: h * 0.5, seed: sd }); K.fern(B, cx + w * 0.22, base - 2, { n: 6, L: h * 0.42, seed: sd + 1 });
    const inside = (x, y) => y >= top || Math.abs(x + 0.5 - cx) <= (w / 2) * (1 - (top - y) / lid) + 0.5;
    for (let y = top - lid; y < base; y++) for (let x = x0; x < x1; x++) if (inside(x, y)) T.px(x, y, B.get(x, y));
    K.glazing(T, x0, top - lid, x1, base, { xs: [Math.round(cx) - 1], ys: [top], bw: 2, th: 2, lap: 8, seed: sd, inside, footRust: false, runs: true, fog: () => 1.2, glint: 0.5, crack: 0.15 }); }
  for (let y = top; y < base; y++) { T.px(x0, y, at(PI, 2)); T.px(x1 - 1, y, at(PI, 4)); } for (let x = x0; x < x1; x++) { T.px(x, base - 1, at(PI, 2)); }
  for (let j = 0; j <= lid; j++) { const hw = (w / 2) * (1 - j / lid); T.px(cx - hw, top - j, at(PI, 3)); T.px(cx + hw - 1, top - j, at(PI, 5)); } T.px(cx, top - lid - 1, at(PI, 4)); T.px(cx, top - lid - 2, at(PI, 3)); }
// a teak slat basket hung from a rafter on three chains, an orchid in it with its roots trailing out under it
function basket(T, cx, y, sd) { for (let j = 0; j < 22; j++) { T.px(cx - Math.round(j * 0.3), y - 22 + j, pmod(j, 2) ? IR[2] : IR[1]); T.px(cx + Math.round(j * 0.3), y - 22 + j, pmod(j, 2) ? IR[3] : IR[1]); }
  for (let j = 0; j < 8; j++) for (let i = -7; i <= 7; i++) T.px(cx + i, y + j, pmod(j, 3) === 2 ? (Math.abs(i) < 6 ? E.bark[0] : WD[1]) : at(WD, (i > 3 ? 3 : 2) - (pmod(j, 3) === 1 ? 1 : 0)));
  for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i / 4 - 0.5) * 2.6; K.leaflet(T, cx + (i - 2) * 1.5, y - 1, a, 8 + hash(i, 1, sd) * 4, 1.6, LF, { b: 2 }); }
  for (let i = 0; i < 6; i++) { const rx = cx - 5 + i * 2, L = 6 + Math.floor(hash(i, 2, sd) * 14); for (let j = 0; j < L; j++) T.px(rx + Math.round(Math.sin(j / 4 + i) * 0.8), y + 8 + j, j === L - 1 ? DW[3] : DW[2]); } }
function orchidHouse(T, H) { const yb = H, rb = 34, sy = yb - 32, gl = sy - 10;
  // the roof and the far glass: blinds outside it (rolled at the ridge, one let half down in each pair of bays) dark through the panes
  const inner = (C) => { for (let b = 0; b < 8; b++) { const x0 = b * 64 + 3, x1 = x0 + 58, down = hash(b, 1, 211) > 0.5 ? 30 + Math.floor(hash(b, 2, 211) * 40) : 0; for (let y = rb + 4; y < rb + 10; y++) for (let x = x0; x < x1; x++) C.px(x, y, at(DW, y === rb + 4 ? 2 : 1));
    if (down) K.blind(C, x0, x1, rb + 10, rb + 10 + down, { seed: b }); } };
  roofBand(T, 0, rb, { p: 64, ox: 24, purlins: [12, 24], seed: 213, fog: (x, y) => 1.2 + y / rb, inner: (C) => { for (let b = 0; b < 8; b++) for (let y = 2; y < 12; y++) for (let x = b * 64 + 4; x < b * 64 + 60; x++) C.px(x, y, at(DW, pmod(y, 3) === 2 ? 0 : 1)); }, plate: false });
  glassBay(T, rb, gl, { p: 128, sp: 16, ox: -1, rails: [rb + 30], seed: 215, far: { top: 1.6, bot: 4.2, seed: 217, ground: gl - 8 }, inner, innerDim: 1, fog: (x, y) => 0.8 + (y - rb) / (gl - rb) * 1.2 });
  K.barH(T, 0, rb, W, rb + 4, { hi: true, seed: 219 }); for (let x = 0; x < W; x++) T.px(x, rb + 4, IR[1]);
  footWall(T, sy + 4, 14, { seed: 221, pipes: false }); for (let y = sy + 4; y < yb; y++) for (let x = 0; x < W; x++) T.px(x, y, at(E.earth, y === sy + 4 ? 2 : hash(x >> 1, y >> 1, 223) > 0.8 ? 1 : 0));
  // hanging baskets from the rafters (well overhead)
  for (const [x, y] of [[40, 52], [168, 60], [232, 48], [360, 58], [488, 50]]) basket(T, x, y, x);
  // the staging: slatted deal on iron standards, the hot pipes under it; on it orchids in rows, Wardian cases, a few pots fallen
  K.pipes(T, 0, W, sy + 12, { n: 2, p: 64, cp: 128, coff: 70, off: 30, chairH: 4, seed: 225 });
  for (let x = 0; x < W; x++) { T.px(x, sy, at(WD, pmod(x, 8) === 7 ? 0 : 3)); T.px(x, sy + 1, at(WD, pmod(x, 8) === 7 ? 0 : 2)); T.px(x, sy + 2, E.wood[0]); for (let y = sy + 3; y < sy + 7; y++) T.px(x, y, at(WD, y === sy + 3 ? 2 : 1)); T.px(x, sy + 7, E.wood[0]); }
  for (let x = 20; x < W; x += 64) for (let y = sy + 8; y < yb; y++) { T.px(x, y, IR[1]); T.px(x + 1, y, IR[2]); T.px(x + 2, y, IR[3]); }
  wardian(T, 112, sy, 46, 30, 227); wardian(T, 372, sy, 34, 24, 229);
  for (let x = 6; x < W; x += 13 + Math.floor(hash(x, 1, 231) * 6)) { if (Math.abs(x - 112) < 30 || Math.abs(x - 372) < 24) continue; if (hash(x, 2, 231) < 0.12) { for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) T.px(x - 4 + j, sy - 1 - i + Math.round(j * 0.1), at(TC, i === 5 ? 1 : 0)); continue; } orchid(T, x, sy, x, { bloom: hash(x, 3, 231) > 0.82 }); } }

// ---- the seed store ------------------------------------------------------------------------------------------------------------------------------------------------
// a bunch of seed heads hung to dry: the stalks tied at the top, the heads hanging, each tapering to one tail
function seedHeads(T, x, y, sd) { T.rect(x - 2, y, 5, 3, DW[1]); T.hline(x - 2, x + 2, y, DW[3]); for (let i = 0; i < 7; i++) { const dx = (i - 3) * 1.6 + (hash(i, 1, sd) - 0.5), L = 14 + hash(i, 2, sd) * 10;
    const P0 = K.qbez([x, y + 2], [x + dx * 1.5, y + L * 0.5], [x + dx * 2.6, y + L], 10); for (const [px, py] of P0) T.px(px, py, DW[2]);
    const [hx, hy] = P0[P0.length - 1]; for (let j = 0; j < 8; j++) { const hw = j < 2 ? 1 : j < 5 ? 1.5 : 1 - (j - 5) * 0.4; for (let k = Math.round(-hw); k <= Math.round(hw); k++) T.px(hx + k + dx * 0.15 * j, hy + j, at(DW, (k > 0 ? 3 : 2) - (j > 5 ? 1 : 0))); } T.px(hx + dx * 1.2, hy + 9, DW[1]); } }
// a sack of seed slumped against the wall: hessian, its neck tied
function sack(T, x, yb, w, h, sd) { for (let y = yb - h; y < yb; y++) { const q = (y - (yb - h)) / h, hw = w / 2 * (q < 0.2 ? 0.45 + q * 1.5 : 0.75 + 0.25 * Math.sin(Math.PI * Math.min(1, q * 1.1))); for (let i = Math.round(-hw); i < Math.round(hw); i++) T.px(x + i, y, at(DW, (i > hw * 0.35 ? 3 : i < -hw * 0.5 ? 1 : 2) - (pmod(y + i, 4) === 0 && hash(i, y, sd) > 0.6 ? 1 : 0))); }
  T.hline(x - 3, x + 2, yb - h + 4, E.bark[1]); for (let j = 0; j < 4; j++) T.px(x - 1 + j % 2, yb - h - 1 - j, DW[2]); }
// a glass seed jar: a squat jar, the seeds in it dark to a level, a lit glint, a lid
function jar(T, x, yb, h, sd) { const w = 9; for (let y = yb - h; y < yb; y++) for (let i = 0; i < w; i++) { const lvl = yb - Math.round(h * (0.3 + 0.6 * hash(x, 1, sd))); T.px(x + i, y, y >= lvl ? at([E.bark[0], E.bark[1], E.earth[2], Z.ragB[1]], hash(i, y, sd) > 0.7 ? 3 : 1 + (i > 6 ? 1 : 0)) : at(GL, 2 + (i === w - 2 ? 3 : 0))); }
  T.rect(x, yb - h - 2, w, 2, at(IR, 2)); T.hline(x, x + w - 1, yb - h - 2, IR[3]); T.px(x + w - 2, yb - h + 2, GL[6]); }
function seedStore(T, H) { const yb = H, cb = 18;
  K.stone(T, 0, cb, W, yb, { yb, seed: 241, b: 2, tile: true });
  // heavy ceiling beams on stone corbels (dark), boards between
  for (let y = 0; y < cb; y++) for (let x = 0; x < W; x++) T.px(x, y, pmod(y, 5) === 4 ? E.wood[0] : at(WD, 0));
  for (let x = 0; x < W; x += 128) { for (let y = 0; y < cb + 10; y++) for (let i = 0; i < 12; i++) T.px(x + i, y, at(WD, i === 0 ? 0 : i === 11 ? 3 : y === cb + 9 ? 0 : 2)); for (let y = cb + 10; y < cb + 18; y++) for (let i = -2; i < 14 - (y - cb - 10); i++) T.px(x + i + (y - cb - 10) * 0, y, at(HS, i > 9 ? 5 : 4)); }
  for (let x = 0; x < W; x++) { T.px(x, cb, E.bark[0]); T.px(x, cb + 1, at(HS, 1)); }
  // a line along the beam-ends with seed heads hung to dry (well above the head), and a little deep window with bars, its glass green
  for (let x = 0; x < W; x++) T.px(x, cb + 6, pmod(x, 128) < 12 ? at(WD, 3) : DW[1]); for (let x = 20; x < W; x += 22 + Math.floor(hash(x, 1, 243) * 10)) if (pmod(x, 128) > 16 && pmod(x, 128) < 120) seedHeads(T, x, cb + 6, x);
  const wx = 300, wy = 64, ww = 30, wh = 36;
  for (let y = wy - 8; y < wy + wh + 6; y++) for (let x = wx - 8; x < wx + ww + 8; x++) { const inW = x >= wx && x < wx + ww && y >= wy && y < wy + wh, inR = x >= wx - 6 && x < wx + ww + 6 && y >= wy - 6 && y < wy + wh + 4; if (inW) continue; if (inR) T.px(x, y, at(HS, (x < wx ? 1 : x >= wx + ww ? 3 : y < wy ? 1 : 4))); }
  { const B = new P.Cv(W, T.h, true); farView(B, wy, wy + wh, { top: 2.4, bot: 3.6, seed: 245, ground: wy + wh - 2 }); for (let y = wy; y < wy + wh; y++) for (let x = wx; x < wx + ww; x++) T.px(x, y, B.get(x, y)); K.glazing(T, wx, wy, wx + ww, wy + wh, { xs: [wx + 13], ys: [wy + 17], bw: 3, th: 3, lap: 9, seed: 247, footRust: false, fog: () => 1.3 }); }
  for (let i = 0; i < 4; i++) for (let y = wy; y < wy + wh; y++) { const x = wx + 3 + i * 8; T.px(x, y, IR[1]); T.px(x + 1, y, IR[3]); }
  for (let x = wx - 7; x < wx + ww + 7; x++) { T.px(x, wy + wh, at(HS, 5)); T.px(x, wy + wh + 1, at(HS, 3)); T.px(x, wy + wh + 2, at(HS, 0)); }
  // the seed cabinet: a deal case of small drawers (each a pull and a blank label plate), a cornice, a plinth
  const cx0 = 40, cx1 = 216, cy0 = 70, dw = 16, dh = 10;
  for (let y = cy0 - 6; y < yb; y++) for (let x = cx0 - 4; x < cx1 + 4; x++) T.px(x, y, at(WD, y < cy0 - 2 ? (y === cy0 - 6 ? 4 : 3) : x >= cx1 ? 2 : 1));
  for (let y = cy0; y < yb - 10; y += dh) for (let x = cx0; x + dw <= cx1; x += dw) { for (let j = 0; j < dh - 1; j++) for (let i = 0; i < dw - 1; i++) T.px(x + i, y + j, at(WD, (j === 0 ? 3 : i === dw - 2 ? 3 : 2) - (hash(x, y, 249) > 0.92 ? 1 : 0))); for (let i = 0; i < dw; i++) T.px(x + i, y + dh - 1, E.wood[0]); for (let j = 0; j < dh; j++) T.px(x + dw - 1, y + j, E.wood[0]);
    T.rect(x + 4, y + 2, 7, 3, Z.bone[0]); T.hline(x + 4, x + 10, y + 2, Z.bone[1]); T.px(x + 7, y + 6, E.bronze[3]); T.px(x + 8, y + 6, E.bronze[2]);
    if (hash(x, y, 251) > 0.94) { for (let j = 0; j < dh - 1; j++) for (let i = 0; i < dw - 1; i++) T.px(x + i, y + j + 3, at(WD, j < 2 ? 3 : 2)); for (let i = 0; i < dw - 1; i++) T.px(x + i, y + 2, E.bark[0]); } }
  for (let x = cx0 - 4; x < cx1 + 4; x++) for (let y = yb - 10; y < yb; y++) T.px(x, y, at(WD, y === yb - 10 ? 3 : y === yb - 1 ? 0 : 1));
  // a shelf of seed jars, a scale on a table, sacks; the far bay: shelves of jars and seed trays
  for (const sy of [96, 128]) { for (let x = 260; x < 470; x++) { T.px(x, sy, at(WD, 3)); T.px(x, sy + 1, at(WD, 2)); T.px(x, sy + 2, E.wood[0]); } for (let x = 266; x < 466; x += 12 + Math.floor(hash(x, sy, 253) * 6)) jar(T, x, sy, 12 + Math.floor(hash(x, 2, 253) * 5), x + sy); }
  for (const [x, w, h] of [[250, 26, 30], [280, 22, 24], [470, 28, 34], [500, 22, 26]]) sack(T, x, yb, w, h, x);
  // the table with its brass scales (the beam, the pans, the post)
  const tx = 360, ty = yb - 30; for (let x = tx - 34; x < tx + 34; x++) { T.px(x, ty, at(WD, 4)); T.px(x, ty + 1, at(WD, 3)); T.px(x, ty + 2, at(WD, 2)); T.px(x, ty + 3, E.wood[0]); } for (const lx of [tx - 30, tx + 26]) for (let y = ty + 4; y < yb; y++) for (let i = 0; i < 4; i++) T.px(lx + i, y, at(WD, i === 3 ? 2 : 1));
  T.vline(tx, ty - 22, ty - 1, E.bronze[2]); T.vline(tx + 1, ty - 22, ty - 1, E.bronze[4]); T.rect(tx - 5, ty - 2, 12, 2, E.bronze[2]); T.hline(tx - 14, tx + 15, ty - 22, E.bronze[3]); T.px(tx, ty - 24, E.bronze[4]);
  for (const s of [-1, 1]) { const px = tx + s * 14; K.line(T, px, ty - 21, px - 5, ty - 10, E.bronze[1]); K.line(T, px, ty - 21, px + 5, ty - 10, E.bronze[1]); for (let i = -6; i <= 6; i++) { T.px(px + i, ty - 10, E.bronze[3]); T.px(px + i * 0.8, ty - 9, E.bronze[2]); } }
  for (let i = 0; i < 3; i++) for (let j = 0; j < 9; j++) for (let k = 0; k < 7; k++) T.px(tx + 22 + i * 3 + k, ty - 9 + j - i, k === 0 || j === 0 ? Z.bone[0] : Z.gambeson[1]); }

// ---- the boiler room under the glass ---------------------------------------------------------------------------------------------------------------------------------
// a SADDLE BOILER set in brickwork: the brick setting under a segmental head, its cast-iron front (a moulded frame, two fire doors with the dim ember in
// their slots, ash doors, an oval maker's plate cast with a little bell, rivets), the gauge glass, the flow main out of its crown with the safety valve
// (lever and weight), the return in at its flank; soot up the wall over it
function boiler(T, cx, yb, sd) { const w = 124, h = 84, x0 = cx - w / 2, x1 = cx + w / 2, top = yb - h, crown = 10, head = (x) => top - Math.round(crown * Math.sqrt(Math.max(0, 1 - ((x + 0.5 - cx) / (w / 2)) ** 2)));
  for (let y = top - 70; y < top; y++) for (let x = x0; x < x1; x++) { const c = T.get(x, y), q = (top - y) / 70, a = (1 - q) * (1 - Math.abs(x + 0.5 - cx) / (w / 2)) * 1.3 + (P.fb(x, sd, y >> 3) - 0.5) * 0.5; if (HS.includes(c) && a > 0.25) T.px(x, y, lit(c, a > 0.55 ? -2 : -1)); }
  { const B = new P.Cv(W, T.h, true); K.brick(B, x0, top - crown, x1, yb, { yb, seed: sd, tile: true, soot: top + 8, b: -1 }); for (let x = x0; x < x1; x++) for (let y = head(x); y < yb; y++) T.px(x, y, B.get(x, y)); }
  for (let x = x0 - 1; x <= x1; x++) { const y = head(Math.min(x1 - 1, Math.max(x0, x))); T.px(x, y - 3, at(DR, 3)); T.px(x, y - 2, at(DR, 2)); T.px(x, y - 1, at(DR, 1)); }
  // the flow main and the safety valve on the crown, the return in at the right flank
  for (let y = 0; y < top - crown - 3; y++) for (let i = 0; i < 10; i++) T.px(cx - 20 + i, y, at(IR, i === 0 ? 0 : i < 3 ? 1 : i < 7 ? 2 : 3)); for (let y = 40; y < top - crown - 3; y += 30) { T.rect(cx - 21, y, 12, 3, IR[1]); T.hline(cx - 21, cx - 10, y, IR[3]); }
  { const vx = cx + 14, vy = top - crown - 3; T.rect(vx - 3, vy - 10, 7, 10, IR[2]); T.vline(vx + 3, vy - 10, vy - 1, IR[3]); T.rect(vx - 4, vy - 12, 9, 2, IR[3]); K.line(T, vx, vy - 13, vx + 26, vy - 16, IR[3]); K.line(T, vx, vy - 12, vx + 26, vy - 15, IR[1]); T.rect(vx + 22, vy - 15, 7, 7, IR[2]); T.hline(vx + 22, vx + 28, vy - 15, IR[4]); T.vline(vx + 28, vy - 14, vy - 9, IR[3]); }
  for (let y = yb - 30; y < yb - 20; y++) for (let x = x1; x < x1 + 40; x++) T.px(x, y, at(IR, y === yb - 30 ? 3 : y === yb - 29 ? 2 : y === yb - 21 ? 0 : 1));
  // the front
  const fx0 = cx - 34, fx1 = cx + 34, fy0 = top + 4, fy1 = yb - 4;
  for (let y = fy0; y < fy1; y++) for (let x = fx0; x < fx1; x++) { const e = Math.min(x - fx0, fx1 - 1 - x, y - fy0, fy1 - 1 - y); T.px(x, y, e < 3 ? at(IR, e === 0 ? (x === fx0 || y === fy1 - 1 ? 0 : 1) : e === 1 ? ((x > cx && x === fx1 - 2) || y === fy0 + 1 ? 4 : 3) : 1) : at(IR, 2)); }
  for (let x = fx0 + 5; x < fx1 - 4; x += 7) { T.px(x, fy0 + 4, IR[4]); T.px(x, fy1 - 5, IR[3]); }
  for (const dx of [-24, 6]) K.fireDoor(T, cx + dx, fy0 + 22, 18, 14); for (const dx of [-24, 6]) { T.rect(cx + dx, fy1 - 16, 18, 9, IR[0]); T.hline(cx + dx, cx + dx + 17, fy1 - 16, IR[2]); for (let i = 0; i < 3; i++) T.rect(cx + dx + 3 + i * 5, fy1 - 13, 3, 2, IR[1]); }
  for (let y = fy0 + 6; y < fy0 + 18; y++) for (let x = cx - 10; x < cx + 10; x++) { const d = Math.hypot((x + 0.5 - cx) / 10, (y + 0.5 - fy0 - 12) / 6); if (d > 1) continue; T.px(x, y, d > 0.8 ? at(IR, x > cx ? 4 : 2) : IR[1]); }
  K.bell(T, cx, fy0 + 9, 6, IR, 3);
  T.rect(fx1 + 4, fy0 + 10, 5, 22, IR[1]); T.vline(fx1 + 6, fy0 + 12, fy0 + 30, GL[3]); for (let y = fy0 + 20; y < fy0 + 30; y++) T.px(fx1 + 6, y, GL[5]); T.px(fx1 + 6, fy0 + 20, GL[7]); }
function boilerRoom(T, H) { const yb = H, gb = 36;
  K.stone(T, 0, gb, W, yb, { yb, seed: 261, b: 2, tile: true });
  // overhead: the house's floor on riveted girders, a cast-iron grating between them that lets the green down, shafts of it falling to the left
  for (let y = 0; y < gb - 8; y++) for (let x = 0; x < W; x++) { const gx = pmod(x, 8), gy = pmod(y, 6); T.px(x, y, gx < 2 || gy < 2 ? at(IR, gx === 1 || gy === 1 ? 2 : 1) : (hash(x >> 3, y / 6 | 0, 263) > 0.2 ? GL[3 + (hash(x >> 3, y / 6 | 0, 264) > 0.7 ? 1 : 0)] : Dp[0])); }
  for (let x = 0; x < W; x += 128) for (let y = 0; y < gb; y++) for (let i = 0; i < 14; i++) T.px(x + i, y, at(IR, (i < 2 || i > 11 ? 1 : 2) + (i === 13 ? 1 : 0) + (y === gb - 1 ? -1 : 0)));
  for (let y = gb - 8; y < gb; y++) for (let x = 0; x < W; x++) T.px(x, y, at(IR, y === gb - 8 ? 3 : y === gb - 7 ? 2 : y === gb - 1 ? 0 : 1)); for (let x = 3; x < W; x += 8) { T.px(x, gb - 5, IR[3]); T.px(x, gb - 4, IR[0]); }
  for (const [sx, sw] of [[300, 34], [40, 28]]) for (let y = gb; y < yb - 4; y++) { const off = Math.round((y - gb) * 0.45); for (let i = 0; i < sw; i++) { const x = sx - off + i; if (K.bayer(x, y) < 0.5 * (1 - (y - gb) / (yb - gb)) * Math.min(1, (1 - Math.abs(i - sw / 2) / (sw / 2)) * 2)) { const c = T.get(x, y); if (HS.includes(c) || AL.includes(c)) T.px(x, y, lit(c, 1)); } } }
  // the mains along the wall under the girders, the boilers, coal and coke
  K.pipes(T, 0, W, gb + 10, { n: 2, gap: 4, p: 128, cp: 64, coff: 40, chairH: 3, b: 2, seed: 265 });
  boiler(T, 128, yb, 267); boiler(T, 384, yb, 269);
  for (const [x0, x1, h, sd] of [[228, 300, 22, 271], [482, 552, 16, 272]]) for (let x = x0; x < x1; x++) { const q = (x - x0) / (x1 - x0), hh = Math.round(h * Math.sin(Math.PI * q) * (0.9 + hash(x >> 2, 1, sd) * 0.2)); for (let j = 0; j < hh; j++) { const v = hash(x >> 1, (yb - j) >> 1, sd); T.px(x, yb - 1 - j, j === hh - 1 ? (v > 0.5 ? IR[3] : IR[2]) : v > 0.85 ? IR[2] : v > 0.4 ? IR[0] : E.bark[0]); } }
  { const sx = 286; K.line(T, sx, yb - 30, sx - 18, yb - 4, WD[2]); K.line(T, sx + 1, yb - 30, sx - 17, yb - 4, WD[3]); for (let j = 0; j < 7; j++) for (let i = -4; i <= 4; i++) T.px(sx - 20 + i + Math.round(j * 0.6), yb - 6 + j * 0 - (j > 3 ? 0 : 0), IR[2]); }
  for (let x = 0; x < W; x++) T.px(x, yb - 1, at(DR, 0)); }

export const ITEMS = [
  { k: 'par_orchid_house', title: 'Orchid house: staging, Wardian cases, baskets, blinds', paint: strip(208, orchidHouse) },
  { k: 'par_seed_store', title: 'Seed store: drawers, jars, sacks, heads hung to dry', paint: strip(192, seedStore) },
  { k: 'par_boiler_room', title: 'Boiler room under the glass: girders, grating, saddle boilers', paint: strip(240, boilerRoom) },
];

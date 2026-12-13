// THE ROYAL CHAPEL: bgobj roster (30 monumental objects; foot at bottom centre; sized for a 288 to 336 px hall: rose about 170, altar 40 with a 200 reredos,
// pulpit floor 76 with a tester at 180, organ case 250 over a loft, great bell 120)
//  1 west_rose          264x350 a West front: a 168 px rose of twelve lobes and a ring of small lights over two lancets, in a pointed arch in a gable wall
//  2 jesse_window       200x290 three lights of glass: a Jesse vine of kings in roundels between a saint and a banded light, quatrefoils above
//  3 high_altar         300x270 the altar (belt height) with its steps, candlesticks and a three-part gilded reredos: sunburst panel and two niched wings
//  4 organ_case         300x270 a carved case of three towers and two flats of gilt pipes on a stone loft of three arches
//  5 pulpit             230x240 an octagonal pulpit on a stem with a flight of steps, a backboard and a sounding board
//  6 great_bell         230x215 the great bell hung from its headstock in a stout oak frame, with wheel, rope and braces
//  7 font_cover         140x150 an octagonal font on three steps and a tall crocketed oak cover
//  8 canopied_tomb      230x250 a knight and his lady on a weeper tomb under an ogee canopy with pinnacles
//  9 rood_beam          330x290 the rood: a beam on posts over a panelled screen, Christ crucified with Mary and John
// 10 parclose_screen    310x140 an oak chantry screen: painted dado, cusped lights, a gate, a vine cornice
// 11 crypt_gate         170x190 a round-arched crypt door of three orders with an iron gate and a lily boss
// 12 nave_bay           320x340 one bay cut from the nave: two clustered piers, arcade arch, triforium, clerestory glass, a rib vault with a boss
// 13 sedilia            230x140 three stepped canopied seats in the chancel wall
// 14 cathedra           130x230 a bishop's stone throne with a tall pinnacled canopy
// 15 spiral_stair       140x300 a turret cut away: newel and treads climbing in turn
// 16 west_door          250x300 a five-order portal with a carved tympanum and iron-strapped doors
// 17 lychgate           250x160 a timber lych-gate with a shingled roof, a coffin rest and gates
// 18 church_yew         320x300 a vast hollow yew with a ring bench and headstones
// 19 weeping_angel      190x250 a grave angel, wings half spread, head bowed, on a stepped plinth
// 20 shrine_feretory    190x150 a saint's gabled shrine-chest on a base of arches
// 21 catafalque         170x130 a coffin under a pall on a bier with four candle standards
// 22 sacrament_house    110x300 a tall openwork pinnacled tabernacle on a bracket
// 23 wall_monument      230x290 an Elizabethan wall monument: a kneeling pair under a pedimented aedicule with strapwork and arms
// 24 well_house         170x180 a gabled well-house with windlass and bucket
// 25 ringers_gallery    280x230 ropes hanging from holes in a boarded ceiling to a ringers' bench
// 26 priory_gate        300x250 a gatehouse of two arches with a statue niche and a lamp
// 27 high_cross         160x260 a churchyard high cross with ring and a stepped base
// 28 lantern_of_dead    110x250 a tall pillar with a lantern-house on top and a stepped base
// 29 vestry_porch       230x200 a small gabled stone porch with a lamp and a studded door
// 30 bishops_stalls     190x250 a bishop's and a dean's stall with spired canopies and desks
import { mk, puff, P, Ee, bar, Tx, W, at, hash, E, Mb, St, Dp, Wd, Ir, Gd, Bz, Fl, lit, Glass, GPAL, lancetGlass, glassPaint, leafCap, pier, ribArc, boss, corbel, pinnacle, oak, raven, fleur, fillP, rectP, ogee, lancet, roundArch,
  ashlar, ring, plinth, shaft, paste, foilP, statue, gableG, tap, hand, face, wing, shade, pool, bellBig, bell, chainV, ivy, crown, spr } from './_bgobj_kit.mjs';
import { stringCourse } from './_parallax_a.mjs';
import { effigy } from './_parallax_b.mjs';
import { wheelBell, pipes } from './_parallax_c.mjs';
const CP = E.carpet, Wx = E.wax, Vd = E.verdigris, GV = E.glassV, Pl = E.pool, Hl = E.hall, Gl = E.glass;
const polyBar = (T, x0, y0, x1, y1, w, fn) => { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L * w / 2, ny = dx / L * w / 2; T.poly([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]], fn); };
// a marble block lit upper right
const slab = (T, x, y, w, h, b, R = Mb, c = 0) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (i === 0 ? -1 : i >= w - 2 ? 0.8 : 0); if (j === 0) t = b + 1.6; if (j === h - 1) t = b - 1.4; else if (c && j % c === c - 1) t = b - 0.9; T.px(x + i, y + j, at(R, t)); } };
const gilt = (T, x, y, w, h, b = 2.8) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(Gd, b + (j === 0 ? 1.2 : j === h - 1 ? -1.2 : 0) + (i === 0 ? -0.6 : i === w - 1 ? 0.6 : 0))); };
// stone wall region by a predicate, courses of 8
const wallIn = (T, pred, x0, y0, x1, y1, R, b, sd = 1) => { const S = new Tx(T.h); ashlar(S, x0 - 2, y0, x1 + 2, y1, R, b, { seed: sd, ws: [16, 24, 32] }); paste(T, S, pred, x0, y0, x1, y1); };
const sunburst = (T, cx, cy, r, n, R, b) => { for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r || d < r * 0.3) continue; const a = Math.atan2(dy, dx), k = (a + Math.PI) / (2 * Math.PI) * n, f = k - Math.floor(k); const tip = 1 - (d - r * 0.3) / (r * 0.7); if (f < 0.5 * (0.35 + tip * 0.65)) T.px(x, y, at(R, b + (dx > 0 && dy < 0 ? 0.8 : 0) + (f > 0.3 ? 0.4 : 0))); } };

// ---------------------------------------------------------------- 1 west rose
export function westRose() { return mk(352, (T, cx) => { const FL = 346, cy = 118, RR = 84, ys = 210, hw = 112;
  const gable = (x, y) => Math.abs(x + 0.5 - cx) < 140 - Math.max(0, 40 - y) * 0 && y > Math.abs(x + 0.5 - cx) * 0.16 - 2 + (x + 0.5 > cx ? 0 : 0) && y < FL;
  wallIn(T, (x, y) => Math.abs(x + 0.5 - cx) < 136 && y > 8 + Math.abs(x + 0.5 - cx) * 0.14 && y < FL, cx - 136, 0, cx + 136, FL, St, 3.8, 3);
  const L = lancet(cx, ys, hw), field = (x, y) => (L(x, y) || (y >= ys && Math.abs(x + 0.5 - cx) < hw)) && y < 330;
  // the stone plate of the head, then the rose cut through it
  fillP(T, field, cx - hw, 14, cx + hw + 1, 330, (x, y) => at(Mb, 3.6 + ((x - cx) * 0.4 - (y - 100) * 0.3 > 20 ? 0.4 : 0) + (hash(x >> 3, y >> 3, 2) > 0.9 ? 0.3 : 0)));
  const g = new Glass(2 * RR + 3, 2 * RR + 3), c0 = RR + 1, D = (x, y, px, py, r) => Math.hypot(x + 0.5 - px, y + 0.5 - py) < r, pol = (r, a) => [c0 + 0.5 + Math.cos(a) * r, c0 + 0.5 + Math.sin(a) * r];
  const at2 = (x, y) => [Math.hypot(x + 0.5 - c0 - 0.5, y + 0.5 - c0 - 0.5), Math.atan2(y + 0.5 - c0 - 0.5, x + 0.5 - c0 - 0.5)];
  const cols = [2, 3, 5, 4, 2, 3, 5, 4, 2, 3, 5, 4];
  for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const [r, a] = at2(x, y); if (r > RR - 2) continue; const k = Math.floor(((a + Math.PI) / (2 * Math.PI)) * 12) % 12, f = ((a + Math.PI) / (2 * Math.PI)) * 12 - Math.floor(((a + Math.PI) / (2 * Math.PI)) * 12);
    if (r < 11) g.set(x, y, 8); else if (r < 20) { if (f > 0.08 && f < 0.92) g.set(x, y, k % 2 ? 3 : 2); } else if (r < 61) { const wide = 0.06 + (r - 20) * 0.0007; if (f > wide && f < 1 - wide && !(r > 38 && r < 41)) g.set(x, y, r < 38 ? [6, 7][k % 2] : cols[k]); } }
  for (let k = 0; k < 12; k++) { const a = (k + 0.5) * Math.PI / 6 - Math.PI, [px, py] = pol(50, a); g.pred((x, y) => D(x, y, px, py, 4.2), 8); const [qx, qy] = pol(29, a); g.pred((x, y) => D(x, y, qx, qy, 3), 4); }
  for (let k = 0; k < 24; k++) { const a = k * Math.PI / 12 - Math.PI + 0.13, [px, py] = pol(70, a); g.pred((x, y) => D(x, y, px, py, 6.2), k % 3 === 0 ? 4 : k % 3 === 1 ? 2 : 3); g.pred((x, y) => D(x, y, px, py, 2.6), 8); }
  g.render(T, cx - c0, cy - c0, GPAL, { seed: 4, dim: -0.3, p: 5 });
  // the ring of stone, with carved lily lights, round the rose
  for (let y = cy - RR - 9; y <= cy + RR + 9; y++) for (let x = cx - RR - 9; x <= cx + RR + 9; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d >= RR && d < RR + 8) { const u = (x - cx) / RR, v = (y - cy) / RR; T.px(x, y, at(Mb, 4.8 + (u * 0.5 - v * 0.7 > 0.3 ? 1 : u * 0.5 - v * 0.7 < -0.4 ? -1 : 0) - (d > RR + 6.4 ? 1 : 0) + (((Math.floor(Math.atan2(y - cy, x - cx) * 12 / Math.PI)) & 1) ? 0.3 : 0))); } }
  // two lancets under the rose, a circle between their heads
  for (const s of [-1, 1]) { const lx = cx + s * 40; lancetGlass(T, lx, 262, 34, 326, { paint: glassPaint(s < 0 ? 'saint' : 'king', s + 5), seed: s + 3, dim: -0.3 }); ring(T, 'lancet', lx, 262, 34, 6, 326, Mb, 4.5, { seed: s + 20, n: 6 }); }
  T.ellipse(cx, 222, 13, 13, (x, y, u, v) => (Math.hypot(u, v) > 0.72 ? at(Mb, 4.6 + (u > 0.3 ? 0.6 : 0)) : at(E.carpet, 2.2))); T.ellipse(cx, 222, 6, 6, (x, y) => at(Gd, 3));
  ring(T, 'lancet', cx, ys, hw, 12, ys, Mb, 4.6, { seed: 8, n: 12 }); for (let x = cx - hw - 12; x <= cx + hw + 12; x++) for (let j = 0; j < 3; j++) T.px(x, 330 + j, at(Mb, [5.6, 4, 2][j]));
  // blind quatrefoil panels as a dado, then the steps
  for (let k = 0; k < 4; k++) { const px = cx - 105 + k * 70, P2 = foilP(px, 340, 12, 4); fillP(T, P2, px - 15, 330, px + 16, 346, (x, y) => at(E.deep, 1.8)); } slab(T, cx - 140, 346, 280, 6, 3.4, Mb, 0); }); }

// ---------------------------------------------------------------- 2 Jesse window
export function jesseWindow() { return mk(300, (T, cx) => { const FL = 292;
  wallIn(T, (x, y) => Math.abs(x + 0.5 - cx) < 100 && y > 30 + Math.abs(x + 0.5 - cx) * 0.28 && y < FL, cx - 100, 0, cx + 100, FL, St, 3.8, 5);
  const jesse = (g) => { const w = g.w, h = g.h, c = (w - 1) / 2; glassPaint('plain', 1)(g); const flat = (p, i) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g.get(x, y) === 1 && p(x, y)) g.set(x, y, i); };
    flat((x) => x < 2 || x >= w - 2, 4);
    // the vine rises from the sleeping Jesse at the foot in a wavering stem; kings sit in roundels on its branches
    for (let y = 8; y < h - 12; y++) { const sx = c + Math.round(Math.sin(y / 11) * 3); flat((x, yy) => yy === y && Math.abs(x - sx) < 1.6, 9); }
    const n = Math.floor((h - 40) / 34); for (let k = 0; k < n; k++) { const cy = h - 38 - k * 34, side = k % 2 ? 1 : -1, rx = c + side * 14, sx = c + Math.round(Math.sin(cy / 11) * 3);
      for (let t = 0; t <= 1; t += 0.04) flat((x, y) => Math.abs(x - (sx + (rx - sx) * t)) < 1.3 && Math.abs(y - (cy + 9 - Math.sin(t * Math.PI) * 5)) < 1.3, 9);
      flat((x, y) => Math.hypot(x - rx, y - cy) < 12, 3); flat((x, y) => Math.hypot(x - rx, y - cy) < 9.5, 6); flat((x, y) => Math.hypot(x - rx, y - cy) < 4.4 && y < cy + 2, 10); flat((x, y) => Math.abs(x - rx) < 4 && y >= cy + 2 && y < cy + 9, k % 2 ? 7 : 8); flat((x, y) => y < cy - 3 && y > cy - 6 && Math.abs(x - rx) < 4 && (x + y) % 2 === 0, 4); }
    flat((x, y) => y > h - 14 && y < h - 6 && Math.abs(x - c) < 14, 3); flat((x, y) => y > h - 12 && y < h - 8 && Math.abs(x - c) < 5, 10); };
  const lights = [[-62, 20, 132, 'bands', 31], [62, 20, 132, 'saint', 34], [0, 28, 96, null, 0]];
  for (const [dx, hw, ys, kd, sd] of lights) { lancetGlass(T, cx + dx, ys, hw, 262, { paint: kd ? glassPaint(kd, sd) : jesse, seed: sd + 3, dim: -0.3 }); ring(T, 'lancet', cx + dx, ys, hw, 8, 262, Mb, 4.6, { seed: sd + 9, n: 7 }); }
  // the great hood over all three, foils in the spandrels, a rose over the middle
  ring(T, 'lancet', cx, 150, 96, 8, 150, Mb, 4.6, { seed: 6, n: 12 }); for (const s of [-1, 1]) corbel(T, cx + s * 100, 150, 16, 12, Mb, 4.2);
  for (const [dx, yy, r, n] of [[-62, 62, 12, 4], [62, 62, 12, 4], [0, 38, 15, 6]]) { const P2 = foilP(cx + dx, yy, r, n); fillP(T, P2, cx + dx - r - 2, yy - r - 2, cx + dx + r + 3, yy + r + 3, (x, y) => at(E.glass, 2 + (P2(x - 1, y) && P2(x, y + 1) ? 0 : -1.4) + (hash(x >> 1, y >> 1, 4) > 0.7 ? 0.5 : 0))); }
  slab(T, cx - 100, 262, 200, 8, 4.6); slab(T, cx - 104, 270, 208, 22, 3.6, Mb, 11); for (let k = 0; k < 3; k++) T.ellipse(cx - 62 + k * 62, 281, 9, 9, (x, y, u, v) => (Math.abs(u) + Math.abs(v) < 0.7 || Math.hypot(u, v) > 0.9 ? 0 : at(E.deep, 1.6))); slab(T, cx - 110, 292, 220, 8, 3.2); }); }

// ---------------------------------------------------------------- 3 high altar
export function highAltar() { return mk(278, (T, cx) => { const FL = 270;
  // dais: two steps of 12, then the altar block with a stone arcade front and a mensa slab
  slab(T, cx - 150, FL - 12, 300, 12, 3.4, Mb, 0); slab(T, cx - 130, FL - 24, 260, 12, 3.8, Mb, 0);
  const ax = cx - 96, ay = FL - 24 - 38; slab(T, ax - 4, ay, 200, 6, 5.0); T.rect(ax, ay + 6, 192, 32, at(CP, 2.2)); for (let y = ay + 6; y < ay + 38; y++) for (let x = ax; x < ax + 192; x++) { const q = (x - ax) % 6; T.px(x, y, at(CP, 2.2 + (q < 1 ? -1 : q > 4 ? 0.7 : 0) - (y > ay + 34 ? 0.5 : 0))); }
  for (let x = ax; x < ax + 192; x++) { T.px(x, ay + 6, at(Gd, 3.4)); T.px(x, ay + 7, at(Gd, 2)); T.px(x, ay + 36, at(Gd, 2.8)); T.px(x, ay + 37, at(Gd, 2 + (x % 3 === 0 ? 1 : 0))); } for (let k = 0; k < 4; k++) { const bx = ax + 24 + k * 48; T.rect(bx, ay + 10, 2, 24, at(Gd, 3)); }
  for (let j = 0; j < 22; j++) { T.px(cx, ay + 10 + j, at(Gd, 3.2)); T.px(cx + 1, ay + 10 + j, at(Gd, 2.2)); } T.rect(cx - 9, ay + 17, 21, 2, at(Gd, 3)); // a gilt cross on the frontal
  // gradine and two tall candlesticks, a crucifix-free reredos behind
  slab(T, ax + 20, ay - 8, 152, 8, 4.0, Mb, 0);
  const ry = ay - 8;   // reredos foot
  // the centre panel: azure with a gilt sunburst, a disc and lily, under a crocketed gable
  const cw = 60; for (let y = ry - 178; y < ry; y++) for (let x = cx - cw; x < cx + cw; x++) T.px(x, y, at(E.glass, 1.0 + (((x + y) % 10 === 0 || ((x - y) % 10 + 10) % 10 === 0) ? -0.5 : 0) + (x > cx + 20 ? 0.3 : 0)));
  sunburst(T, cx, ry - 92, 54, 16, Gd, 2.8); T.ellipse(cx, ry - 92, 17, 17, (x, y, u, v) => at(Gd, 3.2 + (u * 0.5 - v * 0.7 > 0.2 ? 0.8 : -0.4))); T.ellipse(cx, ry - 92, 12, 12, (x, y) => at(E.glass, 1.6)); for (let j = 0; j < 13; j++) { const hw = j < 3 ? 1 : j < 8 ? 3 - Math.floor((j - 3) / 2) + 1 : 2; for (let i = -hw; i <= hw; i++) T.px(cx + i, ry - 98 + j, at(Wx, 1.8 + (i > 0 ? 0.6 : 0))); }
  for (const s of [-1, 1]) for (let y = ry - 178; y < ry; y++) for (let i = 0; i < 7; i++) T.px(cx + s * (cw + 1) + (s > 0 ? i : -i - 1), y, at(Gd, 2.6 + (i < 1 ? -0.8 : i > 4 ? 0.9 : 0)));
  gableG(T, cx, ry - 178, cw * 2 + 14, 52, Gd, 2.8, { n: 5 });
  // the wings: two stacked niches each with a standing figure, a frame of gilt, pinnacles
  for (const s of [-1, 1]) { const wx = cx + s * 98, ww = 36; for (let y = ry - 124; y < ry; y++) for (let x = wx - ww; x < wx + ww; x++) T.px(x, y, at(CP, 1.0 + (hash(x >> 3, y >> 3, 6) > 0.9 ? 0.3 : 0)));
    for (let t = 0; t < 2; t++) { const ny = ry - 4 - t * 60, L = lancet(wx, ny - 36, 16); fillP(T, (x, y) => L(x, y) && y < ny, wx - 16, ny - 66, wx + 17, ny, (x, y) => at(E.deep, !L(x - 1, y) || !L(x, y - 1) ? 0.4 : 1.0)); statue(T, wx, ny - 2, 44, { R: Mb, b: 4.2, pose: ['book', 'orant', 'sword', 'lily'][t * 2 + (s > 0 ? 1 : 0)], seed: t + (s > 0 ? 3 : 0), halo: true }); ring(T, 'lancet', wx, ny - 36, 16, 3, ny, Gd, 2.8, { n: 4, seed: t }); }
    for (let y = ry - 124; y < ry; y++) for (let i = 0; i < 5; i++) { T.px(wx + s * ww - (s > 0 ? i : -i) + (s > 0 ? -1 : 0), y, at(Gd, 2.6 + (i === 0 ? 0.6 : i > 3 ? -0.6 : 0))); } pinnacle(T, wx + s * (ww - 2), ry - 120, 34, 7, Gd, 2.8); for (let x = wx - ww; x < wx + ww; x++) { T.px(x, ry - 124, at(Gd, 3.6)); T.px(x, ry - 123, at(Gd, 2)); } }
  for (const s of [-1, 1]) { const x = cx + s * 84; T.rect(x - 1, ay - 42, 3, 34, at(Bz, 4)); for (let j = 0; j < 4; j++) T.rect(x - 3 - j, ay - 12 + j * 2, 7 + 2 * j, 2, at(Bz, 4.4 - j * 0.3)); T.rect(x - 5, ay - 46, 11, 4, at(Bz, 4.8)); T.rect(x - 2, ay - 66, 5, 20, at(Wx, 1.8)); T.px(x, ay - 68, at(Fl, 3.2)); T.px(x, ay - 69, at(Fl, 2)); }
  // the predella: a gilt band of panels with emblems
  for (let y = ry - 3; y < ry + 8; y++) for (let x = cx - 134; x < cx + 134; x++) T.px(x, y, at(Gd, y === ry - 3 ? 4 : y > ry + 5 ? 1 : 2.6));
  }); }

// ---------------------------------------------------------------- 4 organ case
export function organCase() { return mk(276, (T, cx) => { const FL = 270;
  // the stone loft: a front of three round arches on piers with a carved cornice
  for (let y = FL - 74; y < FL; y++) for (let x = cx - 150; x < cx + 150; x++) T.px(x, y, at(St, 3.0 + (y === FL - 74 ? 1.4 : 0) + ((x - cx + 150) % 100 < 2 ? -0.8 : 0)));
  for (let k = 0; k < 3; k++) { const ac = cx - 100 + k * 100, A = roundArch(ac, FL - 40, 38); fillP(T, (x, y) => A(x, y) && y < FL, ac - 38, FL - 80, ac + 39, FL, (x, y) => at(E.deep, 0.6 + (hash(x >> 3, y >> 3, k) > 0.9 ? 0.4 : 0))); ring(T, 'round', ac, FL - 40, 38, 7, FL - 40, Mb, 4.4, { seed: k, n: 7 }); }
  for (const x of [cx - 150, cx - 50, cx + 50, cx + 150]) shaft(T, x, FL - 52, FL, 14, Mb, 4.0, { cap: 10, base: 10 });
  slab(T, cx - 158, FL - 84, 316, 8, 4.4);
  // the oak case: a plinth, pipe fields with a gilt-edged cornice and carved pipe-shades, three towers
  const by = FL - 84; for (let y = by - 12; y < by; y++) for (let x = cx - 148; x < cx + 148; x++) T.px(x, y, at(Wd, y === by - 12 ? 4.4 : 2.4 + (((x - cx) % 24 + 24) % 24 < 2 ? -0.8 : 0)));
  for (let y = by - 158; y < by - 12; y++) for (let x = cx - 146; x < cx + 146; x++) T.px(x, y, at(E.deep, 0.5 + (x > cx + 60 ? 0.3 : 0)));
  for (const s of [-1, 1]) for (let y = by - 168; y < by - 12; y++) for (let i = 0; i < 8; i++) T.px(cx + s * 146 + (s > 0 ? -i : i - 1) - (s > 0 ? 0 : 0), y, at(Wd, 2.8 + (i < 2 ? -1 : i > 5 ? 1.2 : 0)));
  const flat = (x0, n, lenf, R, b) => pipes(T, x0, n, 7, by - 14, lenf, R, b, { foot: true });
  flat(cx - 138, 8, (k, n) => 52 + k * 4, E.iron, 4.2); flat(cx + 82, 8, (k, n) => 80 - k * 4, E.iron, 4.2);
  const tower = (tx, np, mx, R, b) => { const w = np * 7; for (let k = 0; k < np; k++) { const dx = k - (np - 1) / 2, L = mx - Math.round(Math.abs(dx) * 10 + dx * dx * 0.6); pipes(T, tx - w / 2 + k * 7, 1, 7, by - 14, () => L, R, b + (Math.abs(dx) < 1.5 ? 0.6 : -0.2), { foot: true }); } for (let x = tx - w / 2 - 3; x < tx + w / 2 + 3; x++) { for (let j = 0; j < 5; j++) T.px(x, by - 14 - mx - 6 + j, at(Wd, 4.6 - j * 0.8)); for (let j = 0; j < 4; j++) T.px(x, by - 16 + j, at(Wd, 3 - j * 0.5)); } for (let j = 0; j < 14; j++) { const hw = Math.max(0, 6 - Math.floor(j * 0.45)); for (let i = -hw; i <= hw; i++) T.px(tx + i, by - 14 - mx - 7 - j, at(Gd, 2.8 + (i > 0 ? 0.8 : -0.4))); } fleur(T, tx, by - 14 - mx - 26, Gd, 3); };
  tower(cx - 64, 5, 118, Gd, 2.6); tower(cx, 7, 142, Gd, 2.8); tower(cx + 64, 5, 118, Gd, 2.6);
  for (const s of [-1, 1]) { pinnacle(T, cx + s * 142, by - 168, 40, 7, Wd, 3.8); }
  for (let x = cx - 150; x < cx + 150; x++) for (let j = 0; j < 8; j++) T.px(x, by - 180 + j + 12, at(Wd, [4.8, 3.8, 3.2, 2.6, 2.2, 1.6, 1.0, 0.6][j] + (j >= 2 && j <= 5 && (x % 8) < 2 ? 0.8 : 0)) );
  }); }

// ---------------------------------------------------------------- 5 pulpit
export function pulpit() { return mk(252, (T, cx) => { const FL = 246;
  // the backboard and sounding board hang from the pier behind: a panelled oak board, a hexagonal tester with a gilt dove and a pendant
  const bx = cx + 20, by0 = FL - 180; for (let y = by0; y < FL - 70; y++) for (let x = bx - 40; x < bx + 40; x++) { const q = (x - bx + 40) % 20; T.px(x, y, at(Wd, 2.4 + (q < 2 ? -1 : q > 17 ? 0.6 : 0) + (y === by0 ? 1.4 : 0))); }
  for (let k = 0; k < 3; k++) { const px = bx - 30 + k * 30, L = lancet(px, by0 + 62, 8); fillP(T, (x, y) => L(x, y) && y < by0 + 100, px - 8, by0 + 30, px + 9, by0 + 100, (x, y) => at(Wd, !L(x - 1, y) || !L(x, y - 1) ? 0.8 : 1.6)); }
  const ty = by0 - 8; for (let j = 0; j < 12; j++) for (let x = bx - 52 + j * 0; x < bx + 53; x++) T.px(x, ty + j, at(Wd, [5, 4, 3.4, 3, 2.6, 2.4, 2, 1.6, 1.2, 1, 0.8, 0.6][j] + ((j > 3 && j < 8 && (x % 8) < 2) ? 0.8 : 0)));
  for (let j = 0; j < 30; j++) { const hw = Math.max(0, Math.round(52 * (1 - j / 34))); for (let i = -hw; i <= hw; i++) T.px(bx + i, ty - j, at(Wd, 3 + (i > hw * 0.2 ? 0.8 : -0.4) + (j % 6 === 0 ? -0.6 : 0))); } fleur(T, bx, ty - 38, Gd, 3);
  for (let q = 0; q < 6; q++) { const px = bx - 46 + q * 18; for (let j = 0; j < 7; j++) { const hw = 3 - Math.floor(j / 3); for (let i = -hw; i <= hw; i++) T.px(px + i, ty + 12 + j, at(Wd, 2 + (i > 0 ? 0.6 : 0))); } } T.rect(bx - 1, ty + 12, 3, 8, at(Gd, 3));
  // the stem: a stone column with a base of three steps, flaring into corbels; the octagonal body with panelled sides and a moulded rim
  slab(T, cx - 40, FL - 8, 80, 8, 3.4); slab(T, cx - 30, FL - 14, 60, 6, 3.8); T.rect(cx - 9, FL - 70, 18, 56, at(Mb, 4)); for (let y = FL - 70; y < FL - 14; y++) { T.px(cx - 9, y, at(Mb, 2.4)); T.px(cx - 8, y, at(Mb, 3.2)); T.px(cx + 8, y, at(Mb, 5.2)); T.px(cx + 7, y, at(Mb, 4.8)); }
  for (const s of [-1, 1]) T.rect(cx + s * 13 - 2, FL - 66, 5, 50, at(Mb, 3.8 + (s > 0 ? 0.6 : -0.6)));
  for (let j = 0; j < 14; j++) { const hw = Math.round(10 + j * 2.4); for (let i = -hw; i <= hw; i++) T.px(cx + i, FL - 60 - j, at(Mb, 3.6 + (i > hw * 0.4 ? 1 : i < -hw * 0.5 ? -1 : 0) - (j < 2 ? 0.6 : 0))); }
  const bodyTop = FL - 130, bodyBot = FL - 74, facets = [[-46, -22, 3.0], [-22, 22, 4.0], [22, 46, 5.0]];
  for (const [a, b2, tn] of facets) for (let y = bodyTop; y < bodyBot; y++) for (let x = cx + a; x < cx + b2; x++) T.px(x, y, at(Mb, tn + (x === cx + a ? -0.8 : x === cx + b2 - 1 ? 0.6 : 0) + (y === bodyTop ? 1.2 : 0) - (y > bodyBot - 3 ? 0.8 : 0)));
  for (const [a, b2] of facets) { const mx = cx + (a + b2) / 2, hwp = (b2 - a) / 2 - 5, L = lancet(mx, bodyTop + 30, hwp); fillP(T, (x, y) => L(x, y) && y < bodyBot - 8, mx - hwp, bodyTop + 4, mx + hwp + 1, bodyBot - 8, (x, y) => at(Mb, !L(x - 1, y) || !L(x, y - 1) ? 1.6 : 2.6 + (x > mx ? 0.4 : 0))); const fy = bodyTop + 26; T.ellipse(mx, fy, 5, 5, (x, y, u, v) => (Math.abs(u) + Math.abs(v) < 0.6 ? at(E.deep, 1.2) : Math.hypot(u, v) > 0.8 ? 0 : at(Mb, 2))); }
  for (let x = cx - 50; x < cx + 50; x++) { T.px(x, bodyTop - 4, at(Mb, 5.6)); T.px(x, bodyTop - 3, at(Mb, 4.4)); T.px(x, bodyTop - 2, at(Mb, 3.4)); T.px(x, bodyTop - 1, at(Mb, 2)); }
  // the cushion, the open book on the desk, a bell-flower finial on the rim
  for (let j = 0; j < 6; j++) { const hw = 14 - j; for (let i = -hw; i <= hw; i++) T.px(cx + 14 + i - 20 + 20, bodyTop - 10 + j, at(CP, 2.4 + (i > 0 ? 0.6 : -0.4) + (j === 0 ? 0.6 : 0))); }
  T.poly([[cx - 36, bodyTop - 4], [cx - 12, bodyTop - 4], [cx - 12, bodyTop - 14], [cx - 36, bodyTop - 22]], (x, y) => at(Wd, 3 + (x > cx - 24 ? 0.6 : -0.2))); T.poly([[cx - 35, bodyTop - 12], [cx - 14, bodyTop - 12], [cx - 14, bodyTop - 15], [cx - 35, bodyTop - 21]], (x, y) => at(Wx, 1.4 + (x > cx - 25 ? 0.5 : 0)));
  // the stair: seven steps of 11 rising to the door of the body, a handrail on balusters, a stringer
  for (let m = 0; m < 7; m++) { const x0 = cx + 46 + m * 9, top = FL - 77 + m * 11; slab(T, x0, top, 9, FL - top, 3.6, Mb, 0); for (let y = top; y < FL; y++) T.px(x0 + 8, y, at(Mb, 4.4)); T.rect(x0 + 4, top - 24, 2, 24, at(Wd, 2.6)); }
  polyBar(T, cx + 46, FL - 77 - 26, cx + 46 + 63, FL - 77 + 66 - 26, 3, (x) => at(Wd, 4)); T.rect(cx + 44, FL - 77 - 28, 5, 30, at(Wd, 3.2));
  }); }

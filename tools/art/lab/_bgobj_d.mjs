// The Alchemist's Laboratory bgobj, part d: 25 gear_cabinet .. 30 curio_cabinet (roster: see _bgobj_a.mjs).
import { mk, Tx, W, at, hash, cl, E, lit, pool, Cu, Vd, Ir, Dp, Ea, Hl, Fl, Wd, GB, GA, GR, GVi, Ic, Gn, Lf, Wx, St, Lt, Bn, Gd, sootBrick, rivets, vpipe, hpipe, collar, tube, gauge, valve, verd, Pf, vessel, cork, bottle, LIQ, gl, crystal, glyph, flame, fireMouth, bulge, dome, cyl, tub, slab, corbel, lampGlass, K, hv, ironPost, braceL, gear, wicker, chainV, rockPoly } from './_bgobj_kit.mjs';
const fillRect = (T, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = typeof fn === 'function' ? fn(x, y) : fn; if (c) T.px(x, y, c); } };
const timber = (T, x0, y0, w, h, b = 3) => { fillRect(T, x0, y0, x0 + w, y0 + h, (x, y) => at(Wd, b + (y === y0 ? 1.4 : y === y0 + h - 1 ? -1.4 : 0) + (x === x0 ? -0.8 : x === x0 + w - 1 ? 0.8 : 0))); };

// 25 -----------------------------------------------------------------------------------------------------------------------------------
export function gearCabinet() { return mk(250, (T, cx) => { const FL = 246, cw = 150, x0 = cx - cw / 2, top = FL - 214;
  // the case: turned feet, a plinth, dark carcase with bronze mouldings, a cornice and a small open cupola with a bell
  for (const dx of [-60, 52]) { fillRect(T, cx + dx, FL - 14, cx + dx + 12, FL, (x, y) => at(Ea, 3 + (x > cx + dx + 8 ? 1 : x < cx + dx + 2 ? -1 : 0))); T.rect(cx + dx - 1, FL - 14, 14, 2, at(Cu, 3.6)); }
  fillRect(T, x0 - 4, FL - 26, x0 + cw + 4, FL - 14, (x, y) => at(Ea, y === FL - 26 ? 4.4 : 2.4 + (x > x0 + cw - 3 ? 0.8 : 0))); fillRect(T, x0, top + 20, x0 + cw, FL - 26, (x, y) => at(Ea, 2 + (x < x0 + 5 ? -0.6 : x > x0 + cw - 6 ? 0.8 : 0)));
  fillRect(T, x0 - 8, top + 8, x0 + cw + 8, top + 20, (x, y) => at(Ea, y === top + 8 ? 5 : y === top + 19 ? 1 : 3.2)); fillRect(T, x0 - 3, top + 2, x0 + cw + 3, top + 8, (x, y) => at(Cu, y === top + 2 ? 5 : y === top + 7 ? 1.4 : 3.2));
  for (const px of [cx - 24, cx + 22]) T.rect(px, top - 16, 3, 18, at(Cu, 3.4)); T.rect(cx - 28, top - 20, 57, 4, at(Cu, 4.2)); K.bell(T, cx, top - 18, Cu, 0.4); T.rect(cx - 2, top - 24, 5, 5, at(Cu, 4));
  // the dial: a brass disc at the top of the door with tick marks and two hands
  const dy = top + 36, dr = 18; T.ellipse(cx, dy, dr, dr, (x, y, u, v) => at(Cu, 3.2 + (u * 0.55 - v * 0.65 > 0.5 ? 1.8 : u * 0.55 - v * 0.65 < -0.4 ? -1.2 : 0))); T.ellipse(cx, dy, dr - 4, dr - 4, (x, y, u, v) => at(Wx, 1.2 + (u * 0.5 - v * 0.6 > 0.4 ? 0.6 : 0))); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; T.line(Math.round(cx + Math.cos(a) * (dr - 6)), Math.round(dy + Math.sin(a) * (dr - 6)), Math.round(cx + Math.cos(a) * (dr - 8)), Math.round(dy + Math.sin(a) * (dr - 8)), at(Dp, 1.2)); } T.line(cx, dy, cx + 7, dy - 9, at(Dp, 0.8)); T.line(cx, dy, cx - 10, dy + 3, at(Dp, 0.8)); T.px(cx, dy, at(Cu, 5));
  // the glazed door: a bronze frame, dark glass over a dark green back, the gear train inside, a diagonal sheen
  const gx0 = x0 + 12, gx1 = x0 + cw - 12, gy0 = top + 62, gy1 = FL - 40; fillRect(T, gx0, gy0, gx1, gy1, (x, y) => at(Gn, 0.6 + (y - gy0) / (gy1 - gy0) * 0.8));
  gear(T, cx - 28, FL - 118, 28, 18, Cu, 3.2, { spokes: 5 }); gear(T, cx + 28, FL - 112, 26, 17, Cu, 3.6, { spokes: 4, rot: 0.4 }); gear(T, cx + 22, FL - 68, 18, 12, Cu, 3, { spokes: 3 }); gear(T, cx - 34, FL - 70, 22, 14, Cu, 2.8, { spokes: 4, rot: 0.2 });
  for (const [ax, ay] of [[cx - 28, FL - 118], [cx + 28, FL - 112], [cx + 22, FL - 68], [cx - 34, FL - 70]]) T.px(ax, ay, at(Cu, 5.4));
  // pendulum: a rod hung from a bracket at the centre, a lenticular bob; two chain-hung brass weights down the right
  for (let y = FL - 92; y < FL - 52; y++) { T.px(cx + 2, y, at(Cu, 3)); T.px(cx + 3, y, at(Cu, 4.6)); } bulge(T, cx + 3, FL - 50, 9, 5, Cu, 4); chainV(T, cx + 56, gy0 + 4, gy0 + 86, Ir, 3); cyl(T, cx + 51, gy0 + 86, 11, 30, Cu, 3.2, { hoops: [] }); chainV(T, cx - 56, gy0 + 4, gy0 + 60, Ir, 3); cyl(T, cx - 61, gy0 + 60, 11, 24, Cu, 3, { hoops: [] });
  T.map(gx0, gy0, gx1, gy1, (c, x, y) => { const q = (x - gx0) + (y - gy0) * 0.8; return (q > 24 && q < 40) || (q > 58 && q < 64) ? lit(c, 1) : c; });
  for (let y = gy0 - 3; y < gy1 + 3; y++) for (let x = gx0 - 3; x < gx1 + 3; x++) { if (x >= gx0 && x < gx1 && y >= gy0 && y < gy1) continue; T.px(x, y, at(Cu, 3 + (y === gy0 - 3 || x === gx1 + 2 ? 1.8 : 0) - (y === gy1 + 2 || x === gx0 - 3 ? 1.2 : 0))); }
  for (const dy2 of [gy0 + 12, gy0 + 74]) T.rect(x0 + 6, dy2, 6, 14, at(Cu, 3.6)); T.rect(gx1 + 3, gy0 + 50, 6, 10, at(Cu, 4.4)); T.rect(gx1 + 5, gy0 + 54, 2, 3, at(Dp, 0)); }); }

// 26 -----------------------------------------------------------------------------------------------------------------------------------
export function distillingTable() { return mk(190, (T, cx) => { const FL = 186, ty = FL - 46;
  // a slate-topped table on four timber legs with a stretcher, a lower shelf of jars
  fillRect(T, cx - 138, ty, cx + 138, ty + 8, (x, y) => at(St, y === ty ? 5 : y === ty + 7 ? 1 : 3 + (x > cx + 134 ? 0.8 : 0))); for (const dx of [-130, -34, 34, 122]) K.post(T, cx + dx, ty + 8, FL, 8, Wd, 2.8); timber(T, cx - 132, FL - 20, 270, 5, 2.4);
  for (let q = 0; q < 6; q++) bottle(T, cx - 112 + q * 38 + (q > 2 ? 0 : 0), FL - 20, ['jar', 'wine', 'sq', 'flask', 'tall', 'cone'][q], LIQ[(q * 2) % LIQ.length], 0.6);
  // left: a flask on an iron tripod over a spirit lamp; its bent neck runs to the condenser
  const fx = cx - 100; for (const s of [-1, 1]) braceL(T, fx + (s < 0 ? -2 : 0), ty - 24, fx + s * 16, ty - 2, 3, Ir, s < 0 ? 2.6 : 3.8); fillRect(T, fx - 14, ty - 28, fx + 15, ty - 24, (x, y) => at(Ir, y === ty - 28 ? 5 : 2.6)); T.rect(fx - 8, ty - 14, 17, 10, at(Cu, 3)); T.rect(fx - 8, ty - 14, 17, 2, at(Cu, 5)); T.rect(fx + 3, ty - 14, 6, 10, at(Cu, 4.2)); T.rect(fx - 2, ty - 18, 5, 4, at(Cu, 2.6)); flame(T, fx, ty - 18, 12, 2); pool(T, fx, ty - 20, 26, 20, 2);
  vessel(T, fx, ty - 28 - 62, Pf.flask(22, 4, 16), { R: GB, b: 3, LR: GA, lb: 2.4, fill: 24 }); cork(T, fx, ty - 28 - 63, 4, 3);
  // the Liebig condenser: an inner glass tube through a water jacket sloping down to the right, two hose nozzles with rubber tubes to a jug; clamped on two iron stands
  const c0x = fx + 20, c0y = ty - 74, c1x = cx + 82, c1y = ty - 52; tube(T, [[fx + 3, ty - 76], [fx + 14, ty - 86], [c0x + 6, c0y - 2]], 5, GB, 3.2);
  for (let i = 0; i <= c1x - c0x; i++) { const x = c0x + i, y = c0y + Math.round(i * (c1y - c0y) / (c1x - c0x)); for (let j = -6; j <= 6; j++) { const e = Math.abs(j) === 6; T.px(x, y + j, e ? at(GB, j < 0 ? 4.6 : 1.8) : at(Ic, 1.6 + (j < -2 ? 1.2 : j > 3 ? -0.4 : 0.4))); } T.px(x, y, at(GB, 3)); T.px(x, y + 1, at(GB, 4.6)); }
  fillRect(T, c0x - 4, c0y - 9, c0x + 2, c0y + 9, at(Cu, 3.2)); fillRect(T, c1x - 2, c1y - 9, c1x + 4, c1y + 9, at(Cu, 3.2)); T.rect(c0x - 4, c0y - 9, 6, 1, at(Cu, 5)); T.rect(c1x - 2, c1y - 9, 6, 1, at(Cu, 5));
  T.rect(c0x + 10, c0y - 12, 4, 7, at(Cu, 3.6)); T.rect(c1x - 16, c1y + 4, 4, 8, at(Cu, 3.6));
  for (let k = 0; k < 14; k++) { T.px(c0x + 12 + k, c0y - 14 - Math.round(Math.sin(k / 14 * Math.PI) * 10), at(Lt, 2.6)); T.px(c0x + 12 + k, c0y - 13 - Math.round(Math.sin(k / 14 * Math.PI) * 10), at(Lt, 1.6)); }
  for (const sx of [c0x + 30, c0x + 100]) { const sy = c0y + Math.round((sx - c0x) * (c1y - c0y) / (c1x - c0x)); ironPost(T, sx, sy - 6, ty, 4, 3.4); T.rect(sx - 8, sy - 8, 20, 3, at(Ir, 4.4)); T.rect(sx - 8, sy + 6, 20, 3, at(Ir, 3)); }
  // a jug of water for the jacket and the receiving flask under the outlet
  bulge(T, cx + 34, ty - 18, 12, 16, Hl, 4); T.rect(cx + 26, ty - 38, 16, 8, at(Hl, 3.4)); vessel(T, cx + 98, ty - 38, Pf.flask(13, 3, 10), { R: Gn, b: 2.6, LR: GA, lb: 2.4, fill: 12 }); T.rect(c1x + 2, c1y + 8, 3, 10, at(GB, 4)); }); }

// 27 -----------------------------------------------------------------------------------------------------------------------------------
export function crucibleForge() { return mk(216, (T, cx) => { const FL = 212, hx = cx - 30, hw = 140;
  // the hearth: a brick block with a wide arched mouth showing a crucible bedded in glowing coals; a back wall carrying a copper hood and flue
  sootBrick(T, hx - hw / 2, FL - 66, hx + hw / 2, FL, 3.3, { R: Hl, seed: 5, bw: 14 }); slab(T, hx - hw / 2 - 5, hx + hw / 2 + 5, FL - 70, 6, Ea, 4.6);
  fillRect(T, hx - hw / 2 + 8, FL - 150, hx + hw / 2 - 8, FL - 70, 0); sootBrick(T, hx - hw / 2 + 10, FL - 140, hx + hw / 2 - 10, FL - 70, 2.6, { R: Hl, seed: 6, bw: 13 });
  T.poly([[hx - hw / 2 + 4, FL - 140], [hx + hw / 2 - 4, FL - 140], [hx + 16, FL - 172], [hx - 16, FL - 172]], (x, y) => at(Cu, 3 + (x > hx + 24 ? 1.4 : x < hx - 34 ? -1.2 : 0) + (y > FL - 144 ? -1 : 0))); T.rect(hx - hw / 2 + 2, FL - 143, hw - 4, 4, at(Cu, 5)); vpipe(T, hx, FL - 214, FL - 172, 20, Cu, 3.2); collar(T, hx, FL - 196, 20, true, Cu, 3.2); T.rect(hx - 14, FL - 218, 29, 6, at(Cu, 4));
  fireMouth(T, hx - 40, FL - 56, 80, 46, { heat: 2.1 }); for (let y = FL - 57; y < FL - 10; y++) { T.px(hx - 42, y, at(Ir, 2)); T.px(hx - 41, y, at(Ir, 3)); T.px(hx + 40, y, at(Ir, 4.6)); T.px(hx + 41, y, at(Ir, 3)); } for (let x = hx - 42; x < hx + 42; x++) { T.px(x, FL - 59, at(Ir, 4.8)); T.px(x, FL - 58, at(Ir, 2.6)); }
  // the crucible: a squat clay pot with a pouring lip, set in the coals, glowing hot at the rim
  const cxx = hx - 2; for (let j = 0; j < 22; j++) { const hh = Math.round(16 - (j / 22) * 6 + (j < 3 ? 2 : 0)); for (let i = -hh; i <= hh; i++) T.px(cxx + i, FL - 44 + j, at(Hl, 1.6 + (i > hh * 0.3 ? 1.4 : i < -hh * 0.4 ? -0.8 : 0.2) + (j < 3 ? 1.6 : 0) - (j > 17 ? 0.6 : 0))); } T.rect(cxx - 18, FL - 46, 37, 3, at(Fl, 3)); T.rect(cxx + 16, FL - 48, 5, 3, at(Hl, 3.6));
  pool(T, hx, FL - 40, 100, 70, 3);
  // a bellows at the left feeding a nozzle through the base of the hearth
  const bx = hx - hw / 2 - 74; K.post(T, bx + 4, FL - 34, FL, 6, Wd, 2.8); K.post(T, bx + 56, FL - 34, FL, 6, Wd, 2.8); timber(T, bx, FL - 38, 70, 6, 3); T.poly([[bx + 4, FL - 38], [bx + 64, FL - 38], [bx + 64, FL - 58], [bx + 4, FL - 46]], (x, y) => at(Lt, 2 + (x > bx + 34 ? 0.5 : 0) + (y < FL - 50 ? 0.8 : -0.3))); timber(T, bx, FL - 62, 70, 6, 3.4); T.poly([[bx, FL - 62], [bx + 70, FL - 62], [bx + 70, FL - 58], [bx, FL - 58]], at(Wd, 2)); T.rect(bx + 34, FL - 74, 3, 12, at(Ir, 3.6)); T.rect(bx + 24, FL - 78, 22, 4, at(Wd, 4.4));
  for (let x = bx + 70; x < hx - hw / 2 + 4; x++) { T.px(x, FL - 24, at(Ir, 4.6)); T.px(x, FL - 23, at(Ir, 3)); T.px(x, FL - 22, at(Ir, 1.6)); }
  // a tong rack at the right: a post and a rail carrying long tongs, a ladle, a poker and a skimmer
  const rx = hx + hw / 2 + 34; K.post(T, rx, FL - 160, FL, 6, Wd, 3); K.post(T, rx + 44, FL - 160, FL, 6, Wd, 3); timber(T, rx - 4, FL - 164, 58, 6, 3.4); T.rect(rx - 4, FL - 164, 58, 1, at(Wd, 5));
  for (const [dx, kind] of [[8, 'tongs'], [20, 'ladle'], [32, 'poker']]) { const x = rx + dx; T.rect(x, FL - 158, 3, 5, at(Ir, 4)); for (let y = FL - 154; y < FL - 40; y++) { T.px(x + 1, y, at(Ir, 3.6)); if (kind === 'tongs') { T.px(x + 2 + Math.round((y - FL + 154) / 30) % 2, y, at(Ir, 2.4)); } } if (kind === 'ladle') bulge(T, x + 1, FL - 36, 7, 5, Ir, 3.4); if (kind === 'poker') { T.rect(x - 1, FL - 44, 5, 3, at(Ir, 4.6)); } if (kind === 'tongs') { T.rect(x - 3, FL - 48, 9, 3, at(Ir, 3)); T.rect(x - 4, FL - 52, 3, 8, at(Ir, 3.6)); T.rect(x + 5, FL - 52, 3, 8, at(Ir, 3.6)); } } }); }

// 28 -----------------------------------------------------------------------------------------------------------------------------------
export function gargoyleFountain() { return mk(232, (T, cx) => { const FL = 228;
  // a stone base, the lower basin (a wide shallow bowl with a rim), a turned stem, an upper basin; a bronze gargoyle on the rim with a stream falling to the lower basin
  const stone = (x, y, w, h, b) => fillRect(T, x, y, x + w, y + h, (X, Y) => at(Hl, b + (Y === y ? 1.6 : 0) + (X < x + 3 ? -0.8 : X > x + w - 4 ? 0.9 : 0) + ((Y - y) % 9 === 8 ? -0.6 : 0)));
  stone(cx - 84, FL - 16, 168, 16, 3.2); stone(cx - 70, FL - 28, 140, 12, 3.4);
  T.ellipse(cx, FL - 66, 80, 38, (x, y, u, v) => (y < FL - 66 ? null : at(Hl, 3.4 + (u * 0.55 - v * 0.65 > 0.5 ? 1.6 : u * 0.55 - v * 0.65 < -0.4 ? -1.2 : 0.1) + (v > 0.85 ? -0.6 : 0))));
  fillRect(T, cx - 86, FL - 72, cx + 87, FL - 62, (x, y) => at(Hl, y === FL - 72 ? 6 : y === FL - 71 ? 5 : y === FL - 63 ? 2 : 3.8 + (x > cx + 60 ? 0.8 : x < cx - 70 ? -0.8 : 0)));
  // the stem: a baluster of rings and swells
  for (let y = FL - 160; y < FL - 70; y++) { const t = (y - (FL - 160)) / 90, hw = Math.round(8 + Math.sin(t * Math.PI * 3.2) * 4 + (t > 0.8 ? 6 : 0)); for (let i = -hw; i <= hw; i++) T.px(cx + i, y, at(Hl, 3.4 + (i > hw * 0.3 ? 1.2 : i < -hw * 0.4 ? -1 : 0) + (Math.abs(Math.sin(t * Math.PI * 3.2)) < 0.12 ? -0.8 : 0))); }
  T.ellipse(cx, FL - 160, 44, 18, (x, y, u, v) => (y < FL - 160 ? null : at(Hl, 3.4 + (u * 0.55 - v * 0.65 > 0.5 ? 1.6 : u * 0.55 - v * 0.65 < -0.4 ? -1.2 : 0.1)))); fillRect(T, cx - 48, FL - 166, cx + 49, FL - 158, (x, y) => at(Hl, y === FL - 166 ? 6 : y === FL - 165 ? 5 : y === FL - 159 ? 2 : 3.8 + (x > cx + 30 ? 0.8 : 0)));
  // the gargoyle in profile on the rim of the upper basin, facing left: a bronze grotesque with a brow, a snout, open jaws; its stream arcs into the lower basin
  const gx = cx - 46, gy = FL - 168, P = (a, b) => [gx + a, gy + b];
  T.poly([P(24, -16), P(12, -24), P(2, -22), P(-6, -15), P(-14, -13), P(-28, -11), P(-31, -5), P(-27, 0), P(-8, 0), P(8, 0), P(24, 4)], (x, y) => at(Cu, 2.8 + (y < gy - 14 ? 1.6 : 0) + (x > gx + 10 ? 0.8 : -0.3)));
  T.poly([P(-27, 6), P(-8, 6), P(10, 8), P(16, 14), P(4, 16), P(-12, 14), P(-24, 11)], (x, y) => at(Cu, 2.4 + (y > gy + 12 ? -0.8 : 0.2) + (x > gx + 4 ? 0.8 : 0)));
  T.rect(gx - 26, gy + 1, 24, 4, at(Dp, 0.4)); for (let q = 0; q < 6; q++) { T.px(gx - 25 + q * 4, gy + 1, at(Wx, 1.8)); T.px(gx - 25 + q * 4, gy + 2, at(Wx, 1)); T.px(gx - 23 + q * 4, gy + 4, at(Wx, 1.2)); }
  T.rect(gx - 8, gy - 15, 6, 4, at(Dp, 0.4)); T.rect(gx - 7, gy - 14, 3, 2, at(GA, 3.6)); for (let q = 0; q < 10; q++) T.px(gx + 6 + q, gy - 22 - Math.round(q * 1.2), at(Cu, 3.8 + (q & 1))); T.px(gx + 16, gy - 34, at(Cu, 5.2)); T.rect(gx - 2, gy + 12, 3, 2, at(Cu, 4.4));
  verd(T, gx - 12, gy - 4, 18, 3); verd(T, gx + 6, gy + 2, 12, 2);
  for (let i = 0; i <= 60; i++) { const t = i / 60, x = gx - 20 - Math.round(t * 36), y = gy + 6 + Math.round(t * t * 56); T.px(x, y, at(Gn, 5)); T.px(x + 1, y, at(Gn, 4)); } for (const dx of [20, 38]) for (let y = FL - 152; y < FL - 100 + (dx % 3) * 6; y++) { T.px(cx + dx, y, at(Gn, 3.8)); T.px(cx + dx + 1, y, at(Gn, 2.6)); } T.ellipse(cx - 76, FL - 68, 9, 3, (x, y, u, v) => at(Gn, 3.6 + (u > 0.3 ? 1 : 0))); }); }

// 29 -----------------------------------------------------------------------------------------------------------------------------------
export function obsidianAltar() { return mk(186, (T, cx) => { const FL = 182;
  // three steps of grey stone
  for (const [w, y, b] of [[200, FL - 14, 3], [172, FL - 28, 3.2], [146, FL - 42, 3.4]]) fillRect(T, cx - w / 2, y, cx + w / 2, y + 14, (x, yy) => at(St, b + (yy === y ? 1.6 : 0) + (x < cx - w / 2 + 3 ? -0.8 : x > cx + w / 2 - 4 ? 0.9 : 0) + (yy === y + 13 ? -0.8 : 0)));
  // the altar: a block of black glass with chamfered edges, a sheen band, one thin green fissure, a bronze ring relief with glyph studs on its face
  const ax0 = cx - 66, ax1 = cx + 66, ay0 = FL - 112, ay1 = FL - 42; T.poly([[ax0 + 6, ay0], [ax1 - 6, ay0], [ax1, ay0 + 6], [ax1, ay1], [ax0, ay1], [ax0, ay0 + 6]], (x, y) => { const u = (x - ax0) / (ax1 - ax0), s = (x - ax0) * 0.7 + (ay1 - y) * 0.5; let t = 1.0 + (u > 0.85 ? 1 : u < 0.06 ? -0.6 : 0.2); if (y < ay0 + 5) t = 3.6; if ((s > 78 && s < 92) || (s > 104 && s < 108)) t += 1.2; return at(E.obsidian || Dp, t); });
  for (let j = 0; j < 40; j++) { T.px(ax0 + 18 + Math.round(Math.sin(j / 6) * 3) + j * 0, ay0 + 14 + j, at(Gn, 3.6 + (j % 9 < 6 ? 0 : -1))); }
  const rcx = cx, rcy = (ay0 + ay1) / 2 + 6; T.ellipse(rcx, rcy, 26, 26, (x, y, u, v) => { const d = Math.hypot(u, v); if (d < 0.78) return null; return at(Cu, 3.4 + (u * 0.55 - v * 0.65 > 0.4 ? 1.8 : u * 0.55 - v * 0.65 < -0.4 ? -1.4 : 0)); }); T.ellipse(rcx, rcy, 16, 16, (x, y, u, v) => (Math.hypot(u, v) > 0.88 ? at(Cu, 2.6 + (u * 0.5 - v * 0.6 > 0.3 ? 1.2 : -0.6)) : null)); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, x = Math.round(rcx + Math.cos(a) * 21), y = Math.round(rcy + Math.sin(a) * 21); T.rect(x - 1, y - 1, 3, 3, at(Cu, 4.6)); } glyph(T, rcx - 2, rcy - 2, 11, at(Cu, 4.6));
  fillRect(T, ax0 - 4, ay0 - 5, ax1 + 4, ay0, (x, y) => at(Cu, y === ay0 - 5 ? 5 : y === ay0 - 1 ? 1.6 : 3.2 + (x > ax1 - 6 ? 0.8 : 0))); rivets(T, ax0, ax1, ay0 - 3, 14, Cu, 4.6);
  // two bronze bowls on feet at the ends of the slab, each with a violet flame
  for (const dx of [-48, 48]) { const bx = cx + dx, by = ay0 - 5; T.rect(bx - 4, by - 8, 9, 8, at(Cu, 2.8)); T.rect(bx - 4, by - 8, 9, 1, at(Cu, 4.6)); T.ellipse(bx, by - 8, 14, 9, (x, y, u, v) => (y < by - 8 ? null : at(Cu, 3 + (u * 0.55 - v * 0.65 > 0.4 ? 1.8 : u * 0.55 - v * 0.65 < -0.4 ? -1.2 : 0)))); fillRect(T, bx - 15, by - 12, bx + 16, by - 8, (x, y) => at(Cu, y === by - 12 ? 5.2 : 3.4));
    for (let j = 0; j < 16; j++) { const hw = Math.max(0, Math.round(5 * Math.sin(Math.pow(1 - j / 16, 0.75) * Math.PI * 0.5) - j * 0.2)); for (let i = -hw; i <= hw; i++) T.px(bx + i, by - 13 - j, at(GVi, (Math.abs(i) < hw * 0.4 && j < 11 ? 4.6 : Math.abs(i) < hw * 0.8 ? 3.4 : 2.2) - (j > 12 ? 0.6 : 0))); } }
  pool(T, cx, ay0 - 20, 110, 50, 2); }); }

// 30 -----------------------------------------------------------------------------------------------------------------------------------
export function curioCabinet() { return mk(250, (T, cx) => { const FL = 246, cw = 140, x0 = cx - cw / 2, top = FL - 214;
  // turned feet, a plinth, the carcase in dark wood with bronze mouldings, a stepped cornice with a small bell on top
  for (const dx of [-62, 52]) { fillRect(T, cx + dx, FL - 16, cx + dx + 11, FL, (x, y) => at(Ea, 3 + (x > cx + dx + 7 ? 1 : x < cx + dx + 2 ? -1 : 0) + (Math.abs(y - FL + 8) < 2 ? 0.8 : 0))); }
  fillRect(T, x0 - 4, FL - 28, x0 + cw + 4, FL - 16, (x, y) => at(Ea, y === FL - 28 ? 4.8 : 2.4 + (x > x0 + cw - 3 ? 0.8 : 0))); fillRect(T, x0, top + 14, x0 + cw, FL - 28, (x, y) => at(Ea, 2 + (x < x0 + 6 ? -0.6 : x > x0 + cw - 7 ? 0.8 : 0)));
  fillRect(T, x0 - 9, top + 6, x0 + cw + 9, top + 18, (x, y) => at(Ea, y === top + 6 ? 5 : y === top + 17 ? 1 : 3.2)); fillRect(T, x0 - 3, top, x0 + cw + 3, top + 6, (x, y) => at(Cu, y === top ? 5 : y === top + 5 ? 1.4 : 3.2)); K.bell(T, cx, top - 12, Cu, 0.4); T.rect(cx - 2, top - 15, 5, 3, at(Cu, 4));
  // the glazed front: bronze muntins in a 3 x 4 grid over a dark green back; four shelves
  const gx0 = x0 + 10, gx1 = x0 + cw - 10, gy0 = top + 26, gy1 = FL - 38; fillRect(T, gx0, gy0, gx1, gy1, (x, y) => at(Gn, 0.7 + (x - gx0) / (gx1 - gx0) * 0.5));
  const shelf = [gy0 + 44, gy0 + 88, gy0 + 132, gy1 - 2]; shelf.forEach((sy) => { fillRect(T, gx0, sy, gx1, sy + 4, (x, y) => at(Wd, y === sy ? 4.4 : 2)); });
  // curiosities: top shelf — violet and teal crystals and a split geode; second — a conch, a skull, a brass bird on a perch; third — jars with pale specimens; bottom — a stack of bones, a bell jar
  const sy1 = shelf[0], sy2 = shelf[1], sy3 = shelf[2], sy4 = shelf[3];
  for (let q = 0; q < 4; q++) crystal(T, gx0 + 14 + q * 12, sy1, 6 + (q & 1), 22 + (q % 3) * 6, q % 2 ? GVi : Ic, 3, { lean: q - 2 }); T.ellipse(gx0 + 74, sy1 - 8, 14, 9, (x, y, u, v) => (y > sy1 - 1 ? null : at(Dp, 2 + (u > 0.3 ? 1 : 0)))); T.ellipse(gx0 + 74, sy1 - 8, 10, 6, (x, y, u, v) => (y > sy1 - 1 ? null : at(GVi, 1.6 + Math.hypot(u, v) * -0.6 + 1.4)));
  // a conch: a spiral cone with ridges
  for (let j = 0; j < 22; j++) { const hw = Math.round(2 + Math.sin(j / 22 * Math.PI * 0.9) * 8), x = gx0 + 12 + 0; for (let i = -hw; i <= hw; i++) T.px(x + 12 + i, sy2 - 24 + j - (j > 17 ? 0 : 0), at(Hl, 4.4 + (i > hw * 0.3 ? 0.9 : i < -hw * 0.4 ? -0.8 : 0) + (j % 5 === 0 ? -0.8 : 0))); } T.rect(gx0 + 20, sy2 - 5, 16, 3, at(Hl, 3.6));
  const skx = gx0 + 46; const SKR = ['..aaaaa..', '.abbbbbc.', 'abbbbbbbc', 'abbdbbbbc', 'abbbbbbcc', '.abbbbec.', '..ccbbbc.', '..cddddd.', '..cccccc.']; const SP = { a: at(Bn, 2.2), b: at(Bn, 2.9), c: at(Bn, 1.4), d: at(Bn, 0.2), e: at(Bn, 3.6) }; SKR.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = SP[r[i]]; if (c) T.px(skx + i, sy2 - 9 + j, c); } }); T.px(skx + 3, sy2 - 6, at(Dp, 0)); T.px(skx + 4, sy2 - 6, at(Dp, 0));
  // a brass automaton bird on a perch
  const bx = gx0 + 80; T.rect(bx + 6, sy2 - 20, 2, 20, at(Cu, 3)); T.rect(bx - 2, sy2 - 21, 20, 2, at(Cu, 4)); bulge(T, bx + 7, sy2 - 31, 8, 7, Cu, 3.6); bulge(T, bx - 1, sy2 - 36, 4, 4, Cu, 4); T.rect(bx - 9, sy2 - 36, 6, 2, at(Cu, 4.8)); T.px(bx - 2, sy2 - 37, at(Dp, 0)); T.poly([[bx + 12, sy2 - 31], [bx + 24, sy2 - 25], [bx + 24, sy2 - 21], [bx + 12, sy2 - 27]], at(Cu, 3));
  for (let q = 0; q < 3; q++) { vessel(T, gx0 + 14 + q * 28, sy3 - 40, Pf.jar(9, 34, 6, 2), { R: q === 1 ? Gn : GB, b: q === 1 ? 2.6 : 3, LR: [GA, Gn, Ic][q], lb: 2.2, fill: 30 }); T.rect(gx0 + 14 + q * 28 - 6, sy3 - 42, 13, 3, at(Ir, 3)); T.ellipse(gx0 + 14 + q * 28, sy3 - 16, 3 + (q & 1), 3 + (q & 1), (x, y, u, v) => at(Wx, 1.2 + (u > 0.2 ? 0.8 : -0.4))); }
  for (let q = 0; q < 3; q++) { T.rect(gx0 + 8 + q * 4, sy4 - 6 - q * 4, 30 - q * 3, 4, at(Bn, 2.6)); T.ellipse(gx0 + 8 + q * 4, sy4 - 4 - q * 4, 3, 3, at(Bn, 3.2)); } vessel(T, gx0 + 84, sy4 - 44, Pf.round(14).slice(0, 15).concat([14, 14, 14, 14, 14]), { R: GB, b: 3 }); T.rect(gx0 + 68, sy4 - 4, 33, 4, at(Wd, 3.4)); bulge(T, gx0 + 84, sy4 - 10, 8, 6, Cu, 3.4);
  // the glass: muntins and a diagonal sheen, then the frame and a lock plate
  for (let k = 1; k < 3; k++) fillRect(T, gx0 + k * Math.round((gx1 - gx0) / 3), gy0, gx0 + k * Math.round((gx1 - gx0) / 3) + 2, gy1, (x, y) => at(Cu, x & 1 ? 4.4 : 2.4)); for (const sy of shelf.slice(0, 3)) fillRect(T, gx0, sy - 2, gx1, sy, at(Cu, 3));
  T.map(gx0, gy0, gx1, gy1, (c, x, y) => { const q = (x - gx0) + (y - gy0) * 0.7; return (q > 22 && q < 36) || (q > 52 && q < 56) ? lit(c, 1) : c; });
  for (let y = gy0 - 4; y < gy1 + 4; y++) for (let x = gx0 - 4; x < gx1 + 4; x++) { if (x >= gx0 && x < gx1 && y >= gy0 && y < gy1) continue; T.px(x, y, at(Cu, 3 + (y === gy0 - 4 || x === gx1 + 3 ? 1.8 : 0) - (y === gy1 + 3 || x === gx0 - 4 ? 1.2 : 0))); }
  T.rect(gx1 + 4, gy0 + 90, 6, 12, at(Cu, 4.4)); T.rect(gx1 + 6, gy0 + 94, 2, 3, at(Dp, 0)); pool(T, cx, gy0 + 70, 60, 90, 1); }); }

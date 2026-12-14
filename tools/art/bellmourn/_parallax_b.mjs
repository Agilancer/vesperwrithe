// Bellmourn parallax, part B: strips 9 to 16 (tile dormers, washing gardens, shuttered rows, stone stairs, bakery row, quay, hill cottages, orchard wall)
import * as Q from './_parallax_kit.mjs';
const { Tx, K, P, stack, at, hash, lit, vn, WASH, W, Hl, Cd, St, Dp, Ea, Wd, Ir, Fl, Gr, Gl, Cp, Lf, Sk, Bz, Wt, Bk, sky, street, layer, house, row, ashlarW, merlons, roofBand, RF, smoke, scene } = Q;
const far = (T, H, yb, o = {}) => layer(T, (L) => row(L, yb, o.n ?? 8, o.p ?? 64, { x0: o.x0 ?? 32, S: o.S ?? 0.5, door: false, floors: 2, jit: 8, seed: o.seed ?? 3, chim: 1 }), { far: o.d ?? 0 });
const S8 = 0.95;

// 9 clay-tile eave roofs with dormers
export function tileDormers() { return scene(256, (T, H) => { far(T, H, H - 70, { seed: 21 }); const yb = H - 8;
  const rs = row(T, yb, 4, 128, { x0: 64, floorsOf: (i) => (i % 2 ? 2 : 1), roof: 'eave', kind: RF.clay, seed: 9, bays: 3, rise: 62 });
  rs.forEach((r, i) => { const xc = 64 + i * 128, yE = r.top + 1; for (const dx of [-26, 26]) K.dormer(T, xc + dx, yE - 6, 20, { kind: RF.clay, lit: (i + dx) % 3 !== 0, hF: 24, rise: 10 }); }); street(T, yb, H); }); }

// 10 back gardens: palings, washing lines on poles, gables behind
export function washingGardens() { return scene(248, (T, H) => { far(T, H, H - 76, { seed: 23 }); const yb = H - 8;
  row(T, yb - 4, 4, 128, { x0: 64, floorsOf: (i) => (i % 2 ? 2 : 1), roof: 'gable', seed: 10, bays: 2, door: false, baysOf: (i) => (i % 2 ? 2 : 3) });
  // fence
  for (let x = 0; x < W; x += 5) { const h = 30 + (x % 40 === 0 ? 8 : 0); for (let y = yb - h; y < yb; y++) { T.px(x, y, at(Wd, 2.6)); T.px(x + 1, y, at(Wd, 3.4)); T.px(x + 2, y, at(Wd, 1.8)); T.px(x + 3, y, at(Wd, 1.2)); } T.px(x, yb - h - 1, at(Wd, 2.6)); T.px(x + 1, yb - h - 1, at(Wd, 3.4)); T.px(x + 1, yb - h - 2, at(Wd, 3.4)); }
  for (const yy of [yb - 22, yb - 8]) K.beamH(T, 0, yy, W, 4, 2.3);
  // washing: poles and sagging lines with cloth
  const cols = [[Hl, 5.2], [Cd, 4.4], [Gl, 3.2], [Cp, 2.6], [Hl, 4.2], [Gr, 3]];
  for (const [xa, xb, yt] of [[20, 200, yb - 104], [200, 380, yb - 112], [380, 532, yb - 100]]) { for (const x of [xa, xb]) K.beamV(T, x % W, yt - 4, 3, yb, 2.3); const n = xb - xa;
    for (let i = 0; i <= n; i++) { const x = xa + i, y = yt + Math.round(Math.sin(Math.PI * i / n) * 7); T.px(x % W, y, at(Ir, 3.4)); }
    for (let k = 0; k < Math.floor(n / 13); k++) { const x = xa + 8 + k * 13, [R, b] = cols[(k + xa) % cols.length], y0 = yt + Math.round(Math.sin(Math.PI * (x - xa) / n) * 7) + 1, h = 9 + (k % 3) * 4, wd = 7 + (k % 2) * 3; for (let j = 0; j < h; j++) for (let i = 0; i < wd; i++) { const sleeve = (k % 3 === 0) && j < 5 && (i < 2 || i > wd - 3); if ((k % 3 === 0) && j < 3 && i > 1 && i < wd - 2) continue; T.px((x + i) % W, y0 + j, at(R, b + (i > wd - 3 ? 0.6 : i < 1 ? -0.7 : 0) + (j === h - 1 ? -0.6 : 0))); } } }
  street(T, yb, H); }); }

// 11 a long timber-framed wall of unequal bays: shuttered and open windows, two doors, dormers and chimneys
export function shutteredRows() { return scene(240, (T, H) => { far(T, H, H - 130, { seed: 49 }); const yb = H - 8, hg = 87, hu = 80, yt = yb - hg - hu, posts = [0, 58, 112, 190, 246, 318, 372, 430, 478, 512], WS2 = [WASH.cream, WASH.rose, WASH.lime, WASH.cream, WASH.umber];
  const cols = [Gr, Cp, Gl];
  for (let i = 0; i < posts.length - 1; i++) { const x0 = posts[i], x1 = posts[i + 1], w = x1 - x0, cx = (x0 + x1) >> 1, wash = WS2[i % 5];
    for (let y = yt; y < yb; y++) for (let x = x0; x < x1; x++) T.px(x, y, K.plasterAt(wash, x, y, 5 + i));
    for (const [fy1, fh, ground] of [[yb, hg, true], [yb - hg, hu, false]]) { const k = (i * 5 + (ground ? 1 : 3)) % 7, ww = w > 70 ? 24 : 20, wh = k % 3 === 0 ? 34 : 28, wy = fy1 - 36 - wh;
      if (ground && (i === 2 || i === 6)) { K.opening(T, cx - 22, yb - 68, cx + 22, yb, { glow: i === 6 }); K.beamH(T, cx - 28, yb - 78, cx + 28, 10, 2.5); K.beamV(T, cx - 28, yb - 78, 6, yb, 2.4); K.beamV(T, cx + 22, yb - 78, 6, yb, 2.5); K.stoop(T, cx - 32, cx + 32, yb, 4); continue; }
      if (k === 6 && w > 50) { K.brace(T, x0 + 4, fy1 - fh + 8, x1 - 8, fy1 - 10, 5, 2.4); continue; }
      const two = w > 100; for (const wx of two ? [x0 + w * 0.3, x0 + w * 0.7] : [cx]) { const lit = (k + ((wx | 0) % 3)) % 3 === 0, shut = (k + (wx | 0)) % 2 === 0;
        K.win(T, Math.round(wx), wy, ww, wh, { lit: lit && !shut, cols: ww > 20 ? 2 : 1, trans: wh > 30 ? 12 : 0, f: 2, head: 'timber', sill: true, seed: i + k });
        if (shut) K.shutters(T, Math.round(wx), wy, ww, wh, { closed: true, R: cols[(i + k) % 3], b: 1.9, glow: lit }); else if (!lit && w > 50) K.shutters(T, Math.round(wx), wy, ww + 4, wh, { R: cols[(i + k + 1) % 3], b: 1.9, lw: 7, gap: ww + 2 }); } } }
  for (const y of [yt, yb - hg, yb - 8]) K.beamH(T, 0, y, W, 7, 2.4); for (const x of posts.slice(0, -1)) K.beamV(T, x - 3, yt, 6, yb, 2.4); for (const x of posts.slice(0, -1)) K.shadow(T, x - 5, yt + 7, x - 3, yb - 8, 1, (c) => !!rampOf0(c));
  roofBand(T, yt, yt - 44, RF.clay); for (const dx of [150, 340]) K.dormer(T, dx, yt - 6, 24, { kind: RF.clay, lit: dx > 200, hF: 28, rise: 11 }); for (const cx of [70, 262, 412]) K.chimney(T, cx, yt - 44 + 8, 46, { w: 15, pots: 2 }); street(T, yb, H); }); }
const rampOf0 = (c) => Q.rampOf(c);

// 12 stone houses with an outside stair to the upper door
export function stoneStairs() { return scene(256, (T, H) => { far(T, H, H - 70, { seed: 25 }); const yb = H - 8;
  for (let i = 0; i < 3; i++) { const xc = 52 + i * 170; const r = stack(T, xc, yb, [{ h: 92, stone: 'rubble', bays: [{ k: 'win', w: 44, ww: 18, wh: 24, lit: i !== 1 }, { k: 'win', w: 44, ww: 18, wh: 24, lit: false }] }, { h: 84, wash: [WASH.cream, WASH.lime, WASH.rose][i], bays: [{ k: 'win', lit: true }, { k: 'door', w: 42 }] }], { S: S8 });
    // the stair: eleven treads climbing to the landing at the upper floor level, on a solid stone core
    const up = r.floors[1].y1, x1 = r.x1; for (let k = 0; k < 11; k++) { const x0 = x1 + (10 - k) * 7, top = yb - Math.round((k + 1) * (yb - up) / 11); K.slab(T, x0, top, x0 + 7, yb, 3.5, St); for (let x = x0; x < x0 + 7; x++) T.px(x, top, at(St, 5.4)); }
    for (let x = x1; x < x1 + 79; x++) T.px(x, yb - 1, at(St, 1.6)); for (let x = x1 - 1; x < x1 + 10; x++) { T.px(x, up, at(St, 5.4)); }
    for (let k = 1; k < 11; k += 3) { const x0 = x1 + (10 - k) * 7, top = yb - Math.round((k + 1) * (yb - up) / 11); for (let y = top - 22; y < top; y++) T.px(x0 + 3, y, at(Ir, 2.8)); }
    K.roofEave(T, r.tx0 - 9, r.tx1 + 9, r.top + 1, r.top + 1 - 44, { kind: i === 0 ? RF.slate : RF.clay, cast: 5 }); K.chimney(T, xc - 24, r.top - 30, 34, { w: 13, pots: 1 }); }
  street(T, yb, H); }); }

// 13 bakers' row: great chimneys, loaf signs, lit shop bays
export function bakeryRow() { return scene(256, (T, H) => { far(T, H, H - 66, { seed: 27 }); const yb = H - 8;
  const rs = row(T, yb, 4, 128, { x0: 64, floorsOf: (i) => (i % 2 ? 2 : 1), roof: 'eave', kind: RF.clay, seed: 13, bays: 3, shop: 'loaves', rise: 46, jit: 0 });
  rs.forEach((r, i) => { const xc = 64 + i * 128; K.chimney(T, xc + 12, r.top - 28, 56, { w: 18, pots: 3 }); const [sx] = [r.tx1]; K.hangSign(T, r.bx1 - 1, yb - 66 - 16, 20, 20, 16, 1, (T2, cx, cy) => P.bell && K.EMB.loaf(T2, cx, cy), { field: [Gl, 1.4] }); Q.smoke(T, xc + 21, r.top - 28 - 60 - 10, 30, 0.4, i); }); street(T, yb, H); }); }

// 14 river quay: warehouses with hoists, bollards, banded water under
export function quayWarehouses() { return scene(256, (T, H) => { far(T, H, H - 90, { seed: 29 }); const yb = H - 44;
  for (let i = 0; i < 3; i++) { const xc = 85 + i * 170, S = S8;
    const r = stack(T, xc, yb, [{ h: 92, plinth: 8, bays: [{ k: 'blank', w: 36, brace: 1, studs: 0 }, { k: 'door', w: 52 }, { k: 'blank', w: 36, brace: -1, studs: 0 }] }, { h: 84, boards: true, bays: [{ k: 'loft', w: 40 }, { k: 'win', lit: i !== 1 }, { k: 'loft', w: 40 }] }], { S, wash: WASH.cream });
    K.gableTri(T, xc, r.top, Math.round((r.tx1 - r.tx0) / 2), 40, { kind: RF.slate, ov: 7, vt: 5, wash: WASH.cream, truss: false }); K.hoist(T, xc - 1, r.top - 44 + 6, 22); }
  K.slab(T, 0, yb, W, yb + 6, 3.8, St); for (let x = 0; x < W; x++) { T.px(x, yb, at(St, 5.4)); }
  for (let x = 40; x < W; x += 128) { for (let j = 0; j < 12; j++) for (let i = 0; i < 6; i++) T.px(x + i, yb - 12 + j, at(Ir, 2.6 + (i > 3 ? 0.9 : -0.5))); }
  // water: bands, glints, warm reflections of the lit windows
  for (let y = yb + 6; y < H; y++) { const r = y - (yb + 6), band = Math.floor(r / 4); for (let x = 0; x < W; x++) { let t = 2.4 - r / 40 + (band % 2 ? 0.5 : 0); T.px(x, y, at(Gl, t * 0.5 - 0.1)); } }
  for (let k = 0; k < 40; k++) { const x = Math.floor(hash(k, 1, 7) * W), y = yb + 9 + Math.floor(hash(k, 2, 7) * 28); for (let i = 0; i < 9; i++) T.px(x + i, y, at(Cd, 3.2)); }
  for (const x of [60, 80, 235, 252, 400, 420]) for (let j = 0; j < 3; j++) { for (let i = 0; i < 8; i++) T.px(x + i, yb + 10 + j * 8, at(Fl, 1.6)); } }); }

// 15 hill cottages up to the castle ridge
export function hillCottages() { return scene(240, (T, H) => { const xs = [60, 190, 310, 430], lv = [H - 30, H - 58, H - 86, H - 56], sm = (t) => t * t * (3 - 2 * t);
  const prof = (x) => { const xx = ((x % W) + W) % W; let i = 0; for (let k = 0; k < 4; k++) if (xx >= xs[k]) i = k; const a = xs[i], b = i === 3 ? xs[0] + W : xs[i + 1], l0 = lv[i], l1 = lv[(i + 1) % 4], xr = i === 3 && xx < xs[0] ? xx + W : xx, t = (xr - a) / (b - a), tt = t < 0.4 ? 0 : t > 0.6 ? 1 : sm((t - 0.4) / 0.2); return Math.round(l0 + (l1 - l0) * tt); };
  const ridge = (x) => Math.round(H - 150 + 22 * Math.sin((x - 40) / W * Math.PI * 2) - 30 * Math.exp(-Math.pow((x - 250) / 60, 2)));
  layer(T, (L) => { for (let x = 0; x < W; x++) for (let y = ridge(x); y < H; y++) L.px(x, y, at(Gr, 1.5 + (vn(x, y, 16, 3) > 0.65 ? 0.6 : 0)));
    const px = 250, pk = ridge(px) + 4; K.ashlar(L, px - 20, pk - 82, px + 20, pk + 20, 3.4, { seed: 2, bh: 10, bw: 14 }); for (const dx of [-38, 36]) K.ashlar(L, px + dx - 11, pk - 52, px + dx + 11, pk + 20, 3.2, { seed: dx, bh: 10, bw: 12 });
    K.ashlar(L, px - 38, pk - 14, px + 38, pk + 20, 3.2, { seed: 9, bh: 10, bw: 14 }); merlons(L, px - 20, px + 20, pk - 82, 10, 6, 4); for (const dx of [-38, 36]) P.spire(L, px + dx, pk - 52, 14, 24, 'slate', { vane: false }); K.win(L, px, pk - 62, 9, 16, { lit: true, arch: 'pointed', cols: 1, trans: 0, f: 1 }); }, { far: 0.4 });
  for (let x = 0; x < W; x++) for (let y = prof(x); y < H; y++) { const d = y - prof(x); T.px(x, y, at(Gr, 2.6 - d / 40 + (d < 2 ? 0.8 : 0) + (vn(x, y, 8, 4) > 0.78 ? 0.4 : 0))); }
  xs.forEach((xc, i) => { const yb = lv[i]; const r = stack(T, xc, yb, [{ h: 88, stone: i % 2 ? 'rubble' : 'ashlar', bays: [{ k: 'win', w: 40, ww: 18, wh: 24, lit: true }, { k: 'door', w: 46 }] }, ...(i === 2 ? [{ h: 76, wash: WASH.cream, jet: 5, bays: [{ k: 'win', lit: true }, { k: 'win', lit: false }] }] : [])], { S: S8 });
    K.roofEave(T, r.tx0 - 9, r.tx1 + 9, r.top + 1, r.top + 1 - 40, { kind: i % 2 ? RF.clay : K.ROOF.thatch, cast: 4 }); K.chimney(T, xc - 24, r.top - 26, 30, { w: 11, pots: 1 }); });
  for (let y = H - 8; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Gr, 1.2 + (y - H + 8) * 0.06)); }); }

// 16 orchard wall: fruit trees over a low rubble wall, a gate with ball finials, a roof behind
export function orchardWall() { return scene(248, (T, H) => { far(T, H, H - 66, { seed: 31 }); const yb = H - 8;
  row(T, yb - 18, 2, 256, { x0: 128, floors: 2, roof: 'gable', seed: 16, bays: 2, door: false });
  for (let i = 0; i < 8; i++) { const cx = 32 + i * 64, ty = yb - 24 - 24 * (hash(i, 3, 5)), r = 26 + hash(i, 4, 5) * 8;
    for (let y = ty; y < yb; y++) for (let k = 0; k < 6; k++) T.px(cx - 3 + k, y, at(Bk, 2 + (k < 2 ? -1 : k > 3 ? 1.4 : 0) + (hash(k, y >> 3, 3) < 0.2 ? -0.6 : 0)));
    for (const [dx, dy, rr] of [[-14, 6, 15], [14, 6, 15], [0, -8, 18], [-8, 14, 13], [10, 14, 13]]) for (let y = -rr; y <= rr; y++) for (let x = -rr; x <= rr; x++) { const d = Math.hypot(x, y); if (d > rr) continue; const l = x / rr * 0.6 - y / rr * 0.75; T.px(cx + dx + x, ty - r + dy + y, at(Lf, 1.2 + (l > 0.35 ? 1.6 : l > 0 ? 0.9 : l < -0.4 ? -0.3 : 0.2) + (vn(cx + x, y + dy, 8, i) > 0.7 ? 0.5 : 0))); }
    for (let k = 0; k < 7; k++) { const ax = cx - 20 + Math.floor(hash(i, k, 8) * 40), ay = ty - r + 4 + Math.floor(hash(i, k, 9) * 34); for (let j = 0; j < 3; j++) for (let q = 0; q < 3; q++) T.px(ax + q, ay + j, at(Cp, 2.6 + (q > 1 ? 0.8 : 0) + (j === 0 ? 0.4 : 0))); } }
  K.rubble(T, 0, yb - 38, W, yb, 3.3, { seed: 6 }); for (let x = 0; x < W; x++) { T.px(x, yb - 38, at(St, 5.4)); T.px(x, yb - 37, at(St, 4.4)); T.px(x, yb - 36, at(St, 2)); }
  for (const gx of [240, 376]) { K.ashlar(T, gx, yb - 62, gx + 12, yb, 3.8, { seed: gx, bh: 8, bw: 12 }); for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) if (i * i + j * j <= 18) T.px(gx + 6 + i, yb - 66 + j, at(St, 4 + (i > 0 ? 0.9 : -0.7) + (j < 0 ? 0.5 : 0))); }
  street(T, yb, H); }); }

export const B = [
  { k: 'tile_dormers', title: 'Clay-tile eave roofs with dormers over lit houses', paint: tileDormers },
  { k: 'washing_gardens', title: 'Back gardens: palings and washing lines under high gables', paint: washingGardens },
  { k: 'shuttered_rows', title: 'Rows of lit shuttered windows on a timber-framed wall', paint: shutteredRows },
  { k: 'stone_stairs', title: 'Stone houses with outside stairs to the upper door', paint: stoneStairs },
  { k: 'bakery_row', title: "Bakers' row: great chimneys, loaf signs, lit shop bays", paint: bakeryRow },
  { k: 'quay_warehouses', title: 'River quay: warehouse fronts with hoists over banded water', paint: quayWarehouses },
  { k: 'hill_cottages', title: 'Cottages stepping up a hill to the castle ridge', paint: hillCottages },
  { k: 'orchard_wall', title: 'Orchard trees over a low rubble wall with gate piers', paint: orchardWall },
];

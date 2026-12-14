// Bellmourn parallax, part C: strips 17 to 24 (sign street, hay hoists, smithy lane, bunting, stable yard, mill, tithe barn, town hall)
import * as Q from './_parallax_kit.mjs';
const { Tx, K, P, stack, at, hash, lit, vn, WASH, W, Hl, Cd, St, Dp, Ea, Wd, Ir, Fl, Gr, Gl, Cp, Lf, Sk, Bz, Wt, Bk, sky, street, layer, house, row, ashlarW, merlons, roofBand, RF, smoke, scene } = Q;
const far = (T, H, yb, o = {}) => layer(T, (L) => row(L, yb, o.n ?? 8, o.p ?? 64, { x0: o.x0 ?? 32, S: o.S ?? 0.5, door: false, floors: 2, jit: 8, seed: o.seed ?? 3, chim: 1 }), { far: o.d ?? 0 });
const S8 = 0.8, EM = ['bell', 'loaf', 'shears', 'mortar', 'candle', 'pig', 'barrel', 'boot', 'hammer', 'key', 'wheat', 'horseshoe'];
const GOODS = ['loaves', 'cloth', 'candles', 'bottles', 'hams', 'spools'];

// 17 a street of shopfronts, every one with its sign on a bracket
export function signStreet() { return scene(232, (T, H) => { far(T, H, H - 64, { seed: 33 }); const yb = H - 8;
  const rs = row(T, yb, 4, 128, { x0: 64, floorsOf: (i) => (i % 2 ? 2 : 1), roof: 'eave', kind: RF.slate, seed: 17, bays: 3, shop: 'loaves', jit: 0, rise: 50 });
  rs.forEach((r, i) => { const dir = i % 2 ? -1 : 1, x = dir > 0 ? r.bx1 : r.bx0; K.hangSign(T, x, yb - 74 - 16, 24, 24, 18, dir, (T2, cx, cy) => K.EMB[EM[(i * 3 + 1) % EM.length]](T2, cx, cy), { field: [i % 2 ? Cp : Gl, 1.5] }); K.lantern(T, dir > 0 ? r.bx0 + 3 : r.bx1 - 3, yb - 80, -dir); }); street(T, yb, H); }); }

// 18 gables with loft doors and hoists
export function hayHoists() { return scene(232, (T, H) => { far(T, H, H - 70, { seed: 35 }); const yb = H - 8;
  for (let i = 0; i < 4; i++) { const xc = 64 + i * 128;
    const r = stack(T, xc, yb, [{ plinth: 8, bays: [{ k: 'win', lit: i % 2 === 0 }, { k: 'door', w: 48 }] }, { h: 84, boards: true, jet: 4, bays: [{ k: 'loft', w: 36 }, { k: 'win', lit: true }] }], { S: S8, wash: WASH.cream });
    const hw = Math.round((r.tx1 - r.tx0) / 2); K.gableTri(T, xc, r.top, hw, 48, { kind: i % 2 ? RF.clay : RF.slate, ov: 7, vt: 5, wash: WASH.cream, truss: false });
    K.hoist(T, xc - 1, r.top - 48 + 8, 20); for (let k = 0; k < 6; k++) for (let j = 0; j < 3; j++) T.px(xc + 4 + k, r.top - 10 + j, at(Wd, 3.6)); }
  street(T, yb, H); }); }

// 19 the smithy's lane: stone and soot, one forge window blazing
export function smithyLane() { return scene(216, (T, H) => { far(T, H, H - 64, { seed: 37, d: -0.5 }); const yb = H - 8;
  layer(T, (L) => { for (let i = 0; i < 4; i++) { const xc = 64 + i * 128;
    const r = stack(L, xc, yb, [{ h: 92, stone: 'ashlar', sb3: 2.8, bays: [{ k: 'win', w: 40, ww: 18, wh: 24, lit: i !== 2 }, { k: 'door', w: 46 }, i === 1 ? { k: 'win', w: 62, ww: 50, wh: 34, wy: yb - 24 - 34, lit: true, cols: 3, glow: 1 } : { k: 'win', w: 40, ww: 18, wh: 24, lit: false }] }, ...(i % 2 ? [{ h: 70, wash: WASH.dusk, bays: [{ k: 'win', lit: false }, { k: 'win', lit: i === 3 }] }] : [])], { S: S8 });
    if (i % 2) K.gableTri(L, xc, r.top, Math.round((r.tx1 - r.tx0) / 2), 40, { kind: RF.slate, ov: 7, vt: 5, wash: WASH.dusk, truss: false, chim: { x: xc + 4, h: 74, w: 14, pots: 2 } }); else { K.roofEave(L, r.tx0 - 9, r.tx1 + 9, r.top + 1, r.top - 36, { kind: RF.slate, cast: 5 }); K.chimney(L, xc - 20, r.top - 30, 46, { w: 15, pots: 2 }); } } }, { shade: 1 });
  // soot streaks up the walls above the forge and a warm pool on the cobbles
  for (let x = 100; x < 150; x++) for (let y = yb - 4; y < yb; y++) T.px(x, y, at(Hl, 1.4 + (x > 120 && x < 130 ? 0.6 : 0))); street(T, yb, H); }); }

// 20 festival bunting between the gables, with paper lanterns lit
export function buntingRow() { return scene(224, (T, H) => { far(T, H, H - 66, { seed: 39 }); const yb = H - 8;
  const rs = row(T, yb, 4, 128, { x0: 64, floorsOf: () => 2, roof: 'gable', seed: 20, bays: 2, baysOf: (i) => 2 + (i % 2), jit: 0, kind: 'clay' });
  const flags = [Cp, Gl, Hl, Gr], line = (xa, ya, xb, yb2, sag, ph) => { const n = xb - xa; for (let i = 0; i <= n; i++) { const x = xa + i, y = Math.round(ya + (yb2 - ya) * i / n + Math.sin(Math.PI * i / n) * sag); T.px(x, y, at(Wd, 2)); if (i % 9 === 4) { const R = flags[(i / 9 | 0) + ph & 3 ? ((i / 9 | 0) + ph) % 4 : 0]; for (let j = 0; j < 7; j++) for (let q = -3 + Math.floor(j / 2); q <= 3 - Math.floor(j / 2); q++) T.px(x + q, y + 1 + j, at(R, 3 + (q > 0 ? 0.7 : -0.5) + (j > 4 ? -0.4 : 0))); } } };
  const ys = H - 8 - 130; for (let k = 0; k < 4; k++) { const xa = 64 + k * 128 + 6, xb = 64 + (k + 1) * 128 - 6, y0 = ys + 16 + (k % 2) * 6; line(xa, y0, xb, y0 + (k % 2 ? -6 : 6) , 12, k); const mx = (xa + xb) >> 1, my = y0 + 12 + ((k % 2 ? -6 : 6) / 2 | 0);
    for (let j = 0; j < 4; j++) T.px(mx, my + j, at(Wd, 2)); for (let y = -6; y <= 6; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x / 5, y / 6); if (d <= 1) T.px(mx + x, my + 4 + 6 + y, at(Fl, 2.2 + (1 - d) * 2 + (x > 1 ? 0.3 : 0))); } }
  street(T, yb, H); }); }

// 21 a stable yard: boarded barns with stable openings and lofts, palings, a trough, bales
export function stableYard() { return scene(224, (T, H) => { far(T, H, H - 66, { seed: 41 }); const yb = H - 8;
  for (let i = 0; i < 2; i++) { const xc = 100 + i * 256;
    const r = stack(T, xc, yb, [{ h: 92, boards: true, bays: [{ k: 'door', w: 50 }, { k: 'blank', w: 30, studs: 0 }, { k: 'door', w: 50 }, { k: 'blank', w: 30, studs: 0 }] }, { h: 70, boards: true, bays: [{ k: 'loft', w: 40 }, { k: 'blank', w: 52, studs: 0 }, { k: 'loft', w: 40 }] }], { S: S8 });
    K.gableTri(T, xc, r.top, Math.round((r.tx1 - r.tx0) / 2), 46, { kind: i ? RF.clay : RF.slate, ov: 8, vt: 5, wash: WASH.cream, truss: false }); K.hoist(T, xc - 1, r.top - 46 + 8, 20); }
  for (let x = 196; x < 336; x += 5) { for (let y = yb - 34; y < yb; y++) { T.px(x, y, at(Wd, 2.6)); T.px(x + 1, y, at(Wd, 3.4)); T.px(x + 2, y, at(Wd, 1.6)); } T.px(x, yb - 35, at(Wd, 3)); T.px(x + 1, yb - 36, at(Wd, 3.4)); } for (const yy of [yb - 26, yb - 10]) K.beamH(T, 196, yy, 336, 4, 2.3);
  P.trough(T, 230, 292, yb, 20); for (let k = 0; k < 3; k++) for (let j = 0; j < 12; j++) for (let i = 0; i < 20; i++) T.px(120 + k * 0 + i + (k === 2 ? 24 : 0), yb - 12 * (k === 2 ? 1 : k + 1) + j, at(Wd, 3.6 + (j === 0 ? 0.8 : j > 9 ? -0.8 : 0) + ((i + j) % 9 === 0 ? -0.5 : 0)));
  street(T, yb, H); }); }

// 22 the mill: a stone-and-board mill house, its overshot wheel half in the pond, the village beyond
export function millWheel() { return scene(232, (T, H) => { far(T, H, H - 66, { seed: 43 }); const yb = H - 34;
  row(T, yb, 2, 128, { x0: 400, floorsOf: (i) => 1 + (i % 2), roof: 'gable', seed: 22, bays: 2, jit: 0 });
  const r = stack(T, 150, yb, [{ h: 92, stone: 'ashlar', bays: [{ k: 'win', w: 44, ww: 18, wh: 24, lit: true }, { k: 'door', w: 52 }] }, { h: 80, boards: true, bays: [{ k: 'loft', w: 36 }, { k: 'win', lit: true }] }], { S: S8 });
  K.roofEave(T, r.tx0 - 9, r.tx1 + 9, r.top + 1, r.top + 1 - 46, { kind: RF.slate, cast: 5 }); K.chimney(T, 124, r.top - 32, 40, { w: 14, pots: 2 });
  // the wheel against the right end wall: felloes, spokes, buckets, an axle, a launder from the right
  const cx = r.tx1 + 36, cy = yb - 40, rr = 38; for (let a = 0; a < 16; a++) { const an = a * Math.PI / 8; for (let i = 6; i < rr - 4; i++) { const x = Math.round(cx + Math.cos(an) * i), y = Math.round(cy + Math.sin(an) * i); T.px(x, y, at(Wd, 3)); T.px(x + 1, y, at(Wd, 2)); } }
  for (let y = cy - rr; y <= cy + rr; y++) for (let x = cx - rr; x <= cx + rr; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > rr || d < rr - 8) continue; const l = (x - cx) / d * 0.6 - (y - cy) / d * 0.75; T.px(x, y, at(Wd, d > rr - 3 ? 2.2 + (l > 0.3 ? 1 : 0) : 2.8 + (l > 0.3 ? 0.9 : -0.5) + ((Math.floor(Math.atan2(y - cy, x - cx) * 6)) % 2 ? 0 : -0.4))); }
  for (let y = cy - 5; y <= cy + 5; y++) for (let x = cx - 5; x <= cx + 5; x++) if (Math.hypot(x - cx, y - cy) <= 5) T.px(x, y, at(Ir, 3));
  K.beamH(T, cx, cy - rr - 14, cx + 120 > 500 ? 500 : cx + 120, 7, 2.3); for (const x of [cx + 40, cx + 100]) K.beamV(T, x, cy - rr - 8, 5, yb + 6, 2.2);
  for (let i = 0; i < 20; i++) { T.px(cx + 4 + (i >> 2), cy - rr - 7 + i, at(Gl, 3 - (i % 5 === 0 ? 0.6 : 0))); T.px(cx + 5 + (i >> 2), cy - rr - 7 + i, at(Cd, 3.2)); }
  // the pond
  for (let y = yb + 2; y < H; y++) { const r2 = y - yb - 2; for (let x = 0; x < W; x++) T.px(x, y, at(Gl, 1.2 - r2 / 30 + ((r2 >> 2) % 2 ? 0.5 : 0) + (r2 < 2 ? 1 : 0))); }
  for (let k = 0; k < 28; k++) { const x = Math.floor(hash(k, 1, 9) * W), y = yb + 6 + Math.floor(hash(k, 2, 9) * 20); for (let i = 0; i < 8; i++) T.px(x + i, y, at(Cd, 3)); }
  for (let y = yb - 6; y < yb + 2; y++) for (let x = 0; x < W; x++) if (x < 20 || x > 130 && x < 250 && y > yb - 2) T.px(x, y, at(St, 3 + (y === yb - 6 ? 1.4 : 0)));
  for (let x = 0; x < W; x += 3) { if (hash(x, 3, 4) > 0.6) for (let j = 0; j < 8 + Math.floor(hash(x, 4, 4) * 8); j++) T.px(x, yb + 2 - j, at(Lf, 1.8)); } }); }

// 23 the tithe barn: a long boarded barn on a stone plinth, a gabled porch with great doors, timber buttress struts, a vast slate roof
export function titheBarn() { return scene(224, (T, H) => { far(T, H, H - 90, { seed: 45 }); const yb = H - 8, wt = yb - 84;
  roofBand(T, wt, wt - 66, RF.slate); for (let x = 0; x < W; x++) { T.px(x, wt - 66, at(St, 5.4)); }
  P.boards(T, 0, wt, W, yb - 12, 2.4, { pw: 8 }); K.ashlar(T, 0, yb - 12, W, yb, 3.4, { seed: 3, bh: 6, bw: 16 }); for (let x = 0; x < W; x++) T.px(x, yb - 12, at(St, 5)); for (let x = 0; x < W; x += 64) K.beamV(T, x - 3, wt, 6, yb - 12, 2.4); for (const y of [wt, wt + 34]) K.beamH(T, 0, y, W, 5, 2.4);
  for (let x = 32; x < W; x += 64) if (Math.abs(x - 256) > 60) { for (let j = 0; j < 12; j++) for (let i = 0; i < 2; i++) T.px(x + i - 1, wt + 12 + j, at(Dp, 0.6)); for (let j = 0; j < 12; j++) for (let i = 0; i < 2; i++) T.px(x + i + 5, wt + 12 + j, at(Dp, 0.6)); }
  for (let x = 24; x < W; x += 64) if (Math.abs(x - 256) > 60) K.brace(T, x, yb - 12, x + 20, yb - 40, 4, 2.3);
  // porch: gable with the great doors (an opening 64 tall, 56 wide) and a carved bressummer
  const pc = 256, pw = 50; K.plaster(T, pc - pw, wt - 40, pc + pw, yb, WASH.bone, { seed: 4 }); P.boards(T, pc - pw, wt - 40, pc + pw, yb - 12, 2.3, { pw: 8 }); K.opening(T, pc - 28, yb - 66, pc + 28, yb, {}); K.beamV(T, pc - 36, wt - 40, 8, yb, 2.4); K.beamV(T, pc + 28, wt - 40, 8, yb, 2.5); K.beamH(T, pc - 36, yb - 76, pc + 36, 10, 2.4); K.stoop(T, pc - 44, pc + 44, yb, 4);
  K.gableTri(T, pc, wt - 40, pw + 4, 46, { kind: RF.slate, ov: 8, vt: 6, wash: WASH.bone, truss: false }); K.win(T, pc, wt - 28, 14, 20, { lit: true, cols: 1, trans: 0, f: 1 });
  street(T, yb, H); }); }

// 24 the town hall's clock tower among the roofs
export function hallClock() { return scene(256, (T, H) => { far(T, H, H - 80, { seed: 47, n: 9, p: 57 }); const yb = H - 8;
  row(T, yb, 2, 128, { x0: 64, floorsOf: (i) => 1 + (i % 2), roof: 'gable', seed: 24, bays: 2, jit: 0 }); row(T, yb, 2, 128, { x0: 320, floorsOf: (i) => 2 - (i % 2), roof: 'eave', kind: RF.clay, seed: 25, bays: 2, jit: 0 });
  const xc = 256, aw = { w: 44, ww: 18, wh: 32, arch: 'round', sill: 34, lit: true };
  const r = stack(T, xc, yb, [{ h: 92, stone: 'ashlar', bays: [{ k: 'win', ...aw }, { k: 'door', w: 54, arch: 'round', oh: 58, m: 8 }, { k: 'win', ...aw, lit: false }] }, { h: 70, stone: 'ashlar', bays: [{ k: 'win', ...aw }, { k: 'win', ...aw, w: 54, ww: 20 }, { k: 'win', ...aw }] }], { S: S8 });
  K.roofEave(T, r.tx0 - 8, r.tx1 + 8, r.top + 1, r.top + 1 - 34, { kind: RF.slate, cast: 5 });
  const tw = 52, tb = r.top + 2, th = 78; K.ashlar(T, xc - tw / 2, tb - th, xc + tw / 2, tb, 3.7, { seed: 9, bh: 9, bw: 14 }); for (let y = tb - th; y < tb; y++) { T.px(xc - tw / 2, y, at(St, 2)); T.px(xc + tw / 2 - 1, y, at(St, 5.2)); }
  P.clockFace(T, xc, tb - 30, 14); K.win(T, xc, tb - th + 8, 16, 22, { arch: 'round', lit: false, cols: 1, trans: 0, f: 1, head: 'stone' });
  for (let x = xc - tw / 2 - 3; x < xc + tw / 2 + 3; x++) { T.px(x, tb - th - 3, at(St, 5.3)); T.px(x, tb - th - 2, at(St, 3.6)); T.px(x, tb - th - 1, at(St, 1.8)); } P.spire(T, xc, tb - th - 3, tw / 2 + 3, 38, 'slate'); street(T, yb, H); }); }

export const C = [
  { k: 'sign_street', title: 'A street of shopfronts with hanging signs on brackets', paint: signStreet },
  { k: 'hay_hoists', title: 'Gables with boarded hay lofts and hoists', paint: hayHoists },
  { k: 'smithy_lane', title: "The smithy's soot-dark lane of stone houses, one forge window lit", paint: smithyLane },
  { k: 'bunting_row', title: 'Festival bunting and paper lanterns strung between the gables', paint: buntingRow },
  { k: 'stable_yard', title: 'Stable yard: boarded barns, stable openings, palings, trough, bales', paint: stableYard },
  { k: 'mill_wheel', title: 'The mill house with its waterwheel half in the pond', paint: millWheel },
  { k: 'tithe_barn', title: 'Tithe barn: great porch doors, slate roof, timber struts', paint: titheBarn },
  { k: 'hall_clock', title: 'Town hall clock tower among the rooftops', paint: hallClock },
];

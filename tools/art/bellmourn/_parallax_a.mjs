// Bellmourn parallax roster (36 strips, 512 px wide, wrap left-right; Straker 64 px; houses at 0.8 scale so a doorway is 58)
// OPAQUE (24), dusk sky, a cold far layer and a nearer layer of real houses:
//  1 roofline_gables     dusk-lit roofline of tiled gable fronts over a far town
//  2 slate_smoke         slate roofs with chimney smoke columns
//  3 timber_terrace      a terrace of three-storey timber-frame houses with lit windows
//  4 jetty_arcade        jettied upper storeys over round-arched arcaded ground floors
//  5 town_wall           ashlar town wall with a wall walk, merlons, towers and a postern
//  6 gate_far            two gatehouses distant: towers, passage, portcullis slot
//  7 nave_side           cathedral nave side: buttresses, lancets, a belfry and spire
//  8 market_spire        market square rooftops with a church spire
//  9 tile_dormers        clay-tile eave roofs with dormers
// 10 washing_gardens     back gardens, fences and washing lines under high gables
// 11 shuttered_rows      rows of lit shuttered windows on timber walls
// 12 stone_stairs        stone houses with outside stairs to the upper door
// 13 bakery_row          bakers' houses with great chimneys and lit ovens' windows
// 14 quay_warehouses     river quay: warehouse fronts with hoists over banded water
// 15 hill_cottages       cottages stepping up a hill to the castle ridge, the castle a pale spike
// 16 orchard_wall        a low orchard wall and fruit trees before the roofs
// 17 sign_street         a street of shopfronts with hanging signs
// 18 hay_hoists          hay lofts and hoists on gables
// 19 smithy_lane         soot-dark lane of stone houses with a lit forge window
// 20 bunting_row         festival bunting and paper lanterns strung between houses
// 21 stable_yard         stable yard and barn gables with a trough and a fence
// 22 mill_wheel          the mill house and its waterwheel over a pond
// 23 tithe_barn          a tithe barn with great doors and buttresses
// 24 hall_clock          town hall with a clock tower among the rooftops
// SILHOUETTES (12, alpha): 25 sil_gables 26 sil_spires 27 sil_pots_smoke 28 sil_merlons 29 sil_windmill 30 sil_washing
//  31 sil_bell_moon 32 sil_crooked_row 33 sil_tree_crowns 34 sil_cart_horse 35 sil_lamps 36 sil_storks
import * as Q from './_parallax_kit.mjs';
const { Tx, K, P, stack, at, hash, lit, vn, WASH, W, Hl, Cd, St, Dp, Ea, Wd, Ir, Fl, Gr, Gl, Cp, Lf, Sk, Bz, Wt, sky, street, layer, house, row, ashlarW, merlons, roofBand, RF, smoke, scene } = Q;

// the far town: roofs of small houses in the cold tone, behind
const far = (T, H, yb, o = {}) => layer(T, (L) => row(L, yb, o.n ?? 9, o.p ?? 64, { x0: o.x0 ?? 20, S: o.S ?? 0.5, door: false, floors: 2, jit: 14, seed: o.seed ?? 3, chim: 1 }), { far: o.d ?? 0 });

// 1
export function roofline() { return scene(224, (T, H) => { far(T, H, H - 56); row(T, H - 8, 4, 128, { x0: 64, floorsOf: (i) => (i % 2 ? 2 : 1), roof: 'gable', seed: 2, jit: 0, bays: 2, baysOf: (i) => (i % 2 ? 2 : 3), kind: 'clay' }); street(T, H - 8, H); }); }
// 2
export function slateSmoke() { return scene(232, (T, H) => { far(T, H, H - 60, { seed: 5 });
  const rs = row(T, H - 8, 4, 128, { x0: 64, floors: 1, roof: 'eave', kind: RF.slate, seed: 4, bays: 3, jit: 0, rise: 60 }); for (const r of rs) for (const [x, y] of r.chims || []) Q.smoke(T, x, y, 50, 0.35, x); street(T, H - 8, H); }); }
// 3
export function timberTerrace() { return scene(256, (T, H) => { far(T, H, H - 80, { seed: 7 }); row(T, H - 8, 4, 128, { x0: 64, floorsOf: (i) => (i % 2 ? 3 : 2), roof: 'eave', kind: RF.clay, seed: 6, bays: 3, jet: 6, rise: 40, litP: 0.7 }); street(T, H - 8, H); }); }
// 4
export function jettyArcade() { return scene(240, (T, H) => { far(T, H, H - 70, { seed: 9 }); const S = 0.8;
  for (let i = 0; i < 3; i++) { const xc = Math.round(85 + i * 170.67), yb = H - 8;
    const r = stack(T, xc, yb, [{ h: 92, stone: 'ashlar', bays: [0, 1, 2].map((q) => ({ k: 'door', w: 56, arch: 'round', oh: 62, m: 6, glow: (i + q) % 2 === 0 })) }, { jet: 6, bays: [0, 1, 2].map((q) => ({ k: 'win', lit: (i * 3 + q) % 3 !== 1 })) }, ...(i === 1 ? [] : [{ jet: 6, bays: [0, 1, 2].map((q) => ({ k: 'win', lit: (i + q) % 2 === 0 })) }])], { S });
    K.roofEave(T, r.tx0 - 9, r.tx1 + 9, r.top + 1, r.top + 1 - 38, { kind: i === 1 ? RF.slate : RF.clay, cast: 5 }); K.chimney(T, xc - 14, r.top - 30, 34, { w: 13, pots: 2 }); }
  street(T, H - 8, H); }); }
// 5
export function townWall() { return scene(208, (T, H) => { far(T, H, H - 50, { seed: 11 }); const yb = H - 8, wt = yb - 82;
  ashlarW(T, wt, yb, 3.4, { bw: 32, bh: 11, seed: 6 }); for (let x = 0; x < W; x++) { T.px(x, wt, at(St, 5.5)); T.px(x, wt + 1, at(St, 4.4)); T.px(x, wt + 2, at(St, 1.8)); }
  merlons(T, 4, W - 12, wt, 14, 12, 8); for (const sx of [100, 230, 420]) for (let j = 0; j < 20; j++) for (let i = 0; i < 3; i++) T.px(sx + i, wt + 20 + j, at(Dp, 0.6));
  for (const tx of [60, 330]) { const tw = 58; K.ashlar(T, tx, yb - 150, tx + tw, yb, 3.6, { seed: tx, bh: 10, bw: 16 }); for (let y = yb - 150; y < yb; y++) { T.px(tx, y, at(St, 2)); T.px(tx + tw - 1, y, at(St, 5.2)); } for (let x = tx - 3; x < tx + tw + 3; x++) { T.px(x, yb - 148, at(St, 5.2)); T.px(x, yb - 147, at(St, 2)); } merlons(T, tx - 3, tx + tw + 3, yb - 148, 13, 11, 8);
    for (const yy of [yb - 118, yb - 74]) for (let j = 0; j < 18; j++) for (let i = 0; i < 3; i++) T.px(tx + 27 + i, yy + j, at(Dp, 0.6)); K.win(T, tx + tw / 2 | 0, yb - 100, 14, 20, { lit: tx > 100, arch: 'round', cols: 1, trans: 0, f: 1, head: 'stone' }); }
  K.stoneDoor(T, 176, 214, yb, { arch: 'round', oh: 58, S: 0.8 }); K.lantern(T, 224, yb - 78, 1); K.lantern(T, 170, yb - 78, -1); street(T, yb, H); }); }
// 6
function gateFar(T, xc, yb) { const tw = 50, hh = 150; for (const sx of [-1, 1]) { const tx = sx < 0 ? xc - 92 : xc + 92 - tw; K.ashlar(T, tx, yb - hh, tx + tw, yb, 3.5, { seed: tx, bh: 10, bw: 16 }); for (let y = yb - hh; y < yb; y++) { T.px(tx, y, at(St, 2)); T.px(tx + tw - 1, y, at(St, 5.2)); } for (let x = tx - 3; x < tx + tw + 3; x++) { T.px(x, yb - hh + 2, at(St, 5.2)); T.px(x, yb - hh + 3, at(St, 2)); } merlons(T, tx - 3, tx + tw + 3, yb - hh + 2, 12, 10, 7); for (const yy of [yb - 118, yb - 70]) for (let j = 0; j < 16; j++) for (let i = 0; i < 3; i++) T.px(tx + 23 + i, yy + j, at(Dp, 0.6)); K.win(T, tx + 25, yb - 96, 13, 18, { lit: sx < 0, arch: 'round', cols: 1, trans: 0, f: 1 }); }
  K.ashlar(T, xc - 44, yb - 100, xc + 44, yb, 3.4, { seed: 3, bh: 10, bw: 16 }); for (let x = xc - 44; x < xc + 44; x++) { T.px(x, yb - 100, at(St, 5.4)); T.px(x, yb - 99, at(St, 2)); } merlons(T, xc - 44, xc + 44, yb - 100, 11, 10, 7);
  K.stoneDoor(T, xc - 22, xc + 22, yb, { arch: 'round', oh: 66, S: 0.8 }); for (let y = yb - 92; y < yb - 80; y++) for (let x = xc - 3; x < xc + 3; x++) T.px(x, y, at(Dp, 0.4)); for (let x = xc - 20; x < xc + 20; x += 6) for (let y = yb - 66 + 6; y < yb - 66 + 24; y++) T.px(x, y, at(Ir, 3)); }
export function gateFarStrip() { return scene(224, (T, H) => { far(T, H, H - 56, { seed: 13 }); gateFar(T, 128, H - 8); gateFar(T, 384, H - 8); street(T, H - 8, H); }); }
// 7
export function naveSide() { return scene(256, (T, H) => { const yb = H - 8, wt = yb - 112; far(T, H, H - 70, { seed: 15 });
  roofBand(T, wt - 2, wt - 46, RF.slate); K.ashlar; ashlarW(T, wt, yb, 3.5, { bw: 32, bh: 11, seed: 8 }); for (let x = 0; x < W; x++) { T.px(x, wt, at(St, 5.5)); T.px(x, wt + 1, at(St, 4.4)); T.px(x, wt + 2, at(St, 1.8)); T.px(x, yb - 46, at(St, 5)); T.px(x, yb - 45, at(St, 2)); }
  for (let k = 0; k < 8; k++) { const bx = k * 64; K.win(T, bx + 32, wt + 8, 13, 42, { arch: 'pointed', lit: k % 3 === 1, cols: 1, trans: 16, f: 2, sill: true, seed: k }); K.win(T, bx + 32, yb - 36, 11, 30, { arch: 'pointed', lit: false, cols: 1, trans: 0, f: 1, sill: true, seed: k + 9 }); }
  for (let k = 0; k < 8; k++) P.buttress(T, k * 64 - 7, yb, 14, 110, { steps: 3 });
  // the belfry tower at the east end of the nave
  const tx = 372, tw = 70; K.ashlar(T, tx, yb - 180, tx + tw, yb, 3.6, { seed: 5, bh: 10, bw: 16 }); for (let y = yb - 180; y < yb; y++) { T.px(tx, y, at(St, 2)); T.px(tx + tw - 1, y, at(St, 5.2)); }
  for (const sx of [14, 40]) for (let y = yb - 172; y < yb - 126; y++) for (let x = tx + sx; x < tx + sx + 16; x++) if (K.inShape(x, y, tx + sx, yb - 172, 16, 46, 'pointed')) T.px(x, y, at(Dp, 0.7));
  P.bell(T, tx + 22, yb - 160, 22); P.spire(T, tx + tw / 2 | 0, yb - 180, tw / 2 + 3, 56, 'slate'); K.stoneDoor(T, tx + 17, tx + 53, yb, { oh: 58, S: 0.8 }); street(T, yb, H); }); }
// 8
export function marketSpire() { return scene(256, (T, H) => { far(T, H, H - 80, { seed: 17, n: 10, p: 52 }); const yb = H - 8;
  row(T, yb, 5, 102, { x0: 30, floorsOf: (i) => (i % 2 ? 2 : 1), seed: 8, jit: 0, bays: 2 });
  const tx = 224, tw = 46; K.ashlar(T, tx, yb - 110, tx + tw, yb, 3.6, { seed: 4, bh: 10, bw: 15 }); for (let y = yb - 110; y < yb; y++) { T.px(tx, y, at(St, 2)); T.px(tx + tw - 1, y, at(St, 5.2)); }
  K.win(T, tx + 23, yb - 96, 12, 24, { arch: 'pointed', lit: true, cols: 1, trans: 0, f: 1 }); K.stoneDoor(T, tx + 6, tx + 40, yb, { oh: 58, S: 0.8, arch: 'round' }); P.clockFace(T, tx + 23, yb - 70, 11); P.spire(T, tx + 23, yb - 110, 28, 84, 'slate'); street(T, yb, H); }); }
export const A = [
  { k: 'roofline_gables', title: 'Dusk roofline of tiled gable fronts over the far town', paint: roofline },
  { k: 'slate_smoke', title: 'Slate roofs with chimney smoke columns', paint: slateSmoke },
  { k: 'timber_terrace', title: 'Terrace of three-storey timber-frame houses, windows lit', paint: timberTerrace },
  { k: 'jetty_arcade', title: 'Jettied upper storeys over arcaded stone ground floors', paint: jettyArcade },
  { k: 'town_wall', title: 'Town wall with wall walk, merlons, towers and a postern', paint: townWall },
  { k: 'gate_far', title: 'Two gatehouses in the distance: towers, passage, portcullis slot', paint: gateFarStrip },
  { k: 'nave_side', title: 'Cathedral nave side with buttresses, lancets, belfry and spire', paint: naveSide },
  { k: 'market_spire', title: 'Market square rooftops with the church spire', paint: marketSpire },
];

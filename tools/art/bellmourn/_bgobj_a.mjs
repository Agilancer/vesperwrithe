// Bellmourn bgobj, batch A: the town's houses and shopfronts (flat side-on fronts; ground storey 92, door 72, upper storeys 84).
import * as K from './_bgobj_kit.mjs';
import { stack } from './_bgobj_house.mjs';
const { mk, at, hash, WASH, gableTri, roofEave, chimney, dormer, hoist, hangSign, awning, lantern, fascia, EMB, beamH, beamV, shadow, rampOf, plaster, slab, brick, win, shutters, Wd, Ir, Hl, Gr, Gl, Cp, St, Ea, Dp, Fl, Bz, Wx } = K;
const w_ = (o = {}) => ({ k: 'win', ...o }), bl = (brace = 0, studs = 1, w) => ({ k: 'blank', brace, studs, ...(w ? { w } : {}) }), dr = (o = {}) => ({ k: 'door', w: 42, ...o }), sh = (o = {}) => ({ k: 'shop', w: 60, ...o });
// a sign on a bracket whose board's lowest edge is 90 over the foot
const sign = (T, x, yb, dir, emb, field, o = {}) => { const h = o.h ?? 22, w = o.w ?? 28, y = yb - 91 - h - 6; return hangSign(T, x, y, o.L ?? 34, w, h, dir, (T2, cx, cy) => EMB[emb](T2, cx, cy), { field }); };

// 1. the model house: two storeys, jetty, clay-tile gable, one chimney on the gable
export function modelHouse() {
  return mk(240, 252, (T, W, H) => { const yb = H - 1, cx = W >> 1;
    const r = stack(T, cx, yb, [
      { plinth: 8, bays: [w_({ box: true, shut: 'open', lit: true }), dr({ glow: false }), w_({ shut: 'open', lit: false })] },
      { jet: 10, bays: [w_({ shut: 'open', lit: true }), bl(1), w_({ lit: true, shut: 'open' })] }]);
    gableTri(T, cx, r.top, Math.round((r.tx1 - r.tx0) / 2), 52, { kind: 'clay', ov: 10, chim: { x: cx + 14, h: 66 } });
    lantern(T, r.bx1 + 1, yb - 98, 1); }); }

// 2. stone cottage with a thatched roof: rubble walls, a flat-headed door, two small windows, a stone chimney breast at the gable end
export function thatchCottage() {
  return mk(230, 210, (T, W, H) => { const yb = H - 1, x0 = 40;
    const r = stack(T, x0 + 80, yb, [{ h: 88, stone: 'rubble', bays: [w_({ w: 44, ww: 22, wh: 28, box: true, lit: true }), { k: 'door', w: 58 }, w_({ w: 44, ww: 22, wh: 28, lit: false })] }], { bayW: 44 });
    const wx0 = r.x0, wx1 = r.x1, yE = yb - 88 + 2;
    // chimney breast built against the left gable end: rubble, with an offset and a stone cap and two pots
    K.rubble(T, wx0 - 8, 30, wx0 + 14, yb - 88 + 14, 3.4, { seed: 9 }); for (let y = 30; y < yb - 74; y++) { T.px(wx0 + 13, y, at(St, 4.7)); T.px(wx0 - 8, y, at(St, 2)); }
    for (let i = -10; i < 16; i++) { T.px(wx0 + i, yb - 88 + 14, at(St, 5)); T.px(wx0 + i, yb - 88 + 15, at(St, 2)); }
    for (let j = 0; j < 4; j++) for (let i = -10; i < 16; i++) T.px(wx0 + i, 26 + j, at(St, j === 0 ? 5.3 : j === 3 ? 1.6 : 3.8 + (i > 11 ? 0.7 : 0)));
    for (const px of [wx0 - 1, wx0 + 6]) { for (let j = 0; j < 10; j++) for (let i = 0; i < 6; i++) T.px(px + i, 25 - j, at(Ea, 4.4 + (i === 5 ? 0.9 : i === 0 ? -1 : 0))); for (let i = 0; i < 6; i++) { T.px(px + i, 15, at(Dp, 0.2)); } }
    roofEave(T, wx0 + 14, wx1 + 14, yE, yE - 62, { kind: 'thatch', cast: 5, hip: 26 });
    // the eyebrow of the roof ridge: a roll of bound reed
    for (let x = wx0 + 14 + 26; x < wx1 + 14 - 26; x++) { T.px(x, yE - 63, at(Wd, 4.4)); T.px(x, yE - 62, at(Wd, 3)); }
    for (let x = wx0 + 14 + 34; x < wx1 + 8 - 26; x += 12) for (let y = yE - 64; y < yE - 60; y++) T.px(x, y, at(Wd, 1.4)); }); }

// 3. the merchant's house: tall and narrow, three storeys with two jetties, whitewashed, slate gable with a loft door and hoist
export function merchantHouse() {
  return mk(200, 360, (T, W, H) => { const yb = H - 1, cx = W >> 1;
    const r = stack(T, cx, yb, [
      { h: 92, plinth: 8, wash: WASH.lime, bays: [w_({ shut: 'open', shR: Cp, shB: 1.8, lit: true }), dr({ glow: true })] },
      { jet: 8, h: 84, wash: WASH.lime, bays: [w_({ lit: true, box: true }), w_({ lit: false })] },
      { jet: 8, h: 82, wash: WASH.lime, bays: [w_({ lit: true, shut: 'open', shR: Cp, shB: 1.8 }), w_({ lit: true })] }], { wash: WASH.lime, bayW: 44 });
    const hw = Math.round((r.tx1 - r.tx0) / 2), top = r.top;
    gableTri(T, cx, top, hw, 46, { kind: 'slate', ov: 9, wash: WASH.lime });
    // loft door and hoist in the gable
    const dy = top - 6; for (let y = dy - 24; y < dy; y++) for (let x = cx - 10; x < cx + 10; x++) T.px(x, y, at(Wd, 2.3 + ((x - cx + 10) % 5 === 0 ? -1 : (x - cx + 10) % 10 === 9 ? 0.5 : 0) + (y === dy - 24 ? 1 : 0)));
    for (const yy of [dy - 20, dy - 8]) for (let x = cx - 10; x < cx + 10; x++) { T.px(x, yy, at(Ir, 2.6)); }
    hoist(T, cx - 1, top - 46 + 6, 26);
    chimney(T, cx - hw + 10, top - 6, 50, { w: 15, flash: false, pots: 1 });
    sign(T, r.bx1, yb, 1, 'key', [Gl, 1.5], { L: 28 }); }); }

// shop house, eave-front: ground storey a shop bay + door, one jettied upper storey, a tiled roof with a dormer and chimneys
function shopEave(o) {
  return mk(o.W || 280, 280, (T, W, H) => { const yb = H - 1, cx = W >> 1, kind = o.roof || 'clay', wash = o.wash || WASH.cream;
    const r = stack(T, cx, yb, [
      { plinth: 8, wash, bays: o.ground },
      { jet: o.jet ?? 9, wash, bays: o.upper }], { wash });
    const x0 = r.tx0 - 12, x1 = r.tx1 + 12, yE = r.top + 1, rise = o.rise ?? 56;
    roofEave(T, x0, x1, yE, yE - rise, { kind, cast: 7, hip: 22 });
    for (const [dx, lit] of o.dormers || []) dormer(T, cx + dx, yE - 6, 26, { kind, lit, wash, hF: 30 });
    for (const c of o.chim || []) chimney(T, cx + c.dx, yE - rise + 8, c.h ?? 44, { w: c.w ?? 17, pots: c.pots ?? 2 });
    if (o.awn) awning(T, r.bx0 + 4, r.bx1 - 4, yb - 112, yb - 93, { A: o.awn[0], B: o.awn[1] });
    o.deco && o.deco(T, r, yb, cx, wash);
  }); }

// 4. the baker's: bay window of loaves, red-and-cream awning, a hanging loaf sign, a big bake-house chimney
export function bakery() {
  return shopEave({ W: 280, ground: [sh({ w: 76, ww: 68, goods: 'loaves' }), dr({ glow: true }), w_({ w: 44, shut: 'open', box: true, lit: true })], upper: [w_({ lit: true, box: true }), bl(1), w_({ lit: false }), w_({ lit: true })], roof: 'clay', awn: [[Cp, 2.7], [Hl, 5.2]],
    dormers: [[-38, true]], chim: [{ dx: 38, h: 52, w: 20, pots: 3 }], deco: (T, r, yb) => sign(T, r.bx1 - 1, yb, 1, 'loaf', [Wd, 1.9], { L: 30 }) }); }

// 5. the weaver's: a window of cloth bolts, a loft hoist for the wool, a pantile roof
export function weaver() {
  return shopEave({ W: 270, wash: WASH.rose, ground: [w_({ w: 44, shut: 'open', shR: Gl, shB: 1.8, lit: true }), sh({ w: 70, ww: 62, goods: 'cloth' }), dr({})], upper: [w_({ lit: true, shR: Gl, shB: 1.8, shut: 'open' }), bl(-1), w_({ lit: true }), w_({ lit: false, shut: 'open', shR: Gl, shB: 1.8 })], roof: 'pan', jet: 10,
    chim: [{ dx: -50, h: 40 }], dormers: [[24, false]], deco: (T, r, yb) => { sign(T, r.bx0 + 1, yb, -1, 'shears', [Wd, 1.9], { L: 30 }); } }); }

// 6. the chandler's: a narrow gable front, a window of candles, a candle sign; stone ground storey
export function chandler() {
  return mk(200, 330, (T, W, H) => { const yb = H - 1, cx = W >> 1, wash = WASH.umber;
    const r = stack(T, cx, yb, [
      { h: 92, stone: 'ashlar', bays: [{ k: 'shop', w: 84, ww: 58, goods: 'candles', shut: 'open', shR: Cp, shB: 1.7 }, { k: 'door', w: 56 }] },
      { jet: 10, wash, bays: [w_({ lit: true, box: true }), bl(1), w_({ lit: true })] }], { wash, bayW: 44 });
    const hw = Math.round((r.tx1 - r.tx0) / 2); gableTri(T, cx, r.top, hw, 54, { kind: 'clay', ov: 10, wash, chim: { x: cx - 30, h: 74, w: 16 } });
    sign(T, r.bx0 + 2, yb, -1, 'candle', [Cp, 1.6], { L: 30 }); lantern(T, r.bx1 - 1, yb - 98, 1); }); }

// 7. the apothecary's: an ashlar ground storey with a round-headed shop window of bottles, a mortar sign, a slate roof with two dormers
export function apothecary() {
  return shopEave({ W: 270, wash: WASH.lime, ground: [{ k: 'shop', w: 66, ww: 58, goods: 'bottles' }, dr({ glow: true }), w_({ w: 44, lit: false, shut: 'open', shR: Gl, shB: 1.8 })], upper: [w_({ lit: true, shR: Gl, shut: 'open', shB: 1.8 }), bl(0, 2), w_({ lit: false }), w_({ lit: true })], roof: 'slate', jet: 8, rise: 58,
    dormers: [[-30, true], [34, false]], chim: [{ dx: 0, h: 42, w: 18 }], deco: (T, r, yb) => sign(T, r.bx1 - 1, yb, 1, 'mortar', [Gl, 1.5], { L: 30 }) }); }

// 8. the butcher's: open shop with hanging hams under a striped awning, a pig sign, a tiled gable
export function butcher() {
  return mk(220, 300, (T, W, H) => { const yb = H - 1, cx = W >> 1, wash = WASH.cream;
    const r = stack(T, cx, yb, [
      { plinth: 8, wash, bays: [sh({ w: 80, ww: 72, goods: 'hams' }), dr({}), w_({ w: 40, lit: true, shut: 'open', shR: Gr })] },
      { jet: 9, wash, bays: [w_({ lit: true }), bl(-1), w_({ lit: false, shut: 'open', shR: Gr }), ] }], { wash });
    const hw = Math.round((r.tx1 - r.tx0) / 2); gableTri(T, cx, r.top, hw, 50, { kind: 'pan', ov: 10, wash });
    awning(T, r.bx0 + 4, r.bx0 + 4 + 84, yb - 112, yb - 93, { A: [Cp, 2.4], B: [Hl, 5.4] }); chimney(T, cx + 20, r.top - 16, 42, { flash: false, pots: 1, w: 15 });
    sign(T, r.bx1, yb, 1, 'pig', [Gr, 1.8], { L: 28 }); }); }

// 9. the tailor's: dusk-lilac plaster, a window of spools and thread, a pair of shears on the sign, slate eaves and two chimneys
export function tailor() {
  return shopEave({ W: 280, wash: WASH.dusk, ground: [w_({ w: 44, lit: true, shut: 'open', shR: Cp, shB: 1.7 }), dr({}), sh({ w: 70, ww: 62, goods: 'spools' })], upper: [w_({ lit: true, box: true }), w_({ lit: false }), bl(1), w_({ lit: true, shut: 'open', shR: Cp, shB: 1.7 })], roof: 'slate', jet: 9, rise: 52,
    chim: [{ dx: -40, h: 38, w: 16 }, { dx: 50, h: 44, w: 16, pots: 1 }], dormers: [[4, true]], deco: (T, r, yb) => sign(T, r.bx0 + 1, yb, -1, 'shears', [Gr, 1.8], { L: 30 }) }); }

export const A = [
  { k: 'house_model', title: 'Two-storey timber-frame house: jetty, door, lit windows, clay-tile gable', paint: modelHouse },
  { k: 'cottage_thatch', title: 'Rubble cottage with a thatched roof and a gable chimney breast', paint: thatchCottage },
  { k: 'house_merchant', title: "Merchant's tall house: three storeys, two jetties, whitewash, loft hoist", paint: merchantHouse },
  { k: 'shop_baker', title: "Baker's shopfront: bay of loaves, striped awning, loaf sign, bakehouse chimney", paint: bakery },
  { k: 'shop_weaver', title: "Weaver's shopfront: window of cloth bolts, shears sign, pantile roof", paint: weaver },
  { k: 'shop_chandler', title: "Chandler's: ashlar shop of candles, candle sign, jettied gable", paint: chandler },
  { k: 'shop_apothecary', title: "Apothecary: bottle window, mortar sign, slate roof with dormers", paint: apothecary },
  { k: 'shop_butcher', title: "Butcher's: hams under a striped awning, pig sign, pantile gable", paint: butcher },
  { k: 'shop_tailor', title: "Tailor's: lilac limewash, spool window, shears sign, two chimneys", paint: tailor },
];

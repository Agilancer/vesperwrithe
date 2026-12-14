// Bellmourn bgobj, batch B: the inn, the forge house, the coach house, the cooper's shed, the guildhall arcade, the town hall,
// the cathedral porch and the chapel gable.
import * as K from './_bgobj_kit.mjs';
import { stack } from './_bgobj_house.mjs';
import * as P from './_bgobj_parts.mjs';
const { mk, at, hash, WASH, gableTri, roofEave, chimney, dormer, hangSign, awning, lantern, EMB, beamH, beamV, brace, shadow, rampOf, plaster, slab, ashlar, rubble, win, hood, hoist, Wd, Ir, Hl, Gr, Gl, Cp, St, Ea, Dp, Fl, Bz, Wx, Wt, Cd, Mo } = K;
const w_ = (o = {}) => ({ k: 'win', ...o }), bl = (brace = 0, studs = 1, w) => ({ k: 'blank', brace, studs, ...(w ? { w } : {}) }), dr = (o = {}) => ({ k: 'door', w: 42, ...o });
const sign = (T, x, yb, dir, emb, field, o = {}) => { const h = o.h ?? 22, w = o.w ?? 28, y = yb - 91 - h - 6; return hangSign(T, x, y, o.L ?? 34, w, h, dir, (T2, cx, cy) => EMB[emb](T2, cx, cy), { field }); };
// warm light on dark stone near a fire: replaces deep tones by the hall ramp in bands
const glow = (T, cx, cy, rx, ry, up = 3) => T.map(cx - rx, cy - ry, cx + rx + 1, cy + ry + 1, (c, x, y) => { const d = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); if (d >= 1) return c; const R = rampOf(c); if (R !== Dp && R !== St) return c; const k = Math.floor((1 - d) * up + 0.2); return k <= 0 ? c : at(Hl, 0.6 + k * 1.15); });

// the Tolling Bell: a long front of five bays, double door under a porch hood with the bell hung in it, lit leaded windows, a slate roof with dormers
export function inn() {
  return mk(400, 350, (T, W, H) => { const yb = H - 1, cx = W >> 1, wash = WASH.cream, wd = { w: 46, ww: 32, wh: 36, shut: 'open', lit: true };
    const r = stack(T, cx, yb, [
      { plinth: 8, bays: [w_({ ...wd, box: true }), w_({ ...wd }), dr({ w: 66, glow: true }), w_({ ...wd }), w_({ ...wd, box: true })] },
      { jet: 9, bays: [w_({ lit: true }), w_({ lit: false }), w_({ lit: true }), w_({ lit: true }), w_({ lit: false })] }], { wash });
    const x0 = r.tx0 - 12, x1 = r.tx1 + 12, yE = r.top + 1, rise = 64;
    roofEave(T, x0, x1, yE, yE - rise, { kind: 'slate', cast: 7 });
    for (const [dx, lit] of [[-118, true], [-50, false], [50, true], [118, true]]) dormer(T, cx + dx, yE - 6, 28, { kind: 'slate', lit, wash, hF: 32 });
    chimney(T, cx - 84, yE - rise + 8, 48, { w: 20, pots: 3 }); chimney(T, cx + 84, yE - rise + 8, 52, { w: 20, pots: 3 });
    const [d0, d1] = r.doors[0], dcx = (d0 + d1) >> 1;
    hood(T, dcx, yb - 88, 44, 22, { kind: 'slate', ov: 6, vt: 5 }); P.bell(T, dcx, yb - 106, 14);
    lantern(T, d0 - 8, yb - 100, -1); lantern(T, d1 + 8, yb - 100, 1);
    sign(T, r.bx1, yb, 1, 'bell', [Cp, 1.5], { w: 34, h: 26, L: 36 }); }); }

// the forge house: a stone front with a smith's door and window, a wide open forge bay under an oak lintel (hearth, hood, anvil on its stump, tool rail),
// the forge's rubble stack up the gable end, a quench trough in the yard
export function forgeHouse() {
  return mk(400, 320, (T, W, H) => { const yb = H - 1, cx = 190;
    const r = stack(T, cx, yb, [{ h: 98, stone: 'ashlar', sb3: 3.0, bays: [{ k: 'door', w: 58 }, w_({ w: 50, ww: 22, wh: 28, lit: true, box: true }), { k: 'blank', w: 150, studs: 0 }] }]);
    const f = r.floors[0], bx = f.x0 + 108, ox0 = bx + 8, ox1 = bx + 106, oh = 78, top = r.top;
    // the open bay
    for (let y = yb - oh; y < yb; y++) for (let x = ox0; x < ox1; x++) T.px(x, y, at(Dp, 0.7 + (y - yb + oh) / oh * 0.9 + (x < ox0 + 3 ? -0.4 : 0)));
    for (let x = ox0; x < ox1; x++) { T.px(x, yb - 3, at(St, 1.8)); T.px(x, yb - 2, at(Dp, 1.4)); T.px(x, yb - 1, at(Dp, 1.4)); }
    // hearth on the right: a stone block with the firebed, a hood narrowing to the stack
    const hx0 = ox1 - 64, hx1 = ox1 - 6; slab(T, hx0, yb - 36, hx1, yb, 2.8, St); for (let y = yb - 36; y < yb; y += 8) for (let x = hx0; x < hx1; x++) if ((x + y) % 2 === 0 && y > yb - 36) T.px(x, y, at(St, 1.8));
    T.poly([[hx0 - 6, yb - 66], [hx1 + 2, yb - 66], [hx1 - 12, yb - oh], [hx0 + 12, yb - oh]], (x, y) => at(Ir, 1.4 + (x > hx1 - 18 ? 0.6 : 0) + (y < yb - 72 ? -0.4 : 0))); for (let x = hx0 - 6; x < hx1 + 2; x++) { T.px(x, yb - 66, at(Ir, 3.2)); T.px(x, yb - 65, at(Ir, 1.4)); }
    for (let y = yb - 64; y < yb - 36; y++) for (let x = hx0 + 2; x < hx1 - 2; x++) T.px(x, y, at(Dp, 0.4));
    glow(T, (hx0 + hx1) >> 1, yb - 40, 38, 26, 2);
    // coals and flame tongues
    for (let x = hx0 + 6; x < hx1 - 6; x++) { const j = Math.floor(hash(x >> 1, 3, 4) * 3); T.px(x, yb - 37, at(Fl, 1.5 + (hash(x >> 2, 8, 2) < 0.5 ? 0.8 : 0))); T.px(x, yb - 38, at(Fl, 2.2)); for (let k = 0; k < 3 - j; k++) T.px(x, yb - 39 - k, at(Fl, 2.6 + k * 0.5)); }
    for (let t = 0; t < 4; t++) { const fx = hx0 + 10 + t * 11, fh = 10 + (t % 2) * 5; for (let j = 0; j < fh; j++) { const hw = Math.max(0, Math.round((1 - j / fh) * 3.2)); for (let i = -hw; i <= hw; i++) T.px(fx + i, yb - 40 - j, at(Fl, j < 3 ? 2.4 : j < fh * 0.6 ? 3.4 : 4.2)); } }
    // anvil on its stump
    const ax = ox0 + 36; for (let y = yb - 22; y < yb; y++) for (let x = ax - 10; x < ax + 10; x++) T.px(x, y, at(Wd, 2.5 + (x > ax + 3 ? 0.8 : x < ax - 7 ? -0.7 : 0) + (y === yb - 22 ? 1 : 0)));
    T.poly([[ax - 24, yb - 32], [ax - 14, yb - 38], [ax + 16, yb - 38], [ax + 16, yb - 33], [ax + 8, yb - 32], [ax + 6, yb - 28], [ax + 6, yb - 24], [ax + 12, yb - 22], [ax - 12, yb - 22], [ax - 6, yb - 24], [ax - 6, yb - 28], [ax - 8, yb - 32]], (x, y) => at(Ir, 3.2 + (y <= yb - 37 ? 1.6 : y >= yb - 25 ? -1 : 0) + (x > ax + 8 ? 0.6 : 0)));
    glow(T, ax, yb - 24, 30, 24, 1);
    // tool rail on the back wall
    beamH(T, ox0 + 6, yb - 58, ox0 + 66, 3, 2.2); for (let k = 0; k < 4; k++) { const tx = ox0 + 12 + k * 14; for (let j = 0; j < 12 + (k % 2) * 4; j++) { T.px(tx, yb - 55 + j, at(Ir, 3.4)); T.px(tx + (k % 2 ? 1 : 0) * (j > 8 ? 1 : 0) + 1, yb - 55 + j, at(Ir, 2)); } for (let i = 0; i < 5; i++) T.px(tx - 1 + i, yb - 55 + 12 + (k % 2) * 4, at(Ir, 3.6)); }
    // oak posts and the lintel that carries the wall above
    beamV(T, ox0 - 10, yb - oh - 14, 10, yb, 2.4); beamV(T, ox1, yb - oh - 14, 10, yb, 2.5); beamH(T, bx - 2, yb - oh - 14, bx + 156, 14, 2.4);
    shadow(T, ox0, yb - oh, ox1, yb - oh + 4, 1);
    // the stack: a rubble breast on the right of the front, a shoulder, then the shaft through the roof
    const sx1 = f.x1 - 6, sx0 = sx1 - 24; rubble(T, sx0, top - 4, sx1, yb, 2.9, { seed: 11 }); for (let y = top - 4; y < yb; y++) { T.px(sx1 - 1, y, at(St, 4.4)); T.px(sx0, y, at(St, 1.6)); } for (let x = sx0 - 2; x < sx1 + 2; x++) { T.px(x, top - 6, at(St, 5)); T.px(x, top - 5, at(St, 4)); T.px(x, top - 4, at(St, 1.6)); }
    gableTri(T, f.x0 + (f.x1 - f.x0) / 2 | 0, top, Math.round((f.x1 - f.x0) / 2), 58, { stone: true, kind: 'slate', ov: 10, truss: false, chim: { x: sx0 + 2, w: 20, h: 130, R: St, b: 2.9, pots: 2 } });
    // quench trough in the yard
    P.trough(T, f.x0 - 66, f.x0 - 12, yb, 22);
    for (let x = f.x0 - 60; x < f.x0 - 18; x++) T.px(x, yb - 19, at(Cd, 3)); }); }

// the coach house: a wide round-headed cart arch, a stable door and two small windows in a stone ground storey; a boarded loft with two loft doors, a slate roof with a louvred cupola
export function coachHouse() {
  return mk(340, 300, (T, W, H) => { const yb = H - 1, cx = W >> 1;
    const r = stack(T, cx, yb, [
      { h: 96, stone: 'ashlar', sb3: 3.4, bays: [{ k: 'door', w: 100, arch: 'round', oh: 76, m: 10 }, w_({ w: 44, ww: 20, wh: 24, sill: 46, lit: true }), { k: 'door', w: 54, m: 7 }] },
      { jet: 0, h: 84, boards: true, bays: [{ k: 'loft', w: 56 }, { k: 'blank', studs: 0 }, w_({ lit: true }), { k: 'loft', w: 56 }] }]);
    const x0 = r.tx0 - 12, x1 = r.tx1 + 12, yE = r.top + 1, rise = 50;
    roofEave(T, x0, x1, yE, yE - rise, { kind: 'slate', cast: 6, hip: 20 });
    // louvred cupola
    const px = cx; for (let y = yE - rise - 22; y < yE - rise + 2; y++) for (let x = px - 13; x < px + 13; x++) T.px(x, y, at(Wd, 1.8 + ((y - yE) % 4 === 0 ? -0.8 : 0) + (x > px + 8 ? 0.8 : x < px - 9 ? -0.5 : 0)));
    beamV(T, px - 14, yE - rise - 22, 3, yE - rise + 2, 2.4); beamV(T, px + 11, yE - rise - 22, 3, yE - rise + 2, 2.5);
    P.spire(T, px, yE - rise - 22, 17, 20, 'slate'); }); }

// the cooper's shed: a lean-to on posts with barrels standing in a row, casks racked above, hoops and staves on pegs, a yard fence and a barrel sign
export function cooperShed() {
  return mk(340, 190, (T, W, H) => { const yb = H - 1, sx0 = 40, sx1 = 232, top = yb - 100;
    // back wall of boards, in shade
    K.plaster(T, sx0, top, sx1, yb, WASH.cream, {}); P.boards(T, sx0, top, sx1, yb, 2.2); shadow(T, sx0, top, sx1, yb, 1.2);
    for (let x = sx0; x < sx1; x += 48) beamV(T, x, top, 4, yb, 1.8);
    // racks: two shelf beams
    for (const [yy, th] of [[yb - 44, 5], [yb - 76, 5]]) { beamH(T, sx0 + 8, yy, sx1 - 8, th, 2.3); }
    for (const x of [sx0 + 8, sx0 + 96, sx1 - 14]) { beamV(T, x, yb - 76, 6, yb, 2.2); }
    // lower row: standing barrels
    for (let i = 0; i < 6; i++) P.barrel(T, sx0 + 34 + i * 29, yb, 36 + (i % 3 === 1 ? 2 : 0), 26);
    // middle: casks on their sides
    for (let i = 0; i < 4; i++) P.cask(T, sx0 + 16 + i * 44, yb - 44, 38, 26);
    // upper: a bundle of staves and hoops on pegs
    for (let k = 0; k < 5; k++) { const x = sx0 + 20 + k * 10; for (let y = yb - 74 - 24; y < yb - 76; y++) { T.px(x, y, at(Wd, 3.6 - (k % 2) * 0.6)); T.px(x + 1, y, at(Wd, 2.4)); T.px(x + 2, y, at(Wd, 1.6)); } }
    for (let k = 0; k < 3; k++) { const hx = sx0 + 100 + k * 36; for (let a = 0; a < 40; a++) { const an = a / 40 * Math.PI * 2; for (const rr of [13, 12]) T.px(Math.round(hx + Math.cos(an) * rr), Math.round(yb - 92 + Math.sin(an) * rr * 0.0 + Math.sin(an) * rr), at(Ir, rr === 13 ? 3.8 : 2.4)); } for (let j = -14; j <= -12; j++) T.px(hx, yb - 92 + j, at(Wd, 2)); }
    // posts, plate, low shingled roof
    for (const x of [sx0 - 4, sx1 - 4]) beamV(T, x, top - 4, 9, yb, 2.4); beamH(T, sx0 - 8, top - 8, sx1 + 8, 9, 2.3);
    roofEave(T, sx0 - 12, sx1 + 12, top - 8, top - 8 - 34, { kind: 'shingle', cast: 5, hip: 18 });
    // the yard: palings and a gatepost with a ball
    for (let x = sx1 + 14; x < W - 14; x += 6) { const h = 52 + (x % 12 === 0 ? 0 : 0); for (let y = yb - h; y < yb; y++) { T.px(x, y, at(Wd, 2.6)); T.px(x + 1, y, at(Wd, 3.4)); T.px(x + 2, y, at(Wd, 1.8)); } T.px(x, yb - h - 1, at(Wd, 2.6)); T.px(x + 1, yb - h - 1, at(Wd, 3.4)); T.px(x + 1, yb - h - 2, at(Wd, 3.4)); }
    beamH(T, sx1 + 12, yb - 44, W - 10, 5, 2.3); beamH(T, sx1 + 12, yb - 20, W - 10, 5, 2.3);
    beamV(T, W - 22, yb - 64, 9, yb, 2.4); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 10) T.px(W - 18 + i, yb - 68 + j, at(Wd, 3.2 + (i > 0 ? 0.8 : -0.6) + (j < 0 ? 0.4 : 0)));
    // sign on the left post
    hangSign(T, sx0 - 4, yb - 91 - 22 - 6, 30, 28, 22, -1, (T2, cx2, cy2) => EMB.barrel(T2, cx2, cy2), { field: [Gl, 1.5] }); }); }

// the guildhall: an arcade of round arches on stout piers under a jettied hall of mullioned windows, a slate roof, a belfry turret with its bell
export function guildArcade() {
  return mk(360, 330, (T, W, H) => { const yb = H - 1, cx = W >> 1;
    const r = stack(T, cx, yb, [
      { h: 100, stone: 'ashlar', sb3: 3.5, bays: [0, 1, 2, 3].map((i) => ({ k: 'door', w: 72, arch: 'round', oh: 84, m: 8, glow: i % 2 === 0 })) },
      { jet: 8, h: 86, bays: [0, 1, 2, 3].map((i) => w_({ ww: 48, wh: 36, cols: 3, lit: i !== 2 })) }]);
    const x0 = r.tx0 - 12, x1 = r.tx1 + 12, yE = r.top + 1, rise = 56;
    roofEave(T, x0, x1, yE, yE - rise, { kind: 'slate', cast: 7 });
    // belfry turret on the ridge: four posts, an open bay with the bell, a pyramid cap
    const bx = cx, by = yE - rise + 3; for (let y = by - 38; y < by; y++) for (let x = bx - 15; x < bx + 15; x++) T.px(x, y, at(Dp, 1 + (y - by + 38) / 38));
    P.bell(T, bx, by - 34, 20); beamV(T, bx - 17, by - 42, 5, by, 2.4); beamV(T, bx + 13, by - 42, 5, by, 2.5); beamH(T, bx - 18, by - 44, bx + 19, 5, 2.4); beamH(T, bx - 17, by - 6, bx + 18, 4, 2.3);
    P.spire(T, bx, by - 44, 22, 30, 'slate');
    for (const dx of [-90, 90]) chimney(T, cx + dx, yE - rise + 8, 40, { w: 18, pots: 2 }); }); }

// the town hall: a stone front of two storeys with arched windows, a central doorway under a clock tower with a belfry, a slate spire and a vane
export function townHall() {
  return mk(420, 350, (T, W, H) => { const yb = H - 1, cx = W >> 1, aw = { w: 54, ww: 24, wh: 40, arch: 'round', sill: 36, lit: true };
    const r = stack(T, cx, yb, [
      { h: 94, stone: 'ashlar', sb3: 3.7, bays: [w_({ ...aw, lit: false }), w_({ ...aw }), { k: 'door', w: 80, arch: 'round', oh: 72, m: 12, glow: true }, w_({ ...aw }), w_({ ...aw, lit: false })] },
      { h: 82, stone: 'ashlar', sb3: 3.5, bays: [w_({ ...aw }), w_({ ...aw, lit: false }), w_({ ...aw, w: 80, ww: 26, wh: 44 }), w_({ ...aw, lit: false }), w_({ ...aw })] }]);
    const x0 = r.tx0 - 10, x1 = r.tx1 + 10, yE = r.top + 1, rise = 46;
    roofEave(T, x0, x1, yE, yE - rise, { kind: 'slate', cast: 6 });
    for (const dx of [-140, 140]) chimney(T, cx + dx, yE - rise + 8, 38, { w: 18, pots: 2 });
    // tower in front of the roof, flush with the facade
    const tw = 78, tx0 = cx - tw / 2, tb = yE + 2, th = 92; ashlar(T, tx0, tb - th, tx0 + tw, tb, 3.7, { seed: 9, bh: 9, bw: 18 });
    for (let y = tb - th; y < tb; y++) { T.px(tx0, y, at(St, 2)); T.px(tx0 + tw - 1, y, at(St, 5)); T.px(tx0 + tw - 2, y, at(St, 4.6)); }
    for (let k = 0; k * 14 < th; k++) { const y0 = tb - th + k * 14; slab(T, tx0 - (k % 2 ? 0 : 3), y0, tx0 + 4 + (k % 2 ? 0 : 3), y0 + 14, 3.8, St); slab(T, tx0 + tw - 4 - (k % 2 ? 0 : 3), y0, tx0 + tw + (k % 2 ? 0 : 3), y0 + 14, 4, St); }
    P.clockFace(T, cx, tb - 34, 19);
    win(T, cx, tb - th + 12, 24, 30, { arch: 'round', lit: false, cols: 1, trans: 0, head: 'stone', sill: true, f: 2 }); for (let y = tb - th + 16; y < tb - th + 40; y += 3) for (let x = cx - 10; x < cx + 10; x++) T.px(x, y, at(Dp, 0.8));
    for (let x = tx0 - 4; x < tx0 + tw + 4; x++) { T.px(x, tb - th - 4, at(St, 5.3)); T.px(x, tb - th - 3, at(St, 4.2)); T.px(x, tb - th - 2, at(St, 3.6)); T.px(x, tb - th - 1, at(St, 1.8)); }
    P.spire(T, cx, tb - th - 4, tw / 2 + 4, 50, 'slate'); }); }

// the cathedral's west porch: a gabled porch with a three-order pointed portal, saints in niches, buttresses, a rose window over, a broad step
export function cathedralPorch() {
  return mk(330, 356, (T, W, H) => { const yb = H - 1, cx = W >> 1;
    // the west front wall behind, with lancets and corner buttresses
    ashlar(T, 14, yb - 296, W - 14, yb, 3.5, { seed: 3, bh: 10, bw: 24 }); for (let y = yb - 296; y < yb; y++) { T.px(14, y, at(St, 2)); T.px(W - 15, y, at(St, 5)); }
    for (let x = 10; x < W - 10; x++) { T.px(x, yb - 300, at(St, 5.3)); T.px(x, yb - 299, at(St, 4.4)); T.px(x, yb - 298, at(St, 3.4)); T.px(x, yb - 297, at(St, 1.6)); }
    for (let k = 0; k < 22; k++) { const mx = 14 + k * 14; if (mx > W - 24) break; for (let y = yb - 312; y < yb - 300; y++) for (let x = mx; x < mx + 8; x++) T.px(x, y, at(St, 3.6 + (x === mx + 7 ? 1 : x === mx ? -1 : 0) + (y === yb - 312 ? 1 : 0))); }
    P.buttress(T, 6, yb, 18, 250, { steps: 4 }); P.buttress(T, W - 24, yb, 18, 250, { steps: 4 });
    // the porch
    const pw = 100, pb = yb - 150, rise = 58; ashlar(T, cx - pw, pb, cx + pw, yb, 3.6, { seed: 8, bh: 10, bw: 22 });
    for (let y = pb; y < yb; y++) { T.px(cx - pw, y, at(St, 1.6)); T.px(cx + pw - 1, y, at(St, 5)); }
    gableTri(T, cx, pb, pw, rise, { stone: true, kind: 'slate', ov: 6, vt: 7, truss: false, finial: false });
    // cross on the apex
    for (let j = 0; j < 14; j++) T.px(cx, pb - rise - 8 - j, at(St, 4.6)); for (let i = -3; i <= 3; i++) T.px(cx + i, pb - rise - 17, at(St, 4.6)); for (let j = 0; j < 14; j++) T.px(cx + 1, pb - rise - 8 - j, at(St, 2.6));
    // the portal
    const ps = P.pointedPortal(T, cx, yb, 27, 54, { n: 3, t: 7, glow: true }); K.stoop(T, cx - 56, cx + 56, yb, 7);
    // niches with saints either side
    for (const sx of [-80, 80]) P.niche(T, cx + sx, yb - 112, 22, 58);
    for (const sx of [-1, 1]) P.buttress(T, sx < 0 ? cx - pw - 9 : cx + pw - 9, yb, 18, 140, { steps: 3 });
    // lancets on the wall and a rose above the porch
    for (const sx of [-125, 125]) { win(T, cx + sx, yb - 214, 16, 56, { arch: 'pointed', lit: sx > 0, cols: 1, trans: 20, f: 2, seed: 4, sill: true }); }
    P.rose(T, cx, yb - 250, 26, { spokes: 10 }); for (const sx of [-70, 70]) win(T, cx + sx, yb - 262, 14, 44, { arch: 'pointed', cols: 1, trans: 18, f: 2, lit: false }); }); }

// the chapel gable end: a little stone chapel front with a pointed door, two lancets, a round window, buttresses and a bellcote with its bell
export function chapelGable() {
  return mk(200, 320, (T, W, H) => { const yb = H - 1, cx = W >> 1, wh = 124, hw = 78;
    ashlar(T, cx - hw, yb - wh, cx + hw, yb, 3.5, { seed: 6, bh: 10, bw: 22 }); for (let y = yb - wh; y < yb; y++) { T.px(cx - hw, y, at(St, 1.6)); T.px(cx + hw - 1, y, at(St, 5)); }
    gableTri(T, cx, yb - wh, hw, 72, { stone: true, kind: 'slate', ov: 8, vt: 6, truss: false, finial: false });
    P.buttress(T, cx - hw - 6, yb, 16, 104, { steps: 3 }); P.buttress(T, cx + hw - 10, yb, 16, 104, { steps: 3 });
    P.pointedPortal(T, cx, yb, 20, 40, { n: 2, t: 6, glow: true }); K.stoop(T, cx - 36, cx + 36, yb, 6);
    for (const sx of [-50, 50]) win(T, cx + sx, yb - 100, 15, 48, { arch: 'pointed', cols: 1, trans: 18, f: 2, lit: sx > 0, sill: true });
    P.rose(T, cx, yb - wh - 16, 14, { lit: true, spokes: 8 });
    // bellcote on the apex: a stone pier with a pointed opening holding the bell, a cap and a cross
    const by = yb - wh - 72 + 6; ashlar(T, cx - 14, by - 40, cx + 14, by + 4, 3.6, { seed: 2, bh: 8, bw: 14 });
    for (let y = by - 40; y < by + 4; y++) { T.px(cx - 14, y, at(St, 2)); T.px(cx + 13, y, at(St, 5)); }
    for (let y = by - 36; y < by + 2; y++) for (let x = cx - 8; x < cx + 8; x++) { if (K.inShape(x, y, cx - 8, by - 36, 16, 38, 'pointed')) T.px(x, y, at(Dp, 0.8)); }
    P.bell(T, cx, by - 30, 15); P.spire(T, cx, by - 40, 18, 22, 'slate', { vane: false });
    for (let j = 0; j < 12; j++) T.px(cx, by - 62 - j, at(St, 4.6)); for (let i = -3; i <= 3; i++) T.px(cx + i, by - 70, at(St, 4.6)); }); }

export const B = [
  { k: 'inn_tolling_bell', title: 'The Tolling Bell inn: five bays, double door under a porch hood with the bell hung in it, lit windows, dormers', paint: inn },
  { k: 'forge_house', title: "Homunculus's forge house: open forge bay, hearth, anvil on a stump, rubble stack, quench trough", paint: forgeHouse },
  { k: 'coach_house', title: 'Coach house: round cart arch, stable door, boarded loft with loft doors, louvred cupola', paint: coachHouse },
  { k: 'cooper_shed', title: "Cooper's shed: barrels in a row, casks racked, hoops on pegs, yard palings, barrel sign", paint: cooperShed },
  { k: 'guild_arcade', title: 'Guildhall: arcade of round arches under a jettied hall, belfry turret with its bell', paint: guildArcade },
  { k: 'town_hall_clock', title: 'Town hall: arched stone front, clock tower with belfry and slate spire', paint: townHall },
  { k: 'cathedral_porch', title: "Cathedral west porch: three-order pointed portal, saints in niches, rose window, buttresses", paint: cathedralPorch },
  { k: 'chapel_gable', title: 'Chapel gable end: pointed door, lancets, round window, bellcote with a bell', paint: chapelGable },
];

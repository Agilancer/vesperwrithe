// Bellmourn bgobj, batch C: the gatehouse, the town wall, the market cross, the well house, the pump, two market stalls, the granary.
import * as K from './_bgobj_kit.mjs';
import { stack } from './_bgobj_house.mjs';
import * as P from './_bgobj_parts.mjs';
const { mk, at, hash, WASH, gableTri, roofEave, beamH, beamV, brace, shadow, rampOf, plaster, slab, ashlar, awning, lantern, Wd, Ir, Hl, Gr, Gl, Cp, St, Ea, Dp, Fl, Bz, Wx, Cd } = K;
const crenels = (T, x0, x1, y, mh = 14, mw = 12, gap = 8) => { for (let x = x0; x < x1 - 2; x += mw + gap) { const w = Math.min(mw, x1 - x); for (let j = 0; j < mh; j++) for (let i = 0; i < w; i++) T.px(x + i, y - mh + j, at(St, 3.6 + (i === w - 1 ? 1.1 : i === 0 ? -1 : 0) + (j === 0 ? 1.4 : 0))); } };

// the east gatehouse: two crenellated towers with arrow slits, a round passage 76 wide and 108 tall, a raised portcullis, a wall walk over the arch
export function gatehouse() {
  return mk(400, 290, (T, W, H) => { const yb = H - 1, cx = W >> 1, tw = 96;
    ashlar(T, 8 + tw, yb - 150, W - 8 - tw, yb, 3.4, { seed: 4, bh: 11, bw: 24 });
    for (let x = 8 + tw; x < W - 8 - tw; x++) { T.px(x, yb - 150, at(St, 5.4)); T.px(x, yb - 149, at(St, 4.4)); T.px(x, yb - 148, at(St, 1.8)); }
    crenels(T, 8 + tw, W - 8 - tw, yb - 150, 16, 12, 8);
    for (const tx of [8, W - 8 - tw]) { ashlar(T, tx, yb - 220, tx + tw, yb, 3.6, { seed: tx, bh: 11, bw: 24 }); for (let y = yb - 220; y < yb; y++) { T.px(tx, y, at(St, 2)); T.px(tx + tw - 1, y, at(St, 5.2)); T.px(tx + tw - 2, y, at(St, 4.6)); }
      for (let x = tx - 4; x < tx + tw + 4; x++) { T.px(x, yb - 218, at(St, 5.3)); T.px(x, yb - 217, at(St, 4.2)); for (let j = -216; j < -208; j++) if ((x - tx) % 8 < 5 && j > -214) T.px(x, yb + j, at(St, 2.4 - (j > -211 ? 0.6 : 0) + ((x - tx) % 8 === 4 ? 0.6 : 0))); }
      crenels(T, tx - 4, tx + tw + 4, yb - 218, 16, 14, 8);
      for (const yy of [yb - 170, yb - 96]) for (const sx of [tx + 30, tx + tw - 34]) for (let j = 0; j < 22; j++) for (let i = 0; i < 4; i++) T.px(sx + i, yy + j, at(Dp, 0.6 + (i === 0 ? -0.4 : 0)));
      win(T, tx + tw / 2 | 0, yb - 140, 16, 26, { lit: tx < cx, arch: 'round', cols: 1, trans: 0, f: 2, head: 'stone' }); }
    P.buttress(T, 0, yb, 10, 40, { steps: 1 });
    // passage
    K.stoneDoor(T, cx - 38, cx + 38, yb, { arch: 'round', oh: 108 });
    // portcullis raised in its slot: bars with pointed feet
    for (let x = cx - 34; x < cx + 34; x += 7) for (let y = yb - 108 + 6; y < yb - 108 + 34; y++) { T.px(x, y, at(Ir, 3.4)); T.px(x + 1, y, at(Ir, 2)); } for (let y = yb - 108 + 14; y < yb - 108 + 34; y += 10) for (let x = cx - 36; x < cx + 36; x++) T.px(x, y, at(Ir, 2.6));
    for (let x = cx - 34; x < cx + 34; x += 7) { T.px(x, yb - 108 + 34, at(Ir, 4)); T.px(x, yb - 108 + 35, at(Ir, 3)); }
    lantern(T, cx - 52, yb - 100, -1); lantern(T, cx + 52, yb - 100, 1); K.stoop(T, cx - 56, cx + 56, yb, 6); }); }

// a stretch of the town wall: ashlar in 10 px courses with a stair up to the wall walk and merlons, arrow loops, a bracket lantern
export function wallWalk() {
  return mk(320, 170, (T, W, H) => { const yb = H - 1, wt = yb - 120;
    ashlar(T, 0, wt, W - 70, yb, 3.3, { seed: 12, bh: 10, bw: 26, R: St });
    for (let y = wt; y < yb; y++) T.px(W - 71, y, at(St, 4.8));
    for (let x = 0; x < W - 70; x++) { T.px(x, wt, at(St, 5.5)); T.px(x, wt + 1, at(St, 4.4)); T.px(x, wt + 2, at(St, 1.8)); }
    crenels(T, 0, W - 70, wt, 16, 14, 10);
    for (const sx of [50, 160]) for (let j = 0; j < 26; j++) for (let i = 0; i < 4; i++) T.px(sx + i, yb - 84 + j, at(Dp, 0.6 + (i === 0 ? -0.4 : 0)));
    // stair: ten treads of 12 px, each a stone block face; the wall walk is the top
    for (let k = 0; k < 10; k++) { const x0 = W - 70 + k * 7, top = yb - 12 * (k + 1); slab(T, x0, top, W, yb, 3.6, St); for (let y = top; y < yb; y += 12) for (let x = x0; x < W; x++) if (y > top) T.px(x, y, at(St, 2)); }
    for (let k = 0; k < 10; k++) { const x0 = W - 70 + k * 7, top = yb - 12 * (k + 1); for (let x = x0; x < x0 + 7; x++) { T.px(x, top, at(St, 5.4)); } }
    for (let x = W - 70; x < W; x++) T.px(x, yb - 1, at(St, 1.6));
    // iron handrail along the stair on posts
    for (let k = 0; k < 10; k += 3) { const px = W - 70 + k * 7 + 3, ty = yb - 12 * (k + 1) - 28; for (let y = ty; y < yb - 12 * (k + 1); y++) T.px(px, y, at(Ir, 3)); } for (let x = W - 70; x < W - 4; x++) T.px(x, yb - 12 * (Math.floor((x - (W - 70)) / 7) + 1) - 26 - (0), at(Ir, 3.4));
    lantern(T, 90, yb - 104, 1); }); }

// the market cross: two steps, four pillars (two seen, the shaft between), a lintel ring and a slate cone with a cross
export function marketCross() {
  return mk(150, 220, (T, W, H) => { const yb = H - 1, cx = W >> 1;
    slab(T, cx - 62, yb - 8, cx + 62, yb, 3.6, St); slab(T, cx - 50, yb - 16, cx + 50, yb - 8, 3.8, St);
    for (const px of [-38, 28]) { ashlar(T, cx + px, yb - 100, cx + px + 11, yb - 16, 3.7, { seed: px, bh: 8, bw: 11 }); for (let y = yb - 100; y < yb - 16; y++) { T.px(cx + px, y, at(St, 2.2)); T.px(cx + px + 10, y, at(St, 5.2)); } slab(T, cx + px - 2, yb - 106, cx + px + 13, yb - 100, 4.2, St); slab(T, cx + px - 2, yb - 22, cx + px + 13, yb - 16, 4.2, St); }
    for (let y = yb - 100; y < yb - 16; y++) for (let x = cx - 7; x < cx + 7; x++) T.px(x, y, at(St, 1.4 + (x > cx + 3 ? 0.8 : 0) + (y > yb - 40 ? 0 : 0))); // the inner shaft in shade
    for (let x = cx - 44; x < cx + 44; x++) { T.px(x, yb - 108, at(St, 5)); for (let j = 1; j < 8; j++) T.px(x, yb - 108 + j, at(St, 3.4 + (j > 5 ? -1.5 : 0) + (x > cx + 28 ? 0.6 : 0))); }
    P.spire(T, cx, yb - 108, 52, 50, 'slate', { vane: false }); for (let j = 0; j < 14; j++) T.px(cx, yb - 160 - j, at(St, 4.6)); for (let i = -3; i <= 3; i++) T.px(cx + i, yb - 168, at(St, 4.6)); }); }

// the well house: a stone kerb, two posts, a windlass with its crank and a rope and bucket, a boarded gable roof
export function wellHouse() {
  return mk(130, 150, (T, W, H) => { const yb = H - 1, cx = W >> 1, kw = 56;
    ashlar(T, cx - kw, yb - 30, cx + kw, yb, 3.5, { seed: 7, bh: 10, bw: 18 }); for (let x = cx - kw - 3; x < cx + kw + 3; x++) { T.px(x, yb - 31, at(St, 5.5)); T.px(x, yb - 32, at(St, 4.4)); T.px(x, yb - 33, at(St, 3.4)); T.px(x, yb - 34, at(St, 1.8)); }
    for (let y = yb - 30; y < yb; y++) { T.px(cx - kw, y, at(St, 2)); T.px(cx + kw - 1, y, at(St, 5)); }
    // opening behind the kerb: dark shaft with a ring of water glint low
    for (let y = yb - 106; y < yb - 34; y++) for (let x = cx - 40; x < cx + 40; x++) T.px(x, y, at(Dp, 0.8 + (y - yb + 106) / 72 * 0.8));
    // rope and bucket
    for (let j = yb - 90; j < yb - 54; j++) { T.px(cx - 6, j, at(Wd, 4)); T.px(cx - 5, j, at(Wd, 2.4)); } K.beamH(T, cx - 14, yb - 54, cx + 2, 3, 2.3);
    for (let j = 0; j < 14; j++) for (let i = 0; i < 14 - Math.floor(j / 7); i++) T.px(cx - 14 + i + Math.floor(j / 7), yb - 52 + j, at(Wd, 2.5 + (i > 9 ? 0.8 : i < 2 ? -0.8 : 0) + (j % 5 === 4 ? -0.8 : 0)));
    for (const x of [cx - 38, cx + 31]) beamV(T, x, yb - 106, 8, yb - 34, 2.4);
    // windlass drum at 92 with a crank on the right
    P_drum(T, cx - 34, cx + 34, yb - 98, 12);
    for (let i = 0; i < 16; i++) T.px(cx + 34 + i, yb - 92, at(Ir, 3.6)); for (let j = 0; j < 16; j++) { T.px(cx + 49, yb - 92 + j, at(Ir, 3.2)); T.px(cx + 50, yb - 92 + j, at(Ir, 2)); } for (let i = 0; i < 8; i++) T.px(cx + 44 + i, yb - 76, at(Wd, 4));
    // roof: a boarded gable on the posts
    beamH(T, cx - 50, yb - 112, cx + 50, 6, 2.4); gableTri(T, cx, yb - 112, 48, 30, { kind: 'shingle', ov: 8, vt: 6, truss: false, finial: false, wash: WASH.cream }); }); }
function P_drum(T, x0, x1, cy, r) { for (let y = cy - r / 2; y < cy + r / 2; y++) for (let x = x0; x < x1; x++) { const u = (y - (cy - r / 2)) / r; T.px(x, y, at(Wd, 3 + (u < 0.2 ? 1.2 : u > 0.75 ? -1.4 : 0) + ((x - x0) % 9 === 0 ? -0.6 : 0))); } for (const x of [x0 + 6, x1 - 8]) for (let y = cy - r / 2; y < cy + r / 2; y++) { T.px(x, y, at(Ir, 3)); T.px(x + 1, y, at(Ir, 2)); } }

// the village pump: an iron column with a spout and a long handle over a stone trough, under a little shingled canopy on posts
export function pumpShed() {
  return mk(150, 126, (T, W, H) => { const yb = H - 1, cx = 76;
    P.trough(T, cx - 70, cx - 4, yb, 24);
    for (let y = yb - 78; y < yb; y++) for (let i = 0; i < 12; i++) T.px(cx + 12 + i, y, at(Ir, 2.6 + (i < 2 ? -1 : i > 8 ? 1.4 : i === 6 ? 0.6 : 0)));
    for (let i = -2; i < 14; i++) { T.px(cx + 10 + i, yb - 4, at(Ir, 3.2)); T.px(cx + 10 + i, yb - 3, at(Ir, 1.6)); }
    for (let j = 0; j < 8; j++) for (let i = 0; i < 18 - j; i++) T.px(cx + 9 + i, yb - 86 + j, at(Ir, 3 + (j < 2 ? 1.2 : -0.2) + (i > 10 ? 0.5 : 0)));
    // spout
    for (let i = 0; i < 16; i++) { T.px(cx + 12 - i, yb - 48 + Math.floor(i / 8), at(Ir, 3.4)); T.px(cx + 12 - i, yb - 47 + Math.floor(i / 8), at(Ir, 2)); T.px(cx + 12 - i, yb - 46 + Math.floor(i / 8), at(Ir, 1.4)); }
    // handle: a long iron lever pivoted at the head, a wooden grip at the far end, a short rod down into the column
    for (let i = 0; i < 44; i++) { T.px(cx + 22 + i, yb - 80 - Math.floor(i * 0.5), at(Ir, 3.6)); T.px(cx + 22 + i, yb - 79 - Math.floor(i * 0.5), at(Ir, 2)); }
    for (let i = -8; i < 22; i++) { T.px(cx + 22 + i, yb - 80 + Math.floor((-i) * 0.0), at(Ir, 3)); }
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) T.px(cx + 64 + i, yb - 102 + j + Math.floor(i * 0.3), at(Wd, 3.6 + (j === 0 ? 0.8 : 0)));
    // canopy: two posts, a beam, a shingled pent front
    for (const x of [cx - 40, cx + 36]) beamV(T, x, yb - 108, 7, yb, 2.4); beamH(T, cx - 50, yb - 108, cx + 56, 7, 2.3); roofEave(T, cx - 56, cx + 62, yb - 108, yb - 108 - 14, { kind: 'shingle', cast: 4 }); }); }

// market stalls: counter with trestle legs, posts, a striped awning that ends at 86, goods hung or stacked
function stall(o) {
  return mk(150, 128, (T, W, H) => { const yb = H - 1, x0 = 14, x1 = W - 14;
    // back cloth (shade) between the posts
    if (o.back) for (let y = yb - 86; y < yb - 36; y++) for (let x = x0 + 8; x < x1 - 8; x++) T.px(x, y, at(Dp, 1.4 + (x % 12 === 0 ? -0.6 : 0)));
    // counter
    for (let y = yb - 38; y < yb - 34; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(Wd, y === yb - 38 ? 4.4 : y === yb - 35 ? 1.8 : 3.2));
    for (const lx of [x0 + 6, x1 - 12]) { beamV(T, lx, yb - 34, 6, yb, 2.3); brace(T, lx + 6, yb - 34, lx + 18, yb - 8, 4, 2.2); }
    for (let x = x0 + 14; x < x1 - 14; x++) for (let y = yb - 34; y < yb - 31; y++) T.px(x, y, at(Wd, 1.5)); // apron
    o.goods && o.goods(T, x0, x1, yb - 38);
    for (const px of [x0 - 2, x1 - 4]) beamV(T, px, yb - 100, 6, yb, 2.4);
    awning(T, x0 - 4, x1 + 4, yb - 112, yb - 87, { A: o.A, B: o.B, sw: 7, vh: 8, cast: 6 });
    for (const px of [x0 - 2, x1 - 4]) for (let k = 0; k < 14; k++) T.px(px + (px < 20 ? -2 : 6) + (px < 20 ? -Math.floor(k / 2) : Math.floor(k / 2)), yb - 100 + k, at(Wd, 2)); }); }
export const emptyStall = () => stall({ A: [Gr, 2.8], B: [Hl, 5.2], back: false, goods: (T, x0, x1, y) => { for (let x = x0 + 24; x < x0 + 50; x++) for (let j = 0; j < 12; j++) T.px(x, y - 1 - j, at(Wd, 2.6 + (j % 6 === 5 ? -0.8 : 0) + (x > x0 + 44 ? 0.6 : 0))); for (let j = 0; j < 6; j++) T.px(x1 - 50, y - 1 - j, at(Wd, 3)); P.barrel(T, x1 - 36, y, 14, 12, { hoops: [0.3, 0.7] }); } });
export const clothStall = () => stall({ A: [Gl, 3.0], B: [Hl, 5.4], back: true, goods: (T, x0, x1, y) => { const cols = [[Cp, 3], [Gl, 3.4], [Gr, 3.2], [Hl, 5], [Cp, 2]];
  for (let k = 0; k < 5; k++) { const [R, b] = cols[k]; const x = x0 + 12 + k * 22; for (let j = 0; j < 38 - (k % 2) * 8; j++) for (let i = 0; i < 14; i++) T.px(x + i, y - 52 - 0 + j - 0 > 0 ? y - 50 + j : y, at(R, b + (i > 10 ? 0.7 : i < 2 ? -0.8 : 0) + (j % 7 === 6 ? -0.5 : 0))); }
  for (let k = 0; k < 3; k++) for (let j = 0; j < 7; j++) for (let i = 0; i < 26; i++) T.px(x0 + 14 + k * 30 + i, y - 1 - j - 0, at(cols[(k + 2) % 5][0], cols[(k + 2) % 5][1] + (j === 6 ? 0.8 : j === 0 ? -0.8 : 0))); beamH(T, x0 + 6, y - 56, x1 - 6, 3, 2.3); } });

// the granary: a boarded store on staddle stones with a high door and a ladder, clay-tile eaves
export function granary() {
  return mk(170, 200, (T, W, H) => { const yb = H - 1, cx = W >> 1, x0 = 22, x1 = W - 22, fl = yb - 28;
    for (const sx of [x0 + 10, x0 + 52, x0 + 94, x1 - 22]) { for (let y = yb - 24; y < yb; y++) for (let i = 0; i < 14; i++) T.px(sx + i, y, at(St, 3.4 + (i < 3 ? -1.2 : i > 10 ? 1.2 : 0))); for (let j = 0; j < 7; j++) for (let i = -5 - Math.floor((6 - j) * 0.0); i < 19; i++) { const k = j < 2 ? 3 - j : 0; if (j > 4 && (i < -3 + (j - 4) * 1 || i > 17 - (j - 4))) continue; T.px(sx + i, yb - 30 + j, at(St, 3.6 + (j === 0 ? 1.4 : j > 5 ? -1.2 : 0) + (i > 12 ? 0.6 : 0))); } }
    beamH(T, x0 - 4, fl - 6, x1 + 4, 8, 2.2); K.boards(T, x0, fl - 84, x1, fl - 6, 2.4, { pw: 8 }); for (const x of [x0, x1 - 6]) beamV(T, x, fl - 90, 6, fl - 6, 2.3); beamH(T, x0, fl - 90, x1, 7, 2.3);
    for (const [yy] of [[fl - 52]]) beamH(T, x0, yy, x1, 4, 2.0);
    // the high door: a plank opening with a ladder to it
    const dx0 = cx - 18; K.opening(T, dx0, fl - 6 - 62, dx0 + 36, fl - 6, {}); beamV(T, dx0 - 6, fl - 6 - 70, 6, fl - 6, 2.4); beamV(T, dx0 + 36, fl - 6 - 70, 6, fl - 6, 2.5); beamH(T, dx0 - 8, fl - 6 - 70, dx0 + 44, 8, 2.5);
    for (const lx of [dx0 + 4, dx0 + 14]) for (let y = fl - 6; y < yb; y++) T.px(lx + (y - fl) / 10 | 0, y, at(Wd, 3.2)); for (let y = fl - 2; y < yb - 2; y += 6) for (let x = dx0 + 4; x < dx0 + 17; x++) T.px(x + ((y - fl) / 10 | 0), y, at(Wd, 3.8));
    roofEave(T, x0 - 12, x1 + 12, fl - 90, fl - 90 - 52, { kind: 'clay', cast: 6 }); }); }

export const C = [
  { k: 'gatehouse_east', title: 'East gatehouse: two crenellated towers, round passage, raised portcullis, wall walk', paint: gatehouse },
  { k: 'wall_walk_stair', title: 'Town wall section: ashlar courses, merlons, arrow loops, stair to the wall walk', paint: wallWalk },
  { k: 'market_cross', title: 'Market cross: stepped base, four pillars, slate cone and a cross', paint: marketCross },
  { k: 'well_house', title: 'Well house: kerb, windlass with crank, rope and bucket, boarded gable roof', paint: wellHouse },
  { k: 'pump_canopy', title: 'Village pump with a long handle over a trough under a shingled canopy', paint: pumpShed },
  { k: 'stall_empty', title: 'Market stall, empty: trestle counter, green-and-cream awning, a crate and a cask', paint: emptyStall },
  { k: 'stall_cloth', title: 'Market stall of cloth: hung lengths on a rail, stacked bolts, blue awning', paint: clothStall },
  { k: 'granary_staddle', title: 'Granary on staddle stones: boarded store, high door with ladder, tiled eaves', paint: granary },
];

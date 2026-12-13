// The Undercroft's large background objects, part A. ROSTER (alpha, foot at bottom centre, sized for a 288 to 336 px hall)
//   press_screw      210x200  the great screw press: stone bed, slatted must-cage, follower plate, a wooden screw through the head-beam, capstan bar, trough and tub
//   beam_press       400x250  the lever press: a notched upright, a 360 px oak beam, cage under it, a stone weight on a rope, a windlass to lift it
//   vat_gantry       290x200  an oak fermenting vat under its foaming must, a stair and plank gantry up to a bridge over the rim, a tap into a tub
//   tun_cradle       330x190  a great tun lying on stone sleepers: seven hoops, a bung and funnel, a brass bell plaque, a tap, a ladder and a catwalk
//   cellar_stair     300x210  a stair down in section: stone treads, brick soffit, an iron rail on posts, a landing and door above, a wall lantern
//   cheese_loft      340x210  a timber loft over ground racks: ladder, rail, slatted shelves of cheeses, a cheese hauled up on a rope and pulley
//   jib_hoist        260x330  a swinging jib crane: a post in a stone block, braced jib, chain and hook with a cask in a sling, a ratchet winch
//   bread_oven       280x200  a brick beehive oven with an iron door ajar on glowing coals, chimney, wood stack, peel, kneading trough and loaves
//   bottling_table   340x120  a long bench: racked bottles, a funnel, a cork press, a cask on a stand with a spigot, crates of straw, a ledger
//   dumbwaiter_shaft 150x300  a brick shaft with an open hatch showing the car, ropes to a pulley beam, a counterweight in its groove, a hand rope
import { mk, Tx, W, E, hash, at, lit, Dp, St, Hl, Wd, Ir, CP, Gd, Fl, Ea, Bz, Bn, Rg, Mb, Mi, pool, beam, post, brace, inside, flame, chainV, flemish, brickArch, segPred, barrel, caskEnd, sack, crock, candle, lantern, chalk, Gn, ladder, hoopFace, bellBig, jug, rope, band, wheelFace, slab, plank, bottle, mirrorWater } from './_bgobj_kit.mjs';
const thread = (T, x, y0, y1, w, b = 3.2) => { for (let y = y0; y < y1; y++) for (let i = 0; i < w; i++) { const th = ((y + (i >> 1) * 2) % 8) < 4; T.px(x + i, y, at(Wd, b + (i > w * 0.7 ? 1 : i < w * 0.2 ? -1 : 0) + (th ? 0.6 : -0.6))); } };
const cage = (T, x, y, w, h, n = 3) => { for (let i = 0; i < w; i += 3) T.rect(x + i, y, 2, h, at(Wd, 2.2 + ((i / 3) % 3) * 0.4 + (i > w * 0.7 ? 0.4 : 0))); for (let k = 0; k < n; k++) { const yy = y + 4 + Math.round(k * (h - 10) / (n - 1)); band(T, x - 1, yy, w + 2, 3, 2.8); } for (let i = 1; i < w; i += 3) T.rect(x + i, y + 4, 1, h - 8, at(CP, 0.8)); };
const stoneBase = (T, x, y, w, h) => slab(T, x, y, w, h, St, 3, { course: 6, len: 24 });

export const pressScrew = () => mk(210, (T, cx) => { const FL = 204, x0 = cx - 95;
  stoneBase(T, x0, FL - 12, 190, 12); plank(T, x0 + 18, FL - 22, 120, 10, 3); cage(T, x0 + 32, FL - 78, 96, 56); plank(T, x0 + 26, FL - 86, 108, 8, 3.4);
  for (const x of [x0 + 12, x0 + 138]) post(T, x, 34, FL - 22, 20, Wd, 2.8); plank(T, x0 + 4, 34, 154, 24, 3.2); band(T, x0 + 4, 40, 154, 3); band(T, x0 + 4, 52, 154, 3);
  for (const x of [x0 + 12, x0 + 138]) T.rect(x + 8, 30, 4, 6, at(Wd, 4));
  thread(T, cx - 14, 14, FL - 86, 20, 3.4); plank(T, cx - 18, 58, 28, 6, 3); band(T, cx - 16, 100, 24, 3); T.rect(cx - 14, 28, 20, 12, at(Wd, 3)); T.rect(cx - 100, 22, 200, 6, at(Wd, 3.6)); T.rect(cx - 100, 22, 200, 1, at(Wd, 4.8));
  T.rect(cx - 104, 18, 8, 14, at(Wd, 4)); T.rect(cx + 96, 18, 8, 14, at(Wd, 4));
  T.poly([[x0 + 128, FL - 24], [x0 + 190, FL - 26], [x0 + 190, FL - 18], [x0 + 128, FL - 14]], at(St, 2.4)); for (let j = 0; j < 14; j++) T.rect(x0 + 175, FL - 24 + j, 2, 1, at(CP, 1.6 + (j & 1))); barrel(T, x0 + 150, FL - 12 - 24, 36, 24, { R: Wd, b: 2.6, seed: 4, hoops: [0.15, 0.85] }); T.rect(x0 + 154, FL - 38, 28, 3, at(CP, 1.4)); });

export const beamPress = () => mk(256, (T, cx) => { const FL = 250, x0 = cx - 200, bx = cx;
  stoneBase(T, x0, FL - 10, 70, 10); post(T, x0 + 12, 70, FL - 10, 26, Wd, 2.8); post(T, x0 + 12, 70, FL - 10, 26, Wd, 2.8); T.rect(x0 + 20, 90, 10, 60, at(Dp, 0.8)); band(T, x0 + 10, 84, 30, 4); band(T, x0 + 10, 150, 30, 4);
  T.poly([[x0 + 36, 98], [x0 + 392, 112], [x0 + 392, 134], [x0 + 36, 120]], (x, y) => { const ln = 98 + (x - x0 - 36) * 0.0384; return at(Wd, 3 + (y < ln + 3 ? 1.2 : 0) - (y > ln + 20 ? 1 : 0) + (((x - x0) % 56 === 0) ? -0.8 : 0)); }); band(T, x0 + 150, 104, 6, 22, 2.8); band(T, x0 + 300, 109, 6, 22, 2.8);
  stoneBase(T, bx - 60, FL - 14, 130, 14); cage(T, bx - 46, FL - 84, 100, 70, 3); plank(T, bx - 52, FL - 92, 112, 8, 3.4); post(T, bx - 14, 124, FL - 92, 28, Wd, 2.8); plank(T, bx - 30, 118, 60, 8, 3.6);
  const ex = x0 + 388; band(T, ex - 4, 112, 12, 26, 3); rope(T, ex + 2, 138, ex + 2, FL - 80, 3); for (let j = 0; j < 4; j++) band(T, ex - 6, 138 + j * 0, 0, 0); slab(T, ex - 28, FL - 84, 60, 72, St, 2.8, { course: 8, len: 30 }); band(T, ex - 4, FL - 90, 12, 8, 3);
  const wx = x0 + 110; plank(T, wx, FL - 40, 80, 10, 3); post(T, wx + 4, FL - 80, FL - 10, 10, Wd, 3); post(T, wx + 66, FL - 80, FL - 10, 10, Wd, 3); T.rect(wx + 8, FL - 76, 62, 14, at(Wd, 2.6)); band(T, wx + 20, FL - 76, 3, 14, 3); band(T, wx + 56, FL - 76, 3, 14, 3); T.rect(wx + 70, FL - 72, 20, 3, at(Ir, 3)); T.rect(wx + 88, FL - 78, 3, 16, at(Wd, 4)); });

export const vatGantry = () => mk(210, (T, cx) => { const FL = 204, vx = cx - 40, vw = 140, vh = 100, vy = FL - 8 - vh;
  stoneBase(T, vx - 8, FL - 8, vw + 16, 8);
  for (let j = 0; j < vh; j++) { const off = Math.round(8 * j / vh); for (let i = 0; i < vw - 16 + off * 2; i++) { const xx = vx + 8 - off + i, sv = Math.floor(i / 7), u = (xx - vx) / vw; let t = 2.6 + (hash(sv, 1, 3) < 0.35 ? -0.5 : 0.2) + (u > 0.8 ? 0.9 : u < 0.1 ? -0.9 : 0.2); if (i % 7 === 0) t -= 1.2; T.px(xx, vy + j, at(Wd, t)); } }
  for (const f of [0.08, 0.36, 0.66, 0.92]) band(T, vx + 6 - Math.round(8 * f), vy + Math.round(vh * f), vw - 12 + Math.round(16 * f), 3, 3);
  T.rect(vx + 4, vy - 3, vw - 8, 4, at(Wd, 4.2)); T.rect(vx + 4, vy + 1, vw - 8, 2, at(Wd, 2.4));
  const fw = vw - 8, fh = 22; for (let j = 0; j < fh; j++) { const t = j / fh, hw = Math.round(fw / 2 * Math.sqrt(1 - Math.pow(1 - t, 2))); for (let i = -hw; i <= hw; i++) T.px(vx + vw / 2 + i, vy - 3 - fh + j + 1, at(CP, 1.1 + (i > hw * 0.3 ? 0.8 : i < -hw * 0.5 ? -0.5 : 0) + (j < 2 ? 0.8 : 0))); }
  for (let b = 0; b < 9; b++) { const bx = Math.round(vx + 14 + hash(b, 2, 3) * (vw - 28)), by = Math.round(vy - 8 - hash(b, 3, 3) * (fh - 5)), r = 2 + (b % 3); T.ellipse(bx, by, r, r, (x, y, u, v) => (Math.hypot(u, v) > 0.66 ? at(CP, 2.4 + (u * 0.5 - v * 0.7 > 0.1 ? 0.6 : -0.5)) : at(CP, 0.8))); }
  // gantry: a wooden stair of seven treads climbing left to right to a landing level with the rim, rail posts, then a plank bridge over the must
  const sx = vx - 112, top = vy - 8; for (let i = 0; i < 7; i++) { const y = FL - (i + 1) * ((FL - top) / 7) | 0; plank(T, sx + i * 14, y, 18, 5, 3.4); T.rect(sx + i * 14 + 2, y + 5, 3, FL - y - 5, at(Wd, 2)); }
  for (const x of [sx + 2, sx + 120]) post(T, x, top - 34, FL, 8, Wd, 2.6); T.line(sx + 5, FL - 20 - 34 + 0, sx + 120, top - 34, at(Wd, 4)); T.line(sx + 5, FL - 19 - 34, sx + 120, top - 33, at(Wd, 3));
  plank(T, vx - 14, top, vw + 30, 6, 3.6); T.rect(vx - 14, top + 6, 8, FL - top - 6, at(Wd, 2.2)); for (const x of [vx - 12, vx + vw + 12]) post(T, x, top - 34, top, 7, Wd, 3); T.rect(vx - 12, top - 34, vw + 26, 4, at(Wd, 3.8));
  T.line(vx + vw + 8, top - 8, vx + vw + 54, top - 52, at(Wd, 3.6)); T.ellipse(vx + vw + 54, top - 52, 5, 2, (x, y) => at(Wd, 3));
  // tap and tub
  T.rect(vx + vw - 6, FL - 30, 22, 4, at(Bz, 3.4)); T.rect(vx + vw + 10, FL - 34, 3, 6, at(Bz, 4.2)); for (let j = 0; j < 18; j++) T.px(vx + vw + 16, FL - 26 + j, at(CP, 1.8)); barrel(T, vx + vw + 6, FL - 22, 40, 22, { R: Wd, b: 2.6, seed: 2, hoops: [0.2, 0.8] }); T.rect(vx + vw + 10, FL - 24, 32, 3, at(CP, 1.4)); });

export const tunCradle = () => mk(196, (T, cx) => { const FL = 190, x0 = cx - 150, L = 300, D = 126, y0 = FL - 16 - D;
  for (const x of [x0 + 24, x0 + L - 70]) { slab(T, x, FL - 16, 46, 16, St, 3, { course: 8, len: 23 }); T.poly([[x + 6, FL - 16], [x + 40, FL - 16], [x + 32, FL - 26], [x + 14, FL - 26]], at(Wd, 2.6)); }
  barrel(T, x0, y0, L, D, { axis: 'h', R: Wd, b: 2.6, seed: 8, bulge: 0.1, hoops: [0.05, 0.2, 0.36, 0.5, 0.64, 0.8, 0.95], hw: 2, hb: 2.8, sw: 7 });
  T.rect(cx + 20, y0 - 4, 16, 6, at(Wd, 4)); T.rect(cx + 22, y0 + 1, 12, 3, at(Dp, 0.6)); T.poly([[cx + 12, y0 - 18], [cx + 44, y0 - 18], [cx + 36, y0 - 4], [cx + 20, y0 - 4]], at(Bz, 3)); T.rect(cx + 12, y0 - 18, 32, 1, at(Bz, 4.4));
  T.rect(cx - 70, y0 + 40, 40, 24, at(Bz, 2.4)); bellBig(T, cx - 50, y0 + 43, 16, Bz, 3.6); T.rect(x0 + L - 8, FL - 52, 16, 5, at(Bz, 3.6)); T.rect(x0 + L - 4, FL - 58, 3, 8, at(Bz, 4.4)); T.rect(x0 + L - 14, FL - 66, 10, 3, at(Ir, 3));
  ladder(T, x0 - 8, y0 - 24, FL, 16); plank(T, x0 - 8, y0 - 24, 70, 5, 3.4); for (const x of [x0 + 54]) post(T, x, y0 - 24, y0 + 10, 6, Wd, 2.6); for (let i = 0; i < 5; i++) chalk(T, cx + 70 + i * 4, y0 + 70, 1); });

export const cellarStair = () => mk(216, (T, cx) => { const x0 = cx - 150, n = 9, rise = 16, run = 24, top = 24, FL = top + n * rise + 40;
  // the masonry mass under the flight, the stair cut into it, brick soffit above parallel to the treads
  for (let i = 0; i < n; i++) { const xa = x0 + 40 + i * run, ty = top + 40 + i * rise; slab(T, xa, ty, run, FL - ty, St, 3.2, { course: 8, len: 24 }); T.rect(xa, ty, run, 2, at(St, 5)); T.rect(xa + 6, ty + 1, run - 12, 1, at(St, 4)); }
  slab(T, x0, top + 40, 40, FL - top - 40, St, 3, { course: 8, len: 20 });
  for (let x = x0; x < x0 + 40 + n * run + 10; x++) { const sy = x < x0 + 40 ? top : top + Math.round((x - x0 - 40) * rise / run); for (let y = 0; y < 18; y++) { const hv = hash(x >> 3, y >> 2, 3); T.px(x, sy + y - 4, at(Hl, 2.4 + (hv < 0.2 ? -0.8 : hv > 0.85 ? 0.8 : 0) + (y > 14 ? -1 : 0) + (x % 8 === 0 ? -0.8 : 0))); } }
  T.rect(x0, top - 6, 50, 6, at(St, 3.6)); T.rect(x0 + 8, top + 2, 30, 40, at(Dp, 0.6)); 
  for (let i = 0; i <= 8; i += 2) { const px = x0 + 52 + i * run, py = top + 40 + i * rise; T.rect(px, py - 34, 3, 34, at(Ir, 2.6)); } T.line(x0 + 50, top + 6, x0 + 52 + 8 * run, top + 40 + 8 * rise - 34, at(Ir, 4)); T.line(x0 + 50, top + 7, x0 + 52 + 8 * run, top + 41 + 8 * rise - 34, at(Ir, 3));
  T.rect(x0 + 150, top + 70, 3, 14, at(Ir, 3)); lantern(T, x0 + 160, top + 82, { len: 0, h: 10, w: 7 }); pool(T, x0 + 160, top + 96, 30, 36, 2, { up: 1 }); });

export const cheeseLoft = () => mk(216, (T, cx) => { const FL = 210, x0 = cx - 165, lh = 100;
  for (const dx of [0, 100, 210, 316]) post(T, x0 + dx, FL - lh - 80, FL, 14, Wd, 2.8); plank(T, x0 - 6, FL - lh, 340, 10, 3.4); for (let x = 0; x < 330; x += 22) T.rect(x0 + x, FL - lh + 10, 8, 8, at(Wd, 2));
  // ground racks: three tiers of slatted shelves of cheese wheels
  for (let t = 0; t < 3; t++) { const y = FL - 14 - t * 28; plank(T, x0 + 16, y + 14, 180, 4, 3); for (let i = 0; i < 6; i++) { const w = 26, x = x0 + 18 + i * 30; for (let j = 0; j < 12; j++) for (let q = 0; q < w; q++) { if ((q === 0 || q === w - 1) && (j === 0 || j === 11)) continue; T.px(x + q, y + 2 + j, at(i % 2 ? Gd : Bz, (i % 2 ? 0.9 : 2.3) + (j < 2 ? 1 : j > 9 ? -0.8 : 0.2) + (q > w * 0.75 ? 0.5 : 0))); } } }
  // the loft: guard rail, slatted shelves with cheeses, a ladder, a pulley beam and the rope hauling a wheel
  for (const x of [x0 + 4, x0 + 150]) post(T, x, FL - lh - 34, FL - lh, 6, Wd, 3); plank(T, x0 + 2, FL - lh - 36, 156, 4, 3.8); plank(T, x0 + 2, FL - lh - 18, 156, 3, 3);
  for (let t = 0; t < 2; t++) { const y = FL - lh - 12 - t * 34; plank(T, x0 + 170, y + 10, 146, 4, 3); for (let i = 0; i < 4; i++) { const x = x0 + 174 + i * 36; for (let j = 0; j < 14; j++) for (let q = 0; q < 30; q++) { if ((q === 0 || q === 29) && (j === 0 || j === 13)) continue; T.px(x + q, y - 4 + j, at(i % 2 ? Bz : Gd, (i % 2 ? 2.3 : 0.9) + (j < 2 ? 1 : j > 11 ? -0.8 : 0.2))); } } }
  T.rect(x0 + 168, FL - lh - 80, 4, 40, at(Wd, 2.6)); ladder(T, x0 + 54, FL - lh - 4, FL, 16);
  beam(T, x0 + 100, FL - lh - 90, 110, 8, Wd, 3.2); T.rect(x0 + 200, FL - lh - 82, 6, 44, at(Wd, 2.6)); wheelFace(T, x0 + 108, FL - lh - 78, 6, { n: 6, fw: 2, hub: 2 }); rope(T, x0 + 108, FL - lh - 72, x0 + 108, FL - lh - 14, 2); for (let j = 0; j < 12; j++) for (let q = 0; q < 28; q++) { if ((q === 0 || q === 27) && (j === 0 || j === 11)) continue; T.px(x0 + 94 + q, FL - lh - 24 + j, at(Bz, 2.5 + (j < 2 ? 1 : j > 9 ? -0.8 : 0.2))); } T.line(x0 + 94, FL - lh - 14, x0 + 108, FL - lh - 24, at(Rg, 2.6)); T.line(x0 + 122, FL - lh - 14, x0 + 108, FL - lh - 24, at(Rg, 2.6)); });

export const jibHoist = () => mk(336, (T, cx) => { const FL = 330, px = cx - 60;
  slab(T, px - 40, FL - 26, 80, 26, St, 3, { course: 8, len: 24 }); post(T, px - 14, 38, FL - 26, 28, Wd, 2.8); band(T, px - 16, FL - 60, 32, 5, 3); band(T, px - 16, 70, 32, 5, 3); T.rect(px - 8, 24, 16, 16, at(Ir, 2.8)); T.rect(px - 8, 24, 16, 1, at(Ir, 4.4));
  plank(T, px - 6, 52, 190, 16, 3.2); band(T, px + 6, 52, 6, 16, 3); T.poly([[px + 14, 232], [px + 16, 232], [px + 100, 68], [px + 96, 68]], at(Wd, 3)); brace(T, px + 14, 172, px + 118, 66, 12, Wd, 2.8); for (let i = 0; i < 12; i++) T.rect(px + 176, 52, 2, 0, 0);
  const jx = px + 160; T.rect(jx - 8, 68, 16, 8, at(Ir, 2.8)); wheelFace(T, jx, 86, 7, { n: 6, fw: 3, hub: 2 }); rope(T, jx - 6, 88, jx - 6, 174, 2, Ir, 3); rope(T, jx + 6, 88, jx + 6, 174, 2, Ir, 3);
  T.rect(jx - 10, 172, 20, 10, at(Ir, 2.6)); T.rect(jx - 1, 182, 3, 14, at(Ir, 3)); T.rect(jx - 6, 194, 12, 3, at(Ir, 3.4));
  const cy = 232; barrel(T, jx - 40, cy - 22, 80, 46, { axis: 'h', R: Wd, b: 2.4, seed: 5, hoops: [0.1, 0.26, 0.74, 0.9] }); for (const dx of [-26, 26]) { T.line(jx, 197, jx + dx, cy - 22, at(Rg, 3)); T.line(jx + 1, 197, jx + dx + 1, cy - 22, at(Rg, 2)); for (let j = 0; j < 46; j++) { T.px(jx + dx, cy - 22 + j, at(Rg, 2.6)); T.px(jx + dx + 1, cy - 22 + j, at(Rg, 1.8)); } }
  const wx = px - 70, wy = 220; T.rect(wx, wy, 60, 22, at(Wd, 2.6)); for (let i = 0; i < 60; i += 5) T.rect(wx + i, wy, 1, 22, at(Wd, 1.4)); T.rect(wx, wy, 60, 2, at(Wd, 3.8)); T.rect(wx - 6, wy + 6, 8, 10, at(Ir, 3)); wheelFace(T, wx + 66, wy + 11, 10, { n: 8, fw: 3, hub: 3, b: 2.6 }); T.rect(wx + 62, wy - 14, 3, 8, at(Ir, 3)); T.poly([[wx + 54, wy - 8], [wx + 66, wy - 8], [wx + 60, wy]], at(Ir, 3)); T.rect(wx + 4, wy + 22, 4, FL - wy - 22, at(Wd, 2.4)); T.rect(wx + 52, wy + 22, 4, FL - wy - 22, at(Wd, 2.8)); rope(T, wx + 20, wy, px - 14, 60, 2); });

export const breadOven = () => mk(206, (T, cx) => { const FL = 200, x0 = cx - 140;
  slab(T, x0 + 20, FL - 40, 150, 40, St, 3, { course: 8, len: 30 }); T.rect(x0 + 60, FL - 24, 70, 18, at(Dp, 0.4)); T.rect(x0 + 66, FL - 14, 58, 4, at(E.flame, 0.5)); flame(T, x0 + 95, FL - 14, 5, 1);
  for (let j = 0; j < 100; j++) for (let i = 0; i < 126 - Math.max(0, 30 - j) * 0 ; i++) { const t = j / 100, hw = 63 * Math.sqrt(Math.max(0.04, 1 - Math.pow(1 - t, 2))); const dx = i - 63; if (Math.abs(dx) > hw) continue; const hv = hash(i >> 2, j >> 2, 5); T.px(x0 + 32 + i, FL - 140 + j, at(Hl, 3 + (hv < 0.2 ? -0.7 : hv > 0.85 ? 0.7 : 0) + (dx > hw * 0.5 ? 0.9 : dx < -hw * 0.6 ? -0.8 : 0) + (j % 5 === 4 ? -1 : 0))); }
  for (let j = 0; j < 40; j++) { const hw = 24; for (let i = -hw; i <= hw; i++) { const arch = j < 14 && Math.hypot(i, 14 - j) > hw; if (arch && j < 14 && Math.abs(i) > Math.sqrt(Math.max(0, hw * hw - (14 - j) * (14 - j)))) continue; T.px(x0 + 95 + i, FL - 78 + j, j < 5 ? at(Ir, 3.2) : at(E.flame, 0.4 + (hash(i, j, 3) < 0.3 ? 1.4 : 0) + (j > 20 ? 0.6 : 0))); } } flame(T, x0 + 90, FL - 40, 10, 3); band(T, x0 + 66, FL - 80, 6, 44, 3); T.rect(x0 + 118, FL - 80, 18, 44, at(Ir, 2.6)); T.rect(x0 + 118, FL - 80, 18, 2, at(Ir, 4)); T.rect(x0 + 120, FL - 56, 4, 4, at(Ir, 4));
  slab(T, x0 + 80, FL - 190, 32, 52, Hl, 3.2, { course: 4, len: 12 }); band(T, x0 + 78, FL - 190, 36, 4, 3); pool(T, x0 + 95, FL - 50, 60, 50, 3, { up: 1 });
  for (let r = 0; r < 4; r++) for (let i = 0; i < 5 - (r >> 1); i++) T.rect(x0 + 190 + i * 8 + (r & 1) * 4, FL - 8 - r * 6, 22, 5, at(Wd, 2.6 + (i % 2) * 0.4));
  T.line(x0 + 4, FL, x0 + 12, FL - 120, at(Wd, 3.4)); T.line(x0 + 5, FL, x0 + 13, FL - 120, at(Wd, 2.6)); T.rect(x0 + 6, FL - 128, 18, 10, at(Wd, 3.2));
  T.rect(x0 + 232, FL - 34, 60, 6, at(Wd, 3.6)); T.poly([[x0 + 232, FL - 28], [x0 + 292, FL - 28], [x0 + 284, FL - 6], [x0 + 240, FL - 6]], at(Wd, 2.4)); for (const x of [236, 284]) T.rect(x0 + x, FL - 6, 6, 6, at(Wd, 2)); for (let i = 0; i < 3; i++) T.ellipse(x0 + 254 + i * 12, FL - 36, 7, 4, (x, y, u, v) => (v > 0.2 ? 0 : at(Gd, 1.2 + (u > 0.2 ? 0.8 : 0)))); });

export const bottlingTable = () => mk(150, (T, cx) => { const FL = 144, x0 = cx - 170, ty = FL - 38;
  for (const x of [20, 316]) T.rect(x0 + x, ty - 100, 4, 62, at(Wd, 2.6)); plank(T, x0 + 14, ty - 70, 320, 5, 3.4); for (let i = 0; i < 9; i++) crock(T, x0 + 34 + i * 34, ty - 70, 16, 12 + (i % 3) * 4, Ea, 2.6); T.rect(x0 + 14, ty - 100, 320, 4, at(Wd, 3)); for (let i = 0; i < 6; i++) { T.rect(x0 + 40 + i * 50, ty - 96, 1, 12, at(Ir, 2.6)); } for (let i = 0; i < 3; i++) hoopFace(T, x0 + 66 + i * 100, ty - 86 + 4, 6, 1, Ir, 2.8);
  plank(T, x0, ty, 340, 8, 3.6); for (const x of [10, 150, 300]) { T.rect(x0 + x, ty + 8, 10, 38, at(Wd, 2.6)); T.rect(x0 + x + 8, ty + 8, 2, 38, at(Wd, 3.4)); } T.rect(x0 + 10, FL - 14, 300, 4, at(Wd, 2.4));
  for (let i = 0; i < 18; i++) bottle(T, x0 + 12 + i * 8 + (i > 8 ? 36 : 0), ty, 14, i % 5 === 4 ? E.carpet : Gn, i % 5 === 4 ? 0.9 : 1.5);
  T.poly([[x0 + 170, ty - 2], [x0 + 190, ty - 2], [x0 + 186, ty - 12], [x0 + 174, ty - 12]], at(Bz, 3)); T.rect(x0 + 179, ty - 22, 3, 10, at(Bz, 3)); T.rect(x0 + 168, ty - 14, 24, 2, at(Bz, 3.8));
  T.rect(x0 + 206, ty - 28, 5, 28, at(Wd, 3.4)); T.rect(x0 + 206, ty - 28, 36, 5, at(Wd, 3.8)); T.rect(x0 + 232, ty - 24, 4, 10, at(Ir, 3)); T.rect(x0 + 222, ty - 12, 12, 4, at(Ir, 3.2)); T.line(x0 + 242, ty - 26, x0 + 262, ty - 40, at(Wd, 3.4));
  for (let i = 0; i < 5; i++) { const sx = x0 + 262 + i * 9; T.ellipse(sx, ty - 5, 3, 3, (x, y, u, v) => at(Rg, 3 + (u > 0.2 ? 1 : 0))); }
  T.rect(x0 + 300, ty - 8, 26, 8, at(Bn, 1.8)); T.rect(x0 + 300, ty - 8, 26, 1, at(Bn, 3)); T.rect(x0 + 312, ty - 8, 1, 8, at(Dp, 1));
  barrel(T, x0 + 118, ty - 36, 36, 36, { axis: 'h', R: Wd, b: 2.6, seed: 3 }); T.rect(x0 + 112, ty - 4, 6, 4, at(Wd, 2)); T.rect(x0 + 154, ty - 4, 6, 4, at(Wd, 2)); T.rect(x0 + 154, ty - 22, 8, 3, at(Bz, 3.6));
  for (let i = 0; i < 3; i++) { const x = x0 + 20 + i * 96; T.rect(x, FL - 30, 34, 28, at(Wd, 2.4)); for (let k = 3; k < 34; k += 6) T.rect(x + k, FL - 30, 2, 28, at(Gd, 0.9)); T.rect(x, FL - 30, 34, 2, at(Wd, 4)); } });

export const dumbwaiterShaft = () => mk(306, (T, cx) => { const FL = 300, x0 = cx - 75, w = 150;
  slab(T, x0, 30, w, FL - 30, Hl, 3, { course: 5, len: 14 }); T.map(x0, 30, x0 + w, FL, (c, x, y) => (x > x0 + w - 6 ? lit(c, 1) : x < x0 + 5 ? lit(c, -1) : c));
  T.rect(x0 - 8, 22, w + 16, 14, at(Wd, 3.4)); T.rect(x0 - 8, 22, w + 16, 1, at(Wd, 4.8)); wheelFace(T, cx - 22, 52, 9, { n: 6, fw: 3, hub: 3 }); wheelFace(T, cx + 30, 52, 9, { n: 6, fw: 3, hub: 3 });
  const hx = cx - 28, hy = FL - 108, hw = 56, hh = 72; T.rect(hx - 6, hy - 6, hw + 12, hh + 6, at(St, 3.4)); T.rect(hx, hy, hw, hh, at(Dp, 0.4));
  T.rect(hx + 6, hy + 14, hw - 12, hh - 14, at(Wd, 2.4)); for (let i = 0; i < hw - 12; i += 6) T.rect(hx + 6 + i, hy + 14, 1, hh - 14, at(Wd, 1.4)); band(T, hx + 6, hy + 14, hw - 12, 3); band(T, hx + 6, hy + hh - 6, hw - 12, 3); T.rect(hx + 8, hy - 2, 2, 16, at(Rg, 2.6)); T.rect(hx + hw - 10, hy - 2, 2, 16, at(Rg, 2.6));
  rope(T, cx + 8, 60, cx + 8, hy + 14, 2); rope(T, hx + 14, 60, hx + 8, hy - 2, 2);
  slab(T, x0 + w - 22, 80, 12, 110, Dp, 1.4); T.rect(x0 + w - 20, 80, 8, 110, at(Ir, 2)); for (let y = 90; y < 190; y += 20) T.rect(x0 + w - 22, y, 12, 2, at(Ir, 3.4)); rope(T, cx + 30, 60, x0 + w - 16, 80, 2);
  for (let j = 0; j < 90; j++) { T.px(x0 + 20, 120 + j, at(Rg, 2.6)); T.px(x0 + 21, 120 + j, at(Rg, 1.8)); } T.rect(x0 + 14, 208, 14, 4, at(Wd, 3.4)); T.rect(x0 + 18, 120, 8, 4, at(Ir, 3)); lantern(T, x0 + w - 10, 150, { len: 0, h: 8, w: 6 }); pool(T, x0 + w - 10, 164, 24, 30, 2, { up: 1 }); });

export const A = [
  { k: 'press_screw', title: 'The great screw press', paint: pressScrew },
  { k: 'beam_press', title: 'The lever press with its stone weight', paint: beamPress },
  { k: 'vat_gantry', title: 'Fermenting vat with a stair and bridge', paint: vatGantry },
  { k: 'tun_cradle', title: 'A great tun on stone sleepers', paint: tunCradle },
  { k: 'cellar_stair', title: 'The cellar stair in section', paint: cellarStair },
  { k: 'cheese_loft', title: 'The cheese loft and its racks', paint: cheeseLoft },
  { k: 'jib_hoist', title: 'A swinging jib hoist with a cask in a sling', paint: jibHoist },
  { k: 'bread_oven', title: 'A brick bread oven', paint: breadOven },
  { k: 'bottling_table', title: 'The bottling table', paint: bottlingTable },
  { k: 'dumbwaiter_shaft', title: 'The dumbwaiter shaft', paint: dumbwaiterShaft },
];

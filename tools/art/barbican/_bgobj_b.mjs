// Barbican bgobj, part B: barracks, sally-port, the wall-walk stair, a machicolated wall with a postern, the flag poles, the well house, pump and trough,
// the powder store and the stable lean-to.
import { mk, St, Dp, Ir, Wd, Bk, Ea, Fl, Gd, Sk, Cp, at, hash, lit, ash, ashPoly, ashColor, string, plinth, soot, rust, merlons, corbels, machHead, slit, crossSlit, win, doorway, passage, portcullis, chain, wheel, band, bracket, lantern, planks, post, beam, hipRoof, gable, slateColor, chimney, cinders, pole, streamer, ball, barrel, Img, vnoise } from './_bgobj_kit.mjs';

// 7: the barracks block: two storeys of stone, one door, a long row of barred slit windows above and below, hip roof with two stacks
export const barracks = () => mk(380, 270, (T, W, H) => { const cx = 190, yb = H - 6, w = 320, x0 = cx - w / 2, x1 = cx + w / 2, s1 = yb - 90, s2 = s1 - 84;
  ash(T, x0, s2, x1, yb, { yb, seed: 31, base: 2.8, soot: [[x0 + 40, s2 + 16, 10, 40], [cx + 30, s2 + 16, 10, 36], [x1 - 50, s2 + 16, 10, 40]] }); plinth(T, x0 - 3, x1 + 3, yb, 8); string(T, x0 - 3, x1 + 3, s1 - 2, 5); string(T, x0 - 3, x1 + 3, s2, 4);
  doorway(T, cx, yb, { w: 42, h: 72, head: 'flat', jamb: 7 });
  for (let k = 0; k < 7; k++) { const sx = x0 + 28 + k * 44; if (Math.abs(sx - cx) > 30) win(T, sx - 8, yb - 70, 16, 24, { bars: true, lit: k === 1 || k === 5 }); }
  for (let k = 0; k < 7; k++) { const sx = x0 + 28 + k * 44; win(T, sx - 8, s2 + 22, 16, 24, { bars: true, lit: k === 2 }); soot(T, sx, s2 + 48, 8, 18, 0.9); }
  hipRoof(T, x0 - 4, x1 + 4, s2, 44, 64, {}); chimney(T, x0 + 70, s2 - 52, s2 - 18, 15); chimney(T, x1 - 94, s2 - 52, s2 - 18, 15);
  lantern(T, cx + 44, yb - 90, {}); bracket(T, cx + 34, yb - 96, 10, 6, 1); });

// 9: the sally-port: a wall with a round-headed postern (72 x 44), a long iron tie-bar over it on star plates, murder-hole slot, parapet above
export const sallyPort = () => mk(260, 220, (T, W, H) => { const cx = 130, yb = H - 6, w = 210, x0 = cx - w / 2, x1 = cx + w / 2, top = yb - 126;
  ash(T, x0, top + 9, x1, yb, { yb, seed: 41, base: 2.9, soot: [[cx - 70, top + 12, 10, 50], [cx + 62, top + 12, 10, 40]] }); plinth(T, x0 - 3, x1 + 3, yb, 8); machHead(T, x0 + 2, x1 - 2, top, { off: 8, moff: 3 });
  doorway(T, cx, yb, { w: 42, h: 72, head: 'round', jamb: 7, stoop: true });
  // the tie-bar: an iron bar 150 long at 12 px under the corbels, with a star plate at each end
  const by = yb - 108; band(T, cx - 70, by, cx + 70, by + 5, { rivets: 10 }); for (const sx of [cx - 76, cx + 76]) { for (let j = -7; j <= 7; j++) for (let i = -7; i <= 7; i++) { const d = Math.abs(i) + Math.abs(j) < 9 && (Math.abs(i) < 3 || Math.abs(j) < 3 || Math.abs(i) + Math.abs(j) < 6 + 0); if (d) T.px(sx + i, by + 2 + j, at(Ir, 2 + (i - j > 3 ? 1.4 : i - j < -3 ? -0.8 : 0.4))); } rust(T, sx - 1, by + 8, 14, 2); }
  for (let y = yb - 96; y < yb - 90; y++) for (let x = cx - 6; x < cx + 6; x++) T.px(x, y, Dp[0]); soot(T, cx, yb - 90, 10, 20, 1);
  slit(T, cx - 70, yb - 50, 32, {}); slit(T, cx + 70, yb - 50, 32, {}); lantern(T, cx + 54, yb - 84, {}); bracket(T, cx + 46, yb - 90, 8, 5, 1); });

// 10: the wall-walk stair: a wall 128 to the walk with a 32 parapet and merlons above, a straight stair of 8 treads (16 x 16) climbing right to a gap in the parapet, a dark arch under the stair
export const wallwalkStair = () => mk(330, 270, (T, W, H) => { const x0 = 12, x1 = W - 12, yb = H - 6, walk = yb - 128, top = walk - 32, sx0 = 40, n = 8, tread = 16, rise = 16, gx = sx0 + n * tread;
  ash(T, x0, top, x1, yb, { yb, seed: 51, base: 2.7, soot: [[x1 - 60, top + 4, 10, 50], [x0 + 24, walk + 8, 10, 40]] }); string(T, x0 - 2, x1 + 2, walk - 3, 4, { base: 3.6 }); string(T, x0 - 2, x1 + 2, top - 1, 3, { base: 3.6 }); plinth(T, x0 - 3, x1 + 3, yb, 8);
  merlons(T, x0, x1, top - 1, { off: 6 });
  // the gap in the parapet where the stair lands: 30 wide, open to the sky above the walk
  for (let y = top - 18; y < walk - 3; y++) for (let x = gx + 4; x < gx + 34; x++) T.px(x, y, 0);
  for (let y = top - 1; y < walk - 3; y++) { T.px(gx + 3, y, at(St, 1.6)); T.px(gx + 34, y, at(St, 4.2)); }
  // the stair mass, lighter than the wall: stepped profile, lit nosings
  const pts = [[sx0, yb]]; for (let k = 0; k < n; k++) { pts.push([sx0 + k * tread, yb - (k + 1) * rise]); pts.push([sx0 + (k + 1) * tread, yb - (k + 1) * rise]); } pts.push([sx0 + n * tread, yb]);
  ashPoly(T, pts, { yb, seed: 53, base: 3.5, x0: sx0, x1: sx0 + n * tread, ch: 8, bw: 22 });
  for (let k = 0; k < n; k++) for (let x = sx0 + k * tread; x < sx0 + (k + 1) * tread; x++) { T.px(x, yb - (k + 1) * rise, at(St, 5.4)); T.px(x, yb - (k + 1) * rise + 1, at(St, 4.6)); }
  // the arch under the high end: 42 wide x 72 tall from the ground (the plinth is cut through), round head, a voussoir ring
  const ax = sx0 + 84, aw = 42, acx = ax + aw / 2, acy = yb - 72 + aw / 2; for (let y = yb - 72; y < yb; y++) for (let x = ax; x < ax + aw; x++) { const dx = x + 0.5 - acx, dy = acy - (y + 0.5); if (dy > 0 && dx * dx + dy * dy > (aw / 2) * (aw / 2)) continue; T.px(x, y, at(Dp, 0.4 + (yb - y) / 72 * 0.6 + (x > ax + aw - 4 ? 0.4 : 0))); }
  for (let y = yb - 72 - 5; y < yb; y++) for (let x = ax - 5; x < ax + aw + 5; x++) { const dx = x + 0.5 - acx, dy = acy - (y + 0.5), r = dy > 0 ? Math.hypot(dx, dy) : Math.abs(dx); if (r > aw / 2 && r <= aw / 2 + 5) { const ang = Math.atan2(Math.max(dy, 0), dx), seam = Math.abs(ang * 8 / Math.PI - Math.round(ang * 8 / Math.PI)) < 0.07 && dy > 0; T.px(x, y, at(St, 3.8 + (seam ? -1.8 : 0) + (r < aw / 2 + 1.5 ? -1 : 0) + (dx > 0 ? 0.5 : 0))); } }
  // a rail wall along the climb, 18 high, stepped with a lit cap
  for (let k = 0; k < n; k++) for (let x = sx0 + k * tread; x < sx0 + (k + 1) * tread; x++) for (let j = 0; j < 18; j++) { const y = yb - (k + 1) * rise - 18 + j; T.px(x, y, at(St, 3.2 + (j === 0 ? 1.8 : j < 3 ? 0.5 : j === 17 ? -1.5 : 0) + (x === sx0 + k * tread ? -0.8 : x === sx0 + (k + 1) * tread - 1 ? 0.7 : 0))); }
  slit(T, x0 + 22, yb - 66, 32, {}); slit(T, x1 - 30, yb - 66, 32, {}); });

// 11: a machicolated wall with a postern: murder-holes in a row, a round-headed postern, slit pair, soot under every hole
export const machWall = () => mk(360, 250, (T, W, H) => { const cx = 180, yb = H - 6, x0 = 14, x1 = W - 14, top = yb - 168;
  ash(T, x0, top + 9, x1, yb, { yb, seed: 61, base: 2.8, soot: [[x0 + 30, top + 14, 10, 60], [cx - 20, top + 14, 10, 40], [cx + 54, top + 14, 10, 70], [x1 - 40, top + 14, 10, 40]] });
  plinth(T, x0 - 3, x1 + 3, yb, 9); machHead(T, x0 + 2, x1 - 2, top, { off: 3 }); string(T, x0 - 2, x1 + 2, yb - 104, 4);
  doorway(T, cx - 70, yb, { w: 42, h: 72, head: 'round', jamb: 7 }); slit(T, cx + 10, yb - 56, 32, {}); crossSlit(T, cx + 70, yb - 56, 34, {}); slit(T, cx + 130, yb - 56, 32, {});
  slit(T, cx - 120, yb - 122, 32, {}); slit(T, cx + 40, yb - 128, 32, { lit: true }); slit(T, cx + 120, yb - 128, 32, {});
  // a rain spout from the parapet gutter
  for (let y = top + 14; y < top + 24; y++) for (let x = cx - 118; x < cx - 106; x++) T.px(x, y, at(St, 3.6 - (y - top - 14) * 0.15 - (x < cx - 114 ? 0.7 : 0))); });

// 12: the muster pole: a 190 pole on a stepped stone base, a long red pennant, a halyard cleat, a rope tied
export const musterPole = () => mk(130, 280, (T, W, H) => { const cx = 40, yb = H - 6;
  for (let k = 0; k < 3; k++) ash(T, cx - 40 + k * 8, yb - (k + 1) * 9, cx + 40 - k * 8, yb - k * 9, { yb: yb - k * 9, seed: 70 + k, base: 3 - k * 0.2, ch: 9, bw: 22 }); for (let x = cx - 40; x < cx + 40; x++) T.px(x, yb - 9, at(St, 4.4));
  pole(T, cx - 3, yb - 210, yb - 27, 6, { base: 2.7 }); ball(T, cx, yb - 214, 4, Ir, 3.4); for (let y = yb - 100; y < yb - 96; y++) for (let x = cx + 3; x < cx + 8; x++) T.px(x, y, at(Wd, 3));
  streamer(T, cx + 3, yb - 204, 66, 20, 1, { ph: 0.4 }); for (let y = yb - 96; y < yb - 27; y++) T.px(cx + 8 + Math.round(Math.sin(y / 12) * 0.8), y, at(Bk, 3.2));
  band(T, cx - 4, yb - 40, cx + 4, yb - 36, {}); band(T, cx - 4, yb - 120, cx + 4, yb - 116, {}); }, { minW: 130 });

// 13: three pennant poles on one plinth: 168, 200 and 184 tall, one blue-grey streamer between two red
export const pennantPoles = () => mk(180, 270, (T, W, H) => { const cx = 90, yb = H - 6;
  ash(T, cx - 70, yb - 12, cx + 70, yb, { yb, seed: 81, base: 3, ch: 12, bw: 34 }); for (let x = cx - 70; x < cx + 70; x++) T.px(x, yb - 12, at(St, 4.6)); ash(T, cx - 62, yb - 22, cx + 62, yb - 12, { yb: yb - 12, seed: 82, base: 3.2, ch: 10, bw: 28 });
  for (let x = cx - 62; x < cx + 62; x++) T.px(x, yb - 22, at(St, 4.8));
  for (const [px, h, dir, R, b, ph] of [[cx - 44, 168, 1, Cp, 2.4, 0.2], [cx, 200, -1, Sk, 3.6, 1.0], [cx + 44, 184, -1, Cp, 2.2, 2.0]]) { pole(T, px - 2, yb - 22 - h, yb - 22, 5, { base: 2.7 }); ball(T, px, yb - 26 - h, 3, Ir, 3.2); streamer(T, px + (dir > 0 ? 2 : -2), yb - 16 - h, 40, 16, dir, { R, base: b, ph }); band(T, px - 3, yb - 34, px + 4, yb - 30, {}); } });

// 14: the well house: a stone kerb 30 high, two oak posts 108 tall, a windlass roller with a crank and rope, a small gabled slate hood
export const wellHouse = () => mk(170, 200, (T, W, H) => { const cx = 85, yb = H - 6, kw = 72, x0 = cx - kw / 2, x1 = cx + kw / 2;
  cinders(T, x0 - 24, x1 + 24, yb, 4); ash(T, x0, yb - 30, x1, yb, { yb, seed: 91, base: 3.2, ch: 10, bw: 18 }); string(T, x0 - 3, x1 + 3, yb - 33, 4, { base: 3.6 });
  post(T, x0 + 2, yb - 108, yb - 33, 7, { base: 3.3 }); post(T, x1 - 9, yb - 108, yb - 33, 7, { base: 3.3 }); beam(T, x0 - 2, yb - 112, x1 + 2, 6, { base: 3.4 });
  for (const [a, dir] of [[x0 + 2, 1], [x1 - 2, -1]]) for (let k = 0; k < 16; k++) T.px(a + dir * k, yb - 94 + k * (dir > 0 ? 0 : 0) + (k > 8 ? 0 : 0), at(Wd, 0)); // (brace lines are cut as shadow slots)
  gable(T, cx, yb - 112, 42, 22, (x, y) => slateColor(x, y, { yb: yb - 112, base: 2.6 }), { base: 2.8 }); beam(T, x0 + 8, yb - 70, x1 - 8, 9, { base: 2.5 });
  for (let j = 0; j < 9; j++) for (let i = 0; i < 4; i++) T.px(x1 - 4 + i, yb - 70 + j, at(Ir, 2 + (j === 0 ? 1.4 : 0))); band(T, x1 - 2, yb - 68, x1 + 14, yb - 65, {}); band(T, x1 + 12, yb - 65, x1 + 16, yb - 48, {}); // the crank
  for (let y = yb - 61; y < yb - 36; y++) for (let x = cx - 1; x <= cx; x++) T.px(x, y, at(Bk, 3.8 - (x > cx - 1 ? 0 : 0.8)));
  // the bucket: oak, hooped, hanging at the rope's end
  for (let j = 0; j < 12; j++) for (let i = -6; i < 6; i++) T.px(cx + i, yb - 38 + j, at(Wd, j === 0 ? 4.2 : j === 4 || j === 9 ? 1.2 : 2.6 + (i > 2 ? 0.9 : i < -4 ? -0.9 : 0))); });

// 15: the pump and trough: a stone trough 78 long, 22 high, the pump column 106 tall with a spout and a swung lever, a bucket
export const pumpTrough = () => mk(190, 150, (T, W, H) => { const cx = 95, yb = H - 6;
  cinders(T, cx - 90, cx + 90, yb, 4); ash(T, cx - 90, yb - 24, cx - 8, yb, { yb, seed: 95, base: 3.1, ch: 12, bw: 20 }); string(T, cx - 93, cx - 5, yb - 27, 4, { base: 3.6 });
  for (let y = yb - 24; y < yb - 17; y++) for (let x = cx - 84; x < cx - 14; x++) T.px(x, y, at(Dp, 0.6 + (x < cx - 80 ? 0 : 0.4))); for (let x = cx - 84; x < cx - 14; x++) T.px(x, yb - 17, at(Sk, 3));
  // the pump: a square oak post with iron bands, a bonnet, a spout over the trough, a lever
  post(T, cx + 22, yb - 108, yb, 12, { base: 3.1 }); for (const y of [yb - 96, yb - 62, yb - 28]) band(T, cx + 21, y, cx + 35, y + 4, { rivets: 6 });
  for (let j = 0; j < 6; j++) for (let i = -2; i < 16; i++) T.px(cx + 20 + i, yb - 114 + j, at(Ir, j === 0 ? 3.4 : j > 3 ? 1.2 : 2.2));
  band(T, cx - 12, yb - 64, cx + 22, yb - 60, {}); band(T, cx - 12, yb - 60, cx - 8, yb - 50, {}); band(T, cx + 36, yb - 100, cx + 62, yb - 97, {}); for (let k = 0; k < 8; k++) band(T, cx + 56 + k, yb - 97 + k * 4 - 0, cx + 60 + k, yb - 93 + k * 4, {}); post(T, cx + 56, yb - 100, yb - 70, 4, { base: 2.4 });
  for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) T.px(cx + 52 + i, yb - 12 + j, at(Wd, j === 0 ? 4 : j === 5 ? 1.2 : 2.6 + (i > 8 ? 0.8 : i < 2 ? -0.8 : 0))); });

// 16: the powder store: squat, double-buttressed, a low roof, a doorway 72 x 42 with iron plate left bare, louvre vents; walls thick
export const powderStore = () => mk(260, 180, (T, W, H) => { const cx = 130, yb = H - 6, w = 150, x0 = cx - w / 2, x1 = cx + w / 2, top = yb - 92;
  ash(T, x0, top, x1, yb, { yb, seed: 101, base: 2.8, soot: [[x0 + 30, top + 4, 8, 30]] }); plinth(T, x0 - 3, x1 + 3, yb, 9); string(T, x0 - 5, x1 + 5, top - 2, 5);
  // buttresses: three stepped tiers at each end and the middle of the wall's length
  for (const bx of [x0 - 10, x1 + 2]) for (let k = 0; k < 3; k++) ash(T, bx + (bx < cx ? k * 2 : -k * 2) + (k ? 0 : 0), yb - 34 - k * 22 - 2, bx + 14 - (bx < cx ? 0 : 0), yb - 34 * 0 - k * 0, { yb, seed: 110 + k, base: 3.1 + k * 0.1, ch: 10, bw: 16, x0: bx, x1: bx + 14 });
  doorway(T, cx, yb, { w: 42, h: 72, head: 'flat', jamb: 7 });
  for (const sx of [x0 + 24, x1 - 24]) { for (let y = top + 18; y < top + 34; y++) for (let x = sx - 8; x < sx + 8; x++) T.px(x, y, ((y - top - 18) % 4 < 2) ? at(Dp, 0.4) : at(St, 2.4 + (x > sx ? 0.5 : 0))); string(T, sx - 9, sx + 9, top + 16, 2); }
  // a flat lead roof with a low parapet and two vent cowls
  for (let y = top - 20; y < top - 2; y++) for (let x = x0 - 6; x < x1 + 6; x++) T.px(x, y, at(Dp, 2.8 + (y === top - 20 ? 1.4 : y > top - 6 ? -0.5 : 0) + (x >= x1 + 4 ? 0.6 : 0))); for (const vx of [cx - 34, cx + 34]) for (let j = 0; j < 12; j++) for (let i = 0; i < 14; i++) { const t = j / 12, ww = 3 + Math.round(t * 5); if (Math.abs(i - 7) <= ww) T.px(vx + i, top - 32 + j, at(Ir, 2 + (i > 8 ? 1.1 : -0.3))); } });

// 17: the stable and farrier's lean-to: a stone footing 26 and boarding to 88, a stable doorway 72 x 44, a hay hatch, a shed roof in slate
export const stableLeanto = () => mk(280, 160, (T, W, H) => { const cx = 140, yb = H - 6, w = 236, x0 = cx - w / 2, x1 = cx + w / 2, top = yb - 88;
  cinders(T, x0 - 6, x1 + 6, yb, 5);
  ash(T, x0, yb - 26, x1, yb, { yb, seed: 121, base: 2.9, ch: 13, bw: 28 }); plinth(T, x0, x1, yb, 6); planks(T, x0, top, x1, yb - 26, { pw: 10, seed: 3, base: 3.0 }); beam(T, x0 - 1, yb - 29, x1 + 1, 4, { base: 3.4 });
  for (const px of [x0, cx - 36, cx + 30, x1 - 6]) post(T, px, top, yb - 26, 6, { base: 3.5 }); beam(T, x0 - 2, top - 2, x1 + 2, 6, { base: 3.5 });
  doorway(T, cx - 4, yb, { w: 44, h: 72, head: 'flat', jamb: 7, stoop: false, R: Wd, base: 3.2 }); // a timber frame
  for (let y = top + 8; y < top + 30; y++) for (let x = x1 - 70; x < x1 - 40; x++) T.px(x, y, at(Dp, 0.6 + (y - top - 8) / 22 * 0.4)); beam(T, x1 - 72, top + 5, x1 - 38, 4, { base: 3.5 }); for (let k = 0; k < 4; k++) for (let i = 0; i < 6; i++) T.px(x1 - 66 + k * 8 + i, top + 30 + (i % 2), at(Ea, 4));
  // the shed roof: a 20 high slate band, deep eave
  for (let y = top - 22; y < top - 2; y++) for (let x = x0 - 8; x < x1 + 8; x++) T.px(x, y, slateColor(x, y, { yb: top - 2, base: 2.7 })); for (let x = x0 - 8; x < x1 + 8; x++) { T.px(x, top - 22, at(Dp, 4.4)); T.px(x, top - 2, at(Dp, 0.8)); }
  // an anvil block and a water trough at the farrier's end
  ash(T, x0 + 8, yb - 22, x0 + 36, yb, { yb, seed: 124, base: 3.4, ch: 11, bw: 14 }); for (let j = 0; j < 8; j++) for (let i = 0; i < 24; i++) T.px(x0 + 10 + i, yb - 30 + j, at(Ir, j === 0 ? 3.6 : j > 5 ? 1 : 2.2)); lantern(T, cx + 58, top + 24, {}); bracket(T, cx + 50, top + 16, 8, 4, 1); });

export const B = [
  { k: 'barracks_block', title: 'Barracks front: two stone storeys, one door, rows of barred windows, hip roof and stacks', paint: barracks },
  { k: 'sally_port_wall', title: 'Sally-port: a round-headed postern 72 x 44 under an iron tie-bar', paint: sallyPort },
  { k: 'wallwalk_stair', title: 'Wall-walk stair: eight treads of 16 climbing the wall to the walk door, parapet stepped, arch beneath', paint: wallwalkStair },
  { k: 'machicolated_wall', title: 'Machicolated wall with a postern and slits', paint: machWall },
  { k: 'muster_flagpole', title: 'Muster ground flagpole on a stepped base, long pennant', paint: musterPole },
  { k: 'pennant_pole_group', title: 'Three pennant poles of differing height on a plinth', paint: pennantPoles },
  { k: 'well_house', title: 'Well house: kerb, windlass and crank, bucket, slate hood on 108 posts', paint: wellHouse },
  { k: 'pump_trough', title: 'Water trough and an iron-banded pump', paint: pumpTrough },
  { k: 'powder_store', title: 'Powder store: squat and buttressed, a plain doorway 72, vent cowls', paint: powderStore },
  { k: 'stable_leanto', title: 'Stable and farrier lean-to: boarding on a stone footing, a doorway, a hay hatch', paint: stableLeanto },
];

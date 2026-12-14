// Barbican bgobj, part C: the toll wagon, the watch chapel, the bell turret, the beacon stack, the keeper's lodge, the cart shed, the drawbridge winch
// housing, the portcullis chamber cutaway, the guard-post arcade, the sentry box, the hoarded wall, a repaired breach, the toll cairn and a bridge pier.
import { mk, St, Dp, Ir, Wd, Bk, Ea, Fl, Gd, Sk, Cp, Wx, Gs, at, hash, vnoise, lit, ash, ashPoly, ashColor, string, plinth, soot, rust, merlons, corbels, machHead, slit, crossSlit, win, doorway, passage, portcullis, chain, wheel, ratchet, pawl, pulley, band, bracket, lantern, planks, post, beam, hipRoof, gable, slateColor, chimney, cinders, pole, streamer, ball, barrel, Img } from './_bgobj_kit.mjs';

// 18: the toll wagon: bed at 36, 140 long, side boards, a hooped canvas canopy to 84, two spoked wheels 42 across, a shaft on the left
export const tollWagon = () => mk(280, 140, (T, W, H) => { const cx = 150, yb = H - 6, bw = 140, x0 = cx - bw / 2, x1 = cx + bw / 2;
  cinders(T, x0 - 60, x1 + 30, yb, 4);
  // the canopy: elliptical in section, wax-canvas with ribs every 16
  const cy0 = yb - 58, rh = 26; for (let x = x0 + 4; x < x1 - 4; x++) { const u = (x - cx) / (bw / 2 - 4), top = Math.round(cy0 - rh * Math.sqrt(Math.max(0, 1 - u * u * u * u))); for (let y = top; y < cy0; y++) { const rib = (x - x0) % 16 < 2; let t = 2.7 + (u > 0.55 ? 0.9 : u < -0.6 ? -0.7 : 0.1) + (y - top < 2 ? 0.8 : 0) - (y > cy0 - 4 ? 0.5 : 0); T.px(x, y, at(St, 3.6 + (t - 2.7) * 1.2 - (rib ? 1.0 : 0))); } }
  for (let x = x0 + 4; x < x1 - 4; x += 16) { const u = (x - cx) / (bw / 2 - 4), top = Math.round(cy0 - rh * Math.sqrt(Math.max(0, 1 - u * u * u * u))); T.px(x, top - 1, at(Wd, 4)); }
  // the body: side boards 22 tall over a stout bed rail, iron corner straps
  planks(T, x0, yb - 58, x1, yb - 36, { pw: 16, horiz: true, seed: 17, base: 2.8 }); beam(T, x0 - 3, yb - 38, x1 + 3, 6, { base: 3.4 }); beam(T, x0 - 3, yb - 60, x1 + 3, 3, { base: 3.4 });
  for (const sx of [x0 + 2, x1 - 7]) band(T, sx, yb - 58, sx + 5, yb - 36, {}); band(T, cx - 3, yb - 58, cx + 2, yb - 36, {});
  // axle blocks and wheels 42 across, iron-shod
  for (const wx of [cx - 40, cx + 40]) { wheel(T, wx, yb - 21, 21, { spokes: 10, tyre: 4, hub: 5, band: true, rot: 0.3, sw: 1.3 }); }
  // the shaft: a pole running from under the bed out to the ground, a chain yoke
  for (let i = 0; i < 70; i++) { const x = x0 - i, y = yb - 40 + Math.round(i * 0.45); for (let j = 0; j < 4; j++) T.px(x, y + j, at(Wd, j === 0 ? 3.8 : j === 3 ? 1.4 : 2.6)); }
  // a toll chest roped on the tail, and tally cuts on the rear board
  for (let j = 0; j < 14; j++) for (let i = 0; i < 20; i++) T.px(x1 + 2 + i, yb - 50 + j, at(Wd, j < 2 ? 4 : 2.2 + (i > 16 ? 0.8 : 0))); band(T, x1 + 2, yb - 46, x1 + 22, yb - 44, {}); band(T, x1 + 2, yb - 40, x1 + 22, yb - 38, {}); });

// 19: the chapel of the watch: a stone nave front with a gable, two lancets, a plain porch (door 72) with a hanging lamp at 96, a finial stone cross-less
export const chapelWatch = () => mk(260, 250, (T, W, H) => { const cx = 130, yb = H - 6, w = 176, x0 = cx - w / 2, x1 = cx + w / 2, eave = yb - 104, rise = 54;
  ash(T, x0, eave - 6, x1, yb, { yb, seed: 141, base: 2.9, soot: [[x0 + 24, eave, 10, 50], [x1 - 22, eave, 10, 50]] }); plinth(T, x0 - 3, x1 + 3, yb, 8);
  gable(T, cx, eave, w / 2 + 3, rise, (x, y) => ashColor(x, y, { yb: eave, seed: 142, base: 3.0, x0, x1, bw: 22 }), { base: 2.8 });
  ball(T, cx, eave - rise - 3, 4, St, 4); string(T, x0 - 4, x1 + 4, eave - 8, 4, { base: 3.7 });
  // an oculus in the gable
  for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d <= 9) T.px(cx + x, eave - 28 + y, d > 6.5 ? at(St, 3.6 + (x - y > 5 ? 1 : x - y < -5 ? -1.5 : 0)) : at(Dp, 1 + (y > 0 ? 0.4 : 0))); }
  for (const sx of [cx - 62, cx + 62]) slit(T, sx, yb - 40, 46, { nw: 14, sw: 8 });
  // the porch: a gabled projection 74 wide over the door, two oak posts, a bench, a lamp at 96
  const px0 = cx - 37, px1 = cx + 37, ph = 86; for (let y = yb - ph; y < yb; y++) for (let x = px0; x < px1; x++) T.px(x, y, at(Dp, 0.6 + (x >= px1 - 2 ? 0.5 : 0)));
  doorway(T, cx, yb, { w: 42, h: 72, head: 'round', jamb: 7, stoop: true, base: 3.1 });
  for (const sx of [px0 - 6, px1]) post(T, sx, yb - ph - 2, yb, 7, { base: 3.4 }); beam(T, px0 - 8, yb - ph - 6, px1 + 8, 6, { base: 3.6 });
  gable(T, cx, yb - ph - 6, 46, 24, (x, y) => slateColor(x, y, { yb: yb - ph - 6, base: 2.6 }), { base: 2.8 });
  lantern(T, px1 - 12, yb - ph + 6, {}); for (let y = yb - ph - 2; y < yb - ph - 4 + 0; y++) {} for (let y = yb - ph; y < yb - ph + 1; y++) T.px(px1 - 12, y, at(Ir, 2)); });

// 20: a gable end with a bell turret on its apex: a stone wall with a doorway, a clock-less gable, a little arched louvre holding a bell, a slate spire
export const bellTurret = () => mk(180, 270, (T, W, H) => { const cx = 90, yb = H - 6, w = 118, x0 = cx - w / 2, x1 = cx + w / 2, eave = yb - 90, rise = 52;
  ash(T, x0, eave - 6, x1, yb, { yb, seed: 151, base: 2.9, soot: [[x1 - 18, eave, 10, 40]] }); plinth(T, x0 - 3, x1 + 3, yb, 8); gable(T, cx, eave, w / 2 + 3, rise, (x, y) => ashColor(x, y, { yb: eave, seed: 152, base: 3.0, x0, x1, bw: 22 }), { base: 2.8 });
  doorway(T, cx, yb, { w: 42, h: 72, head: 'flat', jamb: 7 }); slit(T, cx, eave - 20, 26, { nw: 12 });
  // the turret: a stone base 34 x 18, then an open louvre 24 wide with a bell, then a pyramid spire
  const ty = eave - rise - 4; ash(T, cx - 17, ty - 18, cx + 17, ty, { yb: ty, seed: 153, base: 3.2, ch: 9, bw: 14 }); string(T, cx - 20, cx + 20, ty - 20, 4);
  for (let y = ty - 56; y < ty - 20; y++) for (let x = cx - 12; x < cx + 12; x++) { const inA = y > ty - 44 || Math.hypot(x + 0.5 - cx, y - (ty - 44)) < 12; if (inA) T.px(x, y, at(Dp, 0.8 + (x > cx + 6 ? 0.6 : 0))); }
  post(T, cx - 16, ty - 56, ty - 20, 4, { R: St, base: 3 }); post(T, cx + 12, ty - 56, ty - 20, 4, { R: St, base: 3.4 });
  for (let j = 0; j < 14; j++) { const hw = 3 + Math.round(j * 0.55); for (let i = -hw; i <= hw; i++) T.px(cx + i, ty - 46 + j, at(Ir, 2.6 + (i > hw * 0.3 ? 1.2 : i < -hw * 0.5 ? -0.8 : 0) + (j === 0 ? 0.8 : 0))); } for (let i = -1; i <= 1; i++) T.px(cx + i, ty - 31, Dp[0]);
  T.poly([[cx - 17, ty - 56], [cx, ty - 92], [cx + 17, ty - 56]], (x, y) => slateColor(x, y, { yb: ty - 56, base: 2.6, lit: x > cx ? 0.6 : 0 })); ball(T, cx, ty - 94, 3, Ir, 3.4); });

// 21: a watch-fire beacon: a battered stone stack 150 tall with a stair of iron staples, a corbelled platform, an iron cresset basket on a pole (flame anchored)
export const beaconStack = () => mk(140, 260, (T, W, H) => { const cx = 70, yb = H - 6, top = yb - 140;
  ashPoly(T, [[cx - 30, yb], [cx - 22, yb - 60], [cx - 20, top], [cx + 20, top], [cx + 22, yb - 60], [cx + 30, yb]], { x0: cx - 30, x1: cx + 30, yb, seed: 161, base: 2.9, ch: 10, bw: 20, soot: [[cx + 10, top + 4, 10, 50]] });
  plinth(T, cx - 34, cx + 34, yb, 9); string(T, cx - 28, cx + 28, top - 2, 5, { base: 3.7 }); for (let x = cx - 26; x < cx + 26; x += 10) for (let y = top + 3; y < top + 8; y++) for (let i = 0; i < 6; i++) T.px(x + i, y, at(St, 2.2 + i * 0.1));
  for (let y = yb - 120; y < yb - 12; y += 12) { band(T, cx + 18, y, cx + 28, y + 2, {}); }
  // the cresset: a pole, a basket of 7 bars, rim ring; flames above it
  for (let y = top - 36; y < top - 2; y++) for (let i = 0; i < 4; i++) T.px(cx - 2 + i, y, at(Ir, 1.6 + (i > 2 ? 1.4 : 0)));
  for (let j = 0; j < 22; j++) { const w = 20 - Math.round(j * 0.55); for (let i = -w; i <= w; i++) { const bar = Math.abs(i) % 5 === 0 || j === 0 || j === 21 || j === 11; if (bar) T.px(cx + i, top - 56 + j, at(Ir, 2 + (i > 0 ? 1.1 : -0.3) + (j === 0 ? 1.2 : 0))); else if (j > 0) T.px(cx + i, top - 56 + j, Dp[0]); } }
  for (let j = 0; j < 4; j++) for (let i = -12; i <= 12; i++) { if (j < 2) T.px(cx + i, top - 58 + j, at(Ir, j ? 1.2 : 3.4)); } T.flames.push([cx, top - 56]); T.flames.push([cx - 8, top - 54]); T.flames.push([cx + 8, top - 54]); }, { minW: 100 });

// 22: the gate-keeper's lodge: two storeys of stone, a gable end with a stack, a door, a window below and a lit pane above, a notice board
export const keeperLodge = () => mk(190, 250, (T, W, H) => { const cx = 95, yb = H - 6, w = 130, x0 = cx - w / 2, x1 = cx + w / 2, s1 = yb - 90, eave = s1 - 84, rise = 48;
  ash(T, x0, eave - 6, x1, yb, { yb, seed: 171, base: 2.9, soot: [[x0 + 18, eave + 4, 8, 40], [x1 - 22, eave + 4, 8, 36]] }); plinth(T, x0 - 3, x1 + 3, yb, 8); string(T, x0 - 3, x1 + 3, s1 - 3, 5);
  gable(T, cx, eave, w / 2 + 3, rise, (x, y) => ashColor(x, y, { yb: eave, seed: 172, base: 3.0, x0, x1 }), { base: 2.7 }); chimney(T, x1 - 30, eave - rise + 10, eave - 24, 16);
  doorway(T, x0 + 36, yb, { w: 42, h: 72, head: 'flat', jamb: 7 }); win(T, x1 - 44, yb - 72, 22, 32, { bars: true }); win(T, cx - 11, eave + 20, 22, 30, { lit: true, bars: true }); win(T, x1 - 36, eave + 20, 14, 24, { bars: true });
  // a notice board by the door: a plank panel with tiny strips of writing
  for (let y = yb - 62; y < yb - 30; y++) for (let x = x0 - 24 + 0; x < x0 - 4; x++) T.px(x, y, at(Wd, 2.8 + (y === yb - 62 ? 1 : 0) + (x > x0 - 8 ? 0.6 : 0))); for (let k = 0; k < 4; k++) for (let x = x0 - 22; x < x0 - 7; x += 1) if (hash(x, k, 3) > 0.15) T.px(x, yb - 58 + k * 7, at(Wx, 3.4)); });

// 23: the cart shed: open front on four oak posts 104 tall, slate roof, a dark bay with a hand cart standing inside
export const cartShed = () => mk(300, 190, (T, W, H) => { const cx = 150, yb = H - 6, w = 250, x0 = cx - w / 2, x1 = cx + w / 2, eave = yb - 100;
  cinders(T, x0 - 6, x1 + 6, yb, 5); for (let y = eave + 4; y < yb - 3; y++) for (let x = x0 + 6; x < x1 - 6; x++) T.px(x, y, at(Dp, 0.6 + (yb - y) / 100 * 0.8 + (x > x1 - 14 ? 0.5 : 0)));
  // the cart in the bay: a bed at 30, a wheel 30 across, two shafts propped up
  const cc = cx - 10; for (let j = 0; j < 8; j++) for (let i = -44; i < 44; i++) T.px(cc + i, yb - 34 + j, at(Wd, j === 0 ? 3.0 : 1.6 + (i > 38 ? 0.6 : 0))); wheel(T, cc, yb - 15, 15, { spokes: 8, tyre: 3, hub: 4, rot: 0.2, sw: 1 }); for (let i = 0; i < 40; i++) T.px(cc - 44 - i, yb - 34 + Math.round(i * 0.55), at(Wd, 2)); for (let i = 0; i < 40; i++) T.px(cc - 44 - i, yb - 33 + Math.round(i * 0.55), at(Wd, 1.4));
  for (let k = 0; k < 4; k++) post(T, [x0, cx - 76, cx + 66, x1 - 8][k], eave, yb - 3, 8, { base: 3.3 }); beam(T, x0 - 4, eave - 3, x1 + 4, 8, { base: 3.5 }); for (const bx of [cx - 76, cx + 66]) for (let k = 0; k < 14; k++) { T.px(bx - 4 - k, eave + 8 + k, at(Wd, 2)); T.px(bx - 3 - k, eave + 8 + k, at(Wd, 2.6)); }
  hipRoof(T, x0 - 8, x1 + 8, eave - 4, 30, 18, {}); lantern(T, x1 - 30, eave + 16, {}); });

// 24: the drawbridge-chain winch housing: a stone block with a great round recess holding the iron drum flange, a ratchet and pawl, two chains up through slots, a counterweight
export const chainWinch = () => mk(300, 260, (T, W, H) => { const cx = 150, yb = H - 6, w = 250, x0 = cx - w / 2, x1 = cx + w / 2, top = yb - 170;
  ash(T, x0, top, x1, yb, { yb, seed: 181, base: 2.8, soot: [[x0 + 28, top + 4, 12, 60], [x1 - 40, top + 4, 12, 50]] }); plinth(T, x0 - 3, x1 + 3, yb, 9); string(T, x0 - 3, x1 + 3, top - 1, 5, { base: 3.7 }); string(T, x0 - 3, x1 + 3, yb - 56, 4);
  for (const sx of [cx - 62, cx + 62]) for (let y = top + 6; y < top + 34; y++) for (let x = sx - 6; x < sx + 6; x++) T.px(x, y, x < sx - 3 ? Dp[1] : Dp[0]);
  const rx = cx - 14, ry = yb - 84, R = 42; for (let y = -R - 6; y <= R + 6; y++) for (let x = -R - 6; x <= R + 6; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d <= R) T.px(rx + x, ry + y, at(Dp, 0.8 + (d / R) * 0.6 + (x > 18 ? 0.4 : 0))); else if (d <= R + 6) { const ang = Math.atan2(y, x), seam = Math.abs(ang * 10 / Math.PI - Math.round(ang * 10 / Math.PI)) < 0.06; T.px(rx + x, ry + y, at(St, 3.2 + (seam ? -1.8 : 0) + (x - y > 22 ? 0.8 : 0) + (d < R + 1.5 ? -1.2 : 0))); } }
  // the drum seen end-on: an iron flange 52 across with spokes and bolts, a ratchet ring on its axle, and the pawl dropping onto the teeth
  wheel(T, rx, ry, 26, { spokes: 6, tyre: 4, iron: true, hub: 5, rot: 0.15, sw: 1.6 }); for (let k = 0; k < 12; k++) { const a = k * Math.PI * 2 / 12 + 0.2; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) T.px(Math.round(rx + Math.cos(a) * 23) + i, Math.round(ry + Math.sin(a) * 23) + j, at(Ir, 3.7)); }
  ratchet(T, rx, ry, 14, 12); pawl(T, rx + 26, ry - 34, rx + 8, ry - 17);
  chain(T, cx - 62, top + 22, ry - 30); chain(T, cx + 62, top + 22, yb - 70); for (let j = 0; j < 30; j++) for (let i = 0; i < 24; i++) T.px(cx + 50 + i, yb - 70 + j + 0, at(Ir, j === 0 ? 3.6 : j > 27 ? 0.8 : 2 + (i > 20 ? 1 : i < 3 ? -0.8 : 0))); rust(T, cx + 54, yb - 60, 24, 3);
  band(T, cx + 56, yb - 74, cx + 68, yb - 70, { rivets: 6 }); doorway(T, x0 + 34, yb, { w: 42, h: 72, head: 'flat', jamb: 7 }); });

// 25: the portcullis chamber, cut away: the passage arch below, the chamber over it open like a cut model with the raised grid (79 x 104, teeth at its foot) hung on two chains to a beam and pulleys
export const portChamber = () => mk(300, 330, (T, W, H) => { const cx = 150, yb = H - 6, w = 230, x0 = cx - w / 2, x1 = cx + w / 2, PH = 108, floorY = yb - PH - 12, cutTop = floorY - 150, top = cutTop - 14;
  ash(T, x0, top, x1, yb, { yb, seed: 191, base: 2.8, soot: [[x0 + 24, top + 8, 12, 60], [x1 - 24, floorY + 6, 10, 50]] }); plinth(T, x0 - 3, x1 + 3, yb, 9); string(T, x0 - 3, x1 + 3, top - 1, 5, { base: 3.8 }); merlons(T, x0, x1, top - 1, { off: 4 });
  passage(T, cx, yb, 79, PH, { ring: 10 }); for (let y = floorY - 2; y < floorY + 1; y++) for (let x = cx - 60; x < cx + 60; x++) T.px(x, y, at(St, 4.4));
  // the cut: a 120 x 150 hollow, deep violet, with a lit left face (the cut stone) and a floor slab with the slot
  const cx0 = cx - 60, cx1 = cx + 60; for (let y = cutTop; y < floorY - 2; y++) for (let x = cx0; x < cx1; x++) T.px(x, y, at(Dp, 1.2 - (y - cutTop) / 150 * 0.3 + (x < cx0 + 4 ? -0.8 : 0) + (x >= cx1 - 3 ? 0.5 : 0) + (vnoiseF(x, y))));
  for (let y = cutTop - 2; y < floorY; y++) { T.px(cx0 - 1, y, at(St, 1.6)); T.px(cx1, y, at(St, 4.6)); } for (let x = cx0 - 1; x <= cx1; x++) { T.px(x, cutTop - 2, at(St, 4.8)); T.px(x, cutTop - 1, at(St, 1.4)); }
  for (let y = floorY - 8; y < floorY - 2; y++) for (let x = cx - 8; x < cx + 8; x++) T.px(x, y, Dp[0]);
  // the grooves: stone jamb strips and 5 wide dark slots either side of the grid, floor to head
  for (const sd of [-1, 1]) for (let y = cutTop; y < floorY - 2; y++) { const gx = sd < 0 ? cx - 40 - 6 : cx + 39 + 1; for (let i = 0; i < 5; i++) T.px(gx + i, y, i === 0 ? Dp[1] : Dp[0]); const jx = sd < 0 ? gx - 4 : gx + 5; for (let i = 0; i < 4; i++) T.px(jx + i, y, at(St, 2.6 + (i === 3 ? 0.9 : i === 0 ? -0.8 : 0))); }
  // the grid, 79 wide, raised; its teeth end 8 over the floor slot
  portcullis(T, cx - 40, floorY - 8 - 104, 79, 104, { rust: true, dark: true });
  // beam, two pulleys and the winch drum end on the right
  beam(T, cx0 + 2, cutTop + 6, cx1 - 2, 8, { base: 3.0 }); for (const sx of [cx - 30, cx + 30]) { pulley(T, sx, cutTop + 22, 7); chain(T, sx, cutTop + 28, floorY - 8 - 98); }
  for (let j = 0; j < 22; j++) for (let i = 0; i < 12; i++) T.px(cx1 - 14 + i, cutTop + 14 + j, at(Wd, 1.6 + (i > 8 ? 0.8 : 0) + (j % 6 === 0 ? -0.6 : 0))); soot(T, cx, cutTop - 1, 12, 24, 0.9);
  slit(T, x0 + 36, floorY + 36, 32, {}); slit(T, x1 - 36, floorY + 36, 32, { lit: true }); });
const vnoiseF = (x, y) => (hash(x >> 2, y >> 2, 3) - 0.5) * 0.6;

// 26: the guard-post arcade: three round arches 56 wide on piers 22, each over a dark bay with a bench; a string course and a parapet with a lit coping
export const guardArcade = () => mk(310, 150, (T, W, H) => { const cx = 155, yb = H - 6, aw = 56, pier = 22, n = 3, w = n * aw + (n + 1) * pier, x0 = cx - w / 2, x1 = cx + w / 2, spr = yb - 46, top = yb - 108;
  ash(T, x0, top, x1, yb, { yb, seed: 201, base: 2.9 }); plinth(T, x0 - 3, x1 + 3, yb, 8); string(T, x0 - 3, x1 + 3, top - 4, 5, { base: 3.7 }); for (let x = x0; x < x1; x++) T.px(x, top - 5, at(St, 5));
  for (let k = 0; k < n; k++) { const ax = x0 + pier + k * (aw + pier), acx = ax + aw / 2;
    for (let y = spr - 40; y < yb - 8; y++) for (let x = ax - 10; x < ax + aw + 10; x++) { const dx = x + 0.5 - acx, dy = spr - (y + 0.5), e = dy > 0 ? Math.hypot(dx / (aw / 2), dy / 28) : Math.abs(dx) / (aw / 2);
      if (e <= 1) T.px(x, y, at(Dp, 0.7 + (yb - y) / 72 * 0.5 + (x > ax + aw - 4 ? 0.5 : 0)));
      else if (dy > 0 && e <= 1.3) { const ang = Math.atan2(dy, dx), seam = Math.abs(ang * 9 / Math.PI - Math.round(ang * 9 / Math.PI)) < 0.07; T.px(x, y, at(St, 3.6 + (seam ? -1.8 : 0) + (e < 1.06 ? -1 : 0) + (dx > 12 ? 0.5 : 0))); } }
    // the bench: a plank 40 long at 20 on two legs, a rack of two pikes behind
    for (let j = 0; j < 4; j++) for (let i = 0; i < 40; i++) T.px(acx - 20 + i, yb - 22 + j, at(Wd, j === 0 ? 4 : 2.2 + (i > 36 ? 0.7 : 0))); for (const lx of [acx - 17, acx + 14]) post(T, lx, yb - 18, yb - 8, 4, { base: 2.6 });
    for (const lx of [acx - 12, acx + 10]) { for (let y = yb - 60; y < yb - 8; y++) { T.px(lx, y, at(Wd, 1.4)); T.px(lx + 1, y, at(Wd, 2.6)); } for (let y = 0; y < 8; y++) { const hw = y < 4 ? 1 : 0; for (let i = -hw; i <= hw + 1; i++) T.px(lx + i, yb - 68 + y, at(Ir, 3 + (i > 0 ? 1 : 0))); } } }
  });

// 27: the sentry box: a pale-oak box 46 wide, a hooded gabled top at 88, the doorway 68 x 34 dark, on a stone mounting block, with a lamp pole 104 beside it
export const sentryBox = () => mk(130, 150, (T, W, H) => { const cx = 50, yb = H - 6, bw = 48, x0 = cx - bw / 2, x1 = cx + bw / 2;
  cinders(T, x0 - 24, x1 + 54, yb, 4); ash(T, x0 - 4, yb - 8, x1 + 4, yb, { yb, seed: 211, base: 3.1, ch: 8, bw: 20 }); for (let x = x0 - 4; x < x1 + 4; x++) T.px(x, yb - 8, at(St, 4.8));
  planks(T, x0, yb - 80, x1, yb - 8, { pw: 8, seed: 14, base: 2.9 }); for (let y = yb - 76; y < yb - 8; y++) for (let x = x0 + 7; x < x1 - 7; x++) T.px(x, y, at(Dp, 0.6 + (x < x0 + 10 ? 0 : 0.5) + (y < yb - 70 ? 0.6 : 0)));
  post(T, x0 - 2, yb - 84, yb - 8, 5, { base: 3.5 }); post(T, x1 - 3, yb - 84, yb - 8, 5, { base: 3.5 }); beam(T, x0 - 2, yb - 84, x1 + 2, 4, { base: 3.6 });
  T.poly([[x0 - 8, yb - 84], [cx, yb - 104], [x1 + 8, yb - 84]], (x, y) => slateColor(x, y, { yb: yb - 84, base: 2.7, lit: x > cx ? 0.5 : 0 })); for (let k = 0; k <= 20; k++) { const xl = Math.round(x0 - 8 + (cx - x0 + 8) * k / 20), xr = Math.round(x1 + 8 - (x1 + 8 - cx) * k / 20); T.px(xl, yb - 84 - k, at(Wd, 2)); T.px(xr, yb - 84 - k, at(Wd, 4.2)); }
  // the lamp pole: a pole 104 tall with a bracket and a lantern; a bell on a hook halfway
  const lx = x1 + 34; pole(T, lx, yb - 112, yb - 8, 4, { base: 2.8 }); bracket(T, lx, yb - 104, 0, 0, 1); beam(T, lx - 18, yb - 112, lx + 2, 3, { base: 2.6 }); lantern(T, lx - 14, yb - 104, {}); ash(T, lx - 6, yb - 12, lx + 10, yb, { yb, seed: 212, base: 3.2, ch: 12, bw: 9 }); });

// 28: a hoarded wall: ashlar to 124, a timber gallery projecting above on brackets: plank front with firing slots, a shingle roof; one bay's boards missing
export const hoardedWall = () => mk(380, 240, (T, W, H) => { const cx = 190, yb = H - 6, x0 = 14, x1 = W - 14, wt = yb - 124, gy1 = wt - 4, gy0 = gy1 - 44;
  ash(T, x0, wt, x1, yb, { yb, seed: 221, base: 2.8, soot: [[x0 + 40, wt, 10, 50], [cx - 10, wt, 12, 60], [x1 - 60, wt, 10, 40]] }); plinth(T, x0 - 3, x1 + 3, yb, 9); string(T, x0 - 2, x1 + 2, wt - 2, 5, { base: 3.6 });
  doorway(T, cx + 80, yb, { w: 42, h: 72, head: 'flat', jamb: 7 }); slit(T, cx - 90, yb - 56, 32, {}); slit(T, cx - 20, yb - 56, 32, {}); slit(T, cx + 12, yb - 56, 32, { lit: true });
  // timber brackets: raked beams from the wall to the gallery, every 38
  for (let x = x0 + 12; x < x1 - 14; x += 38) { for (let k = 0; k < 18; k++) for (let j = 0; j < 5; j++) T.px(x + j, gy1 + 2 + k * 1 - (j > 2 ? 0 : 0), at(Wd, 2.6 + (j > 2 ? 0.8 : j < 1 ? -0.8 : 0))); }
  planks(T, x0 - 4, gy0 + 6, x1 + 4, gy1, { pw: 10, seed: 22, base: 2.9 }); beam(T, x0 - 6, gy1 - 3, x1 + 6, 7, { base: 3.5 }); beam(T, x0 - 6, gy0 + 4, x1 + 6, 5, { base: 3.5 });
  for (let x = x0 + 16; x < x1 - 20; x += 38) { for (let y = gy0 + 14; y < gy0 + 24; y++) for (let i = 0; i < 14; i++) T.px(x + i, y, at(Dp, 0.4 + (i > 11 ? 0.6 : 0))); for (let y = gy0 + 6; y < gy1 - 3; y += 1) { T.px(x + 22, y, at(Wd, 0.8)); } post(T, x + 18, gy0 + 6, gy1 - 3, 5, { base: 3.6 }); }
  // the shingle roof, a 24 high lean over the gallery with a lit ridge
  for (let y = gy0 - 22; y < gy0 + 6; y++) for (let x = x0 - 8; x < x1 + 8; x++) T.px(x, y, slateColor(x, y, { yb: gy0 + 6, base: 2.5, R: Wd, ch: 6, tw: 8 })); for (let x = x0 - 8; x < x1 + 8; x++) { T.px(x, gy0 - 22, at(Wd, 4)); T.px(x, gy0 + 5, at(Wd, 0.6)); } });

// 29: a broken wall with a fresh timber repair: a breach filled by pale new oak planks braced with raked struts, a rubble heap, gabions of earth
export const brokenWall = () => mk(320, 210, (T, W, H) => { const x0 = 14, x1 = W - 14, yb = H - 6, wt = yb - 130, bx0 = 118, bx1 = 206;
  const prof = (x) => { if (x < bx0 || x > bx1) return wt; const u = (x - bx0) / (bx1 - bx0); return wt + Math.round(30 + 48 * Math.sin(u * Math.PI) * 0.9 + (hash(x >> 2, 1, 7) - 0.5) * 10); };
  for (let x = x0; x < x1; x++) { const t = prof(x); for (let y = t; y < yb; y++) T.px(x, y, ashColor(x, y, { yb, seed: 231, base: 2.8, x0, x1, soot: [[x0 + 40, wt, 10, 50]] })); for (let j = 0; j < 2; j++) if (x >= bx0 && x <= bx1) T.px(x, t + j, at(St, 4.6 - j)); }
  merlons(T, x0, bx0 - 6, wt, { off: 4 }); merlons(T, bx1 + 6, x1, wt, { off: 7 }); string(T, x0 - 2, bx0 - 4, wt, 4, { base: 3.6 }); string(T, bx1 + 6, x1 + 2, wt, 4, { base: 3.6 });
  // the repair: new oak planks (pale) across the breach, three rails and raked struts
  { const P = new Img(W, H); planks(P, bx0 + 6, wt + 20, bx1 - 6, yb - 4, { pw: 9, seed: 9, base: 4.0, R: Wd }); for (const y of [wt + 60, wt + 92, yb - 20]) beam(P, bx0 + 2, y, bx1 - 2, 6, { base: 4.1 });
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = P.d[y * W + x]; if ((c >>> 24) && y >= prof(x) + 8) T.px(x, y, c); } }
  for (let k = 0; k < 40; k++) for (let j = 0; j < 5; j++) { T.px(bx0 - 2 + k + j, yb - 8 - k * 1.2 | 0, at(Wd, 3.8 + (j > 3 ? 0.8 : 0))); T.px(bx1 + 2 - k - j, yb - 8 - k * 1.2 | 0, at(Wd, 3.2 + (j < 1 ? -0.6 : 0))); }
  for (const px of [bx0 + 4, bx1 - 10]) post(T, px, prof(px) + 6, yb, 6, { base: 4.0 });
  // rubble and gabions
  for (let k = 0; k < 14; k++) { const rx = bx0 - 40 + hash(k, 2, 5) * 150, rw = 8 + hash(k, 3, 5) * 12, rh = 6 + hash(k, 4, 5) * 8; for (let y = 0; y < rh; y++) for (let x = 0; x < rw; x++) if ((x - rw / 2) ** 2 / (rw * rw / 4) + (y - rh / 2) ** 2 / (rh * rh / 4) <= 1) T.px(Math.round(rx + x), yb - 8 - rh + y + (k % 3) * 2, at(St, 2.4 + hash(k, 6, 5) + (y < 2 ? 1 : 0) + (x > rw * 0.65 ? 0.6 : 0))); }
  for (const gx of [bx0 - 54, bx1 + 12]) for (let j = 0; j < 22; j++) for (let i = 0; i < 28; i++) T.px(gx + i, yb - 22 + j, at(Ea, 2 + (j % 5 === 0 || i % 7 === 0 ? -0.9 : 0.3) + (i > 24 ? 0.5 : 0) + (j < 2 ? 0.9 : 0))); });

// 30: the toll cairn: a cairn of rubble on a stone kerb, a 112 post, a plank toll-board with tally cuts, an iron ring and hook
export const tollCairn = () => mk(130, 150, (T, W, H) => { const cx = 50, yb = H - 6;
  cinders(T, cx - 50, cx + 70, yb, 4); for (let y = yb - 44; y < yb; y++) { const hw = 14 + Math.round((y - (yb - 44)) * 0.7 + (hash(y >> 1, 2, 4) - 0.5) * 3); for (let x = cx - hw; x < cx + hw; x++) { const q = hash((x >> 3) + (y >> 3) * 7, 1, 6); T.px(x, y, at(St, 2.6 + q * 1.4 + (x > cx + hw - 6 ? 0.7 : x < cx - hw + 4 ? -0.8 : 0) + (y % 8 === 0 || (x + (y >> 3) * 5) % 9 === 0 ? -1.1 : 0) + (y < yb - 41 ? 0.9 : 0))); } }
  post(T, cx - 3, yb - 118, yb - 34, 7, { base: 3.0 }); ball(T, cx, yb - 121, 4, Wd, 3); for (let y = yb - 106; y < yb - 70; y++) for (let x = cx + 4; x < cx + 36; x++) T.px(x, y, at(Wd, 3 + (y === yb - 106 ? 1 : y === yb - 71 ? -1.4 : 0) + (x > cx + 32 ? 0.6 : 0)));
  for (let k = 0; k < 5; k++) for (let j = 0; j < 7; j++) T.px(cx + 8 + k * 5, yb - 98 + j, at(Wd, 0.8)); band(T, cx + 4, yb - 80, cx + 36, yb - 77, { rivets: 9 });
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const d = Math.hypot(x - 3.5, y - 3.5); if (d < 4 && d > 2) T.px(cx - 14 + x, yb - 62 + y, at(Ir, 2.8 + (x > 4 ? 0.6 : 0))); } band(T, cx - 10, yb - 60, cx - 3, yb - 58, {}); });

// 31: a bridge of the moat: two segmental arches 100 wide on a cutwater pier, spandrels and a road deck with a coping and a 32 parapet, dark water below; the arches are open
export const bridgePier = () => mk(320, 230, (T, W, H) => { const cx = 160, yb = H - 6, wl = yb - 12, deck = wl - 120, x0 = 10, x1 = W - 10, pw = 56, spr = wl - 30, rise = 42, aw = 100;
  const arches = [[cx - pw / 2 - aw / 2], [cx + pw / 2 + aw / 2]];
  const open = (x, y) => { for (const [ac] of arches) { const dx = (x + 0.5 - ac) / (aw / 2), dy = (spr - (y + 0.5)) / rise; if (Math.abs(dx) <= 1 && (dy <= 0 || dx * dx + dy * dy <= 1)) return true; } return false; };
  const ring = (x, y) => { for (const [ac] of arches) { const dx = (x + 0.5 - ac) / ((aw + 16) / 2), dy = (spr - (y + 0.5)) / (rise + 8); if (Math.abs(dx) <= 1 && dy > 0 && dx * dx + dy * dy <= 1) return [ac, Math.atan2(spr - y, x - ac)]; } return null; };
  for (let y = deck; y < wl; y++) for (let x = x0; x < x1; x++) { if (open(x, y)) continue; const rg = ring(x, y); let c = ashColor(x, y, { yb: wl, seed: 241, base: 2.8, ch: 12, bw: 24, x0, x1, soot: [[cx - 6, deck + 6, 8, 50], [x0 + 40, deck + 6, 8, 40]] });
    if (rg) { const seam = Math.abs(rg[1] * 11 / Math.PI - Math.round(rg[1] * 11 / Math.PI)) < 0.06; c = at(St, 3.7 + (seam ? -1.9 : 0) + (rg[1] < Math.PI / 2 ? 0.4 : 0)); } T.px(x, y, c); }
  // the cutwater: the pier's foot swells and its nose is capped; the haunch of each arch springs from a corbel stone
  plinth(T, cx - pw / 2 - 6, cx + pw / 2 + 6, wl, 9, { base: 3 }); string(T, x0 - 2, x1 + 2, deck - 1, 4, { base: 3.7 });
  ash(T, x0, deck - 34, x1, deck - 1, { yb: deck - 1, seed: 243, base: 3.0, ch: 11, bw: 26 }); for (let x = x0; x < x1; x++) { T.px(x, deck - 36, at(St, 4.9)); T.px(x, deck - 35, at(St, 4.3)); }
  for (let x = x0 + 18; x < x1 - 10; x += 44) for (let y = deck - 33; y < deck - 2; y++) for (let i = 0; i < 4; i++) T.px(x + i, y, at(St, 2.4 + (i === 3 ? 1.1 : 0)));
  // the water, dark with pale glints in 4 px dashes
  for (let y = wl; y < yb; y++) for (let x = 4; x < W - 4; x++) T.px(x, y, at(Dp, 1.4 + ((x + (y - wl) * 7) % 29 < 5 ? 1.2 : 0) - (y - wl) * 0.08));
  });

export const C = [
  { k: 'toll_wagon', title: 'Toll wagon: bed at 36, 140 long, hooped canvas canopy, spoked wheels 42, shaft', paint: tollWagon },
  { k: 'watch_chapel', title: 'Chapel of the watch: gabled nave, lancets, a plain porch with a hung lamp', paint: chapelWatch },
  { k: 'bell_turret_gable', title: 'Gable end with a bell turret: louvre, bell, slate spire', paint: bellTurret },
  { k: 'beacon_stack', title: 'Watch-fire beacon: a battered stone stack with staples and an iron cresset', paint: beaconStack },
  { k: 'keeper_lodge', title: 'Gate-keeper lodge: two storeys, door, windows, notice board', paint: keeperLodge },
  { k: 'cart_shed', title: 'Cart shed open on four posts with a hand cart inside', paint: cartShed },
  { k: 'chain_winch_housing', title: 'Drawbridge chain winch housing: flange wheel, ratchet, chains, counterweight', paint: chainWinch },
  { k: 'portcullis_chamber', title: 'Portcullis chamber cutaway: the raised grid with teeth, chains and pulleys over the passage', paint: portChamber },
  { k: 'guard_arcade', title: 'Arcade of guard posts: three arches with benches and pikes', paint: guardArcade },
  { k: 'sentry_box', title: 'Sentry box, hooded, with a lamp pole on a mounting block', paint: sentryBox },
  { k: 'hoarded_wall', title: 'Hoarded timber wall: gallery on raked brackets with firing slots', paint: hoardedWall },
  { k: 'broken_wall_repair', title: 'Broken wall with a fresh timber repair, rubble and gabions', paint: brokenWall },
  { k: 'toll_cairn_post', title: 'Toll cairn and post with a tally board', paint: tollCairn },
  { k: 'bridge_pier', title: 'Moat bridge pier with arch haunches and a parapet deck', paint: bridgePier },
];

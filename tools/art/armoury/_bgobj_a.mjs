// bgobj batch A (round 2, real size against Straker): the ballista on its cart, the siege tower, the trebuchet (praised, untouched),
// the colossal knight, the shield on the wall, the forge hood over its hearth.
import { Img, Shape, render, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, dn, up, E, Z, HP, bricks, bar, ring, wheel, rivets, rivet, cloth, swallow, pennant, wall, glow, bigBell, done, fin, dim, box, cyl, cylH, ball, flat, roundIn, fillIn, Wd, I, St, Dp, S, CP, G, Lt, Hm, Rg, Ea, WX, FL, Hh, Bn, OL, masonry, voussoirs, sword, bracket, nail, flag } from './_bgobj_kit.mjs';

// a ballista on a low four-wheeled cart: wheels 32 px, about 130 long and 82 high; slider with its ratchet, winch at the rear, torsion frame and arm at the front, the string drawn to the claw, the bolt in its groove
function ballista() {
  const W = 142, H = 100, F = H - 1, img = new Img(W, H);
  const wy = F - 16;
  bar(img, 14, F - 33, 124, F - 33, 7, Wd, 2.4, { grain: 1, seed: 5 }); bar(img, 14, F - 37, 124, F - 37, 1, Wd, 4, { ext: 0 });                    // the cart bed
  for (const x of [36, 104]) { bar(img, x, wy, x, F - 31, 7, Wd, 2.2, { ext: 0 }); }                                                                       // axle blocks under the bed
  wheel(img, 36, wy, 16, Wd, 2.4, { n: 8, shod: true, sp: 2, hub: 4 }); wheel(img, 104, wy, 16, Wd, 2.4, { n: 8, shod: true, ph: 0.1, sp: 2, hub: 4 }); sphere(img, 36, wy, 3, I, 3); sphere(img, 104, wy, 3, I, 3);
  for (const x of [30, 70, 110]) bar(img, x, F - 36, x, F - 46, 5, Wd, 2.6, { grain: 1, ext: 0 });                                                        // standards carrying the slider
  bar(img, 8, F - 46, 128, F - 54, 7, Wd, 3, { grain: 1, seed: 8 }); bar(img, 8, F - 50, 128, F - 58, 1, Wd, 4.4, { ext: 0 });                            // the slider (stock)
  for (let x = 24; x < 66; x += 6) { const y = F - 52 - ((x - 8) * 8) / 120; img.px(x, Math.round(y) - 3, I[2]); img.px(x + 1, Math.round(y) - 3, I[2]); }  // ratchet teeth
  // winch at the rear: a drum between cheeks and a crank
  bar(img, 14, F - 58, 14, F - 40, 3, Wd, 2.6, { ext: 0 }); bar(img, 26, F - 58, 26, F - 40, 3, Wd, 3, { ext: 0 }); bar(img, 14, F - 50, 26, F - 50, 8, Wd, 2.4, { ext: 0 }); wheel(img, 8, F - 50, 8, Wd, 2, { n: 6, hub: 3, sp: 1 }); bar(img, 8, F - 50, 2, F - 60, 2, I, 3); sphere(img, 2, F - 60, 2, I, 3);
  // the torsion frame at the front: two posts, a cap and a sill, the skein between them, the arm out of it
  bar(img, 118, F - 36, 118, F - 74, 8, Wd, 2.6, { grain: 1 }); bar(img, 132, F - 36, 132, F - 74, 6, Wd, 3, { grain: 1 }); bar(img, 114, F - 76, 136, F - 76, 6, Wd, 3, { grain: 1 }); bar(img, 114, F - 42, 136, F - 42, 5, Wd, 2.6, { grain: 1 });
  sphere(img, 125, F - 59, 10, Rg, 2); for (let k = -2; k <= 2; k++) bar(img, 116, F - 59 + k * 3.4, 134, F - 59 + k * 3.4 + (k % 2), 1, Rg, 1, { ext: 0 }); bar(img, 125, F - 69, 125, F - 49, 3, I, 3); rivets(img, [[116, F - 60], [133, F - 60]]);
  bar(img, 125, F - 60, 106, F - 76, 5, Wd, 3, { grain: 1 }); bar(img, 106, F - 76, 103, F - 80, 4, Wd, 3, { grain: 1 }); img.px(104, F - 79, I[4]);
  cord(img, 103, F - 80, 66, F - 54.6, Rg, 2.4, 0);                                                                                                        // the string, drawn to the claw
  bar(img, 62, F - 54.6, 70, F - 55, 5, I, 3, { ext: 0 }); rivet(img, 65, F - 56);                                                                         // the claw on the slider
  bar(img, 66, F - 58.2, 122, F - 61.6, 2.6, Wd, 4, { ext: 0 }); img.poly([[120, F - 64], [130, F - 62], [120, F - 59.5]], S[3]); bar(img, 122, F - 61.4, 128, F - 61.4, 1, S, 4.4, { ext: 0 });   // the bolt, head and fletching
  for (let i = 0; i < 12; i += 3) { img.px(66 + i, F - 61 + (i >> 2), CP[3]); img.px(66 + i, F - 56, CP[2]); }
  rivets(img, [[20, F - 35], [118, F - 35]]);
  return done(img, 1);
}
// a siege tower under ox-hides: 285 px, a taper of timber frame and hide, a fighting deck with merlons, the ramp hinged at the deck's front edge and held by a chain over a sheave on a mast, the winch on the deck
function siegeTower() {
  const W = 206, H = 312, F = H - 1, img = new Img(W, H), xl = (y) => 36 + 8 * ((F - 44 - y) / 160), xr = (y) => 160 - 10 * ((F - 44 - y) / 160), yd = F - 204;
  wheel(img, 46, F - 19, 19, Wd, 2.2, { n: 8, shod: true, sp: 2, hub: 5 }); wheel(img, 150, F - 19, 19, Wd, 2.2, { n: 8, shod: true, ph: 0.2, sp: 2, hub: 5 });
  for (const x of [46, 150]) bar(img, x, F - 19, x, F - 42, 8, Wd, 2.2, { ext: 0 }); bar(img, 22, F - 44, 176, F - 44, 9, Wd, 2.4, { grain: 1, seed: 9 }); sphere(img, 46, F - 19, 3.4, I, 3); sphere(img, 150, F - 19, 3.4, I, 3);
  // hide panels between the timbers, three bays of 54 px
  for (let y = yd; y < F - 44; y++) for (let x = Math.round(xl(y)); x < Math.round(xr(y)); x++) { const k = (x - xl(y)) / (xr(y) - xl(y)), fold = Math.floor((x + (y >> 3)) / 6) % 3; img.px(x, y, idx(Lt, 2.1 + (k > 0.72 ? 0.8 : 0) - (fold === 0 ? 0.7 : 0) + (hash(x >> 2, y >> 3, 4) > 0.82 ? 0.5 : 0))); }
  for (const y of [F - 98, F - 152, yd]) { const a = Math.round(xl(y)) - 2, b = Math.round(xr(y)) + 2; bar(img, a, y, b, y, 6, Wd, 2.8, { grain: 1, seed: y }); }
  for (const [ya, yb] of [[F - 44, F - 98], [F - 98, F - 152], [F - 152, yd]]) { bar(img, xl(ya) + 3, ya, xr(yb) - 3, yb, 4, Wd, 2.6, { grain: 1 }); bar(img, xr(ya) - 3, ya, xl(yb) + 3, yb, 4, Wd, 2, { grain: 1 }); }
  for (const y of [F - 70, F - 124, F - 178]) { img.rect(88, y - 6, 4, 12, Dp[0]); img.rect(91, y - 6, 1, 12, Dp[2]); }                                    // arrow slits
  bar(img, xl(F - 44), F - 44, xl(yd), yd, 7, Wd, 2.4, { grain: 1, seed: 2 }); bar(img, xr(F - 44), F - 44, xr(yd), yd, 7, Wd, 3, { grain: 1, seed: 3 }); bar(img, 92, F - 44, 90, yd, 5, Wd, 2.6, { grain: 1 });
  for (let y = F - 60; y > yd; y -= 30) rivets(img, [[Math.round(xl(y)), y], [Math.round(xr(y)) - 1, y]]);
  // the fighting deck: a timber hoarding overhanging the body on diagonal braces that land on the posts, merlons on its front and back
  for (const s of [-1, 1]) { const px = s < 0 ? xl(yd + 30) : xr(yd + 30), ex = s < 0 ? 28 : 168; bar(img, px, yd + 30, ex, yd + 2, 5, Wd, s < 0 ? 2.4 : 3, { grain: 1 }); }
  planks(img, 26, yd - 22, 146, 24, Wd, 2, { bh: 6, seed: 4 }); bar(img, 24, yd + 2, 174, yd + 2, 5, Wd, 2.4, { grain: 1 }); bar(img, 24, yd - 22, 174, yd - 22, 3, Wd, 4, { grain: 1 });
  for (let x = 30; x < 168; x += 18) { for (let y = yd - 36; y < yd - 22; y++) for (let xx = x; xx < x + 11; xx++) img.px(xx, y, idx(Wd, 2.6 + (y === yd - 36 ? 1.2 : 0) + (xx > x + 8 ? 0.6 : xx === x ? -0.6 : 0))); }
  for (let y = yd - 20; y < yd; y += 8) for (let x = 28; x < 172; x += 20) rivets(img, [[x, y]]);
  // the ramp: hinged on iron straps at the front edge of the deck, standing at 70 degrees, a cleated slab
  const hx = 172, hy = yd - 22, tx = hx + 19, ty = hy - 52; bar(img, hx, hy, tx, ty, 9, Wd, 3, { grain: 1, seed: 4 });
  for (let t = 6; t < 54; t += 9) { const px = hx + (tx - hx) * (t / 55), py = hy + (ty - hy) * (t / 55); bar(img, px - 5, py + 1, px + 5, py - 1, 2, Wd, 1.6, { ext: 0 }); }
  bar(img, hx - 4, hy + 3, hx + 6, hy - 5, 4, I, 3, { ext: 0 }); sphere(img, hx, hy, 3, I, 3.4); rivets(img, [[hx + 4, hy - 8], [tx - 3, ty + 6]]);
  // the mast, the sheave at its head, the chain from the ramp tip over the sheave and down to the winch; a pennant with the bell
  bar(img, 96, yd - 36, 96, 22, 6, Wd, 2.6, { grain: 1, seed: 7 }); for (const y of [yd - 60, yd - 100]) bar(img, 93, y, 99, y, 2, I, 3, { ext: 0 });
  wheel(img, 96, 18, 6, I, 3, { n: 6, rim: 2, sp: 1, hub: 2 }); chainS(img, tx - 1, ty - 1, 100, 14, I, 4); chainS(img, 92, 18, 90, yd - 46, I, 0);
  const wnx = 86, wny = yd - 28; bar(img, wnx - 7, wny + 4, wnx - 7, yd - 22, 3, Wd, 2.6, { ext: 0 }); bar(img, wnx + 7, wny + 4, wnx + 7, yd - 22, 3, Wd, 3, { ext: 0 }); bar(img, wnx - 6, wny + 2, wnx + 6, wny + 2, 6, Wd, 2.4, { ext: 0 }); bar(img, wnx, wny + 2, wnx + 7, wny - 5, 2, I, 3); sphere(img, wnx + 7, wny - 5, 2, I, 3);
  bar(img, 96, 22, 96, 4, 3, Wd, 3, { ext: 0 }); cloth(img, 98, 4, 30, 14, CP, 2, { shape: swallow, fold: 5 }); bellG(img, 106, 7, G, 3);
  return done(img, 1);
}
// a trebuchet, cocked: the long arm down, the great box of stones hung on the short
function trebuchet() {
  const W = 350, H = 300, img = new Img(W, H);
  bar(img, 40, 288, 320, 288, 10, Wd, 2, { grain: 1 }); bar(img, 50, 276, 310, 276, 8, Wd, 2, { grain: 1 }); bar(img, 24, 292, 336, 292, 5, Wd, 1);
  bar(img, 94, 288, 178, 72, 10, Wd, 1, { grain: 1 }); bar(img, 262, 288, 178, 72, 10, Wd, 1, { grain: 1 }); bar(img, 70, 284, 160, 70, 9, Wd, 2, { grain: 1 }); bar(img, 286, 284, 168, 70, 9, Wd, 3, { grain: 1 });
  bar(img, 118, 224, 238, 224, 6, Wd, 2); bar(img, 142, 160, 212, 160, 5, Wd, 2); bar(img, 112, 238, 200, 130, 4, Wd, 2); bar(img, 250, 238, 160, 128, 4, Wd, 2);
  bar(img, 164, 70, 190, 70, 9, I, 2); sphere(img, 176, 72, 8, I, 3);                       // the axle
  bar(img, 44, 236, 186, 62, 11, Wd, 3, { grain: 1, seed: 9, rings: 17 }); bar(img, 186, 62, 218, 22, 8, Wd, 3, { grain: 1 }); bar(img, 44, 236, 46, 228, 7, I, 2);
  rivets(img, [[182, 66], [172, 78], [182, 78]]); bar(img, 38, 242, 52, 232, 4, I, 3);
  // the counterweight box
  bar(img, 214, 26, 196, 72, 3, I, 3); bar(img, 218, 26, 238, 72, 3, I, 3);
  planks(img, 188, 70, 58, 62, Wd, 2, { bh: 7, seed: 6, vert: false }); for (const x of [188, 213, 242]) bar(img, x + 2, 70, x + 2, 131, 4, I, 2); for (const y of [76, 125]) bar(img, 188, y, 246, y, 4, I, 2);
  rivets(img, [[191, 78], [191, 118], [245, 78], [245, 118], [216, 78], [216, 118]]); for (let k = 0; k < 4; k++) sphere(img, 198 + k * 13, 69, 6, St, 3);
  cord(img, 46, 226, 24, 276, Rg, 2, 5); sphere(img, 22, 280, 8, St, 3); bellG(img, 214, 94, G, 2);
  const wx = 318, wy = 238; wheel(img, wx, wy, 26, Wd, 2, { n: 8, shod: false, hub: 7, sp: 3 }); bar(img, 306, 222, 52, 232, 1, Rg, 2);
  bar(img, 312, 288, 312, 238, 7, Wd, 2); return done(img, 1);
}
// a colossal knight of cut stone, 216 px with his plinth: helm and crest, gorget, pauldrons, cuirass, tabard with the bell, arms to the gauntlets on the sword's pommel, the point planted, a cape in folds behind
function knight() {
  const W = 136, H = 220, F = H - 1, cx = 68, img = new Img(W, H), sh = new Shape(W, H), kt = new Img(W, H), yf = F - 36;
  // plinth: three steps
  const step = (x0, x1, y0, y1, b) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) img.px(x, y, idx(St, b + (y === y0 ? 1 : y === y1 - 1 ? -1.4 : 0) + (x > x1 - 8 ? 0.5 : x < x0 + 5 ? -0.5 : 0) + ((x * 7 + y) % 37 === 0 ? -1 : 0))); };
  step(cx - 64, cx + 64, F - 12, F + 1, 2.6); step(cx - 54, cx + 54, F - 24, F - 12, 3); step(cx - 44, cx + 44, F - 36, F - 24, 3.4);
  // the cape: hangs from the neck behind the figure, pleats in three tones, a scalloped hem
  const cape = new Img(W, H); for (let y = yf - 142; y < yf - 6; y++) { const f = (y - (yf - 142)) / 136, hw = 24 + f * 18 + Math.sin(y / 17) * 1.2; for (let x = Math.round(cx - hw); x < cx + hw; x++) { const hem = y > yf - 14 && ((x + 2) % 12) > 8; if (hem) continue; const ph = (((x + 100) % 11) + 11) % 11, k = Math.floor((x + 100) / 11); let t = 1.8 + (ph < 3 ? -1 : ph > 7 ? 1 : 0) + (hash(k, 0, 2) > 0.6 ? 0.3 : 0); if (x > cx + hw - 4) t += 0.5; if (y < yf - 138) t -= 0.8; cape.px(x, y, idx(St, t)); } }
  img.blit(cape, 0, 0);
  // the figure, parts: 1 helm, 2 gorget, 3 pauldrons, 4 cuirass, 5 upper arms, 6 forearms and gauntlets, 7 tabard, 8 knee cops, 9 greaves, 10 sabatons
  sh.ell(cx, yf - 163, 9.5, 11.5, 1); sh.rect(cx - 6, yf - 152, 12, 6, 2); sh.ell(cx - 24, yf - 142, 11, 9, 3); sh.ell(cx + 24, yf - 142, 11, 9, 3);
  sh.poly([[cx - 17, yf - 148], [cx + 17, yf - 148], [cx + 14, yf - 100], [cx - 14, yf - 100]], 4);
  sh.poly([[cx - 29, yf - 138], [cx - 20, yf - 138], [cx - 17, yf - 112], [cx - 25, yf - 108]], 5); sh.poly([[cx + 20, yf - 138], [cx + 29, yf - 138], [cx + 25, yf - 108], [cx + 17, yf - 112]], 5);
  sh.poly([[cx - 25, yf - 110], [cx - 17, yf - 112], [cx - 4, yf - 96], [cx - 8, yf - 89]], 6); sh.poly([[cx + 17, yf - 112], [cx + 25, yf - 110], [cx + 8, yf - 89], [cx + 4, yf - 96]], 6);
  sh.poly([[cx - 14, yf - 100], [cx + 14, yf - 100], [cx + 19, yf - 60], [cx - 19, yf - 60]], 7);
  sh.ell(cx - 8, yf - 52, 7, 6, 8); sh.ell(cx + 8, yf - 52, 7, 6, 8);
  sh.rect(cx - 15, yf - 58, 13, 46, 9); sh.rect(cx + 2, yf - 58, 13, 46, 9); sh.poly([[cx - 16, yf - 12], [cx - 2, yf - 12], [cx - 1, yf], [cx - 22, yf]], 10); sh.poly([[cx + 2, yf - 12], [cx + 16, yf - 12], [cx + 22, yf], [cx + 1, yf]], 10);
  render(kt, sh, { 1: ball(St, 5.2), 2: cyl(St, 4.4), 3: ball(St, 5), 4: box(St, 4.6, { hi: 1, tone: (x, y, lx) => (Math.abs(x - cx) < 1 ? 1 : 0) }), 5: cyl(St, 4.2), 6: cyl(St, 4.6), 7: box(St, 3.6, { hi: 1, tone: (x, y) => ((((x - cx) + 100) % 9 < 1) ? -1 : 0) }), 8: ball(St, 5), 9: cyl(St, 4.2), 10: box(St, 3.6) });
  kt.rect(cx - 7, yf - 165, 14, 1, OL); for (let y = yf - 168; y < yf - 158; y += 3) kt.px(cx + 3, y, OL);                           // visor slit and breaths
  for (const y of [yf - 100, yf - 96]) for (let x = cx - 14; x < cx + 14; x++) if (kt.a(x, y)) kt.px(x, y, St[y === yf - 100 ? 5 : 1]);          // the belt
  bar(kt, cx, yf - 182, cx + 3, yf - 168, 5, St, 4, { grain: 1, ext: 0 });                                                                    // the crest
  for (let x = cx - 14; x <= cx + 14; x++) { for (const [y, t] of [[yf - 122 + Math.round(Math.abs(x - cx) * 0.4), 1], [yf - 104, 1], [yf - 147, 1]]) if (kt.a(x, y)) kt.px(x, y, St[t]); }          // the breast and waist plates, the gorget edge
  for (const y of [yf - 66, yf - 63]) for (let x = cx - 18; x <= cx + 18; x++) if (kt.a(x, y)) kt.px(x, y, St[y === yf - 66 ? 5 : 1]);                // the tabard hem lames
  bellG(kt, cx - 4, yf - 136, St, 6);
  // the sword, point down between the hands, the point on the plinth
  bar(kt, cx, yf - 3, cx, yf - 78, 6, St, 5, { ext: 0 }); img.px(0, 0, 0); for (let y = yf - 4; y > yf - 90; y -= 1) if (y < yf - 14) { } kt.px(cx, yf - 1, St[2]);
  bar(kt, cx - 18, yf - 78, cx + 18, yf - 78, 4, St, 5.2, { ext: 0 }); bar(kt, cx, yf - 78, cx, yf - 98, 5, St, 3.4, { ext: 0 }); sphere(kt, cx, yf - 100, 4.4, St, 5.2);
  for (const sx of [-1, 1]) sphere(kt, cx + sx * 4, yf - 92, 4.2, St, 5.4);                                                                     // the gauntlets closed on the grip
  fin(kt); img.blit(kt, 0, 0);
  return img;
}
// a heraldic round shield hung on the wall from a great hook: planks under the paint, a saltire in the Company's gold over red and blue, an iron rim, a bell-boss
function shieldMural() {
  const W = 160, H = 172, cx = 80, cy = 94, R = 74, img = new Img(W, H);
  bar(img, cx, 2, cx, 12, 6, I, 3, { ext: 0 }); rivets(img, [[cx - 2, 3], [cx - 2, 9]]); ring(img, cx, 14, 3, 6, I, 3.6); bar(img, cx - 10, 16, cx - 4, 22, 2, Lt, 2, { ext: 0 }); bar(img, cx + 10, 16, cx + 4, 22, 2, Lt, 2, { ext: 0 }); bar(img, cx - 10, 16, cx - 6, 20, 3, Lt, 2, { ext: 0 });
  for (let y = cy - R; y <= cy + R; y++) for (let x = cx - R; x <= cx + R; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d >= R) continue;
    const lit = (dx * 0.6 - dy * 0.75) / (d || 1); let c;
    if (d > R - 6) { c = idx(I, 2.6 + (lit > 0.4 ? 1.4 : lit < -0.4 ? -1 : 0) + (d > R - 1.6 ? -0.6 : 0)); }
    else { const sal = Math.abs(Math.abs(dx) - Math.abs(dy)) < 7, top = Math.abs(dy) > Math.abs(dx); let t = 2.4 + (lit > 0.55 ? 0.5 : 0) + (d > R - 10 ? -0.4 : 0);
      c = sal ? idx(G, 2.6 + (lit > 0.4 ? 0.8 : 0) - (Math.abs(Math.abs(dx) - Math.abs(dy)) > 5 ? 0.8 : 0)) : top ? idx(CP, t) : idx(E.glass, t - 0.4);
      if (Math.abs(((dx + 100) % 26) - 13) > 12.2 && !sal) c = dn(c, 1); }
    img.px(x, y, c); }
  for (let k = 0; k < 6; k++) { const a = (k * Math.PI) / 3 + 0.5; sphere(img, cx + Math.cos(a) * (R - 3), cy + Math.sin(a) * (R - 3), 1.8, I, 4.4); }
  sphere(img, cx, cy, 15, I, 3); ring(img, cx, cy, 11, 15, I, 4); bellG(img, cx - 4, cy - 6, G, 3);
  return done(img, 1);
}
// the forge hood over its hearth: a stone hearth with its lip 34 px up and coals heaped on it, two piers carrying an iron-banded lintel, the hood a corbelled masonry breast narrowing to a chimney stack; the firebox 136 wide
function forgeHood() {
  const W = 180, H = 236, F = H - 1, img = new Img(W, H), lip = F - 34, lt = F - 92;
  const tmp = new Img(W, H); masonry(tmp, 0, 0, W, H, 2.4, { seed: 4, bw: 22 });
  const hood = new Img(W, H); const HC = 0xff0000ff; hood.poly([[4, lt], [176, lt], [118, F - 168], [62, F - 168]], HC); hood.rect(62, 0, 56, F - 166, HC); hood.rect(6, lt, 16, lip - lt + 0, HC); hood.rect(158, lt, 16, lip - lt, HC); hood.rect(0, lip, W, H - lip, HC);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (hood.a(x, y)) img.px(x, y, tmp.get(x, y));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (hood.a(x, y)) { const edgeL = !hood.a(x - 1, y), edgeR = !hood.a(x + 1, y); if (edgeR) img.px(x, y, idx(St, 4.6)); else if (edgeL) img.px(x, y, idx(St, 1)); }
  for (let y = 0; y < 16; y++) for (let x = 56; x < 124; x++) img.px(x, y, idx(St, 3.6 + (y === 0 ? 1 : y > 12 ? -1.4 : 0) + (x > 116 ? 0.6 : 0)));   // the stack's cap course (the flue goes on into the ceiling)
  for (let y = 16; y < F - 168; y += 24) { bar(img, 60, y, 120, y, 2, I, 2.4, { ext: 0 }); }                                                             // iron ties round the stack
  // the firebox: sooted back wall, the opening between the piers 136 wide and 58 tall
  fillIn(img, (x, y) => x >= 22 && x < 158 && y >= lt + 8 && y < lip, (x, y) => idx(Dp, 0.4 + (y > lip - 16 ? 0.6 : 0) + (Math.abs(x - 90) < 30 && y > lt + 20 ? 0.4 : 0)));
  bar(img, 2, lt + 4, 178, lt + 4, 8, I, 2.6, { ext: 0 }); rivets(img, Array.from({ length: 11 }, (_, i) => [10 + i * 16, lt + 2]));                      // the iron-banded lintel
  bar(img, 22, lt + 8, 22, lip, 1, I, 1, { ext: 0 });
  // the hearth: a stone block with a lit lip, coals heaped on it, flames
  bar(img, 0, lip, W, lip, 3, St, 4.8, { ext: 0 });
  for (let x = 26; x < 154; x++) { const m = 1 - Math.abs(x - 90) / 64, h = Math.round(Math.sqrt(Math.max(0, m)) * 9); for (let j = 0; j < h; j++) { const e = hash(x >> 1, j >> 1, 7); img.px(x, lip - 1 - j, e > 0.6 ? idx(FL, 1 + (j > h - 3 ? 1.2 : 0) + (e > 0.86 ? 1 : 0)) : idx(Ea, 1 + (e < 0.3 ? 1 : 0) + (j > h - 3 ? 1 : 0))); } }
  for (const [x, h] of [[44, 12], [60, 20], [74, 14], [90, 30], [104, 18], [118, 26], [132, 14], [146, 9]]) flame(img, x, lip - 8, h, FL);
  for (let x = 26; x < 154; x += 11) for (let j = 0; j < 3; j++) img.px(x + (j % 2) * 4, lip - 3 - j * 2, j % 2 ? Ea[3] : FL[1]);
  // tools on the right pier: poker, tongs, rake
  for (const [x, len] of [[163, 40], [167, 34], [171, 26]]) { nail(img, x, lip - 52 - 0); bar(img, x, lip - 50, x, lip - 50 + len, 1.4, I, 3, { ext: 0 }); }
  glow(img, 90, lip - 14, 86, 52, 3); glow(img, 90, lip - 14, 46, 28, 2);
  return done(img, 1);
}
export const A = [
  { k: 'ballista', title: 'Great ballista on its carriage', paint: ballista },
  { k: 'siegetower', title: 'Siege tower under hides', paint: siegeTower },
  { k: 'trebuchet', title: 'Trebuchet, cocked', paint: trebuchet },
  { k: 'knightstatue', title: 'Colossal knight statue', paint: knight },
  { k: 'shieldmural', title: 'Great round shield hung on the wall', paint: shieldMural },
  { k: 'forgehood', title: 'Forge hood and chimney', paint: forgeHood },
];

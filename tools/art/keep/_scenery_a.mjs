// Keep scenery, part A: the household's standing small things (a knee to a man high), each with its own use.
import { GS, Img, Shape, render, stamp, sphere, chainV, cord, idx, hash, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, DP, BR, HL, GB, BN, VD, GG, SK, OL, done, bx, cy, cH, ba, fl, mk, paint, postV, beamH, rod, ln, ringF, cloth, bellS, peg, tassel, nail, hoop, turned, block, planks, rivets, woven } from './_scenery_kit.mjs';

// a servant's tray stand: a folding trestle (X legs), a tray with a pewter flagon, two bronze goblets and a loaf
function trayStand() {
  const img = new Img(38, 54);
  // the X legs of the folding stand, a stretcher at the cross, rubbed feet
  const sh = new Shape(38, 54); sh.line(5, 19, 31, 52, 1, 3); sh.line(32, 19, 6, 52, 1, 3); render(img, sh, { 1: bx(Wd, 3, { hi: 1 }) });
  for (let y = 22; y < 50; y += 5) { const a = 5 + (y - 19) * 26 / 33, b2 = 32 - (y - 19) * 26 / 33; if (img.a(Math.round(a) + 1, y) && y % 10 === 2) { img.px(Math.round(a) + 1, y, Wd[1]); } if (img.a(Math.round(b2), y) && y % 10 === 2) img.px(Math.round(b2), y, Wd[1]); }
  rivets(img, [[18, 35]]); block(img, 3, 51, 6, 2, Wd, 2); block(img, 28, 51, 6, 2, Wd, 2);
  // the tray: a plank with a raised rim at each end, resting on the leg heads
  block(img, 1, 17, 36, 3, Wd, 4); block(img, 1, 15, 2, 3, Wd, 4); block(img, 35, 15, 2, 3, Wd, 4); for (let x = 4; x < 35; x += 7) img.px(x, 18, Wd[2]); img.hline(3, 34, 19, Wd[1]);
  // a pewter flagon: domed lid with a thumb-lift, a flared lip, a round belly, a foot; an S-handle on the lit side
  const f = new Shape(38, 54); f.turn(10, [[1, 1], [2, 3], [4, 3.2], [6, 2.6], [7, 3.4], [9, 5], [12, 5.8], [15, 5.2], [16, 4.2], [17, 4.6]], 1);
  f.line(15, 6, 19, 6, 2, 1); f.line(19, 7, 19, 11, 2, 1); f.line(18, 12, 15, 14, 2, 1);
  render(img, f, { 1: cy(S, 2), 2: bx(S, 2) });
  hoop(img, 7, 6, 14, S, 3, 1); hoop(img, 14, 5, 15, S, 3, 1); img.hline(7, 12, 4, S[1]); img.px(10, 0, S[4]); img.px(11, 1, S[3]); img.px(7, 2, S[4]); img.px(8, 2, S[3]);
  for (let y = 9; y < 14; y++) img.px(13, y, S[4]); img.px(17, 5, S[4]);
  // two bronze goblets and a silver-rimmed dish
  for (const [cx, hh] of [[24, 9], [31, 7]]) { const g = new Shape(38, 54); g.turn(cx, [[17 - hh, 3], [17 - hh + 3, 2.6], [17 - hh + 4, 0.9], [14, 0.9], [15, 2.5], [17, 3]], 1); render(img, g, { 1: cy(BR, 4) });
    img.hline(cx - 3, cx + 2, 17 - hh, BR[6]); img.hline(cx - 2, cx + 1, 17 - hh + 1, CP[2]); }
  return { img: done(img) };
}

// a wine cooler: a staved tub with iron hoops on a three-legged stand, two green bottles in it, a linen cloth over the rim
function wineCooler() {
  const img = new Img(34, 50), sh = new Shape(34, 50);
  sh.line(8, 30, 4, 49, 1, 2); sh.line(25, 30, 29, 49, 1, 2); sh.rect(16, 30, 2, 19, 1); sh.rect(6, 41, 22, 2, 2); sh.rect(4, 48, 5, 2, 2); sh.rect(25, 48, 5, 2, 2);
  sh.poly([[3, 20], [31, 20], [28, 37], [6, 37]], 3);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: bx(Wd, 2), 3: cy(Wd, 3, { tone: (x) => (x % 4 === 0 ? -1 : 0) }) });
  // the bottles: shoulders and necks rising out of the tub, dark green glass, a cork, a gold foil; one leaning
  for (const [cx, lean] of [[12, -1], [20, 1]]) { for (let y = 0; y < 22; y++) { const x0 = Math.round(cx + lean * (20 - y) * 0.12), hw = y < 8 ? 1.5 : y < 12 ? 1.5 + (y - 8) * 0.9 : 5; for (let x = Math.round(x0 - hw); x < Math.round(x0 + hw); x++) { const u = (x - (x0 - hw)) / (hw * 2); img.px(x, y + 2, GS[u > 0.7 ? 4 : u > 0.4 ? 3 : u < 0.15 ? 1 : 2]); } }
    img.px(Math.round(cx + lean * 2.4), 2, W[2]); img.px(Math.round(cx + lean * 2.4) + 1, 2, W[1]); for (let x = -1; x < 2; x++) img.px(Math.round(cx + lean * 2) + x, 5, G[x > 0 ? 3 : 2]); }
  // the tub's rim, hoops, a linen cloth tucked over the front and hanging down its face
  for (let x = 3; x < 31; x++) { img.px(x, 20, Wd[x > 22 ? 5 : 4]); img.px(x, 21, Wd[2]); }
  hoop(img, 24, 4, 30, I, 3, 2); hoop(img, 33, 6, 28, I, 3, 2);
  for (let x = 9; x < 27; x++) { const f = Math.sin((x - 9) / 4.5 * Math.PI), t = f > 0.4 ? 4 : f < -0.3 ? 2 : 3, e = 29 - ((x % 5) === 2 ? 1 : 0) + (x % 7 === 3 ? 2 : 0); for (let y = 20; y < e; y++) img.px(x, y, GB[Math.max(1, t - (y < 22 ? 1 : 0))]); }
  for (let x = 10; x < 26; x++) img.px(x, 27, x % 6 < 2 ? CP[2] : GB[2]);
  return done(img);
}

// a falcon on its screen perch: a leathered bar between two uprights, an apron below to catch the mutes
function falconPerch() {
  const img = new Img(36, 48), sh = new Shape(36, 48);
  sh.rect(3, 22, 2, 24, 1); sh.rect(31, 22, 2, 24, 1); sh.rect(1, 46, 6, 2, 1); sh.rect(29, 46, 6, 2, 1);          // the uprights and feet
  sh.rect(2, 21, 32, 3, 2);                                                                                      // the bar
  sh.poly([[5, 24], [31, 24], [30, 40], [28, 38], [25, 41], [22, 38], [18, 41], [14, 38], [11, 41], [8, 38], [6, 40]], 3);    // the apron, scalloped
  render(img, sh, { 1: bx(Wd, 3), 2: cH(Lt, 3), 3: cH(CP, 2, { tone: (x) => (x % 6 === 1 ? -1 : x % 6 === 4 ? 1 : 0) }) });
  for (let x = 3; x < 33; x += 4) img.px(x, 22, Lt[4]); for (let x = 6; x < 30; x++) img.px(x, 25, G[x > 18 ? 3 : 2]);
  // the falcon seen from the side, facing left: tail hanging behind the bar, a folded wing, a pale barred breast, a red hood
  const b = new Shape(36, 48); b.ell(16, 12, 4.8, 8, 1); b.poly([[17, 6], [22, 9], [23, 18], [21, 28], [18, 28], [17, 18]], 2); b.ell(14.5, 3.6, 3.2, 3.6, 3); b.poly([[15, 18], [19, 18], [20, 27], [17, 28]], 4);
  render(img, b, { 1: ba(W, 2), 2: cH(Ea, 3), 3: ba(CP, 3), 4: cH(Ea, 2) });
  for (let y = 8; y < 19; y += 3) { img.hline(13, 15, y, Ea[3]); img.px(12, y + 1, W[0]); }                  // the barring on the breast, in clusters
  for (let y = 20; y < 27; y += 2) img.hline(16, 19, y, Ea[1]);                                                  // the tail's bars
  img.px(14, 0, G[3]); img.px(15, 0, G[2]); img.px(15, 1, G[3]); img.hline(11, 14, 4, CP[1]); img.px(12, 5, Ea[0]);
  // the legs, the jesses and a bell, and the leash to the bar
  img.px(14, 20, Ea[3]); img.px(17, 20, Ea[3]); img.px(14, 21, Lt[3]); img.px(18, 20, BR[5]); img.px(18, 21, BR[3]); cord(img, 19, 21, 26, 25, Lt, 2);
  return done(img);
}

// the fire irons in a floor stand: a crown with four hooks, tongs, poker, shovel and brush hung from it
function fireIrons() {
  const img = new Img(34, 56), sh = new Shape(34, 56);
  sh.rect(15, 6, 3, 44, 1); sh.poly([[5, 55], [29, 55], [20, 47], [14, 47]], 2); sh.ell(16.5, 4, 2.6, 2.6, 3); sh.rect(5, 8, 24, 2, 2); sh.rect(5, 10, 2, 2, 1); sh.rect(27, 10, 2, 2, 1);
  render(img, sh, { 1: cy(I, 3), 2: bx(I, 3, { hi: 1 }), 3: ba(BR, 4) });
  for (const x of [8, 12, 21, 25]) { img.px(x, 11, I[4]); img.px(x + 1, 11, I[2]); img.px(x, 12, I[3]); }
  // tongs: two arms meeting at a rivet, two flat pincers at the foot, a loop at the head
  for (let y = 13; y < 40; y++) { const sp = y < 30 ? 0 : Math.round((y - 30) / 3); img.px(7 - (y > 18 && y < 24 ? 0 : 0), y, I[y < 30 ? 3 : 2]); img.px(8 + (y < 30 ? 0 : sp > 1 ? 1 : 0), y, I[4]); }
  rivets(img, [[7, 20]]); img.px(6, 39, I[3]); img.px(9, 39, I[3]); img.px(6, 40, I[2]); img.px(9, 40, I[2]);
  // poker: a plain rod with a ring handle and a bent tip
  for (let y = 14; y < 42; y++) img.px(12, y, I[y % 11 === 3 ? 5 : 4]); ringF(img, 12, 16, 1.6, I, 4, 1); img.px(11, 42, I[3]); img.px(10, 43, I[4]); img.px(10, 44, I[2]);
  // shovel: a rod and a square pan with three piercings
  for (let y = 13; y < 33; y++) img.px(21, y, I[y % 9 === 4 ? 5 : 4]); block(img, 18, 33, 8, 8, I, 3); img.px(20, 36, DP[0]); img.px(23, 36, DP[0]); img.px(21, 39, DP[0]); img.hline(19, 25, 33, I[5]);
  // brush: a turned handle, a head of stiff bristles
  for (let y = 13; y < 30; y++) { img.px(25, y, Wd[3]); img.px(26, y, Wd[4]); } img.px(25, 29, Wd[1]); for (let y = 30; y < 40; y++) for (let x = 24; x < 29; x++) img.px(x, y, GB[(x + (y >> 1)) % 3 === 0 ? 2 : y < 32 ? 1 : 3]); img.hline(24, 28, 30, Wd[2]);
  return done(img);
}

// a towel horse: three rails between two trestle ends, linen of different lengths draped over them
function towelHorse() {
  const img = new Img(44, 52), sh = new Shape(44, 52);
  for (const x of [2, 37]) { sh.rect(x, 4, 4, 46, 1); sh.poly([[x - 1, 50], [x + 5, 50], [x + 7, 52], [x - 3, 52]], 1); }
  for (const y of [6, 19, 32]) sh.rect(2, y, 40, 3, 2);
  render(img, sh, { 1: cy(Wd, 3), 2: cH(Wd, 4) });
  // a drape: hangs from rail y0 for len rows between x0..x1, folds four columns wide in three tones, a pulled hem
  const drape = (x0, x1, y0, len, ph, stripe) => { for (let x = x0; x < x1; x++) { const f = Math.sin(((x - x0) + ph) / 3.6 * Math.PI), t = f > 0.3 ? 5 : f < -0.3 ? 2 : 3, ln2 = len - ((x - x0 + ph) % 9 === 4 ? 2 : 0) + (x === x1 - 1 ? -1 : 0);
      for (let y = y0; y < y0 + ln2; y++) img.px(x, y, GB[Math.max(1, t - (y < y0 + 2 ? 1 : 0) - (y >= y0 + ln2 - 1 ? 1 : 0))]); if (stripe) for (let k of [ln2 - 4, ln2 - 3]) img.px(x, y0 + k, CP[k % 2 ? 2 : 3]); } };
  drape(6, 24, 7, 25, 0, true);          // the long towel on the top rail, red stripes at its end
  drape(22, 36, 20, 16, 3, false);       // a linen cloth on the middle rail, shorter, at the right
  drape(9, 19, 33, 14, 1, true);         // a small towel on the bottom rail, at the left
  // the rails show again where the linen stops, and a knot of cloth on the rail between
  for (let x = 26; x < 36; x++) img.px(x, 6, Wd[x > 31 ? 5 : 4]); for (let x = 6; x < 9; x++) img.px(x, 32, Wd[4]);
  return done(img);
}

// a pair of herald's kettledrums, copper bowls on a trestle, a red apron with the bell hung from each hoop, sticks laid by
function kettleDrums() {
  const img = new Img(58, 46), sh = new Shape(58, 46);
  sh.line(5, 36, 10, 45, 1, 2); sh.line(21, 36, 16, 45, 1, 2); sh.line(34, 36, 39, 45, 1, 2); sh.line(51, 36, 46, 45, 1, 2); sh.rect(3, 35, 52, 2, 2);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: bx(Wd, 4) });
  for (const [cx, r, y0] of [[15, 13, 8], [43, 11, 14]]) { const d = new Shape(58, 46); const prof = []; for (let k = 0; k <= 12; k++) { const a = k / 12 * Math.PI / 2; prof.push([y0 + 3 + Math.round(Math.sin(a) * (r * 1.05)), Math.max(0.8, r * Math.cos(a) * 0.98 + (k === 12 ? 0 : 0))]); } d.turn(cx, [[y0 + 2, r], ...prof], 1); render(img, d, { 1: cy(BR, 3) });
    // the vellum head over the rim (a thin lit line: seen edge-on), the counter-hoop, tension rods with their lugs
    img.hline(cx - r, cx + r - 1, y0, E.wax[2]); img.hline(cx - r + 1, cx + r - 2, y0 + 1, E.wax[1]); hoop(img, y0 + 2, cx - r, cx + r, BR, 5, 1);
    for (let k = -3; k <= 3; k += 2) { const x = Math.round(cx + k * r / 4.4); img.vline(x, y0 + 3, y0 + 6, BR[1]); img.px(x + 1, y0 + 3, BR[6]); img.px(x, y0 + 7, I[3]); }
    // the apron: a red cloth hung from the hoop at the front, short, a gilt fringe and the bell
    for (let y = y0 + 4; y < y0 + 12; y++) for (let x = cx - 4; x <= cx + 3; x++) { const f = ((x - cx + 4) % 4 === 1) ? -1 : ((x - cx + 4) % 4 === 3 ? 1 : 0); img.px(x, y, idx(CP, 3 + f - (y < y0 + 5 ? 1 : 0))); }
    for (let x = cx - 4; x <= cx + 3; x++) img.px(x, y0 + 12, G[x % 2 ? 3 : 2]); bellS(img, cx, y0 + 5, G, 3); }
  // the sticks: two, ball-headed, laid on the trestle
  rod(img, 22, 34, 34, 34, Wd, 3, 1); img.px(21, 33, W[1]); img.px(22, 33, W[2]); img.px(34, 33, W[1]); img.px(35, 33, W[2]);
  return done(img);
}

// a bass viol on a stand: waisted body, two f-holes, a bridge and tailpiece, a scroll head, strings, an end-pin in a cradle
function violStand() {
  const img = new Img(26, 52), sh = new Shape(26, 52);
  // body: sloping shoulders, upper bout, c-bouts, lower bout
  sh.poly([[7, 14], [9, 11], [14, 11], [17, 13], [17, 17], [16, 20], [17, 23], [20, 26], [21, 32], [19, 38], [13, 40], [7, 38], [5, 32], [6, 26], [9, 23], [10, 20]], 1);
  sh.rect(11, 3, 3, 9, 2); sh.rect(10, 0, 5, 4, 3);                      // the neck and pegbox, the scroll
  sh.rect(12, 40, 2, 7, 4);                                              // the end-pin
  render(img, sh, { 1: cH(Wd, 3), 2: cy(Wd, 1), 3: bx(Wd, 3), 4: cy(I, 3) });
  // the belly: a lighter spruce plate inside dark edging
  for (let y = 11; y < 41; y++) for (let x = 4; x < 23; x++) if (sh.get(x, y) === 1) { const e = (!sh.get(x - 1, y) || !sh.get(x + 1, y) || !sh.get(x, y - 1) || !sh.get(x, y + 1)); if (e) img.px(x, y, Wd[1]); else img.px(x, y, Wd[x > 15 ? 5 : 4]); }
  for (let y = 3; y < 12; y++) { img.px(12, y, Wd[0]); img.px(13, y, Wd[1]); }                          // the fingerboard
  for (const s of [-1, 1]) { const x = 13 + s * 3.5 | 0; img.vline(x, 27, 33, Wd[0]); img.px(x - s, 26, Wd[0]); img.px(x + s, 34, Wd[0]); }
  img.hline(9, 17, 31, Wd[5]); img.hline(9, 17, 32, Wd[1]); block(img, 10, 36, 6, 2, Wd, 1);          // the bridge, the tailpiece
  for (let y = 4; y < 36; y++) img.px(12 + (y > 11 ? 0 : 0), y, y < 12 ? Wd[0] : S[2]); for (let y = 12; y < 36; y++) img.px(13, y, S[3]);
  img.px(9, 2, I[4]); img.px(15, 3, I[4]); img.px(9, 4, I[4]); img.px(15, 5, I[4]); img.px(12, 1, Wd[5]); img.px(13, 0, Wd[5]);
  // the stand: a post behind with a yoke that cups the waist, a broad foot
  const st = new Shape(26, 52); st.rect(0, 24, 3, 25, 1); st.rect(0, 48, 8, 4, 2); st.poly([[0, 22], [7, 23], [9, 26], [0, 28]], 2); st.rect(10, 48, 6, 4, 2); st.rect(17, 48, 7, 4, 2); render(img, st, { 1: cy(Wd, 3), 2: bx(Wd, 3) });
  for (let x = 1; x < 6; x++) img.px(x, 23, Wd[5]);
  return done(img);
}

// an X-framed folding stool (faldstool) with a tasselled cushion of red wool
function faldstool() {
  const img = new Img(30, 30), sh = new Shape(30, 30);
  sh.line(5, 11, 24, 28, 1, 2); sh.line(24, 11, 5, 28, 1, 2); sh.rect(3, 28, 5, 2, 2); sh.rect(22, 28, 5, 2, 2); sh.rect(3, 9, 24, 2, 2); sh.ell(5, 9.5, 2, 2, 3); sh.ell(25, 9.5, 2, 2, 3);
  render(img, sh, { 1: bx(Wd, 3, { hi: 1 }), 2: bx(Wd, 2), 3: ba(G, 3) });
  rivets(img, [[14, 19]]);
  const c = new Shape(30, 30); c.poly([[3, 3], [27, 3], [29, 6], [27, 9], [3, 9], [1, 6]], 1); render(img, c, { 1: cH(CP, 3, { tone: (x) => (x % 7 === 2 ? -1 : x % 7 === 5 ? 1 : 0) }) });
  for (let x = 4; x < 27; x++) img.px(x, 9, G[x > 18 ? 3 : 2]); for (let x = 2; x < 28; x += 3) img.px(x, 5, CP[4]);
  tassel(img, 1, 6, G, 3); tassel(img, 27, 6, G, 3);
  return done(img);
}

// a spinning wheel: bench on turned legs, the great wheel on its post, the maiden with flyer and bobbin, a distaff of flax
function spinningWheel() {
  const img = new Img(46, 46), sh = new Shape(46, 46);
  sh.rect(2, 26, 36, 3, 1);                                                  // the table
  sh.turn(6, [[29, 1.8], [31, 2.6], [37, 1.4], [43, 2.8], [45, 3]], 2); sh.turn(33, [[29, 1.8], [31, 2.6], [37, 1.4], [43, 2.8], [45, 3]], 2); sh.line(10, 45, 29, 38, 3, 1);   // the legs and the treadle bar
  sh.rect(30, 6, 3, 21, 3);                                                   // the wheel's post
  sh.ring(33, 12, 9.4, 11.5, 4); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.3; sh.line(33 + Math.cos(a) * 2, 12 + Math.sin(a) * 2, 33 + Math.cos(a) * 10, 12 + Math.sin(a) * 10, 4, 1); } sh.ell(33, 12, 2.5, 2.5, 5);
  sh.rect(7, 18, 3, 9, 3); sh.rect(5, 17, 14, 2, 3);                          // the maiden and the mother-of-all
  sh.rect(11, 6, 2, 12, 6);                                                   // the distaff stem
  render(img, sh, { 1: bx(Wd, 3, { hi: 2 }), 2: cy(Wd, 3), 3: cy(Wd, 4), 4: bx(Wd, 3, { hi: 1 }), 5: ba(Wd, 4), 6: cy(Wd, 2) });
  // the drive band, the flyer's U, the bobbin, the flax tow on the distaff (pale, in locks)
  ln(img, 27, 2, 17, 14, GB[2]); ln(img, 25, 21, 17, 15, GB[1]); img.px(16, 14, GB[3]); img.px(16, 15, GB[2]); stamp(img, ['d.d', 'ddd', 'd.d'], { d: Wd[4] }, 15, 13); block(img, 14, 14, 4, 3, Wd, 4);
  for (let y = 1; y < 8; y++) for (let x = 9; x < 15; x++) { const u = Math.abs(x - 11.5), hw = 3.2 - y * 0.2; if (u < hw) img.px(x, y, GB[(x + y) % 3 === 0 ? 4 : x > 11 ? 3 : 2]); }
  // the footman linking treadle to a crank on the wheel, a lit crank pin
  block(img, 3, 42, 12, 3, Wd, 4); img.hline(3, 14, 42, Wd[5]); ln(img, 28, 36, 36, 14, Wd[2]); ln(img, 29, 36, 37, 14, Wd[1]); img.px(36, 14, I[4]); img.px(36, 13, I[5]);
  return done(img);
}

// a hall stand: turned post on a splayed foot, pegs at two heights; a red riding cloak and a felt hat hung on it
function cloakStand() {
  const img = new Img(38, 66), sh = new Shape(38, 66);
  sh.turn(19, [[2, 1], [4, 3], [6, 3], [8, 1.6], [62, 1.8], [65, 2]], 1); sh.ell(19, 4, 3, 3, 4);
  sh.line(19, 63, 4, 65, 2, 2); sh.line(19, 63, 34, 65, 2, 2); sh.rect(2, 64, 6, 2, 2); sh.rect(30, 64, 6, 2, 2);
  sh.line(19, 14, 10, 9, 3, 1); sh.line(19, 14, 28, 9, 3, 1); sh.line(19, 22, 9, 18, 3, 1); sh.line(19, 22, 30, 18, 3, 1);
  render(img, sh, { 1: cy(Wd, 3), 2: bx(Wd, 3, { hi: 1 }), 3: bx(Wd, 4), 4: ba(BR, 4) });
  for (const [x, y] of [[9, 8], [28, 8], [8, 17], [30, 17]]) { img.px(x, y, Wd[5]); } for (const y of [20, 30, 44, 56]) img.hline(18, 20, y, Wd[1]);
  // the cloak, hung by its collar from the left lower peg: gathered at the neck, flaring in deep folds, a scalloped hem
  const cx = 9; for (let y = 18; y < 52; y++) { const k = Math.min(1, (y - 18) / 18), hw = 2.5 + k * 7.5 + (y > 46 ? (y - 46) * 0.2 : 0);
    for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - (cx - hw)) / (hw * 2), f = Math.sin((x - cx) / 2.6 * 1 + 0.6) , t = f > 0.45 ? 3 : f < -0.35 ? 1 : 2, hem = 50 + [0, 2, 1, 3, 0, 2, 1, 3, 1, 2, 0, 3, 1, 2, 0, 1, 2, 0, 1][(x - Math.round(cx - hw) + 19) % 19] % 3;
      if (y >= hem) continue; img.px(x, y, idx(CP, t + (u > 0.8 ? 1 : 0) - (u < 0.12 ? 1 : 0) - (y < 21 ? 1 : 0) - (y > hem - 3 ? 1 : 0))); } }
  for (let x = 6; x < 13; x++) img.px(x, 18, CP[x > 9 ? 4 : 3]); for (let x = 7; x < 12; x++) img.px(x, 19, G[x > 9 ? 3 : 2]);           // the collar's gilt clasp
  // a broad felt hat on the upper right peg: crown and brim in side view, a red band
  const h = new Shape(38, 66); h.rect(25, 1, 8, 6, 1); h.poly([[22, 7], [36, 7], [37, 9], [21, 9]], 2); render(img, h, { 1: cy(Ea, 3), 2: bx(Ea, 3, { hi: 1 }) }); img.hline(25, 32, 5, CP[2]); img.px(32, 4, G[3]);
  return done(img);
}

export const ITEMS = [
  { k: 'tray_stand', title: 'Trestle tray with flagon and goblets', at: 'floor', paint: trayStand },
  { k: 'wine_cooler', title: 'Wine cooler on a stand', at: 'floor', paint: wineCooler },
  { k: 'falcon_perch', title: 'Falcon on a screen perch', at: 'floor', paint: falconPerch },
  { k: 'fire_irons', title: 'Fire irons and bellows', at: 'floor', paint: fireIrons },
  { k: 'towel_horse', title: 'Towel horse with linen', at: 'floor', paint: towelHorse },
  { k: 'kettle_drums', title: 'Herald\'s kettledrums on a trestle', at: 'floor', paint: kettleDrums },
  { k: 'viol_stand', title: 'Bass viol on its stand', at: 'floor', paint: violStand },
  { k: 'faldstool', title: 'Folding X-stool', at: 'floor', paint: faldstool },
  { k: 'spinning_wheel', title: 'Spinning wheel', at: 'floor', paint: spinningWheel },
  { k: 'cloak_stand', title: 'Hall stand with cloak and hat', at: 'floor', paint: cloakStand },
];

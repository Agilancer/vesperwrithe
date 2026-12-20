// Mages' Rise floor scenery B: crystal of the Rise, and what the Chain Duke has sealed (roster in _scenery_a.mjs).
//  sf_crystal_outcrop sf_crystal_sledge sf_geode_half sf_ward_cage sf_chained_coffer sf_orb_stand sf_lamp_pillar sf_cracked_bell
import { mk, item, shifted, Shape, render, box, cyl, flat, block, stoneSh, streaks, footGrime, glyph, etch, nail, prism, rock, limb, strap, post, timber, turned,
  chain, padlock, DOC, idx, cylTone, up, dn, H, cl, lerp, PL, ST, DP, IR, BZ, GV, GL, IC, WD, BK, EA, GR, LF, MS, VB, OC, ROY, CRV, CRB, OAK, SLT, RB, RG, RK, VG } from './_scenery_kit.mjs';

// ---------------------------------------------------------------- 9 crystal breaking out of rock
const crystalOutcrop = () => mk(52, 42, (img) => {
  // the boss of Rise rock, split down its east shoulder; the crystal breaks out of the split and the flanks, it does not sit on top
  prism(img, 29, 30, -Math.PI / 2 + 0.38, 25, 8, CRV, 3, { veil: true, seed: 3, tip: 7 });
  prism(img, 36, 31, -Math.PI / 2 + 0.9, 13, 5, CRB, 2, { seed: 4 });
  rock(img, 2, 41, 30, 27, RK, 3, { cs: 11, seed: 5, prof: (u) => Math.pow(Math.sin(Math.min(1, u * 1.05) * Math.PI * 0.62 + 0.25), 1.2) });
  rock(img, 27, 41, 22, 15, RK, 2, { cs: 9, seed: 8, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.8) * (u < 0.5 ? 1 : 0.9) });
  // the split: a dark wedge down the boss with crystal teeth in it
  for (let y = 16; y < 34; y++) { const x = Math.round(25 + (y - 16) * 0.28); img.px(x, y, DP[0]); img.px(x + 1, y, DP[1]); }
  prism(img, 25.5, 26, -Math.PI / 2 + 0.15, 9, 4, CRV, 3, { seed: 7 });
  prism(img, 9, 30, -Math.PI / 2 - 0.85, 9, 4, CRV, 2, { seed: 6 });
  prism(img, 44, 35, -Math.PI / 2 + 1.15, 6, 3, CRB, 2, { seed: 8 });
  // the ward glow sits in the big spar's heart: a step's lift up its middle, nothing outside it
  for (let y = 8; y < 26; y++) for (let x = 26; x < 40; x++) { if (img.get(x, y) === GV[2] && H(x >> 1, y >> 2, 3) > 0.5) img.px(x, y, GV[3]); }
  footGrime(img, 3, 48, 41, 2, 3, 0.4);
});

// ---------------------------------------------------------------- 10 quarried spars on a sledge
// a hewn block of the outcrop with its crystal still on it, lashed on an oak sledge to be hauled down the Rise
const crystalSledge = () => mk(72, 36, (im) => { const img = shifted(im, 10);
  void 0;
  // the oak runner, its nose curled up to the east with the hauling eye; three bearers across it
  timber(img, 3, 21, 54, 4, OAK, 3, { seed: 3 });
  for (let k = 0; k < 7; k++) { const x = 57 + k, y = 21 - Math.round(k * k * 0.18); for (let j = 0; j < 4; j++) img.px(x, y + j, idx(OAK, 3 + (j === 0 ? 2 : j === 3 ? -1 : 0) + (k > 4 ? 1 : 0))); }
  for (const [dx, dy] of [[0, 0], [1, 0], [-1, 1], [2, 1], [-1, 2], [2, 2], [0, 3], [1, 3]]) img.px(62 + dx, 11 + dy, IR[dx > 0 ? 4 : 2]);
  for (const x of [9, 29, 47]) timber(img, x, 18, 6, 3, OAK, 2, { vert: false, seed: x });
  // the cargo: a block of the Rise's rock hewn square by the quarrymen (punch-marks in rows), a druse of crystal still growing from its top
  prism(img, 19, 9, -Math.PI / 2 - 0.5, 10, 5, CRV, 3, { seed: 1 });
  prism(img, 27, 9, -Math.PI / 2 - 0.08, 16, 7, CRV, 3, { veil: true, seed: 2, tip: 6 });
  prism(img, 35, 9, -Math.PI / 2 + 0.42, 12, 6, CRB, 3, { seed: 3 });
  prism(img, 42, 10, -Math.PI / 2 + 0.95, 8, 5, CRB, 2, { seed: 4 });
  prism(img, 13, 10, -Math.PI / 2 - 1.0, 6, 4, CRV, 2, { seed: 5 });
  block(img, 8, 9, 40, 9, RK, 3, { seed: 6 });
  for (let x = 9; x < 47; x++) { const top = 9 + (H(x >> 2, 1, 8) > 0.6 ? 1 : 0); if (top > 9) img.px(x, 9, 0); }        // its top left rough where the druse was
  for (let y = 11; y < 17; y += 3) for (let x = 10 + (y % 5); x < 46; x += 5 + ((x + y) % 3)) if (H(x, y, 3) > 0.3) { img.px(x, y, RK[1]); img.px(x + 1, y + 1, RK[1]); img.px(x + 1, y, RK[4]); }   // punch-marks, in rows
  for (let y = 0; y < 26; y++) for (let x = 22; x < 34; x++) if (img.get(x, y) === GV[2] && H(x >> 1, y >> 2, 6) > 0.5) img.px(x, y, GV[3]);
  // two lashings round the stack to the bearers, the hauling rope from the eye run down and coiled
  for (const x of [15, 39]) { for (let y = 9; y < 21; y++) { if (!img.a(x, y) && y < 18) continue; img.px(x, y, RB[(y + x) % 3 === 0 ? 1 : 2]); img.px(x + 1, y, RB[(y + x) % 3 === 0 ? 2 : 3]); } img.px(x - 1, 9, RB[2]); img.px(x + 2, 9, RB[3]); }
  for (let k = 0; k <= 8; k++) { const x = 64 + Math.round(k * 0.5), y = 13 + k; img.px(x, y, RB[2]); img.px(x + 1, y, RB[3]); }
  for (let r = 0; r < 3; r++) for (let x = 61 + r; x < 71 - r; x++) { const y = 24 - r; img.px(x, y, RB[1 + ((x + r) % 3 === 0 ? 0 : 1) + (r === 2 ? 1 : 0)]); }
});

// ---------------------------------------------------------------- 11 split geode on chocks
const geodeHalf = () => mk(38, 36, (img) => {
  const cx = 19, cy = 16.5, R = 15.5;
  const rr = (a) => R - 0.9 * (H(Math.floor((a + Math.PI) * 4), 1, 7) > 0.5 ? 1 : 0) - (Math.sin(a * 3 + 1) * 0.6);
  const hol = (a) => 8.6 + Math.sin(a * 2 + 0.7) * 1.4 + Math.sin(a * 5) * 0.6;              // the hollow is not a circle
  // the druse: small crystal faces packed in the hollow, each lit by which way it faces; the hollow lit on its lower west wall
  const cs = 3.6, cell = (px, py) => { const gx = Math.floor(px / cs), gy = Math.floor(py / cs); let d1 = 9, d2 = 9, k = 0, cx0 = 0, cy0 = 0; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const X = gx + a, Y = gy + c, ox = (X + H(X, Y, 31)) * cs, oy = (Y + H(X, Y, 32)) * cs, d = Math.hypot(px - ox, py - oy); if (d < d1) { d2 = d1; d1 = d; k = H(X, Y, 33); cx0 = ox; cy0 = oy; } else if (d < d2) d2 = d; } return { d1, d2, k, cx0, cy0 }; };
  for (let y = 0; y < 36; y++) for (let x = 0; x < 38; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), Ro = rr(a), Hd = hol(a); if (d >= Ro) continue;
    const l = (dx * 0.6 - dy * 0.8) / Math.max(0.5, d); let c;
    if (d > Ro - 3) c = idx(RK, 3 + (l > 0.4 ? 2 : l > 0 ? 1 : l < -0.5 ? -1 : 0) + (H(x >> 1, y >> 1, 3) > 0.8 ? -1 : 0));              // the rough rind, lit on its upper right
    else if (d > Hd + 3.2) { const band = Math.floor((d - Hd - 3.2) * 1.4 + Math.sin(a * 4) * 0.5) % 3; c = [PL[3], IC[2], PL[4]][(band + 3) % 3]; }   // agate bands, wavy
    else if (d > Hd + 2) c = GV[1];
    else if (d > Hd - 4.5 || d > 3) { const px = x + 50.5, py = y + 50.5, v = cell(px, py), wall = -l; let t = 1 + (v.k > 0.6 ? 1 : 0) + (wall > 0.3 ? 1 : wall < -0.4 ? -1 : 0);   // each crystal two flat facets: the one to the moon a step up
      if ((px - v.cx0) * 0.6 - (py - v.cy0) * 0.8 > 0.2) t += 1; if (v.d2 - v.d1 < 0.7) t = 0; c = idx(CRV, t + 1); }
    else c = idx(CRV, 1 + (H(x >> 1, y >> 1, 4) > 0.6 ? 1 : 0));
    img.px(x, y, c); }
  // a few crystal points standing proud on the lit lower wall
  for (const [x, y, a] of [[13, 21, -0.9], [16, 24, -1.3], [21, 24, -1.9], [12, 17, -0.3]]) prism(img, x, y, a, 3, 2, CRV, 4, { free: true, tip: 1 });
  // the cut face's rim is ground flat: the bands catch the moon on the upper right
  for (let y = 0; y < 36; y++) for (let x = 0; x < 38; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx); if (d > rr(a) - 4 && d < rr(a) - 3 && dx * 0.6 - dy * 0.8 > 5) img.px(x, y, PL[5]); }
  // two oak chocks under it
  for (const [x, s] of [[6, 1], [26, -1]]) { timber(img, x, 31, 7, 5, OAK, 3, { seed: x }); for (let j = 0; j < 3; j++) img.px(s > 0 ? x + 6 - j : x + j, 28 + j, OAK[4]); }
});

// ---------------------------------------------------------------- 12 crystal in a ward-cage
const wardCage = () => mk(32, 46, (img) => {
  // the crystal, grown up through the paving
  prism(img, 15, 40, -Math.PI / 2 - 0.1, 28, 9, CRV, 3, { veil: true, seed: 9, tip: 7 });
  prism(img, 9.5, 40, -Math.PI / 2 - 0.55, 15, 6, CRV, 2, { seed: 3 });
  prism(img, 21, 40, -Math.PI / 2 + 0.45, 17, 6, CRB, 2, { seed: 4 });
  for (let y = 16; y < 34; y++) for (let x = 12; x < 19; x++) if (img.get(x, y) === GV[2] && H(x >> 1, y >> 2, 5) > 0.5) img.px(x, y, GV[3]);
  // the stone collar it is set in, a kerb ring seen side-on
  block(img, 2, 39, 28, 7, PL, 3, { seed: 7 });
  for (let x = 3; x < 29; x++) img.px(x, 41, x % 9 === 4 ? PL[2] : PL[4]);
  // the cage: a heavy riveted iron cap with a squat finial, five bars leaded into the collar, two hoops; the door hasp padlocked
  block(img, 3, 8, 26, 3, IR, 3, { hi: 1, bevel: false });
  for (let j = 0; j < 4; j++) for (let x = 15 - (3 - j); x <= 16 + (3 - j); x++) img.px(x, 7 - j, IR[x > 15 ? 4 : 2]);
  for (const x of [5, 15, 25]) img.px(x, 9, IR[5]);
  for (const x of [4, 10, 20, 26]) { for (let y = 11; y < 40; y++) { img.px(x, y, IR[2]); img.px(x + 1, y, IR[4]); } img.px(x, 11, IR[1]); img.px(x + 1, 11, IR[1]); }
  for (const y of [22, 33]) for (let x = 3; x < 29; x++) { img.px(x, y, IR[x > 22 ? 4 : 3]); img.px(x, y + 1, IR[1]); }
  for (let y = 12; y < 39; y++) { img.px(15, y, IR[2]); img.px(16, y, IR[3]); }                    // the door's meeting bar
  padlock(img, 17, 23, 6, 6);
  footGrime(img, 3, 28, 45, 2, 5, 0.4);
});

// ---------------------------------------------------------------- 13 sealed ward-coffer
const chainedCoffer = () => mk(38, 45, (img) => {
  const x0 = 4, w = 30, yb = 31, yt = 15;
  // a stepped ward-stone plinth: the coffer is a reliquary set up on its stone, not a chest on the floor
  stoneSh(img, new Shape(38, 45).rect(1, 40, 36, 5, 1), 1, PL, 2, { seed: 3 });
  stoneSh(img, new Shape(38, 45).rect(3, 35, 32, 5, 1), 1, PL, 3, { seed: 4 });
  for (let x = 4; x < 34; x++) img.px(x, 37, x % 8 === 3 ? PL[2] : PL[1]);                            // a cut fillet round the upper step
  // iron feet, the slate-dark body seen end-on under a low slate gable: iron-bound
  for (const x of [x0 + 1, x0 + w - 4]) block(img, x, 33, 3, 2, IR, 2, { hi: 1, bevel: false });
  block(img, x0 - 1, yb, w + 2, 2, IR, 2, { hi: 1, bevel: false });
  timber(img, x0, yt, w, yb - yt, SLT, 2, { vert: true, seed: 5, run: 4 });
  const gab = new Shape(38, 45); gab.poly([[x0 - 1.5, yt + 0.5], [x0 + w / 2, 5.5], [x0 + w + 1.5, yt + 0.5]], 1); gab.poly([[x0, yt], [x0 + w / 2, 7], [x0 + w, yt]], 2);
  render(img, gab, { 1: { R: IR, b: 3, mode: 'flat', tone: (x, y) => (x > x0 + w / 2 ? 1 : -1) }, 2: { R: SLT, b: 2, mode: 'flat', tone: (x, y) => (y === yt - 1 ? -1 : 0) } });
  for (let k = 0; k < 7; k++) img.px(x0 + w / 2 + k * 2 + 1, 6 + k, IR[4]);
  block(img, x0 - 1, yt, w + 2, 2, IR, 3, { hi: 1, bevel: false });                                  // the lid's iron lip
  // iron corner straps riveted; a plain stone roundel in the gable with a rune cut in it, dead (the wards in it were sold)
  for (const x of [x0, x0 + w - 2]) for (let y = yt + 2; y < yb; y++) { img.px(x, y, IR[x === x0 ? 1 : 3]); img.px(x + 1, y, IR[x === x0 ? 2 : 4]); if ((y - yt) % 5 === 3) img.px(x + 1, y, IR[5]); }
  for (let y = 8; y < 15; y++) for (let x = x0 + 11; x < x0 + 19; x++) { const d = Math.hypot(x + 0.5 - (x0 + 15), y + 0.5 - 11.5); if (d < 3.4) img.px(x, y, d > 2.4 ? PL[(x >= x0 + 15) ? 3 : 1] : PL[2]); }
  for (const [x, y] of [[14, 9], [14, 10], [14, 11], [14, 12], [14, 13], [15, 10], [16, 9], [15, 12], [16, 11]]) img.px(x0 + x, y, DP[1]);
  // the Duke's chain, its paint gone dull and dark with dirt (brown more than ochre): twice round the body, padlocked where the turns meet on the east
  chain(img, [[x0 - 1, yt + 5], [x0 + w + 1, yt + 5]], DOC, 2);
  chain(img, [[x0 - 1, yt + 11], [x0 + w + 1, yt + 11]], DOC, 2, { phase: 1 });
  padlock(img, x0 + w - 4, yt + 6, 6, 6, DOC);
});

// ---------------------------------------------------------------- 14 ward-orb on a stand
const orbStand = () => mk(22, 48, (img) => {
  const cx = 11;
  // a ward-stone baluster pedestal: a square foot, a base moulding, the turned baluster, a capital slab, a shallow stone cup
  block(img, 4, 43, 14, 5, PL, 2, { hi: 1, seed: 4 });
  turned(img, cx, [[40, 3.6], [41, 4.6], [42, 5.4]], PL, 3);
  turned(img, cx, [[24, 1.9], [25, 2.1], [26, 2.6], [27, 3], [28, 3.4], [30, 3.9], [32, 4.2], [34, 4.2], [36, 3.8], [37, 3.3], [38, 2.8], [39, 2.6]], PL, 3);
  for (const y of [29, 35]) for (let x = cx - 3; x <= cx + 3; x++) if (img.a(x, y)) img.px(x, y, x > cx + 1 ? PL[3] : PL[2]);     // two cut rings round its belly
  block(img, 5, 21, 12, 3, PL, 3, { hi: 1, bevel: false });
  turned(img, cx, [[18, 2.2], [19, 2.6], [20, 3.4]], PL, 3);
  // the orb: dark at its rim, the moon's glint on its upper right; inside, the light it gathers lies on its lower west, and that is where
  // the ward's violet shows (a crescent, a step's lift, never a pupil)
  const ocx = 11, ocy = 9.5, r = 6.2;
  for (let y = 0; y < 17; y++) for (let x = 3; x < 20; x++) { const dx = x + 0.5 - ocx, dy = y + 0.5 - ocy, d = Math.hypot(dx, dy); if (d >= r) continue; const u = dx / r, v = dy / r;
    let c = IC[2]; if (d > r - 1.2) c = IC[1]; else if (u - v < -0.55 && d > r - 3.2) c = GV[2]; else if (u - v < -0.25 && d > r - 3.6) c = IC[3];
    if (u > 0.15 && v < -0.2 && d > r - 2.6 && d < r - 1.1) c = IC[5];
    img.px(x, y, c); }
  // the cup's lip in front of the orb's foot
  turned(img, cx, [[14, 4.6], [15, 4.9], [16, 4.2], [17, 3]], PL, 3);
  for (let x = cx - 4; x <= cx + 4; x++) img.px(x, 14, x > cx + 1 ? PL[6] : PL[5]);
});

// ---------------------------------------------------------------- 15 ward-lamp pillar (unlit)
const lampPillar = () => mk(24, 86, (img) => {
  const cx = 12;
  block(img, 4, 79, 16, 7, PL, 2, { seed: 4 }); block(img, 6, 75, 12, 4, PL, 3, { hi: 1, bevel: false });
  // the shaft: tall pale drums with thin violet-black rings of the ablaq between them
  for (let y = 30, c = 0; y < 75; c++) { const dark = c % 2 === 1, hh = dark ? 3 : 12, R = dark ? VB : PL, b = dark ? 2 : 3; for (let j = 0; j < hh && y + j < 75; j++) for (let i = 0; i < 8; i++) img.px(8 + i, y + j, idx(R, b + cylTone((i + 0.5) / 8) + (j === 0 ? 1 : 0))); y += hh; }
  block(img, 6, 27, 12, 3, PL, 3, { hi: 1, bevel: false });                                        // the capital
  // the lamp-head: a stone box with ONE pointed lancet through it; in it, the crystal that holds the ward-light; knotwork carved either side
  block(img, 4, 11, 16, 16, PL, 3, { seed: 6 });
  for (let y = 13; y < 25; y++) for (let x = 9; x < 15; x++) { const ax = Math.abs(x + 0.5 - cx); if (y < 16 && ax > (y - 12) * 1.1) continue; const edge = ax > 2.2 || y === 24;
    img.px(x, y, edge ? (x < cx ? PL[1] : GV[1]) : (y > 20 ? GV[2] : y > 16 ? (x >= cx ? GV[3] : GV[2]) : GV[1])); }
  prism(img, 12, 24, -Math.PI / 2 + 0.1, 8, 3, CRV, 3, { free: true, tip: 2 });
  for (const ox of [6, 16]) for (let y = 14; y < 24; y++) { const k = (y - 14) % 4; if (k === 0 || k === 2) { img.px(ox, y, PL[2]); img.px(ox + 1, y, PL[4]); } else img.px(ox + (k === 1 ? 1 : 0), y, PL[2]); }
  // the slate cap with a brass knop
  const cap = new Shape(24, 86); cap.poly([[2.5, 11.5], [cx, 3.5], [21.5, 11.5]], 1); render(img, cap, { 1: { R: SLT, b: 3, mode: 'flat', tone: (x, y) => (x >= cx ? 1 : 0) + ((y - 4) % 3 === 2 ? -1 : 0) } });
  for (let k = 0; k < 4; k++) { img.px(cx + k * 2, 4 + k * 2, SLT[5]); img.px(cx + k * 2 + 1, 5 + k * 2, SLT[5]); }
  for (const [dx, dy, t] of [[-1, 1, 2], [0, 1, 4], [-1, 2, 2], [0, 2, 3]]) img.px(cx + dx, dy, IR[t]);
  streaks(img, 5, 18, 12, 10, 0.3, 4, PL);
});

// ---------------------------------------------------------------- 16 cracked ward-bell on chocks
const crackedBell = () => mk(46, 36, (img) => {
  const cx = 18;
  // two oak chocks; the bell stood mouth-down on them
  for (const x of [3, 26]) timber(img, x, 31, 7, 5, OAK, 3, { seed: x });
  const sh = turned(img, cx, [[3, 3], [4, 7], [6, 9], [8, 10], [14, 10.5], [20, 11.5], [24, 13], [27, 15], [29, 16], [31, 16]], BZ, 2);
  // the crown's canon (its hanging loop)
  for (const [dx, dy, t] of [[-2, 0, 3], [-1, 0, 4], [0, 0, 4], [1, 0, 5], [-3, 1, 2], [2, 1, 5], [-3, 2, 2], [2, 2, 4]]) img.px(cx + dx, 1 + dy, BZ[t]);
  // its age: verdigris down the waist in runs, the glyph band raised at the shoulder, the sound-bow's lip
  for (let x = cx - 9; x < cx + 9; x++) { img.px(x, 8, BZ[x > cx + 2 ? 4 : 3]); img.px(x, 13, BZ[x > cx + 2 ? 3 : 1]); }
  for (let k = 0; k < 4; k++) glyph(img, cx - 9 + k * 5, 9, [0, 3, 5, 2][k], 0, { rows: [0, 2, 3, 4], cols: [0, 1, 3, 4] });
  for (let x = cx - 15; x < cx + 16; x++) { if (img.a(x, 28)) img.px(x, 28, BZ[x > cx + 4 ? 4 : 3]); }
  // the crack: up from the lip, jagged, its east edge lit
  const crack = [[cx + 5, 30], [cx + 5, 29], [cx + 4, 28], [cx + 4, 27], [cx + 5, 26], [cx + 5, 25], [cx + 4, 24], [cx + 4, 23], [cx + 3, 22], [cx + 4, 21]];
  // verdigris only where the water ran: down the crack's shaded side (a run widening as it goes down), and along the lip where it dripped
  for (const [x, y] of crack) { if (y < 23) continue; img.px(x - 1, y, VG[1]); if (y > 25) img.px(x - 2, y, VG[y > 28 ? 1 : 0]); if (y > 28) img.px(x - 3, y, VG[0]); }
  for (let x = cx - 15; x < cx + 16; x++) { const p = H(x >> 2, 0, 23); if (!img.a(x, 30)) continue; if (p > 0.4) img.px(x, 30, VG[1]); if (p > 0.72 && img.a(x, 29)) img.px(x, 29, VG[0]); }
  for (const [x, y] of crack) { img.px(x, y, DP[0]); if (img.a(x + 1, y)) img.px(x + 1, y, BZ[5]); }
  // the clapper laid by it: an iron shank with its ball and its flight
  limb(img, 32, 33.5, 43, 34, 2, 2, IR, 3);
  const b = new Shape(46, 36); b.ell(39, 33, 3.2, 3, 1); render(img, b, { 1: { R: IR, b: 3, mode: 'ball' } });
  for (let j = 0; j < 3; j++) { img.px(44, 32 + j, IR[3]); img.px(45, 32 + j, IR[4]); }
});

export const ITEMS = [
  item('sf_crystal_outcrop', 'crystal breaking out of rock', crystalOutcrop),
  item('sf_crystal_sledge', 'quarried crystal on a sledge', crystalSledge),
  item('sf_geode_half', 'split geode on chocks', geodeHalf),
  item('sf_ward_cage', 'crystal in a ward-cage', wardCage),
  item('sf_chained_coffer', 'sealed ward-coffer', chainedCoffer),
  item('sf_orb_stand', 'ward-orb on a pedestal', orbStand),
  item('sf_lamp_pillar', 'ward-lamp pillar (unlit)', lampPillar),
  item('sf_cracked_bell', 'cracked ward-bell on chocks', crackedBell),
];

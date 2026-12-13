// Large scenery, batch A: the great floor pieces.
import { Img, Shape, render, stamp, cord, chainS, bellG, flame, idx, hash, block, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, Pl, BR, DP, HL, Rp, Bn, done, mk, shp, bx, cy, cH, ba, fl, mail, postV, beamH, oak, ashlar, strap, rivets, rod, blade, swordV, cloth, wheel, barrel, suit, anvil, chain } from './_large_kit.mjs';
import { tube, mailRings, breastplate, torchHead } from './_large_kit.mjs';

// carve an arched niche into a stone mass: dark back wall, lit jamb on the east, a sill
function niche(img, x0, y0, x1, y1) { const w = x1 - x0, r = w / 2;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const u = x + 0.5 - (x0 + r); if (y < y0 + r && u * u + (y + 0.5 - (y0 + r)) ** 2 > r * r) continue;
    let c = idx(DP, 2 + (y - y0 > r + 20 ? 0 : 0)); if (x < x0 + 2) c = DP[0]; else if (x >= x1 - 2) c = idx(St, 2); if (y < y0 + r && u * u + (y + 0.5 - (y0 + r)) ** 2 > (r - 2) ** 2) c = DP[0]; if ((x - x0) % 12 === 11 && y > y0 + r) c = DP[1]; if (y > y0 + r && (y - y0 - r) % 10 === 9) c = DP[1]; img.px(x, y, c); } }

function plateNiche() { const w = 92, h = 140, img = new Img(w, h);
  ashlar(img, 0, 0, w, h - 8, { seed: 11, ch: 10, bw: 18 }); block(img, 0, h - 8, w, 8, St, 4); block(img, 4, h - 12, w - 8, 4, St, 4);
  for (let x = 0; x < w; x += 18) img.px(x, h - 4, St[2]);
  niche(img, 18, 14, w - 18, h - 12);
  for (let x = 18; x < w - 18; x++) img.px(x, h - 12, idx(St, 5)); // the sill, lit
  for (let y = 14; y < h - 12; y += 1) { /* a keystone */ } block(img, 40, 6, 12, 10, St, 5); img.px(45, 10, St[2]);
  suit(img, 46, 42, { plume: CP }); // the suit; its stand beneath
  for (let j = 98; j < 126; j++) img.px(46, j, I[2]); block(img, 36, 126, 20, 3, I, 3); // pole and base
  // the banner on a pole, hung over the niche's west side
  block(img, 12, 28, 36, 3, Wd, 4); block(img, 10, 27, 3, 5, G, 4); block(img, 46, 27, 3, 5, G, 4);
  cloth(img, 17, 31, 22, 62, CP, 3, { tails: 'swallow', trim: G, sides: true, per: 9, sway: 1.5 }); bellG(img, 28, 42, G, 3);
  cord(img, 20, 30, 22, 25, G, 2);
  return done(img); }

function siegeRam() { const w = 186, h = 92, img = new Img(w, h);
  // the chassis, then the roof on posts
  block(img, 20, 60, 130, 6, Wd, 3); block(img, 20, 66, 130, 3, Wd, 2);
  for (const x of [26, 66, 108, 142]) postV(img, x, 18, 6, 44, Wd, 3);
  // roof: pitched shingle of oak boards, iron ribs
  const sh = new Shape(w, h); sh.poly([[14, 22], [30, 4], [140, 4], [158, 22]], 1); render(img, sh, { 1: bx(Wd, 3, { hi: 1 }) });
  for (let y = 5; y < 22; y += 4) for (let x = 16; x < 156; x++) { const k = Math.floor((x + (y / 4) * 7) / 14); if (img.a(x, y)) img.px(x, y, (x + (y / 4) * 7) % 14 === 0 ? Wd[1] : (y === 5 ? Wd[4] : Wd[2])); }
  for (const x of [34, 70, 108, 138]) strap(img, x, 4, 3, 19, 3, 5);
  for (let x = 18; x < 156; x += 5) { img.px(x, 22, Wd[1]); } // the dark underside
  // hide stretched over the roof, scorched at the left
  for (let y = 6; y < 21; y++) for (let x = 20; x < 150; x++) { if (hash(x >> 2, y >> 2, 4) > 0.8 && img.a(x, y)) img.px(x, y, idx(Lt, 1 + (x > 92 ? 1 : 0))); }
  // the ram: a trunk hung on chains, its iron head
  for (const x of [58, 112]) { chain(img, x, 22, 42); }
  beamH(img, 6, 40, 160, 12, Wd, 3, { grain: (i, j) => ((i + j * 3) % 17 === 0 ? -1 : 0) }); for (const x of [48, 74, 100, 126]) { block(img, x, 39, 3, 14, I, 3); rivets(img, [[x, 42], [x, 48]]); }
  // the head: a ram's skull of black iron with horns and eye
  const hd = new Shape(w, h); hd.poly([[0, 40], [10, 36], [18, 38], [18, 54], [8, 56], [0, 51]], 1); hd.ring(8, 36, 3, 6, 2, -Math.PI * 1.1, Math.PI * 0.1); hd.ring(8, 56, 3, 6, 2, -Math.PI * 0.1, Math.PI * 1.1); render(img, hd, { 1: bx(I, 3, { hi: 2 }), 2: cy(I, 3) });
  img.px(8, 44, DP[0]); img.px(9, 44, DP[0]); img.px(3, 49, I[1]); img.px(4, 49, I[1]); img.hline(1, 8, 41, I[5]);
  for (const j of [44, 48, 52]) img.px(17, 40 + (j - 44), I[1]);
  // wheels
  wheel(img, 40, 72, 17, { spokes: 8, rot: 0.3 }); wheel(img, 128, 72, 17, { spokes: 8, rot: 0.6 }); wheel(img, 164, 74, 14, { spokes: 6, rot: 0.1 });
  // a pull-bar and rope
  rod(img, 160, 62, 184, 70, Wd, 3, 3); cord(img, 176, 68, 160, 58, Rp, 2, 3);
  return done(img); }

function ballista() { const w = 146, h = 126, img = new Img(w, h);
  // trestle and wheel
  rod(img, 46, 68, 22, 120, Wd, 3, 5); rod(img, 62, 68, 80, 120, Wd, 3, 5); block(img, 18, 118, 66, 6, Wd, 3); block(img, 70, 118, 20, 6, Wd, 3);
  wheel(img, 100, 110, 14, { spokes: 6, rot: 0.2 }); block(img, 56, 68, 56, 6, Wd, 3);
  // the stock: a long beam with a groove, the slider on top
  beamH(img, 18, 56, 118, 12, Wd, 3, { grain: (i, j) => ((i * 2 + j) % 19 === 0 ? -1 : 0) }); for (let x = 20; x < 126; x++) img.px(x, 58, Wd[1]);
  for (const x of [34, 60, 90, 114]) { block(img, x, 55, 3, 14, I, 3); rivets(img, [[x, 58]]); }
  // the bow: two arms out of two torsion drums, tips lashed with the bowstring
  const arms = new Shape(w, h); arms.curve([[28, 24], [14, 14], [4, 6]], 1, 4); arms.curve([[28, 96], [14, 106], [4, 114]], 1, 4); arms.rect(18, 22, 18, 76, 2); render(img, arms, { 1: cy(Wd, 3), 2: bx(Wd, 3, { hi: 1 }) });
  for (const cyy of [32, 88]) { for (let y = -12; y <= 12; y++) for (let x = -12; x <= 12; x++) { if (x * x + y * y > 144) continue; const d = Math.hypot(x, y); let t = d > 10.2 ? 2 : (Math.floor(Math.atan2(y, x) * 6 + d * 0.9) & 1) ? 3 : 4; if (d > 10.2 && x < 0) t = 1; if (d > 5 && y < -4 && x > 2) t += 0; if (d < 3) t = 5; img.px(26 + x, cyy + y, idx(d > 10.2 ? I : Rp, t)); } rivets(img, [[26, cyy], [26, cyy]], I); }
  block(img, 8, 52, 12, 24, I, 3); strap(img, 10, 40, 2, 8, 3);
  img.line(5, 8, 36, 56, Rp[1]); img.line(6, 8, 37, 56, Rp[3]); img.line(5, 114, 36, 66, Rp[1]); img.line(6, 114, 37, 66, Rp[3]);
  // the bolt, laid in the groove, its iron head and fletching
  for (let x = 14; x < 120; x++) { img.px(x, 52, Wd[x < 100 ? 4 : 3]); img.px(x, 53, Wd[2]); } for (let k = 0; k < 4; k++) { img.px(110 + k * 2, 50, Pl[2]); img.px(111 + k * 2, 51, CP[2]); }
  const hd = new Shape(w, h); hd.poly([[8, 49], [20, 50], [20, 55], [8, 56], [0, 53]], 1); render(img, hd, { 1: bx(S, 3) }); img.hline(1, 18, 50, S[5]);
  // the winch: a drum, a crank, a ratchet, at the stock's rear
  block(img, 124, 44, 10, 28, Wd, 3); beamH(img, 118, 48, 22, 8, Wd, 3); for (let y = 46; y < 70; y += 3) { img.px(132, y, I[4]); img.px(133, y + 1, I[1]); } rod(img, 134, 58, 142, 38, I, 3, 2); block(img, 140, 34, 5, 5, Wd, 4);
  return done(img); }

function quintain() { const w = 124, h = 156, img = new Img(w, h);
  // post set in a stone footing, braced, with a revolving cross-arm
  block(img, 34, 142, 56, 14, St, 3); ashlar(img, 35, 143, 54, 13, { seed: 5, ch: 6, bw: 12 });
  postV(img, 54, 28, 14, 116, Wd, 3, { grain: (i, j) => ((Math.floor(j / 7) + i) % 6 === 0 ? -1 : 0) });
  for (const [x0, x1] of [[40, 56], [82, 66]]) rod(img, x0, 138, x1, 100, Wd, 3, 4);
  block(img, 50, 116, 22, 4, I, 3); block(img, 50, 70, 22, 3, I, 3);
  // the cap with the pivot and the arm
  block(img, 50, 22, 22, 8, Wd, 4); block(img, 56, 14, 10, 8, I, 3); rivets(img, [[60, 17]]);
  beamH(img, 6, 24, 112, 8, Wd, 3, { grain: (i, j) => ((i * 3 + j) % 13 === 0 ? -1 : 0) });
  strap(img, 36, 23, 3, 10, 3, 4); strap(img, 88, 23, 3, 10, 3, 4);
  // the target shield (left): kite, red and gold, dented, on a short arm
  const sh = new Shape(w, h); sh.poly([[0, 34], [26, 34], [28, 62], [13, 82], [-2, 62]], 1); render(img, sh, { 1: bx(CP, 3, { hi: 1 }) });
  for (let y = 35; y < 80; y++) for (let x = 1; x < 27; x++) if (img.a(x, y) && ((x > 12 && x < 15) || y > 34 && y < 37)) img.px(x, y, G[3]);
  for (let y = 36; y < 62; y++) for (let x = 2; x < 26; x++) if (img.a(x, y) && Math.abs(x - 13.5) < 3 && Math.abs(y - 46) < 7 && 0) img.px(x, y, G[3]);
  bellG(img, 13, 40, G, 3); for (let i = 0; i < 4; i++) { img.px(5 + i, 56 + i, CP[1]); img.px(6 + i, 56 + i, CP[1]); } img.hline(2, 24, 34, G[4]);
  block(img, 10, 34, 6, 3, I, 3); // the boss strap
  // the sandbag (right): a canvas sack on a chain, swung back
  chain(img, 112, 32, 56); const bag = new Shape(w, h); bag.poly([[100, 56], [124, 56], [126, 78], [124, 100], [114, 106], [104, 100], [100, 78]], 1); render(img, bag, { 1: cy(Rg, 2) });
  block(img, 103, 54, 18, 4, Lt, 3); for (let y = 62; y < 100; y += 6) for (let x = 102; x < 124; x++) if (img.a(x, y)) img.px(x, y, Rg[1]); for (let i = 0; i < 3; i++) img.px(110 + i, 80 + i, Rg[1]);
  // sand spilled from a tear
  for (let k = 0; k < 8; k++) { img.px(118 + (k % 3), 100 + k * 5 % 40 + 4, idx(Z.dirt, 3)); }
  return done(img); }

function rackTwoStorey() { const w = 156, h = 142, img = new Img(w, h);
  block(img, 0, 134, 156, 8, Wd, 2); // the sill
  for (const x of [4, 64, 124]) postV(img, x, 6, 8, 132, Wd, 3, { grain: (i, j) => ((j + i * 5) % 17 === 0 ? -1 : 0) });
  block(img, 2, 2, 132, 7, Wd, 4); block(img, 2, 66, 132, 6, Wd, 4); block(img, 2, 70, 132, 3, Wd, 2); // top and mid rail, the walkway
  block(img, 2, 116, 132, 5, Wd, 4);
  // the upper tier: swords hung by the crossguards from the mid beam, pointing down; a back board behind
  for (let i = 0; i < 9; i++) { const x = 14 + i * 12 + (i > 4 ? 0 : 0); if (x > 118 && x < 126) continue; block(img, x - 1, 22, 5, 3, Lt, 3); swordV(img, x, 14, 30 + (i % 3) * 4, { g: i % 2 ? Lt : Lt, gd: i % 3 === 0 ? G : BR }); }
  for (const x of [26, 90]) for (let y = 26; y < 52; y += 4) img.hline(x, x + 10, y, Wd[1]);
  // a railing on the walkway
  for (let x = 6; x < 130; x += 12) img.vline(x, 44, 66, Wd[3]); img.hline(2, 134, 44, Wd[4]); img.hline(2, 134, 45, Wd[2]);
  // the lower tier: spears and halberds set in sockets, staves up past the beam
  const spearHead = (x, y, k) => { for (let j = 0; j < 8; j++) { const hw = j < 2 ? 0 : j < 5 ? 1 : 0; img.px(x, y + j, S[3]); img.px(x + 1, y + j, S[4]); if (k && j >= 4 && j < 7) { img.px(x - 1 - (j - 4), y + j, S[2]); img.px(x + 2 + (j - 4), y + j, S[3]); } } img.px(x, y - 1, S[4]); };
  for (let i = 0; i < 10; i++) { const x = 12 + i * 11, top = 74 + (i % 4) * 3; if (x > 112 && x < 124) continue; for (let y = top + 8; y < 118; y++) { img.px(x, y, Wd[3]); img.px(x + 1, y, Wd[4]); } spearHead(x, top, i % 3 === 0); }
  // below: a row of shields and axes leaning, then crates
  for (let i = 0; i < 4; i++) { const x = 8 + i * 28; block(img, x, 122, 20, 11, i % 2 ? Wd : CP, i % 2 ? 3 : 2); img.hline(x + 1, x + 18, 122, G[2]); img.px(x + 10, 127, I[5]); }
  // the ladder at the right, tied off at the beam
  rod(img, 132, 6, 132, 134, Wd, 3, 3); rod(img, 150, 6, 150, 134, Wd, 3, 3); for (let y = 12; y < 132; y += 10) { block(img, 133, y, 17, 3, Wd, 4); }
  for (const y of [8, 66]) { block(img, 130, y, 22, 3, I, 3); }
  return done(img); }

function forgeHearth() { const w = 168, h = 150, img = new Img(w, h), flames = [];
  // the stone hearth and the hood rising to the chimney
  ashlar(img, 40, 90, 92, 60, { seed: 21, ch: 8, bw: 16, b: 3 }); block(img, 36, 86, 100, 6, St, 5); block(img, 36, 144, 100, 6, St, 3);
  const hood = new Shape(w, h); hood.poly([[34, 84], [138, 84], [112, 30], [60, 30]], 1); render(img, hood, { 1: cy(I, 3) });
  for (let y = 32; y < 84; y += 11) for (let x = 36; x < 138; x++) if (img.a(x, y)) img.px(x, y, I[1]); for (const x of [58, 86, 114]) for (let y = 34; y < 84; y++) if (img.a(x + (y - 34) / 6 * (x < 86 ? -1 : x > 86 ? 1 : 0), y)) img.px(Math.round(x + (y - 34) / 6 * (x < 86 ? -1 : x > 86 ? 1 : 0)), y, I[2]);
  rivets(img, [[40, 80], [132, 80], [64, 40], [106, 40], [50, 62], [122, 62]]); for (let x = 36; x < 138; x++) img.px(x, 84, I[5]);
  block(img, 72, 0, 28, 32, St, 3); ashlar(img, 73, 1, 26, 30, { seed: 3, ch: 7, bw: 12, b: 3 }); block(img, 70, 0, 32, 4, St, 5);
  // the fire mouth: arched, deep red, coals
  for (let y = 98; y < 144; y++) for (let x = 56; x < 116; x++) { const u = x - 86, top = 98 + 12 - Math.sqrt(Math.max(0, 900 - u * u)) * 0.4; if (y < top) continue; let c = E.flame[0]; if (y > 132) c = E.flame[1]; else if (y > 118) c = (x + y) % 5 < 2 ? E.flame[1] : E.flame[0]; if (Math.abs(u) > 27) c = DP[0]; img.px(x, y, c); }
  for (let i = 0; i < 14; i++) { const x = 60 + i * 4, hh = 8 + (i * 7) % 12; flame(img, x, 143, hh, FL); } flame(img, 86, 138, 22, FL); flames.push([86, 120], [70, 124], [102, 124]);
  for (let x = 54; x < 118; x += 3) { img.px(x, 143, FL[3]); img.px(x + 1, 144, FL[2]); }
  block(img, 52, 94, 68, 4, St, 4); rivets(img, [[56, 96], [112, 96]]);
  // the bellows: leather and oak boards, a nozzle into the hearth, a lever
  const bl = new Shape(w, h); bl.poly([[0, 100], [26, 108], [26, 134], [0, 140]], 1); bl.poly([[0, 100], [30, 112], [30, 116], [0, 104]], 2); bl.poly([[0, 136], [30, 130], [30, 134], [0, 142]], 2); render(img, bl, { 1: cy(Lt, 3), 2: bx(Wd, 3) });
  for (const y of [112, 118, 124]) for (let x = 3; x < 25; x += 2) img.px(x, y + (x >> 4), Lt[2]); rod(img, 28, 124, 56, 126, I, 3, 3); rivets(img, [[10, 106], [10, 138]]);
  rod(img, 12, 100, 8, 70, Wd, 3, 3); rod(img, 8, 70, 8, 62, Wd, 3, 2); block(img, 4, 58, 8, 6, Wd, 4); cord(img, 6, 104, 8, 66, Rp, 2, 0);
  // the anvil on a stump, hammer and tongs
  block(img, 140, 126, 24, 24, Wd, 3); for (let y = 128; y < 148; y += 4) img.hline(142, 160, y, Wd[2]); block(img, 138, 122, 28, 5, Wd, 4);
  anvil(img, 142, 122, { w: 22 }); rod(img, 150, 106, 164, 90, Wd, 3, 3); block(img, 158, 86, 10, 9, I, 3); img.px(164, 84, I[5]);
  for (let i = 0; i < 2; i++) rod(img, 40 + i * 5, 78, 44 + i * 5, 52, I, 3, 2);
  return { img: done(img), flames }; }

export const A = [
  { k: 'plate_niche', title: 'Suit of plate in its niche', at: 'floor', paint: plateNiche },
  { k: 'siege_ram', title: 'Siege ram on wheels', at: 'floor', paint: siegeRam },
  { k: 'great_ballista', title: 'Great ballista', at: 'floor', paint: ballista },
  { k: 'quintain_yard', title: 'Drill-yard quintain', at: 'floor', paint: quintain },
  { k: 'rack_two_storey', title: 'Two-storey weapon rack', at: 'floor', paint: rackTwoStorey },
  { k: 'forge_hearth', title: 'Forge hearth with hood and bellows', at: 'floor', paint: forgeHearth },
];

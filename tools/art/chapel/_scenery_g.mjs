// Chapel scenery, part G: hung from the vault (every piece starts at the top edge, where it is fastened).
import { Img, Shape, render, idx, hash, E, Z, M, BZ, G, W, I, Wd, CP, done, up, dn, bx, cy, cH, ba, mk, block, chainV, chainS, cord, rod, cloth, stamp, planks, postV, beamH, oak, head, hand, cup, taper, ST, HL, WX, lily, raven, GLS, GLR, GLG, glass, veins, bellS, bellG, ringF, GS, LF } from './_scenery_kit.mjs';

// a sanctuary lamp: red glass in a brass cage, three chains meeting at a ring under a ceiling plate
function sanctuaryLamp() {
  const img = new Img(30, 78), fl = [];
  block(img, 8, 0, 14, 3, I, 3); img.px(15, 3, I[3]); chainS(img, 15, 3, 15, 22, I, 0); ringF(img, 15, 24, 3, BZ, 4, 1); chainS(img, 14, 25, 6, 40, I, 0); chainS(img, 16, 25, 24, 40, I, 0);
  for (let y = 40; y < 64; y++) { const hw = y < 44 ? 5 + (y - 40) : y < 58 ? 9 : 9 - (y - 58) * 1.1; for (let x = 15 - 10; x < 25; x++) { const d = x + 0.5 - 15; if (Math.abs(d) < hw) img.px(x, y, E.glassR[Math.max(0, Math.min(4, (d > 3 ? 3 : d > -3 ? 2 : 1) - (y > 60 ? 1 : 0)))]); } }
  for (const x of [6, 10, 15, 20, 24]) img.vline(x, 41, 60, BZ[x > 15 ? 5 : 3]); img.hline(5, 25, 40, BZ[5]); img.hline(5, 25, 41, BZ[3]); stamp(img, ['bbbbbbbb', '.bBBBBb.', '..bbbb..'], { b: BZ[3], B: BZ[4] }, 11, 62);
  for (let j = 0; j < 6; j++) { img.px(15, 58 - j, E.flame[3 - (j > 3 ? 1 : 0)]); img.px(14, 58 - j, E.flame[2]); } fl.push([15, 52]);
  chainS(img, 15, 65, 15, 72, BZ, 0); stamp(img, ['.b.', 'bBb', '.b.'], { b: BZ[3], B: BZ[5] }, 14, 72);
  return { img: done(img), flames: fl };
}
// a corona lucis: a brass hoop (seen edge-on, a flat pierced band) hung on three chains that gather at a ceiling plate,
// candles standing in cups round its rim, a lily-drop under the middle
function candleBeam() {
  const img = new Img(64, 60), fl = [];
  block(img, 26, 0, 12, 3, I, 3); img.px(31, 3, I[3]); img.px(32, 3, I[3]);
  chainS(img, 31, 3, 7, 25, I, 0); chainS(img, 32, 3, 56, 25, I, 0); chainS(img, 32, 3, 32, 25, I, 0);
  // the hoop: rounded ends, a lit top rim, a band pierced with little trefoil holes, a dark lower rim
  for (let x = 3; x < 61; x++) { const e = Math.min(x - 3, 60 - x), cut = e < 2 ? 2 - e : 0;
    for (let y = 25 + cut; y < 33 - cut; y++) { const j = y - 25; let t = j === 0 ? 6 : j === 1 ? 5 : j < 6 ? 4 - (x < 12 ? 1 : 0) + (x > 52 ? 1 : 0) : j === 6 ? 3 : 2; if (j >= 2 && j <= 5 && x % 6 === 3 && j !== 2 && j !== 5) t = 0; img.px(x, y, j >= 2 && j <= 5 && x % 6 === 3 && (j === 3 || j === 4) ? BZ[0] : BZ[t]); } }
  for (let x = 4; x < 60; x += 6) { img.px(x + 2, 24, BZ[4]); img.px(x + 3, 24, BZ[5]); }
  // cups (little brass sockets) and the candles in them
  for (let k = 0; k < 5; k++) { const x = 8 + k * 12, h = 11 + (k % 2) * 2;
    block(img, x - 3, 22, 7, 2, BZ, 4); block(img, x - 2, 24, 5, 1, BZ, 2);
    for (let j = 0; j < h; j++) { img.px(x, 21 - j, WX[2]); img.px(x - 1, 21 - j, WX[1]); img.px(x + 1, 21 - j, WX[0]); } img.px(x, 20 - h, I[1]); fl.push([x, 18 - h]); }
  // the drop: a bead and a lily bud on a short stem
  stamp(img, ['..b..', '.bBb.', 'bBBBb', '.bBb.', '..b..', '..b..', '.bBb.', '.bbb.', '..b..'], { b: BZ[3], B: BZ[5] }, 30, 33);
  return { img: done(img), flames: fl };
}
// the ringing chamber's ropes: three woollen sallies on ropes coming down through holes in the boards above
function bellRopes() {
  const img = new Img(48, 92);
  block(img, 0, 0, 48, 6, Wd, 3); oak(img, 0, 0, 48, 6, 3, { bs: 6, vert: false, seed: 3 });
  for (const [x, dx, len] of [[10, 1, 74], [24, -1, 84], [38, 1, 70]]) { block(img, x - 3, 5, 7, 2, I, 3); for (let j = 0; j < len; j++) { const X = x + Math.round(Math.sin(j * 0.07 + x) * dx * 1.2); img.px(X, 7 + j, E.wood[3 + (j & 1)]); img.px(X + 1, 7 + j, E.wood[2]); }
    const sy = 7 + Math.round(len * 0.55); for (let j = 0; j < 16; j++) for (let i = -2; i <= 3; i++) img.px(x + i + Math.round(Math.sin(sy * 0.07 + x) * dx * 1.2), sy + j, (j % 5 < 3) ? (x === 24 ? E.carpet[3 - (i > 1 ? 0 : 1)] : GLS[3 + (i > 1 ? 1 : 0)]) : M[6 - (i < 0 ? 1 : 0)]);
    for (let i = 0; i < 4; i++) img.px(x + i - 1 + Math.round(Math.sin(7 + len * 0.07 + x) * dx * 1.2), 7 + len + 0, E.wood[2]); }
  return done(img);
}
// a pyx under its canopy: a conical veil of white silk on a hoop, a little brass pyx beneath, all on a cord from a pulley
function pyxCanopy() {
  const img = new Img(34, 64);
  block(img, 11, 0, 12, 3, I, 3); ringF(img, 17, 7, 3, I, 4, 1); chainS(img, 17, 10, 17, 20, I, 0);
  for (let y = 20; y < 38; y++) { const hw = 1 + (y - 20) * 0.8; for (let x = Math.round(17 - hw); x < Math.round(17 + hw); x++) { const f = Math.sin(x * 1.4); img.px(x, y, M[6 + (f > 0.6 ? 1 : f < -0.5 ? -1 : 0) - (x < 16 - (y - 20) * 0.3 ? 1 : 0)]); } }
  for (let x = 3; x < 31; x++) { img.px(x, 38, G[3 - (x % 3 === 0 ? 1 : 0)]); if (x % 3 === 1) img.px(x, 39, G[2]); } img.px(17, 19, G[3]);
  for (const x of [8, 17, 26]) img.vline(x, 40, 44, E.deep[3]);
  stamp(img, ['.bBb.', 'bBBBb', 'bBBBb', '.bbb.'], { b: BZ[3], B: BZ[5] }, 15, 45); img.vline(17, 40, 46, BZ[3]); stamp(img, ['.g.', 'ggg', '.g.'], { g: G[3] }, 16, 41); img.vline(17, 49, 52, I[2]);
  return done(img);
}
// a blue glass lantern hung by a chain: an iron hood and base, four panes, a taper burning inside
function glassLantern() {
  const img = new Img(26, 70), fl = [];
  block(img, 8, 0, 10, 3, I, 3); chainV(img, 13, 3, 22, I); stamp(img, ['....bb....', '..bbBBbb..', '.bBBBBBBb.', 'bbbbbbbbbb'], { b: I[2], B: I[4] }, 3, 22);
  for (let y = 26; y < 52; y++) for (let x = 5; x < 21; x++) { const d = x + 0.5 - 13; img.px(x, y, E.glass[d > 3 ? 4 : d > -3 ? 3 : 2]); }
  for (const x of [5, 12, 13, 20]) img.vline(x, 26, 52, I[x > 13 ? 4 : 2]); img.hline(5, 20, 38, I[2]);
  for (let j = 0; j < 12; j++) { img.px(12, 51 - j, WX[1]); img.px(13, 51 - j, WX[2]); } img.px(13, 38, I[1]); fl.push([13, 37]);
  stamp(img, ['bbbbbbbbbb', '.bBBBBBBb.', '..bbbbbb..'], { b: I[2], B: I[4] }, 3, 52); img.px(13, 56, I[3]); img.px(13, 57, I[2]); img.px(13, 58, I[3]);
  return { img: done(img), flames: fl };
}
// a raven in an iron cage: a domed cage on a chain, a perch, the bird on it, seed cup
function ravenCage() {
  const img = new Img(34, 76);
  block(img, 11, 0, 12, 3, I, 3); chainV(img, 17, 3, 20, I); ringF(img, 17, 22, 3, I, 4, 1);
  for (let y = 25; y < 62; y++) { const hw = y < 36 ? 5 + (y - 25) * 1.1 : 13; for (let x = 4; x < 30; x++) { const d = x + 0.5 - 17; if (Math.abs(Math.abs(d) - hw) < 0.8 || (Math.abs(d) < hw && (y === 36 || false)) || (Math.abs(d) < hw && x % 4 === 0 && y >= 36)) img.px(x, y, I[d > 0 ? 4 : 2]); } }
  for (let x = 4; x < 30; x++) { img.px(x, 62, I[x > 17 ? 4 : 2]); img.px(x, 63, I[1]); } img.hline(5, 29, 61, E.wood[3]);
  img.hline(8, 26, 52, E.wood[4]); for (let j = 0; j < 5; j++) img.px(13, 53 + j, I[3]); stamp(img, ['.ww.', 'wWWw', 'wwww'], { w: BZ[3], W: BZ[5] }, 11, 56); for (let i = 0; i < 5; i++) img.px(21 + i, 60 - (i >> 1), M[6 - (i & 1)]); img.px(25, 58, M[7]);
  stamp(img, ['.bb.', 'bBBb'], { b: BZ[3], B: BZ[5] }, 24, 58); for (let x = 8; x < 26; x += 3) { img.px(x, 66, I[1]); } for (let y = 64; y < 70; y++) img.px(17, y, I[2]);
  return done(img);
}
// pennants in a swag: oxblood and blue swallowtails hung on a cord between two hooks in the vault
function pennants() {
  const img = new Img(72, 44);
  block(img, 0, 0, 5, 3, I, 3); block(img, 67, 0, 5, 3, I, 3);
  for (let x = 2; x < 70; x++) { const t = (x - 2) / 67, y = 3 + Math.round(Math.sin(t * Math.PI) * 12); img.px(x, y, E.wood[3 + (x & 1)]);
    if (x > 6 && x < 66 && (x - 6) % 9 === 0) { const R = ((x - 6) / 9) % 2 ? GLS : E.carpet, len = 18 + (((x * 3) >> 1) % 5); for (let j = 0; j < len; j++) { const hw = Math.max(0, 3 - j * 3 / len); for (let i = -3; i <= 3; i++) if (Math.abs(i) <= hw + 0.4) img.px(x + i, y + 1 + j, idx(R, 3 + (i > 0 ? 1 : 0) - (j < 2 ? 1 : 0))); } for (let i = -3; i <= 3; i++) img.px(x + i, y + 1, G[2]); } }
  return done(img);
}
// a cross hung from the vault: a plain oak cross on two chains, its arms ending in oxblood lilies
function hungCross() {
  const img = new Img(40, 88);
  block(img, 14, 0, 12, 3, I, 3); chainS(img, 17, 3, 17, 24, I, 0); chainS(img, 23, 3, 23, 24, I, 0); block(img, 15, 24, 10, 3, BZ, 3);
  block(img, 17, 27, 6, 56, Wd, 4); block(img, 3, 40, 34, 6, Wd, 4);
  for (const [x, y] of [[17, 27], [17, 83], [3, 40], [34, 40]]) { block(img, x - (x === 3 ? 0 : 0), y, x > 30 || x === 3 ? 3 : 6, x > 30 || x === 3 ? 6 : 3, BZ, 4); }
  for (const [x, y] of [[20, 25], [20, 84], [3, 43], [35, 43]]) stamp(img, ['.c.', 'ccc', '.c.'], { c: E.carpet[3] }, x - 1, y - 1);
  for (let y = 30; y < 80; y += 6) { img.px(19, y, Wd[2]); img.px(20, y + 1, Wd[2]); } for (let x = 6; x < 34; x += 6) img.px(x, 43, Wd[2]);
  img.px(20, 43, BZ[6]); img.px(21, 43, BZ[4]);
  return done(img);
}
// a pendant boss: the vault's stone drop, carved as a ring of lily petals about a hanging bell
function pendantBoss() {
  const img = new Img(34, 54), sh = new Shape(34, 54);
  sh.rect(2, 0, 30, 6, 1); sh.turn(17, [[6, 12], [12, 14], [20, 9], [28, 6], [34, 4], [38, 2.5]], 2);
  render(img, sh, { 1: bx(M, 5), 2: cy(M, 5) });
  for (let k = 0; k < 5; k++) { const x = 6 + k * 5; for (let y = 8; y < 22; y++) img.px(x, y, M[3]); }
  for (let x = 4; x < 31; x++) if (img.a(x, 12)) img.px(x, 12, M[7]); for (let x = 7; x < 28; x++) if (img.a(x, 22)) img.px(x, 22, M[2]);
  bellG(img, 17, 34, BZ, 4); img.vline(17, 38, 44, I[2]); veins(img, 2, 0, 30, 40, 3, 1);
  for (let x = 3; x < 31; x += 3) img.px(x, 3, M[3]);
  return done(img);
}
// a carved dove: a white wooden dove with wings spread, hung by a cord from a hook in a boss
function dove() {
  const img = new Img(40, 56);
  block(img, 15, 0, 10, 4, M, 5); chainS(img, 20, 4, 20, 22, E.wood, 0); for (let j = 0; j < 18; j++) img.px(20, 4 + j, E.wood[3 + (j & 1)]);
  const sh = new Shape(40, 56); sh.ell(21, 32, 8, 5, 1); sh.poly([[16, 30], [3, 22], [0, 30], [8, 36], [16, 36]], 2); sh.poly([[22, 28], [32, 16], [38, 22], [30, 34]], 3); sh.ell(29, 28, 3, 3, 4); sh.poly([[14, 33], [4, 44], [10, 46], [18, 36]], 5);
  render(img, sh, { 1: ba(M, 6), 2: bx(M, 5), 3: bx(M, 6, { hi: 1 }), 4: ba(M, 6), 5: bx(M, 4) });
  for (let k = 0; k < 4; k++) { img.line(4 + k * 3, 24 + k * 1, 14, 31, M[3]); img.line(26 + k * 3, 22 - k, 28, 30, M[4]); } for (let k = 0; k < 3; k++) img.line(6 + k * 2, 44 - k, 14, 36, M[3]);
  stamp(img, ['bb', '.b'], { b: BZ[4] }, 32, 28); img.px(30, 27, I[1]); stamp(img, ['.gg.', 'gGGg'], { g: G[2], G: G[3] }, 14, 5);
  return done(img);
}

// a lamp chain: a ring under a ceiling plate, three chains of different length each carrying a brass-hooped glass oil cup with a floating wick
function oilCups() {
  const img = new Img(56, 78), fl = [];
  block(img, 20, 0, 16, 3, I, 3); chainV(img, 28, 3, 20, I); ringF(img, 28, 23, 3, BZ, 4, 1);
  for (const [x, len] of [[8, 50], [28, 58], [47, 42]]) { chainS(img, 28 + Math.sign(x - 28) * 2, 26, x, 26 + len - 22, I, 0);
    const y = 26 + len - 20; for (let i = -1; i <= 1; i += 2) img.line(x + i * 6, y + 4, x, y - 1, I[3]);
    for (let j = 0; j < 12; j++) { const hw = j < 3 ? 6 : 6 - (j - 3) * 0.45; for (let i = Math.round(-hw); i < Math.round(hw); i++) img.px(x + i, y + 4 + j, E.glass[(i > 2 ? 5 : i > -2 ? 4 : 3) - (j > 9 ? 1 : 0)]); }
    for (let i = -6; i < 6; i++) { img.px(x + i, y + 4, BZ[i > 0 ? 5 : 3]); img.px(x + i, y + 8, BZ[2]); } for (let i = -3; i < 3; i++) img.px(x + i, y + 15, BZ[3]);
    for (let j = 0; j < 4; j++) img.px(x, y + 3 - j, E.flame[3 - (j > 2 ? 1 : 0)]); img.px(x, y + 5, I[1]); for (let i = -4; i < 4; i++) img.px(x + i, y + 9, G[2]); img.px(x - 1, y + 3, I[2]); fl.push([x, y + 1]); }
  return { img: done(img), flames: fl };
}
export const ITEMS = [
  { k: 'sanctuary_lamp', title: 'Sanctuary lamp: red glass in a brass cage on three chains', at: 'ceil', paint: sanctuaryLamp },
  { k: 'oil_cup_chain', title: 'Lamp chain with three hanging glass oil cups', at: 'ceil', paint: oilCups },
  { k: 'bell_ropes', title: 'Three bell ropes with striped sallies through the boards', at: 'ceil', paint: bellRopes },
  { k: 'pyx_canopy', title: 'Silk pyx canopy hung on a pulley', at: 'ceil', paint: pyxCanopy },
  { k: 'glass_lantern', title: 'Blue glass lantern on a chain', at: 'ceil', paint: glassLantern },
  { k: 'raven_cage', title: 'Empty iron bird cage with a feeding cup', at: 'ceil', paint: ravenCage },
  { k: 'pennant_swag', title: 'Swag of swallowtail pennants', at: 'ceil', paint: pennants },
  { k: 'hung_cross', title: 'Oak cross hung on two chains', at: 'ceil', paint: hungCross },
  { k: 'pendant_boss', title: 'Stone pendant boss with a hanging bell', at: 'ceil', paint: pendantBoss },
  { k: 'hung_dove', title: 'Carved white dove on a cord', at: 'ceil', paint: dove },
];

// Armoury scenery, wall pieces: things hung, nailed, racked and shackled to the back wall.
import { Img, Shape, render, stamp, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, WA, DP, BR, Rp, Hy, Pl, OL, done, box, cyl, cylH, ball, flat, mk, mail, pole, studs } from './_scenery_kit.mjs';
const GB = Z.gambeson;
// a quilted gambeson hung by its collar from an iron hook: shoulders, two sleeves with cuffs, a laced front and a skirt
function gambesonHook() {
  const img = new Img(28, 42), sh = new Shape(28, 42), Y = (pts) => pts.map(([x, y]) => [x, y + 4]);
  sh.poly(Y([[8, 7], [20, 7], [20, 30], [22, 37], [6, 37], [8, 30]]), 1);                                      // the body and its flared skirt
  sh.poly(Y([[3, 8], [9, 6], [8, 29], [3, 31], [1, 29]]), 2); sh.poly(Y([[19, 6], [25, 8], [27, 29], [25, 31], [20, 29]]), 2);   // two sleeves
  sh.poly(Y([[10, 2], [18, 2], [20, 7], [8, 7]]), 3);                                                          // the stand collar
  render(img, sh, { 1: cylH(GB, 3, { tone: (x, y) => 0 }), 2: cyl(GB, 3), 3: box(GB, 3) });
  const sleeve = (x0, x1) => { for (let y = 12; y < 34; y += 4) for (let x = x0; x <= x1; x++) if (sh.get(x, y - 4) === 2) img.px(x, y - 4, GB[1]); for (let y = 32; y < 35; y++) for (let x = x0 - 1; x <= x1 + 1; x++) if (sh.get(x, y - 4) === 2) img.px(x, y - 4, GB[y === 32 ? 4 : 1]); };
  sleeve(1, 9); sleeve(19, 27);                                                                                  // quilted rings round the arms, a bound cuff
  for (const x of [11, 17]) for (let y = 11; y < 40; y++) if (sh.get(x, y) === 1) img.px(x, y, GB[y % 5 === 2 ? 3 : 1]);                                 // the quilting channels of the body, stitched
  for (let y = 11; y < 41; y++) if (sh.get(14, y) === 1) img.px(14, y, y % 4 < 2 ? GB[1] : Lt[3]);                                                      // the front opening, laced
  for (const x of [8, 20]) for (let y = 12; y < 34; y++) if (sh.get(x, y) === 1 && sh.get(x + (x < 14 ? -1 : 1), y) === 2) img.px(x, y, GB[0]);         // the gap under each arm
  for (let x = 11; x < 18; x++) for (let y = 6; y < 9; y++) if (x > 12 && x < 16 && y < 8) img.px(x, y, DP[1]); else if (y === 6 && sh.get(x, y) === 3) img.px(x, y, GB[4]);       // the neck opening and the collar's lit edge
  for (let x = 6; x < 23; x++) if (sh.get(x, 40) === 1) img.px(x, 40, GB[4 - (x < 12 ? 2 : 0)]);
  stamp(img, ['.ii.', 'i..i', 'i..i'], { i: I[4] }, 12, 0); img.px(13, 3, I[5]); img.px(14, 3, I[3]); img.px(15, 4, I[2]);                                  // the hook's curl over the collar
  return done(img);
}
// a pair of gauntlets hung by their cuffs from a nail
function gauntletNail() {
  const img = new Img(20, 24), sh = new Shape(20, 24);
  for (const x0 of [2, 11]) { sh.rect(x0 + 1, 3, 6, 5, 1); sh.rect(x0, 8, 8, 6, 2); sh.rect(x0 + 1, 14, 2, 5, 2); sh.rect(x0 + 3, 14, 2, 6, 2); sh.rect(x0 + 5, 14, 2, 5, 2); sh.rect(x0 + 7, 9, 2, 4, 2); }
  render(img, sh, { 1: cyl(Hm, 3), 2: cyl(Hm, 3) });
  for (const x of [3, 12]) { for (let y = 8; y < 9; y++) for (let i = 0; i < 8; i++) img.px(x + i, y, Hm[1]); for (let y = 14; y < 19; y += 2) for (let i = 0; i < 6; i++) img.px(x + i, y, Hm[1]); img.px(x + 3, 5, G[3]); }
  for (let x = 4; x < 16; x++) img.px(x, 1, I[x > 10 ? 4 : 3]); img.px(9, 0, I[5]); img.px(10, 2, I[2]); return done(img);
}
// a peg-rail of tabards: red, sky blue and plain grey, each on its peg
function tabardRail() {
  const img = new Img(46, 40), sh = new Shape(46, 40); sh.rect(0, 2, 46, 4, 1);
  for (const [x, c, b] of [[3, CP, 2], [18, E.sky, 4], [33, Z.rag, 2]]) { sh.rect(x, 6, 11, 4, 2); sh.poly([[x + 1, 10], [x + 10, 10], [x + 10, 33], [x + 5, 37], [x + 1, 33]], 3 + (c === CP ? 0 : c === E.sky ? 1 : 2)); }
  render(img, sh, { 1: box(Wd, 3), 2: flat(DP, 2), 3: cylH(CP, 2, { tone: (x) => (x % 5 === 1 ? -1 : 0) }), 4: cylH(E.sky, 4, { tone: (x) => (x % 5 === 1 ? -1 : 0) }), 5: cylH(Z.rag, 3, { tone: (x) => (x % 5 === 1 ? -1 : 0) }) });
  for (const x of [8, 23, 38]) { img.px(x, 6, I[4]); img.px(x + 1, 6, I[3]); } stamp(img, ['.GG.', 'GGGG', '.gg.'], { G: G[3], g: G[2] }, 5, 18); bellG(img, 23, 15, G, 3); for (let y = 16; y < 28; y++) img.px(38, y, Z.rag[4]), img.px(37, y, Z.rag[3]);
  for (const x of [3, 18, 33]) for (let y = 10; y < 12; y++) for (let i = 1; i < 10; i++) img.px(x + i, y + 0, G[2]); for (let x = 0; x < 46; x += 9) img.px(x, 3, I[4]); return done(img);
}
// a wall board of round shields, two rows of three, every boss different
function shieldRows() {
  const img = new Img(52, 46), sh = new Shape(52, 46); sh.rect(0, 0, 52, 46, 1);
  render(img, sh, { 1: box(Wd, 2, { hi: 1 }) }); for (let x = 5; x < 52; x += 6) for (let y = 0; y < 46; y++) if (img.a(x, y) && y % 7 !== 3) img.px(x, y, Wd[1]);
  const defs = [[CP, 3], [E.sky, 5], [Z.rag, 3], [G, 2], [CP, 2], [Z.helm, 3]];
  defs.forEach(([R, b], i) => { const cx = 9 + (i % 3) * 17, cy = 12 + Math.floor(i / 3) * 22; const s = new Shape(52, 46); s.ell(cx, cy, 8, 8, 1); s.ell(cx, cy, 2.5, 2.5, 2); render(img, s, { 1: ball(R, b), 2: ball(I, 4) });
    for (let a = 0; a < 6.3; a += 0.05) { const x = Math.round(cx + Math.cos(a) * 7.5), y = Math.round(cy + Math.sin(a) * 7.5); img.px(x, y, I[a > 4.2 || a < 1.2 ? 4 : 2]); }
    if (i % 3 === 0) for (let y = cy - 6; y < cy + 7; y++) if (y !== cy) img.px(cx, y, G[3]); if (i === 1) for (let x = cx - 6; x < cx + 7; x++) if (Math.abs(x - cx) > 2) img.px(x, cy, G[3]); if (i === 4) { for (let k = -5; k < 6; k++) if (Math.abs(k) > 2) { img.px(cx + k, cy + k, G[3]); img.px(cx + k, cy - k, G[3]); } } });
  stamp(img, ['.i.'], { i: I[4] }, 24, 0); return done(img);
}
// a broken sword, hilt and a third of the blade, mounted on a shield-shaped plaque with the shard beside it
function brokenTrophy() {
  const img = new Img(34, 38), sh = new Shape(34, 38); sh.poly([[4, 2], [30, 2], [30, 22], [17, 36], [4, 22]], 1); sh.line(8, 30, 21, 10, 2, 2); sh.line(11, 27, 14, 23, 3, 2); sh.line(5, 26, 17, 33, 3, 2);
  render(img, sh, { 1: box(Wd, 2), 2: box(S, 3), 3: box(G, 3) }); for (let y = 2; y < 21; y++) for (let x = 4; x < 31; x++) if (sh.get(x, y) === 1 && (x === 6 || x === 28)) img.px(x, y, CP[2 + (x > 15 ? 1 : 0)]);
  for (let y = 4; y < 10; y++) for (let x = 6; x < 29; x++) if (sh.get(x, y) === 1 && x > 7 && x < 27) img.px(x, y, CP[y < 5 ? 3 : 2]);
  for (let i = 0; i < 6; i++) { img.px(21 + i * 0.6, 10 - i * 0.5, S[4]); } for (let k = 0; k < 6; k++) { img.px(24 - k + (k % 2), 7 + k, S[k % 2 ? 4 : 3]); } stamp(img, ['.S.', 'SSS', 'S..'], { S: S[4] }, 24, 24); stamp(img, ['S..', 'sS.', '.sS', '..s'], { S: S[3], s: S[2] }, 21, 25); for (let y = 3; y < 7; y++) for (const x of [10, 26]) img.px(x, y, G[2]); for (const [x, y] of [[8, 5], [24, 5]]) img.px(x, y, G[4]); return done(img);
}
// a bell-pull: a wall bracket with a small bronze bell, a braided cord and a red tassel
function bellPull() {
  const img = new Img(18, 46), sh = new Shape(18, 46); sh.rect(2, 2, 3, 5, 1); sh.rect(2, 2, 11, 2, 1); sh.ell(10, 9, 4.5, 5, 2); sh.rect(5, 14, 10, 1, 2);
  render(img, sh, { 1: box(I, 3), 2: ball(BR, 4) }); img.px(10, 14, I[2]); img.px(10, 15, BR[3]); for (let y = 15; y < 38; y++) { img.px(10, y, Rg[y % 2 ? 3 : 2]); img.px(11, y, Rg[y % 2 ? 1 : 3]); }
  stamp(img, ['.GG.', 'gGGg', 'gGGg', '.CC.', 'CCCC', 'CcCc', 'CcCc', 'C..C'], { G: G[4], g: G[2], C: CP[3], c: CP[2] }, 8, 37); for (let y = 6; y < 12; y++) img.px(9, y, BR[2 + (y < 9 ? 3 : 0)]); img.px(6, 7, BR[5]); img.px(7, 6, BR[6]); return done(img);
}
// a signal horn of horn and brass, lying across an oak batten in two iron bands nailed to it
function signalHorn() {
  const img = new Img(40, 24), sh = new Shape(40, 24); sh.rect(5, 15, 30, 5, 3); sh.curve([[3, 7], [11, 13], [24, 13], [35, 6]], 1, 3); sh.ell(35, 6, 3, 4, 1); sh.rect(1, 4, 4, 4, 2);
  render(img, sh, { 1: cylH(Z.bone, 2), 2: box(BR, 3), 3: box(Wd, 2, { hi: 1 }) });
  for (const x of [9, 17, 28]) for (let y = 0; y < 24; y++) if (sh.get(x, y) === 1) img.px(x, y, BR[x > 20 ? 4 : 3]);                                          // brass rings on the horn
  for (const x of [12, 25]) { for (let y = 10; y < 19; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[4]); } img.px(x, 19, I[5]); img.px(x + 1, 11, I[5]); }    // an iron band over the horn, nailed into the batten
  for (let x = 6; x < 34; x += 7) img.px(x, 16, Wd[1]);
  for (let i = 0; i < 3; i++) img.px(34 + i, 3, DP[0]); img.px(35, 6, DP[1]); img.px(34, 6, DP[0]);
  return done(img);
}
// a board of hooks hung with chain: a heavy iron plate, links in swags, a dangling hook
function chainHooks() {
  const img = new Img(32, 42), sh = new Shape(32, 42); sh.rect(2, 2, 28, 5, 1); for (const x of [6, 15, 25]) sh.rect(x, 7, 2, 3, 1);
  render(img, sh, { 1: box(I, 3) }); for (const x of [4, 14, 24, 28]) { img.px(x, 4, I[5]); img.px(x + 1, 5, I[1]); }
  chainV(img, 7, 10, 31); chainS(img, 16, 10, 26, 10, I, 8); chainV(img, 26, 10, 34); stamp(img, ['.ii', 'i.i', 'i.i', '.ii'], { i: I[4] }, 24, 34); stamp(img, ['.ii.', 'i..i', 'i..i', '.ii.'], { i: I[3] }, 5, 31); return done(img);
}
// manacles bolted to the wall on short chains: two cuffs, a spare pair hanging
function manacles() {
  const img = new Img(28, 38), sh = new Shape(28, 38); sh.rect(2, 1, 24, 4, 1); sh.ring(7, 28, 3.2, 5.2, 2); sh.ring(21, 28, 3.2, 5.2, 2); sh.rect(2, 22, 11, 4, 2); sh.rect(16, 22, 11, 4, 2); sh.ring(14, 20, 1.5, 2.5, 2);
  render(img, sh, { 1: box(I, 3), 2: cylH(I, 3) }); chainV(img, 7, 5, 22); chainV(img, 21, 5, 22); for (const x of [4, 12, 20, 25]) img.px(x, 2, I[5]);
  for (const x of [7, 21]) { img.px(x - 1, 28, DP[0]); img.px(x, 28, DP[0]); img.px(x + 1, 28, DP[0]); } for (let x = 3; x < 27; x++) img.px(x, 3, St[2]); return done(img);
}
// an armourer's file rack: a slotted board with files in graded sizes
function fileRack() {
  const img = new Img(34, 28), sh = new Shape(34, 28); sh.rect(0, 12, 34, 4, 1); sh.rect(0, 22, 34, 4, 1); sh.rect(2, 12, 2, 14, 1); sh.rect(30, 12, 2, 14, 1);
  render(img, sh, { 1: box(Wd, 3) });
  for (let k = 0; k < 7; k++) { const x = 4 + k * 4, top = 1 + (k * 5) % 6; for (let y = top; y < 15; y++) { img.px(x, y, y % 2 ? S[3] : S[2]); img.px(x + 1, y, y % 2 ? S[2] : S[1]); } for (let y = 16; y < 26; y++) img.px(x, y, y > 21 ? Wd[4] : Lt[3]), img.px(x + 1, y, Wd[3]); for (let y = 16; y < 22; y++) img.px(x + 1, y, Lt[2]); }
  for (let x = 4; x < 30; x++) img.px(x, 12, Wd[5]); for (let y = 16; y < 21; y++) for (let x = 4; x < 31; x += 4) img.px(x, y, Lt[3]); return done(img);
}
// a board of arrowheads: bodkins, broadheads and barbs, each on its own nail
function arrowheadRack() {
  const img = new Img(34, 30), sh = new Shape(34, 30); sh.rect(0, 0, 34, 30, 1);
  render(img, sh, { 1: box(Wd, 2, { hi: 1 }) }); for (let x = 5; x < 34; x += 7) for (let y = 1; y < 29; y++) if (y % 6 !== 3) img.px(x, y, Wd[1]);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = 5 + c * 7, y = 4 + r * 9, k = (r + c) % 3; if (k === 0) { stamp(img, ['.S.', 'SSS', 'sSS', '.s.', '.s.'], { S: S[4], s: S[2] }, x - 1, y); } else if (k === 1) { stamp(img, ['.S.', 'SsS', 'SsS', 'Ss.', '.s.'], { S: S[3], s: S[1] }, x - 1, y); img.px(x, y, S[5]); } else { stamp(img, ['.s.', '.S.', 'sSS', '.S.', '.s.'], { S: S[4], s: S[2] }, x - 1, y); } img.px(x, y + 6, I[5]); }
  return done(img);
}
// a hammer and tongs rack: pegs for smith's hammers, tongs, a punch and a chisel
function tongsRack() {
  const img = new Img(38, 30), sh = new Shape(38, 30); sh.rect(0, 0, 38, 4, 1); sh.rect(1, 4, 2, 6, 1); sh.rect(35, 4, 2, 6, 1);
  sh.rect(5, 6, 3, 15, 2); sh.rect(2, 3, 9, 6, 3); sh.line(15, 4, 12, 24, 3, 2); sh.line(15, 4, 19, 24, 3, 2); sh.rect(25, 6, 2, 17, 3); sh.rect(31, 6, 2, 14, 3);
  render(img, sh, { 1: box(Wd, 3), 2: cyl(Wd, 4), 3: box(I, 3) }); for (let x = 3; x < 10; x++) img.px(x, 3, I[5]); for (let y = 6; y < 9; y++) img.px(6, y, Wd[1]); for (const x of [8, 20, 32]) img.px(x, 4, I[5]);
  for (let y = 22; y < 29; y++) { img.px(11 + (y - 22) * 0.2, y, I[3]); img.px(20, y, I[3]); } img.px(26, 22, S[4]); img.px(32, 20, S[4]); img.px(25, 6, I[5]); for (let y = 10; y < 16; y++) img.px(13 + (y - 10) % 1, y, I[1]); return done(img);
}
// a wall lantern of horn panes on an iron arm; the flame is the game's
function wallLantern() {
  const img = new Img(22, 30), sh = new Shape(22, 30); sh.rect(1, 3, 3, 20, 1); sh.rect(3, 6, 10, 2, 1); sh.rect(11, 4, 1, 4, 1); sh.rect(9, 9, 10, 2, 1); sh.rect(9, 20, 10, 3, 1); sh.rect(9, 11, 1, 9, 1); sh.rect(18, 11, 1, 9, 1); sh.poly([[8, 9], [20, 9], [17, 6], [11, 6]], 1);
  render(img, sh, { 1: box(I, 3) }); for (let y = 11; y < 20; y++) for (let x = 10; x < 18; x++) img.px(x, y, x > 13 ? E.hall[3] : E.hall[1]); for (let y = 15; y < 20; y++) { img.px(13, y, W[1]); img.px(14, y, W[2]); img.px(15, y, W[2]); } img.px(14, 14, I[1]);
  for (let y = 24; y < 30; y++) img.px(2, y, I[2]); img.px(1, 24, I[4]); return { img: done(img), flames: [[14, 14]] };
}
// plate on pegs: a breastplate, a pair of greaves, a vambrace, polished and dented
function armourPegs() {
  const img = new Img(40, 40), sh = new Shape(40, 40); sh.rect(0, 0, 40, 3, 1); sh.poly([[4, 6], [16, 6], [18, 12], [17, 26], [10, 29], [3, 26], [2, 12]], 2); sh.poly([[22, 6], [26, 6], [27, 24], [26, 36], [22, 36], [21, 24]], 3); sh.poly([[29, 6], [34, 6], [35, 24], [33, 36], [29, 36], [28, 24]], 3); sh.rect(36, 6, 3, 14, 3);
  render(img, sh, { 1: box(Wd, 3), 2: cyl(Pl, 3), 3: cylH(Pl, 3) });
  for (let y = 9; y < 25; y++) if (img.a(10, y)) img.px(10, y, Pl[y % 9 === 3 ? 5 : 4]); for (let y = 8; y < 28; y++) { img.px(11, y, Pl[5]); } for (let x = 4; x < 17; x++) if (img.a(x, 15)) img.px(x, 15, Pl[1]); for (const x of [8, 24, 31, 37]) { img.px(x, 4, I[4]); img.px(x + 1, 4, I[2]); }
  for (const [x, y] of [[24, 14], [31, 20], [7, 20]]) { img.px(x, y, Pl[1]); img.px(x + 1, y, Pl[1]); img.px(x + 1, y + 1, Pl[2]); } for (let y = 30; y < 36; y++) img.px(27, y, Pl[5]); for (let y = 6; y < 20; y++) img.px(38, y, Pl[y % 4 ? 4 : 5]); return done(img);
}
export const ITEMS = [
  { k: 'gambeson_hook', title: 'Gambeson on a hook', at: 'wall', paint: gambesonHook },
  { k: 'gauntlet_nail', title: 'Gauntlets on a nail', at: 'wall', paint: gauntletNail },
  { k: 'tabard_rail', title: 'Tabard peg-rail', at: 'wall', paint: tabardRail },
  { k: 'shield_rows', title: 'Round shields in rows', at: 'wall', paint: shieldRows },
  { k: 'broken_sword', title: 'Broken-sword trophy', at: 'wall', paint: brokenTrophy },
  { k: 'bell_pull', title: 'Bell-pull', at: 'wall', paint: bellPull },
  { k: 'signal_horn', title: 'Signal horn', at: 'wall', paint: signalHorn },
  { k: 'chain_hooks', title: 'Chain hooks', at: 'wall', paint: chainHooks },
  { k: 'wall_manacles', title: 'Wall manacles', at: 'wall', paint: manacles },
  { k: 'file_rack', title: 'Armourer\'s file rack', at: 'wall', paint: fileRack },
  { k: 'arrowhead_rack', title: 'Arrowhead rack', at: 'wall', paint: arrowheadRack },
  { k: 'tongs_rack', title: 'Hammer and tongs rack', at: 'wall', paint: tongsRack },
  { k: 'wall_lantern', title: 'Horn wall-lantern', at: 'wall', paint: wallLantern },
  { k: 'armour_pegs', title: 'Plate on pegs', at: 'wall', paint: armourPegs },
];

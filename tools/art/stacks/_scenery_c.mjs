// Stacks scenery C: statuary, hourglass, gown stand, lamps and braziers, telescope, racks, a trunk.
import { Img, Shape, render, idx, hash, E, Z, HP, Wd, I, OL, done, block, bx, cy, cH, ba, rod, ringF, postV, beamH, rivets, hoop, OAK, BRS, BKS, bookRow, flatStack, brassH, candleIn, cord, flame, Lt } from './_scenery_kit.mjs';
const ST = E.stone;

function stoneOwl() { const img = new Img(34, 62), sh = new Shape(34, 62);
  sh.rect(4, 44, 26, 18, 1); sh.rect(2, 41, 30, 4, 2); sh.rect(2, 58, 30, 4, 2);
  sh.ell(17, 29, 9.5, 13, 3); sh.ell(17, 12, 8, 7.5, 4); sh.poly([[9, 8], [8, 1], [13, 6]], 4); sh.poly([[25, 8], [26, 1], [21, 6]], 4);
  sh.poly([[9, 24], [4, 34], [6, 41], [11, 40]], 5); sh.poly([[25, 24], [30, 34], [28, 41], [23, 40]], 5);
  render(img, sh, { 1: bx(ST, 4), 2: bx(ST, 5), 3: ba(ST, 4), 4: ba(ST, 5), 5: cH(ST, 4) });
  // the facial disc, two round eyes with a drilled pupil, a hooked beak, the chest scalloped in rows of feathers, talons on the plinth
  for (const x of [13, 21]) { for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j <= 9) img.px(x + i, 12 + j, ST[i > 0 ? 6 : 5]); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) img.px(x + i, 12 + j, ST[1]); img.px(x + 1, 11, ST[5]); }
  img.vline(17, 14, 17, ST[7]); img.px(17, 18, ST[3]); img.px(16, 17, ST[6]);
  for (let r = 0; r < 5; r++) for (let x = 11 + (r % 2) * 2; x < 24; x += 4) { img.hline(x, x + 2, 22 + r * 4, ST[3]); img.px(x + 1, 23 + r * 4, ST[3]); }
  for (let y = 26; y < 41; y += 3) { img.px(7 + (y > 34 ? 1 : 0), y, ST[2]); img.px(27 - (y > 34 ? 1 : 0), y, ST[2]); }
  for (const x of [12, 17, 22]) { img.hline(x, x + 2, 41, ST[6]); img.vline(x, 41, 43, ST[2]); }
  img.hline(5, 28, 45, ST[6]); img.hline(5, 28, 50, ST[2]); img.rect(10, 51, 14, 5, ST[3]); img.hline(10, 23, 51, ST[2]); for (let i = 0; i < 3; i++) img.hline(12 + i * 4, 14 + i * 4, 53, ST[5]);
  return done(img); }
function hourglass() { const img = new Img(34, 62), sh = new Shape(34, 62), cx = 17;
  sh.rect(3, 2, 28, 5, 1); sh.rect(3, 55, 28, 5, 1); sh.rect(5, 7, 3, 48, 2); sh.rect(26, 7, 3, 48, 2);
  render(img, sh, { 1: bx(BRS, 4), 2: cy(BRS, 4) });
  // two glass bulbs meeting at a neck; sand heaped in the lower one, a thin thread falling through
  const gs = new Shape(34, 62); gs.turn(cx, [[8, 3], [12, 9], [20, 10], [28, 3], [30, 1.5], [32, 3], [38, 10], [46, 9], [52, 3], [54, 2]], 1);
  render(img, gs, { 1: { R: E.grass, b: 3, mode: 'cyl', hi: 1 } });
  for (let y = 9; y < 54; y++) for (let x = 6; x < 28; x++) { if (!img.a(x, y)) continue; const hw = img.get(x, y); }
  for (let y = 10; y < 20; y++) for (let x = 8; x < 27; x++) if (img.a(x, y) && Math.abs(x - cx) < 9 - (y - 10) * 0.6 && y > 22) img.px(x, y, E.bronze[4 + (x > cx ? 1 : 0)]);
  for (let y = 29; y < 32; y++) img.px(cx, y, E.bronze[5]);
  for (let y = 33; y < 53; y++) { const hh = 52 - y, hw = Math.min(hh * 0.9, 9); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) if (img.a(x, y)) img.px(x, y, E.bronze[x > cx ? 5 : 4]); }
  for (const x of [5, 26]) { img.hline(x - 1, x + 3, 6, BRS[6]); img.hline(x - 1, x + 3, 55, BRS[2]); } for (let k = 0; k < 4; k++) img.px(12 + k, 4, BRS[5]);
  return done(img); }
function gownStand() { const img = new Img(40, 78), sh = new Shape(40, 78), cx = 20;
  sh.ell(cx, 7, 3.5, 3.5, 1); sh.rect(19, 10, 3, 56, 2); sh.rect(8, 14, 24, 3, 2); sh.poly([[19, 66], [6, 76], [4, 78], [10, 78], [20, 70]], 3); sh.poly([[22, 66], [34, 76], [36, 78], [30, 78], [21, 70]], 3);
  render(img, sh, { 1: ba(BRS, 4), 2: cy(OAK, 3), 3: cy(BRS, 4) });
  // the gown: shoulders over the bar, a straight skirt falling in folds to a ragged hem, two empty sleeves hanging
  const R = E.deep, cl = new Shape(40, 78);
  cl.poly([[10, 16], [30, 16], [32, 22], [34, 68], [6, 68], [8, 22]], 1); cl.poly([[7, 18], [12, 18], [11, 52], [5, 53]], 2); cl.poly([[28, 18], [33, 18], [35, 53], [29, 52]], 2);
  const tmp = new Img(40, 78); render(tmp, cl, { 1: { R, b: 2, mode: 'flat' }, 2: { R, b: 2, mode: 'flat' } });
  for (let y = 0; y < 78; y++) for (let x = 0; x < 40; x++) if (tmp.a(x, y)) { const f = Math.sin((x + 2) / 3.2 * 1.0 + Math.sin(y / 12) * 0.5); let t = 3 + (f > 0.5 ? 1 : f < -0.55 ? -1 : 0) + (x > 25 ? 1 : 0); if (y < 19) t += 1; img.px(x, y, idx(R, t)); }
  for (let x = 6; x < 35; x++) if (img.a(x, 67)) { if (hash(x >> 1, 4, 2) > 0.5) img.px(x, 67, 0); }
  img.hline(11, 29, 16, E.deep[4]); img.vline(20, 18, 60, E.deep[1]); for (let y = 20; y < 52; y += 6) img.px(20, y, BRS[4]);
  img.hline(5, 11, 52, E.carpet[2]); img.hline(29, 35, 52, E.carpet[2]);
  img.rect(14, 1, 13, 2, E.deep[2]); img.hline(14, 26, 1, E.deep[4]); img.rect(18, 3, 5, 2, E.deep[2]); img.vline(27, 2, 6, E.gold[2]); img.rect(4, 52, 7, 3, E.deep[5]); img.rect(29, 52, 7, 3, E.deep[5]); img.rect(2, 76, 36, 2, BRS[4]);
  return done(img); }
function candelabraStand() { const img = new Img(44, 90), sh = new Shape(44, 90), cx = 22, fl = [];
  sh.turn(cx, [[30, 2], [34, 3], [40, 2], [46, 3.5], [48, 2], [64, 2.5], [66, 4], [72, 3], [74, 5]], 1); sh.poly([[22, 72], [8, 86], [4, 90], [12, 90], [23, 78]], 2); sh.poly([[22, 72], [36, 86], [40, 90], [32, 90], [21, 78]], 2);
  sh.curve([[22, 40], [10, 40], [6, 30], [6, 24]], 3, 2, 20); sh.curve([[22, 40], [34, 40], [38, 30], [38, 24]], 3, 2, 20); sh.curve([[22, 34], [16, 30], [14, 24], [14, 20]], 3, 2, 20); sh.curve([[22, 34], [28, 30], [30, 24], [30, 20]], 3, 2, 20); sh.rect(21, 14, 2, 18, 3);
  render(img, sh, { 1: cy(OAK, 3), 2: cy(OAK, 3), 3: cy(BRS, 4, { hi: 1 }) });
  for (const [x, y] of [[6, 24], [38, 24], [14, 20], [30, 20], [22, 14]]) { img.hline(x - 3, x + 3, y, BRS[5]); img.hline(x - 2, x + 3, y + 1, BRS[3]); const h = 8 + (hash(x, y) > 0.5 ? 2 : 0); fl.push(candleIn(img, x - 1, y, h)); }
  img.rect(cx - 2, 42, 5, 3, BRS[4]); img.hline(cx - 2, cx + 2, 42, BRS[6]);
  return { img: done(img), flames: fl }; }
function lampStandard() { const img = new Img(34, 100), sh = new Shape(34, 100), cx = 17;
  sh.rect(cx - 1, 34, 3, 60, 1); sh.turn(cx, [[78, 2], [82, 3], [84, 2], [90, 2.5], [92, 6], [96, 8], [98, 10], [100, 10]], 2);
  render(img, sh, { 1: cy(BRS, 4), 2: cy(BRS, 4) });
  // the lamp: a brass fount and collar, a green glass shade open at the foot, an amber glow inside around the flame
  const gs = new Shape(34, 100); gs.turn(cx, [[10, 3], [14, 6], [22, 10], [30, 13], [34, 14]], 1); gs.rect(cx - 2, 6, 4, 4, 2);
  render(img, gs, { 1: { R: E.grass, b: 4, mode: 'cyl', hi: 1 }, 2: cy(BRS, 4) });
  for (let y = 18; y < 32; y++) for (let x = 8; x < 26; x++) if (img.a(x, y) && Math.abs(x - cx) < 4 + (y - 18) * 0.35) img.px(x, y, E.glassG[y > 26 ? 2 : 3 - (Math.abs(x - cx) > 3 ? 1 : 0)]);
  img.hline(cx - 6, cx + 6, 34, BRS[6]); img.hline(cx - 7, cx + 7, 35, BRS[3]); img.rect(cx - 2, 31, 5, 3, BRS[4]);
  for (const y of [50, 62]) { img.hline(cx - 2, cx + 2, y, BRS[6]); }
  img.rect(cx - 3, 0, 7, 0, 0);
  return { img: done(img), flames: [[cx + 1, 26]] }; }
function scholarBrazier() { const img = new Img(44, 56), sh = new Shape(44, 56), cx = 20;
  sh.turn(cx, [[18, 3], [22, 5], [26, 3], [30, 2.5], [34, 4.5], [38, 2.5], [46, 3], [50, 7], [53, 10], [56, 10]], 1);
  sh.turn(cx, [[10, 15], [13, 15], [17, 11], [19, 6]], 2);
  render(img, sh, { 1: cy(BRS, 4, { hi: 1 }), 2: cy(BRS, 4, { hi: 1 }) });
  // a brass chafing dish on a turned pedestal: the bowl heaped with coals, its domed lid lifted and leaning on the rim by its ring handle
  img.hline(4, 36, 9, BRS[6]); img.hline(5, 35, 10, BRS[3]); for (let x = 7; x < 34; x++) { const k = ((x - 7) >> 1) % 3; img.px(x, 8, k === 0 ? E.flame[1] : k === 1 ? E.flame[0] : E.flame[2]); img.px(x, 7, k === 1 ? E.flame[1] : 0); }
  for (let x = 10; x < 31; x += 4) img.px(x, 8, E.flame[3]);
  for (let y = 0; y < 18; y++) for (let x = 30; x < 44; x++) { const u = (x - 37) / 7, v = (y - 18) / 18; if (u * u + v * v < 1 && y > 2) img.px(x, y, BRS[Math.max(1, 4 + (u > 0.3 ? 2 : u < -0.4 ? -1 : 1))]); }
  ringF(img, 40, 4, 2, BRS, 5, 1); img.hline(30, 43, 17, BRS[2]);
  for (const x of [3, 37]) { img.px(x, 11, BRS[5]); img.px(x - 1, 12, BRS[4]); }
  img.hline(10, 30, 50, BRS[6]);
  return { img: done(img), flames: [[cx, 7]] }; }
function telescope() { const img = new Img(58, 86), sh = new Shape(58, 86);
  sh.poly([[24, 46], [10, 82], [6, 86], [12, 86], [26, 52]], 1); sh.poly([[28, 46], [44, 82], [48, 86], [42, 86], [27, 52]], 1); sh.rect(25, 52, 3, 34, 1); sh.rect(21, 46, 12, 5, 2);
  render(img, sh, { 1: cy(OAK, 3), 2: cy(BRS, 4) });
  // the tube: three telescoping brass sections, widening to the objective bell; sights on top
  rod(img, 18, 56, 28, 40, BRS, 4, 4); rod(img, 28, 40, 38, 24, BRS, 5, 6); rod(img, 38, 24, 48, 9, BRS, 4, 8);
  rod(img, 44, 15, 50, 6, E.deep, 2, 6);
  img.px(14, 62, BRS[4]); rod(img, 14, 62, 18, 56, BRS, 3, 3); rod(img, 19, 48, 28, 52, OAK, 3, 1);
  for (const [x, y] of [[28, 40], [38, 24]]) { img.hline(x - 3, x + 2, y, BRS[6]); img.hline(x - 3, x + 2, y + 1, BRS[2]); }
  img.px(49, 8, E.glass[5]); img.px(50, 7, E.glass[4]); img.px(47, 11, E.glass[3]);
  img.rect(34, 8, 2, 8, 0); rod(img, 33, 22, 36, 17, I, 3, 1);
  img.hline(22, 32, 46, BRS[6]); img.rect(26, 50, 2, 3, BRS[3]);
  return done(img); }
function pamphletStand() { const img = new Img(40, 64), sh = new Shape(40, 64);
  sh.rect(2, 2, 36, 56, 1); sh.rect(0, 0, 40, 3, 2); sh.rect(3, 58, 4, 6, 3); sh.rect(33, 58, 4, 6, 3);
  render(img, sh, { 1: bx(OAK, 3, { hi: 1 }), 2: bx(OAK, 4), 3: bx(OAK, 2) });
  for (let r = 0; r < 3; r++) { const y = 6 + r * 17; img.rect(5, y, 30, 15, OAK[0]);
    for (let k = 0; k < 7; k++) { const x = 6 + k * 4, set = BKS[(hash(r * 9 + k, 3, 1) * BKS.length) | 0], h = 10 + ((hash(r, k, 5) * 4) | 0), top = y + 14 - h; for (let j = 0; j < h; j++) for (let i = 0; i < 4; i++) img.px(x + i, top + j, idx(set[0], set[1] + (i === 0 ? -1 : i === 3 ? 1 : 0) + (j === 0 ? 1 : 0))); img.hline(x + 1, x + 2, top + 3, E.wax[1]); }
    img.rect(5, y + 10, 30, 5, OAK[3]); img.hline(5, 34, y + 10, OAK[5]); img.hline(5, 34, y + 14, OAK[1]); img.rect(16, y + 11, 8, 3, BRS[5]); img.hline(16, 23, y + 11, BRS[6]); img.px(19, y + 12, OAK[1]); img.px(20, y + 12, OAK[1]); }
  return done(img); }
function dustSheet() { const img = new Img(48, 46); const R = Z.gambeson;
  for (let y = 4; y < 44; y++) for (let x = 2; x < 46; x++) { let inside = y >= 8 && y < 36 + ((x * 7 + 3) % 5 > 2 ? 1 : 0) + (Math.abs(((x - 2) % 11) - 5) < 2 ? 2 : 0) - (Math.abs(((x - 2) % 11) - 5) > 3 ? 0 : 0); if (y < 8) inside = x > 5 && x < 43 && y > 4 + (x < 10 || x > 38 ? 2 : 0) - 0; if (!inside) continue;
    const f = Math.sin((x - 2) / 3.9 + Math.sin(y / 8) * 0.4); let t = 1 + (f > 0.5 ? 1 : f < -0.5 ? -1 : 0) + (x > 34 ? 1 : 0) + (y < 10 ? 1 : 0); if (y > 34) t -= 1; img.px(x, y, idx(R, t)); }
  // the cloth drapes a table: a flat top, a swag at each corner, scalloped hem with the corner points down
  
  img.hline(8, 40, 8, idx(R, 4)); img.hline(6, 42, 9, idx(R, 3));
  for (const x of [6, 22, 38]) { img.px(x, 5, idx(E.wax, 0)); img.px(x + 1, 5, idx(E.wax, 0)); }
  for (const x of [15, 33]) img.vline(x, 10, 33, idx(R, 0)); for (const x of [16, 34]) img.vline(x, 11, 32, idx(R, 3)); for (let x = 3; x < 45; x++) if (img.a(x, 34)) img.px(x, 34, idx(R, 3)); for (const x of [5, 39]) { postV(img, x, 36, 4, 10, OAK, 2); } return done(img); }
function leatherTrunk() { const img = new Img(50, 34), sh = new Shape(50, 34);
  sh.rect(2, 16, 46, 16, 1); sh.curve([[2, 16], [6, 6], [25, 2], [44, 6], [48, 16]], 2, 3, 30); sh.poly([[3, 15], [8, 8], [25, 5], [42, 8], [47, 15]], 2); sh.rect(2, 32, 4, 2, 3); sh.rect(44, 32, 4, 2, 3);
  render(img, sh, { 1: bx(Z.boot, 3, { hi: 1 }), 2: cy(Z.boot, 3), 3: bx(I, 2) });
  // iron-edged lid, two straps with brass studs, a lock plate and a handle on the side
  img.hline(2, 47, 16, I[4]); img.hline(2, 47, 17, I[2]); for (const x of [12, 36]) { block(img, x, 5, 3, 27, BRS, 3); img.vline(x + 2, 6, 31, BRS[4]); for (let y = 8; y < 30; y += 6) img.px(x + 1, y, BRS[6]); }
  img.rect(22, 15, 6, 6, BRS[4]); img.hline(22, 27, 15, BRS[6]); img.px(24, 17, OAK[0]); img.px(24, 18, OAK[0]);
  for (const [x, y] of [[3, 17], [3, 29], [44, 17], [44, 29]]) { img.rect(x, y, 3, 3, I[4]); img.px(x + 1, y + 1, I[2]); }
  img.vline(1, 19, 24, I[3]); img.hline(1, 3, 19, I[3]); img.hline(1, 3, 24, I[3]); return done(img); }
export const ITEMS = [
  { k: 'stone_owl', title: 'Grey stone owl on a plinth of books', at: 'floor', paint: stoneOwl },
  { k: 'hourglass_frame', title: 'Great hourglass in an oak frame', at: 'floor', paint: hourglass },
  { k: 'gown_stand', title: "Scholar's gown on a wooden stand", at: 'floor', paint: gownStand },
  { k: 'candelabra_stand', title: 'Five-light candelabrum on a turned oak tripod', at: 'floor', paint: candelabraStand },
  { k: 'lamp_standard', title: 'Brass lamp standard with a green glass shade', at: 'floor', paint: lampStandard },
  { k: 'scholar_brazier', title: 'Iron tripod brazier of glowing coals with a poker', at: 'floor', paint: scholarBrazier },
  { k: 'telescope_tripod', title: 'Brass telescope on an oak tripod', at: 'floor', paint: telescope },
  { k: 'pamphlet_stand', title: 'Three-tier pamphlet rack with brass label plates', at: 'floor', paint: pamphletStand },
  { k: 'dust_sheet', title: 'A table under a grey dust sheet', at: 'floor', paint: dustSheet },
  { k: 'leather_trunk', title: 'Strapped leather trunk with a domed lid', at: 'floor', paint: leatherTrunk },
];

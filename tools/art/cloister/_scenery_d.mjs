// Cloister scenery, part D: things hung from the vault, and the low front-layer litter of the garden floor.
import { Img, Shape, render, idx, hash, E, Z, Wd, I, Ea, DP, done, bx, cy, cH, ba, rod, ringF, hoop, rivets, M, BZ, VG, GR, LV, WT, veins, moss, lf, blade, bloom, chainV, chainS, cord, bellS, turned, pot } from './_scenery_kit.mjs';
const GV = E.glassV;

// an iron lantern on a chain: a ring and cap, four glass panes in iron ribs, a candle inside, a foot knob
function hangLantern() {
  const img = new Img(24, 56), sh = new Shape(24, 56);
  sh.poly([[5, 18], [19, 18], [17, 24], [7, 24]], 1); sh.rect(5, 24, 2, 20, 2); sh.rect(17, 24, 2, 20, 2); sh.rect(5, 44, 14, 3, 1); sh.rect(11, 47, 2, 4, 2); sh.rect(10, 14, 4, 4, 2);
  render(img, sh, { 1: bx(E.iron, 4, { hi: 1 }), 2: cy(E.iron, 3) });
  chainV(img, 12, 0, 14, E.iron); ringF(img, 12, 14, 3, E.iron, 4, 1);
  for (let y = 24; y < 44; y++) for (let x = 7; x < 17; x++) img.px(x, y, E.glass[Math.max(1, (x > 12 ? 4 : x > 9 ? 3 : 2) - (y > 40 ? 1 : 0))]);
  img.vline(12, 24, 43, E.iron[2]);
  for (let j = 0; j < 8; j++) { img.px(11, 42 - j, E.wax[1]); img.px(12, 42 - j, E.wax[2]); } img.px(12, 33, E.iron[1]);
  img.px(12, 53, E.iron[4]); img.px(11, 52, E.iron[3]);
  return { img: done(img), flames: [[12, 33]] };
}
// a globe lamp: a round glass bowl in a bronze cradle on three chains from a ring; oil, a floating wick
function globeLamp() {
  const img = new Img(30, 54), sh = new Shape(30, 54);
  sh.ell(15, 38, 10, 10, 1); render(img, sh, { 1: ba(E.glass, 3) });
  for (let y = 31; y < 48; y++) for (let x = 6; x < 25; x++) if (img.a(x, y) && y > 41) img.px(x, y, E.hall[Math.max(1, 4 - (x < 12 ? 1 : 0) - (y > 46 ? 1 : 0))]);   // oil, amber
  img.hline(9, 21, 41, E.gold[2]);
  hoop(img, 29, 7, 24, BZ, 5, 2); hoop(img, 48, 9, 22, BZ, 4, 2); img.px(14, 49, BZ[5]); img.px(15, 50, BZ[4]);
  chainS(img, 14, 6, 8, 29, E.iron); chainS(img, 15, 6, 22, 29, E.iron); chainV(img, 15, 0, 8, E.iron); ringF(img, 15, 6, 2.5, BZ, 5, 1);
  for (let k = 0; k < 4; k++) img.px(15, 34 + k, E.wax[k % 2 + 1]);
  return { img: done(img), flames: [[15, 33]] };
}
// a bronze censer: a pierced cup and domed lid on three chains, a rod to lift the lid, a thread of grey smoke
function censer() {
  const img = new Img(26, 62), sh = new Shape(26, 62);
  sh.turn(13, [[22, 2], [24, 5], [30, 7], [34, 7], [36, 3], [38, 1.5], [40, 4], [44, 5.5], [48, 5.5], [50, 3], [52, 3]], 1); render(img, sh, { 1: cy(BZ, 4) });
  for (const [x, y] of [[10, 41], [13, 41], [16, 41], [11, 45], [15, 45]]) { img.px(x, y, DP[1]); }
  img.hline(8, 18, 37, BZ[6]); img.hline(9, 17, 33, BZ[2]); img.hline(8, 18, 30, VG[1] ? VG[1] : BZ[2]);
  chainS(img, 6, 24, 13, 2, E.iron); chainS(img, 20, 24, 13, 2, E.iron); chainV(img, 13, 0, 22, E.iron); ringF(img, 13, 4, 2.5, BZ, 5, 1);
  for (let y = 56; y > 38; y -= 1) { const x = 13 + Math.round(Math.sin(y * 0.4) * 2); if (y < 55 && y % 3) img.px(x, y - 22, E.cloud[y % 2 ? 4 : 3]); }
  return done(img);
}
// wind chimes: a wooden ring hung by three cords, five bronze tubes of different lengths and a striker with a sail
function windChimes() {
  const img = new Img(28, 60), sh = new Shape(28, 60);
  sh.rect(3, 6, 22, 3, 1); render(img, sh, { 1: cH(Wd, 4) });
  chainS(img, 5, 6, 14, 0, E.iron); chainS(img, 23, 6, 14, 0, E.iron);
  for (const [x, len] of [[5, 26], [10, 36], [15, 30], [20, 40]]) { for (let y = 9; y < 9 + len; y++) { img.px(x, y, BZ[y % 14 < 2 ? 3 : 4]); img.px(x + 1, y, BZ[6]); img.px(x + 2, y, BZ[3]); } img.vline(x + 1, 9, 12, E.iron[3]); }
  for (let y = 12; y < 40; y++) img.px(14, y, E.iron[2]); for (let y = 36; y < 48; y++) img.px(13, y, Wd[3]); img.hline(10, 17, 48, Wd[4]); img.hline(10, 17, 49, Wd[2]);
  for (let y = 50; y < 58; y++) img.hline(11, 16, y, E.wax[y < 52 ? 2 : 1]); img.hline(12, 15, 58, E.wax[0]);
  return done(img);
}
// wisteria racemes: a woody bough stub from the vault with five long drooping flower clusters tapering down, leaves at the head
function wisteriaRaceme() {
  const img = new Img(46, 78);
  img.rect(2, 0, 42, 3, E.bark[3]); img.hline(2, 43, 0, E.bark[4]); img.hline(2, 43, 2, E.bark[2]);
  for (const [cx, len, seed] of [[7, 44, 1], [16, 62, 2], [25, 52, 3], [34, 70, 4], [41, 38, 5]]) {
    for (let j = 0; j < len; j++) { const v = j / len, hw = Math.max(0.7, 4 * Math.sin(Math.min(1, v * 3) * 1.4) * (1 - v * 0.8)), off = Math.round(Math.sin(j * 0.15 + seed) * 1.4);
      for (let i = Math.round(-hw); i < Math.round(hw + 0.3); i++) { const x = cx + off + i, c = hash(x >> 1, j >> 1, seed), u = (i + hw) / (2 * hw); let t = 3 + (u > 0.6 ? 1 : u < 0.25 ? -1 : 0) + (c > 0.8 ? 1 : c < 0.18 ? -1 : 0); if (v > 0.8) t -= 1; img.px(x, 3 + j, idx(GV, Math.max(1, Math.min(5, t)))); } }
    lf(img, cx - 3, 3, 4, GR); lf(img, cx + 2, 4, 3, GR);
  }
  return done(img);
}
// a rose swag: a garland of ivy and roses hung between two hooks in the vault, sagging at the centre, ties at the hooks
function roseSwag() {
  const img = new Img(64, 30);
  for (const x of [4, 60]) { img.vline(x, 0, 4, E.iron[4]); img.px(x + 1, 0, E.iron[2]); }
  for (let x = 4; x <= 60; x++) { const t = (x - 4) / 56, y = 3 + Math.round(Math.sin(t * Math.PI) * 18);
    for (let j = -2; j <= 2; j++) { const c = hash(x >> 1, j, 3); if (Math.abs(j) === 2 && c > 0.6) continue; img.px(x, y + j, c > 0.7 ? GR[5] : c > 0.3 ? GR[4] : GR[3]); } if (x % 3 === 0) { img.px(x, y + 3, LV[3]); } }
  for (const x of [14, 24, 32, 41, 52]) { const t = (x - 4) / 56, y = 3 + Math.round(Math.sin(t * Math.PI) * 18); bloom(img, x, y, E.carpet, x % 2 ? 4 : 3, 2); }
  bloom(img, 20, 3 + Math.round(Math.sin(16 / 56 * Math.PI) * 18), E.wax, 1, 1);
  for (const x of [5, 59]) for (let j = 0; j < 4; j++) img.px(x + (j % 2), 3 + j, Z.gambeson[2 + (j % 2)]);
  return done(img);
}
// a hanging basket: a wire basket lined with moss on three chains, ferns and trailing ivy over the rim
function hangBasket() {
  const img = new Img(40, 54), sh = new Shape(40, 54);
  sh.poly([[6, 26], [34, 26], [30, 38], [10, 38]], 1); render(img, sh, { 1: cy(E.earth, 3) });
  for (let y = 26; y < 38; y++) for (let x = 6; x < 34; x++) if (img.a(x, y)) img.px(x, y, (x + y) % 4 === 0 ? E.iron[3] : GR[2 + (hash(x >> 1, y >> 1, 4) > 0.5 ? 1 : 0)]);
  hoop(img, 25, 5, 35, E.iron, 4, 1); hoop(img, 38, 10, 30, E.iron, 3, 1);
  chainS(img, 6, 25, 20, 2, E.iron); chainS(img, 34, 25, 20, 2, E.iron); chainV(img, 20, 0, 14, E.iron); ringF(img, 20, 3, 2.5, E.iron, 4, 1);
  for (const [x, dx] of [[11, -5], [16, -2], [24, 3], [29, 6], [20, 0]]) blade(img, x, 26, 14 + Math.abs(dx), dx * 0.3, GR, 4, 2);
  for (let j = 0; j < 14; j++) { lf(img, 8 - (j % 2) * 2, 30 + j, 3 + (j % 3 === 0 ? 1 : 0), GR); } for (let j = 0; j < 10; j++) lf(img, 31 + (j % 2) * 2, 30 + j, 3, GR);
  bloom(img, 14, 20, E.glassV, 4, 1); bloom(img, 26, 19, E.glassV, 4, 1);
  return done(img);
}
// a swallow's nest: a cup of mud pellets plastered under the vault, a straw lip, a pale beak and head peeping out
function swallowNest() {
  const img = new Img(26, 20);
  for (let y = 0; y < 14; y++) { const hw = 3 + 10 * Math.sin((y + 1) / 15 * Math.PI * 0.55 + 0.25); for (let x = Math.round(13 - hw); x < Math.round(13 + hw); x++) { const c = hash(x >> 1, y >> 1, 5), u = (x - (13 - hw)) / (2 * hw); img.px(x, y + 1, E.earth[Math.max(1, Math.min(5, 3 + (u > 0.65 ? 1 : u < 0.2 ? -1 : 0) + (c > 0.78 ? 1 : c < 0.15 ? -1 : 0)))]); } }
  for (let y = 12; y < 16; y++) for (let x = 4; x < 22; x++) { const c = hash(x, y, 4); if (c > 0.3 && Math.abs(x - 13) < 8) img.px(x, y, E.hall[2 + (c > 0.7 ? 1 : 0)]); }
  img.hline(6, 20, 12, E.earth[5]); for (let x = 7; x < 20; x += 3) img.px(x, 11, Wd[5]);
  for (let y = 12; y < 18; y++) for (let x = 10; x < 17; x++) { const dx = (x - 13) / 3.4, dy = (y - 15) / 3; if (dx * dx + dy * dy < 1) img.px(x, y, E.moon[x > 13 ? 1 : 0] || M[5]); }
  img.px(11, 15, E.earth[0]); img.px(15, 15, E.earth[0]); img.px(13, 17, E.gold[3]);
  return done(img);
}
// a cobweb: spokes and sagging spiral threads strung between a corner and a bracket, the spider waiting; pale, nearly clear
function cobweb() {
  const img = new Img(40, 36);
  const O = [2, 1];
  for (const [x, y] of [[38, 1], [36, 14], [32, 26], [24, 34], [12, 36], [2, 24]]) img.line(O[0], O[1], x, y, E.mist[1]);
  for (let r = 6; r < 38; r += 5) { let prev = null; for (let k = 0; k <= 6; k++) { const a = k * Math.PI / 2 / 6 * 1.0 + 0.1, x = Math.round(O[0] + Math.cos(a) * r * (k % 2 ? 0.94 : 1)), y = Math.round(O[1] + Math.sin(a) * r * (k % 2 ? 0.94 : 1)); if (x > 39 || y > 35) { prev = null; continue; } if (prev) img.line(prev[0], prev[1], x, y, E.mist[1]); prev = [x, y]; } }
  img.px(2, 1, E.mist[2]); img.rect(18, 17, 2, 2, E.iron[3]); img.px(17, 16, E.iron[2]); img.px(20, 19, E.iron[2]); img.px(16, 18, E.iron[2]); img.px(21, 17, E.iron[2]);
  return done(img);
}
// a small hung bell: a bell hanging from a short iron arm and chain with a pull-cord, a dull green on its shoulders
function hungHandbell() {
  const img = new Img(20, 40);
  chainV(img, 10, 0, 10, E.iron); ringF(img, 10, 10, 2.5, E.iron, 4, 1);
  for (let y = 0; y < 18; y++) { const hw = y < 3 ? 2 + y * 0.7 : y < 11 ? 4.2 + (y - 3) * 0.22 : 6 + (y - 11) * 0.85; for (let x = Math.round(10 - hw); x < Math.round(10 + hw); x++) { const u = (x - (10 - hw)) / (2 * hw); img.px(x, 12 + y, y < 5 && hash(x, y, 1) > 0.6 ? VG[2] : BZ[Math.max(1, 4 + (u > 0.66 ? 2 : u > 0.4 ? 1 : u < 0.2 ? -1 : 0) - (y > 15 ? 1 : 0))]); } }
  img.hline(4, 16, 29, BZ[6]); img.px(9, 31, BZ[3]); img.px(10, 31, BZ[5]); img.px(9, 32, BZ[3]); img.px(10, 32, BZ[4]); cord(img, 10, 32, 11, 39, Z.gambeson, 3);
  return done(img);
}

// ---- front-layer litter (all at most 40 px, drawn over the hero)
function petalDrift() { const img = new Img(40, 10);
  for (let k = 0; k < 40; k++) { const x = Math.round(hash(k, 1) * 36) + 1, y = 9 - Math.round(Math.pow(hash(k, 2), 1.6) * 5 * (1 - Math.abs(x - 20) / 24)); const R = k % 5 === 0 ? E.wax : E.carpet, t = k % 5 === 0 ? 1 : 2 + (k % 3); img.px(x, y, idx(R, t + 1)); img.px(x + 1, y, idx(R, t)); if (k % 3 === 0) img.px(x, y - 1, idx(R, t)); }
  return done(img); }
function spilledPot() { const img = new Img(40, 22), sh = new Shape(40, 22);
  sh.poly([[4, 10], [10, 5], [24, 6], [28, 20], [8, 21], [4, 16]], 1); render(img, sh, { 1: cH(E.hall, 4) });
  img.vline(24, 6, 20, E.hall[2]); img.vline(25, 6, 20, E.hall[6] || E.hall[5]); for (let x = 25; x < 39; x++) { const h = Math.round(7 * Math.exp(-(x - 25) / 6)) + (x % 3 === 0 ? 1 : 0); for (let y = 21 - h; y < 21; y++) img.px(x, y, Ea[hash(x, y, 2) > 0.7 ? 5 : y === 21 - h ? 5 : 3]); }
  for (let j = 0; j < 7; j++) { img.px(5 + j, 14 - (j > 3 ? 1 : 0), E.hall[1]); } blade(img, 33, 17, 7, 1, GR, 4, 1); lf(img, 31, 12, 4, GR); lf(img, 34, 10, 3, GR); bloom(img, 33, 8, E.carpet, 4, 1);
  return done(img); }
function mushroomRing() { const img = new Img(40, 18);
  for (const [x, h, w] of [[4, 5, 5], [11, 8, 7], [18, 6, 6], [25, 9, 8], [33, 5, 5]]) { const yb = 17; for (let j = 0; j < h - 3; j++) { img.px(x + (w >> 1), yb - j, E.wax[j % 2 + 1]); img.px(x + (w >> 1) + 1, yb - j, E.wax[2]); }
    for (let j = 0; j < 4; j++) for (let i = -j - 1; i <= w + j - 1; i++) { if (i < -1 && j < 1) continue; img.px(x + i - ((w - 1) >> 1) + (w >> 1), yb - h + 3 + j - 3 + 3 - 3 + 1 - j + j, 0); }
    for (let j = 0; j < 3; j++) { const hw = w / 2 + 1 - (j === 0 ? 1.2 : 0); for (let i = Math.round(-hw); i < Math.round(hw) + 1; i++) img.px(x + (w >> 1) + i, yb - h + 2 + j, E.hall[Math.max(1, 3 + (i > 1 ? 1 : i < -1 ? -1 : 0) + (j === 0 ? 1 : 0))]); }
    img.px(x + (w >> 1) - 1, yb - h + 2, E.wax[2]); img.px(x + (w >> 1) + 1, yb - h + 3, E.wax[1]); }
  return done(img); }
function ivyRunner() { const img = new Img(48, 14);
  for (let x = 0; x < 46; x++) { const y = 8 + Math.round(Math.sin(x * 0.25) * 2); img.px(x, y, E.bark[3]); if (x % 5 === 1) { lf(img, x, y - 3 - (x % 2), 4, GR); lf(img, x + 1, y + 1, 3, GR); } if (x % 11 === 4) lf(img, x, y - 5, 5, GR); }
  return done(img); }
function shardHeap() { const img = new Img(44, 20), sh = new Shape(44, 20);
  sh.poly([[2, 19], [8, 12], [14, 8], [20, 10], [26, 6], [32, 11], [41, 19]], 1); sh.poly([[10, 12], [18, 4], [22, 9]], 2); sh.poly([[28, 10], [34, 3], [38, 9]], 2); sh.rect(14, 14, 10, 5, 3);
  render(img, sh, { 1: bx(M, 4), 2: bx(M, 6), 3: bx(M, 5) }); veins(img, 2, 4, 40, 15, 2, 3); moss(img, 2, 8, 40, 12, 5, 0.8); img.hline(2, 40, 19, M[2]);
  return done(img); }
function violets() { const img = new Img(40, 16);
  for (let k = 0; k < 12; k++) { const x = 2 + k * 3 + (k % 2); blade(img, x, 15, 6 + (k % 3) * 2, (k % 2 ? 1 : -1) * 0.6, GR, 4, 1); lf(img, x - 1, 15 - 4 - (k % 3), 4, GR); }
  for (const [x, y] of [[6, 5], [13, 3], [21, 6], [29, 4], [35, 7]]) bloom(img, x, y, E.glassV, 4, 1);
  return done(img); }
function leafLitter() { const img = new Img(44, 10);
  for (let k = 0; k < 26; k++) { const x = 1 + Math.round(hash(k, 3) * 40), y = 8 - Math.round(hash(k, 4) * hash(k, 9) * 4); const R = k % 3 === 0 ? E.wood : E.hall; img.px(x, y, idx(R, 3)); img.px(x + 1, y, idx(R, 4)); img.px(x + (k % 2), y + 1, idx(R, 2)); if (k % 4 === 0) img.px(x + 2, y, idx(R, 3)); }
  return done(img); }
function bucketTipped() { const img = new Img(40, 24), sh = new Shape(40, 24);
  sh.poly([[3, 8], [24, 3], [26, 21], [5, 22]], 1); render(img, sh, { 1: cH(Wd, 3) });
  for (let y = 3; y < 22; y++) if (y % 6 === 0) { img.px(4 + Math.round(y * 0.1), y, E.iron[3]); } hoop(img, 8, 6, 25, E.iron, 3, 1); img.vline(24, 4, 21, Wd[2]); img.vline(25, 4, 21, Wd[5]);
  for (let x = 26; x < 40; x++) { const h = Math.round(4 * Math.exp(-(x - 26) / 9)); for (let y = 22 - h; y < 22; y++) img.px(x, y, WT[(x + y) % 4 ? 2 : 3]); }
  img.hline(26, 33, 21, E.glass[4]);
  return done(img); }
function snowdrops() { const img = new Img(36, 22);
  for (let k = 0; k < 7; k++) { const x = 3 + k * 5, h = 9 + (k * 5) % 9; for (let j = 0; j < h; j++) img.px(x + Math.round(Math.sin(j * 0.2 + k) * 0.6), 21 - j, GR[3 + (j % 3 ? 0 : 1)]); img.px(x - 1, 21 - h + 2, E.wax[2]); img.px(x, 21 - h + 3, E.wax[1]); img.px(x - 1, 21 - h + 3, E.wax[2]); img.px(x + 1, 21 - h + 3, E.wax[1]); img.px(x, 21 - h + 1, GR[4]); }
  return done(img); }

export const ITEMS = [
  { k: 'hang_lantern', title: 'Iron and glass lantern on a chain', at: 'ceil', paint: hangLantern },
  { k: 'globe_lamp', title: 'Glass oil lamp in a bronze cradle', at: 'ceil', paint: globeLamp },
  { k: 'censer', title: 'Bronze censer on three chains', at: 'ceil', paint: censer },
  { k: 'wind_chimes', title: 'Bronze wind chimes', at: 'ceil', paint: windChimes },
  { k: 'wisteria_raceme', title: 'Five long wisteria racemes on a bough', at: 'ceil', paint: wisteriaRaceme },
  { k: 'rose_swag', title: 'Garland of ivy and roses on two hooks', at: 'ceil', paint: roseSwag },
  { k: 'hang_basket', title: 'Chained basket of ferns and violets', at: 'ceil', paint: hangBasket },
  { k: 'swallow_nest', title: "Swallow's mud nest under the vault", at: 'ceil', paint: swallowNest },
  { k: 'cobweb', title: 'Cobweb with its spider', at: 'ceil', paint: cobweb },
  { k: 'hung_handbell', title: 'Small bronze bell on a chain with a pull-cord', at: 'ceil', paint: hungHandbell },
  { k: 'petal_drift', title: 'Drift of fallen rose petals', at: 'floor', layer: 'front', paint: petalDrift },
  { k: 'spilled_pot', title: 'Toppled clay pot with spilled earth', at: 'floor', layer: 'front', paint: spilledPot },
  { k: 'mushroom_ring', title: 'Ring of pale mushrooms', at: 'floor', layer: 'front', paint: mushroomRing },
  { k: 'ivy_runner', title: 'Ivy runner across the flags', at: 'floor', layer: 'front', paint: ivyRunner },
  { k: 'shard_heap', title: 'Heap of marble shards', at: 'floor', layer: 'front', paint: shardHeap },
  { k: 'violets', title: 'Patch of violets', at: 'floor', layer: 'front', paint: violets },
  { k: 'leaf_litter', title: 'Fallen leaf litter', at: 'floor', layer: 'front', paint: leafLitter },
  { k: 'bucket_tipped', title: 'Tipped wooden bucket and spilt water', at: 'floor', layer: 'front', paint: bucketTipped },
  { k: 'snowdrops', title: 'Snowdrops in leaf', at: 'floor', layer: 'front', paint: snowdrops },
];

// Undercroft LARGE, part A (twelve showpieces in all; see large.mjs for the roster):
//   vintner_desk   the counting desk: slope top with ledger, inkwell and candlestick, a cabinet of drawers, a pigeonhole hutch, a clerk's stool
//   great_tun      a man-high-and-more upright tun on baulks, iron hoops, a manhole collar on top, a ladder, a tap with its drip bucket
//   butcher_block  the butcher's table with a gantry: half a pig, a ham and sausages on hooks, a cleaver rack, a drip pail
//   wine_alcove    a brick-arched bay racked with laid bottles (their bases showing), a sconce on the pier
import { Img, Shape, render, idx, hash, cylTone, E, Z, Wd, I, Ea, W, G, BR, GB, CP, Lt, St, HL, DP, FL, GS, done, bx, cy, cH, ba, block, cask, staved, bottle, crock, rope, ringF, rod, rivets, hoop, woven, beamH, postV, band, nail, peg, mug, candleAt, saucer, brick, bellG, bellS, ham, chainV, cord, strawHeap } from './_scenery_kit.mjs';
export const L = (k, title, at, paint, layer) => ({ k, title, at, ...(layer ? { layer } : {}), paint });

// ---------------------------------------------------------------------------------------------------------------- the counting desk
function vintnerDesk() {
  const img = new Img(136, 108), F = 107;
  // the clerk's stool at the right: a round seat on three splayed legs, a footring
  for (const [x0, x1] of [[111, 108], [127, 130]]) { const s = new Shape(136, 108); s.line(x0 + 3, 80, x1 + 1, F, 1, 3); render(img, s, { 1: cy(Wd, 3) }); }
  const s2 = new Shape(136, 108); s2.line(122, 82, 122, F, 1, 2); render(img, s2, { 1: cy(Wd, 2) });
  block(img, 108, 77, 28, 5, Wd, 4); for (let x = 110; x < 134; x += 5) img.px(x, 79, Wd[3]); img.hline(108, 135, 77, Wd[5]); block(img, 112, 95, 20, 2, Wd, 3);
  // cabinet: plinth, carcase, three drawers with turned pulls and key escutcheons, a lip
  block(img, 8, 102, 98, 5, Wd, 2); boards(img, 10, 64, 94, 38);
  for (let k = 0; k < 3; k++) { const x = 13 + k * 30; block(img, x, 68, 27, 30, Wd, 3, { hi: 1 }); block(img, x + 3, 71, 21, 24, Wd, 4, { hi: 1 });
    for (let j = 72; j < 94; j += 4) img.hline(x + 4, x + 22, j, Wd[3 + (j % 8 === 0 ? 0 : 1)]);
    ballPull(img, x + 13, 82); img.px(x + 14, 90, DP[0]); img.px(x + 13, 91, DP[0]); img.px(x + 14, 91, I[1]); }
  block(img, 6, 60, 106, 5, Wd, 5); img.hline(6, 111, 60, Wd[5]);
  // the slope: leather-covered, a ledge along the lower edge and a back rail
  for (let j = 44; j < 60; j++) for (let i = 10; i < 108; i++) { let t = 3 + (j < 46 ? 1 : 0) + (hash(i >> 3, j >> 2, 2) > 0.82 ? -1 : 0) + (i > 100 ? 1 : 0); img.px(i, j, idx(Lt, Math.max(1, t - 1))); }
  for (let i = 10; i < 108; i++) { img.px(i, 44, Lt[4]); img.px(i, 59, Lt[1]); } for (let j = 44; j < 60; j++) { img.px(10, j, Lt[1]); img.px(107, j, Lt[4]); }
  for (let i = 10; i < 108; i += 2) { img.px(i, 45, G[2]); } for (let i = 10; i < 108; i += 2) img.px(i, 58, G[1]);
  block(img, 8, 56, 102, 4, Wd, 4); img.hline(8, 109, 56, Wd[5]);
  // the open ledger, ruled pages, a ribbon, columns of tallies
  block(img, 28, 46, 30, 11, GB, 4, { hi: 1 }); block(img, 59, 46, 30, 11, GB, 4, { hi: 1 }); for (let j = 48; j < 56; j += 2) { img.hline(30, 56, j, GB[2]); img.hline(61, 87, j, GB[2]); } for (let j = 47; j < 56; j++) { img.px(58, j, GB[1]); img.px(57, j, GB[3]); }
  for (let j = 47; j < 56; j++) { img.px(36, j, CP[2]); img.px(71, j, CP[2]); } img.px(58, 57, CP[3]); img.px(58, 58, CP[2]);
  for (let k = 0; k < 5; k++) { img.hline(32 + k * 5, 33 + k * 5, 49, Wd[1]); img.hline(63 + k * 5, 64 + k * 5, 52, Wd[1]); }
  // an inkwell (pewter) and a quill leaning in it
  for (let j = 0; j < 6; j++) for (let i = 0; i < 8; i++) img.px(14 + i, 50 + j, idx(E.iron, 4 + (i > 5 ? 1 : 0) + (j < 1 ? 1 : 0) - (i < 1 || j > 4 ? 1 : 0))); img.hline(16, 19, 50, DP[0]);
  rod(img, 19, 50, 10, 38, W, 2, 1); for (let k = 0; k < 7; k++) { img.px(11 + k - 1, 39 + k, W[2]); img.px(10 + k - 1, 40 + k, W[1]); }
  // a pewter candlestick on the ledge (a holder: a drip pan and a socket), right
  block(img, 94, 54, 9, 2, E.iron, 4); for (let y = 42; y < 54; y++) { img.px(97, y, E.iron[4]); img.px(98, y, E.iron[5]); img.px(96, y, E.iron[2]); } block(img, 93, 41, 11, 2, E.iron, 4);
  for (let y = 44; y < 49; y++) { img.px(95, y, E.iron[3]); }
  const pc = candleAt(img, 97, 41, 9, { drip: true });
  // the hutch: back panel, two tiers of pigeonholes stuffed with rolls, bundles and ledgers, a cornice with the bell
  block(img, 16, 8, 90, 37, Wd, 3, { hi: 1 });
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) { const x = 19 + c * 29, y = 11 + r * 17;
    for (let j = 0; j < 14; j++) for (let i = 0; i < 26; i++) img.px(x + i, y + j, j < 2 ? E.deep[0] : E.deep[1]); for (let i = 0; i < 26; i++) { img.px(x + i, y + 14, Wd[5]); } for (let j = 0; j < 14; j++) img.px(x, y + j, Wd[1]);
    const kind = (r * 3 + c) % 4;
    if (kind === 0) for (let q = 0; q < 4; q++) scroll(img, x + 2 + q * 6, y + 12, 4 + (q % 2)); 
    else if (kind === 1) for (let q = 0; q < 5; q++) { const h = 9 + (q * 3) % 4; block(img, x + 2 + q * 5, y + 14 - h, 4, h, q % 2 ? CP : Wd, 2 + (q % 3)); img.px(x + 3 + q * 5, y + 14 - h + 2, G[2]); }
    else if (kind === 2) { for (let q = 0; q < 3; q++) block(img, x + 2, y + 11 - q * 4, 18, 3, GB, 3 - (q % 2)); block(img, x + 18, y + 8, 6, 5, Z.ragB, 3); }
    else { scroll(img, x + 3, y + 12, 6); scroll(img, x + 10, y + 12, 5); for (let q = 0; q < 3; q++) block(img, x + 17 + q * 3, y + 4 + q, 3, 10 - q, q % 2 ? Wd : CP, 3); }
  }
  for (let j = 8; j < 45; j++) { img.px(16, j, Wd[1]); img.px(105, j, Wd[4]); img.px(46, j, Wd[4]); img.px(75, j, Wd[4]); }
  block(img, 12, 3, 98, 6, Wd, 4); img.hline(12, 109, 3, Wd[5]); for (let x = 14; x < 108; x += 4) img.px(x, 6, Wd[2]);
  block(img, 40, 0, 40, 4, Wd, 5); bellG(img, 60, -0, Wd, 2);
  for (let y = 82; y >= 0; y--) for (let x = 0; x < 108; x++) { img.d[(y + 3) * img.w + x] = img.d[y * img.w + x]; }
  for (let y = 0; y < 3; y++) for (let x = 0; x < 108; x++) img.d[y * img.w + x] = 0;
  return { img: done(img), flames: [[pc[0], pc[1] + 3]] };
}
function ballPull(img, x, y) { for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const u = (i - 1.5) / 2, v = (j - 1.5) / 2; if (u * u + v * v > 1) continue; img.px(x - 1 + i, y + j, BR[3 + (u > 0.2 && v < 0.2 ? 2 : 0) - (v > 0.3 ? 1 : 0)]); } }
function scroll(img, x, yb, h) { for (let j = 0; j < h; j++) { img.px(x, yb - j - 1, GB[2]); img.px(x + 1, yb - j - 1, GB[3]); img.px(x + 2, yb - j - 1, GB[4]); } img.px(x, yb - h, GB[1]); img.px(x + 2, yb - h, GB[5]); img.px(x + 1, yb - h + 1, Wd[3]); for (let k = 0; k < 3; k++) img.px(x + k, yb - h - 1, GB[4]); }
const boards = (img, x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = Math.floor(i / 19); let t = 2 + (hash(k, 5) > 0.5 ? 1 : 0) - (i % 19 === 0 ? 1 : 0); img.px(x + i, y + j, idx(Wd, t)); } };

// ---------------------------------------------------------------------------------------------------------------- the great tun
function greatTun() {
  const img = new Img(164, 160), F = 159, cx = 62;
  // the baulks and chocks it stands on
  block(img, 2, 148, 120, 11, Wd, 2); for (let x = 4; x < 120; x += 14) { img.px(x, 152, Wd[1]); } img.hline(2, 121, 148, Wd[4]);
  for (let k = 0; k < 8; k++) { for (let q = 0; q <= k; q++) { img.px(4 + k + 0, 147 - q, Wd[3]); } }
  // the tun: sixteen staves, five iron hoops of two bands, a belly of 56 px half-width
  cask(img, cx, 28, 150, 52, 60, { N: 15, seed: 21, b: 3, hoops: [0.0, 0.07, 0.22, 0.36, 0.64, 0.78, 0.93], hh: 4, hb: 3, noGrain: false });
  // hoop rivets and wedge marks where the cooper drove them
  for (const f of [0.07, 0.22, 0.36, 0.64, 0.78, 0.93]) { const y = Math.round(28 + f * 122); for (let x = cx - 40; x < cx + 50; x += 17) { img.px(x, y + 1, I[5]); img.px(x + 1, y + 2, I[1]); } }
  // the head: a raised oak rim and the manhole collar with lid and a lifting ring
  block(img, 8, 24, 108, 5, Wd, 5); img.hline(8, 115, 24, Wd[5]); for (let x = 10; x < 114; x += 8) img.px(x, 27, Wd[3]);
  block(img, 40, 12, 44, 13, Wd, 4, { hi: 1 }); block(img, 36, 8, 52, 5, Wd, 5); band(img, 40, 15, 44, 3, I, 3); ringF(img, 62, 6, 4, I, 3, 1); for (let x = 42; x < 84; x += 11) { img.px(x, 20, Wd[2]); }
  // the burned bell of the house, a lot number in white lead, a gauge board of notches down the belly
  bellG(img, cx - 28, 66, Wd, 1); bellG(img, cx - 28, 66, Wd, 1);
  block(img, cx - 6, 56, 24, 14, Wd, 5); for (let i = 0; i < 4; i++) { img.px(cx - 3 + i * 5, 60, Wd[1]); img.px(cx - 3 + i * 5, 61, Wd[1]); img.px(cx - 3 + i * 5, 62, Wd[1]); img.px(cx - 2 + i * 5, 64, Wd[2]); }
  // the tap low on the belly: a boss, a bronze tap, a drip bucket under it
  block(img, cx - 20, 124, 12, 10, Wd, 5); block(img, cx - 17, 128, 14, 4, BR, 4); block(img, cx - 5, 128, 4, 12, BR, 4); img.px(cx - 4, 140, CP[3]); img.px(cx - 4, 144, CP[2]); block(img, cx - 15, 124, 3, 6, BR, 5);
  staved(img, cx - 4, 140, 158, 7, 6, { hoops: [0.2], seed: 2, N: 4 }); img.hline(cx - 11, cx + 3, 140, CP[3]);
  // a wine-dark weep down the staves under the bung seam
  for (let y = 40; y < 140; y++) if (hash(y, 4) > 0.82) { const x = cx + 10 + Math.floor(hash(y, 6) * 28); if (img.a(x, y)) img.px(x, y, Wd[1]); }
  // the ladder: two rails raking from the floor to the rim, rungs every 9 px, iron hooks over the rim
  const lx0 = 150, lx1 = 100, ly0 = 158, ly1 = 24; const N = 15;
  const rail = (dx) => rod(img, lx0 + dx, ly0, lx1 + dx, ly1, Wd, 4, 3);
  rail(0); rail(14);
  for (let k = 1; k < N; k++) { const t = k / N, xa = lx0 + (lx1 - lx0) * t, y = Math.round(ly0 + (ly1 - ly0) * t); for (let x = Math.round(xa); x < Math.round(xa) + 16; x++) img.px(x, y, Wd[5 - (x > xa + 12 ? 0 : 0)]), img.px(x, y + 1, Wd[3]); }
  for (const dx of [0, 14]) { for (let y = 20; y < 26; y++) img.px(lx1 + dx + 1, y, I[4]); img.px(lx1 + dx, 20, I[3]); img.px(lx1 + dx - 1, 20, I[2]); }
  return done(img);
}

// ---------------------------------------------------------------------------------------------------------------- butcher's block
function butcherBlock() {
  const img = new Img(150, 170), F = 169;
  // the gantry: two posts, a crossbeam braced, hooks on chains; every hung thing ends at least 84 px over the floor
  postV(img, 6, 6, 8, 163, Wd, 3); postV(img, 136, 6, 8, 163, Wd, 3); block(img, 2, 162, 16, 8, Wd, 2); block(img, 130, 162, 16, 8, Wd, 2);
  beamH(img, 2, 4, 142, 9, Wd, 3, { grain: (i, j) => (hash(i >> 3, j, 2) > 0.8 ? -1 : 0) });
  rod(img, 14, 30, 30, 12, Wd, 3, 3); rod(img, 130, 30, 114, 12, Wd, 3, 3);
  for (const x of [46, 78, 108]) { chainV(img, x, 13, 26); ringF(img, x, 27, 2.5, I, 3, 1); }
  // half a pig, hung by the hocks: rind and fat on the outer edge, red meat and ribs inside
  const px0 = 46, top = 29, HP = 50;
  for (let y = 0; y < HP; y++) { const yy = y * 74 / HP, hw = (yy < 4 ? 2.2 : yy < 12 ? 2.2 + (yy - 4) * 0.9 : yy < 28 ? 9.5 + (yy - 12) * 0.05 : yy < 55 ? 10.3 - (yy - 28) * 0.04 : yy < 66 ? 9 - (yy - 55) * 0.5 : 3.5 - (yy - 66) * 0.2) * 0.9;
    for (let x = Math.round(px0 - hw); x < Math.round(px0 + hw); x++) { const u = (x - px0 + hw) / (hw * 2); let c; if (u < 0.16) c = W[y % 6 < 3 ? 2 : 1]; else if (u > 0.88) c = W[1]; else { const rib = y > 16 && y < 38 && y % 4 < 2 && u > 0.3; c = rib ? W[2] : idx(Z.gut, 1 + (u > 0.6 ? 1 : 0) + (hash(x, y >> 1, 4) > 0.8 ? 1 : 0)); } img.px(x, top + y, c); } }
  for (let y = 4; y < HP - 4; y += 3) img.px(px0 + 7, top + y, W[2]);
  for (let y = 0; y < 5; y++) { img.px(px0 - 1, top - 2 + y, Lt[3]); img.px(px0, top - 2 + y, Lt[4]); }
  // a ham and strings of sausages
  ham(img, 78, 28, { h: 30, w: 8, R: Wd, b: 2, cloth: true });
  for (const [x, y0, n] of [[104, 29, 3], [112, 29, 3]]) { for (let k = 0; k < n; k++) { const y = y0 + k * 9; for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) { const u = (i - 2.5) / 3, v = (j - 4) / 4.5; if (u * u + v * v * v * v > 1) continue; img.px(x + i, y + j, idx(CP, 1 + (u > 0.3 ? 2 : u > -0.2 ? 1 : 0))); } img.px(x + 2, y + 9, Lt[3]); } }
  // the table: top at belt height (40), four stained planks, thick legs, a low shelf and a pail
  const TY = F - 40;
  block(img, 14, TY, 122, 8, Wd, 3, { hi: 1 }); for (let x = 16; x < 136; x++) { img.px(x, TY + 1, hash(x >> 2, 3) > 0.6 ? CP[1] : Wd[4]); } img.hline(14, 135, TY, Wd[5]); for (let x = 30; x < 135; x += 24) { img.px(x, TY + 4, Wd[1]); img.px(x, TY + 5, Wd[1]); }
  for (const x of [20, 118]) postV(img, x, TY + 8, 8, 32, Wd, 3); block(img, 20, F - 16, 106, 4, Wd, 2);
  staved(img, 60, F - 24, F, 9, 8, { hoops: [0.12, 0.8], seed: 9, N: 5 }); for (let x = 52; x < 68; x++) img.px(x, F - 24, E.glassV[1]);
  // a cleaver stuck in a block on the table, a saw-handled knife laid down
  block(img, 76, TY - 8, 24, 8, Wd, 4); for (let x = 77; x < 99; x += 4) img.px(x, TY - 6, Wd[2]);
  for (let j = 0; j < 12; j++) for (let i = 0; i < 14; i++) img.px(82 + i, TY - 20 + j, j > 9 ? I[1] : I[3 + (j < 2 ? 2 : j < 5 ? 1 : 0)]); img.px(86, TY - 16, DP[0]); img.px(87, TY - 16, DP[0]); block(img, 96, TY - 18, 14, 4, Wd, 3); img.hline(96, 109, TY - 18, Wd[5]);
  for (let x = 22; x < 56; x++) { img.px(x, TY - 2, I[4]); img.px(x, TY - 1, I[2]); } block(img, 56, TY - 6, 8, 5, Wd, 4);
  // the tool board on the left post (its foot more than 84 px up)
  block(img, 12, 40, 26, 40, Wd, 3, { hi: 1 }); for (let k = 0; k < 3; k++) { const y = 46 + k * 11; for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) img.px(14 + i, y + j, I[3 + (j < 2 ? 2 : j < 4 ? 1 : 0)]); block(img, 25, y + 2, 10, 3, Wd, 3); img.px(17, y + 3, DP[0]); }
  return done(img);
}

// ---------------------------------------------------------------------------------------------------------------- the wine alcove
function wineAlcove() {
  const W0 = 156, H0 = 132, img = new Img(W0, H0), F = H0 - 1;
  brick(img, 0, 0, W0, H0, { R: HL, b: 3, ch: 6, bw: 14, seed: 7 });
  // the recess: x 24..132, a round arch whose springing is at y 40; the floor is a stone sill at y 124
  const ax0 = 24, ax1 = 132, acx = 78, ar = 54, spring = 46, sill = 124;
  const inside = (x, y) => y < sill && x >= ax0 && x < ax1 && (y >= spring || Math.hypot(x + 0.5 - acx, y + 0.5 - spring) < ar);
  // arch ring of dressed stone (lighter), 7 px thick
  for (let y = 0; y < H0; y++) for (let x = 0; x < W0; x++) { if (inside(x, y)) continue; const d = Math.hypot(x + 0.5 - acx, y + 0.5 - spring); if (y < spring + 1 && d < ar + 8 && d >= ar) { const k = Math.floor((Math.atan2(y - spring, x - acx) + Math.PI) / (Math.PI / 13)); let t = 5 + (k % 2 ? 0 : 1); if (d < ar + 1) t -= 2; else if (d > ar + 7) t -= 1; img.px(x, y, idx(HL, t)); } else if (y >= spring && y < sill && ((x >= ax0 - 5 && x < ax0) || (x >= ax1 && x < ax1 + 5))) { const k = Math.floor(y / 9); img.px(x, y, idx(HL, 5 + (k % 2 ? 0 : 1) - (y % 9 === 8 ? 2 : 0) - (x === ax0 - 1 || x === ax1 + 4 ? 1 : 0))); } }
  // the back: dark plum plaster with soot in the vault, then the lattice racks over it
  for (let y = 0; y < sill; y++) for (let x = ax0; x < ax1; x++) if (inside(x, y)) img.px(x, y, y < 30 ? E.deep[1] : y < 90 ? E.deep[2] : E.deep[1]);
  // the racks: oak laths run corner to corner both ways, forming diamond bins
  const lath = (x, y) => { const a = ((x - ax0) + (y - 8)) % 22, b = ((x - ax0) - (y - 8) + 4400) % 22; return a < 2 || b < 2; };
  for (let y = 0; y < sill; y++) for (let x = ax0; x < ax1; x++) if (inside(x, y) && lath(x, y)) { const a = ((x - ax0) + (y - 8)) % 22; img.px(x, y, Wd[a === 0 ? 4 : 2]); }
  // a bottle base at each diamond centre: dark green disc, a lit crescent upper right, a punt
  for (let r = 0; r < 12; r++) for (let c = 0; c < 10; c++) { const cx = ax0 + 11 * c + (r % 2 ? 11 : 0), cyy = 8 + 11 * r + 5;
    if (!(inside(cx - 3, cyy - 3) && inside(cx + 3, cyy + 3) && inside(cx - 3, cyy + 3) && inside(cx + 3, cyy - 3))) continue; if (hash(c, r, 5) > 0.93) continue;
    const gl = hash(c, r, 8) > 0.8 ? CP : GS, nk = hash(c, r, 11) > 0.93;
    if (nk) { for (let k = 0; k < 7; k++) { const x = cx - 1 + (k >> 1), y = cyy + 2 - k; img.px(x, y, GS[1 + (k > 2 ? 0 : 1)]); img.px(x + 1, y, GS[1]); } for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.hypot(i, j) < 2.6) img.px(cx + 3 + i, cyy - 5 + j, Math.hypot(i, j) > 1.8 ? GS[0] : Ea[2 + (i > 0 && j < 0 ? 1 : 0)]); continue; }
    const rim = gl === CP ? CP[0] : GS[0], mid = gl === CP ? CP[1] : GS[1], lit = gl === CP ? CP[2] : GS[2];
    for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) { const d = Math.hypot(i, j); if (d > 4.2 || !inside(cx + i, cyy + j)) continue; const l = (i - j) / (d * 1.4 + 0.01); img.px(cx + i, cyy + j, d > 3.5 ? rim : d < 1.3 ? rim : (l > 0.55 && d > 1.8 && d < 3.1 ? lit : mid)); } }
  // an iron rail across the front of the lower bins and the stone sill
  for (let x = ax0; x < ax1; x++) { img.px(x, sill - 1, HL[6]); img.px(x, sill, HL[5]); img.px(x, sill + 1, HL[3]); } for (let x = ax0 - 5; x < ax1 + 5; x++) { img.px(x, sill + 2, HL[4]); img.px(x, sill + 3, HL[2]); }
  block(img, 0, 126, W0, 6, HL, 4); for (let x = 0; x < W0; x += 20) img.px(x, 128, HL[2]);
  // a bell on the keystone, a chalk number plate
  bellG(img, acx, 1, HL, 7); block(img, 66, 111, 24, 11, Wd, 4); img.hline(68, 87, 114, Wd[2]); for (let x = 69; x < 86; x += 4) { img.px(x, 117, Wd[1]); img.px(x + 1, 117, Wd[1]); img.px(x, 118, W[1]); }
  // a sconce bolted on the left pier: a strap, a scrolled arm, a dished candle
  block(img, 8, 62, 4, 26, I, 3, { hi: 1 }); const sc = new Shape(W0, H0); sc.curve([[11, 80], [17, 78], [20, 73], [20, 68]], 1, 2); render(img, sc, { 1: bx(I, 3, { hi: 1 }) }); saucer(img, 20, 66, 6); const pc = candleAt(img, 19, 66, 10, { drip: true }); rivets(img, [[9, 64], [9, 82]]);
  return { img: done(img), flames: [pc] };
}

export const ITEMS = [
  L('vintner_desk', 'Vintner\'s counting desk with hutch and stool', 'floor', vintnerDesk),
  L('great_tun', 'Great tun on baulks with a ladder and tap', 'floor', greatTun),
  L('butcher_block', 'Butcher\'s table under a gantry of hung meat', 'floor', butcherBlock),
  L('wine_alcove', 'Brick-arched alcove racked with bottles', 'floor', wineAlcove),
];

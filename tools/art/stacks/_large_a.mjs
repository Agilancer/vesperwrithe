// Stacks large, part A.
import { Img, Shape, render, idx, hash, E, Z, HP, I, CP, OL, done, block, bx, cy, cH, ba, rod, ringF, postV, beamH, rivets, hoop, OAK, BRS, BKS, spine1, bookRow, flatStack, bookcase, brassH, candleIn, cord, chainS, chainV, ladder, shade } from './_scenery_kit.mjs';

// a big antique globe with a graticule, continents with ragged coasts, a compass rose and a ship
function bigGlobe(img, cx, cy0, r) {
  const land = [[-0.42, -0.18, 0.34, 0.3, 1], [-0.3, 0.38, 0.17, 0.3, 2], [0.12, -0.35, 0.24, 0.2, 3], [0.18, 0.12, 0.17, 0.3, 4], [0.5, -0.2, 0.3, 0.2, 5], [0.62, 0.45, 0.16, 0.1, 6], [-0.05, -0.72, 0.4, 0.07, 7], [-0.62, 0.6, 0.1, 0.07, 8]];
  for (let y = cy0 - r; y <= cy0 + r; y++) for (let x = cx - r; x <= cx + r; x++) { const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cy0) / r; if (u * u + v * v > 1) continue;
    const nz = Math.sqrt(1 - u * u - v * v), l = u * 0.5 - v * 0.55 + nz * 0.65, t = l > 0.78 ? 3 : l > 0.5 ? 2 : l > 0.18 ? 1 : 0; let isLand = false;
    for (const [lx, ly, rx, ry, s] of land) { const a = Math.atan2(v - ly, u - lx), w = 1 + 0.2 * Math.sin(a * 3 + s) + 0.12 * Math.sin(a * 7 + s * 2); if (((u - lx) / rx) ** 2 + ((v - ly) / ry) ** 2 < w) isLand = true; }
    let c = idx(E.sky, 3 + t); if (isLand) c = idx(E.hall, 2 + t);
    const gv = Math.abs(((v * r) % 1)); for (const ph of [-0.866, -0.5, 0, 0.5, 0.866]) if (Math.abs(v - ph) * r < 0.55) c = idx(E.earth, 2 + (t > 1 ? 1 : 0));
    const q = Math.sqrt(Math.max(0, 1 - v * v)); for (const sl of [-0.866, -0.5, 0, 0.5, 0.866]) if (Math.abs(u - sl * q) * r < 0.55) c = idx(E.earth, 2 + (t > 1 ? 1 : 0));
    img.px(x, y, c); }
  // a ship under sail and a sea monster's back in the open ocean, a compass rose
  const ship = (x, y) => { img.hline(x - 3, x + 3, y + 3, E.earth[2]); img.vline(x, y - 4, y + 2, E.earth[1]); img.px(x - 1, y - 3, E.wax[1]); img.rect(x + 1, y - 3, 2, 4, E.wax[2]); img.px(x - 1, y - 2, E.wax[1]); img.px(x - 1, y - 1, E.wax[0]); };
  ship(cx - 20, cy0 + 30); ship(cx + 22, cy0 - 30);
  for (let k = 0; k < 3; k++) { img.hline(cx + 14 + k * 3, cx + 15 + k * 3, cy0 + 26 - (k % 2), E.earth[1]); }
  const rx = cx - 22, ry = cy0 - 38; for (let k = -5; k <= 5; k++) { img.px(rx + k, ry, E.wax[1]); img.px(rx, ry + k, E.wax[1]); } for (let k = -2; k <= 2; k++) { img.px(rx + k, ry + k, E.wax[0]); img.px(rx + k, ry - k, E.wax[0]); } img.px(rx, ry - 6, E.carpet[3]);
}
function giantGlobe() { const W = 156, H = 204, img = new Img(W, H), sh = new Shape(W, H), cx = 78, cyg = 92, r = 58;
  // the stand: four turned legs (two read in front), a ring of stretchers and a boss under the horizon ring
  for (const x of [10, 138]) sh.turn(x + 4, [[112, 4], [118, 6], [126, 4.5], [132, 7], [140, 5], [180, 5.5], [184, 7], [190, 5.5], [200, 7], [204, 8]], 1);
  sh.rect(14, 160, 128, 6, 2); sh.rect(14, 190, 128, 5, 2); sh.turn(cx, [[132, 7], [150, 5], [156, 8], [162, 5], [170, 4.5]], 3);
  render(img, sh, { 1: cy(OAK, 3), 2: bx(OAK, 3), 3: cy(OAK, 3) });
  for (let y = 112; y < 204; y += 24) { img.hline(8, 20, y, OAK[5]); img.hline(132, 144, y, OAK[5]); }
  bigGlobe(img, cx, cyg, r);
  ringF(img, cx, cyg, r + 4, BRS, 4, 3);
  for (let a = 0; a < 36; a++) { const ang = a / 36 * Math.PI * 2, x = Math.round(cx + Math.cos(ang) * (r + 3)), y = Math.round(cyg + Math.sin(ang) * (r + 3)); if (img.a(x, y)) img.px(x, y, BRS[a % 3 === 0 ? 6 : 2]); }
  // pole caps and the axle bosses
  for (const [x, y, d] of [[cx, cyg - r - 6, 1], [cx, cyg + r + 5, -1]]) { img.rect(x - 4, y - 3, 8, 6, BRS[4]); img.hline(x - 4, x + 3, y - 3, BRS[6]); img.hline(x - 4, x + 3, y + 2, BRS[2]); img.px(x - 1, y - 6 * d + (d > 0 ? 0 : 6), BRS[6]); }
  // the horizon ring seen edge-on: a broad oak band with a calendar of ticks and a zodiac of dashes, crossing in front of the globe
  block(img, 4, 112, 148, 8, OAK, 4); img.hline(4, 151, 112, OAK[5]); img.hline(4, 151, 119, OAK[1]); for (let x = 7; x < 150; x += 4) img.px(x, 115, x % 12 === 7 ? BRS[6] : OAK[2]); for (let x = 10; x < 148; x += 12) { img.px(x, 117, BRS[4]); img.px(x + 1, 117, BRS[4]); }
  // the foot: three paw feet, a brass hand-wheel on the stem to tilt the globe
  for (const x of [4, 134]) { img.rect(x, 196, 20, 8, OAK[3]); img.hline(x, x + 19, 196, OAK[5]); img.hline(x + 2, x + 18, 203, OAK[1]); }
  rod(img, cx + 4, 168, cx + 16, 168, BRS, 4, 2); ringF(img, cx + 16, 168, 6, BRS, 4, 1); for (let k = 0; k < 4; k++) { img.px(cx + 16 + [-5, 5, 0, 0][k], 168 + [0, 0, -5, 5][k], BRS[6]); } img.rect(cx - 9, 152, 18, 3, BRS[4]); img.hline(cx - 9, cx + 8, 152, BRS[6]);
  return { img: done(img) }; }

function rollingLadderShelf() { const W = 190, H = 204, img = new Img(W, H);
  const rows = bookcase(img, 6, 22, 176, 180, { shelves: 7, seed: 41, side: 7, top: 6, plinth: 7, gap: 0.06 });
  // the cornice carries an iron rail on brass standards: a rod along its face, four brackets between the cornice and the rail
  for (let x = 6; x < 182; x++) { img.px(x, 12, I[5]); img.px(x, 13, I[4]); img.px(x, 14, I[3]); img.px(x, 15, I[1]); }
  for (const x of [22, 70, 118, 166]) { img.rect(x, 12, 5, 12, BRS[4]); img.vline(x + 4, 12, 23, BRS[6]); img.vline(x, 12, 23, BRS[2]); img.rect(x - 1, 22, 7, 2, BRS[3]); img.px(x + 2, 17, BRS[6]); }
  for (const [x, y] of [[8, 25], [24, 70], [96, 120], [160, 160]]) { }
  // brass label holders on the shelf fronts, each with a card
  for (const yb of rows) for (const x of [34, 100, 150]) { img.rect(x, yb + 1, 10, 2, BRS[4]); img.hline(x, x + 9, yb + 1, BRS[6]); img.rect(x + 1, yb + 1, 8, 1, E.wax[1]); }
  // the rolling ladder: two wheeled hooks on the rail, rails lean slightly, rungs every 15 px, rubber shoes
  const lx = 120, lw = 26, lean = -7, yb = 198, top = 16;
  ladder(img, lx, yb, lw, yb - top, lean, 15, OAK, 4);
  const sx = (y) => Math.round(lean * (yb - y) / (yb - top));
  for (const dx of [2, lw - 4]) { const x = lx + sx(top) + dx; img.rect(x, top - 2, 3, 10, I[3]); img.vline(x + 2, top - 2, top + 7, I[5]); ringF(img, x + 1, 13, 4, I, 4, 2); img.px(x + 1, 13, BRS[5]); }
  img.rect(lx + sx(top) + 1, top + 7, lw - 2, 3, I[3]); img.hline(lx + sx(top) + 1, lx + sx(top) + lw - 2, top + 7, I[5]);
  for (const dx of [0, lw - 3]) { img.rect(lx + dx - 1, yb, 5, 4, I[2]); img.hline(lx + dx - 1, lx + dx + 3, yb, I[4]); }
  // an iron handhold across the third rung and a hook for a hand-lamp
  img.hline(lx + 3 + sx(60), lx + lw - 4 + sx(60), 68, BRS[5]);
  return { img: done(img) }; }

function cardCatalogue() { const W = 140, H = 124, img = new Img(W, H);
  block(img, 2, 6, 136, 8, OAK, 4, { hi: 2 }); img.hline(2, 137, 6, OAK[5]); img.hline(2, 137, 13, OAK[1]);
  block(img, 6, 14, 128, 98, OAK, 3, { hi: 1 }); block(img, 2, 110, 136, 12, OAK, 3, { hi: 1 }); img.hline(2, 137, 112, OAK[2]);
  // a lamp's worth of things on top: two flat boxes of cards and a squat brass inkstand with a blotter
  block(img, 12, 0, 20, 6, OAK, 4); img.rect(14, 2, 16, 1, BRS[4]); block(img, 36, 1, 18, 5, OAK, 3); img.rect(38, 3, 14, 1, BRS[4]); block(img, 112, 1, 20, 5, BRS, 3); img.rect(118, 0, 3, 1, BRS[6]);
  const cols = 8, rows = 7, dw = 15, dh = 13, x0 = 10, y0 = 18;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = x0 + c * (dw + 1), y = y0 + r * (dh + 1) + (r > 3 ? 1 : 0), k = hash(r, c, 7), out = k > 0.9 ? 2 : 0, tone = k < 0.2 ? 2 : k > 0.75 ? 4 : 3;
    img.rect(x, y + dh, dw, 1, OAK[0]); // the shadow line under every drawer
    block(img, x, y, dw, dh, OAK, tone, { hi: 1 }); if (out) { img.rect(x, y + dh, dw, 2, OAK[0]); block(img, x - 1, y + 2, dw + 2, dh, OAK, 4, { hi: 2 }); }
    const yy = y + (out ? 2 : 0);
    // label holder: a brass frame with a card carrying faint writing
    img.rect(x + 3, yy + 2, dw - 6, 4, BRS[3]); img.hline(x + 3, x + dw - 4, yy + 2, BRS[6]); img.rect(x + 4, yy + 3, dw - 8, 2, E.wax[k > 0.3 ? 1 : 0]); img.hline(x + 5, x + 5 + ((k * 7) | 0) % 4 + 3, yy + 4, E.earth[3]);
    // the pull: a cupped brass handle with a dark hollow
    img.rect(x + 5, yy + 8, dw - 10, 3, BRS[4]); img.hline(x + 5, x + dw - 6, yy + 8, BRS[6]); img.rect(x + 6, yy + 9, dw - 12, 1, OAK[0]); img.px(x + 2, yy + 8, BRS[5]); }
  for (const x of [8, 132]) for (let y = 20; y < 104; y += 14) { img.px(x, y, BRS[5]); img.px(x + 1, y, BRS[3]); }
  for (const x of [4, 132]) { img.vline(x, 14, 110, OAK[1]); }
  return { img: done(img) }; }

function chainedReadingDesk() { const W = 128, H = 122, img = new Img(W, H), sh = new Shape(W, H);
  // the desk: two carved end boards, a back rail, a sloped top, a shelf low down for more chained volumes
  sh.rect(4, 66, 7, 56, 1); sh.rect(56, 66, 7, 56, 1); sh.poly([[2, 74], [66, 60], [68, 66], [4, 80]], 2); sh.rect(11, 90, 45, 4, 3); sh.rect(11, 70, 45, 4, 3); sh.rect(1, 118, 12, 4, 4); sh.rect(54, 118, 12, 4, 4);
  // the lamp post at the back corner and its curved arm
  sh.rect(60, 20, 4, 48, 1); sh.curve([[62, 22], [64, 10], [46, 6], [34, 14]], 4, 2, 24);
  // the bench: a seat plank, two legs, a back
  sh.rect(76, 90, 48, 5, 2); sh.rect(80, 95, 5, 27, 1); sh.rect(116, 95, 5, 27, 1); sh.rect(78, 66, 4, 24, 1); sh.rect(78, 66, 44, 3, 2); sh.rect(86, 108, 28, 3, 3);
  render(img, sh, { 1: cy(OAK, 3), 2: bx(OAK, 4), 3: bx(OAK, 3), 4: bx(OAK, 2) });
  // arch-cut ends: a pointed window in each end board
  for (const x of [5, 57]) { img.rect(x, 98, 5, 12, OAK[0]); img.px(x + 2, 97, OAK[0]); img.hline(x, x + 4, 98, OAK[1]); }
  // a book chained to the desk: closed folio on the slope, a clasp, a ribbon; the iron chain goes to a ring bolted on the slope's edge
  const bx0 = 20, by0 = 56; for (let j = 0; j < 12; j++) for (let i = 0; i < 34; i++) { const y = by0 + j - Math.round(i * 0.22); img.px(bx0 + i, y, j === 0 ? idx(CP, 3) : j === 11 ? idx(CP, 1) : i === 0 ? idx(CP, 1) : i === 33 ? E.wax[0] : idx(CP, 2)); }
  for (let i = 0; i < 34; i++) img.px(bx0 + i, by0 + 12 - Math.round(i * 0.22), idx(E.earth, 2));
  for (let y = 2; y < 11; y++) { img.hline(bx0 + 1, bx0 + 31, by0 + y - 6, 0); }
  for (let j = 1; j < 11; j++) for (let i = 4; i < 30; i += 5) if (j % 3 === 1) img.px(bx0 + i, by0 + j - Math.round(i * 0.22), E.gold[2]);
  for (const x of [bx0 + 1, bx0 + 33]) for (let j = 0; j < 12; j += 4) { img.px(x, by0 + j - Math.round((x - bx0) * 0.22), BRS[5]); }
  img.rect(bx0 + 15, by0 + 2 - 3, 4, 5, BRS[5]); img.px(bx0 + 16, by0 - 1, BRS[1]);
  chainS(img, bx0 + 34, by0 - 6, 62, by0 + 8, I, 4); ringF(img, 63, by0 + 10, 3, I, 4, 1); img.rect(60, by0 + 8, 6, 2, I[3]);
  // the lamp: a brass collar under the arm, a green glass shade open downward, amber light inside, the flame for the game to draw
  img.rect(30, 12, 8, 3, BRS[4]); img.hline(30, 37, 12, BRS[6]); const g = new Shape(W, H); g.turn(34, [[16, 3], [20, 6], [28, 9], [36, 12], [40, 13]], 1); render(img, g, { 1: { R: E.grass, b: 4, mode: 'cyl', hi: 1 } });
  for (let y = 26; y < 40; y++) for (let x = 20; x < 48; x++) if (img.a(x, y) && Math.abs(x - 34) < 3 + (y - 26) * 0.4) img.px(x, y, E.glassG[y > 35 ? 2 : 3 - (Math.abs(x - 34) > 4 ? 1 : 0)]);
  img.rect(32, 14, 3, 3, BRS[3]);
  // a leather cushion on the bench, an open book left face down, a satchel hung on the back post
  img.rect(78, 86, 44, 4, idx(CP, 1)); img.hline(78, 121, 86, idx(CP, 3)); for (let x = 82; x < 120; x += 7) img.px(x, 88, BRS[5]);
  for (let j = 0; j < 14; j++) for (let i = 0; i < 12; i++) img.px(112 + i, 74 + j + (i > 9 ? 1 : 0), idx(Z.boot, 3 - (j === 13 ? 2 : 0) + (i > 9 ? 1 : 0) - (i === 0 ? 1 : 0)));
  img.hline(112, 123, 74, idx(Z.boot, 4)); img.vline(117, 74, 78, BRS[5]); rod(img, 115, 66, 118, 74, Z.boot, 2, 1);
  return { img: done(img), flames: [[34, 34]] }; }
export const ITEMS = [
  { k: 'giant_globe', title: 'Great terrestrial globe in a brass meridian ring and oak horizon stand', at: 'floor', paint: giantGlobe },
  { k: 'rolling_ladder_shelf', title: 'Wall of shelving with an iron rail and a rolling ladder', at: 'floor', layer: 'back', paint: rollingLadderShelf },
  { k: 'card_catalogue_bank', title: 'Bank of fifty-six card-catalogue drawers with brass pulls and labels', at: 'floor', paint: cardCatalogue },
  { k: 'chained_reading_desk', title: 'Sloped reading desk with a chained book, a lamp arm and a bench', at: 'floor', paint: chainedReadingDesk },
];

// Bellmourn large C: the thatched fieldstone cottage, the laden market cart under its awning, the baker's bread oven in its alcove, the lion-spout fountain.
//  thatch_cottage 158x134 | market_cart 176x118 | bread_oven 104x104 | lion_fountain 112x106
import { Img, idx, hash, cylTone, E, PL, ST, DP, WD, BK, I, FL, GR, LF, EA, CP, WX, BZ, MB, GL, GO, done, slab, rod, bell, lantern, curl, boards, barrel, plaster, post, rail, strut, framed, roofFill, ridgeCap, eaveShade, gableMask, barge, litWindow, doorway, step, chimney, blocks, corbel, bellBoard, ell, cartWheel, chainV, ball, band, wicker, sack } from './_large_kit.mjs';

// fieldstone: rounded stones of unequal size in loose rows, cool grey mixed with warm brown, mortar dark between
function rubble(img, x, y, w, h, seed = 1) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, ST[1]);
  let yy = 0, row = 0; while (yy < h) { const rh = 7 + Math.floor(hash(row, seed, 2) * 4), hh = Math.min(rh, h - yy); let xx = -Math.floor(hash(row, seed, 3) * 10);
    while (xx < w) { const sw = 9 + Math.floor(hash(xx, row, seed) * 8), warm = hash(xx, row, seed + 7) > 0.65, b = 3 + (hash(xx, row, seed + 3) > 0.7 ? 1 : hash(xx, row, seed + 3) < 0.25 ? -1 : 0);
      for (let j = 0; j < hh - 1; j++) for (let i = 0; i < sw - 1; i++) { const X = xx + i; if (X < 0 || X >= w) continue; const u = (i + 0.5) / (sw - 1), v = (j + 0.5) / (hh - 1); const corner = (u < 0.15 || u > 0.85) && (v < 0.2 || v > 0.8); if (corner) continue; let t = b + (v < 0.25 ? 1 : v > 0.8 ? -1 : 0) + (u > 0.8 ? 1 : u < 0.15 ? -1 : 0); img.px(x + X, y + yy + j, warm ? idx(PL, Math.max(1, Math.min(5, t - 1))) : idx(ST, t)); }
      xx += sw; }
    yy += rh; row++; } }

function thatchCottage() { const W = 158, H = 134, img = new Img(W, H), F = H, x0 = 8, x1 = 150;
  // the thatch: a thick shaggy roof band with a rolled ridge and a ragged eave, an eyebrow bump over the right window
  const eave = 58;
  const mask = (X, Y) => { if (Y < 4 || Y > eave + 6) return false; const edge = eave + Math.round(hash(X >> 1, 3, 8) * 6) - 2; if (Y > edge) return false; if (X < x0 - 6 || X > x1 + 6) return false; if (Y < 10 && (X < x0 + 4 || X > x1 - 4)) return false; return true; };
  roofFill(img, 0, 0, W, eave + 8, 'thatch', mask, 4);
  for (let x = x0 - 2; x < x1 + 2; x++) { img.px(x, 4, WD[5]); img.px(x, 5, WD[5]); img.px(x, 6, WD[4]); img.px(x, 7, WD[3]); img.px(x, 8, WD[2]); if (x % 10 < 2) { img.px(x, 3, WD[4]); } }
  // spars: pairs of crossed hazel sticks along the ridge
  for (let x = x0 + 6; x < x1 - 6; x += 9) { img.px(x, 2, WD[3]); img.px(x + 1, 3, WD[3]); img.px(x + 3, 2, WD[3]); img.px(x + 2, 3, WD[3]); }
  // the eyebrow: a curved bump of thatch over a small upper window
  for (let y = 20; y < 44; y++) for (let x = 96; x < 128; x++) { const u = (x - 112) / 16, v = (y - 44) / 24; if (u * u + v * v < 1) img.px(x, y, idx(WD, 3 + ((x * 3 + y * 2) % 7 < 2 ? -1 : (x + y) % 9 < 3 ? 1 : 0) + (y < 26 ? 1 : 0))); }
  for (let y = 33; y < 45; y++) for (let x = 103; x < 121; x++) img.px(x, y, FL[y < 36 ? 3 : y < 42 ? 2 : 1]);
  for (let y = 33; y < 45; y++) { img.px(111, y, WD[2]); img.px(112, y, WD[3]); } for (let x = 103; x < 121; x++) { img.px(x, 39, WD[2]); }
  for (let x = 102; x < 122; x++) { img.px(x, 32, WD[1]); img.px(x, 45, WD[1]); }
  // the stack at the left end
  chimney(img, 14, 4, 18, 62, 3);
  // the walls: fieldstone with timber lintels, deep eaves shadow
  rubble(img, x0, eave + 6, x1 - x0, F - eave - 6, 7);
  for (let x = x0; x < x1; x++) { img.px(x, eave + 2, DP[1]); img.px(x, eave + 3, DP[2]); img.px(x, eave + 4, ST[1]); img.px(x, eave + 5, ST[1]); }
  for (let y = eave + 6; y < F; y++) { for (let i = 0; i < 4; i++) { img.px(x0 + i, y, ST[(Math.floor(y / 9) % 2 ? 6 : 5)]); img.px(x1 - 1 - i, y, ST[Math.floor(y / 9) % 2 ? 3 : 2]); } }
  // the door: oak frame, a wide lintel beam, a stone step; and a lit window with green shutters
  doorway(img, 62, F - 80, 56, 80, { jt: 6, lt: 8 }); for (let x = 56; x < 124; x++) { img.px(x, F - 86, WD[4]); img.px(x, F - 85, WD[2]); img.px(x, F - 84, WD[1]); } step(img, 58, F - 4, 64, 4);
  litWindow(img, 22, F - 70, 24, 30, { cols: 2, rows: 3, lit: true, lintel: true, shutters: E.grass, sw: 11, curtain: true });
  litWindow(img, 134, F - 66, 12, 22, { cols: 1, rows: 2, lit: false, lintel: false, sill: false });
  // a flower tub by the door side and a water butt
  for (let j = 0; j < 16; j++) { const hw = 9.5, x0b = Math.round(126 - hw + 12), x1b = Math.round(126 + hw + 12); }
  return done(img); }

function marketCart() { const W = 176, H = 118, img = new Img(W, H), F = H;
  const bx0 = 26, bx1 = 150, by = F - 30;
  // the load first: crates, sacks and baskets in the open rear, under the canopy to the left
  // canopy: a long dome on bows, striped blue and cream, front and rear valances
  const cTop = F - 88, cL = 32, cR = 124;
  for (let x = cL; x < cR; x++) { const t = (x - cL) / (cR - cL), arc = Math.sin(t * Math.PI), topY = Math.round(cTop + (1 - arc) * 14 + (1 - arc ** 0.5) * 0), stripe = Math.floor((x - cL) / 7) % 2;
    for (let y = topY; y < F - 50; y++) { const v = (y - topY) / 8; img.px(x, y, stripe ? idx(GL, 2 + (v < 0.4 ? 1 : 0) + (x > cR - 20 ? 1 : 0) - (y > F - 55 ? 1 : 0)) : idx(MB, 5 - (v > 0.9 ? 1 : 0) - (y > F - 55 ? 1 : 0))); } }
  for (let x = cL; x < cR; x++) { const t = (x - cL) / (cR - cL), arc = Math.sin(t * Math.PI), topY = Math.round(cTop + (1 - arc) * 14); img.px(x, topY, WD[5]); }
  for (let x = cL; x < cR; x++) { const scallop = (x - cL) % 7; const d = 3 - Math.abs(scallop - 3) * 0.8; for (let y = F - 50; y < F - 50 + d; y++) img.px(x, y, Math.floor((x - cL) / 7) % 2 ? idx(GL, 2) : idx(MB, 4)); }
  // ropes over the canopy to the cart sides
  for (const x of [cL + 14, cL + 46, cR - 14]) for (let y = F - 50; y < F - 36; y++) img.px(x, y, WD[(y >> 1) % 2 ? 4 : 3]);
  // the load seen under the canopy edge: baskets and crates
  for (let j = 0; j < 16; j++) for (let x = cL + 6; x < cR - 6; x++) img.px(x, F - 46 + j, DP[j < 5 ? 1 : 2]);
  for (const [x, w2, R, b] of [[cL + 8, 22, WD, 4], [cL + 34, 18, EA, 4], [cL + 56, 24, WD, 3]]) for (let j = 0; j < 14; j++) for (let i = 0; i < w2; i++) img.px(x + i, F - 44 + j, idx(R, b + (j < 2 ? 1 : 0) + (i === w2 - 1 ? 1 : 0) - (j > 11 ? 1 : 0) + ((i + j) % 6 === 0 ? -1 : 0)));
  // the open rear: a crate of cabbages, a basket of apples and a sack on the tailboard
  for (const [cx, cy0, r] of [[134, F - 46, 5], [142, F - 47, 5.4], [150 - 2, F - 45, 4.6]]) ball(img, cx, cy0, r, GR, 4);
  for (let j = 0; j < 10; j++) for (let x = 126; x < 152; x++) { img.px(x, F - 42 + j, idx(WD, 3 + (j < 2 ? 2 : 0) + (x > 148 ? 1 : 0) - (j > 8 ? 1 : 0) + ((j === 4 || j === 8) ? -1 : 0))); }
  // the bed: a plank box, 30 over the floor at its top, with an iron-shod edge
  for (let j = 0; j < 12; j++) for (let x = bx0; x < bx1; x++) { let t = 3 + (j === 0 ? 2 : j === 11 ? -1 : 0) + (x === bx1 - 1 ? 1 : x === bx0 ? -1 : 0) + (j === 5 ? -1 : 0); img.px(x, by + j, idx(WD, t)); }
  for (const x of [bx0 + 14, bx0 + 50, bx0 + 86, bx1 - 14]) for (let y = by; y < by + 12; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[5]); }
  for (let x = bx0; x < bx1; x++) img.px(x, by + 11, WD[1]);
  // the wheel: 30 across, tyre of iron, ten spokes; the axle hub
  cartWheel(img, 80, F - 15, 15, { spokes: 10, rim: 3, rot: 0.15 });
  // shafts forward and down to the ground, a trestle prop at the rear
  rod(img, bx0 + 2, F - 26, 2, F - 4, WD, 3, 3); rod(img, bx0 + 2, F - 20, 4, F - 3, WD, 4, 2);
  for (let y = by + 12; y < F; y++) { img.px(bx1 - 10, y, WD[4]); img.px(bx1 - 9, y, WD[5]); img.px(bx1 - 8, y, WD[2]); } for (let x = bx1 - 14; x < bx1 - 4; x++) img.px(x, F - 1, WD[2]);
  // a lantern hung from the canopy's rear bow, lit
  for (let y = F - 66; y < F - 62; y++) { img.px(cR - 4, y, I[4]); }
  const f = lantern(img, cR - 4, F - 62, 9, 15);
  return { img: done(img), flames: [f] }; }

function breadOven() { const W = 104, H = 104, img = new Img(W, H), F = H, cx = 52;
  // a stone wall face with a pointed-arched alcove, inside it a brick dome oven on a stone bench, a glowing mouth, a peel and loaves
  blocks(img, 0, 0, W, F, { ch: 10, b: 4, seed: 61, lichen: 3 });
  for (let y = 0; y < F; y++) { for (let i = 0; i < 3; i++) { img.px(i, y, ST[Math.floor(y / 10) % 2 ? 3 : 2]); img.px(W - 1 - i, y, ST[Math.floor(y / 10) % 2 ? 6 : 5]); } }
  for (let x = 0; x < W; x++) { img.px(x, 0, ST[7]); img.px(x, 1, ST[6]); }
  const r = 31, spring = 32, aw = r, inAlc = (X, Y, rr) => Y >= spring ? Math.abs(X + 0.5 - cx) < rr : Math.hypot(X + 0.5 - cx, Y + 0.5 - spring) < rr;
  for (let Y = 0; Y < F; Y++) for (let X = 0; X < W; X++) { if (inAlc(X, Y, r + 5) && !inAlc(X, Y, r)) { const a = Math.atan2(Y + 0.5 - spring, X + 0.5 - cx); let t = 4 + (Y >= spring ? ((Math.floor((Y - spring) / 10) % 2) ? 1 : 0) : (Math.floor((a + Math.PI) / (Math.PI / 9)) % 2 ? 0 : 1)) + (X > cx ? 1 : -1); img.px(X, Y, idx(ST, t)); } }
  for (let Y = 0; Y < F; Y++) for (let X = 0; X < W; X++) if (inAlc(X, Y, r)) img.px(X, Y, DP[Y < 18 ? 1 : 2]);
  // the back wall of the alcove: sooted brick
  for (let Y = 0; Y < F; Y++) for (let X = 0; X < W; X++) if (inAlc(X, Y, r - 2)) { const c = Math.floor(Y / 6), jx = (X + (c % 2) * 5) % 10; img.px(X, Y, jx === 0 || Y % 6 === 5 ? DP[1] : (hash(X >> 2, c, 3) > 0.8 ? DP[3] : DP[2])); }
  // the oven: a bench of stone, then a beehive dome of brick courses
  const bench = F - 28;
  for (let j = 0; j < 28; j++) for (let x = cx - 28; x < cx + 28; x++) { let t = 4 + (j < 2 ? 2 : 0) + (x > cx + 24 ? 1 : x < cx - 24 ? -1 : 0) - (j > 25 ? 1 : 0) + (hash(x >> 3, j >> 3, 2) > 0.85 ? 1 : 0); if (j % 9 === 8) t -= 2; img.px(x, bench + j, idx(ST, t)); }
  for (let x = cx - 30; x < cx + 30; x++) { img.px(x, bench - 1, ST[7]); img.px(x, bench, ST[6]); }
  const dTop = bench - 38;
  for (let j = 0; j < 38; j++) { const v = j / 38, hw = 26 * Math.sqrt(Math.max(0, 1 - (1 - v) ** 2 * 0.95 * 1)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - (cx - hw)) / (2 * hw), c = Math.floor(j / 5), jx = (x + (c % 2) * 4) % 8; let t = 3 + (u > 0.7 ? 2 : u > 0.5 ? 1 : u < 0.2 ? -1 : 0) + (j < 5 ? 1 : 0) - (j > 33 ? 1 : 0); if (j % 5 === 4 || jx === 0) t -= 1; img.px(x, dTop + j, idx(EA, Math.max(0, Math.min(5, t)))); } }
  for (let x = cx - 26; x < cx + 26; x++) img.px(x, bench - 2, EA[2]);
  // the mouth: an arch 22 wide, 16 high, glowing; flames by the game
  const mx = cx - 11, my = bench - 20;
  for (let j = 0; j < 17; j++) { const hw = j < 6 ? 6 + Math.sqrt(Math.max(0, 1 - ((6 - j) / 6) ** 2)) * 5 : 11; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const v = j / 17, d = Math.abs(x - cx) / hw; img.px(x, my + j, FL[v > 0.6 ? (d < 0.5 ? 3 : 2) : v > 0.25 ? (d < 0.5 ? 2 : 1) : 1]); } }
  for (let j = 0; j < 17; j++) { const hw = j < 6 ? 6 + Math.sqrt(Math.max(0, 1 - ((6 - j) / 6) ** 2)) * 5 : 11; img.px(Math.round(cx - hw) - 1, my + j, ST[2]); img.px(Math.round(cx + hw), my + j, ST[3]); }
  for (let x = cx - 12; x < cx + 12; x++) { img.px(x, my + 17, ST[6]); img.px(x, my + 18, ST[3]); }
  for (let x = cx - 8; x < cx + 8; x++) { img.px(x, my + 14, FL[4]); img.px(x, my + 15, FL[3]); }
  // flue: an iron pipe up the alcove back and a soot streak
  for (let y = 4; y < dTop; y++) { img.px(cx, y, I[2]); img.px(cx + 1, y, I[4]); img.px(cx + 2, y, I[3]); img.px(cx - 1, y, I[1]); }
  for (let x = cx - 3; x < cx + 5; x++) { img.px(x, dTop - 2, I[5]); img.px(x, dTop - 1, I[3]); }
  // a baker's peel leaning at the right: a long pole, a flat board at the foot
  for (let k = 0; k < 66; k++) { img.px(cx + 38 - Math.round(k * 0.07), F - 30 - k + 0, WD[(k % 5 < 3) ? 4 : 5]); img.px(cx + 39 - Math.round(k * 0.07), F - 30 - k, WD[2]); }
  for (let j = 0; j < 14; j++) for (let x = cx + 32; x < cx + 46; x++) img.px(x, F - 30 + j, WD[j < 2 ? 5 : x > cx + 42 ? 4 : 3]);
  // a shelf with loaves to the left, a wood stack under it
  for (let x = cx - 52 + 6; x < cx - 30; x++) { img.px(x, F - 60, WD[5]); img.px(x, F - 59, WD[3]); img.px(x, F - 58, WD[1]); }
  for (const x of [cx - 50, cx - 42, cx - 34]) for (let j = 0; j < 5; j++) for (let i = 0; i < 6 - (j === 0 ? 2 : 0); i++) img.px(x + i + (j === 0 ? 1 : 0), F - 66 + j, WD[j < 2 ? 5 : j < 4 ? 4 : 3]);
  for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) for (let i = 0; i < 20; i++) img.px(cx - 46 + i + (k % 2) * 3, F - 4 - k * 4 - j + 3, WD[j === 0 ? 5 : j === 3 ? 1 : 3] );
  for (let x = 3; x < W - 3; x++) { img.px(x, F - 1, ST[2]); }
  return { img: done(img), flames: [[cx - 4, my + 12], [cx + 4, my + 13]] }; }

function lionFountain() { const W = 112, H = 106, img = new Img(W, H), F = H, cx = 56;
  // a backing wall of ashlar with a moulded coping, a lion's head mask spouting into a stone trough
  const wy = 20;
  blocks(img, 6, wy, W - 12, F - wy - 4, { ch: 10, b: 4, seed: 71, lichen: 4 });
  for (let x = 2; x < W - 2; x++) { img.px(x, wy - 8, ST[7]); img.px(x, wy - 7, ST[6]); img.px(x, wy - 6, ST[5]); img.px(x, wy - 5, ST[4]); img.px(x, wy - 4, ST[3]); } for (let x = 4; x < W - 4; x++) { for (let j = 0; j < 4; j++) img.px(x, wy - 3 + j, ST[j === 0 ? 5 : j === 3 ? 1 : 3]); }
  for (let y = wy; y < F - 4; y++) { for (let i = 0; i < 3; i++) { img.px(6 + i, y, ST[Math.floor(y / 10) % 2 ? 3 : 2]); img.px(W - 7 - i, y, ST[Math.floor(y / 10) % 2 ? 6 : 5]); } }
  // the bell finials on the coping corners
  for (const x of [8, W - 14]) { bell(img, x + 3, 0, 8, 12, ST, 5); }
  // the lion: a mane of radiating locks, a broad face, brows, deep eyes, a blunt nose, open mouth; lit upper right
  const ly = 38, lr = 17;
  for (let y = ly - lr - 2; y <= ly + lr + 2; y++) for (let x = cx - lr - 2; x <= cx + lr + 2; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - ly, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx); const lock = 1 + 0.18 * Math.sin(a * 11); if (d > lr * lock) continue; const lit = (dx - dy) > 0; const ring = d > 10.5; img.px(x, y, ring ? ST[(Math.sin(a * 11) > 0.2 ? 5 : 3) + (lit ? 1 : -1) + (d > lr - 2 ? -1 : 0)] : ST[(lit ? 6 : 4) - (d > 9 ? 1 : 0)]); }
  for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) { img.px(cx + s * (2 + i), ly - 5, ST[s > 0 ? 7 : 3]); img.px(cx + s * (2 + i), ly - 4, ST[2]); } for (let i = 0; i < 4; i++) { img.px(cx + s * (4 + i), ly - 2 + 0, DP[0]); img.px(cx + s * (4 + i), ly - 1, DP[1]); } }
  for (let y = ly - 3; y < ly + 3; y++) { img.px(cx - 1, y, ST[2]); img.px(cx, y, ST[7]); img.px(cx + 1, y, ST[6]); } for (let x = cx - 3; x < cx + 4; x++) { img.px(x, ly + 3, ST[2]); }
  for (let j = 0; j < 6; j++) for (let x = cx - 5 + (j > 3 ? 1 : 0); x < cx + 5 - (j > 3 ? 1 : 0); x++) img.px(x, ly + 5 + j, DP[j < 1 ? 0 : 1]);
  for (let x = cx - 6; x < cx + 6; x++) { img.px(x, ly + 4, ST[7]); }
  // the water thread from the mouth to the trough, with a splash ring
  const wl = F - 24;
  for (let y = ly + 9; y < wl; y++) { img.px(cx - 1, y, E.ice[(y >> 2) % 2 ? 3 : 4]); img.px(cx, y, E.ice[5]); } for (let y = ly + 9; y < wl; y += 9) { img.px(cx - 1, y, 0); img.px(cx, y, 0); img.px(cx - 1, y + 1, 0); img.px(cx, y + 1, 0); }
  // the trough: stone ends with a dipped front so the water shows
  const tx0 = 8, tx1 = W - 8, tt = F - 32;
  for (let j = 0; j < 32; j++) for (let x = tx0; x < tx1; x++) { const end = x < tx0 + 10 || x >= tx1 - 10, dip = !end && j < 12; if (dip) continue; let t = 4 + (j < 2 ? 2 : 0) + (x >= tx1 - 3 ? 1 : x < tx0 + 2 ? -1 : 0) - (j > 29 ? 1 : 0) + (hash(x >> 4, j >> 3, 9) > 0.85 ? 1 : 0); if (!end && j === 12) t += 2; img.px(x, tt + j, idx(ST, t)); }
  for (let x = tx0 + 10; x < tx1 - 10; x++) { const rowc = (y, c) => img.px(x, y, c); const w0 = tt + 4; for (let y = w0; y < tt + 12; y++) { const v = y - w0; rowc(y, v === 0 ? E.ice[3] : v < 3 ? ((x >> 3) % 2 ? E.ice[2] : E.ice[1]) : E.water[v < 5 ? 3 : 2]); } }
  for (let x = tx0 + 12; x < tx1 - 12; x += 12) for (let k = 0; k < 4; k++) img.px(x + k, tt + 5, E.ice[4]);
  for (let x = cx - 5; x < cx + 5; x++) { img.px(x, tt + 4, E.ice[5]); }
  for (let x = tx0 - 2; x < tx1 + 2; x++) { if (x < tx0 + 10 || x >= tx1 - 10) { img.px(x, tt - 1, ST[7]); img.px(x, tt, ST[6]); } }
  for (let x = tx0 + 10; x < tx1 - 10; x++) img.px(x, tt + 12, ST[6]);
  for (let x = 4; x < W - 4; x++) { img.px(x, F - 4, ST[5]); img.px(x, F - 3, ST[3]); img.px(x, F - 2, ST[2]); img.px(x, F - 1, ST[1]); }
  return done(img); }

export const ITEMS = [
  { k: 'thatch_cottage', title: 'Fieldstone cottage under a shaggy thatch roof with an eyebrow window, oak door frame and a shuttered lit window', at: 'floor', paint: thatchCottage },
  { k: 'market_cart', title: 'Laden market cart: striped canvas canopy on bows, a plank bed at 30, spoked wheel, shafts, a lit lantern, cabbages on the tailboard', at: 'floor', paint: marketCart },
  { k: 'bread_oven', title: 'Baker\'s bread oven: brick beehive dome on a stone bench in an arched alcove, glowing mouth, peel, loaves and logs', at: 'floor', paint: breadOven },
  { k: 'lion_fountain', title: 'Wall fountain: ashlar back with moulded coping and bell finials, a lion mask spouting into a dipped stone trough', at: 'floor', paint: lionFountain },
];

// Bellmourn large A: the Tolling Bell inn front, the smithy forge house, the cathedral porch, the town well.
//  bell_inn_front 224x224 | forge_house 214x196 | cathedral_porch 160x214 | town_well 104x112
import { Img, idx, hash, cylTone, E, PL, ST, DP, WD, BK, I, FL, GR, LF, EA, CP, WX, BZ, MB, GL, GO, done, slab, rod, bell, lantern, curl, boards, barrel, plaster, post, rail, strut, framed, roofFill, ridgeCap, eaveShade, gableMask, barge, litWindow, doorway, step, chimney, blocks, corbel, bellBoard, ell, cartWheel, chainV, ball, band } from './_large_kit.mjs';

function innFront() { const W = 224, H = 224, img = new Img(W, H), F = H;
  const gx0 = 36, gx1 = 204, ux0 = 28, ux1 = 212, gTop = 134, eave = 48, cx = 120, rise = 36, halfW = 100;
  // the gable and the slate lip along its rakes
  roofFill(img, 0, 0, W, eave + 4, 'slate', (X, Y) => gableMask(cx, eave + 4, halfW + 4, rise + 8)(X, Y + 6) && !(gableMask(cx, eave + 4, halfW + 4, rise + 8)(X, Y)), 3);
  for (let y = 0; y < eave + 4; y++) for (let x = 0; x < W; x++) { const inside = gableMask(cx, eave + 2, halfW, rise)(x, y); if (inside) img.px(x, y, idx(PL, 6)); }
  // gable plaster with timber: tie beam, collar, king post, two struts, and a carved bell
  const gm = gableMask(cx, eave + 2, halfW, rise);
  for (let y = 0; y < eave + 4; y++) for (let x = 0; x < W; x++) if (gm(x, y)) { const j = y, n = hash(x >> 3, y >> 2, 5); img.px(x, y, idx(PL, 6)); }
  post(img, cx - 2, 12, 5, 36, 3); rail(img, ux0 + 4, eave - 3, ux1 - ux0 - 8, 5, 3); rail(img, cx - 38, 30, 77, 4, 3);
  strut(img, cx - 2, 33, cx - 38, 31, 3, 3); strut(img, cx - 40, 47, cx - 20, 32, 3, 3); strut(img, cx + 40, 47, cx + 20, 32, 3, 3);
  bell(img, cx + 12, 33, 10, 12, BZ, 4); bell(img, cx - 14, 33, 10, 12, BZ, 4);
  barge(img, cx, eave + 2, halfW, rise, 4, 4);
  ridgeCap(img, cx - 3, 8, 6, ST, 5);
  // the upper storey: jettied over the ground storey, plaster in oak, three windows
  plaster(img, ux0, eave + 3, ux1 - ux0, 128 - eave - 3, { seed: 3, b: 6, noEdge: true });
  for (const px of [ux0, 80, 160, ux1 - 5]) post(img, px, eave, 5, 128 - eave, 3);
  rail(img, ux0, eave, ux1 - ux0, 5, 3); rail(img, ux0, 104, ux1 - ux0, 4, 3);
  strut(img, ux0 + 5, 126, 46, 107, 3, 3); strut(img, 80 + 5, 126, 69, 107, 3, 3); strut(img, 160, 126, 171, 107, 3, 3); strut(img, ux1 - 5, 126, 199, 107, 3, 3);
  strut(img, ux0 + 5, eave + 5, 36, 62, 3, 3); strut(img, 80, eave + 5, 72, 62, 3, 3); strut(img, 85, eave + 5, 94, 62, 3, 3); strut(img, 160, eave + 5, 150, 62, 3, 3); strut(img, 165, eave + 5, 176, 62, 3, 3); strut(img, ux1 - 5, eave + 5, 204, 62, 3, 3);
  litWindow(img, 42, 62, 26, 38, { cols: 2, rows: 3, lit: true, lintel: true, curtain: true }); litWindow(img, 107, 62, 26, 38, { cols: 2, rows: 3, lit: true, lintel: true }); litWindow(img, 172, 62, 26, 38, { cols: 2, rows: 3, lit: false, lintel: true });
  // the jetty beam and its corbels
  rail(img, ux0 - 2, 128, ux1 - ux0 + 4, 6, 3); for (let x = ux0 - 2; x < ux1 + 2; x++) { img.px(x, 134, DP[1]); img.px(x, 135, DP[2]); }
  for (const x of [ux0 + 2, 78, 118, 160, ux1 - 12]) corbel(img, x, 135, 9, 8);
  // the ground storey
  plaster(img, gx0, 135, gx1 - gx0, F - 135, { seed: 8, b: 6, noEdge: true });
  for (const px of [gx0, gx1 - 5]) post(img, px, 135, 5, F - 135, 3);
  rail(img, gx0, 137, gx1 - gx0, 4, 3); for (let x = gx0; x < gx1; x++) { img.px(x, F - 8, WD[4]); img.px(x, F - 7, WD[2]); }
  // the plinth: a tarred band at the foot
  for (let x = gx0 + 5; x < gx1 - 5; x++) for (let y = F - 6; y < F; y++) img.px(x, y, y === F - 6 ? ST[4] : ST[y > F - 3 ? 1 : 2]);
  litWindow(img, 45, 152, 30, 34, { cols: 3, rows: 3, lit: true, lintel: true, curtain: true }); litWindow(img, 165, 152, 30, 34, { cols: 3, rows: 3, lit: true, lintel: true });
  // double doorway, frame only; a lit sliver inside, a worn step in front, a pent hood on brackets
  const dw = 80, dx = 80, door = doorway(img, dx, F - 80, dw, 80, { jt: 6, lt: 8, warm: false });
  for (let x = dx + 6; x < dx + dw - 6; x++) { img.px(x, F - 72, DP[0]); } step(img, dx - 4, F - 4, dw + 8, 4);
  roofFill(img, dx - 14, 118, dw + 28, 11, 'clay', null, 6); ridgeCap(img, dx - 14, 117, dw + 28, EA, 4); eaveShade(img, dx - 14, 129, dw + 28);
  for (const x of [dx - 8, dx + dw - 2]) { strut(img, x + 2, F - 72, x + 7, 132, 3, 3); }
  const f1 = lantern(img, dx + 4, 132, 9, 15), f2 = lantern(img, dx + dw - 14, 132, 9, 15);
  for (const x of [dx + 8, dx + dw - 10]) { img.px(x, 129, I[4]); img.px(x, 130, I[3]); img.px(x, 131, I[3]); }
  // the bell sign: a gallows arm from the jetty corner, two chains, a board
  for (let x = 0; x < 30; x++) { img.px(x, 96, I[5]); img.px(x, 97, I[3]); } for (let k = 0; k < 9; k++) { img.px(24 - Math.round(k * 1.2), 98 + k, I[3]); img.px(25 - Math.round(k * 1.2), 98 + k, I[4]); } curl(img, 0, 93);
  for (const x of [4, 22]) for (let y = 98; y < 108; y++) img.px(x, y, y % 3 === 0 ? I[4] : I[2]);
  bellBoard(img, 1, 108, 26, 22, {});
  // one chimney at the right end of the gable
  chimney(img, 194, 6, 16, 44, 4);
  return { img: done(img), flames: [[f1[0], f1[1]], [f2[0], f2[1]]] }; }

function forgeHouse() { const W = 214, H = 196, img = new Img(W, H), F = H;
  // a stone-and-timber smithy: an open front forge bay under a hood, a stack, a lean-to for the anvil, a dark workshop door
  const x0 = 6, x1 = 208, roofY = 70;
  // the roof: a clay-tile band over the whole front with a broad eave, a ridge cap
  roofFill(img, x0 - 4, roofY - 38, x1 - x0 + 8, 38, 'clay', null, 11); ridgeCap(img, x0 - 4, roofY - 40, x1 - x0 + 8, EA, 4); eaveShade(img, x0 - 4, roofY, x1 - x0 + 8);
  for (let x = x0 - 4; x < x1 + 4; x += 18) { img.px(x, roofY - 20, EA[1]); }
  // the stack, tall, at the left, soot-stained
  chimney(img, 22, 0, 24, 66, 9);
  for (let y = 10; y < 40; y++) for (let x = 22; x < 46; x++) if (img.a(x, y) && (x + y) % 9 < 2) img.px(x, y, ST[2]);
  // a stone base with a timbered wall above it
  blocks(img, x0, roofY + 4, x1 - x0, F - roofY - 4, { ch: 10, b: 4, seed: 12, lichen: 4 });
  // the wall above the bay: plaster in oak, soot-dark
  framed(img, x0, roofY + 4, x1 - x0, 30, { seed: 6, b: 4, posts: [0, 60, 120, 164, x1 - x0 - 4], rails: [0, 26], braces: [] });
  // the open forge bay: a wide arch-less opening 96 px wide, a lintel beam, the hood inside, hearth, bellows
  const bx0 = 60, bw = 112, bt = roofY + 38;
  for (let y = bt; y < F - 8; y++) for (let x = bx0; x < bx0 + bw; x++) img.px(x, y, DP[y < bt + 20 ? 1 : 0]);
  rail(img, bx0 - 6, bt - 6, bw + 12, 10, 3); for (const x of [bx0 - 8, bx0 + bw - 2]) post(img, x, bt - 6, 10, F - bt + 6, 3);
  for (const x of [bx0 - 6, bx0 + bw]) for (let y = bt + 4; y < F - 8; y += 12) { img.px(x + 3, y, I[5]); img.px(x + 4, y + 1, I[1]); }
  // the back wall: sooted brick with a stone hearth and a hooded stack
  blocks(img, bx0 + 2, bt + 4, bw - 4, F - 8 - bt - 4, { ch: 8, b: 2, seed: 3, R: E.hall });
  for (let y = bt + 4; y < F - 8; y++) for (let x = bx0 + 2; x < bx0 + bw - 2; x++) if (img.a(x, y) && (x * 3 + y) % 11 < 2) img.px(x, y, DP[1]);
  // the hood: a copper-sooted funnel over the hearth, the hearth itself and its glow
  const hx = bx0 + 54;
  for (let j = 0; j < 22; j++) { const hw = 22 - j * 0.45; for (let x = Math.round(hx - hw); x < Math.round(hx + hw); x++) img.px(x, bt + 6 + j, I[j < 2 ? 3 : (x > hx + hw * 0.4 ? 3 : 2)]); }
  for (let y = bt + 4; y < bt + 8; y++) img.px(hx - 25, y, I[1]);
  for (let x = hx - 23; x < hx + 23; x++) { img.px(x, bt + 28, I[4]); img.px(x, bt + 29, I[1]); }
  for (let y = bt - 2; y < bt + 8; y++) for (let x = hx - 5; x < hx + 5; x++) img.px(x, y, I[x > hx ? 3 : 2]);
  // hearth: a stone forge table 30 high with a bed of coals (its flames are the game's)
  const ht = F - 38;
  slab(img, hx - 28, ht, 56, 30, ST, 4); for (let x = hx - 28; x < hx + 28; x++) { img.px(x, ht, ST[6]); img.px(x, ht + 1, ST[5]); }
  for (let x = hx - 20; x < hx + 20; x++) { const d = Math.abs(x - hx); img.px(x, ht - 1, FL[d < 8 ? 2 : 1]); img.px(x, ht - 2, FL[d < 5 ? 3 : d < 12 ? 2 : 1]); img.px(x, ht - 3, d < 10 ? FL[d < 4 ? 4 : 2] : FL[0]); }
  for (let x = hx - 12; x < hx + 12; x++) { img.px(x, ht - 4, d2(x, hx)); }
  for (let y = ht + 4; y < ht + 26; y += 6) for (let x = hx - 26; x < hx + 26; x++) if ((x + y) % 11 === 0) img.px(x, y, ST[2]);
  // bellows: leather bag on a wooden frame to the left of the hearth, with a lever
  const bX = bx0 + 8;
  for (let j = 0; j < 22; j++) { const hw = 4 + j * 0.5; for (let x = Math.round(bX + 14 - hw); x < Math.round(bX + 14 + hw); x++) img.px(x, F - 40 + j - 4, idx(EA, 3 + (j % 7 === 6 ? -1 : 0) + (x > bX + 14 ? 1 : 0))); }
  for (let y = F - 44; y < F - 8; y++) { img.px(bX + 2, y, WD[3]); img.px(bX + 3, y, WD[5]); } for (let k = 0; k < 20; k++) { img.px(bX + 4 + k, F - 24 - Math.round(k * 0.35), WD[4]); img.px(bX + 4 + k, F - 23 - Math.round(k * 0.35), WD[2]); }
  rod(img, bX + 8, F - 46, bX + 20, F - 62, WD, 3, 3);
  // the anvil on its stump, a quench trough, and tools on the back rail
  const ax = bx0 + bw - 34;
  for (let j = 0; j < 22; j++) for (let x = ax; x < ax + 16; x++) img.px(x, F - 30 + j, BK[3 + (x > ax + 10 ? 1 : x < ax + 3 ? -1 : 0) - (j > 19 ? 1 : 0)]);
  for (let x = ax - 4; x < ax + 22; x++) { img.px(x, F - 36, I[5]); img.px(x, F - 35, I[4]); img.px(x, F - 34, I[3]); } for (let x = ax + 22; x < ax + 28; x++) { img.px(x, F - 36, I[5]); img.px(x, F - 35, I[3]); }
  for (let x = ax; x < ax + 16; x++) { img.px(x, F - 33, I[2]); img.px(x, F - 32, I[1]); } for (let x = ax + 3; x < ax + 13; x++) img.px(x, F - 31, I[2]);
  for (let x = bx0 + 4; x < bx0 + bw - 4; x++) { img.px(x, bt + 14, WD[4]); img.px(x, bt + 15, WD[2]); }
  for (const [x, len] of [[bx0 + 12, 12], [bx0 + 20, 10], [bx0 + 26, 14], [bx0 + 90, 11], [bx0 + 96, 14]]) { for (let y = bt + 16; y < bt + 16 + len; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[5]); } for (let i = 0; i < 4; i++) img.px(x - 1 + i, bt + 16 + len, I[4]); }
  // the sooted lean-to wall left and right: a small lit window and a plank door in stone
  litWindow(img, 18, F - 76, 22, 28, { cols: 2, rows: 2, lit: true, lintel: true, sill: true, curtain: false });
  litWindow(img, 186, F - 76, 18, 26, { cols: 2, rows: 2, lit: false, lintel: true });
  // a worn plank sill and an iron tyre-bending ring set in the street flags
  for (let x = bx0 - 8; x < bx0 + bw + 8; x++) { img.px(x, F - 8, ST[5]); img.px(x, F - 7, ST[3]); img.px(x, F - 6, ST[2]); }
  // eave ironwork: a bell for the hours on a bracket at the right gable end
  for (let x = 190; x < 210; x++) { img.px(x, roofY + 8, I[5]); img.px(x, roofY + 9, I[3]); } bell(img, 200, roofY + 12, 8, 9, BZ, 4);
  return { img: done(img), flames: [[hx, ht - 4], [hx - 8, ht - 5], [hx + 8, ht - 5]] }; }
function d2(x, hx) { const d = Math.abs(x - hx); return FL[d < 4 ? 4 : d < 8 ? 3 : 2]; }

function cathedralPorch() { const W = 160, H = 214, img = new Img(W, H), F = H;
  // a pointed porch gable in carved sandstone: coursed ashlar, an arched doorway with orders of mouldings, saint niches, a rose, steps
  const cx = 80;
  blocks(img, 0, 60, W, F - 60, { ch: 8, b: 5, seed: 21, R: E.stone, lichen: 3 });
  // the gable above, with a blind quatrefoil and a bell in its peak
  const gm = gableMask(cx, 60, 80, 56);
  for (let y = 0; y < 60; y++) for (let x = 0; x < W; x++) if (gm(x, y)) { const c = Math.floor((y - 4) / 8), jy = (y - 4 + 80) % 8, jx = (x + (c % 2) * 6) % 14; let t = 4 + (jy === 7 ? -2 : jy === 0 ? 1 : 0) + (jx === 0 ? -1 : 0) + (hash(c, x >> 3, 4) > 0.8 ? 1 : 0); img.px(x, y, idx(ST, t)); }
  for (let s = -1; s <= 1; s += 2) for (let k = 0; k < 80; k++) { const X = Math.round(cx + s * k), top = Math.round(60 - 56 * (1 - k / 80)); for (let j = 0; j < 4; j++) img.px(X, top + j - 1, idx(ST, j === 0 ? 7 : j === 3 ? 2 : 5 + (s > 0 ? 0 : -1))); }
  // crockets along the rakes: small stone hooks every 12 px
  for (let s = -1; s <= 1; s += 2) for (let k = 8; k < 76; k += 12) { const X = Math.round(cx + s * k), top = Math.round(60 - 56 * (1 - k / 80)); for (let j = 0; j < 4; j++) { img.px(X + s * 0, top - 2 - j + 0, ST[j < 1 ? 5 : 6]); } img.px(X - s, top - 5, ST[6]); }
  // finial: a stone cross on the apex
  for (let y = 0; y < 9; y++) { img.px(cx, y, ST[6]); img.px(cx + 1, y, ST[3]); } for (let x = cx - 3; x < cx + 5; x++) { img.px(x, 3, ST[6]); img.px(x, 4, ST[3]); }
  // the rose window: a ring of tracery with a dark glass, over the doorway
  const rx = cx, ry = 38, rr = 14;
  for (let y = ry - rr - 2; y <= ry + rr + 2; y++) for (let x = rx - rr - 2; x <= rx + rr + 2; x++) { const d = Math.hypot(x + 0.5 - rx, y + 0.5 - ry); if (d > rr + 2) continue; const lit = ((x - rx) - (y - ry)) > 0;
    if (d > rr) img.px(x, y, ST[lit ? 6 : 2]); else if (d > rr - 2) img.px(x, y, ST[lit ? 5 : 3]); else { const a = Math.atan2(y + 0.5 - ry, x + 0.5 - rx), sp = Math.abs(Math.sin(a * 4)) < 0.13 || d < 3; img.px(x, y, sp ? ST[lit ? 5 : 3] : GL[(d > rr * 0.55 ? 1 : 2) + (lit ? 1 : 0)]); } }
  for (let a = 0; a < 8; a++) { const an = a * Math.PI / 4 + 0.39; for (let r = 3; r < rr - 2; r++) img.px(Math.round(rx + Math.cos(an) * r - 0.5), Math.round(ry + Math.sin(an) * r - 0.5), ST[Math.cos(an) - Math.sin(an) > 0 ? 5 : 3]); }
  // the great doorway: a pointed arch in four orders, plain opening 44 wide, 72 high, frame only
  const dw = 44, dx = cx - dw / 2, spring = F - 72;
  const inside = (X, Y, r) => Y >= spring ? Math.abs(X + 0.5 - cx) < r : (Math.hypot(X + 0.5 - (cx - 22 * (X + 0.5 > cx ? -1 : 1) * 0), Y + 0.5 - spring) < r);
  const pointed = (X, Y, r) => { if (Y >= spring) return Math.abs(X + 0.5 - cx) < r; const c = X + 0.5 < cx ? cx + (r - 22) * 0 + (22 - 22) : cx; const dx0 = X + 0.5 < cx ? (cx + 8) : (cx - 8); return Math.hypot(X + 0.5 - dx0, Y + 0.5 - spring) < r + 8; };
  for (let k = 0; k < 4; k++) { const r = 22 + k * 7 + 4; for (let Y = 66; Y < F; Y++) for (let X = 0; X < W; X++) { if (!pointed(X, Y, r) || (k > 0 && pointed(X, Y, r - 7))) continue; const lit = X > cx; const ring = k % 2; img.px(X, Y, ST[(ring ? 3 : 5) + (lit ? 1 : -1) - (Y > spring && (X < cx - r + 2 || X > cx + r - 3) ? 0 : 0)]); } }
  for (let Y = 66; Y < F; Y++) for (let X = 0; X < W; X++) if (pointed(X, Y, 22 + 3 * 7 + 4) && !pointed(X, Y, 22 + 3 * 7 + 4 - 1)) img.px(X, Y, ST[2]);
  for (let Y = 60; Y < F; Y++) for (let X = 0; X < W; X++) if (pointed(X, Y, 22)) img.px(X, Y, DP[Y < spring - 12 ? 1 : 0]);
  for (let Y = spring - 40; Y < F; Y++) for (let X = 0; X < W; X++) if (pointed(X, Y, 22) && !pointed(X + 1, Y, 22) || (pointed(X, Y, 22) && !pointed(X - 1, Y, 22))) img.px(X, Y, ST[1]);
  for (let x = cx - 22; x < cx + 22; x++) img.px(x, F - 1, WD[1]);
  // jamb shafts: slim columns with caps and bases either side
  for (const sx of [dx - 8, dx + dw + 4]) { for (let y = spring - 2; y < F - 8; y++) for (let i = 0; i < 4; i++) img.px(sx + i, y, ST[(i === 3 ? 6 : i === 0 ? 3 : 5)]); for (let i = -1; i < 5; i++) { img.px(sx + i, spring - 4, ST[6]); img.px(sx + i, spring - 3, ST[3]); img.px(sx + i, F - 8, ST[5]); img.px(sx + i, F - 9, ST[6]); } }
  // saint niches: two flanking each side at head height up, each with a small stone figure in a cowl
  for (const nx of [18, 134]) { for (let j = 0; j < 44; j++) { const hw = j < 8 ? 3 + Math.sqrt(Math.max(0, 1 - ((8 - j) / 8) ** 2)) * 5 : 8; for (let x = Math.round(nx + 8 - hw); x < Math.round(nx + 8 + hw); x++) img.px(x, F - 112 + j, DP[j < 14 ? 2 : 1]); }
    for (let j = 0; j < 44; j++) { const hw = j < 8 ? 3 + Math.sqrt(Math.max(0, 1 - ((8 - j) / 8) ** 2)) * 5 : 8; img.px(Math.round(nx + 8 - hw) - 1, F - 112 + j, ST[2]); img.px(Math.round(nx + 8 + hw), F - 112 + j, ST[6]); }
    // the figure: robed, hands together, hood
    for (let j = 0; j < 34; j++) { const hw = j < 7 ? 2.6 : 3 + (j - 7) * 0.1; for (let x = Math.round(nx + 8 - hw); x < Math.round(nx + 8 + hw); x++) img.px(x, F - 106 + j, ST[(j < 7 ? 5 : 4) + (x > nx + 8 ? 1 : x < nx + 6 ? -1 : 0)]); }
    img.px(nx + 7, F - 103, DP[1]); img.px(nx + 9, F - 103, DP[1]); for (let x = nx + 6; x < nx + 11; x++) img.px(x, F - 92, ST[7]); for (let x = nx + 2; x < nx + 15; x++) { img.px(x, F - 72, ST[5]); img.px(x, F - 71, ST[3]); img.px(x, F - 70, ST[2]); } }
  // plinth band and steps: two low steps in front, decor 4 high
  for (let x = 0; x < W; x++) { img.px(x, F - 10, ST[7]); img.px(x, F - 9, ST[5]); img.px(x, F - 8, ST[2]); }
  step(img, 22, F - 4, 116, 4); for (let x = 22; x < 138; x++) img.px(x, F - 5, ST[3]);
  // two lanterns on iron brackets either side, lit
  const f1 = lantern(img, 36, F - 100, 9, 15), f2 = lantern(img, 124, F - 100, 9, 15);
  for (const x of [36, 124]) { for (let y = F - 86; y < F - 78; y++) img.px(x + 4, y, I[3]); img.px(x + 3, F - 78, I[5]); }
  return { img: done(img), flames: [f1, f2] }; }

function townWell() { const W = 104, H = 112, img = new Img(W, H), F = H;
  // a round-sided stone kerb 30 high drawn side-on, two oak posts to the roof beam, a windlass with crank and a rope and bucket, a shingled roof
  const kx0 = 10, kx1 = 94, kt = F - 30;
  blocks(img, kx0, kt, kx1 - kx0, 30, { ch: 10, b: 4, seed: 31, lichen: 3 });
  for (let x = kx0 - 3; x < kx1 + 3; x++) { img.px(x, kt - 3, ST[7]); img.px(x, kt - 2, ST[6]); img.px(x, kt - 1, ST[5]); img.px(x, kt, ST[2]); img.px(x, kt + 1, ST[3]); }
  for (let y = kt - 3; y < kt; y++) { img.px(kx0 - 3, y, ST[3]); img.px(kx1 + 2, y, ST[6]); }
  // the posts, leaning on nothing: set into the kerb
  for (const px of [kx0 + 4, kx1 - 10]) post(img, px, 22, 7, kt - 22 - 2, 3);
  for (const [px, s] of [[kx0 + 4, 1], [kx1 - 10, -1]]) strut(img, px + (s > 0 ? 7 : 0), 52, px + (s > 0 ? 17 : -10), 30, 3, 3);
  // the roof beam and a shingled pitched roof seen from the gable end
  rail(img, kx0 - 4, 20, kx1 - kx0 + 8, 6, 3);
  const cx = W / 2, gm = gableMask(cx, 22, 54, 24);
  for (let y = 0; y < 24; y++) for (let x = 0; x < W; x++) if (gm(x, y)) { const c = Math.floor(y / 4), jx = (x + (c % 2) * 4) % 8; img.px(x, y, idx(WD, 3 + (y % 4 === 3 ? -1 : y % 4 === 0 ? 1 : 0) + (jx === 0 ? -1 : 0) + (hash(c, x >> 3, 2) > 0.75 ? 1 : 0))); }
  barge(img, cx, 23, 54, 24, 3, 4); for (let x = cx - 56; x < cx + 56; x++) { img.px(x, 25, WD[2]); }
  // the windlass: a barrel on an axle between the posts, a crank handle, a rope in turns and a bucket on its end
  for (let j = 0; j < 10; j++) for (let x = kx0 + 11; x < kx1 - 10; x++) { img.px(x, 36 + j, idx(WD, 3 + (j < 2 ? 2 : j < 5 ? 1 : j > 8 ? -1 : 0) + ((x + 3) % 5 === 0 ? -1 : 0))); }
  for (let x = kx0 + 22; x < kx1 - 24; x += 3) for (let j = 0; j < 10; j++) img.px(x, 36 + j, EA[(j < 3 ? 4 : 3) + 0]);
  for (let x = kx0 + 4; x < kx0 + 14; x++) { img.px(x, 40, I[5]); img.px(x, 41, I[3]); } for (let x = kx1 - 14; x < kx1 - 3; x++) { img.px(x, 40, I[5]); img.px(x, 41, I[3]); }
  for (let y = 41; y < 52; y++) { img.px(kx1 - 3, y, WD[4]); img.px(kx1 - 2, y, WD[5]); } for (let x = kx1 - 4; x < kx1 + 4; x++) { img.px(x, 52, WD[4]); img.px(x, 53, WD[2]); }
  const rx = 40; for (let y = 46; y < kt + 4; y++) { img.px(rx, y, EA[(y >> 1) % 2 ? 4 : 3]); img.px(rx + 1, y, EA[2]); }
  // the bucket hangs low, just over the dark water
  for (let j = 0; j < 12; j++) { const hw = 7 - j * 0.1, x0b = Math.round(rx + 0.5 - hw), x1b = Math.round(rx + 0.5 + hw); for (let x = x0b; x < x1b; x++) { const u = (x - x0b + 0.5) / (x1b - x0b); let t = 3 + cylTone(u); if ((x - x0b) % 4 === 0 && x > x0b) t -= 1; if (j === 0) t += 1; img.px(x, kt - 14 + j, idx(WD, t)); } }
  for (const hy of [kt - 11, kt - 5]) for (let x = rx - 6; x < rx + 8; x++) { if (img.a(x, hy)) { img.px(x, hy, I[x > rx + 2 ? 5 : 3]); img.px(x, hy + 1, I[2]); } }
  for (let k = 0; k <= 12; k++) { img.px(rx - 6 + k, kt - 18 - Math.round(Math.sin(k / 12 * Math.PI) * 4), I[k > 6 ? 4 : 3]); }
  // the mouth of the well: a dark slot above the kerb face, water light low
  for (let x = kx0 + 20; x < kx1 - 20; x++) { img.px(x, kt - 1, DP[1]); }
  // a tin dipper hooked on the kerb
  for (let x = 74; x < 78; x++) { img.px(x, kt + 8, I[5]); } for (let y = kt + 8; y < kt + 14; y++) img.px(78, y, I[4]);
  for (let i = 0; i < 6; i++) { img.px(70 + i, kt + 14, I[3]); }
  return done(img); }

export const ITEMS = [
  { k: 'bell_inn_front', title: 'The Tolling Bell inn: jettied two storeys, double doorway under a pent hood, lit windows, a bell sign on its gallows, bell gable', at: 'floor', paint: innFront },
  { k: 'forge_house', title: 'Homunculus\'s smithy: open forge bay with hood, bellows, hearth, anvil and tools, stack and tiled eave', at: 'floor', paint: forgeHouse },
  { k: 'cathedral_porch', title: 'Cathedral west porch: pointed doorway of four orders, rose window, saint niches, crocketed gable, lit lanterns', at: 'floor', paint: cathedralPorch },
  { k: 'town_well', title: 'Market well: stone kerb, oak posts, windlass with rope and bucket, shingled roof', at: 'floor', paint: townWell },
];

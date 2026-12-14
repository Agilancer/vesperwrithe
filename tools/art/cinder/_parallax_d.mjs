// Cinder parallax, part D (silhouettes 25..36, transparent above their shapes): the open casting shed, charred rafter ruins, the gutted tenement, the derrick-and-skip pit head,
// the chimney-pot crowd, the Pennyless rooftops, the tipping-rail trestle, the water tower and bucket hoist, the hoist-chain row, the fallen-stack stumps, the lattice crane
// gantry, the smoke-plume column row. Dark masses (value 1; 2 lighter detail, 3 darker detail) with a cold moon rim on top and right edges.
import * as P from './_parallax_kit.mjs';
const { W, silTx, hash, pn, Dp, Bk } = P;
const post = (S, x0, y0, x1, y1, v = 1) => S.rect(x0, y0, x1, y1, v);
// a brace: a run of 3 px segments between two points
const brace = (S, x0, y0, x1, y1, w = 3, v = 1) => S.seg(x0, y0, x1, y1, w, v);
// ragged brick top between x0 and x1 at height yt (a broken wall)
const wallTop = (S, x0, x1, yb, yt, sd, rag = 10) => { for (let x = x0; x < x1; x++) { const e = Math.min(x - x0, x1 - x - 1), r = Math.round(rag * pn(x, 16, sd) + (e < 5 ? 6 - e : 0)); S.rect(x, yt + r, x + 1, yb); } };

// 25: an open-sided casting shed: three bays on charred posts under a flat tar roof, a hoist beam run out over the yard with a chain and a hung crucible, clay crucibles on stands, a ladle post
export const castingShed = silTx(208, (S, T, H) => { const yb = H;
  for (const x of [20, 150, 280, 410]) { post(S, x, yb - 128, x + 9, yb); brace(S, x + 9, yb - 100, x + 34, yb - 126, 3); brace(S, x, yb - 100, x - 24, yb - 126, 3); }
  S.rect(0, yb - 136, 446, yb - 126); S.rect(-4, yb - 140, 450, yb - 136, 2); for (let x = 8; x < 440; x += 22) S.rect(x, yb - 130, x + 4, yb - 120, 3);
  post(S, 446, yb - 136, 454, yb - 100); S.rect(140, yb - 168, 280, yb - 160); post(S, 196, yb - 160, 204, yb - 136); S.ell(210, yb - 156, 9, 9, 2); S.rect(209, yb - 165, 212, yb - 147, 3); S.rect(258, yb - 160, 262, yb - 112, 2);
  S.rect(256, yb - 114, 264, yb - 98); S.poly([[250, yb - 98], [270, yb - 98], [266, yb - 80], [254, yb - 80]]);
  for (const x of [60, 100, 330, 372]) { S.rect(x - 8, yb - 24, x + 8, yb - 20, 2); post(S, x - 7, yb - 20, x - 4, yb); post(S, x + 4, yb - 20, x + 7, yb); S.poly([[x - 7, yb - 24], [x + 7, yb - 24], [x + 5, yb - 42], [x - 5, yb - 42]], 1); }
  post(S, 436, yb - 70, 439, yb); S.rect(430, yb - 72, 446, yb - 66); S.rect(0, yb - 6, W, yb, 1); });

// 26: charred rafter ruins in a skyline: the bare A-frames of burnt roofs, collar ties and purlins, broken wall stubs under them, a leaning chimney breast
export const rafterRuins = silTx(200, (S, T, H) => { const yb = H;
  const frame = (xc, hw, ap, base, sd) => { S.seg(xc - hw, base, xc, base - ap, 4); S.seg(xc + hw, base, xc, base - ap, 4); S.seg(xc - hw * 0.5, base - ap * 0.5, xc + hw * 0.5, base - ap * 0.5, 3); S.rect(xc - 2, base - ap, xc + 2, base - ap + 6); for (const q of [0.3, 0.7]) S.rect(xc - hw * (1 - q) - 2, base - ap * q - 1, xc + hw * (1 - q) + 2, base - ap * q + 2, 2); };
  wallTop(S, 6, 70, yb, yb - 70, 2, 14); frame(50, 40, 56, yb - 62, 1); frame(128, 28, 44, yb - 52, 2); wallTop(S, 98, 160, yb, yb - 58, 3, 12);
  wallTop(S, 200, 290, yb, yb - 92, 4, 18); frame(246, 50, 70, yb - 84, 3); S.rect(300, yb - 120, 322, yb); S.poly([[300, yb - 120], [322, yb - 120], [318, yb - 150], [304, yb - 150]]); S.rect(296, yb - 124, 326, yb - 120, 2);
  wallTop(S, 340, 420, yb, yb - 66, 5, 14); frame(372, 34, 46, yb - 58, 4); frame(430, 20, 30, yb - 52, 5); wallTop(S, 418, 470, yb, yb - 50, 6, 10); S.rect(0, yb - 8, W, yb, 1); });

// 27: a gutted tenement with the sky through it: two standing side walls and a back wall with window holes cut clean through, floor-joist stubs, a hanging stair, a chimney breast
export const guttedTenement = silTx(256, (S, T, H) => { const yb = H, x0 = 70, x1 = 330;
  S.rect(x0, yb - 232, x0 + 26, yb); S.rect(x1 - 20, yb - 214, x1, yb); wallTop(S, x0, x0 + 26, yb, yb - 232, 3, 8);
  for (const fy of [yb - 86, yb - 166]) { for (let x = x0 + 26; x < x0 + 70; x += 14) S.rect(x, fy, x + 6, fy + 8); for (let x = x1 - 66; x < x1 - 20; x += 14) S.rect(x, fy, x + 6, fy + 8); }
  S.rect(x0 + 26, yb - 90, x1 - 20, yb - 82, 2); S.rect(x0 + 120, yb - 40, x0 + 134, yb); S.rect(x0 + 26, yb - 90, x0 + 100, yb - 80);
  for (let i = 0; i < 9; i++) S.rect(x0 + 26 + i * 8, yb - 86 - i * 9, x0 + 38 + i * 8, yb - 82 - i * 9 + 2, 1); S.seg(x0 + 26, yb - 82, x0 + 98, yb - 160, 2, 2);
  S.rect(x0 + 160, yb - 210, x0 + 190, yb); S.poly([[x0 + 158, yb - 214], [x0 + 192, yb - 214], [x0 + 186, yb - 232], [x0 + 164, yb - 232]]); for (const [fx, fy] of [[x0 + 164, yb - 150], [x0 + 164, yb - 70]]) S.rect(fx, fy, fx + 22, fy + 22, 3);
  S.rect(x1 - 20, yb - 214, x1, yb - 208, 2); post(S, 360, yb - 60, 366, yb); S.rect(352, yb - 60, 374, yb - 54); S.rect(0, yb - 10, W, yb, 1); });

// 28: a derrick-and-skip pit head over a shaft mouth: an A-frame derrick 210 tall with a sheave wheel, cross-braces, the skip rails dropping to a brick collar, a skip on its rope, an engine shed
export const derrickSkip = silTx(256, (S, T, H) => { const yb = H, cx = 256;
  S.seg(cx - 54, yb - 30, cx - 6, yb - 206, 6); S.seg(cx + 54, yb - 30, cx + 6, yb - 206, 6); for (const [y, w] of [[yb - 70, 46], [yb - 110, 36], [yb - 150, 25]]) S.seg(cx - w, y, cx + w, y, 3, 2); S.seg(cx - 46, yb - 70, cx + 32, yb - 110, 2, 2); S.seg(cx + 46, yb - 70, cx - 32, yb - 110, 2, 2);
  S.ell(cx, yb - 212, 14, 14, 1); S.ell(cx, yb - 212, 8, 8, 3); S.rect(cx - 3, yb - 212, cx + 3, yb - 196, 2); S.rect(cx - 10, yb - 232, cx + 10, yb - 224); S.seg(cx, yb - 198, cx + 2, yb - 60, 2, 2); S.rect(cx - 12, yb - 62, cx + 14, yb - 36); S.rect(cx - 4, yb - 66, cx + 6, yb - 62, 2);
  S.rect(cx - 66, yb - 34, cx + 66, yb); S.rect(cx - 40, yb - 36, cx + 40, yb - 34, 2); S.rect(cx - 14, yb - 34, cx + 16, yb, 3);
  S.rect(20, yb - 70, 128, yb); S.poly([[14, yb - 70], [134, yb - 70], [124, yb - 90], [24, yb - 90]]); S.rect(108, yb - 130, 122, yb - 90); S.rect(104, yb - 134, 126, yb - 130, 2);
  S.seg(122, yb - 62, cx - 12, yb - 206, 2, 2); S.rect(380, yb - 50, 480, yb); S.poly([[374, yb - 50], [486, yb - 50], [476, yb - 64], [384, yb - 64]]); S.rect(0, yb - 8, W, yb, 1); });

// 29: the chimney-pot crowd: a long roof ridge under a thicket of pots and small stacks of every height, two ridge lines, a few leaning stove pipes with cowls
export const chimneyPots = silTx(176, (S, T, H) => { const yb = H;
  S.poly([[0, yb], [0, yb - 40], [100, yb - 64], [210, yb - 44], [330, yb - 70], [440, yb - 48], [512, yb - 40], [512, yb]]);
  for (let i = 0; i < 40; i++) { const x = 6 + i * 12 + Math.floor(hash(i, 1, 4) * 6), ry = x < 100 ? 40 + (x / 100) * 24 : x < 210 ? 64 - ((x - 100) / 110) * 20 : x < 330 ? 44 + ((x - 210) / 120) * 26 : x < 440 ? 70 - ((x - 330) / 110) * 22 : 48 - ((x - 440) / 72) * 8, h = 14 + Math.floor(hash(i, 2, 4) * 40), w = 6 + Math.floor(hash(i, 3, 4) * 6), t = yb - ry;
    S.rect(x, t - h, x + w, t + 2, i % 3 === 0 ? 2 : 1); S.rect(x - 2, t - h - 3, x + w + 2, t - h, 1); if (i % 4 === 1) S.rect(x + 2, t - h - 7, x + w - 2, t - h - 3, 3); }
  for (const [x, h, lean] of [[60, 44, 5], [230, 52, -6], [400, 48, 4]]) { S.seg(x, yb - 60, x + lean, yb - 60 - h, 4); S.poly([[x + lean - 8, yb - 60 - h], [x + lean + 8, yb - 60 - h], [x + lean, yb - 70 - h]]); } });

// 30: Pennyless rooftops with plank walkways and ladders: stepped roof slabs of leaning shacks, plank walkways on posts bridging between them with a rope rail, ladders, stove pipes
export const pennylessRoofs = silTx(208, (S, T, H) => { const yb = H;
  const roof = (x0, x1, top, sd) => { S.rect(x0, top, x1, yb); S.poly([[x0 - 6, top + 2], [x1 + 6, top + 2], [x1 + 6, top - 4], [x0 - 6, top - 10]], 1); S.rect(x0 + 8, top + 18, x0 + 20, top + 44, 3); };
  roof(10, 100, yb - 70, 1); roof(120, 196, yb - 110, 2); roof(214, 290, yb - 88, 3); roof(310, 396, yb - 130, 4); roof(412, 500, yb - 76, 5);
  for (const [xa, xb, y] of [[100, 120, yb - 108], [196, 214, yb - 106], [290, 310, yb - 126], [396, 412, yb - 126]]) { S.rect(xa, y - 2, xb, y + 3, 2); post(S, xa + 2, y + 3, xa + 5, y + 36); post(S, xb - 5, y + 3, xb - 2, y + 36); S.cat(xa, y - 14, xb, y - 14, 3, 1); post(S, xa, y - 14, xa + 2, y - 2); post(S, xb - 2, y - 14, xb, y - 2); }
  for (const [lx, ty] of [[40, yb - 70], [250, yb - 88], [350, yb - 130], [450, yb - 76]]) { post(S, lx, ty - 30, lx + 3, ty + 24); post(S, lx + 10, ty - 30, lx + 13, ty + 24); for (let y = ty - 26; y < ty + 20; y += 8) S.rect(lx, y, lx + 13, y + 2, 2); }
  for (const [x, y] of [[76, yb - 70], [170, yb - 110], [356, yb - 130], [470, yb - 76]]) { S.rect(x, y - 30, x + 6, y); S.rect(x - 3, y - 34, x + 9, y - 30); } S.rect(0, yb - 6, W, yb, 1); });

// 31: a tipping-rail trestle with coal trucks: timber bents with X braces carrying a rail deck, three coal trucks (iron boxes on wheels with heaped loads), a ramp down, a tip chute at the end
export const railTrestle = silTx(200, (S, T, H) => { const yb = H, dk = yb - 96;
  for (let x = 30; x < 480; x += 60) { post(S, x, dk + 4, x + 8, yb); post(S, x + 36, dk + 4, x + 44, yb); S.seg(x + 6, dk + 8, x + 38, yb - 6, 3, 2); S.seg(x + 38, dk + 8, x + 6, yb - 6, 3, 2); S.rect(x - 2, yb - 40, x + 46, yb - 36, 2); }
  S.rect(10, dk, 502, dk + 6); S.rect(10, dk - 3, 502, dk, 2);
  for (const x0 of [60, 190, 330]) { S.poly([[x0, dk - 3], [x0 + 80, dk - 3], [x0 + 74, dk - 36], [x0 + 6, dk - 36]]); S.rect(x0 + 8, dk - 40, x0 + 72, dk - 36); for (let k = 0; k < 6; k++) S.ell(x0 + 10 + k * 12, dk - 40 - Math.round(5 * Math.sin(k / 5 * Math.PI)), 9, 6, 1); S.ell(x0 + 14, dk - 5, 6, 6, 3); S.ell(x0 + 66, dk - 5, 6, 6, 3); post(S, x0 + 70, dk - 28, x0 + 84, dk - 25); }
  S.poly([[434, dk + 6], [502, dk + 6], [502, yb - 30], [470, yb - 6], [434, yb]]); S.poly([[432, dk - 24], [446, dk - 24], [446, dk - 3], [432, dk - 3]]); S.rect(0, yb - 6, W, yb, 1); });

// 32: a water tower on a timber stage and a bucket hoist: a flat banded tank on legs with X braces and a ladder, a conical-roofed look drawn flat, a tall hoist post with a jib and a bucket on its rope
export const waterTower = silTx(256, (S, T, H) => { const yb = H, tx = 150;
  for (const dx of [-44, -14, 14, 44]) S.seg(tx + dx * 1.3, yb - 150, tx + dx * 1.5, yb, 6); for (const [y, w] of [[yb - 110, 56], [yb - 70, 62], [yb - 30, 66]]) S.seg(tx - w, y, tx + w, y, 3, 2); S.seg(tx - 58, yb - 110, tx + 60, yb - 70, 2, 2); S.seg(tx + 58, yb - 110, tx - 60, yb - 70, 2, 2);
  S.rect(tx - 62, yb - 218, tx + 62, yb - 150); for (const by of [yb - 208, yb - 184, yb - 160]) S.rect(tx - 64, by, tx + 64, by + 3, 2); S.poly([[tx - 66, yb - 218], [tx + 66, yb - 218], [tx + 40, yb - 244], [tx - 40, yb - 244]]); S.rect(tx - 4, yb - 252, tx + 4, yb - 244, 2);
  post(S, tx + 70, yb - 214, tx + 74, yb); post(S, tx + 82, yb - 214, tx + 86, yb); for (let y = yb - 210; y < yb; y += 9) S.rect(tx + 70, y, tx + 86, y + 2, 2);
  post(S, 340, yb - 190, 350, yb); S.seg(345, yb - 188, 300, yb - 178, 5); S.seg(345, yb - 130, 308, yb - 176, 3, 2); S.rect(299, yb - 178, 303, yb - 106, 2); S.poly([[292, yb - 106], [310, yb - 106], [308, yb - 88], [294, yb - 88]]); S.rect(330, yb - 30, 400, yb); S.poly([[326, yb - 30], [404, yb - 30], [396, yb - 46], [334, yb - 46]]); S.rect(0, yb - 8, W, yb, 1); });

// 33: a hoist-chain row: low brick fronts, each with a wall hoist: a post up the wall, a boom 70 long on a brace, a pulley block, a heavy chain of links with a hook and a hung crate or barrel (bottom at 96), a chain sagging between two booms
export const hoistChains = silTx(200, (S, T, H) => { const yb = H;
  const chain = (x, y0, y1) => { for (let y = y0, i = 0; y < y1; y += 4, i++) S.rect(x - (i & 1 ? 1 : 2), y, x + (i & 1 ? 2 : 3), y + 3, i & 1 ? 2 : 1); };
  [[8, 128, 1], [150, 236, -1], [270, 372, 1], [404, 500, -1]].forEach(([x0, x1, dir], i) => { S.rect(x0, yb - 104, x1, yb); S.rect(x0 - 4, yb - 110, x1 + 4, yb - 104, 2); S.rect(x0 + 18, yb - 70, x0 + 40, yb - 30, 3); const px = dir > 0 ? x1 - 10 : x0 + 4, ex = px + dir * 68, by = yb - 160;
    S.rect(px, by, px + 7, yb - 104); S.rect(Math.min(px, ex), by - 6, Math.max(px + 7, ex), by + 3); S.seg(px + 3, yb - 134, ex - dir * 6, by + 3, 3, 2); S.rect(ex - 5, by + 3, ex + 5, by + 12, 2); chain(ex, by + 12, yb - 118); S.rect(ex - 3, yb - 118, ex + 4, yb - 112); S.rect(ex - 3, yb - 112, ex - 1, yb - 106);
    if (i % 2 === 0) { S.rect(ex - 12, yb - 106, ex + 13, yb - 96); S.rect(ex - 12, yb - 106, ex + 13, yb - 104, 2); } else { S.ell(ex, yb - 102, 9, 7, 1); S.rect(ex - 9, yb - 104, ex + 10, yb - 97); } });
  S.cat(150, yb - 154, 128 + 70 - 0, yb - 154, 0, 1, 0); S.rect(0, yb - 5, W, yb, 1); });

// 34: fallen-stack stumps: four broken stacks with jagged crowns and spilled brick, one stack toppled in sections along the ground, rubble heaps and a leaning iron hoop
export const stackStumps = silTx(200, (S, T, H) => { const yb = H;
  [[50, 40, 110, 0], [150, 34, 70, 1], [230, 44, 130, 2], [420, 36, 90, 3]].forEach(([cx, w, h, k]) => { S.poly([[cx - w / 2, yb], [cx - w / 2 + 5, yb - h], [cx - w * 0.2, yb - h + 12], [cx, yb - h - 6], [cx + w * 0.25, yb - h + 18], [cx + w / 2 - 6, yb - h + 4], [cx + w / 2, yb]]); S.rect(cx - w / 2 - 2, yb - 40, cx + w / 2 + 2, yb - 37, 2); S.rect(cx - w / 2 + 1, yb - 78, cx + w / 2 - 1, yb - 75, 2); S.poly([[cx - w, yb], [cx - w * 0.6, yb - 12], [cx + w * 0.8, yb - 10], [cx + w * 1.2, yb]]); });
  S.poly([[286, yb - 28], [300, yb - 30], [340, yb - 24], [340, yb - 8], [300, yb - 4], [286, yb - 8]]); S.poly([[346, yb - 24], [420 - 40, yb - 22], [380, yb - 6], [346, yb - 8]]); S.rect(338, yb - 27, 346, yb - 5, 2); S.rect(300, yb - 32, 304, yb - 4, 2); S.rect(0, yb - 6, W, yb, 1); });

// 35: an iron lattice crane gantry: two lattice towers on a rail, a cross bridge of lattice carrying a trolley with a chain and hook over a stack of ingot-less castings, a cab
export const latticeCrane = silTx(256, (S, T, H) => { const yb = H, lat = (x0, x1, y0, y1, pit) => { S.rect(x0, y0, x0 + 4, y1); S.rect(x1 - 4, y0, x1, y1); for (let y = y0, i = 0; y + pit <= y1; y += pit, i++) { if (i & 1) S.seg(x1 - 4, y, x0 + 4, y + pit, 2, 2); else S.seg(x0 + 4, y, x1 - 4, y + pit, 2, 2); S.rect(x0, y, x1, y + 2, 2); } };
  lat(90, 126, yb - 210, yb, 14); lat(350, 386, yb - 210, yb, 14); S.rect(60, yb - 4, 420, yb); S.rect(90, yb - 226, 386, yb - 212); for (let x = 96; x < 380; x += 20) { S.seg(x, yb - 226, x + 10, yb - 212, 2, 2); S.seg(x + 10, yb - 212, x + 20, yb - 226, 2, 2); }
  S.rect(200, yb - 244, 250, yb - 226); S.rect(196, yb - 228, 254, yb - 224, 2); S.rect(222, yb - 224, 226, yb - 110); S.rect(214, yb - 112, 236, yb - 100); S.rect(218, yb - 100, 222, yb - 90); S.rect(216, yb - 90, 230, yb - 86);
  S.rect(120, yb - 236, 136, yb - 212); S.rect(116, yb - 240, 140, yb - 236, 2); S.rect(250, yb - 40, 330, yb); S.rect(262, yb - 60, 322, yb - 40); S.rect(0, yb - 6, W, yb, 1); });

// 36: a smoke-plume column row: five stacks on a low roof each throwing a billowing column: overlapping round masses that swell as they climb and lean in the wind, lit puffs on their upper right
export const smokePlumes = silTx(256, (S, T, H) => { const yb = H;
  S.rect(0, yb - 34, W, yb); S.rect(-4, yb - 38, W + 4, yb - 34, 2);
  [[50, 16, 62], [150, 20, 84], [262, 14, 50], [356, 22, 90], [452, 16, 70]].forEach(([cx, w, h], i) => { S.rect(cx - w / 2, yb - 34 - h, cx + w / 2, yb - 34); S.rect(cx - w / 2 - 3, yb - 34 - h - 4, cx + w / 2 + 3, yb - 34 - h, 2);
    const top = yb - 34 - h - 8; for (let k = 0; k < 13; k++) { const q = k / 12, r = 7 + q * 24 + hash(k, i, 9) * 5, x = cx + q * q * 54 + Math.sin(k * 1.7 + i) * 6, y = top - k * 15 * (1 - q * 0.25); if (y - r < -4) break; S.ell(x, y, r, r * 0.88, 1); S.ell(x - r * 0.65, y + r * 0.2, r * 0.6, r * 0.55, 1); S.ell(x + r * 0.6, y + r * 0.1, r * 0.6, r * 0.55, 1); }
    for (let k = 2; k < 13; k++) { const q = k / 12, r = 7 + q * 24, x = cx + q * q * 54 + Math.sin(k * 1.7 + i) * 6, y = top - k * 15 * (1 - q * 0.25); if (y - r < 0) break; S.ell(x + r * 0.3, y - r * 0.3, r * 0.45, r * 0.35, 2); } }); });

export const D = [
  { k: 'par_casting_shed', title: 'An open casting shed on posts: a hoist beam, chain and hung crucible, crucibles on stands (silhouette)', paint: castingShed },
  { k: 'par_rafter_ruins', title: 'Bare charred rafters over broken wall stubs and a leaning chimney breast (silhouette)', paint: rafterRuins },
  { k: 'par_gutted_tenement', title: 'A gutted tenement with the sky through it: joist stubs, a hanging stair, a chimney breast (silhouette)', paint: guttedTenement },
  { k: 'par_derrick_skip', title: 'A derrick and skip over a pit mouth with an engine shed (silhouette)', paint: derrickSkip },
  { k: 'par_chimney_pots', title: 'A roof ridge under a crowd of chimney pots and leaning stove pipes (silhouette)', paint: chimneyPots },
  { k: 'par_pennyless_roofs', title: 'Pennyless rooftops: shacks stepped up, plank walkways with rope rails, ladders (silhouette)', paint: pennylessRoofs },
  { k: 'par_rail_trestle', title: 'A tipping-rail trestle carrying coal trucks to a chute (silhouette)', paint: railTrestle },
  { k: 'par_water_tower', title: 'A banded water tower on a braced timber stage with a ladder, and a jib bucket hoist (silhouette)', paint: waterTower },
  { k: 'par_hoist_chains', title: 'Brick fronts with hoist beams, hanging chains with hooks and a sagging chain (silhouette)', paint: hoistChains },
  { k: 'par_stack_stumps', title: 'Broken stack stumps, spilled brick and a toppled stack in sections (silhouette)', paint: stackStumps },
  { k: 'par_lattice_crane', title: 'An iron lattice gantry crane with a trolley, chain and hook (silhouette)', paint: latticeCrane },
  { k: 'par_smoke_plumes', title: 'Six stacks on a roof trailing swelling columns of smoke (silhouette)', paint: smokePlumes },
];

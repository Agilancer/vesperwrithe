// Thorn Conservatory bgobj, part B (roster in `_bgobj_a.mjs`): the dry fountain, the vinery, the giant tree fern, the palm through the roof.
import * as K from './_bgobj_kit.mjs';
const { mk, Cv, brick, glazing, behindNight, barH, barV, rib, tube, qbez, bez, cane, briarMass, palm, treeFern, fern, rockwork, dwarf, flake, footRust, darken, comp, night, tint, nettles, hip, line,
  at, hash, pmod, lit, shade, sheen, PI, IR, RU, FS, Dp, DR, DW, AL, GL, RK, E, Z } = K;

// a cast-iron TAZZA side-on: a shallow bowl with a flat lit lip, its underside gadrooned (radiating ribs crowding to its ends: the round read from the side),
// dark stains run down from the lip where the water went over
function tazza(T, cx, y, w, h, sd) { for (let j = 0; j < h; j++) { const q = j / (h - 1), hw = (w / 2) * Math.sqrt(Math.max(0, 1 - q * q * 0.92)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) {
      const u = (x + 0.5 - cx) / hw, gad = Math.round(Math.asin(Math.max(-1, Math.min(1, u))) / (Math.PI / 14)), edge = Math.abs(Math.asin(Math.max(-1, Math.min(1, u))) / (Math.PI / 14) - gad) > 0.36;
      T.px(x, y + j, at(PI, j === 0 ? 4 : j === 1 ? 3 : (edge ? 1 : 2) + (u > 0.35 ? 1 : 0) - (u < -0.6 ? 1 : 0))); } }
  for (let x = Math.round(cx - w / 2) - 1; x < Math.round(cx + w / 2) + 1; x++) { T.px(x, y - 1, at(PI, 3)); T.px(x, y - 2, at(PI, x > cx ? 5 : 4)); }
  for (let k = 0; k < 7; k++) { const x = Math.round(cx - w / 2 + 3 + hash(k, 1, sd) * (w - 6)), L = 3 + Math.floor(hash(k, 2, sd) * (h - 2)); for (let j = 0; j < L; j++) T.px(x, y + j, j < 2 ? AL[1] : E.leaf[1]); } }
// a baluster of cast iron between y0 (top) and y1: a swelling turned stem with a leaf collar
function baluster(T, cx, y0, y1, w, sd) { const h = y1 - y0; for (let y = y0; y < y1; y++) { const q = (y - y0) / h, hw = w / 2 * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, q * 1.2)) - (q > 0.9 ? 0.2 : 0)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - cx) / hw; T.px(x, y, at(PI, 3 + (u > 0.4 ? 1 : 0) - (u < -0.55 ? 1 : 0) + (u > 0.75 ? -1 : 0))); } }
  for (const yy of [y0 + 2, y1 - 3]) for (let x = Math.round(cx - w / 2) - 1; x <= cx + w / 2; x++) { T.px(x, yy, at(PI, x > cx ? 4 : 3)); T.px(x, yy + 1, at(PI, 2)); }
  for (let k = -2; k <= 2; k++) { const lx = cx + k * (w / 5), ly = y0 + h * 0.55; for (let j = 0; j < 5; j++) T.px(lx + k * j * 0.25, ly - j, at(PI, k > 0 ? 4 : 3)); T.px(lx + k * 1.2, ly - 5, at(PI, 2)); } }

// the vinery's vine: an old rod led in from the border through the arch in the front wall, climbing behind the glass, twisted, with knobbed spurs
function vineRod(T, x, yb, top, sd) { const P = []; for (let y = yb; y >= top; y -= 3) P.push([x + 2.5 * Math.sin(y / 9 + sd) + 1.5 * Math.sin(y / 3.7 + sd * 2), y]);
  tube(T, P, (t) => 5 - t * 2, DW, { b: 1, hi: 1, edge: 0.5 });
  for (let i = 0; i < P.length; i += 4 + (i % 3)) { const [px, py] = P[i], s = i % 2 ? 1 : -1; tube(T, [[px, py], [px + s * 3, py - 2], [px + s * 5, py - 1]], 2.2, DW, { b: 2 });
    if (hash(i, 1, sd) > 0.7) { const bx = px + s * 6, by = py + 1; for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2], [0, 3]]) T.px(bx + dx, by + dy, (dx + dy) % 2 ? E.carpetPool[1] : E.carpetPool[0]); } } }

export const ITEMS = [
  { k: 'cvb_fountain', title: 'The dry cast-iron fountain of the glass court: a moulded stone basin, two gadrooned tazzas, a bell-flower finial, briar up its stem', paint: () => mk(206, 214, (T, W, H) => { const yb = H - 1, cx = 103;
    // the stone basin: a round drum read from the side (its joints crowd toward both ends, its value bands across it), a moulded rim (a lit roll over a
    // dark hollow), a plinth, the green-black stain of the old waterline under the rim
    const bw = 88; for (let y = yb - 26; y < yb; y++) for (let x = cx - bw; x < cx + bw; x++) { const u = (x + 0.5 - cx) / bw, j = y - (yb - 26); let k = 1 + (u > 0.25 ? 1 : 0) - (u < -0.72 ? 1 : 0); if (u > 0.82) k = 1;
      if (j === 0) k = 3; else if (j < 3) k = 2 + (u > 0 ? 0 : -1); else if (j === 3) k = 0; else if (j >= 22) k = j === 22 ? 2 : 1; T.px(x, y, at(DR, k)); }
    for (let i = -5; i <= 5; i++) { const x = Math.round(cx + Math.sin(i / 6 * Math.PI / 2) * bw); for (let y = yb - 21; y < yb - 4; y++) T.px(x, y, DR[0]); }
    for (let x = cx - bw; x < cx + bw; x += 2) if (hash(x >> 2, 1, 5) > 0.35) { const L = 2 + Math.floor(hash(x, 2, 5) * 7); for (let j = 0; j < L; j++) { T.px(x, yb - 21 + j, j < 2 ? E.leaf[1] : AL[1]); if (j < L - 2) T.px(x + 1, yb - 21 + j, E.leaf[1]); } }
    // the pedestal and the tazzas
    baluster(T, cx, yb - 96, yb - 24, 18, 2); tazza(T, cx, yb - 102, 96, 13, 3);
    baluster(T, cx, yb - 150, yb - 101, 12, 4); tazza(T, cx, yb - 156, 54, 10, 6);
    // the top: a stem and a bell-flower cup (the castle's bell, gently), its rim chipped
    for (let y = yb - 172; y < yb - 154; y++) for (let x = cx - 2; x < cx + 3; x++) T.px(x, y, at(PI, 3 + (x > cx ? 1 : 0) - (x < cx - 1 ? 1 : 0)));
    for (let j = 0; j < 13; j++) { const q = j / 12, hw = 2 + q * q * 7 + (j === 12 ? 1 : 0); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) T.px(x, yb - 184 + j, at(PI, 3 + (x > cx + hw * 0.3 ? 1 : 0) - (x < cx - hw * 0.5 ? 1 : 0) + (j === 12 ? -1 : 0))); }
    for (let x = cx - 9; x < cx + 9; x += 3) T.px(x, yb - 172, PI[1]); T.rect(cx - 1, yb - 190, 3, 6, PI[3]); T.px(cx + 1, yb - 190, PI[4]); T.px(cx + 6, yb - 173, 0); T.px(cx + 7, yb - 173, 0);
    flake(T, cx - 46, yb - 160, cx + 46, yb - 28, { seed: 9, dens: 0.02, mask: (x, y) => (T.get(x, y) >>> 24) > 0 });
    // the briar: rooted behind the basin, up and round the stem, out along the lower tazza
    cane(T, bez([cx - 40, yb - 24], [cx - 30, yb - 70], [cx - 4, yb - 60], [cx + 4, yb - 96]), { w0: 4, w1: 2.2, seed: 21, leaves: 3 }); cane(T, bez([cx + 4, yb - 96], [cx + 14, yb - 110], [cx - 10, yb - 128], [cx + 2, yb - 150]), { w0: 2.4, w1: 1.2, seed: 23, leaves: 3, hips: 1 });
    cane(T, bez([cx + 50, yb - 24], [cx + 56, yb - 70], [cx + 40, yb - 104], [cx + 64, yb - 116]), { w0: 3.6, w1: 1.2, seed: 25, leaves: 4 }); briarMass(T, cx + 60, cx + 100, yb - 1, { h: 34, seed: 9, n: 4, w: 3 }); }) },
  { k: 'cvb_vinery', title: 'A lean-to vinery end-on against its high back wall: the old rods led in through the front wall, up and along under the sloping glass', paint: () => mk(262, 214, (T, W, H) => { const yb = H - 1, fx = 30, bx = 216, ey = yb - 92, ry = yb - 190, dh = 20;
    // the back wall (its end seen as a tall pier with a coping) on the right
    brick(T, bx, ry - 6, bx + 22, yb, { yb, seed: 51, blue: [[ry + 40, ry + 44], [yb - 60, yb - 56]] }); for (let x = bx - 2; x < bx + 25; x++) { T.px(x, ry - 10, DR[3]); T.px(x, ry - 9, DR[2]); T.px(x, ry - 8, DR[1]); T.px(x, ry - 7, Dp[0]); } T.map(bx + 20, ry - 6, bx + 22, yb, (c) => lit(c, 1));
    // the glazed end: a quadrilateral under the sloping roof line from the front eave to the wall top
    const roofY = (x) => ey + (ry - ey) * (x - fx) / (bx - fx), inside = (x, y) => x >= fx && x < bx && y < yb - dh && y >= roofY(x);
    night(T, fx, ry, bx, yb - dh, { top: 1.5, bot: 2.6, hard: true }); for (let y = ry; y < yb - dh; y++) for (let x = fx; x < bx; x++) if (!inside(x, y)) T.px(x, y, 0);
    // the rods: planted outside, in through an arch in the front wall, up the front and along under the rafters (two, one behind the other)
    const tmp = new Cv(W, H); for (const [dx, sd, d] of [[10, 3, 1], [4, 5, 0]]) { const P = [[fx - 18 + dx, yb], [fx + dx, yb - dh + 2], [fx + dx + 2, ey + 20], [fx + dx + 14, ey + 4]]; for (let x = fx + dx + 14; x < bx - 10; x += 6) P.push([x, roofY(x) + 8 + 2 * Math.sin(x / 7 + sd)]);
      tube(tmp, P, (t) => 7 - t * 3, DW.map((c) => lit(c, -d)), { b: 2, hi: 1, edge: 0.4 }); for (let i = 3; i < P.length; i += 2) { const [px, py] = P[i], s2 = i % 4 ? 1 : -1; tube(tmp, [[px, py], [px + 2, py + 3 * s2], [px + 3, py + 5 * s2]], 2, DW, { b: 2 }); if (s2 > 0 && hash(i, 1, sd) > 0.5) { for (const [a, b2] of [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2], [0, 3], [-1, 1]]) tmp.px(px + 3 + a, py + 6 + b2, (a + b2) % 2 ? E.carpetPool[1] : E.carpetPool[0]); } } }
    for (let y = 0; y < H; y++) for (let x = fx; x < bx; x++) { const c = tmp.get(x, y); if ((c >>> 24) && inside(x, y)) T.px(x, y, c); }
    const xs = []; for (let x = fx; x < bx; x += 20) xs.push(x);
    glazing(T, fx, ry, bx, yb - dh, { xs, ys: [yb - 64], bw: 3, th: 4, lap: 14, seed: 52, inside, smash: 0.06, crack: 0.15 });
    // the rafter along the slope, the front post, the eave; a vent at the top of the slope standing open
    rib(T, [[fx - 4, ey - 1], [bx + 1, ry - 3]], 5); barV(T, fx - 3, ey, fx + 2, yb - dh, { hi: true, seed: 3 });
    for (let k = 1; k < 6; k++) { const x = fx + (bx - fx) * k / 6, y = roofY(x); T.px(x, y - 3, PI[3]); T.px(x + 1, y - 4, PI[4]); }
    // the door in the end (frame and dark opening), the front wall's arch where the rods come in, the front wall, the border outside
    K.ironDoor(T, 146, yb, {}); dwarf(T, fx - 2, bx, yb, dh, { seed: 53 }); T.rect(125, yb - dh, 42, dh, Dp[1]);
    for (let y = yb - 14; y < yb; y++) for (let x = fx - 2; x < fx + 12; x++) { const d = Math.hypot(x + 0.5 - (fx + 5), Math.max(0, yb - 8 - y)); if (d < 6) T.px(x, y, Dp[0]); }
    for (const [dx, sd] of [[10, 3], [4, 5]]) tube(T, [[fx - 18 + dx, yb], [fx - 8 + dx, yb - 6], [fx + 2 + dx, yb - 10]], 5.5, DW, { b: 1, hi: 1, edge: 0.5 });
    nettles(T, 0, fx - 4, yb, { h: 20, seed: 56 }); briarMass(T, bx - 40, bx + 4, yb, { h: 46, seed: 55, n: 3 }); }) },
  { k: 'cvb_tree_fern', title: 'A giant tree fern on its rock-edged bed, a younger one behind, croziers unrolling at the crown, ferns at its foot', paint: () => mk(208, 236, (T, W, H) => { const yb = H - 1;
    treeFern(T, 150, yb - 12, { h: 110, tw: 12, L: 56, n: 10, seed: 9, dim: 1, lean: -4 });
    treeFern(T, 92, yb - 12, { h: 150, tw: 17, L: 82, n: 13, seed: 4, lean: 5, pin: 9, croz: [[-4, 4], [5, 3], [1, 2]] });
    const bed = (x, y) => y >= yb - 16 + Math.round(3 * Math.sin(x / 13)) && x > 6 && x < W - 6; rockwork(T, bed, 0, yb - 22, W, yb + 1, { seed: 14, cw: 30, ch: 9, sy: 2.4, bed: 40 });
    fern(T, 30, yb - 15, { L: 18, seed: 3, n: 7 }); fern(T, 176, yb - 14, { L: 15, seed: 5, n: 6 }); fern(T, 128, yb - 15, { L: 11, seed: 7, n: 5, tongue: true }); }) },
  { k: 'cvb_broken_palm', title: 'A fan palm grown through the glass roof: the ribs bent up round its trunk, panes shattered, its crown in the night above', paint: () => mk(240, 252, (T, W, H) => { const yb = H - 1, ry = yb - 150, rh = 22, cx = 118;
    // the roof: a ridge-and-furrow band of glass between eaves beams, on a cast-iron column at each end with a spandrel bracket
    const hole = (x, y) => Math.hypot((x + 0.5 - cx) / 1.4, y + 0.5 - (ry + rh / 2)) < 17 + 4 * Math.sin(x * 0.9) + 3 * Math.sin(y * 1.3);
    const inRoof = (x, y) => x >= 6 && x < W - 6 && y >= ry && y < ry + rh;
    night(T, 6, ry, W - 6, ry + rh, { top: 2, bot: 2.4, hard: true }); const xs = []; for (let x = 6; x < W - 6; x += 16) xs.push(x);
    glazing(T, 6, ry, W - 6, ry + rh, { xs, ys: [], bw: 3, lap: 8, seed: 61, inside: (x, y) => inRoof(x, y) && !hole(x, y), fog: () => 0.8, runs: false, crack: 0.4, footRust: false });
    for (let y = ry; y < ry + rh; y++) for (let x = 6; x < W - 6; x++) if (hole(x, y)) T.px(x, y, 0);
    barH(T, 2, ry - 4, W - 2, ry, { hi: true, seed: 62 }); barH(T, 2, ry + rh, W - 2, ry + rh + 5, { seed: 63 }); for (const x of [6, W - 12]) { K.column(T, x + 3, yb, yb - ry - rh - 5, { w: 6 }); }
    for (const [x, s] of [[12, 1], [W - 12, -1]]) rib(T, qbez([x, ry + rh + 26], [x, ry + rh + 6], [x + s * 22, ry + rh + 5], 10), 3);
    // the bent ribs: torn up out of the roof round the hole, curling out, shards still in them
    for (const [x0, s, L] of [[cx - 22, -1, 26], [cx - 10, -1, 20], [cx + 12, 1, 24], [cx + 24, 1, 18]]) { const P = qbez([x0, ry + rh], [x0 + s * 2, ry - L * 0.6], [x0 + s * L * 0.7, ry - L * 0.8], 12); rib(T, P, 3); const [ex, ey] = P[P.length - 1]; T.poly([[ex - 2, ey], [ex + s * 5, ey - 3], [ex + s * 3, ey + 6]], GL[5]); T.px(ex + s * 4, ey - 2, GL[7]); }
    // the palm: from its brick bed, up through the hole
    palm(T, cx - 6, yb - 16, { h: 206, lean: 12, kind: 'fan', n: 11, L: 66, fan: 17, seed: 8, tw: 11 });
    brick(T, cx - 40, yb - 16, cx + 34, yb, { yb, seed: 64, blue: [[yb - 16, yb - 12]] }); for (let x = cx - 41; x < cx + 35; x++) { T.px(x, yb - 17, at(K.TC, 3)); T.px(x, yb - 16, at(K.TC, 1)); }
    // the shattered panes lying on the bed, a cane rooted in it
    for (const [x, w] of [[cx - 30, 6], [cx + 16, 8], [cx - 12, 4]]) { T.rect(x, yb - 19, w, 2, GL[5]); T.px(x + w - 1, yb - 19, GL[7]); }
    cane(T, bez([cx + 28, yb - 17], [cx + 50, yb - 60], [cx + 70, yb - 70], [cx + 90, yb - 50]), { w0: 3.5, w1: 1.2, seed: 66, leaves: 4, hips: 1 }); }) },
];

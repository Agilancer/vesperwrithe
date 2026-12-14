// Aqueduct parallax, part A: arcades, sluice wall, weir, cistern, pump room.
import { clone, quay, coping, cylV, cylH, flangeV, flangeH, slab, voidFill, Tx, at, lit, pool, shade, hash, W, bricks, bayer, E, St, Dp, Ic, Wt, Mi, Gl, Gr, Lf, Wx, Mb, Ir, Wd, Bk, Bz, Vd, Fl, Mo, Rs, Ea, vn, ashlar, tide, moss, lime, weep, archHole, water, reflect, thread, shaft, reed, reedClump, band, timber, bolt, rust, walk, fillAll, gradient, cresset } from './_parallax_kit.mjs';

// 1: a round-arched arcade over the channel
export function arcadeChannel() {
  const H = 208, T = new Tx(H), wl = 168;
  // far void: a lighter far arcade glimpsed through the main arches
  gradient(T, 0, wl, St, 0.6, 2.2, 7);
  for (let k = 0; k < 8; k++) { const cx = 32 + k * 64; archHole(T, cx, 104, 18, 168, (x, y) => at(St, 0.8 + (y > 130 ? 0.6 : 0)), { t: 5, b: 2.2, n: 7 }); }
  for (let k = 0; k < 8; k++) { const cx = 32 + k * 64; for (let y = 104; y < 168; y++) for (let x = cx - 18; x < cx + 18; x++) if (hash(x >> 2, y >> 2, 1) < 0.0) T.px(x, y, 0); }
  water(T, wl - 36, wl, { seed: 3 }); reflect(T, wl - 36, wl);
  const bg = clone(T);
  ashlar(T, 0, 0, W, wl, 3.1, { bw: 32, bh: 12, seed: 6 });
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; archHole(T, cx, 92, 46, wl, (x, y) => bg.get(x, y), { t: 10, b: 3.6, n: 11, key: true }); }
  coping(T, 0, 10); shade(T, 0, 10, W, 14, 1);
  moss(T, 0, 8, W, wl, { th: 0.72, seed: 4 }); lime(T, 0, 40, W, wl, { th: 0.82 });
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; weep(T, cx - 70 + 4, 30, 90); weep(T, cx - 59, 60, 120); }
  tide(T, 0, W, wl - 14, wl, { weed: true });
  quay(T, wl, H - wl); pool(T, 400, 70, 60, 60, 2);
  return T; }

// 2: two storeys of arches; the lower stands in the channel, the upper is a gallery open to a cold sky; a stringcourse between
export function doubleArcade() {
  const H = 224, T = new Tx(H), wl = 180, sc = 92;
  gradient(T, 0, wl, St, 0.5, 1.6, 6);
  water(T, wl - 34, wl, { seed: 7 }); reflect(T, wl - 34, wl);
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; for (let y = 0; y < 90; y++) for (let x = cx - 40; x < cx + 40; x++) T.px(x, y, at(E.sky, 2 + y / 30 + (Math.hypot(x - cx - 20, y - 20) < 12 ? 1 : 0))); }
  const bg = clone(T);
  ashlar(T, 0, 0, W, wl, 3.0, { bw: 32, bh: 10, seed: 3 });
  for (let k = 0; k < 8; k++) { const cx = 32 + k * 64; archHole(T, cx, 50, 20, sc, (x, y) => at(Dp, 0.6 + (y > 60 ? 0.5 : 0)) , { t: 6, b: 3.4, n: 7 }); }
  // the gallery's far side shows a strip of sky through every second bay
  for (let k = 0; k < 8; k += 2) { const cx = 32 + k * 64; archHole(T, cx, 50, 20, sc, (x, y) => at(E.sky, 1.6 + (y < 40 ? (40 - y) / 30 : 0) * 0 + (Math.hypot(x - cx - 8, y - 38) < 6 ? 2.4 : 0)), { t: 6, b: 3.4, n: 7 }); }
  for (let x = 0; x < W; x++) for (let j = 0; j < 8; j++) T.px(x, sc + j, at(St, j === 0 ? 5.2 : j < 5 ? 4 : j === 5 ? 2.4 : 1.4));
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; archHole(T, cx, 152 - 26, 46, wl, (x, y) => bg.get(x, y), { t: 9, b: 3.6, n: 11, key: true }); }
  coping(T, 0, 8); moss(T, 0, 4, W, wl, { th: 0.74, seed: 8 }); lime(T, 0, 100, W, wl, { th: 0.84 });
  for (let k = 0; k < 8; k++) weep(T, 8 + k * 64, sc + 10, sc + 50);
  tide(T, 0, W, wl - 16, wl); quay(T, wl, H - wl); pool(T, 440, 40, 70, 50, 2);
  return T; }

// 3: a sluice wall: four stone-framed bays, each shut by a black oak gate hung from its rack, the windlass on a beam above
export function sluiceWall() {
  const H = 208, T = new Tx(H), wl = 172;
  ashlar(T, 0, 0, W, wl, 2.9, { bw: 32, bh: 12, seed: 9 }); moss(T, 0, 0, W, wl, { th: 0.74, seed: 2 }); lime(T, 0, 80, W, wl, { th: 0.82 });
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128, x0 = cx - 40, x1 = cx + 40, up = [0, 26, 8, 44][k];
    // opening: dark channel behind, the gate in front of its lower part
    for (let y = 52; y < wl; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(Dp, 0.6 + (y - 52) * 0.006));
    for (let x = x0; x < x1; x++) for (let y = 52; y < 56; y++) T.px(x, y, at(Dp, 0)); // lintel shadow
    // jamb stones
    for (let y = 48; y < wl; y++) for (const [a, d] of [[x0 - 10, 10], [x1, 10]]) for (let i = 0; i < d; i++) { const r = (y - 48) % 12; T.px(a + i, y, at(St, r === 11 || i === (a < cx ? 0 : d - 1) && r < 6 ? 1.6 : r === 0 ? 4.6 : 3.6 - (a < cx ? 0.5 : -0.4))); }
    for (let x = x0 - 12; x < x1 + 12; x++) for (let j = 0; j < 10; j++) T.px(x, 40 + j, at(St, j === 0 ? 5.2 : j > 7 ? 1.6 : 4)); // lintel
    const gap = [0, 0, 16, 30][k], gbot = wl - 10 - gap, gtop = gbot - 74;
    for (let y = gtop; y < gbot; y++) for (let x = x0 + 4; x < x1 - 4; x++) { const lx = (x - x0 - 4) % 10; T.px(x, y, at(Wd, lx === 0 ? 0.8 : lx === 9 ? 1.6 : 2.2 + (hash(x / 10, Math.floor(y / 16), 4) < 0.2 ? -0.6 : 0))); }
    for (let x = x0 + 4; x < x1 - 4; x++) { T.px(x, gtop, at(Wd, 3.6)); T.px(x, gbot - 1, at(Wd, 0.8)); }
    band(T, x0 + 4, gtop + 12, x1 - 4, gtop + 16, Ir, 2.4); band(T, x0 + 4, gbot - 18, x1 - 4, gbot - 14, Ir, 2.4);
    for (let x = x0 + 8; x < x1 - 6; x += 16) { bolt(T, x, gtop + 13); bolt(T, x, gbot - 17); }
    if (gap) { for (let y = gbot; y < wl - 10; y++) for (let x = x0 + 4; x < x1 - 4; x++) T.px(x, y, at(Ic, (y - gbot) % 4 < 2 ? 2.4 : 3.2)); for (let x = x0 + 4; x < x1 - 4; x += 3) if (hash(x, k, 3) < 0.5) T.px(x, gbot + 1, at(Ic, 5)); for (let x = x0 + 4; x < x1 - 4; x++) if (hash(x >> 2, k, 4) < 0.5) T.px(x, wl - 11, at(Mi, 2)); }
    // racks: iron bars with teeth, from sill to the windlass
    for (const rx of [x0 + 1, x1 - 4]) { for (let y = 30; y < wl - 6; y++) { T.px(rx, y, at(Ir, 2.2)); T.px(rx + 1, y, at(Ir, 3.4)); T.px(rx + 2, y, at(Ir, 4.4)); if (y % 4 === 0) { T.px(rx + (rx < cx ? 3 : -1), y, at(Ir, 3.6)); } } }
    // lifting chain from the windlass drum to the gate's top bar
    for (let y = 28; y < gtop; y++) if (y % 3 < 2) { T.px(cx - 1, y, at(Ir, 3)); T.px(cx, y, at(Ir, 4.2)); }
    // windlass beam across the bay top, drum and crank wheel
    timber(T, x0 - 12, 20, x1 + 12, 28, 2.2, true);
    for (const px of [x0 - 8, x1 + 2]) timber(T, px, 28, px + 6, 40, 2, false);
    cylH(T, cx - 22, 10, cx + 22, 22, Wd, 3); for (let x = cx - 22; x < cx + 22; x += 11) T.rect(x, 10, 2, 12, at(Ir, 2.8));
    for (let j = 0; j < 12; j++) { T.px(cx + 24 + (j > 5 ? 1 : 0), 16 - j * 0, at(Ir, 3)); } T.rect(cx + 22, 14, 6, 2, at(Ir, 3.4)); T.rect(cx + 27, 6, 2, 10, at(Ir, 3.6)); T.rect(cx + 25, 4, 5, 2, at(Wd, 3.6));
  }
  tide(T, 0, W, wl - 18, wl); // wet foot
  water(T, wl - 8, wl, { seed: 2 });
  quay(T, wl, H - wl); pool(T, 100, 40, 50, 40, 2);
  return T; }

// 4: a weir: calm water above the lip, the crest, three threads per bay and a sheet between them, a churned pool below
export function weirFalls() {
  const H = 224, T = new Tx(H), crest = 104, pool0 = 172;
  ashlar(T, 0, 0, W, 86, 2.5, { bw: 32, bh: 12, seed: 5 });
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; archHole(T, cx, 48, 30, 86, (x, y) => at(St, 0.6 + y * 0.004), { t: 7, b: 3, n: 8 }); }
  moss(T, 0, 0, W, 86, { th: 0.72, seed: 3 });
  coping(T, 86, 6);
  water(T, 92, crest, { seed: 4 });                             // calm above the lip
  // the falling sheet: dark cored columns with bright broken streaks
  for (let y = crest + 6; y < pool0; y++) for (let x = 0; x < W; x++) { const u = Math.floor(x / 3), k = hash(u, 3, 7); let t = 2.4 + (k > 0.7 ? 1 : k < 0.25 ? -0.9 : 0.1); const seg = Math.floor((y + k * 40) / 9); if (hash(u, seg, 8) < 0.28) t += 1.1; if (x % 3 === 2) t += 0.5; T.px(x, y, at(Ic, t - (y - crest) * 0.006)); }
  // piers dividing the falls: a stone buttress with an oak stop-plank head
  for (let k = 0; k < 4; k++) { const px = k * 128 + 112; slab(T, px, 86, px + 32, pool0 + 6, 3.2); for (let y = 90; y < pool0; y += 12) { for (let x = px; x < px + 32; x++) T.px(x, y, at(St, 1.6)); } for (let y = 86; y < pool0; y += 12) T.px(px + (y % 24 ? 12 : 22), y + 4, at(St, 1.4)); T.rect(px + 8, 60, 6, 30, at(Wd, 2.4)); T.rect(px + 18, 60, 6, 30, at(Wd, 2.4)); T.rect(px + 12, 70, 12, 4, at(Wd, 3.4)); moss(T, px, 86, px + 32, pool0, { th: 0.7, seed: k + 3 }); }
  // the crest: a stone lip across the falls
  for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) { if (T.get(x, crest + j) && St.includes(T.get(x, crest + j))) continue; T.px(x, crest + j, at(St, j === 0 ? 5.4 : j > 3 ? 1.8 : 3.8)); }
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; for (const o of [-26, 0, 26]) thread(T, cx + o - 1, crest + 6, pool0 - 2, { w: 3, foam: 4, foot: false, seed: k + o }); }
  // pool: churned bands, foam rows at the foot of each fall
  water(T, pool0, 204, { seed: 6 }); for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; for (const o of [-26, 0, 26]) { for (let i = -9; i <= 9; i++) { T.px(cx + o + i, pool0 + 1, at(Mi, 2)); if (Math.abs(i) < 6) T.px(cx + o + i, pool0 - 1, at(Ic, 6)); } for (let i = -16; i <= 16; i += 1) if (Math.abs(i) > 10 && hash(cx + o + i, 1, 4) < 0.7) T.px(cx + o + i, pool0 + 4, at(Ic, 4)); } }
  quay(T, 204, H - 204); pool(T, 380, 40, 60, 40, 2);
  return T; }

// 5: a cistern hall: columns standing in the water, rib arches between them, a far row of lesser columns
export function cisternHall() {
  const H = 216, T = new Tx(H), wl = 170;
  gradient(T, 0, wl, St, 0.2, 1.4, 6);
  // far row of arches on short piers
  for (let k = 0; k < 8; k++) { const cx = 32 + k * 64; archHole(T, cx, 82, 20, 150, (x, y) => at(St, 0.3 + (y > 120 ? 0.4 : 0)), { t: 5, b: 2.2, n: 7 }); }
  for (let x = 0; x < W; x++) for (let y = 150; y < wl; y++) T.px(x, y, at(St, 1.2));
  for (let k = 0; k < 8; k++) { const px = k * 64 + 14; for (let y = 82; y < 150; y++) for (let x = px; x < px + 8; x++) T.px(x, y, at(St, 2.2 + (x - px > 5 ? 0.6 : x === px ? -0.6 : 0))); }
  water(T, wl - 26, wl, { seed: 8, tone: 0.3 });
  // vault ribs between the near columns: pointed groins as rings against the dark roof
  for (let y = 0; y < 22; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, 0.4 + y * 0.02));
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 64; archHole(T, cx + 64, 74, 56, 70, (x, y, dx, dy) => T.get(x, y), { t: 7, b: 3.2, n: 9, rise: 50 }); }
  // near columns: 24 wide drums with a capital, base and tide mark
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 64, x0 = cx - 12;
    cylV(T, x0, 72, x0 + 24, wl, St, 3.4, { joints: 22 }); for (let y = 72; y < 80; y++) for (let x = x0 - 5; x < x0 + 29; x++) T.px(x, y, at(St, y === 72 ? 5.2 : y > 76 ? 2 : 3.8 + (x > x0 + 20 ? 0.8 : 0)));
    for (let y = wl - 8; y < wl; y++) for (let x = x0 - 3; x < x0 + 27; x++) T.px(x, y, at(St, y === wl - 8 ? 5 : 3 + (x > x0 + 22 ? 0.8 : 0)));
    moss(T, x0, 90, x0 + 24, wl, { th: 0.7, seed: k + 2 }); lime(T, x0 - 4, 80, x0 + 28, wl - 8, { th: 0.84 }); }
  tide(T, 0, W, wl - 30, wl); reflect(T, wl - 26 + 8, wl - 0);
  // banded water, then the reflections of the near columns
  quay(T, wl, H - wl); pool(T, 150, 100, 70, 70, 2); shaft(T, 330, 22, wl - 26, 10, -40, 2);
  return T; }

// 6: a pump room: rocking beams on oak A-frames, iron pump barrels on plinths, delivery pipes along a dripping wall
export function pumpRoom() {
  const H = 208, T = new Tx(H), fl = 176;
  ashlar(T, 0, 0, W, fl, 2.6, { bw: 32, bh: 12, seed: 12 }); moss(T, 0, 100, W, fl, { th: 0.76, seed: 5 }); lime(T, 0, 0, W, fl, { th: 0.8, s: 10 });
  // two arched windows of cold light between the engines
  for (const cx of [192, 448]) archHole(T, cx, 56, 20, 100, (x, y) => at(E.sky, 3 + (y < 44 ? 1 : 0) + (x > cx + 6 && y < 60 ? 0.6 : 0)), { t: 6, b: 3.4, n: 7 });
  // header pipe along the wall
  cylH(T, 0, 118, W, 130, Ir, 3, { joints: 64 }); for (let x = 0; x < W; x += 64) { flangeV(T, x - 2, 116, 132, Ir, 3.4); }
  rust(T, 0, 116, W, 132, 0.74, 2);
  for (const ox of [0, 256]) { const cx = ox + 64;
    slab(T, cx - 30, 150, cx + 30, fl, 3.4);                                   // plinth
    cylV(T, cx - 14, 96, cx + 14, 150, Ir, 3, { joints: 0 }); flangeH(T, 98, cx - 17, cx + 17); flangeH(T, 124, cx - 17, cx + 17); flangeH(T, 148, cx - 17, cx + 17);
    rust(T, cx - 14, 96, cx + 14, 150, 0.72, 3);
    cylH(T, cx + 14, 132, cx + 50, 144, Ir, 3, { joints: 0 }); cylV(T, cx + 40, 130, cx + 52, 150, Ir, 3); for (let i = 0; i < 12; i++) for (let j = 0; j < 3; j++) T.px(cx + 42 + (i % 3), 132 + j, at(Vd, 1.4 + (i % 2)));
    // piston rod, link and the rocking beam on its A-frame
    T.rect(cx - 2, 40, 4, 58, at(Ir, 4)); T.rect(cx + 1, 40, 1, 58, at(Ir, 5));
    timber(T, cx - 78, 28, cx + 92, 38, 2.5, true); band(T, cx - 78, 28, cx - 72, 38, Ir, 2.6); band(T, cx + 86, 28, cx + 92, 38, Ir, 2.6);
    for (let y = 38; y < 98; y += 2) if (y % 4 === 0) T.px(cx + 88, y, at(Ir, 3.4));
    for (let y = 38; y < 108; y++) { const d = Math.round((y - 38) * 0.2); for (let i = 0; i < 5; i++) { T.px(cx + 32 - d + i, y, at(Wd, 2 + i * 0.4)); T.px(cx + 36 + d - 4 + i, y, at(Wd, 2.2 + i * 0.4)); } }
    for (let x = cx + 20; x < cx + 52; x++) for (let j = 0; j < 3; j++) T.px(x, 90 + j, at(Wd, j === 0 ? 3.4 : 1.8)); band(T, cx + 30, 36, cx + 38, 42, Ir, 3);
    slab(T, cx + 14, 108, cx + 58, 112, 3.8);
    // counterweight box on the far end
    slab(T, cx + 84, 56, cx + 104, 78, 2.6, Ir); T.rect(cx + 93, 38, 2, 18, at(Ir, 3.6)); rust(T, cx + 84, 56, cx + 104, 78, 0.7, 6); }
  tide(T, 0, W, fl - 14, fl); water(T, fl - 8, fl, { seed: 3 });
  quay(T, fl, H - fl); pool(T, 100, 70, 60, 50, 2);
  return T; }

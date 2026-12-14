// Aqueduct parallax, part D: a keystone frieze, a mill-race flume, settling tanks, culvert outlets, fountain-head spouts, iron trusses.
import { spr } from '../armoury/_parallax_kit.mjs';
import { clone, quay, coping, cylV, cylH, slab, lineT, ringT, flangeV, flangeH, Tx, at, lit, pool, shade, hash, W, bayer, E, St, Dp, Ic, Wt, Mi, Gl, Gr, Lf, Wx, Mb, Ir, Wd, Bk, Bz, Vd, Fl, Mo, Rs, Ea, Sk, Cl, vn, ashlar, tide, moss, lime, weep, archHole, water, reflect, thread, shaft, reed, reedClump, band, timber, bolt, rust, walk, fillAll, gradient, cresset } from './_parallax_kit.mjs';

// 19: a frieze of blind arches: big voussoirs, a keystone on each carrying a little bell, dentils above, a dado below
export function voussoirFrieze() {
  const H = 176, T = new Tx(H), fl = 152;
  ashlar(T, 0, 0, W, fl, 3.2, { bw: 32, bh: 12, seed: 91 });
  for (let x = 0; x < W; x++) { for (let j = 0; j < 6; j++) T.px(x, j, at(St, j === 0 ? 5.4 : j < 4 ? 4 : 1.8)); if ((x >> 2) % 2 === 0) for (let j = 6; j < 11; j++) T.px(x, j, at(St, j === 6 ? 4.8 : 3.2 + (x % 4 === 3 ? 0.6 : 0))); }
  for (let k = 0; k < 8; k++) { const cx = 32 + k * 64;
    archHole(T, cx, 74, 24, 128, (x, y) => at(St, 0.9 + (y - 40) * 0.006 + (x > cx + 12 ? 0.4 : 0)), { t: 13, b: 3.9, n: 9, key: true, rise: 28 });
    // the keystone: a taller block, with a bell cut in it
    for (let y = 74 - 28 - 14; y < 74 - 28 + 2; y++) for (let x = cx - 5; x < cx + 6; x++) T.px(x, y, at(St, y === 74 - 42 ? 5.4 : x > cx + 2 ? 4.6 : x < cx - 3 ? 3 : 3.9));
    spr(T, cx - 3, 74 - 40, ['..aa..', '.abbc.', '.abbc.', 'abbbcc', 'aaaaaa', '..ac..'], { a: at(St, 1.4), b: at(St, 2.4), c: at(St, 3) });
    // water seeps from the foot of the recess into a small lip trough
    T.rect(cx - 24, 128, 48, 6, at(St, 3.6)); for (let x = cx - 24; x < cx + 24; x++) T.px(x, 128, at(St, 5)); thread(T, cx - 1, 100, 127, { w: 2, foam: 4, foot: false, seed: k }); }
  // dado band and plinth
  for (let x = 0; x < W; x++) for (let j = 0; j < 10; j++) T.px(x, 134 + j, at(St, j === 0 ? 5 : j === 9 ? 1.6 : 3.4 - (x % 32 === 0 ? 1.4 : 0)));
  moss(T, 0, 0, W, fl, { th: 0.76, seed: 9 }); lime(T, 0, 0, W, fl, { th: 0.86 }); tide(T, 0, W, fl - 12, fl, { weed: true });
  quay(T, fl, H - fl); return T; }

// 20: a mill-race: a plank launder on oak trestles over the race, stone abutment, leaking joints
export function millRace() {
  const H = 224, T = new Tx(H), wl = 178;
  ashlar(T, 0, 0, W, wl, 2.3, { bw: 32, bh: 12, seed: 95 }); moss(T, 0, 80, W, wl, { th: 0.78, seed: 4, min: 2 });
  water(T, 138, wl, { seed: 17 }); reflect(T, 138, wl);
  // the launder: a box of planks, 30 px deep, running the whole strip at y 62..92
  for (let y = 62; y < 92; y++) for (let x = 0; x < W; x++) { const r = (y - 62) % 10, jx = x % 64; T.px(x, y, at(Wd, r === 0 ? 3.4 : r === 9 ? 0.8 : jx === 0 ? 0.8 : 2 + (hash(Math.floor(x / 16), Math.floor((y - 62) / 10), 5) < 0.2 ? -0.6 : 0.2))); }
  for (let x = 0; x < W; x += 64) { band(T, x - 2, 60, x + 3, 94, Ir, 2.6); bolt(T, x, 70); bolt(T, x, 84); }
  for (let x = 0; x < W; x++) { T.px(x, 60, at(Wd, 4.2)); T.px(x, 61, at(Wd, 3.4)); }
  // trestle bents: two posts, a cap beam, a sill and crossed braces
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128;
    timber(T, cx - 30, 94, cx - 22, 148, 2.2); timber(T, cx + 22, 94, cx + 30, 148, 2.8); timber(T, cx - 36, 92, cx + 36, 100, 2.6, true); timber(T, cx - 34, 144, cx + 34, 152, 2, true);
    lineT(T, cx - 22, 102, cx + 22, 144, 3, Wd, 2.4, { grain: 1 }); lineT(T, cx + 22, 102, cx - 22, 144, 3, Wd, 2.8, { grain: 1 }); bolt(T, cx - 26, 97); bolt(T, cx + 26, 97);
    // the leak at the joint: a thread falling into the race
    thread(T, cx + 58, 93, 148, { w: 2, foam: 4, foot: true, seed: k });
    slab(T, cx - 40, 150, cx + 40, 160, 3.2); }
  tide(T, 0, W, wl - 12, wl); quay(T, wl, H - wl); return T; }

// 21: settling tanks: four stepped basins, each spilling over its lip into the next lower; a high wall closes the run at the seam
export function settlingTanks() {
  const H = 208, T = new Tx(H), fl = 176, lv = [88, 108, 128, 148];
  ashlar(T, 0, 0, W, fl, 2.3, { bw: 32, bh: 12, seed: 101 }); moss(T, 0, 40, W, fl, { th: 0.78, seed: 2, min: 2 });
  for (let k = 0; k < 4; k++) { const x0 = k * 128 + 7, x1 = x0 + 128, ly = lv[k], wallTop = k === 3 ? 56 : ly - 6;
    // tank body: stone box, the water standing at ly, silt-green below
    for (let y = ly; y < fl; y++) for (let x = x0; x < x1 - 14; x++) T.px(x, y, at(Ic, 2.6 - (y - ly) * 0.014 + ((y - ly) % 7 < 2 ? 0.7 : 0)));
    for (let x = x0; x < x1 - 14; x++) { T.px(x, ly, at(Ic, 5.4)); if (hash(x >> 3, k, 3) < 0.45) T.px(x, ly + 1, at(Ic, 4)); }
    // the right wall (and the left lip of the next): a slab with a lit top, water spilling over the low ones
    slab(T, x1 - 14 + (k === 3 ? 0 : 0), wallTop, x1 + 0, fl, 3.4); for (let y = wallTop + 8; y < fl; y += 12) for (let x = x1 - 14; x < x1; x++) T.px(x, y, at(St, 1.6));
    if (k < 3) { thread(T, x1 - 12, ly - 4, lv[k + 1] - 2, { w: 3, foam: 5, foot: true, seed: k }); thread(T, x1 - 7, ly - 4, lv[k + 1] - 2, { w: 3, foam: 3, foot: false, seed: k + 7 }); }
    // iron handrail on the wall tops
    for (let x = x0 + 18; x < x1 - 16; x += 14) { T.rect(x, wallTop - 14 + (k === 3 ? 0 : 0), 2, 12, at(Ir, 3.4)); } for (let x = x0 + 18; x < x1 - 16; x++) { T.px(x, wallTop - 14, at(Ir, 4)); T.px(x, wallTop - 8, at(Ir, 3)); } }
  // an iron ladder at the seam wall
  for (let y = 58; y < fl - 4; y += 10) { T.rect(507, y, 10, 3, at(Ir, 3)); T.px(507, y, at(Ir, 4.6)); } rust(T, 505, 58, 519, fl, 0.8, 4);
  tide(T, 0, W, fl - 14, fl); quay(T, fl, H - fl); coping(T, 0, 6); return T; }

// 22: culvert outlets: rows of round stone-mouthed pipes in the wall, each with an iron collar, a trickle and a lead lip; a trough below
export function culvertPipes() {
  const H = 200, T = new Tx(H), fl = 168;
  ashlar(T, 0, 0, W, fl, 2.8, { bw: 32, bh: 12, seed: 111 }); moss(T, 0, 0, W, fl, { th: 0.76, seed: 6 }); lime(T, 0, 0, W, fl, { th: 0.86 });
  for (let row = 0; row < 2; row++) for (let k = 0; k < 8; k++) { const cx = 32 + k * 64 + (row ? 0 : 32 - 32), cy = row ? 118 : 56, r = row ? 18 : 15; const cxx = row ? cx : cx + 32;
    // dressed stone surround, iron collar, dark bore with a near-black centre
    ringT(T, cxx, cy, r + 3, r + 9, St, 3.8); ringT(T, cxx, cy, r, r + 3, Ir, 2.6); rust(T, cxx - r - 3, cy - r - 3, cxx + r + 3, cy + r + 3, 0.78, k);
    for (let y = cy - r; y <= cy + r; y++) for (let x = cxx - r; x <= cxx + r; x++) { const d = Math.hypot(x + 0.5 - cxx, y + 0.5 - cy); if (d < r) T.px(x, y, at(St, 0.2 + (d < r * 0.55 ? 0 : 0.6) + (x > cxx && y < cy ? 0.3 : 0))); }
    // lead lip under the mouth and the thread from it into the trough or the next row
    const lip = cy + r + 4; for (let x = cxx - 6; x < cxx + 7; x++) { T.px(x, lip, at(Ir, 4.6)); T.px(x, lip + 1, at(Ir, 2.4)); }
    if ((k + row) % 2 === 0) thread(T, cxx - 1, lip + 2, row ? fl - 6 : 98, { w: 2, foam: 2, foot: row === 1, seed: k + row * 8 }); }
  for (let k = 0; k < 8; k++) { const cx = 32 + k * 64 + 32; if (k % 2 === 0) T.px(cx, 100, at(Ic, 5)); }
  // the trough: stone, with an iron end cap every 128; water standing in it
  for (let y = fl - 12; y < fl; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y === fl - 12 ? 5.2 : y < fl - 8 ? 4 : 3));
  for (let x = 0; x < W; x++) { T.px(x, fl - 11, at(Ic, 4)); T.px(x, fl - 10, at(Ic, 2.8)); T.px(x, fl - 9, at(Ic, 2)); }
  for (let x = 0; x < W; x += 128) { band(T, x, fl - 14, x + 5, fl, Ir, 2.8); }
  tide(T, 0, W, fl - 40, fl - 12); quay(T, fl, H - fl); return T; }

// 23: the fountain head: four water-god masks in a carved wall, each pouring a clean thread into a round-lipped basin
export function fountainSpouts() {
  const H = 216, T = new Tx(H), fl = 184;
  ashlar(T, 0, 0, W, fl, 3.3, { bw: 32, bh: 12, seed: 121 });
  const mask = ['..aaaaaa..', '.abbbbbbc.', 'abbbbbbbbc', 'abdbbbbdbc', 'abbbbbbbbc', 'abbbeebbbc', '.abbeeebc.', '.abbddddc.', '..abdddc..', '...accc...'];
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128;
    // a niche with an arched head, carved with a pale lime edge; the mask sits in it at belt height
    archHole(T, cx, 70, 30, 150, (x, y) => at(St, 1.4 + (y - 40) * 0.004 + (x > cx + 14 ? 0.5 : 0)), { t: 9, b: 4, n: 9, key: true });
    // the mask: a big stone face, eyes and open mouth, drawn 3x so it reads (each cell 2x2)
    for (let j = 0; j < mask.length; j++) for (let i = 0; i < mask[j].length; i++) { const ch = mask[j][i]; if (ch === '.') continue; const col = { a: at(St, 2.4), b: at(St, 4), c: at(St, 5), d: at(St, 1.2), e: at(Dp, 0.4) }[ch]; T.rect(cx - 15 + i * 3, 86 + j * 3, 3, 3, col); }
    // the mouth is a hole: a lead pipe lip and the thread dropping to the basin
    for (let x = cx - 4; x < cx + 5; x++) { T.px(x, 116, at(Ir, 4.4)); T.px(x, 117, at(Ir, 2.2)); }
    thread(T, cx - 1, 118, 154, { w: 3, foam: 6, foot: true, seed: k });
    // basin: a stone trough with a rolled lip, water standing in it
    for (let y = 150; y < 176; y++) for (let x = cx - 36; x < cx + 36; x++) { const r = y - 150, ex = Math.abs(x + 0.5 - cx); if (r > 10 && ex > 36 - (r - 10) * 0.5) continue; T.px(x, y, at(St, r === 0 ? 5.4 : r < 3 ? 4.6 : r < 8 ? 3.6 - (x < cx - 20 ? 0.8 : 0) + (x > cx + 26 ? 0.8 : 0) : 2.6 - (r - 8) * 0.12)); }
    for (let x = cx - 32; x < cx + 32; x++) { T.px(x, 152, at(Ic, 4.6)); T.px(x, 153, at(Ic, 3)); if (hash(x >> 2, k, 5) < 0.4) T.px(x, 151, at(Ic, 6)); } thread(T, cx - 1, 118, 154, { w: 3, foam: 6, foot: true, seed: k });
    moss(T, cx - 38, 150, cx + 38, 176, { th: 0.72, seed: k + 4 }); }
  moss(T, 0, 0, W, fl, { th: 0.78, seed: 2 }); lime(T, 0, 0, W, fl, { th: 0.86 }); tide(T, 0, W, fl - 10, fl); quay(T, fl, H - fl); coping(T, 0, 8); return T; }

// 24: rusted ironwork: Warren trusses over a dark channel, riveted booms, a lamp hung from the centre of each span
export function ironTrusses() {
  const H = 224, T = new Tx(H), wl = 178;
  gradient(T, 0, wl, St, 0.3, 1.3, 6);
  for (let k = 0; k < 8; k++) { const cx = 32 + k * 64; archHole(T, cx, 104, 22, 156, (x, y) => at(St, 0.2), { t: 5, b: 1.8, n: 7 }); }
  water(T, 150, wl, { seed: 41, tone: 0.2 }); reflect(T, 150, wl);
  // stone piers carry the trusses: two per strip
  for (let k = 0; k < 4; k++) { const px = k * 128 - 12; slab(T, px, 62, px + 24, 156, 3.2); for (let y = 66; y < 156; y += 12) for (let x = px; x < px + 24; x++) T.px(x, y, at(St, 1.6)); slab(T, px - 4, 56, px + 28, 64, 3.8); }
  for (let k = 0; k < 4; k++) { const x0 = k * 128 + 12, x1 = x0 + 104, yt = 36, yb = 74;
    // booms: top and bottom I-beams (a lit flange, a web, a shaded flange)
    for (const [y, h] of [[yt, 6], [yb, 6]]) for (let j = 0; j < h; j++) for (let x = x0 - 8; x < x1 + 8; x++) T.px(x, y + j, at(Ir, j === 0 ? 4.6 : j === h - 1 ? 1.6 : 2.8));
    for (let i = 0; i <= 8; i++) { const x = x0 + i * 13; lineT(T, x, yt + 6, x, yb, 3, Ir, 3); if (i < 8) lineT(T, x, i % 2 ? yb : yt + 6, x + 13, i % 2 ? yt + 6 : yb, 3, Ir, 3.2); for (const y of [yt + 8, yb - 3]) { T.px(x + 1, y, at(Ir, 5)); } }
    rust(T, x0 - 8, yt, x1 + 8, yb + 6, 0.72, k + 3);
    // lamp on a chain from the bottom boom
    const lx = (x0 + x1) / 2; for (let y = yb + 6; y < yb + 18; y++) T.px(lx, y, at(Ir, y % 3 ? 3 : 4.4)); for (let j = 0; j < 8; j++) for (let i = -3; i <= 3; i++) if (Math.abs(i) <= 3 - (j > 5 ? 1 : 0)) T.px(lx + i, yb + 18 + j, at(j < 2 ? Ir : Fl, j < 2 ? 3 : 2 + (j > 3 ? 1.4 : 0.2))); T.rect(lx - 3, yb + 26, 7, 2, at(Ir, 2)); }
  moss(T, 0, 56, W, 156, { th: 0.8, seed: 3 }); tide(T, 0, W, 150, 156, { weed: false });
  quay(T, wl, H - wl); pool(T, 100, 100, 60, 40, 2); return T; }

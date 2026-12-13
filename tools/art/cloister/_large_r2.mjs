// Cloister large pieces, round 2 repaints (replace the painter of the same key; see large.mjs).
import { Img, Shape, render, idx, hash, E, Z, Wd, I, Ea, DP, done, bx, cy, cH, ba, rod, ringF, hoop, rivets, M, BZ, VG, GR, LV, WT, veins, moss, lf, blade, bloom, chainV, cord, mblock, fluted, capital, falls, pool, block, postV } from './_large_kit.mjs';
import { ITEMS as OLDB } from './_large_b.mjs';
const GV = E.glassV;

// a tomb chest 44 px high with a helmed knight lying on the lid: pillow, crossed hands, sword along the side, hound at his feet
export function sarcophagus() {
  const W = 180, H = 66, img = new Img(W, H);
  mblock(img, 2, 60, 176, 6, 4, { veins: false }); img.hline(2, 177, 60, M[6]);
  mblock(img, 6, 28, 168, 32, 5, { seed: 5, moss: 0.2 });
  // five panels, each a recessed field with a heater shield bearing a bell
  for (let k = 0; k < 5; k++) { const x = 12 + k * 32; mblock(img, x, 33, 26, 22, 3, { veins: false }); img.hline(x + 1, x + 24, 34, M[1]);
    for (let y = 37; y < 52; y++) { const hw = y < 44 ? 7 : Math.max(1, 7 - (y - 44) * 0.9); for (let xx = Math.round(x + 13 - hw); xx < Math.round(x + 13 + hw); xx++) img.px(xx, y, M[Math.max(2, 5 + (xx > x + 13 ? 1 : 0) + (y === 37 || Math.abs(xx - x - 13) > hw - 1.2 ? 1 : 0))]); }
    for (const [dx, dy, t] of [[0, 0, 7], [-1, 1, 3], [0, 1, 6], [1, 1, 3], [-2, 3, 3], [-1, 3, 6], [0, 3, 6], [1, 3, 5], [2, 3, 3]]) img.px(x + 13 + dx, 40 + dy, M[t]); img.px(x + 13, 44, M[2]); }
  // lid: heavy moulded slab, overhanging
  mblock(img, 0, 22, 180, 6, 6, { veins: false }); img.hline(0, 179, 22, M[7]); img.hline(0, 179, 27, M[2]);
  // effigy
  const sh = new Shape(W, H);
  sh.rect(10, 18, 26, 4, 1);                                                        // pillow
  sh.ell(24, 13, 8, 7, 2); sh.rect(15, 15, 18, 5, 3);                                // bascinet and mail collar
  sh.poly([[36, 18], [38, 11], [48, 7], [70, 8], [86, 12], [88, 22], [36, 22]], 4);  // surcoat over the breastplate
  sh.rect(88, 14, 44, 8, 5); sh.ell(112, 13, 6, 3, 5); sh.rect(132, 16, 12, 6, 6);   // legs, knee, feet
  sh.ell(60, 6, 10, 3, 7);                                                           // crossed hands
  sh.ell(156, 15, 11, 5, 8); sh.ell(169, 10, 5, 4.5, 8); sh.poly([[165, 4], [170, 4], [171, 10], [166, 8]], 9);   // hound
  render(img, sh, { 1: bx(E.carpet, 2), 2: ba(M, 5), 3: cH(M, 4), 4: cH(M, 6), 5: cH(M, 5), 6: bx(M, 5), 7: cy(M, 6), 8: cy(M, 5), 9: cy(M, 4) });
  img.hline(11, 35, 19, E.gold[1]); img.px(22, 11, M[1]); img.px(23, 11, M[1]); img.px(24, 11, M[1]); img.hline(22, 28, 14, M[1]); img.vline(29, 8, 16, M[3]);   // visor slit and a ridge
  img.hline(18, 30, 8, M[7]); img.hline(40, 85, 22, M[2]); for (let x = 40; x < 86; x += 8) img.vline(x, 12, 21, M[3]);
  img.hline(52, 68, 5, M[3]); for (let x = 54; x < 68; x += 3) img.px(x, 6, M[2]);   // fingers
  for (let x = 90; x < 130; x += 10) img.vline(x, 15, 21, M[2]); img.hline(88, 131, 14, M[7]);
  // the sword: a straight blade along his flank, cross-guard and pommel at the breast
  rod(img, 44, 23, 128, 23, E.iron, 4, 2); img.vline(44, 17, 24, BZ[4]); img.vline(45, 17, 24, BZ[3]); img.px(40, 22, BZ[5]); img.px(41, 22, BZ[4]);
  img.px(160, 10, M[1]); img.px(161, 9, M[2]); img.hline(150, 162, 12, M[7]); img.px(172, 9, M[1]); img.hline(168, 173, 11, M[3]);
  veins(img, 6, 22, 168, 38, 3, 4); moss(img, 0, 50, 180, 16, 3, 0.4);
  return { img: done(img) };
}

// a pointed arch between x0 and x1 (inclusive spans), spring y, ring thickness t
function pointedArch(img, x0, x1, sy, t, b = 5) {
  const s = x1 - x0, cx = (x0 + x1) / 2, rise = Math.round(s * 0.866);
  for (let y = sy - rise - 1; y <= sy; y++) for (let x = x0; x <= x1; x++) { const left = x + 0.5 < cx, px = left ? x1 : x0, d = Math.hypot(x + 0.5 - px, y + 0.5 - sy); if (d > s || d < s - t) continue;
    const l = (x + 0.5 - px) * (left ? -1 : 1); const lit = (x - y) / 40; img.px(x, y, M[Math.max(2, Math.min(7, b + (d > s - 1.5 ? 1 : d < s - t + 1.5 ? -1 : 0) + (!left && d > s - t * 0.5 ? 1 : 0)))]); }
  // cusps: two small points hung inside the arch
  for (const sx of [-1, 1]) for (let k = 0; k < 6; k++) img.px(Math.round(cx + sx * (s * 0.22 + k * 0.6)), Math.round(sy - rise + t + 6 + k * (1 - Math.abs(k - 2) * 0.1) * 0 + k * 1.2), M[sx > 0 ? 6 : 3]);
}

// a canopy tomb: a 42 px chest and slab with a lady lying on it, four clustered piers carrying three pointed arches, a cornice with quatrefoils and pinnacles
export function canopyTomb() {
  const W = 190, H = 200, img = new Img(W, H);
  mblock(img, 8, 190, 174, 10, 5, { veins: false, moss: 0.3 }); mblock(img, 14, 166, 162, 24, 5, { seed: 3, moss: 0.2 }); mblock(img, 10, 158, 170, 8, 6, { veins: false }); img.hline(10, 179, 158, M[7]);
  for (let k = 0; k < 5; k++) { const cx = 38 + k * 28; for (const [dx, dy] of [[-3, 0], [3, 0], [0, -3], [0, 3]]) for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5) img.px(cx + dx + i, 178 + dy + j, M[1]); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 4) img.px(cx + i, 178 + j, M[i - j > 1 ? 6 : 4]); }
  ladyEffigy(img, 30, 158);
  // spandrel wall over the piers, three pointed arches cut into it with a dark vault behind, piers carrying them
  const px = [14, 62, 118, 166], spans = [[29, 62], [77, 118], [133, 166]];
  mblock(img, 14, 56, 167, 46, 4, { seed: 9, course: 8, jw: 24, moss: 0.2 });
  for (const [a, b] of spans) for (let y = 56; y < 158; y++) for (let x = a; x <= b; x++) { const s = b - a, left = x + 0.5 < (a + b) / 2, p = left ? b : a; if ((y >= 100 || Math.hypot(x + 0.5 - p, y + 0.5 - 100) < s - 1) && (y < 136 || !img.a(x, y))) img.px(x, y, E.deep[y < 120 ? 2 : 1]); }
  for (const x of px) { for (const dx of [0, 5, 10]) fluted(img, x + dx, 100, 5, 58, 5); mblock(img, x - 2, 154, 19, 5, 5, { veins: false }); capital(img, x + 7, 93, 19, 5); }
  for (const [a, b] of spans) pointedArch(img, a, b, 100, 7, 5);
  // cornice and frieze of quatrefoils above, a row of crockets; a pinnacle on every pier
  mblock(img, 8, 40, 174, 7, 6, { veins: false }); img.hline(8, 181, 40, M[7]); mblock(img, 12, 47, 166, 9, 4, { seed: 8 });
  for (let x = 20; x < 176; x += 14) for (const [dx, dy] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) img.px(x + dx + i, 51 + dy + j, M[1]);
  for (let x = 12; x < 178; x += 6) { img.px(x, 38, M[6]); img.px(x + 1, 37, M[7]); img.px(x, 37, M[5]); }
  for (const x of px) { const cx = x + 7; for (let y = 0; y < 40; y++) { const hw = 1 + y * 0.16 + (y > 33 ? 3 : 0); for (let xx = Math.round(cx - hw); xx < Math.round(cx + hw); xx++) img.px(xx, y, M[Math.max(2, 5 + (xx > cx ? 2 : xx < cx - 1 ? -1 : 1))]); } for (let k = 0; k < 4; k++) { img.px(cx - 4, 8 + k * 7, M[6]); img.px(cx + 4, 8 + k * 7, M[6]); } img.px(cx, 0, M[7]); }
  veins(img, 14, 166, 162, 24, 6, 4); moss(img, 8, 170, 174, 30, 6, 0.4);
  return { img: done(img) };
}

// florets in a tapered raceme: a green stalk, then rows of small florets that narrow to a tip; uneven lengths
export function raceme(img, cx, y0, len, seed) {
  for (let j = 0; j < 4; j++) img.px(cx, y0 + j, GR[3]); img.px(cx + 1, y0, GR[4]);
  for (let j = 4; j < len; j++) { const v = (j - 4) / (len - 4), hw = Math.max(0.6, 3.6 * Math.sin(Math.min(1, v * 2.6 + 0.2) * 1.5) * (1 - v * 0.7)), off = Math.round(Math.sin(j * 0.13 + seed) * 1);
    for (let i = Math.round(-hw); i < Math.round(hw + 0.4); i++) { const x = cx + off + i, cell = hash((x + (j >> 1)) >> 1, j >> 1, seed), u = (i + hw) / (2 * hw); const t = cell > 0.7 ? 5 : u > 0.55 ? 4 : cell < 0.2 ? 2 : 3; img.px(x, y0 + j, GV[Math.min(5, t - (v > 0.85 ? 1 : 0))]); } }
  lf(img, cx - 3, y0 + 1, 4, GR); lf(img, cx + 2, y0 + 2, 3, GR);
}

// the pergola: seat 26 px, racemes short enough that their tips stay above 90 px over the floor
export function pergolaBench() {
  const W = 192, H = 150, img = new Img(W, H);
  for (const x of [6, 172]) { mblock(img, x - 3, 136, 20, 14, 4, { veins: false, moss: 0.4 }); postV(img, x, 24, 14, 112, Wd, 3, { grain: (i, j) => (hash(i, j >> 3, 2) > 0.8 ? -1 : 0) }); for (const y of [30, 70, 112]) img.hline(x, x + 13, y, Wd[1]); }
  postV(img, 92, 28, 10, 108, Wd, 2); mblock(img, 88, 138, 18, 12, 4, { veins: false });
  block(img, 0, 16, 192, 10, Wd, 4, { hi: 1 }); for (let x = 4; x < 188; x += 5) img.px(x, 18, Wd[5]); img.hline(0, 191, 25, Wd[1]);
  for (let x = 8; x < 186; x += 20) { block(img, x, 8, 8, 8, Wd, 3, { hi: 1 }); img.px(x + 3, 12, Wd[1]); }
  for (let x = 0; x < 192; x += 4) { img.hline(x, x + 2, 6, Wd[3]); img.hline(x, x + 2, 7, Wd[2]); }
  for (let y = 26; y < 136; y++) { const x = Math.round(10 + Math.sin(y * 0.16) * 6); img.px(x, y, E.bark[3]); img.px(x + 1, y, E.bark[4]); img.px(x - 1, y, E.bark[2]); }
  for (let y = 0; y < 24; y++) for (let x = 0; x < 192; x++) { const top = 3 + Math.round(Math.sin(x * 0.11) * 3 + Math.sin(x * 0.31) * 1.5); if (y < top) continue; const c = hash(x >> 1, y >> 1, 4); if (c < 0.12 + (y > 18 ? 0.35 : 0)) continue; img.px(x, y, c > 0.84 ? GR[5] : c > 0.5 ? GR[4] : GR[3]); }
  // racemes of unequal lengths, 16 to 38 px, hung from the beam: tips at 90 px or more over the floor
  for (let k = 0; k < 22; k++) { const cx = 10 + Math.round(k * 8.2 + hash(k, 2) * 3); if (cx > 160 && cx < 176) continue; raceme(img, cx, 22, 16 + Math.round(hash(k, 5) * 22), k + 1); }
  // bench: seat top 26 px over the floor, scrolled ends, a solid low back
  for (const x of [48, 128]) mblock(img, x, 128, 16, 22, 5, { seed: x, moss: 0.4 });
  mblock(img, 44, 122, 104, 6, 6, { veins: false }); img.hline(44, 147, 122, M[7]); veins(img, 44, 122, 104, 6, 3, 2);
  mblock(img, 50, 90, 92, 5, 6, { veins: false }); for (let x = 54; x < 138; x += 7) fluted(img, x, 95, 4, 27, 5);
  mblock(img, 46, 88, 6, 36, 5, { veins: false }); mblock(img, 140, 88, 6, 36, 5, { veins: false });
  for (const x of [70, 90, 110]) { img.px(x, 121, GV[4]); img.px(x + 1, 121, GV[3]); img.px(x + 2, 120, GV[4]); }
  moss(img, 44, 128, 104, 22, 4, 0.5);
  return { img: done(img) };
}

// the well with its curb cut to 38 px
export function windlassWell() {
  const old = OLDB.find((i) => i.k === 'windlass_well').paint().img || OLDB.find((i) => i.k === 'windlass_well').paint();
  const cut = 10, y0 = 148, o = new Img(old.w, old.h - cut);
  for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) o.px(x, y, old.get(x, y < y0 ? y : y + cut));
  return { img: o };
}

// the lily pool: flat green pads on the waterline, low open white flowers, a green frog on a pad, irises with sword leaves, four cattails
export function lilyPool() {
  const W = 216, H = 96, img = new Img(W, H);
  mblock(img, 0, 76, 20, 20, 5, { seed: 2, moss: 0.4 }); mblock(img, 196, 76, 20, 20, 5, { seed: 3, moss: 0.4 }); img.hline(0, 19, 76, M[7]); img.hline(196, 215, 76, M[7]);
  for (let y = 78; y < 96; y++) for (let x = 20; x < 196; x++) { const v = (y - 78) / 18, h = hash(x >> 2, y, 5); img.px(x, y, v < 0.15 ? (h > 0.55 ? E.glass[4] : WT[3]) : v < 0.45 ? WT[2] : v < 0.8 ? WT[1] : WT[0]); }
  for (let x = 24; x < 192; x += 11 + (x % 4)) img.hline(x, x + 3 + (x % 3), 80 + (x % 2), E.glass[5]);
  // pads: flat lenses lying on the water, a bright rim
  const pads = [[28, 16], [50, 20], [80, 14], [100, 24], [134, 18], [158, 20], [182, 12]];
  for (const [x, w] of pads) { for (let i = 0; i < w; i++) { img.px(x + i, 77, GR[i > w * 0.5 ? 4 : 3]); if (i > 1 && i < w - 1) img.px(x + i, 78, GR[2]); } img.px(x + (w >> 1), 77, LV[3]); img.px(x + (w >> 1) + 1, 77, LV[3]); }
  // low open flowers: a fan of pointed petals lying open, a gold heart
  for (const [x, s] of [[58, 1], [108, 2], [140, 3], [166, 4]]) { for (let k = -4; k <= 4; k++) { const hgt = 4 - Math.abs(k) * 0.55; for (let j = 0; j < Math.round(hgt); j++) img.px(x + k, 76 - j, E.wax[k > 0 ? 2 : j === 0 ? 0 : 1]); } img.px(x, 74, E.gold[3]); img.px(x + 1, 74, E.gold[2]); img.px(x - 3, 73, E.wax[2]); img.px(x + 3, 73, E.wax[2]); }
  // the frog: green, squatting on the big pad at 100, two bulging eyes, a pale throat, hind legs folded
  for (let j = -4; j <= 0; j++) for (let i = -6; i <= 6; i++) if (i * i / 36 + (j + 0.5) * (j + 0.5) / 20 <= 1) img.px(112 + i, 76 + j - 0, GR[Math.max(2, 4 + (j < -2 ? 1 : 0) + (i > 2 ? 1 : 0) - (j > -1 ? 1 : 0))]);
  img.px(108, 71, GR[5]); img.px(109, 71, GR[5]); img.px(115, 71, GR[5]); img.px(116, 71, GR[5]); img.px(109, 71, DP[0]); img.px(116, 71, DP[0]); img.hline(110, 114, 75, E.wax[1]); img.hline(116, 119, 76, GR[3]); img.px(106, 76, GR[3]);
  // cattails: four tall stalks with brown sausage heads, and sword-leaved irises with violet flowers
  for (const [x, len] of [[6, 76], [13, 64], [180, 0], [22, 70]]) { if (!len) continue; for (let y = 76 - len; y < 77; y++) { img.px(x, y, GR[3]); img.px(x + 1, y, GR[4]); } for (let j = 0; j < 9; j++) { img.px(x, 76 - len - j + 2, Ea[3]); img.px(x + 1, 76 - len - j + 2, Ea[4]); img.px(x - 1, 76 - len - j + 2, j > 0 && j < 8 ? Ea[2] : 0); } img.vline(x + 1, 76 - len - 8, 76 - len - 6, GR[4]); blade(img, x + 3, 76, 24, 1, GR, 3, 2); }
  for (const x of [34, 190]) { for (let k = 0; k < 4; k++) blade(img, x - 3 + k * 3, 76, 22 + k * 2, (k % 2 ? 1 : -1) * 0.7, GR, 4, 2); for (let y = 36; y < 76; y++) img.px(x + 1, y, GR[3]); for (const [dx, dy] of [[-4, 6], [4, 6], [0, 0]]) for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5) img.px(x + 1 + dx + i, 34 + dy + j, GV[3 + (i > 0 ? 1 : 0)]); img.px(x + 1, 38, E.gold[3]); }
  veins(img, 0, 76, 216, 20, 4, 3);
  return { img: done(img) };
}

// ---- round 2: recumbent effigies that read. Both lie on a lid whose top is row gy; heads at the left, feet at the right.
// a banded fill of the figure between x0 and x1: top(x) gives the top row, tone(x, y) the ramp index
function body(img, x0, x1, gy, top, tone) { for (let x = x0; x < x1; x++) { const t = Math.round(top(x)); for (let y = t; y < gy; y++) img.px(x, y, M[Math.max(1, Math.min(7, tone(x, y, t)))]); } }
// a small dog lying on its belly, side-on, facing right: body, head raised with an ear and a muzzle, a curled tail
function dog(img, x, gy, up = 0) {
  body(img, x, x + 16, gy, (u) => gy - 6 - Math.sin((u - x) / 16 * Math.PI) * 1.5 - up, (u, y, t) => 4 + (y === t ? 2 : y - t < 3 ? 1 : 0) + (u > x + 11 ? 1 : 0) - (y > gy - 2 ? 1 : 0));
  body(img, x + 14, x + 22, gy, (u) => gy - 11 - up + (u - x - 14) * 0.3, (u, y, t) => 5 + (y === t ? 2 : 0) + (u > x + 18 ? 1 : 0) - (y > gy - 3 ? 2 : 0));
  img.rect(x + 12, gy - 10 - up, 3, 6, M[3]); img.px(x + 12, gy - 11 - up, M[3]);                      // the ear, folded
  img.px(x + 19, gy - 10 - up, M[1]); img.px(x + 22, gy - 8 - up, M[2]); img.px(x + 22, gy - 7 - up, M[2]); // eye, nose
  for (let k = 0; k < 4; k++) img.px(x - 1 - k, gy - 7 - k + (k > 2 ? 1 : 0), M[5 - (k > 1 ? 1 : 0)]);     // the tail
  img.hline(x + 17, x + 22, gy - 1, M[6]); img.hline(x + 4, x + 8, gy - 1, M[6]);
}
export function knightEffigy(img, x, gy) {
  body(img, x, x + 24, gy, () => gy - 4, (u, y, t) => 4 + (y === t ? 2 : 0) + (u > x + 18 ? 1 : 0));             // the pillow
  for (const px of [x, x + 23]) { img.px(px, gy - 1, E.gold[1]); img.px(px, gy, E.gold[2]); }
  // helm: a domed bascinet with a visor slit and a pointed brim, then the gorget of mail
  body(img, x + 5, x + 20, gy - 4, (u) => gy - 13 + Math.pow(Math.abs(u - x - 12.5) / 7.5, 2.2) * 5, (u, y, t) => 5 + (y - t < 2 ? 2 : 0) + (u > x + 14 ? 1 : 0) - (y > gy - 6 ? 1 : 0));
  img.hline(x + 8, x + 17, gy - 8, M[1]); img.hline(x + 9, x + 16, gy - 7, M[2]); img.vline(x + 12, gy - 12, gy - 9, M[3]); img.px(x + 4, gy - 8, M[6]);
  body(img, x + 20, x + 29, gy, (u) => gy - 8, (u, y) => 4 + ((u + y) % 2 ? 1 : 0) - (y > gy - 3 ? 1 : 0));   // the gorget
  // breastplate with a ridge and a belt, then a long surcoat skirt
  body(img, x + 29, x + 60, gy, (u) => gy - 13 + Math.pow(Math.abs(u - x - 42) / 14, 2.5) * 4, (u, y, t) => 5 + (y - t < 2 ? 2 : 0) + (u > x + 50 ? 1 : 0) - (y > gy - 3 ? 1 : 0));
  img.vline(x + 43, gy - 11, gy - 1, M[3]); img.vline(x + 44, gy - 11, gy - 1, M[7]); img.hline(x + 29, x + 59, gy - 4, M[2]); img.hline(x + 29, x + 59, gy - 3, M[7]); img.rect(x + 42, gy - 5, 4, 3, BZ[4]);
  body(img, x + 60, x + 82, gy, (u) => gy - 8, (u, y, t) => 3 + (y === t ? 2 : 0) + ((u - x) % 5 === 0 ? -1 : 0) + (u > x + 74 ? 1 : 0)); for (let u = x + 62; u < x + 82; u += 5) img.vline(u, gy - 7, gy - 1, M[2]);
  // legs: thighs, a knee cop each, greaves with a ridge, pointed sabatons
  body(img, x + 82, x + 100, gy, (u) => gy - 9, (u, y, t) => 5 + (y - t < 2 ? 2 : 0) - (y > gy - 3 ? 1 : 0));
  body(img, x + 98, x + 106, gy, (u) => gy - 11 + Math.abs(u - x - 102) * 0.5, (u, y, t) => 6 + (y === t ? 1 : 0) - (u < x + 100 ? 1 : 0));
  body(img, x + 106, x + 126, gy, (u) => gy - 8, (u, y, t) => 5 + (y - t < 2 ? 2 : 0) - (y > gy - 3 ? 1 : 0)); img.hline(x + 106, x + 125, gy - 5, M[7]); img.hline(x + 106, x + 125, gy - 3, M[2]); for (let u = x + 110; u < x + 126; u += 6) img.vline(u, gy - 7, gy - 1, M[3]);
  body(img, x + 126, x + 140, gy, (u) => gy - 5 + (u - x - 126) * 0.25, (u, y, t) => 5 + (y === t ? 2 : 0) - (y > gy - 2 ? 1 : 0));
  // hands crossed on the hilt of the sword laid down the body, blade along the legs
  body(img, x + 46, x + 58, gy - 12, (u) => gy - 17 + Math.abs(u - x - 52) * 0.3, (u, y, t) => 6 + (y === t ? 1 : 0) - (u < x + 49 ? 1 : 0)); for (let u = x + 48; u < x + 58; u += 3) img.vline(u, gy - 16, gy - 13, M[3]);
  img.vline(x + 45, gy - 16, gy - 9, BZ[5]); img.vline(x + 45, gy - 19, gy - 17, BZ[5]); img.px(x + 46, gy - 19, BZ[6]); img.px(x + 44, gy - 9, BZ[4]); img.px(x + 44, gy - 16, BZ[4]);
  rod(img, x + 59, gy - 9, x + 128, gy - 8, I, 5, 2);
  dog(img, x + 144, gy);
}
export function ladyEffigy(img, x, gy) {
  body(img, x, x + 24, gy, () => gy - 4, (u, y, t) => 5 + (y === t ? 2 : 0) + (u > x + 18 ? 1 : 0));
  for (const px of [x, x + 23]) { img.px(px, gy - 1, E.gold[1]); img.px(px, gy, E.gold[2]); }
  // head in a wimple and veil: an oval face, the veil falling to the shoulder
  body(img, x + 5, x + 20, gy - 4, (u) => gy - 12 + Math.pow(Math.abs(u - x - 12.5) / 7.5, 2.2) * 4, (u, y, t) => 6 + (y - t < 1 ? 1 : 0) - (u < x + 8 ? 1 : 0));
  for (let u = x + 7; u < x + 18; u++) img.px(u, gy - 8, M[3]); img.px(x + 9, gy - 7, M[1]); img.px(x + 10, gy - 7, M[1]); img.px(x + 14, gy - 7, M[1]); img.px(x + 8, gy - 5, M[2]); img.vline(x + 20, gy - 9, gy - 3, M[3]);
  // bodice with a shoulder line, joined hands raised at the breast, then the long gown with fold lines to the hem
  body(img, x + 20, x + 40, gy, (u) => gy - 9 - Math.sin((u - x - 20) / 20 * Math.PI) * 2, (u, y, t) => 6 + (y - t < 2 ? 1 : 0) - (y > gy - 3 ? 1 : 0));
  body(img, x + 30, x + 38, gy - 8, (u) => gy - 15 + Math.abs(u - x - 34) * 0.4, (u, y, t) => 7 - (u < x + 32 ? 1 : 0)); img.vline(x + 34, gy - 14, gy - 9, M[3]);
  body(img, x + 40, x + 100, gy, (u) => gy - 9 + (u - x - 40) * 0.03, (u, y, t) => { const f = Math.floor((u - x) / 3) % 4; return 5 + (f === 0 ? -2 : f === 1 ? 1 : f === 2 ? 2 : 0) + (y === t ? 1 : 0) - (y > gy - 2 ? 1 : 0); });
  for (let u = x + 44; u < x + 100; u += 6) img.vline(u, gy - 7, gy - 2, M[2]);
  img.hline(x + 40, x + 99, gy - 5, M[6]);                        // the girdle's tail line
  body(img, x + 100, x + 108, gy, (u) => gy - 3, () => 6);        // pointed shoes
  dog(img, x + 110, gy);
}
export function sarcophagus2() {
  const W = 184, H = 66, img = new Img(W, H);
  mblock(img, 2, 60, 180, 6, 4, { veins: false }); img.hline(2, 181, 60, M[6]);
  mblock(img, 6, 28, 172, 32, 5, { seed: 5, moss: 0.2 });
  for (let k = 0; k < 5; k++) { const x = 12 + k * 33; mblock(img, x, 33, 26, 22, 3, { veins: false }); img.hline(x + 1, x + 24, 34, M[1]);
    for (let y = 37; y < 52; y++) { const hw = y < 44 ? 7 : Math.max(1, 7 - (y - 44) * 0.9); for (let xx = Math.round(x + 13 - hw); xx < Math.round(x + 13 + hw); xx++) img.px(xx, y, M[Math.max(2, 5 + (xx > x + 13 ? 1 : 0) + (y === 37 || Math.abs(xx - x - 13) > hw - 1.2 ? 1 : 0))]); }
    for (const [dx, dy, t] of [[0, 0, 7], [-1, 1, 3], [0, 1, 6], [1, 1, 3], [-2, 3, 3], [-1, 3, 6], [0, 3, 6], [1, 3, 5], [2, 3, 3]]) img.px(x + 13 + dx, 40 + dy, M[t]); img.px(x + 13, 44, M[2]); }
  mblock(img, 0, 22, 184, 6, 6, { veins: false }); img.hline(0, 183, 22, M[7]); img.hline(0, 183, 27, M[2]);
  knightEffigy(img, 10, 22);
  veins(img, 6, 22, 172, 38, 3, 4); moss(img, 0, 50, 184, 16, 3, 0.4);
  return { img: done(img) };
}

// bgobj part C (21 to 30)
// 21 bronze_doors    200x210  the great pair of bronze doors in a pointed arch: lily and bell panels, studs, ring pulls, verdigris, three steps
// 22 garden_bridge   340x130  a hump-backed marble footbridge over a rill, balustrade, urned piers, the arch reflected
// 23 grotto_nymph    210x230  a rusticated grotto niche, a shell hood, a nymph pouring from an urn into a shell basin
// 24 dovecote        124x250  a round stone dovecote: pigeonholes in rows on landing ledges, a lantern cone roof, a low door
// 25 ancient_yew     290x250  a vast yew: a fluted, hollowed trunk, a domed crown, a ring bench of marble round its foot
// 26 weeping_willow  300x300  a great willow: a leaning trunk and a curtain of strands to the ground
// 27 buried_head     270x180  a colossal head sunk to the neck in the earth, in profile, brow cracked, ivy in the hair
// 28 lily_pool       400x110  a long pool with a moulded coping, floating pads and blooms, urns on the piers at each end
// 29 reader_pulpit   130x210  a stone reader's pulpit corbelled from a wall, an enclosed stair, a lectern with an open bronze book
// 30 bell_gable      200x230  a crow-stepped gable with a bellcote of two arches, two hung bells, a rope, ivy
import { mk, puff, P, Ee, bar, fillP, slab, vase, pediment, steps, carve, col, Tx, W, at, hash, E, Mb, Sk, Dp, Lf, Gs, Bk, Vd, PO, Bz, Fl, Gd, Wd, Ir, Cl, Wt, Wx, lancet, roundArch, ring, shaft, cornice, flame, lit, pool, shade, marble, veins, foilP, crown, cypress, hedge, ivy, balusters, figure, bellBig, lily, bell, water, brighten } from './_bgobj_kit.mjs';
const coursed = (T, x0, y0, x1, y1, b, sd) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const r = Math.floor(y / 8), ry = y % 8, hv = hash(Math.floor((x + (r % 2) * 12) / 24), r, sd); let t = b + (hv > 0.8 ? 0.6 : hv < 0.2 ? -0.5 : 0) + (x > x1 - 8 ? 0.4 : 0); if (ry === 0) t += 1; else if (ry === 7) t -= 1.2; else if ((x + (r % 2) * 12) % 24 === 0) t -= 0.9; T.px(x, y, at(Mb, t)); } };
const bronze = (x, y, x0, b = 0.7) => { const q = hash((x >> 1) + x0, 0, 6) > 0.84 && (y + Math.floor(hash(x >> 1, 1, 6) * 30)) % 30 < 16; return q ? at(Vd, 0.8 + (x % 2 ? 0.6 : 0)) : at(Bz, b + (x > x0 + 14 ? 0.5 : 0)); };

export function bronzeDoors() { return mk(216, (T, cx) => { const FL = 212, hw = 46, ys = FL - 100;
  coursed(T, cx - 90, FL - 190, cx + 90, FL - 12, 3.3, 17); for (let k = 0; k < 3; k++) slab(T, cx - 82 - k * 4, FL - (k + 1) * 4, 164 + k * 8, 4, 3.4 + k * 0.1);
  fillP(T, lancet(cx, ys, hw), cx - hw, ys - 90, cx + hw + 1, FL - 12, (x, y) => at(Dp, 0.6)); ring(T, 'lancet', cx, ys, hw, 10, FL - 12, Mb, 4.3, { seed: 500, n: 9 });
  for (const s of [-1, 1]) { const x0 = s < 0 ? cx - hw + 2 : cx + 1, w = hw - 3; for (let y = FL - 104; y < FL - 12; y++) for (let x = x0; x < x0 + w; x++) { if (!lancet(cx, ys, hw)(x, y)) continue; T.px(x, y, bronze(x, y, x0, 0.7 - (y > FL - 20 ? 0.4 : 0))); }
    for (let r = 0; r < 3; r++) { const py = FL - 98 + r * 28, ph = 22; for (let x = x0 + 4; x < x0 + w - 3; x++) for (let y = py; y < py + ph; y++) { const e = Math.min(x - x0 - 4, x0 + w - 4 - x, y - py, py + ph - 1 - y); if (lancet(cx, ys, hw)(x, y)) T.px(x, y, at(Bz, e === 0 ? (y === py || x === x0 + w - 4 ? 4.4 : 0.8) : 1.2 + (x > x0 + 22 ? 0.5 : 0))); } if (r === 1) { const lx = x0 + (w >> 1); lily(T, lx, py + ph - 2, 18, s < 0 ? 0 : 1, Bz, 4, {}); } if (r === 0) bell(T, x0 + (w >> 1), py + 6, Bz, 1.4); }
    for (let y = FL - 98; y < FL - 14; y += 12) T.rect(x0 + 1, y, 2, 2, at(Bz, 4.8)); T.ellipse(s < 0 ? cx - 6 : cx + 6, FL - 56, 4, 4, (x, y, u, v) => (Math.hypot(u, v) > 0.5 ? at(Bz, 5) : at(Dp, 0.6))); }
  // a lintel and a carved tympanum above the 72 px doors: the bell under a trefoil in the pointed head
  fillP(T, lancet(cx, ys, hw), cx - hw, ys - 90, cx + hw + 1, FL - 84, (x, y) => at(Mb, 2.6 + (x > cx + 14 ? 0.5 : 0) - (y < ys - 70 ? 0.3 : 0))); for (let x = cx - hw + 2; x < cx + hw - 1; x++) if (lancet(cx, ys, hw)(x, FL - 85)) { T.px(x, FL - 86, at(Mb, 5)); T.px(x, FL - 85, at(Mb, 4)); T.px(x, FL - 84, at(Mb, 1.8)); }
  { const f = foilP(cx, ys - 24, 15, 3); for (let y = ys - 44; y < ys - 4; y++) for (let x = cx - 16; x <= cx + 16; x++) if (f(x, y)) T.px(x, y, at(Mb, !f(x, y - 1) || !f(x + 1, y) ? 1.4 : 3.4)); bellBig(T, cx, ys - 38, 18, Bz, 3.4, {}); }
  for (let y = FL - 84; y < FL - 12; y++) T.px(cx, y, at(Dp, 0.4)); ivy(T, cx - 90, FL - 190, cx - 50, FL - 20, { seed: 14, dens: 0.8 }); ivy(T, cx + 54, FL - 190, cx + 90, FL - 80, { seed: 15, dens: 0.6 }); brighten(T, 0); }); }

export function gardenBridge() { return mk(134, (T, cx) => { const FL = 130, ys = FL - 26;
  for (let y = FL - 22; y < FL; y++) for (let x = cx - 170; x < cx + 170; x++) T.px(x, y, at(Wt, 0.8 + (y - FL + 22) / 22 * 1.8 + (hash(x >> 3, y, 5) > 0.9 ? 1.2 : 0)));
  for (let x = cx - 130; x <= cx + 130; x++) { const u = (x - cx) / 130, deck = FL - 66 + Math.round(u * u * 22); for (let y = deck; y < FL - 22; y++) { const inArch = Math.hypot((x - cx) / 62, (y - ys + 4) / 38) < 1 && y < FL - 22; if (inArch) continue; const r = Math.floor(y / 8), ry = y % 8; T.px(x, y, at(Mb, 3.2 + (y === deck ? 2 : y < deck + 3 ? 1 : 0) + (ry === 7 ? -1 : 0) + (((x + (r % 2) * 14) % 28 === 0) ? -0.9 : 0) + (u > 0.3 ? 0.4 : 0))); }
    if (x % 8 < 5) for (let j = 3; j < 17; j++) T.px(x, deck - j, at(Mb, 3.8 + (x % 8 === 4 ? 0.6 : x % 8 === 0 ? -0.6 : 0))); for (let j = 0; j < 3; j++) T.px(x, deck - 20 + j, at(Mb, [5, 4, 2.4][j])); for (let j = 0; j < 3; j++) T.px(x, deck - 3 + j, at(Mb, 3 + j * 0.3)); }
  for (const s of [-1, 1]) { const px = cx + s * 128, deck = FL - 66 + 22; for (let y = deck - 40; y < FL - 22; y++) for (let x = px - 8; x < px + 8; x++) T.px(x, y, at(Mb, 3.8 + (x < px - 5 ? -1 : x > px + 3 ? 0.8 : 0.1) + (y % 8 === 7 ? -1 : 0))); vase(T, px, deck - 62, [1, 2, 3, 4, 4, 3, 3, 3, 4, 5, 5, 4, 3, 3, 3, 3, 3, 3, 3, 3, 3], 4, Mb, 0); }
  // the arch's reflection: a lit band of sky broken by ripples, under the arch
  for (let y = FL - 20; y < FL; y++) for (let x = cx - 40; x < cx + 40; x++) if (((y + (x >> 3)) % 4) !== 0) T.px(x, y, at(Wt, 0.6 + (y - FL + 20) * 0.04)); for (let y = FL - 20; y < FL; y += 4) T.rect(cx - 30 + (y % 8) * 3, y, 14, 1, at(E.sky, 4.2)); ivy(T, cx - 120, FL - 90, cx - 70, FL - 30, { seed: 3, dens: 0.6 }); brighten(T, 0); }); }

export function grottoNymph() { return mk(236, (T, cx) => { const FL = 232;
  // rusticated blocks, vermiculated: irregular blocks with pitted faces
  for (let y = FL - 200; y < FL; y++) for (let x = cx - 100; x < cx + 100; x++) { const r = Math.floor(y / 14), ry = y % 14, hv = hash(Math.floor((x + (r % 2) * 20) / 40), r, 7); let t = 3 + (hv > 0.75 ? 0.6 : hv < 0.25 ? -0.6 : 0) + (hash(x >> 1, y >> 1, 3) > 0.9 ? -0.7 : 0); if (ry === 0) t += 1.2; else if (ry === 13) t -= 1.4; else if ((x + (r % 2) * 20) % 40 === 0) t -= 1.2; T.px(x, y, at(Mb, t)); }
  const hw = 40, ys = FL - 112; fillP(T, roundArch(cx, ys, hw), cx - hw, ys - hw, cx + hw + 1, FL - 40, (x, y) => at(Dp, 0.7 + (x > cx + 18 ? 0.5 : 0) + (y > FL - 60 ? 0.3 : 0))); ring(T, 'round', cx, ys, hw, 10, FL - 40, Mb, 4, { seed: 510, n: 8 });
  // a shell hood
  for (let y = ys - hw; y < ys; y++) for (let x = cx - hw; x <= cx + hw; x++) if (roundArch(cx, ys, hw)(x, y)) { const a = Math.atan2(ys - y - 0.5, x + 0.5 - cx), r = Math.hypot(x + 0.5 - cx, y + 0.5 - ys); T.px(x, y, at(Mb, 2.6 + (Math.floor(a / (Math.PI / 11)) & 1 ? 0.9 : -0.2) + (r > hw - 4 ? 0.7 : 0) + (x > cx ? 0.3 : 0))); }
  // the nymph: leaning, an urn tipped on her hip, water pouring in a thread to the shell basin
  figure(T, cx - 8, FL - 52, 70, { pose: 'urn', b: 4.8, seed: 9 }); for (let y = FL - 104; y < FL - 62; y++) T.px(cx + 20 + Math.round((y - FL + 104) * 0.02), y, at(E.glass, 4 + (y % 5 < 2 ? 0.8 : 0)));
  for (let j = 0; j < 12; j++) { const w2 = 32 - j; for (let x = -w2; x <= w2; x++) T.px(cx + x, FL - 52 + j, at(Mb, 3.8 + (x > w2 * 0.4 ? 1 : x < -w2 * 0.5 ? -1 : 0) + (j === 0 ? 1.4 : 0) + ((Math.abs(x) % 6 === 0 && j > 2) ? -0.8 : 0))); } for (let x = -30; x <= 30; x++) T.px(cx + x, FL - 50, at(Wt, 3));
  for (let y = FL - 40; y < FL; y++) for (let x = cx - 8; x <= cx + 8; x++) T.px(x, y, at(Mb, 3.6 + (x > cx + 2 ? 0.9 : -0.8)));
  for (let k = 0; k < 30; k++) { const x = cx - 96 + Math.floor(hash(k, 1, 5) * 192), y = FL - 190 + Math.floor(hash(k, 2, 5) * 70); crown(T, x, y, 5, 3, k % 3 ? Lf : Gs, 2.4, { seed: k, sc: 0.18 }); } ivy(T, cx - 100, FL - 190, cx - 30, FL - 20, { seed: 21, dens: 1.0 }); brighten(T, 0); }); }

export function dovecote() { return mk(254, (T, cx) => { const FL = 250, hw = 56;
  for (let y = FL - 170; y < FL; y++) for (let x = cx - hw; x < cx + hw; x++) { const u = (x - cx) / hw, curve = Math.cos(u * Math.PI / 2), r = Math.floor(y / 8), ry = y % 8, hv = hash(Math.floor((x + (r % 2) * 12) / 18), r, 4); let t = 3.4 + (u < -0.55 ? -1.2 : u < -0.2 ? -0.4 : u > 0.55 ? 0.9 : u > 0.2 ? 0.4 : 0) + (hv > 0.8 ? 0.4 : hv < 0.2 ? -0.4 : 0); if (ry === 7) t -= 1; if (ry === 0) t += 0.6; T.px(x, y, at(Mb, t)); }
  // pigeonholes: rows of small dark arched holes, a landing ledge under each row
  for (let r = 0; r < 6; r++) { const y = FL - 150 + r * 22; for (let x = cx - hw; x < cx + hw; x++) { T.px(x, y + 16, at(Mb, 5)); T.px(x, y + 17, at(Mb, 1.8)); } for (let c = 0; c < 7; c++) { const u = (c + 0.5 + (r % 2) * 0.5) / 7.0 * 2 - 1 + 0.07; if (Math.abs(u) > 0.9) continue; const hx = Math.round(cx + Math.sin(u * Math.PI / 2) * hw), sc = Math.cos(u * Math.PI / 2); fillP(T, (xx, yy) => Math.abs(xx - hx) < 3 + (sc > 0.7 ? 1 : 0) && yy >= y + 4, hx - 4, y + 2, hx + 5, y + 16, (xx, yy) => at(Dp, 0.5)); T.rect(hx - 3, y + 2, 7, 1, at(Mb, 4)); } }
  for (let i = 0; i < 4; i++) { const px = [cx - 22, cx + 34, cx - 40, cx + 6][i], py = [FL - 112, FL - 86, FL - 64, FL - 128][i]; T.ellipse(px, py - 3, 4, 3, (x, y, u, v) => at(Mb, 4.4 + (u > 0 ? 0.6 : -0.6))); T.rect(px + 3, py - 6, 3, 3, at(Mb, 4.6)); T.px(px + 6, py - 5, at(Bz, 4)); }
  for (let x = cx - hw - 4; x < cx + hw + 4; x++) for (let j = 0; j < 8; j++) T.px(x, FL - 176 + j, at(Mb, [5.2, 4.4, 3.4, 2.6, 2.4, 3, 3.4, 1.8][j]));
  for (let j = 0; j < 44; j++) { const w2 = Math.round((hw + 6) * (1 - j / 44) * (1 - j / 120)); for (let x = -w2; x <= w2; x++) T.px(cx + x, FL - 177 - j, at(E.verdigris, 1 + (x > w2 * 0.3 ? 1 : x < -w2 * 0.4 ? -0.8 : 0) + (j % 5 === 4 ? -0.6 : 0))); } for (let j = 0; j < 14; j++) { const w2 = Math.max(1, 7 - Math.round(j * 0.4)); for (let x = -w2; x <= w2; x++) T.px(cx + x, FL - 226 - j + 8, at(Mb, 4 + (x > 0 ? 1 : -0.6))); } T.rect(cx - 1, FL - 244, 3, 8, at(Bz, 3));
  fillP(T, roundArch(cx, FL - 22, 9), cx - 10, FL - 32, cx + 11, FL, (x, y) => at(Dp, 0.4)); ring(T, 'round', cx, FL - 22, 9, 4, FL, Mb, 4.2, { seed: 520, n: 4 }); for (let k = 0; k < 2; k++) slab(T, cx - 28 - k * 4, FL - (k + 1) * 4, 56 + k * 8, 4, 3.4);
  ivy(T, cx + 20, FL - 150, cx + 56, FL - 10, { seed: 3, dens: 0.8 }); brighten(T, 0); }); }

export function ancientYew() { return mk(256, (T, cx) => { const FL = 252;
  crown(T, cx, FL - 150, 134, 86, Lf, 1.6, { seed: 4, sc: 0.07, lobes: 11 }); crown(T, cx - 70, FL - 120, 60, 44, Lf, 2, { seed: 9, sc: 0.1 }); crown(T, cx + 78, FL - 124, 54, 40, Lf, 1.8, { seed: 12, sc: 0.1 });
  // the trunk: fluted, twisting, a hollow cut into it
  for (let y = FL - 96; y < FL; y++) { const t = (y - FL + 96) / 96, hw = Math.round(22 + t * t * 20 + Math.sin(y / 9) * 2), sh = Math.round(Math.sin(y / 18) * 3); for (let x = -hw; x <= hw; x++) { const u = x / hw, fl = Math.floor((x + 200) / 5) % 3; T.px(cx + x + sh, y, at(Bk, 1.8 + (u > 0.4 ? 1.2 : u < -0.5 ? -0.8 : 0) + (fl === 0 ? -0.5 : fl === 2 ? 0.4 : 0))); } }
  fillP(T, (x, y) => Math.hypot((x - cx - 2) / 11, (y - (FL - 28)) / 22) < 1, cx - 14, FL - 52, cx + 16, FL - 4, (x, y) => at(Dp, 0.3));
  // a ring bench of marble round the foot, and a bronze plaque on a post
  for (let x = cx - 96; x < cx + 96; x++) for (let j = 0; j < 4; j++) T.px(x, FL - 22 + j, at(Mb, [5, 4.2, 3, 1.6][j])); for (let x = cx - 94; x < cx + 94; x += 34) for (let y = FL - 18; y < FL; y++) for (let i = 0; i < 8; i++) T.px(x + i, y, at(Mb, 3.6 + (i < 2 ? -1 : i > 5 ? 0.8 : 0.2)));
  for (let y = FL - 36; y < FL - 22; y++) T.px(cx + 60, y, at(Ir, 3)); T.rect(cx + 52, FL - 48, 17, 12, at(Bz, 2.4)); T.rect(cx + 52, FL - 48, 17, 1, at(Bz, 4.4)); for (let i = 0; i < 3; i++) T.rect(cx + 55, FL - 44 + i * 3, 11 - i * 2, 1, at(Bz, 4));
  brighten(T, 0); }); }

export function weepingWillow() { return mk(306, (T, cx) => { const FL = 302;
  for (let y = FL - 200; y < FL; y++) { const t = (y - FL + 200) / 200, hw = Math.round(14 + t * t * 18), sh = Math.round(-Math.sin(t * 2.4) * 14); for (let x = -hw; x <= hw; x++) { const u = x / hw; T.px(cx + x + sh, y, at(Bk, 1.8 + (u > 0.4 ? 1.2 : u < -0.5 ? -0.8 : 0) + (Math.floor((x + 200) / 4) % 3 === 0 ? -0.5 : 0))); } }
  crown(T, cx - 14, FL - 220, 110, 52, Lf, 2, { seed: 3, sc: 0.09 }); crown(T, cx + 40, FL - 200, 60, 34, Gs, 2, { seed: 4, sc: 0.12 });
  for (let i = -112; i <= 112; i += 2) { const L = 100 + Math.round(Math.cos(i / 112 * Math.PI * 0.5) * 80) - Math.floor(hash(i, 2, 4) * 40), top = FL - 214 + Math.round(Math.abs(i) * 0.25); if (hash(i, 3, 5) > 0.82) continue; for (let j = 0; j < L; j++) { const y = top + j; if (y > FL - 4) break; T.px(cx - 14 + i + Math.round(Math.sin(j / 12 + i) * 1.2), y, at(Lf, 1.4 + (i > 0 ? 0.7 : 0) + (j < 8 ? 0.6 : 0) + (hash(i, j >> 4, 6) > 0.75 ? 0.6 : 0) - (j > L - 5 ? 0.6 : 0))); } }
  brighten(T, 0); }); }

export function buriedHead() { return mk(188, (T, cx) => { const FL = 184, R = Mb, B = 4.2;
  // earth mound
  for (let x = cx - 130; x <= cx + 130; x++) { const h = Math.round(24 * Math.exp(-Math.pow((x - cx) / 80, 2) * 1.2)); for (let y = FL - h; y < FL; y++) T.px(x, y, at(E.earth, 1.6 + (y < FL - h + 3 ? 0.8 : 0) + (hash(x >> 2, y >> 2, 3) > 0.85 ? 0.4 : 0))); }
  const y0 = FL - 18;
  // the head in profile facing right: skull, a straight brow and nose, closed eye, full lips, a strong chin, a curled hair mass, a heavy ear
  puff(T, [P([[cx - 70, y0], [cx - 82, y0 - 60], [cx - 62, y0 - 124], [cx - 20, y0 - 148], [cx + 22, y0 - 142], [cx + 44, y0 - 118], [cx + 50, y0 - 96], [cx + 62, y0 - 74], [cx + 58, y0 - 62], [cx + 46, y0 - 58], [cx + 50, y0 - 46], [cx + 42, y0 - 26], [cx + 22, y0 - 8], [cx - 6, y0 - 4], [cx - 10, y0]])], R, B, { r: 12 });
  puff(T, [P([[cx - 80, y0 - 56], [cx - 70, y0 - 124], [cx - 30, y0 - 152], [cx + 16, y0 - 142], [cx + 30, y0 - 118], [cx + 6, y0 - 108], [cx - 16, y0 - 96], [cx - 22, y0 - 70], [cx - 34, y0 - 50]])], R, B - 0.6, { r: 8, tone: (X, Y) => (((X + Y) % 9) < 2 ? -1.4 : 0) });
  puff(T, [Ee(cx - 8, y0 - 62, 10, 16)], R, B - 0.3, { r: 6 });
  T.rect(cx + 28, y0 - 96, 12, 3, at(R, B - 2)); T.rect(cx + 30, y0 - 90, 8, 2, at(R, B - 1.6)); T.rect(cx + 46, y0 - 62, 11, 2, at(R, B - 2.2)); T.rect(cx + 42, y0 - 54, 8, 2, at(R, B - 1.6));
  // a crack from the brow down through the eye socket, a chipped nose
  for (let i = 0; i < 40; i++) T.px(cx + 10 + Math.round(i * 0.4 + Math.sin(i / 3) * 2), y0 - 140 + i, at(R, 1.4)); for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) if (i + j < 9) T.px(cx + 58 - i, y0 - 70 + j, 0);
  ivy(T, cx - 70, y0 - 150, cx + 20, y0 - 20, { seed: 8, dens: 1.2 }); crown(T, cx - 54, y0 - 138, 26, 12, Gs, 2.4, { seed: 5 }); brighten(T, 0); }); }

export function lilyPool() { return mk(154, (T, cx) => { const FL = 150;
  for (let x = cx - 200; x < cx + 200; x++) { for (let j = 0; j < 22; j++) T.px(x, FL - 22 + j, at(Mb, [5.6, 4.6, 3.4, 2.4, 3.4, 3.6, 3.6, 3.4, 3.4, 3.4, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3.2, 3, 2.6, 2.2, 2, 1.6][j] + ((x + (j > 4 ? 20 : 0)) % 40 === 0 && j > 4 ? -1.2 : 0))); }
  for (let x = cx - 182; x < cx + 182; x++) T.px(x, FL - 24, at(Wt, 3.4 + (x % 11 === 0 ? 0.8 : 0))); for (let x = cx - 182; x < cx + 182; x++) T.px(x, FL - 25, at(Wt, 2));
  // pads (flat ovals seen edge-on) and blooms
  for (let k = 0; k < 11; k++) { const px = cx - 160 + k * 32 + Math.floor(hash(k, 1, 3) * 12), w = 9 + Math.floor(hash(k, 2, 3) * 8); T.ellipse(px, FL - 25, w, 2, (x, y, u) => at(Lf, 2.4 + (u > 0.2 ? 0.8 : 0))); if (k % 3 === 1) { for (let j = 0; j < 6; j++) for (let i = -(j > 2 ? 5 - j : j) - 1; i <= (j > 2 ? 5 - j : j) + 1; i++) T.px(px + i, FL - 33 + j, at(Mb, 6 + (i > 0 ? 0.6 : -0.4) - (j > 4 ? 0.8 : 0))); } }
  slab(T, cx - 16, FL - 52, 32, 28, 3.8, 10); for (let x = cx - 18; x < cx + 18; x++) T.px(x, FL - 54, at(Mb, 5)); figure(T, cx, FL - 54, 66, { pose: 'urn', b: 4.8, seed: 5 });
  for (const s of [-1, 1]) { const px = cx + s * 190; for (let y = FL - 74; y < FL - 22; y++) for (let x = px - 8; x < px + 8; x++) T.px(x, y, at(Mb, 3.8 + (x < px - 5 ? -1 : x > px + 3 ? 0.8 : 0.1) + (y % 8 === 7 ? -1 : 0))); for (let x = px - 10; x < px + 10; x++) for (let j = 0; j < 3; j++) T.px(x, FL - 78 + j, at(Mb, [5.2, 4, 2.4][j])); vase(T, px, FL - 98, [1, 2, 3, 4, 4, 3, 3, 3, 4, 5, 5, 4, 3, 3, 3, 3, 3, 3, 3, 3], 4, Mb, 0); }
  brighten(T, 0); }); }

export function readerPulpit() { return mk(216, (T, cx) => { const FL = 212;
  coursed(T, cx - 64, FL - 190, cx + 64, FL, 3.2, 25);
  // the pulpit: a polygon of corbels stepping out from the wall at reading height, a panelled front, a cornice, a lectern and book; an enclosed stair running up the wall
  const py = FL - 96; for (let j = 0; j < 22; j++) { const w2 = 22 - Math.round(j * 0.7); for (let x = -w2; x <= w2; x++) T.px(cx + 20 + x, py + 30 + j, at(Mb, 3.6 + (x > w2 * 0.4 ? 1 : x < -w2 * 0.5 ? -1 : 0) + (j % 4 === 3 ? -0.8 : 0))); }
  slab(T, cx - 14, py - 2, 68, 32, 3.8, 0); for (let k = 0; k < 3; k++) { const px = cx - 10 + k * 22; carve(T, foilP(px + 8, py + 14, 9, 4, Math.PI / 4), px - 2, py + 2, px + 19, py + 26, 3.6); }
  for (let x = cx - 18; x < cx + 58; x++) for (let j = 0; j < 4; j++) T.px(x, py - 6 + j, at(Mb, [5.4, 4.4, 3, 1.8][j])); for (let x = cx - 14; x < cx + 54; x += 6) for (let y = py - 28; y < py - 6; y++) T.px(x, y, at(Mb, 3.8 + (x % 12 ? 0.4 : -0.4))); for (let x = cx - 16; x < cx + 56; x++) for (let j = 0; j < 3; j++) T.px(x, py - 30 + j, at(Mb, [5.4, 4, 2.4][j]));
  // lectern with an open book (side-on: a sloped desk on a post, a bronze book with a lit page)
  for (let y = py - 44; y < py - 30; y++) T.px(cx + 20, y, at(Bz, 3)); T.poly([[cx + 6, py - 44], [cx + 36, py - 52], [cx + 36, py - 48], [cx + 6, py - 40]], (x) => at(Bz, 3.4 + (x > cx + 20 ? 0.8 : 0))); T.poly([[cx + 10, py - 46], [cx + 32, py - 53], [cx + 32, py - 51], [cx + 10, py - 44]], at(Wx, 1.6));
  // the stair: six solid steps climbing the wall to the pulpit door, a rail on iron posts
  for (let k = 0; k < 6; k++) { const sx = cx - 62 + k * 8, sy2 = FL - (k + 1) * 11; for (let y = sy2; y < FL; y++) for (let x = sx; x < sx + 8; x++) T.px(x, y, at(Mb, y === sy2 ? 5.4 : y === sy2 + 1 ? 4.4 : 3.2 + (x === sx ? -0.8 : 0) + (y % 8 === 7 ? -0.8 : 0))); }
  for (let k = 0; k < 6; k++) { const px = cx - 60 + k * 8, py2 = FL - (k + 1) * 11 - 20; for (let y = py2; y < py2 + 20; y++) T.px(px, y, at(E.iron, 3)); if (k) for (let t = 0; t <= 8; t++) T.px(px - 8 + t, py2 + 11 - Math.round(t * 11 / 8), at(E.iron, 4)); }
  ivy(T, cx - 60, FL - 190, cx - 10, FL - 60, { seed: 17, dens: 0.9 }); brighten(T, 0); }); }

export function bellGable() { return mk(236, (T, cx) => { const FL = 232;
  const steps = [[100, 0], [86, 1], [72, 2], [58, 3], [44, 4]]; for (let y = FL - 190; y < FL; y++) for (let x = cx - 100; x < cx + 100; x++) { const f = Math.abs(x - cx), lim = FL - 190 + Math.floor(Math.max(0, f - 20) / 18) * 12; if (y < lim) continue; const r = Math.floor(y / 8), ry = y % 8, hv = hash(Math.floor((x + (r % 2) * 12) / 24), r, 9); let t = 3.4 + (hv > 0.8 ? 0.6 : hv < 0.2 ? -0.5 : 0) + (x > cx + 70 ? 0.4 : 0); if (ry === 0) t += 1; else if (ry === 7) t -= 1.2; else if ((x + (r % 2) * 12) % 24 === 0) t -= 0.9; if (y === lim) t = 5.4; T.px(x, y, at(Mb, t)); }
  for (const [ax, hw, bh] of [[cx - 30, 22, 44], [cx + 32, 22, 38]]) { const ys = FL - 128; fillP(T, roundArch(ax, ys, hw), ax - hw, ys - hw, ax + hw + 1, ys + 70, (x, y) => at(Dp, 0.5 + (x > ax + 8 ? 0.4 : 0))); ring(T, 'round', ax, ys, hw, 7, ys + 70, Mb, 4.4, { seed: 530 + ax, n: 6 }); const hy = ys - hw + 6; for (let x = ax - hw; x <= ax + hw; x++) { T.px(x, hy, at(Wd, 3.4)); T.px(x, hy + 1, at(Wd, 2.8)); T.px(x, hy + 2, at(Wd, 1.6)); } T.rect(ax - 2, hy + 3, 5, 4, at(Ir, 3)); bellBig(T, ax, hy + 6, bh, Bz, 3.2, { verd: true }); for (let x = ax - hw - 8; x < ax + hw + 8; x++) { T.px(x, ys + 70, at(Mb, 5)); T.px(x, ys + 71, at(Mb, 2)); } }
  T.rect(cx - 2, FL - 214, 5, 24, at(Mb, 4.4)); T.rect(cx - 8, FL - 206, 17, 4, at(Mb, 4.6));
  for (let y = FL - 56; y < FL - 14; y++) T.px(cx + 66 + Math.round(Math.sin(y / 8) * 0.8), y, at(Wd, 3)); for (let j = 0; j < 10; j++) T.rect(cx + 64, FL - 14 + j - 0, 3, 1, at(j % 4 < 2 ? E.carpet : Wx, j % 4 < 2 ? 2.4 : 1.6));
  for (let k = 0; k < 2; k++) slab(T, cx - 104 - k * 4, FL - (k + 1) * 4, 208 + k * 8, 4, 3.4);
  ivy(T, cx - 100, FL - 170, cx - 50, FL - 10, { seed: 3, dens: 0.9 }); ivy(T, cx + 60, FL - 130, cx + 98, FL - 10, { seed: 4, dens: 0.6 }); brighten(T, 0); }); }

// Cinder parallax, part B (opaque layers 9..16): the gutted chandlery end walls, the flue bridge between two stacks, the bellows-houses, the smoke bands over a low moon,
// the kiln-stack rank, the coke-oven row, the ash-drift dunes and the long soot wall.
import * as P from './_parallax_kit.mjs';
import { pmouth, hall, louvres } from './_parallax_a.mjs';
import { glint } from './_parallax_e.mjs';
const { K, W, Tx, sky, moon, strip, pwin, ember, glowMouth, smoke, stack, brick, door, win, eave, sawtooth, gable, lean, plate, boards, heap, ash, ground, beam, slab, course, wheel, chainV, lamp,
  at, hash, pn, fb, haze, smokeBand, lit, Dp, Ea, Bk, Ir, St, Cd, Sk, Wd, Mi, Wt, Cp, Fl } = P;
const line2 = (B, x0, y0, x1, y1, c, w = 2) => { for (let k = 0; k < w; k++) B.line(x0, y0 + k, x1, y1 + k, c); };

// a gutted end wall: brick to a ragged top, floor-joist stubs, charred rafters standing over it, windows, a doorway frame; torn holes show the sky
function ruin(B, x0, x1, yb, o = {}) { const sd = o.seed ?? 3, hgt = o.h ?? 165, xc = (x0 + x1) / 2;
  for (let x = x0; x < x1; x++) { const edge = Math.min(x - x0, x1 - x - 1), rag = Math.round(10 * pn(x, 16, sd) + (o.rag ?? 6) * hash(x >> 3, 1, sd) + (edge < 6 ? 8 - edge : 0)); brick(B, x, yb - hgt + rag, x + 1, yb, { ref: yb, seed: sd, bw: 16, ox: x0 }); }
  K.course(B, x0, x1, yb - 86, 3); for (const fy of [yb - 86, yb - 165]) for (let x = x0 + 14; x < x1 - 10; x += 26 + (x % 3) * 4) if (fy > yb - hgt + 10) beam(B, x, fy + 3, x + 12, fy + 10, { seed: x, b: 1.6 });
  for (const [cx, kind, lvl] of o.wins ?? []) win(B, cx, lvl === 0 ? yb - 76 : yb - 86 - 3 - 70, 24, 32, { kind: kind ?? 'dark', soot: true });
  if (o.door) K.door(B, o.door.cx, yb, { kind: o.door.kind, h: 70, w: 40 });
  for (const [hx, hy, hw, hh] of o.holes ?? []) B.poly([[hx, hy], [hx + hw, hy + 4], [hx + hw - 6, hy + hh], [hx + 4, hy + hh - 6]], 0);
  if (o.rafters) { const ap = o.rafters; for (const [a, b, c2, d] of [[x0 + 6, yb - hgt + 6, xc, yb - hgt - ap], [x1 - 6, yb - hgt + 6, xc, yb - hgt - ap]]) { line2(B, a, b, c2, d, Bk[2], 3); B.line(a, b, c2, d, Bk[1]); }
    for (let k = 1; k < 4; k++) { const q = k / 4, y = yb - hgt + 6 - (ap + 6) * q, hw = (xc - x0 - 6) * (1 - q); B.hline(Math.round(xc - hw), Math.round(xc + hw), y + (k & 1), Bk[1]); } beam(B, xc - 2, yb - hgt - ap, xc + 2, yb - hgt + 10, { seed: 4, b: 1.4 }); } }

// 9: the burnt chandlery's end walls far: three gutted fronts with torn holes, joist stubs, bare charred rafters and a doorway at the foot
export const chandleryGable = strip(256, { top: 0.9, bot: 4.0, moon: [440, 52, 9], smoke: [[80, 22, 5]] }, { t: 0.4 }, (B, H) => { const yb = H - 2;
  ruin(B, 14, 128, yb, { seed: 3, wins: [[44, 'dark', 0], [96, 'bars', 0], [44, 'dark', 1], [96, 'half', 1]], door: { cx: 70, kind: 'timber' }, holes: [[30, yb - 150, 36, 40]], rafters: 38 });
  ruin(B, 162, 262, yb, { seed: 7, h: 150, rag: 10, wins: [[196, 'bars', 0], [228, 'dark', 1]], holes: [[200, yb - 140, 28, 30]] });
  ruin(B, 300, 470, yb, { seed: 9, wins: [[338, 'bars', 0], [440, 'half', 0], [338, 'dark', 1], [386, 'dark', 1], [434, 'half', 1]], door: { cx: 392, kind: 'arch' }, holes: [[404, yb - 160, 40, 46]], rafters: 46 });
  for (const [ex, ey] of [[26, 14], [318, 12]]) B.L.push((T) => { T.rect(ex, yb - ey, 3, 2, at(Fl, 0)); T.rect(ex + 5, yb - ey + 1, 2, 2, at(Wd, 2)); }); K.ash(B, 0, W, yb + 2, 9, 5); });

// 10: a bridge of flues between two stacks: the stacks stand on brick piers either side of an arch, a flat iron flue duct on a trestle spans them with a hooded pipe run over it
export const flueBridge = strip(240, { top: 0.9, bot: 4.1, smoke: [[64, 20, 2]], moon: [270, 40, 8] }, { t: 0.42 }, (B, H) => { const yb = H - 2;
  const pair = (xa, xb, by, hh, sd) => { for (const cx of [xa, xb]) { smoke(B, cx, yb - hh - 70 + 70, 70, { seed: sd + cx, drift: 0.5 }); } for (const cx of [xa, xb]) stack(B, cx, yb - 30, 36, 24, hh - 30, { seed: cx, hp: 26 });
    brick(B, xa - 24, yb - 40, xa + 24, yb, { ref: yb, seed: sd, bw: 16 }); brick(B, xb - 24, yb - 40, xb + 24, yb, { ref: yb, seed: sd + 1, bw: 16 });
    for (let x = xa + 24; x < xb - 24; x++) { const u = (x - xa - 24) / (xb - xa - 48), arch = Math.round(Math.sqrt(Math.max(0, 1 - Math.pow(2 * u - 1, 2))) * 36); for (let y = yb - 48; y < yb - 12 - arch; y++) B.px(x, y, at(Ea, 1.8 + ((x + y) >> 3 & 1) * 0.5)); }
    slab(B, xa + 10, by, xb - 10, by + 14, 2.0, Ir); for (let x = xa + 14; x < xb - 10; x += 24) { B.rect(x, by - 1, 4, 16, Ir[3]); B.rect(x + 1, by - 1, 2, 16, Ir[1]); } for (let y = by; y < by + 14; y++) { B.px(xb - 11, y, Cd[3]); } glint(B, xa + 30, by + 3); glint(B, xb - 40, by + 8);
    for (let x = xa + 30; x < xb - 30; x += 40) beam(B, x, by + 14, x + 6, yb - 40, { seed: x, R: Ir }); const hx = (xa + xb) / 2; slab(B, hx - 18, by - 22, hx + 18, by - 18, 2.4, Ir); B.rect(hx - 4, by - 18, 8, 6, Dp[0]); B.rect(hx - 3, by - 18, 2, 18, Ir[2]); B.rect(hx + 2, by - 18, 2, 18, Ir[2]); };
  pair(70, 200, yb - 150, 205, 3); pair(330, 440, yb - 118, 170, 7); K.ash(B, 0, W, yb + 2, 7, 6); });

// 11: two bellows-houses: a brick front with a big flat bellows board (leather folds, iron straps) in a deep bay, the long lever running out over it to a hung counterweight (bottom at 92), a door
export const bellowsHouses = strip(220, { top: 1.0, bot: 4.0, moon: [60, 38, 8], smoke: [[60, 18, 4]] }, { t: 0.38 }, (B, H) => { const yb = H - 2;
  const house = (x0, x1, bw, sd, kd) => { brick(B, x0, yb - 112, x1, yb, { ref: yb, seed: sd, bw: 16 }); eave(B, x0 - 5, x1 + 5, yb - 117, 5); const bx = x0 + 26, by = yb - 80;
    for (let y = by - 8; y < by + 56; y++) for (let x = bx - 4; x < bx + bw + 4; x++) B.px(x, y, at(Dp, 0.3 + (x < bx ? 0 : 0)));
    for (let y = by; y < by + 50; y++) for (let x = bx; x < bx + bw; x++) { const f = Math.floor((y - by) / 7), ry = (y - by) % 7; B.px(x, y, ry === 0 ? Dp[0] : at(Bk, 1.4 + (ry < 3 ? 0.9 : 0) + (x > bx + bw - 6 ? 0.6 : 0))); }
    slab(B, bx - 2, by - 8, bx + bw + 2, by, 2.2, Wd); slab(B, bx - 2, by + 50, bx + bw + 2, by + 54, 2.0, Wd); for (const sx of [bx + 8, bx + bw - 12]) B.rect(sx, by, 4, 50, Ir[2]);
    const ly = yb - 134, lx1 = x1 + 30; beam(B, x0 - 10, ly, lx1, ly + 6, { seed: sd + 2, b: 1.8 }); beam(B, x0 + 40, ly + 6, x0 + 47, yb - 112, { seed: sd + 3 }); chainV(B, lx1 - 4, ly + 6, yb - 112 - 4 + 0 + 22); slab(B, lx1 - 12, yb - 92 - 16, lx1 + 4, yb - 92, 2.0, Ir);
    for (let y = yb - 100; y < yb - 92; y++) B.px(lx1 - 4, y, Ir[2]); K.door(B, x1 - 32, yb, { kind: kd, h: 70, w: 40 }); };
  house(10, 222, 96, 5, 'iron'); stack(B, 160, yb - 118, 22, 16, 70, { seed: 4 }); house(280, 470, 70, 8, 'timber'); stack(B, 440, yb - 118, 22, 16, 80, { seed: 6 }); K.ash(B, 0, W, yb + 2, 6, 7); });

// 12: smoke bands over a low moon: an opaque sky layer of ash-grey banks stacked up from the hall roofs, the moon half behind one, a few stack tips and a sawtooth edge at the foot
export const smokeBands = strip(184, { top: 0.6, bot: 3.6, moon: [380, 66, 12] }, { t: 0.5 }, (B, H, T) => { const yb = H - 2;
  smokeBand(T, 92, 30, { seed: 3, base: 1.2 }); smokeBand(T, 120, 36, { seed: 6, base: 1.6, R: Cd }); smokeBand(T, 146, 40, { seed: 9, base: 0.8, R: Bk }); smokeBand(T, 164, 30, { seed: 12, base: 1.4, R: Bk });
  sawtooth(B, 0, W, yb + 1, 36, 14); for (const cx of [60, 170, 330, 450]) { stack(B, cx, yb - 12, 16, 12, 30 + (cx % 3) * 8, { seed: cx }); } });

// 13: a rank of tall kiln-stacks: six brick stacks of unequal girth with iron hoops, each over its own low kiln house with a lintelled or arched door and a mouth (one dim)
export const kilnStacks = strip(256, { top: 0.9, bot: 4.0, smoke: [[84, 18, 3]], moon: [250, 40, 8] }, { t: 0.42 }, (B, H) => { const yb = H - 2;
  [[40, 62, 'lintel', 36, 24, 160], [136, 76, 'arch', 40, 26, 176], [226, 56, 'timber', 30, 20, 140], [316, 84, 'iron', 44, 28, 168], [408, 60, 'arch', 34, 22, 150], [482, 44, 'lintel', 28, 18, 130]].forEach(([cx, w, kd, w0, w1, sh], i) => { smoke(B, cx, yb - 84 - sh - 4, 60, { seed: i + 4, drift: 0.5, r0: 4, r1: 10 }); stack(B, cx, yb - 80, w0, w1, sh, { seed: i, hp: 22 + (i % 2) * 6 }); });
  [[8, 100, 'lintel'], [122, 80, 'arch'], [212, 60, 'timber'], [282, 110, 'iron'], [396, 76, 'arch'], [472, 36, 'lintel']].forEach(([x0, w, kd], i) => { const x1 = Math.min(x0 + w, i === 5 ? 500 : 1e9); brick(B, x0, yb - 82, x1, yb, { ref: yb, seed: 60 + i, bw: 16 }); eave(B, x0 - 3, x1 + 3, yb - 87, 5); if (w > 50) { K.door(B, x0 + (i % 2 ? w - 26 : 26), yb, { kind: kd, h: 70, w: 40 }); if (w > 90) pmouth(B, x0 + (i % 2 ? 32 : w - 34), yb, 30, 40, i === 3, i); } });
  ash(B, 0, W, yb + 2, 6, 3); });

// 14: a coke-oven row: a long soot wall of flat arched oven doors in groups of three, iron door plates on strapped frames, tie-rods along the top, one door ajar with a dim glow
export const cokeOvens = strip(200, { top: 1.0, bot: 4.1, stars: 30, smoke: [[60, 18, 5]] }, { t: 0.38 }, (B, H) => { const yb = H - 2;
  brick(B, 0, yb - 120, W, yb, { ref: yb, seed: 71, bw: 16 }); eave(B, -4, W + 4, yb - 126, 6); for (let x = 20; x < W; x += 70) stack(B, x, yb - 126, 16, 11, 26 + (x % 3) * 8, { seed: x });
  for (let x = 0; x < W; x++) { for (const ty of [yb - 112, yb - 106]) B.px(x, ty, Ir[2]); }
  const ovens = [24, 76, 128, 214, 266, 352, 404, 456]; ovens.forEach((cx, i) => { const w = 34, h = 46, hw = w / 2, spring = yb - (h - hw);
    for (let y = yb - h - 4; y < yb; y++) for (let x = cx - hw - 4; x < cx + hw + 4; x++) { const dx = x + 0.5 - cx, dy = spring - y, r = Math.hypot(dx, dy); if (dy > 0 ? r > hw + 4 : Math.abs(dx) > hw + 4) continue; const inn = dy > 0 ? r <= hw : Math.abs(dx) <= hw; B.px(x, y, inn ? at(Ir, 1.6 + (dx > 4 ? 0.7 : 0) + (y > spring && (y - spring) % 11 === 0 ? 0.9 : 0)) : at(Ea, 3.2 + (dx > 0 ? 0.4 : 0))); }
    B.vline(cx, yb - h + 6, yb - 2, Ir[3]); B.rect(cx - 8, yb - 30, 5, 3, Ir[3]); B.rect(cx + 3, yb - 30, 5, 3, Ir[3]); if (i === 4) B.L.push((T) => { T.rect(cx + 6, yb - h + 14, 3, h - 18, at(Cp, 0)); T.rect(cx + 6, yb - 10, 3, 3, at(Fl, 0)); }); });
  K.door(B, 176, yb, { kind: 'iron', h: 70, w: 40 }); K.door(B, 318, yb, { kind: 'timber', h: 70, w: 40, stoop: { h: 4, d: 10 } }); for (const bx of [176, 318, 436 - 0]) {} ash(B, 0, W, yb + 2, 5, 2); });

// 15: ash-drift dunes in the lane: three stepped ridges of ash and cinder, far to near, lit on the faces that look right, burnt stakes, a half-buried wheel, a far stack row
export const ashDunes = strip(168, { top: 0.9, bot: 4.0, moon: [340, 40, 8], smoke: [[60, 20, 7]] }, { t: 0.0, rim: false }, (B, H, T) => { const yb = H;
  for (const cx of [30, 118, 250, 410, 470]) stack(B, cx, yb - 46, 10, 7, 54 + (cx % 5) * 8, { seed: cx }); P.fog(B, 0.6, Cd[2]);
  [[58, 36, 3], [44, 28, 9], [30, 20, 5]].forEach(([base, amp, sd], r) => { const Rr = []; for (let x = 0; x < W; x++) Rr.push(Math.round(base + amp * (pn(x, 128, sd) * 0.75 + pn(x, 64, sd + 1) * 0.25)));
    for (let x = 0; x < W; x++) { const sl = Rr[(x + 16) % W] - Rr[x], face = sl < -2 ? 0.8 : sl > 2 ? -0.8 : 0; for (let y = yb - Rr[x]; y < yb; y++) { const d = y - (yb - Rr[x]); B.px(x, y, d < 2 ? at(Bk, 4.3 - r * 0.4) : at(Bk, 2.7 - r * 0.5 + face - Math.min(d, 24) * 0.02)); } } });
  for (const sx of [76, 214, 300, 468]) beam(B, sx, yb - 36, sx + 3, yb - 6, { seed: sx, b: 1.6 }); wheel(B, 150, yb - 12, 13, { n: 8 }); for (let y = yb - 6; y < yb; y++) for (let x = 130; x < 172; x++) if (B.get(x, y) >>> 24) B.px(x, y, at(Bk, 2.7)); });

// 16: a long soot wall: 124 of clinker with a brick-on-edge coping, vent slits in irregular groups, two lit slits, buttresses at uneven spacing, two doors and a lamp bracket
export const sootWall = strip(176, { top: 1.0, bot: 4.0, stars: 30, smoke: [[40, 16, 6]] }, { t: 0.36 }, (B, H) => { const yb = H - 2;
  brick(B, 0, yb - 122, W, yb, { ref: yb, seed: 81, bw: 16 }); for (let x = 0; x < W; x++) { B.px(x, yb - 126, St[3]); for (let j = 0; j < 4; j++) B.px(x, yb - 125 + j, at(Ea, 3.3 + (x % 5 === 0 ? -1 : 0) + (j === 0 ? 0.3 : 0))); }
  for (const bx of [34, 70, 170, 290, 332, 420, 494]) { brick(B, bx - 7, yb - 124, bx + 7, yb, { ref: yb, seed: bx, bw: 14, base: 2.3 }); slab(B, bx - 9, yb - 128, bx + 9, yb - 124, 2.8, Ea); }
  [[52, 3, 1], [96, 2, 0], [122, 3, 2], [214, 1, 0], [244, 4, 3], [364, 2, 1], [450, 3, 0]].forEach(([cx, n, l], g) => { for (let i = 0; i < n; i++) { const x = cx + i * 10; B.rect(x, yb - 100, 6, 30, Dp[0]); B.rect(x - 1, yb - 102, 8, 2, Bk[3]); B.vline(x + 6, yb - 100, yb - 71, Cd[3]); if (i === l && g % 2 === 1) B.L.push((T) => T.rect(x, yb - 92, 6, 22, at(Wd, 2.3))); } });
  K.door(B, 148, yb, { kind: 'arch', h: 70, w: 40 }); K.door(B, 392, yb, { kind: 'iron', h: 70, w: 40, stoop: { h: 4, d: 10 } }); lamp(B, 176, 94, { side: 1, flames: false }); ash(B, 0, W, yb + 2, 5, 9); });

export const Bset = [
  { k: 'par_chandlery_gable', title: 'The burnt chandlery far: three gutted end walls, joist stubs, charred rafters, torn holes', paint: chandleryGable },
  { k: 'par_flue_bridge', title: 'Two stacks on brick piers joined by a flat flue bridge with a hooded pipe run', paint: flueBridge },
  { k: 'par_bellows_houses', title: 'Two bellows-houses: a big flat bellows board in a bay, a lever and a hung counterweight', paint: bellowsHouses },
  { k: 'par_smoke_bands', title: 'Opaque ash-grey smoke banks over a low moon and a sawtooth edge', paint: smokeBands },
  { k: 'par_kiln_stacks', title: 'A rank of tall hooped kiln-stacks over low kiln houses of unequal width', paint: kilnStacks },
  { k: 'par_coke_ovens', title: 'A coke-oven row: groups of flat arched iron oven doors, one ajar and dim', paint: cokeOvens },
  { k: 'par_ash_dunes', title: 'Ash-drift dunes: three stepped ridges, burnt stakes, a half-buried wheel', paint: ashDunes },
  { k: 'par_soot_wall', title: 'A long soot wall with grouped vent slits, buttresses, two doors and a lamp bracket', paint: sootWall },
];

// Barbican parallax, part C: ladder racks, a hoarded bastion, barracks roofs in smoke, the cinder pall, rain-streaked granite, fog in a passage, turret tops, the far crag.
import { Tx, W, sky, moon, stars, cloudBand, farWall, farMerlons, slab, farSlit, drum, farPennant, pane, mist, foot, smoke, slitRows, tn, fb, St, Dp, Ir, Wd, Bk, Ea, Fl, Gd, Cp, Sk, Cl, Mo, Mi, at, lit, hash, bayer, corbels, farColor } from './_parallax_kit.mjs';
const dusk = (T, H, o = {}) => { sky(T, H, { top: o.top ?? 0.8, bot: o.bot ?? 6.0, pow: o.pow ?? 1.0, y1: o.y1 ?? H * 0.6 }); if (o.cloud) cloudBand(T, o.cloud, 22, { seed: o.cs ?? 3, base: 2 }); };
const walkLine = (T, y, R = Dp, b = 3.6) => { for (let x = 0; x < W; x++) { T.px(x, y, at(R, b + 1.3)); T.px(x, y + 1, at(R, b + 0.4)); T.px(x, y + 2, at(R, b - 1.4)); } };

// 17: siege-ladder racks on a far wall: five oak ladders 96 tall hung on pegs from a rail, rungs every 8, a spare long one leaning
export const ladderRacks = () => { const H = 232, T = new Tx(H); dusk(T, H, { cloud: 56, cs: 31 }); const y0 = H - 124;
  farWall(T, 0, W, y0, H, { R: Dp, base: 3.2, seed: 101, ch: 12, bw: 32 }); farMerlons(T, 0, W, y0 - 1, { base: 3.3, mw: 20, cw: 12 }); walkLine(T, y0 + 3, Dp, 3.1);
  for (let k = 0; k < 5; k++) { const cx = 46 + k * 100, w = 22, top = H - 112, bot = H - 14, off = k % 2 ? 6 : 0;
    for (let y = top - 6; y < top; y++) for (let x = cx - 18; x < cx + 18; x++) T.px(x, y, at(Bk, y === top - 6 ? 3 : 1.4)); for (const px of [cx - 14, cx + 12]) for (let y = top - 6; y < top + 4; y++) for (let i = 0; i < 3; i++) T.px(px + i, y, at(Bk, 1.8 + i * 0.5));
    for (let y = top; y < bot; y++) for (const rx of [cx - w / 2, cx + w / 2 - 3]) for (let i = 0; i < 3; i++) T.px(rx + i, y, at(Bk, 2 + (i === 2 ? 1.1 : i === 0 ? -0.6 : 0.2)));
    for (let y = top + 6 + off; y < bot - 2; y += 9) for (let x = cx - w / 2 + 3; x < cx + w / 2 - 3; x++) T.px(x, y, at(Bk, 2.6 + (x > cx + 4 ? 0.3 : 0))); for (let x = cx - 14; x < cx + 16; x++) T.px(x, bot, at(Dp, 0.8)); }
  // a long spare ladder leaning on the merlons at the strip's seam
  for (let y = 0; y < 100; y++) for (const rx of [-10, 6]) for (let i = 0; i < 3; i++) T.px(rx + i + Math.round(y * 0.06), y0 - 12 + y, at(Bk, 1.8 + i * 0.5)); for (let y = 6; y < 100; y += 9) for (let x = -7; x < 6; x++) T.px(x + Math.round(y * 0.06), y0 - 12 + y, at(Bk, 2.6));
  mist(T, y0 - 10, y0 + 20, { k: 1.2 }); foot(T, 6); return T; };

// 18: a bastion with a timber hoarding: a flat-faced nose 220 wide, 140 tall, slit rows, a gallery of plank with firing slots and a shingle roof on raked brackets
export const bastionHoarding = () => { const H = 248, T = new Tx(H); dusk(T, H, { cloud: 46, cs: 33, y1: H * 0.5 }); const y0 = H - 96;
  farWall(T, 0, W, y0, H, { R: Dp, base: 3.6, seed: 111, ch: 12, bw: 32 }); farMerlons(T, 0, W, y0 - 1, { base: 3.7 }); walkLine(T, y0 + 3, Dp, 3.4);
  const x0 = 146, x1 = 366, wt = H - 150; farWall(T, x0, x1, wt, H, { R: Dp, base: 2.9, seed: 112, ch: 12, bw: 32 }); for (const [sx, sy] of [[x0 + 36, H - 96], [x0 + 110, H - 96], [x1 - 36, H - 96], [x0 + 36, H - 40], [x0 + 110, H - 40], [x1 - 36, H - 40]]) farSlit(T, sx, sy, 24, {});
  for (let x = x0 - 3; x < x1 + 3; x++) for (let j = 0; j < 4; j++) T.px(x, wt + j, at(Dp, j === 0 ? 4.4 : j === 3 ? 1.6 : 3.2));
  for (let x = x0 + 8; x < x1 - 10; x += 22) for (let k = 0; k < 14; k++) for (let j = 0; j < 4; j++) T.px(x + j, wt - 2 + k, at(Bk, 1.8 + (j > 2 ? 0.7 : 0)));
  const gy1 = wt - 2, gy0 = gy1 - 34; for (let x = x0 - 6; x < x1 + 6; x++) for (let y = gy0; y < gy1; y++) { const lx = (x - x0 + 6) % 9; T.px(x, y, at(Bk, 2.2 + (lx === 0 ? -1 : lx === 8 ? 0.4 : 0) + (y === gy0 ? 0.8 : 0) + (x > x1 ? 0.3 : 0))); }
  for (let x = x0 + 4; x < x1 - 6; x += 22) for (let y = gy0 + 10; y < gy0 + 18; y++) for (let i = 0; i < 12; i++) T.px(x + i, y, at(Dp, 0.4));
  for (let y = gy0 - 18; y < gy0; y++) for (let x = x0 - 12; x < x1 + 12; x++) T.px(x, y, at(Bk, 1.4 + ((x + (y % 2) * 4) % 8 === 0 ? -0.6 : 0) + (y === gy0 - 18 ? 1.2 : 0) + (x > x1 + 6 ? 0.5 : 0)));
  farPennant(T, x1 - 20, gy0 - 18 - 36, 14, 7, { ph: 1 }); mist(T, H - 60, H, { k: 1.3 }); foot(T, 6); return T; };

// 19: chimney stacks and smoke over barracks roofs: five long hip roofs in a row, stacks every 60, grey smoke columns drifting right
export const smokeBarracks = () => { const H = 224, T = new Tx(H); dusk(T, H, { cloud: 36, cs: 35, y1: H * 0.6 });
  const roofs = [[0, 104, 104], [102, 100, 96], [204, 108, 108], [310, 92, 98], [400, 112, 102]];
  roofs.forEach(([x0, w, h], i) => { const top = H - h, x1 = x0 + w, eave = H - 62; farWall(T, x0 + 2, x1 - 2, eave, H, { R: Dp, base: 2.9, seed: 120 + i, ch: 12, bw: 32 });
    T.poly([[x0 - 3, eave], [x0 + 22, top + 14], [x1 - 22, top + 14], [x1 + 3, eave]], (x, y) => at(Dp, 2 + (x > x1 - 24 ? 0.8 : x < x0 + 10 ? -0.4 : 0.1) + (y === top + 14 ? 1.5 : 0) + (((H - y) % 5 === 0) ? -0.5 : 0)));
    for (let k = 0; k < 2; k++) { const cx = x0 + 22 + k * (w - 58); for (let y = top - 4; y < top + 18; y++) for (let j = 0; j < 9; j++) T.px(cx + j, y, at(Dp, 3 + (j > 6 ? 1 : j < 1 ? -1 : 0))); for (let j = -1; j < 10; j++) T.px(cx + j, top - 5, at(Dp, 4.8)); smoke(T, cx + 4, top - 6, 44 + (i * 7) % 20, { seed: i * 3 + k, drift: 20 + k * 8, base: 1.6 + (k ? 0.3 : 0) }); }
    for (let k = 0; k < 4; k++) { const wx = x0 + 10 + k * ((w - 30) / 3 | 0); for (let y = H - 40; y < H - 20; y++) for (let x = wx; x < wx + 8; x++) T.px(x, y, at(Dp, 0.8)); } });
  pane(T, 58, H - 38, 7, 12, { t: 2.5 }); pane(T, 328, H - 38, 7, 12, { t: 2.4 }); mist(T, H - 56, H, { k: 1.5 }); foot(T, 6); return T; };

// 20: the cinder-smoke pall: heavy banded smoke over everything with the moon behind it, a dim row of tower tops below
export const cinderPall = () => { const H = 224, T = new Tx(H); sky(T, H, { top: 0.8, bot: 4.8, pow: 0.9, y1: H * 0.7 }); stars(T, 4, 40, 14, 9); moon(T, 190, 52, 16, { halo: 52 });
  cloudBand(T, 130, 70, { seed: 41, base: 1.4, R: Cl }); cloudBand(T, 100, 44, { seed: 43, base: 1.8 }); cloudBand(T, 168, 50, { seed: 51, base: 1.2 });
  const y0 = H - 66; farWall(T, 0, W, y0, H, { R: Dp, base: 2.8, seed: 131, ch: 12, bw: 32 }); farMerlons(T, 0, W, y0 - 1, { base: 2.9 }); [40, 200, 330, 460].forEach((x, i) => slab(T, x, x + 36, H - 120 + (i % 2) * 14, H, { R: Dp, base: 2.5, mw: 10, cw: 7, mh: 8, slits: [[x + 18, H - 70, 20]] }));
  mist(T, y0 - 20, y0 + 10, { k: 2.2, seed: 6 }); foot(T, 6); return T; };

// 21: a rain-streaked granite flank: a great wall face to the top, vertical wet streaks 2 px wide that run 14 to 30 down from each course, dark wet patches, a merlon row, slits
export const rainGranite = () => { const H = 232, T = new Tx(H); dusk(T, H, { y1: H * 0.3, cloud: 30, cs: 53 }); const y0 = 46;
  farWall(T, 0, W, y0, H, { R: Dp, base: 3.2, seed: 141, ch: 13, bw: 32, vary: 1.4 }); farMerlons(T, 0, W, y0 - 1, { base: 3.3, mw: 22, cw: 12 }); walkLine(T, y0 + 3, Dp, 3.2);
  for (let x = 0; x < W; x += 2) { const n = hash(x >> 1, 1, 77); if (n < 0.55) continue; const len = 14 + Math.floor(hash(x >> 1, 2, 77) * 20), sy = y0 + 8 + Math.floor(hash(x >> 1, 3, 77) * (H - y0 - 40)); const wet = n < 0.8; for (let j = 0; j < len; j++) { const c = T.get(x, sy + j); if (c >>> 24) { T.px(x, sy + j, lit(c, wet ? -1 : 1)); T.px(x + 1, sy + j, lit(T.get(x + 1, sy + j), wet ? -1 : 1)); } } }
  for (let k = 0; k < 8; k++) { const cx = Math.floor(hash(k, 5, 7) * W), cy = y0 + 30 + Math.floor(hash(k, 6, 7) * (H - y0 - 70)); for (let j = -9; j < 10; j++) for (let i = -22; i < 22; i++) if ((i / 22) ** 2 + (j / 9) ** 2 < 1) { const c = T.get(cx + i, cy + j); if (c >>> 24) T.px(cx + i, cy + j, lit(c, -1)); } }
  slitRows(T, [60, 188, 316, 444], [y0 + 74, y0 + 150], 26, {}); mist(T, y0 - 6, y0 + 16, { k: 1.2 }); foot(T, 6); return T; };

// 22: fog drifting in a passage: three vault ribs and piers in near-black, a lit far mouth, bands of fog lifting the piers' feet
export const fogPassage = () => { const H = 208, T = new Tx(H); T.rect(0, 0, W, H, at(Dp, 1)); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 0.8 + (y / H) * 0.8 + (fb(x, 61, y >> 4) - 0.5) * 0.6));
  // the far mouth: three bays of dusk sky between piers
  for (const cx of [86, 256, 426]) for (let y = 30; y < H - 20; y++) for (let x = cx - 40; x < cx + 40; x++) { const dy = 70 - y, dx = x - cx, inA = dy <= 0 || Math.hypot(dx / 40, dy / 40) < 1; if (inA) T.px(x, y, at(Sk, 3.4 + (y - 30) / 150 * 1.6)); }
  for (const px of [0, 171, 341]) { for (let y = 0; y < H; y++) for (let x = px - 16; x < px + 16; x++) { const u = (x - px) / 16; T.px(x, y, at(Dp, 2.4 + Math.round(u * 2) / 2 + (y % 14 === 0 ? -0.8 : 0))); } for (let x = px - 20; x < px + 20; x++) for (let j = 0; j < 6; j++) T.px(x, H - 14 + j, at(Dp, j === 0 ? 4 : 2.2)); }
  for (let x = 0; x < W; x++) for (let j = 0; j < 12; j++) T.px(x, H - 12 + j, at(Dp, 2 - j * 0.08));
  mist(T, 60, 120, { k: 2.6, seed: 12 }); mist(T, 110, 175, { k: 3.2, seed: 15 }); mist(T, H - 60, H, { k: 2.2, seed: 18 }); foot(T, 4, 0.5); return T; };

// 23: tall narrow turret tops: six turrets 26 to 32 wide, 150 to 210 tall, corbelled heads, slate cones, slits; a haze of far wall behind
export const turretTops = () => { const H = 256, T = new Tx(H); dusk(T, H, { cloud: 40, cs: 57, y1: H * 0.5 }); const y0 = H - 92;
  farWall(T, 0, W, y0, H, { R: Dp, base: 3.9, seed: 151, ch: 12, bw: 32 }); farMerlons(T, 0, W, y0 - 1, { base: 4 }); mist(T, y0 - 20, y0 + 20, { k: 1.4 });
  [[30, 150], [112, 196], [208, 168], [300, 210], [388, 160], [456, 188]].forEach(([x, h], i) => { const w = 26 + (i % 3) * 3, cx = x + w / 2, top = H - h; for (let y = top; y < H; y++) for (let i2 = 0; i2 < w; i2++) { const u = (i2 + 0.5 - w / 2) / (w / 2); T.px(x + i2, y, at(Dp, 2.8 + Math.round(u * 1.6) / 2 + (((H - y) % 12) === 0 ? -0.7 : 0))); }
    for (let x2 = x - 4; x2 < x + w + 4; x2++) for (let j = 0; j < 6; j++) T.px(x2, top + j, at(Dp, j === 0 ? 4.4 : j === 5 ? 1.6 : 3.2 + (x2 > x + w ? 0.6 : 0)));
    T.poly([[x - 3, top], [cx, top - 40 - (i % 2) * 10], [x + w + 3, top]], (px, py) => at(Dp, 2.1 + (px > cx ? 0.9 : -0.3) + (((H - py) % 5) === 0 ? -0.5 : 0))); T.px(cx, top - 42 - (i % 2) * 10, at(Ir, 3)); for (let j = 0; j < 8; j++) T.px(cx, top - 50 - (i % 2) * 10 + j, at(Ir, 2.4));
    for (let k = 0; k < 4; k++) { const sy = top + 34 + k * 36; if (sy < H - 30) farSlit(T, cx, sy, 22, { lit: i === 3 && k === 1 }); } });
  mist(T, H - 70, H, { k: 1.4 }); foot(T, 6); return T; };

// 24: the castle crag, far behind: a low hazy ridge of rock with a tiny castle of towers on it, almost the sky's own tone
export const cragFar = () => { const H = 176, T = new Tx(H); sky(T, H, { top: 1.2, bot: 6.4, pow: 0.8, y1: H * 0.8 }); cloudBand(T, 56, 18, { seed: 61, base: 2.4 });
  const ridge = (x) => H - 62 - Math.round(fb(x, 71) * 40 + (tn(x, 8, 73) - 0.5) * 6 + 26 * Math.max(0, 1 - Math.abs(((x + 256) % 512) - 256) / 120)); const base = 4.6;
  for (let x = 0; x < W; x++) { const top = ridge(x); for (let y = top; y < H; y++) T.px(x, y, at(Dp, base - (y - top) * 0.012 + (y === top ? 0.8 : 0) + (tn(x, 16, 75, y >> 3) - 0.5) * 0.9)); }
  const cx = 256, cy = ridge(256) + 3; slab(T, cx - 30, cx - 10, cy - 50, cy, { R: Dp, base: 4.1, mw: 7, cw: 5, mh: 6, ch: 10 }); slab(T, cx + 8, cx + 30, cy - 66, cy, { R: Dp, base: 4.0, mw: 7, cw: 5, mh: 6, ch: 10 }); farWall(T, cx - 10, cx + 8, cy - 34, cy, { R: Dp, base: 4.2 });
  farWall(T, cx + 30, cx + 56, cy - 30, cy, { R: Dp, base: 4.2 }); farMerlons(T, cx + 30, cx + 56, cy - 31, { base: 4.3, mw: 7, cw: 5, mh: 5 }); farMerlons(T, cx - 10, cx + 8, cy - 35, { base: 4.3, mw: 7, cw: 5, mh: 5 });
  pane(T, cx + 16, cy - 50, 3, 5, { t: 2 }); mist(T, H - 74, H - 30, { k: 2.2, seed: 7 }); foot(T, 4, 0.4); return T; };

export const C = [
  { k: 'par_ladder_racks', title: 'Siege-ladder racks on a far wall', paint: ladderRacks },
  { k: 'par_bastion_hoarding', title: 'A bastion with a timber hoarding', paint: bastionHoarding },
  { k: 'par_smoke_barracks', title: 'Chimney stacks and smoke over barracks roofs', paint: smokeBarracks },
  { k: 'par_cinder_pall', title: 'Cinder-smoke pall with the moon behind', paint: cinderPall },
  { k: 'par_rain_granite', title: 'Rain-streaked granite flank', paint: rainGranite },
  { k: 'par_fog_passage', title: 'Fog drift in a passage', paint: fogPassage },
  { k: 'par_turret_tops', title: 'Tall narrow turret tops', paint: turretTops },
  { k: 'par_crag_far', title: 'The castle crag far behind, lower and hazier', paint: cragFar },
];

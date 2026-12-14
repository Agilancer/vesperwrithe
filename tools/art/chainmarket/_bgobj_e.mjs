// Chainmarket bgobj, part E: the tavern, the inn-yard gallery, the guild chapel, the tally house, the watch-house, the gibbet-lite frame.
import * as K from './_bgobj_parts.mjs';
import { shell } from './_bgobj_a.mjs';
const { mk, at, hash, lit, lsc, LS, slab, ashlar, doorway, win, plinth, quoins, wall, belt, upperWins, shopWin, bulkhead, awning, signArm, signBoard, crowGable, chimney, parapet, hipRoof, slateBand, dormer, hatch, EMB,
  beam, iron, ball, padlock, planks, hplanks, shutterWall, shutters, counter, barrel, crate, sack, basket, lamp, plaque, chain, hoist, post, cornice, banner, oculus, louvres, bell, wheel, shade, Wd, Ir, Bz, Dp, Gd, Wx, Sk, Gr, Cp, Ea, St, goods } = K;
const loft = (T, cx, y) => win(T, cx, y, 12, 16, { bars: true, mull: false, trans: false });

// 25: the tavern, the Counting Penny: a wide two-storey front, a double door 70 wide with a step block outside each jamb and a lit sliver inside, two lit windows, a brass penny sign on an arm
export function tavern() { return mk(360, 296, (T, W, H) => { const yb = H - 1, x0 = 60, x1 = 270, cxd = 165;
  const g = shell(T, x0, x1, yb, { seed: 53, steps: 4, chim: [x0 + 34, 28] });
  doorway(T, cxd, yb, { w: 70, head: 'seg', lit: true, stoop: { h: 8, d: 14 } }); plinth(T, x0, x1, yb, 7, [[cxd - 35 - 7 - 14, cxd + 35 + 7 + 14]]);
  for (const sx of [x0 + 28, x1 - 28]) { win(T, sx, yb - 76, 28, 36, { lit: true, bars: true, mull: true }); }
  upperWins(T, [x0 + 28, x0 + 76, x0 + 122, x0 + 170], g.floors[0], ['lit', 'bars', 'lit', 'bars'], { lintel: true }); loft(T, (x0 + x1) / 2, g.apex + 22);
  // a hooded lamp over the door on a short arm of its own pier is skipped; the brass penny: a disc 20 across with a square hole, hung from an arm at the right corner (lowest edge 92)
  const bx = x1 + 1, by = yb - 92 - 26 - 8; signArm(T, bx, by, 1, 40); const mx = bx + 28; T.rect(mx - 4, by + 2, 1, 6, at(Ir, 3)); T.rect(mx + 3, by + 2, 1, 6, at(Ir, 3)); slab(T, mx - 6, by + 8, mx + 6, by + 10, 3, Ir);
  ball(T, mx, by + 20, 11, Bz, 3.8); for (let y = by + 17; y < by + 23; y++) for (let x = mx - 3; x < mx + 3; x++) T.px(x, y, at(Dp, 0.4)); for (let a = -6; a <= 6; a++) { T.px(mx + a, by + 20 + 0 + (a === 0 ? 0 : 0), T.get(mx + a, by + 20)); }
  barrel(T, x0 - 14, yb, 22, 34); barrel(T, x0 - 36, yb, 22, 34); slab(T, x1 - 4, yb - 22, x1 + 36, yb - 18, 3.4, Wd); post(T, x1 + 2, yb - 18, yb, 4, 2.4); post(T, x1 + 30, yb - 18, yb, 4, 2.4); }); }

// 26: the inn-yard gallery: a flat two-storey gallery round the yard: a ground row of four limestone piers under flat lintels (clear 52 between, 80 to the lintel), an oak gallery with a balustrade above, an open stone stair from the left to the gallery floor, a hung lantern at 92
export function innGallery() { return mk(420, 250, (T, W, H) => { const yb = H - 1, gx0 = 130, gx1 = 400, pw = 18, n = 5, span = (gx1 - gx0 - pw) / (n - 1);
  // the yard's back wall in shadow, the gallery floor beam, the upper wall
  wall(T, gx0, gx1, yb - 100, yb, { ref: yb, seed: 55, quoins: false, d: 1.4 });
  ashlar(T, gx0 - 2, yb - 92, gx1 + 2, yb - 80, { ref: yb, t: 3.6, seed: 56, ch: 12 }); belt(T, gx0 - 4, gx1 + 4, yb - 84, 4);
  // ground piers and lintels
  for (let i = 0; i < n; i++) { const px = gx0 + i * span; ashlar(T, px, yb - 84, px + pw, yb - 8, { ref: yb, t: 3.5, seed: 57 + i, bw: 18, ch: 12 }); slab(T, px - 2, yb - 8, px + pw + 2, yb, 3.4, LS); slab(T, px - 2, yb - 92, px + pw + 2, yb - 84, 4.6, LS, { v: 1 }); }
  // the gallery above: oak floor face, posts, balustrade rail, the upper wall with lit windows behind
  wall(T, gx0, gx1, yb - 186, yb - 108, { ref: yb, seed: 58, quoins: false, d: 1.2 }); for (let i = 0; i < 4; i++) { const cx = gx0 + pw / 2 + (i + 0.5) * span; win(T, cx, yb - 170, 24, 36, { lit: i === 1 || i === 3, bars: i === 0, d: 1 }); }
  hplanks(T, gx0 - 6, yb - 106, gx1 + 6, yb - 96, { ph: 5, t: 2.4 }); slab(T, gx0 - 8, yb - 110, gx1 + 8, yb - 106, 3.6, Wd);
  for (let x = gx0 - 4; x < gx1 + 4; x += 10) { const bp = (x - gx0 + 4) / 10 | 0; for (let y = yb - 134; y < yb - 110; y++) { T.px(x + 1, y, at(Wd, 2.2)); T.px(x + 2, y, at(Wd, 3)); } } beam(T, gx0 - 8, yb - 138, gx1 + 8, yb - 134, 2.8, Wd);
  for (let i = 0; i <= n; i += 1) { const px = gx0 - 4 + i * ((gx1 - gx0 + 8) / n); post(T, Math.round(px) - 2, yb - 142, yb - 106, 5, 2.5); }
  slateBand(T, gx0 - 8, gx1 + 8, yb - 186, 30, { hip: 0.5 }); cornice(T, gx0 - 8, gx1 + 8, yb - 186, 5, 4);
  // the open stair: 12 steps 8 high, 12 deep, running right to the gallery floor at 108 (reads as a stone stair on a solid stringer); a handrail on iron posts
  const sx0 = 20, steps = 13, rise = 8, run = 8; for (let k = 0; k < steps; k++) { const x = sx0 + k * run, top = yb - (k + 1) * rise; slab(T, x, top, x + run + (k === steps - 1 ? 8 : 0), yb, 3.6, LS, { v: k & 1 }); T.rect(x, top, run, 1, lsc(5, 0)); }
  slab(T, sx0 + steps * run, yb - 108, gx0 - 6, yb - 104, 4.2, LS); ashlar(T, sx0 + steps * run, yb - 104, gx0 - 6, yb, { ref: yb, t: 3.4, seed: 60, bw: 16, ch: 12 });
  for (let k = 0; k <= steps; k += 3) { const x = sx0 + k * run + 2, top = yb - (k + 1) * rise; for (let y = top - 28; y < top; y++) T.px(x, y, at(Ir, y === top - 28 ? 4.5 : 2.8)); }
  for (let x = sx0; x < sx0 + steps * run; x++) { const y = yb - Math.floor((x - sx0) / run + 1) * rise - 28; T.px(x, y, at(Ir, 3.4)); T.px(x, y + 1, at(Ir, 2)); }
  // the hung lantern over the middle bay from the gallery beam: lowest edge at 92 over the ground, on a short chain
  const lx = Math.round(gx0 + pw / 2 + 2.5 * span); T.rect(lx - 1, yb - 138, 2, 4, at(Ir, 3)); lamp(T, lx, yb - 134, {}); }); }

// 27: the guild chapel: a plain porch (round-headed door 72 x 42) under a lean slate roof band, a lamp, a brass bell relief in a round panel, a crow gable with a bell-cote
export function guildChapel() { return mk(300, 300, (T, W, H) => { const yb = H - 1, x0 = 50, x1 = 220, cxd = 135;
  // nave front, two storeys high (one tall storey 150), gable with a bell-cote on the apex
  ashlar(T, x0, yb - 150, x1, yb, { ref: yb, t: 3.5, seed: 61 }); quoins(T, [[x0, 1], [x1, -1]], yb - 150, yb, yb, {}); belt(T, x0, x1, yb - 154, 3);
  const apex = crowGable(T, x0 + 1, x1 - 1, yb - 154, 4, { ref: yb, sh: 9 });
  // bell-cote: two small piers carrying an arch and the bell
  const bx = (x0 + x1) / 2; ashlar(T, bx - 12, apex - 26, bx - 4, apex + 2, { ref: yb, t: 3.5, seed: 62, ch: 9, bw: 8 }); ashlar(T, bx + 4, apex - 26, bx + 12, apex + 2, { ref: yb, t: 3.5, seed: 63, ch: 9, bw: 8 });
  for (let y = apex - 24; y < apex; y++) for (let x = bx - 4; x < bx + 4; x++) T.px(x, y, at(Dp, 0.4)); slab(T, bx - 14, apex - 32, bx + 14, apex - 26, 4.6, LS, { v: 1 }); bell(T, bx, apex - 22, 10, 14, { verd: true }); ball(T, bx, apex - 35, 3, St, 5);
  // the porch: two piers and a slate band as a pent roof, the door recessed behind (frame 72 x 42), a lamp on an arm
  const px0 = cxd - 52, px1 = cxd + 52; ashlar(T, px0, yb - 100, px1, yb, { ref: yb, t: 3.3, seed: 64, d: 0.4 });
  doorway(T, cxd, yb, { head: 'seg', stoop: { h: 4, d: 12 }, R: LS }); plinth(T, x0, x1, yb, 7, [[cxd - 28 - 12, cxd + 28 + 12]]);
  slateBand(T, px0 - 10, px1 + 10, yb - 104, 24, { hip: 0.6 }); cornice(T, px0 - 10, px1 + 10, yb - 104, 5, 4);
  signArm(T, x1 + 1, yb - 126, 1, 18, {}); lamp(T, x1 + 19, yb - 126, {});
  // the brass bell relief in a round panel on the nave wall above the porch: a bell 30 tall on a bronze disc
  oculus(T, cxd, yb - 134, 0, {}); ball(T, cxd, yb - 134, 16, Bz, 2.6); for (let j = 0; j < 20; j++) { const hw = 3 + Math.round(j * 0.45); for (let i = -hw; i < hw; i++) T.px(cxd + i, yb - 143 + j, at(Bz, 4.2 + (i > 1 ? 0.9 : i < -hw + 2 ? -0.7 : 0))); } T.rect(cxd - 8, yb - 124, 16, 2, at(Bz, 3)); ball(T, cxd, yb - 121, 2, Bz, 4);
  win(T, x0 + 24, yb - 122, 18, 40, { bars: true, mull: false }); win(T, x1 - 24, yb - 122, 18, 40, { bars: true, mull: false }); }); }

// 28: the notice-and-tally house: a limestone front with a great oak board wall covering most of it, ruled with chalk tallies (groups of five) and pinned bills; a door and a stone step outside its jambs
export function tallyHouse() { return mk(300, 190, (T, W, H) => { const yb = H - 1, x0 = 40, x1 = 260, cxd = 78;
  wall(T, x0, x1, yb - 112, yb, { ref: yb, seed: 65 }); belt(T, x0, x1, yb - 116, 4); parapet(T, x0, x1, yb - 116, 12, { ref: yb, fin: [x0 + 6, x1 - 6] });
  doorway(T, cxd, yb, { head: 'flat', stoop: { h: 8, d: 12 } }); plinth(T, x0, x1, yb, 7, [[cxd - 28 - 12, cxd + 28 + 12]]);
  // the board wall: 124 wide, 84 tall, oak planks, a stone frame, chalk tally groups in rows, bills pinned with brass tacks
  const bx0 = 134, bx1 = 252, by0 = yb - 100, by1 = yb - 14; slab(T, bx0 - 4, by0 - 4, bx1 + 4, by1 + 4, 3.7, LS, { v: 1 }); planks(T, bx0, by0, bx1, by1, { pw: 10, t: 2.1, seed: 12 });
  for (let r = 0; r < 5; r++) for (let g = 0; g < 5; g++) { const gx = bx0 + 6 + g * 22 - (g > 2 && r > 2 ? 0 : 0), gy = by0 + 8 + r * 12; if (r === 4 && g > 2) continue; if ((r * 5 + g) % 7 === 3) continue; for (let t = 0; t < 4; t++) T.rect(gx + t * 3, gy, 1, 6, at(Wx, 1.1 - (r & 1 ? 0.3 : 0))); for (let i = 0; i < 12; i++) T.px(gx - 1 + i, gy + 4 - Math.floor(i * 0.3), at(Wx, 1)); }
  for (const [bx, by, w, h] of [[bx0 + 14, by1 - 36, 16, 22], [bx0 + 40, by1 - 30, 14, 18], [bx0 + 70, by1 - 40, 18, 24], [bx1 - 28, by1 - 28, 14, 20]]) { slab(T, bx, by, bx + w, by + h, 1.4, Wx); for (let y = by + 4; y < by + h - 3; y += 4) T.rect(bx + 2, y, w - 4 - (y % 8 ? 2 : 0), 1, at(Dp, 2.2)); T.rect(bx + w / 2 | 0, by, 2, 2, at(Bz, 4)); }
  plaque(T, x0 + 8, yb - 60, 22, 14, { mark: true }); }); }

// 29: the watch-house of the Duke's men: a low one-storey house with a hip roof, a door, a barred window, a bench, and a forest-green banner on a short pole from the corner post (hem at 92)
export function watchHouse() { return mk(300, 220, (T, W, H) => { const yb = H - 1, x0 = 30, x1 = 190, cxd = 70;
  const g = shell(T, x0, x1, yb, { seed: 67, storeys: 1, roof: 'hip', h: 40, chim: [x1 - 28, 24] });
  doorway(T, cxd, yb, { head: 'flat', stoop: { h: 4, d: 12 } }); plinth(T, x0, x1, yb, 7, [[cxd - 28 - 12, cxd + 28 + 12]]);
  win(T, x1 - 46, yb - 72, 26, 34, { bars: true, lit: true }); slab(T, x1 - 76, yb - 22, x1 - 22, yb - 18, 3.4, Wd); post(T, x1 - 72, yb - 18, yb, 4, 2.4); post(T, x1 - 28, yb - 18, yb, 4, 2.4);
  // the banner pole: a timber post from the right corner, an arm at 136, the banner hung from it by two rings (hem 92)
  const px = x1 + 26; post(T, px, yb - 142, yb, 7, 2.5); slab(T, px - 3, yb - 6, px + 10, yb, 3.5, LS); beam(T, px - 40, yb - 142, px + 8, yb - 136, 2.7, Wd); for (let k = 0; k < 16; k++) { T.px(px - 1 - k, yb - 136 + Math.floor(k * 0.6), at(Wd, 2.3)); T.px(px - 1 - k, yb - 135 + Math.floor(k * 0.6), at(Wd, 1.6)); }
  banner(T, px - 24, yb - 137, 28, 43, Gr, 2.6, { band: [Gd, 2.2] }); plaque(T, cxd - 14, yb - 94, 28, 10, {}); }); }

// 30: the gibbet-lite frame: a short stone-footed post 8 wide to 200, a braced arm 62 long, one empty iron cage hung from it on a chain (22 x 56, lowest edge 102); a chain coil at the foot
export function gibbetLite() { return mk(170, 230, (T, W, H) => { const yb = H - 1, px = 40, U = 24;
  ashlar(T, px - 10, yb - 16, px + 18, yb, { ref: yb, t: 3.4, seed: 70, ch: 8, bw: 14 }); slab(T, px - 12, yb - 20, px + 20, yb - 16, 4.4, LS, { v: 1 });
  post(T, px, yb - 176 - U, yb - 20, 8, 2.4); for (const y of [yb - 60, yb - 120, yb - 168 - U]) iron(T, px - 1, y, px + 9, y + 3, 3);
  beam(T, px + 8, yb - 178 - U, px + 70, yb - 172 - U, 2.5, Wd); for (let k = 0; k < 36; k++) { T.px(px + 8 + k, yb - 172 - U + Math.floor(k * 0.7), at(Wd, 2.3)); T.px(px + 8 + k, yb - 171 - U + Math.floor(k * 0.7), at(Wd, 1.6)); T.px(px + 8 + k, yb - 170 - U + Math.floor(k * 0.7), at(Wd, 1.2)); } iron(T, px + 66, yb - 180 - U, px + 70, yb - 170 - U, 3.4);
  const cx = px + 66, top = yb - 168 - U; chain(T, cx + 2, top + 2, cx + 2, top + 16, 0, { step: 3.5 });
  const cy = top + 16, ch = 56, cx0 = cx - 9; ball(T, cx + 2, cy, 3, Ir, 3.4); for (let y = cy + 2; y < cy + 14; y++) { const hw = 1 + (y - cy - 2) * 0.8; for (let x = Math.floor(cx + 2 - hw); x < Math.ceil(cx + 2 + hw); x++) T.px(x, y, at(Ir, 2.6 + (x > cx + 2 ? 0.8 : 0))); }
  for (let y = cy + 14; y < cy + 14 + ch; y++) for (let k = 0; k < 6; k++) { const bx = cx0 + 1 + k * 4; T.px(bx, y, at(Ir, 2.6)); T.px(bx + 1, y, at(Ir, 3.8)); }
  for (const y of [cy + 14, cy + 14 + 18, cy + 14 + 36, cy + 14 + ch - 3]) { iron(T, cx0 - 1, y, cx0 + 24, y + 3, 3.2); } slab(T, cx0 - 2, cy + 14 + ch, cx0 + 25, cy + 14 + ch + 4, 3, Ir);
  for (let y = cy + 20; y < cy + 14 + 44; y++) { T.px(cx0 + 21, y, at(Dp, 0.4)); T.px(cx0 + 22, y, at(Dp, 0.4)); } iron(T, cx0 + 17, cy + 14 + 22, cx0 + 25, cy + 14 + 25, 3.4);
  chain(T, px + 24, yb - 4, px + 56, yb - 4, 3, {}); }); }

export const E_ = [
  { k: 'cm_tavern_penny', title: 'The Counting Penny tavern: a double door with step blocks, lit windows, a brass penny sign', paint: tavern },
  { k: 'cm_inn_gallery', title: 'The inn-yard gallery: piers, an oak gallery, an open stair and a hung lantern', paint: innGallery },
  { k: 'cm_guild_chapel', title: 'The guild chapel: a porch, a brass bell relief, a bell-cote on the gable', paint: guildChapel },
  { k: 'cm_tally_house', title: 'The notice-and-tally house: an oak board wall of tallies and pinned bills', paint: tallyHouse },
  { k: 'cm_watch_house', title: "The watch-house of the Duke's men: a hip roof, a bench, a green banner on a post", paint: watchHouse },
  { k: 'cm_gibbet_lite', title: 'The gibbet-lite frame: a post and arm with one empty cage on a chain', paint: gibbetLite },
];

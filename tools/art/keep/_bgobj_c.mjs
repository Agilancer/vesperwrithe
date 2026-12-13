// The Castle Keep's large background objects, part C. ROSTER
//   key_wheel       130x170  a spoked oak wheel on a post and foot, an iron-shod rim, pegs on its face from which keys of the castle hang
//   hound_pair      300x160  two stone hell-hounds on plinths: one seated, one standing head low, horns, collars; a doorway's width apart
//   cloth_of_estate 230x240  a throne on a three-step dais under a cloth of estate: backdrop, tester with fringe on wall brackets, the bell
//   hall_arch       290x300  the hall's transverse pointed arch on two clustered piers: nested mouldings, carved capitals, a gilt boss with the bell
//   demon_atlas     150x150  a crouching horned demon carrying a stone beam on its shoulders and raised fists, wings folded, tail curled
//   oriel_bay       170x160  a projecting bay window of three lights between two angled ones, transomed, on a stepped corbel, crowned by a gable
//   banner_wall     380x210  two rods of the lesser lords' banners (chevron, cross, saltire, bend, pale, chief, bell), hung from wall plates
//   siege_model     320x115  a model of a besieged castle on a trestle table: towers, curtain, keep, tents, trebuchets, belfry, ranks of blocks
//   clarion_rack    200x130  a wall rack of six heralds' trumpets on pegs, each with its banner slung beneath
//   bell_board      240x115  a servants' bell board: twelve bells on coiled springs and bracket arms, labels over each, cranks and wires
import { Tx, mk, puff, P, Ee, bar, disc, block, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Ste, Lt, Bn, Gl, GR, GG, Rg, Wx, Mb, HP, bayer, ashlar, bricks, boards, planksH, beam, post, strap, brace, stroke, lancet, roundArch, segArch, inside, ring, quarry, drape, bell, chainV, flame, torch, lamp, shaft, heater, plinth, cornice, pool, shade, sink, rect, spr } from './_bgobj_kit.mjs';
const Gn = E.grass;

// 21. a wheel of the castle's keys
export function keyWheel() { return mk(180, (T, cx) => { const FL = 176, WY = 84, WR = 50;
  puff(T, [bar(cx - 36, FL - 2, cx, FL - 30, 8), bar(cx + 36, FL - 2, cx, FL - 30, 8), bar(cx, FL - 30, cx, WY, 9)], Wd, 3, { r: 4 }); block(T, cx - 40, FL - 6, 80, 6, Wd, 3);
  for (let a = 0; a < 8; a++) { const an = a * Math.PI / 4 + Math.PI / 8; puff(T, [bar(cx, WY, cx + Math.cos(an) * (WR - 5), WY + Math.sin(an) * (WR - 5), 5)], Wd, 3, { r: 2 }); }
  for (let y = WY - WR - 3; y <= WY + WR + 3; y++) for (let x = cx - WR - 3; x <= cx + WR + 3; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - WY); if (d >= WR - 7 && d < WR + 2) { const l = ((x - cx) * 0.5 - (y - WY) * 0.7) / d; T.px(x, y, d > WR - 1.2 ? at(Ir, 2.6 + (l > 0.3 ? 1.6 : 0)) : d > WR - 3 ? at(Ir, 1.6) : at(Wd, 2.6 + (l > 0.25 ? 1 : l < -0.4 ? -1 : 0) + (d < WR - 5.5 ? 0 : 0))); } }
  disc(T, cx, WY, 9, Ir, 3.2); disc(T, cx, WY, 4, Gd, 3.4);
  // the pegs ring and the keys hung from them by their bows
  const keys = []; const n = 16; for (let i = 0; i < n; i++) { const an = -Math.PI / 2 + i * Math.PI * 2 / n, px = Math.round(cx + Math.cos(an) * 36), py = Math.round(WY + Math.sin(an) * 36); keys.push([px, py, i]); }
  keys.forEach(([px, py, i]) => { T.rect(px - 1, py - 1, 3, 3, at(Ir, 5)); const len = 13 + (i * 5 % 5) * 2, R = [Ir, Bz, Gd, Ste][i % 4], b = [4, 3.6, 3.2, 3][i % 4]; disc(T, px, py + 6, 3.4, R, b); T.ellipse(px, py + 6, 1.4, 1.4, 0); for (let j = 0; j < len; j++) { T.px(px, py + 9 + j, at(R, b + 0.6)); T.px(px + 1, py + 9 + j, at(R, b - 0.8)); } for (const q of [0, 3, 5]) if (q < len - 2) T.rect(px + 2, py + 9 + len - 2 - q, 3 + (q % 2), 2, at(R, b)); T.rect(px - 2, py + 8, 6, 1, at(R, b + 1)); });
  // the bell on the hub plate, and a bar that holds the wheel from turning
  bell(T, cx, WY - 4, Gd, 0.8); T.rect(cx + WR + 4, WY - 20, 3, 28, at(Ir, 3)); T.rect(cx + WR + 2, WY - 22, 7, 3, at(Ir, 4)); }); }

// the seated or standing statue hounds (mastiffs with horns swept back, gilt collars)
function houndStat(T, x, y, dir, pose) { const L = (pts) => P(pts.map(([a, b]) => [x + a * dir, y + b])), R = St, B = 3.4, eye = (px, py) => { T.rect(x + px * dir - 1, y + py, 3, 2, at(Fl, 1.8)); };
  if (pose === 'sit') {
    puff(T, [L([[-16, 0], [34, 0], [34, -8], [-16, -9]]), L([[36, 0], [66, 0], [64, -9], [38, -11]])], R, B - 0.6, { r: 3 });
    puff(T, [Ee(x + 10 * dir, y - 26, 26, 26), L([[8, -10], [0, -42], [10, -70], [30, -86], [52, -84], [60, -60], [58, -20], [54, 0], [30, 0]])], R, B, { r: 8 });
    puff(T, [L([[40, 0], [58, 0], [60, -6], [56, -64], [42, -64]])], R, B + 0.5, { r: 4 });
    puff(T, [L([[28, -80], [32, -102], [48, -112], [72, -108], [90, -94], [92, -84], [74, -80], [58, -76], [44, -70]]), L([[58, -80], [90, -84], [92, -76], [72, -68], [58, -68]])], R, B + 0.2, { r: 6 });
    puff(T, [L([[44, -106], [34, -100], [34, -82], [44, -86], [50, -96]])], R, B - 0.6, { r: 3 });
    puff(T, [bar(x + 46 * dir, y - 108, x + 34 * dir, y - 120, 6), bar(x + 34 * dir, y - 120, x + 20 * dir, y - 116, 4)], Bn, 3, { r: 2 });
    puff(T, [L([[26, -82], [58, -80], [58, -73], [28, -72]])], Gd, 3.2, { r: 2 }); for (const q of [34, 44, 54]) T.rect(x + q * dir - 1, y - 78, 2, 2, at(Gd, 5));
    puff(T, [L([[-14, -8], [-34, -8], [-40, -2], [-34, 0], [-14, -1]])], R, B - 1, { r: 2 });
    eye(66, -99); T.rect(x + 88 * dir - 1, y - 89, 3, 3, at(Dp, 0)); for (const q of [74, 79]) T.rect(x + q * dir, y - 70, 2, 4, at(Bn, 5)); for (let i = 0; i < 4; i++) T.rect(x + (20 + i * 8) * dir, y - 40 + i * 4, 6, 1, at(R, B - 1));
  } else {
    puff(T, [L([[0, -52], [44, -60], [70, -54], [74, -38], [44, -30], [0, -34]])], R, B, { r: 7 }); puff(T, [L([[44, -62], [72, -56], [80, -34], [60, -24], [42, -34]])], R, B + 0.3, { r: 7 });
    for (const [a, c] of [[2, -0.7], [14, 0], [58, -0.2], [70, 0.4]]) puff(T, [L([[a, -40], [a + 14, -40], [a + 12, -18], [a + 15, 0], [a + 2, 0], [a + 3, -18]])], R, B + c, { r: 3 });
    puff(T, [L([[64, -56], [78, -72], [92, -72], [100, -64], [88, -50]])], R, B, { r: 5 }); puff(T, [L([[86, -74], [104, -76], [118, -66], [116, -56], [98, -54], [86, -56]])], R, B + 0.3, { r: 5 });
    puff(T, [L([[88, -72], [80, -66], [78, -54], [86, -58], [92, -66]])], R, B - 0.6, { r: 3 }); puff(T, [bar(x + 90 * dir, y - 74, x + 76 * dir, y - 86, 6), bar(x + 76 * dir, y - 86, x + 62 * dir, y - 82, 4)], Bn, 3, { r: 2 });
    puff(T, [L([[64, -62], [90, -66], [90, -58], [66, -54]])], Gd, 3.2, { r: 2 }); puff(T, [bar(x + 2 * dir, y - 50, x - 14 * dir, y - 70, 6), bar(x - 14 * dir, y - 70, x - 26 * dir, y - 64, 4)], R, B - 1, { r: 3 });
    eye(104, -66); T.rect(x + 117 * dir - 1, y - 62, 3, 3, at(Dp, 0)); for (const q of [106, 111]) T.rect(x + q * dir, y - 54, 2, 4, at(Bn, 5)); } }
// 22. two hell-hounds in stone
export function houndPair() { return mk(170, (T, cx) => { const FL = 166;
  for (const s of [-1, 1]) { block(T, cx + s * 120 - 44, FL - 22, 88, 22, St, 3, { courses: 11 }); block(T, cx + s * 120 - 38, FL - 28, 76, 6, St, 3.8); }
  houndStat(T, cx - 140, FL - 28, 1, 'sit'); houndStat(T, cx + 170, FL - 28, -1, 'stand'); }); }

// 23. a throne under a cloth of estate
export function clothOfEstate() { return mk(250, (T, cx) => { const FL = 246;
  for (let i = 0; i < 3; i++) block(T, cx - 108 + i * 24, FL - 8 * (i + 1), 216 - i * 48, 8, St, 3 + i * 0.4, { courses: 8 }); const dt = FL - 24;
  for (let x = cx - 40; x < cx + 40; x++) for (let y = 0; y < 24; y++) T.px(x, FL - 24 + 0 + 0, at(CP, 3.4));
  // the cloth: a hanging backdrop with a gilt border and the bell; the tester above on wall brackets with a fringed valance
  const bx = cx - 62, by = 30; drape(T, bx, by, 124, 168, CP, 1.6, { hem: 'straight', fw: 8, seed: 4, sw: 40, dev: (i, j, w, h) => { if (i < 3 || i >= w - 3 || j >= h - 3) return [Gd, 2.6]; if (i < 7 || i >= w - 7 || j >= h - 7) return [CP, 2.6]; return null; } });
  for (let y = 0; y < 10; y++) for (let x = 0; x < 150; x++) T.px(cx - 75 + x, 14 + y, at(CP, 2.4 + (y === 0 ? 1.4 : y > 7 ? -1 : 0) + ((x % 10) < 2 ? -0.8 : (x % 10) > 6 ? 0.8 : 0))); for (let x = 0; x < 150; x += 3) { T.rect(cx - 75 + x, 24, 2, 3 + (x % 6 ? 0 : 2), at(Gd, 3 - (x % 6 ? 1 : 0))); } T.rect(cx - 75, 12, 150, 3, at(Gd, 4)); T.rect(cx - 75, 12, 150, 1, at(Gd, 5));
  for (const s of [-1, 1]) { T.rect(cx + s * 80 - 3, 8, 6, 24, at(Ir, 3.4)); T.rect(cx + s * 80 - 5, 6, 10, 4, at(Ir, 4.4)); T.rect(cx + s * 76 - (s > 0 ? 0 : 0), 12, 6, 3, at(Ir, 3)); }
  bell(T, cx, 78, Gd, 1.4); T.ellipse(cx, 86, 14, 14, (x, y, u, v) => (Math.hypot(u, v) > 0.85 ? at(Gd, 3 + (u > 0 ? 1 : 0)) : 0));
  // the throne, frontal: arched back, panelled, bell finials, arms, a cushion
  const tx = cx, ty = dt; puff(T, [P([[tx - 28, ty - 6], [tx - 28, ty - 90], [tx - 20, ty - 100], [tx, ty - 108], [tx + 20, ty - 100], [tx + 28, ty - 90], [tx + 28, ty - 6]])], Wd, 3.2, { r: 5 });
  T.ellipse(tx, ty - 74, 18, 24, (x, y, u, v) => (y < ty - 40 ? at(CP, 2 + (u > 0.3 ? 1 : 0) + (Math.hypot(u, v) > 0.8 ? -1 : 0)) : 0)); for (let y = ty - 96; y < ty - 44; y++) { T.px(tx, y, at(Gd, 2.4)); }
  for (const s of [-1, 1]) { puff(T, [P([[tx + s * 28, ty - 36], [tx + s * 40, ty - 36], [tx + s * 40, ty - 8], [tx + s * 28, ty - 8]])], Wd, 3.2, { r: 3 }); puff(T, [Ee(tx + s * 36, ty - 40, 6, 4)], Gd, 3, { r: 3 }); disc(T, tx + s * 22, ty - 106, 4, Gd, 3.4); }
  puff(T, [P([[tx - 30, ty - 22], [tx + 30, ty - 22], [tx + 32, ty - 10], [tx - 32, ty - 10]])], CP, 3, { r: 3 }); T.rect(tx - 34, ty - 8, 68, 8, at(Wd, 3)); T.rect(tx - 34, ty - 8, 68, 1, at(Wd, 5)); bell(T, tx, ty - 120, Gd, 0.6);
  for (const s of [-1, 1]) { for (let j = 0; j < 8; j++) T.rect(cx + s * 48 - 2, dt - 8 + j, 4, 1, at(Gd, 3)); } }); }

// 24. the transverse arch of the hall
export function hallArch() { return mk(310, (T, cx) => { const FL = 306, hw = 76, t = 20, ys = FL - 150, px = hw + t;
  for (const s of [-1, 1]) { const x0 = s < 0 ? cx - px - 18 : cx + px - 30; ashlar(T, x0, ys, x0 + 48, FL - 14, Hl, 3, { seed: 3 + (s > 0 ? 1 : 0), ws: [16, 8, 24] });
    for (const [dx, w, b] of [[2, 11, 3], [18, 14, 3.6], [36, 10, 3]]) shaft(T, x0 + dx + w / 2, ys + 6, FL - 14, w, Hl, b, { cap: 10, base: 10 });
    block(T, x0 - 2, FL - 14, 52, 14, Hl, 3.4, { courses: 0 }); }
  ring(T, 'lancet', cx, ys, hw, t, ys + 4, Hl, 3.6, { seed: 8, n: 8 }); { const g1 = lancet(cx, ys, hw, 7), g2 = lancet(cx, ys, hw, 10); for (let y = ys - 200; y < ys + 4; y++) for (let x = cx - px; x < cx + px; x++) if (g2(x, y) && !g1(x, y) ) T.px(x, y, at(Hl, 1.6)); }
  for (const s of [-1, 1]) { const x0 = cx + s * (px - 1); for (let y = ys; y < ys + 10; y++) for (let x = -24; x < 24; x++) T.px(cx + s * (px + 4) + x, y, at(Hl, 4 - (y > ys + 6 ? 1.4 : 0) + (y === ys ? 1.4 : 0) + (x > 10 ? 0.6 : 0))); }
  const ay = ys - Math.sqrt(3) * hw - t + 4; disc(T, cx, ay + 4, 10, Gd, 3.2); bell(T, cx, ay - 1, Hl, 0.6); T.ellipse(cx, ay + 4, 9, 9, (x, y, u, v) => (Math.hypot(u, v) > 0.85 ? at(Gd, 3.4 + (u > 0 ? 1 : 0)) : 0));
  for (const s of [-1, 1]) { chainV(T, cx + s * 40, ay + 16, ay + 16, Ir, 3); } }); }

// 25. an atlas demon carrying a beam
export function demonAtlas() { return mk(160, (T, cx) => { const R = Hl, B = 3.2, ys = 8;
  block(T, cx - 76, ys, 152, 20, Hl, 4.2, { courses: 0 }); T.rect(cx - 76, ys + 18, 152, 2, at(Hl, 1.6));
  puff(T, [P([[cx - 38, ys + 30], [cx - 70, ys + 78], [cx - 54, ys + 100], [cx - 30, ys + 80]]), P([[cx + 38, ys + 30], [cx + 70, ys + 78], [cx + 54, ys + 100], [cx + 30, ys + 80]])], Dp, 2.4, { r: 4 });
  puff(T, [P([[cx - 40, ys + 56], [cx - 66, ys + 28], [cx - 60, ys + 20], [cx - 48, ys + 30], [cx - 30, ys + 50]]), P([[cx + 40, ys + 56], [cx + 66, ys + 28], [cx + 60, ys + 20], [cx + 48, ys + 30], [cx + 30, ys + 50]])], R, B, { r: 5 });
  puff(T, [P([[cx - 34, ys + 50], [cx + 34, ys + 50], [cx + 40, ys + 96], [cx + 24, ys + 112], [cx - 24, ys + 112], [cx - 40, ys + 96]]), Ee(cx - 18, ys + 68, 14, 12), Ee(cx + 18, ys + 68, 14, 12)], R, B + 0.2, { r: 8 });
  for (const s of [-1, 1]) { puff(T, [P([[cx + s * 30, ys + 96], [cx + s * 58, ys + 110], [cx + s * 56, ys + 126], [cx + s * 36, ys + 120], [cx + s * 22, ys + 108]])], R, B, { r: 5 }); puff(T, [P([[cx + s * 56, ys + 120], [cx + s * 66, ys + 148], [cx + s * 34, ys + 148], [cx + s * 36, ys + 124]])], R, B - 0.2, { r: 4 }); for (const dx of [58, 48, 40]) T.rect(cx + s * dx - 1, ys + 145, 3, 4, at(Bn, 3)); for (const dx of [-72, -62, -54]) T.rect(cx - s * dx - 1 + 0, ys + 19, 3, 6, at(R, B + 1)); }
  puff(T, [Ee(cx, ys + 44, 20, 22)], R, B + 0.3, { r: 8 }); puff(T, [P([[cx - 16, ys + 30], [cx - 26, ys + 10], [cx - 34, ys + 4], [cx - 36, ys + 12], [cx - 28, ys + 28]]), P([[cx + 16, ys + 30], [cx + 26, ys + 10], [cx + 34, ys + 4], [cx + 36, ys + 12], [cx + 28, ys + 28]])], Bn, 3.4, { r: 2 });
  puff(T, [P([[cx - 20, ys + 38], [cx - 32, ys + 32], [cx - 24, ys + 46]]), P([[cx + 20, ys + 38], [cx + 32, ys + 32], [cx + 24, ys + 46]])], R, B - 0.4, { r: 2 });
  T.rect(cx - 12, ys + 38, 8, 3, at(Dp, 0)); T.rect(cx + 5, ys + 38, 8, 3, at(Dp, 0)); T.rect(cx - 9, ys + 39, 3, 2, at(Fl, 1.8)); T.rect(cx + 7, ys + 39, 3, 2, at(Fl, 1.8)); T.rect(cx - 12, ys + 54, 26, 5, at(Dp, 0)); for (const x of [-9, -3, 3, 9]) T.rect(cx + x, ys + 54, 2, 3, at(Bn, 5)); T.rect(cx - 2, ys + 46, 4, 3, at(Hl, 1.6));
  for (const y of [ys + 76, ys + 84]) for (let x = -14; x <= 14; x += 7) T.rect(cx + x, y, 4, 1, at(Hl, 2));
  puff(T, [P([[cx + 22, ys + 108], [cx + 60, ys + 118], [cx + 70, ys + 100], [cx + 66, ys + 94], [cx + 60, ys + 106], [cx + 30, ys + 104]])], R, B - 0.6, { r: 3 }); }); }

// 26. a projecting bay window on a stepped corbel
export function orielBay() { return mk(170, (T, cx) => { const wy0 = 36, wy1 = 124;
  // the corbel: five courses stepping in to a carved point
  for (let i = 0; i < 5; i++) { const w = 66 - i * 10; block(T, cx - w, 126 + i * 8, 2 * w, 8, Hl, 3.6 - i * 0.2); } puff(T, [P([[cx - 14, 164], [cx + 14, 164], [cx + 4, 172], [cx - 4, 172]])], Hl, 3, { r: 3 }); bell(T, cx, 150, Gd, 0.4);
  // the bay: the middle window face-on, the two splayed lights narrower, mullions and transoms
  ashlar(T, cx - 66, wy0 - 8, cx + 66, wy1 + 4, Hl, 3, { seed: 12, ws: [16, 24] });
  const lights = [[cx - 48, 12, 30], [cx - 21, 16, 0], [cx, 16, 0], [cx + 21, 16, 0], [cx + 48, 12, 30]].filter((_, i) => i !== 2);
  const win = (lx, w) => { inside(T, rect(lx - w / 2, wy0, lx + w / 2, wy1 - 6), lx - w / 2, wy0, lx + w / 2, wy1 - 6, () => 0); quarry(T, rect(lx - w / 2, wy0, lx + w / 2, wy1 - 6), lx - w / 2, wy0, lx + w / 2, wy1 - 6, Gl, 2, { seed: Math.round(lx), p: 8, pick: (x, y) => (y > wy0 + 12 && y < wy0 + 24 && ((x + lx) % 3) ? GG : Gl) }); T.rect(lx - w / 2, wy0 + 40, w, 3, at(Hl, 3)); T.rect(lx - w / 2, wy0 + 40, w, 1, at(Hl, 5)); };
  win(cx - 50, 14); win(cx - 25, 16); win(cx, 16); win(cx + 25, 16); win(cx + 50, 14); for (const dx of [-62, -37, -12, 12, 37, 62]) T.rect(cx + dx - 2, wy0 - 6, 5, wy1 - wy0 + 4, at(Hl, 3.6 + (dx > 0 ? 0.4 : 0)));
  for (let x = cx - 66; x < cx + 66; x++) { T.px(x, wy0 - 8, at(Hl, 6)); T.px(x, wy0 - 7, at(Hl, 5)); T.px(x, wy1 + 4, at(Hl, 1)); }
  // the crown: a cornice, then three pointed gables with finials
  for (let j = 0; j < 8; j++) T.rect(cx - 72, wy0 - 16 + j, 144, 1, at(Hl, [6, 5, 4, 3.4, 3, 3, 2.4, 2][j])); for (const dx of [-44, 0, 44]) { T.poly([[cx + dx - 20, wy0 - 16], [cx + dx + 20, wy0 - 16], [cx + dx, wy0 - 44]], (x, y) => at(Hl, 3.6 + (x > cx + dx ? 0.6 : 0) - ((y % 8) === 7 ? 1.4 : 0))); disc(T, cx + dx, wy0 - 46, 3, Gd, 3.4); } }); }

// 27. a wall of the lesser lords' banners
export function bannerWall() { return mk(220, (T, cx) => { const x0 = cx - 190, DV = { chev: (i, j, w) => (Math.abs(Math.abs(i - w / 2) * 0.9 - (j - 34) * 0.9) < 2.4 ? [Gd, 3] : null), cross: (i, j, w) => ((Math.abs(i - w / 2) < 2.4 && j > 8 && j < 70) || (Math.abs(j - 28) < 2.4 && Math.abs(i - w / 2) < 12) ? [Gd, 3] : null), salt: (i, j, w) => (Math.abs(Math.abs(i - w / 2) - Math.abs(j - 40) * 0.5) < 2 && Math.abs(j - 40) < 30 ? [Gd, 3] : null), bend: (i, j, w) => (Math.abs(i - j * 0.34 - 6) < 4 ? [Gd, 3] : null), pale: (i, j, w) => (Math.abs(i - w / 2) < 5 ? [Gd, 3] : null), chief: (i, j, w) => (j > 6 && j < 24 ? [Gd, 3] : null), bell: () => null, split: (i, j, w) => (i > w / 2 ? [Ir, 2] : null) };
  const rows = [[26, [['chev', CP, 36, 92], ['bell', Ir, 34, 76], ['cross', CP, 38, 94], ['salt', Gl, 34, 84], ['pale', Gn, 36, 96], ['bend', Ir, 36, 80], ['chief', CP, 38, 96], ['split', CP, 34, 70]]], [136, [['bell', CP, 30, 56], ['salt', Ir, 30, 64], ['chev', Gl, 30, 50], ['cross', Gn, 32, 62], ['bend', CP, 30, 52], ['pale', Ir, 32, 66]]]];
  rows.forEach(([y, list], r) => { const n = list.length, span = r ? 330 : 380, rx = r ? cx - 165 : x0; beam(T, rx - 6, y - 8, rx + span + 6, 5, Wd, 3.4); for (const e of [rx - 12, rx + span + 4]) { T.rect(e, y - 12, 8, 14, at(Ir, 3.4)); T.rect(e, y - 12, 8, 2, at(Ir, 5)); T.rect(e + 2, y - 6, 4, 4, at(Ir, 1.6)); } disc(T, rx - 8, y - 6, 3, Gd, 3.4); disc(T, rx + span + 8, y - 6, 3, Gd, 3.4);
    const gap = span / n; list.forEach(([kd, R, w, h], i) => { const x = Math.round(rx + gap * i + (gap - w) / 2); for (let q = 0; q < 3; q++) T.rect(x + 3 + q * (w / 3 - 1), y - 3, 2, 5, at(Ir, 3)); drape(T, x, y + 1, w, h, R, R === Ir ? 1.6 : R === Gl ? 2 : 1.8, { hem: i % 3 === 1 ? 'points' : 'swallow', pts: 2, tail: Math.round(w * 0.3), fw: 6, trim: true, sides: false, seed: i + r * 4, dev: (a, b, ww, hh) => { const d = DV[kd](a, b, ww); return d; } }); if (kd === 'bell') bell(T, x + Math.round(w / 2), y + 18, Gd, 0.2); }); }); }); }

// 28. a model of a siege on a trestle table
export function siegeModel() { return mk(130, (T, cx) => { const FL = 126, TT = FL - 38;
  for (const s of [-1, 1]) puff(T, [bar(cx + s * 120, TT + 8, cx + s * 130, FL - 1, 6), bar(cx + s * 140, TT + 8, cx + s * 130, FL - 1, 6)], Wd, 2.6, { r: 2 }); T.rect(cx - 150, TT, 300, 8, at(Wd, 3.2)); T.rect(cx - 150, TT, 300, 1, at(Wd, 5)); T.rect(cx - 150, TT + 7, 300, 1, at(Wd, 1)); T.rect(cx - 124, FL - 18, 248, 4, at(Wd, 2.4)); T.rect(cx - 124, FL - 18, 248, 1, at(Wd, 4));
  // the mound: layered earth with grass on its flanks
  const gy = TT - 2; for (let x = -148; x <= 148; x++) { const h = 7 + Math.round(5 * Math.cos(x / 40) + 4 * Math.sin(x / 11)); const yy = gy - h - (Math.abs(x) < 70 ? 14 : 0); for (let y = yy; y < gy; y++) T.px(cx + x, y, at(y === yy ? Gn : Ea, y === yy ? 3 : 3 - (y - yy > 4 ? 1 : 0) + (x > 20 ? 0.4 : 0))); }
  const tower = (x, yb, w, h, R, b, roofc) => { for (let y = yb - h; y < yb; y++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; T.px(x + i, y, at(R, b + (u < 0.18 ? -1 : u > 0.6 ? 1 : 0) - ((yb - y) % 8 === 7 ? 1 : 0))); } T.poly([[x - 2, yb - h], [x + w + 2, yb - h], [x + w / 2, yb - h - Math.round(w * 0.9)]], (px) => at(roofc, 2.2 + (px > x + w / 2 ? 0.8 : 0))); T.rect(x + w / 2 - 1, yb - h - w * 0.9 - 5, 1, 5, at(Ir, 3)); T.rect(x + w / 2, yb - h - w * 0.9 - 5, 4, 2, at(CP, 3.4)); T.rect(x + w / 2 - 1, yb - h + 8, 3, 6, at(Dp, 0)); };
  const cy = gy - 12; for (let x = -60; x < 60; x++) for (let y = 0; y < 22; y++) T.px(cx + x, cy - y, at(St, 4 + (y === 21 ? 1.4 : 0) - (y % 8 === 7 ? 1 : 0) + (x > 40 ? 0.4 : 0))); for (let x = -60; x < 60; x += 6) T.rect(cx + x, cy - 26, 4, 4, at(St, 4.4));
  for (const x of [-66, 54]) tower(cx + x, cy + 2, 14, 32, St, 3.6, CP); tower(cx - 8, cy - 14, 18, 40, St, 4, Ir); tower(cx - 36, cy - 12, 12, 22, St, 3.6, Gl); tower(cx + 26, cy - 12, 12, 22, St, 3.6, CP);
  T.rect(cx - 8, cy - 22, 3, 8, at(Dp, 0));
  // the besiegers: tents, a trebuchet, a belfry, mantlets, ranks of blocks
  for (const x of [-132, -112, 96, 118]) T.poly([[cx + x - 9, gy - 4], [cx + x + 9, gy - 4], [cx + x, gy - 17]], (px) => at(px > cx + x ? Wx : Rg, 1.8));
  { const x = cx + 76; puff(T, [bar(x, gy - 2, x + 10, gy - 24, 2), bar(x + 20, gy - 2, x + 10, gy - 24, 2), bar(x - 6, gy - 8, x + 24, gy - 28, 2)], Wd, 3, { r: 1 }); T.rect(x + 24, gy - 30, 4, 3, at(Ir, 3)); }
  { const x = cx - 100; puff(T, [bar(x, gy - 2, x - 8, gy - 24, 2), bar(x - 18, gy - 2, x - 8, gy - 24, 2), bar(x + 6, gy - 8, x - 24, gy - 28, 2)], Wd, 3, { r: 1 }); }
  T.rect(cx - 96, gy - 24, 18, 22, at(Wd, 3)); for (let y = gy - 24; y < gy - 2; y += 5) T.rect(cx - 96, y, 18, 1, at(Wd, 1.6)); T.rect(cx - 94, gy - 18, 4, 5, at(Dp, 0));
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const c = [CP, Gl][(r + i) % 2]; T.rect(cx - 56 + i * 7 - r * 2, gy - 6 - r * 5, 5, 5, at(c, 3)); T.rect(cx - 53 + i * 7 - r * 2, gy - 6 - r * 5, 2, 5, at(c, 4)); }
  for (let i = 0; i < 5; i++) { T.rect(cx + 20 + i * 7, gy - 6, 5, 5, at(Ir, 3)); T.rect(cx + 23 + i * 7, gy - 6, 2, 5, at(Ir, 4)); } }); }

// 29. a rack of heralds' trumpets with their banners
export function clarionRack() { return mk(140, (T, cx) => { const x0 = cx - 100, w = 200, FL = 136;
  boards(T, x0, 4, x0 + w, FL, Wd, 1.6, { pw: 10, seed: 2 }); beam(T, x0 - 4, 0, x0 + w + 4, 6, Wd, 4); beam(T, x0 - 4, FL - 4, x0 + w + 4, 6, Wd, 3);
  const rows = [[30, [CP, Gn]], [74, [Ir, CP]], [108, [Gn, Ir]]];
  rows.forEach(([y, cols], r) => { beam(T, x0 + 4, y + 4, x0 + w - 4, 3, Ir, 2); for (let k = 0; k < 2; k++) { const bx = x0 + 10 + k * 98, len = 78 + (r * 3 + k * 5) % 3 * 3, ty = y;
      for (const px of [bx + 12, bx + len - 14]) { T.rect(px - 1, ty + 2, 4, 8, at(Wd, 4)); T.rect(px - 1, ty + 9, 6, 2, at(Wd, 2)); }
      puff(T, [bar(bx + 6, ty, bx + len - 22, ty, 3)], Gd, 3.4, { r: 1.6 }); puff(T, [P([[bx + len - 22, ty - 1.5], [bx + len - 8, ty - 8], [bx + len, ty - 12], [bx + len, ty + 12], [bx + len - 8, ty + 8], [bx + len - 22, ty + 1.5]])], Gd, 3.4, { r: 4 }); puff(T, [Ee(bx + 3, ty, 4, 4)], Gd, 3.6, { r: 2 }); T.rect(bx + 20, ty - 3, 3, 6, at(Gd, 2));
      for (const px of [bx + 26, bx + len - 28]) { T.rect(px, ty + 2, 1, 6, at(Rg, 2.4)); } drape(T, bx + 28, ty + 4, len - 62, 22, cols[k], cols[k] === Ir ? 1.6 : 1.8, { hem: 'swallow', tail: 7, fw: 5, trim: true, seed: r * 2 + k }); } }); }); }

// 30. a servants' bell board
export function bellBoard() { return mk(125, (T, cx) => { const x0 = cx - 118, w = 236, FL = 120;
  boards(T, x0, 14, x0 + w, FL, Wd, 1.6, { pw: 12, seed: 4 }); beam(T, x0 - 4, 8, x0 + w + 4, 8, Wd, 4); beam(T, x0 - 4, FL - 4, x0 + w + 4, 8, Wd, 3);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const bx = x0 + 20 + i * 39, y = 22 + r * 50;
    T.rect(bx - 15, y, 30, 9, at(Wx, 1.4)); T.rect(bx - 15, y, 30, 1, at(Wx, 2.4)); T.rect(bx - 15, y + 8, 30, 1, at(Wd, 1)); for (let q = 0; q < 3; q++) T.rect(bx - 11 + q * 8 + (i % 2) * 2, y + 3, 5 + (q + i) % 2 * 2, 2, at(Dp, 1));
    puff(T, [bar(bx - 18, y + 22, bx - 2, y + 18, 3), bar(bx - 18, y + 14, bx - 18, y + 24, 3)], Ir, 3, { r: 1.4 }); T.rect(bx - 20, y + 13, 5, 3, at(Ir, 4));
    for (let k = 0; k < 6; k++) { const sx = k % 2 ? 2 : -2; T.rect(bx - 2 + sx, y + 21 + k * 2, 4, 1, at(Ir, 3.6)); T.rect(bx - 1 + sx, y + 22 + k * 2, 3, 1, at(Ir, 1.6)); }
    bell(T, bx, y + 33, Bz, 1.6 + (i % 2) * 0.4); T.line(bx - 18, y + 14, bx - 18, y + 11, at(Ir, 2)); }
  for (let i = 0; i < 6; i++) { const bx = x0 + 20 + i * 39; T.line(bx - 18, 14, bx - 18, 36, at(Ir, 2)); } for (let x = x0 + 10; x < x0 + w - 8; x += 78) T.rect(x, 10, 8, 4, at(Ir, 4)); }); }

export const C = [
  { k: 'key_wheel', title: 'Wheel of the castle keys', paint: keyWheel },
  { k: 'hound_pair', title: 'Pair of stone hell-hounds on plinths', paint: houndPair },
  { k: 'cloth_of_estate', title: 'Throne on a dais under a cloth of estate', paint: clothOfEstate },
  { k: 'hall_arch', title: "The hall's transverse pointed arch", paint: hallArch },
  { k: 'demon_atlas', title: 'Crouching demon carrying a beam', paint: demonAtlas },
  { k: 'oriel_bay', title: 'Oriel bay window on a stepped corbel', paint: orielBay },
  { k: 'banner_wall', title: "Wall of the lesser lords' banners", paint: bannerWall },
  { k: 'siege_model', title: 'Model of a siege on a trestle table', paint: siegeModel },
  { k: 'clarion_rack', title: "Rack of heralds' trumpets with banners", paint: clarionRack },
  { k: 'bell_board', title: "Servants' bell board", paint: bellBoard },
];

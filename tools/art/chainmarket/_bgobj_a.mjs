// Chainmarket bgobj, part A: the shopfronts (ground storey 92, door opening 72 x 42, upper storey 84, shop window on a 32 px counter board).
import * as K from './_bgobj_parts.mjs';
const { mk, at, hash, lit, lsc, LS, slab, ashlar, doorway, win, plinth, quoins, wall, belt, upperWins, shopWin, bulkhead, awning, signArm, signBoard, crowGable, chimney, parapet, hipRoof, slateBand, dormer, hatch, EMB, emb,
  beam, iron, ball, padlock, planks, hplanks, shutterWall, shutters, counterScale, counter, barrel, crate, sack, basket, lamp, plaque, chain, hoist, post, cornice, Wd, Ir, Bz, Dp, Gd, Wx, Sk, Gr, Cp, Ea, St } = K;

// the shell of a house front: ground storey (92) + belt, upper storeys (84 each), then the roof kind. Returns the geometry.
export function shell(T, x0, x1, yb, o = {}) { const n = o.storeys ?? 2, sd = o.seed ?? 3, gy = yb - 92; let top = gy - 4;
  wall(T, x0, x1, gy, yb, { ref: yb, seed: sd, damp: o.damp }); belt(T, x0, x1, gy - 4, 4);
  const fl = [gy - 4]; for (let i = 1; i < n; i++) { const t2 = yb - 92 - 4 - 80 * i - 4 * (i - 1); wall(T, x0, x1, t2, fl[i - 1], { ref: yb, seed: sd + i }); belt(T, x0, x1, t2 - 3, 3); fl.push(t2 - 3); }
  top = fl[fl.length - 1];
  const roof = o.roof ?? 'crow', G = { gy, floors: fl, top, uy: top }; const cr = o.chim;
  if (roof === 'crow') { const steps = o.steps ?? 4, half = (x1 - 2 - x0 - 2) / 2, sw = Math.floor((half - 6) / steps), xc = (x0 + x1) / 2;
    if (cr) { const dx = Math.abs(cr[0] - xc), k = Math.min(steps, Math.max(0, Math.floor((half - dx) / sw))), gt = top - 9 * (k + 1) - 3; chimney(T, cr[0], gt - cr[1], cr[1] + 20, { w: 16 }); }
    G.apex = crowGable(T, x0 + 1, x1 - 1, top, steps, { ref: yb, sh: 9 }); }
  else if (roof === 'hip') { if (cr) chimney(T, cr[0], top - o.h - cr[1], cr[1] + o.h + 8, { w: 16 }); hipRoof(T, x0, x1, top, o.h ?? 40, { hip: o.hip }); G.apex = top - (o.h ?? 40); }
  else if (roof === 'parapet') { if (cr) chimney(T, cr[0], top - 14 - cr[1], cr[1] + 20, { w: 16 }); parapet(T, x0, x1, top, o.ph ?? 14, { ref: yb, fin: o.fin }); G.apex = top - (o.ph ?? 14) - 12; }
  return G; }
// a barred loft light in the gable
const loft = (T, cx, y) => win(T, cx, y, 12, 16, { bars: true, mull: false, trans: false });

// 1: the two-storey shopfront: barred bay window over a counter board, a door at the right with a stoop outside its jambs, a brass guild sign (scales) on an arm
export function shopBay() { return mk(272, 300, (T, W, H) => { const yb = H - 1, x0 = 32, x1 = 192, cxd = 160;
  const g = shell(T, x0, x1, yb, { seed: 4, steps: 4, chim: [x1 - 34, 30] });
  bulkhead(T, x0 + 12, x0 + 76, yb, 32); shopWin(T, x0 + 12, yb - 32, 64, 40, { bars: true, goods: 'cloth', goods2: 'jars', mullions: [0.5], seed: 2 });
  plinth(T, x0, x1, yb, 7, [[cxd - 28, cxd + 28], [x0 + 12, x0 + 76]]);
  doorway(T, cxd, yb, { head: 'flat', stoop: { h: 4, d: 12 } });
  slab(T, cxd - 28, yb - 112, cxd + 28, yb - 97, 2.4, Wd); for (let y = yb - 110; y < yb - 99; y++) for (let x = cxd - 26; x < cxd + 26; x++) T.px(x, y, at(Dp, 2.4)); for (let x = cxd - 22; x < cxd + 22; x += 6) T.rect(x, yb - 107, 4, 2, at(Bz, 3.2)); for (let x = cxd - 22; x < cxd + 22; x += 8) T.rect(x, yb - 103, 5, 2, at(Bz, 2.6));
  upperWins(T, [x0 + 28, x0 + 80, x0 + 132], g.floors[0], ['bars', 'lit', 'open'], { lintel: true });
  plaque(T, x0 + 54, g.floors[0] - 40, 20, 14, { mark: true }); loft(T, (x0 + x1) / 2 - 20, g.apex + 22);
  const ax = x1 + 1, ay = yb - 92 - 22 - 8; signArm(T, ax, ay, 1, 38); signBoard(T, ax + 26, ay + 6, 28, 22, { t: 2.2, F: Dp, f: 2.2, emblem: (T2, cx, cy) => EMB.scales(T2, cx, cy + 1) });
  sack(T, x0 - 8, yb, 14, 18); crate(T, x0 - 30, yb, 22, 22); }); }

// 2: the arcaded shopfront row: three piers, two round-headed bays 60 wide (86 to the crown), a lit counter window in the back wall of each, a slate roof band
export function arcadeShops() { return mk(280, 232, (T, W, H) => { const yb = H - 1, px = [28, 106, 184], pw = 18, springY = yb - 76, x0 = 28, x1 = 184 + pw;
  for (const cx of [56, 130, 176]) chimney(T, cx, yb - 208, 90, { w: 14 });
  slateBand(T, x0 - 4, x1 + 4, yb - 140, 34, { hip: 0.5 });
  ashlar(T, x0, yb - 140, x1, yb - 112, { t: 3.7, ref: yb, seed: 12 }); K.belt(T, x0 - 2, x1 + 2, yb - 112, 4);
  wall(T, x0, x1, yb - 108, yb, { ref: yb, seed: 6, quoins: false, d: 1.2 }); ashlar(T, x0, yb - 108, x1, yb - 76, { t: 4.1, ref: yb, seed: 8 });
  for (let b = 0; b < 2; b++) { const bx0 = px[b] + pw, bx1 = px[b + 1], cx = (bx0 + bx1) / 2, hw = (bx1 - bx0) / 2, rise = 17;
    for (let y = yb - 100 - rise; y < yb; y++) for (let x = bx0; x < bx1; x++) { const dy = springY - y; if (dy > 0 && Math.hypot(x + 0.5 - cx, dy * (hw / rise)) > hw) continue; T.px(x, y, at(Dp, 0.4 + (yb - y) / 110 * 0.8 + (x > bx1 - 4 ? 0.5 : 0))); }
    for (let x = bx0 - 1; x <= bx1; x++) { const dxx = x + 0.5 - cx, ty = springY - Math.sqrt(Math.max(0, 1 - (dxx / (hw + 0.5)) ** 2)) * rise; for (let k = 1; k <= 5; k++) T.px(x, Math.round(ty) - k + 1, lsc(4.6 - (k === 5 ? 1.3 : 0) + (dxx > 0 ? 0.4 : 0), (Math.round(Math.atan2(springY - ty, dxx) * 6) & 1))); }
    const wx = cx - 22; shopWin(T, wx, yb - 30, 44, 36, { goods: ['cloth', 'jars'][b], goods2: ['rope', 'locks'][b], seed: b + 2, half: b ? 'l' : undefined }); bulkhead(T, wx, wx + 44, yb, 30, { pw: 12 }); }
  for (const x of px) { ashlar(T, x, yb - 76, x + pw, yb - 8, { t: 4.3, bw: 18, ch: 12, ref: yb, seed: 5 }); slab(T, x - 2, yb - 8, x + pw + 2, yb, 3.6, LS); slab(T, x - 2, yb - 83, x + pw + 2, yb - 76, 4.6, LS, { v: 1 }); }
  awning(T, px[0] + pw + 6, px[1] - 6, yb, { a: 'indigo', b: 'linen', vb: 92, d: 14, noShadow: true }); K.signArm(T, px[2] + pw + 1, yb - 122, 1, 24, {}); lamp(T, px[2] + pw + 25, yb - 116, {}); }); }

// 3: the money-changer's counting house: a two-storey front under a coped parapet; grille window 48 wide with a brass dish on its counter, a lamp, a plain door beside it
export function moneyChanger() { return mk(260, 276, (T, W, H) => { const yb = H - 1, x0 = 44, x1 = 204, cxd = 164;
  const g = shell(T, x0, x1, yb, { seed: 7, roof: 'parapet', chim: [x0 + 30, 30], ph: 16 });
  const wx = x0 + 18, wy = yb - 32 - 38;
  bulkhead(T, wx - 4, wx + 52, yb, 32, { pw: 16 }); shopWin(T, wx - 4, yb - 32, 56, 38, { goods: 'coins', goods2: 'coins', seed: 3, lamp: 0.3, mullions: [0.5] });
  for (let x = wx; x < wx + 48; x += 4) for (let y = wy; y < yb - 32; y++) { T.px(x, y, at(Bz, 3.2)); T.px(x + 1, y, at(Ir, 2)); } for (let y = wy + 8; y < yb - 32; y += 9) T.rect(wx, y, 48, 1, at(Ir, 3.4));
  for (let i = -8; i <= 8; i++) { const y = yb - 36 + (Math.abs(i) > 6 ? 0 : Math.abs(i) > 4 ? 1 : 2); T.px(wx + 24 + i, y, at(Bz, 4.2 - (i < 0 ? 0.6 : 0))); T.px(wx + 24 + i, y + 1, at(Bz, 2.6)); }
  plinth(T, x0, x1, yb, 7, [[cxd - 28, cxd + 28], [wx - 4, wx + 52]]);
  doorway(T, cxd, yb, { head: 'flat', stoop: { h: 8, d: 12 } });
  signArm(T, x0 - 1, yb - 122, -1, 24, {}); lamp(T, x0 - 25, yb - 116, {});
  upperWins(T, [x0 + 30, x0 + 80, x0 + 130], g.floors[0], ['bars', 'lit', 'bars'], { lintel: true, shutWide: true });
  win(T, x0 + 80 - 0, g.floors[0] - 40 - 34, 26, 34, { lit: true, shut: 'open' }); plaque(T, cxd - 14, yb - 128, 28, 16, { mark: true }); }); }

// 4: the pawnbroker's front: hip roof with two dormers, three brass balls on an iron bracket, barred window with a lit pane, a padlocked hatch, a door with a step outside the jambs
export function pawnbroker() { return mk(300, 284, (T, W, H) => { const yb = H - 1, x0 = 30, x1 = 222, cxd = 78;
  const g = shell(T, x0, x1, yb, { seed: 9, roof: 'hip', h: 44, chim: [x1 - 28, 26] });
  for (const dx of [x0 + 44, x1 - 44]) dormer(T, dx, g.top - 4, 24, 34);
  doorway(T, cxd, yb, { R: 'wood', head: 'flat', stoop: { h: 8, d: 12 } }); plinth(T, x0, x1, yb, 7, [[cxd - 28 - 12, cxd + 28 + 12], [x1 - 66, x1 - 8]]);
  hatch(T, x0 + 100, yb - 66, 22, 30);
  bulkhead(T, x1 - 66, x1 - 8, yb, 32, { pw: 15 }); shopWin(T, x1 - 66, yb - 32, 58, 38, { bars: true, goods: 'locks', goods2: 'ironware', seed: 4, lamp: 0.7 });
  const bx = x1 + 1, by = yb - 92 - 24 - 10; signArm(T, bx, by, 1, 36); for (const [dx, dy] of [[14, 6], [28, 6], [21, 17]]) { T.rect(bx + dx, by + 2, 1, dy - 3, at(Ir, 3)); ball(T, bx + dx, by + dy + 4, 5.5, Bz, 3.6, { verd: true }); }
  upperWins(T, [x0 + 28, x0 + 84, x0 + 140], g.floors[0], ['bars', 'bars', 'lit'], { lintel: true }); plaque(T, cxd - 14, yb - 128, 28, 16, {}); }); }

// 5: the locksmith's front: a narrow gabled house, a giant brass key on an arm at 92, a barred window half shuttered, a door, a hoist beam
export function locksmith() { return mk(290, 270, (T, W, H) => { const yb = H - 1, x0 = 80, x1 = 216, cxd = 124;
  const g = shell(T, x0, x1, yb, { seed: 11, steps: 3, chim: [x0 + 30, 30] });
  doorway(T, cxd, yb, { R: 'wood', head: 'flat', stoop: { h: 4, d: 12 } }); plinth(T, x0, x1, yb, 7, [[cxd - 28 - 12, cxd + 28 + 12], [x1 - 60, x1 - 6]]);
  bulkhead(T, x1 - 60, x1 - 6, yb, 32, { pw: 16 }); shopWin(T, x1 - 60, yb - 32, 54, 38, { bars: true, goods: 'keys', goods2: 'locks', seed: 5, half: 'r', lamp: 0.3 });
  const bx = x0 - 1, by = yb - 92 - 30 - 12; signArm(T, bx, by, -1, 40); T.rect(bx - 28, by + 2, 1, 4, at(Ir, 3)); EMB.key(T, bx - 28, by + 21);
  upperWins(T, [x0 + 40, x0 + 96], g.floors[0], ['lit', 'closed'], { lintel: true }); hoist(T, x1 - 2, g.floors[1] - 8, 1, 34, { drop: 4 }); K.bale(T, x1 + 28, g.floors[1] - 8 + 15, 20, 16);
  plaque(T, cxd - 14, yb - 128, 28, 16, { mark: true }); loft(T, (x0 + x1) / 2, g.apex + 24); }); }

// 6: the scale-maker's front: a wide low house with one storey under a coped parapet and a huge brass balance over the door, a crane scale post
export function scaleMaker() { return mk(320, 252, (T, W, H) => { const yb = H - 1, x0 = 110, x1 = 244, cxd = 160;
  const g = shell(T, x0, x1, yb, { seed: 13, storeys: 1, roof: 'parapet', ph: 20, fin: [x0 + 14, (x0 + x1) / 2, x1 - 14], chim: [x1 - 34, 34] });
  bulkhead(T, x0 + 8, x0 + 64, yb, 32, { pw: 16 }); shopWin(T, x0 + 8, yb - 32, 56, 38, { bars: true, goods: 'ironware', goods2: 'coins', seed: 6 });
  doorway(T, cxd, yb, { head: 'seg', rise: 5, vous: 5, stoop: { h: 4, d: 12 } }); plinth(T, x0, x1, yb, 7, [[x0 + 8, x0 + 64], [cxd - 28 - 12, cxd + 28 + 12]]);
  win(T, 219, yb - 92 + 18, 20, 30, { bars: true });
  const bx = x0 - 12, by = yb - 92 - 40 - 10; post(T, bx, by - 6, yb, 8, 2.5); slab(T, bx - 3, yb - 6, bx + 11, yb, 3.5, LS); signArm(T, bx, by, -1, 48); const mx = bx - 36;
  T.rect(mx, by + 2, 1, 6, at(Ir, 3)); T.rect(mx - 17, by + 8, 34, 3, at(Bz, 4.2)); T.rect(mx - 17, by + 8, 34, 1, at(Bz, 5.3)); ball(T, mx, by + 9, 3, Bz, 4);
  for (const s of [-1, 1]) { const px = mx + s * 16; for (let k = 0; k < 18; k++) { T.px(px - Math.round(k * 0.35), by + 11 + k, at(Bz, 3.2)); T.px(px + Math.round(k * 0.35), by + 11 + k, at(Bz, 3.2)); } for (let i = -7; i <= 7; i++) { const y = by + 29 + (Math.abs(i) > 5 ? 0 : Math.abs(i) > 3 ? 1 : 2); T.px(px + i, y, at(Bz, 4.2 - (i < 0 ? 0.6 : 0))); T.px(px + i, y + 1, at(Bz, 2.6)); T.px(px + i, y + 2, at(Bz, 2)); } }
  const sx = x1 + 22; post(T, sx, yb - 98, yb, 8, 2.6); beam(T, sx - 28, yb - 98, sx + 8, yb - 92, 2.8, Wd); for (let k = 0; k < 22; k++) { T.px(sx - 2 - k, yb - 92 + Math.floor(k * 0.6), at(Wd, 2.2)); T.px(sx - 2 - k, yb - 91 + Math.floor(k * 0.6), at(Wd, 1.6)); }
  chain(T, sx - 24, yb - 92, sx - 24, yb - 56, 0, {}); T.rect(sx - 30, yb - 56, 12, 2, at(Ir, 3.8)); for (let i = 0; i < 12; i++) T.rect(sx - 30 + i, yb - 54, 1, 12, at(Ir, 2.6 + (i > 8 ? 1 : 0)));
  }); }

export const A = [
  { k: 'cm_shop_bay', title: 'Two-storey shopfront with a barred bay window, a door and a brass scales sign', paint: shopBay },
  { k: 'cm_arcade_shops', title: 'Arcaded shopfront row: three piers, two bays with lit counter windows', paint: arcadeShops },
  { k: 'cm_moneychanger', title: "The money-changer's counting house: grille window, lamp, brass dish, door", paint: moneyChanger },
  { k: 'cm_pawnbroker', title: "The pawnbroker's front: three brass balls, barred window, padlocked hatch", paint: pawnbroker },
  { k: 'cm_locksmith', title: "The locksmith's front: a great brass key sign, half-shuttered window", paint: locksmith },
  { k: 'cm_scalemaker', title: "The scale-maker's front: a huge brass balance sign and a crane scale post", paint: scaleMaker },
];

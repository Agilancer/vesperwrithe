// Oubliette bgobj part A: gibbet, shaft head, cistern, treadwheel, stair to a door, great door, cage lift, furnace, cell block, cage cluster.
import { Ix, gl, blk, shadeI, fin, at, lit, hash, Dp, St, Wd, Ir, Gr, Mi, Ea, Hl, Fl, Wt, Gl, Bn, Rs, Lt, Rg, Gd, Bz, masonry, strap, bolt, post, beam, oak, chain, chainF, swag, hoop, bar, cellDoor, lantern, torch, flameT, cage, ladder, water, skull, bone, archRing, pier, moss, streak, rr } from './_bgobj_kit.mjs';

function greatGibbet() { const I = new Ix(240, 232);
  blk(I, 78, 212, 64, 20, 1.8, 3); post(I, 100, 26, 214, 18, Wd, 1.8); for (let y = 40; y < 210; y += 44) { strap(I, 99, y, 119, y + 4, Ir, 2.4); bolt(I, 102, y + 1); bolt(I, 112, y + 1); }
  beam(I, 100, 20, 228, 10, Wd, 1.9); bar(I, 114, 110, 184, 30, 6, Wd, 1.8, { grain: 1 }); beam(I, 26, 80, 100, 8, Wd, 1.9); bar(I, 100, 130, 54, 88, 5, Wd, 1.7, { grain: 1 }); post(I, 24, 80, 92, 6, Wd, 1.6);
  chain(I, 204, 30, 62, { b: 2.2 }); cage(I, 204, 62, 44, 76, { skull: true }); chain(I, 56, 88, 112, { b: 2.2 }); cage(I, 56, 112, 44, 72, {});
  for (const x of [128, 170]) hoop(I, x, 40, 4, 2, Ir, 2.6); chain(I, 150, 30, 60, { b: 2 }); T_stub(I);
  return fin(I); }
const T_stub = () => {};

const lanternAt = (I, x, y) => { I.rect(x - 2, y, 6, 2, at(Ir, 2.8)); for (let j = 0; j < 8; j++) for (let i = -2; i <= 3; i++) I.px(x + i, y + 2 + j, i === -2 || i === 3 || j === 7 ? at(Ir, 1.8) : at(Fl, 2.4)); gl(I, x, y + 5, 36, 44, 3, { under: true }); };

function cisternVault() { const I = new Ix(400, 300);
  blk(I, 0, 0, 400, 34, 1.6, 7); I.rect(0, 34, 400, 228, at(Dp, 0.2));
  for (let k = 0; k < 4; k++) archRing(I, 50 + k * 100, 96, 44, 50, 9, { R: St, base: 2.2, n: 10 });
  for (let k = 0; k < 5; k++) { const x0 = Math.max(0, k * 100 - 13), w = k === 0 || k === 4 ? 13 : 26;
    for (let y = 90; y < 262; y++) for (let x = 0; x < w; x++) { const u = (x + 0.5) / w; I.px(x0 + x, y, at(St, 2.4 + (u < 0.18 ? -1 : u > 0.8 ? 1 : u > 0.5 ? 0.4 : 0) + ((y - 90) % 8 === 7 ? -1.3 : 0))); }
    I.rect(x0 - 2, 82, w + 4, 9, at(St, 3.2)); I.rect(x0 - 2, 82, w + 4, 1, at(St, 4.4)); I.rect(x0 - 2, 252, w + 4, 10, at(St, 2)); I.rect(x0 - 2, 252, w + 4, 1, at(St, 3.2)); }
  for (const x of [86, 290]) { chain(I, x, 34, 140, { b: 2 }); lanternAt(I, x, 140); }
  for (const x of [20, 180, 330]) moss(I, x, 258, 12, 8, x, { up: true });
  water(I, 262, 300, { seed: 3 }); return fin(I); }

function greatTreadwheel() { const I = new Ix(250, 220), cx = 125, cy = 112, r = 78;
  blk(I, 0, 190, 250, 30, 1.8, 9); pierI(I, 8, 40, 190, 24); pierI(I, 218, 40, 190, 24); blk(I, 0, 22, 250, 18, 2, 4);
  for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; const l = ((x - cx) * 0.6 - (y - cy) * 0.75) / (d || 1); I.px(x, y, d > r - 8 ? at(Wd, 2 + (l > 0.4 ? 1 : l < -0.4 ? -1 : 0)) : at(Dp, 0.3)); }
  for (let a = 0; a < 8; a++) { const an = a * Math.PI / 4 + 0.2; bar(I, cx, cy, cx + Math.cos(an) * (r - 6), cy + Math.sin(an) * (r - 6), 5, Wd, 2, { grain: 1 }); }
  for (let a = 0; a < 24; a++) { const an = a * Math.PI * 2 / 24, x = cx + Math.cos(an) * (r - 1), y = cy + Math.sin(an) * (r - 1), nx = Math.cos(an), ny = Math.sin(an); bar(I, x, y, x + nx * 6 - ny * 9, y + ny * 6 + nx * 9, 3, Wd, 2.6); }
  hoop(I, cx, cy, 9, 9, Ir, 3); I.rect(cx - 2, 26, 4, cy - 30, at(Ir, 2)); bar(I, 232, 30, 232, 170, 6, Wd, 1.8); strap(I, 226, 80, 238, 84, Ir, 2.4); chain(I, 236, 30, 70, { b: 2 });
  return fin(I); }
const pierI = (I, x, y0, y1, w) => { for (let y = y0; y < y1; y++) for (let x_ = 0; x_ < w; x_++) { const u = (x_ + 0.5) / w; I.px(x + x_, y, at(St, 2.4 + (u < 0.2 ? -1 : u > 0.78 ? 1 : 0) + ((y - y0) % 8 === 7 ? -1.3 : 0))); } };

function stairDescentDoor() { const I = new Ix(300, 270);
  blk(I, 0, 0, 300, 20, 1.6, 2); blk(I, 252, 20, 48, 250, 2.2, 4); blk(I, 0, 250, 300, 20, 1.6, 6);
  for (let i = 0; i < 20; i++) { const x = 10 + i * 12, y = 40 + i * 10; I.rect(x, y, 14, 4, at(St, 3.6)); I.rect(x, y, 14, 1, at(St, 4.6)); I.rect(x, y + 4, 12, 6, at(St, 2)); I.rect(x, y + 10, 14, 220 - i * 10 > 0 ? 0 : 0, at(St, 2)); }
  for (let i = 0; i < 20; i++) { const x = 10 + i * 12, y = 40 + i * 10; I.rect(x, y + 10, 12, 4, at(St, 1.4)); }
  bar(I, 10, 12, 238, 240 - 36 - 0 - 8, 3, Ir, 2.6); for (let i = 0; i <= 8; i++) { const t = i / 8; I.rect(Math.round(10 + 228 * t), Math.round(12 + 192 * t), 2, 14, at(Ir, 2.2)); }
  archRing(I, 252, 250, 26, 22, 8, { R: St, base: 2.4, n: 7, legs: 0, fill: () => 0 }); 
  I.rect(228, 190, 48, 60, at(Dp, 0)); archRing(I, 252, 190, 24, 18, 6, { R: St, base: 2.5, n: 7, fill: () => at(Dp, 0) }); cellDoor(I, 230, 192, 44, 58, { kind: 'bars', seed: 3, b: 1.7 });
  const f = lanternAt(I, 214, 150); chain(I, 214, 130, 150, { b: 2 });
  return fin(I); }

function greatIronDoor() { const I = new Ix(112, 188);
  blk(I, 0, 0, 112, 188, 2, 5); archRing(I, 56, 54, 44, 38, 10, { R: St, base: 2.6, n: 9, legs: 134, fill: (x, y) => at(Ir, 1.4) });
  const x0 = 12, x1 = 100; for (let y = 22; y < 188; y++) for (let x = x0; x < x1; x++) { const d = Math.hypot((x - 56) / 44, (y - 54) / 38); if (y < 54 && d > 1) continue; I.px(x, y, at(Ir, 1.6 + (x > 56 ? 0.4 : 0) + (((x - x0) % 11) === 0 ? -0.8 : 0) + (hash(x >> 2, y >> 3, 3) < 0.1 ? 0.6 : 0))); }
  for (const y of [60, 100, 140, 176]) { strap(I, x0, y, x1, y + 6, Ir, 2.6); for (let x = x0 + 4; x < x1 - 4; x += 12) bolt(I, x, y + 1, Ir, 4); }
  for (let y = 30; y < 188; y++) { I.px(55, y, at(Ir, 0)); I.px(56, y, at(Ir, 0)); }
  for (const [x, y] of [[26, 112], [66, 112]]) { I.rect(x, y, 16, 22, at(Ir, 2.8)); I.rect(x, y, 16, 2, at(Ir, 4)); I.rect(x + 7, y + 6, 3, 8, at(Dp, 0)); I.rect(x - 2, y + 22, 20, 3, at(Ir, 2.4)); }
  hoop(I, 36, 84, 6, 2, Ir, 3.4); hoop(I, 76, 84, 6, 2, Ir, 3.4); I.rect(46, 70, 20, 10, at(Ir, 2.6)); for (let i = 0; i < 5; i++) I.rect(50 + i * 3, 72, 1, 6, at(Dp, 0));
  return fin(I); }

function cellBlockSection() { const I = new Ix(330, 340);
  I.rect(0, 0, 330, 340, at(Dp, 0.4)); blk(I, 0, 0, 330, 16, 1.8, 2); blk(I, 0, 322, 330, 18, 1.8, 3);
  for (let t = 0; t < 3; t++) { const y = 16 + t * 102; blk(I, 0, y + 92, 330, 10 + 0, 2.2, 10 + t, { bh: 5 }); for (let k = 0; k < 3; k++) { const x = k * 110; blk(I, x, y, 6, 92, 2.2, k + t, { wmin: 6, wmax: 6 });
      if ((k + t) % 2 === 0) { I.rect(x + 54, y + 80, 9, 12, at(Wd, 1.6)); I.rect(x + 54, y + 80, 9, 1, at(Ir, 3)); I.rect(x + 54, y + 85, 9, 1, at(Ir, 2.4)); I.rect(x + 12, y + 70, 36, 5, at(Wd, 2)); I.rect(x + 12, y + 70, 36, 1, at(Wd, 3.2)); I.rect(x + 14, y + 75, 3, 17, at(Wd, 1.4)); I.rect(x + 44, y + 75, 3, 17, at(Wd, 1.4)); } else { for (let j = 0; j < 8; j++) I.rect(x + 14 + j * 4, y + 80 + (j % 3 === 0 ? 0 : 1), 18 + (j % 4) * 3, 2, at(Rg, 1.2 + (j % 3) * 0.5)); }
      if (k === 1) { hoop(I, x + 60, y + 40, 5, 2, Ir, 2.6); chain(I, x + 60, y + 45, y + 78, { b: 2 }); I.rect(x + 56, y + 78, 9, 3, at(Ir, 2.8)); } if (k === 2 || (k === 0 && t === 1)) { I.rect(x + 80, y + 80, 12, 12, at(Wd, 1.6)); I.rect(x + 80, y + 80, 12, 1, at(Ir, 2.8)); }
      const dx = x + 80 - 0; I.rect(x + 104, y, 6, 92, at(St, 2)); for (let i = 0; i < 6; i++) I.rect(x + 70 + (k === 0 ? 0 : 0), y + 8, 0, 0, 0); }
    for (let k = 0; k < 3; k++) { const x = k * 110 + 66; I.rect(x, y + 20, 36, 72, at(Dp, 0)); cellDoor(I, x, y + 20, 36, 72, { kind: (k + t) % 2 ? 'bars' : 'grille', seed: k * 3 + t, b: 1.7 }); } }
  for (const [x, y] of [[100, 60], [310, 160]]) { chain(I, x, 16, y, { b: 2 }); lanternAt(I, x, y); }
  return fin(I); }

function cageCluster() { const I = new Ix(290, 300);
  blk(I, 0, 0, 24, 300, 2, 3); blk(I, 266, 0, 24, 300, 2, 4); beam(I, 24, 14, 266, 14, Wd, 2); for (const x of [24, 258]) bar(I, x, 60, x + (x < 100 ? 30 : -30), 28, 6, Wd, 1.8, { grain: 1 });
  strap(I, 24, 16, 266, 20, Ir, 2.4); for (const [x, y, w, h, s] of [[70, 76, 46, 78, 1], [148, 150, 52, 70, 0], [218, 96, 44, 74, 1], [110, 210, 40, 60, 0]]) { chain(I, x + w / 2, 28, y - 0, { b: 2.1 }); hoop(I, x + w / 2 + 0.5, y - 6, 4, 2, Ir, 2.8); cage(I, x + w / 2, y, w, h, { skull: s === 1 }); }
  for (const x of [50, 240]) hoop(I, x, 38, 5, 2, Ir, 2.8);
  return fin(I); }


function pitShaftWinch() { const I = new Ix(280, 300);
  blk(I, 30, 262, 220, 38, 2, 5); blk(I, 70, 232, 140, 32, 2.4, 6); I.rect(110, 232, 60, 30, at(Dp, 0)); for (let y = 232; y < 262; y += 8) I.rect(110, y + 7, 60, 1, at(Dp, 0.8));
  I.rect(110, 262, 60, 38, at(Dp, 0)); I.rect(108, 231, 64, 1, at(St, 6)); I.rect(108, 232, 1, 30, at(St, 4.6));
  post(I, 44, 46, 262, 16, Wd, 1.8); post(I, 220, 46, 262, 16, Wd, 1.8); beam(I, 34, 34, 250, 12, Wd, 2); bar(I, 60, 120, 96, 46, 5, Wd, 1.8, { grain: 1 }); bar(I, 220, 120, 190, 46, 5, Wd, 1.8, { grain: 1 }); beam(I, 44, 180, 236, 8, Wd, 1.8);
  for (const x of [44, 220]) { strap(I, x - 1, 70, x + 17, 74, Ir, 2.4); strap(I, x - 1, 200, x + 17, 204, Ir, 2.4); I.rect(x - 2, 256, 20, 6, at(Ir, 2.2)); }
  I.rect(60, 92, 160, 6, at(Ir, 2.4)); I.rect(60, 92, 160, 1, at(Ir, 3.6));            // the axle, through iron bearings on both posts
  for (const x of [44, 220]) I.rect(x - 1, 86, 18, 18, at(Ir, 2.2)), I.rect(x - 1, 86, 18, 2, at(Ir, 3.4));
  for (let j = 0; j < 30; j++) I.rect(104, 80 + j, 72, 1, at(Wd, 2 + (j < 4 ? 1.2 : j > 24 ? -0.8 : j < 12 ? 0.4 : 0))); for (let k = 0; k < 18; k++) I.rect(106 + k * 4, 80, 1, 30, at(Rg, 1.2 + (k % 2) * 0.6));   // the drum, 30 across, rope wound on it
  for (const x of [100, 176]) { I.rect(x, 74, 4, 42, at(Wd, 2.6)); I.rect(x, 74, 4, 1, at(Wd, 3.6)); }                  // its flanges
  hoop(I, 70, 95, 11, 3, Ir, 2.8); for (let a = 0; a < 10; a++) { const an = a * Math.PI / 5; bar(I, 70 + Math.cos(an) * 11, 95 + Math.sin(an) * 11, 70 + Math.cos(an) * 14, 95 + Math.sin(an) * 14, 2, Ir, 3.2); }  // ratchet wheel
  bar(I, 62, 78, 72, 86, 3, Ir, 3); I.rect(58, 74, 6, 6, at(Ir, 2.4));                                                     // the pawl on its pin
  bar(I, 232, 95, 262, 95 + 30, 4, Wd, 2.2); bar(I, 262, 125, 262, 150, 4, Wd, 2.4); I.rect(238, 92, 8, 6, at(Ir, 3));      // the crank
  I.rect(140, 110, 4, 124, at(Rg, 2)); I.rect(141, 110, 1, 124, at(Rg, 2.8));                                                // the rope from the drum into the shaft
  I.poly([[172, 232], [182, 176], [188, 178], [180, 232]], at(Wd, 2)); strap(I, 175, 214, 187, 218, Ir, 2.6); strap(I, 178, 190, 188, 194, Ir, 2.6);   // the hatch leaf stood open on its hinge
  return fin(I); }

function gutFurnace() { const I = new Ix(250, 220);
  blk(I, 0, 190, 250, 30, 1.8, 3); blk(I, 92, 0, 66, 12, 2.4, 5);
  I.poly([[96, 12], [154, 12], [154, 40], [212, 100], [38, 100], [96, 40]], (x, y) => at(St, 2.4 + (x > 130 ? 0.6 : 0) - (y % 8 === 7 ? 1.3 : 0)));
  blk(I, 30, 100, 190, 14, 2.6, 8); for (const x of [34, 204]) { I.rect(x, 114, 12, 4, at(St, 3.2)); I.rect(x + 2, 118, 8, 4, at(St, 2.8)); }
  I.rect(52, 114, 146, 76, at(Dp, 0)); for (let y = 116; y < 190; y++) for (let x = 54; x < 196; x++) { const d = Math.hypot((x - 125) / 66, (y - 192) / 62); if (d < 1) I.px(x, y, at(Fl, 2.2 - d * 2.4 + (hash(x >> 2, y >> 2, 3) - 0.5) * 0.5)); }
  post(I, 36, 122, 190, 16, St, 2.4); post(I, 198, 122, 190, 16, St, 2.4); strap(I, 30, 100, 220, 106, Ir, 2.6);
  for (let i = 0; i < 4; i++) bar(I, 98 + i * 18, 190, 106 + i * 18, 140 - i * 4, 3, Ir, 2.6);
  bar(I, 186, 62, 238, 62, 4, Ir, 2.8); bar(I, 234, 62, 206, 98, 3, Ir, 2.6); I.rect(182, 58, 8, 12, at(Ir, 2.4));
  for (const [x, h, k] of [[196, 22, 0], [212, 28, 1], [226, 18, 2]]) { I.rect(x, 66, 2, 3, at(Ir, 3)); I.rect(x, 69, 2, h, at(Ir, 2.2)); if (k === 1) { I.rect(x - 4, 69 + h, 10, 3, at(Ir, 3)); I.rect(x - 4, 72 + h, 4, 10, at(Ir, 2.6)); I.rect(x + 2, 72 + h, 4, 10, at(Ir, 2.6)); } else I.rect(x - 2, 69 + h, 6, 6, at(Ir, 2.8)); }
  for (let j = 0; j < 22; j++) I.rect(6, 140 + j, 20 - (j < 4 ? 4 : 0), 1, at(Lt, 1.6 + (j < 3 ? 0.8 : 0))); I.rect(0, 140, 28, 3, at(Ir, 2.4)); bar(I, 28, 150, 40, 170, 3, Wd, 2);
  return fin(I); }

function cageLiftBgobj() { const I = new Ix(170, 320);
  blk(I, 0, 300, 170, 20, 1.8, 3); post(I, 20, 14, 302, 12, Wd, 1.8); post(I, 138, 14, 302, 12, Wd, 1.8); beam(I, 12, 6, 158, 12, Wd, 2); bar(I, 32, 50, 62, 18, 6, Wd, 1.8, { grain: 1 }); bar(I, 138, 50, 108, 18, 6, Wd, 1.8, { grain: 1 });
  hoop(I, 85, 34, 14, 4, Ir, 2.6); for (let a = 0; a < 6; a++) { const an = a * Math.PI / 3 + 0.4; bar(I, 85, 34, 85 + Math.cos(an) * 11, 34 + Math.sin(an) * 11, 2, Ir, 2.4); } I.rect(82, 31, 6, 6, at(Ir, 3.6)); I.rect(83, 14, 4, 6, at(Ir, 2.4));
  chain(I, 72, 36, 150, { b: 2.2 }); chain(I, 98, 36, 150, { b: 2.2 }); beam(I, 58, 148, 112, 4, Ir, 2.8);
  for (let j = 0; j < 80; j++) for (let i = 0; i < 56; i++) { const e = i < 3 || i >= 53 || j < 3 || j >= 76; I.px(57 + i, 152 + j, e ? at(Ir, 2.2 + (i >= 53 ? 1.2 : 0) + (j < 3 ? 0.8 : 0)) : (i % 7 === 3 || j % 16 === 8) ? at(Ir, 2) : at(Dp, 0.2)); }
  I.rect(54, 230, 62, 6, at(Wd, 2)); I.rect(54, 230, 62, 1, at(Wd, 3.2));
  for (const [gx, sx] of [[49, 53], [116, 113]]) { I.rect(gx, 40, 6, 260, at(Ir, 2.2)); I.rect(gx + (gx < 80 ? 4 : 0), 40, 2, 260, at(Ir, 3)); for (const y of [160, 205]) I.rect(Math.min(gx, sx), y, 10, 6, at(Ir, 3)); }   // guides touching the cage's shoes
  for (let y = 170; y < 226; y += 6) { I.rect(44, y, 5, 2, at(Ir, 3.8)); } bar(I, 57, 176, 49, 172, 2, Ir, 3.4);              // ratchet teeth on the left guide and the cage's catch
  hoop(I, 150, 30, 7, 3, Ir, 2.6); I.rect(148, 22, 5, 5, at(Ir, 3.4)); chainF(I, 90, 22, 22, Ir, 2); for (let x = 86; x < 148; x++) { I.px(x, 21, at(Ir, 2.4)); I.px(x, 22, at(Ir, 1.6)); }
  chain(I, 150, 37, 70, { b: 2 }); I.rect(143, 70, 16, 26, at(St, 1.8)); I.rect(143, 70, 16, 2, at(St, 3)); I.rect(143, 94, 16, 2, at(St, 1)); hoop(I, 151, 70, 3, 1, Ir, 3);
  return fin(I); }

export const A = [
  { k: 'great_gibbet', title: 'Great gibbet with hung cages', paint: greatGibbet },
  { k: 'pit_shaft_winch', title: 'Pit shaft head with headframe and winch', paint: pitShaftWinch },
  { k: 'cistern_vault', title: 'Cistern vault on piers over black water', paint: cisternVault },
  { k: 'great_treadwheel', title: 'Prison treadwheel in its bay', paint: greatTreadwheel },
  { k: 'stair_descent_door', title: 'Stair of descent to an iron door', paint: stairDescentDoor },
  { k: 'great_iron_door', title: 'Great iron door with locks', paint: greatIronDoor },
  { k: 'cage_lift', title: 'Chain-lift cage in its frame', paint: cageLiftBgobj },
  { k: 'gut_furnace', title: 'Wall furnace and brand forge', paint: gutFurnace },
  { k: 'cell_block_section', title: 'Cell block in section', paint: cellBlockSection },
  { k: 'cage_cluster', title: 'Hanging cage cluster on a beam', paint: cageCluster },
];

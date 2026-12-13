// Oubliette bgobj part B: portcullis gate, well, manacle alcove, lantern gantry, ladder shaft, collapsed vault, drain mouth, bone arch, key wall, tower stair.
import { Ix, gl, blk, fin, at, lit, cool, hash, Dp, St, Wd, Ir, Gr, Mi, Ea, Fl, Wt, Bn, Rs, Lt, Rg, masonry, strap, bolt, post, beam, oak, chain, chainF, swag, hoop, bar, cellDoor, ladder, water, skull, bone, archRing, moss, streak } from './_bgobj_kit.mjs';
const lamp = (I, x, y) => { I.rect(x - 2, y, 6, 2, at(Ir, 2.8)); for (let j = 0; j < 8; j++) for (let i = -2; i <= 3; i++) I.px(x + i, y + 2 + j, i === -2 || i === 3 || j === 7 ? at(Ir, 1.8) : at(Fl, 2)); gl(I, x, y + 5, 34, 42, 3, { under: true }); };
const wallPier = (I, x, y0, y1, w, s) => blk(I, x, y0, w, y1 - y0, 2.2, s);

function portcullisGate() { const I = new Ix(220, 270);
  blk(I, 0, 0, 220, 270, 2.1, 3); archRing(I, 110, 130, 50, 40, 10, { R: St, base: 2.6, n: 10, legs: 140, fill: () => at(Dp, 0) });
  for (let x = 62; x < 160; x += 9) { I.rect(x, 96, 3, 130, at(Ir, 2.4)); I.rect(x + 2, 96, 1, 130, at(Ir, 3.4)); for (let t = 0; t < 6; t++) I.px(x + 1, 226 + t, at(Ir, 3 - t * 0.2)); } for (let y = 100; y < 224; y += 22) strap(I, 60, y, 160, y + 3, Ir, 2.6);
  for (const x of [52, 164]) I.rect(x, 80, 5, 190, at(Dp, 0)); beam(I, 40, 10, 180, 12, Wd, 1.9); chain(I, 90, 22, 94, { b: 2.2 }); chain(I, 130, 22, 94, { b: 2.2 }); beam(I, 60, 92, 160, 6, Wd, 2);
  I.rect(0, 258, 220, 12, at(St, 1.4)); return fin(I); }

function wellWindlassBig() { const I = new Ix(170, 190);
  for (let y = 140; y < 190; y++) for (let x = 20; x < 150; x++) { const u = (x - 20) / 130; I.px(x, y, at(St, 2.2 + (u < 0.12 ? -1 : u > 0.88 ? 1 : 0) + ((y - 140) % 8 === 7 ? -1.3 : 0) + (y === 140 ? 1.8 : 0))); }
  post(I, 26, 50, 142, 9, Wd, 1.8); post(I, 135, 50, 142, 9, Wd, 1.8); beam(I, 20, 40, 150, 9, Wd, 2); bar(I, 30, 100, 56, 50, 5, Wd, 1.7, { grain: 1 }); bar(I, 138, 100, 112, 50, 5, Wd, 1.7, { grain: 1 });
  for (let j = 0; j < 30; j++) I.rect(54, 62 + j, 62, 1, at(Wd, 2 + (j < 4 ? 1.2 : j > 24 ? -0.8 : j < 12 ? 0.4 : 0))); for (let k = 0; k < 15; k++) I.rect(56 + k * 4, 62, 1, 30, at(Rg, 1.2 + (k % 2) * 0.6));
  hoop(I, 36, 77, 11, 3, Wd, 2.4); for (let a = 0; a < 6; a++) { const an = a * Math.PI / 3; bar(I, 36, 77, 36 + Math.cos(an) * 10, 77 + Math.sin(an) * 10, 2, Wd, 2.2); } bar(I, 128, 77, 142, 100, 3, Ir, 2.8); I.rect(138, 99, 9, 4, at(Wd, 2.6));
  chainF(I, 85, 90, 150, Rg, 2); I.rect(76, 150, 18, 14, at(Wd, 1.8)); I.rect(76, 150, 18, 1, at(Ir, 3)); I.rect(76, 156, 18, 2, at(Ir, 2.4)); I.rect(70, 140, 30, 2, at(Dp, 0));
  return fin(I); }

function manacleAlcove() { const I = new Ix(210, 240);
  blk(I, 0, 0, 210, 240, 2, 6); I.rect(24, 56, 162, 184, at(Dp, 0.3)); archRing(I, 105, 56, 81, 44, 10, { R: St, base: 2.6, n: 11, fill: () => at(Dp, 0.3) }); blk(I, 0, 222, 210, 18, 1.8, 7);
  masonry(I, 24, 56, 186, 222, Dp, 1.6, { bh: 8, seed: 5, vary: 0 });
  for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) { const x = 40 + k * 32, y = 70 + r * 36 + (k % 2) * 4; hoop(I, x, y, 4, 2, Ir, 2.6); I.rect(x - 2, y - 9, 4, 5, at(Ir, 2.4)); if ((k + r) % 3 !== 0) { const L = 8 + ((k * 5 + r * 7) % 5) * 6; chain(I, x, y + 4, y + 4 + L, { b: 2.2 }); I.rect(x - 4, y + 4 + L, 9, 3, at(Ir, 2.8)); hoop(I, x, y + 12 + L, 4, 2, Ir, 2.6); } else swag(I, x + 4, y + 4, x + 28, y + 6, 8, { b: 2.2 }); }
  return fin(I); }

function lanternGantry() { const I = new Ix(280, 200);
  for (const x of [8, 250]) { blk(I, x, 20, 22, 180, 2.2, x); I.rect(x - 4, 14, 30, 8, at(St, 3.2)); I.rect(x - 4, 14, 30, 1, at(St, 4.4)); }
  beam(I, 0, 0, 280, 14, Wd, 1.9); bar(I, 30, 60, 62, 14, 5, Wd, 1.7, { grain: 1 }); bar(I, 250, 60, 218, 14, 5, Wd, 1.7, { grain: 1 }); strap(I, 40, 0, 44, 14, Ir, 2.4); strap(I, 236, 0, 240, 14, Ir, 2.4);
  for (const [x, y] of [[70, 118], [140, 140], [210, 112]]) { hoop(I, x, 20, 3, 1, Ir, 2.8); chain(I, x, 22, y, { b: 2.2 }); lamp(I, x, y); }
  return fin(I); }

function ladderShaft() { const I = new Ix(150, 340);
  blk(I, 0, 0, 30, 340, 2, 3); blk(I, 120, 0, 30, 340, 2.2, 4); I.rect(30, 0, 90, 340, at(Dp, 0.2)); ladder(I, 54, 40, 320, 18, Ir, 2.3); for (let y = 60; y < 320; y += 40) { I.rect(48, y, 6, 3, at(Ir, 3)); I.rect(72, y, 6, 3, at(Ir, 3)); }
  I.rect(30, 6, 90, 7, at(Wd, 2)); I.rect(30, 6, 90, 1, at(Wd, 3.2)); for (let k = 0; k < 7; k++) I.rect(32 + k * 12, 0, 1, 6, at(Wd, 1)); I.rect(30, 150, 70, 6, at(Wd, 2)); I.rect(30, 150, 70, 1, at(Wd, 3.2)); for (let i = 0; i < 6; i++) I.rect(32 + i * 14, 128, 2, 22, at(Ir, 2.4)); I.rect(30, 128, 72, 2, at(Ir, 3)); bar(I, 100, 156, 120, 178, 3, Wd, 1.6);
  lamp(I, 100, 220); chain(I, 100, 20, 220, { b: 2 }); blk(I, 0, 320, 150, 20, 1.8, 6); return fin(I); }

function drainMouth() { const I = new Ix(270, 210);
  blk(I, 0, 0, 270, 210, 2, 5); archRing(I, 135, 100, 70, 62, 14, { R: St, base: 2.6, n: 13, legs: 70, fill: () => at(Dp, 0) });
  for (let x = 68; x < 202; x += 9) { I.rect(x, 40, 3, 130, at(Ir, 2.2)); I.rect(x + 2, 40, 1, 130, at(Ir, 3.2)); } for (const y of [80, 120, 160]) strap(I, 66, y, 204, y + 3, Ir, 2.6);
  for (let x = 70; x < 200; x++) for (let y = 170; y < 210; y++) { I.px(x, y, at(Mi, 0.4 + (((x >> 1) + (y >> 2)) % 3 === 0 ? 1 : 0) + (y > 196 ? 0.6 : 0))); }
  for (let k = 0; k < 6; k++) { const x = 20 + k * 44; streak(I, x, 30, 60 + (k % 3) * 20, k, {}); } moss(I, 6, 170, 28, 14, 3); return fin(I); }

function boneArch() { const I = new Ix(240, 240);
  blk(I, 0, 0, 240, 240, 1.8, 3); I.rect(30, 70, 180, 170, at(Dp, 0.2)); archRing(I, 120, 80, 90, 60, 14, { R: St, base: 2.4, n: 13, fill: () => at(Dp, 0) });
  for (let y = 40; y < 240; y += 8) for (let x = 30; x < 210; x += 10) { const o = (y / 8 % 2) * 5 + (hash(x, y, 9) < 0.35 ? 1 : 0) - (hash(y, x, 11) < 0.2 ? 1 : 0), e = hash(x, y, 4); if (y < 70 && Math.hypot((x - 120) / 90, (y - 80) / 60) > 1) continue; if ((y / 8) % 3 === 1) skull(I, x + o, y, 0, 0.3 + e * 0.8); else { I.rect(x + o, y + 1, 4, 5, at(Bn, 0.2 + e * 0.8)); I.rect(x + o + 4, y + 1, 4, 5, at(Dp, 0.2)); } }
  blk(I, 0, 226, 240, 14, 1.8, 6); return fin(I); }

function keyWall() { const I = new Ix(260, 210);
  blk(I, 0, 0, 260, 210, 1.8, 3); oak(I, 18, 24, 242, 170, 1.7, { pw: 14, seed: 5 }); strap(I, 14, 22, 246, 28, Ir, 2.4); strap(I, 14, 166, 246, 172, Ir, 2.2);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 17; i++) { const x = 26 + i * 13, y = 34 + r * 26, kl = 8 + ((i * 5 + r * 3) % 4) * 3; I.rect(x, y, 2, 2, at(Ir, 3.4)); I.rect(x, y + 2, 2, kl, at(Ir, 2.2 + (i % 3) * 0.3)); I.rect(x - 1, y + 2 + kl, 5, 3, at(Ir, 2.6)); I.px(x + 1, y + 3 + kl, at(Dp, 0)); }
  I.rect(70, 172, 120, 6, at(Wd, 2.4)); I.rect(70, 172, 120, 1, at(Wd, 3.4)); post(I, 76, 178, 200, 7, Wd, 1.6); post(I, 178, 178, 200, 7, Wd, 1.6); I.rect(100, 160, 30, 12, at(Wd, 2.2)); I.rect(100, 164, 30, 2, at(Ir, 2.8)); I.rect(150, 162, 18, 10, at(Rg, 1.4));
  blk(I, 0, 198, 260, 12, 1.6, 5); chain(I, 130, 0, 20, { b: 2 }); return fin(I); }


function guardTowerStair() { const I = new Ix(210, 340);
  blk(I, 0, 0, 20, 340, 2.1, 3); blk(I, 190, 0, 20, 340, 2.3, 4); I.rect(20, 0, 170, 340, at(Dp, 0.2)); blk(I, 0, 0, 210, 16, 1.8, 5); blk(I, 0, 324, 210, 16, 1.8, 6);
  for (let f = 0; f < 4; f++) { const y0 = 32 + f * 74, dir = f % 2 ? -1 : 1, xa = dir > 0 ? 34 : 176, n = 12, rn = 6, rw = 12;
    for (let i = 0; i < n; i++) { const x = xa + dir * i * rw, xs = dir > 0 ? x : x - rw + 1, y = y0 + i * rn; I.rect(xs, y, rw, 3, at(St, 3.6)); I.rect(xs, y, rw, 1, at(St, 4.6)); I.rect(xs, y + 3, rw, 3, at(St, 2)); I.rect(xs, y + 6, rw, 12, at(St, 1.4)); }
    const xe = xa + dir * n * rw, ye = y0 + n * rn;                                          // the landing at the turn, on a corbel from the wall
    const la = dir > 0 ? xe : 20, lw = dir > 0 ? 190 - xe : xe - 20 + 1; I.rect(la, ye, lw, 4, at(St, 3.4)); I.rect(la, ye, lw, 1, at(St, 4.6)); I.rect(la, ye + 4, lw, 8, at(St, 1.8)); I.rect(dir > 0 ? 190 - 12 : 20, ye + 12, 12, 10, at(St, 2)); I.rect(dir > 0 ? 190 - 12 : 20, ye + 12, 12, 1, at(St, 3));
    const rx = dir > 0 ? 190 - 6 : 26; I.rect(rx, ye - 20, 4, 20, at(Wd, 2)); I.rect(rx, ye - 20, 4, 1, at(Wd, 3.4));  // newel post
    bar(I, xa, y0 - 20, xe, ye - 20, 2, Ir, 2.7); for (let i = 0; i <= 4; i++) { const t = i / 4; I.rect(Math.round(xa + (xe - xa) * t), Math.round(y0 + (ye - y0) * t) - 20, 2, 20, at(Ir, 2.2)); } }
  I.rect(96, 120, 18, 16, at(Dp, 0)); chain(I, 100, 16, 200, { b: 2 }); I.rect(97, 200, 6, 2, at(Ir, 2.8)); for (let j = 0; j < 8; j++) for (let i = -2; i <= 3; i++) I.px(100 + i, 202 + j, i === -2 || i === 3 || j === 7 ? at(Ir, 1.8) : at(Fl, 2)); gl(I, 100, 207, 26, 30, 3, { under: true });
  return fin(I); }

function collapsedVault() { const I = new Ix(360, 300);
  blk(I, 0, 0, 360, 300, 2.1, 3);
  archRing(I, 180, 140, 110, 100, 14, { R: St, base: 2.4, n: 12, fill: () => at(Dp, 0) }); I.rect(70, 140, 220, 160, at(Dp, 0));
  const hole = [[138, 0], [216, 0], [222, 20], [211, 32], [221, 50], [207, 70], [190, 62], [174, 84], [162, 64], [148, 72], [152, 46], [142, 34], [149, 16]]; const M = new Ix(360, 300); M.poly(hole, 1);
  for (let y = 0; y < 300; y++) for (let x = 0; x < 360; x++) if (M.d[y * 360 + x]) I.d[y * 360 + x] = 0;
  for (let y = 100; y < 300; y++) for (let x = 70; x < 290; x++) if (!M.d[y * 360 + x] && !I.a(x, y)) I.px(x, y, at(Dp, 0));
  const cl = (cx, cy, rx, ry, b) => { const pts = []; for (let i = 0; i < 9; i++) { const an = Math.PI * 2 * i / 9, r = 0.75 + 0.35 * hash(cx + i, cy, 5); pts.push([cx + Math.cos(an) * rx * r, cy + Math.sin(an) * ry * r]); } I.poly(pts, (x, y) => { const u = (x - cx) / rx, v = (y - cy) / ry; return at(St, b + (v < -0.35 ? 1.5 : v > 0.45 ? -1 : 0) + (u > 0.25 ? 0.7 : u < -0.4 ? -0.7 : 0) + (((x * 3 + y * 5) >> 3) % 4 === 0 ? -0.5 : 0)); }); };
  for (const [cx, cy, rx, ry, b] of [[96, 284, 40, 18, 1.4], [150, 262, 44, 30, 1.8], [206, 252, 48, 44, 1.6], [252, 276, 34, 24, 1.4], [180, 286, 70, 16, 1.2]]) cl(cx, cy, rx, ry, b);
  for (const [x, y, w, h] of [[132, 238, 22, 11], [190, 208, 26, 12], [226, 262, 22, 11], [168, 232, 16, 9]]) { I.poly([[x, y + h], [x + 3, y], [x + w, y], [x + w - 3, y + h]], at(St, 2.8)); I.rect(x + 3, y, w - 3, 2, at(St, 4.2)); I.rect(x, y + h - 2, w - 3, 2, at(St, 1.4)); I.rect(x + w / 2, y + 2, 1, h - 2, at(St, 1.2)); }
  bar(I, 68, 152, 146, 236, 6, Wd, 1.6, { grain: 1 }); bar(I, 288, 160, 234, 252, 6, Wd, 1.6, { grain: 1 }); bar(I, 138, 240, 192, 208, 6, Wd, 1.5, { grain: 1 });
  for (let k = 0; k < 12; k++) { let x = 146 + Math.floor(hash(k, 1, 8) * 80), L = 30 + Math.floor(hash(k, 2, 8) * 110); for (let j = 0; j < L; j++) { if (hash(k, j, 9) < 0.2) x += hash(k, j, 10) < 0.5 ? -1 : 1; for (let i = 0; i < 2; i++) I.px(x + i, j, at(Wd, 1 + (i ? 1.2 : -0.3))); } }
  I.map(150, 0, 230, 240, (c, x, y) => (Math.abs(x - 190) < 26 && y > 20 && y < 240 && (((x + y) >> 2) % 5 === 0) ? cool(c, 1) : c));
  return fin(I); }

export const B = [
  { k: 'portcullis_gate', title: 'Gate passage with a lowered portcullis', paint: portcullisGate },
  { k: 'well_windlass', title: 'Well-pit with windlass and bucket', paint: wellWindlassBig },
  { k: 'manacle_alcove', title: 'Alcove wall of manacles', paint: manacleAlcove },
  { k: 'lantern_gantry', title: 'Lantern-hung beam on stone posts', paint: lanternGantry },
  { k: 'ladder_shaft', title: 'Ladder shaft with landing and lamp', paint: ladderShaft },
  { k: 'collapsed_vault', title: 'Collapsed vault with roots and rubble', paint: collapsedVault },
  { k: 'drain_mouth', title: 'Great drain mouth with grating', paint: drainMouth },
  { k: 'bone_arch', title: 'Arch of bone-stacked wall', paint: boneArch },
  { k: 'key_wall', title: 'Keyroom board with a desk', paint: keyWall },
  { k: 'guard_tower_stair', title: 'Guard tower stair in section', paint: guardTowerStair },
];

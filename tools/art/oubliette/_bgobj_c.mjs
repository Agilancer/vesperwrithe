// Oubliette bgobj part C: cauldron, scaffold, alarm bell, sluice, drawbridge, barred gate, ringed pillar, water stair, cave mouth, chain arch.
import { Ix, gl, blk, fin, at, lit, hash, Dp, St, Wd, Ir, Gr, Mi, Ea, Fl, Wt, Bn, Rs, Lt, Rg, Gd, Bz, masonry, strap, bolt, post, beam, oak, chain, chainF, swag, hoop, bar, ladder, water, skull, archRing, moss, flameT, pn } from './_bgobj_kit.mjs';

function limeCauldron() { const I = new Ix(190, 170), cx = 95;
  blk(I, 20, 126, 150, 44, 1.8, 3); blk(I, 20, 104, 150, 24, 2.4, 4); I.rect(44, 118, 102, 30, at(Dp, 0)); for (let x = 50; x < 140; x += 6) { const h = 4 + Math.floor(hash(x, 1, 2) * 8); flameT(I, x, 146, h, 2); } gl(I, cx, 130, 90, 40, 2, { under: true });
  for (let y = 40; y < 108; y++) { const t = (y - 40) / 68, hw = Math.round(46 * Math.sin(Math.min(1, t * 1.4 + 0.25) * Math.PI / 2 * 1.0) ** 0.7); for (let x = -hw; x <= hw; x++) { const u = x / Math.max(1, hw); I.px(cx + x, y, at(Ir, 2 + (u > 0.5 ? 1.4 : u < -0.6 ? -1 : 0.2) + (y > 100 ? -0.6 : 0))); } }
  I.rect(cx - 52, 38, 104, 5, at(Ir, 3.2)); I.rect(cx - 50, 36, 100, 2, at(Wd, 0)); for (let x = -46; x < 46; x += 3) I.px(cx + x, 38, at(Gd, 0 + 0 + 0)); for (let x = -48; x < 48; x++) I.px(cx + x, 37, at(St, 4.8 - Math.abs(x) * 0.01));
  hoop(I, cx, 36, 52, 3, Ir, 2.6); bar(I, 150, 30, 190, 150, 4, Wd, 1.8); I.rect(170, 100, 4, 4, at(Ir, 3)); bar(I, 20, 90, 60, 20, 5, Wd, 1.7, { grain: 1 }); post(I, 14, 20, 126, 8, Wd, 1.6); beam(I, 10, 18, 70, 6, Wd, 1.8); chain(I, 60, 24, 36, { b: 2.2 });
  for (let i = 0; i < 3; i++) { I.rect(0 + i * 6, 120 + i * 3, 14, 8, at(Lt, 1.2)); } return fin(I); }

function gallowsScaffold() { const I = new Ix(260, 240);
  blk(I, 0, 200, 260, 40, 1.6, 3, {}); I.rect(40, 200, 150, 4, at(Wd, 2.6)); for (let x = 40; x < 190; x += 10) I.rect(x, 204, 1, 20, at(Wd, 0.8));
  oak(I, 40, 168, 190, 202, 1.7, { pw: 10, seed: 3 }); I.rect(40, 164, 150, 4, at(Wd, 2.8)); I.rect(40, 164, 150, 1, at(Wd, 4)); for (let k = 0; k < 8; k++) { const x = 190 + k * 8, y = 200 - k * 12; I.rect(x - 8, y, 12, 4, at(Wd, 2.6)); I.rect(x - 8, y, 12, 1, at(Wd, 3.6)); I.rect(x - 6, y + 4, 8, 12, at(Wd, 1.2)); }
  post(I, 70, 40, 166, 12, Wd, 1.8); post(I, 160, 40, 166, 12, Wd, 1.8); beam(I, 60, 34, 182, 12, Wd, 2); bar(I, 76, 80, 104, 46, 5, Wd, 1.7); bar(I, 160, 80, 132, 46, 5, Wd, 1.7);
  I.rect(100, 164, 36, 4, at(Dp, 0)); I.rect(100, 160, 20, 4, at(Wd, 2)); bar(I, 100, 164, 80, 182, 3, Ir, 2.4); chain(I, 116, 46, 70, { b: 2.2 });
  for (let j = 0; j < 48; j++) I.px(116 + Math.round(Math.sin(j / 7) * 0.8), 70 + j, at(Rg, 1.4 + (j % 4 < 2 ? 0.8 : 0))); for (let i = -4; i <= 4; i++) { const a = Math.atan2(7, i); I.px(116 + Math.round(5 * Math.cos(a * 2) * 0.9) + i * 0, 118 + Math.abs(i) , at(Rg, 1.6)); } hoop(I, 116, 126, 7, 2, Rg, 2);
  return fin(I); }

function bellFrame() { const I = new Ix(170, 190);
  blk(I, 10, 170, 150, 20, 1.8, 3); post(I, 20, 24, 172, 14, Wd, 1.8); post(I, 136, 24, 172, 14, Wd, 1.8); beam(I, 12, 14, 158, 14, Wd, 2); bar(I, 34, 84, 62, 28, 6, Wd, 1.7, { grain: 1 }); bar(I, 136, 84, 108, 28, 6, Wd, 1.7, { grain: 1 }); strap(I, 19, 60, 35, 64, Ir, 2.4); strap(I, 135, 60, 151, 64, Ir, 2.4);
  I.rect(40, 30, 90, 8, at(Wd, 2.2)); I.rect(40, 30, 90, 1, at(Wd, 3.4)); I.rect(76, 38, 18, 8, at(Ir, 2.6));
  const cx = 85; for (let y = 46; y < 130; y++) { const t = (y - 46) / 84, hw = Math.round(t < 0.12 ? 6 + t * 30 : t < 0.55 ? 10 + (t - 0.12) * 14 : 16 + Math.pow((t - 0.55) / 0.45, 2) * 20); for (let x = -hw; x <= hw; x++) { const u = x / hw; I.px(cx + x, y, at(Bz, 2.4 + (u > 0.5 ? 1.6 : u < -0.6 ? -1.2 : 0) + (y > 126 ? 1.4 : 0) + ((y === 70 || y === 96) ? -0.8 : 0))); } }
  I.rect(cx - 2, 128, 5, 22, at(Ir, 2.6)); hoop(I, cx, 152, 4, 2, Ir, 3); bar(I, cx + 18, 60, cx + 40, 150, 2, Rg, 1.8); I.rect(cx + 36, 150, 8, 6, at(Wd, 2)); return fin(I); }

function sluiceGate() { const I = new Ix(220, 260);
  blk(I, 0, 40, 40, 220, 2.1, 3); blk(I, 180, 40, 40, 220, 2.3, 4); blk(I, 0, 0, 220, 40, 1.9, 5);
  I.rect(40, 40, 140, 220, at(Dp, 0.2)); oak(I, 44, 80, 176, 170, 1.8, { pw: 12, seed: 4 }); strap(I, 44, 90, 176, 96, Ir, 2.4); strap(I, 44, 150, 176, 156, Ir, 2.4);
  for (const x of [46, 168]) I.rect(x, 40, 6, 220, at(Ir, 2)); for (let i = 0; i < 5; i++) I.rect(52 + i * 30, 70, 3, 10, at(Ir, 3));
  bar(I, 110, 40, 110, 80, 6, Ir, 2.6); for (let k = 0; k < 8; k++) I.rect(106, 44 + k * 4, 8, 1, at(Ir, 1.6)); hoop(I, 110, 24, 18, 5, Wd, 2.2); for (let a = 0; a < 4; a++) { const an = a * Math.PI / 2 + 0.4; bar(I, 110, 24, 110 + Math.cos(an) * 16, 24 + Math.sin(an) * 16, 3, Wd, 2.2); } I.rect(106, 20, 8, 8, at(Ir, 3));
  water(I, 226, 260, { seed: 4 }); return fin(I); }

function pitDrawbridge() { const I = new Ix(300, 240);
  blk(I, 0, 70, 80, 170, 2.2, 3); blk(I, 0, 30, 100, 50, 2, 4); blk(I, 240, 120, 60, 120, 2.2, 5);
  I.rect(80, 150, 160, 90, at(Dp, 0)); archRing(I, 70, 150, 14, 0, 0, {}); I.rect(80, 150, 6, 90, at(Dp, 0));
  I.poly([[84, 150], [100, 150], [180, 40], [162, 40]], (x, y) => at(Wd, 1.8 + (x > 140 ? 0.5 : 0) + (((x + y) % 9) === 0 ? -0.8 : 0))); bar(I, 90, 148, 170, 42, 3, Ir, 2.4); bar(I, 100, 148, 178, 44, 2, Ir, 2.8);
  chain(I, 176, 38, 12, { b: 2 }); chain(I, 150, 70, 20, { b: 2 }); for (const [x, y] of [[96, 36], [100, 30]]) hoop(I, x, y, 5, 2, Ir, 2.8);
  hoop(I, 64, 44, 14, 4, Wd, 2.4); for (let a = 0; a < 6; a++) { const an = a * Math.PI / 3; bar(I, 64, 44, 64 + Math.cos(an) * 12, 44 + Math.sin(an) * 12, 2, Wd, 2.2); } bar(I, 80, 44, 150, 30, 2, Rg, 1.6); I.rect(236, 118, 8, 4, at(Ir, 3));
  chainF(I, 216, 60, 116, Ir, 2); post(I, 210, 100, 122, 8, Wd, 1.8); beam(I, 200, 118, 244, 6, Wd, 2); return fin(I); }

function barredGate() { const I = new Ix(150, 200);
  blk(I, 0, 0, 150, 200, 2, 3); archRing(I, 75, 70, 52, 46, 12, { R: St, base: 2.6, n: 10, legs: 130, fill: () => at(Dp, 0) });
  for (let x = 26; x < 126; x += 8) { I.rect(x, 24, 3, 176, at(Ir, 2.2)); I.rect(x + 2, 24, 1, 176, at(Ir, 3.4)); }
  for (const y of [70, 120, 170]) strap(I, 24, y, 126, y + 4, Ir, 2.6); I.rect(72, 20, 6, 180, at(Dp, 0)); chain(I, 74, 100, 140, { b: 2.4 }); swag(I, 54, 126, 96, 128, 8, { b: 2.4 }); I.rect(68, 134, 14, 18, at(Ir, 2.6)); I.rect(68, 134, 14, 2, at(Ir, 4)); hoop(I, 75, 134, 5, 2, Ir, 3.2); I.rect(73, 142, 3, 5, at(Dp, 0));
  I.rect(0, 190, 150, 10, at(St, 1.4)); return fin(I); }

function pillarRings() { const I = new Ix(120, 330);
  for (let y = 40; y < 316; y++) for (let x = 0; x < 64; x++) { const u = (x + 0.5) / 64; I.px(28 + x, y, at(St, 2.4 + (u < 0.15 ? -1.5 : u < 0.3 ? -0.5 : u > 0.82 ? 1.5 : u > 0.6 ? 0.8 : 0) + ((y - 40) % 8 === 7 ? -1.3 : 0))); }
  I.rect(20, 28, 80, 14, at(St, 3.2)); I.rect(20, 28, 80, 1, at(St, 4.4)); I.rect(14, 316, 92, 14, at(St, 2)); I.rect(14, 316, 92, 1, at(St, 3.2)); I.rect(24, 8, 72, 20, at(St, 1.8));
  for (const y of [100, 170]) { strap(I, 26, y, 94, y + 6, Ir, 2.6); for (let x = 30; x < 90; x += 14) bolt(I, x, y + 1, Ir, 3.6); hoop(I, 60, y + 16, 6, 3, Ir, 3); I.rect(56, y + 6, 8, 4, at(Ir, 2.6)); }
  chain(I, 60, 124, 190, { b: 2.2 }); I.rect(52, 190, 16, 4, at(Ir, 2.8)); hoop(I, 52, 200, 6, 2, Ir, 2.8); hoop(I, 68, 200, 6, 2, Ir, 2.8); swag(I, 54, 244, 100, 280, 14, { b: 2.2 }); hoop(I, 102, 282, 5, 2, Ir, 2.8); moss(I, 30, 316, 20, 10, 4, { up: true });
  return fin(I); }

function waterStair() { const I = new Ix(300, 230);
  blk(I, 0, 0, 300, 18, 1.8, 3); blk(I, 0, 18, 24, 150, 2.1, 4); I.rect(24, 18, 276, 150, at(Dp, 0.3));
  for (let i = 0; i < 12; i++) { const x = 24 + i * 22, y = 60 + i * 12; I.rect(x, y, 24, 4, at(St, 3.6)); I.rect(x, y, 24, 1, at(St, 4.6)); I.rect(x, y + 4, 22, 168 - 60 - i * 12 > 0 ? 8 : 0, at(St, 1.8)); I.rect(x, y + 12, 22, Math.max(0, 168 - y - 12), at(St, 1.2)); }
  bar(I, 24, 36, 290, 36 + 12 * 12 - 12 + 0, 3, Ir, 2.7); for (let i = 0; i <= 6; i++) { const t = i / 6; I.rect(Math.round(24 + 266 * t), Math.round(36 + 132 * t), 2, 18, at(Ir, 2.2)); }
  water(I, 168, 230, { seed: 6 }); lampG(I, 60, 60); return fin(I); }
const lampG = (I, x, y) => { chain(I, x, 18, y, { b: 2 }); I.rect(x - 2, y, 6, 2, at(Ir, 2.8)); for (let j = 0; j < 8; j++) for (let i = -2; i <= 3; i++) I.px(x + i, y + 2 + j, i === -2 || i === 3 || j === 7 ? at(Ir, 1.8) : at(Fl, 2)); gl(I, x, y + 5, 34, 42, 3, { under: true }); };

function caveMouth() { const I = new Ix(340, 280);
  for (let x = 0; x < 340; x++) { const top = 20 + Math.round(40 * Math.pow(Math.abs(x - 170) / 170, 3) * 1.5 + pn(x, 7, 3) * 14); for (let y = 0; y < 280; y++) { const inside = y > top && Math.abs(x - 170) < 120 - Math.max(0, 0) && y < 270; if (!inside) I.px(x, y, at(St, 1.4 + (y > 250 ? 0.6 : 0) + (hash(x >> 3, y >> 3, 4) < 0.25 ? 0.8 : -0.2) + (y % 15 === 14 ? -1 : 0))); else I.px(x, y, at(Dp, 0)); } }
  for (let k = 0; k < 12; k++) { const x = 70 + Math.floor(hash(k, 1, 4) * 200), L = 16 + Math.floor(hash(k, 2, 4) * 50), w = 6 + Math.floor(hash(k, 3, 4) * 8), top = 20 + Math.round(40 * Math.pow(Math.abs(x - 170) / 170, 3) * 1.5); for (let j = 0; j < L; j++) { const hw = Math.round((w / 2) * (1 - j / L)); for (let i = -hw; i <= hw; i++) I.px(x + i, top + j, at(St, 1.6 + (i > 0 ? 0.9 : -0.5))); } }
  for (let x = 0; x < 340; x++) { const y = 262 - Math.round(pn(x, 9, 5) * 10); for (let j = y; j < 280; j++) I.px(x, j, at(St, 1.2 + (j === y ? 1.6 : 0))); }
  for (let k = 0; k < 5; k++) { const x = 100 + k * 36, h = 14 + (k * 7) % 24; for (let j = 0; j < h; j++) { const hw = Math.round(4 * (j / h)); for (let i = -hw; i <= hw; i++) I.px(x + i, 262 - h + j, at(St, 1.4 + (i > 0 ? 0.9 : -0.5))); } }
  return fin(I); }

function chainArch() { const I = new Ix(220, 250);
  blk(I, 0, 0, 220, 250, 2, 3); archRing(I, 110, 100, 60, 50, 14, { R: St, base: 2.6, n: 11, legs: 150, fill: () => at(Dp, 0) }); I.rect(100, 20, 20, 12, at(St, 3.6));
  for (let k = 0; k < 7; k++) { const x = 62 + k * 16, top = 100 - Math.round(Math.sqrt(Math.max(0, 1 - Math.pow((x - 110) / 60, 2))) * 50), L = 30 + (k * 29) % 70; chain(I, x, top + 1, top + L, { b: 2.2 }); if (k % 3 === 0) hoop(I, x + 1, top + L + 5, 5, 2, Ir, 2.8); else if (k % 3 === 1) { I.rect(x - 3, top + L, 8, 3, at(Ir, 2.8)); I.rect(x - 1, top + L + 3, 4, 14, at(Ir, 2.4)); I.rect(x - 3, top + L + 14, 8, 3, at(Ir, 3)); } else { bar(I, x, top + L, x + 4, top + L + 8, 2, Ir, 2.8); bar(I, x + 4, top + L + 8, x, top + L + 14, 2, Ir, 2.8); } }
  I.rect(98, 6, 24, 12, at(Bz, 2)); I.rect(98, 6, 24, 1, at(Bz, 3.6)); I.rect(0, 238, 220, 12, at(St, 1.4)); return fin(I); }

export const C = [
  { k: 'lime_cauldron', title: 'Cauldron of lime over a fire', paint: limeCauldron },
  { k: 'gallows_scaffold', title: 'Scaffold with steps and gallows beam', paint: gallowsScaffold },
  { k: 'bell_frame', title: 'Gaol alarm bell in its frame', paint: bellFrame },
  { k: 'sluice_gate', title: 'Sluice gate with wheel and screw', paint: sluiceGate },
  { k: 'pit_drawbridge', title: 'Lifted drawbridge over the pit', paint: pitDrawbridge },
  { k: 'barred_gate', title: 'Barred iron gate with chain and padlock', paint: barredGate },
  { k: 'pillar_rings', title: 'Great pier with iron collars and chains', paint: pillarRings },
  { k: 'water_stair', title: 'Stair descending into black water', paint: waterStair },
  { k: 'cave_mouth', title: 'Cave mouth in the rock with dripstone', paint: caveMouth },
  { k: 'chain_arch', title: 'Gaoler\'s arch hung with chains', paint: chainArch },
];

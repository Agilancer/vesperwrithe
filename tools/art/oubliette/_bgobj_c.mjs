// Oubliette bgobj part C: cauldron, scaffold, alarm bell, sluice, drawbridge, barred gate, ringed pillar, water stair, cave mouth, chain arch.
import { Ix, gl, blk, fin, at, lit, hash, Dp, St, Wd, Ir, Gr, Mi, Ea, Fl, Wt, Bn, Rs, Lt, Rg, Gd, Bz, masonry, strap, bolt, post, beam, oak, chain, chainF, swag, hoop, bar, ladder, water, skull, archRing, moss, flameT, pn } from './_bgobj_kit.mjs';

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

function chainArch() { const I = new Ix(220, 250);
  blk(I, 0, 0, 220, 250, 2, 3); archRing(I, 110, 100, 60, 50, 14, { R: St, base: 2.6, n: 11, legs: 150, fill: () => at(Dp, 0) }); I.rect(100, 20, 20, 12, at(St, 3.6));
  for (let k = 0; k < 7; k++) { const x = 62 + k * 16, top = 100 - Math.round(Math.sqrt(Math.max(0, 1 - Math.pow((x - 110) / 60, 2))) * 50), L = 30 + (k * 29) % 70; chain(I, x, top + 1, top + L, { b: 2.2 }); if (k % 3 === 0) hoop(I, x + 1, top + L + 5, 5, 2, Ir, 2.8); else if (k % 3 === 1) { I.rect(x - 3, top + L, 8, 3, at(Ir, 2.8)); I.rect(x - 1, top + L + 3, 4, 14, at(Ir, 2.4)); I.rect(x - 3, top + L + 14, 8, 3, at(Ir, 3)); } else { bar(I, x, top + L, x + 4, top + L + 8, 2, Ir, 2.8); bar(I, x + 4, top + L + 8, x, top + L + 14, 2, Ir, 2.8); } }
  I.rect(98, 6, 24, 12, at(Bz, 2)); I.rect(98, 6, 24, 1, at(Bz, 3.6)); I.rect(0, 238, 220, 12, at(St, 1.4)); return fin(I); }


const chainA = (I, x0, y0, x1, y1, b = 2.4) => { const n = Math.round(Math.hypot(x1 - x0, y1 - y0)); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t), k = (i >> 1) % 2; I.px(x, y, at(Ir, k ? b - 1 : b + 0.6)); I.px(x + 1, y, at(Ir, k ? b + 0.6 : b - 1)); I.px(x, y + 1, at(Ir, k ? b : b - 1.2)); } };
function limeCauldron() { const I = new Ix(200, 180);
  blk(I, 16, 112, 130, 68, 1.9, 3); for (let x = 16; x < 146; x++) I.px(x, 112, at(St, 4));
  I.rect(34, 138, 30, 42, at(Dp, 0)); archRing(I, 49, 138, 15, 8, 4, { R: St, base: 2.8, n: 5, fill: () => at(Dp, 0) }); I.rect(36, 164, 26, 16, at(Fl, 0.6)); I.rect(44, 168, 10, 6, at(Fl, 1.4)); gl(I, 49, 168, 24, 20, 2, { under: true });   // the stoke door, embers behind
  I.poly([[22, 138], [34, 138], [34, 178], [22, 170]], at(Ir, 2.2)); bolt(I, 26, 148, Ir, 3.4); bolt(I, 26, 162, Ir, 3.4); I.rect(22, 138, 12, 2, at(Ir, 3.4));      // its iron door, swung open on the left hinge
  blk(I, 140, 20, 24, 160, 2.2, 5); blk(I, 126, 112, 20, 20, 2.4, 6); I.rect(150, 14, 14, 8, at(St, 3.2)); I.rect(150, 14, 14, 1, at(St, 4.4)); I.rect(144, 116, 4, 14, at(Dp, 0));          // the flue and its stack, a smoke gap
  for (let y = 62; y < 114; y++) { const t = (y - 62) / 52, hw = Math.round(40 * Math.sqrt(Math.min(1, 0.45 + t * 0.95))); for (let x = -hw; x <= hw; x++) { const u = x / Math.max(1, hw); I.px(78 + x, y, at(Ir, 1.8 + (u > 0.5 ? 1.4 : u < -0.6 ? -1 : 0.2) + (y > 100 ? -0.5 : 0))); } }
  I.rect(34, 56, 88, 6, at(Ir, 3.2)); I.rect(34, 56, 88, 1, at(Ir, 4.2)); I.rect(24, 62, 10, 5, at(Ir, 2.8)); I.rect(122, 62, 10, 5, at(Ir, 2.8)); blk(I, 40, 104, 76, 10, 2.5, 7);
  for (let a = 0; a <= 20; a++) { const an = Math.PI * (a / 20), x = 78 - Math.cos(an) * 50, y = 62 - Math.sin(an) * 16; I.rect(Math.round(x), Math.round(y), 2, 2, at(Ir, 2.8)); }
  post(I, 6, 18, 114, 9, Wd, 1.8); beam(I, 2, 16, 88, 7, Wd, 1.9); bar(I, 10, 56, 30, 24, 4, Wd, 1.7); chain(I, 78, 23, 44, { b: 2.2 }); hoop(I, 78, 46, 4, 2, Ir, 3);
  return fin(I); }

function gallowsScaffold() { const I = new Ix(260, 240);
  blk(I, 0, 208, 260, 32, 1.6, 3);
  for (let j = 0; j < 6; j++) { const x = 150 + j * 16, y = 160 + j * 8; I.rect(x, y, 16, 3, at(Wd, 2.8)); I.rect(x, y, 16, 1, at(Wd, 3.8)); I.rect(x, y + 3, 16, 5, at(Wd, 1.4)); }   // six treads 16 deep, 8 apart
  I.poly([[150, 158], [152, 158], [248, 210], [248, 220], [150, 168]], at(Wd, 1.6)); for (let i = 0; i < 6; i++) bolt(I, 158 + i * 16, 164 + i * 8, Ir, 3.2);
  oak(I, 20, 164, 150, 208, 1.5, { pw: 10, seed: 3 }); I.rect(20, 152, 134, 12, at(Wd, 2)); I.rect(20, 152, 134, 1, at(Wd, 3.8)); for (let x = 20; x < 150; x += 13) I.rect(x, 153, 1, 10, at(Wd, 0.8)); strap(I, 20, 190, 150, 193, Ir, 2.2);
  for (const x of [28, 134]) post(I, x, 152, 208, 10, Wd, 1.5);
  post(I, 36, 28, 152, 12, Wd, 1.9); post(I, 128, 28, 152, 12, Wd, 1.9); beam(I, 26, 22, 150, 12, Wd, 2.1); bar(I, 48, 74, 78, 34, 5, Wd, 1.8); bar(I, 128, 74, 100, 34, 5, Wd, 1.8);
  I.rect(76, 152, 24, 5, at(Dp, 0)); I.poly([[76, 157], [82, 157], [82, 184], [76, 184]], at(Wd, 2)); strap(I, 76, 166, 82, 169, Ir, 2.6); hoop(I, 76, 156, 2, 1, Ir, 3);   // the trap leaf dropped open, hung on its hinge at the left
  bar(I, 58, 150, 52, 112, 3, Ir, 2.8); I.rect(48, 108, 8, 5, at(Ir, 3.6)); I.rect(54, 146, 10, 6, at(Ir, 2.4)); bar(I, 60, 150, 76, 156, 2, Ir, 2.6);   // the lever, its pivot on the hinge side, a rod to the trap
  hoop(I, 88, 40, 4, 2, Ir, 3.4); I.rect(86, 34, 5, 6, at(Ir, 2.6));
  for (let j = 0; j < 50; j++) { I.px(87, 44 + j, at(Rg, 1.6 + (j % 4 < 2 ? 0.7 : 0))); I.px(88, 44 + j, at(Rg, 1.1 + (j % 4 < 2 ? 0 : 0.7))); }
  for (let k = 0; k < 6; k++) I.rect(85, 94 + k * 3, 6, 2, at(Rg, 1.2 + (k % 2) * 0.8));            // the hangman's knot, six turns
  for (let y = 112; y < 134; y++) { const t = (y - 112) / 22, hw = Math.round(7 * Math.sin(Math.min(1, t * 1.15 + 0.1) * Math.PI * 0.62)); I.px(88 - hw, y, at(Rg, 1.5)); I.px(88 - hw + 1, y, at(Rg, 1.1)); I.px(88 + hw, y, at(Rg, 2.1)); I.px(88 + hw - 1, y, at(Rg, 1.5)); }
  for (let x = 82; x < 95; x++) I.px(x, 134, at(Rg, 1.3)); for (let y = 111; y < 113; y++) I.rect(84, y, 8, 1, at(Rg, 1.8));
  return fin(I); }

function pitDrawbridge() { const I = new Ix(300, 240);
  blk(I, 0, 70, 80, 170, 2.2, 3); blk(I, 0, 24, 100, 50, 2, 4); blk(I, 240, 120, 60, 120, 2.2, 5); I.rect(80, 150, 160, 90, at(Dp, 0));
  I.rect(54, 36, 40, 24, at(Dp, 0)); I.rect(52, 34, 44, 3, at(St, 3.6));
  hoop(I, 66, 48, 10, 3, Wd, 2.4); for (let a = 0; a < 6; a++) { const an = a * Math.PI / 3; bar(I, 66, 48, 66 + Math.cos(an) * 9, 48 + Math.sin(an) * 9, 2, Wd, 2.2); } I.rect(63, 45, 6, 6, at(Ir, 3.4));
  I.poly([[82, 150], [96, 150], [186, 46], [172, 42]], (x, y) => at(Wd, 1.8 + (x > 140 ? 0.5 : 0) + (((x + y) % 9) === 0 ? -0.8 : 0))); bar(I, 90, 148, 176, 46, 3, Ir, 2.4); I.rect(80, 146, 18, 6, at(Ir, 2.8));
  for (const [x, y] of [[176, 46], [182, 52]]) hoop(I, x, y, 3, 1, Ir, 3.2); chainA(I, 178, 46, 96, 42); I.rect(94, 40, 6, 5, at(Ir, 2.6)); chainA(I, 94, 42, 74, 48);
  I.rect(236, 118, 8, 4, at(Ir, 3)); I.rect(232, 124, 12, 6, at(Wd, 2)); beam(I, 200, 150, 240, 5, Wd, 2); post(I, 204, 150, 240, 6, Wd, 1.6);
  return fin(I); }

function caveMouth() { const I = new Ix(340, 280), top = (x) => 30 + Math.round(150 * Math.pow(Math.abs(x - 170) / 125, 2.4) + pn(x, 8, 3) * 12);
  for (let x = 0; x < 340; x++) for (let y = 0; y < 280; y++) { const inside = Math.abs(x - 170) < 125 && y > top(x) && y < 262; if (!inside) I.px(x, y, at(St, 1.3 + (y > 250 ? 0.6 : 0) + (hash(x >> 3, y >> 3, 4) < 0.25 ? 0.8 : -0.2) + (y % 15 === 14 ? -1 : 0))); else I.px(x, y, at(Dp, 0 + (x > 170 && y < top(x) + 6 ? 1 : 0))); }
  for (let x = 0; x < 340; x++) { const t = top(x); if (Math.abs(x - 170) < 125 && I.a(x, t)) I.px(x, t, at(St, 3.2)); }
  for (let k = 0; k < 12; k++) { const x = 70 + Math.floor(hash(k, 1, 4) * 200), L = 14 + Math.floor(hash(k, 2, 4) * 40), w = 6 + Math.floor(hash(k, 3, 4) * 7), t = top(x); if (Math.abs(x - 170) > 118) continue; for (let j = 0; j < L; j++) { const hw = Math.round((w / 2) * (1 - j / L)); for (let i = -hw; i <= hw; i++) I.px(x + i, t + j, at(St, 1.6 + (i > 0 ? 0.9 : -0.5))); } }
  for (let x = 0; x < 340; x++) { const y = 262 - Math.round(pn(x, 9, 5) * 8); for (let j = y; j < 280; j++) I.px(x, j, at(St, 1.2 + (j === y ? 1.6 : 0))); }
  for (let k = 0; k < 5; k++) { const x = 100 + k * 36, h = 14 + (k * 7) % 24; for (let j = 0; j < h; j++) { const hw = Math.round(4 * (j / h)); for (let i = -hw; i <= hw; i++) I.px(x + i, 262 - h + j, at(St, 1.4 + (i > 0 ? 0.9 : -0.5))); } }
  return fin(I); }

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

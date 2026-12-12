// The city's gates (each stands across a gatehouse passage while it is shut: src/phobos.js, drawn by src/enemies.js
// drawBar from its `look`), and the keys, seals and levers its lords keep (relic_<flag>, on the plinth of a lord's
// room). One atlas, `phobos`, loaded with the game. A gate frame is drawn with its foot at the floor and its middle
// on the barred column (16 px wide, 80 tall: five rows).
import { Img, Atlas } from '../px.mjs';
import { ENV as E, ARMS as AR, ZOMBIE as Z } from '../palette.mjs';
import { idx } from '../env.mjs';
import { Shape, render, skull, chainV } from '../tiles.mjs';

const T = (R, t) => idx(R, t), OL = E.deep[0];
const frame = (w = 20, h = 82) => new Img(w, h);
// upright bars with pointed feet and riveted bands: the portcullis kind
function grille(R, b, o = {}) {
  const w = o.w || 20, h = 82, img = frame(w, h), n = o.n || 4;
  for (let k = 0; k < n; k++) { const x = 2 + Math.round((k * (w - 6)) / (n - 1)); for (let y = 0; y < h - 4; y++) { img.px(x, y, T(R, b)); img.px(x + 1, y, T(R, b + 1)); } img.px(x, h - 4, T(R, b + 2)); img.px(x + 1, h - 4, T(R, b)); img.px(x, h - 3, T(R, b + 1)); }
  for (const y of o.bands || [6, 36]) for (let x = 0; x < w; x++) { img.px(x, y, T(R, b + 2)); img.px(x, y + 1, T(R, b)); img.px(x, y + 2, T(R, b - 1)); if (x % 5 === 2) img.px(x, y + 1, T(R, b + 3)); }
  return img;
}
// a leaf of boards: planks, iron straps, a lock plate
function leaf(Wd, b, o = {}) {
  const w = o.w || 18, h = 82, img = frame(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) img.px(x, y, T(Wd, b + (x % 5 === 4 ? -1 : 0) + (x === w - 1 ? 1 : x === 0 ? -1 : 0)));
  for (const y of o.straps || [8, 40, 70]) for (let x = 0; x < w; x++) { img.px(x, y, T(o.I || E.iron, 3)); img.px(x, y + 1, T(o.I || E.iron, 2)); img.px(x, y + 2, T(o.I || E.iron, 1)); }
  return img;
}
export function bakeCity() {
  const a = new Atlas(512), add = (n, img, ox, oy) => a.add(n, img, { ox: ox ?? img.w >> 1, oy: oy ?? img.h }), I = E.iron, Wd = E.wood;
  // ---- the gates
  { const img = grille(I, 2, { w: 22, n: 5, bands: [4, 30, 58] }); chainV(img, 3, 0, 4, I); chainV(img, 18, 0, 4, I); add('gWinch', img); }
  { const img = grille(I, 1, { w: 20, n: 4, bands: [10, 46] }); for (let j = 0; j < 12; j++) for (let i = 0; i < 8; i++) img.px(6 + i, 18 + j, i === 0 || i === 7 || j === 0 || j === 11 ? T(I, 3) : T(E.flame, j < 6 ? 4 : 3)); add('gCurfew', img); }
  { const img = leaf(Wd, 1, { w: 18, straps: [10, 36, 64] }); for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) img.px(10 + i, 46 + j, T(I, 2 + (i === 5 ? 1 : 0))); img.px(12, 49, T(E.deep, 0)); img.px(12, 50, T(E.deep, 0)); add('gCellar', img); }
  { const img = leaf(E.bark, 2, { w: 18, straps: [6, 44, 74] }); for (let k = 0; k < 4; k++) for (let i = 0; i < 18; i++) img.px(i, 14 + k * 7 + Math.round(i * 0.3), T(E.bark, 3)); for (let j = 0; j < 10; j++) for (let i = 0; i < 6; i++) img.px(6 + i, 50 + j, T(E.bronze, 3 + (i === 5 ? 1 : 0))); add('gRook', img); }
  { const img = leaf(Wd, 2, { w: 20, straps: [4, 20, 56, 74], I: E.bronze }); for (let y = 24; y < 54; y++) for (let x = 0; x < 20; x++) if (Math.floor((x + y) / 5) % 2) img.px(x, y, T(E.carpet, 2 + (x === 19 ? 1 : 0))); for (let j = 0; j < 10; j++) for (let i = 0; i < 10; i++) if (Math.hypot(i - 4.5, j - 4.5) < 5) img.px(5 + i, 34 + j, T(E.bronze, 3 + (i > 5 ? 1 : 0))); add('gParade', img); }
  { const img = grille(I, 1, { w: 20, n: 4, bands: [12, 50] }); for (let k = 0; k < 4; k++) for (let i = 0; i < 20; i++) { img.px(i, 26 + k * 6, T(Z.bone, 2)); img.px(i, 27 + k * 6, T(Z.bone, 1)); } skull(img, 6, 2, Z.bone, 2); add('gCharnel', img); }
  { const img = frame(22, 82); for (let k = 0; k < 5; k++) for (let j = 0; j < 15; j++) for (let i = 0; i < 18; i++) img.px(2 + i, k * 16 + j + 1, T(Wd, 2 + (j === 0 ? 1 : j === 14 ? -1 : 0) + (i === 17 ? 1 : 0) - (k > 2 ? 1 : 0)));
    for (const x of [0, 20]) for (let y = 0; y < 82; y++) { img.px(x, y, T(I, 2)); img.px(x + 1, y, T(I, 3)); } for (let k = 0; k < 7; k++) for (let j = 0; j < 3; j++) img.px(4 + k * 2 + (k % 2), 50 + k * 4 + j, T(E.water, 2 + (j === 0 ? 1 : 0))); add('gSluice', img); }
  { const img = grille(I, 1, { w: 22, n: 5, bands: [8, 60] }); for (const [cx, cy] of [[6, 24], [15, 34], [6, 44]]) for (let t = 0; t < 14; t++) { const r = 2 + t * 0.25, ang = t * 0.7; img.px(Math.round(cx + Math.cos(ang) * r), Math.round(cy + Math.sin(ang) * r), T(I, 3)); } for (const [x, y] of [[3, 20], [17, 30], [4, 48], [16, 52]]) for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(x + i, y + j, T(E.grass, 2 + (i === 2 ? 1 : 0))); add('gGarden', img); }
  { const img = frame(20, 82); for (let k = 0; k < 4; k++) { const x = 2 + k * 5; for (let y = 0; y < 80; y++) { img.px(x, y, T(E.ice, 4 + ((y >> 2) % 2))); img.px(x + 1, y, T(E.ice, 6)); } } for (const y of [14, 40, 66]) for (let x = 0; x < 20; x++) img.px(x, y, T(E.glassV, 4)); add('gWard', img); }
  { const img = grille(E.gold, 2, { w: 22, n: 5, bands: [6, 34, 62] }); for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) if (Math.hypot(i - 3.5, j - 3.5) < 4) img.px(7 + i, 44 + j, T(E.gold, 4 - (Math.hypot(i - 3.5, j - 3.5) > 2.5 ? 2 : 0))); add('gGilded', img); }
  { const img = grille(I, 2, { w: 28, n: 6, bands: [2, 22, 44, 66] }); for (let x = 0; x < 28; x += 9) chainV(img, x + 2, 0, 2, I); add('gCastle', img); }
  // ---- what the lords keep
  const icon = (n, paint) => { const img = new Img(18, 22); paint(img); img.outline(OL); add('relic_' + n, img); };
  icon('ph_winch', (im) => { for (let j = 0; j < 8; j++) for (let i = 0; i < 14; i++) im.px(2 + i, 12 + j, T(Wd, 2 + (j < 2 ? 1 : 0) + (i === 13 ? 1 : 0))); for (let j = 0; j < 12; j++) { im.px(8 + Math.round(j * 0.4), 12 - j, T(I, 3)); im.px(9 + Math.round(j * 0.4), 12 - j, T(I, 4)); } for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) im.px(12 + i, 0 + j, T(E.carpet, 3)); });
  icon('ph_curfew', (im) => { for (let j = 0; j < 16; j++) for (let i = 0; i < 12; i++) im.px(3 + i, 3 + j, T(AR.linen, 3 + (i === 11 ? 1 : 0) - (j % 4 === 3 ? 1 : 0))); for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) if (Math.hypot(i - 2.5, j - 2.5) < 3) im.px(9 + i, 13 + j, T(E.blood, 2 + (i > 3 ? 1 : 0))); });
  icon('ph_pennyless', (im) => { for (let j = 0; j < 14; j++) for (let i = 0; i < 14; i++) { const d = Math.hypot(i - 6.5, j - 6.5); if (d < 7 && !(i > 9 && j < 5)) im.px(2 + i, 4 + j, T(E.bronze, d < 4 ? 4 : 3 + (i > 8 ? 1 : 0))); } for (let k = 0; k < 4; k++) im.px(6 + k, 10 + (k % 2), T(E.bronze, 1)); });
  icon('ph_rook', (im) => { for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) if (Math.hypot(i - 3, j - 3) < 3.6 && Math.hypot(i - 3, j - 3) > 1.4) im.px(2 + i, 2 + j, T(I, 3 + (i > 4 ? 1 : 0))); for (let i = 0; i < 9; i++) { im.px(8 + i, 5, T(I, 4)); im.px(8 + i, 6, T(I, 2)); } for (const x of [13, 16]) for (let j = 7; j < 10; j++) im.px(x, j, T(I, 3)); for (let j = 14; j < 20; j++) for (let i = 4; i < 12; i++) if (Math.hypot(i - 8, j - 17) < 3.5) im.px(i, j, T(E.deep, 2)); im.px(10, 16, T(E.flame, 3)); });
  icon('ph_parade', (im) => { for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) { const d = Math.hypot(i - 7.5, j - 7.5); if (d < 8) im.px(1 + i, 3 + j, T(E.blood, d > 6.5 ? 1 : d < 3 ? 3 : 2 + (i > 9 ? 1 : 0))); } for (let a = 0; a < 16; a++) { const t = (a / 16) * Math.PI * 2; im.px(Math.round(9 + Math.cos(t) * 3), Math.round(11 + Math.sin(t) * 3), T(I, 3)); } });
  icon('ph_charnel', (im) => { skull(im, 4, 1, Z.bone, 2); for (let i = 0; i < 4; i++) for (let j = 9; j < 21; j++) im.px(7 + (i >> 1), j, T(Z.bone, 2 + (i === 1 ? 1 : 0))); for (const y of [16, 19]) for (let i = 9; i < 12; i++) im.px(i, y, T(Z.bone, 3)); });
  icon('ph_sluice', (im) => { const s = new Shape(18, 22); s.ring(9, 11, 5, 8, 1); s.ell(9, 11, 2, 2, 1); for (let k = 0; k < 6; k++) { const t = (k / 6) * Math.PI * 2 + 0.26; s.line(9, 11, 9 + Math.cos(t) * 6, 11 + Math.sin(t) * 6, 1, 1); } render(im, s, { 1: { R: Wd, b: 3, mode: 'box' } }); });
  icon('ph_quiet', (im) => { for (let j = 0; j < 12; j++) for (let i = 0; i < 14; i++) im.px(2 + i, 6 + j, T(AR.ash, 3 + (j === 0 ? 1 : 0) + (i === 13 ? 1 : 0))); for (let i = 0; i < 7; i++) { im.px(2 + i, 6 + Math.round(i * 0.7), T(AR.ash, 1)); im.px(15 - i, 6 + Math.round(i * 0.7), T(AR.ash, 1)); } for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) im.px(7 + i, 12 + j, T(E.leaf, 2)); });
  icon('ph_wards', (im) => { for (let j = 0; j < 20; j++) { const hw = j < 6 ? j * 0.7 : j < 14 ? 4 : (20 - j) * 0.6; for (let i = Math.round(-hw); i <= Math.round(hw); i++) im.px(9 + i, 1 + j, T(E.ice, 3 + (i > 0 ? 2 : 0) + (j < 3 ? 1 : 0))); } });
  icon('ph_gilded', (im) => { for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) if (Math.hypot(i - 3, j - 3) < 3.6 && Math.hypot(i - 3, j - 3) > 1.4) im.px(2 + i, 2 + j, T(E.gold, 3 + (i > 4 ? 1 : 0))); for (let i = 0; i < 9; i++) { im.px(8 + i, 5, T(E.gold, 5)); im.px(8 + i, 6, T(E.gold, 2)); } for (const x of [12, 14, 16]) for (let j = 7; j < 10; j++) im.px(x, j, T(E.gold, 3)); });
  return { atlas: a, meta: {} };
}

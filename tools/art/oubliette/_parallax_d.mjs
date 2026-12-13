// Oubliette parallax, part D: hanging silhouettes (alpha below a vault, beam or ceiling): fangs, chains, cage lifts, lantern beams, roots, ribs, hooks.
import { Tx, W, hash, at, cl, lit, Dp, St, Wd, Ir, Gr, Mi, Ea, Fl, Bn, Rs, Lt, Rg, glow, sink, rim, edge, masonry, strap, bolt, post, beam, chain, chainF, swag, hoop, bar, lantern, cage, archRing, pn, rr } from './_parallax_kit.mjs';
const ceil = (T, h, R, b, seed) => { for (let x = 0; x < W; x++) { const y = h + Math.round(pn(x, 12, seed) * 8); for (let j = 0; j < y; j++) T.px(x, j, at(R, b + (j > y - 3 ? 0.8 : 0) - (j < y - 8 ? 0.5 : 0))); } };

export function dripstoneFangs() { const T = new Tx(224);
  for (let x = 0; x < W; x++) { const y = 20 + Math.round(pn(x, 10, 3) * 18); for (let j = 0; j < y; j++) T.px(x, j, at(St, 1 + (j > y - 3 ? 0.6 : 0))); }
  for (let k = 0; k < 22; k++) { const x = Math.floor(hash(k, 1, 4) * W), L = 24 + Math.floor(hash(k, 2, 4) * 70), w = 7 + Math.floor(hash(k, 3, 4) * 9); for (let j = 0; j < L; j++) { const hw = Math.round((w / 2) * (1 - j / L)); for (let i = -hw; i <= hw; i++) T.px(x + i, 30 + j, at(St, 1.4 + (i > hw * 0.3 ? 1 : i < -hw * 0.4 ? -0.7 : 0.2))); } }
  for (let x = 0; x < W; x++) { const y = 198 - Math.round(pn(x, 16, 8) * 14); for (let j = y; j < 224; j++) T.px(x, j, at(St, 0.8 + (j === y ? 1.6 : 0))); }
  for (let k = 0; k < 10; k++) { const x = Math.floor(hash(k, 1, 9) * W), H = 20 + Math.floor(hash(k, 2, 9) * 44), w = 9 + Math.floor(hash(k, 3, 9) * 8); for (let j = 0; j < H; j++) { const hw = Math.round((w / 2) * (j / H)); for (let i = -hw; i <= hw; i++) T.px(x + i, 200 - H + j - 4, at(St, 1.2 + (i > hw * 0.3 ? 1 : i < -hw * 0.4 ? -0.7 : 0.2))); } }
  edge(T); rim(T, 1); return T; }

export function chainCurtain() { const T = new Tx(232);
  ceil(T, 14, St, 1.2, 5); beam(T, 0, 12, W, 8, Wd, 1.6);
  for (let k = 0; k < 40; k++) { const x = 4 + k * 12 + (k % 3), L = 40 + Math.floor(hash(k, 1, 7) * 150), v = k % 5;
    if (v === 0) { chain(T, x, 20, 20 + L, { b: 2.1, pitch: 5 }); } else chainF(T, x, 20, 20 + L, Ir, 2 + (k % 2) * 0.4);
    const e = 20 + L; if (k % 7 === 2) { hoop(T, x + 1, e + 4, 4, 2, Ir, 2.6); } if (k % 9 === 4) { T.rect(x - 3, e, 8, 3, at(Ir, 2.6)); hoop(T, x + 1, e + 9, 4, 2, Ir, 2.6); hoop(T, x + 1, e + 17, 4, 2, Ir, 2.6); } if (k % 11 === 6) { bar(T, x, e, x + 5, e + 6, 2, Ir, 2.8); bar(T, x + 5, e + 6, x + 2, e + 12, 2, Ir, 2.8); } }
  edge(T); rim(T, 1); return T; }

export function cageLifts() { const T = new Tx(256);
  ceil(T, 12, St, 1.2, 9); for (const x of [30, 160, 290, 420]) { beam(T, x - 16, 14, x + 60, 7, Wd, 1.7); hoop(T, x + 22, 28, 8, 3, Ir, 2.4); T.rect(x + 20, 18, 5, 8, at(Ir, 2.4)); }
  for (const [x, y, w, h, k] of [[40, 90, 60, 52, 0], [170, 130, 52, 46, 1], [300, 70, 48, 64, 2], [430, 150, 56, 52, 3]]) { const cx = x + w / 2; chain(T, cx - 14 + 0, 36, y, { b: 2 }); chain(T, cx + 12, 36, y, { b: 2.2 }); T.rect(cx - 16, y - 2, 30, 3, at(Ir, 2.8));
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = i < 3 || i >= w - 3 || j < 3 || j >= h - 4, b_ = i % 7 === 3 || j % 14 === 6; T.px(x + i, y + j, e ? at(Ir, 2.2 + (i >= w - 3 ? 1.2 : 0) + (j < 3 ? 0.8 : 0)) : b_ ? at(Ir, 2) : at(Dp, 0.2)); }
    T.rect(x + 8, y + h, w - 16, 3, at(Wd, 1.6)); if (k === 1) { T.rect(x + 12, y + h - 10, w - 24, 6, at(Rg, 1)); } }
  edge(T); rim(T, 1); return T; }

export function lanternBeams() { const T = new Tx(200);
  ceil(T, 10, St, 1.1, 2); for (let k = 0; k < 3; k++) { const x0 = 20 + k * 172, w = 150 + (k % 2) * 10; for (const px_ of [x0, x0 + w - 8]) { post(T, px_, 12, 28, 9, St, 2); } beam(T, x0 - 4, 22, x0 + w + 4, 10, Wd, 1.8);
    bar(T, x0 + 8, 32, x0 + 30, 32 + 0, 3, Wd, 1.6); for (let i = 0; i < 3; i++) { const lx = x0 + 22 + i * 52 + (k % 2) * 8, ly = 70 + ((i + k) % 3) * 22; hoop(T, lx, 28, 2, 1, Ir, 2.6); const f = lantern(T, lx, ly, { len: ly - 31 }); glow(T, f[0], f[1], 30, 36, 2, { under: true }); } }
  edge(T); rim(T, 1); return T; }

export function rootForest() { const T = new Tx(232);
  for (let x = 0; x < W; x++) { const y = 26 + Math.round(pn(x, 14, 6) * 14); for (let j = 0; j < y; j++) T.px(x, j, at(Ea, 1 + (j > y - 3 ? 0.8 : 0) + (hash(x >> 2, j >> 2, 2) < 0.2 ? 0.6 : 0))); }
  for (let k = 0; k < 30; k++) { let x = 8 + Math.floor(hash(k, 1, 8) * 490), y = 24, L = 50 + Math.floor(hash(k, 2, 8) * 150), w = 3 + (k % 3); for (let j = 0; j < L; j++) { if (hash(k, j, 9) < 0.18) x += hash(k, j, 10) < 0.5 ? -1 : 1; const ww = Math.max(1, w - Math.floor(j / (L / (w + 1)))); for (let i = 0; i < ww; i++) T.px(x + i, y + j, at(Wd, 1 + (i === ww - 1 ? 1.2 : i === 0 ? -0.5 : 0.3))); if (j % 17 === 9 && ww > 1) { for (let m = 0; m < 9; m++) T.px(x + ww + (m >> 1) * (k % 2 ? 1 : -1), y + j + m, at(Wd, 1)); } } }
  edge(T); rim(T, 1); return T; }

export function vaultRibs() { const T = new Tx(208);
  for (let x = 0; x < W; x++) for (let y = 0; y < 14; y++) T.px(x, y, at(St, 1.4 - (y > 8 ? 0 : 0.4) + (y === 13 ? 0.8 : 0)));
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 64, hw = 56; archRing(T, cx, 120, hw, 100, 12, { R: St, base: 2, n: 12 }); for (let a = 0; a < 3; a++) { const an = Math.PI * (0.2 + a * 0.3), x = cx + Math.cos(an) * (hw + 6), y = 120 - Math.sin(an) * (100 + 6); T.rect(x - 7, y - 3, 14, 6, at(Ir, 2.2)); bolt(T, x - 4, y - 1, Ir, 3.4); bolt(T, x + 2, y - 1, Ir, 3.4); }
    for (let y = 120; y < 208; y++) for (let x = -hw - 12; x < -hw; x++) T.px(cx + x, y, at(St, 1.8 + (x > -hw - 4 ? 0.8 : -0.4) + (y % 8 === 7 ? -1.2 : 0))); for (let y = 120; y < 208; y++) for (let x = hw; x < hw + 12; x++) T.px(cx + x, y, at(St, 1.8 + (x > hw + 8 ? 0.8 : -0.4) + (y % 8 === 7 ? -1.2 : 0)));
    for (let y = 14; y < 24; y++) for (let x = -7; x < 7; x++) T.px(cx + x, y, at(Ir, 2.4 + (x > 2 ? 1 : 0))); }
  edge(T); rim(T, 1); return T; }

export function hookBeams() { const T = new Tx(216);
  ceil(T, 10, St, 1.1, 4);
  for (const [y, c] of [[22, 0], [50, 1]]) { beam(T, 0, y, W, 8, Wd, 1.7, { seed: c }); for (let x = 0; x < W; x += 128) post(T, x + 10 - c * 3, 10, y, 5, Wd, 1.6);
    for (let k = 0; k < 14; k++) { const x = 8 + k * 36 + ((k * 7 + c * 5) % 13), L = 16 + ((k * 11) % 5) * 8; if (c && k % 2) continue; chain(T, x, y + 8, y + 8 + L, { b: 2 }); const hy = y + 8 + L; bar(T, x + 1, hy, x + 1, hy + 10, 2, Ir, 2.6); bar(T, x + 1, hy + 10, x - 4, hy + 15, 2, Ir, 2.6); bar(T, x - 4, hy + 15, x - 5, hy + 11, 2, Ir, 2.6);
      const v = (k + c) % 4; if (v === 0) { for (let j = 0; j < 22; j++) { const hw = j < 5 ? 2 : Math.round(3 + Math.sin(Math.min(1, (j - 5) / 14) * Math.PI / 2) * 4 - (j > 19 ? 2 : 0)); for (let i = -hw; i <= hw; i++) T.px(x - 4 + i, hy + 16 + j, at(Rg, 1 + (i > 1 ? 1 : i < -2 ? -0.6 : 0.3) - (j % 7 === 6 ? 0.5 : 0))); } T.rect(x - 7, hy + 20, 7, 2, at(Wd, 1.2)); T.rect(x - 7, hy + 21, 7, 1, at(Wd, 0.6)); } if (v === 2) { for (let j = 0; j < 12; j++) { const hw = j < 2 ? 5 : 6 - (j > 9 ? 1 : 0); for (let i = -hw; i <= hw; i++) T.px(x - 4 + i, hy + 16 + j, at(Wd, 1.3 + (i > 2 ? 1 : i < -3 ? -0.8 : 0) + (j === 4 || j === 9 ? -0.8 : 0))); } T.rect(x - 10, hy + 16, 12, 1, at(Ir, 2.6)); } } }
  edge(T); rim(T, 1); return T; }

export const D = [
  { k: 'dripstone_fangs', title: 'Dripstone fangs above and stalagmites below', paint: dripstoneFangs },
  { k: 'chain_curtain', title: 'Curtain of hanging chains and irons', paint: chainCurtain },
  { k: 'cage_lifts', title: 'Cage lifts hung on twin chains', paint: cageLifts },
  { k: 'lantern_beams', title: 'Lantern-hung beams on stone posts', paint: lanternBeams },
  { k: 'root_forest', title: 'Roots through the vault', paint: rootForest },
  { k: 'vault_ribs', title: 'Iron-banded vault ribs', paint: vaultRibs },
  { k: 'hook_beams', title: 'Hooks and hung carcass racks', paint: hookBeams },
];

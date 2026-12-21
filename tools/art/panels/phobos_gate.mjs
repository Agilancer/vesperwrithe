// Gate of Phobos • The chained city: Velscour's gate
// Painted with the atelier (panels/_atelier.mjs), the statue with the statue-knight builder (panels/_statue.mjs), every
// device his V (tools/art/heraldry.mjs). Cold night stone, black iron, blood red cloth, gilt only on the V.
// The gate room lays bayA (the statue) with rows 240..266 of the cell left out, under the gatehouse's beam
// (src/landmarks.js thresholds): those rows are the plain die of his plinth and nothing else, so the cut does not show.
import { cell, niche, ashlar, steps, moulding, block, hang, stain, shade, finish, bar, chain, sculpt, rivets, ix, ENV as E } from './_atelier.mjs';
import { statueKnight, stand } from './_statue.mjs';
import { vee, relief, shield, banner, standard, seal, LIVERY, veeGrid } from '../heraldry.mjs';

const S = E.stone, I = E.iron, BZ = E.bronze, CP = E.carpet, G = E.gold, W = E.wood;

// ================================================================ the shrine: his mark over the gate
// a great blind arch of the gate's own masonry; in it the V cut a hand deep into a slab of black iron, crowned; the
// chained city's chains swagged from ring to ring under it; two of his standards on the jambs; a dais of three steps
function shrine(img) {
  const cx = 160, ys = 150, w = 118, base = 264;
  const n = niche(img, { cx, ys, base, w, k: 0.5, R: S, b: 4, mould: 13, course: 14, seed: 17 });
  for (const s of [-1, 1]) { const x = cx + s * (w - 7);
    moulding(img, x, ys - 9, [[10, 2, 'f'], [9, 2, 'h'], [11, 3, 'r'], [8, 2, 'c']], S, 4);
    moulding(img, x, base - 12, [[8, 2, 'r'], [9, 3, 'c'], [11, 3, 'r'], [12, 4, 'f']], S, 4); }
  // the slab: iron plates riveted in three courses, a moulded bronze frame, the V standing out of it
  const sx = cx - 44, sy = 84, sw = 88, sh = 104;
  const slab = sculpt(img, [[sx, sy + 6], [sx + 6, sy], [sx + sw - 6, sy], [sx + sw, sy + 6], [sx + sw, sy + sh], [sx, sy + sh]], I, { bevel: 3, base: 0.34, contrast: 0.4, fn: (x, y, v) => ((y - sy) % 35 === 34 ? v - 0.2 : (y - sy) % 35 === 0 ? v + 0.14 : v) });
  for (let j = 0; j < 3; j++) rivets(img, [[sx + 5, sy + 8 + j * 35], [sx + sw - 7, sy + 8 + j * 35], [sx + 5, sy + 26 + j * 35], [sx + sw - 7, sy + 26 + j * 35]], I, slab);
  for (let i = 0; i < sw; i++) for (let j = 0; j < 3; j++) { img.px(sx + i, sy + sh + j, ix(BZ, j === 0 ? 5 : j === 1 ? 3 : 1)); }
  vee(img, cx + 0.5, sy + 20, 47, G.slice(1, 6), { crown: true, shadow: I[0], ink: I[0] });
  shade(img, (x, y) => !slab.a(x, y) && slab.a(x + 7, y - 5), 1, [sx - 12, sy, sx + sw, sy + sh + 10]);
  // the chains: from a ring on each jamb, through a ring under the slab, in two swags
  for (const s of [-1, 1]) { const rx = cx + s * 86, ry = 176;
    img.rect(rx - 3, ry - 3, 7, 7, I[1]); img.rect(rx - 2, ry - 2, 5, 5, I[3]); img.rect(rx - 1, ry - 1, 3, 3, I[0]); img.px(rx - 2, ry - 2, I[5]); img.px(rx - 1, ry - 2, I[5]);
    chain(img, [rx, ry + 3], [cx + s * 3, sy + sh + 8], I.slice(2), { sag: 22 }); chain(img, [rx, ry + 3], [cx + s * 30, 246], I.slice(2), { sag: 12 }); }
  seal(img, cx, sy + sh + 12, 9, { R: BZ });
  // his standards on the jambs
  for (const s of [-1, 1]) standard(img, { cx: cx + s * 70, top: 92, w: 26, len: 128, livery: s < 0 ? 'red' : 'war', seed: s + 4, rag: s > 0 ? 8 : 0, lean: s * 0.12, chevrons: 2 });
  steps(img, cx, 288, [[156, 8], [142, 8], [128, 8]], S, 3, { seed: 31, dull: true });
  stain(img, [[cx - 100, ys + 4, 34, 3], [cx + 96, ys + 10, 24, 2], [cx - 30, n.top + 24, 20, 2], [cx + 52, 200, 26, 2]], { seed: 13 });
  finish(img, { name: 'phobos_gate shrine', ink: S[0] });
}

// ================================================================ bay A: the knight of the gate
// a head and three quarters over Straker, cut from the gate's own stone: the horned helm of the Ward under a crown, a
// cloak, a spear, and Velscour's shield in his colours, the one painted thing on him. His plinth's die is plain between
// rows 239 and 267 (the gate room leaves those rows out).
function knight(img) {
  const st = statueKnight({ H: 178, R: S.slice(1), helm: 'horned', crest: 'crown', stance: 'spear', side: 1, cape: true, shield: LIVERY.red, plinth: false, weather: 0.45, seed: 23 });
  const cx = 78, feet = 232;
  // the plinth: a cap, a tall plain die, the V cut in its foot, a spread base
  moulding(img, cx, feet, [[44, 2, 'f'], [42, 3, 'r'], [38, 2, 'h'], [36, 35, 'f'], [40, 3, 'c'], [45, 5, 'f'], [47, 6, 'f']], S, 4);
  for (let y = feet + 7; y < feet + 42; y++) { img.px(cx - 36, y, S[2]); img.px(cx + 35, y, S[5]); img.px(cx + 34, y, S[5]); }
  relief(img, cx + 0.5, 268, 7, S, 4);
  shade(img, (x, y) => y >= feet && y < feet + 2 && Math.abs(x - cx) < 30, 1);
  stand(img, { ...st, base: st.feet }, cx, feet, { shadow: false });
  finish(img, { name: 'phobos_gate bayA', ink: S[0], keep: () => true, outline: false });
  img.outline(S[0], { only: (x, y) => y < 287 });
}

// ================================================================ bay B: his arms on the gatehouse wall
// a blind arch; his shield hung on its guige over two crossed spears with war pennons
function arms(img) {
  const cx = 80, ys = 100, w = 64;
  niche(img, { cx, ys, base: 288, w, k: 0.5, R: S, b: 4, mould: 11, course: 14, seed: 41 });
  for (const s of [-1, 1]) moulding(img, cx + s * (w - 5), ys - 7, [[8, 2, 'f'], [7, 2, 'h'], [9, 3, 'r']], S, 4);
  for (const s of [-1, 1]) { const a = [cx + s * 20, 206], b = [cx - s * 30, 58];
    for (let k = 0; k <= 160; k++) { const t = k / 160, x = Math.round(a[0] + (b[0] - a[0]) * t), y = Math.round(a[1] + (b[1] - a[1]) * t); img.px(x - 1, y, W[1]); img.px(x, y, W[s > 0 ? 3 : 2]); img.px(x + 1, y, W[s > 0 ? 4 : 3]); }
    for (let j = 0; j < 16; j++) { const hw = j < 10 ? 1 + Math.floor(j / 3) : 4 - Math.floor((j - 10) * 0.7); for (let i = -hw; i <= hw; i++) img.px(b[0] + i - Math.round(s * j * 0.2) + s * 3, b[1] - 15 + j, ix(I, i > 0 ? 5 : i === 0 ? 4 : 2)); }
    banner(img, { cx: b[0] + s * 9, top: b[1] + 6, w: 14, len: 40, livery: 'war', tail: 'swallow', rod: false, rag: 5, seed: s + 7, size: 7, folds: 1.5, fringe: false }); }
  const sm = shield(img, cx + 0.5, ys + 12, { w: 51, h: 66, crown: true, size: 31 });
  shade(img, (x, y) => !sm.a(x, y) && sm.a(x + 6, y - 4), 1, [cx - 40, ys + 6, cx + 34, ys + 90]);
  bar(img, [cx - 1, ys - 2], [cx - 1, ys + 12], I, 2, 2); img.rect(cx - 3, ys - 4, 6, 3, I[3]); img.rect(cx - 3, ys - 4, 6, 1, I[5]);
  stain(img, [[cx + 42, ys + 12, 36, 3], [cx - 48, ys + 34, 24, 2], [cx - 6, 226, 22, 3]], { seed: 6 });
  finish(img, { name: 'phobos_gate bayB', ink: S[0] });
}

// ================================================================ the pier: coursed stone, his V cut at a man's height
function pier(img) {
  const cx = 32, base = 288;
  moulding(img, cx, 0, [[27, 3, 'f'], [25, 3, 'r'], [22, 2, 'h'], [23, 9, 'f'], [21, 3, 'c'], [20, 2, 'r']], S, 4);
  ashlar(img, cx - 19, 22, 38, base - 22 - 22, S, { b: 3, course: 14, min: 13, max: 24, seed: 9, damp: 0.34, chips: 0.2 });
  for (let y = 22; y < base - 22; y++) { img.px(cx + 18, y, S[5]); img.px(cx + 17, y, S[4]); img.px(cx - 19, y, S[1]); img.px(cx - 18, y, S[2]); }
  moulding(img, cx, 150, [[21, 2, 'f'], [22, 3, 'r'], [21, 2, 'h']], S, 4);
  block(img, cx - 13, 86, 26, 34, S, 4, { chips: 0.08, seed: 3 });
  for (let j = 2; j < 32; j++) for (let i = -11; i < 11; i++) img.px(cx + i, 86 + j, ix(S, j === 2 || i === -11 ? 1 : j === 31 || i === 10 ? 5 : 2));
  relief(img, cx + 0.5, 91, 23, S, 3, { raised: true });
  // an iron ring let into the stone, a length of the city's chain hanging from it
  img.rect(cx - 4, 176, 8, 3, I[2]); img.rect(cx - 4, 176, 8, 1, I[5]); hang(img, cx, 179, 236, I);
  moulding(img, cx, base - 22, [[21, 2, 'h'], [23, 4, 'r'], [22, 2, 'h'], [25, 4, 'r'], [27, 10, 'f']], S, 4);
  stain(img, [[cx - 8, 26, 40, 3], [cx + 6, 158, 30, 2]], { seed: 12 });
  finish(img, { name: 'phobos_gate pier', ink: S[0] });
}

// ================================================================ the hangings: his banner, and the war banner
function standA(img) { banner(img, { cx: 48, top: 8, w: 62, len: 184, livery: 'red', tail: 'point', crown: true, seed: 5 }); finish(img, { name: 'phobos_gate stdA', ink: CP[0], foot: true }); }
function standB(img) { banner(img, { cx: 48, top: 8, w: 58, len: 178, livery: 'war', tail: 'swallow', crown: true, rag: 14, seed: 11, lean: -0.18 }); finish(img, { name: 'phobos_gate stdB', ink: I[0], foot: true }); }

export default function panel({ N }) {
  cell(N, 'shrine', shrine); cell(N, 'bayA', knight); cell(N, 'bayB', arms); cell(N, 'pier', pier); cell(N, 'stdA', standA); cell(N, 'stdB', standB);
}
panel.atelier = true;

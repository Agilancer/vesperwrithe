// Barbican scenery F (ceil 61..70): things hung from the vault: lanterns, lamp, chain and hook, hoist block, banners, pennants, grid-in-its-slot, corbels, joist.
//  hanging_lantern 20x72 | hood_lamp 30x62 | chain_hook_ceil 14x64 | hoist_block 30x80 | banner_red 32x86 | banner_slate 32x86 | pennant_string 70x30 | slot_grid 44x46 | murder_corbels 40x26 | joist_hooks 58x34
import { mk, item, ash, box, cylV, cylH, bar, rod, lantern, cloth, chainDown, H, idx, cylTone, E, ST, DP, I, WD, BK, EA, WX, GO, CP, SK, FL } from './_scenery_kit.mjs';

const ring = (img, cx, cy, r, c1 = 5, c2 = 3) => { for (let a = 0; a < 40; a++) { const t = a / 40 * Math.PI * 2; img.px(Math.round(cx + Math.cos(t) * r), Math.round(cy + Math.sin(t) * r), I[Math.cos(t) - Math.sin(t) > 0.5 ? c1 : c2]); } };

const hangingLantern = () => mk(20, 72, (img) => { ring(img, 10, 3, 3); chainDown(img, 10, 6, 50); box(img, 6, 50, 8, 2, I, 3); const f = lantern(img, 10, 52, 10, 18); return [f]; });

const hoodLamp = () => mk(30, 62, (img) => { ring(img, 15, 3, 3); chainDown(img, 15, 6, 34);
  for (let j = 0; j < 9; j++) { const hw = 2 + Math.round(j * 1.5); for (let i = -hw; i <= hw; i++) img.px(15 + i, 34 + j, I[Math.max(1, Math.min(5, 3 + (i > hw * 0.4 ? 2 : i < -hw * 0.5 ? -1 : 0) + (j === 0 ? 1 : 0)))]); }
  for (let i = -8; i <= 8; i++) img.px(15 + i, 43, I[i > 0 ? 4 : 2]);
  for (const x of [8, 22]) for (let j = 44; j < 56; j++) img.px(x, j, I[x > 15 ? 4 : 2]);
  for (let j = 44; j < 56; j++) for (let i = 9; i < 22; i++) { const d = Math.abs(i - 15) * 0.7 + Math.abs(j - 50) * 0.4; img.px(i, j, GO[d < 1.5 ? 4 : d < 3 ? 3 : d < 4.5 ? 2 : 1]); }
  for (let i = 7; i < 24; i++) { img.px(i, 56, I[i > 15 ? 4 : 2]); img.px(i, 57, I[1]); } for (const x of [11, 15, 19]) { img.px(x, 57, I[3]); } return [[15, 50]]; });

const chainHookCeil = () => mk(14, 64, (img) => { box(img, 2, 0, 10, 4, I, 3, { hi: 1 }); chainDown(img, 7, 4, 44);
  for (let j = 44; j < 50; j++) { img.px(6, j, I[4]); img.px(7, j, I[2]); }
  for (let a = 0; a < 24; a++) { const t = Math.PI * (-0.3 + 1.5 * a / 23); img.px(Math.round(7 + Math.cos(t) * 5), Math.round(55 + Math.sin(t) * 5), I[a > 8 && a < 16 ? 5 : 3]); } img.px(11, 50, I[3]); img.px(11, 51, I[4]); img.px(8, 59, I[5]); });

const hoistBlock = () => mk(30, 80, (img) => { ring(img, 15, 3, 3); chainDown(img, 15, 6, 22);
  box(img, 7, 22, 16, 22, WD, 3, { hi: 1 }); for (let j = 24; j < 43; j++) img.px(11, j, WD[2]); // block shell
  for (let a = 0; a < 40; a++) { const t = a / 40 * Math.PI * 2; img.px(Math.round(15 + Math.cos(t) * 5), Math.round(33 + Math.sin(t) * 5), I[Math.cos(t) - Math.sin(t) > 0.4 ? 5 : 3]); } for (let y = 31; y < 36; y++) img.px(15, y, I[2]); img.px(15, 33, I[4]);
  for (const j of [23, 41]) for (let i = 7; i < 23; i++) img.px(i, j, I[i > 15 ? 4 : 2]);
  for (let j = 44; j < 62; j++) { img.px(11, j, BK[4 - (j % 3 === 2 ? 1 : 0)]); img.px(19, j, BK[4 - (j % 3 === 0 ? 1 : 0)]); } // two falls of rope
  box(img, 8, 62, 14, 4, I, 3, { hi: 1 }); for (let j = 66; j < 72; j++) { img.px(14, j, I[4]); img.px(15, j, I[2]); }
  for (let a = 0; a < 20; a++) { const t = Math.PI * (-0.3 + 1.5 * a / 19); img.px(Math.round(15 + Math.cos(t) * 4), Math.round(75 + Math.sin(t) * 4), I[a > 7 && a < 13 ? 5 : 3]); } });

function bannerHang(base, ramp, b) { return mk(32, 86, (img) => {
  for (const x of [5, 26]) { chainDown(img, x, 0, 10); }
  rod(img, 2, 10, 29, 10, WD, 3, 3); for (const x of [1, 29]) { img.px(x, 10, I[5]); img.px(x + 1, 10, I[4]); }
  cloth(img, 5, 13, 22, 70, ramp, b, { per: 6, tail: 10 });
  for (let i = 8; i < 24; i += 5) for (let j = 22; j < 50; j++) img.px(i, j, ramp[b - 2]); for (let k = 0; k < 4; k++) for (let i = 8; i < 24; i++) img.px(i, 24 + k * 8, ramp[b - 2]);
  for (let i = 5; i < 27; i++) img.px(i, 13, ramp[Math.min(5, b + 2)]); }); }
const bannerRed = () => bannerHang('r', CP, 2);
const bannerSlate = () => bannerHang('s', SK, 4);

const pennantString = () => mk(70, 30, (img) => {
  for (let x = 0; x < 70; x++) { const y = Math.round(3 + Math.sin(x / 69 * Math.PI) * 4); img.px(x, y, BK[4]); img.px(x, y + 1, BK[2]); }
  chainDown(img, 2, 0, 6); chainDown(img, 67, 0, 6);
  for (let k = 0; k < 6; k++) { const x0 = 6 + k * 10, y0 = Math.round(3 + Math.sin((x0 + 4) / 69 * Math.PI) * 4) + 2, R = k % 2 ? SK : CP, b = k % 2 ? 4 : 3;
    for (let j = 0; j < 17; j++) { const w = Math.max(1, Math.round(8 * (1 - j / 17))); for (let i = 0; i < w; i++) img.px(x0 + i, y0 + j, idx(R, b + (i === 0 ? -1 : i > w - 2 ? 1 : 0) + (j === 0 ? 1 : 0))); } } });

const slotGrid = () => mk(44, 46, (img) => {
  ash(img, 0, 0, 44, 10, { ch: 10, b: 3, seed: 9, bw: 12 }); for (let i = 0; i < 44; i++) { img.px(i, 9, ST[1]); } for (let i = 7; i < 37; i++) { img.px(i, 8, DP[0]); img.px(i, 9, DP[0]); } // the slot in the vault
  for (let x = 9; x < 36; x += 8) { for (let j = 8; j < 38; j++) { img.px(x, j, I[3]); img.px(x + 1, j, I[4]); img.px(x + 2, j, I[2]); } img.px(x, 38, I[4]); img.px(x + 1, 40, I[3]); for (let j = 38; j < 42; j++) img.px(x + 1, j, I[j > 40 ? 3 : 4]); }
  for (const y of [14, 28]) for (let x = 8; x < 38; x++) { img.px(x, y, I[x > 24 ? 5 : 4]); img.px(x, y + 1, I[3]); img.px(x, y + 2, I[1]); }
  for (let x = 7; x < 39; x++) { img.px(x, 36, I[5]); img.px(x, 37, I[3]); } });

const murderCorbels = () => mk(40, 26, (img) => {
  ash(img, 0, 0, 40, 8, { ch: 8, b: 3, seed: 3, bw: 12 });
  for (const x of [2, 28]) for (let j = 0; j < 18; j++) { const ins = Math.round(Math.pow(j / 18, 2) * 3); for (let i = ins; i < 10 - 0; i++) img.px(x + i, 8 + j, idx(ST, 3 + (j < 2 ? 2 : 0) + (i > 7 ? 1 : 0) - (i < ins + 1 ? 1 : 0) - (j > 15 ? 1 : 0))); }
  for (let j = 8; j < 22; j++) for (let i = 13; i < 27; i++) img.px(i, j, j < 10 ? DP[0] : DP[1]); for (let j = 8; j < 24; j++) img.px(12, j, ST[1]); });

const joistHooks = () => mk(58, 34, (img) => {
  box(img, 0, 0, 58, 10, WD, 3, { hi: 1 }); for (let x = 3; x < 56; x += 11) { img.px(x, 4, WD[1]); img.px(x + 1, 4, WD[1]); img.px(x, 5, WD[1]); } for (const x of [6, 50]) { bar(img, x, 0, 3, 14, 3); }
  for (const x of [16, 38]) { box(img, x, 10, 4, 4, I, 3); for (let j = 14; j < 22; j++) { img.px(x + 1, j, I[4]); img.px(x + 2, j, I[2]); }
    for (let a = 0; a < 20; a++) { const t = Math.PI * (-0.35 + 1.5 * a / 19); img.px(Math.round(x + 2 + Math.cos(t) * 5), Math.round(27 + Math.sin(t) * 5), I[a > 6 && a < 13 ? 5 : 3]); } }
  for (let k = 0; k < 10; k++) img.px(24 + k, 11 + Math.round(Math.sin(k / 9 * Math.PI) * 5), BK[3]); });

export const ITEMS = [
  item('hanging_lantern', 'Horn lantern on a long chain from a vault ring', 'ceil', hangingLantern),
  item('hood_lamp', 'Hooded iron lamp on a chain: a conical reflector hood over a lit glass cage', 'ceil', hoodLamp),
  item('chain_hook_ceil', 'A hanging chain from a bolted plate ending in a big iron hook', 'ceil', chainHookCeil),
  item('hoist_block', 'Block-and-tackle hung from a vault ring by a chain: oak block shell with an iron sheave, two falls of rope and a hook', 'ceil', hoistBlock),
  item('banner_red', 'Red banner hung on two chains from a crossbar, a dark grid device, swallow tail', 'ceil', bannerRed),
  item('banner_slate', 'Blue-grey banner hung on two chains from a crossbar with a darker grid device', 'ceil', bannerSlate),
  item('pennant_string', 'String of red and blue-grey pennants on a sagging cord from two chains', 'ceil', pennantString),
  item('slot_grid', 'The foot of a raised portcullis showing out of its slot in the vault: bars, two cross-bars and a shod foot rail', 'ceil', slotGrid),
  item('murder_corbels', 'Pair of stone corbels under a vault course with the dark murder-hole slot between them', 'ceil', murderCorbels),
  item('joist_hooks', 'Oak joist stub pinned to the vault by iron straps with two iron hooks and a slack rope', 'ceil', joistHooks),
];

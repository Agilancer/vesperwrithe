// Barbican large C: the sally-port, the wall-walk stair gate, the pennant yard, the gate-warden's lodge porch.
//  sally_port 110x126 (flames) | stair_gate 170x134 | pennant_yard 130x224 | warden_porch 176x130 (flames)
import { Img, mk, ash, box, cylV, cylH, bar, boards, planksH, rod, soot, rust, lantern, torchHead, coals, idx, H, ST, DP, I, WD, BK, EA, WX, GO, CP, SK, wallFace, mouth, jambs, grid, bigChain, tarRoof, slab, flags } from './_large_kit.mjs';

export function sallyPort() { const fl = []; const img = mk(110, 126, (img) => {
  wallFace(img, 0, 0, 110, 126, { seed: 51, ch: 10, bw: 18, soot: [60], sootLen: 8 });
  const inside = (x, y) => (y >= 76 ? x >= 33 && x < 77 : Math.hypot(x + 0.5 - 55, y + 0.5 - 76) < 22);
  for (let y = 40; y < 126; y++) for (let x = 20; x < 90; x++) { if (inside(x, y)) { const i = x - 33; img.px(x, y, i < 2 ? DP[3] : i < 4 ? DP[2] : x >= 74 ? DP[0] : DP[1]); continue; }
    const d = Math.hypot(x + 0.5 - 55, y + 0.5 - 76); if (y < 76 && d < 31) { const ang = Math.atan2(76 - y, x + 0.5 - 55), seg = Math.floor(ang / (Math.PI / 9)); const joint = Math.abs(ang / (Math.PI / 9) - Math.round(ang / (Math.PI / 9))) < 0.07; img.px(x, y, idx(ST, joint ? 1 : 4 + (ang > 0.6 && ang < 1.5 ? 1 : 0) + ((seg % 2) ? 0 : -1) + (d > 29.5 ? 0 : 0))); } }
  for (let j = 76; j < 126; j++) for (let i = 0; i < 8; i++) { img.px(25 + i, j, idx(ST, 4 + (i === 0 ? 1 : 0) - (((j - 76) % 12) < 1 ? 3 : 0))); img.px(77 + i, j, idx(ST, 3 + (i === 7 ? -1 : 0) - (((j - 70) % 12) < 1 ? 2 : 0))); }
  box(img, 50, 40, 10, 14, ST, 5, { hi: 1 });
  // the iron gate: bars every 7 px, two cross-bands, a lock plate
  for (let x = 36; x < 76; x += 8) for (let y = 40; y < 126; y++) if (inside(x + 1, y)) { img.px(x, y, I[2]); img.px(x + 1, y, I[3]); img.px(x + 2, y, I[4]); }
  for (const y of [86, 106]) for (let x = 33; x < 77; x++) { img.px(x, y, I[5]); img.px(x, y + 1, I[4]); img.px(x, y + 2, I[3]); img.px(x, y + 3, I[1]); }
  box(img, 51, 92, 8, 12, I, 3, { hi: 1 }); img.px(54, 96, DP[0]); img.px(54, 97, DP[0]); img.px(54, 98, DP[0]); rust(img, 40, 90, 14); rust(img, 66, 98, 12);
  slab(img, 24, 122, 62, 4, 3);
  box(img, 94, 24, 6, 34, I, 3, { hi: 1 }); rod(img, 94, 30, 84, 30, I, 3, 2); rod(img, 94, 44, 86, 31, I, 2, 2); for (let j = 30; j < 33; j++) img.px(83, j, I[3]); const f = lantern(img, 83, 33, 9, 15); fl.push(f);
  }); return { img, flames: fl }; }

export function stairGate() { const img = mk(170, 134, (img) => {
  wallFace(img, 0, 0, 170, 134, { seed: 61, ch: 10, bw: 20, soot: [48, 118], sootLen: 14 });
  const slit = (x, y) => { ash(img, x - 8, y, 22, 44, { ch: 8, b: 4, seed: x, bw: 8 }); for (let i = x - 8; i < x + 14; i++) { img.px(i, y, ST[5]); img.px(i, y + 1, ST[4]); } for (let j = y + 6; j < y + 40; j++) for (let i = x; i < x + 6; i++) img.px(i, j, i === x || j === y + 6 ? DP[0] : DP[1]); };
  slit(42, 18); for (let j = 44; j < 54; j++) img.px(46, j, GO[2]); slit(8, 22);
  // two steps up to a landing 16 px over the flags, an iron rail on the landing's front
  box(img, 36, 126, 15, 8, ST, 3, { hi: 2 }); box(img, 51, 118, 119, 16, ST, 3, { hi: 2 }); for (let i = 58; i < 168; i += 17) { img.px(i, 126, ST[1]); img.px(i, 127, ST[1]); }
  mouth(img, 112, 46, 44, 72); jambs(img, 112, 46, 44, 72, 8, 12, 17); for (let j = 70; j < 112; j++) { img.px(115, j, GO[1]); img.px(116, j, j > 80 && j < 104 ? GO[2] : GO[1]); }
  for (const x of [58, 70, 82, 94, 104]) { box(img, x, 86, 4, 32, I, 3, { hi: 1 }); img.px(x + 1, 86, I[5]); }
  for (let i = 56; i < 110; i++) { img.px(i, 85, I[5]); img.px(i, 86, I[4]); img.px(i, 87, I[3]); img.px(i, 88, I[1]); } for (let i = 58; i < 108; i++) { img.px(i, 102, I[4]); img.px(i, 103, I[2]); }
  rod(img, 36, 124, 54, 94, I, 3, 3); rod(img, 40, 124, 40, 108, I, 3, 3); // a stair rail up from the foot
  flags(img, 0, 129, 36, 5);
  }); return img; }

function streamer(img, x, y, L, h, R, b) { for (let i = 0; i < L; i++) { const hh = Math.max(3, Math.round(h * (1 - (i / L) * 0.75))), oy = Math.round(Math.sin(i / 5) * 1.6), fold = i % 8; for (let j = 0; j < hh; j++) img.px(x + i, y + oy + j, idx(R, b + (fold < 3 ? 1 : fold < 6 ? 0 : -1) + (j === 0 ? 1 : 0) - (j === hh - 1 ? 1 : 0))); } }
export function pennantYard() { const img = mk(130, 224, (img) => {
  ash(img, 4, 208, 122, 16, { ch: 16, b: 3, seed: 5, bw: 30 }); for (let i = 4; i < 126; i++) { img.px(i, 208, ST[5]); img.px(i, 209, ST[4]); } box(img, 10, 200, 110, 8, ST, 4, { hi: 2 }); for (let i = 20; i < 118; i += 28) img.px(i, 204, ST[2]);
  for (const [x, top, L, R, b] of [[32, 4, 46, CP, 3], [66, 48, 40, SK, 4], [102, 92, 34, CP, 2]]) {
    cylV(img, x, top + 8, 4, 192 - top, WD, 3, { grain: true, seed: x }); for (let j = 0; j < 8; j++) { img.px(x + 1, top + j, I[j === 0 ? 5 : 4]); img.px(x + 2, top + j, I[3]); } img.px(x + 1, top - 1, I[5]); box(img, x - 1, top + 8, 6, 3, I, 4, { hi: 1 });
    box(img, x - 2, 192, 8, 8, I, 3, { hi: 1 }); streamer(img, x + 4, top + 12, L, 13, R, b); rod(img, x + 4, top + 12, x + 4, top + 12, I, 4, 1); for (const y of [top + 14, top + 22]) { img.px(x + 4, y, I[4]); }
    box(img, x + 4, 168, 6, 3, I, 3); for (let j = top + 24; j < 168; j++) img.px(x + 5 + ((j - top) % 12 < 6 ? 1 : 0), j, BK[j % 3 === 0 ? 2 : 3]); }
  }); return img; }

export function wardenPorch() { const fl = []; const img = mk(176, 130, (img) => {
  tarRoof(img, 4, 12, 166, 22); for (let i = 4; i < 170; i++) img.px(i, 33, BK[1]);
  wallFace(img, 10, 34, 156, 96, { seed: 71, ch: 10, bw: 18, cap: false, soot: [28, 148], sootLen: 12 });
  mouth(img, 66, 58, 44, 72); jambs(img, 66, 58, 44, 72, 8, 12, 19); for (let j = 80, k = 0; j < 124; j++) { img.px(69, j, GO[1]); img.px(70, j, j > 90 && j < 116 ? GO[2] : GO[1]); }
  // the porch: two oak posts, a beam with its underside at 88, a short tarred lean-to roof
  box(img, 44, 42, 8, 88, WD, 3, { hi: 1 }); box(img, 124, 42, 8, 88, WD, 3, { hi: 1 }); box(img, 36, 32, 104, 10, WD, 4, { hi: 2 }); tarRoof(img, 34, 22, 108, 10);
  for (const x of [48, 128]) { rod(img, x, 62, x + (x < 88 ? 10 : -10), 44, WD, 2, 3); } for (let x = 40; x < 138; x += 14) { img.px(x, 36, WD[1]); img.px(x + 1, 36, WD[1]); }
  slab(img, 52, 124, 72, 6, 3); slab(img, 58, 118, 60, 6, 3);
  // a pole stand at the left of the door: three spears upright in a plank foot
  for (const [x, top] of [[18, 46], [26, 52], [34, 48]]) { cylV(img, x, top + 8, 2, 112 - top, WD, 3); for (let j = 0; j < 8; j++) { const hw = j < 2 ? 0 : j < 6 ? 1 : 0; for (let i = -hw; i <= hw; i++) img.px(x + i + 1, top + j, I[i > 0 ? 5 : 4]); } img.px(x + 1, top - 1, I[5]); }
  box(img, 14, 120, 26, 10, WD, 3, { hi: 1 }); bar(img, 14, 124, 26, 2, 3); box(img, 14, 88, 26, 4, WD, 3, { hi: 2 });
  box(img, 144, 38, 6, 28, I, 3, { hi: 1 }); rod(img, 150, 44, 160, 44, I, 3, 2); rod(img, 150, 58, 158, 45, I, 2, 2); for (let j = 44; j < 48; j++) img.px(160, j, I[3]); const f = lantern(img, 160, 46, 9, 15); fl.push(f);
  }); return { img, flames: fl }; }

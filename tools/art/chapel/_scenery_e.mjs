// Chapel scenery, part E: wall pieces: glass, niches, memorials, a veiled cross, a pitch torch.
import { Img, Shape, render, idx, hash, E, Z, M, BZ, G, W, I, Wd, CP, done, up, dn, bx, cy, cH, ba, mk, block, chainV, cord, rod, cloth, stamp, planks, postV, beamH, oak, head, hand, cup, taper, ST, HL, WX, lily, GLS, GLR, GLG, glass, glassSaint, lancet, veins, bellS, bellG, ringF, linen, GS, LF } from './_scenery_kit.mjs';
const GV = E.glassV;

function lancetBlue() {
  const img = new Img(22, 58); lancet(img, 4, 4, 14, 46, { seed: 3, pal: [GLS, GLS, GLG], field: true, ap: 16 }); glassSaint(img, 4, 4, 14, 46, GLR, 2);
  for (let y = 8; y < 46; y += 12) img.hline(5, 16, y, I[2]); return done(img);
}
function lancetRed() {
  const img = new Img(20, 54); lancet(img, 3, 3, 14, 44, { seed: 7, pal: [GLR, GLR, GLG], field: true, ap: 14 });
  stamp(img, ['....w....', '...wWw...', '.w.wWw.w.', 'wWwwWwwWw', '.wWWWWWw.', '..wWWWw..', '...wWw...', '....g....', '....g....', '....g....'], { w: M[6], W: M[7], g: GLS[4] }, 6, 12); stamp(img, ['.g.', 'ggg', '.g.'], { g: GLG[4] }, 8, 30);
  for (let y = 36; y < 44; y += 4) img.hline(5, 14, y, GLG[4]); return done(img);
}
function roundel() {
  const img = new Img(42, 42), cx = 21, cy2 = 21;
  for (let y = 0; y < 42; y++) for (let x = 0; x < 42; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy2, d = Math.hypot(dx, dy); if (d > 15) continue; const a = Math.atan2(dy, dx) + Math.PI, sec = Math.floor(a / (Math.PI / 4)), lit = dx - dy > 4;
    const ring = d < 5 ? 2 : d < 10 ? 1 : 0, R = [[GLS, GLR, GLS, GLG, GLS, GLR, GLS, GLG], [GLR, GLG, GLS, GLR, GLG, GLS, GLR, GLG], [GLG, GLS, GLG, GLS, GLG, GLS, GLG, GLS]][ring][sec];
    const edge = Math.abs(d - 5) < 0.7 || Math.abs(d - 10) < 0.7 || Math.abs(((a / (Math.PI / 4)) % 1) * d * Math.PI / 4) < 0.8 && d > 3; img.px(x, y, edge ? I[2] : idx(R, 3 + (lit ? 1 : 0) + (hash(x >> 1, y >> 1, 5) > 0.82 ? -1 : 0))); }
  ringF(img, cx, cy2, 20, M, 5, 5); ringF(img, cx, cy2, 15.5, M, 3, 1);
  for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + Math.PI / 8; img.px(cx + Math.round(Math.cos(a) * 17.5), cy2 + Math.round(Math.sin(a) * 17.5), M[7]); }
  stamp(img, ['.bb.', 'bBBb', 'bbbb'], { b: BZ[4], B: BZ[5] }, 19, 19); return done(img);
}
function aumbry() {
  const img = new Img(34, 38); block(img, 0, 0, 28, 38, M, 5); block(img, 3, 4, 22, 30, E.deep, 1);
  for (let y = 4; y < 34; y++) for (let x = 3; x < 25; x++) img.px(x, y, E.deep[(x > 21 ? 1 : 0) + (y < 8 ? 0 : 0)]);
  block(img, 3, 20, 22, 2, M, 4); block(img, 3, 4, 22, 2, M, 3);
  stamp(img, ['pPPp', '.pP.', '.pp.', 'pPPp'], { p: I[4], P: I[5] }, 6, 15); block(img, 14, 14, 9, 6, E.carpet, 3); img.hline(14, 22, 15, G[3]); img.vline(18, 14, 19, G[2]);
  stamp(img, ['.W.', 'WWW', '.W.'], { W: WX[2] }, 7, 28);
  block(img, 26, 4, 8, 30, Wd, 3); for (let y = 8; y < 32; y += 3) img.hline(27, 32, y, Wd[y % 6 ? 4 : 2]); img.px(32, 18, BZ[5]); block(img, 25, 8, 3, 2, I, 3); block(img, 25, 26, 3, 2, I, 3);
  veins(img, 0, 0, 28, 38, 3, 1); return done(img);
}
function piscina() {
  const img = new Img(34, 46); block(img, 0, 6, 34, 40, M, 5);
  for (let y = 5; y < 36; y++) for (let x = 5; x < 29; x++) { const hw = y < 14 ? 3 + (y - 5) * 1.1 : 12; if (Math.abs(x + 0.5 - 17) < hw) img.px(x, y, E.deep[x > 22 ? 1 : 0]); }
  for (const [cx, cy2] of [[17, 8], [11, 14], [23, 14]]) for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (i * i + j * j < 10 && i * i + j * j > 3) img.px(cx + i, cy2 + j, M[i - j > 2 ? 6 : 3]);
  block(img, 4, 36, 26, 4, M, 6); stamp(img, ['.mmmmmmmmmmmm.', 'mMMMMMMMMMMMMm', '.mmmmmmmmmmmm.'], { m: M[4], M: M[6] }, 10, 29); img.hline(11, 22, 29, E.glass[4]); img.px(17, 31, I[1]);
  block(img, 2, 0, 30, 6, M, 6); img.hline(2, 31, 0, M[7]); veins(img, 0, 6, 34, 40, 2, 2);
  return done(img);
}
function brassMemorial() {
  const img = new Img(34, 56); block(img, 0, 0, 34, 56, E.stone, 4); block(img, 3, 3, 28, 50, BZ, 3);
  for (let y = 4; y < 52; y++) for (let x = 4; x < 30; x++) if ((x * 2 + y) % 19 === 0) img.px(x, y, BZ[4]);
  for (const x of [6, 27]) for (const y of [6, 49]) { img.px(x, y, I[3]); img.px(x + 1, y, I[1]); }
  img.hline(6, 27, 5, BZ[1]); img.hline(6, 27, 51, BZ[1]); img.vline(5, 5, 51, BZ[1]); img.vline(28, 5, 51, BZ[1]);
  const L = BZ[1], cx = 17;                                                                  // the knight engraved: helm, gorget, breast, arms at prayer, belt, sword, hound
  for (let j = -4; j <= 4; j++) for (let i = -3; i <= 3; i++) if (i * i / 9 + j * j / 16 <= 1) { if (Math.abs(i * i / 9 + j * j / 16 - 1) < 0.35) img.px(cx + i, 10 + j, L); }
  img.hline(cx - 2, cx + 2, 10, L); img.vline(cx, 10, 12, L); img.px(cx + 2, 9, L); img.hline(cx - 3, cx + 3, 15, L);
  img.vline(cx - 5, 16, 29, L); img.vline(cx + 5, 16, 29, L); img.hline(cx - 5, cx + 5, 16, L); img.hline(cx - 5, cx + 5, 28, L); img.line(cx - 5, 18, cx - 2, 26, L); img.line(cx + 5, 18, cx + 2, 26, L); img.hline(cx - 1, cx + 1, 20, L); img.vline(cx, 17, 25, L);
  img.vline(cx - 4, 29, 44, L); img.vline(cx - 1, 29, 44, L); img.vline(cx + 1, 29, 44, L); img.vline(cx + 4, 29, 44, L); img.hline(cx - 5, cx - 1, 45, L); img.hline(cx + 1, cx + 5, 45, L); img.vline(cx + 8, 18, 40, L); img.hline(cx + 6, cx + 10, 20, L);
  for (let y = 40; y < 50; y++) for (let x = 7; x < 12; x++) if (hash(x, y, 2) > 0.55 && y > 44) img.px(x, y, L); img.hline(7, 11, 47, L);
  return done(img);
}
function hatchment() {
  const img = new Img(48, 48);
  for (let y = 0; y < 48; y++) for (let x = 0; x < 48; x++) { const d = Math.abs(x + 0.5 - 24) + Math.abs(y + 0.5 - 24); if (d > 24) continue; img.px(x, y, d > 22 ? BZ[x > 24 ? 5 : 3] : d > 20 ? I[1] : Z.black ? E.deep[x > 24 && y < 24 ? 2 : 1] : I[1]); }
  for (let y = 16; y < 34; y++) for (let x = 15; x < 34; x++) { const hw = y < 30 ? 9.5 : 9.5 - (y - 30) * 2.2; if (Math.abs(x + 0.5 - 24.5) <= hw) { const L = x < 24; img.px(x, y, L ? M[6 - (y > 24 ? 1 : 0)] : E.carpet[3 - (y > 26 ? 1 : 0)]); } }
  for (let x = 15; x < 34; x++) if (img.a(x, 16)) img.px(x, 16, G[3]); bellG(img, 20, 20, BZ, 3); stamp(img, ['.w.', 'wWw', '.w.', '.w.'], { w: M[6], W: M[7] }, 28, 20); stamp(img, ['.G.', 'GGG', '.G.'], { G: G[3] }, 28, 25);
  stamp(img, ['.hhhh.', 'hHHHHh', 'hHkkHh', 'hhhhhh'], { h: I[3], H: I[4], k: I[0] }, 21, 9); stamp(img, ['gg.gg', '.ggg.'], { g: M[4] }, 22, 6);
  for (const x of [10, 36]) { img.vline(x, 22, 26, E.deep[3]); } for (let j = 0; j < 5; j++) { img.px(12 - j, 12 + j, M[3 + (j & 1)]); img.px(35 + j, 12 + j, M[4]); }
  return done(img);
}
function veiledCross() {
  const img = new Img(40, 62), sh = new Shape(40, 62);
  sh.rect(16, 2, 8, 58, 1); sh.rect(2, 12, 36, 8, 1);
  render(img, sh, { 1: bx(GV, 2) });
  for (let y = 2; y < 60; y++) for (let x = 2; x < 38; x++) if (img.a(x, y)) { const f = Math.sin(x * 1.3 + y * 0.18); img.px(x, y, idx(GV, 2 + (f > 0.5 ? 1 : f < -0.55 ? -1 : 0) + (x > 30 || (x > 20 && y > 22) ? 0 : 0))); }
  for (const x of [3, 5, 34, 36]) for (let y = 20; y < 27 + (x % 3); y++) img.px(x, y, GV[x > 20 ? 3 : 2]);
  for (let y = 56; y < 60; y++) img.hline(15, 24, y, GV[2]); cord(img, 14, 15, 25, 15, G, 2, 0); img.px(24, 16, G[3]); img.px(24, 17, G[2]);
  for (let x = 2; x < 38; x++) if (img.a(x, 12)) img.px(x, 12, GV[5]); for (let y = 2; y < 12; y++) if (img.a(23, y)) img.px(23, y, GV[4]);
  return done(img);
}
function pitchTorch() {
  const img = new Img(22, 54), sh = new Shape(22, 54), fl = [];
  sh.rect(0, 20, 5, 30, 1); sh.rect(5, 38, 8, 3, 2); sh.rect(11, 34, 3, 10, 2); sh.rect(8, 30, 9, 3, 3); sh.rect(9, 14, 4, 40, 4);
  render(img, sh, { 1: bx(I, 3), 2: bx(I, 4), 3: bx(I, 3), 4: cy(Wd, 3) });
  for (let j = 0; j < 14; j++) for (let i = 0; i < 8 - (j < 3 ? 2 : 0); i++) { const x = 6 + i + (j < 3 ? 1 : 0), band = (j % 4 === 0), g = hash(i, j, 3);
    img.px(x, 14 + j, idx(E.earth, 2 + (i > 5 ? 1 : i < 2 ? -1 : 0) + (band ? 1 : 0) + (g > 0.86 ? 1 : 0))); }
  for (const y of [17, 21, 25]) img.hline(6, 13, y, I[3]); img.px(11, 20, E.bronze[5]); img.px(10, 24, E.bronze[5]);
  for (const y of [6, 26, 44]) { img.px(1, y, I[5]); img.px(2, y + 1, I[1]); }
  fl.push([10, 10]); return { img: done(img), flames: fl };
}
function saintNiche() {
  const img = new Img(34, 72), sh = new Shape(34, 72), R = M;
  block(img, 0, 6, 34, 66, R, 5);
  for (let y = 4; y < 62; y++) for (let x = 4; x < 30; x++) { const hw = y < 20 ? 2 + (y - 4) * 0.85 : 13; if (Math.abs(x + 0.5 - 17) < hw) img.px(x, y, E.deep[x > 20 ? 1 : 0]); }
  block(img, 4, 62, 26, 4, R, 6); block(img, 8, 66, 18, 4, R, 4);
  sh.poly([[12, 24], [22, 24], [25, 46], [27, 62], [8, 62], [10, 46]], 1); sh.poly([[22, 30], [28, 36], [25, 42], [21, 36]], 2);
  render(img, sh, { 1: cy(R, 5), 2: cH(R, 5) });
  for (let y = 24; y < 62; y++) for (let x = 8; x < 28; x++) if (sh.get(x, y) === 1 && (x + (y >> 3)) % 4 === 0) img.px(x, y, R[3]);
  head(img, 12, 13, R, 6, { hair: -1 }); for (let i = 0; i < 9; i++) { img.px(13 + i, 12 - (i < 4 ? i : 8 - i) * 1, R[i > 4 ? 7 : 5]); } for (let y = 6; y < 12; y++) for (let x = 14; x < 21; x++) if (Math.abs(x - 17.5) < 1 + (y - 6) * 0.6) img.px(x, y, R[5 + (x > 17 ? 1 : 0)]);
  rod(img, 9, 22, 9, 62, E.bronze, 3, 2); stamp(img, ['.bb.', 'b..b', 'b...'], { b: BZ[4] }, 7, 19); hand(img, 8, 37, R, 5, true);
  veins(img, 0, 6, 34, 66, 4, 2); block(img, 2, 0, 30, 6, R, 7); img.hline(2, 31, 0, M[7]);
  return done(img);
}

export const ITEMS = [
  { k: 'lancet_saint_blue', title: 'Lancet of blue glass with a saint in red', at: 'wall', paint: lancetBlue },
  { k: 'lancet_lily_red', title: 'Lancet of red glass with a white lily', at: 'wall', paint: lancetRed },
  { k: 'rose_roundel', title: 'Eight-petal glass roundel in a stone ring', at: 'wall', paint: roundel },
  { k: 'aumbry', title: 'Wall aumbry with a chalice and an oak door ajar', at: 'wall', paint: aumbry },
  { k: 'piscina', title: 'Piscina: trefoil niche with a drain basin', at: 'wall', paint: piscina },
  { k: 'brass_memorial', title: 'Engraved brass of a kneeling-armed knight on a slab', at: 'wall', paint: brassMemorial },
  { k: 'hatchment', title: 'Funeral hatchment: a black lozenge with arms and a bell', at: 'wall', paint: hatchment },
  { k: 'veiled_cross', title: 'Cross veiled in violet for Lent', at: 'wall', paint: veiledCross },
  { k: 'pitch_torch', title: 'Pitch torch in an iron bracket', at: 'wall', paint: pitchTorch },
  { k: 'saint_niche', title: 'Niche with a mitred bishop saint on a corbel', at: 'wall', paint: saintNiche },
];

// Aqueduct parallax, part E: silhouettes (alpha strips painted in the darkest ramps, rim-lit upper right).
import { spr } from '../armoury/_parallax_kit.mjs';
import { clone, lineT, ringT, rim, Tx, at, lit, hash, W, E, St, Ic, Lf, Gr, Bk, Ir, Wd, Fl, Wx, vn, archHole, thread } from './_parallax_kit.mjs';

const _St = St;
const Dk = [_St[2], _St[3], _St[3], _St[4], _St[4], _St[5]];
const fillR = (T, x0, y0, x1, y1, R, b) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(R, b)); };
// a rough stone block: ragged top edge given by hash
const stumpTop = (x, k) => Math.round(hash(Math.floor(x / 4), k, 3) * 6);

// S1: a bare arcade: round arches on piers under a straight parapet, sky showing through
export function silArchRow() {
  const T = new Tx(208), yb = 108;
  fillR(T, 0, 8, W, 34, Dk, 1.6); for (let x = 0; x < W; x += 16) T.px(x, 20, at(Dk, 0.4));
  for (let x = 0; x < W; x++) if ((x >> 3) % 2 === 0) { T.px(x, 6, at(Dk, 1.8)); T.px(x, 7, at(Dk, 1.8)); }
  fillR(T, 0, 34, W, 44, Dk, 2); fillR(T, 0, 44, W, 50, Dk, 1.2);
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; archHole(T, cx, yb, 46, 208, () => 0, { t: 14, b: 1.6, n: 11, R: Dk, key: true, rise: 52 }); }
  fillR(T, 0, 50, W, 56, Dk, 1.6); for (let k = 0; k < 4; k++) archHole(T, 64 + k * 128, yb, 46, 208, () => 0, { t: 14, b: 1.6, n: 11, R: Dk, key: true, rise: 52 });
  rim(T, 1); return T; }

// S2: pier stumps: the ruin of an arcade, broken at different heights, a springer or two, tumbled blocks at the feet
export function silPierStumps() {
  const T = new Tx(176), hs = [130, 60, 96, 36, 112, 74, 44, 100];
  for (let k = 0; k < 8; k++) { const cx = 32 + k * 64, h = hs[k], w = 22 + (k % 3) * 4, x0 = cx - w / 2;
    for (let x = x0; x < x0 + w; x++) { const top = 176 - h + stumpTop(x, k); for (let y = top; y < 176; y++) T.px(x, y, at(Dk, 1.4 + ((y - top) % 10 === 9 ? -0.8 : 0) + (x > x0 + w - 5 ? 0.5 : 0))); }
    if (h > 90) for (let i = 0; i < 12; i++) for (let j = 0; j < 12 - i; j++) T.px(x0 + w + i, 176 - h - 2 + j + i * 0 + 6, at(Dk, 1.4)); // a springer stub reaching out
    for (let b = 0; b < 3; b++) { const bx = cx + (b - 1) * 14 + Math.round(hash(k, b, 4) * 8) - 4, bs = 6 + Math.floor(hash(k, b, 5) * 6); fillR(T, bx, 176 - bs, bx + bs + 3, 176, Dk, 1.2); } }
  rim(T, 1); return T; }

// S3: reed beds: tall blades curving over, cattails on some stems, a dense mat low down
export function silReedBeds() {
  const T = new Tx(192);
  for (let x = 0; x < W; x += 2) { const n = vn(x, 6, 30, 5); if (n < 0.3) continue; const h = Math.round(40 + n * 110 + hash(x, 3, 2) * 18), lean = (hash(x, 8, 2) - 0.5) * 26;
    for (let j = 0; j < h; j++) { const t = j / h, xx = Math.round(x + lean * t * t); T.px(xx, 191 - j, at(Lf, 0.4 + t * 0.8)); if (t < 0.5) T.px(xx + 1, 191 - j, at(Lf, 1)); }
    if (hash(x, 9, 4) > 0.8) { const xx = Math.round(x + lean * 0.9); for (let j = 0; j < 12; j++) { T.px(xx, 191 - h + 6 + j, at(Dk, 0.6)); T.px(xx + 1, 191 - h + 6 + j, at(Dk, 1.4)); if (j > 1 && j < 10) T.px(xx - 1, 191 - h + 6 + j, at(Dk, 0.4)); } } }
  fillR(T, 0, 180, W, 192, Lf, 0.6); rim(T, 1); return T; }

// S4: hanging roots: ropes of root from the roof, forking, with rootlets and the odd clod of earth at the top
export function silHangRoots() {
  const T = new Tx(192);
  for (let x = 0; x < W; x++) if (vn(x, 3, 14, 6) > 0.4) fillR(T, x, 0, x + 1, 5 + Math.round(vn(x, 4, 8, 3) * 8), Dk, 1.2);
  for (let k = 0; k < 14; k++) { const x0 = Math.round(hash(k, 1, 5) * W), L = 60 + Math.floor(hash(k, 2, 5) * 120), th = 5 - (k % 3 === 0 ? 1 : 0), ph = hash(k, 3, 5) * 6;
    for (let j = 0; j < L; j++) { const t = j / L, x = Math.round(x0 + Math.sin(j * 0.09 + ph) * (3 + t * 7)), w = Math.max(1, Math.round(th * (1 - t * 0.85))); for (let i = 0; i < w; i++) T.px(x + i, 4 + j, at(Dk, 1.2 + (i === w - 1 ? 0.9 : 0) + (j % 14 < 2 ? -0.5 : 0)));
      if (j > 12 && j % 26 === 0 && L - j > 24) { const dir = hash(k, j, 6) > 0.5 ? 1 : -1; for (let q = 0; q < 24; q++) T.px(x + dir * Math.round(q * 0.5), 4 + j + q + (q > 10 ? 4 : 0) , at(Dk, 0.8 + (dir > 0 ? 0.6 : 0))); } } }
  rim(T, 1); return T; }

// S5: gate beams and windlass: two posts, a cap beam, a drum with crank, a gate half-raised on its chain, a ladder of rack teeth
export function silGateWindlass() {
  const T = new Tx(208);
  for (let k = 0; k < 2; k++) { const cx = 128 + k * 256;
    fillR(T, cx - 52, 60, cx - 40, 208, Dk, 1.4); fillR(T, cx + 40, 60, cx + 52, 208, Dk, 1.8); fillR(T, cx - 60, 50, cx + 60, 62, Dk, 1.8);
    for (let y = 62; y < 208; y += 4) { T.px(cx - 38, y, at(Dk, 2.2)); T.px(cx + 38, y, at(Dk, 2.2)); } fillR(T, cx - 40, 62, cx - 37, 208, Dk, 1.6); fillR(T, cx + 37, 62, cx + 40, 208, Dk, 1.6);
    // windlass on a shelf above: drum, crank handle, spoked wheel
    fillR(T, cx - 56, 30, cx + 56, 42, Dk, 2.2); fillR(T, cx - 24, 14, cx + 24, 30, Dk, 1.8); lineT(T, cx + 24, 22, cx + 44, 12, 3, Dk, 2); ringT(T, cx + 44, 12, 0, 5, Dk, 2); for (let i = 0; i < 6; i++) { const a = i * 1.047; lineT(T, cx + 44, 12, cx + 44 + Math.cos(a) * 11, 12 + Math.sin(a) * 11, 2, Dk, 1.6); }
    for (let y = 30; y < 150; y++) if (y % 3 < 2) T.px(cx, y, at(Dk, 2.4));              // chain
    fillR(T, cx - 36, 150, cx + 36, 190, Dk, 1.8); for (let y = 150; y < 190; y += 8) fillR(T, cx - 36, y, cx + 36, y + 1, Dk, 0.8);   // the raised gate, planked
    for (let y = 60; y < 200; y += 4) { T.px(cx - 44, y, at(Dk, 2.6)); T.px(cx + 44, y, at(Dk, 2.6)); } }
  rim(T, 1); return T; }

// S6: a bridge span: the aqueduct's own arches, two storeys, carrying the channel; piers run to the ground
export function silBridgeSpan() {
  const T = new Tx(240);
  fillR(T, 0, 24, W, 40, Dk, 1.8); fillR(T, 0, 20, W, 24, Dk, 2.6); for (let x = 0; x < W; x += 14) fillR(T, x, 14, x + 2, 20, Dk, 2); fillR(T, 0, 14, W, 15, Dk, 2.4);
  for (let k = 0; k < 8; k++) archHole(T, 32 + k * 64, 76, 20, 104, () => 0, { t: 5, b: 1.6, n: 7, R: Dk });
  fillR(T, 0, 40, W, 44, Dk, 1.2); fillR(T, 0, 104, W, 114, Dk, 2);
  for (let k = 0; k < 4; k++) archHole(T, 64 + k * 128, 170, 46, 240, () => 0, { t: 12, b: 1.6, n: 11, R: Dk, key: true, rise: 54 });
  fillR(T, 0, 114, W, 120, Dk, 1.4); for (let k = 0; k < 4; k++) archHole(T, 64 + k * 128, 170, 46, 240, () => 0, { t: 12, b: 1.6, n: 11, R: Dk, key: true, rise: 54 });
  rim(T, 1); return T; }

// S7: a row of standpipes: tall iron pipes with flanges, a gooseneck spout, a handwheel valve, tied together by a header
export function silStandpipes() {
  const T = new Tx(176);
  for (let k = 0; k < 8; k++) { const cx = 32 + k * 64, h = 100 + (k % 3) * 22, top = 170 - h;
    fillR(T, cx - 5, top, cx + 5, 170, Dk, 1.6); fillR(T, cx + 2, top, cx + 5, 170, Dk, 2.4);
    for (const y of [top + 6, top + h * 0.5, 160]) fillR(T, cx - 8, Math.round(y), cx + 8, Math.round(y) + 4, Dk, 2);
    // goose-neck: up, over and down, the spout pointing right
    for (let j = 0; j < 16; j++) { const a = j / 15 * Math.PI, x = Math.round(cx + Math.sin(a) * 12), y = Math.round(top - 4 - Math.cos(a) * 0 - (1 - Math.cos(a)) * 6); fillR(T, x - 2, y - 2, x + 3, y + 3, Dk, 1.8); }
    fillR(T, cx + 8, top, cx + 14, top + 12, Dk, 1.8);
    ringT(T, cx - 10, top + h * 0.35, 0, 7, Dk, 2); for (let i = 0; i < 4; i++) { const a = i * 0.785; lineT(T, cx - 10 - Math.cos(a) * 7, top + h * 0.35 - Math.sin(a) * 7, cx - 10 + Math.cos(a) * 7, top + h * 0.35 + Math.sin(a) * 7, 1, Dk, 0.6); }
    fillR(T, cx - 14, 150, cx + 14, 170, Dk, 1.4); }
  fillR(T, 0, 120, W, 128, Dk, 1.8); for (let x = 0; x < W; x += 32) fillR(T, x - 2, 118, x + 3, 130, Dk, 2.4);
  rim(T, 1); return T; }

// S8: mooring piles in the water, a heron standing on the tallest of them
export function silHeronPost() {
  const T = new Tx(176);
  const piles = [[40, 70], [120, 40], [208, 96], [296, 58], [384, 80], [456, 46]];
  for (const [x, h] of piles) { fillR(T, x - 4, 170 - h, x + 4, 176, Dk, 1.4); fillR(T, x + 1, 170 - h, x + 4, 176, Dk, 2.2); for (let i = 0; i < 4; i++) T.px(x - 4 + i, 170 - h - 1, at(Dk, 1)); fillR(T, x - 5, 170 - h + 14, x + 5, 170 - h + 17, Dk, 0.8); }
  // the heron on the pile at x=208 (top at y=74), 1.5 x: feet, long legs, body, S neck, head with crest and a long beak
  const hx = 208, hy = 170 - 96, S = (v) => Math.round(v * 1.6);
  lineT(T, hx - 2, hy - 1, hx - 3, hy - S(18), 2, Dk, 1.8); lineT(T, hx + 3, hy - 1, hx + 3, hy - S(18), 2, Dk, 1.8); fillR(T, hx - 7, hy - 3, hx + 8, hy, Dk, 1.6);
  for (let j = 0; j < S(20); j++) for (let i = -S(9); i <= S(10); i++) { const e = (i / S(10)) ** 2 + ((j - S(10)) / S(10)) ** 2 * 1.4; if (e < 1 && (i < S(6) || j > S(6))) T.px(hx + i, hy - S(38) + j, at(Dk, 1.8 + (i > S(4) ? 0.8 : 0))); }
  lineT(T, hx - S(6), hy - S(38), hx - S(12), hy - S(26), 3, Dk, 1.6);
  lineT(T, hx + S(8), hy - S(36), hx + S(12), hy - S(46), 4, Dk, 1.8); lineT(T, hx + S(12), hy - S(46), hx + S(7), hy - S(54), 3, Dk, 1.8); lineT(T, hx + S(7), hy - S(54), hx + S(12), hy - S(62), 3, Dk, 1.8);
  fillR(T, hx + S(9), hy - S(67), hx + S(16), hy - S(60), Dk, 1.8); lineT(T, hx + S(16), hy - S(64), hx + S(30), hy - S(62), 3, Dk, 2.4); lineT(T, hx + S(9), hy - S(66), hx + S(2), hy - S(70), 1, Dk, 1.6);
  // lapping line of water at the foot, drawn as thin dark bands
  for (let y = 164; y < 176; y += 4) for (let x = 0; x < W; x++) if (hash(x >> 3, y, 4) < 0.5) T.px(x, y, at(Dk, 1.2));
  rim(T, 1); return T; }

// S9: bats under a big arch: the arch ring and a spring of bats, some flying, some hanging by their feet from the soffit
export function silBatsArch() {
  const T = new Tx(192);
  for (let k = 0; k < 2; k++) { const cx = 128 + k * 256; archHole(T, cx, 120, 90, 192, () => 0, { t: 16, b: 1.6, n: 15, R: Dk, key: true, rise: 100 }); }
  for (let y = 0; y < 14; y++) fillR(T, 0, y, W, y + 1, Dk, 1.4);
  const fly = ['a.......a', 'aa..a..aa', '.aaaaaaa.', '..aaaaa..', '...a.a...'], up = ['..a...a..', '.aaa.aaa.', 'aaaaaaaaa', '.aa.a.aa.', '..a...a..'];
  for (let i = 0; i < 16; i++) { const x = Math.floor(hash(i, 1, 3) * 480) + 12, y = 44 + Math.floor(hash(i, 2, 3) * 70); spr(T, x, y, i % 2 ? fly : up, { a: at(Dk, 1.2) }); }
  // hanging bats: small folded ovals with ears on the soffit
  for (let k = 0; k < 2; k++) { const cx = 128 + k * 256; for (let i = 0; i < 7; i++) { const x = cx - 52 + i * 15, yy = 120 - Math.round(Math.sqrt(Math.max(0, 90 * 90 - (x - cx) ** 2)) * 100 / 90) + 16; if (yy < 20) continue; fillR(T, x, yy, x + 4, yy + 8, Dk, 1.2); T.px(x, yy - 1, at(Dk, 1.4)); T.px(x + 3, yy - 1, at(Dk, 1.4)); } }
  rim(T, 1); return T; }

// S10: roots through the vault: stone ribs crushed by thick roots that break through the roof and hang in knots
export function silVaultRoots() {
  const T = new Tx(208);
  for (let y = 0; y < 36; y++) fillR(T, 0, y, W, y + 1, Dk, 1 + y * 0.01);
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128; archHole(T, cx + 64, 70, 60, 70, () => 0, { t: 10, b: 1.6, n: 9, R: Dk, rise: 50 }); }
  for (let k = 0; k < 7; k++) { const x0 = Math.round(hash(k, 1, 7) * W), L = 90 + Math.floor(hash(k, 2, 7) * 90), th = 8 - (k % 3) * 2, ph = hash(k, 3, 7) * 6;
    for (let j = 0; j < L; j++) { const t = j / L, x = Math.round(x0 + Math.sin(j * 0.07 + ph) * (4 + t * 10)), w = Math.max(2, Math.round(th * (1 - t * 0.8)) ); for (let i = 0; i < w; i++) T.px(x + i, 30 + j, at(Dk, 0.8 + (i > w - 3 ? 1 : 0) + (i === 0 ? -0.5 : 0) + (j % 9 < 2 ? -0.5 : 0))); }
    for (let r = 0; r < 3; r++) { const s = hash(k, r + 5, 7) > 0.5 ? 1 : -1, y0 = 40 + r * 22; if (y0 > L) continue; for (let q = 0; q < 26; q++) T.px(x0 + s * q + Math.round(Math.sin(y0 * 0.07 + ph) * 8), y0 + Math.round(q * 0.9) + 30, at(Dk, 1 + (s > 0 ? 0.6 : 0))); } }
  rim(T, 1); return T; }

// S11: lamp posts along a path: iron posts with a scroll arm and a lantern whose pane glows dull gold
export function silLampPosts() {
  const T = new Tx(176);
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128, top = 40;
    fillR(T, cx - 7, 160, cx + 8, 176, Dk, 1.6); fillR(T, cx - 4, 150, cx + 5, 160, Dk, 1.8); fillR(T, cx - 2, top + 20, cx + 3, 150, Dk, 1.6); fillR(T, cx + 1, top + 20, cx + 3, 150, Dk, 2.4);
    for (const y of [70, 110]) fillR(T, cx - 4, y, cx + 5, y + 3, Dk, 2);
    // curling arm to the right with a hook, the lantern hung from it
    lineT(T, cx, top + 24, cx + 8, top + 8, 2, Dk, 1.8); lineT(T, cx + 8, top + 8, cx + 22, top + 4, 2, Dk, 1.8); lineT(T, cx + 22, top + 4, cx + 26, top + 10, 1, Dk, 1.8);
    fillR(T, cx + 18, top + 10, cx + 31, top + 14, Dk, 2); fillR(T, cx + 20, top + 14, cx + 29, top + 28, Dk, 1.6); T.rect(cx + 22, top + 16, 5, 8, at(Fl, 2.4)); T.rect(cx + 24, top + 17, 2, 5, at(Fl, 3.2)); fillR(T, cx + 19, top + 28, cx + 30, top + 31, Dk, 1.6); fillR(T, cx + 22, top + 7, cx + 28, top + 10, Dk, 2.2); }
  rim(T, 1); return T; }

// S12: broken arches: the springers and a ragged ring, one side gone, the keystone fallen, sky through the gap
export function silBrokenArch() {
  const T = new Tx(224);
  for (let k = 0; k < 2; k++) { const cx = 128 + k * 256, hw = 70, yb = 120;
    archHole(T, cx, yb, hw, 224, () => 0, { t: 14, b: 1.6, n: 13, R: Dk, rise: 70 });
    // break: cut away part of the ring and top, leaving a ragged edge
    const cut = k === 0 ? [cx - 6, 0, cx + hw + 20, 176] : [cx - hw - 20, 0, cx + 14, 176];
    for (let y = cut[1]; y < cut[3]; y++) for (let x = cut[0]; x < cut[2]; x++) { const edge = k === 0 ? cx - 6 + Math.round(hash(Math.floor(y / 5), 2, 4) * 12) : cx + 14 - Math.round(hash(Math.floor(y / 5), 3, 4) * 12); if ((k === 0 && x > edge && y < 150) || (k === 1 && x < edge && y < 130)) T.px(x, y, 0); }
    // fallen voussoirs on the ground
    for (let b = 0; b < 3; b++) fillR(T, cx + (k ? -30 : 30) + b * 14, 224 - 8 - (b % 2) * 3, cx + (k ? -30 : 30) + b * 14 + 12, 224, Dk, 1.4);
    // ivy hanging from the broken edge
    for (let q = 0; q < 6; q++) { const x = cx + (k ? -hw - 8 : hw - 20) + q * 3, y0 = 90 + (q % 2) * 20; for (let j = 0; j < 22 + q * 3; j++) T.px(x + Math.round(Math.sin(j * 0.3 + q) * 1.5), y0 + j, at(Lf, 0.4)); } }
  rim(T, 1); return T; }

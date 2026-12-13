import { Tx, W, at, hash, cl, E, lit, Wd, Bz, Ir, Dp, Gd, Wx, mod, sRect, sPoly, sDisc, sLine, sBooks, sCase, sFinish, SB, fillBox } from './_parallax_kit.mjs';
import * as K from './_parallax_kit.mjs';
const warm = (T, x, y, w = 2, h = 3) => T.rect(x, y, w, h, at(E.flame, 1.1));

export function silRanks() { const H = 192, T = new Tx(H);
  const xs = [[-6, 58, 150], [56, 40, 118], [100, 44, 176], [148, 36, 96], [188, 52, 160], [244, 40, 132], [288, 48, 184], [340, 36, 110], [380, 44, 146], [428, 40, 170], [472, 40, 124]];
  xs.forEach(([x, w, h], i) => sCase(T, x, H - h, x + w, H, 7 + i * 3));
  // two ladders against case fronts and a stray stack on the top of a low case
  K.ladder(T, 66, H - 4, 100, 5, { w: 10, hooks: false, b: 2.6 }); K.ladder(T, 350, H - 4, 90, 4, { w: 10, hooks: false, b: 2.6 }); K.ladder(T, 440, H - 4, 120, -4, { w: 10, hooks: false, b: 2.6 });
  for (const [x, y] of [[160, 96], [308, 8]]) { sRect(T, x, H - 96 - 8 + (y === 8 ? 88 : 0), 16, 8, 3); }
  sFinish(T); return T; }

export function silGallery() { const H = 192, T = new Tx(H), GY = 112;
  for (let k = 0; k < 8; k++) sCase(T, k * 64 + 4, 14 + (k % 3) * 10, k * 64 + 60, GY - 4, 21 + k);
  for (let x = 0; x < W; x++) for (let j = 0; j < 10; j++) T.px(x, GY + j, at(Dp, [3.4, 3, 2.4, 2, 1.8, 1.8, 1.8, 1.8, 1.4, 1][j]));
  for (let x = 0; x < W; x += 5) for (let j = 0; j < 20; j++) T.px(x + 2, GY - 22 + j, at(Dp, 2.8));
  for (let x = 0; x < W; x++) for (let j = 0; j < 3; j++) T.px(x, GY - 24 + j, at(Dp, [3.6, 3, 2][j]));
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 6; sRect(T, cx - 4, 0, 9, H, 2.2); for (let j = 0; j < 14; j++) for (let i = 4; i < 4 + 14 - j; i++) { T.px(cx + i, GY + 10 + j, at(Dp, 2)); T.px(cx - i - 1, GY + 10 + j, at(Dp, 2)); } }
  for (const x of [70, 200, 330, 460]) { for (let y = 0; y < GY - 36; y++) if (y > 20) T.px(x, y, at(Dp, 3)); }
  for (const cx of [100, 232, 398]) { K.hangLamp(T, cx, GY + 10, GY + 22, { r: 4 }); }
  // a straight stair with 16 px rises from the floor to the gallery, side-on, between two posts
  for (let k = 0; k < 6; k++) { const x0 = 262 + k * 12, y = H - 16 * (k + 1); sRect(T, x0, y, 14 + (5 - k) * 0 + 40 - k * 12 + 12, 4, 3); sRect(T, x0, y + 4, 4, H - y - 4, 2); }
  sFinish(T); return T; }

function chandelier(T, cx, y, w, sd) { // a bar of iron with candle cups and candles, a pendant, chains to a ring
  const n = Math.max(3, Math.floor(w / 12));
  for (let x = cx - w / 2; x <= cx + w / 2; x++) { T.px(x, y, at(Ir, 3.4)); T.px(x, y + 1, at(Ir, 1.6)); }
  for (let k = 0; k < n; k++) { const x = Math.round(cx - w / 2 + 3 + k * (w - 6) / (n - 1)); T.rect(x - 1, y - 2, 3, 2, at(Bz, 2.4)); T.rect(x, y - 9, 2, 7, at(Wx, 0.5)); T.px(x, y - 10, at(E.flame, 1.4)); T.px(x, y - 11, at(E.flame, 0.6)); }
  for (const s of [-1, 1]) for (let j = 0; j < 8; j++) T.px(cx + s * (w / 2 - 1) - s * Math.round(j * (w / 2 - 3) / 8), y - 4 - j * 0 - 0, 0);
  T.rect(cx - 1, y + 2, 3, 5, at(Bz, 2.6)); T.ellipse(cx, y + 10, 4, 4, (x, yy, u, v) => at(Bz, 2.6 + (u * 0.5 - v * 0.6 > 0.3 ? 1.2 : -0.6))); }
export function silChandeliers() { const H = 192, T = new Tx(H);
  for (let y = 0; y < 10; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Wd, y === 0 ? 3 : y < 7 ? 2.2 : 1.2));
  for (const [cx, drop, w] of [[60, 80, 80], [180, 40, 52], [296, 100, 96], [410, 56, 60], [490, 120, 44]]) { for (let y = 10; y < drop; y++) { T.px(cx, y, at(Ir, 2 + (y & 1))); if (!(y & 1)) T.px(cx + 1, y, at(Ir, 1.4)); }
    T.rect(cx - 3, 10, 7, 3, at(Ir, 2.4)); // a plate bolted to the beam
    for (const s of [-1, 1]) { const x1 = cx + s * (w / 2 - 1); for (let q = 0; q <= 14; q++) T.px(Math.round(cx + (x1 - cx) * q / 14), Math.round(drop - 14 + 14 * q / 14 * 1 + 0), at(Ir, 1.8 + (q & 1) * 0.6)); }
    chandelier(T, cx, drop + 2, w, cx); }
  sFinish(T, 1, 1); return T; }

export function silDomes() { const H = 224, T = new Tx(H);
  for (const [cx, r, base] of [[92, 72, 222], [250, 50, 222], [372, 38, 222], [470, 30, 222]]) { const dy = base - 40 - 0;
    for (let y = dy; y < base; y++) for (let x = cx - r - 8; x < cx + r + 8; x++) T.px(x, y, at(Dp, 2 + (x < cx - r ? -0.4 : x > cx + r ? 0.5 : 0.1) + (y < dy + 4 ? 0.8 : 0)));
    for (let x = cx - r; x < cx + r; x += Math.max(12, Math.floor(r / 3))) { T.rect(x + 3, dy + 12, 4, 14, at(Dp, 1)); if (hash(x, cx, 4) > 0.4) warm(T, x + 4, dy + 16, 2, 4); }
    T.ellipse(cx, dy, r, r * 1.05, (x, y, u, v) => (y < dy ? at(Dp, 2.4 + (u * 0.5 - v * 0.5 > 0.4 ? 0.9 : u < -0.4 ? -0.5 : 0) + (Math.abs(((x - cx) / r * 8 + 16) % 1 - 0.5) < 0.04 ? 0.7 : 0)) : 0));
    const ty = dy - Math.round(r * 1.05); sRect(T, cx - 5, ty - 12, 10, 14, 2.4); sPoly(T, [[cx - 7, ty - 12], [cx, ty - 22], [cx + 7, ty - 12]], 2.6); T.rect(cx, ty - 30, 1, 8, at(Bz, 1.4)); warm(T, cx - 1, ty - 8, 2, 4); }
  sFinish(T); return T; }

export function silGlobes() { const H = 192, T = new Tx(H), FL = H - 4;
  // a globe on a four-legged stand
  const globe = (cx, r) => { const cy = FL - r - 26; sDisc(T, cx, cy, r, 2.4); for (let a = 0; a < 720; a++) { const t = a / 720 * Math.PI * 2; T.px(Math.round(cx + Math.cos(t) * (r + 3)), Math.round(cy + Math.sin(t) * (r + 3)), at(Dp, 3.4)); }
    for (const s of [-1, 1]) sLine(T, cx + s * (r + 4), cy, cx + s * (r - 2), FL, 3, 2.2); sRect(T, cx - r - 8, cy - 2, 2 * r + 16, 4, 2.8); sRect(T, cx - r + 2, FL - 10, 2 * r - 4, 3, 2.4); };
  globe(60, 44); globe(430, 30);
  // an armillary: nested rings facing us, a horizon band, a polar axis, on a column
  { const cx = 200, cy = FL - 100, r = 34; sDisc(T, cx, cy, r, 1.8); for (const rr of [r, r * 0.8, r * 0.55]) for (let a = 0; a < 720; a++) { const t = a / 720 * Math.PI * 2; for (const q of [0, 1]) T.px(Math.round(cx + Math.cos(t) * rr) + q, Math.round(cy + Math.sin(t) * rr), at(Dp, 2.8 + (Math.cos(t) > 0.4 ? 0.6 : 0))); }
    for (let a = 0; a < 720; a++) { const t = a / 720 * Math.PI * 2; T.px(Math.round(cx + Math.cos(t) * r * 0.5), Math.round(cy + Math.sin(t) * r), at(Dp, 2.6)); }
    sRect(T, cx - r - 6, cy - 1, 2 * r + 12, 3, 3); sDisc(T, cx, cy, 6, 2.4); sRect(T, cx - 1, cy - r - 8, 2, 2 * r + 16, 2.8);
    sRect(T, cx - 4, cy + r, 8, FL - cy - r - 10, 2.2); sRect(T, cx - 18, FL - 10, 36, 10, 2.2); }
  // an orrery: a sun, arms at three heights with planets
  { const cx = 316, base = FL - 40; sRect(T, cx - 14, base, 28, 40, 2); sRect(T, cx - 2, base - 52, 4, 54, 2.4); sDisc(T, cx, base - 56, 7, 3);
    for (const [y, L, pr] of [[base - 40, 28, 3], [base - 26, 40, 4], [base - 12, 54, 5]]) { sRect(T, cx - L, y, L * 2, 2, 2.6); sDisc(T, cx - L, y - 3, pr, 2.8); sDisc(T, cx + L - 6, y - 3, pr - 1, 2.8); } }
  // a telescope on a tripod, tube raised to the right
  { const cx = 394, y0 = FL - 70; sLine(T, cx, y0, cx - 18, FL, 2, 2); sLine(T, cx, y0, cx + 18, FL, 2, 2); sLine(T, cx, y0, cx, FL, 2, 2.4); sLine(T, cx - 18, y0 - 26, cx + 56, y0 - 70, 6, 2.6); sLine(T, cx + 50, y0 - 68, cx + 62, y0 - 74, 8, 3); sLine(T, cx - 4, y0, cx - 4, y0 - 20, 4, 2.4); }
  sFinish(T, 1, 2); return T; }

export function silBridges() { const H = 224, T = new Tx(H), FL = H - 2;
  const towers = [[-6, 68, 190], [136, 64, 160], [256, 60, 200], [376, 64, 170]];
  towers.forEach(([x, w, h], i) => sCase(T, x, H - h, x + w, H, 40 + i * 3));
  // bridges: a deck on an oak arch between tower pairs, a balustrade, a lamp over the middle
  const bridge = (xa, xb, y) => { const m = (xa + xb) / 2, sp = (xb - xa) / 2; sRect(T, xa, y, xb - xa, 5, 3);
    for (let x = xa; x < xb; x++) { const t = (x - m) / sp, d = Math.round(18 * (1 - t * t)); for (let j = 5; j < 5 + d; j++) T.px(x, y + j, at(Dp, 2 + (j < 7 ? 0.8 : 0))); }
    for (let x = xa; x < xb; x += 4) for (let j = 1; j < 14; j++) T.px(x + 1, y - j, at(Dp, 2.8)); for (let x = xa; x < xb; x++) T.px(x, y - 14, at(Dp, 3.4)); K.hangLamp(T, m, y - 14 - 30, y - 14 - 12, { r: 3 }); sRect(T, m - 1, y - 14 - 50, 3, 24, 2.4); };
  bridge(62, 136, 86); bridge(200, 256, 120); bridge(316, 376, 70); bridge(440, 512, 100);
  sFinish(T); return T; }

function spile(T, cx, yb, w, n, sd) { let y = yb, off = 0; for (let k = 0; k < n; k++) { const bw = Math.max(8, w - Math.floor(hash(k, 1, sd) * w * 0.4)), bh = 3 + Math.floor(hash(k, 2, sd) * 3); off = cl(off + Math.round((hash(k, 4, sd) - 0.5) * 6), -4, 4); sRect(T, cx - (bw >> 1) + off, y - bh, bw, bh, 2 + (k % 3) * 0.5); y -= bh; } return y; }
export function silHeaps() { const H = 176, T = new Tx(H), FL = H;
  const heaps = [[30, 40, 26], [96, 30, 18], [150, 44, 34], [220, 26, 14], [266, 40, 30], [330, 34, 22], [390, 50, 38], [452, 30, 16], [496, 26, 12]];
  heaps.forEach(([cx, w, n], i) => spile(T, cx, FL, w, n, 5 + i * 7));
  // a leaning tower: each volume set a little further, as far as it can go
  { let y = FL, off = 0; for (let k = 0; k < 20; k++) { const bh = 4; off += k > 4 ? 1.3 : 0; sRect(T, 304 + Math.round(off), y - bh, 30, bh, 2 + (k % 3) * 0.4); y -= bh; } }
  K.ladder(T, 120, FL - 2, 110, 6, { w: 10, hooks: false, b: 2.6 });
  for (const [x, w] of [[196, 22]]) { sRect(T, x, FL - 24, w, 24, 2.4); for (let q = 0; q < 24; q += 6) for (let i = 0; i < w; i++) T.px(x + i, FL - q - 1, at(Dp, 1.6)); }
  sFinish(T); return T; }

export function silLecterns() { const H = 176, T = new Tx(H), FL = H - 2;
  const lectern = (cx) => { sRect(T, cx - 10, FL - 4, 20, 4, 2.4); sRect(T, cx - 2, FL - 44, 5, 40, 2.4); sPoly(T, [[cx - 18, FL - 56], [cx + 18, FL - 62], [cx + 18, FL - 58], [cx - 18, FL - 52]], 2.8); sRect(T, cx - 18, FL - 52, 36, 8, 2.2); sRect(T, cx - 12, FL - 62, 24, 3, 3); };
  const bust = (cx) => { sRect(T, cx - 9, FL - 4, 18, 4, 2.4); sRect(T, cx - 6, FL - 48, 12, 44, 2.2); sRect(T, cx - 8, FL - 52, 16, 5, 2.6); sRect(T, cx - 8, FL - 62, 16, 10, 2.8); sDisc(T, cx, FL - 73, 7, 3); };
  lectern(30); bust(84); lectern(140); bust(190);
  // a tall-case clock: hood, a long trunk with a window for the pendulum, a plinth; the dial a lit disc
  { const cx = 262; sRect(T, cx - 14, FL - 6, 28, 6, 2.4); sRect(T, cx - 11, FL - 120, 22, 116, 2.2); sRect(T, cx - 15, FL - 134, 30, 14, 2.8); sPoly(T, [[cx - 15, FL - 134], [cx, FL - 146], [cx + 15, FL - 134]], 3); sDisc(T, cx, FL - 126, 6, 3.6); T.rect(cx - 2, FL - 100, 5, 40, at(Dp, 1)); sDisc(T, cx, FL - 80, 3, 3.2); }
  lectern(330); bust(380); lectern(436); bust(488);
  for (const x of [30, 140, 330, 436]) { sRect(T, x - 8, FL - 66, 16, 5, 3.2); }
  sFinish(T, 1, 2); return T; }

export function silSpirals() { const H = 256, T = new Tx(H), FL = H - 2;
  const spiral = (cx, n, R, ph) => { const pts = []; for (let k = 0; k < n; k++) { const th = k * 0.52 + ph, y = FL - 16 * (k + 1), tip = Math.round(cx + R * Math.sin(th)); sRect(T, Math.min(cx, tip), y, Math.abs(tip - cx) + 1, 5, 2.8); sRect(T, tip, y - 30, 3, 30, 2.8); pts.push([tip, y - 30]); }
    sRect(T, cx - 5, FL - 16 * n - 6, 11, 16 * n + 6, 2.4); for (let k = 0; k + 1 < n; k++) sLine(T, pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], 2, 3); sRect(T, cx - 5, FL - 16 * n - 9, 11, 3, 3); };
  spiral(50, 14, 26, 0.4); spiral(280, 12, 26, 1.9);
  // an iron stack tower: four storeys of grated floors between slim columns, shelves between
  const tower = (x0, w) => { for (let s = 0; s < 4; s++) { const y = FL - 56 * (s + 1); sRect(T, x0, y, w, 4, 3); for (let x = x0 + 6; x < x0 + w - 6; x += 6) sRect(T, x, y + 4, 4, 48, 1.8); }
    for (const x of [x0, x0 + w - 4, x0 + (w >> 1)]) sRect(T, x, FL - 224, 4, 224, 2.8); sRect(T, x0 - 2, FL - 228, w + 4, 4, 3); };
  tower(130, 90); tower(360, 110);
  spiral(480, 9, 22, 2.8);
  sFinish(T, 1, 2); return T; }

export function silRibs() { const H = 224, T = new Tx(H), FL = H - 2;
  // pointed arch ribs of an aisle, 96 wide, ribs 6 thick, on piers; a tie beam and a hammer bracket
  for (let k = 0; k < 8; k++) { const hw = 28, cx = k * 64 + 32, springY = 84;
    sRect(T, cx - hw - 7, springY, 14, FL - springY, 2.4);
    for (const s of [-1, 1]) { const c = cx + s * hw; for (let a = 0; a < 90; a++) { const t = a / 90 * Math.PI / 3; /* an arc from the spring toward the apex */ for (let th = 0; th < 6; th++) { const r = 2 * hw - 3 + th; const x = Math.round(c - s * Math.cos(Math.PI - t - 0) * -r * 0 + (-s) * (r * Math.cos(t) - 0) + 0), y = Math.round(springY - r * Math.sin(t)); T.px(Math.round(c - s * r * Math.cos(t)), y, at(Dp, 2.8 + th * 0.1)); } } }
    sRect(T, cx - hw, 60 + (k % 2) * 8, hw * 2, 5, 2.6); for (const s of [-1, 1]) sPoly(T, [[cx + s * (hw - 2), springY + 6], [cx + s * (hw - 14), 68 + (k % 2) * 8], [cx + s * (hw - 10), 68 + (k % 2) * 8], [cx + s * (hw + 3), springY + 14]], 2.4); }
  for (let k = 0; k < 8; k++) { const cx = k * 64 + 32; K.hangLamp(T, cx, 24, 34, { r: 3 }); }
  sFinish(T); return T; }

export function silLadderways() { const H = 224, T = new Tx(H), FL = H - 2;
  for (let k = 0; k < 4; k++) sCase(T, k * 128 + 4, 20, k * 128 + 132, FL, 60 + k);
  for (let x = 0; x < W; x++) { T.px(x, 34, at(Dp, 4)); T.px(x, 35, at(Dp, 2)); }
  for (const [x, dx] of [[40, 4], [170, -5], [300, 6], [420, -3]]) { K.ladder(T, x, FL - 4, 190, dx, { w: 11, wheels: true, hooks: true, b: 2.8 }); }
  // wheeled library steps: three treads, a handrail on turned posts
  { const x = 100, y = FL; for (let k = 0; k < 3; k++) sRect(T, x + k * 6, y - 14 - k * 14, 30 - k * 6, 3, 3); sRect(T, x, y - 42, 3, 42, 2.4); sRect(T, x + 28, y - 14, 3, 14, 2.4); sLine(T, x, y - 58, x + 24, y - 72, 2, 3); sLine(T, x + 24, y - 72, x + 26, y - 14, 2, 2.6); }
  sFinish(T); return T; }

export function silPress() { const H = 192, T = new Tx(H), FL = H - 2;
  // a screw press: two cheeks, a crosshead, a great screw with a bar through it, the platen and a bed on a stand
  { const cx = 56; sRect(T, cx - 30, FL - 42, 60, 42, 2.2); for (const s of [-1, 1]) sRect(T, cx + s * 24 - 3, FL - 126, 7, 90, 2.6); sRect(T, cx - 30, FL - 132, 60, 8, 2.8); sRect(T, cx - 3, FL - 124, 6, 70, 3); sRect(T, cx - 40, FL - 112, 80, 4, 3); sDisc(T, cx - 42, FL - 110, 4, 3); sDisc(T, cx + 42, FL - 110, 4, 3); sRect(T, cx - 22, FL - 54, 44, 6, 2.8); sRect(T, cx - 26, FL - 48, 52, 8, 2.4); }
  // a rack of rolled maps: slanted tubes in cells
  { const x0 = 150; sRect(T, x0, FL - 100, 80, 100, 2); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { sDisc(T, x0 + 10 + c * 20, FL - 88 + r * 22, 8, 2.8 + ((r + c) % 2) * 0.4); } for (const y of [FL - 100]) sRect(T, x0 - 3, y, 86, 3, 3); }
  // a bell on a bracket: a post, an arm braced, the bell hung from the arm by a yoke
  { const cx = 300; sRect(T, cx, FL - 150, 6, 150, 2.2); sRect(T, cx, FL - 150, 64, 5, 2.8); sLine(T, cx + 6, FL - 100, cx + 40, FL - 145, 3, 2.6); sRect(T, cx + 48, FL - 145, 3, 14, 3); K.bellBig(T, cx + 49, FL - 132, 26, E.bronze, 1.8); }
  // a revolving book wheel: a drum of shelves on a stand, side-on
  { const cx = 440; sRect(T, cx - 22, FL - 16, 44, 16, 2.2); sRect(T, cx - 3, FL - 90, 6, 76, 2.6); sRect(T, cx - 34, FL - 100, 68, 6, 3); sRect(T, cx - 34, FL - 66, 68, 6, 3); sRect(T, cx - 34, FL - 130, 68, 6, 3); for (const s of [-1, 1]) sRect(T, cx + s * 33 - 1, FL - 130, 3, 36, 2.4); sBooks(T, cx - 32, cx + 32, FL - 94, 22, 11, 1.8); sBooks(T, cx - 32, cx + 32, FL - 60, 22, 12, 1.8); }
  sFinish(T); return T; }

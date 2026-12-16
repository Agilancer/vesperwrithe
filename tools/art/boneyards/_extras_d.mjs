// The Bone Yards extras D: lights (roster in _extras_a.mjs). Fire is never baked in: each returns its flame point and the game lights it.
// Wall lights burn 70..90 over the floor (the anchor carries the lift); the floor lantern stands on its own pole with its flame at 77.
import { ex, hl, vl, rc, on, shape, bx, cy, bar, rivet, ring, rust, watchLantern, H, cl, lerp, DP, BK, WD, I, LM, LS, FL, AS, GR, CP } from './_extras_kit.mjs';

// a tuft of turf at a foot
const tuft = (img, x, yb, n = 3, seed = 1) => { for (let k = 0; k < n; k++) { const X = x + k, h = 2 + Math.floor(H(X, yb, seed) * 3); for (let j = 0; j < h; j++) img.px(X, yb - j, GR[cl(1 + (j > 0 ? 1 : 0) + (k === n - 1 ? 1 : 0), 1, 4)]); } };
// an arc of 1 px iron (a scroll), angles in radians, lit on its upper right
const arc = (img, cx, cy, r, a0, a1) => { const n = Math.ceil(Math.abs(a1 - a0) * r * 2) + 1; for (let k = 0; k <= n; k++) { const t = lerp(a0, a1, k / n), l = Math.cos(t) * 0.6 - Math.sin(t) * 0.8; img.px(Math.round(cx + Math.cos(t) * r), Math.round(cy + Math.sin(t) * r), I[l > 0.3 ? 4 : l > -0.3 ? 3 : 2]); } };

// ---- the Watch's crook lantern: an iron back plate nailed to the wall, a twisted iron arm ending in a crook curled back on itself, a scrolled strut
// under it; the Watch's tall horn-paned lantern hangs from a ring on the arm; a strip of the Watch's madder rag knotted on the arm, one tail
const crookLantern = (img) => {
  bar(img, 1, 2, 4, 30, 2); for (const y of [4, 27]) rivet(img, 2, y, I, 2); rust(img, 3, 32, 4, { drift: 0 });
  // the arm, twisted (its top row alternating every 2 px), and its crook: up over and down round, curled back in
  for (let x = 5; x < 31; x++) { img.px(x, 6, I[(x >> 1) % 2 ? 4 : 3]); img.px(x, 7, I[(x >> 1) % 2 ? 2 : 1]); }
  arc(img, 31, 9.5, 3.2, -Math.PI / 2, Math.PI * 0.62); arc(img, 31, 9.5, 2.4, -Math.PI / 2, Math.PI * 0.4); img.px(29, 12, I[3]); img.px(29, 11, I[4]);
  // the strut, scrolled at its foot against the plate, meeting the arm well clear of the lantern
  for (let k = 0; k <= 10; k++) { const x = 6 + k, y = Math.round(23 - k * 1.5); img.px(x, y, I[3]); img.px(x, y + 1, I[1]); }
  arc(img, 8, 25.5, 2.2, Math.PI * 0.1, Math.PI * 1.7);
  // the hanging ring, then the lantern
  img.px(25, 8, I[2]); img.px(25, 9, I[3]);
  const f = watchLantern(img, 25, 8);
  // the Watch's rag: knotted round the arm between the strut and the lantern, one tapering tail
  rc(img, 17, 5, 3, 4, CP[1]); img.px(19, 5, CP[2]); img.px(17, 8, CP[0]);
  for (let j = 0; j < 7; j++) { const w = j < 3 ? 2 : 1; for (let i = 0; i < w; i++) img.px(18 + i - (j > 4 ? 1 : 0), 9 + j, CP[j < 2 && i ? 2 : 1]); }
  return [f]; };

// ---- a pyre-house cresset: an iron back plate, a square arm on a straight brace, a socket on the arm's end holding an open fire basket of bowed
// straps on two hoops; split billets of pitch pine stand charred in it, ember-red in their cracks; ash caked in the basket's foot
const pyreCresset = (img) => {
  bar(img, 1, 6, 5, 30, 2); for (const y of [8, 20, 32]) rivet(img, 2, y, I, 2);
  for (let x = 6; x < 29; x++) { img.px(x, 23, I[4]); img.px(x, 24, I[2]); img.px(x, 25, I[1]); }
  for (let k = 0; k <= 12; k++) { const x = 6 + k, y = Math.round(35 - k * 0.85); img.px(x, y, I[3]); img.px(x, y + 1, I[1]); }
  arc(img, 29, 22.5, 1.6, -Math.PI / 2, Math.PI * 0.9);
  const cx = 21, yb = 21, yt = 9, hw = (y) => lerp(9, 3, (y - yt) / (yb - yt));
  // the fuel inside the basket and above its rim: charred split billets (no end rings), embers in the splits, ash at the foot
  shape(img, (s) => { s.poly([[cx - 8, yt + 1], [cx - 7, 4], [cx - 5, 2], [cx - 4, 5], [cx - 2, 1], [cx + 1, 3], [cx + 2, 0], [cx + 4, 4], [cx + 6, 2], [cx + 8, yt + 1], [cx + 3, yb], [cx - 3, yb]], 1); },
    { 1: { R: BK, b: 1, mode: 'box', hi: 1, rt: 1, lo: 0, lf: 0 } });
  for (const [x, y0, l] of [[cx - 4, 5, 6], [cx, 3, 8], [cx + 4, 5, 5]]) for (let j = 0; j < l; j++) { img.px(x, y0 + j, DP[0]); if (j < l - 2) on(img, x + 1, y0 + j, BK[3]); }
  for (const [x, y] of [[cx - 5, 3], [cx - 4, 3], [cx + 2, 1], [cx + 3, 2], [cx + 6, 3], [cx - 1, 2]]) on(img, x, y, BK[4]);
  for (const [x, y, t] of [[cx - 4, 7, 1], [cx - 4, 8, 0], [cx, 5, 2], [cx, 6, 1], [cx, 7, 0], [cx + 4, 7, 1], [cx - 1, 11, 0], [cx + 3, 12, 0], [cx - 3, 13, 0]]) img.px(x, y, FL[t]);
  for (let x = cx - 3; x < cx + 3; x++) { img.px(x, yb - 1, AS[1]); if (x > cx - 2) img.px(x, yb - 2, AS[2]); }
  // the basket: five bowed straps, a rim hoop and a mid hoop, the socket cup under it on the arm
  for (const u of [-1, -0.5, 0, 0.5, 1]) for (let y = yt; y <= yb; y++) { const x = Math.round(cx + u * hw(y) - (u > 0 ? 0.5 : 0)); img.px(x, y, I[u > 0.6 ? 4 : u > 0 ? 3 : u < -0.6 ? 2 : 3]); }
  for (const y of [yt, yt + 1, 15]) { const h = hw(y); for (let x = Math.round(cx - h); x < Math.round(cx + h); x++) img.px(x, y, I[y === yt ? (x > cx ? 5 : 4) : y === yt + 1 ? 1 : x > cx ? 4 : 2]); }
  rc(img, cx - 3, yb, 6, 2, I[2]); hl(img, cx - 3, yb, 6, I[4]);
  return [[cx, 3]]; };

// ---- a grave lantern on a pole: an oak pole leaded into a squared freestone socket with an iron collar; on its head an iron lantern with an ogee
// dome, a ball and a carrying ring, two horn panes glowing between its frame posts, a hasp on its door, a base tray on a cup bracket
const graveLantern = (img) => {
  const cx = 12;
  // the socket stone and its turf
  shape(img, (s) => s.rect(6, 90, 12, 10, 1), { 1: bx(LM, 1, { hi: 2 }) }); hl(img, 7, 93, 10, LM[0]);
  for (let x = 6; x < 18; x++) if (H(x >> 1, 5, 3) > 0.45) img.px(x, 99, LM[0]);
  tuft(img, 3, 99, 3, 4); tuft(img, 18, 99, 3, 7);
  // the pole
  shape(img, (s) => s.turn(cx, [[30, 2], [90, 2.4]], 1), { 1: cy(WD, 2) });
  for (let j = 0; j < 7; j++) if (H(j, 2, 9) > 0.35) { img.px(cx - 1, 40 + j * 7, WD[1]); img.px(cx - 1, 41 + j * 7, WD[1]); }
  for (const y of [87, 31]) { hl(img, cx - 3, y, 6, I[4]); hl(img, cx - 3, y + 1, 6, I[2]); } rust(img, cx, 89, 3, { drift: 0 });
  // the cup bracket and the base tray
  for (let j = 0; j < 3; j++) hl(img, cx - 2 - j, 28 + j, 4 + 2 * j, I[j === 0 ? 3 : 2]);
  hl(img, cx - 7, 27, 14, I[4]); hl(img, cx - 6, 28, 12, I[1]);
  // the body: three frame posts, two horn panes lit amber, a mid bar, a hasp on the right
  for (let y = 16; y < 27; y++) for (let x = cx - 6; x < cx + 6; x++) { const fr = x === cx - 6 || x === cx + 5 || x === cx - 1 || x === cx;
    img.px(x, y, fr ? I[x === cx + 5 ? 4 : x === cx ? 3 : x === cx - 1 ? 2 : 1] : LS[(Math.abs(x + 0.5 - cx) < 4 && y > 18 && y < 25 ? 6 : x > cx ? 5 : 4) - (y > 24 ? 1 : 0)]); }
  hl(img, cx - 6, 21, 12, I[2]); img.px(cx + 6, 22, I[3]); img.px(cx + 6, 23, I[2]);
  // the ogee dome, a ball and a ring
  shape(img, (s) => { s.turn(cx, [[7, 1.5], [9, 2.5], [11, 4.5], [13, 6.5], [15, 7]], 1); s.ell(cx, 5, 2, 2, 2); }, { 1: cy(I, 2), 2: { R: I, b: 3, mode: 'ball' } });
  hl(img, cx - 7, 15, 14, I[1]); ring(img, cx, 1.5, 1.5, I, 3);
  return [[cx, 22]]; };

export const ITEMS = [
  ex('ex_crook_lantern', 'The Watch\'s crook lantern: an iron back plate, a twisted arm ending in a curled crook on a scrolled strut, the Watch\'s horn-paned lantern hung from a ring, a strip of madder rag knotted on the arm (flame 86)', 'wall', 38, 36, crookLantern, { flameAt: 86 }),
  ex('ex_pyre_cresset', 'A pyre-house cresset: an iron fire basket of bowed straps on two hoops in a socket on a braced wall arm, charred split billets of pitch pine standing in it with embers in their splits, ash caked in its foot (flame 82)', 'wall', 34, 38, pyreCresset, { flameAt: 82 }),
  ex('ex_grave_lantern', 'A grave lantern on a pole: an oak pole leaded into a freestone socket with iron collars, on its head an iron lantern with an ogee dome, ball and ring, two horn panes glowing, a base tray on a cup bracket (flame 77 over the floor)', 'floor', 24, 100, graveLantern),
];

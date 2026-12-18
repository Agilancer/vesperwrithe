// The Foundry's background landmarks, part C (the roster is at the top of `_bgobj_a.mjs`): the loam mill, the pattern shop front, the cooling pit, the
// bell-founder's arch (the device). The mill is the strip's builder (`panMill`); the shop front is the strip's boarding (`boards`) and strickle boards.
import * as K from './_bgobj_kit.mjs';
const { mk, at, cl, hash, pn, pf, FB, TB, ML, LO, SA, BZ, VG, IR, OK, Dp, Rg, St, Gb, block, beam, post, strut, rod, bolt, strap, chainV, cord, firebrick, bell, sandHeap, pulley, hole, archRing, headstock } = K;

// ---- the loam mill: the pan mill (iron pan on its brick plinth, the two edge runners, the king shaft, the crown wheel and pinion, the frame that carries
// the top bearing) driven off a line shaft from the right; a staging of planks at the left where a barrow tips loam into the pan; the water tub, a hair bale
const loamMillObj = () => mk(320, 236, (T, W, H) => { const yb = H - 1, cx = 168;
  const m = K.panMill(T, cx, yb, { w: 128, r: 22, b: 2.2, shaft: true });
  // the shaft's bearing post at the right edge, its drum and belt going up
  post(T, cx + 104, m.fy - 10, cx + 112, yb, { b: 2.2 }); block(T, cx + 100, m.fy + 4, cx + 116, m.fy + 13, IR, 2.2); block(T, cx + 80, m.fy, cx + 92, m.fy + 18, IR, 2, { lt: 1.4 }); for (let y = m.fy - 40; y < m.fy; y++) { T.px(cx + 81, y, at(Rg, 2)); T.px(cx + 90, y, at(Rg, 3)); }
  // the staging: two trestles, the plank deck sloping up to the pan's rim, the barrow on it tipped forward, its loam sliding into the pan
  const sy = m.top - 6; for (const x of [18, 70]) { strut(T, x - 8, yb, x, sy + 4, 4, {}); strut(T, x + 8, yb, x, sy + 4, 4, { b: 2.6 }); } beam(T, 4, sy + 2, 96, sy + 8, { b: 2.6, seed: 5 });
  for (let k = 0; k < 7; k++) beam(T, 96 + k * 2, sy + 2 + k, 104 + k * 2, sy + 8 + k, { b: 2.4, checks: false });
  { const bx = 62, by = sy - 2; for (let y = by - 16; y < by; y++) { const q = (y - (by - 16)) / 16; for (let x = Math.round(bx - 18 + q * 4); x < bx + 16 - q * 8; x++) T.px(x, y, at(OK, 2.4 + (y === by - 16 ? 1.2 : 0) + (x > bx + 8 ? 0.6 : 0))); } pulley(T, bx + 6, by + 1, 5, { b: 2.4 }); rod(T, bx - 18, by - 10, bx - 40, by - 2, { w: 2, b: 2.6 });
    for (let x = bx + 10; x < cx - 50; x++) { const t = (x - bx - 10) / (cx - 60 - bx), y = Math.round(by - 14 + t * 12); for (let j = 0; j < 4; j++) T.px(x, y + j, at(LO, 3.4 - j * 0.4 + (j === 0 ? 1 : 0))); } }
  // the water tub (staves, two hoops) and the hair bale tied with cord at the foot of the staging
  for (let y = yb - 24; y < yb; y++) for (let x = 104; x < 128; x++) T.px(x, y, at(OK, 2.3 + (x === 127 ? 1 : x === 104 ? -1 : 0) + ((x - 104) % 5 === 0 ? -0.5 : 0))); for (const y of [yb - 21, yb - 6]) T.hline(103, 128, y, at(IR, 2.6));
  block(T, 4, yb - 18, 40, yb, Gb, 1, { lt: 1 }); for (const x of [14, 30]) T.vline(x, yb - 18, yb - 1, at(Rg, 2.4));
});

// ---- the pattern shop front: an oak-boarded shop under its gable (barge boards, the right slope lit), on a firebrick sill; the great doors stood open on
// the dark, a wooden bell pattern on its stool inside; the loft door over them with its hoist beam, pulley and rope; a shuttered window; strickle boards
// leaned against the front
const patternShopObj = () => mk(340, 300, (T, W, H) => { const yb = H - 1, x0 = 30, x1 = 290, cx = (x0 + x1) / 2, eave = 120, ridge = 30;
  block(T, x0 - 6, yb - 10, x1 + 6, yb + 1, St, 2.4, { lt: 1.2 });
  const gab = (x) => Math.round(eave - (eave - ridge) * (1 - Math.abs(x + 0.5 - cx) / ((x1 - x0) / 2)));
  K.boards(T, x0, ridge, x1, yb - 10, { b: 1.2, seed: 71, battens: [eave + 6, 214] }); for (let x = x0; x < x1; x++) for (let y = ridge; y < gab(x); y++) T.d[y * T.w + x] = 0;
  // the barge boards along both slopes (the right one lit), the finial post at the ridge
  for (let x = x0 - 8; x < x1 + 8; x++) { const g = Math.round(eave - (eave - ridge) * (1 - Math.abs(x + 0.5 - cx) / ((x1 - x0) / 2))) - 1; for (let j = 0; j < 6; j++) T.px(x, g - j + 2, at(OK, x > cx ? (j === 5 ? 4 : 3) : (j === 5 ? 2.8 : 1.8))); }
  post(T, cx - 3, ridge - 16, cx + 3, ridge + 4, { b: 2.6 }); block(T, cx - 5, ridge - 20, cx + 5, ridge - 16, OK, 3);
  // the great doors stood open: the dark doorway with its head beam; inside, a wooden bell pattern on its stool; the two leaves folded back flat on the front
  const dx0 = cx - 52, dx1 = cx + 30, dy = yb - 104; for (let y = dy; y < yb - 10; y++) for (let x = dx0; x < dx1; x++) T.px(x, y, at(Dp, y > yb - 26 ? 1 : 0.4));
  block(T, dx0 + 18, yb - 22, dx0 + 64, yb - 16, OK, 1.6); bell(T, dx0 + 41, yb - 22, 58, { kind: 'wood', seed: 9, canons: false, b: 1.8 });
  beam(T, dx0 - 6, dy - 8, dx1 + 6, dy, { b: 2.6, seed: 9 }); for (const [x, s] of [[dx0 - 30, -1], [dx1 + 2, 1]]) K.boards(T, x, dy + 2, x + 28, yb - 12, { b: s > 0 ? 2.8 : 2, seed: 74 + s, battens: [dy + 14, yb - 34], lens: [6, 7] });
  // the loft door over them, shut, the hoist beam out over it with its pulley and the rope down
  K.boards(T, cx - 14, eave - 22, cx + 14, eave + 2, { b: 2.6, seed: 76, lens: [6, 7] }); block(T, cx - 17, eave + 2, cx + 17, eave + 6, OK, 2.8);
  beam(T, cx - 4, eave - 32, cx + 46, eave - 25, { b: 2.8, seed: 3 }); pulley(T, cx + 40, eave - 20, 4, { b: 2.4 }); for (let y = eave - 16; y < dy - 12; y++) T.px(cx + 44, y, at(Rg, (y >> 1) & 1 ? 3 : 2)); block(T, cx + 41, dy - 12, cx + 48, dy - 8, IR, 2.4);
  // the window at the right: its frame, the shutter propped out under it on a stay
  for (let y = 146; y < 176; y++) for (let x = 236; x < 266; x++) T.px(x, y, at(Dp, y < 158 ? 1 : 0.6)); for (const x of [232, 266]) post(T, x, 142, x + 4, 180, { b: 2.6 }); block(T, 230, 178, 272, 182, OK, 3); block(T, 230, 140, 272, 144, OK, 2.6); T.vline(250, 146, 176, at(OK, 2.6));
  // strickle boards leaned against the front, unlike sizes
  K.strickleBoard(T, 280, yb - 10, 118, { k: 18 }); K.strickleBoard(T, 8, yb - 10, 70, { k: 12, b: 2.4 });
});

// ---- the cooling pit: a bell cast and left to cool under sand. The pit's brick kerb with its coping, the sand mounded over the bell with only its crown and
// canons out, the sheerlegs over it with the chain already hooked into the canons for the lift; shovels stood in the sand, a riddle leant on the kerb
const coolingPit = () => mk(340, 228, (T, W, H) => { const yb = H - 1, cx = 170;
  // the sheerlegs: two raking legs to a head (the back leg behind), the block, the chain down to the canons
  strut(T, cx + 70, yb - 20, cx + 4, 10, 6, { b: 1.8 }); strut(T, cx - 96, yb - 2, cx - 2, 12, 7, { b: 2.3 }); strut(T, cx + 98, yb - 2, cx + 2, 12, 7, { b: 2.5 }); block(T, cx - 8, 4, cx + 8, 18, IR, 2.2); pulley(T, cx, 24, 5, { b: 2.4 });
  // the bell, its crown out of the sand; the chain from the block to its canons, a shackle
  const g = bell(T, cx, yb - 18, 96, { kind: 'bronze', seed: 15, b: 2 }); chainV(T, cx, 30, g.top - 10); block(T, cx - 4, g.top - 12, cx + 5, g.top - 8, IR, 2.6);
  // the sand mounded over it up to its shoulder
  const tops = sandHeap(T, cx, yb - 20, 256, 70, { seed: 9, pow: 1.9 }); sandHeap(T, cx - 70, yb - 20, 90, 34, { seed: 12 });
  // the kerb: brick courses with a stone coping, the pit's mouth seen side-on
  firebrick(T, cx - 150, yb - 20, cx + 150, yb + 1, { b: 2.2, seed: 81, ref: yb + 1, ch: 6, lens: [10, 12, 14] }); block(T, cx - 154, yb - 25, cx + 154, yb - 20, St, 3, { lt: 1.2 });
  // shovels stood in the sand, one each side; the riddle leant on the kerb
  for (const [x, l] of [[cx - 92, 40], [cx + 88, 34]]) { const t = tops.find((p) => p[0] === x), y = t ? t[1] : yb - 40; post(T, x, y - l, x + 3, y + 4, { b: 2.6 }); block(T, x - 3, y - l - 4, x + 6, y - l, OK, 2.8); }
  for (let y = -16; y <= 16; y++) for (let x = -6; x <= 6; x++) { const d = (x / 6) ** 2 + (y / 16) ** 2; if (d > 1) continue; T.px(cx + 166 + x + Math.round(y * 0.3), yb - 17 + y, d > 0.6 ? at(OK, x > 0 ? 3.4 : 2.2) : at(IR, (x + y) & 1 ? 1.2 : 0.6)); }
});

// ---- the bell-founder's arch (the founders' device): a bell gable. A solid base of toasted firebrick on a stone plinth, a relief panel let into it (a
// bell between two strickle boards, the device; no letters), and over it the gable wall pierced by one round-headed arch in which a cast bell hangs on its
// headstock; stepped shoulders, the coping, and a finial at the apex turned like a bell
const foundersArch = () => mk(270, 344, (T, W, H) => { const yb = H - 1, cx = 130, x0 = 46, x1 = 214, base = yb - 92, ap = 34;
  block(T, x0 - 12, yb - 12, x1 + 12, yb + 1, St, 2.4, { lt: 1.4 });
  // the base and the gable wall: toasted firebrick; the gable's stepped shoulders
  const prof = (y) => (y > base - 120 ? [x0, x1] : y > base - 170 ? [x0 + 24, x1 - 24] : [Math.round(cx - 34 + (base - 170 - y) * 0.45), Math.round(cx + 34 - (base - 170 - y) * 0.45)]);
  for (let y = ap; y < yb - 12; y++) { const [a, b] = prof(y); if (b - a < 4) continue; firebrick(T, a, y, b, y + 1, { b: 2.3, seed: 91, ref: yb - 12, toast: 0.8, ch: 7, lens: [12, 14, 16] }); T.px(b - 1, y, at(TB, 4.4)); T.px(a, y, at(TB, 1)); }
  // stone coping on each step and up the gable's slopes
  for (const [a, b, y] of [[x0 - 3, x0 + 26, base - 124], [x1 - 26, x1 + 3, base - 124], [x0 + 21, x0 + 30, base - 174], [x1 - 30, x1 - 21, base - 174]]) block(T, a, y, b, y + 5, St, 3.2, { lt: 1.3 });
  for (let y = ap; y < base - 170; y++) { const [a, b] = prof(y); for (let j = 0; j < 4; j++) { T.px(a + j, y, at(St, j === 0 ? 2 : 3)); T.px(b - 1 - j, y, at(St, j === 0 ? 4.6 : 3.4)); } }
  // the finial: a stone post with a small bell turned on it
  block(T, cx - 4, ap - 14, cx + 4, ap + 2, St, 3, { lt: 1.4 }); bell(T, cx, ap - 14, 12, { kind: 'old', seed: 3, canons: false, b: 2.2 });
  // the base: the plinth course, a string course over it, the relief panel (a bell between two strickle boards, raised and lit)
  block(T, x0 - 4, base - 6, x1 + 4, base, St, 3.2, { lt: 1.4 }); block(T, x0 - 6, yb - 24, x1 + 6, yb - 12, St, 2.6, { lt: 1.2 });
  block(T, cx - 36, base + 16, cx + 36, base + 60, St, 2.4, { lt: 0.6 }); K.shade(T, cx - 35, base + 17, cx + 35, base + 20, 1);
  bell(T, cx, base + 56, 32, { kind: 'old', seed: 7, b: 2.4 }); K.strickleBoard(T, cx - 30, base + 56, 34, { k: 8, b: 2.6 }); for (let y = base + 22; y < base + 56; y++) { const t = (y - (base + 22)) / 34, w = 4 + Math.round(K.bellF(t) * 8); for (let x = cx + 30 - w; x < cx + 30; x++) T.px(x, y, at(OK, 2.6 + (x === cx + 29 ? 1 : 0))); }
  // the arch in the gable: the opening (left clear: whatever stands behind shows through), its stone ring, the impost blocks; the bell on its headstock inside, the stock's gudgeons
  // in the jambs
  const ays = base - 150, ahw = 34; const open = hole(T, cx, ays, ahw, base - 12, Dp[0]); for (let y = ays - ahw - 1; y < base - 12; y++) for (let x = cx - ahw - 1; x <= cx + ahw + 1; x++) if (open(x, y)) T.d[y * T.w + x] = 0; archRing(T, cx, ays, ahw, 9, { b: 3.2 }); for (const s of [-1, 1]) block(T, Math.round(cx + s * ahw) - (s < 0 ? 6 : 0), ays - 2, Math.round(cx + s * ahw) + (s < 0 ? 0 : 6), ays + 4, St, 3.4, { lt: 1.2 });
  block(T, cx - ahw - 2, base - 14, cx + ahw + 2, base - 8, St, 3.4, { lt: 1.4 });
  headstock(T, cx, ays + 4, ahw * 2 + 6, { h: 9, b: 2.4, drop: 8 }); bell(T, cx, ays + 14 + 72, 72, { kind: 'bronze', seed: 21, b: 2.1 });
});

export const ITEMS = [
  { k: 'fob_loam_mill', title: 'The loam mill: an iron pan on its brick plinth with two edge runners, the king shaft, crown wheel and pinion off the line shaft, a barrow tipping loam into the pan from its staging, the water tub, a hair bale', paint: loamMillObj },
  { k: 'fob_pattern_shop', title: 'The pattern shop front: an oak-boarded gable on a firebrick sill, the great doors stood open on a wooden bell pattern, the loft door and its hoist, a shuttered window, strickle boards leaned on the front', paint: patternShopObj },
  { k: 'fob_cooling_pit', title: "The cooling pit: a new bell buried to its shoulder in sand inside the pit's brick kerb, the sheerlegs over it with the chain hooked into its canons, shovels stood in the sand, a riddle", paint: coolingPit },
  { k: 'fob_founders_arch', title: "The bell-founder's arch: a bell gable of toasted firebrick on a stone plinth, a bell hung in its round arch, stepped shoulders and a bell finial, the device (a bell between two strickle boards) in relief on its base", paint: foundersArch },
];

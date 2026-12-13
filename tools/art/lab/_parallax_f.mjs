// The Alchemist's Laboratory parallax, part f: silhouettes 31 sil_athanors .. 36 sil_bat_rafters (roster: see _parallax_a.mjs). Flat dark tones, alpha above, a lit rim.
import { Tx, W, at, hash, cl, E, lit, Dp, Ir, hv, sRect, sPoly, sDisc, sEll, sLine, sTube, sFinish, sGlow, SB, K } from './_parallax_kit.mjs';

export function silAthanors() { const H = 224, T = new Tx(H), FL = 222;
  // beehive athanor domes with a mouth, a flue stub and a vent cap; a stepped tower with a crown behind them
  const tower = (cx, w, h) => { for (let k = 0; k < 4; k++) sRect(T, cx - (w >> 1) + k * 3, FL - h + k * (h / 4 | 0) * 0, w - k * 6, h, SB - 0.3 + k * 0.0); };
  for (const [cx, w, h] of [[118, 44, 190], [350, 36, 170]]) { sRect(T, cx - (w >> 1), FL - h, w, h, 1.9); sRect(T, cx - (w >> 1) - 4, FL - h, w + 8, 6, 2.4); sRect(T, cx - (w >> 1) - 3, FL - h + 40, w + 6, 4, 2.4); sRect(T, cx - (w >> 1) - 3, FL - h + 90, w + 6, 4, 2.4); sPoly(T, [[cx - 10, FL - h - 22], [cx + 10, FL - h - 22], [cx + 14, FL - h], [cx - 14, FL - h]], 2.2); sRect(T, cx - 3, FL - h - 40, 6, 20, 2.4); for (let y = FL - h + 12; y < FL - 30; y += 36) sGlow(T, cx - 2, y, 4, 6, 0.8); }
  const dome = (cx, r, hh) => { for (let y = 0; y < hh; y++) { const t = y / hh, hw = Math.round(r * Math.sqrt(1 - Math.pow(1 - t, 2.2))); for (let x = -hw; x <= hw; x++) T.px(cx + x, FL - hh + y, at(Dp, SB + (x > hw * 0.5 ? 0.5 : x < -hw * 0.5 ? -0.4 : 0))); }
    sRect(T, cx - r - 3, FL - 6, 2 * r + 7, 6, SB + 0.2); sRect(T, cx - 4, FL - hh - 14, 9, 16, SB + 0.3); sRect(T, cx - 7, FL - hh - 17, 15, 4, SB + 0.6); sPoly(T, [[cx + r - 6, FL - 22], [cx + r + 22, FL - 40], [cx + r + 26, FL - 36], [cx + r - 2, FL - 18]], SB + 0.3);
    // the mouth: a small arch with a glow
    sRect(T, cx - 9, FL - 22, 18, 16, 1.2); sRect(T, cx - 7, FL - 20, 14, 12, 0.4); sGlow(T, cx - 4, FL - 14, 8, 6, 1.4); };
  dome(52, 40, 90); dome(196, 30, 70); dome(274, 44, 100); dome(430, 38, 84); dome(500, 22, 54);
  sFinish(T); return T; }

export function silRetortRack() { const H = 192, T = new Tx(H), FL = 190;
  // iron A-frames with a cross-rail; retorts hang by their necks from hooks, bulbs down; flasks drain mouth-down on a peg board
  for (const cx of [90, 300]) { const w = 110; sLine(T, cx - w / 2, FL, cx - 4, 10, 4, SB - 0.1); sLine(T, cx + w / 2, FL, cx + 4, 10, 4, SB - 0.1); sRect(T, cx - 6, 8, 13, 5, SB + 0.4); sRect(T, cx - w / 2 + 14, 44, w - 28, 5, SB + 0.3); sRect(T, cx - w / 2 + 6, 130, w - 12, 5, SB + 0.3);
    for (let q = 0; q < 4; q++) { const hx = cx - 36 + q * 24; sRect(T, hx, 49, 2, 7, SB + 0.5); sTube(T, [[hx + 1, 56], [hx + 1, 62], [hx + 9, 68]], 3); sDisc(T, hx + 9, 82, 13 + (q & 1) * 2); sRect(T, hx - 2, 62, 8, 3, SB); }
    for (let q = 0; q < 4; q++) { const hx = cx - 36 + q * 24; sRect(T, hx - 1, 135, 3, 6, SB + 0.5); sDisc(T, hx, 156, 11 + (q % 3)); sRect(T, hx - 2, 141, 5, 8, SB); } }
  // a peg board of inverted flasks and a drying line with a cloth
  sRect(T, 400, 50, 100, 100, 1.9); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x = 412 + c * 22, y = 62 + r * 30; sRect(T, x, y - 8, 2, 8, SB + 0.5); sRect(T, x - 2, y, 6, 6, SB); sDisc(T, x + 1, y + 14, 8); }
  sLine(T, 160, 24, 250, 36, 1); sPoly(T, [[196, 29], [222, 32], [226, 70], [200, 64]], SB - 0.2);
  sFinish(T); return T; }

export function silCranes() { const H = 224, T = new Tx(H), FL = 222;
  // jib cranes: a post, a horizontal arm, a diagonal brace, a chain and hook, a cauldron on its bail with ears and three feet
  const crane = (px, h, arm, drop, big) => { sRect(T, px - 4, FL - h, 8, h, SB); sRect(T, px - 12, FL - 6, 24, 6, SB + 0.3); sRect(T, px - 5, FL - h - 6, 10, 6, SB + 0.4); sRect(T, px, FL - h + 8, arm, 6, SB + 0.3); sLine(T, px + 2, FL - h + 56, px + arm * 0.7, FL - h + 14, 3, SB + 0.2); sDisc(T, px + arm - 4, FL - h + 20, 5);
    const hx = px + arm - 4, hy = FL - h + 14; sLine(T, hx, hy, hx, hy + drop, 1); const cy = hy + drop, r = big ? 24 : 16; sPoly(T, [[hx - 10, cy], [hx + 10, cy], [hx + 4, cy - 8], [hx - 4, cy - 8]]);
    sLine(T, hx - r, cy + 8, hx, cy + 2, 1); sLine(T, hx + r, cy + 8, hx, cy + 2, 1); sEll(T, hx, cy + 8 + r - 4, r, r - 2); sRect(T, hx - r - 3, cy + 8, 2 * r + 7, 4, SB + 0.5); sRect(T, hx - r - 6, cy + 10, 6, 6, SB); sRect(T, hx + r, cy + 10, 6, 6, SB); for (const dx of [-r + 4, 0, r - 4]) sRect(T, hx + dx - 2, cy + 8 + 2 * r - 6, 5, 8, SB); };
  crane(60, 170, 100, 24, true); crane(240, 140, 70, 46, false); crane(380, 190, 110, 34, true); crane(500, 120, 40, 40, false);
  sFinish(T); return T; }

export function silWormCoils() { const H = 192, T = new Tx(H), FL = 190;
  // worm-tube condensers: a helical coil of pipe on a stand (parallel slanted strokes), feed pipe entering at the top, outlet at the foot; and hooped tubs
  const coil = (cx, w, turns, y0) => { sRect(T, cx - w - 8, FL - 6, 2 * w + 17, 6, SB + 0.3); for (const dx of [-w - 2, w + 2]) sRect(T, cx + dx - 2, y0 - 6, 5, FL - y0 + 2, SB - 0.2);
    for (let k = 0; k < turns; k++) { const y = y0 + k * 10; sLine(T, cx - w, y, cx + w, y + 5, 3, SB + 0.4); sDisc(T, cx - w, y + 1, 3); sDisc(T, cx + w, y + 6, 3); } sTube(T, [[cx - w, y0 - 2], [cx - w - 10, y0 - 22], [cx - w - 40, y0 - 22]], 4); sTube(T, [[cx + w, y0 + turns * 10 + 2], [cx + w + 6, y0 + turns * 10 + 12]], 4); };
  coil(64, 28, 9, 46); coil(210, 22, 7, 76); coil(486, 30, 10, 34);
  const tub = (cx, w, h) => { sRect(T, cx - (w >> 1), FL - h, w, h, SB); for (const hy of [6, h * 0.5, h - 12]) sRect(T, cx - (w >> 1) - 2, FL - h + hy, w + 4, 4, SB + 0.5); sRect(T, cx - (w >> 1) - 3, FL - h - 3, w + 6, 4, SB + 0.5); sTube(T, [[cx + 6, FL - h], [cx + 6, FL - h - 20], [cx - 20, FL - h - 34]], 5); sRect(T, cx + (w >> 1), FL - 20, 12, 4, SB + 0.4); sRect(T, cx + (w >> 1) + 8, FL - 16, 4, 10, SB + 0.4); };
  tub(150, 54, 74); tub(318, 70, 96); tub(404, 44, 60);
  // the worm in a tub: three pipe ends showing through a lid
  for (const cx of [140, 160]) sRect(T, cx, FL - 80, 3, 8, SB + 0.2); sFinish(T); return T; }

export function silWalkways() { const H = 224, T = new Tx(H), FL = 222;
  // two towers joined by a bridge of two pipes on trestles and a plank catwalk with rails; a ladder up the near tower; glowing slit windows
  const towers = [[40, 56, 190], [330, 64, 206]];
  for (const [cx, w, h] of towers) { sRect(T, cx - (w >> 1), FL - h, w, h, 1.9); sRect(T, cx - (w >> 1) - 4, FL - h, w + 8, 8, 2.5); for (let y = FL - h + 24; y < FL - 20; y += 30) { sRect(T, cx - 14, y, 5, 12, 1.0); sGlow(T, cx - 13, y + 3, 3, 6, 0.9); sRect(T, cx + 8, y, 5, 12, 1.0); } sRect(T, cx - 3, FL - h - 20, 6, 14, SB + 0.4); }
  // the bridge: pipes at y 80 and 90 from tower 1 to tower 2 over trestles
  const x0 = 68, x1 = 298; sRect(T, x0, 78, x1 - x0, 7, SB + 0.4); sRect(T, x0, 90, x1 - x0, 5, SB + 0.2); for (let x = x0 + 20; x < x1 - 10; x += 52) { sRect(T, x, 95, 5, FL - 95 - 0, SB - 0.4); sLine(T, x + 2, 100, x + 26, FL, 2, SB - 0.3); sLine(T, x + 2, 100, x - 22, FL, 2, SB - 0.3); sRect(T, x - 4, 95, 13, 3, SB + 0.5); } for (let x = x0 + 8; x < x1; x += 52) sRect(T, x, 72, 4, 7, SB + 0.5);
  // a plank catwalk on posts with a two-bar rail, between the second tower and a lower platform
  sRect(T, 362, 124, 150, 5, SB + 0.4); sRect(T, 362, 129, 150, 3, SB - 0.3); for (let x = 366; x < 510; x += 26) { sRect(T, x, 129, 5, FL - 129, SB - 0.3); sRect(T, x, 100, 3, 24, SB + 0.5); } sRect(T, 362, 100, 150, 3, SB + 0.5); sRect(T, 362, 112, 150, 2, SB + 0.5);
  // a ladder up the front of the first tower: two rails and rungs every 12
  sRect(T, 78, 120, 3, 102, SB + 0.3); sRect(T, 94, 120, 3, 102, SB + 0.3); for (let y = 126; y < FL; y += 12) sRect(T, 81, y, 13, 2, SB + 0.5);
  sFinish(T); return T; }

// a hanging bat: feet at the top on the rafter, a folded teardrop body, a small head with two ear points below
function bat(T, x, y, s = 1) { sRect(T, x - 1, y, 3, 2, SB + 0.8); const L = Math.round(11 * s); for (let j = 0; j < L; j++) { const hw = Math.max(0, Math.round((j < L * 0.7 ? 1 + Math.sin(j / L * 3.3) * 2.4 * s : 2 - (j - L * 0.7) * 0.5))); for (let i = -hw; i <= hw; i++) T.px(x + i, y + 2 + j, at(Dp, SB + (i > hw * 0.3 ? 0.6 : i < -hw * 0.4 ? -0.4 : 0.1))); } T.px(x - 2, y + 2 + L, at(Dp, SB + 0.4)); T.px(x + 2, y + 2 + L, at(Dp, SB + 0.4)); T.px(x - 2, y + 3 + L, at(Dp, SB)); T.px(x + 2, y + 3 + L, at(Dp, SB)); }
export function silBatRafters() { const H = 192, T = new Tx(H);
  // a roof's rafters seen from within: a ridge beam across, collar beams, diagonal rafters meeting it in the dark, queen posts, a tie
  sRect(T, 0, 6, W, 12, SB + 0.3); sRect(T, 0, 18, W, 3, SB - 0.4);
  for (const cx of [64, 192, 320, 448]) { sLine(T, cx, 18, cx - 56, 112, 7, SB); sLine(T, cx, 18, cx + 56, 112, 7, SB); sRect(T, cx - 40, 66, 81, 6, SB + 0.2); sRect(T, cx - 3, 18, 7, 48, SB); }
  // chains with hooks, a lantern ring, strings of bones
  for (const x of [110, 262, 390]) { for (let y = 21; y < 60 + (x % 5) * 6; y += 3) { sRect(T, x, y, 2, 2, SB + 0.5); } sPoly(T, [[x - 4, 78], [x + 6, 78], [x + 8, 90], [x + 2, 98], [x - 6, 90]].map(([px, py]) => [px, py - 14 + (x % 5) * 6])); }
  for (const x of [24, 150, 296, 360, 482]) { for (let j = 0; j < 7; j++) sDisc(T, x + (j & 1), 28 + j * 7, 3, SB + 0.2); }
  // bats along the ridge and the collar beams: groups of two or three, some larger
  for (const [x, s] of [[20, 1], [32, 1], [96, 1.2], [108, 1], [136, 1], [230, 1.2], [244, 1], [256, 1], [300, 1], [344, 1.2], [356, 1], [420, 1], [432, 1.2], [470, 1], [500, 1]]) bat(T, x, 21, s * 1.5);
  for (const [x, s] of [[46, 1], [60, 1.1], [200, 1], [214, 1], [330, 1.1], [466, 1]]) bat(T, x, 72, s * 1.5);
  sFinish(T); return T; }

// Dukes' Row large B: the peacock topiary, the sundial, the coach lamps on their post, the bay standard (roster in _large_a.mjs).
import { mk, lg, settle, Img, Shape, render, H, cl, idx, lerp, cylTone, LS, CR, GD, GILT, GLINT, BOLE, IR, ST, LIV, PL, LF, GR, BK, WD, FS, HL, DP, BZ, VG, GG, MO, DT, BN, SH, RU,
  YEW, BOX, BAY, LEAD, hl, vl, rc, over, line, blk, lathe, mould, vermic, bossage, chips, mossAt, giltStroke, curlEnd, cscroll, spiral, topiary, cuts, caisse, coachLamp, timber, rod, trail } from './_large_kit.mjs';

// ---------------------------------------------------------------- the peacock topiary in a Versailles caisse
const peacock = () => mk(76, 112, (img) => { const F = 111, cx = 38;
  // the caisse: oak boards in an iron frame, gilt acorn finials, iron corner plates; soil just over the rim
  const { top } = caisse(img, cx, F, { w: 34, h: 27, post: 5, feet: 3, panel: 'boards', R: WD, b: 2, PR: IR, pb: 2, fin: 'acorn', FR: GILT, fb: 1 });
  // a bare stem out of the soil, then the clipped box: a cushion tier, the peacock on it (an egg of a body, a short curved neck, a small head
  // with a beak and a crest of three shoots clipped to beads) and his long clipped train sweeping back and down over the cushion's edge
  rod(img, cx - 1, top, cx - 1, top - 12, 3, BK, 2); hl(img, cx - 3, top - 6, 5, BK[1]);
  const s = new Shape(76, 112), dT = top - 10;
  s.ell(cx, dT - 7, 16, 7.5, 1);
  // the fan: an upright half-disc of clipped box rising behind the body, the rim cut into small scallops
  const fc = [cx - 2, dT - 14], fr = 18, A0 = -Math.PI, A1 = -0.75, NL = 11;
  for (let y = dT - 34; y < dT - 12; y++) for (let x = cx - 22; x < cx + 8; x++) { const dx = x + 0.5 - fc[0], dy = y + 0.5 - fc[1], a = Math.atan2(dy, dx); if (a > A1 || a < A0) continue; const ph = ((a - A0) / (A1 - A0)) * NL, lob = Math.abs(Math.sin(ph * Math.PI)); if (Math.hypot(dx, dy) < fr - 1.6 * (1 - lob)) s.set(x, y, 5); }
  s.ell(cx + 4, dT - 18, 7.5, 6, 2); s.rect(cx - 3, dT - 15, 12, 2, 2);
  s.poly([[cx + 7, dT - 20], [cx + 9, dT - 26], [cx + 9, dT - 30], [cx + 11, dT - 33], [cx + 15, dT - 32], [cx + 14, dT - 27], [cx + 13, dT - 21]], 3);
  s.ell(cx + 13, dT - 34, 3.2, 2.6, 4); s.poly([[cx + 15.5, dT - 35.5], [cx + 19.5, dT - 34], [cx + 15.5, dT - 32.5]], 4);
  topiary(img, s, { 1: { rad: 5 }, 5: { rad: 3, facets: 12, lift: 0.05 }, 2: { rad: 5 }, 3: { rad: 2.5 }, 4: { rad: 2 } }, BOX, { seed: 11, sprigs: [[cx - 15, dT - 3, -1, 0.6, 3]] });
  // the fan's ribs: radial cuts in shade from the body to the scallops, each lit on its east lip; an eye cut near the rim between ribs
  for (let k = 1; k < NL; k++) { const a = A0 + ((k) / NL) * (A1 - A0); for (let r = 7; r < fr - 1.4; r += 0.5) { const x = Math.floor(fc[0] + Math.cos(a) * r), y = Math.floor(fc[1] + Math.sin(a) * r); if (s.get(x, y) === 5) { img.px(x, y, BOX[1]); if (s.get(x + 1, y) === 5 && k % 2 === 0) img.px(x + 1, y, BOX[3]); } } }
  for (let k = 0; k < NL; k += 2) { const a = A0 + ((k + 0.5) / NL) * (A1 - A0), x = Math.floor(fc[0] + Math.cos(a) * (fr - 5)), y = Math.floor(fc[1] + Math.sin(a) * (fr - 5)); if (s.get(x, y) === 5 && s.get(x + 1, y + 1) === 5) { img.px(x, y, BOX[0]); img.px(x + 1, y, BOX[1]); img.px(x, y + 1, BOX[4]); } }
  // the body stands proud of the fan: a crease in shade round its back
  for (let y = dT - 26; y < dT - 12; y++) for (let x = cx - 6; x < cx + 6; x++) if (s.get(x, y) === 5 && (s.get(x + 1, y) === 2 || s.get(x + 1, y) === 3)) img.px(x, y, BOX[0]);
  for (const [dx, h] of [[-2, 5], [0, 7], [2, 5]]) { const x = cx + 12 + dx; for (let j = 1; j < h; j++) img.px(x + (j > 3 ? Math.sign(dx) : 0), dT - 36 - j, BK[3]); const bx = x + (h > 3 ? Math.sign(dx) : 0), by = dT - 36 - h; rc(img, bx - 1, by - 1, 3, 2, BOX[3]); img.px(bx + 1, by - 1, BOX[4]); }
  img.px(cx + 14, dT - 35, BOX[0]);                                                         // the eye, a deep cut
  // the drum's base: fresh stubs where the gardener cut it last; clippings caught on the rim
  cuts(img, [[cx + 9, dT - 11], [cx - 8, dT - 4]]);
});

// ---------------------------------------------------------------- the sundial on a baluster
const sundial = () => mk(64, 76, (img) => { const F = 75, cx = 32;
  // two round steps of honey stone (seen square: a tread and a riser each), lichen on the lower tread
  for (const [w, y, h] of [[48, F - 7, 7], [36, F - 14, 7]]) { const x0 = cx - w / 2; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; let t = 4 + (j === 0 ? 2 : j === 1 ? 1 : 0) + (j > 1 ? cylTone(u) * 0.5 : 0) - (j === h - 1 ? 1 : 0); img.px(x0 + i, y + j, idx(LS, Math.round(t))); } }
  for (const [x, w] of [[cx - 22, 4], [cx + 9, 3]]) { hl(img, x, F - 7, w, BN[1]); hl(img, x + 1, F - 6, w - 1, VG[1]); }
  chips(img, [[cx + 14, F - 4, 3], [cx - 11, F - 11]], LS, 4);
  // the baluster: a square plinth, a turned vase (belly low, a slender neck, a ring), a square cap
  const B = F - 14;
  mould(img, cx - 8, B - 4, 16, 'TFFd', LS, 4);
  lathe(img, cx, [[B - 34, 4], [B - 32, 3], [B - 30, 3], [B - 29, 4.2], [B - 27, 3.4], [B - 22, 3.6], [B - 16, 5.6], [B - 11, 7.4], [B - 8, 7], [B - 6, 5], [B - 5, 6], [B - 4, 6]], LS, 4, { smooth: true });
  mould(img, cx - 8, B - 38, 16, 'TFfd', LS, 4);
  // verdigris washed down the cap and the neck from the bronze, in two runs
  for (const [x, l] of [[cx + 3, 9], [cx - 5, 4]]) for (let j = 0; j < l; j++) { over(img, x, B - 37 + j, VG[j > l - 3 ? 0 : 1]); if (j < l - 3) over(img, x + 1, B - 37 + j, VG[1]); }
  // the dial: a bronze plate edge-on, a moulded rim; the gnomon: its style rises from the dial centre to the north (left) at the latitude,
  // the sloped edge facing the moon, a scroll pierced in its web; its shadow lies on the plate to the west
  const D = B - 39; for (let i = -11; i <= 11; i++) { img.px(cx + i, D, idx(BZ, 4 + (i > 6 ? 1 : 0))); img.px(cx + i, D + 1, idx(BZ, 2)); }
  for (let i = -10; i <= 2; i++) img.px(cx + i, D - 1, idx(BZ, 1));
  const gx0 = cx - 7, gx1 = cx + 5, gh = 11;
  for (let x = gx0; x <= gx1; x++) { const hgt = Math.round(gh * (gx1 - x) / (gx1 - gx0)); for (let j = 1; j <= hgt; j++) { const y = D - j, edge = j === hgt; img.px(x, y, edge ? GILT[x > cx - 4 ? 3 : 2] : x === gx0 ? BZ[2] : BZ[3]); } }
  for (let j = 1; j <= gh; j++) img.px(gx0 - 1, D - j, BZ[2]);
  for (const [x, y] of [[cx - 4, D - 4], [cx - 3, D - 4], [cx - 4, D - 5], [cx - 2, D - 3], [cx - 1, D - 3]]) img.px(x, y, 0);   // the pierced scroll
  img.px(cx - 3, D - 5, BZ[4]); img.px(cx - 5, D - 3, BZ[4]);
  settle(img, [[LS, LS, 1]]);                                  // the honey stone a step under Straker (a body's mean at most 80)
});

// ---------------------------------------------------------------- the coach lamps on their post
const coachPost = () => mk(64, 108, (img) => { const F = 107, cx = 32;
  // a honey pedestal: base, a chamfered die, a cap
  mould(img, cx - 10, F - 4, 20, 'tFFf', LS, 4);
  for (let j = F - 20; j < F - 4; j++) for (let i = 0; i < 16; i++) { const ch = (i === 0 || i === 15) && (j === F - 20 || j === F - 5); if (ch) continue; img.px(cx - 8 + i, j, idx(LS, 4 + (i === 15 ? 1 : i === 0 ? -1 : 0) + (i === 1 ? -1 : i === 14 ? 1 : 0))); }
  chips(img, [[cx - 5, F - 9], [cx + 4, F - 16, 3]], LS, 4);
  mould(img, cx - 10, F - 24, 20, 'TFd', LS, 4);
  // the cast standard: a gilt acanthus collar, a fluted shaft tapering 7 -> 5, a gilt ring at mid height, a capital
  const S0 = F - 24, S1 = F - 66;
  lathe(img, cx, [[S0 - 6, 4], [S0 - 4, 5], [S0 - 2, 6], [S0, 6.5]], GILT, 1, { tone: (x) => ((x - cx + 20) % 3 === 0 ? -1 : 0) });
  lathe(img, cx, [[S1 + 6, 2.6], [S0 - 6, 3.6]], IR, 2, { tone: (x, y, u) => (u > 0.3 && u < 0.85 && Math.round((x - cx + 20)) % 2 === 0 ? -1 : 0) });
  lathe(img, cx, [[F - 48, 3.2], [F - 47, 4], [F - 46, 4], [F - 45, 3]], GILT, 1);
  lathe(img, cx, [[S1, 3], [S1 + 2, 4.5], [S1 + 4, 3.5], [S1 + 6, 3]], IR, 2);
  // the cross-arm: an iron bar with a scrolled bracket under each side, and a gilt pineapple finial over the post
  const A = S1 - 1; for (let x = cx - 19; x <= cx + 19; x++) { img.px(x, A, IR[x > cx ? 4 : 3]); img.px(x, A + 1, IR[2]); img.px(x, A + 2, IR[1]); }
  for (const sd of [-1, 1]) { giltStroke(img, curlEnd([[cx + sd * 3, A + 10], [cx + sd * 7, A + 7], [cx + sd * 12, A + 4], [cx + sd * 16, A + 3]], 2, 0.8, 0.3), 1, IR, 2);
    giltStroke(img, curlEnd([[cx + sd * 3, A + 10], [cx + sd * 5, A + 13], [cx + sd * 7, A + 13]], 1.5, 0.9, 0.3), 1, IR, 2); }
  lathe(img, cx, [[A - 10, 0.6], [A - 9, 1.6], [A - 7, 2.6], [A - 4, 2.8], [A - 3, 1.4], [A - 2, 2.4], [A - 1, 2]], GILT, 1, { tone: (x, y) => ((x + y) % 3 === 0 ? -1 : 0) });
  // the lamps on the arm's ends: the east one lit (flame at 78 over the floor), the west one cold, a pane cracked
  const fl = coachLamp(img, cx + 16, A - 1, { lit: true, w: 11, h: 14 });
  coachLamp(img, cx - 16, A - 1, { lit: false, w: 11, h: 14, crack: true });
  img.px(cx + 17, A - 30, GLINT);
  // weather: soot over the lit lamp's chimney is never baked (the engine's light); the post greened at its collar
  mossAt(img, cx - 9, F - 24, 4);
  return [fl]; });

// ---------------------------------------------------------------- the bay standard in a Versailles box
const bay = () => mk(60, 94, (img) => { const F = 93, cx = 30;
  // the box: fielded panels painted the livery grey with gilt beads, iron posts, dull gilt ball finials, iron corner plates and the panel hook
  const { top } = caisse(img, cx, F, { w: 30, h: 24, post: 4, feet: 3, panel: 'field', R: LIV, b: 4, gilt: true, PR: IR, pb: 2, fin: 'ball', FR: GILT, fb: 1 });
  // the stem: clean bark, a little crooked, tied to a cane with two raffia ties
  const stem = [[cx, top], [cx, top - 8], [cx + 1, top - 16], [cx, top - 25]];
  const s2 = new Shape(60, 94); s2.curve(stem, 1, 3, 30); render(img, s2, { 1: { R: BK, b: 2, mode: 'cyl' } });
  for (let j = top; j > top - 27; j--) img.px(cx + 3, j, j % 6 === 0 ? WD[3] : WD[4]);
  for (const y of [top - 8, top - 18]) { hl(img, cx - 1, y, 5, CR[2]); img.px(cx + 3, y, CR[3]); img.px(cx - 1, y + 1, CR[1]); }
  // the head: a clipped ball of bay, glossy (a cool sheen on the lit leaves), a few leaves standing proud where it wants cutting
  const s = new Shape(60, 94); s.ell(cx + 0.5, top - 38, 13, 13, 1);
  topiary(img, s, { 1: { rad: 12, facets: 8 } }, BAY, { seed: 13, tips: 0.55, sprigs: [[cx + 8, top - 50, 1, -1, 3], [cx - 12, top - 46, -1, -0.6, 3]] });
  for (let k = 0; k < 14; k++) { const a = -0.3 - k * 0.27, r = 8 + (k % 3), x = Math.round(cx + Math.cos(a) * r), y = Math.round(top - 38 + Math.sin(a) * r); if (H(k, 2, 3) > 0.45) { img.px(x, y, GR[5]); img.px(x + 1, y, GR[4]); } }
});

export const ITEMS = [
  lg('lg_peacock_topiary', 'box peacock topiary in a Versailles caisse', 'floor', peacock),
  lg('lg_sundial', 'bronze sundial on a honey baluster and steps', 'floor', sundial),
  lg('lg_coach_lamps', 'a pair of coach lamps on a cast-iron post', 'floor', coachPost),
  lg('lg_bay_standard', 'bay standard in a Versailles box', 'floor', bay),
];

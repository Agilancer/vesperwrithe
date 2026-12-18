// The Gallery of Mirrors scenery: CEILING pieces (sc_, hung from the top row by a rose, eye or hook that is screwed into the vault; no taller
// than 100; the engine keeps 96 px clear under them). Kit: _scenery_kit2.mjs. Every hung piece ends in ONE tail.
//  sc_bowl_lamp      Cut-glass bowl lamp         27x72  a silver rose, a chain, a bell-shaped canopy (the castle's device) and three fine chains to a
//                                                        bowl of cut glass with a silver rim; a lamp in it under a glass chimney (flame); a few drops, one pendeloque
//  sc_mirror_ball    Mirror ball                 23x60  a ball faced in little squares of mirror in rows (each tile its own tilt to the light, some lost to
//                                                        the plaster), on a swivel and a silver chain from a ceiling eye; a finial under it
//  sc_drop_festoon   Festoon of drops            62x34  a swag of crystal buttons on silver wire between two hooks in the vault, sagging, one pear drop at the low point
//  sc_crape_tail     Crape cascade               30x63  a pole end on a silver hanger from the vault, black crape over it falling in a cascade of pleats,
//                                                        its hem stepping down to one long point
//  sc_gas_pendant    Gas pendant                 20x71  a rigid silver gas pipe from a rose, a ball swivel, the cock with its key out east, a small smoke bell
//                                                        (the castle's device), an open-necked globe of smoked glass round the burner alight in it; a short drop
//  sc_glass_hoist    Plate on the hoist          37x85  the silvering shop's hoist: a ceiling hook, a pulley block, a spreader and rope slings round a
//                                                        new mirror plate padded with felt at its edges; the hauling fall tied off in a knot
//  sc_empty_rose     The empty chandelier hook   30x39  a silvered plaster rose, the great iron hook the chandelier hung from, a length of chain snapped
//                                                        at its last link, one drop still caught on it
import { Img, mk, item, over, block, screw, ring, link, chain, chainS, ceilEye, hook, cord, path, flameStub, solid, ball, lathe, moulding, mouldingRing, profile, mirror,
  foldTone, crimp, segD, circD, ellD, boxD, smin, vn, keepClusters, step, stepAt, shade, drop, button, H, idx, cl, frac, lerp, clamp, LX, LY,
  OL, SV, LQ, MG, CY, CR, FX, VL, SK, ST, MB, I, WD, BK, DP, FL, MO, MS, GL, PO, HL, LM, CRM, RB, RG, DT, HR, SH, HM, WX } from './_scenery_kit2.mjs';
const L3 = (() => { const v = [0.5, -0.66, 0.56], l = Math.hypot(...v); return v.map((c) => c / l); })();

// a ceiling rose seen side-on: a shallow lobed band under the vault (w wide), a boss hanging from its middle; returns the y under the boss
function rose(img, cx, w = 13, R = SV) { for (let x = Math.round(cx - w / 2); x < Math.round(cx + w / 2); x++) { const u = (x + 0.5 - (cx - w / 2)) / w; img.px(x, 0, idx(R, 3 + (u > 0.6 ? 2 : 1))); img.px(x, 1, idx(R, 3 + (u > 0.7 ? 1 : 0)));
    if (frac(u * 5) > 0.25) img.px(x, 2, idx(R, u > 0.65 ? 4 : 2)); }
  lathe(img, cx, 3, [[0, 2.2], [1, 1.8], [2, 1.0]], R, 3); return 6; }

// ------------------------------------------------------------ sc_bowl_lamp
// a hanging lamp of the gallery: a silver rose, a chain, a canopy cast as a small bell (the castle's device) from whose lip three fine chains
// fall to the rim of a bowl of cut glass (diamond cuts, dull, lit on its upper right); a burner sits in the bowl and its glass chimney stands up
// out of it with the flame inside; one pendeloque hangs under the bowl's foot
const bowlLamp = () => mk(30, 72, (img) => { const cx = 15;
  const y0 = rose(img, cx); const yc = chain(img, cx, y0, 30, { s: 5, b: 4 });
  // the bell canopy
  lathe(img, cx, yc, [[0, 1.2], [1, 2.4], [2, 3.0], [4, 3.2], [6, 3.6], [7, 4.6], [8, 5.0]], SV, 4); const ly = yc + 8;
  // the three chains to the rim (fine, after the bowl so they lie over the rim's loops)
  const rimY = ly + 18, bx0 = cx - 11, bx1 = cx + 11;
  // the bowl: a half-ellipse of cut glass under a silver rim band; diamond cuts in two tones, the east side lit
  for (let y = rimY + 2; y <= rimY + 11; y++) for (let x = bx0; x <= bx1; x++) { const u = (x + 0.5 - cx) / 11, v = (y - rimY - 1.5) / 9.5; if (u * u + v * v > 1) continue;
    const d1 = frac((x + y) / 4), d2 = frac((x - y) / 4), cut = d1 < 0.25 || d2 < 0.25, lit = u > 0.3 && v < 0.6; let t = cut ? 2 : 3; if (lit) t += 1; if (v > 0.8) t -= 1; if (u < -0.75) t -= 1; img.px(x, y, CY[t]); }
  for (let x = bx0 - 1; x <= bx1 + 1; x++) { const u = (x - bx0) / (bx1 - bx0); img.px(x, rimY, SV[u > 0.7 ? 6 : u > 0.25 ? 5 : 3]); img.px(x, rimY + 1, SV[u > 0.6 ? 4 : 2]); }
  // the chimney rising out of the bowl, the burner's collar under it
  const gt = rimY - 11; for (let y = gt; y < rimY; y++) { const hw = y < gt + 2 ? 1.6 : y < rimY - 5 ? 2.4 : 1.8; const xa = Math.round(cx - hw), xb = Math.round(cx + hw) - 1;
    for (let x = xa; x <= xb; x++) img.px(x, y, x === xa ? SK[4] : x === xb ? SK[6] : MS[0]); }
  for (let x = cx - 2; x <= cx + 1; x++) img.px(x, gt, SK[x > cx - 1 ? 7 : 5]);
  for (let x = cx - 3; x <= cx + 2; x++) img.px(x, rimY - 1, SV[x > cx ? 5 : 3]);
  // strings of drops from the rim, unequal; the pendeloque under the bowl's foot
  img.px(cx, rimY + 12, SV[3]); img.px(cx, rimY + 13, SV[4]); drop(img, cx, rimY + 14, 1, 2);
  flameStub(img, cx, gt + 3);
  return [[cx, gt + 3]]; }, (img) => { const cx = 15, top = [cx, 38], rimY = 56;
  for (const [x1, b] of [[cx - 10, 4], [cx + 10, 5], [cx - 4, 3]]) { const n = Math.max(2, Math.round(Math.hypot(x1 - top[0], rimY - top[1]))); for (let i = 1; i < n; i++) { const t = i / n; img.px(Math.round(top[0] + (x1 - top[0]) * t), Math.round(top[1] + (rimY - top[1]) * t), SV[(i % 2) ? b - 2 : b]); } } });

// ------------------------------------------------------------ sc_mirror_ball
// (round 1: the sphere redrawn by the LARGE builder; the faceted ball read as a dance hall's) a silvered glass ball: a smooth sphere in three
// hard bands (its lit cap upper right, its body, its shade lower left), the room drawn round on it: an arched window bowed round on the lit cap and the
// floor's dark band curving under; on a swivel collar and a silver chain from an iron eye in the vault; a turned finial under it
const mirrorBall = () => mk(25, 60, (img) => { const cx = 12.5, cy = 46, r = 10.2;
  const y0 = ceilEye(img, Math.floor(cx), 9, I); const yc = chain(img, Math.floor(cx) + 0.5, y0, cy - r - 2, { s: 5, b: 4 });
  lathe(img, cx, cy - r - 2.5, [[0, 1.2], [1, 1.8], [2, 2.2]], SV, 4);
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const nx = (x + 0.5 - cx) / r, ny = (y + 0.5 - cy) / r, q = nx * nx + ny * ny; if (q > 1) continue;
    const nz = Math.sqrt(1 - q), l = nx * 0.5 - ny * 0.55 + nz * 0.67, a = nx / (0.45 + nz), b = ny / (0.45 + nz);
    let t = l > 0.74 ? 5 : l > 0.3 ? 4 : 3;
    if (b > 0.2 && b < 0.42) t = 2;                                                                                               // the floor's band, curving
    else if (a > 0.05 && a < 0.62 && b > -0.75 && b < -0.08 && Math.hypot(a - 0.33, b + 0.4) < 0.36) t = Math.abs(a - 0.33) < 0.05 ? 4 : 6; // the window, its bars bowed
    img.px(x, y, MG[t]); }
  lathe(img, cx, cy + r + 0.2, [[0, 1.8], [1, 1.4], [2, 1.8], [3, 1.0], [4, 0.5]], SV, 3);
  return []; });

// ------------------------------------------------------------ sc_drop_festoon
// a festoon of crystal: octagonal buttons and small beads strung on silver wire, hung between two hooks screwed into the vault and sagging in
// a catenary; at the low point one pear drop on a pin (the only tail)
const dropFestoon = () => mk(64, 34, (img) => { const xa = 4, xb = 59, sag = 18;
  for (const hx of [xa, xb]) { block(img, hx - 2, 0, 5, 2, SV, 3, { hi: 1 }); img.px(hx, 2, SV[4]); img.px(hx, 3, SV[3]); img.px(hx + 1, 4, SV[4]); img.px(hx + 1, 5, SV[3]); img.px(hx, 5, SV[2]); }
  const pt = (t) => { const x = lerp(xa, xb, t), u = 2 * t - 1; return [x, 5 + sag * (1 - u * u) - 0.6 * Math.sin(t * Math.PI * 3)]; };
  const P = path(Array.from({ length: 13 }, (_, i) => pt(i / 12)), 0.25); for (const [x, y] of P) img.px(Math.round(x), Math.round(y), SV[3]);
  let next = 3, k = 0; for (const [x, y, s] of P) { if (s < next) continue; if (k % 3 !== 2) button(img, Math.round(x), Math.round(y) - 1, 3); else { img.px(Math.round(x), Math.round(y), CY[5]); img.px(Math.round(x) - 1, Math.round(y), CY[3]); } next = s + (k % 3 === 2 ? 2.6 : 3.6); k++; }
  const [mx, my] = pt(0.5); img.px(Math.round(mx), Math.round(my) + 2, SV[4]); drop(img, Math.round(mx), Math.round(my) + 3, 1, 2);
  return []; });

// ------------------------------------------------------------ sc_crape_tail
// the end of a crape festoon: a short black pole on a silver hanger from the vault, its acorn finial; the crape is thrown over the pole and
// falls on the east in a cascade: pleats laid one over the next, each pleat's lower edge stepping down so the hem runs on the slant to a single
// long point; crimped, the pleats' edges lit where they turn to the light
const crapeTail = () => mk(30, 66, (img) => { const px0 = 2, px1 = 25, py = 9;
  // the hanger: a plate in the vault, a rod down, a ring round the pole
  block(img, 14, 0, 5, 2, SV, 3, { hi: 1 }); for (let y = 2; y < py - 1; y++) { img.px(16, y, SV[3]); img.px(17, y, SV[5]); } ring(img, 16.5, py, 1.6, 2.8, SV, 4);
  // the crape over the pole: a gathered roll along the pole's top, then the cascade
  // pleat edges sway a little down their length (no two alike); the hem steps down pleat by pleat, each pleat's own hem rising a little
  // to its east edge, so the slant runs in a zigzag to the one long point
  const E = [0, 5, 8.5, 13.5, 17, 24], sw = (k, y) => k === 0 || k === 5 ? 0 : Math.sin(y / (7 + k * 1.7) + k * 1.3) * (0.6 + k * 0.15);
  const pleatAt = (x, y) => { const r = x - px0; for (let k = 0; k < 5; k++) if (r >= E[k] + sw(k, y) && r < E[k + 1] + sw(k + 1, y)) return k; return -1; };
  const hemY = (x) => { const k = Math.max(0, pleatAt(x, 40)), u = (x - px0 - E[k]) / (E[k + 1] - E[k]); return 26 + E[k] * 1.62 + (E[k + 1] - E[k]) * 1.62 * 0.35 + (0.5 - u) * 2.2 + u * (E[k + 1] - E[k]) * 0.9; };
  const inC = (x, y) => x >= px0 && x <= px1 && y >= py - 2 && y <= hemY(x) && !(y < py + 2 && (x < px0 + 1 || x > px1 - 1));
  for (let y = 0; y < 66; y++) for (let x = 0; x < 30; x++) { if (!inC(x, y)) continue; const k = pleatAt(x, y), e0 = E[k] + sw(k, y), e1 = E[k + 1] + sw(k + 1, y), u = (x - px0 - e0) / (e1 - e0);
    let t = 2 + (u < 0.18 ? -1 : u < 0.55 ? 0 : u < 0.8 ? 1 : 0);
    if (y < py + 1) t = 2 + (y === py - 2 ? (x > 18 ? 2 : 1) : 0); if (y > hemY(x) - 2) t = y > hemY(x) - 1 ? 1 : 3; img.px(x, y, idx(CR, t)); }
  // each pleat's edge lies over the next: a dark line down it, a lit lip on its east side near the hem
  for (let k = 1; k < 5; k++) for (let y = py + 2; y < 66; y++) { const x = Math.round(px0 + E[k] + sw(k, y)); if (!inC(x, y) || y >= hemY(x) - 1) continue; img.px(x, y, CR[0]); if (inC(x + 1, y) && y > hemY(x) - 8) img.px(x + 1, y, CR[3]); }
  crimp(img, inC, px0, py + 2, px1, 64, CR, 9);
  // the pole: a short length out of the cloth's west edge and an acorn finial on its east end
  for (let x = 0; x <= 2; x++) { img.px(x, py - 1, LQ[4]); img.px(x, py, LQ[2]); img.px(x, py + 1, LQ[1]); }
  lathe(img, 27.5, py - 3, [[0, 0.6], [1, 1.6], [3, 2.1], [4, 1.8], [5, 1.0], [6, 1.6], [7, 1.0]], SV, 4);
  return []; });

// ------------------------------------------------------------ sc_gas_pendant
// a gas pendant of the gallery's last years: a rigid silver pipe from a small rose, a ball swivel under the rose so it hangs true, the gas
// cock with its key turned out to the east; low on the pipe a little smoke bell (the castle's device) to catch the soot, and under it the
// pipe runs down through the crimped, open neck of a wide globe of smoked glass to the burner alight in it; a gallery ring at the globe's
// foot and a short turned drop under it end in one point
const gasPendant = () => mk(22, 78, (img) => { const cx = 11;
  const y0 = rose(img, cx + 0.5, 11);
  ball(img, cx + 0.5, y0 + 1.6, 2.1, SV, 4);
  const pipe = (ya, yb) => { for (let y = ya; y <= yb; y++) { img.px(cx, y, SV[3]); img.px(cx + 1, y, SV[5]); } };
  pipe(y0 + 4, y0 + 44);
  lathe(img, cx + 0.5, y0 + 17, [[0, 1.6], [1, 2.0], [2, 1.6]], SV, 4);                                  // a collar where two lengths join
  // the cock: a barrel on the pipe, its flat key out east with a ball end
  const ky = y0 + 28; for (let y = ky; y < ky + 3; y++) for (let x = cx - 1; x <= cx + 2; x++) img.px(x, y, SV[y === ky ? 5 : x > cx ? 4 : 2]);
  for (let x = cx + 3; x <= cx + 6; x++) { img.px(x, ky + 1, SV[5]); img.px(x, ky + 2, SV[2]); } ball(img, cx + 7.5, ky + 1.8, 1.2, SV, 4);
  // the smoke bell on the pipe
  const sb = y0 + 38; lathe(img, cx + 0.5, sb, [[0, 1.2], [1, 2.0], [3, 2.6], [4, 3.4], [5, 4.0]], SV, 4);
  // the globe: smoked glass, its open neck at the top with a crimped lip, the pipe and burner seen through it, the far wall darker than the
  // near, its east shoulder lit, a hard glint at the upper right
  const gy = y0 + 46, rx = 8.6, ry = 6.6, gc = gy + 6;
  const inG = (x, y) => { const dx = (x + 0.5 - (cx + 1)) / rx, dy = (y + 0.5 - gc) / ry; return dx * dx + dy * dy < 1 && y >= gy; };
  for (let y = gy - 1; y <= gc + ry; y++) for (let x = cx - 9; x <= cx + 11; x++) { if (!inG(x, y)) continue; const dx = x + 0.5 - (cx + 1), dy = y + 0.5 - gc, r = Math.hypot(dx / rx, dy / ry);
    const c = r > 0.8 ? SK[dx > 2 && dy < 2 ? 5 : dx < -3 || dy > 3 ? 1 : 3] : SK[dx > 1 ? 2 : 1]; img.px(x, y, c); }
  // the neck: a crimped lip flaring out round the opening, the far rim seen inside it darker
  for (let x = cx - 4; x <= cx + 5; x++) { const e = x === cx - 4 || x === cx + 5; img.px(x, gy - 1, SV[e ? 3 : (x * 3) % 4 === 0 ? 4 : 5]); img.px(x, gy, e ? SV[2] : SK[0]); }
  for (const x of [cx - 5, cx + 6]) img.px(x, gy - 2, SV[x > cx ? 5 : 3]);
  pipe(gy - 1, gc); for (let x = cx - 1; x <= cx + 2; x++) img.px(x, gc + 1, SV[x > cx ? 4 : 2]);
  for (const [x, y, t] of [[cx + 6, gc - 3, 6], [cx + 7, gc - 2, 5], [cx + 7, gc - 1, 5]]) img.px(x, y, SK[t]);
  // the gallery ring under the globe and a short turned drop
  lathe(img, cx + 0.5, Math.round(gc + ry) - 1, [[0, 3.4], [1, 2.8], [2, 1.6], [3, 2.0], [4, 1.2], [5, 0.6]], SV, 3);
  flameStub(img, cx, gc - 1);
  return [[cx, gc - 1]]; });

// ------------------------------------------------------------ sc_glass_hoist
// the silvering shop's hoist: a hook in the vault, a pulley block (an ash shell bound in iron, its sheave showing), the standing fall down to a
// spreader bar; from the spreader two rope slings down across the face of a new, tall mirror plate and under its foot, felt pads where
// they bear on its edges; the hauling fall comes down
// on the west and is tied off in a knot short of the floor's air
const glassHoist = () => mk(46, 88, (img) => { const cx = 23;
  const y0 = ceilEye(img, cx, 9, I); hook(img, cx - 1, y0, 2, { R: I });
  // the block: an iron strap, the ash shell, the sheave's groove, the axle
  const by = y0 + 6; for (let y = by; y < by + 10; y++) for (let x = cx - 4; x <= cx + 3; x++) { const e = Math.hypot((x + 0.5 - cx) / 4, (y + 0.5 - by - 5) / 5); if (e > 1) continue; img.px(x, y, WD[e > 0.8 ? 1 : x > cx ? 3 : 2]); }
  for (let y = by; y < by + 10; y++) { img.px(cx - 4, y, I[2]); img.px(cx + 3, y, I[3]); } screw(img, cx - 1, by + 4, I, 3);
  // the falls: the standing part to the spreader's hook, the hauling part down the west to a knot
  cord(img, [[cx + 2.5, by + 9], [cx + 2.5, 34]], { w: 2, R: RG, b: 3, lay: 3 });
  cord(img, [[cx - 4.5, by + 6], [cx - 10, 26], [cx - 19.5, 44], [cx - 20.5, 58]], { w: 2, R: RG, b: 2, lay: 3 }); solid(img, (X, Y) => ellD(X, Y, cx - 20.5, 59.5, 1.8, 2), RG, 2, { hw: 1.2 });
  cord(img, [[cx - 20.5, 61], [cx - 21, 65]], { w: 1, R: RG, b: 3 });
  // the spreader bar, its eye; the slings down to the plate's lower corners
  const sy = 35; for (let x = cx - 10; x <= cx + 11; x++) { img.px(x, sy, WD[x > cx + 6 ? 4 : 3]); img.px(x, sy + 1, WD[2]); img.px(x, sy + 2, WD[1]); } ring(img, cx + 2.5, sy - 1, 0.5, 1.6, I, 3);
  const pl0 = cx - 12, pl1 = cx + 12, pt0 = 44, pt1 = 82;
  // the plate: raw glass, bevelled edges, the ghost of the shop in it
  const inP = (x, y) => x >= pl0 && x <= pl1 && y >= pt0 && y <= pt1;
  mirror(img, inP, pl0, pt0, pl1, pt1, { hz: 0.66, win: [0.3, 0.1, 0.16], pil: [0.62, 0.84], fox: 0.08, seed: 15, eastShadow: false, rim: 2, glints: [[pl1 - 4, pt0 + 3, 7], [pl1 - 2, pt0 + 8, 4]] });
  for (let x = pl0; x <= pl1; x++) { img.px(x, pt0, MG[x > cx ? 5 : 4]); img.px(x, pt1, MG[1]); } for (let y = pt0; y <= pt1; y++) { img.px(pl0, y, MG[2]); img.px(pl1, y, MG[5]); }
  // the slings: from the spreader's ends straight down across the plate's face and round under its foot edge, felt pads where they bear on
  // the edges (top and foot)
  for (const x0 of [cx - 7, cx + 8]) { cord(img, [[x0, sy + 3], [x0, pt1 + 1]], { w: 1, R: RG, b: x0 > cx ? 4 : 3, lay: 4 });
    for (const y of [pt0 - 1, pt1]) { img.px(x0 - 1, y, RB[3]); img.px(x0, y, RB[y < pt1 ? 3 : 2]); img.px(x0 + 1, y, RB[2]); } }
  for (let x = cx - 7; x <= cx + 8; x++) img.px(x, pt1 + 1, RG[x > cx ? 3 : 2]);
  return []; });

// ------------------------------------------------------------ sc_empty_rose
// where the great chandelier hung: the ceiling rose of silvered plaster (its acanthus lobes curling down, the silver flaked to the plaster), its
// boss, and the iron hook the chandelier's chain was hung on; a length of that chain still hangs from it, snapped at its last link, which is
// pulled open; one crystal drop is still caught on its wire on the chain
const emptyRose = () => mk(32, 48, (img) => { const cx = 16;
  // the rose seen from the side: a shallow dome of silvered plaster against the vault, a groove round it, then a ring of acanthus leaves
  // curling down and out, each its own width and its own curl, their tips turned up; the silver flaked from the plaster in a few patches
  lathe(img, cx, 0, [[0, 13.5], [1, 13.2], [2, 12.4], [3, 11.0], [4, 9.2], [5, 7.0], [6, 5.0]], SV, 3);
  for (let x = cx - 12; x <= cx + 11; x++) img.px(x, 2, SV[x > cx + 4 ? 2 : 1]);
  // the leaves: [start x, width, drop, curl dir]; each a tongue under the groove, lit on its east face, its tip a lit curl
  const leaves = [[cx - 13, 5, 3, -1], [cx - 8, 4, 4, 1], [cx - 4, 3, 2, 0], [cx + 2, 4, 4, -1], [cx + 6, 6, 3, 1]];
  for (const [x0, w, d, c] of leaves) { for (let i = 0; i < w; i++) { const x = x0 + i, u = (i + 0.5) / w, h = Math.round(d * Math.sin(u * Math.PI) + 0.3);
      for (let j = 0; j <= h; j++) img.px(x, 3 + j, SV[u > 0.6 ? (x > cx ? 5 : 4) : u < 0.3 ? 2 : 3]); }
    const tx = c < 0 ? x0 : c > 0 ? x0 + w - 1 : x0 + (w >> 1); img.px(tx, 3 + d, SV[x0 > cx ? 5 : 4]); if (c) img.px(tx + c, 3 + d - 1, SV[3]); }
  for (const [x, y] of [[cx - 9, 1], [cx - 8, 1], [cx - 8, 2], [cx + 7, 0], [cx + 8, 0], [cx + 3, 5]]) img.px(x, y, LM[x > cx ? 1 : 0]);
  lathe(img, cx, 6, [[0, 3.6], [1, 3.2], [2, 2.4], [3, 1.6]], SV, 4);
  // the hook: a heavy iron shank out of the boss, its curl opening east
  for (let y = 9; y < 17; y++) { img.px(cx - 1, y, I[2]); img.px(cx, y, I[4]); }
  for (const [x, y, t] of [[cx - 1, 17, 2], [cx - 1, 18, 2], [cx, 19, 3], [cx + 1, 19, 3], [cx + 2, 18, 4], [cx + 2, 17, 4], [cx + 2, 16, 3]]) img.px(x, y, I[t]);
  // the chain: links down from the hook's curl, the last one sprung open
  let y = 19; for (let k = 0; k < 5; k++) { link(img, cx + 0.5, y + 2.5, k % 2 === 0, 5, 3, I); y += 3; }
  for (const [x, yy, t] of [[cx - 1, y + 1, 2], [cx - 1, y + 2, 2], [cx, y + 3, 3], [cx + 2, y + 2, 4], [cx + 2, y + 1, 3]]) img.px(x, yy, I[t]);
  // the drop still caught on the third link by its wire
  img.px(cx + 2, 27, SV[3]); img.px(cx + 3, 28, SV[4]); img.px(cx + 3, 29, SV[3]); drop(img, cx + 3, 30, 0, 2);
  return []; });

export const ITEMS = [
  item('sc_bowl_lamp', 'Cut-glass bowl lamp', 'ceil', bowlLamp),
  item('sc_mirror_ball', 'Mirror ball', 'ceil', mirrorBall),
  item('sc_drop_festoon', 'Festoon of drops', 'ceil', dropFestoon),
  item('sc_crape_tail', 'Crape cascade', 'ceil', crapeTail),
  item('sc_gas_pendant', 'Gas pendant', 'ceil', gasPendant),
  item('sc_glass_hoist', 'Plate on the hoist', 'ceil', glassHoist),
  item('sc_empty_rose', 'The empty chandelier hook', 'ceil', emptyRose),
];

// Dukes' Row background objects, 13 monumental landmarks (alpha, foot at the bottom centre, a step darker than what he touches). Roster (key, title, size, what):
//  A  drb_ormolu_mansion   ~360x320  DUKE ORMOLU'S HOUSE: a vermiculated podium, a double perron of two straight flights under raking gilt rails up to the aedicule
//                                    door, a piano nobile of pedimented windows behind balconettes, a second storey, a giant gilt-capitalled order over the centre,
//                                    the modillion cornice, a balustrade of urns, the pediment with his arms; painted quoins, damp at the foot, moss in the gilt
//  A  drb_bay_window       ~220x300  a mansion's BOW front (a full-height curved bay drawn as a banded drum) with its lit windows and an iron balcony on consoles
//  A  drb_garden_gate      ~300x250  the GILDED GARDEN GATE: two vermiculated piers with pineapple finials, a gilt overthrow (scrolls, the Duke's cartouche, a
//                                    coronet) over the open gateway, the leaves folded back against the railing screens, a dark walk beyond
//  A  drb_coach_house      ~360x260  a COACH HOUSE: a rusticated arcade of two carriage arches (a town coach standing in one: wheels, gilt-panelled body, a lamp),
//                                    a hay door under a hoist beam, a clock turret with a gilt vane on the ridge
//  B  drb_cascade_fountain ~260x260  a CASCADE FOUNTAIN: a rusticated grotto wall with a gilt mask spout, three scalloped basins stepping out, water falling lip to lip
//  B  drb_belvedere        ~280x300  a BELVEDERE: a domed rotunda of six columns on a turfed mound with a flight cut into it, a gilt finial over the dome
//  B  drb_topiary_walk     ~400x200  a TOPIARY WALK: a clipped yew hedge with sitting hounds on plinths, cones and a spiral, a sprig or two unclipped
//  B  drb_orangery         ~400x240  an ORANGERY: a masonry front of tall round-headed sashes between piers, orange trees in Versailles boxes behind the glass, a
//                                    balustraded parapet of urns
//  B  drb_duke_statue      ~140x300  the DUKE'S OWN STATUE, vain, in dull grey stone: periwig, half-mask, a hand on the hip and the great shears grounded, on a
//                                    tall plinth with a gilt cartouche and swags
//  C  drb_horseshoe_stair  ~400x220  a HORSESHOE STAIR against a terrace wall: two flights curving down from a landing round a grotto niche, gilt rails, urns
//  C  drb_lime_allee       ~400x220  a PLEACHED-LIME ALLEE: grey stems in a row under one flat-clipped box of lime, a gravel walk, a clair-voyee at its end
//  C  drb_dovecote         ~160x300  a DOVECOTE: a round brick drum (banded across, its courses narrowing to both edges) with ledged pigeon holes, a cupola and a gilt vane
//  C  drb_sundial_obelisk  ~120x260  a SUNDIAL OBELISK on four steps: a gnomon dial on its face, gilt hour figures worn dull, a gilt ball on the needle
// Part A: the mansion, the bow front, the gate, the coach house.
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, pn, Ls, Cr, DR, STU, St, Gd, Ir, Dp, Sk, Cd, Hl, Bk, Wd, Gr, Ea, Pl, YEW, BOX } = K;

// 1: DUKE ORMOLU'S HOUSE
export const ormoluMansion = () => mk(420, 360, (T) => { const cx = 210, yb = 359, x0 = 40, x1 = 380, nb = 5, bw = (x1 - x0) / nb, bx = (i) => Math.round(x0 + bw * (i + 0.5));
  const yG = yb - 44, yN = yG - 5 - 104, yA = yN - 5 - 84, sd = 11;
  // the podium: vermiculated courses, two barred cellar lights, a low arched way under the landing
  K.vermic(T, x0, yG, x1, yb, { ch: 11, bl: 30, seed: sd, b: 2.7 });
  for (const i of [0, 4]) { const wx = bx(i) - 10, wy = yb - 32; for (let y = wy - 3; y < wy + 19; y++) for (let x = wx - 3; x < wx + 23; x++) T.px(x, y, at(DR, 2.8 + (y === wy - 3 ? 1 : 0) + (x >= wx + 20 ? 0.6 : 0))); T.rect(wx, wy, 20, 16, Dp[1]); for (let x = wx + 3; x < wx + 20; x += 5) T.vline(x, wy, wy + 15, Ir[2]); T.hline(wx, wx + 19, wy + 7, Ir[1]); }
  { const aw = 34, ah = 34, ax = cx - aw / 2; for (let y = yb - ah - 8; y < yb; y++) for (let x = ax - 6; x < ax + aw + 6; x++) { const dy = (yb - ah + aw / 2) - y, dd = dy > 0 ? Math.hypot(x + 0.5 - cx, dy) : Math.abs(x + 0.5 - cx); if (dd < aw / 2) T.px(x, y, at(Dp, y > yb - 4 ? 1.4 : 0.7)); else if (dd < aw / 2 + 6) { const a = Math.atan2(dy, x + 0.5 - cx), s = (a / Math.PI) * 7; T.px(x, y, at(DR, 2.8 + (Math.abs(s - Math.round(s)) < 0.12 && dy > 0 ? -1.4 : 0) + (x > cx ? 0.4 : 0))); } } }

  // piano nobile and second storey
  K.band(T, x0, x1, yG - 5, 'plain', { ov: 3, seed: sd });
  K.stucco(T, x0, yN, x1, yG - 5, { b: 3, seed: sd + 1 });
  K.band(T, x0, x1, yN - 5, 'string', { ov: 2, seed: sd + 2 });
  K.stucco(T, x0, yA, x1, yN - 5, { b: 2.9, seed: sd + 3 });
  K.quoins(T, x0, yA, yG - 5, { side: 1, seed: sd + 4 }); K.quoins(T, x1 - 1, yA, yG - 5, { side: -1, seed: sd + 5 });
  const drips = [];
  for (let i = 0; i < nb; i++) { if (i === 2) continue; const r = K.sash(T, bx(i), yG - 5 - 40 - 40, 26, 40, { head: i === 1 || i === 3 ? 'tri' : 'seg', lit: i === 1 || i === 4, balc: i === 1 || i === 3, seed: sd + i }); drips.push(r); }
  for (let i = 0; i < nb; i++) { const r = K.sash(T, bx(i), yN - 5 - 38 - 32, 24, 32, { head: i === 2 ? 'arch' : 'key', lit: i === 2 || i === 0, seed: sd + 20 + i, gilt: i === 2 }); drips.push(r); }
  for (const r of drips) K.streaks(T, r.x0 - 3, r.x1 + 3, r.y1 + 7, r.y1 + 30, { seed: r.x0, dens: 0.4 });
  { const fx0 = Math.round(x0 + bw) - 6, fx1 = Math.round(x0 + bw * 4) + 6; T.map(fx0 - 5, yA, fx0, yG - 5, (c) => K.lit(c, -1)); T.map(fx0 - 2, yA, fx0, yG - 5, (c) => K.lit(c, -1)); }
  for (const i of [1, 2, 3, 4]) K.pilaster(T, Math.round(x0 + bw * i) - 4, yA + 2, yG - 5, 9, { b: 2.8 });
  // the door on the landing
  K.doorway(T, cx, yG, { kind: 'aedicule', fan: 0, w: 42, h: 72, cart: true });
  // cornice, balustrade with urns, the pediment with the Duke's arms, chimneys behind
  const yC = yA - 11; K.band(T, x0, x1, yC, 'cornice', { ov: 5, seed: sd + 6 });
  for (const [dx, ch] of [[18, 52], [x1 - x0 - 18, 46]]) K.chimney(T, x0 + dx, yC - 2, 20, ch, { b: 2.6 });
  K.balustrade(T, x0 - 3, Math.round(x0 + bw) + 8, yC, { h: 30, n: 4, urns: 'urn', uh: 16, seed: sd });
  K.balustrade(T, Math.round(x0 + bw * 4) - 8, x1 + 3, yC, { h: 30, n: 4, urns: 'urn', uh: 16, seed: sd + 1 });
  { const px0 = Math.round(x0 + bw) - 6, px1 = Math.round(x0 + bw * 4) + 6, rise = 46; K.pedimentTri(T, px0 - 4, px1 + 4, yC, rise, { cart: false, th: 7 });
    K.cartouche(T, cx, yC - 19, 11); K.coronet(T, cx, yC - 33, 9);
    for (const s of [-1, 1]) for (let k = 0; k <= 22; k++) { const xx = cx + s * (12 + k), yy = yC - 17 + Math.round(Math.sin(k / 22 * Math.PI) * 6); T.px(xx, yy, Gd[1]); T.px(xx, yy - 1, k > 3 && k < 19 ? Gd[2] : Gd[1]); if (k === 22) { T.px(xx, yy + 1, Gd[1]); T.px(xx, yy + 2, Gd[1]); T.px(xx - s, yy + 3, Gd[2]); } }
    K.urn(T, cx, yC - rise + 3, 18, {}); K.ballFinial(T, px0 - 2, yC, 10, {}); K.ballFinial(T, px1 + 2, yC, 10, {}); }
  // the double perron: landing on the podium face, two flights, newels at their feet
  const lw = 34; for (let y = yG - 1; y < yG + 4; y++) for (let x = cx - lw; x < cx + lw; x++) T.px(x, y, at(DR, 3 + (y === yG - 1 ? 1.4 : y === yG + 3 ? -1.3 : 0.1) + (x === cx + lw - 1 ? 0.5 : 0)));
  for (const s of [-1, 1]) { const fx = cx + s * (lw + 60); K.flight(T, fx, yb, 6, 7.4, 10, -s, { tail: 0, rail: 26 }); K.newel(T, fx + s * 4, yb, 22); }
  for (const s of [-1, 1]) { const px = cx + s * (lw - 2); for (let y = yG - 26; y < yG - 1; y++) { T.px(px, y, Ir[2]); T.px(px + 1, y, Ir[3]); } T.rect(px - 1, yG - 29, 4, 3, Gd[2]); T.px(px + 1, yG - 30, Gd[3]); }
  T.map(x0, yb - 8, x1, yb, (c) => K.lit(c, -1));
  K.moss(T, x0 - 6, yC - 80, x1 + 6, yC + 12, 0.12, 3);  K.moss(T, cx - 100, yb - 60, cx + 100, yb - 2, 0.05, 5);
});


// 2: a mansion's BOW front: the curved bay drawn as a banded drum between flat stucco returns, its balcony on consoles, a few panes lit behind plum curtains
export const bayWindow = () => mk(280, 330, (T) => { const cx = 140, yb = 329, r = 68, st = [96, 104], yG = yb - st[0], yN = yG - 5 - st[1], fx0 = cx - r - 50, fx1 = cx + r + 50, sd = 21;
  K.vermic(T, fx0, yG, fx1, yb, { ch: 12, bl: 30, seed: sd, b: 2.8, plain: true });
  K.band(T, fx0, fx1, yG - 5, 'string', { seed: sd });
  K.stucco(T, fx0, yN, fx1, yG - 5, { b: 3, seed: sd + 1 });
  K.quoins(T, fx0, yN, yG - 5, { side: 1, seed: sd + 2 }); K.quoins(T, fx1 - 1, yN, yG - 5, { side: -1, seed: sd + 3 });
  for (const [wx, l] of [[fx0 + 26, true], [fx1 - 26, false]]) { const r1 = K.sash(T, wx, yG - 5 - 40 - 40, 24, 40, { head: 'hood', lit: l, seed: wx }); K.streaks(T, r1.x0 - 3, r1.x1 + 3, r1.y1 + 7, r1.y1 + 30, { seed: wx }); K.sash(T, wx, yb - 42 - 34, 24, 34, { head: 'arch', seed: wx + 1 }); }
  // the bow, its cast shadow on the flat front to its left
  K.bow(T, { cx, r, yb, st, lit: [0, 0.75], litG: [-0.75], balc: true, seed: sd + 4 });
  T.map(cx - r - 7, yN, cx - r, yb, (c) => K.lit(c, -1)); T.map(cx - r - 3, yN, cx - r, yb, (c) => K.lit(c, -1));
  const yC = yN - 11; K.band(T, fx0, fx1, yC, 'cornice', { ov: 5, seed: sd + 5 });
  K.balustrade(T, cx - r - 4, cx + r + 4, yC, { h: 30, n: 5, urns: 'urn', uh: 16, seed: sd });
  K.coping(T, fx0, cx - r - 6, yC - 8); K.coping(T, cx + r + 6, fx1, yC - 8); for (let y = yC - 2; y < yC; y++) for (let x = fx0 - 2; x < fx1 + 2; x++) if (!T.a(x, y)) T.px(x, y, at(DR, 2.6));
  K.chimney(T, fx0 + 22, yC - 8, 18, 34, { b: 2.6 });
  K.moss(T, fx0, yC - 60, fx1, yC + 14, 0.1, 9);
});

// gilded wrought-iron scrollwork: a C-scroll (an arc a0..a1 of radius r about (cx, cy), the end curled into a small ring with a gilt leaf), iron with gilt on the lit side
function scroll(T, cx, cy, r, a0, a1, o = {}) { const n = Math.ceil(Math.abs(a1 - a0) * r * 1.6) + 2; let ex = 0, ey = 0;
  for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n, x = Math.round(cx + Math.cos(a) * r), y = Math.round(cy - Math.sin(a) * r); T.px(x, y, Math.cos(a) > 0.3 && Math.sin(a) > 0 ? Ir[3] : Ir[2]); if (o.w2) T.px(x, y + 1, Ir[1]); ex = x; ey = y; }
  const cr = o.curl ?? 2; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; T.px(Math.round(ex + Math.cos(a) * cr), Math.round(ey - Math.sin(a) * cr), Ir[2]); } T.px(ex, ey, Gd[2]); T.px(ex + 1, ey, Gd[1]); }
// a volute: a C-scroll whose radius shrinks as it turns (r -> 0.3 r over `turns`), iron with the lit quarter in a lighter iron, a gilt bud at the eye
function volute(T, cx, cy, r, a0, turns, dir = 1, o = {}) { const n = Math.ceil(turns * Math.PI * 2 * r * 1.4); let ex = cx, ey = cy; for (let i = 0; i <= n; i++) { const t = i / n, a = a0 + dir * turns * Math.PI * 2 * t, rr = r * (1 - 0.7 * t), x = Math.round(cx + Math.cos(a) * rr), y = Math.round(cy - Math.sin(a) * rr); T.px(x, y, Math.sin(a) > 0.2 && Math.cos(a) > -0.2 ? Ir[3] : Ir[2]); if (o.w2 && t < 0.6) T.px(x, y + 1, Ir[1]); ex = x; ey = y; } T.px(ex, ey, Gd[2]); T.px(ex + 1, ey, Gd[3]); T.px(ex, ey + 1, Gd[1]); }
// 3: the GILDED GARDEN GATE between vermiculated piers with pineapple finials; the overthrow over the open gateway, the leaves folded back on the screens
export const gardenGate = () => mk(330, 240, (T) => { const cx = 165, yb = 239, gw = 84, pw = 30, ph = 118, sd = 31, py = yb - ph;
  // the dark walk beyond the gateway: far clipped hedges either side of it, a cone over each, the gravel running on
  { const M = new K.Mask(T.w, T.h); M.rect(cx - gw / 2, yb - 30, cx - 10, yb - 3); M.rect(cx + 10, yb - 30, cx + gw / 2, yb - 3); K.shapes.cone(M, cx - 26, yb - 30, 14, 30); K.shapes.cone(M, cx + 26, yb - 30, 14, 30); K.clipped(T, M, cx - gw / 2, yb - 64, cx + gw / 2, yb - 2, { b: 1.4, seed: sd });
    for (let x = cx - gw / 2; x < cx + gw / 2; x++) for (let y = yb - 4; y < yb; y++) T.px(x, y, (x * 3 + y * 5) % 7 < 2 ? St[2] : St[1]); }
  // the screens: a dwarf wall with its coping, railings on it, standards
  for (const [a, b2] of [[cx - gw / 2 - pw - 76, cx - gw / 2 - pw], [cx + gw / 2 + pw, cx + gw / 2 + pw + 76]]) { K.vermic(T, a, yb - 14, b2, yb, { ch: 7, bl: 22, seed: a, b: 2.7, plain: true }); K.coping(T, a, b2, yb - 20); K.railing(T, a + 3, b2 - 1, yb - 20, 72, { pitch: 5, std: 36 }); }
  // the two leaves stand open toward us, so they are seen EDGE-ON at the piers' inner faces: the hanging stile, its spear, two gilt hinge straps
  for (const s of [-1, 1]) { const ex = s < 0 ? cx - gw / 2 + 1 : cx + gw / 2 - 4; for (let y = yb - 88; y < yb - 2; y++) for (let i = 0; i < 3; i++) T.px(ex + i, y, i === 2 ? Ir[3] : i === 0 ? Ir[1] : Ir[2]); T.rect(ex, yb - 91, 3, 3, Gd[1]); T.px(ex + 1, yb - 93, Gd[2]); T.px(ex + 1, yb - 92, Gd[2]); for (const hy of [yb - 80, yb - 24]) T.rect(ex + (s < 0 ? -1 : 1), hy, 4, 2, Gd[1]); }
  // the piers: a plinth, vermiculated shafts in long-and-short blocks, a moulded cap, a die and the pineapple
  for (const px0 of [cx - gw / 2 - pw, cx + gw / 2]) { const pcx = px0 + pw / 2;
    for (let y = yb - 10; y < yb; y++) for (let x = px0 - 3; x < px0 + pw + 3; x++) T.px(x, y, at(DR, 2.9 + (y === yb - 10 ? 1.2 : 0) + (x >= px0 + pw + 2 ? 0.6 : x === px0 - 3 ? -0.7 : 0)));
    K.vermic(T, px0, py, px0 + pw, yb - 10, { ch: 13, bl: pw + 1, boff: 0, seed: px0, b: 2.9, k: 2.6 });
    K.band(T, px0, px0 + pw, py - 11, 'cornice', { ov: 4, seed: px0 }); for (let y = py - 21; y < py - 11; y++) for (let x = pcx - 9; x < pcx + 9; x++) T.px(x, y, at(DR, 2.9 + (x === pcx + 8 ? 0.8 : x === pcx - 9 ? -0.8 : 0) + (y === py - 21 ? 1.2 : 0)));
    K.pineapple(T, pcx, py - 21, 30, {}); }
  // the overthrow: a frieze of rings between two bars, an arched top bar, bars rising to it, two pairs of volutes, the Duke's cartouche and coronet at the crown
  const ox0 = cx - gw / 2, ox1 = cx + gw / 2; for (const yy of [py + 2, py + 12]) { T.hline(ox0, ox1 - 1, yy, Ir[3]); T.hline(ox0, ox1 - 1, yy + 1, Ir[1]); }
  for (let x = ox0 + 6; x < ox1 - 4; x += 9) { for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; T.px(Math.round(x + Math.cos(a) * 3.5), Math.round(py + 8 + Math.sin(a) * 3.5), Ir[2]); } T.px(x, py + 8, Gd[1]); }
  const archY = (x) => py + 2 - Math.round(Math.sqrt(Math.max(0, 1 - ((x + 0.5 - cx) / (gw / 2)) ** 2)) * 30);
  for (let x = ox0; x < ox1; x++) { const y = archY(x); T.px(x, y, Ir[3]); T.px(x, y + 1, Ir[1]); }
  for (let x = ox0 + 8; x < ox1 - 6; x += 8) if (Math.abs(x - cx) > 14) for (let y = archY(x) + 2; y < py + 2; y++) T.px(x, y, Ir[2]);
  for (const s of [-1, 1]) { volute(T, cx + s * 30, py - 7, 7, s < 0 ? 0 : Math.PI, 1.1, s < 0 ? 1 : -1, { w2: true }); volute(T, cx + s * 16, py - 16, 6, s < 0 ? Math.PI : 0, 1.05, s < 0 ? -1 : 1, {}); for (let k = 0; k < 9; k++) T.px(cx + s * (24 - k), py - 1 - Math.round(Math.sin(k / 8 * Math.PI) * 4), Ir[2]); }
  for (const s of [-1, 1]) for (let y = py - 38; y < py + 2; y++) T.px(cx + s * 4, y, Ir[2]);
  K.cartouche(T, cx, py - 42, 9); K.coronet(T, cx, py - 55, 8); T.px(cx, py - 61, Gd[3]); T.px(cx, py - 62, Gd[2]);
  K.moss(T, cx - gw / 2 - pw - 4, py - 34, cx + gw / 2 + pw + 4, py + 2, 0.18, 4);
});

// a town coach side-on (facing right): a big rear wheel and a small fore wheel (felloe, spokes, gilt nave), the crane-necked perch, C-springs and leather braces at
// the back, the body in plum lacquer with gilt mouldings round its glass and door panel, the coachman's box under a grey hammercloth with a gilt fringe, the pole
export function coach(T, x0, yb) { const wheel = (cx, cy, R) => { for (let y = cy - R; y <= cy + R; y++) for (let x = cx - R; x <= cx + R; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > R) continue; if (d > R - 1) T.px(x, y, Ir[1]); else if (d > R - 4) T.px(x, y, at(Wd, 1.4 + (x > cx && y < cy ? 1 : x < cx && y > cy ? -0.6 : 0.3))); } for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + 0.13; for (let t = 4; t < R - 3; t++) T.px(Math.round(cx + Math.cos(a) * t), Math.round(cy + Math.sin(a) * t), Wd[2]); } for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (x * x + y * y <= 10) T.px(cx + x, cy + y, x + -y > 1 ? Gd[2] : Gd[1]); };
  const rw = [x0 + 26, yb - 21, 21], fw = [x0 + 120, yb - 15, 15];
  // perch and pole
  for (let x = rw[0]; x <= fw[0]; x++) { const q = (x - rw[0]) / (fw[0] - rw[0]), y = Math.round(yb - 26 - Math.sin(q * Math.PI) * 10 + q * 8); T.px(x, y, Wd[2]); T.px(x, y + 1, Wd[1]); }
  for (let x = fw[0]; x < fw[0] + 40; x++) { const y = Math.round(fw[1] + (x - fw[0]) * 0.12); T.px(x, y, Wd[2]); T.px(x, y + 1, Wd[1]); } T.rect(fw[0] + 38, fw[1] + 3, 3, 3, Ir[2]);
  // C-springs and braces
  for (let k = 0; k <= 20; k++) { const a = Math.PI * (0.55 + k / 20 * 1.05), x = Math.round(x0 + 20 + Math.cos(a) * 9), y = Math.round(yb - 44 - Math.sin(a) * 15); T.px(x, y, Ir[2]); T.px(x + 1, y, Ir[3]); }
  for (let i = 0; i < 20; i++) T.px(x0 + 21 + i, yb - 58 + Math.round(i * 0.55), Hl[3]);
  // the body: a curved-bottomed box
  const P = [[x0 + 40, yb - 86], [x0 + 106, yb - 86], [x0 + 110, yb - 64], [x0 + 104, yb - 48], [x0 + 92, yb - 40], [x0 + 56, yb - 40], [x0 + 44, yb - 48], [x0 + 38, yb - 64]];
  T.poly(P, (x, y) => at(Pl, 1.6 + (y < yb - 80 ? 0.6 : 0) + (x > x0 + 100 ? 0.5 : x < x0 + 43 ? -0.6 : 0) + (y > yb - 46 ? -0.5 : 0)));
  for (let x = x0 + 38; x < x0 + 111; x++) { T.px(x, yb - 87, Ir[1]); T.px(x, yb - 88, Ir[2]); } for (let x = x0 + 42; x < x0 + 106; x += 8) T.vline(x, yb - 92, yb - 89, Ir[2]); T.hline(x0 + 42, x0 + 104, yb - 92, Ir[2]);
  const gilt = (a, b, c, d) => { for (let x = a; x <= c; x++) { T.px(x, b, Gd[2]); T.px(x, d, Gd[1]); } for (let y = b; y <= d; y++) { T.px(a, y, Gd[1]); T.px(c, y, Gd[2]); } };
  T.rect(x0 + 50, yb - 80, 20, 16, Dp[1]); T.rect(x0 + 50, yb - 80, 20, 5, Sk[2]); gilt(x0 + 49, yb - 81, x0 + 70, yb - 63); T.rect(x0 + 80, yb - 80, 18, 16, Dp[1]); T.rect(x0 + 80, yb - 80, 18, 5, Sk[2]); gilt(x0 + 79, yb - 81, x0 + 98, yb - 63);
  gilt(x0 + 49, yb - 60, x0 + 70, yb - 45); K.cartouche(T, x0 + 60, yb - 53, 4); T.vline(x0 + 75, yb - 84, yb - 44, Pl[0]);
  // the box: seat on iron stays over the fore wheel, the grey hammercloth with its gilt fringe; a coach lamp (unlit) at the body's fore corner
  for (let y = yb - 76; y < yb - 68; y++) for (let x = x0 + 108; x < x0 + 132; x++) T.px(x, y, at(St, 3 + (y === yb - 76 ? 1 : 0) + (x > x0 + 128 ? 0.5 : 0)));
  for (let x = x0 + 108; x < x0 + 134; x++) { const d = Math.round(Math.sin((x - x0) * 0.9) * 1.2); for (let y = yb - 68; y < yb - 56 + d; y++) T.px(x, y, at(St, 2.6 + ((x - x0) % 5 === 0 ? -0.8 : (x - x0) % 5 === 3 ? 0.6 : 0))); T.px(x, yb - 56 + d, (x & 1) ? Gd[1] : Gd[2]); }
  for (let i = 0; i < 14; i++) { T.px(x0 + 112 + Math.round(i * 0.4), yb - 56 + i, Ir[2]); T.px(x0 + 128 - Math.round(i * 0.3), yb - 56 + i, Ir[2]); }
  T.rect(x0 + 108, yb - 82, 4, 7, Dp[1]); T.hline(x0 + 107, x0 + 112, yb - 83, Gd[2]); T.px(x0 + 111, yb - 80, Cd[3]); T.px(x0 + 109, yb - 75, Gd[1]);
  // footboard behind for the footmen
  for (let x = x0 + 22; x < x0 + 40; x++) T.px(x, yb - 60, Wd[2]); for (let y = yb - 60; y < yb - 50; y++) T.px(x0 + 24, y, Ir[2]);
  wheel(...rw); wheel(...fw); }
// 4: a COACH HOUSE: a wide segmental arch with the Duke's coach in it, a stable door, the hay loft with its pitching door and hoist beam, a clock turret and a gilt vane
export const coachHouse = () => mk(390, 300, (T) => { const yb = 299, x0 = 24, x1 = 366, yG = yb - 104, yL = yG - 5 - 74, sd = 41, ax = x0 + 118, aw = 168, ay = yb - 72, arise = 26;
  K.vermic(T, x0, yG, x1, yb, { ch: 13, bl: 38, seed: sd, b: 2.8, plain: true });
  // the wide arch: its void, the coach in it (in shade), the voussoir ring with a keystone
  const inA = (x, y) => { if (x < ax - aw / 2 || x >= ax + aw / 2) return false; if (y >= ay) return y < yb; const R = (aw * aw / 4 + arise * arise) / (2 * arise), yc = ay - arise + R; return Math.hypot(x + 0.5 - ax, y + 0.5 - yc) < R; };
  for (let y = ay - arise; y < yb; y++) for (let x = ax - aw / 2; x < ax + aw / 2; x++) if (inA(x, y)) T.px(x, y, at(K.Dp, y > yb - 6 ? 1.6 : y < ay - 10 ? 0 : 0.8));
  coach(T, ax - 78, yb - 1); T.map(ax - aw / 2, ay - arise, ax + aw / 2, yb, (c) => (c === K.Dp[0] || c === K.Dp[1] || c === K.Dp[2] ? c : K.lit(c, -1)));
  { const R = (aw * aw / 4 + arise * arise) / (2 * arise), yc = ay - arise + R; for (let y = ay - arise - 12; y < ay + 2; y++) for (let x = ax - aw / 2 - 12; x < ax + aw / 2 + 12; x++) { const d = Math.hypot(x + 0.5 - ax, y + 0.5 - yc); if (d < R || d > R + 11 || inA(x, y)) continue; if (y > ay) continue; const a = Math.atan2(yc - y - 0.5, x + 0.5 - ax), s = (a - Math.PI / 2) * R / 13; let t = 3 + (d > R + 10 ? 1 : 0) + (x > ax ? 0.3 : 0); if (Math.abs(s - Math.round(s)) * 13 < 0.8) t = 1.4; T.px(x, y, at(DR, t)); }
    T.poly([[ax - 8, ay - arise - 16], [ax + 8, ay - arise - 16], [ax + 6, ay - arise + 4], [ax - 6, ay - arise + 4]], (x, y) => at(DR, 3 + (x >= ax + 1 ? 1 : 0.2) + (y === ay - arise - 16 ? 0.7 : 0))); T.rect(ax - 2, ay - arise - 9, 4, 4, Gd[1]); T.px(ax + 1, ay - arise - 9, Gd[2]); }
  K.doorway(T, x1 - 58, yb, { kind: 'plain', w: 42, h: 72, fan: 0 });
  // the loft storey
  K.band(T, x0, x1, yG - 5, 'string', { seed: sd });
  K.stucco(T, x0, yL, x1, yG - 5, { b: 2.9, seed: sd + 1 }); K.quoins(T, x0, yL, yG - 5, { side: 1, seed: sd + 2 }); K.quoins(T, x1 - 1, yL, yG - 5, { side: -1, seed: sd + 3 });
  { const lw = 34, lh = 46, lx = ax - lw / 2, ly = yG - 5 - lh - 6; for (let y = ly - 3; y < ly + lh + 3; y++) for (let x = lx - 4; x < lx + lw + 4; x++) T.px(x, y, at(DR, 3 + (x >= lx + lw ? 0.7 : x < lx - 3 ? -0.6 : 0) + (y === ly - 3 ? 0.8 : 0))); T.rect(lx, ly, lw, lh, K.Dp[1]); T.rect(lx, ly, lw, 6, K.Dp[0]); for (let x = lx - 2; x < lx + lw + 2; x++) { T.px(x, ly + lh, at(DR, 4)); T.px(x, ly + lh + 1, at(DR, 2)); }
    // the hoist beam out of the wall under the eave, its pulley and rope, the hook hung well clear (its foot ~150 over the ground)
    for (let y = yL - 2; y < yL + 5; y++) for (let x = ax - 4; x < ax + 4; x++) T.px(x, y, at(Wd, 2.2 + (y === yL - 2 ? 1 : y === yL + 4 ? -1 : 0))); for (let y = yL + 5; y < yL + 12; y++) for (let x = ax - 3; x < ax + 3; x++) T.px(x, y, at(Wd, 2 + (x === ax + 2 ? 1 : 0))); T.rect(ax - 1, yL + 7, 2, 2, Ir[3]);
    for (let y = yL + 12; y < ly + 18; y++) T.px(ax + 2, y, at(K.Rg ?? Wd, 3)); for (let y = yL + 12; y < ly + 8; y++) T.px(ax - 3, y, Wd[3]); T.rect(ax + 1, ly + 18, 3, 2, Ir[3]); T.px(ax + 3, ly + 20, Ir[3]); T.px(ax + 3, ly + 21, Ir[2]); T.px(ax + 2, ly + 22, Ir[2]); }
  for (const ox of [x0 + 34, x1 - 40]) { const oy = yG - 5 - 38, r = 9; for (let y = oy - r - 3; y <= oy + r + 3; y++) for (let x = ox - r - 3; x <= ox + r + 3; x++) { const d = Math.hypot(x + 0.5 - ox, y + 0.5 - oy); if (d < r) T.px(x, y, y < oy - 2 ? K.Sk[2] : K.Dp[1]); else if (d < r + 3) T.px(x, y, at(DR, 3 + (x > ox ? 0.7 : -0.3) + (d > r + 2 ? 0.3 : 0))); } T.hline(ox - r + 1, ox + r - 1, oy, at(DR, 2)); T.vline(ox, oy - r + 1, oy + r - 1, at(DR, 2)); }
  const yC = K.band(T, x0, x1, yL - 8, 'dentil', { ov: 5, seed: sd + 4 }); K.coping(T, x0 + 2, x1 - 2, yL - 14);
  // the clock turret on the ridge over the arch: a stucco base with the dial, an open lantern, a little dome and the gilt vane (a running horse over the arrow)
  { const tw = 34, tx = ax - tw / 2, tb = yL - 14, th = 30; K.stucco(T, tx, tb - th, tx + tw, tb, { b: 2.9, seed: sd + 6 }); for (let y = tb - th; y < tb; y++) { T.px(tx + tw - 1, y, at(K.STU, 4)); T.px(tx, y, at(K.STU, 2)); } K.band(T, tx, tx + tw, tb - th - 5, 'plain', { ov: 3 });
    const dy = tb - th / 2 - 1, r = 10; for (let y = dy - r - 2; y <= dy + r + 2; y++) for (let x = ax - r - 2; x <= ax + r + 2; x++) { const d = Math.hypot(x + 0.5 - ax, y + 0.5 - dy); if (d < r) T.px(x, y, K.Pl[1]); else if (d < r + 2) T.px(x, y, d > r + 1 ? Gd[1] : Gd[2]); }
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; T.px(Math.round(ax + Math.cos(a) * (r - 2) - 0.5), Math.round(dy + Math.sin(a) * (r - 2) - 0.5), k % 3 === 0 ? Gd[3] : Gd[1]); }
    for (let t = 0; t < 6; t++) T.px(ax, dy - t, Gd[2]); for (let t = 0; t < 5; t++) T.px(ax + t, dy + Math.round(t * 0.4), Gd[2]);
    const lb = tb - th - 5, lw = 26, lx = ax - lw / 2, lh = 22; for (let y = lb - lh; y < lb; y++) for (let x = lx; x < lx + lw; x++) { const col = x - lx < 4 || x - lx >= lw - 4 || (x - lx >= 11 && x - lx < 15); T.px(x, y, col ? at(DR, 3 + (x - lx === lw - 1 || x - lx === 14 ? 0.8 : 0)) : y < lb - lh + 6 ? K.Dp[0] : K.Dp[1]); }
    for (const ex of [lx + 4, lx + 15]) for (let y = lb - lh; y < lb - lh + 5; y++) for (let x = ex; x < ex + 7; x++) { const d = Math.hypot(x + 0.5 - (ex + 3.5), (lb - lh + 5) - y); if (d > 3.5) T.px(x, y, at(DR, 3)); }
    K.band(T, lx, lx + lw, lb - lh - 4, 'sill', { ov: 2 });
    const dr = 12, dcy = lb - lh - 4; for (let y = dcy - dr; y < dcy; y++) for (let x = ax - dr; x < ax + dr; x++) { const u = (x + 0.5 - ax) / dr, v = (dcy - y - 0.5) / dr; if (u * u + v * v > 1) continue; T.px(x, y, at(K.Ir, 2 + (u > 0.35 ? 1 : u < -0.45 ? -0.8 : 0.2) + (v > 0.85 ? 0.5 : 0))); }
    const vy = dcy - dr; for (let y = vy - 5; y < vy; y++) T.px(ax, y, Ir[3]); T.hline(ax - 11, ax + 10, vy - 5, Gd[1]); T.px(ax + 11, vy - 5, Gd[2]); T.px(ax + 10, vy - 6, Gd[2]); T.px(ax + 10, vy - 4, Gd[2]); T.rect(ax - 12, vy - 7, 2, 5, Gd[1]); for (let y = vy - 9; y < vy - 6; y++) T.px(ax, y, Ir[3]);
    const M = new K.Mask(T.w, T.h), hx = ax - 1, hy = vy - 13; M.ell(hx, hy, 7, 3); M.poly([[hx + 4, hy - 2], [hx + 8, hy - 7], [hx + 11, hy - 7], [hx + 12, hy - 5], [hx + 9, hy - 4], [hx + 7, hy]]); M.poly([[hx + 9, hy - 8], [hx + 10, hy - 10], [hx + 10, hy - 7]]);
    M.seg(hx + 5, hy + 2, hx + 11, hy + 1, 2); M.seg(hx + 4, hy + 2, hx + 9, hy + 5, 1.6); M.seg(hx - 5, hy + 2, hx - 11, hy + 5, 2); M.seg(hx - 4, hy + 2, hx - 9, hy + 6, 1.6); M.poly([[hx - 6, hy - 2], [hx - 13, hy - 1], [hx - 15, hy + 2], [hx - 11, hy + 1], [hx - 6, hy + 1]]);
    for (let y = vy - 26; y < vy - 6; y++) for (let x = ax - 18; x < ax + 16; x++) if (M.get(x, y)) T.px(x, y, !M.get(x, y - 1) || !M.get(x + 1, y) ? Gd[3] : M.get(x, y + 1) ? Gd[2] : Gd[1]); }
  K.chimney(T, x1 - 30, yL - 14, 16, 26, { b: 2.6 });
  K.moss(T, x0, yL - 20, x1, yL + 4, 0.08, 6);
});

export const ITEMS = [
  { k: 'drb_ormolu_mansion', title: "Duke Ormolu's house: vermiculated podium, double perron, piano nobile, giant gilt order, pediment with his arms", paint: ormoluMansion },
  { k: 'drb_bay_window', title: "A mansion's bow front, its windows lit behind plum curtains, an iron balcony on consoles", paint: bayWindow },
  { k: 'drb_garden_gate', title: 'The gilded garden gate: vermiculated piers with pineapple finials, the overthrow, leaves folded back', paint: gardenGate },
  { k: 'drb_coach_house', title: "A coach house: the Duke's coach in its wide arch, the hay loft and hoist beam, a clock turret with a gilt horse vane", paint: coachHouse },
];

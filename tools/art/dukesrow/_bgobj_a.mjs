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
const { mk, at, hash, pn, Ls, Cr, DR, STU, St, Gd, Ir, Dp, Sk, Cd, Hl, Bk, Wd, Gr, Ea, YEW, BOX } = K;

// a straight stair flight seen side-on against the wall: n steps of `rise` x `go` rising from its foot (fx at yb) toward dir (+1 right), solid masonry under the
// treads (bossaged flank), each nosing lit, a raking gilt-collared iron rail along its outer edge; returns the top tread's end x
export function flight(T, fx, yb, n, rise, go, dir = 1, o = {}) { const R = o.R ?? DR, b = o.b ?? 3, L = n * go, xs = (k) => fx + dir * k * go;
  for (let i = 0; i < L + (o.tail ?? 0); i++) { const x = fx + dir * i, k = Math.min(n - 1, Math.floor(i / go)), top = yb - (k + 1) * rise, li = i - k * go;
    for (let y = top; y < yb; y++) { const d = y - top; let t = b + (d === 0 ? 1.3 : d === 1 ? 0.4 : 0) - 0.4; if (d > 1 && (y - yb + 999) % 8 === 0) t = b - 1.6; if (d > 1 && ((x + (Math.floor((yb - y) / 8) & 1) * 9) % 18) === 0) t = b - 1.5; if (d === 0 && li === (dir > 0 ? 0 : go - 1)) t = b + 0.6; T.px(x, y, at(R, t)); } }
  // the rail: bars from each tread, a raking handrail, gilt collars
  const hr = o.rail ?? 26; for (let k = 0; k < n; k++) for (const off of [2, 7]) { const x = xs(k) + dir * off, top = yb - (k + 1) * rise; if (off >= go) continue; for (let y = top - hr + 3; y < top; y++) T.px(x, y, Ir[2]); T.rect(x - 1, top - Math.round(hr * 0.45), 2, 2, Gd[1]); }
  for (let i = 0; i <= L; i++) { const x = fx + dir * i, y = Math.round(yb - hr - (i / go) * rise + 2); T.px(x, y - 1, Ir[3]); T.px(x, y, Ir[1]); }
  return fx + dir * L; }
// a stone newel pedestal at a stair foot with a pineapple finial
export function newel(T, cx, yb, h = 22, o = {}) { for (let y = yb - h; y < yb; y++) for (let x = cx - 5; x < cx + 5; x++) T.px(x, y, at(DR, 2.8 + (x === cx + 4 ? 0.8 : x === cx - 5 ? -0.8 : 0) + (y === yb - h ? 1 : 0) + (y === yb - h + 2 ? -1 : 0))); K.pineapple(T, cx, yb - h, o.ph ?? 14, {}); }
// a ducal coronet in gilt: a jewelled band, five strawberry leaves standing on it (the middle and the two outer tallest), a plum cap showing between
export function coronet(T, cx, yb, hw = 9) { for (let x = cx - hw; x <= cx + hw; x++) { T.px(x, yb, Gd[1]); T.px(x, yb - 1, (x - cx) % 3 === 0 ? Gd[3] : Gd[2]); T.px(x, yb - 2, Gd[2]); }
  for (let x = cx - hw + 2; x <= cx + hw - 2; x++) T.px(x, yb - 3, K.Pl[1]); for (let x = cx - hw + 3; x <= cx + hw - 3; x++) T.px(x, yb - 4, K.Pl[2]);
  for (const [dx, h] of [[-hw, 4], [-Math.round(hw / 2), 3], [0, 5], [Math.round(hw / 2), 3], [hw, 4]]) for (let j = 0; j < h; j++) { const w = j === h - 1 ? 0 : 1; for (let i = -w; i <= w; i++) T.px(cx + dx + i, yb - 3 - j, i > 0 || dx > 0 ? Gd[3] : Gd[2]); } }
// moss settled in the gilt and on the copings: small clusters of 2..3 px along the top edges of what is painted in a box
export function moss(T, x0, y0, x1, y1, dens = 0.06, sd = 7) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!T.a(x, y) || T.a(x, y - 1)) continue; if (hash(x >> 2, y, sd) > dens) continue; if ((x & 3) !== 0) continue; T.px(x, y, Gr[3]); T.px(x + 1, y, Gr[2]); T.px(x + 1, y - 1, Gr[3]); if (hash(x, y, sd + 1) > 0.5) T.px(x + 2, y, Gr[2]); } }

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
    K.cartouche(T, cx, yC - 19, 11); coronet(T, cx, yC - 33, 9);
    for (const s of [-1, 1]) for (let k = 0; k <= 22; k++) { const xx = cx + s * (12 + k), yy = yC - 17 + Math.round(Math.sin(k / 22 * Math.PI) * 6); T.px(xx, yy, Gd[1]); T.px(xx, yy - 1, k > 3 && k < 19 ? Gd[2] : Gd[1]); if (k === 22) { T.px(xx, yy + 1, Gd[1]); T.px(xx, yy + 2, Gd[1]); T.px(xx - s, yy + 3, Gd[2]); } }
    K.urn(T, cx, yC - rise + 3, 18, {}); K.ballFinial(T, px0 - 2, yC, 10, {}); K.ballFinial(T, px1 + 2, yC, 10, {}); }
  // the double perron: landing on the podium face, two flights, newels at their feet
  const lw = 34; for (let y = yG - 1; y < yG + 4; y++) for (let x = cx - lw; x < cx + lw; x++) T.px(x, y, at(DR, 3 + (y === yG - 1 ? 1.4 : y === yG + 3 ? -1.3 : 0.1) + (x === cx + lw - 1 ? 0.5 : 0)));
  for (const s of [-1, 1]) { const fx = cx + s * (lw + 60); flight(T, fx, yb, 6, 7.4, 10, -s, { tail: 0, rail: 26 }); newel(T, fx + s * 4, yb, 22); }
  for (const s of [-1, 1]) { const px = cx + s * (lw - 2); for (let y = yG - 26; y < yG - 1; y++) { T.px(px, y, Ir[2]); T.px(px + 1, y, Ir[3]); } T.rect(px - 1, yG - 29, 4, 3, Gd[2]); T.px(px + 1, yG - 30, Gd[3]); }
  T.map(x0, yb - 8, x1, yb, (c) => K.lit(c, -1));
  moss(T, x0 - 6, yC - 80, x1 + 6, yC + 12, 0.12, 3); moss(T, cx - 100, yb - 60, cx + 100, yb - 2, 0.05, 5);
});

export const ITEMS = [
  { k: 'drb_ormolu_mansion', title: "Duke Ormolu's house: vermiculated podium, double perron, piano nobile, giant gilt order, pediment with his arms", paint: ormoluMansion },
];

// The Drowned Wharf background objects, 10 monumental landmarks (alpha, foot at the bottom centre, a step darker than what he touches). Roster:
//  A  wb_sluice_wheel     ~420x360  THE GREAT SLUICE WHEEL on its tarred oak gantry: a LIFTING wheel (iron tyre on oak felloes, oak spokes, hand-pegs to haul on)
//                                   overhung on its shaft from the bearing beam; behind it the pinion drives the toothed oak rack (the gate's lifting bar) that
//                                   runs from the head beam down through the deck, where an iron dog holds it, to the shut gate leaf in its guides. Not a mill wheel.
//  A  wb_tread_crane      ~300x330  a treadwheel dock crane: a timber crane-house on a stone pier, the walking wheel, the jib raking out, rope to a hook and a bale
//  A  wb_drowned_house    ~220x340  a tall warehouse leaning in the silt: loophole stack under the hoist beam at the gable, the ground storey under the silt
//  B  wb_net_tower        ~130x330  a tall tarred net-loft tower: three lofts, a davit arm, nets drying on its outrigger poles, a ladder, a lean-to
//  B  wb_beacon           ~140x350  a river beacon: a braced oak trestle tower on a pile-and-stone foot, a ladder, the cold cresset (black coals) on top
//  B  wb_water_gate       ~380x300  the water-gate arch in the city wall: river towers, the portcullis raised in its slot, an oak fender frame, the waterway
//  B  wb_mitre_gate       ~330x220  a lock's mitre gate leaf seen square: heel and mitre posts, rails, a diagonal brace, paddle gear, the balance beam
//  C  wb_boat_shed        ~400x230  an open boat-shed on posts: a ship in frame on the stocks, keel blocks, shores and staging, a flat gable over it
//  C  wb_fish_hall        ~400x220  the open-sided fish-market hall: posts with knee braces, a louvred roof lantern, stalls, a steelyard hung high
//  C  wb_cog_bow          ~280x280  a sunk cog's bow rearing out of the silt: clinker strakes, the raking stem, the forecastle on its beams, barnacles
// Part A: the wheel, the treadwheel crane, the drowned warehouse.
import * as K from './_bgobj_kit.mjs';
const { mk, Cv, at, hash, pn, Bk, Wd, Dp, Cd, Ir, Ea, Rg, Rb, Bn, Dt } = K;

// the great lifting wheel, face on: an iron tyre on twelve oak felloes (joints and clench bolts), oak spokes tapering from a hooped nave, round hand-pegs standing
// out past the tyre with swelled ends. Light from the upper right: the tyre's outer edge and the felloes' inner edge catch it on opposite sides, as a ring does.
export function greatWheel(T, cx, cy, R, o = {}) { const ft = o.ft ?? 14, ty = 4, nS = o.spokes ?? 12, nP = o.pegs ?? 20, hubR = o.hub ?? 18, pL = o.pegL ?? 10, b = o.b ?? 1.5, rIn = R - ty - ft;
  for (let i = 0; i < nS; i++) { const a = (i + 0.25) / nS * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), sg = (-sa - ca) > 0 ? 1 : -1;
    for (let r = hubR - 2; r < rIn + 3; r += 0.5) { const w = 9 - 4 * (r - hubR) / (rIn - hubR); for (let k = -w / 2; k <= w / 2; k += 0.5) { const e = sg * k / (w / 2); T.px(cx + ca * r - sa * k, cy + sa * r + ca * k, at(Wd, b + (e > 0.5 ? 1 : e < -0.5 ? -0.9 : 0.15))); } } }
  for (let y = Math.floor(cy - R - 1); y <= cy + R + 1; y++) for (let x = Math.floor(cx - R - 1); x <= cx + R + 1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > R || d < rIn) continue;
    const ang = Math.atan2(y + 0.5 - cy, x + 0.5 - cx), u = Math.cos(ang) - Math.sin(ang), seg = ((ang + Math.PI) / (Math.PI * 2)) * 12, sf = seg - Math.floor(seg);
    if (d > R - ty) T.px(x, y, at(Ir, 1.8 + (d > R - 1 ? (u > 1.1 ? 3.2 : u > 0.5 ? 2.2 : u < -0.7 ? -0.8 : 0.4) : d > R - 2 && u > 0.8 ? 1.4 : d < R - ty + 1 ? -0.6 : 0.3)));
    else { let t = b + 0.2 + (u > 0.7 ? 0.6 : u < -0.7 ? -0.5 : 0); if (d < rIn + 1.5) t += u < -0.6 ? 1.1 : -0.8; else if (d > R - ty - 1.5) t -= 0.9; if (sf < 0.01 || sf > 0.99) t = 0.2; if (K.vnoise(x / 6, y / 6, 3) > 0.78) t -= 0.6; T.px(x, y, at(Wd, t)); } }
  for (let s = 0; s < 12; s++) for (const f of [0.08, 0.92]) { const a = (s + f) / 12 * Math.PI * 2 - Math.PI, r = R - ty - ft / 2; K.bolt(T, Math.round(cx + Math.cos(a) * r) - 1, Math.round(cy + Math.sin(a) * r) - 1); }
  for (let i = 0; i < nP; i++) { const a = (i + 0.5) / nP * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), sg = (-sa - ca) > 0 ? 1 : -1;
    for (let r = R; r < R + pL; r += 0.5) for (let k = -1.5; k <= 1.5; k += 0.5) { const e = sg * k / 1.5; T.px(cx + ca * r - sa * k, cy + sa * r + ca * k, at(Wd, b + 0.4 + (e > 0.4 ? 1 : e < -0.4 ? -0.9 : 0))); }
    const ex = cx + ca * (R + pL), ey = cy + sa * (R + pL); for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (x * x + y * y <= 4.5) T.px(ex + x, ey + y, at(Wd, b + 0.6 + (x - y > 1 ? 1.1 : x - y < -1 ? -0.9 : 0))); }
  for (let y = -hubR; y <= hubR; y++) for (let x = -hubR; x <= hubR; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > hubR) continue; const u = (x - y) / hubR; let c;
    if (d > hubR - 3 || (d > 9 && d < 11)) c = at(Ir, 1.7 + (u > 0.5 ? 1.4 : u < -0.6 ? -0.7 : 0)); else if (d > 7) c = at(Wd, b + 0.3 + (u > 0.4 ? 0.9 : u < -0.5 ? -0.8 : 0)); else if (Math.abs(x + 0.5) < 4 && Math.abs(y + 0.5) < 4) c = at(Ir, 2.5 + (u > 0.2 ? 1 : u < -0.3 ? -1 : 0)); else c = Ir[1]; T.px(cx + x, cy + y, c); }
  for (let a = 0; a < 6; a++) K.bolt(T, Math.round(cx + Math.cos(a * Math.PI / 3 + 0.3) * 13) - 1, Math.round(cy + Math.sin(a * Math.PI / 3 + 0.3) * 13) - 1); }

// the lifting bar: a squared oak rack with iron teeth along its right side (where the pinion bites), iron shoes every so often
function rack(T, x, y0, y1) { for (let y = y0; y < y1; y++) { for (let i = 0; i < 8; i++) T.px(x - 5 + i, y, at(Wd, 1.3 + (i === 7 ? 1 : i === 6 ? 0.5 : i === 0 ? -0.9 : 0))); const k = (y - y0) % 6; if (k < 4) { const len = k === 0 || k === 3 ? 2 : 3; for (let i = 0; i < len; i++) T.px(x + 3 + i, y, k === 0 ? Ir[4] : at(Ir, 2.2 - i * 0.4)); } if ((y - y0) % 44 < 4) for (let i = 0; i < 8; i++) T.px(x - 5 + i, y, at(Ir, (y - y0) % 44 === 0 ? 3.4 : 1.8 + (i > 5 ? 1 : 0))); } }

export const sluiceWheel = () => mk(420, 358, (T) => { const cx = 214, cy = 146, R = 106, yW = 326, yb = 357, dk = 264, L0 = 40, L1 = 382, pw = 18, rx = cx - 22, g0 = rx - 66, g1 = rx + 66, gt = 286, tide = 312;
  // raking shores from high on the posts down to piles in the river, then the flat gable roof, the eave band, the head beam and the posts
  for (const [xa, xb, s] of [[L0 + 8, 10, 1], [L1 - 8, 410, -1]]) { K.brace(T, xa, 98, xb, yW + 6, 11, { R: Bk, b: 2.1, seed: xa }); K.pile(T, xb + s * 1, yW - 16, yb + 1, { w: 12, tide, top: 'cut', seed: xb, R: Bk, b: 2.2 }); }
  K.gable(T, L0 - 12, L1 + 12, 44, 30, { fill: 'boards', bw: 6, seed: 3 }); K.eave(T, L0 - 14, L1 + 14, 41, 5);
  for (const x0 of [L0, L1 - pw]) K.timber(T, x0, 46, x0 + pw, yb + 1, { R: Bk, b: 2.3, seed: x0 });
  K.timber(T, L0 - 6, 46, L1 + 6, 60, { R: Bk, b: 2.4, end: true }); for (const x of [L0 + 4, L1 - pw + 4]) { K.strap(T, x, 47, x + 10, 59, { step: 5 }); }
  for (const s of [-1, 1]) { const px = s < 0 ? L0 + pw : L1 - pw; K.brace(T, px, 112, px - s * 48, 60, 8, { R: Bk, b: 2.2, seed: px }); K.brace(T, px, cy + 52, px - s * 40, cy + 7, 7, { R: Bk, b: 2, seed: px + 1 }); }
  // the bearing beam the shaft runs in (behind the wheel) and the bearing block strapped to it
  K.timber(T, L0 + pw, cy - 7, L1 - pw, cy + 7, { R: Bk, b: 1.8, end: true }); K.timber(T, cx - 30, cy - 14, cx + 30, cy + 14, { R: Bk, b: 1.6, end: true }); for (const x of [cx - 26, cx + 20]) K.strap(T, x, cy - 14, x + 6, cy + 14, { step: 7 });
  // the rack: from its guide under the head beam down past the pinion to the gate's stirrup; the pinion's teeth just show behind the nave
  rack(T, rx, 66, gt + 4); for (let y = 62; y < 70; y++) for (let x = rx - 9; x < rx + 9; x++) T.px(x, y, at(Ir, 1.6 + (y === 62 ? 1.6 : 0) + (x === rx + 8 ? 0.8 : 0))); K.bolt(T, rx - 8, 64); K.bolt(T, rx + 6, 64);
  for (let a = 0; a < 22; a++) { const an = a / 22 * Math.PI * 2, r = (a & 1) ? 22 : 25; for (let q = 18; q < r; q++) T.px(cx + Math.round(Math.cos(an) * q), cy + Math.round(Math.sin(an) * q), at(Ir, 1.6 + (Math.cos(an) - Math.sin(an) > 0.6 ? 1.3 : 0))); }
  // the gate: tarred guide posts with iron channels, the leaf of heavy planks between them, iron straps, the top rail and the rack's stirrup
  for (const [gx, s] of [[g0 - 16, 1], [g1, -1]]) { K.timber(T, gx, dk + 6, gx + 16, yb + 1, { R: Bk, b: 2.1, seed: gx }); for (let y = dk + 8; y < yb + 1; y++) { T.px(s > 0 ? gx + 15 : gx, y, Ir[3]); T.px(s > 0 ? gx + 14 : gx + 1, y, Ir[1]); } }
  for (let y = gt; y < yb + 1; y++) for (let x = g0; x < g1; x++) { const d = (y - gt) % 10; T.px(x, y, at(Wd, 1.1 + (d === 0 ? 1 : d === 9 ? -0.9 : d === 1 ? 0.3 : 0) + (x >= g1 - 2 ? 0.6 : x < g0 + 2 ? -0.6 : 0) + (K.vnoise(x / 9, y / 4, 6) > 0.8 ? -0.6 : 0))); }
  K.brace(T, g0 + 6, yW - 2, g1 - 8, gt + 6, 8, { R: Wd, b: 1.6, seed: 9 }); K.timber(T, g0 - 2, gt - 6, g1 + 2, gt + 2, { R: Wd, b: 1.6, end: true });
  for (const bx of [g0 + 4, g1 - 8]) K.strap(T, bx, gt + 2, bx + 4, yb + 1, { step: 10 }); K.strap(T, g0, gt + 20, g1, gt + 23, { step: 16 });
  T.rect(rx - 8, gt - 12, 16, 8, Ir[2]); T.hline(rx - 8, rx + 7, gt - 12, Ir[4]); T.vline(rx + 7, gt - 11, gt - 5, Ir[3]); K.bolt(T, rx - 6, gt - 10); K.bolt(T, rx + 4, gt - 10);
  // the deck the haulers stand on: plank edge, beam, joist ends; the rack through it in its iron collar, the dog (pawl) on its pin biting the teeth
  K.timber(T, L0 + pw, dk, L1 - pw, dk + 6, { R: Wd, b: 1.5, end: true }); K.timber(T, L0 + pw, dk + 6, L1 - pw, dk + 13, { R: Bk, b: 2 }); for (let x = L0 + pw + 6; x < L1 - pw - 4; x += 15) { T.rect(x, dk + 7, 5, 5, at(Wd, 2)); T.px(x + 4, dk + 7, Wd[3]); }
  rack(T, rx, dk - 4, dk + 14); T.rect(rx - 8, dk - 4, 17, 5, Ir[2]); T.hline(rx - 8, rx + 8, dk - 4, Ir[4]);
  { const px = rx + 18, py = dk - 6; T.rect(px - 3, py - 1, 7, 7, Ir[1]); T.hline(px - 3, px + 3, py - 1, Ir[3]); T.px(px, py + 2, Ir[4]); for (let i = 0; i <= 11; i++) { const x = px - Math.round(i * 0.7), y = py + 1 - Math.round(i * 1.0); T.px(x, y, Ir[3]); T.px(x - 1, y, Ir[2]); T.px(x + 1, y, Ir[1]); } }
  // tide and weed on everything standing in the river
  for (const [x0, x1] of [[L0, L0 + pw], [L1 - pw, L1], [g0 - 16, g1 + 16]]) { K.tideLine(T, x0, x1, tide, { band: 4 }); K.weed(T, x0, x1, tide + 1, 9, { seed: x0, dens: 0.7 }); K.barnacles(T, x0, x1, tide + 3, yW, { seed: x0, dens: 0.5 }); }
  for (const [xa, xb] of [[L0 + pw, cx - 78], [cx + 80, L1 - pw - 18]]) { for (let x = xa + 6; x < xb; x += 30) K.timber(T, x, dk - 26, x + 4, dk, { R: Bk, b: 2.2 }); K.timber(T, xa, dk - 28, xb, dk - 24, { R: Bk, b: 2.4, end: true }); K.timber(T, xa, dk - 14, xb, dk - 12, { R: Bk, b: 1.8 }); }
  K.lantern(T, L0 + pw + 22, 60); K.lantern(T, L1 - pw - 22, 60, { lit: false });
  // the wheel, standing proud of all of it, then the ladder up the right post, then the river
  greatWheel(T, cx, cy, R, { spokes: 12, pegs: 20, hub: 18, pegL: 10, b: 1.5 });
  { const lx = L1 - pw - 16; for (let y = dk - 2; y < yW; y++) { T.px(lx, y, Wd[1]); T.px(lx + 1, y, Wd[2]); T.px(lx + 10, y, Wd[2]); T.px(lx + 11, y, Wd[3]); if ((y - dk) % 9 === 4) T.hline(lx + 2, lx + 9, y, Wd[3]); } }
  K.water(T, 4, 416, yW, yb + 1, { seed: 4, moonX: 330 }); K.reflect(T, 4, 416, yW, yb + 1 - yW, { seed: 3 }); });

// 2: a treadwheel dock crane on a staging of piles: the crane-house boarded and tarred, open at the front where the walking wheel turns (twin rims, the treads
// between them end-on, spokes to a hooped axle with the rope wound on it), the jib raking out from under the eave on its strut, the rope over the head-sheave to a
// hook and a slung bale
export const treadCrane = () => mk(320, 340, (T) => { const yb = 339, yW = 320, dk = 266, tide = 308, cx = 118, wy = 186, wr = 70, hx = 280, hy = 28;
  for (let i = 0; i < 4; i++) { const xa = 22 + i * 52, xb = xa + 52; K.brace(T, xa + 4, dk + 12, xb - 4, yW - 2, 4, { R: Bk, b: 1.8, seed: i }); K.brace(T, xb - 4, dk + 12, xa + 4, yW - 2, 4, { R: Bk, b: 2.1, seed: i + 5 }); }
  for (const px of [22, 74, 126, 178, 230]) K.pile(T, px, dk + 4, yb + 1, { w: 11, tide, top: 'cut', seed: px, R: Bk, b: 2.3 });
  K.timber(T, 8, dk, 248, dk + 7, { R: Wd, b: 1.5, end: true }); K.timber(T, 8, dk + 7, 248, dk + 13, { R: Bk, b: 2 }); for (let x = 12; x < 244; x += 14) { T.rect(x, dk + 8, 4, 4, Wd[2]); T.px(x + 3, dk + 8, Wd[3]); }
  // the house
  K.boards(T, 28, 110, 212, dk, { seed: 3, bw: 7, b: 1.5 }); for (let y = 120; y < dk; y++) for (let x = 42; x < 196; x++) T.px(x, y, at(Dp, 0.7 + (y > dk - 12 ? 0.6 : 0) + (x > 190 ? 0.5 : 0)));
  for (const px of [28, 196]) K.timber(T, px, 108, px + 14, dk, { R: Bk, b: 2.2, seed: px }); K.timber(T, 20, 102, 220, 112, { R: Bk, b: 2.3, end: true }); K.timber(T, 42, 112, 196, 120, { R: Bk, b: 1.6 });
  K.gable(T, 12, 228, 102, 52, { fill: 'strakes', sh: 7, seed: 4 }); K.eave(T, 10, 230, 99, 4);
  // the rope (behind the wheel's front rim): off the axle barrel up to the guide sheave under the eave, then up the jib to the head
  K.rope(T, cx + 10, wy - 8, 196, 96, 0); K.rope(T, 196, 92, hx - 4, hy - 2, 0);
  // the walking wheel: the back rim seen a little up and right, then the front rim, the treads end-on between, spokes, the axle with its rope barrel
  const ring = (ox, oy, r0, r1, f) => { for (let y = Math.floor(wy - r1 - 1); y <= wy + r1 + 1; y++) for (let x = Math.floor(cx - r1 - 1); x <= cx + r1 + 1; x++) { const d = Math.hypot(x + 0.5 - cx - ox, y + 0.5 - wy - oy); if (d > r1 || d < r0) continue; const ang = Math.atan2(y + 0.5 - wy - oy, x + 0.5 - cx - ox); f(x, y, d, ang, Math.cos(ang) - Math.sin(ang)); } };
  ring(4, -3, wr - 5, wr, (x, y, d, a, u) => T.px(x, y, at(Wd, 0.9 + (u > 0.7 ? 0.6 : 0))));
  for (let i = 0; i < 10; i++) { const a = (i + 0.5) / 10 * Math.PI * 2; K.spar(T, cx + 4, wy - 3, cx + 4 + Math.cos(a) * (wr - 5), wy - 3 + Math.sin(a) * (wr - 5), 4, 3, { R: Wd, b: 0.9 }); }
  for (let i = 0; i < 36; i++) { const a = i / 36 * Math.PI * 2, r = wr - 3, x = Math.round(cx + 2 + Math.cos(a) * r), y = Math.round(wy - 1.5 + Math.sin(a) * r), u = Math.cos(a) - Math.sin(a); T.rect(x - 2, y - 2, 5, 4, at(Wd, 1.4 + (u > 0.5 ? 0.8 : 0))); T.hline(x - 2, x + 2, y - 2, at(Wd, 2.6 + (u > 0.5 ? 0.6 : 0))); }
  ring(0, 0, wr - 6, wr, (x, y, d, a, u) => T.px(x, y, at(Wd, 1.6 + (d > wr - 1 ? (u > 0.6 ? 1.2 : u < -0.7 ? -0.8 : 0.3) : d < wr - 5 ? (u < -0.6 ? 0.9 : -0.8) : 0))));
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; K.spar(T, cx, wy, cx + Math.cos(a) * (wr - 5), wy + Math.sin(a) * (wr - 5), 6, 4, { R: Wd, b: 1.5 }); }
  for (let y = -12; y <= 12; y++) for (let x = -12; x <= 12; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > 12) continue; T.px(cx + x, wy + y, d > 10 ? at(Ir, 1.8 + (x - y > 4 ? 1.2 : 0)) : d > 5 ? at(Rg, 1.8 + ((Math.round(d * 2) & 1) ? 0.7 : 0) + (x - y > 3 ? 0.6 : 0)) : at(Ir, 2.3 + (x - y > 0 ? 1 : -0.6))); }
  // the jib on its strut, iron straps at the joints, the head-sheave, the fall to the hook and the slung bale
  K.brace(T, 204, 110, 252, 66, 6, { R: Bk, b: 2.2, seed: 4 }); K.brace(T, 192, 104, hx, hy, 10, { R: Bk, b: 2.4, seed: 7 }); for (const [sx, sy] of [[200, 100], [250, 64]]) { T.rect(sx - 4, sy - 3, 9, 6, Ir[2]); T.hline(sx - 4, sx + 4, sy - 3, Ir[4]); }
  for (let a = 0; a < 32; a++) { const an = a / 32 * Math.PI * 2; T.px(hx + Math.round(Math.cos(an) * 7), hy + Math.round(Math.sin(an) * 7), Math.cos(an) - Math.sin(an) > 0.5 ? Ir[4] : Ir[2]); } T.rect(hx - 2, hy - 2, 5, 5, Ir[3]); T.px(hx, hy, Ir[1]);
  K.rope(T, hx + 7, hy, hx + 7, 160, 0); K.hook(T, hx + 7, 160); K.rope(T, hx - 6, 182, hx + 7, 170, 0); K.rope(T, hx + 20, 182, hx + 8, 170, 0); K.bale(T, hx - 9, 204, 32, 22, { b: 1.4 });
  K.water(T, 0, 254, yW, yb + 1, { seed: 6, moonX: 200 }); K.reflect(T, 0, 254, yW, yb + 1 - yW, { seed: 5 }); });

// 3: a drowned warehouse leaning in the silt: three storeys of tarred clinker on an oak frame (corner posts, floor beams with joist ends), the ground storey sunk
// in black silt to the first-floor sills (its loophole choked to the lintel), the loophole stack under the hoist beam's end at the gable, the block, the rope and
// hook, shuttered windows (one dim pane), a tide line where the flood stood; the whole frame racked over to the right
export const drownedHouse = () => mk(240, 340, (T) => { const S = new Cv(240, 340), x0 = 26, w = 168, top = 96, cx = x0 + 84, F = [{ y1: 352 }, { y1: 262 }, { y1: 176 }];
  K.strakes(S, x0, top, x0 + w, 340, { seed: 5, ref: 340, b: 1.5 });
  for (const fy of [176, 262]) { K.timber(S, x0 - 4, fy, x0 + w + 4, fy + 7, { R: Bk, b: 2.4, end: true }); for (let x = x0 + 8; x < x0 + w - 6; x += 15) { S.rect(x, fy + 1, 4, 4, Bk[3]); S.px(x + 3, fy + 1, Bk[4]); } }
  K.timber(S, x0, top, x0 + 9, 340, { R: Bk, b: 2 }); K.timber(S, x0 + w - 9, top, x0 + w, 340, { R: Bk, b: 2.3 });
  for (const f of F) K.loophole(S, cx, f.y1, { w: 40, h: 62, sill: 8 });
  for (const [dx, i, lt, sh] of [[36, 1, false, -1], [132, 1, true, 0], [36, 2, false, 0], [132, 2, false, 1]]) K.window(S, x0 + dx, F[i].y1 - 76, 24, 32, { lit: lt, dim: -0.8, shutter: sh, fR: Bk, sR: Wd, sb: 1.2 });
  K.gable(S, x0 - 6, x0 + w + 6, top, 64, { fill: 'boards', bw: 6, seed: 7 }); K.eave(S, x0 - 8, x0 + w + 8, top - 2, 4);
  { const ey = top - 26; S.rect(cx - 6, ey, 12, 11, Bk[2]); S.hline(cx - 6, cx + 5, ey, Bk[4]); S.vline(cx + 5, ey + 1, ey + 10, Bk[3]); S.rect(cx - 3, ey + 3, 5, 5, Bk[0]); S.rect(cx - 2, ey + 4, 3, 3, Wd[2]); K.block(S, cx, ey + 11, 8); K.rope(S, cx - 1, ey + 22, cx - 1, top + 50, 0); K.rope(S, cx + 2, ey + 22, cx + 2, top + 36, 0); K.hook(S, cx - 1, top + 50); }
  K.tideLine(S, x0, x0 + w, 236, { band: 4 }); K.weed(S, x0, x0 + w, 237, 8, { seed: 3, dens: 0.55 }); K.barnacles(S, x0, x0 + w, 238, 250, { seed: 4, dens: 0.22 });
  for (let y = 0; y < 340; y++) { const sh = Math.round((310 - y) / 15); for (let x = 0; x < 240; x++) { const c = S.get(x, y); if (c >>> 24) T.px(x + sh, y, c); } }
  // things half sunk, then the silt heaped to the first-floor sills, smooth and wet, and a skin of water in front
  K.barrel(T, 62, 286, 30, 22, { b: 1.2 }); K.spar(T, 176, 300, 222, 236, 6, 4, { R: Bk, b: 2.2 }); for (let i = 0; i < 4; i++) T.px(220 - i, 238 + i, Bn[1]);
  for (let x = 2; x < 236; x++) { const q = (x - 2) / 234, t2 = 278 - Math.round(8 * Math.sin(q * Math.PI) * (0.8 + 0.2 * pn(x, 32, 2))); for (let y = t2; y < 328; y++) { const d = y - t2; T.px(x, y, d === 0 ? Cd[2] : d === 1 ? Dt[2] : d < 5 ? Dt[1] : K.vnoise(x / 34, y / 9, 3) > 0.74 ? Ea[1] : Dt[0]); } }
  for (const [bx, by] of [[40, 284], [150, 272], [196, 278]]) { T.hline(bx, bx + 3, by, Bn[1]); T.px(bx + 1, by - 1, Bn[2]); }
  K.water(T, 0, 240, 328, 340, { seed: 5 }); for (const [px, h] of [[10, 74], [230, 50]]) K.pile(T, px, 328 - h, 340, { w: 9, tide: 318, top: px > 100 ? 'broken' : 'round', seed: px, b: 1.3 }); });

export const ITEMS = [
  { k: 'wb_sluice_wheel', title: 'THE GREAT SLUICE WHEEL on its tarred gantry: a lifting wheel with hand-pegs driving the toothed rack that lifts the shut gate, an iron dog on the deck holding it', paint: sluiceWheel },
  { k: 'wb_tread_crane', title: 'A treadwheel dock crane on a pile staging: the walking wheel in a tarred crane-house, the jib raking out, rope to a hook and a slung bale', paint: treadCrane },
  { k: 'wb_drowned_house', title: 'A drowned warehouse leaning in the silt: loophole stack under the hoist at the gable, silt to the first-floor sills, a tide line', paint: drownedHouse },
];

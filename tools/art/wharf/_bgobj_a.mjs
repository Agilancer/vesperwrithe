// The Drowned Wharf background objects, 10 monumental landmarks (alpha, foot at the bottom centre, a step darker than what he touches). Roster:
//  A  wb_sluice_wheel     ~420x360  THE GREAT SLUICE WHEEL in its stone gate-tower: a LIFTING wheel (iron tyre on oak felloes, oak spokes, hand-pegs to haul on),
//                                   overhung on its axle from an oak A-frame bearing, the chain drum behind it, the gate chain down to the shut leaf in its slot,
//                                   a ratchet ring and a pawl holding the load; the working gallery under it; tide-greened piers with fenders. Not a mill wheel.
//  A  wb_tread_crane      ~300x330  a treadwheel dock crane: a timber crane-house on a stone pier, the walking wheel, the jib raking out, rope to a hook and a bale
//  A  wb_drowned_house    ~200x330  a tall warehouse leaning in the silt: loophole stack under the hoist beam at the gable, the ground storey under the silt
//  B  wb_net_tower        ~130x330  a tall tarred net-loft tower: three lofts, a davit arm, nets drying on its outrigger poles, a ladder, a lean-to
//  B  wb_beacon           ~140x350  a river beacon: a braced oak trestle tower on a pile-and-stone foot, a ladder, the cold cresset (black coals) on top
//  B  wb_water_gate       ~380x300  the water-gate arch in the city wall: river towers, the portcullis raised in its slot, an oak fender frame, the waterway
//  B  wb_mitre_gate       ~330x220  a lock's mitre gate leaf seen square: heel and mitre posts, rails, a diagonal brace, paddle gear, the balance beam
//  C  wb_boat_shed        ~400x230  an open boat-shed on posts: a ship in frame on the stocks, keel blocks, shores and staging, a flat gable over it
//  C  wb_fish_hall        ~400x220  the open-sided fish-market hall: posts with knee braces, a louvred roof lantern, stalls, a steelyard hung high
//  C  wb_cog_bow          ~280x280  a sunk cog's bow rearing out of the silt: clinker strakes, the raking stem, the forecastle on its beams, barnacles
// Part A: the wheel, the treadwheel crane, the drowned warehouse.
import * as K from './_bgobj_kit.mjs';
const { mk, Cv, at, hash, pn, lit, Bk, Wd, Dp, St, Cd, Mi, Wt, Mo, Ir, Ea, Lf, Gr, Rg, Rb, Sl, Bn, Dt, Ru } = K;

// the great wheel itself: tyre, felloes in twelve segments with their joints and bolts, sixteen spokes tapering from a hooped nave, hand-pegs standing out from the tyre
export function greatWheel(T, cx, cy, R, o = {}) { const ft = o.ft ?? 11, ty = 3, nS = o.spokes ?? 16, nP = o.pegs ?? 24, hubR = o.hub ?? 20;
  // spokes first (the rim and the nave lap over their ends): oak, 7 tapering to 4, the face toward the light lit
  for (let i = 0; i < nS; i++) { const a = (i + 0.5) / nS * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a); for (let r = hubR - 2; r < R - ty - ft + 3; r++) { const w = 7 - 3 * (r - hubR) / (R - hubR); for (let k = -w / 2; k <= w / 2; k += 0.5) { const x = cx + ca * r - sa * k, y = cy + sa * r + ca * k, q = (k + w / 2) / w, lt = -sa * 0.0 + (ca - sa) * 0.5; T.px(x, y, at(Wd, 1.9 + (q > 0.7 ? 0.9 : q < 0.25 ? -0.9 : 0.1) + (lt > 0.3 ? 0.3 : 0))); } } }
  // the rim: an iron tyre over oak felloes
  for (let y = Math.floor(cy - R - 1); y <= cy + R + 1; y++) for (let x = Math.floor(cx - R - 1); x <= cx + R + 1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > R || d < R - ty - ft) continue; const ang = Math.atan2(y + 0.5 - cy, x + 0.5 - cx), u = Math.cos(ang) - Math.sin(ang), seg = ((ang + Math.PI) / (Math.PI * 2)) * 12, sf = seg - Math.floor(seg);
    if (d > R - ty) T.px(x, y, at(Ir, 2 + (u > 0.6 ? 1.2 : u < -0.8 ? -1 : 0) + (d > R - 1 ? -0.6 : 0)));
    else { let t = 1.8 + (u > 0.6 ? 0.8 : u < -0.7 ? -0.6 : 0) + (d < R - ty - ft + 2 ? -0.8 : d > R - ty - 2 ? 0.4 : 0); if (sf < 0.012 || sf > 0.988) t = 0.2; if (K.vnoise(x / 6, y / 6, 3) > 0.76) t -= 0.6; T.px(x, y, at(Wd, t)); } }
  for (let s = 0; s < 12; s++) for (const f of [0.3, 0.7]) { const a = (s + f) / 12 * Math.PI * 2 - Math.PI, r = R - ty - ft / 2; K.bolt(T, Math.round(cx + Math.cos(a) * r) - 1, Math.round(cy + Math.sin(a) * r) - 1); }
  // hand-pegs: a round oak peg through the felloe, standing out past the tyre, its end swelled to a knob
  for (let i = 0; i < nP; i++) { const a = i / nP * Math.PI * 2 + 0.07, ca = Math.cos(a), sa = Math.sin(a); for (let r = R - 1; r < R + (o.pegL ?? 11); r++) for (let k = -1.5; k <= 1.5; k += 0.5) { const q = (k + 1.5) / 3; T.px(cx + ca * r - sa * k, cy + sa * r + ca * k, at(Wd, 2.2 + (q > 0.6 ? 0.9 : q < 0.3 ? -0.9 : 0))); }
    const ex = cx + ca * (R + (o.pegL ?? 11)), ey = cy + sa * (R + (o.pegL ?? 11)); for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (x * x + y * y <= 4.5) T.px(ex + x, ey + y, at(Wd, 2.4 + (x - y > 1 ? 1 : x - y < -1 ? -0.8 : 0))); }
  // the nave: hooped oak, the ratchet ring in front of it, the axle end and its bolts
  const rr = hubR + 6; for (let y = -rr; y <= rr; y++) for (let x = -rr; x <= rr; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > rr) continue; const ang = Math.atan2(y + 0.5, x + 0.5), u = (x - y) / rr; let c;
    if (d > hubR) { const tooth = ((ang + Math.PI) / (Math.PI * 2) * 30) % 1; if (d > hubR + 1 + tooth * 5) continue; c = at(Ir, 1.8 + (u > 0.5 ? 1 : u < -0.6 ? -0.8 : 0)); }
    else if (d > hubR - 3) c = at(Ir, 1.6 + (u > 0.5 ? 1.2 : 0)); else if (d > 9) c = at(Wd, 1.8 + (u > 0.4 ? 0.9 : u < -0.5 ? -0.8 : 0)); else if (d > 7) c = Ir[1]; else c = at(Ir, 2.6 + (u > 0.2 ? 1 : u < -0.4 ? -0.8 : 0)); T.px(cx + x, cy + y, c); }
  for (let a = 0; a < 6; a++) K.bolt(T, Math.round(cx + Math.cos(a * Math.PI / 3 + 0.3) * 13) - 1, Math.round(cy + Math.sin(a * Math.PI / 3 + 0.3) * 13) - 1); }
// the chain drum seen end-on behind the wheel: an oak drum with an iron flange, the chain wound on it as a ring of links
function drum(T, cx, cy, r) { for (let y = -r - 5; y <= r + 5; y++) for (let x = -r - 5; x <= r + 5; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r + 5) continue; const ang = Math.atan2(y + 0.5, x + 0.5), u = (x - y) / r;
    if (d > r) { const k = Math.floor((ang + Math.PI) / (Math.PI * 2) * 40); T.px(cx + x, cy + y, (k & 1) ? at(Ir, 1.4 + (u > 0.4 ? 1 : 0)) : (d > r + 1.5 && d < r + 3.5 ? Dp[0] : at(Ir, 2 + (u > 0.4 ? 1 : 0)))); } else if (d > r - 3) T.px(cx + x, cy + y, at(Ir, 1.2 + (u > 0.5 ? 0.8 : 0))); else T.px(cx + x, cy + y, at(Wd, 1.2 + (u > 0.4 ? 0.6 : u < -0.5 ? -0.6 : 0) + ((Math.round(d) % 5) === 0 ? -0.5 : 0))); } }
// a block of big tide-greened stone with fenders (the wharf's quay face) in a box, its own course reference
const pierStone = (T, x0, y0, x1, y1, o = {}) => K.quay(T, x0, y0, x1, y1, { ch: 16, bw: 34, ox: x0, fp: 0, seed: o.seed ?? 3, b: o.b ?? 2, tide: o.tide ?? -1, cdens: 0.5, ref: y1, ...o });

export const sluiceWheel = () => mk(420, 360, (T) => { const cx = 216, cy = 168, R = 122, yb = 359, gal = 300, yW = 340, sx = cx - 34, sw = 116, P0 = 16, P1 = 404, pw = 58;
  // the tower's back wall in the opening (dark, receding), with a slit on the moon
  pierStone(T, P0 + pw, 26, P1 - pw, gal, { seed: 7, b: 1.2, cramps: false }); K.shade(T, P0 + pw, 26, P1 - pw, gal, 1); for (const [lx, ly] of [[120, 60], [312, 60]]) { T.rect(lx - 3, ly, 7, 36, Dp[0]); for (let y = ly + 2; y < ly + 34; y++) for (let x = lx - 2; x < lx + 3; x++) T.px(x, y, at(Mi, (y - ly) / 36 * 1.8)); }
  // the drum and the gate chain going down from its left side, through the gallery, to the leaf's eye
  drum(T, cx, cy, 30); K.chainV(T, cx - 33, cy, gal + 10, { s: 8 });
  greatWheel(T, cx, cy, R, { spokes: 16, pegs: 24, hub: 20 });
  // the A-frame carrying the front bearing: two raking oak legs from the gallery to the bearing block under the axle, a tie, iron straps; the pawl on its pin
  K.brace(T, cx - 70, gal, cx - 8, cy + 22, 9, { R: Wd, b: 1.7 }); K.brace(T, cx + 70, gal, cx + 8, cy + 22, 9, { R: Wd, b: 2 }); K.timber(T, cx - 52, gal - 50, cx + 52, gal - 43, { R: Wd, b: 1.9, end: true });
  for (const s of [-1, 1]) K.strap(T, cx + s * 44 - 3, gal - 54, cx + s * 44 + 3, gal - 39, { step: 6 });
  K.timber(T, cx - 16, cy + 20, cx + 16, cy + 30, { R: Wd, b: 2.2, end: true }); K.strap(T, cx - 16, cy + 24, cx + 16, cy + 27, { step: 10 }); for (let a = 0; a <= 12; a++) { const an = Math.PI * (a / 12), x = cx + Math.round(Math.cos(an) * 12), y = cy + 20 - Math.round(Math.sin(an) * 4); T.px(x, y, Ir[3]); }
  { const px = cx + 34, py = cy + 8; T.rect(px - 2, py - 2, 5, 5, Ir[2]); T.px(px, py, Ir[4]); for (let i = 0; i <= 12; i++) { const x = px - Math.round(i * 0.9), y = py - Math.round(i * 0.75); T.px(x, y, Ir[3]); T.px(x, y + 1, Ir[1]); } K.brace(T, cx + 40, cy + 30, px, py + 2, 3, { R: Ir, b: 1.8 }); }
  // piers: tide-greened blocks, a corbelled cap course, a flat gable cap; fenders down at the water; the great oak head-beam over the opening
  for (const [x0, sd] of [[P0, 1], [P1 - pw, 2]]) { pierStone(T, x0, 30, x0 + pw, yb + 1, { seed: sd, tide: 322 }); for (let r = 0; r < 3; r++) for (let x = x0 - 2 - r * 2; x < x0 + pw + 2 + r * 2; x++) for (let y = 30 - (r + 1) * 4; y < 30 - r * 4; y++) T.px(x, y, y === 30 - (r + 1) * 4 ? St[4] : at(St, 2.4 + (x > x0 + pw - 1 + r * 2 ? 0.6 : 0))); K.gable(T, x0 - 8, x0 + pw + 8, 18, 18, { fill: 'boards', bw: 6, seed: sd }); for (const fx of [x0 + 10, x0 + pw - 18]) K.fender(T, fx, 250, yb + 1, { tide: 322, seed: fx }); for (const sy of [90, 170]) { T.rect(x0 + pw / 2 - 2, sy, 4, 22, Dp[0]); T.vline(x0 + pw / 2 + 2, sy, sy + 21, St[4]); } }
  K.timber(T, P0 + pw - 6, 20, P1 - pw + 6, 34, { R: Wd, b: 1.7, end: true }); for (const s of [P0 + pw, P1 - pw - 10]) K.strap(T, s, 22, s + 10, 32, { step: 4 }); for (let x = P0 + pw + 20; x < P1 - pw - 20; x += 40) K.bolt(T, x, 26);
  // the working gallery on its beam: deck, joist ends, a hand-rail on stanchions (behind the A-frame feet), a ladder down to the water at the right
  K.timber(T, P0 + pw, gal, P1 - pw, gal + 5, { R: Wd, b: 2.3, end: true }); K.timber(T, P0 + pw, gal + 5, P1 - pw, gal + 12, { R: Wd, b: 1.5 }); for (let x = P0 + pw + 4; x < P1 - pw; x += 14) { T.rect(x, gal + 6, 5, 5, at(Wd, 2.6)); T.px(x + 4, gal + 6, Wd[4]); }
  for (let x = P0 + pw + 8; x < P1 - pw; x += 36) K.timber(T, x, gal - 34, x + 4, gal, { R: Wd, b: 1.9 }); K.timber(T, P0 + pw, gal - 36, P1 - pw, gal - 32, { R: Wd, b: 2.3 }); K.timber(T, P0 + pw, gal - 18, P1 - pw, gal - 16, { R: Wd, b: 1.7 });
  // the sluice: stone under the gallery with the slot, iron guides, the leaf shut down into the water, its lifting eye on the chain
  pierStone(T, P0 + pw, gal + 12, P1 - pw, yb + 1, { seed: 9, tide: 322 }); const s0 = Math.round(sx - sw / 2), s1 = s0 + sw;
  for (let y = gal + 12; y < yb + 1; y++) for (let x = s0 - 4; x < s1 + 4; x++) T.px(x, y, at(Dp, 0.6));
  for (const gx of [s0 - 6, s1 + 2]) for (let y = gal + 12; y < yb + 1; y++) { T.px(gx, y, Ir[1]); T.px(gx + 1, y, Ir[3]); T.px(gx + 2, y, Ir[2]); T.px(gx + 3, y, Ir[1]); }
  const lt = gal + 22; for (let y = lt; y < yb + 1; y++) for (let x = s0 - 2; x < s1 + 2; x++) { const d = (y - lt) % 9; T.px(x, y, at(Wd, 1.5 + (d === 0 ? 1 : d === 8 ? -0.9 : 0) + (x >= s1 ? 0.6 : 0) + (K.vnoise(x / 5, y / 3, 3) > 0.78 ? -0.6 : 0))); }
  K.timber(T, s0 - 4, lt - 5, s1 + 4, lt + 1, { R: Wd, b: 2.1, end: true }); K.strap(T, s0 - 2, lt + 10, s1 + 2, lt + 13, { step: 12 }); for (const bx of [s0 + 10, s1 - 14]) K.strap(T, bx, lt + 1, bx + 4, yb + 1, { step: 12 });
  T.rect(sx - 4, lt - 11, 9, 6, Ir[2]); T.rect(sx - 2, lt - 9, 5, 2, Dp[0]); T.hline(sx - 4, sx + 4, lt - 11, Ir[4]); K.chainV(T, sx + 1, gal + 10, lt - 10, { s: 8 });
  K.tideLine(T, s0 - 2, s1 + 2, 322, { band: 3 }); K.weed(T, s0 - 2, s1 + 2, 323, 7, { seed: 5, dens: 0.6 });
  K.water(T, P0, P1, yW, yb + 1, { seed: 4, moonX: 300 }); K.reflect(T, P0, P1, yW, yb + 1 - yW, { seed: 3 });
  for (const [rx, ry] of [[P0 + pw + 30, 318], [P1 - pw - 26, 316]]) K.ring(T, rx, ry, 4);
  for (let y = gal - 30; y < yW; y++) { const lx = P1 - pw - 20; T.px(lx, y, Ir[2]); T.px(lx + 10, y, Ir[3]); if ((y - gal) % 8 === 0) T.hline(lx, lx + 10, y, Ir[3]); } });

// 2: a treadwheel dock crane: a timber crane-house on a stone pier, the great walking wheel seen square (two rims, the treads between them as a ring of slats,
// spokes to the axle), the axle's rope barrel, the jib raking out from the house over its king-post, the rope over the head-sheave down to a hook and a bale
export const treadCrane = () => mk(320, 340, (T) => { const yb = 339, base = 290, cx = 120, wy = 200, wr = 74;
  pierStone(T, 20, base, 230, yb + 1, { seed: 4, tide: 318 }); for (const fx of [34, 120, 206]) K.fender(T, fx, base + 6, yb + 1, { tide: 318, seed: fx }); for (let x = 16; x < 234; x++) { T.px(x, base, St[4]); T.px(x, base + 1, St[3]); }
  // the crane-house: an oak frame and boards, open where the wheel turns
  K.boards(T, 26, 110, 216, base, { seed: 3, bw: 7, b: 1.3 }); K.shade(T, 46, 120, 196, base, 1); for (const px of [26, 206]) K.timber(T, px, 100, px + 10, base, { R: Wd, b: 1.8 }); K.timber(T, 18, 96, 224, 104, { R: Wd, b: 2, end: true });
  K.gable(T, 14, 228, 98, 54, { fill: 'strakes', sh: 7, seed: 4 });
  for (let y = wy - wr; y < base; y++) for (let x = cx - wr - 4; x < cx + wr + 4; x++) { if (y < 112) continue; T.px(x, y, at(Dp, 0.6 + (y > base - 10 ? 0.6 : 0))); }
  // the walking wheel: two rims (outer and inner) with the treads (slats) between them, sixteen spokes, a hooped axle with the rope barrel
  for (let y = wy - wr - 1; y <= wy + wr + 1; y++) for (let x = cx - wr - 1; x <= cx + wr + 1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - wy), ang = Math.atan2(y + 0.5 - wy, x + 0.5 - cx), u = Math.cos(ang) - Math.sin(ang); if (d > wr) continue;
    if (d > wr - 5) T.px(x, y, at(Wd, 1.9 + (u > 0.6 ? 0.9 : u < -0.7 ? -0.7 : 0) + (d > wr - 1 ? -0.6 : 0))); else if (d > wr - 14) { const k = ((ang + Math.PI) / (Math.PI * 2)) * 64 % 1; T.px(x, y, k < 0.45 ? at(Wd, 2.1 + (u > 0.5 ? 0.8 : 0)) : at(Dp, 1)); } else if (d > wr - 19) T.px(x, y, at(Wd, 1.7 + (u > 0.6 ? 0.8 : u < -0.6 ? -0.6 : 0))); }
  for (let i = 0; i < 16; i++) { const a = (i + 0.5) / 16 * Math.PI * 2; for (let r = 10; r < wr - 18; r++) for (let k = -1.5; k <= 1.5; k += 0.5) { const q = (k + 1.5) / 3; T.px(cx + Math.cos(a) * r - Math.sin(a) * k, wy + Math.sin(a) * r + Math.cos(a) * k, at(Wd, 1.8 + (q > 0.6 ? 0.8 : q < 0.3 ? -0.8 : 0))); } }
  for (let y = -11; y <= 11; y++) for (let x = -11; x <= 11; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > 11) continue; T.px(cx + x, wy + y, d > 9 ? Ir[1] : d > 5 ? at(Rg, 2.2 + ((Math.round(d * 3) & 1) ? 0.7 : 0)) : at(Ir, 2.4 + (x - y > 0 ? 1 : 0))); }
  // the post and jib: the king-post out of the roof, the jib from the house's corner raking out to a head-sheave, a back-stay, the rope over it to a hook and a slung bale
  const jx = 214, jy = 104, hx = 300, hy = 18; K.timber(T, 186, 20, 194, 104, { R: Wd, b: 1.8 }); K.brace(T, jx - 4, jy, hx, hy, 9, { R: Wd, b: 2 }); K.brace(T, 190, 24, hx - 6, hy + 2, 3, { R: Wd, b: 1.6 }); K.brace(T, 194, 60, 250, 62, 4, { R: Wd, b: 1.8 });
  for (let a = 0; a < 28; a++) { const an = a / 28 * Math.PI * 2; T.px(hx + Math.round(Math.cos(an) * 6), hy + Math.round(Math.sin(an) * 6), Ir[an > Math.PI ? 3 : 2]); } T.rect(hx - 2, hy - 2, 5, 5, Ir[3]);
  K.rope(T, cx + 8, wy - 9, hx - 4, hy + 4, 0); K.rope(T, hx + 6, hy, hx + 6, 168, 0); K.hook(T, hx + 6, 168); K.rope(T, hx - 6, 186, hx + 6, 178, 0); K.rope(T, hx + 18, 186, hx + 7, 178, 0); K.bale(T, hx - 10, 208, 32, 22, { b: 1.5 }); });

// 3: a drowned warehouse leaning in the silt: three storeys of tarred clinker on an oak frame (corner posts, floor beams with joist ends), the ground storey under
// black silt to the first-floor sills (the lowest loophole half choked), the loophole stack under the hoist beam's end at the gable, the block, the rope and hook,
// shuttered windows (one dim pane), weed and a tide line where the flood stood, the whole frame racked a little to the right
export const drownedHouse = () => { const r = mk(240, 340, (T) => { const S = new Cv(240, 340), x0 = 24, w = 170, yS = 352, F = [{ y0: 266, y1: 352 }, { y0: 178, y1: 262 }, { y0: 94, y1: 174 }], top = 94, cx = x0 + 96;
  K.strakes(S, x0, top, x0 + w, 340, { seed: 5, ref: 340, b: 1.7 });
  for (const f of F.slice(1)) { const fy = f.y1; K.timber(S, x0 - 4, fy, x0 + w + 4, fy + 6, { R: Wd, b: 1.7, end: true }); for (let x = x0 + 8; x < x0 + w - 6; x += 15) { S.rect(x, fy + 1, 4, 4, Wd[3]); S.px(x + 3, fy + 1, Wd[4]); } }
  K.timber(S, x0, top, x0 + 8, 340, { R: Bk, b: 1.9 }); K.timber(S, x0 + w - 8, top, x0 + w, 340, { R: Bk, b: 2.1 });
  F.forEach((f, i) => K.loophole(S, cx, f.y1, { w: 40, h: 66, sill: 8 }));
  for (const [dx, i, lt, sh] of [[36, 1, false, -1], [150, 1, true, 0], [36, 2, false, 0], [150, 2, false, 1], [36, 0, false, 0], [150, 0, false, 0]]) { const f = F[i]; K.window(S, x0 + dx, f.y1 - 44 - 32, 24, 32, { lit: lt, shutter: sh }); }
  K.gable(S, x0 - 6, x0 + w + 6, top, 66, { fill: 'boards', bw: 6, seed: 7 }); { const ey = top - 24; S.rect(cx - 5, ey, 11, 10, Wd[2]); S.hline(cx - 5, cx + 5, ey, Wd[4]); S.vline(cx + 5, ey + 1, ey + 9, Wd[3]); S.rect(cx - 3, ey + 2, 4, 4, Wd[1]); K.block(S, cx, ey + 10, 8); K.rope(S, cx - 1, ey + 21, cx - 1, top + 54, 0); K.rope(S, cx + 2, ey + 21, cx + 2, top + 40, 0); K.hook(S, cx - 1, top + 54); }
  K.tideLine(S, x0, x0 + w, 236, { band: 4 }); K.weed(S, x0, x0 + w, 237, 9, { seed: 3, dens: 0.55 }); K.greened(S, x0, x0 + w, 240, 340);
  for (let y = 0; y < 340; y++) { const sh = Math.round((300 - y) / 28); for (let x = 0; x < 240; x++) { const c = S.get(x, y); if (c >>> 24) T.px(x + sh, y, c); } }
  // the silt heaped to the first-floor sills and a skin of water in front
  for (let x = 4; x < 236; x++) { const q = (x - 4) / 232, top2 = 300 - Math.round(16 * Math.sin(q * Math.PI) * (0.8 + 0.2 * pn(x, 16, 2))); for (let y = top2; y < 330; y++) { const d = y - top2; T.px(x, y, d === 0 ? Cd[2] : d === 1 ? Dt[2] : at(((y >> 2) & 1) ? Dt : Ea, 1.3)); } if (hash(x >> 1, 2, 4) > 0.9) { T.px(x, top2 + 3, Bn[1]); T.px(x + 1, top2 + 3, Bn[0]); } }
  K.water(T, 0, 240, 330, 340, { seed: 5 }); for (const [px, h] of [[10, 70], [226, 50]]) K.pile(T, px, 330 - h, 340, { w: 8, tide: 322, top: px > 100 ? 'broken' : 'round', seed: px, b: 1.3 }); }); return r; };

export const ITEMS = [
  { k: 'wb_sluice_wheel', title: 'THE GREAT SLUICE WHEEL in its gate-tower: a lifting wheel with hand-pegs on an A-frame bearing, the chain drum, ratchet and pawl, the gate shut below', paint: sluiceWheel },
  { k: 'wb_tread_crane', title: 'A treadwheel dock crane: the walking wheel in a timber crane-house on a stone pier, the jib raking out, rope to a hook and a slung bale', paint: treadCrane },
  { k: 'wb_drowned_house', title: 'A drowned warehouse leaning in the silt: loophole stack under the hoist at the gable, silt to the first-floor sills, a tide line', paint: drownedHouse },
];

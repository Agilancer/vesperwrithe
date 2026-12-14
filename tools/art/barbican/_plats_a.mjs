// Barbican ledges, part A: stone and wall-top (14).
//  bbp_walk_gutter | bbp_walk_corbels | bbp_merlon_loop | bbp_crenel_sill | bbp_coping_round | bbp_tower_floor | bbp_lead_roofwalk | bbp_stair_landing | bbp_buttress_weathering | bbp_slot_lintel | bbp_embrasure_sill | bbp_well_kerb | bbp_rubble_top | bbp_corbel_brackets
import { mk, slab, fillR, rc, idx, hash, ashlar, boards, post, nail, strapH, sootV, ST, DP, IR, WD, BK, EA, SK, OLS } from './_plats_kit.mjs';

const TOP = [5.8, 5, 4.2, 3.6];
const joint = (x, y) => (x % 16 === 15 && y > 0 && y < 3 ? -1.8 : 0);

export function partA() {
  const K = [];
  // 1. a wall-walk: flags with a lit edge, a drain gutter cut in the kerb (dark channel, lit lip), the wall's ashlar below, a scupper stone every third tile
  K.push(mk('bbp_walk_gutter', 'Wall-walk flags over a drain gutter and ashlar', 28, OLS, (img, n, W, T) => {
    slab(img, n, TOP, ST, joint); fillR(img, 0, W, 4, [2.2, 0.8, 0.5, 1.6], ST); fillR(img, 0, W, 8, [3.8], ST);
    ashlar(img, W, 9, 28, 3);
    T((x0, role, t) => { if (t % 3 === 1 || role === 's') { rc(img, x0 + 5, 9, 6, 6, (i, j) => idx(ST, (i === 0 || j === 0) ? 1.2 : i === 5 ? 4.2 : 3.2)); rc(img, x0 + 6, 10, 4, 4, DP[0]); sootV(img, x0 + 6, 15, 12); } });
  }));
  // 2. a walk on a corbel course: slab over stepped corbels, 8 wide, with open slots 8 between them, the machicolation below the walk
  K.push(mk('bbp_walk_corbels', 'Wall-walk slab on stepped corbels', 24, OLS, (img, n, W, T) => {
    slab(img, n, TOP, ST, joint); fillR(img, 0, W, 4, [2.2, 1.2], ST); ashlar(img, W, 6, 12, 3, { ch: 6 });
    T((x0) => { for (const [k, w, b, y] of [[0, 9, 4, 12], [1, 7, 3.6, 18]]) rc(img, x0 + 4 + k, y, w, 6, (i, j) => idx(ST, b + (j === 0 ? 0.9 : j === 5 ? -1.4 : 0) + (i === w - 1 ? 0.8 : i === 0 ? -0.6 : 0))); });
  }));
  // 3. the walk across a merlon: a coping stone with a chamfer, the merlon face under it with a loop slit 4 wide in the middle tile, soot below the loop
  K.push(mk('bbp_merlon_loop', 'Merlon coping with an arrow loop', 30, OLS, (img, n, W, T) => {
    slab(img, n, [5.8, 5.2, 4.4, 3.2, 1.4], ST, joint); ashlar(img, W, 5, 30, 3.2, { ch: 8 });
    T((x0, role, t) => { if (role === 'c' || role === 's' || role === 'm' || role === 'a') { rc(img, x0 + 6, 10, 4, 14, (i, j) => (i === 3 ? idx(DP, 2) : idx(DP, 0.3))); rc(img, x0 + 5, 9, 6, 1, ST[5]); rc(img, x0 + 5, 24, 6, 1, ST[1]); sootV(img, x0 + 6, 25, 5); } });
  }));
  // 4. a crenel sill: the low stone a sentry steps over, thin, a worn dip, an iron strap pinned across and the notch for the drain
  K.push(mk('bbp_crenel_sill', 'Crenel sill stone with a strap and a notch', 16, OLS, (img, n, W, T) => {
    slab(img, n, [5.4, 4.8, 4, 3.4, 3], ST, joint); ashlar(img, W, 5, 16, 2.8, { ch: 6 });
    T((x0, role, t) => { strapH(img, x0, x0 + 16, 6, 3, 3.2); nail(img, x0 + 4, 7, IR, 5); nail(img, x0 + 11, 7, IR, 5); if (t % 2 === 0) { rc(img, x0 + 6, 10, 4, 5, DP[1]); } });
  }));
  // 5. a round-nosed coping, each stone 16 long, battered face under it with a shadow line
  K.push(mk('bbp_coping_round', 'Round-nosed coping over a battered face', 22, OLS, (img, n, W, T) => {
    slab(img, n, [5.8, 5.4, 4.6, 3.8, 3, 1.6], ST, (x, y) => (x % 16 === 15 && y > 0 && y < 5 ? -1.8 : 0));
    ashlar(img, W, 6, 22, 3, { ch: 8, t: (x, y) => (y < 9 ? -0.6 : 0) });
  }));
  // 6. a tower-top floor: flagging edge-on, a rubble fill below, the ring of corbels that carries it round the tower
  K.push(mk('bbp_tower_floor', 'Tower-top flags on rubble and a corbel ring', 32, OLS, (img, n, W, T) => {
    slab(img, n, TOP, ST, joint);
    for (let y = 4; y < 16; y++) for (let x = 0; x < W; x++) { const g = hash(Math.floor(x / 5), Math.floor(y / 4), 6); img.px(x, y, idx(ST, 2.4 + (g - 0.5) * 1.6 + ((x % 5 === 0 || y % 4 === 0) ? -1.4 : 0))); }
    fillR(img, 0, W, 16, [4.4, 3.4, 1.6], ST);
    T((x0) => { for (const [dx, w, y, b] of [[2, 12, 19, 3.8], [4, 8, 24, 3.4]]) rc(img, x0 + dx, y, w, 5, (i, j) => idx(ST, b + (j === 0 ? 0.9 : j === 4 ? -1.4 : 0) + (i === w - 1 ? 0.7 : i === 0 ? -0.5 : 0))); rc(img, x0 + 6, 29, 4, 3, ST[1]); });
  }));
  // 7. a gatehouse roof-walk: lead sheets with rolled joints every 16, a timber fascia under, an iron gutter-bracket
  K.push(mk('bbp_lead_roofwalk', 'Lead-sheeted roof-walk on an oak fascia', 19, OLS, (img, n, W, T) => {
    for (let y = 0; y < 5; y++) for (let x = 0; x < W; x++) { const roll = x % 16 === 15 || x % 16 === 0; img.px(x, y, idx(ST, [5.2, 4.6, 4.2, 3.8, 2.2][y] + (roll ? (x % 16 === 15 ? 0.8 : -1.2) : 0) + (y === 0 && !roll && hash(x >> 4, 1, 8) < 0.25 ? -0.4 : 0))); }
    fillR(img, 0, W, 5, [1.4], ST); boards(img, 0, W, 6, 14, 2.6, { R: WD, bh: 4, seed: 12 }); fillR(img, 0, W, 14, [1.2], WD);
    T((x0) => { rc(img, x0 + 5, 14, 5, 4, (i, j) => IR[(i === 0 || j === 3) ? 1 : i === 4 ? 4 : 3]); rc(img, x0 + 7, 16, 1, 1, IR[0]); });
  }));
  // 8. a stair landing: a flagged platform whose last tread steps down in front, the riser jointed and the foot in shadow
  K.push(mk('bbp_stair_landing', 'Stone stair landing with a stepped nosing', 26, OLS, (img, n, W, T) => {
    slab(img, n, [5.8, 5.2, 4.4, 3.8], ST, joint); fillR(img, 0, W, 4, [1], ST);
    ashlar(img, W, 5, 13, 3.2, { ch: 8 });
    // the step below, set back 4: tread then riser
    for (let y = 13; y < 26; y++) for (let x = 0; x < W; x++) { const j = y - 13; let t = j < 3 ? 4.4 - j * 0.5 : j === 3 ? 0.6 : 2.6 + (x % 16 === 0 ? -1.6 : 0) + (x % 16 === 15 ? 0.6 : 0) - (j > 10 ? 0.8 : 0); img.px(x, y, idx(ST, t)); }
    for (let x = 0; x < W; x++) img.px(x, 13, ST[5]);
  }));
  // 9. a slate-capped buttress: three stepped weatherings, each a lit slope-edge, the battered stone shadowed
  K.push(mk('bbp_buttress_weathering', 'Buttress shelf with stepped slate weathering', 28, OLS, (img, n, W, T) => {
    slab(img, n, [5.6, 4.8, 4, 2.6], ST, joint);
    fillR(img, 0, W, 4, [1], ST);
    for (let s = 0; s < 3; s++) { const y0 = 5 + s * 7; for (let y = 0; y < 7; y++) for (let x = 0; x < W; x++) { let t = [4.6, 3.6, 3.2, 3, 2.8, 2.4, 1][y] - s * 0.5 + (x % 16 === 15 ? 0.7 : x % 16 === 0 ? -1.4 : 0) + (hash(x >> 4, s, 4) - 0.5) * 0.6; img.px(x, y0 + y, idx(ST, t)); } }
  }));
  // 10. the lintel over a portcullis slot: dressed stone with the slot 10 wide cut up through its face in the middle tile, an iron-lined mouth
  K.push(mk('bbp_slot_lintel', 'Slot lintel: dressed stone over the grid slot', 26, OLS, (img, n, W, T) => {
    slab(img, n, [5.8, 5.2, 4.4, 3.6, 3], ST, joint); ashlar(img, W, 5, 26, 3, { ch: 7 });
    T((x0, role, t) => { if (role === 'c' || role === 's' || (n === 2 && t === 0)) { rc(img, x0 + 3, 7, 10, 17, (i, j) => idx(DP, j < 3 ? 0 : 0.3 + (i === 9 ? 0.6 : 0))); for (let j = 0; j < 17; j++) { img.px(x0 + 2, 7 + j, IR[2]); img.px(x0 + 13, 7 + j, IR[4]); } for (let i = 0; i < 12; i++) { img.px(x0 + 2 + i, 6, IR[4]); img.px(x0 + 2 + i, 24, IR[1]); } } });
  }));
  // 11. an embrasure sill: the splayed cill of an arrow slit, sloping stone lit at the back and shadowed at the front, the loop dark above its mouth
  K.push(mk('bbp_embrasure_sill', 'Splayed embrasure cill under a loop', 24, OLS, (img, n, W, T) => {
    slab(img, n, [5.6, 5, 4.4, 4], ST, joint);
    ashlar(img, W, 4, 24, 2.8, { ch: 8 });
    T((x0, role, t) => { if (t % 2 === 0 || n === 1) { rc(img, x0 + 4, 6, 8, 10, (i, j) => idx(DP, 0.2 + (i === 7 ? 0.6 : 0) + (j < 2 ? -0.2 : 0))); rc(img, x0 + 7, 7, 2, 12, DP[0]); rc(img, x0 + 8, 7, 1, 12, DP[2]); for (let i = 3; i < 13; i++) img.px(x0 + i, 16, ST[1]); } });
  }));
  // 12. a well-head kerb: dressed stones in a ring (seen edge-on as a long kerb), an iron collar band, a rope groove worn at the middle tile
  K.push(mk('bbp_well_kerb', 'Well kerb with an iron collar and rope groove', 22, OLS, (img, n, W, T) => {
    slab(img, n, [5.6, 5, 4.4, 3.6], ST, joint); ashlar(img, W, 4, 22, 3.2, { ch: 9, t: (x, y) => (y > 17 ? -0.5 : 0) });
    strapH(img, 0, W, 9, 3, 3.4);
    T((x0, role, t) => { for (const x of [x0 + 3, x0 + 12]) nail(img, x, 10, IR, 5); if (role === 'c' || role === 's') for (let i = 0; i < 10; i++) { img.px(x0 + 3 + i, 1, ST[2 + (i > 5 ? 1 : 0)]); img.px(x0 + 3 + i, 2, ST[1]); } });
  }));
  // 13. a rubble wall-top: irregular stones bedded in lime with a flat capping on top, a few missing joints
  K.push(mk('bbp_rubble_top', 'Rubble wall-top under a flat capping', 22, OLS, (img, n, W, T) => {
    slab(img, n, [5.4, 4.8, 4, 3], ST, joint);
    for (let y = 4; y < 22; y++) for (let x = 0; x < W; x++) { const row = Math.floor((y - 4) / 6), off = (row * 7) % 16, k = Math.floor((x + off) / 8), g = hash(k, row, 7), edge = (x + off) % 8 === 0 || (y - 4) % 6 === 5; img.px(x, y, idx(ST, edge ? 0.8 : 2.6 + (g - 0.5) * 1.4 + ((y - 4) % 6 === 0 ? 0.8 : 0))); }
  }));
  // 14. a ledge on three stone brackets: the slab, and under it plain wall, a bracket at each end and in the middle only, with air between
  K.push(mk('bbp_corbel_brackets', 'Slab on separate stone corbel brackets', 24, OLS, (img, n, W, T) => {
    slab(img, n, TOP, ST, joint); fillR(img, 0, W, 4, [2.4, 1.2], ST);
    const bracket = (x0) => { for (const [dx, w, y, b] of [[0, 10, 6, 4], [1, 8, 12, 3.6], [2, 6, 18, 3.2]]) rc(img, x0 + dx, y, w, 6, (i, j) => idx(ST, b + (j === 0 ? 0.9 : j === 5 ? -1.4 : 0) + (i === w - 1 ? 0.8 : i === 0 ? -0.6 : 0))); };
    T((x0, role) => { if (role === 'w') bracket(x0 + 1); if (role === 'e') bracket(x0 + 5); if (role === 'c' || role === 's') bracket(x0 + 3); });
  }));
  return redo(K);
}

// round two (critic): the plain slate blocks became distinct silhouettes. Same keys (scenes use them), new bodies.
const clear = (img, W, H, keep) => { for (let y = 1; y < H; y++) for (let x = 0; x < W; x++) if (!keep(x, y)) img.d[y * img.w + x] = 0; };
const NEW = [];
// hanging crenellated teeth: a thin slab with merlon-shaped teeth 10 wide and 6 apart, each with a loop slit
NEW.push(mk('bbp_merlon_loop', 'Crenellated tooth course under a slab (real notches)', 28, OLS, (img, n, W, T) => {
  slab(img, n, [5.8, 5.2, 4.4, 3.4, 1.6], ST, joint); ashlar(img, W, 5, 28, 3.2, { ch: 8 });
  T((x0) => { rc(img, x0 + 6, 11, 4, 11, (i, j) => (i === 3 ? idx(DP, 2) : idx(DP, 0.3))); });
  clear(img, W, 28, (x, y) => y < 6 || (x % 16) < 11);
  for (let y = 6; y < 28; y++) for (let x = 0; x < W; x++) if (x % 16 === 10 && (img.d[y * img.w + x] >>> 24)) img.px(x, y, idx(ST, 5));
}));
// dentil course: small square teeth 4 wide, 4 deep, every 8
NEW.push(mk('bbp_crenel_sill', 'Sill on a dentil course', 14, OLS, (img, n, W, T) => {
  slab(img, n, [5.4, 4.8, 4, 3.4, 2.8, 1.4], ST, joint);
  for (let y = 6; y < 11; y++) for (let x = 0; x < W; x++) if (x % 8 < 4) img.px(x, y, idx(ST, 3.6 + (x % 8 === 3 ? 0.8 : x % 8 === 0 ? -0.8 : 0) - (y === 10 ? 1.4 : y === 6 ? -0.4 : 0)));
}));
// corbel table of round arches under a coping
NEW.push(mk('bbp_coping_round', 'Coping on a corbel table of round arches', 20, OLS, (img, n, W, T) => {
  slab(img, n, [5.8, 5.4, 4.6, 3.8, 3, 1.6], ST, (x, y) => (x % 16 === 15 && y > 0 && y < 5 ? -1.8 : 0));
  ashlar(img, W, 6, 20, 3, { ch: 7 });
  clear(img, W, 20, (x, y) => { const u = (x % 16) - 7.5; return y < 11 || Math.hypot(u, y - 20) > 10 - 0 ? true : false; });
  for (let y = 11; y < 20; y++) for (let x = 0; x < W; x++) { const u = (x % 16) - 7.5; if (Math.hypot(u, y - 20) <= 10 && Math.hypot(u, y - 20) > 8.6 && (img.d[y * img.w + x] >>> 24)) img.px(x, y, idx(ST, u > 0 ? 4.6 : 1.6)); }
}));
// a stair landing: the underside steps down in three 5 px treads across every tile, nosing worn pale
NEW.push(mk('bbp_stair_landing', 'Landing with a stepped soffit and worn nosing', 26, OLS, (img, n, W, T) => {
  slab(img, n, [5.8, 5.4, 4.8, 4.2], ST, joint); ashlar(img, W, 4, 26, 3, { ch: 7 });
  for (let x = 0; x < W; x++) for (let y = 0; y < 3; y++) if ((x % 16) > 3 && (x % 16) < 12) img.px(x, y, idx(ST, 6.2 - y * 0.5));
  clear(img, W, 26, (x, y) => y < 12 + Math.floor((x % 16) / 6) * 5);
}));
// a buttress shelf: slab on a stepped pier under the middle (and under both ends)
NEW.push(mk('bbp_buttress_weathering', 'Shelf on a stepped buttress pier', 30, OLS, (img, n, W, T) => {
  slab(img, n, [5.6, 4.8, 4, 2.6], ST, joint);
  T((x0, role) => { const pier = (cx) => { for (const [w, y, b] of [[12, 4, 4], [10, 11, 3.6], [8, 18, 3.2], [6, 25, 2.8]]) for (let j = 0; j < 7; j++) for (let i = 0; i < w; i++) img.px(cx - (w >> 1) + i, y + j, idx(ST, b + (j === 0 ? 1 : j === 6 ? -1.4 : 0) + (i === w - 1 ? 0.8 : i === 0 ? -0.6 : 0))); };
    if (role === 'c' || role === 's') pier(x0 + 8); if (role === 'w') pier(x0 + 8); if (role === 'e') pier(x0 + 8); });
  fillR(img, 0, W, 4, [2], ST);
}));
// spout run: a thick sill with a square stone water-spout under every tile, the channel dark in the face
NEW.push(mk('bbp_embrasure_sill', 'Sill with square stone water-spouts', 22, OLS, (img, n, W, T) => {
  slab(img, n, [5.6, 5, 4.4, 4], ST, joint); ashlar(img, W, 4, 14, 2.8, { ch: 10 });
  T((x0) => { rc(img, x0 + 4, 14, 8, 8, (i, j) => idx(ST, 3.6 + (i === 7 ? 0.8 : i === 0 ? -0.7 : 0) - (j === 7 ? 1.4 : 0))); rc(img, x0 + 6, 18, 4, 4, DP[1]); rc(img, x0 + 6, 20, 4, 2, DP[0]); sootV(img, x0 + 6, 22, 0); });
  for (let x = 0; x < W; x++) img.px(x, 13, idx(ST, 1));
}));
// kerbstones with rounded feet and an iron collar
NEW.push(mk('bbp_well_kerb', 'Round-footed kerbstones under an iron collar', 22, OLS, (img, n, W, T) => {
  slab(img, n, [5.6, 5, 4.4, 3.6], ST, joint); ashlar(img, W, 4, 22, 3.2, { ch: 18 });
  strapH(img, 0, W, 8, 3, 3.4); T((x0) => { nail(img, x0 + 3, 9, IR, 5); nail(img, x0 + 12, 9, IR, 5); });
  clear(img, W, 22, (x, y) => { const u = x % 16; const d = Math.min(u, 15 - u); return y < 17 || d >= (y - 16) * 0 + (y === 21 ? 3 : y === 20 ? 2 : y === 19 ? 1 : 0); });
}));
// rubble top with a ragged blunt underside: columns of 4 px at varied depth
NEW.push(mk('bbp_rubble_top', 'Rubble wall-top with a ragged underside', 22, OLS, (img, n, W, T) => {
  slab(img, n, [5.4, 4.8, 4, 3], ST, joint);
  for (let y = 4; y < 22; y++) for (let x = 0; x < W; x++) { const row = Math.floor((y - 4) / 6), off = (row * 7) % 16, k = Math.floor((x + off) / 8), g = hash(k, row, 7), edge = (x + off) % 8 === 0 || (y - 4) % 6 === 5; img.px(x, y, idx(ST, edge ? 0.8 : 2.6 + (g - 0.5) * 1.4 + ((y - 4) % 6 === 0 ? 0.8 : 0))); }
  const depth = [22, 14, 18, 12]; clear(img, W, 22, (x, y) => y < depth[(x >> 2) % 4]);
}));
const redo = (K) => K.map((k) => NEW.find((m) => m.k === k.k) || k);

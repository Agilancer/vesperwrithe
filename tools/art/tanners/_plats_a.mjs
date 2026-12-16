// Tanners' Steps ledges (14: ten held up, four on chains, the chains ENV.iron). Roster:
//  part A, stone and brick:  tnp_terrace_coping | tnp_pit_kerb | tnp_stair_landing | tnp_boiler_setting | tnp_culvert_bridge
//  part B, timber:           tnp_loft_gallery | tnp_louvre_balcony | tnp_skein_rack_top | tnp_fleshing_beam | tnp_watch_porch
//  part C, on chains:        tnp_hoist_cradle | tnp_pit_lid | tnp_drying_pole_rack | tnp_lantern_gantry
// The walking row is quiet and lit stone, oak, lead or brick; dye only ever soaks the faces under it; nothing points down.
import { mk, slab, fillR, rc, idx, hash, course, board, endGrain, upright, nail, bolt, strap, run, soak, step, jt, LS, ST, WD, EA, IR, LM, HL, DT, BN, CPP, MADDER, WOAD, WELD, LIQUOR, GD, CU, OL } from './_plats_kit.mjs';

// which of the two middle patterns a middle tile takes (m is tile 1 of a run of five, a is tile 3)
const alt = (t) => Math.floor(t / 2) % 2;
// a clay weep-pipe's mouth, 6 x 5 at (x, y): a fired ring standing a hair proud, lit on its top and right, a black throat
function weep(img, x, y) {
  for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { if ((i === 0 || i === 5) && (j === 0 || j === 4)) continue;
    const ring = i === 0 || i === 5 || j === 0 || j === 4; img.px(x + i, y + j, ring ? idx(DT, 2.6 + (j === 0 ? 1.2 : 0) + (i === 5 ? 1 : 0) - (i === 0 ? 0.8 : 0) - (j === 4 ? 0.8 : 0)) : EA[0]); }
  img.px(x + 3, y + 1, EA[1]); img.px(x + 4, y + 1, EA[1]); img.px(x + 1, y + 3, idx(DT, 1.2));
}

// madder out of a weep-pipe: a sheet fanning from the lip (5 to 7 wide, carpetPool 1..3), then splitting into three paler runs
function fan(img, cx, y0, len) {
  const D = [CPP[1], CPP[1], CPP[2], CPP[3]];
  for (let j = 0; j < 3; j++) { const hw = 2.5 + j * 0.5; for (let i = -Math.ceil(hw); i < Math.ceil(hw); i++) if (Math.abs(i + 0.5) <= hw) soak(img, cx + i, y0 + j, D, Math.abs(i + 0.5) < 1.2 ? -1 : 0); }
  for (const [dx, l, bias] of [[-3, len - 4, 1], [0, len - 3, 0], [2, len - 5, 1]]) for (let j = 3; j < l + 3; j++) { soak(img, cx + dx, y0 + j, D, bias); if (dx === 0 && j < l) soak(img, cx + 1, y0 + j, D, 1); }
}

export const ITEMS = [
  // 1. the coping of a terrace's retaining wall: a lampstone cap a little proud of the face (its throat a dark line), three rough
  //    courses of rubble under it, a cool stone among the warm here and there; a weep-pipe in the middle bleeds madder down the face
  mk('tnp_terrace_coping', 'Terrace coping over rubble, a weep-pipe bleeding madder', 22, OL, (img, n, W, T) => {
    slab(img, n, [5.6, 5, 4.6, 4, 2.6], LS, (x, y) => (x < W - 1 ? jt(x, y) : 0)); fillR(img, 0, W, 5, [0.6], EA);
    const P = { 0: [[[3, 11], [7], [1, 8]], [[0.3, -0.4], [0.2], [-0.3, 0.4]], [null, ST, null]],
                1: [[[6, 13], [2, 10], [5, 12]], [[-0.3, 0.3], [0.4, -0.2], [0, -0.4]], [ST, null, null]],
                c: [[[2, 12], [5, 11], [3, 9]], [[0.2, 0], [-0.2, 0.3], [0.3, -0.3]], [null, null, ST]] };
    T((x0, role, t) => { const p = role === 'm' ? P[alt(t)] : P.c, west = role === 'w' || role === 's', east = role === 'e' || role === 's';
      [[6, 5], [11, 6], [17, 5]].forEach(([y, h], c) => course(img, x0, y, h, p[0][c], { R: LS, b: 3.2, tones: p[1][c], Rs: p[2][c] && [p[2][c], null, p[2][c]], west, east, MR: LS, m: 1.2, rough: true, seed: c * 3 + (role === 'm' ? alt(t) : 2) }));
      if (role === 'c' || role === 's') { fan(img, x0 + 8, 14, 8); weep(img, x0 + 5, 9); for (let i = 0; i < 6; i++) img.px(x0 + 5 + i, 13, idx(LM, i === 5 ? 2.4 : i === 0 ? 1.2 : 1.8)); img.px(x0 + 4, 13, idx(LM, 1)); }
      if (role === 'm' && alt(t) === 1) run(img, x0 + 9, 6, 10, 5, WELD, 7);          // an old run from the terrace above, faded
    });
  }),
  // 2. a tan pit's kerb: one long slab of cool stone, its arris worn round and lime-crusted along the lip, an iron cramp over a
  //    joint; under it the pit's lining of upright slabs, two level tide rings of bark liquor and the soaked dark under them
  mk('tnp_pit_kerb', "Tan pit's stone kerb on its slab lining, liquor tide rings", 18, OL, (img, n, W, T) => {
    slab(img, n, [6, 5.4, 5, 4.6, 4, 3.2, 2], ST, (x, y) => (x % 32 === 31 && y > 0 && y < 6 ? -1.6 : 0));
    T((x0, role, t) => { const west = role === 'w' || role === 's', east = role === 'e' || role === 's';
      const cuts = role === 'm' ? (alt(t) ? [3] : [11]) : role === 'c' ? [7] : role === 'w' ? [9] : role === 'e' ? [5] : [];
      course(img, x0, 7, 11, cuts, { R: ST, b: 3, tones: [0.3, -0.3], west, east, MR: DT, m: 1, top: 0.5, foot: -0.6 });
      // lime along the lip: short pale crusts, in clusters, never on the walking row
      for (const [i, w] of role === 'c' ? [[2, 4], [11, 3]] : role === 'm' ? (alt(t) ? [[6, 5]] : [[1, 3], [10, 4]]) : [[4, 4]]) for (let k = 0; k < w; k++) img.px(x0 + i + k, 6, idx(LM, k === w - 1 ? 1.8 : 1.2));
      if (role === 'c' || role === 's') { rc(img, x0 + 5, 2, 6, 1, (i) => idx(IR, i === 5 ? 3.6 : 2.6)); rc(img, x0 + 5, 3, 1, 2, idx(IR, 1.6)); rc(img, x0 + 10, 3, 1, 2, idx(IR, 3)); }
    });
    // the tide rings: level, the liquor's own dark line, and the stone soaked a step darker under the lower one
    for (let x = 0; x < W; x++) { soak(img, x, 10, LIQUOR, 0); for (let y = 13; y < 17; y++) step(img, ST, x, y, -1); soak(img, x, 13, LIQUOR, 0); }
  }),
  // 3. a landing of the Steps: one thick lampstone flag, its nosing worn, on a bed course; under the ends and the middle a stepped
  //    corbel of three stones, each a little narrower and a step deeper in shadow than the one above
  mk('tnp_stair_landing', 'Thick landing flag on stepped corbels', 27, OL, (img, n, W, T) => {
    slab(img, n, [6, 5.4, 5, 4.6, 4.2, 3.4, 2.2], LS, (x, y) => (x % 32 === 31 && y > 0 && y < 5 ? -1.4 : 0));
    T((x0, role, t) => { const west = role === 'w' || role === 's', east = role === 'e' || role === 's';
      const cuts = role === 'm' ? (alt(t) ? [4, 12] : [8]) : role === 'c' ? [2, 10] : role === 'w' ? [7] : role === 'e' ? [9] : [6];
      course(img, x0, 7, 5, cuts, { R: LS, b: 3.4, tones: [0.3, -0.3], west, east, MR: EA, m: 1, top: 0.6 });
      if (role === 'm') { if (alt(t)) run(img, x0 + 8, 7, 4, 4, MADDER, 2); return; }
      // the corbel: three stones, 12, 10, 8 wide, darker as they go down and in
      [[12, 5, 3.4], [10, 5, 2.8], [8, 5, 2.2]].forEach(([w, h, b], k) => { const x = x0 + 8 - w / 2, y = 12 + k * 5;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j === h - 1 ? idx(EA, 1) : idx(LS, b + (j === 0 ? 0.8 : 0) + (i === w - 1 ? 0.7 : i === 0 ? -0.7 : 0) + (hash(i >> 2, k, 9) < 0.2 && j > 0 ? -0.4 : 0))); });
      if (role === 'c') for (let j = 13; j < 22; j++) if (hash(j, 3, 1) < 0.7) step(img, LS, x0 + 11, j, -1);
    });
  }),
  // 4. the top of a dye boiler's brick setting: a soldier course on edge for its cap, stretcher bond under, a stone footing; in
  //    the middle the firebox's arched mouth with its iron frame and the embers low in it; soot climbs the brick over the mouth
  mk('tnp_boiler_setting', "Dye boiler's brick setting, embers banked in the firebox", 40, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let j = 0; j < 5; j++) { const xi = x % 4, q = hash((x % 16) >> 2, 0, 41); let t = [5.6, 5, 4.6, 4.2, 3.6][j] + (q < 0.3 ? -0.3 : q > 0.75 ? 0.3 : 0);
      if (j > 0 && xi === 0) t = j === 1 ? 3.6 : 3; if (j > 0 && xi === 3 && j < 4) t += 0.5; if (x === 0 && j > 0) t -= 0.8; img.px(x, j, idx(HL, t)); }
    fillR(img, 0, W, 5, [2], HL);
    for (let y = 6; y < 34; y++) for (let x = 0; x < W; x++) { const c = Math.floor((y - 6) / 4), j = (y - 6) % 4, off = (c % 2) * 4, xi = (x + off) % 8, q = hash(((x + off) % 16) >> 3, c, 43);
      img.px(x, y, xi === 0 || j === 3 ? idx(HL, 2.2) : idx(HL, 3.6 + (q < 0.3 ? -0.4 : q > 0.75 ? 0.4 : 0) + (j === 0 ? 0.6 : 0) + (xi === 7 ? 0.4 : 0) + (x === 0 ? -0.6 : 0) + (x === W - 1 ? 0.6 : 0))); }
    for (let x = 0; x < W; x++) for (let j = 0; j < 6; j++) img.px(x, 34 + j, idx(LS, [4.4, 3.6, 3.4, 3.2, 3, 2][j] + ((x + 5) % 16 === 0 && j > 0 && j < 5 ? -1.6 : 0) + (x === 0 ? -0.8 : 0)));
    T((x0, role) => {
      if (role !== 'c' && role !== 's') { if (role === 'm') rc(img, x0 + 6, 22, 4, 4, (i, j) => idx(IR, 2.2 + (j === 0 ? 1 : 0) + (i === 3 ? 0.6 : 0) - (j === 3 ? 0.8 : 0))); return; }
      // soot over the mouth, the arch of headers, the iron frame, the black mouth and the embers low in it
      for (let y = 8; y < 20; y++) for (let i = 2; i < 14; i++) if (Math.abs(i - 7.5) < 2 + (y - 8) / 3 && hash(i, y >> 1, 4) < 0.85 - (19 - y) * 0.03) step(img, HL, x0 + i, y, -1);
      for (let i = 1; i < 15; i++) for (let j = 16; j < 20; j++) { const d = Math.hypot(i - 7.5, (j - 21) * 1.6); if (d < 7.4 && d > 4.4) img.px(x0 + i, j, Math.abs(Math.atan2(j - 21, i - 7.5) * 4 % 1) < 0.25 ? idx(HL, 2.2) : idx(HL, 4.2 - (i < 6 ? 0.6 : 0))); }
      for (let j = 20; j < 34; j++) for (let i = 2; i < 14; i++) img.px(x0 + i, j, i === 2 ? idx(IR, 1.6) : i === 13 ? idx(IR, 3.6) : idx(IR, 2.4));
      for (let i = 3; i < 13; i++) for (let j = 18; j < 20; j++) if (Math.hypot(i - 7.5, (j - 21) * 1.6) < 4.6) img.px(x0 + i, j, idx(IR, 2.4 + (i > 9 ? 0.8 : 0)));
      for (let j = 20; j < 33; j++) for (let i = 3; i < 13; i++) img.px(x0 + i, j, EA[0]);
      for (const [i, j, c] of [[4, 32, CU[0]], [5, 32, CU[0]], [6, 32, CU[1]], [7, 32, CU[0]], [8, 32, CU[1]], [9, 32, CU[1]], [10, 32, CU[0]], [11, 32, EA[2]], [6, 31, CU[0]], [8, 31, CU[0]], [9, 31, CU[0]], [5, 31, EA[2]], [10, 31, EA[2]]]) img.px(x0 + i, j, c);   // embers, banked low
      rc(img, x0 + 2, 33, 12, 1, (i) => idx(IR, 3 + (i > 8 ? 0.8 : 0)));
    });
  }),
  // 5. a plank bridge over a dye culvert: the deck boards along their length on a stringer, both carried on stone knees corbelled
  //    out of the culvert's walls, each knee standing on a broad stone footing
  mk('tnp_culvert_bridge', 'Plank bridge on stone knees over a dye culvert', 32, OL, (img, n, W, T) => {
    T((x0, role, t) => { const b = role === 'm' ? (alt(t) ? [6] : [11]) : role === 'c' ? [3] : role === 'w' ? [12] : role === 'e' ? [4] : [];
      board(img, x0, x0 + 16, 0, 4, { b: 3.3, seed: 11 + (role === 'm' ? alt(t) : 2), butts: b, west: role === 'w' || role === 's', east: role === 'e' || role === 's' }); });
    board(img, 0, W, 4, 6, { b: 2.2, seed: 5, west: true, east: true }); fillR(img, 0, W, 4, [1.4], WD);
    T((x0, role) => {
      if (role === 'c' || role === 'm') { bolt(img, x0 + 7, 6); return; }
      // a knee: three courses stepping out of the wall at the run's end (west knee from x 0, east knee from the east edge)
      const knee = (east) => [[12, 6], [9, 6], [7, 6], [11, 4]].forEach(([w, h], k) => { const y = 10 + k * 6, xs = east ? x0 + 16 - w : x0;
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const wall = east ? i === w - 1 : i === 0, lip = east ? i === 0 : i === w - 1;
          img.px(xs + i, y + j, j === h - 1 ? idx(EA, 1) : idx(LS, (k === 3 ? 2.6 : 3.4 - k * 0.3) + (j === 0 ? 0.8 : 0) + (lip && !east ? 0.7 : 0) + (lip && east ? -0.7 : 0) + (wall && !east ? -0.6 : 0) + (k === 3 && (i + (east ? 1 : 0)) % 5 === 4 && j > 0 ? -1 : 0))); } });
      if (role === 'w' || role === 's') knee(false); if (role === 'e' || role === 's') knee(true);
    });
  }),
];

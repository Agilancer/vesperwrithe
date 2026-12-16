// Castle Approach extras B: the five trims (roster in _large_a.mjs). The crag's building in its two stones: black basalt (monolith prisms,
// rock-faced voussoirs) and the warm-grey cyclopean work; forged iron with the flame horns. Not the Barbican's dressed ashlar and quoins.
import { ex, cells, Img, idx, E, Z, ST, DP, I, WD, BK, CP, LF, FB, BAS, CYC, IC, H, cl, hl, vl, rc, over, flameHorns, incise, stone, prism, cyclo, rod, rivet, scree } from './_extras_kit.mjs';
const LI = Z.flesh, RU = Z.rust;

// ---------------------------------------------------------------- gate_passage_frame (66 x 86): the opening 44 x 72 after the outline
// A round arch of rock-faced basalt voussoirs, long and short so the extrados steps, a wide keystone with the horns cut in it, springing
// from cyclopean imposts on two jambs that are single basalt prisms stood on end. Cart hubs have scored the inner arrises at axle height;
// rime on the ring's back, lichen at the jamb feet. Raw opening: columns 10..55, crown row 13, springing row 36 (the outline takes one a side).
const gateFrame = (img) => { const CX = 33, YS = 36, R0 = 23, KW = 0.2, N = 5, step = (Math.PI / 2 - KW) / N;
  const bnd = []; for (let k = 0; k <= 11; k++) bnd.push(k <= 5 ? k * step : Math.PI / 2 + KW + (k - 6) * step); bnd[5] = Math.PI / 2 - KW; bnd[11] = Math.PI;
  const rOut = (k) => (k === 5 ? 33.4 : k % 2 ? 31.6 : 28.6);
  const vid = (x, y) => { const dx = x + 0.5 - CX, dy = y + 0.5 - YS; if (dy >= 0) return null; const r = Math.hypot(dx, dy); if (r < R0) return null; const th = Math.atan2(-dy, dx);
    let k = 0; while (k < 10 && th >= bnd[k + 1]) k++; if (r > rOut(k)) return null;
    for (const [b, nb] of [[bnd[k], k - 1], [bnd[k + 1], k + 1]]) if (nb >= 0 && nb <= 10 && Math.abs(th - b) * r < 0.62 && r <= Math.min(rOut(k), rOut(nb)) + 0.3) return -1;
    return k; };
  cells(img, 0, 0, 66, 37, vid, BAS, 4, { seed: 4, tone: (k) => (k === 5 ? 0 : H(k, 2, 9) < 0.3 ? -1 : 0) });
  // the wide keystone: the horns cut into its face
  const dev = flameHorns(new Img(66, 40), CX, 10, 7, () => {}); incise(img, (x, y) => !!dev.get(x, y) && vid(x, y) === 5, BAS, 4);
  // imposts (cyclopean, lit on top) and the monolith jambs (basalt prisms on end)
  for (const x of [1, 56]) { cells(img, x, 36, 9, 4, () => 0, BAS, 4, { seed: x }); hl(img, x, 39, 9, DP[1]); }
  prism(img, 2, 40, 8, 46, { seed: 3, b: 3, joints: [14, 31], chips: 1 }); prism(img, 56, 40, 8, 46, { seed: 8, b: 3, joints: [21, 36], chips: 1 });
  // hub scores on the inner arrises at axle height (the left jamb's lit reveal, the right's shaded one)
  for (const [x, y, c] of [[5, 65, 6], [6, 65, 6], [7, 66, 6], [8, 66, 6], [9, 66, 7], [5, 66, 1], [6, 66, 1], [7, 67, 1], [8, 67, 1], [56, 67, 4], [57, 67, 4], [58, 68, 4], [56, 68, 0], [57, 68, 0], [58, 69, 0]]) img.px(x, y, BAS[c]);
  // rime caught on the ring's back (on the windward right more), lichen in the jamb feet
  for (const [x, w] of [[50, 3], [45, 2]]) for (let i = 0; i < w; i++) { let y = 0; while (y < 37 && !img.a(x + i, y)) y++; if (y < 37) img.px(x + i, y, i === 1 ? IC[6] : IC[5]); }
  for (const [x, y] of [[3, 82], [6, 84], [58, 83]]) { img.px(x, y, LI[2]); img.px(x + 1, y, LI[3]); img.px(x, y + 1, LI[1]); } };

// ---------------------------------------------------------------- cyclopean_coping_end (46 x 32)
// Where a cyclopean wall stops: two long capstones on its head, the end one cut back on a slant, an iron cramp leaded into the joint between
// them; under them the polygonal blocks battered in at the wall's end.
const copingEnd = (img) => { cyclo(img, 1, 10, 44, 22, { cs: 15, sy: 0.85, seed: 7, b: 2, inside: (x, y) => x >= 2 + Math.round((31 - y) * 0.12) && x <= 44 });
  stone(img, 1, 1, 28, 9, { R: CYC, b: 3, seed: 5, pts: [[8, 1], [29, 1], [29, 10], [1, 10], [1, 7]] });
  stone(img, 30, 1, 15, 9, { R: CYC, b: 3, seed: 6, pts: [[30, 1], [44, 1], [44, 10], [30, 10]] });
  hl(img, 2, 10, 43, DP[0]); vl(img, 29, 2, 8, DP[0]); hl(img, 2, 11, 42, CYC[1]);
  rc(img, 26, 1, 7, 2, I[2]); hl(img, 26, 1, 7, I[4]); vl(img, 26, 1, 3, I[3]); vl(img, 32, 1, 3, I[3]); img.px(29, 2, I[1]); for (let j = 0; j < 4; j++) img.px(28, 3 + j, j < 2 ? RU[1] : RU[0]);
  for (const [x, y] of [[13, 5], [38, 6]]) { img.px(x, y, LI[2]); img.px(x + 1, y, LI[3]); img.px(x + 1, y + 1, LI[2]); } };

// ---------------------------------------------------------------- spiked_coping (64 x 22)
// A length of basalt saddleback coping set with forged spikes in lead collars; every other spike forked into the two horns. Rust has run
// down the coping's face from each collar.
const spikedCoping = (img) => { const top = 11;
  for (let x = 1; x < 63; x++) { const jt = x === 22 || x === 43; for (let y = top; y < 21; y++) { const t = y === top ? 6 : y === top + 1 ? 5 : y === top + 2 ? 4 : y === 20 ? 1 : y === 19 ? 2 : 3; img.px(x, y, jt && y > top ? DP[0] : BAS[cl(t - (x < 3 ? 1 : 0) + (x > 60 && y > top + 2 ? 1 : 0) - (H(x >> 2, y >> 1, 4) > 0.88 && y > top + 2 ? 1 : 0), 0, 7)]); } }
  for (let k = 0; k < 6; k++) { const x = 5 + k * 11, fork = k % 2 === 1;
    for (let y = top - 9; y < top; y++) { const tip = y < top - 6; img.px(x, y, tip ? I[3] : I[2]); if (!tip) img.px(x + 1, y, I[4]); } img.px(x, top - 10, I[5]);
    if (fork) for (const s of [-1, 1]) { const bx = s < 0 ? x - 1 : x + 2; img.px(bx, top - 4, I[s < 0 ? 2 : 4]); img.px(bx + s, top - 5, I[s < 0 ? 2 : 4]); img.px(bx + s, top - 6, I[s < 0 ? 3 : 5]); }
    hl(img, x - 1, top - 1, 4, ST[5]); hl(img, x - 1, top, 4, ST[4]); img.px(x + 2, top - 1, ST[6]);
    for (let j = 0; j < 3 + (k % 3); j++) img.px(x + (j > 1 ? 1 : 0), top + 3 + j, j < 2 ? RU[1] : RU[0]); } };

// ---------------------------------------------------------------- kerb_bollard (52 x 24)
// The road's edge at a turn: a kerb of long cyclopean stones, and at its end a basalt guard-stone with a domed head, hooped in iron where
// the wheels strike, the scores of the hubs on its road side.
const kerbBollard = (img) => { const KY = 15, joints = [13, 27];
  cells(img, 1, KY, 39, 8, (x, y) => (joints.includes(x) ? -1 : x < 13 ? 0 : x < 27 ? 1 : 2), CYC, 2, { seed: 2, tone: (c) => (c === 1 ? 1 : 0) });
  hl(img, 1, 23, 39, CYC[0]);
  const cx = 44.5, top = 2, bot = 23; for (let y = top; y <= bot; y++) { const v = y - top, hw = v < 4 ? Math.sqrt(Math.max(0, 25 - (4 - v) * (4 - v) * 1.5)) : 5 + (v - 4) * 0.06;
    for (let x = Math.floor(cx - hw); x <= Math.ceil(cx + hw) - 1; x++) { const u = (x + 0.5 - cx) / hw; let t = 3 + (u > 0.55 ? 1 : u < -0.5 ? -1 : 0); if (u > 0.8) t = 5; if (v < 4 && u > -0.5) t += v < 2 ? 2 : 1; if (y === bot) t = 1; img.px(x, y, BAS[cl(t, 0, 7)]); } }
  for (let x = 39; x < 50; x++) { const u = (x + 0.5 - cx) / 5.4; img.px(x, 11, I[u > 0.5 ? 4 : u < -0.5 ? 2 : 3]); img.px(x, 12, I[u > 0.5 ? 3 : 1]); }
  rivet(img, 45, 11);
  for (const [y, w] of [[15, 3], [17, 4], [19, 2]]) { hl(img, 39, y, w, BAS[6]); hl(img, 39, y + 1, w - 1, DP[1]); }
  scree(img, 30, KY + 1, 10, 3, { seed: 5, cs: 3 }); };

// ---------------------------------------------------------------- banner_rod_bracket (40 x 24)
// A forged bracket for a banner rod, drawn in profile as a sign bracket is: a wall plate on two spikes, the arm out from it on a scrolled stay,
// a cradle forged up out of the arm holding the square iron rod's end, and at the tip the horns curled up as a finial.
const rodBracket = (img) => { rc(img, 1, 3, 5, 18, I[2]); vl(img, 5, 3, 18, I[3]); hl(img, 1, 3, 5, I[4]); hl(img, 1, 20, 5, I[1]); rivet(img, 2, 5); rivet(img, 2, 17);
  rod(img, 6, 9, 33, 9, I, 3, 2); hl(img, 6, 11, 27, I[1]);
  rod(img, 6, 18, 19, 11, I, 3, 2); for (const [x, y] of [[6, 19], [7, 20]]) img.px(x, y, I[3]); img.px(8, 20, I[2]); img.px(9, 19, I[3]);
  // the cradle: a U forged up out of the arm, the rod's square end sitting in it (lit top and right, a dark heart where it was cut)
  vl(img, 16, 3, 6, I[2]); vl(img, 23, 3, 6, I[4]); img.px(16, 2, I[3]); img.px(23, 2, I[5]);
  rc(img, 18, 4, 4, 4, I[2]); hl(img, 18, 4, 4, I[4]); vl(img, 21, 5, 3, I[3]); hl(img, 18, 7, 3, I[1]); img.px(19, 5, I[1]); img.px(20, 6, I[1]); hl(img, 17, 8, 6, I[3]);
  // the horn finial curled up at the tip
  for (const [x, y, c] of [[33, 8, 3], [34, 7, 4], [35, 6, 4], [35, 5, 5], [35, 4, 4], [34, 3, 3], [33, 3, 2], [33, 4, 2]]) img.px(x, y, I[c]); img.px(36, 6, I[3]); img.px(36, 5, I[4]); };

export const ITEMS = [
  ex('ex_gate_passage_frame', 'A gate passage frame: a round arch of long-and-short rock-faced basalt voussoirs with the horns cut in its keystone, on cyclopean imposts and monolith prism jambs scored by cart hubs (opening 44 x 72)', 'floor', 66, 86, gateFrame),
  ex('ex_cyclopean_coping_end', 'The end of a cyclopean wall: two capstones on its head, the end one cut back on a slant, an iron cramp leaded into their joint', 'wall', 46, 32, copingEnd),
  ex('ex_spiked_coping', 'Spiked coping: basalt saddleback coping set with forged spikes in lead collars, every other one forked into the horns, rust run down', 'wall', 64, 22, spikedCoping),
  ex('ex_kerb_bollard', 'Kerb and guard-stone at a turn: long cyclopean kerb stones and a domed basalt guard-stone hooped in iron, scored by wheel hubs', 'floor', 52, 24, kerbBollard),
  ex('ex_banner_rod_bracket', 'A forged banner-rod bracket in profile: wall plate, arm on a scrolled stay, a cradle holding the square rod\'s end, the horns curled up at the tip', 'wall', 40, 24, rodBracket),
];

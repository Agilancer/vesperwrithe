// Ossuary extras, part B: trims, 6 (roster in _extras_a.mjs). Built things, outlined: a doorway frame, a cornice, a rope moulding, a bench end,
// a newel and a relieving lintel. Tufa is the stone, bone is laid in it in courses and bands (never loose), the light from the upper right.
import { Img, ex, hl, vl, rc, H, cl, idx, tufa, box, moulding, stone, knob, KNOB, boneGrid, boneCourses, skull, SKULLS, skullCourse, longBone, shade, outline, OL, ivorySkull, IV, TF, BN, DS, PL, DT, I } from './_extras_kit.mjs';

// ---- the bone arch door: a frame round a doorway 42 clear and 72 to the springing (the opening left empty for the door and the dark):
// tufa jambs on plinths, each with a sunk panel of bone ends in courses; moulded imposts; a round arch of three rings: a tufa intrados
// arris, a ring of bone ends packed end-on, a band of skulls set upright as units, and a tufa extrados moulding; a plain tufa key at the crown
const boneArchDoor = (img) => {
  const W = img.w, cx = W / 2, yb = img.h - 2, ys = yb - 72, r0 = 21, jw = 20;
  // jambs
  for (const s of [-1, 1]) { const x0 = s < 0 ? Math.round(cx - r0 - jw) : Math.round(cx + r0), lit = s > 0 ? 0 : -1;
    tufa(img, x0, ys + 5, jw, yb - ys - 5 + 1, { b: 4 + lit, seed: 30 + s, band: 11, round: 0, top: false });
    // the plinth
    tufa(img, x0 - (s < 0 ? 1 : 0), yb - 9, jw + 1, 10, { b: 5 + lit, seed: 40 + s, band: 6, round: 1 });
    hl(img, x0 - (s < 0 ? 1 : 0), yb - 9, jw + 1, idx(TF, 7 + lit));
    // the sunk panel of bone ends: a dark reveal on its upper and left side (the light falls from the upper right)
    const px0 = x0 + 4, pw = jw - 8, py0 = ys + 12, ph = yb - 12 - py0;
    boneCourses(img, px0, py0, pw, ph, { seed: 50 + s, d: -1 + (s > 0 ? 0 : -1) + 1, ch: 6, crown: 0.25 });
    hl(img, px0 - 1, py0 - 1, pw + 1, TF[1]); vl(img, px0 - 1, py0 - 1, ph + 1, TF[1]); hl(img, px0, py0 + ph, pw, idx(TF, 6 + lit)); vl(img, px0 + pw, py0, ph + 1, idx(TF, 5 + lit));
    // the impost: a moulded block over the jamb, a step proud of it
    const ix = s < 0 ? x0 - 1 : x0, iw = jw + 1;                            // proud of the jamb's outer face only: the opening stays 42 clear
    moulding(img, ix, ys, iw, [3, 1, 0, -1, -2], TF, 4 + lit); }
  // the arch: rings by radius over the springing
  const ring = new Img(W, img.h), R1 = r0 + 1.6, R2 = r0 + 8.2, R3 = R2 + 1.4, R4 = R3 + 10.4, R5 = R4 + 2.2;
  for (let y = 0; y < ys; y++) for (let x = 0; x < W; x++) { const dx = x + 0.5 - cx, dy = ys - (y + 0.5), r = Math.hypot(dx, dy); if (r < r0 || r >= R5) continue;
    const c = dx / r, lt = c > 0.25 ? 1 : c < -0.35 ? -1 : 0;
    let col; if (r < R1) col = idx(TF, 4 + lt + (r < r0 + 0.8 ? -1 : 0)); else if (r < R2) col = BN[1]; else if (r < R3) col = idx(TF, 3 + lt); else if (r < R4) col = BN[1]; else col = idx(TF, (r > R5 - 0.9 ? 7 : 5) + lt);
    ring.px(x, y, col); }
  img.blit(ring, 0, 0);
  // the bone ends of the inner ring, packed end-on round the arch (left half a step into shade)
  const n1 = 13; for (let k = 0; k < n1; k++) { const a = Math.PI * (k + 0.5) / n1, rr = (R1 + R2) / 2, X = cx - Math.cos(a) * rr, Y = ys - Math.sin(a) * rr, kind = [0, 3, 0, 2, 0][k % 5], g = KNOB[kind];
    if (Math.abs(a - Math.PI / 2) < 0.12) continue;
    boneGrid(img, g, Math.round(X - g[0].length / 2), Math.round(Y - g.length / 2), { d: Math.cos(a) > 0.2 ? -1 : 0, dim: k % 3 !== 1 }); }
  // the skulls of the outer band, upright, five a side of the key
  const n2 = 5; for (const s of [-1, 1]) for (let k = 0; k < n2; k++) { const a = (k + 0.5) / n2 * (Math.PI / 2 - 0.2), rr = (R3 + R4) / 2, X = cx + s * Math.cos(a) * rr, Y = ys - Math.sin(a) * rr, v = [0, 1, 0, 4, 1][k], g = SKULLS[v];
    skull(img, Math.round(X - g[0].length / 2), Math.round(Y - g.length / 2 + 0.5), { v, d: s < 0 ? -1 : 0, dim: (k + (s > 0 ? 1 : 0)) % 2 === 0 }); }
  // the key: a plain tufa block through all the rings, a step proud
  const kx = Math.round(cx) - 4; for (let y = ys - Math.round(R5) - 1; y < ys - r0 + 2; y++) { const top = y === ys - Math.round(R5) - 1; for (let i = 0; i < 8; i++) img.px(kx + i, y, idx(TF, top ? 7 : i === 7 ? 6 : i === 0 ? 4 : 5)); }
  hl(img, kx, ys - r0 + 1, 8, TF[3]);
};

// TRIMS THAT RUN: a cornice or a string course is laid at any length, so each is built as a left end, a middle unit and a right end. The middle
// unit (m px) repeats exactly, its joins on the unit line; the ends (l and r px) stop it. paint() is one unit long; run(n) lays n units;
// cut: { l, m, r } tells a layout where to cut the frames (as the ledges' l / m / r).
function trimItem(k, title, h, l, m, r, fn) { const make = (n) => { const img = new Img(l + m * n + r, h); fn(img, l, m, r, n); outline(img, OL); return img; };
  return { ...ex(k, title, 'wall', l + m + r, h, (img) => fn(img, l, m, r, 1)), run: make, cut: { l, m, r } }; }

// ---- the skull cornice: a tufa cornice slab over a row of long bones laid end to end, a course of skulls set as units and a bed of small bone
// ends; stopped at each end by a tufa block. Its unit (56) holds two long bones, six skulls (each its own turn and age, ivory held down in the
// slab's shadow) and ten knuckle ends of five kinds, so a run shows no stamp shorter than 56
const SC_SK = [[0, 0], [2, -1], [1, -1], [3, 0], [4, -1], [0, -1]], SC_SX = [0, 9, 19, 28, 37, 47], SC_KN = [1, 0, 2, 4, 1, 3, 0, 2, 1, 4];
const skullCornice = (img, l, m, r, n) => {
  const W = img.w; moulding(img, 0, 0, W, [3, 1, 0, -2], TF, 4);
  rc(img, l, 4, W - l - r, 18, DT[1]);
  for (let u = 0; u < n; u++) { const x0 = l + u * m;
    for (const [a, b] of [[1, 27], [29, 55]]) longBone(img, x0 + a + 1, 6.5, x0 + b - 1, 6.5, { b: 3, R: IV });
    SC_SX.forEach((sx, k) => ivorySkull(img, x0 + sx, 9, SC_SK[k][0], SC_SK[k][1]));
    let xx = x0; for (const kd of SC_KN) { const g = KNOB[kd], t = new Img(g[0].length, g.length); boneGrid(t, g, 0, 0, { R: IV, d: -2, dim: true });
      for (let j = 0; j < Math.min(4, g.length); j++) for (let i = 0; i < g[0].length; i++) if (t.a(i, j)) img.px(xx + i, 18 + j, t.get(i, j)); xx += g[0].length; } }
  for (const [x, w] of [[0, l], [W - r, r]]) tufa(img, x, 4, w, 18, { b: x ? 5 : 4, seed: 9 + x, band: 6, round: 0, top: false, strokes: false });
};

// ---- the cable course: a tufa string course carved as a rope: strands slanting down to the right (one every 8 px), each lit on its upper
// right, a dark groove between, fillets above and below. Its unit (56, seven strands) carries its own weathering (a chip off the upper fillet,
// a lime-washed strand, a hairline crack) so a run repeats only every 56; each end is a squared tufa stop with the rope's end bound in a whipping
const cableCourse = (img, l, m, r, n) => {
  const W = img.w;
  hl(img, 0, 0, W, TF[6]); hl(img, 0, 1, W, TF[3]); hl(img, 0, 8, W, TF[5]); hl(img, 0, 9, W, TF[2]);
  for (let y = 2; y < 8; y++) for (let x = l; x < W - r; x++) { const v = y - 2, ph = (((x - l) + v) % 8 + 8) % 8;
    let t = [2, 3, 4, 5, 5, 6, 5, 4][ph]; if (ph >= 4 && ph <= 5 && v < 3) t = 6; if (v === 0 && ph > 1) t += 1; if (v >= 4 && ph > 0) t -= 1; img.px(x, y, idx(TF, cl(t, 1, 7))); }
  for (let u = 0; u < n; u++) { const x0 = l + u * m;
    img.px(x0 + 13, 0, TF[3]); img.px(x0 + 14, 0, TF[3]); img.px(x0 + 14, 1, TF[2]);
    for (let y = 2; y < 6; y++) for (let x = x0 + 35; x < x0 + 40; x++) { const c = img.get(x, y); if (c === TF[5] || c === TF[6]) img.px(x, y, TF[7]); }
    for (const [x, y] of [[46, 7], [47, 6], [47, 5], [48, 4]]) img.px(x0 + x, y, TF[1]); }
  // the ends: a squared stop (lit on its top and east, dark at its foot) and the rope's end bound in two turns of whipping beside it
  for (const [x, w, sd] of [[0, l, -1], [W - r, r, 1]]) { for (let y = 0; y < 10; y++) for (let i = 0; i < w; i++) img.px(x + i, y, idx(TF, y === 0 ? 6 : i === w - 1 ? 5 : y === 9 ? 2 : 4));
    const wx = sd < 0 ? x + w : x - 2; for (let y = 2; y < 8; y++) { img.px(wx, y, TF[y === 2 ? 6 : 3]); img.px(wx + 1, y, TF[y === 2 ? 5 : 2]); } }
};

// ---- the bench end: the end of a rock-cut banquet bench (the seat at 17 px, a seat for him), its arm rising to a scroll whose volute is cut
// into its face; a plinth at the foot
const benchEnd = (img) => {
  const yb = img.h - 2, W = img.w;
  tufa(img, 1, yb - 14, W - 9, 14, { b: 4, seed: 61, band: 7, round: 0, top: false });                // the bench body
  tufa(img, 0, yb - 17, W - 7, 4, { b: 5, seed: 62, band: 4, round: 1, strokes: false });              // the seat slab, a step proud
  // the arm: a block rising to a roll, the volute on its face
  tufa(img, W - 9, yb - 21, 8, 22, { b: 5, seed: 63, band: 8, round: 2 });
  const vx = W - 5, vy = yb - 22; for (let y = vy - 5; y <= vy + 4; y++) for (let x = vx - 5; x <= vx + 5; x++) { const r = Math.hypot(x + 0.5 - vx, y + 0.5 - vy); if (r > 4.8) continue; const a = Math.atan2(y + 0.5 - vy, x + 0.5 - vx);
    let t = 5 + (x > vx ? 1 : 0) + (y < vy - 2 ? 1 : 0); const sp = ((r - (a + Math.PI) / (2 * Math.PI) * 2.2) % 2.2 + 2.2) % 2.2; if (sp < 0.75 && r > 1) t = 2; img.px(x, y, idx(TF, t)); }
  // the plinth
  rc(img, 0, yb, W - 1, 2, TF[2]); hl(img, 0, yb, W - 1, TF[4]);
};

// ---- the bone newel: a newel at a stair foot: a tufa base, a shaft of femur ends in courses bound by an iron band, a tufa cap and ball
const boneNewel = (img) => {
  const W = img.w, yb = img.h - 1;
  tufa(img, 1, yb - 8, W - 2, 9, { b: 5, seed: 71, band: 5, round: 1 });
  moulding(img, 0, yb - 10, W, [2, 0], TF, 4);
  boneCourses(img, 3, yb - 36, W - 6, 26, { seed: 72, ch: 6, crown: 0.3, d: 0 });
  shade(img, 3, yb - 36, 3, 26, -1);
  rc(img, 3, yb - 24, W - 6, 2, I[2]); hl(img, 3, yb - 24, W - 6, I[3]); img.px(W - 5, yb - 24, I[4]);
  moulding(img, 1, yb - 40, W - 2, [3, 1, 0, -2], TF, 4);
  rc(img, Math.floor(W / 2) - 2, yb - 42, 4, 2, TF[3]);
  const bx0 = W / 2, by0 = yb - 46; for (let y = by0 - 4; y <= by0 + 4; y++) for (let x = Math.floor(bx0 - 5); x <= Math.ceil(bx0 + 5); x++) { const dx = x + 0.5 - bx0, dy = y + 0.5 - by0, r = Math.hypot(dx, dy); if (r > 4.3) continue;
    const l = (dx * 0.6 - dy * 0.8) / 4.3; img.px(x, y, idx(TF, l > 0.45 ? 7 : l > 0.1 ? 6 : l > -0.35 ? 5 : 3)); }
};

// ---- the relieving lintel: a tufa lintel over a doorway (its soffit set 72 over the floor, the door's height), and over it a segmental
// relieving arch that carries the wall's weight off the lintel to its bearings: a ring of bone ends set radially on tufa skewbacks, a tufa
// key, a lit tufa extrados; under the arch the tympanum packed with small tufa spalls, a step back in shade
const relievingLintel = (img) => {
  const W = img.w, yl = 21, cx = 32, R = (24 * 24 + 11 * 11) / 22, cyc = yl + R - 11, R2 = R + 6, R3 = R2 + 1.8;
  const ang = (x, y) => Math.atan2(cyc - (y + 0.5), x + 0.5 - cx), a0 = Math.atan2(R - 11, -24), a1 = Math.atan2(R - 11, 24);   // the skewback lines
  for (let y = 0; y < yl; y++) for (let x = 0; x < W; x++) { const r = Math.hypot(x + 0.5 - cx, cyc - (y + 0.5)), a = ang(x, y), inA = a >= a1 && a <= a0, lt = x > cx + 4 ? 1 : x < cx - 4 ? -1 : 0;
    if (x < 2 || x > W - 3) continue;
    if (inA && r >= R && r < R2) img.px(x, y, BN[1]);
    else if (inA && r >= R2 && r < R3) img.px(x, y, idx(TF, (r > R3 - 1 ? 7 : 5) + lt));
    else if (inA && r < R && y < yl) { const c = Math.floor(y / 3), L = 4 + (c % 3), off = Math.floor(H(c, 2, 5) * 5), j = (x + off) % L === 0 || y % 3 === 2; img.px(x, y, j ? TF[1] : idx(TF, 3 + (H((x + off) / L | 0, c, 3) > 0.6 ? 1 : 0))); }
    else if (!inA && r < R3 && y >= yl - 7) img.px(x, y, idx(TF, 4 + lt + (r > R3 - 1.2 ? 2 : 0))); }
  // the bone ends of the ring, packed end-on along the arc, a step into shade on the left
  for (const s of [-1, 1]) for (let k = 0; k < 5; k++) { const a = Math.PI / 2 + s * (0.1 + (k + 0.5) / 5 * (a0 - Math.PI / 2 - 0.1)), rr = (R + R2) / 2, X = cx + Math.cos(a) * rr, Y = cyc - Math.sin(a) * rr, g = KNOB[[0, 3, 0, 2, 3][k]];
    boneGrid(img, g, Math.round(X - g[0].length / 2), Math.round(Y - g.length / 2), { d: s < 0 ? -1 : 0, dim: k % 2 === 0 }); }
  // the key: a plain tufa block through the ring
  for (let y = Math.floor(cyc - R3); y < Math.ceil(cyc - R) + 1; y++) for (let i = 0; i < 5; i++) img.px(cx - 2 + i, y, idx(TF, y === Math.floor(cyc - R3) ? 7 : i === 4 ? 6 : i === 0 ? 4 : 5));
  // the lintel: dressed tufa, its soffit chamfered
  stone(img, 2, yl, W - 4, 7, { R: TF, b: 5, hi: 2, seed: 81 });
  hl(img, 3, yl + 6, W - 6, TF[3]);
};

export const ITEMS = [
  ex('ex_bone_arch_door', 'A doorway frame for a door 42 clear and 72 to the springing: tufa jambs with sunk panels of bone ends, moulded imposts, an arch of a bone-end ring and a band of skulls set upright, a plain tufa key (frame only)', 'floor', 86, 116, boneArchDoor, { olo: { only: (x, y) => !(x >= 22 && x <= 63 && (y >= 42 || Math.hypot(x + 0.5 - 43, 42 - (y + 0.5)) < 21)) } }),
  trimItem('ex_skull_cornice', 'A skull cornice that runs to any length: a tufa slab over long bones laid end to end, a course of ivory skulls set as units (six to a 56 px unit, each its own turn and age) and a bed of bone ends, stopped by a tufa block at each end (cut: l 4, m 56, r 4; run(n) lays n units)', 22, 4, 56, 4, skullCornice),
  trimItem('ex_cable_course', 'A tufa string course carved as a rope that runs to any length: strands every 8 px lit on their upper right, fillets above and below, a 56 px unit with its own chip, lime wash and crack; a squared stop and a whipped rope end at each end (cut: l 4, m 56, r 4; run(n) lays n units)', 10, 4, 56, 4, cableCourse),
  ex('ex_bench_end', 'The end of a rock-cut banquet bench (the seat 17 px up), its arm rising to a scroll with the volute cut in its face', 'floor', 34, 28, benchEnd),
  ex('ex_bone_newel', 'A newel at a stair foot: a tufa base, a shaft of femur ends in courses with an iron band, a moulded cap and a tufa ball', 'floor', 18, 52, boneNewel),
  ex('ex_relieving_lintel', 'A tufa lintel over a doorway (its soffit at 72) under a segmental relieving arch of bone ends set radially on tufa skewbacks, a tufa key, the tympanum packed with spalls', 'wall', 64, 30, relievingLintel, { foot: 72 }),
];

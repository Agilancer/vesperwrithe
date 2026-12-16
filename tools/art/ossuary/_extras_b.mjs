// Ossuary extras, part B: trims, 6 (roster in _extras_a.mjs). Built things, outlined: a doorway frame, a cornice, a rope moulding, a bench end,
// a newel and a relieving lintel. Tufa is the stone, bone is laid in it in courses and bands (never loose), the light from the upper right.
import { Img, ex, hl, vl, rc, H, cl, idx, tufa, box, moulding, stone, knob, KNOB, boneGrid, boneCourses, skull, SKULLS, skullCourse, longBone, shade, TF, BN, DS, PL, I } from './_extras_kit.mjs';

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
    const ix = x0 - 1, iw = jw + 2;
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

// ---- the skull cornice: a tufa cornice slab over a row of long bones laid end to end, a course of skulls set as units, and a bed of small
// bone ends; stopped at each end by a tufa block
const skullCornice = (img) => {
  const W = img.w;
  moulding(img, 0, 0, W, [3, 1, 0, -2], TF, 4);
  rc(img, 2, 4, W - 4, 17, BN[1]);
  for (const [x0, x1] of [[3, 21], [23, 41], [43, 61]]) longBone(img, x0 + 2, 6.5, x1 - 2, 6.5, { b: 4 });
  skullCourse(img, 3, 9, W - 6, { seed: 14, h: 9, gap: 1, crown: 0.22 });
  for (let x = 3, k = 0; x < W - 6; k++) { x += boneGrid(img, KNOB[2], x, 18, { d: -1, dim: true }) + (k % 3 === 2 ? 1 : 0); }
  for (const x of [0, W - 3]) { tufa(img, x, 4, 3, 17, { b: x ? 5 : 4, seed: 9 + x, band: 6, round: 0, top: false, strokes: false }); }
};

// ---- the cable course: a tufa string course carved as a rope: strands slanting down to the right, each lit on its upper right, a dark groove
// between, fillets above and below; squared at its ends
const cableCourse = (img) => {
  const W = img.w;
  hl(img, 0, 0, W, TF[6]); hl(img, 0, 1, W, TF[3]);
  for (let y = 2; y < 8; y++) for (let x = 0; x < W; x++) { const v = y - 2, ph = ((x + v) % 7 + 7) % 7;
    // each strand a lens 6 px along the slant: groove, shade, body, body, lit (upper half only), body, shade
    let t = [2, 3, 4, 5, 5, 5, 4][ph]; if (ph >= 3 && ph <= 4 && v < 3) t = 6; if (v === 0 && ph > 1) t += 1; if (v >= 4 && ph > 0) t -= 1; if (x === W - 1) t += 1; if (x === 0) t -= 1; img.px(x, y, idx(TF, cl(t, 1, 7))); }
  hl(img, 0, 8, W, TF[5]); hl(img, 0, 9, W, TF[2]);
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

// ---- the relieving lintel: a long tufa lintel for a doorway, chamfered on its soffit; over it a relieving triangle framed by two raking
// stones and laid with short long bones in herringbone, course by course
const relievingLintel = (img) => {
  const W = img.w, yl = 18;
  stone(img, 0, yl, W, 7, { R: TF, b: 5, hi: 2, seed: 81 });
  hl(img, 1, yl + 7, W - 2, TF[2]);
  const ax = W / 2, ay = 1, bl = 8, br = W - 8;
  // the infill: herringbone courses inside the triangle
  for (let y = ay + 3; y < yl; y++) { const f = (y - ay) / (yl - ay), xl = Math.round(ax - (ax - bl) * f) + 3, xr = Math.round(ax + (br - ax) * f) - 3;
    for (let x = xl; x <= xr; x++) { const c = Math.floor((y - ay) / 4), v = (y - ay) % 4, dir = c % 2 ? 1 : -1, ph = ((x * dir + v) % 5 + 5) % 5;
      img.px(x, y, v === 3 ? BN[1] : ph === 0 ? BN[2] : ph === 1 ? BN[5] : ph === 2 ? BN[4] : BN[3]); } }
  // the raking stones
  for (const s of [-1, 1]) for (let y = ay; y < yl; y++) { const f = (y - ay) / (yl - ay), xe = Math.round(ax + s * (s < 0 ? ax - bl : br - ax) * f);
    for (let i = 0; i < 4; i++) { const x = xe - s * i + (s < 0 ? 0 : -1); img.px(x, y, idx(TF, s > 0 ? (i === 0 ? 6 : 5) : (i === 0 ? 5 : 4))); } }
  for (let i = -2; i < 2; i++) img.px(Math.round(ax) + i, ay - 1, TF[7]);
};

export const ITEMS = [
  ex('ex_bone_arch_door', 'A doorway frame for a door 42 clear and 72 to the springing: tufa jambs with sunk panels of bone ends, moulded imposts, an arch of a bone-end ring and a band of skulls set upright, a plain tufa key (frame only)', 'floor', 86, 116, boneArchDoor),
  ex('ex_skull_cornice', 'A skull cornice: a tufa slab over long bones laid end to end, a course of skulls set as units and a bed of bone ends, stopped by tufa blocks', 'wall', 64, 22, skullCornice),
  ex('ex_cable_course', 'A tufa string course carved as a rope, the strands lit on their upper right, fillets above and below', 'wall', 64, 10, cableCourse),
  ex('ex_bench_end', 'The end of a rock-cut banquet bench (the seat 17 px up), its arm rising to a scroll with the volute cut in its face', 'floor', 34, 28, benchEnd),
  ex('ex_bone_newel', 'A newel at a stair foot: a tufa base, a shaft of femur ends in courses with an iron band, a moulded cap and a tufa ball', 'floor', 18, 52, boneNewel),
  ex('ex_relieving_lintel', 'A tufa lintel for a doorway with a relieving triangle over it, framed by raking stones and laid with bones in herringbone', 'wall', 64, 27, relievingLintel),
];

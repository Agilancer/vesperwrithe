// Dukes' Row parallax, part D: the Duke's hunt in yew, the hanging terraces, and two silhouettes (the topiary skyline, the tall yews). See _parallax_a.mjs.
import * as P from './_parallax_kit.mjs';
const { K, W, strip, silTx, wm, at, hash, pn, Ls, DR, STU, St, Gd, Ir, Dp, Bk, Gr, YEW, BOX } = P;

const gravel = (B, g, H) => { for (let x = 0; x < W; x++) for (let y = g; y < H; y++) B.px(x, y, y === g ? St[3] : ((x * 5 + y * 3) % 8) < 3 ? St[2] : St[1]); };
function farHouse(B, H, x0, w, top, sd) { K.stucco(B, x0, top + 6, x0 + w, H, { b: 2.5, seed: sd }); K.band(B, x0, x0 + w, top, 'cornice', { ov: 2 }); K.balustrade(B, x0, x0 + w, top, { h: 22, dw: 10, n: 4, pitch: 7 }); for (let i = 0; i < w / 64; i++) K.sash(B, x0 + 32 + i * 64, top + 16, 22, 34, { head: i & 1 ? 'seg' : 'tri', lit: hash(x0 + i, 3, sd) > 0.6, seed: sd + i }); }

// 13: THE DUKE'S HUNT in yew: along the top of a long hedge 64 high, a clipped stag leaps away to the left with four hounds at full stretch behind it, the whole
// chase one composition round the 512 ring (so the last hound runs on toward the stag again); box balls on the walk before it; far off, cones and a house
const dukeGarden = strip(224, { nStars: 22, starY: 60, seed: 41, clouds: [[40, 5, 17, 200, 260]] }, [
  { t: 0.66, fn: (B, H) => { farHouse(B, H, 0, 192, 60, 131); const M = wm(H); K.hedgeMask(M, -2, 514, H - 66, 22); for (let i = 0; i < 8; i++) K.shapes.cone(M, 224 + i * 40, H - 70, 22, 70 - (i & 1) * 16); K.clipped(B, M, 0, 0, W, H - 66, { b: 1.8, seed: 132, marks: 0.6 }); } },
  { t: 0.18, fn: (B, H) => { const g = H - 6, yh = g - 64, M = wm(H); gravel(B, g, H); K.hedgeMask(M, -2, 514, g, 64);
    // the stag leaping, the hounds after it in three poses (running, standing to bay, sitting) on clipped plinths, at an uneven pitch
    K.shapes.stag(M, 56, yh + 1, 68, 1, -1);
    for (const [cx, pw, kind, s] of [[174, 34, 'houndRun', 36], [296, 32, 'houndStand', 42], [440, 26, 'hound', 46]]) { const py = yh + 1 - 8; M.rect(cx - pw / 2, py, cx + pw / 2, yh + 1); M.rect(cx - pw / 2 - 2, py - 2, cx + pw / 2 + 2, py + 1); K.shapes[kind](M, cx + (kind === 'hound' ? 4 : 0), py - 2, s, 1, -1); }
    K.clipped(B, M, 0, 0, W, g, { b: 2, seed: 133, rough: 0.03, marks: 0.45 }); } },
  { t: 0, fn: (B, H) => { const g = H - 3, M = wm(H); gravel(B, g, H); for (let i = 0; i < 8; i++) { const cx = 32 + i * 64; K.shapes.ball(M, cx, g - 9, 10); } K.clipped(B, M, 0, g - 24, W, g, { R: BOX, b: 2, seed: 134 }); } },
]);

// 14: THE HANGING TERRACES: three terraces stepping up and away, each a rusticated retaining wall with its coping, a straight flight climbing its face side-on
// from the level below to the level above (the flights zigzag: right, left, right), and on each level its own furniture (urns and boxed cones near, box balls
// and railings in the middle, a balustrade and tall cones far), a house at the very top
const terraces = strip(256, { nStars: 20, starY: 50, seed: 43 }, [
  { t: 0.66, fn: (B, H) => { const y0 = 112, y1 = 168; farHouse(B, H, 256, 192, 40, 141); const M = wm(H); for (let i = 0; i < 4; i++) K.shapes.cone(M, 64 + i * 128, y0 - 26, 22, 64); K.clipped(B, M, 0, 0, W, y0, { b: 1.8, seed: 142 });
    K.vermic(B, 0, y0, W, y1 + 4, { ch: 8, bl: 32, seed: 143, b: 2.4, plain: true }); K.coping(B, 0, W, y0 - 6, { b: 2.4 }); const d = K.balustrade(B, -3, 515, y0 - 6, { h: 22, dw: 8, n: 9, pitch: 6, seed: 144 }); void d;
    K.flight(B, 132, y1, 7, 8, 12, 1, { R: DR, b: 2.6, rail: 20 }); } },
  { t: 0.34, fn: (B, H) => { const y1 = 168, y2 = 216; K.vermic(B, 0, y1, W, y2 + 4, { ch: 12, bl: 32, seed: 145, b: 2.5, plain: true }); K.coping(B, 0, W, y1 - 6, { b: 2.5 });
    K.railing(B, 0, W, y1 - 6, 26, { pitch: 8, std: 64, knob: true }); const M = wm(H); for (let i = 0; i < 8; i++) K.shapes.ball(M, 32 + i * 64, y1 - 18, 10); K.clipped(B, M, 0, y1 - 32, W, y1 - 6, { R: BOX, b: 1.8, seed: 146 });
    K.flight(B, 400, y2, 6, 8, 14, -1, { R: DR, b: 2.6, rail: 24 }); } },
  { t: 0.04, fn: (B, H) => { const y2 = 216; K.vermic(B, 0, y2, W, H, { ch: 13, bl: 32, seed: 147, b: 2.6, plain: true }); K.coping(B, 0, W, y2 - 6, { b: 2.6 });
    const M = wm(H); for (const cx of [32, 288]) { const top = K.tub(B, cx, y2 - 6, 22, 18); K.shapes.cone(M, cx, top, 24, 62); } K.clipped(B, M, 0, 0, W, y2, { b: 2.2, seed: 148 }); for (const cx of [160, 416]) { for (let y = y2 - 30; y < y2 - 6; y++) for (let x = cx - 7; x < cx + 7; x++) B.px(x, y, at(DR, 2.6 + (x === cx + 6 ? 0.9 : x === cx - 7 ? -0.8 : 0) + (y === y2 - 30 ? 1 : 0))); K.urn(B, cx, y2 - 30, 20, {}); }
    K.flight(B, 64, H, 5, 8, 16, 1, { R: DR, b: 2.7, rail: 26 }); K.moss(B, 0, y2 - 8, W, y2 + 2, 0.06, 4); } },
]);

// 15 (silhouette): THE TOPIARY SKYLINE: a far hedge line with tall cones on 64, and before it a near hedge with the Duke's own pieces at an uneven pitch:
// pineapple piers, his hounds clipped on plinths (one sitting, one standing to bay), the three-tier cake stand, a clipped obelisk carrying his gilt vane; in two
// greens near-black and the stone of the piers, the moon's rim on their tops
const topiarySky = silTx(192, (S, T, H) => { const gf = H - 48, gn = H - 30;
  S.rect(0, gf, W, H, 4); for (let i = 0; i < 8; i++) { const cx = i * 64; K.shapes.cone(S, cx, gf + 1, 26, 96 - (i % 3) * 14, 4); }
  S.rect(0, gn, W, H, 5);
  const pier = (cx, h) => { S.rect(cx - 8, gn - h, cx + 8, gn, 2); S.rect(cx - 10, gn - h - 3, cx + 10, gn - h, 2); S.rect(cx - 9, gn - 6, cx + 9, gn, 2); S.rect(cx - 3, gn - h - 6, cx + 3, gn - h - 3, 2);
    S.ell(cx, gn - h - 15, 6, 9, 2); for (const [dx, l] of [[-4, 7], [0, 10], [4, 7]]) S.poly([[cx + dx - 1.5, gn - h - 22], [cx + dx * 1.6, gn - h - 22 - l], [cx + dx + 1.5, gn - h - 22]], 2); };
  const plinth = (cx, w) => { S.rect(cx - w / 2, gn - 12, cx + w / 2, gn, 5); S.rect(cx - w / 2 - 2, gn - 15, cx + w / 2 + 2, gn - 11, 5); return gn - 14; };
  pier(40, 52); pier(372, 46);
  K.shapes.hound(S, 116, plinth(112, 26), 58, 5, -1);
  { const cx = 196; S.rect(cx - 2, gn - 70, cx + 2, gn, 5); for (const [y, r] of [[gn - 14, 22], [gn - 40, 16], [gn - 62, 10]]) S.ell(cx, y, r, r * 0.42, 5); S.ell(cx, gn - 74, 5, 5, 5); }
  { const cx = 290, h = 92; S.poly([[cx - 15, gn], [cx - 6, gn - h], [cx + 6, gn - h], [cx + 15, gn]], 5); S.poly([[cx - 6, gn - h], [cx, gn - h - 10], [cx + 6, gn - h]], 5); S.ell(cx, gn - h - 13, 4, 4, 2); K.vaneDraw((x, y) => S.set(x, y, 6), cx, gn - h - 16, 0.8); }
  K.shapes.houndStand(S, 446, plinth(446, 34), 44, 5, 1);
});

// 16 (silhouette): THE TALL YEWS: a far rank of Irish yews in uneven clumps (clipped columns, round-topped, each its own height), and before it a near rank of
// great columns and cones at an uneven pitch with squat clipped drums between them; a hedge foot
const yews = silTx(224, (S, T, H) => { const g = H - 20;
  // the far rank in uneven clumps (two or three columns close, then a gap), each its own height and girth
  const far = [[10, 17, 120], [30, 15, 92], [74, 20, 146], [96, 16, 104], [114, 14, 78], [168, 18, 130], [190, 15, 98], [246, 21, 150], [266, 16, 112], [318, 17, 88], [338, 19, 136], [360, 14, 96], [414, 18, 124], [436, 15, 84], [478, 20, 140], [498, 15, 100]];
  for (const [cx, w, h] of far) { S.poly([[cx - w / 2, g], [cx - w / 2 + 1, g - h + w / 2], [cx + w / 2 - 1, g - h + w / 2], [cx + w / 2, g]], 4); S.ell(cx, g - h + w / 2, w / 2 - 1, w / 2, 4); }
  // the near rank: two great columns and two cones at an uneven pitch, squat clipped drums between them
  for (const [cx, kind, h, w] of [[52, 'col', 172, 30], [176, 'cone', 136, 40], [300, 'col', 150, 26], [424, 'cone', 162, 46]]) { if (kind === 'col') { S.poly([[cx - w / 2, g], [cx - w / 2 + 2, g - h + w / 2], [cx + w / 2 - 2, g - h + w / 2], [cx + w / 2, g]], 5); S.ell(cx, g - h + w / 2, w / 2 - 2, w / 2 + 2, 5); } else K.shapes.cone(S, cx, g + 1, w, h, 5); }
  for (const [dx, rx, ry] of [[118, 22, 16], [240, 18, 13], [362, 26, 19], [486, 16, 12]]) { S.ell(dx, g - ry, rx, ry, 5); S.rect(dx - rx, g - ry, dx + rx, g, 5); }
  S.rect(0, g, W, H, 5);
});

export const ITEMS = [
  { k: 'par_duke_garden', title: "The Duke's hunt in yew: a clipped stag leaping along a hedge top with three hounds at full stretch behind it, box balls on the walk", paint: dukeGarden },
  { k: 'par_terraces', title: 'The hanging terraces: three rusticated retaining walls stepping up and away, a flight climbing each, urns, cones and railings, a house on top', paint: terraces },
  { k: 'par_sil_topiary_skyline', title: 'Silhouette: a topiary skyline of cones, pineapple piers, clipped hounds on plinths, a cake stand and an obelisk with the gilt vane along two hedge lines', paint: topiarySky },
  { k: 'par_sil_yews', title: 'Silhouette: tall clipped yews, a far rank of Irish columns and a near rank of great columns, cones and drums', paint: yews },
];

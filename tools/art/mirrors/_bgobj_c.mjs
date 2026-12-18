// Gallery of Mirrors background objects, part C (roster in _bgobj_a.mjs): the window with mirror shutters, the mirror dome, the glass bell, the empty frame.
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, pn, pmod, SV, LQ, MG, ST, NI, Dp, Sk, frame, mirror, inside, PROF, lathe, profile, bellRows, cscroll, shell, ghostWindows, ghostNest, glazing, mirrorDome, reflectionFrame, starCrack } = K;

const mirrorShutters = () => mk(232, 330, (T, W, H) => { const cx = 116, yb = H - 1, ww = 84, wy = 52, wh = 214, x0 = cx - ww / 2;
  // the apron and the window seat down to the floor, the stone architrave, the night (cloud banks, no moon) behind small panes
  for (let y = wy + wh + 10; y <= yb; y++) for (let x = x0 - 8; x < x0 + ww + 8; x++) { const e = Math.min(x - (x0 - 8), x0 + ww + 7 - x, y - (wy + wh + 10), yb - y); T.px(x, y, at(LQ, e === 0 ? (x > cx ? 4 : 1) : e < 3 ? 1 : 2)); }
  const sh = { x: x0, y: wy, w: ww, h: wh, head: 'seg', rise: 14 }; const ins = inside(sh);
  for (let y = wy; y < wy + wh; y++) for (let x = x0; x < x0 + ww; x++) if (ins(x, y)) { const q = (y - wy) / wh, cl = pn(x, y, 64, 16, 7); T.px(x, y, at([Dp[0], Sk[0], Sk[1], Sk[2], Sk[3], Sk[4]], q < 0.35 ? 2 : 3 + (cl > 0.7 ? 1 : 0))); }
  glazing(T, sh, { px: 21, py: 27, bar: LQ[2], barLit: LQ[4], mul: LQ[2], mulLit: LQ[4] });
  frame(T, sh, { prof: PROF.stone, R: ST, b: 3 });
  for (let x = x0 - 12; x < x0 + ww + 12; x++) for (let j = 0; j < 6; j++) T.px(x, wy + wh + 4 + j, at(ST, j === 0 ? 6 : j === 1 ? 4 : j === 5 ? 1 : 3));
  // the shutters folded open: two leaves each side, flat to the wall, faced with glass in beaded silver; hinges between the leaves and at the architrave
  for (const s of [-1, 1]) { const lw = 22, edge = s < 0 ? x0 - 9 : x0 + ww + 9; for (let k = 0; k < 2; k++) { const lx = s < 0 ? edge - (k + 1) * lw : edge + k * lw, sy = wy + 12;
      for (let y = sy; y < wy + wh; y++) for (let x = lx; x < lx + lw; x++) T.px(x, y, at(LQ, 2 + (x === lx + lw - 1 ? 1 : 0) + (x === lx ? -1 : 0)));
      for (const [py, ph] of [[sy + 4, Math.round((wh - 24) * 0.62)], [sy + 8 + Math.round((wh - 24) * 0.62), Math.round((wh - 24) * 0.38) - 8]]) { const g = { x: lx + 4, y: py, w: lw - 8, h: ph }; mirror(T, g, { fox: 0.5, seed: lx + py, sheenX: 0.5, sheenLen: 0.6, b: 2, ghost: ghostWindows({ pitch: 40, ww: 8, wt: py + 10, wb: py + ph - 10, fy: py + ph, phase: lx }) }); frame(T, g, { prof: [[-1, -1], [1, 1], [0, 0]], b: 4 }); }
      const hx0 = s < 0 ? lx + lw - 1 : lx; for (const hy of [sy + 16, sy + Math.round(wh * 0.5), wy + wh - 22]) T.rect(hx0 - 1, hy, 3, 6, at(SV, 5)); } }
  // the head: a cornice with a shell over the keystone
  for (let j = 0; j < 10; j++) { const ov = [8, 8, 7, 6, 5, 4, 3, 2, 1, 0][j]; for (let x = x0 - 14 - ov; x < x0 + ww + 14 + ov; x++) T.px(x, wy - 26 + j, at(ST, j === 0 ? 6 : j === 1 ? 4 : j === 9 ? 1 : 3 + (x > x0 + ww + 10 ? 1 : 0))); }
  T.poly([[cx - 8, wy - 16], [cx + 8, wy - 16], [cx + 6, wy + 4], [cx - 6, wy + 4]], at(ST, 4)); T.poly([[cx + 1, wy - 16], [cx + 8, wy - 16], [cx + 6, wy + 4], [cx + 1, wy + 4]], at(ST, 5)); shell(T, cx, wy - 27, 11, { R: ST, b: 4 });
});

const mirrorDomeObj = () => mk(260, 300, (T, W, H) => { const cx = 130, yb = H - 1, yP = yb - 20;
  for (let j = 0; j < 20; j++) { const ov = j < 6 ? 0 : j < 12 ? 6 : 12; for (let x = cx - 114 - ov; x < cx + 114 + ov; x++) T.px(x, yP + j, at(ST, (j % 6 === 0 ? 5 : j % 6 === 5 ? 2 : 3) + (x > cx + 110 + ov - 3 ? 1 : 0))); }
  mirrorDome(T, cx, yP, 92, { cols: 14, broken: [[3, 2], [4, 2], [9, 4]] });
});

const glassBell = () => mk(172, 316, (T, W, H) => { const cx = 86, yb = H - 1;
  // the stepped base of black lacquer, a silver fillet on each step
  for (const [w0, h0, y0] of [[150, 9, yb - 8], [124, 9, yb - 17], [98, 9, yb - 26]]) for (let j = 0; j < h0; j++) for (let x = cx - w0 / 2; x < cx + w0 / 2; x++) T.px(x, y0 + j, j === 0 ? at(SV, 5) : j === 1 ? at(SV, 3) : at(LQ, j === h0 - 1 ? 1 : 2 + (x > cx + w0 / 2 - 3 ? 2 : 0)));
  // the frame: two turned silver posts, a crossbar with a shell crest, urn finials, scroll brackets in the corners
  const yT = 52, py0 = yb - 26; for (const px0 of [cx - 60, cx + 54]) { for (let y = yT; y < py0; y++) for (let k = 0; k < 6; k++) T.px(px0 + k, y, at(SV, (k === 0 ? 2 : k >= 4 ? 5 : 3) + (pmod(y - yT, 40) < 3 ? 1 : 0))); for (let k = -2; k < 8; k++) for (let j = 0; j < 5; j++) T.px(px0 + k, py0 - 5 + j, at(SV, j === 0 ? 6 : k > 4 ? 4 : 3));
    lathe(T, px0 + 3, yT - 22, profile([[2, 1, 1], [2, 2, 3], [7, 3, 5, 2], [3, 4, 2, 1], [3, 3, 4]]), { R: SV, b: 3 }); }
  for (let x = cx - 64; x < cx + 64; x++) for (let j = 0; j < 9; j++) T.px(x, yT + j, at(SV, j === 0 ? 6 : j === 1 ? 5 : j === 8 ? 2 : 3 + (x > cx + 58 ? 1 : 0)));
  shell(T, cx, yT - 1, 12, { b: 4 }); for (const s of [-1, 1]) { cscroll(T, cx + s * 10, yT - 4, cx + s * 26, yT - 16, cx + s * 40, yT - 2, { b: 3, curl: 3 }); cscroll(T, cx + s * 54 - (s > 0 ? 0 : -6), yT + 22, cx + s * 52, yT + 10, cx + s * 40, yT + 12, { b: 3, curl: 3 }); }
  // the bell of glass: its silver crown and yoke, the glass turned on the lathe in the mirror ramp, the clapper seen through it, a sheen down its right shoulder
  T.rect(cx - 3, yT + 9, 6, 8, at(SV, 4)); T.rect(cx + 1, yT + 9, 2, 8, at(SV, 6)); lathe(T, cx, yT + 16, profile([[3, 6, 8], [3, 9, 9]]), { R: SV, b: 3 });
  // the bell of glass: dark glass through which the clapper shows, a thick bright edge all round (glass seen edge-on), a sheen down the right shoulder, a thinner
  // one down the left, the far lip of the mouth showing through as a curve
  const bh = 132, bw = 92, by = yT + 22, rows = bellRows(bh, bw); for (let j = 0; j < rows.length; j++) { const hw = rows[j], y = by + j; for (let x = Math.floor(cx - hw); x < cx + hw; x++) { const d = hw - Math.abs(x + 0.5 - cx), u = (x + 0.5 - cx) / hw;
      let k = 2; if (d < 1.5 || j < 2) k = u > 0 ? 6 : 5; else if (d < 3) k = 4; else if (u > 0.5 && u < 0.72 && j > 14 && j < bh - 10) k = j < bh * 0.6 ? 7 : 6; else if (u < -0.62 && u > -0.74 && j > 20 && j < bh - 16) k = 4; else if (u > 0.2) k = 3; T.px(x, y, at(MG, k)); } }
  for (let y = by + 6; y < by + bh - 26; y++) { T.px(cx - 1, y, at(SV, 3)); T.px(cx, y, at(SV, 4)); } T.ell(cx, by + bh - 22, 7, 7, (x, y, u, v) => at(SV, u + v < -0.4 ? 5 : u > 0.3 ? 4 : 3));
  { const hw = rows[rows.length - 1]; for (let x = Math.round(cx - hw + 3); x < cx + hw - 3; x++) { const u = (x + 0.5 - cx) / (hw - 3), y = Math.round(by + bh - 1 - 7 * Math.sqrt(Math.max(0, 1 - u * u))); T.px(x, y, at(MG, 5)); T.px(x, y + 1, at(MG, 4)); } for (let x = Math.floor(cx - hw); x < cx + hw; x++) { T.px(x, by + bh - 1, at(MG, x > cx ? 7 : 5)); T.px(x, by + bh - 2, at(MG, 6)); } }
});

const emptyFrame = () => mk(176, 256, (T, W, H) => { reflectionFrame(T, 88, H - 1, 124, 196, {}); });

export const ITEMS = [
  { k: 'mib_mirror_shutters', title: 'A tall night window, its shutters faced with glass, folded open', paint: mirrorShutters },
  { k: 'mib_mirror_dome', title: 'The dome of mirror glass on its drum of columns', paint: mirrorDomeObj },
  { k: 'mib_glass_bell', title: 'The device: a bell of glass hung in a silver frame', paint: glassBell },
  { k: 'mib_empty_frame', title: "The Reflection's great empty frame, cracked", paint: emptyFrame },
];

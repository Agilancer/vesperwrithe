// Gallery of Mirrors background objects, part B (roster in _bgobj_a.mjs): the lowered chandelier, the alcove of glass, the silvering workshop's front, the
// cabinet of curiosities.
import * as K from './_bgobj_kit.mjs';
const { mk, sd, at, hash, pn, pmod, lit, SV, LQ, MG, ST, NI, Dp, Ir, frame, mirror, inside, PROF, lathe, profile, bellRows, cscroll, shell, ghostWindows, ghostNest, pilaster, chandelierSil, curioCabinet, ashlar, glazing, castShadow } = K;
const WD = [Dp[0], K.Wd[0], K.Wd[1], K.Wd[2], K.Wd[3], K.Wd[4]];

// model a two-colour solid in silver: tops against the air +2, right edges +1, undersides and left edges down (one light, up and right)
function model(T, c, cd, cx) { const src = new Uint32Array(T.d), w = T.w, h = T.h, A = (x, y) => x >= 0 && y >= 0 && x < w && y < h && (src[y * w + x] >>> 24);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = src[y * w + x]; if (v !== c && v !== cd) continue; const b = v === c ? 3 : 1; let k = b + (x > cx + 4 ? 1 : x < cx - 12 ? -1 : 0);
    if (!A(x, y - 1)) k = b + 3; else if (!A(x + 1, y)) k = b + 2; else if (!A(x, y + 1) || !A(x - 1, y)) k = b - 1; T.d[y * w + x] = at(SV, Math.max(1, k)); } }

const loweredChandelier = () => mk(228, 320, (T, W, H) => { const cx = 108, yb = H - 1, y0 = 60, s = 3.1, L = (v) => Math.round(v * s);
  // the rope from the dark above (3 px, laid) to the shackle; the lowering line down the right to its slack, coiled on the floor
  const rope = (x, ya, yz) => { for (let y = ya; y < yz; y++) for (let k = -1; k <= 1; k++) T.px(x + k, y, at(K.Bk, 2 + (pmod(y + k * 2, 5) < 2 ? 1 : 0) + (k === 1 ? 1 : 0))); };
  rope(cx, 0, y0); rope(204, 0, yb - 14); T.rect(cx - 3, y0 - 2, 7, 5, at(SV, 4)); T.rect(cx + 1, y0 - 2, 3, 5, at(SV, 6));
  // the CORONA: a beaded hoop seen side-on (a flat ellipse), its beads 4-5 px, three chains up from it to the shackle (2 px)
  const hy = y0 + 30, rx = 66, ry = 7; for (const s0 of [-1, 0, 1]) T.seg(cx, y0 + 2, cx + s0 * rx * 0.7, hy - (s0 ? 3 : ry), 2, at(SV, 3));
  const beads = (front) => { for (let i = 0; i < 40; i++) { const t = (i / 40) * Math.PI * 2, x = cx + Math.cos(t) * rx, y = hy + Math.sin(t) * ry; if ((Math.sin(t) > 0) !== front) continue; const c0 = front ? at(SV, Math.cos(t) > 0.2 ? 6 : 4) : at(SV, 2); T.rect(Math.round(x) - 2, Math.round(y) - 2, 4, 4, c0); T.px(Math.round(x), Math.round(y) - 2, front ? at(SV, 7) : at(SV, 3)); T.px(Math.round(x) - 2, Math.round(y) + 1, at(SV, front ? 3 : 1)); } };
  // the drops: strings of pear drops (4 x 6) hung from the hoop, converging in a cone on the pendant ball
  const pb = yb - 38, strings = (front) => { for (let i = 0; i < 14; i++) { const t = (i / 14) * Math.PI * 2 + 0.11, hx0 = cx + Math.cos(t) * (rx - 4), hy0 = hy + Math.sin(t) * ry; if ((Math.sin(t) > 0) !== front) continue; const n = Math.floor(Math.hypot(cx - hx0, pb - hy0) / 8);
      for (let k = 1; k < n; k++) { const f = k / n, x = Math.round(hx0 + (cx - hx0) * f), y = Math.round(hy0 + (pb - 8 - hy0) * f); const lit0 = x > cx; if (front) { T.rect(x - 2, y, 4, 5, at(MG, lit0 ? 5 : 3)); T.rect(x - 1, y + 5, 2, 1, at(MG, 3)); T.px(x + 1, y + 1, at(MG, lit0 ? 8 : 6)); } else { T.rect(x - 1, y, 3, 5, at(MG, 2)); } } } };
  beads(false); strings(false);
  // the stem and the bowl inside the cone, the arms out from the bowl to their cups and candle stubs (solid, modelled in silver)
  lathe(T, cx, hy + 6, profile([[6, 2, 2], [3, 4, 4], [10, 3, 5, 1], [4, 8, 8], [12, 9, 14, 2], [4, 14, 6, 1]]), { R: SV, b: 3 });
  const by0 = hy + 6 + 39; for (const [side, reach, rise] of [[-1, 30, 12], [1, 30, 12], [-1, 19, 8], [1, 19, 8]]) { const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([cx + side * reach * s * (0.12 + 0.88 * t), by0 - (reach < 25 ? L(8) : 0) + L(5) * Math.sin(t * Math.PI) - rise * s * Math.pow(t, 2.2)]); }
    T.path(pts, 4, at(SV, 3)); T.path(pts.map(([x, y]) => [x, y - 1.5]), 1, at(SV, 5)); const [ex, ey] = pts[20]; T.rect(Math.round(ex) - L(3), Math.round(ey), L(6) + 1, 4, at(SV, 4)); T.rect(Math.round(ex) - L(3), Math.round(ey), L(6) + 1, 1, at(SV, 6)); T.rect(Math.round(ex) - 2, Math.round(ey) - L(5), 5, L(5), at(K.Ea, 4)); T.rect(Math.round(ex) + 1, Math.round(ey) - L(5), 2, L(5), at(K.Ea, 5));
    T.rect(Math.round(ex) - 2, Math.round(ey) + 4, 4, 6, at(MG, 4)); T.px(Math.round(ex), Math.round(ey) + 5, at(MG, 7)); }
  strings(true); beads(true);
  // the pendant ball where the strings meet
  T.ell(cx, pb, 9, 9, (x, y, u, v) => at(MG, u * 0.6 - v * 0.6 > 0.45 ? 8 : u - v > -0.2 ? 5 : 3)); T.rect(cx - 1, pb + 9, 2, 4, at(SV, 3)); P_drop(T, cx, pb + 13);
  // a few fallen drops; the slack coiled
  for (let i = 0; i < 3; i++) { const x = cx - 50 + i * 13, y = yb - 1; T.rect(x, y - 1, 3, 2, at(MG, 5)); T.px(x + 1, y - 1, at(MG, 7)); }
  for (const [rx0, ry0, rw] of [[196, yb - 3, 26], [198, yb - 7, 22], [196, yb - 11, 18]]) for (let a = 0; a < 72; a++) { const t = (a / 72) * Math.PI * 2, x = rx0 + Math.cos(t) * rw / 2, y = ry0 + Math.sin(t) * 3; if (Math.sin(t) < -0.2 && ry0 < yb - 3) continue; for (let k = 0; k < 2; k++) T.px(Math.round(x), Math.round(y) + k, at(K.Bk, 2 + (Math.cos(t) > 0.3 ? 1 : 0) + (pmod(a, 6) < 2 ? 1 : 0))); }
});
const P_drop = (T, x, y) => { T.rect(x - 2, y, 4, 4, at(MG, 4)); T.rect(x - 1, y + 4, 2, 2, at(MG, 3)); T.px(x + 1, y + 1, at(MG, 7)); };

const infinityAlcove = () => mk(212, 296, (T, W, H) => { const cx = 106, yb = H - 1;
  // the step and the surround: two pilasters faced with glass panels, the arch on them, its keystone, a cornice over all
  for (let j = 0; j < 12; j++) { const ov = j < 4 ? 0 : j < 8 ? 4 : 8; for (let x = cx - 92 - ov; x < cx + 92 + ov; x++) T.px(x, yb - 11 + j, at(ST, (j % 4 === 0 ? 5 : j % 4 === 3 ? 2 : 3) + (x > cx + 88 + ov - 3 ? 1 : 0))); }
  for (let y = 34; y < yb - 11; y++) for (let x = cx - 92; x < cx + 92; x++) T.px(x, y, at(LQ, 2 + (x > cx + 89 ? 2 : 0)));
  pilaster(T, cx - 92, 34, yb - 11, 22, { panel: 'mirror' }); pilaster(T, cx + 70, 34, yb - 11, 22, { panel: 'mirror' });
  const sh = { x: cx - 58, y: 64, w: 116, h: yb - 12 - 64, head: 'round' };
  mirror(T, sh, { fox: 0.45, seed: 61, sheenX: 0.4, sheenLen: 0.7, b: 3 });
  // the regress: the alcove's own ARCH nested inward, each 7 px smaller, darker and cooler, drifting a little right and up (the glass is not quite square to
  // its twin across the room); each arch a lit ring round a darker field
  for (let i = 1; i <= 8; i++) { const d = i * 7, a = { x: sh.x + d + i, y: sh.y + d, w: sh.w - 2 * d, h: sh.h - d - Math.round(d * 0.55), head: 'round' }; if (a.w < 8) break; const ins = inside(a);
    const fill = i < 3 ? at(MG, 4 - i) : at(NI, Math.max(0, 5 - i)), ring = i < 3 ? at(MG, 7 - i) : at(NI, Math.max(1, 8 - i)), ringD = i < 3 ? at(MG, 3) : at(NI, Math.max(0, 4 - i));
    for (let y = a.y; y < a.y + a.h; y++) for (let x = a.x; x < a.x + a.w; x++) { if (!ins(x, y)) continue; const e = Math.min(sd(a, x + 0.5, y + 0.5)[0] * -1, 9); T.px(x, y, e < 2 ? (x > a.x + a.w / 2 || y < a.y + a.w / 2 ? ring : ringD) : fill); } }
  { const ins = inside(sh); for (let y = sh.y; y < sh.y + sh.h; y++) for (let x = sh.x; x < sh.x + sh.w; x++) { const q = pmod(x - (y - sh.y) * 0.6 - sh.x, 160); if (ins(x, y) && q >= 30 && q < 42 && y < sh.y + sh.h * 0.55) T.px(x, y, lit(T.get(x, y), 1)); } }
  frame(T, sh, { prof: PROF.silver, b: 4, seed: 61 });
  T.poly([[cx - 9, 50], [cx + 9, 50], [cx + 7, 72], [cx - 7, 72]], at(SV, 4)); T.poly([[cx + 1, 50], [cx + 9, 50], [cx + 7, 72], [cx + 1, 72]], at(SV, 5)); shell(T, cx, 66, 6, { b: 3, ribs: 5 });
  for (let j = 0; j < 14; j++) { const ov = [6, 6, 5, 4, 3, 3, 2, 2, 1, 1, 0, 0, 0, 0][j]; for (let x = cx - 98 - ov; x < cx + 98 + ov; x++) T.px(x, 20 + j, j === 0 ? at(SV, 5) : j === 1 ? at(SV, 3) : at(LQ, j === 13 ? 0 : 2 + (j % 5 === 2 ? 1 : 0) + (x > cx + 96 ? 1 : 0))); }
  lathe(T, cx, 0, profile([[2, 1, 1], [3, 2, 3], [9, 4, 6, 2], [4, 6, 3, 1], [2, 4, 5]]), { R: SV, b: 3 });
});

const silveringFront = () => mk(300, 252, (T, W, H) => { const yb = H - 1, x0 = 10, x1 = 290, yG = 92;
  // the ground floor in squared stone, the jettied upper floor in black timber and plaster, the slate roof's edge, the fume vent
  ashlar(T, x0, yG, x1, yb + 1, { R: ST, b: 3, ref: yb + 1, seed: 21 });
  // the CLERESTORY over the ground floor: a long band of panes in black iron-and-lacquer frames (mullions at uneven widths, two transoms), the glass dark with
  // the sheen across it, one pane out, one boarded
  { const mul = [x0 - 6]; let mx = x0 - 6; let i = 0; while (mx < x1 + 6) { mx += 22 + Math.floor(hash(i++, 1, 27) * 12); mul.push(Math.min(mx, x1 + 6)); }
    for (let y = 34; y < yG; y++) for (let x = x0 - 6; x < x1 + 6; x++) { const m = mul.findIndex((p, k) => x >= p && x < (mul[k + 1] ?? 1e9)), u = x - mul[m], tr = y < 38 || y >= yG - 4 || (y >= 58 && y < 61);
      if (u < 3 || tr) { T.px(x, y, at(LQ, u === 2 || y === 34 || y === 58 ? 4 : 1)); continue; } const q = pmod(x - (y - 34) * 0.8, 90); let v = 2 + (q > 30 && q < 42 ? 2 : 0) + (q > 34 && q < 37 ? 1 : 0); if (m === 4 && y > 60) { T.px(x, y, at(NI, 0)); continue; } if (m === 8 && y < 58) { T.px(x, y, at(K.Bk, (y - 38) % 5 === 0 ? 1 : 3)); continue; } T.px(x, y, at(MG, v)); } }
  for (let x = x0 - 6; x < x1 + 6; x++) for (let j = 0; j < 4; j++) T.px(x, yG - 2 + j, at(LQ, j === 0 ? 4 : 1));
  for (let y = 4; y < 34; y++) { const ov = Math.round((34 - y) * 0.3); for (let x = x0 - 12 + ov; x < x1 + 12 - ov; x++) T.px(x, y, at(ST, 1 + (pmod(y - 4, 6) === 0 ? 2 : 0) + (pmod(x + (Math.floor((y - 4) / 6) % 2) * 7, 14) === 0 ? -1 : 0) + (y < 8 ? 1 : 0))); }
  T.rect(220, 0, 22, 12, at(ST, 3)); T.rect(236, 0, 6, 12, at(ST, 5)); for (const vy of [2, 6]) T.rect(222, vy, 14, 2, at(ST, 1));
  // the door, 42 x 72: a stone surround, a planked leaf on iron straps
  { const dh = { x: 34, y: yb - 72, w: 42, h: 72 }; frame(T, dh, { prof: PROF.stone, R: ST, b: 3 }); for (let y = dh.y; y < yb; y++) for (let x = dh.x; x < dh.x + dh.w; x++) T.px(x, y, at(WD, 2 + (pmod(x - dh.x, 7) === 0 ? -1 : pmod(x - dh.x, 7) === 6 ? 1 : 0)));
    for (const sy of [dh.y + 12, yb - 20]) { T.rect(dh.x + 2, sy, 30, 3, at(Ir, 2)); T.rect(dh.x + 2, sy, 30, 1, at(Ir, 3)); } T.rect(dh.x + dh.w - 9, dh.y + 36, 4, 5, at(Ir, 3)); }
  // the shop window: plates of glass on edge in a rack behind small panes
  { const ws = { x: 116, y: yb - 96, w: 112, h: 62 }; frame(T, ws, { prof: PROF.stone, R: ST, b: 3 }); T.rect(ws.x, ws.y, ws.w, ws.h, at(NI, 1));
    for (const [gx, gy, gw, gh, sd0] of [[ws.x + 10, ws.y + 14, 40, 44, 1], [ws.x + 58, ws.y + 8, 30, 50, 2], [ws.x + 40, ws.y + 26, 34, 32, 3], [ws.x + 86, ws.y + 22, 20, 36, 4]]) { const g = { x: gx, y: gy, w: gw, h: gh }; mirror(T, g, { fox: 0.3, seed: sd0 + 30, sheenX: 0.5, sheenLen: 0.7, b: 2 }); for (let y = gy; y < gy + gh; y++) T.px(gx + gw - 1, y, at(MG, 6)); for (let x = gx; x < gx + gw; x++) T.px(x, gy, at(MG, 6)); }
    T.rect(ws.x, ws.y + ws.h - 4, ws.w, 4, at(LQ, 2)); glazing(T, ws, { px: 16, py: 21, bar: LQ[1], barLit: LQ[4], mul: LQ[1], mulLit: LQ[4] });
    for (let x = ws.x - 6; x < ws.x + ws.w + 6; x++) { T.px(x, ws.y + ws.h + 8, at(ST, 5)); T.px(x, ws.y + ws.h + 9, at(ST, 3)); } }
  // the sign: an iron bracket, a plate of glass in a silver frame on two short chains
  { const bx = 254; T.rect(bx, yb - 118, 4, 10, at(Ir, 2)); T.path([[bx + 2, yb - 116], [bx + 30, yb - 116]], 3, at(Ir, 2)); T.path([[bx + 2, yb - 108], [bx + 22, yb - 115]], 2, at(Ir, 2)); cscroll(T, bx + 4, yb - 110, bx + 8, yb - 104, bx + 14, yb - 108, { R: Ir, b: 2, curl: 2, w: 2 });
    for (const cx2 of [bx + 12, bx + 28]) for (let y = yb - 114; y < yb - 104; y++) T.rect(cx2, y, 2, 1, at(Ir, (y % 3) ? 3 : 1));
    const sg = { x: bx + 8, y: yb - 102, w: 24, h: 30 }; mirror(T, sg, { fox: 0.4, seed: 23, sheenX: 0.5, b: 2 }); frame(T, sg, { prof: PROF.slim, b: 4 }); }
});

const curioCabinetObj = () => mk(150, 232, (T, W, H) => { curioCabinet(T, 92, H - 1, 64, 206, { open: true, seed: 5, ghost: ghostNest({ x: 96, y: 60, w: 22, h: 90 }) }); });

export const ITEMS = [
  { k: 'mib_lowered_chandelier', title: 'The crystal chandelier let down on its rope, the slack coiled beside it', paint: loweredChandelier },
  { k: 'mib_infinity_alcove', title: 'An alcove lined with glass, its arches repeating into the dark', paint: infinityAlcove },
  { k: 'mib_silvering_front', title: "The silvering workshop's front, its sign a plate of glass", paint: silveringFront },
  { k: 'mib_curio_cabinet', title: 'The lacquer cabinet of curiosities, standing open', paint: curioCabinetObj },
];

// Gallery of Mirrors parallax, part E: four silhouettes (roster in _parallax_a.mjs): the mirror dome over the roofs (FAR), a ruined clerestory with its glass in shards
// and the colonnade (MIDDLE), frames hung in the dark (NEAR). Painted with their construction, flattened onto their depth's four values, rimmed along the
// upper-right edges one step up their ramp.
import * as P from './_parallax_kit.mjs';
import { RF, RM, RN } from './_parallax_d.mjs';
const { K, W, sil, flatten, at, hash, hx, pn, pmod, lit, SV, LQ, MG, ST, NI, Dp, Sk, St, frame, mirror, inside, grow, sd, PROF, lathe, profile, balustrade, glazing, ashlar, mirrorDome, starCrack } = P;

const erase = (T, ins, x0, y0, w, h) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) if (ins(x, y) && y >= 0 && y < T.h) T.d[y * T.w + T.X(x)] = 0; };

// 19: the dome of mirror glass on its drum of columns over the gallery's roofs (one design with mib_mirror_dome); lower roofs, chimney stacks and a parapet round it
const mirrorDomeSil = sil(240, (T, H) => { const yR = 176;
  for (let x = 0; x < W; x++) for (let y = yR; y < H; y++) T.px(x, y, at(ST, 3));
  // the roofs round it: a long flat leads roof with a parapet, two gable ends (flat, one value) at uneven places, chimney stacks of different heights
  for (const [gx, gw, gh] of [[40, 70, 26], [404, 52, 18]]) T.poly([[gx, yR], [gx + gw / 2, yR - gh], [gx + gw, yR]], at(ST, 3));
  for (const [cx0, cw0, ch0] of [[124, 10, 30], [138, 8, 22], [452, 12, 38]]) { T.rect(cx0, yR - ch0, cw0, ch0, at(ST, 3)); T.rect(cx0 - 1, yR - ch0, cw0 + 2, 3, at(ST, 4)); for (const px0 of [cx0 + 2, cx0 + cw0 - 4]) T.rect(px0, yR - ch0 - 5, 2, 5, at(ST, 3)); }
  for (let x = 0; x < W; x++) { T.rect(x, yR - 5, 1, 5, at(ST, 3)); T.px(x, yR - 6, at(ST, 4)); }
  mirrorDome(T, 280, yR - 10, 58, { cols: 12, broken: [[3, 2], [4, 2], [9, 4]] }); T.rect(196, yR - 10, 168, 10, at(ST, 4));
  flatten(T, [Dp[0], P.Bk[1], Sk[3], Sk[4]], [32, 48, 78], false);
}, {});

// 20: a ruined clerestory: the wall's top broken off unevenly, three tall windows of different widths with their tracery, the glass gone but for shards caught in
// the leading at the sills and mullions
const shardWindow = sil(240, (T, H) => {
  const topAt = (x) => Math.round(54 + pn(x, 0, 64, 1, 3) * 34 + pn(x, 0, 16, 1, 4) * 10 - (Math.floor(pmod(x, W) / 9) % 3 === 0 ? 4 : 0));
  // the wall: big squared blocks in 16 px courses, flat; a string course under the windows and a plinth; the broken top stepped along the courses
  for (let x = 0; x < W; x++) { const t = topAt(x); for (let y = t; y < H; y++) { const c = Math.floor((H - 1 - y) / 16), iy = (H - 1 - y) % 16, off = Math.floor(hx(c, 3, 77) * 40), bx = pmod(x + off, 40 + (c % 3) * 6);
    let v = 3; if (iy === 15) v = 2; else if (bx === 0 && y > t + 1) v = 2; if (y === t || y === t + 1) v = 4; if (y >= H - 34 && y < H - 30) v = y === H - 34 ? 5 : 4; if (y >= H - 10) v = y === H - 10 ? 4 : 2; T.px(x, y, at(ST, v)); } }
  for (const [wx, ww, wh, kind] of [[44, 46, 132, 2], [214, 58, 150, 3], [380, 38, 120, 1]]) { const sh = { x: wx, y: H - 30 - wh, w: ww, h: wh, head: 'point', R: ww * 0.85 };
    frame(T, sh, { prof: PROF.stone, R: ST, b: 4, seed: wx }); const ins = inside(sh); erase(T, ins, sh.x, sh.y, sh.w, sh.h);
    // the tracery: mullions (2 or 3 lights), a transom, a round light in the head; all solid stone, 3 px
    for (let i = 1; i < kind; i++) { const mx = Math.round(wx + (ww * i) / kind); for (let y = Math.round(sh.y + ww * 0.3); y < sh.y + wh; y++) for (let k = -1; k <= 1; k++) if (ins(mx + k, y)) T.px(mx + k, y, at(ST, k > 0 ? 5 : 4)); }
    const ty = sh.y + Math.round(wh * 0.58); for (let x = wx; x < wx + ww; x++) for (let j = 0; j < 3; j++) if (ins(x, ty + j)) T.px(x, ty + j, at(ST, j === 0 ? 5 : 3));
    const oc = { x: Math.round(wx + ww / 2 - ww * 0.2), y: Math.round(sh.y + ww * 0.3), w: Math.round(ww * 0.4), h: Math.round(ww * 0.4), head: 'oval' }; const oi = inside(oc), og = inside(grow(oc, 3));
    for (let y = oc.y - 3; y < oc.y + oc.h + 3; y++) for (let x = oc.x - 3; x < oc.x + oc.w + 3; x++) if (og(x, y) && !oi(x, y) && ins(x, y)) T.px(x, y, at(ST, x > oc.x + oc.w / 2 ? 5 : 4));
    // shards still in the leading: daggers hanging from the head and the transom, teeth standing on the sill; each a solid wedge 3..6 px wide
    for (let s = 0; s < 3 + kind * 2; s++) { const along = hash(s, wx, 5), where = hash(s, wx, 6), bx = Math.round(wx + 3 + along * (ww - 9)), wdt = 3 + Math.floor(hash(s, wx, 8) * 4), hgt = 6 + Math.floor(hash(s, wx, 7) * 12);
      const down = where < 0.45, by = where < 0.45 ? ty + 3 : sh.y + wh - 1, tip = Math.floor(hash(s, wx, 9) * wdt);
      for (let j = 0; j < hgt; j++) { const f = 1 - j / hgt, half = wdt * f; for (let k = 0; k < wdt; k++) { if (Math.abs(k - tip) > half) continue; const y = down ? by + j : by - j; if (ins(bx + k, y)) T.px(bx + k, y, at(MG, k >= tip ? 4 : 2)); } } } }
  flatten(T, [P.Hi[0], P.Hi[1], P.Hs[0], P.Hi[2]], [34, 70, 100]);   // NEAR, cool: iron-blue
}, {});

// 21: the gallery's colonnade: columns in pairs at uneven spacing on a stepped stylobate, carrying an entablature and a balustrade; one column broken and shored
// with a timber prop; urns and an empty pedestal on the balustrade
const colonnade = sil(208, (T, H) => { const yS = H - 10, yE = 64, colH = yS - yE - 14;
  for (let x = 0; x < W; x++) for (let y = yS; y < H; y++) T.px(x, y, at(ST, y === yS || y === yS + 4 ? 5 : 3));
  for (let x = 0; x < W; x++) for (let j = 0; j < 14; j++) T.px(x, yE + j, at(ST, j === 0 ? 5 : j < 3 ? 4 : j === 6 ? 5 : j === 13 ? 2 : 3));
  balustrade(T, 0, W, yE, 18, { R: ST, b: 3, pitch: 8, gap: (x) => pmod(x - 300, W) < 10 });
  const column = (cx, broken) => { const r = 5; for (let y = yE + 14; y < yS; y++) { if (broken && y > yE + 30 && y < yS - 40) continue; const ent = r + (y > yS - 40 ? 0.5 : 0); for (let k = -Math.ceil(ent); k < ent; k++) { const u = (k + 0.5) / ent; T.px(cx + k, y, at(ST, 3 + (u > 0.3 ? 1 : u < -0.5 ? -1 : 0))); } }
    for (let k = -8; k <= 8; k++) for (let j = 0; j < 5; j++) if (Math.abs(k) <= 6 + (j > 2 ? 2 : 0)) T.px(cx + k, yS - 5 + j, at(ST, j === 0 ? 5 : 3));
    for (let k = -9; k <= 9; k++) for (let j = 0; j < 6; j++) { if (j > 1 && Math.abs(k) > 7 - (j - 2)) continue; T.px(cx + k, yE + 14 + j, at(ST, j < 2 ? 5 : 4)); }
    for (const s of [-1, 1]) for (const [dx, dy] of [[0, 0], [s, 1], [0, 2], [-s, 1]]) T.px(cx + s * 7 + dx, yE + 16 + dy, at(ST, 3));
    if (broken) { for (let k = -5; k < 5; k++) { T.px(cx + k, yE + 30 + Math.abs(k % 3), at(ST, 2)); T.px(cx + k, yS - 40 - Math.abs(k % 2), at(ST, 6)); } T.rect(cx - 3, yE + 30, 6, yS - 40 - yE - 30, at(P.Bk, 2)); T.rect(cx + 1, yE + 30, 2, yS - 40 - yE - 30, at(P.Bk, 4)); for (const yy of [yE + 32, yS - 44]) T.rect(cx - 7, yy, 14, 4, at(P.Bk, 3));
      T.seg(cx + 44, yS - 1, cx + 5, yE + 16, 4, at(P.Bk, 3)); T.seg(cx + 45, yS - 2, cx + 6, yE + 15, 1, at(P.Bk, 4)); T.rect(cx + 36, yS - 4, 14, 4, at(P.Bk, 2)); T.rect(cx + 4, yE + 14, 6, 6, at(P.Bk, 3)); } };
  for (const [x, pair, br] of [[34, 1, 0], [150, 1, 0], [244, 0, 0], [336, 1, 1], [448, 1, 0]]) { column(x, false); if (pair) column(x + 20, br); }
  for (const [ux, kind] of [[44, 0], [254, 1], [458, 2]]) { T.rect(ux - 5, yE - 24, 11, 6, at(ST, 4)); if (kind === 2) continue; lathe(T, ux, yE - 38, kind ? profile([[2, 1, 1], [3, 2, 3, 1], [6, 4, 5, 2], [2, 3, 2], [1, 3, 3]]) : profile([[2, 1, 1], [8, 3, 5, 2], [3, 4, 2.5], [1, 3, 3]]), { R: ST, b: 4 }); }
  flatten(T, [P.Hi[0], P.Ir[1], P.Ir[2], P.Ir[3]], [50, 80, 110]);   // MIDDLE, cool: iron
}, {});

// 22: frames hung in the dark: an iron picture rail, frames of every shape on doubled cords (one hanging askew from a single cord, its other cord snapped), empty or
// with dark glass; at the foot, frames stacked against the far skirting
const hungFrames = sil(208, (T, H) => { const yR = 9;
  for (let x = 0; x < W; x++) for (let j = 0; j < 3; j++) T.px(x, yR + j, at(LQ, 3));
  const cord = (hx0, x1, y1) => T.seg(hx0, yR + 3, x1, y1, 2, at(LQ, 3));
  const fr = (sh, glass, o = {}) => { if (glass) mirror(T, sh, { b: 2, fox: 0.4, seed: sh.x, sheenLen: 0.6 }); else T.clip(inside(sh), () => T.rect(sh.x, sh.y, sh.w, sh.h, 0)); frame(T, sh, { prof: o.prof ?? PROF.silver, b: 4, seed: sh.x }); };
  // a big empty rectangle
  { const sh = { x: 30, y: 60, w: 54, h: 70 }; cord(57, 38, 52); cord(57, 76, 52); fr(sh, false); }
  // an oval with its dark glass
  { const sh = { x: 132, y: 44, w: 30, h: 40, head: 'oval' }; cord(147, 147, 36); fr(sh, true); }
  // an arched glass, long-corded
  { const sh = { x: 206, y: 88, w: 34, h: 58, head: 'round' }; cord(223, 210, 80); cord(223, 236, 80); fr(sh, true); }
  // the askew one: a frame hanging from one corner, its other cord snapped short (rasterised at its angle: a ring of quads)
  { const cx = 320, cy = 82, w = 44, h = 34, a = 0.32, ca = Math.cos(a), sa = Math.sin(a), pt = (u, v) => [cx + u * ca - v * sa, cy + u * sa + v * ca];
    for (let y = 40; y < 130; y++) for (let x = 280; x < 370; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, u = dx * ca + dy * sa, v = -dx * sa + dy * ca, e = Math.min(w / 2 - Math.abs(u), h / 2 - Math.abs(v)); if (e < 0 || e >= 7) continue; const lit0 = (v < 0 && Math.abs(v) > Math.abs(u) * h / w) || u > 0; T.px(x, y, at(SV, (e < 1 ? 2 : e < 3 ? 4 : e < 5 ? 5 : 3) + (lit0 ? 1 : -1))); }
    const [ax, ay] = pt(-w / 2 + 4, -h / 2); cord(300, ax, ay); const [bx, by] = pt(w / 2 - 4, -h / 2); T.seg(bx, by, bx + 3, by - 9, 2, at(LQ, 3)); }
  // a small square, empty, high
  { const sh = { x: 420, y: 30, w: 24, h: 24 }; cord(432, 432, 24); fr(sh, false, { prof: PROF.slim }); }
  // the foot: the skirting, and frames stacked against it (backs and faces, of different heights)
  for (let x = 0; x < W; x++) for (let y = H - 8; y < H; y++) T.px(x, y, at(LQ, y === H - 8 ? 4 : 2));
  for (const [sx, sw, sh0, glass] of [[60, 40, 36, false], [92, 30, 46, true], [270, 56, 30, false], [452, 34, 52, false], [478, 26, 40, true]]) { const sh = { x: sx + 4, y: H - 8 - sh0 + 4, w: sw - 8, h: sh0 - 8 }; fr(sh, glass, { prof: [[-1, -1], [1, 1], [2, 1], [0, 0]] }); }
  flatten(T, RN, [30, 60, 95]);
}, {});

export const ITEMS = [
  { k: 'par_sil_mirror_dome', title: 'Silhouette: a dome of mirror glass on its drum over the roofs', paint: mirrorDomeSil },
  { k: 'par_sil_shard_window', title: 'Silhouette: a ruined clerestory, its glass hanging in shards', paint: shardWindow },
  { k: 'par_sil_colonnade', title: "Silhouette: the gallery's colonnade, one column shored", paint: colonnade },
  { k: 'par_sil_hung_frames', title: 'Silhouette: empty and mirror frames hung in the dark', paint: hungFrames },
];

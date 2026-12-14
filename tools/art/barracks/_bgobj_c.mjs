// Barracks bgobj, part C: hospital, garrison chapel, stair tower, punishment yard, inner gatehouse, bunk-hall gable, granary, farrier's lean-to, drill arcade, buttressed wall.
import * as K from './_bgobj_kit.mjs';
const { item, ashlar, lime, deal, brickw, rubble, gateblocks, planks, coping, eave, course, tband, stack, door, door2, win, hatch, post, beam, bench, barrel, sack, crate, lampPost, lantern, banner, gable, blocksTop, cap, footing, gallery, stair, stoop,
  at, hash, St, Dp, Dl, Ir, Lm, Ea, Wd, Rg, Tb, Hs, Bn, Br, Dt, Fl, Gc, Mi, Ru, OPEN, PANE, ember } = K;
const ws = (T, fy, list, o = {}) => { for (const [cx, kind, lt] of list) K.win(T, cx, fy - 80, { kind, lit: !!lt, ...o }); };

// 21: the hospital block: a plain lime-wash front chipped at the plinth, a pair of doors (lintel and quoin) side by side, regular dim panes, no colour
export const hospital = item('bk_hospital', 'hospital block, plain lime-wash front', 340, 214, (T, W, H) => { const yb = H, yg = yb - 92, yu = yg - 3 - 84;
  lime(T, 10, yu, 328, yb, { seed: 14, ref: yb, pl: 14 }); course(T, 8, 330, yg - 3, 3); coping(T, 6, 332, yu - 5, 5); stack(T, 62, yu - 5, 20, 28, { seed: 21 }); stack(T, 270, yu - 5, 20, 28, { seed: 22 });
  door(T, 138, yb, { kind: 'lintel', stoop: { h: 6, d: 8 } }); door(T, 214, yb, { kind: 'quoin', stoop: { h: 6, d: 8 } }); ws(T, yb, [[48, 'pane'], [94, 'pane'], [282, 'pane']]); ws(T, yg - 3, [[48, 'shut'], [94, 'pane'], [138, 'shut'], [214, 'pane'], [282, 'shut', 1]]); footing(T, 10, 328, yb); });

// 22: the garrison chapel: a plain gable front, a round window, an arch-headed door, two slit lights, two stepped buttresses (not the royal chapel: no tracery)
export const chapel = item('bk_garrison_chapel', 'garrison chapel gable front', 236, 252, (T, W, H) => { const yb = H, yt = yb - 128, cx = 118;
  gable(T, 24, 212, yt, 68, (T2, a, b, c, d) => ashlar(T2, a, b, c, d, { seed: 101, ref: yb, base: 3.8 })); ashlar(T, 24, yt, 212, yb, { seed: 101, ref: yb, base: 3.8 }); coping(T, 20, 216, yt - 1, 4);
  for (let y = yt - 56; y < yt - 12; y++) for (let x = cx - 12; x < cx + 12; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - (yt - 34); const r = Math.hypot(dx, dy); if (r <= 11) T.px(x, y, PANE); else if (r <= 13.5) T.px(x, y, r > 12.6 ? St[2] : dx > 0 && dy < 0 ? St[5] : St[4]); }
  T.rect(cx - 1, yt - 45, 2, 22, Dp[2]); T.rect(cx - 11, yt - 35, 22, 2, Dp[2]);
  door(T, cx, yb, { kind: 'arch', stoop: { h: 7, d: 12 } }); K.win(T, 64, yb - 90, { kind: 'slit', h: 36 }); K.win(T, 172, yb - 90, { kind: 'slit', h: 36 });
  for (const bx of [8, 212]) for (const [w, y0, y1] of [[20, yb - 56, yb], [16, yb - 100, yb - 56], [12, yt + 4, yb - 100]]) { const xa = bx + (20 - w) / (bx < 100 ? 2 : 2); ashlar(T, xa, y0, xa + w, y1, { seed: 105, ref: yb, base: 3.4 }); T.rect(xa - 1, y0, w + 2, 3, (x, y) => y === y0 ? St[5] : St[3]); }
  footing(T, 24, 212, yb); });

// 23: a barrack stair tower: a plain square tower with an arched foot door, slit lights, a timber gallery on brackets reaching its upper door, a stair on stringers, a lantern post
export const stairTower = item('bk_stair_tower', 'barrack stair tower with gallery and stair', 264, 262, (T, W, H) => { const yb = H, x0 = 14, x1 = 112, yt = yb - 228, yg = yb - 97;
  ashlar(T, x0, yt, x1, yb, { seed: 111, ref: yb, base: 3.8 }); course(T, x0 - 2, x1 + 2, yg - 7, 3); course(T, x0 - 2, x1 + 2, yt + 60, 3); coping(T, x0 - 4, x1 + 4, yt - 5, 5);
  door(T, 62, yb, { kind: 'arch', stoop: { h: 7, d: 10 } }); door(T, 56, yg - 1, { kind: 'lintel', jw: 6 }); K.win(T, 56, yt + 14, { kind: 'slit', h: 36 }); K.win(T, 34, yt + 76, { kind: 'slit', h: 30 }); K.win(T, 92, yt + 76, { kind: 'slit', h: 30 }); K.win(T, 96, yb - 74, { kind: 'slit', h: 30 });
  gallery(T, 40, 170, yg - 1, { pitch: 46, gaps: [[30, 96]] }); stair(T, 252, yb, 6, -1); lampPost(T, 20, yb, 116, true); footing(T, x0, x1, yb); });

// 24: the punishment yard: a low rubble wall 44 high with two stone gate piers (an open gap of 42 between them, no leaf), a plain flogging post with an iron ring on a base stone, a bench
export const punishYard = item('bk_punish_yard', 'punishment yard wall, post and bench', 284, 134, (T, W, H) => { const yb = H;
  rubble(T, 8, yb - 44, 276, yb, { seed: 121, ref: yb }); coping(T, 4, 280, yb - 49, 5); T.rect(152, yb - 49, 44, 49, 0);
  for (const a of [132, 196]) { gateblocks(T, a, yb - 88, a + 20, yb, { seed: 123, ref: yb }); coping(T, a - 3, a + 23, yb - 94, 6); }
  T.rect(46, yb - 6, 22, 6, (x, y) => y === yb - 6 ? St[5] : St[3]); post(T, 54, yb - 66, yb - 6, 9); T.rect(52, yb - 68, 13, 3, Dl[3]); T.rect(58, yb - 54, 3, 8, Ir[4]); T.rect(56, yb - 47, 7, 2, Ir[3]); T.rect(55, yb - 32, 9, 3, Rg[2]); bench(T, 98, yb, 44); footing(T, 8, 276, yb); });

// 25: the inner-yard gatehouse: a wall of big blocks, a narrow carriage arch 64 x 76, a lit guard-room window over it, two slit lights, stacks behind the coping
export const gatehouse = item('bk_gatehouse_inner', 'inner-yard gatehouse with guard-room window', 308, 218, (T, W, H) => { const yb = H, yt = yb - 156;
  gateblocks(T, 12, yt, 296, yb, { seed: 131, ref: yb }); coping(T, 8, 300, yt - 6, 6); stack(T, 60, yt - 6, 22, 30, { seed: 23 }); blocksTop(T, 160, 296, yt - 6, { w: 22, g: 36, h: 8 });
  door(T, 154, yb, { kind: 'arch', w: 64, h: 76, jw: 12, ringT: 10, rise: 10 }); K.win(T, 154, yb - 146, { kind: 'pane', lit: true }); K.win(T, 64, yb - 100, { kind: 'slit', h: 32 }); K.win(T, 244, yb - 100, { kind: 'slit', h: 32 }); K.footing(T, 12, 296, yb); });

// 26: a bunk-hall end gable: a board gable over a stone ground storey, a timber door, a loft hatch with a hoist, two shuttered windows
export const bunkGable = item('bk_bunk_gable', 'bunk hall end gable with loft hatch', 212, 232, (T, W, H) => { const yb = H, yg = yb - 98, cx = 104;
  ashlar(T, 12, yg, 200, yb, { seed: 141, ref: yb, base: 3.7 }); K.tband(T, 8, 204, yg - 4, 5); gable(T, 12, 200, yg - 5, 72, (T2, a, b, c, d) => planks(T2, a, b, c, d, { seed: 12, ref: d }), { tim: true });
  hatch(T, cx, yg - 62, { shut: true }); beam(T, cx - 4, cx + 22, yg - 90, 5); T.vline(cx + 18, yg - 85, yg - 70, Rg[2]); T.rect(cx + 16, yg - 70, 5, 5, Ir[3]);
  door(T, cx, yb, { kind: 'timber', stoop: { h: 6, d: 12 } }); K.win(T, 48, yb - 80, { kind: 'shut' }); K.win(T, 160, yb - 80, { kind: 'half' }); footing(T, 12, 200, yb); });

// 27: a granary: a stone ground storey with a doorway and two barred lights, a boarded loft over it, a loading hatch and a projecting hoist beam with pulley and hook
export const granary = item('bk_granary', 'granary with loading beam', 268, 232, (T, W, H) => { const yb = H, yg = yb - 92, yt = yg - 4 - 82;
  ashlar(T, 12, yg, 252, yb, { seed: 151, ref: yb, base: 3.6 }); K.tband(T, 8, 256, yg - 4, 5); deal(T, 12, yt, 252, yg - 4, { seed: 13, ref: yg - 4, rail: -1, kick: 0 }); eave(T, 12, 252, yt - 6, 6);
  door(T, 70, yb, { kind: 'timber', stoop: { h: 6, d: 12 } }); K.win(T, 130, yb - 80, { kind: 'bars' }); K.win(T, 190, yb - 80, { kind: 'bars' }); hatch(T, 110, yt + 26, { w: 28, h: 34, shut: true, open: false }); hatch(T, 190, yt + 30, { shut: true });
  beam(T, 100, 140, yt - 24, 6); post(T, 134, yt - 24, yt - 5, 5); T.rect(116, yt - 18, 7, 6, Ir[3]); T.vline(119, yt - 12, yt + 18, Rg[2]); T.vline(120, yt - 12, yt + 18, Rg[1]); T.rect(116, yt + 18, 8, 3, Ir[3]); T.rect(118, yt + 21, 4, 4, Ir[4]); sack(T, 214, yb, 24, 24); footing(T, 12, 252, yb); });

// 28: a farrier's lean-to against a stable wall: an open timber bay under a flat eave (no forge, no anvil), a hoof-trimming stand and a bucket, a door in the stable wall behind
export const farrier = item('bk_farrier_leanto', "farrier's lean-to against a stable wall", 324, 170, (T, W, H) => { const yb = H, yt = yb - 132;
  deal(T, 150, yt, 312, yb, { seed: 15, ref: yb, rail: 32, kick: 10 }); eave(T, 150, 312, yt - 6, 6); door(T, 230, yb, { kind: 'timber', w: 42 }); hatch(T, 288, yt + 24, { shut: true });
  const x0 = 12, x1 = 156, by = yb - 106; T.rect(x0, by + 12, x1 - x0, yb - by - 12, PANE); planks(T, x0 + 8, by + 12, x1 - 4, yb - 4, { seed: 16, ref: yb - 4 }); K.shade(T, x0, by + 12, x1, yb, 2); T.rect(x0, yb - 4, x1 - x0, 4, Dp[1]);
  beam(T, x0 - 4, x1 + 2, by, 12); eave(T, x0 - 2, x1 - 2, by - 8, 7); for (const px of [x0 - 4, 70, 124]) post(T, px, by + 12, yb, 8);
  post(T, 96, yb - 26, yb, 7); T.rect(92, yb - 30, 16, 5, Dl[3]); T.rect(100, yb - 28, 20, 3, Dl[1]); T.rect(98, yb - 20, 24, 3, Dl[0]); T.rect(34, yb - 14, 12, 14, (x, y) => y === yb - 14 ? Ir[4] : (y - (yb - 14)) % 5 === 3 ? Ir[4] : x === 34 ? Ir[1] : Ir[2]); K.barrel(T, 132, yb, 24, 18); });

// 29: the drill-yard arcade: a stone range with three segmental open bays (66, 64 and 68 wide) between piers, impost courses, the recess behind in shadow
export const arcade = item('bk_drill_arcade', 'drill-yard arcade, three open arched bays', 348, 150, (T, W, H) => { const yb = H, yt = yb - 104;
  ashlar(T, 10, yt, 338, yb, { seed: 161, ref: yb, base: 3.8 }); coping(T, 6, 342, yt - 6, 6);
  for (const [cx, w] of [[74, 66], [166, 64], [260, 68]]) { const rise = 12, R = (w * w / 4 + rise * rise) / (2 * rise), spring = yb - 82, cyc = spring - rise + R, x0 = cx - w / 2;
    for (let x = x0; x < x0 + w; x++) { const dx = x + 0.5 - cx, top = Math.round(cyc - Math.sqrt(R * R - dx * dx)); for (let y = top; y < yb; y++) { const q = y - top < 4 ? 2 : (y - top < 7 ? 1 : 0); T.px(x, y, 0); } }
    const B = new K.Cv(T.w, T.h); ashlar(B, x0, yt, x0 + w, yb, { seed: 171 + cx, ref: yb, base: 2.8, ox: x0 + 5 });
    for (let x = x0; x < x0 + w; x++) { const dx = x + 0.5 - cx, top = Math.round(cyc - Math.sqrt(R * R - dx * dx)); for (let y = top; y < yb; y++) { let c = B.get(x, y); T.px(x, y, y - top < 3 ? Dp[1] : c); } }
    for (let x = x0 - 1; x <= x0 + w; x++) { const dx = x + 0.5 - cx, top = Math.round(cyc - Math.sqrt(Math.max(0, R * R - dx * dx))) - 1; if (Math.abs(dx) <= w / 2 + 0.6) { T.px(x, top, St[5]); T.px(x, top - 1, St[4]); } }
    for (const ix of [x0 - 4, x0 + w]) T.rect(ix, spring - 4, 4, 5, (x, y) => y === spring - 4 ? St[5] : St[2]); for (let y = spring; y < yb; y++) { T.px(x0 - 1, y, St[2]); T.px(x0 + w, y, St[5]); } }
  K.footing(T, 10, 338, yb); });

// 30: a long buttressed rubble wall: stepped ashlar buttresses at uneven spacing, a plain stone doorway (arched) with a stoop, drain spouts under the coping, a lantern bracket
export const buttressWall = item('bk_wall_buttress', 'buttressed wall with a small gate', 376, 168, (T, W, H) => { const yb = H, yt = yb - 118;
  rubble(T, 10, yt, 366, yb, { seed: 181, ref: yb }); coping(T, 6, 370, yt - 6, 6);
  for (const [bx, w] of [[44, 26], [128, 28], [286, 24], [336, 24]]) for (const [ww, y0, y1] of [[w, yb - 44, yb], [w - 8, yb - 84, yb - 44], [w - 14, yt + 2, yb - 84]]) { const xa = bx + (w - ww) / 2; ashlar(T, xa, y0, xa + ww, y1, { seed: 183, ref: yb, base: 4 }); T.rect(xa - 1, y0, ww + 2, 3, (x, y) => y === y0 ? St[5] : St[3]); }
  door(T, 208, yb, { kind: 'arch', stoop: { h: 6, d: 12 } }); for (const sx of [96, 248]) { T.rect(sx, yt + 2, 7, 9, (x, y) => y === yt + 2 ? St[5] : St[3]); T.rect(sx + 2, yt + 9, 3, 2, Dp[0]); }
  T.rect(160, yb - 108, 9, 3, Ir[3]); T.vline(167, yb - 106, yb - 110, Ir[3]); lantern(T, 164, yb - 92, false); K.footing(T, 10, 366, yb); });

export const ITEMS = [hospital, chapel, stairTower, punishYard, gatehouse, bunkGable, granary, farrier, arcade, buttressWall];

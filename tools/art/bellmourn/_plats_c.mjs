// Bellmourn ledges, part C (stone and wall-top, the cathedral's bells):
//  flowerbox_ledge | lintel_ledge | string_course | wallwalk_floor | merlon_top | gatehouse_beam | buttress_weathering | bell_corbel_cornice | belfry_floor | bell_frame_beam
import { mk, slab, fillR, rc, idx, hash, planks, post, blocks, nail, strap, WD, BK, IR, HA, ST, DP, EA, GR, LF, GL, BZ, VG, OLW } from './_plats_kit.mjs';
const OL = OLW;
const ln = (img, x0, y0, x1, y1, f, th = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); for (let k = 0; k < th; k++) img.px(x + k, y, f(i / n, k)); } };
// a bell hung by its crown at (cx, y0): w14 x h22, bronze with a lit east side, a thick lip, a green bloom at the shoulder
function bell(img, cx, y0) {
  for (let j = 0; j < 22; j++) { const hw = j < 3 ? 2 : j < 7 ? 3 + (j - 3) * 0.5 : j < 16 ? 5 + (j - 7) * 0.12 : 6 + (j - 16) * 0.2, w = Math.round(hw);
    for (let i = -w; i < w; i++) { const f = (i + w) / (2 * w); let t = 3.2 + (f > 0.7 ? 1.6 : f > 0.45 ? 0.6 : f < 0.15 ? -1.4 : -0.4) + (j >= 20 ? -0.6 : 0) + (j === 19 ? 0.8 : 0); if (j >= 4 && j <= 7 && f < 0.5 && hash(i, j, 3) < 0.5) { img.px(cx + i, y0 + j, idx(VG, 1 + (f < 0.25 ? 0 : 1))); continue; } img.px(cx + i, y0 + j, idx(BZ, t)); } }
  for (let i = -6; i < 6; i++) img.px(cx + i, y0 + 21, idx(BZ, i > 2 ? 2.4 : 1.2)); // the lip's shadow
}
export function partC() {
  const K = [];
  // 21. a window flower box: painted green boards on iron straps, the soil's dark rim along the top, ivy and trailing leaves spilling down its face
  K.push(mk('flowerbox_ledge', 'Flower box with trailing ivy', 22, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [3.6, 3, 2.4], WD); planks(img, 0, W, 3, 13, 2.6, { seed: 5, R: GR, t: -0.2 }); for (let x = 0; x < W; x += 8) for (let y = 3; y < 13; y++) img.px(x, y, GR[1]);
    fillR(img, 0, W, 13, [1.4, 0.6], GR);
    T((x0, role, t) => { strap(img, x0 + 12, 1, 14, 2); if (role === 'w' || role === 's') { rc(img, 0, 3, 2, 8, (i, j) => IR[i ? 4 : 2]); }
      const r = hash(t, 3, 6); for (const [dx, len] of [[2, 3 + Math.round(r * 4)], [6, 5 + Math.round(hash(t, 4, 6) * 3)], [10, 2 + Math.round(hash(t, 5, 6) * 4)]]) { for (let j = 0; j < len; j++) { img.px(x0 + dx, 13 + j, idx(LF, 2.6 - (j > len - 2 ? 0.8 : 0))); img.px(x0 + dx + 1, 13 + j, idx(GR, 3 + (j % 3 === 0 ? 0.8 : 0))); } for (let k = 0; k < 2; k++) { img.px(x0 + dx - 1 + k * 3, 14 + (j0(len)), idx(GR, 3.8)); } } });
    fillR(img, 0, W, 21, [], GR);
  }));
  // 22. a door lintel of one stone: a chamfered face, a shadow groove, the dark of the doorway under it
  K.push(mk('lintel_ledge', 'Stone door lintel over a dark doorway', 18, OL, (img, n, W, T) => {
    slab(img, n, [5.4, 4.8, 4.2, 3.6, 3.8, 3.4, 3, 2.6], ST, (x, y) => (x % 16 === 15 && y > 0 && y < 6 ? -1.6 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 8, ST[1]); img.px(x, 9, ST[2]); }
    for (let y = 10; y < 18; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(DP, 1.2 - (y - 10) * 0.12));
    T((x0, role, t) => { if (t % 2 === 0) for (let y = 2; y < 7; y++) img.px(x0 + 8, y, idx(ST, 3)); });
    T((x0, role) => { if (role === 'w' || role === 's') rc(img, 0, 10, 2, 8, (i) => idx(ST, 3 + i)); if (role === 'e' || role === 's') rc(img, W - 2, 10, 2, 8, (i) => idx(ST, 3.6 - i * 0.6)); });
  }));
  // 23. a string course: an ogee moulding profile in bands under a flat top, a cavetto shadow, dentils beneath
  K.push(mk('string_course', 'Stone string course with dentils', 16, OL, (img, n, W, T) => {
    slab(img, n, [5.6, 5, 5.8, 4.4, 3.4, 2.4, 3.6, 2.8], ST, (x, y) => (x % 16 === 15 && y > 0 && y < 6 ? -1.4 : 0));
    for (let y = 8; y < 14; y++) for (let x = 0; x < W; x++) { const tooth = x % 8 < 5; img.px(x, y, tooth ? idx(ST, 4 + (x % 8 === 4 ? 0.8 : 0) - (y === 13 ? 1 : 0) + (y === 8 ? 0.6 : 0)) : idx(ST, 1.2)); }
    fillR(img, 0, W, 14, [2.4, 1.4], ST);
  }));
  // 24. the town wall-walk: flags on top, two courses of ashlar in 10 px steps, and a table of stepped corbels under them with the dark between
  K.push(mk('wallwalk_floor', 'Wall-walk flags over ashlar and a corbel table', 34, OL, (img, n, W, T) => {
    slab(img, n, [5.2, 4.4, 4], ST, (x, y) => (x % 16 === 15 && y > 0 ? -2 : 0)); for (let x = 0; x < W; x++) img.px(x, 3, ST[1]);
    blocks(img, W, 4, 24, 10, 3.6, { bw: 16, seed: 21 });
    for (let y = 24; y < 34; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(DP, 1.4 - (y - 24) * 0.1));
    T((x0) => { for (const cx of [x0 + 1, x0 + 9]) for (const [dy, w] of [[24, 6], [28, 5], [31, 3]]) rc(img, cx, dy, w, dy === 31 ? 3 : 4, (i, j) => idx(ST, 3.4 + (j === 0 ? 1 : j > 2 ? -1 : 0) + (i === w - 1 ? 0.7 : i === 0 ? -0.6 : 0))); });
  }));
  // 25. the top of a merlon: a coping slab with a drip under its lip, ashlar below, an arrow loop with splayed jambs, lichen on the sunny coping
  K.push(mk('merlon_top', 'Merlon with coping and an arrow loop', 30, OL, (img, n, W, T) => {
    slab(img, n, [5.6, 5, 4.2, 3, 2], ST, (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -1.6 : 0));
    blocks(img, W, 5, 30, 8, 3.6, { bw: 16, seed: 33 });
    T((x0, role, t) => { if (role === 'c' || role === 's' || role === 'm') { rc(img, x0 + 6, 9, 4, 14, (i, j) => idx(ST, 1.6 + (i === 3 ? 1.6 : i === 0 ? -1 : 0))); rc(img, x0 + 7, 10, 2, 12, DP[0]); img.px(x0 + 7, 14, DP[1]); }
      if (t % 3 === 2) for (let i = 0; i < 5; i++) img.px(x0 + 3 + i, 1 + (i % 2), idx(GR, 2.6)); });
  }));
  // 26. the beam over a gateway: a great oak lintel studded with iron, chamfered, bolted down with straps, resting on stone, the passage dark beneath
  K.push(mk('gatehouse_beam', 'Studded gate beam over a stone head', 28, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.2, 4, 3.4, 3, 3, 3, 3, 2.8, 2.6, 2.6, 2.2, 1.8, 1.4, 1], WD);
    for (let j = 1; j < 13; j++) for (let x = 0; x < W; x++) if (hash((x / 8) | 0, j, 15) < 0.14) img.px(x, j, idx(WD, 2.2));
    T((x0) => { for (const sx of [3, 11]) for (const sy of [3, 7]) { img.px(x0 + sx, sy, IR[5]); img.px(x0 + sx + 1, sy, IR[3]); img.px(x0 + sx, sy + 1, IR[1]); } strap(img, x0 + 7, 0, 13, 2); });
    blocks(img, W, 14, 20, 6, 3.4, { bw: 16, seed: 41 }); for (let y = 20; y < 28; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(DP, 1.2 - (y - 20) * 0.1));
  }));
  // 27. a buttress set-off: a flat stone top, the weathering as a sloped face drawn in five bands, a drip groove, then the buttress face in ashlar
  K.push(mk('buttress_weathering', 'Buttress set-off with sloped weathering', 24, OL, (img, n, W, T) => {
    slab(img, n, [5.8, 5], ST, (x, y) => (x % 16 === 15 && y > 0 ? -1.6 : 0));
    fillR(img, 0, W, 2, [4.6, 4.2, 3.8, 3.4, 3], ST); fillR(img, 0, W, 7, [2, 1], ST); // the slope: lit at the top, falling to shadow; the drip below it
    blocks(img, W, 9, 24, 7, 3.2, { bw: 16, seed: 27 });
    for (let x = 0; x < W; x++) { const k = Math.floor(x / 16); if (hash(k, 3, 3) < 0.5) for (let j = 0; j < 4; j++) img.px(x, 23 - j, idx(GR, 2.2 - (j > 2 ? 1 : 0))); }
  }));
  // 28. the west front's cornice: a sandstone coping over a corbel table of bell-shaped corbels, a tiny bell for each bay
  K.push(mk('bell_corbel_cornice', 'Cornice on bell-shaped corbels', 24, OL, (img, n, W, T) => {
    slab(img, n, [6, 5.4, 4.6, 5, 4.2, 3], HA, (x, y) => (x % 16 === 15 && y > 0 && y < 5 ? -1.4 : 0));
    for (let y = 6; y < 24; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(HA, 1.6 - (y - 6) * 0.04));
    T((x0) => { for (let j = 0; j < 16; j++) { const hw = j < 3 ? 2 : j < 9 ? 3 : Math.min(3 + Math.round((j - 8) * 0.55), j > 14 ? 6 : 7); for (let i = -hw; i < hw; i++) { const f = (i + hw) / (2 * hw); img.px(x0 + 8 + i, 6 + j, idx(HA, 4.2 + (f > 0.7 ? 1.2 : f < 0.2 ? -1.2 : 0) + (j > 13 ? -0.8 : 0))); } } for (let i = -5; i < 5; i++) img.px(x0 + 8 + i, 21, idx(HA, i > 2 ? 3.4 : 2.2)); });
  }));
  // 29. a belfry floor: thick oak boards, a joist under every tile, a ring-hatch in the middle of a long run and rope-worn grooves; the great beam below with iron bolt heads
  K.push(mk('belfry_floor', 'Belfry floor of thick boards on a great joist', 26, OL, (img, n, W, T) => {
    slab(img, n, [3.6, 3.2, 3, 2.6, 2.2], WD, (x, y) => (x % 16 === 15 && y > 0 ? -1.4 : 0));
    fillR(img, 0, W, 5, [1], WD); planks(img, 0, W, 6, 20, 2.4, { seed: 51 });
    for (let x = 0; x < W; x++) { img.px(x, 6, idx(WD, 3.4)); img.px(x, 19, idx(WD, 1.2)); }
    T((x0) => { for (const bx of [3, 12]) { img.px(x0 + bx, 11, IR[4]); img.px(x0 + bx + 1, 11, IR[2]); img.px(x0 + bx, 12, IR[1]); } });
    fillR(img, 0, W, 20, [2.6, 2.2, 2.2, 2, 1.6, 1.2], WD);
    T((x0, role) => { if (role === 'c' || role === 's') { rc(img, x0 + 5, 7, 6, 6, (i, j) => idx(WD, i === 0 || j === 0 ? 1 : i === 5 ? 3.4 : 2)); for (let a = 0; a < 16; a++) { const t = (a / 16) * 6.2832; img.px(x0 + 8 + Math.round(Math.cos(t) * 2), 10 + Math.round(Math.sin(t) * 2), IR[a < 6 ? 5 : 3]); } } });
  }));
  // 30. the bell-frame headstock: an oak beam banded with iron over the bearings, the great bell hanging under it by its crown from an iron yoke
  K.push(mk('bell_frame_beam', 'Bell-frame headstock with a hung bell', 40, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4, 3.8, 3.2, 3, 3, 3, 2.6, 2.4, 1.8, 1], WD);
    for (let j = 1; j < 8; j++) for (let x = 0; x < W; x++) if (hash((x / 6) | 0, j, 19) < 0.14) img.px(x, j, idx(WD, 2));
    T((x0, role) => { strap(img, x0 + 2, 0, 10, 3); strap(img, x0 + 11, 0, 10, 3);
      if (role === 'c' || role === 's') { rc(img, x0 + 5, 10, 6, 3, (i, j) => idx(IR, j === 0 ? 4 : 2.4)); rc(img, x0 + 7, 10, 2, 4, IR[1]); bell(img, x0 + 8, 14); } });
  }));
  return K;
}
const j0 = (len) => Math.min(len - 1, 2);

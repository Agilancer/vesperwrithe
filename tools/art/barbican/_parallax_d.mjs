// Barbican parallax, part D: twelve silhouettes (alpha): dark cut-outs with a cold rim on right and top edges, foot at the bottom edge, wrapping left-right.
import { Tx, W, Sil, silTx, St, Dp, Ir, Wd, Bk, Fl, Gd, Cp, Sk, Cl, Mo, at, hash, fb, tn, bayer } from './_parallax_kit.mjs';
const sk = (o = {}) => ({ base: Dp[0], base2: Dp[2], rim: St[3], rimTop: St[4], ...o });
// a wall band with a crenellated top
const wallBand = (S, H, top, mw = 22, cw = 12, mh = 14, off = 0) => { S.rect(0, top, W, H); S.merlons(0, W, top, mw, cw, mh, off); };

// 1: drawbridge chain gear against the sky: two gate pillars with a lintel beam, sheaves, two chains slanting down to a lowered deck
export const sDrawbridge = () => silTx(224, (S, T, H) => { const px0 = 196, px1 = 300;
  for (const x of [px0, px1]) { S.rect(x, H - 176, x + 26, H); S.rect(x - 3, H - 180, x + 29, H - 170); S.rect(x - 4, H - 40, x + 30, H); } S.rect(px0 - 10, H - 196, px1 + 36, H - 178); for (let x = px0 - 10; x < px1 + 36; x += 20) S.rect(x, H - 206, x + 12, H - 196);
  for (const [cx, cy] of [[px0 + 13, H - 160], [px1 + 13, H - 160]]) { S.ell(cx, cy, 11, 11); S.rect(cx - 2, cy - 16, cx + 3, cy - 10); }
  for (const x0 of [px0 + 24, px1 + 24]) S.seg(x0, H - 150, x0 + 120, H - 26, 3);
  S.rect(px1 + 30, H - 30, px1 + 160, H - 22); S.rect(px1 + 150, H - 34, px1 + 160, H); for (let k = 0; k < 3; k++) S.rect(px0 - 62 + k * 18, H - 34, px0 - 62 + k * 18 + 10, H - 26);
  S.rect(0, H - 8, W, H); return (T) => { for (const cx of [px0 + 13, px1 + 13]) for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) if (Math.abs(i) + Math.abs(j) < 4) T.px(cx + i, H - 160 + j, at(Ir, 2.2)); }; });

// 2: a hoarding gallery on a wall: timber mass with firing slots cut out, a roof of shingles on raked brackets, a stone wall under
export const sHoarding = () => silTx(208, (S, T, H) => { S.rect(0, H - 96, W, H); for (let x = 8; x < W; x += 36) S.poly([[x, H - 96], [x + 6, H - 96], [x + 6, H - 94], [x + 22, H - 78], [x + 16, H - 78]], 1);
  S.rect(0, H - 150, W, H - 96, 2); for (let x = 0; x < W; x += 36) { S.rect(x + 14, H - 134, x + 28, H - 124, 0); S.rect(x + 32, H - 150, x + 34, H - 96, 1); } S.rect(0, H - 100, W, H - 96, 1);
  for (let x = 0; x < W; x++) { const e = x % 64; S.rect(x, H - 172 + Math.round(Math.abs(e - 32) * 0.12), x + 1, H - 150); } S.rect(0, H - 154, W, H - 150, 1); S.rect(0, H - 166, W, H - 164, 1); }, sk({ base2: Bk[1] }));

// 3: a star field over a battlement: a merlon line low in the strip, the stars a scatter of 2 px chips (a few crosses) in the open sky
export const sStarBattle = () => silTx(192, (S, T, H) => { wallBand(S, H, H - 40, 22, 12, 14, 4); return (T) => { for (let i = 0; i < 64; i++) { const x = Math.floor(hash(i, 1, 21) * W), y = 4 + Math.floor(hash(i, 2, 21) * (H - 70)); if (S.get(x, y) || S.get(x, y + 2) ) continue; const c = hash(i, 3, 21) > 0.6 ? Mo[0] : Sk[6]; T.px(x, y, c); T.px(x + 1, y, c); T.px(x, y + 1, c); T.px(x + 1, y + 1, c); if (hash(i, 4, 21) > 0.82) { T.px(x - 1, y, Sk[5]); T.px(x + 2, y + 1, Sk[5]); T.px(x, y - 1, Sk[5]); T.px(x + 1, y + 2, Sk[5]); } } }; });

// 4: ravens on merlons: a battlement line with seven ravens, five perched (body, head, beak, tail) and two with wings up
export const sRavens = () => silTx(176, (S, T, H) => { wallBand(S, H, H - 34, 22, 12, 15, 3);
  const raven = (x, y, flip = 1, fly = 0) => { if (!fly) { S.ell(x, y - 5, 6, 3.4); S.ell(x + 5 * flip, y - 9, 3, 2.6); S.poly([[x + 7 * flip, y - 9], [x + 11 * flip, y - 8], [x + 7 * flip, y - 7]]); S.poly([[x - 4 * flip, y - 4], [x - 13 * flip, y + 0], [x - 11 * flip, y + 1], [x - 2 * flip, y - 2]]); S.rect(x - 1, y - 2, x + 1, y); S.rect(x + 2, y - 2, x + 4, y); }
    else { S.ell(x, y, 5, 2.4); S.ell(x + 5 * flip, y - 1, 2.4, 2); S.poly([[x - 1, y - 1], [x - 12, y - 11], [x - 6, y - 1]]); S.poly([[x + 1, y - 1], [x + 12, y - 9], [x + 6, y]]); S.poly([[x - 4 * flip, y + 1], [x - 11 * flip, y + 4], [x - 3 * flip, y + 3]]); } };
  [[27, 1], [75, -1], [150, 1], [199, 1], [320, -1], [392, 1]].forEach(([x, f], i) => raven(x + 8, H - 34 - 15 + 1, f)); raven(250, H - 100, 1, 1); raven(440, H - 120, -1, 1); raven(112, H - 84, -1, 1); });

// 5: the crenellated ridge of the outer wall seen from within: the wall-walk steps up and down the land in three levels, a gutter band, merlons on each level
export const sCrenelRidge = () => silTx(176, (S, T, H) => { const lv = (x) => { const m = x % W; return m < 130 ? 64 : m < 150 ? 64 + Math.floor((m - 130) / 5) * 4 : m < 260 ? 84 : m < 290 ? 84 - Math.floor((m - 260) / 6) * 4 : m < 380 ? 64 : m < 400 ? 64 + Math.floor((m - 380) / 5) * 4 : m < 480 ? 80 : 80 - Math.floor((m - 480) / 4) * 4; };
  for (let x = 0; x < W; x++) S.rect(x, H - lv(x) - 20, x + 1, H); for (let x = 0; x < W; x++) { const y = H - lv(x) - 20; S.set(x, y + 6, 2); S.set(x, y + 7, 2); S.set(x, y + 8, 2); }
  for (const [a, b, l] of [[0, 130, 64], [150, 260, 84], [290, 380, 64], [400, 480, 80]]) S.merlons(a + 4, b, H - l - 20, 20, 12, 14, 0); }, sk({ base2: Dp[1] }));

// 6: a timber lifting frame: an A-frame of two legs with cross-braces, a jib sloping out left, a pulley block, rope and a hook with a hanging crate, a windlass drum low
export const sCrane = () => silTx(240, (S, T, H) => { const bx = 300; S.seg(bx - 40, H - 4, bx - 6, H - 196, 6); S.seg(bx + 40, H - 4, bx + 6, H - 196, 6); for (const y of [H - 50, H - 100, H - 150]) { const w = 40 - (H - y) / 196 * 34; S.rect(bx - w, y - 3, bx + w, y + 3); } S.seg(bx - 40, H - 30, bx + 6, H - 120, 4); S.seg(bx + 40, H - 30, bx - 6, H - 120, 4);
  S.seg(bx, H - 196, bx - 140, H - 118, 7); S.seg(bx - 10, H - 150, bx - 90, H - 118, 4); S.ell(bx - 138, H - 112, 8, 8); S.seg(bx - 138, H - 104, bx - 138, H - 62, 2); S.rect(bx - 142, H - 62, bx - 134, H - 56); S.rect(bx - 156, H - 56, bx - 120, H - 24); S.rect(bx - 158, H - 36, bx - 118, H - 33, 2);
  S.ell(bx + 70, H - 26, 22, 22); S.rect(bx + 62, H - 48, bx + 78, H - 4, 2); S.seg(bx + 8, H - 176, bx + 70, H - 40, 2); S.rect(0, H - 6, W, H); }, sk({ base2: Dp[2] }));

// 7: a row of beacon braziers: six iron cresset baskets on poles of differing height 70 to 130, a dull flame each (the flame is the only warm thing)
export const sBeaconRow = () => silTx(192, (S, T, H) => { S.rect(0, H - 8, W, H); const hs = [96, 124, 88, 132, 104, 114];
  hs.forEach((h, i) => { const x = 30 + i * 84; S.rect(x - 2, H - h, x + 3, H - 8); S.rect(x - 12, H - 8 - 14, x + 13, H - 8); S.rect(x - 4, H - 8 - 40, x + 5, H - 8 - 26); S.poly([[x - 14, H - h - 20], [x + 15, H - h - 20], [x + 8, H - h], [x - 7, H - h]]); for (let k = -12; k <= 12; k += 6) S.rect(x + k, H - h - 22, x + k + 2, H - h - 20, 1); });
  return (T) => hs.forEach((h, i) => { const x = 30 + i * 84; for (let j = 0; j < 4; j++) { const hw = j < 2 ? 3 : 2; for (let k = -hw; k <= hw; k++) T.px(x + k, H - h - 22 - j, at(Fl, j < 2 ? 0.5 : 1.3)); } T.px(x, H - h - 26, at(Fl, 2)); T.px(x + 1, H - h - 26, at(Fl, 2)); }); }, sk());

// 8: a banner row hanging on a long wall: banners of differing width (18 to 32), length (50 to 92) and cut (swallow tail, point, square), red and slate blue, a gap or two, some paired
export const sBannerRow = () => silTx(224, (S, T, H) => { S.rect(0, H - 70, W, H); S.merlons(0, W, H - 70, 22, 12, 14, 3); let x = 6, i = 0;
  while (x < W - 30) { const r = (n) => hash(i, n, 33), w = 18 + Math.floor(r(1) * 15), len = 50 + Math.floor(r(2) * 43), cut = Math.floor(r(3) * 3), col = r(4) < 0.35 ? 3 : 2, top = H - 140 - Math.floor(r(5) * 10), pair = r(6) > 0.8;
    const one = (bx) => { const bot = H - 90 - Math.floor(r(8) * 6), top = bot - len, mx = bx + (w >> 1); S.rect(mx - 1, top - 10, mx + 2, H - 70); S.rect(bx - 3, top - 6, bx + w + 3, top - 3, 1); S.rect(bx - 3, top - 8, bx - 1, top - 3, 1); S.rect(bx + w + 1, top - 8, bx + w + 3, top - 3, 1);
      const pts = cut === 0 ? [[bx, top - 3], [bx + w, top - 3], [bx + w, bot], [bx + w / 2, bot - 12], [bx, bot]] : cut === 1 ? [[bx, top - 3], [bx + w, top - 3], [bx + w, bot - 8], [bx + w / 2, bot + 2], [bx, bot - 8]] : [[bx, top - 3], [bx + w, top - 3], [bx + w, bot], [bx, bot]]; S.poly(pts, col); };
    one(x); if (pair) { one(x + w + 5); x += w + 5; } x += w + 22 + Math.floor(r(7) * 40); i++; }
  S.rect(0, H - 70, W, H - 66, 1); }, sk({ base2: Cp[1], base3: Sk[2] }));

// 9: the murder-hole corbel line: a wall with a corbelled parapet (corbels 10 wide at 24, the recessed gaps a step lighter), the parapet band and merlons
export const sCorbelLine = () => silTx(176, (S, T, H) => { const yc = H - 100; S.rect(0, yc + 10, W, H); S.rect(0, yc - 3, W, yc + 10, 2); for (let x = 0; x < W; x += 24) { S.rect(x + 3, yc, x + 13, yc + 3, 1); S.rect(x + 4, yc + 3, x + 12, yc + 6, 1); S.rect(x + 5, yc + 6, x + 11, yc + 10, 1); S.rect(x + 14, yc + 1, x + 24, yc + 6, 2); }
  S.rect(0, yc - 16, W, yc - 3); S.merlons(0, W, yc - 16, 22, 12, 14, 5); for (let x = 12; x < W; x += 48) S.rect(x, yc + 14, x + 6, yc + 40, 2); }, sk({ base2: Dp[1] }));

// 10: a low storm cloud over tower tops: five tower heads (slab with merlons, a cone) with a heavy cloud mass cut across their shoulders
export const sStormTowers = () => silTx(224, (S, T, H) => { S.rect(0, H - 40, W, H);
  [[26, 150], [136, 188], [240, 164], [338, 196], [440, 156]].forEach(([x, h], i) => { S.rect(x, H - h, x + 40, H); S.rect(x - 3, H - h - 3, x + 43, H - h + 3); S.merlons(x - 3, x + 43, H - h - 3, 12, 8, 10, 0); if (i % 2) S.poly([[x + 4, H - h - 13], [x + 20, H - h - 52], [x + 36, H - h - 13]]); });
  for (let x = 0; x < W; x++) { const top = 70 + Math.round(fb(x, 15) * 40), bot = top + 36 + Math.round(fb(x, 17) * 30); for (let y = top; y < bot; y++) S.set(x, y, 2); } }, sk({ base2: Cl[0], rim: Cl[3], rimTop: Cl[4] }));

// 11: the watch-tower beacon on its stack: a tall stone stack 38 wide to 210 with a corbelled platform, a rail, an iron cresset and a ladder up its side
export const sWatchBeacon = () => silTx(256, (S, T, H) => { const cx = 330; S.poly([[cx - 26, H], [cx - 19, H - 90], [cx - 18, H - 204], [cx + 18, H - 204], [cx + 19, H - 90], [cx + 26, H]]); S.rect(cx - 30, H - 214, cx + 30, H - 204); for (let k = -26; k <= 24; k += 10) S.rect(cx + k, H - 224, cx + k + 6, H - 214); S.rect(cx - 2, H - 236, cx + 3, H - 224);
  S.poly([[cx - 18, H - 252], [cx + 18, H - 252], [cx + 10, H - 232], [cx - 10, H - 232]]); for (let y = H - 200; y < H - 6; y += 12) S.rect(cx + 20, y, cx + 29, y + 3, 1); S.rect(0, H - 6, W, H);
  return (T) => { for (let j = 0; j < 5; j++) { const hw = j < 2 ? 5 : 3; for (let k = -hw; k <= hw; k++) T.px(cx + k, H - 252 - j, at(Fl, j < 2 ? 0.5 : 1.3)); } T.px(cx, H - 258, at(Fl, 2)); T.px(cx + 1, H - 258, at(Fl, 2)); }; }, sk());

// 12: iron-banded gate doors in a far wall: a wall band with two double-leaf gates 80 wide x 104 tall (round head), leaves a step lighter with three iron straps cut darker
export const sGateDoors = () => silTx(208, (S, T, H) => { S.rect(0, H - 150, W, H); S.merlons(0, W, H - 150, 22, 12, 14, 5);
  for (const cx of [128, 384]) { const hw = 40, ht = 104, sp = H - ht + hw; for (let y = H - ht; y < H; y++) for (let x = cx - hw; x < cx + hw; x++) { const dy = sp - y; if (dy > 0 && Math.hypot(x + 0.5 - cx, dy) > hw) continue; S.set(x, y, 2); }
    S.rect(cx - 1, H - ht + 20, cx + 1, H, 1); for (const y of [H - 86, H - 52, H - 22]) S.rect(cx - hw, y, cx + hw, y + 5, 1); for (let a = 0; a <= 16; a++) { const th = Math.PI * a / 16; S.set(Math.round(cx + Math.cos(th) * (hw + 1)), Math.round(sp - Math.sin(th) * (hw + 1)), 1); } S.rect(cx - hw - 6, H - ht + 24, cx - hw, H, 1); S.rect(cx + hw, H - ht + 24, cx + hw + 6, H, 1); } }, sk({ base2: Dp[2] }));

export const D = [
  { k: 'sil_drawbridge_gear', title: 'Drawbridge chain gear against the sky (silhouette)', paint: sDrawbridge },
  { k: 'sil_hoarding_gallery', title: 'Timber hoarding gallery on a wall (silhouette)', paint: sHoarding },
  { k: 'sil_star_battlement', title: 'Star field over a battlement (silhouette)', paint: sStarBattle },
  { k: 'sil_ravens_merlons', title: 'Ravens on merlons (silhouette)', paint: sRavens },
  { k: 'sil_crenel_ridge', title: 'The outer wall seen from within, its walk stepping with the ridge (silhouette)', paint: sCrenelRidge },
  { k: 'sil_crane_frame', title: 'Timber lifting-frame crane (silhouette)', paint: sCrane },
  { k: 'sil_beacon_braziers', title: 'A row of beacon braziers (silhouette)', paint: sBeaconRow },
  { k: 'sil_banner_row', title: 'Hanging banner row on a long wall (silhouette)', paint: sBannerRow },
  { k: 'sil_corbel_line', title: 'Murder-hole corbel line under a wall-walk (silhouette)', paint: sCorbelLine },
  { k: 'sil_storm_towers', title: 'Low storm cloud over tower tops (silhouette)', paint: sStormTowers },
  { k: 'sil_watch_beacon', title: 'Watch-tower beacon on its stack (silhouette)', paint: sWatchBeacon },
  { k: 'sil_gate_doors', title: 'Iron-banded gate doors in a far wall (silhouette)', paint: sGateDoors },
];

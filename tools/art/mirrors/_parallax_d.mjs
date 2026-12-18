// Gallery of Mirrors parallax, part D: four silhouettes (roster in _parallax_a.mjs). Silhouettes step in value by depth (FAR mean about 15, MIDDLE about 23, NEAR
// about 30): each is painted with its real construction, then flattened onto its depth's four values (a hollow, the body, a lit face, the lit rim one step up), and
// a continuous 1 px rim runs along every upper and right edge against the air. No moon disc anywhere (the room hangs its own); its ghosts only, in old glass.
import * as P from './_parallax_kit.mjs';
import { HERO } from '../palette.mjs';
import { Sil, castleSil, castleParts } from '../approach/_parallax_kit.mjs';   // read-only: Velscour is ONE design, the Approach's
const TR = HERO.trouser;
const { K, W, sil, flatten, at, hash, hx, pn, pmod, lit, SV, LQ, MG, ST, NI, Dp, Sk, St, Ms, Hi, Ir, frame, mirror, inside, grow, sd, PROF, lathe, profile, bridge, chandelier, balustrade, glazing, moonGhost, bellRows } = P;
export const RF = [Dp[0], Dp[1], Sk[3], Sk[4]];      // FAR    10 17 26 37
export const RM = [Dp[0], St[1], St[2], St[3]];      // MIDDLE 10 24 38 57
export const RN = [Dp[0], Dp[2], Dp[3], Dp[4]];      // NEAR   10 27 39 55

// 15: VELSCOUR beyond the void: the Approach's own castle (`castleSil`, one design for the whole game) on its crag, painted into a mask and laid in as stone; the
// back rank a step paler (farther); a long low ward wall round the rest of the crag
const castle = sil(176, (T, H) => { const yb = 146, cx = 300, s = 0.5, S = new Sil(H);
  for (let x = 0; x < W; x++) { const top = Math.round(yb - 4 - 18 * Math.max(0, 1 - Math.abs(pmod(x - cx + 256, W) - 256) / 170) - pn(x, 0, 32, 1, 3) * 6 - (Math.floor(pmod(x, W) / 37) % 2) * 2); for (let y = top; y < H; y++) T.px(x, y, St[1]); }
  for (let x = 0; x < W; x++) { const rel = pmod(x - cx + 256, W) - 256; if (Math.abs(rel) < 90) continue; const top = yb - 22 + Math.round(Math.abs(rel) * 0.02); for (let y = top; y < yb; y++) T.px(x, y, St[1]); if (pmod(x, 9) < 5) for (let y = top - 3; y < top; y++) T.px(x, y, St[1]); }
  for (const tx of [60, 470]) { for (let y = yb - 46; y < yb; y++) for (let k = 0; k < 14; k++) T.px(tx + k, y, St[1]); T.poly([[tx - 1, yb - 46], [tx + 7, yb - 60], [tx + 15, yb - 46]], St[1]); }
  castleSil(S, cx, yb - 8, s, { v: 1, vb: 2 });
  for (const p of castleParts(s)) if (p.bel) { const bx = cx + p.x, x0 = Math.round(bx - p.w / 2), yt = Math.round(yb - 8 - p.h), bw = Math.round(p.w * 0.5); S.rect(x0 - 2, yb - 8 - p.bel[0] - p.bel[1] - bw - 2, x0 + p.w + 2, yt - p.ch - 6 * s - 1, 0);
    const by = Math.round(yb - 8 - p.bel[0] * s), bh = Math.round(p.bel[1] * s), bl = Math.round(bh * 0.55); S.rect(bx - bw / 2, by - bh, bx + bw / 2, by, 0); S.ell(bx, by - bh, bw / 2, bw / 2, 0); S.rect(bx - bw / 2, by - bh + 1, bx + bw / 2, by - bh + 1 + Math.round(2 * s), 1);
    S.poly([[bx - bl * 0.45, by - bh + 3 * s + bl], [bx - bl * 0.25, by - bh + 3 * s], [bx + bl * 0.25, by - bh + 3 * s], [bx + bl * 0.45, by - bh + 3 * s + bl]], 1); }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = S.get(x, y); if (v) T.px(x, y, v === 2 ? Sk[4] : St[1]); }
  flatten(T, [Dp[0], TR[0], Sk[3], Sk[4]], [20, 31, 60]);   // FAR: night-violet stone
}, {});

// 16: the gallery seen from the bridge: its long front, a rusticated ground storey with low arches, tall round-headed windows between pilasters above, a cornice and a
// balustrade with urns at uneven places, a pedimented pavilion off centre and a lower one; the moon caught three times in one window's old panes (dim, broken: ghosts)
const galleryFront = sil(224, (T, H) => { const yC = 64, yS = 168;
  for (let y = yC; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(ST, y < yS ? 3 : 2 + ((y - yS) % 9 === 0 ? -1 : 0) + (pmod(x + Math.floor((y - yS) / 9) * 13, 26) === 0 ? -1 : 0)));
  // the pavilions rise over the range
  for (const [px0, pw0, ph0] of [[168, 92, 34], [414, 56, 16]]) { for (let y = yC - ph0; y < yC; y++) for (let x = px0; x < px0 + pw0; x++) T.px(x, y, at(ST, 3)); if (ph0 > 20) T.poly([[px0 - 4, yC - ph0], [px0 + pw0 / 2, yC - ph0 - 22], [px0 + pw0 + 4, yC - ph0]], at(ST, 3)); }
  // the cornice and the balustrade (balusters at 8, a pedestal every so often, urns on three of them)
  for (let x = 0; x < W; x++) for (let j = 0; j < 5; j++) T.px(x, yC - j + 4, at(ST, 4)); balustrade(T, 0, W, yC, 14, { R: ST, b: 3, pitch: 8, gap: (x) => (x >= 168 && x < 260) || (x >= 414 && x < 470) });
  for (const [ux, kind] of [[52, 0], [132, 1], [330, 0], [506, 2]]) { for (let y = yC - 20; y < yC - 14; y++) for (let k = -4; k <= 4; k++) T.px(ux + k, y, at(ST, 3)); if (kind === 2) continue; lathe(T, ux, yC - 34, kind ? profile([[3, 1, 2], [2, 3, 3], [6, 4, 5, 2], [3, 3, 2], [1, 3, 3]]) : profile([[2, 1, 1], [8, 3, 5, 2], [3, 4, 2.5], [1, 3, 3]]), { R: ST, b: 3 }); }
  // the windows: tall, round-headed, in plain stone surrounds; their panes old dark glass; one with the moon's ghosts
  const wins = [[18, 30], [74, 30], [114, 30], [182, 26], [226, 26], [292, 30], [350, 30], [424, 34], [486, 22]];
  wins.forEach(([wx, ww], i) => { const sh = { x: wx, y: yC + 18, w: ww, h: 76, head: 'round' }; T.clip(inside(sh), () => T.rect(sh.x, sh.y, sh.w, sh.h, (x, y) => at(NI, 2 + ((x - y * 0.7 + i * 5) % 23 < 3 ? 1 : 0))));
    glazing(T, sh, { px: Math.round(ww / 3), py: 12, bar: Dp[0], barLit: Dp[1] }); frame(T, sh, { prof: PROF.stone, R: ST, b: 2, seed: i });
    if (i === 5) { const ins = inside(sh); for (const [mx, my, mr] of [[sh.x + 9, sh.y + 22, 3.6], [sh.x + 20, sh.y + 31, 3.2], [sh.x + 12, sh.y + 45, 3]]) moonGhost(T, mx, my, mr, (x, y) => ins(x, y) && T.get(x, y) !== Dp[0] && T.get(x, y) !== Dp[1]); } });
  // the ground storey: low segmental arches (a passage under the gallery), plain piers
  for (const [ax, aw] of [[30, 34], [140, 40], [262, 34], [372, 46], [470, 30]]) { const sh = { x: ax, y: yS + 12, w: aw, h: H - yS - 12, head: 'seg', rise: 8 }; T.clip(inside(sh), () => T.rect(sh.x, sh.y, sh.w, sh.h, Dp[0])); }
  flatten(T, [Dp[0], P.Cd[1], P.Cd[2], P.Cd[3]], [20, 40, 60]);   // MIDDLE: blue-black
}, {});

// 17: the crumbling bridge (one design with mib_bridge_arch and par_bridge_void): piers at uneven spacing, segmental arches, the parapet's balusters, one span fallen
// with its ring's voussoirs left hanging and the deck's end broken in section
const brokenSpan = sil(208, (T, H) => { bridge(T, [[20, 22], [150, 26], [262, 22], [390, 24], [532, 22]], 82, 126, 30, H, { R: ST, b: 3, broken: [[300, 352]], hang: [[296, 312]], lost: [[200, 216]], parapet: 16, seed: 9 }); flatten(T, [Dp[0], P.Mb[0], P.Mb[1], P.Mb[2]], [42, 80, 110]); }, {});   // MIDDLE: marble-grey

// 18: crystal chandeliers in a far vault: three at different heights, sizes and states (one with an arm broken and hanging, one lowered on its rope), over the
// far gallery's balustrade
const chandeliers = sil(224, (T, H) => { const yb = H;
  for (let x = 0; x < W; x++) for (let y = yb - 8; y < yb; y++) T.px(x, y, at(LQ, y === yb - 8 ? 4 : 2)); balustrade(T, 0, W, yb - 8, 20, { R: LQ, b: 3, pitch: 8 }); for (let x = 0; x < W; x++) for (let j = 0; j < 3; j++) T.px(x, yb - 28 - j, at(LQ, 3));
  const hang = (cx, len, s0, o = {}) => { for (let y = 0; y < len; y++) for (let k = 0; k < 2; k++) T.px(cx + k - 1, y, (y % 6 < 4) ? Dp[3] : Dp[2]); return P.chandelierSil(T, cx, len, s0, Dp[3], Dp[2], o); };
  hang(84, 34, 1.5); hang(268, 76, 1.15, { broken: [-1, 30], bag: 14 }); hang(420, 14, 1.8, { bag: 22 });
  // the broken arm of the middle one hangs by its festoon
  T.seg(254, 156, 246, 172, 2, Dp[3]); T.rect(244, 172, 4, 3, Dp[3]);
  flatten(T, [Dp[0], TR[1], TR[2], TR[3]], [26, 60, 90]);   // NEAR: blue-violet
}, {});

export const ITEMS = [
  { k: 'par_sil_castle', title: "Silhouette: Velscour's towers beyond the void", paint: castle },
  { k: 'par_sil_gallery_front', title: 'Silhouette: the gallery front, the moon caught in its old panes', paint: galleryFront },
  { k: 'par_sil_broken_span', title: 'Silhouette: the crumbling bridge, one span fallen', paint: brokenSpan },
  { k: 'par_sil_chandeliers', title: 'Silhouette: crystal chandeliers hung in a far vault', paint: chandeliers },
];

// The Menagerie's parallax, part A. ROSTER of the group (22 strips of 512, far to near; OPAQUE ones are back walls and far layers, SIL ones stand on alpha sky):
//   par_far_beasthall     256 opaque  the farthest: the great beast hall, three arches of different spans (one open on the far wall's clerestory and cages, one
//                                     closed by a giant grille, one walled up with a doorway), fogged deep
//   par_ring_tiers        256 opaque  inside the big-top: the canvas overhead in dull red and ochre panels, the tiers of benches with two ways through them, the
//                                     ring fence, the padded kerb and the sand in section, the king pole
//   par_band_gallery      240 opaque  the artistes' entrance: its curtains tied back under the band gallery (balustrade, a drum, stands), a box on posts, props
//   par_cage_row          240 opaque  the beast cages along the beast-house wall: five alcoves each its own (arched, lintelled, torn open, the lion's, the hatch)
//   par_bear_pits         240 opaque  across a bear pit: the boulder-and-clay wall with its claws, two den mouths, the bear pole, a pool, the coping and rail
//   (part B) par_aviary_hall 256, par_fresco_hall 224, par_kennel_runs 192, par_wagon_shed 224, par_hayloft 240
//   (part C) par_tack_room 208, par_keepers_gallery 256, par_elephant_house 256, par_serpent_house 224
//   (part D) par_sil_castle 224 far, par_sil_aviary_domes 224 far, par_sil_giraffe_house 240 far, par_sil_bigtop 256 mid
//   (part E) par_sil_cage_towers 240 mid, par_sil_emblem_banner 240 mid, par_sil_trapeze 256 near, par_sil_gantry_cranes 208 near
import { room, floorBand, nightSky, dimPane, K, W, Cv, at, hash, hx, pn, pmod, lit, grit, boulders, dressed, jointBox, quoins, arch, impost, archHole, rectHole, opening, bars,
  straw, beam, post, member, rope, chain, chainS, ringIron, cageAlcove, clawSet, lantern, box, cylV, cylH, scrollPanel, Dp, Hl, Ir, Wd, St, Rb, Dt, Lt, Gl, Wt, Cp, Sk, Lf, Vg,
  Bz, Gd, Gb, Cd, GR, FS, SW, SA, CR, CO, CY } from './_parallax_kit.mjs';

// ---- 1: THE FAR BEAST HALL ---------------------------------------------------------------------------------------------------------------------------------------
const farBeasthall = room(256, (ctx, H) => { const yF = H - 8;
  // the far wall (deepest): its clerestory (four round-headed lights of different sizes, the night in them), the cages at its foot, a doorway
  ctx.layer(0.6, (B) => { grit(B, 0, 0, W, yF, { period: W, ref: yF, seed: 101, b: 2.5, bmin: 20, bmax: 46 });
    for (const [cx, w, h, y] of [[46, 20, 54, 30], [150, 16, 44, 40], [268, 26, 62, 26], [396, 18, 50, 36]]) { const hw = w / 2, ys = y + hw; B.clip(archHole(cx, ys, hw, y + h), () => nightSky(B, cx - hw, y, cx + hw, y + h, { top: 1.6, bot: 3.2 }));
      arch(B, cx, ys, hw, hw + 6, { b: 2.6, vw: 7, seed: cx }); dressed(B, cx - hw - 3, y + h, w + 6, 3, { b: 3 }); if (w >= 20) B.vline(cx, y + 2, y + h - 1, at(Ir, 2)); }
    cageAlcove(B, 64, yF, 46, 74, { seed: 31, straw: 6 }); cageAlcove(B, 212, yF, 58, 84, { head: 'flat', seed: 32, bent: { 2: 3 } }); cageAlcove(B, 330, yF, 40, 66, { seed: 33, nobars: true, hatch: false, board: false });
    { const cx = 452, ins = archHole(cx, yF - 64 + 16, 16, yF); opening(B, ins, cx - 16, yF - 64, cx + 16, yF, {}); arch(B, cx, yF - 48, 16, 23, { b: 2.7, vw: 8 }); } });
  // the great arcade: three arches of different spans on piers (one pier across the wrap)
  const bays = [[18, 186, 122], [212, 338, 136], [370, 494, 128]].map(([x0, x1, ys]) => ({ x0, x1, ys, cx: (x0 + x1) / 2, hw: (x1 - x0) / 2 })), holes = bays.map((b) => archHole(b.cx, b.ys, b.hw, yF)), inAny = (x, y) => holes.some((h) => h(pmod(x, W), y));
  ctx.layer(0.32, (B) => { B.clip((x, y) => !inAny(x, y), () => grit(B, 0, 0, W, yF, { period: W, ref: yF, seed: 102, b: 2.8, bmin: 22, bmax: 44, damp: 14 }));
    for (let x = 0; x < W; x++) { B.px(x, 22, at(FS, 3.4)); B.px(x, 23, at(FS, 2.6)); B.px(x, 24, at(FS, 2)); B.px(x, 25, Dp[0]); }
    for (const [i, b] of bays.entries()) { opening(B, holes[i], b.x0, b.ys - b.hw, b.x1, yF, { fill: (x, y, e) => (e === 'soffit' ? Dp[0] : e === 'reveal' ? at(GR, 1.6) : 0) }); arch(B, b.cx, b.ys, b.hw, b.hw + 14, { b: 2.9, vw: 13, key: 4, seed: 40 + i }); impost(B, b.x0 - 12, b.ys, 12); impost(B, b.x1, b.ys, 12); }
    { const b = bays[1], head = (x) => b.ys - Math.sqrt(Math.max(0, b.hw * b.hw - (x - b.cx) ** 2)) + 1; dressed(B, b.x0, yF - 6, b.x1 - b.x0, 6, { b: 2.6 }); bars(B, b.x0 + 2, b.x1 - 2, head, yF - 6, { bw: 4, pitch: 12, straps: [0.3, 0.62], seed: 7, bent: { 4: 5, 7: 'gone' } }); }
    { const b = bays[2]; B.clip((x, y) => holes[2](x, y) && y >= yF - 82, () => grit(B, b.x0, yF - 82, b.x1, yF, { ref: yF, seed: 103, b: 2.4, bmin: 14, bmax: 30 })); dressed(B, b.x0, yF - 85, b.x1 - b.x0, 4, { b: 3 });
      const dh = archHole(b.cx + 10, yF - 64 + 15, 15, yF); opening(B, dh, b.cx - 5, yF - 64, b.cx + 25, yF, {}); arch(B, b.cx + 10, yF - 49, 15, 21, { b: 2.8, vw: 8, seed: 5 }); }
    { const b = bays[0], yi = (x) => Math.round(b.ys - Math.sqrt(Math.max(0, b.hw * b.hw - (x - b.cx) ** 2))); chain(B, b.cx - 24, yi(b.cx - 24), 152, { b: 2 }); B.px(b.cx - 24, 153, at(Ir, 3)); B.px(b.cx - 23, 154, at(Ir, 3)); B.px(b.cx - 24, 155, at(Ir, 2)); chain(B, b.cx + 31, yi(b.cx + 31), 98, { b: 2 }); } });
  ctx.layer(0.2, (B) => floorBand(B, yF, H, { kind: 'flags', seed: 7 })); });

// ---- 2: THE RING TIERS under the big-top ---------------------------------------------------------------------------------------------------------------------------
const ringTiers = room(256, (ctx, H) => { const yS = H - 6, yK = yS - 10, yT = 112, rh = 17, rows = 6, yR = yT + rows * rh;
  // the canvas overhead: sixteen panels, red and ochre, each bellying between laced seams (lit on its right, the belly a step down), darkening up into the crown
  ctx.layer(0.45, (B) => { for (let y = 0; y < 150; y++) for (let x = 0; x < W; x++) { const p = Math.floor(x / 32), u = (x % 32) / 32, R = p % 2 ? CO : CR, sag = Math.sin(u * Math.PI) * (6 + 3 * Math.sin(p * 1.7)), yy = y - sag;
      let t = (p % 2 ? 1.8 : 2.2) + (u > 0.8 ? 0.9 : u < 0.16 ? -0.9 : 0) + (yy < 36 ? -1 : yy < 70 ? -0.4 : 0) + (pmod(Math.round(yy), 44) < 2 ? -1 : 0); B.px(x, y, at(R, t)); }
    for (let x = 0; x < W; x += 32) for (let y = 0; y < 150; y++) { B.px(x, y, at(Wd, 1)); if (y % 3 === 0) B.px(x + (y % 6 ? 1 : -1), y, at(Wd, 2.6)); }
    for (const [px, w] of [[118, 6], [404, 8]]) { cylV(B, px, 0, 150, w, Wd, 2); for (const by of [30 + px % 20, 96]) B.rect(px - 1, by, w + 2, 2, at(Ir, 2)); }
    // two hanging lamps, cold: a hoop of lamp cups on three chains, a lantern on a long rope (both high)
    { const cx = 200, cy = 66; for (const dx of [-14, 0, 14]) chainS(B, cx, 0, cx + dx, cy, 0, { b: 2 }); for (let i = -16; i <= 16; i++) { B.px(cx + i, cy, at(Ir, 3)); B.px(cx + i, cy + 1, at(Ir, 1)); } for (const dx of [-15, -6, 5, 13]) { B.rect(cx + dx, cy - 3, 3, 3, at(Bz, 2)); B.px(cx + dx + 2, cy - 3, at(Bz, 3)); } }
    rope(B, 352, 0, 352, 78, 0, { b: 2 }); lantern(B, 352, 78, {}); });
  // the tiers: six rows of benches (seat plank on a boarded riser), two ways through them (one dark, one half-curtained), a stair aisle, the ring fence
  ctx.layer(0.2, (B) => { for (let y = yT - 16; y < yR; y++) for (let x = 0; x < W; x++) B.px(x, y, Dp[0]);
    for (let x = 0; x < W; x++) { B.px(x, yT - 13, at(Wd, 2.6)); B.px(x, yT - 12, at(Wd, 1.6)); } for (const px of [14, 92, 206, 268, 380, 470]) post(B, px, yT - 16, yT, 4, { b: 1.8 });
    // each row: a seat plank (lit nosing, its face, a dark shadow under it) over a riser of long boards in shade, a split board or a missing one here and there
    for (let k = 0; k < rows; k++) { const y0 = yT + k * rh; let x = 0, i = 0; while (x < W) { const w = 38 + Math.floor(hx(i, k, 5) * 56), ww = Math.min(w, W - x), gone = hx(i, k, 8) > 0.9;
        for (let y = y0 + 5; y < y0 + rh; y++) for (let xx = x; xx < x + ww; xx++) { const d = y - y0 - 5; B.px(xx, y, gone ? (d < 3 ? Dp[0] : at(Wd, 0.6)) : xx === x ? Dp[0] : d < 2 ? at(Wd, 0.5) : at(Wd, 1.1 + (k > 3 ? 0.2 : 0) + (d === rh - 6 ? -0.5 : 0))); } x += w; i++; }
      for (let x2 = 0; x2 < W; x2++) { const brk = hx(x2 >> 3, k, 9) > 0.975; for (let j = 0; j < 4; j++) B.px(x2, y0 + j, brk && j > 0 ? Dp[0] : j === 3 ? Dp[0] : at(Wd, j === 0 ? 3.6 : j === 1 ? 2.8 : 2.2)); } }
    for (const [ax, aw] of [[166, 14], [446, 12]]) for (let k = 0; k < rows; k++) { const y0 = yT + k * rh; for (const [dy, hh] of [[0, 8], [8, rh - 8]]) for (let y = y0 + dy; y < y0 + dy + hh; y++) for (let x = ax; x < ax + aw; x++) B.px(x, y, y === y0 + dy ? at(Wd, 3) : y === y0 + dy + 1 ? at(Wd, 2) : at(Wd, 1.2)); B.vline(ax, y0, y0 + rh - 1, Dp[0]); B.vline(ax + aw, y0, y0 + rh - 1, at(Wd, 2.4)); }
    // the ways through: posts and a lintel, the dark passage; the second hung with a curtain tied back to its post
    for (const [vx, vw] of [[44, 44], [298, 54]]) { const yL = yK - 74; for (let y = yL; y < yK; y++) for (let x = vx; x < vx + vw; x++) B.px(x, y, Dp[0]); for (let y = yK - 8; y < yK; y++) for (let x = vx; x < vx + vw; x++) B.px(x, y, at(SA, 1));
      post(B, vx - 6, yL - 2, yK, 6, { b: 2.4 }); post(B, vx + vw, yL - 2, yK, 6, { b: 2.4 }); beam(B, vx - 8, vx + vw + 8, yL - 8, 8, { b: 2.6 }); }
    { const vx = 298, vw = 54, yL = yK - 74; for (let y = yL; y < yK - 2; y++) { const q = (y - yL) / (yK - yL), tie = 0.45, wq = q < tie ? 0.85 - q * 1.2 : 0.31 + (q - tie) * 0.5, cw = Math.round(vw * wq); for (let x = vx; x < vx + cw; x++) { const f = (x - vx) % 7; B.px(x, y, at(Lf, 1.6 + (f < 2 ? 1 : f > 4 ? -1 : 0) + (q > 0.85 ? -0.6 : 0))); } }
      rope(B, vx + 2, yL + 33, vx + 20, yL + 33, 2, { R: Gd, b: 1.4 }); }
    // the ring fence: posts on a sill, boards with a top rail
    for (let y = yR; y < yK; y++) for (let x = 0; x < W; x++) { if ((x >= 44 && x < 88) || (x >= 298 && x < 352)) continue; B.px(x, y, y === yR ? at(Wd, 3.4) : y === yR + 1 ? at(Wd, 2.4) : at(Wd, 1.6 + (pmod(x * 7 + 3, 41) < 2 ? -1 : 0))); } });
  // the kerb (padded, painted in broad ochre and grey-blue bands), the sand in section, the king pole on its block
  ctx.layer(0.06, (B) => { for (let y = yK; y < yS; y++) for (let x = 0; x < W; x++) { const band = Math.floor((x + 9) / 64) % 2, d = y - yK, t = d === 0 ? 1 : d < 3 ? 0.4 : d > yS - yK - 3 ? -1 : 0; B.px(x, y, band ? at(St, 2.2 + t) : at(CO, 2.2 + t)); }
    floorBand(B, yS, H, { kind: 'sand', seed: 3 });
    const kx = 262; cylV(B, kx, 0, yS - 10, 12, Wd, 2.2); for (const by of [34, 118, 186]) { B.rect(kx - 1, by, 14, 3, at(Ir, 2)); B.hline(kx - 1, kx + 12, by, at(Ir, 3)); }
    box(B, kx - 6, yS - 10, 24, 10, Wd, 2.2); B.hline(kx - 6, kx + 17, yS - 10, at(Wd, 3.6)); member(B, kx + 12, 176, kx + 18, 176, 3, Ir, 2.4, {}); for (let k = 0; k < 4; k++) rope(B, kx + 18, 176, kx + 15 + k, 196 + k * 2, 2, { b: 2.2 }); }); });

// ---- 3: THE BAND GALLERY over the artistes' entrance -------------------------------------------------------------------------------------------------------------
const bandGallery = room(240, (ctx, H) => { const yF = H - 6, yP = 104, px0 = 186, px1 = 326;
  // the canvas: the roof's slanted panels over the eave, the valance hung from the eave rope, the sidewall in ochre widths laced at the seams, its mud skirt
  ctx.layer(0.5, (B) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let c;
      if (y < 52) { const s = pmod(x + Math.round(y * 0.7), 64), u = s / 64; c = s === 0 ? at(Wd, 1) : at(CR, 1.8 + (u > 0.82 ? 0.8 : u < 0.15 ? -0.8 : 0) - (y < 18 ? 0.8 : 0)); }
      else if (y < 56) c = at(Rb, y === 52 ? 2.6 : 1.6);
      else { const s = pmod(x - 20, 96), u = s / 96; c = s === 0 ? at(Wd, 1) : at(Cd, 2 + (u > 0.85 ? 0.7 : u < 0.1 ? -0.6 : 0) - (y > yF - 14 ? 0.8 : 0)); } B.px(x, y, c); }
    for (let x = 0; x < W; x++) { const s = pmod(x, 16), d = Math.round(5 * Math.sin((s / 16) * Math.PI)); for (let y = 56; y < 58 + d; y++) B.px(x, y, at(CO, y === 57 + d ? 1 : 2.4 + (s > 11 ? 0.6 : 0))); }
    for (const sx of [30, 148, 372, 470]) post(B, sx, 52, yF, 5, { b: 1.8 }); });
  // the box (a loge on posts, its front a painted scroll panel, a chair's back over it) at the left; the stanchions of a rope barrier under it
  ctx.layer(0.22, (B) => { const bx = 28, bw = 116, by = 64; for (const px of [bx + 4, bx + bw - 10]) post(B, px, by + 40, yF, 6, { b: 2 }); member(B, bx + 10, by + 70, bx + 30, by + 44, 3, Wd, 2, { grain: true }); member(B, bx + bw - 10, by + 70, bx + bw - 30, by + 44, 3, Wd, 2, { grain: true });
    beam(B, bx - 2, bx + bw + 2, by + 38, 5, { b: 2.4 }); scrollPanel(B, bx, by + 12, bw, 26, { b: 1.6, bs: 1.8 }); for (let x = bx - 2; x < bx + bw + 2; x++) { B.px(x, by + 10, at(Wd, 3.2)); B.px(x, by + 11, at(Wd, 2)); }
    for (let y = by - 14; y < by + 10; y++) for (let x = bx + 30; x < bx + 44; x++) if (y < by - 8 || x < bx + 33 || x > bx + 40) B.px(x, y, at(Wd, 2 + (x > bx + 40 ? 0.8 : 0))); member(B, bx + 80, by + 9, bx + 90, by - 4, 2, Wd, 2, {});
    // the box's two side partitions (curved heads), its pelmet on them
    for (const [sx, s] of [[bx - 2, 1], [bx + bw - 4, -1]]) for (let y = by - 40; y < by + 12; y++) { const q = (y - (by - 40)) / 52, w = q < 0.25 ? Math.round(6 * Math.sqrt(q / 0.25)) : 6; for (let i = 0; i < w; i++) B.px(s > 0 ? sx + i : sx + 5 - i, y, at(Wd, 1.8 + (i === w - 1 && s < 0 ? 1 : i === 0 && s > 0 ? -0.6 : 0))); }
    for (let x = bx - 4; x < bx + bw + 4; x++) { const s = pmod(x - bx, 18), d = Math.round(3 * Math.sin(s / 18 * Math.PI)); for (let y = by - 44; y < by - 36 + d; y++) B.px(x, y, at(Cp, y < by - 42 ? 2.2 : y === by - 37 + d ? 0.6 : 1.4)); }
    for (const [sx, sh] of [[bx + 12, 30], [bx + 62, 28], [bx + 108, 31]]) { cylV(B, sx, yF - sh, yF, 3, Bz, 2); B.ell(sx + 1.5, yF - sh - 2, 2.5, 2.5, at(Bz, 3)); B.rect(sx - 2, yF - 2, 7, 2, at(Bz, 1.6)); }
    rope(B, bx + 13, yF - 28, bx + 63, yF - 26, 6, { R: Cp, b: 1.6 }); rope(B, bx + 64, yF - 26, bx + 109, yF - 29, 4, { R: Cp, b: 1.6 }); });
  // the entrance: posts, a pelmet, the curtains (dull green) tied back, the dark passage; over it the band gallery: balustrade, a drum, two stands, a chair, its canopy
  ctx.layer(0.12, (B) => { for (let y = yP; y < yF; y++) for (let x = px0 + 10; x < px1; x++) B.px(x, y, at(Dp, 1)); for (let y = yF - 30; y < yF; y++) for (let x = px0 + 10; x < px1; x++) if ((x - px0) * 0.3 + (yF - y) < 26) B.px(x, y, at(Dp, 2));
    for (const [cx, side] of [[px0 + 10, 1], [px1, -1]]) for (let y = yP + 14; y < yF; y++) { const q = (y - (yP + 14)) / (yF - yP - 14), tie = 0.42, w = Math.round(q < tie ? 34 - q * 52 : 12 + (q - tie) * 22); for (let i = 0; i < w; i++) { const x = side > 0 ? cx + i : cx - 1 - i, f = (i + Math.round(q * 4)) % 8; B.px(x, y, at(Lf, 1.7 + (f < 2 ? 1.2 : f > 5 ? -1 : 0) + (q > 0.9 ? -0.6 : 0))); }
      if (Math.abs(q - tie) < 0.01) for (let i = -1; i < w + 2; i++) { const x = side > 0 ? cx + i : cx - 1 - i; B.px(x, y, at(Gd, 1.6)); B.px(x, y + 1, at(Gd, 1)); } }
    for (let x = px0 + 6; x < px1 + 4; x++) { const s = pmod(x - px0, 20), d = Math.round(4 * Math.sin(s / 20 * Math.PI)); for (let y = yP + 4; y < yP + 12 + d; y++) B.px(x, y, at(Lf, y === yP + 11 + d ? 1 : 2.4 - (s < 3 ? 1 : 0))); }
    post(B, px0, yP - 4, yF, 10, { b: 2.4 }); post(B, px1, yP - 4, yF, 10, { b: 2.4 }); beam(B, px0 - 10, px1 + 20, yP - 4, 9, { b: 2.6, seed: 4 });
    for (const x of [px0 - 6, px1 + 14]) { B.rect(x, yP + 5, 3, 7, at(Wd, 2.2)); member(B, x + 1, yP + 12, x + (x < px0 ? 10 : -8), yP + 5, 2, Wd, 2, {}); }
    const gx0 = px0 - 8, gx1 = px1 + 18, yB = yP - 4; for (let x = gx0; x < gx1; x++) { B.px(x, yB - 26, at(Wd, 3.4)); B.px(x, yB - 25, at(Wd, 2.4)); B.px(x, yB - 24, at(Wd, 1.4)); B.px(x, yB - 3, at(Wd, 2.6)); B.px(x, yB - 2, at(Wd, 1.6)); }
    for (let x = gx0 + 3; x < gx1 - 3; x += 6) for (let y = yB - 23; y < yB - 3; y++) { const q = (y - (yB - 23)) / 20, w = q < 0.15 || q > 0.85 ? 3 : q > 0.4 && q < 0.6 ? 3 : 2; for (let i = 0; i < w; i++) B.px(x + i - (w > 2 ? 1 : 0), y, at(Wd, 2 + (i === w - 1 ? 1 : 0) - (q > 0.7 ? 0.5 : 0))); }
    { const dx = 214, dy = yB - 44; B.ell(dx, dy + 9, 13, 12, (x, y, u, v) => (Math.hypot(u, v) > 0.86 ? at(Cp, 1.6 + (u - v > 0 ? 0.8 : 0)) : at(Gb, 1.4 + (u - v > 0.3 ? 0.6 : 0)))); for (let a = 0; a < 12; a++) { const th = a / 12 * Math.PI * 2; B.px(Math.round(dx + Math.cos(th) * 11), Math.round(dy + 9 + Math.sin(th) * 10), at(Gd, 2)); } }
    for (const [sx, lean] of [[256, 0], [296, 3]]) { member(B, sx, yB - 26, sx + lean, yB - 58, 1.5, Ir, 2.2, {}); member(B, sx + lean - 8, yB - 62, sx + lean + 8, yB - 56, 2, Ir, 2.4, {}); }
    for (let y = yB - 46; y < yB - 26; y++) { B.px(316, y, at(Wd, 2.4)); if (y > yB - 36) B.px(328, y, at(Wd, 2)); } for (let x = 316; x < 330; x++) B.px(x, yB - 36, at(Wd, 2.6));
    post(B, gx0 + 2, 34, yB - 26, 3, { b: 2 }); post(B, gx1 - 5, 34, yB - 26, 3, { b: 2 }); for (let x = gx0 - 4; x < gx1 + 4; x++) { const s = pmod(x - gx0, 14), d = Math.round(3 * Math.sin(s / 14 * Math.PI)); for (let y = 30; y < 38 + d; y++) B.px(x, y, at(CR, y < 32 ? 2.6 : y === 37 + d ? 1 : 1.8)); } });
  // the props at the right: a striped pedestal tub, a big hoop leaning on the wall, a step ladder, a barrow of sawdust
  ctx.layer(0.16, (B) => { { const tx = 396, th = 26, tw = 28; for (let y = yF - th; y < yF; y++) for (let x = tx; x < tx + tw; x++) { const u = (x - tx) / tw, s = Math.floor((x - tx + (y - yF) * 0.5 + 40) / 7) % 2; B.px(x, y, at(s ? CO : St, 1.6 + (u > 0.7 ? 0.8 : u < 0.2 ? -0.7 : 0))); } B.hline(tx - 1, tx + tw, yF - th, at(Gd, 2)); B.hline(tx - 1, tx + tw, yF - th - 1, at(Gd, 2.6)); }
    for (let a = 0; a < 140; a++) { const th = a / 140 * Math.PI * 2, x = 452 + Math.cos(th) * 26 + Math.sin(th) * 4, y = yF - 30 + Math.sin(th) * 30; B.px(Math.round(x), Math.round(y), at(Wd, 2.6 + (Math.cos(th) - Math.sin(th) > 0.5 ? 0.8 : 0))); B.px(Math.round(x) + 1, Math.round(y), at(Wd, 1.6)); }
    member(B, 486, yF, 494, yF - 70, 3, Wd, 2.2, {}); member(B, 504, yF, 496, yF - 70, 3, Wd, 2, {}); for (let k = 1; k < 7; k++) { const y = yF - k * 10; B.hline(487 + Math.round(k * 0.9), 503 - Math.round(k * 0.6), y, at(Wd, 3)); }
    { const bx = 340; box(B, bx, yF - 16, 30, 10, Wd, 2); straw(B, bx + 1, bx + 29, yF - 16, 6, { R: SW, b: 2, seed: 4 }); B.ell(bx + 6, yF - 5, 5, 5, at(Ir, 2)); member(B, bx + 30, yF - 14, bx + 44, yF - 24, 2, Wd, 2.4, {}); } });
  // the floor: boards in section under a skin of sawdust
  ctx.layer(0.08, (B) => { floorBand(B, yF, H, { kind: 'boards', seed: 2 }); for (let x = 0; x < W; x++) if (hx(x >> 1, 1, 4) > 0.45) B.px(x, yF, at(SA, 1.6)); }); });

// ---- 4: THE CAGE ROW of the beast-house --------------------------------------------------------------------------------------------------------------------------
const cageRow = room(240, (ctx, H) => { const yF = H - 7;
  ctx.layer(0.14, (B) => { grit(B, 0, 0, W, yF, { period: W, ref: yF, seed: 111, b: 2.7, damp: 12, claws: 0.5, clawHi: 60 });
    // the upper wall: a string course, two ventilation lunettes (iron fans), the joists of the roof over
    for (let x = 0; x < W; x++) { B.px(x, 40, at(FS, 3.4)); B.px(x, 41, at(FS, 2.6)); B.px(x, 42, at(FS, 1.6)); B.px(x, 43, Dp[0]); }
    for (const [cx, r] of [[110, 20], [404, 16]]) { const ys = 38; for (let y = ys - r; y < ys; y++) for (let x = cx - r; x < cx + r; x++) { const dx = x + 0.5 - cx, dy = ys - (y + 0.5), d = Math.hypot(dx, dy); if (d > r) continue; const a = Math.atan2(dy, dx), sp = Math.abs(((a / Math.PI) * 7) % 1 - 0.5) < 0.12; B.px(x, y, sp || d > r - 2 || d < 4 ? at(Ir, 2 + (dx > 0 ? 0.6 : 0)) : Dp[0]); } arch(B, cx, ys, r, r + 7, { b: 2.8, vw: 8, seed: cx }); }
    for (let x = 0; x < W; x++) for (let y = 0; y < 12; y++) B.px(x, y, at(Wd, y === 11 ? 1 : 1.4 + ((x >> 4) % 3 === 0 ? -0.4 : 0))); for (let x = 22; x < W; x += 46 + (x % 3) * 4) { box(B, x, 12, 10, 8, Wd, 2); B.hline(x, x + 9, 20, Dp[0]); }
    // five cages, each its own
    cageAlcove(B, 54, yF, 74, 134, { seed: 3, trough: true, straps: [0.5] });
    cageAlcove(B, 154, yF, 58, 108, { head: 'flat', seed: 4, bent: { 2: 3, 4: 'gone' } });
    cageAlcove(B, 262, yF, 90, 152, { seed: 5, straw: 12, ring: 11 });
    cageAlcove(B, 360, yF, 50, 98, { head: 'flat', seed: 6, nobars: true, hatch: false, bone: true });
    cageAlcove(B, 452, yF, 64, 124, { seed: 7, straps: [0.28, 0.6, 0.85] });
    // the torn cage's door wrenched off and lying in front, a lamp bracket (unlit, high), a drain grate in the floor line
    { const dx = 386; for (let k = 0; k < 6; k++) member(B, dx + k * 6, yF - 1, dx + k * 6 + 3, yF - 18, 2, Ir, 1.8, {}); member(B, dx - 2, yF - 8, dx + 34, yF - 12, 2, Ir, 2.4, {}); }
    { const lx = 206; member(B, lx, 76, lx + 12, 76, 2, Ir, 2.4, {}); member(B, lx, 86, lx + 8, 77, 2, Ir, 2, {}); lantern(B, lx + 12, 78, {}); } });
  ctx.layer(0.1, (B) => { floorBand(B, yF, H, { kind: 'flags', seed: 13 }); for (let x = 300; x < 324; x++) { B.px(x, yF, (x - 300) % 3 === 0 ? at(Ir, 2) : Dp[0]); B.px(x, yF + 1, (x - 300) % 3 === 0 ? at(Ir, 1) : Dp[0]); } }); });

// ---- 5: THE BEAR PITS: across a pit -------------------------------------------------------------------------------------------------------------------------------
const bearPits = room(240, (ctx, H) => { const yF = H - 10, yC = 46;
  // above the coping: the feet of the keepers' houses beyond, a dim pane in one of them, the dark sky between
  ctx.layer(0.55, (B) => { nightSky(B, 0, 0, W, yC, { top: 1, bot: 2.4 }); for (const [x0, x1, top] of [[0, 150, 6], [196, 330, 14], [372, 512, 2]]) { grit(B, x0, top, x1, yC, { ref: yC, seed: 120 + x0, b: 2.4 }); for (let x = x0; x < x1; x++) B.px(x, top - 1, at(St, 2)); }
    dimPane(B, 246, 22, 7, 12, {}); dimPane(B, 64, 16, 6, 10, { b: -0.4 }); });
  // the pit wall: boulders in clay scored with claws, the coping slabs and the iron rail over it, two den mouths, the feeding chute
  ctx.layer(0.1, (B) => { boulders(B, 0, yC + 8, W, yF, { period: W, seed: 22, b: 2.7, ch: 15, claws: 0.8, clawLo: 10, clawHi: 120 });
    for (let x = 0; x < W;) { const w = 24 + Math.floor(hx(x, 1, 7) * 20), ww = Math.min(w, W - x); dressed(B, x, yC, ww, 8, { b: 3, seed: x }); B.hline(x, x + ww - 1, yC, at(FS, 4)); B.vline(x, yC, yC + 7, at(FS, 1)); x += w; }
    for (let x = 0; x < W; x++) B.px(x, yC + 8, Dp[0]);
    for (const x of [8, 70, 118, 184, 236, 300, 352, 420, 474]) { member(B, x, yC, x, yC - 32, 3, Ir, 2.2, {}); B.rect(x - 2, yC - 1, 6, 2, at(Ir, 1)); } for (const ry of [yC - 32, yC - 17]) for (let x = 0; x < W; x++) { B.px(x, ry, at(Ir, 3)); B.px(x, ry + 1, at(Ir, 1.6)); }
    // den 1: arched, its iron gate run up into the head on chains; den 2: low, under a great timber lintel, a plank slide half drawn
    { const cx = 120, hw = 30, ys = yF - 86 + hw, ins = archHole(cx, ys, hw, yF); B.clip(ins, () => { B.rect(cx - hw, ys - hw, 2 * hw, yF - ys + hw, Dp[0]); straw(B, cx - hw, cx + hw, yF, 8, { b: 1.4, seed: 3 }); });
      opening(B, ins, cx - hw, ys - hw, cx + hw, yF, { fill: (x, y, e) => (e === 'reveal' ? at(GR, 1.6) : e === 'soffit' ? Dp[0] : 0) }); arch(B, cx, ys, hw, hw + 12, { b: 2.7, vw: 11, seed: 9 });
      bars(B, cx - hw + 3, cx + hw - 3, (x) => ys - Math.sqrt(Math.max(0, hw * hw - (x - cx) ** 2)) + 2, ys + 8, { bw: 3, pitch: 8, straps: [0.6], seed: 4 }); for (const dx of [-18, 18]) chain(B, cx + dx, ys - hw + 4, ys + 6, { b: 2 }); }
    { const cx = 372, hw = 34, yL = yF - 52; B.rect(cx - hw, yL, 2 * hw, yF - yL, Dp[0]); straw(B, cx - hw, cx + hw, yF, 6, { b: 1.4, seed: 5 }); beam(B, cx - hw - 14, cx + hw + 14, yL - 12, 12, { b: 2.2, seed: 6 });
      for (const s of [-1, 1]) dressed(B, s < 0 ? cx - hw - 10 : cx + hw, yL, 10, yF - yL, { b: 2.6 }); for (let y = yL + 2; y < yF; y++) for (let x = cx + 4; x < cx + hw; x++) B.px(x, y, at(Wd, 1.6 + ((x - cx) % 8 === 0 ? -1 : 0) + (y === yL + 12 || y === yF - 12 ? 0.8 : 0))); B.rect(cx + 6, yL + 20, 2, 6, at(Ir, 3)); }
    // the keepers' ladder: hooked over the coping, its foot on the pit floor (two stiles, rungs)
    { const xa = 30, xb = 64, ya = yC - 8, n = Math.round((yF - ya) / 10); for (const d of [0, 11]) member(B, xa + d, ya, xb + d, yF, 3, Wd, 2.2, { grain: true, seed: 3 + d }); for (let k = 1; k < n; k++) { const t = k / n, x = Math.round(xa + (xb - xa) * t), y = Math.round(ya + (yF - ya) * t); B.hline(x + 2, x + 11, y, at(Wd, 2.8)); B.hline(x + 2, x + 11, y + 1, at(Wd, 1.4)); }
      for (const d of [0, 11]) { B.px(xa + d, ya - 1, at(Wd, 1)); B.px(xa + d + 1, ya - 2, at(Wd, 2)); } }
    // the bear pole (the kit's one design): stood in the floor, its limbs cut to stubs, its lopped fork against the sky
    K.bearPole(B, 238, 4, yF);
    { const px = 430, pw = 54; for (let y = yF - 3; y < yF; y++) for (let x = px; x < px + pw; x++) B.px(x, y, y === yF - 3 ? at(Wt, 2) : at(Wt, 1)); } });
  ctx.layer(0.08, (B) => { for (let y = yF; y < H; y++) for (let x = 0; x < W; x++) { const d = y - yF; B.px(x, y, at(CY, d === 0 ? 2.4 : 1.4 - (d > 4 ? 0.6 : 0) + (hx(x >> 1, y, 3) > 0.86 ? -0.6 : 0))); } for (let x = 430; x < 484; x++) for (let y = yF; y < yF + 3; y++) B.px(x, y, at(Wt, y === yF ? 1.6 : 0.6)); straw(B, 140, 220, yF + 1, 4, { b: 1.6, seed: 8 }); }); });

export const ITEMS = [
  { k: 'par_far_beasthall', title: 'the far beast hall: three great arches of different spans, the clerestory and cages beyond', paint: farBeasthall },
  { k: 'par_ring_tiers', title: 'inside the big-top: canvas overhead, the tiers of benches, the ring kerb, the king pole', paint: ringTiers },
  { k: 'par_band_gallery', title: 'the artistes\' entrance under the band gallery, a box, the props', paint: bandGallery },
  { k: 'par_cage_row', title: 'the cage row: five beast cages along the beast-house wall', paint: cageRow },
  { k: 'par_bear_pits', title: 'across a bear pit: the clawed boulder wall, two dens, the bear pole', paint: bearPits },
];

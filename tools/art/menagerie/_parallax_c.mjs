// The Menagerie's parallax, part C (the roster is at the top of `_parallax_a.mjs`): the tack room, the keepers' gallery over the pits, the elephant house, the
// serpent house.
import { room, floorBand, nightSky, dimPane, rubble, K, W, Cv, at, hash, hx, pn, pmod, lit, grit, boulders, dressed, jointBox, quoins, arch, impost, archHole, rectHole, opening,
  bars, straw, net, beam, post, member, rope, chain, chainS, ringIron, clawSet, lantern, box, cylV, cylH, wheel, branch, bell, gnaw, Dp, Hl, Ir, Wd, St, Rb, Dt, Lt, Gl, Wt, Cp,
  Sk, Lf, Vg, Bk, Bz, Gd, Gb, Fc, Lp, Ru, GR, FS, SW, SA, CR, CO, CY, FR } from './_parallax_kit.mjs';

// a SADDLE on its wall rack (side-on, pommel to the right): the seat dipping between a high cantle and the pommel, the skirt and flap hanging, a stirrup on its leather
function saddle(B, x, y, o = {}) { const w = o.w ?? 34, b = o.b ?? 2; member(B, x - 4, y + 6, x + w + 2, y + 6, 4, Wd, 2.2, {}); member(B, x + 4, y + 8, x + 10, y + 22, 3, Wd, 1.8, {});
  for (let i = 0; i < w; i++) { const u = i / (w - 1), top = y - Math.round(6 * Math.pow(Math.abs(u - 0.5) * 2, 2.2) * (u < 0.5 ? 1.3 : 1)); for (let yy = top; yy < y + 4; yy++) B.px(x + i, yy, at(Lt, b + (yy === top ? 1 : yy > y + 1 ? -1 : 0) + (u > 0.75 ? 0.4 : 0))); }
  for (let yy = y + 4; yy < y + 22; yy++) for (let i = 6; i < w - 8; i++) { const q = (yy - y - 4) / 18; if (i < 6 + q * 4) continue; B.px(x + i, yy, at(Lt, b - 0.6 + (i > w - 11 ? 0.8 : 0) + (yy === y + 21 ? -1 : 0))); }
  const sx = x + Math.round(w * 0.55); B.vline(sx, y + 4, y + 30, at(Lt, b)); B.vline(sx + 1, y + 4, y + 30, at(Lt, b - 1)); for (let i = -3; i <= 3; i++) B.px(sx + i, y + 36, at(Ir, 2.6)); B.px(sx - 3, y + 31, at(Ir, 2)); B.px(sx + 3, y + 31, at(Ir, 3)); for (let yy = y + 32; yy < y + 36; yy++) { B.px(sx - 4 + (yy < y + 34 ? 1 : 0), yy, at(Ir, 2)); B.px(sx + 4 - (yy < y + 34 ? 1 : 0), yy, at(Ir, 3)); } }
// a BRIDLE hung on a hook: a headstall loop, its reins falling in a long sag, a bit with its rings
function bridle(B, x, y, o = {}) { B.rect(x - 1, y - 2, 3, 3, at(Wd, 3)); for (let a = 0; a < 30; a++) { const th = a / 30 * Math.PI, px = x + Math.round(Math.cos(th) * 7), py = y + Math.round(Math.sin(th) * 20); B.px(px, py, at(Lt, 2)); } ringIron(B, x - 7, y + 22, 2, {}); ringIron(B, x + 7, y + 22, 2, {}); B.hline(x - 6, x + 6, y + 22, at(Ir, 2.6));
  rope(B, x - 7, y + 24, x + 9, y + 26, o.sag ?? 14, { R: Lt, b: 1.6 }); }

// ---- 11: THE TACK ROOM: a lime-plastered room over a boarded dado; saddles on their racks, bridles and collars, a whip rack, the bench, the stove, a shuttered window
const tackRoom = room(208, (ctx, H) => { const yF = H - 6, yD = yF - 52;
  ctx.layer(0.22, (B) => { for (let y = 0; y < yD; y++) for (let x = 0; x < W; x++) { const f = pn(x, y, 64, 32, 3); B.px(x, y, at(Fc, 1.2 + (f > 0.68 ? -0.6 : 0) + (pn(x, y, 16, 8, 4) > 0.8 ? 0.5 : 0) - (y < 14 ? 0.6 : 0))); }
    for (let y = 0; y < yD; y++) for (let x = 0; x < W; x++) if (pn(x, y, 32, 16, 11) > 0.9 && y > 20) B.px(x, y, (pmod(y, 4) === 0) ? Dp[0] : at(Wd, 1.6 + (pmod(x * 3 + y, 23) === 0 ? -0.6 : 0)));
    for (let x = 0; x < W; x++) { B.px(x, 0, Dp[0]); for (let y = 1; y < 10; y++) B.px(x, y, at(Wd, 1.4 + (y === 9 ? -0.8 : 0))); }
    for (let y = yD; y < yF; y++) for (let x = 0; x < W; x++) { const d = y - yD, bx = pmod(x, 9); B.px(x, y, d < 4 ? at(Wd, d === 0 ? 3.2 : d === 3 ? 1 : 2.2) : bx === 0 ? at(Wd, 0.8) : at(Wd, 1.6 + (bx === 8 ? 0.6 : 0) + (hx(x >> 3, 2, 5) > 0.85 ? -0.4 : 0))); }
    // the window: shuttered, one leaf ajar on the night; the lamp hook (unlit) high over the bench
    { const wx = 214, wy = 36, ww = 36, wh = 48; nightSky(B, wx, wy, wx + ww, wy + wh, { top: 1.4, bot: 2.8 }); B.vline(wx + ww / 2, wy, wy + wh - 1, at(Wd, 2)); B.hline(wx, wx + ww - 1, wy + wh / 2, at(Wd, 2)); for (let y = wy; y < wy + wh; y++) for (let x = wx; x < wx + 18; x++) B.px(x, y, at(Wd, 1.8 + ((y - wy) % 6 === 5 ? -1 : 0) + (x === wx + 17 ? 1 : 0)));
      jointBox(B, wx - 3, wy - 3, ww + 6, wh + 6, at(Wd, 2.6)); box(B, wx - 5, wy + wh, ww + 10, 4, Wd, 2.6); for (let y = wy; y < wy + wh; y++) for (let x = wx + ww + 3; x < wx + ww + 9; x++) B.px(x, y, at(Wd, 1.6 + ((y - wy) % 6 === 5 ? -1 : 0))); }
    // the saddles (two, unlike), the bridles and a collar, a whip rack
    saddle(B, 34, 70, { w: 36, b: 2.2 }); saddle(B, 98, 82, { w: 30, b: 1.8 }); bridle(B, 158, 60, { sag: 18 }); bridle(B, 178, 64, { sag: 10 });
    { const cx = 300, cy = 74; B.ell(cx, cy, 11, 15, (x, y, u, v) => { const r = Math.hypot(u, v); if (r < 0.58) return 0; return at(Lt, 2 + ((u * 0.6 - v * 0.8) > 0.3 ? 1 : r > 0.86 ? -1 : 0)); }); B.rect(cx - 1, cy - 18, 3, 3, at(Wd, 3)); for (let k = -12; k < 12; k++) { const xx = Math.round(10 * Math.sqrt(Math.max(0, 1 - (k / 15) ** 2))); B.px(cx - xx, cy + k, at(Bz, 2)); B.px(cx + xx - 1, cy + k, at(Bz, 3)); } }
    { const rx = 336; beam(B, rx, rx + 30, 44, 4, { b: 2.4 }); for (const [dx, l, s] of [[4, 64, 0.04], [12, 58, -0.06], [22, 70, 0.1]]) { for (let k = 0; k < l; k++) B.px(rx + dx + Math.round(k * s + Math.sin(k / 11) * (k > l * 0.6 ? 1 : 0)), 48 + k, at(k < l * 0.55 ? Wd : Lt, k < l * 0.55 ? 2.6 : 1.6)); } } });
  // the bench (a heavy top on trestle legs, a vice, a tin of dubbin, a knife), the stove (pot-bellied, on its legs; its flue up and into the wall), the corn chest's lid open
  ctx.layer(0.1, (B) => { { const bx = 380, bw = 104, by = yF - 34; beam(B, bx, bx + bw, by, 6, { b: 2.8, seed: 3 }); for (const lx of [bx + 6, bx + bw - 14]) { post(B, lx, by + 6, yF, 6, { b: 2 }); } beam(B, bx + 10, bx + bw - 8, yF - 12, 3, { b: 1.8 }); box(B, bx + bw - 22, by - 8, 12, 8, Ir, 2); B.rect(bx + bw - 30, by - 4, 8, 2, at(Ir, 2.6));
      B.ell(bx + 24, by - 3, 5, 3, at(Bz, 2)); B.hline(bx + 20, bx + 28, by - 5, at(Bz, 3)); member(B, bx + 50, by - 2, bx + 64, by - 3, 2, Ir, 3, {}); member(B, bx + 44, by - 2, bx + 50, by - 2, 2, Wd, 2, {}); }
    { const sx = 268, yb = yF; for (const lx of [sx - 10, sx + 8]) member(B, lx, yb, lx + (lx < sx ? 2 : -2), yb - 10, 3, Ir, 1.8, {}); B.ell(sx, yb - 28, 16, 19, (x, y, u, v) => at(Ir, 2 + (u > 0.45 ? 1 : u < -0.5 ? -1 : 0) + (Math.abs(v - 0.1) < 0.1 ? 0.8 : 0)));
      B.rect(sx - 5, yb - 30, 10, 7, Dp[0]); B.hline(sx - 5, sx + 4, yb - 31, at(Ir, 3)); cylV(B, sx - 3, 26, yb - 46, 6, Ir, 2); B.rect(sx - 10, yb - 50, 20, 4, at(Ir, 2.4)); for (let x = sx - 3; x < sx + 60; x++) for (let k = 0; k < 6; k++) B.px(x, 22 + k, at(Ir, 2 + (k === 0 ? 1 : k === 5 ? -1 : 0)));
      for (let y = 18; y < 32; y++) for (let x = sx + 58; x < sx + 66; x++) B.px(x, y, at(Ir, 1.4)); }
    { const cx = 150, cw = 50, ch = 26; for (let y = yF - ch; y < yF; y++) for (let x = cx; x < cx + cw; x++) B.px(x, y, at(Wd, 1.8 + ((y - (yF - ch)) % 8 === 7 ? -1 : 0) + (x > cx + cw - 3 ? 1 : 0))); B.hline(cx, cx + cw - 1, yF - ch, at(Wd, 2.8)); member(B, cx + 2, yF - ch - 1, cx + 14, yF - ch - 30, 4, Wd, 2.2, { grain: true }); B.rect(cx + 2, yF - ch + 1, cw - 4, 4, Dp[0]); straw(B, cx + 2, cx + cw - 2, yF - ch + 6, 4, { R: SW, b: 2.2, seed: 5 }); }
    floorBand(B, yF, H, { kind: 'boards', seed: 9 }); }); });

// ---- 12: THE KEEPERS' GALLERY over the pits: a timber walkway on posts and wall brackets above the dressed walls of the lion pits, the feeding bell on its bracket ---
const keepersGallery = room(256, (ctx, H) => { const yF = H - 8, yG = 104;
  // the house over: gritstone walls, high square windows (one shuttered), roof trusses into the dark
  ctx.layer(0.48, (B) => { grit(B, 0, 30, W, yG + 8, { period: W, ref: yG + 8, seed: 131, b: 2.6 }); for (let y = 0; y < 30; y++) for (let x = 0; x < W; x++) B.px(x, y, at(Wd, 1 + (pmod(x + y, 41) === 0 ? 0.6 : 0) - (y < 8 ? 0.6 : 0)));
    for (let x = 0; x < W; x++) for (let y = 26; y < 32; y++) B.px(x, y, at(Wd, y === 26 ? 2.6 : 1.8));
    for (const [wx, ww, sh] of [[70, 22, false], [330, 18, true]]) { nightSky(B, wx, 44, wx + ww, 74, { top: 1.6, bot: 3 }); if (sh) for (let y = 44; y < 74; y++) for (let x = wx; x < wx + ww; x++) B.px(x, y, at(Wd, 1.4 + ((x - wx) % 6 === 5 ? -1 : 0))); dressed(B, wx - 3, 74, ww + 6, 3, { b: 3 }); jointBox(B, wx - 2, 42, ww + 4, 33, at(FS, 3)); } });
  // the pit walls below: coursed and dressed, two dens barred (one shut by a plank door), the partition walls between pits coming out as piers, a sluice
  ctx.layer(0.22, (B) => { grit(B, 0, yG + 8, W, yF, { period: W, ref: yF, seed: 132, R: FS, R2: GR, b: 2.4, ch: 12, bmin: 24, bmax: 48, mix: 0.12, damp: 16, claws: 0.6, clawHi: 70 });
    for (const [px, pw] of [[186, 20], [430, 24]]) { grit(B, px, yG + 12, px + pw, yF, { ref: yF, b: 2.8, seed: px, R: FS, R2: FS, ch: 12, bmin: 8, bmax: 14, mix: 0 }); B.vline(px - 1, yG + 12, yF - 1, Dp[0]); B.vline(px + pw, yG + 12, yF - 1, Dp[0]); dressed(B, px - 2, yG + 8, pw + 4, 5, { b: 3.2 }); }
    { const cx = 98, hw = 26, ys = yF - 78 + hw, ins = archHole(cx, ys, hw, yF); B.clip(ins, () => { B.rect(cx - hw, ys - hw, 2 * hw, yF, Dp[0]); straw(B, cx - hw, cx + hw, yF, 7, { b: 1.4, seed: 2 }); }); opening(B, ins, cx - hw, ys - hw, cx + hw, yF, { fill: (x, y, e) => (e === 'reveal' ? at(FS, 1.4) : e === 'soffit' ? Dp[0] : 0) });
      arch(B, cx, ys, hw, hw + 10, { b: 2.8, vw: 10, seed: 3 }); bars(B, cx - hw + 2, cx + hw - 2, (x) => ys - Math.sqrt(Math.max(0, hw * hw - (x - cx) ** 2)) + 1, yF, { seed: 5, straps: [0.45] }); }
    { const cx = 316, hw = 22, yL = yF - 60; B.rect(cx - hw, yL, 2 * hw, yF - yL, Dp[0]); dressed(B, cx - hw - 6, yL - 10, 2 * hw + 12, 10, { b: 3 }); jointBox(B, cx - hw - 6, yL - 10, 2 * hw + 12, 10); for (let y = yL + 2; y < yF; y++) for (let x = cx - hw + 2; x < cx + hw - 2; x++) B.px(x, y, at(Wd, 1.6 + ((x - cx) % 7 === 0 ? -1 : 0) + (y === yL + 14 || y === yF - 14 ? 0.8 : 0))); ringIron(B, cx + hw - 8, yL + 30, 2, {}); }
    { const sx = 470; B.rect(sx, yF - 14, 18, 14, Dp[0]); for (let x = sx; x < sx + 18; x += 3) B.vline(x, yF - 14, yF - 1, at(Ir, 2)); dressed(B, sx - 3, yF - 18, 24, 4, { b: 3 }); for (let y = yF - 2; y < yF; y++) B.hline(sx - 30, sx, y, at(Wt, 1 + (y === yF - 2 ? 0.8 : 0))); } });
  // the gallery: posts up from the pit floor, brackets from the wall, its deck in section with a toe board, the railing, the stair up at the left, the meat rail with
  // its hooks under the deck, and the FEEDING BELL hung from an iron bracket on a post
  ctx.layer(0.08, (B) => { for (const px of [20, 214, 392]) { post(B, px, yG, yF, 9, { b: 2.2, seed: px }); dressed(B, px - 3, yF - 5, 15, 5, { b: 2.6 }); }
    for (const px of [120, 300, 470]) { member(B, px, yG + 34, px + 18, yG + 6, 5, Wd, 2, { grain: true }); B.rect(px - 3, yG + 30, 6, 8, at(FS, 2.6)); }
    for (let x = 0; x < W; x++) { for (let y = yG; y < yG + 4; y++) B.px(x, y, at(Wd, y === yG ? 3.4 : y === yG + 3 ? 1.2 : 2.6)); for (let y = yG + 4; y < yG + 11; y++) B.px(x, y, at(Wd, 1.8 + (y === yG + 4 ? -1 : 0))); B.px(x, yG + 11, Dp[0]); }
    for (const ry of [yG - 30, yG - 16]) for (let x = 0; x < W; x++) { B.px(x, ry, at(Wd, 3)); B.px(x, ry + 1, at(Wd, 2)); B.px(x, ry + 2, at(Wd, 1.2)); } { let x = 4, i = 0; while (x < W) { post(B, x, yG - 32, yG, 4, { b: 2.4 }); x += 30 + Math.floor(hx(i++, 1, 9) * 26); if (W - x < 20) break; } }
    for (let x = 0; x < W; x++) B.px(x, yG + 16, at(Ir, 2.6)); for (const hxp of [60, 76, 150, 262, 274, 350]) { B.vline(hxp, yG + 17, yG + 21, at(Ir, 2)); B.px(hxp + 1, yG + 22, at(Ir, 3)); B.px(hxp + 1, yG + 23, at(Ir, 2)); B.px(hxp, yG + 24, at(Ir, 1)); }
    { const sx0 = 24, sx1 = 140; member(B, sx0, yF, sx1, yG + 6, 5, Wd, 2, { grain: true }); for (let k = 1; k < 12; k++) { const t = k / 12, x = Math.round(sx0 + (sx1 - sx0) * t), y = Math.round(yF - (yF - yG - 6) * t); B.hline(x - 6, x + 6, y - 3, at(Wd, 3)); B.hline(x - 6, x + 6, y - 2, at(Wd, 1.8)); } member(B, sx0 + 2, yF - 30, sx1 + 2, yG - 24, 2, Wd, 2.6, {}); }
    { const bx = 392; member(B, bx + 9, yG - 70, bx + 40, yG - 70, 3, Ir, 2.4, {}); member(B, bx + 9, yG - 50, bx + 30, yG - 69, 2, Ir, 2, {}); post(B, bx, yG - 76, yG, 9, { b: 2.2 }); B.rect(bx + 34, yG - 68, 3, 4, at(Ir, 2)); bell(B, bx + 35, yG - 64, 18, { b: 3, patina: true }); rope(B, bx + 38, yG - 48, bx + 44, yG - 18, 1, { b: 2 }); }
    floorBand(B, yF, H, { kind: 'straw', seed: 31 }); }); });

// ---- 13: THE ELEPHANT HOUSE: walls three storeys high, two lancets unlike, the great inner arch to the next stall (the kit's elephant arch), a stall barrier of baulks,
// a stone trough, the tether post and its chain, a broom on a long pole; flags with a drain channel
const elephantHouse = room(256, (ctx, H) => { const yF = H - 8;
  ctx.layer(0.2, (B) => { grit(B, 0, 0, W, yF, { period: W, ref: yF, seed: 141, b: 2.7, bmin: 24, bmax: 46, damp: 20, rebuilt: 0.12 });
    for (let x = 0; x < W; x++) { B.px(x, 30, at(FS, 3.2)); B.px(x, 31, at(FS, 2.2)); B.px(x, 32, Dp[0]); } for (let x = 0; x < W; x++) for (let y = 0; y < 8; y++) B.px(x, y, at(Wd, 1.2 - (y === 7 ? 0.6 : 0)));
    for (const [cx, hw, top, h] of [[332, 10, 40, 110], [452, 7, 56, 84]]) { const ys = top + hw, ins = archHole(cx, ys, hw, top + h); B.clip(ins, () => nightSky(B, cx - hw, top, cx + hw, top + h, { top: 1.6, bot: 3 })); arch(B, cx, ys, hw, hw + 6, { b: 2.8, vw: 7, seed: cx }); dressed(B, cx - hw - 3, top + h, 2 * hw + 6, 4, { b: 3 }); if (hw >= 10) bars(B, cx - hw + 1, cx + hw - 1, (x) => ys - Math.sqrt(Math.max(0, hw * hw - (x - cx) ** 2)) + 1, top + h, { bw: 2, pitch: 6, straps: [0.5], seed: 2 }); }
    K.elephantArch(B, 150, yF, { hw: 56, oh: 196, ring: 17, seed: 4, pier: 24 });
    // the hay hoist door high in the wall at the right, its beam and pulley
    { const dx = 384, dw = 26, dy = 36; for (let y = dy; y < dy + 34; y++) for (let x = dx; x < dx + dw; x++) B.px(x, y, at(Wd, 1.6 + ((x - dx) % 6 === 5 ? -1 : 0))); jointBox(B, dx - 3, dy - 3, dw + 6, 38, at(FS, 3)); } });
  // the stall barrier (three great baulks between two posts, the top one split), the trough, the tether post and chain, the broom
  ctx.layer(0.08, (B) => { const bx0 = 262, bx1 = 424; for (const px of [bx0, bx1 - 14]) { post(B, px, yF - 92, yF, 14, { b: 2.3, seed: px }); B.rect(px - 1, yF - 96, 16, 4, at(Ir, 2)); }
    for (const [y, h] of [[yF - 86, 12], [yF - 60, 12], [yF - 34, 12]]) beam(B, bx0 + 14, bx1 - 14, y, h, { b: 2.1 + (y > yF - 40 ? -0.2 : 0), seed: y }); for (let x = bx0 + 40; x < bx0 + 96; x++) B.px(x, yF - 80 + Math.round((x - bx0 - 40) / 14), Dp[0]);
    for (let x = bx0 + 14; x < bx1 - 14; x += 2) if (hash(x, 1, 3) > 0.4) B.px(x, yF - 75, at(Wd, 3));
    { const tx = 20, tw = 70; dressed(B, tx, yF - 22, tw, 22, { b: 2.4, seed: 2 }); jointBox(B, tx, yF - 22, tw, 22); B.hline(tx + 3, tx + tw - 4, yF - 21, Dp[0]); B.hline(tx + 3, tx + tw - 4, yF - 20, at(Wt, 1)); B.hline(tx, tx + tw - 1, yF - 22, at(FS, 3.6)); }
    { const px = 470; for (let y = yF - 34; y < yF; y++) { const w = y < yF - 30 ? 8 : 10; for (let i = 0; i < w; i++) B.px(px - w / 2 + i, y, at(FS, 2.4 + (i > w * 0.65 ? 1 : i < w * 0.25 ? -1 : 0) + (y === yF - 34 ? 1 : 0))); } ringIron(B, px, yF - 24, 3, {}); chainS(B, px - 3, yF - 22, px - 60, yF - 1, 6, { b: 2 }); chainS(B, px - 60, yF - 1, px - 92, yF - 2, 0, { b: 1.8 }); }
    member(B, 104, yF, 122, yF - 120, 2, Wd, 2.6, {}); for (let k = 0; k < 9; k++) member(B, 98 + k * 1.6, yF - 2, 102 + k * 1.6, yF - 14, 1, Rb, 2.4, {});
    for (let y = yF; y < H; y++) for (let x = 0; x < W; x++) { const d = y - yF; B.px(x, y, d < 4 ? at(FS, d === 0 ? 3.4 : d === 3 ? 1.4 : 2.4) : at(CY, 1)); } { let x = 0, i = 0; while (x < W) { B.vline(x, yF, yF + 3, at(FS, 1)); x += 30 + Math.floor(hx(i++, 4, 3) * 26); } }
    for (let x = 0; x < W; x++) if (pmod(x - 220, 512) < 40) { B.px(x, yF, Dp[0]); B.px(x, yF + 1, at(Wt, 1)); } }); });

// ---- 14: THE SERPENT HOUSE inside: a dado of glazed brick, the plastered wall over it, two tanks set in it in arched surrounds (unlike), a sunken pool behind a rail,
// the hot-water pipes along the wall on brackets with a valve, the stove and its flue, the lantern of the roof glazed over the coving
const serpentHouseIn = room(224, (ctx, H) => { const yF = H - 6, yD = yF - 44;
  ctx.layer(0.2, (B) => { grit(B, 0, 30, W, yD, { period: W, ref: yD, seed: 151, R: FS, R2: Ru, b: 2.3, ch: 12, bmin: 26, bmax: 52, mix: 0.06 });
    for (let y = 0; y < 34; y++) for (let x = 0; x < W; x++) { const q = y / 34; if (y < 20) { const gx = pmod(x, 24), gy = y % 7; B.px(x, y, gx < 2 ? at(Ir, gx ? 3 : 2) : gy === 0 ? at(Ir, 2.4) : at(Gl, 1 + (pmod(x * 2 + y * 3, 41) < 3 ? 1 : 0))); } else B.px(x, y, at(Lp, 1.6 + q)); }
    for (let x = 0; x < W; x++) { B.px(x, 20, at(Ir, 3)); B.px(x, 21, at(Ir, 1)); B.px(x, 34, at(Lp, 3.4)); B.px(x, 35, at(Lp, 2)); B.px(x, 36, Dp[0]); }
    for (let y = yD; y < yF; y++) for (let x = 0; x < W; x++) { const r = Math.floor((yF - 1 - y) / 5), d = (yF - 1 - y) % 5, jx = pmod(x + (r % 2) * 11, 22); B.px(x, y, d === 4 || jx === 0 ? at(Lf, 0) : at(Vg, d === 3 ? 1.6 : 0.6 + (jx > 18 ? 0.6 : 0))); }
    for (let x = 0; x < W; x++) { B.px(x, yD - 1, at(Lp, 3.4)); B.px(x, yD, at(Lp, 2.2)); }
    // damp: a tide-mark over the pipes, a brown fan of it over the stove where the flue sweated
    for (let y = yD - 30; y < yD; y++) for (let x = 0; x < W; x++) if (y > yD - 8 - Math.round(pn(x, 0, 32, 1, 12) * 10)) { const c = B.get(x, y); if (c >>> 24) B.px(x, y, lit(c, -1)); }
    for (let y = 40; y < yF - 40; y++) for (let x = 434; x < 456; x++) if (Math.abs(x - 444) < 4 + (y - 40) * 0.06 + pn(x, y, 8, 16, 13) * 4) { const c = B.get(x, y); if (c >>> 24) B.px(x, y, lit(c, -1)); }
    // two tanks set in the wall in arched surrounds (the lunette over each filled with a dressed panel), unlike in size; the basking branch on its brackets
    for (const [tx, ty, tw, th, sd, br] of [[64, 62, 76, 62, 21, true], [284, 76, 46, 50, 23, false]]) { K.tank(B, tx, ty, tw, th, { seed: sd, branch: br }); const cx = tx + tw / 2, hw = tw / 2 + 6, ys = ty - 6;
      for (let y = ys - hw; y < ys; y++) for (let x = cx - hw; x < cx + hw; x++) if (Math.hypot(x + 0.5 - cx, ys - y - 0.5) < hw) B.px(x, y, at(FS, 2.2 + (y > ys - 3 ? -1 : 0) + (x > cx + hw * 0.5 ? 0.5 : 0)));
      arch(B, cx, ys, hw, hw + 9, { b: 2.8, vw: 9, seed: sd, key: 3 }); }
    { for (const bx of [184, 252]) { member(B, bx, 58, bx, 78, 3, Ir, 2.2, {}); member(B, bx, 74, bx + 10, 74, 3, Ir, 2.6, {}); member(B, bx + 1, 64, bx + 9, 73, 2, Ir, 2, {}); }
      K.branch(B, 160, 72, 284, 66, { w0: 8, seed: 8, b: 3.4, R: Bk, bend: 0.25 }); rope(B, 190, 69, 191, 77, 0, { R: Rb, b: 2.4 }); rope(B, 258, 66, 259, 75, 0, { R: Rb, b: 2.4 }); }
    // the pipes: two runs along the wall on brackets, a valve wheel; the stove and its flue up the wall and through it
    for (const [py, b] of [[yD + 10, 2.4], [yD + 18, 2]]) for (let x = 0; x < W; x++) for (let k = 0; k < 4; k++) B.px(x, py + k, at(Ir, b + (k === 0 ? 1 : k === 3 ? -1 : 0) + (pmod(x - 30, 96) < 3 ? 0.6 : 0)));
    { let x = 20, i = 0; while (x < W) { B.rect(x, yD + 8, 3, 16, at(Ir, 1.6)); x += 70 + Math.floor(hx(i++, 3, 4) * 40); if (W - x < 30) break; } }
    { const vx = 210; B.rect(vx - 1, yD + 2, 3, 8, at(Ir, 2)); for (let a = 0; a < 20; a++) { const th = a / 20 * Math.PI * 2; B.px(Math.round(vx + Math.cos(th) * 5), Math.round(yD + 1 + Math.sin(th) * 2), at(Bz, 2.6)); } }
    { const sx = 444; B.ell(sx, yF - 22, 14, 18, (x, y, u, v) => at(Ir, 2 + (u > 0.45 ? 1 : u < -0.5 ? -1 : 0) + (Math.abs(v + 0.2) < 0.08 ? 0.8 : 0))); B.rect(sx - 4, yF - 24, 8, 6, Dp[0]); for (const lx of [sx - 9, sx + 7]) B.rect(lx, yF - 6, 3, 6, at(Ir, 1.8));
      cylV(B, sx - 3, 40, yF - 38, 6, Ir, 2); B.rect(sx - 8, yF - 42, 16, 4, at(Ir, 2.6)); for (const by of [70, 110]) B.rect(sx - 5, by, 10, 2, at(Ir, 3)); } });
  // the sunken pool behind its rail (a dark sheet of water, a stone rim), the floor: flags in section
  ctx.layer(0.06, (B) => { const px0 = 150, px1 = 250; for (const x of [px0, px0 + 34, px0 + 66, px1]) { cylV(B, x, yF - 28, yF, 3, Ir, 2.2); B.px(x + 1, yF - 29, at(Ir, 3)); } for (const ry of [yF - 26, yF - 14]) for (let x = px0; x < px1 + 3; x++) { B.px(x, ry, at(Ir, 3)); B.px(x, ry + 1, at(Ir, 1.4)); }
    floorBand(B, yF, H, { kind: 'flags', seed: 41 }); for (let x = px0 - 4; x < px1 + 8; x++) { B.px(x, yF, at(FS, 3.6)); for (let y = yF + 1; y < H; y++) B.px(x, y, at(Wt, y === yF + 2 ? 1.6 : 0.6)); } }); });

export const ITEMS = [
  { k: 'par_tack_room', title: 'the tack room: saddles on racks, bridles, a collar, whips, the bench, the stove', paint: tackRoom },
  { k: 'par_keepers_gallery', title: 'the keepers\' gallery over the lion pits, the feeding bell on its bracket', paint: keepersGallery },
  { k: 'par_elephant_house', title: 'the elephant house: the great inner arch, two lancets, the stall barrier, a trough, the tether', paint: elephantHouse },
  { k: 'par_serpent_house', title: 'the serpent house inside: tanks in arched surrounds, pipes, the stove, the glazed lantern', paint: serpentHouseIn },
];

// The Drowned Wharf parallax, part C: the lock wall, the salt store, the ropewalk and the inside of the sluice-gate tower (roster in _parallax_a.mjs).
import * as P from './_parallax_kit.mjs';
import { farRoofs } from './_parallax_a.mjs';
import { truss, roofBoards } from './_parallax_b.mjs';
const { K, W, strip, pwin, ember, Cv, at, hash, pn, lit, Dp, St, Cd, Sk, Mi, Wt, Mo, Ir, Bk, Ea, Wd, Lf, Gr, Rb, Rg, Bn, Sl, Dt, Ru, Mb } = P;

// 9: a lock wall, the lock half emptied: coping, a balance beam lying over it, the stone face with recessed strapping hooks at three heights, a flight of steps
// cut into the wall going down to the water with an iron hand-rail, the wet face below the high-water line weeded and barnacled, hand-hold chains in swags
// between eyes just over the water, a paddle culvert's mouth
export const lockWall = strip(224, { top: 0.9, bot: 4.3, y1: 60, moon: [300, 20, 8], stars: [44, 18, 5] }, [
  { t: 0.6, fn: (B, H) => farRoofs(B, 56, { seed: 33, h0: 12, dh: 22 }) },
  { t: 0.12, fn: (B, H) => { const top = 56, hw = 118, yW = 204;
    K.quay(B, 0, top + 8, W, H, { ref: H, tide: hw, fp: 0, ch: 14, bw: 30, seed: 17, b: 2, cdens: 0.5 });
    for (let x = 0; x < W; x++) for (let y = top; y < top + 8; y++) { const k = (x + 11) % 46; B.px(x, y, y === top ? St[5] : y === top + 1 ? St[4] : y === top + 7 ? St[0] : k === 0 ? St[1] : at(St, 2.7 + (k > 42 ? 0.6 : 0))); }
    K.greened(B, 0, W, hw + 1, H); for (let x = 0; x < W; x++) B.px(x, hw, Bn[0]); K.weed(B, 0, W, hw + 1, 14, { seed: 7, dens: 0.62 }); K.barnacles(B, 0, W, hw + 14, yW, { seed: 8, dens: 0.3 });
    for (const [wx, wl] of [[30, 26], [200, 34], [440, 22]]) K.weed(B, wx, wx + 46, hw + 8, wl, { seed: wx, dens: 0.8 });
    // recessed strapping hooks at three heights in a column
    for (const cx of [60, 480]) for (const ry of [84, 136, 176]) { B.rect(cx - 7, ry, 14, 14, Dp[0]); B.hline(cx - 7, cx + 6, ry + 13, St[3]); B.vline(cx + 7, ry, ry + 13, St[4]); B.rect(cx - 2, ry + 4, 5, 10, Ir[2]); B.rect(cx - 3, ry + 4, 7, 2, Ir[3]); }
    // the stair cut into the wall: a recess stepping down from the coping (left) to the water (right), each step a lit tread and a dark riser; an iron hand-rail
    const s0 = 140, n = 17, run = 9, rise = 8, head = 30, ty = (x) => top + 8 + Math.floor((x - s0) / run) * rise; for (let x = s0; x < s0 + n * run; x++) { const yt = ty(x), lx = (x - s0) % run, yc = top + 8 + Math.round((x - s0) * rise / run) - head;
      for (let y = Math.max(top + 1, yc); y < yt && y < yW; y++) B.px(x, y, y === Math.max(top + 1, yc) ? St[3] : at(Dp, 1.1 + (y > yt - 8 ? 0.6 : 0) + (lx === run - 1 ? 0.4 : 0))); if (yt < yW) { B.px(x, yt, St[4]); B.px(x, yt + 1, St[3]); if (lx === 0) for (let y = yt - rise; y < yt; y++) B.px(x, y, St[2]); } }
    for (let x = s0 + 2; x < s0 + n * run - 4; x++) { const y = top + 8 + Math.round((x - s0) * rise / run) - 16; if (y > yW - 10) break; B.px(x, y, Ir[3]); B.px(x, y + 1, Ir[1]); if ((x - s0) % 27 === 2) for (let j = 2; j < 14; j++) B.px(x, y + j, j < 4 ? Ir[2] : Ir[1]); }
    // the paddle culvert's mouth with its grating's bars set back in the dark
    { const cx = 380, yb = yW + 6, w = 34, h = 30; for (let y = yb - h; y < yb; y++) for (let x = cx - w / 2; x < cx + w / 2; x++) { const d = Math.hypot(x + 0.5 - cx, Math.max(0, yb - h + w / 2 - y)); if (d > w / 2) continue; B.px(x, y, d > w / 2 - 3 ? at(St, 3) : Dp[0]); } for (let x = cx - 12; x <= cx + 12; x += 6) B.vline(x, yb - h + 6, yb - 1, Ir[1]); }
    // the balance beam lying on the coping over a quoin stone at the right
    K.timber(B, 300, top - 26, 512, top - 16, { R: Wd, b: 1.9, end: true }); K.timber(B, 300, top - 16, 312, top, { R: St, b: 2.4 }); for (let x = 316; x < 500; x += 30) K.strap(B, x, top - 26, x + 4, top - 16, { step: 4 });
    // hand-hold chains in swags between eyes just over the water
    for (let x = 6; x < W; x += 44) { B.rect(x - 1, yW - 10, 3, 3, Ir[3]); K.chainS(B, x, yW - 8, x + 44, yW - 8, 4, { w2: true }); } } },
  { water: { y: 204, depth: 20, seed: 11 } },
]);

// 10: inside the salt store: a plain plank back wall on girts (salt crusted along its foot), trusses, stepped plank stages with
// ranks of herring barrels (heads crusted with salt), salt heaps on the floor with shovels in them, a weighing frame
export function tabby(B, x0, y0, x1, y1, sd = 1) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const n = K.vnoise(x / 7, y / 7, sd), f = K.vnoise(x / 17, y / 11, sd + 3); let c = at(St, 2 + (n > 0.62 ? 0.4 : n < 0.3 ? -0.4 : 0));
    if (f > 0.68) c = at(Ea, 2 + (f > 0.74 ? -0.6 : 0)); B.px(x, y, c); }
  for (let y = y0 + 2; y < y1 - 2; y += 5) for (let x = x0 + 1; x < x1 - 2; x += 7) { if (hash(x, y, sd) > 0.16 + 0.3 * (K.vnoise(x / 17, y / 11, sd + 3) > 0.6 ? 1 : 0)) continue; const xx = x + Math.floor(hash(x, y, sd + 1) * 3), w = 2 + Math.floor(hash(x, y, sd + 2) * 2); B.hline(xx, xx + w - 1, y, Bn[0]); B.px(xx + w - 1, y, Bn[1]); B.px(xx, y + 1, St[1]); } }
export const saltStore = strip(208, { top: 0.6, bot: 1.2 }, [
  { t: 0.36, rim: false, fn: (B, H) => { const fl = 196; roofBoards(B, 0, 40);
    // a plain plank back wall on two girts, the salt crusting its foot as one even band with a ragged top
    K.boards(B, 0, 40, W, fl, { seed: 61, bw: 8, b: 1.3, R: Wd }); for (const gy of [104, 150]) K.timber(B, 0, gy, W, gy + 5, { R: Wd, b: 1.7, seed: gy });
    for (let x = 0; x < W; x++) { const hh = 4 + Math.round(5 * pn(x, 32, 7)); for (let y = fl - hh; y < fl; y++) B.px(x, y, y === fl - hh ? Bn[1] : Bn[0]); }
    for (const x0 of [0, 128, 256, 384]) truss(B, x0, x0 + 128, 40, 34);
    for (const px of [0, 128, 256, 384]) K.timber(B, px - 6, 48, px + 6, fl, { R: Wd, b: 1.5, seed: px });
    for (const cx of [64, 320]) { K.window(B, cx, 66, 22, 26, {}); B.L.push((T) => { for (let y = 66; y < 92; y++) for (let x = cx - 11; x < cx + 11; x++) T.px(x, y, at(Mi, (y - 66) / 26 * 1.3 + 0.3)); T.vline(cx, 66, 91, Dp[1]); T.hline(cx - 11, cx + 10, 77, Dp[1]); }); }
    for (let x = 0; x < W; x++) for (let y = fl; y < H; y++) B.px(x, y, at(Ea, y === fl ? 3 : 1.6 + ((x >> 3) % 4 === 0 ? -0.5 : 0))); } },
  { t: 0.1, rim: false, fn: (B, H) => { const fl = 196;
    // three stepped stages along the back, each a plank deck on posts carrying a rank of barrels
    const ranks = [[0, 300, fl - 70, 30, 1], [16, 300, fl - 35, 32, 2], [30, 300, fl, 34, 3]];
    for (const [x0, len, deck, bh, r] of ranks) { if (deck < fl) { K.timber(B, x0, deck, x0 + len, deck + 5, { R: Wd, b: 2, end: true }); for (let px = x0 + 4; px < x0 + len; px += 50) K.timber(B, px, deck + 5, px + 5, fl, { R: Wd, b: 1.5 }); }
      for (let cx = x0 + 14; cx < x0 + len - 10; cx += 25) { if (hash(cx, r, 3) > 0.9) continue; K.barrel(B, cx, deck, bh, 23, { salt: hash(cx, r, 4) > 0.4, b: 1.4 }); } }
    // salt heaps with shovels, a weighing frame with its beam and pan
    for (const [cx, w, h, sd] of [[370, 90, 34, 1], [462, 60, 22, 2]]) { for (let x = cx - w / 2; x < cx + w / 2; x++) { const q = (x - (cx - w / 2)) / w, hh = Math.round(h * Math.sin(q * Math.PI) * (0.85 + 0.15 * pn(x, 8, sd))); for (let y = fl - hh; y < fl; y++) { const d = y - (fl - hh); B.px(x, y, d === 0 ? Bn[2] : at(Bn, 1.3 - (d > 8 ? 0.5 : 0) + (q > 0.55 ? 0.5 : -0.3) + (K.vnoise(x / 5, y / 3, sd) > 0.7 ? -0.8 : 0))); } } }
    K.spar(B, 352, fl - 36, 340, fl - 64, 3, 2, { R: Wd }); B.rect(348, fl - 38, 8, 5, Ir[2]); K.spar(B, 470, fl - 20, 486, fl - 50, 3, 2, { R: Wd }); B.rect(466, fl - 22, 8, 4, Ir[2]);
    { const fx = 420; K.timber(B, fx - 30, fl - 100, fx - 25, fl, { R: Wd, b: 1.6 }); K.timber(B, fx + 25, fl - 100, fx + 30, fl, { R: Wd, b: 1.8 }); K.timber(B, fx - 34, fl - 104, fx + 34, fl - 99, { R: Wd, b: 2.1, end: true }); B.vline(fx, fl - 99, fl - 92, Ir[2]); K.spar(B, fx - 22, fl - 90, fx + 22, fl - 90, 3, 2, { R: Ir });
      for (const s of [-1, 1]) { const hx = fx + s * 20; K.rope(B, hx - 5, fl - 62, hx, fl - 89, 0); K.rope(B, hx + 5, fl - 62, hx, fl - 89, 0); B.rect(hx - 7, fl - 62, 15, 3, Ir[2]); B.hline(hx - 7, hx + 7, fl - 62, Ir[4]); } } } },
]);

// 11: inside the ropewalk: a long low shed (rafters, tie beams, small windows on the moon at an even pitch the whole length), strands of yarn carried on
// T-stakes with pegs, sagging a little between them; the jack (a frame with a crank wheel and whirl hooks), the top (a grooved cone) riding the strands, coils
export const ropewalk = strip(160, { top: 0.6, bot: 1.2 }, [
  { t: 0.36, rim: false, fn: (B, H) => { const fl = 150; for (let y = 0; y < 28; y++) for (let x = 0; x < W; x++) B.px(x, y, at(Bk, 1 + ((x % 20) < 6 ? 0.8 : 0) + ((x % 20) === 5 ? 0.6 : 0) + (y > 24 ? -0.6 : 0)));
    K.boards(B, 0, 28, W, fl, { seed: 51, bw: 7, b: 1.2 }); for (let x = 0; x < W; x += 64) { K.timber(B, x - 4, 34, x + 4, fl, { R: Wd, b: 1.5, seed: x }); K.timber(B, x - 30, 28, x + 30, 34, { R: Wd, b: 1.8 }); K.brace(B, x - 4, 56, x - 22, 34, 4, { R: Wd }); K.brace(B, x + 4, 56, x + 22, 34, 4, { R: Wd }); }
    for (let cx = 32; cx < W; cx += 64) { if (cx === 160) { K.doorway(B, cx, fl, { w: 38, h: 60, j: 5, lh: 6 }); continue; }
      if (cx === 416) { K.window(B, cx, 44, 18, 20, {}); K.boards(B, cx - 9, 44, cx + 9, 64, { bw: 6, seed: cx, b: 1.6, R: Wd }); B.hline(cx - 9, cx + 8, 48, Ir[1]); B.hline(cx - 9, cx + 8, 59, Ir[1]);
        for (const px of [cx - 14, cx + 6]) { B.rect(px, 74, 3, 3, Wd[2]); for (let r = 0; r < 5; r++) for (let x = px - 5 + (r >> 1); x < px + 8 - (r >> 1); x++) B.px(x, 77 + r * 2, at(Rg, 1.8 + (((x + r) % 3) === 0 ? 0.7 : 0) - (r === 4 ? 0.6 : 0))); } continue; }
      K.window(B, cx, 44, 18, 20, {}); B.L.push((T) => { for (let y = 44; y < 64; y++) for (let x = cx - 9; x < cx + 9; x++) T.px(x, y, at(Mi, (y - 44) / 20 * 1.3 + 0.4)); T.vline(cx, 44, 63, Dp[1]); }); }
    for (let x = 0; x < W; x++) for (let y = fl; y < H; y++) B.px(x, y, at(Ea, y === fl ? 2.6 : 1.4 + (((x >> 2) + y) % 6 === 0 ? -0.5 : 0))); } },
  { t: 0.08, rim: false, fn: (B, H) => { const fl = 150, ys = [96, 102, 108, 114];
    for (let sx = 16; sx < W; sx += 64) { K.timber(B, sx - 2, 90, sx + 3, fl, { R: Wd, b: 1.9 }); K.timber(B, sx - 14, 90, sx + 15, 94, { R: Wd, b: 2.2, end: true }); for (const y of ys) { B.rect(sx - 8, y - 1, 2, 3, Wd[3]); B.rect(sx + 7, y - 1, 2, 3, Wd[3]); } }
    for (const y of ys) for (let x = 0; x < W; x++) { const k = ((x - 16) % 64 + 64) % 64, sag = Math.round(2.5 * Math.sin(k / 64 * Math.PI)); B.px(x, y + sag, at(Rg, 2.6 + (((x >> 1) + y) & 1 ? 0.6 : -0.2))); }
    // the jack: an oak frame with a big crank wheel driving four whirl hooks, the strands made fast to them
    { const jx = 250; K.timber(B, jx - 18, 80, jx - 12, fl, { R: Wd, b: 1.7 }); K.timber(B, jx + 12, 80, jx + 18, fl, { R: Wd, b: 1.9 }); K.timber(B, jx - 22, 76, jx + 22, 82, { R: Wd, b: 2.2, end: true }); K.timber(B, jx - 20, fl - 8, jx + 20, fl - 4, { R: Wd, b: 1.8 });
      for (let a = 0; a < 40; a++) { const an = a / 40 * Math.PI * 2, r = 17; B.px(jx + Math.round(Math.cos(an) * r), 120 + Math.round(Math.sin(an) * r), Wd[an > Math.PI ? 3 : 2]); B.px(jx + Math.round(Math.cos(an) * (r - 1)), 120 + Math.round(Math.sin(an) * (r - 1)), Wd[1]); }
      for (let i = 0; i < 6; i++) { const an = i / 6 * Math.PI * 2; K.spar(B, jx, 120, jx + Math.cos(an) * 16, 120 + Math.sin(an) * 16, 2, 2, { R: Wd }); } B.rect(jx - 2, 118, 5, 5, Ir[3]); K.spar(B, jx + 3, 120, jx + 8, 134, 2, 2, { R: Ir });
      for (const y of ys) { B.rect(jx + 18, y - 1, 6, 3, Ir[2]); B.px(jx + 24, y - 1, Ir[3]); } }
    // the top: a grooved wooden cone riding the strands on a little sledge
    { const tx = 120; for (let y = 92; y < 120; y++) { const hw = Math.round(3 + (y - 92) * 0.35); for (let x = tx - hw; x <= tx + hw; x++) B.px(x, y, at(Wd, 1.8 + (x > tx + hw / 2 ? 0.8 : x < tx - hw / 2 ? -0.7 : 0) + (ys.some((s) => Math.abs(s - y) < 1) ? -1.2 : 0))); } K.timber(B, tx - 16, 120, tx + 16, 124, { R: Wd, b: 2 }); K.rope(B, tx - 16, 122, tx - 40, fl - 2, 0); }
    // coils on the floor
    for (const cx of [330, 380, 452]) for (let r = 0; r < 4; r++) { const y = fl - 3 - r * 3; for (let x = cx - 14 + r; x < cx + 14 - r; x++) { B.px(x, y, at(Rg, 2.4 + (((x + r) % 3) === 0 ? 0.7 : 0))); B.px(x, y + 1, at(Rg, 1.6)); } B.px(cx + 14 - r, y, Rg[1]); } } },
]);

// 12: inside the sluice-gate tower: dark stone walls, THE GREAT WHEEL's shaft across the top (its rim edge-on in the wall slot, a ratchet ring and pawl, two chain wheels), the two
// great chains falling through the oak galleries to the gate's top rail in its slot, a counterweight box on its own chain, ladders, a lantern
export const gateTower = strip(256, { top: 0.6, bot: 1.0 }, [
  { t: 0.38, rim: false, fn: (B, H) => { K.quay(B, 0, 0, W, H, { ref: H, fp: 0, ch: 22, bw: 56, seed: 41, R: St, b: 1.6, cdens: 0.3 });
    for (const sx of [96, 420]) { B.rect(sx - 4, 40, 8, 44, Dp[0]); B.vline(sx + 4, 40, 83, St[3]); B.L.push((T) => { for (let y = 42; y < 82; y++) for (let x = sx - 3; x < sx + 3; x++) T.px(x, y, at(Mi, (y - 42) / 40 * 1.4)); }); }
    for (const gy of [92, 172]) K.timber(B, 0, gy, W, gy + 8, { R: Wd, b: 1.5 }); } },
  { t: 0.1, rim: false, fn: (B, H) => { const g1 = 92, g2 = 172, cL = 214, cR = 298, yW = 244;
    // the gate's top rail in its slot, water under it
    for (let y = 226; y < H; y++) for (let x = 150; x < 362; x++) B.px(x, y, at(Dp, 0.6)); K.timber(B, 168, 228, 344, 238, { R: Wd, b: 1.9, end: true }); K.strap(B, 168, 231, 344, 235, { step: 16 }); for (const ex of [cL, cR]) { B.rect(ex - 4, 220, 9, 8, Ir[2]); B.rect(ex - 2, 222, 5, 4, Dp[0]); }
    for (const gx of [150, 356]) for (let y = 200; y < H; y++) { B.px(gx, y, Ir[1]); B.px(gx + 1, y, Ir[3]); B.px(gx + 2, y, Ir[2]); B.px(gx + 3, y, Ir[1]); }
    // galleries: joists end-on on a beam, plank decks, posts with knees, rails
    for (const gy of [g1, g2]) { K.timber(B, 0, gy, W, gy + 4, { R: Wd, b: 2.2 }); for (let x = 0; x < W; x += 14) { B.rect(x, gy + 4, 7, 7, at(Wd, 1.8)); B.hline(x, x + 6, gy + 4, Wd[3]); B.vline(x + 6, gy + 5, gy + 10, Wd[3]); } K.timber(B, 0, gy + 11, W, gy + 17, { R: Wd, b: 1.6 });
      for (let x = 0; x < W; x += 64) { K.timber(B, x, gy - 34, x + 3, gy, { R: Wd, b: 1.8 }); } K.timber(B, 0, gy - 36, W, gy - 33, { R: Wd, b: 2 }); K.timber(B, 0, gy - 18, W, gy - 16, { R: Wd, b: 1.6 }); }
    for (const px of [120, 392]) { K.timber(B, px - 6, g1 + 17, px + 6, H, { R: Wd, b: 1.6, seed: px }); K.knee(B, px + 6, g1 + 17, 10, 1); K.knee(B, px - 7, g1 + 17, 10, -1); K.knee(B, px + 6, g2 + 17, 10, 1); K.knee(B, px - 7, g2 + 17, 10, -1); }
    for (const [lx, y0, y1] of [[60, g1, g2], [440, g2, yW]]) for (let y = y0 - 34; y < y1; y++) { B.px(lx, y, Wd[2]); B.px(lx + 1, y, Wd[1]); B.px(lx + 12, y, Wd[3]); B.px(lx + 13, y, Wd[1]); if (((y - y0) % 10) === 5) B.hline(lx + 1, lx + 12, y, Wd[3]); }
    // THE GREAT WHEEL's shaft through the tower, seen from the side: the wheel's rim edge-on in its slot at the left (iron tyre faces, the chain groove down its
    // middle with the hauling chain in it), the squared oak shaft hooped with iron, running in oak plummer blocks on posts; on it the ratchet ring and its pawl,
    // and the two pocketed chain wheels the gate chains run off, down through the galleries to the gate's top rail
    const sy = 38, sh = 18, sc = sy + 9, gr = 24;
    for (let y = 0; y < g1; y++) for (let x = 14; x < 42; x++) B.px(x, y, Dp[0]);
    for (let y = 0; y < g1 + 17; y++) for (let x = 20; x < 36; x++) { const i = x - 20; let c = i < 2 ? (i === 0 ? Ir[1] : Ir[2]) : i > 13 ? (i === 15 ? Ir[3] : Ir[2]) : i === 7 || i === 8 ? (((y >> 2) & 1) ? Ir[2] : Ir[1]) : at(Bk, 1.4 + (i > 10 ? 0.6 : i < 4 ? -0.4 : 0) + ((y % 23) === 0 ? -1 : 0)); B.px(x, y, c); }
    // the shaft is round and tarred like the wheel: a lit crown, the body falling dark to its underside, grain in long runs, iron hoops standing proud
    for (let y = sy; y < sy + sh; y++) for (let x = 36; x < 404; x++) { const v = (y - sy) / sh, g = (hash(y, Math.floor((x + y * 13) / 11), 7) - 0.5) * 0.5; B.px(x, y, v < 0.12 ? at(Wd, 2.3) : at(Bk, 2.5 - v * 2.6 + (v > 0.2 && v < 0.85 ? g : 0))); }
    for (const hx of [44, 70, 104, 180, 250, 300, 344, 396]) for (let y = sy - 1; y < sy + sh + 1; y++) { const v = (y - sy) / sh; B.px(hx, y, Ir[0]); B.px(hx + 1, y, v < 0.35 ? Ir[4] : v < 0.7 ? Ir[2] : Ir[1]); B.px(hx + 2, y, v < 0.35 ? Ir[3] : Ir[1]); B.px(hx + 3, y, Ir[0]); }
    for (const px of [128, 384]) { K.timber(B, px - 5, sy + sh + 4, px + 5, g1, { R: Wd, b: 1.6, seed: px }); K.timber(B, px - 10, sy - 4, px + 10, sy + sh + 4, { R: Wd, b: 1.8, end: true }); K.strap(B, px - 10, sy - 4, px + 10, sy - 1, { step: 8 }); K.strap(B, px - 10, sy + sh + 1, px + 10, sy + sh + 4, { step: 8 }); }
    { const rx = 156; for (let y = sc - 30; y < sc + 30; y++) { const t = ((y - sc + 30) % 6), d = t < 3 ? t : 0; for (let x = rx - d; x < rx + 6; x++) B.px(x, y, at(Ir, 1.4 + (x > rx + 3 ? 0.8 : 0) + (t === 0 ? 0.6 : 0))); }
      K.timber(B, rx + 14, sc - 50, rx + 20, sy - 4, { R: Wd, b: 1.7 }); B.rect(rx + 12, sc - 46, 8, 6, Ir[1]); for (let i = 0; i < 12; i++) { B.px(rx + 14 - i, sc - 44 + Math.round(i * 1.2), Ir[2]); B.px(rx + 14 - i, sc - 43 + Math.round(i * 1.2), Ir[1]); } }
    for (const cx of [cL, cR]) { for (let y = sc - gr; y < sc + gr; y++) { const e = Math.abs(y - sc) > gr - 5, pocket = e && (((y + 40) % 6) < 3); for (let x = cx - 6; x < cx + 6; x++) { if (pocket && (x === cx - 6 || x === cx + 5)) continue; B.px(x, y, at(Ir, 1.3 + (x > cx + 2 ? 0.9 : x < cx - 4 ? -0.4 : 0) + (e ? 0.4 : 0))); } } B.rect(cx - 2, sc - 2, 5, 5, Ir[2]); for (let y = sc - gr - 2; y < sc - gr + 2; y++) for (let x = cx - 3; x < cx + 4; x++) if (((x + y) & 1) === 0) B.px(x, y, Ir[2]); }
    for (const cx of [cL, cR]) K.chainV(B, cx, sc + gr, 220, { s: 8 });
    K.chainV(B, 470, 0, 120, { s: 6 }); for (let y = 120; y < 160; y++) for (let x = 452; x < 488; x++) { const e = y === 120 || y === 159 || x === 452 || x === 487; B.px(x, y, e ? Ir[1] : at(Wd, 1.6 + (((y - 120) % 8) === 0 ? -0.8 : 0) + (x > 484 ? 0.8 : 0))); } for (const sy of [126, 152]) K.strap(B, 452, sy, 488, sy + 3, { step: 8 }); B.rect(466, 114, 9, 6, Ir[3]);
    B.vline(256, g2 + 17, g2 + 24, Ir[2]); K.lantern(B, 256, g2 + 24, { lit: false }); B.L.push((T) => { T.rect(254, g2 + 29, 5, 7, at(Wd, 3)); T.rect(255, g2 + 31, 3, 4, at(Wd, 4)); T.vline(256, g2 + 29, g2 + 35, Ir[2]); }); } },
  { water: { y: 244, depth: 12, seed: 13 } },
]);

export const ITEMS = [
  { k: 'par_lock_wall', title: 'A lock wall half emptied: a stair cut in the stone, strapping hooks, a balance beam on the coping, hand-hold chains over the water', paint: lockWall },
  { k: 'par_salt_store', title: 'Inside the salt store: a plank wall crusted with salt at its foot, ranks of herring barrels on stepped stages, salt heaps and a weighing frame', paint: saltStore },
  { k: 'par_ropewalk', title: 'Inside the long low ropewalk: strands on T-stakes the whole length, the jack and its crank wheel, the top, coils on the floor', paint: ropewalk },
  { k: 'par_gate_tower', title: 'Inside the sluice-gate tower: the great wheel\'s shaft with its ratchet, pawl and chain wheels, the great chains down to the gate, galleries and ladders', paint: gateTower },
];

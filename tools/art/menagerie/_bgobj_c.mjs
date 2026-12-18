// The Menagerie's background landmarks, part C (the roster is at the top of `_bgobj_a.mjs`): the kennel range, the bird-cage tower, the Chimera gate, the keepers'
// bell tower. Built with the kit's one design of each thing (`kennelBay`, `birdcageTower`, `chimera`, `bellTower`), the same the strips use.
import * as K from './_bgobj_kit.mjs';
import { slates } from './_bgobj_a.mjs';
import { rubble } from './_parallax_kit.mjs';
const { Cv, at, hash, pn, pmod, grit, dressed, jointBox, quoins, arch, impost, archHole, rectHole, opening, straw, beam, post, member, rope, chain, chainS, ringIron,
  clawSet, lantern, box, cylV, cylH, outline, lit, gnaw, Dp, Hl, Ir, Wd, St, Rb, Dt, Lt, Gl, Wt, Bk, Sk, GR, FS, SW, CY } = K;

// boards nailed across an opening (a bay shut up): planks of varied width laid level, a cross batten, nail heads; inside(x, y) clips them
function boardUp(T, inside, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 3; T.clip(inside, () => { let y = y0, i = 0; while (y < y1) { const h = 6 + Math.floor(hash(i, 1, sd) * 4), b = 1.8 + (hash(i, 2, sd) - 0.5) * 0.8;
    for (let j = 0; j < h; j++) for (let x = x0; x < x1; x++) T.px(x, y + j, at(Wd, j === 0 ? b + 0.8 : j === h - 1 ? b - 1 : b + (hash(x >> 2, y + j, sd + i) > 0.9 ? -0.6 : 0))); T.px(x0 + 3, y + 2, at(Ir, 3)); T.px(x1 - 4, y + 2, at(Ir, 3)); y += h; i++; }
    member(T, x0 + 2, y1 - 6, x1 - 3, y0 + 8, 4, Wd, 2.2, { grain: true, seed: sd }); }); }
// a cast-iron PUMP (fluted column on a stone block, the spout to the right, the handle up and back) and a stone TROUGH under the spout, a green scum line in it
function pump(T, x, yb, o = {}) { dressed(T, x - 6, yb - 8, 12, 8, { b: 2.6 }); jointBox(T, x - 6, yb - 8, 12, 8); cylV(T, x - 3, yb - 52, yb - 8, 6, Ir, 2.2); for (let y = yb - 50; y < yb - 10; y += 10) T.hline(x - 3, x + 2, y, at(Ir, 3));
  T.ell(x, yb - 54, 4, 3, (xx, yy, u, v) => at(Ir, 2 + (u - v > 0.4 ? 1 : u - v < -0.5 ? -1 : 0))); T.rect(x - 1, yb - 60, 2, 4, at(Ir, 2)); member(T, x + 2, yb - 40, x + 13, yb - 36, 3, Ir, 2.4, {}); T.rect(x + 12, yb - 36, 3, 3, at(Ir, 1));
  member(T, x - 1, yb - 54, x - 18, yb - 68, 2, Ir, 2.6, {}); T.rect(x - 20, yb - 70, 3, 3, at(Ir, 3));
  const tx = x + 4; dressed(T, tx, yb - 18, 34, 18, { b: 2.4, seed: 9 }); T.hline(tx, tx + 33, yb - 18, at(FS, 3.6)); T.hline(tx + 2, tx + 31, yb - 17, Dp[0]); T.hline(tx + 2, tx + 31, yb - 16, at(Wt, 1)); T.hline(tx + 3, tx + 30, yb - 15, at(K.Lf, 1)); jointBox(T, tx, yb - 18, 34, 18); }

// 10: THE KENNEL RANGE: a long low range of gritstone, five kennel bays each its own (one shut up with boards, one with its palings torn out), a pent roof of
// stone slates, the gabled middle with its hay door and hoist beam, a pump and its trough in front of the gable
function kennelRange() { const W = 380, H = 150, T = new Cv(W, H), yb = H - 1, yE = yb - 90, gx0 = 176, gx1 = 240, gcx = 208, yG = yb - 140;
  rubble(T, 8, yE, W - 8, yb, { seed: 71, b: 2.6 });
  for (let y = yG; y < yE; y++) { const q = (y - yG) / (yE - yG), hw = 4 + (gx1 - gx0) / 2 * q + 2; T.clip((x) => Math.abs(x + 0.5 - gcx) < hw, () => grit(T, gx0 - 6, y, gx1 + 6, y + 1, { ref: yb, b: 2.8, seed: 71 })); }
  quoins(T, 8, yE, yb, 1, { seed: 2 }); quoins(T, W - 8, yE, yb, -1, { seed: 3 }); 
  // the five bays
  const bays = [[40, 42, 62, {}], [96, 34, 56, { bowl: false, ph: 26 }], [148, 44, 64, { palings: false, shut: true }], [278, 38, 60, { palings: false, torn: true }], [334, 46, 66, { ph: 34 }]];
  for (const [i, [cx, w, h, o]] of bays.entries()) { K.kennelBay(T, cx, yb, w, h, { seed: 11 + i * 7, ...o });
    if (o.shut) { const hw = w / 2; boardUp(T, archHole(cx, yb - h + hw, hw, yb), cx - hw, yb - h, cx + hw, yb, { seed: 5 }); }
    if (o.torn) { const x0 = cx - w / 2 - 4, x1 = cx + w / 2 + 4; for (let x = x0 + 2, k = 0; x < x1 - 1; x += 6, k++) { if (k === 2 || k === 3) continue; const ph = k === 4 ? 18 : 30; cylV(T, x, yb - ph, yb, 2, Ir, 2); T.px(x, yb - ph - 1, at(Ir, 3)); }
      member(T, x0 + 15, yb - 1, x0 + 36, yb - 8, 2, Ir, 2, {}); member(T, x0 + 20, yb - 1, x0 + 44, yb - 4, 2, Ir, 1.6, {}); T.hline(x0, x0 + 12, yb - 27, at(Ir, 3)); T.hline(x0, x0 + 12, yb - 26, at(Ir, 1)); T.hline(x1 - 9, x1, yb - 27, at(Ir, 3)); T.hline(x1 - 9, x1, yb - 26, at(Ir, 1));
      box(T, x0 - 4, yb - 10, 5, 10, FS, 2.4); box(T, x1, yb - 10, 5, 10, FS, 2.4); } }
  // the gable's middle: the hay door high in it (planked, strap hinges), the hoist beam's end over it with a pulley and its rope down the wall; a vent slit
  { const hx = gcx - 10, hy = yG + 22; T.rect(hx, hy, 20, 24, (x, y) => at(Wd, 1.8 + ((x - hx) % 5 === 4 ? -1 : 0))); for (const yy of [hy + 4, hy + 18]) { T.hline(hx + 1, hx + 12, yy, at(Ir, 2)); T.px(hx + 12, yy, at(Ir, 3)); }
    jointBox(T, hx - 3, hy - 3, 26, 27, at(FS, 3)); dressed(T, hx - 4, hy + 24, 28, 4, { b: 3 }); box(T, gcx - 4, hy - 12, 8, 7, Wd, 2.2); T.hline(gcx - 4, gcx + 3, hy - 12, at(Wd, 3.4));
    ringIron(T, gcx, hy - 2, 2, {}); rope(T, gcx + 2, hy + 1, gcx + 14, yb - 66, 2, { b: 2.2 }); }
  for (let x = 8; x < W - 8; x++) { T.px(x, yE + 2, at(FS, 3.4)); T.px(x, yE + 3, at(FS, 2.2)); T.px(x, yE + 4, Dp[0]); }
  // the pent roofs (slates either side of the gable) and the gable's own verges and coping
  slates(T, 0, gx0, yE, 14, { seed: 6 }); slates(T, gx1, W, yE, 14, { seed: 7 });
  for (let y = yG - 4; y < yE; y++) { const q = (y - yG + 4) / (yE - yG + 4), hw = (gx1 - gx0) / 2 * q + 6; for (const s of [-1, 1]) for (let k = 0; k < 4; k++) T.px(Math.round(gcx + s * (hw - k)), y, at(FS, s > 0 ? 3 - k * 0.5 : 2.4 - k * 0.4)); }
  dressed(T, gcx - 5, yG - 8, 10, 6, { b: 3.2 });
  pump(T, gcx - 14, yb); outline(T, {}); return T; }

// 11: THE BIRD-CAGE TOWER: the kit's tower; inside the cage a dead perch tree and a ring perch on a chain; a lamp bracket on the base (unlit)
function birdcageTowerObj() { const W = 150, H = 340, T = new Cv(W, H), cx = 75, yb = H - 1; const r = K.birdcageTower(T, cx, yb, { R: 36, base: 86, hc: 186, hcap: 48, seed: 6, n: 22 });
  T.clip((x, y) => Math.abs(x + 0.5 - cx) < 32 && y > r.yT + 6 && y < r.yC - 8 && (T.get(x, y) === Dp[0] || T.get(x, y) === at(Wd, 1)), () => { K.perchTree(T, cx - 8, r.yC - 8, 120, { seed: 4, b: 1.6, w0: 4 }); chain(T, cx + 12, r.yT + 6, r.yT + 60, { b: 1.6 }); for (let a = 0; a < 20; a++) { const th = a / 20 * Math.PI * 2; T.px(Math.round(cx + 12 + Math.cos(th) * 7), Math.round(r.yT + 68 + Math.sin(th) * 7), at(Ir, 2)); } });
  { const lx = cx + 46; member(T, lx - 8, r.yC + 30, lx + 2, r.yC + 30, 2, Ir, 2.4, {}); member(T, lx - 8, r.yC + 40, lx, r.yC + 31, 2, Ir, 2, {}); lantern(T, lx + 1, r.yC + 32, {}); }
  outline(T, {}); return T; }

// 12: THE CHIMERA GATE of the beast-house: rusticated piers with ball finials, a round arch 100 wide (frame only: an iron gate stands folded back in each reveal,
// the passage dark beyond to a far opening), an attic panel over it with the CHIMERA carved in relief, a cornice and a low pediment; screen walls with railings
function chimeraGate() { const W = 300, H = 300, T = new Cv(W, H), yb = H - 1, cx = 150, hw = 50, ys = yb - 156 + hw, pw = 34, yA = ys - hw - 16, yC = yA - 74;
  // the screen walls either side: a low gritstone wall, coping, iron railings with spear tips
  for (const [a, b] of [[4, cx - hw - pw], [cx + hw + pw, W - 4]]) { grit(T, a, yb - 40, b, yb, { ref: yb, b: 2.7, seed: 80 + a, damp: 6 }); dressed(T, a - 2, yb - 46, b - a + 4, 6, { b: 3 }); T.hline(a - 2, b + 1, yb - 40, Dp[0]);
    for (let x = a + 3; x < b - 2; x += 6) { cylV(T, x, yb - 92, yb - 46, 2, Ir, 2); T.px(x, yb - 93, at(Ir, 3)); T.px(x + 1, yb - 93, at(Ir, 2)); T.px(x, yb - 94, at(Ir, 3)); } for (const ry of [yb - 86, yb - 52]) { T.hline(a + 1, b - 2, ry, at(Ir, 3)); T.hline(a + 1, b - 2, ry + 1, at(Ir, 1)); } }
  // the passage through the arch: dark, a far round opening with the night in it, its floor
  const ins = archHole(cx, ys, hw, yb); T.clip(ins, () => { T.rect(cx - hw, ys - hw, 2 * hw, yb - ys + hw, at(Dp, 1)); const fh = archHole(cx, yb - 70 + 16, 16, yb - 6); for (let y = yb - 72; y < yb - 6; y++) for (let x = cx - 16; x < cx + 16; x++) if (fh(x, y)) T.px(x, y, at(Sk, 2 + (y > yb - 40 ? 0.7 : 0) + (y > yb - 20 ? 0.5 : 0)));
    for (let y = yb - 6; y < yb; y++) for (let x = cx - hw; x < cx + hw; x++) T.px(x, y, at(GR, 1 + (y === yb - 6 ? 0.6 : 0))); });
  opening(T, ins, cx - hw, ys - hw, cx + hw, yb, { fill: (x, y, e) => (e === 'soffit' ? Dp[0] : e === 'reveal' ? at(GR, 1.6) : 0) });
  for (const s of [-1, 1]) { const gx = s < 0 ? cx - hw + 3 : cx + hw - 9; for (let y = ys - 20; y < yb - 2; y++) for (let i = 0; i < 6; i++) T.px(gx + i, y, i % 3 === 1 ? at(Ir, 2 + (s > 0 ? 0.6 : 0)) : (y - ys) % 24 < 2 ? at(Ir, 2) : 0); for (let i = 0; i < 6; i++) T.px(gx + i, ys - 21, at(Ir, 3)); }
  // the piers: rusticated blocks (deep joints), plinth, impost; ball finials on dies above the cornice
  for (const s of [-1, 1]) { const px0 = s < 0 ? cx - hw - pw : cx + hw; for (let r = 0; yb - (r + 1) * 14 >= yC + 8; r++) { const yt = yb - (r + 1) * 14; dressed(T, px0, yt, pw, 14, { b: 2.4 + (r % 2 ? 0.3 : 0), seed: r + s * 7 }); T.hline(px0, px0 + pw - 1, yt + 13, Dp[0]); T.hline(px0 + 1, px0 + pw - 2, yt + 12, at(FS, 1)); T.vline(s < 0 ? px0 : px0 + pw - 1, yt, yt + 13, at(FS, 1)); }
    dressed(T, px0 - 3, yb - 14, pw + 6, 14, { b: 2.2 }); jointBox(T, px0 - 3, yb - 14, pw + 6, 14); impost(T, px0, ys, pw); clawSet(T, px0 + 9, yb - 56, { n: 4, big: true, seed: s + 9 }); }
  arch(T, cx, ys, hw, hw + 15, { b: 2.6, vw: 12, key: 4, seed: 12 });
  // the attic panel with the Chimera in relief (a sunk field, a moulded frame), the cornice over it
  const ax0 = cx - hw - pw, ax1 = cx + hw + pw; grit(T, ax0, yC + 8, ax1, yA, { ref: yA, b: 2.8, seed: 83, R: FS, R2: FS, mix: 0, ch: 10, bmin: 20, bmax: 40 });
  for (let x = ax0 - 3; x < ax1 + 3; x++) { T.px(x, yA, at(FS, 3.4)); T.px(x, yA + 1, at(FS, 2.4)); T.px(x, yA + 2, Dp[0]); }
  { const fx0 = cx - 52, fx1 = cx + 52, fy0 = yC + 14, fy1 = yA - 6; for (let y = fy0; y < fy1; y++) for (let x = fx0; x < fx1; x++) T.px(x, y, at(FS, 2 + (pn(x, y, 32, 16, 5) > 0.75 ? -0.6 : 0)));
    T.hline(fx0 - 2, fx1 + 1, fy0 - 2, at(FS, 3.6)); T.hline(fx0 - 1, fx1, fy0 - 1, at(FS, 1)); T.hline(fx0 - 1, fx1, fy1, at(FS, 3.4)); T.hline(fx0 - 2, fx1 + 1, fy1 + 1, at(FS, 1)); T.vline(fx0 - 1, fy0, fy1, at(FS, 1)); T.vline(fx1, fy0, fy1, at(FS, 3.4));
    K.chimera(T, cx + 2, fy1 - 3, 1.3, { relief: true, R: FS, b: 3, Rc: FS }); }
  for (let x = ax0 - 8; x < ax1 + 8; x++) for (let y = yC; y < yC + 8; y++) { const d = y - yC; T.px(x, y, d === 0 ? at(FS, 3.6) : d < 3 ? at(FS, 2.8) : d === 7 ? Dp[0] : (x % 6 < 3 ? at(FS, 2.4) : Dp[0])); }
  for (let y = yC - 22; y < yC; y++) { const q = (y - (yC - 22)) / 22, h2 = (ax1 - ax0) / 2 * (0.15 + 0.85 * q) + 6; for (let x = Math.ceil(cx - h2); x < cx + h2; x++) { const u = (x + 0.5 - cx) / h2; T.px(x, y, at(FS, Math.abs(Math.abs(u) - 1) * h2 < 3 ? (u > 0 ? 3.4 : 2.2) : 2.4 + (pn(x, y, 16, 8, 3) > 0.75 ? -0.6 : 0))); } }
  for (const s of [-1, 1]) { const dx = s < 0 ? ax0 - 6 : ax1 - 10; dressed(T, dx, yC - 14, 16, 14, { b: 2.8 }); jointBox(T, dx, yC - 14, 16, 14); T.ell(dx + 8, yC - 23, 8, 8, (x, y, u, v) => at(FS, 2.8 + (u - v > 0.5 ? 1 : u - v < -0.6 ? -1 : 0) + (Math.hypot(u, v) > 0.85 && u - v < 0 ? -1 : 0))); T.rect(dx + 5, yC - 16, 6, 2, at(FS, 2)); }
  outline(T, {}); return T; }

// 13: THE KEEPERS' BELL TOWER (the kit's tower, with the feeding bell) and its lean-to lodge: a pent roof down from the tower's flank, a plank door, a shuttered
// window, a water butt
function bellTowerObj() { const W = 200, H = 330, T = new Cv(W, H), yb = H - 1, cx = 64, tw = 34; const r = K.bellTower(T, cx, yb, { w: tw, h: 204, seed: 8, belfry: 48, roof: 46, bellH: 24 });
  // the tower's door shut: oak planks in the arch, two strap hinges, a ring handle
  { const ins = archHole(cx, yb - 52, 20, yb); for (let y = yb - 72; y < yb; y++) for (let x = cx - 20; x < cx + 20; x++) if (ins(x, y) && ins(x, y - 1)) T.px(x, y, at(Wd, 1.5 + (pmod(x - cx, 7) === 6 ? -1 : 0) + (x > cx + 16 ? 0.6 : 0)));
    for (const hy of [yb - 46, yb - 16]) { T.hline(cx - 19, cx + 6, hy, at(Ir, 2.4)); T.px(cx + 6, hy, at(Ir, 3)); } ringIron(T, cx + 12, yb - 30, 2, {}); }
  const lx0 = cx + tw, lx1 = 192, yR0 = yb - 112, yR1 = yb - 74; grit(T, lx0, yR1, lx1 - 4, yb, { ref: yb, b: 2.6, seed: 91, damp: 8 }); for (let x = lx0; x < lx1 - 4; x++) { const yr = Math.round(yR0 + (yR1 - yR0) * (x - lx0) / (lx1 - lx0)); T.clip(() => true, () => grit(T, x, yr, x + 1, yR1, { ref: yb, b: 2.6, seed: 91 })); }
  quoins(T, lx1 - 4, yR1, yb, -1, { seed: 6, long: 8, short: 5 });
  for (let x = lx0 - 2; x < lx1 + 4; x++) { const yr = Math.round(yR0 + (yR1 - yR0) * (x - lx0) / (lx1 - lx0)); for (let k = 0; k < 9; k++) T.px(x, yr - 9 + k, at(St, k === 0 ? 3 : k === 8 ? 1 : 2 - (pmod(x + (k >> 2) * 5, 10) === 0 ? 1 : 0))); T.px(x, yr, Dp[0]); }
  { const dx = lx0 + 14, dw = 22, dy = yb - 60; T.rect(dx, dy, dw, 60, (x, y) => at(Wd, 1.6 + ((x - dx) % 6 === 5 ? -1 : 0) + (y === dy + 10 || y === dy + 46 ? 0.8 : 0))); jointBox(T, dx - 3, dy - 3, dw + 6, 63, at(FS, 3)); dressed(T, dx - 4, dy - 7, dw + 8, 5, { b: 3 }); T.px(dx + dw - 5, dy + 30, at(Ir, 3)); }
  { const wx = lx0 + 54, wy = yb - 62; for (let y = wy; y < wy + 20; y++) for (let x = wx; x < wx + 16; x++) T.px(x, y, Dp[0]); for (const [sx, s] of [[wx - 8, -1], [wx + 16, 1]]) T.rect(sx, wy, 8, 20, (x, y) => at(Wd, 1.8 + (s > 0 ? 0.4 : 0) + ((y - wy) % 5 === 4 ? -1 : 0))); dressed(T, wx - 2, wy + 20, 20, 4, { b: 3 }); }
  { const bx = lx1 - 28; for (let y = yb - 24; y < yb; y++) for (let x = bx; x < bx + 18; x++) { const u = (x + 0.5 - bx - 9) / 9; T.px(x, y, (y - (yb - 24)) % 8 === 2 ? at(Ir, 2 + (u > 0.3 ? 1 : 0)) : at(Wd, 2 + (u > 0.4 ? 1 : u < -0.6 ? -1 : 0))); } T.hline(bx, bx + 17, yb - 25, at(Wd, 3)); }
  outline(T, {}); return T; }

export const ITEMS = [
  { k: 'mnb_kennel_range', title: 'the kennel range: five kennel bays, a gabled middle with its hay door, a pump and trough', paint: kennelRange },
  { k: 'mnb_birdcage_tower', title: 'the bird-cage tower: a cylinder of round bars on a gritstone base, an ogee cap', paint: birdcageTowerObj },
  { k: 'mnb_chimera_gate', title: 'the Chimera gate of the beast-house: rusticated piers, the beast carved over the arch', paint: chimeraGate },
  { k: 'mnb_bell_tower', title: 'the keepers\' bell tower with the feeding bell, its lean-to lodge', paint: bellTowerObj },
];

// The Menagerie's parallax, part B (the roster is at the top of `_parallax_a.mjs`): the aviary hall, the fresco hall, the kennel runs, the wagon shed, the hayloft.
import { room, floorBand, nightSky, dimPane, rubble, K, W, Cv, at, hash, hx, pn, pmod, lit, grit, boulders, dressed, jointBox, quoins, arch, impost, archHole, rectHole, opening,
  bars, straw, net, beam, post, member, rope, chain, chainS, ringIron, kennelBay, clawSet, lantern, box, cylV, cylH, wheel, branch, perchTree, gnaw, Dp, Hl, Ir, Wd, St, Rb, Dt,
  Lt, Gl, Wt, Cp, Sk, Lf, Vg, Bk, Bz, Gd, Gb, Fc, GR, FS, SW, SA, CR, CO, CY, FR } from './_parallax_kit.mjs';

// ---- 6: THE AVIARY HALL: an iron-and-glass hall, its flights partitioned by mesh, perch trees, a basin and feed trays ------------------------------------------------
const aviaryHall = room(256, (ctx, H) => { const yF = H - 8;
  // the glazing: the far wall's panes between iron mullions (night glass, a few panes broken out, one patched with boards), the vault's bars closing up overhead
  ctx.layer(0.5, (B) => { let x = 0, i = 0; const ms = []; while (x < W) { ms.push(x); x += 22 + Math.floor(hx(i++, 1, 61) * 14); if (W - x < 16) break; }
    const rowY = (k) => Math.round(160 - 150 * (1 - Math.pow(0.82, k))); const rows = []; for (let k = 0; k < 14; k++) rows.push(rowY(k));
    for (let y = 0; y < yF; y++) for (let x2 = 0; x2 < W; x2++) { const g = 1.2 + (y > 160 ? 0.4 : y < 40 ? -0.5 : 0) + ((x2 + y) % 53 < 2 && y > 40 ? 0.8 : 0); B.px(x2, y, at(Gl, g)); }
    for (let y = 160; y < yF; y++) for (let x2 = 0; x2 < W; x2++) B.px(x2, y, at(Gl, 1.4 + ((x2 * 3 + y * 5) % 97 < 3 ? 0.8 : 0)));
    for (const m of ms) for (let y = 0; y < yF; y++) { B.px(m, y, at(Ir, 2)); B.px(m + 1, y, at(Ir, 3)); } for (const ry of rows) for (let x2 = 0; x2 < W; x2++) { B.px(x2, ry, at(Ir, 2.6)); B.px(x2, ry + 1, at(Ir, 1.4)); }
    for (let x2 = 0; x2 < W; x2++) for (let y = 164; y < 172; y++) B.px(x2, y, at(Ir, y === 164 ? 3 : y === 171 ? 1 : 2));
    for (const [bx, by, bw, bh] of [[ms[3] + 2, rows[4] + 2, 18, 12], [ms[11] + 2, rows[2] + 2, 14, 16], [ms[7] + 2, 178, 16, 20]]) { for (let y = by; y < by + bh; y++) for (let x2 = bx; x2 < bx + bw; x2++) { const u = (x2 - bx) / bw, v = (y - by) / bh, shard = u + v < 0.32 || (u > 0.7 && v > 0.55 && (u - 0.7) * 2 > (1 - v)) || (v < 0.2 && u > 0.55 && u < 0.75 && v < (0.75 - u)); if (!shard) B.px(x2, y, at(Sk, 1)); else if (u + v > 0.26 && u + v < 0.32) B.px(x2, y, at(Gl, 2.6)); } }
    { const bx = ms[16] + 2, by = rows[3] + 2; for (let y = by; y < by + 22; y++) for (let x2 = bx; x2 < bx + 20; x2++) B.px(x2, y, at(Wd, 1.6 + ((y - by) % 7 === 6 ? -1 : 0))); member(B, bx, by + 18, bx + 19, by + 3, 2, Wd, 2.4, {}); }
    for (let y = yF - 26; y < yF; y++) for (let x2 = 0; x2 < W; x2++) B.px(x2, y, at(GR, y === yF - 26 ? 3.4 : 1.6 + (hx(x2 >> 3, y >> 2, 4) > 0.8 ? 0.6 : 0))); });
  // the flights: mesh screens in iron frames (two), a perch tree in each flight (grown, each its own), a basin on its pedestal, feed trays on posts
  ctx.layer(0.25, (B) => { for (const [x0, x1, top] of [[36, 196, 30], [300, 470, 46]]) { net(B, (x, y) => true, x0, top, x1, yF, { p: 6, R: Ir, b: 1.6, back: false }); for (const fx of [x0, x1 - 4]) post(B, fx, top - 4, yF, 4, { R: Ir, b: 2 }); beam(B, x0, x1, top - 4, 4, { R: Ir, b: 2.2 }); beam(B, x0, x1, yF - 26, 3, { R: Ir, b: 2 }); }
    { const dx = 470, dw = 22; for (let y = 120; y < yF; y++) for (let x = dx; x < dx + dw; x++) B.px(x, y, (x - dx) % 6 === 0 || (y - 120) % 6 === 0 ? at(Ir, 2) : 0); B.rect(dx, 118, dw, 3, at(Ir, 2.6)); }
    perchTree(B, 104, yF, 170, { seed: 5, b: 3.2, w0: 7, limbs: 6 }); perchTree(B, 398, yF, 132, { seed: 9, b: 3, w0: 6, limbs: 4 }); branch(B, 270, yF - 4, 300, yF - 70, { w0: 4, seed: 3, b: 3 });
    { const bx = 238; cylV(B, bx - 4, yF - 30, yF, 8, FS, 2.4); B.ell(bx, yF - 32, 16, 5, (x, y, u, v) => at(FS, 2.6 + (v < -0.3 ? 1 : v > 0.4 ? -1 : 0))); B.hline(bx - 13, bx + 13, yF - 34, at(Wt, 1)); B.hline(bx - 11, bx + 11, yF - 35, at(Wt, 2)); }
    for (const [tx, th] of [[172, 48], [336, 64]]) { post(B, tx, yF - th, yF, 3, { b: 2 }); box(B, tx - 8, yF - th - 4, 19, 4, Wd, 2.2); B.hline(tx - 7, tx + 9, yF - th - 5, at(SW, 2)); } });
  // cast-iron columns (a fluted one and a plain one with its bracket), the floor of gravel in section
  ctx.layer(0.1, (B) => { for (const [cx, w, fl] of [[214, 10, true], [486, 8, false]]) { cylV(B, cx - w / 2, 0, yF - 8, w, Ir, 2.2); if (fl) for (let y = 0; y < yF - 8; y++) B.px(cx - 1, y, at(Ir, 1.4)); B.rect(cx - w / 2 - 3, yF - 8, w + 6, 8, at(Ir, 2)); B.hline(cx - w / 2 - 3, cx + w / 2 + 2, yF - 8, at(Ir, 3));
      for (const s of [-1, 1]) for (let a = 0; a <= 20; a++) { const th = a / 20 * Math.PI / 2, x = cx + s * (w / 2 + 16 - 16 * Math.cos(th)), y = 8 + 16 * Math.sin(th); B.px(Math.round(x), Math.round(y), at(Ir, 2.6)); B.px(Math.round(x), Math.round(y) + 1, at(Ir, 1.4)); }
      B.rect(cx - w / 2 - 2, 24, w + 4, 3, at(Ir, 2.6)); for (const by of [yF - 20, yF - 24]) B.hline(cx - w / 2 - 1, cx + w / 2, by, at(Ir, by === yF - 24 ? 3 : 1.4)); }
    for (let x = 0; x < W; x++) for (let y = 0; y < 8; y++) B.px(x, y, at(Ir, y === 7 ? 1 : y === 0 ? 1.4 : 2.2 + (y === 1 ? 0.6 : 0)));
    for (let y = yF; y < H; y++) for (let x = 0; x < W; x++) { const d = y - yF; B.px(x, y, at(GR, d === 0 ? 3 : 1.6 + (hx(x, y, 7) > 0.7 ? 0.8 : hx(x, y, 7) < 0.2 ? -0.6 : 0))); } }); });

// ---- 7: THE FRESCO HALL: the painted procession along the wall, pilasters, a doorway, the restorers' trestle left ----------------------------------------------------
const frescoHall = room(224, (ctx, H) => { const yF = H - 6, fy = 70, fh = 76;
  ctx.layer(0.14, (B) => { for (let y = 0; y < yF; y++) for (let x = 0; x < W; x++) B.px(x, y, at(FR, 1.4 + (pn(x, y, 64, 32, 5) > 0.66 ? -0.6 : 0) + (pn(x, y, 16, 8, 6) > 0.8 ? 0.6 : 0)));
    K.frieze(B, 0, W, fy, fh, { period: W, seed: 27, list: [['elephant', 40, 1], ['zebu', 108, 1, 1.1], ['giraffe', 170, 0, 0.9], ['camel', 238, 1], ['ostrich', 300, 0, 1.1], ['lion', 362, 1, 1.2], ['bear', 430, 0, 1.1], ['camel', 488, 0, 0.8]], palms: [74, 206, 330, 456], loss: 0.79, flake: 0.84 });
    // the upper wall: a moulded cornice, painted coffers gone to stains, the beams' ends; the dado below the frieze: lampstone panels in raised frames
    for (let x = 0; x < W; x++) { for (let y = 0; y < 14; y++) B.px(x, y, at(Wd, y === 13 ? 0.6 : 1.4 + ((x >> 3) % 5 === 0 ? -0.5 : 0))); for (const [y, t] of [[56, 3.4], [57, 2.6], [58, 2], [59, 1], [62, 2.8], [63, 1.6], [64, Dp[0]]]) B.px(x, y, typeof t === 'number' ? at(FS, t) : t); }
    for (let x = 18; x < W; x += 64 + ((x * 7) % 3) * 8) { box(B, x, 14, 12, 8, Wd, 2); B.hline(x, x + 11, 22, Dp[0]); }
    { let x = 4, i = 0; while (x < W - 10) { const w = 38 + Math.floor(hx(i, 3, 8) * 30), ww = Math.min(w, W - 4 - x); { const pw = ww - 4, ph = yF - fy - fh - 12, py = fy + fh + 6; for (let j = 0; j < ph; j++) for (let k = 0; k < pw; k++) { const e = Math.min(j, k, ph - 1 - j, pw - 1 - k); B.px(x + k, py + j, at(FS, e === 0 ? (j === 0 || k === pw - 1 ? 3 : 1.2) : e === 1 ? (j === 1 || k === pw - 2 ? 1.4 : 2.8) : 2 + (pn(x + k, py + j, 32, 16, 9) > 0.72 ? -0.6 : 0))); } } x += w; i++; } }
    for (let x = 0; x < W; x++) { B.px(x, fy + fh + 1, at(FS, 3.4)); B.px(x, fy + fh + 2, at(FS, 2.4)); B.px(x, fy + fh + 3, Dp[0]); B.px(x, yF - 5, at(FS, 3)); }
    // pilasters: a fluted one with a capital, a plain one rebuilt in rough stone; a doorway 64 tall
    { const px = 146; dressed(B, px, 50, 16, yF - 50, { b: 2.8, seed: 3 }); for (let y = 66; y < yF - 8; y++) for (const fx of [px + 4, px + 8, px + 12]) B.px(fx, y, at(FS, 1.6)); for (let y = 44; y < 56; y++) B.hline(px - 3 - (y < 48 ? 2 : 0), px + 18 + (y < 48 ? 2 : 0), y, at(FS, y < 46 ? 3.6 : 2.4 - (y > 53 ? 1 : 0))); }
    { const px = 398; grit(B, px, 52, px + 18, yF, { ref: yF, b: 2.6, seed: 9, bmin: 8, bmax: 18 }); for (let y = 46; y < 54; y++) B.hline(px - 2, px + 19, y, at(FS, y < 48 ? 3.4 : 2.2)); }
    { const cx = 286, hw = 16, ins = archHole(cx, yF - 66 + hw, hw, yF); opening(B, ins, cx - hw, yF - 66, cx + hw, yF, {}); arch(B, cx, yF - 66 + hw, hw, hw + 8, { b: 2.8, vw: 8, seed: 11 }); impost(B, cx - hw - 8, yF - 66 + hw, 8); impost(B, cx + hw, yF - 66 + hw, 8); }
    // the restorers' trestle: two A-legs and a plank under part of the frieze, a bucket, a brush on the plank
    { const tx = 40, tw = 74, ty = yF - 54; for (const lx of [tx + 6, tx + tw - 10]) { member(B, lx - 6, yF, lx, ty + 3, 2, Wd, 2.2, {}); member(B, lx + 6, yF, lx, ty + 3, 2, Wd, 1.8, {}); B.hline(lx - 3, lx + 3, yF - 20, at(Wd, 2.4)); }
      beam(B, tx - 4, tx + tw + 4, ty, 4, { b: 2.6 }); for (let y = ty - 8; y < ty; y++) { const q = (y - ty + 8) / 8, hw2 = 4 + q; for (let x = Math.round(tx + 30 - hw2); x < tx + 30 + hw2; x++) B.px(x, y, at(Wd, 2 + (x > tx + 31 ? 1 : 0))); } B.hline(tx + 25, tx + 35, ty - 9, at(Ir, 2));
      B.rect(tx + 48, ty - 2, 9, 2, at(Wd, 3)); B.rect(tx + 57, ty - 2, 3, 2, at(Rb, 2)); }
    { const lx = 222; member(B, lx, 36, lx + 10, 36, 2, Ir, 2.4, {}); lantern(B, lx + 10, 38, {}); } });
  ctx.layer(0.08, (B) => floorBand(B, yF, H, { kind: 'flags', seed: 17 })); });

// ---- 8: THE KENNEL RUNS: a rubble wall, two kennel bays and a timber kennel, the run's palings and its gate, a trough, the yard in section -------------------------
const kennelRuns = room(192, (ctx, H) => { const yF = H - 8, yP = yF - 40;
  // the runs' lean-to roof seen from under its eave: the slates' undersides on battens, rafters to a wall plate, the fascia and its iron gutter on brackets
  ctx.layer(0.3, (B) => { for (let y = 0; y < 62; y++) for (let x = 0; x < W; x++) B.px(x, y, (y % 6) === 5 ? at(Wd, 1.6) : at(St, 1.2 + ((x + Math.floor(y / 6) * 11) % 17 === 0 ? -0.8 : 0) - (y < 10 ? 0.5 : 0)));
    let x = 6, i = 0; while (x < W - 8) { member(B, x, 0, x + 2, 40, 6, Wd, 1.8, { grain: true, seed: i }); x += 34 + Math.floor(hx(i++, 2, 7) * 22); }
    beam(B, 0, W, 38, 8, { b: 2.2, seed: 4 }); for (let x2 = 0; x2 < W; x2++) { B.px(x2, 46, at(Ir, 3)); B.px(x2, 47, at(Ir, 2)); B.px(x2, 48, at(Ir, 1)); } for (let x2 = 14; x2 < W; x2 += 58 + (x2 % 3) * 9) B.vline(x2, 44, 49, at(Ir, 3)); });
  ctx.layer(0.18, (B) => { rubble(B, 0, 52, W, yF, { period: W, seed: 41, b: 2.6 }); for (let x = 0; x < W; x++) for (let y = 52; y < 58; y++) B.px(x, y, y < 55 ? Dp[0] : at(Dp, 1));
    K.kennelBay(B, 70, yF, 52, 72, { seed: 3, ph: 0.1, palings: false }); K.kennelBay(B, 334, yF, 40, 60, { seed: 9, bowl: false, palings: false, straw: 10 });
    // a timber kennel against the wall: a boarded box with a pent roof and a round-topped hole, a chain from it
    { const kx = 186, kw = 48, kh = 40, yk = yF - 3; for (let y = yk - kh; y < yk; y++) for (let x = kx; x < kx + kw; x++) B.px(x, y, at(Wd, 1.8 + ((y - (yk - kh)) % 6 === 5 ? -1 : 0) + (x > kx + kw - 4 ? 0.8 : 0)));
      for (let x = kx - 4; x < kx + kw + 4; x++) { const y = yk - kh - 6 + Math.round((x - kx) * 0.12); for (let k = 0; k < 4; k++) B.px(x, y + k, at(St, k === 0 ? 3 : 2 - (k === 3 ? 1 : 0))); }
      const ins = archHole(kx + 18, yk - 20 + 8, 8, yk); for (let y = yk - 22; y < yk; y++) for (let x = kx + 10; x < kx + 26; x++) if (ins(x, y)) B.px(x, y, Dp[0]); chainS(B, kx + 30, yk - 10, kx + 52, yk - 1, 4, { b: 2 }); box(B, kx - 2, yk, kw + 4, 3, Wd, 1.4); }
    // the trough: a stone trough on two blocks, a pump's spout over it from the wall
    { const tx = 410; dressed(B, tx, yF - 16, 48, 12, { b: 2.4, seed: 4 }); jointBox(B, tx, yF - 16, 48, 12); B.hline(tx + 2, tx + 45, yF - 15, Dp[0]); B.hline(tx + 2, tx + 45, yF - 14, at(Wt, 1)); for (const bx of [tx + 4, tx + 38]) box(B, bx, yF - 4, 6, 4, FS, 2); member(B, tx + 24, yF - 44, tx + 30, yF - 30, 3, Ir, 2.2, {}); B.rect(tx + 20, yF - 46, 8, 4, at(Ir, 2)); } });
  // the run's palings across the front (a top rail, a mid rail), its gate stood open on its hinges, the yard: cobbles in section with straw
  ctx.layer(0.06, (B) => { const gx0 = 250, gx1 = 282; for (let x = 0; x < W; x++) { if (x >= gx0 && x < gx1) continue; const xi = x % 8; if (xi < 2) { for (let y = yP; y < yF; y++) B.px(x, y, at(Ir, 2 + (xi === 1 ? 1 : 0))); B.px(x, yP - 1, at(Ir, 3)); if (xi === 0) B.px(x, yP - 2, at(Ir, 3)); } }
    for (const ry of [yP + 3, yF - 12]) for (let x = 0; x < W; x++) { if (x >= gx0 && x < gx1) continue; B.px(x, ry, at(Ir, 3)); B.px(x, ry + 1, at(Ir, 1)); } for (const x of [gx0 - 4, gx1]) cylV(B, x, yP - 6, yF, 4, Ir, 2.2);
    for (let y = yP; y < yF; y++) for (let x = gx1 + 4; x < gx1 + 14; x++) if ((x - gx1) % 3 === 0 || y === yP + 2 || y === yF - 6) B.px(x, y, at(Ir, 2.6));
    for (let y = yF; y < H; y++) for (let x = 0; x < W; x++) { const d = y - yF; B.px(x, y, at(CY, d === 0 ? 2 : 1)); } for (let x = 0; x < W;) { const w = 5 + Math.floor(hx(x, 1, 5) * 4); for (let i = 0; i < w - 1; i++) { B.px(x + i, yF, at(GR, 3)); B.px(x + i, yF + 1, at(GR, i < w - 2 ? 2 : 1)); B.px(x + i, yF + 2, at(GR, 1)); } x += w; }
    straw(B, 20, 140, yF, 3, { b: 1.8, seed: 9 }); straw(B, 300, 380, yF, 3, { b: 1.8, seed: 10 }); }); });

// ---- 9: THE WAGON SHED from inside: two king-post trusses, weatherboarded walls, a beast wagon and a second one's fore-carriage, a spare wheel, a jack --------------
const wagonShedIn = room(224, (ctx, H) => { const yF = H - 6, yT = 70;
  // the walls: weatherboards (lapped horizontal boards, each with its lit lower edge), the roof boards on rafters and purlins above the tie beams
  ctx.layer(0.34, (B) => { for (let y = 0; y < yF; y++) for (let x = 0; x < W; x++) { const k = Math.floor((y - yT) / 9), d = pmod(y - yT, 9); B.px(x, y, y < yT ? at(Wd, 1 + (pmod(x - Math.round(y * 0.9), 22) === 0 ? -1 : 0) + (y > yT - 6 ? -0.6 : 0)) : at(Wd, 1.5 + (d === 8 ? 1 : d === 0 ? -1 : 0) + (hx(x >> 4, k, 3) > 0.8 ? 0.4 : 0))); }
    for (const py of [20, 46]) beam(B, 0, W, py, 6, { b: 1.8, seed: py }); for (let x = 30; x < W; x += 62 + (x % 4) * 6) { B.rect(x, yT + 30, 8, 3, at(Wd, 2.4)); } });
  // the trusses (two, unlike: one whole, one with its strut split and propped), tie beam across, the posts and their braces
  ctx.layer(0.22, (B) => { beam(B, 0, W, yT, 10, { b: 2.2, seed: 5 }); for (const [cx, w, ok] of [[120, 200, true], [372, 180, false]]) { const hw = w / 2; member(B, cx - hw, yT + 2, cx, 4, 6, Wd, 2.1, { grain: true, seed: cx }); member(B, cx + hw, yT + 2, cx, 4, 6, Wd, 2.4, { grain: true, seed: cx + 1 });
      post(B, cx - 4, 4, yT + 4, 8, { b: 2.3 }); member(B, cx - 3, yT - 4, cx - hw * 0.5, yT - 34, 4, Wd, 2, { grain: true }); if (ok) member(B, cx + 3, yT - 4, cx + hw * 0.5, yT - 34, 4, Wd, 2.2, { grain: true }); else { member(B, cx + 3, yT - 4, cx + hw * 0.3, yT - 22, 4, Wd, 2.2, {}); member(B, cx + hw * 0.3 + 2, yT - 1, cx + hw * 0.3 + 3, yT - 24, 3, Wd, 1.8, {}); }
      B.rect(cx - 6, yT + 2, 12, 3, at(Ir, 2)); }
    for (const px of [20, 238, 470]) { post(B, px, yT + 6, yF, 10, { b: 2.2, seed: px }); member(B, px + 5, yT + 40, px + 30, yT + 10, 4, Wd, 2, { grain: true }); member(B, px + 5, yT + 40, px - 20, yT + 10, 4, Wd, 1.8, { grain: true }); }
    rope(B, 300, yT + 10, 300, yT + 60, 0, { b: 2 }); lantern(B, 300, yT + 60, {}); });
  // the wagon, the fore-carriage of the second (its shafts stood up against the wall), a spare wheel leant on a post, the jack; the floor: beaten earth with ruts
  ctx.layer(0.12, (B) => { K.wagon(B, 52, yF, { L: 124, seed: 7 });
    { const fx = 330; wheel(B, fx + 20, yF - 15, 15, { n: 10, seed: 3 }); box(B, fx + 6, yF - 36, 30, 6, Wd, 1.8); member(B, fx + 30, yF - 32, fx + 64, yF - 150, 3, Wd, 2, { grain: true }); member(B, fx + 24, yF - 32, fx + 50, yF - 152, 3, Wd, 1.8, { grain: true }); for (const t of [0.35, 0.7]) member(B, fx + 27 + 26 * t, yF - 32 - 118 * t, fx + 30 + 34 * t, yF - 32 - 118 * t, 2, Wd, 2.4, {}); }
    wheel(B, 454, yF - 20, 19, { n: 12, seed: 9, ph: 0.6 });
    { const jx = 214; member(B, jx, yF, jx + 4, yF - 22, 4, Wd, 2.2, {}); member(B, jx + 4, yF - 22, jx + 22, yF - 12, 3, Wd, 2.4, {}); B.rect(jx - 4, yF - 3, 14, 3, at(Wd, 1.6)); }
    for (let y = yF; y < H; y++) for (let x = 0; x < W; x++) { const d = y - yF, rut = (pmod(x - 60, 140) < 6 || pmod(x - 92, 140) < 5) && d < 2; B.px(x, y, at(CY, rut ? 0.6 : d === 0 ? 2 : 1.2 + (hx(x >> 1, y, 4) > 0.85 ? -0.6 : 0))); } }); });

// a SACK of feed stood on its base: a flat-bottomed body bulging to its shoulders, the mouth gathered and tied into a neck with two ears, creases down it; hessian
function sack(B, cx, yb, w, h, lean = 0) { for (let y = yb - h; y < yb; y++) { const q = (y - (yb - h)) / h, hw = q < 0.14 ? w * (0.2 + q * 0.6) / 2 : q < 0.2 ? w * 0.14 : q < 0.42 ? w * (0.2 + (q - 0.2) / 0.22 * 0.78) / 2 : w * (0.49 + 0.04 * Math.sin((q - 0.42) / 0.58 * Math.PI)), ox = lean * (1 - q);
    for (let x = Math.round(cx + ox - hw); x < cx + ox + hw; x++) { const u = (x + 0.5 - cx - ox) / hw; let t = 1.8 + (u > 0.45 ? 1 : u < -0.55 ? -1 : 0) + (q > 0.93 ? -0.8 : 0); if (q > 0.45 && Math.abs(u - 0.15 + Math.sin(q * 9) * 0.05) < 0.06) t -= 0.8; if (q >= 0.14 && q < 0.2) t = 0.8; B.px(x, y, at(Rb, t)); } } }

// ---- 10: THE HAYLOFT over the feed store: a timber frame with wattle-and-daub panels, the loft floor in section, hay and bales above, sacks and bins below ----------
// a HEAP of loose hay on the loft floor (x0..x1, may run past the wrap): solid clumps of three values (the lit straw upper right, the
// body, a mauve shade lower left), stalk ends only along the lit upper-right rims, a dark under-edge where it sits on the boards
function hayHeap(B, x0, x1, yb, hmax, sd) { const env = (x) => hmax * Math.pow(Math.max(0, Math.sin(Math.PI * (x - x0) / (x1 - x0))), 0.8);
  for (let x = x0; x < x1; x++) { const t = Math.round(yb - env(x) * 0.8); for (let y = t; y < yb; y++) B.px(x, y, y > yb - 3 ? Gb[0] : at(Rb, 2)); }
  const cl = [], n = Math.round((x1 - x0) * hmax / 70); for (let k = 0; k < n; k++) { const x = x0 + 4 + hash(k, 1, sd) * (x1 - x0 - 8), e = env(x); if (e < 6) continue;
    const t = yb - e, y = t + 4 + Math.pow(hash(k, 2, sd), 0.8) * (yb - t - 8); cl.push([x, y, 6 + Math.floor(hash(k, 3, sd) * 6), 4 + Math.floor(hash(k, 4, sd) * 4)]); }
  cl.sort((a, b) => a[1] - b[1]);
  for (const [cx, cy, rx, ry] of cl) { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const u = (x - cx) / rx, v = (y - cy) / ry, d = u * u + v * v;
      if (d > 1 - 0.35 * hash(x >> 1, y >> 1, sd + 7) || y >= yb - 2) continue; const l = u * 0.65 - v * 0.75; B.px(x, y, l > 0.36 ? at(Rb, 3) : l < -0.42 ? Gb[0] : at(Rb, 2)); }
    for (let k = 0; k < 3; k++) { const a = -0.2 - hash(cx, k, sd) * 1.2, sx = cx + Math.cos(a) * rx * 0.95, sy = cy + Math.sin(a) * ry * 0.95, n = 2 + Math.floor(hash(cy, k, sd) * 3);
      for (let i = 1; i <= n; i++) B.px(sx + Math.cos(a) * i * 0.8 + i * 0.4, sy + Math.sin(a) * i * 0.8, i === n ? at(Gb, 2) : at(Rb, 3)); } }
  for (let x = x0; x < x1; x++) if (env(x) > 2) { B.px(x, yb - 1, Hl[1]); B.px(x, yb - 2, Gb[0]); } }
// a BALE: tan straw packed square, its top edge lit, the east end a step lighter, two dark ties round it, a dark foot
function bale(B, bx, by, bw, bh) { for (let y = by; y < by + bh; y++) for (let x = bx; x < bx + bw; x++) { const v = y - by, u = x - bx;
    B.px(x, y, v === 0 ? at(Gb, 3) : v === bh - 1 ? Gb[0] : u >= bw - 2 ? at(Gb, 2) : u === 0 ? at(Rb, 2) : v % 5 === 4 && hash(x >> 2, y, bx) < 0.5 ? at(Gb, 2) : at(Rb, 3)); }
  for (const tx of [bx + Math.round(bw * 0.28), bx + Math.round(bw * 0.7)]) for (let y = by; y < by + bh; y++) { B.px(tx, y, Hl[1]); B.px(tx + 1, y, Hl[1]); } }
const hayloft = room(240, (ctx, H) => { const yF = H - 6, yL = 112;
  // the frame: posts, rails and braces of oak, the panels between them daubed clay over wattle (cracked through in places to the wattle), a loft door open on the night
  ctx.layer(0.3, (B) => { const posts = [6, 74, 150, 236, 318, 402, 470], rails = [36, 72, yL + 16, yL + 58]; for (let y = 0; y < yF; y++) for (let x = 0; x < W; x++) B.px(x, y, at(CY, 2.6 + (pn(x, y, 32, 16, 4) > 0.7 ? -0.7 : 0) + (pn(x, y, 8, 8, 5) > 0.85 ? -0.6 : 0)));
    for (let y = 0; y < yF; y++) for (let x = 0; x < W; x++) { const c = pn(x, y, 16, 8, 9); if (c > 0.9) { const wt = (pmod(x, 5) === 0) || (pmod(y + (x >> 2), 4) === 0); B.px(x, y, wt ? at(Wd, 2) : at(Dp, 1)); } }
    for (const ry of rails) beam(B, 0, W, ry, 6, { b: 1.8, seed: ry }); for (const px of posts) post(B, px, 0, yF, 9, { b: 2, seed: px });
    for (const [px, s, y0] of [[74, 1, 36], [236, -1, 36], [402, 1, yL + 16], [150, 1, yL + 22]]) member(B, px + 4, y0 + 34, px + 4 + s * 36, y0 + 4, 5, Wd, 1.9, { grain: true, seed: px });
    { const dx = 340, dw = 44, dy = 12; nightSky(B, dx, dy, dx + dw, dy + 58, { top: 1.4, bot: 3 }); for (let y = dy; y < dy + 58; y++) for (let x = dx + dw; x < dx + dw + 9; x++) B.px(x, y, at(Wd, 1.4 + ((x - dx) % 5 === 4 ? -1 : 0))); box(B, dx - 3, dy - 4, dw + 6, 4, Wd, 2.4); member(B, dx + dw / 2, dy - 4, dx + dw / 2, dy - 12, 6, Wd, 2.2, {}); } });
  // the loft floor in section (boards over joists seen end-on), the hay heaped above it with bales stacked, a fork; the ladder up through its hatch
  ctx.layer(0.16, (B) => { for (let x = 0; x < W; x++) { for (let y = yL; y < yL + 4; y++) B.px(x, y, at(Wd, y === yL ? 3.4 : y === yL + 3 ? 1.2 : 2.4)); for (let y = yL + 4; y < yL + 14; y++) B.px(x, y, pmod(x - 6, 26) < 9 ? at(Wd, 1.8 + (pmod(x - 6, 26) === 8 ? 1 : 0)) : Dp[0]); }
    hayHeap(B, -40, 240, yL, 64, 3); hayHeap(B, 380, 470, yL, 26, 4);
    for (const [bx, by, bw, bh] of [[252, yL - 20, 40, 20], [292, yL - 20, 36, 20], [266, yL - 40, 42, 20]]) bale(B, bx, by, bw, bh);
    member(B, 214, yL - 2, 236, yL - 70, 2, Wd, 2.6, {}); for (const dx of [-3, 0, 3]) member(B, 236 + dx, yL - 70, 238 + dx * 1.3, yL - 84, 1, Ir, 3, {});
    { const lx = 140, lw = 18; for (const sx of [lx, lx + lw]) member(B, sx, yF, sx + 6, yL - 24, 3, Wd, 2.2 + (sx > lx ? 0.4 : 0), {}); for (let k = 1; k < 13; k++) { const t = k / 13, y = Math.round(yF - (yF - yL + 24) * t), x0 = Math.round(lx + 6 * t); B.hline(x0 + 2, x0 + lw - 1, y, at(Wd, 3)); B.hline(x0 + 2, x0 + lw - 1, y + 1, at(Wd, 1.4)); } } });
  // the feed store: sacks slumped in a heap, a corn bin (open, a scoop in it), a steelyard hung from the floor's joist, a barrow; the floor: flags in section
  ctx.layer(0.08, (B) => { for (const [sx, sw, sh, yb, lean] of [[24, 24, 34, yF, -2], [50, 22, 30, yF, 3], [78, 24, 26, yF, 0], [440, 26, 36, yF, 2], [466, 20, 22, yF, -4]]) sack(B, sx, yb, sw, sh, lean);
    { const bx = 196, bw = 50, bh = 30; for (let y = yF - bh; y < yF; y++) for (let x = bx; x < bx + bw; x++) B.px(x, y, at(Wd, 1.8 + ((x - bx) % 12 === 0 ? -1 : 0) + (x > bx + bw - 3 ? 1 : 0))); B.hline(bx - 1, bx + bw, yF - bh, at(Wd, 3.2)); B.hline(bx + 2, bx + bw - 3, yF - bh + 1, at(Rb, 2)); member(B, bx + 20, yF - bh + 2, bx + 40, yF - bh - 12, 2, Wd, 2.6, {}); }
    { const sx = 330; chain(B, sx, yL + 14, yL + 40, { b: 2 }); member(B, sx - 20, yL + 42, sx + 34, yL + 38, 2, Ir, 2.6, {}); chain(B, sx - 16, yL + 42, yL + 62, { b: 2 }); B.ell(sx - 16, yL + 66, 7, 3, at(Ir, 2)); B.ell(sx + 30, yL + 44, 4, 4, at(Ir, 1.6)); }
    { const bx = 360; box(B, bx, yF - 14, 34, 10, Wd, 2); B.ell(bx + 30, yF - 5, 5, 5, at(Ir, 2)); member(B, bx, yF - 12, bx - 16, yF - 4, 2, Wd, 2.4, {}); }
    floorBand(B, yF, H, { kind: 'flags', seed: 23 }); }); });

export const ITEMS = [
  { k: 'par_aviary_hall', title: 'the aviary hall: iron and glass, mesh flights, perch trees, a basin', paint: aviaryHall },
  { k: 'par_fresco_hall', title: 'the fresco hall: the painted beast procession, pilasters, a doorway, the restorers\' trestle', paint: frescoHall },
  { k: 'par_kennel_runs', title: 'the kennel runs: rubble wall, two kennel bays and a timber kennel, the palings and gate, a trough', paint: kennelRuns },
  { k: 'par_wagon_shed', title: 'the wagon shed inside: trusses, weatherboards, a beast wagon, a fore-carriage, a spare wheel', paint: wagonShedIn },
  { k: 'par_hayloft', title: 'the hayloft over the feed store: wattle-and-daub frame, the loft floor in section, hay and sacks', paint: hayloft },
];

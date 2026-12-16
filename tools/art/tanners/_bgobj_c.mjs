// Tanners' Steps bgobj, part C (roster in _bgobj_a.mjs): the cistern tower, the Steps' gate, the culvert outfall.
import * as K from './_bgobj_kit.mjs';
const { mk, Cv, at, hash, St, Ls, Dp, Wd, Ir, Wt, Cp, Lm, DYE, rubble, quoins, coping, weep, terrace, flight, door, post, beam, crookLantern, fall, rim } = K;

// a stone vat: dressed kerb blocks with a lit lip, the liquor's skin just showing over it, dye run down its face
function vat(T, x0, x1, yb, h, D, sd) { for (let y = yb - h; y < yb; y++) for (let x = x0; x < x1; x++) { const j = y - (yb - h), blk = Math.floor((x - x0 + (j > h / 2 ? 9 : 0)) / 18), lx = (x - x0 + (j > h / 2 ? 9 : 0)) % 18;
    T.px(x, y, j === 0 ? Ls[5] : j === 1 ? Ls[4] : j === 2 ? Ls[1] : lx === 0 || j === Math.round(h / 2) ? Ls[1] : y === yb - 1 ? Ls[1] : at(Ls, 2.7 + (hash(blk, j > h / 2 ? 1 : 0, sd) > 0.6 ? 0.4 : 0) + (lx === 17 || x === x1 - 1 ? 0.7 : 0))); }
  T.hline(x0 + 3, x1 - 4, yb - h - 1, D[1]); T.hline(x0 + 5, x1 - 6, yb - h - 2, D[0]);
  for (let k = 0; k < 3; k++) { const dx = x0 + 6 + Math.floor(hash(k, 1, sd) * (x1 - x0 - 12)), l = 5 + Math.floor(hash(k, 2, sd) * 10); for (let j = 3; j < 3 + l; j++) { T.px(dx, yb - h + j, j < 3 + l * 0.6 ? D[1] : D[0]); if (j < 3 + l * 0.4) T.px(dx + 1, yb - h + j, D[0]); } } }

// the cistern tower: a tower dark with old lime-wash, an arched door and two slits, three corbel courses carrying the stone cistern (rough blocks, a lead-capped
// coping and an overflow weeping down the tower); a lead pipe out to the launder head, the launder (planked trough, iron straps) on two trestles, pouring into a vat
const cisternTower = () => mk(320, 350, (T, W, H) => { const yb = H - 1, t0 = 34, t1 = 120, tt = yb - 232, c0 = t0 - 14, c1 = t1 + 14, cb = tt - 10, ct = cb - 54;
  rubble(T, t0, tt, t1, yb, { ref: yb, seed: 41, base: 2.2 }); K.wash(T, t0, tt, t1, yb, { seed: 41 });
  door(T, (t0 + t1) >> 1, yb, { kind: 'arch', stoop: { h: 4, d: 9 } });
  for (const sy of [yb - 152, yb - 204]) { const sx = ((t0 + t1) >> 1) - 3; T.rect(sx - 3, sy - 3, 12, 26, (x, y) => at(Ls, y === sy - 3 ? 4.4 : x > sx + 6 ? 3.6 : 3)); T.rect(sx, sy, 6, 20, (x, y) => at(Dp, 0.2 + (y - sy) / 40)); }
  // three corbel courses, each a row of blocks stepping out
  for (let c = 0; c < 3; c++) { const y1 = tt - c * 4 + (c ? 0 : 0), ext = 4 + c * 4; for (let x = t0 - ext; x < t1 + ext; x++) for (let y = y1 - 4; y < y1; y++) { const lx = (x - t0 + ext + c * 3) % 8; T.px(x, y, y === y1 - 4 ? Ls[5] : lx === 0 ? Ls[1] : y === y1 - 1 ? Ls[1] : at(Ls, 3.1 + (x > t1 + ext - 3 ? 0.6 : 0))); } }
  rubble(T, c0, ct, c1, cb, { ref: cb, seed: 43, base: 2.5 }); quoins(T, c0, ct, cb, 1); quoins(T, c1 - 1, ct, cb, -1);
  for (let x = c0 - 2; x < c1 + 2; x++) for (let y = ct - 6; y < ct; y++) T.px(x, y, y === ct - 6 ? St[5] : y === ct - 5 ? St[4] : y === ct - 1 ? Dp[0] : at(St, 3 + (x > c1 - 2 ? 0.8 : 0) + ((x - c0) % 22 === 0 ? -1 : 0)));
  for (let x = c0 + 4; x < c1 - 4; x += 10) { T.vline(x, ct - 14, ct - 7, Ir[2]); T.px(x + 1, ct - 14, Ir[4]); } T.hline(c0 + 2, c1 - 3, ct - 15, Ir[3]); T.hline(c0 + 2, c1 - 3, ct - 14, Ir[1]);
  // the overflow on the left, its wet run down the tower face
  T.rect(c0 - 8, ct + 12, 10, 3, St[3]); T.hline(c0 - 8, c0 + 1, ct + 12, St[5]); for (let j = 0; j < 22; j++) T.px(c0 - 7 + (j > 12 ? 1 : 0), ct + 15 + j, j % 4 === 3 ? Wt[2] : Wt[3]);
  weep(T, t0 + 10, cb + 30, 70, [Wt[1], Wt[2], Wt[3]], { seed: 4 });
  // the lead pipe to the launder head; the launder sloping down on its trestles; the spout pouring into the vat
  const ly0 = cb - 20, lx0 = c1 + 4, lx1 = 272, ly1 = yb - 120; T.rect(c1, ly0 - 2, 8, 5, (x, y) => at(St, y === ly0 - 2 ? 4.6 : 3)); T.rect(lx0, ly0 - 8, 10, 14, (x, y) => at(Wd, y === ly0 - 8 ? 3 : x > lx0 + 7 ? 2.4 : 1.6));
  const ly = (x) => ly0 + (ly1 - ly0) * (x - lx0) / (lx1 - lx0);
  for (let x = lx0 + 10; x <= lx1; x++) { const y = Math.round(ly(x)); for (let j = -9; j <= 0; j++) T.px(x, y + j, j === -9 ? Wd[3] : j === -8 ? Wt[2] : j === 0 ? Wd[0] : (x - lx0) % 26 < 2 ? Ir[j === -7 ? 4 : 2] : at(Wd, 1.4 + (j === -7 ? 0.6 : 0) + (j === -3 ? -0.4 : 0))); }
  for (const tx of [176, 236]) { const y = Math.round(ly(tx)) + 1, ty = y + Math.round((yb - y) * 0.55);
    for (const [sg, b] of [[-1, 1.5], [1, 1.9]]) for (let yy = y; yy <= yb; yy++) { const xx = Math.round(tx + sg * (2 + 10 * (yy - y) / (yb - y))); for (let k = 0; k < 4; k++) T.px(sg < 0 ? xx - k : xx + k, yy, at(Wd, b + (k === (sg < 0 ? 0 : 3) ? 0.7 : k === (sg < 0 ? 3 : 0) ? -0.6 : 0))); }
    beam(T, tx - 14, ty, tx + 14, ty + 4, { b: 1.7 }); T.seg(tx - 9, ty + 4, tx + 10, yb - 4, (j) => at(Wd, j ? 1.3 : 2), 2); T.seg(tx + 9, ty + 4, tx - 10, yb - 4, (j) => at(Wd, j ? 1.3 : 2), 2); T.rect(tx - 6, y - 1, 13, 3, at(Wd, 2)); }
  vat(T, 248, 314, yb, 40, DYE.woad, 7); vat(T, 184, 232, yb, 30, DYE.madder, 9);
  fall(T, lx1 - 2, lx1 + 3, Math.round(ly(lx1)) - 3, yb - 42, [Wt[1], Wt[2], Wt[3]], { seed: 3 }); for (let k = 0; k < 4; k++) T.rect(lx1 - 6 + k * 3, yb - 44 - (k & 1), 3, 2, at(Wt, 3));
  rim(T, 0, 0, W, H); });

// the Steps' gate: a flight of seven (rise 16) climbing left to right, running CLEAR under a rampant arch of grey gritstone; the arch's piers stop at their
// imposts (a moulded band on a two-course corbel) 92 over the highest tread beneath and are carried on the set-back wing walls of the gate passage, two steps
// darker, which run on either side as the flight's parapets; voussoirs radial to the curve, a raking parapet over the spandrel, pier caps; a Watch lantern on its crook
const stepsGate = () => mk(390, 320, (T, W, H) => { const yb = H - 1, xa = 12, xb = 380, n = 7, go = (xb - xa) / n, tread = (x) => yb - 16 * (Math.min(n - 1, Math.max(0, Math.floor((x - xa) / go))) + 1);
  const pL0 = 116, pL1 = 146, pR0 = 240, pR1 = 270, hi = (a, b) => { let m = 1e9; for (let x = a; x < b; x++) m = Math.min(m, tread(x)); return m; }, impL = hi(pL0 - 3, pL1 + 3) - 92, impR = hi(pR0 - 3, pR1 + 3) - 92;
  const yL = impL - 13, yR = impR - 13, rise = 16, ring = 13, G = new Cv(W, H); rubble(G, 0, 0, W, yb + 1, { ref: yb, seed: 51, base: 2.9, R: St, R2: Ls, cool: 0.15 });
  const P = (t) => [pL1 + (pR0 - pL1) * t, yL + (yR - yL) * t - rise * Math.sin(Math.PI * t)], pts = []; for (let i = 0; i <= 240; i++) pts.push(P(i / 240));
  const intra = (x) => { const t = (x - pL1) / (pR0 - pL1); return P(Math.max(0, Math.min(1, t)))[1]; }, par = (x) => yL - 44 + (yR - yL) * (x - pL0) / (pR1 - pL0);
  // the set-back walls: the flight's parapets outside the gate (44 over the treads, coped), and inside it the passage wall up to the vault, two steps down
  for (let x = xa + 8; x < xb - 6; x++) { const t = tread(x), inG = x >= pL0 - 6 && x < pR1 + 6, top = inG ? Math.round(x < pL1 ? impL - 6 : x >= pR0 ? impR - 6 : intra(x)) : t - 44;
    for (let y = top; y < t; y++) T.px(x, y, K.lit(G.get(x, y), inG && y < top + 5 ? -3 : -2)); if (!inG) coping(T, x, x + 1, t - 48, 4, { base: 1.6, R: St }); }
  flight(T, xa, yb, xb, yb - 16 * n, { rise: 16, rail: false, seed: 6 });
  // the gate's face above the imposts: piers, spandrel and the opening under the intrados
  for (let x = pL0; x < pR1; x++) { const bot = x < pL1 ? impL - 13 : x >= pR0 ? impR - 13 : Math.ceil(intra(x)); for (let y = Math.round(par(x)); y < bot; y++) T.px(x, y, G.get(x, y)); }
  quoins(T, pL0, Math.round(par(pL0)), impL - 13, 1, { R: St, base: 3.4 }); quoins(T, pR1 - 1, Math.round(par(pR1 - 1)), impR - 13, -1, { R: St, base: 3.4 });
  // the imposts: a moulded band (lit top, face, drip shadow) over a two-course corbel stepping back into the wall: the piers END here
  for (const [x0, x1, im] of [[pL0, pL1, impL], [pR0, pR1, impR]]) { for (let y = im - 13; y < im - 8; y++) for (let x = x0 - 2; x < x1 + 2; x++) T.px(x, y, y === im - 13 ? St[5] : y === im - 9 ? St[1] : at(St, 3.3 + (x >= x1 ? 0.7 : 0)));
    for (let c = 0; c < 2; c++) for (let y = im - 8 + c * 4; y < im - 4 + c * 4; y++) for (let x = x0 + 3 + c * 4; x < x1 - 3 - c * 4; x++) T.px(x, y, y === im - 5 + c * 4 ? St[1] : at(St, 2.8 + (x >= x1 - 5 - c * 4 ? 0.6 : 0) + (y === im - 8 + c * 4 ? 0.5 : 0))); }
  // the voussoirs: every pixel above the intrados within the ring takes the block of its nearest curve point; radial joints; lit where the ring faces the moon
  const nv = 13; for (let x = pL1 - ring - 2; x < pR0 + ring + 2; x++) for (let y = Math.round(Math.min(yL, yR) - rise - ring - 2); y < Math.max(yL, yR) + 2; y++) { let best = 1e9, bt = 0; for (let i = 0; i < pts.length; i++) { const d = (pts[i][0] - x - 0.5) ** 2 + (pts[i][1] - y - 0.5) ** 2; if (d < best) { best = d; bt = i / 240; } }
    const d = Math.sqrt(best), py = P(bt)[1]; if (y + 0.5 > py || d > ring) continue; if (bt <= 0 && x < pL1 - 0.5) continue; if (bt >= 1 && x >= pR0) continue;
    const k = bt * nv, seam = Math.abs(k - Math.round(k)) < 0.09 * (ring / Math.max(1, d + 2)) || d > ring - 1, key = Math.floor(k) === Math.floor(nv / 2);
    T.px(x, y, seam ? St[1] : at(St, 3.4 + (Math.floor(k) & 1 ? 0.4 : -0.1) + (key ? 0.6 : 0) + (d < 1.5 ? 0.9 : 0) + (bt > 0.55 ? 0.3 : 0))); }
  // parapet coping and the pier caps
  for (let x = pL0 - 3; x < pR1 + 3; x++) coping(T, x, x + 1, Math.round(par(Math.max(pL0, Math.min(pR1 - 1, x)))) - 5, 5, { base: 3, R: St });
  for (const [x0, x1] of [[pL0 - 3, pL1 + 3], [pR0 - 3, pR1 + 3]]) { const yt = Math.round(par((x0 + x1) / 2)) - 14; for (let y = yt; y < yt + 10; y++) for (let x = x0; x < x1; x++) T.px(x, y, y === yt ? St[5] : y === yt + 9 ? St[1] : at(St, 3.3 + (x > x1 - 3 ? 0.7 : 0) + (y < yt + 3 ? 0.4 : 0)));
    T.poly([[x0 + 2, yt], [(x0 + x1) / 2, yt - 9], [x1 - 2, yt]], (x) => at(St, x > (x0 + x1) / 2 ? 4.4 : 3.2)); }
  const ylb = tread(pR1 + 30) - 92; if (ylb - 22 > impR - 13) throw new Error('steps gate: the crook would hang below the impost'); crookLantern(T, pR1, ylb, { side: 1, reach: 18 });
  rim(T, 0, 0, W, H);
  for (let x = pL0 - 3; x < pR1 + 3; x++) { const top = x < pL1 + 2 ? impL : x >= pR0 - 2 ? impR : intra(x); if (tread(x) - top < 86) throw new Error(`steps gate: only ${(tread(x) - top).toFixed(0)} clear at ${x}`); } });

// the culvert outfall: the terrace wall (weeping, a wet tide under the mouth) with the arched mouth at its foot pouring spent murrey liquor in hard bands onto the apron
// and into the kerbed channel; the flight up beside it to the coping, an iron rail along the top; one design with the par_culvert strip
const culvertOutfall = () => mk(372, 230, (T, W, H) => { const yb = H - 1, wt = yb - 112, cx = 116, aw = 58, ah = 52, inv = yb - 30;
  terrace(T, 0, 262, wt, yb, { seed: 61, wstep: 52, wo: 26, wq: 0.42, dyes: ['madder', 'woad', 'weld', 'murrey'] });
  const hw = aw / 2, sp = inv - ah + hw;
  for (let y = inv - ah - 12; y < inv; y++) for (let x = Math.round(cx - hw - 12); x < cx + hw + 12; x++) { const dx = x + 0.5 - cx, dy = sp - y, r = Math.hypot(dx, dy), inA = dy > 0 ? r <= hw : Math.abs(dx) <= hw, ringA = dy > 0 ? r <= hw + 11 : Math.abs(dx) <= hw + 7;
    if (inA) T.px(x, y, at(Dp, 0.1 + (y - (inv - ah)) / ah * 0.6)); else if (ringA) { const ang = Math.atan2(dx, dy), k = Math.round(ang * (hw + 5) / 7), seam = Math.abs(ang * (hw + 5) / 7 - k) < 0.11 || r > hw + 10; T.px(x, y, seam ? Ls[1] : at(Ls, 3.1 + (k & 1 ? 0.5 : -0.2) + (dx > hw * 0.4 ? 0.5 : 0) + (r < hw + 1.5 ? 0.6 : 0))); } }
  T.rect(Math.round(cx - hw - 6), inv, aw + 12, 4, (x, y) => (y === inv ? Ls[5] : y === inv + 1 ? Ls[4] : Ls[2]));
  const MU = [K.CPo[0], K.CPo[1], K.CPo[2]]; for (let x = Math.round(cx - hw + 1); x < cx + hw - 1; x++) for (let y = inv - 5; y < inv; y++) T.px(x, y, y === inv - 5 ? MU[1] : MU[0]);
  fall(T, Math.round(cx - hw * 0.42), Math.round(cx + hw * 0.42), inv - 4, yb - 9, MU, { seed: 5, taper: 7 });
  // the channel kerb at the foot, liquor in it, a scum of 2..3 px clusters where the fall strikes
  for (let x = cx - 74; x < cx + 80; x++) for (let y = yb - 9; y < yb; y++) { const j = y - (yb - 9); T.px(x, y, j === 0 ? MU[1] : j === 1 ? MU[0] : j === 2 ? Ls[5] : j === 3 ? Ls[4] : (x - cx + 74) % 20 === 0 ? Ls[1] : at(Ls, 2.6 + (x > cx + 76 ? 0.6 : 0))); }
  for (let x = cx - 18; x < cx + 18; x++) { const th = 1 + Math.round(2 * (0.5 + 0.5 * Math.sin(x * 0.7 + 1) * Math.cos(x * 0.31))); for (let j = 0; j < th; j++) T.px(x, yb - 10 - j, j === th - 1 ? DYE.undyed[0] : MU[2]); }
  // the flight up beside it to the coping, and the iron rail along the top of the wall
  flight(T, 366, yb, 262, wt, { rise: 16, rh: 36, every: 2, seed: 9 });
  for (let x = 2; x < 262; x += 12) { T.vline(x, wt - 34, wt - 1, Ir[2]); T.px(x + 1, wt - 34, Ir[4]); } T.hline(0, 262, wt - 35, Ir[3]); T.hline(0, 262, wt - 34, Ir[1]); T.hline(0, 262, wt - 18, Ir[2]);
  rim(T, 0, 0, W, H); });

export const ITEMS = [
  { k: 'tnb_cistern_tower', title: 'The cistern tower: a rubble tower carrying a corbelled stone cistern, a lead pipe to a launder on trestles pouring into the vats', paint: cisternTower },
  { k: 'tnb_steps_gate', title: "The Steps' gate: a rampant arch over a flight of seven climbing through it, 88 clear over every tread, wing walls and a Watch lantern", paint: stepsGate },
  { k: 'tnb_culvert_outfall', title: 'The dye-waste culvert outfall: an arched mouth in the weeping terrace wall pouring spent woad into its kerbed channel, a stair up beside it', paint: culvertOutfall },
];

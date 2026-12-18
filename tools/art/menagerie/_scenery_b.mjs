// The Menagerie scenery, FLOOR builder (sf_), part b: the ring's gear and the feed store (the roster is in _scenery_a.mjs).
import { mk, item, shape, cy, cH, bx, ba, fl, timber, boards, nail, pole, stick, staves, hoop, wheel, rope, cord, link, chainPath, stalks, truss, heap,
  claws, gnaw, strap, ring, grit, water, paint, over, under, shift, on, grid, H, cl, T, up, dn, cylTone, E, Z, lerp,
  OK, WD, I, HL, LS, DP, CP, CPP, GD, BZ, GR, RED, OCH, SW, RU, DT, RB, GB, FC, BT, LE, GV, WT, MS, EA, BK, ST, MB } from './_scenery_kit.mjs';
const Z_FL = Z.flesh, HP_ST = E && (await import('../palette.mjs')).HERO.steel;

// 10 a padded kerb post: a squared ring post in a gritstone socket, banded in red and ochre on a slant (the paint kicked off its foot), a
// sacking bumper stuffed with straw lashed round it at a beast's shoulder, a turned knob and an iron eye for the barrier rope
const kerbPost = () => mk(17, 38, (img) => {
  const yb = 37, px0 = 5, pw = 7;
  timber(img, px0, yb - 33, pw, 28, { b: 2, seed: 3, vert: true, checks: 1 });
  // the bands: 4 px slanting, red and ochre alternating, from 14 over the floor up (below that the oak is bare, kicked dark)
  const band = (x, y) => Math.floor((y - x * 0.75 + 80) / 4) % 2;
  paint(img, px0, yb - 33, pw, 20, RED, 0, (x, y) => band(x, y) === 0); paint(img, px0, yb - 33, pw, 20, OCH, 0, (x, y) => band(x, y) === 1);
  for (const [x, y] of [[7, yb - 15], [8, yb - 15], [10, yb - 17], [6, yb - 14]]) on(img, x, y, T(OK, 2));
  shape(img, (s) => { s.turn(px0 + pw / 2, [[yb - 37, 2], [yb - 36, 3.5], [yb - 35, 3.5], [yb - 34, 2.5]], 1); }, { 1: cy(OK, 3) });
  for (const [x, y, c] of [[12, yb - 31, 3], [13, yb - 32, 4], [14, yb - 31, 3], [14, yb - 30, 2], [13, yb - 29, 2], [12, yb - 30, 2]]) img.px(x, y, I[c]);
  // the bumper: dark sacking stuffed hard with straw, bulging past the post, its seam laced on the left, two cord lashings round it
  const bt = yb - 27, bh = 10;
  for (let j = 0; j < bh; j++) { const v = j / (bh - 1), bulge = Math.round(Math.sin(v * Math.PI) * 2); for (let i = -bulge - 1; i < pw + bulge + 1; i++) { const u = (i + bulge + 1.5) / (pw + 2 * bulge + 2);
      let t = 2 + Math.round(cylTone(u) * 0.8) + (v < 0.15 ? 1 : v > 0.85 ? -1 : 0); if (((i + 7) % 4 === 0) && j > 0 && j < bh - 1) t -= 1; img.px(px0 + i, bt + j, T(RB, t)); } }
  for (let j = 1; j < bh - 1; j += 2) { img.px(px0 - 1, bt + j, RB[0]); img.px(px0 - 2, bt + j + 1, RB[2]); }
  for (const [x, y, dx] of [[13, bt + 6, 1], [13, bt + 7, 1], [12, bt + 8, 1]]) for (let k = 0; k < 3; k++) img.px(x + k * dx, y - (k > 1 ? 1 : 0), T(SW, 3 + (k === 2 ? 1 : 0)));
  for (const y of [bt + 2, bt + 6]) for (let i = 1; i < 16; i++) if (img.a(i, y) && i > 1) { img.px(i, y, T(GB, 1 + (i > 11 ? 1 : 0))); }
  under(img, px0, px0 + pw - 1, bt + bh, 1, 1);
  grit(img, 1, yb - 5, 15, 6, { b: 3, seed: 6, chips: [[0, 0], [13, 3]] });
  shift(img, px0, yb - 9, pw, 3, -1);
});

// 11 a performing ball: a great ball of gored leather panels (leather and ochre), rolled so its seams lean, stitched; one panel clawed
// open and sewn up again; a wedge chocks it on the floor
const showBall = () => mk(33, 31, (img) => {
  const yb = 30, r = 14, cx = 15.5, cyy = yb - r - 0.5, tilt = 0.42;
  for (let y = Math.floor(cyy - r - 1); y <= cyy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) {
    const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cyy) / r, d2 = u * u + v * v; if (d2 > 1) continue; const z = Math.sqrt(1 - d2);
    // the ball's own axis is tilted in the picture plane (it has rolled): turn the point back before reading its longitude
    const uu = u * Math.cos(tilt) + v * Math.sin(tilt), vv = -u * Math.sin(tilt) + v * Math.cos(tilt), lon = Math.atan2(uu, z) + 0.3, lat = Math.asin(Math.max(-1, Math.min(1, vv)));
    const gore = Math.floor((lon + Math.PI) / (Math.PI / 4)), f = ((lon + Math.PI) / (Math.PI / 4)) % 1, seam = Math.min(f, 1 - f) * Math.cos(lat) * r * (Math.PI / 4) < 0.55;
    const l = u * 0.55 - v * 0.65 + z * 0.52; let t = l > 0.78 ? 2 : l > 0.45 ? 1 : l > 0.05 ? 0 : -1;
    const P = gore % 2 ? OCH : LE, b = gore % 2 ? 2 : 3;
    let c = T(P, b + t); if (seam) c = T(LE, Math.max(0, 1 + Math.min(t, 1)));
    if (Math.abs(lat) > 1.35) c = T(LE, 2 + Math.min(t, 1));                                 // the pole's leather cap
    img.px(x, y, c); }
  // the stitches: lit short dashes along the seams on the lit side (two px each, every third)
  for (let y = 2; y < yb - 2; y++) for (let x = 2; x < 31; x++) { const c = img.get(x, y); if (c !== LE[1] && c !== LE[2]) continue; if ((x * 3 + y) % 7 === 0 && img.get(x + 1, y - 1) && x > cx - 4) { on(img, x, y, OCH[3]); } }
  // a claw rip in one ochre panel sewn shut: a dark slit with paler stitches across it
  for (let sx = 0; sx < 7; sx++) { const X = 19 + sx, Y = yb - 21 + Math.round(sx * 0.45); if (!img.a(X, Y)) continue; img.px(X, Y, LE[0]); if (sx % 2 === 1) { on(img, X, Y - 1, LE[3]); on(img, X, Y + 1, LE[2]); } }
  // worn bare at the foot where it rolls: the leather a step paler and flat
  shift(img, 10, yb - 2, 12, 2, 1);
  // the chock: a wedge of oak against its right foot
  shape(img, (s) => s.poly([[25, yb + 1], [32, yb + 1], [32, yb - 4], [29, yb - 4]], 1), { 1: bx(OK, 2) });
});

// 12 the big-top's stakes: a stack of oak stakes laid head to head and roped in two places, each its own length, their heads
// mushroomed by the sledge over an iron ring, their points down to the left; one split head; the sledge stood on its head beside them,
// its handle leant on the stack
const tentStakes = () => mk(50, 36, (img) => {
  const yb = 35;
  const stake = (x0, x1, y, o = {}) => { // a stake lying side-on, its point at x0, its head at x1; rows y..y+2
    for (let x = x0; x <= x1; x++) { const fromTip = x - x0, inTip = fromTip < 5, top = inTip ? y + (fromTip < 2 ? 1 : 0) : y, bot = inTip ? y + 2 - (fromTip < 1 ? 1 : 0) : y + 2;
      for (let yy = top; yy <= bot; yy++) { let t = yy === y ? 3 : yy === y + 2 ? 1 : 2; if (inTip && yy === top) t = 3 + (fromTip > 1 ? 0 : -1); if (o.dark) t -= 1;
        if (!inTip && yy === y + 1 && H(x >> 2, y, o.seed || 1) < 0.18) t -= 1; img.px(x, yy, T(OK, t)); } }
    for (let yy = y; yy <= y + 2; yy++) { img.px(x1 - 4, yy, T(I, 2 + (yy === y ? 1 : 0))); img.px(x1 - 3, yy, T(I, 1 + (yy === y ? 1 : 0))); }
    for (let yy = y - 1; yy <= y + 3; yy++) for (let q = 0; q < 2; q++) { const edge = yy === y - 1 || yy === y + 3; img.px(x1 - 1 + q, yy, T(OK, (edge ? 2 : 3) + (q === 1 && yy < y + 2 ? 1 : 0) - (o.dark ? 1 : 0))); }
    if (o.split) { img.px(x1, y + 1, 0); img.px(x1 - 1, y + 1, T(OK, 1)); img.px(x1 - 2, y + 1, T(OK, 1)); } };
  // the stack, back stakes first: they show past the front ones' ends, a row darker
  stake(9, 42, yb - 11, { dark: true, seed: 2 }); stake(3, 37, yb - 11, { seed: 3 });
  stake(7, 44, yb - 7, { dark: true, seed: 4, split: true }); stake(2, 39, yb - 7, { seed: 5 });
  stake(5, 41, yb - 3, { dark: true, seed: 6 }); stake(1, 36, yb - 3, { seed: 7, split: true });
  stake(12, 40, yb - 15, { seed: 8 });
  // the ropes round it: two turns of hemp each, the near turn lit, a knot on the left lashing
  for (const [x, knot] of [[11, true], [29, false]]) { for (let y = yb - 16; y <= yb; y++) { img.px(x, y, T(RB, 2 + (y < yb - 12 ? 1 : 0))); img.px(x + 1, y, T(RB, 1 + (y % 4 === 0 ? 1 : 0))); }
    if (knot) grid(img, x - 1, yb - 9, ['abb', 'bcb', '.b.', '.a.'], { a: RB[1], b: RB[2], c: RB[3] }); }
  // the sledge: a hooped oak beetle stood on its head, its ash handle leant back on the stack
  stick(img, 45, yb - 9, 38, yb - 33, 2, OK, 2, { grain: true }); for (let j = 0; j < 2; j++) img.px(38 + j, yb - 34, T(OK, 3));
  for (let y = yb - 9; y <= yb; y++) for (let x = 41; x <= 49; x++) { const u = (x - 40.5) / 9; let t = 2 + Math.round(cylTone(u) * 0.7) + (y === yb - 9 ? 1 : 0);
    const hoopRow = y <= yb - 7 || y >= yb - 1; img.px(x, y, hoopRow ? T(I, 1 + Math.round(cylTone(u) * 0.7) + (y === yb - 9 ? 1 : 0)) : T(OK, t)); }
  for (const [x, y] of [[43, yb - 5], [47, yb - 4]]) img.px(x, y, T(OK, 1));
  under(img, 1, 49, yb, 1, 1);
});


// 13 the hayloft ladder: tapering riven stiles leant to the wall, round rungs a stride apart (one snapped to a stub), straw caught on them
const loftLadder = () => mk(22, 100, (img) => {
  const yb = 99, top = 2;
  const L = (j) => lerp(2, 5, (yb - j) / (yb - top)), R = (j) => lerp(17, 14, (yb - j) / (yb - top));
  // the rungs first, then the stiles over their ends
  for (let k = 1; k * 9 < yb - top - 2; k++) { const y = yb - k * 9; if (k === 6) { for (const x0 of [Math.round(L(y)) + 2, Math.round(R(y)) - 3]) { img.px(x0, y, T(OK, 3)); img.px(x0 + 1, y, T(OK, 4)); img.px(x0, y + 1, T(OK, 1)); } continue; }
    for (let x = Math.round(L(y)) + 2; x <= Math.round(R(y)) - 1; x++) { img.px(x, y, T(OK, 3 + (x > R(y) - 4 ? 1 : 0))); img.px(x, y + 1, T(OK, 1)); }
    // wear: the rungs' middles polished by boots, lit
    if (k < 5) for (let x = Math.round((L(y) + R(y)) / 2) - 1; x <= Math.round((L(y) + R(y)) / 2) + 1; x++) img.px(x, y, T(OK, 5)); }
  for (let j = top; j <= yb; j++) { const xl = Math.round(L(j)), xr = Math.round(R(j)); img.px(xl, j, T(OK, 1)); img.px(xl + 1, j, T(OK, 2)); img.px(xl + 2, j, T(OK, 3)); img.px(xr - 1, j, T(OK, 1)); img.px(xr, j, T(OK, 2)); img.px(xr + 1, j, T(OK, 3));
    if (H(j >> 2, 1, 3) < 0.25) img.px(xl + 1, j, T(OK, 1)); if (H(j >> 2, 2, 3) < 0.25) img.px(xr, j, T(OK, 1)); }
  // rounded, worn stile heads
  for (const x of [Math.round(L(top)), Math.round(R(top)) - 1]) { img.px(x, top - 1, T(OK, 2)); img.px(x + 1, top - 1, T(OK, 3)); img.px(x + 2, top - 1, 0); img.px(x - 0, top, T(OK, 2)); }
  // straw caught on rungs and in the stiles' cracks, hanging in wisps
  for (const [x, y, n] of [[7, yb - 26, 3], [12, yb - 44, 2], [5, yb - 62, 2], [11, yb - 17, 2]]) for (let q = 0; q < n; q++) { const len = 2 + q; for (let s = 1; s <= len; s++) img.px(x + q + (s > 2 ? 1 : 0), y + 1 + s, T(SW, 2 + (s === 1 ? 1 : 0) + (q === n - 1 ? 1 : 0))); }
  // muck on the feet of the stiles
  shift(img, 0, yb - 4, 22, 5, -1);
});

// 14 a gnawed beam end: a fallen squared timber off a cage, its end gnawed to a ragged point, claw furrows down its face, an empty
// mortise, an iron strap wrenched up off it, splinters under the bitten end
const gnawedBeam = () => mk(60, 19, (img) => {
  const yb = 18, top = yb - 12;
  timber(img, 1, top, 50, 13, { b: 2, seed: 7, hi: 2, checks: 2, knots: [[18, 5]] });
  // the gnawed end: the beam narrows to a ragged taper of torn fibre, each bite a scallop, the fresh wood pale in it
  for (let i = 0; i < 9; i++) { const x = 51 + i, cut = Math.round(i * 0.9 + H(i, 3, 4) * 2), cutB = Math.round(i * 0.5 + H(i, 5, 4) * 2);
    for (let j = top + cut; j <= yb - cutB; j++) img.px(x, j, T(OK, (j === top + cut ? 4 : 3) - (H(x, j >> 1, 2) < 0.3 ? 1 : 0) - (j > yb - cutB - 2 ? 1 : 0))); }
  gnaw(img, 'top', top, 40, 50, 2, 3); gnaw(img, 'bottom', yb, 44, 50, 2, 5);
  // the end grain of the bitten face: torn fibres in short pale strands
  for (const [x, y] of [[55, top + 6], [56, top + 7], [53, top + 3], [57, top + 9]]) { img.px(x, y, T(OK, 5)); img.px(x + 1, y, T(OK, 4)); }
  // the mortise where a bar stood in it: a dark slot with a lit lower lip
  for (let j = 0; j < 6; j++) for (let i = 0; i < 4; i++) img.px(9 + i, top + 3 + j, T(OK, j === 5 ? 3 : 0));
  // claw furrows: two rakes of four down its face
  claws(img, 24, top + 1, 7, 10, 12, { n: 3, gap: 3 });
  // the iron strap wrenched up off it at the left: its nailed end still down, the rest bent up and back, its nail holes empty
  for (let i = 1; i < 8; i++) { img.px(i, top, T(I, 3)); img.px(i, top + 1, T(I, 2)); } nail(img, 2, top);
  for (let s = 0; s < 9; s++) { const X = 8 + Math.round(s * 0.6), Y = top - 1 - s; img.px(X, Y, T(I, 3 + (s > 5 ? 1 : 0))); img.px(X + 1, Y, T(I, 2)); if (s === 4) img.px(X + 1, Y, I[0]); }
  for (let j = top + 2; j < top + 6; j++) on(img, 4, j, RU[1]); on(img, 5, top + 2, RU[2]);
  // splinters under the bitten end
  for (const [x, n] of [[49, 3], [53, 2], [57, 2]]) for (let k = 0; k < n; k++) img.px(x + k, yb, T(OK, 3 + (k === n - 1 ? 1 : 0)));
});

// 15 a salt lick: a capped oak post in a stone footing, and on its east face, at a beast's muzzle, an open oak holder (a floor board and a front
// board, strapped to the post and propped by one straight brace) with a block of grey rock salt in it, licked down into a smooth dished hollow,
// its shoulders worn round, rough crystal on its flanks where no tongue reaches
const saltLick = () => mk(25, 34, (img) => {
  const yb = 33, hb = 18, x0 = 8, x1 = 21, st = 7;
  grit(img, 1, yb - 4, 12, 5, { b: 3, seed: 2, chips: [[8, 0]] });
  timber(img, 3, 8, 5, yb - 4 - 8, { b: 2, seed: 4, vert: true, checks: 1 });
  // the cap: a board pegged over the post's head, lit along its top, its underside in shade
  for (let x = 2; x <= 8; x++) { img.px(x, 6, T(OK, x > 5 ? 4 : 3)); img.px(x, 7, T(OK, 1)); }
  // the brace from the post up to the holder's outer corner, pegged into the post
  stick(img, 7, hb + 10, 20.5, hb + 2.5, 2, OK, 2); img.px(7, hb + 9, T(OK, 1));
  // the salt: worn round at its shoulders, a broad dished hollow licked into its top from the east
  const topAt = (u) => { const sh = (1 - Math.pow(Math.sin(Math.PI * u), 0.35)) * 4, hol = 3.6 * Math.max(0, 1 - Math.pow((u - 0.58) / 0.36, 2)); return st + sh + hol; };
  const W = x1 - x0 + 1, SL = [E.hall[2], E.limeH[0], E.limeH[1], E.limeH[2], E.limeH[3]];   // grey rock salt: 37 62 106 153 198
  for (let i = 0; i < W; i++) { const u = (i + 0.5) / W, ty = Math.round(topAt(u)), sl = topAt(u + 0.05) - topAt(u - 0.05), inHol = Math.abs(u - 0.58) < 0.36;
    for (let y = ty; y < hb; y++) { const X = x0 + i, j = y - ty; let t;
      if (inHol && j < 2) t = sl > 0.2 ? (j === 0 ? 4 : 3) : sl < -0.2 ? 1.6 : 3;                     // smooth inside the hollow: its west wall faces the light
      else if (j === 0) t = u > 0.5 ? 4 : 3;                                                           // the worn shoulders
      else { t = 2 + (i === W - 1 ? 1 : i < 2 ? -1 : 0); const q = H(X >> 1, (y + (X >> 2)) >> 1, 7); if (q < 0.28) t -= 1; }   // rough crystal
      img.px(X, y, T(SL, t)); } }
  // the holder: its floor board and front board, strapped to the post with iron
  timber(img, 7, hb, 16, 2, { b: 2, seed: 8 });
  timber(img, 8, hb - 3, 15, 3, { b: 2, seed: 9 }); for (let x = 8; x <= 22; x++) img.px(x, hb - 3, T(OK, x > 18 ? 4 : 3));
  timber(img, 21, hb - 6, 2, 3, { b: 2, seed: 3, vert: true });
  for (let x = 6; x <= 10; x++) { img.px(x, hb + 1, T(I, x === 10 ? 3 : 2)); } img.px(7, hb + 1, I[3]);
  for (let x = 6; x <= 10; x++) img.px(x, hb - 2, T(I, x === 10 ? 3 : 2));
  // brine run down the post from the holder and a rust streak under the lower strap
  for (let j = hb + 2; j < hb + 8; j++) on(img, 6, j, T(SL, 1)); for (let j = hb + 2; j < hb + 5; j++) on(img, 9, j, RU[1]);
});

// 16 a sack of seed: hessian with its mouth rolled down into a thick roll, heaped with millet and hemp seed for the aviary, a tin scoop
// in it, a little split low down trickling seed into a fan on the floor
const seedSack = () => mk(27, 28, (img) => {
  const yb = 27, rt = yb - 17;
  // the seed heap over the roll
  heap(img, 4, rt + 1, 19, 5, OCH, 2, { cs: 2, seed: 5, gap: 0.1, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.8), pick: (bh, q) => (q < 0.28 ? GB : OCH) });
  // the scoop in it: a tin scoop canted, its handle out to the right
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) img.px(14 + i + (j > 1 ? 1 : 0), rt - 6 + j, T(I, 3 + (i === 3 ? 1 : 0) - (j === 3 ? 1 : 0)));
  for (let i = 0; i < 4; i++) img.px(18 + i, rt - 7 - (i > 1 ? 1 : 0), T(I, 3 + (i > 1 ? 1 : 0)));
  // the body: hessian bulging and slumped wide at its foot, three tones of fold, the weave as faint 2 px crossings
  for (let j = rt + 3; j <= yb; j++) { const v = (j - rt - 3) / (yb - rt - 3), half = 9 + Math.round(Math.pow(v, 1.6) * 3), cx = 13;
    for (let i = -half; i <= half; i++) { const u = (i + half + 0.5) / (2 * half + 1); let t = 2 + Math.round(cylTone(u) * 0.8);
      const fold = Math.sin((i + 2) * 0.75 + v * 2) * (1 - v * 0.6); if (fold > 0.7) t += 1; else if (fold < -0.75) t -= 1;
      if (j === yb) t -= 1; if (((i + j * 2) & 3) === 0 && ((j >> 1) & 1) && t > 1) t -= 1; img.px(cx + i, j, T(RB, t + 0)); } }
  // the roll at the mouth: a thick fold turned down over itself, lit on top
  for (let j = 0; j < 4; j++) for (let i = 2; i < 25; i++) { const u = (i - 1.5) / 23; img.px(i, rt + j, T(RB, 2 + (j === 0 ? 1 : j === 3 ? -1 : 0) + Math.round(cylTone(u) * 0.7))); }
  for (let i = 3; i < 24; i += 4) img.px(i, rt + 2, RB[1]);
  under(img, 3, 23, rt + 4, 1, 1);
  // a split low on the right, seed trickling out into a little fan
  for (let j = yb - 6; j < yb - 3; j++) img.px(21, j, RB[0]);
  heap(img, 21, yb + 1, 5, 2, OCH, 2, { cs: 2, seed: 8, prof: (u) => 1 - u });
});

// 17 a fish pail: a tall coopered pail with a rope handle through two lugs, a herring flopped over its rim and the tail of another
// standing out of it; wet down its staves, a wet ring at its foot
const FISH_R = ['......dd......', '.b...cdddd....', 'bcc.ccccdddd..', 'bbccccccccckd.', '.b..bbbbcccce.', '.....bbbb.....'];
const FISH_U = ['b.....d', 'bc...cd', '.bc.cd.', '..bcd..', '..bcd..', '..bcd..'];
const fishPail = () => mk(24, 28, (img) => {
  const yb = 27, pt = yb - 15, F = { b: HP_ST[0], c: HP_ST[1], d: HP_ST[2], e: HP_ST[0], k: E.deep[0] };
  // the tail of a fish standing up out of the pail (drawn first: the rim covers its wrist)
  grid(img, 4, pt - 6, FISH_U, F);
  staves(img, 2, pt, 16, 16, { b: 2, seed: 6, prof: (v) => (1 - v) * 1.4, hoops: [2, 11] });
  for (const x of [2, 16]) { img.px(x, pt - 1, T(OK, 3)); img.px(x + 1, pt - 1, T(OK, 3)); img.px(x, pt - 2, T(OK, 2)); img.px(x + 1, pt - 2, T(OK, 4)); }
  // the herring flopped over the rim, its head out past the pail's lip on the right
  grid(img, 9, pt - 5, FISH_R, F);
  rope(img, [[3, pt - 2], [6, pt - 7], [13, pt - 8], [17, pt - 2]], RB, 2, { w: 1 });
  for (const [x, n] of [[7, 9], [12, 6]]) { img.px(x, pt + 1, MS[1]); for (let j = 2; j < n; j++) on(img, x, pt + j, dn(img.get(x, pt + j), 1)); }
  img.px(11, pt + 3, HP_ST[1]); for (let i = 1; i < 22; i++) if (!img.a(i, yb)) img.px(i, yb, i % 4 === 2 ? MS[1] : WT[2]);
});

export const ITEMS = [
  item('sf_kerb_post', 'a padded kerb post of the ring', kerbPost),
  item('sf_show_ball', 'a performing ball, clawed and sewn', showBall),
  item('sf_tent_stakes', "the big-top's stakes and sledge", tentStakes),
  item('sf_loft_ladder', 'the hayloft ladder', loftLadder),
  item('sf_gnawed_beam', 'a gnawed beam end', gnawedBeam),
  item('sf_salt_lick', 'a salt lick on its post', saltLick),
  item('sf_seed_sack', 'a sack of seed with a scoop', seedSack),
  item('sf_fish_pail', 'a fish pail', fishPail),
];

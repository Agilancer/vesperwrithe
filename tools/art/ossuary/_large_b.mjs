// The Ossuary Catacombs, LARGE B: the sexton's bell frame, the ossuary stack, the arcosolium (roster in _large_a.mjs).
import { mk, lg, hl, vl, rc, on, box, shape, bx, cy, cH, shade, step, tufa, lump, spoil, knob, boneGrid, boneCourses, skull, skullCourse, longBone, boneCurve, vertebra,
  stone, moulding, post, beam, strut, bar, rivet, ring, rust, chain, lamp, pan, bell, drape, crack, soot,
  H, cl, idx, TF, BN, DS, PL, CY, FR, OC, VG, LF, DP, WD, BK, I, BZ, FL, DT, RU, CP, E, Z, Img, ivorySkull, IV } from './_large_kit.mjs';

// ---------------------------------------------------------------- the sexton's bell frame (the castle's device)
// Oak: a sill on two tufa pad stones, two posts with raking braces from the sill's ends and knee braces under a cap; the bell's headstock
// spans the posts in iron bearings, the bell hung under it by strap irons over its crown. On the headstock's right end, outside the post,
// an iron lever: the rope from its tip runs through a guide eye on the post down to a striped woollen sally. Pull, and the bell swings.
const bellFrame = () => mk(100, 128, (img) => {
  const yb = 127;
  // the pad stones and the sill
  for (const x of [5, 74]) { tufa(img, x, 119, 20, 9, { seed: x, b: 4, band: 9, round: 2 }); }
  beam(img, 3, 113, 92, 6, WD, 2, { seed: 3 });
  // the posts (6 wide) from the sill to the cap, the cap tying their tops
  post(img, 16, 24, 6, 89, WD, 2, { seed: 4, checks: 2 }); post(img, 74, 24, 6, 89, WD, 3, { seed: 5, checks: 2 });
  beam(img, 9, 18, 78, 6, WD, 3, { seed: 6 }); for (const x of [16, 74]) { rc(img, x + 1, 20, 1, 2, WD[0]); rc(img, x + 4, 20, 1, 2, WD[0]); }    // the pegs of the tenons through the cap
  // raking braces from the sill's ends up to the posts, knee braces under the cap
  strut(img, 4, 112, 16, 86, 4, WD, 2, { seed: 7 }); strut(img, 94, 112, 80, 86, 4, WD, 2, { seed: 8 });
  strut(img, 22, 40, 32, 24, 3, WD, 2, { seed: 9 }); strut(img, 74, 40, 64, 24, 3, WD, 3, { seed: 10 });
  // the headstock: a squared oak block across the posts at y 26..33, its gudgeons in iron bearing plates bolted to the posts
  beam(img, 22, 27, 52, 7, WD, 3, { seed: 11 }); for (const x of [16, 74]) { box(img, x, 26, 6, 9, I, 2, { hi: 1 }); rivet(img, x + 1, 27); rivet(img, x + 3, 32); }
  for (const x of [30, 44, 58]) rivet(img, x, 30, I, 2);
  // the bell (crown 36, lip 66: 58 over the floor at its mouth), a bronze cast with its wires, the clapper's ball under the lip;
  // two strap irons over the crown and up round the headstock, bolted through it
  const lip = bell(img, 48, 38, 30, 31, { b: 2 });
  for (const x of [42, 52]) { bar(img, x, 33, 3, 9, 2); rivet(img, x, 35); } bar(img, 41, 26, 15, 2, 3);
  // a crack up from the lip on the left side of the sound-bow (why it is tolled now, not swung), dull green weathering under the wires
  for (const [x, y] of [[38, 68], [38, 67], [39, 66], [39, 65], [39, 64], [40, 63]]) img.px(x, y, BZ[0]);
  for (const x of [41, 44, 50, 55]) { on(img, x, 46, E.verdigris[0]); on(img, x + 1, 46, E.verdigris[0]); }
  // the lever: an iron arm off the headstock's right end beyond the post, angled down and out; its tip eye takes the rope
  box(img, 80, 28, 4, 5, I, 2, { hi: 1 }); for (let k = 0; k < 14; k++) { const X = 83 + Math.round(k * 0.55), Y = 31 + k; img.px(X, Y, I[3]); img.px(X + 1, Y, I[4]); } ring(img, 91, 46, 1.5, I, 3);
  // the rope: down from the eye, through the guide eye on the post's face (a staple at 70), to the sally and its tail
  const rx = 91; for (let y = 48; y < 100; y++) { const X = rx - (y > 60 && y < 66 ? 0 : 0); img.px(X, y, (y >> 1) % 2 ? E.limeH[0] : Z.ragB[2]); img.px(X + 1, y, (y >> 1) % 2 ? Z.ragB[1] : E.limeH[0]); }
  box(img, 80, 58, 4, 3, I, 2, { hi: 1 }); hl(img, 84, 59, 6, I[3]); img.px(90, 58, I[4]); img.px(90, 60, I[2]);
  // the sally: a woollen grip woven in stripes (wine and undyed), thicker than the rope, with a lit right side
  for (let y = 76; y < 92; y++) { const band = Math.floor((y - 76) / 3) % 2; for (let i = -1; i < 3; i++) img.px(rx + i, y, band ? (i >= 1 ? CP[3] : CP[2]) : (i >= 1 ? Z.gambeson[2] : Z.gambeson[1])); }
  for (let y = 100; y < 106; y++) img.px(rx + (y > 103 ? 1 : 0), y, Z.ragB[1]); img.px(rx + 1, 106, Z.ragB[0]);
  // wear: the sill dark where the ringer stands, the right post rubbed by the rope
  for (let y = 62; y < 76; y++) on(img, 79, y, WD[4]);
  return []; });

// ---------------------------------------------------------------- the ossuary stack
const DSb = DS;
// a tufa ossuary (the poor man's), and a grey limestone one: each box its own stone
const TFO = [TF[0], TF[1], TF[2], TF[3], TF[4], TF[5], TF[6], TF[7]], LMS = [E.deep[0], E.stone[1], E.stone[2], E.hall[2], E.stone[3], E.marble[3], E.marble[4], E.marble[5]];
// a hexafoil rosette chip-carved in a circle of radius r at (cx, cy): the six petal arcs and the ring cut dark, their lower lips lit
function rosette(img, cx, cyy, r, R = DS, b = 5) { const cut = idx(R, b - 2), lip = idx(R, b + 1), pts = [];
  for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3 + Math.PI / 6; pts.push([cx + Math.cos(a) * r, cyy + Math.sin(a) * r]); }
  for (let y = Math.floor(cyy - r - 1); y <= Math.ceil(cyy + r + 1); y++) for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x++) { const px = x + 0.5, py = y + 0.5, d = Math.hypot(px - cx, py - cyy);
    let line = Math.abs(d - r) < 0.55; if (!line && d < r - 0.4) for (const [qx, qy] of pts) if (Math.abs(Math.hypot(px - qx, py - qy) - r) < 0.5) { line = true; break; }
    if (line) { img.px(x, y, cut); if (!img.a(x, y + 1) || true) { const below = img.get(x, y + 1); if (below && below !== cut && d < r) img.px(x, y + 1, lip); } } } }
// a border of chip-carved triangles (a zigzag) along a row from x0 to x1 at y (3 rows)
function zigzag(img, x0, x1, y, R = DS, b = 5) { for (let x = x0; x <= x1; x++) { const p = (x - x0) % 4; img.px(x, y + (p === 0 ? 2 : p === 2 ? 0 : 1), idx(R, b - 2)); img.px(x, y + (p === 0 ? 2 : p === 2 ? 0 : 1) + 1, idx(R, b + 1)); } }
// one ossuary: a chest w x h standing on yb, its front decorated (`deco`), a lid (flat, gable, vault, or none) of lh rows over it
function ossuary(img, x, yb, w, h, o = {}) { const top = yb - h, lh = o.lid === 'none' ? 0 : o.lh ?? 5, b = o.b ?? 5, DS = o.R || DSb;
  stone(img, x, top, w, h, { b, seed: x + yb, tool: true, R: DS });
  for (let j = top; j < yb; j++) img.px(x + 1, j, idx(DS, b - 1));
  const d = o.deco;
  if (d === 'rosettes') { hl(img, x + 3, top + 3, w - 6, idx(DS, b - 2)); hl(img, x + 3, yb - 3, w - 6, idx(DS, b - 2)); vl(img, x + 3, top + 3, h - 6, idx(DS, b - 2)); vl(img, x + w - 4, top + 3, h - 6, idx(DS, b - 2)); hl(img, x + 4, top + 4, w - 8, idx(DS, b + 1));
    const r = Math.min(5, (h - 8) / 2), cyy = top + h / 2; rosette(img, x + w * 0.3, cyy, r, DS, b); rosette(img, x + w * 0.7, cyy, r, DS, b);
    for (let j = top + 5; j < yb - 4; j += 2) img.px(Math.round(x + w / 2), j, idx(DS, b - 2)); }
  else if (d === 'zigzag') { zigzag(img, x + 2, x + w - 3, top + 2, DS, b); zigzag(img, x + 2, x + w - 3, yb - 6, DS, b); rosette(img, x + w / 2, top + h / 2 + 0.5, Math.min(4, (h - 11) / 2 + 1), DS, b); }
  else if (d === 'gate') { const gx = x + Math.round(w / 2) - 5; for (let j = top + 4; j < yb - 2; j++) { img.px(gx, j, idx(DS, b + 1)); img.px(gx + 9, j, idx(DS, b + 1)); img.px(gx + 1, j, idx(DS, b - 2)); img.px(gx + 8, j, idx(DS, b - 2)); }
    for (let i = 2; i < 8; i++) { const u = (i - 4.5) / 3.5, yy = Math.round(top + 6 - Math.sqrt(Math.max(0, 1 - u * u)) * 2); img.px(gx + i, yy, idx(DS, b - 2)); img.px(gx + i, yy + 1, idx(DS, b + 1)); }
    rc(img, gx + 2, top + 7, 6, h - 9, idx(DS, b - 1)); for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const X = gx + 4.5 + s * (9 + k * 3); img.px(Math.round(X), top + 5 + k * 3, idx(DS, b - 2)); img.px(Math.round(X), top + 6 + k * 3, idx(DS, b + 1)); } }
  else if (d === 'dipinto') { for (let i = x + 3; i < x + w - 3; i++) { img.px(i, top + 3, OC[2]); img.px(i, yb - 4, OC[2]); } for (let j = top + 3; j < yb - 3; j++) { img.px(x + 3, j, OC[2]); img.px(x + w - 4, j, OC[2]); }
    for (const [xx, yy, l] of [[6, 6, 4], [11, 6, 3], [15, 6, 5], [7, 9, 6], [14, 9, 3], [19, 9, 4]]) if (xx + l < w - 4) for (let k = 0; k < l; k++) if ((k + xx) % 4 !== 3) img.px(x + xx + k, top + yy, OC[1]); }
  else if (d === 'plain') { crack(img, x + Math.round(w * 0.6), top + 1, h - 3, 0.2, 1, { seed: x }); }
  // the lid
  if (o.lid === 'flat') { stone(img, x - 1, top - lh, w + 2, lh, { b: b - 0, seed: x + 3, tool: false, R: DS }); hl(img, x - 1, top - 1, w + 2, idx(DS, b - 2)); }
  else if (o.lid === 'gable') { for (let j = 0; j < lh; j++) for (let i = -1; i < w + 1; i++) img.px(x + i, top - lh + j, idx(DS, b + (j === 0 ? 2 : j < lh / 2 ? 1 : j === lh - 1 ? -2 : 0) + (i === w ? 1 : i === -1 ? -1 : 0)));
    for (const ax of [x - 1, x + w - 3]) { rc(img, ax, top - lh - 2, 4, 2, idx(DS, b + 1)); img.px(ax + 3, top - lh - 2, idx(DS, b + 2)); } }
  else if (o.lid === 'vault') { for (let j = 0; j < lh; j++) for (let i = 0; i < w; i++) { const v = (j + 0.5) / lh; let t = b + (v < 0.25 ? 2 : v < 0.55 ? 1 : v < 0.8 ? 0 : -1); if (i === w - 1) t += 1; if (i === 0) t -= 1; img.px(x + i, top - lh + j, idx(DS, t)); }
    for (const ex of [x, x + w - 1]) img.px(ex, top - lh, 0); }
  return top - lh; }
const ossuaryStack = () => mk(128, 78, (img) => {
  const yb = 77;
  // two oak bearers on the floor to keep the bottom row off the damp
  for (const x of [8, 64]) beam(img, x, yb - 3, 50, 4, WD, 2, { seed: x });
  // the bottom row of three, the middle row of two, the top one open, its contents packed in end-on
  const r1 = yb - 4; let t;
  ossuary(img, 6, r1, 36, 17, { deco: 'rosettes', lid: 'flat', b: 4 }); ossuary(img, 43, r1, 34, 16, { deco: 'zigzag', lid: 'gable', b: 4, R: TFO }); ossuary(img, 78, r1, 36, 17, { deco: 'dipinto', lid: 'vault', b: 4, R: LMS });
  const r2 = r1 - 22; ossuary(img, 22, r2, 36, 16, { deco: 'gate', lid: 'vault', b: 5 }); ossuary(img, 60, r2 + 1, 34, 16, { deco: 'rosettes', lid: 'flat', b: 4, R: TFO });
  const r3 = r2 - 21;
  // the open one: its contents first (long bones laid lengthwise as the box is made for them, their tops proud of the rim), then the chest
  for (const [a, b2, y, d] of [[44, 66, r3 - 18, -1], [52, 72, r3 - 19, 0], [42, 58, r3 - 20, -1], [60, 71, r3 - 21, 0]]) longBone(img, a, y, b2, y, { w: 3, b: 4 + d, crown: d === 0 });
  ossuary(img, 40, r3, 34, 17, { deco: 'plain', lid: 'none', b: 5 }); hl(img, 40, r3 - 17, 34, DS[6]); hl(img, 41, r3 - 16, 32, DS[3]);
  // its lid, a gabled slab, leant on end against the stack's right side
  strut(img, 117, yb, 121, yb - 36, 6, DS, 4, { seed: 5, hi: 2 }); for (const [x, y] of [[120, 44], [122, 42]]) img.px(x, y, DS[6]);
  // tufa grit and one fallen tile against the bearers
  for (const [x, w, h, s] of [[3, 6, 2, 1], [58, 5, 2, 2], [110, 6, 3, 3]]) lump(img, x + (w >> 1), yb + 1, w, h, { seed: s, b: 4 });
});

// ---------------------------------------------------------------- the arcosolium
// THIS arcosolium's own picture (the strips and the chapel have theirs): an ORANT in its lunette, a veiled woman praying with her hands raised,
// between two olive trees on a ground of roses, flaking to the tufa; its chest is closed by a peperino slab SMASHED in by robbers long ago, the
// bones of the dead heaped in the dark behind the hole and the shards at its foot.
// the orant standing on the ground line gy at cx, painted in the flat way of the catacomb painters (two or three tones a colour, no modelling):
// a red-ochre dalmatic with dark clavi and wide sleeves hanging from the raised arms, an ochre veil to the shoulders, a terracotta face and hands
function orant(img, cx, gy) { const P = (x, y, c) => img.px(x, y, c);
  for (let j = 2; j <= 14; j++) { const hw = 2.5 + (14 - j) / 12 * 2.2, y = gy - j; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) P(x, y, x >= Math.round(cx + hw) ? FR[4] : x <= Math.round(cx - hw) ? FR[2] : j === 2 ? FR[2] : FR[3]); }
  for (let j = 3; j <= 13; j++) { P(cx - 1, gy - j, FR[1]); P(cx + 1, gy - j, j < 6 ? FR[2] : FR[1]); }
  P(cx - 2, gy - 1, FR[1]); P(cx - 1, gy - 1, FR[1]); P(cx + 1, gy - 1, FR[1]); P(cx + 2, gy - 1, FR[1]);
  for (const s of [-1, 1]) { // the wide sleeve hanging under each raised arm, the forearm and the open hand above it
    for (let k = 0; k <= 4; k++) { const x = cx + s * (3 + k), yt = gy - 14 - Math.round(k * 0.8); for (let y = yt; y <= gy - 13 + (k > 2 ? 1 : 0); y++) P(x, y, s > 0 ? (y === yt ? FR[4] : FR[3]) : (y === yt ? FR[3] : FR[2])); }
    for (let k = 0; k < 4; k++) P(cx + s * 7 + (k > 1 ? s : 0), gy - 18 - k, s > 0 ? CY[4] : CY[3]);
    P(cx + s * 8, gy - 22, CY[4]); P(cx + s * 9, gy - 22, CY[3]); P(cx + s * 8, gy - 23, CY[4]); }
  for (let j = 15; j <= 20; j++) for (let x = cx - 2; x <= cx + 2; x++) P(x, gy - j, x === cx + 2 ? OC[3] : x === cx - 2 ? OC[1] : OC[2]);
  for (let x = cx - 1; x <= cx + 1; x++) { P(x, gy - 21, OC[x > cx ? 3 : 2]); for (let j = 17; j <= 19; j++) P(x, gy - j, x > cx ? CY[4] : CY[3]); }
  P(cx - 1, gy - 18, DT[1]); P(cx + 1, gy - 18, DT[1]); P(cx, gy - 16, OC[1]); }
// a little olive tree painted on the ground line: a forked ochre-brown trunk, a crown of three solid green-earth lumps with notches, a few olives
function olive(img, x, gy, s) { for (let j = 1; j <= 7; j++) img.px(x + (j > 4 ? s : 0), gy - j, j > 5 ? OC[1] : CY[1]); img.px(x - s, gy - 6, CY[1]); img.px(x - s, gy - 7, CY[1]);
  for (const [ox, oy, rx, ry] of [[-3, -10, 3.4, 2.6], [2, -11, 3.6, 2.8], [0, -14, 3, 2.4]]) for (let y = Math.floor(gy + oy - ry); y <= gy + oy + ry; y++) for (let xx = Math.floor(x + ox - rx); xx <= x + ox + rx; xx++) {
    const u = (xx + 0.5 - x - ox) / rx, v = (y + 0.5 - gy - oy) / ry; if (u * u + v * v > 1 || (u * u + v * v > 0.6 && H(xx, y, 71 + s) > 0.7)) continue; img.px(xx, y, v < -0.35 && u > -0.2 ? VG[2] : v > 0.4 ? VG[0] : VG[1]); }
  for (const [ox, oy] of [[-2, -9], [3, -10], [0, -13]]) img.px(x + ox, gy + oy, LF[1]); }
const arcosolium = () => mk(96, 100, (img) => {
  const yb = 99, cx = 48, spring = 55, r = 33, ri = 33, ro = 41, x0 = cx - ri, x1 = cx + ri;
  // the tufa rim round the niche: the jambs below the springing and the arch's rim, rock-cut (pick bands), rounded on its outer edge
  for (let y = 10; y <= yb; y++) for (let x = 2; x < 94; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - spring, d = y < spring ? Math.hypot(dx, dy) : Math.abs(dx);
    if (d > ro || d < ri) continue; img.px(x, y, TF[5]); }
  const rimMask = new Img(96, 100); rimMask.blit(img, 0, 0); tufa(img, 0, 8, 96, 92, { seed: 21, b: 5, band: 9, round: 0, top: false, foot: false, pits: 70 });
  for (let y = 0; y < 100; y++) for (let x = 0; x < 96; x++) if (!rimMask.a(x, y)) img.px(x, y, 0);
  // the rim's outer arris lit on the top and the right, its inner edge rounded into the niche (a dark lip), a painted red-ochre border on it
  for (let y = 0; y < 100; y++) for (let x = 0; x < 96; x++) { if (!img.a(x, y)) continue; const dx = x + 0.5 - cx, dy = y + 0.5 - spring, d = y < spring ? Math.hypot(dx, dy) : Math.abs(dx), a = Math.atan2(dy, dx);
    if (d > ro - 1.2) img.px(x, y, TF[(y < spring && a > -Math.PI / 2 - 0.3) || (y >= spring && dx > 0) ? 7 : y < spring && a < -2.6 ? 4 : 6]);
    else if (d < ri + 1.1) img.px(x, y, TF[(dx > 0 && y > spring - 20) ? 3 : 2]);
    else if (d < ri + 3 && d >= ri + 1.6) img.px(x, y, FR[3]); }
  // the niche: the lunette behind (plaster over tufa, frescoed), shadowed under the arch's head and the right jamb
  for (let y = 10; y < spring + 5; y++) for (let x = x0; x <= x1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - spring, d = y < spring ? Math.hypot(dx, dy) : Math.abs(dx); if (d >= ri) continue;
    let c = PL[2]; if (d > ri - 4 || dx > ri - 7) c = PL[1]; if (d > ri - 1.5) c = PL[0]; img.px(x, y, c); }
  // the fresco: a red-ochre frame line round the lunette and its ground band; the orant in the middle between two olive trees, roses scattered
  // on the ground at their feet
  for (let a = Math.PI; a <= 2 * Math.PI; a += 0.01) on(img, Math.round(cx + Math.cos(a) * (ri - 4)), Math.round(spring + Math.sin(a) * (ri - 4)), FR[3]);
  hl(img, x0 + 4, spring, ri * 2 - 7, FR[3]); hl(img, x0 + 4, spring + 1, ri * 2 - 7, FR[2]);
  orant(img, cx, spring - 1); olive(img, cx - 17, spring - 1, -1); olive(img, cx + 17, spring - 1, 1);
  for (const x of [cx - 25, cx - 11, cx - 8, cx + 9, cx + 12, cx + 24]) { img.px(x, spring - 2, VG[1]); img.px(x, spring - 3, (x & 1) ? FR[4] : FR[3]); }
  // the flaking: plaster lost in patches, the tufa under it showing with a pale broken edge
  // (each flake a ragged run of 2 x 2 cells grown from a seed, its broken plaster edge a pale line along its top and right)
  const lost = new Set();
  for (const [fx, fy, n, s] of [[cx + 21, spring - 10, 16, 1], [cx + 25, spring - 20, 9, 6], [cx - 26, spring - 6, 6, 2], [cx - 9, spring - 29, 8, 3], [cx - 4, spring - 3, 3, 4], [cx - 20, spring - 22, 4, 5]]) {
    let gx = fx >> 1, gy = fy >> 1; for (let k = 0; k < n; k++) { lost.add(gx + ',' + gy); const r = H(k, s, 7); if (r < 0.4) gx += H(k, s, 8) > 0.5 ? 1 : -1; else if (r < 0.7) gy += H(k, s, 9) > 0.6 ? 1 : -1; else { lost.add((gx + 1) + ',' + gy); gx -= 1; } } }
  const isLost = (x, y) => lost.has((x >> 1) + ',' + (y >> 1));
  for (let y = 10; y < spring; y++) for (let x = x0; x <= x1; x++) { if (!isLost(x, y) || !img.a(x, y)) continue; const g = img.get(x, y); if (TF.includes(g) && g !== TF[2]) continue;
    img.px(x, y, !isLost(x, y - 1) ? PL[1] : !isLost(x - 1, y) ? TF[2] : TF[(x + y) % 5 === 0 ? 3 : 4]); }
  // the mensa: a slab over the tomb, projecting a pixel, lit along its top
  stone(img, x0 - 2, spring + 3, ri * 2 + 5, 4, { b: 5, tool: false, hi: 2 }); hl(img, x0 - 2, spring + 6, ri * 2 + 5, DS[2]);
  // the tomb chest's front under it: a peperino closing slab, smashed in: only its right end and the lower part stand, the break a
  // jagged line (fresh stone paler where it faces up and right, dark under its lips); through the hole the dark of the tomb and the bones in
  // it, lit only where the light gets in over the break: a skull on its side, a thighbone across, ribs and knuckle ends heaped
  const ct = spring + 7, cb = yb, W = ri * 2 + 1;
  stone(img, x0, ct, W, cb - ct + 1, { b: 5, hi: 1, seed: 31 });
  const brk = (x) => { const u = (x - x0) / W; if (u < 0.05 || u > 0.86) return ct - 1; const d = u < 0.6 ? 25 : 25 * (1 - (u - 0.6) / 0.26); return ct + Math.round(d * Math.min(1, (u - 0.05) / 0.09) + (H(x >> 1, 3, 37) - 0.5) * 3); };
  const holeAt = (x, y) => y >= ct && y <= brk(x) && x > x0 && x < x0 + W - 1;
  for (let y = ct; y <= cb; y++) for (let x = x0; x < x0 + W; x++) if (holeAt(x, y)) img.px(x, y, y < ct + 4 ? DP[0] : DP[1]);
  const bones = new Img(96, 100);
  longBone(bones, x0 + 9, ct + 21, x0 + 36, ct + 16, { b: 3, w: 3, R: IV });
  for (let k = 0; k < 5; k++) boneCurve(bones, [[x0 + 24 + k * 3, ct + 24], [x0 + 26 + k * 3, ct + 19], [x0 + 30 + k * 3, ct + 17]], { w: 1, b: 2, R: IV });
  ivorySkull(bones, x0 + 13, ct + 13, 3, -2); for (let k = 0, xx = x0 + 38; xx < x0 + 52; k++) xx += knob(bones, xx, ct + 20 - (k % 2), [1, 0, 4, 2][k % 4], { R: IV, d: -2, dim: true }) + 1;
  for (let y = ct; y <= cb; y++) for (let x = x0; x < x0 + W; x++) if (holeAt(x, y) && bones.a(x, y)) { const lit = y > ct + 6 && x > x0 + 8 && x < x0 + 44; img.px(x, y, step(bones.get(x, y), lit ? -1 : -2)); }
  for (let x = x0; x < x0 + W; x++) { const y = brk(x); if (y < ct) continue; if (img.a(x, y + 1) && !holeAt(x, y + 1)) img.px(x, y + 1, DS[6]); if (holeAt(x, y) && !holeAt(x + 1, y) && x + 1 < x0 + W) img.px(x + 1, y, DS[6]); }
  // a palm frond cut in the slab's surviving end, worn; damp up its foot
  for (let j = 0; j < 12; j++) { const X = x0 + W - 8, Y = cb - 4 - j; img.px(X, Y, DS[3]); if (j > 2 && j % 3 === 0) { img.px(X - 1, Y - 1, DS[3]); img.px(X - 2, Y - 2, DS[3]); img.px(X + 1, Y - 1, DS[3]); img.px(X + 2, Y - 2, DS[3]); } }
  for (let x = x0 + 1; x < x0 + W - 1; x++) if (H(x >> 2, 9, 33) > 0.4) on(img, x, cb - 1, DS[3]);
  // two shards of the slab fallen in on the bones, their broken faces up
  for (const [sx, sy, w] of [[x0 + 5, ct + 22, 7], [x0 + 44, ct + 21, 5]]) for (let j = 0; j < 3; j++) for (let i = j; i < w - j; i++) img.px(sx + i, sy + j, idx(DS, 5 + (j === 0 ? 1 : -1) + (i === w - 1 - j ? 1 : 0)));
  // a clay lamp left on the mensa (unlit, its wick black), soot licked up the lunette above where lamps once burned
  lamp(img, x0 + 6, spring + 2, { lit: false, b: 2 });
  for (let j = 0; j < 12; j++) { const hw = j < 3 ? 1 : j < 8 ? 2 : 1; for (let i = -hw; i <= hw; i++) { const X = x0 + 11 + i + (j > 6 ? 1 : 0), Y = spring - 1 - j; if (img.a(X, Y)) img.px(X, Y, step(img.get(X, Y), j < 5 && Math.abs(i) < 1 ? -2 : -1)); } }
  // the foot: the rim's jambs stop on the floor; a little tufa crumb
  lump(img, x1 + 5, yb + 1, 6, 2, { seed: 3, b: 4 });
});

export const ITEMS = [
  lg('lg_bell_frame', 'The sexton\'s bell frame (the castle\'s bell): oak posts on tufa pad stones, a sill with raking braces, knee braces under a pegged cap, a headstock in iron bearings with the bronze bell (cracked, its lip 58 over the floor) hung by strap irons, an iron lever off the headstock with the rope through a guide eye to a striped sally', 'floor', bellFrame),
  lg('lg_ossuary_stack', 'A stack of lidded stone ossuaries on two oak bearers (3, 2, 1): chip-carved hexafoil rosettes, zigzag borders, a tomb-gate relief, a red-ochre painted frame with worn strokes; flat, gabled and vaulted lids; the top one open with long-bone ends packed in, its lid leant on end against the stack', 'floor', ossuaryStack),
  lg('lg_arcosolium', 'An arcosolium cut in the tufa: a rock-cut rim with a red-ochre border round the arch (crown 78 over the floor), the lunette frescoed with an orant (a veiled woman praying, hands raised) between two olive trees on a ground of roses, flaking to the tufa; the tomb chest under its mensa slab (top 41) closed by a peperino slab smashed in by robbers, the bones heaped in the dark behind the hole, two shards fallen in on them; an unlit clay lamp and old soot on the mensa', 'floor', arcosolium),
];

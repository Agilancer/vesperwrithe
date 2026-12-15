// The Gallowswood's set pieces, authored one by one at the hero's scale (he is 62 px tall: a door is 72, a storey 80 to
// 96, a cage hangs well over his head). PROPS[stretch][name]() returns [img, ox, oy] with the foot on the ground line.
// Fire and lantern light is painted into the piece itself (`warm`: close to the flame, ends where the thing ends); the
// flame is the game's own (src/woods.js FLAMES says where each piece burns).
import { Img, hash, rng, clamp, lerp, idx, cylTone, bayer, trunk, branch, roots, mass, lobe, leaves, fringe, hang, boulder, menhir, drystone, logSide, logEnd, logWall, post, beam, boards, thatch, rope, chain, noose, crow, warm, outline, knot,
  EA, GR, ST, NW as WD, IR, BK, LF, RT, MO, CL, FOL, OLV, BIR, YEW, CHAR, ASH, GRAVE, AUT, ROPE, GROT, BONE, RAG, DIRT, FLAME, EMB, HEATH, THATCH, LICH, WAT, HIDE, WOLF, SACK, OL, E, FB, Z } from './woods_kit.mjs';
import { bellDevice } from './env.mjs';
import { cart as bmCart, wheel as bmWheel } from './bm_props.mjs';

const R = (img, x, y, w, h, c) => img.rect(Math.round(x), Math.round(y), Math.round(w), Math.round(h), c);
// dressed stone block: lit top and east edge, dark foot
const block = (img, x, y, w, h, b = 3, RR = ST) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(RR, j === 0 ? b + 2 : i >= w - 2 ? b + 1 : j === h - 1 ? b - 2 : i === 0 ? b - 1 : (hash((x + i) >> 2, (y + j) >> 2, 7) > 0.84 ? b - 1 : b))); };
const skull = (img, x, y) => { for (const [i, j, t] of [[1, 0, 3], [2, 0, 3], [3, 0, 2], [0, 1, 3], [1, 1, 3], [2, 1, 3], [3, 1, 3], [4, 1, 2], [0, 2, 2], [1, 2, 0], [2, 2, 3], [3, 2, 0], [4, 2, 2], [1, 3, 2], [2, 3, 1], [3, 3, 2], [1, 4, 1], [2, 4, 2], [3, 4, 1]]) img.px(x + i, y + j, BONE[t]); };
// an iron lantern, 9 x 13, its panes alight; (x, y) its top middle
const lantern = (img, x, y) => { for (let j = 0; j < 13; j++) for (let i = -4; i <= 4; i++) { const e = Math.abs(i) === 4 || j === 0 || j === 12 || j === 3; if (j < 3 && Math.abs(i) > 2 - 0) { if (j === 2 || Math.abs(i) < 4) img.px(x + i, y + j, IR[3]); continue; } img.px(x + i, y + j, e ? IR[i > 0 ? 4 : 2] : i === 0 ? IR[2] : FLAME[j < 8 ? 3 : 2]); } img.px(x, y - 1, IR[4]); img.px(x, y - 2, IR[3]); };
// a dithered column of smoke up from (x, y), h tall, leaning east
const smoke = (img, x, y, h, c = ASH[2], w0 = 4) => { for (let j = 0; j < h; j++) { const cx = x + j * 0.28 + Math.sin(j / 11) * 3, hw = w0 + j * 0.1; for (let i = -Math.ceil(hw); i <= hw; i++) { const X = Math.round(cx + i), Y = y - j; if (bayer(X, Y) < 0.62 - Math.abs(i / hw) * 0.34 - (j / h) * 0.4) img.px(X, Y, c); } } };

// ================================================================ 1. the wood's edge
const P1 = {
  // the wayside cross where the Long Road enters the trees: a wheel-headed cross on three worn steps
  cross() { const W = 64, H = 128, img = new Img(W, H), cx = 32;
    for (let k = 0; k < 3; k++) block(img, cx - 28 + k * 7, H - 9 * (k + 1), 56 - k * 14, 9, 3);
    for (let y = 34; y < H - 27; y++) { const w = 7 + Math.round((y - 34) / 22); for (let i = -w; i < w; i++) img.px(cx + i, y, idx(ST, 3 + (i >= w - 3 ? 1 : i < -w + 2 ? -1 : 0) - (hash(i >> 1, y >> 3, 3) > 0.85 ? 1 : 0))); }
    img.ellipse(cx, 26, 17, 17, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.72 ? idx(ST, 3 + (u - v > 0.5 ? 2 : u - v < -0.6 ? -1 : 0)) : 0; });
    for (let y = 6; y < 46; y++) for (let i = -5; i < 5; i++) img.px(cx + i, y, idx(ST, y === 6 ? 6 : i >= 3 ? 5 : i < -3 ? 2 : 4)); for (let x = cx - 20; x < cx + 20; x++) for (let j = 0; j < 9; j++) img.px(x, 21 + j, idx(ST, j === 0 ? 6 : j === 8 ? 2 : x >= cx + 18 ? 5 : 4));
    for (let j = 0; j < 14; j++) { img.px(cx - 1, 58 + j * 2, ST[1]); img.px(cx, 58 + j * 2, ST[2]); } for (const y of [62, 70]) for (let i = -3; i < 4; i++) img.px(cx + i, y, ST[1]);
    for (let x = 6; x < 58; x++) if (hash(x >> 2, 1, 5) > 0.45) { img.px(x, H - 1, MO[3]); img.px(x, H - 2, MO[4]); } for (const [x, y] of [[cx - 5, 90], [cx + 2, 76], [cx - 3, 50]]) { R(img, x, y, 3, 2, LICH[2]); R(img, x + 1, y + 2, 2, 1, LICH[1]); }
    outline(img, ST[0]); return [img, cx, H - 1]; },
  // a five-bar field gate between its posts, ajar
  gate5() { const W = 92, H = 52, img = new Img(W, H); post(img, 4, 4, 7, H - 4, { b: 2 }); post(img, 80, 8, 6, H - 8, { b: 2 });
    for (let k = 0; k < 5; k++) beam(img, 11, 12 + k * 8, 68, 4, { b: 2 }); for (const x of [11, 44, 75]) post(img, x, 10, 4, 38, { b: 3 }); for (let i = 0; i < 64; i++) { img.px(13 + i, 46 - Math.round(i * 0.5), WD[4]); img.px(13 + i, 47 - Math.round(i * 0.5), WD[2]); }
    outline(img, OL); return [img, W >> 1, H - 1]; },
  // a scarecrow left standing in the last field: a pole, a cross-stick, a sack head under a slouch hat, a coat in rags
  scarecrow() { const W = 70, H = 112, img = new Img(W, H), cx = 35; post(img, cx - 2, 26, 4, H - 26, { b: 1 }); beam(img, 6, 40, 58, 4, { b: 1 });
    img.poly([[cx - 16, 40], [cx + 16, 40], [cx + 20, 78], [cx + 8, 88], [cx - 4, 80], [cx - 14, 90], [cx - 20, 76]], (x, y) => idx(RAG, (x > cx + 4 ? 1 : 0) + (hash(x >> 2, y >> 3, 2) > 0.7 ? 0 : 1) - 1 + (x > cx + 12 ? 1 : 0)));
    for (const [x0, s] of [[6, -1], [64, 1]]) { for (let k = 0; k < 6; k++) R(img, x0 + s * (k % 3) - 1, 42 + k, 2, 7, THATCH[1 + (k % 2)]); R(img, x0 - (s < 0 ? 0 : 12), 38, 14, 8, RAG[1]); }
    img.ellipse(cx, 26, 8, 9, (x, y, u, v) => idx(SACK, 1 + (u > 0.2 ? 1 : 0) - (v > 0.5 ? 1 : 0))); R(img, cx - 4, 25, 2, 2, SACK[0]); R(img, cx + 2, 25, 2, 2, SACK[0]); R(img, cx - 3, 30, 6, 1, SACK[0]);
    R(img, cx - 14, 16, 28, 3, RAG[0]); img.poly([[cx - 8, 16], [cx - 5, 5], [cx + 6, 7], [cx + 8, 16]], RAG[1]); for (let k = 0; k < 5; k++) R(img, cx - 6 + k * 3, 34, 2, 5, THATCH[2]);
    crow(img, cx + 22, 39, true); outline(img, OL); return [img, cx, H - 1]; },
  // sheaves stooked in the stubble
  stook() { const W = 56, H = 46, img = new Img(W, H); for (const [x, l] of [[14, -5], [28, 0], [42, 5]]) { for (let j = 0; j < 38; j++) { const hw = j < 8 ? 3 + j * 0.5 : j < 14 ? 4 : 5 + (j - 14) * 0.16; for (let i = -hw; i < hw; i++) img.px(x + i + Math.round(l * (1 - j / 38)), 6 + j, idx(THATCH, j === 12 ? 0 : 1 + (i > 1 ? 1 : 0) + (hash((x + i) >> 1, j >> 3, 3) > 0.7 ? 1 : 0) - 1)); } }
    outline(img, OL); return [img, W >> 1, H - 1]; },
  // a milestone of the Long Road, worn
  waystone() { const img = new Img(30, 50); boulder(img, 2, 4, 26, 46, 7, { b: 3, k: 0.9 }); for (let y = 14; y < 34; y++) { img.px(14, y, ST[1]); img.px(15, y, ST[5]); } for (const y of [18, 25]) for (let x = 9, k = 0; x < 21; x++, k++) img.px(x, y, ST[1]); outline(img, ST[0]); return [img, 15, 49]; },
};
// ================================================================ 2. the old oakwood: the poachers' camp
const P2 = {
  // a lean-to open to the fire: a ridge pole in two forks, a back of bark slabs and bracken down to the ground, bedding
  leanto() { const W = 176, H = 108, img = new Img(W, H), gx = 156;
    img.poly([[8, H - 1], [gx, 14], [gx, H - 1]], (x, y) => (y > H - 12 && x > 50 ? idx(HIDE, 1 + (hash(x >> 4, 0, 4) > 0.5 ? 1 : 0) - (y > H - 5 ? 1 : 0)) : EA[0]));   // the dark inside, hides laid for a bed
    R(img, 96, H - 26, 26, 12, SACK[2]); R(img, 96, H - 26, 26, 2, SACK[4]); R(img, 104, H - 30, 10, 5, SACK[3]);   // a pack
    for (let x = 8; x <= gx; x++) { const y = Math.round(H - 1 - ((x - 8) / (gx - 8)) * (H - 15)); for (let j = 0; j < 12; j++) { const k = Math.floor((x + j) / 9); const slab = Math.floor((x + j * 2) / 15), e = (x + j * 2) % 15 === 0; img.px(x, y - j, j < 3 ? idx(hash(x >> 2, 1, 6) > 0.4 ? OLV : MO, 2 + (j === 0 ? 0 : 1) + (hash(x >> 1, j, 6) > 0.6 ? 1 : 0)) : j > 9 ? BK[1] : e ? BK[1] : idx(BK, 3 + (hash(slab, 2, 6) > 0.5 ? 1 : 0) - (j > 7 ? 1 : 0))); } }
    for (const x of [40, 84, 128]) for (let y = Math.round(H - 1 - ((x - 8) / (gx - 8)) * (H - 15)); y < H; y++) { img.px(x, y, BK[2]); img.px(x + 1, y, BK[4]); }
    post(img, gx - 3, 12, 6, H - 12, { R: BK, b: 3 }); branch(img, [[gx, 14], [gx - 7, 4]], 4, 2, {}); branch(img, [[gx, 14], [gx + 7, 4]], 4, 2, {});
    rope(img, gx + 4, 20, 44); R(img, gx + 1, 44, 8, 11, IR[2]); R(img, gx + 2, 45, 6, 2, IR[4]);   // a kettle hung to dry
    warm(img, W + 34, H - 14, 150, { core: 0.5, only: (x, y) => { const c = img.get(x, y); return c !== EA[0] && c !== EA[1]; } }); outline(img, OL); return [img, gx, H - 1]; },
  // the fire ring: stones, a spit on two forks, a pot; the flame is the game's
  firering() { const W = 76, H = 62, img = new Img(W, H), cx = 38;
    for (const x of [8, 66]) { post(img, x - 1, 10, 3, H - 12, { R: BK, b: 3 }); branch(img, [[x, 12], [x - 4, 4]], 2, 1, {}); branch(img, [[x, 12], [x + 4, 4]], 2, 1, {}); } beam(img, 4, 11, 68, 3, { R: BK, b: 2 });
    chain(img, cx - 1, 14, 30); img.ellipse(cx, 36, 9, 7, (x, y, u, v) => idx(IR, 2 + (u > 0.2 ? 1 : 0) + (v < -0.5 ? 1 : 0))); R(img, cx - 9, 30, 18, 2, IR[4]);
    for (let k = 0; k < 4; k++) logSide(img, cx - 14 + k * 5, cx + 2 + k * 5, H - 9 - (k & 1) * 2, 5, { b: 2 });
    for (let i = 0; i < 9; i++) { const a = (i / 8) * Math.PI; img.ellipse(cx + Math.cos(a) * 20, H - 5 - Math.sin(a) * 1.5, 5, 4, (x, y, u, v) => idx(ST, 3 + (v < -0.2 ? 1 : 0) - (v > 0.5 ? 1 : 0))); }
    warm(img, cx, H - 16, 40, { core: 0.6 }); outline(img, OL); return [img, cx, H - 1]; },
  // game hung on a pole between two forked stakes, out of a fox's reach: hares by their heels, a brace of pheasant
  gamepole() { const W = 124, H = 122, img = new Img(W, H);
    for (const x of [10, 112]) { post(img, x - 2, 12, 5, H - 12, { R: BK, b: 3 }); branch(img, [[x, 14], [x - 6, 4]], 3, 2, {}); branch(img, [[x, 14], [x + 6, 4]], 3, 2, {}); } beam(img, 4, 13, 116, 4, { R: BK, b: 3 });
    const hare = (x, RR) => { rope(img, x, 17, 24, ROPE, 2); for (let j = 0; j < 34; j++) { const hw = j < 6 ? 1.5 : j < 22 ? 3 + Math.sin((j - 6) / 16 * Math.PI) * 3 : j < 28 ? 3.5 : 2; for (let i = -Math.round(hw); i <= hw; i++) img.px(x + i, 24 + j, idx(RR, 3 + (i > 1 ? 1 : i < -1 ? -1 : 0) - (j > 30 ? 1 : 0))); } for (let j = 0; j < 9; j++) { img.px(x - 3, 56 + j, idx(RR, 2)); img.px(x + 2, 57 + j, idx(RR, 4)); } };
    hare(30, WOLF); hare(48, HIDE); hare(92, WOLF);
    for (const x of [66, 76]) { rope(img, x, 17, 22, ROPE, 2); for (let j = 0; j < 22; j++) { const hw = j < 4 ? 1 : 2 + Math.sin(j / 22 * Math.PI) * 3; for (let i = -Math.round(hw); i <= hw; i++) img.px(x + i, 22 + j, j > 14 ? FB.forest ? FB.forest[3] : YEW[4] : idx(HIDE, 3 + (i > 0 ? 1 : 0))); } for (let j = 0; j < 22; j++) { img.px(x + (j >> 3), 44 + j, HIDE[4]); img.px(x + 1 + (j >> 3), 44 + j, HIDE[2]); } }
    outline(img, OL); return [img, W >> 1, H - 1]; },
  // a snare: a hazel rod bent over and pegged, the noose set across a run
  snare() { const W = 60, H = 70, img = new Img(W, H); branch(img, [[8, H - 1], [10, 30], [24, 10], [44, 14], [50, 34]], 4, 2, { b: 3 }); for (let y = 34; y < H - 8; y++) img.px(50, y, ROPE[2 + ((y >> 1) & 1)]); for (const [i, j] of [[0, 0], [-2, 1], [2, 1], [-3, 3], [3, 3], [-2, 5], [2, 5], [0, 6]]) { img.px(50 + i, H - 9 + j, ROPE[3]); } R(img, 54, H - 8, 3, 8, BK[3]);
    outline(img, OL); return [img, 30, H - 1]; },
  // a hide laced on a frame of poles to cure
  hideframe() { const W = 78, H = 100, img = new Img(W, H); for (const x of [6, 68]) post(img, x, 4, 4, H - 4, { R: BK, b: 3 }); for (const y of [10, 78]) beam(img, 2, y, 74, 4, { R: BK, b: 3 });
    img.poly([[24, 20], [34, 24], [44, 24], [54, 20], [56, 34], [62, 40], [56, 50], [58, 66], [50, 72], [39, 68], [28, 72], [20, 66], [22, 50], [16, 40], [22, 34]], (x, y) => idx(WOLF, 3 + (x > 44 ? 1 : x < 28 ? -1 : 0) - (hash(x >> 2, y >> 3, 3) > 0.74 ? 1 : 0) + (y < 28 ? 1 : 0)));
    for (const [x0, y0, x1, y1] of [[24, 20, 10, 14], [54, 20, 68, 14], [16, 40, 10, 40], [62, 40, 68, 40], [20, 66, 10, 78], [58, 66, 68, 78], [39, 24, 39, 14], [39, 68, 39, 78]]) img.line(x0, y0, x1, y1, ROPE[3]);
    outline(img, OL); return [img, W >> 1, H - 1]; },
  // a bender: canvas over bent hazel hoops, patched, its mouth dark
  bender() { const W = 140, H = 84, img = new Img(W, H);
    img.ellipse(70, H, 66, 78, (x, y, u, v) => { if (y >= H) return 0; const k = Math.floor((x + (y >> 4) * 5) / 22), t = 2 + (u > 0.3 ? 1 : u < -0.5 ? -1 : 0) + (v < -0.75 ? 1 : 0) - (hash(k, y >> 4, 3) > 0.7 ? 1 : 0); return (x + (y >> 4) * 5) % 22 === 0 ? idx(SACK, 0) : idx(SACK, t - 1); });
    img.ellipse(96, H, 17, 60, (x, y, u, v) => (y >= H ? 0 : Math.hypot(u, v) > 0.86 ? SACK[1] : EA[0])); for (const x of [8, 132]) { R(img, x, H - 8, 2, 8, BK[3]); img.line(x, H - 7, x + (x < 70 ? 12 : -12), H - 30, ROPE[2]); }
    R(img, 30, 44, 14, 12, RAG[2]); R(img, 30, 44, 14, 1, RAG[3]);   // a patch
    outline(img, OL); return [img, 70, H - 1]; },
  // the chopping block, the axe left in it, billets split round it
  chop() { const W = 60, H = 44, img = new Img(W, H); trunk(img, 26, H - 24, H - 1, 26, { wb: 30, seed: 9 }); img.ellipse(26, H - 24, 13, 4, (x, y, u, v) => idx(RT, Math.hypot(u, v) > 0.85 ? 2 : (Math.floor(Math.hypot(u, v) * 5) % 2 ? 4 : 5)));
    for (let i = 0; i < 20; i++) { img.px(30 + i, H - 28 - i, WD[4]); img.px(31 + i, H - 28 - i, WD[2]); } R(img, 24, H - 32, 9, 7, IR[3]); R(img, 24, H - 32, 9, 2, IR[5]); R(img, 22, H - 27, 3, 3, IR[4]);
    for (const [x, y] of [[46, H - 6], [52, H - 10], [4, H - 5]]) { R(img, x, y, 10, 5, RT[4]); R(img, x, y, 10, 1, RT[6]); R(img, x, y + 4, 10, 1, RT[2]); }
    outline(img, OL); return [img, 26, H - 1]; },
  // a gin trap set in the leaves
  trap() { const W = 30, H = 12, img = new Img(W, H); for (let i = 0; i < 24; i++) { const y = H - 3 - Math.round(Math.sin((i / 23) * Math.PI) * 6); img.px(3 + i, y, IR[4]); img.px(3 + i, y + 1, IR[2]); if (i % 4 === 1) { img.px(3 + i, y - 1, IR[5]); img.px(3 + i, y - 2, IR[3]); } } R(img, 2, H - 3, 26, 2, IR[3]); return [img, 15, H - 1]; },
};
// ================================================================ 3. the river: the mill and the bridge that fell
const P3 = {
  // the ruined mill (about 210 tall): rubble walls two storeys high where the gable stands, broken down toward the land,
  // a doorway 72 high, window holes, the roof's last rafters, ivy over the corner
  mill() { const W = 260, H = 216, img = new Img(W, H), top = (x) => (x < 70 ? 14 + Math.abs(x - 40) * 0.9 : x < 150 ? 60 + Math.floor((x - 70) / 26) * 14 + hash(x >> 3, 1, 4) * 6 : 108 + Math.floor((x - 150) / 30) * 22 + hash(x >> 3, 2, 4) * 8);
    drystone(img, 10, 0, 236, H, 14, { b: 3, foot: 22, mask: (x, y) => y >= top(x) && y < H });
    for (let x = 10; x < 246; x++) { const t = Math.round(top(x)); img.px(x, t, ST[6]); img.px(x, t + 1, ST[5]); }
    const hole = (x, y, w, h, arch) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const dx = Math.abs(i + 0.5 - w / 2), inA = !arch || j > w / 2 || Math.hypot(dx, w / 2 - j) < w / 2; if (inA) img.px(x + i, y + j, i > w - 4 ? ST[1] : EA[0]); } for (let i = -3; i < w + 3; i++) { img.px(x + i, y + h, ST[6]); } for (let j = 0; j < h; j++) { img.px(x - 1, y + j, ST[2]); img.px(x + w, y + j, ST[5]); } };
    hole(112, H - 73, 38, 72, true); hole(34, 64, 20, 30, true); hole(40, 136, 18, 26, false); hole(184, 150, 18, 24, false);
    for (let k = 0; k < 6; k++) R(img, 100 + k * 9, 100, 5, 5, EA[0]);   // the joist sockets of the lost floor
    for (const [x0, y0, x1, y1] of [[40, 14, 104, 58], [58, 30, 120, 74]]) branch(img, [[x0, y0], [x1, y1]], 6, 5, { R: CHAR, b: 2 });
    beam(img, 96, H - 80, 70, 7, { R: WD, b: 1 });
    for (const [x, y, rx, ry] of [[22, 60, 20, 30], [30, 110, 22, 34], [18, 160, 16, 30], [60, 22, 22, 12]]) lobe(img, x, y, rx, ry, x + y, { b: 1, size: 4 });
    R(img, 126, H - 20, 12, 20, ST[2]);   // a quern stone leant in the doorway
    img.ellipse(210, H - 15, 15, 15, (x, y, u, v) => { const d = Math.hypot(u, v); return d < 0.2 ? ST[1] : idx(ST, 4 + (u - v > 0.5 ? 1 : u - v < -0.6 ? -1 : 0)); });   // a millstone against the wall
    outline(img, ST[0]); return [img, W >> 1, H - 1]; },
  // the mill's wheel (104 across), stopped forty years: two rims, eight arms, paddles, a quarter of it rotted away
  millwheel() { const D = 108, img = new Img(D + 20, D), c = D / 2, cx = c + 10;
    img.ellipse(cx, c, c - 1, c - 1, (x, y, u, v) => { const d = Math.hypot(u, v) * (c - 1), a = Math.atan2(v, u); if (a > -2.5 && a < -1.5 && d > 22) return 0; const f = ((a / (Math.PI * 2)) * 8 + 8.5) % 1, arm = Math.abs(f - 0.5) * (Math.PI * 2 * d / 8) < 2.6, lit = u - v > 0.3;
      if (d > c - 7) return idx(WD, lit ? 3 : 1); if (d > c - 14 && d < c - 9) return idx(WD, lit ? 2 : 1); if (d < 7) return idx(IR, lit ? 4 : 2); if (arm) return idx(WD, lit ? 3 : 2); if (d > c - 22 && Math.abs(f - 0.5) > 0.4) return idx(WD, 1); return 0; });
    for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; if (a > 3.7 && a < 4.9) continue; R(img, cx + Math.cos(a) * (c - 4) - 3, c + Math.sin(a) * (c - 4) - 3, 7, 7, WD[Math.cos(a) - Math.sin(a) > 0 ? 3 : 1]); }
    for (let x = cx - 30; x < cx + 30; x += 5) if (hash(x, 1, 2) > 0.5) for (let j = 0; j < 10 + hash(x, 2, 2) * 14; j++) img.px(x, c * 2 - 30 + j - 60, 0);
    for (const [a0, n] of [[0.3, 5], [2.6, 4]]) for (let k = 0; k < n; k++) { const a = a0 + k * 0.12; R(img, cx + Math.cos(a) * (c - 5) - 2, c + Math.sin(a) * (c - 5) - 1, 5, 3, MO[3]); }
    beam(img, 0, c - 4, 26, 8, { R: WD, b: 1 }); outline(img, OL); return [img, cx, D - 1]; },
  // the packhorse bridge's west springing: dressed voussoirs curving out over the water and broken off (laid OVER the bank)
  abut() { const W = 104, H = 92, img = new Img(W, H);
    drystone(img, 0, 6, 50, H - 6, 8, { b: 3 }); for (let x = 0; x < 52; x++) { img.px(x, 6, ST[6]); img.px(x, 7, ST[5]); }
    for (let k = 0; k < 7; k++) { const a0 = Math.PI - k * 0.2, a1 = a0 - 0.18, r0 = 52, r1 = 66, cx = 104, cy = 76; img.poly([[cx + Math.cos(a0) * r0, cy - Math.sin(a0) * r0], [cx + Math.cos(a0) * r1, cy - Math.sin(a0) * r1], [cx + Math.cos(a1) * r1, cy - Math.sin(a1) * r1], [cx + Math.cos(a1) * r0, cy - Math.sin(a1) * r0]], (x, y) => idx(ST, 4 + (k % 2) - (Math.hypot(x - cx, y - cy) < r0 + 3 ? 2 : 0) + (Math.hypot(x - cx, y - cy) > r1 - 2 ? 1 : 0))); }
    for (let x = 50; x < 80; x++) { const yt = 6 + Math.max(0, x - 62) * 0.5 + hash(x >> 2, 1, 3) * 4; for (let y = Math.round(yt); y < 22 + (x - 50) * 0.2; y++) if (!img.a(x, y)) img.px(x, y, idx(ST, y < yt + 2 ? 5 : 3 - (hash(x >> 2, y >> 2, 6) > 0.7 ? 1 : 0))); }
    for (const [x, y] of [[8, 30], [30, 52], [14, 70]]) { R(img, x, y, 8, 3, MO[3]); R(img, x + 2, y + 3, 5, 2, MO[2]); }
    outline(img, ST[0]); return [img, 50, 7]; },
  // a length of its parapet still standing on the bank, the coping gone at one end
  parapet() { const W = 86, H = 34, img = new Img(W, H); drystone(img, 0, 5, W - 4, H - 5, 5, { b: 3, mask: (x, y) => y > 5 + Math.max(0, x - 58) * 0.8 }); for (let x = 0; x < 58; x++) { for (let j = 0; j < 5; j++) img.px(x, j, idx(ST, j === 0 ? 6 : j === 4 ? 2 : (x % 19 === 18 ? 3 : 5))); } outline(img, ST[0]); return [img, 0, H - 1]; },
  // a cutwater pier left standing in the stream, capped with grass
  pier() { const W = 60, H = 84, img = new Img(W, H); drystone(img, 8, 10, 44, H - 10, 11, { b: 3, mask: (x, y) => y > 10 + hash(x >> 3, 2, 8) * 10 }); for (let j = 0; j < 30; j++) for (let i = 0; i < 8 - j * 0.26; i++) { img.px(8 - i, H - 1 - j, ST[2]); img.px(51 + i, H - 1 - j, ST[5]); }
    for (let x = 8; x < 52; x++) if (hash(x >> 1, 3, 8) > 0.3) { const y = 10 + Math.round(hash(x >> 3, 2, 8) * 10); img.px(x, y, GR[4]); img.px(x, y - 1, GR[5]); if (x % 3 === 0) img.px(x, y - 2, GR[4]); }
    outline(img, ST[0]); return [img, 30, H - 1]; },
  // an eel weir: stakes driven across the shallows, wattle woven between, a basket trap
  weir() { const W = 120, H = 60, img = new Img(W, H); for (let x = 4; x < W; x += 14) post(img, x, 6 + Math.round(hash(x, 1, 2) * 8), 4, H - 10, { R: BK, b: 3 });
    for (let y = 26; y < H - 8; y += 5) for (let x = 2; x < W - 2; x++) { const up = Math.floor(x / 14) % 2 === (y / 5) % 2; img.px(x, y + (up ? 0 : 1), RT[3 + (up ? 1 : 0)]); img.px(x, y + (up ? 1 : 2), RT[2]); }
    img.ellipse(96, 20, 12, 7, (x, y, u, v) => ((x + y) % 3 === 0 ? RT[2] : RT[4])); outline(img, OL); return [img, W >> 1, H - 17]; },
  // a punt drawn up half out of the water, its pole laid in it
  punt() { const W = 120, H = 30, img = new Img(W, H); img.poly([[2, 8], [118, 12], [108, 26], [14, 26]], (x, y) => idx(WD, y < 11 + x * 0.03 ? 4 : y > 23 ? 1 : 2 + ((x >> 4) % 2 ? 0 : 1) - (x % 16 === 0 ? 1 : 0)));
    for (let x = 20; x < 100; x += 26) R(img, x, 11, 4, 14, WD[1]); img.line(10, 6, 116, 2, WD[4]); img.line(10, 7, 116, 3, WD[2]); outline(img, OL); return [img, 60, H - 10]; },
  // bulrushes standing in the margin (three sizes)
  rush(v) { const W = 40, H = 54 + v * 8, img = new Img(W, H), r = rng(30 + v); for (let k = 0; k < 9 + v * 2; k++) { const x = 4 + Math.floor(r() * 32), hh = 24 + Math.floor(r() * (H - 28)), lean = (r() - 0.5) * 10; for (let j = 0; j < hh; j++) { const xx = Math.round(x + lean * (j / hh) * (j / hh)); img.px(xx, H - 1 - j, idx(GR, j > hh - 5 ? 4 : 3)); if (j < hh * 0.7) img.px(xx + 1, H - 1 - j, GR[2]); }
      if (k % 3 === 0) { const xx = Math.round(x + lean); for (let j = 0; j < 8; j++) { img.px(xx, H - hh + j - 2, RT[2]); img.px(xx + 1, H - hh + j - 2, RT[4]); } } } return [img, W >> 1, H - 1]; },
};
// ================================================================ 4. Gallows Hill
const cage = (img, x, y, o = {}) => { for (let j = 0; j < 52; j++) { const hw = j < 8 ? 3 + j : j > 44 ? 11 - (j - 44) : 11; for (let i = -hw; i <= hw; i++) { const bar = Math.abs(i) === hw || i === -5 || i === 0 || i === 5, hoop = j === 8 || j === 26 || j === 44 || j === 51; if (bar || hoop) img.px(x + i, y + j, IR[i > 3 ? 4 : i < -3 ? 2 : 3]); } }
  if (o.bones) { skull(img, x - 3, y + 14); for (const [i, j, w] of [[-4, 21, 8], [-3, 24, 7], [-4, 27, 8], [-2, 30, 5]]) R(img, x + i, y + j, w, 1, BONE[2]); R(img, x - 1, y + 20, 2, 14, BONE[1]); for (let j = 0; j < 12; j++) { img.px(x - 3, y + 34 + j, BONE[2]); img.px(x + 2, y + 34 + j, BONE[1]); } R(img, x - 5, y + 30, 10, 6, RAG[1]); for (let j = 0; j < 9; j++) img.px(x - 4 + (j % 3) * 4, y + 52 + j, RAG[j < 5 ? 2 : 1]); }
  if (o.open) for (let j = 10; j < 46; j++) { img.px(x + 12 + ((j - 10) >> 3), y + j, IR[4]); if (j % 12 === 0) for (let i = 0; i < 5; i++) img.px(x + 12 + i, y + j, IR[3]); } };
const P4 = {
  // the crossroads gibbet (about 210 tall): a great post packed round with stones, an arm either way, two iron cages on
  // chains well over a man's head, one with its tenant still in it, a ladder left against the post
  gibbet() { const W = 178, H = 214, img = new Img(W, H), cx = 89;
    for (let i = 0; i < 8; i++) boulder(img, cx - 38 + i * 9 + (i & 1) * 2, H - 14 - (i > 1 && i < 6 ? 8 : 0) - (i & 1) * 3, 16, 16, 40 + i, { b: 2, moss: i % 3 === 0 });
    for (let i = 0; i < 70; i++) { const x = cx - 44 + Math.round(i * 0.42), y = H - 4 - i * 2; for (const dx of [0, 14]) { R(img, x + dx, y, 3, 2, WD[dx ? 3 : 2]); } if (i % 7 === 3) R(img, x, y, 16, 2, WD[4]); }   // the ladder
    trunk(img, cx, 10, H - 8, 15, { wb: 19, seed: 4, R: WD, b: 2, style: 'oak', rim: true });
    beam(img, 14, 16, 150, 10, { R: WD, b: 2 }); for (const s of [-1, 1]) for (let k = 0; k < 30; k++) R(img, cx + s * (8 + k) - 1, 56 - k, 4, 3, WD[s > 0 ? 3 : 1]); R(img, cx - 9, 12, 18, 16, WD[2]); R(img, cx - 9, 12, 18, 2, WD[4]); for (const x of [cx - 6, cx + 4]) R(img, x, 17, 3, 3, IR[4]);
    chain(img, 34, 26, 52); cage(img, 35, 52, { bones: true }); chain(img, 144, 26, 46); cage(img, 145, 46, { open: true });
    crow(img, 60, 15); crow(img, 120, 15, true); crow(img, 148, 15);
    outline(img, OL); return [img, cx, H - 1]; },
  // the gallows on the hill's brow, Hangman's Cross: two posts and a beam on stone footings, three ropes, a ladder
  gallows() { const W = 150, H = 200, img = new Img(W, H);
    for (const x0 of [14, 122]) { trunk(img, x0 + 6, 14, H - 10, 12, { wb: 14, seed: x0, R: WD, b: 2, rim: true }); block(img, x0 - 6, H - 12, 24, 12, 3); }
    beam(img, 4, 6, 142, 10, { R: WD, b: 2 }); for (const [a, b] of [[26, 1], [122, -1]]) for (let k = 0; k < 26; k++) R(img, a + b * k - 1, 16 + k, 4, 3, WD[b > 0 ? 3 : 1]);
    noose(img, 52, 16, 70); noose(img, 76, 16, 62); for (let y = 16; y < 44; y++) { img.px(100, y, ROPE[2]); img.px(101, y, ROPE[1]); }
    outline(img, OL); return [img, W >> 1, H - 1]; },
  // The hunter's lodge (264 wide, about 180 tall): a stone footing, log walls a storey of 80 high, a door 72 high with
  // antlers over it, a shuttered window with the lamp lit behind, and over the porch roof (which he can stand on: the
  // room lays the ledge) a loft gable under a steep shingled roof, a stone stack at the east end.
  lodge() { const W = 264, H = 184, img = new Img(W, H), ev = H - 80;
    // the stack
    drystone(img, 204, 8, 26, H - 8, 21, { b: 3 }); R(img, 201, 6, 32, 5, ST[5]); R(img, 201, 6, 32, 1, ST[7]); smoke(img, 217, 4, 4, CL[3], 3);
    // the roof: shingle courses, steep, hipped at each end
    img.poly([[4, ev + 2], [44, 18], [214, 18], [258, ev + 2]], (x, y) => { const row = Math.floor((y - 18) / 7), k = (y - 18) % 7, c = Math.floor((x + row * 4) / 8); return k === 6 || (x + row * 4) % 8 === 0 ? WD[0] : idx(WD, 1 + (k === 0 ? 1 : 0) + (hash(c, row, 9) > 0.7 ? 1 : 0) - (hash(c, row, 4) > 0.85 ? 1 : 0)); });
    for (let x = 44; x < 214; x++) { img.px(x, 17, WD[4]); img.px(x, 18, WD[3]); } for (const [x, y, w, h] of [[70, 40, 26, 10], [150, 60, 30, 8], [100, 82, 22, 9]]) { R(img, x, y, w, h - 3, MO[1]); R(img, x + 3, y - 2, w - 8, 2, MO[2]); R(img, x + 5, y + h - 3, w - 12, 2, MO[1]); R(img, x + 2, y, w - 6, 1, MO[2]); }
    // the loft gable over the porch: boards, a small shuttered window
    img.poly([[92, ev], [132, 34], [172, ev]], (x, y) => ((x - 92) % 8 === 7 ? WD[0] : idx(WD, 2 - (hash((x - 92) >> 3, 2, 6) > 0.6 ? 1 : 0)))); for (let k = 0; k < 42; k++) { R(img, 90 + k, ev - k * 1.15, 4, 3, WD[3]); R(img, 170 - k, ev - k * 1.15, 4, 3, WD[4]); }
    R(img, 122, ev - 34, 20, 24, EA[0]); boards(img, 122, ev - 34, 9, 24, { b: 2, pw: 5 }); boards(img, 133, ev - 34, 9, 24, { b: 2, pw: 5 }); R(img, 120, ev - 36, 24, 2, WD[4]); R(img, 120, ev - 10, 24, 2, WD[1]);
    // the walls: round logs laid along, corner posts, the stone footing
    logWall(img, 14, ev + 2, 236, 70, { d: 10, b: 3 }); for (const x of [10, 244]) for (let j = 0; j < 7; j++) logEnd(img, x + 4, ev + 7 + j * 10, 5, { k: 1 });
    drystone(img, 8, H - 9, 248, 9, 31, { b: 3 });
    // the door: 72 high, planked, strap hinges; antlers and a skull over it
    R(img, 104, H - 82, 44, 82, WD[1]); boards(img, 108, H - 73, 36, 72, { b: 2, pw: 7 }); for (const y of [H - 62, H - 26]) { R(img, 108, y, 22, 2, IR[3]); R(img, 108, y, 22, 1, IR[5]); } R(img, 138, H - 40, 3, 5, IR[4]);
    for (const s of [-1, 1]) { branch(img, [[126 + s * 2, ev - 2 + 86 - 82], [126 + s * 10, ev - 6], [126 + s * 16, ev - 16]], 2, 1, { R: BONE, b: 2 }); branch(img, [[126 + s * 9, ev - 5], [126 + s * 8, ev - 13]], 1.6, 1, { R: BONE, b: 2 }); }
    // the window: shutters open, the lamp behind the bars
    R(img, 176, H - 64, 28, 30, WD[1]); for (let j = 0; j < 26; j++) for (let i = 0; i < 24; i++) img.px(178 + i, H - 62 + j, i === 11 || i === 12 || j === 12 || j === 13 ? WD[1] : FLAME[j < 9 ? 3 : 2]);
    boards(img, 164, H - 64, 11, 30, { b: 2, pw: 4 }); boards(img, 205, H - 64, 11, 30, { b: 3, pw: 4 }); R(img, 174, H - 33, 32, 3, WD[4]);
    // a bench, a water butt under the eave
    for (const x of [22, 56]) R(img, x, H - 18, 4, 9, WD[2]); beam(img, 18, H - 22, 48, 4, { b: 3 });
    // the lamplight falls out and down: on the sill and the logs and footing under the window, in two hard bands (the
    // wall round the window stays in the night; the ground's share is the room's: src/woods.js `fglowW`)
    warm(img, 190, H - 30, 34, { core: 0.5, only: (x, y) => y >= H - 33 && Math.abs(x - 190) < 15 + Math.floor((y - (H - 33)) / 4) * 2 });
    outline(img, OL); return [img, W >> 1, H - 1]; },
  // the porch posts that carry the roof he stands on (set under the ledge, 80 tall)
  porchpost() { const W = 16, H = 82, img = new Img(W, H); post(img, 5, 6, 6, H - 6, { R: WD, b: 2 }); for (let k = 0; k < 10; k++) { R(img, 1 + k * 0.4, 6 + k, 3, 2, WD[1]); R(img, 12 - k * 0.4, 6 + k, 3, 2, WD[3]); } R(img, 3, H - 5, 10, 5, ST[4]); R(img, 3, H - 5, 10, 1, ST[6]); outline(img, OL); return [img, 8, H - 1]; },
  // a trophy pole: wolves' skulls nailed up it, a warning or a boast
  trophy() { const W = 34, H = 104, img = new Img(W, H); post(img, 15, 4, 4, H - 4, { R: BK, b: 3 });
    for (const [y, s] of [[10, 1], [34, -1], [58, 1]]) { const cx = 17 + s * 3; img.ellipse(cx, y + 4, 6, 4.4, (x, yy, u, v) => idx(BONE, 2 + (v < -0.2 ? 1 : 0) - (v > 0.5 ? 1 : 0)));
      for (let i = 0; i < 8; i++) for (let j2 = 0; j2 < 3 - (i > 5 ? 1 : 0); j2++) img.px(cx + s * (5 + i), y + 4 + j2, BONE[j2 === 0 ? 3 : 2]); R(img, cx + s * 1 - 1, y + 2, 3, 2, BONE[0]); for (const i of [7, 10]) { img.px(cx + s * i, y + 7, BONE[3]); img.px(cx + s * i, y + 8, BONE[2]); } R(img, 14, y + 2, 6, 1, ROPE[2]); }
    outline(img, OL); return [img, 17, H - 1]; },
  // the wayside shrine of the Four Watches (about 124 tall): a little stone house for a bell, the bell green and bound
  shrine() { const W = 116, H = 126, img = new Img(W, H), cx = 58;
    drystone(img, 20, 44, 76, H - 44, 17, { b: 3, mask: (x, y) => x < 38 || x >= 78 || y < 60 }); for (let y = 60; y < H; y++) for (let x = 38; x < 78; x++) { const dx = Math.abs(x + 0.5 - cx), inA = y > 80 || Math.hypot(dx, 80 - y) < 20; img.px(x, y, inA ? (x > 72 ? ST[1] : EA[0]) : idx(ST, 3 + ((x + y) % 9 === 0 ? -1 : 0))); }
    for (let a = 0; a < 20; a++) { const t = Math.PI * (a / 19), x = cx - Math.cos(t) * 21, y = 80 - Math.sin(t) * 21; R(img, x - 1, y - 1, 3, 3, ST[a % 2 ? 5 : 4]); }
    img.poly([[10, 46], [cx, 6], [106, 46]], (x, y) => { const row = (y - 6) >> 3; return (y - 6) % 8 === 7 || (x + row * 5) % 12 === 0 ? ST[2] : idx(ST, x > cx ? 5 : 3); }); for (let k = 0; k < 48; k++) { R(img, 10 + k, 45 - Math.round(k * 0.83), 2, 2, ST[6]); } R(img, 8, 45, 100, 3, ST[5]); R(img, 8, 47, 100, 1, ST[2]);
    for (let k = 0; k < 4; k++) R(img, cx - 9 + k * 5, 30, 2, 7, ST[1]);   // the four watch-marks
    R(img, cx - 1, 60, 2, 6, IR[3]); img.poly([[cx - 9, 66], [cx + 9, 66], [cx + 13, 96], [cx - 13, 96]], (x, y) => idx(E.verdigris, x > cx + 3 ? 2 : x > cx - 5 ? 1 : 0)); R(img, cx - 15, 96, 30, 2, E.verdigris[2]); R(img, cx - 1, 96, 2, 8, IR[2]); R(img, cx - 4, 100, 8, 5, RAG[2]); R(img, cx - 4, 100, 8, 1, RAG[3]);
    for (const [x, y] of [[24, 100], [86, 70], [30, 60]]) { R(img, x, y, 7, 3, MO[3]); R(img, x + 1, y + 3, 5, 2, MO[2]); }
    outline(img, ST[0]); return [img, cx, H - 1]; },
  plinth() { const img = new Img(160, 16); for (let y = 0; y < 16; y++) for (let x = 0; x < 160; x++) img.px(x, y, y === 0 ? ST[6] : y === 1 ? ST[5] : y === 15 ? ST[1] : (x % 32 === 31 || y === 8) ? ST[2] : ST[3 + (hash(x >> 3, y >> 3, 2) > 0.7 ? 1 : 0)]); return [img, 0, 16]; },
  // a cairn at the crossroads, a skull set on its top
  cairn() { const W = 60, H = 50, img = new Img(W, H); for (const [x, y, w, h] of [[2, 32, 20, 18], [20, 30, 22, 20], [40, 34, 18, 16], [10, 18, 20, 16], [28, 16, 20, 16], [20, 6, 18, 12]]) boulder(img, x, y, w, h, x + y, { b: 3, moss: (x + y) % 3 === 0 }); skull(img, 27, 2); outline(img, ST[0]); return [img, 30, H - 1]; },
  // a rack by the lodge: a wolf's pelt and a hide scraped pale (grey-buff, so nothing brown that stands by it is lost)
  peltrack() { const W = 70, H = 84, img = new Img(W, H); for (const x of [6, 60]) post(img, x, 6, 4, H - 6, { R: BK, b: 3 }); beam(img, 2, 8, 66, 4, { R: BK, b: 3 });
    for (const [cx, RR] of [[22, WOLF], [46, BIR]]) img.poly([[cx - 8, 12], [cx + 8, 12], [cx + 11, 28], [cx + 7, 54], [cx, 62], [cx - 7, 54], [cx - 11, 28]], (x, y) => idx(RR, 3 + (x > cx + 2 ? 1 : x < cx - 4 ? -1 : 0) - (hash(x >> 2, y >> 3, 5) > 0.75 ? 1 : 0)));
    outline(img, OL); return [img, W >> 1, H - 1]; },
};
// ================================================================ 5. the barrows
const P5 = {
  men(v) { const hh = [80, 104, 118, 62][v], w = [26, 30, 24, 34][v], img = new Img(w + 30, hh + 8); menhir(img, (w + 30) / 2, hh + 6, w, hh, 300 + v * 7, {}); if (v === 1) for (let k = 0; k < 3; k++) { const y = 40 + k * 16; img.ellipse((w + 30) / 2 + k - 2, y, 6, 5, (x, yy, u, vv) => (Math.abs(Math.hypot(u, vv) - 0.7) < 0.22 ? ST[1] : 0)); }   // ring-marks
    outline(img, ST[0]); return [img, (w + 30) >> 1, hh + 5]; },
  // a trilithon: two uprights and the lintel still on them (the way through is 76 wide and 96 high)
  trili() { const W = 150, H = 132, img = new Img(W, H); menhir(img, 26, H - 2, 30, 106, 61, { lean: 0.02 }); menhir(img, 124, H - 2, 28, 104, 62, { lean: -0.03 });
    for (let j = 0; j < 22; j++) for (let x = 6; x < 144; x++) { const top = 16 + Math.round(Math.sin(x / 30) * 2), y = top + j; if (j > 19 - hash(x >> 3, 1, 5) * 3) continue; img.px(x, y, idx(ST, j === 0 ? 6 : j === 1 ? 5 : x > 138 ? 5 : 3 + (hash(x >> 3, j >> 2, 3) > 0.7 ? 1 : 0) - (j > 15 ? 1 : 0))); }
    for (const [x, y] of [[60, 8], [90, 10], [20, 50], [120, 70]]) { R(img, x, y, 8, 3, LICH[2]); R(img, x + 2, y + 3, 5, 2, LICH[1]); }
    outline(img, ST[0]); return [img, W >> 1, H - 1]; },
  recum() { const W = 100, H = 36, img = new Img(W, H); boulder(img, 2, 4, 96, 32, 91, { b: 3, k: 0.92, n: 12 }); for (let k = 0; k < 4; k++) img.ellipse(30 + k * 14, 18, 3, 3, ST[1]); outline(img, ST[0]); return [img, 50, H - 1]; },
  // the barrow's portal, seen from the side at the mouth of its passage: a great jamb stone, the lintel over the way in
  // (the opening under it is 80 high), kerb stones and a skull set in a niche
  portal() { const W = 86, H = 118, img = new Img(W, H); menhir(img, 30, H - 2, 34, 96, 71, { lean: 0.01 });
    for (let j = 0; j < 20; j++) for (let x = 2; x < 84; x++) { if (j > 17 - hash(x >> 3, 2, 7) * 3) continue; img.px(x, 14 + j, idx(ST, j === 0 ? 6 : j === 1 ? 5 : x > 78 ? 5 : 3 + (hash(x >> 3, j >> 2, 8) > 0.72 ? 1 : 0) - (j > 14 ? 1 : 0))); }
    for (let k = 0; k < 3; k++) img.ellipse(26 + k * 2, 44 + k * 14, 7, 6, (x, y, u, v) => (Math.abs(Math.hypot(u, v) - 0.68) < 0.24 ? ST[1] : 0));   // spirals worn to rings
    boulder(img, 56, H - 20, 26, 20, 5, { b: 3 }); skull(img, 66, H - 24); outline(img, ST[0]); return [img, 30, H - 1]; },
  // orthostats lining the passage (a 64 px run, 80 high), and a capstone of its roof
  ortho() { const W = 64, H = 82, img = new Img(W, H); R(img, 0, 0, W, H, EA[0]); for (const [x, w, hh] of [[1, 20, 76], [22, 18, 80], [41, 22, 72]]) { for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) img.px(x + i, H - 1 - j, idx(ST, 1 + (i > w - 4 ? 1 : 0) + (j > hh - 3 ? 1 : 0) - (hash((x + i) >> 2, j >> 3, 3) > 0.8 ? 1 : 0))); } return [img, 0, H - 1]; },
  cap() { const W = 56, H = 16, img = new Img(W, H); for (let j = 0; j < 14; j++) for (let x = 1; x < W - 1; x++) { if (j > 11 - hash(x >> 2, 1, 3) * 3) continue; img.px(x, j, idx(ST, j === 0 ? 5 : 3 + (x > W - 5 ? 1 : 0) - (j > 8 ? 1 : 0))); } outline(img, ST[0]); return [img, 0, 0]; },
  // the mound itself, seen behind the stones: a long hump of pale turf, kerb stones along its foot
  mound() { const W = 330, H = 84, img = new Img(W, H); img.ellipse(W / 2, H + 60, W / 2 - 4, H + 56, (x, y, u, v) => { if (y >= H) return 0; const d = Math.hypot(u, v); return d > 0.99 ? GRAVE[4] : idx(GRAVE, 2 + (u > 0.25 ? 1 : 0) - (hash(x >> 4, (y + (x >> 4) * 3) >> 3, 5) > 0.8 ? 1 : 0)); });
    for (let x = 12, k = 0; x < W - 24; x += 20 + Math.floor(hash(k, 1, 9) * 22), k++) { const w = 14 + Math.floor(hash(k, 2, 9) * 12), hh = 10 + Math.floor(hash(k, 3, 9) * 14); boulder(img, x, H - hh, w, hh, x, { b: 2, MR: GRAVE }); } outline(img, YEW[0]); return [img, W >> 1, H - 1]; },
  // offerings at the door: a leaning slab, a pot, bones
  offer() { const W = 60, H = 40, img = new Img(W, H); menhir(img, 16, H - 1, 18, 34, 81, { lean: 0.18 }); img.ellipse(40, H - 8, 7, 8, (x, y, u, v) => idx(RT, 2 + (u > 0.2 ? 1 : 0) - (v > 0.4 ? 1 : 0))); R(img, 36, H - 17, 9, 2, RT[4]); skull(img, 50, H - 6); R(img, 46, H - 2, 10, 2, BONE[2]); outline(img, ST[0]); return [img, 30, H - 1]; },
};
// ================================================================ 6. the blighted wood, the font's clearing, the road in
const P6 = {
  // a charcoal burner's clamp (about 80 tall): a turfed mound, alight inside, its vents glowing, the smoke standing up
  clamp() { const W = 150, H = 150, img = new Img(W, H), cx = 70;
    smoke(img, cx + 2, H - 76, 70, ASH[2], 5); smoke(img, cx + 30, H - 56, 40, ASH[1], 3);
    img.ellipse(cx, H + 6, 62, 82, (x, y, u, v) => { if (y >= H) return 0; const d = Math.hypot(u, v), k = Math.floor((x + (y >> 3) * 6) / 14); return d > 0.97 ? ASH[3] : idx(k % 3 ? EA : CHAR, 2 + (u > 0.3 ? 1 : u < -0.5 ? -1 : 0) - (hash(k, y >> 3, 6) > 0.7 ? 1 : 0)); });
    post(img, cx - 2, H - 88, 4, 14, { R: CHAR, b: 2 });
    for (const [dx, dy] of [[-34, -22], [-8, -44], [22, -30], [40, -12], [-48, -8]]) { const x = cx + dx, y = H + dy; R(img, x - 1, y - 1, 6, 5, CHAR[0]); R(img, x, y, 4, 3, EMB[2]); R(img, x + 1, y, 2, 2, EMB[4]); R(img, x, y + 2, 4, 1, EMB[1]); warm(img, x + 2, y + 1, 14, { core: 0.5 }); }
    for (let x = 12; x < 128; x += 9) if (hash(x, 3, 3) > 0.4) R(img, x, H - 3 - hash(x, 1, 3) * 2, 6, 3, CHAR[2]);
    outline(img, CHAR[0]); return [img, cx, H - 1]; },
  // the burners' hut: a cone of poles laid with turf (about 116 tall), its doorway 72 high, a lantern hung by it
  burnhut() { const W = 124, H = 122, img = new Img(W, H), cx = 60;
    img.poly([[6, H - 1], [cx - 4, 14], [cx + 6, 14], [116, H - 1]], (x, y) => { const row = Math.floor(y / 9), k = Math.floor((x + row * 5) / 13), e = y % 9 === 8; return e ? EA[1] : idx(k % 4 === 0 ? MO : EA, 3 + ((x - cx) / (y * 0.5 + 4) > 0.2 ? 1 : (x - cx) / (y * 0.5 + 4) < -0.5 ? -1 : 0) - (hash(k, row, 4) > 0.7 ? 1 : 0)); });
    for (const dx of [-7, -2, 3, 8]) branch(img, [[cx + dx * 0.4, 18], [cx + dx, 2]], 3, 2, { R: BK, b: 3 });
    img.poly([[cx - 14, H - 1], [cx - 9, H - 74], [cx + 16, H - 74], [cx + 22, H - 1]], (x, y) => (x > cx + 12 ? EA[1] : EA[0])); post(img, cx - 17, H - 76, 4, 76, { R: BK, b: 3 }); post(img, cx + 20, H - 76, 4, 76, { R: BK, b: 3 }); beam(img, cx - 19, H - 79, 46, 4, { R: BK, b: 3 });
    lantern(img, cx + 34, H - 70); warm(img, cx + 34, H - 62, 34, { core: 0.5 });
    outline(img, OL); return [img, cx, H - 1]; },
  // cordwood stacked for the clamps, and sacks of charcoal by it
  cord() { const W = 120, H = 50, img = new Img(W, H); for (let row = 0; row < 4; row++) for (let i = 0; i < 9 - (row > 2 ? 1 : 0); i++) logEnd(img, 8 + i * 12 + (row & 1) * 6, H - 7 - row * 11, 6, { k: 1 }); for (const x of [0, W - 4]) post(img, x, 4, 4, H - 4, { R: BK, b: 2 }); outline(img, OL); return [img, 0, H - 1]; },
  sacks() { const W = 64, H = 40, img = new Img(W, H); for (const [x, y, hh] of [[4, H - 30, 30], [24, H - 34, 34], [44, H - 26, 26]]) { img.ellipse(x + 8, y + hh / 2, 9, hh / 2, (xx, yy, u, v) => idx(SACK, 2 + (u > 0.2 ? 1 : 0) - (v > 0.5 ? 1 : 0))); R(img, x + 5, y - 2, 6, 4, SACK[3]); R(img, x + 4, y + 2, 8, 1, ROPE[2]); } R(img, 14, H - 4, 30, 4, CHAR[1]); R(img, 18, H - 6, 14, 2, CHAR[2]); outline(img, OL); return [img, W >> 1, H - 1]; },
  // the ferry's post on the bank, its rope gone slack into the water; the raft sunk at mid-ford
  ferrypost() { const W = 30, H = 96, img = new Img(W, H); trunk(img, 12, 8, H - 1, 10, { wb: 13, seed: 3, R: WD, b: 2 }); for (let k = 0; k < 4; k++) R(img, 5, 18 + k * 3, 15, 2, ROPE[3 - (k & 1)]); R(img, 6, 6, 13, 3, WD[4]); for (let i = 0; i < 16; i++) { img.px(19 + (i >> 1), 24 + i * 4, ROPE[2]); img.px(19 + (i >> 1), 25 + i * 4, ROPE[2]); img.px(19 + (i >> 1), 26 + i * 4, ROPE[1]); } outline(img, OL); return [img, 12, H - 1]; },
  raft() { const W = 100, H = 20, img = new Img(W, H); for (let k = 0; k < 9; k++) logSide(img, 3 + k * 10, 12 + k * 10, 5 + (k % 2), 9, { R: CHAR, b: 2 }); R(img, 3, 9, 92, 2, ROPE[2]); outline(img, OL); return [img, 50, 14]; },
  // a lantern on a tall iron crook (132 tall): the light is well over his head
  crook() { const W = 40, H = 134, img = new Img(W, H); for (let y = 12; y < H; y++) { img.px(10, y, IR[2]); img.px(11, y, IR[4]); img.px(12, y, IR[3]); } for (let a = 0; a < 26; a++) { const t = Math.PI * (a / 25), x = 20 - Math.cos(t) * 9, y = 13 - Math.sin(t) * 9; R(img, x, y, 2, 2, IR[a > 12 ? 4 : 3]); } R(img, 28, 13, 2, 6, IR[3]);
    lantern(img, 29, 20); R(img, 6, H - 5, 11, 5, ST[3]); R(img, 6, H - 5, 11, 1, ST[5]); warm(img, 29, 27, 26, { core: 0.5 }); outline(img, OL); return [img, 11, H - 1]; },
  // the ring of old stones round the font: low, rounded, sunk, mossed (three of them)
  ringst(v) { const hh = [44, 58, 36][v], w = [30, 26, 38][v], img = new Img(w + 8, hh + 4); boulder(img, 4, 2, w, hh + 2, 500 + v, { b: 3, k: 0.9, MR: GRAVE }); for (let k = 0; k < 2; k++) R(img, 10 + k * 8, 16 + k * 9, 6, 2, ST[1]); outline(img, ST[0]); return [img, (w + 8) >> 1, hh + 3]; },
  // a boundary pier of Phobos on the paved road: dressed stone, the bell cut in its face, a lamp on an iron bracket
  pier6() { const W = 50, H = 116, img = new Img(W, H); for (let k = 0; k < 9; k++) block(img, 8, H - 12 * (k + 1), 26, 12, 3 + (k % 2 ? 0 : 0)); block(img, 4, H - 8, 34, 8, 3); block(img, 5, H - 116, 32, 8, 4); bellDevice(img, 21, H - 70, ST, 5); bellDevice(img, 21, H - 70, ST, 1);
    bellDevice(img, 21, H - 70, [ST[1], ST[1], ST[1], ST[1], ST[6], ST[6]], 3);
    R(img, 34, H - 96, 10, 2, IR[3]); R(img, 42, H - 96, 2, 6, IR[3]); lantern(img, 43, H - 90); warm(img, 43, H - 83, 30, { core: 0.5 }); outline(img, ST[0]); return [img, 21, H - 1]; },
  // the last milestone: PHOBOS, a mile; the bell over the numeral
  milestone() { const W = 34, H = 50, img = new Img(W, H); for (let j = 0; j < 46; j++) { const hw = j < 12 ? Math.round(Math.sqrt(144 - (12 - j) * (12 - j))) : 12; for (let i = -hw; i < hw; i++) img.px(17 + i, 4 + j, idx(ST, i >= hw - 3 ? 5 : i < -hw + 2 ? 2 : j < 2 ? 6 : 4 - (hash(i >> 2, j >> 3, 3) > 0.8 ? 1 : 0))); }
    bellDevice(img, 17, 12, [ST[1], ST[1], ST[1], ST[1], ST[2], ST[2]], 3); R(img, 16, 30, 2, 10, ST[1]); R(img, 12, 30, 2, 3, ST[1]); R(img, 3, H - 4, 28, 4, ST[3]); outline(img, ST[0]); return [img, 17, H - 1]; },
  // a carter's wain abandoned on the road, a wheel gone, its load of charcoal spilled
  cart() { const W = 150, H = 66, img = new Img(W, H); bmCart(img, 30, H - 1, { w: 76, r: 18, load: (im, x, bed, w) => { for (let k = 0; k < 5; k++) im.ellipse(x + 10 + k * 13, bed - 5 - (k % 2) * 3, 8, 7, (xx, yy, u, v) => idx(SACK, 2 + (u > 0.2 ? 1 : 0) - (v > 0.4 ? 1 : 0))); } });
    bmWheel(img, 18, H - 9, 18); for (let y = H - 7; y < H; y++) for (let x = 0; x < 40; x++) if (img.a(x, y) && y > H - 4) img.px(x, y, 0); R(img, 100, H - 4, 30, 4, CHAR[1]); R(img, 106, H - 6, 16, 2, CHAR[2]);
    outline(img, OL); return [img, 75, H - 1]; },
  // the toll bar across the road, raised and left so
  tollbar() { const W = 150, H = 120, img = new Img(W, H); post(img, 20, 30, 8, H - 30, { R: WD, b: 2 }); R(img, 18, 28, 12, 3, WD[4]); for (let i = 0; i < 124; i++) { const x = 8 + i, y = Math.round(70 - i * 0.52); R(img, x, y, 1, 5, WD[i % 24 < 12 ? 3 : 2]); img.px(x, y, WD[5]); img.px(x, y + 4, WD[1]); if (i % 24 < 12 && i > 30) R(img, x, y + 1, 1, 3, E.carpet ? E.carpet[2] : RAG[2]); }
    R(img, 2, 62, 14, 14, ST[3]); R(img, 2, 62, 14, 2, ST[5]); block(img, 14, H - 6, 20, 6, 3); outline(img, OL); return [img, 24, H - 1]; },
};
export const PROPS = { 1: P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6 };

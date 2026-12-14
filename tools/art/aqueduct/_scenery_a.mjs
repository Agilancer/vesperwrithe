// Aqueduct scenery A (floor 1): reed beds, sacks, rope, baskets, gear a waterman leaves on the quay.
import { Img, Shape, render, idx, hash, E, St, GR, LF, WA, IC, WD, BK, I, RS, DT, RG, GB, MB, HP, OL, done, bx, cy, cH, ba, mk, moss, mossBlob, bead, water, ashlar, postV, beamH, oak, rod, ringF, rivets, blade, rust, rope, cord, chainV } from './_scenery_kit.mjs';

function bulrushStand() { const img = new Img(24, 48), B = 47;
  const stems = [[4, 38, -2], [8, 44, 0], [12, 33, 1], [16, 42, 2], [20, 30, 2]];
  for (const [x, h, l] of stems) for (let j = 0; j < h; j++) { const xo = Math.round(l * (j / h) ** 2); img.px(x + xo, B - j, GR[3]); if (j < 26) img.px(x + xo + 1, B - j, GR[4]); }
  for (const [x, h, l, head] of [[4, 38, -2, 1], [8, 44, 0, 1], [16, 42, 2, 1], [20, 30, 2, 0]]) { if (!head) continue; const xo = Math.round(l), top = B - h + 1;
    for (let j = 0; j < 9; j++) for (let i = -1; i <= 1; i++) { if ((j === 0 || j === 8) && i !== 0) continue; img.px(x + xo + i, top + 3 + j, WD[i < 0 ? 2 : i === 0 ? 3 : 4]); }
    img.px(x + xo, top + 3, WD[4]); for (let j = 0; j < 3; j++) img.px(x + xo, top + j, GR[3]); for (let j = 4; j < 8; j += 3) img.px(x + xo, top + 3 + j, WD[1]); }
  for (const [x, h, l] of [[2, 14, -4], [5, 20, -3], [9, 16, -1], [11, 22, 4], [14, 15, 3], [18, 19, 5], [21, 12, 4], [7, 11, 3]]) blade(img, x, 47, h, l, 3);
  for (let x = 1; x < 23; x++) { img.px(x, 46, DT[x > 14 ? 3 : 2]); img.px(x, 47, DT[1]); } for (let x = 5; x < 20; x++) img.px(x, 45, DT[x > 12 ? 3 : 2]);
  return done(img); }

function sedgeTuft() { const img = new Img(26, 18);
  const bl = [[3, 11, -7], [5, 14, -6], [7, 16, -4], [9, 13, -2], [11, 17, -1], [13, 15, 2], [15, 17, 4], [17, 13, 5], [19, 15, 7], [21, 11, 7], [23, 9, 6], [12, 10, 5]];
  bl.forEach(([x, h, l], i) => blade(img, x, 17, h, l, i % 3 === 0 ? 4 : 3, i % 4 === 1 ? GR : GR));
  for (let x = 4; x < 22; x++) { img.px(x, 16, GR[2]); img.px(x, 17, LF[3]); } for (let x = 8; x < 18; x++) img.px(x, 15, GR[2]);
  return done(img); }

function siltSack() { const img = new Img(26, 26), sh = new Shape(26, 26);
  sh.poly([[7, 5], [12, 5], [14, 9], [18, 14], [20, 21], [4, 21], [3, 14], [6, 9]], 1); sh.poly([[7, 5], [8, 1], [10, 3], [12, 0], [13, 5]], 1); sh.ell(18, 22, 7, 3, 2);
  render(img, sh, { 1: cy(RG, 2, { tone: (i, y, li, w) => ((hash(li >> 1, y >> 3, 4) > 0.8) ? -1 : 0) + (y > 17 ? -1 : 0) }), 2: ba(DT, 2) });
  for (let x = 6; x <= 13; x++) { img.px(x, 6, GB[x > 10 ? 3 : 2]); img.px(x, 7, GB[1]); }
  for (const y of [10, 14, 17]) for (let x = 6 + (y > 12 ? -2 : 0); x < 18; x++) if (img.a(x, y) && hash(x >> 2, y, 3) > 0.5) img.px(x, y, RG[x > 12 ? 3 : 1]);
  for (let x = 14; x < 24; x++) if (img.a(x, 19)) img.px(x, 19, DT[3]);
  return done(img); }

function coiledRope() { const img = new Img(30, 14);
  for (let r = 0; r < 3; r++) { const y = 2 + r * 3, x0 = 2 + (r === 1 ? 0 : 1), x1 = 24 - (r === 1 ? 0 : 1);
    for (let j = 0; j < 3; j++) for (let x = x0 + (j === 0 || j === 2 ? 1 : 0); x <= x1 - (j === 0 || j === 2 ? 1 : 0); x++) { const tw = ((x + j) % 4) < 2; img.px(x, y + j, GB[(r === 0 && j === 0) ? 3 : j === 2 ? 1 : tw ? 2 : 1]); } }
  for (let x = 4; x < 24; x += 4) img.px(x, 4, GB[3]);
  for (let r = 0; r < 4; r++) for (let x = 3 + r; x < 23 - r; x++) img.px(x, 11 + (r > 2 ? 0 : 0) - 0, x > 12 ? GB[1] : GB[0]) && 0;
  for (let x = 3; x <= 22; x++) { img.px(x, 11, GB[2]); img.px(x, 12, GB[1]); }
  for (let x = 23; x <= 29; x++) { img.px(x, 11 + (x > 26 ? 1 : 0), GB[x % 2 ? 2 : 1]); img.px(x, 12 + (x > 26 ? 1 : 0), GB[1]); }
  img.px(29, 13, GB[3]); img.px(28, 13, GB[1]); return done(img); }

function fishingCreel() { const img = new Img(24, 26), sh = new Shape(24, 26);
  sh.poly([[4, 8], [20, 8], [22, 24], [2, 24]], 1); sh.poly([[3, 5], [21, 5], [20, 8], [4, 8]], 2); sh.rect(2, 23, 20, 2, 3);
  render(img, sh, { 1: cy(DT, 3, { tone: (i, y) => ((y + (i >> 1)) % 3 === 0 ? -1 : (y % 3 === 1 ? 0 : 0)) }), 2: bx(DT, 4), 3: bx(WD, 2) });
  for (let y = 9; y < 23; y += 3) for (let x = 3; x < 22; x++) if (img.a(x, y) && ((x + y) % 4 < 2)) img.px(x, y, DT[x > 14 ? 4 : 3]);
  img.rect(8, 5, 8, 2, DP0()); // the fish hole in the lid
  for (let i = 0; i < 18; i++) { const x = 3 + i, a = Math.sin(i / 17 * Math.PI); img.px(x, 4 - Math.round(a * 3), HP.leather[i > 9 ? 4 : 3]); img.px(x, 5 - Math.round(a * 3), HP.leather[2]); }
  img.px(12, 6, E.deep[0]); return done(img); }
const DP0 = () => E.deep[1];

function netHeap() { const img = new Img(36, 22), sh = new Shape(36, 22);
  sh.ell(18, 15, 17, 7, 1); sh.rect(1, 18, 34, 4, 1);
  render(img, sh, { 1: ba(RG, 2) });
  for (let k = 0; k < 9; k++) { const cx = 4 + k * 3.4, ry = 3 + (k % 3), y0 = 12 + (k % 2) * 3; for (let a = 0; a <= 12; a++) { const t = Math.PI * (0.1 + 0.8 * a / 12); img.px(Math.round(cx + Math.cos(t) * 4), Math.round(y0 - Math.sin(t) * ry + 3), RG[(k + a) % 2 ? 3 : 2]); } }
  for (const [x, y] of [[5, 16], [14, 11], [22, 13], [29, 17]]) { for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) img.px(x + i, y + j, WD[j === 0 ? 5 : i > 2 ? 4 : 3]); }
  for (let x = 2; x < 34; x += 1) if (img.a(x, 20)) img.px(x, 20, RG[1]); return done(img); }

function woodenBucket() { const img = new Img(22, 22), sh = new Shape(22, 22);
  sh.poly([[3, 6], [17, 6], [16, 19], [4, 19]], 1);
  render(img, sh, { 1: cy(WD, 3, { tone: (i, y, li, w) => (li % 4 === 3 ? -1 : 0) }) });
  for (const [y, w0] of [[8, 3], [16, 4]]) for (let x = w0 - 1; x <= 20 - w0; x++) if (img.a(x, y)) { img.px(x, y, I[x > 12 ? 4 : 3]); img.px(x, y + 1, I[1]); }
  for (let x = 2; x <= 17; x++) img.px(x, 5, WD[x > 12 ? 5 : 4]);
  for (let i = 0; i <= 14; i++) { const x = 3 + i, a = Math.sin(i / 14 * Math.PI); img.px(x, 4 - Math.round(a * 4), I[i > 7 ? 4 : 3]); }
  for (let x = 3; x < 19; x++) img.px(x, 20, x % 5 < 3 ? IC[3] : IC[2]); for (let x = 5; x < 17; x++) img.px(x, 21, IC[1]); for (let x = 12; x < 17; x++) img.px(x, 20, IC[5]);
  img.px(8, 19, IC[4]); return done(img); }

function crabPot() { const W = 30, H = 24, img = new Img(W, H), cx = 14, rx = 13, B = 21, ry = 17;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - B) / ry; if (v > 0 || u * u + v * v > 1) continue;
    const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * 0.55 - v * 0.5 + nz * 0.6; let t = 2 + (l > 0.8 ? 2 : l > 0.5 ? 1 : l > 0.15 ? 0 : -1);
    const rib = Math.abs(((Math.asin(u) / (Math.PI / 7)) % 1 + 1) % 1 - 0.5) > 0.42, ring = ((B - y) % 5) === 0; if (rib || ring) t -= 2; img.px(x, y, idx(WD, t)); }
  for (let x = 0; x < W - 1; x++) { img.px(x, 21, WD[x > 18 ? 3 : 2]); img.px(x, 22, WD[1]); img.px(x, 23, WD[0]); }
  img.rect(19, 12, 7, 6, E.deep[0]); img.rect(20, 13, 5, 4, E.deep[1]); for (let x = 19; x < 26; x++) img.px(x, 12, WD[4]); for (let y = 12; y < 18; y++) img.px(26, y, WD[3]);
  for (let i = 0; i <= 8; i++) { const a = Math.sin(i / 8 * Math.PI); img.px(10 + i, 2 - Math.round(a * 2) + 1, GB[i % 2 ? 2 : 3]); img.px(10 + i, 3 - Math.round(a * 2) + 1, GB[1]); }
  return done(img); }

function corkBuoy() { const img = new Img(34, 24);
  for (let y = 6; y < 22; y++) for (let x = 2; x < 18; x++) { const u = (x + 0.5 - 10) / 8, v = (y + 0.5 - 14) / 8; if (u * u + v * v > 1) continue; const nz = Math.sqrt(1 - u * u - v * v), l = u * 0.55 - v * 0.5 + nz * 0.6; img.px(x, y, idx(WD, 3 + (l > 0.8 ? 2 : l > 0.5 ? 1 : l > 0.15 ? 0 : -1))); }
  for (const x0 of [6, 10, 14]) for (let y = 7; y < 21; y++) if (img.a(x0, y)) img.px(x0, y, (y + x0) % 3 ? GB[1] : GB[2]);
  for (let x = 4; x < 17; x++) if (img.a(x, 13)) img.px(x, 13, GB[x > 11 ? 2 : 1]);
  ringF(img, 10, 4, 3, I, 3, 1); cord(img, 13, 6, 31, 21, GB, 2, 3); for (let x = 20; x < 33; x++) img.px(x, 22, GB[1]);
  for (let x = 2; x < 18; x++) img.px(x, 22, DT[1]); return done(img); }

function paddleAndHook() { const img = new Img(44, 66);
  // a squat iron-banded oak post with a ring, two poles leant against it
  postV(img, 28, 10, 10, 54, WD, 2, { grain: (i, j) => (hash(i, j >> 3, 7) > 0.8 ? -1 : 0) }); for (let x = 28; x < 38; x++) { img.px(x, 9, WD[4]); img.px(x, 8, WD[3]); }
  for (const y of [20, 48]) for (let x = 28; x < 38; x++) { img.px(x, y, I[x > 34 ? 4 : 3]); img.px(x, y + 1, I[1]); } rivets(img, [[30, 21], [35, 49]]);
  ringF(img, 33, 32, 3, I, 3, 1); rust(img, 28, 44, 9, 8, 3);
  moss(img, 28, 37, 6, 14, 2, 4);
  rod(img, 6, 63, 27, 18, WD, 2, 2); rod(img, 3, 63, 9, 49, WD, 3, 5); // the paddle: a long shaft up to the post, its blade on the floor
  rod(img, 14, 63, 27, 24, WD, 3, 2); for (let k = 0; k < 4; k++) { img.px(24 + k, 23 - k * 0 + (k > 2 ? 1 : 0), I[3 + (k > 1 ? 1 : 0)]); } // hook
  img.px(25, 22, I[4]); img.px(24, 23, I[3]); img.px(24, 24, I[2]);
  for (let x = 2; x < 28; x++) img.px(x, 65, DT[1]); return done(img); }

export const ITEMS = [
  { k: 'bulrush_stand', title: 'Stand of bulrushes, brown heads on tall stems, mud at the foot', at: 'floor', paint: bulrushStand },
  { k: 'sedge_tuft', title: 'Arching tuft of sedge', at: 'floor', paint: sedgeTuft },
  { k: 'silt_sack', title: 'Sack of dredged silt, tied at the neck, spilling at the foot', at: 'floor', paint: siltSack },
  { k: 'coiled_rope', title: 'Hawser coiled in three turns with its end trailing', at: 'floor', paint: coiledRope },
  { k: 'fishing_creel', title: 'Wicker fishing creel with a strap and a hole in the lid', at: 'floor', paint: fishingCreel },
  { k: 'net_heap', title: 'Heap of drying net with cork floats', at: 'floor', paint: netHeap },
  { k: 'wooden_bucket', title: 'Iron-hooped oak bucket with a bail, a puddle at its foot', at: 'floor', paint: woodenBucket },
  { k: 'crab_pot', title: 'Withy crab pot with a funnel mouth and a rope loop', at: 'floor', paint: crabPot },
  { k: 'cork_buoy', title: 'Cork buoy roped in a net, a line trailing', at: 'floor', paint: corkBuoy },
  { k: 'paddle_and_hook', title: 'Iron-banded post with a paddle and a boat hook leant on it', at: 'floor', paint: paddleAndHook },
];

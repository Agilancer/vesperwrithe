// columns and posts, at floor, 100 to 130 tall. Roster in _extras_a.mjs. Each stands on the foot of its picture.
import { D, Img, ST, DP, IR, WD, BK, EA, LM, RP, hash, hl, vl, rc, lineC, sblocks, timber, nail, band, DL, done } from './_extras_kit.mjs';

const blk = (img, x, y, w, h, t = 4) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c = ST[t];
  if (j === h - 1 || i === 0) c = ST[2]; else if (j === 0 || i === w - 1) c = ST[Math.min(6, t + 1)]; else if (j === h - 2) c = ST[t - 1]; img.px(x + i, y + j, c); } };
const ring = (img, cx, cy, r, c, c2) => { for (let a = 0; a < 40; a++) { const t = a / 40 * 6.2832, x = Math.round(cx + Math.cos(t) * r), y = Math.round(cy + Math.sin(t) * r); img.px(x, y, Math.cos(t) > 0.2 || Math.sin(t) < -0.6 ? c2 : c); } };

// ---------------------------------------------------------------- flagstaff: a stone socket, a plain deal mast banded in iron, a flat truck, a cross-tree, a halyard down to a cleat 40 px over the floor (the staff runs on above the picture)
const flagstaff = () => {
  const img = new Img(26, 128);
  timber(img, 9, 5, 7, 112, { seed: 3, b: 2 });
  rc(img, 8, 0, 9, 4, DL[2]); hl(img, 8, 0, 9, DL[4]); hl(img, 8, 3, 9, DL[0]);
  timber(img, 1, 12, 24, 3, { vert: false, seed: 4, b: 2 }); rc(img, 11, 10, 3, 7, IR[2]); hl(img, 11, 10, 3, IR[4]);
  vl(img, 24, 15, 3, IR[3]);
  band(img, 9, 34, 7, 2); band(img, 9, 96, 7, 2);
  rc(img, 17, 18, 3, 3, IR[2]); hl(img, 17, 18, 3, IR[4]);
  for (let y = 21; y < 86; y++) img.px(18, y, y % 3 ? RP[3] : RP[2]);
  rc(img, 16, 85, 5, 2, IR[3]); hl(img, 16, 85, 5, IR[5]); rc(img, 19, 84, 2, 4, IR[2]); rc(img, 15, 85, 2, 2, IR[2]);
  hl(img, 17, 87, 3, RP[3]); vl(img, 17, 88, 3, RP[2]);
  sblocks(img, 2, 109, 22, 18, { seed: 2 }); hl(img, 1, 108, 24, ST[6]); hl(img, 1, 109, 24, ST[5]); blk(img, 1, 107, 24, 3, 5);
  return done(img); };

// ---------------------------------------------------------------- drill_quintain_post: a deal post on a stone footing; an arm turns on a pin at its head, a plank target hung from one end and a sandbag from the other; both hang no lower than 90 over the floor
const quintain = () => {
  const img = new Img(46, 118);
  timber(img, 18, 8, 9, 104, { seed: 6, b: 2 });
  timber(img, 1, 5, 44, 5, { vert: false, seed: 7, b: 2 }); rc(img, 20, 1, 5, 4, IR[2]); hl(img, 20, 1, 5, IR[4]); rc(img, 22, 4, 1, 6, IR[0]);
  vl(img, 4, 10, 6, RP[3]); vl(img, 5, 10, 6, RP[2]); vl(img, 11, 10, 6, RP[3]); vl(img, 12, 10, 6, RP[2]);
  // the plank target: vertical planks in a round, an iron ring boss
  for (let y = 16; y < 30; y++) for (let x = 1; x < 15; x++) { const dx = x - 7.5, dy = y - 22.5; if (dx * dx + dy * dy <= 49) { const bi = Math.floor((x - 1) / 4); img.px(x, y, (x - 1) % 4 === 0 ? DL[0] : (x - 1) % 4 === 3 ? DL[3] : DL[1 + (bi % 2)]); } }
  ring(img, 8, 22, 3, ST[4], ST[5]); rc(img, 7, 21, 2, 2, IR[3]);
  // the sandbag counterweight: a canvas sack tied at the neck
  rc(img, 36, 15, 9, 13, RP[2]); rc(img, 37, 14, 7, 2, RP[2]); hl(img, 36, 15, 9, RP[3]); vl(img, 44, 16, 12, RP[4]); hl(img, 38, 27, 6, RP[1]); rc(img, 38, 12, 4, 3, RP[1]); hl(img, 37, 14, 6, RP[0]); vl(img, 38, 18, 6, RP[1]); vl(img, 41, 20, 5, RP[1]);
  vl(img, 40, 10, 3, RP[3]);
  blk(img, 8, 106, 29, 12, 4); hl(img, 8, 112, 29, ST[2]);
  return done(img); };

// ---------------------------------------------------------------- gate_pier: a slate pier of stretcher-and-header courses, a plain flat cap with no ball, a plinth, and two iron pintles standing out of its inner face for a gate leaf
const gatePier = () => {
  const img = new Img(32, 112);
  sblocks(img, 2, 8, 24, 92, { seed: 4, rim: true });
  blk(img, 0, 100, 28, 12, 3); hl(img, 1, 104, 26, ST[2]);
  blk(img, 0, 0, 28, 8, 5); hl(img, 0, 0, 28, ST[6]); hl(img, 0, 7, 28, ST[1]);
  for (const y of [28, 66]) { rc(img, 26, y, 6, 3, IR[2]); hl(img, 26, y, 6, IR[4]); rc(img, 28, y - 1, 2, 5, IR[3]); hl(img, 26, y + 2, 6, IR[0]); }
  return done(img); };

// ---------------------------------------------------------------- lamp_post_cold: a slim iron post on a stone foot, a lamplighter's rung, a square lantern with a flat hood; the glass is dark: the lamp is out
const lampPost = () => {
  const img = new Img(24, 124);
  rc(img, 10, 32, 4, 80, IR[2]); vl(img, 10, 32, 80, IR[1]); vl(img, 13, 32, 80, IR[4]); band(img, 9, 56, 6, 2); band(img, 9, 92, 6, 2);
  rc(img, 4, 66, 16, 2, IR[3]); hl(img, 4, 66, 16, IR[5]); rc(img, 3, 65, 2, 4, IR[2]); rc(img, 19, 65, 2, 4, IR[2]);
  rc(img, 8, 30, 8, 3, IR[3]); hl(img, 8, 30, 8, IR[5]);
  rc(img, 5, 12, 14, 18, IR[1]); rc(img, 7, 14, 10, 14, DP[0]); rc(img, 8, 15, 8, 12, DP[1]); vl(img, 12, 14, 14, IR[2]); hl(img, 8, 15, 3, ST[3]); vl(img, 5, 12, 18, IR[3]); vl(img, 18, 12, 18, IR[4]);
  for (let k = 0; k < 4; k++) rc(img, 3 + k, 8 + k, 18 - 2 * k, 1, k > 1 ? IR[3] : IR[2]); rc(img, 4, 7, 16, 1, IR[4]); rc(img, 10, 3, 4, 4, IR[3]); hl(img, 10, 3, 4, IR[5]);
  blk(img, 5, 106, 14, 18, 4); hl(img, 4, 105, 16, ST[6]); hl(img, 5, 112, 14, ST[2]);
  return done(img); };

// ---------------------------------------------------------------- hitching_post: a tall stable-yard tie post with a tie bar through its head, two iron rings on eye plates, rope-worn rubs, set in a stone collar
const hitching = () => {
  const img = new Img(30, 104);
  timber(img, 11, 6, 8, 92, { seed: 9, b: 2 }); rc(img, 10, 2, 10, 4, DL[3]); hl(img, 10, 2, 10, DL[4]); hl(img, 10, 5, 10, DL[0]);
  rc(img, 3, 14, 24, 3, IR[2]); hl(img, 3, 14, 24, IR[4]); hl(img, 3, 16, 24, IR[0]); rc(img, 3, 14, 2, 3, IR[3]); rc(img, 25, 14, 2, 3, IR[3]);
  for (const y of [42, 62]) { rc(img, 12, y - 2, 6, 3, IR[2]); hl(img, 12, y - 2, 6, IR[4]); ring(img, 15, y + 4, 4, IR[3], IR[5]); ring(img, 15, y + 4, 3, IR[2], IR[4]); }
  hl(img, 12, 52, 6, DL[0]); hl(img, 12, 53, 6, DL[3]); hl(img, 12, 72, 6, DL[3]); hl(img, 12, 73, 6, DL[0]);
  blk(img, 5, 94, 20, 10, 4); hl(img, 4, 93, 22, ST[6]); rc(img, 10, 90, 10, 4, DL[1]);
  return done(img); };

// ---------------------------------------------------------------- timber_post: a barrack gallery post with a head beam and two blunt knee braces, a stone footing with an iron dowel plate
const timberPost = () => {
  const img = new Img(34, 112);
  timber(img, 13, 14, 8, 88, { seed: 12, b: 2 });
  timber(img, 0, 3, 34, 9, { vert: false, seed: 13, b: 2 }); rc(img, 0, 3, 2, 9, DL[0]); rc(img, 32, 3, 2, 9, DL[0]);
  for (let k = 0; k < 10; k++) { rc(img, 11 - k, 22 - k, 3, 3, DL[2]); rc(img, 20 + k, 22 - k, 3, 3, DL[3]); }
  band(img, 13, 52, 8, 2); nail(img, 16, 70);
  blk(img, 8, 100, 18, 12, 4); hl(img, 7, 99, 20, ST[6]); rc(img, 12, 96, 10, 3, IR[2]); hl(img, 12, 96, 10, IR[4]);
  return done(img); };

export const ITEMS_D = [
  D('ex_flagstaff', 'A flagstaff on a stone socket: banded deal mast, truck, cross-tree and halyard to a cleat (runs on above the picture)', 'floor', 26, 128, flagstaff),
  D('ex_drill_quintain_post', 'A quintain: deal post on a footing, a pivoting arm with a plank target and a sandbag, hung no lower than 90', 'floor', 46, 118, quintain),
  D('ex_gate_pier', 'A slate gate pier in stretcher-and-header courses, flat cap, iron pintles for a leaf', 'floor', 32, 112, gatePier),
  D('ex_lamp_post_cold', 'An unlit iron lamp post with a lamplighter\'s rung and a dark square lantern', 'floor', 24, 124, lampPost),
  D('ex_hitching_post', 'A tall stable-yard tie post with a tie bar and two iron rings in a stone collar', 'floor', 30, 104, hitching),
  D('ex_timber_post', 'A barrack gallery post with a head beam, knee braces and a stone footing', 'floor', 34, 112, timberPost),
];

// Armoury scenery, floor props II: lances and standards, the forge's fittings, the gate's warning.
import { Img, Shape, render, stamp, sphere, chainV, cord, planks, bellG, idx, hash, E, Z, HP, Wd, I, St, S, CP, G, Lt, Hm, Rg, Ea, W, FL, WA, DP, BR, Rp, Hy, Pl, OL, done, box, cyl, cylH, ball, flat, mk, mail, pole, studs, CAP, WANT, GB, Bn, Mi } from './_scenery_kit.mjs';

// a tourney lance in its stand: a steel head, a funnel vamplate, a grip, spiral paint, a pennon (drawn to the 72 px cap)
function lanceStand() {
  const H = Math.min(WANT.lance, CAP), img = new Img(26, H), sh = new Shape(26, H), yb = H - 9;
  sh.rect(3, yb, 20, 4, 1); sh.rect(5, yb + 4, 3, 5, 1); sh.rect(18, yb + 4, 3, 5, 1);                          // a foot block with a socket for the butt
  sh.rect(5, yb - 14, 3, 14, 1); sh.rect(18, yb - 14, 3, 14, 1); sh.rect(5, yb - 16, 16, 3, 1);                   // two uprights and a cross-bar with a notch for the shaft
  sh.rect(12, 10, 3, yb - 10, 2);
  sh.poly([[13.5, 0], [15.5, 5], [15.5, 9], [11.5, 9], [11.5, 5]], 3);
  const vy = yb - 30; sh.poly([[8, vy], [19, vy], [16, vy + 7], [11, vy + 7]], 3);
  render(img, sh, { 1: box(Wd, 3), 2: cyl(Wd, 4), 3: box(S, 2) });
  for (let y = 12; y < vy; y++) for (let x = 12; x < 15; x++) { const band = Math.floor((y + (x - 12)) / 4) % 2 === 0; img.px(x, y, band ? (x === 14 ? CP[2] : CP[1]) : (x === 14 ? Bn[2] : Bn[1])); }   // spiral paint
  for (let y = vy + 7; y < vy + 17; y++) for (let x = 12; x < 15; x++) img.px(x, y, Lt[x === 14 ? 4 : x === 12 ? 2 : 3]);                                                      // the grip
  for (let x = 8; x < 19; x++) img.px(x, vy, S[x > 14 ? 3 : 2]); for (let x = 12; x < 16; x++) img.px(x, vy + 6, S[1]);                                                           // the funnel's lip and its dark throat
  for (let y = 9; y < 12; y++) { img.px(12, y, I[4]); img.px(13, y, I[4]); img.px(14, y, I[3]); }
  for (let j = 0; j < 7; j++) for (let i = 0; i < 10 - j; i++) if (i < 9 - j * 0.7) img.px(15 + i, 13 + j + (i >> 2), idx(CP, j < 2 ? 3 : i > 5 ? 1 : 2)); for (let i = 1; i < 8; i++) img.px(15 + i, 14, Bn[1]);   // the pennon, swallow-tailed
  for (let x = 6; x < 21; x++) img.px(x, yb - 15, Wd[5]); for (let x = 4; x < 22; x++) img.px(x, yb + 1, I[x > 12 ? 3 : 2]);
  return done(img);
}
// a standard-bearer's pole: a gilt bell finial, a red cloth with the bell, the butt shod in iron, a cross-tree
function standardPole() {
  const img = new Img(34, 62), sh = new Shape(34, 62); sh.rect(5, 6, 3, 52, 1); sh.rect(2, 55, 9, 3, 3); sh.rect(5, 58, 3, 4, 2); sh.rect(1, 8, 32, 2, 1); sh.poly([[7, 10], [31, 10], [31, 38], [19, 32], [7, 38]], 4); sh.poly([[4, 0], [8, 0], [9, 5], [3, 5]], 5); sh.ell(6, 3, 3, 3, 5);
  render(img, sh, { 1: box(Wd, 3), 2: box(I, 3), 3: box(G, 3), 4: cylH(CP, 2, { tone: (x) => (x % 7 === 2 ? -1 : x % 7 === 5 ? 1 : 0) }), 5: ball(G, 3) });
  bellG(img, 19, 16, G, 2); for (let x = 7; x < 31; x++) img.px(x, 12, G[3]); for (let y = 10; y < 37; y++) img.px(30, y, G[y % 3 ? 2 : 3]); for (let y = 11; y < 36; y++) img.px(8, y, G[2]);
  for (const x of [2, 31]) { img.px(x, 9, G[4]); img.px(x, 10, G[2]); } for (let y = 40; y < 52; y++) img.px(6, y, Wd[y % 5 === 2 ? 2 : 4]); return done(img);
}
// a bellows on a trestle: leather fold, wooden boards, an iron nozzle and a pull lever
function bellows() {
  const img = new Img(42, 34), sh = new Shape(42, 34); sh.poly([[4, 6], [26, 3], [26, 17], [4, 20]], 1); sh.poly([[4, 6], [26, 3], [26, 7], [4, 10]], 2); sh.poly([[4, 16], [26, 13], [26, 17], [4, 20]], 2);
  sh.rect(26, 8, 10, 4, 3); sh.rect(35, 9, 4, 2, 4); sh.rect(5, 20, 3, 13, 5); sh.rect(22, 20, 3, 13, 5); sh.rect(3, 31, 24, 3, 5); sh.line(5, 6, 0, 0, 5, 2); sh.rect(1, 0, 3, 3, 5);
  render(img, sh, { 1: cylH(Lt, 3), 2: box(Wd, 3), 3: box(I, 3), 4: box(I, 4), 5: box(Wd, 2) });
  for (let x = 6; x < 26; x += 4) for (let y = 11; y < 16; y++) img.px(x, y, Lt[1]); for (let y = 8; y < 16; y++) for (let x = 10; x < 24; x += 7) if (sh.get(x, y) === 1) img.px(x + 1, y, Lt[4]);
  for (let y = 6; y < 17; y += 3) { img.px(5, y, I[4]); img.px(25, y - 2, I[4]); } return done(img);
}
// a slack tub: the smith's cooling water at level in a hooped tub, a quenched blade leant in it, a haze of steam
function slackTub() {
  const img = new Img(34, 44), sh = new Shape(34, 44), y0 = 24;
  sh.poly([[3, y0], [29, y0], [30, 43], [2, 43]], 1); sh.line(15, 24, 24, 5, 2, 2);                         // the tub (slightly tapered), the blade
  render(img, sh, { 1: cyl(Wd, 3, { tone: (x) => (x % 5 === 2 ? -1 : 0) }), 2: box(S, 2) });
  for (const y of [28, 33, 40]) for (let x = 0; x < 34; x++) if (sh.get(x, y) === 1) img.px(x, y, I[x > 18 ? 3 : 2]);       // three hoops
  for (let x = 3; x < 30; x++) { img.px(x, 22, Wd[x > 18 ? 5 : 4]); img.px(x, 23, Wd[3]); }                                 // the far rim, lit
  for (let x = 4; x < 29; x++) { img.px(x, 24, x > 20 ? WA[3] : WA[2]); img.px(x, 25, WA[x % 9 < 3 ? 3 : 2]); img.px(x, 26, WA[1]); }   // the water, level, three bands deep
  for (let x = 6; x < 25; x += 8) { img.px(x, 24, E.glass[2]); img.px(x + 1, 24, E.glass[2]); }
  for (let x = 3; x < 30; x++) img.px(x, 27, Wd[x > 18 ? 4 : 2]);                                                        // the near rim over the water
  for (let y = 6; y < 22; y++) { const x = 15 + Math.round((24 - y) * 0.5); img.px(x, y, S[y > 20 ? 1 : 2]); img.px(x + 1, y, S[y > 20 ? 2 : 3]); }  // the blade's flat face, the spine lit
  for (let y = 4; y < 8; y++) { img.px(24, y, Rg[2]); img.px(25, y, Rg[3]); }                                             // the tang, wrapped in rag
  for (const [x, y] of [[16, 25], [17, 24]]) img.px(x, y, E.glass[1]);
  for (let y = 21; y > 5; y--) { const k = 21 - y, cx = Math.round(12 - k * 0.3), hw = 1 + (k >> 2), dens = 0.95 - k * 0.04; for (let x = cx - hw; x <= cx + hw; x++) if ((x + y) % 2 === 0 && hash(x, y, 41) < dens) img.px(x, y, Mi[k < 9 ? 2 : 1]); }   // haze: a dither of the mist ramp, thinning as it rises and drifts
  return done(img);
}
// charcoal: split sacks, a mound of black lumps
function charcoalHeap() {
  const img = new Img(38, 24), sh = new Shape(38, 24); sh.poly([[1, 23], [6, 15], [13, 12], [20, 11], [27, 14], [33, 19], [37, 23]], 1); sh.poly([[2, 23], [3, 11], [13, 7], [15, 23]], 2); sh.poly([[22, 23], [24, 14], [33, 11], [36, 23]], 2);
  render(img, sh, { 1: box(E.earth, 1, { hi: 1 }), 2: cylH(Rg, 2, { tone: (x, y) => ((x + y) % 6 === 0 ? -1 : 0) }) });
  for (let k = 0; k < 26; k++) { const x = 4 + ((k * 7) % 31), y = 12 + ((k * 5) % 10); if (sh.get(x, y) === 1) { img.px(x, y, Ea[3]); img.px(x + 1, y, Ea[4]); img.px(x, y + 1, Ea[1]); } }
  for (let x = 4; x < 13; x++) img.px(x, 8, Rg[1]); for (const [x, y] of [[6, 14], [28, 16], [10, 19]]) img.px(x, y, FL[1]); return done(img);
}
// a stack of iron ingots, cross-laid
function ingotStack() {
  const img = new Img(34, 24); const ing = (x, y, w, b) => { for (let j = 0; j < 4; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += 2; else if (j === 3) t -= 2; if (i === w - 1) t += 1; if (i === 0 && j > 0) t -= 1; if (j === 1 && i > 0 && i < w - 1 && (i + y) % 5 === 0) t -= 1; img.px(x + i, y + j, idx(I, t)); } for (let i = 1; i < w - 1; i++) img.px(x + i, y + 3, I[1]); };
  for (let k = 0; k < 4; k++) ing(2 + k * 8 - (k > 3 ? 8 : 0), 20, 9, 2 + (k % 2)); for (let k = 0; k < 3; k++) ing(6 + k * 8, 16, 9, 3 - (k % 2)); for (let k = 0; k < 2; k++) ing(10 + k * 8, 12, 9, 2 + k); ing(14, 8, 9, 3); ing(14, 4, 9, 2);
  img.px(17, 9, S[3]); return done(img);
}
// a helm on a pike driven into the earth: a warning, a rag of red tied beneath it
function helmPike() {
  const img = new Img(20, 52), sh = new Shape(20, 52); sh.rect(9, 12, 2, 38, 1); sh.rect(6, 48, 8, 3, 2); sh.ell(10, 8, 6, 6, 3); sh.rect(4, 8, 12, 4, 3); sh.poly([[9, 0], [11, 0], [11, 3], [9, 3]], 3);
  render(img, sh, { 1: cyl(Wd, 3), 2: box(Ea, 3), 3: ball(Hm, 3) });
  for (let x = 5; x < 15; x++) if (x !== 10) img.px(x, 9, DP[0]); for (let y = 6; y < 12; y += 2) img.px(10, y, DP[1]); for (let y = 12; y < 22; y++) { const w = y < 16 ? 2 : y < 20 ? 1 : 0; for (let i = -w - 1; i <= w; i++) if (i !== 0 && i !== -1 + 1 - 1 + 0 || true) img.px(10 + i - (y > 16 ? 0 : 0), y + (i < 0 ? (y > 18 ? 1 : 0) : 0), CP[i > 0 ? 3 : 2]); }
  for (let y = 12; y < 14; y++) img.px(10, y, Wd[3]); for (let y = 36; y < 48; y += 4) for (const dx of [-1, 0, 1]) img.px(10 + dx + 1, y, Ea[2]); return done(img);
}
export const ITEMS = [
  { k: 'lance_stand', title: 'Lance in a stand', at: 'floor', paint: lanceStand },
  { k: 'standard_pole', title: 'Standard-bearer\'s pole', at: 'floor', paint: standardPole },
  { k: 'forge_bellows', title: 'Bellows on a trestle', at: 'floor', paint: bellows },
  { k: 'slack_tub', title: 'Slack tub with steam', at: 'floor', paint: slackTub },
  { k: 'charcoal_heap', title: 'Charcoal sacks', at: 'floor', paint: charcoalHeap },
  { k: 'ingot_stack', title: 'Ingot stack', at: 'floor', paint: ingotStack },
  { k: 'helm_pike', title: 'Helm on a pike', at: 'floor', paint: helmPike },
];

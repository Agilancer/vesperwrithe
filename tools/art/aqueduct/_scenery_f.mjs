// Aqueduct scenery F (wall 2): roots, flowstone, rungs, a valve wheel, a lantern hook, pipework, a crank box, a scupper, a keystone, a corbel.
import { Img, Shape, render, idx, hash, E, St, DP, GR, LF, WA, IC, MS, WD, BK, I, RS, DT, RG, GB, MB, WX, BZ, VG, FL, HR, HP, Z, OL, done, bx, cy, cH, ba, fl, mk, moss, mossBlob, bead, water, tide, ashlar, postV, beamH, oak, rod, ringF, rivets, blade, rust, cord, thread, lime, dn, up, chainV } from './_scenery_kit.mjs';

function rootHangWall() { const img = new Img(32, 60), sh = new Shape(32, 60);
  sh.poly([[4, 0], [28, 0], [26, 5], [20, 8], [14, 6], [8, 8]], 4);
  sh.curve([[8, 5], [6, 16], [11, 28], [7, 42], [9, 57]], 1, 3); sh.curve([[16, 6], [18, 18], [14, 30], [20, 44], [18, 58]], 2, 4); sh.curve([[23, 5], [25, 16], [22, 26], [26, 38]], 3, 3);
  render(img, sh, { 1: cy(BK, 3), 2: cy(BK, 4), 3: cy(BK, 3), 4: bx(E.deep, 1) });
  for (let y = 0; y < 8; y++) for (let x = 5; x < 28; x++) if (sh.get(x, y) === 4 && y > 2) img.px(x, y, E.deep[0]);
  for (const [x, y, dx] of [[9, 24, -3], [12, 34, 2], [8, 46, -2], [19, 38, 3], [22, 26, 3], [17, 24, -2]]) { for (let i = 0; i < 6; i++) img.px(x + Math.round(dx * i / 5), y + i, BK[i < 3 ? 3 : 2]); }
  for (const [x, y] of [[8, 57], [18, 58], [26, 39]]) { img.px(x, y + 1, BK[2]); img.px(x - 1, y + 2, BK[1]); }
  for (let x = 4; x < 28; x++) { img.px(x, 0, St[5]); } for (const [x, y] of [[3, 9], [29, 6], [27, 10]]) { img.rect(x, y, 3, 2, St[3]); img.px(x + 1, y, St[5]); }
  for (let y = 8; y < 50; y += 5) { img.px(15, y, GR[2]); }
  return done(img); }

function limeFlowstone() { const img = new Img(36, 58);
  const lobes = [[8, 7, 38, 0], [28, 6, 34, 1], [18, 9.5, 54, 2]];
  for (const [cx, w0, len, s] of lobes) for (let y = 0; y < len; y++) { const t = y / len, half = Math.max(1.2, w0 * (1 - Math.pow(t, 1.6)) + Math.sin(y / 4 + s) * 0.6), a = Math.round(cx - half), b = Math.round(cx + half);
    for (let x = a; x < b; x++) { const u = (x + 0.5 - a) / (b - a); let tn = 4 + (u < 0.14 ? -2 : u < 0.3 ? -1 : u < 0.6 ? 0 : u < 0.85 ? 1 : 2); if (y % 9 === 8) tn -= 1; if (y < 3) tn = 3; img.px(x, y, idx(MB, tn)); } }
  for (let x = 2; x < 34; x++) { img.px(x, 0, MB[5]); img.px(x, 1, MB[4]); img.px(x, 2, MB[3]); img.px(x, 3, x % 6 < 3 ? St[2] : MB[2]); }
  for (let y = 6; y < 30; y += 7) { img.px(3, y, GR[2]); img.px(3, y + 1, GR[2]); }
  bead(img, 18, 53); for (let y = 49; y < 55; y++) img.px(18, y, MB[3]); bead(img, 8, 38); return done(img); }

function ironRungs() { const img = new Img(22, 74);
  for (let k = 0; k < 6; k++) { const y = 3 + k * 12;
    for (const x of [1, 15]) { img.rect(x, y - 1, 6, 6, St[2]); img.hline(x, x + 5, y - 1, St[3]); img.vline(x, y - 1, y + 4, St[1]); }
    for (let x = 3; x < 19; x++) { img.px(x, y, I[x > 12 ? 5 : 4]); img.px(x, y + 1, I[3]); img.px(x, y + 2, I[1]); }
    for (let j = 0; j < 3; j++) { img.px(2, y + j, I[2]); img.px(19, y + j, I[3]); }
    rust(img, 4 + (k % 3) * 4, y + 2, 5, 8, k); if (k % 2) moss(img, 3, 18, y - 1, y + 1, 1, k, 0.5); }
  return done(img); }

function valveWheelWall() { const img = new Img(34, 34), sh = new Shape(34, 34);
  sh.rect(2, 2, 30, 30, 1); sh.ell(17, 17, 6, 6, 2); render(img, sh, { 1: bx(I, 3), 2: ba(I, 3) });
  rivets(img, [[4, 4], [28, 4], [4, 28], [28, 28]]);
  ringF(img, 17, 17, 13.5, BZ, 4, 3); ringF(img, 17, 17, 14.5, VG, 1, 1);
  for (let a = 0; a < 4; a++) { const ang = a * Math.PI / 2 + 0.4; for (let r = 4; r < 12; r++) { const x = Math.round(17 + Math.cos(ang) * r), y = Math.round(17 + Math.sin(ang) * r); img.px(x, y, BZ[Math.cos(ang) - Math.sin(ang) > 0 ? 5 : 3]); img.px(x + 1, y, BZ[2]); } }
  for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (x * x + y * y <= 9) img.px(17 + x, 17 + y, BZ[x - y > 0 ? 5 : 3]); img.px(17, 17, BZ[1]); img.px(16, 16, BZ[6]);
  for (let x = 12; x < 24; x++) for (const y of [1]) img.px(x, y, I[x > 19 ? 4 : 3]);
  for (let y = 4; y < 28; y += 1) if (y % 5 < 2) img.px(3, y, RS[1]); rust(img, 4, 24, 5, 8, 7); for (let x = 14; x < 19; x++) img.px(x, 31, VG[2]);
  for (const [x, y] of [[6, 10], [24, 8], [10, 26], [26, 24]]) if (img.a(x, y)) img.px(x, y, VG[2]);
  return done(img); }

function lanternHookWall() { const img = new Img(26, 46), sh = new Shape(26, 46);
  sh.rect(1, 3, 6, 18, 1); sh.curve([[5, 8], [14, 6], [20, 8], [21, 14]], 2, 2);
  render(img, sh, { 1: bx(I, 3), 2: cy(I, 4) });
  rivets(img, [[2, 5], [2, 17]]); img.px(21, 15, I[4]); img.px(20, 16, I[3]); ringF(img, 21, 18, 2, I, 3, 1);
  chainV(img, 21, 20, 25, I);
  for (let y = 25; y < 42; y++) for (let x = 15; x < 28; x++) { }
  const x0 = 16; for (let y = 27; y < 40; y++) for (let x = x0; x < x0 + 11; x++) { const edge = x === x0 || x === x0 + 10, mid = x === x0 + 5; img.px(x, y, edge || mid ? I[x === x0 ? 2 : 4] : E.deep[y < 29 ? 1 : 0]); }
  for (let y = 31; y < 38; y++) for (let x = x0 + 1; x < x0 + 10; x++) { if (x === x0 + 5) continue; const d = Math.hypot(x - (x0 + 5), y - 35); if (d < 1.8) img.px(x, y, FL[3]); else if (d < 3) img.px(x, y, FL[2]); else if (d < 4.2) img.px(x, y, FL[1]); }
  for (let x = x0 - 1; x < x0 + 12; x++) { img.px(x, 26, I[x > x0 + 5 ? 5 : 4]); img.px(x, 27, I[2]); img.px(x, 40, I[2]); img.px(x, 41, I[1]); }
  for (let j = 0; j < 3; j++) for (let x = x0 + 2 + j; x < x0 + 9 - j; x++) img.px(x, 25 - j, I[4]);
  return { img: done(img), flames: [[x0 + 5, 33]] }; }

function leadPipeRun() { const img = new Img(52, 44), sh = new Shape(52, 44);
  sh.rect(0, 6, 36, 8, 1); sh.rect(30, 6, 8, 38, 1); sh.rect(28, 3, 5, 14, 2); sh.rect(26, 26, 14, 4, 2);
  render(img, sh, { 1: cH(I, 4, { tone: (i, y) => 0 }), 2: bx(I, 3), });
  for (const y of [7, 8]) for (let x = 0; x < 36; x++) if (img.a(x, y)) img.px(x, y, I[y === 7 ? 5 : 4]);
  for (const x of [6, 17, 45]) { }
  for (const x of [8, 22]) { img.rect(x, 3, 4, 14, I[3]); img.vline(x, 3, 16, I[2]); img.vline(x + 3, 3, 16, I[4]); img.hline(x, x + 3, 3, I[5]); rivets(img, [[x + 1, 5], [x + 1, 12]]); }
  for (let x = 28; x < 33; x++) for (let y = 3; y < 17; y++) img.px(x, y, I[x === 28 ? 2 : x > 31 ? 5 : 4]); rivets(img, [[29, 4], [29, 14]]);
  for (let y = 12; y < 44; y++) img.px(34 + 0, y, y < 14 ? I[4] : img.get(34, y));
  for (let x = 26; x < 40; x++) { img.px(x, 26, I[5]); img.px(x, 29, I[1]); } rivets(img, [[27, 27], [37, 27]]);
  lime(img, 28, 38, 18, 24, 2); for (let y = 30; y < 44; y++) if (y % 5 < 3) img.px(36, y, IC[3]); thread(img, 38, 30, 38, { w: 1, seg: 3, gap: 1 }); bead(img, 38, 40);
  for (let x = 0; x < 10; x++) if (img.a(x, 14)) img.px(x, 14, I[1]); rust(img, 24, 14, 5, 8, 5); moss(img, 0, 28, 5, 9, 1, 3, 0.35);
  for (let y = 18; y < 44; y++) { img.px(32, y, y % 7 < 4 ? St[1] : St[2]); }
  return done(img); }

function crankGearbox() { const img = new Img(36, 32), sh = new Shape(36, 32);
  sh.rect(1, 3, 26, 26, 1); render(img, sh, { 1: bx(I, 3) });
  rivets(img, [[3, 5], [23, 5], [3, 25], [23, 25]]);
  // ratchet wheel with twelve teeth
  const cx = 13, cy0 = 16;
  for (let a = 0; a < 12; a++) { const ang = a * Math.PI / 6; for (let r = 7; r < 11; r++) { const k = r - 7, x = Math.round(cx + Math.cos(ang + k * 0.12) * r), y = Math.round(cy0 + Math.sin(ang + k * 0.12) * r); if (k < 3) img.px(x, y, I[Math.cos(ang) - Math.sin(ang) > 0 ? 5 : 4]); } }
  ringF(img, cx, cy0, 8, I, 4, 2); for (let a = 0; a < 3; a++) { const ang = a * Math.PI * 2 / 3 + 0.5; for (let r = 2; r < 7; r++) img.px(Math.round(cx + Math.cos(ang) * r), Math.round(cy0 + Math.sin(ang) * r), I[3]); }
  for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (x * x + y * y <= 8) img.px(cx + x, cy0 + y, I[x - y > 0 ? 5 : 3]);
  for (let y = 7; y < 14; y++) { img.px(23, y, I[4]); img.px(24, y, I[2]); } for (let x = 17; x < 24; x++) img.px(x, 7, I[5]); img.px(22, 8, I[5]);
  rod(img, cx, cy0, 33, cy0 + 4, I, 3, 2); rod(img, 32, cy0 + 4, 33, cy0 + 13, WD, 3, 3);
  for (const [x, y] of [[8, 12], [18, 21]]) img.px(x, y, RS[1]); rust(img, 3, 22, 8, 7, 3); rust(img, 18, 24, 6, 5, 9);
  moss(img, 1, 26, 2, 6, 1, 3, 0.3); return done(img); }

function scupper() { const img = new Img(38, 26), sh = new Shape(38, 26);
  sh.rect(1, 1, 36, 16, 1); sh.rect(8, 15, 22, 4, 2); render(img, sh, { 1: bx(St, 3), 2: bx(St, 5) });
  ashlar(img, 1, 1, 36, 16, { ch: 8, seed: 12 }); for (let y = 5; y < 12; y++) for (let x = 14; x < 24; x++) img.px(x, y, y === 5 ? St[1] : E.deep[y < 8 ? 0 : 1]);
  for (let x = 13; x < 25; x++) { img.px(x, 4, St[5]); } for (let y = 5; y < 12; y++) { img.px(13, y, St[2]); img.px(24, y, St[4]); }
  for (let x = 8; x < 30; x++) { img.px(x, 18, St[1]); img.px(x, 15, St[5]); }
  for (let y = 19; y < 26; y++) for (let x = 15; x < 23; x++) if ((x + y) % 3 !== 0 || y < 22) img.px(x, y, y < 22 ? St[2] : St[1]);
  for (let y = 12; y < 18; y++) img.px(18, y, IC[y % 3 ? 4 : 2]); bead(img, 19, 21); for (let x = 12; x < 28; x++) img.px(x, 14, IC[2]);
  lime(img, 10, 28, 15, 17, 3); moss(img, 1, 36, 0, 4, 2, 5, 0.5); return done(img); }

function bellKeystone() { const img = new Img(30, 40), sh = new Shape(30, 40);
  sh.poly([[3, 2], [27, 2], [23, 36], [7, 36]], 1); render(img, sh, { 1: bx(St, 3, { hi: 2 }) });
  for (let y = 3; y < 36; y++) { img.px(Math.round(3 + 4 * (y - 2) / 34), y, St[2]); img.px(Math.round(27 - 4 * (y - 2) / 34), y, St[4]); }
  // the bell in relief: a crown, domed shoulders, a flared lip and a clapper; a shadow to the lower left
  const BELL = ['......xx......', '.....xXXx.....', '....xxxXXx....', '...xxxxxXXx...', '...xxxxxXXx...', '...xxxxxXXx...', '..xxxxxxXXXx..', '..xxxxxxxXXx..', '.xxxxxxxxXXXx.', '.xxxxxxxxxXXx.', 'xxxxxxxxxxXXXx', 'xxxxxxxxxxxxXx', 'xXXXXXXXXXXXXx', '..............', '......xx......', '.....xXXx.....'];
  const bx0 = 8, by0 = 6;
  BELL.forEach((row, j) => { for (let i = 0; i < 14; i++) { if (row[i] === '.') continue; const Y = (by0 + j * 1.5) | 0; for (let k = 0; k < 2; k++) img.px(bx0 + i - 1, Y + k + 1, St[1]); } });
  BELL.forEach((row, j) => { for (let i = 0; i < 14; i++) { const ch = row[i]; if (ch === '.') continue; const Y = (by0 + j * 1.5) | 0; for (let k = 0; k < 2; k++) img.px(bx0 + i, Y + k, St[j === 12 ? 6 : j === 11 ? 3 : j === 1 || j === 2 ? 3 : ch === 'X' ? 5 : 4]); } });
  for (let x = 8; x < 23; x++) img.px(x, 28, St[5]);
  moss(img, 3, 27, 1, 5, 2, 8, 0.6); for (let y = 36; y < 40; y++) img.px(15, y, IC[y % 2 ? 4 : 3]); lime(img, 9, 22, 30, 36, 5);
  return done(img); }

function corbelDrip() { const img = new Img(28, 34);
  const steps = [[0, 6, 26], [6, 6, 20], [12, 6, 14], [18, 6, 8], [24, 5, 4]];
  for (const [y0, h, w] of steps) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = 3 + (j === 0 ? 2 : j === h - 1 ? -1 : 0) + (i === w - 1 ? 1 : 0) - (i < 2 ? 1 : 0); if (j === h - 1 && h > 0) t = 2; img.px(i, y0 + j + (y0 > 0 ? 0 : 0), idx(St, t)); }
  for (let y = 0; y < 29; y++) { img.px(0, y, St[1]); img.px(1, y, St[2]); }
  for (let [y0, h, w] of steps) for (let i = 2; i < w; i++) img.px(i, y0 + h - 1, St[1]);
  tide(img, 0, 27, 20); moss(img, 2, 25, 0, 4, 2, 4); lime(img, 2, 7, 24, 28, 6); for (let y = 29; y < 34; y++) img.px(2, y, IC[y % 2 ? 4 : 3]); bead(img, 2, 31);
  return done(img); }

export const ITEMS = [
  { k: 'root_hang_wall', title: 'Tree roots pushing through a cracked wall course', at: 'wall', paint: rootHangWall },
  { k: 'lime_flowstone', title: 'Lime flowstone drape down a wall, ribbed in bands', at: 'wall', paint: limeFlowstone },
  { k: 'iron_rungs', title: 'Six iron rungs leaded into the wall, rusting', at: 'wall', paint: ironRungs },
  { k: 'valve_wheel_wall', title: 'Bronze handwheel on an iron plate, verdigris on the rim', at: 'wall', paint: valveWheelWall },
  { k: 'lantern_hook_wall', title: 'Scrolled iron arm on the wall with a lit lantern hung from it', at: 'wall', paint: lanternHookWall },
  { k: 'lead_pipe_run', title: 'Iron pipe run along the wall and down, clamped, weeping at the flange', at: 'wall', paint: leadPipeRun },
  { k: 'crank_gearbox', title: 'Plate with a ratchet wheel, pawl and a crank handle', at: 'wall', paint: crankGearbox },
  { k: 'scupper', title: 'Stone scupper with a projecting sill and a thread running out', at: 'wall', paint: scupper },
  { k: 'bell_keystone', title: 'Keystone carved with a bell, a drip below', at: 'wall', paint: bellKeystone },
  { k: 'corbel_drip', title: 'Stepped stone corbel with moss above and a lime drip beneath', at: 'wall', paint: corbelDrip },
];

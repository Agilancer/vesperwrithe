// The tilesets of Phobos: one per district (atlas tiles_<district>, lazy: tools/art/packs/phobos.mjs). Each holds what
// the castle's tilesets hold (tools/art/tiles.mjs: fill, back, edges, ledges, stairs, door frames, columns, crack,
// crumble, feat0..5 for the rooms indoors), and the city's own: backIn (the inner wall of its houses; `back` is clear,
// for the streets are open to the sky), h0..h5 (the house fronts along a street), mark (the district's landmark in
// its hub), stall (a market stall), gateL / gateR (the Castle Gate's drum towers).
import { Img, hash, rng, clamp } from '../px.mjs';
import { ENV as E, ARMS as AR, ZOMBIE as Z } from '../palette.mjs';
import { idx, bellDevice } from '../env.mjs';
import { Tex, courses, cells, coursedP, weather, paint, vary3, wpx, Shape, render, edgeSet, ledgeSet, stairSet, doorSet, DOOR, colSet, crackTile, crumbleTile, strut, corbel, chainV, chainS, flame, brazier, barrelUp, crate, skull, boneH, ol } from '../tiles.mjs';
import { LOOK } from './looks.mjs';
import { house, wallTex, windowAt, doorAt, roof, chimney, banner, washing, boneBand, slit, HMAX } from './house.mjs';
import { wavedImg } from '../cloth.mjs';
// the districts whose streets are still grown out of doors (src/phobos.js): the banners on their fronts, landmark and
// towers wave there (src/flags.js), so each picture with one also carries its cloth and what lies under it (../cloth.mjs)
const WAVES = new Set(['approach']);

const T = (R, t) => idx(R, t);
export const HOUSE_W = [6, 8, 7, 9, 5, 10], MARK_W = 16;   // as src/phobos.js has them
const hex = (c) => '#' + [c & 255, (c >> 8) & 255, (c >> 16) & 255].map((v) => v.toString(16).padStart(2, '0')).join('');

// ---------------------------------------------------------------- the ground he walks on
function ground(id, L) {
  const g = L.ground, seed = 900 + id.length * 17;
  const St = E.stone, Ea = E.earth;
  if (g === 'cobbles' || g === 'ash') { const R = g === 'ash' ? AR.ash : St, t = weather(cells(new Tex(64, 64), 8, 8, { seed, k: 1.1 }), seed + 1, 0.2); return { fill: paint(t, R, { base: g === 'ash' ? 1 : 3, joint: g === 'ash' ? 0 : 1, top: 1, east: 1, vary: vary3(seed + 2, 0.15, 0.85) }), R, lip: g === 'ash' ? [AR.ash[3], AR.ash[2], AR.ash[1], AR.obsidian[1]] : [St[6], St[5], St[4], St[2]] }; }
  if (g === 'boards') { const t = coursedP(new Tex(64, 64), 8, 14, 34, seed); return { fill: paint(t, E.wood, { base: 2, joint: 0, top: 1, vary: vary3(seed + 2) }), R: E.wood, lip: [E.wood[4], E.wood[3], E.wood[2], E.wood[0]] }; }
  if (g === 'quay') { const t = weather(coursedP(new Tex(64, 64), 16, 22, 44, seed), seed + 1, 0.3); const f = paint(t, St, { base: 2, joint: 0, top: 1, vary: vary3(seed + 2) }); for (const [x, y, w] of [[4, 16, 6], [30, 48, 5], [50, 32, 4]]) for (let i = 0; i < w; i++) wpx(f, x + i, y, E.grass[i % 2 ? 1 : 2]); return { fill: f, R: St, lip: [St[5], E.grass[2], St[3], St[1]] }; }
  if (g === 'steps') { const t = weather(coursedP(new Tex(64, 64), 16, 16, 32, seed), seed + 1, 0.25); return { fill: paint(t, Ea, { base: 3, joint: 1, top: 1, vary: vary3(seed + 2) }), R: Ea, lip: [Ea[5], Ea[4], Ea[3], Ea[1]] }; }
  if (g === 'earth') {   // the Bone Yards: packed earth, stones and old bone in it
    const t = cells(new Tex(64, 64), 6, 6, { seed, k: 1, gap: 0.7 }), f = paint(t, Ea, { base: 2, joint: 1, top: 0, vary: vary3(seed + 2, 0.3, 0.8) });
    for (const [x, y] of [[8, 20], [40, 8], [24, 46], [52, 40]]) { for (let i = 0; i < 6; i++) { wpx(f, x + i, y, Z.bone[2]); wpx(f, x + i, y + 1, Z.bone[1]); } wpx(f, x - 1, y - 1, Z.bone[2]); wpx(f, x + 6, y - 1, Z.bone[2]); }
    for (const [x, y] of [[14, 36], [44, 56], [58, 14]]) for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) wpx(f, x + i, y + j, St[j === 0 ? 4 : 3]);
    return { fill: f, R: Ea, lip: [E.grass[3], E.grass[2], Ea[3], Ea[2]], grass: true };
  }
  const t = weather(coursedP(new Tex(64, 64), 16, 20, 40, seed), seed + 1, 0.25);   // flags: big dressed stones
  return { fill: paint(t, St, { base: 3, joint: 1, top: 1, vary: vary3(seed + 2) }), R: St, lip: [St[6], St[5], St[4], St[2]] };
}

// ---------------------------------------------------------------- indoors
function backIn(id, L) {
  const img = new Img(128, 128), [R, b, k] = L.wall, kind = k === 'board' || k === 'charred' ? k : k === 'pale' ? 'ashlar' : k, tex = wallTex(kind, R, Math.max(0, b - 1), 77 + id.length);
  for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) img.px(x, y, tex(x, y));
  if (L.timber) { const [TR, tb] = L.timber; for (const x of [0, 64]) for (let y = 0; y < 128; y++) for (let i = 0; i < 6; i++) img.px(x + i, y, T(TR, tb + (i === 0 ? -1 : i === 5 ? 1 : 0))); for (const y of [40, 104]) for (let x = 0; x < 128; x++) for (let j = 0; j < 4; j++) img.px(x, y + j, T(TR, tb + (j === 0 ? 1 : j === 3 ? -1 : 0)));
    for (const x0 of [6, 70]) for (let s = 0; s < 58; s++) for (let i = 0; i < 4; i++) img.px(x0 + s, 44 + Math.round(s * 1.03) % 60 + i * 0, T(TR, tb)); }
  else for (let x = 0; x < 128; x++) for (let j = 0; j < 4; j++) img.px(x, 96 + j, T(L.trim[0], L.trim[1] - 2 + (j === 0 ? 1 : 0)));   // a string course
  if (L.extra.includes('bones')) boneBand(img, 0, 127, 70);
  if (L.extra.includes('soot')) for (let y = 0; y < 50; y++) for (let x = 0; x < 128; x++) if (hash(x >> 2, y >> 2, 5) < 0.5 - y / 100) img.px(x, y, T(AR.obsidian, 0));
  return img;
}
// furniture of the houses (feat0..5): stood on the floor, anchored at the middle of the foot
function furniture(id, L) {
  const Wd = E.wood, I = E.iron, OL = E.deep[0], out = [];
  out.push(() => { const img = new Img(40, 26), sh = new Shape(40, 26); sh.rect(1, 6, 38, 4, 1); sh.rect(4, 10, 3, 16, 2); sh.rect(33, 10, 3, 16, 2); sh.rect(0, 18, 9, 3, 3); sh.rect(31, 18, 9, 3, 3);   // a table and its benches
    render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: Wd, b: 2, mode: 'box' } });
    for (const [x, c] of [[10, E.wax], [18, AR.horn], [27, E.bronze]]) for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) img.px(x + i, 2 + j, T(c, 1 + (i === 3 ? 1 : 0))); ol(img, OL); return img; });
  out.push(() => { const img = new Img(34, 52), sh = new Shape(34, 52); sh.rect(0, 0, 34, 52, 1); for (const y of [12, 26, 40]) sh.rect(2, y, 30, 3, 2);   // shelves of jars and pots
    render(img, sh, { 1: { R: Wd, b: 1, mode: 'flat' }, 2: { R: Wd, b: 3, mode: 'box' } });
    for (const y of [12, 26, 40]) for (let x = 4; x < 30; x += 6) { const R = [AR.ochre, E.earth, AR.jade, AR.ivory][(x + y) % 4], h = 5 + ((x * 7 + y) % 4); for (let j = 0; j < h; j++) for (let i = 0; i < 4; i++) img.px(x + i, y - 1 - j, T(R, 2 + (i === 3 ? 1 : i === 0 ? -1 : 0))); }
    ol(img, OL); return img; });
  out.push(() => { const img = new Img(36, 28), sh = new Shape(36, 28); barrelUp(sh, 2, 8, 12, 20, 1, 2); barrelUp(sh, 18, 10, 11, 18, 1, 2); render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: I, b: 2, mode: 'cyl' } }); crate(img, 16, 0, 14, 10, Wd, 3); ol(img, OL); return img; });
  out.push(() => { const img = new Img(48, 64), sh = new Shape(48, 64), St = L.trim[0], b = L.trim[1];   // a hearth: hood, fire, pot
    sh.rect(2, 26, 44, 38, 1); sh.rect(0, 22, 48, 5, 2); sh.poly([[6, 22], [42, 22], [34, 0], [14, 0]], 3); sh.rect(10, 36, 28, 28, 4);
    render(img, sh, { 1: { R: St, b, mode: 'box' }, 2: { R: St, b: b + 1, mode: 'box' }, 3: { R: St, b: b - 1, mode: 'box' }, 4: { R: E.deep, b: 0, mode: 'flat' } });
    for (let j = 0; j < 8; j++) for (let i = -5; i <= 5; i++) if (Math.hypot(i, j - 4) < 5.5) img.px(24 + i, 44 + j, T(I, 2 + (i > 1 ? 1 : 0))); chainV(img, 24, 36, 44, I); ol(img, OL); return { img, light: [0, -10] }; });
  out.push(() => { const img = new Img(30, 40), sh = new Shape(30, 40); sh.rect(2, 4, 26, 36, 1); sh.rect(0, 0, 30, 5, 2); render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' } });   // a press, its doors
    for (let y = 8; y < 38; y++) img.px(15, y, T(Wd, 0)); for (const x of [12, 18]) { img.px(x, 22, T(E.gold, 3)); img.px(x, 23, T(E.gold, 1)); } ol(img, OL); return img; });
  // the district's own
  const own = {
    barbican: () => { const img = new Img(44, 44), sh = new Shape(44, 44); sh.ell(22, 22, 18, 18, 1); sh.ell(22, 22, 6, 6, 2); for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; sh.line(22, 22, 22 + Math.cos(a) * 17, 22 + Math.sin(a) * 17, 2, 3); } sh.rect(18, 38, 8, 6, 2);   // a capstan wheel of the winch
      render(img, sh, { 1: { R: Wd, b: 1, mode: 'flat' }, 2: { R: Wd, b: 3, mode: 'box' } }); ol(img, OL); return img; },
    cinder: () => { const img = new Img(46, 22), sh = new Shape(46, 22); sh.line(2, 20, 44, 6, 1, 5); sh.line(6, 21, 30, 16, 1, 4); render(img, sh, { 1: { R: AR.ebony, b: 1, mode: 'box' } }); for (const x of [12, 30]) { img.px(x, 13, T(AR.ember, 3)); img.px(x + 1, 13, T(AR.ember, 2)); } ol(img, OL); return img; },
    rookeries: () => { const img = new Img(36, 30), sh = new Shape(36, 30); sh.rect(0, 14, 36, 6, 1); sh.rect(2, 20, 3, 10, 2); sh.rect(31, 20, 3, 10, 2); sh.rect(0, 10, 4, 6, 2); render(img, sh, { 1: { R: AR.linen, b: 2, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' } }); ol(img, OL); return img; },
    chainmarket: () => { const img = new Img(40, 34), sh = new Shape(40, 34); sh.rect(0, 10, 40, 4, 1); sh.rect(2, 14, 36, 20, 2); render(img, sh, { 1: { R: Wd, b: 4, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' } }); for (let x = 6; x < 34; x += 7) { for (let j = 0; j < 8; j++) img.px(x, j + 2, T(I, 3)); for (let i = 0; i < 4; i++) img.px(x - 1 + i, 9, T(E.gold, 3)); } ol(img, OL); return img; },
    wharf: () => { const img = new Img(38, 30), sh = new Shape(38, 30); for (const [x, y] of [[0, 14], [13, 14], [26, 14], [6, 2], [19, 2]]) sh.rect(x, y, 12, 12, 1); render(img, sh, { 1: { R: AR.horn, b: 2, mode: 'box' } }); for (const y of [19, 7]) for (let x = 0; x < 38; x++) if (img.get(x, y) >>> 24) img.px(x, y, T(E.earth, 1)); ol(img, OL); return img; },
    tanners: () => { const img = new Img(40, 40), sh = new Shape(40, 40); sh.rect(0, 0, 40, 4, 1); sh.rect(2, 4, 3, 36, 1); sh.rect(35, 4, 3, 36, 1); sh.poly([[7, 6], [33, 6], [31, 34], [9, 34]], 2); render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: AR.horn, b: 2, mode: 'flat' } }); for (let y = 8; y < 33; y += 6) for (let x = 10; x < 30; x += 5) img.px(x, y, T(E.earth, 1)); ol(img, OL); return img; },
    boneyards: () => { const img = new Img(40, 34), St = E.stone; for (let y = 6; y < 34; y++) for (let x = 0; x < 40; x++) img.px(x, y, T(St, (y === 6 ? 4 : 2) + (x === 39 ? 1 : 0)));   // a niche of skulls
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) skull(img, 3 + c * 9, 10 + r * 8, Z.bone, 2); ol(img, OL); return img; },
    barracks: () => { const img = new Img(40, 48), sh = new Shape(40, 48); sh.rect(0, 44, 40, 4, 1); sh.rect(2, 4, 3, 40, 1); sh.rect(35, 4, 3, 40, 1); sh.rect(0, 2, 40, 3, 1); render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' } });   // a rack of spears and shields
      for (let x = 8; x < 33; x += 5) { for (let y = 4; y < 44; y++) img.px(x, y, T(Wd, 2)); for (let j = 0; j < 5; j++) img.px(x, j, T(E.iron, 4 - (j >> 1))); }
      for (const x of [9, 24]) for (let j = 0; j < 14; j++) for (let i = 0; i < 10; i++) { const k = j / 14, hw = k < 0.5 ? 5 : 5 * Math.sqrt(1 - ((k - 0.5) / 0.5) ** 2); if (Math.abs(i - 4.5) < hw) img.px(x + i, 24 + j, T(E.carpet, 2 + (i > 6 ? 1 : 0))); } ol(img, OL); return img; },
    magesrise: () => { const img = new Img(30, 52), sh = new Shape(30, 52); sh.rect(8, 20, 14, 32, 1); sh.rect(4, 48, 22, 4, 1); sh.ell(15, 12, 10, 10, 2); render(img, sh, { 1: { R: E.marble, b: 3, mode: 'box' }, 2: { R: E.ice, b: 3, mode: 'ball' } }); ol(img, OL); return { img, light: [0, -40] }; },
    dukesrow: () => { const img = new Img(34, 60), sh = new Shape(34, 60); sh.rect(2, 0, 30, 46, 1); sh.rect(5, 3, 24, 40, 2); sh.rect(0, 46, 34, 14, 3); render(img, sh, { 1: { R: E.gold, b: 2, mode: 'box' }, 2: { R: E.deep, b: 1, mode: 'flat' }, 3: { R: Wd, b: 3, mode: 'box' } });   // a gilt mirror over a chest
      for (let y = 6; y < 40; y += 4) for (let x = 8; x < 26; x += 6) img.px(x + (y % 8 ? 0 : 3), y, T(E.sky, 3)); ol(img, OL); return img; },
    approach: () => { const img = new Img(36, 40), sh = new Shape(36, 40); sh.rect(0, 30, 36, 10, 1); for (let k = 0; k < 6; k++) sh.rect(3 + k * 5, 2 + (k % 2) * 3, 3, 28, 2); render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' } }); for (let k = 0; k < 6; k++) for (let j = 0; j < 4; j++) img.px(4 + k * 5, 2 + (k % 2) * 3 - j, T(E.cloud, 4)); ol(img, OL); return img; },   // a sheaf of arrows in a crib
  };
  out.push(own[id]);
  return out;
}
// a market stall: posts, an awning (blood red or the dull ochre of the poorer stalls), a counter of goods
function stall(id) {
  const img = new Img(80, 64), sh = new Shape(80, 64), Wd = E.wood, R = [E.carpet, AR.ochre, E.sky][id.length % 3];
  sh.rect(4, 10, 3, 54, 1); sh.rect(73, 10, 3, 54, 1); sh.rect(2, 38, 76, 5, 2); sh.rect(6, 43, 68, 21, 3); sh.poly([[0, 0], [80, 0], [80, 12], [0, 12]], 4);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 4, mode: 'box' }, 3: { R: Wd, b: 1, mode: 'flat' }, 4: { R, b: 2, mode: 'flat' } });
  for (let x = 0; x < 80; x++) for (let y = 0; y < 13; y++) if (Math.floor(x / 8) % 2) img.px(x, y, T(AR.linen, 2 + (y === 0 ? 1 : 0)));
  for (let x = 0; x < 80; x += 8) for (let j = 0; j < 4; j++) for (let i = j; i < 8 - j; i++) img.px(x + i, 13 + j, Math.floor(x / 8) % 2 ? T(AR.linen, 1) : T(R, 1));
  for (let x = 10; x < 70; x += 7) { const G = [AR.ochre, E.grass, E.blood, AR.horn][x % 4]; for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) if (Math.hypot(i - 2, j - 2) < 2.8) img.px(x + i, 33 + j, T(G, 2 + (i > 2 ? 1 : 0))); }
  ol(img, E.deep[0]); return img;
}

// ---------------------------------------------------------------- the landmarks
// each district's: the thing a man of the city would name it by, stood in the middle of its hub
function mark(id, L) {
  const W = MARK_W * 16, img = new Img(W + 40, HMAX), x0 = 20, base = HMAX - 1, cx = x0 + W / 2, St = L.trim[0], sb = L.trim[1], OL = E.deep[0];
  const tower = (xa, xb, top, o = {}) => { const tex = wallTex(o.kind || L.wall[2], o.R || L.wall[0], o.b ?? L.wall[1], 31 + xa); for (let y = top; y < base; y++) for (let x = xa; x <= xb; x++) img.px(x, y, x === xa ? T(o.R || L.wall[0], (o.b ?? L.wall[1]) - 2) : x === xb ? T(o.R || L.wall[0], (o.b ?? L.wall[1]) + 1) : tex(x, y)); for (let x = xa - 1; x <= xb + 1; x++) for (let j = 0; j < 9; j++) img.px(x, base - 1 - j, T(L.plinth[0], L.plinth[1] + (j === 8 ? 1 : 0))); };
  if (id === 'wharf') {   // the great sluice wheel in its stone race: six spokes, paddles, the water falling off it
    const r = 112, wy = base - 120; tower(x0, x0 + 24, base - 200, { kind: 'ashlar', R: E.stone, b: 2 }); tower(x0 + W - 24, x0 + W, base - 200, { kind: 'ashlar', R: E.stone, b: 2 });
    const sh = new Shape(img.w, HMAX); sh.ring(cx, wy, r - 8, r, 1); sh.ring(cx, wy, r - 40, r - 34, 1); sh.ell(cx, wy, 12, 12, 2);
    for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + 0.26; sh.line(cx, wy, cx + Math.cos(a) * (r - 6), wy + Math.sin(a) * (r - 6), 3, 4); }
    for (let k = 0; k < 24; k++) { const a = (k / 24) * Math.PI * 2, px = cx + Math.cos(a) * (r + 4), py = wy + Math.sin(a) * (r + 4); sh.line(cx + Math.cos(a) * (r - 4), wy + Math.sin(a) * (r - 4), px, py, 4, 4); }
    render(img, sh, { 1: { R: E.wood, b: 2, mode: 'box' }, 2: { R: E.iron, b: 3, mode: 'ball' }, 3: { R: E.wood, b: 2, mode: 'box' }, 4: { R: E.wood, b: 3, mode: 'box' } });
    for (let y = wy - 8; y < wy + 8; y++) for (let x = x0 + 24; x < cx - 12; x++) img.px(x, y, T(E.iron, (y === wy - 8 ? 4 : 2)));   // the axle into the race wall
    for (let y = wy; y < base - 9; y++) for (let x = cx + r - 6; x < cx + r + 8; x++) if ((x + y * 2) % 7 < 3) img.px(x, y, T(E.water, 2 + ((y >> 2) % 2)));
    ol(img, OL); return img;
  }
  if (id === 'chainmarket') {   // the gibbet tower: timber, crow-stepped, chains and an empty cage off its arm
    const xa = cx - 40, xb = cx + 40, top = base - 250; tower(xa, xb, top);
    for (const y of [top + 60, top + 130, top + 200]) for (let x = xa; x <= xb; x++) for (let j = 0; j < 4; j++) img.px(x, y + j, T(E.wood, 2 + (j === 0 ? 1 : j === 3 ? -1 : 0)));
    for (let y = top + 14; y < base - 70; y += 70) windowAt(img, cx - 6, y + 14, 12, 24, L, { lit: y % 140 < 70 });
    doorAt(img, cx - 9, base - 9, 18, 40, L);
    roof(img, 'crow', xa, xb, top - 1, L, null, 77);
    for (let i = 0; i < 70; i++) { img.px(xb + i, top + 20, T(E.wood, 3)); img.px(xb + i, top + 21, T(E.wood, 3)); img.px(xb + i, top + 22, T(E.wood, 1)); }
    for (let k = 0; k < 4; k++) { const a = top + 24 + k * 4; img.px(xb + 2 + k * 3, a, T(E.wood, 2)); }
    chainV(img, xb + 60, top + 23, top + 90, E.iron);
    const cy0 = top + 90; for (let j = 0; j < 46; j++) { const hw = j < 8 ? 6 + j : 14; for (const s of [-1, 1]) img.px(xb + 60 + s * hw, cy0 + j, T(E.iron, s > 0 ? 3 : 1)); } for (let i = -14; i <= 14; i += 5) for (let j = 8; j < 46; j++) img.px(xb + 60 + i, cy0 + j, T(E.iron, 2)); for (let i = -14; i <= 14; i++) { img.px(xb + 60 + i, cy0 + 46, T(E.iron, 3)); img.px(xb + 60 + i, cy0 + 8, T(E.iron, 3)); }
    for (let k = 0; k < 3; k++) chainS(img, xa - 40 + k * 4, top + 40 + k * 30, xa, top + 50 + k * 30, E.iron, 6);
    ol(img, OL); return img;
  }
  if (id === 'barbican') {   // the winch-house: a squat tower, its great drum and chains, and the city's bell in an open turret on it
    const xa = cx - 70, xb = cx + 70, top = base - 190; tower(xa, xb, top); roof(img, 'merlons', xa, xb, top - 1, L, null, 5);
    const bx = cx - 24, bt = top - 90; tower(bx, bx + 48, bt, { b: L.wall[1] - 1 }); for (let y = bt + 20; y < bt + 70; y++) for (let x = bx + 8; x < bx + 41; x++) img.px(x, y, T(E.deep, 0));
    for (let j = 0; j < 30; j++) for (let i = -14; i <= 14; i++) { const k = j / 30, hw = 6 + k * k * 9; if (Math.abs(i) <= hw) img.px(cx + i, bt + 30 + j, T(E.bronze, 3 + (i > hw - 4 ? 2 : i < -hw + 3 ? -1 : 0) + (j > 26 ? 1 : 0))); }
    roof(img, 'hip', bx - 2, bx + 50, bt - 1, L, null, 6);
    const dy = top + 80; for (let y = dy - 26; y < dy + 26; y++) for (let x = cx - 50; x < cx + 50; x++) { const v = (y - dy + 26) / 52; img.px(x, y, T(E.wood, v < 0.2 ? 2 : v < 0.5 ? 3 : v < 0.8 ? 2 : 1) - 0); if ((x - cx) % 10 === 0) img.px(x, y, T(E.wood, 0)); }
    for (const s of [-1, 1]) for (let j = 0; j < 30; j++) for (let i = 0; i < 6; i++) img.px(cx + s * 56 + i - 3, dy - 10 + j, T(E.iron, 2 + (i === 5 ? 1 : 0)));
    for (const x of [cx - 30, cx + 20]) chainV(img, x, dy + 26, base - 10, E.iron);
    banner(img, xa + 10, top + 20, 16, 70, E.carpet, { mark: true }); banner(img, xb - 26, top + 20, 16, 70, E.carpet, { mark: true });
    doorAt(img, cx - 12, base - 9, 24, 44, L); ol(img, OL); return img;
  }
  if (id === 'barracks') {   // the curfew tower: tall, merloned, the great lantern burning at its top
    const xa = cx - 36, xb = cx + 36, top = base - 300; tower(xa, xb, top);
    for (let y = top + 40; y < base - 60; y += 46) slit(img, cx - 1, y, 18);
    const ly = top - 40; for (let j = 0; j < 40; j++) for (let i = -20; i <= 20; i++) { const frame = Math.abs(i) > 17 || j < 3 || j > 36 || Math.abs(i) % 9 === 0; img.px(cx + i, ly + j, frame ? T(E.iron, i > 0 ? 3 : 2) : T(E.flame, j < 14 ? 4 : j < 28 ? 3 : 2)); }
    for (let j = 0; j < 12; j++) for (let i = -24 + j * 2; i <= 24 - j * 2; i++) img.px(cx + i, ly - 1 - j, T(E.hall, 2 + (i > 0 ? 1 : 0)));
    roof(img, 'merlons', xa, xb, top - 1, L, null, 9); doorAt(img, cx - 10, base - 9, 20, 40, L); banner(img, xa - 20, top + 60, 14, 60, E.carpet, { mark: true });
    ol(img, OL); return { img, light: [0, -(HMAX - (ly + 20))] };
  }
  if (id === 'magesrise') {   // the warded tower: slender, frost-lit oriels, a verdigris spire, a pennant, the wards cut in its face
    const xa = cx - 28, xb = cx + 28, top = base - 230; tower(xa, xb, top);
    for (let y = top + 20; y < base - 50; y += 50) windowAt(img, cx - 7, y, 14, 30, L, { lit: true });
    for (let y = top + 10; y < base - 30; y += 50) for (const [i, j] of [[0, 0], [1, 0], [2, 1], [2, 2], [1, 3], [0, 3]]) { img.px(xa + 6 + i, y + j, T(E.ice, 5)); img.px(xb - 8 + i, y + j + 20, T(E.ice, 5)); }
    roof(img, 'spire', xa - 4, xb + 4, top - 1, L, null, 3);
    ol(img, OL); return img;
  }
  if (id === 'boneyards') {   // the charnel house: pale, low, bone-banded, skulls in niches, a hip roof
    const xa = x0 + 10, xb = x0 + W - 10, top = base - 150; tower(xa, xb, top); boneBand(img, xa, xb, top + 30); boneBand(img, xa, xb, top + 100);
    for (let x = xa + 16; x < xb - 30; x += 40) { for (let y = top + 44; y < top + 90; y++) for (let i = 0; i < 26; i++) img.px(x + i, y, T(E.deep, 0)); for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) skull(img, x + 3 + c * 11, top + 50 + r * 12, Z.bone, 2); }
    doorAt(img, cx - 12, base - 9, 24, 44, L); roof(img, 'hip', xa, xb, top - 1, L, null, 8);
    ol(img, OL); return img;
  }
  if (id === 'cinder') {   // the burnt chandlery: two end walls standing, the great stacks, a fallen beam between, embers
    const L1 = { ...L }; tower(x0 + 10, x0 + 60, base - 260); tower(x0 + W - 60, x0 + W - 10, base - 230);
    chimney(img, x0 + 20, base - 260, 50, L, 22); chimney(img, x0 + W - 46, base - 230, 60, L, 22);
    for (let s = 0; s < 150; s++) for (let i = 0; i < 6; i++) img.px(x0 + 60 + s, base - 200 + Math.round(s * 0.9) + i, T(AR.ebony, i === 0 ? 2 : i === 5 ? 0 : 1));
    for (let k = 0; k < 8; k++) { const x = x0 + 70 + k * 16; for (let j = 0; j < 30 + (k * 13) % 40; j++) for (let i = 0; i < 3; i++) img.px(x + i + Math.round(j * 0.3), base - 10 - j, T(AR.ebony, i === 2 ? 2 : 1)); }
    for (let k = 0; k < 12; k++) { const x = x0 + 66 + k * 11, y = base - 12 - (k * 5) % 9; img.px(x, y, T(AR.ember, 4)); img.px(x + 1, y, T(AR.ember, 3)); img.px(x, y + 1, T(AR.ember, 2)); }
    for (const y of [base - 220, base - 150, base - 80]) { windowAt(img, x0 + 26, y, 14, 26, L, { lit: true }); windowAt(img, x0 + W - 44, y + 20, 14, 26, L, { lit: y < base - 100 }); }
    ol(img, OL); return img;
  }
  if (id === 'tanners') {   // the dye works: a tall drying loft of tarred boards, louvres, hides on frames
    const xa = cx - 64, xb = cx + 64, top = base - 200; tower(xa, xb, top, { kind: 'board', R: AR.ebony, b: 2 });
    for (let y = top + 20; y < base - 70; y += 8) for (let x = xa + 10; x < xb - 10; x++) { img.px(x, y, T(AR.ebony, 4)); img.px(x, y + 1, T(AR.ebony, 0)); }
    roof(img, 'loft', xa, xb, top - 1, L, null, 4); doorAt(img, cx - 14, base - 9, 28, 48, L, { arch: false });
    for (const hx of [xa - 30, xb + 6]) for (let j = 0; j < 40; j++) for (let i = 0; i < 26; i++) { const edge = i === 0 || i === 25 || j === 0 || j === 39; if (edge) img.px(hx + i, base - 70 + j, T(E.wood, 2)); else if (Math.abs(i - 12.5) / 13 + Math.abs(j - 19.5) / 20 < 0.95) img.px(hx + i, base - 70 + j, T(AR.horn, 2 + (i > 16 ? 1 : 0))); }
    ol(img, OL); return img;
  }
  if (id === 'rookeries') {   // a tenement of five storeys, leaning, galleries hung with washing
    const im = house({ ...L, extra: ['washing', 'gallery'] }, id, 3, 12), dx = Math.round((img.w - im.w) / 2); img.blit(im, dx, 0);
    for (let y = 60; y < HMAX - 160; y += 52) washing(img, 4, img.w - 4, y + 120, L.cloth, y);
    return img;
  }
  if (id === 'dukesrow') {   // a mansion behind its garden wall: gilt gate piers, urns, a lead mansard
    const im = house({ ...L, extra: ['quoins', 'urns', 'oriel', 'gilt'] }, id, 3, 13), dx = Math.round((img.w - im.w) / 2); img.blit(im, dx, -10);
    for (let x = 4; x < img.w - 4; x++) for (let j = 0; j < 40; j++) { const gate = Math.abs(x - img.w / 2) < 22; if (gate) { if (j > 4 && (x % 4 === 0)) img.px(x, base - j, T(E.iron, 2)); continue; } img.px(x, base - j, T(E.stone, j === 39 ? 5 : j % 8 === 7 ? 2 : 3)); }
    for (let x = 4; x < img.w - 4; x++) for (let j = 40; j < 52; j++) if (Math.abs(x - img.w / 2) >= 22 && hash(x >> 2, j >> 2, 3) < 0.7) img.px(x, base - j, T(E.leaf, 1 + (hash(x >> 1, j >> 1, 4) < 0.3 ? 1 : 0)));
    for (const s of [-1, 1]) { const px = Math.round(img.w / 2 + s * 26) - 6; for (let j = 0; j < 60; j++) for (let i = 0; i < 12; i++) img.px(px + i, base - j, T(E.stone, 3 + (i === 11 ? 2 : i === 0 ? -1 : 0) + (j === 59 ? 2 : 0))); for (let i = 2; i < 10; i++) img.px(px + i, base - 60, T(E.gold, 3)); }
    ol(img, OL); return img;
  }
  // the Approach: a bastion of the switchbacks, arrow slits, the Velscour banners
  const xa = cx - 60, xb = cx + 60, top = base - 220; tower(xa, xb, top); for (let y = top + 30; y < base - 40; y += 40) for (let x = xa + 14; x < xb - 10; x += 30) slit(img, x, y, 16);
  roof(img, 'merlons', xa, xb, top - 1, L, null, 4); banner(img, xa + 6, top + 10, 16, 80, E.carpet, { mark: true }); banner(img, xb - 22, top + 10, 16, 80, E.carpet, { mark: true });
  ol(img, OL); return img;
}
// the Castle Gate's drum towers (src/phobos.js buildCastleGate): stood either side of the gate block, rising out of sight
export function drumTower(L, w = 150, h = HMAX, flip = false) {
  const img = new Img(w, h), base = h - 1, R = E.stone, tex = wallTex('ashlar', R, 3, 41);
  for (let y = 0; y < base; y++) for (let x = 4; x < w - 4; x++) { const u = (x - 4) / (w - 8), t = u < 0.12 ? -2 : u < 0.3 ? -1 : u < 0.62 ? 0 : u < 0.85 ? 1 : 2; img.px(x, y, T(R, clamp((tex(x, y) === T(R, 1) ? 1 : 3) + t, 0, 7))); }
  for (let y = 30; y < base - 60; y += 60) { slit(img, Math.round(w * 0.42), y, 20); slit(img, Math.round(w * 0.72), y + 30, 20); }
  for (let x = 0; x < w; x++) for (let j = 0; j < 14; j++) img.px(x, base - j, T(AR.obsidian, 2 + (j === 13 ? 1 : 0) + (x > w * 0.7 ? 1 : 0)));
  for (const y of [70, 170]) for (let x = 2; x < w - 2; x++) { img.px(x, y, T(R, 5)); img.px(x, y + 1, T(R, 2)); }
  banner(img, Math.round(w / 2) - 10, 90, 20, 90, E.carpet, { mark: true });
  ol(img, E.deep[0]); return flip ? img.flipX() : img;
}

// ---------------------------------------------------------------- one district's tileset
export function bakeDistrict(id) {
  const L = LOOK[id], gr = ground(id, L), R = gr.R, OL = E.deep[0], Wd = E.wood, St = L.trim[0], sb = L.trim[1];
  const items = [];
  const put = (name, img, ox = 0, oy = 0) => items.push({ name, img, ox, oy, grid: true });
  const add = (name, img, meta) => items.push({ name, img, meta });
  put('fill', gr.fill); put('back', new Img(16, 16)); put('backIn', backIn(id, L));
  const lip = gr.lip;
  const edges = edgeSet({ lip, S: [R[0], R[1]], W: [R[0], R[1]], E: [idx(R, 4), idx(R, 3)], decoN: gr.grass ? (im) => { for (const [x, h] of [[2, 2], [3, 3], [9, 2], [12, 3], [13, 1]]) for (let j = 0; j < h; j++) im.px(x, 0 - j + 0, E.grass[4]); } : null });
  for (const k of ['eN', 'eS', 'eW', 'eE', 'cNW', 'cNE', 'cSW', 'cSE']) put(k, edges[k]);
  const ledges = ledgeSet({ rows: [Wd[4], Wd[3], Wd[3], Wd[2], Wd[0]], mark: (x, y) => (x % 8 === 7 && y > 0 && y < 4 ? Wd[1] : null), bracket: strut(Wd, 2) });
  for (const k of ['pl', 'pm', 'pr', 'p1']) put(k, ledges[k]);
  const stairs = id === 'rookeries'   // roofs: shingle courses on the slope
    ? stairSet({ tread: [E.bark[4], E.bark[3]], body: (x, y, k, i, ly) => idx(E.bark, (ly % 4 === 3 ? 1 : 2) + (i === 7 ? 1 : 0)), joint: E.bark[0] })
    : stairSet({ tread: [lip[0], lip[1], lip[2]], body: (x, y, k, i, ly) => idx(R, ly === 3 ? 4 : 3), joint: R[1] });
  put('up', stairs.up); put('dn', stairs.dn);
  const doors = doorSet({ R: St, b: sb, rb: sb, tb: 0, lb: sb, ring: 7, vous: 5 });
  put('doorW', doors.doorW, 0, DOOR.H); put('doorE', doors.doorE, DOOR.W, DOOR.H);
  const cols = L.timber ? colSet({ R: L.timber[0], b: L.timber[1] + 1, w: 12, kind: 'post' }) : colSet({ R: St, b: sb - 1, w: 14, kind: 'square' });
  put('col', cols.col); put('colTop', cols.colTop); put('colBase', cols.colBase);
  // bare earth (a burnt plot, a physic bed, a tan-yard, the graves): the only ground the dead come up out of. Four
  // crops side by side of one 64 px texture, top course with its lip (eaN0..3) and the course under it (ea0..3)
  { const t = cells(new Tex(64, 64), 6, 6, { seed: 4400 + id.length, k: 1, gap: 0.7 }), Ea = id === 'cinder' ? AR.ash : E.earth, f = paint(t, Ea, { base: id === 'cinder' ? 1 : 2, joint: 1, top: 0, vary: vary3(4402, 0.3, 0.8) });
    const clump = (x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w - (j === h - 1 ? 1 : 0); i++) wpx(f, x + i, y + j, c); };
    if (id === 'cinder') { for (const [x, y] of [[6, 22], [38, 6], [22, 26], [50, 20]]) clump(x, y, 4, 2, AR.obsidian[0]); for (const [x, y] of [[12, 8], [44, 28]]) clump(x, y, 2, 1, E.flame[0]); }
    else if (id === 'tanners') { for (const [x, y] of [[4, 9], [30, 12], [46, 7]]) for (let i = 0; i < 9; i++) wpx(f, x + i, y, E.water[2]); for (const [x, y] of [[20, 24], [52, 20]]) clump(x, y, 3, 2, E.earth[0]); }
    else { for (const [x, y] of [[10, 20], [36, 26], [56, 8]]) clump(x, y, 4, 2, E.stone[3]); if (id === 'boneyards') for (const [x, y] of [[24, 10], [48, 28]]) clump(x, y, 6, 2, Z.bone[2]); }
    const lipC = id === 'cinder' ? [AR.ash[4], AR.ash[3], AR.ash[2], AR.ash[1]] : id === 'tanners' ? [E.earth[5], E.earth[4], E.earth[3], E.earth[1]] : [E.grass[3], E.grass[2], E.earth[3], E.earth[2]];
    for (let x = 0; x < 64; x++) for (let j = 0; j < 4; j++) wpx(f, x, j, lipC[j]);
    for (let i = 0; i < 4; i++) { put('eaN' + i, f.crop(i * 16, 0, 16, 16)); put('ea' + i, f.crop(i * 16, 16, 16, 16)); } }
  put('crack', crackTile({ face: (x, y) => idx(R, y > 9 ? 2 : 3), joint: R[1], crack: R[0] }, edges.eN));
  put('crumble', crumbleTile({ kind: 'plank', c: [Wd[4], Wd[3], Wd[2], Wd[0]] }));
  furniture(id, L).forEach((f, i) => { const r = f(), img = r.img || r; add('feat' + i, img, { ox: img.w >> 1, oy: img.h, ...(r.light ? { light: r.light } : {}) }); });
  const wavy = (name, paintIt, metaOf) => { if (WAVES.has(id)) wavedImg(name, paintIt, metaOf, add); else { const r = paintIt(); add(name, r.img || r, metaOf(r)); } };
  HOUSE_W.forEach((w, k) => wavy('h' + k, () => house(L, id, k, w), (img) => ({ ox: img.w >> 1, oy: img.h })));
  wavy('mark', () => mark(id, L), (r) => { const img = r.img || r; return { ox: img.w >> 1, oy: img.h, ...(r.light ? { light: r.light } : {}) }; });
  if (id === 'chainmarket') { const img = stall(id); add('stall', img, { ox: img.w >> 1, oy: img.h }); }
  if (id === 'approach') { wavy('gateL', () => drumTower(L, 150, HMAX), (a) => ({ ox: a.w, oy: a.h })); wavy('gateR', () => drumTower(L, 150, HMAX, true), (b) => ({ ox: 0, oy: b.h })); }
  return { items, meta: { outdoor: false, fog: hex(L.sky[0][0]), lit: hex(idx(St, sb + 3)), sky: skyFor(id) } };
}
// the night over a district, far to near (src/world.js drawSky; the pictures are baked by tools/art/phobos/sky.mjs)
export function skyFor(id) {
  return [{ s: 'clouds2', p: 0.02, top: 4, drift: 0.02 }, { s: 'ph_wall', p: 0.03, y: 170 }, { s: 'ph_castle', p: 0.01, at: -150, y: 330 }, { s: 'ph_far_' + id, p: 0.07, y: 230 }, { s: 'ph_near_' + id, p: 0.16, y: 200 }];
}

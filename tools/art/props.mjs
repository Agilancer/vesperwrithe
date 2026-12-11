// Props, pickups and effects: everything small that moves, burns, drops or splatters.
import { Img, C, grid, clamp, lerp, hash, vnoise, bayer, rng, Atlas } from './px.mjs';
import { Frame, ribbon, cyl } from './rig.mjs';
import { ENV as E, HERO as P, ZOMBIE as Z, GORE, INK } from './palette.mjs';
import { WEAPONS } from './hero.mjs';

const idx = (R, i) => R[clamp(Math.round(i), 0, R.length - 1)];
const I = E.iron, G = E.gold, FL = E.flame, B = E.blood;

// ---- flames. The candle flame is pixelled by hand: a lopsided teardrop whose tip leans, pinches off and drifts up.
const FLP = { a: FL[1], b: FL[2], c: FL[3], d: FL[4], w: FL[5] };
const CANDLE = [`
  ...b...
  ...c...
  ..bc...
  ..cdb..
  .bcdc..
  .bdwcb.
  .cdwdb.
  .bcdcb.
  ..bcb..`, `
  ....b..
  ...bc..
  ...cb..
  ..bdc..
  .bcdcb.
  .cdwdb.
  .bdwdc.
  .bcdcb.
  ..bbc..`, `
  ....bb.
  ....c..
  .......
  ...bc..
  ..bdcb.
  .bcwdb.
  .bdwdc.
  .bcddb.
  ..bcb..`, `
  .....b.
  .....b.
  .......
  ..bb...
  ..cdb..
  .bdwcb.
  .bdwdcb
  .bcddcb
  ..bccb.`, `
  .......
  ..b....
  ..cb...
  ..bdb..
  .bcdc..
  .bdwcb.
  .cdwdc.
  .bcdcb.
  ..bcb..`, `
  .......
  ...b...
  ..bc...
  ...dcb.
  ..cwdb.
  .bdwdc.
  .bdwdb.
  .bcdcb.
  ..bcb..`];
// The brazier fire is three tongues of unequal height on their own clocks. Each swells, leans, and sheds its tip
// as a separate lick that climbs and thins out. Heat is banded straight onto the flame ramp: no noise.
function fire(frames) {
  const W = 19, H = 26, T = [[-3.4, 13, 0, 1], [0.8, 19, 0.37, -1], [3.8, 11, 0.71, 1]];
  return Array.from({ length: frames }, (_, f) => { const img = new Img(W, H), t = f / frames;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const px = x + 0.5 - W / 2, py = H - (y + 0.5); let heat = 0;
      for (const [ox, h0, off, sgn] of T) {
        const ph = (t + off) % 1, h = h0 * (0.66 + 0.34 * Math.min(1, ph / 0.6)), v = py / h, lean = sgn * Math.sin(ph * Math.PI * 2) * 1.6 * v + sgn * v * v * 1.4;
        if (v >= 0 && v <= 1) { const half = 3.6 * Math.pow(Math.sin(Math.min(1, v * 0.9 + 0.12) * Math.PI), 0.7) * (1 - v * 0.25), dd = Math.abs(px - ox - lean) / Math.max(0.6, half); if (dd < 1) heat = Math.max(heat, (1 - dd) * (1.15 - v * 0.8)); }
        if (ph > 0.6) { const k = (ph - 0.6) / 0.4, cy = h + 1.5 + k * 7, cx = ox + sgn * (1.4 + k * 2.2), r = 1.9 * (1 - k * 0.75), dd = Math.hypot(px - cx, (py - cy) * 0.7) / r; if (dd < 1) heat = Math.max(heat, (1 - dd) * 0.42 + 0.06); }
      }
      if (py < 2.2 && Math.abs(px) < 6.4 - (py < 1 ? 1 : 0)) heat = Math.max(heat, 0.5 + (1 - Math.abs(px) / 6.4) * 0.5);
      if (heat > 0.02) img.px(x, y, FL[heat > 0.86 ? 5 : heat > 0.66 ? 4 : heat > 0.44 ? 3 : heat > 0.24 ? 2 : 1]);
    }
    return img; });
}
// ---- impacts. A hit is a white cut across the body in the direction the blade travelled (drawn for a blow moving
// right; the game mirrors it), never a twinkle. Three or four frames: the full lens, a thinner broken line, slivers.
const FLASH = GORE.flash, BLD = GORE.blood;
function cut(a, b, w, frames) {
  return Array.from({ length: frames }, (_, f) => { const img = new Img(69, 69), c = 34, k = 1 + f * 0.16, A0 = [c + a[0] * k, c + a[1] * k], B0 = [c + b[0] * k, c + b[1] * k];
    const at = (t) => [A0[0] + (B0[0] - A0[0]) * t, A0[1] + (B0[1] - A0[1]) * t], tot = Math.hypot(B0[0] - A0[0], B0[1] - A0[1]), wd = w * [1, 0.56, 0.34, 0.3][f];
    // a lens: fattest just past the middle, drawn out to a point at both ends
    ribbon(img, [at(0), at(0.3), at(0.62), at(0.86), at(1)], [0.6, wd * 0.7, wd, wd * 0.6, 0.6], (s, u) => {
      const t = u / tot; if (f === 0) return Math.abs(s) < 0.5 ? FLASH[3] : FLASH[2];
      if (f === 1) return (t > 0.26 && t < 0.34) || t < 0.07 ? 0 : Math.abs(s) < 0.45 ? FLASH[3] : FLASH[1];
      return (t > 0.14 && t < 0.4) || (t > 0.62 && t < 0.78) || t < 0.06 ? 0 : FLASH[f === 2 ? 1 : 0]; }, { flat: true });
    return img; });
}
// a short red burst thrown off the far side of the blow: a few tapered streaks fanning out, fat and bright at the
// head, that stretch, thin and break up over four frames
function burst(frames, n, spread, reach, seed) {
  return Array.from({ length: frames }, (_, f) => { const img = new Img(69, 69), c = 34, r = rng(seed), e = [0.34, 0.66, 0.88, 1][f];
    for (let i = 0; i < n; i++) { const a = -0.3 + ((i + 0.5) / n - 0.5) * spread + (r() - 0.5) * 0.25, sp = reach * (0.5 + r() * 0.5), big = i % 2 === 0, l = (big ? 9 : 5.5) * [0.7, 1, 0.8, 0.45][f], d = sp * e, ux = Math.cos(a), uy = Math.sin(a), g = f * f * 0.5;
      if (f === 3 && !big) continue; const hd = [c + ux * d, c + uy * d + g], tl = [c + ux * Math.max(2, d - l), c + uy * Math.max(2, d - l) + g * 0.6], w = (big ? 2.6 : 1.7) * [1, 1, 0.8, 0.6][f];
      ribbon(img, [tl, hd], [0.7, w], (s, u) => { const t = u / Math.max(1, Math.hypot(hd[0] - tl[0], hd[1] - tl[1])); return f > 1 && t > 0.3 && t < 0.5 ? 0 : BLD[t > 0.8 ? (s < 0 ? 4 : 3) : t > 0.45 ? 3 : t > 0.2 ? 2 : 1]; }); }
    if (f < 2) ribbon(img, [[c - 2, c + 1], [c + 3 + f * 2, c - 1]], [3.4 - f, 5 - f * 2], (s, u) => BLD[s < -0.3 ? 4 : s < 0.4 ? 3 : 2]);
    return img; });
}
// ---- blood that stays. Floor pools seen edge-on: a wet line one pixel proud of the stone and a dark one on it,
// with a single glint. Pixelled by hand in six sizes; the game grows a pool through them instead of piling splats.
const BP = { z: BLD[0], a: BLD[1], b: BLD[2], c: BLD[3], s: BLD[4] };
const POOLS = [
  ['..bcb..', 'zaaaaaz'],
  ['..bbcscbb..', 'zaaaaaaaaaz'],
  ['..bbbccsccbbb..', 'zaaaaaaaaaaaaaz'],
  ['......bbbbcccsccbbb.bb...', 'aa..zaaaaaaaaaaaaaaaaaaz.'],
  ['...bb.bbbbbccccsccbbbbbbb......', '.zaaaaaaaaaaaaaaaaaaaaaaaaz..aa'],
  ['.....bbbbbbcccccscccbbbbbbb.bbbb.......', 'aa.zaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaz..aa'],
];
const DRIPS = [`
  bbb
  .a.
  .a.
  .bb
  .ab`, `
  bbbb
  .aa.
  .a..
  .a..
  .a..
  .a..
  bc..
  ab..`, `
  .bbb
  ..a.
  ..a.
  .ba.
  .a..
  .a..
  .a..
  .a..
  .a..
  bc..
  ab..`];
// wall splats: an uneven blot where it struck, drops flung on past it in the direction of the cut, and runs of
// different lengths creeping down from its lower edge, each ending in a bead
function wallsplat(v) {
  const img = new Img(44, 46), r = rng(90 + v * 7), cx = 14, cy = 13, rx = 3.8 + (v % 2) * 1.6, ry = 2 + (v > 1 ? 0.8 : 0), ox = 2.2 + r() * 1.5, oy = -1.2 + r() * 2.4;
  const inB = (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1 || ((x - cx - ox) / (rx * 0.7)) ** 2 + ((y - cy - oy) / (ry * 0.75)) ** 2 <= 1;
  // what flew on past the blot: a few streaks of different lengths, fat at the far end, and round drops between them
  const n = 3 + v; for (let i = 0; i < n; i++) { const a = -0.5 + (r() - 0.5) * 2.1, d0 = rx + 2.5 + r() * 7, l = 2 + r() * 7, ux = Math.cos(a), uy = Math.sin(a) * 0.85, x0 = cx + ux * d0, y0 = cy + uy * d0;
    if (r() < 0.4) { img.rect(Math.round(x0), Math.round(y0), 2, 2, BLD[1]); img.px(Math.round(x0), Math.round(y0), BLD[2]); } else ribbon(img, [[x0, y0], [x0 + ux * l, y0 + uy * l]], [0.8, l > 5 ? 2.4 : 1.6], (s, u) => BLD[u > l - 1.6 ? 2 : 1]); }
  const runs = [[-0.55, 15], [0.2, 6], [0.7, 10], [-0.1, 20]].slice(0, 1 + (v % 3) + (v === 3 ? 0 : 0)).concat(v > 1 ? [[0.45, 4]] : []);
  for (const [k, len] of runs) { const x = Math.round(cx + k * rx), l = len + Math.floor(r() * 4); for (let j = 0; j < l; j++) img.px(x, cy + j, BLD[j > l * 0.6 ? 0 : 1]); img.px(x + 1, cy + 1, BLD[1]); img.px(x + 1, cy + 2, BLD[1]); img.rect(x, cy + l - 1, 2, 2, BLD[1]); img.px(x, cy + l - 1, BLD[2]); }
  img.fill(0, 0, 43, 45, (x, y) => { if (!inB(x + 0.5, y + 0.5)) return 0; const edge = !inB(x + 0.5, y + 1.6) || !inB(x - 0.6, y + 0.5); return edge ? BLD[0] : y < cy - 0.5 && x < cx + 1.5 ? BLD[2] : BLD[1]; });
  img.px(cx - 1, cy - 1, BLD[3]);
  return img;
}
// ---- pickups, pixelled by hand
const GP = { 1: G[1], 2: G[2], 3: G[3], 4: G[4], 5: G[5] };
const COIN = [['..455..', '.54443.', '5442432', '4422232', '4432432', '.34332.', '..322..'], ['.454.', '54432', '54232', '44232', '44232', '43322', '.322.'], ['.5.', '543', '542', '442', '432', '432', '.2.'], ['.5', '54', '43', '43', '32', '32', '2.'], ['.4.', '343', '243', '233', '232', '222', '.2.'], ['.343.', '23443', '23243', '23233', '22233', '22332', '.223.']];
const FLASK = `
  ...MN...
  ...Mm...
  ..wWWw..
  ...wW...
  ...wW...
  ..wrRw..
  .wrRRrw.
  wrRXRrrw
  wrRRrrrw
  wrrrrrdw
  .wrrddw.
  ..wwww..`;
const CHEST_P = { 1: E.wood[1], 2: E.wood[2], 3: E.wood[3], 4: E.wood[4], 5: E.wood[5], g: G[2], G: G[3], y: G[4], Y: G[5], k: E.wood[0] };
const CHEST_BODY = ['.43Gy333333GkkG3333333Gy3.', '.43Gg333333GYkG3333333Gg3.', '.43Gg222222yGGy2222222Gg2.', '.32Gg2222222gg22222222Gg2.', '.32Gg22122222222221222Gg2.', '.32Gg22222222222222222Gg2.', '.21Gg11111111111111111Gg1.', '.gGGGGGGGGGGGGGGGGGGGGGGg.', '.11k..................k11.'];
const CHEST = [[
  '.....5555555555555555.....', '...55444444444444444455...', '..5444333333333333334445..', '.54Gy3333333Gy3333333Gy34.', '.43Gy3322222Gy2222233Gy33.', '.43Gg2222222Gg2222222Gg32.', '.32Gg2221222Gg2221222Gg22.',
  'gGGGGGGGGGGyYYyGGGGGGGGGGg', 'kkkkkkkkkkkGYYGkkkkkkkkkkk', ...CHEST_BODY], [
  '....555555555555555555....', '..542222222222222222245...', '.43gg1111111gg1111111gg34.', '.43gg1111111gg1111111gg34.', '.43gg1111111gg1111111gg34.', '.32gg1111111gg1111111gg23.', '.32gg1111111gg1111111gg23.', '.32gg1kkkkkkggkkkkkk1gg23.',
  '.gGGGGGGGGGGGGGGGGGGGGGGg.', '.kYyGykkyYykkGyYkkyGYykkk.', 'gGGGGGGGGGGyYYyGGGGGGGGGGg', ...CHEST_BODY]];
const BATP = { m: Z.boot[1], M: Z.boot[2], n: Z.boot[3], N: Z.boot[4], k: Z.boot[0], o: Z.eyeGlow };
const BAT = [`
  Mn......k.k......nM
  mMn....mMMMm....nMm
  .mMnn..MoMoM..nnMm.
  ..mMMnnMMMMMnnMMm..
  ...mmMMMMMMMMMmm...
  .....m.mMMMm.m.....
  .........m.........`, `
  ........k.k........
  .......mMMMm.......
  .nnnn..MoMoM..nnnn.
  nMMMMnnMMMMMnnMMMMn
  Mm.mMMMMMMMMMMMm.mM
  m...m.mmMMMmm.m...m
  .........m.........`, `
  ........k.k........
  .......mMMMm.......
  .......MoMoM.......
  ..nnnnnMMMMMnnnnn..
  .nMMMMMMMMMMMMMMMn.
  nMm.mMm.mMm.mMm.mMn
  Mm...m...m...m...mM
  m.................m`];

// ---- relics. A relic rests on a low plinth of hall stone banded in brass; the thing itself hangs above it.
// The Raven Step is one flight feather: black vanes with a cold sheen down the lit side of the shaft, a pale quill.
const PLINTH_P = { 1: E.hall[1], 2: E.hall[2], 3: E.hall[3], 4: E.hall[4], 5: E.hall[5], 6: E.hall[6], g: G[2], G: G[3], y: G[4] };
const PLINTH = [
  '..6666666666666655..',
  '.655555555555555443.',
  '.443333333333333322.',
  '...5444444444433....',
  '...5443444434432....',
  '...GyGGGGGGGGGGg....',
  '...5444344444332....',
  '...4433333343322....',
  '..65555555555544....',
  '.6554444444444433...',
  '.4433333333333322...'];
const FEATHER_P = { a: I[1], b: I[2], c: I[3], s: E.glass[3], S: E.glass[4], q: Z.bone[2], Q: Z.bone[3] };
const FEATHER = `
  .......bs.
  ......abS.
  .....abSc.
  ....aabSc.
  ....abScb.
  ...aabScb.
  ...abScb..
  ..aabScb..
  ..abSccb..
  ..absSb...
  .aabScb...
  .abScb....
  .absb.....
  ..aSb.....
  ..aq......
  ..Q.......
  .q........
  .q........`;
// what is shed when he beats the air: small flight feathers, three hand-pixelled attitudes, thrown out and down
// (lifted two steps up the iron ramp so they read against a night sky as well as a lit wall)
const PLUME_P = { a: I[3], b: I[4], s: E.glass[4], S: E.glass[5], q: Z.bone[3] };
const PLUME = [['..bs', '.bSs', 'abS.', 'ab..', 'q...'], ['abs..', '.bSss', '..bSq'], ['...a', '..bS', '.bSs', 'bs..', 'q...']];
function plumes(frames) {
  const P = PLUME.map((rows) => grid(rows, PLUME_P)), D = [[-13, 0.5, 0], [-7, 1.5, 1], [-1, 2.2, 2], [6, 1.4, 1], [12, 0.6, 0], [3, 0.2, 2]];
  return Array.from({ length: frames }, (_, f) => { const img = new Img(45, 30), t = (f + 1) / frames;
    D.forEach(([dx, fall, k], i) => { if (f >= frames - 1 && i % 2) return; if (f >= frames - 2 && i === 5) return; const g = P[(k + (f >> 1)) % 3]; img.blit(g, Math.round(22 + dx * (0.45 + 0.55 * t) - g.w / 2), Math.round(2 + fall * f * 1.7 + t * t * 9)); });
    img.outline(INK); return img; });
}

// dithered light pool, drawn additively by the game
function glow(r, col) { const img = new Img(r * 2, r * 2); img.fill(0, 0, r * 2 - 1, r * 2 - 1, (x, y) => { const d = Math.hypot(x + 0.5 - r, y + 0.5 - r) / r; if (d >= 1) return 0; const v = (1 - d) * (1 - d); return bayer(x, y) < v * 1.25 ? col[v > 0.5 ? 2 : v > 0.2 ? 1 : 0] : 0; }); return img; }

export function bakeProps(atlas = new Atlas(1024)) {
  const meta = { anims: {}, icons: {} }, A = (name, imgs, ox, oy, dur = 5) => { meta.anims[name] = { frames: imgs.map((im, i) => { const k = `${name}_${i}`; atlas.add(k, im, { ox: typeof ox === 'function' ? ox(im) : ox, oy: typeof oy === 'function' ? oy(im) : oy }); return k; }), dur }; };
  const one = (name, img, ox, oy) => atlas.add(name, img, { ox, oy });
  A('flame', CANDLE.map((s) => grid(s, FLP)), (im) => im.w >> 1, (im) => im.h, 5);
  A('fire', fire(8), (im) => im.w >> 1, (im) => im.h, 4);
  // candle stand: wrought iron, three feet, a drip tray
  { const img = new Img(15, 30); for (let y = 6; y < 28; y++) { img.px(7, y, I[y % 7 === 0 ? 5 : 3]); img.px(8, y, I[1]); } for (let i = 0; i < 5; i++) { img.px(7 - i, 25 + Math.min(4, i), I[3]); img.px(8 + i, 25 + Math.min(4, i), I[2]); } for (let i = 3; i < 12; i++) { img.px(i, 6, I[5]); img.px(i, 7, I[2]); } for (const y of [12, 18]) { img.px(6, y, I[4]); img.px(9, y, I[3]); img.px(6, y + 1, I[2]); img.px(9, y + 1, I[1]); }
    for (let y = 1; y < 6; y++) { img.px(6, y, C('#f2e6c8')); img.px(7, y, C('#f2e6c8')); img.px(8, y, C('#b9aa86')); } img.px(6, 5, C('#f2e6c8')); img.px(5, 5, C('#d8caa4')); one('candlestand', img, 7, 30); }
  // brazier: iron basket on a tripod
  { const img = new Img(22, 30); for (let y = 0; y < 9; y++) { const hw = 10 - Math.floor(y * 0.6); for (let x = 11 - hw; x < 11 + hw; x++) img.px(x, y, y === 0 ? I[5] : (x + y) % 3 === 0 ? I[1] : idx(I, 3 + (x > 12 ? 1 : x < 6 ? -1 : 0))); } for (let y = 9; y < 30; y++) { const s = (y - 9) * 0.34; img.px(11 - 3 - s, y, I[3]); img.px(11 + 2 + s, y, I[2]); img.px(11, y, y < 22 ? I[4] : 0 || I[2]); } for (let x = 6; x < 16; x++) img.px(x, 19, I[x % 3 ? 3 : 4]); one('brazier', img, 11, 30); }
  // chest: an arched lid strapped in brass, a lock plate, the top edge catching the light; thrown open it shows its dark lining and a glitter inside
  CHEST.forEach((rows, open) => { const g = grid(rows, CHEST_P), img = new Img(28, g.h + 2); img.blit(g, 1, 1); img.outline(INK); one(`chest_${open}`, img, 14, g.h + 1); });
  // coin: six frames from face round to edge and on to the shadowed back; a healing flask with a shoulder and a cork
  A('coin', COIN.map((rows) => { const g = grid(rows, GP), img = new Img(9, 9); img.blit(g, 4 - (g.w >> 1), 1); img.outline(INK); return img; }), 4, 9, 5);
  { const g = grid(FLASK, { M: Z.boot[2], m: Z.boot[1], N: Z.boot[4], w: E.iron[5], W: C('#cfe0ee'), r: BLD[3], R: BLD[4], X: C('#ffffff'), d: BLD[2] }), img = new Img(10, 14); img.blit(g, 1, 1); img.outline(INK); one('vial', img, 5, 14); }
  // weapon icons: the real sprites, each laid on the same diagonal and scaled to one common span (see WEAPONS[id].icon in hero.mjs)
  for (const [id, wp] of Object.entries(WEAPONS)) { if (!wp.icon) continue; const ic = wp.icon(); one(`icon_${id}`, ic.img, ic.ox, ic.oy); meta.icons[id] = `icon_${id}`; }
  // the earth breaking where one claws up: clods thrown, a mound left
  A('mound', Array.from({ length: 6 }, (_, f) => { const img = new Img(36, 22), r = rng(40 + f), t = f / 5, R = E.earth; const hgt = f < 4 ? 2 + f * 1.6 : 7 - (f - 3) * 1.2; for (let x = 0; x < 36; x++) { const d = Math.abs(x - 18) / (10 + f * 1.4), h = Math.round(hgt * Math.max(0, 1 - d * d) + (hash(x, f, 3) > 0.7 ? 1 : 0)); for (let j = 0; j < h; j++) img.px(x, 21 - j, idx(R, 2 + (j === h - 1 ? 2 : j > h - 3 ? 1 : 0) + (x > 20 ? 1 : 0) - (hash(x >> 1, j, 5) > 0.7 ? 1 : 0))); }
    if (f > 0 && f < 5) for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.2 + r() * 0.6), d = t * (10 + r() * 14), x = 18 + Math.cos(a) * d, y = 20 + Math.sin(a) * d + t * t * 14; img.rect(x, y, 2, 2, idx(R, 3 + (r() > 0.5 ? 1 : 0))); img.px(x, y + 1, R[1]); } return img; }), 18, 22, 5);
  A('dust', Array.from({ length: 5 }, (_, f) => { const img = new Img(20, 12), c = [C('#8a90ac'), C('#5d6485'), C('#3d4266')]; for (const [dx, k] of [[-4 - f, 0], [4 + f, 1], [0, 2]]) img.ellipse(10 + dx, 9 - f * 0.9 - k, 3.4 - f * 0.5 + k * 0.4, 2.8 - f * 0.45, (x, y, u, v) => (hash(x, y, f) < f * 0.16 ? 0 : c[v < -0.2 ? 0 : v < 0.5 ? 1 : 2])); return img; }), 10, 12, 4);
  // a small glint for pickups and broken candles (impacts on bodies use the cuts below)
  A('spark', [[1, 2], [2, 4], [3, 6], [2, 7]].map(([c0, l], f) => { const img = new Img(17, 17), c = 8; for (let i = -l; i <= l; i++) { const col = FLASH[Math.abs(i) > l * 0.6 ? 1 : f > 2 ? 2 : 3]; if (f < 3 || Math.abs(i) > 2) { img.px(c + i, c, col); img.px(c, c + i, col); } } if (f < 3) img.rect(c - (c0 >> 1), c - (c0 >> 1), c0, c0, FLASH[3]); return img; }), 8, 8, 3);
  A('hit_slash', cut([-15, -13], [14, 12], 5.4, 3), 34, 34, 2);
  A('hit_heavy', cut([-10, -26], [12, 25], 8, 4), 34, 34, 2);
  A('hit_thrust', cut([-22, 1], [20, -1], 4.2, 3), 34, 34, 2);
  A('hit_stab', cut([-12, 1], [12, -1], 3.4, 3), 34, 34, 2);
  A('burst', burst(4, 6, 1.7, 17, 7), 34, 34, 3);
  A('burst_big', burst(4, 10, 2.5, 28, 11), 34, 34, 3);
  // blood that stays: floor pools in six sizes (splat_N is the old name for the same sprite), drips for ledge edges, wall splats
  meta.pools = POOLS.map((rows, v) => { const img = grid(rows, BP), ox = rows[1].indexOf('z'), w = rows[1].lastIndexOf('z') - ox + 1; one(`pool_${v}`, img, ox, 1); one(`splat_${v}`, img, ox + (w >> 1), 1); return { k: `pool_${v}`, w }; });
  DRIPS.forEach((s, v) => one(`drip_${v}`, grid(s, BP), 1, 0)); meta.drips = DRIPS.length;
  for (let v = 0; v < 4; v++) one(`wallsplat_${v}`, wallsplat(v), 14, 13); meta.wallsplats = 4;
  // light pools
  one('glow_warm', glow(40, [C('#3a1408'), C('#7a3010'), C('#c86a1c')]), 40, 40);
  one('glow_small', glow(22, [C('#3a1408'), C('#7a3010'), C('#c86a1c')]), 22, 22);
  one('glow_cold', glow(30, [C('#0c1438'), C('#1c2c6a'), C('#3858a8')]), 30, 30);
  // the black iron seal over a barred way
  { const img = new Img(18, 80); for (let y = 0; y < 80; y++) for (let x = 0; x < 18; x++) { const bar = x % 6 < 2, band = y % 20 < 3; img.px(x, y, bar ? idx(I, 3 + (x % 6 === 0 ? 1 : -1)) : band ? idx(I, y % 20 === 0 ? 4 : 2) : (bayer(x, y) < 0.5 ? C('#0a0612') : 0)); } for (const y of [28, 48]) img.ellipse(9, y, 5, 5, (x, yy, u, v) => idx(E.glassR, u * 0.5 - v * 0.5 > 0.2 ? 3 : u * u + v * v > 0.6 ? 0 : 2)); one('seal', img, 9, 80); }
  // relics: the plinth, the Raven Step's feather, and the feathers shed by a second jump
  { const g = grid(PLINTH, PLINTH_P), img = new Img(g.w + 2, g.h + 1); img.blit(g, 1, 1); img.outline(INK); one('plinth', img, 11, g.h + 1); }
  { const g = grid(FEATHER, FEATHER_P), img = new Img(g.w + 2, g.h + 2); img.blit(g, 1, 1); img.outline(INK); one('relic_raven', img, 6, g.h + 2); }
  A('plumes', plumes(6), 22, 4, 4);
  // bat: leather wings with finger bones and a scalloped trailing edge, ember eyes
  A('bat', [0, 1, 2, 1].map((f) => { const g = grid(BAT[f], BATP), img = new Img(21, 10); img.blit(g, 1, 1); img.outline(INK); return img; }), 10, 5, 5);
  return { atlas, meta };
}

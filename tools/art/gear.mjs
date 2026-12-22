// Gear: menu icons for what he wears, casts and throws, the spell effects of all eight elements, and the things
// that leave his hand (boomerangs, a pistol ball, the powder flash). Everything is painted here on the pixel grid:
// icons from character grids pushed through master ramps, effects as banded fields (no alpha, no dither noise).
import { Img, grid, clamp, lerp, hash, rad, Atlas, sheet } from './px.mjs';
import { ribbon, band, Frame } from './rig.mjs';
import { drawRoad, roadFly } from './arms_parts.mjs';
import { ENV as E, HERO as P, ZOMBIE as Z, GORE, INK } from './palette.mjs';
import { ARMOUR, CLOAKS, BOOTS, RINGS, SPELLS } from '../../src/gear.js';

const FL = E.flame, G = E.gold, GL = E.glass, WHITE = FL[5];
// five steps out of any ramp, dark -> light
const five = (r) => [0, 1, 2, 3, 4].map((i) => r[Math.round((i * (r.length - 1)) / 4)]);
// grid palette: 1..5 the main ramp, a..e the trim ramp, k ink, plus whatever else a piece needs
const pal = (main, trim, more = {}) => { const m = five(main), t = five(trim || main); return { 1: m[0], 2: m[1], 3: m[2], 4: m[3], 5: m[4], a: t[0], b: t[1], c: t[2], d: t[3], e: t[4], k: INK, ...more }; };
// a 16 x 16 icon: the base grid centred with one pixel to spare all round for the ink line. `over` is a second grid
// laid on the base where the base has pixels (stitching, rivets, ribs); `free` may also paint outside it (a wing).
function icon(base, p, { over, free, dx = 0, dy = 0 } = {}) {
  const g = grid(base, p), img = new Img(16, 16), x0 = 1 + ((14 - g.w) >> 1) + dx, y0 = 1 + ((14 - g.h) >> 1) + dy;
  img.blit(g, x0, y0);
  if (over) { const o = grid(over, p); for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) { const c = o.get(x, y); if (c && g.a(x, y)) img.px(x0 + x, y0 + y, c); } }
  if (free) img.blit(grid(free, p), x0, y0);
  for (let i = 0; i < 16; i++) { img.px(i, 0, 0); img.px(i, 15, 0); img.px(0, i, 0); img.px(15, i, 0); }
  img.outline(INK); return img;
}

// ---- armour: one breast-and-skirt shape, lit from the upper left, belted in the trim ramp
const CUIRASS = [
  '.4554....4443.',
  '455543..344332',
  '45544333344332',
  '.454444444332.',
  '.454444443332.',
  '..4544443332..',
  '..4544433322..',
  '..4443333222..',
  '..cdddccccbb..',
  '..4544443332..',
  '.454434434332.',
  '.454434434322.',
  '.343323323221.'];
const ARMOUR_ART = {
  // quilted linen: stitched channels down the chest
  jack: { p: pal(Z.gambeson, P.leather), over: ['', '', '....2..2..2...', '....2..2..2...', '....2..2..2...', '....2..2..1...', '....2..2..1...', '....2..1..1...', '', '....2..2..1...'] },
  // riveted rings: courses of links laid like bricks
  mail: { p: pal(E.iron.slice(1), P.leather), over: ['.2..22..22..2.', '..22..22..22..', '.2..22..22..2.', '..22..22..22..', '.2..22..22..2.', '..22..22..22..', '.2..22..22..2.', '..22..22..22..', '', '..22..22..22..', '.2..22..22..2.', '..22..22..22..', '.1..11..11..1.'] },
  // the gate guard's wine cloth with the plate rivets showing through in brass
  brigandine: { p: pal(Z.tabard, G.slice(1)), over: ['', '', '...dd....dd...', '', '...dd.dd.cc...', '', '....dd..cc....', '', '', '...dd.dd.cc...', '', '..dd..dd..cc..'] },
  // ribs wired into a coat: dark gaps between the bones, a spine
  bonecoat: { p: pal(Z.bone, Z.ragB), over: ['', '', '..111.55.111..', '......54......', '..1111541111..', '......54......', '...11154111...', '......43......', '', '......43......', '..11.11.11.11.'] },
  // hammered steel: a ridge down the middle that takes the light, one old dent, a brass buckle
  cuirass: { p: pal(P.steel, P.leather, { g: G[4], h: G[2] }), over: ['', '', '', '......5.......', '......5..22...', '......5..23...', '......5.......', '', '......gh......'] },
  // cold blue plate with a crescent let into the breast
  moonplate: { p: pal(GL.slice(1), G.slice(1), { m: E.moon[2], M: E.moon[3] }), over: ['', '', '', '.....MMm......', '....Mm........', '....Mm........', '.....Mmm......', '', '', '', '', '......5.......'] },
};

// ---- cloaks: hung from the collar, three falls of cloth, a hem in the trim ramp
const CLOAK = [
  '....45..43....',
  '....454432....',
  '...cd4444dc...',
  '..4554243432..',
  '..4544243322..',
  '.454424332322.',
  '.454424332322.',
  '.454324332321.',
  '45442433232321',
  '45432433232221',
  '45432432232221',
  '44332432232211',
  'cdcccbccbbbbba'];
const CAPE = [
  '....45..43....',
  '....454432....',
  '...cd4444dc...',
  '..4554433432..',
  '.454434333322.',
  '.454434323322.',
  '45443343233221',
  '45433242232221',
  'dedcdccdcbcbba',
  '.d..c..c..b.a.'];
const CLOAK_ART = {
  // waxed wool with a sewn patch
  roadcloak: { p: pal(Z.ragB, P.leather, { q: Z.rag[4], Q: Z.rag[3] }), over: ['', '', '', '', '', '', '', '...qq.........', '...qQ.........', '...QQ.........'] },
  // black crepe cut short, a pale lace edge
  mourning: { base: CAPE, p: pal([P.trouser[1], P.trouser[2], P.trouser[3], Z.hose[2], Z.hose[3]], Z.shroud), dy: 1 },
  // feathers row on row with a cold sheen, the hem cut in quills
  ravenmantle: { base: [...CLOAK.slice(0, 11), '44.32.42.32.21', '4..3..4..3..2.'], p: pal(E.iron.slice(1), P.steel, { s: GL[3], S: GL[4] }), over: ['', '', '', '', '..11.11.11.11.', '..SS.ss.......', '', '.11.11.11.11..', '.SS.ss.ss.....', '', '11.11.11.11.11', 'SS.ss.ss......'] },
  // dark hide thrown open on a smith's red flannel
  embercoat: { p: pal(P.leather, E.carpet, { r: E.carpet[2], R: E.carpet[3], o: E.carpet[4] }), over: ['', '', '', '......oR......', '.....oRRr.....', '.....oRRr.....', '.....oRRr.....', '....oRRRRr....', '....oRRRRr....', '....oRRRRr....', '...oRRRRRRr...', '...oRRRRRRr...'] },
  // evening blue, a brass hem, a few stars caught in the folds
  vespercloak: { p: pal(GL.slice(0, 5), G.slice(1), { y: G[4], Y: G[5] }), over: ['', '', '', '', '....y.........', '...yYy........', '....y...yy....', '........yy....', '..yy..........', '..yy.....y....', '........yYy...', '.........y....'] },
  // wine cloth off a crowned coffin: a broad gold border and a gold cross
  pall: { base: [...CLOAK.slice(0, 11), 'cddcccccbcbbba', 'deddcdccccbbba'], p: pal(Z.tabard, G.slice(1), { y: G[3], Y: G[4] }), over: ['', '', '', '', '......Yy......', '......Yy......', '....YYYyyy....', '....yyyyyy....', '......Yy......', '......Yy......', '......yy......'] },
};

// ---- boots: side on, toe to the right, cuff and sole in the trim ramp
const BOOT = [
  '..cddcb.......',
  '..cdccb.......',
  '..45443.......',
  '..45433.......',
  '..45433.......',
  '..45433.......',
  '..454432......',
  '..4544332.....',
  '..4544443332..',
  '..454444444332',
  '..344444443322',
  '..bbbbbbbbbbba',
  '..aaa.........'];
const SHOE = [
  '..cdcb........',
  '.cdedcb.......',
  '..45433.......',
  '..454432......',
  '..4544332.....',
  '..4544443332..',
  '..454444444332',
  '..344444443322',
  '..bbbbbbbbbbba'];
const BOOT_ART = {
  // oxblood leather, creased at the ankle, a patch on the shaft
  wornboots: { p: pal(Z.boot, P.leather), over: ['', '', '', '', '...22.........', '', '...222........', '....222.......', '', '', '', ''] },
  // black hide shod in iron: a toe plate and hobnails under a thick sole
  gravetreads: { base: [...BOOT.slice(0, 11), '..cccccccccccb', '..bbbbbbbbbbba', '..d.dd.dd.dd.d'], p: pal(P.trouser, P.steel), over: ['', '', '', '', '', '', '', '', '........ddcc..', '.........eddcb', '.........dccbb'], dy: 0 },
  // soft pale hide, cut low, a turned cuff of fur
  hareboots: { base: SHOE, p: pal(Z.gambeson, Z.bone), dy: 2 },
  // dark leather capped and banded in bell bronze
  bellboots: { p: pal(P.leather, E.bronze.slice(2)), over: ['', '', '', '', '', '..cddcb.......', '', '', '........ddcc..', '.........eddcb', '.........dccbb'] },
  // grey kid with a wing at the ankle
  featherstep: { base: BOOT.slice(1), p: pal(P.shirt, E.moon, { w: E.moon[3], W: E.moon[1], v: Z.bone[1] }), free: ['', '', 'ww............', 'Wwww..........', 'vWwww.........', '.vWWww........', '..vvW.........'], dx: 1, dy: 1 },
};

// ---- rings: a band seen from a little above, and what is set on it
const BAND = [
  '..............',
  '..............',
  '..............',
  '..............',
  '...3455443 2...'.replace(' ', '2'),
  '..344....322..',
  '.345......322.',
  '.34........22.',
  '.34........22.',
  '.344......221.',
  '..344....221..',
  '...34433221...',
  '....333221....'];
const PLAIN = [
  '....445544....',
  '..4455443322..',
  '.4543....3322.',
  '.453......322.',
  '454........321',
  '454........321',
  '.453......321.',
  '.4433....2211.',
  '..3344332211..',
  '....332211....'];
const GEMS = {
  square: ['cdeedc', 'deddcb', 'ddccbb', 'cccbba', '.cbba.'],
  round: ['.deec.', 'dedccb', 'ddccbb', 'dccbba', '.cbba.'],
  diamond: ['..de..', '.deec.', 'dedccb', '.dcbb.', '..ba..'],
  drop: ['..d...', '..ed..', '.dedc.', 'dedccb', 'dccbba', '.cbba.'],
  moon: ['..dee.', '.dee..', 'dee...', 'deed..', '.cddd.'],
  coin: ['.deed.', 'debedc', 'debddc', 'dcbdcb', '.ccbb.'],
  book: ['deekddc', 'deekdcc', 'cddkccb', 'aaaaaaa', '.......'],
};
const RING_ART = {
  ironband: { base: PLAIN, band: E.iron.slice(1), over: ['', '', '', '', '.e..........e.', '.e..........e.'], dy: 0 },
  ruby: { band: G.slice(1), gem: E.glassR, cut: 'square' },
  sapphire: { band: P.steel, gem: GL.slice(1), cut: 'round' },
  emerald: { band: G.slice(1), gem: E.grass.slice(1), cut: 'diamond' },
  bloodring: { band: P.iron, gem: GORE.blood, cut: 'drop' },
  moonring: { band: P.steel, gem: [E.moon[0], E.moon[0], E.moon[1], E.moon[2], E.moon[3]], cut: 'moon' },
  miser: { band: G.slice(1), gem: G.slice(1), cut: 'coin' },
  scholar: { band: E.bronze.slice(2), gem: Z.bone, cut: 'book' },
};
function ringIcon(a) {
  if (a.base) return icon(a.base, pal(a.band, a.band), a);
  const gem = GEMS[a.cut], rows = BAND.map((r, y) => { if (y >= gem.length) return r; const g = gem[y], x0 = 7 - (g.length >> 1); let o = ''; for (let x = 0; x < 14; x++) { const ch = g[x - x0]; o += ch && ch !== '.' ? ch : r[x]; } return o; });
  return icon(rows, pal(a.band, a.gem));
}

// ---- the elements. r = four bands from rim to heart, core = the hottest pixel; `prof` shapes a tongue of the stuff
// along its length (t = 0 at the root, 1 at the tip; tp = where it is fattest), `jag` kinks it sideways (lightning),
// `hollow` leaves the middle band out (air), `solid` makes it a lit stone with an ink line.
const flameP = (t, tp, kind) => (kind === 'column' ? (t < 0.08 ? 0.75 + (0.25 * t) / 0.08 : t < 0.62 ? 1 - (0.28 * (t - 0.08)) / 0.54 : 0.72 * Math.pow(Math.cos(((t - 0.62) / 0.38) * Math.PI * 0.5), 0.8))
  : t < tp ? Math.pow(Math.sin((t / tp) * Math.PI * 0.5), 1.1) : Math.pow(Math.cos(((t - tp) / (1 - tp)) * Math.PI * 0.5), 0.6));
const shardP = (t, tp, kind) => (kind === 'column' ? 1 - t * 0.96 : t < tp ? t / tp : (1 - t) / (1 - tp));
const blockP = (t, tp, kind) => (kind === 'column' ? 1 - 0.32 * t : tp < 0.5 ? 1 - 0.45 * t : t < tp - 0.3 ? (((t * 12) | 0) % 3 === 1 ? 0.5 : 0) : 0.95);
const forkP = (t, tp, kind) => (kind === 'column' ? 0.34 : t < tp ? 0.4 + (0.45 * t) / tp : 0.25 + (0.6 * (1 - t)) / (1 - tp));
const ELS = {
  fire: { r: [FL[1], FL[2], FL[3], FL[4]], core: FL[5], prof: flameP },
  ice: { r: [GL[2], GL[3], GL[4], GL[5]], core: P.steel[4], prof: shardP, norm: 1 },
  storm: { r: [P.smear[0], P.smear[1], P.smear[2], G[5]], core: G[4], prof: forkP, jag: (u) => [0, 1, 1, 0, -1, -1][((u / 2) | 0) % 6] },
  holy: { r: [G[2], G[3], G[4], E.moon[2]], core: E.moon[3], prof: flameP },
  dark: { r: [Z.shroud[2], Z.shroud[3], Z.shroud[4], INK], core: INK, prof: flameP },
  blood: { r: [GORE.blood[1], GORE.blood[2], GORE.blood[3], GORE.blood[4]], core: GORE.blood[4], prof: flameP },
  wind: { r: [E.mist[2], E.cloud[4], E.cloud[5], E.cloud[5]], core: E.cloud[5], prof: flameP, hollow: true },
  earth: { r: [E.hall[3], E.hall[4], E.hall[5], E.hall[6]], core: E.hall[7], prof: blockP, norm: 2, solid: true },
};
const EL_NAMES = Object.keys(ELS);
const tone = (el, v) => (el.hollow && v > 0.44 && v < 0.68 ? 0 : v < 0.22 ? el.r[0] : v < 0.44 ? el.r[1] : v < 0.66 ? el.r[2] : v < 0.86 ? el.r[3] : el.core);
const dist = (el, a, b) => (el.norm === 1 ? Math.abs(a) + Math.abs(b) : el.norm === 2 ? Math.max(Math.abs(a), Math.abs(b)) : Math.hypot(a, b));
// heat of a tongue from a to b, half-width w at its fattest
function tongue(el, px, py, a, b, w, tp = 0.5, kind = '', amp = 0) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, al = (px - a[0]) * ux + (py - a[1]) * uy, t = al / l;
  if (t < 0 || t > 1) return 0;
  const pe = -(px - a[0]) * uy + (py - a[1]) * ux - (amp && el.jag ? el.jag(al) * amp : 0), hw = w * el.prof(t, tp, kind);
  return hw < 0.45 ? 0 : 1 - Math.abs(pe) / hw;
}
const blob = (el, px, py, cx, cy, rx, ry = rx) => 1 - dist(el, (px - cx) / rx, (py - cy) / ry);
// paint a field. fn(px, py) -> heat (<= 0 is empty). One pixel of margin is kept for the ink line of stone.
function field(w, h, el, fn) {
  const img = new Img(w + 2, h + 2);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = fn(x + 0.5, y + 0.5); if (v > 0) { const c = tone(el, v); if (c) img.px(x + 1, y + 1, c); } }
  const A = (x, y) => img.a(x, y);
  // no orphans: a pixel with nothing beside it is noise
  const src = Img.from(img); for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (src.a(x, y)) { let n = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if ((i || j) && src.a(x + i, y + j)) n++; if (!n) img.px(x, y, 0); }
  if (el.solid) {
    // stone: the faces towards the light take the light, the far faces the dark, with a few chipped patches between
    const s2 = Img.from(img), B = (x, y) => s2.a(x, y);
    for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (B(x, y)) { const lit = !B(x, y - 1) || !B(x - 1, y), sh = !B(x, y + 1) || !B(x + 1, y); img.px(x, y, lit && !sh ? el.r[3] : sh && !lit ? el.r[0] : lit && sh ? el.r[1] : (y % 7 === 3 && hash(x >> 2, (y / 7) | 0, 7) > 0.35) || (hash(x >> 2, (y / 7) | 0, 3) > 0.6 && (x & 3) === 0 && y % 7 > 3) ? el.r[1] : el.r[2]); }
    img.outline(INK);
  }
  void A; return img;
}

const FX = {
  // a head with a short tail
  bolt: { n: 3, dur: 4, o: 'c', paint: (el, f) => field(14, 8, el, (x, y) => Math.max(
    tongue(el, x, y, [[0.5, 1.5, 0.5][f], 4 + [0, 0.7, -0.7][f]], [13.8, 4], (el.jag ? 2.6 : [3.5, 3.8, 3.3][f]), 0.72, '', 1),
    el.jag ? blob(el, x, y, 10.5, 4, 2.6, 2.6) : 0)) },
  // a turning ball of the stuff, its heart set toward the light, licked round by what it is made of: flames, facets, forks,
  // rays; earth is a stone that tumbles. Four frames of a quarter turn from one lick to the next, so the loop never jumps
  orb: { n: 4, dur: 4, o: 'c', paint: (el, f) => { const c = 8.5, ice = el.norm === 1, rays = el === ELS.holy, N = ice || rays ? 4 : 3, st = (Math.PI * 2) / N; return field(17, 17, el, (x, y) => {
    const dx = x - c, dy = y - c, at = (a, r) => [c + Math.cos(a) * r, c + Math.sin(a) * r];
    if (el.solid) { const a = (f * Math.PI) / 8 + 0.3, u = dx * Math.cos(a) + dy * Math.sin(a), w = dy * Math.cos(a) - dx * Math.sin(a); return Math.min(1 - Math.abs(u) / 5.8, 1 - Math.abs(w) / 4.9, 1.14 - (Math.abs(u) + Math.abs(w)) / 8.2); }
    const r = [4.6, 4.9, 5.2, 4.9][f], out = 1 - Math.hypot(dx, dy) / r, inn = 1 - Math.hypot(dx - 0.8, dy + 0.8) / r; let v = out <= 0 ? 0 : Math.max(0.1, Math.min(1, inn * 1.25));
    if (out <= 0.1) for (let i = 0; i < N; i++) { const a = i * st + (f * st) / 4;
      if (ice || rays) v = Math.max(v, tongue(el, x, y, at(a, 3.4), at(a, 8.3), ice ? 1.7 : 1.25, 0.12, '', 1) * 0.6);
      else if (el.jag) v = Math.max(v, tongue(el, x, y, at(a, 3.6), at(a - 0.35, 8.2), 1.5, 0.1, '', 1) * 0.7);
      else v = Math.max(v, tongue(el, x, y, at(a, 3.7), at(a - 0.62, 7), 1.7, 0.2, '', 1) * 0.55, tongue(el, x, y, at(a - 0.5, 6), at(a - 0.98, 7.9), 1.05, 0.2, '', 1) * 0.4); }   // a lick that curls back round the ball
    return v; }); } },
  // a long thin spear
  lance: { n: 2, dur: 3, o: 'c', paint: (el, f) => field(30, 6, el, (x, y) => Math.max(
    tongue(el, x, y, [f ? 4.5 : 0.5, 3], [29.8, 3], el.jag ? 2.1 : f ? 2.5 : 2.9, 0.8, '', f ? -1 : 1),
    f ? tongue(el, x, y, [0.2, 3], [3.6, 3], 1.1, 0.5) : 0)) },
  // a crest running along the floor: three tongues, each taller and leaning further than the one behind it
  wave: { n: 3, dur: 5, o: 'b', paint: (el, f) => field(22, 20, el, (x, y) => { if (y > 20) return 0; let v = blob(el, x, y, 10.5, 20.4, 10.4, [3.4, 2.8, 3.8][f]) * 0.8;
    [[3.4, 7, 2.2], [8.6, 12, 3.4], [14, 18, 4.6]].forEach(([bx, h, lean], i) => { const m = [[1, 1, 1], [1.3, 1.12, 0.9], [0.8, 0.9, 1.05]][f][i]; v = Math.max(v, tongue(el, x, y, [bx, 20.2], [bx + lean * (0.8 + f * 0.25), 20.2 - Math.min(19.4, h * m)], el.jag ? 2.6 : 3.5, 0.2, 'tongue', 1)); });
    return x > 21.9 ? 0 : v; }) },
  // one falling piece of the rain
  drop: { n: 2, dur: 4, o: 'c', paint: (el, f) => field(6, 12, el, (x, y) => tongue(el, x, y, [3 + (f ? 0.5 : 0), f ? 2.6 : 0.3], [3, 11.9], el.jag ? 2 : 2.7, 0.76, '', 1)) },
  // erupts from the floor: start, rise, full, fade (thinned and broken into lengths that keep climbing)
  pillar: { n: 4, dur: 5, o: 'b', paint: (el, f) => { const H = [15, 39, 59, 59][f], w = [5.6, 6.4, 7, 3.6][f]; return field(20, 60, el, (x, y) => {
    const al = 60 - y; if (f === 3 && (al < 7 || (al + 4) % 17 < 5)) return 0;
    let v = tongue(el, x, y, [10, 60.2], [10 + [0.5, -0.8, 0.6, -0.4][f], 60.2 - H], w, 0.12, 'column', el.jag ? 2.2 : 0);
    if (el.jag && f > 0) v = Math.max(v, tongue(el, x, y, [10, 60 - H * 0.42], [3.5, 60 - H * 0.74], 1.7, 0.3, '', 1), tongue(el, x, y, [10, 60 - H * 0.2], [17, 60 - H * 0.48], 1.7, 0.3, '', 1));
    if (f < 3 && el.jag) v = Math.max(v, blob(el, x, y, 10, 60.4, 6, 2.4) * 0.9);
    else if (f < 3) { v = Math.max(v, tongue(el, x, y, [4.4, 60.2], [3.4 - (f & 1), 60.2 - H * 0.52], 3, 0.2, 'tongue', 1), tongue(el, x, y, [15.6, 60.2], [16.8 + (f & 1) * 0.6, 60.2 - H * 0.36], 3, 0.2, 'tongue', 1), blob(el, x, y, 10, 60.4, [8.5, 9.8, 9.8][f], 3.2) * 0.9); }
    return v; }); } },
  // a ring about him: whole, then eight lengths, six, four
  nova: { n: 4, dur: 4, o: 'c', paint: (el, f) => { const R = [8, 16, 26, 36][f], th = [2.1, 2.2, 1.9, 1.6][f], n = [1, 8, 6, 4][f], cov = [1, 0.76, 0.6, 0.44][f], S = R * 2 + 6, c = S / 2; return field(S, S, el, (x, y) => {
    const dx = x - c, dy = y - c, d = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) / (Math.PI * 2) + 1.07 + f * 0.031) % 1, k = (a * n) % 1; if (n > 1 && k > cov) return 0;
    const end = n > 1 ? clamp(Math.min(k, cov - k) / 0.12, 0.45, 1) : 1, Rj = R + (el.jag ? el.jag(a * R * 6.283) * 1.2 : 0) + (el.norm === 1 ? ((((a * (f ? n * 2 : 8)) % 1) < 0.5) ? 0.9 : -0.5) : 0);
    return 1 - Math.abs(d - Rj) / (th * end); }); } },
  // glints and a broken ring rising around a standing man; open down the middle
  aura: { n: 3, dur: 6, o: 'b', paint: (el, f) => field(30, 62, el, (x, y) => { let v = 0;
    const ring = (cy, rx, ry, th, n, cov, ph) => { const dx = (x - 15) / rx, dy = (y - cy) / ry, d = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) / (Math.PI * 2) + 1 + ph) % 1, k = (a * n) % 1; if (Math.abs(x - 15) < cov || (n && dy > 0.2 && Math.abs(Math.abs(x - 15) - n) < 1) ) return 0; void k; const g = Math.hypot(dx / rx, dy / ry) / (d || 1); return 1 - Math.abs(d - 1) / g / th; };
    v = Math.max(v, ring(57.5, 13.6, 3.6, 1.3, [10, 0, 11.5][f], [6, 6.5, 7.5][f], 0), ring([43, 30, 16][f], [12.8, 12, 10.6][f], 3, 1.1, 0, [6.5, 8, 8.8][f], 0));
    for (const [gx, gy, l] of [[3.2, 50, 7], [26.6, 44, 8], [6, 27, 6], [24.4, 22, 7], [2.6, 13, 6], [27.4, 60, 6]]) { const top = ((gy - f * 9 + 56) % 56) + 1; v = Math.max(v, tongue(el, x, y, [gx, top + l], [gx, top], el.jag ? 1.4 : 1.7, 0.7, '', 0.6)); }
    return v; }) },
  // the hit: a hard star of light, long on the cross and short between; the star thrown open; the shards flying; the last of them going out
  burst: { n: 5, dur: 2, o: 'c', paint: (el, f) => field(29, 29, el, (x, y) => { const c = 14.5; let v = 0;
    const ray = (deg, r0, r1, w, tp, heat = 1, amp = 0.6) => { const a = rad(deg), ux = Math.cos(a), uy = Math.sin(a); v = Math.max(v, tongue(el, x, y, [c + ux * r0, c + uy * r0], [c + ux * r1, c + uy * r1], w, tp, 'tongue', amp) * heat); };
    if (f === 0) { v = Math.min(1, blob(el, x, y, c, c, 5.4) * 1.5); for (let i = 0; i < 4; i++) { ray(i * 90 + 14, 0, i & 1 ? 9.5 : 12.5, 2.9, 0.2); ray(i * 90 + 59, 0, 7.4, 2.3, 0.2); } }
    else if (f === 1) { const d = Math.hypot(x - c, y - c); if (d > 3.4) { v = Math.max(0, 1 - Math.abs(d - 6) / 2.1) * 0.8; for (let i = 0; i < 4; i++) { ray(i * 90 + 14, 3.4, i & 1 ? 11.5 : 14.2, 2.7, 0.3); ray(i * 90 + 59, 3.4, 10, 2.2, 0.3); } } }
    else if (f === 2) for (let i = 0; i < 8; i++) ray(i * 45 + 14, i & 1 ? 6.4 : 7.6, i & 1 ? 11 : 14.2, 2, 0.62, 0.86);
    else if (f === 3) for (let i = 0; i < 6; i++) ray(i * 60 + 28, 9.6 + (i & 1), 13.4 + (i & 1), 1.6, 0.6, 0.6);
    else for (let i = 0; i < 4; i++) ray(i * 90 + 52, 11.4, 14.2, 1.3, 0.6, 0.42);
    return v; }) },
};

// ---- things thrown and fired
// The road's two thrown arms are the arms painter's (`drawRoad`, `roadFly`), rasterised fresh at every angle they fly through
const thrown = (id, k) => { const F = new Frame(40, 40, 20, 20); F.part((L) => roadFly(L, id, [20.5, 20.5], k)); F.finish({ selout: false }); return F.img; };
const inCell = (id) => { let k = 1, img; for (let i = 0; i < 5; i++) { const F = new Frame(60, 60, 30, 30), u = [Math.SQRT1_2, -Math.SQRT1_2]; F.part((L) => drawRoad(L, id, [30.5, 30.5], u, [u[1], -u[0]], k, k)); F.finish({ selout: false }); const b = F.img.bounds(); img = F.img.crop(b.x, b.y, b.w, b.h); if (b.w <= 16 && b.h <= 16) break; k *= (16 / Math.max(b.w, b.h)) * 0.97; } const o = new Img(16, 16); o.blit(img, (16 - img.w) >> 1, (16 - img.h) >> 1); return o; };
// coiled whips: two turns of the thong, the stock laid across them, the fall hanging loose
function whip(kind) {
  const img = new Img(16, 16), cx = 6.5, cy = 6.5, L = P.glove, I = E.iron, T = Z.gambeson;
  for (const [R, th, n] of [[4.4, 1.6, kind === 'thornchain' ? 8 : 12]]) img.fill(1, 1, 14, 14, (x, y) => {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (Math.abs(d - R) > th) return 0;
    const lit = -(dx + dy) / (d * 1.414), seg = Math.floor(((Math.atan2(dy, dx) / (Math.PI * 2)) + 1) * n) & 1;
    if (kind === 'lash') return L[clamp((lit > 0.35 ? 3 : lit > -0.4 ? 2 : 1) - seg, 0, 3)];
    if (kind === 'thornchain') return seg ? I[3] : I[lit > 0.2 ? 5 : 4];
    return T[clamp((lit > 0.35 ? 4 : lit > -0.4 ? 3 : 2) - seg, 0, 4)]; });
  if (kind === 'thornchain') for (let i = 0; i < 8; i += 2) { const a = ((i + 0.5) / 8) * Math.PI * 2, x = Math.floor(cx + Math.cos(a) * 6.2), y = Math.floor(cy + Math.sin(a) * 6.2); if (x >= 1 && y >= 1 && x <= 14 && y <= 14) img.px(x, y, I[5]); }
  // the stock, from the middle of the coil down to the right
  const HR = kind === 'lash' ? P.leather : kind === 'thornchain' ? P.iron : E.wood;
  ribbon(img, [[9.6, 9.6], [13.2, 13.2]], [2.8, 2.8], band(HR, kind === 'scourge' ? 3 : 3, { hi: 0.3, lo: 0.3 }), { flat: true });
  const cap = kind === 'thornchain' ? P.steel : G; img.rect(12, 12, 2, 2, cap[2]); img.px(12, 12, cap[4]); img.px(13, 13, cap[1]);
  if (kind === 'scourge') { img.vline(1, 7, 9, T[3]); img.blit(grid(['.ed.', 'edcb', 'edcb', 'dcba', '.kc.'], pal(E.bronze.slice(2), E.bronze.slice(2))), 0, 10); }   // the bell weight on the rope's end
  else if (kind === 'lash') { img.vline(1, 7, 12, L[2]); img.px(2, 13, L[3]); img.px(1, 13, L[2]); }
  
  for (let i = 0; i < 16; i++) { img.px(i, 0, 0); img.px(i, 15, 0); img.px(0, i, 0); img.px(15, i, 0); }
  img.outline(INK); return img;
}
const GUN_P = { ...pal(E.wood, G.slice(1)), s: P.steel[2], S: P.steel[3], z: P.steel[1], i: P.iron[3], I: P.iron[4], j: P.iron[2], f: Z.bone[2], B: E.bronze[5], n: E.bronze[4] };
const FLINTLOCK = [
  '....kf........',
  '...zSs........',
  '..55SSSSSSSSSs',
  '.5544sssssssz.',
  '554433333332..',
  '5543.d.d......',
  '554..cdc......',
  '543...........',
  '543...........',
  'ddc...........'];
const TWINBORE = [
  '...kf.kf......',
  '..zIi.zIi.....',
  '.55IIIIIIIIIi.',
  '.54iiiiiiiiij.',
  '554IIIIIIIIIi.',
  '554iiiiiiiiij.',
  '5543nBnn3332..',
  '554.n.n.......',
  '554.nBn.......',
  '543...........',
  'BBn...........'];
// The flash at a pistol's mouth (its left edge is the mouth): a tongue of white fire with a wing of flame either side; torn
// open and yellow; then the smoke rolling up off it. And the ball it throws, with the streak it leaves.
const MUZZLE = [[
  '......c...........',
  '....bcc...........',
  '..bcddc...........',
  '.bcddcb..bb.......',
  'cdwwdccccccb......',
  'dwwwwwwwdddddccb..',
  'dwwwwwwwwwwwddddcb',
  'dwwwwwwwdddddccb..',
  'cdwwdccccccb......',
  '.bcddcb..bb.......',
  '..bcddc...........',
  '....bcc...........',
  '......c...........'], [
  '.......b..........',
  '..b...bc...b......',
  '...b.bcb..........',
  '..bccdc...bcb.....',
  '.bc.bcdc..........',
  '.c...bcddcc..bccb.',
  '......cdwwdc...bcc',
  '.c...bcddcc..bccb.',
  '.bc.bcdc..........',
  '..bccdc...bcb.....',
  '...b.bcb..........',
  '..b...bc...b......',
  '.......b..........'], [
  '..........122.....',
  '.........12332....',
  '....122..1233321..',
  '...12332..122321..',
  '...1233321..11....',
  '....122321........',
  '.b....11..........',
  '...b......b.......',
  '..................',
  '.....b............',
  '..................',
  '..................',
  '..................']];

// ---- spell icons: a square plate in the element's colours, a glyph for how the spell flies
const PLATES = {
  fire: [FL[0], FL[1], FL[2], FL[3], FL[4]], ice: [GL[1], GL[2], GL[3], GL[4], GL[5]], storm: [E.sky[5], P.smear[0], P.smear[1], G[4], G[5]],
  holy: [G[1], G[2], G[3], E.moon[2], E.moon[3]], dark: [Z.shroud[0], Z.shroud[1], Z.shroud[2], Z.shroud[3], Z.shroud[4]], blood: [GORE.blood[0], GORE.blood[1], GORE.blood[2], GORE.blood[3], GORE.blood[4]],
  wind: [E.cloud[1], E.cloud[2], E.cloud[3], E.cloud[5], E.moon[1]], earth: [E.hall[1], E.hall[3], E.hall[4], E.hall[6], E.hall[7]],
};
const GLYPHS = {
  bolt: ['..........', '..........', '......x...', '......xX..', 'xx.xxxxXX.', 'xx.xxxxXX.', '......xX..', '......x...', '..........', '..........'],
  orb: ['..........', '...xXXx...', '..xX..xx..', '.xX....xx.', '.xX.XX.xx.', '.xx.Xx.xx.', '.xx....xx.', '..xx..xx..', '...xxxx...', '..........'],
  lance: ['........XX', '.......XXX', '......xXX.', '.....xxx..', '....xxx...', '...xxx....', '..xxx.....', '.xxx......', 'xxx.......', 'xx........'],
  wave: ['..........', '.....XXx..', '....XX.xx.', '...XX...x.', '..xX...xx.', '.xx.......', 'xx........', '..........', 'XXxxXXxxXX', '..........'],
  rain: ['.X....X...', '.x....x...', '.x..X.x...', '....x....X', '....x....x', '.X..x....x', '.x.....X..', '.x..X..x..', '....x..x..', '....x.....'],
  pillar: ['....XX....', '....Xx....', '...XXxx...', '...Xxxx...', '...Xxxx...', '...Xxxx...', '...Xxxx...', '..XXxxxx..', '.XXxxxxxx.', 'xxxxxxxxxx'],
  nova: ['....Xx....', '.XX.Xx.xx.', '.XX....xx.', '....xx....', 'XX.x..x.xx', 'xx.x..x.xx', '....xx....', '.xx....xx.', '.xx.xx.xx.', '....xx....'],
  ward: ['.XXXxxxxx.', '.Xxxxxxxx.', '.Xx....xx.', '.Xx....xx.', '.Xx....xx.', '.xx....xx.', '..xx..xx..', '..xxxxxx..', '...xxxx...', '....xx....'],
  mend: ['...XXxx...', '...Xxxx...', '...Xxxx...', 'XXXXxxxxxx', 'Xxxxxxxxxx', 'xxxxxxxxxx', 'xxxxxxxxxx', '...xxxx...', '...xxxx...', '...xxxx...'],
  haste: ['..........', '.Xx..Xx...', '..Xx..Xx..', '...Xx..Xx.', '....Xx..Xx', '....xx..xx', '...xx..xx.', '..xx..xx..', '.xx..xx...', '..........'],
};
function spellIcon(el, kind) {
  const p = PLATES[el], img = new Img(16, 16);
  img.rect(1, 1, 14, 14, p[0]); img.hline(1, 14, 1, p[2]); img.vline(1, 1, 14, p[2]); img.hline(2, 14, 14, p[1]); img.vline(14, 2, 14, p[1]); img.px(1, 1, p[3]);
  img.blit(grid(GLYPHS[kind], { x: p[3], X: p[4] }), 3, 3);
  for (const [x, y] of [[1, 1], [14, 1], [1, 14], [14, 14]]) img.px(x, y, 0);   // knocked corners
  img.outline(INK); return img;
}

export function bakeGear(atlas = new Atlas(1024)) {
  const meta = { fx: {}, els: EL_NAMES, icons: {} }, ic = (id, img) => { atlas.add(`icon_${id}`, img, { ox: 0, oy: 0 }); meta.icons[id] = `icon_${id}`; };
  for (const id of Object.keys(ARMOUR)) ic(id, icon(CUIRASS, ARMOUR_ART[id].p, ARMOUR_ART[id]));
  for (const id of Object.keys(CLOAKS)) ic(id, icon(CLOAK_ART[id].base || CLOAK, CLOAK_ART[id].p, CLOAK_ART[id]));
  for (const id of Object.keys(BOOTS)) ic(id, icon(BOOT_ART[id].base || BOOT, BOOT_ART[id].p, BOOT_ART[id]));
  for (const id of Object.keys(RINGS)) ic(id, ringIcon(RING_ART[id]));
  for (const id of ['lash', 'thornchain', 'scourge']) ic(id, whip(id));
  ic('crossblade', inCell('crossblade')); ic('ravenwing', inCell('ravenwing'));
  ic('flintlock', icon(FLINTLOCK, GUN_P)); ic('twinbore', icon(TWINBORE, GUN_P));
  for (const [id, s] of Object.entries(SPELLS)) ic(id, spellIcon(s.el, s.kind));
  for (const [shape, d] of Object.entries(FX)) { meta.fx[shape] = { n: d.n, dur: d.dur };
    for (const name of EL_NAMES) for (let f = 0; f < d.n; f++) { const img = d.paint(ELS[name], f); atlas.add(`fx_${shape}_${name}_${f}`, img, { ox: img.w >> 1, oy: d.o === 'b' ? img.h - 1 : img.h >> 1 }); } }
  for (const id of ['crossblade', 'ravenwing']) for (let i = 0; i < 4; i++) atlas.add(`boom_${id}_${i}`, thrown(id, i), { ox: 20, oy: 20 });
  atlas.add('bullet_0', grid(['..1112233ddc', '111222334wwd', '..1112233ddc'], { 1: E.mist[1], 2: E.mist[2], 3: P.steel[2], 4: P.steel[3], c: FL[3], d: FL[4], w: FL[5] }), { ox: 10, oy: 1 });
  MUZZLE.forEach((rows, i) => atlas.add(`muzzle_${i}`, grid(rows, { b: FL[1], c: FL[2], d: FL[3], w: FL[5], 1: E.mist[1], 2: E.mist[2], 3: E.cloud[4] }), { ox: 0, oy: rows.length >> 1 }));
  return { atlas, meta };
}

// preview: OUT=<png> node tools/art/gear.mjs [icons|fx] [name filter]   (SC = scale, default 4)
if (process.argv[1] && process.argv[1].endsWith('gear.mjs')) {
  const { atlas, meta } = bakeGear(), built = atlas.build(), mode = process.argv[2] || 'icons', only = process.argv[3] || '', sc = +(process.env.SC || 4), bg = ['#17152a', '#221f3a'];
  const fr = (k) => { const f = built.frames[k]; return { img: built.img.crop(f.x, f.y, f.w, f.h), ox: f.ox, oy: f.oy, k }; };
  const keys = Object.keys(built.frames).filter((k) => k.includes(only));
  let out;
  if (mode === 'icons') out = sheet(keys.filter((k) => k.startsWith('icon_')).map(fr), { cols: 10, cell: [20, 20], origin: [2, 2], bg });
  else {
    // one band per shape, the eight elements side by side, each band with a cell that fits its largest frame
    const bands = [...Object.keys(meta.fx).map((s) => keys.filter((k) => k.startsWith(`fx_${s}_`))), keys.filter((k) => /^(boom|bullet|muzzle)_/.test(k))].filter((l) => l.length).map((l) => {
      const fs = l.map(fr), cw = Math.max(...fs.map((f) => f.img.w)) + 4, ch = Math.max(...fs.map((f) => f.img.h)) + 4, bottom = fs[0].oy >= fs[0].img.h - 1 && fs[0].img.h > 12;
      return sheet(fs, { cols: Math.min(fs.length, Math.max(1, Math.floor(820 / cw))), cell: [cw, ch], origin: [cw >> 1, bottom ? ch - 2 : ch >> 1], bg });
    });
    out = new Img(Math.max(...bands.map((b) => b.w)), bands.reduce((a, b) => a + b.h + 2, 0)); let y = 0; for (const b of bands) { out.blit(b, 0, y); y += b.h + 2; }
  }
  out.save(process.env.OUT || `/tmp/out/gear_${mode}.png`, sc);
  console.log('frames', Object.keys(built.frames).length, 'atlas', built.img.w, built.img.h, 'sheet', out.w * sc, out.h * sc);
}

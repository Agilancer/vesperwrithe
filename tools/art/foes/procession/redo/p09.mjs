// The Marrow Mason (Black Procession 9, the Ossuary Catacombs). The journeyman who builds the ossuary's walls out of
// the dead: a broad, stooped man in a pale, dust-caked smock and a black leather apron, an oxblood hood crusted with
// bone dust, a rag over his mouth and the grave-light in his eyes, a hod of skulls on his back, a chisel behind the
// ear, a trowel in his fist, and a great mallet whose head is two skulls mortared into a block on a femur haft.
// Faces right, soles on y = 0. Painted on the redo stage with the forge; nothing is turned or scaled as a bitmap.
// The hood's tail, the apron's strings and torn tail and the plumb line at his belt are cloth the game hangs on him
// (src/foes/procession_arts/p09.js): this painter gives their hoists (anch).
import { stage, joint, sculpt, engrave, drape, smear, crumble, angOf, inlay, ikp, add, sub, dir, mix, dim, grid, Img, R, sin, cos, abs, min, max, PI, hypot, lerp, hash, PAL } from './_stage.mjs';
import { ribbon, band } from '../../../rig.mjs';
import { lungeFoot } from '../timing.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first Mason leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { FOES_DEAD: D, ENV, PHOBOS: PH, ZOMBIE: Zm, HERO } = PAL;
const HOOD = D.hood, BONE = D.bone, OLD = D.boneOld, MAR = D.marrow, SOUL = D.soul, FLESH = Zm.fleshB, SMOCK = Zm.gambeson, APRON = PH.leather, HOSE = Zm.hose, BOOT = Zm.boot;
const WOOD = ENV.wood, IRON = ENV.iron, STEEL = HERO.steel, BRASS = ENV.gold, RAG = D.sack, FIRE = ENV.flame;
const FLESH_F = dim(FLESH, 2), SMOCK_F = dim(SMOCK, 2), HOSE_F = dim(HOSE, 1), BOOT_F = dim(BOOT, 1);
const SMEAR = [BONE[2], BONE[3], BONE[4], BONE[5]], SMEAR_W = PH.smear, DUST = [BONE[1], BONE[2], BONE[3]];

export const plan = {
  classes: { chisel: 'heavy', dice: 'snap' },
  distances: { knuckle: 14, chisel: 0, dice: 0 },
  stride: 3,
  // the wall: three strokes of the trowel, then he stands in behind it
  clips(make) { make('wall', 11, [3, 3, 3, 3, 3, 3, 4, 5, 5, 4, 3], (j) => ({ wall: j })); },
};

// ---------------------------------------------------------------- hand-pixelled pieces
const HP = { a: HOOD[0], b: HOOD[1], c: HOOD[2], d: HOOD[3], e: HOOD[4], 2: BONE[2], 3: BONE[3], 4: BONE[4], m: MAR[0], n: MAR[1], f: FLESH[1], g: FLESH[2], k: FLESH[3], x: RAG[2], y: RAG[3], z: RAG[4], o: SOUL[4], p: SOUL[3], s: STEEL[1], S: STEEL[3], W: WOOD[3] };
// the hooded head: level (he watches him), bowed (over his work, into a blow), thrown back
const HEADS = {
  level: { pivot: [6, 15], eye: [10, 9], tail: [2, 4], px: `
    ......3443......
    ....33444433....
    ...3cd344443d...
    ..bccddd343ddd..
    .bccdddddddddde.
    .bcdddddddddddee
    abcddddddcbbbbbb
    abcdddddcbmmmmm.
    abcdddecbmnnggk.
    abcdSWecbmnopgk.
    abcddSdcbmnfggkk
    abccddscbmxyyyz.
    .abcddcbbmxxyyz.
    .abccddcbmxxyy..
    ..abccdddcbxx...
    ...aabbccdcc....` },
  down: { pivot: [5, 15], eye: [12, 10], tail: [1, 4], px: `
    ....3344443.....
    ..33444444443...
    .3cd3444443ddd..
    bccddd3443ddddd.
    bcdddddddddddddd
    abcddddddddddddd
    abcdddddddddecbb
    abcdddSWdddecbm.
    .abcddddSddcbmn.
    .abccdddsdcbmng.
    ..abcdddcbbmnopk
    ..abccddcbmxfggk
    ...abccdcbmxyyk.
    ....abbccbmxxyy.
    .....aabbcbbxx..
    .......aabbb....` },
  up: { pivot: [7, 15], eye: [10, 6], tail: [1, 7], px: `
    .........3443...
    ......d3444443..
    ....cdd3444ddd4.
    ...ccdddddddbbb.
    ..bcdddddecbmmm.
    .bcddddecbmnnggk
    .bcdddSWcbmnopgk
    abcddddScbmnfggk
    abcdddddscbmxyyz
    abccdddddcbmxyyz
    abccddddddcbxxy.
    .abccdddddcbbx..
    .abbccddddcb....
    ..abbcccddc.....
    ...aabbccdc.....
    ....aabbccc.....` },
};
// a skull, three-quarter, looking right; and one tipped on its crown
const SP = { 1: BONE[1], 2: BONE[2], 3: BONE[3], 4: BONE[4], 5: BONE[5], m: MAR[0], n: MAR[1], o: SOUL[4], p: SOUL[3] };
const SKULL = `
  ..344443.
  .34555554
  345555555
  3455mm5m5
  245mmm5m4
  2345545m4
  .23454544
  ..234343.
  ...2323..`;
const SKULL_LIT = SKULL.replace('3455mm5m5', '3455mp5o5').replace('245mmm5m4', '245mpo5m4');
const SKULL_SIDE = `
  ..23443..
  .2345554.
  234555554
  2m4555555
  .3mm55m54
  234m55mm4
  23455mm54
  .2345554.
  ..23444..`;
// a knucklebone, two ways up
const KB = [`
  .45.54.
  4555554
  .35553.
  .34543.
  3455543
  .34.43.`, `
  .4..3.
  45334.
  555543
  .5555.
  555543
  45334.
  .4..3.`];
// a spike of split bone thrown up out of the floor (it leans the way the line runs)
const SPIKE = `
  ........54..
  ........54..
  .......554..
  .......543..
  ......5543..
  ......5543..
  ......5432..
  .....55432..
  .....55432..
  ..5..5543m..
  ..54.5543m45
  ..545543m.44
  ..545543m.43
  .3545543m343
  .354554324m.
  .35455432m2.
  33545543m32.
  3354554332m2
  2345554332m2
  2234554m3321
  m233544m3221
  mm2233m2211m`;
const SPIKE_B = `
  ....5.......
  ....54......
  ...554......
  ...543...5..
  ...543..54..
  ..5543..54..
  ..5543.553..
  ..543m.543..
  4.543m5543..
  4.543m543m..
  435432543m.4
  43543m543m34
  33543254323m
  2354325432m2
  2m34m25m3221
  mm23m22m221m`;
const cache = new Map();
const made = (id, px, pal) => { let g = cache.get(id); if (!g) cache.set(id, (g = grid(px, pal))); return g; };
const flipV = (g) => { const o = new Img(g.w, g.h); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) o.d[y * g.w + x] = g.d[(g.h - 1 - y) * g.w + x]; return o; };

// the wall he raises: courses of skulls and thigh-bone ends in a pale mortar
function wallImg(courses, broken) {
  const w = 26, ch = 10, h = courses * ch + 2, im = new Img(w + 2, h + 2), sk = made('sk', SKULL, SP), sl = made('skl', SKULL_LIT, SP), sd = made('sks', SKULL_SIDE, SP);
  const knob = (x, y, i) => { im.rect(x + 1, y, 3, 4, BONE[3]); im.rect(x, y + 1, 5, 2, BONE[3]); im.rect(x + 1, y, 2, 1, BONE[5]); im.rect(x + 1, y + 1, 2, 1, BONE[4]); im.px(x + 3 - (i & 1), y + 2, MAR[1]); im.rect(x + 1, y + 3, 3, 1, BONE[2]); };
  for (let c = 0; c < courses; c++) {
    const y0 = 1 + h - ch * (c + 1), top = c === courses - 1;
    im.rect(1 + (top ? 1 : 0), y0, w - (top ? 2 : 0), ch, BONE[1]);
    for (let x = 1; x <= w; x += 1) if (hash(x >> 2, c, 5) < 0.5 && !(top && (x === 1 || x === w))) im.px(x, y0 + ch - 1, BONE[0]);
    if (c & 1) { for (const [x, i] of [[2, 0], [20, 1]]) { knob(x, y0, i); knob(x + (i ? -1 : 1), y0 + 5, i + 1); } im.blit(c === 1 ? sl : sk, 9, y0); im.rect(7, y0 + 1, 1, 8, BONE[0]); im.rect(19, y0 + 1, 1, 8, BONE[0]); }
    else { im.blit(sk, 2, y0); im.blit(sd, 16, y0, { flip: c === 2 }); for (const i of [0, 1]) knob(11, y0 + i * 5, i + c); }
    if (top) { im.rect(2, y0 - 1, 9, 1, BONE[3]); im.rect(14, y0 - 1, 8, 1, BONE[2]); im.rect(4, y0 - 2, 5, 1, BONE[4]); }   // a bed of mortar on top, a rib laid in it
  }
  if (broken) for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) if (hash(x >> 2, y >> 2, 31) < 0.2 + (1 - y / im.h) * 0.3) im.d[y * im.w + x] = 0;
  im.outline(PAL.INK); for (let x = 0; x < im.w; x++) im.d[(im.h - 1) * im.w + x] = 0;
  return im;
}
export function props(atlas) {
  const put = (name, g, ox, oy, o = {}) => { const im = new Img(g.w + 2, g.h + 2); im.blit(g, 1, 1, o); im.outline(PAL.INK); if (o.floor) for (let x = 0; x < im.w; x++) im.d[(im.h - 1) * im.w + x] = 0; atlas.add(name, im, { ox: ox + 1, oy: oy + 1 }); };
  // the skull-brick (what the roster's own throws fly): a skull turning over
  const sk = made('sk', SKULL, SP), sd = made('sks', SKULL_SIDE, SP);
  put('shot0', sk, 4, 4); put('shot1', sd, 4, 4); put('shot2', flipV(sk), 4, 4);
  // the knucklebones
  const k0 = grid(KB[0], SP), k1 = grid(KB[1], SP);
  put('kb0', k0, 3, 3); put('kb1', k1, 3, 3); put('kb2', flipV(k0), 3, 3); put('kb3', flipV(k1), 3, 3);
  // the spikes: up out of the floor in three keys, then breaking
  for (const [id, px] of [['spa', SPIKE], ['spb', SPIKE_B]]) {
    const g = grid(px, SP), rise = (n) => g.crop(0, 0, g.w, n);
    [0.3, 0.65, 1].forEach((t, i) => { const c = rise(R(g.h * t)); put(id + i, c, 6, c.h - 9, { floor: true }); });
    const br = crumble(g, 0.55, g.h, { cell: 5, spread: 8, seed: id === 'spa' ? 3 : 8 }); put(id + '3', br, 6, g.h - 9, { floor: true });
    const b2 = crumble(g, 0.9, g.h, { cell: 5, spread: 12, seed: id === 'spa' ? 3 : 8 }); put(id + '4', b2, 6, g.h - 9, { floor: true });
  }
  // the wall, by its courses, and what a blow leaves of each
  for (const n of [1, 2, 3]) { const im = wallImg(n); atlas.add('wall' + n, im, { ox: 14, oy: im.h - 1 }); }
  const base = new Img(28, 6); base.rect(3, 3, 22, 2, BONE[1]); base.rect(5, 2, 8, 1, BONE[3]); base.rect(15, 2, 6, 1, BONE[2]); base.rect(7, 1, 4, 1, BONE[4]); base.outline(PAL.INK); for (let x = 0; x < 28; x++) base.d[5 * 28 + x] = 0;
  atlas.add('wall0', base, { ox: 14, oy: 5 });
}

// ---------------------------------------------------------------- small parts
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);
function knuckle(L, c, r, Rp, i = 4) {
  const x = R(c[0] - r), y = R(c[1] - r), n = R(r * 2);
  for (let v = 0; v < n; v++) for (let u = 0; u < n; u++) { if (n > 2 && (u === 0 || u === n - 1) && (v === 0 || v === n - 1)) continue; L.px(x + u, y + v, Rp[min(Rp.length - 1, max(0, i + (v === 0 && u >= n >> 1 ? 1 : v === n - 1 || u === 0 ? -1 : 0)))]); }
}
// bone dust off the floor (frame px): hard clusters, pale on top
function puff(L, q, r, seed, n = 6) {
  for (let i = 0; i < n; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.6 * (0.35 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 2.6) | 0); L.rect(x - (s >> 1), y - s, s + 1, s, DUST[1]); L.rect(x - (s >> 1), y - s, s, 1, DUST[2]); L.px(x - (s >> 1), y - 1, DUST[0]); }
}
// chips of bone thrown from q (frame px): 2 x 2 and 3 x 2 flecks on short arcs
function chips(L, q, n, r, seed, up = 1) {
  for (let i = 0; i < n; i++) { const a = PI * (1.1 + 0.8 * hash(i, seed, 4)), d = r * (0.5 + 0.5 * hash(i, seed, 5)), x = R(q[0] + cos(a) * d), y = R(q[1] + sin(a) * d * up); L.rect(x, y, 2 + (i & 1), 2, BONE[3 + (i % 3 === 0 ? 1 : 0)]); L.px(x, y + 1, BONE[2]); }
}
// a hard star of sparks (frame px)
function spark(L, q, r, R4) {
  const x = R(q[0]), y = R(q[1]);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * PI * 2 + 0.2, r1 = i & 1 ? r : r * 0.55; L.line(x + cos(a) * 2, y + sin(a) * 2, x + cos(a) * r1, y + sin(a) * r1, R4[i & 1 ? 1 : 2]); }
  L.rect(x - 1, y - 1, 3, 3, R4[3]);
}

// ---------------------------------------------------------------- the pose of a key
const HIP = [-3, -34], NF = 5, FF = -9, ARM = 26.4;
function rest() {
  return {
    hip: HIP, tA: 159, tilt: 'level', hd: [0, 0], eye: 1,
    nf: { x: NF, up: 0, toe: 90 }, ff: { x: FF, up: 0, toe: 90 },
    nh: null, tr: 'hand', trA: -12, ch: 'ear', item: null,
    mal: { hold: 'far', g: [25, -38], a: 0, choke: 0 },
    hod: [0, 0], hem: 0, glow: 1,
  };
}
// a move's keys: what each changes of the rest (hip is added to his own; feet are [dx, up, toe])
const M = (hold, g, a, choke = 0, front = false) => ({ hold, g, a, choke, front });
const CLIPS = {
  // the mallet: both hands haul it up behind the hod till he stands arched under it, and it comes down on the floor
  mallet: [
    { hip: [0, 0], tA: 159, tr: 'belt', mal: M('far', [24, -40], 9) },
    { hip: [-1, 0], tA: 162, tr: 'belt', mal: M('both', [17, -45], 75, 0, true) },
    { hip: [-2, -1], tA: 171, tr: 'belt', mal: M('both', [8, -63], 150, 0, true), tilt: 'up', hod: [0, 1] },
    { hip: [-4, -1], tA: 180, tr: 'belt', mal: M('both', [-2, -75], 204, 0, true), tilt: 'up', eye: 3, hod: [-1, 1] },
    { hip: [-4, -2], tA: 183, tr: 'belt', mal: M('both', [-3, -77], 210, 0, true), tilt: 'up', eye: 3, hod: [-1, 2] },
    { hip: [-1, -1], tA: 168, tr: 'belt', mal: M('both', [7, -78], 171, 0, true), eye: 3, hod: [-1, 0] },
    { hip: [2, 1], tA: 147, tr: 'belt', mal: M('both', [18, -52], 108, 0, true), tilt: 'down', eye: 2, hod: [-2, -2], hem: -2 },
    { hip: [4, 6], tA: 126, tr: 'belt', mal: M('both', [21, -16], 81, 0, true), tilt: 'down', eye: 2, hod: [1, 2], hem: -3 },
    { hip: [4, 5], tA: 126, tr: 'belt', mal: M('both', [21, -17], 81, 0, true), tilt: 'down', hod: [2, 1], hem: 1 },
    { hip: [4, 6], tA: 126, tr: 'belt', mal: M('both', [21, -16], 81, 0, true), tilt: 'down', hod: [1, 0], hem: 1 },
    { hip: [3, 4], tA: 135, tr: 'belt', mal: M('both', [21, -23], 66, 0, true), tilt: 'down' },
    { hip: [2, 2], tA: 147, tr: 'belt', mal: M('both', [22, -31], 39, 0, true) },
    { hip: [1, 0], tA: 156, tr: 'belt', mal: M('far', [24, -37], 15) },
    {},
  ],
  // the knuckle: he coils back off his mallet and drives the trowel's point through like a push-knife
  knuckle: [
    { hip: [-1, 0], tA: 162, nh: [5, -38], trA: 60, mal: M('far', [22, -40], 9) },
    { hip: [-3, 1], tA: 168, nh: [-5, -41], trA: 80, mal: M('far', [21, -42], 30) },
    { hip: [-5, 2], tA: 174, nh: [-13, -45], trA: 90, mal: M('far', [20, -44], 48), hod: [-1, 0] },
    { hip: [-6, 3], tA: 177, nh: [-16, -47], trA: 90, mal: M('far', [19, -45], 54), eye: 3, hod: [-1, 0] },
    { hip: [-6, 3], tA: 177, nh: [-17, -48], trA: 90, mal: M('far', [19, -46], 57), eye: 3, hod: [-1, 1] },
    { hip: [-2, 2], tA: 162, nh: [6, -45], trA: 90, mal: M('far', [16, -42], 39), eye: 2 },
    { hip: [3, 3], tA: 141, nh: [38, -45], trA: 90, mal: M('far', [12, -38], 24), tilt: 'down', eye: 2, hod: [-2, 0], hem: -3 },
    { hip: [4, 3], tA: 138, nh: [41, -44], trA: 90, mal: M('far', [10, -37], 18), tilt: 'down', hod: [1, 0], hem: -1 },
    { hip: [4, 3], tA: 141, nh: [39, -43], trA: 90, mal: M('far', [10, -37], 15), tilt: 'down', hem: 1 },
    { hip: [3, 2], tA: 147, nh: [30, -40], trA: 80, mal: M('far', [12, -37], 12), hem: 1 },
    { hip: [2, 1], tA: 153, nh: [20, -36], trA: 60, mal: M('far', [16, -37], 9) },
    { hip: [1, 0], tA: 156, nh: [13, -33], trA: 40, mal: M('far', [20, -38], 6) },
    { hip: [0, 0], tA: 159, mal: M('far', [23, -38], 3) },
    {},
  ],
  // the build: a skull off the hod, held up till the light comes into it, and set in the floor
  build: [
    { tA: 162, tr: 'belt', nh: [5, -46] },
    { tA: 165, tr: 'belt', nh: [-3, -64], tilt: 'up' },
    { tA: 168, tr: 'belt', nh: [-1, -68], tilt: 'up', item: 'skull', hod: [0, 1], take: 1 },
    { hip: [-1, 0], tA: 165, tr: 'belt', nh: [15, -76], tilt: 'up', item: 'skull+', eye: 3, take: 1 },
    { hip: [-1, -1], tA: 165, tr: 'belt', nh: [16, -78], tilt: 'up', item: 'skull+', eye: 3, take: 1 },
    { hip: [5, 8], tA: 126, tr: 'belt', nh: [28, -16], tilt: 'down', item: 'skull+', eye: 2, take: 1, hem: -2, mal: M('far', [14, -37], -3) },
    { hip: [8, 12], tA: 117, tr: 'belt', nh: [31, -13], tilt: 'down', set: 1, eye: 2, take: 1, hod: [2, 1], mal: M('far', [14, -37], -3) },
    { hip: [8, 12], tA: 117, tr: 'belt', nh: [27, -19], tilt: 'down', set: 2, take: 1, hod: [1, 0], mal: M('far', [14, -37], -3) },
    { hip: [7, 11], tA: 120, tr: 'belt', nh: [23, -24], tilt: 'down', set: 3, take: 1, mal: M('far', [14, -37], -3) },
    { hip: [5, 8], tA: 129, tr: 'belt', nh: [20, -28], take: 1, mal: M('far', [14, -37], -3) },
    { hip: [3, 4], tA: 141, tr: 'belt', nh: [15, -30], take: 1, mal: M('far', [20, -38], 0) },
    { hip: [1, 1], tA: 153, tr: 'belt', nh: [11, -32], take: 1 },
    { tA: 159, take: 1 },
    {},
  ],
  // the chisel: down on his haunches, the chisel from behind his ear set to the floor, the mallet cocked back
  // over his shoulder, and one blow that splits the floor away from him
  chisel: [
    { tA: 162, tr: 'belt', nh: [10, -59], mal: M('far', [22, -42], 21) },
    { hip: [2, 4], tA: 150, tr: 'belt', ch: 'hand', nh: [18, -40], chA: 20, mal: M('far', [16, -46], 72, 6) },
    { hip: [5, 9], tA: 138, tr: 'belt', ch: 'hand', nh: [30, -17], chA: 6, mal: M('far', [8, -56], 150, 12), tilt: 'down' },
    { hip: [8, 13], tA: 129, tr: 'belt', ch: 'floor', nh: [33, -9], mal: M('far', [8, -50], 234, 12), tilt: 'down', eye: 3, hod: [1, 0] },
    { hip: [8, 13], tA: 129, tr: 'belt', ch: 'floor', nh: [33, -9], mal: M('far', [7, -52], 240, 12), tilt: 'down', eye: 3, hod: [1, 1] },
    { hip: [8, 13], tA: 129, tr: 'belt', ch: 'floor', nh: [33, -9], mal: M('far', [15, -55], 183, 12, true), tilt: 'down', eye: 3 },
    { hip: [8, 13], tA: 126, tr: 'belt', ch: 'floor', nh: [33, -9], mal: M('far', [18, -36], 120, 12, true), tilt: 'down', eye: 2, hod: [0, -1] },
    { hip: [8, 14], tA: 126, tr: 'belt', ch: 'sunk', nh: [33, -7], mal: M('far', [17, -22], 90, 12, true), tilt: 'down', eye: 2, hod: [1, 2] },
    { hip: [8, 14], tA: 126, tr: 'belt', ch: 'sunk', nh: [33, -7], mal: M('far', [17, -24], 90, 12, true), tilt: 'down', hod: [1, 1] },
    { hip: [8, 13], tA: 126, tr: 'belt', ch: 'sunk', nh: [33, -7], mal: M('far', [17, -23], 87, 12, true), tilt: 'down' },
    { hip: [5, 9], tA: 138, tr: 'belt', ch: 'hand', nh: [30, -16], chA: 6, mal: M('far', [19, -30], 60, 12, true), tilt: 'down' },
    { hip: [2, 4], tA: 150, tr: 'belt', ch: 'hand', nh: [18, -40], chA: 30, mal: M('far', [22, -36], 30, 6) },
    { tA: 156, tr: 'belt', nh: [11, -58], mal: M('far', [24, -38], 9) },
    {},
  ],
  // the dice: knucklebones rattled in his fist beside his ear, and cast low along the floor
  dice: [
    { tA: 159, tr: 'belt', nh: [9, -38] },
    { hip: [0, 1], tA: 153, tr: 'belt', nh: [6, -30], item: 'bones' },
    { hip: [1, 3], tA: 144, tr: 'belt', nh: [-6, -32], item: 'bones', tilt: 'down' },
    { hip: [2, 5], tA: 138, tr: 'belt', nh: [-11, -38], item: 'bones', eye: 3, hod: [1, 0] },
    { hip: [2, 5], tA: 138, tr: 'belt', nh: [-12, -40], item: 'bones', eye: 3, hod: [1, 1] },
    { hip: [3, 6], tA: 138, tr: 'belt', nh: [6, -20], item: 'bones', eye: 2 },
    { hip: [5, 7], tA: 135, tr: 'belt', nh: [35, -17], tilt: 'down', eye: 2, hod: [-1, -1], hem: -2 },
    { hip: [5, 6], tA: 141, tr: 'belt', nh: [39, -30], hod: [1, 1] },
    { hip: [5, 5], tA: 144, tr: 'belt', nh: [37, -34], hem: 1 },
    { hip: [4, 4], tA: 147, tr: 'belt', nh: [30, -32] },
    { hip: [2, 2], tA: 153, tr: 'belt', nh: [20, -31] },
    { hip: [1, 1], tA: 156, tr: 'belt', nh: [13, -31] },
    { tA: 159 },
    {},
  ],
  // the wall: three strokes of the trowel, a course to each, and he settles in behind it
  wall: [
    { hip: [1, 4], tA: 147, nh: [20, -15], trA: 60, tilt: 'down', mal: M('far', [17, -38], 0) },
    { hip: [1, 3], tA: 150, nh: [29, -29], trA: 130, tilt: 'down', mal: M('far', [16, -38], 0), flick: 1 },
    { hip: [1, 4], tA: 147, nh: [20, -17], trA: 60, tilt: 'down', mal: M('far', [16, -38], 0) },
    { hip: [1, 2], tA: 153, nh: [29, -35], trA: 130, mal: M('far', [16, -38], 0), flick: 2 },
    { hip: [1, 3], tA: 150, nh: [20, -19], trA: 60, tilt: 'down', mal: M('far', [16, -38], 0) },
    { hip: [1, 1], tA: 156, nh: [29, -42], trA: 130, mal: M('far', [16, -38], 0), flick: 3, eye: 2 },
    { hip: [0, 5], tA: 144, nh: [22, -31], trA: 150, mal: M('far', [16, -38], 0), eye: 2 },
    { hip: [0, 6], tA: 141, nh: [22, -30], trA: 150, mal: M('far', [16, -38], 0), eye: 2 },
    { hip: [0, 6], tA: 141, nh: [22, -31], trA: 150, mal: M('far', [16, -38], 0), eye: 2 },
    { hip: [0, 3], tA: 150, nh: [16, -32], trA: 90, mal: M('far', [20, -38], 0) },
    {},
  ],
};
// the walk: a planted boot goes back one stride a key (the root goes on one), then is carried forward in three
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 4, 6, 3], TOE = [90, 90, 90, 90, 99, 60, 78, 105];
function pose(f) {
  const p = rest(), { name, j } = f, c = CLIPS[name];
  if (name === 'idle') {
    // leaning on his mallet: the breath lifts his shoulders, his head comes round to him, the trowel turns in his fist
    p.tA = [159, 159, 159, 159, 159, 159, 159, 159][j]; p.hip = add(HIP, [0, [0, 0, 0, -1, -1, -1, 0, 0][j]]);
    p.hd = [[0, 0], [0, 0], [0, 0], [0, 0], [0, -1], [0, -1], [0, 0], [0, 0]][j]; p.nh = [[7, -32], [7, -32], [7, -32], [7, -33], [7, -33], [7, -33], [7, -33], [7, -32]][j];
    p.trA = [-12, -12, -12, -9, -6, -6, -9, -12][j]; p.eye = [1, 1, 2, 2, 1, 1, 0, 1][j]; p.hod = [[0, 0], [0, 0], [0, 0], [0, 0], [0, -1], [0, 0], [0, 0], [0, 0]][j];
    p.mal = M('far', [25, [-38, -38, -38, -38, -38, -38, -38, -38][j]], 0);
  } else if (f.walk) {
    // a heavy tread: he drops onto each boot and rises over it, the mallet borne low before him, the trowel arm swinging
    const qn = j, qf = (j + 4) % 8, b = R(f.bob);
    p.nf = { x: NF - 3 + STEP[qn] * f.stride, up: LIFT[qn], toe: TOE[qn] }; p.ff = { x: FF + 4 + STEP[qf] * f.stride, up: LIFT[qf], toe: TOE[qf] };
    p.hip = add(HIP, [1, 1 - b]); p.tA = [153, 156, 156, 156, 153, 156, 156, 156][j];
    p.nh = [[3, -32], [5, -32], [8, -33], [11, -34], [13, -35], [11, -34], [8, -33], [5, -32]][j].map((v, i) => v - (i ? b : 0)); p.trA = [10, 16, 24, 32, 38, 32, 24, 16][j];
    p.mal = M('far', [[19, -40], [19, -41], [18, -42], [18, -41], [19, -40], [19, -41], [18, -42], [18, -41]][j], [39, 39, 36, 36, 39, 39, 36, 36][j]);
    p.hod = [[0, 1], [0, 0], [0, -1], [0, 0], [0, 1], [0, 0], [0, -1], [0, 0]][j]; p.hem = [-1, -1, 0, 1, 1, 0, -1, -1][j]; p.hd = [0, [1, 0, 0, 0, 1, 0, 0, 0][j]];
  } else if (name === 'hurt') {
    // knocked back off his mallet: the hod jumps, his head goes back, the trowel arm is flung out behind
    p.hip = add(HIP, [[-2, 0], [-5, 1], [-5, 1], [-3, 0], [-1, 0]][j]); p.tA = [168, 177, 177, 171, 162][j]; p.tilt = j < 4 ? 'up' : 'level'; p.eye = j < 3 ? 3 : 1;
    p.nh = [[-2, -40], [-14, -46], [-13, -44], [-3, -36], [6, -32]][j]; p.trA = [60, 120, 110, 60, 30][j];
    p.mal = M('far', [[23, -38], [20, -38], [20, -38], [22, -38], [24, -38]][j], [-6, -15, -15, -9, -3][j]);
    p.hod = [[-1, -2], [-2, -4], [-1, -2], [0, 1], [0, 0]][j]; p.hem = [2, 3, 1, -1, 0][j];
    p.nf = { x: NF + [0, 2, 2, 1, 0][j], up: [0, 3, 0, 0, 0][j], toe: [90, 70, 90, 90, 90][j] };
  } else if (name === 'dodge') {
    // a heavy hop back, the mallet dragged up after him
    const up = [0, 0, 4, 6, 4, 0, 0, 0][j];
    p.hip = add(HIP, [[0, 0], [1, 5], [0, -1], [-1, -4], [0, -2], [1, 5], [0, 2], [0, 0]][j]); p.tA = [159, 147, 156, 162, 159, 147, 153, 159][j];
    p.nf = { x: NF + [0, 0, -2, -3, -1, 0, 0, 0][j], up, toe: [90, 90, 60, 60, 75, 90, 90, 90][j] }; p.ff = { x: FF + [0, 0, -3, -5, -3, 0, 0, 0][j], up: [0, 0, 5, 8, 3, 0, 0, 0][j], toe: [90, 90, 110, 110, 100, 90, 90, 90][j] };
    p.nh = [[9, -31], [12, -28], [14, -38], [15, -42], [13, -38], [11, -27], [9, -30], [9, -31]][j]; p.trA = [24, 40, 60, 70, 60, 40, 30, 24][j];
    p.mal = M('far', [[25, -38], [25, -37], [24, -42], [24, -46], [24, -44], [25, -38], [25, -38], [25, -38]][j], [0, 3, 18, 27, 21, 6, 0, 0][j]);
    p.hod = [[0, 0], [0, 1], [0, -2], [0, -3], [0, -1], [0, 2], [0, 1], [0, 0]][j]; p.hem = [0, 0, 2, 3, 2, -1, 0, 0][j]; p.tilt = j === 1 || j === 5 ? 'down' : 'level'; p.eye = 2;
  } else if (name === 'death') {
    // struck: he reels and lets the mallet go; his knees give; the hod tips its skulls over his head as he goes
    // down on his face; and what is left of him is dust and loose bone
    p.hip = add(HIP, [[-3, 0], [-5, 1], [-4, 6], [-2, 12], [-1, 16], [1, 19], [3, 22], [4, 24], [4, 24], [4, 24]][j]);
    p.tA = [174, 183, 171, 159, 144, 129, 111, 99, 99, 99][j]; p.tilt = j < 2 ? 'up' : j < 4 ? 'level' : 'down'; p.eye = [3, 3, 2, 2, 1, 0, -1, -1, -1, -1][j];
    p.nh = j < 2 ? [[-10, -44], [-15, -50]][j] : null; p.tr = j < 2 ? 'hand' : 'gone'; p.trA = 110;
    p.mal = M('none', [[25, -38], [26, -38], [28, -37], [32, -33], [37, -24], [41, -13], [42, -11], [42, -11], [42, -11], [42, -11]][j], [0, 6, 15, 33, 60, 84, 90, 90, 90, 90][j]);
    p.nf = [{ x: NF, up: 0, toe: 90 }, { x: NF + 1, up: 0, toe: 90 }, { x: NF, up: 0, toe: 90 }, { x: NF - 2, up: 0, toe: 110 }, { x: NF - 6, up: 0, toe: 140 }, { x: NF - 12, up: 0, toe: 165 }, { x: NF - 16, up: -1, toe: 174 }, { x: NF - 16, up: -1, toe: 174 }, { x: NF - 16, up: -1, toe: 174 }, { x: NF - 16, up: -1, toe: 174 }][j];
    p.ff = [{ x: FF, up: 0, toe: 90 }, { x: FF - 2, up: 0, toe: 90 }, { x: FF - 2, up: 0, toe: 100 }, { x: FF - 4, up: 0, toe: 120 }, { x: FF - 7, up: 0, toe: 150 }, { x: FF - 10, up: -1, toe: 170 }, { x: FF - 12, up: -1, toe: 174 }, { x: FF - 12, up: -1, toe: 174 }, { x: FF - 12, up: -1, toe: 174 }, { x: FF - 12, up: -1, toe: 174 }][j];
    p.hod = [[-1, -2], [-2, -3], [0, -1], [2, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]][j]; p.hem = [2, 3, 1, 0, -2, -3, 0, 0, 0, 0][j];
    p.spill = [0, 0, 0, 1, 1, 2, 3, 4, 4, 4][j]; p.dead = j; p.glow = j < 5 ? 1 : 0;
  } else if (c) {
    const q = c[j] || {};
    for (const kk of Object.keys(q)) { if (kk === 'hip') p.hip = add(HIP, q.hip); else p[kk] = q[kk]; }
    if (name === 'knuckle') { const a = lungeFoot(f, 1), b = lungeFoot(f, -1); p.nf = { x: NF + a[0], up: a[1], toe: a[1] ? 75 : 90 }; p.ff = { x: FF + b[0], up: b[1], toe: b[1] ? 110 : 90 }; }
  }
  return p;
}
// where a point may be reached from a shoulder
const reach = (S, q, l = ARM) => { const d = sub(q, S), n = hypot(d[0], d[1]); return n > l ? add(S, d, l / n) : q; };
// the joints of a pose (world)
function solve(p, P, W) {
  const JT = joint(P(p.hip), p.tA, 3), T = (s, t) => W(JT.at(s, t));
  const SN = T(22, 0.5), SF = T(22, 3.5), neck = T(24.5, 3), m = p.mal;
  let fh, nh = p.nh, O;
  if (m.hold === 'none') { O = m.g; fh = null; }
  else { fh = reach(SF, m.g); O = add(fh, dir(m.a), -(m.choke || 0)); if (m.hold === 'both') nh = reach(SN, add(O, dir(m.a), (m.choke || 0) + 9)); }
  const hang = (S, dx) => { const q = add(S, [dx, 23]); return [q[0], min(q[1], -3)]; };
  if (!nh) nh = hang(SN, 3); else nh = reach(SN, nh);
  if (!fh) fh = hang(SF, 5);
  return { JT, T, SN, SF, neck, fh, nh, O, head: add(O, dir(m.a), 29) };
}

// ---------------------------------------------------------------- one key
export function draw(k, f) {
  const st = stage(k, f), { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  const p = pose(f), { name, j } = f, S = solve(p, P, W), { JT, T, SN, SF, neck, fh, nh, O } = S, m = p.mal;
  const dead = p.dead ?? -1;

  // ---- parts
  function leg(L, hipP, g, far) {
    const H = far ? HOSE_F : HOSE, B = far ? BOOT_F : BOOT, ank = [g.x, -4 - (g.up || 0)], kn = ikp(hipP, ank, 17, 16, -1).mid;
    st.limb(L, hipP, kn, 4.6, 3.7, H, { belly: 0.14, bevel: 2.4, base: far ? 0.42 : 0.66, contrast: 0.56 });
    st.limb(L, kn, ank, 3.7, 2.9, H, { belly: 0.24, at: 0.3, bevel: 2, base: far ? 0.4 : 0.64, contrast: 0.56 });
    // the boot: its shaft to the middle of the shin, a turned top, the foot
    const sh = st.limb(L, mix(kn, ank, 0.58), ank, 3.6, 3.2, B, { belly: 0, bevel: 1.8, base: far ? 0.45 : 0.56, contrast: 0.5, cap: 0 });
    const c0 = sh.J.at(0, -3.9), c1 = sh.J.at(0, 3.9); L.line(c0[0], c0[1], c1[0], c1[1], B[far ? 2 : 3]);
    const J = joint(P(ank), g.toe ?? 90, 5);
    sculpt(L, J.pts([[-3.6, -3], [1.5, -3.4], [4, -1.4], [8, 0.4], [9.6, 2.2], [9.6, 4], [-3.6, 4]]), B, { bevel: 1.6, base: far ? 0.45 : 0.56, contrast: 0.56 });
    const s0 = J.at(-3.4, 3.5), s1 = J.at(9.2, 3.5); L.line(s0[0], s0[1], s1[0], s1[1], B[0]);
    if (!far) { const d0 = J.at(5.5, 0.6), d1 = J.at(8.6, 1.9); L.line(d0[0], d0[1], d1[0], d1[1], BONE[2]); }   // dust on the toe
  }
  function fist(L, q, ang, far, open) {
    const F = far ? FLESH_F : FLESH, J = joint(P(q), ang, 5);
    sculpt(L, J.pts(open ? [[-1.5, -3], [3, -3.4], [7.6, -2.4], [8.2, 0], [7, 2.6], [3, 3.2], [-1.5, 3]] : [[-1.5, -3.1], [3.4, -3.6], [5.7, -2.2], [5.9, 2.1], [3.6, 3.6], [-1.5, 3]]), F, { bevel: 1.5, base: far ? 0.5 : 0.62, contrast: 0.5 });
    if (!far) {
      for (const [s, t] of open ? [[5, -0.8], [5.4, 1]] : [[3, -1.2], [3.2, 0.8]]) { const a = J.at(s, t), b = J.at(s + (open ? 2.6 : 2.2), t); L.line(a[0], a[1], b[0], b[1], F[1]); }   // the fingers
      const t0 = J.at(0.2, 1.4), t1 = J.at(3, 2.6); L.line(t0[0], t0[1], t1[0], t1[1], F[1]);                                                    // the thumb's shadow
      for (const t of [-2, 0, 2]) { const q2 = J.at(open ? 7 : 5, t); L.px(R(q2[0] - 0.5), R(q2[1] - 0.5), F[4]); }                               // knuckles
    }
  }
  function arm(L, Sh, Hd, far, open) {
    const Sm = far ? SMOCK_F : SMOCK, F = far ? FLESH_F : FLESH, el = ikp(Sh, Hd, 13, 13.4, 1).mid;
    const fa = st.limb(L, el, Hd, 4.3, 3, F, { belly: 0.34, at: 0.3, bevel: 2.3, base: far ? 0.44 : 0.58, contrast: 0.56 });
    if (!far) { const a = fa.J.at(3, 1.6), b = fa.J.at(fa.n - 3.5, 1.2); L.line(a[0], a[1], b[0], b[1], F[1]); }                        // the cord of the forearm
    for (const s of [fa.n - 2.4, fa.n - 4.4]) { const a = fa.J.at(s, -3.2), b = fa.J.at(s, 3.2); L.line(a[0], a[1], b[0], b[1], RAG[far ? 2 : s > fa.n - 3 ? 4 : 3]); }   // a rag bound round the wrist
    st.limb(L, Sh, add(el, sub(Sh, el), 0.12), 4.6, 4, Sm, { belly: 0.16, bevel: 2.4, base: far ? 0.4 : 0.6, contrast: 0.5 });
    const J2 = joint(P(el), angOf(P(Sh), P(el)), 3); sculpt(L, J2.pts([[-3.4, -4.6], [0.6, -4.8], [1.4, 0], [0.6, 4.8], [-3.4, 4.6]]), Sm, { bevel: 1.4, base: far ? 0.5 : 0.74, contrast: 0.4 });   // the sleeve rolled above the elbow
    fist(L, Hd, angOf(P(el), P(Hd)), far, open);
    return angOf(P(el), P(Hd));
  }
  function mallet(L) {
    const J = joint(P(O), m.a, 3);
    tube(L, [J.at(-1, 0), J.at(22, 0)], 3.6, BONE, 3);
    knuckle(L, J.at(-2.6, -1.5), 1.6, BONE, 4); knuckle(L, J.at(-2.6, 1.6), 1.6, BONE, 3);
    for (const s of [14, 16.4, 18.8]) { const a = J.at(s, -1.9), b = J.at(s + 1, 1.9); L.line(a[0], a[1], b[0], b[1], APRON[2]); }                 // a thong bound under the head
    const hm = sculpt(L, J.pts([[22.5, -8], [24, -9.6], [34.2, -9.6], [35.8, -8], [35.8, 8], [34.2, 9.6], [24, 9.6], [22.5, 8]]), OLD, { bevel: 2.4, base: 0.6, contrast: 0.56 });
    inlay(L, hm, (I) => {
      const q = (pts, col) => I.poly(J.pts(pts), col);
      q([[22.5, -9.6], [25.6, -9.6], [25.6, 9.6], [22.5, 9.6]], OLD[5]);                                                                   // the top of the block, one lit plane
      q([[25.6, -9.6], [26.6, -9.6], [26.6, 9.6], [25.6, 9.6]], OLD[2]);
      q([[27.6, -7.4], [31.4, -7.8], [32.6, -5.6], [32, -1.6], [28.2, -1.2]], MAR[0]); q([[27.6, 7.4], [31.4, 7.8], [32.6, 5.6], [32, 1.6], [28.2, 1.2]], MAR[0]);   // two great sockets
      q([[31.4, -1.3], [33.6, -1.8], [33.6, 1.8], [31.4, 1.3]], MAR[1]);                                                                    // the nose
      q([[34.4, -6.4], [35.8, -6.4], [35.8, 6.4], [34.4, 6.4]], OLD[1]);
      for (const tt of [-4.8, -1.6, 1.6, 4.8]) q([[34.4, tt - 1.1], [35.8, tt - 1.1], [35.8, tt + 1.1], [34.4, tt + 1.1]], OLD[5]);             // four teeth
      if (p.glow) for (const tt of [-4.4, 4.4]) { const z = J.at(30, tt); I.rect(R(z[0] - 1), R(z[1] - 1), 2, 2, SOUL[p.eye >= 2 ? 4 : 3]); if (p.eye >= 3) I.px(R(z[0] - 1), R(z[1] - 1), SOUL[5]); }
    });
    sculpt(L, J.pts([[20.4, -3.2], [23, -3.8], [23, 3.8], [20.4, 3.2]]), IRON, { bevel: 1.1, base: 0.62, contrast: 0.6, spec: true });         // the iron collar
    for (const t of [-9.6, 8.6]) { const a = J.at(28.6, t), b = J.at(31, t); L.line(a[0], a[1], b[0], b[1], IRON[4]); const c2 = J.at(28.6, t + 1), d2 = J.at(31, t + 1); L.line(c2[0], c2[1], d2[0], d2[1], IRON[2]); }   // the strap's ends
  }
  function trowel(L, q, a) {
    const J = joint(P(q), a, 3);
    tube(L, [J.at(-3, 0), J.at(3.4, 0)], 3, WOOD, 3, { flat: true });
    const t0 = J.at(3.4, 0), t1 = J.at(6.5, 1.2); L.line(t0[0], t0[1], t1[0], t1[1], IRON[4]);
    sculpt(L, J.pts([[6, -0.6], [9, -4.2], [15, -2.6], [19.5, 0.8], [15, 2.8], [8, 3.2]]), STEEL, { bevel: 1.5, base: 0.56, contrast: 0.7, spec: true, specAt: 0.74 });
    const m0 = J.at(10, 1.8), m1 = J.at(14, 1.6); L.line(m0[0], m0[1], m1[0], m1[1], BONE[3]);                                                 // mortar on its face
  }
  function chisel(L, q, a, n = 11) {
    const J = joint(P(q), a, 3);
    tube(L, [J.at(0, 0), J.at(n, 0)], 2.4, STEEL, 2, { flat: true });
    const h0 = J.at(-0.8, -2), h1 = J.at(-0.8, 2); L.line(h0[0], h0[1], h1[0], h1[1], STEEL[3]); const h2 = J.at(0.4, -2), h3 = J.at(0.4, 2); L.line(h2[0], h2[1], h3[0], h3[1], STEEL[1]);
    const e = J.at(n, 0); L.px(R(e[0] - 0.5), R(e[1] - 0.5), STEEL[4]);
  }
  const skullAt = (L, q, lit, flip, side) => { const g = side ? made('sks', SKULL_SIDE, SP) : lit ? made('skl', SKULL_LIT, SP) : made('sk', SKULL, SP); st.stamp(L, g, [4, 4], q, flip); };

  // ---- the far leg
  const hipN = T(1, 1), hipF = T(1, 3.5);
  st.part((L) => leg(L, hipF, p.ff, true));

  // ---- the mallet and the far arm (behind him, unless the blow brings them across)
  const malPart = (L) => { if (m.hold !== 'none') { const a = arm(L, SF, fh, true); void a; } mallet(L); if (m.hold !== 'none') fist(L, fh, angOf(P(ikp(SF, fh, 13, 13.4, 1).mid), P(fh)), true); };
  if (!m.front) st.part(malPart);

  // ---- the hod on his back: a wedge of planks on its pole, the skulls heaped in it
  const hodC = T(21.5, -11.5), spill = p.spill || 0;
  st.part((L) => {
    const J = joint(P(hodC), 90 + (p.tA - 159) * -0.4 + [0, 12, 39, 75, 96][spill], 3);
    const pole0 = J.at(-2, 3), pole1 = J.at(-5, 22); tube(L, [pole0, pole1], 2.6, WOOD, 2);
    if (spill < 2) { skullAt(L, add(W(J.at(-5, -8)), p.hod), false, true); skullAt(L, add(W(J.at(3.5, -10.5)), [p.hod[0] * 0.5, p.hod[1]]), false, false, true); if (!p.take) skullAt(L, add(W(J.at(-0.5, -16.5)), [p.hod[0] * 1.5, p.hod[1] * 1.5]), true); }
    const hm = sculpt(L, J.pts([[-11, -6.5], [9.5, -9], [10.5, -7], [5, 3], [-6, 4]]), WOOD, { bevel: 1.8, base: 0.5, contrast: 0.6 });
    engrave(L, [J.at(-9, -2.6), J.at(7.6, -4.6)], WOOD, hm, { dark: 1, light: 4 }); engrave(L, [J.at(-7.4, 0.8), J.at(6, -0.8)], WOOD, hm, { dark: 1, light: 3 });
    for (const [s, t] of [[-8.6, -5], [7, -7], [-5, 2]]) { const q = J.at(s, t); L.px(R(q[0]), R(q[1]), IRON[4]); L.px(R(q[0]), R(q[1]) + 1, IRON[1]); }
  }, { sep: WOOD[0] });
  // the skulls it spills as he goes down: over his head, onto the floor before him, where they roll and lie
  if (spill >= 2) st.part((L) => {
    const at = [[[14, -62], [22, -58], [8, -66]], [[26, -34], [37, -30], [18, -44]], [[30, -5], [50, -5], [25, -15]], [[31, -5], [54, -5], [22, -5]], [[31, -5], [56, -5], [21, -5]]][min(4, spill - 2 + max(0, dead - 6))];
    skullAt(L, at[0], false, true); skullAt(L, at[1], false, false, true); skullAt(L, at[2], dead < 6, dead > 5);
  });

  // ---- the near leg
  st.part((L) => leg(L, hipN, p.nf, false), { sep: HOSE_F[0] });

  // ---- the trunk: a smock pale with dust, the hump of his back, the belly under the apron
  const TR = [[-3, -7], [5, -9.2], [13, -10.6], [19, -10.4], [24, -7.6], [26.4, -2.5], [25.5, 3.4], [21.5, 7.4], [14, 9.6], [5, 9.2], [-2, 7], [-5, 2], [-5, -4]];
  st.part((L) => {
    const tm = sculpt(L, JT.pts(TR), SMOCK, { bevel: 5, base: 0.56, contrast: 0.62, dome: 0.1 });
    // the smock's skirt behind, in two folds
    engrave(L, [JT.at(15, -6), JT.at(8, -5), JT.at(0, -5.6)], SMOCK, tm, { dark: 1, light: 3 }); engrave(L, [JT.at(11, -8.4), JT.at(4, -7.6)], SMOCK, tm, { dark: 1, lip: false });
    // the bib of the apron: black leather to the breast, a strap to the neck, tool-worn at the belly
    const bib = JT.pts([[21, 3.4], [21.6, 7.6], [14, 10], [5, 9.6], [-3, 7.4], [-5.4, 2], [3, 0.6], [12, 1.4]]), bm = new Img(L.w, L.h);
    inlay(L, tm, (I) => { const mk = sculpt(I, bib, APRON, { bevel: 3, base: 0.5, contrast: 0.56 }); bm.d.set(mk.d); const a = JT.at(21, 4), b = JT.at(25.6, 1.4); I.line(a[0], a[1], b[0], b[1], APRON[2]); I.line(a[0] + 1, a[1], b[0] + 1, b[1], APRON[4]); });
    engrave(L, [JT.at(16, 3.6), JT.at(15, 8.6)], APRON, bm, { dark: 1, light: 4 });                                                              // a seam across the breast
    for (const [s, t] of [[11, 7.4], [8, 8.2]]) { const q = JT.at(s, t); if (bm.a(R(q[0]), R(q[1]))) L.rect(R(q[0]), R(q[1]), 2, 2, BONE[2]); }     // mortar wiped on it
    // the belt: a broad strap, a brass buckle, the plumb line's ring
    inlay(L, tm, (I) => { I.poly(JT.pts([[1.4, -9.4], [4.6, -9.8], [4.6, 10], [1.4, 9.6]]), (x, y) => (JT.st(x, y)[0] > 3.4 ? APRON[3] : APRON[1])); const q = JT.at(3, 7.6); I.rect(R(q[0] - 1), R(q[1] - 1), 3, 3, BRASS[3]); I.px(R(q[0]), R(q[1]), BRASS[1]); I.px(R(q[0] - 1), R(q[1] - 1), BRASS[5]); });
  }, { sep: SMOCK_F[0] });
  // the apron's skirt: over the near thigh to the knee, its hem a beat behind him
  const knN = ikp(hipN, [p.nf.x, -4 - (p.nf.up || 0)], 17, 16, -1).mid, hemF = [max(knN[0] + 5, p.hip[0] + 9) + p.hem, min(-12, knN[1] + 5)], hemB = [max(knN[0] - 2.5, p.hip[0] + 3) + p.hem * 0.6, min(-11, knN[1] + 6)];
  if (dead < 7) st.part((L) => {
    drape(L, [JT.at(2, 2.6), JT.at(2, 6.4), JT.at(1.6, 10)], [P(hemB), P(mix(hemB, hemF, 0.5)), P(hemF)], APRON, { folds: 2, depth: 0.42, base: 0.5, lean: 0.1 });
    const a = P(hemB), b = P(hemF); L.line(a[0] + 1, a[1] - 1, b[0] - 1, b[1] - 1, BONE[2]);                                                        // the hem white with dust
  }, { sep: APRON[0] });
  // the trowel at his belt, when his hand has other work
  if (p.tr === 'belt') st.part((L) => trowel(L, W(JT.at(0, 4.4)), p.tA - 150), { sep: APRON[0] });

  // ---- the mantle of the hood over his shoulders, caked along its top
  const hp = add(neck, p.hd), HG = HEADS[p.tilt], G = made('head' + p.tilt, HG.px, HP);
  st.part((L) => {
    const mm = sculpt(L, JT.pts([[17.4, -11.4], [22, -11.6], [26.6, -8], [28, -2], [27, 4.6], [23, 8.4], [19.4, 7], [20, 1], [18.4, -5]]), HOOD, { bevel: 3.4, base: 0.56, contrast: 0.6 });
    for (let x = 0; x < L.w; x++) for (let y = 0; y < L.h; y++) if (mm.a(x, y)) { if (!mm.a(x, y - 1) && hash(x >> 2, 3, 7) < 0.62) { L.px(x, y, BONE[4]); if (hash(x >> 1, 9, 7) < 0.6 && mm.a(x, y + 1)) L.px(x, y + 1, BONE[3]); } break; }
  }, { sep: HOOD[0] });

  // ---- the head
  const hq = P(hp), gx = R(hq[0]) - HG.pivot[0], gy = R(hq[1]) - HG.pivot[1];
  st.part((L) => {
    L.blit(G, gx, gy);
    const ex = gx + HG.eye[0], ey = gy + HG.eye[1];
    if (p.eye <= 0) { L.px(ex, ey, MAR[1]); L.px(ex + 1, ey, p.eye < 0 ? MAR[1] : SOUL[2]); }
    if (p.ch !== 'ear') for (let y = 0; y < G.h; y++) for (let x = 0; x < G.w; x++) { const c = L.get(gx + x, gy + y); if (c === HP.S || c === HP.s || c === HP.W) L.px(gx + x, gy + y, HP.d); }   // the chisel is in his hand
    for (const [dx, dy, c] of [[], [], [[1, -1, 3]], [[1, -1, 4], [2, -2, 3], [2, -3, 2], [0, 0, 5]]][max(0, p.eye)] || []) L.px(ex + dx, ey + dy, SOUL[c]);
  }, { sep: HOOD[0] });

  // ---- the mallet and its arm, when the blow brings them before him
  if (m.front) st.part(malPart, { sep: OLD[0] });

  // ---- the near arm, and what its hand holds
  let tip = [nh[0] + 6, nh[1]], nA = 0;
  st.part((L) => {
    const el = ikp(SN, nh, 13, 13.4, 1).mid, fa = angOf(P(el), P(nh)), u = dir(fa);
    if (p.tr === 'hand') { const a = p.trA ?? 24; trowel(L, add(nh, u, 2), a); tip = add(nh, dir(Math.round(a / 3) * 3), 20); }
    if (p.ch === 'hand') chisel(L, add(nh, dir(p.chA ?? 0), -3), p.chA ?? 0);
    if (p.ch === 'floor' || p.ch === 'sunk') chisel(L, [34, p.ch === 'sunk' ? -10 : -13], 0, p.ch === 'sunk' ? 9 : 12);
    nA = arm(L, SN, nh, false, name === 'dice' && j >= 6 && j <= 9);
    if (p.item === 'skull' || p.item === 'skull+') { const q = add(nh, u, 7); skullAt(L, q, p.item === 'skull+'); }
    if (p.item === 'bones') { const q = add(nh, u, 4), k0 = made('kb0', KB[0], SP), k1 = made('kb1', KB[1], SP); L.rect(R(P(q)[0]) - 5, R(P(q)[1]) - 6, 11, 11, PAL.INK); st.stamp(L, k1, [3, 3], add(q, [-2, -3])); st.stamp(L, k0, [3, 3], add(q, [2, 1])); }
  }, { sep: SMOCK_F[0] });

  // ---- what each move throws up, and where its blow lies
  const head = S.head, prevHead = (dj) => { const q = pose({ ...f, j: j - dj }); return solve(q, P, W).head; };
  const sweep = (a, b, c, n = 8) => { const out = []; for (let i = 0; i <= n; i++) { const u = i / n, aa = sub(a, c), bb = sub(b, c), r = lerp(hypot(aa[0], aa[1]), hypot(bb[0], bb[1]), u); let a0 = Math.atan2(aa[0], aa[1]), a1 = Math.atan2(bb[0], bb[1]); if (a1 - a0 > PI) a1 -= 2 * PI; if (a0 - a1 > PI) a1 += 2 * PI; const an = lerp(a0, a1, u); out.push([c[0] + sin(an) * r, c[1] + cos(an) * r]); } return out; };
  if (name === 'mallet') {
    if (j === 6) { const path = sweep(prevHead(1), head, SF); st.under((L) => smear(L, path.map(P), 15, SMEAR, { side: 1 })); st.hit(path[4], path[8], 10); }
    if (j === 7) { const path = sweep(prevHead(1), head, SF); st.under((L) => smear(L, path.map(P), 13, SMEAR, { side: 1 })); }
    if (j === 7 || j === 8) {
      st.hit(add(head, [-9, 1]), add(head, [8, 1]), 10); st.hit([head[0] - 18, -6], [head[0] + 22, -6], 6);
      st.part((L) => { const q = P([head[0], -1]); puff(L, add(q, [-17, 0]), 9, j, 7); puff(L, add(q, [19, 0]), 10, j + 4, 7); chips(L, add(q, [0, -4]), j === 7 ? 9 : 6, j === 7 ? 17 : 24, j * 3); if (j === 7) for (let i = 0; i < 7; i++) { const a = PI * (1.08 + (i / 6) * 0.84), r0 = 12, r1 = i & 1 ? 26 : 18; L.line(q[0] + cos(a) * r0, q[1] + sin(a) * r0 * 0.5, q[0] + cos(a) * r1, q[1] + sin(a) * r1 * 0.5, BONE[i & 1 ? 5 : 4]); } });
    }
    if (j === 9 || j === 10) st.part((L) => puff(L, P([head[0] + (j === 9 ? 16 : 20), -1]), 7, j, 4));
    if (f.live) cutTo(st, f, { top: -62, near: 38, far: 78 });
    tip = j >= 6 ? [head[0], min(-4, head[1])] : head;
  } else if (name === 'knuckle') {
    const u = dir(nA), pt = add(nh, u, 22);
    if (j === 6) st.under((L) => smear(L, [add(pt, [-40, 1]), add(pt, [-26, 0]), add(pt, [-12, 0]), add(pt, [2, 0])].map(P), 9, SMEAR_W, { side: -1 }));
    if (j === 7) st.under((L) => smear(L, [add(pt, [-16, 0]), add(pt, [-8, 0]), add(pt, [2, 0])].map(P), 5, SMEAR_W, { side: -1 }));
    st.hit(add(nh, u, -8), add(nh, u, 19), 7); tip = pt;
    if (j === 5 || j === 9) st.part((L) => puff(L, P([j === 5 ? p.ff.x - 4 : p.nf.x + 10, -1]), 5, j, 4));
  } else if (name === 'build') {
    tip = [33, -6];
    if (p.set) st.part((L) => {
      const q = P([33, -1]);
      if (p.set === 1) { skullAt(L, [33, -5], true); for (let i = 0; i < 7; i++) { const a = PI * (1.1 + (i / 6) * 0.8), r0 = 9, r1 = i & 1 ? 20 : 14; L.line(q[0] + cos(a) * r0, q[1] + sin(a) * r0 * 0.7, q[0] + cos(a) * r1, q[1] + sin(a) * r1 * 0.7, SOUL[i & 1 ? 4 : 3]); } }
      if (p.set === 2) { L.rect(q[0] - 9, q[1] - 1, 18, 2, SOUL[3]); L.rect(q[0] - 5, q[1] - 2, 10, 1, SOUL[4]); for (const dx of [-12, -4, 5, 11]) L.rect(q[0] + dx, q[1] - 7 - (abs(dx) % 5), 2, 4, SOUL[dx & 1 ? 2 : 3]); puff(L, add(q, [-12, 0]), 6, 3, 4); puff(L, add(q, [12, 0]), 6, 8, 4); }
      if (p.set === 3) { L.rect(q[0] - 6, q[1] - 1, 12, 1, SOUL[2]); for (const dx of [-9, 2, 9]) L.rect(q[0] + dx, q[1] - 12 - (abs(dx) % 4), 2, 3, SOUL[2]); puff(L, add(q, [-13, 0]), 5, 5, 3); puff(L, add(q, [13, 0]), 5, 9, 3); }
    });
    if (j >= 6 && j <= 8) st.hit([20, -42], [23, -42], 5);   // (his brow and shoulder, where the first one's push was: the skull he sets in the floor only shines)
  } else if (name === 'chisel') {
    tip = [36, -4];
    if (j === 6) { const path = sweep(prevHead(1), head, fh); st.under((L) => smear(L, path.map(P), 12, SMEAR, { side: 1 })); st.hit(path[4], path[8], 9); }
    if (j >= 7 && j <= 9) st.part((L) => {
      const q = P([34, -14]);
      if (j === 7) spark(L, q, 11, [FIRE[2], FIRE[3], FIRE[4], FIRE[5]]); else if (j === 8) { for (const [dx, dy] of [[-9, -6], [8, -8], [11, 0], [-11, 2]]) L.rect(q[0] + dx, q[1] + dy, 2, 2, FIRE[3]); }
      // the floor splits away from him: a crack, lips of thrown bone, the first teeth of the line
      const n = j === 7 ? 26 : 40; let x = 37, y = -2;
      for (let i = 0; i < n; i += 3) { const yy = -2 - ((hash(i, 5, 2) * 3) | 0); L.line(ox + x, oy + y, ox + x + 3, oy + yy, MAR[0]); L.px(ox + x + 1, oy + min(y, yy) - 1, BONE[4]); x += 3; y = yy; }
      for (const [dx, h] of j === 7 ? [[42, 6], [50, 4]] : [[43, 9], [52, 7], [62, 5], [72, 3]]) { L.poly([[ox + dx - 2, oy], [ox + dx + 1, oy - h], [ox + dx + 3, oy]], BONE[3]); L.line(ox + dx + 1, oy - h, ox + dx - 1, oy - 1, BONE[5]); }
      puff(L, P([40, -1]), 7, j, 5); chips(L, P([40, -6]), j === 7 ? 7 : 4, j === 7 ? 12 : 18, j);
    });
    if (j === 7 || j === 8) { st.hit(add(head, [-8, 2]), add(head, [8, 2]), 9); st.hit([30, -7], [j === 7 ? 54 : 70, -7], 7); }
  } else if (name === 'dice') {
    tip = add(nh, [5, 0]);
    if (j === 6) { const a = solve(pose({ ...f, j: 5 }), P, W).nh; st.under((L) => smear(L, sweep(a, add(nh, [4, 2]), SN).map(P), 8, SMEAR, { side: 1 })); st.part((L) => { [[11, 2], [19, -5], [27, 3]].forEach(([dx, dy], i) => st.stamp(L, i & 1 ? made('kb1', KB[1], SP) : made('kb0', KB[0], SP), [3, 3], add(nh, [dx, dy]))); }); }
    if (j >= 6 && j <= 8) st.hit(add(nh, [-4, 0]), add(nh, [10, 1]), 6);
    if (j === 3 || j === 4) st.part((L) => { const q = P(add(nh, [j === 3 ? -6 : 5, -8])); L.rect(R(q[0]), R(q[1]), 2, 2, BONE[5]); L.rect(R(q[0]) + (j === 3 ? -3 : 3), R(q[1]) + 4, 2, 1, BONE[3]); });   // they rattle
  } else if (name === 'wall') {
    tip = [42, -20];
    if (p.flick) st.under((L) => { const a = solve(pose({ ...f, j: j - 1 }), P, W).nh; smear(L, sweep(add(a, [12, 6]), add(nh, [13, -12]), SN, 6).map(P), 6, [BONE[1], BONE[2], BONE[3], BONE[4]], { side: 1 }); });
  } else if (name === 'dodge' && (j === 2 || j === 5)) st.part((L) => puff(L, P([p.nf.x + 2, -1]), 6, j, 5));
  else if (name === 'death') {
    if (j === 5 || j === 6) st.part((L) => { puff(L, P([14, -1]), 10, j, 7); puff(L, P([-12, -1]), 7, j + 3, 5); });
    if (j === 4 || j === 5) st.part((L) => puff(L, P([head[0], -1]), 6, j + 9, 4));
  }
  st.aim(tip);

  // ---- the body's box: the trunk and the hooded head, down to the floor
  const tw = TR.map(([s, t]) => T(s, t)); let x0 = min(...tw.map((q) => q[0])), x1 = max(...tw.map((q) => q[0])), y0 = min(min(...tw.map((q) => q[1])), W([0, gy + 2])[1]);
  x1 = max(x1, W([gx + 12, 0])[0]); x0 = max(x0, -24);
  const body = dead >= 6 ? [R(x0), -22, R(x1 - x0), 22] : [R(x0) + 1, R(y0), R(x1 - x0) - 1, -R(y0)];
  const keep = (c) => c === SOUL[3] || c === SOUL[4] || c === SOUL[5] || c === FIRE[3] || c === FIRE[4] || c === FIRE[5];
  const anch = { hood: W([gx + HG.tail[0], gy + HG.tail[1]]), str: T(3, -9.6), tail: [hemF[0] - 2, hemF[1] - 1], plumb: T(2, 6.4) };
  return st.done({ body, keep, anch, crumbleK: dead >= 7 ? [0.3, 0.7, 1][dead - 7] : 0, cell: 7, spread: 16, seed: 909 });
}

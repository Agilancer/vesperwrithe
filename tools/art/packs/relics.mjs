// The castle's relics as he finds them (relic_<flag>: on the plinth of a relic room, in the notice that says what he has
// found, and on the Relics page of the book), and the two machines of the City State of Phobos that were never things to
// carry: the Barbican's winch (mech_winch_0..3: its lever from up to hauled down; a ratchet drum, a chain from it up
// into the dark) and the Drowned Wharf's sluice headstock (mech_sluice_0..12: an iron handwheel on a gearbox, a red
// spoke to show how far it has turned, in steps of 15 degrees through half a turn; mech_stem, the threaded stem that
// rises out of it to the gate, and mech_collar, its red stop collar). One atlas, `relics`, loaded with the game. Lit from
// the upper front, master ramps only, a plum line outside.
//
// Preview: node tools/art/packs/relics.mjs [out.png] [scale]
import { Img, Atlas, sheet, clamp } from '../px.mjs';
import { ENV as E, HERO as H, ARMS as AR, INK } from '../palette.mjs';

const T = (R, i) => R[clamp(Math.round(i), 0, R.length - 1)];
const LX = -0.55, LY = -0.8;   // the one light, upper left front
// a round thing: lit where it faces the light, a dark crescent away from it, the brightest step only as a glint
function ball(img, cx, cy, rx, ry, R, b, o = {}) {
  img.ellipse(cx, cy, rx, ry, (x, y, u, v) => { const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * LX + v * LY + nz * 0.45; return T(R, b + (l > 0.95 && o.glint !== false ? 2 : l > 0.45 ? 1 : l < -0.25 ? -1 : 0) + (l < -0.7 ? -1 : 0)); });
}
// a flat shape lit from the upper left of its own bounds: a lit rim toward the light, a dark one away from it
function slab(img, pts, R, b) {
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rx = (x1 - x0) / 2 || 1, ry = (y1 - y0) / 2 || 1;
  img.poly(pts, (x, y) => { const v = ((x + 0.5 - cx) / rx) * LX + ((y + 0.5 - cy) / ry) * LY; return T(R, b + (v > 0.5 ? 1 : v < -0.55 ? -1 : 0)); });
}
// a straight bar w wide from (x0, y0) to (x1, y1): its lit side, its body, its shadow side
function beam(img, x0, y0, x1, y1, w, R, b) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, h = w / 2, s = Math.sign(nx * LX + ny * LY) || 1;
  img.poly([[x0 + nx * h, y0 + ny * h], [x1 + nx * h, y1 + ny * h], [x1 - nx * h, y1 - ny * h], [x0 - nx * h, y0 - ny * h]], (x, y) => { const d = (((x + 0.5 - x0) * nx + (y + 0.5 - y0) * ny) / h) * s; return T(R, b + (d > 0.4 ? 1 : d < -0.4 ? -1 : 0)); });
}
// a ring from r0 to r1: its upper left lit, its lower right in shadow
function hoop(img, cx, cy, r0, r1, R, b, ry = 1) {
  for (let y = Math.floor(cy - r1 * ry) - 1; y <= cy + r1 * ry + 1; y++) for (let x = Math.floor(cx - r1) - 1; x <= cx + r1 + 1; x++) {
    const u = x + 0.5 - cx, v = (y + 0.5 - cy) / ry, d = Math.hypot(u, v); if (d < r0 || d > r1) continue;
    const l = (u / d) * LX + (v / d) * LY, inner = d < (r0 + r1) / 2; img.px(x, y, T(R, b + (inner ? -l : l) * 1.3));
  }
}
const dot = (img, x, y, c) => img.px(x, y, c);
const icon = (paint, w = 18, h = 22) => { const img = new Img(w, h); paint(img); img.outline(INK); return img; };

const BONE = [E.marble[1], E.marble[3], E.marble[5], E.marble[6], E.marble[7]];
const ICONS = {
  // The Low Road: a bronze serpent that bites its own tail, the way the low road comes round under the castle
  slide: (im) => {
    hoop(im, 9, 11.5, 4.2, 7.6, E.bronze, 4);
    for (let k = 0; k < 7; k++) { const a = (k / 8) * Math.PI * 2 + 1.2, x = 9 + Math.cos(a) * 5.9, y = 11.5 + Math.sin(a) * 5.9; beam(im, x - 0.8, y - 0.8, x + 0.8, y + 0.8, 1.4, E.verdigris, 2); }   // its scales, in pairs
    ball(im, 13.6, 5.6, 2.9, 2.5, E.bronze, 4); slab(im, [[11.5, 4], [16.8, 5.2], [16.2, 7.4], [12, 7.2]], E.bronze, 4);   // the head, its jaws on the tail
    dot(im, 14, 5, E.carpet[4]); dot(im, 16, 7, E.marble[6]);
  },
  // the Black Iron Sigil: a medallion of black iron, the bell of Velscour raised on its face, on a ring
  sigil: (im) => {
    hoop(im, 9, 3, 1.2, 2.6, E.iron, 4); ball(im, 9, 12, 7.2, 7.2, E.iron, 2, { glint: false }); hoop(im, 9, 12, 5.4, 7.4, E.iron, 3);
    const bell = [[9, 7], [11, 9], [11.5, 13], [13, 15.5], [5, 15.5], [6.5, 13], [7, 9]]; slab(im, bell, E.iron, 4); dot(im, 9, 16, E.iron[4]); dot(im, 8, 9, E.iron[5]);
    for (const [x, y] of [[4, 8], [5, 7], [6, 6], [7, 5]]) dot(im, x, y, E.iron[5]);   // the rim catches the light
  },
  // the Reading Glass: a brass-rimmed lens on an ash handle; the glass throws back the light
  glass: (im) => {
    beam(im, 12, 12, 16.5, 20, 3, AR.ash, 2); beam(im, 11, 11, 13.2, 14, 3.4, E.bronze, 4);
    ball(im, 8, 8, 5, 5, E.glass, 3); hoop(im, 8, 8, 4.4, 6.2, E.bronze, 4); dot(im, 6, 6, E.glass[5]); dot(im, 7, 6, E.glass[5]); dot(im, 6, 7, E.glass[5]);
  },
  // Mist Form: a phial with a white mist turning in it, a wisp of it out past the cork
  mist: (im) => {
    ball(im, 9, 15, 5.5, 5.5, E.glass, 2, { glint: false }); slab(im, [[7.5, 7], [10.5, 7], [10.5, 10.5], [7.5, 10.5]], E.glass, 3); slab(im, [[7, 4.5], [11, 4.5], [11, 7], [7, 7]], E.wood, 4);
    im.ellipse(9, 15.5, 3.6, 3, (x, y, u, v) => T(E.moon, 1 + (u * LX + v * LY > 0.2 ? 1 : 0) + (Math.abs(u + v * 0.6) < 0.25 ? 1 : 0)));
    for (const [x, y] of [[12, 2], [13, 2], [13, 1], [14, 0], [11, 3]]) dot(im, x, y, E.mist[2]); dot(im, 5, 13, E.glass[5]); dot(im, 5, 14, E.glass[5]);
  },
  // Tidebreath: a sea-blue pearl in an open shell
  tide: (im) => {
    const shell = (top) => { const p = []; for (let i = 0; i <= 12; i++) { const a = Math.PI * (i / 12); p.push([9 - Math.cos(a) * 7.5, (top ? 11 : 13) + (top ? -1 : 1) * Math.sin(a) * (top ? 7 : 5)]); } return p; };
    slab(im, shell(true), BONE, 2); for (const x of [5, 8, 11, 14]) im.line(9, 10.5, x, 5, BONE[1]);
    slab(im, shell(false), BONE, 1); for (const x of [5, 9, 13]) im.line(9, 13.5, x, 17, BONE[0]);
    ball(im, 9, 11.5, 3, 3, E.glass, 3); dot(im, 8, 10, E.glass[5]);
  },
  // Grave Dive: a black-iron plummet, pointed for the floor, with a bone collar
  dive: (im) => {
    slab(im, [[3.5, 8], [14.5, 8], [9, 21]], E.iron, 2); beam(im, 9, 8.5, 9, 20, 1.2, E.iron, 4);
    slab(im, [[4, 5.5], [14, 5.5], [14, 8], [4, 8]], BONE, 3); hoop(im, 9, 3, 1.2, 2.7, E.iron, 3);
    dot(im, 6, 6, BONE[1]); dot(im, 9, 6, BONE[1]); dot(im, 12, 6, BONE[1]);
  },
  // Wall Kick: an iron-shod boot, toe up and heel spurred, as it pushes off a wall
  kick: (im) => {
    slab(im, [[3, 2], [9, 2], [9.5, 11], [14.5, 13.5], [16, 17], [15, 19], [4, 19], [3.5, 12]], E.wood, 3);
    slab(im, [[10.5, 11.6], [14.5, 13.5], [16, 17], [15, 19], [11, 19]], E.iron, 3); beam(im, 3, 19.5, 15.5, 19.5, 1.6, E.iron, 2);
    beam(im, 2.5, 4, 9.5, 4, 2, E.wood, 2); for (const y of [7, 10]) beam(im, 3.5, y, 9.2, y, 1, E.iron, 3); hoop(im, 1.5, 15, 0.6, 1.8, E.iron, 4); dot(im, 0, 15, E.iron[5]);
  },
  // the Briar Grapple: a three-pronged iron hook, a briar wound up its shank
  grapple: (im) => {
    beam(im, 9, 3, 9, 15, 2.8, E.iron, 4); hoop(im, 9, 2.4, 1, 2.6, E.iron, 4);
    for (const s of [-1, 1]) { const p = []; for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI * 0.8; p.push([9 + s * Math.sin(a) * 6.2, 16 + Math.sin(a) * 3 - (i > 5 ? (i - 5) * 2 : 0)]); } for (let i = 0; i < p.length - 1; i++) beam(im, p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], 2.6, E.iron, 4); }
    beam(im, 9, 15, 9, 20, 2.6, E.iron, 4);
    for (let y = 4; y < 15; y++) { const x = 9 + Math.round(Math.sin(y * 1.1) * 2.2); dot(im, x, y, E.grass[y % 3 === 0 ? 5 : 4]); if (y % 3 === 1) dot(im, x + (x > 9 ? 1 : -1), y, E.bark[4]); }
  },
  // Wolf's Stride: a wolf's fang on a leather cord
  wolf: (im) => {
    for (let i = 0; i <= 16; i++) { const a = Math.PI * (0.15 + 0.7 * (i / 16)); dot(im, Math.round(9 + Math.cos(a) * 6.5), Math.round(8 - Math.sin(a) * 6), H.leather[i % 4 === 0 ? 4 : 3]); }
    beam(im, 5, 7.5, 13, 7.5, 1.4, H.leather, 3); slab(im, [[7, 8], [12, 8], [11.5, 12], [10, 17], [8.5, 20], [8.2, 14]], BONE, 3); dot(im, 9, 9, BONE[4]);
  },
  // Shade Step: a half mask of black lacquer, its eyes cold light
  shade: (im) => {
    slab(im, [[2.5, 6], [15.5, 6], [15, 11], [12.5, 15.5], [9, 14], [5.5, 15.5], [3, 11]], AR.ebony, 3);
    beam(im, 3, 6, 15, 6, 1.2, E.glassV, 3);
    for (const x of [5, 10]) { slab(im, [[x, 9], [x + 3.2, 8.5], [x + 3.2, 10.5], [x, 10.6]], E.ice, 5); }
    dot(im, 9, 12, AR.ebony[1]);
  },
  // the Ember Ward: a gold-rimmed amulet with a live coal for a stone
  ward: (im) => {
    hoop(im, 9, 3, 1.2, 2.6, E.gold, 3); ball(im, 9, 12, 7, 7, E.gold, 3); hoop(im, 9, 12, 4.4, 7, E.gold, 3);
    ball(im, 9, 12, 4, 4, ['#7a1608', '#c83a0c', '#f47a18', '#ffc23c', '#fff3a8'], 2); dot(im, 8, 10, E.flame[5]);
  },
  // Spire Leap: a silver anklet, one small wing rising from its side
  leap: (im) => {
    for (let k = 0; k < 4; k++) beam(im, 6 + k * 0.6, 14 - k * 0.3, 7.5 + k * 2.6, 3.5 + k * 1.6, 2.2, E.moon, k === 0 ? 3 : 2);   // the feathers, the longest first
    slab(im, [[5, 15], [8.5, 9], [15, 11], [16.5, 12.5], [8, 15.5]], E.moon, 1);
    hoop(im, 9, 16, 3.4, 5.6, AR.silver, 3, 0.55); dot(im, 9, 19, E.glass[4]); dot(im, 5, 15, AR.silver[4]);
  },
  // Bat Wing: a bat's wing, three long fingers and the skin between them
  wing: (im) => {
    const wr = [3, 4], tips = [[16, 3], [16.5, 10], [12, 17]];
    slab(im, [wr, ...tips, [7, 16], [5, 11]], E.glassV, 1);
    for (const [x, y] of tips) beam(im, wr[0], wr[1], x, y, 1.2, BONE, 2);
    for (const [x, y] of [[14, 6], [14, 13], [9.5, 15]]) dot(im, x, y, E.glassV[0]);
    beam(im, 1, 2, 4, 5, 2, BONE, 2);
  },
  // the Gaoler's Key: a great iron key
  gaolkey: (im) => {
    hoop(im, 5.5, 5.5, 1.8, 4.8, E.iron, 4); beam(im, 8.5, 8.5, 15.5, 15.5, 2.8, E.iron, 4);
    beam(im, 15.5, 15.5, 12.2, 18.8, 2.4, E.iron, 4); beam(im, 13, 13, 10.2, 15.8, 2.2, E.iron, 4); dot(im, 3, 3, E.iron[5]); dot(im, 4, 2, E.iron[5]);
  },
  // the Soul Lantern: a black-iron lantern, a pale soul for its flame
  lantern: (im) => {
    hoop(im, 9, 2.5, 1.4, 2.8, E.iron, 3); slab(im, [[5, 5], [13, 5], [12, 7], [6, 7]], E.iron, 3);
    slab(im, [[5.5, 7], [12.5, 7], [12.5, 17], [5.5, 17]], E.glass, 1);
    ball(im, 9, 12.5, 2.4, 3.6, E.ice, 5); dot(im, 9, 10, E.moon[3]);
    for (const x of [5, 12]) beam(im, x + 0.5, 7, x + 0.5, 17, 1.2, E.iron, 3); beam(im, 9, 7, 9, 17, 1, E.iron, 2);
    slab(im, [[4.5, 17], [13.5, 17], [13.5, 19.5], [4.5, 19.5]], E.iron, 3);
  },
};

// ---------------------------------------------------------------- the winch: an oak trestle with a ratchet drum at its
// head and a long lever off the drum toward him. He takes the grip in both hands (his heavy swing held at its gather:
// hands 14 px ahead and 48 px up) and hauls it down to his lunge (25 px ahead, 28 px up); a pump at a time the drum
// takes in the chain. The frame's origin is the drum's axle across, the floor down; the axle stands 60 px up and
// 59.5 px past him, so the grip, 47 px out, is in his hands at both ends of its throw.
const WINCH_A = [15, 24, 33, 43], WW = 88, WH = 76, WPX = 62, WPY = WH - 60, WR = 47;
function winch(deg) {
  const img = new Img(WW, WH), px = WPX, py = WPY, a = (deg * Math.PI) / 180, F = WH - 1;
  // the sill and the trestle's two legs, a brace across them
  slab(img, [[px - 22, F - 6], [px + 22, F - 6], [px + 23, F], [px - 23, F]], E.wood, 3); beam(img, px - 21, F - 5, px + 21, F - 5, 1, E.wood, 5);
  beam(img, px - 18, F - 6, px - 4, py + 6, 5, E.wood, 3); beam(img, px + 18, F - 6, px + 4, py + 6, 5, E.wood, 3);
  beam(img, px - 12, F - 24, px + 12, F - 24, 3.4, E.wood, 3); for (const x of [px - 11, px + 11]) dot(img, x, F - 24, E.iron[5]);
  // the drum and its ratchet: an iron wheel of teeth, the chain wound round the drum inside it, a pawl dropped on the teeth
  for (let k = 0; k < 16; k++) { const t = (k / 16) * Math.PI * 2; beam(img, px + Math.cos(t) * 10, py + Math.sin(t) * 10, px + Math.cos(t) * 13, py + Math.sin(t) * 13, 2.4, E.iron, 3); }
  ball(img, px, py, 11, 11, E.iron, 2, { glint: false }); hoop(img, px, py, 9, 11, E.iron, 3);
  ball(img, px, py, 7.5, 7.5, E.iron, 1, { glint: false }); for (let y = py - 6; y <= py + 6; y += 3) beam(img, px - 6.5, y, px + 6.5, y, 1.2, E.iron, 4);   // the wraps of chain
  beam(img, px + 14, py - 13, px + 9, py - 9, 2.6, E.iron, 4); ball(img, px + 14, py - 13, 1.6, 1.6, E.iron, 4);
  // the lever: iron from the axle, the grip oak with an iron ferrule, a knob at its end
  const at = (r) => [px - Math.cos(a) * r, py + Math.sin(a) * r], [gx, gy] = at(31), [fx, fy] = at(33), [ex, ey] = at(WR + 2);
  beam(img, px, py, gx, gy, 5.4, E.iron, 3); beam(img, fx, fy, ex, ey, 5, E.wood, 4); beam(img, gx, gy, fx, fy, 6.4, E.iron, 4); ball(img, ex, ey, 3, 3, E.wood, 4);
  ball(img, px, py, 4.4, 4.4, E.iron, 3); hoop(img, px, py, 2.6, 4.4, E.iron, 4); dot(img, px - 1, py - 1, E.iron[5]);
  img.outline(INK); return img;
}
// ---------------------------------------------------------------- the sluice headstock: an iron pillar (the gearbox) on a
// stone footing, an iron handwheel on its face, and out of its top the threaded stem that runs up to the gate. He takes
// the rim in both hands at the gather of his heavy swing and hauls it down to his lunge, a sixth of a turn; three such
// pulls lift the gate. One spoke is painted red, so how far it has turned shows. The hub stands 48 px up and 36 px past
// him (his hands meet the rim, 22 px out, at both ends of the pull); the frame's origin is the hub across, the floor down.
const SL_N = 13, SW = 56, SH = 84, SCX = 28, SCY = SH - 48, SR = 22;
function sluice(k) {
  const img = new Img(SW, SH), cx = SCX, cy = SCY, F = SH - 1, a0 = (-k * 15 * Math.PI) / 180, top = cy - 30;
  slab(img, [[cx - 14, F - 7], [cx + 14, F - 7], [cx + 15, F], [cx - 15, F]], E.stone, 4); beam(img, cx - 13, F - 6, cx + 13, F - 6, 1, E.stone, 6);   // the footing
  slab(img, [[cx - 9, top], [cx + 9, top], [cx + 10, F - 7], [cx - 10, F - 7]], E.iron, 2);   // the pillar
  beam(img, cx - 10, top + 1, cx + 10, top + 1, 2.4, E.iron, 4); beam(img, cx - 10.5, F - 9, cx + 10.5, F - 9, 2.4, E.iron, 3);   // its cap and its base flange
  slab(img, [[cx - 4, top - 5], [cx + 4, top - 5], [cx + 4, top], [cx - 4, top]], E.iron, 3); beam(img, cx - 4, top - 5, cx + 4, top - 5, 1, E.iron, 5);   // the gland the stem rises through
  for (const y of [top + 5, F - 13]) for (const x of [cx - 6, cx + 6]) dot(img, x, y, E.iron[5]);
  // the wheel: a heavy iron rim on six spokes, one painted red
  for (let j = 0; j < 6; j++) { const t = a0 + (j * Math.PI) / 3; beam(img, cx + Math.cos(t) * 4, cy + Math.sin(t) * 4, cx + Math.cos(t) * (SR - 2), cy + Math.sin(t) * (SR - 2), 2.8, j ? E.iron : E.carpet, j ? 3 : 4); }
  hoop(img, cx, cy, SR - 3.4, SR + 0.6, E.iron, 3); hoop(img, cx, cy, SR - 1.8, SR - 0.6, E.iron, 4, 0.5);
  ball(img, cx, cy, 5.4, 5.4, E.iron, 3); hoop(img, cx, cy, 3.2, 5.4, E.iron, 4); ball(img, cx, cy, 1.6, 1.6, E.iron, 5);
  img.outline(INK); return img;
}
// the stem (a tile laid end to end up to the ceiling; its thread is what shows it rising) and its red stop collar
function stem() { const img = new Img(6, 8); beam(img, 3, 0, 3, 8, 4.6, E.iron, 3); for (let y = 0; y < 8; y += 4) { img.px(1, y, E.iron[5]); img.px(2, y + 1, E.iron[4]); img.px(3, y + 2, E.iron[3]); img.px(4, y + 3, E.iron[2]); } return img; }
function collar() { const img = new Img(12, 6); slab(img, [[0.5, 0.5], [11.5, 0.5], [11.5, 5.5], [0.5, 5.5]], E.carpet, 3); beam(img, 1, 1, 11, 1, 1, E.carpet, 5); img.outline(INK); return img; }

export function bakeRelics() {
  const a = new Atlas(1024), frames = [];
  const add = (n, img, ox, oy) => { a.add(n, img, { ox: ox ?? img.w >> 1, oy: oy ?? img.h }); frames.push({ img, ox: ox ?? img.w >> 1, oy: oy ?? img.h }); };
  for (const [k, paint] of Object.entries(ICONS)) add('relic_' + k, icon(paint));
  WINCH_A.forEach((d, i) => add('mech_winch_' + i, winch(d), WPX, WH));
  for (let k = 0; k < SL_N; k++) add('mech_sluice_' + k, sluice(k), SCX, SH);
  add('mech_stem', stem(), 3, 8); add('mech_collar', collar(), 6, 6);
  return { atlas: a, frames, meta: { winch: WINCH_A.length, sluice: SL_N } };
}
export function bakePack() { const r = bakeRelics(); return [{ name: 'relics', atlas: r.atlas, meta: r.meta, lazy: false }]; }

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const r = bakeRelics(), out = process.argv[2] || '/tmp/relics.png', sc = +process.argv[3] || 4;
  sheet(r.frames, { cols: 8, cell: [72, 80] }).save(out, sc); console.log('wrote', out);
}

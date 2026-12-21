// The Oathbound (atlas foe_oathbound): six more sworn armours of the Iron Garrison, the big knights' own kind, each in its
// own metal, cloth and light, painted on the plate rig one file each (_<kind>.mjs, with what they share in _oathkit.mjs);
// the garrison's pack is full, so they and the missiles below get an atlas of their own.
import { ENV, FG, R, bakeFamily, angles, frames, keepTones } from './_garrison.mjs';
import { Atlas } from '../px.mjs';
import { BOSSES_3, PHOBOS, HERO } from '../palette.mjs';
import { perp, add } from './_plate.mjs';
import { rimeglaive } from './_rimeglaive.mjs';
import { pyrebrand } from './_pyrebrand.mjs';
import { cestusknight } from './_cestusknight.mjs';
import { censerknight } from './_censerknight.mjs';
import { barrowknight } from './_barrowknight.mjs';
import { greatbow } from './_greatbow.mjs';

const KINDS = { rimeglaive, pyrebrand, cestusknight, censerknight, barrowknight, greatbow };
const FL = ENV.flame, MO = BOSSES_3.molten, FR = FG.frost, ST = ENV.stone;

// the Pyrebrand's fire running along the flags: a wall of three tongues that rises, licks and sinks
const pyre = frames(4, (L, c, i) => {
  for (const [dx, h0] of [[-6, 11], [0, 17], [6, 12]]) {
    const h = h0 + [0, 3, -2, 1][(i + (dx + 6) / 6) % 4], lean = [-1, 1, 0, -1][i];
    L.poly([[c[0] + dx - 4, c[1]], [c[0] + dx + 4, c[1]], [c[0] + dx + lean, c[1] - h]], FL[1]);
    L.poly([[c[0] + dx - 2, c[1]], [c[0] + dx + 3, c[1]], [c[0] + dx + lean, c[1] - h * 0.7]], FL[2]);
    L.poly([[c[0] + dx - 1, c[1]], [c[0] + dx + 2, c[1]], [c[0] + dx + lean, c[1] - h * 0.4]], FL[3]);
  }
  for (let x = -9; x <= 9; x++) L.px(c[0] + x, c[1] - 1, MO[x % 3 ? 2 : 3]);
}, 36, { oy: 30 });
// the Rimeglaive's frost: spikes of ice thrust up out of the flags and breaking off
const frost = frames(6, (L, c, i) => {
  const H = [4, 9, 13, 11, 7, 3][i];
  for (const [dx, k] of [[-5, 0.6], [0, 1], [5, 0.75]]) {
    const h = Math.max(2, Math.round(H * k));
    L.poly([[c[0] + dx - 2.5, c[1]], [c[0] + dx + 2.5, c[1]], [c[0] + dx - 0.5, c[1] - h]], FR[2]);
    L.line(c[0] + dx + 1, c[1] - 1, c[0] + dx, c[1] - h + 1, FR[4]);
    if (h > 5) L.px(c[0] + dx - 1, c[1] - h + 1, FR[5]);
  }
  if (i > 3) for (const dx of [-8, 7]) L.rect(c[0] + dx, c[1] - 6 - i, 2, 2, FR[4]);
}, 32, { oy: 28 });
// the Cestus Knight's blow through the floor: a ridge of broken flags thrown up and falling back
const quake = frames(6, (L, c, i) => {
  const h = [3, 7, 10, 8, 5, 2][i];
  for (let x = -7; x <= 7; x++) { const y = Math.round(h * (1 - (x / 8) ** 2)); for (let j = 0; j < y; j++) L.px(c[0] + x, c[1] - j, j > y - 2 ? ST[6] : j > y - 4 ? ST[5] : ST[3]); }
  for (let j = 0; j < 3; j++) { const q = [c[0] + [-5, 2, 6][j], c[1] - h - 2 - ((i * 3 + j * 5) % 5)]; if (i > 0 && i < 5) L.rect(q[0], q[1], 2, 2, ST[6]); }
}, 32, { oy: 28 });
// the Censer Knight's coal: a lump of burning incense, violet at the heart, ash on its skin
const RU = PHOBOS.rune, AS = PHOBOS.ash;
const coal = frames(3, (L, c, i) => {
  for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) {
    const d = Math.hypot(x, y); if (d > 3.3) continue;
    L.px(c[0] + x, c[1] + y, d < 1.5 ? RU[4 - (i % 2)] : x - y > 1 ? AS[2] : (x + y + i) % 3 ? RU[2] : RU[3]);
  }
  L.rect(c[0] - 6 - i, c[1] - 2 + i, 2, 2, AS[3]);
}, 20);
// the Barrow Knight's clod of grave-dirt, a bone in it
const EA = ENV.earth, BN = PHOBOS.bone;
const clod = frames(2, (L, c, i) => {
  for (let y = -3; y <= 3; y++) for (let x = -4; x <= 4; x++) {
    if ((x / 4.4) ** 2 + (y / 3.4) ** 2 > 1) continue;
    L.px(c[0] + x, c[1] + y, x + y < -2 ? EA[4] : (x * 3 + y * 5 + i) % 4 ? EA[2] : EA[3]);
  }
  L.line(c[0] - 2 + i, c[1] - 1, c[0] + 2, c[1] + 1 - i, BN[4]);
}, 20);
// the Greatbow Knight's shaft: drawn afresh at every angle it can fly, never turned as a bitmap
const WD = ENV.wood, IR = HERO.iron, GR = PHOBOS.forest;
const arrow = angles(16, (L, c, u) => {
  const n = perp(u), a = add(c, u, -9), b = add(c, u, 8);
  L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), WD[4]);
  L.poly([add(b, n, 1.8), add(b, u, 4), add(b, n, -1.8)], IR[4]);
  for (const s of [-1, 1]) L.line(R(a[0] + n[0] * s * 1.6), R(a[1] + n[1] * s * 1.6), R(a[0] + u[0] * 4), R(a[1] + u[1] * 4), GR[5]);
}, 32);

export function bake() {
  return keepTones(bakeFamily('ob', KINDS, new Atlas(2048), { shots: { pyre, frost, quake, coal, clod, arrow } }));
}

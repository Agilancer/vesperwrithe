// The Iron Garrison (atlas foe_knights): the castle's sworn armours, walking on the oath that bound them. No one is
// inside; an oath-light burns in the visor slits and, when the plates fall in, it gets out and climbs away.
// Each kind has its own harness, helm, weapon and way of fighting, painted on the plate rig (tools/art/foes/_plate.mjs),
// one file each (_<kind>.mjs); the missiles they throw are painted below.
// Seven of the fourteen are baked here. The other seven (the Iron Guard: the Great Knight, the Flail Knight, the Hollow
// Champion, the Headsman, the Banner Knight, the Bell Warden and the Hammer Knight) outgrew this sheet with them on
// 21 December 2026 and are baked by tools/art/foes/ironguard.mjs into foe_ironguard, under the same key prefix ('kn')
// and with the missiles THEY throw; every missile of the fourteen is still painted in this file.
import {
  FG, ENV, R, hash, bakeFamily, frames,
  contact, zoom, keepTones,
} from './_garrison.mjs';
import { Atlas } from '../px.mjs';
import { kinds as PANOPLY, missiles } from './panoply/index.mjs';

// ------------------------------------------------------------------------------------------------ the kinds
// (begun again on 21 December 2026 on the skeleton Lord Straker was remade with: tools/art/foes/panoply/, axeknight.mjs and
// garrison.mjs; the Vowblade, the Vesperguard and the Knellwarden are the Sworn: tools/art/foes/sworn.mjs, atlas foe_sworn)
const KINDS = {}; for (const id of ['axeknight', 'shieldknight', 'halberdier', 'lancer', 'crossbowman', 'squire', 'javelineer']) KINDS[id] = PANOPLY[id]();

// ------------------------------------------------------------------------------------------------ missiles
// drawn afresh at every angle, never turned as a bitmap: each is the weapon itself, by the hand that painted it (panoply/shots.mjs)
// the shock along the floor: a ridge of broken flags thrown up and falling back
export const quake = frames(6, (L, c, i) => { const h = [3, 7, 10, 8, 5, 2][i]; for (let x = -7; x <= 7; x++) { const y = Math.round(h * (1 - (x / 8) ** 2)); if (y <= 0) continue; for (let j = 0; j < y; j++) L.px(c[0] + x, c[1] - j, j > y - 2 ? ENV.stone[6] : j > y - 4 ? ENV.stone[5] : ENV.stone[3]); } for (let j = 0; j < 3; j++) { const q = [c[0] + [-5, 2, 6][j], c[1] - h - 2 - ((i * 3 + j * 5) % 5)]; if (i > 0 && i < 5) L.rect(q[0], q[1], 2, 2, ENV.stone[6]); } }, 32, { oy: 28 });
// the toll: rings of bronze sound going out, broken where they fade
export const toll = frames(5, (L, c, i) => { const r = 6 + i * 7; for (let a = 0; a < 360; a += 2) { const rr = (a * Math.PI) / 180, x = c[0] + Math.cos(rr) * r, y = c[1] + Math.sin(rr) * r * 0.62; if (y > c[1] + 2) continue; if (i > 2 && hash(a >> 3, i) < (i - 2) * 0.3) continue; L.rect(R(x), R(y), 2, 1, i < 2 ? ENV.bronze[6] : ENV.bronze[5]); } }, 80, { oy: 60, outline: true });

// the Great Knight's crescent: the edge of his rising cut gone on without him, a man high, its foot tearing the flags.
// A hard lit rim on its leading edge, the oath-light's body behind it, its tail broken differently every frame
const OA = FG.oath;
export const wave = frames(4, (L, c, i) => {
  for (let y = -56; y <= 0; y++) for (let x = -20; x <= 22; x++) {
    const yy = y + 27, d0 = Math.hypot(x + 16, yy * 0.98), d1 = Math.hypot(x + 25, yy * 0.9); if (d0 > 30 || d1 < 30.5) continue;
    const lead = 30 - d0, tail = d1 - 30.5, tk = lead + tail;
    if (tail < 2.2 && tk > 4 && ((x * 3 + y * 5 + i * 7) % 9 + 9) % 9 < 4) continue;                // the broken tail
    L.px(c[0] + x, c[1] + y, lead < 1.3 ? OA[4] : lead < 3 ? OA[3] : tail < 1.4 ? OA[1] : OA[2]);
  }
  for (let j = 0; j < 3; j++) { const q = [c[0] + 6 - j * 7 - (i % 2) * 2, c[1] - 2 - ((i * 3 + j * 4) % 6)]; L.rect(q[0], q[1], 2, 2, ENV.stone[j ? 5 : 6]); }
}, 72, { oy: 64, outline: true });
// what the Headsman's axe throws as it tears free: a broken corner of a flag, turning
export const rubble = frames(3, (L, c, i) => { const P = [[[-4, -2], [1, -4], [4, -1], [3, 3], [-2, 4]], [[-3, -4], [3, -3], [4, 2], [-1, 4], [-4, 1]], [[-2, -4], [4, -2], [2, 4], [-3, 3], [-4, -1]]][i].map(([x, y]) => [c[0] + x, c[1] + y]);
  L.poly(P, (x, y) => ENV.stone[y - c[1] < -2 ? 6 : x - c[0] > 1 ? 5 : y - c[1] > 1 ? 3 : 4]); }, 16);
// the missiles these seven throw: the Axe Knight's axe, the Arbalest Knight's bolt, the Javelineer's javelin. The
// others above (quake, toll, wave, rubble) are the Iron Guard's, baked into its atlas (tools/art/foes/ironguard.mjs:
// a missile is looked up in its shooter's own atlas), and the toll is the Sworn's too (sworn.mjs)
export function bake() {
  const r = bakeFamily('kn', KINDS, new Atlas(1920), { shots: { axe: missiles.axe(), bolt: missiles.bolt(), jav: missiles.jav() } });
  return keepTones(r);
}
if (process.argv[1] && process.argv[1].endsWith('knights.mjs')) {
  const { preview, atlas } = bake(), out = process.env.OUT || '/tmp/claude-0/s/590596291414/scratchpad/foes_garrison/', only = process.argv[2];
  if (process.argv[3] === 'z') zoom(preview, JSON.parse(process.argv[4]), `${out}zoom.png`, +(process.argv[5] || 5)); else contact(preview.filter((p) => !only || only === 'all' || p.kind === only || p.kind.startsWith('~')), `${out}sheet_knights${only ? '_' + only : ''}.png`, { scale: +(process.argv[3] || 3) });
  const b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
}

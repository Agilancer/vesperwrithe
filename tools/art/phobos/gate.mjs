// The Gate of Phobos, seen from outside (room phobos_gate, src/phobos.js): the first sight of the city. The road out of
// the woods across the Sill (a gibbet, boundary stones, the dead in the furrows), the moat and the drawbridge over it
// on its chains, and the gatehouse: two drum towers and the curtain of the twelve-sided wall between them, all going up
// out of sight; then the gate passage, vaulted, the portcullis up in its slot, that he walks through into the
// Barbican. Lit from the upper right like everything else; fires in the passage.
import { Img, hash, rng, clamp } from '../px.mjs';
import { ENV as E, ARMS as AR, ZOMBIE as Z } from '../palette.mjs';
import { idx, dressed, coursed, earth, rock, deadTree, chain, tuft } from '../env.mjs';
import { GATE } from '../../../src/phobos.js';
import { banner, slit, windowAt } from './house.mjs';
import { LOOK } from './looks.mjs';

const TILE = 16, T = (R, t) => idx(R, t);
export function paintGate(room) {
  const W = room.w * TILE, H = room.h * TILE, back = new Img(W, H), tiles = new Img(W, H), front = new Img(W, H), F = GATE.F * TILE, St = E.stone;
  const mx0 = GATE.moat[0] * TILE, mx1 = (GATE.moat[1] + 1) * TILE, px0 = GATE.passage[0] * TILE;

  // ============ back: the far bank of the moat, the wall of the city and its towers, the passage's vault
  // the Sill: a low bank of fields at the horizon, black against the night, and a gibbet on it
  for (let x = 0; x < mx0; x++) { const top = F - 40 - Math.round(Math.sin(x / 90) * 6 + Math.sin(x / 31) * 3); for (let y = top; y < F; y++) back.px(x, y, T(E.leaf, y < top + 2 ? 1 : 0)); }
  for (const [x, name, flip] of [[60, 'snag', 0], [230, 'fork', 1], [520, 'oak', 0]]) deadTree(back, x, F - 6, name, { flip, scale: 0.8 });
  { const gx = 380, gy = F - 4; for (let y = gy - 120; y < gy; y++) for (let i = 0; i < 6; i++) back.px(gx + i, y, T(E.wood, 1 + (i === 5 ? 1 : 0))); for (let i = 0; i < 54; i++) for (let j = 0; j < 5; j++) back.px(gx + i, gy - 120 + j, T(E.wood, 2 + (j === 0 ? 1 : 0)));
    for (let k = 0; k < 14; k++) for (let i = 0; i < 4; i++) back.px(gx + 6 + k + i, gy - 108 + k, T(E.wood, 1));
    chain(back, gx + 44, gy - 115, gx + 44, gy - 80, E.iron, 0); for (let j = 0; j < 30; j++) { const hw = j < 6 ? 4 + j : 9; for (const s of [-1, 1]) back.px(gx + 44 + s * hw, gy - 80 + j, T(E.iron, s > 0 ? 3 : 1)); } for (let i = -9; i <= 9; i += 4) for (let j = 6; j < 30; j++) back.px(gx + 44 + i, gy - 80 + j, T(E.iron, 2)); }
  // the wall of the city: from the moat's far side to the room's end, a cliff of dressed stone with no top in sight
  const wx0 = mx1 - 120;
  dressed(back, wx0, 0, W - wx0, F + 40, St, { base: 2, seed: 61, shade: (x, y) => (x < wx0 + 3 ? -2 : 0) - (y > F - 60 ? 1 : 0) });
  for (let y = 40; y < F - 30; y += 90) for (let x = wx0 + 40; x < W; x += 140) slit(back, x, y, 22);
  // two drum towers either side of the gate, bulging out of the wall, rounder for the light on their east sides
  const drum = (cx, r) => { for (let x = cx - r; x <= cx + r; x++) { const u = (x - (cx - r)) / (2 * r), t = u < 0.1 ? -2 : u < 0.28 ? -1 : u < 0.58 ? 0 : u < 0.82 ? 1 : 2; for (let y = 0; y < F + 30; y++) { const c = Math.floor(y / 16), ly = y % 16, joint = ly === 15 || ((x + c * 13) % 30 === 0); back.px(x, y, T(St, clamp(3 + t + (joint ? -1 : 0), 0, 7))); } }
    for (let y = 30; y < F - 40; y += 70) slit(back, cx + Math.round(r * 0.25), y, 24);
    for (const y of [120, 250]) for (let x = cx - r; x <= cx + r; x++) { back.px(x, y, T(St, 5)); back.px(x, y + 1, T(St, 1)); } };
  drum(mx1 - 40, 70); drum(W - 150, 80);
  // the city's banners down the towers: blood red, Velscour's mark on them
  banner(back, mx1 - 52, 40, 24, 120, E.carpet, { mark: true }); banner(back, W - 162, 30, 24, 120, E.carpet, { mark: true });
  // lit slits and a few lit windows high up (men on the wall)
  for (const [x, y] of [[mx1 - 30, 90], [W - 130, 160], [W - 170, 60]]) for (let j = 0; j < 8; j++) { back.px(x, y + j, T(E.flame, 3)); back.px(x + 1, y + j, T(E.flame, 2)); }
  // the passage: its vault and back wall in shadow, fires in it
  coursed(back, px0, 12 * TILE, W - px0, F - 12 * TILE, E.deep, { base: 2, seed: 62, shade: (x, y) => (y < 14 * TILE ? -1 : 0) });
  for (let x = px0; x < W; x++) for (let y = 12 * TILE; y < 12 * TILE + 6; y++) back.px(x, y, T(E.deep, 0));
  // the moat: black water under the bridge, a thin glint along it, the far walls of the ditch
  for (let x = mx0; x < mx1; x++) for (let y = F + 8; y < H; y++) back.px(x, y, (y - F) % 9 === 0 && hash(x >> 4, y, 3) < 0.4 ? T(E.water, 2) : T(E.water, y < F + 12 ? 1 : 0));
  for (let x = mx0; x < mx1; x += 7) { const y = F + 12 + ((x >> 3) % 3) * 9; for (let i = 0; i < 4; i++) back.px(x + i, y, T(E.flame, 1)); }

  // ============ tiles: the ground, the bridge, the gatehouse over the passage
  // the road: packed earth with stones, tufts at the verge
  earth(tiles, 0, F, mx0, H - F, { top: F });
  for (let x = 0; x < mx0; x++) { tiles.px(x, F, T(E.grass, 2)); if (hash(x >> 2, 1, 7) < 0.4) tiles.px(x, F + 1, T(E.grass, 1)); }
  for (let x = 20; x < mx0 - 20; x += 37 + Math.floor(hash(x, 2, 7) * 30)) tuft(tiles, x, F, x >> 3);
  for (let x = 90; x < mx0 - 40; x += 160) rock(tiles, x, F + 6, x >> 4);
  // the moat's walls, under the ends of the bridge
  dressed(tiles, mx0, F, 4 * TILE, H - F, St, { base: 3, seed: 63, shade: (x) => (x > mx0 + 4 * TILE - 3 ? 1 : 0) });
  dressed(tiles, mx1 - 4 * TILE, F, W - (mx1 - 4 * TILE), H - F, St, { base: 3, seed: 64 });
  for (let x = mx0; x < W; x++) { tiles.px(x, F, T(St, 6)); tiles.px(x, F + 1, T(St, 5)); }
  // the drawbridge: oak planks banded with iron, the chains up to the tower
  const bx0 = GATE.bridge[0] * TILE, bx1 = (GATE.bridge[1] + 1) * TILE;
  for (let x = bx0; x < bx1; x++) for (let y = F; y < F + 16; y++) { const k = Math.floor((x - bx0) / 12); tiles.px(x, y, T(E.wood, (y === F ? 4 : y > F + 12 ? 1 : 2) + ((x - bx0) % 12 === 11 ? -1 : 0) + (k % 3 === 1 ? 0 : 0))); }
  for (const x of [bx0 + 4, bx0 + 120, bx0 + 240, bx1 - 10]) for (let y = F + 1; y < F + 15; y++) { tiles.px(x, y, T(E.iron, 2)); tiles.px(x + 1, y, T(E.iron, 3)); }
  for (const dx of [0, 10]) chain(tiles, bx0 + 8 + dx, F + 2, px0 - 6, 5 * TILE + dx, E.iron, 12);
  // the gatehouse over the passage: its west face, the outer arch and the raised portcullis
  dressed(tiles, px0, 0, W - px0, 12 * TILE, St, { base: 3, seed: 65, shade: (x) => (x < px0 + 3 ? -2 : x < px0 + 8 ? -1 : 0) });
  for (let x = px0; x < W; x++) for (let j = 0; j < 4; j++) tiles.px(x, 12 * TILE - 4 + j, T(St, j === 0 ? 5 : j === 3 ? 1 : 3));
  for (let y = 4 * TILE; y < 11 * TILE; y += 40) slit(tiles, px0 + 60, y, 18);
  // machicolations along the face: corbels under a jutting parapet
  for (let x = px0; x < px0 + 120; x += 12) for (let j = 0; j < 10; j++) for (let i = 0; i < 6 - (j >> 2); i++) tiles.px(x + i, 3 * TILE + j, T(St, 4 + (i === 0 ? 1 : 0) - (j > 6 ? 1 : 0)));
  // the portcullis, up in its slot: the points showing under the arch head
  const pcx = (GATE.passage[0] + 2) * TILE; for (let k = 0; k < 6; k++) { const x = pcx + k * 8; for (let y = 12 * TILE; y < 13 * TILE + 6; y++) { tiles.px(x, y, T(E.iron, 2)); tiles.px(x + 1, y, T(E.iron, 3)); } tiles.px(x, 13 * TILE + 6, T(E.iron, 4)); }
  for (let x = pcx - 2; x < pcx + 48; x++) { tiles.px(x, 12 * TILE + 4, T(E.iron, 3)); tiles.px(x, 12 * TILE + 5, T(E.iron, 1)); }
  // the passage floor: setts
  for (let x = mx1; x < W; x++) for (let y = F; y < F + 3; y++) tiles.px(x, y, T(St, y === F ? 5 : 4) + 0);

  // ============ front: reeds at the verge of the moat, the near jamb at the passage's far end
  for (let x = mx0 - 60; x < mx0; x += 5) { const h = 10 + Math.floor(hash(x, 3, 8) * 14); for (let j = 0; j < h; j++) front.px(x + Math.round(j * 0.15), F + 4 - j, T(E.grass, j > h - 3 ? 3 : 1)); }
  for (let x = W - 24; x < W; x++) for (let y = 6 * TILE; y < F; y++) front.px(x, y, T(St, (x === W - 24 ? 1 : 2) + ((y >> 4) % 2 && x % 16 === 0 ? -1 : 0)));
  return { back, tiles, front, pools: [] };
}

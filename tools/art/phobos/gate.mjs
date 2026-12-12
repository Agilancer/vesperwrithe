// The Gate of Phobos, seen from outside (room phobos_gate, src/phobos.js): the first sight of the city. The road out of
// the woods across the Sill (a gibbet, boundary stones, the dead in the furrows), the moat and the drawbridge over it
// on its chains, and the gatehouse: two drum towers and the curtain of the twelve-sided wall between them, all going up
// out of sight; then the gate passage, vaulted, the portcullis up in its slot, that he walks through into the
// Barbican. Lit from the upper right like everything else; fires in the passage.
import { Img, hash, rng, clamp } from '../px.mjs';
import { ENV as E, ARMS as AR, ZOMBIE as Z } from '../palette.mjs';
import { idx, dressed, coursed, earth, rock, deadTree, chain, tuft, bellDevice, inArch, archD } from '../env.mjs';
import { GATE } from '../../../src/phobos.js';
import { banner, slit, windowAt } from './house.mjs';
import { LOOK } from './looks.mjs';

const TILE = 16, T = (R, t) => idx(R, t);
// One of the two great leaves of the gate, swung back in the morning and folded flat against the tunnel's far wall: a
// pointed oak slab three times a man's height, planked upright, banded with iron straps riveted across, hung on strap
// hinges from pintles in the wall (west, by the mouth), a wicket in its foot for when the gate is shut, a ring to drag
// it by, and the brackets for the bar; the bar itself, a squared trunk, lies along the foot of the wall. It stands a
// hand off the wall, so a shadow runs down its west side. Lit from the upper right.
function greatLeaf(img, x0, yb, w, h) {
  const Wd = E.wood, I = E.iron, cx = x0 + w / 2, inL = (x, y) => inArch(x, y, cx, yb, w, h, 0.62);
  // the shadow it throws on the wall
  for (let y = yb - h - 6; y < yb; y++) for (let x = x0 - 6; x < x0 + w; x++) if (!inL(x, y) && inL(x + 6, y + 4)) img.px(x, y, T(E.deep, 0));
  // the planks: upright, each 18 wide, two tones; a dark joint, the lit east arris of each; a long grain line or two
  for (let y = yb - h - 2; y < yb; y++) for (let x = x0; x < x0 + w; x++) {
    if (!inL(x, y)) continue; const d = -archD(x, y, cx, yb, w, h, 0.62), u = x - x0, p = Math.floor(u / 18), q = u % 18;
    let t = 2 + (p % 2) + (y < yb - h * 0.7 ? 0 : 0); if (q === 0) t = 0; else if (q === 17) t += 1; else if ((q === 6 + (p * 5) % 7) && hash(p, y >> 3, 9) < 0.7) t -= 1;
    if (d < 3) t = d < 1 ? 1 : t + 1;   // the chamfered edge of the slab, lit
    img.px(x, y, T(Wd, t));
  }
  // the iron straps, riveted every plank; their west ends run past the edge as the strap hinges, onto pintles
  const rivet = (x, y) => { img.px(x, y, T(I, 4)); img.px(x + 1, y, T(I, 5)); img.px(x, y + 1, T(I, 2)); img.px(x + 1, y + 1, T(I, 3)); };
  const straps = [yb - 22, yb - 70, yb - 118, yb - h + 52];
  straps.forEach((sy, i) => {
    const hinge = i === 0 || i === 2;
    for (let x = x0 - (hinge ? 14 : 0); x < x0 + w; x++) for (let j = 0; j < 9; j++) {
      if (!inL(x, sy + j) && (x > cx || !hinge)) continue;
      const end = x > x0 + w - 22 ? (x - (x0 + w - 22)) / 22 : 0, hw = 4.5 - end * 2.2; if (Math.abs(j - 4) > hw) continue;
      img.px(x, sy + j, T(I, j === 0 || Math.abs(j - 4) > hw - 1 ? (j < 4 ? 4 : 1) : 3 - (j > 5 ? 1 : 0)));
    }
    for (let x = x0 + 8; x < x0 + w - 20; x += 18) rivet(x, sy + 3);
    if (hinge) { for (let j = -3; j < 12; j++) for (let k = 0; k < 7; k++) img.px(x0 - 21 + k, sy + j, T(I, k === 0 || j === -3 ? 1 : k === 6 ? 3 : 2)); rivet(x0 - 19, sy + 3); }
  });
  // the wicket: a man-high door cut in the leaf's foot, its own frame and latch
  const wx = x0 + 74, ww = 46, wh = 84;
  for (let y = yb - wh; y < yb; y++) for (let x = wx; x < wx + ww; x++) { const e = x === wx || y === yb - wh, f = x === wx + ww - 1; if (e) img.px(x, y, T(Wd, 0)); else if (f) img.px(x, y, T(Wd, 4)); else if (x === wx + 1 || y === yb - wh + 1) img.px(x, y, T(Wd, 1)); }
  for (let y = yb - wh + 12; y < yb - wh + 18; y++) for (let x = wx + ww - 12; x < wx + ww - 6; x++) img.px(x, y, T(I, x > wx + ww - 9 ? 3 : 2));
  // the bar's brackets, iron stirrups at the free edge, and the drag ring
  for (const by of [yb - 100]) for (let j = 0; j < 20; j++) for (let k = 0; k < 14; k++) { const r = j < 3 || j > 16 || k < 3 || k > 10; if (r) img.px(x0 + w - 36 + k, by + j, T(I, k > 10 ? 3 : j < 3 ? 4 : 2)); }
  { const rx = x0 + w - 64, ry = yb - 140; for (let y = -12; y <= 12; y++) for (let x = -12; x <= 12; x++) { const d = Math.hypot(x, y); if (d > 8 && d <= 12 && y > -6) img.px(rx + x, ry + y, T(I, x > 3 ? 4 : x < -4 ? 1 : 2 + (y < 0 ? 1 : 0))); }
    for (let y = -14; y < -6; y++) for (let x = -4; x < 4; x++) img.px(rx + x, ry + y, T(I, x === 3 ? 3 : y === -14 ? 4 : 2)); }
  // the bar along the wall's foot, a squared oak trunk, lit along its top
  for (let x = x0 + w + 8; x < x0 + w + 210; x++) for (let j = 0; j < 14; j++) img.px(x, yb - 14 + j, T(Wd, j === 0 ? 4 : j === 1 ? 3 : j > 11 ? 0 : (x >> 4) % 3 === 0 && j === 6 ? 1 : 2));
  for (const x of [x0 + w + 8, x0 + w + 209]) for (let j = 0; j < 14; j++) img.px(x, yb - 14 + j, T(Wd, 1));
}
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
  // The wall of the city runs off north behind the gate: far down the Sill a lesser tower and the curtain between,
  // cooler and darker for the distance, its merlons against the clouds; then the great drum tower that flanks the gate,
  // standing in the moat and going up out of sight.
  const far = (cx, r, top) => { for (let x = cx - r; x <= cx + r; x++) { const u = (x - (cx - r)) / (2 * r), t = u < 0.15 ? -1 : u > 0.7 ? 1 : 0; for (let y = top; y < F + 2; y++) back.px(x, y, T(St, 2 + t + ((y >> 4) % 2 && (x + (y >> 4) * 7) % 24 === 0 ? -1 : 0))); }
    for (let x = cx - r - 4; x <= cx + r + 4; x++) for (let j = 0; j < 6; j++) back.px(x, top + j, T(St, j === 0 ? 3 : 1));
    for (let j = 0; j < 46; j++) { const hw = Math.round((r + 6) * (1 - j / 46)); for (let i = -hw; i <= hw; i++) back.px(cx + i, top - j, T(E.iron, i > hw * 0.3 ? 2 : 1)); }
    for (let y = top + 30; y < F - 20; y += 60) slit(back, cx + 4, y, 14); };
  const cwTop = 150;
  for (let x = 700; x < 1260; x++) for (let y = cwTop; y < F + 2; y++) { const c = Math.floor((y - cwTop) / 12), joint = (y - cwTop) % 12 === 11 || (x + c * 11) % 26 === 0; back.px(x, y, T(St, (joint ? 1 : 2) - (y > F - 30 ? 1 : 0))); }
  for (let x = 700; x < 1260; x++) { const m = Math.floor((x - 700) / 10) % 2 === 0; for (let j = m ? -10 : -2; j < 0; j++) back.px(x, cwTop + j, T(St, j === (m ? -10 : -2) ? 3 : 2)); }
  far(760, 34, 70); far(1040, 40, 40);
  // the gate tower: battered at its foot, three string courses, loops for bows, the banner of the city
  const drum = (cx, r, R0) => { for (let y = 0; y < F + 40; y++) { const bat = y > F - 70 ? Math.round((y - (F - 70)) * 0.25) : 0, rr = r + bat;
      for (let x = cx - rr; x <= cx + rr; x++) { const u = (x - (cx - rr)) / (2 * rr), t = u < 0.08 ? -2 : u < 0.25 ? -1 : u < 0.55 ? 0 : u < 0.8 ? 1 : u < 0.93 ? 2 : 1, c = Math.floor(y / 16), joint = y % 16 === 15 || (Math.floor(x * 1.0) + c * 13) % 30 === 0;
        back.px(x, y, T(St, clamp(R0 + t + (joint ? -1 : 0) + (bat ? -1 : 0), 0, 7))); } }
    for (const y of [56, 196]) for (let x = cx - r - 2; x <= cx + r + 2; x++) { back.px(x, y, T(St, 6)); back.px(x, y + 1, T(St, 4)); back.px(x, y + 2, T(St, 1)); }
    for (const [dx, y] of [[-r * 0.4, 100], [r * 0.3, 120], [-r * 0.1, 240]]) slit(back, Math.round(cx + dx), y, 26); };
  drum(1300, 84, 3);
  banner(back, 1300 - 14, 62, 28, 124, E.carpet, { mark: true });
  // men on the wall: lit loops high up
  for (const [x, y] of [[1300 - 34, 100], [1300 + 25, 120], [1042, 90]]) for (let j = 2; j < 12; j++) { back.px(x, y + j, T(E.flame, 3)); back.px(x + 1, y + j, T(E.flame, 2)); }
  // the gate passage beyond the cut: the far wall of the tunnel, cold and dark, transverse ribs carrying the vault,
  // the fires' brackets on it
  const R8 = GATE.roof * TILE;
  coursed(back, px0, R8, W - px0, F - R8, E.deep, { base: 2, seed: 62, shade: (x, y) => (y < R8 + 24 ? -1 : 0) + (x > W - 60 ? 1 : 0) });
  const LX = px0 + 56, LW = 216, LH = F - R8 - 12;
  for (let x = LX + LW + 40; x < W - 40; x += 120) for (let y = R8; y < F; y++) for (let i = 0; i < 12; i++) back.px(x + i, y, T(E.deep, (i === 11 ? 1 : i < 2 ? 4 : 3) + (y % 12 === 11 ? -1 : 0)));
  greatLeaf(back, LX, F, LW, LH);
  for (let x = px0; x < W; x++) for (let j = 0; j < 8; j++) back.px(x, R8 + j, T(E.deep, j < 4 ? 0 : 1));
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
  // the gatehouse over the passage, cut open: the outer wall with the portcullis slot in it, the winch chamber above
  // the vault (the windlass that raises the bridge, its chains running out west through the wall), the murder holes
  // through the vault's crown, and solid masonry east of a cross wall
  const ow = 48, ch0 = px0 + ow, ch1 = px0 + 330, cy0 = 18, cy1 = R8 - 18;
  dressed(tiles, px0, 0, W - px0, R8, St, { base: 3, seed: 65, shade: (x) => (x < px0 + 3 ? -2 : x < px0 + 10 ? -1 : 0) });
  // the chamber: dark, its floor the vault's back, a brazier's warmth on the windlass
  for (let x = ch0; x < ch1; x++) for (let y = cy0; y < cy1; y++) { const c = Math.floor(y / 10), j = y % 10 === 9 || (x + c * 9) % 20 === 0; tiles.px(x, y, T(E.hall, (j ? 0 : 1) + (x > ch0 + 40 && x < ch0 + 140 && y > cy1 - 50 ? 1 : 0))); }
  for (let x = ch0; x < ch1; x++) { tiles.px(x, cy1, T(E.wood, 3)); tiles.px(x, cy1 + 1, T(E.wood, 2)); }
  for (let x = ch0 - 2; x < ch1 + 2; x++) { tiles.px(x, cy0 - 1, T(St, 1)); }
  // the windlass: a great drum on its trestles, spokes for the men who turn it
  { const cx = ch0 + 90, cy = cy1 - 34, rr = 22; for (let y = -rr; y <= rr; y++) for (let x = -rr; x <= rr; x++) { const d = Math.hypot(x, y); if (d > rr) continue; tiles.px(cx + x, cy + y, T(E.wood, d > rr - 3 ? (x + y > 0 ? 1 : 4) : 2 + (y < -rr / 2 ? 1 : 0) + (Math.abs(y) % 6 === 0 ? -1 : 0))); }
    for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + 0.3; for (let d = rr; d < rr + 14; d++) { const x = Math.round(cx + Math.cos(a) * d), y = Math.round(cy + Math.sin(a) * d); if (y < cy1 - 1 && y > cy0) { tiles.px(x, y, T(E.wood, 3)); tiles.px(x + 1, y, T(E.wood, 2)); } } }
    for (let d = 0; d < 6; d++) for (let j = 0; j < 34; j++) { tiles.px(cx - 18 + d, cy + j, T(E.wood, 1 + (d === 5 ? 1 : 0))); tiles.px(cx + 13 + d, cy + j, T(E.wood, 2 + (d === 5 ? 1 : 0))); }
    for (let x = cx - rr; x <= cx + rr; x += 3) for (let j = -2; j < 2; j++) tiles.px(x, cy - rr + 6 + j, T(E.iron, j < 0 ? 3 : 2));
    // the chains off the drum, out through the wall to the bridge
    for (const dy of [0, 8]) chain(tiles, cx - rr + 2, cy - rr + 6 + dy, px0 - 2, 5 * TILE + dy, E.iron, 0);
    // a brazier on the chamber floor, and the men's bell on a bracket: they ring it when the bridge comes up
  }
  { const bx = ch0 + 170, by = cy1; for (let i = -6; i <= 6; i++) for (let j = 1; j < 5; j++) tiles.px(bx + i, by - j, T(E.iron, 2 + (i > 3 ? 1 : 0))); for (let j = 5; j < 16; j++) for (let i = -Math.round((j - 5) * 0.4) - 2; i <= Math.round((j - 5) * 0.4) + 2; i++) if (j < 9) tiles.px(bx + i, by - j, T(E.iron, i > 0 ? 3 : 1)); }
  bellDevice(tiles, ch0 + 250, cy0 + 22, E.bronze, 3);
  for (let x = ch0 + 236; x < ch0 + 266; x++) tiles.px(x, cy0 + 20, T(E.iron, 3));
  // the cross wall east of the chamber
  for (let x = ch1; x < ch1 + 3; x++) for (let y = cy0; y < cy1 + 2; y++) tiles.px(x, y, T(St, 1));
  // the vault's crown: voussoir band, murder holes through it
  for (let x = px0; x < W; x++) for (let y = R8 - 16; y < R8; y++) { const v = Math.floor((x - px0) / 12), j = (x - px0) % 12 === 11 || y === R8 - 16; tiles.px(x, y, T(St, (j ? 2 : 3 + (v % 2)) + (y >= R8 - 2 ? -2 : 0))); }
  for (const x of [ch0 + 200, ch0 + 240, ch0 + 280]) for (let y = cy1 + 2; y < R8; y++) for (let i = 0; i < 8; i++) tiles.px(x + i, y, T(E.deep, 0));
  // the portcullis in its slot in the outer wall, edge on: an oak and iron grid, its teeth just under the vault
  const pcx = px0 + 18; for (let y = 0; y < R8 + 22; y++) for (let i = 0; i < 10; i++) { if (y < R8 - 16 && (i === 0 || i === 9)) { tiles.px(pcx + i, y, T(E.deep, 0)); continue; } if (i === 0 || i === 9) continue;
    tiles.px(pcx + i, y, y % 14 < 3 ? T(E.iron, 3 - (i > 6 ? 1 : 0)) : T(E.wood, 2 + (i > 5 ? -1 : 0) + (i === 2 ? 1 : 0))); }
  for (let k = 0; k < 3; k++) for (let j = 0; j < 7; j++) { const w = Math.max(0, 3 - (j >> 1)); for (let i = -w; i <= w; i++) tiles.px(pcx + 2 + k * 3 + i, R8 + 22 + j, T(E.iron, i > 0 ? 4 : 2)); }
  // the slits of the outer wall
  for (let y = 2 * TILE; y < R8 - 30; y += 44) slit(tiles, px0 + 34, y, 18);
  // the passage floor: setts
  for (let x = mx1; x < W; x++) for (let y = F; y < F + 3; y++) tiles.px(x, y, T(St, y === F ? 5 : 4) + 0);

  // ============ front: reeds at the verge of the moat, the near jamb at the passage's far end
  for (let x = mx0 - 60; x < mx0; x += 5) { const h = 10 + Math.floor(hash(x, 3, 8) * 14); for (let j = 0; j < h; j++) front.px(x + Math.round(j * 0.15), F + 4 - j, T(E.grass, j > h - 3 ? 3 : 1)); }
  for (let x = W - 24; x < W; x++) for (let y = 6 * TILE; y < F; y++) front.px(x, y, T(St, (x === W - 24 ? 1 : 2) + ((y >> 4) % 2 && x % 16 === 0 ? -1 : 0)));
  return { back, tiles, front, pools: [] };
}

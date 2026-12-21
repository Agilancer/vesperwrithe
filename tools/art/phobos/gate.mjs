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
import { CLOTH } from '../cloth.mjs';

const TILE = 16, T = (R, t) => idx(R, t);
// One of the two great leaves of the gate, swung back in the morning and folded flat against the tunnel's far wall:
// half of the pointed head of the gateway, so it rises from its hinge side (west, low, on the gateway's stone stop) to
// its meeting stile (east, the full height), three times a man. Upright oak planks, four iron straps that run on past
// the hinge edge as strap hinges onto pintles leaded into the stop, a wicket in its foot with its lock and ring, a drag
// ring at a man's chest, the stirrups for the bar; the bar itself, a squared trunk shod with iron, lies along the foot
// of the wall. The slab stands a hand off the wall: its thickness shows, lit, along its top and meeting edge, and it
// throws its shadow down and to the west. Lit from the upper right.
function greatLeaf(img, x0, yb, w, h) {
  const Wd = E.wood, I = E.iron, h1 = Math.round(h * 0.74);
  const topAt = (x) => { const u = clamp((x0 + w - x) / w, 0, 1); return yb - h1 - (h - h1) * Math.sqrt(1 - u * u); };
  const inL = (x, y) => x >= x0 && x < x0 + w && y >= topAt(x) && y < yb;
  // the gateway's stop, cut through: the dressed jamb the leaves shut against, up to the vault
  const sx0 = x0 - 40, sx1 = x0 - 12;
  for (let y = yb - h - 12; y < yb; y++) for (let x = sx0; x < sx1; x++) { const c = Math.floor((yb - y) / 16), j = (yb - y) % 16 === 0, u = x - sx0;
    img.px(x, y, T(E.stone, u < 2 ? 1 : u > sx1 - sx0 - 3 ? 5 : j ? 2 : 3 + (c % 2 && u > 12 ? 1 : 0))); }
  // the shadow it throws on the wall, down and to the west
  for (let y = yb - h - 8; y < yb; y++) for (let x = x0 - 10; x < x0 + w + 2; x++) if (!inL(x, y) && inL(x + 7, y - 5) && x >= sx1) img.px(x, y, T(E.deep, 0));
  // its thickness, lit, along the top and the meeting stile
  for (let y = yb - h - 6; y < yb; y++) for (let x = x0; x < x0 + w + 5; x++) if (!inL(x, y) && inL(x - 4, y + 3)) img.px(x, y, T(Wd, inL(x - 3, y + 2) ? 4 : 5));
  // the planks: upright, 18 wide, each its own value; a dark joint and a lit east arris; one long grain streak each; the
  // foot darker where the street's wet gets at it
  const KN = [[1, 74], [4, 150], [7, 44], [10, 112], [9, 170]];
  for (let y = yb - h; y < yb; y++) for (let x = x0; x < x0 + w; x++) {
    if (!inL(x, y)) continue; const u = x - x0, p = Math.floor(u / 18), q = u % 18;
    let t = (p * 7 + 3) % 5 < 2 ? 3 : 2; const g0 = yb - h + 20 + ((p * 37) % 60), gl = 50 + ((p * 13) % 40);
    if (q === 5 + ((p * 7) % 8) && y > g0 && y < g0 + gl) t -= 1;
    if (y > yb - 30) t -= 1;
    if (q === 0) t = 0; else if (q === 17) t += 1;
    if (y < topAt(x) + 2) t = 4;   // the lit arris of the head
    img.px(x, y, T(Wd, t));
  }
  for (const [pk, ky] of KN) { const kx = x0 + pk * 18 + 9, kyy = yb - ky; for (let j = -2; j <= 2; j++) for (let i = -4; i <= 3; i++) { const e = Math.abs(i + 0.5) / 4.5 + Math.abs(j) / 2.6; if (e > 1 || !inL(kx + i, kyy + j)) continue; img.px(kx + i, kyy + j, T(Wd, e > 0.7 ? 1 : e > 0.3 ? 0 : 1)); } img.px(kx + 3, kyy - 1, T(Wd, 4)); img.px(kx + 3, kyy, T(Wd, 4)); }
  // the straps: four, riveted every plank, a shadow under each; each runs on past the hinge edge, round a knuckle on its
  // pintle in the stop. The top and the foot ones are the heavier.
  const rivet = (x, y) => { img.px(x, y, T(I, 4)); img.px(x + 1, y, T(I, 5)); img.px(x, y + 1, T(I, 2)); img.px(x + 1, y + 1, T(I, 3)); };
  const straps = [[yb - 24, 11], [yb - 62, 9], [yb - 98, 9], [yb - 132, 11]];
  for (const [sy, sh] of straps) {
    const mid = (sh - 1) / 2;
    for (let x = sx1 - 2; x < x0 + w - 6; x++) {
      const end = x > x0 + w - 30 ? (x - (x0 + w - 30)) / 24 : 0, hw = mid + 0.5 - end * (mid - 1);
      for (let j = 0; j < sh; j++) { if (Math.abs(j - mid) > hw) continue; if (x >= x0 && !inL(x, sy + j)) continue;
        img.px(x, sy + j, T(I, j === 0 || j < mid - hw + 1 ? 4 : j === sh - 1 || j > mid + hw - 1 ? 1 : 3 - (j > mid + 1 ? 1 : 0))); }
      for (let j = 0; j < 2; j++) if (x >= x0 && inL(x, sy + sh + j)) img.px(x, sy + sh + j, T(Wd, j ? 1 : 0));
    }
    for (let x = x0 + 8; x < x0 + w - 28; x += 18) rivet(x, sy + Math.floor(mid));
    // the knuckle round the pintle, the pintle's plate leaded into the stop
    for (let j = -3; j < sh + 3; j++) for (let k = 0; k < 9; k++) { const r = Math.hypot(k - 4, (j - mid) * 0.8); if (r > 6) continue; img.px(sx1 - 6 + k, sy + j, T(I, r > 5 ? 0 : k > 5 ? 4 : k < 2 ? 1 : 2 + (j < mid ? 1 : 0))); }
    for (let j = -6; j < sh + 6; j++) for (let k = 0; k < 6; k++) img.px(sx1 - 16 + k, sy + j, T(I, k === 0 || j === -6 ? 1 : k === 5 ? 3 : 2));
    rivet(sx1 - 14, sy - 3); rivet(sx1 - 14, sy + sh + 1);
  }
  // the wicket: a man-high door in the leaf's foot, framed in its own heavy stiles, with a lock plate and a ring
  const wx = x0 + 124, ww = 46, wh = 84;
  for (let y = yb - wh; y < yb; y++) for (let x = wx; x < wx + ww; x++) { const l = x - wx, tp = y - (yb - wh);
    if (l < 2 || tp < 2) img.px(x, y, T(Wd, l === 0 || tp === 0 ? 0 : 1)); else if (l > ww - 3) img.px(x, y, T(Wd, l === ww - 1 ? 5 : 4)); else if (tp === 2) img.px(x, y, T(Wd, 1)); }
  { const lx = wx + ww - 16, ly = yb - 50; for (let j = 0; j < 14; j++) for (let k = 0; k < 9; k++) img.px(lx + k, ly + j, T(I, j === 0 || k === 8 ? 4 : k === 0 || j === 13 ? 1 : 3)); for (let j = 4; j < 9; j++) { img.px(lx + 4, ly + j, T(I, 0)); if (j < 6) img.px(lx + 3, ly + j, T(I, 0)); }
    for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x, y); if (d > 2.8 && d <= 5 && y > -2) img.px(lx - 4 + x, ly + 18 + y, T(I, x > 1 ? 4 : x < -2 ? 1 : 3)); } }
  // the drag ring, at a man's chest beside the wicket, hung from its staple; the bar's stirrups at the meeting stile
  { const rx = wx - 24, ry = yb - 46; for (let y = -12; y <= 12; y++) for (let x = -12; x <= 12; x++) { const d = Math.hypot(x, y); if (d > 8.5 && d <= 12 && y > -6) img.px(rx + x, ry + y, T(I, x > 3 ? 4 : x < -4 ? 1 : 2 + (y < 0 ? 1 : 0))); }
    for (let y = -14; y < -6; y++) for (let x = -4; x < 4; x++) img.px(rx + x, ry + y, T(I, x === 3 ? 4 : y === -14 ? 4 : x === -4 ? 1 : 2));
    for (let x = -12; x <= 12; x++) if (inL(rx + x - 2, ry + 13) && Math.abs(x) < 9) img.px(rx + x - 2, ry + 13, T(Wd, 0)); }
  for (let j = 0; j < 20; j++) for (let k = 0; k < 14; k++) { const r = j < 3 || j > 16 || k < 3 || k > 10; if (r) img.px(x0 + w - 40 + k, yb - 100 + j, T(I, k > 10 ? 4 : j < 3 ? 4 : j > 16 ? 1 : 2)); }
  // the bar along the wall's foot: a squared oak trunk, iron caps at its ends, its shadow on the wall behind
  const b0 = x0 + w + 14, b1 = b0 + 204;
  for (let x = b0 - 4; x < b1 - 4; x++) for (let j = 0; j < 3; j++) img.px(x, yb - 17 + j, T(E.deep, 0));
  for (let x = b0; x < b1; x++) for (let j = 0; j < 14; j++) { const cap = x < b0 + 7 || x >= b1 - 7;
    img.px(x, yb - 14 + j, cap ? T(I, j === 0 ? 4 : j === 13 ? 0 : x === b0 + 6 || x === b1 - 1 ? 4 : 2) : T(Wd, j === 0 ? 4 : j === 1 ? 3 : j > 11 ? 0 : (x - b0) % 41 < 30 && j === 6 ? 1 : 2)); }
}
export function paintGate(room) {
  const W = room.w * TILE, H = room.h * TILE, back = new Img(W, H), tiles = new Img(W, H), front = new Img(W, H), F = GATE.F * TILE, St = E.stone;
  const mx0 = GATE.moat[0] * TILE, mx1 = (GATE.moat[1] + 1) * TILE, px0 = GATE.passage[0] * TILE, WL = GATE.water, bx0 = GATE.bridge[0] * TILE;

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
  const far = (cx, r, top) => { for (let x = cx - r; x <= cx + r; x++) { const u = (x - (cx - r)) / (2 * r), t = u < 0.15 ? -1 : u > 0.7 ? 1 : 0; for (let y = top; y < F + WL + 2; y++) back.px(x, y, T(St, clamp(2 + t + ((y >> 4) % 2 && (x + (y >> 4) * 7) % 24 === 0 ? -1 : 0) - (y > F ? 1 : 0), 0, 7))); }
    for (let x = cx - r - 4; x <= cx + r + 4; x++) for (let j = 0; j < 6; j++) back.px(x, top + j, T(St, j === 0 ? 3 : 1));
    for (let j = 0; j < 46; j++) { const hw = Math.round((r + 6) * (1 - j / 46)); for (let i = -hw; i <= hw; i++) back.px(cx + i, top - j, T(E.iron, i > hw * 0.3 ? 2 : 1)); }
    for (let y = top + 30; y < F - 20; y += 60) slit(back, cx + 4, y, 14); };
  const cwTop = 150;
  // the curtain: ashlar in 12 px courses, each course its own run of block lengths; the arris of every course catches the
  // moon, every joint is cut a step under its stone. Wet stones, a step under the dry on the stone's own ramp (and their
  // joints a step under them), lie in knots in the lower half, toward the foot the moat gets at.
  // No joint leaves a block less than 3 px showing beside a tower that stands in front of the wall, the drum, or the
  // wall's west end: that sliver joins its neighbour.
  const towers = [[726, 794], [1000, 1080]], batter = (y) => (y > F - 70 ? Math.round((y - (F - 70)) * 0.25) : 0);   // far() and drum() below
  for (let c = 0; cwTop + c * 12 < F + WL + 2; c++) {
    const y0 = cwTop + c * 12, eb = 1216 - batter(Math.min(F + WL + 1, y0 + 11)), wet = clamp((y0 - 170) / (F - 170), 0, 1), J = [];
    for (let bx = 700 - Math.floor(hash(c, 1, 57) * 30), i = 0; bx < 1260; i++) { J.push([bx, i]); bx += 18 + Math.floor(hash(c, i, 58) * 17); }
    const B = J.filter(([j], n) => n === 0 || !((j > 700 && j < 703) || j > eb - 3 || towers.some(([a, b]) => (j > a - 3 && j < a) || (j > b && j <= b + 3))));
    for (let n = 0; n < B.length; n++) {
      const [bx, i] = B[n], bw = (n + 1 < B.length ? B[n + 1][0] : 1260) - bx, v = hash(c, i, 59), arris = v > 0.55;
      const damp = wet > 0.5 && hash(Math.floor((bx + bw / 2) / 48), c >> 1, 61) < 0.45 * wet * wet && v < 0.7, nick = hash(c, i, 60) < 0.3;
      for (let y = y0; y < Math.min(y0 + 12, F + WL + 2); y++) { const ry = y - y0;
        for (let x = Math.max(700, bx); x < Math.min(1260, bx + bw); x++) {
          const joint = x === bx || ry === 11, shade = !joint && ry > 7 && x > bx + bw - 3 && nick;
          let t = joint ? (damp ? 0 : 1) : ry === 0 && arris && !damp && x > bx + bw * 0.4 ? 3 : damp ? 1 : 2;
          if (y > F - 30) t -= 1; if (y > F + 2) t -= 1; if (shade) t -= 1;
          back.px(x, y, T(St, Math.max(0, t))); } } } }
  for (let x = 700; x < 1260; x++) { const m = Math.floor((x - 700) / 10) % 2 === 0; for (let j = m ? -10 : -2; j < 0; j++) back.px(x, cwTop + j, T(St, j === (m ? -10 : -2) ? 3 : 2)); }
  far(760, 34, 70); far(1040, 40, 40);
  // the gate tower: battered at its foot, three string courses, loops for bows, the banner of the city
  // the drum: coursed ashlar that turns with it (the blocks crowd together toward its edges, but none is cut narrower
  // than 3 px: a thinner one is lost in the turn and joins the next), each block its own value, the arris of every course
  // lit on the moon side, a few spalled corners, rain streaks under the string courses. Wet stones, a step under the dry on
  // the stone's own ramp (their joints a step under them), lie in knots in the lower half, toward the battered foot.
  const drum = (cx, r, R0) => { const blk = (x, rr, c) => Math.floor(Math.asin(clamp((x + 0.5 - cx) / rr, -0.999, 0.999)) / Math.PI * 22 + (c % 2) * 0.5 + hash(c, 0, 91) * 0.4);
    const band = (u) => (u < 0.08 ? -2 : u < 0.25 ? -1 : u < 0.55 ? 0 : u < 0.8 ? 1 : u < 0.93 ? 2 : 1);   // the turn of the drum, west to east
    for (let y = 0; y < F + 40; y++) { const bat = batter(y), rr = r + bat, c = Math.floor(y / 16), ry = y % 16, wet = clamp((y - 130) / (F - 180), 0, 1), cut = new Set();
      for (let x = cx - rr + 1, last = cx - rr; x <= cx + rr; x++) if (blk(x, rr, c) !== blk(x - 1, rr, c) && x - last >= 3 && cx + rr + 1 - x >= 3) { cut.add(x); last = x; }
      // each block takes the turn's band at its middle, so a band's edge always falls on a joint
      const st = [cx - rr, ...[...cut].sort((a, b) => a - b)], en = [...st.slice(1), cx + rr + 1];
      let bi = blk(cx - rr, rr, c), b0 = cx - rr, k = 0;
      for (let x = cx - rr; x <= cx + rr; x++) { if (cut.has(x)) { bi = blk(x, rr, c); b0 = x; k++; }
        const u = ((st[k] + en[k]) / 2 - (cx - rr)) / (2 * rr), joint = cut.has(x) || ry === 15, v = hash(bi, c, 92);
        const damp = u > 0.12 && u < 0.9 && v < 0.66 && wet > 0.5 && hash(bi >> 1, c >> 1, 95) < 0.5 * wet * wet;
        let t = band(u);
        if (joint) t -= damp ? 2 : 1; else if (ry === 0 && u > 0.55 && v > 0.35 && !damp) t += 1; else if (damp) t -= 1;
        const spall = !joint && hash(bi, c, 93) < 0.07 && ry < 4 && x - b0 < 3; if (spall) t -= 1;   // a spalled corner
        if ((y > 59 && y < 59 + 6 + (hash(x >> 2, 1, 94) * 26 | 0)) || (y > 199 && y < 199 + 4 + (hash(x >> 2, 2, 94) * 20 | 0))) if (hash(x >> 2, 3, 94) < 0.22) t -= 1;   // streaks under the string courses
        if (y > F - 50) t -= 1; if (bat) t -= 1;
        const s = clamp(R0 + Math.min(t, 2), 0, 7);   // (never lighter than the old lit band: the back stays under what he walks on)
        back.px(x, y, T(St, s)); } }
    // the string courses: mouldings 3 px deep that turn with the drum (a lit fillet, a roll, its underside: as the atelier
    // lays one) and stand 2 px proud of it, and the shadow each throws on the stone under it
    for (const y0 of [56, 196]) for (let x = cx - r - 2; x <= cx + r + 2; x++) { const t = R0 + band((x - (cx - r - 2)) / (2 * r + 4));
      back.px(x, y0, T(St, clamp(t + 2, 1, 6))); back.px(x, y0 + 1, T(St, clamp(t + 1, 1, 6))); back.px(x, y0 + 2, T(St, clamp(t - 1, 0, 4)));
      if (x >= cx - r && x <= cx + r) back.px(x, y0 + 3, T(St, clamp(t - 2, 0, 3))); }
    for (const [dx, y] of [[-r * 0.4, 100], [r * 0.3, 120], [-r * 0.1, 240]]) slit(back, Math.round(cx + dx), y, 26); };
  drum(1300, 84, 3);
  banner(back, 1040 - 14, 66, 28, 116, E.carpet, { mark: true });   // the city's banner on the far tower, clear of the bridge chains
  // men on the wall: lit loops high up
  for (const [x, y] of [[1300 - 34, 100], [1300 + 25, 120], [760 + 4, 150]]) for (let j = 2; j < 12; j++) { back.px(x, y + j, T(E.flame, 3)); back.px(x + 1, y + j, T(E.flame, 2)); }
  // the gate passage beyond the cut: the far wall of the tunnel, cold and dark, transverse ribs carrying the vault,
  // the fires' brackets on it
  const R8 = GATE.roof * TILE;
  coursed(back, px0, R8, W - px0, F - R8, E.deep, { base: 2, seed: 62, shade: (x, y) => (y < R8 + 24 ? -1 : 0) + (x > W - 60 ? 1 : 0) });
  const LX = px0 + 56, LW = 216, LH = F - R8 - 12;
  for (let x = LX + LW + 40; x < W - 40; x += 120) for (let y = R8; y < F; y++) for (let i = 0; i < 12; i++) back.px(x + i, y, T(E.deep, (i === 11 ? 1 : i < 2 ? 4 : 3) + (y % 12 === 11 ? -1 : 0)));
  greatLeaf(back, LX, F, LW, LH);
  for (let x = px0; x < W; x++) for (let j = 0; j < 8; j++) back.px(x, R8 + j, T(E.deep, j < 4 ? 0 : 1));
  // the moat: black water under the bridge, a thin glint along it, the far walls of the ditch
  for (let x = mx0; x < mx1; x++) { const weed = hash(x >> 3, 5, 66) < 0.3;
    for (let j = 1; j <= 5; j++) if (back.a(x, F + WL - j)) back.px(x, F + WL - j, j < 3 ? T(E.deep, 0) : weed && j < 5 ? T(E.leaf, 1) : T(St, 0));   // the wet line where the water has stood higher
    for (let y = F + WL; y < H; y++) back.px(x, y, (y - F - WL) % 9 === 4 && hash(x >> 4, y, 3) < 0.4 ? T(E.water, 2) : T(E.water, y < F + WL + 3 ? 1 : 0)); }
  for (let x = mx0; x < mx1; x += 7) { const y = F + WL + 6 + ((x >> 3) % 3) * 9; for (let i = 0; i < 4; i++) back.px(x + i, y, T(E.flame, 1)); }

  // ============ tiles: the ground, the bridge, the gatehouse over the passage
  // the road: packed earth with stones, tufts at the verge
  earth(tiles, 0, F, mx0, H - F, { top: F });
  for (let x = 0; x < mx0; x++) { tiles.px(x, F, T(E.grass, 2)); if (hash(x >> 2, 1, 7) < 0.4) tiles.px(x, F + 1, T(E.grass, 1)); }
  for (let x = 20; x < mx0 - 20; x += 37 + Math.floor(hash(x, 2, 7) * 30)) tuft(tiles, x, F, x >> 3);
  for (let x = 90; x < mx0 - 40; x += 160) rock(tiles, x, F + 6, x >> 4);
  // the moat's walls, under the ends of the bridge
  dressed(tiles, mx0, F, 4 * TILE, H - F, St, { base: 3, seed: 63, shade: (x) => (x > mx0 + 4 * TILE - 3 ? 1 : 0) });
  dressed(tiles, mx1 - 4 * TILE, F, W - (mx1 - 4 * TILE), H - F, St, { base: 3, seed: 64 });
  // The pier: the stone the leaf is let down from, standing out into the moat from the gate. Coursed like the moat's
  // walls, a kerb along its top, its nose battered and dark where the leaf's heel turns; and in its flank the crown of
  // a culvert arch, the rest of it drowned: the moat runs through under the road.
  const pr0 = GATE.pier[0] * TILE, pr1 = (GATE.pier[1] + 1) * TILE;
  dressed(tiles, pr0, F, pr1 - pr0, H - F, St, { base: 3, seed: 67, shade: (x) => (x < pr0 + 3 ? -2 : x < pr0 + 8 ? -1 : 0) });
  { const ax = pr0 + 66, ay = F + 37, ar = 22;   // the culvert: voussoirs round a black mouth, its springing under water
    for (let y = F + 4; y < H; y++) for (let x = ax - ar - 6; x <= ax + ar + 6; x++) { const d = Math.hypot(x - ax, y - ay), an = Math.atan2(y - ay, x - ax);
      if (d < ar - 1 || y >= ay) { if (Math.abs(x - ax) < ar - 1) tiles.px(x, y, y >= F + WL ? T(E.water, 0) : T(E.deep, d > ar - 4 && y < ay ? 1 : 0)); continue; }
      if (d < ar + 6) { const v = Math.floor((an + Math.PI) / 0.262), j = Math.abs(((an + Math.PI) / 0.262) % 1) < 0.14; tiles.px(x, y, T(St, j ? 1 : d > ar + 4.5 ? 2 : (v % 2 ? 4 : 3) + (d < ar + 1 ? 1 : 0))); } }
    for (let j = 0; j < 7; j++) for (let i = -3 + (j > 4 ? 1 : 0); i <= 3 - (j > 4 ? 1 : 0); i++) tiles.px(ax + i, ay - ar - 6 + j, T(St, i === 3 || j === 0 ? 5 : i === -3 ? 2 : 4)); }   // its keystone, proud of the ring
  for (const [x0, x1] of [[mx0, mx0 + 4 * TILE], [pr0, W]]) for (let x = x0; x < x1; x++) { tiles.px(x, F, T(St, 6)); tiles.px(x, F + 1, T(St, 5)); }
  // the wet line and the weed on every wall the moat stands against (in knots, never a pixel alone)
  for (const [x0, x1] of [[mx0, mx0 + 4 * TILE], [pr0, mx1]]) for (let x = x0; x < x1; x++) { const wd = hash(x >> 3, 6, 68) < 0.34;
    for (let j = 1; j <= 6; j++) { const y = F + WL - j; if (!tiles.a(x, y) || tiles.get(x, y) === T(E.deep, 0)) continue; tiles.px(x, y, j < 3 ? T(St, 0) : wd && j < 6 ? T(E.leaf, j === 5 ? 2 : 1) : T(St, 1)); }
    for (let y = F + WL; y < H; y++) if (tiles.a(x, y) && tiles.get(x, y) !== T(E.water, 0)) tiles.px(x, y, T(E.water, y < F + WL + 2 ? 2 : (y + (x >> 2)) % 7 === 0 ? 2 : 1)); }
  // the seat of the leaf on the bank: two corbels stepped out of the moat's wall under its nose
  { const cx0 = bx0, cy0 = F + GATE.leaf.T;
    for (let j = 0; j < 7; j++) for (let i = 0; i < 13; i++) tiles.px(cx0 + i, cy0 + j, T(St, j === 0 ? 6 : i === 12 ? 4 : j === 6 ? 1 : 3));
    for (let j = 0; j < 6; j++) for (let i = 0; i < 7 - (j > 3 ? j - 3 : 0); i++) tiles.px(cx0 + i, cy0 + 7 + j, T(St, i === 6 - (j > 3 ? j - 3 : 0) ? 3 : j === 0 ? 1 : 2)); }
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

  // Confiscated goods below the gibbet. The drawbar and load have separate
  // walkable tops. Iron tyres, rope over the seizure crates.
  {
    const w = E.wood, iron = E.iron, b = E.bronze, y = F - 64, x = 23 * TILE;
    const rim = (u, v, r, c, width) => tiles.ellipse(u, v, r, r,
      (i, j, a, d) => a*a + d*d > (1-width/r)**2 ? c : 0);
    tiles.poly([[304,F-32],[383,F-32],[383,F-24],[338,F-24],[304,F-27]],w[1]);
    tiles.rect(304,F-32,64,4,w[3]).hline(304,367,F-32,w[5]);
    for (const u of [311,346,352]) tiles.rect(u,F-32,3,6,iron[2]).rect(u,F-32,2,2,iron[4]);
    tiles.rect(x,y+4,96,38,w[0]);
    for (const [i, length, v] of [[1,23,3],[25,39,2],[65,29,3]]) {
      const u=x+i;
      tiles.rect(u,y+4,length,31,w[v]);
      for (let j=8;j<35;j+=6) {
        tiles.hline(u,u+length-1,y+j,w[1]).hline(u+3,u+length-5,y+j+1,w[v+1]);
      }
      tiles.rect(u+2,y+4,3,31,w[4]).rect(u+length-4,y+4,3,31,w[1]);
      for (let j=0;j<3;j++) tiles.line(u+5,y+32-j,u+length-5,y+9-j,w[j===0?1:4]);
    }
    for (const u of [x+12,x+53,x+76]) {
      tiles.rect(u,y+3,5,34,b[1]).rect(u+1,y+3,2,33,b[4]);
      for (let j=5;j<35;j+=5) tiles.line(u+1,y+j,u+3,y+j+1,b[5]);
    }
    for (const yy of [y,F-30]) {
      tiles.rect(x,yy,96,6,w[1]).rect(x,yy,96,4,w[3]).hline(x,x+95,yy,w[5]);
      for (let u of [x+3,x+25,x+64,x+90]) tiles.rect(u,yy,4,6,iron[2]).rect(u+1,yy+1,2,2,iron[4]);
    }
    // A torn levy pennant, caught under the right-hand cleat (its cloth waves in the game: tools/art/cloth.mjs).
    const red = AR.crimson;
    if (!CLOTH.bare) {
    tiles.poly([[433,y+2],[455,y+2],[453,y+21],[450,y+19],[447,y+27],[443,y+24],[437,y+29]],red[1]);
    tiles.poly([[435,y+3],[448,y+3],[442,y+20],[438,y+25]],red[3]);
    tiles.poly([[449,y+3],[454,y+3],[451,y+18],[448,y+20]],red[2]);
    tiles.line(436,y+5,439,y+22,b[4]).line(439,y+6,451,y+6,b[5]);
    tiles.rect(442,y+11,5,5,b[4]).rect(443,y+10,3,2,b[5]).rect(441,y+16,7,1,b[5]);
    }
    for (const u of [386,446]) {
      const v=F-16;
      for (const [a,d] of [[13,0],[0,13],[9,9],[-9,9]]) {
        tiles.line(u-a,v-d+1,u+a,v+d+1,w[0]).line(u-a,v-d,u+a,v+d,w[3]);
      }
      rim(u,v,16,iron[0],5); rim(u,v,15,iron[3],1); rim(u,v,14,w[3],2);
      tiles.ellipse(u,v,5,5,w[1]).ellipse(u,v,4,4,b[3]).rect(u-2,v-2,4,4,iron[1]).rect(u,v-2,2,2,iron[5]);
    }
  }

  // ============ front: reeds at the verge of the moat, the near jamb at the passage's far end
  for (let x = mx0 - 60; x < mx0; x += 5) { const h = 10 + Math.floor(hash(x, 3, 8) * 14); for (let j = 0; j < h; j++) front.px(x + Math.round(j * 0.15), F + 4 - j, T(E.grass, j > h - 3 ? 3 : 1)); }
  for (let x = W - 24; x < W; x++) for (let y = 6 * TILE; y < F; y++) front.px(x, y, T(St, (x === W - 24 ? 1 : 2) + ((y >> 4) % 2 && x % 16 === 0 ? -1 : 0)));
  return { back, tiles, front, pools: [] };
}

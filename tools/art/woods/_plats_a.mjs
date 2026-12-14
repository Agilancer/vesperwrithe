// ROSTER of the Gallowswood ledges (40: 30 standing, 10 hung; h = rows from the walking line down; the walking row is always quiet bark, wood, stone or turf).
//  A boughs, roots, logs and stumps: oak_bough | birch_limb | forked_branch | root_arch | buttress_root | fallen_log_barked | rotten_log_fungus | hollow_log_slit | stump_sawn | rock_ledge_lichen
//  B stone, bank and bridges: boulder_shelf | riverbank_lip | stepping_stone | slate_slab | plank_bridge | plank_bridge_broken | log_bridge_lashed | mill_beam_banded | mill_flume_walk | mill_wheel_arms
//  C roofs, carts and works: roof_turf | roof_shingle | leanto_boughs | tent_ridge | wagon_wrecked | cart_sacks | stockade_walk | ferry_deck | gibbet_arm | ladder_rungs_deck
//  D hung on rope: rope_bridge | hung_plank | hung_log | rope_swing_seat | wicker_basket | iron_cage_top | hoist_plank | hung_beam | gangplank | lashed_raft
import { mk, rc, idx, hash, BK, WD, GR, LF, EA, ST, IR, WT, WX, VG, OL, cylT, cylBand, tubeI, postI, rope, wrapBand, moss, boards } from './_plats_kit.mjs';

export function partA() {
  const K = [];
  // 1. a thick oak bough: furrowed bark, moss along the top lee, a knot, a blunt twig stub below; the west end a healed scar, the east a snapped stub
  K.push(mk('oak_bough', 'Oak bough, mossed, one end snapped', 20, OL, (img, n, W, T) => {
    cylBand(img, 0, W, 0, 19, BK, 3, { seed: 2, bot: (x) => (x < 3 ? 19 - (3 - x) * 3 : x > W - 4 ? 19 - (x - (W - 4)) * 2 : 19) });
    T((x0, role, t) => { if (role !== 'w' && role !== 'e' && role !== 's') { if (t % 2) moss(img, x0 + 3, 1, 9); if (t % 3 === 1) { rc(img, x0 + 6, 17, 4, 3, (i, j) => idx(BK, j === 0 ? 1.4 : i > 2 ? 2.8 : 1.6)); } if (t % 3 === 2) for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { const e = ((i - 2.5) / 3) ** 2 + ((j - 2) / 2.6) ** 2; if (e < 1) img.px(x0 + 5 + i, 8 + j, e > 0.5 ? idx(BK, i > 2 ? 3 : 1) : idx(BK, 0.2)); } }
      if (role === 'w' || role === 's') for (let j = 3; j < 14; j++) img.px(x0 + 2 + (j % 3 === 0 ? 1 : 0), j, idx(BK, 1.2));       // the old graft scar
      if (role === 'e' || role === 's') { const ex = x0 + 16; for (let j = 1; j < 17; j++) { const k = Math.round(hash(j, 5, 4) * 3); for (let i = 0; i < 4 - k; i++) img.px(ex - 1 - i, j, idx(WD, i === 0 ? 1.8 : 2.9 - (j > 12 ? 0.8 : 0))); } } });
  }));
  // 2. a thin birch limb: pale paper bark, dark lenticel dashes, a curl of peeling at one tile, ends rounded
  K.push(mk('birch_limb', 'Thin birch limb with peeling bark', 12, OL, (img, n, W, T) => {
    cylBand(img, 0, W, 0, 11, ST, 4.6, { seed: 4, fur: 0.1, bot: (x) => (x < 2 ? 11 - (2 - x) * 3 : x > W - 3 ? 11 - (x - (W - 3)) * 3 : 11) });
    T((x0, role, t) => { const a = 2 + (t * 5) % 5, y = 4 + (t * 3) % 4; for (let i = 0; i < 6; i++) { img.px(x0 + a + i, y, idx(BK, i < 1 || i > 4 ? 2.4 : 1.2)); img.px(x0 + a + i, y + 1, idx(ST, 6)); }
      const b = 9 + (t % 2) * 2; if (b < 15) for (let i = 0; i < 4; i++) img.px(x0 + b + i - 1, 6 + (i % 2), idx(BK, 1.6));
      if (t % 3 === 1) for (let i = 0; i < 7; i++) { img.px(x0 + 4 + i, 10, idx(ST, 6 - (i > 4 ? 1 : 0))); img.px(x0 + 4 + i, 11, idx(ST, 2.4)); } });         // a curl of paper hanging from the underside
  }));
  // 3. a long bough with a fork that leaves it below: the lower arm snapped short, a pale cut face; (the fork only on the middle and the single)
  K.push(mk('forked_branch', 'Bough with a lower fork sawn off', 36, OL, (img, n, W, T) => {
    cylBand(img, 0, W, 0, 13, BK, 3, { seed: 7, bot: (x) => (x < 2 ? 13 - (2 - x) * 3 : x > W - 3 ? 13 - (x - (W - 3)) * 3 : 13) });
    T((x0, role, t) => { if (role === 'c' || role === 's') { const fx = (a) => x0 + a; tubeI(img, fx(11), 8, fx(5), 29, 7, BK, 2.8, { k: 2.4, cap: false, minY: 1, f: (x, y, u, tt, tone) => tone - (hash(x >> 1, y >> 2, 3) < 0.15 ? 0.8 : 0) });
        for (let j = 0; j < 3; j++) for (let i = 0; i < 8; i++) { const e = ((i - 3.5) / 4) ** 2; if (e < 1) img.px(fx(1 + i), 28 + j, idx(WD, j === 0 ? 3.2 : j === 1 ? 2.6 : 1.8)); } }
      else if (role === 'm') { rc(img, x0 + 10, 13, 4, 5, (i, j) => idx(BK, j > 3 ? 1.2 : i > 2 ? 2.6 : 1.8)); rc(img, x0 + 10, 17, 4, 1, WD[3]); } });
  }));
  // 4. a root arching over a gap: the bar thick and mossed, each end curving down into a leg that goes into the soil
  K.push(mk('root_arch_span', 'Root arching over a hollow, legs into the soil', 44, OL, (img, n, W, T) => {
    T((x0, role, t) => { const leg = 8, fil = (lx) => (lx < leg ? 32 : Math.round(32 * Math.pow(Math.max(0, 1 - (lx - leg + 1) / 8), 1.7))), yb = (lx) => 11 + (role === 'w' ? fil(lx) : role === 'e' ? fil(15 - lx) : role === 's' ? Math.max(lx < 7 ? 32 : 0, lx > 8 ? 32 : 0) : 0);
      for (let lx = 0; lx < 16; lx++) { const b = yb(lx); for (let j = 0; j < b + 1 && j < 44; j++) { let tn;
          if (j < 12) tn = 3 + cylT(j / 11); else { const edge = j >= b - 1 && b < 43; const side = role === 'e' ? 15 - lx : role === 's' ? Math.min(lx, 15 - lx) : lx; tn = 2.4 + (edge ? 0.7 : side < 2 ? -0.9 : -0.2) + (side > 5 && side < 9 ? 0.5 : 0); if ((lx * 3 + role.length) % 5 === 0 && ((j + lx) % 9) < 6) tn -= 0.8; }
          if (j >= 12 && j < 38 && hash(lx >> 1, j >> 1, t + 3) < 0.07) tn -= 0.6;
          img.px(x0 + lx, j, j >= 40 ? idx(EA, 1.2 + (j === 40 ? 1 : 0) + (hash(lx >> 1, j, t) < 0.3 ? 0.6 : 0)) : j >= 38 ? idx(BK, 1.2) : idx(BK, tn)); } }
      if (role === 'm' || role === 'a' || role === 'c') { if (t % 2) moss(img, x0 + 3, 1, 8); for (const rx of [t % 2 ? 4 : 10]) for (let j = 12; j < 17; j++) img.px(x0 + rx, j, idx(BK, 1.6)); } });
  }));
  // 5. a buttress root flaring out of a great trunk: deep at the trunk end, thinning along its length, furrows following the root
  K.push(mk('buttress_root', 'Buttress root flaring from a trunk', 40, OL, (img, n, W, T) => {
    T((x0, role, t) => { const u = (lx) => Math.max(0, Math.min(1, (13 - lx) / 10)), yb = (lx) => (role === 'w' ? 17 + Math.round(22 * Math.pow(u(lx), 1.6)) : role === 's' ? 12 + Math.round(27 * Math.pow(u(lx), 1.6)) : role === 'e' ? 17 - Math.round(6 * Math.pow(lx / 15, 2)) : 17);
      for (let lx = 0; lx < 16; lx++) { const b = yb(lx); for (let j = 0; j < b; j++) { let tn = 3 + (j < 3 ? 1.4 - j * 0.4 : j > b - 4 ? -1.3 : j > b - 7 ? -0.5 : 0.2) + (lx > 11 ? 0.4 : 0);
          const g = (lx + Math.round(j * 0.08) + t) % 5; if (g === 0 && j > 2 && j < b - 3 && ((j + t * 3) % 12) < 9) tn -= 1; if (hash(lx >> 2, j >> 2, t + 11) < 0.08) tn -= 0.5; img.px(x0 + lx, j, idx(BK, tn)); } }
      if (role !== 'w' && role !== 's' && t % 2) moss(img, x0 + 4, 1, 8); });
  }));
  // 6. a fallen oak, barked, lying on the ground: a broken branch stub, moss in the lee of its top, split ends
  K.push(mk('fallen_log_barked', 'Fallen log, bark on, split ends', 28, OL, (img, n, W, T) => {
    const jag = (j, e) => Math.round(hash(j, e, 4) * 3);
    cylBand(img, 0, W, 0, 27, BK, 2.9, { seed: 3, fur: 0.85, bot: (x) => 27 });
    for (let j = 1; j < 27; j++) { for (let i = 0; i < jag(j, 1); i++) img.px(i, j, 0); for (let i = 0; i < jag(j, 2); i++) img.px(W - 1 - i, j, 0); }
    for (const [x0, east] of [[0, 0], [W - 4, 1]]) for (let j = 1; j < 27; j++) { const k = jag(j, east ? 2 : 1); for (let i = k; i < k + 4; i++) { const x = east ? W - 1 - i : i; img.px(x, j, idx(WD, i === k ? 2.7 : i === k + 3 ? 1.2 : (j % 9 === 4 && i === k + 1) ? 1.4 : 2.0)); } }
    T((x0, role, t) => { if (role !== 'w' && role !== 'e' && role !== 's') { if (t % 2 === 0) moss(img, x0 + 3, 1, 9); if (t % 3 === 2) { rc(img, x0 + 5, 22, 6, 5, (i, j) => idx(BK, j === 0 ? 3 : i > 3 ? 2.6 : 1.4)); rc(img, x0 + 6, 20, 4, 2, WD[3]); } } for (let i = 0; i < 16; i++) { img.px(x0 + i, 26, idx(EA, 1.2)); img.px(x0 + i, 27, idx(EA, 0.6)); } });
  }));
  // 7. a rotten log: the bark shed in patches over punky wood, a bracket fungus shelf, deep moss on its top
  K.push(mk('rotten_log_fungus', 'Rotten log with a bracket fungus', 28, OL, (img, n, W, T) => {
    cylBand(img, 0, W, 0, 27, BK, 2.6, { seed: 8, fur: 0.4 });
    for (let j = 3; j < 26; j++) for (let x = 0; x < W; x++) { const c = hash(x >> 2, j >> 2, 12); if (c < 0.3 && x > 1 && x < W - 2) img.px(x, j, idx(EA, 2.3 + cylT(j / 26) * 0.5 + (hash(x, j, 3) < 0.2 ? -0.5 : 0))); }
    T((x0, role, t) => { if (t % 2 === 1 || role === 's') { const cx = x0 + 3; for (let i = 0; i < 11; i++) { const f = 1 - ((i - 5) / 5.6) ** 2, th = Math.round(4 * Math.sqrt(Math.max(0, f))); for (let j = -th; j <= 1; j++) img.px(cx + i, 15 + j, j === -th ? idx(WX, 1) : j === 1 ? idx(BK, 0.3) : idx(WD, j < -th + 2 ? 3.4 : 2.1)); } }
      if (role !== 'w' && role !== 'e') moss(img, x0 + 2, 1, 11); for (let i = 0; i < 16; i++) { img.px(x0 + i, 26, idx(EA, 1.2)); img.px(x0 + i, 27, idx(EA, 0.6)); } });
    for (let j = 1; j < 27; j++) { img.px(0, j, idx(EA, 3.2)); img.px(1, j, idx(EA, 2.2)); img.px(W - 1, j, idx(EA, 2.2)); img.px(W - 2, j, idx(EA, 3.2)); }
  }));
  // 8. a hollow log: a long split in its flank shows the dark inside, lit lip above, rotted rim below, ribs of bark across it
  K.push(mk('hollow_log_slit', 'Hollow log split along its flank', 32, OL, (img, n, W, T) => {
    cylBand(img, 0, W, 0, 31, BK, 2.7, { seed: 5, fur: 0.5, bot: (x) => (x < 2 ? 31 - (2 - x) * 4 : x > W - 3 ? 31 - (x - (W - 3)) * 4 : 31) });
    T((x0, role, t) => { const a = role === 'w' || role === 's' ? 4 : 0, b = role === 'e' || role === 's' ? 12 : 16;
      for (let x = a; x < b; x++) { const m = Math.min(x - (role === 'w' || role === 's' ? a : -9), (role === 'e' || role === 's' ? b - 1 : 99) - x), h = 8 - (m < 2 ? 2 - m : 0); for (let j = 0; j < h; j++) img.px(x0 + x, 11 + j, idx(LF, j < 2 ? 0 : j < 6 ? 0.4 : 1.2)); img.px(x0 + x, 10, idx(BK, 4)); img.px(x0 + x, 11 + h, idx(BK, 0.3)); img.px(x0 + x, 12 + h, idx(EA, 1.8)); }
      for (let i = 0; i < 3; i++) img.px(x0 + 4 + i + (t % 3) * 3, 18, idx(WD, 1.4)); if (t % 2) moss(img, x0 + 3, 1, 8); for (let i = 0; i < 16; i++) { img.px(x0 + i, 30, idx(EA, 1.2)); img.px(x0 + i, 31, idx(EA, 0.6)); } });
  }));
  // 9. a sawn stump: pale cut top, bark furrows running down, axe notches, roots meeting the soil
  K.push(mk('stump_sawn', 'Sawn stump with axe notches', 34, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { for (let j = 0; j < 31; j++) { const col = (x + 2) % 5, tn = [1.6, 2.6, 3.3, 3.9, 2.3][col] + (hash(x, j >> 3, 3) < 0.15 ? -0.7 : 0); img.px(x, j, j === 0 ? idx(WD, 3.4) : j === 1 ? idx(WD, 2.6) : idx(BK, tn - (j > 26 ? 1.2 : 0))); } }
    T((x0, role, t) => { if (t % 2 === 0 || role === 's') { for (let k = 0; k < 6; k++) { img.px(x0 + 4 + k, 6 + k - (k > 2 ? 1 : 0), idx(BK, 0.2)); img.px(x0 + 5 + k, 6 + k - (k > 2 ? 1 : 0), idx(BK, 0.6)); } }
      for (let i = 0; i < 16; i++) { const rh = 3 + Math.round(hash(i >> 1, t, 6) * 2) + ((role === 'w' && i < 5) || (role === 'e' && i > 10) ? 2 : 0); for (let j = 31 - rh; j < 34; j++) img.px(x0 + i, j, j >= 32 ? idx(EA, 1.0) : j >= 30 ? idx(EA, 1.8) : idx(BK, 1.6 + (i % 4 === 0 ? 0.8 : 0))); } });
  }));
  // 10. a lichened rock ledge: strata of pale and dark grey, lit lip, rosettes of lichen, moss in the joints, a blunt stepped foot
  K.push(mk('rock_ledge_lichen', 'Rock ledge, strata and lichen rosettes', 26, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const foot = 26 - (x < 4 ? 4 - x : 0) - (x > W - 5 ? x - (W - 5) : 0) - ((x >> 3) % 2); for (let j = 0; j < foot; j++) { const band = Math.floor((j + 2) / 7), jt = (j + 2) % 7 === 0; let tn = 3.6 + (band % 2 ? 0.5 : -0.3) + (j === 0 ? 2.4 : j < 3 ? 1 : 0) - (j > foot - 4 ? 1.1 : 0) + (jt ? -1.6 : 0) + (hash(x >> 3, band, 4) < 0.25 ? -0.5 : 0); img.px(x, j, idx(ST, tn)); } }
    T((x0, role, t) => { const cx = x0 + 4 + (t * 5) % 7, cy = 10 + (t * 3) % 8; for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) { const d = Math.hypot(i, j); if (d > 3.2) continue; img.px(cx + i, cy + j, d > 2.2 ? idx(VG, 2) : d < 0.9 ? idx(ST, 1.5) : idx(GR, 2.6 + (i > 0 ? 0.5 : 0))); }
      if (t % 2) moss(img, x0 + 8, 1, 6); for (let i = 0; i < 16; i += 5) for (let j = 0; j < 3; j++) img.px(x0 + i + 1, 6 + j, idx(ST, 0.8)); });
  }));
  return K;
}

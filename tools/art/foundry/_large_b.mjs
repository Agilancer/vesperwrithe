// The Foundry large, part b (roster in _large_a.mjs): the crane ladle, the strickle core, the clapper rack.
import { mk, lg, bell, BELL_PROF, oak, strap, rivet, nut, box, hl, vl, rc, on, contact, bar, line, hook, bigChain, rope, sh1, shade, step, wheel, gear,
  bricks, sandHeap, segArch, metalTone, vn, H, cl, idx, lerp, BZ, I, WD, FB, FL, DP, SD, LM, CH, E, Z, HP, OL } from './_large_kit.mjs';

// ---------------------------------------------------------------- lg_crucible_ladle (hung)
// Seen along its tilting axis: the near arm of the bail comes down from the hook to the near trunnion, where the worm wheel turns the bowl
// in the picture's plane (so its lip, on the left, pours to the left). The worm sits on the wheel's crown on a shaft that runs out right
// through two lugs to a crank: the geared shank. Above: a two-fall chain tackle from a ring at the vault, the lower block and the hook.
const crucibleLadle = () => mk(112, 130, (img) => {
  const cx = 50;
  // the vault ring and the upper block: iron cheeks over a sheave, the two falls of chain to the lower block
  rc(img, cx - 2, 0, 5, 2, I[3]); img.px(cx + 2, 0, I[4]); rc(img, cx - 1, 2, 3, 2, I[2]);
  box(img, cx - 7, 4, 15, 13, I, 2); for (let y = 6; y < 15; y++) for (let x = cx - 5; x < cx + 6; x++) { const d = Math.hypot(x + 0.5 - cx - 0.5, y + 0.5 - 10.5); if (d < 5.2) img.px(x, y, idx(I, d > 4 ? 3 : d < 1.5 ? 1 : 2)); }
  rivet(img, cx - 6, 5); rivet(img, cx + 5, 5); nut(img, cx - 1, 9);
  bigChain(img, cx - 4, 17, 46); bigChain(img, cx + 5, 17, 46, { b: 3 });
  box(img, cx - 7, 46, 15, 10, I, 2); for (let x = cx - 5; x < cx + 6; x++) { const d = Math.abs(x + 0.5 - cx - 0.5); img.px(x, 47, idx(I, d < 4 ? 4 : 3)); } nut(img, cx - 1, 50);
  hook(img, cx + 1, 56, 3, { t: 3, len: 4 });
  // the bowl: a riveted iron shell tapering to its foot, lap seams with rivet rows, the lining's lip of firebrick at the rim, a beak lip
  // on the left; banded across its width like any round thing
  const rimY = 82, footY = 120, rw = 26, fw = 19;
  for (let y = rimY; y <= footY; y++) { const v = (y - rimY) / (footY - rimY), hw = lerp(rw, fw, v * v * 0.6 + v * 0.4), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - x0) / (x1 - x0); let t = 2 + metalTone(u); if (u > 0.84 && u < 0.93) t -= 1; if (y === footY) t = 0; if (y === footY - 1) t -= 1; img.px(x, y, idx(I, cl(t, 0, 4))); } }
  for (const sy of [92, 104]) { const v = (sy - rimY) / (footY - rimY), hw = lerp(rw, fw, v * v * 0.6 + v * 0.4); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { img.px(x, sy, I[1]); img.px(x, sy - 1, step(img.get(x, sy - 1), 1)); }
    for (let x = Math.round(cx - hw) + 3; x < cx + hw - 3; x += 6) rivet(img, x, sy + 1, I, 2); }
  // rust where the slag ran over the rim and down the shell
  for (const [x, l] of [[cx - 18, 9], [cx - 13, 5], [cx + 11, 7]]) for (let j = 0; j < l; j++) { on(img, x, rimY + 1 + j, Z.rust[j < 2 ? 2 : 1]); if (j < l - 2) on(img, x + 1, rimY + 1 + j, Z.rust[1]); }
  // the rim: the iron bead, the lining of firebrick inside it glazed by the heat, the melt's crust just under the lip glowing
  box(img, cx - rw - 1, rimY - 2, 2 * rw + 2, 3, I, 3, { hi: 2 });
  for (let x = cx - rw + 2; x < cx + rw - 2; x++) { img.px(x, rimY - 3, FB[x % 7 === 0 ? 1 : 4]); img.px(x, rimY - 4, x < cx - rw + 4 || x > cx + rw - 5 ? FB[5] : FL[x % 5 === 0 ? 1 : 2]); }
  for (let x = cx - rw + 5; x < cx + rw - 5; x++) { const k = Math.floor((x + 3) / 4); img.px(x, rimY - 5, H(k, 2, 9) > 0.45 ? FL[3] : FL[1]); if (H(x, 5, 9) > 0.78) img.px(x, rimY - 5, FL[4]); }
  // the lip: a beak drawn out on the left, the melt's skin in its throat
  for (let j = 0; j < 5; j++) for (let i = 0; i < 7 - j; i++) img.px(cx - rw - 6 + i + j, rimY - 4 + j, idx(I, 3 + (j === 0 ? 2 : 0) - (i === 0 ? 1 : 0))); img.px(cx - rw - 3, rimY - 5, FL[2]); img.px(cx - rw - 2, rimY - 5, FL[3]);
  // the bail's near arm: a forged strap from the hook's eye down to the trunnion, thickening to a boss there; the eye over the hook
  const ty = 100; for (let y = 62; y < ty; y++) { const w = y < 66 ? 7 : y > ty - 8 ? 6 : 4, x0 = cx - (w >> 1); for (let i = 0; i < w; i++) img.px(x0 + i, y, idx(I, 2 + (i === w - 1 ? 2 : i >= w - 2 ? 1 : 0) - (i === 0 ? 1 : 0))); }
  rc(img, cx - 2, 62, 4, 3, 0); hl(img, cx - 3, 61, 7, I[4]);
  // the worm wheel on the trunnion, face-on, its keyed boss; the worm sitting on its crown; the shaft out through two lugs to the crank
  for (let y = ty - 8; y <= ty + 12; y++) for (let x = cx - 11; x <= cx + 11; x++) if (Math.hypot(x + 0.5 - cx, y + 0.5 - ty - 2) < 10.6) img.px(x, y, I[0]);
  gear(img, cx, ty + 2, 9, { b: 3, teeth: 14, arms: 4, hub: 3 });
  for (let x = cx - 5; x < cx + 6; x++) for (let j = 0; j < 4; j++) { const th = (x + j) % 3 === 0; img.px(x, ty - 11 + j, idx(I, 3 + (j === 0 ? 1 : j === 3 ? -1 : 0) - (th ? 2 : 0))); }
  box(img, cx + 6, ty - 10, 40, 2, I, 3, { hi: 1 });
  for (const lx of [cx + 8, cx + 24]) { box(img, lx, ty - 13, 4, 8, I, 2); nut(img, lx, ty - 6); }
  box(img, cx + 45, ty - 11, 3, 14, I, 3); box(img, cx + 46, ty + 1, 7, 3, WD, 4, { hi: 1 });
  return [[cx - 8, rimY - 5], [cx + 9, rimY - 5]];
}, {});

// ---------------------------------------------------------------- lg_strickle_core
// A bell's core being swept in loam: built of firebrick on an iron core plate and plastered in loam, swept round by a strickle board whose
// edge is cut to the bell's inside; the board clamps to an iron spindle stepped in the floor and held at its head in an arm from an oak post.
// The upper core is freshly swept (smooth, a wet sheen on its lit side), the lower still daubed rough: the work is half done. A fire in the
// core's foot dries it from inside (a bed of coals in a low arch, flames).
const strickleCore = () => mk(134, 92, (img) => {
  // this core's own profile: the inside of a broad, low ring bell (a wide flat-shouldered crown, a short conical waist, a quick flare),
  // nothing like the slender bell on the strickles hung on the wall (sw_strickle)
  const yb = 89, cx = 52, cw = 64, ch = 46, base = yb - 11, ctop = base - ch, bar0 = ctop - 15;
  const LP = [[0, 0.56], [0.05, 0.62], [0.14, 0.65], [0.45, 0.69], [0.7, 0.77], [0.86, 0.88], [1, 1]];
  const hwAt = (v) => { v = cl(v, 0, 1); const P = LP; for (let k = 0; k + 1 < P.length; k++) { const [a, p] = P[k], [c, q] = P[k + 1]; if (v <= c) return (cw / 2) * lerp(p, q, (v - a) / (c - a)); } return cw / 2; };
  // the bridge that holds the spindle's head: two oak posts in iron floor shoes, a crossbar pinned across them with iron dogs
  for (const [px, s] of [[6, 1], [108, 2]]) { oak(img, px, bar0 + 6, 7, yb - bar0 - 6, { b: 3, seed: 72 + s, vert: true, top: false }); box(img, px - 1, yb - 5, 9, 6, I, 2, { hi: 1 }); nut(img, px + 2, yb - 4); contact(img, px - 1, px + 7, yb + 1, { run: 2 });
    for (const dy of [3, 7]) { img.px(px + (s === 1 ? 6 : 0), bar0 + dy, I[4]); img.px(px + (s === 1 ? 7 : -1), bar0 + dy, I[3]); img.px(px + (s === 1 ? 7 : -1), bar0 + dy + 1, I[2]); } }
  oak(img, 2, bar0, 120, 8, { b: 3, seed: 73, knots: 1 });
  box(img, cx - 6, bar0 + 7, 13, 3, I, 2); nut(img, cx - 5, bar0 + 2); nut(img, cx + 3, bar0 + 2);
  // the spindle: iron, from the bearing plate under the crossbar down through the core to the floor socket
  for (let y = bar0 + 10; y < yb + 1; y++) for (let x = cx - 1; x < cx + 2; x++) img.px(x, y, idx(I, 3 + (x === cx + 1 ? 1 : x === cx - 1 ? -1 : 0)));
  box(img, cx - 3, yb - 2, 7, 3, I, 2, { hi: 1 });
  // the strickle board (behind the core): a straight-edged oak board whose inner edge is cut to the bell's inside and rides the loam; its
  // head is clamped to the spindle by an iron arm and a collar
  const bTop = ctop - 7, outer = Math.round(cx - cw / 2 - 7);
  for (let y = bTop; y <= base; y++) { const v = (y - ctop) / ch, edge = y < ctop ? cx - 1 : Math.round(cx - hwAt(v)) - 1;
    for (let x = outer; x < edge; x++) { let t = 3 + (y === bTop ? 2 : 0) + (x === outer ? -1 : 0) + (x >= edge - 2 && y >= ctop ? 1 : 0); if ((x - outer) % 5 === 3 && H(x, y >> 3, 5) > 0.45) t -= 1; img.px(x, y, idx(WD, t)); } }
  box(img, cx - 24, bTop + 2, 24, 3, I, 2); box(img, cx - 3, bTop, 7, 7, I, 2); nut(img, cx - 2, bTop + 2); rivet(img, cx - 22, bTop + 2); rivet(img, outer + 1, bTop + 8); rivet(img, outer + 1, base - 6);
  // the core: loam on a firebrick body, its profile the bell's inside; swept smooth above (a faint sweep line every few rows on the lit side,
  // a wet sheen right of the spindle), daubed below (lumps of loam pressed on, not yet swept)
  const daub = base - Math.round(ch * 0.34);
  for (let y = ctop; y <= base; y++) { const v = (y - ctop) / ch, hw = hwAt(v), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { if (x >= cx - 1 && x < cx + 2 && y < ctop + 2) continue; const u = (x + 0.5 - x0) / (x1 - x0); let t = 3 + (u < 0.1 ? -2 : u < 0.34 ? -1 : u < 0.62 ? 0 : u < 0.86 ? 1 : 0);
      if (y === ctop) t += 1; if (x === x0) t = 0;
      if (y < daub) { if ((y - ctop) % 7 === 5 && u > 0.45 && u < 0.92 && H(x >> 2, y, 3) > 0.3) t -= 1; if (u > 0.68 && u < 0.8 && y > ctop + 3 && y < daub - 4) t += 1; }
      else { const lump = vn(x * 0.45, y * 0.6, 77); if (lump > 0.62) t += u > 0.5 ? 1 : 0; else if (lump < 0.3) t -= 1; if (y === daub) t -= 1; }
      img.px(x, y, idx(LM, cl(t, 0, 4))); } }
  // the core plate: iron, its lugs, on two courses of firebrick
  box(img, cx - cw / 2 - 4, base + 1, cw + 8, 3, I, 2, { hi: 1 }); for (const lx of [cx - cw / 2 - 6, cx + cw / 2 + 4]) box(img, lx, base, 3, 4, I, 3);
  bricks(img, cx - cw / 2 - 2, base + 4, cw + 4, yb - base - 4 + 1, { seed: 6, b: 2.4 }); contact(img, cx - cw / 2 - 4, cx + cw / 2 + 4, yb + 1, { run: 4 });
  // the drying fire: a low arch in the core's foot over an iron ember grate 14 px wide, a bed of dark coals on its bars (the flames light
  // them; nothing in the bitmap glows)
  const fx = cx + 13, inside = segArch(img, fx, base - 1, 9, 3, 3, { R: LM, b: 2 }); for (let y = base - 9; y <= base + 6; y++) for (let x = fx - 9; x <= fx + 9; x++) if ((y > base - 1 && y <= base + 6 && x > fx - 9 && x < fx + 9) || inside(x, y)) img.px(x, y, DP[0]);
  for (let x = fx - 7; x <= fx + 6; x++) { const q = H(x >> 1, 3, 61); img.px(x, base + 3, q > 0.6 ? CH[3] : CH[2]); img.px(x, base + 4, q > 0.3 ? CH[1] : E.firestone[2]); img.px(x, base + 5, (x - fx) % 3 === 0 ? DP[0] : I[3]); img.px(x, base + 6, I[1]); }
  for (const x of [fx - 5, fx - 1, fx + 3]) img.px(x, base + 2, CH[2]);
  // the loam tub by the right post: staves and iron hoops, loam heaped in it with straw ends showing, a trowel stuck in
  const tx = 88, tw = 17, tt = yb - 17; for (let y = tt; y <= yb; y++) { const sw = Math.round((y - tt) * 0.06); for (let x = tx + sw; x < tx + tw - sw; x++) { const u = (x - tx - sw) / (tw - 2 * sw), st = (x - tx) % 4 === 0; img.px(x, y, idx(WD, 3 + Math.round(metalTone(u) * 0.5) - (st ? 1 : 0) + (y === tt ? 1 : 0))); } }
  for (const hy of [tt + 3, yb - 3]) strap(img, tx, hy, tw, 2, { b: 2 });
  sandHeap(img, tx + 1, tx + tw - 2, tt - 1, 6, { R: LM, b: 3, seed: 4 });
  for (const [x, y, l] of [[tx + 4, tt - 4, 3], [tx + 11, tt - 3, 4]]) for (let k = 0; k < l; k++) img.px(x + k, y - (k >> 1), Z.ragB[3]);
  bar(img, tx + 12, tt - 3, tx + 16, tt - 14, 2, WD, 4); box(img, tx + 9, tt - 3, 5, 3, I, 3, { hi: 1 });
  contact(img, tx, tx + tw, yb + 1, { run: 2 });
  return [[fx - 5, base + 2], [fx, base + 2], [fx + 5, base + 2]];
}, {});

// ---------------------------------------------------------------- lg_clapper_rack
// a clapper hung by its crown staple from a pin: the staple (a loop), the shank tapering down, the BALL (an egg, widest below its middle)
// with the flats worn bright where it struck the bell on both sides, the flight (the tail under the ball) with its knob. L its length
function clapper(img, x, y, L, o = {}) { const sw = Math.max(1, Math.round(L / 30)), bw = Math.round(L * (o.ball ?? 0.15)), by = y + Math.round(L * (o.at ?? 0.64)), bh = Math.round(bw * 1.4);
  // the staple
  for (let j = 0; j < 6; j++) for (let i = -3; i <= 3; i++) { const d = Math.hypot(i / 3.2, (j - 2.6) / 3); if (d > 1 || (d < 0.52 && j > 1 && j < 5)) continue; img.px(x + i, y + j, idx(I, 3 + (i > 0 && j < 3 ? 1 : 0) - (i < -1 ? 1 : 0))); }
  // the shank, thickening down to the ball
  for (let yy = y + 6; yy < by - bh / 2; yy++) { const v = (yy - y) / (by - y), w = Math.round(sw + v * 1.5); for (let i = 0; i < w + 1; i++) img.px(x - (w >> 1) + i, yy, idx(I, 3 + (i === w ? 1 : i === 0 ? -1 : 0))); }
  // the ball: banded, the strike flats on both sides lit
  for (let yy = Math.round(by - bh / 2); yy <= Math.round(by + bh / 2); yy++) { const v = (yy - by) / (bh / 2), hw = (bw / 2) * Math.sqrt(Math.max(0, 1 - v * v)) * (v > 0 ? 1 : 0.92); const x0 = Math.round(x - hw), x1 = Math.round(x + hw);
    for (let xx = x0; xx <= x1; xx++) { const u = (xx - x0 + 0.5) / (x1 - x0 + 1); let t = 3 + metalTone(u); const flat = Math.abs(v) < 0.42 && (xx === x0 || xx === x1); if (flat) t = xx === x1 ? 5 : 3; img.px(xx, yy, idx(I, cl(t, 0, 5))); } }
  // the flight and its knob
  const fy0 = Math.round(by + bh / 2) + 1, fl = Math.round(L * (o.flight ?? 0.18)); for (let yy = fy0; yy < fy0 + fl; yy++) { const w = 2; img.px(x, yy, I[2]); img.px(x + 1, yy, I[3]); void w; }
  rc(img, x - 1, fy0 + fl, 3, 2, I[3]); img.px(x + 1, fy0 + fl, I[4]);
  return fy0 + fl + 2; }
const clapperRack = () => mk(128, 100, (img) => {
  const yb = 97, rail = 7;
  // the frame: two posts on splayed feet, the top rail lapped over them, a brace at each foot; a lower rail the long clappers rest against
  for (const [px, s] of [[9, 1], [112, 2]]) { oak(img, px - 7, yb - 6, 21, 7, { b: 2, seed: 80 + s }); contact(img, px - 7, px + 13, yb + 1, { run: 3 }); oak(img, px, rail + 6, 7, yb - rail - 12, { b: 3, seed: 82 + s, vert: true });
    bar(img, px - 5, yb - 7, px, yb - 22, 2, WD, 3); bar(img, px + 11, yb - 7, px + 6, yb - 22, 2, WD, 3); }
  oak(img, 3, rail, 122, 9, { b: 3, seed: 85, knots: 2 }); for (const px of [9, 112]) { nut(img, px + 2, rail + 3); }
  // the pins (iron, through the rail), the clappers on them at uneven spacing and lengths; one pin holds only its leather baldric
  const set = [[27, 78, {}], [49, 58, { ball: 0.17 }], [66, 44, { ball: 0.2, at: 0.6 }], [97, 30, { ball: 0.24, at: 0.58, flight: 0.14 }]];
  for (const [x, L, o] of set) { rc(img, x - 1, rail + 7, 3, 3, I[2]); img.px(x + 1, rail + 7, I[4]); clapper(img, x, rail + 9, L, o); }
  // the empty pin's coil: the hemp lashing that slung its clapper, coiled and hung on the pin (two turns showing, the lay twisting across
  // each, lit on the right), its tail wrapped three times round the coil's head and the end hanging out with its whipping
  const bx0 = 81, R = Z.ragB, ccy = rail + 22; rc(img, bx0 - 1, rail + 7, 3, 3, I[2]); img.px(bx0 + 1, rail + 7, I[4]);
  for (const [k, rx, ry, dx, dy] of [[0, 8, 12, 0, 0], [1, 6.5, 10, 1, 1]]) for (let y = ccy - 13; y <= ccy + 13; y++) for (let x = bx0 - 9; x <= bx0 + 9; x++) {
    const ex = (x + 0.5 - bx0 - dx) / rx, ey = (y + 0.5 - ccy - dy) / ry, d = Math.hypot(ex, ey); if (d > 1 || d < (k ? 0.66 : 0.76)) continue;
    const lay = (x + y + k) % 3 === 0, lit = ex > 0.35 ? 1 : ex < -0.5 ? -1 : 0; img.px(x, y, R[cl(2 + lit - (lay ? 1 : 0) - (k ? 1 : 0) - (d > 0.95 && ey > 0.3 ? 1 : 0), 0, 3)]); }
  for (let j = 0; j < 3; j++) for (let x = bx0 - 3; x <= bx0 + 3; x++) img.px(x, rail + 11 + j * 2, R[x > bx0 ? 3 : 2]), img.px(x, rail + 12 + j * 2, R[0]);
  for (let y = ccy + 10; y < ccy + 17; y++) { img.px(bx0 + 3, y, R[(y & 1) ? 2 : 1]); img.px(bx0 + 4, y, R[(y & 1) ? 3 : 2]); } hl(img, bx0 + 3, ccy + 15, 2, HP.leather[3]);
}, {});

export const ITEMS = [
  lg('lg_crucible_ladle', 'A crane ladle hung from a two-fall chain tackle: the vault ring and the upper block over its sheave, two falls of chain, the lower block and the hook; the bail\'s near arm forged down to the trunnion where the worm wheel turns the bowl, the worm on its crown and the geared shank out through two lugs to a crank; a riveted iron bowl with its lap seams, firebrick lining and beak lip, slag-rusted, the melt glowing under the rim (flames)', 'ceil', crucibleLadle),
  lg('lg_strickle_core', 'A bell\'s core half swept in loam: an iron spindle stepped in the floor and held at its head under a crossbar pinned across two oak posts in iron shoes, the strickle board cut to this bell\'s own inside (a broad, low ring bell) clamped to it, the core smooth and wet above and still daubed below, on its iron plate and firebrick; the drying fire on a 14 px ember grate in a low arch in its foot (three flames, nothing baked); a loam tub with straw and a trowel', 'floor', strickleCore),
  lg('lg_clapper_rack', 'An oak rack of bell clappers on iron pins, four sizes (crown staple, shank, ball with its flats worn bright where it struck, flight and knob); one pin holds only the hemp lashing that slung its clapper, coiled and hung there: its clapper has gone to the new bell', 'floor', clapperRack),
];

// Thorn Conservatory extras, part d: the briar that got in, as wall pieces (each a different growth, set over a bar, a pane, the brick:
// the surfaces carry no canes of their own) and the one clean mark on the furred glass.
//   ex_cane_rising   a cane up out of a crack at the wall's foot, rising springy and then bowing over to hang its tip (96 tall)
//   ex_cane_branch   a cane running up the wall on a slant, throwing two laterals and a short spur, crossing itself once (92 wide)
//   ex_cane_snapped  a cane come over from above, snapped where it bent: the stump on, its broken length hanging by a strip of bark (80 tall)
//   ex_wiped_glass   a fan wiped clean on an algae-furred pane by a gardener's cloth: clear glass, the film pushed into a ridge at its rim
// The canes follow the set's one rule: grown from a root or a break, tapering 3 -> 1 px, curvature changing along the way, bark and rot in
// the shade with rot's top only as broken crests up-right, hooked 2 px thorns at uneven gaps; no brighter than the glazing bars.
import { D, H, hl, rc, idx, grow, growPath, branchOf, hip, BK, RT, RB, DT, EA, LF, GR, VG, MS } from './_extras_kit.mjs';

const UP = -Math.PI / 2;
// the crack a cane comes out of: a dark split in the mortar with a lit lip, crumbs under it
function crack(img, x, y, w) { for (let i = 0; i < w; i++) { img.px(x + i, y, EA[0]); if (i > 0 && i < w - 1) img.px(x + i, y + 1, EA[1]); } img.px(x + w - 1, y - 1, EA[3]); img.px(x + w - 2, y - 1, EA[2]);
  rc(img, x + 1, y + 3, 2, 1, DT[1]); img.px(x + w - 2, y + 2, DT[2]); }

// ---- 1. rising, then bowing over: from a crack at the foot, a springy rise up and east, the head arching over and the tip hanging west of
// it; a lateral thrown low, a dead spur; two hips under the arch
const rising = D('ex_cane_rising', 'Briar cane rising from a crack and bowing over', 'wall', 46, 96, (img) => {
  crack(img, 4, 93, 8);
  const main = grow(img, growPath(8, 92, UP - 0.16, 124, 1, { c1: 0.1, c2: 1.02, p: 1.9, seed: 3, wander: 0.1 }), { w0: 3.2, seed: 3, gap: 7, leaves: 9, leafFrom: 0.45 });
  grow(img, branchOf(main, 30, -0.7, 34, -1, { c1: 0.05, c2: 0.55, p: 1.8, seed: 5 }), { w0: 2, seed: 5, gap: 6, leaves: 8, leafFrom: 0.5 });
  grow(img, branchOf(main, 58, 0.8, 10, 1, { c2: 0.1, seed: 6, wander: 0 }), { w0: 1.6, seed: 6, thorns: false, tip: false });
  const end = main[main.length - 1], top = main.reduce((a, b) => (b.y < a.y ? b : a), main[0]);
  hip(img, Math.round((top.x + end.x) / 2) - 1, Math.round(top.y) + 5); hip(img, Math.round(end.x) + 2, Math.round(end.y) - 8);
});

// ---- 2. branching up a slant: a cane from the wall's foot at the west running up east at a low slant, its laterals off the top, one bowing
// back over the main so they cross, a short spur under; leaves on the young growth only
const branch = D('ex_cane_branch', 'Briar cane branching up the wall', 'wall', 92, 60, (img) => {
  const main = grow(img, growPath(3, 57, -0.62, 100, 1, { c1: -0.12, c2: 0.38, p: 2, seed: 11, wander: 0.14 }), { w0: 3, seed: 11, gap: 7, leaves: 10, leafFrom: 0.55 });
  grow(img, branchOf(main, 26, -0.75, 40, -1, { c1: 0.04, c2: 0.5, p: 2, seed: 12 }), { w0: 2.2, seed: 12, gap: 6, leaves: 8, leafFrom: 0.45 });
  grow(img, branchOf(main, 52, -0.9, 30, 1, { c1: 0.2, c2: 0.7, p: 1.6, seed: 13 }), { w0: 2, seed: 13, gap: 5, leaves: 7, leafFrom: 0.4 });
  grow(img, branchOf(main, 40, 0.9, 12, 1, { c2: 0.2, seed: 14 }), { w0: 1.6, seed: 14, gap: 4 });
  const end = main[main.length - 1]; hip(img, Math.round(end.x) - 4, Math.round(end.y) + 3);
});

// ---- 3. snapped: a cane over the top from the west, bending down under its weight and snapped at the bend; the stump goes on a little,
// the broken length hangs from a strip of torn bark, kinked where it hit the wall, its broken end splintered (no tip)
const snapped = D('ex_cane_snapped', 'Briar cane snapped and hanging', 'wall', 40, 80, (img) => {
  const over = grow(img, growPath(0, 4, -0.1, 30, 1, { c1: 0.1, c2: 0.3, p: 1.6, seed: 21, wander: 0.06 }), { w0: 3, seed: 21, gap: 7, tip: false });
  const s = over[over.length - 1], sx = Math.round(s.x), sy = Math.round(s.y);
  // the stump: on a few px past the bend, its end splintered (the pale wood inside showing in a lit cluster, a sliver standing off it)
  const st = grow(img, growPath(sx, sy, -0.25, 6, -1, { c2: 0.1, seed: 22, wander: 0 }), { w0: 2.6, w1: 2.2, seed: 22, thorns: false, tip: false }), se = st[st.length - 1];
  const tx = Math.round(se.x), ty = Math.round(se.y); rc(img, tx + 1, ty - 1, 2, 2, DT[2]); img.px(tx + 2, ty - 1, DT[3]); img.px(tx + 3, ty - 2, RB[2]); img.px(tx + 1, ty + 1, RB[1]);
  // the torn strip of bark it hangs by, and the hanging length: down, kinked where it struck, swinging back; its top torn pale too
  rc(img, sx + 1, sy + 2, 1, 3, RB[1]); img.px(sx + 2, sy + 3, RB[2]); img.px(sx + 1, sy + 5, BK[2]);
  const hang = grow(img, growPath(sx + 1, sy + 6, Math.PI / 2 - 0.1, 68, -1, { c1: 0.02, c2: 0.04, p: 1.5, seed: 23, wander: 0.05, kink: [[24, 0.35], [44, -0.42]] }), { w0: 2.8, w1: 1.6, tp: 1.6, seed: 23, gap: 7, tip: false, leaves: 14, leafFrom: 0.3, leafB: 1 });
  rc(img, sx + 1, sy + 6, 2, 1, DT[2]); img.px(sx + 3, sy + 6, RB[2]);
  const e = hang[hang.length - 1], ex = Math.round(e.x), ey = Math.round(e.y);
  img.px(ex - 1, ey + 1, RB[2]); img.px(ex + 1, ey + 1, RB[1]); img.px(ex, ey + 2, RB[2]);
  grow(img, branchOf(hang, 34, -0.7, 12, 1, { c2: 0.4, seed: 24 }), { w0: 1.6, seed: 24, gap: 5 });
});

// ---- 4. a fan wiped clean: from the pane's foot at the west, the cloth swept up and over east; inside it clear glass (dark, lifting to the
// moon at the upper right, the cloth's drag left as two broken arcs of thin film); the film it pushed lies in a broken ridge at the
// fan's rim and in a heap at the stroke's end. No outline: a change of value in the film, nothing drawn round it.
const wiped = D('ex_wiped_glass', 'Algae wiped clean in a fan on a pane', 'wall', 16, 22, (img) => { const px0 = 0.5, py0 = 21.5, R0 = 5, R1 = 13.2;
  for (let y = 0; y < 22; y++) for (let x = 0; x < 16; x++) { const dx = x + 0.5 - px0, dy = y + 0.5 - py0, r = Math.hypot(dx, dy), a = Math.atan2(-dy, dx);
    if (a < 0.08 || a > 1.5) continue; const rim = R1 - 0.7 * Math.sin(a * 4 + 1);
    if (r < R0 - 1 || r > rim + 2) continue;
    // the inner edge: the film a step thicker where the cloth turned
    if (r < R0) { if (a > 0.3 && a < 1.3) img.px(x, y, GR[2]); continue; }
    // the ridge of pushed film at the rim: two rows, the outer one lit in clusters where it faces up-right, broken once
    if (r > rim) { if (Math.abs(a - 1.05) < 0.08) continue; const out = r > rim + 1; img.px(x, y, out ? (a > 0.35 && a < 0.95 && Math.floor(a * 9) % 3 !== 0 ? VG[2] : VG[1]) : GR[3]); continue; }
    // clear glass, dark; a hard reflection streak up-right across it; a drag arc of thin film left by the cloth
    const d = x - (21 - y) * 0.7, streak = d > -1 && d < 1.6, drag = Math.abs(r - 9.4) < 0.55 && a > 0.45 && a < 1.2;
    img.px(x, y, drag ? GR[1] : streak ? (d > 0.4 ? LF[3] : LF[2]) : LF[1]); }
}, { ol: false });

export const ITEMS = [rising, branch, snapped, wiped];

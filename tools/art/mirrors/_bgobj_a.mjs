// Gallery of Mirrors background objects (13; alpha, foot at bottom centre, a step darker than what he can touch). ROSTER:
//   A  mib_great_mirror       the great plate mirror in its silver frame, plates clipped, one star-cracked, a cresting of scrolls and the castle's bell
//   A  mib_bridge_arch        the crumbling bridge from its abutment on the bank: one whole span, the next snapped at its springer, the deck cracked (the arch of par_sil_broken_span)
//   A  mib_maze_corner        a corner of the mirror maze: a partition run of framed glass, each pane holding frames in frames, one shattered; an end turned to us
//   A  mib_pier_glasses       the PAIR of pier glasses on their consoles between two window reveals (the pier glass of par_pier_glasses)
//   A  mib_veiled_mirror      a tall mirror on its plinth hung with black crape from three nails, one corner slipped to show the glass
//   B  mib_lowered_chandelier the crystal chandelier let down on its rope nearly to the floor, the slack coiled beside it (the chandelier of par_sil_chandeliers)
//   B  mib_infinity_alcove    an alcove lined with glass, its arches repeating inward into the dark
//   B  mib_silvering_front    the silvering workshop's front: a stone ground floor, a door (42 x 72), a window of plates, a clerestory of panes, its sign a glass
//   B  mib_curio_cabinet      the lacquer cabinet of curiosities standing open (the cabinet of par_lacquer_hall)
//   C  mib_mirror_shutters    a tall night window whose shutters are faced with glass, folded open against the reveal
//   C  mib_mirror_dome        the dome of mirror glass on its drum of columns (the dome of par_sil_mirror_dome)
//   C  mib_glass_bell         the device: a bell of glass hung in a silver frame on a stepped base
//   C  mib_empty_frame        the Reflection's great empty frame, cracked (the frame of par_empty_frame_room)
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, pn, pmod, NI, SV, LQ, MG, ST, CR, Dp, frame, mirror, inside, PROF, lathe, profile, bellRows, cscroll, shell, ghostWindows, ghostNest, partition, bridge, crape, pierGlass, starCrack } = K;

// a lacquer plinth under a standing thing: a moulded base with a silver fillet, its top lit
function plinth(T, cx, yb, w, h) { for (let j = 0; j < h; j++) { const ov = j < 2 ? 0 : j < 4 ? 2 : 3; for (let x = Math.round(cx - w / 2 - ov); x < cx + w / 2 + ov; x++) T.px(x, yb - h + 1 + j, j === 2 ? at(SV, 4) : j === 3 ? at(SV, 2) : at(LQ, j === 0 ? 4 : j === h - 1 ? 1 : 2 + (x > cx + w / 2 - 2 ? 1 : 0))); } }

const greatMirror = () => mk(196, 340, (T, W, H) => { const cx = 98, yb = H - 1;
  plinth(T, cx, yb, 160, 14);
  const sh = { x: cx - 64, y: 84, w: 128, h: yb - 14 - 10 - 84, head: 'seg', rise: 18 };
  mirror(T, sh, { ghost: ghostWindows({ pitch: 60, ww: 26, wt: 110, wb: 250, fy: 290, phase: 12 }), plates: [2, 4], clips: true, fox: 0.55, cracks: [[cx + 22, 168, 26, 11]], lost: [[sh.x + 16, sh.y + sh.h - 24, 6], [sh.x + sh.w - 22, sh.y + sh.h - 14, 4]], seed: 5, sheenX: 0.35, sheenLen: 0.6 });
  frame(T, sh, { prof: PROF.silver, b: 4, seed: 5 });
  // the cresting: scrolls up from the frame's shoulders to a plinth, the castle's bell on it under a yoke
  const ty = sh.y - 9; for (const s of [-1, 1]) { cscroll(T, cx + s * 14, ty - 8, cx + s * 40, ty - 26, cx + s * 58, ty + 10, { b: 3, curl: 5, w: 4 }); cscroll(T, cx + s * 10, ty - 2, cx + s * 22, ty + 2, cx + s * 30, ty - 6, { b: 3, curl: 3 }); }
  T.rect(cx - 16, ty - 8, 32, 8, at(SV, 3)); T.rect(cx - 16, ty - 8, 32, 2, at(SV, 5)); T.rect(cx + 12, ty - 8, 4, 8, at(SV, 4));
  lathe(T, cx, ty - 48, bellRows(36, 30), { R: SV, b: 3 }); for (const s of [-1, 1]) T.path([[cx + s * 18, ty - 9], [cx + s * 20, ty - 40], [cx + s * 8, ty - 56]], 3, at(SV, s > 0 ? 5 : 3)); T.rect(cx - 2, ty - 62, 4, 8, at(SV, 4)); shell(T, cx, ty - 60, 6, { b: 4, ribs: 5 });
});

const bridgeArch = () => mk(284, 300, (T, W, H) => { const yd = 58, yb = H - 1;
  // the bank and its ABUTMENT on the left (a broad battered pier on angular rock), one whole SPAN to the river pier, then the NEXT span's springer snapped off
  // (its ring ragged, two voussoirs hanging), the deck cracked through near the break, the balustrade gapped
  for (let y = 150; y <= yb; y++) { const xr = Math.round(10 + (y - 150) * 0.32 + (Math.floor(y / 12) % 2) * 4); for (let x = 0; x < xr; x++) T.px(x, y, at(ST, 2 + (x > xr - 3 ? 2 : 0) + ((y + Math.floor(x / 9) * 5) % 14 === 0 ? 1 : 0))); }
  bridge(T, [[0, 40], [176, 28], [348, 26]], yd, 150, 54, H, { broken: [[246, 420]], seed: 9, lost: [[92, 110]] });
  for (const [vx, vy, a] of [[236, 104, 0.3], [243, 112, 0.55]]) { const ca = Math.cos(a), sa = Math.sin(a); for (let j = 0; j < 11; j++) for (let k = 0; k < 7; k++) { const X = Math.round(vx + k * ca - j * sa), Y = Math.round(vy + k * sa + j * ca); T.px(X, Y, at(ST, (k === 6 || j === 0 ? 5 : 3) - (j === 10 ? 1 : 0))); } }
  // the crack: from the deck's top down through the spandrel to the ring (dark, with its lit lip on the right), 2 px
  { let x = 226, y = yd; const steps = [[1, 5], [-2, 6], [2, 7], [-1, 6], [2, 8], [1, 7]]; for (const [dx, dy] of steps) { for (let j = 0; j < dy; j++) { const X = Math.round(x + dx * j / dy); if (T.a(X, y + j)) { T.px(X, y + j, Dp[0]); T.px(X + 1, y + j, at(ST, 5)); } } x += dx; y += dy; } }
});

const mazeCorner = () => mk(252, 214, (T, W, H) => { const yb = H - 1, yTop = 40;
  // the end of a partition turned to us: its post and the glass's edge, green-black, between two silver stiles
  for (let y = yTop - 4; y < yb; y++) { for (let k = 0; k < 14; k++) T.px(8 + k, y, k < 3 || k > 10 ? at(SV, k === 13 || k === 2 ? 5 : 3) : at(MG, k === 6 ? 4 : 2)); }
  lathe(T, 15, yTop - 16, profile([[1, 1, 1], [2, 2, 3], [5, 4, 4, 2], [3, 3, 2], [2, 4, 5]]), { R: SV, b: 3 }); plinth(T, 15, yb, 18, 14);
  partition(T, 30, yTop, yb, [64, 52, 80], { b: 3, broken: [0, 1, 0], cracks: [[86, 120, 14, 8], 0, [200, 98, 18, 9]] });
  // the broken panel kept its lower glass: snapped off along a jagged line at mid-height (no opening to the floor, so it never reads as a door)
  { const sh = { x: 108, y: yTop + 6, w: 48, h: yb - 14 - yTop - 10 }, top = (x) => yTop + 74 + Math.round(Math.abs(((x - 108) * 7) % 23 - 11) * 1.4) + (x > 140 ? 10 : 0);
    T.clip((x, y) => y >= top(x), () => mirror(T, sh, { fox: 0.4, seed: 88, sheenX: 0.5, sheenLen: 0.6, b: 3, ghost: ghostNest(sh, { q: 0.7, n: 5 }) }));
    for (let x = sh.x; x < sh.x + sh.w; x++) { T.px(x, top(x), at(MG, 7)); T.px(x, top(x) + 1, at(MG, 5)); } }
});

const pierGlassesObj = () => mk(206, 268, (T, W, H) => { const yb = H - 1, yT = 12;
  // the brief's PAIR: two pier glasses on their consoles, unlike (shell and bell crestings, clock and urn), on the pier between two tall window reveals
  for (const [x0, side] of [[0, -1], [W - 20, 1]]) { const gx = side < 0 ? x0 : x0 + 14, rx = side < 0 ? x0 + 6 : x0 + 6, ax = side < 0 ? x0 + 14 : x0;
    for (let y = yT + 10; y <= yb; y++) { for (let k = 0; k < 6; k++) T.px(gx + k, y, pmod(y - yT, 28) < 3 || k === (side < 0 ? 5 : 0) ? at(LQ, 2) : at(NI, (y - yT) / (yb - yT) < 0.4 ? 2 : 3));
      for (let k = 0; k < 8; k++) { const e = Math.min(k, 7 - k, Math.abs(pmod(y - yT - 30, 70) - 35)); T.px(rx + k, y, at(LQ, e === 0 ? (k === 7 ? 4 : 1) : e === 1 ? 3 : 2)); }
      for (let k = 0; k < 6; k++) T.px(ax + k, y, at(ST, (side < 0 ? k === 5 : k === 5) ? 5 : k === 0 ? 2 : 3)); } }
  for (let x = 0; x < W; x++) for (let j = 0; j < 10; j++) T.px(x, yT + j, at(ST, j === 0 ? 5 : j === 1 ? 4 : j === 9 ? 1 : 3 + (x > W - 4 ? 1 : 0)));
  for (let x = 20; x < W - 20; x++) for (let j = 0; j < 4; j++) T.px(x, yb - 3 + j, at(LQ, j === 0 ? 3 : 1));
  pierGlass(T, 64, yb - 4, 36, 150, { on: 'clock', crest: 'shell', seed: 31, ghost: ghostWindows({ pitch: 64, ww: 18, wt: 60, wb: 200, fy: 230, phase: 18 }), lost: [[52, 150, 4]] });
  pierGlass(T, 144, yb - 4, 32, 140, { on: 'urn', crest: 'bell', seed: 32, cracks: [[150, 110, 10, 6]], ghost: ghostWindows({ pitch: 64, ww: 16, wt: 66, wb: 200, fy: 230, phase: 44 }) });
});

const veiledMirror = () => mk(170, 300, (T, W, H) => { const cx = 85, yb = H - 1;
  plinth(T, cx, yb, 124, 16);
  const sh = { x: cx - 50, y: 40, w: 100, h: yb - 16 - 8 - 40, head: 'round' };
  mirror(T, sh, { fox: 0.5, seed: 41, sheenX: 0.6, sheenLen: 0.5, ghost: ghostNest(sh, { q: 0.66, n: 5 }) }); frame(T, sh, { prof: PROF.silver, b: 4, seed: 41 });
  // three nails at the frame's shoulders, the crape hung from them in folds to the plinth (the arched head left bare above it); the right corner slipped back
  const yN = sh.y + 52, nails = [sh.x - 4, cx + 2, sh.x + sh.w + 4];
  T.clip((x, y) => !((x - (sh.x + sh.w - 4)) > -(y - (yN + 40)) * 0.6 && y < yN + 150 && x > cx + 8), () => crape(T, sh.x - 10, sh.x + sh.w + 10, yN, yb - 14, nails, { seed: 13, sag: 0.22 }));
  for (const nx of nails) { T.rect(nx - 1, yN - 2, 3, 3, at(SV, 5)); T.px(nx + 1, yN - 2, at(SV, 7)); }
});

export const ITEMS = [
  { k: 'mib_great_mirror', title: 'The great plate mirror in its silver frame, star-cracked, crested with the bell', paint: greatMirror },
  { k: 'mib_bridge_arch', title: "An arch of the crumbling bridge, the next span snapped at its springing", paint: bridgeArch },
  { k: 'mib_maze_corner', title: 'A corner of the mirror maze: framed glass partitions, frames in frames', paint: mazeCorner },
  { k: 'mib_pier_glasses', title: 'A pair of pier glasses on their consoles between two window reveals', paint: pierGlassesObj },
  { k: 'mib_veiled_mirror', title: 'A tall mirror hung with black crape, one corner slipped', paint: veiledMirror },
];

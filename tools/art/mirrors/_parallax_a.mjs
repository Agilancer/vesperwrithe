// Gallery of Mirrors parallax, part A. ROSTER of the group (22: 14 opaque strips, 8 silhouettes; all 512 wide, seamless; one world from far to near: the castle and
// the night beyond the windows, the gallery's outside, its domes and colonnade, then the inner rooms; far = darker, cooler, flatter; far doorways 56+):
//  OPAQUE (top-left corner and bottom row opaque: r.par far layers and r.bands back walls; mean <= 65, p90 <= 110)
//   par_gallery_bays      256  NEAR. The long state gallery: arched plate mirrors (Versailles plates, silver clips) between lacquer pilasters faced in silver, each
//                              glass showing the dim flipped ghost of the moonlit windows opposite; one star-cracked, one with a plate gone to its backing; a mirror-
//                              overdoor doorway; the coved ceiling, an entablature with a running scroll, a panelled dado
//   par_mirror_maze       240  MID. The maze: framed glass partitions on low plinths at three depths, each reflecting the next as frames inside frames, a passage
//                              between them into the dark, cappings with ball finials, one panel shattered out of its frame
//   par_veiled_chamber    240  NEAR. The veiled chamber: silver-studded black velvet, great mirrors hung with black crape from nails in folds and swags, one veil
//                              slipped to show a crescent of glass, crape festoons along the cornice
//   par_pool_hall         224  MID. A reflecting pool hall: an arcade of mirror-faced piers over a long still pool, the water dark and level, the arcade reflected
//                              upside down in it (dimmer, broken by two ripple lines), the kerb's lit lip
//   par_empty_frame_room  240  NEAR. The Reflection's room: dark veined marble walls, its great silver frame empty and cracked (the same frame as mib_empty_frame), lesser
//                              empty frames round it, the backing boards stacked, shards along the skirting
//   par_bridge_void       208  FAR. The chasm under the crumbling bridge: the castle's foundation wall across the void (8 px courses, buttresses, a culvert),
//                              the old lower span broken off mid-air, the void falling away into mist
//   par_silvering_shop    224  NEAR. The silvering workshop: a castle-stone room, the great silvering stone with tin foil and weighted glass, the mercury trough,
//                              racks of plates on edge, foil hung to flatten, carrying frames, a high window
//   par_portrait_backs    224  NEAR. The gallery of portraits turned to the wall: only their backs (stretchers, cross-bars, keys, canvas turnovers, hanging cords)
//                              on a panelled wall; one huge canvas leant on the floor; no faces
//   par_crystal_room      224  MID. The crystal room: walls of faceted cut-glass panels (each facet a flat lit plane), vitrines of crystal on shelves, a girandole
//   par_smoked_corridor   192  MID. The smoked-glass corridor: panels of smoked glass in a black iron grid, dim shapes of the next room through them, two doorways
//   par_pier_glasses      256  NEAR. An antechamber of pier glasses: tall night windows and, between them, narrow pier glasses with crestings over lacquer console
//                              tables (the same pier glass as mib_pier_glasses)
//   par_lacquer_hall      224  NEAR. The black lacquer cabinet hall: tall cabinets with silver mounts and mirror doors, the lacquered wall between, a cabinet open
//   par_far_gallery       176  FARTHEST indoors. The gallery's far end: two tiers of small mirror bays and a balustraded upper walk, all compressed and dark
//   par_broken_gallery    224  NEAR. The broken gallery: mirror frames with the glass gone to lath and stone, plaster fallen, a frame hanging askew on one nail
//  SILHOUETTES (alpha above an opaque foot, a cold rim on tops and right edges)
//   par_sil_castle        176  FARTHEST. Velscour's towers beyond the void (one design: the keep and its turrets, the bell tower's open belfry, a needle spire, a coned
//                              drum), a few lit slits
//   par_sil_gallery_front 224  FAR. The gallery seen from the bridge: its long front of tall windows between pilasters, a balustrade with urns; no moon disc (the
//                              engine hangs the room's moon), only its dim broken ghosts in the old panes
//   par_sil_mirror_dome   240  FAR. A dome of mirror glass on a drum of columns over the roofs, its lantern with a bell finial (the same dome as mib_mirror_dome)
//   par_sil_broken_span   208  MID. The crumbling bridge: arches on tall piers, one span fallen, its voussoirs hanging, the parapet's balusters gapped (the same arch
//                              as mib_bridge_arch)
//   par_sil_colonnade     208  MID. The gallery's colonnade: paired columns carrying an entablature and a balustrade with urns, the air between them
//   par_sil_shard_window  240  MID. A ruined clerestory: the wall's top broken, tall windows whose glass hangs in shards in the leading
//   par_sil_chandeliers   224  MID, indoors. Crystal chandeliers hung at many heights from a vault lost in the dark (the same chandelier as mib_lowered_chandelier),
//                              over a far gallery's balustrade
//   par_sil_hung_frames   208  NEAR, indoors. Empty and mirror frames hung on long cords in the dark, frames stacked against the far skirting
// Part A: the gallery itself (bays, maze, veils, pool, the Reflection's room).
import * as P from './_parallax_kit.mjs';
const BK = [P.Dp[0], P.Bk[1], P.Bk[2], P.Bk[3], P.Bk[4]];
const Wt = P.Wt;
const { K, W, Cv, room, partition, reflectionFrame, ghostNest, Hi, at, hash, hx, pn, pmod, lit, SV, LQ, MG, CR, VV, ST, WB, FX, NI, Dp, Ms, Hs, OL, frame, mirror, inside, grow, sd, PROF, pilaster, entablature, dado, cove, skirting, velvet, ghostWindows, ghostRegress, rosette, castShadow, lathe, profile, bellRows, shards, crape } = P;

// a running Vitruvian scroll in silver on the lacquer frieze (pitch 16)
const scroll = (x, y, j, c) => { const u = pmod(x, 16), v = j - 2; if (v < 1 || v > 7) return c; const cx = u < 8 ? 4 : 12, cy = u < 8 ? 4 : 5, r = Math.hypot(u + 0.5 - cx, v + 0.5 - cy), a = Math.atan2(v + 0.5 - cy, u + 0.5 - cx);
  return Math.abs(r - (2.2 + a * 0.25)) < 0.7 ? at(SV, u > 8 ? 5 : 4) : (v === 7 ? at(SV, 3) : c); };

// 1: the long gallery of mirror bays. Eight bays, no two alike: a tall old glass foxed at the foot, an oval glass over a wall console, a plate glass star-cracked,
// a two-tier glass with a silver transom, the doorway with its overdoor glass, a frame whose glass is gone to the backing boards, a segmental glass under a pierced
// cresting, a narrow plate glass with its clips. The vault's transverse ribs rise over the pilasters; the entablature breaks forward over each.
const galleryBays = room(256, (c, H) => {
  const yCap = 42, yDado = 204, ySk = 250, pw = 12, bays = [52, 44, 60, 48, 72, 44, 52, 44]; let x = 6; const piers = [], spans = [];
  for (const b of bays) { piers.push(x); spans.push([x + pw, x + pw + b]); x += pw + b; }
  const ghost = ghostWindows({ pitch: 64, ww: 26, wt: 70, wb: 172, fy: 188, phase: 21, chand: [[30, 92, 22], [286, 84, 26]] });
  c.layer(0, (B) => {
    // the vault: black lacquer coffers between silver transverse ribs that rise over the pilasters, a boss where each rib meets the cove's lip
    for (let y = 0; y < 18; y++) for (let x = 0; x < W; x++) B.px(x, y, at(LQ, y < 5 ? 0 : y < 11 ? 1 : 2));
    spans.forEach(([a, b], i) => { const sh = { x: a + 3, y: 3, w: b - a - 6, h: 11 }; frame(B, sh, { prof: [[-1, -1], [1, 1]], b: 3 }); B.clip(inside(sh), () => B.rect(sh.x, sh.y, sh.w, sh.h, (X, Y) => at(LQ, Y < 7 ? 0 : 1))); });
    for (const px of piers) for (let y = 0; y < 18; y++) for (let k = 0; k < pw; k++) B.px(px + k, y, at(SV, k < 2 ? 2 : k > pw - 3 ? 5 : y % 6 === 0 ? 3 : 4));
    for (let x = 0; x < W; x++) { B.px(x, 18, at(SV, 5)); B.px(x, 19, at(LQ, 0)); }
    entablature(B, 0, W, 20, { frieze: scroll, mod: 16, modPhase: 3, hf: 9 });
    // the entablature breaks forward over each pilaster: its right return catches the light, its shadow falls to the left
    for (const px of piers) for (let y = 20; y < yCap; y++) { for (const k of [-3, -4]) { const c0 = B.get(px + k, y); if (c0 >>> 24) B.px(px + k, y, lit(c0, -1)); } const cr = B.get(px + pw + 2, y); if (cr >>> 24) B.px(px + pw + 2, y, lit(cr, 1)); }
    spans.forEach(([a, b]) => { const cx = (a + b) >> 1; for (const [dx, dy, cc] of [[0, 0, SV[5]], [-1, 0, SV[3]], [1, 0, SV[6]], [0, -1, SV[5]], [0, 1, SV[2]]]) B.px(cx + dx, 8 + dy, cc); });
    // the wall in the bays: black lacquer, the brush's long faint strokes
    for (let y = yCap; y < yDado; y++) for (let x = 0; x < W; x++) B.px(x, y, at(LQ, 1 + (pn(x, y, 8, 64, 9) > 0.74 ? 1 : 0)));
    // the dado: one panel under each bay, sized to it (none under the doorway)
    for (let y = yDado; y < ySk; y++) for (let x = 0; x < W; x++) { const j = y - yDado; B.px(x, y, j < 4 ? at(SV, [6, 4, 2, 3][j]) : j === 4 ? at(LQ, 0) : at(LQ, 2)); }
    spans.forEach(([a, b], i) => { if (i === 4) return; const sh = { x: a + 4, y: yDado + 9, w: b - a - 8, h: ySk - yDado - 15 }; frame(B, sh, { prof: PROF.slim, b: 3 }); B.clip(inside(sh), () => B.rect(sh.x, sh.y, sh.w, sh.h, (X, Y) => at(LQ, 1 + (pn(X, Y, 16, 8, i) > 0.7 ? 1 : 0)))); });
    skirting(B, ySk, H);
    const bevelFrame = (sh, i, o = {}) => frame(B, sh, { prof: o.prof ?? [[-2, -1], [0, -1], [1, 0], [2, 1], [1, 1], [-1, 0]], b: 4, tarn: 0.4, wear: 0.15, seed: i });
    const key = (kx, ky) => { for (let j = 0; j < 9; j++) for (let k = -3; k <= 3; k++) { if (Math.abs(k) > 3 - (j > 5 ? j - 5 : 0)) continue; B.px(kx + k, ky + j, at(SV, k > 0 ? 6 : k < 0 ? 3 : 5)); } B.px(kx, ky + 3, SV[2]); B.px(kx, ky + 5, SV[2]); };
    const [s0, s1, s2, s3, s4, s5, s6, s7] = spans;
    // bay 0: a tall old glass, one plate, heavily foxed at the foot, a patch of lost silver
    { const sh = { x: s0[0] + 9, y: 56, w: 34, h: 138, head: 'round' }; mirror(B, sh, { ghost, fox: 0.9, lost: [[sh.x + 8, 178, 5], [sh.x + 24, 186, 3]], seed: 7, sheenX: 0.5 }); bevelFrame(sh, 0); key(sh.x + 17, sh.y - 6); }
    // bay 1: an oval glass over a wall console bearing a covered silver urn
    { const [a, b] = s1, cx = (a + b) / 2, sh = { x: cx - 14, y: 70, w: 28, h: 44, head: 'oval' }; mirror(B, sh, { ghost, fox: 0.3, seed: 8, sheenX: 0.45, sheenLen: 0.6 }); frame(B, sh, { prof: PROF.silver, b: 4, bead: 3, tarn: 0.3, seed: 8 });
      for (let k = -3; k <= 3; k++) B.px(cx + k, 60 - Math.abs(k) + 3, at(SV, k > 0 ? 6 : 4)); B.px(cx, 58, SV[6]); for (let j = 0; j < 4; j++) B.px(cx, 62 + j, at(SV, 3));
      const ty = 154; for (let x = a + 6; x < b - 6; x++) { B.px(x, ty, at(SV, 6)); B.px(x, ty + 1, at(LQ, 4)); B.px(x, ty + 2, at(LQ, 3)); B.px(x, ty + 3, at(SV, 3)); }
      for (let j = 0; j < 16; j++) { const hw = 6 - j * 0.32; for (let k = -Math.round(hw); k <= Math.round(hw); k++) B.px(cx + k, ty + 4 + j, at(LQ, k > 0 ? 3 : 2)); B.px(cx + Math.round(hw), ty + 4 + j, at(SV, 4)); }
      lathe(B, cx, ty - 17, profile([[2, 1, 1], [3, 2, 3, 1], [1, 4, 4], [7, 5, 5.5, 2], [3, 4.5, 2.5, -1], [1, 2, 2], [1, 3.5, 3.5]]), { R: SV, b: 4 });
      castShadow(B, a, ty - 20, b, ty + 22, (X, Y) => Y >= ty - 17 && Y < ty + 20 && Math.abs(X - cx) < 6 && B.get(X, Y) !== at(LQ, 1), { d: -1 }); }
    // bay 2: a plate glass, its plates clipped in silver, struck in a star high on the right
    { const sh = { x: s2[0] + 9, y: 54, w: 42, h: 140, head: 'round' }; mirror(B, sh, { ghost, plates: [3, 7], clips: true, fox: 0.35, cracks: [[sh.x + 27, 100, 19, 9]], seed: 9, sheenX: 0.2, sheenLen: 0.3 }); bevelFrame(sh, 2); key(sh.x + 21, sh.y - 6);
      shards(B, sh.x + 14, sh.x + 34, sh.y + sh.h + 1, 3, 9); }
    // bay 3: a two-tier glass, an arched head plate over a tall flat plate, parted by a silver transom
    { const [a, b] = s3, hd = { x: a + 8, y: 52, w: b - a - 16, h: 34, head: 'round' }, lo = { x: a + 8, y: 92, w: b - a - 16, h: 102 }; mirror(B, hd, { ghost, fox: 0.2, seed: 10, sheenLen: 0.8 }); mirror(B, lo, { ghost, fox: 0.5, seed: 11, sheenX: 0.6 });
      bevelFrame({ x: a + 8, y: 52, w: b - a - 16, h: 142, head: 'round' }, 3); for (let x = a + 3; x < b - 3; x++) for (let j = 0; j < 5; j++) B.px(x, 86 + j, at(SV, [6, 4, 5, 3, 1][j] + (x > b - 8 ? 1 : 0))); rosette(B, (a + b) >> 1, 88); }
    // bay 4: the doorway: a silver-framed opening 44 x 76 into a dim room, a cornice over it, a segmental overdoor glass, the castle's bell as its boss
    { const [a, b] = s4, cx = (a + b) / 2, op = { x: cx - 22, y: ySk - 76, w: 44, h: 76 };
      for (let y = op.y; y < ySk; y++) for (let x = op.x; x < op.x + op.w; x++) B.px(x, y, y > ySk - 9 ? at(LQ, y === ySk - 9 ? 3 : 1) : at(CR, 1 + (pn(x, y, 8, 32, 3) > 0.7 ? 1 : 0)));
      for (let x = op.x + 4; x < op.x + 38; x++) { if (pmod(x - op.x - 4, 13) < 2) for (let y = op.y + 14; y < op.y + 34; y++) B.px(x, y, at(SV, 2)); B.px(x, op.y + 14, at(SV, 2)); }
      for (let y = op.y; y < op.y + 5; y++) for (let x = op.x; x < op.x + op.w; x++) B.px(x, y, at(LQ, 0));
      frame(B, op, { prof: PROF.silver, b: 4, tarn: 0.3, seed: 41 });
      const od = { x: cx - 18, y: 60, w: 36, h: op.y - 60 - 24, head: 'seg', rise: 9 }; mirror(B, od, { ghost, fox: 0.5, seed: 44, sheenLen: 0.6, sheenX: 0.3 }); frame(B, od, { prof: PROF.slim, b: 4, seed: 45 });
      for (let x = op.x - 12; x < op.x + op.w + 12; x++) for (let j = 0; j < 7; j++) B.px(x, op.y - 16 + j, at(SV, [6, 5, 3, 1, 4, 3, 2][j] + (x > op.x + op.w + 6 ? 1 : 0)));
      for (let x = op.x - 12; x < op.x + op.w + 12; x++) { const cc = B.get(x - 2, op.y - 9); if (x > op.x - 11) { const c2 = B.get(x, op.y - 8); if (c2 >>> 24 && x < op.x - 6) B.px(x, op.y - 8, lit(c2, -1)); } }
      lathe(B, Math.round(cx), 47, bellRows(10, 11), { R: SV, b: 4 }); for (let y = 44; y < 47; y++) B.px(Math.round(cx), y, SV[3]); }
    // bay 5: the glass gone: the backing boards (vertical, a diagonal brace), the frame left, crumbs of glass still in its rebate
    { const sh = { x: s5[0] + 8, y: 58, w: 28, h: 136, head: 'round' }; B.clip(inside(sh), () => { for (let y = sh.y; y < sh.y + sh.h; y++) for (let x = sh.x; x < sh.x + sh.w; x++) { const bd = pmod(x - sh.x, 9); B.px(x, y, bd === 0 ? Dp[0] : at(BK, 2 + (bd > 6 ? -1 : 0) + (pn(x, y, 4, 32, 5) > 0.72 ? 1 : 0))); }
        B.seg(sh.x + 2, sh.y + sh.h - 6, sh.x + sh.w - 2, sh.y + 40, 3, (X, Y) => at(BK, 4)); B.seg(sh.x + 2, sh.y + sh.h - 7, sh.x + sh.w - 2, sh.y + 39, 1, BK[2]); });
      for (const [yy, ww] of [[sh.y + sh.h - 2, 7], [sh.y + 40, 3]]) for (let k = 0; k < ww; k++) B.px(sh.x + 1 + k, yy - (k > ww / 2 ? 1 : 0), at(MG, k === ww - 1 ? 6 : 4));
      bevelFrame(sh, 5); key(sh.x + 14, sh.y - 6); }
    // bay 6: a segmental glass under a pierced silver cresting
    { const sh = { x: s6[0] + 8, y: 66, w: 36, h: 128, head: 'seg', rise: 10 }; mirror(B, sh, { ghost, fox: 0.45, seed: 12, sheenX: 0.36, cracks: [[sh.x + 9, 170, 8, 6]] }); bevelFrame(sh, 6);
      // a swan-neck cresting: two silver scrolls rising from the frame's shoulders to a covered urn
      const cx = sh.x + 18; for (const sg of [-1, 1]) { const pts = []; for (let i = 0; i <= 20; i++) { const t = i / 20; pts.push([cx + sg * (17 - 13 * t), 66 - 4 - 9 * Math.sin(t * Math.PI * 0.62)]); } B.path(pts, 2, (X) => at(SV, sg > 0 ? 6 : 4));
        const [ex, ey] = pts[pts.length - 1]; for (const [dx, dy] of [[0, 1], [sg * -1, 2], [0, 3], [sg, 2]]) B.px(Math.round(ex) + dx, Math.round(ey) + dy, at(SV, 3)); }
      lathe(B, cx, 46, profile([[2, 0.8, 0.8], [3, 1.5, 2.5, 1], [5, 3, 3.5, 2], [2, 2.5, 1.5], [2, 3, 3]]), { R: SV, b: 4 }); }
    // bay 7: a narrow plate glass with its silver clips, lightly foxed
    { const sh = { x: s7[0] + 8, y: 54, w: 28, h: 140, head: 'round' }; mirror(B, sh, { ghost, plates: [2, 5], clips: true, fox: 0.25, seed: 13, sheenX: 0.55, sheenLen: 0.5 }); bevelFrame(sh, 7, { prof: PROF.slim }); key(sh.x + 14, sh.y - 6); }
    // the pilasters, their panels varied
    piers.forEach((px, i) => pilaster(B, px, yCap, yDado + 2, pw, { panel: ['mirror', 'flute', 'plain', 'mirror', 'plain', 'flute', 'plain', 'mirror'][i], ghost, cap: 9, plinth: 4 }));
    for (const px of piers) for (let y = yDado + 4; y < ySk; y++) for (let x = px - 2; x < px + pw + 2; x++) B.px(x, y, at(LQ, x >= px + pw ? 3 : x < px ? 1 : 2));
  });
});

// 2: the mirror maze: partitions of framed glass at three depths before the hall's far wall, every glass showing frames inside frames; passages between them
const mirrorMaze = room(240, (c, H) => {
  // the hall's far wall, deep in the dark: tall glass bays between plain piers under a cove
  c.layer(0.6, (B) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) B.px(x, y, at(LQ, y < 16 ? 0 : 1 + (y > 30 && y < 34 ? 2 : 0)));
    for (const [bx, bw] of [[10, 36], [70, 28], [122, 44], [196, 30], [252, 40], [318, 26], [370, 46], [446, 34]]) { const sh = { x: bx, y: 46, w: bw, h: 120, head: bw > 35 ? 'round' : 'seg', rise: 8 }; mirror(B, sh, { b: 3, fox: 0.3, seed: bx, ghost: ghostNest(sh) }); frame(B, sh, { prof: PROF.slim, b: 3 }); } });
  // the far rank: one long partition all round the 512 (panel widths never repeat in a row)
  c.layer(0.42, (B) => { const ws = []; let tot = 0, i = 0; while (tot < W - 5 - 40) { const w = [22, 30, 18, 27, 34, 21, 25][i % 7] + (i % 3); ws.push(w); tot += w + 5; i++; } ws.push(W - tot - 5);
    partition(B, 0, 136, 222, ws, { post: 5, plinth: 10, b: 3 }); for (let x = 0; x < W; x++) for (let y = 222; y < H; y++) B.px(x, y, at(LQ, y === 222 ? 3 : 1)); });
  // the middle rank: three partitions, one with a panel shattered out
  c.layer(0.2, (B) => { partition(B, 18, 120, 230, [28, 22, 34, 24], { b: 3, plinth: 12 }); partition(B, 232, 120, 230, [26, 30, 22], { broken: [0, 1, 0], b: 3, plinth: 12 }); partition(B, 396, 120, 230, [32, 24], { b: 3, plinth: 12, cracks: [[420, 160, 11, 7]] });
    for (let x = 0; x < W; x++) for (let y = 230; y < 234; y++) B.px(x, y, at(LQ, y === 230 ? 4 : 2)); });
  // the nearest rank: two partitions; between them the passage; their plinths in the polished floor
  c.layer(0, (B) => {
    for (let y = 0; y < 12; y++) for (let x = 0; x < W; x++) B.px(x, y, y === 9 ? at(SV, 4) : y === 10 ? at(SV, 2) : at(LQ, y < 5 ? 0 : 1));
    for (let y = 12; y < 78; y++) B.px(352, y, (y % 3) ? at(SV, 3) : Hi[1]);
    { const lx = 352, ly = 78; for (let j = 0; j < 22; j++) { const hw = j < 3 ? 3 + j : j < 17 ? 6 - (j > 12 ? j - 12 : 0) * 0.6 : 3; for (let k = -Math.round(hw); k <= Math.round(hw); k++) { const edge = Math.abs(k) === Math.round(hw); B.px(lx + k, ly + j, edge || j < 3 || j > 16 ? at(SV, k > 0 ? 5 : 3) : at(NI, k > 1 ? 5 : 3)); } } for (let j = 4; j < 16; j++) B.px(lx, ly + j, at(SV, 2)); lathe(B, lx, ly + 22, profile([[2, 2, 1], [2, 1, 0.6]]), { R: SV }); }
    partition(B, 92, 104, 238, [30, 24, 30], { b: 3 }); partition(B, 300, 104, 238, [26, 34], { b: 3, cracks: [0, [340, 176, 14, 8]] });
    for (let x = 0; x < W; x++) for (let y = 236; y < H; y++) B.px(x, y, y === 236 ? at(LQ, 4) : at(LQ, 1));
  });
});

// 3: the veiled chamber: velvet panels nailed in silver, great mirrors veiled in black crape for a death no one mourned, crape swagged along the cornice
const veiledChamber = room(240, (c, H) => { const yC = 26, yD = 204, ySk = 234;
  c.layer(0, (B) => {
    // the walls: tall upholstered panels of violet-black velvet between narrow lacquer stiles; silver nail-heads along every panel edge (4 px apart)
    const stiles = [12, 132, 166, 280, 302, 470]; for (let y = yC; y < yD; y++) for (let x = 0; x < W; x++) { const crush = pn(x, y, 8, 64, 4), fold = pn(x, 0, 16, 1, 5); B.px(x, y, at(VV, 1 + (crush > 0.78 ? 1 : 0) + (fold > 0.85 && crush > 0.6 ? 1 : 0) - (fold < 0.15 ? 1 : 0))); }
    for (const sx of stiles) for (let y = yC; y < yD; y++) for (let k = 0; k < 6; k++) B.px(sx + k, y, at(LQ, k === 5 ? 3 : k === 0 ? 0 : 2));
    for (const sx of stiles) for (let y = yC + 3; y < yD - 2; y += 4) for (const nx of [sx - 2, sx + 7]) { B.px(nx, y, at(SV, 5)); B.px(nx + 1, y, at(SV, 3)); }
    // the cornice: lacquer with a silver ovolo, the crape swagged under it from nails at uneven spacing, and a bow at three of them
    for (let y = 0; y < yC; y++) for (let x = 0; x < W; x++) { const j = y; B.px(x, y, j < 12 ? at(LQ, j < 6 ? 0 : 1) : at(SV, [6, 5, 3, 2, 1, 4, 3, 1, 0, 2, 1, 0, 0, 0][j - 12] ?? 0)); }
    const nails = [8, 70, 118, 190, 236, 300, 352, 420, 466, 520]; for (let i = 0; i + 1 < nails.length; i++) { const a = nails[i], b = nails[i + 1], dep = 7 + (b - a) * 0.08;
      for (let x = a; x < b; x++) { const t = (x - a) / (b - a), yb2 = yC + Math.round(Math.sin(t * Math.PI) * dep); for (let y = yC - 2; y < yb2; y++) { const u = yb2 - y; B.px(x, y, at(CR, u === 1 ? 0 : u < 3 ? 3 : (y - yC) % 4 === 0 ? 3 : u < 6 ? 2 : 1)); } } }
    for (const n of [70, 236, 420]) { for (const [dx, dy, cc] of [[-3, 0, CR[2]], [-2, -1, CR[3]], [-1, 0, CR[4]], [0, 0, CR[4]], [1, 0, CR[3]], [2, -1, CR[3]], [3, 0, CR[2]], [-2, 1, CR[1]], [2, 1, CR[2]]]) B.px(n + dx, yC + 1 + dy, cc); for (let j = 2; j < 16; j++) { B.px(n - 1 - (j >> 2), yC + j, at(CR, j % 5 ? 2 : 3)); B.px(n + 1 + (j >> 3), yC + j, at(CR, j % 4 ? 3 : 4)); } }
    // the dado and the skirting
    for (let y = yD; y < H; y++) for (let x = 0; x < W; x++) { const j = y - yD, k = y - ySk; B.px(x, y, j < 3 ? at(SV, [5, 3, 1][j]) : y < ySk ? at(LQ, 2 + (pn(x, y, 32, 8, 6) > 0.7 ? 1 : 0)) : at(LQ, k === 0 ? 4 : k === 1 ? 2 : 1)); }
    // A: a tall round-headed mirror veiled whole, the crape from three nails, hemmed at the dado
    { const sh = { x: 44, y: 56, w: 62, h: 144, head: 'round' }; mirror(B, sh, { b: 3, fox: 0.3, seed: 21 }); frame(B, sh, { prof: PROF.silver, b: 4, tarn: 0.5, seed: 21 });
      crape(B, 36, 116, 46, 200, [40, 75, 112], { seed: 3, sag: 0.32 }); }
    // B: an oval glass whose veil has slipped off its right nail: the crape gathered on the left nail, a crescent of glass bare
    { const sh = { x: 196, y: 70, w: 50, h: 74, head: 'oval' }; mirror(B, sh, { b: 3, fox: 0.5, seed: 22, ghost: ghostWindows({ pitch: 64, ww: 22, wt: 60, wb: 150, fy: 170, phase: 9 }), sheenX: 0.55 }); frame(B, sh, { prof: PROF.silver, b: 4, bead: 3, tarn: 0.3, seed: 22 });
      B.clip((x, y) => (x - 196) + (y - 70) * 0.45 < 30, () => crape(B, 186, 246, 66, 176, [200], { seed: 5 }));
      for (let j = 0; j < 7; j++) B.px(250 + (j >> 1), 66 + j, at(SV, 4)); B.px(250, 65, at(SV, 6)); }
    // C: a wide segmental glass: crape curtains hung from a rod, drawn nearly shut, a sliver of glass between them, swags and a bow across the head
    { const sh = { x: 318, y: 64, w: 130, h: 136, head: 'seg', rise: 18 }; mirror(B, sh, { b: 3, fox: 0.3, seed: 23, ghost: ghostWindows({ pitch: 64, ww: 24, wt: 70, wb: 170, fy: 186, phase: 40 }) }); frame(B, sh, { prof: PROF.silver, b: 4, tarn: 0.4, seed: 23 });
      for (let x = 312; x < 456; x++) { B.px(x, 72, at(SV, 5)); B.px(x, 73, at(SV, 2)); }
      crape(B, 314, 380, 74, 202, [316, 338, 360, 378], { seed: 7, sag: 0.1 }); crape(B, 388, 454, 74, 202, [390, 410, 432, 452], { seed: 9, sag: 0.1 });
      crape(B, 314, 454, 70, 92, [316, 384, 452], { seed: 11, sag: 0.5 }); }
    // D: one small glass left bare (forgotten), a lacquer frame, its silver gone dull
    { const sh = { x: 478, y: 110, w: 20, h: 26 }; mirror(B, sh, { b: 2, fox: 0.6, seed: 24, sheenLen: 0.8 }); frame(B, sh, { prof: PROF.lacquer, R: LQ, b: 2, seed: 24 }); }
  });
});

// 4: the reflecting pool hall: an arcade of mirror-faced piers over a long still pool, the arcade upside down in the water, dimmer, broken by two ripple lines
const poolHall = room(224, (c, H) => { const ySp = 86, yK = 150, yW = 154, yN = 214, PW = [14, 24, 14, 18, 14, 12], spans = [72, 48, 92, 60, 74, 70];
  // the row broken at irregular x: bay 1 COLLAPSED (the right half of its ring gone, the spandrel fallen in stepped courses up to the vault), bay 3 BLIND (walled up in rough courses)
  const hole = (X, Y) => { const rel = X - 115; if (rel < 14 || rel >= 48) return false; const top = 22 + Math.floor(((48 - rel) * 1.0 + hash(Math.floor(X / 6), 2, 77) * 6) / 8) * 8; return Y >= top && Y < 90; };
  c.layer(0, (B) => {
    // the aisle behind the arcade: black, one tall window far off in it (the only light in the hall)
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) B.px(x, y, at(LQ, 0 + (y > 120 ? 1 : 0)));
    { const sh = { x: 214, y: 60, w: 22, h: 72, head: 'point', R: 18 }; B.clip(inside(sh), () => B.rect(sh.x, sh.y, sh.w, sh.h, (x, y) => at(NI, x > 226 ? 6 : 5))); K.glazing(B, sh, { px: 7, py: 9, bar: LQ[1], barLit: LQ[2], mullion: true, mul: LQ[1], mulLit: LQ[2] }); frame(B, sh, { prof: PROF.stone, R: ST, b: 2, seed: 31 }); }
    // the arcade: stone voussoirs on mirror-faced piers, spandrels in 8 px courses, a string course and the vault
    let x = 5; const piers = []; spans.forEach((s0, i) => { piers.push(x); x += PW[i] + s0; });
    K.ashlar(B, 0, 0, W, yK, { b: 3, ref: yK, seed: 4, mask: (X, Y) => { if (hole(X, Y)) return false; for (let i = 0; i < spans.length; i++) { if (i === 3) continue; const a = piers[i] + PW[i], s0 = spans[i], rel = pmod(X - a, W); if (rel < s0 && (Y >= ySp || Math.hypot(rel + 0.5 - s0 / 2, Y + 0.5 - ySp) < s0 / 2 + 6)) return false; } return Y >= 18; } });
    piers.forEach((px, i) => { const a = px + PW[i], s0 = spans[i], cx = a + s0 / 2; K.voussoirs(B, cx, ySp, s0 / 2, 7, Math.PI, 2 * Math.PI, { b: 3, seed: i, broken: i === 1 ? (X, Y, k) => X + 0.5 > cx - 10 + (k % 2) * 3 : undefined });
      if (i === 3) K.ashlar(B, a, Math.round(ySp - s0 / 2), a + s0, yK, { b: 2, ref: yK, seed: 31, mask: (X, Y) => Y >= ySp || Math.hypot(X + 0.5 - cx, Y + 0.5 - ySp) < s0 / 2 });
      if (i === 1) { for (const [dx, dy] of [[-6, 2], [5, 8], [-1, 14]]) for (let j = 0; j < 6; j++) for (let k = 0; k < 7; k++) if (j + k > 1) B.px(cx + dx + k, yK - 14 + dy - j + 6, at(ST, j === 5 || k === 6 ? 5 : 3)); }
      for (let y = Math.round(ySp - s0 / 2); y < ySp; y++) { } });
    piers.forEach((px, pi) => { const pw = PW[pi]; for (let y = ySp - 4; y < yK; y++) for (let k = 0; k < pw; k++) B.px(px + k, y, at(ST, k === 0 ? 2 : k === pw - 1 ? 4 : 3)); for (let k = -2; k < pw + 2; k++) { B.px(px + k, ySp - 4, at(ST, 5)); B.px(px + k, ySp - 3, at(ST, 3)); B.px(px + k, ySp - 2, at(ST, 2)); }
      const sh = { x: px + 3, y: ySp + 4, w: pw - 6, h: yK - ySp - 12 }; mirror(B, sh, { b: 3, fox: 0.4, seed: px, sheenX: 0.2, sheenW: 0.5, sheenLen: 0.6, bevel: 1 }); frame(B, sh, { prof: [[-1, -1], [1, 1]], b: 4 }); });
    for (let x = 0; x < W; x++) { for (let y = 0; y < 14; y++) B.px(x, y, at(ST, y < 6 ? 1 : 2 + (pn(x, y, 32, 4, 2) > 0.6 ? 1 : 0))); for (let j = 0; j < 4; j++) B.px(x, 14 + j, at(ST, [5, 4, 2, 1][j])); }
    // the far kerb
    for (let x = 0; x < W; x++) for (let j = 0; j < yW - yK; j++) B.px(x, yK + j, at(ST, [5, 4, 3, 1][j]));
  });
  // the water: the arcade reflected (flipped about the kerb), dimmer and cooler, a row shifted where the ripple runs; the near kerb's lit lip
  { const T = c.T, src = new Uint32Array(T.d); for (let y = yW; y < yN; y++) { const sy = yK - 1 - (y - yW), rip = (y - yW) % 17 === 9 || (y - yW) % 23 === 15, sh = ((y - yW) >> 3) % 2 ? 1 : 0;
      for (let x = 0; x < W; x++) { let cc = sy >= 0 ? src[sy * W + pmod(x + sh, W)] : LQ[0]; cc = P.nearest((K.mix(cc, Wt[1], 0.22 + (y - yW) / (yN - yW) * 0.3) | 0xff000000) >>> 0); if (rip && pn(x, y, 32, 1, 8) > 0.55) cc = at(Ms, 1); T.px(x, y, cc); } }
    for (let x = 0; x < W; x++) { T.px(x, yW, at(Ms, 1)); for (let j = 0; j < H - yN; j++) T.px(x, yN + j, at(ST, j === 0 ? 5 : j === 1 ? 4 : j < 4 ? 3 : 2)); } }
});

// 5: the Reflection's room: walls of dark veined marble, pale-edged ghosts where frames once hung, the great empty frame cracked (one design with
// mib_empty_frame), a lesser oval frame empty on its hook, an empty frame and the backing boards stood on the floor, glass along the skirting
const emptyFrameRoom = room(240, (c, H) => { const ySk = 230;
  c.layer(0, (B) => {
    // the walls revetted in dark veined marble: slabs of uneven width bookmatched in pairs (the veins mirror across each joint), a tall tier over a low one, a
    // moulded band between; the joints a dark line with a lit lip
    const MB = [Dp[0], Dp[1], P.Mb[0], P.Mb[1], P.Mb[2]]; let sx = 6; const slabs = []; for (const w0 of [64, 48, 80, 56, 72, 64, 64, 64]) { slabs.push([sx, w0]); sx += w0; }
    for (let y = 12; y < ySk; y++) for (let x = 0; x < W; x++) { const X = pmod(x - 6, W), si = slabs.findIndex(([a, w0]) => X >= a - 6 && X < a - 6 + w0), [a, w0] = slabs[si], lx = si % 2 ? (a - 6 + w0 - 1 - X) : X - (a - 6), ty = y < 150 ? 0 : 1;
      const v = Math.abs(Math.sin((lx * 0.7 + (y - (ty ? 150 : 12)) * 0.45 + pn(lx + si * 64, y, 32, 32, 5) * 30) / 7)); let k = 2 + (pn(lx + si * 64, y, 64, 64, 6) > 0.72 ? 1 : 0); if (v < 0.07) k = 1; if (X === a - 6) k = 0; else if (X === a - 5) k = 3; if (y === 150 || y === 151) k = y === 150 ? 4 : 1; B.px(x, y, at(MB, k)); }
    for (let x = 0; x < W; x++) for (let y = 0; y < 12; y++) B.px(x, y, at(LQ, y === 10 ? 4 : y === 11 ? 0 : 1 + (y > 6 ? 1 : 0)));
    for (let y = ySk; y < H; y++) for (let x = 0; x < W; x++) { const j = y - ySk; B.px(x, y, at(LQ, j === 0 ? 4 : j === 1 ? 3 : j === H - ySk - 1 ? 0 : 1)); }
    // the ghosts of frames taken down: the velvet unfaded where they hung, a dust line round each
    for (const [gx, gy, gw, gh] of [[32, 60, 54, 72], [104, 120, 26, 34], [440, 48, 44, 60]]) for (let y = gy; y < gy + gh; y++) for (let x = gx; x < gx + gw; x++) { const e = Math.min(x - gx, gx + gw - 1 - x, y - gy, gy + gh - 1 - y); const cc = B.get(x, y); B.px(x, y, e === 0 ? at(P.Mb, 1) : lit(cc, -1)); }
    // the great frame, empty: the velvet behind it torn away to the black
    const F = reflectionFrame(B, 252, 204, 96, 150);
    // a lesser oval frame on its hook, empty
    { const sh = { x: 376, y: 64, w: 30, h: 42, head: 'oval' }; B.clip(inside(sh), () => B.rect(sh.x, sh.y, sh.w, sh.h, (x, y) => lit(B.get(x, y), -1))); frame(B, sh, { prof: PROF.silver, b: 3, bead: 3, tarn: 0.6, seed: 33 }); for (let y = 52; y < 56; y++) B.px(391, y, at(SV, 4)); B.px(390, 51, at(SV, 5)); }
    // an empty frame stood on the floor against the wall, its shadow behind; the backing boards leant beside it
    { const sh = { x: 404, y: 150, w: 36, h: 72 }; B.clip(inside(sh), () => B.rect(sh.x, sh.y, sh.w, sh.h, (x, y) => lit(B.get(x, y), -1))); castShadow(B, 396, 140, 452, ySk, (X, Y) => X >= sh.x - 6 && X < sh.x + sh.w + 6 && Y >= sh.y - 6 && Y < ySk, { d: -1, dx: 3, dy: -3 }); frame(B, sh, { prof: PROF.silver, b: 3, tarn: 0.5, wear: 0.3, seed: 34 }); }
    for (const [bx, bw, bh] of [[456, 12, 64], [468, 10, 70], [479, 13, 58]]) for (let y = ySk - bh; y < ySk; y++) for (let x = bx; x < bx + bw; x++) { const e = x - bx; B.px(x, y, e === 0 ? Dp[0] : at(BK, 2 + (e === bw - 1 ? 1 : 0) + (pn(x, y, 4, 32, bx) > 0.7 ? 1 : 0) - (y < ySk - bh + 2 ? 0 : 0))); if (y === ySk - bh) B.px(x, y, at(BK, 3)); }
    shards(B, 150, 360, ySk, 9, 4); shards(B, 30, 90, ySk, 3, 5);
  });
});

export const ITEMS = [
  { k: 'par_gallery_bays', title: 'The long gallery: arched plate mirrors between silver pilasters', paint: galleryBays },
  { k: 'par_mirror_maze', title: 'The mirror maze: glass partitions at three depths, frames inside frames', paint: mirrorMaze },
  { k: 'par_veiled_chamber', title: 'The veiled chamber: great mirrors hung with black crape', paint: veiledChamber },
  { k: 'par_pool_hall', title: 'The reflecting pool hall: an arcade over still dark water', paint: poolHall },
  { k: 'par_empty_frame_room', title: "The Reflection's room: its great frame empty and cracked", paint: emptyFrameRoom },
];

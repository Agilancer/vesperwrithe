// The Castle Approach background objects (PAR builder), part A. ROSTER of the group (10, monumental, alpha, foot at the bottom centre, drawn a step darker than
// the room's own props; light from the upper right, the moon):
//   apb_castle_gate        the Castle Gate's OUTER BARBICAN as a far landmark: the parallax's own two drum towers (cyclopean bases, basalt-banded drums, spiked copings,
//                          slab cones with the iron flame horns) and gate block with the trilithon gate and its relieving triangle, broken curtain stubs, braziers
//   apb_pinnacle_watch     a basalt PINNACLE of stepped prisms with a watchtower of black gate-stone on its summit: a lit window, a lantern, a streamer in the gale, steps
//   apb_bell_shrine        the wayside BELL-SHRINE (the parallax's gabled niche with its bell cote) on a stepped cyclopean platform, a pillar shrine with a hung bell, rags
//   apb_gibbet_thorn       a dead wind-bent THORN with an empty gibbet cage hung on a chain from its one long limb, a cairn of stones at its foot
//   apb_crossbow_tower     (part B) a crossbow tower on a cyclopean base: a basalt shaft, a timber gallery with planted pavises and a windlass crossbow, a slab roof
//   apb_retaining_arches   (part B) a switchback retaining wall with relieving arches, the road above with its parapet, a milestone, a banner pole and a drain spout
//   apb_toll_house         (part B) the black-stone toll house of the toll terrace with its counterweighted toll bar, notice board and bracket lantern
//   apb_fallen_head        (part C) the colossal head of an old lord fallen from the gate, lying in profile half sunk in scree, its flame-horn crown broken
//   apb_banner_pylon       (part C) the flame-horn banner pylon: two tall poles and a crossbar, a long blood-red banner with the horns, guys to anchor stones
//   apb_hoist_crane        (part C) a cliff-edge hoist crane: a timber jib over the drop, a sheave and rope, an empty cage hung over the void, a counterweight box
// Every landmark that is also in a strip shares its painter with it (drumTower, gateBlock, tollHouse, tollBar in _parallax_b; nicheShrine in _parallax_c).
import * as K from './_bgobj_kit.mjs';
import { drumTower, gateBlock, lwin, steps } from './_parallax_b.mjs';
import { nicheShrine, rags } from './_parallax_c.mjs';
const { GS, mk, Cv, cyclo, rockface, basalt, coping, spikes, pole, banner, streamer, horns, bell, lantern, mono, thorn, tripod, scree, at, lit, hash, vnoise, Dp, St, Ir, Bk, Wd, Cp, Fl, BS, CY } = K;

// an object: paint, run the after-lights, take everything one step down its ramp (a back layer; the two darkest steps and the lit panes are kept), crop and outline
export const obj = (W, H, fn) => () => mk(W, H, (T) => { fn(T, W, H); for (let i = 0; i < T.d.length; i++) { const c = T.d[i]; if (!(c >>> 24)) continue; const d1 = lit(c, -1); if (d1 !== lit(c, -2)) T.d[i] = d1; }
  for (const l of T.L) l(T); });
// brazier coals in a tripod basket (no baked glow; the flame is flagged for the engine)
const brazier = (T, x, yb, h = 30) => { tripod(T, x, yb, h); T.L.push((T2) => { T2.rect(x - 4, yb - h - 2, 9, 2, Dp[0]); T2.rect(x - 3, yb - h - 3, 7, 1, Fl[0]); T2.rect(x - 1, yb - h - 4, 3, 1, Fl[1]); }); T.flames.push([x, yb - h - 4]); };
// a limb stamped in round discs (the thorn's own shading: lit upper right, dark lower left) along a polyline, w0 tapering to w1
const limb = (T, pts, w0, w1, R = Bk, lift = 0) => { const n = pts.length - 1; for (let i = 0; i < n; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], L = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.4);
    for (let k = 0; k <= L; k++) { const t = k / L, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t, r = (w0 + (w1 - w0) * ((i + t) / n)) / 2;
      for (let py = Math.floor(y - r); py <= y + r; py++) for (let px = Math.floor(x - r); px <= x + r; px++) { const dx = px + 0.5 - x, dy = py + 0.5 - y; if (dx * dx + dy * dy > r * r + 0.25) continue; const l = (dx * 0.7 - dy * 0.7) / Math.max(1, r); let v = l > 0.3 ? 2.7 : l < -0.35 ? 0.7 : 1.6; if (r >= 2.6) { const ang = Math.atan2(-(y1 - y0), x1 - x0), off = dx * Math.sin(ang) + dy * Math.cos(ang); if (((Math.floor(off + r + 0.5) % 3) + 3) % 3 === 0) v -= 0.9; } T.px(px, py, at(R, v + lift)); } } } };
// an empty GIBBET CAGE (iron hoops and flat bars, a domed top, a ring) hung from (hx, y0): cw wide, ch tall
export const cage = (T, hx, cy0, cw, ch) => { for (let y = cy0; y < cy0 + ch; y++) { const q = (y - cy0) / ch, dome = q < 0.2 ? Math.sqrt(1 - ((0.2 - q) / 0.2) ** 2) : 1, hw = cw / 2 * dome;
    for (let x = Math.round(hx - hw); x < Math.round(hx + hw); x++) { const bar = Math.abs(x + 0.5 - hx) >= hw - 1 || (Math.round(x - hx + cw / 2) % 5 === 0); const hoop = (y - cy0) % 10 === 0 || y >= cy0 + ch - 2; if (bar || hoop) T.px(x, y, x >= hx ? Ir[3] : Ir[2]); } }
  for (let x = Math.round(hx - cw / 2); x < Math.round(hx + cw / 2); x++) { T.px(x, cy0 + ch - 3, at(Wd, 2.6)); T.px(x, cy0 + ch - 2, at(Wd, 1.6)); T.px(x, cy0 + ch - 1, Ir[1]); }   // its floor of planks on an iron frame
  T.rect(hx - 1, cy0 - 3, 3, 3, Ir[3]); T.px(hx - 1, cy0 - 3, Ir[1]); };

// 1: the outer barbican as a far landmark
export const castleGate = obj(420, 360, (T, W, H) => { const yb = H - 6, gx = 210, top = yb - 192;
  // the broken curtain stubs either side, the tops stepping down where the wall has fallen
  for (const [a, b, sd, dir] of [[8, 80, 1, -1], [340, 412, 2, 1]]) { const tp = (x) => yb - 118 + Math.max(0, Math.floor((dir < 0 ? a + 30 - x : x - (b - 30)) / 8)) * 9;
    rockface(T, a, yb - 130, b, yb - 52, { seed: 44 + sd, bw: 30 + sd * 8, t: 2.2, ref: yb - 52, mask: (x, y) => y >= tp(x) }); cyclo(T, a, yb - 52, b, yb, { sz: 26, szy: 17, seed: 41 + sd, base: 2.1, mask: (x, y) => y >= tp(x), ref: yb });
    coping(T, dir < 0 ? a + 30 : a, dir < 0 ? b : b - 30, yb - 124, 6, { R: CY, seed: 42 + sd, bw: 24 }); spikes(T, dir < 0 ? a + 30 : a, dir < 0 ? b : b - 30, yb - 124, { pitch: 7, h: 7, dull: true });
    scree(T, a - 6, b + 6, yb, (x) => yb - 4 - Math.round(10 * Math.max(0, 1 - Math.abs(x - (dir < 0 ? a + 10 : b - 10)) / 30)), { seed: 9 + sd }); brazier(T, dir < 0 ? b - 20 : a + 20, yb - 124, 26); }
  gateBlock(T, gx, yb, yb - 180);
  for (const [cx, sd] of [[gx - 106, 1], [gx + 106, 2]]) drumTower(T, cx, yb, top, sd, { t: 3.1, ct: 3.0 });   // a step lighter: obj() darkens one
  for (let x = 4; x < W - 4; x++) for (let y = yb; y < H; y++) T.px(x, y, at(CY, y === yb ? 3.4 : 2 - (y - yb) * 0.2 + ((x % 9) < 2 ? -0.6 : 0)));
});

// 2: a basalt pinnacle with a watchtower on it
export const pinnacleWatch = obj(250, 360, (T, W, H) => { const yb = H - 2, cx = 120, sum = yb - 228;
  // the pinnacle: a stack of prisms, broad at the foot, its heads stepping down from the summit both ways; the lit right third, a lean to the left with height
  const hwAt = (y) => 44 + (y - sum) * 0.16 + Math.max(0, y - (yb - 90)) * 0.5, lean = (y) => Math.round((yb - y) * 0.05);
  basalt(T, 0, sum - 2, W, yb, { seed: 31, wmin: 11, wmax: 17, jmin: 12, jmax: 30, t: -0.2,
    mask: (x, y) => Math.abs(x + 0.5 - (cx - lean(y))) < hwAt(y),
    top: (i, x) => { const d = Math.abs(x - (cx - lean(sum))); return d < 30 ? sum : sum + (d < 40 ? 22 : d < 52 ? 70 : d < 64 ? 130 : 180) + Math.floor(hash(i, 3, 31) * 12); },
    vol: (x, y) => { const u = (x - (cx - lean(y)) + hwAt(y)) / (2 * hwAt(y)); return u > 0.7 ? 0.9 : u < 0.25 ? -0.9 : 0; } });
  scree(T, cx - 120, cx + 124, yb, (x) => yb - 14 + Math.round(Math.abs(x - cx) * 0.1), { seed: 33 });
  // the watchtower on the summit: black gate-stone 52 wide, a flat gable of slabs, a lit window, a lantern on a bracket, a pole with a streamer in the gale
  // a CORBELLED PLINTH seated across the prism heads: three courses of long slabs, each standing out over the one below (a lit lip, the shadow under the overhang)
  const pc = cx - lean(sum); [[50, 0], [56, 1], [62, 2]].forEach(([pw, i]) => { const y1 = sum - i * 6, x0 = Math.round(pc - pw / 2); for (let k = 0; k < 3; k++) mono(T, x0 + Math.round(k * pw / 3), y1 - 6, x0 + Math.round((k + 1) * pw / 3), y1, { R: CY, t: 2.3 + i * 0.15, seed: 40 + i * 3 + k }); T.hline(x0, x0 + pw - 1, y1 - 6, at(CY, 4)); T.hline(x0 + 1, x0 + pw - 2, y1, Dp[0]); });
  const ps = sum - 18, tx0 = Math.round(pc - 26), tx1 = tx0 + 52, tt = ps - 72; rockface(T, tx0, tt, tx1, ps, { seed: 34, bw: 20, t: 2.1, ref: ps }); for (let y = tt; y < ps; y++) T.px(tx1 - 1, y, at(GS, 4));
  K.gable(T, tx0 - 6, tx1 + 6, tt + 1, 26, { t: 2.0 });
  lwin(T, tx0 + 34, tt + 16, 14, 20, true); T.rect(tx0 + 10, tt + 20, 4, 14, Dp[0]); T.rect(tx0 + 10, tt + 46, 4, 14, Dp[0]);
  for (let i = 0; i < 12; i++) { T.px(tx1 + i, tt + 30, Ir[3]); T.px(tx1 + i, tt + 31, Ir[1]); } lantern(T, tx1 + 9, tt + 32, { w: 7, h: 11, lit: 2.4, flames: T.flames }); T.L.push((T2) => T2.rect(tx1 + 8, tt + 37, 2, 4, Wd[3]));
  pole(T, tx0 + 26, tt - 66, tt - 20, { w: 3, band: 14, finial: 'horns' }); streamer(T, tx0 + 26, tt - 60, 76, 12, { dir: -1, dull: 0.6, seed: 3, amp: 4, wl: 28 }); });

// 3: the wayside bell-shrine on its platform
export const bellShrine = obj(220, 250, (T, W, H) => { const yb = H - 2, pf = yb - 30, ax = 96;
  // a stepped platform of big cyclopean blocks, the stair up its front left
  cyclo(T, 30, pf, 190, yb, { sz: 26, szy: 15, seed: 21, base: 2.2, ref: yb }); coping(T, 28, 192, pf - 4, 5, { R: CY, seed: 22, bw: 26 }); for (let i = 0; i < 3; i++) mono(T, 6 + i * 8, yb - 10 * (i + 1), 32, yb - 10 * i, { R: CY, t: 2.3 + i * 0.3, seed: 23 + i });
  nicheShrine(T, ax, pf - 4);
  // a pillar shrine beside it: a square pillar, a little gable over a bell on a bracket, the horns cut under it
  const bx = 160, f = pf - 4; rockface(T, bx - 8, f - 104, bx + 8, f, { seed: 67, bw: 14, t: 2.3, ref: f }); mono(T, bx - 12, f - 4, bx + 12, f, { R: CY, t: 2.6 });
  mono(T, bx - 13, f - 108, bx + 13, f - 104, { R: CY, t: 2.9, seed: 67 }); K.gable(T, bx - 15, bx + 15, f - 107, 15, { t: 2.0, verge: 2 });
  T.rect(bx - 6, f - 101, 12, 18, Dp[0]); T.hline(bx - 6, bx + 5, f - 101, Bk[2]); bell(T, bx, f - 100, 12, { dull: 0.4 }); horns(T, bx, f - 72, 1, Dp[0], at(CY, 3.6));
  // a thorn rooted in the platform's joints, hung with votive rags (each a small tatter tapering to one tail)
  limb(T, [[26, pf - 2], [18, pf - 26], [8, pf - 42], [-4, pf - 52]], 6, 2); limb(T, [[18, pf - 26], [32, pf - 44], [36, pf - 60]], 4, 1.5); limb(T, [[10, pf - 38], [-2, pf - 40], [-12, pf - 46]], 3, 1.5); limb(T, [[30, pf - 40], [44, pf - 48]], 3, 1.5);
  rags(T, [[-4, pf - 51, 0], [36, pf - 59, 1], [-11, pf - 45, 2], [43, pf - 47, 3], [32, pf - 44, 4]]); });

const stone = (T, cx, cy, rx, ry, t = 2.3) => { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry, d = u * u + w * w; if (d > 1) continue; const l = u * 0.6 - w * 0.8;
    T.px(x, y, at(CY, t + (l > 0.45 && d > 0.45 ? 1.4 : l > 0.1 ? 0.5 : l < -0.5 ? -1 : 0))); } };
const WOODY = (c) => Bk.includes(c);
export const gibbetThorn = obj(360, 340, (T, W, H) => { const yb = H - 4, x = 170;
  thorn(T, x, yb - 4, { len: 136, w: 20, seed: 7, depth: 4, limbs: 5, wind: -1, lean: 0.9, lift: 1 });   // lifted a step: obj() darkens one, and the bark ridges must survive it
  // the long limb the cage hangs from: out of the trunk at 128 up, reaching downwind-of-nothing to the right (the one limb the gale could not turn), a chain and the cage
  // where the trunk is at 70% of its length (the thorn painter's own trunk walk)
  let tx = x, ty = yb - 4, ang = Math.PI / 2 + 0.22 * 0.9; const st = Math.ceil(136 * 1.4); for (let i = 0; i < st * 0.8; i++) { ang += 0.42 * 0.9 / st; tx += Math.cos(ang) * 136 / st; ty -= Math.sin(ang) * 136 / st; }
  const lx = Math.round(tx), ly = Math.round(ty); limb(T, [[lx, ly + 2], [lx + 36, ly - 4], [lx + 76, ly - 6], [lx + 112, ly]], 11, 4, Bk, 1);
  limb(T, [[lx + 76, ly - 6], [lx + 88, ly - 24], [lx + 86, ly - 36]], 4, 2, Bk, 1); limb(T, [[lx + 40, ly - 4], [lx + 50, ly - 22]], 4, 2, Bk, 1);
  // the moon rim on every upper-right edge of trunk and limbs, two pixels deep, laid after obj()'s darkening so it keeps its value
  { const d = new Uint32Array(T.d), A = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? 0 : d[y * W + x] >>> 24), edge = (x, y) => A(x, y) && !A(x + 1, y - 1) && (!A(x + 1, y) || !A(x, y - 1)), rim = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (edge(x, y)) { rim.push([x, y, Bk[4]]); if (A(x - 1, y + 1) && !edge(x - 1, y + 1)) rim.push([x - 1, y + 1, Bk[3]]); }
    T.L.push((T2) => { for (const [x, y, c] of rim) if (T2.get(x, y) >>> 24 && WOODY(T2.get(x, y))) T2.px(x, y, c); }); }
  const hx = lx + 98; for (let y = ly + 4; y < ly + 16; y += 3) { T.rect(hx - 1, y, 2, 2, Ir[2]); T.px(hx, y + 2, Ir[1]); } T.rect(hx - 3, ly + 1, 6, 3, Ir[2]); cage(T, hx, ly + 19, 22, 46);
  // a cairn of rounded stones at the foot, roots gripping the rock
  for (let i = 0; i < 14; i++) { const r = 6 + hash(i, 1, 9) * 5, lv = Math.floor(i / 5), cx2 = x + 40 + (hash(i, 2, 9) - 0.5) * (46 - lv * 14), cy2 = yb - r * 0.6 - lv * 9; stone(T, cx2, cy2, r, r * 0.66, 2 + hash(i, 3, 9) * 0.7); }
  scree(T, x - 70, x + 120, yb, (xx) => yb - 6 + Math.round(5 * Math.abs(Math.sin(xx / 13))), { seed: 11 });
  limb(T, [[x - 2, yb - 8], [x - 26, yb - 2], [x - 40, yb + 2]], 6, 2, Bk, 1); limb(T, [[x + 8, yb - 8], [x + 30, yb - 3]], 5, 2, Bk, 1); });

export const ITEMS = [
  { k: 'apb_castle_gate', title: 'The Castle Gate outer barbican as a far landmark: basalt-banded drum towers on cyclopean bases, the trilithon gate, broken curtain stubs, braziers', paint: castleGate },
  { k: 'apb_pinnacle_watch', title: 'A basalt pinnacle of stepped prisms with a black-stone watchtower on its summit: a lit window, a lantern, a streamer in the gale, steps cut up the face', paint: pinnacleWatch },
  { k: 'apb_bell_shrine', title: 'The wayside bell-shrine on a stepped cyclopean platform: the gabled niche with its lantern and bell cote, a pillar shrine with a hung bell, rags on thorn', paint: bellShrine },
  { k: 'apb_gibbet_thorn', title: 'A dead wind-bent thorn with an empty gibbet cage hung on a chain from its long limb, a cairn at its foot', paint: gibbetThorn },
];

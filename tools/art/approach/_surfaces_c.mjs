// The Castle Approach, surfaces part C: the seven floors, the ground seen in section (row 0 is the walked top; the engine shows the top
// two tiles of a floor and lays the tileset's lip over its first rows). Roster: _surfaces_a.mjs.
import { rockBeds, roll, chisel, prisms, Tx, BAS, CYC, IR, RU, THORN, TURF, RIME, OAK, GRIT, EA, WA, E, field, band3, fit, pvor, scatter, blocks, facets, stain, rime, chip, hash, wd, wrap, L, clamp, tnet, label } from './_surfaces_kit.mjs';

// a bed of stones in a matrix: a power diagram of squat cells, wide joints of matrix (R, t), each stone lit on its upper-right arris
function bed(T, S, y0, y1, n, minD, sd, R, base, MR, mt, squash = 1.3) {
  const seeds = scatter(S, n, minD, sd, (k, q) => (q - 0.5) * 30).map((p) => ({ ...p, y: y0 + (p.y / S) * (y1 - y0) }));
  const V = pvor(S, seeds, (dx, dy) => [dx, dy * squash]), FC = facets(V, 2, 0.45, sd + 1, 0.7), Tb = new Tx(S, R, 3);
  blocks(Tb, V, R, (i) => base[Math.floor(hash(i, 1, sd) * base.length)], { JR: MR, jw: (x, y, i) => 0.9 + (hash(i, 4, sd) < 0.4 ? 0.7 : 0), jt: (x, y) => mt + ((x * 7 + y * 3) % 11 < 3 ? -0.5 : 0), lit: 1.2, shade: 0.8, bev: 1.5, f: (x, y, i) => FC(x, y, i) });
  for (let y = y0; y < y1; y++) for (let x = 0; x < S; x++) T.set(x, y, Tb.r(x, y), Tb.t(x, y));
}


// angular stones dropped one over another: each a 4..6-sided polygon (flattened), its shadow cast down-left on what it lies on, its
// upper-right rim lit, lower-left rim dark, the half toward the moon a step up. st: [{ x, y, r, k }] in drawing order
const inPoly = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < ((P[j][0] - P[i][0]) * (y - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
function flakes(T, st, sd, base, R = BAS, squash = 0.62, clip = null) {
  for (const s of st) { const nv = 4 + Math.floor(hash(s.k, 4, sd) * 3), a0 = hash(s.k, 5, sd) * 6.28, P = [];
    for (let v = 0; v < nv; v++) { const a = a0 + (v * 6.2832) / nv + (hash(s.k, v + 10, sd) - 0.5) * 0.9, rr = s.r * (0.65 + hash(s.k, v + 20, sd) * 0.5); P.push([Math.cos(a) * rr, Math.sin(a) * rr * squash]); }
    const Rr = Math.ceil(s.r) + 2, cx = Math.round(s.x), cy = Math.round(s.y), b = base[Math.floor(hash(s.k, 6, sd) * base.length)], ins = (dx, dy) => inPoly(P, dx + 0.5 - (s.x - cx), dy + 0.5 - (s.y - cy)), ok = (y) => !clip || clip(y);
    for (let dy = -Rr; dy <= Rr; dy++) for (let dx = -Rr; dx <= Rr; dx++) if (ok(cy + dy) && !ins(dx, dy) && ins(dx + 1, dy - 1)) T.add(cx + dx, cy + dy, -0.7);
    for (let dy = -Rr; dy <= Rr; dy++) for (let dx = -Rr; dx <= Rr; dx++) { if (!ok(cy + dy) || !ins(dx, dy)) continue;
      const ur = !ins(dx + 1, dy) || !ins(dx, dy - 1), ll = !ins(dx - 1, dy) || !ins(dx, dy + 1), half = (dx * L[0] + dy * L[1]) > s.r * 0.15;
      let t = b + (half ? 0.5 : -0.2); if (ur && !ll) t = b + 1.4; else if (ll) t = b - 1.0; if (s.r < 2.4) t = ur ? b + 1.2 : b;
      T.set(cx + dx, cy + dy, R, t); } }
}

export const ITEMS = [
  // 11. the switchback road in section: ONE row of basalt setts, cubes of 8, and every 32 a hoof-rib (a long warm stone set on edge
  //     across the way, its top standing 2 px proud of the setts and its foot sunk through the bedding); the setts lie on a bedding of
  //     grit, and that on a bed of rounded river pebbles lying flat in a dark grit matrix (no fitted blocks: loose stuff, packed)
  { k: 'ap_road_setts_ribbed', title: 'Switchback road: a row of 8 px basalt setts, a raised hoof-rib every 32, on grit over a pebble bed', kind: 'floor', paint() {
    const S = 64, T = new Tx(S, GRIT, 1.3), G = field(151, S, 4, 3);
    for (let y = 14; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, GRIT, 1.1 + (G(x, y) > 0.4 ? 0.3 : 0));
    // the pebble bed: flattened rounded pebbles, bigger and closer packed downward, each lit on its upper right with a dark rim below-left
    const peb = scatter(S, 46, 5.5, 152).map((p, k) => ({ x: p.x, y: 17 + (p.y / S) * 44, r: 2 + hash(k, 1, 153) * 2 + (p.y / S) * 1.5, b: [2.2, 2.6, 3.0, 3.4][Math.floor(hash(k, 2, 153) * 4)] }));
    for (const p of peb) { const rx = p.r, ry = p.r * 0.62;
      for (let dy = -Math.ceil(ry) - 1; dy <= Math.ceil(ry) + 1; dy++) for (let dx = -Math.ceil(rx) - 1; dx <= Math.ceil(rx) + 1; dx++) { const y = Math.round(p.y) + dy, x = Math.round(p.x) + dx; if (y < 15 || y > S - 2) continue;
        const q = (dx / rx) ** 2 + (dy / ry) ** 2; if (q > 1) { if (q < 1.6 && dx <= 0 && dy >= 0) T.add(x, y, -0.5); continue; }
        const l = (dx * L[0] + dy * L[1]) / rx; T.set(x, y, GRIT, p.b + (q > 0.5 ? (l > 0.15 ? 1.4 : l < -0.15 ? -1.1 : 0) : l > 0.25 ? 0.5 : 0)); } }
    for (let y = 10; y < 14; y++) for (let x = 0; x < S; x++) { const r = hash(x >> 1, y >> 1, 154); T.set(x, y, GRIT, (y === 10 ? 3.6 : 2.8) + (r < 0.25 ? -0.9 : r > 0.75 ? 0.8 : 0) - (y === 13 ? 0.6 : 0)); }   // the grit bedding
    for (let x = 0; x < S; x++) { T.set(x, 0, BAS, 2.2); T.set(x, 1, BAS, 1.6); }   // the setts beyond, seen at a glance: the road receding
    for (let s = 0; s < S / 8; s++) { const x0 = s * 8, rib = s % 4 === 3, b = rib ? 4.0 : [2.9, 3.3, 3.7][Math.floor(hash(s, 1, 155) * 3)], worn = !rib && hash(s, 2, 155) < 0.4;
      if (rib) { for (let j = 0; j < 14; j++) for (let i = 0; i < 8; i++) { let t = i === 0 ? 0.8 : j === 0 ? b + 1.4 : j === 1 ? b + 0.6 : j === 13 ? b - 1.4 : b + (i === 7 ? 0.6 : i === 1 ? -0.5 : 0) - (j > 9 ? 0.5 : 0); T.set(x0 + i, j, CYC, t); } continue; }
      for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { let t = i === 0 ? 0.8 : j === 0 ? b + 1.5 : j === 1 ? b + 0.6 : j === 7 ? b - 1.1 : b + (i === 7 ? 0.6 : i === 1 ? -0.4 : 0);
        if (worn && j === 0 && i >= 6) t = 1.6;   // a corner worn round by iron tyres
        T.set(x0 + i, 2 + j, BAS, t); } }
    for (let x = 0; x < S; x++) T.set(x, S - 1, GRIT, 1.6);
    return T.img();
  } },

  // 12. the road where it runs on the living rock: the bedrock in wandering strata (partings that swell and pinch out, each bed its own
  //     tone), joints across each bed at its own places, leaning, stopping at the partings and never lined up with the bed above; the top
  //     worn smooth, and two cart ruts worn into it as dips of 2..3 px, rain lying level in the nearer one
  { k: 'ap_bedrock_ruts', title: 'Bedrock road in wandering strata, two ruts worn into its top', kind: 'floor', paint() {
    const S = 128, T = new Tx(S, BAS, 3.0), F = field(161, S, 4, 2), F2 = field(162, S, 5, 4);
    const pk = fit(S - 8, (k, q) => 14 + Math.floor(q * 14), 163, 10), py = []; let y = 8; for (const h of pk) { py.push(y); y += h; }
    const pY = (k, x) => (k >= py.length ? S + 2 : py[k] + F(x + k * 37, k * 11) * 4 + F2(x, k * 23) * 1.4);
    const lines = [];
    py.forEach((_, k) => { const pinch = hash(k, 1, 164) < 0.35, a = Math.floor(hash(k, 2, 164) * S), len = 50 + Math.floor(hash(k, 3, 164) * 50), P = [];   // a lens pinches the parting out
      for (let x = 0; x <= S; x += 4) { if (pinch && wrap(x - a, S) < S - len) { if (P.length > 1) lines.push(P.splice(0)); else P.length = 0; continue; } P.push([x, pY(k, x)]); }
      if (P.length > 1) lines.push(P); });
    py.forEach((_, k) => { const nj = 2 + Math.floor(hash(k, 4, 164) * 3); for (let q = 0; q < nj; q++) { const x = Math.floor(((q + hash(k, q + 5, 164) * 0.8) * S) / nj), lean = (hash(k, q + 9, 164) - 0.5) * 10, ya = pY(k, x), yb = pY(k + 1, x + lean), reach = hash(k, q + 13, 164) < 0.35 ? 0.6 : 1;
      lines.push([[x, ya], [x + lean * 0.5 + (hash(k, q, 165) - 0.5) * 3, ya + (yb - ya) * 0.5], [x + lean * reach, ya + (yb - ya) * reach]]); } });
    const N = tnet(S, lines, 3), bedOf = (x, yy) => { let k = 0; while (k < py.length && yy >= pY(k, x)) k++; return k; };
    for (let yy = 4; yy < S; yy++) for (let x = 0; x < S; x++) { const k = yy * S + x, b = bedOf(x, yy), base = [2.6, 3.0, 3.4, 2.8, 3.2][b % 5]; let t = base;
      if (N.d[k] < 0.7) t = 0.8; else if (N.d[k] < 1.7) { const dl = N.nx[k] * L[0] + N.ny[k] * L[1]; t += dl > 0.3 ? 1.0 : dl < -0.3 ? -0.7 : 0; }
      T.set(x, yy, BAS, t); }
    // the worn top: the walked line lit and polished, the crown under it; two ruts dip into it
    const ruts = [[18, 17, true], [82, 15, false]], dep = (x) => { for (const [r0, w] of ruts) { const u = wrap(x - r0, S); if (u < w) return Math.round(2.6 * Math.sin((Math.PI * (u + 0.5)) / w)); } return 0; };
    for (let x = 0; x < S; x++) { const d = dep(x); for (let j = 0; j < 4 + d; j++) { let t; if (j < d) t = j === 0 ? 2.2 : 1.6; else { const jj = j - d; t = [3.6, 4.6, 3.6, 3.0][jj] ?? 3.0; } T.set(x, j, BAS, t); } }
    for (const [r0, w, wet] of ruts) if (wet) for (let i = 0; i < w; i++) if (dep(r0 + i) >= 2) { T.set(r0 + i, 1, WA, 3); T.set(r0 + i, 2, WA, 1.4); }   // rain lying level in the rut
    for (let x = 0; x < S; x++) { T.set(x, S - 2, BAS, 2.6); T.set(x, S - 1, BAS, 3.6); }
    return T.img();
  } },

  // 13. loose scree: angular basalt flakes lying every way and overlapping (each drawn over the ones it lies on, a shadow cast under
  //     its lower-left edge), graded from grit at the walked top to hand-sized flakes below; grit gathered in clusters in the gaps,
  //     and dark open gaps where nothing has settled
  { k: 'ap_scree_grit', title: 'Scree: overlapping angular basalt flakes graded fine to coarse, grit in the gaps', kind: 'floor', paint() {
    const S = 64, T = new Tx(S, GRIT, 0.9), G = field(171, S, 4, 3);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, GRIT, 0.8 + (G(x, y) > 0.35 ? 0.6 : 0));
    const st = []; for (let k = 0; k < 260; k++) { const y = hash(k, 2, 172) * (S + 4) - 2, g = Math.max(0, y) / S; st.push({ x: hash(k, 1, 172) * S, y, r: 2.0 + g * g * 6 + hash(k, 3, 172) * (0.8 + g * 2), k }); }
    st.sort((a, b) => b.r - a.r);   // big ones first: the small lie on them
    flakes(T, st, 172, [2.4, 2.8, 3.2, 3.6]);
    // grit gathered in the gaps: clusters of 2..4 grains, pale on top
    for (const p of scatter(S, 26, 7, 173)) { const x = Math.round(p.x), y = Math.round(p.y); if (T.r(x, y) !== GRIT) continue; const w = 2 + Math.floor(hash(x, y, 174) * 3);
      for (let i = 0; i < w; i++) { if (T.r(x + i, y) !== GRIT) continue; T.set(x + i, y, GRIT, i % 2 ? 4.4 : 5.6); if (i > 0 && T.r(x + i, y + 1) === GRIT) T.set(x + i, y + 1, GRIT, 3.0); } }
    // the walked top: grit trodden into a crust over the finest flakes
    for (let x = 0; x < S; x++) { const r = hash(x >> 1, 0, 175), r2 = hash(x >> 2, 1, 175); T.set(x, 0, GRIT, r < 0.3 ? 4.2 : 5.4); T.set(x, 1, GRIT, r2 < 0.5 ? 3.6 : 2.6); }
    for (let x = 0; x < S; x++) T.set(x, S - 1, GRIT, 2.4 + (hash(x >> 2, 9, 175) < 0.4 ? -1 : 0));
    return T.img();
  } },

  // 14. the road laid on the heads of the basalt prisms, a causeway pavement: each prism's dressed head is a cap of 4 rows two steps
  //     lighter than its face (its own joints between), a dark bed joint under the caps, then the prism faces going down, broken
  //     across at random heights
  { k: 'ap_column_heads', title: 'Causeway of basalt prism heads: lit caps on a dark bed joint, the prisms going down', kind: 'floor', paint() {
    const S = 128, T = new Tx(S, BAS, 3.4), ws = fit(S, (k, q) => 10 + Math.floor(q * 7), 181), X0 = 5;
    const segs = prisms(T, { widths: ws, seed: 182, base: [3.0, 3.4, 3.8], drop: 0.04, segLen: [16, 40], x0: X0 });
    const colB = new Map(); for (const s of segs) if (!colB.has(s.x)) colB.set(s.x, s.b);
    let cx = X0; ws.forEach((w, c) => { const b = colB.get(cx) ?? 3.4, worn = hash(c, 1, 183) < 0.35;
      for (let i = 0; i < w; i++) for (let j = 0; j < 4; j++) { let t = b + [1.8, 2.3, 2.1, 1.6][j] + (i === w - 1 ? 0.3 : i === 1 ? -0.4 : 0);
        if (i === 0) t = 1.0; if (worn && j === 0 && (i === 1 || i === w - 1)) t = b + 1.2;   // the arrises worn round at a few heads
        T.set(cx + i, j, BAS, t); }
      for (let i = 0; i < w; i++) { T.set(cx + i, 4, BAS, 0.8); T.set(cx + i, 5, BAS, Math.min(T.t(cx + i, 5), b - 0.6)); if (i) T.set(cx + i, S - 1, BAS, b + 1.0); }
      cx += w; });
    return T.img();
  } },

  // 15. wind-burnt turf: a dun mat of dead grass 2..5 px deep, its fibres combed flat toward the west by the wind from the right, torn
  //     off the rock in two places; under it the rock fissured by frost into a network of fine cracks (nothing hangs from the mat)
  { k: 'ap_burnt_turf', title: 'Wind-burnt dun turf mat, torn in places, over frost-fissured rock', kind: 'floor', paint() {
    const S = 128, T = new Tx(S, BAS, 2.8), F = field(191, S, 5, 5);
    // the rock: split by frost into a network of fine cracks (wandering along the bedding, each its own length, ending against each other),
    //    each piece its own tone, lit along the crack edges that face the moon; two bedding partings run through it
    const lines = []; for (let k = 0; k < 15; k++) { let x = hash(k, 1, 193) * S, y = 7 + hash(k, 2, 193) * (S - 14), a = (hash(k, 4, 193) - 0.5) * 0.7;
      const P = [[x, y]], len = 14 + hash(k, 5, 193) * 40; for (let d = 0; d < len; d += 5) { a = clamp(a + (hash(k, d, 194) - 0.5) * 0.4, -0.45, 0.45); x += Math.cos(a) * 5; y = clamp(y + Math.sin(a) * 5, 6, S - 2); P.push([x, y]); } lines.push(P); }
    for (const yp of [30, 52, 86, 108]) { const P = []; for (let xx = 0; xx <= S; xx += 4) P.push([xx, yp + F(xx, yp) * 3]); lines.push(P); }
    const N = tnet(S, lines, 3), id = label(N, 0.7);
    for (let k = 0; k < S * S; k++) { const xx = k % S, y = (k / S) | 0; let t = [2.5, 2.9, 3.3][Math.floor(hash(id[k], 1, 195) * 3)];
      if (N.d[k] < 0.7) t = 0.7; else if (N.d[k] < 1.7) { const dl = N.nx[k] * L[0] + N.ny[k] * L[1]; t += dl > 0.3 ? 0.9 : dl < -0.3 ? -0.6 : 0; }
      T.set(xx, y, BAS, t); }
    // the mat: 2..5 deep; bundles of fibres lying toward the west (each bundle its own tone), the top lit, a dark root line under it
    const bare = (xx) => { const u = wrap(xx, S); return (u >= 21 && u < 30) || (u >= 49 && u < 54) || (u >= 83 && u < 95); };
    for (let xx = 0; xx < S; xx++) { if (bare(xx)) { T.set(xx, 0, BAS, 4.2); T.set(xx, 1, BAS, 3.4); continue; }   // the bare rock, its top lit
      const m = 4 + Math.round((F(xx, 5) + 1) * 1.0), edge = bare(xx - 1) || bare(xx + 1);   // 3..5 of mat over its root line
      for (let y = 0; y < m; y++) { const bun = Math.floor((xx + y * 2 + 64) / 3), h = hash(bun, 1, 196), R = h < 0.45 ? E.bark : E.earth;
        let t = (R === E.bark ? 3.0 : 3.4) + (h > 0.8 ? 0.8 : 0); if (y === 0) t += 1.0; if (y === m - 1) { T.set(xx, y, E.earth, 1.0); continue; } if (edge) t -= 0.6;
        T.set(xx, y, R, t); } }
    for (let xx = 0; xx < S; xx++) { T.set(xx, S - 2, BAS, 2.4); if (bare(xx)) T.set(xx, S - 1, BAS, 3.8); else T.set(xx, S - 1, E.earth, 3.6); }   // a seam of soil under the rock
    return T.img();
  } },

  // 16. the gate yard in section: two courses of black basalt flags, long and thin (60..90 by 10..12), each on its lime bed with the
  //     joints broken, over a bed of broken basalt rubble packed in a dark matrix; a corner spalled here and there, one flag cracked
  //     through; a drain cut down through both courses, its rust-red iron grate in a warm stone frame over the culvert (dark, a thread of water lying level in its floor)
  { k: 'ap_gateyard_flags', title: 'Gate-yard: two courses of long black flags on lime beds over rubble, a rust-red drain grate', kind: 'floor', paint() {
    const S = 128, T = new Tx(S, CYC, 1.6), DX = 72, DW = 18, hs = [11, 12], RB = 27;
    // the rubble bed under the flags: broken basalt packed in a dark lime-and-earth matrix, the lumps bigger toward the bottom
    for (let y = RB; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, CYC, 1.3);
    const rub = scatter(S, 190, 5.5, 208).map((p, k) => ({ x: p.x, y: RB + 1 + (p.y / S) * (S - RB), r: 3.5 + (p.y / S) * 3.5 + hash(k, 1, 209) * 2.5, k })).sort((p, q) => q.r - p.r);
    flakes(T, rub, 209, [1.8, 2.2, 2.6], BAS, 0.7, (y) => y >= RB && y < S - 1);
    let y0 = 0;
    hs.forEach((h, c) => {
      const lens = fit(S, (k, q) => 60 + Math.floor(q * 30), 201 + c, 40); let x = Math.floor(hash(c, 1, 202) * S);
      lens.forEach((w, n) => { const b = [1.7, 2.1, 2.5][Math.floor(hash(n, c, 203) * 3)], chipL = hash(n, c, 204) < 0.22, crack = c === 1 && n === 0 ? 20 + Math.floor(hash(n, c, 205) * (w - 40)) : -1;
        for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) { let t = j === 0 ? b + (c === 0 ? 1.4 : 1.6) : j === 1 ? b + (c === 0 ? 2.0 : 0.6) : j === h - 1 ? b - 0.8 : b + (i === w - 1 ? 0.6 : 0) + (i === 1 ? -0.4 : 0);
          if (i === 0) t = 0.6; if (chipL && i < 7 && j < 3 - Math.floor(i / 3)) t = j === 2 - Math.floor(i / 3) ? b + 1.0 : 1.0;   // a spalled corner
          T.set(x + i, y0 + j, BAS, t); }
        if (crack >= 0) { let cx = x + crack; for (let j = 0; j < h; j++) { if (j % 3 === 2) cx += hash(j, n, 206) < 0.5 ? -1 : 1; T.set(cx, y0 + j, BAS, 0.6); T.add(cx + 1, y0 + j, 0.7); } }
        x += w; });
      for (let i = 0; i < S; i++) { T.set(i, y0 + h, CYC, 4.2 - (hash(i >> 3, c, 207) < 0.25 ? 0.8 : 0)); T.set(i, y0 + h + 1, CYC, 2.6); }   // the lime bed under it
      y0 += h + 2;
    });
    // the drain: a stone frame each side down through two courses, the grate's bars in section, the culvert under it with water lying level
    for (const fx of [DX, DX + DW - 4]) T.rect(fx, 0, 4, 25, CYC, (i, j) => (j === 0 ? 2.4 : j === 1 ? 5.0 : 3.9) + (i === 3 ? 0.6 : i === 0 ? -0.6 : 0) - (j > 21 ? 1 : 0));
    T.rect(DX + 4, 0, DW - 8, 25, BAS, (i, j) => (j < 3 ? 0.4 : 0.2 + (j > 21 ? 0.4 : 0)));
    for (let i = 0; i < DW - 8; i++) { T.set(DX + 4 + i, 1, i % 3 === 1 ? RU : IR, i % 3 === 2 ? 0 : i % 3 === 1 ? 1.8 : 2.6); T.set(DX + 4 + i, 2, RU, i % 3 === 2 ? 0 : 1.4); T.set(DX + 4 + i, 3, RU, i % 3 === 2 ? 0 : 0.8); }
    for (let i = 0; i < DW - 8; i++) { T.set(DX + 4 + i, 21, WA, 3); T.set(DX + 4 + i, 22, WA, 1.6); }
    for (let j = 4; j < 9; j++) T.set(DX + 6, j, RU, 1.0);
    for (let x = 0; x < S; x++) T.set(x, S - 1, BAS, 2.6);
    return T.img();
  } },

  // 17. a timber trestle across a gully: the deck's plank ends and the stringer under them, then the trestle itself, bents every 32
  //     (a post each, standing on a sill and carrying a cap), each bay X-braced, the brace in front lit along its top, the one behind it
  //     in shade, an iron bolt through the crossing and strap plates where the braces meet the posts; the gully dark behind
  { k: 'ap_trestle_deck', title: 'Timber trestle: plank ends, stringer, X-braced bents every 32 on a sill under a cap', kind: 'floor', paint() {
    const S = 64, T = new Tx(S, BAS, 1.0);
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) T.set(x, y, BAS, 1.2 - (y > 36 ? 0.3 : 0) - (y > 52 ? 0.2 : 0));
    const grain = (x, y, sd) => (hash(Math.floor(x / 9), y, sd) < 0.12 ? -0.6 : 0);
    const brace = (xa, ya, xb, yb, front) => { const n = Math.max(Math.abs(xb - xa), Math.abs(yb - ya)); for (let s = 0; s <= n; s++) { const x = Math.round(xa + ((xb - xa) * s) / n), y = Math.round(ya + ((yb - ya) * s) / n);
      if (front) { T.set(x, y - 1, OAK, 3.8); T.set(x, y, OAK, 3.0); T.set(x, y + 1, OAK, 2.4); T.set(x, y + 2, OAK, 1.2); } else { T.set(x, y, OAK, 1.8); T.set(x, y + 1, OAK, 1.6); T.set(x, y + 2, OAK, 1.0); } } };
    for (const px of [2, 34]) { brace(px + 6, 17, px + 32, 53, false); brace(px + 6, 53, px + 32, 17, true); }   // the X in each bay: behind, then in front
    for (const px of [2, 34]) { T.rect(px + 17, 33, 3, 3, IR, (i, j) => 2.2 + (i === 2 ? 1.2 : 0) + (j === 0 ? 0.8 : 0)); T.set(px + 18, 34, IR, 4.6); }   // the bolt through the crossing
    for (const px of [2, 34]) {   // the post: squared oak, its east face lit; strap plates where the braces meet it
      for (let y = 15; y < 58; y++) T.rect(px, y, 6, 1, OAK, (i) => 2.6 + (i >= 4 ? 1.0 : i === 0 ? -0.9 : 0) - (y > 46 ? 0.4 : 0) + ((y * 7 + i * 3) % 29 === 0 && i > 0 && i < 4 ? -0.7 : 0));
      for (const [sx, sy] of [[px + 5, 16], [px + 5, 51], [px - 2, 16], [px - 2, 51]]) T.rect(sx, sy, 3, 4, IR, (i, j) => 2.0 + (i === 2 ? 1.0 : 0) + (j === 0 ? 0.8 : 0)); }
    for (let x = 0; x < S; x++) {
      [3.8, 3.2, 3.0, 2.8, 1.4].forEach((t, j) => T.set(x, 11 + j, OAK, t + (j > 0 && j < 4 ? grain(x + 11, j, 215) : 0)));   // the cap
      [3.6, 3.0, 2.8, 2.6, 1.2].forEach((t, j) => T.set(x, 58 + j, OAK, t + (j > 0 && j < 4 ? grain(x + 29, j, 216) : 0)));   // the sill
      T.set(x, 63, BAS, 1.4);
    }
    const W = [6, 6, 5, 6, 6, 6, 5, 6, 6, 6, 6];   // the deck: the cross planks' sawn ends, 64 round
    let x0 = 0; W.forEach((w, k) => { const q = hash(k, 1, 214), b = 2.8 + (q < 0.3 ? -0.4 : q > 0.7 ? 0.4 : 0);
      for (let i = 0; i < w; i++) for (let j = 2; j < 5; j++) { let t = b + (i === w - 2 ? 0.7 : 0) + (j === 2 ? 0.4 : 0) - (j === 4 ? 0.5 : 0); if (i === w - 1) t = 0.7; if (k % 4 === 1 && i === 2 && (j === 2 || j === 3)) t -= 1.2; T.set(x0 + i, j, OAK, t); }
      x0 += w; });
    for (let x = 0; x < S; x++) { T.set(x, 0, OAK, 2.0); T.set(x, 1, OAK, 4.4); T.set(x, 5, OAK, 1.0);   // the tread edge, the walked top, the shadow under the plank ends
      [3.6, 3.2, 3.0, 2.8, 1.4].forEach((t, j) => T.set(x, 6 + j, OAK, t + (j > 0 && j < 4 ? grain(x, j, 213) : 0))); }   // the stringer
    for (const bx of [14, 46]) { T.set(bx, 8, IR, 2.6); T.set(bx + 1, 8, IR, 4.4); }
    return T.img();
  } },
];

// The Charnel Knight (kind `charnelknight`, atlas foe_citydead) on the garrison's plate rig (tools/art/foes/_plate.mjs):
// a knight of the old castle, buried in his harness in the Bone Yards, who claws his way back up out of the earth. What
// walks is bones in rotten iron, hunched, the head thrust out before him: a barbute gone to rust whose T-cut face shows
// the skull behind it, a grave-light (the city's necromancy, green, not the garrison's oath) in one socket; the plate
// rent open down his flank and the ribs showing through; one gauntlet lost, the far hand bare bone; a grave-green tabard
// rotted to rags; earth caked on his sabatons and greaves; a long sword notched and rusted, its point carried low before
// him. He drags the far foot. To die the bones in him let go all at once: the harness drops straight down where it
// stands, the helm falls off it with the skull still in it and the light goes out, and ribs and the hand of bone fall out
// of what is left. Timing, boxes and events are the old clips' to the tick (src/foes/citydead.js reads them; citydead.mjs
// puts them in the family's form).
import { traversal } from './_plated.mjs';
import { plateRig, f, add, sub, len, dir, perp, lerp, clamp, local, bar, blend, litSide, unit, ribbon, shear, snapU } from './_plate.mjs';
import { bayer, VOID } from './_garrison.mjs';
import { vnoise, grid, Img } from '../px.mjs';
import { ENV, PHOBOS as PH, FOES_DEAD as FD, ZOMBIE as ZB } from '../palette.mjs';

const IR = ENV.iron, RU = ZB.rust, DT = ZB.dirt, EA = ENV.earth, BO = FD.boneOld, MW = FD.marrow, GV = PH.grave, NE = PH.necro, LT = PH.leather;
const K = 1.0;

// ---- the barbute: 0-5 iron, r s rust on it (dark, mid), k the dark inside the T of its face, B b the skull behind it
// (lit, shadow), X x the grave-light in the near socket (its core, its glow), y the far socket's ember. Round over the
// crown, a dent above the brow, the face one plate with a ridge down its side where it turns from the light; the T cut
// in it, the eye-slot across and the mouth-slot down, the skull's teeth in that; rust down the nape, in the dent and on
// the plate below the slot (kept off the cut itself, where it would read as a cheek), each a patch of two by two at least
const BARBUTE = { at: [6, 14], shear: 0.2, g: [
  '....123344....',
  '..1233445555..',
  '.12334452rr54.',
  '012233445rr554',
  '01223344455544',
  '0122335kkkkkk4',
  '0122335kXxkyk4',
  '012233444kk443',
  '012233444kb443',
  '0rr2334rrBB443',
  '0rr2334rrkk433',
  '0rr2334rrbB432',
  '.0112233333332',
  '..011122222221',
  '....00011111..'] };
// the grave-light's states: lit (as drawn), flared (it spills over the slot), guttering, out
const swapRows = (rows, m) => rows.map((row) => [...row].map((c) => m[c] ?? c).join(''));
const EYE = BARBUTE.g.findIndex((r) => r.includes('X'));
const flared = (rows) => rows.map((row, i) => (i === EYE - 1 ? row.slice(0, 8) + 'x' + row.slice(9) : i === EYE ? row.slice(0, 7) + 'xXXx' + row.slice(11) : row));
const LIGHTS = { f: flared(BARBUTE.g), d: swapRows(BARBUTE.g, { X: 'x', x: 'y' }), o: swapRows(BARBUTE.g, { X: 'k', x: 'k', y: 'k' }) };
// bones let go out of the harness: [x, h, angle, length], each a shaft with its knuckled ends
function looseBones(L, T, list) {
  for (const [x, h, ang, l] of list) {
    const q = T([x, -h]), u = snapU(dir(ang)), n = perp(u), lf = litSide(n);
    for (let t = 0; t <= l; t += 0.5) { const e = t < 1 || t > l - 1, c = add(q, u, t); L.px(Math.floor(c[0]), Math.floor(c[1]), BO[3]); if (e) { const o = add(c, n, lf); L.px(Math.floor(o[0]), Math.floor(o[1]), BO[4]); } }
  }
}

// ---- the sword: a long sword gone to rust, notched along both edges; the grip's leather rotted to the wood, a cross
// bent down at its far end, a wheel pommel. Measured from the near fist
const BLADE = 31, WLEN = BLADE + 2.5, NOTCH = [[8, 1], [14, -1], [19, 1], [24, 1], [27, -1]];
// The rust on it is kept to patches of two by two: drawn twice, with and without, a pixel of rust in no square of its
// own tone shows the bare iron under it
const RUSTY = new Set(RU);
function sword(L, h, u, p) {
  const A = new Img(L.w, L.h), B = new Img(L.w, L.h); swordOf(A, h, u, p, true); swordOf(B, h, u, p, false);
  const own = (x, y, c) => A.get(x, y) === c, sq = (x, y, c) => [[0, 0], [-1, 0], [0, -1], [-1, -1]].some(([dx, dy]) => own(x + dx, y + dy, c) && own(x + dx + 1, y + dy, c) && own(x + dx, y + dy + 1, c) && own(x + dx + 1, y + dy + 1, c));
  const q = h.map(Math.round), r = 40;
  for (let y = Math.max(0, q[1] - r); y < Math.min(L.h, q[1] + r); y++) for (let x = Math.max(0, q[0] - r); x < Math.min(L.w, q[0] + r); x++) {
    const c = A.get(x, y); if (!(c >>> 24)) continue; L.px(x, y, RUSTY.has(c) && !sq(x, y, c) ? B.get(x, y) : c);
  }
}
function swordOf(L, h, u, p, rusty) {
  const n = perp(u), lit = litSide(n), dm = p.far ? 1 : 0, T = (i) => IR[clamp(i - dm, 0, 5)];
  // the grip: rotten leather over the wood, a pommel like a wheel
  bar(L, h, u, -5, 1.4, 0.8, (t, s) => (Math.abs(t + 2.6) < 0.45 ? DT[1] : s * lit > 0 ? LT[3] : LT[1]));
  local(L, add(h, u, -6.4), u, n, 3, (a, b) => { const r = Math.hypot(a * 1.15, b); return r < 1.9 ? (r < 0.8 ? IR[1] : b * lit > 0.3 ? IR[3] : IR[2]) : 0; });
  // the cross, its far quillon bent down toward the blade
  bar(L, add(h, u, 1.8), u, 0, 1, 3.4, (t, s) => { const sl = s * lit; if (sl < -2.4) return 0; return sl > 0.5 ? IR[4] : sl > -1 || !rusty ? IR[2] : RU[1]; });
  { const q = add(add(h, u, 2.6), n, -3.1 * lit); L.px(Math.floor(q[0]), Math.floor(q[1]), IR[1]); }
  // the blade: rust eating in from the shadowed edge in blooms and pitting the flat by the cross; the lit edge bare
  // iron between the notches, a dark fuller down the forte
  bar(L, add(h, u, 2.8), u, 0, BLADE, 1.6, (t, s) => {
    const hw = t < BLADE - 7 ? 1.5 : 1.5 * (BLADE - t) / 7 + 0.25; if (Math.abs(s) > hw) return 0;
    const sl = s * lit, edge = Math.abs(s) > hw - 0.75;
    for (const [nt, side] of NOTCH) if (edge && Math.abs(t - nt) < 0.9 && sl * side > 0) return 0;
    const bloom = rusty && vnoise(t / 3.2, 3, 11) < 0.36 + (t < 6 ? 0.2 : 0);
    if (edge && sl > 0) return T(5);
    if (edge) return bloom ? RU[1] : T(1);
    if (t < BLADE * 0.55 && Math.abs(s) < 0.4) return bloom && t < 7 ? RU[1] : T(1);
    if (bloom && sl < 0.2) return RU[sl > 0 ? 2 : 1];
    return sl > 0 ? T(4) : T(3);
  });
}

// ---- the bare hand of bone: the wrist out of the vambrace's cuff, the knuckles, three fingers hooked (or splayed)
function boneHand(L, T, a, shape) {
  const hd = T(a.hand), uf = unit(T(a.el), hd), n = perp(uf), lf = litSide(n);
  const curl = shape === 'open' ? 0.25 : 0.9;
  const put = (q, c) => L.px(Math.floor(q[0]), Math.floor(q[1]), c);
  // the palm: two pixels wide, three long
  for (let t = 0; t < 3; t += 0.5) for (const s of [-0.6, 0.6]) put(add(add(hd, uf, t), n, s), s * lf > 0 ? BO[4] : BO[2]);
  // the fingers: out from the knuckles and hooked under
  for (const [s, l] of [[-1.1, 3.2], [0, 3.8], [1.1, 3]]) {
    let q = add(add(hd, uf, 3), n, s), d = uf;
    for (let t = 0; t < l; t += 0.5) { q = add(q, d, 0.5); d = unit([0, 0], add(d, n, -curl * 0.18 * lf)); put(q, t < 1 ? BO[3] : BO[s * lf > 0 ? 4 : 3]); }
  }
}

// ---- the tabard: grave-green wool rotted to rags, hanging from the belt before the thighs and behind them; it swings a
// beat after his hips (the spring `rg`)
function tabard(L, T, g, p, back) {
  const sw = clamp(p.rg || 0, -6, 7), a = g.at(2.2, back ? -3.6 : 0.8), ln = back ? 15 : 14;
  const b = add(a, [(back ? -1.5 : 1) - sw * 0.6, ln]), m = add(a, [(back ? -0.8 : 0.6) - sw * 0.2, ln * 0.5]);
  const RAG = back ? [0, 4, 2, 5, 1] : [1, 5, 0, 3, 6, 2];
  ribbon(L, [T(a), T(m), T(b)], back ? [7, 8, 8.4] : [8.4, 9, 9.6], (s, uu) => {
    const r = RAG[Math.floor(clamp((s + 1) / 2, 0, 0.999) * RAG.length)];
    if (uu > ln - r) return 0;
    if (back) return GV[s > 0.3 ? 1 : 2];
    if (uu > ln - r - 1.2) return GV[1];                                     // the frayed hem, dark
    if (s < -0.66) return GV[4];                                              // the edge toward the light
    if (Math.abs(s - 0.15) < 0.13 && uu > 2) return GV[1];                   // a fold
    if (uu < 2.4) return GV[s < 0 ? 3 : 2];
    return GV[s < -0.1 ? 3 : 2];
  }, { flat: true });
}

// clods of earth thrown up or shaken loose: [x, h, shape], lumps of grave-dirt lit along their tops (4 3 2 1 down the
// dirt's ramp)
const CLOD = [['.43', '221'], ['43.', '322', '.1.'], ['.4', '32', '21']];
function clods(L, T, list) {
  for (const [x, h, sz] of list) {
    const q = T([x, -h]), g = CLOD[sz % CLOD.length], x0 = Math.round(q[0]), y0 = Math.round(q[1]);
    g.forEach((row, j) => [...row].forEach((c, i) => { if (c !== '.') L.px(x0 + i, y0 + j, DT[+c]); }));
  }
}
// the earth he breaks out of, heaped low about the hole along the floor: [x, width, height]; its lit slope toward the
// light, clumps on its back
function mound(L, T, [x, w, h]) {
  const o = T([x, 0]), hw = w / 2;
  for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) {
    const e = 1 - (i / hw) ** 2; if (e <= 0) continue;
    const hh = Math.round(h * e ** 0.6 + (vnoise(i / 3 + 5, 1, 61) - 0.5) * 1.2); if (hh < 1) continue;
    for (let j = 1; j <= hh; j++) L.px(Math.floor(o[0]) + i, o[1] - j, j === hh ? DT[i > 0 ? 4 : 3] : j === hh - 1 ? DT[3] : DT[2]);
  }
}
// the spaulder: three lames hung low off the shoulder and lapped down over the upper arm, the top one lit along its
// roll, each lower one showing below it with a dark seam under its edge; carried half by the arm and half by the chest
function spaulder(L, T, g, arm, far) {
  const sh = T(arm.sh), ua = unit(arm.sh, arm.el), ax = unit([0, 0], add(ua, [-g.u2[0], -g.u2[1]], 0.9)), n0 = perp(ax), n = dot2(n0, [-0.6, -0.8]) >= 0 ? n0 : [-n0[0], -n0[1]];
  const z = far ? 0.86 : 1, dk = far ? 1 : 0, I = (i) => IR[clamp(i - dk, 0, 5)];
  for (let i = 2; i >= 0; i--) {
    const s0 = (0.9 + i * 1.9) * z, hw = (3.5 - i * 0.4) * z * 1.04;
    local(L, add(sh, n, -0.8), ax, n, 11, (a, b) => {
      const aa = a - s0 - 0.1 * b * b; if (aa < 0 || aa > 2.6 || Math.abs(b) > hw) return 0;
      if (Math.abs(b) > hw - 0.8 && aa > 1.8) return 0;                                    // its lower corners rounded off
      if (aa > 1.8) return I(1);                                                            // the seam under its edge
      if (aa < 0.9 && i === 0) return I(b > -hw * 0.3 ? 4 : 3);                             // the top one's roll
      return I(b > hw * 0.4 ? 4 : b < -hw * 0.45 ? 2 : 3);
    });
  }
}
const dot2 = (a, b) => a[0] * b[0] + a[1] * b[1];
// the breastplate torn open under his chin: three ribs behind it (B b bone, k the dark between them), the tear's lips
// curled out round it, lit above and on the side toward the light (5 4 3), dark beneath (1)
const RIBS = [
  '.4.545..',
  '3bBBBB4.',
  '3kkkkkk4',
  '.3bBBBB4',
  '.1kkkkk3',
  '..1bBBB3',
  '...1.11.'];
const RIBIMG = grid(RIBS, { 1: IR[1], 3: IR[3], 4: IR[4], 5: IR[5], B: BO[4], b: BO[3], k: MW[0] });
function ribs(L, T, g) { const q = T(g.at(13, 1.8)); L.blit(RIBIMG, Math.round(q[0]) - 4, Math.round(q[1]) - 3); }

// ---- rust and grave-earth over the iron, riding on the bones so it moves with him: each bone's plates take blooms of
// rust from a smooth field laid in the bone's own space, thickest toward its lower end (where the wet ran) and kept off
// the lit rims, which stay bare iron; the greaves and the sabatons a crust of earth with a broken edge
const RUSTOF = new Map([[IR[2], DT[2]], [IR[3], RU[1]], [IR[4], RU[2]], [IR[5], RU[2]]]);
const EARTHOF = new Map([[IR[0], EA[0]], [IR[1], EA[1]], [IR[2], EA[2]], [IR[3], EA[3]], [IR[4], EA[4]], [IR[5], EA[5]]]);
function weather(L, ctx, o = {}) {
  const { F, g, T } = ctx, img = o.img || F.img, W = F.w;
  // the bones: [from, to, half-width, seed, rust, earth from (0..1 down it) or null]
  const bones = [
    [g.neck, g.hip, 6.4, 1, 0.5, null],
    [g.armN.sh, g.armN.el, 3, 2, 0.45, null], [g.armN.el, g.armN.hand, 2.8, 3, 0.5, o.dirt ? 0.4 : null],
    [g.armF.sh, g.armF.el, 3, 4, 0.45, null], [g.armF.el, g.armF.hand, 2.8, 5, 0.5, o.dirt ? 0.4 : null],
    [g.legN.root, g.legN.knee, 3.8, 6, 0.45, o.dirt ? 0.5 : null], [g.legN.knee, g.legN.ankle, 3.4, 7, 0.5, 0.6],
    [g.legF.root, g.legF.knee, 3.8, 8, 0.45, o.dirt ? 0.5 : null], [g.legF.knee, g.legF.ankle, 3.4, 9, 0.5, 0.6],
    [g.legN.ankle, add(g.legN.ankle, [7, 3]), 3.4, 10, 0.3, -1], [g.legF.ankle, add(g.legF.ankle, [7, 3]), 3.4, 11, 0.3, -1],
  ].map(([a, b, hw, seed, rust, ef]) => { const A = T(a), Bq = T(b), u = unit(A, Bq); return { A, u, n: perp(u), l: len(sub(Bq, A)), hw, seed, rust, ef }; });
  const out = new Map();
  for (let y = 0; y < Math.min(F.h, F.oy); y++) for (let x = 0; x < W; x++) {
    const c = img.get(x, y); if (!(c >>> 24) || (o.skip && o.skip.a(x, y))) continue;
    const r0 = RUSTOF.get(c), e0 = EARTHOF.get(c); if (!r0 && !e0) continue;
    if (o.head) { const { x: hx, y: hy, H } = o.head, row = H.g[y - hy]; if (row && x >= hx && row[x - hx] && row[x - hx] !== '.') continue; }
    let best = null, bd = 1e9;
    for (const B of bones) {
      const dx = x + 0.5 - B.A[0], dy = y + 0.5 - B.A[1], a = dx * B.u[0] + dy * B.u[1], b = dx * B.n[0] + dy * B.n[1];
      if (a < -2 || a > B.l + 2 || Math.abs(b) > B.hw + 1.5) continue;
      const d = Math.abs(b) / B.hw + (a < 0 ? -a : a > B.l ? a - B.l : 0) * 0.3; if (d < bd) { bd = d; best = { B, a, b }; }
    }
    if (!best) continue;
    const { B, a, b } = best, t = clamp(a / Math.max(1, B.l)), down = B.u[1] >= 0 ? t : 1 - t;
    if (B.ef !== null && e0 && down > B.ef + (vnoise(b / 1.6 + 9, B.seed, 5) - 0.5) * 0.36 && vnoise(a / 2.2, b / 2 + 4, B.seed + 30) > 0.24) { out.set(y * W + x, e0); continue; }
    if (!r0 || (c === IR[5] && vnoise(a / 2.5, 7, B.seed + 50) > 0.3)) continue;
    if (vnoise(a / 4.2, (b + 9) / 3, B.seed) < B.rust * (0.5 + 0.9 * down * down)) out.set(y * W + x, r0);
  }
  // no flecks: a patch is a cluster of two by two at least, and each of its tones is too. A pixel of one tone with no
  // square of its own takes the tone its patch has most of round it; one in no square of the patch at all goes
  const sq = (k, ok) => { const x = k % W; for (const [dx, dy] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) { const a = k + dx + dy * W; if (x + dx < 0 || x + dx + 1 >= W) continue; if (ok(a) && ok(a + 1) && ok(a + W) && ok(a + W + 1)) return true; } return false; };
  for (let pass = 0; pass < 3; pass++) {
    const next = new Map();
    for (const [k, c] of out) {
      if (!sq(k, (j) => out.has(j))) continue;
      if (sq(k, (j) => out.get(j) === c)) { next.set(k, c); continue; }
      const n = new Map(); for (const j of [k - 1, k + 1, k - W, k + W, k - W - 1, k - W + 1, k + W - 1, k + W + 1]) { const cj = out.get(j); if (cj !== undefined && cj !== c) n.set(cj, (n.get(cj) || 0) + 1); }
      let best = c, bn = 0; for (const [cj, m] of n) if (m > bn) { bn = m; best = cj; } next.set(k, best);
    }
    out.clear(); for (const [k, c] of next) out.set(k, c);
  }
  // what is still left over: the square it lies in takes one tone, the one most of it has (the darker on a tie)
  const lum = (c) => (c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11;
  for (let pass = 0; pass < 4; pass++) for (const k of [...out.keys()]) {
    const c = out.get(k); if (c === undefined || sq(k, (j) => out.get(j) === c)) continue;
    const x = k % W; let done = false;
    for (const [dx, dy] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) {
      const a = k + dx + dy * W, four = [a, a + 1, a + W, a + W + 1]; if (x + dx < 0 || x + dx + 1 >= W || !four.every((j) => out.has(j))) continue;
      const n = new Map(); for (const j of four) n.set(out.get(j), (n.get(out.get(j)) || 0) + 1);
      let best = null; for (const [cj, m] of n) if (!best || m > best[1] || (m === best[1] && lum(cj) < lum(best[0]))) best = [cj, m];
      for (const j of four) out.set(j, best[0]); done = true; break;
    }
    if (!done) out.delete(k);
  }
  for (const [k, c] of out) { const x = k % W; L.px(x, (k - x) / W, c); }
}

const R = plateRig({
  M: IR, k: K, wide: 1.04, chest: 1.02, armW: 0.92, rim: 4, neck: 0.2, pauldron: 0,
  helm: { ...BARBUTE, pal: { r: RU[1], s: RU[2], B: BO[4], b: BO[3], X: NE[5], x: NE[4], y: NE[2] } },
  stand: { hip: [0, 30], lean: 12, curl: 7, anT: [7, 31], w: 50, afT: [4, 24], hf: 'none', fn: [6, 0, 0], ff: [-7, 0, 0], ht: 4, hx: 1.5, hy: -1.5 },
  wlen: WLEN,
  springs: { rg: ['hip', 0.08, 0.2, 1.3, 0.6] },
  weapon: sword,
  // the gorget gone dark under the helm; a belt of rotten leather, its buckle an iron ring
  torso: ({ u, v, db, bl }) => {
    if (u > 16) return u > 16.8 ? VOID : IR[0];
    if (u > bl - 0.8 && u < bl + 0.9) { if (v > 1.6 && v < 3.2) return u > bl ? IR[3] : IR[1]; return LT[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
    return undefined;
  },
  // the far hand, bone, is drawn behind his far arm (it hangs out of the vambrace's cuff), and the back of the tabard
  back: (L, { T, g, p }) => { if (!p.heap) tabard(L, T, g, p, true); if (p.hf === 'none' && !p.noHand) boneHand(L, T, g.armF, p.bh || 'hook'); },
  backSep: GV[0],
  skirt: (L, { T, g, p }) => { tabard(L, T, g, p, false); spaulder(L, T, g, g.armF, true); },
  skirtSep: GV[0],
  over: (L, { T, g, p }) => { if (!p.noRibs) ribs(L, T, g); },
  front: (L, ctx) => {
    const { F, T, g, p, head } = ctx;
    // the sword's own pixels are left as they are
    let skip = null; if (p.wn !== null) { skip = F.layer(); sword(skip, T(g.armN.hand), g.wu, p); }
    if (p.floorW) { skip = skip || F.layer(); const [x, h, w] = p.floorW; sword(skip, T([x, -h]), snapU(dir(w)), { ...p, w, lying: 1 }); }
    // the near spaulder over the arm, weathered with the rest
    spaulder(L, T, g, g.armN, false);
    const all = Img.from(F.img); all.blit(L, 0, 0);
    weather(L, ctx, { img: all, skip, head, dirt: p.dirt });
    if (p.mound) mound(L, T, p.mound);
    if (p.clods) clods(L, T, p.clods);
    if (p.bones) looseBones(L, T, p.bones);
    if (p.looseHand) { const [x, h, ang, sh] = p.looseHand; boneHand(L, T, { el: [x - Math.sin(ang * Math.PI / 180) * 4, -h - Math.cos(ang * Math.PI / 180) * 4], hand: [x, -h] }, sh); }
    if (p.fan) drawFan(L, p.fan, T, F.img);
  },
});
const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

// the light's states are helms of their own at each angle the rig would choose; the helm loose, it is empty
{ const HK = BARBUTE.shear;
  for (const [s, g] of Object.entries(LIGHTS)) { const H = { ...R.cfg.helm, g }; R.HELMS['level' + s] = H; R.HELMS['nod' + s] = shear(H, HK); R.HELMS['back' + s] = shear(H, -HK); }
  // knocked loose (rows slid, as the rig's own): in the air, and come to rest on its chin
  for (const [key, k] of [['air', 0.5], ['rest', 0.36]]) for (const [s, g] of [['', BARBUTE.g], ...Object.entries(LIGHTS)]) {
    const H = shear({ ...BARBUTE, g }, k); R.HELMS[key + s] = { ...H, at: [Math.floor(H.g[0].length / 2), H.g.length - 1] }; } }
const helmKey = (p) => { const d = (p.ht || 0) + 0.4 * (p.lean + (p.curl || 0)); return d > 9 ? 'nod' : d < -9 ? 'back' : 'level'; };
const withLight = (A) => { for (const an of Object.values(A)) for (const fr of an.frames) if (fr.p.gl && !fr.p.helm && !fr.p.helmOff) fr.p.helm = helmKey(fr.p) + fr.p.gl; return A; };

// the blow's smear: the sector the blade swept about his fist, in its own iron and all of it dither: broken over the
// first third out from the fist, densest at the point's radius (never solid), a lit rim along the point's path over the
// last third only; nothing over the figure
function drawFan(L, fn, T, under) {
  const c = T(fn.c), R1 = fn.r1;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    if (under.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r > R1 || r < 2) continue;
    let an = Math.atan2(dy, dx); while (an < fn.a0) an += Math.PI * 2; while (an > fn.a0 + Math.PI * 2) an -= Math.PI * 2;
    const t = (an - fn.a0) / (fn.a1 - fn.a0); if (t < 0 || t > 1) continue;
    const k = r / R1, rim = R1 - r < 1.3 && t > 0.84;
    if (k < 0.34 && (t < 0.85 || bayer(x, y) >= 0.1)) continue;                              // the first third: broken
    const d = rim ? 0.55 : 0.46 * t ** 4 * (0.45 + 0.55 * k);
    if (bayer(x, y) >= d) continue;
    L.px(x, y, rim ? IR[5] : d > 0.2 ? IR[4] : IR[3]);
  }
}
const fanOf = (c, ta, tb, sweep, dirn = 1) => {
  const r1 = len(sub(tb, c)), s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]);
  if (dirn > 0) while (a1 < s0) a1 += Math.PI * 2; else while (a1 > s0) a1 -= Math.PI * 2;
  return { c, a0: Math.abs(a1 - s0) > sweep ? a1 - Math.sign(a1 - s0) * sweep : s0, a1, r1 };
};
const fan = (a, b, sweep = 1.2) => fanOf(solve(b).armN.hand, tipOf(a), tipOf(b), sweep);

function anims() {
  // idle: hunched over the low point of his sword, nothing in him breathing: the skull lolls in the helm and the light
  // gutters, then the head comes up with a jerk and the light flares; the far hand of bone twitches
  const idle = { loop: true, frames: [
    f(12, P({})),
    f(8, P({ hip: [0, 29.5], curl: 9, ht: 6, anT: [7, 30.5], w: 48, gl: 'd', bh: 'open' })),
    f(12, P({ hip: [0, 29], curl: 10, ht: 8, hx: 1, anT: [7, 30], w: 47, afT: [4, 23], gl: 'd' })),
    f(8, P({ ht: -2, gl: 'f', bh: 'open' })),
  ] };

  // walk: a heavy shamble, a step and a drag: the near foot steps out, and three frames after it lands the far one is
  // dragged up along the floor on its toe to come down beside it; the body dips onto the good leg; the sword's point
  // carried low before him
  const W = { adv: 2.75, x0: 6, n: 8, pl: 5, lift: [2.6, 3.6, 2] };
  const planted = (j, x0) => x0 - Math.round(W.adv * j);
  const plantN = (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W); return j < W.pl - 1 ? [planted(j, W.x0), 0, 0] : j === W.pl - 1 ? [planted(j, W.x0) + 2, q[1], q[2]] : q; };
  const dragF = (i) => {
    const j = ((i % 8) + 8) % 8, x0 = W.x0 - Math.round(W.adv * 3);
    if (j < W.pl) return [planted(j, x0), 0, 0];
    const t = (j - W.pl + 1) / (8 - W.pl + 1); return [Math.round(lerp(planted(W.pl - 1, x0) + 2, x0, t)), 2, 20];   // dragged on its toe
  };
  const bob = [0, -0.5, -1, -0.5, 0, 0.5, 0.5, 0], sway = [0, 0.5, 1, 0.5, 0, -0.5, -1, -0.5];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(6, P({
    hip: [0, 30 + bob[i]], lean: 13 + sway[i], curl: 7, tw: sway[i] * 0.3, fn: plantN(i), ff: dragF(i + 5),
    anT: [7 + sway[i], 31 + bob[i] * 0.5], w: 50 - sway[i] * 3, afT: [4 - sway[i] * 2, 24 + bob[i]], ht: i % 4 === 2 ? 4 : 0, bh: i % 2 ? 'open' : 'hook',
  }), { adv: W.adv })) };

  // the cut: the sword hauled up off the low guard and hung behind his helm, the arm over and behind the crown so the
  // T of his face and the light in it stay clear, the light flaring (the tell); then over the top as he lurches in, level
  // through your head, and on down to his waist; the front foot lifts as he draws back and is planted on its mark
  const a0 = P({ hip: [-1, 30], lean: 6, curl: 4, anT: [0, 42], w: 205, wBack: 1, ht: -2, gl: 'f' });
  const a1 = P({ hip: [-2, 30], lean: -4, curl: -2, tw: -0.5, anT: [-9, 60], w: 228, wBack: 1, afT: [6, 30], fn: [5, 0, -12], ht: -6, gl: 'f' });
  const a2 = P({ hip: [1, 30], lean: 8, curl: 2, tw: 0.2, anT: [6, 64], w: 158, afT: [5, 28], fn: [11, 1, -4], ht: -2, gl: 'f' });
  const a3 = P({ hip: [4, 28], lean: 22, curl: 6, tw: 0.8, anT: [23, 46], w: 92, afT: [3, 24], fn: [14, 0, 0], ff: [-6, 2, 18], ht: 4 });
  const a4 = P({ hip: [4, 27], lean: 25, curl: 7, tw: 1, anT: [24, 42], w: 80, afT: [2, 22], fn: [14, 0, 0], ff: [-6, 2, 20], ht: 6 });
  const a5 = P({ hip: [4, 27], lean: 27, curl: 8, tw: 1, anT: [22, 38], w: 72, afT: [2, 21], fn: [14, 0, 0], ff: [-6, 2, 20], ht: 8, gl: 'd' });
  const a6 = P({ hip: [2, 29], lean: 18, curl: 7, tw: 0.4, anT: [16, 28], w: 56, fn: [10, 2.6, -6], ff: [-7, 0, 0], ht: 4, gl: 'd' });
  const a7 = { ...mix(a6, GUARD, 0.65), w: 52, fn: [6, 0, 0], ff: [-7, 0, 0], gl: undefined };
  const attack = { loop: false, frames: [
    f(4, a0), f(11, a1, { ev: { tell: 1 } }),
    f(2, a2),
    f(2, { ...a3, fan: fan(a2, a3, 0.9) }, { hit: [29, -48, 27, 8] }),
    f(5, { ...a4, fan: fan(a3, a4, 0.5) }, { hit: [31, -42, 27, 9] }),
    f(3, a5, { hit: [30, -39, 27, 12] }),
    f(4, a6), f(5, a7),
  ] };

  // hurt: the blow knocks him back on his heels, the helm snapped up and the light flaring, earth shaken out of the
  // harness; then he sags back over the sword
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 30], lean: -4, curl: 0, anT: [8, 32], w: 80, afT: [-2, 30], bh: 'open', fn: [6, 2, -12], ht: -12, gl: 'f', clods: [[-17, 27, 2], [15, 17, 2], [-15, 11, 3]] })),
    f(8, P({ hip: [-1, 30], lean: 8, curl: 5, anT: [11, 27], w: 58, afT: [3, 25], ht: 2, clods: [[-18, 16, 2], [16, 6, 2]] })),
  ] };

  // the rise: under the earth his near hand comes up through it, throwing clods; the far hand of bone after it, and
  // the crown of the helm; both hands on the floor, he heaves his head and shoulders up out of it; he drags the sword up
  // out of the grave and leans on it, its point still in the earth, to get a foot under him; he stands, pulling it
  // free and shedding earth. Nothing below the floor is drawn
  const rise = { loop: false, frames: [
    f(8, P({ hip: [-4, -19], lean: 40, curl: 6, anT: [9, 11], w: 180, wn: null, hn: 'open', afT: [-2, -12], fn: [-10, -28, 0], ff: [-12, -30, 0], hy: -11, gl: 'd', dirt: 1, mound: [7, 12, 2], clods: [[3, 10, 0], [13, 7, 1], [0, 5, 2]] })),
    f(6, P({ hip: [-5, -12], lean: 56, curl: 10, anT: [13, 2], w: 180, wn: null, hn: 'open', afT: [3, 6], bh: 'hook', fn: [-12, -26, 0], ff: [-14, -28, 0], hy: -4, gl: 'd', dirt: 1, mound: [6, 18, 2.5], clods: [[-4, 10, 1], [10, 13, 0]] })),
    f(6, P({ hip: [-4, -5], lean: 46, curl: 8, anT: [12, 2], w: 180, wn: null, hn: 'open', afT: [3, 2], bh: 'hook', fn: [-10, -22, 0], ff: [-12, -24, 0], ht: 4, dirt: 1, mound: [4, 22, 3], clods: [[-9, 13, 0], [14, 9, 2], [1, 18, 1]] })),
    f(8, P({ hip: [-2, 6], lean: 40, curl: 8, anT: [13, 2], w: 180, wn: null, hn: 'open', afT: [5, 2], bh: 'hook', fn: [-8, -10, 0], ff: [-10, -14, 0], ht: 6, gl: 'f', dirt: 1, mound: [2, 24, 3], clods: [[-9, 7, 1], [15, 5, 0]] })),
    f(8, P({ hip: [-1, 14], lean: 32, curl: 8, anT: [14, 11], w: 4, afT: [6, 3], bh: 'hook', fn: [8, 0, 0], ff: [-6, -6, 0], ht: 4, dirt: 1, mound: [1, 26, 3], clods: [[16, 6, 2]] })),
    f(8, P({ hip: [0, 20], lean: 26, curl: 8, anT: [14, 15], w: 8, afT: [8, 12], bh: 'hook', fn: [8, 0, 0], ff: [-6, 2, 24], ht: 4, dirt: 1, mound: [0, 26, 2.5], clods: [[-9, 9, 0]] })),
    f(8, P({ hip: [0, 26], lean: 17, curl: 8, anT: [9, 26], w: 36, afT: [5, 21], fn: [7, 0, 0], ff: [-7, 0, 0], ht: 4, dirt: 1, mound: [0, 22, 1.5], clods: [[-12, 5, 1]] })),
    f(6, P({})),
  ] };

  // death: the blow rocks him back and the light flares; then whatever held the bones together lets go: the harness
  // drops straight down where it stands, the knees going and the sword falling out of the hand, and the helm tips off
  // the empty gorget, the skull still in it; he lands sat on the floor, the legs sprawled out before him and the body
  // slumped over them, the helm landing on its chin past his feet with the light going out in it, ribs and the hand of
  // bone falling out of what is left: a headless harness sat in a heap
  const sat = { tw: 0, wn: null, hn: 'open', hf: 'none', bh: 'hook' };
  const heap = P({ ...sat, hip: [-7, 5], lean: 38, curl: 22, fn: [16, 0, -14], ff: [12, 0.5, -14], an: [26, 24], af: [12, 16], floorW: [10, 1.5, 84], floorBack: 1, helmOff: { x: 37, h: 1, k: 'resto' }, bones: [[3, 1.5, 100, 4], [-17, 1.5, 76, 4]], looseHand: [-19, 2, 120, 'open'], noHand: 1, heap: 1 });
  const death = { loop: false, frames: [
    f(5, P({ hip: [-3, 30], lean: -6, curl: -2, anT: [9, 34], w: 90, afT: [-3, 30], bh: 'open', fn: [6, 2.5, -14], ht: -12, gl: 'f' })),
    f(6, P({ hip: [-1, 21], lean: 8, curl: 6, anT: [13, 16], w: 22, afT: [4, 14], bh: 'open', fn: [11, 0, 0], ff: [-6, 0, 0], ht: 10, gl: 'd', clods: [[-13, 18, 1], [-16, 9, 0]] })),
    f(7, P({ ...sat, hip: [-4, 11], lean: 20, curl: 12, fn: [12, 0, -14], ff: [6, 0.5, 0], an: [30, 16], af: [20, 12], floorW: [18, 1.5, 96], helmOff: { x: 16, h: 26, k: 'aird' }, bones: [[2, 12, 160, 3]] })),
    f(5, P({ ...sat, hip: [-6, 6], lean: 32, curl: 18, fn: [15, 0, -14], ff: [10, 0.5, -14], an: [28, 20], af: [14, 14], floorW: [11, 1.5, 86], floorBack: 1, helmOff: { x: 28, h: 1, k: 'restd' }, bones: [[3, 6, 120, 4]], looseHand: [-15, 8, 150, 'hook'], noHand: 1 })),
    f(3, P({ ...heap, lean: 36, helmOff: { x: 33, h: 1, k: 'resto' } })),
    f(18, heap),
    ...[0.3, 0.55, 0.8].map((d) => f(5, heap, { o: { dissolve: d } })),
  ] };
  return withLight({ rise, idle, walk, attack, hurt, death });
}
export const kind = () => R.kindOf(traversal(anims, { k: 0.75 }));   // jump and land: tools/art/foes/_plated.mjs
export const rig = R;

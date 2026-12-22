// The Charnel Knight (kind `charnelknight`, atlas foe_citydead) on the garrison's plate rig (tools/art/foes/_plate.mjs),
// in the armiger's harness (tools/art/foes/_armiger.mjs) with a design of his own: a knight of the old castle, buried in
// his plate in the Bone Yards, who claws his way back up out of the earth. What walks is a skeleton in armour, a head
// over a man and hunched, the skull thrust out before him: bare bone in a coif of rusted mail, a grave-light (the city's
// necromancy, green, not the garrison's oath) in both sockets and the teeth bared; iron plate rusted at every edge, the
// breast torn open under his chin and the ribs showing in the dark of it; the far pauldron lost and that arm bare bone to
// the fingers; a shroud of grave-green wool rotted to rags at his back and at his belt, hanging by its own weight
// (tools/art/foes/_drape.mjs); earth caked on his sabatons and greaves; a long sword notched and rusted, its point
// snapped off, carried low before him. He drags the far foot. To die the bones in him let go all at once: the harness
// drops straight down where it stands, the skull falls off it in its coif and the light goes out, and the arm of bone
// falls out of what is left. Timing, boxes and events are the old clips' to the tick (src/foes/citydead.js reads them;
// citydead.mjs puts them in the family's form); the rig's Z grows them with him.
import { traversal } from './_plated.mjs';
import { armiger } from './_armiger.mjs';
import { plateRig, scaled, scaleNow, f, add, sub, len, dir, perp, lerp, clamp, local, bar, blend, litSide, unit, shear, snapU, dot2, neg, L2 } from './_plate.mjs';
import { bayer } from './_garrison.mjs';
import { vnoise, Img } from '../px.mjs';
import { ENV, PHOBOS as PH, FOES_DEAD as FD, ZOMBIE as ZB } from '../palette.mjs';

const IR = ENV.iron, RU = ZB.rust, DT = ZB.dirt, EA = ENV.earth, BN = FD.bone, MW = FD.marrow, GV = PH.grave, NE = PH.necro, LT = PH.leather;
const K = 1.0, Z = 1.2;
// the harness: black iron with no polish left on it (its glint is only its lightest grey)
const M = [IR[0], IR[1], IR[2], IR[3], IR[4], IR[5], IR[5]];

// ---- the head: a skull in a coif of mail. 0-5 the coif's iron, r s rust on it (dark, mid); n b B W H the bone (the plum
// of its hollows to the ivory of the brow); k the dark of the sockets, the nose and between the teeth; X x the
// grave-light in the near socket (its core, its glow), y the far socket's ember, p the dark of a socket the light spills
// into when it flares. Seen a little off the side, so both sockets show: the near one whole, the far one at the front
// edge of the face past the bridge of the nose. The coif is torn back off the brow and hangs to the shoulders behind the
// jaw; the jaw hangs open a pixel on its hinge
const SKULL = { at: [9, 18], shear: 0.2, g: [
  '.......3344.......',
  '.....23344554.....',
  '...1223sr455554...',
  '..12233rrWWWH55...',
  '..1223BWWWWWWHH...',
  '.11223BWWWWWWHH...',
  '.1122BBWWWWWWWHW..',
  '.1223BBkkkkBWkkW..',
  '.1122BBkXxpBWpyk..',
  '.1rs3bBBkkkBBkkB..',
  '.1rr2bBBWWWkkBB...',
  '..1r2kbBBBBBkBW...',
  '..122kbBWkWkWkW...',
  '..1223kbkkkkkk....',
  '..1122kbBkWkWk....',
  '...12srkbBBBB.....',
  '...11rr2kBb.......',
  '...112233bB.......',
  '..11223322Bb......'] };
// the grave-light's states: lit (as drawn), flared (it fills the sockets), guttering, out
const swapRows = (rows, m) => rows.map((row) => [...row].map((c) => m[c] ?? c).join(''));
const LIT = swapRows(SKULL.g, { p: 'k' });
const LIGHTS = { f: swapRows(SKULL.g, { p: 'x', x: 'X', y: 'X' }), d: swapRows(SKULL.g, { p: 'k', X: 'x', x: 'y', y: 'z' }), o: swapRows(SKULL.g, { p: 'k', X: 'k', x: 'k', y: 'k' }) };
// bones let go out of the harness: [x, h, angle, length], each a shaft with its knuckled ends (drawn under the rig's
// scale: the places are the clip's own numbers, grown here)
function looseBones(L, T, list) {
  const k = scaleNow();
  for (const [x, h, ang, l] of list) {
    const q = T([x * k, -h * k]), u = snapU(dir(ang)), n = perp(u), lf = litSide(n);
    for (let t = 0; t <= l; t += 0.4) { const e = t < 1.2 || t > l - 1.2, c = add(q, u, t); L.px(Math.floor(c[0]), Math.floor(c[1]), BN[3]); const o = add(c, n, lf * (e ? 1 : 0.7)); L.px(Math.floor(o[0]), Math.floor(o[1]), e ? BN[4] : BN[2]); if (e) { const o2 = add(c, n, -lf); L.px(Math.floor(o2[0]), Math.floor(o2[1]), BN[2]); } }
  }
}

// ---- the sword: a knight's long sword gone to rust, broad in the blade, notched along both edges and its point snapped
// off on a slant; the grip's leather rotted to the wood, a long cross bent down at its far end, a wheel pommel. Measured
// from the near fist: WLEN is where the point was (the blows' boxes are measured to it), the break a hand short of it
const BLADE = 31, WLEN = BLADE + 2.5, NOTCH = [[7.5, 1, 1.5], [13, -1, 1.2], [18.5, 1, 1.9], [23, -1, 1.4], [26.5, 1, 1.1]];
// The rust on it is kept to patches of two by two: drawn twice, with and without, a pixel of rust in no square of its
// own tone shows the bare iron under it
const RUSTY = new Set(RU);
function sword(L, h, u, p) {
  const A = new Img(L.w, L.h), B = new Img(L.w, L.h); swordOf(A, h, u, p, true); swordOf(B, h, u, p, false);
  const own = (x, y, c) => A.get(x, y) === c, sq = (x, y, c) => [[0, 0], [-1, 0], [0, -1], [-1, -1]].some(([dx, dy]) => own(x + dx, y + dy, c) && own(x + dx + 1, y + dy, c) && own(x + dx, y + dy + 1, c) && own(x + dx + 1, y + dy + 1, c));
  const q = h.map(Math.round), r = Math.ceil(44 * scaleNow());   // (as far as a bigger man's blade reaches)
  for (let y = Math.max(0, q[1] - r); y < Math.min(L.h, q[1] + r); y++) for (let x = Math.max(0, q[0] - r); x < Math.min(L.w, q[0] + r); x++) {
    const c = A.get(x, y); if (!(c >>> 24)) continue; L.px(x, y, RUSTY.has(c) && !sq(x, y, c) ? B.get(x, y) : c);
  }
}
// (bar() hands its painter s across the blade with + toward the light: the tones go by that; the sword's own shape, its
// notches, its break and its bent quillon, goes by sg, the same edge of it whichever way it is turned)
function swordOf(L, h, u, p, rusty) {
  const n = perp(u), lit = litSide(n), dm = p.far ? 1 : 0, T = (i) => IR[clamp(i - dm, 0, 5)];
  // the grip: rotten leather over the wood, a pommel like a wheel
  bar(L, h, u, -5.4, 1.4, 0.9, (t, s) => (Math.abs(t + 2.8) < 0.5 ? DT[1] : s > 0 ? LT[3] : LT[1]));
  local(L, add(h, u, -7), u, n, 4, (a, b) => { const r = Math.hypot(a * 1.1, b); return r < 2.4 ? (r < 0.95 ? IR[1] : b * lit > 0.4 ? IR[4] : b * lit < -1 ? IR[1] : IR[2]) : 0; });
  // the cross: long and square, its far quillon bent down toward the blade and rusted through
  bar(L, add(h, u, 1.7), u, 0, 1.3, 4.8, (t, s) => { const sg = s * lit; if (sg < -3.6) return 0; return s > 3.6 ? IR[5] : s > 0.6 ? IR[4] : s > -1.4 || !rusty ? IR[2] : RU[1]; });
  bar(L, add(add(h, u, 3), n, -3.9), u, 0, 1.2, 0.6, () => (rusty ? RU[1] : IR[1]));
  // the blade: rust eating in from the shadowed edge in blooms and pitting the flat by the cross; the lit edge bare
  // iron between the notches (each a bite out of the edge, deepest at its middle), a dark fuller down the forte; the
  // point gone, snapped off on a slant
  bar(L, add(h, u, 3), u, 0, BLADE, 2.2, (t, s) => {
    const hw = 2.05; if (Math.abs(s) > hw) return 0;
    const sg = s * lit, edge = Math.abs(s) > hw - 0.85;
    if (t > BLADE - 4.6 + (sg + hw) * 1.05) return 0;
    for (const [nt, side, d] of NOTCH) if (sg * side > 0 && Math.abs(s) > hw - d * (1 - Math.abs(t - nt) / 1.5)) return 0;
    const bloom = rusty && vnoise(t / 5.5, 3, 11) < 0.34 + (t < 6 ? 0.2 : 0);
    if (edge && s > 0) return T(5);
    if (edge) return bloom ? RU[1] : T(1);
    if (t < BLADE * 0.6 && Math.abs(s) < 0.45) return bloom && t < 7 ? RU[1] : T(1);
    if (bloom && s < 0.2) return RU[s > 0 ? 2 : 1];
    return s > 0 ? T(4) : T(3);
  });
}

// ---- the bare hand of bone: the wrist's small bones, the palm's, three fingers hooked (or splayed), each a pixel wide
// with the dark between it and the next (drawn under the rig's scale, as the far arm is)
function boneHand(L, T, a, shape) {
  const hd = T(a.hand), uf = unit(T(a.el), hd), n = perp(uf), lf = litSide(n);
  const curl = shape === 'open' ? 0.22 : 0.85;
  const put = (q, c) => L.px(Math.floor(q[0]), Math.floor(q[1]), c);
  // the palm: a block of small bones, lit on the side the light falls
  for (let t = -0.4; t < 2.6; t += 0.4) for (const s of [-1.3, -0.5, 0.5, 1.3]) put(add(add(hd, uf, t), n, s), s * lf > 0.6 ? BN[5] : s * lf < -0.6 ? BN[3] : BN[4]);
  // the fingers: out from the knuckles and hooked under
  for (const [s, l] of [[-1.7, 3.6], [0, 4.4], [1.7, 3.4]]) {
    let q = add(add(hd, uf, 2.6), n, s), d = uf;
    for (let t = 0; t < l; t += 0.4) { q = add(q, d, 0.4); d = unit([0, 0], add(d, n, -curl * 0.15 * lf)); put(q, t > l - 1.3 ? BN[5] : BN[s * lf > 0 ? 4 : 3]); }
  }
}
// ---- the far arm, bare bone: the plate went from it with its pauldron. The humerus, a shaft with its head at the
// shoulder and its two knuckles at the elbow; the two bones of the forearm with the dark between them, closing to the
// wrist; the hand. A step down the bone's ramp from the skull, as every far limb is from its near one
function boneArm(L, T, a, p) {
  if (p.noHand) return;                                                            // (it has fallen out of the harness)
  const k = scaleNow(), sh = T(a.sh), el = T(a.el), hd = T(a.hand), ua = unit(sh, el), uf = unit(el, hd), lu = len(sub(el, sh)) / k, lf = len(sub(hd, el)) / k;
  const side = (u) => { const n = perp(u); return dot2(n, L2) >= 0 ? n : neg(n); };
  local(L, sh, ua, side(ua), lu + 5, (t, s) => {
    if (t < -1.8 || t > lu + 1.5) return 0;
    const hw = t < 1.2 ? 2.1 : t > lu - 1.6 ? 2.0 : 1.15; if (Math.abs(s) > hw || ((t < -1 || t > lu + 0.7) && Math.abs(s) > 1.3)) return 0;
    if (t > lu - 1.6 && Math.abs(s) < 0.45 && t > lu - 0.6) return MW[1];          // the notch between the knuckles
    return s > hw - 0.95 ? BN[4] : s < 0.95 - hw ? BN[2] : BN[3];
  });
  local(L, el, uf, side(uf), lf + 4, (t, s) => {
    if (t < 1.2 || t > lf - 0.2) return 0;
    const sp = lerp(1.3, 0.85, t / lf), d = Math.abs(Math.abs(s) - sp);
    if (d < 0.62) return s > 0 ? BN[4] : BN[3];
    return Math.abs(s) < sp ? MW[0] : 0;
  });
  boneHand(L, T, a, p.bh || 'hook');
}

// clods of earth thrown up or shaken loose: [x, h, shape], lumps of grave-dirt lit along their tops (4 3 2 1 down the
// dirt's ramp). Their places are the clip's own numbers, grown here with him
const CLOD = [['.43', '221'], ['43.', '322', '.1.'], ['.4', '32', '21'], ['.443.', '43322', '.2211'], ['.44.', '4332', '3221', '.11.']];
function clods(L, T, list) {
  const k = scaleNow();
  for (const [x, h, sz] of list) {
    const q = T([x * k, -h * k]), g = CLOD[sz % CLOD.length], x0 = Math.round(q[0]), y0 = Math.round(q[1]);
    g.forEach((row, j) => [...row].forEach((c, i) => { if (c !== '.') L.px(x0 + i, y0 + j, DT[+c]); }));
  }
}
// the earth he breaks out of, heaped low about the hole along the floor: [x, width, height]; its lit slope toward the
// light, clumps on its back
function mound(L, T, [x, w, h]) {
  const k = scaleNow(), o = T([x * k, 0]), hw = (w * k) / 2;
  for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) {
    const e = 1 - (i / hw) ** 2; if (e <= 0) continue;
    const hh = Math.round(h * k * e ** 0.6 + (vnoise(i / 3 + 5, 1, 61) - 0.5) * 1.2); if (hh < 1) continue;
    for (let j = 1; j <= hh; j++) L.px(Math.floor(o[0]) + i, o[1] - j, j === hh ? DT[i > 0 ? 4 : 3] : j === hh - 1 ? DT[3] : DT[2]);
  }
}
// the breast torn open (the armiger's `breast`: u up the trunk from the belt 6.3 to the neck 18, v forward): the whole
// front of the plate, ahead of its keel, is gone from the plackart to the collar. What is left ends in a ragged lip
// curled out toward the light; ahead of it is the dark of the empty chest and the ribs across that, bars of bone out
// to where the plate's front was, so the front of him is a ladder of ribs with the air between their ends
const UPX = (17 * K * Z) / 18;   // pixels to a unit up the trunk
function breast({ u, v, df, keel, p }) {
  if (p.noRibs || u < 8.4 || u > 15.7) return undefined;
  const tear = keel - 0.7 + (vnoise(u * 0.9, 1, 23) - 0.5) * 1.7;
  if (v < tear) return undefined;
  if (v < tear + 0.85) return IR[5];
  if (u < 8.9) return IR[1];
  const r = (((u * UPX + 1.5) % 2.5) + 2.5) % 2.5;
  if (r < 1.3) return df < 1.2 ? BN[5] : v > keel + 1.4 ? BN[4] : BN[3];
  return df < 1.3 ? 0 : MW[0];
}
// ---- the far leg has lost its cuisse: the thigh-bone bare from the hip to the knee's cop. `S` is the leg as the
// harness paints it: what of it lies from a hand above the knee down is kept, the femur laid under it
function boneThigh(L, S, T, lg, z) {
  const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), ut = unit(hp, kn), l = len(sub(kn, hp)), n0 = perp(ut), n = dot2(n0, L2) >= 0 ? n0 : neg(n0);
  local(L, hp, ut, n, l + 6 * z, (t, s) => {
    if (t < -2.6 * z || t > l) return 0;
    const hw = (t < 1.6 * z ? 2.3 : t > l - 3.4 * z ? 1.9 : 1.25) * z; if (Math.abs(s) > hw || (t < -1.6 * z && Math.abs(s) > 1.5 * z)) return 0;
    return s > hw - 1 ? BN[4] : s < 1 - hw ? BN[2] : BN[3];
  });
  const r = 20 * z, x0 = Math.floor(Math.min(kn[0], an[0]) - r), x1 = Math.ceil(Math.max(kn[0], an[0]) + r), y0 = Math.floor(kn[1] - r), y1 = Math.ceil(an[1] + r);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const c = S.get(x, y); if (!(c >>> 24)) continue;
    if ((x + 0.5 - kn[0]) * ut[0] + (y + 0.5 - kn[1]) * ut[1] > -3.9 * z) L.px(x, y, c);
  }
}

// ---- rust and grave-earth over the iron, riding on the bones so it moves with him: each bone's plates take blooms of
// rust from a smooth field laid in the bone's own space, thickest toward its lower end (where the wet ran) and kept off
// the lit rims, which stay bare iron; the greaves and the sabatons a crust of earth with a broken edge
const RUSTOF = new Map([[IR[2], DT[2]], [IR[3], RU[1]], [IR[4], RU[2]], [IR[5], RU[2]]]);
const EARTHOF = new Map([[IR[0], EA[0]], [IR[1], EA[1]], [IR[2], EA[2]], [IR[3], EA[3]], [IR[4], EA[4]], [IR[5], EA[5]]]);
function weather(L, ctx, o = {}) {
  const { F, g, T } = ctx, img = o.img || F.img, W = F.w, zk = scaleNow();
  // the bones: [from, to, half-width, seed, rust, earth from (0..1 down it) or null] (the armiger's plates are a little
  // fuller than the bone they ride, and grow with him)
  const bones = [
    [g.neck, g.hip, 7.8, 1, 0.5, null], [add(g.armN.sh, [0, -6]), add(g.armN.sh, [0, 6]), 7, 12, 0.5, null],
    [g.armN.sh, g.armN.el, 3.3, 2, 0.45, null], [g.armN.el, g.armN.hand, 3.1, 3, 0.5, o.dirt ? 0.4 : null],
    [g.legN.root, g.legN.knee, 4.8, 6, 0.45, o.dirt ? 0.5 : null], [g.legN.knee, g.legN.ankle, 4.2, 7, 0.5, 0.6],
    [g.legF.root, g.legF.knee, 4.8, 8, 0.45, o.dirt ? 0.5 : null], [g.legF.knee, g.legF.ankle, 4.2, 9, 0.5, 0.6],
    [add(g.legN.ankle, [-2, 1]), add(g.legN.ankle, [9, 2]), 3.4, 10, 0.3, -1], [add(g.legF.ankle, [-2, 1]), add(g.legF.ankle, [9, 2]), 3.4, 11, 0.3, -1],
  ].map(([a, b, hw, seed, rust, ef]) => { const A = T(a), Bq = T(b), u = unit(A, Bq); return { A, u, n: perp(u), l: len(sub(Bq, A)), hw: hw * zk, seed, rust, ef }; });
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

// ---- his design in the armiger's harness: black iron with rust for its gilt (every rim, hem, buckle and the roped
// neckline rusted through), one great domed pauldron left (the near one), the torn breast, and the shroud: three lengths
// of grave-green wool, rent up from their hems, that the drapery hangs and swings (cape from the collar, the tabard's
// front and back from the belt). He keeps his own head (the rig's helm: the skull in its coif, with its light's states)
const RUST = [RU[0], RU[0], RU[1], RU[1], RU[2], RU[2], RU[3]];
const ARMIGER = armiger({ id: 'charnelknight', Z, M, trim: RUST, cloth: GV, chest: 1.02, pauld: { k: 'dome', s: 0.9 }, breast,
  cape: { ramp: GV, len: 27, w: 12, n: 8, torn: true }, tabard: { ramp: GV, len: 15, w: 9, torn: true }, tail: { ramp: GV, len: 18, w: 11, torn: true } });
// the far limbs are not the harness's: the arm is bone (boneArm above, drawn at his scale) and the thigh is
const skin = (F, g, p, T, ctx) => {
  const s = ARMIGER.skin(F, g, p, T, ctx);
  return { ...s,
    arm: (L, a, far) => (far ? scaled(ctx.R.Z, () => boneArm(L, T, a, p)) : s.arm(L, a, far)),
    leg: (L, lg, far) => { if (!far) return s.leg(L, lg, far); const S = F.layer(); s.leg(S, lg, true); boneThigh(L, S, T, lg, ctx.R.k); } };
};
const R = plateRig({
  k: K, wide: 1.04, chest: 1.02, neck: 0.2,
  helm: { ...SKULL, g: LIT, pal: { r: RU[1], s: RU[2], n: BN[1], b: BN[2], B: BN[3], W: BN[4], H: BN[5], X: NE[5], x: NE[4], y: NE[3], z: NE[1] } },
  stand: { hip: [0, 30], lean: 12, curl: 7, anT: [7, 31], w: 50, afT: [12, 32], hf: 'none', fn: [6, 0, 0], ff: [-7, 0, 0], ht: 4, hx: 3.5, hy: -1 },
  wlen: WLEN,
  weapon: sword,
  // over everything: rust and earth on the iron, the earth he throws up, and what falls out of him (the clip's own
  // places, grown with him: the hook is drawn under the rig's scale)
  front: (L, ctx) => {
    const { F, T, g, p, head } = ctx, zk = scaleNow();
    // the sword's own pixels are left as they are
    let skip = null; if (p.wn !== null) { skip = F.layer(); sword(skip, T(g.armN.hand), g.wu, p); }
    if (p.floorW) { skip = skip || F.layer(); const [x, h, w] = p.floorW; sword(skip, T([x, -h]), snapU(dir(w)), { ...p, w, lying: 1 }); }
    weather(L, ctx, { img: F.img, skip, head, dirt: p.dirt });
    if (p.mound) mound(L, T, p.mound);
    if (p.clods) clods(L, T, p.clods);
    if (p.bones) looseBones(L, T, p.bones);
    if (p.looseHand) { const [x, h, ang, sh] = p.looseHand, hx = x * zk, hh = h * zk; boneHand(L, T, { el: [hx - Math.sin(ang * Math.PI / 180) * 4, -hh - Math.cos(ang * Math.PI / 180) * 4], hand: [hx, -hh] }, sh); }
    if (p.fan) drawFan(L, p.fan, T, F.img);
  },
  ...ARMIGER, skin,
});
const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

// the light's states are heads of their own at each angle the rig would choose
{ const HK = SKULL.shear;
  for (const [s, g] of Object.entries(LIGHTS)) { const H = { ...R.cfg.helm, g }; R.HELMS['level' + s] = H; R.HELMS['nod' + s] = shear(H, HK); R.HELMS['back' + s] = shear(H, -HK); }
  // knocked loose (rows slid, as the rig's own): in the air, and come to rest on its chin
  for (const [key, k] of [['air', 0.5], ['rest', 0.36]]) for (const [s, g] of [['', LIT], ...Object.entries(LIGHTS)]) {
    const H = shear({ ...SKULL, g }, k); R.HELMS[key + s] = { ...H, at: [Math.floor(H.g[0].length / 2), H.g.length - 1] }; } }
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

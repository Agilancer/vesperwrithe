// The ossuary's standing dead, second pass (set 3 of the beasts, oozes and haunted things, 20 December 2026): the
// Skull Pillar and the Vertebral Wyrm, drawn with the craft (_craft.mjs) for bones.mjs, which keeps their clips.
// Skipped by tools/bake_packs.mjs (the leading underscore).
//
// The Skull Pillar is a charnel totem at his own height: three men's skulls (each the Chattering Skull's eleven pixels
// from crown to chin, turned three-quarters to him) threaded on an iron stake with two neck bones between each, the
// stake's point standing out of the top one's crown, the whole set in a cairn of thigh bones with ribs standing up
// round its foot like fingers. Each skull is an outline turned by its own tilt and modelled from the one light; its
// sockets, nose and teeth are hand-pixelled grids set on points of the skull (turned by quarter turns only, as a grid
// may be), its jaw hinged under the cheekbone. The three are not one stamp: the top one looks up, cracked across the
// crown by the stake; the middle one is strapped to it by a rusted band across the brow; the lowest glowers chin down
// and is a step darker with the heap's shade.
//
// The Vertebral Wyrm is strung by the game from four pieces drawn at sixteen headings: a serpent's skull (a long
// snout, recurved fangs, a deep orbit with the red gaze in it, two horns swept back, the mandible hinged on its own),
// a length of spine (two vertebrae, each with its neural spine raked back and one long rib curving down and back) and
// a tail of shrinking vertebrae. Every piece is rasterised at its heading from points in its own space (a along the
// heading, b toward its back), never turned as a bitmap; at the two upright headings, where its back could be either
// side, a length of spine is seen from above (its ribs to both sides).
import { Frame, dir, add, clamp, lerp, INK, ENV, ZOMBIE, FD, clipFloor } from './_dead.mjs';
import { model, shape, taper, trace, despeckle, turn, stamp } from './_craft.mjs';

const BA = FD.boneAsh, BO = FD.boneOld, M = FD.marrow, FL = ENV.flame, IR = ENV.iron, RU = ZOMBIE.rust, GZ = FD.gaze;
const dark = (R, k = 1) => R.map((_, i) => R[Math.max(0, i - k)]);
const R0 = (q) => [Math.round(q[0]), Math.round(q[1])];

// ------------------------------------------------------------------------------------------------ a man's skull
// its own space: x toward the face, y down, the middle of the vault on (0, 0); 11 px from crown to chin
const SKULL = [[-5.4, -0.6], [-4.9, -3.4], [-2.6, -5.3], [0.8, -5.6], [3.6, -4.6], [5.1, -2.6], [5.4, -0.4], [5.2, 1.6], [4.7, 3.1], [0.4, 3.2], [-1.8, 2.2], [-3.8, 1.8], [-5.0, 1.0]];
const JAW = [[-2.4, 1.4], [-0.8, 2.5], [4.4, 2.6], [4.9, 4.0], [3.8, 5.2], [0.2, 4.9], [-1.9, 3.9]];
const HINGE = [-1.8, 1.8];
// a grid turned by quarter turns clockwise, or mirrored
const cw = (rows) => Array.from({ length: rows[0].length }, (_, x) => rows.map((r) => r[x]).reverse().join(''));
const quarter = (rows, n) => { let r = rows; for (let i = 0; i < ((n % 4) + 4) % 4; i++) r = cw(r); return r; };
const mirror = (rows) => rows.map((r) => [...r].reverse().join(''));
// a grid set with its middle on q
function set(L, rows, pal, q, o = {}) { let r = o.flip ? mirror(rows) : rows; r = quarter(r, o.q || 0); stamp(L, r, pal, [q[0] - (r[0].length - 1) / 2, q[1] - (r.length - 1) / 2], [0, 0], { only: o.only }); }
const SOCK = { n: ['.kk', 'kkk', 'kgk', '.k.'], f: ['kk', 'gk', 'k.'], nK: ['.kk', 'kOk', 'kgg', '.k.'], fK: ['kO', 'gk', 'k.'], nH: ['.OO', 'OOg', 'Ogg', '.O.'], fH: ['Og', 'gg', 'O.'] };
// the same skull seen from the front (the pillar's faces coming round)
const FRONT = ['...23443...', '..2334443..', '.223444443.', '.223444443.', '.2kkk3kkk3.', '.2kgk3kgk3.', '.22kk3kk33.', '..223k333..', '..2tntnt3..'];
const FRONTK = ['...23443...', '..2334443..', '.223444443.', '.223444443.', '.2kOk3kOk3.', '.2kgg3kgg3.', '.22kk3kk33.', '..223k333..', '..2tntnt3..'];
const FJAW = ['..1ntntn2..', '...12232...'];
// o: c (frame px: the vault's middle), tilt (deg, + nose up), jaw (deg open), B (ramp), eye (the light's colour, null
// gone out), hot (0 the ember, 1 kindled, 2 white-hot), fire (0..3 in the mouth), gout (the spit leaving), flip (facing
// the other way), view 'f' (from the front), band (the rusted strap), crack (the crown split)
function skull(F, o) {
  const B = o.B || BA, s = o.flip ? -1 : 1, tl = -(o.tilt || 0) * s, C = o.c, jaw = (o.jaw || 0) * s;
  const at = (q) => turn([C[0] + q[0] * s, C[1] + q[1]], C, tl), jt = (q) => { const h = [C[0] + HINGE[0] * s, C[1] + HINGE[1]], w = turn([C[0] + q[0] * s, C[1] + q[1]], h, jaw); return turn(w, C, tl); };
  const qn = Math.round(tl / 90), glow = o.eye, hot = o.hot || 0, lit = (o.fire || 0) >= 3 || o.gout, pal = { k: M[0], g: glow || M[2], t: lit ? FL[4] : B[5], n: B[1], O: FL[hot > 1 ? 3 : 2] };   // lit: the fire's light on its teeth and cheek
  const keep = (c) => c === pal.g || c === B[5] || c === B[1] || c === M[0] || c === pal.O || c === RU[3] || FL.includes(c);
  if (o.view === 'f') {   // from the front: a grid (it is held ten ticks as the faces come round)
    const P2 = { 1: B[1], 2: B[2], 3: B[3], 4: B[4], k: M[0], g: pal.g, t: B[5], n: B[1], O: pal.O }, jd = Math.round((o.jaw || 0) / 8);
    F.part((L) => { if (jd) L.rect(Math.round(C[0]) - 3, Math.round(C[1]) + 3, 7, jd + 1, M[0]); set(L, FJAW, P2, [C[0], C[1] + 4.5 + jd]); }, { sep: INK });
    F.part((L) => set(L, hot ? FRONTK : FRONT, P2, [C[0], C[1] - 1]), { sep: INK });
    return;
  }
  const fire = o.fire || 0;
  // the mouth: the dark between the teeth (or the fire swelling in it), laid first so the teeth go over it
  if ((o.jaw || 0) > 3) F.part((L) => {
    const up = at([4.7, 3.1]), dn = jt([4.5, 2.6]), m = shape(L, [at(HINGE), at([4.8, 2.4]), at([4.8, 3.2]), jt([4.6, 3.0]), jt([4.4, 2.4])], false), f0 = [(up[0] + dn[0]) / 2, (up[1] + dn[1]) / 2];   // the fire sits in the gape, between the two rows of teeth
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (m.a(x, y)) { const d = Math.hypot(x - f0[0], y - f0[1]); L.px(x, y, !fire ? M[0] : d < fire * 1.3 ? FL[4] : d < fire * 2.4 ? FL[3] : d < fire * 3.4 ? FL[2] : FL[1]); }
  });
  F.part((L) => {
    const m = shape(L, JAW.map(jt));
    model(L, m, B, { depth: 0.6, lo: 2, hi: 3, gamma: 0.8, amb: 0.4, rim: 0, blur: 0 });
    set(L, ['tntnt'], pal, jt([2.6, 2.7]), { q: qn, flip: o.flip, only: (x, y) => m.a(x, y) });
    despeckle(L, { keep });
  }, { sep: INK });
  F.part((L) => {
    const m = shape(L, SKULL.map(at)), on = (x, y) => m.a(x, y);
    const res = model(L, m, B, { depth: 0.9, lo: 2, hi: 4, gamma: 0.9, amb: 0.3, rim: 0, blur: 1 });
    set(L, hot > 1 ? SOCK.nH : hot ? SOCK.nK : SOCK.n, pal, at([-1.0, -0.5]), { q: qn, flip: o.flip, only: on });
    set(L, hot > 1 ? SOCK.fH : hot ? SOCK.fK : SOCK.f, pal, at([2.8, -0.8]), { q: qn, flip: o.flip, only: on });
    trace(L, [at([1.2, 0.4]), at([1.2, 1.4])], M[0], { only: on });
    trace(L, [at([2.6, 1.0]), at([4.6, 0.7])], B[5], { only: (x, y) => on(x, y) && res.f.d(x, y) > 0.6 && L.get(x, y) !== M[0] });
    set(L, ['tntnt', 'nnnnn'], pal, at([2.4, 2.2]), { q: qn, flip: o.flip, only: on });
    if (lit) trace(L, [at([3.2, 3.1]), at([5.1, 2.6])], FL[3], { only: (x, y) => on(x, y) && L.get(x, y) !== pal.t });   // the fire's light under the teeth, along the lower cheek
    if (o.crack) { trace(L, [at([-0.6, -5.6]), at([-1.2, -3.8]), at([-0.2, -2.8])], B[1], { only: on }); }
    despeckle(L, { keep });
  }, { sep: INK });
  // the fire: a tongue swelling out between the teeth; let go, a gout ahead of the face
  if (fire > 1 || o.gout) F.part((L) => {
    // it leaves from the gape: from between the upper teeth and the dropped jaw's, out along the way the face looks
    const up = at([4.6, 3.1]), dn = jt([4.4, 2.6]), g0 = [(up[0] + dn[0]) / 2, (up[1] + dn[1]) / 2], off = [g0[0] - at([4.4, 2.6])[0], g0[1] - at([4.4, 2.6])[1]], sh = (q) => [q[0] + off[0], q[1] + off[1]];
    const len = o.gout ? 9.5 : 1.2 + fire * 1.1, a = g0, b = sh(at([4.4 + len * 0.5, 2.5 - (o.gout ? 0.5 : 0.2)])), c = sh(at([4.4 + len, 2.6 - (o.gout ? 0 : 0.6)]));
    const m = shape(L, taper([[a[0], a[1], o.gout ? 1.5 : 0.9 + fire * 0.25], [b[0], b[1], o.gout ? 2.6 : 0.8 + fire * 0.3], [c[0], c[1], 0.4]], 4), false);
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (m.a(x, y)) { const e = !m.a(x, y - 1) || !m.a(x, y + 1) || !m.a(x + s, y); L.px(x, y, e ? FL[2] : m.a(x, y - 2) && m.a(x, y + 2) ? FL[4] : FL[3]); }
    if (o.gout) for (const [dx, dy] of [[len + 2, 0.4], [len - 1, -2.6]]) { const q = R0(sh(at([4.4 + dx, 2.4 + dy]))); L.rect(q[0], q[1], 2, 1, FL[3]); L.px(q[0] + (s > 0 ? 0 : 1), q[1] + 1, FL[2]); }
  });
}

// one long bone from a to b (frame px), its ends swollen into the joints
function bone(L, a, b, w, R, o = {}) {
  const m = shape(L, taper([[a[0], a[1], w * (o.ka ?? 1.25)], [lerp(a[0], b[0], 0.5), lerp(a[1], b[1], 0.5), w * 0.62], [b[0], b[1], w * (o.kb ?? 1.2)]], 3), false);
  model(L, m, R, { depth: 0.6, lo: o.lo ?? 1, hi: o.hi ?? 4, blur: 0, rim: o.rim ?? 1, amb: 0.32 }); return m;
}
// a neck bone seen side on: a disc two pixels deep with its process standing out behind
function neckBone(L, c, R, s = 1) {
  const x = Math.round(c[0]), y = Math.round(c[1]);
  L.rect(x - 2, y, 5, 1, R[3]); L.rect(x - 2, y + 1, 5, 1, R[2]); L.px(x + 2 * s, y, R[4]); L.rect(x - 2 * s - (s > 0 ? 2 : -1), y, 2, 1, R[2]); L.px(x - 2 * s, y + 1, R[1]);
}

// ------------------------------------------------------------------------------------------------ the Skull Pillar
// Pose: jaw { t, m, b } (0..3), glow { t, m, b } (1 kindled, 2 white-hot), fire { t, m } (0..3 in that mouth), gout
// ('t' | 'm': the spit leaving), sw [b, m, t] (each skull's shift along the floor), tip { t, m, b } (deg added to its
// tilt), view { t, m, b } ('f' from the front, 'r' turned to the other side), fall (1..4: coming down), dead
const ROW = { b: -17.3, m: -32.3, t: -47.3 }, TILT = { b: -6, m: 0, t: 6 }, JDEG = [0, 10, 18, 28];
// where each skull is as the pillar comes down: [x, y (up), tilt, jaw]
const FALL = {
  1: { t: [-4, 53, 44, 24], m: [5, 31, -22, 20], b: [2, 17, -18, 14], chips: [[-8, 42], [7, 40], [-5, 24], [8, 22]] },
  2: { t: [-9, 33, 104, 24], m: [10, 16, -58, 22], b: [3, 12, -34, 12], chips: [[-15, 22], [13, 30], [-8, 9], [16, 12]] },
  3: { t: [-13, 8, 160, 18], m: [13, 6.5, -92, 14], b: [3, 9.5, -44, 10], chips: [[-19, 4], [18, 6], [-6, 2], [21, 1]] },
  4: { t: [-13, 6, 172, 12], m: [13, 5.6, -96, 8], b: [3, 9, -46, 8], chips: [[-20, 1], [19, 1], [-6, 1], [22, 1]] },
};
export function pillarFrame(p) {
  const F = new Frame(72, 88, 34, 78), T = (q) => F.P(q), R = BA, RD = dark(BA), fall = p.fall || 0, sw = p.sw || [0, 0, 0], SW = { b: sw[0], m: sw[1], t: sw[2] };
  // the cairn's far bones, lying along the flags
  F.part((L) => { bone(L, T([-14, -1.6]), T([-2, -3.2]), 1.4, RD, { hi: 3 }); bone(L, T([14.2, -1.6]), T([3, -2.8]), 1.4, RD, { hi: 3 }); });
  // the stake: black iron, its point out of the top skull's crown; broken off short once the pillar comes down
  F.part((L) => {
    const top = fall ? -23 : -58.4, a = T([-1.2, -6]), b = T([-1.2, top]);
    for (let y = Math.round(b[1]); y <= Math.round(a[1]); y++) { const w = !fall && y - Math.round(b[1]) < 3 ? 1 : 2; L.rect(Math.round(a[0]) + (w === 1 ? 1 : 0), y, w, 1, IR[2]); if (w === 2) L.px(Math.round(a[0]) + 1, y, IR[y % 5 === 0 ? 4 : 3]); }
    if (fall) { const q = R0(T([-1.2, top])); L.px(q[0], q[1] - 1, IR[3]); }
    if (fall >= 3) { const r0 = R0(T([-20, -1.6])), r1 = R0(T([-5, -2.4])); trace(L, [r0, r1], IR[3]); trace(L, [[r0[0], r0[1] + 1], [r1[0], r1[1] + 1]], IR[1]); }
  });
  const order = ['b', 'm', 't'], pos = {};
  for (const w of order) pos[w] = fall ? { x: FALL[fall][w][0], y: -FALL[fall][w][1], tilt: FALL[fall][w][2], jaw: FALL[fall][w][3] } : { x: SW[w], y: ROW[w], tilt: TILT[w] + ((p.tip && p.tip[w]) || 0), jaw: JDEG[clamp((p.jaw && p.jaw[w]) || 0, 0, 3)] };
  // the neck bones between the skulls (they ride the two they sit between); loose, they fly and lie
  if (!fall) F.part((L) => { for (const [lo, hi] of [['b', 'm'], ['m', 't']]) { const x = (pos[lo].x + pos[hi].x) / 2 - 0.6, y0 = pos[lo].y - 5.6; for (let i = 0; i < 2; i++) neckBone(L, T([x, y0 - 2 - i * 2.1]), R); } neckBone(L, T([pos.b.x - 0.6, pos.b.y + 5.4]), RD); }, { sep: INK });
  else F.part((L) => { for (const [x, y] of FALL[fall].chips) { const q = R0(T([x, -y])); L.rect(q[0] - 1, q[1] - 1, 3, 1, R[3]); L.rect(q[0] - 1, q[1], 3, 1, R[2]); } }, { sep: INK });
  // the three skulls, the lowest first (each jaw sits on the crown under it)
  for (const w of order) {
    const q = pos[w], g = (p.glow && p.glow[w]) || 0, v = (p.view && p.view[w]) || 'q';
    skull(F, { c: T([q.x, q.y]), tilt: q.tilt, jaw: q.jaw, B: R, eye: fall >= 3 ? null : g ? FL[4] : FL[3], hot: fall >= 2 ? 0 : g, fire: fall ? 0 : (p.fire && p.fire[w]) || 0, gout: !fall && p.gout === w,
      view: v === 'f' ? 'f' : 'q', flip: v === 'r', crack: w === 't', gap: w === 'm' });
  }
  // the cairn's near bones, crossed against the stake under the lowest jaw; a broken crown of an older skull and two
  // knuckles lying in front of them
  F.part((L) => {
    bone(L, T([-10.4, -1.8]), T([5.2, -7.8]), 1.5, R, { hi: 3 }); bone(L, T([10.8, -1.8]), T([-4.2, -8.4]), 1.5, R, { hi: 3 });
    const cm = shape(L, [[-13.4, 0.6], [-13, -2.8], [-10.6, -4.8], [-7.6, -4.6], [-5.6, -2.4], [-5.4, 0.6]].map(T));
    model(L, cm, RD, { depth: 0.9, lo: 1, hi: 4, blur: 1, rim: 0, amb: 0.3 }); const sq = R0(T([-8.6, -2.6])); L.rect(sq[0], sq[1], 2, 2, M[0]);
    for (const [x, y] of [[6.6, -1], [11.4, -1.2]]) { const q = R0(T([x, y])); L.rect(q[0] - 1, q[1] - 1, 3, 2, R[2]); L.rect(q[0] - 1, q[1] - 1, 2, 1, R[3]); }
    if (fall >= 3) { const d = fall === 3 ? 1 : 0; for (const x of [-21, 19]) { const q = R0(T([x, -1])); L.rect(q[0], q[1] - 1 - d, 3, 1, BA[2]); L.rect(q[0] + 1, q[1] - 2 - d, 2, 1, BA[1]); } }   // the dust it throws up
  }, { sep: INK });
  clipFloor(F); F.finish(); for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0); return F;
}

// ------------------------------------------------------------------------------------------------ the Vertebral Wyrm
// the skull is eight pixels deep at the orbit and narrows over its front half to a snout three deep at the tip, the
// mandible under it narrowing with it
const WSK = [[-8, 0.6], [-7.6, 3.4], [-4.8, 4.8], [-1.6, 4.4], [1, 3.2], [4, 2.1], [7.5, 1.3], [10.4, 0.9], [11.2, 0.2], [10.6, -0.5], [7, -0.7], [2, -1.2], [-2, -1.7], [-5.2, -1.4], [-7.6, -0.6]];
const WJAW = [[-5.8, -0.9], [-2, -1.9], [2, -1.5], [7, -1], [10.2, -0.8], [10.6, -1.5], [7, -2], [2, -3], [-1.5, -3.9], [-4.8, -3.5]];
const WHINGE = [-5.4, -1.1];
const RED = [GZ[2], GZ[4]];
// the frame of a piece heading along u: Q(a, b), a along the heading, b toward its back (the side that is up)
const axes = (u, c) => { const n = [-u[1], u[0]], up = Math.abs(n[1]) < 1e-6 ? [-1, 0] : n[1] < 0 ? n : [-n[0], -n[1]]; return (a, b) => [c[0] + u[0] * a + up[0] * b, c[1] + u[1] * a + up[1] * b]; };
// the skull on a frame: Q its axes, jaw 0 shut, 1 parted, 2 gaping, 3 unhinged (thrown wide); o.dim: the gaze gone out
function wyrmSkull(F, Q, jaw, o = {}) {
  const R = BO, th = (jaw * 13 * Math.PI) / 180, J = (a, b) => { const da = a - WHINGE[0], db = b - WHINGE[1]; return Q(WHINGE[0] + da * Math.cos(th) + db * Math.sin(th), WHINGE[1] - da * Math.sin(th) + db * Math.cos(th)); };
  const horn = (L, sp, RR, hi) => { const m = shape(L, taper(sp.map(([a, b, w]) => [...Q(a, b), w]), 4), false); model(L, m, RR, { depth: 0.6, lo: 0, hi, blur: 0, rim: 1, amb: 0.3 }); };
  // the far horn, and the neck's first bones running back to the spine
  F.part((L) => {
    horn(L, [[-3.8, 4.2, 1.1], [-6.8, 6.9, 0.85], [-9.8, 7.9, 0.5], [-12, 7.3, 0.3]], dark(R, 2), 2);
    if (!o.loose) for (const [a, w] of [[-9.4, 1.5], [-11.8, 1.3]]) { const m = shape(L, [Q(a - 1, -w), Q(a + 1, -w), Q(a + 1, w), Q(a - 1, w)]); model(L, m, R, { depth: 0.7, lo: 1, hi: 4, blur: 0, rim: 1 }); }
  });
  // the mouth's dark and the mandible with its fang
  if (jaw > 0.5 && !o.noJaw) F.part((L) => { L.poly([Q(...WHINGE), Q(10.4, -0.6), J(10, -0.9), J(4, -1.3), J(-2, -2)], M[0]); });
  if (!o.noJaw) F.part((L) => {
    const m = shape(L, WJAW.map(([a, b]) => J(a, b)));
    model(L, m, dark(R), { depth: 0.6, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.3 });
    for (let i = 0; i < 4; i++) { const a = 0.6 + i * 1.7, q = R0(J(a, -1.9 + (a + 2) * 0.1 - 0.2)); if (m.a(q[0], q[1])) L.px(q[0], q[1], R[i & 1 ? 3 : 5]); }
    trace(L, [J(7.4, -1.2), J(7.7, 0.5)], R[5]); trace(L, [J(6.6, -1.2), J(6.7, -0.3)], R[4]);
    despeckle(L, { keep: (c) => c === R[5] || c === R[3] });
  }, { sep: INK });
  // the skull: the braincase, the brow over the orbit, the long snout
  F.part((L) => {
    const m = shape(L, WSK.map(([a, b]) => Q(a, b))), on = (x, y) => m.a(x, y);
    const res = model(L, m, R, { depth: 0.85, lo: 1, hi: 5, gamma: 0.9, blur: 1, rim: 1, amb: 0.3 });
    const orb = shape(L, [Q(-4.7, 1.1), Q(-3.9, 3), Q(-1.9, 3.2), Q(-0.7, 1.8), Q(-2.2, 0.5)], false);
    for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) if (orb.a(x, y) && on(x, y)) L.px(x, y, M[orb.a(x, y - 1) && orb.a(x + 1, y) ? 0 : 1]);
    trace(L, [Q(-3.1, 1.9), Q(-1.9, 1.9)], o.dim ? M[2] : RED[1], { only: (x, y) => orb.a(x, y) });
    trace(L, [Q(-5, 4), Q(-0.6, 3.7)], R[5], { only: (x, y) => on(x, y) && !orb.a(x, y) && res.f.d(x, y) > 0.5 });   // the brow
    trace(L, [Q(8.8, 0.5), Q(9.8, 0.4)], M[1], { only: on });                                                        // the nostril
    trace(L, [Q(0.6, 0.7), Q(6.6, 0.3)], R[2], { only: (x, y) => on(x, y) && res.f.d(x, y) > 1 });                       // the seam along the snout
    for (let i = 0; i < 5; i++) { const a = 0.4 + i * 1.6, q = R0(Q(a, -1.7 + (a + 2) / 9 + 0.3)); if (on(q[0], q[1])) L.px(q[0], q[1], R[i & 1 ? 5 : 2]); }
    despeckle(L, { keep: (c) => c === RED[1] || c === M[2] || c === R[5] || c === M[0] || c === M[1] });
  }, { sep: INK });
  // the upper fangs, over the lip, and the near horn
  F.part((L) => {
    trace(L, [Q(8.9, -0.6), Q(8.6, -1.8), Q(8.2, -3)], R[5]); trace(L, [Q(8, -0.7), Q(7.8, -1.9)], R[4]); trace(L, [Q(5.4, -0.9), Q(5.2, -2.3)], R[4]);
    horn(L, [[-5.2, 3.8, 1.35], [-8.8, 5.9, 1.05], [-12.4, 6.3, 0.6], [-14.6, 5.2, 0.3]], dark(R, 1), 4);
  }, { sep: INK });
}
export function wyrmHead(u, jaw) {
  const F = new Frame(48, 48, 24, 24); wyrmSkull(F, axes(u, [24, 24]), jaw); F.finish({ selout: false }); return F;
}
// a length of spine, or the tail
export function wyrmBone(u, tail = false) {
  const F = new Frame(28, 28, 14, 14), Q = axes(u, [14, 14]), R = BO, above = Math.abs(u[0]) < 1e-6;
  const cent = tail ? [[2.4, 1.5, 1.3], [-0.8, 1.2, 1.1], [-3.4, 0.9, 0.9], [-5.6, 0.7, 0.6]] : [[1.9, 1.5, 1.3], [-1.9, 1.5, 1.3]];
  // the ribs: one long rib to a vertebra, curving down and back (seen from above, a pair to each side)
  F.part((L) => {
    cent.forEach(([a0, hl], i) => {
      const ln = tail ? [0.72, 0.5, 0.3, 0][i] : 1; if (!ln) return;
      for (const sd of above ? [-1, 1] : [-1]) {
        const pts = above ? [Q(a0, sd * 1.1), Q(a0 - 0.8 * ln, sd * 3.4 * ln), Q(a0 - 2.4 * ln, sd * 5.2 * ln)] : [Q(a0 + 0.2, -1.1), Q(a0 - 0.4, -3.3 * ln), Q(a0 - 1.6 * ln, -5.3 * ln), Q(a0 - 3.1 * ln, -6.7 * ln)];
        trace(L, pts, (x, y, t) => R[t < 0.45 ? 4 : t < 0.8 ? 3 : 2]);
        if (!above && ln > 0.6) trace(L, [Q(a0 + 1.2, -1.1), Q(a0 + 0.6, -2.8)], R[3]);   // two pixels thick where it leaves the vertebra
      }
    });
  }, { sep: INK });
  // the vertebrae and their neural spines
  F.part((L) => {
    cent.forEach(([a0, hl, hh], i) => {
      const m = shape(L, [Q(a0 - hl, -hh), Q(a0 + hl, -hh), Q(a0 + hl, hh), Q(a0 - hl, hh)]);
      model(L, m, R, { depth: 0.8, lo: 1, hi: 5, blur: 0, rim: 1, amb: 0.3 });
      if (above) { const q = R0(Q(a0, 0)); L.px(q[0], q[1], R[5]); return; }
      const sl = tail ? [1, 0.7, 0.4, 0][i] : 1; if (!sl) return;
      const sm = shape(L, taper([[...Q(a0 - 0.2, hh - 0.3), 0.85], [...Q(a0 - 1.1 * sl, hh + 1.5 * sl), 0.6], [...Q(a0 - 2.2 * sl, hh + 3 * sl), 0.35]], 3), false);
      model(L, sm, R, { depth: 0.5, lo: 2, hi: 4, blur: 0, rim: 1, amb: 0.35 });
    });
    if (tail) trace(L, [Q(-6.4, 0), Q(-8.6, 0.3)], R[3]);
  }, { sep: INK });
  F.finish({ selout: false }); return F;
}
// the skull come down: k 0 struck the flags (thrown up off its chin, the jaw knocked wide, chips flying), 1 at rest
// (lying on its teeth with the mandible fallen away in front of it and two of its neck bones behind, the gaze gone out)
export function wyrmFall(k) {
  const F = new Frame(72, 48, 34, 40), R = BO, c = k ? [34, 40 - 5.4] : [33, 40 - 9.6], a = ((k ? 7 : -14) * Math.PI) / 180, u = [Math.cos(a), Math.sin(a)];
  F.part((L) => { for (const [x, y] of k ? [[-15, 1.2], [-19.4, 1]] : [[-14, 7], [-19, 3]]) { const q = R0(F.P([x, -y])); L.rect(q[0] - 1, q[1] - 1, 3, 2, R[2]); L.rect(q[0] - 1, q[1] - 1, 2, 1, R[4]); } });
  wyrmSkull(F, axes(u, c), k ? 0 : 2.4, { dim: !!k, loose: true, noJaw: !!k });
  if (k) F.part((L) => {   // the mandible, lying where it fell
    const Q = axes([1, 0], [34 + 8, 40 - 0.6]), m = shape(L, WJAW.map(([x, y]) => Q(x + 4, y + 3.9)));
    model(L, m, dark(R), { depth: 0.6, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.3 });
    for (let i = 0; i < 4; i++) { const q = R0(Q(4.6 + i * 1.7, 2)); L.px(q[0], q[1], R[i & 1 ? 3 : 5]); }
  }, { sep: INK });
  else F.part((L) => { for (const [x, y] of [[13, 9], [-8, 14], [17, 3]]) { const q = R0(F.P([x, -y])); L.rect(q[0], q[1], 2, 1, R[4]); L.px(q[0], q[1] + 1, R[2]); } });
  clipFloor(F); F.finish(); for (let x = 0; x < F.w; x++) F.img.px(x, F.oy, 0); return F;
}

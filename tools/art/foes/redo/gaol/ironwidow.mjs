// The Iron Widow (the Gaol), remade from scratch. A walking iron maiden: a riveted casket of flat plates, wide at the
// shoulder and narrow at the foot, under a gabled hood of iron with a lifting ring on its ridge; in the arch of the
// hood a serene woman's mask of pale steel, her lids lowered. She stands three-quarter on: a dark side plate behind the
// near corner, a lit front plate before it. The front is one door, hung on three knuckles at the far edge: it swings
// out on two rows of teeth, and behind it is a red-lit hollow with three long spikes. She is ONE rigid casting drawn in
// a frame of its own: it leans, it never stretches (52 px, hem to ridge, in every key); she crouches by sinking her
// skirt over her boots. The chains off her shoulder are cloth the game hangs on her (src/foes/redo/ironwidow.js).
// She faces right, soles on y = 0.
import { clip, joint, add, dir, lerp, dim, grid, Img, R, INK, PAL } from '../_kit.mjs';

const K = { w: 9, h: 52 };
const { FOES_GARRISON: G, ENV, ARMS } = PAL;
const IRON = ENV.iron, STEEL = G.steel, SIL = ARMS.silver, BRZ = ENV.bronze, RUST = G.copper, RED = G.motley, FIRE = ENV.flame;
const GLOW = new Set([RED[3], RED[4], FIRE[1], FIRE[2], FIRE[3], FIRE[4]]), KEEP = new Set([...GLOW, SIL[4], SIL[0], STEEL[6]]);

// ---------------------------------------------------------------- her face (pivot: under the chin, col 4)
// pale steel, lit from before her: a high brow, lowered lids, a long nose, small closed lips. lit: her eyes burn
const face = (lit) => grid(`
  ...ccc...
  ..bcddc..
  .bccdddd.
  .bcddddd.
  .baacdaa.
  .beecdee.
  .bbccddc.
  .bcccddc.
  ..bcbcc..
  ..bclllc.
  ..abcdc..
  ...abc...`, { a: SIL[1], b: SIL[2], c: SIL[3], d: SIL[4], e: lit ? FIRE[2] : IRON[0], l: lit ? RED[2] : RUST[2] });
const FACES = [face(0), face(1)];
// a hand tilt: each row set over by the lean (px over, counted up from the chin)
const tilted = (g, lean) => { const k = Math.tan((lean * Math.PI) / 180), im = new Img(g.w + 8, g.h); for (let y = 0; y < g.h; y++) { const d = 4 + R((g.h - 1 - y) * k); for (let x = 0; x < g.w; x++) { const c = g.get(x, y); if (c >>> 24) im.px(x + d, y, c); } } return im; };

const BOOT = grid(`
  ..344...
  .23445..
  12333445
  00111122`, { 0: IRON[0], 1: IRON[1], 2: IRON[2], 3: IRON[3], 4: IRON[4], 5: IRON[5] });
const HANG = grid(`
  ..34..
  .2344.
  .12345
  ..1234
  ...112`, { 1: IRON[1], 2: IRON[2], 3: IRON[3], 4: IRON[4], 5: IRON[5] });   // in the air: the toe drops
const LAID = grid(`
  .222.
  12334
  12334
  1233.
  122..
  .11..
  .1...`, { 1: IRON[1], 2: IRON[2], 3: IRON[3], 4: IRON[4] });   // fallen: the sole to the back
const shade = (g) => { const im = Img.from(g); return im.recolor((c) => { const i = IRON.indexOf(c); return i > 0 ? IRON[i - 1] : c; }); };
const BOOTS = [BOOT, HANG, LAID], FAR = BOOTS.map(shade);

// one spike of the hollow, and the missile it becomes
const SPIKE = grid(`
  233445.......
  3456666555...
  45666666666666
  1223334445...
  011122.......`, { 0: IRON[1], 1: STEEL[1], 2: STEEL[2], 3: STEEL[3], 4: STEEL[4], 5: STEEL[5], 6: STEEL[6] });

// a tooth of the door, its point toward the hollow (pivot: the middle of its root)
const TOOTH = grid(`
  ..455
  66665
  ..334`, { 3: STEEL[2], 4: STEEL[4], 5: STEEL[5], 6: STEEL[6] });
// a struck spark: a shard of 3 to 5 px, thrown out from q along d
const shard = (L, q, d, r, n) => { const u = dir(d), a = add(q, u, r), b = add(a, u, n); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), FIRE[3]); L.px(R(b[0]), R(b[1]), FIRE[2]); L.px(R(a[0]), R(a[1]), FIRE[4]); };

// ---------------------------------------------------------------- the casting, in her own frame: s up from the hem, t forward
const NC = -3, SH = 34, EAVE = 44, RIDGE = 52, PHI = 42;   // the near corner; the shoulder; the hood; how far her front is turned to us
const back = (s) => lerp(-7, -12, (s - 4) / (SH - 4)), front = (s) => lerp(7, 11, (s - 4) / (SH - 4));

// p: x, hem (the skirt's height off the floor), lean, th (the door's swing in degrees: 0 shut, 110 wide, 214 folded back),
//    glow 0..3, push (px the long spikes stand out), gone (they have been shot), eyes, feet [[x, y, kind] near, far]
const base = () => ({ x: 0, hem: 5, lean: 0, th: 0, glow: 0, push: 0, eyes: 0, feet: [[3, 0, 0], [-6, 0, 0]] });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy];
  const J = joint(P([p.x, -p.hem]), 180 - p.lean, 1), A = J.at, wA = (s, t) => W(A(s, t)), steep = Math.abs(p.lean) > 20;
  const cell = (s, t) => { const q = A(s + 0.5, t + 0.5); return [Math.floor(q[0] + 1e-6), Math.floor(q[1] + 1e-6)]; };
  const ln = (L, s0, t0, s1, t1, c) => { const a = cell(s0, t0), b = cell(s1, t1); L.line(a[0], a[1], b[0], b[1], c); };
  const plate = (L, pts, c) => L.poly(J.pts(pts), typeof c === 'function' ? (x, y) => c(...J.st(x, y)) : c);
  const stud = (L, s, t, Rp = IRON) => { const q = cell(s, t); L.rect(q[0], q[1], 2, 1, Rp[Rp.length - 1]); L.rect(q[0], q[1] + 1, 2, 1, Rp[1]); L.px(q[0] + 1, q[1] + 1, Rp[3]); };   // a rivet, 2 px
  // ---- boots, on short iron shanks out of the skirt: the hem comes down over them
  const boot = (i) => (L) => {
    const [fx, fy, kind] = p.feet[i], far = i === 1, h = A(2, far ? -5 : 4), q = P([fx, -fy]), S = far ? dim(IRON, 1) : IRON, lie = kind === 2;
    const an = lie ? add(q, [4, -3]) : add(q, [-0.5, -4]); L.poly([add(h, [-1.6, 0]), add(h, [1.6, 0]), add(an, lie ? [0, 1.6] : [1.6, 0.6]), add(an, lie ? [0, -1.6] : [-1.6, 0.6])], S[1]);
    L.line(R(h[0] + (lie ? 0 : 0.6)), R(h[1]), R(an[0] + (lie ? 0 : 0.6)), R(an[1]), S[3]);
    const g = (far ? FAR : BOOTS)[kind]; L.blit(g, R(q[0]) - 3, R(q[1]) - g.h);
  };
  st.part(boot(1)); st.part(boot(0), { sep: IRON[0] });

  // ---- the door torn off under her, flat on the flags, its last teeth bent up past her shoulder
  if (p.flat) st.part((L) => { const a = P([p.flat, 0]), x = R(a[0]), y = R(a[1]); L.rect(x, y - 3, 33, 3, IRON[2]); L.rect(x, y - 3, 33, 1, IRON[4]); L.rect(x, y - 1, 33, 1, IRON[1]); for (const [d, h] of [[24, 3], [29, 5]]) { L.poly([[x + d - 1, y - 2], [x + d + 3, y - 2], [x + d + 3, y - 3 - h]], (X) => (X > x + d ? STEEL[6] : STEEL[4])); } for (const d of [3, 12]) { L.rect(x + d, y - 3, 3, 3, BRZ[3]); L.rect(x + d, y - 3, 3, 1, BRZ[5]); } });
  // ---- how the door lies: its free edge is `ext` before the hinge (minus: across the front, its outside to us)
  const sw = Math.sin(((p.th - PHI) * Math.PI) / 180), near = Math.max(0, Math.sin(((p.th + 48) * Math.PI) / 180)), ext = (s) => ((front(s) + 1) / Math.sin((PHI * Math.PI) / 180)) * sw;
  const dip = p.th > PHI ? near * 2 : 0;   // the edge toward us hangs a little lower, the one away a little higher
  const open = p.th > 4;
  const doorOut = (L) => {   // its outside, shut or part way: a raised plate, the straps' ends, three slits cut through it for the breath of whoever is in her
    const at = (s, u) => [s - (open ? dip * u : 0), front(s) + ext(s) * u], w = -ext(20), Q = (a, b, u0, u1) => [at(a, u0), at(b, u0), at(b, u1), at(a, u1)];
    plate(L, Q(5, 33, 0, 1), IRON[3]); { const a = at(32, 0), b = at(32, 1); ln(L, a[0], a[1] - 1, b[0], b[1], IRON[4]); }
    for (const s of [11, 25]) { plate(L, Q(s, s + 4, 0, 1), BRZ[3]); for (const [d, c] of [[3, BRZ[5]], [0, BRZ[1]]]) { const a = at(s + d, 0), b = at(s + d, 1); ln(L, a[0], a[1] - 1, b[0], b[1], c); } for (const u of w > 7 ? [0.24, 0.8] : [0.5]) { const q = at(s + 2, u); stud(L, q[0], q[1] - 1); } }
    if (w > 4) { const c = p.glow > 2 ? FIRE[2] : p.glow > 1 ? RED[3] : p.glow ? RED[1] : IRON[0], t = R(at(18, 0.5)[1]); for (const d of w > 8 ? [-3, 0, 3] : [-1, 1]) { const top = d ? 21 : 22; ln(L, 16, t + d, top, t + d, c); ln(L, 16, t + d + 1, top, t + d + 1, IRON[4]); ln(L, 15, t + d, 15, t + d, IRON[1]); } }
    { const a = at(24, 0.8), b = at(10, 0.24); ln(L, a[0], a[1], a[0] - 2, a[1], RUST[3]); ln(L, b[0], b[1], b[0] - 1, b[1], RUST[3]); }
    { const a = at(5, 1), b = at(32, 1); ln(L, a[0], a[1], b[0], b[1], open ? IRON[5] : IRON[4]); if (!open) ln(L, a[0], a[1] - 1, b[0], b[1] - 1, p.glow > 2 ? FIRE[1] : p.glow > 1 ? RED[3] : p.glow ? RED[2] : IRON[0]); }
  };
  const doorIn = (L) => {   // its inside, before her: dark iron in a bright frame, two rows of teeth toward the hollow
    const e5 = ext(5), e33 = ext(33), q = [[4, front(4) - 0.6], [34, front(34) - 0.6], [34 - dip, front(34) + e33], [4 - dip, front(4) + e5]];
    plate(L, q, IRON[1]);
    if (e33 < 4) { plate(L, q, IRON[2]); ln(L, 4 - dip, front(4) + e5 - 1, 33 - dip, front(34) + e33 - 1, IRON[4]); return; }
    ln(L, 33, front(33), 33 - dip, front(33) + e33 - 1, IRON[4]); ln(L, 4, front(4), 4 - dip, front(4) + e5 - 1, IRON[2]);
    ln(L, 4 - dip, front(4) + e5 - 1, 33 - dip, front(33) + e33 - 1, IRON[5]); ln(L, 4 - dip, front(4) + e5 - 2, 33 - dip, front(33) + e33 - 2, IRON[3]);
    const n = e33 > 10 ? 2 : 1;   // two rows, set between one another
    for (let c = 0; c < n; c++) for (let k = 0; k < 5 - c; k++) {
      const s = 8 + k * 5.6 + c * 2.8, u = n === 2 ? [0.42, 0.84][c] : 0.7, t = front(s) + ext(s) * u, z = s - dip * u;
      if (steep) L.poly([A(z + 1.8, t), A(z - 1.4, t), A(z + 0.4, t - 5)], (x, y) => (J.st(x, y)[0] > z + 0.3 ? STEEL[6] : STEEL[4])); else { const r = cell(z, t); L.blit(TOOTH, r[0] - 4, r[1] - 1); }
    }
  };
  // ---- the casket
  st.part((L) => {
    // the side plate, in shade; the front plate, in the light; the corner between them
    plate(L, [[4, back(4)], [SH, back(SH)], [38, -8], [38, NC], [4, NC]], (s, t) => (t < back(Math.min(s, SH)) + 2 || s < 6 ? IRON[1] : s > SH ? IRON[3] : IRON[2]));
    plate(L, [[4, NC], [38, NC], [38, 8], [SH, 11], [4, 7]], (s, t) => (s > SH ? IRON[4] : IRON[3]));
    ln(L, 4, front(4) - 1, 33, front(33) - 1, IRON[4]); ln(L, 4, NC, 37, NC, IRON[4]); ln(L, 33, -1, 33, front(33) - 2, IRON[1]); ln(L, 4, -1, 4, front(4) - 2, IRON[1]);
    // the plinth: a straight foot rim, proud of the plates
    plate(L, [[0, -10], [4, -10], [4, NC], [0, NC]], IRON[1]); plate(L, [[0, NC], [4, NC], [4, 10], [0, 10]], IRON[2]); ln(L, 3, -10, 3, NC - 1, IRON[3]); ln(L, 3, NC, 3, 9, IRON[5]); ln(L, 0, NC, 0, 9, IRON[1]);
    // two straps of old bronze about her, riveted, and the rust run down from them
    if (!open) doorOut(L);
    for (const s of [11, 25]) {
      const b = back(s + 1) - 0.6; plate(L, [[s, b], [s + 4, b], [s + 4, NC], [s, NC]], BRZ[2]); plate(L, [[s, NC], [s + 4, NC], [s + 4, NC + 1.6], [s, NC + 1.6]], BRZ[4]);
      ln(L, s + 3, b, s + 3, NC - 1, BRZ[3]); ln(L, s, b, s, NC - 1, BRZ[1]); stud(L, s + 2, -8);
    }
    for (const [s, t, n] of [[10, -5, 3], [24, -10, 4]]) ln(L, s, t, s - n + 1, t, RUST[3]);
    // the hinge knuckles: three down the back edge of the case, one at the shoulder of the front (the lower ones would hide her taper)
    for (const s of [7, 18, 30]) { const a = cell(s + 1, back(s) - 2); L.rect(a[0], a[1], 3, 3, IRON[2]); L.rect(a[0], a[1], 3, 1, IRON[4]); if (s < 30) continue; const b = cell(s + 1, front(s) - 1); L.rect(b[0], b[1], 3, 3, IRON[2]); L.rect(b[0], b[1], 3, 1, IRON[5]); }
    // ---- the hood: a gabled house of iron; its near roof, its side, the arch of its front, a bronze edge to the gable
    plate(L, [[37, -8.4], [EAVE, -9.4], [EAVE, NC], [37, NC]], (s, t) => (t < -7 ? IRON[1] : IRON[2]));
    plate(L, [[EAVE - 1, -10.6], [RIDGE, -6], [RIDGE, 3], [EAVE - 1, NC - 1]], (s, t) => (s > RIDGE - 1.2 ? IRON[5] : s > EAVE + 3 ? IRON[3] : IRON[2]));
    for (const [a, b] of [[-8, -5], [-5.4, -1.6]]) ln(L, EAVE, a, RIDGE - 2, b, IRON[1]);   // the seams of its roof plates
    plate(L, [[37, NC], [EAVE, NC], [RIDGE, 3], [EAVE, 9.6], [37, 8.6]], IRON[1]);
    ln(L, 37, NC - 1, EAVE - 1, NC - 1, IRON[4]);
    for (const i of [1, 0]) { ln(L, EAVE - 1 - i, NC - 1, RIDGE - 1 - i, 2, i ? IRON[2] : IRON[4]); ln(L, RIDGE - 1 - i, 3, EAVE - 1 - i, 9, i ? IRON[3] : IRON[5]); }
    ln(L, 37, 8, EAVE - 2, 8, IRON[4]);
    ln(L, 37, -9, 37, 8, IRON[1]); ln(L, 36, -9, 36, 9, IRON[5]);   // the collar
  }, { sep: IRON[0] });
  // the ring she is lifted by, and the lug her chains hang from
  st.part((L) => { const c = cell(RIDGE, -3); if (steep) { const d = cell(RIDGE + 1.6, -1.5); L.rect(d[0] - 1, d[1] - 2, 4, 5, IRON[4]); L.rect(d[0], d[1] - 1, 2, 3, IRON[0]); } else { L.rect(c[0], c[1] - 3, 5, 4, IRON[4]); L.rect(c[0] + 1, c[1] - 2, 3, 2, IRON[0]); L.rect(c[0] + 1, c[1] - 3, 3, 1, IRON[5]); } const l = cell(14, back(13) - 3); L.rect(l[0], l[1], 3, 3, IRON[4]); L.px(l[0] + 1, l[1] + 1, IRON[0]); L.px(l[0], l[1] + 2, IRON[2]); });
  // ---- her face, in the arch
  st.part((L) => {
    const g = FACES[p.eyes];
    if (!steep) { const q = cell(37.4, 3), im = tilted(g, p.lean); L.blit(im, q[0] - 8, q[1] - 11); } else plate(L, [[37, NC], [50, NC], [50, 9], [37, 9]], (s, t) => { const x = Math.floor(t - 3 + 4), y = g.h - 1 - Math.floor(s - 37.4); const c = x >= 0 && y >= 0 && x < g.w && y < g.h ? g.get(x, y) : 0; return p.flat ? (c === SIL[4] ? (t < 4 ? SIL[4] : SIL[3]) : c === SIL[3] && t > 5 ? SIL[2] : c) : c; });
  });
  // ---- the hollow behind the door: red-lit, three long spikes standing in it
  if (open) {
    const pts = [[5, 0], [33, 0], [33, front(33) - 1], [5, front(5) - 1]];
    st.part((L) => {
      plate(L, pts, (s, t) => { const u = t / front(s), v = Math.abs(s - 19) / 14; const g = p.glow - (u > 0.66 ? 1 : 0) - (v > 0.8 ? 1 : v > 0.55 && u > 0.33 ? 1 : 0); return g >= 3 ? FIRE[1] : g === 2 ? RED[2] : g === 1 ? RED[1] : g === 0 && p.glow ? RED[0] : IRON[0]; });
      if (p.glow >= 3) plate(L, [[12, 0], [26, 0], [24, 3], [19, 4.4], [14, 3]], (s, t) => (t < 1.6 && Math.abs(s - 19) < 5 ? FIRE[3] : FIRE[2]));
      ln(L, 4, -1, 33, -1, IRON[4]); ln(L, 33, 0, 33, front(33) - 2, IRON[5]);
    });
    if (!p.flat && sw > 0 && ext(20) > 1) st.part(doorIn, { sep: IRON[0] });
    st.part((L) => {
      for (const s of [8.4, 20, 31]) {
        const q = A(s, 0.5);
        if (p.gone) { const c = cell(s, 1); L.rect(c[0], c[1] - 1, 3, 3, IRON[3]); L.rect(c[0] + 1, c[1], 2, 1, IRON[0]); if (p.flash) { L.poly([[c[0] + 3, c[1] - 1.6], [c[0] + 3, c[1] + 2.6], [c[0] + 12, c[1] + 0.5]], FIRE[2]); L.rect(c[0] + 3, c[1], 6, 1, FIRE[4]); } continue; }
        if (steep) { L.poly([A(s + 1.8, 0), A(s - 1.8, 0), A(s, 8)], (x, y) => (J.st(x, y)[0] > s ? STEEL[6] : STEEL[4])); continue; }
        const im = SPIKE, k = Math.tan((p.lean * Math.PI) / 180), from = Math.max(0, 5 - p.push), out = Math.max(0, p.push - 5), a = [R(q[0]) + out, R(q[1] + out * k)];
        const last = p.push > 0 ? im.w : Math.floor(front(s)) - 2 + from; for (let x = from; x < last; x++) for (let y = 0; y < im.h; y++) { const c = im.get(x, y); if (c >>> 24) L.px(a[0] + x - from, a[1] - 2 + y + R((x - from) * k), c); }
        for (let x = 1; x <= out; x++) { const y = a[1] - R(x * k); L.px(a[0] - x, y - 1, STEEL[4]); L.px(a[0] - x, y, STEEL[3]); L.px(a[0] - x, y + 1, STEEL[1]); }
      }
    }, { sep: RED[0] });
    if (sw <= 0) st.part(doorOut, { sep: IRON[0] });
  }
  // ---- what the slam throws off: sparks, the rush of the door, dust
  if (p.rush) st.part((L) => {   // the door's free edge, too fast to draw: a crescent off its whole height
    const E = (s, o) => A(s - dip, front(s) + ext(s) + o), S = [36, 32, 27, 21, 15, 9, 4, 1], b = (s) => Math.sin((Math.PI * (s - 1)) / 35) * p.rush;
    for (const [i, o, c] of [[0.1, 1, IRON[3]], [0.2, 0.8, STEEL[4]], [0.42, 0.62, STEEL[6]]]) L.poly([...S.map((s) => E(s, b(s) * o)), ...S.slice().reverse().map((s) => E(s, b(s) * i))], c);
  });
  if (p.clang) st.part((L) => { const q = A(27, front(27)); for (const [d, r, n] of p.clang) shard(L, q, d, r, n); });
  if (f.live && p.box) { const [x0, y0, x1, y1] = p.box; st.hit([x0 + 4, y0 + 4], [x1 - 4, y1 - 4], 4); }
  st.aim(p.aim || wA(26, front(26) + Math.max(0, ext(26))));
  return st.done({ keep: (c) => KEEP.has(c), anch: { chA: wA(12, back(12) - 1.5), chB: wA(24, -7), mid: wA(26, 0) } });
}

// ---------------------------------------------------------------- the keys
const T = (v, j) => v[j], still = [[3, 0, 0], [-6, 0, 0]];
const SPARKS = [[70, 2, 4], [98, 4, 5], [126, 2, 4], [45, 5, 3], [150, 5, 3]];
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'idle') {   // she shifts her weight from boot to boot; the door creaks a finger's width, and the light in her shows
    p.lean = T([0, 0, 2, 2, 0, 0, -2, -2], j); p.hem = T([5, 5, 5, 5, 5, 4, 4, 5], j); p.glow = T([1, 1, 2, 3, 2, 1, 0, 0], j); p.th = T([0, 0, 8, 12, 8, 0, 0, 0], j);
  } else if (name === 'hop' || name === 'jump' || name === 'land') {
    const k = name === 'jump' ? [0, 1, 3][j] : name === 'land' ? [4, 5][j] : j;
    p.hem = T([1, 9, 8, 8, 1, 4], k); p.lean = T([-6, 8, 6, -4, 4, -2], k); p.x = T([-1, 1, 0, 0, 0, 0], k);
    p.feet = T([still, [[2, 0, 1], [-7, 0, 1]], [[2, 1, 1], [-7, 0, 1]], [[4, 1, 0], [-5, 0, 0]], still, still], k); p.glow = T([1, 2, 2, 1, 3, 1], k); if (k === 4) p.th = 9;
  } else if (name === 'clamp') {   // she rears back with the door thrown wide on its teeth (held); a lunge, and it shuts on him
    p.th = T([56, 88, 112, 118, 106, 84, 0, 9, 0, 0], j); p.glow = T([1, 2, 3, 3, 3, 2, 3, 1, 1, 0], j); p.lean = T([-2, -6, -10, -11, -3, 9, 13, 8, 3, 0], j); p.hem = T([5, 5, 5, 5, 2, 9, 2, 3, 5, 5], j); p.x = T([0, -1, -1, -1, 0, 1, 1, 1, 0, 0], j); p.eyes = j < 7 && j > 0 ? 1 : 0;
    p.feet = T([still, [[5, 0, 0], [-7, 0, 0]], [[7, 0, 0], [-7, 0, 0]], [[7, 0, 0], [-7, 0, 0]], [[5, 0, 0], [-7, 0, 0]], [[1, 0, 1], [-9, 0, 1]], still, still, still, still], j);
    if (j === 5) { p.rush = 9; p.box = [2, -50, 28, -6]; }
    if (j === 6) { p.clang = SPARKS; p.box = [4, -44, 17, -4]; }
    if (j === 7) p.clang = [[84, 9, 3], [118, 9, 3]];
  } else if (name === 'volley') {   // the door folded right back, she bows, and her three spikes stand out of her (held); they go, and she rocks
    p.th = T([60, 128, 190, 222, 222, 222, 222, 206, 170, 96, 24, 0], j); p.flash = j === 5; p.glow = T([1, 2, 2, 3, 3, 3, 2, 2, 1, 1, 1, 0], j); p.push = T([0, 0, 3, 10, 11, 0, 0, 0, 0, 0, 0, 0], j); p.gone = j >= 5 && j <= 10;
    p.lean = T([0, 2, 8, 13, 13, -4, -6, -3, -1, 0, 0, 0], j); p.x = T([0, 0, -1, -2, -2, -4, -4, -2, -1, 0, 0, 0], j); p.hem = T([5, 5, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5], j); p.eyes = j >= 2 && j <= 6 ? 1 : 0;
    p.feet = T([still, [[4, 0, 0], [-7, 0, 0]], ...Array(6).fill([[6, 0, 0], [-8, 0, 0]]), [[5, 0, 0], [-7, 0, 0]], still, still, still], j);
  } else if (name === 'ring') { p.lean = T([-5, 4, -2, 0], j); p.x = T([-2, 0, 0, 0], j); p.glow = T([3, 2, 1, 1], j); if (j < 2) p.clang = j ? [[70, 9, 3], [104, 10, 4], [132, 8, 3]] : SPARKS; }   // struck shut: she only rings
  else if (name === 'hurt') { p.lean = -T([7, 13, 8, 3], j); p.th = T([52, 64, 54, 20], j); p.glow = T([1, 2, 2, 1], j); p.x = -T([1, 3, 2, 0], j); p.feet = T([still, [[5, 1, 0], [-7, 0, 0]], [[4, 0, 0], [-7, 0, 0]], still], j); }
  else if (name === 'death') {   // the door bursts off its catch; she teeters, and goes down like a felled post upon it
    p.lean = T([-9, -6, 9, 28, 56, 90, 86, 90, 90, 90], j); p.th = T([70, 122, 116, 104, 92, 60, 60, 60, 60, 60], j); p.flat = j > 4 ? T([14, 15, 15, 15, 15], j - 5) : 0; p.glow = T([2, 3, 3, 2, 2, 3, 2, 2, 1, 0], j); p.eyes = j < 2 ? 1 : 0;
    p.x = T([-2, -2, 0, 1, 3, 4, 5, 5, 5, 5], j); p.hem = T([5, 5, 5, 7, 10, 14, 17, 14, 14, 14], j);
    p.feet = T([[[4, 0, 0], [-7, 0, 0]], [[4, 0, 0], [-7, 0, 0]], [[3, 0, 0], [-6, 1, 1]], [[3, 0, 0], [-5, 4, 1]], [[0, 3, 1], [-5, 11, 1]], [[2, 5, 2], [2, 14, 2]], [[1, 9, 2], [1, 17, 2]], [[2, 5, 2], [2, 13, 2]], [[2, 5, 2], [2, 12, 2]], [[2, 5, 2], [2, 12, 2]]], j);
  }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
function shot(v) { const im = new Img(18, 7); im.blit(SPIKE, 2, 1); if (v) { im.rect(0, 2, 3, 1, FIRE[2]); im.rect(0, 4, 2, 1, RED[3]); } else { im.rect(0, 3, 3, 1, FIRE[2]); } im.outline(INK); return { img: im, ox: 9, oy: 3 }; }
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 8, key, { loop: true }),
      hop: clip(K, 'hop', 6, [4, 3, 6, 6, 5, 5], key),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      clamp: clip(K, 'clamp', 10, [3, 4, 9, 9, 3, 3, 5, 6, 5, 4], key, { live: [5, 6] }),
      volley: clip(K, 'volley', 12, [3, 4, 5, 9, 9, 3, 4, 4, 4, 4, 4, 4], key, { ev: { 5: 'spikes' } }),
      ring: clip(K, 'ring', 4, 3, key),
      hurt: clip(K, 'hurt', 4, 4, key),
      death: clip(K, 'death', 10, [4, 5, 5, 5, 5, 5, 5, 6, 7, 17], key),
    },
    shots: { spike: [0, 1].map(shot) },
  };
}

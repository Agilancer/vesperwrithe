// The Mad Astronomer (kind `astronomer`, atlas foe_frost) on the plate rig (tools/art/foes/_plate.mjs), with a body of
// his own: no knight. The old man who opened the observatory's dome and called the cold stars down. Stooped over his
// staff, bald on the crown, a ragged horseshoe of white hair round the back of his skull at ear height, wisps of it
// standing up; a brass band round his head and a jeweller's loupe on it screwed into his eye; a beak of a nose; a long
// white beard with the frost in its ends. A midnight robe to the floor sewn with little constellations of four-pointed
// silver stars that ride its folds, its hem and cuffs banded in gold thread, a gold cord at his waist, soft red
// slippers. His staff, taller than he is, is crowned with an armillary sphere: a brass meridian round a globe of
// starlit glass, the ecliptic ring tilted across it and turning. He shuffles, the staff planted for a step and lifted
// clear for the rest. He takes it in both hands, heaves it up past his face and on up, straight over his head at arm's
// length (his face always clear of it), and the globe flares as the sky answers. He dies looking up at his own star:
// the staff tips out of his hand, he staggers back with his arms out, the globe smashes on the flags as he goes over
// backwards, and he lies on his back with his beard in the air while the last of its light goes up out of the broken
// glass. Frame counts, timings and the clips' own fields (hit, at, speed) are the old ones (src/foes/frost.js reads
// them); each clip's `meta` carries them in the frost family's form (tools/art/foes/_plated.mjs bakePlatedAs).
import { plateRig, ENV, HERO, f, add, sub, len, dir, perp, lerp, clamp, local, px, unit, bayer, dot2, neg, L2, VOID, snapU, shear } from './_plate.mjs';
import { grid } from '../px.mjs';
import { FOES_ELEMENTS as E } from '../palette.mjs';

const AS = E.astro, ST = E.star, SN = E.snow, GO = E.gold, WO = E.wolf, SK = HERO.skin, LE = HERO.leather, WD = ENV.wood, GL = ENV.glass;
const M = [AS[0], AS[0], AS[1], AS[2], AS[3], AS[4], AS[4]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm3 = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l); };
const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];
const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));

// ---- the head, facing forward (right): the bald crown lit along its front, the white fringe round the back of the
// skull from ear to nape (cool grey in its shade, its edge ragged, two wisps standing back off it), a brass band round
// the head, the loupe screwed into the eye (a short brass barrel, its glass catching the light), a
// beak of a nose, the brow a white thatch, the beard long, in strands, forked and frosted at its ends.
// a b c skin (shadow to lit), d its darkest; h H the hair's grey shade, w W T its white; X frost; o g G y brass; L the loupe's glass; k the dark
const HEAD = { at: [6, 12], mt: [6, 0], shear: 0.16, g: [
  '......aabbb.....',
  '....aaabbbbcc...',
  '...aaabbbbbccc..',
  '...oggggggGGGGy.',
  '...aaabbbbbcccc.',
  '.w.wTabbbbbcccc.',
  '..wWwHbbbwWWWg..',
  'w.HwHbabbkoGGy..',
  '.hwWHadbbkogLL..',
  '..hHwHabbbbccc..',
  '...hHwabbbbcccb.',
  '....hHbbbwWcba..',
  '.....hwwWWWWW...',
  '.....hHwWwWWw...',
  '.....hHwWwWWww..',
  '......hHwWwWw...',
  '......hHwWwWw...',
  '.......hHwWw....',
  '.......hHwWw....',
  '........hwXw....',
  '........hX.X....'] };
const HPAL = { d: SK[0], a: SK[1], b: SK[2], c: SK[3], h: WO[2], H: WO[3], w: SN[3], W: SN[4], T: SN[5], X: GL[5], o: GO[1], g: GO[2], G: GO[3], y: GO[4], l: GL[2], L: GL[4], k: VOID, m: SK[0] };
// muttering: the mouth open in the beard; shouting at the sky: wide
const MOUTH = { '': (r) => r, o: (r, i) => (i === 13 ? '.....hHwWwkWw...' : r), O: (r, i) => (i === 13 ? '.....hHwWkkkw...' : i === 14 ? '.....hHwWkkWww..' : r) };
const headOf = (m) => ({ ...HEAD, g: HEAD.g.map((r, i) => MOUTH[m](r, i)) });

// ---- an old man's hands, pixelled as grids at eight angles (as the rig's gauntlets are): long bony fingers, the
// knuckles catching the light; 1 the shadow
const HANDS = {
  grip: { r: ['2344.', '23443', '12332', '.12..'], dr: ['23...', '2344.', '.2343', '..12.'], d: ['233', '234', '233', '.2.'] },
  open: { r: ['2344..', '234434', '123332', '.1....'], dr: ['23....', '2344..', '.23443', '..1.32'], d: ['233', '234', '2.3', '2.3'] },
  point: { r: ['2344...', '2343444', '12332..', '.1.....'], dr: ['23.....', '2344...', '.2343..', '..12.4.', '......4'], d: ['233', '234', '233', '.3.', '.3.'] },
  claw: { r: ['2344..', '2343.4', '12.3..', '.1..2.'], dr: ['23....', '2344..', '.23.4.', '..1..3'], d: ['233', '2.4', '2.3', '1.2'] },
};
const HC = new Map();
function handImg(shape, u, far) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, key = shape + o + far;
  if (HC.has(key)) return HC.get(key);
  // turned to point up, a hand is only flipped: the light still falls on its top and its front, so its tones stay
  const H = HANDS[shape] || HANDS.grip, mir = (r) => r.map((s) => [...s].reverse().join('')), vf = (r) => [...r].reverse();
  const rows = [H.r, H.dr, H.d, mir(H.dr), mir(H.r), mir(vf(H.dr)), vf(H.d), vf(H.dr)][o];
  const img = grid(rows, Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), SK[clamp(i - 1 - (far ? 1 : 0), 0, 3)]]))), r = { img, c: [Math.floor(img.w / 2), Math.floor(img.h / 2)] };
  HC.set(key, r); return r;
}
function hand(L, hd, uf, shape, far) { if (shape === 'none') return; const im = handImg(shape || 'grip', uf, far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1])); }

// ---- the arms: a wide sleeve of the robe to the elbow, then a bell sleeve widening and hanging below the forearm, its
// mouth banded in gold thread (raised, it falls back down the forearm); a thin old wrist and the hand. p.under: the
// near arm is drawn under the head (in the crest hook) and its hand again over the staff
function arm(L, T, a, g, far, o) {
  if (!far && o.p && o.p.under && !o.crest) return;
  if (!far && o.p && o.p.raise) { raised(L, T(a.sh), T([o.p.raise.el[0], -o.p.raise.el[1]]), T([o.p.raise.hd[0], -o.p.raise.hd[1]]), o.hand); return; }
  const sh = T(a.sh), el = T(a.el), hd = T(a.hand), ua = unit(sh, el), uf = unit(el, hd), lf = len(sub(hd, el));
  const high = uf[1] < -0.85, cuff = add(el, uf, high ? Math.max(2, lf * 0.55) : uf[1] < -0.5 ? Math.max(2, lf * 0.3) : Math.max(2.5, lf * 0.5));   // raised, the sleeve falls back down the forearm
  // the wrist out of the cuff, and the hand
  { const n = lit(perp(uf)), l = len(sub(hd, cuff)); if (l > 0.5) local(L, cuff, uf, n, l + 2, (aa, bb) => (aa < -0.5 || aa > l - 0.8 || Math.abs(bb) > 1.05 ? 0 : col(SK, bb > 0.2 ? 2 : 1, far))); }
  hand(L, hd, uf, o.hand, far);
  const sleeve = (p0, p1, w0, w1, end) => {
    const u = unit(p0, p1), fr = lit(perp(u)), down = perp(u)[1] > 0 ? perp(u) : neg(perp(u)), l = len(sub(p1, p0));
    R.piece(L, p0, p1, fr, (t) => {
      const w = lerp(w0, w1, t), dr = end ? Math.max(0, t - 0.3) * 3 * (dot2(down, fr) < 0 ? 1 : 0.45) : 0;
      return [w / 2 + (dot2(down, fr) > 0 ? dr : 0), -(w / 2) - (dot2(down, fr) <= 0 ? dr : 0)];
    }, { far, a0: -1, a1: end ? 0.4 : 1.2, extra: (aa, b, t, dl, dd) => {
      if (end && aa > l - 1.2) return col(GO, dl < 1.5 ? 3 : 2, far);                    // the gold thread at the sleeve's mouth
      if (end && aa > l - 2.2) return col(AS, 1, far);
      if (dl < 1) return col(AS, 4, far);
      if (dd < 1.1) return col(AS, 1, far);
      if (dd < 2.3) return col(AS, 2, far);
      return col(AS, 3, far);
    } });
  };
  sleeve(sh, el, 5.2, 5.0, false);
  sleeve(add(el, ua, -0.8), cuff, 5.0, high ? 5.6 : 7.4, true);                    // held straight up it hangs close
  // two stars sewn on the near sleeve, on its lit side, where the robe's constellations carry on up the body
  if (!far) { const nl = lit(perp(ua)), l0 = len(sub(el, sh));
    for (const k of [0.3, 0.8]) { const c = add(add(sh, ua, l0 * k), nl, 0.8), sx = Math.floor(c[0]), sy = Math.floor(c[1]);
      for (let y = sy - 1; y <= sy + 1; y++) for (let x = sx - 1; x <= sx + 1; x++) { const dx = x - sx, dy = y - sy, b = AS.indexOf(L.get(x, y)); if (Math.abs(dx) + Math.abs(dy) <= 1 && b > 1) L.px(x, y, starTone(b, !dx && !dy)); } } }
}

// the near arm heaving the staff straight up over his head (p.raise { el, hd }, figure coords, placed by hand: the
// elbow out behind the top of his skull, the fist above his crown): the wide sleeve has fallen back to the elbow and
// hangs there in a bunch, banded in gold thread at its mouth, and the bare old forearm, two pixels of bone and skin,
// runs up from it to the fist on the staff. Drawn under the head; placed clear of it, so the head stays round
function raised(L, sh, el, hd, shape) {
  const ua = unit(sh, el), uf = unit(el, hd), lf = len(sub(hd, el)), n = lit(perp(uf));
  local(L, el, uf, n, lf + 2, (aa, bb) => (aa < -0.5 || aa > lf - 0.8 || bb > 1.0 || bb < -1.0 ? 0 : col(SK, bb > 0 ? 3 : 1, false)));
  hand(L, hd, uf, shape, false);
  const fr = lit(perp(ua)), l = len(sub(el, sh));
  R.piece(L, add(sh, ua, -0.6), add(el, ua, 0.6), fr, (t) => { const w = lerp(4.8, 5.6, t); return [w / 2, -w / 2]; }, { far: false, a0: -1, a1: 0.2, extra: (aa, b, t, dl, dd) => {
    if (aa > l + 0.2) return GO[dl < 1.5 ? 3 : 2];                                       // the gold thread at the sleeve's mouth
    if (aa > l - 0.8) return AS[dl < 1 ? 3 : 1];                                         // the fold where it has bunched
    if (dl < 1) return AS[4];
    if (dd < 1.1) return AS[1];
    return AS[dd < 2.3 ? 2 : 3];
  } });
}

// ---- the legs: under the robe only the shins in grey hose and soft slippers of red leather with a pointed toe
const SLIP = {
  flat: { at: [2, 1], g: ['.33.....', '.2343...', '.23443..', '1223344.', '.111111.'] },
  tip: { at: [2, 1], g: ['.33....', '.2343..', '.12344.', '..12344', '...1112'] },
  heel: { at: [2, 1], g: ['.33...4', '.23434.', '.2343..', '1222...', '.11....'] },
  up: { at: [2, 3], g: ['....4.', '...434', '..2343', '.12343', '.1234.', '..12..'] },
};
const SLI = {}; const slipImg = (key, far) => SLI[key + far] || (SLI[key + far] = grid(SLIP[key].g, Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), LE[clamp(i - (far ? 1 : 0), 0, 4)]]))));
function leg(L, T, g, lg, far) {
  const kn = T(lg.knee), an = T(lg.ankle), n = lit(perp(unit(kn, an))), l = len(sub(an, kn));
  local(L, kn, unit(kn, an), n, l + 3, (aa, bb) => (aa < -0.5 || aa > l + 0.5 || Math.abs(bb) > 1.3 ? 0 : col(WO, bb > 0.4 ? 3 : 2, far)));
  const key = lg.pitch > 60 ? 'up' : lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', ft = SLIP[key];
  L.blit(slipImg(key, far ? 1 : 0), Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

// ---- the torso's outline (the rig's units: up the spine 0-18, forward / back): a narrow old chest, rounded shoulders
// and the hump of his back
const prof = {
  front: (u) => (u < 4 ? 4.4 : u < 10 ? lerp(4.4, 4.2, (u - 4) / 6) : u < 13 ? lerp(4.2, 5.0, (u - 10) / 3) : u < 16.4 ? lerp(5.0, 4.4, (u - 13) / 3.4) : lerp(4.4, 2.6, (u - 16.4) / 2)),
  back: (u) => (u < 4 ? -4.6 : u < 11 ? lerp(-4.6, -5.0, (u - 4) / 7) : u < 15.6 ? lerp(-5.0, -6.6, (u - 11) / 4.6) : lerp(-6.6, -3.8, (u - 15.6) / 2.8)),
};
// silver stars sewn on the robe in little constellations of two and three: each a four-pointed cross, a white heart
// and pale blue points. Where they sit on the skirt: [across 0-1 from the back, down 0-1, cluster] (two more ride the
// near sleeve); the cluster's crosses lie a few pixels apart, each clear of the next
const CLUSTER = { 2: [[0, 0], [3, -2]], r2: [[0, 0], [-3, -2]], 3: [[0, 0], [3, -2], [4, 2]] };
const KSTARS = [[0.56, 0.17, 'r2'], [0.30, 0.45, 3], [0.66, 0.72, 2]];
// lit by the cloth under it: on the lit cloth a white heart and pale blue points, in its shade a step down
const starTone = (base, centre) => (base >= 3 ? (centre ? ST[3] : SN[3]) : centre ? SN[3] : AS[4]);
function starAt(sx, sy, cl, x, y) { for (const [ox, oy] of CLUSTER[cl]) { const dx = x - sx - ox, dy = y - sy - oy; if (!dx && !dy) return 2; if (Math.abs(dx) + Math.abs(dy) === 1) return 1; } return 0; }

const R = plateRig({
  M, k: 1, wide: 1, chest: 1, pauldron: 0, neck: 0.2, shN: -1.0, shF: 1.6, rim: 4,
  B: { T: 15.5, UA: 8.2, FA: 7.6, TH: 13.2, SH: 12.6, ANK: 3 },
  helm: { ...HEAD, pal: HPAL }, prof, arm, leg, hand,
  stand: { hip: [0, 27], lean: 8, curl: 12, anT: [15.5, 33], gs: 3, afT: [11, 33], w: 180, hn: 'grip', hf: 'open', fn: [4, 0, 0], ff: [-3, 0, 0], hx: 1, ring: 0 },
  wlen: 22,
  springs: { rb: ['hip', 0.08, 0.24, 1.0, 0.4], bd: ['neck', 0.1, 0.26, 1.2, 0.5] },
  weapon: (L, h, u, p) => staff(L, h, u, p),
  torso: ({ u, v, df, db, s, x, y, p }) => {
    // the collar of the robe at the throat, banded in gold thread; the hump of his back catching the light on top
    if (u > 16.6) return df < 1.5 ? GO[3] : GO[2];
    if (u > 15.8) return AS[1];
    if (u > 13.2 && db < 3.2 && db > 0.8) return AS[4];
    // the gold cord at the waist
    if (u > 3.0 && u < 4.1) return df < 2.2 ? GO[3] : db < 1 ? GO[1] : GO[2];
    // the robe: its back in shadow, the body, a lit plane down its front; two stars on the chest
    return AS[db < 1 ? 1 : db < 2.2 ? 2 : df < 1 ? 3 : df < 3.2 ? 4 : 3];
  },
  // the robe below the waist (over the legs): it swings a beat behind him (p.rb), its hem rides the bob and lifts
  // over the foot that steps
  skirt: (L, { T, g, p }) => robe(L, T, g, p),
  // behind him: the staff once it has left his hand and lies on the flags
  back: (L, { T, p }) => { if (p.staffAt && !p.staffFront) loose(L, T, p); },
  front: (L, { T, g, p }) => { if (p.under && p.wn !== null && !p.raise) hand(L, T(g.armN.hand), unit(T(g.armN.el), T(g.armN.hand)), p.hn, false); if (p.staffAt && p.staffFront) loose(L, T, p); if (p.broken) broken(L, T, p); },
  // the near arm, when it reaches up past his face, is drawn under the head so it never covers it
  crest: (L, { T, g, p }) => { if (p.under) arm(L, T, g.armN, g, false, { hand: p.hn, p, crest: true }); },
  glow: (L, ctx) => light(L, ctx),
});
const { P, solve } = R;

// the head's states: mouth shut, muttering, shouting; level, nodding, thrown back
for (const m of ['', 'o', 'O']) {
  const h0 = headOf(m);
  Object.assign(R.HELMS, { [m + 'level']: h0, [m + 'nod']: shear(h0, 0.16), [m + 'back']: shear(h0, -0.16), [m + 'up']: shear(h0, -0.32) });
}
// and lying on his back, the mouth fallen open: the head turned a quarter, face up (the crown to the left, the beard
// along his chest), lit again for lying: the brow, the loupe and the nose ridge take the light from above, the back of
// the skull and the white fringe under it go into shadow against the flags
R.HELMS.lie = { at: [12, 9], g: [
  '.....................',
  '...ycc....c..........',
  '..cGccgyLccc..w......',
  '.ccGccWGLccbWwwww....',
  '.cbGbbWGgbbbWWWWWwwwX',
  'bbbGbbWoobbWWkWwwWWX.',
  'abbgbbwkkbbwWwwWWwwwX',
  'abbgbbbbbbbbWWWwwHHhh',
  'aabgbbbbbbbawwwHHhh..',
  'daagbbbadaaawHHhh....',
  '.dagaaHbaHHHhhh......',
  '.ddgdhHHwHHh.........',
  '..dodHwHHh...........',
  '......hHh............'] };
const hk = (m, tilt) => (m || '') + tilt;

// ---- the staff: ash, shod in brass at its foot, a brass collar under the sphere; the armillary sphere on it: a
// meridian ring standing round a globe of starlit glass, the equator ring turning round it (p.ring 0-1), a finial on
// top. Drawn from the fist up (u) and down; p.gl how bright the globe burns (0-1)
const SF = 26, SB = 30, SPH = 4.5;
const sphereAt = (h, u, gs = 0) => add(h, u, SF - gs + SPH);
function staff(L, h, u, p) {
  const gs = p.gs || 0, n = perp(u), ln = lit(n), far = !!p.far, a = add(h, u, -SB - gs), b = add(h, u, SF - gs), ls = len(sub(b, a));
  local(L, a, u, ln, ls + 4, (aa, bb) => {
    if (aa < 0 || aa > ls || Math.abs(bb) > 1.05) return 0;
    if (aa < 2.2) return GO[bb > 0.2 ? 3 : 1];                        // the ferrule
    if (aa > ls - 1.6) return GO[bb > 0.2 ? 4 : 2];                   // the collar
    return WD[bb > 0.25 ? 4 : bb > -0.45 ? 3 : 2];
  });
  sphere(L, sphereAt(h, u, gs), u, p);
}
function sphere(L, c, u, p) {
  const gl = p.gl || 0, ph = (p.ring || 0) * Math.PI, n = perp(u);
  // the globe: lit from above and before, burning brighter as the sky answers
  local(L, c, [1, 0], [0, 1], 4, (x, y) => { const d = Math.hypot(x, y); if (d > 2.3) return 0; const v = (x * 0.5 - y * 0.62) / 2.3;
    return ST[clamp(Math.round(1.6 + gl * 1.6 + v * 1.3 + (d < 1 ? 0.6 : 0)), 1, gl > 0.8 ? 4 : 3)]; });
  // the rings, sampled round: the meridian standing in the plane of the picture, the ecliptic tilted across it and
  // turning about the staff (its tilt swinging round with p.ring); the far half of each behind the globe
  const ring = (nrm, front) => { const N = nrm, a = Math.abs(N[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
    const c1 = norm3(cross(N, a)), c2 = cross(N, c1), seen = new Set();
    for (let j = 0; j < 96; j++) { const th = (j / 96) * Math.PI * 2, q = [SPH * (Math.cos(th) * c1[0] + Math.sin(th) * c2[0]), SPH * (Math.cos(th) * c1[1] + Math.sin(th) * c2[1]), Math.cos(th) * c1[2] + Math.sin(th) * c2[2]];
      if (front !== undefined && (q[2] > 0.05) !== front) continue;
      const w = add(add(c, n, q[0]), u, q[1]), x = Math.floor(w[0]), y = Math.floor(w[1]), id = x + ',' + y; if (seen.has(id)) continue; seen.add(id);
      const v = (w[0] - c[0]) * 0.5 - (w[1] - c[1]) * 0.62; px(L, x, y, GO[v > 1.4 ? 4 : v > -0.4 ? 3 : v > -1.8 ? 2 : 1]); } };
  const tilt = 0.42, N = [Math.sin(tilt) * Math.cos(ph * 2), Math.cos(tilt), Math.sin(tilt) * Math.sin(ph * 2)];
  ring([0, 0, 1]);
  ring(N, true);
  // the finial
  const tp = add(c, u, SPH + 1.2); px(L, tp[0], tp[1], GO[4]); const t2 = add(c, u, SPH + 0.4); px(L, t2[0], t2[1], GO[3]);
}
// the staff loose: in the air and falling, or lying; p.staffAt [x, h, angle], p.staffGone the sphere broken off it
function loose(L, T, p) { const [x, h, w] = p.staffAt, u = snapU(dir(w)), hd = add(T([x, -h]), u, SB);
  if (!p.staffGone) { staff(L, hd, u, { ...p, gl: p.gl || 0 }); return; }
  const a = add(hd, u, -SB), b = add(hd, u, SF), ls = len(sub(b, a)), ln = lit(perp(u));
  local(L, a, u, ln, ls + 4, (aa, bb) => (aa < 0 || aa > ls || Math.abs(bb) > 1.05 ? 0 : aa < 2.2 ? GO[bb > 0.2 ? 3 : 1] : aa > ls - 1.6 ? GO[bb > 0.2 ? 4 : 2] : WD[bb > 0.25 ? 4 : bb > -0.45 ? 3 : 2]));
}
// the sphere smashed on the flags: the meridian ring bent and lying on its side, the equator ring rolled off, the
// glass in pieces round them (p.broken { x, t }: t 0 the instant it strikes, the shards flying, 1 lying)
function broken(L, T, p) {
  const { x, t } = p.broken, c = T([x, 0]);
  // the rings, lying: two flat ellipses of brass, the near one bent
  for (const [dx, rx, ry] of [[0, 4.6, 1.6], [7, 3.6, 1.2]]) local(L, add(c, [dx, -ry - 0.6]), [1, 0], [0, 1], 6, (aa, bb) => { const e = Math.hypot(aa / rx, bb / ry); if (Math.abs(e - 1) * ry > 0.55 + (dx ? 0 : 0.1)) return 0; return GO[bb < -0.4 ? (aa > 0 ? 4 : 3) : aa > 0 ? 2 : 1]; });
  // the pieces of the globe: little panes of glass, two or three pixels, their lit edge up; thrown up and out as it
  // strikes, then lying where they fell
  const SH = [[-7, 1.2, 0], [-3, 2, 1], [3, 1.6, 2], [9, 1, 1], [12, 2.2, 0]];
  const PANE = [[[0, 0, 3], [1, 0, 2]], [[0, 0, 3], [0, 1, 1], [1, 1, 2]], [[0, 0, 2], [1, 0, 3], [1, -1, 3]]];
  for (const [sx, sh, k] of SH) {
    const air = (1 - t) * (sh * 5 + 3), q = add(c, [sx * (0.6 + t * 0.4), -1 - air]);
    for (const [dx, dy, i] of PANE[k]) px(L, q[0] + dx, q[1] + dy - (t ? 0 : 0), ST[i]);
  }
}
// ---- the robe below the waist, laid out along the body's own axis (from the waist to the feet), so it hangs when he
// stands and lies along the floor when he lies: it flares to the hem, is pushed out round each knee and shin, swings a
// beat behind him (p.rb), and its hem lifts over a foot that leaves the floor
function robe(L, T, g, p) {
  const W = g.at(2.2), fm = [(g.legN.ankle[0] + g.legF.ankle[0]) / 2, (g.legN.ankle[1] + g.legF.ankle[1]) / 2];
  let ax = unit(W, fm); const cr0 = perp(ax), cr = dot2(cr0, g.f1) >= 0 ? cr0 : neg(cr0);
  const Lh = dot2(sub(fm, W), ax) + (p.hemOff ?? 0.8), sw = clamp(p.rb || 0, -6, 8) * 0.6;
  const toL = (q) => { const d = sub(q, W); return [dot2(d, ax), dot2(d, cr)]; };
  const segs = [g.legN, g.legF].map((lg) => [toL(lg.root), toL(lg.knee), toL(lg.ankle), lg]);
  const reach = (t) => { let lo = null, hi = null; for (const [r, k, a] of segs) for (const [p0, p1] of [[r, k], [k, a]]) { const t0 = Math.min(p0[0], p1[0]), t1 = Math.max(p0[0], p1[0]); if (t < t0 || t > t1 || t1 - t0 < 0.01) continue; const v = lerp(p0[1], p1[1], (t - p0[0]) / (p1[0] - p0[0])); lo = lo === null ? v : Math.min(lo, v); hi = hi === null ? v : Math.max(hi, v); } return [lo, hi]; };
  const edge = (t) => { const tt = clamp(t / Lh), e = tt ** 1.25; let sf = 4.0 + 2.6 * e - sw * e, sb = -4.4 - 3.8 * e - sw * e * 1.3 - Math.sin(tt * Math.PI) * 0.6; const [lo, hi] = reach(t); if (hi !== null) { sf = Math.max(sf, hi + 3.4); sb = Math.min(sb, lo - 3.4); } return [sb, sf, tt]; };
  const lifted = segs.map(([, , a, lg]) => [a[1], Math.max(0, -lg.ankle[1] - 3) * 0.8]);
  const hemAt = (s) => { let h = Lh; for (const [sa, lf] of lifted) if (lf > 0.2) h = Math.min(h, Lh - lf * clamp(1 - Math.abs(s - sa) / 7)); return h; };
  const stars = KSTARS.map(([q, t, cl]) => { const tt = t * Lh, [sb, sf] = edge(tt), sv = lerp(sb + 1.5, sf - 1.5, q), w = add(add(W, ax, tt), cr, sv), c = T(w); return [Math.floor(c[0]), Math.floor(c[1]), cl]; });
  local(L, T(W), ax, cr, Lh + 16, (t, sv, x, y) => {
    if (t < 0) return 0; const [sb, sf, tt] = edge(t); if (sv < sb || sv > sf) return 0;
    const up = hemAt(sv) - t; if (up < 0) return 0;
    const dfp = sf - sv, dbp = sv - sb, wv = sf - sb, q = dbp / wv;
    if (up < 1) return GO[dfp < 3 ? 2 : 1];                                                               // the hem: gold thread
    if (up < 2) return GO[dfp < 3 ? 4 : dbp < 1.2 ? 2 : 3];
    if (up < 3) return AS[1];
    let base = dbp < 1.1 ? 1 : dbp < 2.2 ? 2 : dfp < 1 ? 3 : dfp < 3.4 ? 4 : 3;
    for (const fq of [0.34, 0.64]) { const d = (q - fq) * wv, w = 0.4 + tt * 0.9; if (base === 3 && d > -w && d < w && tt > 0.12) { base = 2; break; } if (base === 3 && d >= w && d < w + 1 && tt > 0.2) { base = 4; break; } }
    for (const [sx, sy, cl] of stars) { const k = starAt(sx, sy, cl, x, y); if (k && base > 1) return starTone(base, k === 2); }
    return AS[base];
  });
}

// ---- light that is not drawn round: the halo of the globe as it burns, the flare when the sky answers, the last of
// its light going up out of the broken glass
function light(L0, { F, T, g, p }) {
  const L = { px: (x, y, k) => { if (y < F.oy && !F.img.a(x, y)) L0.px(x, y, k); } };
  if (p.gl > 0.3 && p.wn !== null) {
    const c = sphereAt(T(g.armN.hand), g.wu, p.gs), r = Math.round(5 + p.gl * 4), x0 = Math.floor(c[0]), y0 = Math.floor(c[1]);
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y) / r; if (d > 1 || d < 0.5) continue; if (bayer(x + 16, y + 16) > (1 - d) * 1.6 * p.gl) continue; L.px(x0 + x, y0 + y, ST[d < 0.72 ? 2 : 1]); }
    if (p.flare) for (let i = 3; i <= r + 3; i++) { const k = i < r ? 3 : 2; for (const [sx, sy] of [[0, -1], [1, 0], [-1, 0], [0, 1]]) L.px(x0 + sx * i, y0 + sy * i, ST[k]); if (i < r - 1) for (const [sx, sy] of [[1, -1], [-1, -1]]) L.px(x0 + sx * Math.round(i * 0.7), y0 + sy * Math.round(i * 0.7), ST[2]); }
  }
  if (p.thread) { const q = T([p.broken.x, -2]), t = p.thread.t, h = lerp(8, 15, t);
    for (let y = 0; y < h; y++) { const x = Math.round(Math.sin(y * 0.6 + t * 4) * 1.2 * (y / h)), fade = y / h; if (fade > 0.45 && bayer(x + 9, y + 9) < (fade - 0.45) * 1.8 + t * 0.4) continue; L.px(Math.floor(q[0]) + x, Math.floor(q[1]) - y, ST[fade < 0.3 ? 3 : fade < 0.65 ? 2 : 1]); } }
}

function anims() {
  // idle: stooped over the staff, muttering; his free hand counts the stars, the equator ring turns, and he draws one
  // breath and lets it go
  const idle = { loop: true, meta: {}, frames: [
    f(18, P({ ring: 0, helm: hk('', 'level') })),
    f(14, P({ ring: 0.25, afT: [12, 36], hf: 'point', helm: hk('o', 'nod') })),
    f(18, P({ ring: 0.5, hip: [0, 28], afT: [13, 38], hf: 'point', helm: hk('', 'level') })),
    f(14, P({ ring: 0.75, afT: [12, 35], hf: 'point', helm: hk('o', 'level') })),
  ] };
  // move: a shuffle, each foot planted six frames of eight and lifted clear for two; the staff planted with the far
  // foot and carried forward with the near one; he bobs as each foot comes down
  const A = 0.188 * 8, W = { adv: A, x0: 4.5, n: 8, pl: 6, lift: [2.4, 2.2] };
  const bob = [0, -1, 0, 0, 0, -1, 0, 0];
  // the staff: planted two frames of eight (it touches the flags and is left behind a step), then lifted clear of
  // them, three or four pixels, and carried forward, held high on its shaft so it never passes back across his face
  const sx = (i) => { const j = ((i % 8) + 8) % 8; return j < 2 ? 16.6 - A * j : 16.6 - A + (A * (j - 1)) / 7; };
  const sy = (i) => 34 + [0, 0, 3, 4, 4, 4, 4, 3][((i % 8) + 8) % 8];
  const move = { loop: true, meta: { speed: 0.188 }, frames: Array.from({ length: 8 }, (_, i) => f(8, P({ hip: [0, 27 + bob[i]], lean: 10, curl: 12,
    fn: R.stepFoot(i, W), ff: R.stepFoot(i + 4, W), anT: [sx(i + 4), sy(i + 4)], gs: 4, afT: [9, 31 + bob[i]], hf: 'grip', ring: i / 8, helm: hk(i % 4 < 2 ? 'o' : '', 'level') }), { adv: A })) };
  // attack: he takes the staff in both hands and looks up (f0); heaves it up before his face, the globe kindling (the
  // tell, f1: his arms under his beard, the staff clear of his nose); then on up, straight over his head, the staff
  // upright behind it and the globe straight above him on the clip's `at`, as it flares (f2, the hit) and is held (f3):
  // the near arm placed by hand (p.raise), its sleeve fallen back to the elbow out behind the top of his skull, the bare
  // forearm up to the fist four or five pixels above his crown; his head pushed out and ducked under it, clear of the
  // sleeve, so it stays round with its fringe; the far arm low behind his chest; then brought down and planted (f4, f5)
  const up = { curl: 0, w: 180, hn: 'grip', hf: 'grip', wBack: true, under: true, hx: 8, hy: -3 };
  const attack = { loop: false, meta: { hit: 2, at: [1, -70] }, frames: [
    f(10, P({ hip: [0, 27], lean: 4, curl: 8, anT: [14.5, 37], afT: [15, 30], hf: 'grip', gl: 0.2, ring: 0.1, helm: hk('', 'back'), fn: [5, 0, 0], ff: [-4, 0, 0] })),
    f(14, P({ hip: [-1, 28], lean: -4, curl: 4, anT: [10.5, 45], afT: [11.5, 40.5], w: 194, gs: 8, hn: 'grip', hf: 'grip', under: true, gl: 0.6, ring: 0.4, helm: hk('o', 'up'), fn: [5, 0, 0], ff: [-5, 0, 0] })),
    f(12, P({ ...up, hip: [-1, 30.5], lean: -2, anT: [0.5, 59.5], afT: [4, 41], gs: 20, raise: { el: [-7, 54], hd: [0.5, 61] }, gl: 1, flare: 1, ring: 0.7, helm: hk('O', 'up'), fn: [5, 1.5, 18], ff: [-5, 1.5, 18] })),
    f(16, P({ ...up, hip: [-1, 30], lean: -2, anT: [0.5, 58.5], afT: [4, 40.5], gs: 20, raise: { el: [-7, 53], hd: [0.5, 60] }, gl: 0.6, ring: 0.9, helm: hk('O', 'up'), fn: [5, 0, 0], ff: [-5, 0, 0] })),
    f(10, P({ hip: [0, 26], lean: 12, curl: 12, anT: [16, 34], afT: [15, 28], hf: 'grip', gl: 0.2, ring: 1.1, helm: hk('o', 'nod'), fn: [6, 2.5, -12], ff: [-4, 0, 0] })),
    f(6, P({ ring: 1.2, fn: [5, 0, 0] })),
  ] };
  // hurt: knocked back on his heels, the staff rocked back, the beard flung; then hunched over it again
  const hurt = { loop: false, meta: {}, frames: [
    f(3, P({ hip: [-2, 27], lean: -6, curl: 4, anT: [12, 33], w: 196, afT: [12, 36], hf: 'open', helm: hk('O', 'back'), fn: [5, 2, -14], ff: [-4, 0, 0] })),
    f(8, P({ hip: [-1, 26], lean: 14, curl: 14, anT: [16.5, 33], afT: [10, 30], hf: 'claw', helm: hk('o', 'nod') })),
  ] };
  // death: the blow straightens him and he looks up at the sky, his hand at his chest (f0); the staff gets away from him
  // and he staggers back a step (f1); the globe smashes on the flags as he goes over backwards (f2); on his back, the
  // beard in the air, the rings and the glass round the staff, the last light going up (f3); and he is gone (f4-6)
  const lay = { hip: [-10, 4.5], lean: -88, curl: -4, an: [-82, 8], af: [96, 10], hn: 'open', hf: 'open', wn: null, under: true, fn: [13, 3, 80], ff: [11, 4, 70], helm: 'lie',
    staffAt: [-12, 1, 90], staffGone: true, broken: { x: 50, t: 1 } };
  const death = { loop: false, meta: {}, frames: [
    f(5, P({ hip: [-1, 28], lean: -4, curl: 2, anT: [15, 35], w: 166, gs: 6, hn: 'open', afT: [10, 36], hf: 'claw', helm: hk('O', 'up'), fn: [5, 0, 0], ff: [-3, 0, 0] })),
    f(7, P({ hip: [-6, 26], lean: -18, curl: -2, an: [104, -16], af: [-112, 34], hn: 'open', hf: 'open', wn: null, staffAt: [12, 14, 150], helm: hk('O', 'up'), fn: [2, 2.5, -16], ff: [-10, 0, 0] })),
    f(6, P({ hip: [-11, 15], lean: -58, curl: -6, an: [-140, 40], af: [-160, 30], hn: 'open', hf: 'open', wn: null, staffAt: [-12, 1, 90], staffGone: true, broken: { x: 50, t: 0 }, helm: hk('O', 'back'), fn: [2, 4, 40], ff: [-8, 0, 0] })),
    f(30, P({ ...lay, thread: { t: 0 } })),
    ...[0.3, 0.55, 0.8].map((d, i) => f(5, P({ ...lay, ...(i === 0 ? { thread: { t: 0.6 } } : {}) }), { o: { dissolve: d } })),
  ] };
  return { idle, move, attack, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const rig = R;

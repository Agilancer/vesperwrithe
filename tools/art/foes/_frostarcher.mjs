// The Rime Archer (kind `frostarcher`, atlas foe_frost) on the plate rig (tools/art/foes/_plate.mjs), with limbs of
// his own: a ranger of the observatory and the ramparts, a living man the cold has worn down to sinew, shorter than
// Straker. No armour: a snow-cloak of warm grey wool, its hood drawn low over his head, edged with white fur about the
// face, its point (a liripipe) hanging down his back; its cape over his shoulders; a green scarf wound over his nose
// and mouth, the white fur again round his throat under it, so only his brow and his eye show; under the cloak a
// quilted jerkin of deep rime-blue stitched in diamonds, belted, its skirts over the thighs; dark breeches, the shins
// wrapped in grey fur bound with thongs, short boots. Leather gloves; a quiver of pale-fletched arrows at the back hip.
// A short recurve bow of horn, its tips curling forward, hoar grown along its back; the arrows' heads are ice.
// He stands with the bow low before him. To shoot he sinks into a braced stance and nocks, raises the bow and draws
// half, then full, the string under his chin, and holds there (the tell), the arrow level at the hero under his eye;
// he looses, the string hand flying back past his ear, draws the next up out of the quiver over his shoulder, and lays
// it to the string as he rises. Killed, he is jolted upright, then folds over the wound with his hood turned from us,
// stumbles a step and pitches forward over his feet onto his face, the cloak thrown up and settling across his back
// like a drift, his bow skidded ahead of him. Frame counts, timings and the clips' own fields (hit, at, speed) are
// the old ones (src/foes/frost.js reads them); each clip's `meta` carries them in the frost family's form
// (tools/art/foes/_plated.mjs bakePlatedAs). The arrow he looses is the family's own missile, unchanged.
import { plateRig, snapU, f, add, sub, len, lerp, clamp, local, ribbon, unit, perp, dot2, neg, L2, VOID, litSide, shear, bayer } from './_plate.mjs';
import { plateLeap } from './_elements.mjs';
import { grid } from '../px.mjs';
import { FOES_ELEMENTS as E, PHOBOS as PH, ENV, HERO } from '../palette.mjs';

// the cloak's wool, a warm grey: the crow's browns in its shadow, the barnacle's warm greys where the light lies on it
const CL = [E.crow[2], E.crow[3], E.barn[2], E.barn[3]], LIN = E.crow[1];
const SN = E.snow, FU = E.snow, WF = E.wolf, JK = E.storm, SC = E.aurora, CR = E.crys, HN = E.horn;
const HO = PH.hose, LT = PH.leather, WD = ENV.wood, SK = HERO.skin;
const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));
function frontOf(a, m, b, fb) { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); }

// ---- the head, facing forward (right): the hood drawn low over the crown, warm grey wool lit along its top; a ruff
// of white fur round the face; the brow and one eye between the fur and the scarf; the scarf of green wound over the
// nose and mouth; under it the ruff again, round the throat. a b c d the hood (dark to lit); o f F the fur; p q s the
// skin; k the eye; g G u the scarf. The hood's point (its liripipe) hangs from the back of it: see liripipe()
const HEAD = { at: [5, 11], shear: 0.2, g: [
  '....bccd...',
  '...bbcccd..',
  '..abbcccdd.',
  '.aabbccdFFF',
  'aabbccdFzzs',
  'aabbccoFWks',
  'aabbcofgGGu',
  '.aabbofgGGG',
  '..aabbogGg.',
  '...aoffFF..',
  '....offf...'] };
const HEADPAL = { a: CL[0], b: CL[1], c: CL[2], d: CL[3], o: FU[2], f: FU[3], F: FU[4], p: SK[1], q: SK[2], s: SK[3], k: VOID, z: HERO.hair[0], W: HERO.shirt[3], g: SC[0], G: SC[1], u: SC[2] };
// face down on the floor, seen from the side: the hood a low dome lit along its top, the fur pressed into the floor
// where his face is, a corner of the scarf
const DOWN = { at: [0, 7], g: [
  '..bccd.....',
  '.abbcccdd..',
  'aabbccccdFF',
  'aabbccccFfo',
  'aabbbccFfgg',
  '.aabbbfFogG',
  '..aaabffogg'] };
// the hood turned from us, bowed over the wound: its back and crown, the fur's edge only
const BOWED = { at: [5, 11], g: [
  '...........',
  '...bbccd...',
  '.abbcccdd..',
  'aabbccccdd.',
  'aabbcccccd.',
  'aabbcccccco',
  'aabbccccccF',
  '.aabbcccofF',
  '.aaabbccofG',
  '..aaabbofg.',
  '...aabof...'] };
// where the liripipe leaves each hood (grid px): it hangs from the back of the crown and falls over the cape
const LIRI = { level: [2.6, 1.4], nod: [4.4, 1.4], back: [1.2, 1.4], bowed: [2.2, 2.0], bowedBack: [1.2, 2.0], down: [1.2, 1.6] };

// ---- hands: leather gloves pixelled as grids at eight angles, the knuckles catching the light
const HANDS = {
  fist: { r: ['234.', '2344', '123.'], dr: ['23..', '2343', '.123'], d: ['23', '34', '23'] },
  open: { r: ['234..', '23443', '1233.'], dr: ['23...', '2344.', '.2.43'], d: ['23', '34', '2.', '2.'] },
};
const HC = new Map();
function handImg(shape, u, far) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, key = shape + o + far;
  if (HC.has(key)) return HC.get(key);
  const H = HANDS[shape] || HANDS.fist, mir = (r) => r.map((s) => [...s].reverse().join('')), vf = (r) => [...r].reverse().map((s) => s.replace(/[1-4]/g, (c) => String(clamp(5 - +c, 1, 4))));
  const rows = [H.r, H.dr, H.d, mir(H.dr), mir(H.r), mir(vf(H.dr)), vf(H.d), vf(H.dr)][o];
  const img = grid(rows, Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), LT[clamp(i + 1 - (far ? 1 : 0), 0, 5)]]))), r = { img, c: [img.w / 2, img.h / 2] };
  HC.set(key, r); return r;
}
function hand(L, hd, uf, shape, far) { if (shape === 'none') return; const im = handImg(shape || 'fist', uf, far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1])); }

// ---- the arms: the cloak's cape over the shoulder, then the jerkin's sleeves, a ring of fur at the cuff; a leather
// bracer laced over the bow arm. The string arm's elbow may be set by the pose (elN [x, h]); drawn to the chin it runs
// back into the picture, slim
function arm(L, T, a, g, far, o) {
  const p = o.p || {}, sh = T(a.sh), hd = T(a.hand), el = !far && p.elN ? T([p.elN[0], -p.elN[1]]) : T(a.el), ua = unit(sh, el), uf = unit(el, hd);
  if (!far && p.slim) { slimArm(L, sh, el, hd, ua, uf, o.hand); return; }
  R.piece(L, sh, el, lit(perp(ua)), (t) => { const w = 2.4 + Math.sin(Math.min(1, t * 1.3) * Math.PI) * 0.3 - t * 0.4; return [w, -w]; }, {
    far, ramp: JK, a0: -1.2, a1: 0.6,
    extra: (aa, b, t, dl, dd) => { if (aa < 2.6) return CL[dl < 1 ? 3 : dd < 1 ? 0 : far ? 1 : 2]; return dl < 1 ? 3 : dd < 1 ? 1 : 2; },   // the cape over the shoulder, then the sleeve
  });
  const wr = add(hd, uf, -1.3), fl = len(sub(wr, el));
  R.piece(L, el, wr, lit(perp(uf)), (t) => { const w = lerp(1.9, 1.5, t); return [w, -w]; }, {
    far, ramp: JK, a0: -0.7, a1: 0.4,
    extra: (aa, b, t, dl, dd) => {
      if (far && aa > fl * 0.3) return LT[dl < 1 ? 4 : dd < 1 ? 1 : Math.abs((aa % 2) - 1) < 0.35 ? 2 : 3];   // the bracer
      if (aa > fl - 1.6) return FU[dl < 1 ? 4 : dd < 1 ? 2 : 3];                                                // the fur cuff
      return dl < 1 ? 3 : dd < 1 ? 1 : 2;
    },
  });
  hand(L, hd, uf, o.hand, far);
}
// the string arm at full draw, seen end-on: a slim forearm from the glove back to a pointed elbow, lit along its top
function slimArm(L, sh, el, hd, ua, uf, shape) {
  const lu = len(sub(el, sh));
  R.piece(L, sh, el, lit(perp(ua)), (t, aa) => { const w = aa > lu - 0.6 ? lerp(1.4, 0.3, clamp((aa - (lu - 0.6)) / 1.5)) : lerp(1.8, 1.4, t); return [w, -w]; }, {
    ramp: JK, a0: -1.0, a1: 0.9,
    extra: (aa, b, t, dl, dd, l) => (dd < 1.1 && aa > l - 2.4 ? 0 : dl < 1 ? 3 : dd < 1 ? 0 : 1),
  });
  const wr = add(hd, uf, -1.3);
  R.piece(L, el, wr, lit(perp(uf)), (t, aa) => { const w = aa < 1.2 ? lerp(0.3, 1.3, clamp((aa + 1) / 2.2)) : 1.3; return [w, -w]; }, {
    ramp: JK, a0: -1.0, a1: 0.4,
    extra: (aa, b, t, dl, dd, l) => (aa > l - 1.4 ? FU[dl < 1 ? 4 : 3] : dl < 1 ? 3 : dd < 1 ? 0 : 2),
  });
  hand(L, hd, uf, shape, false);
}

// ---- the legs: dark breeches, the shins wrapped in grey fur bound with crossed thongs, short boots of brown leather
const BOOT = {
  flat: { at: [2, 1], g: ['.33.....', '.2343...', '.23443..', '12233344', '.111111.'] },
  tip: { at: [2, 1], g: ['.33....', '.234...', '.2344..', '.12344.', '..1233.', '...11..'] },
  heel: { at: [2, 1], g: ['.33...3', '.23434.', '.2344..', '.1233..', '.111...'] },
  down: { at: [2, 1], g: ['.33', '234', '234', '233', '123', '.1.'] },
  // face down, the toes in the floor: the sole up the back of the boot, dark, the heel lit at its top
  sole: { at: [3, 2], g: ['44..', '033.', '0234', '023.', '012.'] },
};
const BOOTI = {}; const bootImg = (key, far) => BOOTI[key + far] || (BOOTI[key + far] = grid(BOOT[key].g, Object.fromEntries([0, 1, 2, 3, 4].map((i) => [String(i), LT[clamp(i + (far ? 0 : 1), 0, 5)]]))));
function leg(L, T, g, lg, far) {
  const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
  R.piece(L, hp, kn, fr, (t) => [lerp(2.6, 2.0, t), -lerp(2.8, 2.1, t)], { far, ramp: HO, a0: -1.3, a1: 0.7, extra: (aa, b, t, dl, dd) => (dl < 1 ? 4 : dd < 1 ? 1 : dl < 2 ? 3 : 2) });
  R.piece(L, kn, an, fr, (t) => [lerp(2.1, 1.9, t) + (t > 0.3 ? 0.4 : 0), -(lerp(2.1, 1.8, t) + Math.sin(clamp(t / 0.8) * Math.PI) * 0.9 + (t > 0.3 ? 0.4 : 0))], {
    far, ramp: HO, a0: -0.3, a1: 1,
    extra: (aa, b, t, dl, dd, l) => {
      if (t > 0.3) {                                     // the fur wrapping, bound round with two thongs crossing
        const band = aa - l * 0.3, th = (Math.abs(band - 1.6) < 0.45 || Math.abs(band - 4.4) < 0.45);
        if (th) return LT[far ? 1 : 2];
        return WF[clamp((dl < 1 ? 4 : dd < 1 ? 2 : 3) - (far ? 1 : 0), 0, 5)];
      }
      return dl < 1 ? 4 : dd < 1 ? 1 : 2;
    },
  });
  const key = lg.pitch < -60 ? 'down' : lg.pitch > 100 ? 'sole' : lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', ft = BOOT[key];
  L.blit(bootImg(key, far ? 1 : 0), Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

// ---- the torso's outline (up the spine 0-18, forward / back): a quilted jerkin, the cape of the cloak over the
// shoulders full behind
const prof = {
  front: (u) => (u < 3 ? 4.0 : u < 7.5 ? lerp(4.0, 4.5, (u - 3) / 4.5) : u < 11.5 ? lerp(4.5, 5.2, Math.sin(((u - 7.5) / 4) * Math.PI / 2)) : u < 15.5 ? lerp(5.2, 4.8, (u - 11.5) / 4) : lerp(4.8, 3.4, (u - 15.5) / 2.9)),
  back: (u) => (u < 4 ? -4.4 : u < 8 ? -4.4 : u < 12 ? lerp(-4.4, -5.4, (u - 8) / 4) : u < 15.5 ? lerp(-5.4, -6.2, (u - 12) / 3.5) : lerp(-6.2, -3.8, (u - 15.5) / 2.9)),
};
// the jerkin, two flat tones (its lit front, its shaded back) crossed by a lattice of quilting stitched on the diagonal;
// the belt and its buckle; the cloak's cape over the shoulders, lit along its top, its hem a dark edge; the white fur at
// the throat
// (a stitch every 3 px along a row: the two diagonals, 6 apart each, cross into diamonds)
const stitch = (x, y) => ((x + y) % 6 + 6) % 6 === 0 || ((x - y) % 6 + 6) % 6 === 0;
function torso({ u, v, df, db, bl, x, y }) {
  const capeHem = 12.4 + Math.max(0, -v) * 0.3 - Math.max(0, v - 1) * 0.3;
  if (u > capeHem) {                                                                        // the cape
    if (u < capeHem + 0.8) return CL[0];
    if (u > 16.2) return CL[3];
    return CL[db < 1.2 ? 1 : 2];
  }
  if (u > bl - 0.8 && u < bl + 0.9) { if (v > 1.0 && v < 2.4) return SN[u > bl ? 3 : 2]; return LT[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
  const litF = df < 3.4, st = stitch(x, y);
  if (db < 1) return JK[1];
  return litF ? JK[st ? 2 : 3] : JK[st ? 1 : 2];
}

// ---- the bow: a short recurve of horn, LH px a limb from the grip. Each limb bends back toward the string side, more
// as it is drawn (d 0 braced .. 1 full draw), and its last third curls forward again, less as it is drawn; its back
// (away from him) pale horn with hoar grown along it in short runs, its belly dark; a leather grip. at: the grip
// (screen), a: the bow's axis (deg from straight up, + its top tipped forward)
const LH = 14;
function limb(at, ax, bk, sgn, d, o = {}) {
  const pts = [at], n = 12, TH = o.th ?? 0.36 + 0.8 * d, RCV = o.rcv ?? 1.25 - 0.45 * d, lh = o.lh ?? LH; let q = at;
  for (let i = 1; i <= n; i++) { const s = i / n, ph = TH * Math.pow(s, 1.3) - RCV * Math.pow(clamp((s - 0.62) / 0.38), 1.7), u = add([Math.cos(ph) * ax[0] * sgn, Math.cos(ph) * ax[1] * sgn], bk, Math.sin(ph)); q = add(q, u, lh / n); pts.push(q); }
  return pts;
}
function bowGeo(at, a, d, o) {
  const r = (a * Math.PI) / 180, ax = [Math.sin(r), -Math.cos(r)], bk = [-Math.cos(r), -Math.sin(r)];
  const top = limb(at, ax, bk, 1, d, o), bot = limb(at, ax, bk, -1, d, o);
  return { ax, bk, top, bot, tt: top[top.length - 1], bt: bot[bot.length - 1], lh: (o && o.lh) || LH };
}
function drawBow(L, B) {
  for (const [pts, sg] of [[B.top, 1], [B.bot, -1]]) {
    const w = pts.map((_, i) => lerp(B.w0 ?? 2.6, 1.2, i / (pts.length - 1)));
    ribbon(L, pts, w, (s, uu, x, y) => {
      const b = s * sg;
      if (uu < 1.8) return LT[b > 0.2 ? 4 : b > -0.5 ? 3 : 2];                                // the grip's wrap
      if (b > 0.35) return (uu % 5.2) > 1.6 && (uu % 5.2) < 3.8 && uu < B.lh - 1.6 ? FU[3] : HN[3];   // the back, the hoar on it
      return b > -0.3 ? HN[2] : HN[1];
    }, { flat: true });
  }
}

// ---- the quiver at his back hip, over the cloak: a leather tube slung from the belt, mouth up and back, two shafts
// fletched in pale goose
function quiver(L, T, g, p) {
  if (p.noQuiver) return;
  const b0 = T(g.at(-4.6, -3.2)), m0 = T(g.at(2.6, -7.0)), ax = unit(b0, m0), n = perp(ax), ls = litSide(n);
  for (const [off, ln] of [[-0.9, 3.6], [0.8, 4.6]].slice(0, p.qn ?? 2)) {
    const s0 = add(m0, n, off), s1 = add(s0, ax, ln);
    ribbon(L, [s0, s1], [1, 1], () => WD[3], { flat: true });
    ribbon(L, [add(s1, ax, -2.0), add(s1, ax, 0.2)], [2.2, 2.2], (s) => SN[s * ls > 0 ? 3 : 2], { flat: true });
  }
  ribbon(L, [add(b0, ax, -0.6), add(m0, ax, 0.6)], [4.0, 4.6], () => LT[0], { flat: true });   // its edge against the cloak
  ribbon(L, [b0, m0], [3.0, 3.6], (s, uu) => (uu > len(sub(m0, b0)) - 1.1 ? LT[s * ls > 0 ? 4 : 2] : LT[s * ls > 0.45 ? 4 : s * ls > -0.45 ? 3 : 1]), { flat: true });
}
// ---- the cloak behind him: from the back of his shoulders down past the backs of his knees, warm grey wool lit along
// its top where it comes over the shoulders, its dark lining showing where the edge turns in at the front, a hem of
// white fur; it swings a beat behind the body (p.cl) and may be blown up (p.clUp, deg back from down)
function cloak(L, T, g, p) {
  if (p.noCloak) return;
  const sw = clamp(p.cl || 0, -5, 6), top = g.at(R.B.T + 0.1, -3.6), hip = g.at(1, -4.6);
  const up = ((p.clUp || 0) * Math.PI) / 180, ln = p.cll ?? 20, dv = [-Math.sin(up), Math.cos(up)];
  const bot = add(add(hip, dv, ln * 0.62), [-(0.6 + sw * 0.4) * Math.cos(up), 0]), m = add(add(top, sub(hip, top), 0.55), [-0.6 - sw * 0.25, 0]);
  const pts = [T(add(top, [0.4, 0])), T(m), T(hip), T(bot)];
  const tot = len(sub(pts[1], pts[0])) + len(sub(pts[2], pts[1])) + len(sub(pts[3], pts[2]));
  ribbon(L, pts, [4.6, 7.2, 7.6, 6.2], (s, uu) => {
    if (uu > tot - 1.1) return FU[s > 0.2 ? 3 : 2];                                           // the hem, trimmed in fur
    if (s > 0.56) return LIN;                                                                 // the lining, at the turned-in edge
    if (uu < 2.6 || s < -0.7) return CL[3];                                                   // its top over the shoulder and its back edge, lit
    if (Math.abs(s - 0.1) < 0.1 && uu > 4.5) return CL[0];                                    // a fold
    return CL[s > 0.25 ? 1 : 2];
  }, { flat: true });
}
// ---- the hood's point, a liripipe, hanging from the back of the crown down over the cape; it swings with the cloak.
// Face down, it lies back along the drift
function liripipe(L, { p, head }) {
  if (!head) return;
  const key = Object.keys(R.HELMS).find((k) => R.HELMS[k] === head.H) || 'level', r = LIRI[key] || LIRI.level, o = [head.x + r[0], head.y + r[1]];
  const sw = clamp(p.cl || 0, -4, 4) * 0.2, up = clamp(((p.clUp || 0) - 30) / 30, 0, 1.6);   // never lifted to the crown
  const pts = key === 'down' ? [o, add(o, [-3.2, 1.4]), add(o, [-6.4, 2.2])]
    : [o, add(o, [-1.6 - sw * 0.3, 2.4]), add(o, [-2.4 - sw * 0.6 - up, 5.6 - up * 0.6]), add(o, [-2.6 - sw - up * 1.6, 8.8 - up * 1.4]), add(o, [-2.2 - sw * 1.4 - up * 2.2, 11.6 - up * 2])];
  ribbon(L, pts, key === 'down' ? [3.0, 2.2, 1.2] : [3.4, 3.0, 2.4, 1.8, 0.8], (s, uu) => (s < -0.3 && uu < 4 ? CL[2] : CL[1]), { flat: true });
}
// ---- a nocked arrow: from the nock along u; pale fletching at the nock, a head of ice at the point
const ARW = 18;
function arrow(L, nk, u, o = {}) {
  const pt = add(nk, u, o.len || ARW);
  ribbon(L, [add(nk, u, 0.5), add(pt, u, -2.2)], [1.2, 1.2], () => WD[o.pale ? 5 : 4], { flat: true });
  ribbon(L, [add(pt, u, -3), pt], [2.4, 0.6], (s) => (s > 0 ? CR[4] : CR[3]), { flat: true });
  ribbon(L, [add(nk, u, 0.6), add(nk, u, 3.2)], [2.4, 2.4], (s) => SN[s > 0 ? 4 : 3], { flat: true });
}
// the next arrow, drawn up out of the quiver behind him: through his glove, fletched end up over his shoulder, its point
// just clear of the quiver's mouth. p.upArrow [px above the glove, px below, lean back (deg)]
function drawUp(L, { T, g, p }) {
  const hd = T(g.armN.hand), [a, b, deg] = p.upArrow, r = (deg * Math.PI) / 180, u = snapU([-Math.sin(r), -Math.cos(r)]);
  arrow(L, add(hd, u, a), neg(u), { len: a + b, pale: 1 });
}
// a clean one-pixel line: one pixel to a step of its long axis
function line1(L, a, b, c, skip) {
  const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)));
  for (let i = 0; i <= n; i++) { const x = Math.floor(a[0] + (dx * i) / Math.max(1, n)), y = Math.floor(a[1] + (dy * i) / Math.max(1, n)); if (!skip || !skip(x, y)) L.px(x, y, c); }
}
// the arrow's flight out of the bow on the loose: a pale line along its way, solid at the front, breaking up behind
function flight(L, T, [x0, x1, h]) {
  for (let x = x0; x <= x1; x++) { const t = (x - x0) / Math.max(1, x1 - x0); if (t < 0.5 && bayer(x, 3) > t * 1.6) continue; L.px(Math.floor(T([x, -h])[0]), Math.floor(T([x, -h])[1]), t > 0.7 ? FU[4] : FU[3]); }
}

const STR = PH.bone[2];
const R = plateRig({
  M: JK, k: 0.82, wide: 0.82, chest: 1, pauldron: 0, neck: 0.3, shN: -1.4, shF: 1.8, rim: 4,
  B: { T: 14.5, UA: 7.6, FA: 7, TH: 12.5, SH: 11, ANK: 3.4 },
  helm: { ...HEAD, pal: HEADPAL },
  prof, arm, leg, hand, torso,
  stand: { hip: [0, 26.3], lean: 2, curl: 1, anT: [-0.5, 26.5], afT: [8, 27], hn: 'fist', hf: 'fist', fn: [5, 0, 0], ff: [-5, 0, 0], ba: 12, bd: 0, nk: 0, ar: 0 },
  springs: { sk: ['hip', 0.09, 0.22, 1.3, 0.5], cl: ['neck', 0.07, 0.2, 1.4, 0.4] },
  // the jerkin's skirts over the thighs, quilted, a beat behind the hips
  skirt: (L, { T, g, p }) => {
    if (p.noSkirt) return;
    const sw = clamp(p.sk || 0, -5, 6), a = g.at(1.6, 0.2), ln = p.skl ?? 7, dv = p.skDir || [0, 1], dn = [-dv[1], dv[0]];
    const b = add(add(a, dv, ln), dn, -(0.4 - sw * 0.5)), m = add(add(a, dv, ln * 0.5), dn, -(0.3 - sw * 0.15));
    ribbon(L, [T(a), T(m), T(b)], [8.0, 8.4, 8.8], (s, uu, x, y) => {
      if (uu > ln - 1 || s > 0.72) return JK[1];
      const st = stitch(x, y); return s < -0.1 ? JK[st ? 2 : 3] : JK[st ? 1 : 2];
    }, { flat: true });
  },
  skirtSep: JK[0],
  back: (L, ctx) => { cloak(L, ctx.T, ctx.g, ctx.p); quiver(L, ctx.T, ctx.g, ctx.p); if (ctx.p.upArrow) drawUp(L, ctx); },
  backSep: LIN,
  over: (L, ctx) => { const { T, g, p } = ctx; if (p.bowAt) { bowLoose(L, ctx); return; } if (p.ba === undefined || p.noBow) return; const B = held(ctx); drawBow(L, B); if (B.nk && p.ar) arrow(L, B.nk, snapU(unit(B.nk, B.rest))); hand(L, T(g.armF.hand), unit(g.armF.el, g.armF.hand), 'fist', true); },
  overSep: HN[0],
  crest: (L, ctx) => { if (!ctx.p.drape) liripipe(L, ctx); },
  crestSep: LIN,
  front: (L, ctx) => { if (ctx.p.drape) { drape(L, ctx); liripipe(L, ctx); } if (ctx.p.bowLie) drawBow(L, lieGeo(ctx)); },
  // the string, after the ink: one pixel, never outlined; it passes behind his face. The arrow's flight on the loose
  glow: (L, ctx) => {
    const { p, F, T } = ctx; if (p.fly) flight(L, T, p.fly);
    if (p.bowLie) { const B = lieGeo(ctx); line1(L, B.tt, B.bt, STR); }
    if (p.bowAt) { const B = looseGeo(ctx); line1(L, B.tt, B.bt, STR); return; }
    if (p.ba === undefined || p.noBow) return; const B = held(ctx); stringOf(L, B, ctx, F.img);
  },
});
const { P, stepFoot } = R;

// the cloak thrown over him where he fell: a drift of grey wool over his back from the shoulders to the knees, its
// folds lying along him, lit along the top, a hem of white fur at the knees
function drape(L, { T, p }) {
  const [x0, x1] = p.drape, K = [[0, 3.4], [0.12, 5.8], [0.34, 8.8], [0.58, 7.6], [0.84, 8.8], [1, 5.6]];
  const prof = (t) => { for (let i = 0; i + 1 < K.length; i++) if (t <= K[i + 1][0]) { const u = (t - K[i][0]) / (K[i + 1][0] - K[i][0]), sm = u * u * (3 - 2 * u); return lerp(K[i][1], K[i + 1][1], sm); } return K[K.length - 1][1]; };
  for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) {
    const t = clamp((x - x0) / (x1 - x0)), top = Math.round(prof(t));
    for (let hh = 0; hh < top; hh++) {
      const q = T([x, -hh - 1]), dTop = top - 1 - hh;
      // a fold running down and back across the drift from each hump, the hem of fur along its lower edge at the knees
      const fold = (Math.abs(((x + hh * 0.8) % 6) - 3) < 0.5) && dTop > 1 && hh > 0;
      const c = x <= x0 + 1.2 ? FU[x <= x0 + 0.2 ? 2 : 3] : dTop < 1 ? CL[3] : dTop < 2 ? CL[2] : hh < 1 || fold ? CL[0] : CL[1];
      L.px(Math.floor(q[0]), Math.floor(q[1]), c);
    }
  }
}

// the bow as he holds it: on his far fist, its axis at p.ba, drawn p.bd; the nock on his near fist when p.nk
function held(ctx) {
  const { T, g, p } = ctx, fist = T(g.armF.hand), at = add(fist, [0, -1.2]), B = bowGeo(at, p.ba, p.bd || 0);
  B.rest = add(at, B.ax, 1.4);
  if (p.nk) { const hd = T(g.armN.hand); B.nk = p.nkAt ? T([p.nkAt[0], -p.nkAt[1]]) : hd; }
  return B;
}
function stringOf(L, B, ctx, under) {
  const c = STR, H = ctx.head, inHead = (x, y) => H && x >= H.x && y >= H.y && x < H.x + H.H.g[0].length && y < H.y + H.H.g.length && H.H.g[y - H.y][x - H.x] !== '.' && H.H.g[y - H.y][x - H.x] !== undefined;
  const skip = (x, y) => inHead(x, y);
  if (B.nk) { line1(L, B.tt, B.nk, c, skip); line1(L, B.nk, B.bt, c, skip); }
  else line1(L, B.tt, B.bt, c, skip);
  if (ctx.p.twang) { const o = [Math.round(B.bk[0] * 1.6), Math.round(B.bk[1] * 1.6)]; line1(L, add(B.tt, o, 0.6), add(B.bt, o, 0.6), PH.bone[1], (x, y) => skip(x, y) || (x + y) % 2 === 0 || under.a(x, y)); }
}
const looseGeo = ({ T, p }) => { const [x, h, a, d = 0] = p.bowAt; return bowGeo(T([x, -h]), a, d); };
function bowLoose(L, ctx) { drawBow(L, looseGeo(ctx)); }
// the bow where it came to rest on the floor, lying on its back and seen a little end-on: the grip low on the boards,
// the limbs rising from it, the tips curling back down, the string a straight chord across them; tipped (p.bowLie[2],
// deg) so its near limb lies up on his hood
const LIE = { lh: 9, th: 1.7, rcv: 2.9 };
const lieGeo = ({ T, p }) => { const B = bowGeo(T([p.bowLie[0], -p.bowLie[1]]), p.bowLie[2] ?? 90, 0, LIE); B.w0 = 2.2; return B; };

R.HELMS.down = DOWN; R.HELMS.bowed = BOWED; R.HELMS.bowedBack = shear(BOWED, -0.3);

// a planted foot stays on its pixel of the floor; the heel lifts about the toe on the last planted frame
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, q[1], q[2]] : j === W.pl - 1 ? [x + 1, q[1], q[2]] : q; };

function anims() {
  // idle: the bow held low before him in his far hand, tipped forward; he breathes, the shoulders and the hands lifting
  // a pixel and settling, the cloak stirring after them
  const idle = { loop: true, meta: {}, frames: [
    f(16, P({})),
    f(14, P({ hy: -1, anT: [-0.5, 27], afT: [8, 27.5] })),
    f(16, P({ hy: -1, anT: [-0.5, 27.2], afT: [8, 27.6], curl: 1.6 })),
    f(14, P({ anT: [-0.5, 26.8], afT: [8, 27.3] })),
  ] };
  // walk: the bow carried low, each foot planted five frames of eight; the hands ride the step, the cloak and the
  // quiver a beat behind
  const W = { adv: 2.25, x0: 5, n: 8, pl: 5, lift: [2.6, 4.2, 2.2] }, plant = planter(W);
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const move = { loop: true, meta: { speed: 0.375 }, frames: Array.from({ length: 8 }, (_, i) => f(6, P({
    hip: [0, 26.3 + bob[i]], lean: 4 + roll[i] * 2, tw: roll[i], fn: plant(i), ff: plant(i + 4),
    anT: [-0.5 - roll[i] * 2, 26.5 + bob[(i + 7) % 8]], afT: [8 + roll[i], 27 + bob[(i + 7) % 8]], ba: 14 + roll[i] * 4,
  }), { adv: 2.25 })) };

  // the shot. He sinks into a braced stance, knees bent, and nocks, the bow brought up before him and an arrow laid to
  // the string; draws half, the bow arm rising level; draws full, the string under his chin, and holds, the arrow level
  // at the hero under his eye (the tell); looses: the string snaps straight, the string hand flies back past his ear,
  // the bow arm holds and the arrow's flight shows out of the bow; the hand goes straight back to the quiver and draws
  // the next up over his shoulder; he rises, the front foot lifting, and lays it to the string as the bow comes down
  const set = { lean: 0, curl: 0, tw: -0.5, fn: [7, 0, 0], ff: [-7, 0, 0], hip: [0, 21.8] };
  const a0 = P({ ...set, hip: [0, 23.2], tw: -0.2, lean: 1, afT: [11, 30], ba: 8, bd: 0.08, nk: 1, ar: 1, anT: [5, 31.5], ht: 2, fn: [7, 1.5, 10] });
  const a1 = P({ ...set, hip: [0, 22.2], afT: [13.5, 33.5], ba: 2, bd: 0.4, nk: 1, ar: 1, anT: [6, 36], elN: [-1, 32], ht: 1 });
  const a2 = P({ ...set, tw: -0.7, lean: -2, afT: [15, 34], ba: 0, bd: 1, nk: 1, ar: 1, anT: [2.5, 36.5], elN: [-5.5, 38], slim: 1, ht: 2 });
  const a3 = P({ ...set, tw: -0.8, lean: -2, afT: [15, 34.5], ba: 4, bd: 0, nk: 0, ar: 0, twang: 1, anT: [-5, 40.5], hn: 'open', elN: [-8.5, 37], ht: 1, fly: [11, 20, 37] });
  const a4 = P({ ...set, tw: -0.4, lean: -1, afT: [14.5, 33.5], ba: 8, bd: 0, nk: 0, ar: 0, anT: [-9.5, 36], hn: 'fist', ht: 1, upArrow: [9, 9, 28] });
  const a5 = P({ ...set, hip: [0, 23.6], tw: -0.2, lean: 3, afT: [10.5, 29.5], ba: 16, bd: 0.15, nk: 1, ar: 1, anT: [6.5, 30.6], ht: 0, fn: [7, 2.5, 12] });
  const attack = { loop: false, meta: { hit: 3, at: [20, -37] }, frames: [f(10, a0), f(8, a1), f(18, a2), f(3, a3), f(14, a4), f(10, a5)] };

  // hurt: struck, rocked back on his heels, the head snapped back, the bow jolted up; then he settles back to the ready
  const hurt = { loop: false, meta: {}, frames: [
    f(3, P({ hip: [-1.5, 26.3], lean: -8, curl: -5, ht: -10, afT: [10, 31.5], ba: 10, anT: [2.5, 33], fn: [5, 1.5, -14] })),
    f(8, P({ hip: [-1, 26.3], lean: -2, curl: -1, ht: -3, afT: [9, 29], ba: 22, anT: [0.5, 30] })),
  ] };

  // death: the blow jolts him upright, the bow flung up in his far hand; he folds over the wound and stumbles a step
  // forward, bowed, the hood turned from us, the bow falling ahead of him; he pitches forward over his feet, his arms
  // going out, the cloak flying up off his back; he lies face down full length, one hand out toward the bow on the
  // floor ahead, the cloak settled over him from the shoulders to the knees like a drift, his boots soles-up behind
  const free = { nk: 0, ar: 0, hn: 'open' };
  const lie = { ...free, noBow: 1, hf: 'open', helm: 'down', hip: [12, 3.5], lean: 92, curl: 2, ht: 0, anT: [39.5, 1.5], afT: [18, 1.2], fn: [-6, 2.2, 110], ff: [-11.5, -0.4, 110], skDir: [-0.3, 1], skl: 6,
    noCloak: 1, noQuiver: 1, bowLie: [47.5, 1.0, 101], drape: [0, 25] };
  const rest = P(lie);
  const death = { loop: false, meta: {}, frames: [
    f(5, P({ ...free, hip: [-1, 26.3], lean: -6, curl: -4, ht: -12, afT: [13, 34], ba: -20, anT: [3, 33], fn: [5, 0, 0], ff: [-6, 1.5, 12], clUp: 25 })),
    f(7, P({ ...free, noBow: 1, bowAt: [21, 17, 55, 0], helm: 'bowed', hip: [3, 25], lean: 24, curl: 12, ht: 10, anT: [6, 25.5], afT: [14, 23.5], fn: [7, 0, 0], ff: [-5, 2.5, 30], clUp: 10 })),
    f(6, P({ ...free, noBow: 1, bowAt: [35, 8, 72, 0.2], helm: 'down', hip: [7, 21.5], lean: 62, curl: 4, ht: 4, anT: [30, 12.5], afT: [27, 10], fn: [-6, 0, 60], ff: [-9, 6, 80], clUp: 80, cll: 14 })),
    f(30, rest),
    ...[0.3, 0.55, 0.8].map((d) => f(5, rest, { o: { dissolve: d } })),
  ] };
  return { idle, move, attack, hurt, death, ...plateLeap(R.cfg.stand, P, f, { k: 1 }) };
}
// the finishing pass (tools/art/foes/_polish.mjs) keeps his tones as painted: its spread would climb the fur and the
// hood's lit tones toward white, and the hero must stay the brightest thing on screen
export const kind = () => ({ ...R.kindOf(anims), extra: (atlas, meta) => { meta.kinds.frostarcher._polish = { lift: 0, spread: false }; } });
export const rig = R;
